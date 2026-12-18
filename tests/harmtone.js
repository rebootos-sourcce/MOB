#!/usr/bin/env node
/* ============================================================
   THE TONE OF A STACK LEVEL, AN ADDRESS, AND THE NERVE PATHS, headless.
   18 December, the last three items of the Harmonic module, shipped as the
   team's pick on the owner's no blockers ruling:

     a tone for every stack level   a press on a Chain rung plays it and its
                                    hover says its hertz
     a tone for every address       a press on the Body map plays it and its
                                    hover says its hertz
     energy body connections        the cited nerve paths between addresses,
                                    behind a switch that is off at the start

   And the open question, closed by the same pick: CHARGE SETS THE TONE, the
   way the Field hum's loudness reads charge. chordOf keeps its clarity
   weighting, which is the Avatar's reading of the light that shows through;
   this is the reading of what is still held.

   WHAT IT HOLDS, each a named check below:

     OK  the method, on known cases, before anything is trusted
     AT  an address's tone is the register's, exactly, all 112
     LT  every live saboteur, complex, hyper complex and super complex on
         every read reference person: the notes that play are the notes
         sonifyScope names, each weighed by the charge its addresses hold,
         the weights sum to one, and the hertz is their charge weighted
         mean, inside the lowest and highest note
     CH  it is charge and not clarity: on at least one real pattern the
         number differs from chordOf's clarity weighted one
     NL  the nerve paths: one per NERVEPATH entry, its addresses read off
         the cited waypoints and nothing else, never one from NERVEGAP,
         and the held count is the addresses holding charge
     RO  read only: no node, no reading figure and no setting moves

   env ENGINE=path  runs against another engine.js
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

const NAMES=['levelTone','nerveLinks','chordOf','sonifyScope','sonifyRegister','leaves','compute','S','NODES','BY','PEOPLE',
 'LAWSET','CHARGES','SINAMES','LAW_UNSET','buildSoul','NERVEPATH','NERVEGAP','insFind'];
const ctx={module:{exports:{}}}; vm.createContext(ctx);
const E=vm.runInContext(fs.readFileSync(ENGINE,'utf8')+'\n;({'+NAMES.map(n=>n+':typeof '+n+'!=="undefined"?'+n+':null').join(',')+'})',
 ctx,{filename:path.basename(ENGINE)});
const missing=NAMES.filter(n=>E[n]==null);
if(missing.length){console.log('FAIL  the engine does not carry: '+missing.join(' '));process.exit(1);}

/* the reference person loader tests/chordfunc.js uses, unchanged */
const ref=n=>{const p=E.PEOPLE.find(x=>x.nm===n);
 E.S.doms=[p.dom];E.S.arcs=[p.a1,p.a2];E.S.roots=[];E.buildSoul();
 E.CHARGES.forEach(c=>{E.S.charge[c]=p.c[c]||0;E.S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=E.LAWSET[n];E.SINAMES.forEach(l=>E.S.law[l]=LS[l]!==undefined?LS[l]:LS._);
 E.SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});return E.compute();};
