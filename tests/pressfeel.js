#!/usr/bin/env node
/* PRESSES ANSWER, AND A REDRAW IS NOT AN ARRIVAL. 27 December, the owner:
   "make sure that all the buttons transitions between screens dial animations
   feel smooth ... a little ease and the lease out".

     NODE_PATH=$(npm root -g) node tests/pressfeel.js
   ATUNED_FILE=file   runs against another build

   At 1440 and 390, with a real mouse button held down: every kind of button on
   the main pages moves (or dims) within 100ms; none does under Quiet, and a
   finger that drags lets go of it; a press closes a tooltip; the Account
   rings stay lit on a second press, its switches slide and the keyboard keeps
   its place; the profile menu eases. */
const path=require('path');
const {chromium}=require('playwright');
const FILE=process.env.ATUNED_FILE||path.join(__dirname,'..','source.html');
let pass=0,fail=0;
const ok=(c,n,x)=>{if(c)pass++;else{fail++;console.log('  FAIL '+n+(x?'  '+x:''));}};
const WHAT='button,[role=button],[role=tab],[role=switch],summary,.kbx-r1,.kbx-sh,.cs-r';
/* left as they are on purpose (PRESSFX_NOT, ui/press.js) */
const LEFT='#boot,#games,.obx,.st-glow,.ach-ic,.ach-ban,.rvc-veil';
const TABS=[0,15,2,5,8,9,10,12,18,19,6,4];
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||undefined});
 for(const [W,H] of [[1440,900],[390,844]]){
  const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/^https?:/,r=>r.abort());
  await p.goto('file://'+path.resolve(FILE)+'?dev=1');
  await p.waitForTimeout(800); await p.keyboard.press('Escape');
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000}).catch(()=>{});
  await p.waitForTimeout(1500);
  await p.evaluate(()=>loadP(3));
  const go=async t=>{await p.mouse.move(1,H-2); await p.evaluate(t=>{setTab(t);render();},t); await p.waitForTimeout(450);};
  /* one button of each kind, pressed and let go away from it, so nothing runs */
  const seen=new Set(), dead=[];
  for(const t of TABS){
   await go(t);
   const list=await p.evaluate(([WHAT,LEFT])=>{
    const out=[];
    document.querySelectorAll('[data-pf]').forEach(e=>e.removeAttribute('data-pf'));
    document.querySelectorAll(WHAT).forEach((e,i)=>{
     if(e.disabled||e.closest(LEFT)||e.querySelector('canvas'))return;
     const r=e.getBoundingClientRect(), c=getComputedStyle(e);
     if(!r.width||!r.height||c.visibility==='hidden')return;
     const kind=e.tagName+'.'+String(e.getAttribute('class')||e.id).split(' ')[0];
     e.setAttribute('data-pf',i); out.push([kind,i]);});
    return out;},[WHAT,LEFT]);
   for(const [kind,i] of list){
    if(seen.has(kind))continue;
    const l=p.locator('[data-pf="'+i+'"]');
    try{await l.scrollIntoViewIfNeeded({timeout:800});}catch(e){continue;}
    const at=await l.evaluate(e=>{const r=e.getBoundingClientRect();
     for(const [fx,fy] of [[.5,.5],[.2,.5],[.8,.5],[.5,.2]]){const x=r.x+r.width*fx,y=r.y+r.height*fy,h=document.elementFromPoint(x,y);
      if(h&&(h===e||e.contains(h)))return {x,y};}
     return null;});
    if(!at)continue;                                 /* covered: not pressable */
    seen.add(kind);
    const look=()=>l.evaluate(e=>[e,...e.querySelectorAll('*')].map(n=>{const c=getComputedStyle(n);
     return c.transform+c.scale+c.opacity;}).join()).catch(()=>'gone');
    await p.mouse.move(at.x,at.y); await p.waitForTimeout(240);
    const a=await look();
    await p.mouse.down(); await p.waitForTimeout(80);
    const d=await look();
    await p.mouse.move(1,H-2,{steps:2}); await p.mouse.up(); await p.waitForTimeout(40);
    if(a===d)dead.push(kind);
    if(await p.evaluate(t=>S.tab!==t,t))await go(t);
   }
  }
  ok(seen.size>20,W+' enough kinds of button were pressed',String(seen.size));
  ok(!dead.length,W+' every kind of button answers a press within 100ms',dead.length+' of '+seen.size+': '+dead.join(' '));
  /* Quiet and a drag */
  await go(0);
  const box=await p.locator('#quickgo').boundingBox();
  const moving=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.id==='pressfx').length);
  await p.evaluate(()=>document.body.classList.add('quiet'));
  await p.mouse.move(box.x+20,box.y+20); await p.mouse.down(); await p.waitForTimeout(60);
  ok(await moving()===0,W+' nothing gives under Quiet');
  await p.mouse.move(1,H-2); await p.mouse.up();
  await p.evaluate(()=>document.body.classList.remove('quiet'));
  const touch=(t,x,y)=>p.evaluate(([t,x,y])=>document.querySelector('#quickgo').dispatchEvent(
   new PointerEvent(t,{bubbles:true,pointerType:'touch',pointerId:7,button:0,clientX:x,clientY:y})),[t,x,y]);
  await touch('pointerdown',box.x+20,box.y+20); await touch('pointermove',box.x+20,box.y+60);
  await p.waitForTimeout(150);
  ok(await moving()===0,W+' a finger that drags or scrolls moves nothing');
  await touch('pointercancel',box.x+20,box.y+60);
  await touch('pointerdown',box.x+20,box.y+20); await touch('pointerup',box.x+20,box.y+20);
  await p.waitForTimeout(40);
  ok(await moving()>0,W+' a quick tap still shows the press');
  await p.waitForTimeout(500);
  ok(await moving()===0,W+' and leaves nothing running or held');
  /* a press closes a tooltip */
  await go(10);
  const kept=p.locator('.r9-kept:not(:disabled)').filter({visible:true}).first();
  if(await kept.count()){
   await kept.scrollIntoViewIfNeeded(); await kept.hover(); await p.waitForTimeout(100);
   await kept.click(); await p.waitForTimeout(900);
   ok(await p.evaluate(()=>!document.querySelector('.tip.on')),W+' no tooltip stands after pressing Kept today');
  }else ok(false,W+' Kept today was not there to press');
  /* Account */
  await go(9); await p.waitForTimeout(1500);
  const acc=await p.evaluate(async()=>{
   const q=()=>[...document.querySelectorAll('#settings .ac-ring')].map(e=>+getComputedStyle(e).opacity);
   const b=document.querySelector('[data-acs="display"]'); b.focus(); b.click();
   await new Promise(r=>setTimeout(r,60));
   return {low:Math.min(...q()),n:q().length,focus:document.activeElement.getAttribute('data-acs')};});
  ok(acc.n===7&&acc.low>.99,W+' the Account rings stay lit on a press',JSON.stringify(acc));
  ok(acc.focus==='display',W+' the keyboard keeps its place on Account',String(acc.focus));
  const sw=await p.evaluate(async()=>{
   const b=document.querySelector('#settings .ac-sw[id]'); if(!b)return 'no switch';
   const id=b.id; b.click(); await new Promise(r=>setTimeout(r,20));
   const n=document.getElementById(id);
   return document.getAnimations().filter(a=>a.transitionProperty==='transform'&&a.effect.target===n.querySelector('i')).length;});
  ok(sw>0,W+' an Account switch slides',String(sw));
  /* leaving and coming back draws the rings once more */
  await go(0); await go(9);
  ok(await p.evaluate(()=>Math.min(...[...document.querySelectorAll('#settings .ac-ring')].map(e=>+getComputedStyle(e).opacity)))<.9,
   W+' arriving on Account still draws the rings');
  /* the profile menu */
  await go(2);
  const pm=await p.evaluate(async()=>{
   const q=()=>{const m=document.querySelector('#profmenu');return m?+getComputedStyle(m).opacity*(getComputedStyle(m).display==='none'?0:1):-1;};
   document.querySelector('#profbtn').click(); await new Promise(r=>setTimeout(r,60)); const mid=q();
   await new Promise(r=>setTimeout(r,400)); const full=q();
   document.querySelector('#profbtn').click(); await new Promise(r=>setTimeout(r,40)); const out=q();
   await new Promise(r=>setTimeout(r,400)); return {mid,full,out,end:q()};});
  ok(pm.mid>0&&pm.mid<1&&pm.full===1&&pm.out>0&&pm.out<1&&pm.end<=0,W+' the profile menu eases in and out',JSON.stringify(pm));
  ok(!errs.length,W+' no page errors',errs.slice(0,3).join(' | '));
  await p.context().close();
 }
 await b.close();
 console.log('\n  '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
