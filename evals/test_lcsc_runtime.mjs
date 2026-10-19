import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile, mkdtemp} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

// Maintained regression suite adapted from the independent v1.3.0 reviewer.
// Real stdio SDK, offline protocol/fetch fixtures. No catalog network requests.
const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const options = {};
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i];
  if (!['--out', '--server-root'].includes(key) || key in options || !process.argv[i + 1] || process.argv[i + 1].startsWith('--')) {
    throw new Error('Usage: node test_lcsc_runtime.mjs --out EXTERNAL_DIRECTORY [--server-root ABSOLUTE_CHECKOUT]');
  }
  options[key] = process.argv[i + 1];
}
if (!options['--out']) throw new Error('An external --out directory is required');
const review = path.resolve(options['--out']);
const relative = path.relative(skill, review);
if (!relative || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative))) {
  throw new Error('Keep test output outside the skill directory');
}
await mkdir(review, {recursive: true});
const local = options['--server-root'] ? {} : JSON.parse(await readFile(path.join(skill, 'local/lcsc-mcp.json'), 'utf8'));
const installed = options['--server-root'] ?? local.server_root;
if (!installed || !path.isAbsolute(installed)) throw new Error('Configure an installed absolute server_root; tests never install dependencies');
const bridge = path.join(skill, 'scripts/lcsc.mjs');
const sdk = path.join(installed, 'node_modules/@modelcontextprotocol/sdk');
const run = await mkdtemp(path.join(review, 'runtime-run-'));
const checks = [];
const tracked = ['SKILL.md','references/lcsc-mcp.md','references/sourcing.md','scripts/lcsc.mjs','evals/test_lcsc_bridge.mjs','evals/test_lcsc_runtime.mjs'].map(p=>path.join(skill,p)).concat(['src/index.ts','dist/index.js','package-lock.json'].map(p=>path.join(installed,p)));
const hashes = async () => Object.fromEntries(await Promise.all(tracked.map(async p=>[p,createHash('sha256').update(await readFile(p)).digest('hex')])));
const before = await hashes();
const save = async (p,s) => {await mkdir(path.dirname(p),{recursive:true}); await writeFile(p,s);};
async function execute(args, label, timeout=30000) {
  const start=Date.now();
  const child=spawn(process.execPath,args,{cwd:review,windowsHide:true,stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';
  child.stdout.on('data',b=>stdout+=b); child.stderr.on('data',b=>stderr+=b);
  const timer=setTimeout(()=>child.kill(),timeout);
  const {code,signal}=await new Promise((resolve,reject)=>{child.on('error',reject); child.on('close',(code,signal)=>resolve({code,signal}));});
  clearTimeout(timer);
  const result={code,signal,duration_ms:Date.now()-start,stdout,stderr};
  await save(path.join(run,`${label}.execution.json`),JSON.stringify(result,null,2));
  return result;
}
async function fixture(name, entry) {
  const root=path.join(run,name);
  await save(path.join(root,'package.json'),JSON.stringify({name:'lcsc-mcp-server',version:'0.1.0',type:'module'}));
  await save(path.join(root,'package-lock.json'),JSON.stringify({fixture:true}));
  await save(path.join(root,'node_modules/@modelcontextprotocol/sdk/package.json'),await readFile(path.join(sdk,'package.json')));
  for(const file of ['client/index.js','client/stdio.js']) {
    await save(path.join(root,'node_modules/@modelcontextprotocol/sdk/dist/esm',file),`export * from ${JSON.stringify(pathToFileURL(path.join(sdk,'dist/esm',file)).href)};\n`);
  }
  await save(path.join(root,'dist/index.js'),entry);
  return root;
}
async function call(root,args,label) {
  const out=path.join(run,`${label}.report.json`);
  const execution=await execute([bridge,...args,'--server-root',root,'--out',out],label);
  const report=JSON.parse(execution.stdout);
  assert.deepEqual(report,JSON.parse(await readFile(out,'utf8')));
  return {execution,report};
}
function record(name,details) {checks.push({name,...details}); console.log(JSON.stringify(checks.at(-1)));}

const original=await execute(['--test',path.join(skill,'evals/test_lcsc_bridge.mjs')],'original-unit-tests');
assert.equal(original.code,0); record('original_unit_tests',{pass:true,count:7});
// check initializes and lists tools only; source inspection confirms no eager fetch.
const installedCheck=await call(installed,['check'],'installed-check');
assert.equal(installedCheck.execution.code,0); assert.equal(installedCheck.report.calls.length,0);
record('installed_check_no_catalog',{pass:true,tools:installedCheck.report.tools,sdk_version:installedCheck.report.source.sdk_version});

const fake=await fixture('protocol-fixture',`
import {createInterface} from 'node:readline';
import {appendFileSync} from 'node:fs';
const log=${JSON.stringify(path.join(run,'protocol-events.jsonl'))};
const names=['lcsc_search','lcsc_detail','lcsc_datasheet'];
const rl=createInterface({input:process.stdin});
rl.on('line',async line=>{
  const q=JSON.parse(line); appendFileSync(log,JSON.stringify({at:Date.now(),method:q.method,params:q.params})+'\\n');
  if(q.id===undefined)return;
  let result;
  if(q.method==='initialize') result={protocolVersion:q.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'offline-fixture',version:'1'}};
  else if(q.method==='tools/list') result={tools:names.map(name=>({name,inputSchema:{type:'object',properties:{}}}))};
  else if(q.method==='tools/call') {
    const code=q.params.arguments.product_code;
    if(code==='C2') result={content:[{type:'text',text:'simulated upstream failure'}],isError:true};
    else if(code==='C9') {process.exit(7);}
    else {await new Promise(r=>setTimeout(r,1100));result={content:[{type:'text',text:'=== '+code+' ===\\n型号: TEST-3.3\\n厂商: Offline Maker'}]};}
  }
  appendFileSync(log,JSON.stringify({at:Date.now(),method:'fixture/response',id:q.id})+'\\n');
  process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:q.id,result})+'\\n');
});
`);
const batch=await call(fake,['detail','1','C1','C2','C3'],'stop-on-error');
assert.equal(batch.execution.code,1); assert.equal(batch.report.calls.length,2);
assert.equal(batch.report.calls[0].assessment.status,'observed');
assert.equal(batch.report.calls[1].assessment.status,'tool_error');
record('serialized_deduplicated_stop_and_partial',{pass:true,statuses:batch.report.calls.map(c=>c.assessment.status)});
const events=(await readFile(path.join(run,'protocol-events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
assert.equal(events.filter(e=>e.method==='tools/call').length,2);

const received=Date.parse(batch.report.calls[0].observed_at_utc);
const requested=Date.parse(batch.report.calls[0].requested_at_utc);
const completed=Date.parse(batch.report.calls[0].completed_at_utc);
const wireResponses=events.filter(e=>e.method==='fixture/response');
const toolResponse=wireResponses[2]; // initialize, tools/list, first tools/call
// Wall clocks sampled in two Windows processes can differ by a few milliseconds.
// The 1.1-second response delay below still detects the original dispatch-time bug.
assert.ok(received>=toolResponse.at-25);
assert.ok(received-requested>=1000);
assert.ok(completed>=received);
record('observation_timestamp_fixed',{pass:true,requested_at_utc:batch.report.calls[0].requested_at_utc,observed_at_utc:batch.report.calls[0].observed_at_utc,simulated_response_sent_at_utc:new Date(toolResponse.at).toISOString(),receive_after_dispatch_ms:received-requested,cross_process_clock_tolerance_ms:25});
const firstToolEvent=events.find(e=>e.method==='tools/call');
const listEvent=events.find(e=>e.method==='tools/list');
assert.ok(firstToolEvent.at-listEvent.at>=3000);
record('first_query_delay_present',{pass:true,list_to_first_call_ms:firstToolEvent.at-listEvent.at});
record('check_has_no_initial_query_sleep',{duration_ms:installedCheck.execution.duration_ms,calls:installedCheck.report.calls.length});
const crashed=await call(fake,['detail','C1','C9','C3'],'child-crash');
assert.equal(crashed.report.ok,false);assert.equal(crashed.report.calls.length,2);assert.equal(crashed.report.calls[1].assessment.status,'client_error');
assert.equal(crashed.report.calls[1].observed_at_utc,undefined); assert.ok(crashed.report.calls[1].requested_at_utc); record('child_crash_preserves_completed_call',{pass:true,no_received_timestamp_on_client_error:true});
const existing=path.join(run,'existing.json');await save(existing,'DO NOT REPLACE');
const prior=await readFile(path.join(run,'protocol-events.jsonl'),'utf8');
const overwrite=await execute([bridge,'detail','C1','--server-root',fake,'--out',existing],'refuse-overwrite');
assert.equal(overwrite.code,1);assert.equal(await readFile(existing,'utf8'),'DO NOT REPLACE');assert.equal(await readFile(path.join(run,'protocol-events.jsonl'),'utf8'),prior);
record('existing_evidence_rejected_before_spawn',{pass:true});

// Real built server + real SDK; replace fetch BEFORE importing the server.
// The fake fetch has no fallback to the network and records every invocation.
const upstream=await fixture('real-server-mocked-fetch',`
import {appendFileSync} from 'node:fs';
const log=${JSON.stringify(path.join(run,'fetch-events.jsonl'))};
globalThis.fetch=async (url,init)=>{
  const code=new URL(url).searchParams.get('productCode');
  appendFileSync(log,JSON.stringify({event:'fetch',code,at:Date.now(),timeoutSignal:init.signal!==undefined})+'\\n');
  const data={result:{productCode:code,productModel:'MOCK-3.3',brandNameEn:'Offline Maker',stockNumber:7,productPriceList:[]}};
  if(code!=='C77')return new Response(JSON.stringify(data));
  const stream=new ReadableStream({start(controller){
    const timer=setTimeout(()=>{appendFileSync(log,JSON.stringify({event:'body',code,at:Date.now(),aborted:init.signal.aborted})+'\\n');controller.enqueue(new TextEncoder().encode(JSON.stringify(data)));controller.close();},16200);
    init.signal.addEventListener('abort',()=>{clearTimeout(timer);controller.error(init.signal.reason);},{once:true});
  }});
  return new Response(stream,{status:200,headers:{'Content-Type':'application/json'}});
};
await import(${JSON.stringify(pathToFileURL(path.join(installed,'dist/index.js')).href)});
`);
const first=await call(upstream,['detail','C11'],'serial-process-a');
const second=await call(upstream,['detail','C12'],'serial-process-b');
assert.equal(first.report.ok,true);assert.equal(second.report.ok,true);
let fetchEvents=(await readFile(path.join(run,'fetch-events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
const gap=fetchEvents[1].at-fetchEvents[0].at;
assert.ok(gap>=3000); record('separate_serial_process_interval_fixed',{pass:true,gap_ms:gap,declared_min_interval_ms:second.report.execution.min_interval_ms});
const within=await call(upstream,['detail','C21','C22'],'same-process-interval');
assert.equal(within.report.ok,true);
fetchEvents=(await readFile(path.join(run,'fetch-events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
const withinGap=fetchEvents.find(e=>e.code==='C22').at-fetchEvents.find(e=>e.code==='C21').at;
assert.ok(withinGap>=2900);record('same_process_interval_honored',{pass:true,gap_ms:withinGap});
const slow=await call(upstream,['detail','C77'],'slow-body');
assert.equal(slow.report.ok,true);
fetchEvents=(await readFile(path.join(run,'fetch-events.jsonl'),'utf8')).trim().split('\n').map(JSON.parse);
const start=fetchEvents.find(e=>e.code==='C77'&&e.event==='fetch');
const end=fetchEvents.find(e=>e.code==='C77'&&e.event==='body');
assert.ok(end.at-start.at>15000);assert.equal(end.aborted,false);
assert.equal(slow.report.execution.request_timeout_ms,undefined);
assert.equal(slow.report.execution.upstream_headers_timeout_ms,15000);
assert.equal(slow.report.execution.tool_timeout_ms,90000);
record('body_timeout_limit_now_explicit',{pass:true,body_wait_ms:end.at-start.at,abort_signal_at_body:end.aborted,report_ok:slow.report.ok,upstream_headers_timeout_ms:slow.report.execution.upstream_headers_timeout_ms,tool_timeout_ms:slow.report.execution.tool_timeout_ms});
const after=await hashes();assert.deepEqual(after,before);
record('reviewed_source_hashes_unchanged',{pass:true});
await save(path.join(run,'summary.json'),JSON.stringify({created_at_utc:new Date().toISOString(),run,node:process.version,checks,hashes:after},null,2));
console.log('EVIDENCE_DIRECTORY='+run);
