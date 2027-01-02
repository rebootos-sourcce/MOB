/* BEGIN SAYS SOMETHING AND QUICK SETS YOU UP FIRST, 25 December.
   node tests/releasebegin.js, from the repo root, against source.html (or ATUNED_FILE).
   His words on the live site: "I hit begin, nothing happens." It was a worked example: Begin was drawn, the press was
   refused, and the only sign was a red "!" beside the button. And then, on his own profile: "this goes from quick
   release immediately to releasing without the setup ... walk you through ... And then when you're ready, begin."
   1  every way into a release on an example (Quick, Imprints) draws no Begin, says why on the card and hands over to
      the own profile
   2  on his own profile every way in holds on the ready screen until Begin
   3  Quick's Begin says the set up lines the regular release says, and only then the first pattern; the cross during
      them starts and spends nothing */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{ if(c)PASS++; else {FAIL++; console.log('  FAIL '+m);} };
const WORDS='cant stand people always yelling at me';
(async()=>{
 const browser=await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }); require('./net.js').guardBrowser(browser);
 for(const voice of [false,true]){
  const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.QR_WALK_OFF=false;window.SIGHT_PLAN={tier:'four',status:'active'};});
  await p.goto(FILE); await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000}); await p.waitForTimeout(700);
  await p.evaluate(v=>{ if(typeof OB!=='undefined'&&OB.open)obClose(); window.__v=v; relAudioSet('voice',v); },voice);
  const t=' (voice '+(voice?'on':'off')+')';
  const own=await p.evaluate(()=>CURP.id);
  const card=()=>p.evaluate(()=>{const r=document.getElementById('rel'); return {go:!!document.getElementById('relqrgo'),begin:!!document.getElementById('relbegin'),
    mine:!!document.getElementById('relmine'),note:((r.querySelector('.relex')||{}).textContent||''),phase:RUN.phase,view:!!document.getElementById('relqr'),
    badge:!!document.getElementById('failmark'),/* the three guided lines share one screen, 2 January, so the line being
       said is the marked one; all = how many are drawn beside it */
    walk:(()=>{const q=document.getElementById('relqrsetup'); if(!q)return ''; return (q.querySelector('[aria-current]')||q).textContent;})(),
    all:document.querySelectorAll('#relqrsetup>span').length};});
  const example=()=>p.evaluate(()=>{const s=document.getElementById('psel'); s.value=String(PEOPLE.findIndex(x=>x.nm==='Gordon')>=0?PEOPLE.findIndex(x=>x.nm==='Gordon'):1); s.dispatchEvent(new Event('change'));});
  /* 1, Quick */
  await example(); await p.evaluate(()=>setTab(TAB.QUICK)); await p.waitForTimeout(300);
  await p.fill('#qpg-text',WORDS); await p.click('#qpg-go'); await p.waitForTimeout(500);
  let c=await card();
  ok(await p.evaluate(()=>showOnly()),'an example is open'+t);
  ok(!c.go&&!c.badge&&c.mine&&/example/.test(c.note),'Quick on an example has no Begin and says why on the card'+t+' '+JSON.stringify(c));
  if(c.mine){await p.click('#relmine'); await p.waitForTimeout(600); c=await card();
   ok(await p.evaluate(id=>CURP.id===id,own)&&c.go&&c.phase==='idle'&&!c.view,'Use my profile lands on his own ready screen, nothing running'+t+' '+JSON.stringify(c));
   await p.evaluate(()=>relClose());}
  else await p.evaluate(()=>relClose());
  /* 1, Imprints and every door that goes through relOpen */
  await example(); await p.evaluate(()=>{relOpen(relQueueOf(2).map(n=>n.i));}); await p.waitForTimeout(400); c=await card();
  ok(!c.begin&&c.mine&&/example/.test(c.note),'Imprints on an example has no Begin and says why on the card'+t+' '+JSON.stringify(c));
  if(c.mine){await p.click('#relmine'); await p.waitForTimeout(500);
   ok(await p.evaluate(id=>CURP.id===id&&!RUN.open,own),'and Use my profile goes to his own'+t);}
  else await p.evaluate(()=>relClose());
  /* 2, the regular release holds */
  await p.evaluate(()=>{const s=document.getElementById('psel'); s.value='0'; s.dispatchEvent(new Event('change')); relOpen([W.filter(n=>n.cf)[0].i]);});
  await p.waitForTimeout(1200); c=await card();
  ok(c.begin&&c.phase==='welcome','a regular release waits on Begin'+t+' '+JSON.stringify(c));
  await p.evaluate(()=>relClose()); await p.waitForTimeout(300);
  /* 2 and 3, Quick */
  await p.evaluate(()=>setTab(TAB.QUICK)); await p.fill('#qpg-text',WORDS); await p.click('#qpg-go'); await p.waitForTimeout(1200); c=await card();
  ok(c.go&&c.phase==='idle'&&!c.view&&!c.walk,'Quick opens on the ready screen and waits'+t+' '+JSON.stringify(c));
  const used=()=>p.evaluate(()=>JSON.stringify([CURP.meter.unique,CURP.meter.qr||null,rcptOf(CURP.id,false).length]));
  const before=await used();
  await p.click('#relqrgo'); await p.waitForTimeout(500); c=await card();
  ok(!c.view&&/take a deep breath/.test(c.walk),'Begin starts the set up and not the patterns'+t+' '+JSON.stringify(c));
  await p.click('#relx'); await p.waitForTimeout(600);
  ok(await p.evaluate(()=>!RUN.open)&&await used()===before,'the cross in the set up starts and spends nothing'+t);
  await p.evaluate(()=>relClose()); await p.waitForTimeout(300);
  await p.click('#qpg-go'); await p.waitForSelector('#relqrgo'); await p.click('#relqrgo');
  const said=[]; const t0=Date.now();
  while(Date.now()-t0<60000){ c=await card(); if(c.view)break; if(c.walk&&said[said.length-1]!==c.walk)said.push(c.walk); await p.waitForTimeout(150); }
  const want=await p.evaluate(()=>relOpenAll());
  ok(JSON.stringify(said)===JSON.stringify(want),'all the set up lines, in order'+t+' '+JSON.stringify(said));
  ok(c.view&&!(await p.evaluate(()=>RUN.paused)),'then the first pattern, running'+t+' '+JSON.stringify(c));
  await p.evaluate(()=>relClose()); await p.waitForTimeout(300);
  await p.evaluate(()=>relClose()); await p.waitForTimeout(300);
  await p.click('#qpg-go'); await p.waitForSelector('#relqrgo'); await p.click('#relqrgo');
  if(await p.$('#relqrwalk')){await p.click('#relqrwalk'); await p.waitForTimeout(800);}
  ok((await card()).view,'Skip goes to the first pattern'+t);
  ok(!errs.length,'no page error'+t+' '+errs.join(' | '));
  await ctx.close();
 }
 await browser.close();
 console.log('releasebegin: '+PASS+' passed, '+FAIL+' failed'); process.exit(FAIL?1:0);
})();
