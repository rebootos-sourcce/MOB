/* Quick Release boundary source probe. node tests/quick-release-response.js
   Uses exact native planning functions, synthetic addresses and a deliberately
   mocked safety decision. No actual provider or semantic acceptance. */
'use strict';
const fs=require('fs');
const read=p=>fs.readFileSync(p,'utf8');
const schema=read('atuned_src/engine/schema.js'), plan=read('atuned_src/engine/plan.js'),
 release=read('atuned_src/ui/release.js'), qr=read('atuned_src/ui/quickrelease.js')+'\nfunction atuResize(){}\n';
const get=(t,n,e)=>{const s=t.indexOf('function '+n+'('),i=t.indexOf(e,s);if(s<0||i<0)throw Error(n);return t.slice(s,i+e.length);};
const native=[read('atuned_src/engine/cqflow.js').match(/var CQ_SIZES=\[[^\n]+;/)[0]+release.match(/var REL_DOSES=[^\n]+;/)[0],schema.match(/const LINES_PER_CH=\d+;/)[0],plan.match(/const RUN_MAX=\d+;/)[0],
 release.match(/var CHAN=\[[^\n]+;/)[0],get(schema,'meterKey','));}'),
 get(schema,'meterNext','return -1;}'),get(schema,'meterPlanWhole','return out;}'),
 get(schema,'meterBudget','allow:a};}')].join('\n');
const a=new Function(native+'\n'+qr+'\n'+[
 "var left=100, BY={}, calls=[], safeEnabled=true; for(var i=1;i<=12;i++)BY[i]={i:i,cf:'fixture',sq:i};",
 "var profile={meter:{unique:[]}},run={id:'run-a',open:true,phase:'idle',quickLimit:60,dose:1,rerun:false,pick:Object.values(BY)};",
 "function planAllowance(){return {left:left};} function meterGiftAt(){return null;}",
 "function srcSafe(t){calls.push(t);return t.includes('safety-fixture');}",
 "run.plan=meterPlanWhole(profile,run.pick.map(n=>n.i),CHAN.map(c=>c[0]+c[2]),25,run.pick.map(n=>n.sq));",
 "return {profile,run,calls,prepare:qrPrepare,bind:qrBindResponse,current:qrStillCurrent,setLeft:n=>left=n,disableSafety:()=>srcSafe=undefined};"
].join('\n'))();
let count=0;
const ok=(m,c)=>{if(!c)throw Error(m);count++;console.log('PASS '+m);};
const prepare=(text='I feel worried',scope='account-session-revision-a',id='request-a')=>a.prepare(a.run,a.profile,scope,id,text);
const p=prepare(), snap=p.snapshot;
ok('valid request',p.ok);
ok('native cap and whole addresses',p.request.keys.length===24);
ok('snapshot has no raw text',!Object.prototype.hasOwnProperty.call(snap,'text'));
ok('provider payload excludes scope and profile',Object.keys(p.request).sort().join(',')==='keys,requestId,text,version');
ok('snapshot and keys frozen',Object.isFrozen(snap)&&Object.isFrozen(snap.keys));
ok('request keys do not alias snapshot',p.request.keys!==snap.keys);
ok('input safety route used',a.calls.includes('I feel worried'));
for(const v of ['',null,42,'x'.repeat(1201),'x\nx','x\u202ex'])ok('bad input rejected',prepare(v).code==='input');
ok('unsafe input routed',prepare('safety-fixture').code==='safety-route');
ok('missing scope',prepare('text','').code==='scope');
ok('missing request id',prepare('text','scope','').code==='scope');
const response=()=>({version:1,requestId:'request-a',lines:snap.keys.map((key,i)=>({key,tail:'holding concern '+i}))});
const bind=r=>a.bind(snap,a.run,a.profile,'account-session-revision-a',r);
let out=bind(response());
ok('valid shape',out.ok);
ok('all exact keys',Object.keys(out.tails).length===24);
ok('candidate still requires semantic review',out.requiresSemanticReview===true);
ok('null-prototype immutable map',Object.getPrototypeOf(out.tails)===null&&Object.isFrozen(out.tails));
ok('no meter writes',a.profile.meter.unique.length===0);
ok('safety checks include first-person frame',a.calls.includes('I am holding concern 0'));
for(const [label,mut,code] of [
 ['wrong version',r=>r.version=2,'response'],['wrong request',r=>r.requestId='old','response'],
 ['extra payload',r=>r.score=10,'response'],['missing row',r=>r.lines.pop(),'response'],
 ['extra row',r=>r.lines.push(r.lines[0]),'response'],['swapped rows',r=>[r.lines[0],r.lines[1]]=[r.lines[1],r.lines[0]],'key'],
 ['unknown key',r=>r.lines[0].key='999:Llimit:0','key'],['extra row field',r=>r.lines[0].diagnosis='fixture','key'],
 ['nonstring tail',r=>r.lines[0].tail=3,'tail'],['blank tail',r=>r.lines[0].tail='  ','tail'],
 ['oversize tail',r=>r.lines[0].tail='a'.repeat(161),'tail'],['markup tail',r=>r.lines[0].tail='<b>x</b>','tail'],
 ['multi-line tail',r=>r.lines[0].tail='a\nb','tail'],['multi-sentence tail',r=>r.lines[0].tail='a. b','tail'],
 ['stem injection',r=>r.lines[0].tail='I am an invented statement','tail'],['url',r=>r.lines[0].tail='www.example.org','tail'],
 ['bidi control',r=>r.lines[0].tail='a\u202eb','tail'],['safety fixture',r=>r.lines[0].tail='safety-fixture','safety-route'],
 ['duplicate normalized text',r=>r.lines[1].tail=' HOLDING  CONCERN 0 ','duplicate'],
 ['duplicate unicode compatibility',r=>r.lines[1].tail='holding concern ０','duplicate']
]){let r=response();mut(r);ok(label,bind(r).code===code);}
ok('scope switch invalidates response',a.bind(snap,a.run,a.profile,'other',response()).code==='stale');
ok('profile switch invalidates response',a.bind(snap,a.run,{meter:{unique:[]}},snap.scope,response()).code==='stale');
for(const [field,value] of [['id','other'],['phase','run'],['open',false],['rerun',true],['quickLimit',40]]){
 const old=a.run[field];a.run[field]=value;ok('changed '+field+' invalidates',bind(response()).code==='stale');a.run[field]=old;
}
a.setLeft(7);ok('quota change invalidates old plan',bind(response()).code==='stale');a.setLeft(100);
a.profile.meter.unique.push(snap.keys[0]);ok('opened key invalidates plan',bind(response()).code==='stale');a.profile.meter.unique.pop();
const old=a.run.plan;a.run.plan=old.slice().reverse();ok('plan order invalidates',bind(response()).code==='stale');a.run.plan=old;
const pick=a.run.pick;a.run.pick=pick.map(n=>({...n}));ok('foreign addresses rejected',prepare().code==='plan');a.run.pick=pick;
ok('recovered current candidate',bind(response()).ok);
a.disableSafety();ok('missing safety checker fails closed on prepare',prepare().code==='safety-unavailable');
ok('missing safety checker fails closed on bind',bind(response()).code==='safety-unavailable');
console.log(count+' passed, 0 failed');
