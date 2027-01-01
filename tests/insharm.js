#!/usr/bin/env node
/* ============================================================
   THE SELECTION HARMONIC, IN A REAL BROWSER. 4 December, slice C of the
   Insight Panel brief (R21 to R25). ui/insharm.js.

   env NODE_PATH=$(npm root -g) node tests/insharm.js
   INSHARM_HTML=file   runs against another build, for checking the checker

   WHAT IT HOLDS, read off a real AudioContext and a real analyser tapped on the
   output stage, not off what the module says it did:

     FIRST   nothing plays, and no context is opened, before a trusted press;
             the state says waiting and never claims playing
     FIELD   after a press the field hum is the engine's own scope, one voice
             per carrier, on the one shared context
     SAME    the same focus again restarts nothing: no new oscillator
     SCOPE   a change of focus crossfades: the old voices fade and are stopped
             and released, the new ones rise, a tone in both keeps its oscillator
     CLICKS  no gain is ever set to a non zero value in one step, and the output
             never steps more than a sine of that level can
     DUCK    ducked, the output falls under half; a scope that changed while it
             was down is the one that comes back; and it comes back
     GATES   Quiet, the interface sound switch, a release run and a release bed
             each silence it, and clearing them brings it back
     VOLUME  the person's acoustic volume multiplies it
     MODE    harmonic only, 13 December: the dead ui.harmonic field changes
             nothing, whatever it holds
     CLEAR   clearing the focus is the field hum again
     PROFILE a profile switch through the picker carries the new person's
             reading to the hum: a blank goes silent, the next field sounds
     ONE     one AudioContext for the whole page, and it is the shared one

   Checked against the build from before this change first, the standing rule:
   run with INSHARM_HTML at the main build it fails the first thing it reads,
   by name.
   ============================================================ */
'use strict';
const fs=require('fs'), path=require('path');
const {chromium}=require('playwright');
const SEED=require('./seed.js');
const SRC=process.env.INSHARM_HTML?path.resolve(process.env.INSHARM_HTML):path.resolve(__dirname,'..','source.html');
const CHROME=process.env.CHROME||require('playwright').chromium.executablePath();
const booted=pg=>pg.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
const PERSON_FN=`window.PERSON=function(nm){
 for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm===nm)return i;
 throw new Error(nm+' is not in the roster any more');};`;
/* count contexts and oscillators, and record every gain automation call a
   gain makes, so a step can be found by name */
const COUNT=`(function(){
 window.__ctxs=0; window.__osc=0; window.__steps=[]; window.__rec=false;
 var B=window.BaseAudioContext||window.AudioContext;
 var co=B.prototype.createOscillator; B.prototype.createOscillator=function(){window.__osc++;return co.apply(this,arguments);};
 var cg=B.prototype.createGain;
 B.prototype.createGain=function(){
  var g=cg.apply(this,arguments), p=g.gain, sv=p.setValueAtTime;
  p.setValueAtTime=function(v,t){ if(window.__rec&&v!==0)window.__steps.push('setValueAtTime '+v); return sv.apply(p,arguments); };
  var lr=p.linearRampToValueAtTime;
  p.linearRampToValueAtTime=function(v,t){ if(window.__rec)window.__steps.push('linearRamp '+v); return lr.apply(p,arguments); };
  var vd=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(p),'value');
  try{ Object.defineProperty(p,'value',{get:function(){return vd.get.call(p);},set:function(v){ if(window.__rec&&!/sndOut/.test(new Error().stack))window.__steps.push('value= '+v); vd.set.call(p,v); }}); }catch(e){}
  return g; };
 var AC=window.AudioContext;
 if(AC){ window.AudioContext=function(o){ window.__ctxs++; return new AC(o); }; window.AudioContext.prototype=AC.prototype; }})();`;

