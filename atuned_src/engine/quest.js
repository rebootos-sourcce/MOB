/* ============================================================
   QUESTS, AND HOW AN ARCHETYPE STANDS TO A PERSON. 24 December, owner: "Just
   get the logic and the system set up."

   A quest is a definition (engine/data/quests.js) and a person's run at it.
   The run is on the record beside the practices, practice.quests:

     {v:1, runs:[{id, q, qv, by, def?, steps:[{id, at, act, by, ...}]}]}

   WHAT IS STORED IS WHAT HAPPENED, and nothing else. A run is a list of dated
   steps that only grows. Where it stands, its level, the day it is on, its
   pauses and its edits are all read off that list (questState), so no state
   is stored that a second tab could overwrite and none that could disagree
   with the steps. A step's id is worked out from what it is, so the same act
   sent twice is one step, and two copies of a record join by id.

   THE PLAN IS THE PRACTICE STORE'S. Taking a quest on writes a goal, one
   behavior and a protocol there through practiceDo, under ids worked out from
   the run's, so a run holds no second copy of a plan and an earlier version
   is never written over (rule 11, engine/practice.js).

   A DAY IS A REFERENCE. A did step names a record that exists already, a
   ritual day, a practice event, a release receipt, a challenge day or a piece
   of evidence. It pays nothing. Points and CQ read those records and never
   this list: a quest is not a challenge row, because the challenge list pays
   by itself (chalPoints).

   WHO MAY DO WHAT is QUEST_BY and the boundary holds it too. Only the person
   accepts, declines, picks a level, pauses, finishes or says it is lived. CQ
   and a rule may offer a quest and may propose a change, and a change waits
   for a yes. There is no path by which either moves a level.

   FINISHED IS NOT LIVED. completed says the days were kept. Whether it shows
   up in the person's life is unknown until they say, and nothing sets it for
   them.

   Every writer here is pure: it answers the next practice object or the
   reasons it will not, and says nothing is saved. questKeep is the one that
   saves, and says so only when the write landed. No browser.
   ============================================================ */
var QUEST_V=1;
var QUEST_WHO=['person','cq','rule'];
/* every act this build knows and who may do it */
var QUEST_BY={offered:QUEST_WHO, proposed:QUEST_WHO, did:['person','rule'],
 accepted:['person'], started:['person'], declined:['person'], level:['person'], paused:['person'],
 resumed:['person'], plan_yes:['person'], plan_no:['person'], corrected:['person'],
 completed:['person'], cancelled:['person'], lived_said:['person'], lived_yes:['person'], lived_no:['person']};
/* what each act may follow, and where it leaves the run. to null moves nothing */
var QUEST_FLOW={accepted:{from:['offered'],to:'accepted'}, declined:{from:['offered'],to:'declined'},
 started:{from:['accepted'],to:'active'}, paused:{from:['active'],to:'paused'}, resumed:{from:['paused'],to:'active'},
 completed:{from:['active','paused'],to:'completed'}, cancelled:{from:['accepted','active','paused'],to:'cancelled'},
 level:{from:['accepted','active','paused'],to:null}, proposed:{from:['accepted','active','paused'],to:null},
 plan_yes:{from:['accepted','active','paused'],to:null}, plan_no:{from:['accepted','active','paused'],to:null},
 did:{from:['active','paused','completed'],to:null}, corrected:{from:['offered','accepted','active','paused','completed'],to:null},
 lived_said:{from:['active','paused','completed'],to:null}, lived_yes:{from:['active','paused','completed'],to:null},
 lived_no:{from:['active','paused','completed'],to:null}};
/* steps stamped at one moment, in the order they can only have happened */
var QUEST_FIRST={offered:-3, accepted:-2, started:-1};
var QUEST_OPEN=['offered','accepted','active','paused'];
var QUEST_KINDS=['main','side'];
var QUEST_STEP={release:'release', reframe:'reframe', practice:'behavior', challenge:'real_world_action'};
/* and back: the practice store's word for a step to the word a quest uses */
function questStepKind(type){return Object.keys(QUEST_STEP).filter(function(k){return QUEST_STEP[k]===type;})[0]||'practice';}
var QUEST_ONCE=['accepted','started','declined','completed','cancelled'];
var QUEST_REF=['ritual','event','release','challenge','evidence'];
var QUEST_PAT=['saboteur','structure','family','pole','emotion','address'];
var QUEST_ID=/^[A-Za-z0-9_.-]{1,40}$/, QUEST_DEF_KEYS=['id','v','kind','placeholder','from','title','intention',
 'arch','pats','days','levels','evidence','after'];

function qsObj(x){return !!x&&typeof x==='object'&&!Array.isArray(x);}
function qsCopy(x){return JSON.parse(JSON.stringify(x));}
function qsInt(x,lo,hi){return typeof x==='number'&&x%1===0&&x>=lo&&x<=hi;}
function qsWord(x,max){return typeof x==='string'&&x.trim().length>0&&x.length<=max;}

/* ---------------- a definition ---------------- */
/* what is wrong with one, by name. The same check for a row written here and
   for one CQ writes, which travels on its own run. A reward is not a field:
   what a side quest gives is not decided, so a row that names one is refused
   like any other key nobody declared. */
function questDefWhy(d){
 if(!qsObj(d))return ['a quest is not an object'];
 var e=[], at='quest '+String(d.id);
 Object.keys(d).forEach(function(k){if(QUEST_DEF_KEYS.indexOf(k)<0)e.push(at+' may not carry '+k);});
 if(typeof d.id!=='string'||!QUEST_ID.test(d.id))e.push(at+' has no id');
 if(!qsInt(d.v,1,10000))e.push(at+' has no version');
 if(QUEST_KINDS.indexOf(d.kind)<0)e.push(at+' is not main or side');
 if(d.from!=='curated'&&d.from!=='generated')e.push(at+' does not say whether it is curated or generated');
 if(d.placeholder!==undefined&&typeof d.placeholder!=='boolean')e.push(at+'.placeholder is not true or false');
 if(!qsWord(d.title,120))e.push(at+' has no title');
 if(!qsWord(d.intention,400))e.push(at+' has no intention');
 if(!qsInt(d.days,1,365))e.push(at+'.days is not a number of days');
 if(!Array.isArray(d.arch)||!d.arch.length||!d.arch.every(function(a,i){return questArch(a)===a&&d.arch.indexOf(a)===i;}))
  e.push(at+'.arch is not a list of archetype codes');
 if(!Array.isArray(d.pats)||!d.pats.every(function(a,i){return !!questPat(a)&&d.pats.indexOf(a)===i;}))
  e.push(at+'.pats is not a list of pattern codes');
 if(!Array.isArray(d.levels)||!d.levels.length||d.levels.length>9)e.push(at+' has no levels to preview');
 else d.levels.forEach(function(l,i){
  var q=at+'.levels['+i+']';
  if(!qsObj(l)||l.n!==i+1){e.push(q+' is not level '+(i+1)); return;}
  if(!qsInt(l.time,1,1440))e.push(q+' does not say how long it takes');
  if(!qsWord(l.how,80))e.push(q+' does not say how hard it is');
  if(!Array.isArray(l.practices)||!l.practices.length||l.practices.length>12)e.push(q+' has no practices');
  else l.practices.forEach(function(x,j){var w=questStepWhy(x); if(w)e.push(q+'.practices['+j+'] '+w);});});
 if(!qsObj(d.evidence)||!qsInt(d.evidence.days,1,qsInt(d.days,1,365)?d.days:365))e.push(at+' does not say how many kept days finish it');
 if(d.kind==='side'?!(qsObj(d.after)&&Object.prototype.hasOwnProperty.call(QUEST_AFTER,d.after.on)):d.after!=null)
  e.push(at+(d.kind==='side'?' is a side quest and names no completion it appears on':' is a main quest and names a completion'));
 return e;}
