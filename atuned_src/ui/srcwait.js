/* ============================================================
   THE WAIT HAS A CEILING, 1 January. His third talk: "It's like fucking 10
   seconds", then he turned it off and on. Every sentence that landed aborted
   the call in flight and started a new 9.5 second wait (srcModelAsk,
   srcModelInvalidate), a reply for an older turn was dropped with nothing said,
   and the nod refused every short question. Five short turns meant no sound at
   all until he stopped talking for a whole wait.

   ONE CLOCK PER THING HE SAID, not per call. It starts when the turn has
   landed and is never started again by more words, a second request or a
   dropped reply. The AI is the speaker (his words: "natural, not a script"):
   at SRC_WAIT_SOUND there is a small human sound, and the app's own line is
   said only when the AI is late (SRC_WAIT_LATE) or down. That line is one the
   app already had; nothing new is written here. A reply that arrives before
   the app's line is heard wins; after it, it is dropped. One speaker.

   NEVER WHILE THEY ARE STILL TALKING. Both waits also stand behind the pause
   CQ already reads off their words (cqPauseMs): a sentence left on "and" or
   "um" gets neither the sound nor the line until it has run out.

   "HELLO?" AND "ARE YOU THERE?" are answered at once from a clip already held,
   and the request in flight is left alone. Anything else said into the wait
   joins the waiting turn and is asked again once, on the same clock. Danger
   words never pass through here: every door below hands them back first.
   ============================================================ */
/* The clip is asked for a little early, so a 100 ms tick still has it heard by 1.5 s; the app's line is asked
   for with time for its voice to be made before 4 s. A request this young is asked again with the words added;
   an older one is kept, and its answer stands for the turn as it now reads. The line waits until near 6 s with the
   companion off as well, 1 January: at 4 s it beat an answer that was nearly back, and the person heard the
   app's own words where hers should have been. A second small sound near 4 s fills the gap. */
var SRC_WAIT_SOUND=1300, SRC_WAIT_LATE=4600, SRC_WAIT_YOUNG=1500;
/* with the companion on she is not beaten to it: a small sound only when her words are not back by about 1.5 s,
   a second near 4 s, and a line of the app's only when the call has failed (ui/srcfriend.js). The moment moves a
   little from turn to turn. */
function srcWaitWhen(at){return at+Math.round(Math.random()*350);}
/* four soft ones and no other, the one heard longest ago first and never the last one again. They used to rest
   for five turns each, and the joined runs of 1 January went quiet for six seconds once all were resting:
   a silence is worse than a sound heard twice. */
var SRC_FRIEND_SOFT=['Mm.','Yeah.','Hmm.','I\u2019m with you.'], SRC_SOFT_LOG=[];
function srcSoftPick(n,has){
 if(SRC_SOFT_LOG.length&&SRC_SOFT_LOG[SRC_SOFT_LOG.length-1].n>n)SRC_SOFT_LOG.length=0;
 var last=SRC_SOFT_LOG.length?SRC_SOFT_LOG[SRC_SOFT_LOG.length-1].l:'';
 var at=function(l){for(var i=SRC_SOFT_LOG.length-1;i>=0;i--)if(SRC_SOFT_LOG[i].l===l)return i; return -1;};
 var L=SRC_FRIEND_SOFT.filter(function(l){return l!==last&&(!has||has(l));}), old=Math.min.apply(null,L.map(at));
 L=L.filter(function(l){return at(l)===old;});
 return L.length?L[Math.floor(Math.random()*L.length)]:'';}
