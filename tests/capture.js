/* ============================================================
   THE CAPTURE MODULE'S FIRST SLICE, HEADLESS. 4 December.

   The Dashboard Creative TDD handoff of 3 December asks for "a thin end-to-
   end vertical slice first: one actual story sentence, explicit bank, node,
   release, receipt, updated graph/analytics, Vault", before any of its larger
   pieces is opened. This is that slice, run through the same writers a
   person's own presses go through (stCommit's sequence for the story,
   relCoolDown's for the release, the order engine/exdepth.js already
   replays), with the two records it needed and did not have:

     the release receipt   engine/capture.js rcptWrite, its own store key,
                           one per run id, read fresh on every write
     the weekly value      engine/capture.js tlCapture, one row a week on the
                           record, written inside pSave and pSaveSnap

   What it holds, by group:
     A  one sentence is committed and the save writes this week's row
     B  the release lands, the receipt is written once and only once
     C  a second tab's stale write takes the meter and leaves the receipt
     D  a reload keeps the week and the receipt
     E  the Timeline's read: the week, the release in it, the address lower
     F  undo marks the receipt undone, redo clears the mark
     G  a week with no save is missing, never filled; a closed week is never
        rewritten; the same field in the same week writes nothing
     H  the boundaries: a bad week refuses the record by name, a receipt with
        words on it is refused, an unreadable ledger is never written over
     I  refusals: a worked example writes neither, a refused save takes the
        week back, a deleted profile takes its receipts
     J  the live release writes its receipt only after a save that landed

   What it does not hold, said so nothing reads it as more: "kept" here is the
   commit as it ships today, which banks every imprint the sentence carries.
   The explicit keep tap (cap-bank-optin-tap) is not built, and nothing draws
   the Timeline yet (cap-timeline-screen); group E reads the data a screen
   would be built on.

   Run from the repo root:  node tests/capture.js
   ENGINE=path runs it against another build.
   ============================================================ */
const path=require('path'), fs=require('fs');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const {S,compute}=E;
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c){P++}else{F++;console.log('  FAIL  '+m)}};

let mem={};
const bindMem=()=>E.bindStore(k=>mem[k]===undefined?null:mem[k],(k,v)=>{mem[k]=String(v);},k=>{delete mem[k];});
bindMem();
const ledger=()=>mem[E.RCPT_KEY]?JSON.parse(mem[E.RCPT_KEY]).rows:[];
const SAID='My chest goes tight and my throat closes when my boss shouts at me. I feel afraid and ashamed.';

/* the story, in stCommit's order: undo first, the four writers, the entry in
   stCommit's shape, the save. Answers the entry's moment and its count. */
function commit(p,text){
 const parsed=E.parseStory(text), k=parsed.imprints.length;
 if(k){E.undoPush('committing the story');
  E.applyStory(text); E.applyStoryAddr(text); E.verpApply(text); E.leanApply(text);}
 p.story=p.story||{entries:[]};
 const t=new Date().toISOString();
 p.story.entries.push({t:t,text:text,imprints:k,bands:parsed.bands,lex:E.LEX_VERSION});
 return {t:t,k:k,saved:E.pSave()};}

/* the release, in relCoolDown's order, and then its receipt */
function release(p,n,entry){
 const pre=compute();
 const q=E.relQueueOf(n), cap=E.meterBudget(p).cap;
 const keys=E.meterPlan(p,q.map(x=>x.i),E.ONB_CHANS,cap);
 E.undoPush('the release at '+q.length+' addresses');
 const w0=q.map(x=>x.sq*10);
 q.forEach((x,j)=>E.relWrite(q,x,w0[j]));
 const m=E.meterRun(p,keys);
 E.releaseWork(p,m.fresh);
 q.forEach(x=>E.meterFirst(p,'addr:'+x.i,x.k+', '+x.b));
 const saved=E.pSaveSnap(), post=compute();
 const id='release_slice'+Math.random().toString(36).slice(2,10);
 const r={id:id,pid:p.id,t:new Date().toISOString(),origin:'release',addr:q.map(x=>x.i),
  lines:keys.length,said:keys.length*100,put:0,fresh:m.fresh.length,halted:false,
  cq0:pre.CQ,cq1:post.CQ,dq0:pre.DQ,dq1:post.DQ,entry:entry||null};
 return {q:q,keys:keys,saved:saved,r:r,w:saved?E.rcptWrite(p,r):null};}

