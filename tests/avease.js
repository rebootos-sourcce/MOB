/* THE AVATAR EASES TO ITS NEW PICTURE AFTER A RELEASE, 25 December (AVX's note, mixP and easeStep in ui/avstagefx.js).
   node tests/avease.js    Real Chromium. ATUNED_FILE overrides source.html.
     HELD     while a release is open the scene behind it keeps the old reading, after the write too
     EASE     the first drawing after it holds the old picture 0.4 s, moves to the new one over 1.2 s, never past either end,
              the released seat ahead of the far ones, and lands on the engine's own numbers
     LIGHTS   the dashes on the wire loops do not jump while the speeds change. CHANGED 26 December, owner ruling: flat
              wire, one dash a line, so the dash's place on its line is read where the lights' places were
     ONCE     it runs once; coming back to the page does not run it again; a press ends it
     AWAY     a release done from another page is eased on the first visit to the Avatar
     COVERED  nothing is drawn behind an open release, and it draws again when the release closes
     CUT      a slider, a profile and reduced motion change the picture at once */
const {chromium}=require('playwright');const path=require('path');
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const open=async(rm)=>{
  const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:rm?'reduce':'no-preference'});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage();p.setDefaultTimeout(120000);p.errs=[];p.on('pageerror',e=>p.errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1');await p.waitForFunction(()=>document.body.classList.contains('booted'));
  await p.evaluate(()=>{
   SHOW_RECS.length=0;   /* a worked example keeps no release; this one is to */
   window.rafs=requestAnimationFrame;
   AVF.ov=null;loadP(1);SHOW_RECS.length=0;AV.railOpen={};AV.sig='';
   window.goAv=()=>{AV.sub='becoming';AV.whole=true;AV.seat=null;AV.face='story';setTab(TAB.INTAKE);renderAvatar();render();};
   window.rel=()=>{const q=relQueueOf(3).slice(0,3);q.forEach(n=>{for(let i=0;i<9;i++)relWrite(q,n,60);});compute();
    return rcptWrite(CURP,{id:relRunId(),pid:CURP.id,t:new Date().toISOString(),origin:'release',addr:q.map(n=>n.i),lines:3,said:3,put:0,fresh:0,halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:null});};
   window.snap=()=>{const P=AVX.P;return {w:P.aura.weights.slice(),l:P.aura.level,V:P.torus.V,vit:P.vit,s:P.torus.s.slice()};};
   window.truth=()=>{const r=computeSeen(),d=stageRead(r);return {w:d.aura.weights.slice(),l:d.aura.level,V:d.torus.V,vit:+r.X,s:d.torus.s.slice()};};
   /* the loop is stopped so only the test's hand moves the clock */
   window.requestAnimationFrame=f=>window.freeze?1:rafs.call(window,f);
   goAv();});
  await p.waitForFunction(()=>typeof AVX!=='undefined'&&AVC.ready&&!!AVC.goal,null,{polling:200});
  return p;};
 const J=JSON.stringify,same=(a,c,t=1e-9)=>[a.l-c.l,a.V-c.V,a.vit-c.vit].concat(a.w.map((x,i)=>x-c.w[i]),a.s.map((x,i)=>x-c.s[i])).every(d=>Math.abs(d)<=t);
 const p=await open(false);
 const A=await p.evaluate(()=>{
  const o={};render();window.freeze=true;for(let i=0;i<9;i++)AVX.step(.7);
  o.old=snap();RUN.open=true;document.body.classList.add('rel-on');o.rc=rel();render();o.held=snap();o.neu=truth();o.e0=AVX.eased;
  RUN.open=false;document.body.classList.remove('rel-on');
  const F=()=>{AVX.step(0);const f=AVX.flow;return {f:f.f.slice(),n:f.n,sp:f.speed};};
  /* CHANGED 1 January 2027: the lights are the seven loops' own (AVC.comets), each with its place as a share of its loop.
     How far each goes for a second of the field's speed is measured on the standing picture, and a coherent point lets it run
     up to 1/.35 as fast, so that is the most it may move in a step */
  const pace=(()=>{const a=F();AVX.step(.05);const c=AVX.flow;return a.f.map((v,k)=>{const q=((c.f[k]-v)%1+1)%1;return q/(.05*c.speed);});})();
  o.f0=F();render();o.start=!!AVX.ease;o.f1=F();o.seats=AVX.ease&&AVX.ease.seats;o.d=AVX.ease&&AVX.ease.d;
  AVX.step(.38);o.hold=snap();o.rows=[];o.f=[];
  AVX.step(.02);
  for(let i=0;i<24&&AVX.ease;i++){const a=F();AVX.step(.05);const c=AVX.flow;let j=0;
    /* px travelled on each line, against what the Field's speed allows in the step */
    for(let k=0;k<a.f.length;k++){let q=((c.f[k]-a.f[k])%1+1)%1;j=Math.max(j,q/(.05*c.speed)/(pace[k]/.35));}
    o.rows.push(Object.assign(snap(),{q:AVX.ease?AVX.ease.q:null,j,lim:1}));}
  AVX.step(.05);o.after=!!AVX.ease;o.end=snap();o.eased=AVX.eased;
  render();o.again=!!AVX.ease;
  setTab(TAB.FIELD);render();goAv();o.back=!!AVX.ease;o.eased2=AVX.eased;return o;});
 ok(A.rc&&A.rc.ok,'the release wrote a receipt '+J(A.rc));
 ok(!same(A.old,A.neu,1e-4),'the release moved the reading the figure is drawn from');
 ok(same(A.old,A.held),'HELD: the scene behind the open release keeps the old numbers');
 ok(A.start,'EASE: the first drawing after the release starts the ease');
 ok(same(A.old,A.hold),'EASE: the old picture is held for 0.4 s');
 ok(A.rows.length>=22&&A.rows.length<=25,'EASE: it takes 1.2 s, '+A.rows.length+' steps of 0.05');
 const mid=A.rows[Math.floor(A.rows.length/2)]||A.end;
 ok(!same(mid,A.old,1e-4)&&!same(mid,A.neu,1e-4),'EASE: half way it is neither picture');
 const between=(x,a,c)=>x>=Math.min(a,c)-1e-9&&x<=Math.max(a,c)+1e-9;
 ok(A.rows.every(r=>between(r.l,A.old.l,A.neu.l)&&between(r.V,A.old.V,A.neu.V)&&r.w.every((x,i)=>between(x,A.old.w[i],A.neu.w[i]))),'EASE: never past either end');
 const near=(A.seats||[])[0],far=(A.d||[]).indexOf(Math.max(...(A.d||[0]))),r5=A.rows[7];
 ok(near>=0&&r5&&r5.q&&(A.d[far]===0||r5.q[near]>r5.q[far]),'EASE: the released seat leads, '+J(r5&&r5.q)+' '+J(A.d));
 ok(same(A.end,A.neu),'EASE: it lands on the engine\'s own numbers');ok(!A.after,'EASE: and stops');
 ok(A.f0.n>0&&A.f0.f.every((v,i)=>Math.abs(v-A.f1.f[i])<1e-6),'LIGHTS: starting moves no dash, '+A.f0.n);
 ok(A.rows.every(r=>r.j>0&&r.j<=r.lim*1.1+1e-6),'LIGHTS: every dash moves on and none jumps on its loop, '+J(A.rows.map(r=>+(r.j/r.lim).toFixed(2))));
 ok(A.eased===A.e0+1&&!A.again&&!A.back&&A.eased2===A.eased,'ONCE: it runs once, '+J([A.e0,A.eased,A.again,A.back,A.eased2]));
 /* from another page, and a press ends it */
 const B=await p.evaluate(()=>{const o={};setTab(TAB.FIELD);render();o.old=truth();RUN.open=true;rel();render();RUN.open=false;render();render();o.neu=truth();
  goAv();o.start=!!AVX.ease;AVX.step(.1);o.first=snap();AVX.step(.8);o.mid=snap();
  document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));o.on=!!AVX.ease;o.end=snap();return o;});
 ok(B.start&&same(B.first,B.old),'AWAY: a release from another page opens on the old picture');
 ok(!same(B.mid,B.old,1e-5)&&!same(B.mid,B.neu,1e-5),'AWAY: and eases');
 ok(!B.on&&same(B.end,B.neu),'PRESS: a press lands the new picture at once');
 const C=await p.evaluate(()=>{const o={};const k=Object.keys(S.charge)[0];S.charge[k]=Math.min(10,(+S.charge[k]||0)+4);render();o.sl=!!AVX.ease;o.sS=snap();o.sT=truth();
  const i=PEOPLE.findIndex(x=>(x.nm||x.name)==='Ana');loadP(i);SHOW_RECS.length=0;goAv();render();o.pr=!!AVX.ease;o.pS=snap();o.pT=truth();return o;});
 ok(!C.sl&&same(C.sS,C.sT),'CUT: a slider changes the picture at once');ok(!C.pr&&same(C.pS,C.pT),'CUT: a profile changes the picture at once');
 ok(!p.errs.length,'no page error '+J(p.errs.slice(0,3)));
 /* COVERED: nothing is drawn behind an open release, and the scene comes back by itself when it closes */
 const p2=await open(false);
 const V=await p2.evaluate(async()=>{const o={},wait=ms=>new Promise(r=>setTimeout(r,ms));let n=0;const c=AVC.frame;AVC.frame=function(){n++;return c.apply(AVC,arguments);};
  const count=async()=>{await wait(500);n=0;const t=AVX.t;await wait(1200);return [n,+(AVX.t-t).toFixed(3)];};
  render();o.open=await count();const ids=W.filter(a=>a.cf&&a.sq>0).slice(0,1).map(a=>a.i);relPick(ids);o.rel=RUN.open;o.behind=await count();
  relClose();o.shut=!RUN.open;o.back=await count();return o;});
 ok(V.open[0]>3&&V.open[1]>.1,'COVERED: the scene draws while no release is open, '+J(V.open));
 ok(V.rel&&V.behind[0]===0&&V.behind[1]===0,'COVERED: nothing is drawn behind an open release, '+J(V.behind));
 ok(V.shut&&V.back[0]>3&&V.back[1]>.1,'COVERED: it draws again once the release closes, '+J(V.back));
 ok(!p2.errs.length,'no page error, covered '+J(p2.errs.slice(0,3)));
 const q=await open(true);
 const D=await q.evaluate(()=>{render();const o={old:snap()};RUN.open=true;rel();render();RUN.open=false;render();o.e=!!AVX.ease;o.n=AVX.eased;o.s=snap();o.t=truth();return o;});
 ok(!same(D.old,D.t,1e-4)&&!D.e&&!D.n&&same(D.s,D.t),'REDUCED: the new picture and nothing else');
 ok(!q.errs.length,'no page error, reduced '+J(q.errs.slice(0,3)));
 await b.close();console.log('avease: '+PASS+' passed, '+FAIL+' failed');process.exit(FAIL?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
