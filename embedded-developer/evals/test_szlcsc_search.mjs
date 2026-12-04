import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawn,spawnSync} from 'node:child_process';
import {makeBody,normalizeResponse,parseArgs,encodeParameters,search,cachedSchema,ObservationError} from '../scripts/szlcsc-search.mjs';

test('category discovery needs no keyword; keyword route remains optional',()=>{
  const body=makeBody(parseArgs(['--catalog-id','313','--standard','0603','--brand-place','中国大陆']));
  assert.equal(body.catalogIdFilter,313);assert.equal(body.keyword,'');assert.equal(body.standardFilter,'0603');
  assert.equal(makeBody(parseArgs(['--keyword','MAX11612'])).keyword,'MAX11612');
});

test('retains storefront brand display-name to request-code mappings',()=>{
  const schema=cachedSchema();
  assert.equal(schema.catalogs['313'].brand_codes['FH(风华)'],'63');
  assert.equal(schema.catalogs['313'].brand_codes['CCTC(三环)'],'11714');
  assert.equal(schema.catalogs['313'].brand_code_field,'queryProductGradePlateId');
  assert.equal(schema.catalogs['313'].brand_code_request,'brandIdFilter');
});

test('encodes repeated value@field pairs once, matching browser capture',()=>{
  const body=makeBody(parseArgs(['--catalog-id','313','--param','精度=±5%$±1%','--param','额定电压=35V']));
  assert.equal(body.queryParameterValue,'%C2%B15%25%40param_10952_s%24%C2%B11%25%40param_10952_s%2435V%40param_10953_n');
  assert.equal(body.lastParamName,'param_10953_n');
});

test('uses per-catalog IDs; quantities, resolution and sample-rate remain distinct',()=>{
  const adc=makeBody(parseArgs(['--catalog-id','614','--param','通道数=4','--param','分辨率(位)=12$12位','--param','采样率=94.4kHz','--param','接口类型=I2C$SPI']));
  assert.equal(decodeURIComponent(adc.queryParameterValue),'4@param_14548_n$12@param_14551$12位@param_14551$94.4kHz@param_14550_n$I2C@param_14546$SPI@param_14546');
  const mos=makeBody(parseArgs(['--catalog-id','381','--param','类型=P沟道','--param','数量=1个P沟道']));
  assert.equal(decodeURIComponent(mos.queryParameterValue),'P沟道@param_31730$1个P沟道@param_11379');
});

test('rejects guessed fields/values, wrong category and top-level field misuse',()=>{
  assert.throws(()=>encodeParameters([{field:'精度',values:['±6%']}],'313'));
  assert.throws(()=>encodeParameters([{field:'输出电流',values:['1A']}],'313'));
  assert.throws(()=>encodeParameters([{field:'商品标签',values:['车规级']}],'439'));
  assert.throws(()=>encodeParameters([{field:'精度',values:['±5%']}],'999999'));
});

test('resistor type/labels and LDO output channel use the verified field route',()=>{
  const resistor=makeBody(parseArgs(['--catalog-id','439','--label','AEC-Q200','--param','电阻类型=厚膜电阻$薄膜电阻','--param','精度=±5%$±1%']));
  assert.equal(resistor.labelFilter,'AEC-Q200');
  assert.equal(decodeURIComponent(resistor.queryParameterValue),'厚膜电阻@param_11154$薄膜电阻@param_11154$±5%@param_10836_s$±1%@param_10836_s');
  const ldo=makeBody(parseArgs(['--catalog-id','387','--label','车规级','--param','输出类型=固定','--param','输出通道数=1','--param','输出电压=3.3V','--param','输出电流=1A$2A']));
  assert.equal(ldo.labelFilter,'车规级');
  assert.equal(decodeURIComponent(ldo.queryParameterValue),'固定@param_10849$1@param_13304_n$3.3V@param_13306_s$1A@param_13311_n$2A@param_13311_n');
});

test('validates malformed CLI before networking and permits facets discovery',()=>{
  for(const args of [[],['--catalog-id','oops'],['--keyword','x','--page-size','51'],['--keyword','x','--unknown','1'],['--catalog-id','313','--param','精度='],['--keyword','x','--param','精度=±5%'],['--catalog-id','313','--brand-ids','11714,63']])assert.throws(()=>parseArgs(args));
  assert.equal(parseArgs(['--catalog-id','439','--facets']).opts.facets,true);
});

