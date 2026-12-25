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

 /* 2. "Compass left/right spacing equal to top/bottom". The frame of the board, read off the frame layer's own painted
    pixels and put on the screen, stands the same distance from all four sides of the stage, at every window shape. */
 await part('compass',async()=>{
  for(const [W,H] of [[1920,1080],[1920,960],[1536,864],[1536,730],[1440,1100]]){
   const {pg,ctx}=await open(W,H); await load(pg,'Sofia','COMPASS'); await pg.waitForTimeout(1800);
   const m=await pg.evaluate(async()=>{
    const im=new Image(); im.src=CBOARD.layer('frame'); await im.decode();
    const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d'); g.drawImage(im,0,0);
    const d=g.getImageData(0,0,c.width,c.height).data; let x0=1e9,y0=1e9,x1=0,y1=0;
    for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
    const st=CBOARD.state(),S=st.S,w=st.size[0],h=st.size[1],ox=(w-c.width*S)/2,oy=(h-c.height*S)/2;
    const stage=document.querySelector('#cnclimb canvas').getBoundingClientRect();
    return {stage:[Math.round(stage.width),Math.round(stage.height)],air:[ox+x0*S,oy+y0*S,w-ox-(x1+1)*S,h-oy-(y1+1)*S].map(v=>Math.round(v*10)/10)};});
   ok(m.air.every(v=>v>0)&&Math.max(...m.air)-Math.min(...m.air)<=2.5,'2: '+W+'x'+H+': left, top, right and bottom round the board are equal, '+JSON.stringify(m));
   await ctx.close();}
 });

 /* 3. "I'd like to see a red and green opposite". The open station's pair in the left menu wears the Take on card's
    green and the Release card's red: ground, hairline and ink, read off both. And no word of any pair is cut. */
 await part('pair',async()=>{
  for(const [W,H] of [[1920,1080],[1536,864],[1440,900]]){
   const {pg,ctx}=await open(W,H); await load(pg,'Sofia','COMPASS'); await pg.waitForTimeout(1500);
   const m=await pg.evaluate(()=>{const tone=e=>{const s=getComputedStyle(e);return [s.backgroundColor,s.borderTopColor,s.color].join();};
    const q=s=>document.querySelector(s), t=(a)=>a?tone(a):null;
    const card=(c)=>{const e=q('#insight .cp-c.'+c+':not(.lock)');return e?[getComputedStyle(e).backgroundColor,getComputedStyle(e).borderTopColor,getComputedStyle(e.querySelector('.cp-w')).color].join():null;};
    return {up:t(q('#clrail .tg-up')),dn:t(q('#clrail .tg-dn')),grn:card('cp-grn'),red:card('cp-red')};});
   ok(m.up&&m.up===m.grn&&m.dn&&m.dn===m.red&&m.up!==m.dn,'3: '+W+': the virtue is the Take on green and its opposite the Release red, '+JSON.stringify(m));
   const cut=[];
   for(let i=0;i<21;i++){const c=await pg.evaluate(async i=>{csSelect(i); await new Promise(r=>setTimeout(r,80));
     return [...document.querySelectorAll('#clrail .tg-w')].filter(w=>w.scrollWidth>w.clientWidth).map(w=>w.textContent).join('+');},i); if(c)cut.push(c);}
   ok(cut.length===0,'3: '+W+': no word of any pair is cut, '+cut.join(' | '));
   await ctx.close();}
 });

 /* 4. "It should be half as tall but equally as wide." The Knowledge base's coherence picture: the width the column gave
    it, half the height it had (248 at 664 wide, 375 at 1004), the drawing filling the box and nothing drawn outside it. */
 await part('kb',async()=>{
  for(const [W,H,wide,tall] of [[1920,1080,1004,375],[1440,900,664,248]]){
   const {pg,ctx}=await open(W,H); await load(pg,'Sofia','KNOW'); await pg.evaluate(()=>{kbxPick('cq');}); await pg.waitForTimeout(900);
   const m=await pg.evaluate(()=>{const e=document.querySelector('.kbx-hero'),r=e.getBoundingClientRect(),svg=e.querySelector('svg'),s=svg.getBoundingClientRect();
    const out=[...svg.querySelectorAll('text,path,circle')].filter(n=>{const b=n.getBoundingClientRect(); return !n.closest('[clip-path]')&&!(n.getAttribute('fill')||'').startsWith('url')&&(b.top<r.top-1||b.bottom>r.bottom+1||b.left<r.left-1||b.right>r.right+1);}).length;
    const f=svg.querySelector('line').getBoundingClientRect();
    return {w:r.width,h:r.height,sw:s.width,sh:s.height,out,line:f.width/r.width};});
   ok(Math.abs(m.w-wide)<=1&&Math.abs(m.h-tall/2)<=1,'4: '+W+': the coherence picture is as wide and half as tall, '+m.w+' by '+m.h);
   ok(Math.abs(m.sw-m.w)<=1&&Math.abs(m.sh-m.h)<=1&&m.out===0&&Math.abs(m.line-328/664)<.005,'4: '+W+': the drawing fills the box, nothing falls outside it, the equation as wide as before, '+JSON.stringify(m));
   await ctx.close();}
 });

 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await browser.close();
 console.log('owner25: '+P+' passed, '+F+' failed');
 process.exit(F?1:0);
})();
