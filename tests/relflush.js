#!/usr/bin/env node
/* ============================================================
   WHAT WAS RELEASED LEAVES THE IMPRINTS PLATE, 22 December.

   env NODE_PATH=$(npm root -g) node tests/relflush.js
   ATUNED_FILE=file   runs against another build, for checking the checker

   The owner: "When I complete a release and come back to my Imprints page,
   the items that I just ran do not flush from my right panel, which makes me
   think they are not being shown as completed."

   The right panel is the Release plate, one card per pick, and the picks are
   IMP_PICK. Nothing ever took an address out of it once it had run, so a
   finished run came back to the same cards with Release still lit. Measured
   on trunk before the fix: three picks, a run to its end through the real
   Release button, a close, and three cards still on the plate.

   WHAT IT HOLDS, in real Chromium, on a record with charge on every address:
     a full Release, started by the plate's own button and walked to its
       results, leaves no card for what it ran on return to the page, Release
       is off, and the bank rows it ran are no longer picked;
     a pick the run did not run stays, one the run ran leaves;
     a run ended partway keeps the address it stopped inside (released only
       partway) and sheds the ones it finished;
     a Quick Release, through qrSettleRun, the writer the Quick journey commits
       through (relCoolDown refuses a quick run), does the same;
     a save the browser refused leaves the plate as it was;
     and after a release, in the same visit and after a reload, the plate is
       not refilled (impSeedPicks).
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const errs=[];
 for(const [W0,H0] of [[1600,1000],[1440,900]]){
  const T=W0+': ';
  const pg=await browser.newPage({viewport:{width:W0,height:H0}});
  pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  /* the plate as a person sees it: its cards, what ticks the bank, Release */
  const plate=()=>pg.evaluate(()=>({
   cards:[...document.querySelectorAll('#strel [data-rm]')].map(x=>+x.getAttribute('data-rm')),
   picks:Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number),
   runOff:!!(document.getElementById('strun')||{}).disabled,
   tab:S.tab===TABREAL(TAB.IMPRINTS)})); /* one page with the Journal since 25 December */
  const fresh=async n=>{
   await pg.evaluate(k=>{if(typeof obClose==='function')obClose(); relClose&&RUN.open&&relClose();
    CHARGES.forEach(c=>{S.charge[c]=7;}); setTab(TAB.IMPRINTS);
    IMP_PICK={}; compute().carrying.slice(0,k).forEach(x=>{IMP_PICK[x.i]=1;}); impRender(); stRelPanel();},n);
   await pg.waitForTimeout(500);};
  /* walks an opened run to its results the way release2.js does, every line said */
  const walk=()=>pg.evaluate(()=>{relTicker(false);RUN.phase='run';RUN.idx=RUN.plan.length-1;RUN.pass=3;RUN.halted=false;RUN.paused=true;
   relCoolDown(); RUN.settleAt=Date.now()-REL_SETTLE_S*1000-1;RUN.settled=false;relSecond();
   return {done:RUN.done,saved:RUN.saved};});
  const back=async()=>{await pg.evaluate(()=>{relClose();setTab(TAB.STORY);}); await pg.waitForTimeout(250);
   await pg.evaluate(()=>{setTab(TAB.IMPRINTS);}); await pg.waitForTimeout(700); return plate();};
  try{
  /* ---- 1. a full Release, started by the plate's own button ---- */
  await fresh(3);
  const p0=await plate();
  ok(p0.cards.length===3&&p0.picks.length===3&&!p0.runOff,T+'three picks make three cards and Release is lit: '+JSON.stringify(p0));
  await pg.click('#strel #strun'); await pg.waitForTimeout(400);
  const o=await pg.evaluate(()=>({open:RUN.open,n:RUN.queue.length}));
  ok(o.open&&o.n===3,T+'the plate button opens the run on its three picks: '+JSON.stringify(o));
  const w=await walk();
  ok(w.done&&w.saved,T+'the run walked to its results and the record kept it: '+JSON.stringify(w));
  const p1=await back();
  ok(p1.tab&&p1.cards.length===0,T+'FULL RELEASE: no card is left on the plate on return: '+JSON.stringify(p1));
  ok(p1.picks.length===0&&p1.runOff,T+'FULL RELEASE: nothing is picked in the bank and Release is off: '+JSON.stringify(p1));

  /* ---- 2. a pick the run did not run stays ---- */
  await fresh(4);
  const keep=await pg.evaluate(()=>{const ids=Object.keys(IMP_PICK).map(Number); const run=ids.slice(0,3), stays=ids[3];
   relPick(run); return {run,stays};});
  await walk();
  const p2=await back();
  ok(JSON.stringify(p2.cards)===JSON.stringify([keep.stays]),T+'a pick that was not in the run stays, the three that ran leave: '+JSON.stringify([p2.cards,keep]));

  /* ---- 3. a run ended partway keeps the address it stopped inside ---- */
  await fresh(3);
  const part=await pg.evaluate(()=>{
   const ids=Object.keys(IMP_PICK).map(Number); relPick(ids);
   /* stopped inside the second address: every key of the first said, one of the second's */
   const first=RUN.plan.filter(k=>k.split(':')[0]===RUN.plan[0].split(':')[0]).length;
   RUN.phase='run';RUN.idx=first;RUN.pass=1;RUN.halted=true;
   const keys=relSettlementSlice().keys.slice(), plan=RUN.plan.slice();
   const whole=a=>plan.filter(k=>k.split(':')[0]===String(a)).every(k=>keys.indexOf(k)>=0);
   const want={gone:ids.filter(whole),stays:ids.filter(a=>!whole(a))};
   relCoolDown(); return {want,saved:RUN.saved,plan:plan.length,keys:keys.length};});
  const p3=await back();
  ok(part.saved&&part.keys<part.plan&&part.want.stays.length>0&&part.want.gone.length>0,T+'the fixture really stops partway through the plan: '+JSON.stringify(part));
  ok(JSON.stringify(p3.cards.slice().sort())===JSON.stringify(part.want.stays.slice().sort()),
   T+'ENDED PARTWAY: only an address every key of which was reached leaves, the rest stay: '+JSON.stringify([p3.cards,part.want]));

  /* ---- 5. a Quick Release, through qrSettleRun, the Quick journey's own writer ---- */
  await fresh(2);
  const q5=await pg.evaluate(()=>{
   const ids=Object.keys(IMP_PICK).map(Number); relPick(ids,{quickLimit:40}); RUN.dose=20;
   RUN.qrAuth={runId:RUN.id}; const plan=RUN.plan.slice(), n=plan.length, ack=n*20;
   /* the terminal observation the journey hands over, its reach read off the engine's own count */
   const r=qrSettleRun(RUN.id,plan,20,{phase:'complete',planN:n,acknowledged:ack,reach:relReachedCount(n,Math.floor(ack/20),ack%20)},CURP);
   return {r:r&&(r.status||r.code),n};});
  const p5=await back();
  ok(q5.r==='committed'&&p5.cards.length===0&&p5.picks.length===0,T+'QUICK RELEASE, the Quick journey writer, the plate is clear on return: '+JSON.stringify([q5,p5]));

  /* ---- 6. a refused save leaves the plate as it was ---- */
  await fresh(2);
  const r6=await pg.evaluate(()=>{relPick(Object.keys(IMP_PICK).map(Number));
   RUN.phase='run';RUN.idx=RUN.plan.length-1;RUN.pass=3;RUN.halted=false;
   const save=pSaveSnap; try{pSaveSnap=()=>false; relCoolDown();} finally{pSaveSnap=save;}
   return {saved:RUN.saved};});
  const p6=await back();
  ok(r6.saved===false&&p6.cards.length===2&&p6.picks.length===2,T+'REFUSED SAVE: the run is not on the record, so both picks stay: '+JSON.stringify([r6,p6]));

  /* ---- 7. it survives a reload: the record holds the run and the reseed does not offer it again ---- */
  /* a reload empties IMP_PICK and the page seeds it again with the three heaviest addresses holding
     anything (impSeedPicks), so the run is made on exactly what that seed offers and the page reloaded
     once more: those are the addresses a plate that forgot the release would put straight back */
  const reopen=async()=>{await pg.reload({waitUntil:'load'}); await booted(pg);
   await pg.evaluate(()=>{if(typeof obClose==='function')obClose(); setTab(TAB.IMPRINTS);}); await pg.waitForTimeout(900); return plate();};
  /* CHANGED 27 December: after a release the plate is empty, or holds what is left of the person's own
     picks. It is never refilled with three of the engine's choosing (found walking the live site) */
  await pg.evaluate(()=>{relPick(Object.keys(IMP_PICK).map(Number));}); await walk(); await back();
  /* a visit that has not offered anything yet, the case the walk met straight after its first release */
  await pg.evaluate(()=>{STV.impSeedFor=null;});
  const same=await back();
  ok(same.cards.length===0&&same.picks.length===0,T+'AFTER A RELEASE: nothing the person did not choose is put on the plate: '+JSON.stringify(same));
  const before=await pg.evaluate(()=>(CURP.meter.unique||[]).length);
  const p7=await reopen(), kept=await pg.evaluate(()=>(CURP.meter.unique||[]).length);
  ok(before>0&&kept===before,T+'RELOAD: the record still holds what was released: '+JSON.stringify([before,kept]));
  ok(p7.cards.length===0&&p7.picks.length===0&&p7.runOff,T+'RELOAD: the plate is still empty and Release is off: '+JSON.stringify(p7));
  }catch(e){FAIL++;console.log('  FAIL '+T+'threw '+e.message);}
  await pg.close();
 }
 await browser.close();
 ok(errs.length===0,'no page error: '+errs.slice(0,3).join(' | '));
 console.log(PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})();