g('A · one sentence is committed, and the save writes this week\'s row');
const rec=E.pImport(JSON.stringify(E.blankProfile('capture slice')));
const p=E.current();
ok(!!rec&&p===rec,'a person\'s own record is open');
ok(p.timeline===undefined,'a record that has never been saved since the Timeline shipped carries no weeks, which is true');
const c1=commit(p,SAID);
ok(c1.k>0,'the sentence reads as charge, '+c1.k+' imprints');
ok(c1.saved===true,'and the commit\'s save landed');
const wk=E.tlWeekOf(new Date().toISOString(),E.tlOffset());
ok(Array.isArray(p.timeline)&&p.timeline.length===1&&p.timeline[0].w===wk,
 'the save wrote one row, for this week '+wk+': '+JSON.stringify((p.timeline||[]).map(r=>r.w)));
const rowA=p.timeline[0];
const heldA=Object.keys(rowA.a).length;
ok(heldA>0&&E.W.every(n=>(rowA.a[n.i]||0)===Math.min(100,Math.round((n.sq||0)*10))),
 'and it is one value per address, read off the field, '+heldA+' of '+E.W.length+' holding anything');
ok(JSON.parse(mem[E.PKEY]).some(x=>x.id===p.id&&Array.isArray(x.timeline)&&x.timeline.length===1),
 'the week is on the disk, in the same write as the entry');

g('B · the release lands, and its receipt is written once');
const before=Object.assign({},rowA.a);
const R=release(p,3,c1.t);
ok(R.q.length>0&&R.keys.length>0,'the queue took '+R.q.length+' addresses and the plan '+R.keys.length+' lines');
ok(R.saved===true,'the release saved');
ok(R.w&&R.w.ok===true&&R.w.dup===false,'and its receipt was written: '+JSON.stringify(R.w&&{ok:R.w.ok,dup:R.w.dup,err:R.w.err}));
const again=E.rcptWrite(p,R.r);
ok(again.ok===true&&again.dup===true,'the same run handed in a second time writes nothing and says so');
ok(ledger().filter(r=>r.id===R.r.id).length===1,'one receipt for that run on the store, not two');
ok(ledger().every(r=>!('text' in r))&&mem[E.RCPT_KEY].indexOf('boss')<0,
 'and none of the sentence\'s words are on it');

g('C · a write over the profile key, from anywhere, leaves the receipt');
/* a write that bypasses this tab entirely, an older version or a tab that
   never read: meterMerge (engine/schema.js) now keeps the spend for a tab
   that goes through pPersist, and the receipt does not depend on either */
const stale=JSON.parse(mem[E.PKEY]).map(x=>{if(x.id===p.id){x.meter={lines:0,unique:[],first:null,last:null,giftAt:null};}return x;});
mem[E.PKEY]=JSON.stringify(stale);
ok(JSON.parse(mem[E.PKEY]).filter(x=>x.id===p.id)[0].meter.unique.length===0,'the write took the meter off the stored record');
ok(E.rcptOf(p.id).some(r=>r.id===R.r.id),'and the receipt is still on the store, so the loss can be seen');
/* and that tab's own release appends to the ledger it reads fresh, never over it */
const other={id:'release_othertab01',pid:p.id,t:new Date().toISOString(),origin:'release',addr:[R.q[0].i],
 lines:4,said:400,put:0,fresh:4,halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:null};