/* one practice of a level or of a proposed change */
function questStepWhy(x){
 if(!qsObj(x))return 'is not a practice';
 var bad=Object.keys(x).filter(function(k){return ['k','say','practice'].indexOf(k)<0;});
 if(bad.length)return 'may not carry '+bad.join(', ');
 if(!Object.prototype.hasOwnProperty.call(QUEST_STEP,x.k))return 'is not one of '+Object.keys(QUEST_STEP).join(', ');
 if(!qsWord(x.say,500))return 'has no words';
 if(x.practice!==undefined&&!RIT_STEP[x.practice])return 'names no practice in the library';
 return null;}
/* THE ONE SWITCH, asked by every reader and every writer of a row */
function questShows(row){return !!row&&(row.placeholder!==true||QUEST_PLACEHOLDER_ON===true);}
function questDef(id,v){
 var L=QUEST_DEFS.filter(function(d){return d.id===id&&(v===undefined||d.v===v);});
 return L.length?L.reduce(function(a,b){return b.v>a.v?b:a;}):null;}
/* the newest version of each, as a picker shows them, levels and all */
function questList(kind){
 var ids={}; QUEST_DEFS.forEach(function(d){if(!kind||d.kind===kind)ids[d.id]=1;});
 return Object.keys(ids).map(function(id){return questDef(id);}).filter(questShows).map(qsCopy);}
/* a saboteur quest stored as "Close the X" is shown under its name of today,
   on a copy, so the record is not rewritten */
function questRunDef(run){
 var d=run?(run.def||questDef(run.q,run.qv)):null;
 return d&&/^QG\./.test(d.id)&&/^Close the /.test(d.title)?Object.assign({},d,{title:d.title.replace(/^Close/,'Slay')}):d;}
/* an archetype by code or by name, to its code */
function questArch(a){
 for(var i=0;i<CODE_ARCH.length;i++)if(CODE_ARCH[i][0]===a||CODE_ARCH[i][1]===a)return CODE_ARCH[i][0];
 return null;}
function questArchNm(c){var r=CODE_ARCH.filter(function(x){return x[0]===c;})[0]; return r?r[1]:null;}
function questPat(c){
 var k=typeof c==='string'?codeKind(c):null; return k&&QUEST_PAT.indexOf(k)>=0?{id:c, nm:codeName(c), kind:k}:null;}
function archKit(a){
 var c=questArch(a), k=ARCH_KITS.filter(function(x){return x.a===c;})[0];
 return questShows(k)?qsCopy(k):null;}

/* ---------------- the boundary ----------------
   Called by practiceQuestsCheck (engine/practice.js), which has already copied
   the object through. This adds the rules this build knows for v 1 and takes
   nothing out: a key or an act it does not know belongs to a later build and
   stays as it was. A quest the table does not hold loads and reads as past. */
function questsWhy(errs,path,o){
 if(!qsInt(o.v,1,1e6)){errs.push(path+'.v is not a version'); return;}
 if(o.v>QUEST_V)return;
 if(o.runs===undefined)return;
 if(!Array.isArray(o.runs)){errs.push(path+'.runs is not a list'); return;}
 var seen={};
 o.runs.forEach(function(r,i){
  var p=path+'.runs['+i+']';
  if(!qsObj(r)){errs.push(p+' is not a quest'); return;}
  if(typeof r.id!=='string'||!QUEST_ID.test(r.id)){errs.push(p+'.id is not an id'); return;}
  if(seen[r.id])errs.push(p+' repeats the id '+r.id); seen[r.id]=1;
  if(typeof r.q!=='string'||!QUEST_ID.test(r.q))errs.push(p+'.q names no quest');
  if(!qsInt(r.qv,1,10000))errs.push(p+'.qv is not a version');
  if(QUEST_WHO.indexOf(r.by)<0)errs.push(p+'.by is not one of '+QUEST_WHO.join(', '));
  if(r.def!==undefined)questDefWhy(r.def).forEach(function(w){errs.push(p+'.def: '+w);});
  if(!Array.isArray(r.steps)||!r.steps.length){errs.push(p+'.steps is not a list of steps'); return;}
  var ids={};
  r.steps.forEach(function(s,j){
   var q=p+'.steps['+j+']';
   if(!qsObj(s)){errs.push(q+' is not a step'); return;}
   if(typeof s.id!=='string'||!s.id||s.id.length>160)errs.push(q+'.id is not an id');
   else {if(ids[s.id])errs.push(q+' repeats the id '+s.id); ids[s.id]=1;}
   if(typeof s.at!=='string'||isNaN(Date.parse(s.at)))errs.push(q+'.at is not a date');
   if(typeof s.act!=='string'||!s.act){errs.push(q+'.act is not an act'); return;}
   if(!Object.prototype.hasOwnProperty.call(QUEST_BY,s.act))return;
   if(QUEST_BY[s.act].indexOf(s.by)<0)errs.push(q+' is '+s.act+' by '+JSON.stringify(s.by)+', and only '+QUEST_BY[s.act].join(' or ')+' may do that');
   if((s.act==='level'||s.act==='accepted')&&!qsInt(s.level,1,9))errs.push(q+'.level is not a level');
   if(s.act==='proposed'&&!qsInt(s.ver,1,10000))errs.push(q+'.ver is not a plan version');
   if(s.act==='corrected'&&!(s.scope==='quest'&&typeof s.about==='string'))errs.push(q+' is a correction that is not about this quest');
   if(s.act==='did'&&!(qsObj(s.ref)&&QUEST_REF.indexOf(s.ref.kind)>=0&&typeof s.ref.id==='string'&&typeof s.on==='string'&&!isNaN(Date.parse(s.on))))
    errs.push(q+' names no record it was done in');});});}

