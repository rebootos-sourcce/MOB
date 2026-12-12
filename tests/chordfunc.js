/* ============================================================
   THE CHORD, ITS AMPLITUDE AND TONE HALF, HELD HEADLESS.
   node tests/chordfunc.js
   ENGINE overrides the build product (default engine.js at the repo root).

   Task chord-of-function, boards/main/modules/harmonic-unification, 12
   December. chordOf(r) held the torus and the aura alone; it now carries,
   beside them, a power for each of the 112 addresses, the clear share
   squared, each address's own register tone, the power weighted composite of
   all 112, and the power weighted mean tone of every live saboteur, complex,
   hyper complex and super complex instance on the reading.

   Nothing here copies the engine's arithmetic. Every number is re-derived
   from r.SQ, the register (sonifyRegister) and the instances' own parts, and
   the two must agree.

     OK  the method first: unread and null read null, and the hand re-derivation
         tells a power weighted mean from a plain one on a real saboteur, so a
         chord that dropped its weights would fail here and not slip past.
     AD  the 112: every address once, in NODES order, power in 0 to 1 and
         equal to (1 - sq/10)^2 off r.SQ, tone equal to the register's.
     CZ  the composite: re-derived over all 112, inside the register's span,
         and not the same number for two people with different fields.
     ST  the stack: James's Micromanager by hand, every saboteur, complex,
         hyper and super complex on three people re-derived over its leaves.
     RO  read only: chordOf moves no node, no reading figure and no setting,
         and an old reading's chord is of that reading even after compute()
         has run again for somebody else.
     TA  the torus and the aura are what the stub returned before this, byte
         for byte, on every read reference person.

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
const near=(a,b,t)=>a!=null&&b!=null&&Math.abs(a-b)<=t;

const NAMES=['chordOf','torusField','auricField','sonifyRegister','leaves','compute','S','NODES','PEOPLE','LAWSET',
 'CHARGES','SINAMES','LAW_UNSET','buildSoul','REGISTER_LO','REGISTER_HI','CHORD_MODE'];
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=vm.runInContext(fs.readFileSync(ENGINE,'utf8')+'\n;({'+NAMES.map(n=>n+':typeof '+n+'!=="undefined"?'+n+':null').join(',')+'})',
 ctx,{filename:path.basename(ENGINE)});
const missing=NAMES.filter(n=>E[n]==null);
if(missing.length){console.log('FAIL  the engine does not carry: '+missing.join(' '));process.exit(1);}

/* the reference person loader tests/torusaura.js uses, unchanged */
const ref=n=>{const p=E.PEOPLE.find(x=>x.nm===n);
 E.S.doms=[p.dom];E.S.arcs=[p.a1,p.a2];E.S.roots=[];E.buildSoul();
 E.CHARGES.forEach(c=>{E.S.charge[c]=p.c[c]||0;E.S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=E.LAWSET[n];E.SINAMES.forEach(l=>E.S.law[l]=LS[l]!==undefined?LS[l]:LS._);
 E.SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});return E.compute();};

/* the re-derivation, from the reading and the register and nothing else */
const tone=i=>{const x=E.sonifyRegister({kind:'address',id:i},E.CHORD_MODE);return x?x.hz:null;};
const power=(r,j)=>{const c=1-Math.min(10,Math.max(0,r.SQ[j]))/10;return c*c;};
const byId=r=>{const o={};E.NODES.forEach((n,j)=>{o[n.i]={amp:power(r,j),hz:tone(n.i)};});return o;};
const wmean=(ids,by)=>{let w=0,f=0;ids.forEach(i=>{const x=by[i];if(x.hz==null)return;w+=x.amp;f+=x.amp*x.hz;});
 return w>0?f/w:null;};
const pmean=(ids,by)=>ids.reduce((a,i)=>a+by[i].hz,0)/ids.length;
const leafIds=o=>[...new Set(E.leaves(o).map(n=>n.i))].sort((a,b)=>a-b);

/* ---------- OK ---------- */
g('OK  the method, against known cases first');
ok(E.chordOf(null)===null,'OK1: chordOf(null) is null');
ok(E.chordOf({unread:true,seats:[]})===null,'OK2: chordOf of an unread reading is null');
const rRosa=ref('Rosa');
ok(rRosa.unread&&E.chordOf(rRosa)===null,'OK3: Rosa, who holds nothing, reads unread and has no chord');
const rJ=ref('James'), cJ=E.chordOf(rJ), byJ=byId(rJ);
const mmJ=rJ.sabs.find(s=>s.nm==='Micromanager'), mmC=cJ&&cJ.sabs.find(s=>s.nm==='Micromanager');
ok(!!mmJ&&!!mmC,'OK4: James carries a live Micromanager, the case ST1 works by hand');
const mmIds=mmJ?leafIds(mmJ):[];
ok(mmIds.length>=2,'OK5: and it sits on more than one address ('+mmIds.join(',')+'), so a weighting can show');
const wJ=wmean(mmIds,byJ), pJ=mmIds.length?pmean(mmIds,byJ):null;
ok(!near(wJ,pJ,.01),'OK6: the hand derivation tells the power weighted mean '+(wJ||0).toFixed(2)+' from the plain mean '+(pJ||0).toFixed(2));
ok(mmC&&!near(mmC.hz,pJ,.01),'OK7: and the engine\'s answer, '+(mmC&&mmC.hz)+', is not the plain mean');