/* "Mm." is not one of the nod's lines, so its clip is held here, and made only with the companion on */
var SRC_MM={voice:'',clip:null,asking:false};
function srcMmWarm(){
 if(typeof friendOn!=='function'||!friendOn()||typeof authVoice!=='function'||srcVoiceWhyNot())return;
 var v=srcNodVoice(); if(SRC_MM.asking||SRC_MM.clip&&SRC_MM.voice===v)return;
 if(SRC_VOICE_STANDIN&&!(typeof window!=='undefined'&&window.SRC_NOD_STANDIN===true))return;
 SRC_MM.asking=true;
 authVoice('Mm.','peer_reflect',v).then(function(r){
  if(!r||!r.ok||!r.blob)return null;
  return r.blob.arrayBuffer().then(function(buf){
   return Promise.resolve(sndClipLead(buf.slice(0))).then(function(m){return m&&m.sound?{t:'Mm.',b:srcNodB64(buf),l:m.lead}:null;});});
 }).catch(function(){return null;}).then(function(x){
  SRC_MM.asking=false; if(x&&srcNodVoice()===v){SRC_MM.voice=v; SRC_MM.clip=srcNodMountOne(v,0,x);}});}
/* a pause this long that they then carried on from is how this person tells it: nothing of the app's own is said
   until a longer one has gone by */
var SRC_WAIT_TELL=1800, SRC_WAIT_MORE=800, SRC_WAIT_HOLD_MAX=5000;
var SRC_WAIT={on:false,u:null,t0:0,at:0,hold:0,sound:false,line:null,asked:false,t:0,here:-1};
function srcWaitVoice(){return !!(ST_WANT_LISTEN&&!STV.typed&&STV.chat);}
function srcWaitEnd(){SRC_WAIT.on=false; SRC_WAIT.line=null; clearInterval(SRC_WAIT.t); SRC_WAIT.t=0;}
/* a request has gone for this turn (srcModelAsk). A clock already running keeps its start. */
function srcWaitOpen(u){
 if(!u||!srcWaitVoice()||SRC_VENT||SRC_LISTEN_PAUSE||SRC_PASSED||stSafe())return;
 if(!SRC_WAIT.on){SRC_WAIT.on=true; SRC_WAIT.t0=SRC_WAIT.at=performance.now(); SRC_WAIT.hold=0; SRC_WAIT.sound=false; SRC_WAIT.again=false; SRC_WAIT.soundAt=srcWaitWhen(1450); SRC_WAIT.againAt=srcWaitWhen(3800); SRC_WAIT.asked=false; SRC_WAIT.line=null;}
 else if(SRC_WAIT.u!==u)SRC_WAIT.asked=false;
 SRC_WAIT.u=u;
 if(!SRC_WAIT.t)SRC_WAIT.t=setInterval(srcWaitTick,50);}
function srcWaitRow(){var r=SRC_CHAT[SRC_CHAT.length-1]; return r&&r.w==='src'&&r.mp?r:null;}
function srcWaitTick(){
 var W=SRC_WAIT;
 if(!W.on||!srcWaitVoice()||stSafe()||W.u!==srcLatestUserTurn()||performance.now()-W.t0>3*AUTH_TALK_WAIT_MS){srcWaitEnd(); return;}
 var now=performance.now(), t=now-W.t0, since=ST_SAID_AT?now-ST_SAID_AT:t;
 /* words still unsettled, or a voice started after the last of them */
 if(String(ST_LIVE||'').trim()||ST_EARS.pend||SRC_SPEECH_AT>ST_SAID_AT&&now-SRC_SPEECH_AT<CQ_PAUSE.open)return;
 var pause=cqPauseMs(W.u.t,{prev:srcCqLast()}), quiet=Math.max(pause,W.hold);
 var fr=typeof friendOn==='function'&&friendOn();
 /* hers only while her words are still not back */
 if(!W.sound&&t>=(fr?W.soundAt:SRC_WAIT_SOUND)&&(quiet<CQ_PAUSE.open||since>=quiet)&&(!fr||SRC_MODEL.pending)){W.sound=true; srcWaitSound();}
 /* late means the request is still out: a reply that has landed is on its way to the voice */
 if(W.sound&&!W.again&&!W.line&&t>=W.againAt&&since>=quiet&&SRC_MODEL.pending){W.again=true; srcWaitSound();}
 /* with the companion on no line of the app's is said while she is still out: saying it stopped the request, and
    "Pepper. Fourteen years old. I'm so sorry you lost her." was replaced with "I'm listening." (2 January) */
 if(!fr&&!W.line&&t>=SRC_WAIT_LATE&&since>=quiet&&SRC_MODEL.pending)srcWaitSay();}
