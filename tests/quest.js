/* Quests, headless. Two halves, and the first shipped alone and first.

   KEEP. A build that does not know a quest carries it through load, save,
   export and import exactly as it found it (practiceQuestsCheck, engine/
   practice.js). Until this, practice.quests refused the whole record.

   THE RULES. engine/quest.js, by the acceptance numbers of the avatar design
   (A06 to A15, A17, A19): who may do what, the days, the receipts, and what a
   quest never does, which is pay, move CQ, change a level or call itself lived.

     node tests/quest.js                 the committed engine.js
     ENGINE=other.js node tests/quest.js another build, for the red run */
const path=require('path');
const E=require(path.resolve(process.cwd(),process.env.ENGINE||'engine.js'));
const SHIPPED=JSON.parse(JSON.stringify([E.QUEST_DEFS,E.ARCH_KITS])), SHIPPED_ON=E.questSamples();
require('./questsamples.js').into(E);
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const g=n=>console.log('\n'+n);
const J=x=>JSON.stringify(x), copy=x=>JSON.parse(J(x));
/* a disk, a string map */
function disk(){const m={}; return {m,get:k=>(k in m?m[k]:null),set:(k,v)=>{m[k]=String(v);},remove:k=>{delete m[k];}};}
function open(d){E.bindStore(d.get,d.set,d.remove); const l=E.pStore();
 const a=E.profiles(); a.length=0; l.forEach(p=>a.push(p)); return l;}

g('KEEP · what a later build writes under practice.quests comes back byte for byte');
{
 /* a shape this build has never heard of, on purpose: a version past any it
    knows, keys out of order, nulls, nesting, a unicode string */
 const future={v:99, zeta:null, runs:[{id:'q_future_1', q:'QU404', qv:7, tone:{b:[1,2,{c:null}],a:'caf\u00e9'},
  steps:[{id:'s1', at:'2027-03-01T09:00:00.000Z', act:'something_new', by:'person', n:1.25}]}], alpha:[true,false,[]]};
 const rec=copy(E.blankProfile('Keep')); rec.practice.quests=copy(future);
 const v=E.validateProfile(copy(rec));
 ok(v.ok,'the boundary takes a record holding quests it does not know: '+J(v.errs||[]));
 ok(v.ok&&J(v.profile.practice.quests)===J(future),'and hands them back byte for byte');
 const d=disk(); d.set(E.PKEY,J([rec]));
 const l=open(d);
 ok(l.length===1&&J(l[0].practice.quests)===J(future),'read off the disk at boot, the same bytes');
 ok(E.storeRefused().length===0,'and nothing was refused');
 const text=J(rec), im=E.pImport(text);
 ok(!!im&&J(im.practice.quests)===J(future),'imported, the same bytes: '+J(E.importError()));
 ok(E.pSave()===true,'saved');
 const onDisk=JSON.parse(d.get(E.PKEY));
 ok(onDisk.length>=1&&onDisk.every(p=>J(p.practice.quests)===J(future)),'and every copy on the disk holds the same bytes');
 const ex=JSON.parse(E.pExport()||'null');
 ok(ex&&J(ex.practice.quests)===J(future),'exported, the same bytes');
 const again=E.pImport(J(ex));
 ok(!!again&&J(again.practice.quests)===J(future),'and imported again from that export');
 ok(ex&&ex.v===rec.v,'the record says the version it said before ('+(ex&&ex.v)+')');
 /* an ordinary practice write goes through the same boundary */
 const w=E.practiceDo(v.ok?v.profile.practice:rec.practice,'goal_create',{id:'g1',title:'Something of mine'});
 ok(w.ok&&J(w.P.quests)===J(future),'a goal written beside them leaves them as they were');
}
{
 const rec=copy(E.blankProfile('None')), v=E.validateProfile(copy(rec));
 ok(v.ok&&!('quests' in v.profile.practice),'a record with none gains none');
 ok(J(v.profile.practice)===J(rec.practice),'and its practice object reads back exactly as it went in');
 ok(!('quests' in E.practiceBlank()),'the blank writes no quest field');
 const n=copy(rec); n.practice.quests=null;
 ok(E.validateProfile(n).ok,'null is missing, not wrong');
}
{
 const bad=(f,want,say)=>{const r=copy(E.blankProfile('Bad')); f(r); const v=E.validateProfile(r);
  ok(!v.ok&&v.errs.some(e=>e.indexOf(want)===0),say+': '+J(v.errs||'accepted'));};
 bad(r=>{r.practice.quests=[1];},'practice.quests is not an object','a list in its place is refused by name');
 bad(r=>{r.practice.quests='x';},'practice.quests is not an object','text in its place is refused by name');
 bad(r=>{r.practice.quests={v:99,runs:[{deep:{customer_id:'c'}}]};},'practice.quests may not carry customer_id','an account field at any depth is refused by name');
 bad(r=>{r.practice.quests={v:99,x:'y'.repeat(300000)};},'practice.quests holds','past its ceiling it is refused, never cut');
 bad(r=>{r.practice.goals='no'; r.practice.quests={v:99};},'practice.goals is not a list','a wrong type in a field it knows is still refused');
 bad(r=>{r.practice.extra=[];},'practice may not carry extra','and a key beside it that nobody declared is still refused');
}

