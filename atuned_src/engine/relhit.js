/* ============================================================
   RELEASE HIT FEEDBACK. Which patterns a person said a release actually
   landed on, kept as an append only log of their own decisions.

   THE DEFECT THIS EXISTS FOR. The finished release card listed every
   saboteur, complex and hyper complex the run's addresses reached, built by
   relHits in ui/release.js, and the field each row carried was called hit.
   Nothing asked the person anything: a pattern was a "hit" because the run
   happened to pass through one of its addresses. The 31 October status
   review recorded it as criterion 7, not met: "relHits counts the addresses
   a run reached, which is not a hit the person confirmed." The owner's 21
   October clarification (docs/ATUNED_CQ_DQ_SQ_RELEASE_HIT_FEEDBACK_ADDENDUM
   _v1.md, section 4) rules the other way: "Executing a release does not
   prove that the candidate was a hit", and "Accumulate only explicit
   user-confirmed hits".

   SO EXECUTION AND JUDGMENT ARE TWO DIFFERENT THINGS ON THE LOG.
     execute   one per release session, written in the same save as the
               release itself, naming the patterns the card then presents.
               It is the session's fact, never a judgment of any pattern.
     decide    one per press, naming the session, the pattern, the command,
               the state before and the state after.
   An item's judgment is one of RELHIT_STATES and starts at shown, which is
   what a pattern presented by an executed session is until the person says
   something. hold, hit and reject move it to held, confirmed and rejected.
   Only confirmed is ever counted, and the count is read off the log every
   time and never stored, because a stored total and the log it totals are
   two answers to one question and they drift.

   A DUPLICATE IS A NO OP, NEVER A SECOND COUNT. Three separate guards, so a
   replay cannot get past by any one route:
     1. every event carries its own id, and an id already on the log is
        answered as a duplicate and writes nothing. A press delivered twice,
        or a retry after a save the caller could not confirm, is that case.
     2. a command that would leave the item where it already is writes
        nothing, so a second Hit press with a fresh id is not a second hit.
     3. the count is of items whose current state is confirmed, one per
        session and pattern, so even a log that held two hit events in a row
        for one item would read as one.
   A page refresh replays nothing at all: the log is read, never re-run.

   REMOVAL KEEPS THE EVIDENCE. Not a hit moves the item off the active list
   and is itself an event, so the presentation, any earlier hit and the
   rejection all stay on the log. A judgment may be changed afterwards and
   the change is another event; nothing is ever rewritten or deleted.

   A HIT MOVES NO NUMBER. Nothing here touches the charge, the laws, CQ, DQ,
   SQ, the meter or the work. The addendum rules that a hit feedback event
   must not "silently alter CQ/DQ/SQ/stored charge", and the gate holds it.

   VOICE IS HERE AS A PHRASE AND A PATH, AND NOT AS A MICROPHONE. The
   addendum's section 4 voice commands arrive as a pure parser, relHitHear,
   and one writer, relHitVoice, which hands what it heard to relHitDecide and
   to nothing else. A spoken hit therefore goes through the same single door
   as a pressed one: the same event id guard, the same no op for an item
   already where the command leaves it, the same count of one per session and
   pattern. There is no second counter for speech to double. Speech that is
   not one of the addendum's own phrases, speech that is ambiguous, and speech
   heard below RELHIT_VOICE_FLOOR does nothing and says so by name: the
   addendum rules "Low-confidence recognition must ask for clarification or
   leave state unchanged; never execute a destructive action from uncertain
   speech", and acceptance 7, "Low-confidence speech does not mutate state".
   A voice line on the log carries the heard phrase as raw, closed to letters,
   digits and single spaces, and the confidence the recogniser reported. This
   file never listens: the browser half, which opens the microphone and calls
   relHitVoice, is a separate item and lives in ui/release.js.

   HOST FREE. No document, no store, no clock it was not handed except as
   the default. Every writer takes the record and either changes it whole or
   refuses by name and changes nothing, the way journeyLog does.

   NO SCHEMA_V BUMP. Additive, like the journey: a record that never ran a
   release carries no relhit and gains none, and v1 and v2 records still
   load. It has its own version, RELHIT_V.
   ============================================================ */

const RELHIT_V=1;
/* the judgment an item can hold. shown is never written: it is what an item
   presented by an executed session reads as before any decision. */
const RELHIT_STATES=['shown','held','confirmed','rejected'];
/* the three commands the addendum names, HOLD, RELEASE/HIT and DELETE/NOT A
   HIT, under one word each, and where each one leaves the item. "release" is
   deliberately not a command word here: the addendum warns that "release
   this pattern" as a session action and "this was a hit" as feedback must
   not be confusable, and the session action is the run itself. */
const RELHIT_CMDS={hold:'held', hit:'confirmed', reject:'rejected'};
/* the two ways a decision reaches the log. control is a visible button and
   its raw command is its own key. voice is a heard phrase, parsed by
   relHitHear and written by relHitDecide like every other press. */
