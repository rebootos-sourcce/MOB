/* Request lifecycle source probe. Native planner functions, synthetic profile,
   mock safety and transport. No network, provider or native browser acceptance. */
'use strict';
const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8');
const schema=read('atuned_src/engine/schema.js'),plan=read('atuned_src/engine/plan.js'),
 release=read('atuned_src/ui/release.js'),qr=read('atuned_src/ui/quickrelease.js');
const get=(t,n,e)=>{const s=t.indexOf('function '+n+'('),i=t.indexOf(e,s);if(s<0||i<0)throw Error(n);return t.slice(s,i+e.length);};
const native=[schema.match(/const LINES_PER_CH=\d+;/)[0],plan.match(/const RUN_MAX=\d+;/)[0],
 release.match(/var CHAN=\[[^\n]+;/)[0],get(schema,'meterKey','));}'),
 get(schema,'meterNext','return -1;}'),get(schema,'meterPlanWhole','return out;}'),
 get(schema,'meterBudget','allow:a};}')].join('\n');
const a=new Function(native+'\n'+qr+'\n'+[
 "var BY={1:{i:1,cf:'fixture',sq:1}}, profile={meter:{unique:[]}}, left=100;",
 "var run={id:'run',open:true,phase:'idle',quickLimit:25,rerun:false,pick:[BY[1]]};",
 "function planAllowance(){return {left:left};} function meterGiftAt(){return null;}",
 "function srcSafe(t){return t.includes('safety-fixture');}",
 "run.plan=meterPlanWhole(profile,[1],CHAN.map(c=>c[0]+c[2]),25,[1]);",
 "return {run,profile,owner:qrRequestOwner,prepare:qrPrepare,bind:qrBindResponse,setLeft:n=>left=n};"
].join('\n'))();
let n=0;
const ok=(m,c)=>{if(!c)throw Error(m);n++;console.log('PASS '+m);};
const ctx={run:a.run,profile:a.profile,scope:'session-revision'},calls=[];
const response=req=>({version:1,requestId:req.requestId,lines:req.keys.map((key,i)=>({key,tail:'holding concern '+i}))});
const fakeAbort=()=>({signal:{aborted:false},abort(){this.signal.aborted=true;}});
const transport=(req,signal)=>new Promise((resolve,reject)=>calls.push({req,signal,resolve,reject}));
const owner=a.owner(()=>ctx,transport,fakeAbort);
(async()=>{
 let p=owner.start('a','I feel worried');
 ok('pending after start',owner.pending());
 ok('only request payload crosses transport',Object.keys(calls[0].req).sort().join(',')==='keys,requestId,text,version');
 let q=owner.start('b','I feel worried');
 ok('superseded signal aborted',calls[0].signal.aborted);
 calls[0].resolve(response(calls[0].req));ok('late superseded response cancelled',(await p).code==='cancelled');
 ok('superseded completion cannot clear newer request',owner.pending());
 calls[1].resolve(response(calls[1].req));let out=await q;
 ok('latest response accepted as candidate only',out.ok&&out.requiresSemanticReview===true&&out.snapshot.requestId==='b');
 ok('settled request no longer pending',!owner.pending());
 p=owner.start('c','I feel worried');owner.cancel();ok('explicit cancel aborts',calls[2].signal.aborted&&!owner.pending());
 calls[2].resolve(response(calls[2].req));ok('ignoring abort cannot deliver response',(await p).code==='cancelled');
 p=owner.start('d','I feel worried');ctx.scope='new-session';calls[3].resolve(response(calls[3].req));
 ok('scope changed during transport',(await p).code==='stale');ctx.scope='session-revision';
 p=owner.start('e','I feel worried');a.setLeft(0);calls[4].resolve(response(calls[4].req));
 ok('balance changed during transport',(await p).code==='stale');a.setLeft(100);
 p=owner.start('f','I feel worried');calls[5].reject(Error('fixture secret'));
 out=await p;ok('transport error is generic',out.code==='generation-failed'&&!JSON.stringify(out).includes('fixture secret'));
 ok('error clears pending',!owner.pending());
 const before=calls.length;
 ok('invalid input never leaves host',(await owner.start('g','')).code==='input'&&calls.length===before);
 ok('normalized safety stop before transport',(await owner.start('h','ｓａｆｅｔｙ-fixture')).code==='safety-route'&&calls.length===before);
 ok('missing transport fails closed',(await a.owner(()=>ctx,null,fakeAbort).start('i','text')).code==='transport-unavailable');
 ok('missing cancellation controller fails closed',(await a.owner(()=>ctx,transport,()=>null).start('i','text')).code==='cancellation-unavailable'&&calls.length===before);
 const prep=a.prepare(a.run,a.profile,ctx.scope,'j','I feel worried');
 for(const v of ['＜b＞text＜/b＞','Ｉ ａｍ an invented statement','ｈｔｔｐｓ／site','a\u00adb','a\u061cb','a\ud800b','I’m letting go of x']){
  let res=response(prep.request);res.lines[0].tail=v;
  ok('reject compatibility/control/stem tail',a.bind(prep.snapshot,a.run,a.profile,ctx.scope,res).code==='tail');
 }
 let res=response(prep.request);res.lines[0].tail='ｓａｆｅｔｙ-fixture';
 ok('normalized output safety check',a.bind(prep.snapshot,a.run,a.profile,ctx.scope,res).code==='safety-route');
 ok('no metering or records changed',a.profile.meter.unique.length===0);
 console.log(n+' passed, 0 failed');
})().catch(e=>{throw e;});
