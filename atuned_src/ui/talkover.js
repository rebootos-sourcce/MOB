/* ============================================================
   TALKING OVER CQ, 24 December (the hub design, D6; matrix row T1).

   His talk on 22 December: he started talking 19 times and five of them fell
   while CQ was speaking, when stHush (ui/storyui.js) had the recogniser
   aborted. CQ never stopped for him and the words were gone. A page can only
   keep listening through its own voice if something takes that voice out of
   the sound first, and the browser's recogniser on its own takes nothing out.

   So, once he is already talking with CQ, this opens the microphone itself
   with the browser's echo removal, hands THAT sound to the recogniser
   (start(track)), and measures it. While a line plays the recogniser stays
   on and what it hears is held, not filed. About a quarter second of his
   voice quiets the line, his words end it, and they go through the same door every
   result goes through (srcMicDoor, the echo filter included). A line nobody
   talks over ends the way it always did.

   IT IS ALLOWED ONLY WHERE THE RECOGNISER TAKES THE CLEANED SOUND. With an
   ordinary recogniser beside a cleaned meter, a loudspeaker would put CQ's
   words into his turn. Where any piece is missing (a phone, Safari, an older
   browser, no permission yet, no echo removal on that microphone, a safety
   line) nothing here runs and stHush does exactly what it did.

   NO NEW PROMPT AND NOTHING KEPT. It opens only when the microphone already
   reads granted, after the recogniser has reported audio, and closes when
   Talk stops. The sound goes to the browser's own recogniser, where it went
   before, and to one number, its loudness.
   ============================================================ */
/* step: how often loudness is read. voice: how much of his voice cuts a line,
   counted from its first sound. need: how much of that has to be loud, so two
   knocks a fifth of a second apart are not a voice. The sound reaches the page
   50 to 100 ms after he makes it, so 160 here is the quarter second he hears. gap: the longest quiet
   inside it, the stop in the middle of a word. learn: how much of CQ's own
   sound is listened to before anything may cut it. min: the quietest a voice
   may be. carry: how long a quieted line waits for words after the last loud sound,
   and most: the longest it waits at all. back: how far back it carries on from.
   real: how much loudness with no words is a voice nobody heard and not a cough.
   deaf: how much voice the
   cleaned sound may carry with no words back before it is given up. */
var OVER={step:20,voice:160,need:110,gap:120,learn:1000,min:0.012,carry:1200,most:4000,back:0.5,real:1200,deaf:3000};
var ST_OVER={stream:null,track:null,ctx:null,an:null,buf:null,t:0,last:0,seq:0,opening:false,
 on:false,off:false,strikes:0,was:0,fed:null,pausing:null,held:null,heldAt:-1,duck:null,deaf:0,d:null};

/* THE DETECTOR, numbers in and a yes out, so a gate can run ten minutes of it
   without waiting ten minutes. echo is the loudest CQ has come back through
   the microphone: it is measured, never assumed, because echo removal leaves
   more behind on some laptops than others. A voice has to be twice that. So
   where echo removal fails outright the bar rises past his voice and CQ is
   simply not interrupted, which is today's behaviour, and never the reverse.
   A level counts as echo only 400 ms after it was heard and only when it did
   not turn into a cut: counted at once, the first quiet sound of his own
   sentence raised the bar over the rest of it. */
function overNew(){return {floor:0.002,echo:0,learnt:0,pend:0,pendMs:0,run:0,loud:0,quiet:0};}
function overBar(d){return Math.max(OVER.min,d.floor*3,d.echo*2);}
function overStep(d,lvl,dt,line,sounding){
 if(!line){
  /* the room, read only while CQ is quiet: falls fast, climbs slowly */
  d.floor=lvl<d.floor?d.floor+(lvl-d.floor)*0.2:Math.min(0.03,d.floor*(1+0.0001*dt)+0.0000001*dt);
  /* pend goes too: left over from a line he cut, it was his own voice, and
     the next line learnt it as echo and could not be cut */
  d.run=d.loud=d.quiet=d.pend=d.pendMs=0; return false;}
 if(sounding&&d.learnt<OVER.learn){d.learnt+=dt; d.echo=Math.max(d.echo,lvl); return false;}
 if(sounding)d.echo*=Math.pow(0.5,dt/20000);
 if(lvl>overBar(d)){ d.run+=dt+d.quiet; d.loud+=dt; d.quiet=0; }
 else if(d.run){ d.quiet+=dt; if(d.quiet>OVER.gap)d.run=d.loud=d.quiet=0; }
 if(d.run>=OVER.voice&&d.loud>=OVER.need)return true;
 if(sounding){ d.pend=Math.max(d.pend,lvl); d.pendMs+=dt;
  if(d.pendMs>=400&&!d.run){d.echo=Math.max(d.echo,d.pend); d.pend=0; d.pendMs=0;} }
 return false;}

