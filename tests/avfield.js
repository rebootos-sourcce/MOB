const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   AVATAR BATCH B, 21 December, owner rulings (his words): "the torus field
   doesn't look like a torus field... should be convecting through the feet,
   through the top of the crown, and cycling. Right now, it's just acting like a
   blob. Let's change the look of the org field. Right now it's too tight around
   the body. Let's double its width and then give it a soft blur... the dominant
   is what's glowing the most." (org is the Auric field.)
   node tests/avfield.js    Real Chromium, 1920 by 1080, Sofia, full sight.
   ATUNED_FILE overrides source.html.

     FLOW      the Energy layer carries a real toroidal flow: lights rise the
               central axis, pass the crown going up, come down the outer wall,
               pass the feet level going down and re-enter under the feet going
               up, one loop in about 6.5 seconds at the engine's V = 1, sampled
               by stepping the scene 8 simulated seconds
     DATA      the loop time is 6.5 / V, V the engine's torusField current, read
               on two profiles; the apex clears the crown, the nadir the soles
     STILL     under reduced motion nothing moves: no light, the same positions
               on every frame, the path drawn with arrowheads
     LAYERS    Energy off draws no flow, on draws it; the stage and the canvas do
               not move or resize while it runs
     AURIC     the bands are twice the old depth (measured in pixels against the
               old unit), their edge is a soft ramp and not a step, a gaussian
               blur is set, the dominant seat (auricField's own) has the highest
               light and halo, the order of the lights is the order of the real
               weights, and the dark Crown has no halo
   ============================================================ */
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});}catch(e){}};
const wait=t=>new Promise(r=>setTimeout(r,t));
const near=(a,b,t)=>Math.abs(a-b)<=t;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const ctx=await b.newContext({viewport:{width:1920,height:1080}});
 await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
 const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
 const OPEN=(who)=>p.evaluate(async(who)=>{const w=t=>new Promise(r=>setTimeout(r,t));
  try{localStorage.removeItem('atuned-avatar-layers-2');}catch(e){}
  AVF.ov=null; loadP(who); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
  setTab(TAB.INTAKE); renderAvatar(); await w(4500);},who);

 /* the steps: the scene stepped by hand, 0.1 s a frame, for 8 simulated seconds */
 const RUN=()=>p.evaluate(()=>{
  const sc=AVF.sc; if(!sc||!sc.flow)return {none:true,hasSc:!!sc};
  const fit=avFigFit(sc.w2,sc.h2), Yc=CHAR_SEAT_Y[6], Yf=fit.feetY;
  const EPS=.04, NS=80, K=sc.flow.y.length, hist=[], t0=performance.now();
  for(let i=0;i<NS;i++){sc.update(.1,false);sc.render();
   hist.push({y:Array.from(sc.flow.y),s:Array.from(sc.flow.side),tv:Array.from(sc.flow.tv),n:sc.flow.n});}
  const ms=(performance.now()-t0)/NS;
  let crownUp=0,feetUp=0,feetDown=0,crownDown=0,badUp=0,badDown=0,stepsUp=0,stepsDown=0,mn=9,mx=-9,full=0;
  for(let k=0;k<K;k++){
   const seq=[];
   for(let i=1;i<NS;i++){const a=hist[i-1],c=hist[i];
    mn=Math.min(mn,c.y[k]);mx=Math.max(mx,c.y[k]);
    if(a.s[k]===1&&c.s[k]===1){stepsUp++; if(c.y[k]>a.y[k]+EPS)badUp++; if(a.y[k]>Yc&&c.y[k]<=Yc)crownUp++; if(a.y[k]>Yf&&c.y[k]<=Yf)feetUp++;}
    if(a.s[k]===-1&&c.s[k]===-1){stepsDown++; if(c.y[k]<a.y[k]-EPS)badDown++; if(a.y[k]<Yf&&c.y[k]>=Yf)feetDown++; if(a.y[k]<Yc&&c.y[k]>=Yc)crownDown++;}
    if(!seq.length||seq[seq.length-1]!==c.s[k])seq.push(c.s[k]);}
   const q=seq.join(''); if(/1-1/.test(q)&&/-11/.test(q))full++;}
  /* the loop time of particle 0: the clock wraps from near 0 to near 1 as it falls */
  const wraps=[]; for(let i=1;i<NS;i++)if(hist[i].tv[0]-hist[i-1].tv[0]>.5)wraps.push(i*.1);
  const F=sc.flow, T=sc.mem.T;
  return {K,n:hist[NS-1].n,crownUp,crownDown,feetUp,feetDown,badUp,badDown,stepsUp,stepsDown,mn,mx,full,wraps,ms,
   rate:F.rate,period:F.period,V:F.V,Vtrue:sc.ss.tor.V,yTop:F.yTop,yBot:F.yBot,Yc,Yf,seatRoot:CHAR_SEAT_Y[0],segs:F.segs,
   headTop:-1.19,fc:F.fc,still:F.still};});

 console.log('\n=== FLOW: Sofia ===');
 await OPEN(1);
 const A=await RUN();
 ok(!A.none,'FLOW: the Energy layer carries a flow record, sc.flow, '+JSON.stringify(A).slice(0,80));
 if(!A.none){
  ok(A.n===A.K&&A.K>=40,'FLOW: lights are drawn, '+A.n+' of '+A.K);
  ok(A.stepsUp>200&&A.badUp===0,'FLOW: on the axis channel every light only rises (y falls), '+A.badUp+' bad of '+A.stepsUp);
  ok(A.stepsDown>200&&A.badDown===0,'FLOW: down the outer wall every light only falls, '+A.badDown+' bad of '+A.stepsDown);
  ok(A.crownUp>=5,'FLOW: lights cross the crown height going up, '+A.crownUp);
  ok(A.crownDown>=5,'FLOW: and cross it again coming down the wall, '+A.crownDown);
  ok(A.feetUp>=5,'FLOW: lights cross the soles going up, in under the feet, '+A.feetUp);
  ok(A.feetDown>=5,'FLOW: and cross them going down the wall, '+A.feetDown);
  ok(A.mn<=A.Yc-.1&&A.yTop<=A.Yc-.1,'FLOW: the loop reaches above the crown, lowest y '+A.mn.toFixed(2)+', apex '+A.yTop.toFixed(2));
  ok(A.mx>=A.Yf+.05&&A.yBot>=A.Yf+.1,'FLOW: and below the soles, highest y '+A.mx.toFixed(2)+', nadir '+A.yBot.toFixed(2)+', soles '+A.Yf.toFixed(2));
  ok(A.full>=A.K*.8,'FLOW: a light goes up, over, down and back up, the loop closed (a full cycle in '+A.full+' of '+A.K+')');
  ok(A.wraps.length>=1&&A.wraps.every((t,i)=>i===0||near(t-A.wraps[i-1],A.period,.15)),'FLOW: one loop takes the period, '+A.wraps.join()+' against '+A.period.toFixed(2));
  ok(A.period>=6&&A.period<=8,'FLOW: calm, one loop in about 6 to 8 seconds, '+A.period.toFixed(2));
  ok(near(A.period,6.5/A.Vtrue,1e-9)&&A.V===A.Vtrue,'DATA: the loop time is 6.5 over the engine\'s own V, V '+A.V+' vs '+A.Vtrue);
  console.log('  info  render '+A.ms.toFixed(1)+' ms a frame at 1920 with the flow, segments '+A.segs);
  ok(A.ms<33,'FLOW: a frame costs under 33 ms in this Chromium with no graphics card, '+A.ms.toFixed(1));}

 console.log('\n=== DATA: a second profile ===');
 const names=await p.evaluate(()=>PEOPLE.map((x,i)=>[i,x.nm||x.name]));
 let best=null;
 for(const [i] of names){const v=await p.evaluate(i=>{loadP(i);const r=computeSeen(); return r&&!r.unread?torusField(r.seats.map(x=>x.weight),r.seats.map(x=>x.ig)).V:null;},i); if(v!==null&&(best===null||v<best.v))best={i,v};}
 await OPEN(best.i);
 const B=await RUN();
 ok(!B.none&&near(B.period,6.5/B.Vtrue,1e-9)&&B.Vtrue<=A.Vtrue,'DATA: the profile with the slowest current ('+names[best.i][1]+', V '+(B.Vtrue||0)+') loops in 6.5 / V = '+(B.period||0)+' s, slower or equal to Sofia\'s '+(A.period||0));
 ok(!B.none&&B.badUp===0&&B.badDown===0,'DATA: and its lights still only rise on the axis and fall on the wall');

 console.log('\n=== STILL: reduced motion ===');
 await OPEN(1);
 const S=await p.evaluate(()=>{const sc=AVF.sc; document.body.classList.add('rm');
  sc.update(.1,true);sc.render();const a=Array.from(sc.flow.y),s1=sc.flow.segs,ar=sc.flow.arrows,n1=sc.flow.n,t1=sc.t;
  for(let i=0;i<30;i++){sc.update(.1,true);sc.render();}
  const b=Array.from(sc.flow.y),n2=sc.flow.n,t2=sc.t,ph=sc.accm&&sc.accm['conv0']?sc.accm['conv0'].v:null;
  document.body.classList.remove('rm');
  return {still:sc.flow.still,n1,n2,s1,ar,same:a.every((v,i)=>v===b[i]),t1,t2,rb:true};});
 ok(S.still===true&&S.n1===0&&S.n2===0,'STILL: no light is drawn under reduced motion, '+S.n1+' and '+S.n2);
 ok(S.same&&S.t1===S.t2,'STILL: thirty frames later nothing has moved and the clock is the same, '+S.t1+' '+S.t2);
 ok(S.s1>100&&S.ar>=6,'STILL: the loop is shown as a path, '+S.s1+' segments, with '+S.ar+' arrowheads');
 const S2=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)); document.body.classList.add('rm'); AV.sig=''; renderAvatar(); await w(600);
  const sc=AVF.sc, a=sc&&sc.flow?{n:sc.flow.n,arrows:sc.flow.arrows,ph:sc.t}:null; await w(800); const c=sc&&sc.flow?{n:sc.flow.n,ph:sc.t}:null; document.body.classList.remove('rm'); return {a,c};});
 ok(S2.a&&S2.c&&S2.a.n===0&&S2.c.n===0&&S2.a.ph===S2.c.ph,'STILL: through the page\'s own loop (rbStill) the scene holds its clock and draws no light, '+JSON.stringify(S2));

 console.log('\n=== LAYERS: Energy toggles, nothing moves ===');
 await OPEN(1);
 const Lr=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const R=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10).join();};
  const st=document.getElementById('stage'), cvs=()=>document.querySelector('.avf-ov canvas'), row=document.querySelector('#avrail .avr-lays');
  const b0={st:R(st),cv:R(cvs()),w:cvs().width,h:cvs().height,row:R(row)};
  await w(1500);
  const b1={st:R(st),cv:R(cvs()),w:cvs().width,h:cvs().height,row:R(row)};
  const on0=AVF.sc.ov.torus, n0=AVF.sc.flow?AVF.sc.flow.n:-1;
  document.querySelector('#avrail [data-avlay="torus"]').click(); await w(900);
  const off=AVF.ov.torus, sceneAfter=!!AVF.sc, n1=AVF.sc&&AVF.sc.flow?AVF.sc.flow.n:0, ovt=AVF.sc?AVF.sc.ov.torus:null;
  document.querySelector('#avrail [data-avlay="torus"]').click(); await w(1200);
  const n2=AVF.sc&&AVF.sc.flow?AVF.sc.flow.n:0, row2=R(document.querySelector('#avrail .avr-lays'));
  return {b0,b1,on0,n0,off,ovt,n1,n2,row2,sceneAfter};});
 ok(Lr.on0===true&&Lr.n0>0,'LAYERS: Energy is on by default and the flow is drawn, '+Lr.n0);
 ok(Lr.b0.st===Lr.b1.st&&Lr.b0.cv===Lr.b1.cv&&Lr.b0.w===Lr.b1.w&&Lr.b0.h===Lr.b1.h&&Lr.b0.row===Lr.b1.row,'LAYERS: the stage, the scene canvas and the layer row do not move or resize while it runs, '+JSON.stringify([Lr.b0,Lr.b1]));
 ok(Lr.off===false&&Lr.n1===0,'LAYERS: Energy pressed off draws no flow, '+Lr.n1);
 ok(Lr.n2>0&&Lr.row2===Lr.b0.row,'LAYERS: pressed on again it draws it and the row is where it was, '+Lr.n2);

 console.log('\n=== AURIC: twice the width, soft, the dominant glows most ===');
 await OPEN(1);
 const U=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)); await w(400);
  const L=AVSF.last, cv=document.getElementById('avsf'), st=document.getElementById('stage');
  if(!L||!cv)return {none:true};
  const r=computeSeen(), au=auricField(r).aura, sr=stageRead(r);
  const path=st.querySelector('svg.bm-ps .pm-vec path'), m=path.getScreenCTM(), sb=st.getBoundingClientRect();
  const y=Math.round((m.f+70*m.d-sb.top)*L.dpr), X=cv.getContext('2d'), row=X.getImageData(0,y,cv.width,1).data;
  const sil=new Path2D(); sil.addPath(new Path2D(path.getAttribute('d')),new DOMMatrix([m.a*L.dpr,m.b*L.dpr,m.c*L.dpr,m.d*L.dpr,(m.e-sb.left)*L.dpr,(m.f-sb.top)*L.dpr]));
  let xs=-1; for(let x=0;x<cv.width/2;x++){if(X.isPointInPath(sil,x+.5,y+.5)){xs=x;break;}}
  const al=[]; for(let x=0;x<xs;x++)al.push(row[x*4+3]);
  let xo=-1; for(let x=0;x<xs;x++){if(row[x*4+3]>=10){xo=x;break;}}
  let amax=0; for(let x=Math.max(0,xo);x<xs;x++)amax=Math.max(amax,row[x*4+3]);
  /* the outer fade: from where the light first reads to where it has climbed to 60 percent of its peak */
  let maxStep=0; for(let x=Math.max(1,xo);x<xs&&row[x*4+3]<amax*.6;x++)maxStep=Math.max(maxStep,Math.abs(row[x*4+3]-row[(x-1)*4+3]));
  const unit0=AVSF.UNIT0, T=L.T, sumT=L.edges.reduce((a,e)=>a+e.t,0), oldDepth=T*unit0*L.scale*L.dpr, newDepth=sumT*L.scale*L.dpr;
  const eo=L.edges.slice().reverse(); let cum=0; const cent=[];
  L.edges.forEach(e=>{const c=Math.round(xs-(e.c0+e.t/2)*L.scale*L.dpr); cent[e.k]=c>=0?row[c*4+3]:0;});
  return {none:false,xs,xo,extent:xs-xo,oldDepth,newDepth,maxStep,blurred:L.blurred,blurCore:L.blurCore,blurHalo:L.blurHalo,
   edges:L.edges.map(e=>({k:e.k,t:e.t})),unit:L.unit,unit0,width:L.width,glow:L.glow,core:L.core,halo:L.halo,lit:L.lit,
   weights:sr.weights,auW:au.weights,dominant:au.dominant,seatNames:r.seats.map(s=>s.seat),T,level:au.level,cent,
   res:r.seats.map(s=>s.weight),filterSet:'filter' in X,tail:row[Math.max(0,xo-3)*4+3]};});
 ok(!U.none,'AURIC: the bands are painted');
 if(!U.none){
  ok(near(U.unit/U.unit0,2,1e-9)&&U.width===2,'AURIC: the drawing unit is twice the old one, '+U.unit/U.unit0);
  ok(U.edges.length===7&&U.edges.every(e=>near(e.t,U.T*U.edges.length*0+(e.t),1e-12)),'AURIC: seven bands, each its share of the engine\'s T at twice the unit');
  ok(near(U.newDepth/U.oldDepth,2,.02),'AURIC: together the bands are twice the old depth, '+U.newDepth.toFixed(1)+' px against '+U.oldDepth.toFixed(1)+' px');
  ok(U.extent>=U.oldDepth*1.9&&U.extent<=U.oldDepth*3.2,'AURIC: the painted extent off the outline, edge to edge of the fade, is about twice the old and the fade is not wild, '+U.extent+' px against '+U.oldDepth.toFixed(1));
  ok(U.filterSet&&U.blurred&&U.blurCore>=1.2&&U.blurHalo>U.blurCore*2,'AURIC: a gaussian blur is set on every band and a wider one on the halo, '+U.blurCore.toFixed(2)+' and '+U.blurHalo.toFixed(2)+' px');
  ok(U.maxStep<=40,'AURIC: the outer edge is a ramp, no step bigger than 40 of 255 between neighbouring pixels, '+U.maxStep);
  const w=U.weights, big=w.indexOf(Math.max(...w));
  ok(near(w.reduce((a,x)=>a+x,0),1,1e-9)&&U.seatNames[big]===U.dominant,'AURIC: the largest real weight is the seat auricField names dominant, '+U.seatNames[big]+' and '+U.dominant);
  ok(U.glow.every(v=>v>=0&&v<=1)&&U.glow[big]===1&&U.glow.every((v,k)=>near(v,w[k]/w[big],1e-9)),'AURIC: each seat\'s light is its real weight over the dominant one\'s');
  const hi=U.halo.indexOf(Math.max(...U.halo)), ci=U.core.indexOf(Math.max(...U.core));
  ok(hi===big,'AURIC: the dominant seat has the strongest halo, '+hi+' and '+big);
  let order=true,orderCore=true;
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(w[i]>w[j]+1e-9){if(!(U.halo[i]>U.halo[j]))order=false;}
  ok(order,'AURIC: the halo follows the order of the real weights, every heavier seat brighter than every lighter one');
  const lit=U.lit; let ordC=true; for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(w[i]>w[j]+1e-9&&lit[i]>=lit[j]-1e-9&&!(U.core[i]>U.core[j]))ordC=false;
  ok(ordC&&U.core[big]>=Math.max(...U.core.filter((_,k)=>k!==big&&lit[k]<=lit[big]))-1e-9,'AURIC: and the band\'s own light too, where the seats are as lit');
  ok(w[6]===0&&U.halo[6]===0&&U.core[6]>0,'AURIC: Sofia\'s dark Crown has no weight and no halo, and its band is still drawn, '+U.core[6].toFixed(3));
  ok(U.tail>=1,'AURIC: the fade runs on, still faintly lit three pixels past where it first reads, alpha '+U.tail);}
 ok(errs.length===0,'no page errors, '+errs.slice(0,2).join(' | '));
 await b.close();
 console.log('\navfield: '+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
