#!/usr/bin/env node
import {mkdir,open} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {normalizeProductRecord} from './szlcsc-products.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const categoryEndpoint='https://list.szlcsc.com/category/product';
const keywordEndpoint='https://so.szlcsc.com/query/product';

export function cachedSchema(file,catalogId) {
  if(!file)return JSON.parse(readFileSync(path.join(root,'references/szlcsc-filter-schema.json'),'utf8'));
  const bytes=readFileSync(path.resolve(file),'utf8');const receipt=JSON.parse(bytes);
  if(receipt.ok!==true||receipt.http_status!==200||receipt.business_code!==200||receipt.endpoint!==categoryEndpoint||String(receipt.request?.catalogIdFilter)!==String(catalogId))throw Error('Facet receipt status/source/catalog does not match this request');
  const groups=receipt.facets??receipt.raw?.result?.aggregateResultVO?.paramGroupMap;
  if(!groups||Array.isArray(groups)||!Object.keys(groups).length)throw Error('Facet receipt has no parameter metadata');
  const top={queryProductLabel:'labelFilter',queryProductStandard:'standardFilter',queryPlaceProduction:'brandPlaceFilter'};
  const fields={};
  for(const [id,g] of Object.entries(groups)){
    const requestField=top[id]??(/^param_\d+(?:_[a-z]+)?$/.test(id)?'queryParameterValue':null);
    if(!requestField)continue;
    if(typeof g.paramName!=='string'||!Array.isArray(g.paramDetailList)||g.paramDetailList.some(v=>typeof v.name!=='string'))throw Error('Malformed facet field/value metadata');
    fields[id]={name:g.paramName,request_field:requestField,units:g.unitList??[],values:[...new Set(g.paramDetailList.map(v=>v.name))]};
  }
  if(!Object.keys(fields).length)throw Error('No supported fields in facet receipt');
  return {source:receipt.endpoint,checked_date:receipt.observed_at_utc,source_file:path.resolve(file),catalogs:{[catalogId]:{fields}}};
}

export function parseArgs(argv) {
  const allowed=new Set(['catalog-id','keyword','brand-place','brand-ids','standard','label','page','page-size','out','schema-file']);
  const opts={},params=[];
  for(let i=0;i<argv.length;i++) {
    const arg=argv[i];
    if(arg==='--facets') {if(opts.facets)throw Error('Repeated --facets');opts.facets=true;continue;}
    if(!arg.startsWith('--'))throw Error(`Unexpected argument: ${arg}`);
    const key=arg.slice(2);
    if((!allowed.has(key)&&key!=='param')||(key!=='param'&&key in opts)||!argv[i+1]||argv[i+1].startsWith('--'))throw Error(`Unknown, repeated or incomplete option: ${arg}`);
    const value=argv[++i];
    if(key==='param') {
      const sep=value.indexOf('=');
      if(sep<1||sep===value.length-1)throw Error('--param requires field=value[$value]');
      const field=value.slice(0,sep),values=value.slice(sep+1).split('$');
      if(values.some(v=>!v||v.includes('@')))throw Error('Empty parameter value or reserved @ delimiter');
      params.push({field,values:[...new Set(values)]});
    } else opts[key]=value;
  }
  if(!opts['catalog-id']&&!opts.keyword?.trim())throw Error('Supply --catalog-id (preferred) or --keyword');
  if(opts['catalog-id']&&!/^\d+$/.test(opts['catalog-id']))throw Error('catalog-id must be numeric');
  if(params.length&&!opts['catalog-id'])throw Error('--param requires a catalog-id');
  if(opts.facets&&(!opts['catalog-id']||params.length||opts.keyword||opts['schema-file']))throw Error('--facets requires catalog-id and no keyword/param/schema-file');
  if(opts['schema-file']&&!opts['catalog-id'])throw Error('--schema-file requires catalog-id');
  if(opts['brand-ids']&&!/^\d+(?:\$\d+)*$/.test(opts['brand-ids']))throw Error('brand-ids must use numeric IDs joined with $');
  const page=Number(opts.page??1),pageSize=Number(opts['page-size']??30);
  if(!Number.isSafeInteger(page)||page<1||!Number.isSafeInteger(pageSize)||pageSize<1||pageSize>50)throw Error('page must be >=1 and page-size must be 1..50');
  return {opts,page,pageSize,params};
}