const RELHIT_MODES=['control','voice'];
/* WHAT A PERSON MAY SAY, the addendum's own words and no others. Section 4
   names three actions with two aliases each, "HOLD / KEEP", "RELEASE / HIT"
   and "DELETE / NOT A HIT", and calls the feedback "this was a hit". RELEASE
   is the one alias left out of this table, on purpose and by the same ruling
   as RELHIT_CMDS above: the addendum itself warns that "release this
   pattern" as a session action and "this was a hit" as feedback must not be
   confusable, so a spoken release is heard and refused by name, below. */
const RELHIT_VOICE_PHRASES={hold:['hold','keep'], hit:['hit','this was a hit'], reject:['not a hit','delete']};
/* the one word the addendum lists that this build will not act on, because
   the run itself is the release. relHitHear answers it as the collision it is */
const RELHIT_VOICE_COLLIDES='release';
/* THE CONFIDENCE FLOOR. The recogniser reports a number from 0 to 1 for how
   sure it is of what it heard. Below this a phrase changes nothing. It is one
   named number and not a literal at each use, so a gate holds it and a real
   device can move it. 0.8 is a first default and has not been measured on a
   real microphone: no CI run has one, so the browser half must read it off
   real devices before it is trusted. */
const RELHIT_VOICE_FLOOR=0.8;
/* a command is a few words; anything longer is not one and is never stored */
const RELHIT_VOICE_RAW_MAX=60;
/* a voice line's raw: the heard phrase folded to lower case words, closed to
   letters, digits and single spaces, so no free text or markup rides in */
var RH_RAW=/^[a-z0-9]+(?: [a-z0-9]+)*$/;
/* outcome, 4 December, the Release flagship (R2.8 and R3.4): what happened
   to a session after it ran, appended and never written into the execute
   line, because the log is append only and an execute line is the fact the
   release ran. See THE SESSION'S OUTCOME, below. */
const RELHIT_KINDS=['execute','decide','outcome'];
/* how the rest after a release ended: sat through, left before the end, or
   skipped from the start; and whether the check after it was answered */
const RELHIT_COOL=['full','left','skipped'];
const RELHIT_VERIFY=['answered','skipped'];
/* which part of the product opened the session, a module's own short name */
var RH_ORIGIN=/^[a-z][a-z0-9_\-]{0,31}$/;
/* the families a pattern can come from, the three relHits presents */
const RELHIT_FAM=['sab','cx','hy'];
/* a busy person runs a release a day and judges a handful of patterns on
   each; this is years of that, and full is refused by name and never
   truncated, which is the journey log's rule */
const RELHIT_LOG_MAX=6000;
const RELHIT_PATS_MAX=128;

var RH_EV=/^[A-Za-z0-9_\-]{8,80}$/;
var RH_SID=/^[A-Za-z0-9_\-]{8,80}$/;
var RH_PAT=/^(sab|cx|hy):[a-z0-9_]{1,64}$/;
/* a pattern's name as the engine's own tables spell it: "Control Freak",
   "Micromanager + Hyper-Achiever". Closed to those characters so no free text
   can ride in under it. */
var RH_NM=/^[A-Za-z][A-Za-z0-9 ,'+\/\-]{0,79}$/;

function relHitBlank(){return {v:RELHIT_V, log:[]};}

/* ONE ID PER PATTERN, from its family and its name. The name alone is not
   unique across families in principle, and a display name with spaces is not
   a key, so the id is the family and the name folded to lower case words. */
function relHitPat(fam,nm){
 if(RELHIT_FAM.indexOf(fam)<0||typeof nm!=='string')return null;
 var s=nm.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,64);
 return s?fam+':'+s:null;}

/* ---------------- one log line, the boundary's own check ---------------- */
var RH_KEYS={execute:['seq','ev','kind','at','sid','pats'],
 outcome:['seq','ev','kind','at','sid','cooldown','verify','origin','void'],
 decide:['seq','ev','kind','at','sid','pat','cmd','mode','raw','conf','from','to']};
