/* ============================================================
   SOURCE AI TALKS ABOUT WHAT THE INSIGHT PANEL HOLDS. The owner, 17
   November: "the insight panel is source ai's translation of whats
   selected. i want this to be an audio button too. if i press it, i can
   talk to source ai about the parent and children and how it works through
   me and run a protocol to release it."

   The first build put one button on the Reading row of the old per-tier
   stack rail (stkWellHtml, railStack, railStkKids/railStkParent,
   insightSay, all in the old ui/ui.js). The insight-rail unnesting, 18
   November ("Let's unnest them"), removed that stack outright: six flat
   levels of bars with no per-tier summary left for the button to sit on.
   tests/functional.js stopped calling the gate the same day, reproduced:
   #stksay never exists, so a press on it is a timeout, not a refusal.

   THE REAL DECISION LANDED 1 December, below, "THE FIELD'S TALK": the
   button moved to the ring already in the Insight panel's corner,
   #sumhello, and reads the panel's actual current selection instead of a
   row's own pin. That is the one, current, shipped implementation; this
   comment used to describe the retired row button as if it still ran.
   stkSayPress, stkSaySafe, stkSayNow, stkSayLine and the other row-button
   functions, and tests/stksay.js, which deliberately kept them as "the
   record of what the button is meant to do" pending that decision, are
   gone now that the decision is made, built and tested (tests/sumtalk.js).

   SCOPED, AND NAMED SO. DECISIONS.md, 10 November, "No two-way chat,
   anywhere, including the voice," is overridden by this request for this
   one control only, and is recorded there on this date. The Journal is
   unchanged.

   THIS IS NOT THE JOURNAL'S CONVERSATION, on purpose. Talk here is talk
   about a pattern or a selection, not the person's story: filing it through
   srcTurnCommit would put it in ST_TEXT, re-parse it, charge the field and
   keep it at Commit. So this recogniser has its own onresult, it never
   writes ST_TEXT or SRC_CHAT, and the Journal's Talk is stopped first so
   only one recogniser ever holds the microphone (stkSayJournalOff, and
   stMic cuts this one on its own press).

   THE SAFETY DOOR COMES FIRST. While stSafe() stands the control speaks the
   one line the Journal's voice speaks (srcSayNow, which reads CRISIS_SAY)
   and nothing else: no reading, no release, no microphone after it. The
   control is never greyed or hidden for it. Emmy's 17 October ruling holds,
   nothing escalates: the look is the same.

   ONE SPELLING, ONE SENTENCE. A name the voice would read badly, a + or a /
   between two parts, is made plain once, in stkSayWord, and the plain form
   is the one shown too.

   THE STATE LIVES HERE AND NEVER IN THE DOM. railInsight rewrites the
   panel's whole innerHTML on every render, so a control that kept its own
   phase in an attribute would reset to idle mid sentence. STK_SAY is read
   back on every render instead.
   ============================================================ */
var STK_SAY={key:'', phase:'idle', seq:0, vseq:0, playing:false, line:'', live:'', rec:null, t:0, sentAt:0};
/* WHAT THE PRESS SAYS WHILE THE VOICE IS BEING MADE, 20 December, CQ felt
   speed. Measured against a stand-in server that holds the synthesis for
   2 s: a press on the Field's pill wrote nothing to the status line for the
   whole wait, and a second press in that window cut the request off with
   nothing said either, which reads as the button not working and is what an
   impatient thumb does next. The pill's own look (data-fsay) waits for the
   design thread (shell/head.html is theirs), so the status channel carries
   it until then. Both lines are said only for this talk, never under the
   safety door (nothing escalates, Emmy's 17 October ruling), and the
   "getting ready" line is taken down when the first audio plays, but only if
   it is still the line on screen, so it never removes someone else's. */
var FSAY_WAIT_SAY='SeaQ is getting ready to speak.';
var FSAY_BUSY_SAY='Still getting ready. Press again once it speaks to stop it.';
/* a second press inside this long of a request going out, with no audio yet,
   is the same press said twice and is told so; after it a press stops, and
   says it stopped, so a request that never answers is never uncancellable */
var FSAY_FLIGHT_MS=8000;
function fieldSayStatusIs(msg){
 var e=document.getElementById('status'); return !!e&&e.textContent===msg;}
/* how long listening waits with nothing heard before it closes, quietly,
   because nothing failed. THE HARNESS SEAM: a gate sets window.STKSAY_WAIT_MS
   before the page loads to shorten it, read once here the way PW_PAY_SEAM is
   (ui/paywall.js). It can only shorten: a value at or above the ceiling, or
   none, leaves the ceiling, so nothing can hold the microphone open longer
   than this file says. The gate that uses it is tests/stksay.js, group N3. */
var STK_SAY_WAIT_MAX=12000;
var STK_SAY_WAIT=(function(){
 var s=(typeof window!=='undefined')?+window.STKSAY_WAIT_MS:0;
 return s>0&&s<STK_SAY_WAIT_MAX?s:STK_SAY_WAIT_MAX;})();
/* THE NAME AS A LINE SAYS IT. A complex is named for its two parts with a +
   and a super complex with a /, and a voice reads neither well. "with" is
   plain, it is not "and". */
