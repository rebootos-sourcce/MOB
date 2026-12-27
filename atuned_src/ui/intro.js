/* ============================================================
   THE INTRO, 22 December, the owner: "Build intro M." (film O since 24 December, two rounds past M.) It replaces the eight
   second boot sheet. ui/introfilm.js is the picture, ui/introaudio.js the
   sound, and this is when they play and how they give the screen back.

     first visit   a single point of light waits, a quiet ring opening and
                   closing round it, Skip beside it. The film never starts by
                   itself (25 December, the owner: "the audio doesn't play for
                   the intro animation"): the tap, click, Enter or Space that
                   starts it starts the score in the same gesture, which is
                   the only way a browser lets sound begin.
     no press      26 December, the owner, asked whether five seconds with no
                   press should go on to sign in: "Moves on by itself." The
                   sheet leaves the way Skip leaves it, silent. The five
                   seconds count only while the page is in view, and a Tab
                   starts them again. The visit counts as seen, so nobody
                   waits on the light twice.
     the cut       the first visit plays from INTRO_FIRST_FROM, up from
                   black, to the end: about nine seconds. play('film',0) is
                   the whole film, kept for story mode.
     returning     three seconds. 27 December, the owner: "Because it's so
                   short, it starts where the music sounds like it's actually
                   in mid tone, so we don't get a hook tone. It sounds like
                   it's like cut off. So maybe we make the intro a second and a
                   half longer." It used to start 50 ms into the third of the
                   score's four single notes. Now it starts in the breath
                   before the first, dark, the sound up from nothing and a
                   point of light on SeaQ's core. Each of the four notes opens
                   the circle one step, the edge in the colour of the seat that
                   note belongs to: the inner rings, the outer rings, the
                   whole dial, the whole night. Then the night closes on it and the
                   rings rest, as before.
                   The score only if sound is already allowed, and then the
                   film waits on its own dark, 300 ms at most, for the score
                   to be decoded, so both set off together. Late, it joins
                   on the start of one of the four notes still to come, never
                   between them, and after the fourth not at all.
     skip          the Skip control and Escape in the film; any press in the
                   short one. The app within 200ms, the sound faded.
     hand off      25 December, the owner: "That alpha dissolve is what's
                   making it look bad." No part of the film is ever see-through
                   over the page. A hard round edge closes in from the corners,
                   the live page standing outside it, and lands on SeaQ's own
                   rim on the last big note; SeaQ holds lit, then the seven
                   rings go to rest one per chime, each a hard edged hole onto
                   the live dial. The dial's place and size are read off the
                   page on every frame, so it lands at any window size. A page
                   with no dial (onboarding, another tab) has the edge close on
                   SeaQ at the centre and then shut.
     the door      24 December, the owner: "fade out and then pop login";
                   25 December, over it: "Use the circle there too".
                   With the login card waiting underneath (LOGIN.open, which
                   loginOpen and loginNewOpen set and a held session never
                   does), there is no landing. The card is held unpainted,
                   the edge closes onto SeaQ over the plain ground and
                   shuts to a point, the sheet goes, and
                   only then the card pops. Skip and Escape fade in 200ms
                   first. Reduced motion: the card is simply there.
     never blocks  no WebGL, a throw, a lost context or frames too slow to
                   watch: the sheet leaves at once. The film's clock is the
                   audio clock, or the wall clock when silent, so a slow
                   device drops frames and never drifts.
     speed         25 December, "it chugs slow". While the film covers the
                   page, SeaQ's own face, the page's loop and its animations
                   rest, and wake for the landing, just before the first ring
                   opens onto the live dial. The
                   live drawing starts at the lighter setting and steps up
                   only if frames are fast.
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
var INTRO_END=16.33, INTRO_TUNE_FROM=12.06, INTRO_TUNE_END=15.03;
/* the ending, all in the score's seconds. The edge sets off at INTRO_EDGE_AT
   (the short one later, after its circle of light) and is on the rim at
   INTRO_LAND; the rings rest from INTRO_REST, a chime apart */
var INTRO_EDGE_AT=13.78, INTRO_TUNE_EDGE_AT=13.92, INTRO_LAND=14.32;
/* the short one's opening. INTRO_NOTES: where the four notes start in the
   decoded score, measured to a millisecond or two; INTRO_SEATS the seat each
   belongs to; INTRO_STEPS the circle's radius after the breath and as it rests
   after each of the first three, film units, each in a gap between SeaQ's
   rings. The fourth opens the whole window by INTRO_OPENED */
