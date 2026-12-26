/* ============================================================
   THE SELECTION HARMONIC, 4 December, slice C of the Insight Panel brief
   (R21 to R25): a sustained, very quiet hum that says what the panel is
   looking at. The panel calls insHarmFollow(sel,r) when its focus changes and
   nothing else; a page change, a text reveal, a release mark never reach it.

   WHAT SOUNDS is decided by sonifyScope (engine/sonification.js) and by
   nothing here: an address's register tone, a seat's anchor, the distinct
   tones of a parent's leaves, or the seats holding charge when nothing is
   selected. This file invents no pitch. It plays what the engine names.

   OVERRIDDEN IN PART, 5 December: "what the panel is looking at" sounds only
   while the harmonic button isolates it. Unpressed, the hum is the field's
   whatever is focused. THE HARMONIC BUTTON, at the end of this file, has his
   words and the reasoning.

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

   THE TEXTURE, 12 December. Lance heard an A/B demo of tone textures and
   picked the one with "more energy... that singing bowl". The demo was one
   isolated note. The sound director reviewed it for the live hum, where the
   field is usually several pitches at once, and found the literal recipe
   would clip and judder at scale: overtones on every voice of a group stack
   into intervals nobody chose, a reverb per voice multiplies the convolution
   cost by the voice count, and its lowpass sweep did nothing audible at the
   real seat pitches, or sounded uneven across them. His spec, built here:

   - Every voice carries three sines, the tone, its octave and its fifth, and
     never gains or loses one. Only their gains move, so a tone kept across a
     scope change still keeps its oscillators.
   - The octave and fifth sound only while exactly one tone sounds. His
     harmony rule: they are safe when the result is one pitch, and nowhere
     else. With two or more tones they sit at zero and the hum is today's
     bare sines.
   - Alone, a new tone swells to 1 : 0.175 : 0.15 on INSH_RISE, and from 0.6 s
     eases to 1 : 0.09 : 0.075 on a 0.9 s curve. Every weight is divided by
     INSH_NORM, 1.026, so the three together play as loud as the bare sine
     did. A tone already sounding when the count changes does not swell again:
     it glides straight to the settled weights, or to zero, on INSH_FADE.
   - One reverb send per context, built once in insHarmGraph and fed from the
     master, so the duck and the person's volume reach it for nothing. Its
     impulse is seeded noise, so it is the same room on every load.
   - No filter on any tone. The demo's sweep was cut for the reason above.
   ============================================================ */
var INSH_LEVEL=0.02, INSH_FADE=0.35, INSH_DUCK_TO=0.25, INSH_DUCK_IN=0.08, INSH_DUCK_OUT=0.6,
    INSH_SYNC_MS=400, INSH_RETIRE_MAX=24;
/* the texture, 12 December, above. Ratios are of the voice's own hz; weights
   are of its level; NORM keeps the three as loud as one bare sine */
var INSH_RISE=0.2, INSH_OCT=2, INSH_FIFTH=1.5, INSH_NORM=1.026,
    INSH_OCT_SWELL=0.175, INSH_OCT_REST=0.09, INSH_FIFTH_SWELL=0.15, INSH_FIFTH_REST=0.075,
    INSH_SETTLE_AT=0.6, INSH_SETTLE_TAU=0.9,
    INSH_WET=0.22, INSH_WET_LP=2000, INSH_WET_Q=0.707, INSH_VERB_S=1.1, INSH_VERB_POW=2.6,
    INSH_VERB_SEED=0x1a7e2d;
var INSH={ac:null, master:null, user:null, wet:null, voices:[], retiring:[], latest:{sel:null,r:null},
 scope:null, mode:null, why:'', ducked:false, timer:null, vol:null, seen:false, iso:false, on:false};
function insHarmLive(){ return INSH.voices.length>0; }
/* why it is silent, or '' when it may sound. 'rest', checked last, is the
   harmonic button not pressed on, which since 13 December is how every
   screen opens (OFF ON EVERY ARRIVAL, at the end of this file); sfxWhy covers the switch, Quiet,
   a release run and no press; the bed covers a release tone that is sounding
   outside a run. */
function insHarmGate(){
 var w=sfxWhy();
 if(w)return w;
 if(typeof BED!=='undefined'&&BED)return 'release';
 /* the harmonic signature on the Avatar is playing (ui/avharm.js, AVF-17):
    the hum stands aside rather than sound a second picture of one field on
    top of it, and the timer brings it back when Play ends */
 if(typeof avhLive==='function'&&avhLive())return 'harmonizer';
 /* last, so a press that turns it on still reads the real reason it cannot
    sound, and the harmonic signature is still named while it plays */
 if(!INSH.on)return 'rest';
 return '';}
/* move a gain to a target on a curve, from wherever it is. cancelAndHoldAtTime
   keeps the value the curve had reached, so a change in mid fade does not jump;
   the fallback is what sndDuckSync does where it is missing. */
