/* ============================================================
   THREADS. The question bank, pulled into Source AI's conversation, 19
   December. Pure and host free: no document, no storage, no network.

   DECISIONS.md, "The questions are called threads" and its "Added, 19
   December" paragraph, his words: "Find something interesting that sounds
   like the sniffer is detecting something. We pull on it and see where it
   goes. If it goes nowhere, or the user doesn't want to talk about it, then
   we let the user have control." And: "We don't hammer a person with
   threads. It's a very natural conversation. If it starts to veer, then we
   look for another thread."

   A thread is one row of QBANK (engine/data/qbank.js) and its followup.

   ONE CALL A TURN. threadStep(state, turns, o) takes the session's state
   (threadNew() for a new conversation), the person's own turns so far,
   oldest first, and what the page knows about this turn, and returns
   {state, line, id, step, kind, why}. state is a new object: the one passed
   in is never changed. line is '' on most turns, which is the point.
     kind  pull    a new thread, its first question
           follow  the thread's followup, after an answer that went somewhere
           done    the thread ran its course, nothing asked
           drop    the person said no, or it went nowhere, or the talk
                   veered; never asked again this session
           none    plain conversation
   A repaint of the same turn (same count, same last text) returns the same
   answer, so the page may call this on every paint. A revised last turn is
   read again from the state before it.

   WHEN A THREAD IS PULLED, all of:
     the listening caught something in the last turn (threadHeard) that a
       thread listens for, scoring THREAD_MIN or more: a Law counts
       QBANK_WEIGHT.law, an axis, a saboteur or a seat one each. So a Law
       alone pulls, and anything else needs two things heard together. A
       false pull asks a person about something they did not say, which
       costs more than a thread never asked, so the bar is set for precision
     no thread is open (never two at once)
     THREAD_GAP turns since the last thread ended, was dropped or was
       pulled, and at least THREAD_FIRST turns into the conversation
     not a vent, a safety turn, listen only, a pass or a skip, not a talk
       act (a hello, a "can you hear me"), not while another question owns
       the turn, not while the person is mid answer, and not on the turn
       after a no
     the first thread of a session is a light one; a deep one only after a
       thread the person answered in more than THREAD_SAID words
   The pick is the highest scoring thread not asked or dropped this session,
   the stage the turn is talking about (work, school, home) breaking a tie,
   then the bank's own order. Never from a queue: only from what was heard.

   THE CASUAL FORM FIRST. The direct form only once the person has gone
   there in their own words: they said the family word it uses, or two of
   its words the casual form does not have. Every line is read through
   srcVetLine with the session's own words, and a line it holds is never
   returned: the direct form falls back to the casual, a held casual form
   means that thread is not pulled.

   WHAT IS HEARD, AND WHAT IS NOT. threadHeard reads the turn through the
   sniffer's own readers, parseStory, sniffAxes, sniffSaboteurs and
   sniffLaws, and returns probe tags in QBANK's own spelling (law:Truth,
   axis:Fear, sab:Pleaser, seat:Root). Archetypes, parent archetypes,
   Inferno circles, sins and limiters are listened for by the bank and are
   not read by any sniffer today, so they never pull a thread on their own;
   they only add to a thread's score once a Law, axis, saboteur or seat
   is heard. Nothing heard is ever said: the tags are the detector's.
   ============================================================ */
var THREAD_GAP=4, THREAD_FIRST=2, THREAD_MIN=2, THREAD_SAID=4;
/* an axis, and the saboteur read from the axes, are second order and noisy,
   so only the strongest of each is taken, and only over these floors. A Law
   is a cue the person's own words carry, so any Law read counts. */
var THREAD_AXIS_MIN=5, THREAD_SAB_MIN=0.5;
var THREAD_HEARD_KINDS=['law','axis','sab','seat'];
/* the person's no to the thread. These anywhere in the turn: "I don't want
   to disappoint them" is an answer, so the wants are read with what follows */
var THREAD_NO=['rather not','dont want to talk','do not want to talk','dont wanna talk','dont want to get into',
 'dont want to go there','not going there','not talking about','next question','none of your','change the subject',
 'lets talk about something else','can we not'];
/* and these only in a short turn, where they are the whole of it: "I pass
   the time with games" and "I want to move on from that job" are answers */
var THREAD_NO_SHORT=['skip','skip it','pass','move on','moving on','drop it','leave it','not now','no thanks','not that'];
var THREAD_SHORT=6;
/* a short turn that opens on one of these is a no as well */
var THREAD_NO_OPEN=['no','nah','nope','not really','never mind','nevermind'];
/* it went nowhere */
var THREAD_BLANK=['i dont know','i do not know','dont know','dunno','idk','not sure','no idea','cant remember',
 'can not remember','cannot remember','dont remember','do not remember','nothing really','nothing','no clue','hard to say'];
