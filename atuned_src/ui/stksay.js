/* ============================================================
   THE INSIGHT WELL TALKS, 17 November. The owner, his words: "the insight
   panel is source ai's translation of whats selected. i want this to be an
   audio button too. if i press it, i can talk to source ai about the parent
   and children and how it works through me and run a protocol to release it."

   ONE BUTTON ON THE READING ROW (stkWellHtml, ui/ui.js), and this module is
   all of what it does. A press speaks the well's own three facts (Built from,
   Feeds, Reading) through stSrcSpeak, the one voice, then listens. What the
   person says next is matched against a closed set and answered only out of
   what the engine already computed. Saying release opens the release card
   through relPick, the same door Summary's Release all uses, and the card's
   own Release press is what starts a run. A word never starts one: a run
   spends the allowance and speech to text mishears.

   SCOPED, AND NAMED SO. DECISIONS.md, 10 November, "No two-way chat,
   anywhere, including the voice," is overridden by this request for this one
   button only, and is recorded there on this date. The Journal is unchanged.

   THIS IS NOT THE JOURNAL'S CONVERSATION, on purpose. Talk here is talk
   about a pattern, not the person's story: filing it through srcTurnCommit
   would put it in ST_TEXT, re-parse it, charge the field and keep it at
   Commit. So this recogniser has its own onresult, it never writes ST_TEXT
   or SRC_CHAT, and the Journal's Talk is stopped first so only one
   recogniser ever holds the microphone (stkSayJournalOff, and stMic cuts
   this one on its own press).

   EVERY WORD SPOKEN IS READ OFF A RECORD OR A FIXED LINE. railStkKids,
   railStkParent and insightSpeak (ui/ui.js) carry the facts; the rest are
   the fixed lines below. No body place is said, because the pattern's
   addresses are the engine's reading and not something the person has said
   fits (EV_PLACEABLE). No percent is said, because a figure read after a
   name lands as a mark. The person's name is never in a line, because the
   line goes to the voice server.

   THE SAFETY DOOR COMES FIRST. While stSafe() stands the button speaks the one
   line the Journal's voice speaks (srcSayNow, which reads CRISIS_SAY) and
   nothing else: no pattern reading, no release, no microphone after it. The
   button is never greyed or hidden for it. Emmy's 17 October ruling holds,
   nothing escalates: the look is the same.

   ONE SPELLING, ONE SENTENCE. The line sent to the voice is the line the
   Reading row shows while it plays, character for character, and the kind is
   said the way the row says it (INSIGHT_KW, ui/ui.js). A name the voice would
   read badly, a + or a / between two parts, is made plain once, in
   stkSayWord, and the plain form is the one shown too.

   THE STATE LIVES HERE AND NEVER IN THE DOM. railStack rewrites the well's
   whole innerHTML on every render, so a button that kept its own phase would
   reset to idle mid sentence. STK_SAY is read back on every render, and its
   key is the pin's kind and name, the stkSame identity, because render()
   rebuilds every pattern object.
   ============================================================ */
var STK_SAY={key:'', pin:null, phase:'idle', seq:0, vseq:0, playing:false, line:'', live:'', rec:null, t:0, relId:''};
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
function stkSayKey(o){ return o?o.kind+'|'+o.nm:''; }
/* the screen's own form of a name: o.nm already carries ' overshot' when
   o.over is set, insightSay's own note */
function stkSayNm(o){ return o.over?traceSummaryBase(o.nm)+', overshot':o.nm; }
/* THE NAME AS THE LINE SAYS IT AND THE ROW SHOWS IT. A complex is named for
   its two parts with a + and a super complex with a /, and a voice reads
   neither well. "with" is plain, it is not "and" so a list of such names is
   still a list, and it is used in the spoken line and in the line on screen,
   which are one line. The pattern's own name elsewhere is untouched. */
