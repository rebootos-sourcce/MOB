/* ============================================================
   THE SIGNAL TEST AND THE OBSERVER TEST, RUN. 24 December. The rows are
   engine/data/firsttests.js; this starts one, steps it, pauses it, picks it
   up again, finishes it and lets a person walk away from it.

   WHAT IS KEPT IS THE DATE IT WAS DONE, and nothing else. No answer, no
   feeling, no place, no timing, no number. FIRST-SESSION, the design this is
   built to, says so, and the reason is SIG18 in TASKS.md: a number invites a
   ladder. It earns no points and no achievement (SIG17: paying for a noticing
   teaches people to say they noticed).

   WHERE THE DATE IS KEPT, AND WHY NOT A NEW FIELD. As one piece of practice
   evidence, the way the first release's own answer is (releaseVerify,
   engine/journey.js, and valueFeltRecord, engine/valuefelt.js). A key the
   boundary does not name refuses the whole record, so a new field would have
   shut a person out of their record in any older build. An evidence row
   already takes a free metric, so every build loads this one, and an export
   and an import carry it with no line added to either. It names no pattern
   and no address, so it is no edge in the graph and moves no figure. Its
   value is null, on purpose: there is nothing to read off it but the date.

   WHERE A HALF DONE TEST WAITS. In the browser's own store under FT_KEY, by
   profile, beside the first run's other marks (source.tutorial.seen,
   ui/firstrun.js): the step and the beat, or that the person said skip. It is
   a bookmark on this device, never the record, and does not travel.

   EVERY RUN IS A VALUE. ftTick answers the next run and never touches the one
   it was handed, and it is told how much time passed, so it reads no clock
   and a gate can walk ninety seconds in none. No browser.
   ============================================================ */
var FT_KEY=PKEY+'.firsttests';
/* the one switch, read when it exists (engine/data/quests.js). Until that
   file is in the build the samples show, his word on 24 December. */
function ftSamples(){return typeof QUEST_PLACEHOLDER_ON==='undefined'||QUEST_PLACEHOLDER_ON===true;}
function ftLine(k){
 var L=k?FT_LINES[k]:null;
 return L&&(L.placeholder!==true||ftSamples())?L.t:'';}
function ftTest(k){return Object.prototype.hasOwnProperty.call(FT_TESTS,k)?FT_TESTS[k]:null;}
/* the steps this person is shown: one whose header is a sample drops out when
   the samples are off. open and end always stand, on his own words. */
function ftSteps(k){var T=ftTest(k); return T?T.steps.filter(function(s){return !!ftLine(s.h);}):[];}
function ftStepOf(run){
 if(!run)return null;
 var T=ftTest(run.k); if(T&&T.again&&run.s===T.again.k)return T.again;
 return ftSteps(run.k).filter(function(s){return s.k===run.s;})[0]||null;}
/* "I felt nothing", from the question: the run goes off the path, to the offer
   to repeat. Anywhere else it is the run it was handed. */
function ftNothing(run){
 var s=ftStepOf(run), T=run&&ftTest(run.k);
 return s&&s.kind==='ask'&&T.again?{k:run.k, s:T.again.k, b:0, e:0, p:false}:run;}
/* how long beat b of a step lasts, 0 for a step that waits for a press */
function ftBeatMs(s,b){
 if(!s)return 0;
 if(s.kind==='breath')return FT_BREATH.in_+FT_BREATH.out+FT_BREATH.more*b;
 return s.kind==='beat'||s.kind==='hold'?s.ms:0;}
function ftBeats(s){return s&&(s.kind==='breath'||s.kind==='beat')?s.n:1;}
function ftStepMs(s){var t=0; for(var i=0;i<ftBeats(s);i++)t+=ftBeatMs(s,i); return t;}
function ftTotalMs(k){return ftSteps(k).reduce(function(t,s){return t+ftStepMs(s);},0);}
/* which half of a breath a moment is in */
function ftBreathOut(run){return run.e>=FT_BREATH.in_;}

/* s the step, b the beat in it, e the milliseconds into the beat, p paused */
function ftStart(k){return ftTest(k)?{k:k, s:ftSteps(k)[0].k, b:0, e:0, p:false}:null;}
/* the next step, or the same run when it is already at the end */
function ftStep(run){
 var L=run?ftSteps(run.k):[], i=L.map(function(s){return s.k;}).indexOf(run&&run.s);
 if(i<0)return null;
 return i+1<L.length?{k:run.k, s:L[i+1].k, b:0, e:0, p:false}:run;}
