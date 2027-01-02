/* ============================================================
   CQ'S EARS, 24 December. The owner's yes to "Can CQ send your voice audio to
   ElevenLabs to be turned into text, so it hears you properly?": "Yep."

   The browser's own recogniser misheard him through a whole talk ("get at" as
   "get up"), and Firefox has none. So each spoken turn is also recorded from
   the microphone talking over CQ already holds (ui/talkover.js), sent to our
   own server, which has ElevenLabs turn it into words and keeps nothing
   (reboot-os src/ears.js), and those words are the turn.

   THE BROWSER'S RECOGNISER STILL RUNS where there is one. It says when a turn
   ends and when he talks over a line, and its words are used, exactly as
   before and with nothing said about it, whenever the server is off, slow,
   wrong or empty. Where there is none, earsShim below stands in for it and a
   turn ends on quiet.

   WHERE IT RUNS. In a desktop Chromium that gives the page its cleaned
   microphone, and in a browser with no recogniser at all. A phone and Safari
   give the microphone to one listener at a time (overHost, ui/talkover.js), so
   opening it here would make their own recogniser deaf: they are as before.

   OUR EARS STAND ON THEIR OWN, 26 December, the owner: "it didn't hear
   anything." A recogniser can say it has started and bring nothing at all, and
   the clip only ever left on its words. So our microphone is watched too: he
   speaks, stops, and no word has come, and the clip goes and its words are the
   turn. After one such miss the browser's recogniser is not waited for again
   this visit. Where a second listener would make the recogniser deaf (Safari,
   a phone) there is nothing to watch, so eight seconds with no word at all
   hands the listening to us. What is said over a line is heard the same way,
   and her own voice coming back is told by its words and dropped.

   Only Talk with CQ. The release's and the Insight well's recognisers are
   their own and nothing here touches them.
   ============================================================ */
/* wait: how long a turn is held for better words after the moment it would
   have landed. The clip has usually left before that (peek), so the server
   has about a second and a half in all: a short clip over there and back,
   and still inside the gap a person leaves before saying it again. Two waits
   spent for nothing in a row and the ears rest, so a slow server costs two
   turns and not a conversation. peek: how long his words hold still before
   the clip is sent ahead of the turn's end. quiet: how much silence ends a
   turn where no recogniser can. Longer than ST_EARLY_MS because silence alone
   cannot tell a finished sentence from one left open. max: under the server's
   own 60 seconds. give: when a request is given up, which only a browser with
   no words of its own ever waits for. rest and under: how old a clip with nothing in it may get,
   in a quiet room and under a line of CQ's, whose echo must not be in it.
   early: ask the model at once with the browser's words, and again only if the
   server heard others (earsEarly). OFF: every second ask is a paid model call,
   and turning it on is the owner's to say, 25 December. */
var EARS={wait:1200,peek:300,quiet:900,max:55000,rest:4000,under:600,step:50,off:300000,give:8000,early:false,
 gap:1100,dumb:8000,flat:12000};
var ST_EARS={cap:null,asking:null,t:0,cur:null,pend:null,peekT:0,miss:0,until:0,off:null,late:null,again:0,said:'',saidAt:0,own:null,last:0,why:{},
 deaf:false,ever:false,lost:false,was:false,use:null,q:null,cant:'',n:null,direct:false,told:{}};

function earsWhy(w){ST_EARS.why[w]=(ST_EARS.why[w]||0)+1;}
/* THE CHOICE, Settings, Privacy, beside the past entries switch. On until he
   turns it off, the team's pick, flagged. */
function earsOn(){ if(!aiOn())return false; return ST_EARS.off!==null?!ST_EARS.off:!(typeof devGet==='function'&&devGet('earsoff')===true);}
function earsSet(on){
 ST_EARS.off=!on; var r=typeof devSet==='function'?devSet('earsoff',!on):{ok:false};
 if(r&&r.ok)ST_EARS.off=null;
 if(!on){earsLand(''); earsDrop();}
 return r;}
function earsMime(){
 if(typeof MediaRecorder!=='function'||typeof MediaRecorder.isTypeSupported!=='function')return '';
 return ['audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/mp4'].filter(function(m){return MediaRecorder.isTypeSupported(m);})[0]||'';}
function earsCan(){ return !!(earsOn()&&earsMime()&&!srcVoiceWhyNot()&&Date.now()>=ST_EARS.until);}
/* asked once a visit, at the first press of Talk, and never at load */
function earsAsk(){
 var e=ST_EARS; if(e.cap!==null)return Promise.resolve(e.cap); if(e.asking)return e.asking;
 return e.asking=authHearReady().then(function(y){e.asking=null; return e.cap=!!y;},function(){e.asking=null; return e.cap=false;});}