/* ---------------- where a run stands ---------------- */
function questRuns(p){
 var Q=p&&p.practice&&p.practice.quests;
 return Q&&Q.v===QUEST_V&&Array.isArray(Q.runs)?Q.runs:[];}
function questRun(p,id){return questRuns(p).filter(function(r){return r.id===id;})[0]||null;}
/* THE ONE READ OF THE STEPS. A step that does not follow from where the run
   stands moves nothing, so two tabs that both pressed pause joined into one
   list still read as one pause. */
function questState(run){
 var o={status:null, level:null, embodiment:'unknown', pauses:[], edits:[], refs:[], corrections:[], proposal:null,
  offeredAt:null, acceptedAt:null, endedAt:null};
 if(!run||!Array.isArray(run.steps))return o;
 run.steps.map(function(s,i){return {s:s,i:i,t:Date.parse(s.at)};})
  .sort(function(a,b){return a.t-b.t||(QUEST_FIRST[a.s.act]||0)-(QUEST_FIRST[b.s.act]||0)||a.i-b.i;}).forEach(function(x){
  var s=x.s, F=QUEST_FLOW[s.act];
  if(s.act==='offered'){if(!o.status){o.status='offered'; o.offeredAt=s.at;} return;}
  if(!F||F.from.indexOf(o.status)<0)return;
  if(F.to)o.status=F.to;
  if(s.act==='accepted'){o.level=s.level; o.acceptedAt=s.at;}
  else if(s.act==='level'){o.edits.push({at:s.at, what:'level', from:o.level, to:s.level}); o.level=s.level; o.proposal=null;}
  else if(s.act==='proposed')o.proposal={ver:s.ver, by:s.by, at:s.at};
  else if(s.act==='plan_yes'||s.act==='plan_no'){
   if(o.proposal&&s.act==='plan_yes')o.edits.push({at:s.at, what:'plan', to:o.proposal.ver, by:o.proposal.by});
   o.proposal=null;}
  else if(s.act==='paused')o.pauses.push({from:s.at, to:null});
  else if(s.act==='resumed')o.pauses[o.pauses.length-1].to=s.at;
  else if(s.act==='did')o.refs.push({kind:s.ref.kind, id:s.ref.id, on:s.on});
  else if(s.act==='corrected'){if(o.corrections.indexOf(s.about)<0)o.corrections.push(s.about);}
  else if(s.act==='lived_said')o.embodiment=o.embodiment==='confirmed'?'confirmed':'reported';
  else if(s.act==='lived_yes')o.embodiment='confirmed';
  else if(s.act==='lived_no')o.embodiment='unknown';
  if(['completed','cancelled','declined'].indexOf(o.status)>=0&&!o.endedAt)o.endedAt=s.at;});
 return o;}
/* the runs of one kind that hold its place, first taken on first. One main
   and one side; a second can only come from two tabs, and the first stands. */
function questActive(p,kind){
 return questRuns(p).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};})
  .filter(function(x){return x.s.status==='active'&&x.d&&x.d.kind===(kind||'main');})
  .sort(function(a,b){return Date.parse(a.s.acceptedAt)-Date.parse(b.s.acceptedAt)||(a.r.id<b.r.id?-1:1);})
  .map(function(x){return x.r;});}

/* A REFERENCE, FOLLOWED TO THE RECORD IT NAMES. Answers {found, day, addr},
   and found false when the record is gone, taken back or was never done. A
   release receipt is kept beside the record and does not travel with an export
   (engine/capture.js), so one that is not on this device keeps the day the
   step says and is marked away. */
function questRef(p,ref,on){
 var P=(p&&p.practice)||{}, no={found:false, day:null, away:false, addr:[]};
 var yes=function(t,addr){return {found:true, day:typeof t==='number'?t:pracDay(t), at:typeof t==='number'?null:t, away:false, addr:addr||[]};};
 var by=function(L){return (L||[]).filter(function(x){return x&&x.id===ref.id;})[0];};
 if(ref.kind==='ritual'){var r=((p&&p.rituals)||[]).filter(function(x){return x&&x.t===ref.id&&x.done!==false;})[0]; return r?yes(r.t):no;}
 if(ref.kind==='event'){var e=by(P.practice_events); return e&&e.status==='completed'?yes(e.completed_at):no;}
 if(ref.kind==='evidence'){var v=by(P.evidence); return v?yes(v.timestamp,v.addrs):no;}
 if(ref.kind==='challenge'){var m=/^(ch:.+)@(\d+)$/.exec(ref.id);
  return m&&chalRows(p).some(function(c){return c.id===m[1]&&c.did.indexOf(+m[2])>=0;})?yes(+m[2]):no;}
 if(ref.kind==='release'){
  var c=rcptOf(p&&p.id,true).filter(function(x){return x.id===ref.id;})[0];
  if(c)return c.undone?no:yes(c.t,c.addr);
  return on?{found:true, day:pracDay(on), at:on, away:true, addr:[]}:no;}
 return no;}
/* every record a run names, each once, with what it bears on. One action is
   one row however many archetypes the quest is about. */
function questEvidence(p,runId){
 var run=questRun(p,runId), d=questRunDef(run), s=questState(run); if(!d||!questShows(d))return [];
 return s.refs.map(function(r){
  var x=questRef(p,r,r.on);
  return {kind:r.kind, id:r.id, day:x.day, found:x.found, away:x.away, addr:x.addr,
   arch:questKeepOf(d.arch,s), pats:questKeepOf(d.pats,s)};});}
function questKeepOf(list,s){return list.filter(function(c){return s.corrections.indexOf(c)<0;});}
/* the days kept inside a run, off the records it names. A day not kept costs
   nothing, as a challenge's does not (engine/practice.js). */
function questDays(p,run,now){
 var today=pracDay(now||Date.now()), seen={}, out=[];
 questState(run).refs.forEach(function(r){
  var x=questRef(p,r,r.on); if(!x.found||!pracSoon(x.day,today)||seen[x.day])return;
  seen[x.day]=1; out.push(x.day);});
 return out.sort(function(a,b){return a-b;});}

