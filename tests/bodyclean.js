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
     BC11 to BC13, 25 December: every body layer draws, saboteurs run place to place, the faint wires draw at rest.
     BC14 to BC22: a pattern level is one web of fine wires on a quiet figure, and everything comes back. */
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
    bmSabRefresh(BM.r);bmMaskHits(BM.r);bmOvPaint(BM.r);BM.ent=9;bmDraw(.016);};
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
 await t('BC1: where a saboteur line runs through a node, the pixel is the line and not the node',async()=>{
  const q=await pg.evaluate(()=>{
   __set(['addr','sab']);
   const keep=BM.sabs.map(s=>s.col); BM.sabs.forEach(s=>{s.col=[255,0,255];});
   let n=0,line=0; const d=BM.dpr;
   BM.sabs.forEach(s=>{BM.hoverSab=s.nm;bmDraw(.016);const px=__px(), W=BM.cv.width;
    [0,1].forEach(v=>{const i=v; bmAct(i); const c=bmCable(s,v,BM.t); if(!c)return;
     BMG.places.filter(p=>bmSolidOn(p,v)).forEach(p=>{const at=bmAt(p,v), a=bmW2S(at[0]+bmVX(v),at[1],i);
      /* the nearest sample of the line to this node's own centre, on the near surface */
      let best=null,bd=1e9; c.samp.forEach(m=>{const b=bmW2S(m[0],m[1],i), dd=Math.hypot(b[0]-a[0],b[1]-a[1]); if(dd<bd&&!m[3]){bd=dd;best=b;}});
      if(bd>2.5)return; n++;
      const k=(Math.round(best[1]*d)*W+Math.round(best[0]*d))*4;
      if(px[k]>190&&px[k+2]>190&&px[k+1]<90)line++;});});});
   BM.hoverSab=null; BM.sabs.forEach((s,i)=>{s.col=keep[i];}); BM.dirty=true;
   return {n,line};});
  return {ok:q.n>=5&&q.line>=q.n*.9,got:q};});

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
   g.stroke=function(){if(inM){chans.add(at);strokes[inM-1]++;/* CHANGED 2 January, owner: a stuck stretch is drawn stronger over the line (bmDrawMerLoad), so the hairline floor is held on the resting line */widest=Math.max(widest,g.lineWidth*BM.pa.cam.z);}return stroke.apply(g,arguments);};
   __set(['mer']); window.bmDrawMer=was; window.bmDrawMerChan=one; g.arc=arc; g.stroke=stroke;
   const said=(BMOVL.mer.tip.match(/\b\d+\b/)||[])[0];
   return {arcs,strokes,widest:+widest.toFixed(2),said:+said,drawn:chans.size,tip:BMOVL.mer.tip};});
  return {ok:q.arcs===0&&q.widest<=1&&q.drawn>0&&q.said===q.drawn,got:q};});
 await t('BC4: meridians are under every other layer, and a node pixel wins over a meridian pixel',async()=>{
  const q=await pg.evaluate(()=>{
   const g=BM.ctx, was=window.bmDrawMer, tint=window.bmDrawTint, keep={}, log=[]; let inM=false, inT=false;
   /* the ground is not a layer of lines or marks: the body's faint tint, the seats' glow (the lowest layer since 22
      December) and the centre divider, which crosses no figure */
   const halo=window.bmHalo;
   window.bmDrawTint=function(){inT=true;try{return tint.apply(this,arguments);}finally{inT=false;}};
   window.bmHalo=function(){inT=true;try{return halo.apply(this,arguments);}finally{inT=false;}};
   window.bmDrawMer=function(){inM=true;try{return was.apply(this,arguments);}finally{inM=false;}};
   /* the stuck stretches are the same layer, 2 January */
   const ld=window.bmDrawMerLoad; window.bmDrawMerLoad=function(){inM=true;try{return ld.apply(this,arguments);}finally{inM=false;}};
   ['fill','stroke','fillRect','fillText'].forEach(k=>{keep[k]=g[k];g[k]=function(){if(!inT&&!(k==='fillRect'&&arguments[2]===1))log.push(inM);return keep[k].apply(g,arguments);};});
   __set(['mer','addr','flow','nadi','sab']);
   Object.keys(keep).forEach(k=>{g[k]=keep[k];}); window.bmDrawMer=was; window.bmDrawMerLoad=ld; window.bmDrawTint=tint; window.bmHalo=halo;
   const lastMer=log.lastIndexOf(true), firstOther=log.indexOf(false);
   __set([]); const none=__px(); __set(['mer']); const mer=__px(); __set(['addr']); const node=__px(); __set(['addr','mer']); const both=__px();
   let over=0,lost=0;
   for(let k=0;k<none.length;k+=4){
    if(node[k+3]!==255||(Math.abs(none[k]-mer[k])+Math.abs(none[k+1]-mer[k+1])+Math.abs(none[k+3]-mer[k+3]))<=6)continue;
    over++; if(Math.abs(node[k]-both[k])+Math.abs(node[k+1]-both[k+1])+Math.abs(node[k+2]-both[k+2])>6)lost++;}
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
  return {ok:off===0&&on>50&&a[0]==='true'&&a[1]&&a[2]==='rgb(126, 184, 212)' /* CHANGED 2 January, owner: one colour on the menu, the chosen tab's blue */&&b[0]==='true'&&b[1]&&c[0]==='false'&&!c[1],got:{off,on,a,b,c}};});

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
  return {ok:a.length===1&&b.length===1&&!a[0].nc&&b[0].nc&&look(a[0])===look(b[0])&&/^rgb\(126, 184, 212\) \//.test(a[0].base) /* CHANGED 2 January: the chosen tab's blue */
    &&a[0].color==='rgb(11, 20, 24)',got:{charged:a.map(look),empty:b.map(look)}};});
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
  return {ok:q.off===q.tile&&q.on.startsWith('rgb(126, 184, 212) / none')&&q.track==='rgba(0, 0, 0, 0)',got:q};});
 /* BC7 to BC10, 24 December: "The node rings, they create a lot of visual noise ... dim it a bit so the point is more
    visible", "how do we show where it's impaired along that chain ... crown down to the root", "that shape goes all the way
    up to the crown" */
 /* CHANGED 25 December, owner ruling, his words: "instead of the ring around it, could we have the circle look like it's filled
    up? So if it's deactivated, it's just a circle like the gray ones, and if it's activated, then it starts to slowly fill up.
    Till its max ... which would look like a full circle." BC7 held the dimmed ring; it now holds the circle that fills */
 await t('BC7: a point is one circle: a grey outline when it holds nothing, else filled from the bottom to its charge out of ten',async()=>{
  const q=await pg.evaluate(()=>{
   const g=BM.ctx, keep={arc:g.arc,fill:g.fill,stroke:g.stroke}, was=window.bmDrawAddr, wf=window.bmFill; let inA=false, last=null, log=[];
   const col=s=>{const m=/^rgba?\(([\d.]+), ?([\d.]+), ?([\d.]+)(?:, ?([\d.]+))?\)$/.exec(String(s));
    if(m)return [+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]; const h=/^#(..)(..)(..)$/.exec(String(s));return h?[1,2,3].map(i=>parseInt(h[i],16)).concat(1):[0,0,0,0];};
   window.bmDrawAddr=function(){inA=true;try{return was.apply(this,arguments);}finally{inA=false;}};
   g.arc=function(x,y,r,a,b){last={x,y,r,a,part:b-a<BMTAU-.001};return keep.arc.apply(g,arguments);};
   const put=(k,s)=>{if(inA&&last)log.push(Object.assign({k,c:col(s),al:col(s)[3]*g.globalAlpha},last));};
   g.fill=function(){if(!/^rgba\(6, 8, 12/.test(g.fillStyle))put('f',g.fillStyle);return keep.fill.apply(g,arguments);};
   g.stroke=function(){put('s',g.strokeStyle);return keep.stroke.apply(g,arguments);};
   const at=(p,v)=>{const a=bmAt(p,v),s=bmW2S(a[0]+bmVX(v),a[1],v);return log.filter(o=>Math.abs(o.x-s[0])<.06&&Math.abs(o.y-s[1])<.06);};
   const out={n:0,empty:0,rings:0,off:0,grey:0,colour:0,lv:[]};
   const read=(who,f)=>{loadP(PEOPLE.findIndex(x=>x.nm===who));setTab(TAB.ENERGY);__set(['addr','flow']);window.bmFill=f||wf;log=[];BM.dirty=true;bmDraw(.016);window.bmFill=wf;};
   /* Sofia holds almost nothing and Ana holds something everywhere */
   ['Sofia','Ana'].forEach(who=>{read(who,()=>1);
    [0,1].forEach(v=>BMG.places.filter(p=>bmSolidOn(p,v)).forEach(p=>{const L=at(p,v),ch=Math.max(...p.ids.map(id=>BY[id].sq||0)),
      F=L.filter(o=>o.k==='f'),S=L.filter(o=>o.k==='s'); if(!S.length)return;
     if(S.length!==1||S[0].part)out.rings++;
     const sat=Math.max(...S[0].c.slice(0,3))-Math.min(...S[0].c.slice(0,3));
     if(!F.length){out.empty++;if(sat>24||S[0].al>.6)out.grey++;return;}
     out.n++; const lv=(1-Math.sin(F[0].a))/2; out.lv.push(+lv.toFixed(3)); if(Math.abs(lv-Math.min(1,ch/10))>.005)out.off++; if(sat<40)out.colour++;}));});
   read('Ana',()=>0); const start=log.filter(o=>o.k==='f'&&(1-Math.sin(o.a))/2>.001).length;
   g.arc=keep.arc;g.fill=keep.fill;g.stroke=keep.stroke;window.bmDrawAddr=was;BM.dirty=true;
   out.lv=[Math.min(...out.lv),Math.max(...out.lv)]; out.start=start; return out;});
  return {ok:q.n>=40&&q.empty>=5&&!q.rings&&!q.off&&!q.grey&&!q.colour&&!q.start&&q.lv[1]>q.lv[0]+.3,got:q};});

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
    ends:()=>{const x=at(PMYP.crown)[0];let lo=1e9,hi=-1e9;for(let y=0;y<BM.H;y++){let n=0;for(let dx=-1;dx<=1;dx++){
       const k=(Math.round(y*d)*W+Math.round((x+dx)*d))*4;n=Math.max(n,Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2])+Math.abs(a[k+3]-b[k+3]));}
      if(n>30){lo=Math.min(lo,y);hi=Math.max(hi,y);}}return {top:lo,bot:hi,crown:at(PMYP.crown)[1],root:at(PMYP.root)[1]};},
    px:b};};});
 await t('BC8: the centre channel runs from the Root centre to the Crown centre on the Back',async()=>{
  const q=await pg.evaluate(()=>__chan().ends());
  return {ok:Math.abs(q.top-q.crown)<=5&&Math.abs(q.bot-q.root)<=5,got:q};});
 /* one reading a centre: at the Sushumna, clear of the strands, a little below the crown, above the root, both sides of the rest */
 const chain=name=>pg.evaluate(name=>{
  loadP(PEOPLE.findIndex(x=>x.nm===name));setTab(TAB.ENERGY);__white();
  const c=__chan(), out=PMBANDS.map(m=>{const up=()=>c.sum(m.yp,-2,2,-13,-9), dn=()=>c.sum(m.yp,-2,2,9,13);
   return {k:m.k,load:bmSeatLoad(m.b),b:Math.round(m.k==='crown'?dn():m.k==='root'?up():(up()+dn())/2)};});
  /* the two strands, half way between two centres, out at their widest */
  const mid=(a,b)=>{const y=(PMYP[a]+PMYP[b])/2;return Math.round(c.sum(y,12,45,-6,6)+c.sum(y,-45,-12,-6,6));};
  /* what the gates alone add, beside the channel at each centre */
  const was=window.bmDrawGates; window.bmDrawGates=function(){}; const bare=__chan(); window.bmDrawGates=was;
  const gate=PMBANDS.map(m=>({k:m.k,load:bmSeatLoad(m.b),g:Math.round(c.sum(m.yp,6,16,-7,7)-bare.sum(m.yp,6,16,-7,7))}));
  const q={out,gate,clear:mid('throat','eye'),choked:mid('solar','heart'),all:Array.from(c.px).reduce((s,v,i)=>(s+v*(i%97+1))%1000000007,0)};
  __hueBack(); return q;},name);
 /* CHANGED 25 December, owner ruling: "Right now they're just lines, but what about if they're impaired?" Each stretch
    wears its centre's step, the five the page names in words (BMFLOW): smooth, ragged, ragged and broken, or stopped
    at a gate. It was brightness and width off the load, with a gate at 50 */
 const read=name=>pg.evaluate(name=>{
  loadP(PEOPLE.findIndex(x=>x.nm===name));setTab(TAB.ENERGY);
  const spine=window.bmDrawSpine, line=window.bmLine; let inS=false, pts=[], dash=[];
  window.bmDrawSpine=function(){inS=true;try{return spine.apply(this,arguments);}finally{inS=false;}};
  window.bmLine=function(g,P){if(inS){pts=pts.concat(P);dash.push([P,g.getLineDash().length]);}return line.apply(this,arguments);};
  __set(['nadi']); window.bmDrawSpine=spine; window.bmLine=line;
  bmAct(1); const px=1/BM.pa.cam.z, ox=50+bmVX(1), L=bmSeatCol(), C=bmChan(L);
  const seats=C.map((m,i)=>{const P=pts.filter(q=>bmChanOf(C,q[1])===i);
   return {step:bmFlowStep(L[i].pass),k:m.k,dev:+Math.max(0,...P.map(q=>Math.abs(q[0]-ox)/px)).toFixed(1),
    over:P.filter(q=>Math.abs(q[1]-m.cut)<(BMGAP-3)*px).length,
    dashed:dash.some(d=>d[1]&&bmChanOf(C,d[0][d[0].length>>1][1])===i)};});
  /* what the gates alone put beside the channel at each break */
  /* CHANGED 2 January: lights now climb the cords, and a moving dot is not a gate */
  const lights=window.bmCordLights; window.bmCordLights=function(){};
  __white(); const c=__chan(), gates=window.bmDrawGates; window.bmDrawGates=function(){}; const bare=__chan(); window.bmDrawGates=gates;
  bmAct(1); const gate=C.map(m=>c.sum(m.cut,9,16,-8,8)-bare.sum(m.cut,9,16,-8,8)>300);
  __hueBack(); window.bmCordLights=lights; return {seats,gate};},name);
 let gor, tom;
 await t('BC9: a stretch is smooth where its centre is open, ragged where impaired, stopped where blocked, as the words say',async()=>{
  gor=await read('Gordon'); tom=await read('Tomas');
  const all=gor.seats.concat(tom.seats), steps=new Set(all.map(x=>x.step));
  const bad=all.filter(x=>x.step==='open'?x.dev>.5||x.dashed:x.step==='blocked'?x.over>0:x.dev<1.2||(x.step==='heavily impaired')!==x.dashed);
  return {ok:!bad.length&&steps.has('blocked')&&steps.size>=3&&JSON.stringify(gor.seats)!==JSON.stringify(tom.seats),
   got:{bad,gor:gor.seats,tom:tom.seats}};});
 await t('BC10: a gate stands at every blocked centre and nowhere else, with no number or word on the figure',async()=>{
  const q=await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);
   const g=BM.ctx, f=g.fillText, st=g.strokeText, was=window.bmDrawFlow; let inF=false,words=0;
   window.bmDrawFlow=function(){inF=true;try{return was.apply(this,arguments);}finally{inF=false;}};
   g.fillText=function(){if(inF)words++;return f.apply(g,arguments);}; g.strokeText=function(){if(inF)words++;return st.apply(g,arguments);};
   __set(['flow','nadi']); g.fillText=f;g.strokeText=st;window.bmDrawFlow=was;
   return {words,tip:BMOVL.nadi.tip};});
  const want=r=>r.seats.map(x=>x.step==='blocked');
  return {ok:gor.gate.join()===want(gor).join()&&tom.gate.join()===want(tom).join()&&gor.gate.some(x=>x)&&q.words===0&&/blocked/.test(q.tip)&&!/\u2014/.test(q.tip),
   got:{gor:gor.gate,tom:tom.gate,words:q.words}};});
 /* BC11 to BC13, 25 December, his words: "On the body page, we have lost a lot of our visual language ... saboteurs,
    complexes, hypercomplexes, something is broken ... The location nodes aren't connected by their wires". Every example
    person: each layer draws, a saboteur's cable runs through its own places, and the faint wires draw at rest */
 const layers=await pg.evaluate(()=>{
  const FN={sab:'bmDrawSabs',cx:'bmDrawLevel',hy:'bmDrawLevel',sup:'bmDrawLevel',masks:'bmDrawMasks'};
  const out=[], n={sab:0,cx:0,hy:0,sup:0,masks:0,cable:0};
  PEOPLE.forEach(function(p,who){loadP(who);setTab(TAB.ENERGY);if(BM.r.unread)return;
   Object.keys(FN).forEach(function(k){
    __set([k]);
    /* CHANGED 2 January, owner: "We have to have another way to show the super complexes and hyper complexes. Other
       than to make the center column disappear." A level is a line a part in the column, not a mark in the middle */
    const lv=(k==='cx'||k==='hy'||k==='sup')?bmLevel():null;
    const M=k==='sab'||k==='masks'?(BM.marks[k]||[]):(lv?lv.parts.map(q=>({nm:lv.nm})):[]), names=new Set(M.map(m=>m.nm));
    const want=k==='sab'?BM.sabs.length:k==='masks'?names.size:lv?1:0;
    const has=k==='sab'?BM.r.sabs.filter(o=>o.w>=5&&o.parts).length:k==='masks'?0:(BM.r[k==='cx'?'cxs':k==='hy'?'hys':'sups']||[]).length;
    n[k]+=names.size;
    if(names.size!==want||(has&&!names.size))out.push(p.nm+' '+k+': holds '+has+', laid '+want+', drew '+names.size);
    if(!M.length)return;
    const a=__px(), was=window[FN[k]]; window[FN[k]]=function(){}; bmDraw(.016); window[FN[k]]=was; const b=__px();
    let lit=0; for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>12)lit++;
    if(lit<100)out.push(p.nm+' '+k+' paints '+lit+' pixels');});
   __set(['sab']);
   BM.sabs.forEach(function(s){[0,1].forEach(function(v){const c=bmCable(s,v,BM.t);if(!c)return;n.cable++;
    const off=c.pts.filter(q=>{const at=bmAt(q.p,v);return !c.samp.some(m=>Math.hypot(m[0]-bmVX(v)-at[0],m[1]-at[1])<1);});
    if(c.pts.length<2||off.length)out.push(p.nm+' '+s.nm+': the cable misses '+off.length+' of its '+c.pts.length+' places');});});});
  loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);
  return {bad:out,n};});
 await t('BC11: every example person, every body layer draws what it holds',async()=>(
  {ok:['sab','cx','hy','sup','masks'].every(k=>layers.n[k]>0)&&!layers.bad.filter(x=>!/cable/.test(x)).length,got:[layers.n,layers.bad.slice(0,6)]}));
 await t('BC12: a saboteur is a wire from place to place',async()=>(
  {ok:layers.n.cable>0&&!layers.bad.filter(x=>/cable/.test(x)).length,got:layers.bad.filter(x=>/cable/.test(x)).slice(0,6)}));
 await t('BC13: the faint wires between places draw at rest, with Flow on and Nerve paths off',async()=>{
  const q=await pg.evaluate(()=>{__set(['addr','flow']); const wired=BM.marks.npath.length, a=__px(), was=window.bmDrawNervePaths;
   window.bmDrawNervePaths=function(){}; bmDraw(.016); window.bmDrawNervePaths=was; const b=__px();
   let lit=0; for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>12)lit++;
   return {wired,paths:BMG.npath.length,lit};});
  return {ok:q.paths>20&&q.wired>=q.paths&&q.lit>500,got:q};});
 /* BC14, 2 January. CHANGED, owner: "We have to have another way to show the super complexes and hyper complexes. Other
    than to make the center column disappear. I need a clean, elegant solution." The marks, names and wires are gone:
    the column shows the pattern, one line a part */
 const rope=()=>pg.evaluate(()=>{
  loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);rdClose();
  const out={};
  for(const [k,f] of [['cx','cxs'],['hy','hys'],['sup','sups']]){
   __set(['addr','flow']); ['cx','hy','sup'].forEach(j=>BM.ov.on[j]=0); bmOvToggle(k); bmDraw(.016); BM.lvT0=-9999; bmDraw(.016); bmLevelRows(); bmPartKeys();
   const L=bmLevel(), top=BM.r[f].slice().sort((a,b)=>b.w-a.w)[0];
   out[k]={nm:L.nm,top:top.nm,lines:(L.xs||[]).length,parts:(top.parts||[]).length,
    me:document.querySelectorAll('#bmseatp .bm-sp.me').length,centres:L.seats.length,
    names:document.querySelectorAll('#bmhubp button').length,wires:BM.marks.npath.length,flow:BM.marks.flow.length,flowKept:!!BM.ov.on.flow};}
  bmOvToggle('cx'); out.one=['cx','hy','sup'].filter(j=>BM.ov.on[j]); bmOvToggle('cx'); bmDraw(.016);
  out.back={q:!!BM.q,flow:BM.marks.flow.length,wires:BM.marks.npath.length};
  return out;});
 let ro;
 await t('BC14: a level on shows its heaviest in the column, a line a part, its centres lit',async()=>{
  ro=await rope(); const L=['cx','hy','sup'].map(k=>ro[k]);
  return {ok:L.every(x=>x.nm===x.top&&x.lines===x.parts&&x.parts>=1&&x.me===x.centres&&x.centres>0)&&ro.one.join()==='cx',got:ro};});
 const press=()=>pg.evaluate(()=>{
  loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);rdClose();const bad={};
  for(const k of ['sab','cx','hy','sup']){__set(['addr','flow']);bmOvToggle(k);bmDraw(.016);bad[k]=[];
   BMG.places.forEach(p=>[0,1].forEach(v=>{if(!bmSolidOn(p,v))return;const at=bmAt(p,v),s=bmW2S(at[0]+bmVX(v),at[1]),h=bmPick(s[0],s[1]);
    if(!h.place)bad[k].push(p.ids.join('/'));}));
   bmOvToggle(k);}
  bmOvToggle('cx');bmOvToggle('sab');const on=['sab','cx','hy','sup'].filter(j=>BM.ov.on[j]);bmOvToggle('sab');
  __set(['addr','flow']);bmOvToggle('sab');bmDraw(.016);const flow=BM.marks.flow.length;bmOvToggle('sab');
  return {bad,on,flow};});
 let pr;
 await t('BC18: with any level on, a press on every point lands on the point',async()=>{
  pr=await press();return {ok:Object.values(pr.bad).every(a=>!a.length),got:pr.bad};});
 await t('BC19: one level at a time, and the saboteurs on a figure with the flow put down',async()=>(
  /* CHANGED 2 January, owner: a switch that is on is drawn, so Flow stays under the saboteurs, stepped back (tests/bodyoverlays.js BO4) */
  {ok:pr.on.join()==='sab'&&pr.flow>0,got:pr}));
 await t('BC20: each line says its part and centres on focus and on a press, and arrows move between them',async()=>{
  /* CHANGED 2 January, owner: the marks gave way to lines in the column */
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);rdClose();__set(['addr','flow']);bmOvToggle('cx');BM.dirty=true;});
  await pg.waitForTimeout(700);
  const f=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#bmhubp button')];b[0].focus();
   return {n:b.length,parts:bmLevel().parts.map(q=>q.nm),said:b.map(x=>x.getAttribute('aria-label')),
    size:b.map(x=>[x.getBoundingClientRect().width,x.getBoundingClientRect().height]),insight:document.getElementById('insight').innerText};});
  await pg.keyboard.press('ArrowRight');await pg.waitForTimeout(200);
  const two=await pg.evaluate(()=>({on:document.activeElement.getAttribute('data-part'),insight:document.getElementById('insight').innerText}));
  await pg.keyboard.press('Enter');await pg.waitForTimeout(200);
  const held=await pg.evaluate(()=>{const e=document.activeElement.getAttribute('aria-pressed');BM.partSel=null;rdClose();bmOvToggle('cx');return e;});
  return {ok:f.n===f.parts.length&&f.said.every((s,i)=>s.indexOf(f.parts[i]+': ')===0)&&f.size.every(s=>s[0]>=14&&s[1]>=44)
    &&f.insight.indexOf(f.parts[0]+'.')>=0&&two.on==='1'&&two.insight.indexOf(f.parts[1]+'.')>=0&&held==='true',got:{f:{n:f.n,said:f.said,size:f.size},two:two.on,held}};});
 await t('BC21: while the Field paints, a seat is the colour it is on the Body',async()=>{
  const q=await pg.evaluate(async()=>{const w=window.drawWheel;let bad=null;
   window.drawWheel=function(){bad=BANDS.filter(b=>bc(b).join()!==bmSeatC(b).join());return w.apply(this,arguments);};
   setTab(TAB.FIELD);render();await new Promise(r=>setTimeout(r,600));window.drawWheel=w;setTab(TAB.ENERGY);return bad;});
  return {ok:!!q&&!q.length,got:q};});
 await t('BC22: opening the page does not sample the nerve paths',async()=>{
  const n=await open(1600,1000);const q=await n.pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);return {routed:!!BMG.routed};});
  await n.ctx.close();return {ok:!q.routed,got:q};});
 await t('BC17: each line stands between the name and the number of every seat and touches neither, 2 January',async()=>{
  const q=await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);rdClose();const bad=[];let n=0;
   for(const k of ['cx','hy','sup']){__set(['addr','flow']);bmOvToggle(k);bmDraw(.016);BM.lvT0=-9999;bmDraw(.016);bmLevelRows();bmSeatPos();
    const c=BM.cv.getBoundingClientRect();
    (bmLevel().parts).forEach(function(_,i){const x=c.left+bmLevelX(i,bmLevel().parts.length);
     [...document.querySelectorAll('#bmseatp [data-bmseatp]')].forEach(e=>{const a=e.querySelector('.bm-spn').getBoundingClientRect(),z=e.querySelector('.bm-spf').getBoundingClientRect();n++;
      if(!(x-4>=a.right&&x+4<=z.left))bad.push([k,i,e.getAttribute('data-bmseatp'),Math.round(a.right),Math.round(x),Math.round(z.left)].join());});});
    bmOvToggle(k);}
   return {n,bad:bad.slice(0,5)};});
  return {ok:q.n>0&&!q.bad.length,got:q};});
 await t('BC21: a small laptop draws one figure and the same lines in its column, name, line, number, 2 January',async()=>{
  const n=await open(1280,800,1);
  const q=await n.pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Gordon'));setTab(TAB.ENERGY);rdClose();const bad=[];let m=0;
   __set(['addr','flow']);bmOvToggle('sup');bmDraw(.016);BM.lvT0=-9999;bmDraw(.016);bmLevelRows();bmSeatPos();bmPartKeys();
   const c=BM.cv.getBoundingClientRect(),P=bmLevel().parts;
   P.forEach(function(_,i){const x=c.left+bmLevelX(i,P.length);[...document.querySelectorAll('#bmseatp [data-bmseatp]')].forEach(e=>{
    const a=e.querySelector('.bm-spn').getBoundingClientRect(),z=e.querySelector('.bm-spf').getBoundingClientRect();m++;
    if(!(a.width>0&&x-4>=a.right&&x+4<=z.left))bad.push([i,e.getAttribute('data-bmseatp'),Math.round(a.right),Math.round(x),Math.round(z.left)].join());});});
   return {m,two:bmTwin(),lines:document.querySelectorAll('#bmhubp button').length,parts:P.length,bad:bad.slice(0,4)};});
  await n.ctx.close();return {ok:!q.two&&q.m>0&&q.lines===q.parts&&!q.bad.length,got:q};});
 /* CHANGED 2 January, owner: "hypercomplexes turns off channels and it turns off the glow of nodes". Under a level the
    body layers stay, all stepped back by one veil (tests/bodyoverlays.js BO4) */
 await t('BC15: under a level the flow and the wires between places are still drawn',async()=>(
  {ok:['cx','hy','sup'].every(k=>ro[k].flow>0&&ro[k].wires>20&&ro[k].flowKept),got:ro}));
 await t('BC16: putting the level down brings everything back',async()=>(
  {ok:!ro.back.q&&ro.back.flow>0&&ro.back.wires>20,got:ro.back}));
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
