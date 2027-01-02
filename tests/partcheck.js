#!/usr/bin/env node
/* WHAT TO CHECK AT A PART, the owner's readings okayed 27 December. node tests/partcheck.js
   ATUNED_FILE=other.html  runs against another build, for checking the checker.

   PC1 only the okayed parts have a reading, legs and feet among them; the unmarked rows have none
   PC2 left is inside, right is what you do; a one side answer holds only its side
   PC3 every line is offered to check: no diagnosis, no cause of a pain, no harmless, no illness word
   PC4 on the Body page a part says it on hover and on a press, at both widths; a part with no reading says nothing
   PC5 no page errors */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
const YES=['Head','Back of head','Neck','Shoulder','Chest','Abdomen','Palm','Back of hand','Hip','Sacrum','Mid back',
  'Thigh','Back of thigh','Knee','Back of knee','Shin','Calf','Ankle','Foot','Heel','Trap','Upper back'];
const BAD=/\byour pain\b|\bpain is\b|harmless|lockjaw|diagnos|symptom|disorder|disease|syndrome|migraine|arthritis|\bibs\b|reflux|sciatica|anxiety|depress|trauma|\u2014|\u2013/i;
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[390,844]]){
  const ctx=await browser.newContext({viewport:{width:W,height:H},isMobile:W<700,hasTouch:W<700});
  await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE); await pg.waitForTimeout(1500); await pg.keyboard.press('Escape');
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(1800); await pg.mouse.move(2,2);
  if(W>700){
   const d=await pg.evaluate(()=>{
    const regs=[...new Set(BMREG.front.concat(BMREG.back).map(r=>r[0]))];
    const all=[];regs.forEach(n=>['','l','r'].forEach(s=>partCheck(n,s).forEach(x=>all.push(x.lab+'. '+x.text))));
    return {has:regs.filter(n=>partCheck(n,'').length),keys:Object.keys(PARTCHECK),all,
     hl:partCheck('Hip','l'),hr:partCheck('Hip','r'),neck:partCheck('Neck',''),knee:partCheck('Knee','l'),foot:partCheck('Foot','r')};});
   ok(d.has.slice().sort().join()===YES.slice().sort().join(),'PC1 parts with a reading: '+d.has);
   ok(d.keys.every(k=>YES.includes(k)),'PC1 no row for a part the figure does not have: '+d.keys);
   ok(d.hl.length===1&&/^Left side, inside you/.test(d.hl[0].lab),'PC2 left hip is inside only '+JSON.stringify(d.hl));
   ok(d.hr.length===1&&/^Right side, what you do/.test(d.hr[0].lab),'PC2 right hip is action only '+JSON.stringify(d.hr));
   ok(d.neck.length===3&&/which way to go/.test(d.neck[2].text),'PC2 neck holds both sides and the throat '+JSON.stringify(d.neck));
   ok(d.knee.length===2&&/have not admitted/.test(d.knee[0].text)&&/What step is waiting/.test(d.knee[1].text),'PC2 left knee '+JSON.stringify(d.knee));
   ok(d.foot.length===3&&/stopping you/.test(d.foot[0].text)&&/feet hurt/.test(d.foot[2].lab)&&!d.knee.some(x=>/feet/.test(x.lab)),'PC2 right foot, and the feet line only on feet '+JSON.stringify(d.foot));
   const bad=d.all.filter(t=>BAD.test(t)); ok(!bad.length,'PC3 barred words: '+bad.join(' | '));
   const flat=d.all.filter(t=>!/\?/.test(t)&&!/^(Upper belly)/.test(t)); ok(!flat.length,'PC3 a line with no question: '+flat.join(' | '));}
  /* the answer a press opens, read off the panel */
  const read=async key=>{await pg.evaluate(k=>{bmDialClose();bmOpenKey(k,false);},key); await pg.waitForTimeout(250);
   /* the readings stand behind More on the part's card, 2 January (tests/bodyfix.js) */
   await pg.evaluate(()=>{const d=document.querySelector('#rdrill .bm-more'); if(d)d.open=true;});
   return pg.evaluate(()=>[...document.querySelectorAll('.bm-chk')].filter(e=>e.getClientRects().length).map(e=>e.innerText).join(' | '));};
  const sh=await read('front:Shoulder:l');
  ok(/Something to check/i.test(sh)&&/Left side, inside you/.test(sh)&&!/Right side/.test(sh),'PC4 '+W+' left shoulder: '+sh.slice(0,200));
  const ft=await read('front:Foot:l');
  ok(/have not admitted/.test(ft)&&/If your feet hurt/.test(ft),'PC4 '+W+' left foot: '+ft.slice(0,300));
  const mid=await read('back:Mid back:');
  ok(/grief/.test(mid),'PC4 '+W+' mid back: '+mid.slice(0,200));
  const tl=await read('back:Trap:l'), ub=await read('back:Upper back:');
  ok(/Left side, inside you/.test(tl)&&/more than your share/.test(tl)&&!/Right side/.test(tl),'PC4 '+W+' left trap: '+tl.slice(0,200));
  ok(/more than your share/.test(ub),'PC4 '+W+' upper back: '+ub.slice(0,200));
  for(const k of ['front:Forearm:l','back:Buttock:r','back:Low back:']){
   const t=await read(k); ok(!t,'PC4 '+W+' '+k+' says nothing: '+t.slice(0,120));}
  if(W>700){
   await pg.evaluate(()=>{bmDialClose();bmSetFace('front');bmRegBar();}); await pg.waitForTimeout(300);
   const b=pg.locator('#bmregs [data-bmpart="hip"][data-bmside="r"]');
   await b.hover(); await pg.waitForTimeout(700);
   const tip=await pg.evaluate(()=>[...document.querySelectorAll('[role="tooltip"]')].filter(e=>e.getClientRects().length).map(e=>e.innerText).join(' '));
   ok(/Something to check/.test(tip)&&/something you are doing/.test(tip),'PC4 hover on the right hip: '+tip.slice(0,300));
   await b.click(); await pg.waitForTimeout(500);
   await pg.evaluate(()=>{const d=document.querySelector('#rdrill .bm-more'); if(d)d.open=true;});
   const txt=await pg.evaluate(()=>[...document.querySelectorAll('.bm-chk')].filter(e=>e.getClientRects().length).map(e=>e.innerText).join(' '));
   ok(/Right side, what you do/.test(txt),'PC4 press on the right hip: '+txt.slice(0,200));
  }
  ok(!errs.length,'PC5 '+W+' '+errs.join(' | '));
  await ctx.close();}
 await browser.close();
 console.log('partcheck: '+P+' passed, '+F+' failed'); process.exit(F?1:0);
})();
