/* ============================================================
   THE SEAT TONE, THE FOUR MARKS, THE FITTINGS, THE ATMOSPHERE AND
   THE VOICE. The only file in the product that touches AudioContext
   or plays the voice. The fittings are the interface's own sounds
   for its events, played through sfx(name). The atmosphere is the
   soft layer under nearly every press, and the room under a zoom.
   Both are on until a person turns them off, with one switch.

   hostfree.py names AudioContext and fails the build if engine/
   reaches for it, which is correct and must stay: a sound card is
   the host. The seat's number is data and lives in the engine, in
   FLOWSEAT, read through seatHz. This file only makes it audible.

   Ruled 25 September, on hearing it in two tunings: "The
   Solfeggio, excellent... we can wire this into the release... I
   think these all choose dynamically, based off the color of the
   chakra, that way it's just automatic. And then in the release,
   the person can toggle it on and off." ui/release.js decides
   what should be sounding and when. This file decides nothing.
   ============================================================ */

/* THE BED, ported from the sound research without a change to its bodies,
   because those bodies are what was measured. Rendered offline in headless
   Chromium against a harness that first read a known 393 and 399 pair back as
   393, 399 and a 5.99 beat, and caught its own first cut reading 16.6: every
   Solfeggio seat at both beats landed each ear on its own frequency to the
   hertz, steady to within 1 per cent, with the beat reading 5.99 and 9.98.
   tests/functional.js renders this bed offline on every run, with the same
   harness and its self test ahead of it, so those figures are held and not
   remembered.

   The carrier is the seat's tone, what a person hears as the pitch. The beat
   is the half's band, what a person hears as a slow pulse. They live on two
   different axes, pitch and pulse, so the seat's number and the brainwave band
   never compete for the same job.

   Centred: left is carrier minus half the beat, right is carrier plus half,
   so the fused tone sits on the seat's own number and a beat glide never drags
   the pitch with it.

   A ChannelMergerNode and not a StereoPannerNode: input 0 is the left ear and
   input 1 is the right ear, by definition, on every engine. The prototype used
   a panner and fell back to connecting the oscillator straight to the gain
   where there was none, which is a mix, and a mix is a monaural beat rather
   than a binaural one. That is the silent failure this file must not have.

   Two gain stages. One fades in, one fades out, so turning the bed off in the
   middle of its fade in never cancels a ramp and never clicks. Measured: off
   at 3 seconds into an 8 second fade in, the largest sample step was the one
   the still rising sine was already taking, 0.00085 against 0.00082 just
   before it, and the output was exactly zero from 7.2 seconds.

   Nothing loops. An oscillator runs until it is stopped, so there is no loop
   point and no seam to click. */
var BED=null,BED_TAIL=null,BED_RETIRING=[];
/* Retire the preceding fade before a new bed starts. Ordinary stops retain
   their full fade; rapid off/on cannot stack two full-level beds. */
function bedRetire(ac,t){
 var tail=BED_TAIL;BED_TAIL=null;
 if(!tail||tail.b.ac!==ac||tail.end<=t)return t;
 var b=tail.b,g=b.go.gain,end=Math.min(tail.end,t+0.06);
 BED_RETIRING.push(b);
 if(typeof g.cancelAndHoldAtTime==='function')g.cancelAndHoldAtTime(t);
 else {var v=g.value;g.cancelScheduledValues(t);g.setValueAtTime(v,t);}
 g.linearRampToValueAtTime(0,end);
 try{b.l.stop(end);b.r.stop(end);}catch(e){}
 return end;}

function bedOn(ac,out,carrier,beat,gain,fadeS){
 if(BED)return BED;
 var t=ac.currentTime, m=ac.createChannelMerger(2),
     gi=ac.createGain(), go=ac.createGain(), userGain=ac.createGain();
 var enter=bedRetire(ac,t);
 gi.gain.setValueAtTime(0,t);
 gi.gain.setValueAtTime(0,enter);
 gi.gain.linearRampToValueAtTime(gain,enter+(fadeS||8));
 m.connect(gi); gi.connect(userGain); userGain.connect(go); go.connect(out);
 userGain.gain.setValueAtTime(typeof relAudioVolume==='function'?relAudioVolume('toneVolume'):1,t);
 /* THE SPEAKER SETTING REACHES THE BED TOO, 26 December. On speakers the two
    ears met in the air and the release tone stopped and started six times a
    second, ten under a reframe. It takes Listen's own mix (sndEarMix, under
    HEADPHONES OR SPEAKERS below). Set here and not ramped, unlike sndEars, so
    that for headphones the output is sample for sample what it was. */
 var eL=ac.createGain(), eR=ac.createGain();
 var x=sndEarMix(sndSpk(ac)).map(function(v,i){
  var g=ac.createGain(); g.gain.setValueAtTime(v,t);
  (i<2?eL:eR).connect(g); g.connect(m,0,i%2); return g;});
 function ear(f,e){var o=ac.createOscillator(); o.type='sine';
  o.frequency.setValueAtTime(f,t); o.connect(e); o.start(t); return o;}
 BED={ac:ac,go:go,userGain:userGain,x:x,l:ear(carrier-beat/2,eL),r:ear(carrier+beat/2,eR),c:carrier,b:beat,glide:null};
 return BED;}
/* glide the beat, the carrier, or both, over s seconds. linear on the beat,
   because the beat is a rate; exponential on the carrier, because the ear
   hears pitch in ratios.

   Anchor each ear at the requested time. cancelAndHoldAtTime alone can
   leave a future ramp starting at the oscillator's first event in Chromium.
   Read an interrupted glide from its scheduled curve, not its last target. */
function bedTo(carrier,beat,s,at){
 if(!BED)return;
 var ac=BED.ac,t=(at==null?ac.currentTime:at),e=t+s,old=BED.glide,
     linear=carrier===BED.c,from=[],dest=[];
 [[BED.l,-0.5],[BED.r,0.5]].forEach(function(p,i){
  var f=p[0].frequency,v=BED.c+p[1]*BED.b,target=carrier+p[1]*beat;
  if(old){
   var q=Math.max(0,Math.min(1,(t-old.at)/(old.end-old.at)));
   v=old.linear?old.from[i]+(old.to[i]-old.from[i])*q:old.from[i]*Math.pow(old.to[i]/old.from[i],q);
  }
  if(typeof f.cancelAndHoldAtTime==='function')f.cancelAndHoldAtTime(t);
  else {
   f.cancelScheduledValues(t);
   if(old&&t>ac.currentTime&&t>old.at&&t<old.end){
    if(old.linear)f.linearRampToValueAtTime(v,t);
    else f.exponentialRampToValueAtTime(v,t);
   }
  }
  f.setValueAtTime(v,t);
  if(linear)f.linearRampToValueAtTime(target,e);
  else f.exponentialRampToValueAtTime(target,e);
  from.push(v);dest.push(target);
 });
 BED.glide={at:t,end:e,from:from,to:dest,linear:linear};
 BED.c=carrier; BED.b=beat;}
/* off. an exponential approach to silence with a time constant of a fifth of
   the fade, from whatever level the bed is at, then the oscillators stop. */
function bedOff(s,at){
 if(!BED)return;
 var b=BED, ac=b.ac, t=(at==null?ac.currentTime:at), d=s||4; BED=null;
 b.go.gain.setTargetAtTime(0,t,d/5);
 var end=t+d+0.1;
 b.l.stop(end);b.r.stop(end);
 BED_TAIL={b:b,end:end};
 b.r.onended=function(){if(BED_TAIL&&BED_TAIL.b===b)BED_TAIL=null;
  BED_RETIRING=BED_RETIRING.filter(function(x){return x!==b;});try{b.go.disconnect();}catch(e){}};}

/* THE LEVEL AND THE TWO BEATS, and none of the three is a new number.

   0.025 in each ear is 32 dB under full scale, measured at -32.04 on every
   seat. It is the prototype's level and the one the owner heard: a floor under
   the protocol, set where a person notices it stop and not start.

   The bands are the book's, at index.html 6434. "Theta, relaxed state. Most
   somatic release work happens here." "Alpha... The mind is programmable
   because it is not yet moving too fast. Most susceptible to installation
   work." The book names the bands and prints no hertz, so each beat sits mid
   band: 6 inside theta's 4 to 8, and 10 inside alpha's 8 to 12. The owner's
   own note on this, field note 15, names the five bands and no number either,
   and he left the number to the sound seat. BOOK-ERRATA.md items 29 to 31
   correct how alpha, waking and delta are described, and none of them moves
   the band under a release or under a reframe. */
var BED_GAIN=0.025, BED_THETA=6, BED_ALPHA=10;
/* four seconds out, on an end, a stop, a pause or the switch. The approach has
   a time constant of 0.8 seconds, so most of it is gone inside two. */
var BED_OUT=4;

/* ONE CONTEXT, OPENED ON A PRESS AND KEPT.

   A browser will not start audio before a person has pressed something, and
   it caps how many contexts a page may hold, so there is one, opened the first
   time the tone has to sound. That is always inside a press: Begin, Resume, or
   the switch itself. It is put to sleep once a fade out has finished, because
   a running context with nothing in it still holds the audio device awake on a
   phone, and it is woken the next time.

   A browser with no Web Audio at all is told apart from one that refused: the
   first gets no switch, because a control that cannot act is not offered, the
   rule the Begin button already keeps. The second is said once and not again,
   because a refusal repeated on every line of a run is noise. */
var BED_AC=null, BED_NAP=null, BED_DEAF=false;
function bedCan(){
 try{ return !!(window.AudioContext||window.webkitAudioContext); }catch(e){ return false; }}
function bedCtx(){
 if(BED_DEAF)return null;
 if(!BED_AC){
  try{ BED_AC=new (window.AudioContext||window.webkitAudioContext)(); }
  catch(e){ BED_DEAF=true;
   if(typeof status==='function')status('No point tone. This browser would not open an audio channel.','fail');
   return null;}}
 if(BED_AC.state!=='running'){
  try{ var r=BED_AC.resume(); if(r&&r.catch)r.catch(function(){}); }catch(e){}}
 return BED_AC;}
/* ON AT A TONE, OR MOVED TO IT. The caller says what should be sounding and
   this makes it so, which is why every route through the release can call it
   without knowing what was sounding before. A target that is already sounding
   is left alone, so a render that changes nothing moves nothing. */
function bedFollow(carrier,beat,fadeS,glideS){
 if(BED){
  // The operating system or browser can suspend a live bed without removing it.
  if(BED.ac===BED_AC&&(BED_AC.state==='suspended'||BED_AC.state==='interrupted'))bedCtx();
  if(BED.c!==carrier||BED.b!==beat)bedTo(carrier,beat,glideS); return true;}
 var ac=bedCtx(); if(!ac)return false;
 clearTimeout(BED_NAP);
 bedOn(ac,sndOut(ac),carrier,beat,BED_GAIN,fadeS);
 /* a Mac's own speakers are known by name, as for Listen (sndLook) */
 sndLook().then(function(){ if(typeof insSpkPaint==='function')insSpkPaint(); });
 return true;}
/* Volume belongs to every still sounding bed, including a paused fade and
   the short retirement after a rapid restart. A mute must reach them all. */
function bedVolume(v){
 if(typeof insHarmVolume==='function')insHarmVolume(v);
 var beds=BED_RETIRING.slice();if(BED_TAIL)beds.push(BED_TAIL.b);if(BED)beds.push(BED);
 beds.forEach(function(b){if(b.userGain)b.userGain.gain.setTargetAtTime(Math.max(0,Math.min(1,v)),b.ac.currentTime,0.03);});}
function bedStop(s){
 if(!BED)return;
 var d=s||BED_OUT; bedOff(d);
 clearTimeout(BED_NAP);
 BED_NAP=setTimeout(function(){
  if(BED||insHarmLive()||sndHarmLive()||(typeof relMusicLive==='function'&&relMusicLive())||!BED_AC||BED_AC.state!=='running')return;
  try{ var r=BED_AC.suspend(); if(r&&r.catch)r.catch(function(){}); }catch(e){}},(d+0.3)*1000);}
/* what is sounding, for the gate. The two ears are read off the oscillators
   rather than off what they were told, so the split can be held to what is
   actually playing and not to what this file intended. */
function bedState(){
 return {on:!!BED, carrier:BED?BED.c:null, beat:BED?BED.b:null,
  left:BED?BED.l.frequency.value:null, right:BED?BED.r.frequency.value:null,
  ctx:BED_AC?BED_AC.state:'none'};}

/* ============================================================
   THE FOUR MARKS. DESIGN-release.md section 4, as numbers.

   One family and one rule. Every mark is a sine, plus at most one
   partial, through one lowpass, at or under 0.09 of full scale.
   Meaning rides on two things only: which way the pitch moves and
   which side it comes from. Up is arriving, down is leaving, still
   is a stop, and the pan is the channel.

   A mark is a boundary and never a beat. A run at the full dose
   speaks hundreds of lines and none of them chimes: one mark at
   each change of channel, one at each cross, one at the close.
   The count does not grow with the dose, which is what lets a
   person hear it on the fortieth sitting.

   Everything sits between 330 and 900 hertz, above the mud a
   laptop speaker makes under 150 and under the band a voice
   needs. The marks go out on the one context the bed opened, so a
   run with the sound off never opens a channel at all.
   ============================================================ */
function audioOn(){ return bedCtx(); }
/* one mark. waveform sine, frequency, envelope in milliseconds, lowpass,
   peak gain, pan. every figure is passed in, never a preset. */
function tone(o){
 var ac=audioOn(); if(!ac)return false;
 try{
  var t=ac.currentTime+(o.at||0), end=t+o.ms/1000;
  var g=ac.createGain(), f=ac.createBiquadFilter(), osc=ac.createOscillator();
  f.type='lowpass'; f.frequency.value=o.lp; f.Q.value=0.7;
  osc.type='sine'; osc.frequency.setValueAtTime(o.f0,t);
  osc.connect(g);
  if(o.partial){ var o2=ac.createOscillator(), g2=ac.createGain(); o2.type='sine';
   o2.frequency.setValueAtTime(o.f0*o.partial,t); g2.gain.value=o.partialGain||0.10;
   o2.connect(g2); g2.connect(g); o2.start(t); o2.stop(end+0.08); }
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(o.peak,t+o.a/1000);
  if(o.hold)g.gain.setValueAtTime(o.peak,t+(o.a+o.hold)/1000);
  g.gain.exponentialRampToValueAtTime(0.0001,end);
  g.connect(f);
  var p=ac.createStereoPanner?ac.createStereoPanner():null;
  if(p){ p.pan.value=o.pan||0; f.connect(p); p.connect(sndOut(ac)); }
  else f.connect(sndOut(ac));
  osc.start(t); osc.stop(end+0.08);
  return true;
 }catch(e){ return false; }}
/* TURN. The channel changes. An 8 ms attack is under the 10 ms line where an
   envelope stops reading as a click, and a change of side should click. Panned
   0.7 and never 1.0: hard panning hurts on headphones and vanishes on a laptop
   pair. 587 under the release, 784 under the reframe. */
function earTurn(side,truth){
 var f=truth?784:587;
 tone({f0:f,a:8,ms:190,lp:2200,peak:0.06,partial:2,partialGain:0.10,pan:side==='R'?0.7:-0.7});}
/* CROSS. Release to reframe at one address. A rising fifth, 587 then 880,
   with a 25 ms attack so it swells where TURN clicks. Centred, because both
   channels have just been addressed and the cross belongs to neither. */
function earCross(){
 tone({f0:587,a:25,ms:220,lp:2800,peak:0.09,partial:2,partialGain:0.08,pan:0});
 tone({f0:880,a:25,ms:420,lp:2800,peak:0.09,partial:2,partialGain:0.08,pan:0,at:0.13});}
/* HALT. End pressed. The only mark whose pitch goes nowhere. */
function earHalt(){
 tone({f0:330,a:6,ms:260,lp:1200,peak:0.05,pan:0});}
/* KEEP. A line marked Heavy by a spoken word during the run (relLvHeard,
   ui/release.js). The one acknowledgement a voice mark gets, because nothing
   is spoken back over the narrator: a short high note, quieter than TURN and
   centred, so it reads as a tick on the line and not a change of side. */
function earKeep(){
 tone({f0:988,a:8,ms:140,lp:2600,peak:0.04,pan:0});}

/* THE BODY HALF OF THE SAME MARK. navigator.vibrate exists on Android Chrome
   and not on iOS Safari, and a desktop browser carries the method with no
   motor behind it. So it is offered only where the pointer is a finger, and
   it fires at the same instant and for the same length as the mark it
   doubles, because a person feeling it and a person hearing it are being told
   one thing. */
function buzzCan(){
 try{ return !!(navigator.vibrate&&window.matchMedia&&matchMedia('(pointer:coarse)').matches); }
 catch(e){ return false; }}
function buzz(pat){
 if(!buzzCan())return false;
 try{ return navigator.vibrate(pat); }catch(e){ return false; }}