/* ---------------- the writers, pure ---------------- */
function qsNo(why){return {ok:false, errs:Array.isArray(why)?why:[why]};}
function qsIso(now){return new Date(now===undefined||now===null?Date.now():now).toISOString();}
function questGoalId(id){return 'qg:'+id;}
function questBehId(id){return 'qb:'+id;}
function questPlanId(id){return 'qp:'+id;}
/* a practice object with this run in it, held to the boundary an import meets */
function questWrite(P,run,step){
 var Q=qsCopy(P);
 if(!Q.quests)Q.quests={v:QUEST_V, runs:[]};
 if(!Array.isArray(Q.quests.runs))Q.quests.runs=[];
 var at=-1; Q.quests.runs.forEach(function(r,i){if(r.id===run.id)at=i;});
 if(at<0)Q.quests.runs.push(run); else Q.quests.runs[at]=run;
 var errs=[], V=practiceValidate(errs,Q,'practice');
 return errs.length?qsNo(errs):{ok:true, same:false, practice:V, run:run.id, step:step};}
function questSame(p,run){return {ok:true, same:true, practice:qsP(p), run:run.id, step:null};}
function qsP(p){return p.practice||practiceBlank();}
function questNewer(p){return !p||typeof p!=='object'?'there is no record to write to'
 :p.practice&&p.practice.quests&&p.practice.quests.v>QUEST_V?'these quests were written by a newer version of the app':null;}
/* ONE ACT ON ONE RUN. Finds the run, holds who may do it and what it may
   follow, answers same when it has been done already, and hands a copy and a
   step to fill. o is {by, now, cmd}; cmd is the caller's own id for the press,
   so a command said twice, or sent again after a dropped reply, is one step
   even when the run has moved on since. A step is never dated before the one
   it follows, so a device whose clock is behind cannot write a yes that reads
   as coming before its own offer. */
function questAct(p,id,act,o,already,fill){
 o=o||{};
 var no=questNewer(p); if(no)return qsNo(no);
 if(QUEST_BY[act].indexOf(o.by)<0)return qsNo('only '+QUEST_BY[act].join(' or ')+' may do that');
 var run=questRun(p,id); if(!run)return qsNo('no quest is '+id);
 var d=questRunDef(run); if(!d||!questShows(d))return qsNo('that quest is not one this version shows');
 var s=questState(run), sid=o.cmd?act+':'+o.cmd:act;
 if(run.steps.some(function(x){return x.id===sid;})||(already&&already(s)))return questSame(p,run);
 if(QUEST_FLOW[act].from.indexOf(s.status)<0)return qsNo('this quest is '+s.status+', so it cannot be '+act.replace('_',' '));
 var ms=run.steps.reduce(function(m,x){return Math.max(m,Date.parse(x.at));},Date.parse(qsIso(o.now))), t=qsIso(ms);
 /* an act that can happen more than once, with no id of its own, is dated */
 if(!o.cmd&&QUEST_ONCE.indexOf(act)<0){sid=act+':'+ms;
  for(var n=2;run.steps.some(function(x){return x.id===sid;});n++)sid=act+':'+ms+'.'+n;}
 var c={P:qsP(p), d:d, s:s, run:qsCopy(run), t:t, step:{id:sid, at:t, act:act, by:o.by}};
 if(fill){var w=fill(c); if(w)return qsNo(w);}
 c.run.steps.push(c.step); if(c.then)c.run.steps.push(c.then);
 return questWrite(c.P,c.run,c.step);}
/* a practice action inside one of these, its refusal carried up by name */
function questDo(ctx,act,a){
 var r=practiceDo(ctx.P,act,a,ctx.t); if(!r.ok)return r.errs; ctx.P=r.P; return null;}
function questPlanSteps(run,tag,list){
 return list.map(function(x,i){var s={id:('qs:'+run.id+':'+tag+':'+(i+1)).slice(0,64), type:QUEST_STEP[x.k], instruction:x.say};
  if(x.practice)s.practice=x.practice; return s;});}
function questLevelOf(d,n){return d.levels.filter(function(l){return l.n===n;})[0]||null;}

/* AN OFFER. It enrols nobody and writes no goal and no plan. A run's id is the
   quest and which go this is, so the same offer made in two tabs is one offer,
   and taking a finished quest on again is a second run with its own day 1. An
   offer already waiting, or a run under way, is answered and not made again. */
function questOffer(p,q,o){
 o=o||{};
 var no=questNewer(p); if(no)return qsNo(no);
 if(QUEST_BY.offered.indexOf(o.by)<0)return qsNo('an offer says who made it: '+QUEST_WHO.join(', '));
 var own=qsObj(q), d=own?q:questDef(q); if(!d)return qsNo('no quest is '+String(q));
 var why=questDefWhy(d); if(why.length)return qsNo(why);
 if(own&&d.from!=='generated')return qsNo('a quest handed in whole is a generated one');
 if(!questShows(d))return qsNo('that quest is not one this version shows');
 var mine=questRuns(p).filter(function(r){return r.q===d.id;});
 var open=mine.filter(function(r){return QUEST_OPEN.indexOf(questState(r).status)>=0
  ||(o.after&&r.steps.some(function(s){return s.act==='offered'&&s.after&&s.after.on===o.after.on&&s.after.id===o.after.id;}));})[0];
 if(open)return questSame(p,open);
 var step={id:'offered', at:qsIso(o.now), act:'offered', by:o.by}; if(o.after)step.after={on:String(o.after.on), id:String(o.after.id)};
 /* the threads a quest was made from (engine/threadquest.js) */
 if(o.th)step.th=qsCopy(o.th);
 var run={id:d.id+'.'+(mine.length+1), q:d.id, qv:d.v, by:o.by, steps:[step]}; if(own)run.def=qsCopy(d);
 return questWrite(qsP(p),run,step);}
/* THE PERSON'S YES, at the level they picked. One main quest at a time and one
   side quest beside it. o.start false says yes for later. */
function questFull(p,d,id){
 var a=questActive(p,d.kind).filter(function(r){return r.id!==id;})[0];
 return a?'one '+d.kind+' quest at a time, and '+a.id+' is under way':null;}
function questAccept(p,id,o){
 o=o||{};
 return questAct(p,id,'accepted',o,function(s){return !!s.acceptedAt;},function(c){
  var L=questLevelOf(c.d,o.level), w=o.start===false?null:questFull(p,c.d,id);
  if(!L)return 'pick a level first, one of '+c.d.levels.map(function(l){return l.n;}).join(', ');
  if(w)return w;
  c.step.level=L.n;
  /* the weight a pattern had on the day of the yes (engine/questpick.js) */
  if(typeof o.w0==='number')c.step.w0=o.w0;
  if(o.start!==false)c.then={id:'started', at:c.t, act:'started', by:o.by};
  var g=questGoalId(id), b=questBehId(id);
  return questDo(c,'goal_create',{id:g, title:c.d.title, description:c.d.intention, start_at:c.t})
   ||questDo(c,'behavior_define',{id:b, goal_id:g, behavior:c.d.title})
   ||questDo(c,'protocol_add',{id:questPlanId(id), class:'custom', objective_id:b,
    target_patterns:c.d.pats.filter(function(x){return codeKind(x)==='address';}).map(function(x){return 'addr:'+x;}),
    schedule:{cadence:'daily'}, steps:questPlanSteps(c.run,'1',L.practices)});});}
