/* ============================================================
   THE RELEASE FLAGSHIP, ENGINE HALF. node tests/relflagship.js

   Headless, on engine.js, in milliseconds. The team plan of 3 December
   (DECISIONS.md, "Release flagship: five linear nerve states, a spoken hit
   keeps its sentence in circulation, a first line is used once") names the
   defects its handoff found, and its start gate asks for each one as a test
   that fails on main for the stated reason before anything is fixed. Each
   group below is one of them, named after the defect, and the engine they
   were first run against is main at bf85d3f3:

     ENGINE=/path/to/main/engine.js node tests/relflagship.js

   fails every group for the reason its comment states, and the build from
   this change passes them. That is the instrument checked against a known
   bad case, which CLAUDE.md asks of every probe. The browser half of the
   list (Quiet not stilling the release, the reminder over a run, relSay
   asked after the line is drawn) and the release.js wiring of the helpers
   here wait on Quick Release, which rewrites those call sites tonight.
   ============================================================ */
const path=require('path'), crypto=require('crypto');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++; else {F++; console.log('  FAIL  '+m);}};
const has=fn=>typeof E[fn]==='function';
const J=JSON.stringify;
const CH=['Llimit','Rlimit','Ltruth','Rtruth'];
const NOW='2026-12-04T10:00:00.000Z';
const SID='rel_flagship_a1', SID2='rel_flagship_b2';
const clone=o=>JSON.parse(J(o));
const val=o=>E.validateProfile(clone(o));
/* a record that has opened the head of one address on every channel, the
   shape a first run leaves behind */
const ADDR=E.W.filter(n=>n.cf)[0].i;
const K=(ch,l)=>E.meterKey(ADDR,ch,l);
/* the position key, computed here as well so every group below still runs
   its reproduction against a build that has no meterPosKey */
const posKey=(k,p)=>has('meterPosKey')?E.meterPosKey(k,p)
 :(m=>m[0]+':'+m[1]+':'+((+m[2]+p)%E.LINES_PER_CH))(String(k).split(':'));
function fresh(nm){
 const p=E.blankProfile(nm||'flagship');
 E.meterRun(p,CH.map(c=>K(c,0)),NOW);
 return p;}

g('R1.3(g) and R2.3 · the meter boundary refuses what it does not know');
/* On main validateProfile copied only the meter fields it named, so a field
   it did not name was dropped with ok true, and meter.unique was a silent
   filter. Both fail on main: the unknown field loads, and the bad entry is
   filtered away with nothing said. */
