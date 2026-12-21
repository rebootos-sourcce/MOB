/* ============================================================
   THE TORUS AND THE AURA, AS PHYSICS, HELD HEADLESS.
   node tests/torusaura.js
   ENGINE overrides the build product (default engine.js at the repo root).

   Task torus-aura-physics, 11 December. The owner dictated the physics: the
   torus is inverse square radiation from the spine read as an antenna (feet
   the negative pole, crown and earth positive, the flow up and out of the
   crown), its shape and reach set by where the seats are blocked, its speed
   and turbulence by how continuous the flow is from feet to crown. The aura
   is NOT inverse square: a few inches off the body, dominated by the single
   strongest seat, weighted to the top. engine/charfield.js carries both:
   torusField() for the torus and an additive aura on auricField(r).

   This gate asserts the contract and the stated formulas, never today's
   numbers: the constants are read out of the engine, the formulas are
   re-derived here from the spec independently of the engine's code, and the
   two must agree on every reference person to 1e-12. A tuned constant moves
   both sides; a changed formula fails by name.

     TF  torusField(), the antenna. Re-derived on every reference person, and
         the contract: G is 1 only when every seat is open, falls as any seat
         closes, and falls again for a second closed seat (the case a weakest
         link would miss); shape is 1 at every seat on an evenly loaded chain;
         turbulence is 0 when clear and an alternating chain reads above an
         even one with the same mean; an unanswered seat radiates at the
         integrity floor and not on a guess of full.
     AU  auricField(r).aura, additive. biofield is still the plain mean of
         the seven opens, exactly; the aura's level sits between that mean and
         the strongest seat; its weights sum to one; the dominant seat is the
         crown-weighted strongest, ties to the lower seat; a field with
         nothing open has no dominant seat. auraAt, if built, is exactly zero
         at and past its reach.
     OS  charOscAt. The crest of the wave along the height moves toward
         negative y, the crown, as the phase grows (the flow goes up and out
         of the crown). Measured by tracking the crest, not by reading the
         formula. If the helix and turbulence arguments exist, three
         arguments equal five with az 0 and turb 0.
     OK  the method against known cases first: the crest tracker reads a wave
         built to travel down as travelling down, and the re-derivation
         reads a deliberately wrong G as wrong. If OK fails, OS and TF prove
         nothing.
     SR  the source: every field the renderers read off charSeatState's
         answer still exists on it, and anything that reads CHC.SEATGY still
         finds it exported.
     CS  REPORTED, NOT GATED: charSeatState still reads an unanswered seat's
         integrity as 1, the defect the spec names and this task was told not
         to fix. Printed so the board can see it is still there.

   Every count printed is read off the run.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const ENGINE=path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js'));

let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const say=m=>console.log('  '+m);
const near=(a,b,t)=>Math.abs(a-b)<=t;
const f2=x=>x==null?'null':(+x).toFixed(2);

/* the engine in a context, so globals that module.exports does not carry are
   still reachable. Each name is guarded, so a missing one reads as null and
   fails by name instead of throwing. */
const NAMES=['torusField','torusIntensity','torusShapeAt','torusRadiusAt','auraAt','auricField','charSeatState',
 'chordOf','stageRead','bandShares','bandStack','charLit','addrField','cqSuff','ahsSc','ahsOf','cqFigure','charOscAt','charOscillation','charSmooth','compute','S','PEOPLE','LAWSET','CHARGES','SINAMES','LAW_UNSET','buildSoul',
 'BANDS','CHAR_SEAT_LO','CHAR_SEAT_FULL','CHAR_SEAT_Y','CHAR_POLE_FEET','CHAR_POLE_CROWN','TORUS_BLOCK','TORUS_IG0',
 'TORUS_EPS','TORUS_RHO','TORUS_REACH_FLOOR','TORUS_V_FLOOR','TORUS_PULL','AURA_P','AURA_CROWN_B','AURA_R','AURA_TOP0'];
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=vm.runInContext(fs.readFileSync(ENGINE,'utf8')+'\n;({'+NAMES.map(n=>n+':typeof '+n+'!=="undefined"?'+n+':null').join(',')+'})',
 ctx,{filename:path.basename(ENGINE)});

