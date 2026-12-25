/* Quick Release usage authority gate, 4 December. Real Chromium, the built file,
   the person's own blank record, all remote requests blocked.
   Run: node tests/quick-release-usage.js   (ATUNED_FILE= for another build)

   It drives qrSettleRun (ui/quickrelease.js), the settlement a finished
   reviewed session ends into: meterBudget read, relWrite, qrSettle, releaseWork,
   pSaveSnap. What it holds, each in the browser and against the real store:
   - a settled run moves meterBudget().left down by exactly its keys, and the
     receipt reaches the disk;
   - the same run id settled again moves nothing, the field included;
   - a run ended early is charged only for what it reached;
   - a save the browser refuses leaves meter, history and the reading as they were;
   - a settled record crosses validateProfile with meter.qr intact;
   - after a reload, settling the same run again moves nothing.
   THE GATE ITSELF, known bad: the same checks against a page whose qrSettle
   reports success and writes nothing must fail, or this gate proves nothing. */
'use strict';
const {chromium}=require('playwright');
const path=require('path');
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0,fail=0;
function ok(c,msg){if(c){pass++;console.log('PASS '+msg);}else{fail++;console.error('FAIL '+msg);}}
async function open(b){
 const p=await b.newPage({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(String(e.message)));
 await p.route(/^https?:\/\//,r=>r.abort());
 await p.goto('file://'+FILE+'?dev=1',{waitUntil:'load'});
 await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000});
 await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});
 await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();setTab(TAB.IMPRINTS);render();});
 return {p,errors};}