function questStart(p,id,o){
 return questAct(p,id,'started',o,function(s){return s.status==='active';},function(c){return questFull(p,c.d,id);});}
/* gone is Delete, 26 December: the step keeps it, so the light that offered it
   never does again (questPickMine) */
function questGone(o){return function(c){if(o&&o.gone)c.step.gone=true; return null;};}
function questDecline(p,id,o){return questAct(p,id,'declined',o,function(s){return s.status==='declined';},questGone(o));}
/* THE LEVEL, the person's and nobody else's. Any time the quest is open. The
   plan becomes that level's practices as a new version; the version before it,
   and every record done under it, stay. A change still waiting for an answer
   was a change to the plan being replaced, so it is turned down with it. */
function questSetLevel(p,id,level,o){
 return questAct(p,id,'level',o,function(s){return s.level===level;},function(c){
  var L=questLevelOf(c.d,level); if(!L)return 'no level is '+String(level);
  c.step.level=L.n;
  return (c.s.proposal?questDo(c,'protocol_reject',{id:questPlanId(id)}):null)
   ||questDo(c,'protocol_revise',{id:questPlanId(id), set:{steps:questPlanSteps(c.run,questNextVer(c),L.practices)}});});}
function questNextVer(c){var e=prProto(c.P,questPlanId(c.run.id)); return (e?e.latest.version:0)+1;}
function questPause(p,id,o){
 return questAct(p,id,'paused',o,function(s){return s.status==='paused';},function(c){return questDo(c,'goal_status',{id:questGoalId(id),to:'paused'});});}
function questResume(p,id,o){
 return questAct(p,id,'resumed',o,function(s){return s.status==='active';},function(c){
  return questFull(p,c.d,id)||questDo(c,'goal_status',{id:questGoalId(id),to:'active'});});}
/* A CHANGE TO THE PLAN, proposed and never applied. Whoever asks for it, it
   lands as a proposed version and the plan in force stays in force until the
   person says yes. It takes practices and nothing else: a level is not
   something anybody proposes. */
function questAdapt(p,id,change,o){
 return questAct(p,id,'proposed',o,null,function(c){
  if(!qsObj(change)||Object.keys(change).some(function(k){return k!=='practices'&&k!=='why';}))
   return 'a change carries practices and why, and nothing else. A level is the person\'s to pick';
  if(!Array.isArray(change.practices)||!change.practices.length||change.practices.length>12)return 'a change carries the practices it proposes';
  var bad=change.practices.map(questStepWhy).filter(Boolean)[0]; if(bad)return 'a proposed practice '+bad;
  if(change.why!==undefined&&!qsWord(change.why,400))return 'why is not a line of words';
  if(c.s.proposal)return 'one change is already waiting for an answer';
  c.step.ver=questNextVer(c); if(change.why)c.step.why=change.why;
  return questDo(c,'protocol_revise',{id:questPlanId(id), generated_by:{system:c.step.by},
   set:{steps:questPlanSteps(c.run,c.step.ver,change.practices)}});});}
function questAnswer(p,id,yes,o){
 if(typeof yes!=='boolean')return qsNo('the answer is yes or no');
 return questAct(p,id,yes?'plan_yes':'plan_no',o,null,function(c){
  if(!c.s.proposal)return 'no change is waiting for an answer';
  return questDo(c,yes?'protocol_accept':'protocol_reject',{id:questPlanId(id)});});}
/* A RECORD DONE INSIDE THE QUEST. The record is written first by whatever
   writes it today and this only names it: a record that is not there, was
   taken back, or is from before the quest was taken on, is refused. */
function questDid(p,id,ref,o){
 if(!qsObj(ref)||QUEST_REF.indexOf(ref.kind)<0||typeof ref.id!=='string')return qsNo('a done practice names a record: '+QUEST_REF.join(', '));
 return questAct(p,id,'did',Object.assign({},o,{cmd:ref.kind+':'+ref.id}),null,function(c){
  if(c.s.status!=='active')return 'this quest is '+c.s.status+', so nothing is counted into it';
  var x=questRef(p,ref); if(!x.found)return 'no record of that is on this device';
  if(x.day<pracDay(c.s.acceptedAt))return 'that was done before this quest was taken on';
  if(ref.kind==='release'&&questPickIs(c.d)&&!questPickReached(p,questPickNm(c.d),ref.id))return 'that release did not reach this pattern';
  c.step.ref={kind:ref.kind, id:ref.id}; c.step.on=x.at||c.t; return null;});}
/* FINISHED, by the person, once the days the quest asks for are kept. It says
   nothing about whether it is lived. */
function questComplete(p,id,o){
 return questAct(p,id,'completed',o,function(s){return s.status==='completed';},function(c){
  var n=questDays(p,c.run,o&&o.now).length, m=c.d.evidence.days;
  if(n<m)return 'this quest is finished at '+m+' kept days, and '+n+' are kept';
  if(questPickIs(c.d)&&!questPickClosed(p,c.run))return 'it is still running, so this quest is not finished';
  return questDo(c,'goal_status',{id:questGoalId(id),to:'completed'});});}
function questCancel(p,id,o){
 return questAct(p,id,'cancelled',o,function(s){return s.status==='cancelled';},function(c){
  questGone(o)(c);
  return questDo(c,'goal_status',{id:questGoalId(id),to:'abandoned'});});}
/* "THAT IS NOT ME", about one archetype or pattern this quest names. It holds
   for this quest and nothing wider: the rest of the record is not touched, and
   a wider correction is the person's to make where that thing is kept. */
function questCorrect(p,id,about,o){
 o=o||{};
 if(o.scope!==undefined&&o.scope!=='quest')return qsNo('a correction here is about this quest only');
 return questAct(p,id,'corrected',Object.assign({cmd:about},o),function(s){return s.corrections.indexOf(about)>=0;},function(c){
  if(c.d.arch.concat(c.d.pats).indexOf(about)<0)return 'this quest does not name '+String(about);
  c.step.about=about; c.step.scope='quest'; return null;});}
/* IS IT LIVED. reported is the person bringing it up; confirmed is their yes
   when asked. Neither is ever worked out. */