const ref=n=>{const p=E.PEOPLE.find(x=>x.nm===n);
 E.S.doms=[p.dom];E.S.arcs=[p.a1,p.a2];E.S.roots=[];E.buildSoul();
 E.CHARGES.forEach(c=>{E.S.charge[c]=p.c[c]||0;E.S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=E.LAWSET[n];E.SINAMES.forEach(l=>E.S.law[l]=LS[l]!==undefined?LS[l]:LS._);
 E.SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});return E.compute();};

/* ---------- OK: the method, against cases whose answer is known ---------- */
g('OK  the method, against known cases first');
const LEN=1.7;
/* crest tracker: follow the maximum of a wave in y as the phase steps, each
   search held to a window round the last crest so it cannot jump a wavelength */
function track(fn,y0,steps,dph){
 /* the start is the true crest at phase 0, found over a whole wavelength
    round y0: a first cut started at y0 itself, which for one direction is a
    trough, and the tracker then walked off it the same way for both waves */
 let y=y0,bv0=-Infinity;for(let yy=y0-LEN/2;yy<=y0+LEN/2;yy+=.0005){const v=fn(yy,0);if(v>bv0){bv0=v;y=yy;}}
 const out=[y];
 for(let i=1;i<=steps;i++){const ph=i*dph;let by=y,bv=-Infinity;
  for(let yy=y-.15;yy<=y+.15;yy+=.0005){const v=fn(yy,ph);if(v>bv){bv=v;by=yy;}}
  y=by;out.push(y);}
 return out;}

const down=track((y,ph)=>Math.sin((ph-y/LEN)*2*Math.PI),0,5,.02);   /* built to travel toward +y, the feet */
const up=track((y,ph)=>Math.sin((ph+y/LEN)*2*Math.PI),0,5,.02);     /* built to travel toward -y, the crown */
ok(down[5]>down[0]+.1,'OK1: the tracker reads a wave built to travel toward the feet as moving to +y, '+down[0].toFixed(4)+' to '+down[5].toFixed(4));
ok(up[5]<up[0]-.1,'OK2: and one built to travel toward the crown as moving to -y, '+up[0].toFixed(4)+' to '+up[5].toFixed(4));

/* ---------- the spec, re-derived here and not copied from the engine ---------- */
const K={}; ['CHAR_SEAT_LO','CHAR_SEAT_FULL','CHAR_SEAT_Y','CHAR_POLE_FEET','CHAR_POLE_CROWN','TORUS_BLOCK','TORUS_IG0','TORUS_EPS',
 'TORUS_RHO','TORUS_REACH_FLOOR','TORUS_V_FLOOR','TORUS_PULL','AURA_P','AURA_CROWN_B','AURA_R','AURA_TOP0'].forEach(n=>K[n]=E[n]);
const missingK=Object.keys(K).filter(n=>K[n]==null);
const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const sm=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t);};
function specIntensity(y,rho,s,G){const e2=K.TORUS_EPS*K.TORUS_EPS,r2=rho*rho;let I=0;
 for(let k=0;k<7;k++){const dy=y-K.CHAR_SEAT_Y[k];I+=s[k]/(dy*dy+r2+e2);}
 const dF=y-K.CHAR_POLE_FEET,dC=y-K.CHAR_POLE_CROWN;return I+G/(dF*dF+r2+e2)+G/(dC*dC+r2+e2);}
function specTorus(means,igs){
 const sh=[],gg=[],s=[];for(let k=0;k<7;k++){sh[k]=sm(K.CHAR_SEAT_LO,K.CHAR_SEAT_FULL,means[k]||0);gg[k]=1-K.TORUS_BLOCK*sh[k];
  const ig=(igs&&igs[k]!=null)?cl(igs[k],0,1):0;s[k]=gg[k]*(K.TORUS_IG0+(1-K.TORUS_IG0)*ig);}
 const G=7/gg.reduce((a,x)=>a+1/x,0), V=K.TORUS_V_FLOOR+(1-K.TORUS_V_FLOOR)*G;
 const ge=[1,...gg,1];let tv=0;for(let i=0;i<8;i++)tv+=Math.abs(ge[i+1]-ge[i]);
 const turb=cl(tv/(4*K.TORUS_BLOCK),0,1);
 const tl=gg.map((x,k)=>cl((Math.abs(x-ge[k])+Math.abs(ge[k+2]-x))/(2*K.TORUS_BLOCK),0,1));
 const sum=s.reduce((a,x)=>a+x,0), reach=Math.sqrt((sum+2*G)/9), reachEff=K.TORUS_REACH_FLOOR+(1-K.TORUS_REACH_FLOOR)*reach;
 const bar=s.map(()=>sum/7);
 const shape=K.CHAR_SEAT_Y.map(y=>Math.sqrt(specIntensity(y,K.TORUS_RHO,s,G)/specIntensity(y,K.TORUS_RHO,bar,G)));
 return {sh,g:gg,s,G,V,turb,tl,pull:tl.map(x=>K.TORUS_PULL*x),reach,reachEff,shape};}