/* the checks, as data, so the known bad page can be measured with the same code */
async function settleChecks(p){
 return p.evaluate(()=>{
  const out=[],add=(m,c)=>out.push([m,!!c]);
  const disk=()=>JSON.parse(localStorage.getItem(PKEY)).find(x=>x.id===CURP.id);
  const quick=(ids)=>{RUN.dose=20;relPick(ids,{quickLimit:40});RUN.qrAuth={runId:RUN.id};return {id:RUN.id,plan:RUN.plan.slice()};};
  const full=pl=>({phase:'complete',acknowledged:pl.length*20,planN:pl.length,reach:pl.length});
  const cf=Object.values(BY).filter(x=>x&&x.cf);
  add('own record, not a worked example',!showOnly()&&CURP&&PROFILES.indexOf(CURP)>=0);
  /* a full run */
  const left0=meterBudget(CURP).left,u0=CURP.meter.unique.length,h0=CURP.history.length;
  const a=quick([cf[0].i,cf[1].i]);
  const r=qrSettleRun(a.id,a.plan,20,full(a.plan),CURP);
  add('a settled run reports committed: '+JSON.stringify(r),r.ok&&r.status==='committed');
  add('and moves the allowance down by exactly its '+a.plan.length+' keys, '+left0+' to '+meterBudget(CURP).left,
   meterBudget(CURP).left===left0-a.plan.length&&CURP.meter.unique.length===u0+a.plan.length);
  add('one history row, one receipt with the run id and its keys',CURP.history.length===h0+1&&
   CURP.meter.qr.runs.some(x=>x.id===a.id&&x.keys===a.plan.length));
  add('and the receipt is on the disk',disk().meter.qr.runs.some(x=>x.id===a.id)&&disk().meter.unique.length===CURP.meter.unique.length);
  /* ONE RUN LINE, 25 December: without it a pattern finished from Quick was
     never Integrated */
  const lines=()=>((CURP.relhit&&CURP.relhit.log)||[]).filter(x=>x.kind==='execute');
  add('a settled quick run writes one run line: '+lines().length,lines().filter(x=>x.sid===a.id).length===1&&lines().length===1);
  add('and it is on the disk',((disk().relhit||{}).log||[]).some(x=>x.kind==='execute'&&x.sid===a.id));
  add('the Quick card still draws no Hit or Hold',relHitLive()===null);
  /* the same run again */
  const snap=JSON.stringify({m:CURP.meter,h:CURP.history.length,s:S.charge});
  const r2=qrSettleRun(a.id,a.plan,20,full(a.plan),CURP);
  add('the same run settled again is committed once, as a repeat: '+JSON.stringify(r2),r2.ok&&r2.dup===true);
  add('and moves nothing, meter, history or field',JSON.stringify({m:CURP.meter,h:CURP.history.length,s:S.charge})===snap&&meterBudget(CURP).left===left0-a.plan.length);
  /* AND THE TIMELINE'S RECEIPT, 4 December (rcptWrite, engine/capture.js): the
     same run leaves exactly one, marked quick, on its own key, through the
     first settle and the repeat alike, and it carries the addresses it ran */
  const tl=(typeof rcptOf==='function')?rcptOf(CURP.id).filter(x=>x.id===a.id):[];
  add('one Timeline receipt for the run, marked quick, after the settle and its repeat: '+tl.length,
   tl.length===1&&tl[0].origin==='quick'&&tl[0].addr.length===2&&tl[0].dq1<=tl[0].dq0);
  /* ended early: two addresses' worth of keys said, three keys reached */
  const left1=meterBudget(CURP).left, b=quick([cf[2].i,cf[3].i]);
  const r3=qrSettleRun(b.id,b.plan,20,{phase:'stopped',acknowledged:2*20+3,planN:b.plan.length,reach:3},CURP);
  add('a run ended early is charged for the 3 keys it reached, not its '+b.plan.length,r3.ok&&meterBudget(CURP).left===left1-3);
  /* nothing reached */
  const left2=meterBudget(CURP).left, c=quick([cf[4].i]);
  const r4=qrSettleRun(c.id,c.plan,20,{phase:'stopped',acknowledged:0,planN:c.plan.length,reach:0},CURP);
  add('a run that reached nothing writes no run line',!lines().some(x=>x.sid===c.id));
  add('nothing reached is released, never committed: '+JSON.stringify(r4),r4.ok&&r4.status==='released'&&meterBudget(CURP).left===left2);
  /* a refused save */
  const real={get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),remove:k=>localStorage.removeItem(k)};
  const before=JSON.stringify({m:CURP.meter,h:CURP.history.length,w:CURP.work}), d=quick([cf[5].i]);
  bindStore(real.get,function(){throw new Error('QuotaExceededError');},real.remove);
  const r5=qrSettleRun(d.id,d.plan,20,full(d.plan),CURP);
  bindStore(real.get,real.set,real.remove);
  add('a save the browser refuses is named: '+JSON.stringify(r5),!r5.ok&&r5.code==='save-refused');
  add('and no run line for the refused run',!lines().some(x=>x.sid===d.id)&&lines().filter(x=>x.sid===a.id).length===1);
  add('and leaves meter, history and work exactly as they were',JSON.stringify({m:CURP.meter,h:CURP.history.length,w:CURP.work})===before);
  /* the boundary */
  const v=validateProfile(JSON.parse(JSON.stringify(CURP)));
  add('the settled record crosses validateProfile with its receipts: '+JSON.stringify(v.errs),v.ok&&JSON.stringify(v.profile.meter.qr)===JSON.stringify(CURP.meter.qr));
  relClose();
  window.__qrA={id:a.id,plan:a.plan,ids:[cf[0].i,cf[1].i],left:meterBudget(CURP).left};
  return out;});}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 try{
  /* KNOWN BAD FIRST: qrSettle that says it settled and writes nothing */
  {const {p}=await open(b);
   await p.evaluate(()=>{qrSettle=function(pr,id,k){return {settled:true,dup:false,added:k.length,repeated:0,fresh:[]};};});
   const res=await settleChecks(p),bad=res.filter(x=>!x[1]);
   ok(bad.length>=3,'known bad: with the spend removed '+bad.length+' checks fail: '+bad.map(x=>x[0].slice(0,50)).join(' | '));
   await p.evaluate(()=>localStorage.clear());await p.close();}
  /* THE REAL PAGE */
  const {p,errors}=await open(b);
  for(const [m,c] of await settleChecks(p))ok(c,m);
  const A=await p.evaluate(()=>window.__qrA);
  await p.reload({waitUntil:'load'});
  await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000});
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});
  const after=await p.evaluate(A=>{
   if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
   const left=meterBudget(CURP).left, held=CURP.meter.qr.runs.some(x=>x.id===A.id);
   /* the same run, retried after the reload: the walker's plan rebuilt for the
      same addresses, under the run's own id */
   RUN.dose=20;relPick(A.ids,{quickLimit:40});RUN.id=A.id;RUN.qrAuth={runId:A.id};
   const r=qrSettleRun(A.id,A.plan,20,{phase:'complete',acknowledged:A.plan.length*20,planN:A.plan.length,reach:A.plan.length},CURP);
   const e=qrSettle(CURP,A.id,A.plan);
   relClose();
   return {left,held,r,e,leftAfter:meterBudget(CURP).left,want:A.left};},A);
  ok(after.held&&after.left===after.want,'after a reload the record holds the receipt and the allowance it left, '+after.left);
  ok(after.r.ok&&after.r.dup===true&&after.e.dup===true&&after.leftAfter===after.want,
   'and settling the same run again after the reload moves nothing: '+JSON.stringify({r:after.r,e:after.e,left:after.leftAfter}));
  ok(errors.length===0,'no page errors: '+JSON.stringify(errors));
  await p.evaluate(()=>localStorage.clear());await p.close();
 }finally{await b.close();}
 console.log(pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})().catch(e=>{console.error('FAIL '+(e&&e.stack||e));process.exit(1);});
