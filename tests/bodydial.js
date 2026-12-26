#!/usr/bin/env node
/* THE PRESS DIAL, owner approval on the prototype: "That fan out. Excellent." node tests/bodydial.js
   ATUNED_FILE=other.html  runs against another build, for checking the checker.

   BD1 every part opens, holding every address that stands in it
   BD2 the two wings are exact mirrors, within half a pixel; the one left over is on the midline below
   BD3 no two targets closer than 24 px
   BD4 nothing outside the stage or on the seat pills
   BD5 a real mouse press on Head, Chest and Palm opens the dial; a press on a point opens that address;
       a second press closes it; Escape, empty space and another part do as said
   BD6 the rail's part button, the chakra press and the overlay switches still work
   BD7 the springs move, and a still body moves nothing
   BD8 all 22 limb rows carry a plain label and no Sanskrit name reaches a tip or the dial's pill
   BD9 address 37, stated symmetric in figure.js, draws as a mirrored pair
   BD10 no page errors */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const open=async(W,H,motion)=>{
  const ctx=await browser.newContext({viewport:{width:W,height:H},isMobile:W<700,hasTouch:W<700,reducedMotion:motion});
  await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  pg.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  await pg.goto(FILE); await pg.waitForTimeout(1500); await pg.keyboard.press('Escape');
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(1800); await pg.mouse.move(2,2);
  return {ctx,pg,errs};};
 const check=async(name,fn)=>{try{const r=await fn();ok(r.ok,name+' '+JSON.stringify(r.got).slice(0,300));}
  catch(e){ok(false,name+' '+String(e.message).split('\n')[0].slice(0,160));}};
 /* every part's dial on the page, measured */
 const measure=pg=>pg.evaluate(()=>{
  const w=document.querySelector('#emap .pm-well').getBoundingClientRect();
  const pills=bmTwin()?[...document.querySelectorAll('#bmseatp .bm-spb')].map(b=>{const r=b.getBoundingClientRect();
    return [r.left-w.left,r.top-w.top,r.right-w.left,r.bottom-w.top];}):[];
  const keys=[...new Set(BMG.reg.map(r=>r.grp))].filter(k=>!bmOne()||(k.indexOf('back:')===0)===(BM.face==='back'));
  const o={parts:keys.length,pills:pills.length,shut:[],missing:[],mirror:[],close:[],off:[],onPill:[]};
  keys.forEach(k=>{
   bmDialOpen(k); if(BodyDial.open!==k){o.shut.push(k);return;}
   const D=BodyDial.live[k], I=D.items;
   const ids=bmRegIds(BMG.reg.filter(r=>r.grp===k));
   ids.forEach(id=>{if(!I.some(i=>i.id===id))o.missing.push(k+' '+id);});
   I.forEach((a,n)=>{
    if(a.wing===2){if(Math.abs(a.x-D.cx)>.5||a.y<=D.cy)o.mirror.push(k+' left over '+a.name);}
    else if(!I.some(b=>b!==a&&b.wing===1-a.wing&&Math.abs((b.x-D.cx)+(a.x-D.cx))<=.5&&Math.abs(b.y-a.y)<=.5))o.mirror.push(k+' '+a.name);
    I.slice(n+1).forEach(b=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<24)o.close.push(k+' '+d.toFixed(1));});
    if(a.x-12<0||a.x+12>BM.W||a.y-12<0||a.y+12>BM.H)o.off.push(k+' '+a.name+' '+a.x.toFixed()+','+a.y.toFixed());
    if(pills.some(r=>a.x+12>r[0]&&a.x-12<r[2]&&a.y+12>r[1]&&a.y-12<r[3]))o.onPill.push(k+' '+a.name);});
   bmDialClose();});
  return o;});
 /* a page point inside a part that no dial point stands on */
 const spot=(pg,key,avoid)=>pg.evaluate(([key,avoid])=>{
  BM.sv.scrollIntoView({block:'center'});
  const s=BM.sv.getBoundingClientRect(), regs=BMG.reg.filter(r=>r.grp===key);
  for(const r of regs){const b=r.box, v=r.v, mid=bmW2S((b[0]+b[2])/2+bmVX(v),(b[1]+b[3])/2);
   let best=null,bd=1e9;
   for(let fx=.1;fx<1;fx+=.08)for(let fy=.1;fy<1;fy+=.08){
    const q=bmW2S(b[0]+(b[2]-b[0])*fx+bmVX(v),b[1]+(b[3]-b[1])*fy), pk=bmPick(q[0],q[1]);
    if(!pk.reg||pk.reg.grp!==key||pk.hub||pk.sab)continue;
    /* a seat button standing on the part takes its own press */
    const el=document.elementFromPoint(s.left+q[0],s.top+q[1]); if(!el||!BM.sv.contains(el))continue;
    if(avoid&&bmDialHit(q[0],q[1]))continue;
    const d=Math.hypot(q[0]-mid[0],q[1]-mid[1]); if(d<bd){bd=d;best=q;}}
   if(best)return [s.left+best[0],s.top+best[1]];}
  return null;},[key,!!avoid]);
 const state=pg=>pg.evaluate(()=>({open:BodyDial.open,pick:bmPickKey(),
  k:BodyDial.open?Math.min(1,...BodyDial.live[BodyDial.open].items.map(i=>i.k)):null,
  ink:(()=>{const c=document.getElementById('bmdial');if(!c)return 0;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    let n=0;for(let i=3;i<d.length;i+=4000)if(d[i]>0)n++;return n;})()}));
 const click=async(pg,pt,ms)=>{await pg.mouse.click(pt[0],pt[1]);await pg.waitForTimeout(ms||250);};
 const point=(pg,kind)=>pg.evaluate(kind=>{BM.sv.scrollIntoView({block:'center'});const s=BM.sv.getBoundingClientRect(), D=BodyDial.live[BodyDial.open];
  const i=D.items.find(x=>x.kind===kind); return i?{x:s.left+i.x,y:s.top+i.y,name:i.name,id:i.id}:null;},kind);

 for(const [W,H] of [[1920,1000],[1366,768],[390,844],[360,780]]){
  const tag=W+'x'+H+': ';
  const {ctx,pg,errs}=await open(W,H,'reduce');
  let m=null;
  try{m=await measure(pg);}catch(e){ok(false,'BD1 '+tag+String(e.message).split('\n')[0]);}
  if(m){
   ok(m.parts>=14&&!m.shut.length&&!m.missing.length,'BD1: '+tag+'every part opens with its addresses '+JSON.stringify([m.parts,m.shut,m.missing.slice(0,5)]));
   ok(!m.mirror.length,'BD2: '+tag+'wings mirror '+JSON.stringify(m.mirror.slice(0,5)));
   ok(!m.close.length,'BD3: '+tag+'no two targets under 24 px '+JSON.stringify(m.close.slice(0,5)));
   ok(!m.off.length&&!m.onPill.length&&(W<700||m.pills===7),'BD4: '+tag+'on the stage and off the pills '+JSON.stringify([m.pills,m.off.slice(0,4),m.onPill.slice(0,4)]));}
  for(const part of ['Head','Chest','Palm']){
   const key='front:'+part;
   await check('BD5: '+tag+'a press on '+part+' opens its dial and its answer, a second press closes it',async()=>{
    await click(pg,await spot(pg,key),400); const a=await state(pg);
    await click(pg,await spot(pg,key,true),400); const b=await state(pg);
    return {ok:a.open===key&&a.ink>0&&String(a.pick).indexOf(key)===0&&b.open===null&&b.ink===0,got:{a,b}};});}
  await check('BD5: '+tag+'a press on a dial point opens that address',async()=>{
   await click(pg,await spot(pg,'front:Chest'),400);
   const i=await point(pg,'dot'); await click(pg,[i.x,i.y],500);
   const t=await pg.evaluate(()=>(document.getElementById('rdrill')||{}).textContent||''), s=await state(pg);
   return {ok:s.open==='front:Chest'&&t.indexOf(i.name)>=0&&t.indexOf('Standing here')<0,got:[i.name,s.open,t.slice(0,80)]};});
  await check('BD5: '+tag+'another part moves to it, Escape closes, empty space closes',async()=>{
   await click(pg,await spot(pg,'front:Hip',true),400); const a=await state(pg);
   await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); const b=await state(pg);
   await click(pg,await spot(pg,'front:Head'),400);
   const e=await pg.evaluate(()=>{const s=BM.sv.getBoundingClientRect();return [s.left+8,s.bottom-8];});
   await click(pg,e,400); const c=await state(pg);
   return {ok:a.open==='front:Hip'&&b.open===null&&c.open===null&&c.ink===0,got:{a,b,c}};});
  if(W>1180){
   await check('BD6: '+tag+'the rail part button opens and closes the dial',async()=>{
    const q='#bmregs button[data-bmpart="chest"][data-bmpv="front"]';
    await pg.click(q); await pg.waitForTimeout(600); const a=await state(pg);
    await pg.click(q); await pg.waitForTimeout(600); const b=await state(pg);
    return {ok:a.open==='front:Chest'&&b.open===null,got:{a,b}};});
   await check('BD6: '+tag+'a chakra press closes the dial and opens the seat; an overlay switch still turns',async()=>{
    await click(pg,await spot(pg,'front:Abdomen'),400);
    await pg.click('#bmseatp [data-bmseatp="heart"] .bm-spb'); await pg.waitForTimeout(600);
    const a=await pg.evaluate(()=>[PMPICK,BodyDial.open]);
    await click(pg,await spot(pg,'front:Abdomen'),400);
    const before=await pg.evaluate(()=>!!BM.ov.on.sab);
    await pg.click('[data-bmov="sab"]'); await pg.waitForTimeout(600);
    const b=await pg.evaluate(()=>[!!BM.ov.on.sab,BodyDial.open]);
    await pg.click('[data-bmov="sab"]'); await pg.waitForTimeout(300);
    return {ok:a[0]==='heart'&&a[1]===null&&b[0]!==before&&b[1]==='front:Abdomen',got:{a,before,b}};});}
  await check('BD7: '+tag+'a still body opens at once',async()=>{
   await pg.evaluate(()=>bmDialClose()); await pg.waitForTimeout(200);
   const k=await pg.evaluate(()=>new Promise(res=>{bmDialOpen('front:Head');
    requestAnimationFrame(()=>requestAnimationFrame(()=>res(BodyDial.live['front:Head'].items.map(i=>i.k))));}));
   await pg.evaluate(()=>bmDialClose());
   return {ok:k.length>0&&k.every(x=>x===1),got:k.slice(0,6)};});
  await check('BD8: '+tag+'plain names on every limb tip and pill',async()=>{
   const r=await pg.evaluate(()=>{
    const bad=new RegExp('\\b('+[...new Set(LIMBPTS.map(q=>q.nm))].join('|')+')\\b'), said=[];
    const rows=LIMBPTS.filter(q=>typeof q.lab==='string'&&q.lab.length).length;
    limbPoints().forEach(q=>{const t=bmLimbTip(q);said.push(t.t,t.b);});
    const keys=[...new Set(BMG.reg.map(r=>r.grp))].filter(k=>!bmOne()||(k.indexOf('back:')===0)===(BM.face==='back'));
    let pills=0;
    keys.forEach(k=>{bmDialOpen(k);BodyDial.live[k].items.filter(i=>i.kind==='dia').forEach(i=>{
      BodyDial.hover=i.uid;i.g=1;BodyDial.dirty=true;bmDialDraw();if(BodyDial.pill){said.push(BodyDial.pill.text);pills++;}});bmDialClose();});
    return {rows,n:LIMBPTS.length,pills,hit:said.filter(s=>bad.test(s)).slice(0,4),
     groin:limbPoints().some(q=>q.nm==='Vitapa'&&bmLimbTip(q).t==='Groin')};});
   return {ok:r.rows===22&&r.n===22&&r.pills>20&&!r.hit.length&&r.groin,got:r};});
  /* BD9, 26 December, owner ruling: "Take another pass at refining the nodes. There's a couple spots look like that are off." It held
     address 37 alone; it holds every point now, on both figures */
  if(W===1920||W<700)await check('BD9: '+tag+'every pair mirrors, the middle line is straight, no two circles below the collar touch, none far from its place',async()=>{
   const q=await pg.evaluate(()=>{const z=BM.pan[0].z0, uneven=[], off=[], touch=[], far=[]; let pairs=0, head=99;
    [0,1].forEach(v=>{const L=BMG.places.filter(p=>bmSolidOn(p,v)).map(p=>{const a=bmAt(p,v);return {p,id:p.ids.join('/'),x:(a[0]-50)*z,y:a[1]*z,r:bmNodeR(p),far:Math.hypot(a[0]-(v?100-p.x:p.x),a[1]-p.y)*z};});
     L.forEach((a,i)=>{const t=L.filter(b=>b!==a&&b.p.ids===a.p.ids)[0];
      if(t){pairs++; if(Math.abs(a.x+t.x)>.3||Math.abs(a.y-t.y)>.3)uneven.push(a.id);} else if(Math.abs(a.x)<2&&Math.abs(a.x)>.3)off.push(a.id);
      if(a.far>8.1)far.push(a.id);
      L.slice(i+1).forEach(b=>{if(a.p.sm&&b.p.sm)head=Math.min(head,Math.hypot(a.x-b.x,a.y-b.y)); if(!(a.p.sm&&b.p.sm)&&Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r)touch.push(a.id+' on '+b.id);});});});
    return {pairs,uneven,off,touch,far,head:+head.toFixed(2)};});
   return {ok:q.pairs>=60&&!q.uneven.length&&!q.off.length&&!q.touch.length&&!q.far.length&&q.head>=4,got:q};});
  /* BD11, 26 December: on a phone the seven left the figure for the margin column, and step out while a dial is open */
  if(W<700)await check('BD11: '+tag+'the seats stand beside the figure, off the points, and step out for the dial',async()=>{
   const read=()=>pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect(), v=0, k=document.querySelector('#bmseatp');
    const B=[...k.querySelectorAll('.bm-spb')].map(b=>{const r=b.getBoundingClientRect();return [r.left-w.left,r.top-w.top,r.width,r.height];});
    const under=BMG.places.filter(p=>bmSolidOn(p,v)).filter(p=>{const a=bmAt(p,v),s=bmW2S(a[0],a[1]);
      return B.some(c=>s[0]>c[0]&&s[0]<c[0]+c[2]&&s[1]>c[1]&&s[1]<c[1]+c[3]);}).length;
    const C=BM.cv.getContext('2d'), ink=B.filter(c=>C.getImageData(Math.round((c[0]+22)*BM.dpr),Math.round((c[1]+9)*BM.dpr),1,1).data[3]>200).length;
    return {n:B.length,small:B.filter(c=>c[2]<44||c[3]<44).length,under,ink,shown:getComputedStyle(k).visibility};});
   const a=await read();
   await pg.evaluate(()=>bmDialOpen('front:Chest')); await pg.waitForTimeout(400); const b=await read();
   await pg.evaluate(()=>bmDialClose()); await pg.waitForTimeout(400); const c=await read();
   return {ok:a.n===7&&!a.small&&!a.under&&a.ink===7&&b.shown==='hidden'&&b.ink===0&&c.shown==='visible'&&c.ink===7,got:{a,b,c}};});
  ok(!errs.length,'BD10: '+tag+'no page errors '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 await check('BD7: the springs move: still on the way at 60 ms, there at 200, settled by 600',async()=>{
  const {ctx,pg}=await open(1920,1000,'no-preference');
  const t=await pg.evaluate(()=>new Promise(res=>{const out=[],t0=performance.now();bmDialOpen('front:Head');
   const f=()=>{const n=performance.now()-t0,I=BodyDial.live['front:Head'].items;
    out.push([n,Math.min(...I.map(i=>i.k)),Math.max(...I.map(i=>i.k))]);n<700?requestAnimationFrame(f):res(out);};requestAnimationFrame(f);}));
  await ctx.close();
  const early=t.find(x=>x[0]<=60), last=t[t.length-1], over=Math.max(...t.map(x=>x[2]));
  return {ok:!!early&&early[1]<.9&&over>1.01&&over<1.1&&Math.abs(last[1]-1)<.002,got:[early,over,last]};});
 await browser.close();
 console.log(P+' passed, '+F+' failed'); process.exit(F?1:0);
})();