function rhLine(errs,x,i,nowMs){
 var path='relhit.log['+i+']';
 if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(path+' is not an object'); return null;}
 if(RELHIT_KINDS.indexOf(x.kind)<0){errs.push(path+'.kind is not execute or decide or outcome'); return null;}
 var n=errs.length;
 vKeys(errs,path,x,RH_KEYS[x.kind]);
 /* worded apart from jyLog's line on purpose: tests/journey.js breaks that
    one by its exact text, and two copies made its mutant ambiguous */
 if(x.seq!==i+1)errs.push(path+'.seq is not the next number on the hit log');
 if(typeof x.ev!=='string'||!RH_EV.test(x.ev))errs.push(path+'.ev is not an event id');
 if(typeof x.sid!=='string'||!RH_SID.test(x.sid))errs.push(path+'.sid is not a release session id');
 jyDate(errs,path+'.at',x.at,nowMs);
 if(x.kind==='execute'){
  if(!Array.isArray(x.pats))errs.push(path+'.pats is not a list');
  else if(x.pats.length>RELHIT_PATS_MAX)errs.push(path+'.pats holds '+x.pats.length+', more than '+RELHIT_PATS_MAX);
  else x.pats.forEach(function(q,j){
   var pp=path+'.pats['+j+']';
   if(!q||typeof q!=='object'||Array.isArray(q)){errs.push(pp+' is not an object'); return;}
   vKeys(errs,pp,q,['id','nm']);
   if(typeof q.id!=='string'||!RH_PAT.test(q.id))errs.push(pp+'.id is not a pattern id');
   if(typeof q.nm!=='string'||!RH_NM.test(q.nm))errs.push(pp+'.nm is not a pattern name');});
  if(errs.length>n)return null;
  return {seq:x.seq, ev:x.ev, kind:'execute', at:x.at, sid:x.sid,
   pats:x.pats.map(function(q){return {id:q.id, nm:q.nm};})};}
 if(x.kind==='outcome'){
  /* every field present and null when the line does not set it, so a line
     reads the same whoever wrote it, and at least one of them set, because a
     line that changes nothing is a line nothing should have written */
  if(x.cooldown!==null&&RELHIT_COOL.indexOf(x.cooldown)<0)errs.push(path+'.cooldown is not null, full, left or skipped');
  if(x.verify!==null&&RELHIT_VERIFY.indexOf(x.verify)<0)errs.push(path+'.verify is not null, answered or skipped');
  if(x.origin!==null&&(typeof x.origin!=='string'||!RH_ORIGIN.test(x.origin)))errs.push(path+'.origin is not null or a module name');
  if(x.void!==null&&typeof x.void!=='boolean')errs.push(path+'.void is not null, true or false');
  if(x.cooldown===null&&x.verify===null&&x.origin===null&&x.void===null)errs.push(path+' sets nothing');
  if(errs.length>n)return null;
  return {seq:x.seq, ev:x.ev, kind:'outcome', at:x.at, sid:x.sid,
   cooldown:x.cooldown, verify:x.verify, origin:x.origin, void:x.void};}
 if(typeof x.pat!=='string'||!RH_PAT.test(x.pat))errs.push(path+'.pat is not a pattern id');
 if(!Object.prototype.hasOwnProperty.call(RELHIT_CMDS,x.cmd))errs.push(path+'.cmd is not hold, hit or reject');
 if(RELHIT_MODES.indexOf(x.mode)<0)errs.push(path+'.mode is not a modality this build records');
 /* a control's raw command is its own key, so a control line can never carry
    words. A voice line carries the heard phrase instead, closed to lower case
    letters, digits and single spaces, and always the confidence it was heard
    at. The boundary checks the shape and not the floor or the grammar: a
    floor raised or a phrase added later must not make a line this build
    wrote refuse to load, and the writer holds both at the moment of writing. */
 if(x.mode==='control'&&x.raw!==x.cmd)errs.push(path+'.raw is not the control\'s own command');
 if(x.mode==='voice'){
  if(typeof x.raw!=='string'||x.raw.length>RELHIT_VOICE_RAW_MAX||!RH_RAW.test(x.raw))
   errs.push(path+'.raw is not a heard phrase');
  if(!(NUM(x.conf)&&x.conf>=0&&x.conf<=1))errs.push(path+'.conf of a voice line is not 0 to 1');}
 if(x.conf!==null&&!(NUM(x.conf)&&x.conf>=0&&x.conf<=1))errs.push(path+'.conf is not null or 0 to 1');
 if(RELHIT_STATES.indexOf(x.from)<0)errs.push(path+'.from is not a state');
 if(RELHIT_CMDS[x.cmd]!==x.to)errs.push(path+'.to is not where '+String(x.cmd).slice(0,20)+' leaves an item');
 if(errs.length>n)return null;
 return {seq:x.seq, ev:x.ev, kind:'decide', at:x.at, sid:x.sid, pat:x.pat, cmd:x.cmd,
  mode:x.mode, raw:x.raw, conf:x.conf, from:x.from, to:x.to};}

/* THE LOG REPLAYED, the one reader every other function goes through. It is
   also the consistency check: a decide line must name a session executed
   earlier on the log and a pattern that session presented, and its from must
   be the state the replay has the item in. A log that fails any of these was
   not written by this file, and the boundary refuses it by name rather than
   counting a hit nobody can account for. */