/* ---------- the clip ---------- */
function earsStream(){
 var o=ST_EARS.own; if(o&&o.stream)return o;
 return ST_OVER.track&&ST_OVER.track.readyState==='live'&&ST_OVER.an?ST_OVER:null;}
/* bad: he was already talking when it began, so its first word may be cut */
function earsRoll(bad){
 var s=earsStream(), was=ST_EARS.cur; ST_EARS.cur=null;
 if(s)try{
  var R={r:new MediaRecorder(s.stream,{mimeType:earsMime(),audioBitsPerSecond:32000}),src:s,at:performance.now(),loudAt:0,loud:0,parts:[],wake:[],bad:!!bad,peek:null,peeks:0};
  R.r.ondataavailable=function(ev){ if(ev.data&&ev.data.size)R.parts.push(ev.data); R.wake.splice(0).forEach(function(f){f();}); };
  R.r.start(); ST_EARS.cur=R;
 }catch(x){ST_EARS.cap=false;}
 return was;}
function earsStop(R){ if(R){R.wake=[]; R.r.ondataavailable=null; try{if(R.r.state!=='inactive')R.r.stop();}catch(x){}} }
function earsDrop(){ var R=ST_EARS.cur; ST_EARS.cur=null; if(R&&R.peek)R.peek.ctl.abort(); earsStop(R);}
/* what is in the clip belongs to a turn that is already filed, or to nobody */
function earsCut(){
 var R=ST_EARS.cur; if(!R)return;
 earsRoll(R.loudAt&&performance.now()-R.loudAt<250); if(R.peek)R.peek.ctl.abort(); earsStop(R);}
/* the sound so far, or all of it and the recorder closed */
function earsBlob(R,end){
 return new Promise(function(done){
  var t=setTimeout(function(){done(null);},1500);
  R.wake.push(function(){clearTimeout(t); done(new Blob(R.parts,{type:R.r.mimeType}));});
  try{ if(end)R.r.stop(); else R.r.requestData(); }catch(x){clearTimeout(t); done(null);} });}
/* resolves {ok, text, conf} and never rejects. The clip is not kept here
   either: nothing holds it once it has been sent. */
function earsSend(R,end){
 var ms=Math.round(performance.now()-R.at), ctl=new AbortController();
 var got=earsBlob(R,end).then(function(b){
  if(!b||!b.size||ctl.signal.aborted)return {ok:false};
  return authHear(b,ms,ctl.signal,EARS.give).then(function(r){
   /* a server without the route, or with the ears off, or a day spent, is
      not asked again this visit */
   if(!r.ok&&[403,404,429,503].indexOf(r.status)>=0){ST_EARS.cap=false; earsWhy('off');
    /* and where the browser brought no words either, he is told. Here, because a clip
       sent ahead of the turn's end is refused before the turn ever ends */
    if(ST_EARS.deaf||!ST_EARS.ever)earsLost();}
   var w=r.ok&&r.body&&Array.isArray(r.body.words)?r.body.words:[], c=null;
   w.forEach(function(x){if(x&&typeof x.c==='number')c=c===null?x.c:Math.min(c,x.c);});
   return {ok:!!(r.ok&&r.body&&typeof r.body.text==='string'),text:r.ok&&r.body?String(r.body.text||'').trim():'',conf:c};});
 }).catch(function(){return {ok:false};});
 return {got:got,ctl:ctl,at:performance.now()};}
/* THE CLIP LEAVES WHILE HIS LAST WORD IS STILL SETTLING. A turn lands 650 ms
   after his words stop changing (ST_EARLY_MS); the sound he made is all there
   at 300. If he carries on, that answer is dropped. An Apple clip cannot be
   read before it is closed, so there it leaves at the end. */
function earsPeek(v){
 clearTimeout(ST_EARS.peekT); v=String(v||'').trim(); if(!v)return;
 ST_EARS.peekT=setTimeout(function(){
  var R=ST_EARS.cur;
  if(!R||R.bad||!earsLive()||ST_HUSH||String(ST_LIVE||'').trim()!==v||ST_EARLY_OPEN.test(v)||srcSafe(v)||performance.now()-R.at>EARS.max)return;
  earsAhead(R);},EARS.peek);}