test('exposes productId links, structured parameters and relative datasheet URL',()=>{
  const p=normalizeResponse({result:{searchResult:{productRecordList:[{productVO:{productCode:'C3012381',productId:'3517029',productModel:'PART',fileTypeVOList:[{fileType:'pdf_property',detailVOList:[{fileName:'data.pdf',fileUrl:'upload/public/pdf/a.pdf'}]}]},paramLinkedMap:{'精度':'±10%'}}]}}})[0];
  assert.equal(p.detail_url,'https://item.szlcsc.com/3517029.html');
  assert.equal(p.datasheets[0].fileUrl,'https://atta.szlcsc.com/upload/public/pdf/a.pdf');
  assert.equal(p.parameters['精度'],'±10%');assert.equal(p.stock,null);
});

test('missing structure cannot masquerade as an empty result',()=>{
  assert.throws(()=>normalizeResponse({code:200,ok:true,result:{}}));
  assert.deepEqual(normalizeResponse({result:{searchResult:{productRecordList:[]}}}),[]);
});

test('search validates transport, business status, JSON and schema',async()=>{
  const body=makeBody(parseArgs(['--catalog-id','313']));
  for(const response of [new Response('<html>blocked</html>',{status:403}),new Response(JSON.stringify({code:500,ok:false})),new Response(JSON.stringify({code:200,ok:true,result:{}}))]){
    await assert.rejects(()=>search(body,{fetchImpl:async()=>response}));
  }
  let seen;
  const empty=await search(body,{fetchImpl:async(url,init)=>{seen={url,body:JSON.parse(init.body),signal:init.signal};return new Response(JSON.stringify({code:200,ok:true,result:{searchResult:{totalCount:0,productRecordList:[]}}}));}});
  assert.equal(seen.url,'https://list.szlcsc.com/category/product');assert.equal(seen.body.keyword,'');assert.ok(seen.signal);assert.equal(empty.total,0);assert.deepEqual(empty.products,[]);
});

test('existing evidence is refused before a query or initial delay',async()=>{
  const dir=await mkdtemp(path.join(tmpdir(),'szlcsc-output-'));const out=path.join(dir,'existing.json');await writeFile(out,'KEEP');
  const script=fileURLToPath(new URL('../scripts/szlcsc-search.mjs',import.meta.url));
  const result=spawnSync(process.execPath,[script,'--catalog-id','313','--out',out],{encoding:'utf8',windowsHide:true,timeout:5000});
  assert.equal(result.status,1);assert.match(result.stderr,/EEXIST/);assert.equal(await readFile(out,'utf8'),'KEEP');
});

const receiptFixture=()=>({ok:true,http_status:200,business_code:200,endpoint:'https://list.szlcsc.com/category/product',observed_at_utc:'2026-10-20T00:00:00.000Z',request:{catalogIdFilter:313},facets:{
  param_10952_s:{paramName:'精度',paramDetailList:[{name:'±6%'}]},
  queryProductStandard:{paramName:'封装',paramDetailList:[{name:'0603'},{name:'0402'}]},
  queryProductLabel:{paramName:'商品标签',paramDetailList:[{name:'新标签'}]},
  queryPlaceProduction:{paramName:'品牌归属地',paramDetailList:[{name:'中国大陆'},{name:'中国台湾'}]}
}});

test('a saved live facet receipt enables newly observed values without changing bundled metadata',async()=>{
  const dir=await mkdtemp(path.join(tmpdir(),'szlcsc-facets-'));const file=path.join(dir,'fresh.json');await writeFile(file,JSON.stringify(receiptFixture()));
  const body=makeBody(parseArgs(['--catalog-id','313','--schema-file',file,'--param','精度=±6%','--standard','0603$0402','--label','新标签','--brand-place','中国大陆$中国台湾']));
  assert.equal(decodeURIComponent(body.queryParameterValue),'±6%@param_10952_s');assert.equal(body.labelFilter,'新标签');
  assert.throws(()=>makeBody(parseArgs(['--catalog-id','313','--param','精度=±6%'])),/absent/);
  assert.throws(()=>makeBody(parseArgs(['--catalog-id','313','--schema-file',file,'--param','精度=±7%'])),/absent/);
});