function rhReplay(log,errs){
 var ses={}, seen={}, order=[];
 (log||[]).forEach(function(e,i){
  if(!e)return;
  var path='relhit.log['+i+']';
  if(seen[e.ev]){if(errs)errs.push(path+'.ev repeats an event id already on the log'); return;}
  seen[e.ev]=1;
  if(e.kind==='execute'){
   if(ses[e.sid]){if(errs)errs.push(path+' executes release '+e.sid+' a second time'); return;}
   var it={}, ids=[];
   e.pats.forEach(function(q){if(!it[q.id]){it[q.id]={id:q.id, nm:q.nm, state:'shown', events:0}; ids.push(q.id);}});
   ses[e.sid]={sid:e.sid, at:e.at, items:it, ids:ids, seq:e.seq, cooldown:null, verify:null, origin:null, void:false};
   order.push(e.sid); return;}
  var s=ses[e.sid];
  if(!s){if(errs)errs.push(path+' '+(e.kind==='outcome'?'records an outcome for':'decides on')+' release '+e.sid+', which is not executed earlier on the log'); return;}
  if(e.kind==='outcome'){
   ['cooldown','verify','origin'].forEach(function(f){if(e[f]!==null)s[f]=e[f];});
   if(e.void!==null)s.void=e.void;
   return;}
  if(s.void){if(errs)errs.push(path+' decides on release '+e.sid+', which was undone earlier on the log'); return;}
  var x=s.items[e.pat];
  if(!x){if(errs)errs.push(path+' decides on '+e.pat+', which release '+e.sid+' did not present'); return;}
  if(x.state!==e.from){if(errs)errs.push(path+'.from is '+e.from+' and the item was '+x.state); return;}
  x.state=e.to; x.events++;});
 return {ses:ses, order:order, seen:seen};}

/* THE BOUNDARY. Missing or null is an older record, or one that never ran a
   release since this landed, and reads as the blank. A nowMs of null is the
   boot read of this device's own store, where a date is checked but not the
   clock, for the reason journeyValidate gives. */
function relHitValidate(errs,o,path,ctx){
 var P=relHitBlank(), c=ctx||{}, base=path||'relhit', nowMs=(c.stored===true)?null:jyMs(c.now);
 if(o===undefined||o===null)return P;
 if(typeof o!=='object'||Array.isArray(o)){errs.push(base+' is not an object'); return P;}
 vKeys(errs,base,o,['v','log']);
 if(o.v!==undefined&&o.v!==RELHIT_V)
  errs.push(base+'.v is '+JSON.stringify(o.v)+', not a release hit version this build reads ('+RELHIT_V+')');
 if(o.log!==undefined&&o.log!==null){
  if(!Array.isArray(o.log))errs.push(base+'.log is not a list');
  else if(o.log.length>RELHIT_LOG_MAX)
   errs.push(base+'.log is full: '+o.log.length+' entries, and the cap is '+RELHIT_LOG_MAX);
  else{
   var n=errs.length;
   P.log=o.log.map(function(x,i){return rhLine(errs,x,i,nowMs);}).filter(Boolean);
   if(errs.length===n)rhReplay(P.log,errs);}}
 return P;}

function rhOf(p){
 return (p&&p.relhit&&typeof p.relhit==='object'&&Array.isArray(p.relhit.log))?p.relhit:null;}
function rhEnsure(p){
 if(!rhOf(p))p.relhit=relHitBlank();
 return p.relhit;}
/* WRITE ONE LINE WHOLE OR NOTHING. The line goes through the boundary's own
   check and the whole log through the replay with it, so a line this function
   writes is a line the next boot will load. */
function rhAppend(p,x,now){
 var R=rhEnsure(p);
 if(R.log.length>=RELHIT_LOG_MAX)
  return {ok:false, why:'relhit.log is full: '+R.log.length+' entries, and the cap is '+RELHIT_LOG_MAX};
 var errs=[], e=rhLine(errs,Object.assign({seq:R.log.length+1, at:jyAt(now)},x),R.log.length,Date.now());
 if(!errs.length)rhReplay(R.log.concat([e]),errs);
 if(errs.length)return {ok:false, why:errs[0]};
 R.log.push(e);
 return {ok:true, event:e};}

/* ---------------- the writers ---------------- */
/* THE RELEASE RAN, AND THESE ARE THE PATTERNS ITS CARD WILL PRESENT. Called
   by the host in the same save as the release, so a release the store refused
   leaves no execute line and nothing can be judged against it. Once per
   session: a second call for the same session is answered as a duplicate and
   writes nothing, so the run's own retry path cannot present twice.
   pats is [{fam, nm}], straight off relHits. */
function relHitExecute(p,sid,pats,now){
 if(!p)return {ok:false, why:'no record'};
 if(typeof sid!=='string'||!RH_SID.test(sid))return {ok:false, why:'a release session id is needed'};
 var R=rhOf(p);
 if(R&&R.log.some(function(e){return e.kind==='execute'&&e.sid===sid;}))return {ok:true, dup:true};
 var seen={}, out=[];
 (pats||[]).forEach(function(q){
  var id=q&&relHitPat(q.fam,q.nm);
  if(id&&!seen[id]){seen[id]=1; out.push({id:id, nm:q.nm});}});
 return rhAppend(p,{ev:'x_'+sid, kind:'execute', sid:sid, pats:out},now);}

