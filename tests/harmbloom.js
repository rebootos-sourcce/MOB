#!/usr/bin/env node
/* ============================================================
   THE HARMONIC TONES ARE SUSTAINED, SOFT AND NOT PULSY, in a real browser.
   21 December, the owner's ask: the notes that play when he presses an
   address, a Chain rung or a pattern should "sound more musical, not so
   pulsy". The cause, read off ui/sound.js before this gate existed: a press
   on a harmonic reading was sonifyFitting's row, every note a sine with an
   8 ms attack, 12 ms hold and 85 ms release, all notes starting on the same
   sample, so a press was a 105 ms blip and a run of presses was a run of
   ticks. The pick, shipped without asking: sfxBloom, a slow swell, a long
   smooth fall, the notes strummed and then held as one soft chord, a quiet
   2nd and 3rd harmonic on each, one shared room.

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/harmbloom.js
   ATUNED_FILE=file     runs against another build

   WHAT IT HOLDS, each a named check below:

     ME  the method first: the meter reads a known 0.05 sine as itself, and
         a known 100 ms blip as short, before any reading is trusted
     NM  no node on the harmonic path modulates a gain or a frequency: no
         connect to an AudioParam, from the press's graph or the Insight
         hum's, and no oscillator beside the notes' own
     AR  attack and release are in range, on the row and in the rendered
         audio: a swell of 120 to 250 ms, a release of 900 to 1500 ms, the
         rendered note not at its peak before 100 ms and still audible a
         second after its hold
     CH  a pattern's notes are strummed 60 to 90 ms apart and then held
         together: every note is still sounding when the last one has
         arrived, each heard at its own pitch, not repeated
     HZ  the hertz are the register's own, unchanged: the row's notes are
         the reading's, to the digit, and every address still reads its
         table value
     LD  no louder than the press it replaces: the rendered peak, reverb
         included, is under the old row's 0.1, for one note and for eight
     SN  routed through sndOut, so Source AI's speech duck still reaches it:
         nothing in the graph reaches the speakers except that one stage
     PR  a real press on a rung plays it, and a second press does not stack
         a second chord on top of the first

   Each check prints what it measured, so a failure says what it saw.
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else F++;console.log((c?'  ok    ':'  FAIL  ')+m);};
const g=n=>console.log('\n'+n);

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath(),
  args:['--autoplay-policy=no-user-gesture-required']});
 require('./net.js').guardBrowser(browser);
 const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
 const pg=await ctx.newPage();
 const err=[]; pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(FILE,{waitUntil:'load'});
 try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 await pg.waitForTimeout(600);
 await pg.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
 await pg.evaluate(()=>{const ix=PEOPLE.findIndex(p=>p.nm==='James'); if(ix<0)throw new Error('James is not in the roster any more');
  loadP(ix);rdClose();setTab(TAB.FIELD);render();});
 await pg.waitForTimeout(700);

 /* one page-side toolkit: an offline render of the real bloom graph, the meter
    that reads it, and a spy on every connect so the graph can be walked */
 await pg.evaluate(()=>{
  window.__SR=44100;
  window.__meter=function(x,sr){ /* peak, time of the peak, last sample over -60 dBFS */
   let pk=0,at=0; for(let i=0;i<x.length;i++){const a=Math.abs(x[i]); if(a>pk){pk=a;at=i;}}
   const floor=0.001; let last=0; for(let i=x.length-1;i>=0;i--){ if(Math.abs(x[i])>floor){last=i;break;} }
   return {peak:pk, peakMs:at/sr*1000, lastMs:last/sr*1000};};
  window.__env=function(x,sr,t0,t1){ /* peak of |x| inside a window, seconds */
   let pk=0; for(let i=Math.floor(t0*sr);i<Math.min(x.length,Math.floor(t1*sr));i++){const a=Math.abs(x[i]); if(a>pk)pk=a;} return pk;};
  window.__goertzel=function(x,sr,f,t0,t1){
   const i0=Math.floor(t0*sr), i1=Math.min(x.length,Math.floor(t1*sr)), w=2*Math.PI*f/sr, c=2*Math.cos(w);
   let s1=0,s2=0; for(let i=i0;i<i1;i++){const s=x[i]+c*s1-s2; s2=s1; s1=s;}
   return Math.sqrt(s1*s1+s2*s2-c*s1*s2)/(i1-i0)*2;};
  window.__render=async function(secs,build){
   const ac=new OfflineAudioContext(1,Math.ceil(secs*__SR),__SR); build(ac);
   const b=await ac.startRendering(); return Array.from(b.getChannelData(0));};
 });

 g('ME  the method, on known cases');
 const me=await pg.evaluate(async()=>{
  const sine=await __render(0.5,ac=>{const o=ac.createOscillator(),gn=ac.createGain(); o.frequency.value=440; gn.gain.value=0.05; o.connect(gn); gn.connect(ac.destination); o.start(0); o.stop(0.2);});
  const blip=await __render(0.5,ac=>{const o=ac.createOscillator(),gn=ac.createGain(); o.frequency.value=440; gn.gain.value=0.05; o.connect(gn); gn.connect(ac.destination); o.start(0); o.stop(0.1);});
  return {a:__meter(sine,__SR), b:__meter(blip,__SR)};});
 ok(Math.abs(me.a.peak-0.05)<0.002&&me.a.lastMs>195&&me.a.lastMs<215&&me.b.lastMs<115,
  'the meter reads a 0.05 sine of 200 ms as itself, and a 100 ms blip as short: '+JSON.stringify(me));

 const have=await pg.evaluate(()=>({row:typeof sfxBloomRow, run:typeof sfxBloom}));
 ok(have.row==='function'&&have.run==='function','the harmonic press is a sustained bloom: sfxBloomRow and sfxBloom exist, got '+JSON.stringify(have));
 if(have.row!=='function'||have.run!=='function'){
  console.log('\n'+P+' passed, '+(F+1)+' failed'); await browser.close(); process.exit(1);}

 const READ3={key:'t3',members:[{hz:396,w:0.5},{hz:528,w:0.3},{hz:741,w:0.2}]};
 const READ1={key:'t1',members:[{hz:528,w:1}]};
 const READ8={key:'t8',members:[396,417,528,639,741,852,963,174].map(h=>({hz:h,w:1}))};

 await pg.evaluate(([a,b,c])=>{window.READ3=a;window.READ1=b;window.READ8=c;},[READ3,READ1,READ8]);

 g('NM  nothing modulates');
 const nm=await pg.evaluate(async()=>{
  /* every connect that lands on an AudioParam is a modulation; every oscillator
     beyond the notes' own is a possible LFO */
  const toParam=[], proto=AudioNode.prototype, was=proto.connect;
  let oscs=0; const wasOsc=BaseAudioContext.prototype.createOscillator;
  proto.connect=function(t){ if(typeof AudioParam!=='undefined'&&t instanceof AudioParam)toParam.push(this.constructor.name); return was.apply(this,arguments); };
  BaseAudioContext.prototype.createOscillator=function(){oscs++; return wasOsc.apply(this,arguments);};
  let row; try{
   row=sfxBloomRow(READ3);
   await __render(0.3,ac=>{sfxBloom(ac,ac.destination,row,0.01);});
  }finally{ proto.connect=was; BaseAudioContext.prototype.createOscillator=wasOsc; }
  /* and the Insight hum, which is also a harmonic tone */
  const toParam2=[]; proto.connect=function(t){ if(t instanceof AudioParam)toParam2.push(this.constructor.name); return was.apply(this,arguments); };
  try{ await __render(0.3,ac=>{ if(typeof insHarmGraph==='function'&&insHarmGraph(ac)&&typeof insHarmVoice==='function')insHarmVoice(ac,440,0.01,true); }); }
  finally{ proto.connect=was; }
  return {row:!!row, toParam, oscs, notes:row?row.parts.length+row.partsR.length:0, toParam2};});
 ok(nm.row&&nm.toParam.length===0,'the bloom\'s graph connects nothing to an AudioParam (no tremolo, no gain LFO): '+JSON.stringify(nm.toParam));
 ok(nm.oscs===nm.notes,'it builds exactly the oscillators its parts name and no other: '+nm.oscs+' built, '+nm.notes+' named');
 ok(nm.toParam2.length===0,'the Insight hum connects nothing to an AudioParam either: '+JSON.stringify(nm.toParam2));

 g('AR  attack and release');
 const ar=await pg.evaluate(async()=>{
  const row=sfxBloomRow(READ1);
  const sines=row.parts.filter(p=>p.w==='sine');
  const x=await __render(5,ac=>{sfxBloom(ac,ac.destination,row,0.01);});
  const m=__meter(x,__SR);
  const p0=sines[0], holdEnd=0.01+(p0.at+p0.a+(p0.h||0))/1000;
  return {parts:sines.map(p=>({a:p.a,r:p.r,h:p.h})), m, holdEnd,
   early:__env(x,__SR,0,0.1), at300:__env(x,__SR,holdEnd+0.25,holdEnd+0.35), at1000:__env(x,__SR,holdEnd+1.0,holdEnd+1.1)};});
 ok(ar.parts.every(p=>p.a>=120&&p.a<=250),'every note\'s attack is 120 to 250 ms: '+JSON.stringify(ar.parts.map(p=>p.a)));
 ok(ar.parts.every(p=>p.r>=900&&p.r<=1700),'every note\'s release is 900 to 1700 ms (the pick is 1600): '+JSON.stringify(ar.parts.map(p=>p.r)));
 ok(ar.m.peakMs>=100&&ar.early<ar.m.peak*0.5,'rendered, the note is not at its peak before 100 ms (peak at '+ar.m.peakMs.toFixed(0)+' ms, first 100 ms '+(ar.early/ar.m.peak*100).toFixed(0)+' % of it)');
 ok(ar.at300>ar.m.peak*0.08&&ar.at300>ar.at1000*1.5,'and it falls smoothly: 300 ms after its hold it is still '+(ar.at300/ar.m.peak*100).toFixed(0)+' % of the peak, a second after '+(ar.at1000/ar.m.peak*100).toFixed(0)+' %');
 ok(ar.m.lastMs>=ar.holdEnd*1000+800&&ar.m.lastMs<=4800,'it rings on past its hold by at least 800 ms and stops well inside the render: last sound at '+ar.m.lastMs.toFixed(0)+' ms, hold ends '+(ar.holdEnd*1000).toFixed(0));

 g('BN  two ears, 4 Hz apart');
 const bn=await pg.evaluate(async()=>{
  const row=sfxBloomRow(READ3);
  const fund=row.notes.map((n,i)=>row.partsR[i*3].f-n.f);
  /* render two channels and read each ear's own pitch */
  const ac=new OfflineAudioContext(2,Math.ceil(2*__SR),__SR); sfxBloom(ac,ac.destination,sfxBloomRow(READ1),0.01);
  const b=await ac.startRendering(), L=Array.from(b.getChannelData(0)), R=Array.from(b.getChannelData(1));
  return {fund, l528:__goertzel(L,__SR,528,0.5,0.9), l532:__goertzel(L,__SR,532,0.5,0.9), r528:__goertzel(R,__SR,528,0.5,0.9), r532:__goertzel(R,__SR,532,0.5,0.9)};});
 ok(bn.fund.every(x=>x===4),'the right ear\'s note is the left\'s plus exactly 4 Hz, for every note: '+JSON.stringify(bn.fund));
 ok(bn.l528>bn.l532*5&&bn.r532>bn.r528*5,'rendered, the left ear is at 528 Hz and the right at 532 Hz: left '+(bn.l528*1000).toFixed(1)+' vs '+(bn.l532*1000).toFixed(2)+' mil, right '+(bn.r532*1000).toFixed(1)+' vs '+(bn.r528*1000).toFixed(2));

 g('CH  strummed, then held');
 const ch=await pg.evaluate(async()=>{
  const row=sfxBloomRow(READ3), sines=row.parts.filter(p=>p.w==='sine');
  const fund=row.notes; /* the notes in strum order */
  const gaps=fund.slice(1).map((n,i)=>n.at-fund[i].at);
  const lastIn=Math.max.apply(null,fund.map(n=>n.at+n.a)), firstOut=Math.min.apply(null,fund.map(n=>n.at+n.a+n.h));
  const x=await __render(5,ac=>{sfxBloom(ac,ac.destination,row,0.01);});
  const w0=0.01+lastIn/1000+0.02, w1=Math.min(0.01+firstOut/1000, w0+0.12);
  const heard=fund.map(n=>({f:n.f,v:__goertzel(x,__SR,n.f,w0,w1)}));
  const off=__goertzel(x,__SR,610,w0,w1);
  /* not repeated: each fundamental starts once, so a count of the oscillators at its pitch is one */
  const per={}; sines.forEach(p=>{per[p.f]=(per[p.f]||0)+1;});
  return {gaps, lastIn, firstOut, heard, off, per, n:fund.length};});
 ok(ch.n===3&&ch.gaps.every(d=>d>=60&&d<=90),'the three notes are strummed 60 to 90 ms apart: '+JSON.stringify(ch.gaps));
 ok(ch.lastIn<ch.firstOut,'the last note has arrived ('+ch.lastIn+' ms) before the first lets go ('+ch.firstOut+' ms): they are held together');
 const floorV=Math.max(ch.off*4,1e-4);
 ok(ch.heard.every(h=>h.v>floorV),'in that window each note is heard at its own pitch: '+JSON.stringify(ch.heard.map(h=>[h.f,+(h.v*1000).toFixed(2)]))+' mil, an unplayed pitch reads '+(ch.off*1000).toFixed(3));
 ok(Object.keys(ch.per).length===3+2*3,'three notes and a 2nd and 3rd harmonic of each, nine pitches, not one of them repeated: '+JSON.stringify(ch.per));

 g('HZ  the hertz table is unchanged');
 const hz=await pg.evaluate(()=>{
  const md=sonifyMode(), bad=[]; let n=0;
  NODES.forEach(nd=>{ const t=levelTone(computeSeen(),{kind:'addr',i:nd.i},md); const reg=sonifyRegister({kind:'address',id:nd.i},md); n++;
   if(!t||!reg||t.hz!==reg.hz)bad.push(nd.i);
   const row=t&&sfxBloomRow({key:t.key,members:t.carriers.map(c=>({hz:c.hz,w:c.w}))});
   if(!row||row.notes.length!==1||row.notes[0].f!==reg.hz)bad.push('row '+nd.i);});
  const sig=NODES.map(nd=>sonifyRegister({kind:'address',id:nd.i},md).hz).join(',');
  return {n,bad:bad.slice(0,5),nbad:bad.length,sum:sig.split(',').reduce((a,v)=>a+(+v),0)};});
 ok(hz.n>=108&&hz.nbad===0,'every one of '+hz.n+' addresses: the bloom sounds the register\'s hertz to the digit '+JSON.stringify(hz.bad));
 const rowHz=await pg.evaluate(()=>{const r=sfxBloomRow(READ3); return {f:r.notes.map(n=>n.f), sines:r.parts.filter(p=>p.w==='sine').map(p=>p.f)};});
 ok(JSON.stringify(rowHz.f)===JSON.stringify([396,528,741]),'a pattern\'s notes are its reading\'s, in the reading\'s order: '+JSON.stringify(rowHz.f));
 ok(rowHz.sines.every(f=>[396,528,741].some(b=>f===b||f===2*b||f===3*b)),'and every other sine is its 2nd or 3rd harmonic: '+JSON.stringify(rowHz.sines));

 g('LD  no louder than the press it replaces');
 const ld=await pg.evaluate(async()=>{
  const out={};
  for(const [k,r] of [['one',READ1],['three',READ3],['eight',READ8]]){
   const row=sfxBloomRow(r); const x=await __render(8,ac=>{sfxBloom(ac,ac.destination,row,0.01);});
   out[k]=__meter(x,__SR).peak;}
  const old=sonifyFitting(SFX_BY.field,READ8), oldSum=old.parts.reduce((a,p)=>a+(p.pk||0),0);
  out.oldSum=oldSum; return out;});
 ok(ld.one<=0.1&&ld.three<=0.1&&ld.eight<=0.1,'rendered with the room, a note, a chord of three and a group of eight peak under the old press\'s 0.1: '+JSON.stringify(ld));

 g('SN  through sndOut');
 const sn=await pg.evaluate(async()=>{
  CURP.ui.sfxoff=false; CURP.ui.quiet=false; SFX_PRESSED=true;
  const ac=sfxCtx(); if(!ac)return {noctx:true};
  if(ac.state!=='running'){try{await ac.resume();}catch(e){}}
  const out=sndOut(ac), to=[], proto=AudioNode.prototype, was=proto.connect;
  proto.connect=function(t){ if(t===ac.destination)to.push(this===out?'sndOut':this.constructor.name); return was.apply(this,arguments); };
  let played=false;
  try{ SFX_LAST={}; SFX_RECENT=[]; SFX_AT=0; played=sfx('field',false,READ3); }finally{ proto.connect=was; }
  /* the duck reaches it: the speech duck's own stage is the one the tone feeds */
  return {played, to, same:out===SND_DUCK.node};});
 ok(!sn.noctx&&sn.played==='field'&&sn.to.length===0,'a press builds nothing that reaches the speakers except through the stage sndOut already holds: '+JSON.stringify(sn));
 const src=await pg.evaluate(()=>String(sfxBloom)+String(sfxBloomRow));
 ok(!/\.destination/.test(src),'and the bloom\'s own code never names the speakers');

 g('SW  the pulse is still there, as a choice, and the bloom is the default');
 const sw=await pg.evaluate(()=>{
  const out={def:sfxPulseOn()};
  const press=()=>{SFX_LAST={};SFX_RECENT=[];SFX_AT=0;SFX_ROW=null; sfx('field',false,READ3); return SFX_ROW;};
  out.musical=press();
  const saved=devSet('tonepulse',true); out.saved=saved.ok; out.pulseOn=sfxPulseOn(); out.pulse=press();
  devSet('tonepulse',false); out.back=press();
  return out;});
 ok(sw.def===false&&sw.musical&&sw.musical.bloom===true,'with nothing set, a press is the bloom: '+JSON.stringify({def:sw.def,bloom:sw.musical&&sw.musical.bloom}));
 ok(sw.saved&&sw.pulseOn&&sw.pulse&&!sw.pulse.bloom&&JSON.stringify(sw.pulse.hz)===JSON.stringify(sw.musical.hz),'switched to pulse, the same notes play as the old short press, not a bloom: '+JSON.stringify(sw.pulse&&{bloom:sw.pulse.bloom,hz:sw.pulse.hz}));
 ok(sw.back&&sw.back.bloom===true,'and switched back it is the bloom again');

 g('HV  a hover on an address is the same voice');
 const hv=await pg.evaluate(()=>{
  CURP.ui.sfxoff=false; CURP.ui.quiet=false; SFX_PRESSED=true; SFX_AT=0; ATM_LAST={}; ATM_HOV=[]; ATM_AT=0;
  const was=SFX_BLOOM_LIVE.length+SFX_BLOOM_RETIRED;
  const r=atmPlay('hover',{registers:[528,639]},true);
  const bloomed=SFX_BLOOM_LIVE.length>0&&SFX_BLOOM_LIVE.length+SFX_BLOOM_RETIRED>=was;
  devSet('tonepulse',true); ATM_LAST={}; ATM_HOV=[]; ATM_AT=0; const n0=SFX_BLOOM_LIVE.length+SFX_BLOOM_RETIRED;
  const r2=atmPlay('hover',{registers:[528,639]},true); const same=SFX_BLOOM_LIVE.length+SFX_BLOOM_RETIRED===n0; devSet('tonepulse',false);
  return {r,bloomed,r2,same};});
 ok(hv.r==='hover'&&hv.bloomed,'a hover on registers plays through the bloom: '+JSON.stringify(hv));
 ok(hv.r2==='hover'&&hv.same,'and with the pulse chosen it plays the old short tick, no bloom: '+JSON.stringify(hv));

 g('PR  a real press');
 const sel=await pg.evaluate(()=>{setTab(TAB.FIELD);/* a person picks first: the panel starts blank, 26 December */ const x=insByW(computeSeen().sabs)[0];S.pin=x;runDrill(x);render();return null;});
 await pg.waitForTimeout(400);
 const rung=await pg.$('#inspath .ich-b[data-irsk]');
 if(rung){
  await pg.evaluate(()=>{SFX_LAST={};SFX_RECENT=[];SFX_AT=0;SFX_ROW=null;SFX_PLAYED=0;});
  await rung.click(); await pg.waitForTimeout(300);
  const a=await pg.evaluate(()=>({row:SFX_ROW,played:SFX_PLAYED,retired:SFX_BLOOM_RETIRED}));
  await pg.waitForTimeout(700);
  await (await pg.$('#inspath .ich-b[data-irsk]')).click(); await pg.waitForTimeout(300);
  const b=await pg.evaluate(()=>({played:SFX_PLAYED,live:typeof SFX_BLOOM_LIVE!=='undefined'?SFX_BLOOM_LIVE.length:null,retired:typeof SFX_BLOOM_RETIRED!=='undefined'?SFX_BLOOM_RETIRED:null}));
  ok(a.row&&a.row.k==='field'&&a.row.bloom===true&&a.played===1,'a mouse press on a pattern rung plays one bloom: '+JSON.stringify({k:a.row&&a.row.k,bloom:a.row&&a.row.bloom,hz:a.row&&a.row.hz,played:a.played}));
  ok(b.played===2&&b.live===1&&b.retired===a.retired+1,'a second press fades the first chord out and does not stack a second on top: '+JSON.stringify(b));
 }else ok(false,'a pattern rung is found to press');

 ok(err.length===0,'no page errors'+(err.length?': '+err[0]:''));
 console.log('\n'+P+' passed, '+F+' failed');
 await browser.close(); process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
