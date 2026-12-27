/* ============================================================
   THE QUEST MADE FROM JOINED THREADS, 27 December. His words: "when enough
   threads get pulled on and enough of a structure is seen, then CQ generates
   that into a quest... all these patterns, and then we're going to set up all
   these reframes for them. And then here's a few rituals."

   IT IS AN ORDINARY QUEST. A generated definition on its own run, made and
   read by engine/quest.js: no second store and no second progress count. A
   release step is done when the thread ledger says that piece is released; a
   reframe, a practice or the challenge is done when the record holds the
   person's own evidence of it (questPress). The percent is those two, counted.

   THE INPUT is plain, so the ledger can change under it:
     {name, title, threads:[{id, p, pieces:[{id, phrase, level, u,
       state:'open|seen|released', opposite}]}]}
   threadQuestInput is the one adapter from the ledger's own shape (thrGroup).

   WHICH THREADS IT CAME FROM is written on the run's offered step (th), a key
   the boundary carries through untouched, so an older build loads the record
   and a second quest is never made from the same threads.

   Nothing here names a feeling, a reframe or a practice of its own: the
   feeling is what sniffStory hears, the reframe is his install line for that
   pattern (QR_EMBODY), the practices are PRACTICE rows and the
   challenge is an archetype kit's. No browser.
   ============================================================ */
var TQ_ID='QT.', TQ_STEPS=12, TQ_RITUALS=3, TQ_DONE=4, TQ_ROOT_L=4, TQ_OPP_L=5;
/* the one challenge for a person with no archetype read yet: an existing kit's */
var TQ_KIT='AR09';

function threadQuestIs(d){return !!d&&String(d.id).indexOf(TQ_ID)===0;}
function threadQuestTh(run){
 var s=run&&run.steps&&run.steps.filter(function(x){return x.act==='offered';})[0];
 return s&&s.th&&Array.isArray(s.th.rows)?s.th:null;}

/* THE LEDGER'S SHAPE TO THIS FILE'S, and nowhere else. group is thrGroup's
   answer: {threads:[{id, p, pieces:[{id,p,l,u,s,o}]}]}. */
function threadQuestInput(name,title,group){
 return {name:name||'', title:title||'', threads:((group&&group.threads)||[]).map(function(t){
  return {id:t.id, p:t.p, pieces:(t.pieces||[]).map(function(x){
   return {id:x.id, phrase:x.p, level:x.l, u:x.u, state:x.s, opposite:x.o||''};})};})};}

function tqText(x,n){return typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,n):'';}
function tqCap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function tqFeel(text){
 var a=(sniffStory(String(text)).axes||[]).filter(function(x){return x&&x.shadow>0&&affThat(x.axis);})
  .sort(function(x,y){return y.shadow-x.shadow;})[0];
 return a?a.axis:'';}
/* THE APP'S OWN COHERENT OPPOSITE: his install line for the pattern, walked so
   two pieces of one pattern do not read the same. A table's line and not one
   SeaQ composed, so the card marks it a suggestion and not as SeaQ's. No
   feeling heard, or no install line for the pattern, is no suggestion. */
function tqReframe(cf,n){
 if(!cf)return '';
 var set=qrSetById(QR_AXIS_SET[cf]), k=set?set.opposite.toLowerCase():'';
 var lines=(QR_EMBODY[k]||[]).filter(function(x,i){return (QR_EMBODY_SAY[k]||[])[i];});
 return lines.length?'I am '+lines[n%lines.length]:'';}

/* every piece, with the distance to its thread's root (the deepest, newest):
   the root first, then what it was pulled from, then the rest by depth */
function tqPieces(input){
 var out=[];
 ((input&&input.threads)||[]).forEach(function(t,ti){
  var all=(t.pieces||[]).filter(function(x){return x&&tqText(x.phrase,48)&&x.level>=1;});
  /* A LEVEL 5 PIECE IS AN OPPOSITE, kept in the old piece's place (the
     ledger's rule, engine/threads.js): never released, never the root, and
     the person's own words for the piece it was pulled from */
  var L=all.filter(function(x){return x.level<TQ_OPP_L;}), opp={};
  all.forEach(function(x){if(x.level>=TQ_OPP_L&&x.u)opp[x.u]=x.phrase;});
  if(!t.id||!L.length)return;
  var root=L.slice().sort(function(a,b){return b.level-a.level||b.id-a.id;})[0], up={}, x=root, d=0;
  while(x&&up[x.id]===undefined){up[x.id]=d++; var u=x.u; x=u?L.filter(function(y){return y.id===u;})[0]:null;}
  L.forEach(function(p){out.push({tid:t.id, ti:ti, thread:tqText(t.p,48), i:p.id, phrase:tqText(p.phrase,48),
   level:p.level, own:tqText(p.opposite||opp[p.id],48), released:p.state==='released', near:up[p.id]!==undefined?up[p.id]:10-p.level});});});
 return out.sort(function(a,b){return a.near-b.near||b.level-a.level||a.ti-b.ti||a.i-b.i;});}