export function encodeParameters(params,catalogId,schema) {
  if(!params?.length)return {encoded:'',last:''};
  const fields=(schema??cachedSchema()).catalogs[catalogId]?.fields;
  if(!fields)throw Error(`No cached parameter schema for catalog ${catalogId}; retrieve --facets and verify its fields first`);
  const pairs=[];let last='';
  for(const param of params) {
    const matches=Object.entries(fields).filter(([id,f])=>id===param.field||f.name===param.field);
    if(matches.length!==1)throw Error(`Unknown/ambiguous field ${param.field} for catalog ${catalogId}`);
    const [id,field]=matches[0];
    if(field.request_field!=='queryParameterValue')throw Error(`Use --label/--standard/--brand-place for ${param.field}`);
    for(const value of param.values) {
      if(!field.values.includes(value))throw Error(`Value ${value} absent from ${field.name}; retrieve --facets then pass its receipt with --schema-file`);
      pairs.push(`${value}@${id}`);
    }
    last=id;
  }
  return {encoded:encodeURIComponent([...new Set(pairs)].join('$')),last};
}

export function makeBody({opts,page,pageSize,params=[]}) {
  const schema=opts.facets?null:cachedSchema(opts['schema-file'],opts['catalog-id']);
  const fields=schema?.catalogs[opts['catalog-id']]?.fields;
  if(fields){
    for(const [option,id] of [['standard','queryProductStandard'],['label','queryProductLabel'],['brand-place','queryPlaceProduction']]){
      if(!opts[option])continue;
      const values=opts[option].split('$');const accepted=fields[id]?.values;
      if(!accepted||values.some(v=>!v||!accepted.includes(v)))throw Error(`Unknown ${option} value for catalog ${opts['catalog-id']}; retrieve --facets and use --schema-file for new values`);
    }
  }
  const encoded=encodeParameters(params,opts['catalog-id'],schema);
  const body={currentPage:page,pageSize,catalogIdFilter:opts['catalog-id']??'',brandIdFilter:opts['brand-ids']??'',standardFilter:opts.standard??'',arrangeFilter:'',labelFilter:opts.label??'',authenticationFilter:'',keyword:(opts.keyword??'').trim(),sortNumber:0,satisfyStockType:'',startPrice:'',endPrice:'',demandNumber:'',spotFilter:1,discountFilter:1,hasDataFile:false,brandPlaceFilter:opts['brand-place']??'',secondKeyword:'',queryParameterValue:encoded.encoded,lastParamName:encoded.last};
  if(!body.keyword) {body.catalogIdFilter=Number(body.catalogIdFilter);body.brandOriginFilter='';body.smtLabelFilter='';}
  return body;
}

export function normalizeResponse(json) {
  const rows=json?.result?.searchResult?.productRecordList;
  if(!Array.isArray(rows))throw Error('Unrecognized szlcsc response: missing productRecordList');
  return rows.map(row=>({...normalizeProductRecord(row),description:row.productVO?.remark??null,price_list:row.productVO?.productPriceList??[],min_buy:row.productVO?.minBuyNumber??null}));
}

export class ObservationError extends Error {
  constructor(message,observation){super(message);this.name='ObservationError';this.observation=observation;}
}