/* ---------- TF: torusField ---------- */
g('TF  torusField(), the spine as an antenna');
ok(typeof E.torusField==='function','TF0: torusField exists in the engine');
ok(!missingK.length,'TF0b: every constant the spec names is a global in the engine'+(missingK.length?', missing: '+missingK.join(' '):''));
const canTF=typeof E.torusField==='function'&&!missingK.length;
const ROSTER=E.PEOPLE.map(p=>p.nm);
const TF=canTF?E.torusField:()=>({});
if(canTF){
 /* OK3: the comparison can fail. A spec answer with G nudged must not match. */
 const r0=ref('Ana'),m0=r0.seats.map(s=>s.weight),i0=r0.seats.map(s=>s.ig),a0=TF(m0,i0),b0=specTorus(m0,i0);
 ok(!near(a0.G,b0.G*1.01,1e-12),'OK3: a G off by one percent is read as off ('+a0.G+' against '+b0.G*1.01+')');

 const KEYS=['G','V','turb','reach','reachEff'], ARR=['g','s','tl','pull','shape'];
 let worst=0,where='',bad=[];
 ROSTER.forEach(nm=>{const r=ref(nm),m=r.seats.map(s=>s.weight),ig=r.seats.map(s=>s.ig),a=TF(m,ig),b=specTorus(m,ig);
  KEYS.forEach(k=>{const d=Math.abs(a[k]-b[k]);if(!(d<=1e-12))bad.push(nm+'.'+k+' '+a[k]+' vs '+b[k]);if(d>worst){worst=d;where=nm+'.'+k;}});
  ARR.forEach(k=>{for(let i=0;i<7;i++){const d=Math.abs((a[k]||[])[i]-b[k][i]);if(!(d<=1e-12))bad.push(nm+'.'+k+'['+i+'] '+(a[k]||[])[i]+' vs '+b[k][i]);if(d>worst){worst=d;where=nm+'.'+k+'['+i+']';}}});});
 ok(!bad.length,'TF1: torusField agrees with the spec re-derived here on all '+ROSTER.length+' reference people, every scalar and every seat'+(bad.length?'; first: '+bad.slice(0,4).join('; '):''));
 say('largest gap from the spec over the roster: '+worst.toExponential(2)+' at '+(where||'nowhere'));

 const I1=[1,1,1,1,1,1,1], zero=[0,0,0,0,0,0,0];
 const clear=TF(zero,I1);
 ok(clear.G===1,'TF2: G is exactly 1 when every seat is open, read '+clear.G);
 let mono=true,prevG=1;for(let m=.2;m<=.521;m+=.04){const G=TF([0,0,m,0,0,0,0],I1).G;if(!(G<prevG))mono=false;prevG=G;}
 ok(mono,'TF3: G strictly falls as one seat closes past CHAR_SEAT_LO');
 const one=TF([0,0,.9,0,0,0,0],I1).G, two=TF([0,0,.9,0,0,.9,0],I1).G;
 ok(two<one,'TF4: a second closed seat lowers G again, '+f2(one)+' to '+f2(two)+' (a weakest link would read both the same)');
 ok(near(one,7/(6+1/(1-K.TORUS_BLOCK)),1e-12),'TF5: one hard block in seven is the series answer 7/(6+1/(1-block)), '+one.toFixed(4));
 let even=true;[0,.25,.35,.45,.9].forEach(m=>{const t=TF([m,m,m,m,m,m,m],[.4,.4,.4,.4,.4,.4,.4]);t.shape.forEach(x=>{if(!near(x,1,1e-12))even=false;});});
 ok(even,'TF6: shape is 1 at every seat for an evenly loaded chain, however heavy');
 ok(clear.turb===0,'TF7: a clear chain has no turbulence, read '+clear.turb);
 const alt=TF([.9,0,.9,0,.9,0,.9],I1), ev=TF([.9,.9,.9,.9,0,0,0],I1);
 ok(alt.turb>ev.turb,'TF8: alternating closed and clear reads more turbulent than the same load in one block, '+f2(alt.turb)+' against '+f2(ev.turb));
 const evenHalf=TF([.35,.35,.35,.35,.35,.35,.35],I1);
 ok(evenHalf.turb<alt.turb&&evenHalf.V<clear.V,'TF9: an evenly half loaded chain is slower than clear and smoother than alternating, V '+f2(evenHalf.V)+' turb '+f2(evenHalf.turb));
 const nul=TF(zero,[null,null,null,null,null,null,null]), noIg=TF(zero,null);
 ok(nul.s.every(x=>near(x,K.TORUS_IG0,1e-12))&&noIg.s.every(x=>near(x,K.TORUS_IG0,1e-12)),
  'TF10: an unanswered seat radiates at the integrity floor '+K.TORUS_IG0+', not on a guess of full, read '+f2(nul.s[0]));
 ok(clear.V===1&&TF([.9,.9,.9,.9,.9,.9,.9],I1).V>=K.TORUS_V_FLOOR-1e-12,'TF11: V is 1 clear and never below its floor closed');
 /* a block anywhere slows the whole loop: V is one number, not a per seat local */
 ok(typeof clear.V==='number','TF12: velocity is one number for the loop, the series current');
 if(typeof E.torusRadiusAt==='function'){
  let inC=true;ROSTER.forEach(nm=>{const r=ref(nm),t=TF(r.seats.map(s=>s.weight),r.seats.map(s=>s.ig));
   for(let y=-1.3;y<=1.1;y+=.05){const m=E.torusRadiusAt(t,y);if(!(m>=.3-1e-12&&m<=1.4+1e-12))inC=false;}});
  ok(inC,'TF13: torusRadiusAt stays inside the renderer clamp .3 to 1.4 on every person at every height');
  const rr=ref('Ana'),t=TF(rr.seats.map(s=>s.weight),rr.seats.map(s=>s.ig));
  ok(near(E.torusRadiusAt(t,K.CHAR_SEAT_Y[3]),cl(t.shape[3]*t.reachEff,.3,1.4),1e-12),'TF14: torusRadiusAt at a seat is that seat\'s shape times the reach');
 } else say('torusRadiusAt not built: TF13 and TF14 not run');
}