/* PRACTICES MATCHED TO THE PATTERN: the track its band calls for first
   (TRACK4BAND), then the lightest. */
function tqRituals(cf){
 var t=cf?TRACK4BAND[affThat(cf).b]:'';
 return PRACTICE.filter(function(x){return x.tier<=2&&!x.tc&&!x.own&&x.k!=='sig';})
  .sort(function(a,b){return (a.track===t?0:1)-(b.track===t?0:1)||a.tier-b.tier||a.min-b.min;}).slice(0,TQ_RITUALS)
  .map(function(x){return {k:'practice', say:x.nm+', '+x.min+' minutes', practice:x.k};});}
function tqChallenge(p){
 var two=primaryTwo(p).two[0], kit=(two&&archKit(two.nm))||archKit(TQ_KIT);
 return {k:'challenge', say:kit.challenge};}
/* a running main or side quest keeps its place. Paused is still theirs. */
function tqBusy(p,kind){
 return questRuns(p).some(function(r){var d=questRunDef(r), st=questState(r).status;
  return !!d&&d.kind===kind&&(st==='active'||st==='paused');});}

/* THE QUEST ONE INPUT MAKES, worked out and nothing written */
function threadQuestPlan(p,input){
 var title=tqText(input&&input.title,120), name=tqText(input&&input.name,48);
 var all=tqPieces(input), seen={}, once=all.filter(function(x){var k=x.phrase.toLowerCase(); if(seen[k])return false; return (seen[k]=true);});
 var open=once.filter(function(x){return !x.released;}), done=once.filter(function(x){return x.released;}).slice(0,TQ_DONE);
 if(!name||!open.length)return {ok:false, why:name?'nothing':'noname'};
 var bad=[title,name].concat(once.map(function(x){return x.phrase+' '+x.own;})).some(function(t){return srcSafe(t);});
 if(bad)return {ok:false, why:'safety'};
 var every=name+'. '+once.map(function(x){return x.thread+'. '+x.phrase;}).join('. ');
 var count={}, cfOf={}, whole=tqFeel(every);
 open.forEach(function(x){var t=input.threads[x.ti];
  cfOf[x.tid+':'+x.i]=tqFeel(x.phrase)||tqFeel(t.pieces.map(function(y){return y.phrase;}).join('. ')+'. '+x.thread)||whole;
  var c=cfOf[x.tid+':'+x.i]; if(c)count[c]=(count[c]||0)+1;});
 var top=Object.keys(count).sort(function(a,b){return count[b]-count[a];})[0]||whole;
 var tail=tqRituals(top).concat([tqChallenge(p)]), room=TQ_STEPS-tail.length, steps=[], rows=[], left=0, n=0;
 open.forEach(function(x){
  var cf=cfOf[x.tid+':'+x.i], rf=x.own?tqCap(x.own):tqReframe(cf,n), cost=rf?2:1;
  if(steps.length+cost>room){left++; return;}
  var row=[x.tid, x.i, x.phrase, rf, x.own?1:0, steps.length, rf?steps.length+1:-1, 0];
  steps.push({k:'release', say:x.phrase}); if(rf){steps.push({k:'reframe', say:rf}); if(!x.own)n++;}
  rows.push(row);});
 done.forEach(function(x){rows.push([x.tid, x.i, x.phrase, x.own?tqCap(x.own):'', x.own?1:0, -1, -1, 1]);});
 var ids=[]; once.forEach(function(x){if(ids.indexOf(x.tid)<0)ids.push(x.tid);}); ids.sort();
 var kind=!tqBusy(p,'main')?'main':'side', start=!tqBusy(p,kind);
 var two=primaryTwo(p).two[0];
 var def={id:TQ_ID+avatarHash(ids.join(' ')), v:1, kind:kind, from:'generated', title:tqCap(title||name),
  intention:tqCap(name),
  /* the boundary asks for an archetype. It is never shown on this card and a
     finished one leaves no archetype mark (questArchWon) */
  arch:[(two&&questArch(two.nm))||questArch(ARCH[0].nm)], pats:[], days:21,
  levels:[{n:1, time:Math.max(5,Math.min(60,5*tail.length)), how:'A little at a time', practices:steps.concat(tail)}],
  evidence:{days:1}, after:kind==='side'?{on:'release'}:null};
 return {ok:true, def:def, th:{ids:ids, name:tqCap(name), left:left, rows:rows}, kind:kind, start:start, left:left};}

