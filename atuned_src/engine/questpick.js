/* ============================================================
   WHAT SHOULD I WORK ON, 25 December (quest design, slice 2). One true pick,
   how far along it is, and what one release would move. Nothing here saves.

   EVERY NUMBER IS A REAL RELEASE, RUN ON A COPY. The first draft found the
   end of a pattern by lowering its feelings evenly, and the percent fell
   twice and the bites came out uneven. So the releases are the writers a
   release itself runs (relWrite, meterRun, releaseWork, compute), on a copy
   of the fields they write, and the shared reading is put back whatever
   happens (questPickOn).

   Saboteurs only. No percent is ever put on an archetype.
   ============================================================ */
/* TEAM'S DRAFT for the owner to correct: which saboteurs sit under each
   archetype, strongest source first (his words and the live table, then the
   older canon table, then the team's guess). */
var QP_UNDER={
 Warrior:[['Micromanager'],['Control Freak','Judge'],['Aggressor']],
 Sage:[['Hyper-Rational'],['Avoider'],['Overthinker','Skeptic']],
 Rebel:[['Negotiator','People-Pleaser','Judge'],['Stickler','Victim'],['Procrastinator','Cynic','Nihilist']],
 Caregiver:[['Pleaser'],['Martyr'],['Enabler']],
 Creator:[['Stickler'],['Perfectionist','Victim'],['Imposter']],
 Magician:[['Victim'],['Manipulator','Pleaser'],[]],
 Ruler:[['Hyper-Achiever'],['Micromanager'],['Control Freak']],
 Explorer:[['Avoider'],['Restless','Escapist'],[]],
 Lover:[['Hyper-Vigilant'],['Stickler','Victim'],['Loner']],
 Jester:[['Avoider'],['Pleaser'],['Deflector','Dramatizer']],
 Everyman:[['Pleaser','Worrywart'],['Avoider'],['Catastrophizer','Pessimist']],
 Innocent:[['Restless'],[],['Innocent','Dreamer']]};
/* further than this and nobody is told they can finish it */
var QP_FAR=6, QP_STEPS=16;
var QP_FET={fear:'Fear',anger:'Anger',shame:'Shame',disgust:'Disgust',apathy:'Apathy',
 shock:'Shock',sadness:'Sad',surprise:'Surprise',anticipation:'Anticipation',anxiety:'Anticipation'};

function questPickSab(r,nm){
 return ((r&&r.sabs)||[]).filter(function(s){return !s.over&&!s.unnamed&&s.nm===nm;})[0]||null;}
/* the places a level 1 release goes to: the ones carrying its heaviest
   feeling, or its next one when no place carries that */
function questPickPlaces(s){
 var row=SAB33_BY[KB_KEY(s.nm)], L=row?sabLevels(true):null;
 var feels=row?row[1].map(function(q){return q[0];}).sort(function(a,b){return (L[b]||0)-(L[a]||0);})
   .map(function(e){return QP_FET[e];})
  :s.parts.map(function(n){return n.cf;}).sort(function(a,b){return (S.charge[b]||0)-(S.charge[a]||0);});
 for(var i=0;i<feels.length;i++){
  var q=s.parts.filter(function(n){return n.cf&&n.cf===feels[i];});
  if(q.length)return q;}
 return [];}

/* a copy of everything a release writes, and nothing that is only read */
function questPickCopy(p){
 var f=Object.assign({},p);
 ['work','meter','plan','avatar','purpose'].forEach(function(k){
  if(p[k]!==undefined)f[k]=JSON.parse(JSON.stringify(p[k]));});
 return f;}
/* RUN fn ON A COPY AND PUT THE READING BACK, after an error too. The record
   passed in is never written. */
function questPickOn(p,fn){
 var c0=Object.assign({},S.charge), r0=Object.assign({},S.replace), a0=Object.assign({},S.addr), rec=LAW_REC;
 var reset=function(){exdepthPut(S.charge,c0); exdepthPut(S.replace,r0); exdepthPut(S.addr,a0);};
 /* a worked example refuses every writer, and this is a rehearsal and not a
    release (engine/showonly.js) */
 SHOW_REPLAY++;
 try{return fn(function(){reset(); LAW_REC=questPickCopy(p); return LAW_REC;});}
 finally{SHOW_REPLAY--; reset(); LAW_REC=rec; compute();}}