function questReportLived(p,id,o){
 return questAct(p,id,'lived_said',o,function(s){return s.embodiment!=='unknown';});}
function confirmEmbodiment(p,id,yes,o){
 if(typeof yes!=='boolean')return qsNo('the answer is yes or not yet');
 return questAct(p,id,yes?'lived_yes':'lived_no',o,function(s){return s.embodiment===(yes?'confirmed':'unknown');});}

/* a host that wants to see what a save added binds itself here (ui/meter.js,
   the dashboard's counts). It is told after the write has landed and never
   before, and a fault in it never turns a saved quest into a failed one. */
var QUEST_KEPT=null;
function bindQuestKept(f){QUEST_KEPT=f;}

/* THE ONE THAT SAVES. Takes what a writer above answered, puts it on the
   record and writes the record once. saved is true only when the write
   landed; a refused one puts the record back as it stood and says why. */
function questKeep(p,res){
 if(!res||!res.ok)return {ok:false, saved:false, err:res&&res.errs?res.errs[0]:'there is nothing to save'};
 if(res.same)return {ok:true, saved:false, same:true, run:res.run};
 if(p!==CURP)return {ok:false, saved:false, err:'that is not the open record'};
 var held=p.practice; p.practice=res.practice;
 if(!pSave()){p.practice=held; return {ok:false, saved:false, err:SAVE_ERR||'error'};}
 if(QUEST_KEPT)try{QUEST_KEPT(held,res.practice);}catch(e){}
 return {ok:true, saved:true, same:false, run:res.run};}

/* ---------------- a side quest appearing ----------------
   A side quest appears when something is finished. The caller says what just
   was, {on, id}, and this checks the record holds it. Each appears once: one
   turned down, or already taken on, does not come back. What it gives is not
   decided, so nothing here gives anything. */
var QUEST_AFTER={
 quest:function(p,id){var r=questRun(p,id), d=questRunDef(r); return !!d&&d.kind==='main'&&questState(r).status==='completed';},
 release:function(p,id){return questRef(p,{kind:'release',id:id}).found;},
 ritual:function(p,id){return questRef(p,{kind:'ritual',id:id}).found;},
 challenge:function(p,id){return chalRows(p).some(function(r){return r.id===id&&chalLevel(r)>=chalLevels();});}};
function questAppears(p,done){
 if(!p||!qsObj(done)||!Object.prototype.hasOwnProperty.call(QUEST_AFTER,done.on)||!QUEST_AFTER[done.on](p,done.id))return [];
 return questList('side').filter(function(d){
  return d.after.on===done.on&&!questRuns(p).some(function(r){return r.q===d.id;});});}

/* WHAT IS WAITING TO BE ASKED, read off the record and written nowhere: nothing
   is kept without a yes, so an offer nobody has answered is not on the record.
   A side quest sits beside a main one, so it is a completion since a main quest
   was first taken on that brings one, and none is due while one is under way.
   The answer is what is kept (questTake, questTurnDown), and either one ends it.

   AND THE MAIN QUEST IS OFFERED TO A PERSON WHO HAS NEVER BEEN ASKED, 26
   December. A quest only ever waited once a main one had been taken on, and
   nothing put the main one to anybody, so for a new person SeaQ's green ring
   could never light and the quest sat behind a button on the Avatar page.
   After a release run to its end it is offered. Any main run on the record,
   a no included, means they have been asked. */
/* NOT IN MINUTE SIX, 31 December. It waited after any finished release, which put 21 days in front of a new
   person before they had been round the loop once. So not until the first turn is closed (firstClosed,
   engine/firstturn.js). A record with any main quest on it never comes here. */
function questFirst(p){
 if(typeof firstClosed==='function'&&!firstClosed(p))return [];
 var d=questList('main')[0], r=rcptOf(p.id,false).filter(function(c){return !c.halted;})
  .sort(function(a,b){return Date.parse(b.t)-Date.parse(a.t);})[0];
 return d&&r?[{def:d, after:{on:'release', id:r.id}}]:[];}
function questDue(p){
 if(!questRuns(p).some(function(r){var d=questRunDef(r); return d&&d.kind==='main';}))return questFirst(p);
 var mains=questRuns(p).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};})
  .filter(function(x){return x.d&&x.d.kind==='main'&&x.s.acceptedAt;});
 if(!mains.length||questRuns(p).some(function(r){var d=questRunDef(r);
  return d&&d.kind==='side'&&['offered','accepted','active','paused'].indexOf(questState(r).status)>=0;}))return [];
 var since=mains.reduce(function(m,x){return Math.min(m,Date.parse(x.s.acceptedAt));},Infinity), out=[], on=[];
 var late=function(t){return Date.parse(t)>=since;};
 mains.forEach(function(x){if(x.s.status==='completed')on.push({on:'quest',id:x.r.id});});
 rcptOf(p.id,false).forEach(function(c){if(!c.halted&&late(c.t))on.push({on:'release',id:c.id});});
 (p.rituals||[]).forEach(function(x){if(x&&x.done!==false&&late(typeof x.done==='string'?x.done:x.t))on.push({on:'ritual',id:x.t});});
 chalRows(p).forEach(function(r){on.push({on:'challenge',id:r.id});});
 on.forEach(function(c){questAppears(p,c).forEach(function(d){
  if(!out.some(function(x){return x.def.id===d.id;}))out.push({def:d, after:c});});});
 return out;}

/* ---------------- one press, one record ----------------
   A press on a screen is more than one act, and a save between two of them
   could leave the first on the record without the second. These join the acts
   into one practice object, so questKeep writes both or neither. */
function questWith(p,P){return Object.assign({},p,{practice:P});}
/* the person's yes to a quest: offered, by whoever put it to them, and taken */
function questTake(p,q,level,o){
 o=o||{};
 var f=questOffer(p,q,{by:o.from||'person', now:o.now, after:o.after, th:o.th}); if(!f.ok)return f;
 return questAccept(questWith(p,f.practice),f.run,{by:o.by, now:o.now, level:level, start:o.start, w0:o.w0});}
function questTurnDown(p,q,o){
 o=o||{};
 var f=questOffer(p,q,{by:o.from||'person', now:o.now, after:o.after, th:o.th}); if(!f.ok)return f;
 return questDecline(questWith(p,f.practice),f.run,{by:o.by, now:o.now, gone:o.gone});}
/* A PRACTICE THE PERSON SAYS THEY DID. It is written as the person's own
   evidence and then named by the quest, the way any other record is. A
   release is not said, it is run, and its receipt is what counts. */
