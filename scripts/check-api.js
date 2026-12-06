'use strict';
const assert = require('node:assert/strict');
const {rank} = require('../lib/engine');
const materials = require('../materials.json');
const recommend = require('../api/recommend');
function response() { return { code:200, headers:{}, setHeader(k,v){this.headers[k]=v;}, status(c){this.code=c;return this;}, json(body){this.body=body;return this;} }; }
(async()=>{
 const base={category:'walls',area_m2:100,budget_kzt:0,climate:'cold',priorities:['price']};
 const priced=rank(materials,base).results.filter(x=>x.total_cost!==null);
 assert(priced.length>0); assert(priced.every(x=>x.budget_status==='over'));
 console.log('PASS zero budget is a real spending limit');
 const unknown=rank(materials,{...base,budget_kzt:1000000}).results.filter(x=>x.total_cost===null);
 assert(unknown.every(x=>x.budget_status==='unknown'));
 console.log('PASS missing prices do not imply affordability');
 for(const [name,body] of [['negative area',{...base,area_m2:-1}],['infinite budget',{...base,budget_kzt:Infinity}],['invalid category',{...base,category:'bad'}],['empty priorities',{...base,priorities:[]}],['malformed JSON','{']]) {
  const res=response(); await recommend({method:'POST',body},res);assert.equal(res.code,400,name);console.log('PASS rejects '+name);
 }
 const res=response(); await recommend({method:'GET'},res);assert.equal(res.code,405);console.log('PASS method validation');
 const original=process.env.GEMINI_API_KEY; delete process.env.GEMINI_API_KEY;
 for(const category of ['walls','insulation','roofing','floors','facade']){
  const out=response();await recommend({method:'POST',body:{...base,category,priorities:['price','price','durability']}},out);assert.equal(out.code,200);assert.equal(out.body.mode,'fallback');assert(out.body.materials.length>=2);assert(out.body.materials.every(m=>m.category===category));assert.equal(out.body.ranking.weights.price,3);console.log('PASS '+category+' fallback and duplicate priority handling');
 }
 if(original!==undefined)process.env.GEMINI_API_KEY=original;
})();
