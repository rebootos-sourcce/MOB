'use strict';
// Actual delegated V2 click handler; controlled DOM and host, not native app.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
new Function(src);
const i=src.indexOf('/* ---- one listener for the whole sheet ---- */'),j=src.indexOf('/* THE HAND OFF, WRITTEN',i);
assert(i>=0&&j>i);
function run(s){
 const OB={open:true,v2Preview:true,step:s.step??9,v2Proposal:{id:'current'}};
 let handler,calls=[];
 const el={getAttribute:k=>k==='data-ob-route'?'discover':k==='data-ob-practice'?'start':k==='data-ob-from'?'none':s.action,
 closest:q=>q==='#ob'?{}:q==='#ob .obx-slot'?(s.active?{}:null):q==='[data-ob-route]'&&s.action==='route'?el:q==='[data-ob]'&&s.action!=='route'?el:null};
 new Function('addEventListener','OB','OB_END','obV2Stale','obV2RouteGo','obV2PracticeAction','obRender','obV2FocusPractice','obV2AcceptProposal','obV2Propose','document',src.slice(i,j))((type,fn)=>handler=fn,OB,9,()=>false,()=>calls.push('route'),()=>{calls.push('practice');return true},()=>calls.push('render'),()=>calls.push('focus'),()=>{calls.push('accept');return true},()=>{calls.push('propose');return true},{getElementById:()=>({value:'46'})});
 handler({target:el,isTrusted:s.trusted});
 if(!OB.v2Proposal)calls.push('decline');
 return calls;
}
let n=0;
for(const action of ['route','v2practice','v2accept','v2propose','v2decline']){
 for(const [active,trusted,allow] of [[true,true,true],[false,true,false],[true,false,false],[false,false,false]]){
  const calls=run({action,active,trusted});
  assert.equal(calls.length>0,allow,JSON.stringify({action,active,trusted,calls}));n++;
 }
}
for(const action of ['v2practice','v2accept','v2propose','v2decline']){
 assert.deepEqual(run({action,active:true,trusted:true,step:7}),[]);n++;
}
console.log(n+' exact delegated route/practice checks passed (simulated host).');