/* ---------- AU: the aura, additive ---------- */
g('AU  auricField(r).aura');
ok(typeof E.auricField==='function','AU0: auricField exists');
const rows=[];
if(typeof E.auricField==='function')ROSTER.forEach(nm=>{const r=ref(nm),af=E.auricField(r);rows.push({nm,r,af});});
const hasAura=rows.length&&rows.every(x=>x.af&&x.af.aura&&typeof x.af.aura.level==='number');
ok(hasAura,'AU1: auricField carries an aura with a level on every reference person');
if(rows.length){
 /* biofield: the same mean of charSeatState's opens over seatRows that it was before this build */
 let bioSame=true;rows.forEach(({r,af})=>{const st=E.charSeatState(r.seats.map(s=>s.weight),r.seats.map(s=>s.ig),cl(r.CQ/100,0,1));
  const m=st.open.reduce((a,x)=>a+x,0)/st.open.length;if(af.biofield!==m)bioSame=false;});
 ok(bioSame,'AU2: biofield is exactly (===) the mean of charSeatState\'s seven opens, the formula the sibling branch reads');
 ok(rows.every(({af})=>Array.isArray(af.seats)&&af.seats.length===7&&Array.isArray(af.leaks)),'AU3: seats and leaks keep their shape');
}
if(hasAura){
 let between=true,wsum=true,domOk=true,shareOk=true;
 rows.forEach(({af,nm})=>{const o=af.seats.map(s=>s.open),a=af.aura,mx=Math.max(...o);
  if(!(a.level>=af.biofield-1e-12&&a.level<=mx+1e-12))between=false;
  const h=o.map((x,k)=>x*(1+K.AURA_CROWN_B*k/6));let d=0;h.forEach((x,k)=>{if(x>h[d])d=k;});
  const hp=h.map(x=>Math.pow(x,K.AURA_P)),hs=hp.reduce((p,x)=>p+x,0);
  const lv=Math.pow(o.reduce((p,x)=>p+Math.pow(x,K.AURA_P),0)/7,1/K.AURA_P);
  if(!near(a.level,lv,1e-12))between=false;
  if(hs>0){const ws=a.weights.reduce((p,x)=>p+x,0);if(!near(ws,1,1e-12))wsum=false;
   if(a.dominant!==af.seats[d].seat)domOk=false;if(!near(a.share,hp[d]/hs,1e-12))shareOk=false;}
  else if(a.dominant!==null||a.share!==0)domOk=false;});
 ok(between,'AU4: aura.level is the power mean of the opens and lies between biofield and the strongest seat, every person');
 ok(wsum,'AU5: the colour weights sum to 1 wherever anything is open');
 ok(domOk,'AU6: the dominant seat is the crown weighted strongest, ties to the lower seat, and none when nothing is open');
 ok(shareOk,'AU7: share is the dominant seat\'s own weight');
 /* ties go to the crown-weighted top on an evenly open field */
 const ros=rows.find(x=>x.nm==='Rosa');
 if(ros)ok(ros.af.aura.dominant==='Crown','AU8: an evenly open field is taken by the crown, read '+ros.af.aura.dominant);
 /* built case: a clearly stronger lower seat beats a weaker crown */
 const built=E.auricField({seats:E.BANDS.map((b,k)=>({seat:b,weight:k===0?0:(k===6?.4:.9),ig:1})),CQ:100});
 ok(built.aura.dominant==='Root','AU9: a clearly stronger root is not overruled by a dimmer crown, read '+built.aura.dominant);
}
if(typeof E.auraAt==='function'&&hasAura){
 const a=rows.find(x=>x.nm==='Rosa').af.aura;
 ok(E.auraAt(a,K.AURA_R,0)===0&&E.auraAt(a,K.AURA_R*1.5,0)===0&&E.auraAt(a,5,-1)===0,'AU10: auraAt is exactly 0 at and past its reach');
 ok(E.auraAt(a,0,-.99)>E.auraAt(a,0,.97),'AU11: the aura is stronger at the head than at the feet, '+f2(E.auraAt(a,0,-.99))+' against '+f2(E.auraAt(a,0,.97)));
 let mono=true,pv=Infinity;for(let d=0;d<K.AURA_R;d+=K.AURA_R/40){const v=E.auraAt(a,d,0);if(v>pv+1e-15)mono=false;pv=v;}
 ok(mono,'AU12: and it never rises moving away from the skin');
} else say('auraAt not built, AU10 to AU12 not run');

