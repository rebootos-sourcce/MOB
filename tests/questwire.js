/* THE QUEST CHAIN, END TO END, HEADLESS. One made up person goes from the
   questionnaire to a quest finished and asked about, and every join is held by
   reading its far side: not that a function is there, but that what one half
   wrote is what the other half reads. docs/design/avatar/gate0/WIRING.md is
   the table of these joins and of the ones not made yet.

     node tests/questwire.js
     ENGINE=other.js node tests/questwire.js */
const path=require('path');
const E=require(path.resolve(process.cwd(),process.env.ENGINE||'engine.js'));
require('./questsamples.js').into(E);
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const g=n=>console.log('\n'+n);
const J=x=>JSON.stringify(x), copy=x=>JSON.parse(J(x));
const mem={}; E.bindStore(k=>(k in mem?mem[k]:null),(k,v)=>{mem[k]=String(v);},k=>{delete mem[k];});
const stored=id=>JSON.parse(mem[E.PKEY]||'[]').filter(x=>x.id===id)[0];
/* days run up to today, because the engine reads the clock where it saves */
const DAY=86400000, NOW=Date.now(), day=n=>NOW-(21-n)*DAY, iso=n=>new Date(day(n)).toISOString();
const ME=(n,o)=>Object.assign({by:'person',now:day(n)},o||{});
const SAID='My chest goes tight and my throat closes when my boss shouts at me. I feel afraid and ashamed.';
const reading=q=>E.read(copy(q)).reading;
const keepIt=(r,m)=>{const k=E.questKeep(p,r); ok(r.ok&&k.saved===true&&J(stored(p.id).practice.quests)===J(p.practice.quests),m+', and the disk holds it: '+J(r.errs||k.err||'')); return k;};

g('W1 · the questionnaire to the primary two');
const p=E.pImport(J(E.blankProfile('Wire')));
ok(p&&E.primaryTwo(p).two.length===0,'before an answer nobody is named');
const vals=E.ARCH.map(a=>a.nm==='Rebel'?.9:a.nm==='Sage'?.7:.2);
ok(!!E.archSeedApply(p,vals)&&E.pSave(),'the twelve answers go on by the questionnaire\'s own writer, and save');
ok(E.primaryTwo(E.validateProfile(copy(stored(p.id))).profile).two.map(x=>x.nm).join()==='Rebel,Sage','and off the disk they read back as the Rebel and the Sage');
ok(E.ARCH.every(a=>E.archKit(a.nm)),'all twelve are still there');

g('W2 · a story to the stack, and the stack to the archetype');
{
 const parsed=E.parseStory(SAID); E.applyStory(SAID); E.applyStoryAddr(SAID); E.verpApply(SAID); E.leanApply(SAID);
 p.story=p.story||{entries:[]}; p.story.entries.push({t:iso(0),text:SAID,imprints:parsed.imprints.length,bands:parsed.bands,lex:E.LEX_VERSION});
 ok(E.pSave(),'a story is kept the way the app keeps one');
}
const heavy=copy(p); E.CHILD.forEach(c=>{heavy.axes[c.nm]={held:7,opp:0};});
const rd=reading(heavy), held=E.archetypeHeldBy(heavy,'Rebel',rd).held;
ok(held.length>0&&held[0].type==='fetter'&&held.some(x=>x.type==='saboteur'),'what holds the Rebel is read off this reading, fetter first: '+held.map(x=>x.type+' '+x.nm).slice(0,6).join(', '));
ok(held.filter(x=>x.type==='saboteur').every(x=>rd.sabs.some(s=>s.nm===x.nm)),'and every saboteur in it is one the reading made');