/* ============================================================
   THE FITTINGS. The interface's own sounds, and the second family
   in the product. His words, 1 October: "the sound effects wire
   that in, make sure it's an engine." Earlier: "if it's low cost
   to get it in, let's do it." It is a few hundred bytes of
   numbers and one function, so it is in.

   AN ENGINE AND NOT A SCATTER. Every sound is one row of SFX
   below, read by one function, sfx(name). A hook point says what
   happened and nothing about how it sounds. Every number lives in
   the table, so a sound is retuned in one place and the gate in
   tests/sound.js reads the same rows it renders.

   THE GRAMMAR, which is the same job an icon set does for the eye.
   Every fitting is hardware: a latch, a valve, a key, a seal. No
   chime, no coin, no swell of strings. Each is built from at most
   two things, a body and a tick:

     the body   a sine between 392 and 587 hertz, with at most one
                partial, through a lowpass at or under 2.4 kilohertz.
                The partial is 2.76 times the body where a thing is
                struck, which is the second mode of a free bar and is
                what makes wood or metal read as wood or metal, and a
                plain octave or fifth where a thing is hollow or
                sealed.
     the tick   seeded noise through a bandpass at 1.8 to 3 kilohertz,
                one to fifteen milliseconds. The metal of the fitting.
                It is the only thing above 2.4 kilohertz in the family
                and it is over before it can be heard as a pitch.

   Meaning rides on three things only, and they are the release
   family's three where the two overlap:

     the envelope   under 10 ms of attack is a strike and reads as a
                    thing that happened. 60 ms and over is a swell
                    and reads as a thing arriving.
     the pitch      still is a stop, as HALT is in the release. Up is
                    arriving, as it is in the release: only the mark
                    rises, by a semitone, the key turning home.
     the length     the weight of the event. A keep is a click, a
                    refusal is two knocks, a practice done is a seal
                    with a ring under it. Nothing reaches 600 ms.

   Centred, always. Pan belongs to the release, where it means the
   channel, and a fitting that came from one side would say a channel
   it does not mean.

   THE LEVEL. Every fitting peaks under SFX_CEIL, 0.16 of full scale,
   about 16 dB down, and each row carries its own lower ceiling. IT WAS
   TWICE QUIETER, AND THAT WAS PART OF WHY NOTHING WAS HEARD. 2 October, the
   owner, with the switch on and a worked example open: "I don't hear sound
   effects." Measured off the gate's own render, the rows peaked at 0.037 to
   0.066 and ran at minus 35 to minus 38 dBFS RMS, which a laptop speaker at
   a working volume drops under the room. Every pk and every ceil is doubled,
   plus 6 dB and nothing else changed, so the grammar below still holds: the
   shapes, the lengths and the pitches are untouched. The release's loudest
   mark, CROSS, is 0.09 and a fitting may now pass it. That was a rule so a
   save would never be the loudest thing in the product, and it was written
   before a person said they could not hear the product at all.

   THE LENGTH. SFX_MAX_MS is 600. An interface sound has to be over
   before the next press, and a person's next press comes about half
   a second to a second after a confirmation; a sound still ringing
   when the next one lands is two sounds in one ear. The release may
   ring for 2.4 seconds because it closes a sitting. The interface
   never does.

   SILENCE IS THE DEFAULT, and every switch below can only make it
   quieter. Five things hold it silent, read in sfxWhy:

     off            the switch, in the profile menu and in Settings,
                    Display, Sound. ON until the person turns it off,
                    round OJ, his ruling: "sound on by default", and it
                    is the device's setting and not a profile's, so it
                    is the same on every profile and on a worked
                    example. The seat tone and the release's own
                    switches are unchanged and stay off until chosen.
     quiet          the Quiet switch. A person who reached for less
                    on the screen did not ask for more in the ear.
     release        a release is running. It is its own room with its
                    own switches, tone, voice and vibration, and its
                    own four marks. A fitting inside it is a second
                    family at the same boundary, and two families at
                    one boundary fight. So a silent release stays
                    silent whatever this switch says, which
                    tests/design.js and tests/sound.js both hold.
     no press yet   a browser opens no audio before a person presses
                    something, and nothing here tries. Nothing sounds
                    on load, whatever the profile says.
     no audio       a browser with no Web Audio.

   NOT prefers-reduced-motion, and the reason is written down because
   the brief said to. That setting is a request about motion: things
   moving across the screen make some people unwell. It says nothing
   about sound. A person who set it for that reason and then turned
   Sound effects on in this product has said yes to sound in the one
   place that asks about sound. Silencing them would be the operating
   system overruling the person on a question it never asked. Quiet
   is different: it is this product's own switch for less, and it
   wins.

   NOTHING IS CARRIED BY SOUND ALONE. Every fitting plays beside a
   line on the screen that says the same thing: the status line, the
   Done on the ritual, "Time is up" on the timer, the mark on the
   record. A person who never turns this on loses nothing.

   WHAT WAS LEFT OUT, AND IS NOW IN. This paragraph said: no sound on a tab, a
   press, a hover, a slider, a save, a sheet opening, a tip, because those
   happen forty times a session. It was written as a rule against a product
   that ships thirty sounds, and it was also the cause of a defect report: the
   owner turned the switch on, pressed tabs and the Field on a worked example,
   and heard nothing, because the only moments that sounded were a Story
   commit, a practice done, a timer and a refusal. Measured in headless
   Chromium with a spy on the oscillators and the context running: a tab press
   started 0 oscillators, a Field press started 0, and a refused commit
   started 4. So three moments are added and each is one sound for one press:
   tap on a tab, field on the Field's canvas, begin on Run release. A
   release ending is the existing done, played inside the room where it was
   held off. And no sound for the release wall, "Nothing left to open", which
   is a state a person reads and not a press that was refused.

   THE REST OF THE PRESSES ARE THE ATMOSPHERE'S NOW, below. This paragraph
   used to say no hover, no sheet and no other press, and round OU and round
   OV ruled that reading out, in his words: "I want everything to have a very
   subtle atmospheric sound. Overlays, clicks, if I click on the field, if I
   zoom in, this field sounds a little bit louder," and "Yeah, hover should
   make sound." The fittings stay the events and keep their rows. The
   atmosphere is their surroundings, a quieter family with a table of its
   own, so this table does not grow past its bound to carry it.

   ONE HOVER IS A FITTING, by name: the pointer arriving on a tension line,
   the spark row below, which the owner asked for. It is an arrival and not a
   hover held, so a pointer resting on a line is silent. Every other hover is
   the atmosphere's tick.

   THE RELEASE'S ROOM, which this paragraph used to hold shut. A release is
   still its own room with its own switches and its own four marks, and a
   fitting that arrives from inside it is still held off, so the gate in
   tests/sound.js still probes every phase of a run and still expects
   silence. Two fittings are called with the room argument set, begin on
   the press that starts a run and done where the run closes, and nothing
   else is. They are boundaries, one each per run.
   ============================================================ */
var SFX_CEIL=0.16, SFX_MAX_MS=600;
/* no more than three fittings in any one second, whatever asks */
var SFX_BURST=3;
/* ONE ROW PER SOUND. k the name a hook point uses. at the moment it marks.
   max the longest it may run, ms. ceil its own peak ceiling, under SFX_CEIL.
   gap the least time between two of the same, ms, so a held key or a loop
   cannot machine gun it. earn, a sound that is replaced by the mark when the
   same press earned one. buzz the vibration that doubles it, at the same
   instants. parts, each one voice:

     w     'sine' or 'noise'
     f     hertz. f1 and gl, a glide to f1 over gl ms
     p2    a partial at f times p2, at g2 of the body
     at    ms from the start. a attack, h hold, r release, ms
     pk    peak gain
     lp    lowpass hertz, or bp a bandpass hertz with q

   The release is an exponential decay with five time constants inside r, the
   way a struck thing actually dies away, then a step to zero from a level
   about 43 dB under the peak, which nobody hears. */
var SFX=[
 /* KEPT. A latch dropping into its keep. A Story entry committed, whether
    imprints were read out of it or "Kept. Nothing here read as charge": the
    sound says the words were kept, and the screen says what was read. A sound
    that differed by what was read would be a reading by ear, and sound never
    carries a reading here. A
    3000 hertz tick and a short struck body on B4, 150 ms. The commonest
    fitting, so the shortest and among the quietest. */
 {k:'kept', at:'a Story entry kept', max:200, ceil:0.12, gap:300, earn:true, buzz:[8],
  parts:[{w:'noise',bp:3000,q:1.4,at:0,a:1,r:16,pk:0.06},
   {w:'sine',f:494,p2:2.76,g2:0.12,at:2,a:3,r:140,pk:0.09,lp:2400}]},
 /* REFUSE. A valve shut against pressure. Two dull knocks on G4, level, with
    a hollow octave and the darkest filter in the family, 900 hertz. Still is
    a stop, as it is in the release's HALT. No tick: a refusal has no metal in
    it, and nothing about it should sound like an alarm. Played once inside
    status(), for every status(msg,'fail'), so every refusal the product
    already writes is heard and none is missed by a call site. gap 1200,
    because the same refusal said twice in a second is one refusal. */
 {k:'refuse', at:'any status(msg,"fail"): a refusal or a failed write', max:280, ceil:0.12, gap:1200, buzz:[18,100,18],
  parts:[{w:'sine',f:392,p2:2,g2:0.06,at:0,a:4,r:95,pk:0.1,lp:900},
   {w:'sine',f:392,p2:2,g2:0.06,at:120,a:4,r:95,pk:0.09,lp:900}]},
 /* MARK. A key landing and turning. Two ticks a pin apart, then the body
    rising a semitone into D5 over 40 ms, the one fitting that rises, because
    up is arriving. Only when a press earned a mark on the record for the
    first time this session: a Story entry that is the first or the tenth, a
    practice done that makes seven days. It replaces kept or done for that
    press, one sound per press, the heavier one. Not a coin: no square wave,
    no leap, no bright top, and 0.4 of a second. */
 {k:'mark', at:'a mark or a milestone on the record earned for the first time', max:480, ceil:0.14, gap:1500, buzz:[8,47,8,30,30],
  parts:[{w:'noise',bp:2600,q:1.6,at:0,a:1,r:12,pk:0.05},
   {w:'noise',bp:2900,q:1.6,at:55,a:1,r:12,pk:0.05},
   {w:'sine',f:554,f1:587,gl:40,p2:2,g2:0.08,at:80,a:6,h:30,r:330,pk:0.1,lp:2000}]},
 /* DONE. A seal settling. A practice marked done on the ritual. A soft tick
    where the two faces meet, then G4 with a fifth over it, the colour of the
    release's CLOSE at a quarter of its length: the release ends on CLOSE and
    a practice ends on its small cousin. A breath of low noise under it, the
    air leaving the seal. The longest strike in the family, because it is the
    heaviest thing a person does outside a release. */
 {k:'done', at:'a practice marked done', max:600, ceil:0.14, gap:600, earn:true, buzz:[30],
  parts:[{w:'noise',bp:1800,q:1.2,at:0,a:1,r:10,pk:0.03},
   {w:'sine',f:392,p2:1.5,g2:0.12,at:2,a:10,h:40,r:470,pk:0.11,lp:1400},
   {w:'noise',lp:700,at:4,a:20,r:160,pk:0.016}]},
 /* TIME. The ritual timer has run out. The one place in the interface where
    sound carries something the eye cannot: a person running a timed practice
    may have their eyes shut. So it is the one fitting with no tick and no
    strike at all, two slow 70 ms swells on the done body, because a startle
    inside a practice undoes the practice. It plays with no press in front of
    it, the only one that does, on the audio a press already opened. "Time is
    up" is on the timer and the status line either way. */
 {k:'time', at:'the ritual timer running out', max:600, ceil:0.14, gap:2000, buzz:[40,240,40],
  parts:[{w:'sine',f:392,p2:1.5,g2:0.12,at:0,a:70,h:20,r:190,pk:0.11,lp:1400},
   {w:'sine',f:392,p2:1.5,g2:0.12,at:300,a:70,h:20,r:190,pk:0.11,lp:1400}]} ,
 /* TAP. A tab pressed. The lightest thing in the family: a 2400 hertz tick
    and a 60 ms body on A4 with the free bar partial, over before the next
    tap. One sound per press and the one a person hears most, so it is the
    shortest and the quietest row, and its gap is the loosest in the family so
    a person walking the bar hears each press. 2 October, the owner: "sound
    effects everywhere, subtle." */
 {k:'tap', at:'a tab pressed', max:120, ceil:0.11, gap:90,
  parts:[{w:'noise',bp:2400,q:1.4,at:0,a:1,r:10,pk:0.03},
   {w:'sine',f:440,p2:2.76,g2:0.1,at:1,a:2,r:70,pk:0.08,lp:2400}]},
 /* FIELD. A press on the Field's canvas. Lower than the tap and a little
    longer, a body on G4 gliding up a whole tone over 50 ms, because a press
    on the field is arriving at a point on it, and up is arriving. The one
    place the owner asked for the sound to carry a little more: "if I click on
    the field, if I zoom in, this field sounds a little bit louder."

    SO IT COMES UP WITH THE ZOOM. lift is the most it rises, in decibels, at
    the Field's deepest zoom, and it rises with the zoom's own logarithm, so
    each notch of the wheel adds the same step: 0 at 1x, 3 dB all the way in.
    Three decibels is the smallest step most ears hear as louder and not as
    the same. The ceiling is set for the press at full lift, and the gate
    renders it there. The room under the zoom, in the atmosphere below, is
    the other half of the same sentence. */
 {k:'field', at:'a press on the Field', max:220, ceil:0.15, gap:140, lift:3,
  parts:[{w:'noise',bp:1900,q:1.2,at:0,a:1,r:12,pk:0.025},
   {w:'sine',f:392,f1:440,gl:50,p2:2,g2:0.08,at:2,a:6,r:150,pk:0.1,lp:1800}]},
 /* BEGIN. A release starting. The Run release press, and the only fitting
    that plays inside a release's room, once, before the opening is said. A
    swell and not a strike: 40 ms of attack on D4 rising a third to F sharp
    over 120 ms, a latch drawn and seated, then a ring. It is a boundary, one
    per run, and the release's own four marks and its seat tone are not
    touched by it. */
 {k:'begin', at:'a release beginning', max:480, ceil:0.14, gap:1500, buzz:[14],
  parts:[{w:'noise',bp:2200,q:1.4,at:0,a:1,r:10,pk:0.03},
   {w:'sine',f:294,f1:370,gl:120,p2:1.5,g2:0.1,at:4,a:40,h:40,r:330,pk:0.09,lp:1700}]},
 /* SPARK. A live wire touched. 2 October, the owner: "Make sure there's
    sound effects for the tension lines on the field. And the body when you
    zoom in, close to the tension lines. Sounds more like static. Or
    electricity."

    THE ONE FITTING WITH NO BODY. Every other row is a struck or sealed thing
    with mass, a sine between 392 and 587. A wire under load has no mass to
    strike; what it has is metal and air. So it is ticks only, the family's
    own tick, four of them at uneven spacing, 0, 17, 29 and 54 ms, each on its
    own bandpass between 1.8 and 2.5 kilohertz so no two are the same click,
    and where a body would sit, a hum: the same seeded noise through a narrow
    bandpass at 1150, Q 9, 8 ms in and 150 out. Narrow noise is the nearest
    thing to a pitch noise can have, and it is what makes crackle read as
    current and not as a dropped pin. Q 4.5 on the ticks and not the 1.4 the
    other ticks use, because a wider tick at this level put 7.6 percent of
    the energy over 4 kilohertz, measured, where the family's floor is 5.

    DISCRETE AND NOT A BED, decided and not defaulted. A wire that sounded the
    whole time a dense web was on screen would be a hiss under a person
    reading their own record at nine at night, it would be the only loop in
    the interface family, and it would hold a phone's audio device awake,
    which is the reason the bed sleeps (bedStop) and the fittings nap. The eye
    already has the continuous half: the pulses run and the cables hum. The
    ear gets the touch. One spark when the pointer arrives on a line, never
    again while it stays on that line, and one on a finger's tap on a line,
    since a finger has no hover. The hooks are wireTouch in ui/ui.js and
    bmSpark in ui/map.js.

    THE NEUTRAL SPARK ON UNRESOLVED LINES. The owner's 29 November sonification
    request supersedes the earlier same-spark rule for resolved wires; the
    variant below preserves the texture and uses their register carriers. The neutral row remains fixed; the
    registered variant modulates electrical texture within its gain cap.

    GAP 600, so it can never use up the burst. SFX_BURST is three a second
    for everything, and a pointer swept across the web arrives on a new line
    several times a second. At 600 at most two sparks land inside any one
    second, so the third slot is always left for a press. */
 {k:'spark', at:'the pointer arriving on a tension line, on the Field, or on the Body zoomed in', max:200, ceil:0.12, gap:600, buzz:[10,20,8],
  parts:[{w:'noise',bp:2200,q:4.5,at:0,a:1,r:9,pk:0.46},
   {w:'noise',bp:1800,q:4.5,at:17,a:1,r:7,pk:0.32},
   {w:'noise',bp:2500,q:4.5,at:29,a:1,r:10,pk:0.36},
   {w:'noise',bp:1900,q:4.5,at:54,a:1,r:8,pk:0.24},
   {w:'noise',bp:1150,q:9,at:2,a:8,r:150,pk:0.16}]},
 /* BANK. Added to the bank, 25 December, the owner: "a little cha-ching".
    No coin and no register: the family's own tick twice, each on a short
    body, the second higher and longer. Play it through sfx('bank'). */
 {k:'bank', at:'something added to the bank', max:400, ceil:0.12, gap:400, buzz:[8,72,12],
  parts:[{w:'noise',bp:2600,q:1.6,at:0,a:1,r:12,pk:0.035},
   {w:'sine',f:440,p2:2.76,g2:0.08,at:2,a:3,r:90,pk:0.06,lp:2400},
   {w:'noise',bp:3000,q:1.6,at:80,a:1,r:14,pk:0.045},
   {w:'sine',f:587,p2:2.76,g2:0.08,at:82,a:3,r:240,pk:0.075,lp:2400}]}];
/* SECRET. A breath in, then one clear note: the chime of the Story page's
   hidden panels (ui/secret.js), and nothing else may call it. Nothing else in
   the set rises in loudness and then strikes, so it is known by the second
   hearing. It is the one row longer than SFX_MAX_MS, settled with him on 26
   December, so it carries its own length. */
SFX.push({k:'secret', at:'a hidden panel on the Story page opening by itself', max:1350, long:true, ceil:0.12, gap:2000, buzz:[8,400,30],
 parts:[{w:'sine',f:783.99,at:0,a:400,r:40,pk:0.038,lp:2600},
  {w:'noise',bp:2400,bp1:3200,q:6,at:0,a:400,r:30,pk:0.030},
  {w:'sine',f:1174.66,p2:2,g2:0.10,at:420,a:5,r:850,pk:0.070,lp:3200},
  {w:'sine',f:783.99,at:420,a:8,r:700,pk:0.028,lp:2600}]});
/* A BADGE UNLOCKED, 26 December, the two sounds he approved, one a side, for
   the hidden panel alone (ui/unlock.js). Both start as the seed lands: a low
   knock, air and one note drawn up together, a hole of silence, then gold is
   one full bell falling slowly and green is three quick steps up. panel says
   they belong to that panel's motion and run its length. */