test('facet receipt import rejects wrong catalog, unsuccessful status, source and malformed metadata',async()=>{
  const dir=await mkdtemp(path.join(tmpdir(),'szlcsc-bad-facets-'));const file=path.join(dir,'facets.json');
  for(const change of [r=>r.request.catalogIdFilter=439,r=>r.ok=false,r=>r.http_status=403,r=>r.business_code=500,r=>r.endpoint='https://example.test/category/product',r=>r.facets={},r=>r.facets.param_10952_s.paramDetailList=[{name:123}]]){
    const receipt=receiptFixture();change(receipt);await writeFile(file,JSON.stringify(receipt));assert.throws(()=>cachedSchema(file,'313'));
  }
  const rawOnly=receiptFixture();rawOnly.raw={result:{aggregateResultVO:{paramGroupMap:rawOnly.facets}}};delete rawOnly.facets;await writeFile(file,JSON.stringify(rawOnly));
  assert.deepEqual(cachedSchema(file,'313').catalogs['313'].fields.param_10952_s.values,['±6%']);
});

test('known-catalog top-level selectors reject unknown values and comma lists before networking',()=>{
  for(const args of [['--label','不存在标签'],['--standard','0402,0603'],['--brand-place','火星'],['--standard','0603$'],['--label','车规级$不存在标签']])assert.throws(()=>makeBody(parseArgs(['--catalog-id','313',...args])),/Unknown/);
  assert.equal(makeBody(parseArgs(['--catalog-id','313','--standard','0402$0603','--brand-place','中国大陆$中国台湾'])).standardFilter,'0402$0603');
});

test('transport and parse errors retain observed context, status and raw evidence',async()=>{
  const body=makeBody(parseArgs(['--catalog-id','313']));
  for(const response of [new Response('BLOCK_MARKER',{status:503}),new Response(JSON.stringify({code:429,ok:false,marker:'BUSINESS_MARKER'}),{status:429}),new Response(JSON.stringify({code:200,ok:true,result:{marker:'STRUCTURE_MARKER'}}))]){
    await assert.rejects(()=>search(body,{fetchImpl:async()=>response}),error=>{
      assert.ok(error instanceof ObservationError);const obs=error.observation;assert.equal(obs.ok,false);assert.equal(obs.http_status,response.status);assert.ok(obs.requested_at_utc);assert.ok(obs.observed_at_utc);assert.match(obs.raw_text,/MARKER/);assert.deepEqual(obs.request,body);return true;
    });
  }
  await assert.rejects(()=>search(body,{fetchImpl:async()=>{throw Error('NETWORK_MARKER');}}),error=>error.observation.http_status===null&&Boolean(error.observation.observed_at_utc)&&error.observation.error==='NETWORK_MARKER');
});

test('CLI failure receipts preserve HTTP, business, structure, identity and missing-facet responses',async()=>{
  const dir=await mkdtemp(path.join(tmpdir(),'szlcsc-cli-failure-'));const preload=path.join(dir,'fetch.mjs');
  await writeFile(preload,"import {readFileSync} from 'node:fs';\nconst fixture=JSON.parse(readFileSync(process.env.SZLCSC_TEST_FIXTURE,'utf8'));\nglobalThis.fetch=async()=>new Response(fixture.text,{status:fixture.status});\n");
  const script=fileURLToPath(new URL('../scripts/szlcsc-search.mjs',import.meta.url));
  const success=result=>JSON.stringify({code:200,ok:true,result});
  const cases=[
    {status:429,text:JSON.stringify({code:429,ok:false,marker:'MARKER'})},
    {status:503,text:'MARKER'},
    {status:200,text:success({marker:'MARKER'})},
    {status:200,text:success({searchResult:{productRecordList:[{productVO:{productCode:'NOT-A-C-NUMBER',productId:1,productModel:'MARKER'}}]}})},
    {status:200,text:success({marker:'MARKER',searchResult:{productRecordList:[]}}),facets:true}
  ];
  await Promise.all(cases.map(async(fixture,index)=>{
    const input=path.join(dir,`${index}-input.json`),out=path.join(dir,`${index}-output.json`);await writeFile(input,JSON.stringify(fixture));
    const result=await new Promise((resolve,reject)=>{const child=spawn(process.execPath,['--import',pathToFileURL(preload).href,script,'--catalog-id','313',...(fixture.facets?['--facets']:[]),'--out',out],{windowsHide:true,env:{...process.env,SZLCSC_TEST_FIXTURE:input}});let stderr='';child.stderr.on('data',b=>stderr+=b);child.on('error',reject);child.on('close',status=>resolve({status,stderr}));});
    assert.equal(result.status,1,result.stderr);const saved=JSON.parse(await readFile(out,'utf8'));assert.equal(saved.ok,false);assert.equal(saved.http_status,fixture.status);assert.ok(saved.requested_at_utc&&saved.observed_at_utc);assert.match(JSON.stringify(saved.raw??saved.raw_text),/MARKER/);assert.ok(saved.error);
  }));
});