ok(E.rcptWrite(p,other).ok===true&&ledger().length===2,'a receipt from the other tab is added beside it, 2 on the store');
/* put the record back the way the first tab left it, for the groups below */
E.pSave();

g('D · a reload keeps the week and the receipt');
const loaded=E.pStore().filter(x=>x.id===p.id)[0];
ok(!!loaded&&Array.isArray(loaded.timeline)&&loaded.timeline.length===1,
 'the boundary carries the week through a boot, '+(loaded&&loaded.timeline&&loaded.timeline.length));
ok(loaded&&JSON.stringify(loaded.timeline)===JSON.stringify(p.timeline),'and carries it exactly');
ok(E.rcptOf(p.id).length===2,'the receipts are read back off the store');

g('E · the Timeline\'s read: the week, the release in it, the address lower');
const weeks=E.tlWeeks(p);
ok(weeks.length===1&&weeks[0].w===wk&&!weeks[0].missing,'one week so far, this one, with its row');
ok(weeks[0].rel.some(r=>r.id===R.r.id),'and the release is listed in it');
const rowE=weeks[0].row, hot=R.q[0];
ok((rowE.a[hot.i]||0)<(before[hot.i]||0),
 'the week now reads '+hot.k+' at '+(rowE.a[hot.i]||0)+' tenths, lower than the '+before[hot.i]+' it read before the release');
ok(R.r.cq1>=R.r.cq0&&R.r.dq1<R.r.dq0,'the receipt carries the move: DQ '+R.r.dq0.toFixed(2)+' to '+R.r.dq1.toFixed(2)
 +', CQ '+R.r.cq0.toFixed(2)+' to '+R.r.cq1.toFixed(2)+', a release lowers the shadow and never lowers CQ');

g('F · undo takes the receipt off the Timeline, redo puts it back');
E.rcptRestore(p.id,[R.r.id]);                 /* the other tab's run is not this one's to undo */
E.undoPop();
ok(E.rcptOf(p.id).every(r=>r.id!==R.r.id),'the undone release\'s receipt is no longer live');
ok(E.rcptOf(p.id,true).some(r=>r.id===R.r.id&&!!r.undone),'and it is marked undone, never deleted');
E.redoPop();
ok(E.rcptOf(p.id).some(r=>r.id===R.r.id&&!r.undone),'redo clears the mark');

g('G · a missing week is missing, a closed week stays closed, the same week writes nothing');
const now=new Date().toISOString(), off=E.tlOffset(now);
ok(E.tlCapture(p,now,off).same===true,'the same field in the same week writes nothing');
const later=new Date(Date.now()+14*86400000).toISOString();
const wr=E.tlCapture(p,later,off);
ok(wr&&wr.wrote===true,'a save two weeks on writes a new row');
const W3=E.tlWeeks(p,later,off);
ok(W3.length===3&&!W3[0].missing&&W3[1].missing&&W3[1].row===null&&!W3[2].missing,
 'three weeks listed, the middle one missing and not filled: '+JSON.stringify(W3.map(x=>x.w+(x.missing?' missing':''))));
const n0=JSON.stringify(p.timeline);
const back=E.tlCapture(p,now,off);
ok(back&&back.refused==='closed'&&JSON.stringify(p.timeline)===n0,'a save whose clock reads a closed week rewrites nothing');
p.timeline.pop();                              /* the future row out again */

g('H · the boundaries');
const vp=o=>E.validateProfile(Object.assign(JSON.parse(JSON.stringify(p)),o),{stored:true});
const bad=(tl,why)=>{const v=vp({timeline:tl});
 ok(!v.ok&&v.errs.some(e=>e.indexOf('timeline')===0),why+': '+JSON.stringify(v.errs&&v.errs.slice(0,2)));};
