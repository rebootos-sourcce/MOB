/* ============================================================
   LISTEN KEEPS SOUNDING WITH THE SCREEN OFF, 22 December. The owner's words:
   "If someone has the Listen button on, but their phone screen goes off,
   there is an interrupt. It either kills the music sometimes or interrupts
   it. I would like it to keep going because I am about to meditate."

   The defect: every Listen sound is Web Audio (the Insight hum in
   ui/insharm.js, the signature in ui/avharm.js, the release bed in
   ui/sound.js), and a phone treats a page whose only sound is a Web Audio
   context as not playing media. When the screen locks, iOS Safari suspends
   or interrupts that context, and Chrome on Android throttles the page, so
   the tone dies or stutters. Nothing in our own code stopped it: no handler
   here listens for the page going hidden and ends a sound, which is the
   reading the report first suggested and is not the cause.

   The fix is two things a phone does recognise, both added beside what
   plays and neither changing what is heard:
     1. A silent MediaStream element. The context feeds a zero gain
        oscillator into a MediaStreamDestination and an Audio element plays
        that stream. An audible element is what holds the system's audio
        session open, and an element playing digital silence counts, so
        nothing is added to the sound itself. It runs only while something
        Listen owns is sounding (kaLive) and is released a few seconds after.
     2. navigator.mediaSession, so the lock screen and the notification show
        a title with play, pause and stop, and the system files the page as
        media.
   And the context is woken: on the page becoming visible, on the context
   reporting suspended or interrupted, and on a one second tick while Listen
   is live, because iOS gives no event when a phone call ends.

   NOT a wake lock. The screen going dark is the point: he wants the sound to
   continue, not the screen to stay lit. A person's own pause (the lock
   screen's pause button) is held and is not undone by the retry; a pause the
   system made is retried until it takes, which is how a call ending resumes.
   Nothing here runs, holds or draws anything when Listen is not sounding.
   ============================================================ */
var KA={el:null, dst:null, osc:null, ac:null, tick:null, idle:0, paused:false, ms:false, back:false, since:0};
var KA_IDLE_MS=4000, KA_TICK_MS=1000, KA_HELD_MS=1800000;
/* what Listen owns that is sounding or is about to. The release run in its
   Listen mode counts for the whole run and not only while a line plays: the
   gaps between spoken lines are silent, and a phone that sees no audio for a
   few seconds behind a lock drops the session, which is the cut the owner
   heard between lines. */
function kaLive(){
 try{
  /* a journey or a training that is sounding (ui/medsound.js) */
  if(typeof medLive==='function'&&medLive())return true;
  if(typeof insHarmLive==='function'&&insHarmLive())return true;
  if(typeof sndHarmLive==='function'&&sndHarmLive())return true;
  if(typeof BED!=='undefined'&&BED)return true;
  if(typeof STUDIO!=='undefined'&&STUDIO.el&&!STUDIO.el.paused)return true;
  if(typeof RUN!=='undefined'&&RUN&&RUN.open&&RUN.phase==='run'&&!RUN.paused&&typeof relListenMode==='function'&&relListenMode())return true;
 }catch(e){}
 return false;}
/* a journey's own name, held while it is paused too */
function kaTitle(){
 try{ if(typeof MEDP!=='undefined'&&MEDP.on&&MEDP.spec&&MEDP.spec.nm)return String(MEDP.spec.nm); }catch(e){}
 try{ if(typeof MEDT!=='undefined'&&MEDT.on)return 'Attention training'; }catch(e){}
 try{ if(typeof RUN!=='undefined'&&RUN&&RUN.open&&RUN.phase==='run')return 'Atuned release'; }catch(e){}
 return 'Atuned listen';}
function kaWake(){
 var ac=(typeof BED_AC!=='undefined')?BED_AC:null;
 /* ONLY FOR A LISTEN THAT IS STILL ON, 25 December. This also hears the page
    putting its own idle audio to sleep, and it woke it again a millisecond
    later with nothing playing: after one release tone or one Listen, the
    device's audio stayed open until the page was closed. */
 if(KA.paused||!ac||!kaLive())return;
 if(ac.state==='suspended'||ac.state==='interrupted'){
  try{ var r=ac.resume(); if(r&&r.catch)r.catch(function(){}); }catch(e){}}
 if(KA.el&&KA.el.paused){
  try{ var p=KA.el.play(); if(p&&p.catch)p.catch(function(){}); }catch(e){}}}