/* one level 1 release at these places, on the copy, and the reading after */
function questPickRun(f,places){
 var keys=meterPlan(f,places.map(function(n){return n.i;}),ONB_CHANS,RUN_MAX);
 var w0=places.map(function(n){return n.sq*10;});
 places.forEach(function(n,j){relWrite(places,n,w0[j]);});
 releaseWork(f,(meterRun(f,keys)||{fresh:[]}).fresh);
 return compute();}
/* the releases from here until the reading stops forming it, each with the
   weight and the expressed it leaves. closes false when it never does. */
function questPickPath(f,nm){
 var r=compute(), out={ex0:r.EX, steps:[], closes:false};
 for(var i=0;i<QP_STEPS;i++){
  var s=questPickSab(r,nm); if(!s){out.closes=true; break;}
  var places=questPickPlaces(s); if(!places.length)break;
  r=questPickRun(f,places);
  out.steps.push({w:achPatWeight('sab',nm).w, ex:r.EX,
   now:r.sabs.filter(function(x){return !x.over&&!x.unnamed;}).map(function(x){return x.nm;})});}
 return out;}
/* THE WEIGHT IT HAD WHEN IT WAS FOUND, off the Found receipt. A receipt from
   before the weight was kept has none, and then there is no percent. */
function questPickFound(p,nm){
 var key='found:'+achPatId('sab',nm);
 var m=((p&&p.achieve&&p.achieve.marks)||[]).filter(function(x){return x&&x.k===key;})[0];
 var w=m&&m.ev.filter(function(s){return s.indexOf('w:')===0;})[0];
 if(w)return +w.slice(2);
 /* or the weight it had on the day they said yes to it (w0, the yes step) */
 var run=questPickOpen(p,nm), y=run&&run.steps.filter(function(s){return s.act==='accepted';})[0];
 return y&&typeof y.w0==='number'?y.w0:null;}
/* whole percent from the found weight to the end weight, held under 100 while
   the pattern still forms. null above the found weight and at nothing done. */
function questPickPct(found,w,end){
 if(found===null||!(found>end))return null;
 var n=Math.min(99,Math.round(100*(found-w)/(found-end)));
 return n>0?n:null;}

/* THE BITE FITS WHAT IS LEFT. One place costs its four patterns, so it is cut
   to whole places the allowance covers, and with nothing left it goes back
   over ground already open, which is free. */
function questPickCut(p,places,now){
 var had={}; (((p.meter||{}).unique)||[]).forEach(function(k){had[String(k).split(':')[0]]=1;});
 var left=meterBudget(p,now).left, ids=[], cost=0, open=[];
 places.forEach(function(n){
  var fresh=meterPlan(p,[n.i],ONB_CHANS,RUN_MAX).length;
  if(had[n.i])open.push(n.i);
  if(cost+fresh<=left){ids.push(n.i); cost+=fresh;}});
 if(!ids.length&&open.length)ids=open;
 return {ids:ids, cost:cost};}

/* one pattern, read whole. path is its real releases; the bite is the first
   one cut to the allowance and worked out on a copy of its own. */
function questPickRead(p,nm,now){
 var r=compute(), s=questPickSab(r,nm); if(!s)return null;
 var w=achPatWeight('sab',nm).w, found=questPickFound(p,nm);
 var cut=questPickCut(p,questPickPlaces(s),now);
 return questPickOn(p,function(fresh){
  var path=questPickPath(fresh(),nm), last=path.steps[path.steps.length-1];
  var end=path.closes&&last?last.w:null, left=path.closes?path.steps.length:null;
  var out={nm:nm, w:w, found:found, end:end, left:left, pct:end===null?null:questPickPct(found,w,end),
   back:path.closes&&last?last.ex-path.ex0:0, newer:0, bite:null};
  if(last){var had=r.sabs.map(function(x){return x.nm;});
   out.newer=last.now.filter(function(x){return had.indexOf(x)<0;}).length;}
  if(cut.ids.length){
   var f=fresh(), before=compute();
   var places=questPickPlaces(questPickSab(before,nm)).filter(function(n){return cut.ids.indexOf(n.i)>=0;});
   if(places.length){
    var after=questPickRun(f,places), gone=!questPickSab(after,nm), w1=achPatWeight('sab',nm).w;
    out.bite={ids:cut.ids, cost:cut.cost, w:w1, closes:gone,
     pct:gone?100:end===null?null:questPickPct(found,w1,end)};}}
  return out;});}