const r0=p.timeline[0];
bad([Object.assign({},r0,{note:'x'})],'a week carrying a key it does not name is refused by name');
bad([Object.assign({},r0,{w:'2026-49'})],'a week that is not an ISO week is refused');
bad([r0,Object.assign({},r0)],'the same week twice is refused');
bad([Object.assign({},r0,{a:{'9999':10}})],'an address that does not exist is refused');
bad([Object.assign({},r0,{a:{'1':140}})],'a value past 10 is refused, never clamped');
ok(vp({}).ok,'and the record as saved passes');
const withText=Object.assign({},R.r,{id:'release_withtext01',text:SAID});
const wt=E.rcptWrite(p,withText);
ok(!wt.ok&&/may not carry text/.test(wt.err),'a receipt with the story\'s words on it is refused by name: '+wt.err);
ok(!E.rcptWrite(p,Object.assign({},R.r,{id:'nope'})).ok,'a receipt with no run id is refused');
ok(!E.rcptWrite(p,Object.assign({},R.r,{id:'release_wrongprof1',pid:'someone else'})).ok,'and one naming another profile');
const keepBytes='{not a ledger';
const memL=mem[E.RCPT_KEY]; mem[E.RCPT_KEY]=keepBytes;
const ur=E.rcptWrite(p,Object.assign({},R.r,{id:'release_unreadable1'}));
ok(!ur.ok&&ur.err==='UnreadableLedger'&&mem[E.RCPT_KEY]===keepBytes,'a ledger that cannot be read is never written over');
mem[E.RCPT_KEY]=memL;

g('I · refusals: a worked example, a refused save, a deleted profile');
const ex=E.blankProfile('an example'); E.showMark(ex);
ok(E.tlCapture(ex)===null,'a worked example gets no week');
ok(E.rcptWrite(ex,Object.assign({},R.r,{id:'release_example001',pid:ex.id})).err==='example','and no receipt');
const tl1=JSON.stringify(p.timeline);
compute(); S.charge.Fear=Math.min(10,(S.charge.Fear||0)+3);   /* the field moves, so the week would rewrite */
E.bindStore(k=>mem[k]===undefined?null:mem[k],()=>{throw new Error('QuotaExceededError');});
ok(E.pSave()===false,'a store that refuses refuses the save');
ok(JSON.stringify(p.timeline)===tl1,'and the week goes back to what the disk holds');
ok(E.pSaveSnap()===false&&JSON.stringify(p.timeline)===tl1,'the same for the release\'s single write');
bindMem();
const pid=p.id, del=E.profDelete(pid);
ok(!!del&&del.receiptsKept===0&&E.rcptOf(pid,true).length===0,'deleting the profile takes all of its receipts, '+JSON.stringify(del&&{kept:del.receiptsKept}));