/* A held silence after heavy words still ends in time for the line: with a wait on, the small sound is
   already filling it. until and the answer are Date.now() times (srcTakeBreath). */
function srcWaitBreath(u,until){
 return SRC_WAIT.on&&SRC_WAIT.u===u?Math.min(until,Date.now()+Math.max(0,SRC_WAIT_LATE-(performance.now()-SRC_WAIT.t0))):until;}
/* ---- the small sound ---- */
/* a clip already held, played through the nod's own seat so her next line waits for it and the
   microphone knows its words are hers (srcNodHeard) */
function srcWaitPlay(clip,line){
 if(!clip||SRC_VOICE.el||ST_HUSH||SRC_NOD.el)return false;
 var a=clip.a;
 SRC_NOD.said=line; SRC_NOD.at=performance.now(); SRC_NOD.endAt=0; SRC_NOD.el=a; SRC_NOD.react=false;
 var tk=SRC_MODEL.ticket;
 a.addEventListener('playing',function(){if(SRC_NOD.el===a&&tk)srcTimingMark('ackAudio',tk.timing);},{once:true});
 a.onended=function(){if(SRC_NOD.el===a){SRC_NOD.el=null;SRC_NOD.endAt=performance.now();} try{a.currentTime=clip.l;}catch(e){}};
 try{a.currentTime=clip.l;}catch(e){}
 var p; try{p=a.play();}catch(e){srcNodStop(); return false;}
 if(p&&p.catch)p.catch(function(){if(SRC_NOD.el===a)srcNodStop();});
 if(typeof talkLog==='function')talkLog('nod',{v:line});
 return true;}
function srcWaitNod(line){
 var k=SRC_NOD_LINES.indexOf(line);
 return k>=0&&SRC_NOD.clips&&SRC_NOD.voice===srcNodVoice()?SRC_NOD.clips[k]:null;}
/* the small ones in turn, the one said longest ago first and never the same twice running; after
   something that hurts, only the quiet ones */
var SRC_WAIT_SOFT=['Hmm.','I\u2019m with you.'];
function srcWaitSound(){
 if(SRC_VOICE.el||SRC_NOD.el||SRC_NOD.at>SRC_WAIT.t0&&!SRC_WAIT.again&&!(typeof friendOn==='function'&&friendOn()))return;
 if(typeof friendOn==='function'&&friendOn()){
  var n=SRC_CHAT.filter(function(r){return r.w==='me';}).length;
  var clipOf=function(l){return l==='Mm.'?SRC_MM.voice===srcNodVoice()&&SRC_MM.clip:l==='Hmm.'?SRC_REACT.voice===srcNodVoice()&&SRC_REACT.clips.ponder:srcWaitNod(l);};
  var l=srcSoftPick(n,function(x){return !!clipOf(x);});
  if(l&&srcWaitPlay(clipOf(l),l))SRC_SOFT_LOG.push({l:l,n:n});
  return;}
 var hmm=SRC_REACT.voice===srcNodVoice()&&SRC_REACT.clips.ponder;
 var list=(cqcHurts(SRC_WAIT.u.t)?SRC_WAIT_SOFT:['Hmm.','Yeah.','Right.','Okay.','I hear you.','Got it.','I\u2019m with you.']).map(function(l){return [l,l==='Hmm.'?hmm||null:srcWaitNod(l)];})
  .filter(function(x){return x[1];});
 var age=function(x){return SRC_NOD.log.lastIndexOf(x[0]);};
 var pick=list.filter(function(x){return x[0]!==SRC_NOD.said;}).sort(function(x,y){return age(x)-age(y);})[0];
 if(pick&&srcWaitPlay(pick[1],pick[0])){SRC_NOD.log.push(pick[0]); if(SRC_NOD.log.length>40)SRC_NOD.log.shift();}}