/* A phone gives the microphone to one listener at a time: on Android and on
   an iPhone opening it here is what would make the recogniser deaf. Chromium
   names itself through userAgentData and Safari has none, so no guess is made
   from a user agent string. */
function overHost(){
 var u=typeof navigator!=='undefined'&&navigator.userAgentData, m=typeof navigator!=='undefined'&&navigator.mediaDevices;
 return !!(u&&!u.mobile&&u.platform!=='Android'&&m&&m.getUserMedia&&window.AudioContext&&navigator.permissions&&navigator.permissions.query);}
/* Whether start() takes a track, asked of a recogniser already running, where
   the question cannot start anything: a browser that takes one refuses this
   object as the wrong type, and one that does not says it is already on. */
function overTakes(rec){ try{ rec.start({}); }catch(e){ return e instanceof TypeError; } return false; }
function stOverOpen(rec){
 var o=ST_OVER; if(o.off||o.stream||o.opening||!overHost())return;
 /* A RECOGNISER ALREADY TOLD TO STOP IS NOT ASKED, 1 January. Its audio start can arrive after the stop, and the
    question is a start(): it turned the microphone back on, and the button said off over a live microphone. The
    next start asks. */
 if(o.ending===rec||(rec===ST_REC&&!ST_WANT_LISTEN))return;
 if(!overTakes(rec)){o.off=true; return;}
 var seq=++o.seq, got=null; o.opening=true;
 var drop=function(){ if(got)got.getTracks().forEach(function(t){t.stop();}); if(seq===o.seq){o.opening=false; o.off=true;} };
 Promise.resolve(navigator.permissions.query({name:'microphone'})).then(function(st){
  /* not granted is not a failure: it is asked again at the next recording */
  if(seq!==o.seq)return; if(!st||st.state!=='granted'){o.opening=false; return;}
  return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false}}).then(function(s){
   got=s; var tr=s.getAudioTracks()[0], set=tr&&tr.getSettings?tr.getSettings():{};
   if(seq!==o.seq||!ST_LISTEN){ s.getTracks().forEach(function(t){t.stop();}); if(seq===o.seq)o.opening=false; return; }
   if(!tr||!set.echoCancellation){drop(); return;}
   var C=new AudioContext(), an=C.createAnalyser(); an.fftSize=16384; C.createMediaStreamSource(s).connect(an);
   if(C.state!=='running')C.resume().catch(function(){});
   o.stream=s; o.track=tr; o.ctx=C; o.an=an; o.buf=new Float32Array(an.fftSize); o.d=overNew(); o.deaf=0; o.opening=false;
   /* unplugged, or taken by something else: back to the plain recogniser */
   tr.onended=tr.onmute=function(){ if(o.track===tr)stOverOff(); };
   o.last=performance.now(); o.t=setInterval(stOverTick,OVER.step);
   /* the greeting is usually already playing by now */
   if(ST_HUSH&&SRC_VOICE.el)stHush(true);
  });}).catch(drop);}
function stOverClose(){
 var o=ST_OVER; o.seq++; clearInterval(o.t); o.t=0; o.opening=false; o.on=false; o.held=null; o.heldAt=-1; stOverCarry();
 if(o.track)o.track.onended=o.track.onmute=null;
 if(o.stream)o.stream.getTracks().forEach(function(t){t.stop();});
 if(o.ctx)o.ctx.close().catch(function(){});
 o.stream=o.track=o.ctx=o.an=null; o.fed=null;}
/* Given up for this visit, and the recogniser that was on the cleaned sound is
   ended so its own end starts it again the plain way. */
function stOverOff(){
 var fed=ST_OVER.fed&&ST_OVER.fed===ST_REC&&ST_REC_ON; stOverClose(); ST_OVER.off=true; if(fed)stOverPause();}
/* An end this page asked for, so the 'aborted' that comes with it is not read
   as the recording failing (ST_REC.onerror). */
function stOverPause(){ ST_OVER.pausing=ST_REC; stHushStop(); }
/* stMicGo's own start: with the cleaned sound when there is some */
function stOverStart(rec){
 var o=ST_OVER, tr=o.track; o.ending=null; o.fed=null; o.held=null; o.heldAt=-1;
 if(tr&&tr.readyState==='live'){ try{ rec.start(tr); o.fed=rec; return; }catch(e){ stOverClose(); o.off=true; } }
 rec.start();}