/* ONE DECISION. a = {ev, sid, pat, cmd, mode, raw, conf}. Returns
     {ok:true, dup:true}               this event id is already on the log
     {ok:true, noop:true, state}       the item is already where cmd leaves it
     {ok:true, event, state}           written
     {ok:false, why}                   refused by name, nothing changed
   A refusal is never a silent no op: a session the record does not hold, a
   pattern the session did not present, or a command that is not one of the
   three is said, so a stale card cannot pretend a press landed. */
function relHitDecide(p,a,now){
 if(!p)return {ok:false, why:'no record'};
 a=a||{};
 if(!Object.prototype.hasOwnProperty.call(RELHIT_CMDS,a.cmd))
  return {ok:false, why:'a decision is hold, hit or reject, not '+JSON.stringify(a.cmd)};
 /* A SPOKEN DECISION IS HELD HERE, once, before anything else is looked at,
    so no caller can reach the log with speech that was not heard clearly as
    the command it names. The phrase must be the normalised form relHitHear
    gives, must parse to this very command, and must have been heard at or
    above the floor. relHitVoice is one caller of this; a host that builds a
    voice decision by hand meets the same refusals. */
 if(a.mode==='voice'){
  var h=relHitHear(a.raw,a.conf);
  if(!h.ok)return {ok:false, why:h.why, say:h.say, kind:h.kind};
  if(h.cmd!==a.cmd||h.raw!==a.raw)
   return {ok:false, kind:'mismatch', say:'The words heard were not the command pressed, so nothing changed.',
    why:'the heard phrase '+JSON.stringify(String(a.raw).slice(0,80))+' is not the command '+a.cmd};}
 var R=rhOf(p), log=R?R.log:[];
 if(typeof a.ev==='string'&&log.some(function(e){return e.ev===a.ev;}))return {ok:true, dup:true};
 var rp=rhReplay(log,null), s=rp.ses[a.sid];
 if(!s)return {ok:false, why:'release '+String(a.sid).slice(0,80)+' is not on this record'};
 if(s.void)return {ok:false, why:'release '+String(a.sid).slice(0,80)+' was undone, so nothing is decided on it'};
 var x=s.items[a.pat];
 if(!x)return {ok:false, why:String(a.pat).slice(0,80)+' was not presented by this release'};
 var to=RELHIT_CMDS[a.cmd];
 if(x.state===to)return {ok:true, noop:true, state:to};
 var mode=a.mode||'control';
 var r=rhAppend(p,{ev:a.ev, kind:'decide', sid:a.sid, pat:a.pat, cmd:a.cmd, mode:mode,
  raw:a.raw===undefined?a.cmd:a.raw, conf:a.conf===undefined?null:a.conf, from:x.state, to:to},now);
 if(!r.ok)return r;
 return {ok:true, event:r.event, state:to};}

/* ============================================================
   THE SESSION'S OUTCOME, 4 December, the Release flagship (R2.8, R3.4).
   The rest after a release (sat through, left, skipped) and the check after
   it (answered, skipped) were recorded nowhere, so skipping both read the
   same as sitting through both. And undo put the field back and left the
   session on this log as if it had run: measured on main, undo after a
   release with a hit confirmed, relHitCount still read one hit.

   Each is one outcome line naming the session, appended, so the execute
   line stays the fact that the release ran and nothing is rewritten. void
   is set by undo and cleared by redo (engine/undo.js). A void session keeps
   every line it had and counts for nothing: no hit, no session, and no new
   decision lands on it. The meter is not refunded and is not meant to be:
   the lines were said (meterRerun's comment, engine/schema.js).

   The same guards as every other line: an event id already on the log is a
   duplicate, an outcome that changes nothing writes nothing, and the replay
   reads the last value of each field.
   ============================================================ */
/* f = {cooldown, verify, origin, void}, each optional. */
function relHitOutcome(p,sid,f,now){
 if(!p)return {ok:false, why:'no record'};
 if(typeof sid!=='string'||!RH_SID.test(sid))return {ok:false, why:'a release session id is needed'};
 f=f||{};
 var R=rhOf(p), log=R?R.log:[];
 var s=rhReplay(log,null).ses[sid];
 if(!s)return {ok:false, why:'release '+sid.slice(0,80)+' is not on this record'};
 var line={cooldown:null, verify:null, origin:null, void:null}, any=false;
 ['cooldown','verify','origin','void'].forEach(function(k){
  if(f[k]===undefined||f[k]===null)return;
  if(s[k]===f[k])return;
  line[k]=f[k]; any=true;});
 if(!any)return {ok:true, noop:true};
 var ev=('o'+(log.length+1)+'_'+sid).slice(0,80);
 return rhAppend(p,Object.assign({ev:ev, kind:'outcome', sid:sid},line),now);}