function insHarmRamp(p,ac,target,tau){
 var t=ac.currentTime;
 try{ if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(t); else p.cancelScheduledValues(t);
  p.setTargetAtTime(target,t,tau); }catch(e){}}
/* the room's impulse: two channels of noise under (1 - t/T)^2.6. Seeded
   (mulberry32, one fixed seed) and not Math.random, so the room is the same
   on every load and a change in how the hum sounds is never the dice. One
   generator runs through both channels, so left and right are different noise
   and the tail has width. */
function insHarmImpulse(ac){
 var sr=ac.sampleRate, len=Math.max(1,Math.round(INSH_VERB_S*sr)), buf=ac.createBuffer(2,len,sr), s=INSH_VERB_SEED>>>0;
 for(var ch=0;ch<2;ch++){
  var d=buf.getChannelData(ch);
  for(var i=0;i<len;i++){
   s=(s+0x6D2B79F5)>>>0;
   var z=Math.imul(s^(s>>>15),s|1); z^=z+Math.imul(z^(z>>>7),z|61);
   d[i]=(((z^(z>>>14))>>>0)/4294967296*2-1)*Math.pow(1-i/len,INSH_VERB_POW);}}
 return buf;}
function insHarmGraph(ac){
 if(INSH.ac===ac&&INSH.master)return true;
 try{
  var m=ac.createGain(), u=ac.createGain();
  m.connect(u); u.connect(sndOut(ac));
  INSH.ac=ac; INSH.master=m; INSH.user=u; INSH.wet=null; INSH.voices=[]; INSH.retiring=[]; INSH.vol=null;
  insHarmRamp(m.gain,ac,INSH.ducked?INSH_DUCK_TO:1,0.001);
 }catch(e){ INSH.master=null; return false; }
 /* the one reverb send, master to wet to room to lowpass to user, beside the
    dry master to user. Its own try: a browser that cannot build a convolver
    still hums, dry, rather than going silent for want of a room. The send
    level goes through insHarmRamp like every other gain, set once here
    before any voice exists; the filter is fixed and never automated. */
 try{
  var wet=ac.createGain(), conv=ac.createConvolver(), lp=ac.createBiquadFilter();
  conv.normalize=true; conv.buffer=insHarmImpulse(ac);
  lp.type='lowpass'; lp.frequency.value=INSH_WET_LP; lp.Q.value=INSH_WET_Q;
  insHarmRamp(wet.gain,ac,INSH_WET,0.001);
  m.connect(wet); wet.connect(conv); conv.connect(lp); lp.connect(u);
  INSH.wet=wet;
 }catch(e){ INSH.wet=null; }
 return true;}
function insHarmVolume(v){
 if(!INSH.ac||!INSH.user)return;
 var x=Math.max(0,Math.min(1,Number.isFinite(v)?v:1));
 if(INSH.vol===x)return;
 INSH.vol=x; insHarmRamp(INSH.user.gain,INSH.ac,x,0.03);}
/* the settled gains of a voice's three sines, at its level. Alone, the
   overtones sound and all three carry NORM; with company the tone is the bare
   sine it always was and the overtones are zero. */
function insHarmMix(level,solo){
 return solo?{f:level/INSH_NORM, o:level*INSH_OCT_REST/INSH_NORM, q:level*INSH_FIFTH_REST/INSH_NORM}
  :{f:level, o:0, q:0};}
/* one sine into the master, born at zero, started; the caller moves its gain */
function insHarmOsc(ac,hz,t){
 var o=ac.createOscillator(), g=ac.createGain();
 o.type='sine'; o.frequency.setValueAtTime(hz,t);
 g.gain.setValueAtTime(0,t);
 o.connect(g); g.connect(INSH.master); o.start(t);
 return [o,g];}
/* a new voice: always three sines, so being alone or not is only ever a gain.
   Alone it swells to the SWELL weights and, scheduled now on the same param,
   eases to the REST weights from SETTLE_AT; the two curves do not overlap in
   time, so nothing cancels between them */
function insHarmVoice(ac,hz,level,solo){
 var t=ac.currentTime, a=insHarmOsc(ac,hz,t), b=insHarmOsc(ac,hz*INSH_OCT,t), c=insHarmOsc(ac,hz*INSH_FIFTH,t);
 var w=insHarmMix(level,solo);
 a[1].gain.setTargetAtTime(w.f,t,INSH_RISE);
 if(solo){
  b[1].gain.setTargetAtTime(level*INSH_OCT_SWELL/INSH_NORM,t,INSH_RISE);
  b[1].gain.setTargetAtTime(w.o,t+INSH_SETTLE_AT,INSH_SETTLE_TAU);
  c[1].gain.setTargetAtTime(level*INSH_FIFTH_SWELL/INSH_NORM,t,INSH_RISE);
  c[1].gain.setTargetAtTime(w.q,t+INSH_SETTLE_AT,INSH_SETTLE_TAU);
 }else{
  b[1].gain.setTargetAtTime(0,t,INSH_RISE);
  c[1].gain.setTargetAtTime(0,t,INSH_RISE);}
 return {hz:hz,o:a[0],g:a[1],o2:b[0],g2:b[1],o3:c[0],g3:c[1]};}