async function gate(browser,file,ok){
 const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
 await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
 await ctx.addInitScript(PERSON_FN); await ctx.addInitScript(COUNT);
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
 await pg.goto('file://'+file+'?dev=1',{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(800);
 await pg.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
 await pg.evaluate(()=>{ loadP(PERSON('Lance 15')); setTab(TAB.FIELD); rdClose(); render();
  CURP.ui.sfxoff=false; CURP.ui.quiet=false; SFX_SESSION=true; window.__r=computeSeen(); });
 await pg.waitForTimeout(300);
 const have=await pg.evaluate(()=>typeof insHarmFollow==='function'&&typeof insHarmDuck==='function'&&typeof insHarmState==='function');
 ok(have,'FIRST: insHarmFollow, insHarmDuck and insHarmState exist in the build');
 /* a module global of this file's own once shadowed the engine's HARM table and
    broke the Insight reading's lookups; no global of this file may take a name the engine holds */
 ok(await pg.evaluate(()=>Array.isArray(HARM)&&HARM.length>0&&typeof INSH==='object'),'FIRST: the engine\'s own HARM table is still the table, the module keeps its state under another name');
 if(!have)return ctx.close();
 /* a selection of each shape, picked from the real reading */
 const S=await pg.evaluate(()=>{
  const r=window.__r, out={};
  const big=['sups','hys','cxs','sabs'].map(k=>(r[k]||[]).map(o=>({kind:{sups:'sup',hys:'hy',cxs:'cx',sabs:'sab'}[k],nm:o.nm}))).flat();
  out.parent=big.find(s=>sonifyScope(s,r,'linear').kind==='group'&&sonifyScope(s,r,'linear').carriers.length>1);
  const n=NODES.find(x=>x.b==='Heart'&&x.i<100);
  out.addr={kind:'addr',i:n.i}; out.addr2={kind:'addr',i:NODES.find(x=>x.b==='Root').i};
  out.seat={kind:'seat',nm:'Heart'};
  out.field=sonifyScope(null,r,sonifyMode()); out.fieldN=out.field.carriers.length;
  return out;});
 ok(S.parent&&S.fieldN>0,'the roster gives a parent and a charged field to listen to, '+JSON.stringify({p:S.parent,f:S.fieldN}));
 /* the page-side instruments */
 await pg.evaluate(()=>{
  window.__follow=sel=>insHarmFollow(sel,window.__r);
  window.__tap=()=>{ if(window.__an)return; const ac=BED_AC; window.__an=ac.createAnalyser(); window.__an.fftSize=2048;
   /* 24 December: ONE EAR. An analyser adds the two channels, and the ears are 4 Hz apart, so the sum throbs four times a
      second in the meter where no ear hears it. On a loaded machine the 30 ms reads drift into step with it and a held
      tone at half volume read 0.767 of itself. The left channel alone is what the left ear gets. */
   const sp=ac.createChannelSplitter(2); SND_DUCK.node.connect(sp); sp.connect(window.__an,0);
   /* 26 December: each note has its own left and right and the room colors each side differently, so how loud a tone
      is is both ears together, as power. A second meter on the right ear. */
   window.__an2=ac.createAnalyser(); window.__an2.fftSize=2048; sp.connect(window.__an2,1); };
  /* rms and the largest sample to sample step, over ms of real output */
  window.__meter=ms=>new Promise(res=>{ const a=window.__an, buf=new Float32Array(a.fftSize); let s=0,n=0,step=0,pk=0;
   const buf2=new Float32Array(a.fftSize);
   const t0=performance.now(); (function tick(){ a.getFloatTimeDomainData(buf); window.__an2.getFloatTimeDomainData(buf2);
    for(let i=0;i<buf2.length;i++)s+=buf2[i]*buf2[i];
    for(let i=0;i<buf.length;i++){ s+=buf[i]*buf[i]; n++; const v=Math.abs(buf[i]); if(v>pk)pk=v; if(i&&Math.abs(buf[i]-buf[i-1])>step)step=Math.abs(buf[i]-buf[i-1]); }
    if(performance.now()-t0<ms)setTimeout(tick,30); else res({rms:Math.sqrt(s/n),step,pk}); })(); }); });
 const st=()=>pg.evaluate(()=>insHarmState());
 const cnt=()=>pg.evaluate(()=>({ctx:window.__ctxs,osc:window.__osc}));
 const meter=ms=>pg.evaluate(ms=>window.__meter(ms),ms);

 /* FIRST: nothing before a trusted press */
 const c0=await cnt();
 await pg.evaluate(()=>window.__follow(null));
 await pg.waitForTimeout(500);
 const s0=await st(), c1=await cnt();
 ok(s0.audio==='off'&&s0.voices===0&&c1.ctx===c0.ctx&&c1.osc===c0.osc,
  'FIRST: on arrival the harmonic is off, nothing sounds and no context is opened, '+JSON.stringify({s0,c0,c1}));
 /* a script click is not a press */
 await pg.evaluate(()=>document.body.click()); await pg.waitForTimeout(200);
 ok((await st()).voices===0,'FIRST: a script click is not a press either');
 /* OFF ON EVERY ARRIVAL, 13 December, his words: "I want you to go to the
    screen and it to be off." A real press on the Field itself is not the
    harmonic's button, and on the build before this it started the hum */
 await pg.mouse.click(800,500); await pg.waitForTimeout(1500);
 const sOff=await st();
 ok(sOff.voices===0&&sOff.audio==='off'&&await pg.evaluate(()=>document.getElementById('insharm').getAttribute('aria-pressed'))==='false',
  'ARRIVAL: a real press on the Field does not start the hum, only its own button does, '+JSON.stringify({a:sOff.audio,v:sOff.voices,why:sOff.why}));

 /* FIELD: the harmonic's own button, pressed for real, then the field hum */
 /* the press also sounds the interface's own click, whose ramps are not this
    module's, so CLICKS starts counting after it */
 await pg.click('#insharm'); await pg.waitForTimeout(60);
 await pg.evaluate(()=>{window.__rec=true;}); await pg.waitForTimeout(1740);
 const s1=await st();
 /* RE-RULED 31 December, the owner: every person played the same tones. The field is the heaviest few places, at
    the register the release setting names, so it is asked in that mode and read as the context holds it */
 const wantField=await pg.evaluate(()=>sonifyScope(null,window.__r,sonifyMode()).carriers.map(c=>Math.fround(c.hz)));
 ok(s1.audio==='playing'&&s1.kind==='field'&&JSON.stringify(s1.hz)===JSON.stringify(wantField)&&s1.shared&&s1.ctx==='running',
  'FIELD: after a press the field hum is the heaviest places, one voice each, on the shared running context, '+JSON.stringify({got:s1.hz,want:wantField,audio:s1.audio,ctx:s1.ctx}));
 await pg.evaluate(()=>window.__tap());
 const mField=await meter(800);
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover. Listen is the bloom (sfxBloom) now, not the hum's oscillators. */
 ok(mField.rms>0.0004&&mField.pk<=0.1,'FIELD: audible and soft, rms '+mField.rms.toFixed(5)+' peak '+mField.pk.toFixed(5)+' under the bloom\'s 0.1 ceiling (and far under -1 dBFS)');

 /* SAME: the same focus again restarts nothing */
 const o0=(await cnt()).osc;
 for(let i=0;i<5;i++)await pg.evaluate(()=>window.__follow(null));
 await pg.waitForTimeout(200);
 ok((await cnt()).osc===o0&&(await st()).key===s1.key,'SAME: the same focus five more times creates no oscillator and keeps its key');

 /* AMBIENT AND ISOLATE, OVERRIDDEN IN PART 13 December: the pick isolates
    now and the button is on and off ("When you turn it on, it's already
    playing the full thing. And when you select different stuff, then it
    just plays those registers"). Kept below, the 5 December words: "When I'm on the field page, I
    hear the ambient sounds of all the ones running... If I press the sound
    button, it stops the ambient sound and isolates the sound and plays the
    collective sound, like the parent and its children... down to the
    individual fetter where there is no composite." Unpressed, a pick leaves
    the field hum sounding; the harmonic button, pressed for real, isolates
    the pick's own composite; pressed again it is the field. Everything after
    this runs isolated, so the scope checks below read the pick's own tones. */
 /* a real press on a button also sounds the interface's own click (the
    atmosphere, ui/sound.js), whose ramps are not this module's, so CLICKS
    stops counting across the presses and starts again after */
 await pg.evaluate(()=>{window.__rec=false;});
 const is=await pg.evaluate(s=>{ insHarmFollow(s,window.__r); return {st:insHarmState(),pressed:document.getElementById('insharm').getAttribute('aria-pressed')}; },S.parent);
 await pg.waitForTimeout(3500);
 const is2=await st();
 const wantP=await pg.evaluate(s=>sonifyScope(s,window.__r,sonifyMode()).carriers.map(c=>c.hz),S.parent);
 ok(is.st.iso&&is.pressed==='true'&&is2.kind==='group'&&JSON.stringify(is2.hz)===JSON.stringify(wantP)&&is2.retiring===0,
  'ISOLATE: on, a parent picked plays only its composite, its children\'s tones together, '+JSON.stringify({kind:is2.kind,hz:is2.hz,want:wantP,p:is.pressed}));
 await pg.click('#insharm'); await pg.waitForTimeout(100);
 const offSay=await pg.evaluate(()=>(document.getElementById('status')||{}).textContent||'');
 await pg.waitForTimeout(3400);
 const offd=await pg.evaluate(say=>({st:insHarmState(),pressed:document.getElementById('insharm').getAttribute('aria-pressed'),say}),offSay);
 ok(offd.pressed==='false'&&offd.st.voices===0&&offd.st.audio==='off'&&/off/.test(offd.say),'OFF: pressed again it is off, nothing sounding, and says so, '+JSON.stringify({a:offd.st.audio,v:offd.st.voices,say:offd.say}));
 await pg.click('#insharm'); await pg.waitForTimeout(3500);
 const back=await pg.evaluate(()=>({st:insHarmState(),pressed:document.getElementById('insharm').getAttribute('aria-pressed')}));
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover. Listen plays what was clicked, so on with a parent still picked it plays that parent's own tones, not the whole field. */
 ok(back.st.iso&&back.pressed==='true'&&back.st.kind==='group'&&JSON.stringify(back.st.hz)===JSON.stringify(wantP)&&back.st.audio==='playing',
  'ON: pressed on with a parent still picked, it plays that parent\'s own tones, '+JSON.stringify({kind:back.st.kind,p:back.pressed,a:back.st.audio}));
 await pg.evaluate(()=>{ insHarmFollow(null,window.__r); insHarmIsolate(true); }); await pg.waitForTimeout(3500);
 await pg.evaluate(()=>{window.__rec=true;});
 /* SCOPE: a change crossfades */
 const rb0=await pg.evaluate(()=>SFX_BLOOM_RETIRED);
 const k=await pg.evaluate(s=>{ insHarmFollow(s,window.__r); return insHarmState(); },S.addr);
 const rb1=await pg.evaluate(()=>SFX_BLOOM_RETIRED);
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover. Listen is the bloom (sfxBloom) now, not the hum's oscillators. */
 ok(k.kind==='address'&&k.voices===1&&rb1>rb0,'SCOPE: an address crossfades in at once, its one tone up and the field chord retired on the crossfade, '+JSON.stringify({kind:k.kind,v:k.voices,retired:rb1-rb0}));
 const mx=await meter(2400);
 await pg.waitForTimeout(1500);
 const k2=await st();
 const addrHz=await pg.evaluate(s=>releaseRegister(BY[s.i],sonifyMode()).hz,S.addr);
 ok(k2.retiring===0&&JSON.stringify(k2.hz)===JSON.stringify([Math.fround(addrHz)]),'SCOPE: the old voices have been stopped and released, and the address tone is the one sounding, '+JSON.stringify({ret:k2.retiring,hz:k2.hz,addrHz}));
 /* a seat, a parent, the second address: each is its own key, and the same hz is kept, not restarted */
 const seatHz=await pg.evaluate(()=>seatHz('Heart'));
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.seat); await pg.waitForTimeout(3500);
 const k3=await st(); ok(k3.kind==='seat'&&JSON.stringify(k3.hz)===JSON.stringify([seatHz]),'SCOPE: a point sounds its seat anchor, '+JSON.stringify(k3.hz));
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.parent); await pg.waitForTimeout(3500);
 const k4=await st(), want4=await pg.evaluate(s=>sonifyScope(s,window.__r,sonifyMode()).carriers.map(c=>c.hz),S.parent);
 ok(k4.kind==='group'&&JSON.stringify(k4.hz)===JSON.stringify(want4)&&k4.hz.length<=8&&k4.retiring===0,'SCOPE: a parent sounds the engine\'s own carriers, no more than eight, '+JSON.stringify({got:k4.hz,want:want4}));
 /* a carrier shared by two scopes keeps its oscillator */
 const share=await pg.evaluate(()=>({kind:'addr',i:sonifyScope(null,window.__r,sonifyMode()).carriers[0].id}));
 await pg.evaluate(()=>insHarmFollow(null,window.__r)); await pg.waitForTimeout(3500);
 const oa=(await cnt()).osc, sf=await st();
 await pg.evaluate(s=>insHarmFollow(s,window.__r),share); await pg.waitForTimeout(100);
 const ob=(await cnt()).osc;
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover. Listen is the bloom (sfxBloom) now, not the hum's oscillators. */
 const sf2=await st();
 ok(share&&sf.hz.length>=1&&sf2.hz.length===1&&sf.hz.indexOf(sf2.hz[0])>=0,'SCOPE: moving from the field to one of its own places sounds that place\'s tone, the same hertz the field held, '+JSON.stringify({field:sf.hz,place:sf2.hz}));

 /* CLICKS: no one-step gain, and the output never steps more than a sine this quiet can */
 const steps=await pg.evaluate(()=>window.__steps.slice());
 /* CHANGED 21 December, owner ruling: harmonic tones play on Listen after a click, never on hover. Listen is the bloom (sfxBloom) now, not the hum's oscillators. */
 /* a bloom's envelope is a linear ramp up from zero and a hold at the value the ramp reached, so a setValueAtTime of a non zero value is a step only when no ramp arrived there first */
 const stepBad=steps.filter((x,i)=>/^value=/.test(x)||(/^setValueAtTime/.test(x)&&steps.slice(0,i).indexOf('linearRamp '+x.split(' ')[1])<0));
 ok(stepBad.length===0,'CLICKS: no gain was ever set to a non zero value in one step, only ramped to and held, '+JSON.stringify(stepBad.slice(0,5)));
 const maxStep=2*Math.PI*3000/44100*Math.max(mx.pk,0.001);
 ok(mx.step<=maxStep*1.5&&mx.pk<0.891,'CLICKS: through a crossfade the output never stepped more than a sine at the loudest partial can, and peaked under -1 dBFS, '+mx.step.toFixed(5)+' against '+(maxStep*1.5).toFixed(5)+', peak '+mx.pk.toFixed(4));

 /* CLEAR: clearing the focus is the field hum again */
 await pg.evaluate(()=>insHarmFollow(null,window.__r)); await pg.waitForTimeout(3500);
 const k5=await st();
 ok(k5.kind==='field'&&k5.key===s1.key,'CLEAR: clearing focus returns the field hum, the same key as at first');

 /* DUCK */
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.addr); await pg.waitForTimeout(3500);
 const mUp=await meter(500);
 await pg.evaluate(()=>insHarmDuck(true)); await pg.waitForTimeout(900);
 const mDown=await meter(500), sd=await st();
 ok(sd.ducked&&mDown.rms<mUp.rms*0.45,'DUCK: ducked, the output falls under half, '+mUp.rms.toFixed(5)+' to '+mDown.rms.toFixed(5));
 /* the scope changes while it is down */
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.seat); await pg.waitForTimeout(500);
 const sd2=await st(); ok(sd2.ducked&&sd2.kind==='seat','DUCK: a scope that changes while ducked is taken, still ducked');
 await pg.evaluate(()=>insHarmDuck(false)); await pg.waitForTimeout(4200);
 const sr=await st(), mBack=await meter(500);
 ok(!sr.ducked&&sr.kind==='seat'&&sr.key===sd2.key&&sr.retiring===0,'DUCK: restore returns the LATEST scope, the one that changed while it was down, '+sr.key);
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.addr); await pg.waitForTimeout(3500);
 const mAddr=await meter(500);
 ok(mBack.rms>mDown.rms*1.8&&Math.abs(mBack.rms-mAddr.rms)<mAddr.rms*0.5,'DUCK: and the level comes back, '+mDown.rms.toFixed(5)+' to '+mBack.rms.toFixed(5));

 /* GATES */
 await pg.evaluate(()=>{ CURP.ui.quiet=true; }); await pg.waitForTimeout(4200);
 let q=await st(), mq=await meter(400);
 ok(q.why==='quiet'&&q.voices===0&&q.audio==='silent'&&mq.rms<0.00002,'GATES: Quiet silences it, '+JSON.stringify({why:q.why,v:q.voices,rms:mq.rms}));
 await pg.evaluate(()=>{ CURP.ui.quiet=false; }); await pg.waitForTimeout(3500);
 q=await st(); ok(q.audio==='playing'&&q.voices===1,'GATES: and clearing Quiet brings it back without a new focus, '+q.audio);
 await pg.evaluate(()=>{ SFX_SESSION=false; }); await pg.waitForTimeout(4200);
 q=await st(); mq=await meter(400);
 ok(q.why==='off'&&q.voices===0&&mq.rms<0.00002,'GATES: the interface sound switch off silences it, '+q.why);
 await pg.evaluate(()=>{ SFX_SESSION=true; }); await pg.waitForTimeout(3500);
 await pg.evaluate(()=>{ RUN.phase='run'; }); await pg.waitForTimeout(4200);
 q=await st(); mq=await meter(400);
 ok(q.why==='release'&&q.voices===0&&mq.rms<0.00002,'GATES: a release run owns the context and it is silent, '+q.why);
 await pg.evaluate(()=>{ RUN.phase='idle'; }); await pg.waitForTimeout(3500);
 q=await st(); ok(q.audio==='playing','GATES: and when the run is over it returns');
 await pg.evaluate(()=>{ bedOn(BED_AC,sndOut(BED_AC),400,6,0.0001,1); }); await pg.waitForTimeout(4200);
 q=await st(); ok(q.why==='release'&&q.voices===0,'GATES: a release bed sounding holds it silent, '+q.why);
 await pg.evaluate(()=>{ bedOff(0.2); }); await pg.waitForTimeout(3800);
 q=await st(); ok(q.audio==='playing','GATES: and releases it when the bed ends');

 /* VOLUME */
 /* 22 December: this read ONE 500 ms window at full and ONE at half, 800 ms apart, and the ratio sat at 0.394 against
    its 0.4 floor once in five runs. The measure was the noise, not the volume: the hum is still settling (the
    overtones ease to their rest weights over seconds) and the meter reads only a 46 ms analyser window every
    30 ms, so the later window is lower for a reason that has nothing to do with the volume, and its sampled phase
    moves the reading. Now bracketed: full, half, full again, each over 1200 ms, and the half is held against
    the mean of the two fulls, which cancels a steady settle exactly. The floor and the ceiling are untouched. */
 const mFull1=await meter(1200);
 await pg.evaluate(()=>{ relAudioSet('toneVolume',0.5); bedVolume(0.5); }); await pg.waitForTimeout(800);
 const mHalf=await meter(1200);
 await pg.evaluate(()=>{ relAudioSet('toneVolume',1); bedVolume(1); }); await pg.waitForTimeout(800);
 const mFull2=await meter(1200);
 const mFull={rms:(mFull1.rms+mFull2.rms)/2};
 ok(mHalf.rms<mFull.rms*0.6&&mHalf.rms>mFull.rms*0.4,'VOLUME: the acoustic volume multiplies it, '+mFull1.rms.toFixed(5)+' and '+mFull2.rms.toFixed(5)+' to '+mHalf.rms.toFixed(5)+', ratio '+(mHalf.rms/mFull.rms).toFixed(3));
 await pg.evaluate(()=>{ relAudioSet('toneVolume',0); bedVolume(0); }); await pg.waitForTimeout(800);
 ok((await meter(400)).rms<0.00002,'VOLUME: at zero it is silent');
 await pg.evaluate(()=>{ relAudioSet('toneVolume',1); bedVolume(1); }); await pg.waitForTimeout(800);

 /* MODE: HARMONIC ONLY, 13 December. His words: "Get rid of linear, keep
    harmonic." relRegisterMode() (ui/release.js) is hardcoded to 'harmonic'
    now; the Frequency model select is gone and ui.harmonic is a dead field
    that still loads for an old record but nothing a person can press
    writes through it. This used to test that field flipping the tone; it
    now proves the opposite, that the dead field changes nothing. */
 const md=await pg.evaluate(()=>{ const n=NODES.find(x=>x.i<100&&releaseRegister(x,'linear').hz!==releaseRegister(x,'harmonic').hz);
  insHarmFollow({kind:'addr',i:n.i},window.__r); return {i:n.i,lin:releaseRegister(n,'linear').hz,har:releaseRegister(n,'harmonic').hz}; });
 await pg.waitForTimeout(3500);
 const m1=await st();
 const mode1=await pg.evaluate(()=>sonifyMode());
 await pg.evaluate(()=>{ CURP.ui.harmonic=false; }); await pg.waitForTimeout(4200);
 const m2=await st();
 const mode2=await pg.evaluate(()=>sonifyMode());
 await pg.evaluate(()=>{ CURP.ui.harmonic=true; }); await pg.waitForTimeout(3800);
 const m3=await st();
 ok(mode1==='harmonic'&&mode2==='harmonic'
  &&JSON.stringify(m1.hz)===JSON.stringify([Math.fround(md.har)])
  &&JSON.stringify(m2.hz)===JSON.stringify([Math.fround(md.har)])
  &&JSON.stringify(m3.hz)===JSON.stringify([Math.fround(md.har)])
  &&m1.key===m2.key&&m2.key===m3.key&&m2.retiring===0,
  'MODE: harmonic only, the dead ui.harmonic field changes nothing, '+JSON.stringify({md,mode1,mode2,m1:m1.hz,m2:m2.hz,m3:m3.hz}));

 /* PROFILE, 6 December, his words live: "If I switch between profiles, the
    field harmonizer doesn't stop. It plays the same tone." and "I have to
    restart the page for the audio to work." Driven through the real profile
    picker, so the render, railInsight and insFollow carry the switch the way
    a person's does; nothing here calls insHarmFollow. A blank with no reading
    must fall silent, and the next person's field must sound after it without
    a reload. Expected tones are the engine's own field scope for whoever is
    loaded, read after the switch. On the build before the fix the first
    check fails: the blank kept Lance 15's seven tones. */
 await pg.evaluate(()=>{ insHarmIsolate(false); render(); }); await pg.waitForTimeout(3500);
 const pf0=await st();
 ok(pf0.audio==='playing'&&pf0.kind==='field','PROFILE: Lance 15\'s field is sounding before the switch, '+JSON.stringify({a:pf0.audio,k:pf0.kind,v:pf0.voices}));
 await pg.selectOption('#psel',String(await pg.evaluate(()=>PERSON('You')))); await pg.waitForTimeout(4200);
 const pf1=await st(), mBlank=await meter(400);
 ok(pf1.voices===0&&pf1.audio==='silent'&&mBlank.rms<0.00002,'PROFILE: switched to a blank with no reading, the hum stops, '+JSON.stringify({a:pf1.audio,v:pf1.voices,hz:pf1.hz,rms:mBlank.rms}));
 await pg.selectOption('#psel',String(await pg.evaluate(()=>PERSON('Lance 100')))); await pg.waitForTimeout(3500);
 const pf2=await st(), want2=await pg.evaluate(()=>sonifyScope(null,computeSeen(),sonifyMode()).carriers.map(c=>Math.fround(c.hz)));
 ok(pf2.audio==='playing'&&want2.length>0&&JSON.stringify(pf2.hz)===JSON.stringify(want2)&&(await meter(400)).rms>0.0004,
  'PROFILE: then to Lance 100, his own field sounds with no reload, '+JSON.stringify({got:pf2.hz,want:want2,a:pf2.audio}));
 await pg.selectOption('#psel',String(await pg.evaluate(()=>PERSON('Lance 15')))); await pg.waitForTimeout(3500);
 const pf3=await st();
 /* RE-RULED 26 December, the panel starts blank: nothing is picked for a person any more, so coming back to Lance 15 sounds
    his whole field, as the 6 December check first held. None are left over from Lance 100, and none are still retiring. */
 const want3=await pg.evaluate(()=>sonifyScope(null,computeSeen(),sonifyMode()).carriers.map(c=>c.hz));
 ok(pf3.audio==='playing'&&want3.length>0&&JSON.stringify(pf3.hz)===JSON.stringify(want3.map(Math.fround))&&JSON.stringify(pf3.hz)!==JSON.stringify(pf2.hz)&&pf3.retiring===0,'PROFILE: and back to Lance 15, his own whole field sounds, '+JSON.stringify({got:pf3.hz,want:want3,k:pf3.kind}));

 /* TABS, 13 December, his words, a P1: "when you go from screen to screen,
    it remains active." Measured on the build before this: the field's voices
    sounded on every tab. Leaving a screen turns it off, the next screen opens
    off, and the button is drawn only on the Play surfaces. Driven through
    setTab, the route the bar takes. */
 const vis=()=>pg.evaluate(()=>{const b=document.getElementById('insharm'); return !!(b&&b.getClientRects().length&&getComputedStyle(b).display!=='none');});
 ok((await st()).audio==='playing','TABS: on the Field, on and playing before leaving');
 const away=[];
 for(const t of ['STORY','IMPRINTS','SUMMARY','RITUAL','ENERGY','COMPASS','INTAKE','ENERGETICS']){
  await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(200);
  if(await pg.evaluate(()=>document.getElementById('insharm').getAttribute('aria-pressed'))!=='true')await pg.click('#insharm');
  await pg.waitForTimeout(1500);
  const before=await st();
  await pg.evaluate(t=>/* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB[t]),t); await pg.waitForTimeout(4000);
  const s=await st(), m=await meter(300);
  away.push({t,before:before.audio,a:s.audio,v:s.voices,rms:+m.rms.toFixed(6),
   pressed:await pg.evaluate(()=>document.getElementById('insharm').getAttribute('aria-pressed')),shown:await vis()});}
 ok(away.every(x=>x.before==='playing'&&x.a==='off'&&x.v===0&&x.rms<0.00002&&x.pressed==='false'),
  'TABS: turned on on the Field, every other screen opens with it off and silent, '+JSON.stringify(away));
 const play=['ENERGY','COMPASS','INTAKE','ENERGETICS'];
 ok(away.every(x=>x.shown===(play.indexOf(x.t)>=0)),'TABS: the button is drawn on the Play surfaces and nowhere else, '+JSON.stringify(away.map(x=>[x.t,x.shown])));
 await pg.evaluate(()=>setTab(TAB.ENERGY)); await pg.waitForTimeout(300);
 await pg.click('#insharm'); await pg.waitForTimeout(1800);
 const onBody=await st();
 ok(onBody.audio==='playing'&&onBody.kind==='field','TABS: on the Body its own button turns the whole field on again, '+JSON.stringify({a:onBody.audio,k:onBody.kind}));
 await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(4000);
 ok((await st()).audio==='off','TABS: and moving back to the Field it is off again');


 /* LISTEN, 21 December, owner ruling, his words: "whoever had wired in the
    musical tones did it on mouse hover over in the field. If I click on any of
    the dots or click on any of the chains or click on anything that gives off
    a harmonic register, in the right-hand rail, if I click the listen, it
    should play the harmonic tones. Right now it's playing the pulse." Read off
    the synth paths themselves: sfxBloom is the musical voicing, insHarmVoice the
    old hum, sonifyFitting the pulse. A hover starts none of them; a click
    selects and Listen then strikes the bloom with the selection's own
    carriers; a second press stops it; a new selection swaps the chord. */
 await pg.evaluate(()=>{
  window.__L={bloom:[],hum:0,pulse:0,reg:0,field:0};
  const sf=window.sfx; window.sfx=function(n){ if(n==='field'||n==='hover')window.__L.field++; return sf.apply(this,arguments); };
  const b=window.sfxBloom; window.sfxBloom=function(ac,out,row){ window.__L.bloom.push(row.hz.slice()); return b.apply(this,arguments); };
  const h=window.insHarmVoice; window.insHarmVoice=function(){ window.__L.hum++; return h.apply(this,arguments); };
  const p=window.sonifyFitting; window.sonifyFitting=function(){ window.__L.pulse++; return p.apply(this,arguments); };
  const a=window.atmPlay; window.atmPlay=function(k,o){ if(o&&o.registers)window.__L.reg++; return a.apply(this,arguments); };
  window.__Lz=()=>({bloom:window.__L.bloom.length,hum:window.__L.hum,pulse:window.__L.pulse,field:window.__L.field,reg:window.__L.reg,ticks:ATM_PLAYED});
  loadP(PERSON('Lance 15')); setTab(TAB.FIELD); rdClose(); render(); insHarmFollow(null,computeSeen()); });
 await pg.waitForTimeout(600);
 const off0=await st();
 ok(off0.audio==='off','LISTEN: the Field opens with Listen off, '+off0.audio);
 /* HOVER: a real mouse swept over the Field, and over every Chain row, starts no tone and no sound at all */
 const h0=await pg.evaluate(()=>window.__Lz());
 const box=await pg.evaluate(()=>{const c=document.getElementById('cv')||document.querySelector('canvas'); const r=c.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height};});
 for(let j=0;j<14;j++)for(let i=0;i<24;i++){ await pg.mouse.move(box.x+box.w*(i+.5)/24,box.y+box.h*(j+.5)/14); }
 await pg.waitForTimeout(300);
 const hm=await pg.evaluate(()=>window.__Lz());
 const rows=await pg.$$('#inspath .ich-b[data-irsk], #inspath [data-irad]');
 for(const r of rows.slice(0,6)){ try{ await r.hover(); await pg.waitForTimeout(120);}catch(e){} }
 const h1=await pg.evaluate(()=>window.__Lz());
 ok(h1.bloom===h0.bloom&&h1.hum===h0.hum&&h1.field===h0.field&&h1.reg===h0.reg&&hm.field===h0.field&&hm.reg===h0.reg&&hm.bloom===h0.bloom&&h1.ticks===hm.ticks,
  'HOVER: sweeping the mouse over the Field and the Chain rows starts no tone and no sound, '+JSON.stringify({before:h0,after:h1,rows:rows.length}));
 /* CLICK: a real press on a dot makes it the selection; the pill names that selection's register */
 const dot=await pg.evaluate(b=>{ for(let j=0;j<40;j++)for(let i=0;i<60;i++){ const x=b.x+b.w*(i+.5)/60, y=b.y+b.h*(j+.5)/40;
   const h=hitTest(x-b.x,y-b.y); if(h&&h.k==='node'&&h.n&&sonifyScope({kind:'addr',i:h.n.i},computeSeen(),sonifyMode()).carriers.length)return {x,y,i:h.n.i}; } return null; },box);
 ok(!!dot,'CLICK: the Field has a dot with a register to press, '+JSON.stringify(dot));
 const eqHz=(a,b)=>!!a&&JSON.stringify(a.map(Math.fround).sort((x,y)=>x-y))===JSON.stringify(b.map(Math.fround).sort((x,y)=>x-y));
 if(dot){
  await pg.mouse.click(dot.x,dot.y); await pg.waitForTimeout(500);
  const sel=await pg.evaluate(()=>({sel:INSH.latest.sel,label:(document.getElementById('inshz')||{}).textContent,
   want:INSH.latest.sel?sonifyScope(INSH.latest.sel,computeSeen(),sonifyMode()).carriers.map(c=>Math.round(c.hz)):[]}));
  ok(sel.sel&&sel.want.length>0&&sel.label===(sel.want.length===1?sel.want[0]+' Hz':sel.want.length+' tones'),
   'CLICK: pressing a dot makes it the selection and the Listen pill reads its register, '+JSON.stringify(sel));
  /* LISTEN: Listen plays the bloom of exactly that selection, not the hum and not the pulse */
  await pg.evaluate(()=>{window.__L.bloom=[];window.__L.hum=0;window.__L.pulse=0;});
  const l0=await pg.evaluate(()=>window.__Lz());
  await pg.click('#insharm'); await pg.waitForTimeout(700);
  const l1=await pg.evaluate(()=>({z:window.__Lz(),last:window.__L.bloom.slice(-1)[0]||null,want:sonifyScope(INSH.latest.sel,computeSeen(),sonifyMode()).carriers.map(c=>c.hz),a:insHarmState().audio}));
  ok(l1.z.bloom>l0.bloom&&eqHz(l1.last,l1.want)&&l1.z.hum===0&&l1.z.pulse===0&&l1.a==='playing',
   'LISTEN: Listen strikes the harmonic bloom of the selection, its own frequencies, no hum voice and no pulse, '+JSON.stringify({z:l1.z,last:l1.last,want:l1.want,a:l1.a}));
  await pg.evaluate(()=>window.__tap());
  const mL=await meter(1200);
  ok(mL.rms>0.0004&&mL.pk<0.891&&mL.pk<=0.1,'LISTEN: audible, and the peak is '+mL.pk.toFixed(4)+', far under -1 dBFS');
  /* CHANGED 24 December, the owner: "Instead of the tone playing clean straight all the way through, the tone seems to
     pulse... That seems like a bug." This asserted the bug, that the chord is struck again before it dies away. It sustains
     by being held now: nothing is struck again, and the sound a few seconds on is the sound it was (tests/harmsteady.js
     holds the steadiness itself, ear by ear). */
  const n0=await pg.evaluate(()=>window.__L.bloom.length), mA=await meter(1200); await pg.waitForTimeout(3600); const mB=await meter(1200);
  ok(await pg.evaluate(n=>window.__L.bloom.length===n,n0)&&mB.rms>mA.rms*0.85&&mB.rms<mA.rms*1.15,'LISTEN: it sustains, held and never struck again, '+mA.rms.toFixed(5)+' and '+mB.rms.toFixed(5));
  /* SWITCH: a new selection while playing swaps the tones, the old retired on a short crossfade */
  const other=await pg.evaluate(()=>{ const r=computeSeen(), cur=INSH.latest.sel, ch=Math.round(sonifyScope(cur,r,sonifyMode()).carriers[0].hz);
   for(const n of NODES){ if(n.i>=100||(cur&&cur.i===n.i))continue;
    const sc=sonifyScope({kind:'addr',i:n.i},r,sonifyMode()); if(sc.carriers.length===1&&Math.round(sc.carriers[0].hz)!==ch)return {kind:'addr',i:n.i}; } return null; });
  const rs0=await pg.evaluate(()=>SFX_BLOOM_RETIRED);
  await pg.evaluate(o=>insHarmFollow(o,window.__r),other); await pg.waitForTimeout(500);
  const sw=await pg.evaluate(()=>({last:window.__L.bloom.slice(-1)[0],want:sonifyScope(INSH.latest.sel,computeSeen(),sonifyMode()).carriers.map(c=>c.hz),ret:SFX_BLOOM_RETIRED,hum:window.__L.hum}));
  ok(other&&eqHz(sw.last,sw.want)&&sw.ret>rs0&&sw.hum===0,'SWITCH: changing the selection while playing strikes the new tones and retires the old chord, '+JSON.stringify({last:sw.last,want:sw.want,retired:sw.ret-rs0}));
  const mS=await meter(700);
  ok(mS.pk<0.891&&mS.step<=2*Math.PI*3000/44100*Math.max(mS.pk,0.001)*1.5,'SWITCH: the swap does not click or clip, step '+mS.step.toFixed(5)+', peak '+mS.pk.toFixed(4));
  /* STOP: pressed again it stops, smoothly, and says so */
  await pg.click('#insharm'); await pg.waitForTimeout(2200);
  const sp=await st(), mSt=await meter(500), live=await pg.evaluate(()=>({loop:INSH.loop,n:window.__L.bloom.length}));
  await pg.waitForTimeout(3600);
  const live2=await pg.evaluate(()=>window.__L.bloom.length);
  ok(sp.audio==='off'&&sp.voices===0&&mSt.rms<0.0003&&!live.loop&&live2===live.n,'STOP: a second press stops it, the output falls silent and nothing is struck again, '+JSON.stringify({a:sp.audio,rms:mSt.rms,loop:live.loop,n:[live.n,live2]}));
  /* LEAVE: leaving the page stops it */
  await pg.click('#insharm'); await pg.waitForTimeout(900);
  const onAgain=(await st()).audio;
  await pg.evaluate(()=>setTabHeld(TAB.STORY)); await pg.waitForTimeout(2200);
  const lv=await st(), mLv=await meter(400), n3=await pg.evaluate(()=>window.__L.bloom.length);
  await pg.waitForTimeout(3600);
  ok(onAgain==='playing'&&lv.audio==='off'&&mLv.rms<0.0003&&(await pg.evaluate(()=>window.__L.bloom.length))===n3,'LEAVE: leaving the page stops Listen and nothing is struck after, '+JSON.stringify({on:onAgain,a:lv.audio,rms:mLv.rms}));
  await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(500);
 }
 /* PROFILES: the same press, select, listen, stop on the worked examples and on a second roster profile */
 for(const nm of ['Sofia','Ana','Lance 100']){
  const ix=await pg.evaluate(n=>{ for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm===n)return i; return -1; },nm);
  if(ix<0){ ok(false,'PROFILE LISTEN: '+nm+' is in the roster'); continue; }
  await pg.evaluate(i=>{ loadP(i); setTab(TAB.FIELD); render(); },ix); await pg.waitForTimeout(500);
  const pick=await pg.evaluate(()=>{ const r=computeSeen(); for(const n of NODES){ if(n.i>=100)continue; const sc=sonifyScope({kind:'addr',i:n.i},r,sonifyMode()); if(sc.carriers.length)return {kind:'addr',i:n.i}; } return null; });
  if(!pick){ ok(false,'PROFILE LISTEN: '+nm+' has an address with a register'); continue; }
  await pg.evaluate(p=>{ window.__L.bloom=[]; insHarmFollow(p,computeSeen()); },pick);
  if(!(await pg.evaluate(()=>INSH.on)))await pg.click('#insharm'); await pg.waitForTimeout(700);
  const r1=await pg.evaluate(()=>({last:window.__L.bloom.slice(-1)[0]||null,want:sonifyScope(INSH.latest.sel,computeSeen(),sonifyMode()).carriers.map(c=>c.hz),hum:window.__L.hum,a:insHarmState().audio}));
  await pg.click('#insharm'); await pg.waitForTimeout(1800); const r2=await st();
  ok(eqHz(r1.last,r1.want)&&r1.a==='playing'&&r1.hum===0&&r2.audio==='off','PROFILE LISTEN: '+nm+' select, Listen plays that selection\'s bloom, a second press stops, '+JSON.stringify({last:r1.last,want:r1.want,a:r1.a,after:r2.audio}));
 }
 /* ONE */
 const cf=await cnt();
 ok(cf.ctx===1,'ONE: one AudioContext for the whole page, '+cf.ctx);
 await pg.evaluate(()=>insHarmStop()); await pg.waitForTimeout(4000);
 const se=await st(); ok(se.voices===0&&se.retiring===0&&se.audio==='off','STOP: stopped, nothing left sounding or retiring, '+JSON.stringify({v:se.voices,r:se.retiring}));
 ok(errs.length===0,'no page errors, '+errs.join(' | '));
 await ctx.close();}

module.exports={gate};
if(require.main===module){
 let P=0,F=0; const ok=(c,m)=>{ if(c){P++;console.log('  ok   '+m);}else{F++;console.log('  FAIL '+m);} };
 (async()=>{
  const browser=await chromium.launch({executablePath:CHROME});
  try{ require('./net.js').guardBrowser(browser); }catch(e){}
  console.log('\n=== the selection harmonic ===');
  try{ await gate(browser,SRC,ok); }catch(e){ F++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+P+' passed, '+F+' failed =====');
  process.exit(F?1:0);})();}