/* chordOf, the torus and aura half of the board's one read API, if built:
   unread is null, and what it carries is exactly the two functions' answers */
if(typeof E.chordOf==='function'&&canTF&&hasAura){
 ok(E.chordOf({unread:true,seats:[]})===null&&E.chordOf(null)===null,'CH1: chordOf of an unread reading is null');
 /* a reference person compute() calls unread (Rosa holds nothing at all)
    has no chord, by the ruling; every other one must carry both answers */
 let same=true,unr=[],read=0;ROSTER.forEach(nm=>{const r=ref(nm),c=E.chordOf(r);
  if(r.unread){if(c!==null)same=false;unr.push(nm);return;}
  read++;const t=TF(r.seats.map(s=>s.weight),r.seats.map(s=>s.ig)),a=E.auricField(r).aura;
  if(!c||JSON.stringify(c.torus)!==JSON.stringify(t)||JSON.stringify(c.aura)!==JSON.stringify(a))same=false;});
 ok(same,'CH2: chordOf(r) carries exactly torusField and auricField(r).aura on the '+read+' read reference people, and null on the unread ('+(unr.join(' ')||'none')+')');
} else say('chordOf not built, CH1 and CH2 not run');

/* ---------- ST: the stage read, the one object the Avatar's centre draws from ---------- */
g('ST  stageRead(r), five engine reads folded into one and nothing else (Avatar round 3, step 6)');
ok(typeof E.stageRead==='function','ST0: stageRead exists in the engine');
if(typeof E.stageRead==='function'){
 const r=ref('Sofia'), sr=E.stageRead(r);
 const af=E.auricField(r), ch=E.chordOf(r), c=Math.min(1,Math.max(0,r.CQ/100));
 ok(sr&&Math.abs(sr.weights.reduce((a,x)=>a+x,0)-1)<1e-12,'ST1: the aura weights it carries sum to one, '+(sr&&sr.weights.reduce((a,x)=>a+x,0)));
 ok(sr&&JSON.stringify(sr.weights)===JSON.stringify(af.aura.weights)&&JSON.stringify(sr.aura)===JSON.stringify(af.aura)&&JSON.stringify(sr.aura)===JSON.stringify(ch.aura),'ST2: weights and aura are auricField(r).aura, whole, and chordOf(r).aura');
 ok(sr&&JSON.stringify(sr.torus)===JSON.stringify(E.torusField(r.seats.map(s=>s.weight),r.seats.map(s=>s.ig))),'ST3: torus is torusField of the seven seat weights and integrities');
 ok(sr&&sr.lit.length===7&&sr.lit.every((v,k)=>v===E.charLit(k,c)),'ST4: lit[k] is charLit(k, CQ/100) for all seven seats, '+(sr&&sr.lit.map(f2).join(' ')));
 ok(sr&&sr.lit.slice(0,5).every(v=>v===1)&&near(sr.lit[5],.5508,.0005)&&sr.lit[6]===0,'ST5: Sofia reads Root to Throat fully lit, the Third eye about half (.5508) and the Crown dark');
 ok(sr&&sr.open.every((v,k)=>v===af.seats[k].open),'ST6: open[k] is auricField(r).seats[k].open');
 ok(sr&&sr.hz===649&&near(E.ahsOf(E.ahsSc(r)).hz,648.52,.005),'ST7: the Hz it carries is the 649 the right panel prints, read off the signature, '+(sr&&sr.hz));
 ok(sr&&sr.chordHz===ch.hz&&sr.chord.hz===ch.hz&&sr.chordHz!==sr.hz,'ST8: chordHz is chordOf(r).hz, the mean of the 112 tones, kept apart from the signature Hz');
 ok(sr&&sr.addr.length===112&&sr.nodes===112&&JSON.stringify(sr.addr)===JSON.stringify(E.addrField()),'ST9: addr is addrField(), the 112 addresses, and nodes counts them');
 ok(sr&&sr.cq===r.CQ&&sr.answered===E.cqSuff(r).answered&&sr.answered===sr.of&&sr.cq===E.cqFigure(r),'ST10: cq is r.CQ, answered and of are cqSuff\'s, and Sofia has answered every law ('+(sr&&sr.answered)+' of '+(sr&&sr.of)+')');
 ok(sr&&sr.aura.weights[6]===0,'ST11: the Crown, dark, owns none of the aura');
 ok(sr&&sr.bands&&JSON.stringify(sr.bands)===JSON.stringify(E.bandStack(r.seats.map(x=>x.ig==null?null:x.weight),E.auricField(r).aura.level))&&sr.bands.insideOut.length===7,'ST15: bands is bandStack over the seat resistances and the aura level, seven bands for Sofia');
 ok(E.stageRead(null)===null&&E.stageRead({unread:true})===null,'ST12: no reading, no stage read');
 /* it reads and writes nothing: the compute result is the same object before and after, and CQ does not move */
 const before=JSON.stringify([r.CQ,r.DQ,r.SQ]); E.stageRead(r); ok(JSON.stringify([r.CQ,r.DQ,r.SQ])===before,'ST13: reading it moves neither CQ, DQ nor SQ');
 let allsum=true; ROSTER.forEach(nm=>{const q=E.stageRead(ref(nm)); if(!q)return; const t=q.weights.reduce((a,x)=>a+x,0); if(!(Math.abs(t-1)<1e-9||t===0))allsum=false;});
 ok(allsum,'ST14: on every reference person the weights sum to one, or to nothing when nothing is open');
}