function earsAhead(R){
 if(R.peeks>=4||/mp4/.test(R.r.mimeType)||(R.peek&&R.loudAt<=R.peek.at))return;
 if(R.peek)R.peek.ctl.abort();
 R.peeks++; R.peek=earsSend(R,false);}
/* the whole of this turn's sound, on its way: the one sent ahead when he made
   no sound since */
function earsTake(){
 var R=earsRoll(false);
 if(R.peek&&R.loudAt<=R.peek.at){earsStop(R); return R.peek;}
 if(R.peek)R.peek.ctl.abort();
 return earsSend(R,true);}

/* ---------- the turn ---------- */
function earsLive(){ return !!(!ST_EARS.direct&&ST_EARS.cap&&ST_LISTEN&&ST_WANT_LISTEN&&!STV.typed&&earsCan()&&ST_EARS.cur&&!(ST_REC instanceof earsShim));}
/* A TURN THE BROWSER HAS ENDED, HELD A MOMENT FOR BETTER WORDS. True when it is
   held. False and the caller files the browser's words at once, as before: a
   line the safety door reads, a request the hub knows, an answer it is waiting
   for, a sentence he has already carried on past, a clip whose start is cut. */
function earsHold(v,o){
 if(ST_EARS.pend)earsLand('');
 if(ST_EARS.late){ST_EARS.late.sent.ctl.abort(); clearTimeout(ST_EARS.late.t); ST_EARS.late=null;}
 clearTimeout(ST_EARS.peekT);
 if(!earsLive())return false;
 var R=ST_EARS.cur, now=performance.now(), t=String(v||'').trim(), no='';
 if(srcSafe(t)||stSafe())no='safe';
 else if(!srcMicHeard(t))no='door';
 else if(HUB.armed||HUB.story||SRC_DOUBT||hubIntent(t,{running:hubRunning()}))no='hub';
 else if(R.bad||now-R.at<EARS.peek)no='cut';
 else if(now-R.at>EARS.max)no='long';
 else if(o.more||(!o.early&&R.loudAt&&now-R.loudAt<200))no='more';
 if(no){earsWhy(no); if(typeof talkLog==='function')talkLog('ears',{why:no}); earsCut(); return false;}
 /* two close hearings of it are asked about, never guessed at, so those wait as before */
 if(EARS.early&&!((o.alts||[]).length>1)){earsEarly(t); return false;}
 var timing=srcTimingStart(o.endpoint); if(timing&&o.early)timing.early=1;
 /* the acknowledgement is the first sound and never waits for the server */
 var p=ST_EARS.pend={v:t,tail:'',timing:timing,nod:srcNodSay(t,timing),own:ST_OWN,sp:SRC_SPEECH_AT,sent:earsTake(),t:0,alts:o.alts||[]};
 SRC_SPEECH_AT=0;
 p.t=setTimeout(function(){ if(ST_EARS.pend!==p)return; earsWhy('slow'); p.why='slow';
  if(++ST_EARS.miss>=2){ST_EARS.miss=0; ST_EARS.until=Date.now()+EARS.off;}
  earsLand('');},EARS.wait);
 p.sent.got.then(function(r){ if(ST_EARS.pend!==p)return;
  if(r.ok)ST_EARS.miss=0; else earsWhy('failed');
  earsLand(r.ok?r.text:'',r.conf);});
 return true;}
/* THE QUESTION LEAVES AT ONCE, 25 December, the technical director's finding: a
   turn was held up to EARS.wait before the model was asked anything. The turn
   is filed with the browser's words by the caller, as if there were no ears,
   and the clip stays out. The same words back: nothing more happens. Others:
   srcTurnFix puts the turn right, which drops the answer on its way and asks
   once more, so a turn costs one extra call at most (again counts them). CQ
   is not heard while late is set (the voice's own hold, ui/storyui.js), so
   nothing is spoken to words he did not say, and nothing twice. */
