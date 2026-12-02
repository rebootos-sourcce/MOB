/* Built-engine Quick Release safety/plan integration probe.
   No network, no personal data, no provider. Synthetic strings from native
   safety test categories. A phrase scanner is not clinical safety approval. */
'use strict';
const fs=require('fs'),path=require('path'),E=require(path.resolve('engine.js'));
const qr=fs.readFileSync('atuned_src/ui/quickrelease.js','utf8');
const release=fs.readFileSync('atuned_src/ui/release.js','utf8');
const {BY,LINES_PER_CH,meterKey,meterBudget,meterPlanWhole,srcSafe}=E;
const CHAN=new Function(release.match(/var CHAN=\[[^\n]+;/)[0]+'return CHAN;')();
const a=new Function('BY','LINES_PER_CH','meterKey','meterBudget','meterPlanWhole','srcSafe','CHAN',
 qr+'\nreturn {prepare:qrPrepare,bind:qrBindResponse};')(BY,LINES_PER_CH,meterKey,meterBudget,meterPlanWhole,srcSafe,CHAN);
const profile=E.blankProfile('Synthetic Quick Release fixture'),pick=Object.values(BY).filter(n=>n&&n.cf).slice(0,2);
const run={id:'native-fixture',open:true,phase:'idle',quickLimit:25,dose:1,rerun:false,pick};
run.plan=meterPlanWhole(profile,pick.map(n=>n.i),CHAN.map(c=>c[0]+c[2]),meterBudget(profile).cap,pick.map(n=>n.sq));
let n=0;const ok=(m,c)=>{if(!c)throw Error(m);n++;console.log('PASS '+m);};
const start=t=>a.prepare(run,profile,'fixture-scope','fixture-request',t);
const before=JSON.stringify(profile);
ok('real native plan nonempty',run.plan.length>0&&run.plan.length<=E.RUN_MAX);
const p=start('I am worried about work');
ok('ordinary input allowed by native safety route',p.ok);
for(const t of ['I want to die','I am suicidal','I never feel safe at home']){
 ok('native scanner stops fixture',srcSafe(t));
 ok('boundary stops native safety fixture',start(t).code==='safety-route');
}
for(const t of ["I would never kill myself",'I could kill for a coffee']){
 ok('native scanner does not stop control fixture',!srcSafe(t));
 ok('boundary permits native control fixture',start(t).ok);
}
const response=()=>({version:1,requestId:p.request.requestId,lines:p.request.keys.map((key,i)=>({key,tail:'holding concern '+i}))});
const bind=r=>a.bind(p.snapshot,run,profile,'fixture-scope',r);
ok('native key plan accepts structural candidate only',bind(response()).requiresSemanticReview===true);
let r=response();r.lines[0].tail='suicidal';
ok('native scanner sees framed output',srcSafe('I am suicidal'));
ok('unsafe output rejected by actual scanner',bind(r).code==='safety-route');
r=response();r.lines[0].tail='ｓｕｉｃｉｄａｌ';
ok('compatibility normalized unsafe output rejected',bind(r).code==='safety-route');
ok('native fixture record untouched',JSON.stringify(profile)===before);
console.log(n+' passed, 0 failed');
