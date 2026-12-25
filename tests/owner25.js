#!/usr/bin/env node
/* THE OWNER'S FIVE OF 25 DECEMBER, one check each. node tests/owner25.js
   ATUNED_FILE=other.html runs against another build, for checking the checker. ONLY=body,kb runs those parts.
   Real Chromium, from the repo root, NODE_PATH at a playwright install. */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js');
const ONLY=(process.env.ONLY||'').split(',').filter(Boolean);
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const errs=[];
 /* one page on the seeded record, settled: transitions off, so a rect or a colour is the one it rests at */
 const open=async(W,H)=>{
  const ctx=await browser.newContext({viewport:{width:W,height:H}});
  await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
  const pg=await ctx.newPage(); pg.on('pageerror',e=>errs.push(W+': '+e.message));
  await pg.goto(FILE,{timeout:90000});
  await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000}).catch(()=>{});
  await pg.addStyleTag({content:'*,*::before,*::after{transition:none!important}'});
  await pg.evaluate(()=>{try{obClose();}catch(e){}});
  return {pg,ctx};};
 const load=(pg,nm,tab)=>pg.evaluate(([nm,tab])=>{const i=PEOPLE.findIndex(x=>x.nm===nm); if(i<0)throw new Error(nm+' is not in the roster'); loadP(i); setTab(TAB[tab]); render();},[nm,tab]);
 const part=async(n,fn)=>{if(ONLY.length&&!ONLY.includes(n))return; try{await fn();}catch(e){ok(false,n+': '+e.message);}};

 /* 1. "Body left menu still scrolls". At 1920 by 1080 and 1536 by 864 the left rail holds everything with no vertical
    scroll: every overlay row and every part button stands inside the rail, on both faces, and a part keeps 24 to press. */
 await part('body',async()=>{
  for(const [W,H] of [[1920,1080],[1920,960],[1536,864]]){
   const {pg,ctx}=await open(W,H); await load(pg,'Lance 15','ENERGY'); await pg.waitForTimeout(1800);
   for(const face of ['front','back']){
    const m=await pg.evaluate(f=>{bmSetFace(f); bmRegBar();
     const lp=document.querySelector('#lpanel'),L=lp.getBoundingClientRect();
     const els=[...lp.querySelectorAll('#bmov .fb-b,#bmregs .bm-pt,#bmregs [data-bmface]')];
     const rr=els.map(e=>e.getBoundingClientRect());
     const scroll=[lp,document.querySelector('#lcol'),document.querySelector('#bmlrail'),document.querySelector('#bmregs')]
       .map(e=>e.scrollHeight-e.clientHeight);
     lp.scrollTop=999; const moved=lp.scrollTop; lp.scrollTop=0;
     return {n:els.length,scroll,moved,out:rr.filter(r=>r.bottom>L.bottom+.5||r.top<L.top-.5).length,
      part:Math.min(...[...lp.querySelectorAll('#bmregs .bm-pt')].map(e=>e.getBoundingClientRect().height))};},face);
    ok(m.n>=34&&m.scroll.every(v=>v<=0)&&m.moved===0&&m.out===0,'1: '+W+'x'+H+' '+face+': the Body left menu does not scroll, '+JSON.stringify(m));
    ok(m.part>=24,'1: '+W+'x'+H+' '+face+': a part button is '+m.part+' high, 24 or more');
   }
   await ctx.close();}
 });

 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await browser.close();
 console.log('owner25: '+P+' passed, '+F+' failed');
 process.exit(F?1:0);
})();
