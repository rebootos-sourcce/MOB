#!/usr/bin/env node
/* THE SEVEN SEATS AND THE FIGURE, owner approval 22 December on the glow mock: "All right, the open close. This is
   good. Let's run with it." node tests/bodyglow.js
   ATUNED_FILE=other.html  runs against another build, for checking the checker.

   BG1 one figure, its drawn middle on the well's middle within 1 px, at 1600 and 390
   BG2 seven seats, 44 by 44 to press, each holding its own ring, each with a meaning on hover and tap
   BG3 the state comes from the engine: each seat says the step of its own flSeats pass
   BG4 the glow alone reads the five states: less light at every step down, blocked has none and a second ring
   BG5 a mark only where a seat is impaired
   BG6 only an open seat breathes, and nothing moves under reduced motion
   BG7 the body is 85 percent black, and the dashed limb rings are gone
   BG8 Front | Back heads the left rail and turns the figure and the list together
   BG9 the overlays: Nodes and Flow on at open, no Charge key, Nadis and Meridians off, no eye under the figure

   The five states are set by hand HERE, in the gate, to draw each look. The product never sets one. */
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
  await pg.goto(FILE); await pg.waitForTimeout(1500); await pg.keyboard.press('Escape');
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Ana'));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(1800); await pg.mouse.move(2,2);
  return {ctx,pg,errs};};
 /* the brightness the canvas holds at a world point, over a 5 by 5 patch */
 const PROBE=`window.__lum=function(x,y){var s=bmW2S(x,y),g=BM.ctx,d=g.getImageData(Math.round(s[0]*BM.dpr)-1,Math.round(s[1]*BM.dpr)-1,3,3).data,t=0,r=0;
   for(var i=0;i<d.length;i+=4){t+=(d[i]+d[i+1]+d[i+2])/3*d[i+3]/255;r=Math.max(r,d[i]*d[i+3]/255);}return {l:t/9,r:r};};
  window.__real=window.flSeats;
  window.__hand=function(v){window.flSeats=v==null?window.__real:function(){return window.__real().map(function(s){if(s.p.k==='heart')s.pass=v;return s;});};
   BM.dirty=true;BM.seatHtml=null;render();};`;
 for(const [W,H] of [[1600,1000],[390,844]]){
  const tag=W+': ';
  const {ctx,pg,errs}=await open(W,H,'reduce');
  const c=await pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect();
   const paths=[...document.querySelectorAll('#bmsv .pm-vec path')], v=paths[0].getBoundingClientRect();
   const d=paths[0].getAttribute('d');
   return {n:paths.length, moves:(d.match(/M/gi)||[]).length, dx:(v.x+v.width/2)-(w.x+w.width/2), dy:(v.y+v.height/2)-(w.y+w.height/2), h:v.height/w.height};}).catch(e=>({err:e.message}));
  ok(c.n===1&&Math.abs(c.dx)<=1&&Math.abs(c.dy)<=1&&c.h>.75,'BG1: '+tag+'one figure, dead centre, '+JSON.stringify(c));
  const s=await pg.evaluate(()=>{const F=flSeats(), y0=document.querySelector('#bmsv').getBoundingClientRect();
   return [...document.querySelectorAll('#bmseatp [data-bmseatp]')].map(e=>{const k=e.getAttribute('data-bmseatp'),b=e.querySelector('.bm-spb'),
     r=(b||e).getBoundingClientRect(),st=F.find(x=>x.p.k===k),y=y0.y+bmW2S(50,PMYP[k],0)[1];
    return {k,w:r.width,h:r.height,holds:y>r.top&&y<r.bottom,want:bmFlowStep(st.pass),
     t:(b&&b.getAttribute('data-tip-t'))||'',tip:(b&&b.getAttribute('data-tip'))||'',name:PMBANDS.find(x=>x.k===k).nm};});});
  ok(s.length===7&&s.every(k=>Math.round(k.w)>=44&&Math.round(k.h)>=44&&k.holds),'BG2: '+tag+'seven 44 px seats, each over its ring, '+JSON.stringify(s.map(k=>[k.k,k.w,k.h,k.holds])));
  ok(s.length===7&&s.every(k=>k.tip.length>20&&k.t),'BG2: '+tag+'each seat has a meaning on hover and tap');
  ok(s.length===7&&s.every(k=>k.t===k.name+', '+k.want),'BG3: '+tag+'each seat says the step of its own pass, '+JSON.stringify(s.map(k=>[k.t,k.want])));
  await pg.evaluate(PROBE);
  /* the addresses come off so the light measured is the seat's own */
  await pg.evaluate(()=>{BM.ov.on.addr=0;BM.dirty=true;});
  const L=[], near=[], mark=[];
  for(const v of [.9,.7,.5,.3,.1]){
   await pg.evaluate(v=>window.__hand(v),v); await pg.waitForTimeout(400);
   const m=await pg.evaluate(()=>{const px=1/BM.pan[0].cam.z,y=PMYP.heart,x=50;
    const R=BM.phone?7:8.2;
    return {l:__lum(x-3.6,y).l, shut:__lum(x-(1.82+(BM.phone?.85:1)*5.4*px),y).l, near:__lum(x-2.25,y).l,
     mark:__lum(x-R*px,y+1.82+R*.56*px).r};});
   L.push(Math.round(m.l));near.push([Math.round(m.near),Math.round(m.shut)]);mark.push(Math.round(m.mark));}
  ok(L[0]>L[1]+4&&L[1]>L[2]+4&&L[2]>L[3]+2&&L[4]<=L[3]+1,'BG4: '+tag+'less light at every step from open to blocked, '+L.join(' > '));
  ok(near[3][0]>near[4][0]+4,'BG4: '+tag+'blocked has no glow where heavy still has one, '+near[4][0]+' against '+near[3][0]);
  ok(near[4][1]>near[3][1]+8,'BG4: '+tag+'blocked is a second ring shut inside, '+near[4][1]+' against heavy '+near[3][1]);
  ok(mark[0]<150&&mark.slice(1).every(v=>v>150),'BG5: '+tag+'a mark at the foot of an impaired seat and none on an open one, '+mark.join(','));
  await pg.evaluate(()=>{BM.ov.on.addr=1;window.__hand(null);});
  const man=await pg.evaluate(()=>{const s=bmW2S(44.5,70),d=BM.sctx.getImageData(Math.round(s[0]*BM.dpr),Math.round(s[1]*BM.dpr),1,1).data;
   return {a:d[3],limb:typeof bmLimb};});
  ok(Math.abs(man.a-217)<=4,'BG7: '+tag+'the body is 85 percent black, alpha '+man.a);
  ok(man.limb==='undefined','BG7: '+tag+'the dashed limb rings are gone, '+man.limb);
  const rail=await pg.evaluate(async()=>{const w=()=>new Promise(q=>setTimeout(q,500));
   const vis=e=>!!e&&e.getClientRects().length>0;
   const btn=()=>[...document.querySelectorAll('[data-bmface]')].filter(vis);
   const view=()=>[...document.querySelectorAll('#bmregs .bm-pv')].map(e=>e.getAttribute('data-bmview')).join();
   const o={n:btn().length,words:btn().map(e=>e.textContent).join(),h:btn().map(e=>Math.round(e.getBoundingClientRect().height)),f0:BM.face,v0:view()};
   const b=btn().find(e=>e.getAttribute('data-bmface')==='back'); if(b)b.click(); await w();
   const v=document.querySelector('#bmsv .pm-vec path').getBoundingClientRect(),wl=document.querySelector('#emap .pm-well').getBoundingClientRect();
   o.f1=BM.face;o.v1=view();o.dx=(v.x+v.width/2)-(wl.x+wl.width/2);
   const f=btn().find(e=>e.getAttribute('data-bmface')==='front'); if(f)f.click(); await w(); o.f2=BM.face; return o;});
  ok(rail.n===2&&rail.words==='Front,Back'&&rail.h.every(h=>h>=44),'BG8: '+tag+'one Front | Back switch, 44 high, '+JSON.stringify(rail));
  ok(rail.f0==='front'&&rail.v0==='front'&&rail.f1==='back'&&rail.v1==='back'&&Math.abs(rail.dx)<=1&&rail.f2==='front','BG8: '+tag+'it turns the figure and the list together, '+JSON.stringify(rail));
  const ov=await pg.evaluate(()=>{const k=[...document.querySelectorAll('#bmov [data-bmov]')];
   return {keys:k.map(e=>e.getAttribute('data-bmov')).join(),on:k.filter(e=>e.getAttribute('aria-pressed')==='true').map(e=>e.getAttribute('data-bmov')).join(),
    bare:k.filter(e=>!e.getAttribute('data-tip')&&!e.getAttribute('data-tip-t')).length,eye:!!document.querySelector('#bmeye'),heat:BM.ov.on.heat,
    top:[...document.querySelectorAll('.bm-top')].some(e=>e.getClientRects().length>0)};});
  ok(ov.keys==='addr,flow,nadi,mer,sab,cx,hy,sup,masks,pain'&&ov.on==='addr,flow'&&(W<700||ov.bare===0),'BG9: '+tag+'the overlays, '+JSON.stringify(ov));
  ok(!ov.eye&&!ov.top&&!ov.heat,'BG9: '+tag+'nothing stands under the figure and no heat lies over the glow, '+JSON.stringify(ov));
  ok(errs.length===0,tag+'no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 /* motion */
 for(const motion of ['no-preference','reduce']){
  const {ctx,pg}=await open(1600,1000,motion);
  await pg.evaluate(PROBE); await pg.evaluate(()=>{BM.ov.on.addr=0;});
  const range=async v=>{await pg.evaluate(v=>window.__hand(v),v);await pg.waitForTimeout(300);
   const a=[];for(let i=0;i<12;i++){a.push(await pg.evaluate(()=>__lum(46,PMYP.heart).l));await pg.waitForTimeout(420);}
   return Math.max(...a)-Math.min(...a);};
  const op=await range(.95), mo=await range(.5);
  if(motion==='reduce')ok(op<.5&&mo<.5,'BG6: under reduced motion nothing breathes, open '+op.toFixed(2)+', moderate '+mo.toFixed(2));
  else ok(op>1.5&&mo<.5,'BG6: only the open seat breathes, open '+op.toFixed(2)+', moderate '+mo.toFixed(2));
  await ctx.close();}
 await browser.close();
 console.log('===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
