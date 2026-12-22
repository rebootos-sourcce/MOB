const {chromium}=require('playwright');const path=require('path');
/* CHANGED 22 December, owner ruling: round 3 torus and Aura E */
/* Round 3 (22 December, "Yes to both"): the Energy layer's torus and the Auric field are the art director's round 3 drawing, AVX in
   ui/avstagefx.js: a smooth flux surface of meridians only (32 of 96 on the outer shell, 16 and 8 on the inner two, no latitude rings),
   pulses out of the crown, down the wall, back at the feet and up the spine, a soft echo wobble at the engine's real distortion; and an
   iridescent device pixel edge hugging the silhouette with volumetric shells as fading echoes, grain, one half resolution bloom.
   Every assertion below that read batch B's sc.flow or its five bands now reads AVX; the rulings they hold are unchanged and each
   retargeted block says so. */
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
  setTab(TAB.INTAKE); renderAvatar(); await w(4500); if(typeof AVX!=='undefined')AVX.gov=0;},who);
 const ANA=await p.evaluate(()=>PEOPLE.findIndex(x=>(x.nm||x.name)==='Ana'));

 /* the steps: the scene stepped by hand, 0.1 s a frame, for 14 simulated seconds */
 const RUN=()=>p.evaluate(()=>{
  const F=AVX.flow; if(!F||!AVX.tor)return {none:true,hasTor:!!AVX.tor};
  const G=AVX.geo, Yc=CHAR_SEAT_Y[6], Yf=G.feetY;
  AVX.gov=2;   /* timed at the governor's last level, the worst a slow machine is held to; the shipped drawing at level 0 is dearer in software */
  const EPS=.04, NS=140, hist=[], t0=performance.now();
  for(let i=0;i<NS;i++){AVX.step(.1);const f=AVX.flow;hist.push({y:Array.from(f.y),s:Array.from(f.side),tv:Array.from(f.tv),n:f.n,clock:f.clock,t:f.t});}
  const ms=(performance.now()-t0)/NS, K=hist[0].y.length; AVX.gov=0; AVX.step(.01);
  let crownUp=0,feetUp=0,feetDown=0,crownDown=0,badUp=0,badDown=0,stepsUp=0,stepsDown=0,mn=9,mx=-9,full=0;
  for(let k=0;k<K;k++){
   const seq=[];
   for(let i=1;i<NS;i++){const a=hist[i-1],c=hist[i];
    mn=Math.min(mn,c.y[k]);mx=Math.max(mx,c.y[k]);
    if(a.s[k]===1&&c.s[k]===1){stepsUp++; if(c.y[k]>a.y[k]+EPS)badUp++; if(a.y[k]>Yc&&c.y[k]<=Yc)crownUp++; if(a.y[k]>Yf&&c.y[k]<=Yf)feetUp++;}
    if(a.s[k]===-1&&c.s[k]===-1){stepsDown++; if(c.y[k]<a.y[k]-EPS)badDown++; if(a.y[k]<Yf&&c.y[k]>=Yf)feetDown++; if(a.y[k]<Yc&&c.y[k]>=Yc)crownDown++;}
    if(!seq.length||seq[seq.length-1]!==c.s[k])seq.push(c.s[k]);}
   const q=seq.join(''); if(/1-1/.test(q)&&/-11/.test(q))full++;}
  /* the pulse clock leaves the crown once a loop: it wraps from near 1 to near 0 */
  const wraps=[]; for(let i=1;i<NS;i++)if(hist[i].clock<hist[i-1].clock-.5)wraps.push(hist[i].t);
  const r=computeSeen(), Vtrue=torusField(r.seats.map(x=>x.weight),r.seats.map(x=>x.ig)).V;
  return {K,n:hist[NS-1].n,crownUp,crownDown,feetUp,feetDown,badUp,badDown,stepsUp,stepsDown,mn,mx,full,wraps,ms,
   period:F.period,V:F.V,Vtrue,yTop:F.yTop,yBot:F.yBot,Yc,Yf,stat:AVX.stat};});

 console.log('\n=== FLOW: Sofia ===');
 await OPEN(1);
 const A=await RUN();
 ok(!A.none,'FLOW: the Energy layer carries a flow record, AVX.flow, '+JSON.stringify(A).slice(0,80));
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
  ok(A.full>=A.K*.95,'FLOW: a light goes down the wall, in under the feet, up the spine and out at the crown, the loop closed (a full cycle in '+A.full+' of '+A.K+')');
  ok(A.wraps.length>=2&&A.wraps.every((t,i)=>i===0||near(t-A.wraps[i-1],A.period,.15)),'FLOW: a pulse leaves the crown once a loop, one loop takes the period, '+A.wraps.map(x=>x.toFixed(1)).join()+' against '+A.period.toFixed(2));
  ok(A.period>=6&&A.period<=8,'FLOW: calm, one loop in about 6 to 8 seconds, '+A.period.toFixed(2));
  ok(near(A.period,6.5/A.Vtrue,1e-9)&&A.V===A.Vtrue,'DATA: the loop time is 6.5 over the engine\'s own V, V '+A.V+' vs '+A.Vtrue);
  console.log('  info  render '+A.ms.toFixed(1)+' ms a frame at 1920 with the flow, governor level '+A.stat.gov);
  ok(A.ms<33,'FLOW: a frame costs under 33 ms in this Chromium with no graphics card, at the governor\'s last level, '+A.ms.toFixed(1));
  /* the torus is meridians and only meridians: 32 of 96 on the outer shell, 16 and 8 inside, and no latitude ring is drawn */
  ok(A.stat.meridians.join()==='32,16,8'&&A.stat.rings===0,'TORUS: 32 of 96 meridians on the outer shell, 16 and 8 on the inner two, '+A.stat.meridians.join()+', rings '+A.stat.rings);}
 const LAT=await p.evaluate(()=>{
  /* every line a frame strokes, counted as it is drawn. A meridian is drawn once, down the surface, so 56 meridians (32, 16 and 8) of
     99 segments is the most a clear chain can draw; a latitude ring would add to it, and the echoes add only where torusField reports turbulence */
  const P=CanvasRenderingContext2D.prototype, lt=P.lineTo; let n=0;
  P.lineTo=function(x,y){n++;return lt.call(this,x,y);};
  try{AVX.step(.05);}finally{P.lineTo=lt;}
  return {n,max:(AVX.J-1)*(32+16+8),echoes:AVX.stat.echoes};});
 ok(LAT.n>1500&&LAT.echoes===0&&LAT.n<=LAT.max,'TORUS: no latitude ring is drawn, a clear chain strokes '+LAT.n+' segments and no more than its 56 meridians allow, '+LAT.max);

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
 const S=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)); document.body.classList.add('rm'); AV.sig=''; renderAvatar(); await w(700);
  const hash=()=>{let h=0;for(const id of ['avsf','avnf']){const c=document.getElementById(id),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=0;i<d.length;i+=97)h=(h*31+d[i])|0;}return h;};
  const f0=AVX.flow, o0={still:AVX.still,running:AVX.running,n:f0.n,arrows:f0.arrows,t:AVX.t,h:hash()};
  for(let i=0;i<30;i++)AVX.step(.1);   /* the gate's hand on the clock: a still scene does not move */
  const o1={t:AVX.t===undefined?0:0,h:hash(),n:AVX.flow.n};
  await w(900); const o2={h:hash(),n:AVX.flow.n,running:AVX.running,still:AVX.still};
  document.body.classList.remove('rm'); AV.sig=''; renderAvatar(); await w(500);
  return {o0,o1,o2,back:AVX.running};});
 ok(S.o0.still===true&&S.o0.n===0&&S.o2.n===0&&!S.o0.running,'STILL: no light is drawn under reduced motion and the loop is not running, '+JSON.stringify([S.o0.still,S.o0.n,S.o2.n,S.o0.running]));
 ok(S.o0.h===S.o1.h&&S.o1.h===S.o2.h,'STILL: thirty frames and a second later not one pixel has moved, '+S.o0.h+' '+S.o1.h+' '+S.o2.h);
 ok(S.o0.arrows>=6,'STILL: the loop is shown as a path with '+S.o0.arrows+' arrowheads');
 ok(S.back===true,'STILL: and the loop starts again when motion comes back');

 console.log('\n=== LAYERS: Energy toggles, nothing moves ===');
 await OPEN(1);
 const Lr=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const R=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10).join();};
  const st=document.getElementById('stage'), row=document.querySelector('#avrail .avr-lays'), cv=()=>document.getElementById('avnf'), bk=()=>document.getElementById('avsf');
  const lit=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>12)n++;return n;};
  const b0={st:R(st),cv:R(cv()),bk:R(bk()),w:cv().width,h:cv().height,row:R(row)};
  await w(1500);
  const b1={st:R(st),cv:R(cv()),bk:R(bk()),w:cv().width,h:cv().height,row:R(row)};
  const on0=!!AVX.tor, n0=AVX.flow?AVX.flow.n:-1, f0=lit(cv());
  document.querySelector('#avrail [data-avlay="torus"]').click(); await w(900);
  const off=AVF.ov.torus, n1=AVX.tor?1:0, f1=lit(cv());
  document.querySelector('#avrail [data-avlay="torus"]').click(); await w(1200);
  const n2=AVX.flow?AVX.flow.n:0, row2=R(document.querySelector('#avrail .avr-lays')), f2=lit(cv());
  return {b0,b1,on0,n0,off,n1,n2,row2,f0,f1,f2};});
 ok(Lr.on0===true&&Lr.n0>0,'LAYERS: Energy is on by default and the flow is drawn, '+Lr.n0);
 ok(Lr.b0.st===Lr.b1.st&&Lr.b0.cv===Lr.b1.cv&&Lr.b0.bk===Lr.b1.bk&&Lr.b0.w===Lr.b1.w&&Lr.b0.h===Lr.b1.h&&Lr.b0.row===Lr.b1.row,'LAYERS: the stage, the two field canvases and the layer row do not move or resize while it runs, '+JSON.stringify([Lr.b0,Lr.b1]));
 ok(Lr.off===false&&Lr.n1===0&&Lr.f1<Lr.f0*.5,'LAYERS: Energy pressed off draws no torus, '+Lr.n1+', lit '+Lr.f0+' to '+Lr.f1);
 ok(Lr.n2>0&&Lr.f2>Lr.f1*2&&Lr.row2===Lr.b0.row,'LAYERS: pressed on again it draws it and the row is where it was, '+Lr.n2+', lit '+Lr.f2);

 /* THE AURA, read off the canvas and the engine. Sofia: clear chain. Ana: distorted chain, Root the strongest. */
 const AURA=who=>p.evaluate(async(who)=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const st=document.getElementById('stage'), L=AVSF.last, cv=document.getElementById('avsf'), A=AVX.aur;
  if(!L||!cv||!A)return {none:true};
  AVX.step(.05);   /* one frame by hand, so the layers read are this scene's and not a governor rebuild's */
  const r=computeSeen(), au=auricField(r).aura, sr=stageRead(r), G=AVX.geo, dpr=G.dpr, SY=CHAR_SEAT_Y;
  const path=st.querySelector('svg.bm-ps .pm-vec path'), m=path.getScreenCTM(), sb=st.getBoundingClientRect();
  const y=Math.round((m.f+70*m.d-sb.top)*dpr), X=cv.getContext('2d'), row=X.getImageData(0,y,cv.width,1).data;
  const sil=new Path2D(); sil.addPath(new Path2D(path.getAttribute('d')),new DOMMatrix([m.a*dpr,m.b*dpr,m.c*dpr,m.d*dpr,(m.e-sb.left)*dpr,(m.f-sb.top)*dpr]));
  let xs=-1; for(let x=0;x<cv.width/2;x++){if(X.isPointInPath(sil,x+.5,y+.5)){xs=x;break;}}
  const R2=AURA_R*AVX.GAIN_REACH*G.k*dpr;
  /* the edge: where the row's brightest light stands, in pixels from the outline, and the fade past it */
  /* read off the aura's own two layers, the edge at device pixels and the shells, so the torus's lines never stand in for them */
  const cr=G.crop, ycss=y/dpr, al=(Bf,Gg,xd)=>{const wx=Math.round((xd/dpr-cr.x)*Gg.sx), wy=Math.round((ycss-cr.y)*Gg.sy); if(wx<0||wy<0||wx>=Gg.WW||wy>=Gg.WH)return 0; return Bf.d[(wy*Gg.WW+wx)*4+3];};
  let peakA=0,peakX=xs; for(let x=xs-1;x>=Math.max(0,xs-Math.round(R2*1.2));x--){const a=al(A.we,A.ge,x); if(a>peakA){peakA=a;peakX=x;}}
  const win=(a,b)=>{let mx=0;for(let x=Math.round(xs-b*R2);x<Math.round(xs-a*R2);x++)if(x>=0)mx=Math.max(mx,al(A.ws,A.gs,x));return mx;};
  const ks=A.ks, rowOf=k=>{let q=0,bd=1e9;for(let rr=0;rr<ks.geo.WH;rr++){const d=Math.abs(ks.geo.rowY[rr]-SY[k]);if(d<bd){bd=d;q=rr;}}return q;};
  /* the echo: the shells' pulse profile, peaks and their heights, at four moments */
  const peaks=[]; for(let i=0;i<5;i++){AVX.step(.3); const Ls=A.Ls, pk=[]; for(let n=2;n<Ls.length-2;n++)if(Ls[n]>Ls[n-1]&&Ls[n]>=Ls[n+1]&&Ls[n]>.05)pk.push([n/A.NL*1.3,Ls[n]]); peaks.push(pk);}
  let moved=0,faded=0,pairs=0;
  for(let i=1;i<peaks.length;i++)for(const a of peaks[i-1]){let bst=null;for(const c of peaks[i])if(c[0]>=a[0]-.02&&(!bst||c[0]-a[0]<bst[0]-a[0]))bst=c; if(bst&&bst[0]-a[0]<.25){pairs++; if(bst[0]>a[0])moved++; if(bst[1]<=a[1]+1e-6)faded++;}}
  let wobMax=0; for(let i=1;i<4;i++)for(const v of A.ks.wob[i])wobMax=Math.max(wobMax,Math.abs(v));
  const stat=AVX.stat;
  return {none:false,xs,peak:xs-peakX,peakA,near:win(0,.35),mid:win(.35,.65),far:win(.65,.97),R2,
   glow:L.glow,weights:sr.weights,auW:au.weights,dominant:au.dominant,seatNames:r.seats.map(s=>s.seat),level:au.level,
   domRow:ks.dgr[rowOf(au.weights.indexOf(Math.max(...au.weights)))],domMax:Math.max(...ks.dgr),boostDom:ks.boost[rowOf(au.weights.indexOf(Math.max(...au.weights)))],
   boost:SY.map((_,k)=>ks.boost[rowOf(k)]),dgr:SY.map((_,k)=>ks.dgr[rowOf(k)]),
   tapA:A.ks.tapA.slice(),tapE:A.ke.tapA.slice(),wobMax,echoS:AVX.tor?AVX.tor.P.echoS:-1,echoes:stat.echoes,
   pairs,moved,faded,kernelErr:A.ks.kernelErr,wsE:stat.wsE,wsS:stat.wsS,dpr,bloom:stat.bloom,crop:G.crop,grain:AVX.GRAIN,
   edgeBuf:[A.we.c.width,A.we.c.height,A.ge.WW,A.ge.WH],unit:L.unit,unit0:L.unit0};},who);
 const checkAura=(nm,U,ana)=>{
  ok(!U.none,nm+' AURIC: the aura is painted, AVX.aur is live');
  if(U.none)return;
  const w=U.weights, big=w.indexOf(Math.max(...w));
  /* CHANGED 22 December: the edge is a device pixel line hugging the outline, the shells are the echo off it */
  ok(U.peakA>=40&&U.peak>=0&&U.peak<=16*U.dpr,nm+' AURIC: the iridescent edge hugs the silhouette, its brightest light stands '+U.peak+' px off the outline (alpha '+U.peakA+')');
  ok(U.wsE===U.dpr&&U.edgeBuf[2]===U.edgeBuf[0],nm+' AURIC: the edge is computed at device pixels, scale '+U.wsE+' against '+U.dpr);
  ok(U.wsS<=Math.max(.5,U.dpr/2)+1e-9&&U.wsS<=.5*U.dpr+1e-9,nm+' AURIC: the volumetric shells are at half device resolution, '+U.wsS+' against '+U.dpr);
  ok(U.bloom&&near(U.bloom[0],Math.round(U.crop.w*U.dpr/2),1)&&near(U.bloom[1],Math.round(U.crop.h*U.dpr/2),1),nm+' AURIC: one half resolution bloom buffer, '+JSON.stringify(U.bloom));
  ok(U.grain===1.6,nm+' AURIC: grain of plus or minus 1.6 levels against banding, '+U.grain);
  ok(U.near>0&&U.far<U.peakA&&U.far<U.near*1.001+1,nm+' AURIC: the shells echo outward and fade, alpha in the near, middle and far thirds of the reach, '+U.near+', '+U.mid+', '+U.far+' against the edge '+U.peakA);
  ok(U.pairs>=2&&U.moved===U.pairs&&U.faded===U.pairs,nm+' AURIC: each shell leaves the edge, widens outward and fades as it goes, '+U.moved+' moved and '+U.faded+' faded of '+U.pairs+' pulses followed');
  ok(near(w.reduce((a,x)=>a+x,0),1,1e-9)&&U.seatNames[big]===U.dominant,nm+' AURIC: the largest real weight is the seat auricField names dominant, '+U.seatNames[big]+' and '+U.dominant);
  ok(U.glow.every(v=>v>=0&&v<=1)&&U.glow[big]===1&&U.glow.every((v,k)=>near(v,w[k]/w[big],1e-9)),nm+' AURIC: each seat\'s light is its real weight over the dominant one\'s');
  ok(U.domRow>.98&&near(U.domRow,U.domMax,.01),nm+' AURIC: the dominant seat is the one that radiates, the ring that leaves it is brightest at its own height, '+U.domRow.toFixed(3));
  ok(U.boost[big]>=Math.max(...U.boost.filter((_,k)=>w[k]===0).concat([0]))&&(!ana||U.boost[big]===Math.max(...U.boost)),nm+' AURIC: the field is brightest at the dominant seat'+(ana?' (Root) of all seven':' and brighter there than at a seat with no weight')+', '+U.boost.map(v=>v.toFixed(2)).join(' '));
  ok(U.kernelErr<1e-12,nm+' AURIC: the shell kernel is the engine\'s auraAt, error '+U.kernelErr);
  ok(U.unit/U.unit0===2,nm+' AURIC: the bands\' drawing unit and T are still the engine\'s, rules 326 and 327, '+U.unit/U.unit0);};
 console.log('\n=== AURIC, Sofia: edge, shells, dominant ===');
 await OPEN(1);
 const U1=await AURA(1); checkAura('Sofia',U1,false);
 ok(U1.tapA.slice(1).every(v=>v===0)&&U1.tapE.slice(1).every(v=>v===0)&&U1.wobMax===0&&U1.echoS===0&&U1.echoes===0,'ECHO: Sofia\'s chain is clear, turbulence 0, and the field draws no distortion echo, '+JSON.stringify([U1.tapA,U1.wobMax,U1.echoS,U1.echoes]));
 ok(U1.weights[6]===0,'AURIC: Sofia\'s dark Crown has no weight, '+U1.weights[6]);
 console.log('\n=== AURIC, Ana: distortion echoes, Root radiates ===');
 await OPEN(ANA);
 const U2=await AURA(ANA); checkAura('Ana',U2,true);
 ok(U2.tapA.slice(1).every(v=>v>0)&&U2.tapE.slice(1).every(v=>v>0)&&U2.wobMax>0&&U2.echoS>0&&U2.echoes===3,'ECHO: Ana\'s chain is distorted, the edge and the shells echo the wobble and the torus leaves three outline echoes, '+JSON.stringify([U2.tapA,U2.wobMax,U2.echoS,U2.echoes]));
 ok(U2.dominant==='Root','AURIC: Ana\'s strongest seat is the Root, '+U2.dominant);

 console.log('\n=== GOVERNOR: over a frame of 16.6 ms the cheap things go first ===');
 await OPEN(1);
 const Gv=await p.evaluate(()=>{const o={};AVX.gov=0;const a0=AVX.stat; AVX.step(.05);o.g0={wsS:AVX.stat.wsS,m:AVX.stat.meridians.slice()};
  AVX.gov=1;AVX.step(.05);o.g1={wsS:AVX.stat.wsS,m:AVX.stat.meridians.slice()};
  AVX.gov=2;AVX.step(.05);o.g2={wsS:AVX.stat.wsS,m:AVX.stat.meridians.slice()};AVX.gov=0;AVX.step(.05);o.budget=AVX.budget;return o;});
 ok(Gv.budget===16.6&&Gv.g1.wsS<=.5&&Gv.g1.m.join()==='32,16,8'&&Gv.g2.m.join()==='32,0,0',
  'GOVERNOR: level 1 caps the shells at half a CSS pixel and keeps every meridian, level 2 drops the inner torus shells, '+JSON.stringify(Gv));
 ok(errs.length===0,'no page errors, '+errs.slice(0,2).join(' | '));
 await b.close();
 console.log('\navfield: '+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