/* the saboteurs the person could be offered: named, formed, their own */
function questPickNames(r){
 var seen={};
 return ((r&&r.sabs)||[]).filter(function(s){
  if(s.over||s.unnamed||seen[s.nm])return false; seen[s.nm]=1; return true;}).map(function(s){return s.nm;});}
/* THE PICK, first true row, ties to more expressed back and then fewer new
   saboteurs showing:
     1 started and one release finishes   2 started, highest percent
     3 not started, one release finishes  4 their own word, under half kept
     5 sits under one of their clear two  6 the heaviest, which is the one
       that gives the most back when it closes and not the biggest number
   started is the names a quest has been accepted on, resting the names a no
   is still resting. Returns {ok:false,why} where there is nothing true to say. */
function questPick(p,o){
 o=o||{};
 var now=o.now||Date.now();
 if(typeof showOnly==='function'&&showOnly(p))return {ok:false, why:'example'};
 var r=compute();
 if(!r||r.unread)return {ok:false, why:'unread'};
 var rest=o.resting||[], started=o.started||[];
 var all=questPickNames(r).filter(function(nm){return rest.indexOf(nm)<0;})
  .map(function(nm){return questPickRead(p,nm,now);}).filter(function(x){return x&&x.left!==null;});
 var best=function(L){return L.slice().sort(function(a,b){return b.back-a.back||a.newer-b.newer;})[0]||null;};
 var out=function(rule,x){return x?Object.assign({ok:true, rule:rule},x):null;};
 var mine=all.filter(function(x){return started.indexOf(x.nm)>=0;});
 var most=Math.max.apply(null,[-1].concat(mine.map(function(x){return x.pct||0;})));
 var hit=out(1,best(mine.filter(function(x){return x.left===1;})))
  ||out(2,best(mine.filter(function(x){return (x.pct||0)===most;})))
  ||out(3,best(all.filter(function(x){return x.left===1;})));
 if(hit)return hit;
 var word=intentionRead(p,now);
 if(!o.sabOnly&&word.said>=3&&word.did*2<word.said)return {ok:true, rule:4, said:word.said, did:word.did};
 var two=primaryTwo(p).two;
 for(var i=0;i<two.length;i++){
  var names=[].concat.apply([],QP_UNDER[two[i].nm]||[]);
  var under=out(5,best(all.filter(function(x){return names.indexOf(x.nm)>=0;})));
  if(under){under.arch=two[i].nm; return under;}}
 return out(6,best(all))||{ok:false, why:'nothing'};}

/* ---------------- the quest a yes makes ----------------
   A side quest: a small branch off the road, beside whatever main quest is on.
   It is a generated definition carried on its own run, so no table row and no
   new key, and a build from before this one loads it. */
var QP_ID='QG.';
function questPickIs(d){return !!d&&String(d.id).indexOf(QP_ID)===0;}
/* both names are read: a run taken before 26 December is stored as Close the */
function questPickNm(d){return String(d.title).replace(/^(?:Close|Slay) the /,'');}
function questPickDef(p,nm){
 var holds=function(a){return [].concat.apply([],QP_UNDER[a]||[]).indexOf(nm)>=0;};
 var arch=primaryTwo(p).two.map(function(x){return x.nm;}).filter(holds)[0]||Object.keys(QP_UNDER).filter(holds)[0]||ARCH[0].nm;
 var c=codeOf(nm,'saboteur');
 return {id:QP_ID+String(nm).replace(/[^A-Za-z0-9]+/g,'_').slice(0,37), v:1, kind:'side', from:'generated', title:'Slay the '+nm,
  intention:'Release where it sits, a little at a time, until it stops forming.',
  arch:[questArch(arch)], pats:c&&c.ok?[c.code]:[], days:21,
  levels:[{n:1, time:5, how:'One small release', practices:[{k:'release', say:'Release where your '+nm+' sits.'}]}],
  evidence:{days:1}, after:{on:'release'}};}
function questPickRuns(p){
 return questRuns(p).map(function(r){return {r:r, d:questRunDef(r), s:questState(r)};})
  .filter(function(x){return questPickIs(x.d);});}
var QP_LIVE=['accepted','active','paused'];
function questPickOpen(p,nm){
 var x=questPickRuns(p).filter(function(x){return QP_LIVE.indexOf(x.s.status)>=0&&questPickNm(x.d)===nm;})[0];
 return x?x.r:null;}