/* all three sines fade and stop together. The fundamental's onended is the
   one clock for when the voice is gone, as it was with one sine; the other
   two are stopped at the same instant, so their gains are torn down with it */
function insHarmRetire(v,fast){
 var ac=INSH.ac; if(!ac)return;
 var tau=fast?0.05:INSH_FADE, end=ac.currentTime+tau*8;
 INSH.retiring.push(v);
 insHarmRamp(v.g.gain,ac,0,tau); insHarmRamp(v.g2.gain,ac,0,tau); insHarmRamp(v.g3.gain,ac,0,tau);
 try{ v.o.stop(end); }catch(e){}
 try{ v.o2.stop(end); }catch(e){}
 try{ v.o3.stop(end); }catch(e){}
 v.o.onended=function(){
  INSH.retiring=INSH.retiring.filter(function(x){return x!==v;});
  try{ v.g.disconnect(); }catch(e){}
  try{ v.g2.disconnect(); }catch(e){}
  try{ v.g3.disconnect(); }catch(e){}};}
/* the voices become exactly these carriers. A tone in both scopes keeps its
   oscillators and only moves its levels, so a change that shares a tone does
   not restart it. A kept tone whose company changed (alone now, or no longer
   alone) glides to the settled mix for the new count; it does not swell
   again, because it never stopped sounding.

   ADDRESS AMPLITUDE, NOT PITCH, 15 December, the board's own name for it. A
   point's tone is its identity and never moves; charge is carried by how loud
   the point is, not by a shift in pitch. So the ambient field hum is loudest
   at the seat holding the most charge, the one with the most to work on. When
   insHarmWeighField has attached a weight to each carrier, which it does for
   the field scope alone, the level is split by those weights; they sum to one,
   so the peak is still INSH_LEVEL and nothing is louder than the even split
   was. A scope with no weights, which is every isolated pick, splits the level
   evenly as it always did. The Avatar signature keeps the opposite rule for
   the opposite surface, loudest where a point is most clear (ahsVoices): the
   light that shows through, not the charge still held. */
function insHarmSet(ac,carriers){
 var n=carriers.length, solo=n===1, tw=0, keep=[], next=[];
 carriers.forEach(function(c){ if(c&&c.w>0)tw+=c.w; });
 carriers.forEach(function(c){
  var level=n?(tw>0?INSH_LEVEL*(c.w>0?c.w:0)/tw:INSH_LEVEL/n):0, w=insHarmMix(level,solo);
  var v=INSH.voices.filter(function(x){return x.hz===c.hz&&keep.indexOf(x)<0;})[0];
  if(v){ keep.push(v);
   insHarmRamp(v.g.gain,ac,w.f,INSH_FADE); insHarmRamp(v.g2.gain,ac,w.o,INSH_FADE); insHarmRamp(v.g3.gain,ac,w.q,INSH_FADE); }
  else v=insHarmVoice(ac,c.hz,level,solo);
  next.push(v);});
 INSH.voices.forEach(function(v){ if(keep.indexOf(v)<0)insHarmRetire(v,INSH.retiring.length>=INSH_RETIRE_MAX); });
 INSH.voices=next;}
/* the charge each field voice carries, read off the reading the hum was handed
   and nothing else. The field scope's carriers are seat anchors keyed by the
   seat key (sonifySeatCarrier's id), so a carrier's weight is its seat's own
   charge, r.seats[].weight. Only the field scope is weighted: an isolated pick
   is the collective sound, its leaves together, and stays evenly split. A
   carrier whose seat is not in the reading, which a field scope built from the
   reading never has, weighs zero rather than guessing a level for it. */
function insHarmWeighField(sc,r){
 if(!sc||sc.kind!=='field'||!Array.isArray(sc.carriers)||!r||r.unread||!Array.isArray(r.seats))return;
 var byKey={};
 r.seats.forEach(function(s){
  var p=PMBANDS.filter(function(x){return x.b===s.seat;})[0];
  if(p&&typeof s.weight==='number')byKey[p.k]=s.weight;});
 sc.carriers.forEach(function(c){ var wv=byKey[c.id]; c.w=(typeof wv==='number'&&wv>0)?wv:0; });}
