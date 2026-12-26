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
 var c0=Object.assign({},S.charge), r0=Object.assign({},S.replace), rec=LAW_REC;
 var reset=function(){exdepthPut(S.charge,c0); exdepthPut(S.replace,r0);};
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
 return w?+w.slice(2):null;}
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
 if(word.said>=3&&word.did*2<word.said)return {ok:true, rule:4, said:word.said, did:word.did};
 var two=primaryTwo(p).two;
 for(var i=0;i<two.length;i++){
  var names=[].concat.apply([],QP_UNDER[two[i].nm]||[]);
  var under=out(5,best(all.filter(function(x){return names.indexOf(x.nm)>=0;})));
  if(under){under.arch=two[i].nm; return under;}}
 return out(6,best(all))||{ok:false, why:'nothing'};}

/* WHAT CQ SAYS. It names the pick and why, and only what a release would do.
   It asks nothing yet, because nothing is there to take a yes (slice 3). */
var QP_COUNT=['','one','two','three','four','five','six'];
function questPickSay(x){
 if(!x||!x.ok)return !x||x.why==='unread'?'Nothing has been entered yet, so there is nothing to pick.'
  :x.why==='example'?'This is a worked example. There is nothing of yours to pick.'
  :'Nothing is formed enough to name yet.';
 if(x.rule===4)return 'Your own word. You set '+x.said+' rituals this week and kept '+x.did+'. Keep the next one.';
 var nm=x.nm, b=x.bite, out=[];
 out.push(x.rule===1||x.rule===2?'Your '+nm+'.'
  :x.rule===5?'The '+nm+'. It sits in the way of your '+x.arch+'.'
  :x.rule===6?'The '+nm+'. Closing it gives you the most back.'
  :'The '+nm+'.');
 if(x.pct!==null)out.push('You\'re '+x.pct+' percent done with it.');
 if(x.left===1)out.push('You\'re really close. One release finishes it.');
 else if(x.left<=QP_FAR)out.push('It takes '+QP_COUNT[x.left]+' small releases.');
 else out.push('It\'s a long one. Start with one release.');
 if(x.left>1&&x.pct!==null&&b&&b.pct!==null&&b.pct>x.pct)out.push('The next one is worth another '+(b.pct-x.pct)+' percent.');
 return out.join(' ');}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{QP_UNDER:QP_UNDER,questPickWeight:function(nm){var x=achPatWeight('sab',nm); return x&&x.w;},
 questPickOn:questPickOn,questPickPath:questPickPath,questPickRun:questPickRun,questPickPlaces:questPickPlaces,questPickSab:questPickSab,
 questPickRead:questPickRead,questPickPct:questPickPct,questPick:questPick,questPickSay:questPickSay});