/* undo's and redo's one call. v true takes the session back, false puts it back. */
function relHitVoid(p,sid,v,now){return relHitOutcome(p,sid,{void:v!==false},now);}
/* the sessions executed after a point on the log, by sequence number, which is
   what undo needs: the log's length is taken when the undo entry is pushed,
   so every execute line after it belongs to what is being taken back */
function relHitSince(p,seq){
 var R=rhOf(p); if(!R)return [];
 return R.log.filter(function(e){return e.kind==='execute'&&e.seq>(seq|0);}).map(function(e){return e.sid;});}

/* ---------------- speech, as a phrase and as a path ---------------- */
/* The phrase table turned into a lookup once, at load: each normalised phrase
   to the command it names, and the single words a phrase is built around.
   Read off RELHIT_VOICE_PHRASES so there is one list and not two. */
var RH_HEARD=(function(){
 var by={}, words={};
 Object.keys(RELHIT_VOICE_PHRASES).forEach(function(cmd){
  RELHIT_VOICE_PHRASES[cmd].forEach(function(ph){
   by[ph]=cmd; if(ph.indexOf(' ')<0)words[ph]=1;});});
 return {by:by, words:words};})();
/* the name a person gives each command, for a sentence that says it back */
var RH_SPOKEN={hold:'hold', hit:'hit', reject:'not a hit'};
/* a heard string folded to lower case words: everything that is not a letter
   or a digit is a break, so punctuation, case and spacing never matter and
   nothing outside the closed set survives */
function rhHeardNorm(s){
 return String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/^ +| +$/g,'');}
function rhHeardNo(kind,say,why){
 return {ok:false, kind:kind, say:say, why:why};}

/* WHAT WAS HEARD, as an intent or as a refusal, and never as a guess. The
   one pure function of this item: a phrase and the recogniser's confidence
   in, a verdict out, no record read or written.
     {ok:true, kind:'command', cmd, raw, conf}   hold, hit or reject, heard
                                                 whole and heard clearly
     {ok:false, kind, say, why}                  nothing to do. kind is one of
        silent     nothing, or not text, was heard
        unknown    words that are none of the phrases, and hold none
        release    the word the addendum lists that is the run itself
        ambiguous  a command inside other words, or more than one
        unsure     a command heard below the floor, or with no confidence
   A phrase is a command only when the WHOLE of it is one of
   RELHIT_VOICE_PHRASES. A command word inside other words is never taken for
   the command: "this was not a hit" contains hit, and reading the hit out of
   it would confirm the opposite of what was said. say is one plain sentence
   for the person, so the host has nothing to compose; it carries no number
   and none of the free text that was heard. */
function relHitHear(heard,conf){
 var how='Say hit, hold or not a hit, or press a button.';
 if(typeof heard!=='string')
  return rhHeardNo('silent','Nothing was heard, so nothing changed. '+how,'nothing was heard');
 if(heard.length>400)
  return rhHeardNo('unknown','That was not one of the commands, so nothing changed. '+how,
   'the heard phrase is too long to be a command');
 var raw=rhHeardNorm(heard);
 /* text that folds to nothing was heard, and is not a command: only an empty or
    blank string is silence */
 if(!raw){
  if(!heard.replace(/\s+/g,''))return rhHeardNo('silent','Nothing was heard, so nothing changed. '+how,'nothing was heard');
  return rhHeardNo('unknown','That was not one of the commands, so nothing changed. '+how,
   'the heard phrase is none of the commands');}
 var own=Object.prototype.hasOwnProperty;
 if(raw.length<=RELHIT_VOICE_RAW_MAX&&own.call(RH_HEARD.by,raw)){
  var cmd=RH_HEARD.by[raw];
  /* heard whole. The floor is the last word: a clear phrase is still not
     acted on when the recogniser says it was not sure of it, or said nothing
     about how sure it was, because no confidence is not a high one */
  if(!(NUM(conf)&&conf>=0&&conf<=1))
   return rhHeardNo('unsure','That sounded like '+RH_SPOKEN[cmd]+', but how clearly was not reported, so nothing changed. Say it again, or press a button.',
    'no confidence was reported for the heard phrase');
  if(conf<RELHIT_VOICE_FLOOR)
   return rhHeardNo('unsure','That sounded like '+RH_SPOKEN[cmd]+', but not clearly enough, so nothing changed. Say it again, or press a button.',
    'the heard phrase was below the confidence floor');
  return {ok:true, kind:'command', cmd:cmd, raw:raw, conf:conf};}
 var w=raw.split(' ');
 if(w.indexOf(RELHIT_VOICE_COLLIDES)>=0)
  return rhHeardNo('release','Release is the run itself and not a decision, so nothing changed. Say hit to mark this one, hold to keep it, or not a hit to remove it.',
   'release is the session action and not a feedback command');
 if(w.some(function(x){return own.call(RH_HEARD.words,x);}))
  return rhHeardNo('ambiguous','A command came with other words, or more than one, so nothing changed. Say hit, hold or not a hit on its own.',
   'a command word was heard inside other words');
 return rhHeardNo('unknown','That was not one of the commands, so nothing changed. '+how,
  'the heard phrase is none of the commands');}

