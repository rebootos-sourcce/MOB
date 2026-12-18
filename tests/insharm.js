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
  out.field=sonifyScope(null,r,'linear'); out.fieldN=out.field.carriers.length;
  return out;});
 ok(S.parent&&S.fieldN>0,'the roster gives a parent and a charged field to listen to, '+JSON.stringify({p:S.parent,f:S.fieldN}));
 /* the page-side instruments */
 await pg.evaluate(()=>{
  window.__follow=sel=>insHarmFollow(sel,window.__r);
  window.__tap=()=>{ if(window.__an)return; const ac=BED_AC; window.__an=ac.createAnalyser(); window.__an.fftSize=2048; SND_DUCK.node.connect(window.__an); };
  /* rms and the largest sample to sample step, over ms of real output */
  window.__meter=ms=>new Promise(res=>{ const a=window.__an, buf=new Float32Array(a.fftSize); let s=0,n=0,step=0,pk=0;
   const t0=performance.now(); (function tick(){ a.getFloatTimeDomainData(buf);
    for(let i=0;i<buf.length;i++){ s+=buf[i]*buf[i]; n++; const v=Math.abs(buf[i]); if(v>pk)pk=v; if(i&&Math.abs(buf[i]-buf[i-1])>step)step=Math.abs(buf[i]-buf[i-1]); }
    if(performance.now()-t0<ms)setTimeout(tick,30); else res({rms:Math.sqrt(s/n),step,pk}); })(); }); });
 const st=()=>pg.evaluate(()=>insHarmState());
 const fig=()=>pg.evaluate(()=>{ const e=document.getElementById('insharmhz'); return e?{t:e.textContent,h:e.hidden,vis:getComputedStyle(e).display!=='none',lab:document.getElementById('insharm').getAttribute('aria-label')}:null; });
 /* the field's figure by hand, not by the module: the charged seats' anchors,
    each weighted by its seat's charge, then the mean weighted by power */
 const fieldFig=()=>pg.evaluate(()=>{ const r=window.__r, sc=sonifyScope(null,r,sonifyMode()), by={};
  r.seats.forEach(s=>{const p=PMBANDS.find(x=>x.b===s.seat); if(p)by[p.k]=s.weight;});
  let tw=0; sc.carriers.forEach(c=>{tw+=Math.max(0,by[c.id]||0);});
  let t=0,f=0; sc.carriers.forEach(c=>{const l=tw>0?Math.max(0,by[c.id]||0)/tw:1/sc.carriers.length; t+=l*l; f+=c.hz*l*l;});
  return Math.round(f/t)+' Hz'; });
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
 const wantField=S.field.carriers.map(c=>c.hz);
 ok(s1.audio==='playing'&&s1.kind==='field'&&JSON.stringify(s1.hz)===JSON.stringify(wantField)&&s1.shared&&s1.ctx==='running',
  'FIELD: after a press the field hum is the charged seats, one voice each, on the shared running context, '+JSON.stringify({got:s1.hz,want:wantField,audio:s1.audio,ctx:s1.ctx}));
 await pg.evaluate(()=>window.__tap());
 const mField=await meter(800);
 ok(mField.rms>0.0004&&mField.pk<=0.0201,'FIELD: audible but very quiet, rms '+mField.rms.toFixed(5)+' peak '+mField.pk.toFixed(5)+' under the 0.02 ceiling');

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
 /* an oscillator holds its frequency as a 32 bit float, so the engine's tones
    are compared as the oscillator holds them (a register tone like 398.12 is
    not exact in 32 bits; the capped seat anchors were whole numbers and were) */
 const wantP=await pg.evaluate(s=>sonifyScope(s,window.__r,sonifyMode()).carriers.map(c=>Math.fround(c.hz)),S.parent);
 ok(is.st.iso&&is.pressed==='true'&&is2.kind==='group'&&JSON.stringify(is2.hz)===JSON.stringify(wantP)&&is2.retiring===0,
  'ISOLATE: on, a parent picked plays only its composite, its children\'s tones together, '+JSON.stringify({kind:is2.kind,hz:is2.hz,want:wantP,p:is.pressed}));
 /* THE FIGURE, 18 December, his words: "I can see the hertz change with the
    selection in the insight panel." On, the figure beside the button is the
    composite of the voices actually sounding: a picked parent's voices share
    the level evenly, so its figure is their plain mean */
 const fg1=await fig(), meanP=is2.hz.reduce((a,b)=>a+b,0)/is2.hz.length, fF=await fieldFig();
 ok(fg1&&!fg1.h&&fg1.vis&&fg1.t===Math.round(meanP)+' Hz'&&fg1.lab==='Harmonic, '+Math.round(meanP)+' hertz',
  'FIGURE: a parent picked, the button reads the composite of its own sounding tones, and says it, '+JSON.stringify({fig:fg1,want:Math.round(meanP)}));
 ok(fg1.t!==fF,'FIGURE: and it is not the field\'s figure, so the number moves with the pick, '+JSON.stringify({pick:fg1.t,field:fF}));
 await pg.click('#insharm'); await pg.waitForTimeout(100);
 const offSay=await pg.evaluate(()=>(document.getElementById('status')||{}).textContent||'');
 await pg.waitForTimeout(3400);
 const offd=await pg.evaluate(say=>({st:insHarmState(),pressed:document.getElementById('insharm').getAttribute('aria-pressed'),say}),offSay);
 ok(offd.pressed==='false'&&offd.st.voices===0&&offd.st.audio==='off'&&/off/.test(offd.say),'OFF: pressed again it is off, nothing sounding, and says so, '+JSON.stringify({a:offd.st.audio,v:offd.st.voices,say:offd.say}));
 const fgOff=await fig();
 ok(!fgOff.h&&fgOff.t===fF,'FIGURE: off, the button reads the whole field, which is what a press starts, '+JSON.stringify({fig:fgOff.t,field:fF}));
 await pg.click('#insharm'); await pg.waitForTimeout(3500);
 const back=await pg.evaluate(()=>({st:insHarmState(),pressed:document.getElementById('insharm').getAttribute('aria-pressed')}));
 ok(!back.st.iso&&back.pressed==='true'&&back.st.kind==='field'&&back.st.key===s1.key&&back.st.audio==='playing',
  'ON: pressed on with a parent still picked, it starts on the whole field, '+JSON.stringify({kind:back.st.kind,p:back.pressed,a:back.st.audio}));
 await pg.evaluate(()=>{ insHarmFollow(null,window.__r); insHarmIsolate(true); }); await pg.waitForTimeout(3500);
 await pg.evaluate(()=>{window.__rec=true;});
 /* SCOPE: a change crossfades */
 const k=await pg.evaluate(s=>{ insHarmFollow(s,window.__r); return insHarmState(); },S.addr);
 ok(k.kind==='address'&&k.voices===1&&k.retiring>=1,'SCOPE: an address crossfades in at once, its one voice up and the field voices retiring, '+JSON.stringify({kind:k.kind,v:k.voices,ret:k.retiring}));
 const mx=await meter(2400);
 await pg.waitForTimeout(1500);
 const k2=await st();
 const addrHz=await pg.evaluate(s=>releaseRegister(BY[s.i],sonifyMode()).hz,S.addr);
 ok(k2.retiring===0&&JSON.stringify(k2.hz)===JSON.stringify([Math.fround(addrHz)]),'SCOPE: the old voices have been stopped and released, and the address tone is the one sounding, '+JSON.stringify({ret:k2.retiring,hz:k2.hz,addrHz}));
 const fgA=await fig();
 ok(fgA.t===Math.round(addrHz)+' Hz','FIGURE: one address picked, the button reads that one tone, '+JSON.stringify({fig:fgA.t,addrHz}));
 /* a seat, a parent, the second address: each is its own key, and the same hz is kept, not restarted */
 const seatHz=await pg.evaluate(()=>seatHz('Heart'));
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.seat); await pg.waitForTimeout(3500);
 const k3=await st(); ok(k3.kind==='seat'&&JSON.stringify(k3.hz)===JSON.stringify([seatHz]),'SCOPE: a point sounds its seat anchor, '+JSON.stringify(k3.hz));
 await pg.evaluate(s=>insHarmFollow(s,window.__r),S.parent); await pg.waitForTimeout(3500);
 const k4=await st(), want4=await pg.evaluate(s=>sonifyScope(s,window.__r,sonifyMode()).carriers.map(c=>Math.fround(c.hz)),S.parent);
 /* EVERY TONE, 18 December, his words: "Play every tone." The parent here is
    the roster's biggest, and it sounds every distinct tone of its leaves */
 const leaves4=await pg.evaluate(s=>{ const o=insFind(window.__r,s.kind,s.nm);
  return [...new Set(sonifyPatternIds(o).map(i=>releaseRegister(BY[i],sonifyMode()).hz).filter(h=>h!=null))].sort((a,b)=>a-b).map(h=>Math.fround(h)); },S.parent);
 ok(k4.kind==='group'&&JSON.stringify(k4.hz)===JSON.stringify(want4)&&JSON.stringify(k4.hz)===JSON.stringify(leaves4)&&k4.retiring===0,
  'SCOPE: a parent sounds every distinct tone of its leaves, '+k4.hz.length+' of them, '+JSON.stringify({got:k4.hz.length,leaves:leaves4.length}));
 ok(k4.hz.length>8,'SCOPE: and the parent tried is one the old cap of eight would have cut, '+k4.hz.length);
 /* a carrier shared by two scopes keeps its oscillator */
 const share=await pg.evaluate(()=>{ const r=window.__r;
  const f=sonifyScope(null,r,'linear'); const hz=f.carriers[0].id;
  const seat=PMBANDS.find(p=>p.k===hz); return seat?{kind:'seat',nm:seat.b}:null; });
 await pg.evaluate(()=>insHarmFollow(null,window.__r)); await pg.waitForTimeout(3500);
 const oa=(await cnt()).osc, sf=await st();
 await pg.evaluate(s=>insHarmFollow(s,window.__r),share); await pg.waitForTimeout(100);
 const ob=(await cnt()).osc;
 ok(share&&sf.hz.length>=1&&ob===oa,'SCOPE: moving from the field to one of its own seats creates no oscillator, the shared tone is kept, '+(ob-oa));

 /* CLICKS: no one-step gain, and the output never steps more than a sine this quiet can */
 const steps=await pg.evaluate(()=>window.__steps.slice());
 ok(steps.length===0,'CLICKS: no gain was ever set to a non zero value in one step, linear ramps or by .value, '+JSON.stringify(steps.slice(0,5)));
 const maxStep=2*Math.PI*1200/44100*0.02;
 ok(mx.step<=maxStep*1.5,'CLICKS: through a crossfade the output never stepped more than a quiet sine can, '+mx.step.toFixed(5)+' against '+(maxStep*1.5).toFixed(5));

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
 const mFull=await meter(500);
 await pg.evaluate(()=>{ relAudioSet('toneVolume',0.5); bedVolume(0.5); }); await pg.waitForTimeout(800);
 const mHalf=await meter(500);
 ok(mHalf.rms<mFull.rms*0.6&&mHalf.rms>mFull.rms*0.4,'VOLUME: the acoustic volume multiplies it, '+mFull.rms.toFixed(5)+' to '+mHalf.rms.toFixed(5));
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
 const pf2=await st(), want2=await pg.evaluate(()=>sonifyScope(null,computeSeen(),sonifyMode()).carriers.map(c=>c.hz));
 ok(pf2.audio==='playing'&&want2.length>0&&JSON.stringify(pf2.hz)===JSON.stringify(want2)&&(await meter(400)).rms>0.0004,
  'PROFILE: then to Lance 100, his own field sounds with no reload, '+JSON.stringify({got:pf2.hz,want:want2,a:pf2.audio}));
 await pg.selectOption('#psel',String(await pg.evaluate(()=>PERSON('Lance 15')))); await pg.waitForTimeout(3500);
 const pf3=await st();
 ok(pf3.audio==='playing'&&JSON.stringify(pf3.hz)===JSON.stringify(wantField)&&pf3.retiring===0,'PROFILE: and back to Lance 15, his seven again, '+JSON.stringify(pf3.hz));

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
  await pg.evaluate(t=>setTab(TAB[t]),t); await pg.waitForTimeout(4000);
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