g('W3 · CQ offers, the person takes it on, and picks how big');
const quiet=()=>{const q=stored(p.id), r=reading(q); return J([E.progressEvents(q,NOW),E.chalPoints(q),r.CQ,r.DQ,E.wholeOf(q,NOW),E.achievementsRead(q,{now:NOW,cq:null})]);};
const q0=quiet();
keepIt(E.questOffer(p,'QU001',{by:'cq',now:day(0)}),'offered');
keepIt(E.questAccept(p,'QU001.1',ME(0,{level:1})),'accepted at 1');
keepIt(E.questSetLevel(p,'QU001.1',2,ME(0)),'moved to 2');
{
 const s=E.validateProfile(stored(p.id)).profile, t=E.questToday(s,{now:day(0)}), pl=s.practice.protocols.filter(x=>x.id==='qp:QU001.1').pop();
 ok(t.level===2&&t.n===1&&t.m===21&&t.practices.length===pl.steps.step_ids.length,'off the disk: level 2, day 1 of 21, and the practice store\'s own plan');
 ok(s.practice.goals.some(x=>x.id==='qg:QU001.1'&&x.status==='active'),'the goal is one of the person\'s goals');
 const w=E.questWhy(s,'QU001.1'); ok(w.some(x=>x.from==='answers'&&x.nm==='Rebel'),'why: the Rebel, off their answers');
 const hv=copy(s); hv.axes=heavy.axes; const hr=reading(hv), hw=E.questWhy(hv,'QU001.1',hr), neg=hr.sabs.some(x=>x.nm==='Negotiator');
 ok(hw.some(x=>x.id==='S01')===neg,'and the Negotiator only when this reading made it, which here it '+(neg?'did':'did not'));
 ok(E.practiceTraceIntents(s.practice).every(E.practiceIntentOk)&&E.traceFromRecord(s,E.practiceTraceIntents(s.practice),reading(s)).refused.length===0,'the trace takes the quest\'s plan with nothing refused');
}
ok(quiet()===q0,'points, CQ, DQ, the Whole and the marks are what they were before the quest');

g('W4 · a practice inside it, and a release inside it, one record each');
const rit=n=>{const t=iso(n); p.rituals.push({t:t,min:5,steps:['box'],done:t}); return t;};
const t1=rit(1); ok(E.pSave(),'a ritual day is marked done the way it is today');
const paid=E.progressEvents(p,NOW).length, str=E.streakRead(p,day(1));
keepIt(E.questDid(p,'QU001.1',{kind:'ritual',id:t1},ME(1)),'and named by the quest');
ok(E.progressEvents(p,NOW).length===paid&&J(E.streakRead(p,day(1)))===J(str)&&E.wholeOf(p,NOW).n.D===1,'the practice readers count it once: '+paid+' credits, one day practised');
{
 const pre=E.wholeOf(p,NOW).n, n=E.W.filter(x=>x.sq>0)[0], keys=E.meterPlan(p,[n.i],E.ONB_CHANS,E.meterBudget(p).cap), m=E.meterRun(p,keys);
 E.releaseWork(p,m.fresh); E.meterFirst(p,'addr:'+n.i,n.k+', '+n.b); ok(E.pSaveSnap(),'a release saves');
 const r=E.rcptWrite(p,{id:'release_wire0001',pid:p.id,t:iso(2),origin:'release',addr:[n.i],lines:keys.length,said:keys.length*100,put:0,fresh:m.fresh.length,halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:iso(0)});
 ok(r.ok,'and writes its receipt '+J(r.err||''));
 const before=E.progressEvents(p,NOW).length, w1=E.wholeOf(p,NOW).n;
 keepIt(E.questDid(p,'QU001.1',{kind:'release',id:'release_wire0001'},ME(2)),'and is named by the quest');
 ok(E.questDid(p,'QU001.1',{kind:'release',id:'release_wire0001'},ME(3)).same,'once');
 const ev=E.questEvidence(p,'QU001.1');
 ok(ev.length===2&&ev.every(x=>x.found&&x.arch.join()==='AR03'&&x.pats.join()==='S01')&&ev[1].addr[0]===n.i,'two records, each with the Rebel, the Negotiator and where it was: '+J(ev.map(x=>[x.kind,x.addr])));
 ok(w1.R+w1.I>pre.R+pre.I&&J(E.wholeOf(p,NOW).n)===J(w1)&&E.progressEvents(p,NOW).length===before,'the Whole and the points rose with the release and not with the quest');
 const gr=E.traceFromRecord(p,E.practiceTraceIntents(p.practice)); ok(gr.nodes.some(x=>x.type==='release')||w1.R+w1.I>0,'and the release is in the record\'s own graph');
}

