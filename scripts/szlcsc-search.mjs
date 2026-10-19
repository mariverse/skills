#!/usr/bin/env node
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const URL = 'https://so.szlcsc.com/query/product';

export function parseArgs(argv) {
  const allowed = new Set(['catalog-id','keyword','brand-place','brand-ids','standard','label','page','page-size','out']);
  const opts = {};
  for (let i=0;i<argv.length;i++) {
    const arg=argv[i];
    if (!arg.startsWith('--')) throw new Error(`Unexpected argument: ${arg}`);
    const key=arg.slice(2);
    if (!allowed.has(key) || key in opts || !argv[i+1] || argv[i+1].startsWith('--')) throw new Error(`Unknown, repeated or incomplete option: ${arg}`);
    opts[key]=argv[++i];
  }
  if (!opts.keyword?.trim()) throw new Error('--keyword is required');
  const page=Number(opts.page??1), pageSize=Number(opts['page-size']??30);
  if (!Number.isSafeInteger(page)||page<1||!Number.isSafeInteger(pageSize)||pageSize<1||pageSize>50) throw new Error('page must be >=1 and page-size must be 1..50');
  return {opts,page,pageSize};
}

export function makeBody({opts,page,pageSize}) {
  return {
    currentPage: page, pageSize, catalogIdFilter: opts['catalog-id']??'', brandIdFilter: opts['brand-ids']??'',
    standardFilter: opts.standard??'', arrangeFilter:'', labelFilter: opts.label??'', authenticationFilter:'',
    keyword: opts.keyword.trim(), sortNumber:0, satisfyStockType:'', startPrice:'', endPrice:'', demandNumber:'',
    spotFilter:1, discountFilter:1, hasDataFile:false, brandPlaceFilter: opts['brand-place']??'', secondKeyword:'',
    queryParameterValue:'', lastParamName:''
  };
}

export function normalizeResponse(json) {
  const products=json?.result?.searchResult?.productRecordList??[];
  return products.map(row=>{const p=row.productVO??{};return {c_number:p.productCode??'',product_id:p.productId??'',mpn:p.productModel??'',name:p.productName??'',brand:p.productGradePlateName??'',package:p.encapsulationModel??'',stock:p.stockNumber??null,description:p.remark??'',price_list:p.productPriceList??[],min_buy:p.minBuyNumber??null};});
}

export async function search(body) {
  const response=await fetch(URL,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json',Origin:'https://so.szlcsc.com',Referer:'https://so.szlcsc.com/global.html'},body:JSON.stringify(body)});
  const text=await response.text();
  let json; try {json=JSON.parse(text);} catch {throw new Error(`szlcsc returned non-JSON HTTP ${response.status}`);}
  if (!response.ok || json.code!==200 || json.ok!==true) throw new Error(`szlcsc search failed: HTTP ${response.status}, code ${json.code}, ok ${json.ok}`);
  return {observed_at_utc:new Date().toISOString(),endpoint:URL,http_status:response.status,business_code:json.code,ok:json.ok,request:body,total:json.totalCount??json.result?.totalCount??json.result?.searchResult?.totalCount??null,products:normalizeResponse(json),raw:json};
}

if (process.argv[1] && path.resolve(process.argv[1])===path.resolve(fileURLToPath(import.meta.url))) {
  try {const parsed=parseArgs(process.argv.slice(2)); const report=await search(makeBody(parsed)); if(parsed.opts.out){await mkdir(path.dirname(path.resolve(parsed.opts.out)),{recursive:true}); await writeFile(path.resolve(parsed.opts.out),JSON.stringify(report,null,2)+'\n',{flag:'wx'});} console.log(JSON.stringify(report,null,2));}
  catch(error){console.error(error.message);process.exitCode=1;}
}
