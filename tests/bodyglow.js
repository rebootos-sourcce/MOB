#!/usr/bin/env node
/* THE SEVEN SEATS AND THE FIGURE, owner approval 22 December on the glow mock: "All right, the open close. This is
   good. Let's run with it." node tests/bodyglow.js
   ATUNED_FILE=other.html  runs against another build, for checking the checker.

   BG1 one figure, its drawn middle on the well's middle within 1 px, at 1600 and 390
   BG2 seven seats, 44 by 44 to press, each holding its own ring, each with a meaning on hover and tap
   BG3 the state comes from the engine: each seat says the step of its own flSeats pass
   BG4 the glow alone reads the five states: less light at every step down, blocked has none and a second ring
   BG5 a mark only where a seat's load reads impaired or worse (31 December; off its flow before)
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
   CHANGED 24 December, owner ruling ("I want to bring the left and right back... put that chakra bar back down the center
   column. So it won't block the body anymore... Show the chakra locations by their front and back"): on a desk the page
   is Front and Back side by side with the seven seats in pills on the divider between them. BG1, 2, 4 to 8 and 13 to 15
   now assert that there; a phone or a short window keeps the one figure and keeps its old assertions.
   BT1 to BT10 are that ruling and the two after it (the load on every seat, the divider, the body "too black... about
   20% brighter", the percent "just needs to be centered"). Each is red on the one-figure build, 2a01b3ffb.

   CHANGED 26 December: on a phone the seven left the figure for one column beside it, as on the desk. BG2 holds the column
   clear of the figure, BG4 and BG5 read the disc there, BG13 no longer skips points near a seat, and BG14 and BG15 run at
   390 and 360 as well.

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
 /* ==== THE 24 DECEMBER RULINGS, BT1 to BT10, read off the page. Run first, each in its own catch, so a build that
    lacks the thing under test is a FAIL line and not a crash. BT_LOG=1 prints what each one read. ==== */
 const bt=async(name,fn)=>{try{const r=await fn();ok(r.ok,name+' '+JSON.stringify(r.got).slice(0,process.env.BT_LONG?4000:420));
   if(process.env.BT_LOG&&r.ok)console.log('  pass '+name+' '+JSON.stringify(r.got).slice(0,220));}
  catch(e){ok(false,name+' '+String(e.message).split('\n')[0].slice(0,160));}};
 /* the figures drawn (an outline with a width), and which side each panel shows */
 const SHOWN=`window.__figs=function(){var w=document.querySelector('#emap .pm-well').getBoundingClientRect();
   return [...document.querySelectorAll('#bmsv .pm-vec path')].map(function(p){var r=p.getBoundingClientRect(),s=p.ownerSVGElement&&p.closest('svg.bm-ps').getBoundingClientRect();
     return {l:r.left-w.left,r:r.right-w.left,h:r.height/w.height,seen:s?s.width>0:r.width>0,W:w.width};}).filter(function(f){return f.seen;});};
  window.__views=function(){return window.__figs().length===2?[0,1]:[BM.face==='back'?1:0];};
  window.__at=function(p,v,i){var a=typeof bmAt==='function'?bmAt(p,v):[bmPlaceX(p,v),p.y];return bmW2S(a[0]+bmVX(v),a[1],i);};`;
 for(const [W,H,who] of [[1920,1080,'Sofia'],[1600,900,'Tomas'],[1920,1080,'Tomas'],[1600,900,'Sofia']]){
  const tag=W+'x'+H+' '+who+': ';
  const {ctx,pg,errs}=await open(W,H,'reduce');
  await pg.evaluate(SHOWN);
  await pg.evaluate(w=>{loadP(PEOPLE.findIndex(x=>new RegExp(w).test(x.nm)));setTab(TAB.ENERGY);},who);
  await pg.waitForTimeout(1800); await pg.mouse.move(2,2); await pg.waitForTimeout(300);
  await bt('BT2: '+tag+'seven seat pills stand on the divider, none on another, no number on a face and the real percent from seatRows() on each tip',async()=>{
   const q=await pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect(), R=seatRows();
    return [...document.querySelectorAll('#bmseatp [data-bmseatp]')].map(e=>{const k=e.getAttribute('data-bmseatp'),b=e.querySelector('.bm-spb').getBoundingClientRect(),v=e.querySelector('.bm-spv'),
      s=R.find(x=>x.seat===PMBANDS.find(x=>x.k===k).b);
     /* CHANGED 2 January: the one figure on a face is the point's own flow (.bm-spf, tests/bodyfix.js BF3) */
     const btn=e.querySelector('.bm-spb'), own=(e.querySelector('.bm-spf')||{}).textContent||'', said=(btn.getAttribute('data-tip').match(/(\d+)% full/)||[])[1];
     return {k,dx:Math.round((b.x+b.width/2)-(w.x+w.width/2)),t:b.top,bt:b.bottom,face:btn.textContent.replace(own,''),got:said?said+'%':null,want:Math.round(s.weight*100)+'%'};}).sort((a,b)=>a.t-b.t);});
   return {ok:q.length===7&&q.every(r=>Math.abs(r.dx)<=1&&r.got===r.want&&!/[0-9]/.test(r.face.replace(/Crown|Third eye|Throat|Heart|Solar|Sacral|Root/,'')))&&q.every((r,i)=>!i||r.t>=q[i-1].bt-.5),got:q.map(r=>[r.k,r.dx,r.got,r.want])};});
  /* CHANGED 2 January, owner: "You're making the center element in the body more complicated than it needs to be".
     Beside two figures each of the seven is its name and its number on one line, and nothing else */
  await bt('BT2: '+tag+'a point that lets everything through reads 100% and open',async()=>{
   const q=await pg.evaluate(()=>{const f=flSeats; window.flSeats=function(){return f().map(x=>x.p.k==='heart'?Object.assign(x,{pass:1,hot:0}):x);};
    BM.seatHtml=null; bmSeatPills(BM.r); const e=document.querySelector('#bmseatp [data-bmseatp="heart"] .bm-spb'), b={face:e.textContent,head:e.getAttribute('data-tip-t')};
    window.flSeats=f; BM.seatHtml=null; bmSeatPills(BM.r); BM.dirty=true; return b;});
   await pg.waitForTimeout(300);
   return {ok:q.face==='Heart100%'&&/, open$/.test(q.head),got:q};});
  await bt('BT10: '+tag+'a name and a number on one line, one left edge, one right edge, even steps, no ring, mark or state word',async()=>{
   const q=await pg.evaluate(()=>[...document.querySelectorAll('#bmseatp .bm-spb')].map(b=>{const n=b.querySelector('.bm-spn').getBoundingClientRect(), v=b.querySelector('.bm-spf').getBoundingClientRect();
     const shown=[...b.children].filter(c=>c.getClientRects().length).map(c=>c.getAttribute('class'));
     return {l:Math.round(n.left),r:Math.round(v.right),line:+((v.top+v.height/2)-(n.top+n.height/2)).toFixed(1),y:n.top+n.height/2,shown:shown.join(' '),face:b.textContent};}).sort((a,b)=>a.y-b.y));
   const steps=q.slice(1).map((x,i)=>x.y-q[i].y);
   return {ok:q.length===7&&new Set(q.map(x=>x.l)).size===1&&new Set(q.map(x=>x.r)).size===1&&q.every(x=>Math.abs(x.line)<=1&&x.shown==='bm-spn bm-spf'&&/^[A-Za-z ]+(\d+%|–)$/.test(x.face))
     &&Math.max(...steps)-Math.min(...steps)<=1&&Math.min(...steps)>=44,got:q};});
  if(W!==1920||who!=='Sofia'){ok(errs.length===0,tag+'no page errors, '+errs.slice(0,3).join(' | '));await ctx.close();continue;}
  await bt('BT1: '+tag+'Front and Back stand side by side',async()=>{const f=await pg.evaluate(()=>__figs()), c=f.map(x=>(x.l+x.r)/2);
   return {ok:f.length===2&&f.every(x=>x.h>.75)&&f[0].r<f[1].l&&c[0]<f[0].W/2&&c[1]>f[0].W/2&&Math.abs(c[0]+c[1]-f[0].W)<=2,got:{n:f.length,c:c.map(Math.round),W:f[0]&&f[0].W}};});
  await bt('BT1: '+tag+'the lit word and its line stand clear of the head under them',async()=>{const q=await pg.evaluate(()=>{const P=CanvasRenderingContext2D.prototype,ft=P.fillText,fr=P.fillRect;let ly=null,line=null;
    P.fillText=function(t,x,y){if(t==='Front')ly=y;return ft.apply(this,arguments);};
    P.fillRect=function(x,y,w,h){if(ly!==null&&line===null&&h===3)line=y+h;return fr.apply(this,arguments);};
    try{BM.dirty=true;bmDraw(.016);}finally{P.fillText=ft;P.fillRect=fr;}
    return {ly,line,head:Math.round(bmW2S((BMG.bbox[0]+BMG.bbox[2])/2+bmVX(0),BMG.bbox[1])[1])};});
   return {ok:q.line!==null&&q.head-q.line>=6&&q.ly>=12,got:q};});
  await bt('BT3: '+tag+'the divider stands down the middle for the full height',async()=>{
   await pg.evaluate(()=>bmOvToggle('flow')); await pg.waitForTimeout(600);
   const q=await pg.evaluate(()=>{const S=BM.dpr,cx=BM.W/2,cv=BM.cv.getBoundingClientRect(),
     P=[...document.querySelectorAll('#bmseatp .bm-spb')].map(b=>{const r=b.getBoundingClientRect();return [r.top-cv.top-3,r.bottom-cv.top+3];});
    const a=(x,y)=>BM.ctx.getImageData(Math.round(x*S),Math.round(y*S),1,1).data[3];let n=0,on=0,lo=1e9,hi=0;
    for(let y=27;y<=BM.H-27;y+=4){if(P.some(p=>y>p[0]&&y<p[1]))continue;n++;if(a(cx,y)>=20&&a(cx,y)>a(cx-14,y)+15&&a(cx,y)>a(cx+14,y)+15){on++;lo=Math.min(lo,y);hi=Math.max(hi,y);}}
    return {n,on,lo,foot:Math.round(BM.H-hi)};});
   await pg.evaluate(()=>bmOvToggle('flow')); await pg.waitForTimeout(600);
   return {ok:q.n>60&&q.on>=q.n*.97&&q.lo<=35&&q.foot<=35,got:q};});
  await bt('BT4: '+tag+'no seat stands over either body',async()=>{const q=await pg.evaluate(()=>{const cv=BM.cv.getBoundingClientRect(),V=__views();let over=0,n=0;
    document.querySelectorAll('#bmseatp .bm-spb').forEach(b=>{const r=b.getBoundingClientRect();n++;let hit=0;
     for(let i=0;i<=6;i++)for(let j=0;j<=4;j++){const x=r.left-cv.left+r.width*i/6,y=r.top-cv.top+r.height*j/4;
      V.forEach(v=>{const w=bmS2W(x,y,V.length===2?v:0);if(bmIn(BMG,v,w[0]-bmVX(v),w[1]))hit=1;});}
     over+=hit;});
    return {figs:V.length,seats:n,over};});
   return {ok:q.figs===2&&q.seats===7&&q.over===0,got:q};});
  await bt('BT5: '+tag+'every node is drawn within 8 px of its true point, on both figures',async()=>{const q=await pg.evaluate(()=>{const V=__views();
    return {figs:V.length,v:[0,1].map(v=>{const i=V.length===2?v:0, P=BMG.places.filter(p=>bmSolidOn(p,v));
     return {n:P.length,far:+Math.max(...P.map(p=>{const s=__at(p,v,i),t=bmW2S(bmPlaceX(p,v)+bmVX(v),p.y,i);return Math.hypot(s[0]-t[0],s[1]-t[1]);})).toFixed(1)};})};});
   return {ok:q.figs===2&&q.v[0].n>80&&q.v[1].n>10&&q.v.every(v=>v.far<=8),got:q};});
  await bt('BT6: '+tag+'neither figure carries a node from the other side, to see or to press',async()=>{
   const grab=()=>pg.evaluate(()=>{const S=BM.dpr,V=__views(),out=[];let picked=0;
    V.forEach(v=>{const i=V.length===2?v:0, near=BMG.places.filter(p=>bmSolidOn(p,v)).map(p=>__at(p,v,i));
     BMG.places.filter(p=>!bmSolidOn(p,v)).forEach(p=>{const s=__at(p,v,i);if(near.some(t=>Math.hypot(s[0]-t[0],s[1]-t[1])<18))return;
      const hit=bmPick(s[0],s[1]).place;if(hit&&!bmSolidOn(hit,v))picked++;
      out.push(Array.from(BM.ctx.getImageData(Math.round((s[0]-5)*S),Math.round((s[1]-5)*S),Math.round(10*S),Math.round(10*S)).data));});});
    return {figs:V.length,out,picked};});
   /* CHANGED 25 December, owner ruling: "The location nodes aren't connected by their wires". The faint wires draw at
      rest again and cross these spots; they are not nodes, so they are held off while the two pictures are read */
   await pg.evaluate(()=>{window.__np=window.bmDrawNervePaths;window.bmDrawNervePaths=function(){};BM.dirty=true;bmDraw(.016);}); await pg.waitForTimeout(300);
   const a=await grab(); await pg.evaluate(()=>bmOvToggle('addr')); await pg.waitForTimeout(700);
   const b=await grab(); await pg.evaluate(()=>bmOvToggle('addr')); await pg.waitForTimeout(700);
   await pg.evaluate(()=>{window.bmDrawNervePaths=window.__np;BM.dirty=true;});
   const moved=a.out.filter((d,i)=>{let n=0;for(let k=0;k<d.length;k+=4){const e=b.out[i];if(Math.abs(d[k+3]-e[k+3])>25)n++;}return n>4;}).length;
   const q={figs:a.figs,ghostSpots:a.out.length,drawn:moved,picked:a.picked};
   return {ok:q.figs===2&&q.ghostSpots>10&&q.drawn===0&&q.picked===0,got:q};});
  await bt('BT8: '+tag+'the silhouettes are black at about 48 percent: darker than round 3\'s tint, lighter than 60 and 85 percent',async()=>{
   const q=await pg.evaluate(()=>{const V=__views();return V.map(v=>{const s=bmW2S(44.5+bmVX(v),70,V.length===2?v:0),d=BM.sctx.getImageData(Math.round(s[0]*BM.dpr),Math.round(s[1]*BM.dpr),1,1).data;
     return {rgb:Math.max(d[0],d[1],d[2]),a:d[3]};});});
   return {ok:q.length===2&&q.every(b=>b.rgb<=20&&b.a>=110&&b.a<=135),got:q};});
  await bt('BT9: '+tag+'every node stands out against the body round it, its point 3 to 1 or better, on both figures',async()=>{
   const png=(await pg.screenshot()).toString('base64');
   const q=await pg.evaluate(async png=>{const im=new Image();await new Promise((y,n)=>{im.onload=y;im.onerror=n;im.src='data:image/png;base64,'+png;});
    const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,c.width,c.height).data;
    const cv=BM.cv.getBoundingClientRect(), S=im.width/window.innerWidth;
    const lum=(x,y)=>{const i=(Math.round((y+cv.top)*S)*c.width+Math.round((x+cv.left)*S))*4, f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};
      return .2126*f(D[i])+.7152*f(D[i+1])+.0722*f(D[i+2]);};
    const med=a=>a.slice().sort((p,q)=>p-q)[a.length>>1], V=__views();
    /* the body's own tint as the screen shows it, read on a thigh where nothing is drawn */
    return {figs:V.length,v:V.map(v=>{const i=V.length===2?v:0;const T=[];for(let y=64;y<=76;y+=2){const s=bmW2S(44.5+bmVX(v),y,i);T.push(lum(s[0],s[1]));}const body=med(T);
      /* CHANGED 24 December, owner ruling: Body, rings and channels (the ring is dimmed so the point reads: a place that
         holds charge is read at its point, 3 to 1 as before; a hollow one at its ring, which stands back and must stay seen).
         CHANGED 25 December, owner ruling: one circle that fills with its charge, so a light place has an empty middle and
         both kinds are read at their outline. The bars stay: 3 to 1 for a held place, 1.8 for a hollow one */
      const all=BMG.places.filter(p=>bmSolidOn(p,v)).map(p=>{const s=__at(p,v,i),r=bmNodeR(p),ring=[];
       const held=Math.max(...p.ids.map(id=>BY[id].sq||0))>=.3;
       for(let k=0;k<24;k++){const t=k/24*Math.PI*2,co=Math.cos(t),si=Math.sin(t);let m=0;
        for(let q=r-1;q<=r+1.5;q+=.5)m=Math.max(m,lum(s[0]+co*q,s[1]+si*q));ring.push(m);}
       return {held,x:(med(ring)+.05)/(body+.05)};});
      const P=all.filter(a=>a.held).map(a=>a.x), H=all.filter(a=>!a.held).map(a=>a.x);
      return {n:all.length,body:+body.toFixed(4),point:P.length?+Math.min(...P).toFixed(2):null,hollow:H.length?+Math.min(...H).toFixed(2):null,
        weak:P.filter(x=>x<3).length+H.filter(x=>x<1.8).length};})};},png);
   return {ok:q.figs===2&&q.v.every(v=>v.n>10&&v.weak===0),got:q};});
  await bt('BT7: '+tag+'nothing looks pressed until a part is, and then the menu shows it and its region is lit on the figure',async()=>{
   const read=()=>pg.evaluate(()=>{const b=[...document.querySelectorAll('#bmregs .bm-pt')];
    /* CHANGED 2 January: a pressed part is the chosen tab's blue */const blue=e=>getComputedStyle(e).backgroundColor==='rgb(126, 184, 212)';
    return {on:b.filter(e=>e.classList.contains('on')||blue(e)).map(e=>e.getAttribute('data-bmpart')+':'+e.getAttribute('data-bmpv')),
     ring:b.filter(e=>e.classList.contains('on')&&blue(e)).length, sel:bmSelAll().length};});
   const shot=()=>pg.evaluate(()=>{BM.dirty=true;bmDraw(.016);return 1;});
   /* the accent the selection is stroked in, counted inside one region's box on one figure */
   const lit=(v)=>pg.evaluate(v=>{const V=__views(),i=V.length===2?v:0,S=BM.dpr;const R=BMG.reg.filter(r=>r.v===v&&/chest/i.test(r.nm));
     if(!R.length)return -1;let n=0;R.forEach(r=>{const a=bmW2S(r.box[0]+bmVX(v),r.box[1],i),z=bmW2S(r.box[2]+bmVX(v),r.box[3],i);
      const d=BM.ctx.getImageData(Math.round((a[0]-3)*S),Math.round((a[1]-3)*S),Math.round((z[0]-a[0]+6)*S),Math.round((z[1]-a[1]+6)*S)).data;
      for(let k=0;k<d.length;k+=4)if(d[k+3]>200&&Math.abs(d[k]-BMC.acc[0])<14&&Math.abs(d[k+1]-BMC.acc[1])<14&&Math.abs(d[k+2]-BMC.acc[2])<14)n++;});return n;},v);
   await pg.evaluate(()=>bmSetFace('front')); await pg.waitForTimeout(500);
   await shot(); const a=await read(), n0=await lit(0);
   await pg.evaluate(()=>document.querySelector('#bmregs .bm-pt[data-bmpart="chest"][data-bmpv="front"]').click()); await pg.mouse.move(2,2); await pg.waitForTimeout(900);
   await shot(); const b=await read(), n1=await lit(0);
   return {ok:a.on.length===0&&a.sel===0&&b.on.join()==='chest:front'&&b.ring===1&&b.sel>0&&n1-n0>=100,got:{before:a,after:b,lit:[n0,n1]}};});
  ok(errs.length===0,tag+'no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 /* the brightness the canvas holds at a world point, over a 5 by 5 patch */
 const PROBE=`window.__lum=function(x,y){var s=bmW2S(x,y),g=BM.ctx,d=g.getImageData(Math.round(s[0]*BM.dpr)-1,Math.round(s[1]*BM.dpr)-1,3,3).data,t=0,r=0;
   for(var i=0;i<d.length;i+=4){t+=(d[i]+d[i+1]+d[i+2])/3*d[i+3]/255;r=Math.max(r,d[i]*d[i+3]/255);}return {l:t/9,r:r};};
  window.__real=window.flSeats;
  window.__hand=function(v){window.flSeats=v==null?window.__real:function(){return window.__real().map(function(s){if(s.p.k==='heart')s.pass=v;return s;});};
   BM.dirty=true;BM.seatHtml=null;render();};`;
 for(const [W,H] of [[1600,1000],[390,844]]){
  const tag=W+': ';
  const {ctx,pg,errs}=await open(W,H,'reduce');
  const twin=W>=700;
  if(twin){ /* CHANGED 24 December, owner ruling */
   const c=await pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect();
    return {W:w.width,bar:typeof bmBarW==='function'?bmBarW():0,f:[...document.querySelectorAll('#bmsv .pm-vec path')].map(p=>{const v=p.getBoundingClientRect();
     return {l:v.left-w.left,r:v.right-w.left,dy:(v.y+v.height/2)-(w.y+w.height/2),h:v.height/w.height};})};}).catch(e=>({err:e.message,f:[]}));
   const half=(c.W-c.bar)/2, mid=f=>(f.l+f.r)/2;
   ok(c.f.length===2&&Math.abs(mid(c.f[0])-half/2)<=1&&Math.abs(mid(c.f[1])-(c.W-half/2))<=1&&c.f[0].r<c.W/2-c.bar/2&&c.f[1].l>c.W/2+c.bar/2
     &&c.f.every(f=>f.h>.75&&Math.abs(f.dy-17)<=1.5),'BG1: '+tag+'two figures, Front left and Back right, each on the middle of its half, '+JSON.stringify(c));}
  else{
  const c=await pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect();
   const paths=[...document.querySelectorAll('#bmsv .pm-vec path')], v=paths[0].getBoundingClientRect();
   const d=paths[0].getAttribute('d');
   return {n:paths.length, moves:(d.match(/M/gi)||[]).length, dx:(v.x+v.width/2)-(w.x+w.width/2), dy:(v.y+v.height/2)-(w.y+w.height/2), h:v.height/w.height};}).catch(e=>({err:e.message}));
  ok(c.n===1&&Math.abs(c.dx)<=1&&Math.abs(c.dy)<=1&&c.h>.75,'BG1: '+tag+'one figure, dead centre, '+JSON.stringify(c));}
  const s=await pg.evaluate(()=>{const F=flSeats(), y0=document.querySelector('#bmsv').getBoundingClientRect();
   return [...document.querySelectorAll('#bmseatp [data-bmseatp]')].map(e=>{const k=e.getAttribute('data-bmseatp'),b=e.querySelector('.bm-spb'),
     r=(b||e).getBoundingClientRect(),st=F.find(x=>x.p.k===k),y=y0.y+bmW2S(50,PMYP[k],0)[1];
    return {k,w:r.width,h:r.height,holds:y>r.top&&y<r.bottom,want:bmFlowStep(st.pass),
     t:(b&&b.getAttribute('data-tip-t'))||'',tip:(b&&b.getAttribute('data-tip'))||'',name:PMBANDS.find(x=>x.k===k).nm};});});
  ok(s.length===7&&s.every(k=>Math.round(k.w)>=44&&Math.round(k.h)>=44&&k.holds),'BG2: '+tag+'seven 44 px seats, each over its ring, '+JSON.stringify(s.map(k=>[k.k,k.w,k.h,k.holds])));
  ok(s.length===7&&s.every(k=>k.tip.length>20&&k.t),'BG2: '+tag+'each seat has a meaning on hover and tap');
  if(twin){ /* CHANGED 24 December, owner ruling */
   const q=await pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect();
    return [...document.querySelectorAll('#bmseatp .bm-spb')].map(b=>{const r=b.getBoundingClientRect();return {dx:(r.x+r.width/2)-(w.x+w.width/2),t:r.top,b:r.bottom};}).sort((a,b)=>a.t-b.t);});
   ok(q.length===7&&q.every(r=>Math.abs(r.dx)<=1)&&q.every((r,i)=>!i||r.t>=q[i-1].b-.5),'BG2: '+tag+'the seven stand down the divider and none touches the next, '+JSON.stringify(q.map(r=>[Math.round(r.dx),Math.round(r.t),Math.round(r.b)])));}
  else{ /* CHANGED 26 December: one column in the margin beside the one figure, as on the desk's divider */
   const q=await pg.evaluate(()=>{const w=document.querySelector('#emap .pm-well').getBoundingClientRect(), v=BM.face==='back'?1:0;
    return [...document.querySelectorAll('#bmseatp .bm-spb')].map(b=>{const r=b.getBoundingClientRect(), x=r.x+r.width/2-w.x, y=r.y+r.height/2-w.y; let on=0;
     for(let a=0;a<6.3;a+=.1){const p=bmS2W(x+18*Math.cos(a),y+18*Math.sin(a),0); if(bmIn(BMG,v,p[0]-bmVX(v),p[1]))on++;}
     return {x:Math.round(x),t:r.top,b:r.bottom,right:w.width-x,on};}).sort((a,b)=>a.t-b.t);});
   ok(q.length===7&&q.every(r=>r.x===q[0].x&&r.right>=22&&r.right<=30&&!r.on)&&q.every((r,i)=>!i||r.t>=q[i-1].b-.5),'BG2: '+tag+'the seven stand in one column beside the figure, clear of it and of each other, '+JSON.stringify(q.map(r=>[r.x,Math.round(r.t),r.on])));}
  ok(s.length===7&&s.every(k=>k.t.toLowerCase().indexOf(k.name.toLowerCase()+', ')===0&&k.tip.indexOf('Flow here reads '+k.want+'.')>=0),'BG3: '+tag+'each seat says the step of its own pass, '+JSON.stringify(s.map(k=>[k.t,k.want])));
  await pg.evaluate(PROBE);
  /* the addresses come off so the light measured is the seat's own */
  await pg.evaluate(()=>{BM.ov.on.addr=0;BM.dirty=true;});
  const L=[], near=[], mark=[];
  { /* CHANGED 24 December, owner ruling; on a phone too since 26 December, its seats left the figure for a column */
   /* a desk's seat is the disc in its pill, so the light is read there: the ring itself, and the halo that reaches past
      the pill. Both are summed over the disc's left half, which the load's arc and the state mark never enter */
   const ring=[], halo=[];
   if(twin){ /* CHANGED 2 January, owner: "no glow" in the centre. Every state draws the same, and the word is in the tip */
    const lum=[];for(const v of [.9,.1]){await pg.evaluate(v=>window.__hand(v),v);await pg.waitForTimeout(400);
     lum.push(await pg.evaluate(()=>{const q=BM.pills.heart,S=BM.dpr,d=BM.ctx.getImageData(Math.round((q.x+4)*S),Math.round(q.y*S),Math.round(40*S),Math.round(q.h*S)).data;let t=0;for(let i=0;i<d.length;i+=4)t+=(d[i]+d[i+1]+d[i+2])/3*d[i+3]/255;return Math.round(t/(d.length/4));}));}
    ok(Math.abs(lum[0]-lum[1])<=1,'BG4: '+tag+'no glow under a name, open and shut draw the same behind it, '+lum.join(','));}
   else for(const v of [.9,.7,.5,.3,.1]){
    await pg.evaluate(v=>window.__hand(v),v); await pg.waitForTimeout(400);
    const m=await pg.evaluate(()=>{const q=(BM.pills&&BM.pills.heart)||{x:0,y:0,h:44},S=BM.dpr,dx=q.x+(BM.phone?22:20),dy=q.y+q.h/2;
     const sum=(r0,r1)=>{let t=0;for(let y=-24;y<=24;y++)for(let x=-48;x<=-2;x++){const d=Math.hypot(x,y);if(d<r0||d>r1)continue;
       const c=BM.ctx.getImageData(Math.round((dx+x)*S),Math.round((dy+y)*S),1,1).data;t+=(c[0]+c[1]+c[2])/3*c[3]/255;}return t/100;};
     const at=(x,y)=>{const d=BM.ctx.getImageData(Math.round((dx+x)*S)-1,Math.round((dy+y)*S)-1,3,3).data;let l=0,r=0;
       for(let i=0;i<d.length;i+=4){l+=(d[i]+d[i+1]+d[i+2])/3*d[i+3]/255;r=Math.max(r,d[i]*d[i+3]/255);}return {l:l/9,r:r};};
     return {ring:sum(10,16),halo:sum(21,48),shut:at(-(13+5.4),0).l,mark:at(BMPILLMX-20+BMPILLMR*.707,BMPILLMY+BMPILLMR*.707).r};});
    ring.push(Math.round(m.ring));halo.push(Math.round(m.halo));near.push(Math.round(m.shut));mark.push(Math.round(m.mark));}
   if(!twin)ok(ring[0]>ring[1]+20&&ring[1]>ring[2]+15&&ring[2]>ring[3]+10&&ring[4]<=ring[3]+3,'BG4: '+tag+'less light in the ring at every step from open to blocked, '+ring.join(' > '));
   if(!twin)ok(halo[0]>halo[1]+100&&halo[1]>halo[2]+50&&halo[2]>=halo[3]&&halo[4]<=halo[3]+2,'BG4: '+tag+'the halo past the pill falls from open to nothing at blocked, '+halo.join(' > '));
   if(!twin)ok(near[4]>near[3]+8,'BG4: '+tag+'blocked is a second ring shut inside, '+near[4]+' against heavy '+near[3]);
   /* NAMED CHANGE, 31 December: the mark reads the seat's LOAD off NERVE5, the same figure as its word, and beside
      two figures the pill's own mark (dots.js, BT10) is the only one */
   if(twin){}
   else{const two=[];
    /* CHANGED 2 January: the mark is the point's flow, the same as its card */
    for(const w of [1,.15]){
     await pg.evaluate(w=>{const f=window.__f||(window.__f=flSeats); window.flSeats=function(){return f().map(x=>x.p.k==='heart'?Object.assign(x,{pass:w}):x);}; BM.flowC=undefined; BM.dirty=true;},w);
     await pg.waitForTimeout(400);
     two.push(await pg.evaluate(()=>{const q=BM.pills.heart,S=BM.dpr,d=BM.ctx.getImageData(Math.round((q.x+22+BMPILLMX-20+BMPILLMR*.707)*S)-1,Math.round((q.y+q.h/2+BMPILLMY+BMPILLMR*.707)*S)-1,3,3).data;
       let r=0;for(let i=0;i<d.length;i+=4)r=Math.max(r,d[i]*d[i+3]/255);return Math.round(r);}));}
    await pg.evaluate(()=>{window.flSeats=window.__f; delete window.__f; BM.flowC=undefined; BM.dirty=true;});
    ok(two[0]<150&&two[1]>150,'BG5: '+tag+'a mark on a seat that holds a load and none on an open one, '+two.join(','));}}
  if(!twin){
  /* BG14, THE WELLS, 25 December, owner ruling: "The looser the pull, the slower and wider the rings. The tighter the constriction, the
     tighter, thicker, and faster the rings", and rings fall toward the point. Read off what is stroked, not off the table alone */
  const well=await pg.evaluate(()=>{
   const W=[.75,.6,.4,.2,.02].map(p=>typeof bmWellOf==='function'?bmWellOf(p):null); if(!W[0])return null;
   const calm=window.bmCalm, now=performance.now.bind(performance), g=document.createElement('canvas').getContext('2d'), rec=[]; let t=0;
   window.bmCalm=()=>false; performance.now=()=>t;
   const arc=g.arc.bind(g), st=g.stroke.bind(g); let r=0; g.arc=(x,y,R,a,b)=>{r=R;arc(x,y,R,a,b);}; let L=null; g.stroke=()=>{if(L)L.push([r,g.lineWidth]);st();};
   const at=(pass,ms)=>{t=ms;L=[];bmDrawWell(g,50,{b:'Heart',y:50,pass:pass},1);const o=L.slice(0,-1).sort((a,b)=>a[0]-b[0]);L=null;return o;};
   const loose=at(.7,100), tight=at(.1,100), later=at(.7,1200) /* each ring takes one eased step, so it is read mid step */;
   window.bmCalm=()=>true; const s1=JSON.stringify(at(.4,0)), s2=JSON.stringify(at(.4,900)); window.bmCalm=calm; delete performance.now;
   const gap=a=>(a[a.length-1][0]-a[0][0])/(a.length-1), th=a=>a.reduce((x,y)=>x+y[1],0)/a.length;
   return {mono:W.every((w,i)=>!i||(w.gap<W[i-1].gap&&w.w>W[i-1].w&&w.hz>W[i-1].hz)), gap:[gap(loose),gap(tight)], th:[th(loose),th(tight)], fall:[loose[loose.length-1][0],later[later.length-1][0]], still:s1===s2};});
  ok(!!well&&well.mono&&well.gap[1]<well.gap[0]*.7&&well.th[1]>well.th[0]*1.4,'BG14: '+tag+'the tighter the point, the closer, thicker and faster its rings: '+JSON.stringify(well));
  ok(!!well&&well.fall[1]<well.fall[0]&&well.still,'BG14: '+tag+'rings fall toward the point, and a still body holds them');
  /* BG15, THE SQUEEZE, 26 December, owner ruling: "I don't see them animating where they're pinched at." Read off the picture itself: over
     one beat the point swells and the walls close in, by enough to see; an open centre and a still body do neither */
  const sq=await pg.evaluate(()=>{
   if(typeof bmSqueeze!=='function')return null;
   const calm=window.bmCalm, cv=document.createElement('canvas'); cv.width=cv.height=120; const g=cv.getContext('2d',{willReadFrequently:true}); let t=0;
   window.bmCalm=()=>false; performance.now=()=>t;
   const swing=(pass,still)=>{window.bmCalm=()=>!!still;const beat=1000/bmWellOf(pass).hz, F=[], S=[];
    for(let k=0;k<12;k++){t=5000+beat*k/12;S.push(bmSqueeze(pass,0));g.setTransform(1,0,0,1,0,0);g.fillStyle='#14161c';g.fillRect(0,0,120,120);
     bmDrawWell(g,60,{b:'Heart',y:60,pass:pass},1);const d=g.getImageData(24,24,72,72).data,o=[];for(let i=0;i<d.length;i+=4)o.push((d[i]+d[i+1]+d[i+2])/3);F.push(o);}
    let n=0;for(let i=0;i<F[0].length;i++){let a=255,b=0;for(const f of F){if(f[i]<a)a=f[i];if(f[i]>b)b=f[i];}if(b-a>60)n++;}
    return {px:Math.round(100*n/F[0].length),pull:+(Math.max(...S)-Math.min(...S)).toFixed(2)};};
   const o={loose:swing(.6),tight:swing(.1),still:swing(.4,1),open:bmSqueeze(.9,0)}; window.bmCalm=calm; delete performance.now; return o;});
  ok(!!sq&&sq.loose.pull>.95&&sq.tight.pull>.95&&sq.loose.px>=20&&sq.tight.px>=20,'BG15: '+tag+'a pinched centre squeezes and lets go, by enough to see: '+JSON.stringify(sq));
  ok(!!sq&&sq.still.pull===0&&sq.still.px===0&&sq.open===0,'BG15: '+tag+'an open centre and a still body do not squeeze');}
  await pg.evaluate(()=>{BM.ov.on.addr=1;window.__hand(null);});
  const man=await pg.evaluate(()=>{const s=bmW2S(44.5,70),d=BM.sctx.getImageData(Math.round(s[0]*BM.dpr),Math.round(s[1]*BM.dpr),1,1).data;
   return {a:d[3],limb:typeof bmLimb};});
  if(twin){ /* CHANGED 24 December, owner ruling */ /* "too black... about 20% brighter or more transparent": 48 percent black, where 60 was */
   const q=await pg.evaluate(()=>[0,1].map(v=>{const s=bmW2S(44.5+bmVX(v),70),d=BM.sctx.getImageData(Math.round(s[0]*BM.dpr),Math.round(s[1]*BM.dpr),1,1).data;
    return {black:Math.max(d[0],d[1],d[2])<=20,a:d[3]};}));
   ok(q.every(b=>b.black&&Math.abs(b.a-122)<=4),'BG7: '+tag+'each body is 48 percent black, '+JSON.stringify(q));}
  else ok(Math.abs(man.a-217)<=4,'BG7: '+tag+'the body is 85 percent black, alpha '+man.a);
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
  if(twin){ /* CHANGED 24 December, owner ruling */
   const two=await pg.evaluate(async()=>{const w=()=>new Promise(q=>setTimeout(q,500)), box=()=>[...document.querySelectorAll('#bmsv .pm-vec path')].map(p=>{const r=p.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width)];});
    const lit=()=>{const seq=[],was=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t){if(/^(FRONT|BACK|Front|Back)$/.test(t))seq.push([t.toLowerCase(),this.fillStyle]);return was.apply(this,arguments);};
     BM.dirty=true;bmDraw(.016);CanvasRenderingContext2D.prototype.fillText=was;const own=seq.filter(a=>a[0]===BM.face),other=seq.filter(a=>a[0]!==BM.face);return {own:own.map(a=>a[1])[0],other:other.map(a=>a[1])[0]};};
    const o={a:box(),la:lit()}; document.querySelector('[data-bmface="back"]').click(); await w(); o.b=box();o.lb=lit(); document.querySelector('[data-bmface="front"]').click(); await w(); return o;});
   ok(rail.f0==='front'&&rail.v0==='front'&&rail.f1==='back'&&rail.v1==='back'&&rail.f2==='front'&&two.a.length===2&&JSON.stringify(two.a)===JSON.stringify(two.b),'BG8: '+tag+'it turns the list, and both figures stay where they stand, '+JSON.stringify([rail,two.a,two.b]));
   ok(two.la.own&&two.la.own!==two.la.other&&two.lb.own===two.la.own&&two.lb.other===two.la.other,'BG8: '+tag+'the figure the list is on is the one whose name is lit, '+JSON.stringify([two.la,two.lb]));}
  else ok(rail.f0==='front'&&rail.v0==='front'&&rail.f1==='back'&&rail.v1==='back'&&Math.abs(rail.dx)<=1&&rail.f2==='front','BG8: '+tag+'it turns the figure and the list together, '+JSON.stringify(rail));
  const ov=await pg.evaluate(()=>{const k=[...document.querySelectorAll('#bmov [data-bmov]')];
   return {keys:k.map(e=>e.getAttribute('data-bmov')).join(),on:k.filter(e=>e.getAttribute('aria-pressed')==='true').map(e=>e.getAttribute('data-bmov')).join(),
    bare:k.filter(e=>!e.getAttribute('data-tip')&&!e.getAttribute('data-tip-t')).length,eye:!!document.querySelector('#bmeye'),heat:BM.ov.on.heat,
    top:[...document.querySelectorAll('.bm-top')].some(e=>e.getClientRects().length>0)};});
  /* CHANGED 22 December, owner ruling: the Pain row is gone */
  ok(ov.keys==='addr,npath,flow,nadi,mer,sab,cx,hy,sup,masks' /* CHANGED 24 December, owner ruling: Body clean-up (Nerve paths is a row under Nodes) */&&ov.on==='addr,flow'&&(W<700||ov.bare===0),'BG9: '+tag+'the overlays, '+JSON.stringify(ov));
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
   /* CHANGED 24 December, owner ruling: on a desk both figures are drawn, so the near side of each is read on each */
   /* CHANGED 22 December, owner ruling: no node sits under a seat now, so none is excused, and each is read where it is drawn */
   /* a phone keeps the true points, so there alone the ones a seat covers are still excused */
   (BM.phone?[0]:[0,1]).forEach(V=>BMG.places.forEach(p=>{ if(!bmSolidOn(p,V))return;
     const w=typeof bmAt==='function'?bmAt(p,V):[bmPlaceX(p,V),p.y], c=bmW2S(w[0]+(BM.phone?0:bmVX(V)),w[1]), r=typeof bmNodeR==='function'&&p.sm?bmNodeR(p):bmMarkR(p), ringC=[], ringV=[], rndC=[], rndV=[];
     const held=Math.max(...p.ids.map(id=>BY[id].sq||0))>=.3;
     for(let k=0;k<24;k++){const t=k/24*Math.PI*2, co=Math.cos(t), si=Math.sin(t); let mc=0,mv=0;
       /* CHANGED 24 December, owner ruling: Body, rings and channels (a place that holds charge is read from its point out,
          its ring dimmed round it; a hollow one at its ring) */
       for(let q=held?0:r-1;q<=r+3;q+=.5){const s=at(c[0]+co*q,c[1]+si*q);mc=Math.max(mc,s.c);mv=Math.max(mv,s.v);}
       ringC.push(mc);ringV.push(mv);
       /* the surroundings are the figure, not the node or the seat next door */
     }
     /* RETARGETED 25 December, the refined figure: the surround is read at 96 angles, not the ring's 24. A node in the
        head cluster kept only 2 free samples of 24, so its "median" was the brighter of two pixels and a half pixel of
        re-centring turned it. Same radius, same neighbours excused, same bars. */
     for(let k=0;k<96;k++){const t=k/96*Math.PI*2, ex=c[0]+Math.cos(t)*(r+7), ey=c[1]+Math.sin(t)*(r+7);
       if(!BM.phone&&BMG.places.some(q=>{if(q===p||!bmSolidOn(q,V))return false;const u=bmAt(q,V),z=bmW2S(u[0]+bmVX(V),u[1]);return Math.hypot(ex-z[0],ey-z[1])<bmNodeR(q)+3;}))continue;
       const s=at(ex,ey);rndC.push(s.c);rndV.push(s.v);}
     /* a grey one is read against its own dark middle, which is what it is seen on where a lit channel or a wire runs behind it */
     if(!held){rndV.length=0;for(let k=0;k<24;k++){const t=k/24*Math.PI*2,q=Math.max(0,r-3.5);rndV.push(at(c[0]+Math.cos(t)*q,c[1]+Math.sin(t)*q).v);}}
     out.push({held:held,V:V,x:+p.x.toFixed(1),y:+p.y.toFixed(1),dc:Math.round(med(ringC)-med(rndC)),dv:Math.round(med(ringV)-med(rndV))});}));
   return out;});
  /* CHANGED 25 December, owner ruling: a place that holds nothing is "just a circle like the gray ones", so it is read by its
     brightness and has no colour to read; one that holds charge keeps both bars */
  const weak=px.filter(n=>n.held?n.dc<60||n.dv<80:n.dv<70);
  ok(px.length>30&&weak.length===0,'BG13: '+tag+'every near side node reads over its surroundings, '+weak.length+' weak of '+px.length+' '+JSON.stringify(weak.slice(0,30)));
  const ch=await pg.evaluate(async()=>{bmOvToggle('nadi');await new Promise(q=>setTimeout(q,500));
   const d=BM.ctx.getImageData(0,0,BM.cv.width,BM.cv.height).data;let ida=0,pin=0;
   for(let i=0;i<d.length;i+=4){if(d[i+3]<240)continue;const r=d[i],g=d[i+1],b=d[i+2];
     if(b>235&&r<80&&g>160&&g<215)ida++; if(r>235&&g>105&&g<155&&b<70)pin++;}
   bmOvToggle('nadi');return {ida,pin,z:+BM.pan[0].cam.z.toFixed(1)};});
  ok(ch.ida>(W<700?100:300)&&ch.pin>(W<700?100:300),'BG12: '+tag+'both strands at full colour over the glow, '+JSON.stringify(ch));
  ok(errs.length===0,tag+'no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 /* BG14 and BG15, owner ruling 22 December: "I don't want those circles hidden. Put the glow behind the circles." */
 for(const [W,H] of [[1920,1080],[1920,960],[1600,1000],[390,844],[360,780]]){
  const tag=W+'x'+H+': ';
  const {ctx,pg,errs}=await open(W,H,'reduce');
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>/Sofia/.test(x.nm)));setTab(TAB.ENERGY);});
  await pg.waitForTimeout(1500);
  for(const face of ['front','back']){
   await pg.evaluate(f=>bmSetFace(f),face); await pg.mouse.move(2,2); await pg.waitForTimeout(900);
   await pg.evaluate(()=>BM.sv.scrollIntoView({block:'center'})); await pg.waitForTimeout(300);
   const r=await pg.evaluate(()=>{
    /* CHANGED 24 December, owner ruling: both figures are drawn, the seats are the pills on the divider, and each node stands within 8 px of
       its true point, where it had room to be up to 56 px off round a seat on the one figure */
    const v=BM.face==='back'?1:0, cv=BM.cv.getBoundingClientRect();
    const N=BMG.places.filter(p=>bmSolidOn(p,v)).map(p=>{const w=bmAt(p,v), s=bmW2S(w[0]+bmVX(v),w[1]); return {p,x:s[0],y:s[1],o:bmNodeR(p)};});
    const C=Object.values(BM.pills||{});
    let onSeat=0,onNode=0,off=0,press=0;const bad=[];
    N.forEach((a,i)=>{
     if(C.some(c=>Math.hypot(a.x-Math.max(c.x,Math.min(a.x,c.x+c.w)),a.y-Math.max(c.y,Math.min(a.y,c.y+c.h)))<a.o+1)){onSeat++;bad.push(['seat',+a.p.x.toFixed(1),+a.p.y.toFixed(1)]);}
     /* no node hides another: neither centre lies under the other's circle */
     const hid=N.filter((b,j)=>j!==i&&Math.hypot(a.x-b.x,a.y-b.y)<Math.max(a.o,b.o)-.5);
     if(hid.length){onNode++;bad.push(['node',+a.p.x.toFixed(1),+a.p.y.toFixed(1),+Math.hypot(a.x-hid[0].x,a.y-hid[0].y).toFixed(1),+a.o.toFixed(1),+hid[0].o.toFixed(1)]);}
     const w=bmS2W(a.x,a.y,bmPv(v));
     if(!bmIn(BMG,v,w[0]-bmVX(v),w[1]))off++;
     const top=document.elementFromPoint(cv.left+a.x,cv.top+a.y), pick=bmPick(a.x,a.y);
     if((top&&top.closest('.bm-sp'))||pick.place!==a.p)press++;});
    return {n:N.length,pills:C.length,onSeat,onNode,off,press,bad:bad.slice(0,4),far:+Math.max(...N.map(a=>{const t=bmW2S(bmPlaceX(a.p,v)+bmVX(v),a.p.y);return Math.hypot(a.x-t[0],a.y-t[1]);})).toFixed(1)};});
   ok(r.n>(face==='front'?80:10)&&r.pills===7&&r.onSeat===0,'BG14: '+tag+face+', no node is under a seat, '+r.onSeat+' of '+r.n+' are '+JSON.stringify(r.bad));
   ok(r.onNode===0,'BG14: '+tag+face+', no node hides another, '+r.onNode+' of '+r.n+' do '+JSON.stringify(r.bad));
   ok(r.press===0,'BG14: '+tag+face+', a press on each node takes that node, '+r.press+' of '+r.n+' do not');
   ok(r.off===0&&r.far<=8,'BG14: '+tag+face+', each node is on the body and within 8 px of its true place, '+r.off+' off it, the farthest '+r.far+' px');}
  const order=await pg.evaluate(async()=>{const seq=[], names=['bmHalo','bmDrawSpine','bmDrawNadi','bmDrawMer','bmDrawPoints','bmDrawAddr','bmSeatRing'], was={};
   if(!BM.ov.on.nadi)bmOvToggle('nadi'); if(!BM.ov.on.mer)bmOvToggle('mer');
   await new Promise(q=>setTimeout(q,500));
   names.forEach(n=>{was[n]=window[n];window[n]=function(){seq.push(n);return was[n].apply(this,arguments);};});
   BM.dirty=true; bmDraw(0.016); names.forEach(n=>{window[n]=was[n];}); return seq;});
  const lastGlow=order.lastIndexOf('bmHalo'), rest=[...(W<700?[]:['bmDrawSpine']),'bmDrawNadi','bmDrawMer','bmDrawPoints','bmDrawAddr','bmSeatRing'].map(n=>order.indexOf(n));
  /* CHANGED 24 December, owner ruling: the desk draws its channels and seats by other functions, each still after every glow */
  ok(W<700?order.indexOf('bmHalo')===0&&rest.every(i=>i>lastGlow):order.indexOf('bmHalo')<0&&order.indexOf('bmDrawAddr')>=0,'BG15: '+tag+'every glow is down before any line or circle, '+JSON.stringify(order));
  ok(errs.length===0,tag+'no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 /* motion */
 for(const motion of ['no-preference','reduce']){
  const {ctx,pg}=await open(1600,1000,motion);
  await pg.evaluate(PROBE); await pg.evaluate(()=>{BM.ov.on.addr=0;});
  const range=async v=>{await pg.evaluate(v=>window.__hand(v),v);await pg.waitForTimeout(300);
   /* CHANGED 24 December, owner ruling: the seat is in its pill on the divider, so its light is read round its disc there */
   const a=[];for(let i=0;i<12;i++){a.push(await pg.evaluate(()=>{const q=BM.pills.heart,S=BM.dpr,dx=q.x+20,dy=q.y+q.h/2;
     const d=BM.ctx.getImageData(Math.round((dx-30)*S),Math.round((dy-14)*S),Math.round(8*S),Math.round(8*S)).data;let t=0;for(let i=0;i<d.length;i+=4)t+=(d[i]+d[i+1]+d[i+2])/3*d[i+3]/255;return t/(d.length/4);}));await pg.waitForTimeout(420);}
   return Math.max(...a)-Math.min(...a);};
  const op=await range(.95), mo=await range(.5);
  /* CHANGED 2 January, owner: "no glow" in the centre, so nothing there breathes in either motion setting */
  ok(op<.5&&mo<.5,'BG6: '+motion+', nothing behind a name breathes, open '+op.toFixed(2)+', moderate '+mo.toFixed(2));
  await ctx.close();}
 /* THE LIMB POINTS LIGHT WITH LOAD, 25 December, his words: "Because right now they're gray." Read off the canvas at
    each diamond: coloured where the nerve that feeds it holds a charge, grey where it holds none. */
 {const {ctx,pg,errs}=await open(1920,1080,'reduce');
  const read=async who=>{await pg.evaluate(w=>{if(w)loadP(PEOPLE.findIndex(x=>x.nm===w));else{pNew('Empty record');loadProfile(CURP);}setTab(TAB.ENERGY);render();},who);
   await pg.waitForTimeout(1500); await pg.mouse.move(2,2); await pg.waitForTimeout(400);
   return pg.evaluate(()=>{BM.dirty=true;bmDraw(.016);
    /* the diamonds alone, by the page's own drawing function, so no line or ring of the figure is read for one */
    const K=4, off=document.createElement('canvas'); off.width=BM.cv.width*K; off.height=BM.cv.height*K; const og=off.getContext('2d');
    og.setTransform(BM.dpr*K,0,0,BM.dpr*K,0,0); bmDrawLimbs(og,[0,1],{addr:1});
    const FEED={arm:[75],thigh:[1],groin:[18,31],lower:[14,17]};
    const group=q=>q.limb==='arm'?'arm':q.nm==='Vitapa'?'groin':/^(Lohitaksha|Urvi|Ani|Janu)$/.test(q.nm)?'thigh':'lower';
    return {n:NODES.length,all:limbPoints().length,pts:limbPoints().map(q=>{const v=q.face==='back'?1:0, s=bmLimbAt(q,v), S=BM.dpr;
     /* the diamond's box, four times its size: how much is painted in colour, and whether a point low and high inside it is */
     const rr=bmLimbR(), n=Math.ceil((rr+1)*S*K), box=(c,x,y,h)=>c.getImageData(Math.round(x-h),Math.round(y-h),2*h,2*h).data;
     const hue=(d,i)=>d[i+3]>60&&Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])>15;
     const b=box(og,s[0]*S*K,s[1]*S*K,n); let ink=0, col='';
     for(let i=0;i<b.length;i+=4)if(hue(b,i)){ink+=b[i+3]/255;col=col||[b[i],b[i+1],b[i+2]].join();}
     const px=f=>hue(box(og,s[0]*S*K,(s[1]+f*rr)*S*K,1),0);
     const lv=box(BM.ctx,s[0]*S,s[1]*S,Math.ceil(rr*S)); let shown=false;
     for(let i=0;i<lv.length;i+=4)if(hue(lv,i))shown=true;
     const tip=bmLimbTip(q).b, ids=FEED[group(q)], load=Math.max(...ids.map(i=>BY[i].sq||0));
     const top=ids.find(i=>(BY[i].sq||0)===load);
     return {g:group(q),load:+load.toFixed(3),ink:Math.round(ink),col,low:px(.55),high:px(-.45),shown,line:/Load from /.test(tip),named:!load||tip.indexOf(BY[top].k)>0,digit:/\d/.test(tip)};})};});};
  const by={}; for(const who of ['Gordon','Sofia','Wren','Abraham',null])by[who||'empty']=await read(who);
  const limbPoints_n=by.Gordon.all, lit=p=>p.ink>0, G=by.Gordon.pts, E=by.empty.pts, So=by.Sofia.pts;
  ok(G.length===limbPoints_n&&G.every(p=>p.load>0&&lit(p)&&p.shown),'BL1: for a loaded person every diamond takes a seat colour, '+G.filter(lit).length+' of '+G.length);
  ok(E.every(p=>p.load===0&&!lit(p)&&!p.line),'BL2: on an empty record every one is the grey outline with no load line, '+JSON.stringify(E.filter(p=>lit(p)||p.load||p.line)));
  ok(['Sofia','Wren','Abraham'].every(w=>by[w].pts.every(p=>(p.load>0)===lit(p))),'BL3: each diamond is coloured exactly where its nerve holds a charge, '+JSON.stringify(['Sofia','Wren','Abraham'].map(w=>by[w].pts.filter(lit).length)));
  /* it fills from the foot: at a load past 3 the low point is painted, and under 7 the high one is not */
  const mid=G.filter(p=>p.load>3&&p.load<7), thin=So.filter(p=>p.load>0&&p.load<1);
  ok(mid.length>0&&mid.every(p=>p.low&&!p.high)&&thin.length>0&&thin.every(p=>!p.low&&!p.high),'BL4: a diamond fills from the bottom to its load, '+JSON.stringify([mid.length,mid.filter(p=>p.low&&!p.high).length,thin.length,thin.filter(p=>!p.low&&!p.high).length]));
  ok(G.map(p=>p.col+p.ink).join()!==So.map(p=>p.col+p.ink).join()&&G.every((p,i)=>p.load<=So[i].load+1||p.ink>So[i].ink),'BL7: two people do not light the same, and more load fills more');
  ok(G.every(p=>p.line&&p.named&&!p.digit),'BL5: hover names the nerve and the pattern the load comes from, and prints no number, '+JSON.stringify(G.filter(p=>!(p.line&&p.named&&!p.digit)).map(p=>[p.g,p.line,p.named,p.digit]).slice(0,6)));
  ok(Object.values(by).every(r=>r.n===by.empty.n),'BL6: the address table is the same size with them lit');
  ok(errs.length===0,'BL: no page errors, '+errs.slice(0,3).join(' | '));
  await ctx.close();}
 await browser.close();
 console.log('===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
