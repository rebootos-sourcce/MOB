#!/usr/bin/env node
/* The thirteen Laws of Nature, drawn (ui/laws13.js, the Knowledge base).
   env NODE_PATH=$(npm root -g) node tests/laws13.js
   Holds: each of the thirteen draws where it is opened, plays once and rests;
   no other law gets a picture; one button plays all thirteen and the page's
   name follows; nothing runs off the tab, off screen or with motion off; a
   phone gets a square that fits; no page error. */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [w,h] of [[1440,900],[390,844]]){
  const pg=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  await pg.evaluate(()=>setTab(TAB.KNOW)); await pg.waitForTimeout(600);
  const state=()=>pg.evaluate(()=>LAWS13.state());
  const lit=()=>pg.evaluate(()=>{const c=document.querySelector('.kbx-13c'); if(!c)return 0; const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let n=0; for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>260)n++; return n;});
  const see=()=>pg.evaluate(()=>{const c=document.querySelector('.kbx-13c'); if(c)c.scrollIntoView({block:'center'});});
  const names=await pg.evaluate(()=>HARM.filter(e=>e.a==='nature').map(e=>e.c));
  ok(names.length===await pg.evaluate(()=>13),w+': there are thirteen laws of nature');
  /* every law draws, at its still and at both ends */
  const drawn=await pg.evaluate(()=>{const a=LAWS13.art(),c=document.createElement('canvas'),out=[]; c.width=640; c.height=innerWidth<=900?640:360; const x=c.getContext('2d');
   for(let n=0;n<a.n;n++){let min=1e9; for(const u of [0,a.peak[n],5]){a.draw(x,n,u,true); const d=x.getImageData(0,0,c.width,c.height).data; let k=0; for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]>260)k++; min=Math.min(min,k);} out.push(min);} return out;});
  ok(drawn.every(k=>k>200),w+': every law draws at its start, its still and its end ('+drawn.join(' ')+')');
  await pg.evaluate(()=>kbxPick('E03')); await pg.waitForTimeout(600); await see(); await pg.waitForTimeout(700);
  let s=await state();
  ok(s.n===2&&s.mode==='solo'&&s.timer,w+': a law opened plays ('+JSON.stringify(s)+')');
  ok(await lit()>200,w+': and there is a picture');
  await pg.waitForTimeout(6000); s=await state();
  ok(s.mode===''&&!s.timer,w+': it plays once and rests ('+JSON.stringify(s)+')');
  ok(await lit()>200,w+': resting on its still');
  const box=await pg.evaluate(()=>{const b=document.querySelector('.kbx-13').getBoundingClientRect(),k=document.getElementById('kbxc').getBoundingClientRect(); return {w:b.width,h:b.height,l:b.left-k.left,r:k.right-b.right,doc:document.documentElement.scrollWidth-innerWidth};});
  ok(box.l>=0&&box.r>=0&&box.doc<=0,w+': the picture is inside the card, no side scroll');
  ok(w<900?Math.abs(box.w-box.h)<3:box.w>box.h*1.6,w+': '+(w<900?'square on a phone':'wide on a desk')+' ('+Math.round(box.w)+' by '+Math.round(box.h)+')');
  await pg.click('.kbx-13b'); await see(); await pg.waitForTimeout(600); s=await state();
  ok(s.mode==='flow'&&s.n===0&&s.timer,w+': the button plays from the first ('+JSON.stringify(s)+')');
  await pg.waitForTimeout(5200); await see(); s=await state();
  const h1=await pg.evaluate(()=>document.querySelector('#kbxc h1').textContent);
  ok(s.mode==='flow'&&s.n===1&&h1==='All Is Motion',w+': it flows on and the name follows ('+s.n+' '+h1+')');
  await pg.click('.kbx-13b'); s=await state();
  ok(!s.mode&&!s.timer,w+': the button stops it');
  await pg.click('.kbx-13b'); await see(); await pg.waitForTimeout(300);
  await pg.evaluate(()=>setTab(TAB.STORY)); await pg.waitForTimeout(400); s=await state();
  ok(!s.timer,w+': nothing runs off the page');
  await pg.evaluate(()=>setTab(TAB.KNOW)); await pg.waitForTimeout(400);
  await pg.evaluate(()=>kbxPick('E14')); s=await state();
  ok(!(await pg.$('.kbx-13'))&&!s.timer,w+': a law outside the thirteen has no picture and nothing runs');
  await pg.evaluate(()=>{document.body.classList.add('rm'); kbxPick('E05');}); await see(); await pg.waitForTimeout(500); s=await state();
  ok(!s.timer&&await lit()>200&&await pg.evaluate(()=>document.querySelector('.kbx-13b').hidden),w+': motion off gives the still, no timer, no play button');
  ok(!errs.length,w+': no page error '+errs.slice(0,2).join(' | '));
  await pg.close();
 }
 await browser.close();
 console.log('  '+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})();