/* any quest already made from one of these threads, a turned down one too */
function threadQuestHas(p,ids){
 return questRuns(p).filter(function(r){var th=threadQuestTh(r);
  return !!th&&th.ids.some(function(i){return ids.indexOf(i)>=0;});})[0]||null;}

/* MAY IT BE OFFERED. His pick for "enough": two or more threads the person
   agreed belong together (the group), one followed to its root. Once, never
   twice from the same threads, and it spends no more than the day's one offer. */
function threadQuestMay(p,input,now){
 if(!p||showOnly(p))return {ok:false, why:'example'};
 var all=tqPieces(input), ids=[];
 all.forEach(function(x){if(ids.indexOf(x.tid)<0)ids.push(x.tid);});
 if(ids.length<2||!all.some(function(x){return x.level>=TQ_ROOT_L;}))return {ok:false, why:'notyet'};
 if(threadQuestHas(p,ids))return {ok:false, why:'made'};
 if(thrDaySpent(p.id,now||Date.now()))return {ok:false, why:'today'};
 var plan=threadQuestPlan(p,input);
 return plan.ok?{ok:true, title:plan.def.title, kind:plan.kind, waits:!plan.start, left:plan.left}:{ok:false, why:plan.why};}

/* THE YES, and the only writer that makes one. Both places full is Later:
   taken on and saved, not started, and nothing running is touched. */
function threadQuestYes(p,input,o){
 o=o||{};
 if(!p||showOnly(p))return {ok:false, saved:false, err:'example'};
 var plan=threadQuestPlan(p,input); if(!plan.ok)return {ok:false, saved:false, err:plan.why};
 var had=threadQuestHas(p,plan.th.ids);
 if(had){var st=questState(had).status;
  return st==='declined'||st==='cancelled'?{ok:false, saved:false, err:'turned down'}
   :{ok:true, saved:false, same:true, run:had.id, waits:st==='accepted'};}
 var y=questTake(p,plan.def,1,{from:'cq', by:'person', now:o.now, start:plan.start, th:plan.th,
  after:plan.kind==='side'?{on:'release', id:'thread:'+plan.def.id}:undefined});
 var k=questKeep(p,y);
 return k.ok?{ok:true, saved:true, run:k.run, waits:!plan.start, kind:plan.kind}:{ok:false, saved:false, err:k.err};}
/* A NO, kept the way every other quest's is, so it is not asked again. Always
   the side kind: a turned down main run would stop the first main offer. */
function threadQuestNo(p,input,o){
 o=o||{};
 var plan=threadQuestPlan(p,input); if(!plan.ok)return {ok:false, saved:false, err:plan.why};
 if(threadQuestHas(p,plan.th.ids))return {ok:true, saved:false, same:true};
 var d=Object.assign({},plan.def,{kind:'side', after:{on:'release'}});
 return questKeep(p,questTurnDown(p,d,{from:'cq', by:'person', now:o.now, th:plan.th}));}

/* ---------------- where it stands ---------------- */
/* released, as the ledger holds it now. A thread they removed answers no. */
function tqReleased(rows,tid,i){
 var r=rows.filter(function(x){return x.id===tid;})[0];
 return !!r&&(r.pc||[]).some(function(x){return x.i===i&&x.s==='released';});}
/* what they have said they did, ever, off their own evidence */
function tqSaid(p,s){
 var E=(p.practice&&p.practice.evidence)||[], out={};
 s.refs.forEach(function(r){if(r.kind!=='evidence')return;
  /* by the step AND its words: two pieces may carry one line, and a tick on
     old words is not one on the words that replaced them */
  var e=E.filter(function(x){return x.id===r.id;})[0]; if(e)out[String(e.id).replace(/^qe:[^:]+:/,'')+' '+e.notes]=1;});
 return out;}