/* ---------- OS: the oscillation travels up ---------- */
g('OS  charOscAt, the flow goes up and out of the crown');
ok(typeof E.charOscAt==='function','OS0: charOscAt exists');
if(typeof E.charOscAt==='function'){
 const o={amp:1,rate:.3,wave:1,len:LEN};
 const tr=track((y,ph)=>E.charOscAt(o,y,ph),0,5,.02);
 say('wave crest, phase 0 to .10 in steps of .02: '+tr.map(y=>y.toFixed(4)).join(' '));
 ok(tr[5]<tr[0]-.1,'OS1: the crest moves toward negative y, the crown, as the phase grows: '+tr[0].toFixed(4)+' at phase 0, '+tr[5].toFixed(4)+' at phase .10');
 const ob=E.charOscillation(1);let same=true;
 if(E.charOscAt.length>=5)for(let y=-1.2;y<=1;y+=.1)for(let ph=0;ph<1;ph+=.07){if(E.charOscAt(ob,y,ph)!==E.charOscAt(ob,y,ph,0,0))same=false;}
 ok(E.charOscAt.length<5||same,'OS2: three arguments equal five with az 0 and turb 0'+(E.charOscAt.length<5?' (no helix arguments built)':''));
 let bnd=true;for(let y=-1.2;y<=1;y+=.05)for(let ph=0;ph<1;ph+=.03)for(const t of [0,.5,1]){const v=E.charOscAt(ob,y,ph,1.3,t);
  if(!(v>0&&Math.abs(v-1)<=ob.amp*1.5+1e-12))bnd=false;}
 ok(bnd,'OS3: at full vitality and any turbulence the swing stays within one and a half times the amplitude');
}