/* what is under way, and what a no is still resting: a week, and a month after
   a second no, both read off the dated no already on the record */
function questPickMine(p,now){
 var t=now||Date.now(), started=[], no={}, resting=[], gone=[];
 questPickRuns(p).forEach(function(x){
  var nm=questPickNm(x.d);
  if(x.r.steps.some(function(s){return s.gone===true;}))gone.push(nm);
  if(QP_LIVE.indexOf(x.s.status)>=0)started.push(nm);
  if(x.s.status==='declined'){var n=no[nm]||(no[nm]={n:0, at:0}); n.n++; n.at=Math.max(n.at,Date.parse(x.s.endedAt));}});
 Object.keys(no).forEach(function(nm){if(t-no[nm].at<(no[nm].n>1?30:7)*DAY_MS)resting.push(nm);});
 /* DELETE IS FOR GOOD, 26 December: a week's rest is a no, and a delete is
    not that. It is marked on its own step (questTurnDown, questCancel) */
 return {started:started, resting:resting.concat(gone), gone:gone};}
/* ONE SIDE QUEST AT A TIME, AND A DAY'S QUIET AFTER ONE IS PUT AWAY. One
   waiting, saved or under way holds the place; after a no or a delete the
   question rests a day, or the next one walks in behind the one just
   answered */
function questSideRests(p,now){
 var t=now||Date.now();
 return questRuns(p).some(function(r){
  var d=questRunDef(r); if(!d||d.kind!=='side')return false;
  var s=questState(r);
  if(['offered','accepted','active','paused'].indexOf(s.status)>=0)return true;
  var at=(s.status==='declined'||s.status==='cancelled')&&(questPickIs(d)||questLawIs(d))?s.endedAt:null;
  return !!at&&t-Date.parse(at)<DAY_MS;});}
/* a side quest waiting or under way, which is what lights the Compass pocket */
function questSideMine(p){
 return questRuns(p).some(function(r){var d=questRunDef(r);
  return !!d&&d.kind==='side'&&questShows(d)&&QP_LIVE.indexOf(questState(r).status)>=0;});}
/* THE YES, one record: offered by CQ and taken by the person. start false is
   later, and so is a yes while another side quest holds the one place. */
function questPickYes(p,nm,o){
 o=o||{};
 var d=questPickDef(p,nm), start=o.start!==false&&!questActive(p,'side').length;
 var r=questTake(p,d,1,{from:'cq', by:'person', now:o.now, start:start, w0:o.w0});
 if(r.ok)r.waits=!start;
 return r;}
/* THE RELEASE THAT COUNTS is one whose run line names this pattern: any other
   release is real and is not this quest's day */
function questPickReached(p,nm,sid){
 var id=relHitPat('sab',nm);
 return ((p&&p.relhit&&p.relhit.log)||[]).some(function(e){return e.kind==='execute'&&e.sid===sid
  &&(e.pats||[]).some(function(x){return x.id===id;});});}
/* CLOSED IS READ AND NEVER STORED: a release of the quest's own reached it,
   and the reading no longer forms it because it got lighter */
function questPickClosed(p,run){
 var d=questRunDef(run); if(!questPickIs(d)||!questState(run).refs.length)return false;
 var nm=questPickNm(d); if(questPickSab(compute(),nm))return false;
 var y=run.steps.filter(function(s){return s.act==='accepted';})[0], w=achPatWeight('sab',nm);
 return !(y&&typeof y.w0==='number'&&w&&w.w>=y.w0);}

/* ---------------- the side quest that is put to them ----------------
   The owner, 26 December, of a card that read "Finish three small things": it
   "needs to be specific", it needs to be "slay the negotiator, side quest".
   So a side quest offered to a person names their own saboteur or there is no
   offer at all: the written side quests (engine/data/quests.js) stay defined,
   so a run of one still loads, and are never put to anybody again.

   After a release run to its end, and only with no side quest under way or
   saved. A no rests the name (questPickMine), and no `after` is written with
   it: questOffer answers a second offer off one release with the first run,
   so a yes after the rest would have met the declined one and failed.

   THE PICK IS REAL RELEASES ON A COPY and the page asks on every paint, so it
   is kept until something it reads has moved. */