/* a person's pause or stop from the lock screen. Held until they press play,
   and let go after half an hour so a forgotten pause is not a media card on a
   lock screen for ever. A pause turns the Insight hum off and remembers it
   was on, because its own tick (insHarmTick) wakes a sleeping context and
   would undo a bare suspend, which the first cut of this did. */
function kaHold(stop){
 mornLock(false); /* a morning's lines wait with the sound (ui/morning.js) */
 KA.paused=true; KA.since=Date.now();
 /* a journey ends its own sources on a pause and builds them again on play,
    since a press elsewhere can wake the shared context (ui/medsound.js) */
 KA.med=false; try{ if(typeof medLive==='function'&&medLive()){ if(stop){medStop(); medAttStop(); if(typeof medPaintControls==='function')medPaintControls();} else {KA.med=true; medPause();} } }catch(e){}
 if(stop){
  try{ if(typeof insHarmTurn==='function'&&typeof INSH!=='undefined'&&INSH.on)insHarmTurn(false); }catch(e){}
  try{ if(typeof avhStop==='function')avhStop('stop'); }catch(e){}
  KA.paused=false; KA.back=false; kaDrop(); return;}
 try{ KA.back=!!(typeof INSH!=='undefined'&&INSH.on); if(KA.back)insHarmTurn(false); }catch(e){}
 try{ if(KA.el)KA.el.pause(); }catch(e){}
 /* a journey fades out before the device is let go, or the fade is a cut */
 var quiet=function(){ try{ if(!KA.paused)return; var r=BED_AC&&BED_AC.suspend(); if(r&&r.catch)r.catch(function(){}); }catch(e){}};
 if(KA.med)setTimeout(quiet,(MED_STOP_S+.1)*1000); else quiet();}
function kaPlay(){
 KA.paused=false; mornLock(true);
 try{ if(KA.back&&typeof insHarmTurn==='function')insHarmTurn(true); }catch(e){}
 KA.back=false;
 try{ if(kaRest()){KA.med=false; medResume();} else if(KA.med){KA.med=false; if(MEDT.on)medAttResume();} }catch(e){}
 kaCheck();}
/* OUR MARK, the seven arcs, drawn once as a picture: a lock screen takes a
   raster and not the line drawing */
var KA_ART;
function kaArt(){
 if(KA_ART!==undefined)return KA_ART;
 KA_ART='';
 try{
  var c=document.createElement('canvas'), g; c.width=c.height=512; g=c.getContext('2d');
  g.fillStyle='#fff'; g.fillRect(0,0,512,512);
  g.translate(256,256); g.scale(1.9,1.9); g.lineWidth=37.5;
  ['#D6524C','#D8924E','#DABF6A','#5FD5A6','#5EBBDB','#7D93E0','#A77EDB'].forEach(function(col,i){
   var a=Math.PI/2-i*2*Math.PI/7;
   g.strokeStyle=col; g.beginPath(); g.arc(0,0,81.25,a,a-2*Math.PI/7,true); g.stroke();});
  KA_ART=c.toDataURL('image/png');
 }catch(e){}
 return KA_ART;}
/* paused in the app, or from the lock screen, and nothing else sounding */
function kaRest(){
 try{ return typeof MEDP!=='undefined'&&MEDP.on&&MEDP.paused; }catch(e){ return false; }}
