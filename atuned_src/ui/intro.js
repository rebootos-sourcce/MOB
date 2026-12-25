/* ============================================================
   THE INTRO, 22 December, the owner: "Build intro M." (film O since 24 December, two rounds past M.) It replaces the eight
   second boot sheet. ui/introfilm.js is the picture, ui/introaudio.js the
   sound, and this is when they play and how they give the screen back.

     first visit   a single point of light waits. A tap, a click, Enter or
                   Space starts the film with sound. Untouched for a second
                   and a half, it starts silently, and a press at any moment
                   after that brings the score in where the film is, without
                   skipping (24 December, "Build faster intro").
     the cut       the first visit plays from INTRO_FIRST_FROM, up from
                   black, to the end: about nine seconds. play('film',0) is
                   the whole film, kept for story mode.
     returning     a 2.4 second tune in from the film's own ending: SeaQ lit,
                   the wave, the glint. Silent unless sound is already open.
     skip          the Skip control and Escape in the film; any press in the
                   short one. The app within 200ms, the sound faded.
     hand off      the last frame is the live page. The dial's place and size
                   are read off the page on every frame of the travel, so the
                   film lands on it at any window size. A page with no dial
                   (the door, onboarding, another tab) gets SeaQ dimming at
                   the centre and the same wave.
     the door      24 December, the owner: "fade out and then pop login".
                   With the login card waiting underneath (LOGIN.open, which
                   loginOpen and loginNewOpen set and a held session never
                   does), there is no landing. The card is held unpainted,
                   the film fades to the plain ground, the sheet goes, and
                   only then the card pops. Skip and Escape fade in 200ms
                   first. Reduced motion: the card is simply there.
     never blocks  no WebGL, a throw, a lost context or frames too slow to
                   watch: the sheet leaves at once. The film's clock is the
                   audio clock, or the wall clock when silent, so a slow
                   device drops frames and never drifts.
     reduced motion  no film: the lit mark and name fade in and out.

   #boot is written in shell/body.html with a small script that owns the
   presses from the first paint; this module takes them from it. The app
   loads underneath the whole time. When the sheet goes: body.booted, the
   Field's entrance (enterLift) and the face handed to the Journal
   (uniHandBack), the same hand off points as before.

   Under ?dev=1 on a file or localhost (DEV_SKIP, ui/login.js) there is no
   intro, unless the address also carries intro=1, the gate's way in.

   window.ATU_INTRO is what tests/introfilm.js reads.
   ============================================================ */
var INTRO_SEEN_KEY='source.intro.seen';
var INTRO_IDLE_MS=1500, INTRO_END=16.33, INTRO_TUNE_FROM=13.93;
/* where the first visit's cut starts, in the score's own seconds: beat 11 at
   90 BPM, a new chord and a new seat note, so nothing new is entered half
   way. 0 here is the whole film. */
var INTRO_FIRST_FROM=7.333;
/* seconds: the cut's picture and score coming up, and the score joining a
   film already playing */
var INTRO_FADE=.4, INTRO_TAP_FADE=.3;
/* the score's level into the shared stage: mastered at a peak of -1.6 dBFS,
   this puts it near -10.7, over the loudest press and no longer a jolt */
var INTRO_LEVEL=.35;
/* the door's ending: from the score's own second INTRO_OUT_AT, where SeaQ
   seats, the picture goes out over INTRO_OUT_S. The score is not touched. A
   press that skips fades it in INTRO_SKIP_OUT_MS. INTRO_GROUND is #login's. */
var INTRO_OUT_AT=14.33, INTRO_OUT_S=.35, INTRO_SKIP_OUT_MS=200, INTRO_GROUND='#06060a';
var INTRO={state:'loading',why:null,mode:null,t:0,frames:0,quality:0,sound:false,landing:null,counts:null,started:null,gone:null,hold:null,pressed:null};