var QP_DUE={k:null, v:null};
function questSabStamp(p,now,rc){
 var sum=function(o){var n=0, k; for(k in o)n+=+o[k]||0; return n;};
 return [p.id, pracDay(now), rc, sum(S.charge), sum(S.replace), (((p.meter||{}).unique)||[]).length,
  questRuns(p).map(function(r){return r.id+':'+r.steps.length;}).join()].join('|');}
function questSabDue(p,now){
 now=now||Date.now();
 var rc=rcptOf(p.id,false).filter(function(c){return !c.halted;}).map(function(c){return c.id;}).pop();
 if(!rc||(typeof showOnly==='function'&&showOnly(p)))return null;
 if(questSideRests(p,now))return null;
 var key=questSabStamp(p,now,rc); if(QP_DUE.k===key)return QP_DUE.v;
 var m=questPickMine(p,now), x=questPick(p,{now:now, resting:m.resting.concat(m.started), sabOnly:true});
 var out=x.ok&&x.nm?{def:questPickDef(p,x.nm), pick:x, after:null}:null;
 /* compute() ran inside the pick, so the stamp is taken again off what it left */
 QP_DUE={k:questSabStamp(p,now,rc), v:out}; return out;}
/* the one quest waiting to be asked: the main one first, then a red light's,
   else their saboteur */
function questNow(p,now){
 var d=questDue(p)[0];
 /* a red light comes before a saboteur's (engine/redlight.js) */
 return d&&d.def.kind==='main'&&!questRested(p,d.def.id,now)?d:questLawDue(p,now)||questSabDue(p,now);}
/* one line, and only what the path says: how many releases until it stops
   forming. Far off, it is not called close. */
function questSabLine(x){
 var nm=x.nm;
 if(x.left===1)return 'You\u2019re one release from taking the '+nm+'\u2019s power away.';
 if(x.left<=QP_FAR){var n=QP_COUNT[x.left]; return 'You\u2019re close. '+n.charAt(0).toUpperCase()+n.slice(1)+' small releases take the '+nm+'\u2019s power away.';}
 return 'The '+nm+' is running right now. Start with one release.';}

/* WHAT CQ SAYS. It names the pick and why, and only what a release would do.
   Then one question, and nothing happens until it is answered. */
var QP_COUNT=['','one','two','three','four','five','six'];
function questPickSay(x){
 if(!x||!x.ok)return !x||x.why==='unread'?'You haven\'t told me anything yet. Tell me what happened and I\'ll look.'
  :x.why==='example'?'This is a worked example. There is nothing of yours to pick.'
  :'Nothing is close enough to chase yet. Tell me what happened today and I\'ll look again.';
 if(x.rule===4)return 'Your own word. You set '+x.said+' rituals this week and kept '+x.did+'. Keep the next one.';
 var nm=x.nm, b=x.bite, out=['I see something here.'];
 out.push(x.rule===5?'Your '+nm+' is in the way of your '+x.arch+'.'
  :x.rule===6?'Your '+nm+'. Closing it gives you the most back.'
  :'Your '+nm+'.');
 if(x.pct!==null)out.push('You\'re '+x.pct+' percent done with it.');
 if(x.left===1)out.push('You\'re really close. One release finishes it.');
 else if(x.left<=QP_FAR)out.push('It takes '+QP_COUNT[x.left]+' small releases.');
 else out.push('It\'s a long one. Start with one release.');
 if(x.left>1&&x.pct!==null&&b&&b.pct!==null&&b.pct>x.pct)out.push('The next one is worth another '+(b.pct-x.pct)+' percent.');
 out.push(b?'Do you want to do that, now or later?':'You have no patterns left this week. Save it for later?');
 return out.join(' ');}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{QP_UNDER:QP_UNDER,questPickWeight:function(nm){var x=achPatWeight('sab',nm); return x&&x.w;},
 questPickOn:questPickOn,questPickPath:questPickPath,questPickRun:questPickRun,questPickPlaces:questPickPlaces,questPickSab:questPickSab,
 questPickRead:questPickRead,questPickPct:questPickPct,
 questPickDef:questPickDef,questPickOpen:questPickOpen,questPickMine:questPickMine,questPickYes:questPickYes,questPickClosed:questPickClosed,
 questPickReached:questPickReached,questSabDue:questSabDue,questNow:questNow,questSabLine:questSabLine,questPickNm:questPickNm,questSideMine:questSideMine,questPick:questPick,questPickSay:questPickSay});