/* LISTEN PLAYS THE HARMONIC TONES, NOT THE HUM, 21 December. His words: "if I
   click the listen, it should play the harmonic tones. Right now it's playing
   the pulse." The Hz pill (#insharm) used to start the sustained hum above
   (insHarmSet: a sine, its octave and its fifth, one oscillator voice per
   tone). It now plays the selection's own register through the musical
   voicing the presses use (sfxBloom, ui/sound.js): swell, strum, two ears 4 Hz
   apart, one echo, soft 2nd and 3rd harmonic. The hertz are sonifyScope's, the
   same carriers the pill's label counts, and nothing here invents a pitch.
   OVERRIDDEN IN PART, 24 December: the chord is held and not struck again.
   A bloom is finite, so Listen used to strike it over on a timer, and the
   owner heard the seam: "the tone seems to pulse". THE HELD TONE, ui/sound.js,
   has the measurement and what replaced it. A new selection brings its notes
   up while the old ones go down (INSH_XFADE), and a stop is the same kind of
   curve to zero (INSH_STOP_TAU), so nothing is cut. The hover plays nothing:
   only a press or Listen sounds a register. INSH.voices keeps one record per
   tone of the scope so insHarmState still names what is picked, and by is the
   note that stands for it when two were too close to hear apart. */
var INSH_XFADE=0.16, INSH_STOP_TAU=0.18;
function insBloomRow(sc){
 var row=sfxBloomRow({members:sc.carriers.map(function(c){return {hz:c.hz,w:c.w};})});
 if(!row)return null;
 var h=sfxHeldNotes(row.notes); row.held=h.notes; row.by=h.by;
 return row;}
function insBloomStrike(ac,fade){
 var sc=INSH.scope; if(!sc||!INSH.on||!INSH.master)return null;
 var row=insBloomRow(sc);
 if(!row)return null;
 /* out is the hum's own master, which feeds the person's volume and Source
    AI's duck (insHarmDuck) and then sndOut, so Listen follows both as it
    always did. The master's reverb send is closed: a held tone takes none. */
 if(INSH.wet)insHarmRamp(INSH.wet.gain,ac,0,0.001);
 sfxBloom(ac,INSH.master,row,ac.currentTime+0.005,1,fade);
 INSH.struck={path:'held',hz:row.hz.slice(),at:Date.now()}; INSH.strikes=(INSH.strikes||0)+1;
 return row;}
function insBloomSet(ac,sc){
 var row=insBloomStrike(ac,INSH_XFADE), by=row?row.by:{};
 INSH.voices=sc.carriers.map(function(c){return {hz:c.hz,by:by[c.hz]||null,o:{frequency:{value:Math.fround(c.hz)}}};});}
function insBloomStop(){
 var ac=INSH.ac||(typeof BED_AC!=='undefined'?BED_AC:null);
 SFX_BLOOM_LIVE=SFX_BLOOM_LIVE.filter(function(e){
  if(!ac||e.ac!==ac)return true;
  if(e.end>ac.currentTime)sfxBloomLet(e,INSH_STOP_TAU);
  return false;});}
function insHarmQuiet(){
 var ac=INSH.ac;
 insBloomStop();
 if(ac&&INSH.voices.length){
  INSH.voices.forEach(function(v){ if(v.g)insHarmRetire(v,INSH.retiring.length>=INSH_RETIRE_MAX); });
  INSH.voices=[];
  /* the context is put to sleep once the last of it has faded, as the bed's is */
  if(typeof sfxNapLater==='function')sfxNapLater(INSH_FADE*8*1000+1500);}
 INSH.scope=null;}
/* make the sound be what the latest focus says, or silence, and say which. The
   same key on a running context changes nothing at all. */
function insHarmApply(){
 var why=insHarmGate(), mode=sonifyMode();
 INSH.why=why; INSH.mode=mode;
 insHarmPaintLater();
 if(why){ insHarmQuiet(); return; }
 /* AMBIENT UNLESS ISOLATED, 5 December (the harmonic button, below): the
    whole field sounds whatever is picked, and the pick's own composite
    sounds only while the button holds it */
 var sc=sonifyScope(INSH.iso?INSH.latest.sel:null,INSH.latest.r,mode);
 insHarmWeighField(sc,INSH.latest.r);
 if(!sc||!sc.carriers.length){
  insHarmQuiet(); INSH.scope=sc||null; return; }
 var ac=sfxCtx();
 if(!ac||!insHarmGraph(ac)){ INSH.why='no audio'; insHarmQuiet(); return; }
 if(typeof relAudioVolume==='function')insHarmVolume(relAudioVolume('toneVolume'));
 if(INSH.scope&&INSH.scope.key===sc.key&&INSH.voices.length)return;
 INSH.scope=sc;
 insBloomSet(ac,sc);}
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
 /* a pick made while the harmonic is on plays that pick's registers, and
    clearing it is the whole field again (OFF ON EVERY ARRIVAL, below). Off,
    a pick changes nothing: turning it on always starts on the whole field */
 if(INSH.on)INSH.iso=!!sel;
 insHarmApply();
 if(INSH.timer===null)INSH.timer=setInterval(insHarmTick,INSH_SYNC_MS);
 return insHarmState();}
