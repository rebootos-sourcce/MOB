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

 /* 1. "Body left menu still scrolls". At 1920 by 1080, 1536 by 864, 1536 by 730 and 1366 by 768 the left rail holds
    everything with no vertical scroll: every overlay row and every part button stands inside the rail, on both faces, and a part keeps 24 to press. */
 await part('body',async()=>{
  for(const [W,H] of [[1920,1080],[1920,960],[1536,864],[1536,730],[1366,768]]){
   const {pg,ctx}=await open(W,H); await load(pg,'Lance 15','ENERGY'); await pg.waitForTimeout(1800);
   for(const face of ['front','back']){
    const m=await pg.evaluate(f=>{bmSetFace(f); bmRegBar();
     const lp=document.querySelector('#lpanel'),L=lp.getBoundingClientRect();
     const els=[...lp.querySelectorAll('#bmov .fb-b,#bmregs .bm-pt,#bmregs [data-bmface]')];
     const rr=els.map(e=>e.getBoundingClientRect());
     const scroll=[lp,document.querySelector('#lcol'),document.querySelector('#bmlrail'),document.querySelector('#bmregs')]
       .map(e=>e.scrollHeight-e.clientHeight);
     lp.scrollTop=999; const moved=lp.scrollTop; lp.scrollTop=0;
     /* nothing clipped, nothing overlapping, and a mouse at the middle of each row and button lands on it */
     const cut=[...lp.querySelectorAll('#bmov .fb-nm,#bmregs .bm-ptnm')].filter(n=>n.scrollWidth>n.clientWidth+.5||n.scrollHeight>n.clientHeight+.5).map(n=>n.textContent);
     const over=rr.reduce((c,a,i)=>c+rr.slice(i+1).filter(b=>a.left<b.right-.5&&b.left<a.right-.5&&a.top<b.bottom-.5&&b.top<a.bottom-.5).length,0);
     const miss=els.filter((e,i)=>{const r=rr[i],h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !h||!e.contains(h);}).length;
     return {n:els.length,scroll,moved,cut,over,miss,out:rr.filter(r=>r.bottom>L.bottom+.5||r.top<L.top-.5||r.left<L.left-.5||r.right>L.right+.5).length,
      part:Math.min(...[...lp.querySelectorAll('#bmregs .bm-pt')].map(e=>e.getBoundingClientRect().height))};},face);
    ok(m.n>=34&&m.scroll.every(v=>v<=0)&&m.moved===0&&m.out===0,'1: '+W+'x'+H+' '+face+': the Body left menu does not scroll, '+JSON.stringify(m));
    ok(m.cut.length===0&&m.over===0&&m.miss===0,'1: '+W+'x'+H+' '+face+': nothing in the Body left menu is cut or overlaps and every button takes the mouse, '+JSON.stringify([m.cut,m.over,m.miss]));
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
  for(const [W,H,wide,tall] of [[1920,1080,1390,248],[1440,900,980,248]]){
   const {pg,ctx}=await open(W,H); await load(pg,'Sofia','KNOW'); await pg.evaluate(()=>{kbxPick('cq');}); await pg.waitForTimeout(900);
   const m=await pg.evaluate(()=>{const e=document.querySelector('.kbx-hero'),r=e.getBoundingClientRect(),svg=e.querySelector('svg'),s=svg.getBoundingClientRect();
    const out=[...svg.querySelectorAll('text,path,circle')].filter(n=>{const b=n.getBoundingClientRect(); return !n.closest('[clip-path]')&&!(n.getAttribute('fill')||'').startsWith('url')&&(b.top<r.top-1||b.bottom>r.bottom+1||b.left<r.left-1||b.right>r.right+1);}).length;
    const f=svg.querySelector('line').getBoundingClientRect();
    return {w:r.width,h:r.height,sw:s.width,sh:s.height,out,line:f.width/r.width};});
   ok(Math.abs(m.w-wide)<=1&&Math.abs(m.h-tall/2)<=1,'4: '+W+': the coherence picture is as wide and half as tall, '+m.w+' by '+m.h);
   ok(Math.abs(m.sw-m.w)<=1&&Math.abs(m.sh-m.h)<=1&&m.out===0&&Math.abs(m.line*m.w-328)<2,'4: '+W+': the drawing fills the box, nothing falls outside it, the equation as wide as before, '+JSON.stringify(m));
   await ctx.close();}
 });

 /* 5. "The energy field ... a little bit softer on the edges, but I like to see the lines a little bit more." The Energy
    layer alone at 1920, four frames read off its own canvases. Less cloud: fewer pixels carry any light. More line: far
    more of the lit pixels stand on a sharp step. Its own way: every light is drawn as a line, not a soft sprite. Softer
    edge (Ana, whose distorted chain stacked a ridge): the brightest pixel at the two sides of each row is fainter.
    On the build before: lit 65,000, line share .35, sprites 730 a frame, Ana's edge 157.
    CHANGED 26 December, owner ruling ("clean wire animated and less visual effecty"): one canvas of vector strokes; the
    lines are bezier and straight strokes, so the count is of strokes, and nothing is stamped or blended. */
 await part('field',async()=>{
  const {pg,ctx}=await open(1920,1080); const M={};
  for(const who of ['Sofia','Ana']){
   await load(pg,'Sofia','INTAKE');
   M[who]=await pg.evaluate(async who=>{const w=t=>new Promise(r=>setTimeout(r,t));
    window.__raf=window.__raf||window.requestAnimationFrame; window.requestAnimationFrame=window.__raf;
    try{localStorage.removeItem('atuned-avatar-layers-2');}catch(e){}
    AVF.ov=null; loadP(PEOPLE.findIndex(x=>x.nm===who)); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig=''; setTab(TAB.INTAKE); renderAvatar(); await w(2500);
    if(avLayOn('aura')){document.querySelector('#avrail [data-avlay="aura"]').click(); await w(1500);}
    window.requestAnimationFrame=()=>0; await w(300);
    const P=CanvasRenderingContext2D.prototype,q=P.stroke,di=P.drawImage; let nq=0,nd=0,lit=0,line=0,es=0,en=0;
    for(let f=0;f<4;f++){
     P.stroke=function(){nq++;return q.apply(this,arguments);}; P.drawImage=function(){nd++;return di.apply(this,arguments);};
     AVX.step(.7); P.stroke=q; P.drawImage=di;
     const a=document.getElementById('avsf'),c=document.createElement('canvas');c.width=a.width;c.height=a.height;
     const g=c.getContext('2d');g.drawImage(a,0,0);
     const d=g.getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height;
     for(let y=1;y<H-1;y+=2)for(let x=1;x<W-1;x+=2){const i=(y*W+x)*4,A=d[i+3]; if(A>2)lit++; if(Math.max(Math.abs(A-d[i-4+3]),Math.abs(A-d[i+4+3]))>14)line++;}
     for(let y=Math.round(H*.12);y<H*.88;y+=3){let x0=-1,x1=-1; for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>6){if(x0<0)x0=x;x1=x;}
      if(x0<0)continue; let m0=0,m1=0; for(let k=0;k<14;k++){m0=Math.max(m0,d[(y*W+x0+k)*4+3]);m1=Math.max(m1,d[(y*W+x1-k)*4+3]);} es+=m0+m1;en+=2;}
    }
    window.requestAnimationFrame=window.__raf;
    return {aura:!!AVX.aur,torus:!!AVX.tor,lit:Math.round(lit/4),share:+(line/lit).toFixed(3),vectors:nq/4,images:nd/4,edge:Math.round(es/en)};},who);}
  const s=M.Sofia,a=M.Ana;
  ok(s.torus&&!s.aura&&a.torus&&!a.aura,'5: the Energy layer is measured alone, '+JSON.stringify([s,a]));
  ok(s.lit<52000&&a.lit<62000,'5: less cloud, the lit pixels of the field, '+s.lit+' and '+a.lit);
  ok(s.share>.6&&a.share>.55,'5: the lines read as lines, the share of lit pixels on a sharp step, '+s.share+' and '+a.share);
  ok(s.vectors>=28&&s.images===0,'5: the lights are lines along their way and no soft sprite is stamped, '+s.vectors+' strokes and '+s.images+' images a frame');
  ok(a.edge<120,'5: softer at the edge, '+a.edge);
  await ctx.close();
 });

 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await browser.close();
 console.log('owner25: '+P+' passed, '+F+' failed');
 process.exit(F?1:0);
})();