/* ---- the app's own line, late or down ---- */
/* Nothing new is written. A telling gets the device's own question about the thing it named
   (cqCompose); a question gets the honest no answer; the plain ones last. "Go on." is not in
   the list: said into a wait it reads as not having heard. */
function srcWaitLine(u){
 var ctx=srcTalkCtx({kind:'friend'}), hers=srcHersBefore(u), asked=srcAskedTurn(u.t), own='';
 if(!asked&&!srcAskOff())try{own=cqCompose(u.t,cqgSore(u.t),hers,hers.length,[]);}catch(e){own='';}
 var pool=(own?[own]:[]).concat(asked?[SRC_NO_ANSWER,SRC_LOST[1],SRC_LOST[0]]:
  (cqgSore(u.t)?SRC_STAND.sore:['I\u2019m listening.','Take your time.','Okay. Then what?']).concat(SRC_LOST[1],SRC_LOST[0]));
 if(srcAskOff())pool=pool.filter(function(l){return !/\?/.test(l);});
 var ok=pool.filter(function(l){return srcLineOk(l,ctx);});
 return ok.filter(function(l){return hers.indexOf(l)<0;})[0]||ok[0]||'';}
function srcWaitPut(row,line){row.tq=row.tq||row.q; row.q=row.stand=line; row.mCtx=srcTalkCtx({kind:'friend'});}
function srcWaitSay(){
 var W=SRC_WAIT, row=srcWaitRow(), line=row&&W.u?srcWaitLine(W.u):''; if(!line)return;
 srcWaitPut(row,line);
 var ticket=srcPeerVoiceTicket(row); if(!ticket)return;
 W.line=row;
 stSrcSpeak(line,{peerTicket:ticket,onPlay:function(){srcWaitTake(row);},
  /* not heard, because they spoke over it: it may be tried once they stop */
  onEnd:function(played){if(played)return; if(!SRC_MODEL.pending)row.mp=false; else if(W.on&&W.line===row)W.line=null;}});}
/* the app's line is being heard, so the request it stood in for is over */
function srcWaitTake(row){
 row.mp=false;
 if(SRC_MODEL.pending){if(SRC_MODEL.ticket)SRC_MODEL.ticket.taken=true; SRC_MODEL.pending.abort(); SRC_MODEL.pending=null;}
 srcModelReason('stale'); srcWaitEnd(); srcPaint();}
/* the request failed (srcModelLand). 'coming' when the app's line for this turn is already on its way.
   Otherwise the clock ends and the row's own line is chosen where it always was (srcStand): that one answers
   a loss or a hurt by what was said ("What was he like?"), and this file's plain list wrote over it. */
function srcWaitDown(row){
 if(!SRC_WAIT.on||SRC_WAIT.u!==srcLatestUserTurn())return '';
 if(SRC_WAIT.line===row)return 'coming';
 srcWaitEnd(); return '';}