/* THE READING MOVED UNDER A FOCUS THAT DID NOT, 6 December, after the owner
   heard it live: "If I switch between profiles, the field harmonizer doesn't
   stop. It plays the same tone." and "I have to restart the page for the
   audio to work." One cause for both. insFollow (ui/insightui.js) tells
   insHarmFollow only when the focus key changes, and with nothing picked the
   key is '' on every profile, so a profile switch never reached this file and
   INSH.latest.r went on holding the reading of whoever was loaded when the
   focus last moved. Measured on the build before this: Lance 15 playing his
   seven seat tones, switched to You, a blank with no reading, and the same
   seven kept sounding; started on You, switched to anyone, and it stayed
   silent on the blank's unread reading until a reload made a fresh first
   call. A first story on a blank page was the same silence by the same road.
   So every render hands the hum the reading it drew with, and insHarmApply's
   own scope key decides: the same carriers change nothing, a new person's
   field crossfades, and a reading with no field goes quiet on the usual
   curve. Nothing restarts on a page turn, which is the rule the hook keeps. */
function insHarmReread(r){
 if(!INSH.seen||!r||INSH.latest.r===r)return;
 INSH.latest={sel:INSH.latest.sel,r:r};
 insHarmApply();}
/* UNDER SPEECH. true takes it down on a short curve, false brings it back on a
   long one and re-reads the latest focus, so a scope that changed while it was
   down is the one that returns. */
function insHarmDuck(on){
 INSH.ducked=!!on;
 insHarmPaintLater();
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
 var audio=!INSH.seen||!INSH.on?'off':INSH.why==='no press yet'?'waiting'
  :INSH.why?'silent':!want?'silent':(ctx==='running'&&hz.length)?'playing':'waiting';
 return {audio:audio, why:INSH.why, iso:INSH.iso, key:INSH.scope?INSH.scope.key:'', kind:INSH.scope?INSH.scope.kind:'',
  scopeWhy:INSH.scope?INSH.scope.why:'', hz:hz, voices:INSH.voices.length, retiring:INSH.retiring.length,
  sounding:INSH.voices.map(function(v){return v.by;}).filter(function(h,i,a){return h&&a.indexOf(h)===i;}),
  speakers:sndSpk(ac), ducked:INSH.ducked, ctx:ctx, level:INSH_LEVEL, shared:!!ac&&ac===BED_AC};}
/* ============================================================
   THE HARMONIC BUTTON, 5 December. #insharm, in the Insight header
   (shell/body.html), in place of the idle wave. His words, the button first:
   "That waveform becomes a button, a harmonic button the user can play just
   to the left of the source AI button." And then what it does: "When I'm on
   the field page, I hear the ambient sounds of all the ones running... If I
   press the Source AI button, the sound dims and Source AI comes up. If I
   press the sound button, it stops the ambient sound and isolates the sound
   and plays the collective sound, like the parent and its children, or
   whatever parent and children I happen to have selected, down to the
   individual fetter where there is no composite."

   SO THE HUM IS AMBIENT BY DEFAULT, AND THE BUTTON ISOLATES. Before this
   button the hum switched to the selection's composite on every change of
   focus with nothing pressed (the 4 December brief, R21 to R25). That would
   leave the button nothing to do, and it contradicts "I hear the ambient
   sounds of all the ones running" with something picked. So unpressed, the
   scope is the field's, every seat holding charge (sonifyScope with no
   selection, which is sonifyFieldScope), whatever the panel has focused.
   Pressed, it is the focus's own scope from the same engine call: a parent
   is its leaves' tones together, capped at SONIFY_SCOPE_CAP and above that
   its seats' anchors, and an address or a seat is its one tone, which is the
   individual end "where there is no composite". A press again is ambient.
   The press is a mode and not a pick: it stays pressed through a change of
   focus, so the next pick is isolated too, and with nothing picked there is
   nothing to isolate and the field plays. Page memory, like the rest of this
   file; a reload is ambient. The lasting off is still the interface sound
   switch, which this button does not touch or duplicate. Source AI's dim is
   insHarmDuck, asked by sndHarmSync in ui/sound.js for every voice.

   NOT BUILT HERE, named so it is not mistaken for done: "when I zoom in...
   via stereo, the sound gets louder to the one I'm closest to." Nothing
   ties the Field's camera to the hum's voices today. The zoom has its own
   room (atmZoom, ui/sound.js), one level for the whole bed, no panning, no
   per voice nearness. A per voice level and a stereo pan from the camera in
   ui/wheel.js is a piece of its own.

   A PRESS THAT CANNOT SOUND SAYS WHY. The switch, Quiet, a release and a
   browser with no audio still silence it, and the press reports the reason
   through status() rather than lighting a ring over silence; the mode still
   changes, so the sound is right the moment the reason goes.

   WHAT IT DRAWS: aria-pressed is the mode, data-harm is insHarmState's own
   word, playing, waiting, silent or off, read off the oscillators, data-duck
   is Source AI speaking, and --seat is the focus's own colour. The two rings
   beat only on playing (shell/head.html, "Beat", the art team's pick).

   OVERRIDDEN IN PART, 13 December: OFF ON EVERY ARRIVAL, AND THE BUTTON IS
   ON AND OFF. His words, a P1: "When you go into the field, the body, the
   avatar, your ambient frequency is auto playing. The problem is when you go
   from screen to screen, it remains active." And what he wants: "I want you
   to go to the screen and it to be off... When you turn it on, it's already
   playing the full thing. And when you select different stuff, then it just
   plays those registers."
   Measured on the build before this: one press anywhere on the Field and the
   field's seven voices sounded on all fifteen tabs, the Journal, Imprints,
   the Wisdom school and Settings among them, four of which do not show the
   button, so nothing on screen could stop it.
   So the hum has one more gate, INSH.on, checked after the others, page
   memory and false at load. setTab calls insHarmLeave on every change of tab
   (ui/panels.js, beside avhStop, the same rule for the same kind of sound),
   so every screen opens silent. aria-pressed is now on, not isolated. A
   press on starts the whole field whatever is picked; a pick made while on
   plays that pick's registers (insHarmFollow sets iso from the pick), and
   clearing it is the whole field. Ambient and isolated are both kept, as the
   two scopes the hum plays while on; what moved is who chooses between them,
   the pick and not a second press. The interface sound switch is still the
   lasting off and this button still does not touch it.
   Shown only on the Play surfaces, where a pick names a register: Field,
   Body, Compass, Avatar, Energetics (shell/head.html). Hidden everywhere
   else, and nothing there can turn it on.
   ============================================================ */
