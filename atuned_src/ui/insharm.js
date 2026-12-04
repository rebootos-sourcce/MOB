/* ============================================================
   THE SELECTION HARMONIC, 4 December, slice C of the Insight Panel brief
   (R21 to R25): a sustained, very quiet hum that says what the panel is
   looking at. The panel calls insHarmFollow(sel,r) when its focus changes and
   nothing else; a page change, a text reveal, a release mark never reach it.

   WHAT SOUNDS is decided by sonifyScope (engine/sonification.js) and by
   nothing here: an address's register tone, a seat's anchor, the distinct
   tones of a parent's leaves, or the seats holding charge when nothing is
   selected. This file invents no pitch. It plays what the engine names.

   ONE CONTEXT. It uses the shared BED_AC, opened by sfxCtx the way every
   other sound opens it, and puts its output through sndOut, the same stage
   Source AI's speech ducks, so the speech duck already reaches it. It adds
   its own duck, insHarmDuck, which takes it much lower than a third while a
   voice is live, and restores the latest scope after.

   SILENT WHENEVER sfxWhy says no: the interface sound switch is off, Quiet is
   on, nobody has pressed anything yet, the browser has no audio. And while a
   release run, or any bed, owns the context. The person's own acoustic
   volume (relAudioVolume toneVolume) multiplies it. No new saved setting:
   it follows the existing interface sound switch and Quiet, and a schema
   change is the systems seat's to make, not this slice's.

   NO CLICKS. Every voice is born at zero and rises on a setTargetAtTime
   curve, a scope change keeps any voice whose tone is in both scopes and
   glides its level, retires the rest on the same curve and stops each
   oscillator only after its level has passed eight time constants, and the
   same key is never touched. No gain is ever set to a non zero value in one
   step.

   LEVEL. INSH_LEVEL is the whole hum, peak, split across its voices so a
   group of eight is no louder than one tone. 0.02 is 34 dB under full scale,
   under the release bed's 0.025 in each ear (BED_GAIN) and well under every
   fitting. It is a first value for the sound seat to tune by ear, which
   cannot be done in a headless browser.
   ============================================================ */
var INSH_LEVEL=0.02, INSH_FADE=0.35, INSH_DUCK_TO=0.25, INSH_DUCK_IN=0.08, INSH_DUCK_OUT=0.6,
    INSH_SYNC_MS=400, INSH_RETIRE_MAX=24;
var INSH={ac:null, master:null, user:null, voices:[], retiring:[], latest:{sel:null,r:null},
 scope:null, mode:null, why:'', ducked:false, timer:null, vol:null, seen:false};
function insHarmLive(){ return INSH.voices.length>0; }
/* why it is silent, or '' when it may sound. sfxWhy covers the switch, Quiet,
   a release run and no press; the bed covers a release tone that is sounding
   outside a run. */
function insHarmGate(){
 var w=sfxWhy();
 if(w)return w;
 if(typeof BED!=='undefined'&&BED)return 'release';
 return '';}
/* move a gain to a target on a curve, from wherever it is. cancelAndHoldAtTime
   keeps the value the curve had reached, so a change in mid fade does not jump;
   the fallback is what sndDuckSync does where it is missing. */
function insHarmRamp(p,ac,target,tau){
 var t=ac.currentTime;
 try{ if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(t); else p.cancelScheduledValues(t);
  p.setTargetAtTime(target,t,tau); }catch(e){}}
function insHarmGraph(ac){
 if(INSH.ac===ac&&INSH.master)return true;
 try{
  var m=ac.createGain(), u=ac.createGain();
  m.connect(u); u.connect(sndOut(ac));
  INSH.ac=ac; INSH.master=m; INSH.user=u; INSH.voices=[]; INSH.retiring=[]; INSH.vol=null;
  insHarmRamp(m.gain,ac,INSH.ducked?INSH_DUCK_TO:1,0.001);
  return true;
 }catch(e){ INSH.master=null; return false; }}
function insHarmVolume(v){
 if(!INSH.ac||!INSH.user)return;
 var x=Math.max(0,Math.min(1,Number.isFinite(v)?v:1));
 if(INSH.vol===x)return;
 INSH.vol=x; insHarmRamp(INSH.user.gain,INSH.ac,x,0.03);}
function insHarmVoice(ac,hz,level){
 var o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
 o.type='sine'; o.frequency.setValueAtTime(hz,t);
 g.gain.setValueAtTime(0,t);
 o.connect(g); g.connect(INSH.master); o.start(t);
 g.gain.setTargetAtTime(level,t,INSH_FADE);
 return {hz:hz,o:o,g:g};}
function insHarmRetire(v,fast){
 var ac=INSH.ac; if(!ac)return;
 var tau=fast?0.05:INSH_FADE;
 INSH.retiring.push(v);
 insHarmRamp(v.g.gain,ac,0,tau);
 try{ v.o.stop(ac.currentTime+tau*8); }catch(e){}
 v.o.onended=function(){
  INSH.retiring=INSH.retiring.filter(function(x){return x!==v;});
  try{ v.g.disconnect(); }catch(e){}};}
/* the voices become exactly these carriers. A tone in both scopes keeps its
   oscillator and only moves its level, so a change that shares a tone does not
   restart it. */