function questPressId(day,step){return ('qe:'+day+':'+step).slice(0,64);}
function questPress(p,id,stepId,o){
 o=o||{};
 if(o.by!=='person')return qsNo('only person may say a practice is done');
 var run=questRun(p,id), t=run?questRead(p,run,o):null, x=t&&t.practices.filter(function(s){return s.id===stepId;})[0];
 if(!x)return qsNo('that practice is not in this quest today');
 if(x.type==='release')return qsNo('a release counts by its own receipt');
 if(x.done)return questSame(p,run);
 var at=qsIso(o.now), ev=questPressId(pracDay(at),x.id);
 var r=practiceDo(qsP(p),'evidence_record',{id:ev, source:'user', type:'behavioral', dimension:'effect', timestamp:at,
  goal_id:questGoalId(id), protocol_id:questPlanId(id), notes:x.say},at);
 return r.ok?questDid(questWith(p,r.P),id,{kind:'evidence',id:ev},o):qsNo(r.errs);}
/* a change CQ proposed and the person's yes to it, one record: the proposal
   carries CQ as its author and the answer carries the person */
function questAgree(p,id,change,o){
 o=o||{};
 var a=questAdapt(p,id,change,{by:'cq', now:o.now}); if(!a.ok)return a;
 return questAnswer(questWith(p,a.practice),id,true,{by:o.by, now:o.now});}

/* ---------------- the readers ---------------- */
/* what the notes CQ is given may say of a quest: its name and the day, and
   nothing about its size, which is the person's and never CQ's to raise */
function questBrief(p){
 var t=p?questToday(p):null; return t?{title:t.title, n:t.n, m:t.m}:null;}
/* TODAY, for the quest under way: o.kind side reads the one beside it. n is
   the day they are on, one past the days kept and never past m, so a missed
   or a paused day costs nothing. */
function questToday(p,o){
 o=o||{};
 var run=questActive(p,o.kind)[0]; return run?questRead(p,run,o):null;}
/* ONE RUN AS A SCREEN SHOWS IT, whatever state it is in: today's reader above
   asks it for the one under way, and the Avatar page for a paused or a
   finished one too, so neither works out a day or a level for itself. done
   says which of the plan's practices were kept today: a release by its
   receipt, any other by the record its own press wrote (questPress). */
function questRead(p,run,o){
 o=o||{};
 var d=questRunDef(run); if(!d||!questShows(d))return null;
 var s=questState(run), L=questLevelOf(d,s.level), days=questDays(p,run,o.now), today=pracDay(o.now||Date.now());
 var kept=days.indexOf(today)>=0, ix=prIndex(p.practice), e=ix.protocols[questPlanId(run.id)];
 var steps=function(v){return v?threadQuestDone(p,run,s,v.steps.step_ids.map(function(i){var x=ix.protocol_steps[i];
  return {id:x.id, type:x.type, k:questStepKind(x.type), say:x.instruction, practice:x.practice||null,
   done:s.refs.some(function(r){return (x.type==='release'?r.kind==='release':r.id===questPressId(today,x.id))&&questRef(p,r,r.on).day===today;})};})):[];};
 return {run:run.id, id:d.id, v:d.v, kind:d.kind, placeholder:d.placeholder===true, title:d.title, intention:d.intention,
  duration:d.days, level:s.level, time:L?L.time:null, how:L?L.how:null, status:s.status,
  arch:questKeepOf(d.arch,s).map(function(a){return {id:a, nm:questArchNm(a)};}), pats:questKeepOf(d.pats,s).map(questPat),
  n:Math.min(d.days,days.length+(kept?0:1)), m:d.days, kept:days.length, need:d.evidence.days, today:kept,
  practices:steps(e&&e.accepted), waiting:s.proposal?{ver:s.proposal.ver, by:s.proposal.by, practices:steps(e&&e.latest)}:null,
  embodiment:s.embodiment};}
/* WHY THIS QUEST, off the person's own record: q a run or a quest. Each row
   ties one archetype or pattern to what holds it up. Nothing on the record
   means an empty list, and a surface with an empty list gives no reason. */
function questWhy(p,q,reading){
 var run=questRun(p,q), d=run?questRunDef(run):questDef(q); if(!d||!questShows(d))return [];
 var s=questState(run), out=[], two=primaryTwo(p).two, g=questGraph(p,reading);
 questKeepOf(d.arch,s).forEach(function(a){
  two.forEach(function(t){if(t.id===a)out.push({kind:'archetype', id:a, nm:t.nm, from:'answers', value:t.value, of:t.of, addr:[], stories:[]});});
  archetypeHeldBy(p,a,reading,g).held.forEach(function(h){
   if(h.type==='saboteur'&&h.via.indexOf('primary_saboteur')>=0)
    out.push(Object.assign({kind:'archetype', id:a, nm:questArchNm(a), from:'stack', holds:h.nm},questUnder(g,'saboteur:'+h.nm)));});});
 questKeepOf(d.pats,s).forEach(function(c){
  var x=questPat(c), u; if(!x||!g)return;
  var keys=x.kind==='address'?['pattern:'+c]:x.kind==='emotion'?['pattern:fetter:'+x.nm]
   :g.nodes.filter(function(n){return QUEST_RUNGS.indexOf(n.type)>=0&&n.id===x.nm;}).map(function(n){return traceKey(n.type,n.id);});
  keys.forEach(function(k){u=questUnder(g,k);
   if(u.stories.length||u.addr.length&&x.kind!=='address')out.push(Object.assign({kind:'pattern', id:c, nm:x.nm, from:u.stories.length?'story':'stack'},u));});});
 return out;}
var QUEST_RUNGS=['saboteur','complex','hyper_complex','super_complex'];
function questGraph(p,reading){
 try{return traceFromRecord(p,p&&p.practice?practiceTraceIntents(p.practice):[],reading);}catch(e){return null;}}
function questUnder(g,key){
 var k=g?traceDescendants(g,key):[];
 return {addr:k.filter(function(x){return /^pattern:[0-9]+$/.test(x);}).map(function(x){return +x.slice(8);}).sort(function(a,b){return a-b;}),
  stories:k.filter(function(x){return x.indexOf('story:')===0;}).map(function(x){return x.slice(6);})};}

/* THE MARKS A FINISHED QUEST LEAVES, 25 December (A-P2). The handshake's
   achievements for archetypes were on no page: a person could finish a main
   quest and nothing anywhere said so under the archetype it was for.

   READ OFF THE RUNS AND WRITTEN NOWHERE. A new receipt key would make a build
   from before it refuse the whole record (achKind). A run's steps only grow
   and completed is its last status, so the mark cannot be lost without one.

   A main quest only: what a side quest gives is not decided. lived is their
   own yes and a later not yet takes it back, never the mark. An archetype
   they took off the quest ("that is not me") carries nothing from it. Only
   what was earned is answered: no empty slot and no figure against twelve. */