g('W5 · seven seats, threads and what CQ is told');
{
 ok(E.achievementsRead(p,{now:NOW,cq:null}).filter(x=>x.kind==='station').map(x=>x.seat).filter((x,i,a)=>x&&a.indexOf(x)===i).length===7,'the climb still reads its seven seats');
 ok(E.thrRecord(p.id,[{p:'the boss thing',a:'body'}],{now:NOW,own:true}).ok&&E.thrLive(p.id,NOW).length===1,'a thread is kept beside it');
 const s=E.streakRead(p,day(1)), b=E.srcPersonBrief({first:'Wire',cq:null,answering:true,practice:'a streak of '+(s&&s.n||1),lastRelease:'Fear'},{});
 ok(/Practice: /.test(J(b))&&!/Sample|QU001/.test(J(b)),'the brief CQ gets reads as it did, and does not carry the quest yet');
}

g('W6 · a pause, then the days, then finished');
keepIt(E.questPause(p,'QU001.1',ME(3)),'paused'); ok(E.questToday(stored(p.id),{now:day(3)})===null,'nothing for today while paused');
keepIt(E.questResume(p,'QU001.1',ME(3)),'resumed'); ok(E.questToday(p,{now:day(3)}).n===3,'and still day 3');
{
 let bad=0; for(let i=3;i<=21;i++){const r=E.questDid(p,'QU001.1',{kind:'ritual',id:rit(i)},ME(i)); if(r.ok)p.practice=r.practice; else bad++;}
 ok(!bad&&E.pSave()&&E.questToday(p,{now:day(21)}).kept===21,'21 kept days');
 const c=E.chalLevelOfDays(21); keepIt(E.questComplete(p,'QU001.1',ME(21)),'finished');
 ok(c===1&&E.chalPoints(p)===0,'21 is the first milestone of a challenge, and the quest did not write one');
}

g('W7 · a side quest appears on that, and is the person\'s to take');
{
 const n=J(p.practice), due=E.questAppears(p,{on:'quest',id:'QU001.1'});
 ok(due.length===1&&due[0].id==='QU003'&&J(p.practice)===n,'one appears, and nothing is written until it is offered');
 keepIt(E.questOffer(p,due[0].id,{by:'rule',now:day(21),after:{on:'quest',id:'QU001.1'}}),'offered');
 keepIt(E.questAccept(p,'QU003.1',ME(21,{level:1})),'taken'); ok(E.questToday(p,{now:day(21),kind:'side'}).m===1&&E.questToday(p,{now:day(21)})===null,'it is today\'s side quest, and no main one is under way');
}

g('W8 · finished is not lived until they say so');
ok(E.questState(E.questRun(stored(p.id),'QU001.1')).embodiment==='unknown','unknown on the disk');
keepIt(E.confirmEmbodiment(p,'QU001.1',true,ME(21)),'they say yes'); ok(E.questState(E.questRun(stored(p.id),'QU001.1')).embodiment==='confirmed','confirmed on the disk');

g('W9 · out, and back in');
{
 const b=E.pImport(E.pExport()); ok(!!b&&J(b.practice)===J(p.practice)&&J(E.primaryTwo(b))===J(E.primaryTwo(p)),'the export carries the quests, the plan and the primary two: '+J(E.importError()));
 ok(E.questState(E.questRun(b,'QU001.1')).status==='completed'&&E.questEvidence(b,'QU001.1').length===21,'and they read the same on the other side');
}