function ftPause(run){return run&&ftBeatMs(ftStepOf(run),run.b)?{k:run.k,s:run.s,b:run.b,e:run.e,p:true}:run;}
function ftResume(run){return run&&{k:run.k,s:run.s,b:run.b,e:run.e,p:false};}
/* TIME PASSED. What is left over crosses into the next beat and the next step,
   so a slow frame shortens nothing, and it stops dead at a step that waits. */
function ftTick(run,ms){
 if(!run||run.p||!(ms>0))return run;
 var r={k:run.k,s:run.s,b:run.b,e:run.e+ms,p:false}, s=ftStepOf(r), len;
 while((len=ftBeatMs(s,r.b))){
  if(r.e<len)return r;
  r.e-=len;
  if(r.b+1<ftBeats(s)){r.b++; continue;}
  var left=r.e, n=ftStep(r); if(!n||n===r)break;
  r=n; r.e=left; s=ftStepOf(r);}
 r.e=0;
 return r;}

/* ---------------- asked for by voice (ui/firsttests.js) ---------------- */
var FT_SAY_ASK=/^(?:(?:ok|okay|please|cq|seaq) )*(?:(?:can|could|will) (?:you|we) )?(?:(?:let us|i want to|i'd like to) )?(?:(?:run|start|begin|do|give me|take me through|walk me through|lead me (?:through|in)) )?(?:me )?(?:through )?(?:the |a |an |my )?(signal|observer) (?:test|mode)(?: (?:now|please|for me|with me))*$/;
function ftSayAsk(t){var m=FT_SAY_ASK.exec(String(t||'')); return m?m[1]:'';}
/* the word that starts it */
var FT_SAY_BEGIN=/^(?:(?:ok|okay|yes|yeah|all right|alright) )*(?:we will begin|we'll begin|we begin|let us begin|begin|i am ready|i'm ready|ready)$/;
/* the whole answer is that nothing was felt. "Nothing in my head but my chest was
   tight" is something, so the match is the whole sentence */
var FT_SAY_NONE=/^(?:(?:um|uh|no|nope|honestly|well|i think) )*(?:(?:i )?(?:really )?(?:(?:felt|feel|got) )?(?:nothing|no difference|not a thing)(?: at all| really)?|i (?:didn't|did not|couldn't|could not|can't|cannot) (?:really )?feel (?:anything|a thing|any difference|it)(?: at all)?|no|nope)$/;
function ftSayBegin(t){return FT_SAY_BEGIN.test(String(t||''));}
function ftSayNone(t){return FT_SAY_NONE.test(String(t||''));}

/* ---------------- the bookmark, on this device ---------------- */
var FT_MEM=null;
function ftAll(){
 var t;
 /* a store that will not answer leaves the page its own memory. One that
    answers with something unreadable is an empty one. */
 try{if(!STORE_BOUND)throw 0; t=STORE.get(FT_KEY);}catch(e){return FT_MEM||(FT_MEM={});}
 try{var o=JSON.parse(t||'{}'); return o&&typeof o==='object'&&!Array.isArray(o)?o:{};}catch(e){return {};}}
function ftMark(pid,k){
 var all=ftAll(), m=Object.prototype.hasOwnProperty.call(all,pid)?all[pid]:null;
 return m&&typeof m==='object'&&m[k]&&typeof m[k]==='object'?m[k]:null;}
function ftPut(pid,k,v){
 if(!pid||!ftTest(k))return false;
 var all=ftAll(), m=(Object.prototype.hasOwnProperty.call(all,pid)&&all[pid])||{};
 if(v)m[k]=v; else delete m[k];
 if(Object.keys(m).length)all[pid]=m; else delete all[pid];
 FT_MEM=all;
 if(!STORE_BOUND)return false;
 try{var t=JSON.stringify(all); STORE.set(FT_KEY,t); return STORE.get(FT_KEY)===t;}catch(e){return false;}}
/* a run is picked up at the start of the beat it was left in: half a breath is
   not a place to come back to. A bookmark a later build moved the steps under
   starts over. */
function ftPlace(pid,run){
 var s=ftStepOf(run);
 if(!s||s.kind==='end')return false;
 return s.kind==='open'||s.kind==='again'?ftPut(pid,run.k,null):ftPut(pid,run.k,{s:run.s,b:run.b});}
function ftPick(pid,k){
 var m=ftMark(pid,k), r=ftStart(k); if(!r||!m||m.passed)return r;
 var q={k:k,s:m.s,b:m.b,e:0,p:false}, s=ftStepOf(q);
 return s&&NUM(m.b)&&m.b%1===0&&m.b>=0&&m.b<ftBeats(s)?q:r;}
/* the person said skip. It is remembered so nobody is asked twice, and the
   test stays where it was for the day they want it. */
function ftAbandon(pid,k){return ftPut(pid,k,{passed:true});}
function ftForget(pid){var ok=true; FT_ORDER.forEach(function(k){if(ftMark(pid,k))ok=ftPut(pid,k,null)&&ok;}); return ok;}

/* ---------------- the record ---------------- */
/* the first date it was done, or null */
function ftDone(P,k){
 var T=ftTest(k), ev=(P&&Array.isArray(P.evidence))?P.evidence:[];
 return T?ev.filter(function(e){return e&&e.metric===T.metric;}).map(function(e){return e.timestamp;}).sort()[0]||null:null;}
/* THE ONE WRITER. Pure: it answers the next practice object and says nothing
   is saved, the host saves. Done a second time it keeps the first date and
   writes no second row. */
function ftFinish(P,k,now){
 var T=ftTest(k), base=P||practiceBlank();
 if(!T)return {ok:false, P:base, errs:['no first test is '+JSON.stringify(k)]};
 var was=ftDone(base,k); if(was)return {ok:true, P:base, at:was, again:true};
 var t=now||new Date().toISOString();
 var r=practiceDo(base,'evidence_record',{source:'user', type:'internal', dimension:'affect',
  pattern_id:null, metric:T.metric, timestamp:t},t);
 return r.ok?{ok:true, P:r.P, at:t, again:false}:{ok:false, P:base, errs:r.errs};}
/* done is the record's word and wins over a bookmark. part has a place to
   pick up, passed was skipped, pending has not been met. */
function ftState(p,k){
 if(ftDone(p&&p.practice,k))return 'done';
 var m=p?ftMark(p.id,k):null;
 return !m?'pending':m.passed?'passed':'part';}
/* WHAT THE SETUP RING COUNTS, in order. A test that was skipped is not
   waiting: the ring is a call and a person who said no is not called again. */
function ftWaiting(p){return p?FT_ORDER.filter(function(k){var s=ftState(p,k); return s==='pending'||s==='part';}):[];}
/* THE OBSERVER TEST COMES STRAIGHT BEFORE A FIRST RELEASE, because that is what
   it is for: "so they know how to drop back into witness and not take a release
   personally." Any line ever said is a release that has been. */
function ftReleased(p){
 var m=(p&&p.meter)||{};
 return (+m.lines||0)>0||(+m.relLines||0)>0||(+m.truthLines||0)>0||(Array.isArray(m.unique)&&m.unique.length>0);}
function ftObserverDue(p){return !!p&&!ftReleased(p)&&ftWaiting(p).indexOf('observer')>=0;}
/* WHAT CQ IS TOLD, and nothing more: whether each was done. */
function ftBrief(p){
 return p?FT_ORDER.map(function(k){return ftTest(k).nm+(ftState(p,k)==='done'?' done':' not done');}).join(', '):'';}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{FT_KEY:FT_KEY, FT_LINES:FT_LINES, FT_TESTS:FT_TESTS,
 FT_ORDER:FT_ORDER, FT_ANSWERS:FT_ANSWERS, FT_BEAT_MS:FT_BEAT_MS, ftLine:ftLine, ftSteps:ftSteps, ftStepOf:ftStepOf, ftBeatMs:ftBeatMs,
 ftStepMs:ftStepMs, ftTotalMs:ftTotalMs, ftBreathOut:ftBreathOut, ftStart:ftStart, ftStep:ftStep, ftPause:ftPause, ftResume:ftResume, ftTick:ftTick,
 ftPlace:ftPlace, ftNothing:ftNothing, ftSayAsk:ftSayAsk, ftSayBegin:ftSayBegin, ftSayNone:ftSayNone, ftPick:ftPick, ftAbandon:ftAbandon, ftForget:ftForget, ftDone:ftDone, ftFinish:ftFinish, ftState:ftState,
 ftWaiting:ftWaiting, ftReleased:ftReleased, ftObserverDue:ftObserverDue, ftBrief:ftBrief});