/* ---------- AD ---------- */
g('AD  the 112');
const ROSTER=E.PEOPLE.map(p=>p.nm);
const READ=ROSTER.filter(n=>!ref(n).unread);
say('reference people read: '+READ.length+' of '+ROSTER.length+' ('+ROSTER.filter(n=>READ.indexOf(n)<0).join(' ')+' unread)');
let adBad=[];
READ.forEach(nm=>{const r=ref(nm),c=E.chordOf(r);
 if(!c||!Array.isArray(c.addr)){adBad.push(nm+' no addr');return;}
 if(c.addr.length!==E.NODES.length)adBad.push(nm+' length '+c.addr.length);
 const seen={};c.addr.forEach(a=>{seen[a.i]=(seen[a.i]||0)+1;});
 for(let i=1;i<=112;i++)if(seen[i]!==1)adBad.push(nm+' address '+i+' appears '+(seen[i]||0)+' times');
 c.addr.forEach((a,j)=>{const n=E.NODES[j];
  if(a.i!==n.i||a.key!==n.k)adBad.push(nm+' order at '+j);
  if(!(a.amp>=0&&a.amp<=1))adBad.push(nm+' '+a.i+' amp out of 0 to 1: '+a.amp);
  if(!near(a.amp,power(r,j),1e-12))adBad.push(nm+' '+a.i+' amp '+a.amp+' vs '+power(r,j));
  if(a.sq!==r.SQ[j])adBad.push(nm+' '+a.i+' sq '+a.sq+' vs r.SQ '+r.SQ[j]);
  if(a.hz!==tone(a.i))adBad.push(nm+' '+a.i+' hz '+a.hz+' vs register '+tone(a.i));});});
ok(E.NODES.length===112,'AD0: the engine holds 108 somatic and 4 field anchors, '+E.NODES.length+' in all');
ok(!adBad.length,'AD1: on all '+READ.length+' read people, every address once in NODES order, power (1 - sq/10)^2 off r.SQ in 0 to 1, tone the register\'s'+(adBad.length?'; first: '+adBad.slice(0,4).join('; '):''));
const noTone=E.NODES.filter(n=>tone(n.i)==null).map(n=>n.i);
ok(!noTone.length,'AD2: every one of the 112 has a register tone'+(noTone.length?', missing: '+noTone.join(','):''));

/* ---------- CZ ---------- */
g('CZ  the composite over all 112');
let czBad=[];const czs={};
READ.forEach(nm=>{const r=ref(nm),c=E.chordOf(r),by=byId(r),ids=E.NODES.map(n=>n.i),want=wmean(ids,by);
 czs[nm]=c.hz;
 if(typeof c.hz!=='number'||!isFinite(c.hz))czBad.push(nm+' hz '+c.hz);
 else if(!near(c.hz,want,.005+1e-9))czBad.push(nm+' hz '+c.hz+' vs '+want);
 if(!(c.hz>=E.REGISTER_LO&&c.hz<=E.REGISTER_HI))czBad.push(nm+' hz '+c.hz+' outside '+E.REGISTER_LO+' to '+E.REGISTER_HI);});
ok(!czBad.length,'CZ1: on all '+READ.length+' read people the composite is the power weighted mean of the 112 register tones, to the hundredth, inside the register'+(czBad.length?'; first: '+czBad.slice(0,4).join('; '):''));
ok(czs.Gordon!=null&&czs.Wren!=null&&czs.Gordon!==czs.Wren,'CZ2: two different fields read two different composites, Gordon '+czs.Gordon+' and Wren '+czs.Wren);
say('composites: '+READ.map(n=>n+' '+czs[n]).join(', '));