var INTRO_NOTES=[12.762,13.145,13.512,13.879], INTRO_SEATS=[2,1,3,4], INTRO_STEPS=[26,122,213,322], INTRO_OPENED=14.02;
/* the score may come up from nothing until here, and be whole for the first
   note. After it, only on a note: this far ahead of it, over this soft edge.
   Where sound is allowed, the short one waits this long at most, on its own
   dark, for the score to be decoded, so the two set off together */
var INTRO_BREATH=12.46, INTRO_CUE_MS=300, INTRO_NOTE_LEAD=.012, INTRO_NOTE_EDGE=.01;
/* film units: SeaQ's rim, its rings, the radii their colours sit on */
var INTRO_R=256.9, INTRO_B=[0,53,79,105,131,157,183,209,258], INTRO_LR=[47,67,92,117,143,171,198];
var INTRO_COL=['#EF6B63','#F0A45A','#E9CC70','#62DBAA','#62C2E4','#8398EC','#AF86E6'];
var INTRO_DARK='#010207';
/* the page's own round buttons, nudged by the landing */
var INTRO_NUDGE='#strtalk,.stkey,.sthello,#stcd-avatar,#stqrlaunch,#stcd-ritual';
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
/* the door's ending, 25 December, the owner: "Use the circle there too". The
   same edge closes onto SeaQ over the plain ground, rests, then shuts to a
   point from INTRO_DOOR[0] to INTRO_DOOR[1], and the card pops. Nothing fades
   and the score is not touched. A press that skips still goes out in
   INTRO_SKIP_OUT_MS. INTRO_GROUND is #login's. */
var INTRO_DOOR=[14.5,14.85], INTRO_SKIP_OUT_MS=200, INTRO_GROUND='#06060a';
/* how long the light waits for a press before it goes on by itself */
var INTRO_IDLE_MS=5000;
/* cubic bezier, and a ring of the bell: the curves of the approved ending */
function introBz(x1,y1,x2,y2){ return function(x){ x=Math.max(0,Math.min(1,x)); var u=x;
 for(var k=0;k<9;k++){ var m=1-u, f=3*x1*u*m*m+3*x2*u*u*m+u*u*u-x, d=3*x1*m*m+6*(x2-x1)*u*m+3*(1-x2)*u*u; if(Math.abs(d)<1e-6)break; u=Math.max(0,Math.min(1,u-f/d)); }
 var n=1-u; return 3*y1*u*n*n+3*y2*u*u*n+u*u*u; }; }
function introSeg(t,a,b,e){ var u=Math.max(0,Math.min(1,(t-a)/(b-a))); return e?e(u):u; }
/* where a score that is ready at `at` may enter the short one: {wait, off,
   fade}, or null when no note is left to enter on */
function introEntry(at){
 if(at<=INTRO_BREATH)return {wait:0,off:at,fade:Math.min(INTRO_FADE,INTRO_NOTES[0]-.03-at)};
 for(var i=0;i<4;i++){ var n=INTRO_NOTES[i]-INTRO_NOTE_LEAD; if(at<n)return {wait:n-at,off:n,fade:INTRO_NOTE_EDGE}; }
 return null; }
/* the circle at t, film units: a step to a note, a little past its rest, then
   drawn in to it while it waits for the next, so the next has something to
   spring from */
function introOpenR(t,far){
 var R=INTRO_STEPS, r=R[0]*INTRO_SHUT(introSeg(t,INTRO_TUNE_FROM,INTRO_NOTES[0]-.15));
 for(var i=0;i<4;i++){ var T=INTRO_NOTES[i]-.03; if(t<T)break;
  var b=i<3?R[i+1]*1.04:far; r=R[i]+(b-R[i])*INTRO_STEP(introSeg(t,T,T+.17));
  if(i<3)r-=(b-R[i+1])*INTRO_SHUT(introSeg(t,T+.17,INTRO_NOTES[i+1]-.03)); }
 return r; }
function introRing(d,A,w,tau){ return d<=0?0:A*Math.exp(-d/tau)*Math.sin(d*w); }
var INTRO_IN=introBz(.55,0,.92,.62), INTRO_STEP=introBz(.3,.2,.3,1.25),
    INTRO_TAIL=introBz(.5,0,.6,1), INTRO_SHUT=introBz(.5,0,.6,1);
/* the page under the film rests: ui/srcface.js, ui/ui.js loop, and whatever
   CSS is animating. A finite animation is run to its end; an endless one is
   held and let go again */