/* Whether this line may be talked over. SRC_VOICE is the only voice it ever
   looks at, so a release's narration or the audiobook, which have their own
   elements, cannot be cut from here; and the safety line is never cut. */
function stOverArm(){
 var o=ST_OVER;
 o.on=!!(!o.off&&o.track&&o.track.readyState==='live'&&SRC_VOICE.el&&!SRC_VOICE.force&&ST_REC&&ST_LISTEN&&ST_WANT_LISTEN&&!stSafe());
 if(!o.on)return false;
 o.held=null; o.heldAt=-1; o.duck=null;
 /* a recogniser on the plain microphone hears the loudspeaker: it is ended,
    and its end starts it on the cleaned sound (ST_REC.onend) */
 if(ST_REC_ON){ if(o.fed!==ST_REC)stOverPause(); }
 else try{ stMicGo(); }catch(e){ o.on=false; }
 return o.on;}
/* A COUGH DOES NOT END CQ'S SENTENCE, 25 December, the sound review: loudness
   alone ended the line, nothing brought it back, and two of them turned talking
   over CQ off for the visit. So a loud sound quiets the line at once and stops
   its clock, the way it always sounded to him, and only words end it. With none
   it carries on from half a second back. Held by rate and volume and not by
   pause(), because a paused line is an ended one to everything else here. */
function stOverDuck(run){
 var o=ST_OVER, a=SRC_VOICE.el, now=performance.now(); if(!a||o.duck)return;
 o.duck={el:a,at:now,run:run,last:now,loud:run,vol:a.volume,rate:a.playbackRate}; a.volume=0; a.playbackRate=0;
 if(typeof talkLog==='function')talkLog('duck');
 /* the words may have come before the loudness did */
 if(overWords(o.held,o.heldAt))stOverCut(run);}
function stOverCarry(){
 var k=ST_OVER.duck; ST_OVER.duck=null; if(!k||SRC_VOICE.el!==k.el||k.el.ended)return;
 try{k.el.currentTime=Math.max(k.el._lead||0,k.el.currentTime-OVER.back);}catch(e){}
 k.el.playbackRate=k.rate; k.el.volume=k.vol;
 if(typeof talkLog==='function')talkLog('carry');}
function stOverStrike(){ if(++ST_OVER.strikes>=2)stOverOff(); }
function overMine(){ for(var i=SRC_CHAT.length-1;i>=0;i--)if(SRC_CHAT[i].w==='me')return SRC_CHAT[i].t||''; return ''; }
function overWords(rs,at){ var s=''; for(var i=Math.max(0,at);rs&&i<rs.length;i++)s+=' '+rs[i][0].transcript; return s.trim(); }
/* WORDS HEARD UNDER A LINE ARE HELD, NOT FILED. If they are the line's own
   words the echo removal is not working here, so the rest of this line is
   played with the microphone off, as before, and a second time ends it for
   the visit. */
function stOverHeld(e){
 var o=ST_OVER; if(!o.on)return;
 o.held=e.results; o.heldAt=o.heldAt<0?e.resultIndex:Math.min(o.heldAt,e.resultIndex);
 /* "shut up" is one short word and too little sound to cut a line by its loudness */
 if(lucHush(overWords(o.held,o.heldAt))){stOverCut(OVER.voice); return;}
 if(srcEcho(overWords(o.held,o.heldAt),SRC_VOICE.said,overMine())){
  o.on=false; o.held=null; o.heldAt=-1; stOverCarry(); stOverPause(); stOverStrike(); return; }
 /* words under a quieted line, or just after it carried on, are his */
 if(overWords(o.held,o.heldAt)&&(o.duck||performance.now()-o.was<OVER.most))stOverCut(o.duck?performance.now()-o.duck.at+o.duck.run:OVER.voice);}
/* words in the open: the recogniser and the cleaned sound do work together */
function stOverProof(){ST_OVER.deaf=0;}
function stOverFile(run){
 var o=ST_OVER, rs=o.held, at=o.heldAt; o.on=false; o.held=null; o.heldAt=-1;
 SRC_SPEECH_AT=performance.now()-run; SRC_SPEECH_MS=0; ST_MIC_HEARD=true;
 if(rs&&at>=0&&ST_REC&&ST_REC.onresult)ST_REC.onresult({resultIndex:at,results:rs});}