/* A SPOKEN DECISION, through the one door. a = {ev, sid, pat, heard, conf}.
   The phrase is parsed and, only if it is a command heard clearly, handed to
   relHitDecide as a voice decision, which holds the same checks again for any
   caller that never came through here. The answer is relHitDecide's own, so
   a replayed event id is the same dup, a hit on a confirmed item the same
   noop, and the count the same one per session and pattern. A phrase that is
   not a command is answered {ok:false, kind, say, why} and writes nothing. */
function relHitVoice(p,a,now){
 a=a||{};
 var h=relHitHear(a.heard,a.conf);
 if(!h.ok)return {ok:false, kind:h.kind, say:h.say, why:h.why};
 return relHitDecide(p,{ev:a.ev, sid:a.sid, pat:a.pat, cmd:h.cmd, mode:'voice', raw:h.raw, conf:h.conf},now);}

/* ---------------- a word said during the run ---------------- */
/* HEAVY OR HIT, SAID WHILE THE LINES PLAY, AND PAUSE OR STOP. 5 December, the
   Release flagship handoff of 3 December (plan R2.10, R4.2, and the spoken
   stop of R4.3). A heavy mark during a release was a tap or a swipe on the
   line, so a person running the audiobook with their eyes shut, which is
   what the audiobook is for, had no way to mark the line their body
   answered. These are the words for that, and the two that stop it.

   A DIFFERENT TABLE FROM RELHIT_VOICE_PHRASES, ON PURPOSE. That one is the
   finished card's verdict on a pattern; this is a mark on one line while the
   run plays. A mid run hit lands as the Heavy line mark and never writes a
   pattern verdict here, so one misheard word cannot count toward a hit: the
   3 December ruling is that a spoken hit marks and holds the exact sentence,
   and the pattern is still judged on the finished card. Pause and stop both
   mean Pause, never End: ending stays a deliberate press on the screen, so a
   word caught from the room can cost a person nothing they cannot resume.

   THE NARRATOR IS IN THE ROOM. The microphone is open while the voice reads
   the lines aloud, and the lines themselves carry these words: "heavy" is a
   charge word (cards.js), "heavily" an intensity word, "life is too heavy" a
   whole statement, and the stem's letting go of is said a hundred times a
   run. So a command word that the line being read, or the line just ended,
   holds a word of is refused as the narrator's echo and not the person,
   compared by stem so "heavily" and "heaviness" in the line refuse "heavy"
   heard. The same echo idea as srcEcho (engine/evidence.js) for Source AI's
   own voice, narrowed to the one thing that matters here: a single command
   word that the line could have put in the room. The cost is said plainly:
   on such a line a person's own "heavy" is refused too, and the tap still
   works.

   The whole utterance must be the command, and heard at or above
   RELHIT_VOICE_FLOOR, the same floor and the same rule as the finished
   card: "this is heavy" holds heavy and is not a mark. */
const RELLINE_PHRASES={heavy:['heavy','hit'], pause:['pause','stop']};
/* the stem a narrated word is compared by: a word of the line that starts
   with the stem of what was heard means the line could have said it */
const RELLINE_STEM={heavy:'heav', hit:'hit', pause:'paus', stop:'stop'};
/* WHICH LINE A HEARD WORD MARKS. A recogniser hands in its final some time
   after the word ended, and at the speed the list runs that is often after
   the next line has begun. A word that lands inside RELLINE_GRACE_MS of a
   line starting is read as about the line before it, if that line ended no
   more than RELLINE_WINDOW_MS earlier; a word later than the grace is about
   the line playing. Both first defaults, not measured on a real microphone,
   named so a real device can move them. */
const RELLINE_GRACE_MS=1500;
const RELLINE_WINDOW_MS=4000;
var RL_HEARD=(function(){
 var by={};
 Object.keys(RELLINE_PHRASES).forEach(function(cmd){
  RELLINE_PHRASES[cmd].forEach(function(ph){by[ph]=cmd;});});
 return by;})();
function rlNo(kind,say,why){return {ok:false, kind:kind, say:say, why:why};}
/* WHAT WAS HEARD DURING THE RUN, as a command or a refusal, never a guess.
   lines are the texts the narrator could have put in the room, the line
   playing and the one just ended; a missing one is skipped.
     {ok:true, cmd:'heavy'|'pause', word, raw, conf}
     {ok:false, kind, say, why}, kind one of
        silent     nothing was heard
        unknown    words that are none of the commands, or a command among
                   other words. Room noise during a run is answered with
                   nothing on the screen, so the host shows no say for it
        echo       a command word a line being read could have put in the
                   room, so it is the narrator's and not the person's
        unsure     a command heard below the floor, or with no confidence
   say is one plain sentence and carries none of the heard text. */