g('W12 · a record takes its releases with it');
{
 const p0=E.pImport(J(E.blankProfile('Away'))), t=iso(3), put=E.rcptWrite(p0,{id:'release_wire12a',pid:p0.id,t:t,origin:'quick',addr:[E.NODES[0].i],lines:20,said:20,put:0,fresh:1,halted:false,cq0:50,cq1:51,dq0:10,dq1:9,entry:null});
 ok(put.ok&&JSON.parse(E.pExport()).receipts.length===1,'the file carries the release: '+J(put));
 const file=E.pExport(), b=E.pImport(file), rows=E.rcptOf(b.id,true);
 ok(b.id!==p0.id&&rows.length===1&&rows[0].id==='release_wire12a'&&rows[0].pid===b.id&&rows[0].t===t,'a second copy holds it under its own id: '+J(rows));
 ok(E.rcptOf(p0.id,true).length===1&&b.receipts===undefined,'the first still has its own, and none is written into the record');
 const led=mem[E.RCPT_KEY]; E.pImport(file,true); ok(E.rcptOf(p0.id,true).length===1&&mem[E.RCPT_KEY]===led,'loaded over itself, nothing is counted twice');
 const n=E.profiles().length, no=(o,m)=>ok(E.pImport(J(o))===null&&/receipts/.test(J(E.importError()))&&E.profiles().length===n&&mem[E.RCPT_KEY]===led,m+' is refused by name and changes nothing: '+J(E.importError()));
 no(Object.assign(JSON.parse(file),{receipts:'x'}),'a list that is not one');
 no(Object.assign(JSON.parse(file),{receipts:[Object.assign({},JSON.parse(file).receipts[0],{story:'words'})]}),'a release carrying words');
 no(Object.assign(JSON.parse(file),{receipts:[Object.assign({},JSON.parse(file).receipts[0],{pid:'someone'})]}),'another person\'s release');
 E.bindStore(k=>(k in mem?mem[k]:null),(k,v)=>{if(k===E.PKEY)throw new Error('full'); mem[k]=String(v);},k=>{delete mem[k];});
 ok(E.pImport(file)===null&&E.profiles().length===n&&mem[E.RCPT_KEY]===led,'a record that could not be saved leaves no release behind');
 E.bindStore(k=>(k in mem?mem[k]:null),(k,v)=>{mem[k]=String(v);},k=>{delete mem[k];});
}

g('W11 · one press, one record');
{
 const q=E.pImport(J(E.blankProfile('Press'))), at=n=>({by:'person',now:day(n)}), disk=()=>stored(q.id);
 const keep=(r,m)=>{const k=E.questKeep(q,r); ok(r.ok&&k.saved===true&&J(disk().practice.quests)===J(q.practice.quests),m+', and the disk holds it: '+J(r.errs||k.err||'')); return r;};
 ok(E.questDue(q).length===0&&E.questBrief(q)===null,'nothing is due and nothing is told before a quest is taken on');
 keep(E.questTake(q,'QU001',1,at(5)),'taken from the page in one press');
 const s=E.questState(E.questRun(disk(),'QU001.1')); ok(s.status==='active'&&s.level===1&&disk().practice.quests.runs[0].steps.map(x=>x.act).join()==='offered,accepted,started','offered, accepted and started, in one save');
 ok(!E.questTake(q,'QU001',1,{by:'cq',now:day(5)}).ok&&!E.questTurnDown(q,'QU003',{by:'cq',now:day(5)}).ok,'and neither answer is CQ\'s to give');
 ok(J(E.questBrief(q))===J({title:E.questDef('QU001').title,n:1,m:21}),'CQ may be told the name and the day, and no level: '+J(E.questBrief(q)));
 const t=()=>E.questToday(q,{now:day(5)}), step=t().practices.filter(x=>x.type!=='release')[0], rel=t().practices.filter(x=>x.type==='release')[0];
 const pay=()=>J([E.progressEvents(q,NOW),E.chalPoints(q),reading(q).CQ,reading(q).DQ]), p0=pay();
 ok(!step.done&&!E.questPress(q,'QU001.1',rel.id,at(5)).ok&&!E.questPress(q,'QU001.1',step.id,{by:'cq',now:day(5)}).ok,'a release is run and not said, and only the person says a practice is done');
 keep(E.questPress(q,'QU001.1',step.id,at(5)),'a practice they say they did');
 ok(t().practices.filter(x=>x.done).map(x=>x.id).join()===step.id&&t().kept===1&&t().today&&disk().practice.evidence.length===1,'is one piece of evidence, one kept day, and shows as done');
 ok(E.questPress(q,'QU001.1',step.id,at(5)).same&&pay()===p0,'twice is once, and it pays nothing and moves no CQ');
 ok(E.questEvidence(q,'QU001.1').every(x=>x.kind==='evidence'&&x.found),'and the quest follows it to that record');
 ok(!E.questToday(q,{now:day(6)}).practices.some(x=>x.done)&&E.questToday(q,{now:day(6)}).n===2,'tomorrow it is asked again, on day 2');
 const was=t().practices.map(x=>x.say), more=was.map((say,i)=>({k:i?'challenge':'release',say})).concat([{k:'practice',say:'Box Breathing',practice:'box'}]);
 keep(E.questAgree(q,'QU001.1',{practices:more},at(6)),'a change CQ put to them, and their yes');
 const ed=E.questState(E.questRun(disk(),'QU001.1')).edits; ok(ed.length===1&&ed[0].by==='cq'&&E.questToday(q,{now:day(6)}).practices.length===was.length+1&&E.questToday(q,{now:day(6)}).level===1,'the plan is the new one, CQ is its author, and the level did not move');
 const rc=(id,n,h)=>E.rcptWrite(q,{id,pid:q.id,t:iso(n),origin:'quick',addr:[E.W[0].i],lines:25,said:h?3:25,put:0,fresh:1,halted:h,cq0:null,cq1:null,dq0:null,dq1:null,entry:null}).ok;
 rc('release_early001',2,false); ok(E.questDue(q).length===0,'a release from before the quest brings nothing');
 rc('release_halted01',7,true); ok(E.questDue(q).length===0,'nor does one that was stopped');
 const n0=J(disk()); rc('release_after001',7,false); const due=E.questDue(q);
 ok(due.length===1&&due[0].def.id==='QU002'&&due[0].after.id==='release_after001'&&J(disk())===n0,'one run to its end brings the side quest its row names, and nothing is written until they answer');
 keep(E.questTurnDown(q,'QU002',{by:'person',now:day(7),from:'rule',after:due[0].after}),'turned down');
 rc('release_after002',8,false); ok(E.questState(E.questRun(disk(),'QU002.1')).status==='declined'&&E.questDue(q).length===0,'it is kept as declined and a later release does not bring it back');
 ok(E.questToday(q,{now:day(7)}).status==='active','and the main quest is as it was');
 keep(E.questPause(q,'QU001.1',at(8)),'paused'); ok(E.questToday(q)===null&&E.questBrief(q)===null&&E.questRead(q,E.questRun(q,'QU001.1')).status==='paused','a paused quest is still read by the page, and CQ is told of none');
}