function stkSayWord(nm){ return String(nm).replace(/ [+\/] /g,' with '); }
function stkSaySay(o){ return stkSayWord(stkSayNm(o)); }
function stkSayList(a){
 if(a.length<2)return a.join('');
 if(a.length>3)return a.slice(0,3).join(', ')+' and '+(a.length-3)+' more';
 return a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
function stkSayCanHear(){
 return !!(window.SpeechRecognition||window.webkitSpeechRecognition)
  &&!(typeof isSecureContext!=='undefined'&&!isSecureContext);}
/* THE OFFER. Never reached while the crisis door stands: that press speaks the
   safe line and ends (stkSaySafe), and a door that opens mid conversation is
   met in stkSayHeard before any answer is built. */
function stkSayOffer(){ return 'Ask me about it, or say release to open it.'; }
/* what the pattern feeds, for the line and for a question about it */
function stkSayFeeds(o,r){
 if(o.kind==='sup')return 'Nothing sits above it. It is the top of the chain.';
 var par=railStkParent(o,r,(insightTrace(o)||{}).parents);
 return par?'It feeds '+stkSaySay(par)+', '+INSIGHT_KW[par.kind]+'.':'Nothing above it is running.';}
function stkSayBuilt(o){
 var kids=railStkKids(o);
 return kids.length?'It is built from '+stkSayList(kids.map(function(k){return stkSayWord(k.nm);}))+'.':'Nothing is running under it.';}
/* THE OPENING LINE: the well's three rows, in their order, said */
function stkSayLine(o,r){
 var out=['You picked '+stkSaySay(o)+'. It is '+INSIGHT_KW[o.kind]+'.', stkSayBuilt(o), stkSayFeeds(o,r)];
 var b=insightSpeak(o,r); if(b)out.push(b);
 if(stkSayCanHear())out.push(stkSayOffer());
 return out.join(' ');}
/* the names a person can ask about: the pattern's own parts and its parent.
   A saboteur's Built from is child emotions, which are not nodes on the
   chain, so they are said and never answered as patterns. */
function stkSayNames(o,r){
 var a=o.kind==='sab'?[]:(o.parts||[]).slice();
 var par=o.kind==='sup'?null:railStkParent(o,r,(insightTrace(o)||{}).parents);
 if(par)a.push(par);
 return a;}
/* a name matches when the whole name, or every word of it, was heard */
function stkSayMatch(t,x){
 var nm=String(x.over?traceSummaryBase(x.nm):x.nm).toLowerCase();
 if(t.indexOf(nm)>=0)return true;
 var w=nm.split(/[^a-z]+/).filter(function(s){return s.length>2;});
 return w.length>0&&w.every(function(s){return t.indexOf(s)>=0;});}
function stkSayAsk(o,r){
 /* three names at most, so the list stays one breath, and "or" because
    the person picks one */
 var nm=stkSayNames(o,r).map(stkSaySay).slice(0,3);
 return 'I can only say what this reading holds. '
  +(nm.length?'Ask about '+stkSayList(nm).replace(/ and (?=[^,]*$)/,' or ')+', or say release.':'Say release to open it.');}

/* THE PER-SESSION FUNNEL, in the browser store under source.say and never
   in the record: where people stop between the card opening and Release. */
function stkSayNote(k){
 try{ var s=JSON.parse(localStorage.getItem('source.say')||'{}')||{};
  s[k]=(+s[k]||0)+1; localStorage.setItem('source.say',JSON.stringify(s)); }catch(e){}}

/* THE BUTTON, drawn from STK_SAY on every render */
var STK_SAY_SPK='<path d="M4 9.5h3.2L11.5 6v12l-4.3-3.5H4z"/><path class="stk-say-a" d="M15 9.2a4 4 0 0 1 0 5.6"/><path class="stk-say-a" d="M17.6 6.6a7.6 7.6 0 0 1 0 10.8"/>';
var STK_SAY_TALK='<path d="M6 4h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7.6l-3.4 2.8a.6.6 0 0 1-1-.46V15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>';
function stkSayState(o,r){
 if(STK_SAY.phase!=='idle'&&STK_SAY.key===stkSayKey(o))return STK_SAY.phase;
 /* the safety door is never greyed: a press under it speaks the safe line,
    reading or no reading, worked example or not (stkSaySafe) */
 if(!stSafe()){
  if(r.unread||!insightPick(o,r))return 'unread';
  if(typeof showOnly==='function'&&showOnly())return 'show';}
 if(typeof authVoice!=='function'||srcVoiceWhyNot())return 'off';
 if(SRC_VOICE.fail===429)return 'limit';
 return 'idle';}
function stkSayBtn(o,r){
 var st=stkSayState(o,r), N=stkSayNm(o);
 /* the symbol first, its meaning on hover and tap in one sentence. Under the
    safety door the press does not read the pattern, so neither label nor tip
    says it will */
 var L={idle:stSafe()?['Hear Source AI','Hear Source AI.']
   :['Hear Source AI read '+N,'Hear Source AI read this, then talk it through.'],
  speak:['Stop Source AI','Stop.'],
  listen:['Listening. Press to stop.','Stop.'],
  unread:['Hear Source AI read '+N,'Nothing read yet. Record a story, then press this again.'],
  show:['Hear Source AI read '+N,'A worked example shows every reading and runs nothing.'],
  off:['Hear Source AI read '+N,srcVoiceWhyNot()||'Source AI cannot speak in this build.'],
  limit:['Hear Source AI read '+N,'The voice has reached today\'s limit.']}[st];
 var grey=st==='unread'||st==='show'||st==='off'||st==='limit';
 /* pressed only once the voice is really playing, or the microphone really
    open: a control never claims the voice started before it has */
 var on=(st==='speak'&&STK_SAY.playing)||st==='listen';
 return '<button type="button" class="stk-say" id="stksay" data-say="'+st+'"'+(grey?' aria-disabled="true"':'')
  +' aria-pressed="'+on+'" aria-label="'+esc(L[0])+'" data-tip-k="Hear" data-tip="'+esc(L[1])+'">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true">'+(st==='listen'?STK_SAY_TALK:STK_SAY_SPK)+'</svg></button>';}
/* THE READING ROW'S OWN WORDS. While the button speaks, the row shows the
   line being said, marked as Source AI's, so the line heard and the line on
   screen are one line. While it listens, what is being heard shows plain,
   the person's own words, with no mark. */
function stkSayRow(o,r,reading){
 var mine=STK_SAY.phase!=='idle'&&STK_SAY.key===stkSayKey(o);
 if(mine&&STK_SAY.phase==='listen'&&STK_SAY.live)return '<span class="stk-live">'+esc(STK_SAY.live)+'</span>';
 /* through the one door, Stage 5, as a reading: a held line is not shown
    under the mark, and the row keeps its own reading instead */
 if(mine&&STK_SAY.line&&srcLineOk(STK_SAY.line,{kind:'reading'}))return '<span class="src-ai">'+srcMark()+esc(STK_SAY.line)+'</span>';
 return reading;}

function stkSayPaint(){
 var a=document.activeElement, had=!!(a&&a.id==='stksay');
 fieldSayHelloPaint();
 if(typeof railStack==='function')railStack(computeSeen());
 var b=had&&document.getElementById('stksay'); if(b)b.focus();}
/* STOP EVERYTHING THIS BUTTON STARTED, and nothing it did not. The number
   moves first, so a voice or a recogniser still on its way answers a press
   that is already over and is dropped. */
function stkSayCut(){
 if(STK_SAY.phase==='idle'&&!STK_SAY.rec)return false;
 STK_SAY.seq++; clearTimeout(STK_SAY.t);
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
 if(typeof insHarmDuck==='function')insHarmDuck(false);
 return true;}
function stkSayIdle(){ stkSayCut(); STK_SAY.line=''; STK_SAY.mode=''; STK_SAY.fscope=null; STK_SAY.fsel=null; stkSayPaint(); }
/* the well's pin moved, its tab moved, or the pin left: what was being said
   was about something no longer on screen. Read on every railStack. */
function stkSayHold(){
 if(STK_SAY.phase==='idle')return;
 if(!S.pin||stkSayKey(S.pin)!==STK_SAY.key||STACK_TAB!==S.pin.kind){ stkSayCut(); STK_SAY.line=''; }}
/* the Journal's Talk, stopped through its own stop path, so one recogniser */
function stkSayJournalOff(){
 if(!(ST_LISTEN||ST_WANT_LISTEN))return;
 ST_WANT_LISTEN=false;
 try{ if(ST_REC)ST_REC.stop(); }catch(e){}
 ST_LISTEN=false; ST_LISTEN_T0=null; ST_LIVE='';
 try{ if(typeof stRender==='function')stRender(); }catch(e){}}
/* the pattern this button is about, read again off this reading: a turn,
   a plan change or a new story can drop it, and then it is not talked about */
function stkSayNow(r){ return STK_SAY.pin?insightPick(STK_SAY.pin,r):null; }

/* THE PRESS, its refusals in order: nothing to talk about, the safety door
   (which speaks the safe line and ends, and is never refused), nothing read,
   a pattern gone from the reading, a worked example (showRefuse, before
   anything is spoken), no voice from this page. A page opened off disk is
   told so here, from its address, before any request, and a greyed press
   says why through status() like every other one. */
function stkSayPress(){
 if(STK_SAY.phase!=='idle'){ stkSayIdle(); return; }
 if(!S.pin||!STK_LIST[S.pin.kind]){ status('Pick a pattern first.','fail'); return; }
 if(stSafe()){ stkSaySafe(); return; }
 var r=computeSeen();
 if(r.unread){ status('Nothing read yet. Record a story, then press this again.','fail'); return; }
 var o=insightPick(S.pin,r);
 if(!o){ status('That pattern is not in this reading any more. Pick it again.','fail'); return; }
 if(showRefuse('talk'))return;
 if(typeof authVoice!=='function'){ status('Source AI cannot speak in this build.','fail'); return; }
 var why=srcVoiceWhyNot();
 if(why){ status(why,'fail'); return; }
 stkSayNote('press');
 stkSayJournalOff();
 STK_SAY.key=stkSayKey(o); STK_SAY.pin={kind:o.kind,nm:o.nm};
 stkSaySpeak(stkSayLine(o,r),true);}
/* THE SAFETY DOOR, SPOKEN. The line the Journal's voice speaks while the door
   stands, read from the same place (srcSayNow), no word of this module's own:
   no pattern reading, no release offered and no microphone after it. Nothing
   escalates, so there is no modal and no new look. */
function stkSaySafe(){
 var why=srcVoiceWhyNot();
 if(why){ status(why,'fail'); return; }
 stkSayNote('safe');
 STK_SAY.key=stkSayKey(S.pin); STK_SAY.pin={kind:S.pin.kind,nm:S.pin.nm};
 stkSaySpeak(srcSayNow(),false);}
/* A LIST OF LINES IS SAID IN ORDER, ONE REQUEST EACH, 1 December, for the
   Field's talk below: a page of the Insight reading can run past the 600
   characters the voice server takes at once, so it goes out as sentences
   packed under that (fieldSayChunks), each one after the last has played,
   and the microphone opens only after the final one. A single line is a
   list of one and runs exactly as it did. */
function stkSaySpeak(line,listen){
 var lines=[].concat(line), seq=++STK_SAY.seq;
 STK_SAY.phase='speak'; STK_SAY.line=lines.join(' '); STK_SAY.live=''; STK_SAY.playing=false;
 /* THE SELECTION HARMONIC FADES UNDER SPEECH, 4 December, slice D of the
    owner's brief (R25): this is the one door every line this button says goes
    through, the well's and the Field's talk alike, and listening afterward
    never leaves this phase either, so one call here covers speaking and
    listening both. insHarmDuck is insharm.js's own hook (slice C); it takes
    the hum down on its own fast curve and nothing here waits for it. */
 if(typeof insHarmDuck==='function')insHarmDuck(true);
 stkSayPaint();
 (function one(i){
  if(seq!==STK_SAY.seq)return;
  if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){ stkSayIdle(); return; }
  /* the number stSrcSpeak is about to take. Any other line that goes out
     after this one moves it, and then this line was talked over, not
     finished, so the microphone does not open under it */
  var vseq=SRC_VOICE.seq+1; STK_SAY.vseq=vseq;
  stSrcSpeak(lines[i],{kind:'reading',
   onPlay:function(){ if(seq!==STK_SAY.seq)return; if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){stkSayIdle();return;} STK_SAY.playing=true; stkSayNote('spoke'); stkSayPaint(); },
   onEnd:function(played){
    if(seq!==STK_SAY.seq)return;
    if(!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){ stkSayIdle(); return; }
    if(!played){ if(SRC_VOICE.fail)stkSayNote('fail'+SRC_VOICE.fail); stkSayIdle(); return; }
    if(i+1<lines.length&&vseq===SRC_VOICE.seq){ one(i+1); return; }
    if(listen&&vseq===SRC_VOICE.seq&&stkSayCanHear())stkSayListen(seq); else stkSayIdle(); }});})(0);}