var INTRO_HELD_ANIMS=null;
function atuRest(on){
 try{
  if(on===!!window.ATU_REST)return;
  window.ATU_REST=on;
  if(window.SrcFace&&window.SrcFace.rest)window.SrcFace.rest(on);
  if(on){ INTRO_HELD_ANIMS=[];
   (document.getAnimations?document.getAnimations():[]).forEach(function(a){
    var t=a.effect&&a.effect.target; if(!t||(t.closest&&t.closest('#boot,#login')))return;
    if(a.effect.getTiming().iterations===Infinity){ a.pause(); INTRO_HELD_ANIMS.push(a); }
    else try{ a.finish(); }catch(e){} }); }
  else{ (INTRO_HELD_ANIMS||[]).forEach(function(a){ try{ a.play(); }catch(e){} }); INTRO_HELD_ANIMS=null; }
 }catch(e){} }
var INTRO={state:'loading',why:null,mode:null,t:0,frames:0,quality:2,sound:false,landing:null,edge:null,hole:0,counts:null,started:null,gone:null,hold:null,pressed:null};

function introStart(){
 var el=document.getElementById('boot'); if(!el||INTRO.state!=='loading')return;
 window.ATU_INTRO=INTRO;
 /* the whole film from 0, for story mode */
 INTRO.play=play;
 el.classList.add('intro-run');
 var cv=document.getElementById('intro-gl'), fx=document.getElementById('intro-fx'), skipB=document.getElementById('intro-skip');
 var film=null, g2=null, raf=0, watchdog=0, ac=null, src=null, gain=null, buf=null, bufWait=null;
 var stepped=false, beat=0, idle=0, seenT=-1, seenAt=0, t0=0, from=0, end=INTRO_END, prev=0, lastNow=0, hiddenAt=0, spans=[];
 var inked=false, REDU=false, box=document.getElementById('intro-film'), nudged=null, pageInk=null;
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
  film=null; nudge(0);
  try{ cv.width=cv.height=fx.width=fx.height=1; }catch(e){}
  if(el.parentNode)el.parentNode.removeChild(el);
  document.body.classList.add('booted');
  pop(); lift(); face(); }
 /* every way out comes through here, once */
 function finish(why){
  if(INTRO.state==='done')return;
  var was=INTRO.state; INTRO.state='done'; INTRO.why=why;
  cancelAnimationFrame(raf); clearTimeout(watchdog); clearInterval(beat); clearTimeout(idle);
  atuRest(false);
  document.removeEventListener('visibilitychange',vis);
  window.__introPress=null;
  if(why==='skip'||why==='idle'){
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
 /* the light waits INTRO_IDLE_MS of time in view, then goes on */
 function idleOn(){ clearTimeout(idle);
  if(INTRO.state!=='wait'||document.hidden)return;
  idle=setTimeout(function(){ if(INTRO.state!=='wait')return;
   try{ localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
   finish('idle'); },INTRO_IDLE_MS); }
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
   /* the silent film's clock is read now, not at the last frame drawn, which
      on a slow device is some way back */
   var at=Math.max(from,INTRO.t);
   if(INTRO.hold===null&&!hiddenNow())at=Math.max(at,from+(performance.now()-prev)/1000);
   if(at>=buf.duration)return;
   var E=INTRO.state==='tune'?introEntry(at):{wait:0,off:at,fade:at-from>.1?INTRO_TAP_FADE:from>0?INTRO_FADE:0};
   if(!E)return;
   /* THE FILM TAKES THE SAME DOOR AS EVERY OTHER SOUND, 25 December: it went
      straight to the speakers at the level it was mastered at, about 15 dB
      over the loudest press in the app, and was the first thing a person
      heard. gain is the fade and lv the level, so the fade still ends at one. */
   src=ac.createBufferSource(); gain=ac.createGain(); src.buffer=buf; src.connect(gain);
   var lv=ac.createGain(); lv.gain.value=INTRO_LEVEL; gain.connect(lv);
   lv.connect(typeof sndOut==='function'?sndOut(ac):ac.destination);
   var f=E.fade, on=ac.currentTime+E.wait;
   if(f){ gain.gain.setValueAtTime(0,on); gain.gain.linearRampToValueAtTime(1,on+f); }
   src.start(E.wait?on:0,E.off); t0=on-E.off; INTRO.sound=true; INTRO.joined={at:E.off,t0:t0,fade:f};
   /* the shared context's idle nap (ui/sound.js) must not fall inside the
      film; it is set again as the film's own sound runs out */
   try{ clearTimeout(SFX_NAP); sfxNapLater((buf.duration-at+5)*1000); }catch(e){} };
  /* IN THE PRESS ITSELF: the context is woken and the score is started before
     the handler returns, which is what every browser asks for. Decoded while
     the point waited; a press that beat the decode joins when it lands */
  try{ if(ac.state!=='running'){ var r=ac.resume(); if(r&&r.then)r.then(function(){},function(){}); } }catch(e){}
  if(buf)go(); else decode().then(go,function(){});
  /* a context that never woke would let the score in at some later press */
  setTimeout(function(){ if(src&&ac.state!=='running')stopSound(0); },700); }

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
  /* the short one keeps SeaQ still in its circle: the film is still lowering
     it from the title's place, and is done by the landing */
  var fy=INTRO.mode==='tune'?film.centre(t):561;
  var k=film.go(t), to=k>0?dial():null, T=to||{x:x0,y:y0,r:257.5*s0,dial:false};
  if(k<=0&&t>=INTRO_EDGE_AT)T.dial=false;
  var s=s0+(T.r/257.5-s0)*k, x=x0+(T.x-x0)*k, y=y0+(T.y-y0)*k;
  INTRO.landing={x:x,y:y,r:257.5*s,dial:T.dial};
  return {V:{ox:960-x/s,oy:fy-y/s,w:w/s,h:h/s,bars:a>=1.3},to:T}; }

 /* the cut comes up from black, over the sheet's own near black, never over
    the app, and by the film's clock. The sheet stays near black until the
    edge starts to close; only then is the page allowed to show, outside it */
 function rise(t){
  var k=from>0&&INTRO.state==='film'?Math.max(0,Math.min(1,(t-from)/INTRO_FADE)):1;
  /* at the door the edge closes over the ground: nothing of the app shows
     outside it, and Skip goes as the edge sets off */
  var d=door();
  cv.style.opacity=fx.style.opacity=k<1?String(k):'';
  skipB.style.visibility=d&&INTRO.edge?'hidden':'';
  el.classList.toggle('intro-closing',!!INTRO.edge&&!d);
  el.style.background=d?INTRO_GROUND:INTRO.edge?'transparent':INTRO_DARK; }

 /* ---- the ending: what of the film is left on the screen at time t ----
    edge the outer circle (null: the whole window), hole the radius the live
    dial shows through, both in CSS pixels about SeaQ's centre */
 function shape(t,L,w,h){
  var S_={clip:null,hole:0,sq:1,u:L.r/INTRO_R,gone:false};
  var T0=INTRO.mode==='tune'?INTRO_TUNE_EDGE_AT:INTRO_EDGE_AT;
  if(t<T0)return S_;
  if(t<INTRO_LAND){
   var far=1.034*Math.hypot(Math.max(L.x,w-L.x),Math.max(L.y,h-L.y));
   var e=INTRO_IN(introSeg(t,T0,INTRO_LAND));
   S_.clip=far+(L.r-far)*e; return S_; }
  if(!L.dial){
   var D=door()?INTRO_DOOR:[14.95,15.3];
   S_.clip=L.r*(1-introSeg(t,D[0],D[1],INTRO_SHUT)); S_.gone=S_.clip<=0; return S_; }
  S_.sq=1-introRing(t-INTRO_LAND,.05,24,.085);
  S_.clip=L.r*S_.sq;
  var u=restR(t); S_.hole=u*S_.u; S_.gone=u>=INTRO_R+2;
  return S_; }
 /* the dark opens from the flower outward, one ring to a note, on a hard edge */
 function restT(i){ return INTRO.mode==='tune'?14.46+.045*i:14.95+.09*i; }
 function restR(t){
  var d=INTRO.mode==='tune'?.07:.085, r=0;
  for(var i=0;i<7;i++)r+=(INTRO_B[i+1]-INTRO_B[i])*INTRO_STEP(introSeg(t,restT(i)-.02,restT(i)-.02+d));
  return r+(INTRO_R+2-INTRO_B[7])*INTRO_TAIL(introSeg(t,restT(6)+.07,restT(6)+.21)); }
 function disc(c,x,y,r){ c.beginPath(); c.arc(x,y,Math.max(0,r),0,Math.PI*2); }
 function paper(){
  if(pageInk)return pageInk;
  var n=document.getElementById('srcface'), c='';
  for(n=n&&n.parentNode;n&&n.nodeType===1;n=n.parentNode){
   var b=getComputedStyle(n).backgroundColor; if(b&&b!=='transparent'&&!/,\s*0\)$/.test(b)){c=b;break;} }
  return pageInk=c||'#fff'; }
 /* the film's own picture, as it stands on the window, onto the top canvas
    (the caller has clipped to SeaQ) */
 function filmDisc(x,y,d){
  g2.setTransform(1,0,0,1,0,0);
  g2.drawImage(cv,0,0,fx.width,fx.height); }
 /* the machined edge: it rides the night in and becomes the rim */
 function bezel(c,t,x,y,r,s){
  c.strokeStyle='#0B1B33'; c.lineWidth=5*s; disc(c,x,y,r-2.2*s); c.stroke();
  c.strokeStyle='#D6F1FF'; c.lineWidth=2.4*s; disc(c,x,y,r-6*s); c.stroke();
  var len=15*introSeg(r/s,300,520); if(len<=.3)return;
  var T0=INTRO.mode==='tune'?INTRO_TUNE_EDGE_AT:INTRO_EDGE_AT, a0=-.75*introSeg(t,T0,INTRO_LAND);
  c.strokeStyle='#A9DDF7';
  for(var k=0;k<100;k++){ var a=a0+k*Math.PI/50, l=(k%5?len*.55:len)*s;
   c.lineWidth=(k%5?1.2:2)*s; c.beginPath(); c.moveTo(x+Math.cos(a)*(r-9*s),y+Math.sin(a)*(r-9*s));
   c.lineTo(x+Math.cos(a)*(r-9*s-l),y+Math.sin(a)*(r-9*s-l)); c.stroke(); }
  c.lineWidth=s; disc(c,x,y,r-(14*s)-len*s); c.stroke(); }
 /* the landing pushes the page's round buttons, and the dial's printed scale
    pops: the live canvas's own ring, drawn again, solid, on the page's paper */
 function nudge(t,L){
  if(!nudged){
   if(!t||!L)return;
   nudged=[].slice.call(document.querySelectorAll(INTRO_NUDGE)).map(function(n){
    var b=n.getBoundingClientRect(); return b.width?{n:n,dx:b.left+b.width/2-L.x,dy:b.top+b.height/2-L.y}:null; }).filter(Boolean); }
  var s=L?L.r/INTRO_R:1;
  nudged.forEach(function(q){
   var D=Math.hypot(q.dx,q.dy)/s, d=t?t-INTRO_LAND-(D-INTRO_R)/2400:0;
   var m=introRing(d,34*Math.pow(383/Math.max(D,383),.8),17,.15)*s;
   q.n.style.translate=Math.abs(m)<.1?'':(q.dx/s/D*m).toFixed(1)+'px '+(q.dy/s/D*m).toFixed(1)+'px'; });
  if(!t)nudged=null; }
 function scalePop(t,L){
  var d=t-INTRO_LAND, k=1+introRing(d-.015,.07,15,.13)+introRing(t-restT(6)-.2,.022,17,.11);
  var c=document.getElementById('srcface'); if(!c||Math.abs(k-1)<.002)return;
  var b=c.getBoundingClientRect(), r0=L.r*1.002, r1=L.r*1.1, r2=L.r*Math.max(1,k)*1.004;
  g2.save(); disc(g2,L.x,L.y,r1*1.08); g2.arc(L.x,L.y,r0,0,Math.PI*2,true); g2.clip();
  g2.fillStyle=paper(); g2.fillRect(L.x-r1*1.1,L.y-r1*1.1,r1*2.2,r1*2.2);
  /* only the printed scale is drawn again, never the disc inside it */
  disc(g2,L.x,L.y,r1*1.08); g2.arc(L.x,L.y,r2,0,Math.PI*2,true); g2.clip();
  g2.translate(L.x,L.y); g2.scale(k,k); g2.translate(-L.x,-L.y);
  g2.drawImage(c,b.left,b.top,b.width,b.height); g2.restore(); }
 /* everything on the top canvas, and the cut of the film under it */
 function dress(t,ft,v,S_,w,h){
  var L=INTRO.landing, x=L.x, y=L.y, s=L.r/257.5, d=fx.width/w;
  var tune=INTRO.mode==='tune', landed=t>=INTRO_LAND&&!door()&&L.dial;
  /* the top canvas is touched only while it has something on it: clearing a
     whole window every frame is most of what a video frame costs */
  var draws=landed||S_.clip!==null||(tune&&t<INTRO_OPENED)||(ft>=12.36&&ft<14.3);
  if(draws||inked){ g2.setTransform(1,0,0,1,0,0); g2.clearRect(0,0,fx.width,fx.height); }
  inked=draws; g2.globalCompositeOperation='source-over'; g2.globalAlpha=1;
  /* the umlaut dots going home, inside whatever is left of the film */
  if(!landed&&!S_.gone&&ft>=12.36&&ft<14.3){ g2.save();
   if(S_.clip!==null){ disc(g2,x*d,y*d,S_.clip*d); g2.clip(); }
   film.overlay(g2,ft,v.V,{dial:v.to.dial,fade:1}); g2.restore(); }
  g2.setTransform(d,0,0,d,0,0);
  /* the short one: dark, and a circle of light opening from SeaQ, a step to a
     note. Its edge takes the note's own colour, thick on the note, thinning */
  if(tune&&t<INTRO_OPENED){
   /* the film draws its rings in by .86 on the way to the seat: so does this */
   var z=s*(1-.14*film.go(ft)), ro=introOpenR(t,1.034*Math.hypot(Math.max(x,w-x),Math.max(y,h-y))/z)*z, n=3;
   while(n>=0&&t<INTRO_NOTES[n]-.03)n--;
   g2.save(); if(S_.clip!==null){ disc(g2,x,y,S_.clip); g2.clip(); }
   g2.fillStyle=INTRO_DARK; g2.beginPath(); g2.rect(0,0,w,h); g2.moveTo(x+ro,y); g2.arc(x,y,ro,0,Math.PI*2,true); g2.fill('evenodd');
   if(ro>1){ g2.strokeStyle=n<0?'#D6F1FF':INTRO_COL[INTRO_SEATS[n]]; g2.lineWidth=(2.4+(n<0?0:7*(1-introSeg(t,INTRO_NOTES[n]-.03,INTRO_NOTES[n]+.25,INTRO_SHUT))))*s; disc(g2,x,y,ro); g2.stroke(); }
   g2.restore(); }
  if(!landed){ if(S_.clip!==null&&!S_.gone){ g2.save(); disc(g2,x,y,S_.clip); g2.clip(); bezel(g2,t,x,y,S_.clip,s); g2.restore(); } }
  else{
   var R=S_.clip+.6*s;
   if(!S_.gone){
    /* from here the film is only SeaQ's disc: drawn as a disc, which costs a
       fraction of cutting a whole window of film to it every frame */
    g2.save(); disc(g2,x,y,R); g2.clip(); filmDisc(x,y,d); g2.setTransform(d,0,0,d,0,0); bezel(g2,t,x,y,R,s*S_.sq);
    if(S_.hole>.5){ g2.globalCompositeOperation='destination-out'; g2.fillStyle='#000'; disc(g2,x,y,Math.min(S_.hole,R+1.2*s)); g2.fill(); g2.globalCompositeOperation='source-over'; }
    g2.restore(); }
   /* each ring's own colour as it goes to rest, thinning, never fading */
   g2.save(); disc(g2,x,y,Math.min(S_.hole,R)); g2.clip(); g2.globalCompositeOperation='lighter';
   for(var i=0;i<7;i++){ var q=t-restT(i)-.03; if(q<0||q>.55)continue;
    g2.strokeStyle=INTRO_COL[i]; g2.lineWidth=2.6*(1-q/.55)*s; disc(g2,x,y,INTRO_LR[i]*s*(1+introRing(q,.02,30,.1))); g2.stroke(); }
   g2.restore();
   if(!S_.gone&&S_.hole>.5&&S_.hole<S_.clip){ var n=0; while(n<7&&S_.hole>INTRO_B[n+1]*S_.u)n++;
    g2.strokeStyle=n<7?INTRO_COL[n]:'#D6F1FF'; g2.lineWidth=2.6*s; disc(g2,x,y,S_.hole); g2.stroke(); }
   /* the small squeeze: paper where the dial's edge would otherwise show */
   if(S_.clip<L.r-.2&&!S_.gone){ g2.fillStyle=paper(); disc(g2,x,y,L.r+1.2); g2.arc(x,y,S_.clip+.3,0,Math.PI*2,true); g2.fill(); }
   scalePop(t,L); }
  if(landed)nudge(t,L);
  /* the film itself, cut to the same two circles: hard edges, no thinning */
  var cp=S_.clip===null||landed?'':'circle('+S_.clip.toFixed(2)+'px at '+x.toFixed(2)+'px '+y.toFixed(2)+'px)';
  if(box.style.clipPath!==cp)box.style.clipPath=cp;
  box.style.visibility=S_.gone||landed?'hidden':'';
  INTRO.edge=S_.clip===null?null:{x:x,y:y,r:S_.clip}; INTRO.hole=S_.hole; }

 /* ---- one frame ---- */
 function paint(t){
  var w=el.clientWidth||innerWidth, h=el.clientHeight||innerHeight, q=INTRO.quality;
  var d=Math.min(window.devicePixelRatio||1,1.5)*[1,.8,.65][q];
  if(w*h*d*d>2200000)d=Math.sqrt(2200000/(w*h));
  var cw=Math.max(2,Math.round(w*d)), ch=Math.max(2,Math.round(h*d));
  film.size(cw,ch,q?.5:1);
  /* the edges are drawn at the screen's own sharpness whatever the film costs */
  var fd=Math.min(window.devicePixelRatio||1,1.5); if(w*h*fd*fd>2200000)fd=Math.sqrt(2200000/(w*h));
  var xw=Math.max(2,Math.round(w*fd)), xh=Math.max(2,Math.round(h*fd));
  if(fx.width!==xw||fx.height!==xh){fx.width=xw;fx.height=xh;}
  /* film O: the picture leads the score by 0.075 s */
  var ft=INTRO.hold!==null?t:Math.min(17,t+.075);
  var v=view(ft,w,h), S_=shape(t,INTRO.landing,w,h);
  if(!S_.gone)film.render(ft,v.V,{dial:v.to.dial,fade:1});
  dress(t,ft,v,S_,w,h); }
 /* slow frames cost the film only when unwatchable; fast ones buy quality */
 function measure(ms){
  if(INTRO.mode!=='film')return;
  INTRO.frames++; if(INTRO.frames<3)return;
  spans.push(ms);
  var mean=function(){return spans.reduce(function(a,b){return a+b;},0)/spans.length;};
  INTRO.ms=mean();
  if(spans.length===4&&INTRO.quality===2&&mean()>700){ bail('slow',Math.round(mean())+'ms a frame'); return; }
  /* it starts light and steps up only while frames are fast; once it has had
     to step back down it stays there */
  if(spans.length>=20){
   if(mean()<19&&INTRO.quality>0&&!stepped)INTRO.quality--;
   else if(mean()>25&&INTRO.quality<2){ INTRO.quality++; stepped=true; }
   spans.length=0; } }
 function frame(){
  raf=0; if(INTRO.state!=='film'&&INTRO.state!=='tune')return;
  try{
   var now=performance.now(), t=clock(now);
   /* hold: a gate or a still frame pins the film at one moment */
   if(INTRO.hold!==null){t=INTRO.hold; clearTimeout(watchdog);}
   /* at the door the end waits for a frame drawn fully shut, so a slow device
      cannot take the sheet down with the picture still on it */
   else if(door()?t>=INTRO_DOOR[1]&&INTRO.edge&&INTRO.edge.r<=0:t>=end){finish('end');return;}
   INTRO.t=t;
   /* SeaQ is painted once as it goes to rest, and the page outside the edge
      is still, so nothing needs to wake until the first ring is about to
      show the live dial. Waking it under the closing edge dropped frames */
   atuRest(!door()&&t<restT(0)-.12);
   paint(t);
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
  INTRO.state=state; INTRO.mode=state; end=state==='tune'?INTRO_TUNE_END:INTRO_END; from=a; INTRO.from=a; INTRO.t=a; prev=performance.now(); INTRO.started=prev;
  el.setAttribute('data-state',state);
  atuRest(false); face(); atuRest(true);
  /* a film that stops moving (no frames, or a clock that has frozen) is let
     go in three seconds, well inside what the old boot sheet took */
  seenT=-1; clearInterval(beat); beat=setInterval(function(){
   var n=performance.now();
   if(document.hidden||INTRO.hold!==null||INTRO.t!==seenT){seenT=INTRO.t;seenAt=n;return;}
   if(n-seenAt>3000)finish('stall'); },500);
  clearTimeout(idle);
  try{ if(state==='film')localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
  clearTimeout(watchdog); watchdog=setTimeout(function(){finish('watchdog');},(end-a)*1000+4000);
  if(!document.hidden)raf=requestAnimationFrame(frame); }

 function vis(){
  if(INTRO.state==='wait')idleOn();
  if(document.hidden){
   hiddenAt=performance.now(); cancelAnimationFrame(raf); raf=0; clearTimeout(watchdog);
   if(ac&&src)try{ac.suspend();}catch(e){} }
  else{
   if(INTRO.state==='film'||INTRO.state==='tune'){
    if(hiddenAt)prev+=performance.now()-hiddenAt;
    if(ac&&src)try{ac.resume();}catch(e){}
    lastNow=0;
    watchdog=setTimeout(function(){finish('watchdog');},(end-INTRO.t)*1000+4000);
    raf=requestAnimationFrame(frame); } } }
 /* ---- the presses, handed over by the script in shell/body.html ---- */
 function press(p){
  var st=INTRO.state; INTRO.pressed=p.ts;
  if(p.key==='Tab'){ if(st==='film'||st==='wait')try{skipB.focus();}catch(e){} idleOn(); return; }
  if(p.key==='Escape'){ if(st!=='done')finish('skip'); return; }
  var go=!p.key||p.key==='Enter'||p.key===' ';
  /* a press the app already has, on the landed sheet: it only brings the
     score in */
  if(p.late){ if(st==='film'&&go)sound(); return; }
  if(st==='wait'){ if(go){ if(p.skip)finish('skip'); else{ play('film',INTRO_FIRST_FROM); sound(); } } return; }
  if(st==='film'){ if(go){ if(p.skip)finish('skip'); else sound(); } return; }
  if(st==='tune'||INTRO.cue)finish('skip'); }

 /* the returning visitor's four notes and the landing: only where the browser
    already allows sound with no press, never in a page nobody is looking at,
    and only while there is a note left to enter on. Hands back the way in when
    the score is all that is still missing */
 function lastNote(){
  if(!soundOn())return;
  try{
   var c=(typeof BED_AC!=='undefined'&&BED_AC)||window.__introAC, mine=!c;
   if(mine){ var A=window.AudioContext||window.webkitAudioContext; c=new A(); }
   /* an allowed context says it is running a moment after it is made, and
      the score has to be decoded: whichever comes second brings the note */
   var due=function(){ return INTRO.state==='tune'&&!hiddenNow()&&!!introEntry(INTRO.t); };
   var go=function(){ if(c.state!=='running'||!buf||!due()||src)return; if(mine)window.__introAC=c; sound(); };
   if(c.addEventListener)c.addEventListener('statechange',go);
   decode().then(go,function(){});
   /* never allowed: the context made for the asking is let go */
   if(mine)setTimeout(function(){ if(!src&&window.__introAC!==c&&c.state!=='closed')try{c.close();}catch(e){} },1500);
   return c.state==='running'&&!hiddenNow()?go:null;
  }catch(e){ return null; } }

 /* ---- the short stills for reduced motion ---- */
 function still(){
  INTRO.state='reduced'; el.setAttribute('data-state','reduced'); el.style.background=INTRO_DARK;
  try{ localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
  paint(11.07);
  el.classList.add('intro-live','intro-still');
  cv.style.opacity='0';
  requestAnimationFrame(function(){requestAnimationFrame(function(){cv.style.opacity='1';});});
  /* out over its own dark, then cut: the mark never fades over the page */
  setTimeout(function(){cv.style.opacity='0';},700);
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
  /* NO FILM BETWEEN THE QUIZ AND THE FORM, 27 December. A person who pressed Create account at the end of the
     quiz met a black screen with one light for five seconds: the film's first frame, waiting for a press it
     would take after INTRO_IDLE_MS. Somebody arriving with their answers goes straight on. It is not marked
     seen, so the film is still theirs on a later visit */
  if(typeof RECORD_LINK!=='undefined'&&RECORD_LINK){ finish('end'); return; }
  if(REDU&&door()){
   try{ localStorage.setItem(INTRO_SEEN_KEY,'1'); }catch(e){}
   finish('end'); return; }
  /* the short one starts on its own: its score is decoded while the film is
     being built, so that it is there for the breath before the first note */
  if(seen&&!held&&!REDU&&soundOn())decode().catch(function(){});
  film=atuIntroFilm(cv); g2=fx.getContext('2d');
  INTRO.counts=film.counts;
  cv.addEventListener('webglcontextlost',function(){ if(INTRO.state!=='done')finish('context'); });
  if(REDU){ still(); return; }
  if(seen){
   if(held){ finish('skip'); return; }
   var note=lastNote(), begin=function(){
    if(INTRO.state!=='loading')return;
    INTRO.cue=false; play('tune',INTRO_TUNE_FROM); if(note)note(); };
   if(note&&!buf){ INTRO.cue=true; decode().then(begin,begin); setTimeout(begin,INTRO_CUE_MS); }
   else begin();
   return; }
  decode().catch(function(){});
  INTRO.state='wait'; el.setAttribute('data-state','wait');
  /* the heavy work is done before the press: one frame drawn out of sight,
     so the shaders and buffers are built, and the page under it at rest */
  atuRest(true); paint(INTRO_FIRST_FROM);
  if(held)press(held);
  idleOn();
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