/* THE DONE OF EACH PRACTICE, for questRead: a quest's own day-by-day rule
   would tick every release row on any one release */
function threadQuestDone(p,run,s,list){
 var th=threadQuestTh(run); if(!th)return list;
 var said=tqSaid(p,s), rows=thrRows(p.id);
 return list.map(function(x,n){
  var done=x.type==='release'
   ?th.rows.some(function(r){return r[5]===n&&tqReleased(rows,r[0],r[1]);}):!!said[x.id+' '+x.say];
  return Object.assign({},x,{done:done});});}
/* THE CARD. The steps are read off the run, so a reframe they rewrote is the
   one shown; percent is what is done of what is listed. */
function threadQuestCard(p,run){
 var th=threadQuestTh(run), t=th&&questRead(p,run); if(!t)return null;
 var L=t.practices, rows=thrRows(p.id), done=0, total=0;
 var list=th.rows.map(function(r){
  var rel=r[5]>=0?L[r[5]]:null, ref=r[6]>=0?L[r[6]]:null;
  var released=!!r[7]||(!!rel&&rel.done)||tqReleased(rows,r[0],r[1]);
  total++; if(released)done++;
  if(ref){total++; if(ref.done)done++;}
  return {tid:r[0], i:r[1], phrase:r[2], released:released, reframe:ref?ref.say:r[3],
   own:!!r[4]||(!!ref&&ref.say!==r[3]), at:r[6], stepId:ref?ref.id:'', refDone:!!ref&&ref.done};});
 var rest=L.filter(function(x){return x.type!=='release'&&x.type!=='reframe';});
 rest.forEach(function(x){total++; if(x.done)done++;});
 return {run:run.id, kind:t.kind, status:t.status, title:t.title, name:th.name, left:th.left, rows:list,
  rituals:rest.map(function(x){return {id:x.id, k:x.k, say:x.say, done:x.done};}),
  done:done, total:total, pct:total?Math.floor(100*done/total):0};}

/* THEIR OWN WORDS IN PLACE OF A SUGGESTION: a new version of the plan, asked
   and answered by the person in one save */
function threadQuestReword(p,id,at,text,o){
 var t=questRead(p,questRun(p,id)), say=tqText(text,48);
 if(!t||!say||srcSafe(say)||!t.practices[at]||t.practices[at].type!=='reframe')return {ok:false, errs:['that reframe can not be changed to this']};
 var list=t.practices.map(function(x,n){var s={k:x.k, say:n===at?tqCap(say):x.say}; if(x.practice)s.practice=x.practice; return s;});
 var a=questAdapt(p,id,{practices:list},{by:'person', now:o&&o.now}); if(!a.ok)return a;
 return questAnswer(questWith(p,a.practice),id,true,{by:'person', now:o&&o.now});}

/* A FINISHED RELEASE OF A PIECE'S OWN WORDS TRIMS THAT PIECE (thrTrim), and no
   other. The words are what was run; the ledger is the one place released is
   kept. Answers how many it trimmed and whether a write failed. */
function threadQuestReleased(p,text){
 var out={n:0, failed:false}, t=tqText(text,1200).toLowerCase();
 if(!t||!p||showOnly(p)||typeof thrTrim!=='function')return out;
 questRuns(p).forEach(function(run){
  var th=threadQuestTh(run), st=questState(run).status; if(!th||st==='declined'||st==='cancelled')return;
  th.rows.forEach(function(r){
   if(r[2].toLowerCase()!==t||tqReleased(thrRows(p.id),r[0],r[1]))return;
   var w=thrTrim(p.id,{id:r[0]},r[1],true);
   if(w.ok)out.n++; else if(w.err!=='NoThread'&&w.err!=='NoPiece')out.failed=true;});});
 return out;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{threadQuestIs:threadQuestIs, threadQuestTh:threadQuestTh,
 threadQuestInput:threadQuestInput, threadQuestPlan:threadQuestPlan, threadQuestMay:threadQuestMay, threadQuestYes:threadQuestYes,
 threadQuestNo:threadQuestNo, threadQuestCard:threadQuestCard, threadQuestReword:threadQuestReword, threadQuestReleased:threadQuestReleased,
 threadQuestHas:threadQuestHas, TQ_STEPS:TQ_STEPS});