function earsEarly(t){
 var p=ST_EARS.late={v:t,own:ST_OWN,sent:earsTake(),t:0};
 var end=function(why,text,conf){ if(ST_EARS.late!==p)return; ST_EARS.late=null; clearTimeout(p.t); p.sent.ctl.abort(); earsWhy(why);
  if(!text||p.own!==ST_OWN)return;
  var u=srcLatestUserTurn(); if(!u||u.t.lastIndexOf(p.v)<0||!earsBetter(p.v,text)||lucHeard(p.v,true)===lucHeard(text,true))return;
  /* the answer beat the better words: nobody has heard it, so it goes, as one does when he carries on (srcTurnMore) */
  var last=SRC_CHAT[SRC_CHAT.length-1]; if(!SRC_MODEL.pending&&last&&last.w==='src'&&!last.mp&&!SRC_VOICE.el){SRC_CHAT.pop(); srcVoiceCancelPending(); SRC_VOICE.seq++; SRC_VOICE.heldPeer=null;}
  if(srcTurnFix(p.v,text)){ST_EARS.again++; ST_EARS.said=text; ST_EARS.saidAt=performance.now(); if(typeof talkLog==='function')talkLog('ears',{text:text,conf:conf,used:true,why:'again'});}};
 p.t=setTimeout(function(){ if(++ST_EARS.miss>=2){ST_EARS.miss=0; ST_EARS.until=Date.now()+EARS.off;} end('slow');},EARS.wait);
 p.sent.got.then(function(r){ if(r.ok)ST_EARS.miss=0; end(r.ok?'late':'failed',r.ok?r.text:'',r.conf);});}
/* half the browser's words or fewer is a clip that lost its start, and words the
   safety door reads in the browser's hearing are never traded for others */
function earsBetter(v,text){
 var n=function(s){return earsKey(s).split(' ').filter(Boolean).length;};
 return !!text&&!srcSafe(v)&&(n(v)<4||n(text)*2>n(v))&&srcMicHeard(text);}
function earsKey(s){ return normMap(String(s||'')).s.trim();}
/* Words the browser settled on after the turn ended. The clip holds sound and
   not a guess at it, so they are usually in it already. True when they are
   dealt with here. */
function earsTail(v){
 var p=ST_EARS.pend, t=String(v||'').trim(); if(!t)return false;
 if(srcSafe(t)){earsLand(''); return false;}
 if(p){ if(srcMicHeard(t))p.tail+=(p.tail?' ':'')+t; earsCut(); return true;}
 earsCut();
 if(!ST_EARS.said||performance.now()-ST_EARS.saidAt>6000)return false;
 var more=earsMore(ST_EARS.said,t); if(more===t)return false;
 if(more&&srcMicHeard(more))srcTurnTail(more);
 return true;}
/* what of these late words the turn does not already end on */
function earsMore(said,t){
 var a=earsKey(said).split(' '), w=t.split(/\s+/), b=w.map(earsKey);
 if((' '+a.slice(-b.length-2).join(' ')+' ').indexOf(' '+b.join(' ')+' ')>=0)return '';
 for(var k=w.length-1;k>0;k--)if(a.slice(-k).join(' ')===b.slice(0,k).join(' '))return w.slice(k).join(' ');
 return t;}
/* THE TURN IS FILED, with the ears' words or, with none, the browser's. */
function earsLand(text,conf){
 var p=ST_EARS.pend; if(!p)return; ST_EARS.pend=null; clearTimeout(p.t); p.sent.ctl.abort();
 /* another record was opened in that moment: his words are not theirs */
 if(p.own!==ST_OWN)return;
 var both=(p.v+' '+p.tail).trim(), sp=SRC_SPEECH_AT;
 SRC_SPEECH_AT=p.sp;
 var ears=!srcSafe(both)&&earsBetter(p.v,text);
 var v=ears?(text+' '+(p.tail?earsMore(text,p.tail):'')).trim():both;
 ST_EARS.said=ears?v:''; ST_EARS.saidAt=performance.now(); earsWhy(ears?'ears':'browser'); if(typeof talkLog==='function')talkLog('ears',{text:text,conf:conf,used:ears,why:p.why||'failed'});
 SRC_MIC_CONF=ears&&typeof conf==='number'?conf:null;
 var turn; try{turn=srcMicDoor(v);}finally{SRC_MIC_CONF=null; SRC_SPEECH_AT=sp;}
 /* the browser's words after all: is it sure of them (srcHearFix, storyui.js) */
 if(turn&&!ears)v=srcHearFix(v,p.alts);
 if(!turn||!v){ if(SRC_TIMING.active===p.timing)SRC_TIMING.active=null; return;}
 var hid=maskedRuns(ST_TEXT).length;
 srcTimingMark('transcriptFinal',p.timing); if(!srcTurnMore(v))srcTurnCommit(v,p.timing); srcNodAfter(p.nod); stRenderKeep(); stHidSay(hid);}

