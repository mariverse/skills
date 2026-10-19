import test from 'node:test';
import assert from 'node:assert/strict';
import {makeBody,normalizeResponse,parseArgs} from '../scripts/szlcsc-search.mjs';

test('domestic search uses storefront field names and dollar multi-value syntax',()=>{
  const parsed=parseArgs(['--catalog-id','313','--keyword','100nF','--standard','0402$0603','--brand-ids','11714$63','--brand-place','中国大陆','--page-size','5']);
  assert.deepEqual(makeBody(parsed),{currentPage:1,pageSize:5,catalogIdFilter:'313',brandIdFilter:'11714$63',standardFilter:'0402$0603',arrangeFilter:'',labelFilter:'',authenticationFilter:'',keyword:'100nF',sortNumber:0,satisfyStockType:'',startPrice:'',endPrice:'',demandNumber:'',spotFilter:1,discountFilter:1,hasDataFile:false,brandPlaceFilter:'中国大陆',secondKeyword:'',queryParameterValue:'',lastParamName:''});
});

test('response normalization preserves identity, package and procurement fields',()=>{
  const p=normalizeResponse({result:{searchResult:{productRecordList:[{productVO:{productCode:'C1',productId:'2',productModel:'X',productName:'100nF ±5% 50V',productGradePlateName:'Maker',encapsulationModel:'0603',stockNumber:12,remark:'X7R',productPriceList:[{productPrice:0.01}],minBuyNumber:1}}]}}});
  assert.deepEqual(p,[{c_number:'C1',product_id:'2',mpn:'X',name:'100nF ±5% 50V',brand:'Maker',package:'0603',stock:12,description:'X7R',price_list:[{productPrice:0.01}],min_buy:1}]);
});

test('invalid CLI inputs fail before network use',()=>{
  assert.throws(()=>parseArgs([]));
  assert.throws(()=>parseArgs(['--keyword','x','--page-size','51']));
  assert.throws(()=>parseArgs(['--keyword','x','--unknown','1']));
});