(function(){
 var bell=function(f,at,r,pk,p2){return {w:'sine',f:f,p2:p2||2,g2:0.2,at:at,a:3,r:r,pk:pk,lp:5200};};
 var lead=[{w:'sine',f:196,p2:2.1,g2:0.2,at:0,a:3,r:220,pk:0.03,lp:1600},
  {w:'noise',bp:1500,bp1:3400,q:4,at:460,a:505,r:14,pk:0.022},
  {w:'sine',f:392,f1:587,gl:515,at:460,a:505,r:14,pk:0.022,lp:2600}];
 var dust=[0,1,2,3,4,5].map(function(i){return {w:'sine',f:[2349,3136,2637][i%3],at:1180+85*i+(i*17)%31,a:2,r:420,pk:+(0.006*(1-i/8)).toFixed(4),lp:6000};});
 SFX.push({k:'ungold', at:'a badge for something let go, unlocking in the hidden panel', max:3300, long:true, panel:true, ceil:0.12, gap:1500, buzz:[10,990,30],
  parts:lead.concat([bell(783.99,1020,2200,0.050),bell(392,1024,2000,0.034),bell(1174.66,1070,2100,0.028),bell(1567.98,1140,1500,0.010)],dust)});
 SFX.push({k:'ungreen', at:'a badge for something done, unlocking in the hidden panel', max:2900, long:true, panel:true, ceil:0.12, gap:1500, buzz:[10,990,14,70,14,70,24],
  parts:lead.concat([bell(783.99,1020,800,0.050),bell(1174.66,1105,900,0.052),bell(1567.98,1190,1700,0.050),bell(392,1190,1400,0.025)],dust)});
})();
/* PICK, 28 December, the owner: "subtle touches that keeps people like fascinated". SeaQ picked something up
   and it is in the bank: one soft note, and cqPickCue below gives it the glow. Play it through cqPickCue. */
SFX.push({k:'pick', at:'something SeaQ picked up in talk, saved to the bank', max:600, ceil:0.08, gap:4000, earn:true,
 parts:[{w:'sine',f:659.25,at:0,a:40,r:520,pk:0.056,lp:2400}]});
/* THE FIVE BUTTONS, 1 January, the owner: "do we have our sound design like unique chimes for each of the sounds?"
   One short chime each as its setup opens (ui/fivebuttons.js), told apart by the shape and not the pitch alone:
   thread two steps up, release two steps down, avatar one open fifth, ritual the same note twice, audio one slow
   swell. Soft, the ceiling and the switch every fitting has */
(function(){
 var n=function(f,at,a,r,pk){return {w:'sine',f:f,at:at,a:a,r:r,pk:pk,lp:2600};};
 [['thread',[n(523.25,0,8,160,0.065),n(659.25,110,8,260,0.065)]],
  ['release',[n(659.25,0,8,170,0.065),n(440,120,10,320,0.065)]],
  ['avatar',[n(587.33,0,10,420,0.052),n(880,0,14,420,0.039)]],
  ['ritual',[n(493.88,0,4,130,0.072),n(493.88,170,4,220,0.072)]],
  ['audio',[n(440,0,120,360,0.058),n(659.25,60,130,340,0.036)]]].forEach(function(c){
  SFX.push({k:'fv_'+c[0], at:'the '+c[0]+' setup opening under SeaQ', max:600, ceil:0.1, gap:900, parts:c[1]});});
})();
var SFX_BY={}; SFX.forEach(function(x){SFX_BY[x.k]=x;});
/* the declared length of a row, the latest any part of it ends */
function sfxLen(x){
 return Math.max.apply(null,x.parts.map(function(p){return (p.at||0)+p.a+(p.h||0)+p.r;}));}
/* SEEDED NOISE, one buffer per context, so the tick is the same tick every
   time and the gate renders the same samples a person hears. */
function sfxNoise(ac){
 if(ac.__sfxN)return ac.__sfxN;
 var n=Math.round(ac.sampleRate*0.25), b=ac.createBuffer(1,n,ac.sampleRate), d=b.getChannelData(0), s=0x9e3779b9;
 for(var i=0;i<n;i++){ s=(Math.imul(s,1664525)+1013904223)>>>0; d[i]=s/2147483648-1; }
 ac.__sfxN=b; return b;}
/* RENDER ONE ROW onto any context, live or offline. This is the only code that
   builds a fitting, and the atmosphere's rows too, so what the gate measures
   offline is what plays. gain, when it is given, scales every part's peak,
   which is how the Field press comes up with the zoom without a second row.
   Returns the time the last part ends. */
function sfxRender(ac,out,x,t0,gain){
 var end=t0, k=(gain>0)?gain:1;
 x.parts.forEach(function(p){
  var t=t0+(p.at||0)/1000, ta=t+p.a/1000, th=ta+(p.h||0)/1000, te=th+p.r/1000, pk=p.pk*k;
  var g=ac.createGain(), f=ac.createBiquadFilter(), src=[], tail=f;
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(pk,ta);
  if(p.h)g.gain.setValueAtTime(pk,th);
  g.gain.setTargetAtTime(0,th,p.r/5000);
  g.gain.setValueAtTime(0,te);
  /* bp1 sweeps the band to a second centre over the part, which is how an air
     swell leans one way: up on opening and down on closing. A band's skirts
     reach a long way up on noise, so a part that carries both a band and a
     lowpass runs the lowpass behind the band. No fitting carries both, so the
     fittings render exactly as they did. */
  if(p.bp){ f.type='bandpass'; f.frequency.setValueAtTime(p.bp,t);
   if(p.bp1)f.frequency.exponentialRampToValueAtTime(p.bp1,te);
   f.Q.value=p.q||1;
   if(p.lp){ tail=ac.createBiquadFilter(); tail.type='lowpass'; tail.frequency.value=p.lp; tail.Q.value=0.7; f.connect(tail); }}
  else { f.type='lowpass'; f.frequency.value=p.lp||2400; f.Q.value=0.7; }
  if(p.w==='noise'){ var nb=ac.createBufferSource(); nb.buffer=sfxNoise(ac); nb.connect(g); src.push(nb); }
  else {
   var o=ac.createOscillator(); o.type='sine'; o.frequency.setValueAtTime(p.f,t);
   if(p.f1)o.frequency.exponentialRampToValueAtTime(p.f1,t+(p.gl||0)/1000);
   o.connect(g); src.push(o);
   if(p.p2){ var o2=ac.createOscillator(), g2=ac.createGain(); o2.type='sine';
    o2.frequency.setValueAtTime(p.f*p.p2,t);
    if(p.f1)o2.frequency.exponentialRampToValueAtTime(p.f1*p.p2,t+(p.gl||0)/1000);
    g2.gain.value=p.g2||0.1; o2.connect(g2); g2.connect(g); src.push(o2); }}
  g.connect(f); tail.connect(out);
  src.forEach(function(s){ s.start(t); s.stop(te+0.02); });
  if(te>end)end=te;});
 return end;}

/* A PRESS HAS HAPPENED. Set on the way down, pointer or key, ahead of the
   handler the press is for, so the handler's own sound is inside the press.
   Pointer covers mouse, pen and touch, and with keys that is every way a
   person can press anything.

   The browser keeps the same fact, navigator.userActivation, and this does not
   read it, on purpose. A test harness that runs script into the page is
   counted by the browser as a press, so a gate reading the browser's flag
   could never see the case it exists for: the first cut of tests/sound.js
   found sound on load, from a page nobody had touched, for exactly that
   reason. The product's own flag is set only by a real event. */
var SFX_ROW=null, SFX_PRESSED=false, SFX_DEAF=false, SFX_NAP=null, SFX_TOLD={}, SFX_LAST={}, SFX_RECENT=[], SFX_PLAYED=0, SFX_AT=0;
function sfxGestured(){ return SFX_PRESSED; }
/* INSIDE A RELEASE. Read off RUN rather than off the panel being open, because
   a panel left open at its setup is not a run. 'pick' is the one phase a run
   ends in when it is refused at its close on a worked example, and that
   refusal is the end of the run, so it is the release's to sound or not. */
function sfxRoomHeld(){
 try{
  if(typeof RUN==='undefined'||!RUN)return false;
  var p=RUN.phase;
  if(p==='welcome'||p==='opening'||p==='run'||p==='pick')return true;
  return p==='done'&&typeof COOLING!=='undefined'&&RUN.cool<COOLING.length;
 }catch(e){ return false; }}
/* WHETHER THE SWITCH IS ON, one reader for the gate, the setting and the menu.

   A DEVICE SETTING, 2 October, and never the profile's. The device key wins
   once it has been written. A device that was never asked reads the profile's
   own sfxoff, which is what a person who turned it off before this existed
   wrote, so nobody who chose silence is switched back on by an update. Nothing
   written anywhere is on, round OJ. SFX_SESSION is what the person asked for
   this visit and comes first, because a browser that would not keep the
   setting must still do what the switch says until the page is closed. */
var SFX_SESSION=null;
function sfxIsOn(){
 if(SFX_SESSION!==null)return SFX_SESSION;
 var d=(typeof devGet==='function')?devGet('sfxoff'):null;
 if(d!==null)return d!==true;
 var u=(typeof CURP!=='undefined'&&CURP)?(CURP.ui||{}):null;
 return !(u&&u.sfxoff===true);}
/* the one writer. Returns whether the browser kept it, and says so through
   status when it did not, in words that are true: the switch did what it was
   asked for on this visit and will not survive a reload. It never touches a
   profile, so it answers the same on a worked example as anywhere. */
function sfxSwitch(on){
 SFX_SESSION=!!on;
 var r=(typeof devSet==='function')?devSet('sfxoff',!on):{ok:false,err:'NoStore'};
 if(r.ok)SFX_SESSION=null;
 if(typeof status==='function'){
  if(r.ok)status(on?'Sound effects on.':'Sound effects off.');
  else status('Sound effects are '+(on?'on':'off')+' for this visit only. This browser would not keep the setting.','fail');}
 return r.ok;}
/* WHY IT IS SILENT, or '' when it may sound. One reader for every switch, so
   the gate and the setting say the same thing. */
function sfxWhy(room){
 /* ON UNLESS THE PERSON TURNED IT OFF, round OJ. His words: "yes, sound on by
    default. With the sound on off in the profile." The off is read by sfxIsOn,
    which no longer reads only the profile: see above. */
 var u=(typeof CURP!=='undefined'&&CURP)?(CURP.ui||{}):null;
 if(!u||!sfxIsOn())return 'off';
 if(u.quiet)return 'quiet';
 if(!room&&sfxRoomHeld())return 'release';
 if(!sfxGestured())return 'no press yet';
 if(SFX_DEAF||!bedCan())return 'no audio';
 return '';}
/* ONE CONTEXT FOR BOTH FAMILIES. The release's bed opens BED_AC and so does
   this, whichever is first, because a browser caps how many a page may hold.
   It never speaks through status: a refusal sounds from inside status, and a
   context that will not open is told once and then left alone. */
/* ============================================================
   DUCKING UNDER SOURCE AI'S VOICE, 4 December. The Dashboard Creative TDD:
   "Duck below Source speech; preserve mute/volume, accessibility and audio
   lifecycle", and the Capture board's own line, "background tone and sound
   effects quiet by about a third while Source AI is speaking, then recover".

   Every tone, effect, the release's bed and the Field's ambience went
   straight to ac.destination, so nothing sat between them and the speakers
   that could lower them all at once. sndOut is that one stage: a gain in
   front of the output, one per context, and every live sound connects to it
   instead. It never mutes and never touches a person's own volume settings,
   which stay on each sound's own gain (bedVolume, relAudioVolume): it
   multiplies them by two thirds while a voice plays, and by one otherwise.

   WHILE A VOICE PLAYS, read off the voice's own media element and nothing
   else: sndDuckEl hears its playing, pause, ended, error and emptied events,
   so a line that is stopped, fails, or runs out recovers the bed the same
   way. Both voices hand their element here, the studio line (speakStudio,
   below) and the Journal's spoken reply (ui/storyui.js). Held as a set of
   elements and re-read on every event, so two voices overlapping recover
   only when both are quiet, and an element that went quiet without an
   event is dropped the next time anything is asked. Down in about a tenth
   of a second, back up over about a second, so the voice's first word is
   clear and the return is not a jump.
   ============================================================ */
var SND_DUCK={ac:null, node:null, els:[]}, SND_DUCK_TO=2/3, SND_DUCK_IN=0.04, SND_DUCK_OUT=0.3;
function sndOut(ac){
 if(!ac)return null;
 if(SND_DUCK.ac!==ac||!SND_DUCK.node){
  try{ var g=ac.createGain(); g.gain.value=sndDucked()?SND_DUCK_TO:1; g.connect(ac.destination);
   SND_DUCK.ac=ac; SND_DUCK.node=g; }
  catch(e){ return ac.destination; }}
 return SND_DUCK.node;}
function sndDucked(){
 SND_DUCK.els=SND_DUCK.els.filter(function(el){return el&&!el.paused&&!el.ended;});
 return SND_DUCK.els.length>0;}
/* LISTEN STEPS DOWN FOR EVERY VOICE, 25 December. The selection harmonic has a
   deeper duck of its own (insHarmDuck, ui/insharm.js) and only one button
   called it, so a chord sustained under CQ in the Journal, the release and
   the Summary at two thirds. It is asked here, where every voice already
   reports: down while a voice sounds, or while that button is speaking or
   listening, and moved only when the answer changes. */
function sndHarmSync(){
 if(typeof insHarmDuck!=='function'||typeof INSH==='undefined')return false;
 var on=sndDucked()||(typeof STK_SAY!=='undefined'&&STK_SAY.phase!=='idle');
 if(on!==!!INSH.ducked)insHarmDuck(on);
 return on;}
function sndDuckSync(){
 var on=sndDucked(), g=SND_DUCK.node, ac=SND_DUCK.ac;
 sndHarmSync();
 if(!g||!ac)return on;
 try{ g.gain.cancelScheduledValues(ac.currentTime);
  g.gain.setTargetAtTime(on?SND_DUCK_TO:1,ac.currentTime,on?SND_DUCK_IN:SND_DUCK_OUT); }catch(e){}
 return on;}
/* WHERE A VOICE CLIP'S FIRST SOUND IS, AND WHETHER IT HAS ONE, for the
   acknowledgement (ui/srcnod.js). Decoded offline, so no gesture and no
   output device is needed. sound is false for a clip whose loudest sample
   is under -40 dB, which is what the voice service returned for "Mm-hm.";
   lead is the second its first sound starts, less 20 ms. */
function sndClipLead(buf){
 var C=typeof window!=='undefined'&&(window.OfflineAudioContext||window.webkitOfflineAudioContext);
 if(!C)return Promise.resolve(null);
 try{var ac=new C(1,1,24000);
  return new Promise(function(ok){
   var done=function(b){
    if(!b){ok(null);return;}
    var d=b.getChannelData(0), first=-1, peak=0;
    for(var i=0;i<d.length;i++){var x=Math.abs(d[i]); if(x>peak)peak=x; if(first<0&&x>0.01)first=i;}
    ok({sound:peak>=0.01, lead:first<0?0:Math.max(0,first/b.sampleRate-0.02), peak:peak});};
   var p=ac.decodeAudioData(buf,done,function(){ok(null);});
   if(p&&p.catch)p.catch(function(){ok(null);});});}
 catch(e){return Promise.resolve(null);}}
function sndDuckEl(el){
 if(!el||typeof el.addEventListener!=='function')return false;
 var on=function(){ if(SND_DUCK.els.indexOf(el)<0)SND_DUCK.els.push(el); sndDuckSync(); };
 var off=function(){ sndDuckSync(); };
 el.addEventListener('playing',on);
 ['pause','ended','error','emptied'].forEach(function(k){el.addEventListener(k,off);});
 return true;}
/* THE PAGE'S AUDIO KIND, AND THE MICROPHONE, 25 December. Set to playback, an
   iPhone sounds with the ring switch on silent and with the screen off, which
   is why it is set. WebKit also refuses a microphone while it stands: its
   MediaDevices.cpp answers getUserMedia with "AudioSession category is not
   compatible with audio capture", and the W3C text ends the track. So the
   first sound of a visit could leave CQ deaf. The kind is now asked and not
   typed: play-and-record from the moment a microphone is asked for, playback
   again a moment after the last one closes. The recogniser is not named in
   either source, so on that road this is unconfirmed until an iPhone is
   tried. Nothing here runs in a browser with no audioSession. */
var SND_MIC={recs:[], tracks:[], ask:0, t:0};
function sndMicOn(){
 SND_MIC.tracks=SND_MIC.tracks.filter(function(t){return t&&t.readyState==='live';});
 return SND_MIC.ask>0||SND_MIC.recs.length>0||SND_MIC.tracks.length>0;}
function sndSession(){
 var s=typeof navigator!=='undefined'?navigator.audioSession:null, k=sndMicOn()?'play-and-record':'playback';
 if(!s)return '';
 try{ if(s.type!==k)s.type=k; }catch(e){}
 return k;}
/* a stream stopped by its own page says nothing, so an open one is looked at
   once a second; and the return waits a breath, because Talk closes and opens
   its recogniser between lines and each change of kind is audible */
function sndMicLater(){
 clearTimeout(SND_MIC.t);
 SND_MIC.t=setTimeout(function(){
  if(SND_MIC.tracks.length&&sndMicOn()){sndMicLater(); return;}
  sndSession();},1000);}
function sndMicWatch(){
 if(typeof navigator==='undefined'||!navigator.audioSession)return false;
 var C=window.SpeechRecognition||window.webkitSpeechRecognition, P=C&&C.prototype, start=P&&P.start;
 if(typeof start==='function'&&!P.__sndMic){
  P.__sndMic=true;
  P.start=function(){
   var me=this, had=SND_MIC.recs.indexOf(me)>=0;
   if(!me.__sndEnd&&typeof me.addEventListener==='function'){
    me.__sndEnd=true;
    me.addEventListener('end',function(){SND_MIC.recs=SND_MIC.recs.filter(function(r){return r!==me;}); sndMicLater();});}
   if(!had&&me.__sndEnd)SND_MIC.recs.push(me);
   sndSession();
   try{ return start.apply(me,arguments); }
   catch(e){ if(!had)SND_MIC.recs=SND_MIC.recs.filter(function(r){return r!==me;}); sndMicLater(); throw e; }};}
 var M=navigator.mediaDevices, open=M&&M.getUserMedia;
 if(typeof open==='function'&&!M.__sndMic){
  M.__sndMic=true;
  M.getUserMedia=function(c){
   if(!c||!c.audio)return open.apply(M,arguments);
   SND_MIC.ask++; sndSession();
   var p; try{ p=Promise.resolve(open.apply(M,arguments)); }catch(e){ p=Promise.reject(e); }
   return p.then(function(s){ SND_MIC.ask--; SND_MIC.tracks=SND_MIC.tracks.concat(s.getAudioTracks()); sndMicLater(); return s; },
    function(e){ SND_MIC.ask--; sndMicLater(); throw e; });};}
 return true;}
