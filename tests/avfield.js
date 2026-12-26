const {chromium}=require('playwright');const path=require('path');
/* CHANGED 26 December, owner ruling: flat wire. His words: "The avatar kind of torus field is still too aggressive. It just
   needs to look more two-dimensional, clean wire animated and less visual effecty", and "They don't look like the same
   animation styles in the field and the body." AVX (ui/avstagefx.js) is now seven flat loops a side from the crown to the
   feet and one contour line a seat band, each with the Field's short lighter dash. The round 3 shells, meridians, lights,
   echo, bloom, grain and governor are gone, so every check of them is replaced by the check of what stands in its place.
   The rulings still held: the field convects from the crown to the feet and cycles, its speed is the engine's V, it is
   still under reduced motion, Energy and Auric switch, the bands keep rules 326 and 327's depths, and the dominant seat
   is the one that glows the most (21 December).
   node tests/avfield.js    Real Chromium, 1920 by 1080, Sofia, full sight.
   ATUNED_FILE overrides source.html.

     FLOW      one dash a line travels down from the crown to the feet and starts again at the crown; left and right together
     DATA      its speed is the Field's for the engine's torusField current V, read on two profiles; the loops meet above
               the crown and below the soles
     STILL     under reduced motion nothing moves: no dash, not one pixel, and the wires still stand
     LAYERS    Energy off draws no torus, on draws it; the stage and the canvas do not move or resize while it runs
     AURIC     one contour a seat band at bandStack's depth, twice the old unit, in the seat's colour; the dominant seat
               (auricField's own) is the strongest line, the order of strengths is the order of the real weights, and no
               turbulence, wobble or echo is drawn on a clear or a distorted chain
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

 /* the scene stepped by hand, 0.1 s a frame, for 30 simulated seconds */
 const RUN=()=>p.evaluate(()=>{
  const F0=AVX.flow; if(!F0||!AVX.tor)return {none:true,hasTor:!!AVX.tor};
  const G=AVX.geo, raf=window.requestAnimationFrame; window.requestAnimationFrame=()=>0;
  const NS=300, hist=[], t0=performance.now();
  for(let i=0;i<NS;i++){AVX.step(.1);hist.push(AVX.flow.heads.slice());}
  const ms=(performance.now()-t0)/NS, F=AVX.flow, L=F.loops.map(q=>q.L);
  let down=0,bad=0,wraps=0,off=0;
  const want=.1*F.speed;
  for(let i=1;i<NS;i++)for(let k=0;k<L.length;k++){const d=hist[i][k]-hist[i-1][k];
   if(d>0){down++;if(Math.abs(d-want)>.01)off++;}else{wraps++;if(Math.abs(d+L[k]+PULSE_LEN-want)>.01)bad++;}}
  window.requestAnimationFrame=raf;
  const r=computeSeen(), Vtrue=torusField(r.seats.map(x=>x.weight),r.seats.map(x=>x.ig)).V;
  return {loops:L.length,n:F.n,down,bad,off,wraps,ms,speed:F.speed,field:16+68*Math.sqrt(Math.max(0,Math.min(1,Vtrue))),V:F.V,Vtrue,
   yTop:F.yTop,yBot:F.yBot,crown:G.box.top,soles:G.box.bottom,starts:F.loops.every(q=>Math.abs(q.pts[0][1]-F.yTop)<1e-6&&Math.abs(q.pts[q.pts.length-1][1]-F.yBot)<1e-6),stat:AVX.stat};});

 console.log('\n=== FLOW: Sofia ===');
 await OPEN(1);
 const A=await RUN();
 ok(!A.none,'FLOW: the Energy layer carries a flow record, AVX.flow, '+JSON.stringify(A).slice(0,80));
 if(!A.none){
  ok(A.loops===7&&A.n===14,'FLOW: seven loops a side and one dash a line, '+A.loops+' and '+A.n);
  ok(A.starts,'FLOW: every loop runs from the crown point to the feet point');
  ok(A.down>1500&&A.off===0,'FLOW: every dash only travels down its loop, at one speed, '+A.off+' off of '+A.down);
  ok(A.wraps>=7&&A.bad===0,'FLOW: and at the feet it starts again at the crown, the cycle closed, '+A.wraps+' times, '+A.bad+' bad');
  ok(A.yTop<A.crown,'FLOW: the loops meet above the crown, '+A.yTop.toFixed(0)+' over '+A.crown.toFixed(0));
  ok(A.yBot>A.soles,'FLOW: and below the soles, '+A.yBot.toFixed(0)+' under '+A.soles.toFixed(0));
  ok(Math.abs(A.speed-A.field)<1e-9&&A.V===A.Vtrue,'DATA: the dash speed is the Field\'s speed for the engine\'s own V, V '+A.V+' vs '+A.Vtrue);
  console.log('  info  render '+A.ms.toFixed(1)+' ms a frame at 1920');
  ok(A.ms<16.6,'FLOW: a frame costs under one screen frame in this Chromium with no graphics card, '+A.ms.toFixed(1));
  ok(A.stat.loops===14&&A.stat.bands===7,'TORUS: fourteen lines and seven contours and nothing else, '+JSON.stringify(A.stat));}

 console.log('\n=== DATA: a second profile ===');
 const names=await p.evaluate(()=>PEOPLE.map((x,i)=>[i,x.nm||x.name]));
 let best=null;
 for(const [i] of names){const v=await p.evaluate(i=>{loadP(i);const r=computeSeen(); return r&&!r.unread?torusField(r.seats.map(x=>x.weight),r.seats.map(x=>x.ig)).V:null;},i); if(v!==null&&(best===null||v<best.v))best={i,v};}
 await OPEN(best.i);
 const B=await RUN();
 ok(!B.none&&Math.abs(B.speed-B.field)<1e-9&&B.Vtrue<=A.Vtrue&&B.speed<=A.speed,'DATA: the profile with the slowest current ('+names[best.i][1]+', V '+(B.Vtrue||0)+') runs its dashes at '+(B.speed||0).toFixed(1)+' px a second, slower or equal to Sofia\'s '+(A.speed||0).toFixed(1));
 ok(!B.none&&B.off===0&&B.bad===0,'DATA: and its dashes still only travel crown to feet');

 console.log('\n=== STILL: reduced motion ===');
 await OPEN(1);
 const S=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)); document.body.classList.add('rm'); AV.sig=''; renderAvatar(); await w(700);
  const hash=()=>{let h=0;const c=document.getElementById('avsf'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i])h=(h*31+d[i]+i)|0;return h;};
  const o0={still:AVX.still,running:AVX.running,n:AVX.flow.n,loops:AVX.flow.loops.length,h:hash()};
  for(let i=0;i<30;i++)AVX.step(.1);   /* the gate's hand on the clock: a still scene does not move */
  const o1={h:hash()};
  await w(900); const o2={h:hash(),n:AVX.flow.n};
  document.body.classList.remove('rm'); AV.sig=''; renderAvatar(); await w(500);
  return {o0,o1,o2,back:AVX.running};});
 ok(S.o0.still===true&&S.o0.n===0&&S.o2.n===0&&!S.o0.running,'STILL: no dash is drawn under reduced motion and the loop is not running, '+JSON.stringify([S.o0.still,S.o0.n,S.o2.n,S.o0.running]));
 ok(S.o0.h!==0&&S.o0.h===S.o1.h&&S.o1.h===S.o2.h,'STILL: thirty frames and a second later not one pixel has moved, '+S.o0.h+' '+S.o1.h+' '+S.o2.h);
 ok(S.o0.loops===7,'STILL: the wires stand, '+S.o0.loops+' loops a side');
 ok(S.back===true,'STILL: and the loop starts again when motion comes back');

 console.log('\n=== LAYERS: Energy toggles, nothing moves ===');
 await OPEN(1);
 const Lr=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const R=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10).join();};
  const st=document.getElementById('stage'), row=document.querySelector('#avrail .avr-lays'), cv=()=>document.getElementById('avsf');
  const lit=()=>{const c=cv(),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>12)n++;return n;};
  const b0={st:R(st),cv:R(cv()),w:cv().width,h:cv().height,row:R(row)};
  await w(1500);
  const b1={st:R(st),cv:R(cv()),w:cv().width,h:cv().height,row:R(row)};
  const on0=!!AVX.tor, n0=AVX.flow?AVX.flow.n:-1, f0=lit();
  document.querySelector('#avrail [data-avlay="torus"]').click(); await w(900);
  const off=AVF.ov.torus, n1=AVX.tor?1:0, f1=lit();
  document.querySelector('#avrail [data-avlay="torus"]').click(); await w(1200);
  const n2=AVX.flow?AVX.flow.n:0, row2=R(document.querySelector('#avrail .avr-lays')), f2=lit();
  return {b0,b1,on0,n0,off,n1,n2,row2,f0,f1,f2};});
 ok(Lr.on0===true&&Lr.n0>0,'LAYERS: Energy is on by default and its dashes are drawn, '+Lr.n0);
 ok(Lr.b0.st===Lr.b1.st&&Lr.b0.cv===Lr.b1.cv&&Lr.b0.w===Lr.b1.w&&Lr.b0.h===Lr.b1.h&&Lr.b0.row===Lr.b1.row,'LAYERS: the stage, the field canvas and the layer row do not move or resize while it runs, '+JSON.stringify([Lr.b0,Lr.b1]));
 ok(Lr.off===false&&Lr.n1===0&&Lr.f1<Lr.f0*.8,'LAYERS: Energy pressed off draws no torus, '+Lr.n1+', lit '+Lr.f0+' to '+Lr.f1);
 ok(Lr.n2>0&&Lr.f2>Lr.f1*1.2&&Lr.row2===Lr.b0.row,'LAYERS: pressed on again it draws it and the row is where it was, '+Lr.n2+', lit '+Lr.f2);

 /* THE AURIC LINES, read off the canvas and the engine. Sofia: clear chain. Ana: distorted chain, Root the strongest. */
 const AURA=()=>p.evaluate(()=>{
  const L=AVSF.last, cv=document.getElementById('avsf'), A=AVX.aur;
  if(!L||!cv||!A)return {none:true};
  const r=computeSeen(), au=auricField(r).aura, sr=stageRead(r), G=AVX.geo, P=AVX.P;
  const raf=window.requestAnimationFrame; window.requestAnimationFrame=()=>0;
  /* what two frames stroke for the contours: the strokes with no dash on */
  const X=CanvasRenderingContext2D.prototype, st=X.stroke, seen=[];
  X.stroke=function(a){if(this.canvas===cv&&!this.getLineDash().length&&typeof this.strokeStyle==='string'&&this.lineWidth===1)seen.push(this.strokeStyle);return st.apply(this,arguments);};
  AVX.step(.05); const one=seen.splice(0); AVX.step(1.3); const two=seen.splice(0); X.stroke=st; window.requestAnimationFrame=raf;
  return {none:false,lines:A.lines.map(l=>({k:l.k,d:l.d,a:l.a,lit:l.lit,hex:l.hex,n:l.loops.length})),px:G.px,air:AVX.AIR,
   edges:L.edges.map(e=>({k:e.k,c:e.c})),glow:L.glow,weights:sr.weights,auW:au.weights,dominant:au.dominant,seatNames:r.seats.map(s=>s.seat),
   pal:AVSF.ORDER.map(n=>PAL_FIELD[n]),same:JSON.stringify(one)===JSON.stringify(two),strokes:one.length,echo:'echoes' in AVX.stat,unit:L.unit,unit0:L.unit0};});
 const checkAura=(nm,U)=>{
  ok(!U.none,nm+' AURIC: the aura is drawn, AVX.aur is live');
  if(U.none)return;
  const w=U.auW, big=w.indexOf(Math.max(...w)), Ln=U.lines, by=k=>Ln.find(l=>l.k===k);
  ok(Ln.length===U.edges.length&&Ln.every(l=>l.n>0&&Math.abs(l.d-U.air-U.edges.find(e=>e.k===l.k).c*U.px)<1e-6),nm+' AURIC: one contour a seat band, at bandStack\'s depth off the outline, '+Ln.length);
  ok(Ln.every(l=>l.hex===U.pal[l.k]),nm+' AURIC: each in its seat\'s colour');
  ok(Math.abs(w.reduce((a,x)=>a+x,0)-1)<1e-9&&U.seatNames[big]===U.dominant,nm+' AURIC: the largest real weight is the seat auricField names dominant, '+U.seatNames[big]+' and '+U.dominant);
  ok(Ln.filter(l=>l.lit).every(l=>l.a<=by(big).a+1e-9),nm+' AURIC: the dominant seat is the strongest line, '+Ln.map(l=>l.k+':'+l.a.toFixed(2)).join(' '));
  const lit=Ln.filter(l=>l.lit);
  ok(lit.every(a=>lit.every(c=>!(w[a.k]>w[c.k]+1e-9)||a.a>c.a)),nm+' AURIC: the order of the strengths is the order of the real weights');
  ok(Ln.every(l=>l.a>0&&l.a<=.55),nm+' AURIC: all of them at low strength');
  ok(U.glow.every(v=>v>=0&&v<=1)&&U.glow[U.weights.indexOf(Math.max(...U.weights))]===1,nm+' AURIC: each seat\'s recorded light is its real weight over the largest');
  ok(U.same&&U.strokes>0&&!U.echo,nm+' ECHO: the lines are the same frame after frame, no wobble and no echo, '+U.strokes+' strokes');
  ok(U.unit/U.unit0===2,nm+' AURIC: the bands\' drawing unit and T are still the engine\'s, rules 326 and 327, '+U.unit/U.unit0);};
 console.log('\n=== AURIC, Sofia ===');
 await OPEN(1);
 const U1=await AURA(); checkAura('Sofia',U1);
 ok(U1.auW[6]===0&&U1.lines.filter(l=>l.lit&&l.k!==6).every(l=>l.a>U1.lines.find(x=>x.k===6).a),'AURIC: Sofia\'s dark Crown has no weight and is the faintest line');
 console.log('\n=== AURIC, Ana: distorted chain, Root strongest ===');
 const ANA=await p.evaluate(()=>PEOPLE.findIndex(x=>(x.nm||x.name)==='Ana'));
 await OPEN(ANA);
 const U2=await AURA(); checkAura('Ana',U2);
 ok(U2.dominant==='Root','AURIC: Ana\'s strongest seat is the Root, '+U2.dominant);
 ok(errs.length===0,'no page errors, '+errs.slice(0,2).join(' | '));
 await b.close();
 console.log('\navfield: '+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