function stkSayListen(seq){
 if(seq!==STK_SAY.seq||!fieldSayCurrent()||(STK_SAY.mode==='field'&&STK_SAY.fsel&&stSafe())){stkSayIdle();return;}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition, rec;
 try{ rec=new SR(); }catch(e){ stkSayIdle(); status('Recording could not start. Press Hear to try again.','fail'); return; }
 rec.continuous=true; rec.interimResults=true; rec.lang='en-US';
 var done={};
 var wait=function(){ clearTimeout(STK_SAY.t); STK_SAY.t=setTimeout(function(){ if(seq===STK_SAY.seq)stkSayIdle(); },STK_SAY_WAIT); };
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
 try{ rec.start(); }catch(e){ STK_SAY.rec=null; stkSayIdle(); status('Recording could not start. Press Hear to try again.','fail'); return; }
 stkSayNote('listened'); wait(); stkSayPaint();}
/* A COMMAND IS THE WHOLE UTTERANCE, NOT A WORD IN IT. The first cut looked
   for stop and release anywhere in the sentence, and measured on the real
   build "I don't want to release it yet" opened the release card and "why
   can't I stop controlling everything" ended the conversation with no reply.
   So, narrowly:
     stop     the utterance begins with a stop word, as a command
     release  the word is there, in a short utterance that is not a question
              and has no negation in it ("don't release", "do not release",
              "not release", "never")
   Everything else goes on to the names and the questions, and what nothing
   matches gets the one fixed line. A missed command costs that line, a
   mistaken one costs the person their place, so the rule leans to the miss.
   Pure, so a gate can put a table of sentences through it. */
