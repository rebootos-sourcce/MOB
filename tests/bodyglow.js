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
   BG9 the overlays: Nodes and Flow on at open, no Charge key, Channels and Meridians off, no eye under the figure
   CHANGED 22 December, owner ruling:
   BG10 no control closes a left column, a stored 'shut' leaves none stuck, and a page that starts shut has one opener
   BG11 the pain map is gone: no Pain row, nothing paints
   BG12 the row reads Channels, never Nadis, and both strands are drawn at full colour over the glow
   BG13 every node on the near side reads over its surroundings: the ring is far brighter and more saturated than round it
   BG14 no node's circle touches a seat's or another node's, front and back, and each takes its own press
   BG15 the glow is the lowest layer: it is drawn before every line and every circle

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
  /* CHANGED 22 December, owner ruling: the Pain row is gone */
  ok(ov.keys==='addr,flow,nadi,mer,sab,cx,hy,sup,masks'&&ov.on==='addr,flow'&&(W<700||ov.bare===0),'BG9: '+tag+'the overlays, '+JSON.stringify(ov));
  ok(!ov.eye&&!ov.top&&!ov.heat,'BG9: '+tag+'nothing stands under the figure and no heat lies over the glow, '+JSON.stringify(ov));
  const gone=await pg.evaluate(()=>({fold:!!document.getElementById('lfold'),
    close:[...document.querySelectorAll('[aria-label],[data-tip]')].filter(e=>/close the left column/i.test((e.getAttribute('aria-label')||'')+(e.getAttribute('data-tip')||''))).length,
    opener:!!document.getElementById('lopen')&&document.getElementById('lopen').getClientRects().length>0,
    pain:!!document.querySelector('#bmov [data-bmov="pain"]'),brush:!!document.querySelector('#bmbrush,#bmmkb'),mode:'mode' in BM,paint:typeof bmPaintAt,
    nm:(document.querySelector('#bmov [data-bmov="nadi"] .fb-nm')||{}).textContent,
    nadi:/nadi/i.test(document.querySelector('#bmlrail').textContent)}));
  ok(!gone.fold&&!gone.close&&!gone.opener,'BG10: '+tag+'the Body has no control that closes or opens its column, '+JSON.stringify(gone));
  ok(!gone.pain&&!gone.brush&&!gone.mode&&gone.paint==='undefined','BG11: '+tag+'no Pain row and nothing paints, '+JSON.stringify(gone));
  ok(gone.nm==='Channels'&&!gone.nadi,'BG12: '+tag+'the row reads Channels, '+JSON.stringify(gone));
  /* a shut left in the store by the old control is never obeyed */
  const stuck=await pg.evaluate(async()=>{const w=()=>new Promise(q=>setTimeout(q,150)), o=[];
   for(const k of ['lcol','lcolsum','lcolb','lcolc','lcolpr','lcolf','lcolav','lcols'])STORE.set(k,'shut');
   for(const t of ['FIELD','ENERGY','SUMMARY','COMPASS','INTAKE','RITUAL','PRACTITIONER','STORY']){setTab(TAB[t]);await w();if(colShut())o.push(t);}
   setTab(TAB.ENERGY);await w();return o;});
  ok(stuck.length===0,'BG10: '+tag+'a stored shut leaves no column stuck, '+stuck.join());
  if(W>1180){
   const op=await pg.evaluate(async()=>{const w=()=>new Promise(q=>setTimeout(q,300)), vis=()=>{const b=document.getElementById('lopen');return !!b&&b.getClientRects().length>0;};
    STORE.set('lcol','shut');setTab(TAB.GAMES);await w();const a={shut:document.body.classList.contains('lshut'),op:vis()};
    if(a.op)document.getElementById('lopen').click(); await w();
    const b={shut:document.body.classList.contains('lshut'),op:vis(),stored:STORE.get('lcol')};setTab(TAB.ENERGY);await w();return {a,b};});
   ok(op.a.shut&&op.a.op&&!op.b.shut&&!op.b.op&&op.b.stored==='open','BG10: '+tag+'a page that starts shut opens on its one opener, which then goes, '+JSON.stringify(op));}
  /* the pixels: nodes, then the two strands. Sofia, the profile the ruling was looked at on */
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>/Sofia/.test(x.nm)));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(1500); await pg.mouse.move(2,2);
  const px=await pg.evaluate(()=>{
   const g=BM.ctx, S=BM.dpr, all=g.getImageData(0,0,BM.cv.width,BM.cv.height), d=all.data, Wd=all.width;
   const at=(x,y)=>{const i=(Math.round(y*S)*Wd+Math.round(x*S))*4, a=d[i+3]/255;
     return {c:(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]))*a, v:Math.max(d[i],d[i+1],d[i+2])*a};};
   const med=a=>a.slice().sort((p,q)=>p-q)[a.length>>1];
   const seats=bmFlowCol(), out=[];
   /* CHANGED 22 December, owner ruling: no node sits under a seat now, so none is excused, and each is read where it is drawn */
   /* a phone keeps the true points, so there alone the ones a seat covers are still excused */
   BMG.places.forEach(p=>{ if(!bmSolidOn(p,0)||(BM.phone&&seats.some(s=>Math.hypot(p.x-50,p.y-s.y)<BMSEATR+1.1)))return;
     const w=typeof bmAt==='function'?bmAt(p,0):[bmPlaceX(p,0),p.y], c=bmW2S(w[0],w[1]), r=typeof bmNodeR==='function'&&BMLAY.on&&p.sm?bmNodeR(p):bmMarkR(p), ringC=[], ringV=[], rndC=[], rndV=[];
     for(let k=0;k<24;k++){const t=k/24*Math.PI*2, co=Math.cos(t), si=Math.sin(t); let mc=0,mv=0;
       for(let q=r-1;q<=r+3;q+=.5){const s=at(c[0]+co*q,c[1]+si*q);mc=Math.max(mc,s.c);mv=Math.max(mv,s.v);}
       ringC.push(mc);ringV.push(mv);
       /* the surroundings are the figure, not the node or the seat next door */
       const ex=c[0]+co*(r+7), ey=c[1]+si*(r+7);
       if(!BM.phone&&BMG.places.some(q=>{if(q===p||typeof bmAt!=='function')return false;const u=bmAt(q,0),t=bmW2S(u[0],u[1]);return Math.hypot(ex-t[0],ey-t[1])<bmNodeOut(q);})||(!BM.phone&&seats.some(s=>{const t=bmW2S(50,s.y);return Math.hypot(ex-t[0],ey-t[1])<BMSEATR*BM.pan[0].cam.z+3;})))continue;
       const s=at(ex,ey);rndC.push(s.c);rndV.push(s.v);}
     out.push({x:+p.x.toFixed(1),y:+p.y.toFixed(1),dc:Math.round(med(ringC)-med(rndC)),dv:Math.round(med(ringV)-med(rndV))});});
   return out;});
  const weak=px.filter(n=>n.dc<60||n.dv<80);
  ok(px.length>30&&weak.length===0,'BG13: '+tag+'every near side node reads over its surroundings, '+weak.length+' weak of '+px.length+' '+JSON.stringify(weak.slice(0,4)));
  const ch=await pg.evaluate(async()=>{bmOvToggle('nadi');await new Promise(q=>setTimeout(q,500));
   const d=BM.ctx.getImageData(0,0,BM.cv.width,BM.cv.height).data;let ida=0,pin=0;
   for(let i=0;i<d.length;i+=4){if(d[i+3]<240)continue;const r=d[i],g=d[i+1],b=d[i+2];
     if(b>235&&r<80&&g>160&&g<215)ida++; if(r>235&&g>105&&g<155&&b<70)pin++;}
   bmOvToggle('nadi');return {ida,pin,z:+BM.pan[0].cam.z.toFixed(1)};});
  ok(ch.ida>(W<700?100:300)&&ch.pin>(W<700?100:300),'BG12: '+tag+'both strands at full colour over the glow, '+JSON.stringify(ch));
  ok(errs.length===0,tag+'no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 /* BG14 and BG15, owner ruling 22 December: "I don't want those circles hidden. Put the glow behind the circles." */
 for(const [W,H] of [[1920,1080],[1920,960],[1600,1000]]){
  const tag=W+'x'+H+': ';
  const {ctx,pg,errs}=await open(W,H,'reduce');
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>/Sofia/.test(x.nm)));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(1500);
  for(const face of ['front','back']){
   await pg.evaluate(f=>bmSetFace(f),face); await pg.mouse.move(2,2); await pg.waitForTimeout(900);
   const r=await pg.evaluate(()=>{
    const v=BM.face==='back'?1:0, z=BM.pan[0].cam.z, cv=BM.cv.getBoundingClientRect(), L=bmFlowCol();
    const N=BMG.places.map(p=>{const w=typeof bmAt==='function'?bmAt(p,v):[bmPlaceX(p,v),p.y], s=bmW2S(w[0]+bmVX(v),w[1]);
      return {p,x:s[0],y:s[1],o:typeof bmNodeOut==='function'?bmNodeOut(p):bmMarkR(p)+1.2+1.8};});
    /* each seat as drawn: its ring, the shut ring of a blocked one, and the state mark at its foot */
    const C=[];L.forEach(m=>{const s=bmW2S(50+bmVX(v),m.y), sh=BMGLOW[bmGlowKey(m.pass)].sh;
      C.push({x:s[0],y:s[1],r:BMSEATR*z+sh+1});
      if(bmGlowKey(m.pass)!=='open')C.push({x:s[0],y:s[1]+BMSEATR*z+bmMarkRad()*.56,r:bmMarkRad()+1.7});});
    let onSeat=0,onNode=0,off=0,press=0;const bad=[];
    N.forEach((a,i)=>{
     if(C.some(c=>Math.hypot(a.x-c.x,a.y-c.y)<c.r+a.o-.5)){onSeat++;bad.push(['seat',+a.p.x.toFixed(1),+a.p.y.toFixed(1)]);}
     if(N.some((b,j)=>j!==i&&Math.hypot(a.x-b.x,a.y-b.y)<a.o+b.o-.5)){onNode++;bad.push(['node',+a.p.x.toFixed(1),+a.p.y.toFixed(1)]);}
     if(!bmIn(BMG,v,bmS2W(a.x,a.y,0)[0]-bmVX(v),bmS2W(a.x,a.y,0)[1]))off++;
     const top=document.elementFromPoint(cv.left+a.x,cv.top+a.y), pick=bmPick(a.x,a.y);
     if((top&&top.closest('.bm-sp'))||pick.place!==a.p)press++;});
    return {n:N.length,onSeat,onNode,off,press,bad:bad.slice(0,4),far:Math.round(Math.max(...N.map(a=>{const t=bmW2S(bmPlaceX(a.p,v)+bmVX(v),a.p.y);return Math.hypot(a.x-t[0],a.y-t[1]);})))};});
   ok(r.n>100&&r.onSeat===0,'BG14: '+tag+face+', no node is under a seat circle, '+r.onSeat+' of '+r.n+' are '+JSON.stringify(r.bad));
   ok(r.onNode===0,'BG14: '+tag+face+', no node is on another node, '+r.onNode+' of '+r.n+' are '+JSON.stringify(r.bad));
   ok(r.press===0,'BG14: '+tag+face+', a press on each node takes that node, '+r.press+' of '+r.n+' do not');
   ok(r.off===0&&r.far<=56,'BG14: '+tag+face+', each node is on the body and near its true place, '+r.off+' off it, the farthest '+r.far+' px');}
  const order=await pg.evaluate(async()=>{const seq=[], names=['bmHalo','bmThread','bmDrawNadi','bmDrawMer','bmDrawAddr','bmDrawSeats'], was={};
   if(!BM.ov.on.nadi)bmOvToggle('nadi'); if(!BM.ov.on.mer)bmOvToggle('mer');
   await new Promise(q=>setTimeout(q,500));
   names.forEach(n=>{was[n]=window[n];window[n]=function(){seq.push(n);return was[n].apply(this,arguments);};});
   BM.dirty=true; bmDraw(0.016); names.forEach(n=>{window[n]=was[n];}); return seq;});
  const lastGlow=order.lastIndexOf('bmHalo'), first=Math.min(...['bmThread','bmDrawNadi','bmDrawMer','bmDrawAddr','bmDrawSeats'].map(n=>order.indexOf(n)));
  ok(order.indexOf('bmHalo')===0&&first>lastGlow,'BG15: '+tag+'every glow is down before any line or circle, '+JSON.stringify(order));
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