try{ sndMicWatch(); }catch(e){}
function sfxCtx(){
 if(SFX_DEAF)return null;
 if(!BED_AC){
  /* iOS SAFARI MUTES WEB AUDIO WHEN THE RING SWITCH IS ON SILENT, because it
     files the page's audio under ambient sound. The audio session type says
     it is playback, which is what a person who turned a switch on means. Not
     reproducible in headless Chromium, which has no such switch, so this line
     is the documented fix and not a measured one. Absent everywhere else. */
  sndSession();
  try{ BED_AC=new (window.AudioContext||window.webkitAudioContext)(); }
  catch(e){ SFX_DEAF=true;
   if(typeof status==='function')status('No sound effects. This browser would not open an audio channel.','fail');
   return null; }}
 if(BED_AC.state!=='running'){
  try{ var r=BED_AC.resume(); if(r&&r.catch)r.catch(function(){}); }catch(e){}}
 return BED_AC;}
/* THE MARKS ALREADY HEARD, per profile, as a set that only grows. It is
   refilled from the record at every press, so a mark earned with no sound of
   its own (the intake finished, a release run) is taken in quietly rather
   than sounded later on a press that did not earn it. A mark that was
   earned once is not new again.

   AND A MILESTONE IS ONE OF THEM, 25 December. A challenge's 21st, 42nd and
   63rd kept day wrote its receipt on the save and the press sounded like any
   other day, because this read the ladder's marks and a milestone is not one.
   It reads the milestone's receipt and nothing live, so a save that was refused
   sounds nothing and a day taken off and marked again does not sound it twice.
   An undated receipt was reached some other day and is not news. */
/* A FIND IS NOT A WIN, 26 December. A saboteur found in a story wrote its
   found receipt and the next press played the award sound, so learning what
   runs you was cheered like beating it. Found is told on the card; only a
   level and a pattern released whole sound */
var SFX_HEARD={id:null, keys:{}};
function sfxMarksNow(){
 try{ if(typeof ladderRead!=='function'||!CURP)return [];
  return ladderRead(CURP,Date.now()).earned.map(function(m){return m.k;})
   .concat(((CURP.achieve&&CURP.achieve.marks)||[]).filter(function(x){return x&&x.at!==null&&/^(lv|whole):/.test(x.k);}).map(function(x){return x.k;}));
 }catch(e){ return []; }}
function sfxMarksTake(){
 if(typeof CURP==='undefined'||!CURP)return;
 if(SFX_HEARD.id!==CURP.id)SFX_HEARD={id:CURP.id, keys:{}};
 sfxMarksNow().forEach(function(k){SFX_HEARD.keys[k]=SFX_HEARD.keys[k]||1;});}
/* true when this press earned a mark not heard before, and takes it in */
function sfxMarkNew(){
 if(typeof CURP==='undefined'||!CURP||SFX_HEARD.id!==CURP.id){ sfxMarksTake(); return false; }
 var fresh=sfxMarksNow().filter(function(k){return !SFX_HEARD.keys[k];});
 fresh.forEach(function(k){SFX_HEARD.keys[k]=1;});
 SFX_FRESH=fresh;
 /* a badge that will have a panel is heard there, once, and not here too */
 return fresh.filter(function(k){return !(typeof ulTakes==='function'&&ulTakes(k));}).length>0;}
/* the awards the last press took in, marked heard (2) once the mark sounds */
var SFX_FRESH=[];
/* an award earned and not taken in yet, asked without taking it */
function sfxMarkWaits(){
 return typeof CURP!=='undefined'&&!!CURP&&SFX_HEARD.id===CURP.id&&sfxMarksNow().some(function(k){return !SFX_HEARD.keys[k];});}
/* NO AWARD IS SOUNDED OVER THE FIRST RUN, 25 December. The card that says an
   achievement was earned waits for the first card and the tutorial (fsBusy,
   ui/firstturn.js) and the sound did not, so a new person could hear a thing
   being won with nothing on the screen to say what. While either is up the
   press sounds as the plain press it is, and the award is owed: it sounds as
   its card is drawn (fsOpen). Owed to one person, so a switch of profile
   never plays it for another. */
var SFX_OWED=null;
function sfxFirstRun(){
 return (typeof OB!=='undefined'&&!!OB.open)||(typeof tutOpenNow==='function'&&tutOpenNow());}
function sfxOwed(){
 var to=SFX_OWED; SFX_OWED=null;
 return !!to&&!!CURP&&CURP.id===to&&!sfxFirstRun()?sfx('mark'):false;}
/* AN AWARD CARD IS HEARD ONCE, 25 December. An award earned by a press with no
   sound of its own came up in silence. The card asks a moment after it opens,
   so the press that earned it speaks first: when that was the award's own
   sound there is nothing left to play. keys are the achievements on the card. */
function sfxCard(keys){
 if(SFX_OWED)return sfxOwed();
 var who=typeof CURP!=='undefined'&&CURP?CURP.id:null;
 setTimeout(function(){
  if(!CURP||CURP.id!==who||sfxFirstRun())return;
  if(SFX_HEARD.id!==who)sfxMarksTake();
  var left=(keys||[]).filter(function(k){return SFX_HEARD.keys[k]!==2;});
  if(left.length&&sfx('mark'))left.forEach(function(k){SFX_HEARD.keys[k]=2;});},120);
 return true;}
/* A RELEASE ENDS ON ONE SOUND, 25 December. The closing tone and done were
   struck together, two notes on one pitch, and a run ended early sounded its
   halt and then done over it. A finished run is coming home (27 December, in
   place of the closing tone and of done, never with them); an early end is its
   halt or nothing. An award the run earned is still heard, after home has
   rung, or at once on an early end. */
function sfxRunEnd(early){
 if(early)return sfxMarkWaits()?sfx('done',true):false;
 var k=sfx('home',true);
 if(sfxMarkWaits()){if(!k)return sfx('done',true); var who=CURP.id; setTimeout(function(){if(CURP&&CURP.id===who)sfx('done',true);},SFX_BY.home.max);}
 return k;}
/* THE PRESS LISTENER. Capture phase, so it runs before the press's own
   handler. It records that a press happened, and only when the switch is on
   does it do anything more: wakes the context inside the press, which is the
   one place every browser allows it, and reads the marks. Enter and Space are
   presses; letters typed into a story are not, so typing costs nothing. */
function sfxOnPress(e){
 /* A PRESS IS A PRESS A PERSON MADE. Script can dispatch a click, and the
    click listener added for Safari below saw those as presses: tests/design.js
    drives Run release with a bare click() on a release with its own sound off
    and found the audio context running, which its rule, "a run with the sound
    off never opens a channel at all", forbids. A synthetic event is not a
    gesture to any browser either, so it is not one here. */
 if(e&&e.isTrusted===false)return;
 SFX_PRESSED=true;
 if(e&&e.type==='keydown'){
  var t=e.target&&e.target.tagName;
  if(!(e.key==='Enter'||(e.key===' '&&t!=='INPUT'&&t!=='TEXTAREA')))return;}
 var w=sfxWhy();
 /* a person who has just switched sound off, or entered a release, is not
    left with the room under a zoom still sounding under them */
 if(w&&typeof ATM_AMB!=='undefined'&&ATM_AMB)atmAmbKill();
 if(w==='off'||w==='quiet'||w==='no audio')return;
 /* opened here, inside the press, so the timer's end, which has no press in
    front of it, finds the audio already open on a browser that only allows
    it inside one */
 if((w===''||w==='release')&&sfxCtx())sfxNapLater(20000);
 if(typeof atmWatch==='function')atmWatch();
 /* the selection harmonic waits on the same press, and is opened inside it */
 if(typeof insHarmSync==='function')insHarmSync();
 sfxMarksTake();}
/* SAFARI WAKES A CONTEXT ON A CLICK OR A TOUCH END AND NOT ON A POINTER DOWN.
   WebKit counts the end of a press as the gesture that may start audio, so a
   context resumed only at pointerdown stayed suspended after the nap on an
   iPhone and every fitting after it scheduled onto a clock that did not run.
   Chromium and Firefox take pointerdown, which is why the gate cannot see the
   difference. The same listener runs on all four, and it is idempotent: a
   running context is left alone. */
try{ ['pointerdown','keydown','click','touchend'].forEach(function(t){addEventListener(t,sfxOnPress,true);}); }catch(e){}
/* ---------------- THE YES FAMILY, 25 December ----------------
   kept, done, mark and bank: one voice for a real, finished, saved act. A
   hook calls sfxYes(act, item) after its save lands, never on the press.
   The owner: "take a card from gambling". The game director's acts, voicings
   and caps, and one thing of his: now and then a richer hit, unasked for.
   THIS TABLE IS THE SCHEDULE AND IS THE THING TO SWAP. richOneIn 0 takes
   the random hit out. The day's counts sit on the device, never the record. */
var SFX_YES={richOneIn:5, voicings:{a:1, b:1.0595, c:0.9439},
 acts:{bank:{row:'bank', cap:3}, story:{row:'kept', cap:3},
  ritual:{row:'done'}, challenge:{row:'done', rich:true}}};
var SFX_GOOD={kept:1,done:1,mark:1,bank:1,secret:1,ungold:1,ungreen:1};
var SFX_HEAVY_UNTIL=0, SFX_HEAVY_MS=15000;
/* a loss or the safety line was just kept: nothing chimes for a while, the
   award card's own cue included */
function sfxHeavy(){ SFX_HEAVY_UNTIL=Date.now()+SFX_HEAVY_MS; }
/* why a yes sound is held, or '' */
function sfxYesHeld(){
 if(Date.now()<SFX_HEAVY_UNTIL)return 'heavy';
 try{
  if(typeof stSafe==='function'&&stSafe())return 'heavy';
  if((typeof ST_LISTEN!=='undefined'&&ST_LISTEN)||(typeof ST_WANT_LISTEN!=='undefined'&&ST_WANT_LISTEN))return 'listening';
  if(sndDucked()||(typeof STK_SAY!=='undefined'&&STK_SAY.phase!=='idle'))return 'speaking';
  if(typeof SRC_VOICE!=='undefined'&&SRC_VOICE&&((SRC_VOICE.el&&!SRC_VOICE.el.paused)||SRC_VOICE.pendingAbort))return 'speaking';
 }catch(e){}
 return '';}
/* which hit, pure: the state in, the state out, or null for silence. A day's
   count picks the voicing; nothing is louder or longer as counts climb. */
function sfxPick(st,act,item,day,rand){
 var a=SFX_YES.acts[act]; if(!a)return null;
 var same=st&&st.day===day, n=Object.assign({},same?st.n:{}), items=Object.assign({},same?st.items:{});
 var first=Object.assign({},st&&st.first), key=item?act+':'+item:'', had=n[act]||0;
 if((key&&items[key])||(a.cap&&had>=a.cap))return null;
 var k=SFX_YES.richOneIn, rich=!!a.rich||!first[act];
 /* 1 in k over all, with none straight after a richer one */
 if(!rich&&k>1&&!(st&&st.last))rich=rand()<1/(k-1);
 n[act]=had+1; if(key)items[key]=1; first[act]=1;
 return {v:['a','b','c'][had%3], rich:rich, state:{day:day, n:n, items:items, first:first, last:rich}};}
/* a row in one voicing. The richer hit adds a fifth over the last body and
   gives the whole row the room for it, so it is fuller and not louder. */
function sfxVary(x,o){
 var m=SFX_YES.voicings[o.v]||1, g=o.rich?0.74:1;
 var parts=x.parts.map(function(p){var q=Object.assign({},p); q.pk=p.pk*g;
  if(p.w==='sine'){q.f=p.f*m; if(p.f1)q.f1=p.f1*m;}
  return q;});
 if(o.rich){var b=parts.filter(function(p){return p.w==='sine';}).pop();
  if(b){var f=Object.assign({},b); f.f*=1.5; if(f.f1)f.f1*=1.5; delete f.p2; f.pk=b.pk*0.35; parts.push(f);}}
 return Object.assign({},x,{parts:parts});}
/* THE BANK SOUND FOR A LINE BANKED BY VOICE, 25 December (relLvHeard,
   ui/release.js). Not through sfxYes: its cap is three a day and its hold
   covers every moment a voice is speaking, which is the whole of a run, so
   the word was heard and answered with nothing. The person's sound switch
   and quiet still rule, and sndOut ducks it under the narrator. */
function earBank(){
 if(sfxWhy(true))return false;
 var ac=sfxCtx(); if(!ac)return false;
 try{ var x=SFX_BY.bank, end=sfxRender(ac,sndOut(ac),x,ac.currentTime+0.005,sfxLiftOf(x));
  SFX_PLAYED++; SFX_ROW={k:x.k}; sfxNapLater(Math.max(0,(end-ac.currentTime))*1000+20000); return true;
 }catch(e){ return false; }}
var SFX_YES_STATE=null;
function sfxYes(act,item,room){
 /* said whether or not the sound may play: the switch and the day's caps are the chime's */
 if(typeof affYes==='function')affYes(act,item);
 var a=SFX_YES.acts[act]; if(!a||sfxWhy(room)||sfxYesHeld())return false;
 var st=SFX_YES_STATE||(typeof devGet==='function'&&devGet('yes'))||{};
 var r=sfxPick(st,act,item||null,new Date().toDateString(),Math.random);
 /* a spent cap never eats an award: a milestone sounds once ever */
 if(!r)return sfxMarkWaits()?sfx(a.row,room):false;
 var k=sfx(a.row,room,null,r);
 if(k){ SFX_YES_STATE=null; if(!(typeof devSet==='function'&&devSet('yes',r.state).ok))SFX_YES_STATE=r.state; }
 return k;}
/* ONE CUE A TURN, however many things went in, and only after the save landed. told is the words saved. Nothing
   at all on safety, or on a loss or a hurt, here or just before (affHard, ui/affirm.js). The tone obeys the sound
   switch through sfx; the glow obeys rbStill. It does not wait out listening or speaking, because SeaQ's talk is
   where it happens, and sndOut ducks it under the voice. No words. */
var CQ_PICK_TURN=null, CQ_PICK_AT=0, CQ_PICK_GLOW_MS=1500;
function cqPickCue(told){
 var u=SRC_CHAT.filter(function(r){return r.w==='me';}).pop()||null;
 if(u&&u===CQ_PICK_TURN||Date.now()-CQ_PICK_AT<SFX_BY.pick.gap)return false;
 if(affHard()||(told||[]).some(function(t){return !!t&&(srcSafe(t)||cqgSore(t));})
  ||SRC_CHAT.some(function(r){return r.w==='me'&&(srcSafe(r.t)||cqgLoss(r.t));}))return false;
 CQ_PICK_TURN=u; CQ_PICK_AT=Date.now();
 cqPickGlow();
 sfx('pick');
 return true;}
/* a soft ring of light over SeaQ's circle, gone in a second and a half. It hangs on the body, so the redraw
   that follows a save does not take it away. */
function cqPickGlow(){
 if(rbStill())return false;
 var f=document.getElementById('srcface'), r=f&&!f.hidden&&f.getClientRects().length?f.getBoundingClientRect():null;
 if(!r||!r.height)return false;
 var g=document.createElement('i'), d=Math.round(Math.min(r.width,r.height)*0.8);
 g.className='cqp-glow'; g.setAttribute('aria-hidden','true');
 g.style.left=Math.round(r.left+(r.width-d)/2)+'px'; g.style.top=Math.round(r.top+(r.height-d)/2)+'px';
 g.style.width=g.style.height=d+'px';
 document.body.appendChild(g); setTimeout(function(){g.remove();},CQ_PICK_GLOW_MS);
 return true;}
/* PLAY ONE. The only entry point a hook uses. Returns the name of the sound
   it played, which is mark when the press earned one, or false.
   An unknown name is said once in the console and never throws, so a typo at
   a hook point is found by whoever reads the console and costs a person
   nothing. */
function sfx(name,room,reading,hit){
 /* add to bank is always on the schedule, however it is asked */
 if(name==='bank'&&!hit)return sfxYes('bank',null,room);
 var x=SFX_BY[name];
 if(!x){
  if(!SFX_TOLD[name]){ SFX_TOLD[name]=1; try{ console.warn('sfx: there is no sound named '+name); }catch(e){} }
  return false;}
 if(sfxWhy(room)||(SFX_GOOD[name]&&sfxYesHeld()))return false;
 var won=null;
 if(x.earn&&sfxMarkNew()){if(sfxFirstRun())SFX_OWED=CURP.id; else {x=SFX_BY.mark; won=SFX_FRESH;}}
 if(hit&&x.k!=='mark')x=sfxVary(x,hit);
 var neutral=x;
 /* a harmonic press is a bloom, not a fitting: see sfxBloomRow. null for a
    reading it cannot sound, which then falls to the fitting and its own
    refusals exactly as before */
 var bloom=x.harm?x:(name==='field'&&reading&&!sfxPulseOn())?sfxBloomRow(reading):null;
 if(!bloom&&reading&&(name==='spark'||name==='field'))x=sonifyFitting(x,reading);
 var now=Date.now();
 if(now-(SFX_LAST[x.k]||-1e9)<x.gap)return false;
 SFX_RECENT=SFX_RECENT.filter(function(t){return now-t<1000;});
 if(SFX_RECENT.length>=SFX_BURST)return false;
 var ac=sfxCtx(); if(!ac)return false;
 try{
  var visualStart=performance.now()+5;
  var t0=ac.currentTime+0.005, lift=sfxLiftOf(x);
  /* while Listen is sounding, the pick moves Listen's own chord to these same
     notes (insHarmFollow), so the press does not lay a second copy of them on
     top: two copies of one pitch add or cancel by luck, which is a waver */
  var held=!!bloom&&typeof insHarmLive==='function'&&insHarmLive();
  var end=held?t0:bloom?sfxBloom(ac,sndOut(ac),bloom,t0,lift):sfxRender(ac,sndOut(ac),x,t0,lift);
  if((bloom||x!==neutral)&&reading&&ac.state==='running')sonifyPublish(reading,visualStart,bloom?BLOOM_VISUAL_MS:sfxLen(x));
  SFX_LAST[x.k]=now; SFX_RECENT.push(now); SFX_PLAYED++; SFX_AT=now;
  if(won)won.forEach(function(k){SFX_HEARD.keys[k]=2;});
  /* what sounded, for the gate, the way ATM_ROW keeps the atmosphere's: the
     row and the sine notes it carried, so a press can be checked for its
     pitch and not only for having made a sound */
  SFX_ROW=bloom?{k:x.k, bloom:true, hz:bloom.hz, pk:bloom.pk}
   :{k:x.k, hz:(x.parts||[]).filter(function(p){return p.w==='sine';}).map(function(p){return p.f;}),
   pk:(x.parts||[]).filter(function(p){return p.w==='sine';}).map(function(p){return p.pk;})};
  /* ONE SOUND PER PRESS. A fitting that sounds inside a press takes the
     atmosphere's click for that press with it, the way a mark takes the
     keep's place: the event is heard, and not its surroundings as well. */
  if(typeof ATM_PEND!=='undefined'&&ATM_PEND)ATM_PEND.drop=true;
  /* the body half of the same fitting, at the same instants, and only where
     the person has the vibration switch on as well */
  if(x.buzz&&CURP.ui.buzz)buzz(x.buzz);
  sfxNapLater(Math.max(0,(end-ac.currentTime))*1000+20000);
  return x.k;
 }catch(e){ return false; }}