var INSH_PAINT=0;
/* THE TONE PILL'S TINT, round 15, the approved Field comp's own colouring
   (lookdev flat/r14 gen10.py btn_style, colors6.py family). The pill is the
   colour of the seat its tone sits nearest, as three tones of that one hue
   at lightness 34, 50 and 70 (deep, mid, light), CIE L*C*h at D65: the words
   in the deep, the fill the light tone eased 72 per cent into white, the
   edge it eased 15 per cent. A single tone is the nearest seat by its hertz
   (seatHz, engine/data/practice.js, the same anchors the hum plays); several
   tones, or none, keep the pick's own seat colour. Set as three variables on
   the plate (--hzd, --hzm, --hzl) so the pill and the faint rings behind the
   header read the one source. */
function insHzLch(hex){
 var m=/^#([0-9a-f]{6})$/i.exec(hex||''); if(!m)return null;
 var c=[0,2,4].map(function(i){var v=parseInt(m[1].substr(i,2),16)/255; return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);});
 var X=(.4124*c[0]+.3576*c[1]+.1805*c[2])/.95047, Y=.2126*c[0]+.7152*c[1]+.0722*c[2], Z=(.0193*c[0]+.1192*c[1]+.9505*c[2])/1.08883;
 var f=function(t){return t>216/24389?Math.cbrt(t):(24389/27*t+16)/116;}, fx=f(X), fy=f(Y), fz=f(Z);
 return {C:Math.hypot(500*(fx-fy),200*(fy-fz)), h:(Math.atan2(200*(fy-fz),500*(fx-fy))*180/Math.PI+360)%360};}
function insHzHex(L,C,h){
 var fi=function(t){return t*t*t>216/24389?t*t*t:(116*t-16)/(24389/27);}, lin;
 for(;;){
  var a=C*Math.cos(h*Math.PI/180), b=C*Math.sin(h*Math.PI/180), fy=(L+16)/116;
  var X=fi(fy+a/500)*.95047, Y=fi(fy), Z=fi(fy-b/200)*1.08883;
  lin=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.2040*Y+1.0570*Z];
  if(C<=0||lin.every(function(v){return v>=-1e-4&&v<=1+1e-4;}))break;
  C-=.5;}
 return '#'+lin.map(function(v){v=Math.max(0,Math.min(1,v)); v=v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055;
  var n=Math.round(v*255); return (n<16?'0':'')+n.toString(16);}).join('').toUpperCase();}
function insHzFamily(hex){
 var k=insHzLch(hex); if(!k)return null;
 return [[34,1],[50,1.05],[70,.8]].map(function(z){return insHzHex(z[0],k.C*z[1],k.h);});}
function insHzSeatHex(hz){
 var best=null, bd=Infinity;
 try{PMBANDS.forEach(function(p){var h=seatHz(p.b); if(h==null)return; var d=Math.abs(h-hz); if(d<bd){bd=d; best=p.b;}});}catch(e){}
 return best?seatCol(best):'';}
