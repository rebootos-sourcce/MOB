#!/usr/bin/env node
/* ============================================================
   LISTEN IS A STEADY TONE, in a real browser. 24 December, the owner on the
   harmonizer: "Instead of the tone playing clean straight all the way
   through, the tone seems to pulse... That seems like a bug. Is there a way
   to maintain the binaural quality, but improve the tonal quality?"

   The cause, measured by this file on the build before the fix: Listen was
   the press's bloom struck again on a timer, so each ear dipped 40 to 60 per
   cent about once every three seconds. On speakers a second thing is laid
   over it, which is physics: the ears are 4 Hz apart and add in the air.

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/harmsteady.js
   ATUNED_FILE=file     runs against another build

   HOW IT MEASURES. It turns Listen on through insHarmApply, the product's own
   road, onto an OfflineAudioContext, with any timer the tone code sets run on
   the render's clock, so a strike three seconds in happens three seconds in.
   Twenty odd seconds are rendered in two channels and each ear is read alone.

     ME  the meter first: a plain sine reads flat, a known 12 per cent 4 Hz
         tremolo reads 12 per cent at 4 Hz
     ST  a single tone, low, middle and high: neither ear throbs, by more
         than 1 per cent, once the slow drift is set aside
     CH  a chord: no note in either ear throbs by more than 1.5 per cent
     CL  no two notes in one ear stand close enough to throb, over the whole
         roster, and every note that sounds is a register's own
     BN  the right ear is the left plus 4 Hz exactly
     HM  the harmonics are whole multiples, under the note
     PL  26 December, the owner picked clip 1C: the two lowest on opposite
         sides, the rest by weight, one alone between, and the drift slow
     RM  in the room every note still sounds as loud as its number, within a
         decibel, Listen and Play, headphones and speakers, 44.1 and 48 kHz
     LV  peak under the press's 0.1; soft in and soft out, no click
     SP  set for speakers: what the air adds up to breathes 6 per cent, not
         100, and set for headphones nothing crosses between the ears
     PR  a press while Listen is on lays no second copy on top, and Listen
         goes on
     UI  the ring: only while Listen is on, 44 to press, its meaning on hover,
         no words of its own, and the choice is kept
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else F++;console.log((c?'  ok    ':'  FAIL  ')+m);};
const g=n=>console.log('\n'+n), J=JSON.stringify;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath(),
  args:['--autoplay-policy=no-user-gesture-required']});
 require('./net.js').guardBrowser(browser);
 const pg=await (await browser.newContext({viewport:{width:1600,height:1000}})).newPage();
 const err=[]; pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(FILE,{waitUntil:'load'});
 await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});
 await pg.waitForTimeout(600);
 await pg.evaluate(()=>{
  if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
  window.WHO=nm=>{const i=PEOPLE.findIndex(p=>p.nm===nm); if(i<0)throw new Error(nm+' is not in the roster any more'); return i;};
  loadP(WHO('Lance 15')); rdClose(); setTab(TAB.FIELD); render();
  CURP.ui.sfxoff=false; CURP.ui.quiet=false; SFX_SESSION=true; SFX_PRESSED=true;
  const SR=44100; window.SR=SR;
  /* rms in a 60 ms Hann window every 10 ms */
  const env=x=>{const n=Math.round(.06*SR),h=Math.round(.01*SR),w=[],e=[];let W=0;for(let i=0;i<n;i++){w[i]=.5-.5*Math.cos(2*Math.PI*i/n);W+=w[i];}
   for(let s=0;s+n<=x.length;s+=h){let a=0;for(let i=0;i<n;i++)a+=w[i]*x[s+i]*x[s+i];e.push(Math.sqrt(a/W));}return e;};
  const depth=e=>{let a=-1,b=1e9;e.forEach(v=>{a=Math.max(a,v);b=Math.min(b,v);});return a+b>0?(a-b)/(a+b)*100:0;};
  const rate=e=>{const m=e.reduce((a,c)=>a+c,0)/e.length;let best=-1,bf=0;for(let f=.2;f<=15;f+=.05){let c=0,s=0;for(let i=0;i<e.length;i++){const q=2*Math.PI*f*i*.01,h=(e[i]-m)*(.5-.5*Math.cos(2*Math.PI*i/e.length));c+=h*Math.cos(q);s+=h*Math.sin(q);}const v=Math.hypot(c,s);if(v>best){best=v;bf=f;}}return +bf.toFixed(2);};
  window.AMP=(x,f,s,sec)=>{const n=Math.round(sec*SR),o=Math.round(s*SR);let c=0,q=0,W=0;for(let i=0;i<n;i++){const w=.5-.5*Math.cos(2*Math.PI*i/n),a=2*Math.PI*f*(o+i)/SR;c+=w*x[o+i]*Math.cos(a);q+=w*x[o+i]*Math.sin(a);W+=w;}return 2*Math.hypot(c,q)/W;};
  window.READ=(x,t0,t1)=>{const y=x.slice(Math.round(t0*SR),Math.round(t1*SR)),e=env(y);let s=0,p=0;y.forEach(v=>{s+=v*v;p=Math.max(p,Math.abs(v));});
   return {depth:+depth(e).toFixed(2),hz:rate(e),db:+(10*Math.log10(s/y.length)).toFixed(2),peak:+p.toFixed(4)};};
  window.OFFLINE=async(ch,secs,build)=>{const ac=new OfflineAudioContext(ch,Math.round(secs*SR),SR);build(ac);const b=await ac.startRendering();return Array.from({length:ch},(_,i)=>b.getChannelData(i));};
  /* Listen, for real, on the render's clock. stopAt turns it off part way */
  window.LISTEN=async(sel,r,secs,stopAt)=>{
   const ac=new OfflineAudioContext(2,Math.round(secs*SR),SR), T=window.setTimeout, C=window.sfxCtx, B=window.sfxBloom, keep=BED_AC, resume=ac.resume.bind(ac);
   let strikes=0; window.sfxCtx=()=>ac; BED_AC=ac; SND_DUCK={ac:null,node:null,els:[]}; SFX_BLOOM_LIVE=[];
   window.sfxBloom=function(){strikes++;return B.apply(this,arguments);};
   window.setTimeout=function(fn,ms){ if(/insBloomStrike/.test(String(fn))){const at=ac.currentTime+ms/1000; if(at<secs-.05)ac.suspend(at).then(()=>{fn();resume();}); return 1;} return T.apply(window,arguments);};
   Object.assign(INSH,{ac:null,master:null,scope:null,voices:[],retiring:[],seen:true,on:true,iso:!!sel,latest:{sel,r}});
   try{
    insHarmApply();
    const st={why:INSH.why,hz:INSH.voices.map(v=>v.hz),by:INSH.voices.map(v=>v.by)};
    if(stopAt)ac.suspend(stopAt).then(()=>{INSH.on=false;insHarmApply();resume();});
    const b=await ac.startRendering();
    return Object.assign(st,{strikes,L:b.getChannelData(0),R:b.getChannelData(1)});
   }finally{ window.setTimeout=T;window.sfxCtx=C;window.sfxBloom=B;BED_AC=keep;SND_DUCK={ac:null,node:null,els:[]};SFX_BLOOM_LIVE=[];
    Object.assign(INSH,{ac:null,master:null,scope:null,voices:[],on:false,iso:false});}};
  /* THROB, not drift. Each value against the mean of the second or so around
     it, so a move that takes seconds reads as nothing and a beat or a dip
     reads as itself */
  window.THROB=(v,step)=>{const h=Math.max(1,Math.round(.6/step));let w=0;for(let i=h;i<v.length-h;i++){let m=0;for(let j=i-h;j<=i+h;j++)m+=v[j];m/=2*h+1;if(m>0)w=Math.max(w,Math.abs(v[i]-m)/m*100);}return +w.toFixed(2);};
  window.EAR=(x,t0,t1)=>THROB(env(x.slice(Math.round(t0*SR),Math.round(t1*SR))),.01);
  window.KIN=q=>[null].concat(['sups','hys','cxs','sabs'].map(k=>(q[k]||[]).map(o=>({kind:{sups:'sup',hys:'hy',cxs:'cx',sabs:'sab'}[k],nm:o.nm}))).flat());
 });

 g('ME  the meter, on known cases');
 const me=await pg.evaluate(async()=>{
  const sine=ac=>{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=440;v.gain.value=.05;o.connect(v);v.connect(ac.destination);o.start();return v;};
  const a=await OFFLINE(1,10,sine), b=await OFFLINE(1,10,ac=>{const v=sine(ac),l=ac.createOscillator(),d=ac.createGain();l.frequency.value=4;d.gain.value=.006;l.connect(d);d.connect(v.gain);l.start();});
  return {a:READ(a[0],1,9),b:READ(b[0],1,9)};});
 ok(me.a.depth<.2,'a plain sine reads flat: '+J(me.a));
 ok(Math.abs(me.b.depth-12)<1&&Math.abs(me.b.hz-4)<.1,'a 12 per cent tremolo at 4 Hz reads as itself: '+J(me.b));

 g('ST  one tone, each ear alone, twenty seconds');
 for(const seat of ['Root','Heart','Crown']){
  const x=await pg.evaluate(async seat=>{
   const n=NODES.find(n=>n.b===seat&&n.i<100), o=await LISTEN({kind:'addr',i:n.i},computeSeen(),24), f=o.hz[0], L=READ(o.L,2,23.5), R=READ(o.R,2,23.5);
   const mono=o.L.map((v,i)=>(v+o.R[i])/2);
   return {why:o.why,strikes:o.strikes,hz:f,L,R,tL:EAR(o.L,4,23.5),tR:EAR(o.R,4,23.5),air:READ(mono,2,23.5),fL:AMP(o.L,f,4,4),fR:AMP(o.R,f+4,4,4),xL:AMP(o.L,f+4,4,4),xR:AMP(o.R,f,4,4),
    h:[2,3,4].map(k=>[AMP(o.L,f*k,4,4),AMP(o.R,(f+4)*k,4,4)])};},seat);
  ok(!x.why&&x.tL<=1&&x.tR<=1,seat+', '+x.hz+' Hz: the left ear throbs '+x.tL+' per cent and the right '+x.tR);
  ok(x.strikes===1,seat+': struck once in 24 seconds and held: '+x.strikes);
  ok(x.fL>x.xL*50&&x.fR>x.xR*50,'BN '+seat+': the left is at '+x.hz+' and the right at '+(x.hz+4)+', nothing of one in the other: '+J([x.fL,x.xL,x.fR,x.xR].map(v=>+(v*1000).toFixed(3))));
  const two=(a,b)=>Math.hypot(a,b), note=two(x.fL,x.fR);
  ok(x.h.every(h=>two(h[0],h[1])>0&&two(h[0],h[1])<note*.45)&&two(...x.h[0])>note*.05,'HM '+seat+': the 2nd, 3rd and 4th are exact multiples and under the note: '+J(x.h.map(h=>+(two(h[0],h[1])/note*100).toFixed(1)))+' per cent of it');
  ok(x.L.peak<=.1&&x.R.peak<=.1,'LV '+seat+': peaks '+x.L.peak+' and '+x.R.peak+' under 0.1');
  console.log('        in the air, headphones setting on speakers: '+J(x.air));}

 g('CH  a chord, each note in each ear');
 const ch=await pg.evaluate(async()=>{
  const o=await LISTEN(null,computeSeen(),24), worst={L:0,R:0}, notes=[...new Set((o.by[0]?o.by:o.hz))];
  for(const [k,x,d] of [['L',o.L,0],['R',o.R,4]])notes.forEach(f=>{const v=[];for(let t=4;t<23;t+=.25)v.push(AMP(x,f+d,t,.5));worst[k]=Math.max(worst[k],THROB(v,.25));});
  return {hz:o.hz,notes,worst,strikes:o.strikes,L:READ(o.L,2,23.5),R:READ(o.R,2,23.5)};});
 ok(ch.notes.length>=4&&ch.worst.L<=1.5&&ch.worst.R<=1.5,'the whole field, '+ch.notes.length+' notes: the least steady throbs '+ch.worst.L+' per cent on the left and '+ch.worst.R+' on the right');
 ok(ch.strikes===1&&ch.L.peak<=.1&&ch.R.peak<=.1,'struck once, peaks '+ch.L.peak+' and '+ch.R.peak+', '+ch.L.db+' dB');

 g('CL  notes too close to be two notes');
 const cl=await pg.evaluate(async()=>{
  const was=PEOPLE.indexOf(CURP), out={n:0,close:0,bad:[],off:[],share:[]}; let pick=null, before=0;
  if(typeof sfxHeldNotes!=='function')return {none:true};
  for(let i=0;i<PEOPLE.length;i++){loadP(i);const q=computeSeen();if(q.unread)continue;
   for(const s of KIN(q)){const sc=sonifyScope(s,q,sonifyMode());const row=insBloomRow(sc);if(!row)continue;out.n++;
    const f=row.held.map(n=>n.f).sort((a,b)=>a-b), all=row.hz.slice().sort((a,b)=>a-b);
    if(all.some((h,j)=>j&&h-all[j-1]<20)){out.close++;if(all.some((h,j)=>j&&h-all[j-1]<4)&&!pick&&all.length===2||(!pick&&all.some((h,j)=>j&&h-all[j-1]<4)))pick={i,s};}
    if(f.some((h,j)=>j&&h-f[j-1]<20))out.bad.push(f);
    if(!f.every(h=>row.hz.indexOf(h)>=0)||!row.hz.every(h=>f.indexOf(row.by[h])>=0))out.off.push(f);
    if(Math.abs(row.held.reduce((a,n)=>a+n.share,0)-1)>1e-9)out.share.push(f);
    /* no partial of one note near a partial of another */
    const ps=row.held.flatMap((n,j)=>n.w.map((w,k)=>w>0?{j,f:n.f*(k+1)}:null).filter(Boolean));
    if(ps.some(a=>ps.some(b=>a.j<b.j&&Math.abs(a.f-b.f)<20)))out.bad.push('partials '+f);}}
  loadP(pick.i);const q=computeSeen(),o=await LISTEN(pick.s,q,14),fs=[...new Set(o.by)];let w=0;
  for(const [x,d] of [[o.L,0],[o.R,4]])fs.forEach(f=>{const v=[];for(let t=4;t<13;t+=.25)v.push(AMP(x,f+d,t,.5));w=Math.max(w,THROB(v,.25));});
  out.real={who:PEOPLE[pick.i].nm,nm:pick.s&&pick.s.nm,hz:o.hz,sounds:fs,waver:+w.toFixed(2)};
  loadP(was<0?WHO('Lance 15'):was);render();return out;});
 ok(!cl.none&&cl.n>100&&cl.close>0&&cl.bad.length===0,'of '+cl.n+' things to pick over the roster, '+cl.close+' hold notes under 20 Hz apart, and none sounds them so: '+J((cl.bad||[]).slice(0,3)));
 ok(!cl.none&&!cl.off.length&&!cl.share.length,'every note that sounds is one the pick names, and no share is lost: '+J([cl.off,cl.share].map(a=>(a||[]).slice(0,2))));
 ok(!cl.none&&cl.real.waver<=1.5,'a real one: '+J(cl.real));

 g('LV  in and out without a click');
 const lv=await pg.evaluate(async()=>{
  const n=NODES.find(n=>n.b==='Heart'&&n.i<100), o=await LISTEN({kind:'addr',i:n.i},computeSeen(),8,4), f=o.hz[0];
  /* what a click is: energy far above every partial. 10 ms windows, highpassed at 6 kHz */
  const ac=new OfflineAudioContext(1,o.L.length,SR), b=ac.createBuffer(1,o.L.length,SR), s=ac.createBufferSource();b.copyToChannel(o.L,0);s.buffer=b;
  let last=s;for(let i=0;i<4;i++){const h=ac.createBiquadFilter();h.type='highpass';h.frequency.value=6000;last.connect(h);last=h;}last.connect(ac.destination);s.start();
  const y=(await ac.startRendering()).getChannelData(0), pk=(a,c)=>{let p=0;for(let i=a*SR|0;i<(c*SR|0);i++)p=Math.max(p,Math.abs(y[i]));return +(20*Math.log10(p+1e-12)).toFixed(1);};
  const at=t=>AMP(o.L,f,t,.05);
  return {start:pk(0,.6),held:pk(2,3.5),stop:pk(3.95,6),rise:[.05,.15,.3].map(t=>+(at(t)/at(2)).toFixed(3)),fall:[4.1,4.4,5].map(t=>+(at(t)/at(2)).toFixed(3)),end:READ(o.L,7,7.9).db};});
 ok(lv.start<-80&&lv.stop<-80,'above 6 kHz the start peaks at '+lv.start+' dB and the stop at '+lv.stop+' dB');
 ok(lv.rise[0]<.2*lv.rise[2]&&lv.rise[0]<lv.rise[1]&&lv.rise[1]<lv.rise[2]&&lv.fall[0]>lv.fall[1]&&lv.fall[1]>lv.fall[2]&&lv.end<-90,'it swells and it falls: '+J(lv));

 g('SP  on speakers');
 const sp=await pg.evaluate(async()=>{
  const n=NODES.find(n=>n.b==='Heart'&&n.i<100), sel={kind:'addr',i:n.i}, out={};
  if(typeof sndSpk!=='function')return {none:true};
  for(const on of [false,true]){devSet('speakers',on);const o=await LISTEN(sel,computeSeen(),12),f=o.hz[0];
   const pw=10*Math.log10([o.L,o.R].reduce((a,x)=>a+Math.pow(10,READ(x,2,11.5).db/10),0));
   out[on?'speakers':'headphones']={air:READ(o.L.map((v,i)=>(v+o.R[i])/2),2,11.5),db:+pw.toFixed(2),cross:AMP(o.L,f+4,4,4)/AMP(o.L,f,4,4),
    breath:[o.L,o.R].map(x=>+(AMP(x,f+4,8,3)/AMP(x,f,8,3)*100).toFixed(1)),
    /* the note alone, where the two ears' fundamentals meet in the air */
    note:200*Math.min(AMP(o.L,f,4,4),AMP(o.R,f+4,4,4))/(AMP(o.L,f,4,4)+AMP(o.R,f+4,4,4))};}
  devSet('speakers',false);
  /* a device with one channel needs no choice */
  out.one=[sndSpk({destination:{maxChannelCount:1}}),sndSpk({destination:{maxChannelCount:2}})];
  const nm=(id,label)=>({kind:'audiooutput',deviceId:id,label});
  out.named=[[nm('default','Default - MacBook Pro Speakers (Built-in)')],[nm('default','Default - External Headphones (Built-in)'),nm('a','MacBook Pro Speakers (Built-in)')],[nm('default','Default - Speakers (Realtek(R) Audio)')],[nm('default','')],[]].map(sndNamedSpk);
  devSet('speakers',null); SND_NAMED=true; const un=sndSpk(); devSet('speakers',false); out.chosen=[un,sndSpk()]; SND_NAMED=false;
  return out;});
 ok(!sp.none&&sp.headphones.air.depth>40&&sp.headphones.note>40&&Math.abs(sp.headphones.air.hz-4)<.1,'the headphone setting heard on speakers throbs, the note itself by '+(sp.none?'':sp.headphones.note.toFixed(0))+' per cent and the whole sound '+J(sp.headphones&&sp.headphones.air)+', which is why there is a setting');
 ok(!sp.none&&sp.speakers.air.depth<=10&&sp.speakers.breath.every(v=>v<=7),'set for speakers the air holds, '+(sp.none?'':sp.speakers.air.depth)+' per cent, and the other ear is at most six in a hundred of each side: '+J(sp.speakers&&sp.speakers.breath));
 ok(!sp.none&&sp.headphones.cross<.002,'and on headphones nothing crosses: '+(sp.none?'':sp.headphones.cross.toFixed(5)));
 ok(!sp.none&&Math.abs(sp.speakers.db-sp.headphones.db)<1,'the level does not jump between them: '+(sp.none?'':sp.speakers.db+' and '+sp.headphones.db)+' dB');
 ok(!sp.none&&sp.one[0]===true&&sp.one[1]===false,'an output with one channel is set for speakers by itself, one with two is not: '+J(sp.one));
 ok(!sp.none&&J(sp.named)==='[true,false,false,false,false]'&&J(sp.chosen)==='[true,false]','only an Apple computer\'s own speakers are believed by name, never a jack that may hold headphones, and a person\'s choice beats the name: '+J([sp.named,sp.chosen]));

 g('PL  where each note stands');
 const pl=await pg.evaluate(()=>{
  if(typeof instrPlaces!=='function')return {none:true};
  const q=computeSeen(), sc=sonifyScope(null,q,sonifyMode()); const notes=insBloomRow(sc).held;
  const at=instrPlaces(notes), by=notes.map((n,i)=>({f:Math.round(n.f),pk:n.pk,side:at[i].side,db:at[i].db})).sort((a,b)=>a.f-b.f);
  const one=instrPlaces([notes[0]])[0];
  const even=instrPlaces(notes.map(n=>({f:n.f,pk:1}))).map(p=>p.side);
  const periods=by.map((n,j)=>INSTR_PER+j*INSTR_PER_STEP);
  return {by,one,even,fast:Math.min(...periods),drift:INSTR_DRIFT_DB};});
 /* RE-RULED 31 December: the field is the person's heaviest places and no longer the seven point notes, so the two
    lowest are whichever two sound */
 ok(!pl.none&&pl.by.length>=4&&pl.by[0].side===-pl.by[1].side&&pl.by[0].db===20&&pl.by[1].db===20&&pl.by.slice(2).every(n=>n.db===8),'the two lowest stand on opposite sides, 20 dB apart, the rest 8 to a side: '+(pl.none?'':J(pl.by.map(n=>n.f+(n.side<0?'L':'R')))));
 ok(!pl.none&&new Set(pl.even).size===2&&new Set(pl.by.map(n=>n.side)).size===2&&pl.one.side===0,'both sides carry notes, notes of one level share them, and a note alone stands between: '+J(pl.even));
 ok(!pl.none&&pl.fast>=20&&pl.drift===3,'the drift is 3 dB each way and no quicker than once in '+pl.fast+' seconds');

 g('RM  the room may not change what louder means');
 const rm=await pg.evaluate(async()=>{
  if(typeof instrChord!=='function')return {none:true};
  const q=computeSeen(), sc=sonifyScope(null,q,sonifyMode());
  const listen=insBloomRow(sc).held, play=ahsVoices(ahsNow(),AVH_CEIL).map(v=>({f:v.hz,pk:v.amp,w:AVH_W})), real=instrAir;
  const amp=(x,sr,f,s)=>{const n=2*sr,o=Math.round(s*sr),k=2*Math.PI*f/sr;let c=0,d=0,W=0;for(let i=0;i<n;i++){const w=.5-.5*Math.cos(2*Math.PI*i/n),a=k*(o+i);c+=w*x[o+i]*Math.cos(a);d+=w*x[o+i]*Math.sin(a);W+=w;}return 2*Math.hypot(c,d)/W;};
  const run=async(notes,ear,sr,spk,flat)=>{
   devSet('speakers',spk); const T=48, ac=new OfflineAudioContext(2,T*sr,sr);
   if(flat)window.instrAir=()=>[1,1];
   try{instrChord(ac,ac.destination,notes,ear,notes.map((n,i)=>.005+i*.08));}finally{window.instrAir=real;}
   const b=await ac.startRendering(), L=b.getChannelData(0), R=b.getChannelData(1), m=ear?sndEarMix(spk):[1,0,0,1], two=spk&&ear?m[0]*m[0]+m[2]*m[2]:1;
   let worst=0;
   for(let t=4;t+2<=T;t+=4)notes.forEach(n=>{let p=0;(ear?[n.f,n.f+ear]:[n.f]).forEach(f=>{p+=amp(L,sr,f,t)**2+amp(R,sr,f,t)**2;});
    worst=Math.max(worst,Math.abs(10*Math.log10(p/(2*n.pk*n.pk*two))));});
   devSet('speakers',false); return +worst.toFixed(2);};
  return {n:[listen.length,play.length],
   listen:[await run(listen,4,48000,false),await run(listen,4,44100,false),await run(listen,4,48000,true)],
   play:[await run(play,0,48000,false),await run(play,0,44100,false)],
   bad:[await run(listen,4,48000,false,true),await run(play,0,48000,false,true)]};});
 ok(!rm.none&&rm.bad.every(v=>v>3),'the meter on a known case: with the room left in, the worst note is out by '+J(rm.bad)+' dB');
 ok(!rm.none&&rm.listen.every(v=>v<=.5),'Listen, '+(rm.none?'':rm.n[0])+' notes: the worst moment of any note is out by '+J(rm.listen)+' dB, at 48 and 44.1 kHz and on speakers');
 ok(!rm.none&&rm.play.every(v=>v<=.5),'Play: '+J(rm.play)+' dB');
 const pv=await pg.evaluate(async()=>{
  const ac=new OfflineAudioContext(2,6*SR,SR), was=AVH.ac; AVH.ac=null; AVH.master=null; AVH.on=true;
  avhStart(ac,ahsNow()); clearTimeout(AVH.end);
  const st={voices:AVH.voices.length,room:(ac.__instr||[]).length,osc:AVH.chord&&AVH.chord.osc.length};
  ac.suspend(3).then(()=>{avhStop('stop');ac.resume();});
  const b=await ac.startRendering(); AVH.ac=was; AVH.master=null;
  const L=b.getChannelData(0); return Object.assign(st,{on:READ(L,1,3).peak,off:READ(L,4.5,6).peak});});
 ok(pv.voices===7&&pv.room===1&&pv.on>.005&&pv.on<.1&&pv.off<.0001,'Play is built here too, in the same room, and Stop takes the room with it: '+J(pv));

 g('BD  the release tone, headphones and speakers');
 const bd=await pg.evaluate(async()=>{
  const out={}, T=13, run=(build)=>OFFLINE(2,T,build);
  /* the product's own bed, on a glide from a release tone to a reframe tone, then off */
  const bed=ac=>{BED=null;BED_TAIL=null;bedOn(ac,ac.destination,639,BED_THETA,BED_GAIN,1);bedTo(528,BED_ALPHA,2,6);bedOff(1,11);BED=null;BED_TAIL=null;};
  /* the headphone bed as it has always been wired: an ear each into the merger */
  const was=ac=>{const m=ac.createChannelMerger(2),gi=ac.createGain(),u=ac.createGain(),go=ac.createGain();
   gi.gain.setValueAtTime(0,0);gi.gain.setValueAtTime(0,0);gi.gain.linearRampToValueAtTime(BED_GAIN,1);m.connect(gi);gi.connect(u);u.connect(go);go.connect(ac.destination);u.gain.setValueAtTime(relAudioVolume('toneVolume'),0);
   [[636,642,523,0],[642,636,533,1]].forEach(a=>{const o=ac.createOscillator(),f=o.frequency;o.type='sine';f.setValueAtTime(a[0],0);o.connect(m,0,a[3]);o.start(0);
    f.setValueAtTime(a[0],6);f.exponentialRampToValueAtTime(a[2],8);o.stop(12.1);});
   go.gain.setTargetAtTime(0,11,.2);};
  const air=x=>x[0].map((v,i)=>(v+x[1][i])/2);
  /* the swing: the loudest 20 ms against the quietest */
  const swing=(x,a,b)=>{let hi=0,lo=9;for(let t=a;t+.02<=b;t+=.005){let s=0;const p=Math.round(t*SR),n=Math.round(.02*SR);for(let i=p;i<p+n;i++)s+=x[i]*x[i];const r=Math.sqrt(s/n);hi=Math.max(hi,r);lo=Math.min(lo,r);}return +((hi-lo)/(hi+lo)*100).toFixed(1);};
  devSet('speakers',false);const h=await run(bed), o=await run(was);
  let diff=0;for(let c=0;c<2;c++)for(let i=0;i<h[c].length;i++)if(h[c][i]!==o[c][i])diff++;
  devSet('speakers',true);const s=await run(bed);devSet('speakers',false);
  out.diff=diff;out.loud=h[0].reduce((a,v)=>Math.max(a,Math.abs(v)),0);
  out.head=[swing(air(h),2,5),swing(air(h),8.5,10.5)];out.spk=[swing(air(s),2,5),swing(air(s),8.5,10.5),swing(s[0],2,5),swing(s[1],2,5)];
  return out;});
 ok(bd.diff===0&&bd.loud>.02,'for headphones the release tone is sample for sample what it was: '+bd.diff+' samples differ');
 ok(bd.head.every(v=>v>60),'heard on speakers, the headphone tone swings '+J(bd.head)+' per cent, release and reframe');
 ok(bd.spk.every(v=>v<10),'set for speakers it holds: in the air and in each channel the swing is '+J(bd.spk)+' per cent');

 g('UI  the ring beside Listen');
 await pg.evaluate(()=>{loadP(WHO('Lance 15'));setTab(TAB.FIELD);render();insHarmFollow(insHarmState()&&INSH.latest.sel,computeSeen());});
 await pg.waitForTimeout(300);
 const box=()=>pg.evaluate(()=>{const k=document.getElementById('inspk');if(!k)return null;const r=k.getBoundingClientRect(),h=document.getElementById('insharm').getBoundingClientRect(),v=r.width>0;
  const e=v?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;
  return {v,w:r.width,h:r.height,left:r.right<=h.left+1,gap:h.left-r.right,dy:Math.abs(r.top-h.top),hit:!!e&&(e===k||k.contains(e)),tip:k.getAttribute('data-tip'),gloss:unpackOf('harmonic speakers'),text:k.innerText.trim(),lit:k.getAttribute('aria-pressed'),
   fill:[...k.querySelectorAll('circle,path')].map(x=>getComputedStyle(x).fill)};});
 const u0=await box(); ok(u0&&!u0.v,'with Listen off it is not on the page: '+J(u0&&u0.v));
 await pg.click('#insharm'); await pg.waitForTimeout(900);
 const u1=await box();
 ok(u1&&u1.v&&u1.w>=44&&u1.h>=44&&u1.hit&&u1.left&&u1.dy<=1,'with Listen on it stands left of the pill, 44 to press, on the same line: '+J(u1&&[u1.w,u1.h,u1.gap,u1.dy,u1.hit]));
 ok(u1&&u1.tip&&u1.tip===u1.gloss&&u1.text===''&&u1.fill.every(f=>f==='none')&&u1.lit==='false','it is drawn in line, says nothing on the page, and its meaning is on hover: '+J(u1&&u1.tip));
 const osc0=await pg.evaluate(()=>{window.__o=0;const p=BaseAudioContext.prototype,c=p.createOscillator;p.createOscillator=function(){window.__o++;return c.apply(this,arguments);};return INSH.strikes;});
 if(u1)await pg.click('#inspk'); await pg.waitForTimeout(700);
 const u2=await pg.evaluate(()=>({lit:(document.getElementById('inspk')||{getAttribute(){}}).getAttribute('aria-pressed'),dev:devGet('speakers'),on:INSH.on,o:window.__o,st:INSH.strikes,
  x:[...new Set((SFX_BLOOM_LIVE.find(e=>e.held)||{x:[]}).x.map((g,i)=>(i%4)+':'+g.gain.value.toFixed(3)))].map(v=>+v.split(':')[1]),say:document.getElementById('status').textContent}));
 ok(u2.lit==='true'&&u2.dev===true&&u2.on&&u2.st===osc0&&J(u2.x)==='[0.94,0.94,0.06,0.06]','a press sets it for speakers without starting the tone again, and keeps the choice: '+J(u2));

 g('PR  a press while Listen is on');
 const pr=await pg.evaluate(async()=>{
  const n=NODES.find(n=>n.b==='Heart'&&n.i<100), sel={kind:'addr',i:n.i}, r=computeSeen(), t=levelTone(r,sel,sonifyMode()); insHarmFollow(sel,r); await new Promise(z=>setTimeout(z,900));
  const c=SFX_BLOOM_LIVE.length; SFX_LAST={};SFX_RECENT=[];SFX_AT=0;
  const played=sfx('field',false,{key:t.key,members:t.carriers.map(c=>({hz:c.hz,w:c.w}))}), a=SFX_BLOOM_LIVE.length; await new Promise(z=>setTimeout(z,400));
  const held=SFX_BLOOM_LIVE.filter(e=>e.held), g=held.length?held[0].g[0].gain.value:0;
  /* and a chord struck by a press never ends a held one */
  sfxBloom(BED_AC,sndOut(BED_AC),sfxBloomRow({members:[{hz:528,w:1}]}),BED_AC.currentTime+.005,1); await new Promise(z=>setTimeout(z,400));
  const still=SFX_BLOOM_LIVE.filter(e=>e.held&&e.g[0].gain.value>.99).length;
  return {played,c,a,g,still,audio:insHarmState().audio,sounding:insHarmState().sounding};});
 ok(pr.played==='field'&&pr.c===1&&pr.a===1&&pr.g>.99,'no second copy of the same notes is laid over Listen: '+J(pr));
 ok(pr.still===1&&pr.audio==='playing','and Listen goes on through it');
 await pg.click('#insharm'); await pg.waitForTimeout(2200);
 const off=await pg.evaluate(()=>({n:SFX_BLOOM_LIVE.filter(e=>e.held).length,a:insHarmState().audio,v:(()=>{const k=document.getElementById('inspk');return !!k&&k.getBoundingClientRect().width>0;})()}));
 ok(off.n===0&&off.a==='off'&&!off.v,'off is off, and the ring goes with it: '+J(off));

 g('RL  the same ring in a release');
 await pg.evaluate(()=>{devSet('speakers',false);REL_WORD_S=0.4;CURP.ui.voice=false;CURP.ui.tone=false;loadP(0);CHARGES.forEach(c=>{S.charge[c]=7;});rdClose();relPick(compute().carrying.slice(0,1).map(n=>n.i));});
 await pg.waitForTimeout(900);
 const ring=()=>pg.evaluate(()=>{const k=document.getElementById('relspk');if(!k)return null;k.scrollIntoView({block:'center'});const r=k.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  return {w:r.width,h:r.height,hit:!!e&&(e===k||k.contains(e)),lit:k.getAttribute('aria-pressed'),tip:k.getAttribute('data-tip')===unpackOf('harmonic speakers'),text:k.innerText.trim(),drawn:getComputedStyle(k.querySelector('.isp-r')).fill,
   ph:RUN.phase,bed:BED?BED.x.map(g=>+g.gain.value.toFixed(3)):null};});
 ok(await ring()===null,'with the release tone off there is no ring');
 await pg.click('#reltone'); await pg.waitForTimeout(300);
 const r1=await ring();
 ok(r1&&r1.w>=44&&r1.h>=44&&r1.hit&&r1.lit==='false'&&r1.tip&&r1.text===''&&r1.drawn==='none','with it on the ring stands beside the switch, 44 to press, no words, its meaning on hover: '+J(r1));
 await pg.evaluate(()=>{const go=document.getElementById('relgo');if(go)go.click();const b=document.getElementById('relbegin');if(b)b.click();});
 await pg.waitForFunction(()=>RUN.phase!=='idle'&&!!BED,null,{timeout:30000}).catch(()=>{});
 const r2=await ring();
 if(r2)await pg.click('#relspk'); await pg.waitForTimeout(600);
 const r3=await ring();
 ok(r2&&r2.ph!=='idle'&&r2.w>=44&&r2.hit&&r2.tip&&r2.text===''&&J(r2.bed)==='[1,0,0,1]','in the run the ring is in reach and the tone is set for headphones: '+J(r2));
 ok(r3&&r3.lit==='true'&&J(r3.bed)==='[0.94,0.94,0.06,0.06]','a press in the run sets the sounding tone for speakers: '+J(r3));
 /* the meaning opens on screen, by pointer and by keyboard, over the release. Not from the CQ screen, which shows no tips at all */
 await pg.evaluate(()=>setTab(TAB.FIELD)); await pg.waitForTimeout(300);
 const tip=()=>pg.evaluate(()=>{const t=document.getElementById('tip');if(!t)return false;const r=t.getBoundingClientRect(),cs=getComputedStyle(t);if(cs.display==='none'||cs.visibility==='hidden'||r.width<1)return false;
  /* a tip lets the pointer through, so it is let catch it for the one hit test */
  t.style.pointerEvents='auto';const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);t.style.pointerEvents='';
  return +cs.opacity>.9&&!!e&&t.contains(e)&&t.innerText.includes(unpackOf('harmonic speakers'));});
 await pg.mouse.move(5,5); await pg.waitForTimeout(400); await pg.hover('#relspk'); await pg.waitForTimeout(900);
 const th=await tip();
 await pg.mouse.move(5,5); await pg.waitForTimeout(600);
 /* real keys: off the ring and back onto it. A new line redraws the card and drops focus from every
    button at the top, so a try that a redraw landed on is made again */
 let tf=false;
 for(let n=0;n<4&&!tf;n++){await pg.focus('#relspk'); await pg.keyboard.press('Tab'); await pg.waitForTimeout(300); await pg.keyboard.press('Shift+Tab'); await pg.waitForTimeout(700); tf=await tip();}
 ok(th&&tf,'its meaning opens over the release on hover and on focus: '+J([th,tf]));
 /* on a phone the third button at the top stands clear of the step dots */
 for(const w of [390,360]){
  await pg.setViewportSize({width:w,height:844}); await pg.waitForTimeout(500);
  const g2=await pg.evaluate(()=>{const b=s=>document.querySelector(s).getBoundingClientRect();const k=b('#relspk'),d=[...document.querySelectorAll('#reltop .rel-dot')].map(x=>x.getBoundingClientRect()),wd=b('#reltop .rel-word');
   return {ring:Math.round(k.left),last:Math.round(d[d.length-1].right),first:Math.round(d[0].left),word:Math.round(wd.right),gap:Math.round(Math.min(...d.slice(1).map((x,i)=>x.left-d[i].right)))};});
  ok(g2.last<g2.ring&&g2.first>g2.word&&g2.gap>0,'at '+w+' wide the ring covers no step dot and the dots clear the title: '+J(g2));}
 await pg.setViewportSize({width:1600,height:1000});
 await pg.evaluate(()=>{RUN.phase='done';RUN.restLeft=0;});
 ok(await pg.evaluate(()=>!relResting()&&relTopSpk()===''),'the results, where no tone plays, carry no ring');
 await pg.evaluate(()=>{devSet('speakers',false);relClose();});

 ok(err.length===0,'no page errors'+(err.length?': '+err[0]:''));
 console.log('\n'+P+' passed, '+F+' failed');
 await browser.close(); process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