try{
 const p=fresh();
 const a=clone(p); a.meter.bogus=1;
 const va=val(a);
 ok(!va.ok&&(va.errs||[]).some(e=>/meter may not carry bogus/.test(e)),
  'a meter field no build wrote is refused by name, '+J(va.ok?'loaded':va.errs));
 const b=clone(p); b.meter.unique.push(12);
 const vb=val(b);
 ok(!vb.ok&&(vb.errs||[]).some(e=>/meter\.unique holds 1 entry that is not a line key/.test(e)),
  'a unique entry that is not a key is refused by name, never filtered, '+J(vb.ok?vb.profile.meter.unique.length:vb.errs));
 const c=clone(p); c.meter.patterns=40;
 const vc=val(c);
 ok(vc.ok&&vc.profile.meter.patterns===undefined,
  'meter.patterns, written for one day on 18 September, still loads and is dropped on purpose, '+J(vc.ok||vc.errs));
 const d=clone(p); d.meter.unique.push('seed0:Rlimit:0','o1:k:0');
 const vd=val(d);
 ok(vd.ok&&vd.profile.meter.unique.length===6,
  'a key of another grammar still loads, so an older record is never refused at boot for it, '+J(vd.ok||vd.errs));
 ok(has('METER_FIELDS')||Array.isArray(E.METER_FIELDS),'the meter names its fields in one list');
 const q=clone(p); q.meter.qr={runs:[],lines:0};
 const vq=val(q);
 ok(vq.ok&&J(vq.profile.meter.qr)===J({runs:[],lines:0}),'Quick Release\'s receipts are a named field and cross under their own boundary, '+J(vq.ok||vq.errs));
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R2.1 · the generator has a version, and a sentence cannot move without it');
/* The words at a key moved twice under keys that did not (c393e8f1,
   b4ce1623). This hashes every sentence relLine says, at every address,
   channel and position, and pins it to C3_GEN_V. Change a word and leave the
   version, and this fails; bump the version and re-pin the hash together. */
/* v2, 13 December: the printed lines moved to the top of the side (c3Top) */
/* v3, 13 December: the arc, Fear and Anger rise through their own ladder and
   fall through shame then sadness, his lines at the peak (c3Arc) */
/* v4, 14 December: no manufactured degree word (mildly, subtly, lightly...)
   on any band, every axis, not only the arc; the identity clause (C3_IDENT)
   dropped "as if" for a direct claim, his P0 on the generator's own rules */
const GEN_PIN={v:4, hash:'96dd90031ac0c86cb1fbefa44713bff7d3349f06695fcc0fdbf30f0f04990921'};
function genHash(){
 const h=crypto.createHash('sha256');
 E.NODES.forEach(n=>CH.forEach(ch=>{for(let i=0;i<E.LINES_PER_CH;i++){
  const L=E.relLine(n,ch,i); h.update(n.i+'|'+ch+'|'+i+'|'+(L?L.text+'|'+(L.ai?1:0):'-')+'\n');}}));
 return h.digest('hex');}
try{
 ok(Number.isSafeInteger(E.C3_GEN_V)&&E.C3_GEN_V>=1,'C3_GEN_V is a whole version number, got '+E.C3_GEN_V);
 const h0=genHash();
 if(E.C3_GEN_V===GEN_PIN.v)
  ok(h0===GEN_PIN.hash,'the sentences relLine says are the ones pinned at version '+GEN_PIN.v
   +'. A word moved without a version bump: bump C3_GEN_V and re-pin GEN_PIN to '+h0);
 else ok(false,'C3_GEN_V is '+E.C3_GEN_V+' and the pin is '+GEN_PIN.v+': re-pin GEN_PIN to {v:'+E.C3_GEN_V+', hash:\''+h0+'\'}');
 /* known bad: one identity word changed in place changes the hash. This was
    C3_MOD until v4, 14 December: the degree word it held is no longer read
    by the generator at all (his P0, no manufactured mildly/subtly/lightly),
    so mutating it can no longer move the hash and the check needs a table
    the generator still reads. C3_IDENT is that table now. */
 const was=E.C3_IDENT.m[0][0]; E.C3_IDENT.m[0][0]='plainly different';
 const h1=genHash(); E.C3_IDENT.m[0][0]=was;
 ok(h1!==h0&&genHash()===h0,'known bad: one changed word moves the hash, and putting it back restores it');
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R2.2 · a pass lands on a position, and a dose walks the card');
try{
 ok(has('relPos')&&E.relPos(3,4)===7&&E.relPos(49,1)===0&&E.relPos(0,50)===0&&E.relPos(10,100)===10,
  'position is line plus pass, round the fifty');
 ok(has('meterPosKey')&&E.meterPosKey(K('Llimit',3),4)===K('Llimit',7)&&E.meterPosKey(K('Rtruth',49),1)===K('Rtruth',0)
  &&E.meterPosKey('nonsense',1)===null&&E.meterPosKey(ADDR+':Llimit:50',0)===null,
  'a plan key and a pass name one position key, and anything else names none');
 let bad=[];
 if(has('relPos'))[25,50,100].forEach(dose=>E.W.forEach(n=>CH.forEach(ch=>{
  const head=E.LINES_PER_CH-1-(n.i%E.LINES_PER_CH), seen={};
  for(let p=0;p<dose;p++){const q=E.relPos(head,p); seen[q]=(seen[q]||0)+1;}
  const want=Math.min(dose,E.LINES_PER_CH), per=dose/E.LINES_PER_CH;
  if(Object.keys(seen).length!==want)bad.push(dose+' '+n.i+' '+ch+' distinct '+Object.keys(seen).length);
  if(dose>=E.LINES_PER_CH&&Object.values(seen).some(v=>v!==per))bad.push(dose+' '+n.i+' '+ch+' uneven');})));
 ok(has('relPos')&&bad.length===0,'at doses 25, 50 and 100, at every address and channel, a block says each position the same number of times, '+J(bad.slice(0,3)));
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R2.4 · the said ledger, which billing never reads');
try{
 const p=fresh(), u0=p.meter.unique.length;
 const keys=[0,1,2,3].map(i=>posKey(K('Llimit',0),i));
 const r=has('meterSaidMark')?E.meterSaidMark(p,keys.concat(['x:Llimit:1',K('Llimit',50)])):null;
 ok(r&&r.marked.length===4&&r.refused.length===2&&E.meterSaidHas(p,K('Llimit',2))&&!E.meterSaidHas(p,K('Llimit',4)),
  'positions said are marked, anything else is refused by name, '+J(r));
 ok(r&&p.meter.unique.length===u0&&E.meterBudget(p).left===E.meterBudget(fresh()).left,
  'and saying positions opens no ground and spends nothing');
 ok(r&&E.meterSaidMark(p,[keys[0]]).already.length===1&&E.meterSaidCount(p)===4,'a position said twice is said once');
 const v=val(p);
 ok(v.ok&&J(v.profile.meter.said)===J(p.meter.said),'said survives the boundary, '+J(v.ok||v.errs));
 const b=clone(p); b.meter.said={'999:Llimit':'1'};
 ok(!val(b).ok,'a mask at an address that does not exist is refused');
 const c=clone(p); c.meter.said=Object.assign({},c.meter.said,{[ADDR+':Llimit']:'4000000000000'});
 ok(!val(c).ok,'a mask past the fiftieth position is refused');
 ok(val(fresh()).profile.meter.said===undefined,'a record that never said a position gains no field');
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R1.3(a) · heavy keeps the exact sentence, and two passes give two marks');
/* On main a mark on a pass could only be kept as the block's head key
   (relHeavyKeys folds passes 4 and 7 into one), and the engine refused a
   pass position outright because it is not in unique. Fails on main: the two
   marks are refused. */
try{
 const p=fresh();
 if(has('meterSaidMark'))E.meterSaidMark(p,[0,1,2,3,4,5,6,7].map(i=>posKey(K('Llimit',0),i)));
 const k4=K('Llimit',4), k7=K('Llimit',7);
 const x4=has('relLine')?E.relLine(E.BY?E.BY[ADDR]:E.NODES.find(n=>n.i===ADDR),'Llimit',4).text:'four';
 const r=has('meterHeavyMark')?E.meterHeavyMark(p,[{key:k4,x:x4,sid:SID,pile:'bank'},{key:k7,x:'the words at seven',sid:SID,pile:'shadow'}],NOW)
  :E.meterHeavy(p,[k4,k7]);
 ok(r.marked.length===2&&p.meter.heavy.indexOf(k4)>=0&&p.meter.heavy.indexOf(k7)>=0,
  'two passes in one block are two marks on two positions, '+J(r));
 const t4=has('meterHeavyText')?E.meterHeavyText(p,k4):null;
 ok(t4&&t4.exact&&t4.x===x4&&t4.g===E.C3_GEN_V&&t4.pile==='bank',
  'each keeps its exact words, the generator version and its pile, '+J(t4));
 ok(has('meterHeavyMark')&&E.meterHeavyMark(p,[{key:k4,x:'other words',sid:SID2}],NOW).already.length===1
  &&E.meterHeavyText(p,k4).x===x4,'marking it again is already, and the first words stand');
 ok(has('meterHeavyMark')&&E.meterHeavyMark(p,[{key:K('Llimit',30),x:'never said',sid:SID}],NOW).refused.length===1,
  'a position never said or opened cannot be marked');
 ok(has('meterHeavyMark')&&E.meterHeavyMark(p,[{key:K('Llimit',5),sid:SID}],NOW).refused.length===1,
  'an exact mark with no words is refused');
 /* a legacy mark, made before the words were kept, is never shown as exact */
 const q=fresh(); E.meterHeavy(q,[K('Llimit',0)]);
 const tl=has('meterHeavyText')?E.meterHeavyText(q,K('Llimit',0)):null;
 ok(tl&&tl.legacy&&!tl.exact&&tl.x===null,'a mark from before has no words on the record and says so, '+J(tl));
 /* the boundary */
 const v=val(p);
 ok(v.ok&&J(v.profile.meter.heavyOf)===J(p.meter.heavyOf)&&J(v.profile.meter.heavy)===J(p.meter.heavy),
  'heavy and its words survive the boundary, '+J(v.ok||v.errs));
 const o1=clone(p); o1.meter.heavy=o1.meter.heavy.filter(k=>k!==k7);
 ok(!val(o1).ok&&val(o1).errs.some(e=>/is not heavy and says nothing about coming off/.test(e)),'an orphan entry is refused by name');
 const o2=clone(p); o2.meter.heavyOf[k4].off={t:NOW,sid:null,why:'x'};
 ok(!val(o2).ok&&val(o2).errs.some(e=>/is heavy and also stamped off/.test(e)),'a key both heavy and off is refused by name');
 const o3=clone(p); o3.meter.heavyOf[K('Rlimit',33)]={t:NOW,sid:null,g:1,pile:null,x:'x',off:{t:NOW,sid:null,why:'x'}};
 ok(!val(o3).ok,'an entry for a line never opened or said is refused');
 const o4=clone(p); o4.meter.heavyOf[k4].colour='red';
 ok(!val(o4).ok,'a field an entry does not carry is refused');
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R1.3(b) and R2.5 · a release and its reframe stay paired after a stop before the reframe');
/* End records the keys reached. Stopped after both release lines at line 1
   and before either reframe, main then planned release line 2 against
   reframe line 1, two rows of the card said as one pair. The 4 December fix
   planned the two reframes alone, so the run opened on "Reframe, I know"
   with no release, which the owner called the wrong mechanic on 13
   December. Now the release opens the run at line 2 and the reframe says
   line 2 with it. Fails on the 4 December build. */
try{
 const p=fresh(); E.meterRun(p,[K('Llimit',1),K('Rlimit',1)],NOW);
 const plan=E.meterPlanWhole(p,[ADDR],CH,E.RUN_MAX);
 ok(J(plan)===J(CH.map(c=>K(c,2))),
  'the next run opens on the release, left then right, and each reframe says the release\'s own line, '+J(plan));
 const u0=p.meter.unique.length, m=E.meterRun(p,plan,NOW);
 ok(m.added===4&&m.repeated===0&&p.meter.unique.length===u0+4,'every key it plans is new ground, '+J(m));
 const after=E.meterPlanWhole(p,[ADDR],CH,E.RUN_MAX);
 ok(J(after)===J(CH.map(c=>K(c,3))),'and the run after that stays in step at line 3 on every channel, '+J(after));
 const three=fresh('three'); three.meter.unique=Array.from({length:E.LINES_PER_CH},(_,i)=>K('Llimit',i));
 ok(E.meterPlanWhole(three,[ADDR],CH,3).length===3,'a side whose release is open and whose reframe is not still fits three patterns left');
 const q=E.blankProfile('new');
 ok(J(E.meterPlanWhole(q,[ADDR],CH,E.RUN_MAX))===J(CH.map(c=>K(c,0))),'a record with nothing open plans line 0 on every channel, as before');
 const r=E.blankProfile('full');
 for(let i=0;i<E.LINES_PER_CH;i++)E.meterRun(r,[K('Llimit',i)],NOW);
 for(let i=0;i<49;i++)E.meterRun(r,[K('Ltruth',i)],NOW);
 const pr=E.meterPlanWhole(r,[ADDR],['Llimit','Ltruth'],E.RUN_MAX);
 ok(J(pr)===J([K('Ltruth',49)]),'a side whose release is fully open still says its last reframe, '+J(pr));
 ok(J(E.meterPlanWhole(r,[ADDR],['Ltruth'],E.RUN_MAX))===J([K('Ltruth',49)]),'a caller planning one half is not paired');
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R1.3(c) and R2.6 · a write credits only the keys reached');
/* relCoolDown writes each reached address whole, so one finished release
   line wrote the full release and the full reframe. The scaled writer is
   here; its wiring into relCoolDown lands on top of Quick Release. Fails on
   main: there is no writer that can write part of an address. */
try{
 const n=E.W.filter(x=>x.cf)[0], q=[n], w0=6;
 const snap=()=>({c:E.S.charge[n.cf], r:E.S.replace[n.cf]});
 const set=(c,r)=>{E.S.charge[n.cf]=c; E.S.replace[n.cf]=r;};
 const P_=has('relWritePart');
 set(7,1); const full=E.relWrite(q,n,w0), want=snap();
 set(7,1); const a=P_?E.relWritePart(q,n,w0,{r:2,of:2},{r:2,of:2}):null;
 ok(a&&J(snap())===J(want)&&a.d===full.d&&a.w1===full.w1,'a full run writes exactly what relWrite writes, '+J({got:snap(),want}));
 set(7,1); const z=P_?E.relWritePart(q,n,w0,{r:0,of:2},{r:0,of:2}):null;
 ok(z&&J(snap())===J({c:7,r:1})&&z.d===0,'a stop at nought writes nothing, '+J(snap()));
 set(7,1); const h=P_?E.relWritePart(q,n,w0,{r:1,of:2},{r:0,of:2}):null;
 const s=snap();
 ok(h&&s.r===1&&Math.abs((7-s.c)-(7-want.c)/2)<1e-12,'half the release and no reframe: half the charge and nothing installed, '+J(s));
 let bad=0;
 if(P_)for(let t=0;t<400;t++){
  const c0=Math.round(Math.random()*100)/10, r0=Math.round(Math.random()*100)/10;
  const lo=1+(t%4), lr=t%(lo+1), to=1+(t%3), tr=(t>>2)%(to+1);
  set(c0,r0); E.relWritePart(q,n,Math.floor(Math.random()*11),{r:lr,of:lo},{r:tr,of:to});
  const x=snap();
  if(!(x.c>=0&&x.c<=c0+1e-12))bad++;
  if(tr===0&&x.r!==r0)bad++;
  if(x.r<r0-1e-12||x.r>10)bad++;}
 ok(P_&&bad===0,'over 400 random stops: charge never rises, nothing installs without a reframe reached, '+bad+' broke');
 set(0,0);
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R2.7 · heavy comes off on a rerun said to the end and left unmarked, and only then');
try{
 const p=fresh();
 const kk=[0,1,2,3].map(i=>posKey(K('Llimit',0),i));
 if(has('meterSaidMark'))E.meterSaidMark(p,kk);
 const marks=kk.map(k=>({key:k,x:'words at '+k,sid:SID}));
 if(has('meterHeavyMark'))E.meterHeavyMark(p,marks,NOW);
 const W_=has('meterHeavyWithdraw');
 const r=W_?E.meterHeavyWithdraw(p,[kk[0],kk[1]],[kk[1]],SID2,NOW):null;
 ok(r&&J(r.withdrawn)===J([kk[0]])&&J(r.kept)===J([kk[1]])&&p.meter.heavy.indexOf(kk[0])<0&&p.meter.heavy.indexOf(kk[2])>=0,
  'said to the end and unmarked comes off, marked again stays, not reached stays, '+J(r));
 const t=W_?E.meterHeavyText(p,kk[0]):null;
 ok(t&&!t.active&&t.off&&t.off.sid===SID2&&/left unmarked/.test(t.off.why)&&t.x==='words at '+kk[0],
  'and the history stays, with when, which session and why, '+J(t));
 ok(W_&&val(p).ok,'a withdrawn entry crosses the boundary, '+J(val(p).errs));
 const o=W_?E.meterHeavyDisp(p,kk[3],'still',NOW):null, l=W_?E.meterHeavyDisp(p,kk[2],'lighter',NOW):null;
 ok(o&&o.ok&&l&&l.ok&&J(E.meterHeavyOrder(p))===J([kk[3],kk[2],kk[1]]),'still heavy first, then lighter, then the stored order, '+J(W_&&E.meterHeavyOrder(p)));
 ok(W_&&E.meterHeavyDisp(p,kk[2],'maybe',NOW).ok===false,'a disposition that is not one of the three is refused');
 const c=W_?E.meterHeavyDisp(p,kk[2],'cleared',NOW):null;
 ok(c&&c.withdrawn&&p.meter.heavy.indexOf(kk[2])<0&&/said it cleared/.test(p.meter.heavyOf[kk[2]].off.why),'cleared is the person taking it off');
 ok(W_&&E.meterHeavyBack(p,kk[0],null,NOW).ok===false,'a withdrawn mark does not come back without evidence');
 ok(W_&&E.meterHeavyBack(p,kk[3],'story:x1',NOW).ok===false,'a mark that is heavy now cannot be brought back');
 const b=W_?E.meterHeavyBack(p,kk[0],'story:2026-12-04T09:00:00.000Z',NOW):null;
 ok(b&&b.ok&&p.meter.heavy.indexOf(kk[0])>=0&&p.meter.heavyOf[kk[0]].ev==='story:2026-12-04T09:00:00.000Z'
  &&p.meter.heavyOf[kk[0]].prev.length===1&&p.meter.heavyOf[kk[0]].x==='words at '+kk[0],
  'with evidence it comes back, naming it, with its words and its history, '+J(W_&&p.meter.heavyOf[kk[0]]));
 E.meterHeavyWithdraw&&E.meterHeavyWithdraw(p,[kk[1]],[],SID2,NOW);
 const m=W_?E.meterHeavyMark(p,[{key:kk[1],x:'said again',sid:SID}],NOW):null;
 ok(m&&m.marked.length===1&&p.meter.heavyOf[kk[1]].ev==='run:'+SID&&p.meter.heavyOf[kk[1]].prev.length===1,
  'marked again in a later run is a new mark citing that run, '+J(W_&&p.meter.heavyOf[kk[1]]));
 const v=val(p);
 ok(v.ok&&J(v.profile.meter.heavyOf)===J(p.meter.heavyOf),'the whole lifecycle round trips, '+J(v.ok||v.errs));
 ok(J(p.meter.unique)===J(fresh().meter.unique),'and none of it opened ground or priced anything');
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('R1.3(d), R2.8 and R3.4 · undo marks the session void, and the session keeps its outcome');
/* On main undo put the field back and left the session on the hit log, so a
   hit confirmed on a release that was then taken back still counted. Fails
   on main: one hit after the undo. */
try{
 E.undoClear();
 const p=E.pNew('flagship undo');
 E.meterRun(p,CH.map(c=>K(c,0)),NOW);
 E.undoPush('the release at 1 address');
 const u0=p.meter.unique.length;
 const x=E.relHitExecute(p,SID,[{fam:'sab',nm:'Avoider'}],NOW);
 const pat=E.relHitPat('sab','Avoider');
 E.relHitDecide(p,{ev:'ev_flagship_1',sid:SID,pat:pat,cmd:'hit'},NOW);
 ok(x.ok&&E.relHitCount(p).hits===1,'a release ran and its pattern was confirmed');
 const u=E.undoPop();
 const c=E.relHitCount(p);
 ok(c.hits===0&&c.sessions===0,'undo takes the session back: no hit and no session count, '+J(c));
 ok(u&&J(u.voided)===J([SID])&&E.relHitSession(p,SID)&&E.relHitSession(p,SID).void===true,'and says which session it voided, '+J(u));
 /* the meter is what undo restores since 4a784cab (the same morning): the
    lines this release opened go back with it. The hit log is not rolled back,
    it is marked, because its lines are the person's own verdicts. */
 ok(p.meter.unique.length===u0&&E.relHitSession(p,SID)!==null,'the meter goes back to the push, and the session stays on the log, marked');
 ok(E.relHitDecide(p,{ev:'ev_flagship_2',sid:SID,pat:pat,cmd:'reject'},NOW).ok===false,'nothing is decided on an undone release');
 const r=E.redoPop();
 ok(r&&J(r.unvoided)===J([SID])&&E.relHitCount(p).hits===1,'redo puts it back, '+J(r));
 const u2=E.undoPop();
 ok(u2&&J(u2.voided)===J([SID])&&E.relHitCount(p).hits===0,'and undo after redo takes it back again, '+J(u2));
 E.redoPop();
 const o=has('relHitOutcome')?E.relHitOutcome(p,SID,{cooldown:'skipped',verify:'answered',origin:'release'},NOW):null;
 const s=E.relHitSession(p,SID);
 ok(o&&o.ok&&s.cooldown==='skipped'&&s.verify==='answered'&&s.origin==='release','the rest and the check are recorded on the session, '+J(s));
 ok(o&&E.relHitOutcome(p,SID,{cooldown:'skipped'},NOW).noop===true,'recording the same outcome again writes nothing');
 ok(o&&E.relHitOutcome(p,SID,{cooldown:'sideways'},NOW).ok===false,'an outcome that is not one of the named ones is refused');
 ok(o&&E.relHitOutcome(p,SID2,{cooldown:'full'},NOW).ok===false,'an outcome for a release never executed is refused');
 const v=val(p);
 ok(v.ok&&J(E.relHitSession(v.profile,SID))===J(s)&&E.relHitCount(v.profile).hits===1,'the outcome and the void history survive the boundary, '+J(v.ok||v.errs));
 const bad=clone(p); bad.relhit.log.find(e=>e.kind==='outcome').cooldown='maybe';
 ok(!val(bad).ok&&val(bad).errs.some(e=>/cooldown is not null, full, left or skipped/.test(e)),'a malformed outcome line is refused by name');
 E.undoClear();
}catch(e){F++; console.log('  FAIL  the group threw, which on a build without this work is the defect: '+e.message);}

g('the ledger on a worked example, a legacy mark coming off, and a capped history');
/* Found by the coverage run of this file: every function ran and these
   branches did not. A worked example is shown and never changed (engine/
   showonly.js), so every writer here refuses on one. */
try{
 const ex=fresh('example'); E.showMark(ex);
 const said=E.meterSaidMark(ex,[K('Llimit',1)]);
 const hv=E.meterHeavyMark(ex,[{key:K('Llimit',0),x:'words',sid:SID}],NOW);
 ok(said.marked.length===0&&said.refused[0].why==='is on a worked example'&&hv.marked.length===0
  &&ex.meter.said===undefined&&ex.meter.heavy.length===0,'a worked example says nothing and marks nothing, '+J({said,hv}));
 const lg=fresh(); E.meterHeavy(lg,[K('Llimit',0)]);
 const w=E.meterHeavyWithdraw(lg,[K('Llimit',0)],[],SID,NOW);
 const t=E.meterHeavyText(lg,K('Llimit',0));
 ok(J(w.withdrawn)===J([K('Llimit',0)])&&t&&t.legacy&&!t.active&&t.off&&val(lg).ok,
  'a legacy mark comes off the same way and keeps a history with no words in it, '+J(t));
 const cap=fresh(); const k0=K('Llimit',0);
 for(let i=0;i<E.HEAVY_HIST_MAX+3;i++){
  E.meterHeavyMark(cap,[{key:k0,x:'round '+i,sid:SID}],NOW);
  E.meterHeavyWithdraw(cap,[k0],[],SID2,NOW);}
 const h=cap.meter.heavyOf[k0];
 ok(h.prev.length===E.HEAVY_HIST_MAX&&h.prev[h.prev.length-1].x==='round '+(E.HEAVY_HIST_MAX+1)&&val(cap).ok,
  'the history keeps the last '+E.HEAVY_HIST_MAX+' marks and drops the oldest, and still crosses the boundary, '+J({n:h.prev.length,last:h.prev[h.prev.length-1]}));
 const deep=clone(cap); deep.meter.heavyOf[k0].prev[0].prev=[];
 ok(!val(deep).ok,'a history that nests a history is refused');
}catch(e){F++; console.log('  FAIL  the group threw: '+e.message);}

g('SI3 · several addresses are read by the narrowest pattern that holds them');
/* TASKS.md SI3. The engine built complexes out of pairs and nothing asked it
   which pattern two picked addresses make together. Known bad: the engine
   before this change has no insTogether, so every check below fails on it. */
try{
 const fn=E.insTogether;
 ok(typeof fn==='function','the engine answers which pattern holds several addresses');
 E.loadProfile(E.blankProfile('together'));
 ['I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.',
  'I feel ashamed and worthless, I hide from everyone and I cannot stop eating at night.',
  'I am so angry at him, I want to make him pay, and I never trust anyone.']
  .forEach(s=>E.applyStory(s));
 const r=E.compute(), RUNG=['sab','cx','hy','sup'], L=E.INS_LIST;
 const ids=p=>E.leaves(p).map(n=>n.i);
 const holds=(p,a)=>a.every(i=>ids(p).indexOf(i)>=0);
 const all=[]; RUNG.forEach((k,j)=>(r[L[k]]||[]).forEach(p=>all.push({k,j,p})));
 const sab=(r.sabs||[]).find(s=>ids(s).length>=2);
 ok(!!sab,'the stories light a saboteur on two addresses or more, '+(r.sabs||[]).length+' saboteurs');
 if(sab&&fn){
  const pair=ids(sab).slice(0,2), t=fn(r,pair), at=t?all.find(x=>x.k===t.kind&&x.p.nm===t.nm):null;
  ok(at&&holds(at.p,pair)&&t.ids.length===2,'two addresses of one saboteur are read by a pattern holding both, '+JSON.stringify(t));
  ok(at&&!all.some(x=>x.j<at.j&&holds(x.p,pair)),'and by the lowest rung that holds both, never one above it');
  ok(fn(r,[pair[0]])===null&&fn(r,[pair[0],pair[0]])===null,'one address, or the same one twice, is not a pair');}
 const cx=(r.cxs||[]).find(c=>{const a=ids(c.parts[0]),b=ids(c.parts[1]);
  return a.some(i=>b.indexOf(i)<0)&&b.some(i=>a.indexOf(i)<0);});
 if(cx&&fn){
  const a=ids(cx.parts[0]),b=ids(cx.parts[1]);
  const pair=[a.find(i=>b.indexOf(i)<0),b.find(i=>a.indexOf(i)<0)], t=fn(r,pair);
  const at=t?all.find(x=>x.k===t.kind&&x.p.nm===t.nm):null;
  ok(at&&holds(at.p,pair)&&!all.some(x=>x.j<at.j&&holds(x.p,pair)),'an address from each half of a complex is read by the lowest pattern joining them, '+JSON.stringify(t));}
 const lone=E.W.filter(n=>n.cf&&!all.some(x=>ids(x.p).indexOf(n.i)>=0)).slice(0,2).map(n=>n.i);
 if(fn&&lone.length===2)ok(fn(r,lone)===null,'two addresses no pattern joins are not joined, '+JSON.stringify(lone));
 ok(fn&&fn({unread:true},[1,2])===null&&fn(null,[1,2])===null,'an unread reading joins nothing');
}catch(e){F++; console.log('  FAIL  the group threw: '+e.message);}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
