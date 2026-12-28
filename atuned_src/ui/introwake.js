/* ============================================================
   CQ WAKES ON THE LIVE PAGE, 28 December. The owner, on the short film a
   returning visit used to get: "not working well with the way the site is
   designed... I think, needs to happen inside of CQ's design, almost like you
   just landed on the page and CQ's waking up." Approved the same day.

   There is no sheet, no fade, no name and no Skip. The page is there, white
   and working, with CQ in its place, asleep, and it wakes. ui/srcface.js draws
   it (intro, wakeAt); this file says when, keeps the clock, plays the score
   and gives way.

     first paint   shell/body.html stands CQ asleep on the page's own paper
                   while the file arrives. When the app is ready the live face
                   is put asleep and painted before that goes, so it is never
                   seen awake first.
     how much      away six hours or more, all of it, about four seconds. Less,
                   one opening straight to the rim, about 1.6. Back within ten
                   minutes, a dial already lit and one breath of light, silent.
                   Someone who has just signed in gets all of it as the card
                   leaves (wakeDoor, from loginClose).
     the score     one unbroken piece of the film's own, 12.06 to 16.30, at
                   about half the film's level. The picture's clock is the
                   audio clock while it plays. Sound a browser refuses is never
                   asked for: the picture tells it alone, and a first press may
                   bring the score in on the start of the next note or the
                   landing, never between and never after.
     a press       does its own job, always. Talk, the keyboard, CQ itself and
                   Escape finish the wake in 0.2 seconds; anything else leaves
                   it running. Leaving the page ends it.
     it gives way  the score fades in 0.2 seconds when CQ speaks, the
                   microphone opens, somebody types, a release starts or the
                   page is hidden, and stops at once on the mute.
     where they    the seat that weighed most in the last saved story stays lit
     left off      a second longer and eases on its own tone. No story, a tie or
                   one the safety check flags: every ring settles alike.
     first touch   after a wake nobody heard, the first press inside ten
                   seconds is answered once: a ripple, the rim brighter on that
                   side, and one soft home note where the plain click would be.
     reduced       CQ is lit from the first frame. No wake, no sound.

   The mark that says the intro was seen also holds when they were last here,
   the page's colour and where the dial stood, for the first paint above.
   tests/introwake.js holds all of this.
   ============================================================ */
var WAKE_FROM=12.06, WAKE_TAIL=15.60, WAKE_END=16.30, WAKE_LEVEL=.18;
/* where the four notes and the landing start in the decoded score, seconds */
var WAKE_NOTES=[12.762,13.145,13.512,13.879,14.347];
var WAKE_SHORT_FROM=1.70, WAKE_LAND=2.29, WAKE_TONE=4.25;
var WAKE_FULL_MS=6*3600e3, WAKE_BREATH_MS=600e3, WAKE_CUE_MS=300, WAKE_TOUCH_MS=10000;
var WAKE_DOES='#strtalk,#stkey,#sthello';
var WAKE_ICONS='#strtalk,#stkey,#sthello,.st-qrl-btn';
var WAKE={state:'off',kind:null,left:-1,t:0,why:null,sound:false,heard:false,joined:null,note:0,tone:null,answered:false};
var WAKE_GO=null;

/* THE MARK. '1' is the film's, or a visit from before this. A visit that has
   not seen the film yet has none, and is given none here */
function introMark(){
 addEventListener('pagehide',introMarkSave);
 document.addEventListener('visibilitychange',function(){ if(document.hidden)introMarkSave(); }); }
function introMarkSave(){
  try{
   if(localStorage.getItem(INTRO_SEEN_KEY)===null)return;
   var old=window.__introMark||{}, d=introDial(), m={t:Date.now()};
   if(typeof LOGIN!=='undefined'&&LOGIN.open)m.door=1;
   m.bg=getComputedStyle(document.body).backgroundColor;
   if(d){ var r=SrcFace.rim(), q=SrcFace.state().cq; m.w=innerWidth; m.h=innerHeight; m.x=d.x; m.y=d.y; m.r=d.r; m.rim=r.on; m.ink=r.ink; if(q)m.q=q; }
   else if(old.w)['w','h','x','y','r','rim','ink','q'].forEach(function(k){ if(old[k]!==undefined)m[k]=old[k]; });
   window.__introMark=m; localStorage.setItem(INTRO_SEEN_KEY,JSON.stringify(m)); }catch(e){} }