/* ---------------- the rules ---------------- */
const DAY=86400000, T0=Date.parse('2026-12-01T12:00:00.000Z'), day=n=>T0+n*DAY;
const ME=(n,o)=>Object.assign({by:'person',now:day(n)},o||{});
/* an open record on a disk of its own */
function person(nm){const d=disk(); open(d); const p=E.pImport(J(E.blankProfile(nm||'Q'))); return {d,p};}
/* put a writer's answer on the record, the way questKeep does without a save */
const put=(p,r,m)=>{ok(r.ok&&!r.same,(m||'written')+': '+J(r.errs||'')); if(r.ok)p.practice=r.practice; return r;};
const no=(r,want,m)=>ok(!r.ok&&r.errs.some(e=>e.indexOf(want)>=0),m+': '+J(r.errs||'accepted'));
const st=(p,id)=>E.questState(E.questRun(p,id||'QU001.1'));
/* a ritual day really done, and named by the quest */
const keep=(p,n,id)=>{const t=new Date(day(n)).toISOString();
 if(!p.rituals.some(x=>x.t===t))p.rituals.push({t:t,min:5,steps:['box'],done:t});
 return E.questDid(p,id||'QU001.1',{kind:'ritual',id:t},ME(n));};
const taken=(lv)=>{const {d,p}=person(); put(p,E.questOffer(p,'QU001',{by:'cq',now:day(0)}),'offered');
 put(p,E.questAccept(p,'QU001.1',ME(0,{level:lv||1})),'accepted'); return {d,p};};
const valid=p=>{const v=E.validateProfile(copy(p)); return v.ok&&J(v.profile.practice)===J(p.practice);};

g('DEFINITIONS · every row holds to its own rules, and a reward is not a field');
{
 E.QUEST_DEFS.forEach(d=>ok(!E.questDefWhy(d).length,d.id+' '+J(E.questDefWhy(d))));
 const m=E.questDef('QU001');
 ok(m.kind==='main'&&m.days===21&&m.arch[0]==='AR03'&&m.pats[0]==='S01','the main sample is his example: 21 days, the Rebel, the Negotiator');
 ok(E.questList('side').length===E.QUEST_DEFS.filter(d=>d.kind==='side').length&&E.questList('main').length>0,'the lists split by kind');
 ok(m.levels.every(l=>l.time>0&&l.how&&l.practices.length),'a level shows its time, how hard, and its practices before anybody picks it');
 ['reward','points','boost'].forEach(k=>{const b=copy(m); b[k]=1; ok(E.questDefWhy(b).some(e=>e.indexOf('may not carry '+k)>=0),'a row carrying '+k+' is refused');});
 const b=copy(m); b.arch=['AR99']; ok(E.questDefWhy(b).length===1,'an archetype that is not one of the twelve is refused');
 const s=copy(E.questDef('QU002')); s.after=null; ok(E.questDefWhy(s).length===1,'a side quest that names no completion is refused');
 ok(E.ARCH.every(a=>{const k=E.archKit(a.nm); return k&&['purpose','gift','shadow','belief','truth','practice','challenge'].every(x=>k[x]);}),'a starter kit for each of the twelve, whole');
}