function stkSayWord(nm){ return String(nm).replace(/ [+\/] /g,' with '); }
function stkSayList(a){
 if(a.length<2)return a.join('');
 if(a.length>3)return a.slice(0,3).join(', ')+' and '+(a.length-3)+' more';
 return a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
function stkSayCanHear(){
 return !!(window.SpeechRecognition||window.webkitSpeechRecognition)
  &&!(typeof isSecureContext!=='undefined'&&!isSecureContext);}
/* A named request is a complete question about one registered relation.
   Never choose a pattern from a substring, unordered words or a negation. */
function stkSayNamedTarget(text,cascade){
 if(!cascade||typeof text!=='string')return null;
 var q=stkSayWords(text), m=/^(?:tell me about |explain |what is |what does )(.+?)(?: mean)?$/.exec(q);
 var name=m?m[1]:q;
 if(!name)return null;
 var hits=[].concat(cascade.ancestors||[],cascade.descendants||[]).filter(function(n){
  return n&&typeof n.nm==='string'&&
   (stkSayWords(n.nm)===name||stkSayWords(stkSayWord(n.nm))===name);
 });
 return hits.length===1?hits[0]:null;
}
/* THE ONE SCOPED RESPONSE DOOR the Field's talk reads from (fieldSayHeard,
   below). A named request may read only a uniquely related, currently
   permitted selection. The actual child page, not a phrase matcher,
   supplies its words. */
function stkSayScopedAnswer(sel,r,text){
 if(stSafe())return null;
 var graph=fieldSayGraph(r), options=Object.assign({},insCtx(),
  {addresses:W,graphRecord:r.rec,upper:true});
 var context=insightConversationContext(sel,r,graph,options);
 var answer=srcConversationRoute('insight',text,{context:context,safe:stSafe()}).answer;
 if(answer)return answer;
 var target=stkSayNamedTarget(text,context&&context.cascade);
 if(!target||!fieldSayAllowed(target)||stSafe())return null;
 var child=insightConversationContext(target,r,graph,options);
 return srcConversationRoute('insight','what is it',{context:child,safe:stSafe()}).answer;
}

/* THE PER-SESSION FUNNEL, in the browser store under source.say and never
   in the record: where people stop between the card opening and Release. */
function stkSayNote(k){
 try{ var s=JSON.parse(localStorage.getItem('source.say')||'{}')||{};
  s[k]=(+s[k]||0)+1; localStorage.setItem('source.say',JSON.stringify(s)); }catch(e){}}


function stkSayPaint(){
 fieldSayHelloPaint();}
/* STOP EVERYTHING THIS BUTTON STARTED, and nothing it did not. The number
   moves first, so a voice or a recogniser still on its way answers a press
   that is already over and is dropped. */
function stkSayCut(){
 if(STK_SAY.phase==='idle'&&!STK_SAY.rec)return false;
 STK_SAY.seq++; clearTimeout(STK_SAY.t);
 if(STK_SAY.stop){try{STK_SAY.stop.abort();}catch(e){} STK_SAY.stop=null;}
 var x=STK_SAY.rec; STK_SAY.rec=null;
 if(x){ x.onresult=x.onend=x.onerror=null; try{ if(typeof x.abort==='function')x.abort(); else x.stop(); }catch(e){} }
 /* the voice is cut only while it is still this button's line: when another
    line has gone out since (SRC_VOICE.seq moved past vseq), that line is the
    Journal's or the intro's and is not ours to stop, and cutting it here, which
    the first cut did, silenced a line this button had only been talked over by */
 if(STK_SAY.phase==='speak'&&STK_SAY.vseq===SRC_VOICE.seq)srcVoiceCut();
 STK_SAY.phase='idle'; STK_SAY.playing=false; STK_SAY.live='';
 /* THE SELECTION HARMONIC COMES BACK, 4 December, slice D (R25, and insharm.js's
    own hook). This button's talk is over, by a press, a stop, an error or the
    pattern leaving the reading, every path through this one function, so this
    is the one place to let the hum back up. insHarmDuck re-reads the latest
    focus itself, so whatever changed while this was speaking is what returns. */
 if(typeof sndHarmSync==='function')sndHarmSync();
 return true;}
function stkSayIdle(){ stkSayCut(); STK_SAY.line=''; STK_SAY.mode=''; STK_SAY.fscope=null; STK_SAY.fsel=null; STK_SAY.law=''; STK_SAY.quest=''; stkSayPaint(); }
/* the Journal's Talk, stopped through its own stop path, so one recogniser */
function stkSayJournalOff(){
 if(!(ST_LISTEN||ST_WANT_LISTEN))return;
 ST_WANT_LISTEN=false;
 try{ if(ST_REC)ST_REC.stop(); }catch(e){}
 ST_LISTEN=false; ST_LISTEN_T0=null; ST_LIVE='';
 try{ if(typeof stRender==='function')stRender(); }catch(e){}}

/* A LIST OF LINES IS SAID IN ORDER, ONE REQUEST EACH, 1 December, for the
   Field's talk below: a page of the Insight reading can run past the 600
   characters the voice server takes at once, so it goes out as sentences
   packed under that (fieldSayChunks), each one after the last has played,
   and the microphone opens only after the final one. A single line is a
   list of one and runs exactly as it did. */
function stkSaySpeak(line,listen,ctx,force){
 var lines=[].concat(line), seq=++STK_SAY.seq;
 if(STK_SAY.mode==='field'){
  seaqHereSaid(lines,force,ctx);
  /* no voice here: it is read, and the talk stays pointed for what is typed */
  if(srcVoiceWhyNot()){ STK_SAY.phase='idle'; STK_SAY.playing=false; stkSayPaint(); return; }}
 STK_SAY.phase='speak'; STK_SAY.line=lines.join(' '); STK_SAY.live=''; STK_SAY.playing=false;
 /* THE SELECTION HARMONIC FADES UNDER SPEECH, 4 December, slice D of the
    owner's brief (R25): this is the one door every line this button says goes
    through, the well's and the Field's talk alike, and listening afterward
    never leaves this phase either, so one call here covers speaking and
    listening both. insHarmDuck is insharm.js's own hook (slice C); it takes
    the hum down on its own fast curve and nothing here waits for it. */
 if(typeof sndHarmSync==='function')sndHarmSync();
 stkSayPaint();
 STK_SAY.sentAt=performance.now();
 if(STK_SAY.mode==='field'&&!stSafe())status(FSAY_WAIT_SAY);
 (function one(i){
  if(seq!==STK_SAY.seq)return;
  if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){ stkSayIdle(); return; }
  /* the number stSrcSpeak is about to take. Any other line that goes out
     after this one moves it, and then this line was talked over, not
     finished, so the microphone does not open under it */
  var vseq=SRC_VOICE.seq+1; STK_SAY.vseq=vseq;
  var now=String(lines[i]); if(!now){ if(listen&&stkSayCanHear())stkSayListen(seq); else stkSayIdle(); return; }
  stSrcSpeak(now,{kind:'reading',modelContext:ctx||undefined,force:!!force,
   onPlay:function(){ if(seq!==STK_SAY.seq)return; if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){stkSayIdle();return;} STK_SAY.playing=true; stkSayNote('spoke'); if(fieldSayStatusIs(FSAY_WAIT_SAY)||fieldSayStatusIs(FSAY_BUSY_SAY))status(''); stkSayPaint(); },
   onEnd:function(played){
    if(seq!==STK_SAY.seq)return;
    if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){ stkSayIdle(); return; }
    if(!played){ if(SRC_VOICE.fail)stkSayNote('fail'+SRC_VOICE.fail); stkSayIdle(); return; }
    if(i+1<lines.length&&vseq===SRC_VOICE.seq){ one(i+1); return; }
    if(listen&&vseq===SRC_VOICE.seq&&stkSayCanHear())stkSayListen(seq); else stkSayIdle(); }});})(0);}
function stkSayListen(seq){
 if(seq!==STK_SAY.seq||!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){stkSayIdle();return;}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition, rec;
 /* no Hear button has existed on this surface since the ring took the
    press (#sumhello, ui/inforail.js), so these name none, 18 December, and
    the shared microphone lines (stMicLine) are given none from here */
 try{ rec=new SR(); }catch(e){ stkSayIdle(); status('Recording could not start. Try again.','fail'); return; }
 rec.continuous=true; rec.interimResults=true; rec.lang='en-US';
 var done={};
 /* THE QUIET CLOSE SAYS SO, 20 December. After STK_SAY_WAIT with nothing
    heard the microphone closed and the pill went idle with no word, which
    on a surface with no visible pill state is a microphone that switched
    itself off unexplained (measured: 12,000 ms, then nothing). Nothing
    failed, so it is a plain line and not a refusal. */
 var wait=function(){ clearTimeout(STK_SAY.t); STK_SAY.t=setTimeout(function(){ if(seq!==STK_SAY.seq)return;
  stkSayIdle(); status('Nothing heard, so the microphone is off. Press to talk again.'); },STK_SAY_WAIT); };
 /* by index, never by text, the ST_REC_DONE rule: a browser that reports a
    final twice must not be answered twice */
 rec.onresult=function(e){ if(seq!==STK_SAY.seq)return;
  if(!fieldSayCurrent()){ stkSayIdle(); return; }
  var fin='',live='';
  for(var i=e.resultIndex;i<e.results.length;i++){
   var t=e.results[i][0].transcript;
   if(e.results[i].isFinal){ if(done[i])continue; done[i]=1; fin+=t; } else live+=t;}
  wait();
  if(fin.trim()){ stkSayHeard(fin); return; }
  STK_SAY.live=live; stkSayPaint();};
 rec.onerror=function(e){ if(seq!==STK_SAY.seq)return; var code=(e&&e.error)||'unknown';
  if(code==='no-speech'||code==='aborted')return;
  stkSayIdle(); stMicSay(code);};
 /* the browser ends a continuous recording on its own; while the button
    still says Listening that end is the browser's, so it starts again */
 rec.onend=function(){ if(seq!==STK_SAY.seq||STK_SAY.rec!==rec)return;
  if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){ stkSayIdle(); return; }
  try{ rec.start(); }catch(e){ stkSayIdle(); }};
 STK_SAY.phase='listen'; STK_SAY.live=''; STK_SAY.rec=rec;
 try{ rec.start(); }catch(e){ STK_SAY.rec=null; stkSayIdle(); status('Recording could not start. Try again.','fail'); return; }
 stkSayNote('listened'); wait(); stkSayPaint();}
/* A COMMAND IS THE WHOLE UTTERANCE, NOT A WORD IN IT. The first cut looked
   for stop and release anywhere in the sentence, and measured on the real
   build "I don't want to release it yet" opened the release card and "why
   can't I stop controlling everything" ended the conversation with no reply.
   So, narrowly:
     stop     an entire recognized stop command
     release  an entire explicit release or run command; a question or a
              statement mentioning release is never a command
   Everything else goes on to the names and the questions, and what nothing
   matches gets the one fixed line. A missed command costs that line, a
   mistaken one costs the person their place, so the rule leans to the miss.
   Pure, so a gate can put a table of sentences through it. */