/* THE HARMONIC SIGNATURE IS PLAYING (ui/avharm.js, AVF-17), so the context
   is not idle. A mark pressed during Play schedules a nap like any other,
   and the nap checked only the bed and the Insight hum, so it would have
   put the context to sleep under a sound a person asked for and cut it off
   mid tone. Read through typeof because that file loads after this one. */
function sndHarmLive(){ return typeof avhLive==='function'&&avhLive(); }
/* PUT THE CONTEXT TO SLEEP once it has been idle a while, as the bed does,
   because a running context with nothing in it holds a phone's audio awake.
   The next press wakes it. Not while the bed is sounding, and not while a
   ritual timer is counting, because its end is the one fitting with no press
   in front of it and some browsers will not wake a context without one. */
function sfxNapLater(ms){
 clearTimeout(SFX_NAP);
 SFX_NAP=setTimeout(function(){
  if(BED||insHarmLive()||sndHarmLive()||(typeof relMusicLive==='function'&&relMusicLive())||!BED_AC||BED_AC.state!=='running')return;
  if(typeof RIT!=='undefined'&&RIT&&RIT.run)return sfxNapLater(ms);
  try{ var r=BED_AC.suspend(); if(r&&r.catch)r.catch(function(){}); }catch(e){}},ms);}
/* HOW FAR IN THE FIELD IS, 0 at 1x and 1 at its deepest zoom, on the zoom's
   own logarithm, so every notch of the wheel is the same step. One reader for
   the Field press and for the room under a zoom. */
function sfxZoomL(s,max){ return (s>1.0005&&max>1)?Math.min(1,Math.log(s)/Math.log(max)):0; }
/* only on the Field: the Body's press plays the field fitting too, and its own
   zoom is not the Field's, so a Field left zoomed in must not lift it there */
function sfxFieldL(){
 try{ if(typeof fieldZoom!=='function')return 0;
  if(typeof S!=='undefined'&&typeof TAB!=='undefined'&&S.tab!==TAB.FIELD)return 0; var f=fieldZoom(); return sfxZoomL(f.s,f.max); }catch(e){ return 0; }}
/* the gain a row plays at: 1, or for a row with a lift, up by lift decibels
   at full zoom. The last one used is kept for the gate. */
var SFX_LIFT=null;
function sfxLiftOf(x){
 if(!x.lift){ SFX_LIFT=null; return 1; }
 var db=x.lift*sfxFieldL(); SFX_LIFT={k:x.k,db:db};
 return Math.pow(10,db/20);}

/* ============================================================
   THE ATMOSPHERE. The third family, round OU and round OV, 1 October,
   ported by hand from the sound map built that week on the other line
   (74b1e8f) onto this one. His words: "I want everything to have a very
   subtle atmospheric sound. Overlays, clicks, if I click on the field,
   if I zoom in, this field sounds a little bit louder. You know, very
   subtle sci-fi. Sounds nothing overwhelming." And: "Yeah, hover should
   make sound."

   WHAT IT IS. A quiet sound under nearly every press, a tone when an
   overlay goes on or off, a breath of air when a sheet or a column
   opens or shuts, a tick when a mouse arrives on a control, and a low
   room under the Field that comes up as the picture comes closer and is
   gone a second and a half after the zoom stops. The Field press is the
   fitting above, field, and it comes up with the zoom by its own lift.

   WHAT STAYS, every line of it read in sfxWhy and held by the same gate:

     silence until a person presses something. Nothing here sounds on
       load, and no hover ticks before the first press.
     one switch. Sound effects, in the profile menu and in Settings,
       Display, is on until the person turns it off, and this layer is
       under that switch and has none of its own.
     Quiet wins. A running release keeps its own room and is silent for
       every sound here, which covers the first release too: it is read
       by the app's voice and not scored. A browser with no Web Audio
       gets none. One AudioContext, shared with the bed and the fittings.
     a press is a press a person made. A click a script dispatched, the
       product's own or a test's, is not one and sounds nothing, the rule
       sfxOnPress already keeps.
     nothing is carried by sound alone. Every sound here echoes something
       the screen already shows: the circle that filled, the sheet that
       opened, the control under the pointer, the picture that came
       closer. A person who turns it off loses nothing.

   ONE INSTRUMENT. The seven seat tones, FLOWSEAT in the engine, read
   through seatHz, are the whole scale, 396 to 963 hertz, and the hover
   tick is one octave over the 852. Every pitch here is one of those, so
   a click, an overlay and the room all sound like one thing being
   played. Retune FLOWSEAT and this retunes. Every voice is a sine and at
   most one partial through a lowpass, or noise through a filter. Nothing
   is a square, a saw or a chime.

   FOUR RULES OF MEANING, the release family's and the fittings' own. Up
   is arriving and down is leaving: an overlay going on rises and going
   off falls, the air leans up on opening and down on shutting. Weight is
   length and depth: the light click is the shortest and highest, the
   heavy one the longest and lowest. Pitch is place: a layer's circle
   rings the seat its layer belongs to, and one concept keeps one pitch
   on every surface. And level is nearness: the room comes up with the
   zoom.

   THE LEVEL. ATM_DB is one table, in dBFS, the peak each sound is tuned
   to, and ATM_MASTER multiplies every row and the room together, so one
   number moves everything: 0.5 is 6 decibels down and 2 is 6 up. The
   table was tuned on the other line under fittings half as loud as these,
   and the fittings were doubled on 2 October because a person at a
   working volume heard nothing, so every row here came up the same 6
   decibels and the shapes did not move. The surroundings are never
   louder than the events: every row sits under ATM_CEIL_DB, and the gate
   holds the loudest of them under the quietest fitting it measures.

   THE MAP. ATM_MAP is the one place that says which kind of control gets
   which sound, and it is read by the listeners, not described by them.
   Nothing hooks a control by hand. Three listeners at the window, in the
   capture phase, for a click, a pointer arriving and a pointer moving,
   read the roles and data attributes a control already carries. Two
   hooks cover what has no control to read: the zoom, and a sheet.

   ONE SOUND PER PRESS. A press that earns a fitting or an air swell gets
   that sound and not also a click: the click waits one turn of the event
   loop, and anything that sounds inside the press takes it. A press on
   the switch that turns sound off is silent, because the click is judged
   after the handler has run.

   THE LIMITERS. Every sound has its own gap, and the layer as a whole
   plays at most ATM_BURST in any second with ATM_SPACE between any two,
   so a held key or a fast hand is a run of separate clicks and never a
   smear. Hover has a limiter of its own and never counts against a
   click: at most ATM_HOVER_PER_S ticks in a second, one per control per
   ATM_HOVER_EACH, and none within ATM_HOVER_QUIET of any other sound. A
   pointer that has not moved makes none: the layout moving a control
   under a resting pointer is not the person arriving at it. Mouse and
   pen only. A finger makes none, because a finger has no hover.

   LEFT OUT, decided and not defaulted, and each is a question he can
   reopen: typing, which would sound every key; a slider, which would
   sound the whole length of a drag; a tip appearing, which is a hover
   already; and a vibration under any of it, which on a phone would buzz
   every tap. The fittings keep the vibration they already had.
   ============================================================ */
var ATM_MASTER=1;
/* dBFS, per sound, the peak each row is tuned to at ATM_MASTER 1 */
var ATM_DB={'click-light':-31,'click':-28,'click-heavy':-25,
 'overlay-on':-26,'overlay-off':-28,'air-open':-28,'air-close':-31,
 'hover':-38,'ambience':-27};
/* no row and no room may peak over this, at any pitch, at ATM_MASTER 1 */
var ATM_CEIL_DB=-24;
var ATM_BURST=6, ATM_SPACE=40, ATM_HOVER_PER_S=4, ATM_HOVER_EACH=1500, ATM_HOVER_QUIET=250, ATM_HOVER_GAP=140;
/* THE ROOM UNDER A ZOOM. Silent at 1x. It follows the zoom's level with a
   time constant of ATM_AMB_TC, and brightens with it from ATM_AMB_LP0 to
   ATM_AMB_LP1. A person who stops zooming holds it ATM_AMB_HOLD, lets it fall
   with a time constant of ATM_AMB_FALL, and it is exactly zero ATM_AMB_END
   after the last zoom input. It is never a bed under a person reading. */
var ATM_AMB_TC=0.15, ATM_AMB_HOLD=0.4, ATM_AMB_FALL=0.2, ATM_AMB_END=1.5, ATM_AMB_LP0=520, ATM_AMB_LP1=2400;
/* which seat's number a thing with no seat sounds at: the heart, the middle of
   the seven, so it is neither high nor low */
var ATM_NOSEAT='Heart';
/* THE ROWS. The grammar is the fittings' own: parts, with a, h and r in
   milliseconds, lp or bp in hertz. fr is a ratio of the row's pitch, so the
   pitch is one number the caller or the table names, a seat. fr1 is where a
   glide ends. pk is the part's weight against the row's level, 1 for the loud
   one. max is the longest the row may run and gap the least time between two
   of the same, ms. seat is the seat the pitch is read from, or null when the
   caller names it. oct is an octave multiplier. Sine parts carry at most one
   partial, p2 at g2 of the body, through a lowpass. A noise part is filtered
   and is the only thing here that is not a pitch. */
var ATM=[
 /* CLICK, light, normal and heavy. A press as a tone and never a strike: the
    attack is 9 to 12 ms, at the 10 ms line where an envelope stops reading as
    a click, a hair of fall in the pitch as the press settles, and a short
    decay. Light is the brow and the shortest, for a chip or a small switch;
    normal is the heart, for a button; heavy is the sacral and the longest,
    for a primary action and for anything that cannot be taken back. */
 {k:'click-light', seat:'3rd Eye', oct:1, max:120, gap:45,
  parts:[{w:'sine',fr:1,fr1:0.985,gl:30,p2:2,g2:0.14,at:0,a:9,r:55,pk:1,lp:2600}]},
 {k:'click', seat:'Heart', oct:1, max:140, gap:60,
  parts:[{w:'sine',fr:1,fr1:0.97,gl:35,p2:2,g2:0.12,at:0,a:10,r:75,pk:1,lp:2200}]},
 {k:'click-heavy', seat:'Sacral', oct:1, max:200, gap:90,
  parts:[{w:'sine',fr:1,fr1:0.97,gl:40,p2:1.5,g2:0.12,at:0,a:12,r:110,pk:1,lp:1500}]},
 /* OVERLAY. The layer's own pitch, from its seat or its kind. On, a tone
    that rises two semitones into the pitch and stays a moment; off, the same
    pitch leaving, falling two semitones and gone. */
 {k:'overlay-on', seat:null, oct:1, max:260, gap:120,
  parts:[{w:'sine',fr:0.8909,fr1:1,gl:80,p2:2,g2:0.10,at:0,a:16,h:10,r:110,pk:1,lp:2400}]},
 {k:'overlay-off', seat:null, oct:1, max:260, gap:120,
  parts:[{w:'sine',fr:1,fr1:0.8909,gl:80,p2:2,g2:0.10,at:0,a:10,h:0,r:120,pk:1,lp:2000}]},
 /* AIR. A sheet or a column opening or closing: band limited noise whose
    centre leans one way. Opening is a 120 ms swell leaning up from 700 to
    1500 hertz; closing is quicker, 40 ms, leaning down, and softer. The only
    rows that are not a pitch. pk is set so a measured peak lands on the
    table. */
 {k:'air-open', seat:null, oct:1, max:340, gap:220,
  parts:[{w:'noise',bp:700,bp1:1500,q:0.9,lp:1900,at:0,a:120,r:180,pk:2.60}]},
 {k:'air-close', seat:null, oct:1, max:300, gap:220,
  parts:[{w:'noise',bp:1500,bp1:650,q:0.9,lp:1700,at:0,a:40,r:200,pk:2.39}]},
 /* HOVER. The faintest sound in the family: the brow's number an octave up,
    a 4 ms attack and a 22 ms fall, 26 milliseconds in all. */
 {k:'hover', seat:'3rd Eye', oct:2, max:60, gap:ATM_HOVER_GAP,
  parts:[{w:'sine',fr:1,p2:0,g2:0,at:0,a:4,r:22,pk:0.87,lp:3000}]}];
var ATM_BY={}; ATM.forEach(function(x){ATM_BY[x.k]=x;});
/* THE PITCH OF A LAYER. Where a layer's circle names a seat, or a kind that
   sits at one, this is the seat. One concept keeps one pitch on every
   surface: the Field's saboteurs, the Body's and the Compass's are one
   number. The chain climbs a seat per tier, the way the rail's stack does.
   The Compass's seat shells are not here: each rings the seat it is, read
   off BANDS, so a seat is never a table of its own. */
var ATM_SEAT={
 /* seats, shadow and stories left this table 3 November with their own
    circles off the glass bar (ui/fieldbar.js, FB_LAYERS): tests/sound.js's
    own map-completeness check (block A) refuses a seat with no layer to
    pitch, by:'fb'&&!FB_BYK[k], so a pitch for a circle that no longer
    exists would fail that check rather than sit unread. fetters (2
    November, ff83e74) takes Sacral, the same seat the fieldbar's own
    fetHi/fetMean reading colours its ring from. */
 fb:{addresses:'Root', laws:'Crown', gates:'Heart',
  /* Masks, 24 December: the pitch the Body's own Masks circle has */
  masks:'Throat',
  fetters:'Sacral', saboteurs:'Solar', complexes:'Heart', hyper:'3rd Eye', character:'Crown', archetypes:'Throat', domains:'3rd Eye'},
 /* heat, the Charge circle, left with the circle on 22 December */
 bm:{addr:'Root', masks:'Throat', flow:'Sacral', sab:'Solar', cx:'Heart', hy:'3rd Eye',
  /* Super complexes, the Body's ninth circle (29 November), takes Crown,
     the pitch the Field's own Super complexes circle (character) has */
  sup:'Crown',
  /* Nerve paths, 18 December, the tenth key: no one seat, because the paths
     run head to pelvis, so it takes ATM_NOSEAT's Heart, the pitch a layer
     with no seat of its own already falls back to */
  npath:'Heart',
  /* Channels and Meridians, 22 December, run the whole length as well */
  nadi:'Heart', mer:'Heart'},
 /* the Compass's overlays, 30 November: Flat, Regulation, Gravity well and
    Radiance drew on the figure, which was deleted, so their pitches went
    with them and tests/sound.js's completeness check holds the rest to
    CN_OV. Top and the Registers keep theirs on Energetics' rail. */
 cn:{top:'Crown', shells:'Heart', layers:'3rd Eye'}};
/* THE MAP. First row a control matches wins. sel is what it matches, snd is
   the row of ATM it sounds (overlay and air choose their direction from the
   control's own state after the press), hover says whether a pointer
   arriving on it ticks, attr and by say where an overlay reads its pitch. A
   row with no sel is a hook: it names the function that calls it. */
var ATM_MAP=[
 {kind:'Field layer circle', sel:'[data-fb][aria-pressed]', snd:'overlay', attr:'data-fb', by:'fb', hover:true},
 /* the left rail's layer row, 19 December: the Field's layers moved off the
    glass bar to the rail in round 14 (rule 138), so the same layer keeps the
    same pitch from its new button (one concept, one pitch); Masks is
    aria-disabled there (rule 131) and sounds nothing */
 {kind:'Field layer button', sel:'[data-lb][aria-pressed]', snd:'overlay', attr:'data-lb', by:'fb', hover:true},
 {kind:'Body layer circle', sel:'[data-bmov][aria-pressed]', snd:'overlay', attr:'data-bmov', by:'bm', hover:true},
 {kind:'Compass overlay circle', sel:'[data-cn][aria-pressed]', snd:'overlay', attr:'data-cn', by:'cn', hover:true},
 /* Energetics' two views, 30 November: the same circles they were on the
    Compass's canvas, moved to that door's rail, so they keep their pitch
    rather than falling through to the plain chip click below */
 {kind:'Energetics view key', sel:'[data-env][aria-pressed]', snd:'overlay', attr:'data-env', by:'cn', hover:true},
 {kind:'Compass point shell', sel:'[data-cnseat]', snd:'overlay', attr:'data-cnseat', by:'cs', hover:true},
 {kind:'Column, bar or menu fold', sel:'#lopen,.fb-tog,[data-fb=fold],[data-fb=depth],[data-bmov=shut],[data-bmmk=tog],[data-bmsh=tog],[aria-haspopup]',
  snd:'air', hover:true},
 {kind:'Section header', sel:'.lsec-hd', snd:'click-light', hover:true},
 {kind:'Primary, destructive or upgrade button', sel:'.btn.pri,.btn.dgr,.st-go,.lk-go', snd:'click-heavy', hover:true},
 {kind:'Tab', sel:'[role=tab],.tabtop', snd:'click', hover:true},
 {kind:'Switch, checkbox or radio', sel:'[role=switch],[role=menuitemcheckbox],[role=radio],[role=menuitemradio],input[type=checkbox],input[type=radio]',
  snd:'click', hover:true},
 {kind:'Chip, pill or pressed toggle', sel:'[aria-pressed],.st-rb,.cn-sb,.rv-sp,.rv-wkd,.rv-rd,.rv-rib', snd:'click-light', hover:true},
 {kind:'List row', sel:'.kbx-r1,.stk-r', snd:'click-light', hover:true},
 {kind:'Button, link or menu item', sel:'button,[role=button],[role=menuitem],a[href],summary', snd:'click', hover:true},
 {kind:'A press on the Field wheel, Frames or Dial', hook:'hitPress and the wheel\'s press paths in ui/ui.js', snd:'field', fitting:true},
 {kind:'A sheet opening or closing', hook:'atmWatch, a MutationObserver on #sheet', snd:'air'},
 {kind:'A zoom on the Field', hook:'atmZoom, from setZoom, fzAt and the reframes', snd:'ambience'},
 {kind:'A pointer arriving on a control above', hook:'atmOnOver', snd:'hover'}];