function insHarmSet(ac,carriers){
 var n=carriers.length, level=n?INSH_LEVEL/n:0, keep=[], next=[];
 carriers.forEach(function(c){
  var v=INSH.voices.filter(function(x){return x.hz===c.hz&&keep.indexOf(x)<0;})[0];
  if(v){ keep.push(v); insHarmRamp(v.g.gain,ac,level,INSH_FADE); }
  else v=insHarmVoice(ac,c.hz,level);
  next.push(v);});
 INSH.voices.forEach(function(v){ if(keep.indexOf(v)<0)insHarmRetire(v,INSH.retiring.length>=INSH_RETIRE_MAX); });
 INSH.voices=next;}
function insHarmQuiet(){
 var ac=INSH.ac;
 if(ac&&INSH.voices.length){
  INSH.voices.forEach(function(v){ insHarmRetire(v,INSH.retiring.length>=INSH_RETIRE_MAX); });
  INSH.voices=[];
  /* the context is put to sleep once the last of it has faded, as the bed's is */
  if(typeof sfxNapLater==='function')sfxNapLater(INSH_FADE*8*1000+1500);}
 INSH.scope=null;}
/* make the sound be what the latest focus says, or silence, and say which. The
   same key on a running context changes nothing at all. */
function insHarmApply(){
 var why=insHarmGate(), mode=sonifyMode();
 INSH.why=why; INSH.mode=mode;
 if(why){ insHarmQuiet(); return; }
 var sc=sonifyScope(INSH.latest.sel,INSH.latest.r,mode);
 if(!sc||!sc.carriers.length){
  insHarmQuiet(); INSH.scope=sc||null; return; }
 var ac=sfxCtx();
 if(!ac||!insHarmGraph(ac)){ INSH.why='no audio'; insHarmQuiet(); return; }
 if(typeof relAudioVolume==='function')insHarmVolume(relAudioVolume('toneVolume'));
 if(INSH.scope&&INSH.scope.key===sc.key&&INSH.voices.length)return;
 INSH.scope=sc;
 insHarmSet(ac,sc.carriers);}
function insHarmTick(){
 if(INSH.timer===null)return;
 var ac=INSH.ac, why=insHarmGate();
 var asleep=why===''&&INSH.voices.length&&ac&&(ac.state==='suspended'||ac.state==='interrupted');
 if(why!==INSH.why||sonifyMode()!==INSH.mode||asleep)insHarmApply();}
/* the press hook in sound.js, and the timer's own beat: re-read the gate. */
function insHarmSync(){ if(INSH.seen)insHarmApply(); }
/* THE PANEL'S ENTRY. Call it when the focus changes: sel is the panel's
   selection ({kind,nm} or {kind:'addr',i}) or null for none, r the reading.
   Clearing the focus is follow(null,r), and that is the field hum. */
function insHarmFollow(sel,r){
 INSH.seen=true;
 INSH.latest={sel:sel||null,r:r||null};
 insHarmApply();
 if(INSH.timer===null)INSH.timer=setInterval(insHarmTick,INSH_SYNC_MS);
 return insHarmState();}
/* UNDER SPEECH. true takes it down on a short curve, false brings it back on a
   long one and re-reads the latest focus, so a scope that changed while it was
   down is the one that returns. */
function insHarmDuck(on){
 INSH.ducked=!!on;
 if(INSH.ac&&INSH.master)insHarmRamp(INSH.master.gain,INSH.ac,on?INSH_DUCK_TO:1,on?INSH_DUCK_IN:INSH_DUCK_OUT);
 if(!on&&INSH.seen)insHarmApply();
 return insHarmState();}
/* leave: fade it out and drop the timer. The panel closing is the caller. */
function insHarmStop(){
 INSH.seen=false; INSH.latest={sel:null,r:null};
 if(INSH.timer!==null){ clearInterval(INSH.timer); INSH.timer=null; }
 insHarmQuiet(); INSH.why='';
 return insHarmState();}
/* what is sounding, read off the oscillators and the context and not off what
   this file intended, for the gate and for a truthful audio ready state:
   'playing' only when the context runs and a voice is up, 'waiting' when
   there is something to say and a press or a resume is what is missing, and
   'silent' when the gate or the scope says nothing sounds. */
function insHarmState(){
 var ac=INSH.ac, ctx=ac?ac.state:(typeof BED_AC!=='undefined'&&BED_AC?BED_AC.state:'none');
 var hz=INSH.voices.map(function(v){return v.o.frequency.value;}).sort(function(a,b){return a-b;});
 var want=!!(INSH.scope&&INSH.scope.carriers.length);
 var audio=!INSH.seen?'off':INSH.why==='no press yet'?'waiting'
  :INSH.why?'silent':!want?'silent':(ctx==='running'&&hz.length)?'playing':'waiting';
 return {audio:audio, why:INSH.why, key:INSH.scope?INSH.scope.key:'', kind:INSH.scope?INSH.scope.kind:'',
  scopeWhy:INSH.scope?INSH.scope.why:'', hz:hz, voices:INSH.voices.length, retiring:INSH.retiring.length,
  ducked:INSH.ducked, ctx:ctx, level:INSH_LEVEL, shared:!!ac&&ac===BED_AC};}