/* the talk moved: a marker at the start of the turn */
var THREAD_VEER=['anyway','anyways','anyhow','something else','other thing','by the way','on another note',
 'speaking of','back to','different topic','totally different','unrelated'];
/* an answer: a turn that opens on one of these is answering the question */
var THREAD_YES=['yeah','yes','yep','yup','sure','kind of','kinda','sort of','definitely','i did','i was','i used to',
 'probably','maybe','i think','there was','there is','it was'];
/* the stage a turn is talking about, read off its own words */
var THREAD_STAGE={
 child:['kid','kids','child','childhood','little','young','younger','school','growing','grew','mom','dad','mum','toys'],
 preteen:['middle school','eleven','twelve','thirteen','kid','school','friends'],
 teen:['teen','teens','teenager','teenage','high school','sixteen','seventeen','fifteen','school'],
 young_adult:['college','university','twenties','moved out','first job','roommate','dorm'],
 professional:['work','job','boss','office','career','colleague','coworker','coworkers','manager','client','clients','meeting','shift'],
 religious:['church','god','faith','pray','prayer','religion','belief','believe','temple','mosque','spiritual'],
 now:['today','tonight','week','lately','these days','right now','this morning','yesterday'],
 ancestry:['mom','dad','mum','mother','father','parents','parent','family','grandparents','grandma','grandpa','raised','home','house']};
/* family words the line check holds until the person says them (srcVetLine
   points 6 and 17), so a direct form that uses one waits for the person */
var THREAD_FAMILY=['mom','mum','dad','mother','father','parents','parent','family','grandparents'];
var THREAD_STOP=['what','when','where','which','with','that','this','there','they','them','then','than','your','yours',
 'have','were','would','could','should','about','still','ever','last','time','been','does','doing','what','some',
 'thing','things','much','more','most','just','like','into','from','will','want','after','before','other','only',
 'very','know','tell','said','says','make','made','kind','sort','really'];