var ATM_ANY=ATM_MAP.filter(function(m){return m.sel;}).map(function(m){return m.sel;}).join(',');
/* the pitch a seat name sounds at, off the one table the release reads */
function atmHz(seat){
 var h=null; try{ h=seatHz(seat); }catch(e){}
 return h||639;}
function atmLin(db){ return Math.pow(10,db/20); }
/* A ROW BUILT FOR ONE SOUNDING. The only code that turns a row of ATM into
   parts, so what the gate renders is what plays. o.seat names the pitch where
   the row's own seat is null. A sine's weight is divided by one plus its
   partial, so the table's decibels are the peak of the whole voice and not of
   its body. */
function atmRow(k,o){
 o=o||{};
 var x=ATM_BY[k]; if(!x)return null;
 var hz=atmHz(o.seat||x.seat||ATM_NOSEAT)*(x.oct||1), db=ATM_DB[k], amp=atmLin(db)*ATM_MASTER;
 if(k==='hover'&&Array.isArray(o.registers)&&o.registers.length&&o.registers.length<=8&&o.registers.every(function(f){return Number.isFinite(f)&&f>=REGISTER_LO&&f<=REGISTER_HI;})){
  var a=o.registers;
  return {k:k,max:120,gap:x.gap,hz:a[0],registers:a.slice(),db:db,parts:a.map(function(f){return {w:'sine',f:f,at:0,a:8,h:10,r:70,pk:amp*.87/a.length,lp:2400};})};
 }
 return {k:k, max:x.max, gap:x.gap, hz:hz, db:db,
  parts:x.parts.map(function(p){
   var q={}, n; for(n in p)q[n]=p[n];
   if(p.w==='sine'){
    q.f=hz*(p.fr||1); if(p.fr1)q.f1=hz*p.fr1;
    if(!p.p2)delete q.p2;
    q.pk=amp*(p.pk||1)/(1+(p.p2?(p.g2||0.1):0));}
   else q.pk=amp*p.pk;
   return q;})};}
/* what is sounding, for the gate */
var ATM_LAST={}, ATM_RECENT=[], ATM_HOV=[], ATM_AT=0, ATM_PLAYED=0, ATM_PEND=null, ATM_WIRED=false;
var ATM_ROW=null, ATM_PT={x:-99,y:-99}, ATM_HOVERED=null, ATM_OBS=null, ATM_AMB=null, ATM_AMB_T=null;
/* PLAY ONE ROW, behind the same silence as everything and the burst limiter on
   top. soft is the hover's: its own limiter, never counted against a click. */
function atmPlay(k,o,soft){
 var x=ATM_BY[k]; if(!x||sfxWhy())return false;
 var now=Date.now();
 if(now-(ATM_LAST[k]||-1e9)<x.gap)return false;
 /* a fitting is the event and this is its surroundings: nothing here lands
    within a breath of one */
 if(now-SFX_AT<150)return false;
 if(soft){
  ATM_HOV=ATM_HOV.filter(function(t){return now-t<1000;});
  if(ATM_HOV.length>=ATM_HOVER_PER_S||now-ATM_AT<ATM_HOVER_QUIET)return false;
 }else{
  ATM_RECENT=ATM_RECENT.filter(function(t){return now-t<1000;});
  if(ATM_RECENT.length>=ATM_BURST)return false;
  if(ATM_RECENT.length&&now-ATM_RECENT[ATM_RECENT.length-1]<ATM_SPACE)return false;}
 var ac=sfxCtx(); if(!ac)return false;
 try{
  var row=atmRow(k,o), visualStart=performance.now()+5, t0=ac.currentTime+0.005, end;
  /* A HOVER ON AN ADDRESS OR A PATTERN IS A HARMONIC TONE TOO, 21 December:
     the same notes through the bloom, so the one voice sounds everywhere a
     register note does. Scaled to the hover's own level (its row's summed
     peak over BLOOM_PEAK), because a hover is the quietest sound in the
     family and stays so. Unmodified when the pulse is chosen or a note is
     outside the register, where the row plays as it always did. */
  var bl=(k==='hover'&&row.registers&&!sfxPulseOn())?sfxBloomRow({members:row.registers.map(function(f){return {hz:f};})}):null;
  if(bl){ var pks=row.parts.reduce(function(a,p){return a+p.pk;},0);
   end=sfxBloom(ac,sndOut(ac),bl,t0,pks/BLOOM_PEAK); }
  else end=sfxRender(ac,sndOut(ac),row,t0);
  if(o&&o.reading&&row.registers&&ac.state==='running')sonifyPublish(o.reading,visualStart,sfxLen(row));
  ATM_LAST[k]=now; ATM_AT=now; ATM_PLAYED++; ATM_ROW={k:k,hz:row.hz,db:row.db,registers:row.registers||null};
  if(soft)ATM_HOV.push(now); else{ ATM_RECENT.push(now); if(ATM_PEND)ATM_PEND.drop=true; }
  sfxNapLater(Math.max(0,(end-ac.currentTime))*1000+20000);
  return k;
 }catch(e){ return false; }}

/* WHAT A PRESS LANDED ON, and which row of the map it belongs to. The nearest
   control up the tree, so a press on an icon inside a circle is a press on the
   circle. A control that is disabled, or locked, which the product marks with
   aria-disabled, is not a press and sounds nothing here. */
function atmTarget(t){
 var el=(t&&t.closest)?t.closest(ATM_ANY):null;
 if(!el||el.disabled||el.getAttribute('aria-disabled')==='true')return null;
 for(var i=0;i<ATM_MAP.length;i++){
  var m=ATM_MAP[i]; if(m.sel&&el.matches(m.sel))return {el:el,row:m};}
 return null;}
/* the seat an overlay sounds, by the surface it is on */
function atmSeatFor(hit){
 var v=hit.el.getAttribute(hit.row.attr), by=hit.row.by;
 if(by==='cs'){ try{ return BANDS[+v]||ATM_NOSEAT; }catch(e){ return ATM_NOSEAT; } }
 return (ATM_SEAT[by]&&ATM_SEAT[by][v])||ATM_NOSEAT;}
/* the state attribute a directional sound reads, before the press and after */
function atmStateOf(hit,el){ return el.getAttribute(hit.row.snd==='air'?'aria-expanded':'aria-pressed'); }
/* THE CLICK LISTENER. Capture phase, so it runs ahead of the press's own
   handler and reads the state the control was in. It schedules, and only when
   a sound could be heard: a silent product schedules nothing at all. The
   sound itself is chosen one turn later, after the handler, which is what
   lets an overlay say whether it went on or off and lets a press that earned
   a fitting or a swell give up its click. A control whose state did not move,
   or that carries none, still answers the press, with a plain click. */
function atmOnClick(e){
 if(e&&e.isTrusted===false)return;
 if(sfxWhy())return;
 var hit=atmTarget(e.target); if(!hit)return;
 var p={drop:false}, was=atmStateOf(hit,hit.el), by=hit.row.attr?hit.el.getAttribute(hit.row.attr):null;
 ATM_PEND=p;
 /* the context is opened here, inside the press, where every browser allows it */
 sfxCtx();
 setTimeout(function(){
  if(ATM_PEND===p)ATM_PEND=null;
  if(p.drop)return;
  var s=hit.row.snd, el=hit.el;
  if(s==='overlay'||s==='air'){
   /* the circle may have been drawn again, so read the one that is there */
   if(!el.isConnected&&hit.row.attr&&by!=null)
    el=document.querySelector('['+hit.row.attr+'="'+by+'"]')||el;
   var now=atmStateOf(hit,el);
   if(now==null||now===was){ if(!wakeNote())atmPlay('click'); return; }
   var on=now==='true';
   if(s==='overlay')atmPlay(on?'overlay-on':'overlay-off',{seat:atmSeatFor({el:el,row:hit.row})});
   else atmPlay(on?'air-open':'air-close');
   return;}
  /* CQ's own answer to a first touch takes the plain click's place (ui/introwake.js) */
  if(!wakeNote())atmPlay(s);},0);}
/* THE HOVER LISTENER. A tick for a pointer arriving at a control, mouse and
   pen only, and only if the pointer actually travelled: Chrome says a pointer
   arrived at whatever a layout put under it, with the same coordinates, and
   that is not an arrival. pointermove keeps the last position; pointerover
   compares against it. */
function atmOnMove(e){ ATM_PT.x=e.clientX; ATM_PT.y=e.clientY; }
function atmOnOver(e){
 if(e&&e.isTrusted===false)return;
 var pt=e.pointerType;
 if(pt!=='mouse'&&pt!=='pen')return;
 var x=e.clientX, y=e.clientY, moved=Math.abs(x-ATM_PT.x)+Math.abs(y-ATM_PT.y)>=1;
 ATM_PT.x=x; ATM_PT.y=y;
 if(!moved||e.buttons||sfxWhy())return;
 var hit=atmTarget(e.target); if(!hit||!hit.row.hover)return;
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover */
 if(hit.el.closest('[data-cnseat],[data-irsk],[data-irad]'))return;
 /* from one part of a control to another is not arriving */
 if(e.relatedTarget&&hit.el.contains(e.relatedTarget))return;
 var now=Date.now();
 if(ATM_HOVERED&&ATM_HOVERED.has(hit.el)&&now-ATM_HOVERED.get(hit.el)<ATM_HOVER_EACH)return;
 var reading=null;
 if(hit.el.hasAttribute('data-cnseat'))reading=sonifyBand(BANDS[+hit.el.getAttribute('data-cnseat')],sonifyMode());
 if((reading?sonifyPoint(reading):atmPlay('hover',null,true))&&ATM_HOVERED)ATM_HOVERED.set(hit.el,now);}
/* A SHEET. It has no control of its own to read, so its hidden attribute is
   watched, and one swell is played each way. Armed on the first press and
   again if the sheet was not yet in the document. */
function atmWatch(){
 if(ATM_OBS||typeof MutationObserver==='undefined')return;
 var s=document.getElementById('sheet'); if(!s)return;
 try{
  ATM_OBS=new MutationObserver(function(list){
   for(var i=0;i<list.length;i++){ var r=list[i];
    if(r.attributeName!=='hidden')continue;
    var open=!s.hidden, was=r.oldValue===null;
    if(open===was)continue;
    atmPlay(open?'air-open':'air-close');}});
  ATM_OBS.observe(s,{attributes:true,attributeOldValue:true,attributeFilter:['hidden']});
 }catch(e){ ATM_OBS=null; }}

/* THE ROOM UNDER A ZOOM. A low bed that comes up as the field comes closer,
   and goes as it goes. Two sines at the sacral and the heart and a breath of
   noise, through one lowpass that opens with the zoom, so it is both a little
   louder and a little brighter the closer you are. At 1x its target is zero.

   Nothing is created until there is a zoom to sound, one chain is kept while
   a person is zooming, and it is stopped ATM_AMB_END after the last input. The
   level is smoothed by the audio clock and never by a timer, so a wheel that
   sends sixty events a second moves it as gently as a wheel that sends five.
   The one timer only takes the nodes down once the gain has already been
   scheduled to zero. */
function atmAmbTarget(L){
 if(!(L>0))return {gain:0, lp:ATM_AMB_LP0};
 return {gain:atmLin(ATM_DB.ambience)*ATM_MASTER*Math.pow(Math.min(1,L),0.75),
  lp:ATM_AMB_LP0*Math.pow(ATM_AMB_LP1/ATM_AMB_LP0,Math.min(1,L))};}
/* two seconds of seeded noise whose seam is cross faded, so it loops without a
   click. The tail that would have followed the end is blended into the start. */
function atmAmbNoise(ac){
 if(ac.__atmN)return ac.__atmN;
 var sr=ac.sampleRate, n=Math.round(sr*2), x=Math.round(sr*0.2), raw=new Float32Array(n+x), s=0x2545F491, i;
 for(i=0;i<n+x;i++){ s=(Math.imul(s,1664525)+1013904223)>>>0; raw[i]=s/2147483648-1; }
 var b=ac.createBuffer(1,n,sr), d=b.getChannelData(0);
 for(i=0;i<n;i++)d[i]=raw[i];
 for(i=0;i<x;i++){ var w=i/x; d[i]=raw[i]*Math.sin(w*Math.PI/2)+raw[n+i]*Math.cos(w*Math.PI/2); }
 ac.__atmN=b; return b;}
function atmAmbBuild(ac,out){
 var t=ac.currentTime, g=ac.createGain(), lp=ac.createBiquadFilter(), src=[];
 g.gain.setValueAtTime(0,t);
 lp.type='lowpass'; lp.Q.value=0.5; lp.frequency.setValueAtTime(ATM_AMB_LP0,t);
 [['Sacral',0.42],['Heart',0.23]].forEach(function(v){
  var o=ac.createOscillator(), vg=ac.createGain();
  o.type='sine'; o.frequency.setValueAtTime(atmHz(v[0]),t); vg.gain.value=v[1];
  o.connect(vg); vg.connect(lp); o.start(t); src.push(o);});
 var nb=ac.createBufferSource(), nf=ac.createBiquadFilter(), ng=ac.createGain();
 nb.buffer=atmAmbNoise(ac); nb.loop=true;
 nf.type='bandpass'; nf.frequency.value=900; nf.Q.value=0.6; ng.gain.value=0.69;
 nb.connect(nf); nf.connect(ng); ng.connect(lp); nb.start(t); src.push(nb);
 lp.connect(g); g.connect(out);
 return {ac:ac, g:g, lp:lp, src:src, L:0, gain:0, fresh:true};}
/* a zoom input at level L, at time t. Every input reschedules the whole of the
   room's future from where it stands, so the last input is what the fall and
   the end are measured from. */
function atmAmbTo(h,L,t){
 var T=atmAmbTarget(L), g=h.g.gain, f=h.lp.frequency;
 g.cancelScheduledValues(t);
 f.cancelScheduledValues(t);
 /* the first input arrives at the instant the chain was built, and the cancel
    above takes the chain's own first values with it. A target is approached
    from wherever the parameter stands, which with nothing left scheduled is
    its default of one, full scale, so the first cut on the other line opened
    every zoom with a burst. Found by rendering it offline: the peak of the
    whole render read minus 3 dBFS where the steady level was minus 40. */
 if(h.fresh){ h.fresh=false; g.setValueAtTime(0,t); f.setValueAtTime(ATM_AMB_LP0,t); }
 g.setTargetAtTime(T.gain,t,ATM_AMB_TC);
 g.setTargetAtTime(0,t+ATM_AMB_HOLD,ATM_AMB_FALL);
 g.setValueAtTime(0,t+ATM_AMB_END);
 f.setTargetAtTime(T.lp,t,0.2);
 h.L=L; h.gain=T.gain;}
function atmAmbEnd(){
 var h=ATM_AMB; ATM_AMB=null; clearTimeout(ATM_AMB_T);
 if(!h)return;
 try{ h.src.forEach(function(s){ try{ s.stop(); }catch(e){} }); h.g.disconnect(); }catch(e){}}
/* hushed at once, for a person who switched sound off or entered a release
   in the middle of a zoom */
function atmAmbKill(){
 var h=ATM_AMB; if(!h)return;
 try{ var t=h.ac.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setTargetAtTime(0,t,0.03); }catch(e){}
 clearTimeout(ATM_AMB_T); ATM_AMB_T=setTimeout(atmAmbEnd,300);}
/* A ZOOM HAPPENED. s is the zoom and max is its ceiling, from setZoom and from
   fzAt, the Field's two zooms; a reframe to 1x is a zoom to 1 and lowers the
   room to nothing. Called for every change, silent or not, and says nothing
   when the layer is silent. */
function atmZoom(s,max){
 var L=sfxZoomL(s,max);
 if(sfxWhy()){ if(ATM_AMB)atmAmbKill(); return false; }
 if(!ATM_AMB&&!(L>0))return false;
 var ac=sfxCtx(); if(!ac)return false;
 try{
  if(!ATM_AMB)ATM_AMB=atmAmbBuild(ac,sndOut(ac));
  atmAmbTo(ATM_AMB,L,ac.currentTime);
  clearTimeout(ATM_AMB_T); ATM_AMB_T=setTimeout(atmAmbEnd,(ATM_AMB_END+0.15)*1000);
  sfxNapLater((ATM_AMB_END+20)*1000);
  return true;
 }catch(e){ return false; }}
/* what is sounding, for the gate */
function atmState(){
 return {why:sfxWhy(), played:ATM_PLAYED, last:ATM_LAST, wired:ATM_WIRED, row:ATM_ROW,
  amb:ATM_AMB?{L:ATM_AMB.L, gain:ATM_AMB.gain, now:ATM_AMB.g.gain.value, lp:ATM_AMB.lp.frequency.value}:null};}
function atmWire(){
 if(ATM_WIRED)return;
 try{
  ATM_HOVERED=(typeof WeakMap==='function')?new WeakMap():null;
  addEventListener('click',atmOnClick,true);
  addEventListener('pointerover',atmOnOver,true);
  addEventListener('pointermove',atmOnMove,{capture:true,passive:true});
  ATM_WIRED=true;
 }catch(e){}
 atmWatch();}
atmWire();

/* ============================================================
   THE VOICE IS OPENAI AND THERE IS NO BROWSER FALLBACK. The owner, 9 October:
   "fix the 11 Labs voice. The audio is still defaulting to the Claude
   default voice, and I want that removed so that there's no fallback to
   it." This file used to carry the browser's own built in speech as the
   default voice, and as the fallback when the studio voice failed. It is
   gone, all of it: no call into the browser's speech, no list of browser
   voices, no sentence about whether a browser voice runs on this machine.

   So there are two outcomes for a line and only two. It is spoken by the
   studio voice below, or it is not spoken and the screen says so in
   words. A line that fails is never handed to anything else. Everything
   a voice says is also on the screen, so a line that is not spoken
   loses nothing but the sound. tests/voice.js holds this: it plants a
   spy where the browser's speech call was and fails if anything calls
   it, and it scans the source for the name.
   ============================================================ */