function questArchWon(p){
 var by={};
 questRuns(p).forEach(function(run){
  var d=questRunDef(run), s=questState(run); if(!d||!questShows(d)||d.kind!=='main'||s.status!=='completed'||threadQuestIs(d))return;
  var q={run:run.id, title:d.title, at:s.endedAt, kept:questDays(p,run).length, lived:s.embodiment==='confirmed'};
  questKeepOf(d.arch,s).forEach(function(a){(by[a]=by[a]||[]).push(q);});});
 return CODE_ARCH.filter(function(r){return by[r[0]];}).map(function(r){
  return {a:r[0], nm:r[1], lived:by[r[0]].some(function(q){return q.lived;}), quests:by[r[0]]};});}

/* ---------------- the twelve, and one person ---------------- */
/* THE PRIMARY TWO, off the answers and nothing else. The quiz's twelve
   strengths (archSeed.vals) when there are any, or else the person's own one
   to five ratings (avatar.arch); the two scales are never mixed, and a rating
   is an answer and never a quest's level. A name is given only when it stands
   clear of the next one down, so a tie names nobody at that place or below it
   and a blank names nobody at all. All twelve stay present; this says which
   two to sharpen, not which two a person is.
   A PERSON WHO SAID THEY DO NOT FIT IS NAMED NOBODY (archSay, archseed.js).
   asked is the one caller that puts the question, and reads them anyway. */
function primaryTwo(p,asked){
 var seed=p&&p.archSeed&&Array.isArray(p.archSeed.vals)?p.archSeed.vals:null, own=(p&&p.avatar&&p.avatar.arch)||{};
 var rows=ARCH.map(function(a,i){return {id:questArch(a.nm), nm:a.nm, value:seed?seed[i]:own[a.nm]};})
  .filter(function(x){return typeof x.value==='number'&&x.value>0;}).sort(function(a,b){return b.value-a.value;});
 var from=!rows.length?null:seed?'quiz':'ratings', two=[], tied=[];
 if(from==='quiz'&&!asked&&archRefused(p))return {from:from, two:two, tied:tied};
 for(var i=0;i<2&&i<rows.length;i++){
  var next=rows[i+1]; if(next&&next.value===rows[i].value){
   tied=rows.filter(function(x){return x.value===rows[i].value;}).map(function(x){return x.id;}); break;}
  two.push({id:rows[i].id, nm:rows[i].nm, from:from, value:rows[i].value, of:seed?1:5, next:next?next.value:0});}
 return {from:from, two:two, tied:tied};}
/* WHAT IN THIS PERSON'S STACK BEARS ON AN ARCHETYPE, bottom up: fetter,
   saboteur, complex, hyper-complex, super complex, as the reading made them.
   Two links the tables already carry, and via says which: the archetype's own
   primary saboteur (ARCH18), when it is running, with what it stands on and
   what is built on it; and the seat, the mask worn over the point the
   archetype sits at, when this reading climbed that far. No link is an empty
   list. reading is this record's own, handed in, as loopRead takes it. */
function archetypeHeldBy(p,a,reading,graph){
 var c=questArch(a), nm=questArchNm(c), out={id:c, nm:nm, held:[]}; if(!c)return out;
 var g=graph===undefined?questGraph(p,reading):graph; if(!g)return out;
 var by={}, order=['fetter'].concat(QUEST_RUNGS), has={};
 g.nodes.forEach(function(n){has[traceKey(n.type,n.id)]=n;});
 var put=function(type,id,via,addr){
  var k=type+':'+id, x=by[k]||(by[k]={type:type, nm:id, via:[], addr:[]});
  if(x.via.indexOf(via)<0)x.via.push(via);
  if(addr&&x.addr.indexOf(addr)<0)x.addr.push(addr);};
 var take=function(k,via){
  var m=/^pattern:([0-9]+)$/.exec(k), n=has[k];
  if(m){if(BY[+m[1]]&&BY[+m[1]].cf)put('fetter',BY[+m[1]].cf,via,+m[1]);}
  else if(n&&QUEST_RUNGS.indexOf(n.type)>=0)put(n.type,n.id,via);};
 var d=archDomainOf(nm), row=ARCH18.filter(function(x){return x[0]===((d&&d.upstream)||nm);})[0];
 var sab=row?traceKey('saboteur',row[1]):null;
 if(sab&&has[sab]){
  take(sab,'primary_saboteur');
  traceDescendants(g,sab).forEach(function(k){take(k,'primary_saboteur');});
  g.nodes.forEach(function(n){var k=traceKey(n.type,n.id);
   if(QUEST_RUNGS.indexOf(n.type)>0&&traceDescendants(g,k).indexOf(sab)>=0)take(k,'primary_saboteur');});}
 var seat=traceKey('archetype',nm);
 if(has[seat])traceDescendants(g,seat).forEach(function(k){take(k,'seat');});
 out.held=Object.keys(by).map(function(k){return by[k];})
  .sort(function(x,y){return order.indexOf(x.type)-order.indexOf(y.type)||(x.nm<y.nm?-1:1);});
 return out;}
if(typeof module!=='undefined'&&module.exports){Object.assign(module.exports,{
 QUEST_DEFS:QUEST_DEFS, ARCH_KITS:ARCH_KITS, QUEST_BY:QUEST_BY,
 questSamples:function(on){var was=QUEST_PLACEHOLDER_ON; if(on!==undefined)QUEST_PLACEHOLDER_ON=on; return was;},
 questDefWhy:questDefWhy, questDef:questDef, questList:questList, questShows:questShows, questArch:questArch, archKit:archKit,
 questRuns:questRuns, questRun:questRun, questState:questState, questActive:questActive, questEvidence:questEvidence, questDays:questDays,
 questOffer:questOffer, questAccept:questAccept, questStart:questStart, questDecline:questDecline, questSetLevel:questSetLevel,
 questPause:questPause, questResume:questResume, questAdapt:questAdapt, questAnswer:questAnswer, questDid:questDid,
 questComplete:questComplete, questCancel:questCancel, questCorrect:questCorrect, questReportLived:questReportLived,
 confirmEmbodiment:confirmEmbodiment, questKeep:questKeep, questAppears:questAppears, questDue:questDue, questRunDef:questRunDef, questRead:questRead, questToday:questToday,
 questTake:questTake, questTurnDown:questTurnDown, questPress:questPress, questAgree:questAgree, questBrief:questBrief, questWhy:questWhy,
 primaryTwo:primaryTwo, archetypeHeldBy:archetypeHeldBy, questArchWon:questArchWon});}