function introStart(){
 var el=document.getElementById('boot'); if(!el||INTRO.state!=='loading')return;
 window.ATU_INTRO=INTRO;
 /* the whole film from 0, for story mode */
 INTRO.play=play;
 el.classList.add('intro-run');
 var cv=document.getElementById('intro-gl'), fx=document.getElementById('intro-fx'), skipB=document.getElementById('intro-skip');
 var film=null, g2=null, raf=0, idle=0, watchdog=0, ac=null, src=null, gain=null, buf=null, bufWait=null;
 var beat=0, seenT=-1, seenAt=0, t0=0, from=0, end=INTRO_END, prev=0, lastNow=0, hiddenAt=0, spans=[];
 var REDU=false;
 try{ REDU=rbStill()||matchMedia('(prefers-reduced-motion:reduce)').matches; }catch(e){}

 function lift(){ try{ if(typeof enterLift==='function')enterLift(); }catch(e){} }
 function face(){ try{ if(typeof uniHandBack==='function')uniHandBack(); }catch(e){} }
 /* is the login card what waits under the sheet? Read each time it matters,
    because the door can open after the film has started */
 function door(){ try{ return typeof LOGIN!=='undefined'&&!!LOGIN.open; }catch(e){ return false; } }
 /* the card arrives after the film, never under it: body.intro-over holds it
    unpainted until the sheet is out of the document */
 function pop(){
  document.body.classList.remove('intro-over');
  var c=door()&&!REDU&&document.querySelector('#login>.login-card'); if(!c)return;
  c.classList.add('intro-pop');
  c.addEventListener('animationend',function done(e){
   if(e.target!==c)return; c.classList.remove('intro-pop'); c.removeEventListener('animationend',done); }); }
 function stopSound(fadeS){
  if(!src)return; var s=src, gn=gain; src=null;
  try{ var n=ac.currentTime; gn.gain.cancelScheduledValues(n); gn.gain.setValueAtTime(gn.gain.value,n);
   gn.gain.linearRampToValueAtTime(0,n+fadeS); s.stop(n+fadeS+.01); }catch(e){}
  INTRO.sound=false; }
 function drop(){
  if(INTRO.gone!==null)return; INTRO.gone=performance.now();
  try{ if(film)film.free(); }catch(e){}
  film=null;
  try{ cv.width=cv.height=fx.width=fx.height=1; }catch(e){}
  if(el.parentNode)el.parentNode.removeChild(el);
  document.body.classList.add('booted');
  pop(); lift(); face(); }
 /* every way out comes through here, once */
 function finish(why){
  if(INTRO.state==='done')return;
  var was=INTRO.state; INTRO.state='done'; INTRO.why=why;
  cancelAnimationFrame(raf); clearTimeout(idle); clearTimeout(watchdog); clearInterval(beat);
  document.removeEventListener('visibilitychange',vis);
  window.__introPress=null;
  if(why==='skip'){
   stopSound(.06);
   if(door()&&!REDU){
    el.style.background=INTRO_GROUND; el.classList.add('intro-out');
    setTimeout(drop,INTRO_SKIP_OUT_MS+20); }
   else{ el.classList.add('intro-gone');
    setTimeout(drop,40); } }
  else{ if(why!=='end')stopSound(.03); drop(); }
  return was; }
 function bail(why,e){ INTRO.error=String((e&&e.message)||e||''); finish(why); }

 /* ---- sound ---- */
 function hiddenNow(){ return !!document.hidden; }
 function soundOn(){
  try{ if(typeof sfxIsOn==='function'&&!sfxIsOn())return false;
   if(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.quiet)return false; }catch(e){}
  return true; }
 function decode(){
  if(bufWait)return bufWait;
  bufWait=new Promise(function(res,rej){
   var s=atob(INTRO_AUDIO_B64), u=new Uint8Array(s.length); for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
   var O=window.OfflineAudioContext||window.webkitOfflineAudioContext;
   var p=new O(2,1,48000).decodeAudioData(u.buffer,res,rej); if(p&&p.then)p.then(res,rej); });
  bufWait.then(function(b){buf=b;},function(){});
  return bufWait; }
 /* opened inside the press that allows it; one context with the app's own */
 function audioCtx(){
  try{
   if(window.__introAC&&typeof BED_AC!=='undefined'&&!BED_AC)BED_AC=window.__introAC;
   var c=typeof sfxCtx==='function'?sfxCtx():window.__introAC;
   return c||null; }catch(e){ return null; } }
 function sound(){
  if(!soundOn())return;
  ac=audioCtx(); if(!ac)return;
  var go=function(){
   if(src||(INTRO.state!=='film'&&INTRO.state!=='tune')||!buf)return;
   if(ac.state!=='running')return;
   /* the silent film's clock is read now, not at the last frame drawn, which
      on a slow device is some way back */
   var at=Math.max(from,INTRO.t);
   if(INTRO.hold===null&&!hiddenNow())at=Math.max(at,from+(performance.now()-prev)/1000);
   if(at>=buf.duration)return;
   /* THE FILM TAKES THE SAME DOOR AS EVERY OTHER SOUND, 25 December: it went
      straight to the speakers at the level it was mastered at, about 15 dB
      over the loudest press in the app, and was the first thing a person
      heard. gain is the fade and lv the level, so the fade still ends at one. */
   src=ac.createBufferSource(); gain=ac.createGain(); src.buffer=buf; src.connect(gain);
   var lv=ac.createGain(); lv.gain.value=INTRO_LEVEL; gain.connect(lv);
   lv.connect(typeof sndOut==='function'?sndOut(ac):ac.destination);
   var f=INTRO.state!=='film'?0:at-from>.1?INTRO_TAP_FADE:from>0?INTRO_FADE:0;
   if(f){ gain.gain.setValueAtTime(0,ac.currentTime); gain.gain.linearRampToValueAtTime(1,ac.currentTime+f); }
   src.start(0,at); t0=ac.currentTime-at; INTRO.sound=true; INTRO.joined={at:at,t0:t0,fade:f};
   /* the shared context's idle nap (ui/sound.js) must not fall inside the
      film; it is set again as the film's own sound runs out */
   try{ clearTimeout(SFX_NAP); sfxNapLater((buf.duration-at+5)*1000); }catch(e){} };
  decode().then(function(){ go(); try{ if(ac.state!=='running'){var r=ac.resume(); if(r&&r.then)r.then(go,function(){});} }catch(e){} },function(){}); }

 /* ---- the clock: the audio's when it is running, the wall's when not ---- */
 function clock(now){
  var t;
  if(src&&ac.state==='running'){ t=ac.currentTime-t0; prev=now-(t-from)*1000; }
  else t=from+(now-prev)/1000;
  return Math.max(INTRO.t,t); }

 /* ---- where it lands ---- */
 function dial(){
  try{
   if(typeof S==='undefined'||S.tab!==TABREAL(TAB.STORY))return null;
   if(typeof LOGIN!=='undefined'&&LOGIN.open)return null;
   var c=document.getElementById('srcface'); if(!c||!window.SrcFace)return null;
   var b=c.getBoundingClientRect(), r=window.SrcFace.rim();
   if(!(b.width>0&&b.height>0&&r.rf>40))return null;
   var x=b.left+b.width/2, y=b.top+b.height/2;
   /* something standing over the dial's centre means this page is not showing it */
   var at=document.elementsFromPoint(x,y).filter(function(n){return !el.contains(n);})[0];
   if(!at||!at.closest('#stuni,.st-glow'))return null;
   return {x:x,y:y,r:r.rf,dial:true}; }catch(e){ return null; } }
 /* the window onto the 1920 by 1080 film space: the film's own frame on a
    wide screen, a taller one on a phone, and on the way home the frame that
    puts SeaQ exactly on the live dial */
 function view(t,w,h){
  var a=w/h, vw, vh, oy;
  if(a<1){ vw=900; vh=900/a; oy=561-vh/2; }
  else{ vh=1080; vw=1080*a; if(vw<1350){vw=1350; vh=1350/a;} oy=540-vh/2; }
  var ox=960-vw/2, s0=w/vw, x0=(960-ox)*s0, y0=(561-oy)*s0;
  var k=film.go(t), to=k>0?dial():null, T=to||{x:x0,y:y0,r:257.5*s0,dial:false};
  var s=s0+(T.r/257.5-s0)*k, x=x0+(T.x-x0)*k, y=y0+(T.y-y0)*k;
  INTRO.landing={x:x,y:y,r:257.5*s,dial:T.dial};
  return {V:{ox:960-x/s,oy:561-y/s,w:w/s,h:h/s,bars:a>=1.3},to:T}; }

 /* the cut comes up from black: the canvases are thinned over the sheet's own
    near black, never over the app, and by the film's clock */
 function rise(t){
  var k=from>0&&INTRO.state==='film'?Math.max(0,Math.min(1,(t-from)/INTRO_FADE)):1;
  /* at the door the same canvases, and Skip, go out again at the end, over
     the ground: nothing of the app shows through the film */
  var d=door(), out=d?Math.max(0,Math.min(1,(INTRO_OUT_AT+INTRO_OUT_S-t)/INTRO_OUT_S)):1;
  cv.style.opacity=fx.style.opacity=k*out<1?String(k*out):'';
  skipB.style.opacity=out<1?String(out):'';
  el.style.background=k<1?'#010207':d?INTRO_GROUND:''; }

 /* ---- one frame ---- */
 function paint(t,fade){
  var w=el.clientWidth||innerWidth, h=el.clientHeight||innerHeight, q=INTRO.quality;
  var d=Math.min(window.devicePixelRatio||1,1.5)*[1,.8,.65][q];
  if(w*h*d*d>2200000)d=Math.sqrt(2200000/(w*h));
  var cw=Math.max(2,Math.round(w*d)), ch=Math.max(2,Math.round(h*d));
  film.size(cw,ch,q?.5:1);
  if(fx.width!==cw||fx.height!==ch){fx.width=cw;fx.height=ch;}
  /* film O: the picture leads the score by 0.075 s */
  var ft=INTRO.hold!==null?t:Math.min(17,t+.075);
  var v=view(ft,w,h);
  var H_={dial:v.to.dial,fade:fade===undefined?1:fade};
  film.render(ft,v.V,H_);
  film.overlay(g2,ft,v.V,H_); }
 /* slow frames cost quality before they cost motion; unwatchable ones cost
    the film */
 function measure(ms){
  if(INTRO.mode!=='film')return;
  INTRO.frames++; if(INTRO.frames<3)return;
  spans.push(ms);
  var mean=function(){return spans.reduce(function(a,b){return a+b;},0)/spans.length;};
  INTRO.ms=mean();
  /* measured over the first 20 frames: well over a frame's time goes straight
     to the lightest drawing, a little over takes one step at a time */
  if(spans.length===4){
   if(INTRO.quality===2){ if(mean()>700)bail('slow',Math.round(mean())+'ms a frame'); else if(mean()>100)return; }
   else if(mean()>100){ INTRO.quality=2; spans.length=0; return; } }
  if(spans.length>=16){
   if(INTRO.quality<2&&mean()>22)INTRO.quality++;
   spans.length=0; } }
 function frame(){
  raf=0; if(INTRO.state!=='film'&&INTRO.state!=='tune')return;
  try{
   var now=performance.now(), t=clock(now);
   /* hold: a gate or a still frame pins the film at one moment */
   if(INTRO.hold!==null){t=INTRO.hold; clearTimeout(watchdog);}
   /* at the door the end waits for a frame drawn fully out, so a slow device
      cannot take the sheet down with the picture still on it */
   else if(door()?t>=INTRO_OUT_AT+INTRO_OUT_S&&cv.style.opacity==='0':t>=end){finish('end');return;}
   INTRO.t=t;
   paint(t,INTRO.state==='tune'?Math.min(1,(t-from)/.25):1);
   rise(t);
   if(!el.classList.contains('intro-live'))el.classList.add('intro-live');
   /* the Field's entrance starts as the wave leaves, where it can be seen */
   /* at the door the sheet never lands: it keeps the presses until it goes */
   if(t>14.33){lift(); if(!door())el.classList.add('intro-landed');}
   if(lastNow&&INTRO.hold===null)measure(now-lastNow);
   lastNow=now;
  }catch(e){bail('error',e);return;}
  if(!raf&&INTRO.state!=='done'&&!document.hidden)raf=requestAnimationFrame(frame); }

 function play(state,a){
  clearTimeout(idle);
  INTRO.state=state; INTRO.mode=state; from=a; INTRO.from=a; INTRO.t=a; prev=performance.now(); INTRO.started=prev;
  el.setAttribute('data-state',state);
  face();
  /* a film that stops moving (no frames, or a clock that has frozen) is let
     go in three seconds, well inside what the old boot sheet took */
  seenT=-1; clearInterval(beat); beat=setInterval(function(){
   var n=performance.now();
   if(document.hidden||INTRO.hold!==null||INTRO.t!==seenT){seenT=INTRO.t;seenAt=n;return;}
   if(n-seenAt>3000)finish('stall'); },500);
  try{ if(state==='film')localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
  clearTimeout(watchdog); watchdog=setTimeout(function(){finish('watchdog');},(end-a)*1000+4000);
  if(!document.hidden)raf=requestAnimationFrame(frame); }

 function vis(){
  if(document.hidden){
   hiddenAt=performance.now(); cancelAnimationFrame(raf); raf=0; clearTimeout(watchdog); clearTimeout(idle);
   if(ac&&src)try{ac.suspend();}catch(e){} }
  else{
   if(INTRO.state==='wait')arm();
   else if(INTRO.state==='film'||INTRO.state==='tune'){
    if(hiddenAt)prev+=performance.now()-hiddenAt;
    if(ac&&src)try{ac.resume();}catch(e){}
    lastNow=0;
    watchdog=setTimeout(function(){finish('watchdog');},(end-INTRO.t)*1000+4000);
    raf=requestAnimationFrame(frame); } } }
 function arm(){ clearTimeout(idle); idle=setTimeout(function(){ if(INTRO.state==='wait')play('film',INTRO_FIRST_FROM); },INTRO_IDLE_MS); }

 /* ---- the presses, handed over by the script in shell/body.html ---- */
 function press(p){
  var st=INTRO.state; INTRO.pressed=p.ts;
  if(p.key==='Tab'){ if(st==='film')try{skipB.focus();}catch(e){} return; }
  if(p.key==='Escape'){ if(st!=='done')finish('skip'); return; }
  var go=!p.key||p.key==='Enter'||p.key===' ';
  /* a press the app already has, on the landed sheet: it only brings the
     score in */
  if(p.late){ if(st==='film'&&go)sound(); return; }
  if(st==='wait'){ if(go){ sound(); play('film',INTRO_FIRST_FROM); } return; }
  if(st==='film'){ if(go){ if(p.skip)finish('skip'); else sound(); } return; }
  if(st==='tune')finish('skip'); }

 /* ---- the short stills for reduced motion ---- */
 function still(){
  INTRO.state='reduced'; el.setAttribute('data-state','reduced');
  try{ localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
  paint(11.07);
  el.classList.add('intro-live','intro-still');
  cv.style.opacity='0';
  requestAnimationFrame(function(){requestAnimationFrame(function(){cv.style.opacity='1';});});
  setTimeout(function(){el.classList.add('intro-gone');},700);
  setTimeout(function(){finish('end');},1050); }

 try{
  var q=location.search||'';
  if(typeof DEV_SKIP!=='undefined'&&DEV_SKIP&&!/(?:^|[?&])intro=1(?:&|$)/.test(q)){ finish('dev'); return; }
  var held=window.__introHeld; window.__introHeld=null;
  if(held&&held.key==='Escape'){ finish('skip'); return; }
  var seen=el.getAttribute('data-mode')==='tune';
  document.body.classList.add('intro-over');
  window.__introPress=press;
  document.addEventListener('visibilitychange',vis);
  face();
  if(REDU&&door()){
   try{ localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
   finish('end'); return; }
  film=atuIntroFilm(cv); g2=fx.getContext('2d');
  INTRO.counts=film.counts;
  cv.addEventListener('webglcontextlost',function(){ if(INTRO.state!=='done')finish('context'); });
  if(REDU){ still(); return; }
  if(seen){
   if(held){ finish('skip'); return; }
   try{ if(typeof BED_AC!=='undefined'&&BED_AC&&BED_AC.state==='running')decode().then(sound,function(){}); }catch(e){}
   play('tune',INTRO_TUNE_FROM); return; }
  decode().catch(function(){});
  if(held){ INTRO.state='wait'; press(held); return; }
  INTRO.state='wait'; el.setAttribute('data-state','wait');
  /* one frame drawn out of sight, so the shaders are built before the press */
  paint(INTRO_FIRST_FROM);
  if(!document.hidden)arm();
 }catch(e){ bail('error',e); } }

/* after the start up has finished, never before: the page the film hands to
   has to exist. A start up that dies is the boot guard's, shell/guard.html,
   which takes #boot down itself. */
(function(){
 if(typeof document==='undefined'||!document.getElementById('boot'))return;
 var root=document.documentElement;
 var when=function(){ if(root.getAttribute('data-boot')!=='ok')return false; setTimeout(introStart,0); return true; };
 if(when())return;
 var mo=new MutationObserver(function(){ if(when())mo.disconnect(); });
 mo.observe(root,{attributes:true,attributeFilter:['data-boot']});
})();