function speakStop(){ studioStop(); }
/* ============================================================
   THE STUDIO VOICE. One line, rendered by OpenAI on the server
   (ui/auth.js authVoice) and played here. It is the only voice. There
   is nothing behind it: when it cannot answer, the caller says so and
   the line is not spoken. The release's timing is the four second
   spacing, ruled 27 September, and it holds whether or not a line is
   spoken, because the walker waits out the clock for any line that was
   not.

   THE CONTRACT the walker in ui/release.js relies on: onend gets the milliseconds from the call to the end
   of the sound, with actual media playback milliseconds as its second argument.
   onfail is told once. The first milliseconds include the
   wait for the server on purpose: the walker spaces lines start to
   start, and a wait it was not told about would push every line late
   by that much.

   A LATE LINE NEVER PLAYS. Every call and every stop moves STUDIO.seq,
   and audio that arrives for a seq that has moved is dropped, so a
   slow answer cannot sound over the line the run has moved on to.
   And a line that has not started within STUDIO_WAIT_MS is a failure,
   because the walker's own guard is the estimate plus nine seconds
   and a voice that answers after it has already been talked over.
   ============================================================ */
var STUDIO={seq:0, el:null, url:''}, STUDIO_WAIT_MS=5000;
/* A LINE ALREADY RENDERED IS PLAYED AGAIN, NOT BOUGHT AGAIN, 17 October. A
   release block is its head once and then the same pass, "that I am in
   apathy.", for every time said after it, so a run at the default hundred over
   three addresses asked the server for 1,200 renders of about two dozen
   sentences. The server's cache was meant to answer the repeats and is a no
   op on its workers.dev address (atuned/server/src/voice.js, cacheOf), so
   every one was new synthesis against the twenty thousand characters a device
   gets a day. Measured on the walk at a quarter of the default, the grief
   story's run asked for 304 renders of 8 sentences, 11,341 characters, so the
   default run passes the day's ceiling inside its second address and "Today's
   voice lines are used up" reads the rest on the screen. Kept by style and
   text, the key the server's own
   cache now includes the voice, so a voice change never replays another voice. Held
   for the visit only, the last STUDIO_KEEP_N, never written anywhere. */
var STUDIO_KEEP=Object.create(null), STUDIO_KEEP_AT=[], STUDIO_KEEP_N=64,
    STUDIO_INFLIGHT=Object.create(null), STUDIO_SCOPE=null, STUDIO_EPOCH=0;
/* A visit can hold more than one local profile and sign in more than once.
   The voice cache belongs to one open record and session, not to the tab.
   Keep the identity comparison in memory only, outside the cache keys.
   A late response from an earlier epoch cannot refill or clear the new cache. */
function studioScopeSync(){
 var profile=typeof CURP!=='undefined'?CURP:null;
 var session=typeof authSession==='function'?authSession():null;
 var token=session&&session.token||null;
 if(!STUDIO_SCOPE){ STUDIO_SCOPE={profile:profile,token:token}; return; }
 if(STUDIO_SCOPE.profile===profile&&STUDIO_SCOPE.token===token)return;
 STUDIO_SCOPE={profile:profile,token:token}; STUDIO_EPOCH++;
 STUDIO_KEEP=Object.create(null); STUDIO_KEEP_AT=[];
 STUDIO_INFLIGHT=Object.create(null);
 studioStop();
 // A Release belongs to the record that opened it, not the next record.
 // Close without committing the unfinished run or letting its timer advance.
 if(typeof RUN!=='undefined'&&RUN.open&&typeof relClose==='function'){
  relClose();
  if(typeof status==='function')status('Release closed because the profile or sign-in changed.','fail');
 }
}
function studioAsk(text,style){
 studioScopeSync();
 var epoch=STUDIO_EPOCH;
 var voice=(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.voiceName)||'marin';
 if(['marin','cedar','coral','sage'].indexOf(voice)<0)voice='marin';
 var k=voice+'\n'+style+'\n'+text, b=STUDIO_KEEP[k];
 if(b)return Promise.resolve({ok:true, blob:b});
 if(STUDIO_INFLIGHT[k])return STUDIO_INFLIGHT[k];
 var ask=authVoice(text,style,voice).then(function(r){
  studioScopeSync();
  if(epoch!==STUDIO_EPOCH)return {ok:false,status:0};
  if(r&&r.ok&&r.blob&&!STUDIO_KEEP[k]){
   STUDIO_KEEP[k]=r.blob; STUDIO_KEEP_AT.push(k);
   if(STUDIO_KEEP_AT.length>STUDIO_KEEP_N)delete STUDIO_KEEP[STUDIO_KEEP_AT.shift()];}
  return r;});
 STUDIO_INFLIGHT[k]=ask.then(function(r){
  if(epoch===STUDIO_EPOCH)delete STUDIO_INFLIGHT[k];
  return r;
 },function(err){
  studioScopeSync();
  if(epoch!==STUDIO_EPOCH)return {ok:false,status:0};
  delete STUDIO_INFLIGHT[k];throw err;
 });
 return STUDIO_INFLIGHT[k];}
function studioWarm(text,style){
 if(!studioCan()||!String(text||'').trim())return;
 // Prefetch only one line ahead, deduplicated with the actual spoken request.
 studioAsk(text,style).catch(function(){});}
function studioCan(){
 try{ return typeof Audio==='function'&&typeof URL!=='undefined'&&!!URL.createObjectURL
  &&typeof authVoice==='function'; }catch(e){ return false; }}
function studioVolume(v){if(STUDIO.el){try{STUDIO.el.volume=Math.max(0,Math.min(1,v));}catch(e){}}}
/* A SOUND'S ADDRESS IS LET GO ONLY ONCE ITS LOAD HAS SETTLED, 24 December.
   Chromium 158 kills the whole page when a blob address is revoked while an
   Audio is still reading it and the page was opened straight off disk, which is
   a person's own copy opened by double click as much as it is a gate. A line
   cut off early (End session, the next line) did exactly that. A cut line is
   silent at once either way: only the release of the address waits. A browser
   that never says the load ended lets go after ten seconds. */
function studioRelease(el,url){
 if(!url)return;
 var done=false, on=['suspend','error','abort','emptied'], late=0;
 var go=function(){ if(done)return; done=true; clearTimeout(late);
  if(el&&el.removeEventListener)on.forEach(function(t){el.removeEventListener(t,go);});
  try{ URL.revokeObjectURL(url); }catch(e){} };
 if(!el||!el.addEventListener||el.networkState!==2){ go(); return; } /* 2 is NETWORK_LOADING */
 on.forEach(function(t){el.addEventListener(t,go);});
 late=setTimeout(go,10000);}
function studioStop(){
 STUDIO.seq++;
 try{ if(STUDIO.el){ STUDIO.el.onended=STUDIO.el.onerror=STUDIO.el.onpause=STUDIO.el.onplaying=null; STUDIO.el.pause(); } }catch(e){}
 studioRelease(STUDIO.el,STUDIO.url);
 STUDIO.el=null; STUDIO.url='';}
/* onfail gets the server's status when there was one (503 not set up, 429
   today's limit, 401 signed out) and 0 for anything else, so the caller can
   say which of those it was. */
function speakStudio(text,rate,style,onend,onfail){
 if(!studioCan()||!String(text||'').trim())return false;
 studioScopeSync();
 speakStop();
 var seq=STUDIO.seq, t0=Date.now(), over=false;
 var lose=function(st,code){ if(over||seq!==STUDIO.seq)return; over=true; studioStop(); if(onfail)onfail(st||0,code||''); };
 var wait=setTimeout(function(){ lose(0); },STUDIO_WAIT_MS);
 studioAsk(String(text),style).then(function(r){
  if(over||seq!==STUDIO.seq)return;
  if(!r||!r.ok||!r.blob){ clearTimeout(wait); lose(r&&r.status,r&&r.code); return; }
  var el, url;
  try{ url=URL.createObjectURL(r.blob); STUDIO.url=url; el=new Audio(url); }catch(e){ clearTimeout(wait); lose(0); return; }
  STUDIO.el=el; STUDIO.url=url;
  /* the bed and the effects step back while this line is heard (sndDuckEl) */
  sndDuckEl(el);
  if(typeof relAudioVolume==='function')studioVolume(relAudioVolume('voiceVolume'));
  /* the server renders at the voice's own speed and pace is applied here,
     so one render serves
     every pace and the server's cache keeps answering */
  el.playbackRate=Math.max(0.5,Math.min(1.8,rate||1));
  el.onplaying=function(){ clearTimeout(wait); };
  el.onended=function(){ studioScopeSync(); if(over||seq!==STUDIO.seq)return; over=true;
   var ms=Date.now()-t0, played=Number(el.currentTime)*1000/Number(el.playbackRate);
   if(!Number.isFinite(played)||played<0)played=0;
   studioStop(); if(onend)onend(ms,played); };
  el.onerror=function(){ clearTimeout(wait); lose(0); };
  // An external pause is not completion. Intentional stops detach this handler.
  el.onpause=function(){ if(!el.ended){ clearTimeout(wait); lose(0); } };
  /* a browser that refuses to play without a fresh press says so here, and
     that is a failure the run hears about rather than a silence */
  try{ var p=el.play(); if(p&&p.catch)p.catch(function(){ clearTimeout(wait); lose(0); }); }
  catch(e){ clearTimeout(wait); lose(0); }
 },function(){
  // A rejected synthesis request is an audio failure, never an unhandled promise.
  // lose checks the sequence so an expired request cannot interrupt a later line.
  clearTimeout(wait); lose(0);
 });
 return true;}

/* SONIFICATION variants share the existing renderer, context, switches and
   rate limits. Preserve the electrical tick; add at most eight distinct
   carriers, with the original neutral fitting for unresolved groups. */
function sonifyMode(){return typeof relRegisterMode==='function'?relRegisterMode():'linear';}
function sonifyFitting(row,reading){
 var members=reading.members||[reading], hz=[];
 if(!members.length||members.some(function(r){return !r||!Number.isFinite(r.hz)||r.hz<REGISTER_LO||r.hz>REGISTER_HI;}))return row;
 members.forEach(function(r){if(hz.indexOf(r.hz)<0)hz.push(r.hz);});
 if(hz.length>8)return row;
 /* A STACK LEVEL'S NOTES ARE AS LOUD AS THE CHARGE THEY HOLD, 18 December
    (levelTone, engine/harmonic.js): its members carry w, their share of the
    level's charge, and the press splits its peak by those shares instead of
    evenly, so the sum is still the row's own peak and nothing is louder than
    the even split was. A member with no w, which is every press this file
    already sounded, leaves the split even exactly as it was. */
 var wt=hz.map(function(){return 0;}), wsum=0, weighed=members.every(function(r){return Number.isFinite(r.w)&&r.w>=0;});
 if(weighed)members.forEach(function(r){wt[hz.indexOf(r.hz)]+=r.w; wsum+=r.w;});
 var share=function(j){return weighed&&wsum>0?wt[j]/wsum:1/hz.length;};
 var out=Object.assign({},row);
 /* THE TONE IS AS LOUD AS THE PRESS IT REPLACES, and it was not. The owner, 4
    December: he could not hear the seat tones on the Field or the Body. Offline
    in Chromium the neutral Field press peaked at -19.5 dBFS and this variant of
    it, which is what every press on an address or seat plays, at -28.9, quieter
    than a plain button click at -27.6; the spark's carriers sat at -28.2 under a
    neutral spark of -21.8. The variant was written at .035 and .022 against no
    measurement, so the press that carries the address's own pitch was the one
    press a person could barely hear. Each now sums to the neutral row's own
    peak, the field body's 0.1 and the spark's measured 0.08, divided across the
    carriers so a group of eight still lands under the row's ceiling. */
 if(row.k==='spark'){
  var t=Number.isFinite(reading.tension)?Math.max(0,Math.min(1,reading.tension)):0;
  out.parts=row.parts.map(function(p){return Object.assign({},p,{pk:p.pk*(.02+.025*t),bp:p.q===9?hz[0]:p.bp});});
  hz.forEach(function(f,j){if(share(j)>0)out.parts.push({w:'sine',f:f,at:3,a:8,h:12,r:90,pk:.08*share(j),lp:2400});});
 }else{
  /* a note whose share is nothing is left out rather than scheduled at a
     peak of zero, which an exponential ramp cannot reach */
  out.parts=hz.map(function(f,j){return {w:'sine',f:f,at:0,a:8,h:12,r:85,pk:.1*share(j),lp:2200};})
   .filter(function(p){return p.pk>0;});
 }
 return out;
}
/* THE HARMONIC PRESS IS A BLOOM, 21 December. The owner: the notes should
   "sound more musical, not so pulsy". What pulsed was sonifyFitting's row
   for a press on an address, a Chain rung or a pattern: every note a sine
   with an 8 ms attack, a 12 ms hold and an 85 ms release, every note on the
   same sample, so one press was a 105 ms blip with a hard front edge and a
   run of presses was a run of ticks. There was never a tremolo or a gain
   LFO in the path, and the Insight hum (ui/insharm.js) already swells and
   falls on setTargetAtTime curves; the pulse was the envelope itself.

   The team's pick, shipped without asking: each note swells over 220 ms,
   holds, and falls over 1600 ms; a pattern's notes are strummed 80 ms apart
   and then all sound together as one soft chord, each started once and never
   repeated; each note carries a quiet 2nd and 3rd harmonic (the plain
   overtone series, so the chord stays the register's own pitches and no
   interval is invented); the right ear plays each note BLOOM_EAR_HZ higher
   than the left, as the release bed does; and the whole press goes through
   one shared echo, then sndOut, so Source AI's speech duck still reaches it.
   The owner heard this against the pulse and chose it, 21 December. No
   oscillator but the notes' own, and nothing is connected to an AudioParam. The hertz are the
   register's, to the digit: this changes how a note sounds and not which.

   LOUDNESS. The old row's notes summed to a peak of 0.1. The fundamental and
   its two overtones share one BLOOM_PEAK split by the reading's charge
   shares, and it sits at 0.077 because the echo adds to it: the first cut at
   0.1 rendered 0.1046 with a room in, and 0.085 rendered 0.1099 with the owner's echo, over the press it replaces.
   tests/harmbloom.js renders it with the room in and holds it under 0.1. A press while a chord is still ringing fades that one
   out on a short curve, so presses replace each other and never pile up into
   something louder than one. */
var BLOOM_ATTACK=220, BLOOM_STRUM=80, BLOOM_HOLD=900, BLOOM_REL=1600, BLOOM_PEAK=0.077,
    BLOOM_H2=0.25, BLOOM_H3=0.12, BLOOM_LP=2200, BLOOM_EAR_HZ=4,
    BLOOM_ECHO_S=0.31, BLOOM_ECHO_FB=0.38, BLOOM_ECHO_LP=2200, BLOOM_WET=0.5, BLOOM_FADE=0.18,
    BLOOM_VISUAL_MS=700;
var SFX_BLOOM_LIVE=[], SFX_BLOOM_RETIRED=0;
/* FOUR HARMONIC ROWS, 27 December, the owner: "Let's do it." A thread newly
   there is the open figure that stops short, a high note left hanging over
   home; a reply that is slow is a soft suspended chord, or a step up that waits
   where a choice is being weighed; a finished release is
   the same pull landing on the home note. In the press's own voice (the bloom's
   envelope, its two overtones, two ears and the echo) on the seat pitches, 396
   home. They run past SFX_MAX_MS, so each is long and carries its own length.
   Each keeps a sign on screen: the thread line, the face thinking, Released.
   notes are [hertz, ms from the start, envelope length, weight]. */
function sfxHarmRow(o,gain,notes){
 var tot=notes.reduce(function(a,n){return a+(n[3]||1);},0), base=gain*BLOOM_PEAK/(1+BLOOM_H2+BLOOM_H3);
 var row=Object.assign({long:true, harm:true, bloom:true, parts:[], partsR:[], hz:[], pk:[]},o);
 notes.forEach(function(n){
  var k=n[2]||1, pk=base*(n[3]||1)/tot;
  row.hz.push(n[0]); row.pk.push(pk);
  [[1,1],[2,BLOOM_H2],[3,BLOOM_H3]].forEach(function(h){
   var q={w:'sine',at:n[1],a:BLOOM_ATTACK*k,h:BLOOM_HOLD*k,r:BLOOM_REL*k,pk:pk*h[1],lp:BLOOM_LP};
   row.parts.push(Object.assign({f:n[0]*h[0]},q)); row.partsR.push(Object.assign({f:(n[0]+BLOOM_EAR_HZ)*h[0]},q));});});
 SFX.push(row); SFX_BY[row.k]=row; return row;}
sfxHarmRow({k:'thread', at:'a story thread newly there, beside its line', max:3200, ceil:0.1, gap:4000, buzz:[8,430,14]},1,[[396,0],[741,450]]);
sfxHarmRow({k:'think', at:'a spoken reply that is slow, while SeaQ thinks', max:2900, ceil:0.1, gap:8000},0.9,[[396,0],[528,80]]);
sfxHarmRow({k:'weigh', at:'a slow reply to a choice they are weighing', max:3200, ceil:0.1, gap:8000},1.15,[[417,0],[528,420]]);
sfxHarmRow({k:'home', at:'a release finished, the thread coming home', max:3200, ceil:0.1, gap:2000, buzz:[90]},1.3,[[528,0,0.35,0.7],[396,420]]);
/* THE PULSE IS KEPT AS A CHOICE, 21 December. The owner wants to hear both
   before he picks, so the old press (sonifyFitting's 105 ms blip) stays
   in the file and a device setting, tonepulse, chooses it. Unset reads as the
   bloom: the pulse is only ever what someone asked for. A device setting and
   never the profile's, the way sfxIsOn is, so it follows the browser. */
function sfxPulseOn(){ return typeof devGet==='function'&&devGet('tonepulse')===true; }
function sfxPulseSwitch(on){
 var r=(typeof devSet==='function')?devSet('tonepulse',!!on):{ok:false,err:'NoStore'};
 if(typeof status==='function'){
  if(r.ok)status(on?'Pulse tones on.':'Pulse tones off. Notes now swell and hold.');
  else status('Pulse tones could not be saved in this browser.','fail');}
 return r.ok;}
