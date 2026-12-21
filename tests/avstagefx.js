const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   THE AVATAR STAGE'S AURA BANDS, HELD FROM THE ENGINE TO THE PIXEL.
   node tests/avstagefx.js
   Real Chromium, from the repo root. ATUNED_FILE overrides source.html.

   Avatar round 3, 21 December, BUILD_PLAN step 7, the owner's ruling: the
   auric field is bands that follow the silhouette, tightened to the body, and
   "each band's thickness is its percent of total weight". Weight here is the
   seat's share of the aura, auricField(r).aura.weights through stageRead, and
   never a seat's charge.

   Held on Sofia (the worked example), at 1920 by 1080 and 1440 by 900:
     the edges   one band per seat that owns a share and none for a seat that
                 owns none (her Crown), the weakest seat innermost against the
                 body and the strongest outermost, each band exactly its share
                 of one budget times the aura's level, the thicknesses summing
                 to that budget and the bands touching with no gap
     the source  the weights it draws are the engine's, auricField(r).aura,
                 read through stageRead, not a copy
     the pixels  a row across the outer thigh, where the figure's edge is near
                 vertical, read off the canvas: the colours run Throat, Heart,
                 Solar, Sacral, Root and the Third eye last, inward to the
                 body, each as wide as its share times the figure's own scale,
                 the Crown's colour nowhere, and the whole run the budget deep
     the stage   the canvas sits under the figure in #stage, takes no press, and
                 is gone off the Avatar
   ============================================================ */
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});}catch(e){}};
const wait=t=>new Promise(r=>setTimeout(r,t));
const near=(a,b,t)=>Math.abs(a-b)<=t;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 for(const [W,H] of [[1920,1080],[1440,900]]){
  console.log('\n=== '+W+' by '+H+' ===');
  const ctx=await b.newContext({viewport:{width:W,height:H}});
  await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
  const R=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
   loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
   setTab(TAB.INTAKE); renderAvatar(); await w(1500);
   const L=AVSF.last, cv=document.getElementById('avsf'), st=document.getElementById('stage');
   const r=computeSeen(), eng=auricField(r).aura, sr=stageRead(r);
   const out={L:L&&{edges:L.edges,scale:L.scale,dpr:L.dpr,budget:L.budget,level:L.level,weights:L.weights},eng:{w:eng.weights,level:eng.level},srw:sr&&sr.weights,
    budget:AVSF.BUDGET, cv:!!cv, cvIn:!!(cv&&st.contains(cv)), cvPE:cv&&getComputedStyle(cv).pointerEvents, cvZ:cv&&+getComputedStyle(cv).zIndex,
    iqZ:+getComputedStyle(document.getElementById('iq')).zIndex, cvBefore:!!(cv&&document.getElementById('iq')&&(cv.compareDocumentPosition(document.getElementById('iq'))&4))};
   /* the scan: a row across the outer thigh, 70 figure units down */
   if(cv&&L){
    const path=st.querySelector('svg.bm-ps .pm-vec path'), m=path.getScreenCTM(), sb=st.getBoundingClientRect();
    const y=Math.round((m.f+70*m.d-sb.top)*L.dpr), X=cv.getContext('2d'), row=X.getImageData(0,y,cv.width,1).data;
    const PAL=ORDERPAL();
    function ORDERPAL(){return AVSF.ORDER.map(n=>{const h=PAL_FIELD[n],v=parseInt(h.slice(1),16);return [v>>16,v>>8&255,v&255];});}
    const runs=[]; let started=false, gap=0, last=-1;
    for(let x=0;x<cv.width/2;x++){const a=row[x*4+3];
     if(a<26){ if(started){gap++; if(gap>=2)break;} continue;}
     gap=0; started=true;
     let bk=0,bd=1e9; PAL.forEach((c,k)=>{const d=Math.pow(row[x*4]-c[0],2)+Math.pow(row[x*4+1]-c[1],2)+Math.pow(row[x*4+2]-c[2],2); if(d<bd){bd=d;bk=k;}});
     if(bk===last)runs[runs.length-1].n++; else{runs.push({k:bk,n:1}); last=bk;}}
    out.runs=runs; out.rowY=y; out.crownPx=0;
   }
   AVSF.off(); out.afterOff=!!document.getElementById('avsf');
   setTab(TAB.FIELD); await w(300); out.offTab=!!document.getElementById('avsf');
   return out;});
  const L=R.L, E=L&&L.edges||[];
  ok(!!L&&E.length>0,'the Avatar paints bands, '+(L&&E.length));
  ok(R.eng.w.every((v,k)=>R.srw[k]===v)&&L&&L.weights.every((v,k)=>v===R.eng.w[k]),'the weights drawn are auricField(r).aura.weights, through stageRead');
  const wts=R.eng.w, owners=wts.map((v,k)=>v>0?k:-1).filter(k=>k>=0);
  ok(E.length===owners.length&&E.every(e=>wts[e.k]>0)&&!E.some(e=>e.k===6)&&wts[6]===0,'one band for each seat that owns a share and none for the Crown, which owns none, '+E.map(e=>e.k).join());
  ok(E.every((e,i)=>i===0||wts[E[i-1].k]<=wts[e.k]),'weakest innermost, strongest outermost, '+E.map(e=>wts[e.k].toFixed(3)).join(' < '));
  ok(E.length&&E[0].k===5&&E[E.length-1].k===4,'for Sofia the Third eye is against the body and the Throat is outermost');
  ok(E.every(e=>near(e.t,wts[e.k]*R.budget*L.level,1e-9)),'each band is its share of the budget times the level: '+E.map(e=>e.t.toFixed(3)).join(' '));
  ok(near(E.reduce((a,e)=>a+e.t,0),R.budget*L.level,1e-9),'the thicknesses sum to the one budget, '+R.budget+' x level '+(L&&L.level.toFixed(4)));
  ok(E.length&&E[0].c0===0&&E.every((e,i)=>i===0||near(e.c0,E[i-1].c,1e-12)),'the bands touch, from the body out, with no gap');
  const k0=E[0], k1=E[E.length-1];
  ok(E.length>1&&near(E[1].t/E[0].t,wts[E[1].k]/wts[E[0].k],1e-9)&&near(k1.t/k0.t,wts[k1.k]/wts[k0.k],1e-9),'thickness is proportional to the share, not stepped');
  /* a band under 3 pixels, the Third eye's 1.4, is thinner than the edge blur and cannot be classed by its
     colour: the row is read for the bands that can be, in order, and the thin one is held by the total */
  const wide=E.slice().reverse().filter(e=>e.t*L.scale*L.dpr>=3), thin=E.filter(e=>e.t*L.scale*L.dpr<3);
  const runs=R.runs||[];
  ok(runs.length===wide.length,'the pixel row reads one run for each band wide enough to read, '+runs.map(x=>x.k+':'+x.n).join(' '));
  ok(runs.length===wide.length&&runs.every((x,i)=>x.k===wide[i].k),'in from the outside the colours run '+wide.map(e=>AVSF_NAME(e.k)).join(', ')+', the weakest against the body');
  function AVSF_NAME(k){return ['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'][k];}
  ok(runs.length===wide.length&&runs.every((x,i)=>near(x.n,wide[i].t*L.scale*L.dpr,2.2)),'each run is as wide as its share times the figure scale, within two pixels: '+runs.map((x,i)=>x.n+' of '+(wide[i]&&(wide[i].t*L.scale*L.dpr).toFixed(1))).join(', '));
  const thinPx=thin.reduce((a,e)=>a+e.t*L.scale*L.dpr,0);
  ok(runs.length&&near(runs.reduce((a,x)=>a+x.n,0)+thinPx,R.budget*L.level*L.scale*L.dpr,E.length*1.2),'the whole run is the budget deep, '+runs.reduce((a,x)=>a+x.n,0)+' and '+thinPx.toFixed(1)+' too thin to class, of '+(R.budget*L.level*L.scale*L.dpr).toFixed(1));
  ok(!runs.some(x=>x.k===6),'no pixel of the Crown colour in the row');
  ok(R.cv&&R.cvIn&&R.cvPE==='none'&&R.cvBefore,'the canvas is in the stage, under the figure, and takes no press');
  ok(!R.afterOff&&!R.offTab,'and it is gone when told off and off the Avatar');
  ok(errs.length===0,'no page error, '+errs.join(' | '));
  await ctx.close();}
 await b.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed'); process.exit(FAIL?1:0);
})();