/* ---------- the clock ---------- */
/* started by a press of Talk, and ends itself when Talk ends */
function earsListen(){
 ST_EARS.use=null; earsTold();
 if(ST_EARS.lost&&ST_EARS.cap===false&&!ST_EARS.ever)earsTell(EARS_DOWN);
 ST_EARS.n={rec:0,at:performance.now(),open:0,quiet:0,peak:0,empty:0,tried:false,first:0,last:0,over:false};
 if(!earsCan())return;
 if(ST_EARS.cap===null)earsAsk();
 if(!ST_EARS.t){ST_EARS.last=performance.now(); ST_EARS.t=setInterval(earsTick,EARS.step);}}
/* ---------- when the recogniser brings nothing ---------- */
/* may a second listener open beside the recogniser and leave it hearing */
function earsBeside(){
 var n=navigator, u=n.userAgentData;
 if(/Apple/.test(n.vendor||''))return false;
 return u?!u.mobile&&u.platform!=='Android':!/Android|Mobi|iPhone|iPad/.test(n.userAgent);}
/* a word from the browser's recogniser: it works, this once */
function earsWord(){ ST_EARS.ever=true; if(ST_EARS.n)ST_EARS.n.rec=performance.now(); earsTold();}
/* WHEN WE CANNOT HEAR HIM: said aloud, and shown as a crossed microphone under
   Talk. No sentence stands on CQ's screen (25 December, tests/cqnotext.js): it
   is on the mark, on hover, tap and focus, and in its name for a screen reader */
function earsMark(){
 var m=ST_EARS.cant; if(!m)return '';
 return '<button type="button" class="st-cant" id="stcant" aria-label="'+esc(m)+'"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'
  +'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M4 3l16 18"/></svg><span aria-hidden="true">'+esc(m)+'</span></button>';}
function earsTell(msg){
 /* another screen is listening (earsUse): it says it in its own place */
 var u=ST_EARS.use; if(u){ if(!ST_EARS.told[msg]){ST_EARS.told[msg]=1; u.tell(msg);} return; }
 var d=document.getElementById('stcant'), b=document.getElementById('strtalk');
 ST_EARS.cant=msg; if(d)d.remove(); if(b)b.insertAdjacentHTML('afterend',earsMark());
 if(!ST_EARS.told[msg]){ST_EARS.told[msg]=1; status(msg); if(!srcVoiceWhyNot())stSrcSpeak(msg,{rest:true,kind:'reading'});}}
/* neither the browser nor the server made words of him. Said again on the next press while that stands */
function earsLost(){ ST_EARS.lost=true; earsTell(EARS_DOWN);}
/* Safari gives a button no focus on a click, and focus is what opens the sentence */
if(typeof document!=='undefined')document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('#stcant'); if(b)b.focus();});
function earsTold(){ ST_EARS.cant=''; var d=typeof document!=='undefined'&&document.getElementById('stcant'); if(d)d.remove();}
var EARS_FLAT='I can\u2019t hear your microphone. Check it is on, or type.';
var EARS_NOWORDS='I hear sound but no words. Come closer, or type.';
var EARS_DOWN='I can\u2019t make out your words right now. Type instead.';
var EARS_OFF='I can\u2019t turn your microphone on. Allow it, or type.';
/* every word of it is in her line: it is her own voice coming back */
function earsOfLine(t,line){
 var b=' '+earsKey(line)+' ', a=earsKey(t).split(' ').filter(Boolean);
 return !!a.length&&a.every(function(w){return b.indexOf(' '+w+' ')>=0;});}
/* words said over a line: hers are dropped, his stop it. True when they are his */
function earsOver(t){
 if(!lucHush(t)&&(earsOfLine(t,SRC_VOICE.said)||!srcMicHeard(t)))return false;
 ST_HUSH_KEPT=null; ST_OVER.held=null; ST_OVER.heldAt=-1;
 if(SRC_VOICE.el)srcVoiceCut();
 if(ST_HUSH){clearTimeout(SRC_VOICE.tail); stHushLift();}
 return true;}
/* the recogniser is put down for the visit and ours takes its place */
function earsSwap(){
 var old=ST_REC; ST_EARS.deaf=true; earsWhy('swap');
 stOverClose(); ST_REC=null; ST_REC_ON=false; ST_LISTEN=false;
 if(old)try{ if(old.abort)old.abort(); else old.stop(); }catch(x){}
 stMic(true);}
function earsGive(me,r){
 if(!me||!me.onresult)return;
 var one={0:{transcript:r.text,confidence:typeof r.conf==='number'?r.conf:0},isFinal:true,length:1}, n=me.n||0, rs={length:n+1}; ST_EARS.ever=true;
 rs[n]=one; me.n=n+1; ST_EARS.direct=true;
 try{me.onresult({resultIndex:n,results:rs});}finally{ST_EARS.direct=false;}}