var STK_SAY_STOP=/^(?:(?:ok|okay|please|now) )?(?:stop(?: it| please| talking(?: about it)?)?|that's all|that is all|nothing else|no thanks)$/;
var STK_SAY_REL=/^(?:(?:ok|okay|yes|yeah|please|now) )*(?:(?:let's |lets |i want to )?release(?: it| this)?|run (?:it|the protocol|the release))(?: now| please)?$/;
function stkSayWords(text){ return String(text).toLowerCase().replace(/[^a-z' ]+/g,' ').replace(/ +/g,' ').trim(); }
function stkSayIntent(text){
 if(typeof text!=='string'||/\?/.test(text))return '';
 var w=stkSayWords(text);
 if(!w)return '';
 if(STK_SAY_STOP.test(w))return 'stop';
 if(w.split(' ').length<=8&&STK_SAY_REL.test(w))return 'release';
 return '';}
/* WHAT WAS HEARD. Only one mode exists now (see "THE FIELD'S TALK" below);
   the recogniser is closed before the handoff so a result delivered twice
   is never answered twice. */
function stkSayHeard(text){
 var x=STK_SAY.rec; STK_SAY.rec=null; clearTimeout(STK_SAY.t);
 if(x){ x.onresult=x.onend=x.onerror=null; try{ if(typeof x.abort==='function')x.abort(); else x.stop(); }catch(e){} }
 fieldSayHeard(text);}

/* ============================================================
   THE FIELD'S TALK, 1 December. His words, on the Field: "when I click on
   Source AI in my Insight panel", it should not open the dashboard, it
   should start a speech conversation with Source AI about the content of
   that field. The ring in the Insight panel's upper right (#sumhello) took
   every press to the Journal and pressed its hello (ui/inforail.js), which
   is the dashboard he meant. On the Field it now stays on the Field and
   talks, through this module, which was built for exactly this, talk about
   what the Insight panel holds (the 17 November note at the head of this
   file), and lost its button when the stack it hung on was cut.

   NOTHING NEW TALKS. The voice is stSrcSpeak, the one voice. The ear is
   stkSayListen, this module's own recogniser, so the Journal's Talk is
   stopped first (stkSayJournalOff) and one recogniser ever holds the
   microphone. A command is stkSayIntent's, narrow on purpose. Release only
   opens the Imprints picker (insRelOpen), the Insight panel's own door, and
   never starts a run. The safety door speaks srcSayNow's line and nothing
   else, never greyed, never a new look.

   WHAT IS SAID IS WHAT THE PANEL SHOWS, character for character: a page of
   insightRead, speak:true segments only (insightText), the segments the
   engine already marks as safe to say aloud (no percent, no body place). The
   panel's selection is the subject. With nothing selected it is the pattern
   the Chain under it starts from, the heaviest saboteur (irChainFrom,
   ui/inforail.js), and that pattern is selected first, so the Insight panel
   is showing the reading the voice is saying and not "Nothing selected".
   Each page said moves the panel's own page with it (insPage).

   THE STATE IS STK_SAY's, with mode 'field', so stkSayCut, the Escape key
   and a second press stop it the way they stop the well's button. Leaving
   the Field stops it (fieldSayLeave, called by railTab on every tab change).
   ============================================================ */
/* The shared Insight rail talks in place. Bind the actual tab, profile and
   selection identity. None of this identity is sent to the voice server. */
/* Record and plan binding use the same loaded-record and sight authority as
   the trace cards. This is an in-memory revocation token, not an upload. */
function fieldSayVersion(p){
 if(!p||typeof p.id!=='string'||!p.id||S.rec!==p.id||typeof lockSees!=='function')return null;
 try{return JSON.stringify([p.updated||null,(p.story&&p.story.entries||[]).length,
  S.charge,S.replace,S.addr,S.law,S.doms,S.arcs,S.roots,
  ['sab','cx','hy','sup','reg'].map(function(k){return !!lockSees(k);})]);}
 catch(e){return null;}}
function fieldSayAllowed(sel){
 if(!sel||!Object.prototype.hasOwnProperty.call(INS_CAP,sel.kind))return false;
 return !INS_LIST[sel.kind]||
  (typeof lockSees==='function'&&lockSees(sel.kind));}
function fieldSayRead(){
 var p=typeof CURP==='undefined'?null:CURP;
 if(fieldSayVersion(p)===null||typeof readSeenOf!=='function')return null;
 var r=readSeenOf(p);return r&&r.rec===p.id&&!r.unread?r:null;}
function fieldSayGraph(r){
 if(!r||typeof traceFromRecord!=='function')return null;
 try{
  /* the masks' ring was emptied here below their tier; open to every tier
     since 3 December, so the reading goes through whole */
  var p=CURP;
  return traceFromRecord(p,p.practice&&typeof practiceTraceIntents==='function'?practiceTraceIntents(p.practice):[],r);
 }catch(e){return null;}}
function fieldSayScopeMatches(scope,tab,profile,key,show){
 return !!scope&&scope.tab===tab&&scope.profile===profile&&scope.key===key
  &&(scope.key===''||show===false);}
/* EVERY COPY OF THE BUTTON TALKS WHERE IT IS, 1 January. This named two of
   them, so the Ritual page's (.r9-seaq) fell through to the Story page. */
function fieldSayIsRailButton(b){
 if(!b||!b.classList)return false;
 if(b.classList.contains('kbx-seaq'))return true;
 return (b.id==='sumhello'||b.classList.contains('sum-hello'))&&typeof TAB!=='undefined'&&S.tab!==TAB.STORY;}
function fieldSayCurrent(){
 if(STK_SAY.mode!=='field')return true;
 if(STK_SAY.quest)return STK_SAY.quest==='said'||typeof questWaiting==='function'&&(questWaiting()||{def:{}}).def.id===STK_SAY.quest;
 if(STK_SAY.law)return S.tab===TAB.KNOW&&typeof KBX!=='undefined'&&KBX.sel===STK_SAY.law;
 var scope=STK_SAY.fscope;
 var p=typeof CURP==='undefined'?null:CURP;
 return fieldSayScopeMatches(scope,S.tab,p,
  scope&&scope.key===''?'':insSelKey(insSelNow()),false)&&
  (scope.key===''||(scope.version!==null&&scope.version===fieldSayVersion(p)&&fieldSayAllowed(STK_SAY.fsel)));}
function fieldSayBind(sel){
 var p=typeof CURP==='undefined'?null:CURP;
 STK_SAY.fscope={tab:S.tab,profile:p,key:insSelKey(sel),version:sel?fieldSayVersion(p):null};
 STK_SAY.fsel=sel?Object.assign({},sel):null;
 /* a fresh selection starts with nothing queued for 'more'; fieldSayGo's
    own lead press fills this in, requirement 4 of the 5 December brief */
 STK_SAY.fqueue=null;}
function fieldSayHold(){
 if(STK_SAY.mode==='field'&&STK_SAY.phase!=='idle'&&
    (!fieldSayCurrent()||(STK_SAY.fsel&&stSafe()))){
  stkSayCut(); STK_SAY.line=''; STK_SAY.mode=''; STK_SAY.fscope=null; STK_SAY.fsel=null; STK_SAY.law=''; STK_SAY.quest='';
 }}
function fieldSayAbout(r){
 var sel=insSelNow();
 if(sel)return fieldSayAllowed(sel)&&insightRead(sel,r,fieldSayGraph(r),insCtx()).ok?{sel:sel,on:true}:null;
 /* THE FALLBACK IS EVERY RAIL'S, 5 December, not the Field's alone. When the
    ring went to every page (6f4859ab) this line kept the old Field gate, so
    with nothing picked the press refused everywhere else. That reads as a
    hint on Body or Imprints, where the page itself picks; on Ritual and
    Energetics nothing on the page can pick a pattern (a tap on the
    Energetics figure opens a Compass pole, which the reading cannot read),
    so the panel there was the idle wave and the Chain and the ring could
    say nothing about either. Measured on Lance 15: fieldSayAbout returned
    null on both while the Chain under it started from Micromanager. The
    Journal never gets here (fieldSayIsRailButton). A plan that cannot see
    saboteurs is refused here, by name, instead of after the press had
    already selected one it would not read (fieldSayCurrent). */
 var h=insByW(r.sabs||[])[0], hs=h?{kind:'sab',nm:h.nm}:null;
 if(hs&&fieldSayAllowed(hs))return {sel:hs,on:false};
 /* no saboteur to start from: the heaviest place, which every plan can see */
 var a=NODES.filter(function(n){return n&&(n.sq||0)>0;}).sort(function(x,y){return y.sq-x.sq||x.i-y.i;})[0], as=a?{kind:'addr',i:a.i}:null;
 return as&&fieldSayAllowed(as)&&insightRead(as,r,fieldSayGraph(r),insCtx()).ok?{sel:as,on:false}:null;}
/* the pages as the panel draws them, insPagesOf, which moves the "It joins"
   sentence up to What it is: read off out.pages raw, the voice said that
   sentence on a different page from the one the screen showed it on */
function fieldSayPages(r){
 if(!r||!fieldSayCurrent()||!STK_SAY.fsel)return null;
 /* both charges: the side that is open is the reading (insPairPages, ui/insightui.js) */
 var pair=insPairPages(STK_SAY.fsel,r); if(pair)return pair;
 var out=insightRead(STK_SAY.fsel,r,fieldSayGraph(r),insCtx());
 return out&&out.ok?insPagesOf(out):null;}
/* sentences, packed under the voice server's 600 characters a request, and a
   sentence longer than that on its own split at its last space under it */
/* THE FIRST CHUNK IS SHORT, 20 December. The first request used to carry
   whole sentences up to the 560 the server takes, and a synthesis takes
   longer the more it is asked to say, so the person waited for the whole
   first page's worth of audio before hearing a word. The first chunk now
   packs sentences only up to FIRST characters (one sentence is never cut
   mid way to meet it), and the rest pack to the server's limit as before.
   Later chunks are asked for after the one before has played, so a short
   first chunk is the one place where shorter is faster to the first sound. */
function fieldSayChunks(text){
 var out=[], cur='', MAX=560, FIRST=240;
 String(text).replace(/\s+/g,' ').trim().split(/(?<=[.!?])\s+/).forEach(function(sn){
  while(sn.length>MAX){var at=sn.lastIndexOf(' ',MAX); if(at<1)at=MAX;
   if(cur){out.push(cur); cur='';} out.push(sn.slice(0,at)); sn=sn.slice(at).trim();}
  if(cur&&(cur+' '+sn).length>(out.length?MAX:FIRST)){out.push(cur); cur=sn;} else cur=cur?cur+' '+sn:sn;});
 if(cur)out.push(cur);
 return out;}
/* what can be said back, said as a choice, and nothing offered that the
   reading would not do: release only where the panel itself offers one */
function fieldSayOffer(r,more){
 if(!stkSayCanHear())return '';
 if(fieldAskReady())return STK_SAY.asked?'':FSAY_ASK;
 var o=[];
 if(more)o.push('more for the next part');
 if(insightCanRelease(STK_SAY.fsel,r).ok)o.push('release to open it');
 o.push('stop');
 return 'Say '+stkSayList(o).replace(/ and (?=[^,]*$)/,' or ')+'.';}
/* THE WHY FIRST, requirement 4 of the 5 December unify brief. His words: he
   wants a press to communicate the reading intuitively and give him "the
   why of how it runs through me," not a definition he has to say "more"
   three times past to reach the one page that actually narrates cause and
   effect. lead is true only on the call fieldSayPress itself makes (never
   on 'more', 'again' or 'back', which still call this with one argument).
   On that call, starting from page 0, this reads 'What it is' straight
   into 'The mechanic' (found by its own register key, never by position,
   so the safe reorder cannot make it read the wrong page twice), both
   already composed verbatim by insightRead and read through insightText
   exactly as a plain press already reads one page: no sentence here is
   new. fieldSayChunks still splits whatever this hands it under the
   voice's own 600 character limit, unchanged.
   WHAT 'MORE' DOES AFTERWARD. The mechanic page is spoken out of its
   natural place, so a plain n+1 walk from it would skip every page between
   'what' and 'mechanic' forever. STK_SAY.fqueue holds the pages still
   unspoken, in their own order, and fieldSayHeard's 'more' drains it first;
   once it is empty (or on the ordinary, non-lead path, where it is never
   filled) 'more' falls back to the plain n+1 walk it always did. 'again'
   and 'back' are untouched: they still read STK_SAY.fpg, the last page
   actually spoken, exactly as before. */
function fieldSayGo(n,lead){
 var r=fieldSayRead(), pages=fieldSayPages(r);
 if(!pages){ stkSayIdle(); status('That is not in this reading any more. Pick it again.','fail'); return; }
 if(n>=pages.length){ stkSaySpeak(fieldSayChunks('That is all it holds. '+fieldSayOffer(r,false)),true); return; }
 n=Math.max(0,n);
 var said, mi=-1;
 if(lead&&n===0)for(var i=0;i<pages.length;i++)if(pages[i].reg==='mechanic'){mi=i;break;}
 if(mi>0){
  said=insightText(pages[0].paras,true)+' '+insightText(pages[mi].paras,true);
  n=mi;
  STK_SAY.fqueue=[];
  for(var j=0;j<pages.length;j++)if(j!==0&&j!==mi)STK_SAY.fqueue.push(j);
 } else said=insightText(pages[n].paras,true);
 STK_SAY.fpg=n;
 if(INS_OUT&&typeof insPage==='function')insPage(n);
 var more=!!(STK_SAY.fqueue&&STK_SAY.fqueue.length)||n+1<pages.length;
 var whose=lead&&showOnly()?'This is '+(CURP.name||'an example')+'\u2019s, an example. ':'';
 /* the closing question is chosen as it is spoken: whether the AI can be
    talked to is asked on the press and known by then */
 /* a sentence the line check would hold is left out, not the talk with it: a
    held line used to end the whole press with nothing said about why */
 var clean=(whose+said).replace(/\s+/g,' ').trim().split(/(?<=[.!?])\s+/).filter(function(x){return srcLineOk(x,{kind:'reading'});}).join(' ');
 var out=fieldSayChunks(clean).reduce(function(a,c){return a.concat(srcLineOk(c,{kind:'reading'})?[c]:c.split(/(?<=[.!?])\s+/));},[]), end=lead?{toString:function(){return fieldSayOffer(r,more);}}:fieldSayOffer(r,more);
 stkSaySpeak(out.concat(end),true);
 fieldTurn('me',said); if(!lead)STK_SAY.asked=true;}
/* THE CQ MARK IS A CONVERSATION, NOT A DOOR TO A FACE, 21 December, the owner:
   "The purpose of CQ is to have a conversation. Not to have a pop-up... if I
   press it, it takes it into speech-to-speech mode. I don't want a pop-up."
   This used to open the Avatar's CQ questions face (fieldSayCq, 22 December
   first fix), which is a page to read and not a voice to talk to. The press
   is the Journal's own Talk (stMic, ui/storyui.js): the microphone goes on,
   the greeting is asked of the voice, and the loop runs. It takes the person
   to the Journal because that is where the conversation is drawn, and it
   starts it there on the same press, so the page they land on is already
   listening. A conversation already running is left running, since stMic
   toggles and a second press of the ring must not hang up on a person who
   wandered back to read. No browser recogniser is stMic's own answer: it
   opens the typed box and says the one line that names what is missing. */
function cqTalkPress(){
 if(typeof stMic!=='function')return;
 status('');
 if(typeof S!=='undefined'&&typeof TAB!=='undefined'&&S.tab!==TAB.STORY)setTab(TAB.STORY);
 if(!ST_LISTEN&&!ST_WANT_LISTEN)stMic();}
/* THE PRESS, its refusals in order: the safety door first and never
   refused, nothing read, nothing to talk about, a worked example
   (showRefuse, before anything is spoken), no voice from this page. A press
   while it talks or listens stops it. */
function fieldSayPress(){
 if(STK_SAY.phase!=='idle'){
  if(STK_SAY.phase==='speak'&&!STK_SAY.playing&&performance.now()-STK_SAY.sentAt<FSAY_FLIGHT_MS){
   status(FSAY_BUSY_SAY); return; }
  stkSayIdle(); status('Stopped.'); return; }
 if(stSafe()){
  var w0=srcVoiceWhyNot(); if(w0)status(w0,'fail');
  seaqHereOpen(); stkSayNote('safe'); STK_SAY.mode='field'; STK_SAY.key='field'; fieldSayBind(null);
  stkSaySpeak(srcSayNow(),false); return; }
 /* THE CQ MARK ON A WORKED EXAMPLE OPENS THE CQ QUESTIONS, 22 December, the
    owner: "Check to see if CQ works on the Insight panel. So far it doesn't.
    I click it, I get a little pop-up that says it doesn't work." The ring in
    the rail's upper right wears the gold CQ arc (seaqIcon, ui/inforail.js), and
    here it is also the talk door, which showRefuse('talk') refuses on a worked
    example, so every profile he reviews on answered the CQ mark with "Open
    your own profile to run it". The voice stays refused there, since it would
    read a pattern aloud as if it were a person's own, but the CQ face the mark
    is drawn for only reads, so a press on an example opens it. (Superseded the same day: the press is
    now a spoken conversation, cqTalkPress above.) */
 /* AND IT NEVER LEAVES THE PAGE, 26 December, the owner: "it takes me to the
    story page as opposed to the speech-to-speech button where CQ is versed in
    the contents of that insight panel and is willing to discuss it at arm's
    length, top down, through and through... It should not go to the story
    panel." An example talks in place too, and says whose it is. An empty panel
    says so out loud. */
 if(S.tab===TAB.KNOW&&typeof KBX!=='undefined'){ kbTalkSayPress(); return; }
 var r=fieldSayRead(), ab=r?fieldSayAbout(r):null;
 if(!ab){
  var w1=srcVoiceWhyNot(); if(w1)status(w1,'fail');
  seaqHereOpen(); stkSayJournalOff(); STK_SAY.mode='field'; STK_SAY.key='field'; fieldSayBind(null);
  stkSaySpeak(r?FSAY_NONE:FSAY_EMPTY,false); return; }
 if(typeof srcModelProbe==='function')try{Promise.resolve(srcModelProbe()).catch(function(){});}catch(e){}
 /* a page with no voice still gets the words and the line to type in */
 var why=typeof authVoice!=='function'?'SeaQ cannot speak in this build.':srcVoiceWhyNot();
 /* said before the selection is drawn, not after: insDoor and insRefresh
    redraw the panel, which took the status line from 94 to 106 ms in
    tests/talkheard.js, and the press is exactly the moment nothing may wait */
 status(why||FSAY_WAIT_SAY,why?'fail':undefined);
 seaqHereOpen();
 if(!ab.on){ insDoor(ab.sel.kind,ab.sel.nm,ab.sel.i); insTake(); insRefresh(); }
 stkSayNote('field');
 stkSayJournalOff();
 STK_SAY.mode='field'; STK_SAY.key='field|'+insSelKey(ab.sel); fieldSayBind(ab.sel);
 STK_SAY.turns=[]; STK_SAY.asked=false; STK_SAY.retry='';
 fieldSayGo(ab.on?INS_PAGE:0,true);}
/* what was heard, against the same narrow set: stop, release, more, again,
   back, and one fixed line for everything else, which says what it can do
   rather than inventing an answer */
function fieldSayHeard(text){
 if(SQH.on&&SQH.mode==='thread'){ seaqHereStory(text); return; }
 if(!fieldSayCurrent()){ stkSayIdle(); return; }
 seaqHereAdd('me',text);
 if(stSafe()){ fieldSayBind(null); stkSaySpeak(srcSayNow(),false); return; }
 /* their words here are read by the same check the journal's are */
 if(srcSafe(text)){ fieldSayBind(null); stkSaySpeak(CRISIS_SAY.entryNow,false,null,true); return; }
 /* "show me my secrets" is asked of SeaQ on any page (ui/secret.js) */
 var ask=hubIntent(text,{});
 if(ask&&ask.intent==='secrets'){ stkSayIdle(); hubTry(text); return; }
 /* AND SO IS THEIR OWN CQ, 26 December. "What's my CQ?" on a law in the
    Knowledge base went to the model with that law's notes and no score, and it
    answered "I don't have that yet" to a person who has one. The app answers it
    with the page's own reader (hubCq) and nothing is sent. Everything else
    stays on the page that is open. */
 if(ask&&ask.intent==='cq'){ var mine=hubCq().say; fieldTurn('them',text); fieldTurn('me',mine); STK_SAY.turns[STK_SAY.turns.length-1].ai=true; stkSayNote('asked'); stkSaySpeak(fieldSayChunks(mine),true); return; }
 var it=/\?/.test(text)?'':stkSayIntent(text), w=stkSayWords(text), r=STK_SAY.law?null:fieldSayRead();
 var lost=STK_SAY.retry; STK_SAY.retry='';
 if(lost&&/^(?:yes|yeah|yep|sure|ok|okay|please|yes please|try again|again|go ahead)$/.test(w)&&fieldAsk(lost,r))return;
 if(STK_SAY.quest){ questRingHeard(text); return; }
 if(STK_SAY.law){
  if(it==='stop')stkSayIdle();
  else if(/^(again|repeat)$/.test(w))kbTalkSay();
  else if(!fieldAsk(text,null))kbTalkTold(text);
  return; }
 if(!r){ stkSayIdle(); return; }
 if(it==='stop'){ stkSayIdle(); return; }
 if(it==='release'){ var sel=STK_SAY.fsel; stkSayIdle();
  if(!showRefuse('release'))insRelOpen(sel); return; }
 if(/^(more|next|go on|continue|keep going)$/.test(w)){ stkSayNote('asked');
  /* the lead press left what it skipped past in STK_SAY.fqueue, in their
     own order; drain that first so 'more' still reaches every register
     the lead combo did not already speak, requirement 4 */
  if(STK_SAY.fqueue&&STK_SAY.fqueue.length){ fieldSayGo(STK_SAY.fqueue.shift()); return; }
  fieldSayGo((STK_SAY.fpg||0)+1); return; }
 if(/^(again|repeat)$/.test(w)){ stkSayNote('asked'); fieldSayGo(STK_SAY.fpg||0); return; }
 if(/^(back|previous|before that)$/.test(w)){ stkSayNote('asked'); fieldSayGo(Math.max(0,(STK_SAY.fpg||0)-1)); return; }
 /* the talk itself: CQ answers out of what this panel says */
 if(fieldAsk(text,r))return;
 fieldSayTold(text,r);}
/* what the panel alone can answer, when the AI cannot be asked or did not answer */
function fieldSayTold(text,r){
 var answer=stkSayScopedAnswer(STK_SAY.fsel,r,text);
 if(answer&&fieldSayCurrent()){
  stkSayNote('asked');
  stkSaySpeak(fieldSayChunks(answer.segments.map(function(s){return s.text;}).join(' ')),true); return; }
 var pages=fieldSayPages(r);
 stkSaySpeak(fieldSayChunks('I can only read what this holds. '
  +fieldSayOffer(r,!!pages&&(STK_SAY.fpg||0)+1<pages.length)),true);}
/* ============================================================
   THE PANEL'S OWN TALK, 26 December (the owner's words are at the press).
   A question said here goes to the same AI the Story talks to, by the same
   request (authTalk2), with what this panel says as its notes: the reading's
   own spoken lines, every part of it, and the chain above and below. Nothing
   new is worked out for it, and percents and body places stay out because the
   engine already marks those as not for the voice.

   NOTHING SAID HERE IS KEPT. The turns live in STK_SAY.turns and end with the
   talk. They are never a journal entry, a draft or a story.

   The answer meets the checks a Story reply meets, sentence by sentence. One
   that is held, late or refused falls back to what the panel can answer alone.
   ============================================================ */
var FSAY_ASK='What do you want to know about it?';
var FSAY_LOST='I lost that answer. Want me to try again?';
var FSAY_EMPTY='There\'s nothing in this panel yet. It fills in after you tell me a story.';
var FSAY_NONE='Nothing heavy is running here right now.';
var FSAY_TURNS=8;
function fieldTurn(who,t){
 STK_SAY.turns=(STK_SAY.turns||[]).concat({w:who,t:String(t).replace(/\s+/g,' ').trim()}).slice(-FSAY_TURNS-1);}
function fieldAskReady(){
 return typeof SRC_MODEL!=='undefined'&&SRC_MODEL.state==='ready'&&!!SRC_MODEL.v2ready&&!!SRC_MODEL.briefReady&&
  !!SRC_MODEL.briefGroups&&srcModelConsentNow()==='yes'&&srcModelConsentSession(srcModelStored(),SRC_MODEL.by)&&!srcModelCappedNow();}
var FSAY_REG={what:'What it is',how:'How it runs',behaviour:'How it shows, and what to do',mechanic:'How it is built',inversion:'The other side of it'};
/* THE PAGE'S OWN WORDS ARE NOT THEIR HISTORY, 26 December. The panel's text went
   under "From their record:", and the server tells the model that heading is
   "true and theirs". So the pattern's "You see it. You don't say it." came back
   as "the last time you stayed quiet?", and the opening read aloud ("You covered
   for them again ... step in") as "before you stepped in". The page's text now
   has its own heading, which the server's line does not call true, and the read
   out says what it is when it travels as the turn before. */
var FSAY_GENERAL='Text on the screen, written for anyone, not their history, and they never said it:';
var FSAY_READ='Read from the screen, about anyone, not about them: ';
/* the panel in words, inside the size one request may carry. Each part gets an
   even share, so a long first page never costs the last one. */
function fieldNotes(sel,r,facts){
 var ctx=insightConversationContext(sel,r,fieldSayGraph(r),Object.assign({},insCtx(),{addresses:W,graphRecord:r.rec,upper:true}));
 if(!ctx)return '';
 var who=srcModelWho(CURP,authSession()), nm=function(a){return (a||[]).map(function(n){return typeof n.nm==='string'?stkSayWord(n.nm):n.kind==='addr'&&BY[n.i]?BY[n.i].k:'';}).filter(Boolean).slice(0,6).join(', ');};
 /* "a pattern" is what the screen is about, so a reply may call it one: the
    line check read the word as a label they never used and cut the sentence
    that said what the thing is */
 var kindWord=IR_WORD[IR_TYPE[sel.kind]||'pattern'];
 var head=(showOnly()?'What is on the screen is an example person, not the one talking. ':'')+'The panel open on their screen is about '+illPlain(stkSayWord(ctx.title))+', '+(sel.kind==='addr'?'an ':'a ')+kindWord+(sel.kind==='addr'||kindWord==='pattern'?'':', which is a pattern')+'. Every question is about it unless they say otherwise.';
 /* ITS PLAIN MEANING AND ONE LINK, NOT THE CHAIN, 26 December: handed the
    build and every name above and below, the live model read them out like a
    file, so "how it is built" and the two lists are not sent */
 var c=ctx.cascade||{}, link=nm((c.ancestors||[]).slice(0,1))||nm((c.descendants||[]).slice(0,1));
 var tail=link?' It links to '+link+'.':'';
 var parts=ctx.pages.filter(function(p){return p.reg!=='mechanic';}).map(function(p){return {l:FSAY_REG[p.reg]||p.reg, t:p.segments.map(function(s){return s.text;}).join(' ').replace(/\s+/g,' ').trim()};}).filter(function(p){return p.t;});
 var lead=SRC_BRIEF_LEAD+' '+FSAY_GENERAL+' ', room=SRC_BRIEF_MAX-lead.length-head.length-tail.length-(facts||'').length-2;
 parts.sort(function(a,b){return a.t.length-b.t.length;}).forEach(function(p,i){
  var each=Math.floor(room/(parts.length-i))-p.l.length-4;
  p.o=each<30?'':' '+p.l+': '+srcModelFit(srcModelStrip(p.t,who).text,each); room-=p.o.length;});
 var order=Object.keys(FSAY_REG).map(function(k){return FSAY_REG[k];});
 parts.sort(function(a,b){return order.indexOf(a.l)-order.indexOf(b.l);});
 return (lead+head+parts.map(function(p){return p.o;}).join('')+srcModelStrip(tail,who).text+(facts||'')).slice(0,SRC_BRIEF_MAX);}
/* WHAT THIS TALK IS HELD TO, told in the notes. Asked to add a law to a
   ritual, the live model asked which part to weave it into; asked for a quest
   it made one up. The quest goes only when the word is said. Saying their turn
   back and a subject that is not on the page are ruled here too: nothing on
   the device can write those lines for the model. */
function fieldFacts(said,thing){
 var f=' Nothing can be saved, added to their ritual or set as a reminder from this talk, and nothing said in it is kept.'
  +' Never say their words or a feeling back to them.'
  +' Never speak of anything as having happened unless they said it did.'
  +' Off this page, say in one warm line you can only talk about what is open, and offer '+thing+'. Story, ritual, quest and saving asks are not off page.';
 /* asked where a reading comes from, the live model named "the notes for this page" */
 if(!STK_SAY.law&&/\bwhere\b.{0,30}\b(?:get|got|come|comes|from)\b/i.test(said))f+=' Which things show here is read from their own answers and stories in this app, so say that, and never say notes or panel.';
 if(!/\bquests?\b/i.test(said)||showOnly()||typeof questBrief!=='function')return f;
 var q=questBrief(CURP);
 return f+' '+SRC_BRIEF_LABEL.rec+(q?srcModelStrip(' Their quest: '+q.title+', day '+q.n+' of '+q.m+'.',srcModelWho(CURP,authSession())).text:' They have no quest under way.');}
/* THEIR OWN WEEK, 26 December. Asked for an example from their life, the talk
   had nothing of theirs to give. Only when they ask, only while Use my past
   entries is on (srcHistoryEntries answers nothing otherwise, and nothing is
   said about them), only entries that carry this pattern, the newest two. */
var FSAY_OWN=/\b(?:from my|my (?:own )?week|in my (?:own )?(?:day|days|life)|example of me|when have i)\b/i;
function fieldPast(said,r){
 var sel=STK_SAY.fsel;
 if(!sel||showOnly()||!srcPastOn()||!(FSAY_OWN.test(said)||srcBriefAsksPast(said)))return '';
 var mine=srcHistoryEntries(), who=srcModelWho(CURP,authSession()), seen={};
 var rows=insEvFor(insCtx(),r,insOwnIds(sel,r)).sort(function(a,b){return String(b.t||'').localeCompare(String(a.t||''));}).map(function(x){
  var e=mine.filter(function(e){return e&&e.t===x.t;})[0];
  if(!e||seen[x.t]||srcSafe(e.text)||(typeof memShown==='function'&&!memShown(e.text,said)))return '';
  seen[x.t]=1;
  var d=new Date(x.t), w=srcModelFit(srcModelStrip(e.text,who).text,130);
  return w?(isNaN(d.getTime())?'':'On '+d.toLocaleDateString('en-GB',{day:'numeric',month:'long'})+' ')+'they wrote: "'+w+'"':'';}).filter(Boolean).slice(0,2);
 return rows.length?' '+SRC_BRIEF_LABEL.told+' Their own entries that carry this. Give one as the example, newest first: '+rows.join(' ')
  :' No past entry of theirs carries this, so say you have none yet.';}
/* IS A SENTENCE ABOUT THE PERSON, 26 December. "No label" and "do not tell
   them what to do" are about them. Read on a sentence that explains the law or
   the pattern, they cut "Anger is not bad" and "something you have to obey".
   It is about them when it opens on you or on an order, says what they are or
   what is theirs, tells them what they should do, pins a reading on them, or
   carries a heavy or a disorder word. Every other check reads every sentence. */
var FSAY_OPENS=/^\W*(?:(?:and|but|so|or|maybe|perhaps|honestly|well|yes|yeah|no|okay|ok|then|first|today|in your case)\b[, ]*)*(?:you|you're|you've|your|try|leave|tell|stop|start|go|ask|pick|confront|quit|call|take|let|give|forgive|apologi[sz]e|talk|write|pause|notice|make|choose|say|don't|do not|never|always|this is|that is|that's|sounds like|seems like|looks like)\b/i;
function fieldAboutThem(t){
 var s=String(t).replace(/\u2019/g,"'"), n=' '+normMap(s).s.trim()+' ';
 if(FSAY_OPENS.test(s)||/\byou(?:'re| are|'ve| sound| seem)\b|\byour\b|\b(?:runs|running|drives|driving) you\b/i.test(s))return true;
 if(SRC_LINE_HEAVY.concat(SRC_LINE_DISORDER).some(function(w){return n.indexOf(' '+w+' ')>=0;}))return true;
 return /\byou (?:should|shouldn't|must|mustn't|ought to|have to|need to|better|gotta|could (?:try|leave|tell|ask|stop|start)|might want to)\b|\bmake sure you\b/i
  .test(s.replace(/\b(?:something|anything|nothing|what|things?) you (?:should|must|need to|ought to|have to)\b/gi,''));}
/* handed to srcLineOk on the talk's context, so the voice that reads the line
   meets the same verdict as the cut did. Sentence by sentence: one sentence
   about them must not be excused by the explanation beside it. */
function fieldRelax(t,ctx){
 return srcSents(t).every(function(x){
  var v=srcVetLine(x,ctx);
  return v.ok||!fieldAboutThem(x)&&v.fails.every(function(f){
   return f.n===12||f.n===17||(f.n===18&&cqcOwn(x,ctx).every(function(b){return b.id==='must';}));});});}
/* a body place they did not name, in any sentence; the thing they pressed is named by the press */
function fieldPlace(t,theirs){
 var n=' '+normMap(t).s.replace(/\bback of (?:your|the) mind\b/g,' ')+' ', src=' '+normMap(theirs).s+' ';
 return qcPlaces().some(function(w){return src.indexOf(' '+w+' ')<0&&new RegExp('\\b(?:your|in the|on the) '+w+'\\b').test(n);});}
/* an opening with nothing in it but their own words, turned round: "It sits in
   my jaw." answered "It's sitting in your jaw." */
var FSAY_SMALL=/^(?:i|i'm|im|me|my|you|you're|your|it|it's|its|that|that's|this|is|are|am|be|in|on|at|to|of|the|a|an|and|so|oh|there|yet|okay|ok|fine|alright|sounds|like)$/;
function fieldStems(t){
 return String(t).toLowerCase().replace(/\u2019/g,"'").replace(/[^a-z' ]+/g,' ').split(' ').filter(function(w){return w&&!FSAY_SMALL.test(w);})
  .map(function(w){return w.replace(/(?:ing|ed|es|s)$/,'').replace(/([b-df-hj-np-tv-z])\1$/,'$1');});}
function fieldSaidBack(sentence,text){
 var mine=fieldStems(text), its=fieldStems(sentence);
 return !/\?/.test(sentence)&&its.length>0&&its.every(function(w){return mine.indexOf(w)>=0;});}
/* NEVER THEIR TURN BACK, the Story's cut (srcParrotCut) with one thing kept: an
   answer to a question uses the question's words. And an opening that starts on
   the feeling they just named goes, where there is more behind it. */
function fieldNoEcho(line,text,prev){
 var asked=/\?\s*$/.test(text)||/^(?:what|why|how|who|when|where|which|is|are|do|does|did|can|could|should|would|will)\b/i.test(text);
 var kept=srcParrotCut(line,text,{keep:asked}), f=lucNamed(text,prev), all=srcSents(kept);
 if(!asked&&all.length>1&&fieldSaidBack(all[0],text)){ all=all.slice(1); kept=all.join(' '); }
 if(f&&f.w&&all.length>1&&new RegExp("^\\W*(?:(?:so|and|oh)\\W+)?(?:(?:you're|you are|you feel|feeling)\\W+)?"+f.w+'\\b','i').test(all[0].replace(/\u2019/g,"'")))kept=all.slice(1).join(' ');
 return kept;}
/* AN OPENING THAT ONLY HANDS THE TURN BACK, 26 December, the owner's rule: she
   never says their turn back. "That anger deserves room." and "Your boss makes
   it harder to stay with what they said." got past the cut above, which wants
   most of the words to be theirs. Here one of their own words is enough, but
   only for a short opening in front of a real question, on a turn that tells
   her something. A question or a request is left alone, since its answer uses
   its words, and so is a sorry, an okay, a line in her own voice and a sentence
   that opens on the page's name. */
var FSAY_PLAIN=/^(?:you|your|youre|the|and|but|that|this|with|what|when|how|why|who|was|were|are|is|have|has|had|does|did|doe|not|dont|can|cant|could|would|will|just|so|then|them|they|their|there|she|her|him|his|for|from|about|all|any|one|more|most|very|really|again|now|yet|still|some|thing|time|moment|feel|felt|feeling|get|got|out|into|off|too|also|much|lot|way|okay|yes|no|me|my|it|its|im|ive|been|being|like)$/;
var FSAY_ASKS=/\?\s*$|^\W*(?:what|why|how|who|when|where|which|is|are|do|does|did|can|could|should|would|will|tell me|explain|give me|show me|walk me|go through|take me|and what|and how|and why|so what|so why|so how)\b/i;
function fieldRoots(t){
 return String(t).toLowerCase().replace(/[\u2019']/g,'').replace(/[^a-z]+/g,' ').split(' ').filter(function(w){return w.length>2&&!FSAY_PLAIN.test(w);})
  .map(function(w){var r=w.replace(/(?:ing|ed|es|s)$/,'').replace(/(?:ious|iety|er|ry|ty|y|e)$/,''); return r.length>2?r.replace(/([b-df-hj-np-tv-z])\1$/,'$1'):w;});}
function fieldHandBack(line,text,name){
 if(FSAY_ASKS.test(String(text).trim()))return line;
 var ss=srcSents(line.replace(/,\s+((?:what|how|where|which|did|do|was|were|is|are)\b[^.!?,]*\?)/i,function(m,q){return '. '+q.charAt(0).toUpperCase()+q.slice(1);}));
 var at=-1, i; for(i=0;i<ss.length;i++)if(/\?/.test(ss[i])){at=i;break;}
 if(at<1)return line;
 var mine=fieldRoots(text), page=normMap(String(name||'')).s.trim(), cut=false;
 var keep=ss.filter(function(x,j){
  var n=normMap(x).s.trim();
  if(j>=at||x.split(/\s+/).length>20||/\b(?:sorry|wrong|guess\w*|okay|ok|alright)\b|^\W*(?:i\b|i['\u2019]|you['\u2019]re right)/i.test(x)||page&&n.indexOf(page)===0)return true;
  if(!fieldRoots(x).some(function(w){return mine.indexOf(w)>=0;}))return true;
  cut=true; return false;});
 return cut&&!SRC_CUT_LEAN.test(keep[0].toLowerCase().replace(/\u2019/g,"'"))?keep.join(' '):line;}
/* AN EVENT NOBODY SAID. "What happened just before you stepped in?" rests on a
   stepping in that only the pattern's text holds. A past tense of theirs after
   before, after, when or time is read as something that happened, and it stands
   only if their own words carry the verb. A question loses that tail and keeps
   what it asks; a statement, or a question with nothing left, goes. */
var FSAY_DONE=/\b(before|after|when|while|since|because|that|as|time)\s+(?:you|your [a-z]+)\s+(?:(?:just|first|last|really|finally)\s+)?([a-z]+ed|said|stood|went|left|took|told|made|kept|spoke|held|gave|ran|sat|froze|broke|hid|lost|fought|quit|came|brought|wrote|sent|began)\b/i;
var FSAY_ANYWAY=/^(?:noticed|said|felt|started|wanted|needed|happened|realised|realized|expected|hoped|named|mentioned|described)$/i;
var FSAY_PAST={said:'say',stood:'stand',went:'go',left:'leave',took:'take',told:'tell',made:'make',kept:'keep',spoke:'speak',held:'hold',gave:'give',ran:'run',sat:'sit',froze:'freeze',broke:'break',hid:'hide',lost:'lose',fought:'fight',came:'come',brought:'bring',wrote:'write',sent:'send',began:'begin'};
function fieldNoEvent(line,theirs){
 var told=' '+String(theirs).toLowerCase().replace(/[^a-z]+/g,' ')+' ', mine=fieldRoots(theirs);
 var unsaid=function(v){v=v.toLowerCase(); if(FSAY_ANYWAY.test(v)||told.indexOf(' '+v+' ')>=0)return false;
  var b=FSAY_PAST[v]; return b?told.indexOf(' '+b)<0:!fieldRoots(v).some(function(w){return mine.indexOf(w)>=0;});};
 return srcSents(line).map(function(x){
  var m=FSAY_DONE.exec(x); if(!m||!unsaid(m[2]))return x;
  if(!/\?/.test(x))return '';
  var head=x.slice(0,m.index), rest;
  if(!/[a-z]/i.test(head)){rest=x.slice(x.indexOf(',')+1).trim(); return x.indexOf(',')>0&&rest.split(/\s+/).length>1?rest.charAt(0).toUpperCase()+rest.slice(1):'';}
  if(/^(?:before|after|time)$/i.test(m[1]))head+=m[1];
  head=head.replace(/(?:[\s,;]+(?:and|just|right|or))*[\s,;]*$/i,'');
  return head.split(/\s+/).length<2||/\b(?:the|a|an|to|of|about|soon|even|is|was)$/i.test(head)?'':head+'?';}).filter(Boolean).join(' ');}
/* the checks a Story reply meets (srcModelLand), over this talk's own words */
function fieldVet(raw,text,notes,long){
 var mine=(STK_SAY.turns||[]).filter(function(x){return x.w==='them';}).map(function(x){return x.t;});
 var last=(STK_SAY.turns||[]).filter(function(x){return x.w==='me';}).slice(-1)[0], prev=last?last.t:'';
 /* "is being angry bad?" names anger */
 var theirs=mine.join('\n'); if(/\bangry\b/i.test(theirs))theirs+='\nanger';
 var ctx=srcTalkCtx({kind:'friend',text:theirs+'\n'+notes,last:text,prev:prev,ledger:evLedger(text,[],{})});
 var line=srcModelTake(raw,long); if(!line)return null;
 var kept=srcFriendCut(srcStockCut(line),ctx.text); if(!kept)return null;
 kept=fieldNoEcho(kept.replace(/\*+|`+|^#+\s*/gm,''),text,prev);
 var page=/(?:screen is about|Knowledge base:) ([^,.]+)/.exec(notes), own=(notes.match(/they wrote: "[^"]*"/g)||[]).join(' ');
 var heard=theirs+'\n'+own, whole=fieldNoEvent(kept,heard);
 kept=fieldNoEvent(fieldHandBack(kept,text,page?page[1]:''),heard); if(!kept)return null;
 ctx.relax=fieldRelax;
 var gc={turns:mine.slice(0,-1),prev:prev,done:{},quiet:false};
 var why=function(t){
  var h=cqgHold(t,text,gc); if(h)return {why:h.why,whole:h.whole};
  if(srcDoneClaim(t))return {why:'a job this talk does not do'};
  if(fieldPlace(t,theirs+'\n'+notes))return {why:'a body place they did not name'};
  if(!srcLineOk(t,ctx))return {why:'srcVetLine'};
  return srcBriefGround(t,notes,ctx.text)?'':{why:'srcBriefGround'};};
 /* the opening is kept after all where the question behind it does not stand */
 var rc=srcReplyCut(kept,why); if(!rc.line&&whole&&whole!==kept)rc=srcReplyCut(whole,why);
 return rc.line?{line:rc.line,ctx:ctx}:null;}
/* A LAW ON THE KNOWLEDGE BASE, 26 December, the same talk over the page that is
   open: its name, what it says, its opposite and its practice, all the page's
   own words. Moving to another law ends it. */
function kbTalkParts(){
 if(KBX.sel==='cq')return {nm:kbxName2(),say:KBX_BOOKSAY,opp:'',co:''};
 var e=kbxLaw(KBX.sel), r=e&&typeof lawRecOf==='function'?lawRecOf(e.c):null;
 return {nm:kbxName2(),say:e?kbxEnd(e.d):'',opp:r&&r.opp?kbxEnd(r.opp):'',co:r&&r.co?kbxEnd(r.co):''};}
function kbTalkNotes(facts){
 var p=kbTalkParts();
 return (SRC_BRIEF_LEAD+' '+FSAY_GENERAL+' The page open on their screen is a law in the Knowledge base: '+p.nm+'. They pressed to talk about it, so every question is about it unless they say otherwise. What it says: '+p.say
  +(p.opp?' Its opposite: '+p.opp:'')+(p.co?' Its practice: '+p.co:'')).slice(0,SRC_BRIEF_MAX-(facts||'').length)+(facts||'');}
function kbTalkSpeak(said){
 var ok=function(x){return srcLineOk(x,{kind:'reading'});};
 var out=fieldSayChunks(said.split(/(?<=[.!?])\s+/).filter(ok).join(' '));
 stkSaySpeak(out.concat({toString:function(){return stkSayCanHear()?fieldAskReady()?FSAY_ASK:KBX.sel==='cq'?'Say again or stop.':'Say opposite, practice or stop.':'';}}),true);
 fieldTurn('me',said);}
function kbTalkSay(){var p=kbTalkParts(); kbTalkSpeak(p.nm+'. '+p.say);}
function kbTalkTold(text){
 var p=kbTalkParts(), t=String(text).toLowerCase();
 if(p.opp&&/\b(?:opposite|against|break|other side)\b/.test(t)){kbTalkSpeak('Its opposite. '+p.opp); return;}
 if(p.co&&/\b(?:practice|practise|do|use|try|how)\b/.test(t)&&!/\bdo you mean\b/.test(t)){kbTalkSpeak('Its practice. '+p.co); return;}
 kbTalkSay();}
function kbTalkSayPress(){
 var why=srcVoiceWhyNot(); if(why)status(why,'fail');
 seaqHereOpen();
 if(typeof srcModelProbe==='function')try{Promise.resolve(srcModelProbe()).catch(function(){});}catch(e){}
 stkSayJournalOff(); STK_SAY.mode='field'; STK_SAY.key='law|'+KBX.sel; fieldSayBind(null); STK_SAY.law=KBX.sel;
 STK_SAY.turns=[]; STK_SAY.asked=false; STK_SAY.retry=''; kbTalkSay();}
/* true when the question went out; the answer speaks and the microphone opens again */
function fieldAsk(text,r){
 if(!fieldAskReady()||!(STK_SAY.fsel||STK_SAY.law))return false;
 var who=srcModelWho(CURP,authSession()), sent=srcModelStrip(String(text).trim(),who).text.slice(0,600).trim(), notes='';
 try{var facts=fieldFacts(sent,STK_SAY.law?kbxName2():illPlain(stkSayWord(insightRead(STK_SAY.fsel,r,fieldSayGraph(r),insCtx()).id.title)));
  if(!STK_SAY.law)facts+=fieldPast(sent,r);
  notes=STK_SAY.law?kbTalkNotes(facts):fieldNotes(STK_SAY.fsel,r,facts);}catch(e){}
 if(!sent||!notes)return false;
 var recent=(STK_SAY.turns||[]).slice(-FSAY_TURNS).map(function(x){return {speaker:x.w,text:srcModelFit((x.w==='me'&&!x.ai?FSAY_READ:'')+srcModelStrip(x.t,who).text,500)};}).filter(function(x){return x.text;});
 var seq=++STK_SAY.seq, stop=new AbortController();
 STK_SAY.phase='speak'; STK_SAY.playing=false; STK_SAY.live=''; STK_SAY.sentAt=performance.now(); STK_SAY.stop=stop;
 fieldTurn('them',sent); stkSayNote('talked'); stkSayPaint();
 /* ASKING AND EXPLAINING ARE ACTS OF THE NEGOTIATED CONVERSATION ONLY. Sent
    without its revision the server answers 400, "there is no such act", and
    every question here fell back to the panel's own read out. No hint is sent:
    the server reads one as something not told yet, and the notes already say
    what the talk is about. */
 var rec=!!SRC_MODEL.recoveryReady, act=!rec?'say':/^(?:tell me (?:more )?about|explain|walk me|go through|take me through|give me|show me)\b/i.test(sent)?'explain':/\?\s*$|^(?:what|why|how|who|when|where|which|is|are|do|does|did|can|could|should|would|will|and what|and how|and why|so what|so why|so how)\b/i.test(sent)?'question':'say';
 authTalk2(sent,act,recent,stop.signal,SRC_MODEL.by,rec?SRC_TALK_RECOVERY_REVISION:undefined,undefined,'',false,notes,undefined,undefined).then(function(a){
  if(seq!==STK_SAY.seq)return;
  STK_SAY.stop=null;
  if(!fieldSayCurrent()||stSafe()){ stkSayIdle(); return; }
  if(a.ok&&typeof a.left==='number')devSet('srcModelMonth',srcModelBudget(srcModelMonth(Date.now()),a.left,Date.now()));
  var v=null; try{v=a.ok?fieldVet(a.line,text,notes,rec):null;}catch(e){}
  /* A REPLY CUT WHOLE IS SAID TO BE LOST, 26 December. It was answered with
     the law or the panel read out again, which sounds like not listening. A
     server that did not answer at all still gets the page's own words. */
  if(!v&&(a.ok||a.code==='invalid_schema')){ STK_SAY.turns.pop(); STK_SAY.retry=text; stkSaySpeak(FSAY_LOST,true); return; }
  if(!v){ if(STK_SAY.law)kbTalkTold(text); else fieldSayTold(text,fieldSayRead()||r); return; }
  fieldTurn('me',v.line); STK_SAY.turns[STK_SAY.turns.length-1].ai=true; stkSaySpeak(fieldSayChunks(v.line),true,v.ctx);});
 return true;}
/* the ring says what it does where it is: it talks and stops, on every page
   but the Story, which is the talk itself. Pressed only while the voice
   is really playing or the microphone really open. */
function fieldSayHelloPaint(){
 var live=STK_SAY.mode==='field'&&((STK_SAY.phase==='speak'&&STK_SAY.playing)||STK_SAY.phase==='listen');
 var busy=STK_SAY.mode==='field'&&STK_SAY.phase!=='idle';
 document.querySelectorAll('.sum-hello').forEach(function(b){
  if(!fieldSayIsRailButton(b)){ if(b.hasAttribute('data-fsay')){ b.removeAttribute('data-fsay'); b.removeAttribute('aria-pressed');
    b.setAttribute('aria-label','SeaQ'); b.setAttribute('data-tip-k','SeaQ');
    b.setAttribute('data-tip','Opens SeaQ on Discover, where you speak and she answers.'); }
   return; }
  b.setAttribute('data-fsay',busy?(STK_SAY.phase==='listen'?'listen':'speak'):'idle');
  b.setAttribute('aria-pressed',String(live));
  b.setAttribute('aria-label','SeaQ'); b.setAttribute('data-tip-k','SeaQ');
  b.setAttribute('data-tip',busy?'Stop.':'Talk with SeaQ about this.');});}
function fieldSayLeave(){
 seaqHereHold(); fieldSayHold(); fieldSayHelloPaint();}

/* ESCAPE STOPS THE BUTTON ON THE FIRST PRESS, in the capture phase on the
   window, ahead of the tooltip. The button carries a tip that shows whenever
   it has the focus, which is every time it is in use, and the tip's own
   Escape (ui/tip.js, a capture listener on the document) closes the tip and
   stops the key from travelling on: a bubble listener here never ran, and
   measured on the real build it took two Escapes, the first spent on the tip.
   The window's capture listener runs before the document's, so one Escape
   does both jobs: the button stops and the tip closes. The repaint that
   follows puts the focus back on the new button, and the tip opens on that
   focus, so it is shut again here (a pointer resting on the button opens it
   by hover, as it would for any control). The key is stopped only when a tip
   was showing, because that is the one case the tip's own handler would have
   stopped it. Only with the focus inside the well, as before. */
window.addEventListener('keydown',function(e){
 if(e.key!=='Escape'||STK_SAY.phase==='idle')return;
 var a=document.activeElement;
 /* on the Field's talk, with the focus on the ring that started it */
 if(!(a&&a.closest&&STK_SAY.mode==='field'&&a.closest('.sum-hello')))return;
 var tip=document.getElementById('tip'), tipOn=!!(tip&&tip.classList.contains('on'));
 stkSayIdle();
 if(typeof TIP!=='undefined'&&TIP.hide){
  /* twice: the tip puts its panel up one frame after a focus (showAt adds
     its class in a requestAnimationFrame), so a hide in this same turn is
     undone a frame later, and the second runs behind that one */
  TIP.hide(); requestAnimationFrame(function(){ TIP.hide(); }); }
 status('Stopped.');
 if(tipOn)e.stopPropagation();},true);