/* a press on a control that speaks to CQ, or on CQ itself */
function wakeSpeaks(n,x,y){
 if(!n||!n.closest)return false; if(n.closest(WAKE_DOES))return true;
 var d=x===undefined?null:introDial(); return !!d&&!!n.closest('#stuni,.st-glow')&&Math.hypot(x-d.x,y-d.y)<=d.r; }
function wakeKind(ago){ return !(ago>=0)||ago>=WAKE_FULL_MS?'full':ago>=WAKE_BREATH_MS?'short':'breath'; }
/* the ring that weighed most in the last saved story, or -1 */
function wakeLeft(){
 try{
  var es=(CURP&&CURP.story&&CURP.story.entries)||[], e=es[es.length-1], best=-1, top=0, tie=false;
  if(!e||!e.bands||!e.text||srcSafe(e.text))return -1;
  Object.keys(e.bands).forEach(function(k){ var v=+e.bands[k]||0, i=BANDS.indexOf(K2BAND[k]);
   if(i<0||v<=0)return; if(v>top){ top=v; best=i; tie=false; } else if(v===top)tie=true; });
  return tie?-1:best; }catch(e){ return -1; } }
/* where a score that is ready at `at` may enter: {wait, off, fade}, or null
   when neither a note nor the landing is left to enter on */
function wakeEntry(at){
 if(at<=WAKE_NOTES[0]-.3)return {wait:0,off:at,fade:Math.min(.4,WAKE_NOTES[0]-.03-at)};
 for(var i=0;i<WAKE_NOTES.length;i++){ var n=WAKE_NOTES[i]-.012; if(at<n)return {wait:n-at,off:n,fade:.01}; }
 return null; }
/* the soft home note, in the plain click's place, once. True when it played */
function wakeNote(){
 if(!WAKE.note||performance.now()>WAKE.note){ WAKE.note=0; return false; }
 WAKE.note=0;
 if(sfxWhy()||sndDucked())return false;
 WAKE.tone={hz:396,at:performance.now()};
 return tone({f0:396,partial:2,partialGain:.3,ms:700,a:70,lp:3000,peak:.05}); }
/* the sign in card has gone */
function wakeDoor(){ if(WAKE.state==='door'&&WAKE_GO)WAKE_GO(); }