function kaMedia(on){
 var ms=null; try{ ms=navigator.mediaSession; }catch(e){}
 if(!ms)return;
 try{
  if(on){
   /* made again only when the name changes, or a phone redraws the picture
      every second */
   var t=kaTitle();
   if(typeof MediaMetadata==='function'&&(!ms.metadata||ms.metadata.title!==t)){
    var art=kaArt(), m={title:t,artist:'Atuned'};
    if(art)m.artwork=[{src:art,sizes:'512x512',type:'image/png'}];
    ms.metadata=new MediaMetadata(m);}
   if(!KA.ms){ KA.ms=true;
    [['play',kaPlay],['pause',function(){kaHold(false);}],['stop',function(){kaHold(true);}]].forEach(function(a){
     try{ ms.setActionHandler(a[0],a[1]); }catch(e){}});}
   ms.playbackState=KA.paused||(kaRest()&&!kaLive())?'paused':'playing';
  }else{
   ms.metadata=null; ms.playbackState='none';
   if(KA.ms){ KA.ms=false;
    ['play','pause','stop'].forEach(function(a){ try{ ms.setActionHandler(a,null); }catch(e){}});}}
 }catch(e){}}
function kaEnsure(){
 var ac=(typeof BED_AC!=='undefined')?BED_AC:null;
 if(!ac)return false;
 if(KA.el&&KA.ac===ac)return true;
 kaDrop(true);
 try{
  /* the system's category for a page that is a player and not a sound effect
     (also set in sfxCtx, which a Listen that opened through bedCtx skips) */
  sndSession();
  if(typeof ac.createMediaStreamDestination!=='function'||typeof Audio!=='function')return false;
  var dst=ac.createMediaStreamDestination(), osc=ac.createOscillator(), z=ac.createGain();
  z.gain.value=0; osc.connect(z); z.connect(dst); osc.start();
  var el=new Audio(); el.srcObject=dst.stream; el.setAttribute('playsinline','');
  /* iOS reports a call or an alarm as 'interrupted' and says nothing when it
     ends, so the wake runs on every change and the tick covers the silence */
  if(!ac.__kaState&&typeof ac.addEventListener==='function'){ ac.__kaState=true; ac.addEventListener('statechange',kaWake); }
  KA.el=el; KA.dst=dst; KA.osc=osc; KA.ac=ac;
  var p=el.play(); if(p&&p.catch)p.catch(function(){});
  return true;
 }catch(e){ kaDrop(true); return false; }}
function kaDrop(keepTick){
 try{ if(KA.el){ KA.el.pause(); KA.el.srcObject=null; } }catch(e){}
 try{ if(KA.osc)KA.osc.stop(); }catch(e){}
 try{ if(KA.osc)KA.osc.disconnect(); }catch(e){}
 KA.el=null; KA.dst=null; KA.osc=null; KA.ac=null;
 if(!keepTick){ if(KA.tick!==null){ clearInterval(KA.tick); KA.tick=null; } KA.idle=0; kaMedia(false); }}
function kaCheck(){
 /* play pressed in the app lets go of a pause held from the lock screen */
 try{ if(KA.paused&&KA.med&&typeof medLive==='function'&&medLive()){ KA.paused=false; KA.med=false; } }catch(e){}
 /* a paused journey keeps its card, so play can be pressed from there */
 if(!KA.paused&&kaRest()&&!kaLive()){ KA.idle=0; if(KA.ms)kaMedia(true); return true; }
 if(KA.paused){
  if(Date.now()-KA.since>KA_HELD_MS){ KA.paused=false; KA.back=false; kaDrop(); return false; }
  kaMedia(true); return true;}
 if(kaLive()){
  KA.idle=0;
  if(!KA.paused)kaEnsure(); kaMedia(true); kaWake();
  return true;}
 if(!KA.el&&KA.tick===null)return false;
 KA.idle+=KA_TICK_MS;
 if(KA.idle>=KA_IDLE_MS){ KA.paused=false; kaDrop(); }
 return false;}
/* called from where a Listen sound gets its context, inside the person's
   press, which is the one place an iOS element may start. The sound itself
   is set after the context is handed out, so the check is repeated for a
   moment and the tick takes over. */
function kaTouch(){
 if(KA.tick===null)KA.tick=setInterval(kaCheck,KA_TICK_MS);
 kaCheck(); setTimeout(kaCheck,0); setTimeout(kaCheck,150);}
try{
 document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible')kaWake(); });
 addEventListener('pageshow',kaWake);
 /* a press anywhere starts the check, so a Listen that started from code
    inside the press still finds the element allowed */
 document.addEventListener('click',function(e){ if(e&&e.isTrusted!==false)kaTouch(); },true);
}catch(e){}