const KINDS={sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'};
const MODES=['linear','harmonic'];
const sqOf=(r,i)=>{const j=E.NODES.findIndex(n=>n.i===i);return Math.min(10,Math.max(0,+r.SQ[j]||0));};

/* the re-derivation, from the scope, the reading and nothing else: a carrier
   weighs the charge of every leaf whose note it is (a seat anchor carrier
   weighs every leaf on that seat), shares of the total, even when nothing
   holds charge */
const byHand=(r,kind,nm,mode)=>{
 const sc=E.sonifyScope({kind:kind,nm:nm},r,mode), o=E.insFind(r,kind,nm);
 const ids=[...new Set(E.leaves(o).map(n=>n.i))];
 const anchors=sc.carriers.length&&sc.carriers[0].source==='seat-anchor';
 const w=sc.carriers.map(c=>ids.reduce((a,i)=>{
  /* a seat scope with no anchor falls back to the whole field's, whose
     first carrier is some other seat: a field anchor address (the four past
     Root and Crown) has no seat note, so it must weigh nothing here. The
     first cut of this check read that fallback and handed their charge to
     Root, which was the probe's bug and not the engine's */
  const seat=anchors?E.sonifyScope({kind:'seat',nm:E.BY[i].b},r,mode):null;
  const hit=anchors?(seat.kind==='seat'&&seat.carriers[0].hz===c.hz)
   :(E.sonifyRegister({kind:'address',id:i},mode)||{}).hz===c.hz;
  return a+(hit?sqOf(r,i)/10:0);},0));
 const t=w.reduce((a,x)=>a+x,0), share=w.map(x=>t>0?x/t:1/w.length);
 const hz=sc.carriers.reduce((a,c,j)=>a+c.hz*share[j],0);
 return {sc:sc, share:share, hz:Math.round(hz*100)/100};};

/* ---------- OK ---------- */
g('OK  the method, against known cases first');
ok(E.levelTone(null,{kind:'sab',nm:'Micromanager'},'harmonic')===null,'OK1: no reading, no pattern tone');
const a1=E.levelTone(null,{kind:'addr',i:1},'harmonic');
ok(!!a1&&a1.hz===E.sonifyRegister({kind:'address',id:1},'harmonic').hz,'OK1b: an address\'s note is the figure\'s and needs no reading, '+(a1&&a1.hz)+' Hz');
ok(E.levelTone({unread:true},{kind:'sab',nm:'x'},'harmonic')===null,'OK2: an unread reading has no tone');
const rJ=ref('James');
ok(E.levelTone(rJ,{kind:'sab',nm:'No such saboteur'},'harmonic')===null,'OK3: a pattern the reading does not hold has no tone, never a guess');
ok(E.levelTone(rJ,{kind:'addr',i:999},'harmonic')===null,'OK4: an address that does not exist has no tone');
ok(E.levelTone(rJ,{kind:'sab',nm:'Micromanager'},'bogus')===null,'OK5: an unknown register mode has no tone');
ok(E.levelTone(rJ,null,'harmonic')===null&&E.levelTone(rJ,{kind:'addr',i:'1'},'harmonic')===null&&E.levelTone(rJ,{kind:'mask',nm:'Adult'},'harmonic')===null,
 'OK5b: no selection, an address named by a string, and a kind with no leaves (a mask) have no tone');
const mm=E.levelTone(rJ,{kind:'sab',nm:'Micromanager'},'harmonic'), mmH=byHand(rJ,'sab','Micromanager','harmonic');
ok(!!mm&&mm.carriers.length>=2,'OK6: James\'s Micromanager sounds more than one note, so a weighting can show ('+(mm?mm.carriers.length:0)+')');
const plain=mm?mm.carriers.reduce((a,c)=>a+c.hz,0)/mm.carriers.length:null;
ok(mm&&near(mm.hz,mmH.hz,.011)&&!near(mm.hz,plain,.01),'OK7: the engine\'s '+(mm&&mm.hz)+' is the hand\'s '+mmH.hz+' and not the plain mean '+(plain||0).toFixed(2));

/* ---------- AT ---------- */
g('AT  an address sounds its own register note');
let atBad=[];
MODES.forEach(md=>E.NODES.forEach(n=>{const t=E.levelTone(rJ,{kind:'addr',i:n.i},md), reg=E.sonifyRegister({kind:'address',id:n.i},md);
 if(!t){atBad.push(md+' '+n.i+' none');return;}
 if(t.hz!==reg.hz)atBad.push(md+' '+n.i+' '+t.hz+' vs '+reg.hz);
 if(t.carriers.length!==1||t.carriers[0].hz!==reg.hz||t.carriers[0].w!==1)atBad.push(md+' '+n.i+' carriers');
 if(t.key!=='address:'+n.i)atBad.push(md+' '+n.i+' key '+t.key);}));
ok(!atBad.length,'AT1: in both registers, all '+E.NODES.length+' addresses (108 somatic and 4 field anchors) sound exactly their register note, one carrier at full weight'+(atBad.length?'; first: '+atBad.slice(0,4).join('; '):''));

/* ---------- LT ---------- */
g('LT  every live pattern on every read person');
const ROSTER=E.PEOPLE.map(p=>p.nm), READ=ROSTER.filter(n=>!ref(n).unread);
let ltBad=[], ltN=0;
READ.forEach(nm=>{const r=ref(nm);
 Object.keys(KINDS).forEach(k=>(r[KINDS[k]]||[]).forEach(o=>MODES.forEach(md=>{
  const t=E.levelTone(r,{kind:k,nm:o.nm},md), h=byHand(r,k,o.nm,md); ltN++;
  const tag=nm+' '+k+':'+o.nm+' '+md;
  if(!t){ltBad.push(tag+' none');return;}
  if(t.carriers.map(c=>c.hz).join()!==h.sc.carriers.map(c=>c.hz).join())ltBad.push(tag+' notes differ from sonifyScope');
  const sum=t.carriers.reduce((a,c)=>a+c.w,0);
  if(!near(sum,1,1e-9))ltBad.push(tag+' weights sum '+sum);
  t.carriers.forEach((c,j)=>{if(!near(c.w,h.share[j],1e-9))ltBad.push(tag+' weight '+c.hz+' '+c.w+' vs '+h.share[j]);});
  if(!near(t.hz,h.hz,.011))ltBad.push(tag+' hz '+t.hz+' vs '+h.hz);
  const lo=Math.min(...t.carriers.map(c=>c.hz)), hi=Math.max(...t.carriers.map(c=>c.hz));
  if(!(t.hz>=lo-.01&&t.hz<=hi+.01))ltBad.push(tag+' hz outside its notes');
  if(t.key!==h.sc.key)ltBad.push(tag+' key');})));});
say('read reference people: '+READ.length+' of '+ROSTER.length+', pattern and register cases: '+ltN);
ok(ltN>0&&!ltBad.length,'LT1: every case plays sonifyScope\'s notes, weighed by charge to a sum of one, and reads their charge weighted mean'+(ltBad.length?'; '+ltBad.length+' bad, first: '+ltBad.slice(0,4).join('; '):''));

/* ---------- CH ---------- */
g('CH  charge, not clarity');
let chDiff=0, chSame=0;
READ.forEach(nm=>{const r=ref(nm), c=E.chordOf(r);
 Object.keys(KINDS).forEach(k=>(c[KINDS[k]]||[]).forEach(x=>{
  const t=E.levelTone(r,{kind:k,nm:x.nm},'harmonic'); if(!t||x.hz==null)return;
  if(t.carriers[0].source==='seat-anchor')return;
  if(near(t.hz,x.hz,.02))chSame++;else chDiff++;}));});
ok(chDiff>0,'CH1: the charge weighted number differs from chordOf\'s clarity weighted one on '+chDiff+' patterns ('+chSame+' agree, where one note or even charge makes the two the same)');

/* ---------- NL ---------- */
g('NL  the nerve paths between addresses');
const NL=E.nerveLinks(rJ), ids=new Set(E.NODES.map(n=>n.i));
const want=E.NERVEPATH.map(p=>[...new Set(p.w.map(q=>typeof q==='number'?q:(q.id!=null?q.id:q.at)))]);
ok(NL.length===E.NERVEPATH.length,'NL1: one connection per cited path, '+NL.length+' of '+E.NERVEPATH.length);
let nlBad=[];
NL.forEach((x,j)=>{const p=E.NERVEPATH[j];
 if(x.nm!==p.nm||x.k!==p.k)nlBad.push(j+' name or class');
 if(x.ids.join()!==want[j].join())nlBad.push(p.nm+' ids '+x.ids.join()+' vs '+want[j].join());
 if(x.ids.length<2)nlBad.push(p.nm+' joins fewer than two');
 if(x.ids.some(i=>!ids.has(i)))nlBad.push(p.nm+' names an address that does not exist');
 const held=x.ids.filter(i=>sqOf(rJ,i)>0).length;
 if(x.held!==held)nlBad.push(p.nm+' held '+x.held+' vs '+held);
 const top=Math.max(...x.ids.map(i=>sqOf(rJ,i)));
 if(x.sq!==top)nlBad.push(p.nm+' sq '+x.sq+' vs '+top);});
ok(!nlBad.length,'NL2: each joins the addresses its cited waypoints name, in order, once each, and counts the ones holding charge'+(nlBad.length?'; '+nlBad.slice(0,4).join('; '):''));
const gapNm=new Set(E.NERVEGAP.map(x=>x.nm)), fromGap=NL.filter(x=>gapNm.has(x.nm)).map(x=>x.nm);
ok(!fromGap.length,'NL3: no path from NERVEGAP, the relationships no page gives a guide point for, is ever drawn'+(fromGap.length?': '+fromGap.join(', '):''));
/* a hand built reading with no SQ reads the live field, chordOf's own rule */
const live=E.nerveLinks({}), liveSq=i=>Math.min(10,Math.max(0,+E.BY[i].sq||0));
ok(live.every(x=>x.held===x.ids.filter(i=>liveSq(i)>0).length),'NL3b: a reading with no SQ of its own counts the live field\'s charge');
const blank=E.nerveLinks(null);
ok(blank.length===NL.length&&blank.every(x=>x.held===0&&x.sq===0),'NL4: with no reading the paths still stand and none is held');

/* ---------- RO ---------- */
g('RO  read only');
const r0=ref('James'), snap=JSON.stringify(r0.SQ)+'|'+E.NODES.map(n=>n.sq).join()+'|'+JSON.stringify(E.S.charge);
E.NODES.forEach(n=>E.levelTone(r0,{kind:'addr',i:n.i},'harmonic'));
Object.keys(KINDS).forEach(k=>(r0[KINDS[k]]||[]).forEach(o=>E.levelTone(r0,{kind:k,nm:o.nm},'linear')));
E.nerveLinks(r0);
ok(snap===JSON.stringify(r0.SQ)+'|'+E.NODES.map(n=>n.sq).join()+'|'+JSON.stringify(E.S.charge),'RO1: the reading, every node and the settings are unchanged after every call');

console.log('\n'+P+' passed, '+F+' failed');
process.exit(F?1:0);