/* the same notes and the same shares sonifyFitting reads off a reading, as a
   row of strummed parts. null for exactly the readings sonifyFitting would
   leave on the neutral row: a note outside the register, or over eight. */
function sfxBloomRow(reading){
 if(!reading)return null;
 var members=reading.members||[reading], hz=[];
 if(!members.length||members.some(function(r){return !r||!Number.isFinite(r.hz)||r.hz<REGISTER_LO||r.hz>REGISTER_HI;}))return null;
 members.forEach(function(r){if(hz.indexOf(r.hz)<0)hz.push(r.hz);});
 if(hz.length>8)return null;
 var wt=hz.map(function(){return 0;}), wsum=0, weighed=members.every(function(r){return Number.isFinite(r.w)&&r.w>=0;});
 if(weighed)members.forEach(function(r){wt[hz.indexOf(r.hz)]+=r.w; wsum+=r.w;});
 var notes=[], parts=[], partsR=[], base=BLOOM_PEAK/(1+BLOOM_H2+BLOOM_H3);
 hz.forEach(function(f,j){
  var share=weighed&&wsum>0?wt[j]/wsum:1/hz.length;
  if(!(share>0))return;
  var at=notes.length*BLOOM_STRUM, pk=base*share;
  notes.push({f:f,share:share,pk:pk,at:at,a:BLOOM_ATTACK,h:BLOOM_HOLD,r:BLOOM_REL});
  /* the left ear is the note, the right ear the note plus BLOOM_EAR_HZ, and
     each overtone is that ear's own multiple of it */
  [[1,1],[2,BLOOM_H2],[3,BLOOM_H3]].forEach(function(o){
   var q={w:'sine',at:at,a:BLOOM_ATTACK,h:BLOOM_HOLD,r:BLOOM_REL,pk:pk*o[1],lp:BLOOM_LP};
   parts.push(Object.assign({f:f*o[0]},q)); partsR.push(Object.assign({f:(f+BLOOM_EAR_HZ)*o[0]},q));});});
 if(!notes.length)return null;
 return {k:'field', bloom:true, notes:notes, parts:parts, partsR:partsR,
  hz:notes.map(function(n){return n.f;}), pk:notes.map(function(n){return n.pk;})};}
/* ONE ECHO PER CONTEXT, and the two ears. The merger takes the left ear's
   notes on its first input and the right ear's on its second, so the 4 Hz
   between the ears survives to the speakers; it goes to out dry, and through a
   feedback delay (0.31 s, 0.38 fed back, lowpass 2200 Hz, half level) as the
   long soft tail. The loop runs through a lowpass and a gain below one, so it
   dies away on its own. Its own try: a browser that cannot build the echo
   blooms dry rather than going silent. */
function sfxBloomBus(ac,out){
 /* one bus per destination: a press blooms into sndOut and Listen into the
    harmonic master, and each keeps its own echo rather than rebuilding it */
 var Bs=ac.__sfxBloom||(ac.__sfxBloom=[]), B=Bs.filter(function(x){return x.out===out;})[0];
 if(B)return B.bus;
 var bus=ac.createChannelMerger(2); bus.connect(out);
 try{
  var send=ac.createGain(), dl=ac.createDelay(1), lp=ac.createBiquadFilter(), fb=ac.createGain();
  dl.delayTime.value=BLOOM_ECHO_S; lp.type='lowpass'; lp.frequency.value=BLOOM_ECHO_LP; lp.Q.value=0.707;
  fb.gain.value=BLOOM_ECHO_FB; send.gain.value=BLOOM_WET;
  bus.connect(send); send.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(out);
 }catch(e){}
 Bs.push({out:out,bus:bus}); return bus;}
/* RENDER ONE BLOOM onto any context, live or offline, through sfxRender so
   the notes are built by the one renderer, once per ear. out is where it ends,
   which live is sndOut and the gate's offline context is its own destination;
   this function never names the speakers. gain is the Field lift, as for a
   row. Returns the time the last part ends. */
function sfxBloom(ac,out,row,t0,gain,fade){
 var now=ac.currentTime, eL=ac.createGain(), eR=ac.createGain(), held=!!row.held;
 /* a press replaces a press and a held chord replaces a held chord; neither
    ends the other, or a press while Listen is on would silence Listen */
 SFX_BLOOM_LIVE=SFX_BLOOM_LIVE.filter(function(e){
  if(e.ac!==ac||e.end<=now)return false;
  if(!!e.held!==held)return true;
  sfxBloomLet(e,fade>0?fade:BLOOM_FADE);
  SFX_BLOOM_RETIRED++; return false;});
 var e={ac:ac,g:[eL,eR],end:Infinity,held:held};
 if(held){
  /* Listen is the one instrument's chord (ui/instrument.js), let go by its own one gain */
  var c=instrChord(ac,out,row.held,BLOOM_EAR_HZ,row.held.map(function(n,j){return t0+j*HELD_STRUM;}));
  e.g=[c.g]; e.x=c.x; e.osc=c.osc; e.trim=c.trim;
 }else{
  e.x=sndEars(ac,eL,eR,sfxBloomBus(ac,out));
  e.end=Math.max(sfxRender(ac,eL,{parts:row.parts},t0,gain),sfxRender(ac,eR,{parts:row.partsR},t0,gain));}
 SFX_BLOOM_LIVE.push(e);
 return e.end;}
/* let a chord go on a smooth curve, and stop what would otherwise run for ever */
function sfxBloomLet(e,tau){
 var t=e.ac.currentTime;
 try{ e.g.forEach(function(g){g.gain.setTargetAtTime(0,t,tau);}); }catch(x){}
 (e.osc||[]).forEach(function(o){try{o.stop(t+tau*10);}catch(x){}});
 if(e.osc&&e.osc.length)e.osc[e.osc.length-1].onended=function(){e.g.concat(e.x).forEach(function(n){try{n.disconnect();}catch(x){}});};}

/* ============================================================
   THE HELD TONE, 24 December. The owner, on the harmonizer: "Instead of the
   tone playing clean straight all the way through, the tone seems to pulse...
   That seems like a bug." It was. Listen was the press's bloom struck again
   by a timer every 2.6 to 3.1 seconds: each time the old chord fell away in
   about 40 ms while the new one took 220 ms to swell, so every ear dipped
   40 to 60 per cent, 0.32 to 0.38 times a second, and the bloom's echo laid
   a ripple on top at about three a second. tests/harmsteady.js renders it.

   So Listen is held and never struck again. Every note is one oscillator an
   ear, started once and running until a person stops it or picks something
   else. No timer is in the path, so a sleeping tab cannot thin it either.
   Where each note stands, its slow drift and its room are ui/instrument.js.

   THE TIMBRE is the note and three quiet harmonics, exact whole multiples in
   ONE oscillator (a PeriodicWave), so they are locked in phase and cannot
   beat inside an ear. The upper ones fall off on the curve the press's
   lowpass has, 12 dB an octave from HELD_LP. The same wave goes to both ears.
   The right ear is BLOOM_EAR_HZ above the left, as it was.

   NO ECHO. On a steady note an echo is a comb: it raised one ear and cut the
   other by up to four decibels, a different amount at every pitch. The room
   of 26 December does the same, and divides it out note by note.

   LOUDNESS. A quiet ear hears 400 Hz about five decibels weaker than 1000,
   so each note is trimmed by the A weighting curve, against 528 Hz and held
   between HELD_TRIM_LO and HELD_TRIM_HI. A charge share is then heard as the
   share it is.

   CLOSE NOTES. Two notes of one pattern can stand under four hertz apart (881.28 and
   885.01), and in one ear that is a throb and not two notes. Under
   HELD_APART the ear hears one wavering pitch, so the heavier note sounds,
   at its own hertz, and carries the other's share. Twenty is under the
   seven points' own smallest step, 21 (396 to 417), so no point is folded.
   A harmonic that would land HELD_CLEAR or nearer to another note's partial
   is left out for the same reason.
   ============================================================ */
var HELD_W=[1,0.28,0.10,0.04], HELD_LP=2200, HELD_PEAK=0.0592, HELD_IN=0.4, HELD_STRUM=0.08,
    HELD_APART=20, HELD_CLEAR=32, HELD_FIELD=0.92, HELD_REF=528, HELD_TRIM_LO=-3.5, HELD_TRIM_HI=2.5, HELD_MANY=0.12;
/* A weighting in decibels, IEC 61672's own formula */
function sndAdb(f){
 var q=f*f, a=148693636, r=a*q*q/((q+424.36)*Math.sqrt((q+11599.29)*(q+544496.41))*(q+a));
 return 20*Math.log10(r)+2;}
function sndTrim(f){
 var d=Math.max(HELD_TRIM_LO,Math.min(HELD_TRIM_HI,sndAdb(HELD_REF)-sndAdb(f)));
 return Math.pow(10,d/20);}
/* a bloom row's notes as held notes: folded, trimmed, each with the partials
   it may carry. by says which note stands for each one the row named. */
function sfxHeldNotes(notes,rough){
 var kept=[], by={};
 notes.map(function(n,i){return {f:n.f,share:n.share,i:i};})
  .sort(function(a,b){return b.share-a.share||a.i-b.i;}).forEach(function(n){
   var near=kept.filter(function(k){return Math.abs(k.f-n.f)<HELD_APART;})
    .sort(function(a,b){return Math.abs(a.f-n.f)-Math.abs(b.f-n.f);})[0];
   if(near){near.share+=n.share; by[n.f]=near.f;}
   else{kept.push(n); by[n.f]=n.f;}});
 kept.sort(function(a,b){return a.i-b.i;});
 var taken=kept.map(function(n){return {f:n.f,n:n};}), many=Math.pow(kept.length,HELD_MANY);
 kept.forEach(function(n){n.w=[1,0,0,0]; n.pk=HELD_PEAK*n.share*many*sndTrim(n.f);});
 /* THE FIELD'S VOICING, 31 December: rough is one less the person's CQ, and
    only the field scope carries it. At 0 the note is all but a bare sine; at 1
    its upper harmonics are two to four times HELD_W, a steady reedy edge and
    no pulse. A pick has none and keeps HELD_W. */
 var up=typeof rough==='number'?[1,0.3+1.7*rough,0.2+2.8*rough,4*rough]:[1,1,1,1];
 for(var k=2;k<=HELD_W.length;k++)kept.forEach(function(n){
  var f=n.f*k;
  if(taken.some(function(t){return t.n!==n&&Math.abs(t.f-f)<=HELD_CLEAR;}))return;
  taken.push({f:f,n:n}); n.w[k-1]=HELD_W[k-1]*up[k-1]/Math.sqrt(1+Math.pow(f/HELD_LP,4));});
 /* the added harmonics change the colour and not the peak: a note brighter
    than HELD_W gives back what its partials add. HELD_FIELD holds the field's
    few heavy notes under the press's 0.1 ceiling, measured over the roster */
 var sum=function(a){return a.reduce(function(x,y){return x+y;},0);}, plain=sum(HELD_W);
 if(typeof rough==='number')kept.forEach(function(n){n.pk*=HELD_FIELD*Math.min(1,plain/sum(n.w));});
 return {notes:kept, by:by};}
/* ============================================================
   HEADPHONES OR SPEAKERS, 24 December. The two ears are BLOOM_EAR_HZ apart
   on purpose, and on headphones the two tones meet only inside the head. On
   speakers they meet in the air first and cancel and add four times a
   second, the note itself all the way to nothing. That is physics and not a fault in the
   file, and a page can rarely see which one a person is using.

   So there is a choice (the ring beside Listen, ui/insharm.js), and one case
   that needs none: an output with a single channel adds the two ears itself.
   For speakers both sides carry the left ear's tone, with SPK_DEPTH of the
   right ear's mixed in. The same four hertz is still in the air, as a six
   per cent breath instead of a full stop and start. On headphones nothing
   about this runs: the crossings are zero. The six is the sound seat's pick.
   A device setting like the pulse, because the speakers belong to the device.
   ============================================================ */
var SPK_DEPTH=0.06, SPK_TAU=0.08;
function sndOneEar(ac){
 try{ var c=ac||(typeof BED_AC!=='undefined'?BED_AC:null); return !!c&&c.destination.maxChannelCount===1; }catch(e){ return false; }}
/* what the person chose, and until they choose, what the browser can name. It
   names its outputs only where a person has already let this page use the
   microphone, and nothing here asks. Of the names, only an Apple computer's
   own speakers are believed, because macOS renames that output the moment
   headphones go in; Windows says Speakers either way, and a wrong guess would
   take the split from somebody wearing headphones. */
var SND_NAMED=false;
function sndSpk(ac){
 if(sndOneEar(ac))return true;
 var v=typeof devGet==='function'?devGet('speakers'):null;
 return typeof v==='boolean'?v:SND_NAMED;}
function sndNamedSpk(list){
 var out=(list||[]).filter(function(d){return d&&d.kind==='audiooutput';}),
     d=out.filter(function(x){return x.deviceId==='default';})[0]||(out.length===1?out[0]:null);
 return !!d&&/\b(MacBook( Pro| Air)?|iMac( Pro)?|Mac (mini|Studio|Pro)|Studio Display) Speakers?\b/.test(d.label||'');}
function sndLook(){
 var m=typeof navigator!=='undefined'?navigator.mediaDevices:null;
 if(!m||typeof m.enumerateDevices!=='function')return Promise.resolve(SND_NAMED);
 return m.enumerateDevices().then(function(l){
  var on=sndNamedSpk(l);
  if(on!==SND_NAMED){ SND_NAMED=on; sndEarsRemix(); }
  return on;}).catch(function(){return SND_NAMED;});}
try{ if(navigator.mediaDevices&&navigator.mediaDevices.addEventListener)navigator.mediaDevices.addEventListener('devicechange',function(){
 sndLook().then(function(){ if(typeof insSpkPaint==='function')insSpkPaint(); }); }); }catch(e){}
/* the two shares of a speaker sum to one, so it is never louder than an ear */
function sndEarMix(spk){ var d=SPK_DEPTH; return spk?[1-d,1-d,d,d]:[1,0,0,1]; }
/* four gains, left to left, left to right, right to left, right to right */
function sndEars(ac,eL,eR,bus){
 return sndEarMix(sndSpk(ac)).map(function(v,i){
  var g=ac.createGain(); g.gain.setValueAtTime(0,ac.currentTime);
  /* born at its level: what feeds it is itself born at zero */
  g.gain.linearRampToValueAtTime(v,ac.currentTime+0.001);
  (i<2?eL:eR).connect(g);
  /* a merger, or a note's own left and right (ui/instrument.js) */
  if(Array.isArray(bus))g.connect(bus[i%2]); else g.connect(bus,0,i%2);
  return g;});}
function sndEarsRemix(){
 var beds=BED_RETIRING.concat(BED_TAIL?[BED_TAIL.b]:[],BED?[BED]:[]);
 SFX_BLOOM_LIVE.concat(beds).forEach(function(e){
  var spk=sndSpk(e.ac), m=sndEarMix(spk);
  (e.x||[]).forEach(function(g,i){try{g.gain.setTargetAtTime(m[i%4],e.ac.currentTime,SPK_TAU);}catch(x){}});
  (e.trim||[]).forEach(function(f){try{f(spk);}catch(x){}});});}
function sndSpkSet(on){
 var r=(typeof devSet==='function')?devSet('speakers',!!on):{ok:false,err:'NoStore'};
 sndEarsRemix();
 return r.ok;}
/* A point arrival uses the existing atmospheric hover budget. The span is
   REGISTER_LO to REGISTER_HI and not the seven seats' 396 to 963, because the
   four field anchors carry tones past both ends since 4 December. Unassigned
   or groups over eight distinct carriers remain silent rather than invent a pitch. */
var SONIFY_HOVER_LAST=new Map();
function sonifyPoint(reading){
 if(!reading)return false;
 var members=reading.members||[reading],hz=[];
 if(!members.length||members.some(function(r){return !r||!Number.isFinite(r.hz)||r.hz<REGISTER_LO||r.hz>REGISTER_HI;}))return false;
 members.forEach(function(r){if(hz.indexOf(r.hz)<0)hz.push(r.hz);});
 if(hz.length>8)return false;
 var now=Date.now(), key=reading.key;
 if(now-(SONIFY_HOVER_LAST.get(key)||-1e9)<ATM_HOVER_EACH)return false;
 var played=atmPlay('hover',{registers:hz,reading:reading},true);
 if(played){SONIFY_HOVER_LAST.set(key,now);if(SONIFY_HOVER_LAST.size>256)SONIFY_HOVER_LAST.delete(SONIFY_HOVER_LAST.keys().next().value);}
 return played;
}

/* One short presentation event, published only after a registered row was
   successfully scheduled on a running context. Existing visual readings
   remain when audio is unavailable/off or reduced motion is requested. The
   performance clock is a scheduling estimate, not measured speaker latency. */
var SONIFY_VISUAL=null, SONIFY_SEQUENCE=0;
function sonifyPublish(reading,start,duration){
 var key=reading&&(reading.visualKey||reading.key);
 if(typeof key!=='string'||!Number.isFinite(start)||!Number.isFinite(duration)||duration<=0)return;
 SONIFY_VISUAL={key:key,start:start,duration:duration,seq:++SONIFY_SEQUENCE};
}
function sonifyPulse(key,now){
 if((typeof REDUCED!=='undefined'&&REDUCED)||!SONIFY_VISUAL)return 0;
 return sonifyEnvelope(SONIFY_VISUAL,key,now===undefined?performance.now():now);
}
/* SVG is rendered separately from canvas; flash the existing hit target
   without changing its geometry, data, pointer bounds or permanent style. */
var SONIFY_FLASHED=0;
function sonifyFlash(el,key){
 var e=SONIFY_VISUAL;
 if(!e||e.seq===SONIFY_FLASHED||e.key!==key||!el||!el.animate||
    (typeof REDUCED!=='undefined'&&REDUCED))return false;
 var delay=e.start-performance.now(), left=e.duration+Math.min(0,delay);
 if(left<=0)return false;
 SONIFY_FLASHED=e.seq;
 el.animate([{filter:'brightness(1)'},{filter:'brightness(1.45)',offset:.3},{filter:'brightness(1)'}],
  {duration:left,delay:Math.max(0,delay),easing:'linear'});
 return true;
}