function introWake(el,held,still){
 var buf=null, ac=null, mine=null, src=null, gain=null, t0=0, prev=0, from=0, raf=0, away=0, icons=null, toned=false, until=0, asked=0;
 INTRO.mode='wake'; INTRO.state='wake'; INTRO.wake=WAKE;
 var m=window.__introMark||{}, kind=wakeKind(m.t?Date.now()-m.t:NaN), door=typeof LOGIN!=='undefined'&&!!LOGIN.open;

 /* ---- the score ---- */
 function stopSound(s){
  if(!src)return; var a=src, g=gain.gain; src=null; WAKE.sound=false;
  try{ var n=ac.currentTime, v=g.value; g.cancelScheduledValues(n); g.setValueAtTime(v,n); g.linearRampToValueAtTime(0,n+s); a.stop(n+s+.01); }catch(e){} }
 function play(){
  if(src||WAKE.heard||!buf||!ac||ac.state!=='running'||!introSoundOn()||document.hidden)return;
  var at=WAKE_FROM+now(), E=wakeEntry(at); if(!E)return;
  try{
   src=ac.createBufferSource(); gain=ac.createGain(); src.buffer=buf; src.connect(gain);
   var lv=ac.createGain(); lv.gain.value=WAKE_LEVEL; gain.connect(lv); lv.connect(sndOut(ac));
   var on=ac.currentTime+E.wait, end=on+WAKE_END-E.off, g=gain.gain;
   g.setValueAtTime(0,on); g.linearRampToValueAtTime(1,on+E.fade);
   g.setValueAtTime(1,on+WAKE_TAIL-E.off); g.linearRampToValueAtTime(0,end);
   src.start(on,E.off); src.stop(end+.02); t0=on-E.off+WAKE_FROM;
   WAKE.sound=WAKE.heard=true; WAKE.joined={at:E.off,fade:E.fade};
   /* the shared context's idle nap must not fall inside it */
   if(BED_AC===ac){ clearTimeout(SFX_NAP); sfxNapLater((end-ac.currentTime+2)*1000); }
  }catch(e){ src=null; WAKE.sound=false; } }
 /* asked for with no press, only where the browser already allows it */
 function ask(ready){
  if(!introSoundOn())return ready();
  try{
   ac=BED_AC; if(!ac){ mine=ac=new (window.AudioContext||window.webkitAudioContext)(); }
   var go=function(){ if(!buf||ac.state!=='running')return; if(mine&&!BED_AC)BED_AC=mine; if(WAKE.state==='run')play(); else ready(); };
   ac.addEventListener('statechange',go);
   introScore().then(function(b){ buf=b; go(); },function(){});
  }catch(e){} }
 /* brought in by a press, on the next note */
 function join(){
  if(WAKE.kind==='breath'||WAKE.heard||!introSoundOn())return;
  ac=sfxCtx(); if(!ac)return;
  introScore().then(function(b){ buf=b;
   if(ac.state==='running')play(); else ac.addEventListener('statechange',play); },function(){}); }

 /* ---- the clock: the score's when it plays, the wall's when not ---- */
 function now(){
  if(!prev)return -1;
  var p=performance.now(), t=from+(p-prev)/1000;
  if(src&&ac.state==='running'){ var a=ac.currentTime-t0; if(a>t-.4)t=a; prev=p-(t-from)*1000; }
  return WAKE.t=Math.max(WAKE.t,t); }

 /* ---- the icons rock at the landing, nearest first; no button moves ---- */
 function rock(t){
  var d=introDial();
  if(!icons){ if(!d||t<WAKE_LAND)return;
   icons=[].slice.call(document.querySelectorAll(WAKE_ICONS)).map(function(n){
    var b=n.getBoundingClientRect(), v=n.querySelector('svg'); if(!v||!b.width)return null;
    var dx=b.left+b.width/2-d.x, dy=b.top+b.height/2-d.y, D=Math.hypot(dx,dy)||1;
    return {v:v,x:dx/D,y:dy/D,at:Math.max(0,D-d.r)/2400}; }).filter(Boolean); }
  icons.forEach(function(q){ var k=introRing(t-WAKE_LAND-q.at,4.6,17,.15);
   q.v.style.translate=Math.abs(k)<.05?'':(q.x*k).toFixed(2)+'px '+(q.y*k).toFixed(2)+'px'; }); }

 /* ---- the end, once ---- */
 function end(why){
  if(WAKE.state==='done')return;
  var ran=WAKE.state==='run'; WAKE.state='done'; WAKE.why=why; INTRO.state='done'; INTRO.why=why;
  cancelAnimationFrame(raf); document.removeEventListener('visibilitychange',vis);
  if(why!=='end')stopSound(.2);
  /* written now as well as on leaving, so a quick refresh finds it */
  if(ran)introMarkSave();
  try{ SrcFace.intro(null,why==='spoken'||why==='escape'); }catch(e){}
  (icons||[]).forEach(function(q){ q.v.style.translate=''; });
  if(mine&&BED_AC!==mine)try{ mine.close(); }catch(e){}
  if(ran&&why==='end'&&!WAKE.heard&&WAKE.kind!=='breath')until=performance.now()+WAKE_TOUCH_MS;
  else listen(false); }
 function vis(){
  if(document.hidden){ if(WAKE.state==='run')end('hidden'); }
  else if(WAKE.state==='asleep')begin(); }
 function tick(){
  raf=0; if(WAKE.state!=='run')return;
  try{
   var t=now(), f=SrcFace.state();
   if(!introDial()){ if(++away>2)return end('left'); } else away=0;
   if(src){
    if(!introSoundOn())stopSound(.01);
    else if(f.speaking||f.listen||sndDucked()||sndMicOn()||sfxRoomHeld())stopSound(.2); }
   rock(t);
   if(!toned&&WAKE.left>=0&&t>=WAKE_TONE){ toned=true;
    if(src&&introSoundOn()){ var hz=seatHz(BANDS[WAKE.left]); WAKE.tone={hz:hz,at:performance.now()};
     tone({f0:hz,ms:800,a:280,lp:2400,peak:.04}); } }
   /* the face puts itself back as its last beat ends; the limit is for one that is not painting */
   if((!f.intro&&f.intro!==0)||t>7)return end('end');
  }catch(e){ INTRO.error=String(e&&e.message||e); return end('error'); }
  raf=requestAnimationFrame(tick); }
 function run(){
  if(WAKE.state!=='asleep')return;
  from=WAKE.kind==='short'?WAKE_SHORT_FROM:0; prev=performance.now(); WAKE.t=from; WAKE.state='run'; INTRO.started=prev;
  play(); if(!raf)raf=requestAnimationFrame(tick); }
 /* asleep, in view, and up to 0.3 seconds for the score, so both set off
    together. A page that is not showing CQ has nothing to wake */
 function begin(){
  if(WAKE.state!=='asleep'||document.hidden)return;
  if(!introDial()){ if(!asked)asked=performance.now(); if(performance.now()-asked>1500)return end('elsewhere'); setTimeout(begin,50); return; }
  if(WAKE.kind==='breath')return run();
  setTimeout(run,WAKE_CUE_MS); ask(run); }
 function sleep(){
  INTRO.state='wake'; WAKE.kind=kind; WAKE.left=kind==='full'?wakeLeft():-1; WAKE.state='asleep';
  /* what is still arriving on the page has arrived: nothing fades in under a wake */
  try{ document.getAnimations().forEach(function(a){ if(a.effect&&a.effect.getTiming().iterations!==Infinity)a.finish(); }); }catch(e){}
  if(!SrcFace.intro(now,{kind:kind,left:WAKE.left}))return end('still');
  document.addEventListener('visibilitychange',vis); listen(true); begin(); }

 /* ---- presses: heard here, never stopped ---- */
 function press(e){
  var key=e.type==='keydown'?e.key:null, go=key?key==='Enter'||key===' ':e.type==='pointerdown'?e.pointerType==='mouse':e.pointerType!=='mouse';
  var n=e.target, does=wakeSpeaks(n,key?undefined:e.clientX,e.clientY);
  if(WAKE.state==='run'||WAKE.state==='asleep'){
   if(key==='Escape')return end('escape');
   if(e.type==='pointerdown'||go){ if(does)return end('spoken'); }
   if(key&&key.length===1&&n&&/^(INPUT|TEXTAREA)$/.test(n.tagName))return stopSound(.2);
   if(n&&n.closest&&n.closest('#stqrlaunch'))return stopSound(.2);
   if(go)join();
   return; }
  if(!go||WAKE.answered||!until)return;
  if(performance.now()>until){ listen(false); return; }
  WAKE.answered=true;
  if(introDial())SrcFace.touch(key?undefined:e.clientX,e.clientY);
  /* a control that starts a voice, or a bigger sound, has said enough */
  if(!(n&&n.closest&&n.closest('#strtalk')))WAKE.note=performance.now()+900;
  setTimeout(function(){ listen(false); },900); }
 /* a press on nothing makes no click, so the note is asked for here */
 function click(e){ if(e.isTrusted===false||!WAKE.note||atmTarget(e.target))return;
  setTimeout(function(){ if(Date.now()-SFX_AT>200&&!SrcFace.state().speaking)wakeNote(); },30); }
 function listen(on){
  var f=on?addEventListener:removeEventListener;
  ['pointerdown','pointerup','keydown'].forEach(function(t){ f(t,press,true); }); f('click',click,true); }

 /* ---- the first paint: asleep under the arriving sheet, then the sheet goes ---- */
 try{ if(typeof uniHandBack==='function')uniHandBack(); }catch(e){}
 var esc=held&&held.key==='Escape';
 if(still||esc){ WAKE.state='done'; WAKE.why=INTRO.why=still?'still':'escape'; INTRO.state='done'; }
 else if(door){ kind='full'; WAKE.state=INTRO.state='door'; WAKE_GO=function(){ WAKE_GO=null; sleep(); }; }
 else sleep();
 INTRO.gone=performance.now();
 if(el.parentNode)el.parentNode.removeChild(el);
 document.body.classList.add('booted');
 try{ if(typeof enterLift==='function')enterLift(); }catch(e){}
 /* the press that was kept while the file arrived, carried out on the page it was
    made for. Never on a sign in card that was not there to be seen */
 if(!door&&held&&held.x!==undefined){ var hit=document.elementFromPoint(held.x,held.y);
  if(hit){ if(wakeSpeaks(hit,held.x,held.y)&&WAKE.state!=='door')end('spoken');
   if(hit.focus)hit.focus(); if(hit.click)hit.click(); else hit.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:held.x,clientY:held.y})); } } }