/* he has spoken and stopped. No word from the recogniser since he began: the
   clip goes, and what comes back is the turn */
function earsMiss(R,now,over){
 var q=ST_EARS.n; if(!q||!R.loud)return;
 if(R.loud<200){ if(now-R.loudAt>600)R.loud=0; return;}
 /* the recogniser has him: the clip is left whole for its own turn */
 if(ST_EARS.pend||q.rec>=q.first){ if(now-R.loudAt>=EARS.gap)R.loud=0; return;}
 if(String(ST_LIVE||'').trim()||now-R.loudAt<EARS.gap&&now-R.at<EARS.max)return;
 var o={first:q.first,over:q.over,own:ST_OWN};
 earsTake().got.then(function(r){
  if(!ST_WANT_LISTEN||o.own!==ST_OWN||!ST_EARS.n)return;
  /* the recogniser answered after all: one turn, and it is filed already */
  if(ST_EARS.n.rec>=o.first)return;
  if(!r.ok){ if(!o.over)earsLost(); return; }
  if(!r.text){ if(!o.over&&++ST_EARS.n.empty>=2)earsTell(EARS_NOWORDS); return;}
  if(o.over||SRC_VOICE.el||ST_HUSH){ if(earsOver(r.text))earsGive(ST_REC,r); return;}
  if(!srcMicHeard(r.text))return;
  ST_EARS.n.rec=performance.now(); earsSwap(); earsGive(ST_REC,r);});}
/* what is wrong when nothing is coming: looked at every turn of the clock */
function earsWatch(e,now,ms,line){
 var q=e.n, shim=ST_REC instanceof earsShim; /* a prompt is given a moment. Firefox and Safari can go on reading "prompt" after a yes, so not for ever */
 if(!q||shim||!e.cap||!earsCan()||ST_MIC_PERM==='prompt'&&now-q.at<5000)return;
 if(earsBeside()){
  /* the recogniser's own sound (ui/talkover.js) is used where there is one */
  if(!earsStream()&&!e.own&&!q.tried&&!ST_OVER.opening&&now-q.at>1500){q.tried=true; earsOpen().catch(function(){earsTell(EARS_OFF);});}
  return;}
 if(!q.rec&&!line&&!SRC_VOICE.el&&(q.open+=ms)>=EARS.dumb)earsSwap();}
/* the sound since the last look, 20 ms at a time, so a look that comes late
   does not take a knock for a word (stOverTick's own reason) */
function earsLevels(s,ms){
 var b=s.earsBuf||(s.earsBuf=new Float32Array(s.an.fftSize)), k=Math.round(s.ctx.sampleRate/50), n=Math.min(Math.max(1,Math.round(ms/20)),Math.floor(b.length/k)), out=[];
 s.an.getFloatTimeDomainData(b);
 for(;n>0;n--){for(var q=0,e=b.length-(n-1)*k,i=e-k;i<e;i++)q+=b[i]*b[i]; out.push(Math.sqrt(q/k));}
 return out;}
function earsTick(){
 var e=ST_EARS, now=performance.now(), ms=now-e.last, line=ST_HUSH; e.last=now;
 if(e.use){ if(!ST_WANT_LISTEN){earsUseTick(e.use,now,ms); return;} e.use=null; }
 if(ST_WANT_LISTEN)earsWatch(e,now,ms,line);
 if(!ST_WANT_LISTEN){ earsLand(''); if(!(e.own&&e.own.busy)){earsDrop(); earsClose(); clearInterval(e.t); e.t=0;} return; }
 var s=earsStream(), shim=ST_REC instanceof earsShim&&e.own&&e.own.stream?e.own:null;
 var over=line||!!SRC_VOICE.el, meter=!shim&&!!s&&s===e.own;
 /* the safety line is not talked over, and nobody listens under it */
 if(!s||!e.cap||!earsCan()||(shim?!shim.rec:line&&!(ST_OVER.on||meter))||over&&(SRC_VOICE.force||stSafe())){earsDrop(); return;}
 var R=e.cur, ended=e.was&&!over; e.was=over;
 /* her line has just ended: what he says next starts a clip of its own, without her last words in it */
 if(!R||R.src!==s||R.r.state!=='recording'||ended&&!(shim?shim.begun:R.loud>=200)){earsDrop(); earsRoll(false); return;}
 earsLevels(s,ms).forEach(function(lvl,i,a){
  if(shim||meter&&!over)overStep(s.d,lvl,20,false,false);
  if(e.n){e.n.peak=Math.max(e.n.peak,lvl); if(!over)e.n.quiet+=20;}
  if(lvl>(line?overBar(s.d):Math.max(OVER.min,s.d.floor*3))){R.loudAt=now-(a.length-1-i)*20; R.loud+=20;
   /* when this stretch of his talking began, across recordings */
   var q=e.n; if(q){ if(!q.first||R.loudAt-q.last>EARS.gap){q.first=R.loudAt; q.over=over;} q.last=R.loudAt; }} });
 /* a muted or wrong microphone gives digital zeros. A quiet room, however quiet, is not a broken one */
 if(e.n&&e.n.quiet>=EARS.flat&&e.n.peak<1e-7&&!e.ever){e.n.quiet=0; earsTell(EARS_FLAT);}
 if(shim)earsShimTick(shim,R,now); else earsMiss(R,now,over);
 if(e.cur!==R)return;
 /* nothing in it: start again, the new one before the old one stops so no
    sound falls between them */
 if(!String(ST_LIVE||'').trim()&&now-R.at>(line?EARS.under:EARS.rest)&&now-R.loudAt>(line?300:3500)&&!(shim?shim.begun:R.loud>=200)){earsRoll(false); earsStop(R);}}