g('SHIPPED · the rows a person is handed are real');
{
 const D=SHIPPED[0], text=J(SHIPPED);
 ok(SHIPPED_ON===false,'the switch is off as shipped');
 ok(D.filter(d=>d.kind==='main').length>=1&&D.filter(d=>d.kind==='side').length>=2,'a main quest and two side quests');
 ok(!SHIPPED[0].concat(SHIPPED[1]).some(r=>r.placeholder)&&!/sample|placeholder|lorem|ipsum|\bTBD\b|\bTODO\b/i.test(text),'no row is a sample and none says it is');
 D.forEach(d=>ok(E.questDefWhy(d).length===0,d.id+' is a whole definition: '+E.questDefWhy(d)));
 ok(D.every(d=>['QU001','QU002','QU003'].indexOf(d.id)<0),'and none takes a sample\'s id, which may be on somebody\'s record');
 ok(!/chest|throat|heart|belly|stomach|\bgut\b|pelvis|\bspine\b|shoulder|\bjaw\b/i.test(text),'no line says where a feeling sits');
 const K=SHIPPED[1], KF=['purpose','gift','shadow','belief','truth','practice','challenge'];
 ok(K.map(k=>k.a).join()===E.ARCH.map(a=>E.questArch(a.nm)).join()&&K.every(k=>KF.every(f=>k[f]&&/[.]$/.test(k[f])&&k[f].length<=90)),'a starter kit ships for each of the twelve, whole, in their order');
 ok(new Set(K.flatMap(k=>KF.map(f=>k[f]))).size===K.length*KF.length,'and no line is used twice');
 const QZ=require('fs').readFileSync(path.join(__dirname,'../funnel/quiz.html'),'utf8'), ask=QZ.slice(QZ.indexOf('const QARCH = ['),QZ.indexOf('if(QARCH.length!==12)'));
 ok(E.ARCH_ASK.length===12&&J([...ask.matchAll(/\bst:("(?:[^"\\]|\\.)*")/g)].map(m=>JSON.parse(m[1])))===J(E.ARCH_ASK),'the app asks the quiz\'s own twelve statements, word for word and in the same order');
 ok(D.filter(d=>d.kind==='main').every(d=>d.levels.length===3&&d.evidence.days===21),'a main quest has three sizes to pick from and is kept in 21 days');
 /* somebody took a sample on while it was live: it blocks nothing */
 const {p}=taken(1), held=E.QUEST_DEFS.splice(0,E.QUEST_DEFS.length,...JSON.parse(J(D))), id=D.filter(d=>d.kind==='main')[0].id;
 E.questSamples(false);
 ok(E.questToday(p,{now:day(0)})===null&&E.questTake(p,id,1,ME(0)).ok&&valid(p),'a sample already on a record loads, shows nothing, and does not stand in the way of a real one');
 E.QUEST_DEFS.splice(0,E.QUEST_DEFS.length,...held); E.questSamples(true);
}

g('SAMPLES · one switch, and every sample says it is one');
{
 const words=[]; const walk=(x,k)=>{if(typeof x==='string'){if(['title','intention','how','say','purpose','gift','shadow','belief','truth','practice','challenge'].indexOf(k)>=0)words.push(x);}
  else if(x&&typeof x==='object')Object.keys(x).forEach(q=>walk(x[q],Array.isArray(x)?k:q));};
 E.QUEST_DEFS.concat(E.ARCH_KITS).filter(r=>r.placeholder).forEach(r=>walk(r));
 ok(words.length>90&&words.every(w=>/^Sample /.test(w)),'on: every placeholder string says sample in its own words, '+words.length+' of them');
 const {p}=taken(); keep(p,1); const run=p.practice;
 const out=()=>J([E.questList(),E.questToday(p,{now:day(1)}),E.questWhy(p,'QU001.1'),E.questWhy(p,'QU001'),E.questEvidence(p,'QU001.1'),
  E.ARCH.map(a=>E.archKit(a.nm)),E.questAppears(p,{on:'ritual',id:p.rituals[0].t}),E.questOffer(p,'QU002',{by:'cq'}),E.questAppears(p,{on:'release',id:'x'})]);
 ok(/Sample/.test(out()),'on: a surface can be handed one');
 const was=E.questSamples(false);
 try{
  ok(was===true,'the switch was on');
  ok(!/Sample/i.test(out()),'off: no reader and no offer hands a placeholder string to anything');
  no(E.questOffer(p,'QU001',{by:'cq'}),'not one this version shows','off: a sample cannot be offered');
  no(E.questPause(p,'QU001.1',ME(2)),'not one this version shows','off: nor acted on');
  ok(valid(p)&&p.practice===run,'and a record that already holds one still loads whole');
 }finally{E.questSamples(true);}
}

g('A06 · one release under two archetypes is one receipt, one credit, and both show it');
{
 const {p}=person(), two=copy(E.questDef('QU001')); two.id='QU901'; two.from='generated'; two.arch=['AR03','AR01'];
 put(p,E.questOffer(p,two,{by:'cq',now:day(0)})); put(p,E.questAccept(p,'QU901.1',ME(0,{level:1})));
 E.meterFirst(p,'addr:1','Fear, Root'); const row={id:'release_quest0002',pid:p.id,t:new Date(day(0)).toISOString(),origin:'release',addr:[1],lines:2,said:200,put:0,fresh:2,halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:null};
 const credits=E.progressEvents(p,Date.now()).length;
 [1,2,3].forEach(()=>{E.rcptWrite(p,row); const r=E.questDid(p,'QU901.1',{kind:'release',id:row.id},ME(0)); if(r.ok)p.practice=r.practice;});
 const e=E.questEvidence(p,'QU901.1'); ok(E.rcptOf(p.id).length===1&&e.length===1,'sent three times: one receipt, one row');
 ok(e.length===1&&e[0].arch.join()==='AR03,AR01','and the one row is under both'); ok(credits>0&&E.progressEvents(p,Date.now()).length===credits,'the credit it paid is still the one, '+credits);
}

g('A07 · a release at the same point, outside the quest, says nothing about living it');
{
 const {p}=taken(1); E.rcptWrite(p,{id:'release_quest0003',pid:p.id,t:new Date(day(0)).toISOString(),origin:'release',addr:[1],lines:2,said:200,put:0,fresh:2,halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:null});
 ok(E.questEvidence(p,'QU001.1').length===0&&st(p).embodiment==='unknown','not in the quest, not lived');
 put(p,E.questDid(p,'QU001.1',{kind:'release',id:'release_quest0003'},ME(0))); put(p,keep(p,1)); ok(st(p).embodiment==='unknown','and one inside it does not say so either');
}

g('A08 · an offer enrols nobody');
{
 const {p}=person(), r=E.questOffer(p,'QU001',{by:'cq',now:day(0)});
 ok(r.ok&&!p.practice.quests,'a writer hands back the next record and touches nothing');
 put(p,r,'offered by CQ');
 ok(st(p).status==='offered'&&p.practice.goals.length===0&&p.practice.protocols.length===0,'offered: no goal, no plan');
 ok(E.questToday(p,{now:day(0)})===null&&!E.questActive(p).length,'and nothing for today');
 no(E.questAccept(p,'QU001.1',{by:'cq',level:1,now:day(0)}),'only person','CQ cannot say yes');
 no(E.questAccept(p,'QU001.1',ME(0)),'pick a level','a yes with no level picked is refused');
 const d=E.questDecline(p,'QU001.1',ME(0)); put(p,d,'declined');
 ok(st(p).status==='declined','declined is its own end'); no(E.questAccept(p,'QU001.1',ME(1,{level:1})),'declined','and is not taken on after');
}

g('A09 · the person\'s yes, at the level they picked, keeps the version they said yes to');
{
 const {p}=taken(2), s=st(p), t=E.questToday(p,{now:day(0)});
 ok(s.status==='active'&&s.level===2,'accepted at 2 and under way');
 ok(p.practice.goals.length===1&&p.practice.protocols.length===1&&p.practice.protocols[0].status==='accepted','one goal and one plan in the practice store, accepted');
 ok(t.title&&t.intention&&t.duration===21&&t.level===2&&t.n===1&&t.m===21&&t.kept===0,'today: day 1 of 21');
 ok(t.arch[0].nm==='Rebel'&&t.pats[0].nm==='Negotiator'&&t.practices.length===E.questDef('QU001').levels[1].practices.length,'the Rebel, the Negotiator, and level 2\'s practices');
 const v2=copy(E.questDef('QU001',1)); v2.v=2; v2.title='Sample quest: another title'; E.QUEST_DEFS.push(v2);
 ok(E.questToday(p,{now:day(0)}).title===t.title&&E.questList('main')[0].v===2,'a later version is what a picker shows, and this run keeps the words it was accepted under');
 E.QUEST_DEFS.pop();
 ok(valid(p),'and the record passes its own boundary, unchanged');
 const gone=copy(p); gone.practice.quests.runs[0].q='QU999'; ok(E.validateProfile(gone).ok&&E.questToday(gone,{now:day(0)})===null,'a quest this build does not hold loads, and shows nothing');
}

g('A09 · the level is the person\'s, any time, and nothing else can move it');
{
 const {p}=taken(1); keep(p,0)&&put(p,keep(p,0),'a day kept');
 put(p,E.questSetLevel(p,'QU001.1',3,ME(1)),'up to 3'); ok(st(p).level===3&&E.questToday(p,{now:day(1)}).practices.length===4,'at 3, with 3\'s practices');
 ok(E.questDays(p,E.questRun(p,'QU001.1'),day(1)).length===1,'the kept day stays');
 ok(p.practice.protocols.length===2&&p.practice.protocols[0].version===1,'the plan before it is still there');
 put(p,E.questPause(p,'QU001.1',ME(2)),'paused'); put(p,E.questSetLevel(p,'QU001.1',1,ME(2)),'down to 1 while paused'); ok(st(p).level===1&&st(p).status==='paused','and it stays paused');
 ['cq','rule',undefined,'system'].forEach(by=>no(E.questSetLevel(p,'QU001.1',2,{by,now:day(3)}),'only person','a level by '+by+' is refused'));
 /* no writer in the file moves a level for anyone but the person: every one is driven as cq and as rule */
 const calls={questOffer:['QU002'],questAccept:['QU001.1'],questStart:['QU001.1'],questDecline:['QU001.1'],questSetLevel:['QU001.1',3],questPause:['QU001.1'],
  questResume:['QU001.1'],questAdapt:['QU001.1',{practices:[{k:'practice',say:'x'}]}],questAnswer:['QU001.1',true],questDid:['QU001.1',{kind:'ritual',id:p.rituals[0].t}],
  questComplete:['QU001.1'],questCancel:['QU001.1'],questCorrect:['QU001.1','AR03'],questReportLived:['QU001.1'],confirmEmbodiment:['QU001.1',true],
  /* one press that is more than one act, 24 December */
  questTake:['QU001',3],questTurnDown:['QU001'],questPress:['QU001.1','qs:QU001.1:1:2'],questAgree:['QU001.1',{practices:[{k:'practice',say:'x'}]}]};
 const writers=Object.keys(E).filter(k=>/^quest|^confirmEmb/.test(k)&&typeof E[k]==='function'&&/questAct\(|questOffer\(|questDid\(|questAdapt\(/.test(E[k].toString())).sort();
 ok(J(writers)===J(Object.keys(calls).sort()),'every writer the file has is driven here: '+J(writers));
 Object.keys(calls).forEach(k=>['cq','rule'].forEach(by=>{const r=E[k].apply(null,[p].concat(calls[k],[{by,level:3,now:day(3)}]));
  const q=copy(p); if(r.ok)q.practice=r.practice; ok(st(q).level===1,k+' by '+by+' leaves the level where the person put it');}));
 no(E.questAdapt(p,'QU001.1',{level:3},{by:'cq',now:day(3)}),'A level is the person','and a proposal cannot carry one');
 const f=copy(p); f.practice.quests.runs[0].steps.push({id:'x',at:new Date(day(4)).toISOString(),act:'level',by:'cq',level:3});
 ok(!E.validateProfile(f).ok,'a level written into a file as CQ\'s is refused at the boundary');
}

g('ONE AT A TIME · one main quest at a time, one side quest beside it');
{
 const {p}=taken(1), two=copy(E.questDef('QU001')); two.id='QU900'; two.from='generated'; delete two.placeholder;
 put(p,E.questOffer(p,two,{by:'cq',now:day(1)}),'a second main, written by CQ, offered');
 no(E.questAccept(p,'QU900.1',ME(1,{level:1})),'one main quest at a time','it cannot start beside the first');
 put(p,E.questAccept(p,'QU900.1',ME(1,{level:1,start:false})),'it can be kept for later'); ok(st(p,'QU900.1').status==='accepted','accepted and not started');
 no(E.questStart(p,'QU900.1',ME(1)),'one main quest','and cannot start yet');
 put(p,E.questPause(p,'QU001.1',ME(2)),'the first paused'); put(p,E.questStart(p,'QU900.1',ME(2)),'now the second starts');
 no(E.questResume(p,'QU001.1',ME(3)),'one main quest','and the first waits its turn');
 put(p,E.questOffer(p,'QU002',{by:'rule',now:day(3)}),'a side quest'); put(p,E.questAccept(p,'QU002.1',ME(3,{level:1})),'taken beside the main');
 put(p,E.questOffer(p,'QU003',{by:'rule',now:day(3)}),'a second side'); no(E.questAccept(p,'QU003.1',ME(3,{level:1})),'one side quest','is refused beside it');
 const j=copy(p); j.practice.quests.runs[0].steps=j.practice.quests.runs[0].steps.filter(s=>s.act!=='paused');
 ok(E.validateProfile(j).ok&&E.questActive(j)[0].id==='QU001.1','two that only a second tab could make still load, and the first taken on stands');
 ok(valid(p)&&E.questRun(p,'QU900.1').def.title,'the one CQ wrote travels on its own run');
}

g('REPLAY · said twice is said once');
{
 const {p}=taken(1);
 const twice=(f,m)=>{const a=f(); if(!a.same)put(p,a,m); const n=J(p.practice), b=f(); ok(b.ok&&b.same&&J(b.practice)===n,m+', and again changes nothing');};
 twice(()=>E.questOffer(p,'QU001',{by:'cq',now:day(1)}),'offered'); twice(()=>E.questAccept(p,'QU001.1',ME(1,{level:1})),'accepted');
 twice(()=>keep(p,1),'a day'); twice(()=>E.questPause(p,'QU001.1',ME(2)),'paused'); twice(()=>E.questResume(p,'QU001.1',ME(3)),'resumed');
 twice(()=>E.questSetLevel(p,'QU001.1',2,ME(3,{cmd:'press1'})),'a level');
 put(p,E.questSetLevel(p,'QU001.1',1,ME(4,{cmd:'press2'})),'moved on'); const n=J(p.practice), late=E.questSetLevel(p,'QU001.1',2,ME(5,{cmd:'press1'}));
 ok(late.same&&J(late.practice)===n&&st(p).level===1,'the first press replayed late does not undo the second');
 twice(()=>E.questAdapt(p,'QU001.1',{practices:[{k:'practice',say:'Shorter.'}]},{by:'cq',now:day(5),cmd:'c1'}),'a proposal');
 ok(p.practice.goals.length===1&&E.questRuns(p).length===1,'one goal, one run');
}

g('A11 · a pause costs nothing');
{
 const {p}=taken(1); put(p,keep(p,0)); put(p,keep(p,1));
 const n=E.questToday(p,{now:day(2)}).n; put(p,E.questPause(p,'QU001.1',ME(2))); ok(E.questToday(p,{now:day(3)})===null,'paused: nothing for today');
 no(keep(p,3),'paused','and a day is not counted in');
 put(p,E.questResume(p,'QU001.1',ME(12))); const t=E.questToday(p,{now:day(12)});
 ok(n===3&&t.n===3&&t.kept===2,'ten days later it is still day 3 of 21');
 ok(st(p).pauses.length===1&&st(p).pauses[0].to,'and the pause is on the record, both ends');
}

g('A10 · a change to the plan waits for a yes, and keeps every receipt');
{
 const {p}=taken(1); put(p,keep(p,0)); const before=J(E.questToday(p,{now:day(1)}).practices);
 put(p,E.questAdapt(p,'QU001.1',{practices:[{k:'practice',say:'One breath.'}],why:'Two missed.'},{by:'cq',now:day(1)}),'CQ proposes');
 let t=E.questToday(p,{now:day(1)}); ok(J(t.practices)===before&&t.waiting&&t.waiting.by==='cq','proposed: the plan in force has not moved');
 no(E.questAnswer(p,'QU001.1',true,{by:'cq',now:day(1)}),'only person','CQ cannot answer its own proposal');
 no(E.questAdapt(p,'QU001.1',{practices:[{k:'practice',say:'Two.'}]},{by:'cq',now:day(1)}),'already waiting','one at a time');
 put(p,E.questAnswer(p,'QU001.1',false,ME(1)),'no'); t=E.questToday(p,{now:day(1)}); ok(J(t.practices)===before&&!t.waiting,'a no leaves it as it was');
 put(p,E.questAdapt(p,'QU001.1',{practices:[{k:'practice',say:'One breath.'}]},{by:'person',now:day(2)}),'even the person\'s own change is shown first');
 put(p,E.questAnswer(p,'QU001.1',true,ME(2)),'yes'); t=E.questToday(p,{now:day(2)});
 ok(t.practices.length===1&&t.practices[0].say==='One breath.'&&t.kept===1&&t.level===1,'a yes puts it in force: the kept day and the level stay');
 ok(p.practice.protocols.length===3&&E.questEvidence(p,'QU001.1').length===1,'three versions kept, one receipt kept');
 put(p,E.questAdapt(p,'QU001.1',{practices:[{k:'practice',say:'Waiting.'}]},{by:'cq',now:day(3)}),'one more waiting');
 put(p,E.questSetLevel(p,'QU001.1',2,ME(3)),'a level picked over it'); t=E.questToday(p,{now:day(3)});
 ok(!t.waiting&&t.practices.length===3&&valid(p),'turns it down and takes the level\'s own plan');
}

g('A12 · finished is not lived');
{
 const {p}=taken(1); for(let i=0;i<20;i++){const r=keep(p,i); if(!r.ok){ok(false,J(r.errs));break;} p.practice=r.practice;}
 no(E.questComplete(p,'QU001.1',ME(20)),'finished at 21 kept days, and 20','20 of 21 is not finished');
 put(p,keep(p,20)); ok(E.questToday(p,{now:day(20)}).n===21,'day 21 of 21');
 no(E.questComplete(p,'QU001.1',{by:'cq',now:day(20)}),'only person','CQ cannot finish it');
 put(p,E.questComplete(p,'QU001.1',ME(20)),'finished'); let s=st(p);
 ok(s.status==='completed'&&s.embodiment==='unknown','finished, and whether it is lived is unknown');
 ok(p.practice.goals[0].status==='completed','the goal under it is closed');
 no(E.confirmEmbodiment(p,'QU001.1',true,{by:'cq',now:day(21)}),'only person','CQ cannot say it is lived'); no(E.confirmEmbodiment(p,'QU001.1',true,{by:'rule',now:day(21)}),'only person','nor a rule');
 put(p,E.questReportLived(p,'QU001.1',ME(21)),'the person brings it up'); ok(st(p).embodiment==='reported','reported');
 put(p,E.confirmEmbodiment(p,'QU001.1',true,ME(22)),'the person says yes'); ok(st(p).embodiment==='confirmed','confirmed');
 put(p,E.confirmEmbodiment(p,'QU001.1',false,ME(23)),'and may take it back'); ok(st(p).embodiment==='unknown','unknown again');
 const c=taken(1).p; put(c,E.questCancel(c,'QU001.1',ME(1)),'cancelled'); ok(st(c).status==='cancelled'&&c.practice.goals[0].status==='abandoned','ending early is its own end');
 const q=E.questOffer(c,'QU001',{by:'cq',now:day(2)}); put(c,q,'and it can be offered again'); ok(q.run==='QU001.2','as a second go');
}

g('NO PAY · a quest pays nothing and moves nothing by itself');
{
 const {p}=person(); p.rituals.push({t:new Date(day(0)).toISOString(),min:5,steps:['box'],done:new Date(day(0)).toISOString()});
 const S=()=>J([E.progressEvents(p,day(3)),E.chalPoints(p),E.read(copy(p)).reading.CQ,E.read(copy(p)).reading.DQ,E.wholeOf(p,day(3)),E.achievementsRead(p,{now:day(3),cq:null}),E.streakRead(p,day(3))]);
 const a=S(); put(p,E.questOffer(p,'QU001',{by:'cq',now:day(0)})); put(p,E.questAccept(p,'QU001.1',ME(0,{level:3})));
 put(p,E.questDid(p,'QU001.1',{kind:'ritual',id:p.rituals[0].t},ME(0))); put(p,E.questSetLevel(p,'QU001.1',1,ME(1))); put(p,E.confirmEmbodiment(p,'QU001.1',true,ME(2)));
 put(p,E.questPause(p,'QU001.1',ME(2))); ok(S()===a,'points, challenge points, CQ, DQ, the Whole, the marks and the streak are what they were');
 const t=new Date(day(3)).toISOString(); p.rituals.push({t:t,min:5,steps:['box'],done:t}); const paid=E.progressEvents(p,day(3)).length;
 put(p,E.questResume(p,'QU001.1',ME(3))); put(p,E.questDid(p,'QU001.1',{kind:'ritual',id:t},ME(3)));
 ok(E.progressEvents(p,day(3)).length===paid,'a practice inside a quest earns what it earned, once');
 no(E.questDid(p,'QU001.1',{kind:'ritual',id:'2026-12-09T00:00:00.000Z'},ME(9)),'no record of that','a practice nobody did is refused');
 ok(E.QUEST_DEFS.every(d=>!/reward|points|boost/i.test(Object.keys(d).join())),'and no row names a reward');
}

g('A13 · an earned mark stays when the pattern comes back');
{
 const {p}=taken(1), live=E.MARKS.filter(m=>E.achMarkLive(E.blankProfile('n'),day(0)).every(x=>x.k!==m.k))[0], key='mark:'+live.k;
 p.achieve={v:1,marks:[{k:key,at:null,v:1,ev:[]}]}; const row=()=>E.achievementsRead(p,{now:day(1),cq:null}).filter(r=>r.id===key)[0].state;
 ok(row()==='earned','a mark with its receipt is earned, '+live.nm+', though its test does not hold today'); const had=J(p.achieve);
 put(p,keep(p,0)); put(p,E.questCancel(p,'QU001.1',ME(1))); ok(row()==='earned'&&J(p.achieve)===had,'and a quest begun, kept a day and stopped leaves it lit');
}

g('CHALLENGE · a challenge day from inside the quest is counted, once, and still paid by the challenge alone');
{
 const {p}=taken(1), cid=E.achievementsRead(p,{now:day(0),cq:null}).filter(r=>r.label==='challenge')[0].id;
 p.practice.chal=[{id:cid,did:[E.pracDay(day(1))]}]; const pts=E.chalPoints(p), ref={kind:'challenge',id:cid+'@'+E.pracDay(day(1))};
 put(p,E.questDid(p,'QU001.1',ref,ME(1)),'named'); ok(E.questDid(p,'QU001.1',ref,ME(1)).same&&E.questToday(p,{now:day(1)}).kept===1&&E.chalPoints(p)===pts,'one kept day, and the challenge\'s own points as they were');
 p.practice.chal[0].did=[]; ok(E.questToday(p,{now:day(1)}).kept===0,'and taken off the challenge, it is off the quest: a reference and never a copy');
}

g('OTHER RECORDS · a practice event and a piece of evidence');
{
 const {p}=taken(1), do_=(a,x)=>{const r=E.practiceDo(p.practice,a,x,new Date(day(1)).toISOString()); ok(r.ok,a+' '+J(r.errs||'')); if(r.ok)p.practice=r.P; return r.id;};
 do_('ritual_create',{id:'r1',protocol_id:'qp:QU001.1',title:'Daily'}); do_('event_schedule',{id:'e1',ritual_id:'r1',scheduled_at:new Date(day(1)).toISOString()});
 no(E.questDid(p,'QU001.1',{kind:'event',id:'e1'},ME(1)),'no record of that','one only scheduled is not one done');
 ['available','started','completed'].forEach(to=>do_('event_move',{id:'e1',to:to}));
 put(p,E.questDid(p,'QU001.1',{kind:'event',id:'e1'},ME(1)),'done, it is named');
 do_('evidence_record',{id:'v1',source:'user',type:'behavioral',dimension:'effect',goal_id:'qg:QU001.1',notes:'Did it.'});
 put(p,E.questDid(p,'QU001.1',{kind:'evidence',id:'v1'},ME(1)),'and so is evidence'); ok(E.questToday(p,{now:day(1)}).kept===1&&E.questEvidence(p,'QU001.1').length===2,'two records, one day');
}

g('A15 · old challenge receipts, and the live milestone rule');
{
 const {p}=person(), id=E.xwRows?E.xwRows().filter(r=>r.label==='challenge')[0].id:null;
 const list=E.achievementsRead(p,{now:day(0),cq:null}).filter(r=>r.label==='challenge'), cid=id||list[0].id;
 p.practice.chal=[{id:cid,did:Array.from({length:21},(_,i)=>E.pracDay(day(i)))}]; p.achieve={v:1,marks:[{k:'lv:2:'+cid,at:null,v:1,ev:[]}]};
 const v=E.validateProfile(copy(p)); ok(v.ok,'a record with a level receipt from the old rule loads: '+J(v.errs||''));
 const q=v.ok?v.profile:p, pts=E.chalPoints(q); const row=()=>J(E.achievementsRead(q,{now:day(21),cq:null}).filter(r=>r.id===cid)); const r0=row();
 q.practice=E.questOffer(q,'QU001',{by:'cq',now:day(21)}).practice; q.practice=E.questAccept(q,'QU001.1',ME(21,{level:1})).practice;
 const d=E.questDid(q,'QU001.1',{kind:'challenge',id:cid+'@'+E.pracDay(day(20))},ME(21)); no(d,'before this quest','a day kept before the quest is not counted into it');
 ok(pts>=2&&E.chalPoints(q)===pts&&row()===r0&&J(q.achieve)===J(v.profile.achieve),'the old receipt, its points and the row read the same with a quest beside it');
 /* five levels since 25 December (DECISIONS.md, "Five levels"); points are still paid at 21, 42 and 63 kept days */
 ok([12,13,25,38,50,63].map(n=>E.chalLevelOfDays(n)).join()==='0,1,2,3,4,5'&&E.CHAL_PAY.join()==='21,42,63','levels at 13, 25, 38, 50 and 63 kept days, points at 21, 42 and 63');
}

g('A14 · a correction is about this quest and nothing wider');
{
 const {p}=taken(1); const other=J([p.axes,p.trace,p.soul,p.story]);
 put(p,E.questCorrect(p,'QU001.1','S01',ME(1)),'"that is not me"'); const t=E.questToday(p,{now:day(1)});
 ok(t.pats.length===0&&t.arch.length===1&&J([p.axes,p.trace,p.soul,p.story])===other,'the Negotiator is off this quest and the rest of the record is untouched');
 ok(E.questDef('QU001').pats.length===1,'and still on the quest for anyone else');
 const b=E.questOffer(p,'QU002',{by:'rule',now:day(1)}); put(p,b); put(p,E.questAccept(p,'QU002.1',ME(1,{level:1}))); ok(E.questToday(p,{now:day(1),kind:'side'}).pats.length===1,'and still on another quest of this person\'s');
 no(E.questCorrect(p,'QU001.1','AR03',ME(1,{scope:'record'})),'this quest only','a wider one is refused here');
}

g('SIDE · one appears on a completion, once, and is never pressed on anybody');
{
 const {p}=taken(1); const t=new Date(day(0)).toISOString();
 ok(!E.questAppears(p,{on:'release',id:'release_none'}).length,'nothing on a release that is not on the device');
 const w=E.rcptWrite(p,{id:'release_quest0001',pid:p.id,t:t,origin:'release',addr:[1],lines:2,said:200,put:0,fresh:2,halted:false,cq0:null,cq1:null,dq0:null,dq1:null,entry:null});
 ok(w.ok,'a release receipt is written '+J(w.err||'')); const due=E.questAppears(p,{on:'release',id:'release_quest0001'});
 ok(due.length===1&&due[0].id==='QU002'&&!E.questRuns(p).some(r=>r.q==='QU002'),'one side quest appears, and nothing is written by its appearing');
 put(p,E.questOffer(p,'QU002',{by:'rule',now:day(0),after:{on:'release',id:'release_quest0001'}}),'offered'); put(p,E.questDecline(p,'QU002.1',ME(0)),'turned down');
 ok(!E.questAppears(p,{on:'release',id:'release_quest0001'}).length&&st(p).status==='active','it does not come back, and the main quest is where it was');
 put(p,E.questDid(p,'QU001.1',{kind:'release',id:'release_quest0001'},ME(0)),'the release counts into the main quest');
 const e=E.questEvidence(p,'QU001.1'); ok(e.length===1&&e[0].addr[0]===1&&e[0].arch[0]==='AR03'&&e[0].pats[0]==='S01','one row, with its address, archetype and pattern');
 E.rcptForget(p.id); const a=E.questEvidence(p,'QU001.1')[0]; ok(a.found&&a.away,'on a device without the receipt the day stands, marked away');
}

g('WHY · from the record, or nothing');
{
 const {p}=taken(1); ok(!E.questWhy(p,'QU001.1').length,'a blank record gives no reason');
 p.archSeed={at:new Date(day(0)).toISOString(),vals:E.ARCH.map((a,i)=>a.nm==='Rebel'?.9:a.nm==='Sage'?.8:.1),order:[2]};
 const y=E.questWhy(p,'QU001.1'); ok(y.length===1&&y[0].id==='AR03'&&y[0].from==='answers'&&y[0].value===.9,'the Rebel, off their answers: '+J(y));
}

g('PRIMARY TWO · off the answers, and a tie names nobody');
{
 const at=(o)=>E.ARCH.map(a=>o[a.nm]||0), two=o=>E.primaryTwo({archSeed:{vals:at(o)}}), nm=r=>r.two.map(x=>x.nm).join();
 ok(nm(two({Rebel:.9,Sage:.7,Lover:.6}))==='Rebel,Sage','two that stand clear');
 ok(nm(two({}))===''&&two({}).from===null,'blank answers name nobody'); ok(nm(E.primaryTwo(E.blankProfile('b')))==='','nor does a blank record, whatever default pick it carries');
 ok(nm(two({Rebel:.9,Sage:.9,Lover:.1}))===''&&two({Rebel:.9,Sage:.9}).tied.join()==='AR02,AR03','a tie at the top names nobody and says who tied');
 ok(nm(two({Rebel:.9,Sage:.5,Lover:.5}))==='Rebel','a tie for second names one'); ok(nm(two({Rebel:.9}))==='Rebel','one answer names one');
 const r=E.primaryTwo({avatar:{arch:{Rebel:5,Sage:4,Lover:2}}}); ok(nm(r)==='Rebel,Sage'&&r.from==='ratings'&&r.two[0].of===5,'the one to five ratings, when there was no quiz');
 ok(nm(E.primaryTwo({archSeed:{vals:at({Lover:.4,Jester:.3})},avatar:{arch:{Rebel:5}}}))==='Lover,Jester','and the two scales are never mixed');
 ok(E.primaryTwo({avatar:{arch:{Rebel:5}}}).two[0].level===undefined,'a rating is never a level');
}

g('HELD BY · the stack under an archetype, on links the tables carry');
{
 const p=E.blankProfile('Load'); E.CHILD.forEach(c=>{p.axes[c.nm]={held:7,opp:0};}); p.soul={doms:[0],arcs:[2,1],roots:[]};
 const v=E.validateProfile(copy(p)).profile, rd=E.read(copy(v)).reading, h=E.archetypeHeldBy(v,'Rebel',rd);
 const types=h.held.map(x=>x.type).filter((x,i,a)=>a.indexOf(x)===i);
 ok(h.id==='AR03'&&h.held.length>0,'the Rebel on a loaded record: '+types.join(', '));
 ok(J(types)===J(['fetter','saboteur','complex','hyper_complex','super_complex'].filter(t=>types.indexOf(t)>=0)),'bottom up, in the order they build');
 ok(h.held.every(x=>x.via.length&&x.via.every(k=>k==='primary_saboteur'||k==='seat')),'each says which link brought it');
 ok(h.held.filter(x=>x.type!=='fetter').every(x=>[].concat(rd.sabs,rd.cxs,rd.hys,rd.sups,rd.psychopathy||[]).some(y=>y.nm===x.nm||y.named===x.nm)),'and each is a rung this reading made');
 ok(!E.archetypeHeldBy(E.blankProfile('b'),'Rebel').held.length,'a blank record holds nothing back'); ok(!E.archetypeHeldBy(v,'Nobody',rd).held.length&&!E.archetypeHeldBy(v,'Rebel').held.length,'nor an archetype that is not one, nor a record with no reading handed in');
}

g('A17 · export and import keep quests');
{
 const {p}=taken(2); put(p,keep(p,0)); put(p,E.questAdapt(p,'QU001.1',{practices:[{k:'practice',say:'x'}]},{by:'cq',now:day(1)}));
 const ex=E.pExport(), b=E.pImport(ex); ok(b&&J(b.practice)===J(p.practice),'out and back, the same bytes');
 ok(J(E.questToday(b,{now:day(1)}))===J(E.questToday(p,{now:day(1)})),'and today reads the same');
 const l=copy(p); l.practice.quests.runs[0].extra={a:1}; l.practice.quests.runs[0].steps.push({id:'z',at:new Date(day(2)).toISOString(),act:'later_thing',by:'moon'});
 const v=E.validateProfile(copy(l)); ok(v.ok&&J(v.profile.practice)===J(l.practice)&&st(v.profile).status==='active','a key and an act from a later build are carried, and move nothing');
 [[r=>{r.steps='x';},'steps is not a list'],[r=>{r.steps[0].at='soon';},'at is not a date'],[r=>{r.steps[1].level='2';},'level is not a level'],
  [r=>{r.steps.push(copy(r.steps[0]));},'repeats the id'],[r=>{r.qv='1';},'qv is not a version'],[r=>{r.steps[1].by='cq';},'only person may do that']]
  .forEach(x=>{const q=copy(p); x[0](q.practice.quests.runs[0]); const w=E.validateProfile(q); ok(!w.ok&&w.errs.some(e=>e.indexOf(x[1])>=0),'refused by name: '+x[1]+' '+J(w.errs||''));});
}

g('A-P2 · a finished main quest is a mark beside each archetype it names');
{
 const {p}=taken(1), d=E.questDef('QU001'), won=()=>E.questArchWon(p);
 for(let i=0;i<21;i++){const r=keep(p,i); if(!r.ok){ok(false,J(r.errs));break;} p.practice=r.practice;}
 ok(!won().length,'the days kept and not finished is no mark');
 put(p,E.questComplete(p,'QU001.1',ME(20)),'finished');
 let w=won(); ok(J(w.map(x=>x.a).sort())===J(d.arch.slice().sort())&&w.every(x=>x.lived===false&&x.quests.length===1),'one mark an archetype, once: '+J(w));
 ok(w[0].quests[0].title===d.title&&w[0].quests[0].kept===21&&!!w[0].quests[0].at,'with its evidence: the quest, the days kept and when');
 put(p,E.confirmEmbodiment(p,'QU001.1',true,ME(22))); ok(won().every(x=>x.lived),'their yes fills it');
 put(p,E.confirmEmbodiment(p,'QU001.1',false,ME(23))); ok(won().length===d.arch.length&&won().every(x=>!x.lived),'taking the yes back empties it and keeps the mark');
 put(p,E.questCorrect(p,'QU001.1',d.arch[0],ME(24))); ok(won().every(x=>x.a!==d.arch[0]),'"not me" takes that archetype off');
 ok(!p.achieve||!p.achieve.marks.some(m=>/AR\d/.test(m.k)),'and no new kind of receipt is written, so an older build still opens the record');
}

g('A19 · saved is said only when the write landed');
{
 const {d,p}=person(); let r=E.questKeep(p,E.questOffer(p,'QU001',{by:'cq',now:day(0)}));
 ok(r.ok&&r.saved===true&&JSON.parse(d.get(E.PKEY)).some(x=>x.practice.quests&&x.practice.quests.runs.length===1),'saved, and it is on the disk');
 const had=J(p.practice), disk0=d.get(E.PKEY), next=E.questAccept(p,'QU001.1',ME(0,{level:1}));
 E.bindStore(d.get,()=>{throw Object.assign(new Error('full'),{name:'QuotaExceededError'});},d.remove); r=E.questKeep(p,next);
 ok(!r.ok&&r.saved===false&&!!r.err&&J(p.practice)===had&&d.get(E.PKEY)===disk0,'a refused write says so, and the record is as it was: '+r.err);
 E.bindStore(d.get,d.set,d.remove); r=E.questKeep(p,next); ok(r.saved===true&&st(p).status==='active','the same answer lands when the disk takes it');
 r=E.questKeep(p,E.questAccept(p,'QU001.1',ME(1,{level:1}))); ok(r.ok&&r.same&&r.saved===false,'a repeat is not called saved');
 r=E.questKeep(p,E.questAccept(p,'QU404.1',ME(1,{level:1}))); ok(!r.ok&&!r.saved,'nor is a refusal');
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
