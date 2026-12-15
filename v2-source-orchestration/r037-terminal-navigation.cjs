'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
function cut(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j);}
const routes=cut('function obV2RouteChoices(){','function obOpen(');
const end=cut('function obEndCard(){','/* ---- one listener');
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name);}
const keys=['discover','play','flow','embody'];
const TAB={REFLECT:'r',ENERGY:'e',RITUAL:'f',KNOW:'k'};
const TABDEF=keys.map((sec,i)=>({sec,k:Object.values(TAB)[i]}));
function render(blocked,confirmation=true){
 const OB={v2Preview:true,v2ProposalBlocked:blocked,v2Return:{lines:3,planned:4,addrs:[46],confirmation:confirmation?{}:null}};
 return new Function('OB','obCard','obV2ProposalHTML',routes+end+';return obEndCard();')(OB,(...a)=>a,()=>'<p>practice</p>');
}
function go(key,mode,step=9){
 let active=true,logs=[];
 const OB={v2Preview:true,open:true,step,v2Return:step===9?{}:null,v2ProposalBlocked:mode==='blocked'};
 const ok=new Function('OB','OB_NSTEPS','OB_END','obV2Context','setTab','TABDEF','TAB','obClose',routes+";return obV2RouteGo("+JSON.stringify(key)+");")(OB,9,9,()=>active,k=>logs.push(k),TABDEF,TAB,how=>{logs.push(how);if(mode==='stale')active=false;});
 return {ok,logs:logs.join(',')};
}
check('verified post-release card displays all four existing route controls',()=>{const a=render(false);assert.equal(a[1],'Partial release saved.');for(const k of keys)assert(a[2].includes('data-ob-route="'+k+'"'));assert(a[3].includes('data-ob="endin"'));});
check('uncertain save hides routes but retains exit',()=>{let a=render(true);assert(!a[2].includes('data-ob-route'));assert(a[3].includes('data-ob="endin"'));});
check('unverified terminal receipt exposes no route controls',()=>{assert(!render(false,false)[2].includes('data-ob-route'));});
for(let i=0;i<keys.length;i++){
 const k=keys[i],target=Object.values(TAB)[i];
 check(k+' verified terminal route closes and navigates',()=>{let q=go(k,'ok');assert.equal(q.ok,true);assert.equal(q.logs,'end,'+target);});
 check(k+' stale terminal route cannot navigate after close',()=>{let q=go(k,'stale');assert.equal(q.ok,false);assert.equal(q.logs,'end');});
 check(k+' blocked terminal route refuses before close',()=>{let q=go(k,'blocked');assert.equal(q.ok,false);assert.equal(q.logs,'');});
}
check('pre-release route stays unchanged',()=>{let q=go('discover','ok',8);assert.equal(q.ok,true);assert.equal(q.logs,'done,r');});
check('unknown route does nothing',()=>{let q=go('other','ok');assert.equal(q.ok,false);assert.equal(q.logs,'');});
new Function(src);
console.log(n+' R037 terminal navigation source checks passed (simulated host).');