/* ---------- the same ears for another screen ---------- */
/* ONE LISTENER, 26 December. Talk is its first user and Refine CQ (ui/refine.js)
   its second: the same microphone, clip, server, switch and spoken lines. The
   screen says when it is listening (on), when she is talking (muted), what its
   own recogniser is (rec, null where there is none), and takes the words
   (heard) and the failures (tell). Talk's own turn taking is not touched. */
function earsUse(u){
 var e=ST_EARS;
 if(e.use!==u){ e.use=u; e.q={open:0,quiet:0,peak:0,tried:false,first:0,last:0,rec:-1}; }
 if(e.cap===null)earsAsk();
 if(!e.t){e.last=performance.now(); e.t=setInterval(earsTick,EARS.step);}}
/* a word from that screen's recogniser */
function earsUseWord(){ ST_EARS.ever=true; if(ST_EARS.q)ST_EARS.q.rec=performance.now();}
function earsUseEnd(){
 var e=ST_EARS; e.use=null; earsDrop(); earsClose(); clearInterval(e.t); e.t=0;}
function earsUseTick(u,now,ms){
 var e=ST_EARS, q=e.q;
 if(!u.on()){earsUseEnd(); return;}
 if(!e.cap||!earsCan()||u.muted()){earsDrop(); q.first=0; return;}
 var rec=u.rec();
 /* one listener at a time on a phone and in Safari: its recogniser is left
    alone until it has brought nothing for eight seconds */
 if(!earsBeside()&&!e.deaf){ if(q.rec<0&&(q.open+=ms)>=EARS.dumb){e.deaf=true; u.drop();} return; }
 var s=e.own;
 if(!s||!s.stream){ if(!q.tried){q.tried=true; earsOpen().catch(function(){earsTell(EARS_OFF);});} return; }
 s.track.enabled=true;
 var R=e.cur;
 if(!R||R.src!==s||R.r.state!=='recording'){earsDrop(); earsRoll(false); return;}
 earsLevels(s,ms).forEach(function(lvl,i,a){
  overStep(s.d,lvl,20,false,false); q.peak=Math.max(q.peak,lvl); q.quiet+=20;
  if(lvl>Math.max(OVER.min,s.d.floor*3)){ R.loudAt=now-(a.length-1-i)*20; R.loud+=20;
   if(!q.first||R.loudAt-q.last>EARS.gap)q.first=R.loudAt; q.last=R.loudAt; } });
 if(q.quiet>=EARS.flat&&q.peak<1e-7&&!e.ever){q.quiet=0; earsTell(EARS_FLAT);}
 if(R.loud>=200&&(now-R.loudAt>=(rec?EARS.gap:EARS.quiet)||now-R.at>EARS.max)){
  var first=q.first; q.first=0;
  if(q.rec>=first){R.loud=0; return;}
  earsTake().got.then(function(r){
   if(e.use!==u||!u.on()||q.rec>=first)return;
   if(!r.ok){earsLost(); return;}
   /* a number is one word; three of hers in a row are her voice coming back */
   if(!r.text||r.text.split(/\s+/).length>2&&earsOfLine(r.text,SRC_VOICE.said))return;
   if(rec){e.deaf=true; u.drop();}
   u.heard(r.text);});
  return;}
 if(R.loud&&R.loud<200&&now-R.loudAt>600)R.loud=0;
 if(!R.loud&&now-R.at>EARS.rest){earsRoll(false); earsStop(R);}}