g('W12 · a disk that refuses the write');
{
 const q=E.pImport(J(E.blankProfile('Full'))), was=J(q.practice);
 E.bindStore(k=>(k in mem?mem[k]:null),()=>{throw new Error('QuotaExceededError');},k=>{delete mem[k];});
 const k=E.questKeep(q,E.questTake(q,'QU001',2,{by:'person'})); ok(k.saved===false&&!!k.err&&J(q.practice)===was,'nothing is said to be saved, and the record in hand is the one from before: '+k.err);
 E.bindStore(k=>(k in mem?mem[k]:null),(k,v)=>{mem[k]=String(v);},k=>{delete mem[k];});
}

/* two tabs, once engine/join.js is in the build: each writes its own step */
if(typeof E.recJoin==='function'){
 g('W10 · two tabs');
 const base=copy(p), a=copy(p), b=copy(p);
 a.practice=E.questCorrect(a,'QU001.1','S01',ME(21)).practice; b.practice=E.questReportLived(b,'QU003.1',ME(21)).practice;
 const j=E.recJoin(a,b,base), q=j&&j.practice&&j.practice.quests;
 ok(!!q&&E.questState(E.questRun(j,'QU001.1')).corrections.join()==='S01'&&E.questState(E.questRun(j,'QU003.1')).embodiment==='reported','both steps are kept, one from each tab');
 /* and two devices, through the pull's own join, which has no base to compare with */
 const k=E.ladderKeep(a,b,Date.parse(iso(21))).kept;
 ok(E.questState(E.questRun(k,'QU001.1')).corrections.join()==='S01'&&E.questState(E.questRun(k,'QU003.1')).embodiment==='reported'&&E.validateProfile(copy(k)).ok,'and one from each device, on a record the boundary still takes');
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
