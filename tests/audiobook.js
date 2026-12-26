#!/usr/bin/env node
/* Audiobook release regression: controls, default Marin, mode persistence,
   binaural mix, and voice passed to the existing server endpoint. No real API call. */
const path=require('path');
const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'..');
const SRC='file://'+path.resolve(process.env.AUDIOBOOK_HTML||path.join(ROOT,'source.html'));
const CHROME=process.env.CHROME||chromium.executablePath();
(async()=>{
 const browser=await chromium.launch({executablePath:CHROME}); require('./intro.js').pressFilm(browser);
 let fail=0, pass=0;
 for(const width of [390,1600]){
  const page=await browser.newPage({viewport:{width,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0);
   // The Release controls are offered only when this fixture has releasable charge.
   CHARGES.forEach(c=>{S.charge[c]=7;});
   if(!CURP.ui)CURP.ui={};
   CURP.ui.voice=true; CURP.ui.tone=false;
   delete CURP.ui.voiceName; delete CURP.ui.releaseMode;
   relPick(compute().carrying.slice(0,1).map(n=>n.i));
   const a=document.getElementById('relvoicepick'),m=document.getElementById('relplaymode');
   if(!a||!m)return {error:'release voice and mode selects missing'};
   const initial={voice:a.value,mode:m.value,on:relVoiceWanted()};
   a.value='cedar';a.dispatchEvent(new Event('change',{bubbles:true}));
   const chosen=relVoiceName();
   // Guided and Audiobook both permit independent acoustic playback.
   document.getElementById('reltone')?.click();
   const guided={voice:relVoiceWanted(),tone:relToneOn()};
   const mode=document.getElementById('relplaymode');
   mode.value='listen';mode.dispatchEvent(new Event('change',{bubbles:true}));
   const listen={voice:relVoiceWanted(),tone:relToneOn(),mode:CURP.ui.releaseMode,
     spacing:relStepSec({kind:'pass',text:'I let go.'}),guidedSpacing:relSpace()};
   const old=authCall;let body=null;
   window.authCall=function(method,url,payload){body=payload;return Promise.resolve({ok:false,status:503});};
   await authVoice('A short release line.','list');
   window.authCall=old;
   const selected=body&&body.voice, style=body&&body.style;
   /* Harmonic only, 13 December ("Get rid of linear, keep harmonic"): the
      Frequency model select is gone and the register reads harmonic always */
   if(document.getElementById('relregister'))return {error:'Frequency model select still offered'};
   const vol=document.getElementById('reltonevolume'),narr=document.getElementById('relvoicevolume');
   if(!vol||!narr)return {error:'Volume controls missing'};
   vol.value='40';vol.dispatchEvent(new Event('change',{bubbles:true}));
   narr.value='70';narr.dispatchEvent(new Event('change',{bubbles:true}));
   const copy=JSON.parse(JSON.stringify(CURP));
   const round=validateProfile(copy),ui=round.profile&&round.profile.ui;
   const persisted=!!(round.ok&&ui&&ui.voiceName==='cedar'&&ui.releaseMode==='listen'&&ui.toneVolume===.4&&ui.voiceVolume===.7&&ui.voice&&ui.tone);
   const models=relRegisterMode()==='harmonic'&&NODES.some(n=>releaseRegister(n,'linear').hz!==releaseRegister(n,'harmonic').hz);
   // Every independent toggle combination is reachable in setup in both modes.
   // Audiobook's live walker still pauses when narration is disabled.
   const matrix={};
   const click=id=>{const e=document.getElementById(id);if(!e)throw Error('missing '+id);e.click();};
   for(const mode of ['listen','guided']){
    const el=document.getElementById('relplaymode');
    el.value=mode;el.dispatchEvent(new Event('change',{bubbles:true}));
    const choices=[];
    const read=()=>[relVoiceWanted(),relToneOn()].map(Number).join('');
    choices.push(read());click('relvoice');choices.push(read());
    click('reltone');choices.push(read());click('relvoice');choices.push(read());
    click('reltone');choices.push(read());matrix[mode]=choices;
   }
   // The live run carries no settings, 13 December: "once I've already had my
   // settings set, when I go to run it, I don't want to see more settings."
   // Pause and End stay on screen at the tap floor.
   const playback=document.getElementById('relplaymode');
   playback.value='listen';playback.dispatchEvent(new Event('change',{bubbles:true}));
   const oldSay=window.speakStudio,oldWarm=window.studioWarm;
   let calls=0;
   window.speakStudio=function(){calls++;return true;};
   window.studioWarm=function(){};
   let stable=false,layout=null;
   try{
    click('relgo');click('relbegin');
    /* the observer test stands before a first release (tests/firsttests.js owns it) */
    var fts=document.querySelector('#ft [data-fta="skip"]');if(fts)fts.click();
    const snapshot=()=>JSON.stringify([RUN.phase,RUN.line,RUN.idx,RUN.pass,RUN.tok,calls,CURP.meter]);
    const before=snapshot();
    const gone=['relvoice','relvoicepick','relplaymode','relregister','reltone','reltonevolume','relvoicevolume','rellv','relrestsw'];
    stable=calls>0&&snapshot()===before&&relRegisterMode()==='harmonic'
     &&!document.querySelector('#rel .rel-sws')&&gone.every(id=>!document.getElementById(id));
    const ids=['relpause','relstop'];
    layout=ids.map(id=>{
     const e=document.getElementById(id);
     if(!e)return {id,ok:false};
     const rect=e.getBoundingClientRect(),label=e.getAttribute('aria-label')||
      Array.from(e.labels||[]).map(l=>l.querySelector('span')?.textContent||l.textContent).join(' ');
     return {id,label,ok:rect.width>0&&rect.height>0&&rect.left>=-1&&rect.right<=innerWidth+1&&!!label.trim()};
    });
   }finally{relClose();window.speakStudio=oldSay;window.studioWarm=oldWarm;}
   return {initial,chosen,guided,listen,selected,style,persisted,models,matrix,stable,layout};
  });
  const success=!result.error&&result.initial.voice==='marin'&&result.initial.mode==='guided'&&
   result.initial.on===true&&result.chosen==='cedar'&&result.guided.voice===true&&
   result.guided.tone===true&&result.listen.voice===true&&result.listen.tone===true&&
   result.listen.mode==='listen'&&result.listen.spacing<result.listen.guidedSpacing&&
   result.selected==='cedar'&&result.style==='list'&&result.persisted&&result.models&&
   ['listen','guided'].every(mode=>result.matrix[mode].join(',')==='11,01,00,10,11')&&
   result.stable&&result.layout.every(x=>x.ok);
  console.log((success?'ok':'FAIL')+' audiobook '+width+'px '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }

 // An existing bed must recover its context after suspension, not create a second bed.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  await page.evaluate(()=>{
   const press=document.createElement('button');
   press.id='bed-resume-test';press.textContent='Test audio';
   press.style.cssText='position:fixed;top:0;left:0;z-index:2147483647';
   press.onclick=()=>{loadP(0);CURP.ui.toneVolume=0;bedFollow(396,6,.05,.2);};
   document.body.appendChild(press);
  });
  await page.locator('#bed-resume-test').click();
  const result=await page.evaluate(async()=>{
   if(!BED||!BED_AC)return {error:'no bed'};
   const original=BED,ac=BED_AC,delay=ms=>new Promise(r=>setTimeout(r,ms));
   try{
    await Promise.race([ac.resume(),delay(2000)]);
    if(ac.state!=='running')return {error:'context never started'};
    await ac.suspend();
    const before=ac.currentTime,suspended=ac.state;
    bedFollow(396,6,.05,.2);
    for(let i=0;i<20&&ac.state!=='running';i++)await delay(50);
    await delay(100);
    return {suspended,after:ac.state,clockDelta:ac.currentTime-before,sameBed:BED===original,sameContext:BED_AC===ac};
   }finally{bedStop(.05);await ac.close();}
  });
  const success=!result.error&&result.suspended==='suspended'&&result.after==='running'&&result.clockDelta>0&&result.sameBed&&result.sameContext;
  console.log((success?'ok':'FAIL')+' acoustic context suspension recovery '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }

 // Measure actual stereo output through the product's acoustic bus.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0); CURP.ui.toneVolume=1;
   const sr=48000, ac=new OfflineAudioContext(2,sr*3,sr);
   const n=NODES.find(n=>{
    const a=releaseRegister(n,'linear'),b=releaseRegister(n,'harmonic');
    return a&&b&&a.hz&&b.hz&&Math.abs(a.hz-b.hz)>2;
   });
   if(!n)return {error:'No distinct register fixture'};
   const a=releaseRegister(n,'linear').hz,b=releaseRegister(n,'harmonic').hz;
   const peak=(v,start,end)=>{
    let p=0;for(let i=Math.ceil(start*sr);i<Math.floor(end*sr);i++)p=Math.max(p,Math.abs(v[i]));
    return p;
   };
   const freq=(v,start,end)=>{
    let crossings=0;for(let i=Math.ceil(start*sr)+1;i<Math.floor(end*sr);i++)
     if(v[i-1]<=0&&v[i]>0)crossings++;
    return crossings/(end-start);
   };
   try{
    bedOn(ac,ac.destination,a,BED_THETA,BED_GAIN,.05);
    const changes=[
     [.30,()=>{bedOff(4);bedOn(ac,ac.destination,b,BED_ALPHA,BED_GAIN,.05);}],
     [.32,()=>{bedOff(4);bedOn(ac,ac.destination,b,BED_ALPHA,BED_GAIN,.05);}],
     [.90,()=>bedVolume(.4)],
     [1.45,()=>bedVolume(0)],
     [2.00,()=>bedOff(.2)]
    ];
    const pending=changes.map(([t,fn])=>ac.suspend(t).then(()=>{fn();return ac.resume();}));
    const out=await ac.startRendering();await Promise.all(pending);
    const l=out.getChannelData(0),r=out.getChannelData(1);
    return {a,b,full:[peak(l,.15,.25),peak(r,.15,.25)],
     transition:[peak(l,.25,.85),peak(r,.25,.85)],
     reduced:[peak(l,1.15,1.35),peak(r,1.15,1.35)],
     muted:[peak(l,1.75,1.95),peak(r,1.75,1.95)],
     ended:[peak(l,2.5,2.9),peak(r,2.5,2.9)],
     pitches:[freq(l,.6,.85),freq(r,.6,.85)],gain:BED_GAIN,beat:BED_ALPHA};
   }finally{BED=null;BED_TAIL=null;}
  });
  const success=!result.error&&result.full.every(v=>Math.abs(v-result.gain)<.0002)&&
   result.transition.every(v=>v<=result.gain+.0002)&&
   result.reduced.every(v=>Math.abs(v-result.gain*.4)<.0002)&&
   result.muted.every(v=>v<.00001)&&result.ended.every(v=>v===0)&&
   Math.abs(result.pitches[0]-(result.b-result.beat/2))<5&&
   Math.abs(result.pitches[1]-(result.b+result.beat/2))<5;
  console.log((success?'ok':'FAIL')+' acoustic stereo output, rapid restart, register retarget and mute '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }

 // A pause or tone-off starts a fade, but the volume slider is still live.
 // Measure that old bed, then two rapid retirements, with no provider calls.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0);CURP.ui.toneVolume=1;
   const sr=48000;
   const peak=(v,s,e)=>{let p=0;for(let i=Math.ceil(s*sr);i<Math.floor(e*sr);i++)p=Math.max(p,Math.abs(v[i]));return p;};
   const run=async(rapid,mute=true)=>{
    const ac=new OfflineAudioContext(2,sr*3,sr);
    bedOn(ac,ac.destination,seatHz('Root'),BED_THETA,BED_GAIN,.05);
    let retiredAtMute=0;
    const changes=rapid?[
     [.30,()=>{bedOff(4);bedOn(ac,ac.destination,seatHz('Sacral'),BED_THETA,BED_GAIN,.05);}],
     [.32,()=>{bedOff(4);bedOn(ac,ac.destination,seatHz('Solar'),BED_THETA,BED_GAIN,.05);}],
     [.33,()=>{if(mute)bedVolume(0);retiredAtMute=typeof BED_RETIRING==='undefined'?0:BED_RETIRING.length;}],
     [.80,()=>bedOff(.2)]
    ]:[[.30,()=>bedOff(4)],[.50,()=>bedVolume(0)]];
    const pending=changes.map(([t,fn])=>ac.suspend(t).then(()=>{fn();return ac.resume();}));
    const out=await ac.startRendering();await Promise.all(pending);
    const v=[out.getChannelData(0),out.getChannelData(1)];
    const r={before:v.map(x=>peak(x,.15,.25)),after:v.map(x=>peak(x,1,1.2)),
     transition:v.map(x=>peak(x,.25,.50)),live:v.map(x=>peak(x,.64,.75)),
     retiredAtMute,remaining:typeof BED_RETIRING==='undefined'?-1:BED_RETIRING.length};
    BED=null;BED_TAIL=null;
    if(typeof BED_RETIRING!=='undefined')BED_RETIRING=[];
    return r;
   };
   const descriptor=Object.getOwnPropertyDescriptor(AudioParam.prototype,'cancelAndHoldAtTime');
   try{
    const ordinary=await run(false),rapid=await run(true),unmuted=await run(true,false);
    Object.defineProperty(AudioParam.prototype,'cancelAndHoldAtTime',{value:undefined,configurable:true});
    const fallback=await run(true),fallbackUnmuted=await run(true,false);
    return {ordinary,rapid,unmuted,fallback,fallbackUnmuted,gain:BED_GAIN};
   }finally{
    if(descriptor)Object.defineProperty(AudioParam.prototype,'cancelAndHoldAtTime',descriptor);
    else delete AudioParam.prototype.cancelAndHoldAtTime;
    BED=null;BED_TAIL=null;if(typeof BED_RETIRING!=='undefined')BED_RETIRING=[];
   }
  });
  const success=result.ordinary.before.every(v=>Math.abs(v-result.gain)<.0002)&&
   result.ordinary.after.every(v=>v<.00001)&&
   [result.rapid,result.unmuted,result.fallback,result.fallbackUnmuted].every(r=>
    r.retiredAtMute===2&&r.remaining===0&&r.transition.every(v=>v<=result.gain+.0002))&&
   [result.rapid,result.fallback].every(r=>r.live.every(v=>v<.00001)&&r.after.every(v=>v<.00001))&&
   [result.unmuted,result.fallbackUnmuted].every(r=>r.live.every(v=>Math.abs(v-result.gain)<.0002));
  console.log((success?'ok':'FAIL')+' acoustic fade-tail volume and retiring-bed cleanup '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }

 // A future glide must not change the preceding beat. Retarget the glide
 // while it is sounding, and measure both ears before and after that press.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0);CURP.ui.toneVolume=1;
   const sr=48000,ac=new OfflineAudioContext(2,sr*4,sr),root=seatHz('Root'),heart=seatHz('Heart');
   function freq(x,s,e){
    let first=-1,last=-1,n=0;
    for(let i=Math.floor(s*sr)+1;i<e*sr;i++)if(x[i-1]<0&&x[i]>=0){
     const t=i-1-x[i-1]/(x[i]-x[i-1]);if(first<0)first=t;last=t;n++;
    }
    return (n-1)*sr/(last-first);
   }
   try{
    bedOn(ac,ac.destination,root,BED_THETA,BED_GAIN,.05);
    bedTo(root,BED_ALPHA,1,1);
    let anchor=null;
    const change=ac.suspend(1.5).then(()=>{
     bedTo(heart,BED_THETA,1);
     anchor=BED.glide.from.slice();return ac.resume();
    });
    const out=await ac.startRendering();await change;
    const l=out.getChannelData(0),r=out.getChannelData(1);
    const read=(s,e)=>[freq(l,s,e),freq(r,s,e)];
    return {root,heart,theta:BED_THETA,alpha:BED_ALPHA,anchor,
     before:read(.2,.8),approach:read(1.45,1.49),depart:read(1.51,1.55),after:read(2.7,3.4)};
   }finally{BED=null;BED_TAIL=null;}
  });
  const close=(a,b,tol)=>Math.abs(a-b)<tol;
  const mid=(result.theta+result.alpha)/2;
  const success=!!result.anchor&&result.before.every((v,i)=>close(v,result.root+(i-.5)*result.theta,.02))&&
   result.anchor.every((v,i)=>close(v,result.root+(i-.5)*mid,.02))&&
   result.approach.every((v,i)=>close(v,result.anchor[i],.2))&&
   result.depart.every((v,i)=>close(v,result.anchor[i],12))&&
   result.after.every((v,i)=>close(v,result.heart+(i-.5)*result.theta,.02));
  console.log((success?'ok':'FAIL')+' acoustic scheduled and interrupted glide '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // Audio failure must pause Audiobook rather than silently complete a Release.
 // The next Play press retries the identical step, never a new release record.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0);
   CHARGES.forEach(c=>{S.charge[c]=7;});
   CURP.ui.voice=true;CURP.ui.tone=false;CURP.ui.releaseMode='listen';
   relPick(compute().carrying.slice(0,1).map(n=>n.i));
   const start=document.getElementById('relgo');
   if(!start)return {error:'Release button missing'};
   const oldSay=window.speakStudio,oldWarm=window.studioWarm;
   let attempts=0;
   window.studioWarm=function(){};
   window.speakStudio=function(text,rate,style,onend,onfail){
    attempts++;
    setTimeout(()=>onfail(502),0);return true;
   };
   start.click();document.getElementById('relbegin').click();var fts=document.querySelector('#ft [data-fta="skip"]');if(fts)fts.click();
   await new Promise(r=>setTimeout(r,80));
   const before={paused:RUN.paused,phase:RUN.phase,line:RUN.line,
    idx:RUN.idx,pass:RUN.pass,attempts,studioLost:RUN.studioLost};
   window.speakStudio=function(text,rate,style,onend,onfail){
    attempts++;
    setTimeout(()=>onend(10000,10000),25);return true;
   };
   const play=document.getElementById('relpause');
   if(play)play.click();
   // the walker holds one beat of silence after a spoken line, 13 December
   await new Promise(r=>setTimeout(r,500+REL_GAP_S*1000+REL_GX_MS)); // a guided line eases out first
   const after={paused:RUN.paused,phase:RUN.phase,line:RUN.line,
    idx:RUN.idx,pass:RUN.pass,attempts,studioLost:RUN.studioLost};
   relClose();
   window.speakStudio=oldSay;window.studioWarm=oldWarm;
   return {before,after,play:!!play};
  });
  const success=!result.error&&result.play&&result.before.paused===true&&
   result.before.studioLost===true&&result.before.phase==='opening'&&
   result.before.idx===0&&result.before.line===0&&result.before.pass===0&&
   result.after.paused===false&&result.after.attempts>result.before.attempts&&
   (result.after.line>result.before.line||result.after.phase!==result.before.phase);
  console.log((success?'ok':'FAIL')+' audiobook narration failure and retry '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // If the narrator stalls without calling back, the fallback timer must pause,
 // not complete a line that was never spoken. Run the real scheduled callback.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(()=>{
   loadP(0);
   CHARGES.forEach(c=>{S.charge[c]=7;});
   CURP.ui.voice=true; CURP.ui.tone=false; CURP.ui.releaseMode='listen';
   relPick(compute().carrying.slice(0,1).map(n=>n.i));
   const start=document.getElementById('relgo');
   if(!start)return {error:'Release button missing'};
   const oldSay=window.speakStudio,oldWarm=window.studioWarm,oldTimeout=window.setTimeout;
   window.speakStudio=function(){return true;};
   window.studioWarm=function(){};
   start.click();document.getElementById('relbegin').click();var fts=document.querySelector('#ft [data-fta="skip"]');if(fts)fts.click();
   RUN.phase='opening';RUN.line=0;RUN.paused=false;
   let held=null;
   window.setTimeout=function(fn,ms,...args){
    if(ms>=9000&&!held){held=()=>fn(...args);return 987654321;}
    return oldTimeout(fn,ms,...args);
   };
   relStep();
   window.setTimeout=oldTimeout;
   const before={phase:RUN.phase,line:RUN.line,idx:RUN.idx,pass:RUN.pass,paused:RUN.paused};
   if(held)held();
   const after={phase:RUN.phase,line:RUN.line,idx:RUN.idx,pass:RUN.pass,paused:RUN.paused};
   window.speakStudio=oldSay;window.studioWarm=oldWarm;relClose();
   return {before,after,held:!!held};
  });
  const success=!result.error&&result.held&&result.before.paused===false&&
   result.after.paused===true&&result.after.phase===result.before.phase&&
   result.after.line===result.before.line&&result.after.idx===result.before.idx&&
   result.after.pass===result.before.pass;
  console.log((success?'ok':'FAIL')+' audiobook stalled speech timeout '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // A rejected network promise must produce exactly one audio failure callback.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   const old=window.authVoice,unhandled=[];
   const track=e=>{unhandled.push(String(e.reason));e.preventDefault();};
   window.addEventListener('unhandledrejection',track);
   window.authVoice=()=>Promise.reject(new Error('test network rejection'));
   let failures=0,completed=0;
   const started=speakStudio('Private network rejection fixture.',1,'list',
    ()=>{completed++;},()=>{failures++;});
   await new Promise(r=>setTimeout(r,90));
   window.authVoice=old;
   window.removeEventListener('unhandledrejection',track);
   speakStop();
   return {started,failures,completed,unhandled};
  });
  const success=result.started&&result.failures===1&&result.completed===0&&
   result.unhandled.length===0;
  console.log((success?'ok':'FAIL')+' audiobook rejected network promise '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // A near-instant audio completion must not credit a line in Audiobook mode.
 // Play retries that same line rather than advancing the release cursor.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0);
   CHARGES.forEach(c=>{S.charge[c]=7;});
   CURP.ui.voice=true;CURP.ui.tone=false;CURP.ui.releaseMode='listen';
   relPick(compute().carrying.slice(0,1).map(n=>n.i));
   const oldSay=window.speakStudio,oldWarm=window.studioWarm;
   let attempts=0;
   window.studioWarm=function(){};
   window.speakStudio=function(text,rate,style,onend,onfail){
    attempts++;setTimeout(()=>onend(10000,1),0);return true;
   };
   try{
    document.getElementById('relgo').click();document.getElementById('relbegin').click();var fts=document.querySelector('#ft [data-fta="skip"]');if(fts)fts.click();
    await new Promise(r=>setTimeout(r,75));
    const before={paused:RUN.paused,phase:RUN.phase,line:RUN.line,
     idx:RUN.idx,pass:RUN.pass,attempts};
    window.speakStudio=function(text,rate,style,onend,onfail){
     attempts++;setTimeout(()=>onend(10000,10000),0);return true;
    };
    const button=document.getElementById('relpause');
    if(button)button.click();
    await new Promise(r=>setTimeout(r,500+REL_GAP_S*1000+REL_GX_MS)); // a guided line eases out first
    const after={paused:RUN.paused,phase:RUN.phase,line:RUN.line,
     idx:RUN.idx,pass:RUN.pass,attempts};
    return {before,after,play:!!button};
   }finally{
    relClose();
    window.speakStudio=oldSay;window.studioWarm=oldWarm;
   }
  });
  const success=result.play&&result.before.paused===true&&
   result.before.phase==='opening'&&result.before.line===0&&
   result.before.idx===0&&result.before.pass===0&&
   result.after.attempts>result.before.attempts&&
   (result.after.phase!==result.before.phase||result.after.line>result.before.line);
  console.log((success?'ok':'FAIL')+' audiobook short media after long request holds cursor '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // In-flight requests share one synthesis, cached speech is isolated by voice,
 // and a failed request can be retried. The words are synthetic test fixtures.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0);
   const original=window.authVoice, originalName=CURP.ui.voiceName;
   const text='Audiobook cache isolation fixture.';
   const calls=[];
   let shared=false, cached=false, otherVoice=false, rejected=false, retried=false;
   try{
    window.authVoice=(line,style,voice)=>{
     calls.push({line,style,voice});
     return new Promise(resolve=>setTimeout(()=>
      resolve({ok:true,blob:new Blob(['synthetic'],{type:'audio/mpeg'})}),20));
    };
    CURP.ui.voiceName='marin';
    const pair=await Promise.all([studioAsk(text,'list'),studioAsk(text,'list')]);
    shared=pair[0].ok&&pair[1].ok&&pair[0].blob===pair[1].blob&&calls.length===1;
    await studioAsk(text,'list');
    cached=calls.length===1;
    CURP.ui.voiceName='cedar';
    const alternate=await studioAsk(text,'list');
    otherVoice=alternate.ok&&calls.length===2&&calls[0].voice==='marin'&&
     calls[1].voice==='cedar'&&alternate.blob!==pair[0].blob;
    let attempts=0;
    window.authVoice=()=>{
     attempts++;
     return attempts===1?Promise.reject(new Error('synthetic transient failure')):
      Promise.resolve({ok:true,blob:new Blob(['retry'],{type:'audio/mpeg'})});
    };
    const retryText='Audiobook failed cache request fixture.';
    try{await studioAsk(retryText,'frame');}catch(e){rejected=true;}
    const done=await studioAsk(retryText,'frame');
    retried=done.ok&&attempts===2;
   }finally{
    window.authVoice=original;
    if(originalName===undefined)delete CURP.ui.voiceName;
    else CURP.ui.voiceName=originalName;
   }
   return {shared,cached,otherVoice,rejected,retried,calls:calls.length};
  });
  const success=result.shared&&result.cached&&result.otherVoice&&
   result.rejected&&result.retried&&result.calls===2;
  console.log((success?'ok':'FAIL')+' audiobook voice cache isolation and retry '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // A browser pause is a failure; intentional cancellation and late callbacks are silent.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   const oldAudio=window.Audio,oldAuth=window.authVoice;
   let el=null,failed=0,completed=0,played=null;
   window.authVoice=()=>Promise.resolve({ok:true,blob:new Blob(['fixture'],{type:'audio/mpeg'})});
   window.Audio=function(){
    el=this;this.currentTime=0;this.ended=false;this.playbackRate=1;
    this.play=()=>{if(this.onplaying)this.onplaying();return Promise.resolve();};
    this.pause=()=>{if(this.onpause)this.onpause();};
   };
   const tick=()=>new Promise(r=>setTimeout(r,20));
   const end=(ms,media)=>{completed++;played=media;};
   const fail=()=>{failed++;};
   try{
    speakStudio('Synthetic interruption fixture A.',1,'list',end,fail);
    await tick();el.onpause();
    const interrupted=failed===1&&completed===0&&STUDIO.el===null;
    speakStudio('Synthetic interruption fixture B.',1,'list',end,fail);
    await tick();const late=el.onended;speakStop();late();
    const cancelled=failed===1&&completed===0&&STUDIO.el===null;
    speakStudio('Synthetic media duration fixture.',2,'list',end,fail);
    await tick();el.currentTime=1.8;el.ended=true;el.onended();
    return {interrupted,cancelled,failed,completed,played};
   }finally{speakStop();window.Audio=oldAudio;window.authVoice=oldAuth;}
  });
  const success=result.interrupted&&result.cancelled&&result.failed===1&&
   result.completed===1&&Math.abs(result.played-1000)<0.001;
  console.log((success?'ok':'FAIL')+' audiobook media duration, interruption and cancellation '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 // A new profile or session cannot replay, refill or clear an earlier cache.
 {
  const page=await browser.newPage({viewport:{width:390,height:960}});
  await page.goto(SRC,{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
  await page.waitForTimeout(800); // the press that skips the opening film eats a click for 700ms
  const result=await page.evaluate(async()=>{
   loadP(0); authForget();
   const oldAuth=window.authVoice,oldAudio=window.Audio;
   const session=authSession(), originalProfile=CURP;
   const text='Synthetic identity cache fixture.';
   const pending=[]; let calls=0,el=null,ended=0,failed=0;
   const reply=label=>({ok:true,blob:new Blob([label],{type:'audio/mpeg'})});
   window.authVoice=()=>{calls++;return new Promise(resolve=>pending.push(resolve));};
   window.Audio=function(){
    el=this;this.currentTime=0;this.ended=false;this.playbackRate=1;
    this.play=()=>{if(this.onplaying)this.onplaying();return Promise.resolve();};
    this.pause=()=>{if(this.onpause)this.onpause();};
   };
   const tick=()=>new Promise(r=>setTimeout(r,20));
   try{
    const a=studioAsk(text,'list'); pending.shift()(reply('guest'));
    const guest=await a;
    authKeep({token:'fixture-session-a',email:'fixture-a@example.invalid',accountId:'fixture-a'});
    const purgedOnSignIn=Object.keys(STUDIO_KEEP).length===0;
    const b=studioAsk(text,'list'); pending.shift()(reply('account-a'));
    const account=await b;
    const accountSeparate=guest.blob!==account.blob&&calls===2;
    const stale=studioAsk('Synthetic pending fixture.','frame');
    const resolveStale=pending.shift();
    authForget();
    const fresh=studioAsk('Synthetic pending fixture.','frame');
    const resolveFresh=pending.shift();
    resolveStale(reply('old'));
    const refused=await stale;
    const dedup=studioAsk('Synthetic pending fixture.','frame')===fresh;
    resolveFresh(reply('new'));
    const current=await fresh;
    const staleRefused=!refused.ok&&dedup&&await current.blob.text()==='new'&&calls===4;
    // Exercise the actual profile host path, including leaving and returning.
    loadP(1);
    const profilePurged=Object.keys(STUDIO_KEEP).length===0;
    loadP(0);
    const back=studioAsk(text,'list'); pending.shift()(reply('returned'));
    const returned=await back;
    const profileSeparate=profilePurged&&returned.blob!==guest.blob&&calls===5;
    CHARGES.forEach(c=>{S.charge[c]=7;});
    relPick(compute().carrying.slice(0,1).map(n=>n.i));
    const wasOpen=RUN.open, beforeMeter=JSON.stringify(CURP.meter);
    speakStudio(text,1,'list',()=>ended++,()=>failed++);
    await tick();
    const oldEnd=el&&el.onended;
    authKeep({token:'fixture-session-b',email:'fixture-b@example.invalid',accountId:'fixture-b'});
    if(oldEnd)oldEnd();
    const stopped=!!oldEnd&&STUDIO.el===null&&STUDIO.url===''&&ended===0&&failed===0;
    const runClosed=wasOpen&&!RUN.open&&JSON.stringify(CURP.meter)===beforeMeter;
    return {purgedOnSignIn,accountSeparate,staleRefused,profileSeparate,stopped,runClosed,calls};
   }finally{
    speakStop();window.authVoice=oldAuth;window.Audio=oldAudio;
    if(CURP!==originalProfile)loadP(0);
    authKeep(session);
   }
  });
  const success=result.purgedOnSignIn&&result.accountSeparate&&result.staleRefused&&
   result.profileSeparate&&result.stopped&&result.runClosed&&result.calls===5;
  console.log((success?'ok':'FAIL')+' audiobook identity cache and late audio isolation '+JSON.stringify(result));
  if(success)pass++;else fail++;
  await page.close();
 }
 await browser.close();
 console.log('===== '+pass+' passed, '+fail+' failed =====');
 if(fail)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1);});