/* ---------- a browser with no recogniser ---------- */
/* The same shape as the browser's own, so everything built on one (the hold
   while CQ speaks, the restart, the refused microphone, the silent one) works
   on this unchanged. Its words are only ever final. */
function earsShim(){}
earsShim.prototype={continuous:true,interimResults:false,lang:'en-US',onstart:null,onaudiostart:null,onsoundstart:null,onspeechstart:null,onspeechend:null,onresult:null,onerror:null,onend:null,
 say:function(k,x){ if(typeof this[k]==='function')this[k](x||{}); },
 start:function(){
  var me=this; if(me.on)throw new Error('already started'); me.on=true; me.n=0;
  earsOpen().then(function(o){ if(!me.on)return; o.rec=me; o.begun=false; o.track.enabled=true; me.say('onstart'); me.say('onaudiostart'); },
   function(x){ if(!me.on)return; var c=x&&x.name; me.say('onerror',{error:c==='NotAllowedError'||c==='SecurityError'?'not-allowed':'audio-capture'}); me.end(); });},
 end:function(){ var me=this,o=ST_EARS.own; if(!me.on)return; me.on=false; if(o&&o.rec===me){o.rec=null; o.begun=false; if(o.track)o.track.enabled=false;} setTimeout(function(){me.say('onend');},0);},
 /* stop hands back what it heard, abort does not, the browser's own rule */
 stop:function(){ var me=this,o=ST_EARS.own; if(o&&o.rec===me&&o.begun)earsShimTurn(o,function(){me.end();}); else me.end();},
 abort:function(){ this.end(); earsDrop(); }};
function earsOpen(){
 var o=ST_EARS.own; if(o&&o.stream)return Promise.resolve(o); if(o)return o.p;
 o=ST_EARS.own={stream:null,rec:null,begun:false,busy:0,fail:0,d:overNew()};
 return o.p=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(s){
  if(ST_EARS.own!==o){s.getTracks().forEach(function(t){t.stop();}); throw new Error('closed');}
  var C=new AudioContext(), an=C.createAnalyser(); an.fftSize=16384; C.createMediaStreamSource(s).connect(an); if(C.state!=='running')C.resume().catch(function(){});
  o.ctx=C; o.an=an; o.track=s.getAudioTracks()[0]; o.stream=s;
  o.track.onended=function(){ var r=o.rec; earsClose(); if(r){r.say('onerror',{error:'audio-capture'}); r.end();} };
  return o;}).catch(function(x){ if(ST_EARS.own===o)ST_EARS.own=null; throw x; });}
function earsClose(){
 var o=ST_EARS.own; ST_EARS.own=null; if(!o||!o.stream)return;
 o.track.onended=null; o.stream.getTracks().forEach(function(t){t.stop();}); o.ctx.close().catch(function(){});}
function earsShimTick(o,R,now){
 if(!o.begun){ if(R.loud>=200){o.begun=true; o.rec.say('onspeechstart');} else if(R.loud&&now-R.loudAt>600)R.loud=0; return;}
 if(now-R.loudAt<EARS.quiet&&now-R.at<EARS.max){ if(now-R.loudAt>=EARS.peek)earsAhead(R); return;}
 o.rec.say('onspeechend'); earsShimTurn(o);}
/* one failure is the silent microphone's, which speaks up if nothing more is
   heard (stMicSilentArm); a second in a row is a service that cannot be
   reached, said by the line the browser's own has for it, with the box */
function earsShimTurn(o,then){
 var me=o.rec, q=earsTake(), over=ST_HUSH||!!SRC_VOICE.el; o.begun=false; o.busy++;
 q.got.then(function(r){
  o.busy--;
  if(r.ok){ o.fail=0;
   if(!r.text){ if(!over&&ST_EARS.n&&++ST_EARS.n.empty>=2)earsTell(EARS_NOWORDS); }
   else if(!(over||ST_HUSH||SRC_VOICE.el)||earsOver(r.text)){ earsTold(); earsGive(me,r); } }
  else if(!then&&me===ST_REC){ ST_MIC_HEARD=false; if(!over)earsLost(); if(++o.fail>=2||!ST_EARS.cap){o.fail=0; me.say('onerror',{error:'network'}); me.end(); return;} }
  if(then)then(); });}