function relLineHear(heard,conf,lines){
 if(typeof heard!=='string'||!heard.replace(/\s+/g,''))return rlNo('silent','','nothing was heard');
 if(heard.length>RELHIT_VOICE_RAW_MAX)return rlNo('unknown','','the heard phrase is too long to be a command');
 var raw=rhHeardNorm(heard), own=Object.prototype.hasOwnProperty;
 if(!raw||!own.call(RL_HEARD,raw))return rlNo('unknown','','the heard phrase is not a command on its own');
 var cmd=RL_HEARD[raw], stem=RELLINE_STEM[raw];
 var echo=(Array.isArray(lines)?lines:[]).some(function(t){
  if(typeof t!=='string')return false;
  return rhHeardNorm(t).split(' ').some(function(w){return w.indexOf(stem)===0;});});
 if(echo)return rlNo('echo','','the line being read holds '+raw+', so the narrator could have said it');
 if(typeof conf!=='number'||!(conf>=0&&conf<=1))
  return rlNo('unsure','That sounded like '+raw+', but how clearly was not reported, so nothing changed. Say it again, or tap the line.',
   'no confidence was reported for the heard phrase');
 if(!(conf>=RELHIT_VOICE_FLOOR))
  return rlNo('unsure','That sounded like '+raw+', but not clearly enough, so nothing changed. Say it again, or tap the line.',
   'the heard phrase was below the confidence floor');
 return {ok:true, cmd:cmd, word:raw, raw:raw, conf:conf};}
/* THE LINE A HEARD MARK BELONGS TO, by the rule at RELLINE_GRACE_MS. at is
   when the final arrived, cur and prev are {rid, idx, pass, at, end} for the
   line playing and the line before it in this run (at its start, end its
   end), rid the run that is open now, or null when none is. Pure, no clock.
     {ok:true, idx, pass}           the occurrence to mark
     {ok:false, kind:'late'}        no run open, or the line is another run's:
                                    a final after End, after close, or after
                                    a new run began, which marks nothing
     {ok:false, kind:'ambiguous'}   too near a change of line to say which,
                                    so the mark stays unassigned */
function relLineBind(at,cur,prev,rid){
 if(!rid||!cur||cur.rid!==rid||!NUM(at)||!NUM(cur.at))return {ok:false, kind:'late'};
 if(at-cur.at>=RELLINE_GRACE_MS)return {ok:true, idx:cur.idx, pass:cur.pass};
 if(!prev)return {ok:true, idx:cur.idx, pass:cur.pass};
 if(prev.rid===rid&&NUM(prev.end)&&at-prev.end<=RELLINE_WINDOW_MS)return {ok:true, idx:prev.idx, pass:prev.pass};
 return {ok:false, kind:'ambiguous'};}

/* ---------------- the readers ---------------- */
/* ONE SESSION AS ITS CARD SHOWS IT, or null when the record never executed
   it. items are in the order the card presented them. */
function relHitSession(p,sid){
 var R=rhOf(p); if(!R)return null;
 var s=rhReplay(R.log,null).ses[sid]; if(!s)return null;
 return {sid:s.sid, at:s.at, executed:true, void:s.void, cooldown:s.cooldown, verify:s.verify, origin:s.origin,
  items:s.ids.map(function(id){var x=s.items[id]; return {id:id, nm:x.nm, state:x.state};})};}
function relHitState(p,sid,pat){
 var s=relHitSession(p,sid); if(!s)return null;
 for(var i=0;i<s.items.length;i++)if(s.items[i].id===pat)return s.items[i].state;
 return null;}
/* THE COUNT, the only one. hits is how many presented items, one per session
   and pattern, the person has marked a hit and not since changed; patterns is
   how many different patterns that covers; by is per pattern. A release that
   ran and was never judged adds a session and no hit. */
function relHitCount(p){
 var R=rhOf(p), out={hits:0, patterns:0, sessions:0, held:0, rejected:0, voided:0, by:{}};
 if(!R)return out;
 var rp=rhReplay(R.log,null);
 rp.order.forEach(function(sid){
  var s=rp.ses[sid];
  /* an undone release counts for nothing, its decisions included */
  if(s.void){out.voided++; return;}
  out.sessions++;
  s.ids.forEach(function(id){
   var st=s.items[id].state;
   if(st==='confirmed'){out.hits++; out.by[id]=(out.by[id]||0)+1;}
   else if(st==='held')out.held++;
   else if(st==='rejected')out.rejected++;});});
 out.patterns=Object.keys(out.by).length;
 return out;}
