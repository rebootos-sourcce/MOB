#!/usr/bin/env node
/* THE BODY PAGE CLEAN-UP, 24 December. node tests/bodyclean.js
   ATUNED_FILE=other.html runs against another build, for checking the checker.

   His words: "Is there anything we can do on the meridians to clean up the lines? They are breaking the silhouette of
   the body", "Saboteur animation should be on top of everything", "make that more of a pin line and more opaque, more
   solid", "they all have slightly different looks", "we're just going to make it a button like everything else".

     BC1  Saboteurs are the last thing painted on a figure, and a node does not cover their line.
     BC2  The centre divider is one device pixel wide at DPR 1 and 2, white at 52 percent.
     BC3  A selected empty part and a selected charged part have the same computed selected style.
     BC4  Meridians: nothing outside the body outline, no end dots, no halo, under every other layer; the tooltip's
          number is the number drawn.
     BC5  Nerve paths is a row with a switch directly under Nodes, the lone button is gone, and it still draws.
     BC6  Every part tile shares one base style; charged, empty and selected differ only as intended.
     BC11 to BC13, 25 December: the menu's count is what each body layer draws, inside the figure.
     BC14, 25 December: nothing that sits on the body stands outside the 3D figure. */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const open=async(W,H,dpr)=>{
  const ctx=await browser.newContext({viewport:{width:W,height:H},deviceScaleFactor:dpr||1,reducedMotion:'reduce'});
  await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
  await ctx.addInitScript(()=>{document.addEventListener('DOMContentLoaded',()=>{const e=document.createElement('style');
   e.textContent='*,*::before,*::after{transition:none!important}';document.head.appendChild(e);});});
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000}); await pg.waitForTimeout(1500); await pg.keyboard.press('Escape');
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(2200); await pg.mouse.move(2,2);
  /* __set: the named overlays on and every other off, one frame drawn, its bytes handed back */
  await pg.evaluate(()=>{
   window.__set=function(on){Object.keys(BM.ov.on).forEach(function(k){BM.ov.on[k]=on.indexOf(k)>=0?1:0;});
    bmSabRefresh(BM.r);bmHubRefresh(BM.r);bmMaskHits(BM.r);bmOvPaint(BM.r);BM.ent=9;bmDraw(.016);};
   window.__px=function(){return BM.ctx.getImageData(0,0,BM.cv.width,BM.cv.height).data;};});
  return {ctx,pg,errs};};
 const t=async(name,fn)=>{try{const r=await fn();ok(r.ok,name+' '+JSON.stringify(r.got).slice(0,500));
   if(process.env.BC_LOG&&r.ok)console.log('  pass '+name+' '+JSON.stringify(r.got).slice(0,300));}
  catch(e){ok(false,name+' '+String(e.message).split('\n')[0].slice(0,200));}};

 const {ctx,pg,errs}=await open(1920,1080);

 await t('BC1: the saboteur layer is the last thing painted on each figure, at full alpha',async()=>{
  const q=await pg.evaluate(()=>{
   const g=BM.ctx, log=[], was=window.bmDrawSabs, keep={}; let inSab=false;
   window.bmDrawSabs=function(){inSab=true;try{return was.apply(this,arguments);}finally{inSab=false;}};
   ['fill','stroke','fillRect','strokeRect','fillText','strokeText','drawImage'].forEach(k=>{keep[k]=g[k];
    g[k]=function(){log.push({sab:inSab,i:BM.pa.i,a:g.globalAlpha});return keep[k].apply(g,arguments);};});
   __set(['addr','flow','nadi','mer','sab','cx','hy','sup','masks']);
   Object.keys(keep).forEach(k=>{g[k]=keep[k];}); window.bmDrawSabs=was;
   const out=[0,1].map(i=>{const mine=log.filter(o=>o.i===i), first=mine.findIndex(o=>o.sab);
     return {n:mine.filter(o=>o.sab).length,after:first<0?-1:mine.slice(first).filter(o=>!o.sab).length};});
   return out;});
  return {ok:q.every(f=>f.n>0&&f.after===0),got:q};});
 /* CHANGED 25 December, owner ruling: "Saboteurs and complexes and hypercomplexes all broken". A saboteur is a clamp at
    its centre now and not a line between nodes, so what is read is the clamp's own upright: its pixel, with the nodes on,
    is the clamp's */
 await t('BC1: with the nodes on, the pixel on a saboteur clamp is the clamp and nothing over it',async()=>{
  const q=await pg.evaluate(()=>{
   const keep=[]; __set(['addr','sab']); BM.sabs.forEach(s=>{keep.push(s.col);s.col=[255,0,255];});
   const calm=BM.t; bmDraw(.016); const px=__px(), W=BM.cv.width, d=BM.dpr; let n=0,line=0;
   BM.sabs.forEach(s=>{if(s.o.over)return; [0,1].forEach(v=>{const c=bmCable(s,v,BM.t); if(!c)return; bmAct(v);
    c.segs.forEach(seg=>{const m=seg[Math.floor(seg.length/2)], p=bmW2S(m[0],m[1],v); n++;
     let hit=false; [-1,0,1].forEach(o=>{const k=(Math.round(p[1]*d)*W+Math.round(p[0]*d)+o)*4; if(px[k]>170&&px[k+2]>170&&px[k+1]<120)hit=true;});
     if(hit)line++;});});});
   BM.sabs.forEach((s,i)=>{s.col=keep[i];}); BM.dirty=true;
   return {n,line};});
  return {ok:q.n>=20&&q.line>=q.n*.9,got:q};});

 await t('BC4: with only Meridians on, no lit pixel of theirs lies outside the body outline',async()=>{
  const q=await pg.evaluate(()=>{
   __set([]); const a=__px(); __set(['mer']); const b=__px();
   const W=BM.cv.width, d=BM.dpr, probe=document.createElement('canvas').getContext('2d'); let lit=0,out=0;
   for(let k=0;k<a.length;k+=4){
    if(Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2])+Math.abs(a[k+3]-b[k+3])<=6)continue;
    lit++; const x=(k/4)%W+.5, y=Math.floor(k/4/W)+.5;
    /* inside, with one pixel of grace for the clip's own smoothed edge */
    const inside=[0,1].some(i=>{const P=BM.pan[i];return [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(o=>
       probe.isPointInPath(BMG.body[i],((x+o[0])/d-P.cx)/P.cam.z+P.cam.x,((y+o[1])/d-BM.H/2)/P.cam.z+P.cam.y));});
    if(!inside)out++;}
   return {lit,out};});
  return {ok:q.lit>1000&&q.out===0,got:q};});
 await t('BC4: no end dots, no halo, one hairline a line, and the tooltip says the number drawn',async()=>{
  const q=await pg.evaluate(()=>{
   /* CHANGED 25 December, the meridians are computed from their points (tests/meridians.js): 14 channels, one stroke a
      channel a figure, so the number said is held to the number of different channels stroked */
   const g=BM.ctx, was=window.bmDrawMer, one=window.bmDrawMerChan, arc=g.arc, stroke=g.stroke; let inM=false,arcs=0,strokes=[0,0],widest=0,at='';
   const chans=new Set(); window.bmDrawMerChan=function(c,v,h){at=h.code;return one.apply(this,arguments);};
   window.bmDrawMer=function(c,v){inM=v+1;try{return was.apply(this,arguments);}finally{inM=false;}};
   g.arc=function(){if(inM)arcs++;return arc.apply(g,arguments);};
   g.stroke=function(){if(inM){chans.add(at);strokes[inM-1]++;widest=Math.max(widest,g.lineWidth*BM.pa.cam.z);}return stroke.apply(g,arguments);};
   __set(['mer']); window.bmDrawMer=was; window.bmDrawMerChan=one; g.arc=arc; g.stroke=stroke;
   const said=(BMOVL.mer.tip.match(/\b\d+\b/)||[])[0];
   return {arcs,strokes,widest:+widest.toFixed(2),said:+said,drawn:chans.size,tip:BMOVL.mer.tip};});
  return {ok:q.arcs===0&&q.widest<=1&&q.drawn>0&&q.said===q.drawn,got:q};});
 await t('BC4: meridians are under every other layer, and a node pixel wins over a meridian pixel',async()=>{
  const q=await pg.evaluate(()=>{
   /* CHANGED 25 December, "Where's the 3D body?": the figure is an opaque picture, so ink is told from ground on the flat
      fill it replaced; the order of the layers is the same over either */
   const pics=window.bmPics; window.bmPics=()=>[]; BM.stillKey='';
   const g=BM.ctx, was=window.bmDrawMer, tint=window.bmDrawTint, keep={}, log=[]; let inM=false, inT=false;
   /* the ground is not a layer of lines or marks: the body's faint tint, the seats' glow (the lowest layer since 22
      December) and the centre divider, which crosses no figure */
   const halo=window.bmHalo;
   window.bmDrawTint=function(){inT=true;try{return tint.apply(this,arguments);}finally{inT=false;}};
   window.bmHalo=function(){inT=true;try{return halo.apply(this,arguments);}finally{inT=false;}};
   window.bmDrawMer=function(){inM=true;try{return was.apply(this,arguments);}finally{inM=false;}};
   ['fill','stroke','fillRect','fillText'].forEach(k=>{keep[k]=g[k];g[k]=function(){if(!inT&&!(k==='fillRect'&&arguments[2]===1))log.push(inM);return keep[k].apply(g,arguments);};});
   __set(['mer','addr','flow','nadi','sab']);
   Object.keys(keep).forEach(k=>{g[k]=keep[k];}); window.bmDrawMer=was; window.bmDrawTint=tint; window.bmHalo=halo;
   const lastMer=log.lastIndexOf(true), firstOther=log.indexOf(false);
   __set([]); const none=__px(); __set(['mer']); const mer=__px(); __set(['addr']); const node=__px(); __set(['addr','mer']); const both=__px();
   let over=0,lost=0;
   for(let k=0;k<none.length;k+=4){
    if(node[k+3]!==255||(Math.abs(none[k]-mer[k])+Math.abs(none[k+1]-mer[k+1])+Math.abs(none[k+3]-mer[k+3]))<=6)continue;
    over++; if(Math.abs(node[k]-both[k])+Math.abs(node[k+1]-both[k+1])+Math.abs(node[k+2]-both[k+2])>6)lost++;}
   window.bmPics=pics; BM.stillKey='';
   return {lastMer,firstOther,over,lost};});
  return {ok:q.lastMer>=0&&q.firstOther>q.lastMer&&q.over>0&&q.lost===0,got:q};});

 await t('BC5: Nerve paths is the row directly under Nodes, the same row as the others, and the lone button is gone',async()=>{
  const q=await pg.evaluate(()=>{__set(['addr','flow']);
   const rows=[...document.querySelectorAll('#bmov .fb-b')], all=document.querySelectorAll('[data-bmov="npath"]'),
    R=e=>e.getBoundingClientRect(), geo=b=>[R(b).height,R(b).width,R(b.querySelector('.fb-gl svg')).width,
     (b.querySelector('.bm-sw')?R(b.querySelector('.bm-sw')).width:0),b.className.replace(/ on\b/,''),!!b.getAttribute('data-tip'),b.tagName];
   return {order:rows.slice(0,3).map(b=>b.getAttribute('data-bmov')),n:all.length,view:!!document.getElementById('bmview'),
    nodes:geo(rows[0]),np:geo(rows[1]),pressed:rows[1].getAttribute('aria-pressed')};});
  return {ok:q.order.join()==='addr,npath,flow'&&q.n===1&&!q.view&&JSON.stringify(q.nodes)===JSON.stringify(q.np)&&q.pressed==='false',got:q};});
 await t('BC5: its switch works from the keyboard, holds through a leave and a return, and the paths are drawn',async()=>{
  const sel='#bmov [data-bmov="npath"]';
  const state=()=>pg.evaluate(s=>[document.querySelector(s).getAttribute('aria-pressed'),!!BM.ov.on.npath,
    getComputedStyle(document.querySelector(s+' .bm-sw')).backgroundColor],sel);
  const strokes=()=>pg.evaluate(()=>{const was=window.bmDrawNervePaths,g=BM.ctx,st=g.stroke;let inN=false,n=0;
    window.bmDrawNervePaths=function(){inN=true;try{return was.apply(this,arguments);}finally{inN=false;}};
    g.stroke=function(){if(inN)n++;return st.apply(g,arguments);};bmDraw(.016);g.stroke=st;window.bmDrawNervePaths=was;return n;});
  await pg.evaluate(()=>__set([]));
  const off=await strokes();
  await pg.focus(sel); await pg.keyboard.press('Enter'); await pg.waitForTimeout(300);
  const a=await state(), on=await strokes();
  await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(500);
  await pg.evaluate(()=>setTab(TAB.ENERGY)); await pg.waitForTimeout(1200);
  const b=await state();
  await pg.focus(sel); await pg.keyboard.press('Space'); await pg.waitForTimeout(300);
  const c=await state();
  return {ok:off===0&&on>50&&a[0]==='true'&&a[1]&&a[2]==='rgb(22, 24, 29)'&&b[0]==='true'&&b[1]&&c[0]==='false'&&!c[1],got:{off,on,a,b,c}};});

 const tile=()=>pg.evaluate(()=>{const cs=getComputedStyle;return [...document.querySelectorAll('#bmregs .bm-pt')].map(b=>{const s=cs(b),n=cs(b.querySelector('.bm-ptnm'));
   return {id:b.getAttribute('data-bmpart')+':'+(b.getAttribute('data-bmside')||''),nc:b.classList.contains('nc'),on:b.classList.contains('on'),bar:!!b.querySelector('.bm-bar'),
    base:[s.backgroundColor,s.boxShadow,s.borderTopLeftRadius,s.borderTopWidth,Math.round(b.getBoundingClientRect().height),n.fontSize].join(' / '),color:s.color,weight:n.fontWeight,nameColor:n.color};});});
 await t('BC6: every part tile shares one base style, charged and empty differ only in the bar, the weight and the word',async()=>{
  await pg.evaluate(()=>{__set(['addr','flow']);rdClose();bmSetFace('front');}); await pg.waitForTimeout(500);
  const got=[]; const all=[];
  for(const f of ['front','back']){await pg.evaluate(f=>bmSetFace(f),f); await pg.waitForTimeout(400); all.push(...await tile());}
  await pg.evaluate(()=>bmSetFace('front')); await pg.waitForTimeout(400);
  const u=a=>[...new Set(a)], ch=all.filter(x=>!x.nc), nc=all.filter(x=>x.nc);
  const q={n:all.length,ch:ch.length,nc:nc.length,on:all.filter(x=>x.on).length,base:u(all.map(x=>x.base)),
   chLook:u(ch.map(x=>[x.color,x.weight,x.bar].join(' '))),ncLook:u(nc.map(x=>[x.color,x.weight,x.bar].join(' ')))};
  return {ok:q.ch>0&&q.nc>0&&q.on===0&&q.base.length===1&&/^rgb\(255, 255, 255\) /.test(q.base[0])
    &&q.chLook.join()==='rgb(27, 23, 20) 600 true'&&q.ncLook.join()==='rgb(98, 114, 124) 500 false',got:q};});
 const selected=async(sel)=>{await pg.evaluate(()=>{rdClose();}); await pg.waitForTimeout(300);
  await pg.click(sel); await pg.mouse.move(2,2); await pg.waitForTimeout(500);
  return (await tile()).filter(x=>x.on);};
 await t('BC3 BC6: a selected empty part and a selected charged part have the same computed selected style',async()=>{
  const a=await selected('#bmregs .bm-pt[data-bmpart="chest"]'), b=await selected('#bmregs .bm-pt.nc[data-bmside="r"]');
  const look=x=>[x.base,x.color,x.weight,x.nameColor].join(' | ');
  return {ok:a.length===1&&b.length===1&&!a[0].nc&&b[0].nc&&look(a[0])===look(b[0])&&/^rgb\(27, 23, 20\) \/ .*4\.5px/.test(a[0].base)
    &&a[0].color==='rgb(255, 255, 255)',got:{charged:a.map(look),empty:b.map(look)}};});
 await t('BC6: an empty tile shows hover and keyboard focus',async()=>{
  await pg.evaluate(()=>{rdClose();}); await pg.waitForTimeout(300);
  const sel='#bmregs .bm-pt.nc[data-bmside="l"]';
  const read=()=>pg.evaluate(s=>{const c=getComputedStyle(document.querySelector(s));return [c.boxShadow,c.outlineStyle,c.outlineWidth];},sel);
  await pg.mouse.move(2,2); const rest=await read();
  await pg.hover(sel); const hov=await read(); await pg.mouse.move(2,2);
  await pg.focus('#bmregs [data-bmface="front"]');
  for(let i=0;i<30;i++){await pg.keyboard.press('Tab'); if(await pg.evaluate(s=>document.activeElement===document.querySelector(s),sel))break;}
  const foc=await read();
  return {ok:hov[0]!==rest[0]&&rest[1]==='none'&&foc[1]==='solid'&&foc[2]==='2px',got:{rest,hov,foc}};});
 await t('BC6: Front and Back are two tiles of the same family',async()=>{
  const q=await pg.evaluate(()=>{const f=b=>{const s=getComputedStyle(b);return [s.backgroundColor,s.boxShadow,s.borderTopLeftRadius].join(' / ');};
   const off=document.querySelector('#bmregs [data-bmface][aria-pressed="false"]'), on=document.querySelector('#bmregs [data-bmface][aria-pressed="true"]'),
    tl=document.querySelector('#bmregs .bm-pt:not(.on)');
   return {off:f(off),tile:f(tl),on:f(on),track:getComputedStyle(off.parentNode).backgroundColor};});
  return {ok:q.off===q.tile&&q.on.startsWith('rgb(27, 23, 20) / none')&&q.track==='rgba(0, 0, 0, 0)',got:q};});
 /* BC7 to BC10, 24 December: "The node rings, they create a lot of visual noise ... dim it a bit so the point is more
    visible", "how do we show where it's impaired along that chain ... crown down to the root", "that shape goes all the way
    up to the crown" */
 await t('BC7: at rest a ring is dimmer than it was and than its point, a fuller place is stronger, a pointed one is full',async()=>{
  const q=await pg.evaluate(()=>{
   const g=BM.ctx, keep={arc:g.arc,fill:g.fill,stroke:g.stroke}, was=window.bmDrawAddr; let inA=false, last=null, log=[];
   const alpha=s=>{const m=/^rgba\([^)]*,\s*([\d.]+)\)$/.exec(String(s));return (m?+m[1]:1)*g.globalAlpha;};
   window.bmDrawAddr=function(){inA=true;try{return was.apply(this,arguments);}finally{inA=false;}};
   g.arc=function(x,y,r,a,b){last={x,y,r,part:b-a<BMTAU-.001};return keep.arc.apply(g,arguments);};
   g.fill=function(){if(inA&&last&&!/^rgba\(6, 8, 12/.test(g.fillStyle))log.push(Object.assign({k:'f',al:alpha(g.fillStyle)},last));return keep.fill.apply(g,arguments);};
   g.stroke=function(){if(inA&&last)log.push(Object.assign({k:'s',al:alpha(g.strokeStyle)},last));return keep.stroke.apply(g,arguments);};
   const nodes=()=>{const by={};log.forEach(o=>{const k=o.x.toFixed(1)+','+o.y.toFixed(1);(by[k]=by[k]||[]).push(o);});return by;};
   /* Sofia holds almost nothing, so hers are the hollow rings; Ana, after her, holds something at every place */
   const who=n=>{loadP(PEOPLE.findIndex(x=>x.nm===n));setTab(TAB.ENERGY);log=[];__set(['addr','flow']);return nodes();};
   const empty=Object.values(who('Sofia')).filter(a=>!a.some(o=>o.k==='f')).map(a=>Math.max(...a.filter(o=>o.k==='s').map(o=>o.al)));
   const rest=who('Ana'); const held=[];
   Object.keys(rest).forEach(k=>{const a=rest[k], pt=a.filter(o=>o.k==='f'), ring=a.filter(o=>o.k==='s');
    if(!pt.length)return;
    const arc=ring.filter(o=>o.part)[0];
    held.push({k,pt:pt[0].al,ring:Math.max(...ring.map(o=>o.al)),arc:arc?arc.al:null,ch:0});});
   /* each held place's own weight, off the same node the figure draws */
   const v0=BMG.places; [0,1].forEach(v=>{v0.filter(p=>bmSolidOn(p,v)).forEach(p=>{const at=bmAt(p,v), s=bmW2S(at[0]+bmVX(v),at[1],v),
     h=held.filter(o=>o.k===s[0].toFixed(1)+','+s[1].toFixed(1))[0]; if(h){h.ch=Math.max(...p.ids.map(id=>BY[id].sq||0));h.p=p;h.v=v;}});});
   const top=held.filter(h=>h.p).sort((a,b)=>b.ch-a.ch)[0], low=held.filter(h=>h.p).sort((a,b)=>a.ch-b.ch)[0];
   BM.hoverPlace=top.p;BM.hoverView=top.v;log=[];bmDraw(.016);
   /* its own two rings; the third stroke is the pointer's white one */
   const hot=(nodes()[top.k]||[]).filter(o=>o.k==='s').slice(0,2).map(o=>o.al); BM.hoverPlace=null;
   g.arc=keep.arc;g.fill=keep.fill;g.stroke=keep.stroke;window.bmDrawAddr=was;BM.dirty=true;
   return {n:held.length,empty:empty.length,maxEmpty:Math.max(...empty),maxRing:Math.max(...held.map(h=>h.ring)),minPt:Math.min(...held.map(h=>h.pt)),
    lo:[low.ch,low.arc],hi:[top.ch,top.arc],hot};});
  return {ok:q.n>=5&&q.empty>=5&&q.maxEmpty<=.8&&q.maxRing<=.75&&q.maxRing<q.minPt&&q.hi[0]>q.lo[0]&&q.hi[1]>q.lo[1]+.03
    &&q.hot.length>=2&&q.hot.every(a=>a>=.99),got:q};});

 /* the channels, read off the Back figure's own pixels. Every hue is made white for the reading, so brightness is strength
    and width and nothing else */
 await pg.evaluate(()=>{
  window.__white=function(){window.__hue=[bmSeatC,BMIDA,BMPIN];window.bmSeatC=()=>[255,255,255];BMIDA=[255,255,255];BMPIN=[255,255,255];};
  window.__hueBack=function(){window.bmSeatC=__hue[0];BMIDA=__hue[1];BMPIN=__hue[2];BM.dirty=true;};
  /* what the channels alone put in a box of the Back figure, figure units about its midline and screen px */
  window.__base=null;
  window.__chan=function(){__set([]);const a=__px();__set(['nadi']);const b=__px(), W=BM.cv.width, d=BM.dpr;
   const at=y=>bmW2S(50+bmVX(1),y,1);
   return {at,
    sum:(y,x0,x1,dy0,dy1)=>{const c=at(y);let s=0;for(let yy=Math.round((c[1]+dy0)*d);yy<=Math.round((c[1]+dy1)*d);yy++)
      for(let x=Math.round((c[0]+x0)*d);x<=Math.round((c[0]+x1)*d);x++){const k=(yy*W+x)*4;
       s+=Math.max(0,(b[k]*b[k+3]-a[k]*a[k+3])/255);}return s;},
    ends:()=>{const x=at(BMY.crown)[0];let lo=1e9,hi=-1e9;for(let y=0;y<BM.H;y++){let n=0;for(let dx=-1;dx<=1;dx++){
       const k=(Math.round(y*d)*W+Math.round((x+dx)*d))*4;n=Math.max(n,Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2])+Math.abs(a[k+3]-b[k+3]));}
      if(n>30){lo=Math.min(lo,y);hi=Math.max(hi,y);}}return {top:lo,bot:hi,crown:at(BMY.crown)[1],root:at(BMY.root)[1]};},
    px:b};};});
 await t('BC8: the centre channel runs from the Root centre to the Crown centre on the Back',async()=>{
  const q=await pg.evaluate(()=>__chan().ends());
  return {ok:Math.abs(q.top-q.crown)<=5&&Math.abs(q.bot-q.root)<=5,got:q};});
 /* one reading a centre: at the Sushumna, clear of the strands, a little below the crown, above the root, both sides of the rest */
 const chain=name=>pg.evaluate(name=>{
  /* CHANGED 25 December, the 3D body: brightness is read over the flat ground, or the picture's own light is read with it */
  const pics=window.bmPics; window.bmPics=()=>[]; BM.stillKey='';
  loadP(PEOPLE.findIndex(x=>x.nm===name));setTab(TAB.ENERGY);__white();
  const c=__chan(), out=PMBANDS.map(m=>{const up=()=>c.sum(BMY[m.k],-2,2,-13,-9), dn=()=>c.sum(BMY[m.k],-2,2,9,13); /* CHANGED 25 December, "Where's the 3D body?": the seat's height on that figure */
   return {k:m.k,load:bmSeatLoad(m.b),b:Math.round(m.k==='crown'?dn():m.k==='root'?up():(up()+dn())/2)};});
  /* the two strands, half way between two centres, out at their widest */
  const mid=(a,b)=>{const y=(BMY[a]+BMY[b])/2;return Math.round(c.sum(y,12,45,-6,6)+c.sum(y,-45,-12,-6,6));};
  /* what the gates alone add, beside the channel at each centre */
  const was=window.bmDrawGates; window.bmDrawGates=function(){}; const bare=__chan(); window.bmDrawGates=was;
  const gate=PMBANDS.map(m=>({k:m.k,load:bmSeatLoad(m.b),g:Math.round(c.sum(BMY[m.k],6,16,-7,7)-bare.sum(BMY[m.k],6,16,-7,7))}));
  const q={out,gate,clear:mid('throat','eye'),choked:mid('solar','heart'),all:Array.from(c.px).reduce((s,v,i)=>(s+v*(i%97+1))%1000000007,0)};
  __hueBack(); window.bmPics=pics; BM.stillKey=''; return q;},name);
 let ana, tom;
 await t('BC9: the chain is brightest where a centre holds least, in the order of the chips, for two people differently',async()=>{
  ana=await chain('Ana'); tom=await chain('Tomas');
  const s=ana.out.slice().sort((a,b)=>a.load-b.load); let bad=0;
  s.forEach((a,i)=>s.slice(i+1).forEach(b=>{if(b.load>a.load+1&&b.b>a.b*1.08)bad++;}));
  const diff=ana.out.filter((a,i)=>Math.abs(a.b-tom.out[i].b)>a.b*.15).length;
  return {ok:bad===0&&s[0].b>0&&s[s.length-1].b<s[0].b*.5&&ana.clear>ana.choked*1.6&&ana.all!==tom.all&&diff>=2,
   got:{bad,diff,clear:ana.clear,choked:ana.choked,ana:s.map(x=>[x.k,x.load,x.b]),tom:tom.out.map(x=>[x.k,x.load,x.b])}};});
 await t('BC10: a gate stands at every centre holding 50 or over and nowhere else, with no number or word on the figure',async()=>{
  const q=await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);
   const g=BM.ctx, f=g.fillText, st=g.strokeText, was=window.bmDrawFlow; let inF=false,words=0;
   window.bmDrawFlow=function(){inF=true;try{return was.apply(this,arguments);}finally{inF=false;}};
   g.fillText=function(){if(inF)words++;return f.apply(g,arguments);}; g.strokeText=function(){if(inF)words++;return st.apply(g,arguments);};
   __set(['flow','nadi']); g.fillText=f;g.strokeText=st;window.bmDrawFlow=was;
   return {words,tip:BMOVL.nadi.tip};});
  const gates=ana.gate.filter(x=>x.g>500).map(x=>x.k), heavy=ana.gate.filter(x=>x.load>=50).map(x=>x.k);
  return {ok:heavy.length>0&&gates.join()===heavy.join()&&q.words===0&&/holds more/.test(q.tip)&&!/\u2014/.test(q.tip),got:{gates,heavy,words:q.words,px:ana.gate}};});
 /* BC11 to BC13, 25 December: "Saboteurs and complexes and hypercomplexes all broken", "the masks are broken too". Every
    example person, one layer on at a time: the menu's count is the number of marks drawn, and no layer leaves the figure */
 const layers=await pg.evaluate(()=>{
  const FN={sab:'bmDrawSabs',cx:'bmDrawHubs',hy:'bmDrawHubs',sup:'bmDrawHubs',masks:'bmDrawMasks',flow:'bmDrawVessel'};
  const out=[];
  PEOPLE.forEach(function(p,n){loadP(n);setTab(TAB.ENERGY);
   const row={nm:p.nm,bad:[],far:[],out:{}};
   Object.keys(FN).forEach(function(k){
    __set([k]); const v=bmOvVals(BM.r)[k].v, M=(BM.marks&&BM.marks[k])||[], a=__px();
    const was=window[FN[k]]; window[FN[k]]=function(){}; bmDraw(.016); window[FN[k]]=was; const b=__px();
    let good;
    if(k==='masks'){const ring=(BM.r.maskRing||[]).filter(m=>!BM.r.unread&&pct('weight',m.w)>0);
     const top=ring.slice().sort((x,y)=>y.w-x.w)[0];
     good=M.length===ring.length&&v===(top?fmtPct('weight',top.w):'\u2013');}
    else if(k==='flow'){const one=M.filter(m=>m.v===0), sp=one.reduce((s,m)=>s*m.pass,1);
     good=BM.r.unread?M.length===0&&v==='\u2013':M.length===14&&one.length===7&&v===(pct('flow',sp)>0?fmtPct('flow',sp):'0%');}
    else good=String(M.length)===v||(v==='\u2013'&&M.length===0);
    if(!good)row.bad.push(k+' says '+v+', draws '+M.length);
    M.forEach(function(m){if(!m.pts.every(q=>bmIn(BMG,m.v,q[0],q[1])))row.far.push(k+' '+m.nm);});
    /* and the pixels the layer adds, each inside a body, one pixel of grace for the clip's own edge */
    const W=BM.cv.width, d=BM.dpr, probe=document.createElement('canvas').getContext('2d'); let lit=0, away=0;
    for(let i=0;i<a.length;i+=4){
     if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])+Math.abs(a[i+3]-b[i+3])<=12)continue;
     lit++; const x=(i/4)%W+.5, y=Math.floor(i/4/W)+.5;
     if(![0,1].some(j=>{const P=BM.pan[j];return [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(o=>
        probe.isPointInPath(BMG.body[j],((x+o[0])/d-P.cx)/P.cam.z+P.cam.x,((y+o[1])/d-BM.H/2)/P.cam.z+P.cam.y));}))away++;}
    if(M.length&&!lit)row.bad.push(k+' records '+M.length+' and paints nothing');
    if(away)row.out[k]=away;});
   out.push(row);});
  loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);
  return out;});
 await t('BC11: for every layer and every example person, the menu count is the number of marks drawn',async()=>{
  const bad=layers.filter(r=>r.bad.length).map(r=>r.nm+': '+r.bad.join(', '));
  if(process.env.BC_LOG)console.log(bad.join('\n'));
  return {ok:layers.length>10&&!bad.length,got:bad};});
 await t('BC12: no mark of any layer stands outside the figure',async()=>{
  const bad=layers.filter(r=>r.far.length).map(r=>r.nm+': '+r.far.slice(0,3).join(', '));
  return {ok:!bad.length,got:bad};});
 await t('BC13: no pixel any layer paints lies outside the figure',async()=>{
  const bad=layers.filter(r=>Object.keys(r.out).length).map(r=>r.nm+' '+JSON.stringify(r.out));
  return {ok:!bad.length,got:bad};});
 /* BC14, 25 December, "Where's the 3D body?": the figure is a baked picture of the mesh, and everything that sits on the
    body stands inside its silhouette: every node, nerve sample, meridian point and limb point, and the picture is there */
 await t('BC14: no node, nerve sample, meridian point or limb point falls outside the baked figure',async()=>{
  const q=await pg.evaluate(async()=>{
   __set(['addr','mer','npath']);
   /* on the outline counts as in, a quarter of a unit as MR2 */
   const on=(v,x,y)=>[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]].some(o=>bmIn(BMG,v,x+o[0],y+o[1]));
   const n={node:0,path:0,art:0,mer:0,limb:0}, bad={node:0,path:0,art:0,mer:0,limb:0};
   const see=(k,v,x,y)=>{n[k]++;if(!on(v,x,y))bad[k]++;};
   const carry=typeof bmReg==='function'?bmReg:(x,y)=>[x,y];
   BMG.places.forEach(p=>[0,1].forEach(v=>{if(bmSolidOn(p,v)){const a=bmAt(p,v);see('node',v,a[0],a[1]);}}));
   /* what is drawn of a course: the sampled line once carried; on the ruler it was one curve a stretch */
   BMG.npath.forEach(q=>{if(q.line){q.line.forEach(l=>l.forEach(s=>see('path',0,s[0],s[1])));return;}
     let a=[q.pts[0].x,q.pts[0].y];q.bez.forEach(b=>{for(let k=1;k<=10;k++){const u=k/10,w=1-u;
     see('path',0,w*w*w*a[0]+3*w*w*u*b[0]+3*w*u*u*b[2]+u*u*u*b[4],w*w*w*a[1]+3*w*w*u*b[1]+3*w*u*u*b[3]+u*u*u*b[5]);}a=[b[4],b[5]];});});
   BMG.nerv.forEach((L,v)=>L.forEach(e=>{if(!e.d)return;(e.d.match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g)||[]).forEach(s=>{const c=s.split(',');see('art',v,+c[0],+c[1]);});}));
   bmMerData().forEach(c=>c.pts.forEach(p=>[0,1].forEach(v=>{if(p.v.indexOf(v?'b':'f')<0)return;
     (c.mid?[p.x]:[p.x,2*BMLM.mid-p.x]).forEach(x=>{const a=carry(x,p.y);see('mer',v,a[0],a[1]);});})));
   limbPoints().forEach(p=>{const a=carry(p.x,p.y);see('limb',p.face==='back'?1:0,a[0],a[1]);});
   const pics=typeof bmPics==='function'?bmPics():[];
   await Promise.all(pics.map(i=>i.decode().catch(()=>{})));
   BM.stillKey='';bmDraw(.016);
   /* the picture is what is painted inside the silhouette: many shades, where the flat fill had one */
   const s=BM.sctx, at=bmW2S(50,26,0), d=s.getImageData(Math.round((at[0]-60)*BM.dpr),Math.round(at[1]*BM.dpr),Math.round(120*BM.dpr),1).data, shades=new Set();
   for(let i=0;i<d.length;i+=4)shades.add(d[i]+','+d[i+1]+','+d[i+2]);
   return {n,bad,pics:pics.filter(i=>i.naturalWidth>0).length,shades:shades.size};});
  return {ok:q.pics===2&&q.shades>12&&q.n.node>100&&q.n.path>500&&q.n.mer>600&&q.n.limb===44&&Object.values(q.bad).every(v=>v===0),got:q};});
 ok(errs.length===0,'no page errors, '+errs.slice(0,3).join(' | '));
 await ctx.close();

 for(const dpr of [1,2]){
  const {ctx,pg,errs}=await open(1920,1080,dpr);
  await t('BC2: DPR '+dpr+': the centre divider is one device pixel wide, white at 52 percent, its whole length',async()=>{
   const q=await pg.evaluate(()=>{__set([]);
    const W=BM.cv.width, px=__px(), mid=BM.W/2*BM.dpr, rows=[], pills=Object.values(BM.pills).map(p=>[(p.y-4)*BM.dpr,(p.y+p.h+4)*BM.dpr]);
    for(let y=Math.ceil(27*BM.dpr);y<(BM.H-27)*BM.dpr;y+=7){if(pills.some(p=>y>p[0]&&y<p[1]))continue;
     const at=x=>{const k=(y*W+x)*4;return [px[k],px[k+1],px[k+2],px[k+3]];}, lit=[];
     for(let x=Math.round(mid)-12;x<=Math.round(mid)+12;x++){const c=at(x);if(c[3]>60)lit.push([x-Math.round(mid),c[0],c[3]]);}
     rows.push(lit);}
    return {dpr:BM.dpr,n:rows.length,bad:rows.filter(l=>!(l.length===1&&Math.abs(l[0][0])<=1&&l[0][1]>=250&&Math.abs(l[0][2]-133)<=4)).length,first:rows[0]};});
   return {ok:q.dpr===dpr&&q.n>40&&q.bad===0,got:q};});
  ok(errs.length===0,'DPR '+dpr+': no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 await browser.close();
 console.log(P+' passed, '+F+' failed');
 process.exit(F?1:0);
})().catch(e=>{console.log('  FAIL '+e.stack);console.log(P+' passed, '+(F+1)+' failed');process.exit(1);});