export async function search(body,{fetchImpl=globalThis.fetch,timeoutMs=30000}={}) {
  const endpoint=body.keyword?keywordEndpoint:categoryEndpoint;
  const requested=new Date().toISOString();
  const observation={schema_version:2,requested_at_utc:requested,endpoint,request:body,http_status:null,business_code:null,ok:false,raw:null};
  try {
    const response=await fetchImpl(endpoint,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json',Origin:new URL(endpoint).origin,Referer:body.keyword?'https://so.szlcsc.com/global.html':`https://list.szlcsc.com/catalog/${body.catalogIdFilter}.html`},body:JSON.stringify(body),signal:AbortSignal.timeout(timeoutMs)});
    observation.http_status=response.status;observation.raw_text=await response.text();observation.observed_at_utc=new Date().toISOString();
    let json;try{json=JSON.parse(observation.raw_text);}catch{throw Error(`szlcsc returned non-JSON HTTP ${response.status}`);}
    observation.raw=json;observation.business_code=json?.code??null;
    if(!response.ok||json?.code!==200||json?.ok!==true)throw Error(`szlcsc search failed: HTTP ${response.status}, code ${json?.code}, ok ${json?.ok}`);
    const products=normalizeResponse(json);
    if(products.some(p=>!/^C\d+$/.test(p.c_number??'')||!p.product_id||!p.mpn))throw Error('Incomplete product identity; raw response preserved');
    const facets=json.result?.aggregateResultVO?.paramGroupMap??null;
    Object.assign(observation,{ok:true,total:json.result?.totalCount??json.result?.searchResult?.totalCount??null,es_total:json.result?.searchResult?.esTotalCount??null,response_page_size:json.result?.searchResult?.pageSize??null,products,facets,limits:{evidence:'catalog initial screening; hosted documents not automatically latest',keyword_used:Boolean(body.keyword),currency:'domestic displayed price; preserve quantity conversion fields in raw data',raw_stock_field:'productVO.stockNumber; not an independent guarantee'}});
    delete observation.raw_text;return observation;
  }catch(error){observation.observed_at_utc??=new Date().toISOString();observation.error=error.message;throw new ObservationError(error.message,observation);}
}

export async function main(argv) {
  const parsed=parseArgs(argv),body=makeBody(parsed);let output;
  if(parsed.opts.out) {const dest=path.resolve(parsed.opts.out);await mkdir(path.dirname(dest),{recursive:true});output=await open(dest,'wx');}
  let report;
  try {
    // Fresh CLI processes otherwise reset their limiter. Run callers serially.
    await new Promise(resolve=>setTimeout(resolve,3000));
    report=await search(body);
    if(parsed.opts.facets&&(!report.facets||!Object.keys(report.facets).length))throw new ObservationError('No facet metadata returned for this catalog',{...report,ok:false,error:'No facet metadata returned for this catalog'});
    report.parameter_schema=parsed.opts.facets
      ? {source:report.endpoint,selector_validation:'live_facets_inspection'}
      : {source:parsed.opts['schema-file']?path.resolve(parsed.opts['schema-file']):'bundled checked metadata',selector_validation:cachedSchema(parsed.opts['schema-file'],parsed.opts['catalog-id']).catalogs[parsed.opts['catalog-id']]?'checked_against_metadata':'not_checked_unknown_catalog'};
    if(output)await output.writeFile(JSON.stringify(report,null,2)+'\n');
    if(parsed.opts.out)process.stdout.write(JSON.stringify({ok:true,out:path.resolve(parsed.opts.out),endpoint:report.endpoint,total:report.total,returned:report.products.length,response_page_size:report.response_page_size,keyword_used:Boolean(body.keyword),facet_fields:report.facets?Object.keys(report.facets).length:0})+'\n');
    else {const {raw,...visible}=report;process.stdout.write(JSON.stringify(visible,null,2)+'\n');}
    return 0;
  } catch(error) {
    if(output)await output.writeFile(JSON.stringify(error.observation??{ok:false,request:body,error:error.message},null,2)+'\n');
    throw error;
  } finally {if(output)await output.close();}
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try{process.exitCode=await main(process.argv.slice(2));}catch(error){process.stderr.write(error.message+'\n');process.exitCode=1;}
}