function insHzTint(hz,fallback){
 var rp=document.getElementById('rpanel'); if(!rp)return;
 var hex=hz!=null?insHzSeatHex(hz):'', fam=insHzFamily(/^#[0-9a-f]{6}$/i.test(hex)?hex:(/^#[0-9a-f]{6}$/i.test(fallback||'')?fallback:''));
 if(!fam){['--hzd','--hzm','--hzl'].forEach(function(v){rp.style.removeProperty(v);}); return;}
 rp.style.setProperty('--hzd',fam[0]); rp.style.setProperty('--hzm',fam[1]); rp.style.setProperty('--hzl',fam[2]);}
function insHarmPaint(){
 INSH_PAINT=0;
 var b=document.getElementById('insharm'); if(!b)return;
 b.setAttribute('aria-pressed',INSH.on?'true':'false');
 b.setAttribute('data-harm',insHarmState().audio);
 if(INSH.ducked)b.setAttribute('data-duck','1'); else b.removeAttribute('data-duck');
 /* the picked seat's colour, the panel's own (insColFor, ui/insightui.js),
    and the rail's dim when nothing is picked; never Source AI's */
 var col='';
 try{ if(INSH.latest.sel&&typeof insColFor==='function')col=insColFor(INSH.latest.sel,INSH.latest.r||computeSeen())||''; }catch(e){ col=''; }
 if(col)b.style.setProperty('--seat',col); else b.style.removeProperty('--seat');
 /* THE BUTTON SAYS WHAT A PRESS PLAYS, round 14's Insight header (FIELD_DEFECTS 14):
    the one tone of the pick in hertz, or how many tones sound when there are
    several, read off the same scope a press plays (sonifyScope). Never a
    figure the scope does not hold, so a reading with no field says nothing. */
 var hz=document.getElementById('inshz');
 if(hz){var lab='';
  try{var r0=INSH.latest.r||computeSeen(), sc=(r0&&!r0.unread&&typeof sonifyScope==='function')?sonifyScope(INSH.latest.sel,r0,sonifyMode()):null, cs=sc?sc.carriers:[];
   lab=cs.length===1?Math.round(cs[0].hz)+' Hz':cs.length>1?cs.length+' tones':'';
   /* one hue on the panel, 25 December: while a pair is open the pill takes the open side's colour (insPairInk, ui/insightui.js) */
   var pr=document.querySelector('#insight .ins2'), pc=pr?pr.style.getPropertyValue('--c').trim():'';
   insHzTint(pc||cs.length!==1?null:cs[0].hz,pc||col);}catch(e){lab='';insHzTint(null,col);}
  if(hz.textContent!==lab)hz.textContent=lab;
  }
 var say=typeof unpackOf==='function'?unpackOf('harmonic'):'';
 if(say&&b.getAttribute('data-tip')!==say)b.setAttribute('data-tip',say);
 insSpkPaint();}
/* THE SPEAKER RING, 24 December (HEADPHONES OR SPEAKERS, ui/sound.js, has the
   why). It stands left of the Listen pill and is there only while Listen is
   on, so a page at rest is as it was. The ring is lit when the tone is set
   for speakers. On an output with one channel it is lit and stays lit,
   because there is nothing to choose. Its look is here and not in head.html
   so the control is one file. */
var INSH_SPK_CSS='#rpanel #inspk{display:none}'
 +'body:is(.tab-field,.tab-energy,.tab-compass,.tab-intake,.tab-energetics) #rpanel #inspk[data-on]{display:flex;align-items:center;justify-content:center;grid-row:1;grid-column:1;justify-self:end;align-self:end;position:sticky;top:16px;z-index:4;'
 +'width:44px;height:44px;min-width:44px;margin:0;padding:0;box-sizing:border-box;border:7px solid transparent;border-radius:50%;background:none;background-clip:padding-box;cursor:pointer;'
 +'color:var(--hzd,#57504A);box-shadow:none}'
 /* on a phone the header's rings stand on their own at its right end, 48 apart, so this one takes the next place left */
 +'@media (max-width:900px){body:is(.tab-field,.tab-energy,.tab-compass,.tab-intake,.tab-energetics) #rpanel .lsec-bd>#inspk[data-on]{position:absolute;top:4px;right:102px}}'
 +'.ac-row .rel-spk{display:flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;min-width:44px;margin:0 8px 0 auto;padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}'
 +':is(#rpanel #inspk,.rel-spk) svg{width:30px;height:30px;flex:none;display:block;overflow:visible}'
 +':is(#rpanel #inspk,.rel-spk) .isp-r{fill:none;stroke:currentColor;stroke-width:1;opacity:.38}'
 +':is(#rpanel #inspk,.rel-spk) .isp-g{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}'
 +':is(#rpanel #inspk,.rel-spk)[aria-pressed=true] .isp-r{opacity:1;stroke-width:1.8}'
 +':is(#rpanel #inspk,.rel-spk):focus-visible{outline:2px solid #2F6E92;outline-offset:-2px}';
/* THE SAME RING IN A RELEASE, 26 December, beside the Binaural tone switch
   (relToneRow, ui/release.js) and, once a run is up and the switches are gone,
   at the top beside the bookmark (relTopBtns). One drawing, one meaning and
   one press: it is read off #inspk. */
function insSpkCss(){
 if(!document.getElementById('inspk-css')){var st=document.createElement('style'); st.id='inspk-css'; st.textContent=INSH_SPK_CSS; document.head.appendChild(st);}}
function insSpkRing(cls){
 var k=document.getElementById('inspk'); if(!k)return '';
 insSpkCss();
 return '<button type="button" id="relspk" class="'+(cls?cls+' ':'')+'rel-spk" aria-label="Speakers" aria-pressed="'+!!sndSpk(INSH.ac||BED_AC)+'" data-tip-k="Speakers" data-tip="'+esc(unpackOf('harmonic speakers'))+'">'+k.innerHTML+'</button>';}
function insSpkPaint(){
 var r=document.getElementById('relspk'); if(r)r.setAttribute('aria-pressed',sndSpk(INSH.ac||BED_AC)?'true':'false');
 var k=document.getElementById('inspk'); if(!k)return;
 insSpkCss();
 if(INSH.on)k.setAttribute('data-on','1'); else k.removeAttribute('data-on');
 k.setAttribute('aria-pressed',sndSpk(INSH.ac)?'true':'false');
 var say=typeof unpackOf==='function'?unpackOf('harmonic speakers'):'';
 if(say&&k.getAttribute('data-tip')!==say)k.setAttribute('data-tip',say);}
function insSpkPress(){
 if(sndOneEar(INSH.ac||BED_AC)){ status('This device plays one channel, so the tone is already set for speakers.'); return; }
 var on=!sndSpk(INSH.ac||BED_AC), kept=sndSpkSet(on);
 insSpkPaint();
 if(!kept)status('That could not be saved in this browser.','fail');
 else status(on?'The tone is set for speakers.':'The tone is set for headphones.');}
/* the state moves on curves and on a timer, so a paint waits a frame and is
   asked for once however many times apply runs inside it */
function insHarmPaintLater(){
 if(INSH_PAINT)return;
 INSH_PAINT=1;
 try{ (typeof requestAnimationFrame==='function'?requestAnimationFrame:setTimeout)(insHarmPaint); }catch(e){ INSH_PAINT=0; }}
/* isolate, or back to the field. Since 13 December the pick sets it
   (insHarmFollow) and the button no longer does; the gates call it directly */
function insHarmIsolate(on){
 INSH.iso=!!on;
 if(INSH.seen)insHarmApply();
 insHarmPaint();
 return insHarmState();}
/* why it is silent, in words a person reads, for a press that cannot sound */
function insHarmWhySay(w){
 return ({rest:'The harmonic is off.',
  off:'The harmonic is silent while interface sound is off.',
  quiet:'The harmonic is silent while Quiet is on.',
  release:'The harmonic is silent during a release.',
  'no audio':'This browser gave the harmonic no audio.',
  harmonizer:'The harmonic is silent while your harmonic signature plays.'})[w]||'';}
/* on, or off. On always starts on the whole field, whatever is picked; the
   next pick narrows it (insHarmFollow). The press is a trusted gesture, so
   the sound hook in sound.js has already opened the context by the time this
   runs, and seen is set here so a press before any focus still sounds. */
function insHarmTurn(on){
 /* ON THE COMPASS A PRESS PLAYS THE STATION'S OWN SEAT TONE, the approved comp
    (round 3): the pick is a seat (csPaint) and the harmonic holds it from the press */
 /* CHANGED 21 December, owner ruling: Listen plays the harmonic tones of what
    he clicked. Turned on with something picked, it plays that pick's register
    (the Compass seat case is the same rule now); with nothing picked, the
    whole field, as before. */
 INSH.on=!!on; INSH.iso=!!(on&&INSH.latest.sel);
 if(INSH.on){
  if(!INSH.seen){ INSH.seen=true; if(!INSH.latest.r&&typeof computeSeen==='function'){ try{ INSH.latest={sel:null,r:computeSeen()}; }catch(e){} } }
  if(INSH.timer===null)INSH.timer=setInterval(insHarmTick,INSH_SYNC_MS);
  sndLook().then(insSpkPaint);}
 insHarmApply();
 insHarmPaint();
 return insHarmState();}
/* LEAVING A SCREEN, 13 December. setTab is the caller, on a change of tab
   only. Off, on the usual fade, and the button reads off on the next screen */
function insHarmLeave(){
 if(!INSH.on&&!INSH.voices.length)return insHarmState();
 return insHarmTurn(false);}
function insHarmPress(){
 /* insHarmGate and not sfxWhy alone, so a press while the harmonic
    signature plays says why it is silent rather than lighting over silence */
 var st=insHarmTurn(!INSH.on), w=insHarmGate();
 if(!INSH.on){ status('The harmonic is off.'); return st; }
 if(w&&w!=='no press yet'){ status(insHarmWhySay(w)||'The harmonic is silent for now.'); return st; }
 status(INSH.iso?'The harmonic plays what you picked.':'The harmonic plays your whole field. Pick something to hear only that.');
 return st;}
try{
 document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('#insharm');
  if(b)insHarmPress();
  else if(e.target&&e.target.closest&&e.target.closest('#inspk,#relspk'))insSpkPress();});
 insHarmPaint();
}catch(e){}