/* ---------- ST ---------- */
g('ST  the live stack, tone over each instance\'s own leaves');
if(mmC){
 /* by hand: power at each of Micromanager's own addresses off James's r.SQ,
    tone off the register, the sum of power times tone over the sum of power */
 let w=0,f=0;
 mmIds.forEach(i=>{const j=E.NODES.findIndex(n=>n.i===i),c=1-rJ.SQ[j]/10,a=c*c,h=tone(i);
  say('Micromanager at '+i+': sq '+rJ.SQ[j].toFixed(3)+', power '+a.toFixed(4)+', tone '+h);w+=a;f+=a*h;});
 const hand=Math.round(f/w*100)/100;
 ok(mmC.hz===hand,'ST1: James\'s Micromanager reads '+mmC.hz+' Hz, and by hand '+hand);
 ok(JSON.stringify(mmC.ids)===JSON.stringify(mmIds),'ST2: over its own addresses '+mmIds.join(','));
}
const RUNG=['sabs','cxs','hys','sups'];
const STP=['James','Ana','Gordon'];
const cnt={sabs:0,cxs:0,hys:0,sups:0};let stBad=[];
STP.forEach(nm=>{const r=ref(nm),c=E.chordOf(r),by=byId(r);
 RUNG.forEach(k=>{
  if(!Array.isArray(c[k])||c[k].length!==r[k].length){stBad.push(nm+' '+k+' length');return;}
  r[k].forEach((o,x)=>{const e=c[k][x],ids=leafIds(o),want=wmean(ids,by);cnt[k]++;
   if(e.nm!==o.nm||e.kind!==o.kind)stBad.push(nm+' '+k+'['+x+'] is '+e.nm+' not '+o.nm);
   if(JSON.stringify(e.ids)!==JSON.stringify(ids))stBad.push(nm+' '+o.nm+' ids');
   if(want==null?e.hz!==null:!near(e.hz,want,.005+1e-9))stBad.push(nm+' '+o.nm+' hz '+e.hz+' vs '+want);
   if(!near(e.amp,ids.reduce((a,i)=>a+by[i].amp,0)/ids.length,1e-12))stBad.push(nm+' '+o.nm+' amp');});});});
ok(!stBad.length,'ST3: on '+STP.join(', ')+', every saboteur ('+cnt.sabs+'), complex ('+cnt.cxs+'), hyper complex ('+cnt.hys+') and super complex ('+cnt.sups+') reads the power weighted mean over its own leaves'+(stBad.length?'; first: '+stBad.slice(0,4).join('; '):''));
ok(cnt.cxs>0&&cnt.hys>0&&cnt.sups>0,'ST4: every rung above the saboteur was actually exercised');
/* a complex is a mean over its leaves, not a mean of its saboteurs' tones */
const cxJ=rJ.cxs.find(o=>{const a=leafIds(o.parts[0]),b=leafIds(o.parts[1]);return a.length!==b.length;});
if(cxJ){const e=cJ.cxs[rJ.cxs.indexOf(cxJ)],ids=leafIds(cxJ);
 ok(near(e.hz,wmean(ids,byJ),.005+1e-9),'ST5: James\'s '+cxJ.nm+' reads '+e.hz+' over its '+ids.length+' leaves');}
else say('ST5 not run: no complex of James\'s pairs two saboteurs of different sizes');

/* ---------- RO ---------- */
g('RO  read only, one way');
const rG=ref('Gordon');
const snapN=()=>JSON.stringify(E.NODES.map(n=>[n.sq,n.held,n.rep,n.pole,n.jq,n.open]));
const snapR=r=>JSON.stringify([r.CQ,r.DQ,r.SQ,r.PULL,r.EX,r.X,r.lawSQ,r.seats,r.sabs.length,r.cxs.length,r.hys.length,r.sups.length]);
const snapS=()=>JSON.stringify([E.S.charge,E.S.replace,E.S.law]);
const n0=snapN(),r0=snapR(rG),s0=snapS();
const cG=E.chordOf(rG);E.chordOf(rG);
ok(snapN()===n0,'RO1: no address node moved');
ok(snapR(rG)===r0,'RO2: CQ, DQ, SQ, the pull, expression, vitality, the seats and the stack on r are as compute() left them');
ok(snapS()===s0,'RO3: no charge, opposite or law moved');
ref('Sofia');
const cG2=E.chordOf(rG);
ok(JSON.stringify(cG2.addr)===JSON.stringify(cG.addr)&&cG2.hz===cG.hz,'RO4: Gordon\'s chord is still Gordon\'s after compute() ran for Sofia, because it reads r.SQ');

/* ---------- TA ---------- */
g('TA  the torus and the aura, against the stub that shipped');
const stub=r=>(!r||r.unread)?null:{torus:E.torusField(r.seats.map(s=>s.weight),r.seats.map(s=>s.ig)),aura:E.auricField(r).aura};
let taBad=[];
READ.forEach(nm=>{const r=ref(nm),c=E.chordOf(r),s=stub(r);
 if(JSON.stringify(c.torus)!==JSON.stringify(s.torus))taBad.push(nm+' torus');
 if(JSON.stringify(c.aura)!==JSON.stringify(s.aura))taBad.push(nm+' aura');});
ok(!taBad.length,'TA1: torus and aura byte identical to the shipped stub on all '+READ.length+' read people'+(taBad.length?'; '+taBad.join(' '):''));

console.log('\nchordfunc: '+P+' passed, '+F+' failed');
process.exit(F?1:0);