function threadNorm(t){return ' '+String(t==null?'':t).toLowerCase().replace(/[\u2018\u2019']/g,'')
 .replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()+' ';}
function threadHas(n,list){return list.filter(function(w){return n.indexOf(' '+w+' ')>=0;});}
function threadOpens(n,list){return list.some(function(w){return n.indexOf(' '+w+' ')===0;});}
function threadWords(n){return n.trim()?n.trim().split(' '):[];}
function threadContent(t){var out=[]; threadWords(threadNorm(t)).forEach(function(w){
 if(w.length>=4&&THREAD_STOP.indexOf(w)<0&&out.indexOf(w)<0)out.push(w);}); return out;}

function threadNew(){return {n:0, key:'', cur:null, last:-99, noAt:-99, deep:false, asked:[], dropped:[], said:[], prev:null, out:null};}

/* WHAT THE LISTENING CAUGHT IN ONE TURN, as QBANK probe tags. Pure. */
function threadHeard(text){
 var t=String(text==null?'':text); if(!t.trim())return [];
 var out=[], add=function(x){if(out.indexOf(x)<0)out.push(x);};
 var laws=sniffLaws(t)||[];
 laws.forEach(function(l){if(l&&l.law&&l.score>0)add('law:'+l.law);});
 var p=parseStory(t), axes=sniffAxes(p)||[];
 var top=axes.slice().sort(function(a,b){return b.shadow-a.shadow;})[0];
 if(top&&top.shadow>=THREAD_AXIS_MIN)add('axis:'+top.axis);
 var sab=(top&&top.shadow>=THREAD_AXIS_MIN?sniffSaboteurs(axes):[])[0];
 if(sab&&sab.confidence>=THREAD_SAB_MIN)add('sab:'+sab.name);
 (p.imprints||[]).forEach(function(im){if(im.band)add('seat:'+im.band);});
 return out;}

/* the stage the turn is about, or '' */
function threadStageOf(text){
 var n=threadNorm(text), best='', bn=0;
 QBANK_STAGE.forEach(function(s){var k=threadHas(n,THREAD_STAGE[s]||[]).length; if(k>bn){bn=k; best=s;}});
 return best;}

/* HOW THE ANSWER TO AN OPEN THREAD WENT. Pure. q is the row, asked the line
   that was said, t the person's answer. 'no', 'nowhere', 'veer' or 'on'. */
function threadIsNo(t){
 var n=threadNorm(t), k=threadWords(n).length;
 return threadHas(n,THREAD_NO).length>0||(k<=THREAD_SHORT&&threadHas(n,THREAD_NO_SHORT).length>0)||
  (k<=4&&threadOpens(n,THREAD_NO_OPEN));}
function threadAnswer(q,asked,t){
 var n=threadNorm(t), ws=threadWords(n);
 if(threadIsNo(t))return 'no';
 if(!ws.length||ws.length<=2)return 'nowhere';
 if(ws.length<=8&&threadHas(n,THREAD_BLANK).length)return 'nowhere';
 if(threadOpens(n,THREAD_VEER))return 'veer';
 if(threadOpens(n,THREAD_YES))return 'on';
 /* on topic when it shares a word with what was asked, says the stage the
    thread asks about, or is heard for something the thread listens for */
 var c=threadContent(t), qa=threadContent(asked);
 if(c.some(function(w){return qa.indexOf(w)>=0;}))return 'on';
 if(threadHas(n,THREAD_STAGE[q.stage]||[]).length)return 'on';
 var h=threadHeard(t);
 if(h.some(function(x){return q.probes.indexOf(x)>=0;}))return 'on';
 /* a long answer about something else, with something new heard in it, is
    the talk moving; a long answer with nothing heard is still an answer */
 return h.length&&ws.length>=8?'veer':'on';}

/* has the person gone where the direct form goes, in their own words */
function threadWentThere(q,turns){
 var all=threadNorm((turns||[]).join(' '));
 var fam=threadHas(threadNorm(q.direct),THREAD_FAMILY);
 if(fam.length)return fam.every(function(w){return all.indexOf(' '+w+' ')>=0;});
 var cas=threadContent(q.text), own=threadContent(q.direct).filter(function(w){return cas.indexOf(w)<0;});
 return own.filter(function(w){return all.indexOf(' '+w+' ')>=0;}).length>=2;}

/* the line check, against the session's own words and the newest turn */
function threadVet(line,turns,o){
 if(!line)return false;
 var said=(turns||[]).join(' '), last=(turns||[]).slice(-1)[0]||'';
 var ctx={text:said, ledger:evLedger(said,[],{}), kind:'talk', asked:(o&&o.asked)||[], last:last};
 if(!srcVetLine(line,ctx).ok)return false;
 return !(o&&typeof o.vet==='function')||!!o.vet(line);}

/* THE PICK. Pure. Returns {q, line, score} or null. */
function threadPick(state,turns,o){
 o=o||{};
 var last=(turns||[]).slice(-1)[0]||'', heard=o.heard||threadHeard(last);
 if(!heard.some(function(x){return THREAD_HEARD_KINDS.indexOf(x.split(':')[0])>=0;}))return null;
 var stage=threadStageOf(last), best=[];
 QBANK.forEach(function(q,i){
  if(state.asked.indexOf(q.id)>=0||state.dropped.indexOf(q.id)>=0)return;
  if(q.depth!=='light'&&!state.deep)return;
  var s=0; q.probes.forEach(function(p){if(heard.indexOf(p)>=0)s+=QBANK_WEIGHT[p.split(':')[0]]||1;});
  if(s<THREAD_MIN)return;
  best.push({q:q, score:s, at:(stage&&q.stage===stage)?1:0, i:i});});
 best.sort(function(a,b){return b.score-a.score||b.at-a.at||a.i-b.i;});
 for(var k=0;k<best.length;k++){
  var q=best[k].q, line='';
  if(threadWentThere(q,turns)&&threadVet(q.direct,turns,o))line=q.direct;
  else if(threadVet(q.text,turns,o))line=q.text;
  if(line)return {q:q, line:line, score:best[k].score};}
 return null;}

function threadQuiet(o,last){
 return !!(o.safe||o.vent||o.listen||o.passed||o.skip||o.act||o.ask||o.model||
  (typeof srcSafe==='function'&&srcSafe(last)));}
/* the person has not finished: the page says the voice is still capturing,
   or the words stop on a comma or a joining word */
function threadMid(o,last){
 if(o.mid)return true;
 var s=String(last||'').trim();
 if(/[,;:]$|\.\.\.$|\u2026$/.test(s))return true;
 return /\b(and|but|so|because|or|then|like|um|uh)$/i.test(s);}

function threadOut(st,kind,line,q,step,why){
 st.out={kind:kind, line:line||'', id:q?q.id:'', step:step||0, why:why||''};
 return {state:st, kind:kind, line:line||'', id:q?q.id:'', step:step||0, why:why||''};}
function threadCopy(s){return {n:s.n, key:s.key, cur:s.cur?{id:s.cur.id, step:s.cur.step, line:s.cur.line, at:s.cur.at}:null,
 last:s.last, noAt:s.noAt, deep:s.deep, asked:s.asked.slice(), dropped:s.dropped.slice(), said:s.said.slice(), prev:s.prev, out:s.out};}
function threadRow(id){for(var i=0;i<QBANK.length;i++)if(QBANK[i].id===id)return QBANK[i]; return null;}

/* ONE TURN. Pure. See the head of this file. o: {safe, vent, listen,
   passed, skip, act, ask, model, mid, lastQ, vet, asked, heard}. lastQ is
   true when Source AI's own last line was a question: nothing is asked on
   that turn, so two questions never run back to back. model is a turn
   the written-reply model's recovery route writes whole: no thread is
   pulled into it and an open one closes */
function threadStep(state,turns,o){
 o=o||{}; state=state||threadNew(); turns=(turns||[]).map(function(t){return String(t==null?'':t);});
 var n=turns.length, last=n?turns[n-1]:'', key=n+'|'+last;
 if(n===state.n&&key===state.key&&state.out)
  return {state:state, kind:state.out.kind, line:state.out.line, id:state.out.id, step:state.out.step, why:state.out.why};
 /* the same turn revised, or the conversation cut back: read again from
    the state before it, keeping what was asked and dropped */
 var base=state;
 if(n===state.n&&state.prev)base=state.prev;
 else if(n<state.n){base=threadNew(); base.asked=state.asked.slice(); base.dropped=state.dropped.slice();
  base.last=-99;}
 var st=threadCopy(base); st.prev=base; st.n=n; st.key=key;
 if(!n)return threadOut(st,'none','',null,0,'nothing said yet');
 var nl=threadNorm(last), said=threadWords(nl).length;
 var isNo=threadIsNo(last)||!!o.skip||!!o.passed;
 var cur=st.cur?threadRow(st.cur.id):null;

 /* a thread is open and this is the answer to it */
 if(cur){
  /* a no, a pass, a vent, a safety turn or listen only lets go at once */
  if(isNo||o.passed||o.safe||o.vent||o.listen||(typeof srcSafe==='function'&&srcSafe(last))){
   st.dropped.push(cur.id); st.cur=null; st.last=n; if(isNo||o.passed)st.noAt=n;
   return threadOut(st,'drop','',cur,0,isNo||o.passed?'no':'quiet');}
  /* another question owns the turn: the thread has had its answer */
  if(o.ask||o.model){st.cur=null; st.last=n; return threadOut(st,'done','',cur,0,o.model?'the model owns the turn':'another question');}
  /* a hello or a "what do you mean", or the person still talking: held */
  if(o.act||threadMid(o,last))return threadOut(st,'none','',cur,st.cur.step,o.act?'a talk act':'mid answer');
  /* after the followup the thread has run its course whatever the answer
     was: the person leads from here, and the row is already never asked
     again because it is in asked */
  if(st.cur.step>0){st.cur=null; st.last=n; return threadOut(st,'done','',cur,0,'answered');}
  var how=threadAnswer(cur,st.cur.line,last);
  if(how!=='on'){
   st.dropped.push(cur.id); st.cur=null; st.last=n; if(how==='no')st.noAt=n;
   return threadOut(st,'drop','',cur,0,how);}
  if(said>THREAD_SAID)st.deep=true;
  /* Source AI's own last line was a question: two in a row is an
     interview, so this turn is listened to and the followup waits for the
     next turn the person stays on it */
  if(o.lastQ)return threadOut(st,'none','',cur,0,'heard, one question at a time');
  if(cur.followup&&threadVet(cur.followup,turns,o)){
   st.cur.step=1; st.cur.line=cur.followup; st.cur.at=n; st.last=n; st.said.push(cur.followup);
   return threadOut(st,'follow',cur.followup,cur,1,'answered');}
  st.cur=null; st.last=n;
  return threadOut(st,'done','',cur,0,'answered');}

 if(isNo){st.noAt=n; return threadOut(st,'none','',null,0,'a no');}
 if(threadQuiet(o,last))return threadOut(st,'none','',null,0,'quiet');
 if(threadMid(o,last))return threadOut(st,'none','',null,0,'mid answer');
 if(o.lastQ)return threadOut(st,'none','',null,0,'after a question');
 if(n<THREAD_FIRST)return threadOut(st,'none','',null,0,'too early');
 if(n-st.last<THREAD_GAP)return threadOut(st,'none','',null,0,'cadence');
 if(n-st.noAt<2)return threadOut(st,'none','',null,0,'after a no');
 var pick=threadPick(st,turns,o);
 if(!pick)return threadOut(st,'none','',null,0,'nothing heard');
 st.asked.push(pick.q.id); st.said.push(pick.line);
 st.cur={id:pick.q.id, step:0, line:pick.line, at:n}; st.last=n;
 return threadOut(st,'pull',pick.line,pick.q,0,'heard');}