function stOverCut(run){
 var o=ST_OVER; if(!o.on||!ST_LISTEN||!ST_WANT_LISTEN||SRC_VOICE.force||stSafe())return;
 o.duck=null; o.was=0; o.strikes=0;
 if(SRC_VOICE.el){if(typeof talkLog==='function')talkLog('cut'); srcVoiceCut();}
 /* the tail (SRC_TAIL_MS) waits for a room to go quiet; he is already
    talking, so nothing waits */
 clearTimeout(SRC_VOICE.tail); SRC_VOICE.tail=0; ST_HUSH=false;
 stOverFile(run);}
/* EVERY 20 ms OF THE SOUND IS READ, HOWEVER LATE THE TIMER IS. The first cut
   read one short window each time the timer came round, and a page busy
   drawing brought it round late: his voice took 385 and 547 ms to cut a line
   in tests/talkover.js. The analyser keeps the last third of a second, so a
   late look reads all of what it missed. */
function stOverTick(){
 var o=ST_OVER, now=performance.now();
 if(!ST_LISTEN||!o.an){stOverClose(); return;}
 if(o.duck&&(o.duck.el!==SRC_VOICE.el||!o.on))stOverCarry();
 var line=ST_HUSH&&o.on, a=SRC_VOICE.el, step=OVER.step, hit=false, voiced=0, lvl;
 var size=Math.round(o.ctx.sampleRate*step/1000), k=Math.min(Math.floor((now-o.last)/step),Math.floor(o.buf.length/size));
 if(k<1)return;
 /* what is left over is read next time; what the buffer lost is not */
 o.last=Math.max(o.last+k*step,now-step);
 if(!line&&(ST_HUSH||a||SRC_NOD.el))return;
 /* the acknowledgement still finishing under a line is her voice too, and
    cuts nothing */
 if(line&&SRC_NOD.el&&!SRC_NOD.el.paused&&!SRC_NOD.el.ended)return;
 /* sounding from the first sound and not from the request: a second of
    loading would have been learnt as an echo of nothing */
 var sounding=!!(a&&a._playedAt&&!a.paused);
 o.an.getFloatTimeDomainData(o.buf);
 for(;k>0&&!hit;k--){
  var end=o.buf.length-(k-1)*size, s=0, i;
  for(i=end-size;i<end;i++)s+=o.buf[i]*o.buf[i];
  lvl=Math.sqrt(s/size);
  if(o.duck){ if(lvl>overBar(o.d)){o.duck.last=now-(k-1)*step; o.duck.loud+=step;} continue; }
  hit=overStep(o.d,lvl,step,line,sounding);
  if(!line&&lvl>overBar(o.d))voiced+=step;
 }
 if(hit){ var run=o.d.run; o.d.run=o.d.loud=o.d.quiet=0;
  /* and it was not CQ: left in, the rest of the line learnt his cough as its own echo and could not be talked over */
  o.d.pend=o.d.pendMs=0; stOverDuck(run); return; }
 if(o.duck&&(now-o.duck.last>OVER.carry||now-o.duck.at>OVER.most)){
  /* that much voice and not one word: the recogniser is not hearing him, and
     twice is enough. A door or a cough is short and counts for nothing */
  var real=o.duck.loud>=OVER.real; o.was=now; stOverCarry(); if(real)stOverStrike(); return;}
 if(line)return;
 /* the cleaned sound carries a voice and the recogniser says nothing: the two
    do not work together here, and hearing him matters more than this does */
 if(o.fed===ST_REC&&ST_REC_ON&&(o.deaf+=voiced)>OVER.deaf)stOverOff();}
/* The line and its tail are over and nobody cut it. True when the recogniser
   is to be left as it is. Words begun in the last moment of the line are kept;
   words with no voice under them are not his, so that recording is ended and
   its end starts a fresh one. */
function stOverLift(){
 var o=ST_OVER; if(!o.on)return false;
 var run=o.d?o.d.run:0;
 if(ST_REC_ON&&run>=100){stOverFile(run); return true;}
 /* words heard under the line with a voice too quiet to cut it are still his, 26 December, unless every
    one of them is hers coming back */
 var said=o.heldAt>=0?overWords(o.held,o.heldAt):'';
 if(ST_REC_ON&&said&&!earsOfLine(said,SRC_VOICE.said)){stOverFile(run); return true;}
 var dirty=o.heldAt>=0; if(dirty&&typeof talkLog==='function')talkLog('gone',{v:overWords(o.held,o.heldAt),by:'stOverLift'}); o.on=false; o.held=null; o.heldAt=-1; SRC_SPEECH_AT=0;
 if(ST_REC_ON&&dirty)stOverPause();
 return ST_REC_ON;}