/* ---------- SR: the source, callers of the old shape ---------- */
g('SR  the old shape still has what its callers read');
const UI=path.join(ROOT,'atuned_src','ui');
const strip=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:])\/\/.*$/gm,'$1');
const ch=fs.existsSync(path.join(UI,'chcloud.js'))?strip(fs.readFileSync(path.join(UI,'chcloud.js'),'utf8')):'';
if(typeof E.charSeatState==='function'){
 const st=E.charSeatState([.1,.3,.5,.2,.6,.1,.4],[1,1,1,1,1,1,1],.6);
 const readsSt=[...new Set([...ch.matchAll(/\bst\.(\w+)\b/g)].map(m=>m[1]))];
 const lost=readsSt.filter(k=>!(k in st));
 ok(!lost.length,'SR1: every field chcloud.js reads off charSeatState\'s answer still exists ('+readsSt.join(' ')+')'+(lost.length?', missing: '+lost.join(' '):''));
}
const uiAll=fs.readdirSync(UI).filter(f=>f.endsWith('.js')).map(f=>[f,strip(fs.readFileSync(path.join(UI,f),'utf8'))]);
const seatgyReaders=uiAll.filter(([f,s])=>/CHC\.SEATGY\b/.test(s)).map(([f])=>f);
const seatgyExported=/\bSEATGY\s*:/.test(ch);
ok(!seatgyReaders.length||seatgyExported,'SR2: CHC.SEATGY is still exported while '+(seatgyReaders.join(' ')||'nothing')+' reads it');

/* ---------- CS: reported, not gated ---------- */
g('CS  charSeatState and an unanswered seat (REPORTED, NOT GATED)');
if(typeof E.charSeatState==='function'){
 const a=E.charSeatState([0,0,0,0,0,0,0],[null,null,null,null,null,null,null],1),b=E.charSeatState([0,0,0,0,0,0,0],[1,1,1,1,1,1,1],1);
 say('bulge at the root, integrity unanswered: '+a.bulge[0].toFixed(4)+', integrity full: '+b.bulge[0].toFixed(4)
  +(a.bulge[0]===b.bulge[0]?'. Still read as full. The named defect stands, untouched.':'. No longer read as full.'));
}

console.log('\n'+P+' passed, '+F+' failed');
process.exit(F?1:0);