var STK_SAY_STOP=/^((ok|okay|please|now) )?(stop|that's all|that is all|nothing else|no thanks)( |$)/;
var STK_SAY_NEG=/(^| )(not|never|no|don't|dont|didn't|didnt|doesn't|doesnt|can't|cant|cannot|won't|wont|wouldn't|shouldn't|couldn't|isn't|aren't|wasn't|haven't|hasn't)( |$)/;
var STK_SAY_ASKS=/^(why|what|what's|whats|how|when|where|who|which|can|could|would|should|will|do|does|did|is|are|am|was|were|have|has)( |$)/;
var STK_SAY_REL=/(^| )release( |$)|^((ok|okay|yes|yeah|please|now|let's|lets) )*run (it|the protocol|the release)( |$)/;
function stkSayWords(text){ return String(text).toLowerCase().replace(/[^a-z' ]+/g,' ').replace(/ +/g,' ').trim(); }
function stkSayIntent(text){
 var w=stkSayWords(text);
 if(!w)return '';
 if(STK_SAY_STOP.test(w))return 'stop';
 if(w.split(' ').length<=6&&!STK_SAY_NEG.test(w)&&!STK_SAY_ASKS.test(w)&&STK_SAY_REL.test(w))return 'release';
 return '';}
/* WHAT WAS HEARD, against a closed set, narrow on purpose: a missed
   question costs one fixed honest line, an invented answer costs the
   instrument. Every answer ends on the offer, and the microphone reopens
   after it through the same onEnd. */
function stkSayHeard(text){
 var x=STK_SAY.rec; STK_SAY.rec=null; clearTimeout(STK_SAY.t);
 if(x){ x.onresult=x.onend=x.onerror=null; try{ if(typeof x.abort==='function')x.abort(); else x.stop(); }catch(e){} }
 /* the Field's talk answers from the Insight reading, below */
 if(STK_SAY.mode==='field'){ fieldSayHeard(text); return; }
 var r=computeSeen(), o=stkSayNow(r);
 if(!o){ stkSayIdle(); status('That pattern is not in this reading any more. Pick it again.','fail'); return; }
 /* a door that opened while this was listening: the safe line, and nothing
    about the pattern, whatever was said */
 if(stSafe()){ stkSaySpeak(srcSayNow(),false); return; }
 var it=stkSayIntent(text), t=' '+stkSayWords(text)+' ';
 if(it==='stop'){ stkSayIdle(); return; }
 if(it==='release'){ stkSayRelease(o); return; }
 var hit=stkSayNames(o,r).filter(function(y){return stkSayMatch(t,y);})[0];
 if(hit){ var y=insightPick(hit,r)||hit; stkSayNote('asked');
  stkSaySpeak([stkSaySay(y)+' is '+INSIGHT_KW[y.kind]+'.', stkSayBuilt(y), insightSpeak(y,r), stkSayOffer()].filter(Boolean).join(' '),true); return; }
 var a='';
 if(/ (through me|work through|works through|what is it|what does it do|how does it work) /.test(t))a=insightSpeak(o,r);
 else if(/ (feed|feeds|parent|inside|above) /.test(t))a=stkSayFeeds(o,r);
 else if(/ (built|made of|children|under it|underneath) /.test(t))a=stkSayBuilt(o);
 if(a){ stkSayNote('asked'); stkSaySpeak(a+' '+stkSayOffer(),true); return; }
 stkSaySpeak(stkSayAsk(o,r),true);}
/* RELEASE, OPENED AND NEVER STARTED. relPick plans the run against the
   allowance and opens the card, which says what the run would take; the
   card's own Release (#relgo, relBegin) is the start, the browser's audio
   unlock and the second showRefuse. The voice and the microphone are cut
   first, because the release room has its own voice. "The release is open"
   is said only once the card is: a control never claims success first. */
function stkSayRelease(o){
 stkSayCut();
 if(showRefuse('release')){ STK_SAY.line=''; stkSayPaint(); return; }
 var ids=leaves(o).filter(function(n){return n&&n.cf;}).map(function(n){return n.i;});
 if(!ids.length||typeof relPick!=='function'){ STK_SAY.line=''; stkSayPaint();
  status('Nothing in '+stkSayNm(o)+' is open to release.','fail'); return; }
 relPick(ids);
 if(!(typeof RUN!=='undefined'&&RUN.open)){ STK_SAY.line=''; stkSayPaint();
  status('The release card did not open. Try again from Summary.','fail'); return; }
 STK_SAY.relId=RUN.id; stkSayNote('opened');
 /* a spent allowance draws no Release on the card, and then there is
    nothing to tell the person to press: the card says why */
 if(document.getElementById('relgo'))stkSaySpeak('The release is open. Press Release when you are ready.',false);
 else{ STK_SAY.line=''; stkSayPaint(); }}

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
   else, the way stkSaySafe does.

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
 if(fieldSayVersion(p)===null||typeof readSeenOf!=='function'||typeof showOnly!=='function'||showOnly(p))return null;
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
function fieldSayIsRailButton(b){
 return !!b&&b.id==='sumhello'&&typeof TAB!=='undefined'&&S.tab!==TAB.STORY;}
function fieldSayCurrent(){
 if(STK_SAY.mode!=='field')return true;
 var scope=STK_SAY.fscope;
 var p=typeof CURP==='undefined'?null:CURP;
 return fieldSayScopeMatches(scope,S.tab,p,
  scope&&scope.key===''?'':insSelKey(insSelNow()),
  typeof showOnly==='function'?!!showOnly():true)&&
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
  stkSayCut(); STK_SAY.line=''; STK_SAY.mode=''; STK_SAY.fscope=null; STK_SAY.fsel=null;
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
 return hs&&fieldSayAllowed(hs)?{sel:hs,on:false}:null;}
/* the pages as the panel draws them, insPagesOf, which moves the "It joins"
   sentence up to What it is: read off out.pages raw, the voice said that
   sentence on a different page from the one the screen showed it on */
function fieldSayPages(r){
 var out=r&&fieldSayCurrent()&&STK_SAY.fsel?insightRead(STK_SAY.fsel,r,fieldSayGraph(r),insCtx()):null;
 return out&&out.ok?insPagesOf(out):null;}
/* sentences, packed under the voice server's 600 characters a request, and a
   sentence longer than that on its own split at its last space under it */
function fieldSayChunks(text){
 var out=[], cur='', MAX=560;
 String(text).replace(/\s+/g,' ').trim().split(/(?<=[.!?])\s+/).forEach(function(sn){
  while(sn.length>MAX){var at=sn.lastIndexOf(' ',MAX); if(at<1)at=MAX;
   if(cur){out.push(cur); cur='';} out.push(sn.slice(0,at)); sn=sn.slice(at).trim();}
  if(cur&&(cur+' '+sn).length>MAX){out.push(cur); cur=sn;} else cur=cur?cur+' '+sn:sn;});
 if(cur)out.push(cur);
 return out;}
/* what can be said back, said as a choice, and nothing offered that the
   reading would not do: release only where the panel itself offers one */
function fieldSayOffer(r,more){
 if(!stkSayCanHear())return '';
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
 stkSaySpeak(fieldSayChunks(said+' '+fieldSayOffer(r,more)),true);}
/* THE PRESS, its refusals in stkSayPress's order: the safety door first and
   never refused, nothing read, nothing to talk about, a worked example
   (showRefuse, before anything is spoken), no voice from this page. A press
   while it talks or listens stops it. */
function fieldSayPress(){
 if(STK_SAY.phase!=='idle'){ stkSayIdle(); return; }
 if(stSafe()){
  var w0=srcVoiceWhyNot(); if(w0){ status(w0,'fail'); return; }
  stkSayNote('safe'); STK_SAY.mode='field'; STK_SAY.key='field'; fieldSayBind(null);
  stkSaySpeak(srcSayNow(),false); return; }
 if(showRefuse('talk'))return;
 var r=fieldSayRead();
 if(!r){ status('Nothing read yet. Record a story, then press this again.','fail'); return; }
 var ab=fieldSayAbout(r);
 if(!ab){ status('Pick an address or a pattern first.','fail'); return; }
 if(typeof authVoice!=='function'){ status('Source AI cannot speak in this build.','fail'); return; }
 var why=srcVoiceWhyNot();
 if(why){ status(why,'fail'); return; }
 if(!ab.on){ insDoor(ab.sel.kind,ab.sel.nm); insTake(); insRefresh(); }
 stkSayNote('field');
 stkSayJournalOff();
 STK_SAY.mode='field'; STK_SAY.key='field|'+insSelKey(ab.sel); fieldSayBind(ab.sel);
 fieldSayGo(ab.on?INS_PAGE:0,true);}
/* what was heard, against the same narrow set: stop, release, more, again,
   back, and one fixed line for everything else, which says what it can do
   rather than inventing an answer */
function fieldSayHeard(text){
 if(!fieldSayCurrent()){ stkSayIdle(); return; }
 if(stSafe()){ fieldSayBind(null); stkSaySpeak(srcSayNow(),false); return; }
 var it=/\?/.test(text)?'':stkSayIntent(text), w=stkSayWords(text), r=fieldSayRead();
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
 var context=insightConversationContext(STK_SAY.fsel,r,fieldSayGraph(r),Object.assign({},insCtx(),{addresses:W,graphRecord:r.rec,upper:true}));
 var answer=insightConversationAnswer(context,text);
 if(answer&&fieldSayCurrent()){
  stkSayNote('asked');
  stkSaySpeak(fieldSayChunks(answer.segments.map(function(s){return s.text;}).join(' ')),true); return; }
 var pages=fieldSayPages(r);
 stkSaySpeak(fieldSayChunks('I can only read what this holds. '
  +fieldSayOffer(r,!!pages&&(STK_SAY.fpg||0)+1<pages.length)),true);}
/* the ring says what it does where it is: here it talks and stops, on every
   other page it takes the person to the Journal. Pressed only while the voice
   is really playing or the microphone really open. */
function fieldSayHelloPaint(){
 var live=STK_SAY.mode==='field'&&((STK_SAY.phase==='speak'&&STK_SAY.playing)||STK_SAY.phase==='listen');
 var busy=STK_SAY.mode==='field'&&STK_SAY.phase!=='idle';
 document.querySelectorAll('.sum-hello').forEach(function(b){
  if(!fieldSayIsRailButton(b)){ if(b.hasAttribute('data-fsay')){ b.removeAttribute('data-fsay'); b.removeAttribute('aria-pressed');
    b.setAttribute('aria-label','Talk to Source AI');
    b.setAttribute('data-tip','Opens Source AI on Discover, where you speak and she answers.'); }
   return; }
  b.setAttribute('data-fsay',busy?(STK_SAY.phase==='listen'?'listen':'speak'):'idle');
  b.setAttribute('aria-pressed',String(live));
  b.setAttribute('aria-label',busy?'Stop Source AI':'Talk to Source AI about this');
  b.setAttribute('data-tip',busy?'Stop.':'Source AI reads this aloud, then listens.');});}
function fieldSayLeave(){
 fieldSayHold(); fieldSayHelloPaint();}

document.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('#stksay'):null;
 if(b){ e.preventDefault(); stkSayPress(); }});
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
 /* and on the Field's talk, with the focus on the ring that started it */
 if(!(a&&a.closest&&(a.closest('#stkwell')||(STK_SAY.mode==='field'&&a.closest('.sum-hello')))))return;
 var tip=document.getElementById('tip'), tipOn=!!(tip&&tip.classList.contains('on'));
 stkSayIdle();
 if(typeof TIP!=='undefined'&&TIP.hide){
  /* twice: the tip puts its panel up one frame after a focus (showAt adds
     its class in a requestAnimationFrame), so a hide in this same turn is
     undone a frame later, and the second runs behind that one */
  TIP.hide(); requestAnimationFrame(function(){ TIP.hide(); }); }
 if(tipOn)e.stopPropagation();},true);