/* ---- are you there ---- */
var SRC_HERE_SWEAR=/\b(?:what the (?:fuck|hell)|mother ?fuck(?:er)?|fucking|fuck|shit|god ?damn(?:it)?|damn|dude)\b/g,
    SRC_HERE_NAME=/\b(?:cq|c q|seaq|sea q|ac|a c)\b/g,
    SRC_HERE_FILL=/\b(?:hey|ok|okay|um|uh|so|like|yo|seriously|come on|please|man)\b/g,
    SRC_HERE_ASK=/^(?:hello|hi|(?:are |r )?(?:you|u) (?:still )?(?:there|here|listening|with me|awake|alive|on)|(?:still )?there|anything|can you hear me|do you hear me|what(?:'re| are) you doing|where (?:are you|did you go)|say something|talk to me)(?: |$)/;
/* the whole of the words is a check that she is there: 2 asks it outright, 1 is a bare hello */
function srcHere(v){
 var t=String(v||'').toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z' ]+/g,' ').replace(SRC_HERE_SWEAR,' ').replace(/\s+/g,' ').trim();
 var named=new RegExp(SRC_HERE_NAME.source).test(t), n=0, strong=false, m;
 t=t.replace(SRC_HERE_NAME,' ').replace(SRC_HERE_FILL,' ').replace(/\s+/g,' ').trim();
 while(t&&(m=SRC_HERE_ASK.exec(t))){n++; if(!/^h(?:i|ello) ?$/.test(m[0]))strong=true; t=t.slice(m[0].length).trim();}
 if(t||!n&&!named)return 0;
 return strong||named||n>1?2:1;}
var SRC_HERE_CLIPS=['I hear you.','I\u2019m with you.','Yeah.'];
/* true when the words were only that, and are answered. The request in flight is not touched. */
function srcWaitPresence(v){
 var k=srcHere(v); if(!k||!srcWaitVoice()||stSafe()||srcSafe(v)||srcSafe(ST_TEXT+' '+v))return false;
 /* a reply is owed: asked for, or its voice being made. The greeting's own voice being made is not one, and
    "Hi." said into it was answered with nothing at all */
 var waiting=!!(SRC_WAIT.on||SRC_MODEL.pending||SRC_VOICE.pendingAbort&&SRC_VOICE.pendingPeer);
 /* with nothing out, a hello or "can you hear me" has its own answer already (srcAct) */
 /* with the companion on, a hello is answered at once by the held clip and she takes the rest */
 if(!waiting&&!(typeof friendLive==='function'&&friendLive())&&(/hear me/i.test(v)||!srcSpokenTo()))return false;
 var line='';
 if(!SRC_VOICE.el&&!SRC_NOD.el){
  for(var i=1;i<=SRC_HERE_CLIPS.length;i++){var at=(SRC_WAIT.here+i)%SRC_HERE_CLIPS.length;
   if(srcWaitPlay(srcWaitNod(SRC_HERE_CLIPS[at]),SRC_HERE_CLIPS[at])){SRC_WAIT.here=at; line=SRC_HERE_CLIPS[at]; break;}}
  /* no clip yet on this device: said by the voice, unless a reply's own voice is already being made */
  if(!line&&!SRC_VOICE.pendingAbort){line='I\u2019m here.'; stSrcSpeak(line,{quiet:true,presence:true});}}
 if(typeof talkrHub==='function')talkrHub(v,line);
 if(typeof talkLog==='function')talkLog('here',{v:v,line:line});
 return true;}
/* ---- more words into the wait ---- */
/* True when they were joined to the waiting turn, the clock as it was. Asked again once, and only while the
   request is young: otherwise the answer on its way is kept, never thrown away for a few more words. */
function srcWaitJoin(v){
 var W=SRC_WAIT; v=String(v||'').trim();
 if(!W.on||!v||!SRC_MODEL.pending||!srcWaitRow())return false;
 /* the door reads these: they are a turn of their own, and the wait is over */
 if(srcSafe(v)||srcSafe(ST_TEXT+' '+v)){srcWaitEnd(); return false;}
 /* a request, a stop or a thing the page has its own answer for is not more of the telling */
 if(HUB.armed||HUB.story||hubIntent(v,{running:hubRunning(),topic:hubOnTopic()})||srcIntent(v)||srcAct(v)||lucHush(v))return false;
 var row=srcWaitRow();
 if(!srcTurnJoin(v))return false;
 var now=performance.now(), gap=now-W.at; W.at=now;
 if(gap>=SRC_WAIT_TELL)W.hold=Math.max(W.hold,Math.min(gap+SRC_WAIT_MORE,SRC_WAIT_HOLD_MAX));
 /* the app's line was being made and they had not finished: it is not said over them */
 if(W.line===row){row.q=row.tq||row.q; row.stand=''; W.line=null; srcVoiceCancelPending();}
 if(!W.asked&&now-W.t0<SRC_WAIT_YOUNG){W.asked=true; row.mTail=SRC_LEFTOVER_MAX; srcTurnReask(1);}
 else if(SRC_MODEL.ticket&&SRC_MODEL.ticket.key===row.key)SRC_MODEL.ticket.text=ST_TEXT;
 stRenderKeep(); return true;}