g('J · the live release writes its receipt only after a save that landed');
const relSrc=fs.readFileSync(path.join(__dirname,'..','atuned_src','ui','release.js'),'utf8');
const at=relSrc.indexOf('rcptWrite(CURP'), saveAt=relSrc.indexOf('RUN.saved=!!(CURP&&typeof pSaveSnap');
ok(at>0&&saveAt>0&&at>saveAt,'relCoolDown writes the receipt after pSaveSnap, not before it');
ok(/if\(RUN\.saved&&CURP&&RUN\.id&&RUN\.queue\.length&&typeof rcptWrite/.test(relSrc),'and only when the save landed');
ok(/id:RUN\.id/.test(relSrc),'keyed on the run\'s own id');
const qrSrc=fs.readFileSync(path.join(__dirname,'..','atuned_src','ui','quickrelease.js'),'utf8');
const qa=qrSrc.indexOf("origin:'quick'"), qs=qrSrc.indexOf('ok=pSaveSnap();');
ok(qa>0&&qs>0&&qa>qs,'Quick Release writes the same receipt, marked quick, after its own save');
ok(/rcptWrite\(CURP,\{id:runId/.test(qrSrc),'keyed on the Quick Release run\'s own id');
{const w=E.rcptWhy(Object.assign({},R.r,{origin:'quick'}));ok(w===null,'and the ledger takes a quick receipt: '+w);}
const undoSrc=fs.readFileSync(path.join(__dirname,'..','atuned_src','engine','undo.js'),'utf8');
ok(/rcptRestore\(CURP\.id,s\.rcpt\)/.test(undoSrc),'and undo carries the receipts with the meter');

g('K · every refusal says why, one row a reason');
{
 const base={id:'release_tablerow01',pid:'px',t:new Date().toISOString(),origin:'rerun',addr:[1],
  lines:1,said:1,put:0,fresh:0,halted:true,cq0:1,cq1:1,dq0:1,dq1:1,entry:null};
 ok(E.rcptWhy(base)===null,'a well formed rerun receipt is accepted');
 [[null,/not a receipt/],[{pid:''},/no profile/],[{t:'yesterday'},/no date/],[{origin:'instant'},/origin/],
  [{addr:[]},/address/],[{addr:[9999]},/address/],[{said:1.5},/whole number: said/],[{halted:'no'},/stopped/],
  [{cq1:'up'},/quotient.*cq1/],[{entry:'my story'},/journal entry/],[{undone:'later'},/undo mark/]]
 .forEach(([o,re])=>{const w=E.rcptWhy(o===null?null:Object.assign({},base,o));
  ok(typeof w==='string'&&re.test(w),'refused: '+JSON.stringify(o)+' says '+w);});
 const r0={w:'2026-W49',t:new Date().toISOString(),tz:0,m:2,cq:50,dq:10,a:{}};
 const tv=(x,re)=>{const errs=[];E.tlValidate(errs,x,'timeline');ok(errs.length===1&&re.test(errs[0]),'refused: '+errs[0]);};
 tv('weeks',/not a list/); tv([7],/not a week$/); tv([Object.assign({},r0,{t:'x'})],/\.t is not a date/);
 tv([Object.assign({},r0,{tz:2000})],/clock offset/); tv([Object.assign({},r0,{m:9})],/\.m is not/);
 tv([Object.assign({},r0,{cq:101})],/\.cq/); tv([Object.assign({},r0,{dq:-1})],/\.dq/);
 tv([Object.assign({},r0,{a:[]})],/set of addresses/); tv([Object.assign({},r0,{w:'2026-W60'})],/not a week like/);
 const errs=[]; ok(E.tlValidate(errs,[r0],'timeline').length===1&&!errs.length,'and a well formed week passes');
 /* a store that throws on write, and one that keeps something else */
 const q={id:'release_tablerow02',pid:'pq',t:base.t,origin:'release',addr:[1],lines:1,said:1,put:0,fresh:1,
  halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:null}, pq={id:'pq'};
 E.bindStore(()=>null,()=>{throw new Error('QuotaExceededError');});
 ok(E.rcptWrite(pq,q).err==='Error','a store that throws on the write is a refusal, named');
 E.bindStore(()=>null,()=>{});
 ok(E.rcptWrite(pq,q).err==='NotKept','a store that swallows the write is a refusal, not a receipt');
 let m2={}; E.bindStore(k=>m2[k]===undefined?null:m2[k],(k,v)=>{m2[k]=String(v);});
 m2[E.RCPT_KEY]=JSON.stringify({v:99,rows:[]});
 ok(!E.rcptRead().ok&&E.rcptForget('pq').err==='UnreadableLedger'&&E.rcptRestore('pq',[]).err==='UnreadableLedger',
  'a ledger from another version is read as unreadable, and neither forget nor undo writes over it');
 ok(E.rcptOf('pq').length===0,'and nothing is listed off it');
 delete m2[E.RCPT_KEY];
 ok(E.rcptWrite(pq,q).ok&&E.rcptForget('nobody').gone===0&&E.rcptRestore('pq',['release_tablerow02']).moved===0,
  'forgetting a profile with no receipts, or restoring what is already live, writes nothing');
 ok(E.tlWeeks({id:'pq'}).length===0,'a record with no weeks lists none, and none are made up');
 bindMem();
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
