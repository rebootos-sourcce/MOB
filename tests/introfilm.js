/* ============================================================
   THE INTRO FILM, GATED. node tests/introfilm.js

   (tests/intro.js is something else: the helper the door gates walk the
   example reading with.)

   The owner, 22 December: "Build intro M." This holds what he was told and
   accepted: a first visit waits on one point of light; a press plays the film
   with sound; untouched, it plays silently; after that the short version;
   anyone can skip and is in the app inside 200ms; the last frame is the live
   page, landed on the real dial; no WebGL, no storage or reduced motion never
   traps anyone; the two struck lines are gone.

   The owner, 24 December: "Build faster intro". The first visit is a cut of
   about nine seconds from INTRO_FIRST_FROM, and play('film',0) is still the
   whole film.

   The owner, 25 December: "the audio doesn't play for the intro animation".
   CHANGED 25 December: no self start. The point of light waits, and the press
   that starts the film starts the score in the same gesture.

   The owner, 27 December, on the short one: "it starts where the music sounds
   like it's actually in mid tone, so we don't get a hook tone." It starts in
   the breath before the score's four notes, from silence, three seconds in
   all, and a late score only ever joins on one of the four.

   The owner, 28 December, replaced the short one: a returning visitor lands on
   the live page and CQ wakes there. CHANGED: every check of the short film
   here now asks the same thing of the wake; tests/introwake.js holds the rest.

   ?dev=1 has no intro unless intro=1 is on the address too, which is this
   gate's way to the Story page. Software rendering here, so nothing below is
   a speed claim: the film's clock is real time and a gate that needs one
   moment pins it (ATU_INTRO.hold).
   ============================================================ */
const fs=require('fs'), path=require('path');
const {chromium}=require('playwright');
const {guardBrowser}=require('./net.js');
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');
const DEV='file://'+FILE+'?dev=1&intro=1';

let pass=0, fail=0;
const ok=(c,m)=>{ if(c){pass++;console.log('  ok   '+m);} else {fail++;console.log('  FAIL '+m);} };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

async function open(browser,o){
 o=o||{};
 const cx=await browser.newContext({viewport:o.vp||{width:800,height:600},reducedMotion:o.reduced?'reduce':'no-preference'});
 const p=await cx.newPage(); const errs=[];
 p.on('pageerror',e=>errs.push(String(e.message||e)));
 if(o.init)await p.addInitScript(o.init);
 /* every AudioContext source the page starts, and every press that reaches the app */
 await p.addInitScript(()=>{
  window.__starts=0; window.__appPress=0; window.__ramps=[]; window.__zeros=[];
  const sv=AudioParam.prototype.setValueAtTime;
  AudioParam.prototype.setValueAtTime=function(v,t){ if(v===0)window.__zeros.push(t); return sv.call(this,v,t); };
  /* the film canvas keeps its last frame, so its own pixels can be read */
  const gc=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(k,a){
    return gc.call(this,k,k==='webgl2'&&this.id==='intro-gl'?Object.assign({},a,{preserveDrawingBuffer:true}):a); };
  const s=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...a){ if(this.buffer&&this.buffer.duration>10){ window.__starts++;
    window.__src={at:performance.now(),off:a[1]||0,when:a[0]||0,ct:this.context.currentTime,ctx:this.context,
     in:window.event?window.event.type:null}; } return s.apply(this,a); };
  window.__wires=new Map(); const cn=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(to){ window.__wires.set(this,to); if(this.buffer&&this.buffer.duration>10)window.__score=this; return cn.apply(this,arguments); };
  const lr=AudioParam.prototype.linearRampToValueAtTime;
  AudioParam.prototype.linearRampToValueAtTime=function(v,t){ window.__ramps.push([v,t]); return lr.call(this,v,t); };
  document.addEventListener('pointerdown',()=>{window.__appPress++;},true);
 });
 await p.goto(o.url||DEV,{waitUntil:'load',timeout:90000});
 await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000});
 return {cx,p,errs};
}
const st=p=>p.evaluate(()=>{const I=window.ATU_INTRO||{};return{state:I.state,why:I.why,sound:I.sound,t:I.t,frames:I.frames,error:I.error,
 starts:window.__starts,sheet:!!document.getElementById('boot'),booted:document.body.classList.contains('booted'),press:window.__appPress};});
const until=(p,fn,ms)=>p.waitForFunction(fn,null,{timeout:ms||20000,polling:50}).then(()=>true,()=>false);
/* how long the score took to come up to full, from the moment it started */
const rise=p=>p.evaluate(()=>{const r=window.__src&&window.__ramps.filter(x=>x[0]===1).map(x=>x[1]-window.__src.ct)[0];return r===undefined?null:r;});
/* the first visit's start point, 0 on a build with no cut */
const first=p=>p.evaluate(()=>window.INTRO_FIRST_FROM||0);
/* a film running with no sound, for the checks that join it late */
const silent=async p=>{ await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'); await p.evaluate(()=>ATU_INTRO.play('film',window.INTRO_FIRST_FROM)); };
async function block(name,fn){ console.log('\n=== '+name+' ==='); try{await fn();}
 catch(e){ok(false,name+': the check threw, '+String(e&&e.message||e).split('\n')[0]);} }

(async()=>{
 const browser=guardBrowser(await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}));
 try{
  await block('a first visit waits for a press, and the press starts film and sound',async()=>{
   const {cx,p,errs}=await open(browser);
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'),'the point of light is waiting');
   await sleep(500); /* CHANGED 24 December, owner ruling */
   const a=await st(p);
   ok(a.state==='wait'&&a.starts===0&&a.sheet&&!a.booted,'half a second on it still waits, silent: '+JSON.stringify(a));
   const seed=await p.evaluate(()=>{const b=document.querySelector('.intro-seed');return b&&{name:b.getAttribute('aria-label'),text:b.textContent.trim(),
     shown:getComputedStyle(b).display!=='none',words:document.getElementById('boot').innerText.trim()};});
   ok(seed&&seed.shown&&seed.name&&!seed.text&&seed.words==='Skip','one point, an accessible name and no words on the field but Skip: '+JSON.stringify(seed)); /* CHANGED 25 December */
   const inv=await p.evaluate(()=>({ring:getComputedStyle(document.querySelector('.intro-seed'),'::after').animationName,
     skip:(()=>{const r=document.getElementById('intro-skip').getBoundingClientRect();return r.width>=44&&r.height>=44;})()}));
   ok(inv.ring==='introPulse'&&inv.skip,'a ring pulse invites the press and Skip is reachable while it waits: '+JSON.stringify(inv));
   await p.keyboard.press('Tab');
   ok(await p.evaluate(()=>document.activeElement&&document.activeElement.id==='intro-skip'&&ATU_INTRO.state==='wait'),'Tab reaches it, and starts nothing');
   await p.evaluate(()=>document.activeElement.blur());
   await p.mouse.click(400,300);
   ok(await until(p,()=>ATU_INTRO.state==='film'&&ATU_INTRO.sound===true&&window.__starts===1,8000),'the press starts the film with its sound');
   const b=await st(p);
   ok(b.press===0,'and that press never reached the app');
   const off=await p.evaluate(()=>window.__src.off), from=await first(p), up=await rise(p);
   ok(from>6&&off>=from&&off<from+.4,'a press before it starts plays the first visit cut, score from '+off.toFixed(3)+' against '+from);
   ok(up!==null&&Math.abs(up-.4)<.05,'and the score comes up over 0.4s: '+up);
   /* the film's road to the speakers, walked node by node from its own source */
   const road=await p.evaluate(()=>{let n=window.__score,lv=1,stage=false,hops=0;const fade=n&&window.__wires.get(n);
     while(n&&hops++<9){if(n===SND_DUCK.node)stage=true;else if(n instanceof GainNode&&n!==fade)lv*=n.gain.value;n=window.__wires.get(n);}
     return {stage,lv:Math.round(lv*1000)/1000,hops};});
   ok(road.stage,'the score goes through the one stage every sound goes through: '+JSON.stringify(road));
   ok(road.lv>.2&&road.lv<=.4,'and at a level under half of what it was mastered at, so it is not a jolt: '+road.lv);
   ok(await p.evaluate(()=>{const s=document.getElementById('intro-skip');const r=s.getBoundingClientRect();return r.width>=44&&r.height>=44&&getComputedStyle(s).display!=='none';}),
     'Skip is drawn, at the touch size');
   await p.keyboard.press('Tab');
   ok(await p.evaluate(()=>document.activeElement&&document.activeElement.id==='intro-skip'),'and Tab reaches it');
   const c=await p.evaluate(()=>ATU_INTRO.counts);
   ok(c&&c.rings===7&&c.ticks===21&&c.dots===2,'the film draws 7 rings, 21 ticks and both umlaut dots: '+JSON.stringify(c));
   const eng=await p.evaluate(()=>BANDS.map(b=>W.filter(n=>n.b===b).length));
   ok(c&&JSON.stringify(c.addresses)===JSON.stringify(eng),'its addresses per seat are the engine\'s own: '+JSON.stringify(eng));
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});

  await block('no film before a press',async()=>{ /* CHANGED 25 December, owner ruling: no self start */
   const {cx,p}=await open(browser);
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await sleep(3500);
   const a=await st(p);
   ok(a.state==='wait'&&a.frames===0&&a.starts===0&&a.sheet&&!a.booted,'three and a half seconds on it still waits, no film and no sound: '+JSON.stringify(a));
   await p.mouse.click(400,300);
   ok(await until(p,()=>ATU_INTRO.state==='wait'?false:true,4000),'and the press starts it');
   await cx.close();});

  /* the browser's own default, which the gate's usual browser turns off */
  const shut=guardBrowser(await chromium.launch(Object.assign({args:['--autoplay-policy=document-user-activation-required'],
    ignoreDefaultArgs:['--autoplay-policy=no-user-gesture-required']},process.env.CHROME?{executablePath:process.env.CHROME}:{})));
  /* a script this gate runs in the page counts as a press to the browser, so
     nothing here is asked of the page until after the real one */
  const quiet=async o=>{ const cx=await shut.newContext({viewport:o.vp}); const p=await cx.newPage(); const errs=[];
   p.on('pageerror',e=>errs.push(String(e.message||e)));
   await p.addInitScript(()=>{ window.__starts=0; const s=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...a){ if(this.buffer&&this.buffer.duration>10){ window.__starts++;
      window.__src={at:performance.now(),off:a[1]||0,ctx:this.context,in:window.event?window.event.type:null}; } return s.apply(this,a); };
    const probe=new AudioContext(); window.__held=probe.state; });
   if(o.init)await p.addInitScript(o.init);
   await p.goto(DEV,{waitUntil:'load',timeout:90000});
   return {cx,p,errs}; };
  await block('with autoplay blocked, the score starts inside the press',async()=>{
   const {cx,p,errs}=await quiet({vp:{width:390,height:844}});
   /* CHANGED 26 December: was six seconds, and at five the light now moves on by itself */
   await sleep(3500);
   await p.mouse.click(195,400);
   await sleep(1500);
   const a=await p.evaluate(()=>({held:window.__held,starts:window.__starts,state:window.__src&&window.__src.ctx.state,in:window.__src&&window.__src.in,
     off:window.__src&&window.__src.off,from:window.INTRO_FIRST_FROM,took:window.__src&&window.__src.at-ATU_INTRO.pressed}));
   ok(a.held==='suspended','the tool first: sound is blocked before any press, '+a.held);
   ok(a.starts===1&&a.state==='running','the press starts the score and the context runs: '+JSON.stringify(a));
   ok((a.in==='pointerdown'||a.in==='pointerup')&&a.took<150,'the audio node starts within the press itself');
   ok(Math.abs(a.off-a.from)<.05,'from the film\'s first moment, none of it missed');
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});
  await block('with autoplay blocked, a returning visitor hears nothing, then or later',async()=>{
   const {cx,p,errs}=await quiet({vp:{width:800,height:600},init:()=>{try{localStorage.setItem('source.intro.seen','1');}catch(e){}}});
   await sleep(9000);
   await p.mouse.click(5,300); await sleep(500);
   const a=await p.evaluate(()=>({starts:window.__starts,gone:window.ATU_INTRO.state==='done'}));
   ok(a.gone&&a.starts===0,'the wake ended by itself and no score was queued: '+JSON.stringify(a));
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});
  await shut.close();
  const open_=guardBrowser(await chromium.launch(Object.assign({args:['--autoplay-policy=no-user-gesture-required']},process.env.CHROME?{executablePath:process.env.CHROME}:{})));
  await block('a returning visitor whose browser already allows sound hears the four notes whole, up from silence',async()=>{
   const {cx,p,errs}=await open(open_,{vp:{width:320,height:568},init:()=>{try{localStorage.setItem('source.intro.seen','1');}catch(e){}}});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done',15000),'the wake ends by itself');
   const a=await p.evaluate(()=>({starts:window.__starts,off:window.__src&&window.__src.off,from:WAKE_FROM,wait:window.__src?Math.max(0,window.__src.when-window.__src.ct):0,
     zero:!!window.__src&&window.__zeros.some(t=>Math.abs(t-Math.max(window.__src.ct,window.__src.when))<.03)}));
   const up=await rise(p)-a.wait;
   ok(a.from<=12.74-.3,'it starts '+(12.74-a.from).toFixed(2)+'s before the first of the four notes');
   ok(a.starts===1&&a.off>=a.from&&a.zero&&up>0&&a.off<=12.46&&up>=.2&&a.off+up<=12.74,
     'the score enters at '+(a.off===undefined?'never':a.off.toFixed(3))+' at nothing, up over '+up.toFixed(2)+'s, so the first note is heard whole');
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});
  await block('a press while the wake waits on its score still ends it at once',async()=>{
   const {cx,p,errs}=await open(open_,{vp:{width:320,height:568},init:()=>{try{localStorage.setItem('source.intro.seen','1');}catch(e){}
     OfflineAudioContext.prototype.decodeAudioData=()=>new Promise(()=>{});
     const n=setInterval(()=>{if(window.WAKE&&WAKE.state==='asleep'){clearInterval(n);window.__at=performance.now();document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));window.__took=performance.now()-window.__at;}},2);}});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done',8000),'it ends');
   const a=await p.evaluate(()=>({why:ATU_INTRO.why,started:ATU_INTRO.started,took:window.__took}));
   ok(a.why==='escape'&&!a.started&&a.took<200,'before it began: '+JSON.stringify(a));
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});
  /* a slow browser: the decoded score is kept back until this long after the
     wake began. The times are where each note, and the landing, starts in the
     decoded score. CHANGED 28 December: the landing may be joined too */
  for(const [ms,want] of [[550,'a note'],[800,'a note'],[1300,'a note'],[1950,'a note or the landing, or not at all'],[2500,'nothing: the landing is over']]){
   await block('a score ready '+ms+' ms late joins on '+want,async()=>{
    const {cx,p,errs}=await open(open_,{vp:{width:320,height:568},init:`try{localStorage.setItem('source.intro.seen','1');}catch(e){}
      (()=>{const O=OfflineAudioContext.prototype.decodeAudioData;OfflineAudioContext.prototype.decodeAudioData=function(b,y,n){
       return new Promise((res,rej)=>{O.call(this,b).then(v=>{const f=()=>{const I=window.ATU_INTRO;
        if(I&&I.started&&performance.now()-I.started>=${ms}){window.__ready=true;if(y)y(v);res(v);}else setTimeout(f,5);};f();},rej);});};})();`});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done'&&window.__ready,15000);
    const a=await p.evaluate(()=>{const s=window.__src;return {starts:window.__starts,ready:window.__ready===true,from:WAKE_FROM,ran:s&&(s.at-ATU_INTRO.started)/1000,off:s&&s.off,wait:s&&Math.max(0,s.when-s.ct)};});
    const N=[12.762,13.145,13.512,13.879,14.347], up=await rise(p)-a.wait, k=a.off===undefined?-1:N.findIndex(n=>n-a.off>=0&&n-a.off<=.03);
    if(a.starts===0)ok(a.ready&&ms>=1950,'it does not join at all');
    else{
     ok(ms<2400&&k>=0&&up>0&&up<=.03&&a.off+up<=N[k]+.001,'it joins at '+a.off.toFixed(3)+(k<0?', on no note':', on note '+(k+1)+', over a '+Math.round(up*1000)+' ms edge'));
     ok(Math.abs(a.from+a.ran+a.wait-a.off)<.04,'and in time with the picture, '+(a.from+a.ran+a.wait-a.off).toFixed(3)+'s out'); }
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();});
  }
  await open_.close();

  await block('a tap during the silent film brings the score in, in time, and does not skip',async()=>{
   /* small, so a press is not left waiting behind a frame drawn on the CPU */
   const {cx,p,errs}=await open(browser,{vp:{width:320,height:568}});
   await silent(p); /* CHANGED 25 December */
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='film'&&ATU_INTRO.t>(window.INTRO_FIRST_FROM||0)+2,20000),'the silent film is two seconds in');
   const before=await st(p);
   await p.mouse.click(160,270);
   const came=await until(p,()=>ATU_INTRO.sound===true&&window.__starts===1,3000);
   const d=came&&await p.evaluate(()=>({took:window.__src.at-ATU_INTRO.pressed,
     off:window.__src.off,silent:ATU_INTRO.from+(window.__src.at-ATU_INTRO.started)/1000}));
   ok(came&&before.starts===0&&d.took>=0&&d.took<400,'sound on '+(d?Math.round(d.took):'never')+'ms after the tap');
   ok(came&&Math.abs(d.off-d.silent)<.08,'the score enters at '+(d?d.off.toFixed(3):'-')+' where the silent film was at '+(d?d.silent.toFixed(3):'-'));
   const now=came&&await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r({film:ATU_INTRO.t,
     audio:window.__src.off+window.__src.ctx.currentTime-window.__src.ct}))));
   ok(came&&Math.abs(now.film-now.audio)<.08,'and picture and score stay together: '+JSON.stringify(now));
   const up=await rise(p);
   ok(up!==null&&Math.abs(up-.3)<.05,'coming up over 0.3s: '+up);
   const a=await st(p);
   ok(a.state==='film'&&a.why===null&&a.sheet&&a.t>=before.t&&a.press===0,'the film did not skip and the app did not get the press: '+JSON.stringify(a));
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});

  for(const how of ['Skip','Escape']){
   await block(how+' ends the silent film under 200ms',async()=>{
    const {cx,p}=await open(browser,{vp:{width:320,height:568}});
    await silent(p); /* CHANGED 25 December */
    ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='film'&&ATU_INTRO.t>(window.INTRO_FIRST_FROM||0)+1,20000),'the silent film is running');
    if(how==='Skip'){const b=await p.locator('#intro-skip').boundingBox(); await p.mouse.click(b.x+b.width/2,b.y+b.height/2);}
    else await p.keyboard.press('Escape');
    await until(p,()=>ATU_INTRO.gone!==null,5000);
    const a=await p.evaluate(()=>({why:ATU_INTRO.why,took:ATU_INTRO.gone-ATU_INTRO.pressed,starts:window.__starts}));
    ok(a.why==='skip'&&a.took>0&&a.took<200&&a.starts===0,'gone with no sound: '+JSON.stringify(a));
    await cx.close();});
  }

  await block('the first visit is the cut: up from black at INTRO_FIRST_FROM, the app inside 11s of the press',async()=>{
   const {cx,p}=await open(browser,{vp:{width:390,height:844}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'); await p.mouse.click(195,400); /* CHANGED 25 December: no self start */
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,30000),'one press, and it reaches the app');
   const a=await p.evaluate(()=>({why:ATU_INTRO.why,from:ATU_INTRO.from,named:window.INTRO_FIRST_FROM,
     load:(ATU_INTRO.gone-ATU_INTRO.pressed)/1000,
     film:(ATU_INTRO.gone-ATU_INTRO.started)/1000}));
   ok(a.named>6&&a.named<8&&a.from===a.named,'it started at INTRO_FIRST_FROM: '+a.from+' / '+a.named);
   ok(a.why==='end'&&a.film>8&&a.film<10&&a.load<11,'the whole cut, '+a.film.toFixed(2)+'s of film, the sheet gone '+a.load.toFixed(2)+'s after the press');
   await cx.close();});

  await block('the cut fades up from black, and the landed sheet hands a tap to both the app and the score',async()=>{
   const {cx,p}=await open(browser,{vp:{width:390,height:844}});
   await silent(p); /* CHANGED 25 December */
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='film',20000),'the silent film is running');
   const at=async t=>{ await p.evaluate(t=>{ATU_INTRO.hold=t;},t); await until(p,()=>ATU_INTRO.t===ATU_INTRO.hold,10000);
     return p.evaluate(()=>{const c=document.getElementById('intro-gl');return{o:+getComputedStyle(c).opacity,bg:getComputedStyle(document.getElementById('boot')).backgroundColor};}); };
   /* the clock never runs backwards, so the dark end is read first, from a
      film that has only just begun */
   await p.evaluate(()=>{ if(ATU_INTRO.play)ATU_INTRO.play('film',window.INTRO_FIRST_FROM); });
   const from=await first(p);
   const lo=await at(from+.01), hi=await at(from+.6);
   ok(from>0&&lo.o<.1&&lo.bg==='rgb(1, 2, 7)','at the start the picture is black over black, the app not showing: '+JSON.stringify(lo));
   ok(hi.o===1&&hi.bg==='rgb(1, 2, 7)','0.6s on it is all there, the sheet still dark under it: '+JSON.stringify(hi)); /* CHANGED 25 December, owner ruling */
   await at(15);
   await p.mouse.click(20,420);
   ok(await until(p,()=>ATU_INTRO.sound===true&&window.__starts===1,3000),'a tap on the landed sheet brings the score in');
   const a=await st(p);
   ok(a.press===1&&a.state==='film'&&Math.abs(await p.evaluate(()=>window.__src.off)-15)<.1,'and the app had the tap: '+JSON.stringify(a));
   await cx.close();});

  await block("play('film',0) is still the whole film",async()=>{
   const {cx,p}=await open(browser,{vp:{width:390,height:844}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   const can=await p.evaluate(()=>{ if(!ATU_INTRO.play)return false; ATU_INTRO.play('film',0); return true; });
   await sleep(1000);
   const a=await p.evaluate(()=>({state:ATU_INTRO.state,from:ATU_INTRO.from,t:ATU_INTRO.t,o:getComputedStyle(document.getElementById('intro-gl')).opacity}));
   ok(can&&a.state==='film'&&a.from===0&&a.t<4&&a.o==='1','from 0, with no cut fade: '+JSON.stringify(a));
   await cx.close();});

  for(const how of ['Skip','Escape']){
   await block(how+' reaches the app under 200ms and leaves nothing behind',async()=>{
    /* a small phone: software rendering here draws every pixel on the CPU, and
       a press waits for the frame in hand, so the picture is kept small enough
       that the number below is the intro's and not this machine's */
    const {cx,p}=await open(browser,{vp:{width:320,height:568}});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
    await p.mouse.click(160,270);
    ok(await until(p,()=>ATU_INTRO.sound===true&&ATU_INTRO.t>(window.INTRO_FIRST_FROM||0)+1.5,15000),'the film is running with sound'); /* CHANGED 24 December, owner ruling */
    if(how==='Skip'){const b=await p.locator('#intro-skip').boundingBox(); await p.mouse.click(b.x+b.width/2,b.y+b.height/2);}
    else await p.keyboard.press('Escape');
    await until(p,()=>ATU_INTRO.gone!==null,5000);
    /* from the press's own time stamp to the sheet out of the document */
    const took=await p.evaluate(()=>ATU_INTRO.gone-ATU_INTRO.pressed);
    ok(took>0&&took<200,'the sheet is out of the document '+Math.round(took)+'ms after the press');
    const f=await p.evaluate(()=>ATU_INTRO.frames);
    await sleep(700);
    const a=await st(p);
    ok(a.why==='skip'&&!a.sheet&&a.booted&&!a.sound,'no overlay and no sound: '+JSON.stringify(a));
    ok(a.frames===f&&await p.evaluate(()=>!document.getElementById('intro-gl')),'no loop and no canvas left');
    await cx.close();});
  }

  await block('the second visit wakes on the live page',async()=>{
   const {cx,p}=await open(browser,{vp:{width:320,height:568}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await p.mouse.click(160,270); await until(p,()=>ATU_INTRO.state==='film');
   await p.keyboard.press('Escape'); await until(p,()=>ATU_INTRO.gone!==null,5000);
   const t0=Date.now();
   await p.reload({waitUntil:'load'});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state!=='loading',60000);
   const a=await st(p);
   ok((a.state==='wake'||a.state==='done')&&!a.sheet,'no film and no sheet: '+a.state);
   ok(await until(p,()=>ATU_INTRO.state==='done',15000),'and it ends by itself');
   const b=await p.evaluate(()=>({why:ATU_INTRO.why,mode:ATU_INTRO.mode,kind:WAKE.kind,ran:WAKE.t,starts:window.__starts}));
   ok(b.mode==='wake'&&b.why==='end'&&b.kind==='breath'&&b.ran>1.3&&b.ran<2.2&&b.starts===0,'seconds after the first, one breath, silent: '+JSON.stringify(b)); /* CHANGED 25, 27 and 28 December, owner rulings */
   await cx.close();});

  await block('a browser that cannot remember gets the wake, never the wait',async()=>{
   const {cx,p}=await open(browser,{init:()=>{const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(String(k).indexOf('source.intro')===0)throw new Error('full');return s.call(this,k,v);};}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state!=='loading');
   const a=await st(p);
   ok(a.state==='wake'||(a.state==='done'&&a.why==='end'),'storage that throws is treated as returning: '+JSON.stringify(a));
   ok(await until(p,()=>ATU_INTRO.gone!==null,15000),'and the app is reached');
   await cx.close();});

  await block('no WebGL never traps anyone',async()=>{
   const {cx,p,errs}=await open(browser,{init:()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return this.id==='intro-gl'?null:g.call(this,k,...a);};}});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,5000),'the sheet leaves at once');
   const a=await st(p);
   ok(a.why==='error'&&!a.sheet&&a.booted,'into the app: '+JSON.stringify(a));
   ok(errs.length===0,'with no uncaught error');
   await cx.close();});

  /* THE FALLBACKS, each forced. The old boot sheet left at about 7.8s. */
  const OLD_BOOT=7800;
  for(const [name,why,init] of [
    ['a draw that throws mid film','error',()=>{const d=WebGL2RenderingContext.prototype.drawArrays;WebGL2RenderingContext.prototype.drawArrays=function(...a){if(window.__break)throw new Error('forced');return d.apply(this,a);};}],
    ['frames that stop coming','stall',()=>{const r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.__break?0:r(f);}]]){
   await block(name,async()=>{
    const {cx,p,errs}=await open(browser,{init});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
    await p.mouse.click(400,300);
    await until(p,()=>ATU_INTRO.state==='film'&&ATU_INTRO.t>(window.INTRO_FIRST_FROM||0)+.3); /* CHANGED 24 December, owner ruling */
    const t0=await p.evaluate(()=>{window.__break=true;return performance.now();});
    ok(await until(p,()=>ATU_INTRO.gone!==null,12000),name+': the app is reached');
    const a=await p.evaluate(t0=>({why:ATU_INTRO.why,took:ATU_INTRO.gone-t0,sheet:!!document.getElementById('boot'),booted:document.body.classList.contains('booted')}),t0);
    ok(a.why===why&&a.took<OLD_BOOT&&!a.sheet&&a.booted,name+': '+JSON.stringify(a));
    ok(errs.length===0,name+': no uncaught error '+errs.slice(0,2).join(' | '));
    await cx.close();});}

  await block('sound that cannot start still plays the picture and reaches the app',async()=>{
   const {cx,p,errs}=await open(browser,{init:()=>{window.AudioContext=window.webkitAudioContext=function(){throw new Error('forced');};
     window.OfflineAudioContext=function(){throw new Error('forced');};}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await p.mouse.click(400,300);
   ok(await until(p,()=>ATU_INTRO.state==='film'&&ATU_INTRO.t>(window.INTRO_FIRST_FROM||0)+1,15000),'the film runs on the wall clock: '+JSON.stringify(await st(p)));
   await p.keyboard.press('Escape');
   ok(await until(p,()=>ATU_INTRO.gone!==null,3000),'and the app is reached');
   ok(errs.length===0,'with no uncaught error '+errs.slice(0,2).join(' | '));
   await cx.close();});

  await block('an intro that throws as it starts is taken down',async()=>{
   const bad=path.join(require('os').tmpdir(),'atuned-intro-throws-'+process.pid+'.html');
   const src=fs.readFileSync(FILE,'utf8'), CUT=/function introStart\(\)\s*\{/;
   ok(CUT.test(src),'the start of the intro is in the build, so it can be broken');
   fs.writeFileSync(bad,src.replace(CUT,m=>m+'throw new Error("forced");'));
   try{const {cx,p}=await open(browser,{url:'file://'+bad+'?dev=1&intro=1'});
    ok(await until(p,()=>!document.getElementById('boot')&&document.body.classList.contains('booted'),OLD_BOOT),
     'the app is reached within the old boot time');
    ok(await p.evaluate(()=>!document.querySelector('[role=alert]')),'and no crash message is painted over it');
    await cx.close();}
   finally{fs.rmSync(bad,{force:true});}});

  await block('slow frames cost quality, not the film',async()=>{
   const {cx,p}=await open(browser,{init:()=>{const r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>setTimeout(()=>r(f),60);}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await p.mouse.click(400,300);
   ok(await until(p,()=>ATU_INTRO.frames>30,30000)&&await p.evaluate(()=>ATU_INTRO.quality===2),
     'it starts at the lighter setting and, with slow frames, stays there: '+await p.evaluate(()=>ATU_INTRO.quality)); /* CHANGED 25 December */
   ok((await st(p)).state==='film','and the film is still playing');
   await cx.close();});

  await block('fast frames step the drawing up',async()=>{
   const {cx,p}=await open(browser,{vp:{width:320,height:568},init:()=>{WebGL2RenderingContext.prototype.drawArrays=function(){};}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   ok(await p.evaluate(()=>ATU_INTRO.quality===2),'the lighter setting to begin with');
   await p.mouse.click(160,270);
   ok(await until(p,()=>ATU_INTRO.quality<2,15000),'and up once frames are fast');
   await cx.close();});

  /* 25 December, "it chugs slow": the page under the film does not draw */
  await block('a quick press: the rim at the landing is already whole',async()=>{
   const {cx,p}=await open(browser,{vp:{width:1920,height:1080}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await p.mouse.click(960,540);
   const ink=()=>p.evaluate(()=>{const c=document.getElementById('srcface'),m=SrcFace.rim(),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
     let n=0;for(let i=0;i<720;i++){const a=i/720*Math.PI*2,r=m.r2,x=Math.round((m.w/2+Math.cos(a)*r)*m.dpr),y=Math.round((m.h/2+Math.sin(a)*r)*m.dpr);n+=d[(y*c.width+x)*4+3];}
     return {on:m.on,n:n};});
   await p.evaluate(()=>{ATU_INTRO.hold=14.38;}); await until(p,()=>ATU_INTRO.t===14.38,20000); await sleep(600);
   const a=await ink();
   await p.evaluate(()=>{ATU_INTRO.hold=14.9;}); await until(p,()=>ATU_INTRO.t===14.9,20000); await sleep(1800);
   const b=await ink();
   ok(a.on&&a.n===0&&b.n===0,'no ring is drawn on the face past its disc, at the landing or awake: '+a.n+' and '+b.n);
   await cx.close();});

  await block('SeaQ paints nothing while the film covers it, and is awake for the landing',async()=>{
   const {cx,p}=await open(browser,{vp:{width:800,height:600},init:()=>{window.__face=0;const c=CanvasRenderingContext2D.prototype.clearRect;
     CanvasRenderingContext2D.prototype.clearRect=function(...a){if(this.canvas.id==='srcface')window.__face++;return c.apply(this,a);};}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await sleep(700);
   const w=await p.evaluate(async()=>{const n=window.__face;await new Promise(r=>setTimeout(r,900));return window.__face-n;});
   ok(w===0,'while the point waits, SeaQ painted '+w+' frames');
   await p.mouse.click(400,300); await until(p,()=>ATU_INTRO.state==='film');
   await p.evaluate(()=>{ATU_INTRO.hold=10;}); await until(p,()=>ATU_INTRO.t===10,15000);
   const f=await p.evaluate(async()=>{const n=window.__face;await new Promise(r=>setTimeout(r,900));return window.__face-n;});
   ok(f===0,'mid film, SeaQ painted '+f+' frames');
   const loop=await p.evaluate(()=>({rest:window.ATU_REST,anims:document.getAnimations().filter(a=>a.playState==='running'&&a.effect.target&&!a.effect.target.closest('#boot,#login')).length}));
   ok(loop.rest===true&&loop.anims===0,'the page\'s own loop rests and no animation runs under the film: '+JSON.stringify(loop));
   await p.evaluate(()=>{ATU_INTRO.hold=14.2;}); await until(p,()=>ATU_INTRO.t===14.2,15000); await sleep(300);
   const h=await p.evaluate(async()=>{const n=window.__face;await new Promise(r=>setTimeout(r,900));return window.__face-n;});
   ok(h===0,'and none while the edge closes, when its frames would be the ones dropped: '+h);
   await p.evaluate(()=>{ATU_INTRO.hold=14.9;}); await until(p,()=>ATU_INTRO.t===14.9,15000); await sleep(600);
   const g=await p.evaluate(()=>({n:window.__face,rest:window.ATU_REST}));
   await sleep(600);
   ok(g.rest===false&&await p.evaluate(()=>window.__face)>g.n,'at 14.9, before the first ring opens onto it, it is painting again');
   await p.keyboard.press('Escape'); await until(p,()=>ATU_INTRO.gone!==null,5000);
   ok(await p.evaluate(()=>window.ATU_REST===false),'and every way out leaves it awake');
   await cx.close();});

  await block('Escape ends it while the last light settles, and the dial under it is the live one',async()=>{
   const {cx,p}=await open(browser,{vp:{width:390,height:844}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await p.mouse.click(195,400);
   await until(p,()=>ATU_INTRO.state==='film');
   await p.evaluate(()=>{ATU_INTRO.hold=16.28;});
   await until(p,()=>ATU_INTRO.t===16.28&&document.getElementById('boot').classList.contains('intro-landed'),30000);
   await sleep(1500);
   const clip=await p.evaluate(()=>{const c=document.getElementById('srcface').getBoundingClientRect(),r=SrcFace.rim().rf;
     return {x:c.left+c.width/2-r,y:c.top+c.height/2-r,width:2*r,height:2*r};});
   const a=(await p.screenshot({clip})).toString('base64');
   await p.keyboard.press('Escape');
   ok(await until(p,()=>ATU_INTRO.gone!==null,3000),'Escape after the landing ends it');
   await sleep(300);
   const b=(await p.screenshot({clip})).toString('base64');
   const diff=await p.evaluate(async([a,b])=>{const load=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();
     const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);return g.getImageData(0,0,c.width,c.height).data;};
     const x=await load(a),y=await load(b);let d=0,n=0;for(let i=0;i<x.length;i+=4){d+=Math.abs(x[i]-y[i])+Math.abs(x[i+1]-y[i+1])+Math.abs(x[i+2]-y[i+2]);n+=3;}return d/n;},[a,b]);
   ok(diff<6,'the last film frame and the live dial differ by '+diff.toFixed(2)+' of 255 on average');
   await cx.close();});

  await block('reduced motion: the mark fades in and out, no film',async()=>{
   const {cx,p}=await open(browser,{reduced:true});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,8000),'it leaves by itself');
   const a=await p.evaluate(()=>({why:ATU_INTRO.why,mode:ATU_INTRO.mode,frames:ATU_INTRO.frames,starts:window.__starts,booted:document.body.classList.contains('booted')}));
   ok(a.mode===null&&a.frames===0&&a.starts===0&&a.booted,'no film loop and no sound: '+JSON.stringify(a));
   await cx.close();});

  for(const vp of [{width:1920,height:1080},{width:390,height:844}]){
   await block('it lands on the live dial at '+vp.width,async()=>{
    const {cx,p}=await open(browser,{vp});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait',60000);
    await p.mouse.click(vp.width/2,vp.height/2);
    await until(p,()=>ATU_INTRO.state==='film');
    await p.evaluate(()=>{ATU_INTRO.hold=14.9;});
    await until(p,()=>ATU_INTRO.t===14.9&&ATU_INTRO.landing,30000);
    await sleep(1500);
    const d=await p.evaluate(()=>{const c=document.getElementById('srcface').getBoundingClientRect();
      return {l:ATU_INTRO.landing,x:c.left+c.width/2,y:c.top+c.height/2,r:SrcFace.rim().rf};});
    ok(d.l&&d.l.dial&&Math.abs(d.l.x-d.x)<=2&&Math.abs(d.l.y-d.y)<=2&&Math.abs(d.l.r-d.r)<=2,
      'film '+JSON.stringify(d.l)+' against the page\'s own dial '+Math.round(d.x)+','+Math.round(d.y)+' r'+d.r.toFixed(1));
    /* and on the picture: from the centre out, the dark disc ends at the dial's radius */
    const shot=(await p.screenshot()).toString('base64');
    const edge=await p.evaluate(async({shot,d})=>{const i=new Image();i.src='data:image/png;base64,'+shot;await i.decode();
      const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);
      const at=(x,y)=>{const q=g.getImageData(Math.round(x),Math.round(y),1,1).data;return Math.min(q[0],q[1],q[2]);};
      const out=(dx,dy)=>{for(let r=d.r-8;r<d.r+12;r++)if(at(d.x+dx*r,d.y+dy*r)>225)return r;return -1;};
      return [out(1,0),out(-1,0),out(0,1)];},{shot,d});
    ok(edge.every(e=>e>0&&Math.abs(e-d.r)<=3),'the film\'s disc ends where the live disc does, '+edge.join(' ')+' against '+d.r.toFixed(1));
    await cx.close();});
  }

  /* 25 December, the owner: "That alpha dissolve is what's making it look
     bad." A hard round edge lands on SeaQ: the page outside it is exactly the
     page, the film inside it is exactly solid. Held at the landing's own
     moments and read off the picture. */
  const LAND_AT=[14.1,14.2,14.32,14.45,15.1];
  for(const vp of [{width:1280,height:720},{width:390,height:844}]){
   await block('the hard edge at '+vp.width+': page white outside, film solid inside',async()=>{
    const bare=await open(browser,{vp,url:'file://'+FILE+'?dev=1'});
    await sleep(1500);
    const clean=(await bare.p.screenshot()).toString('base64');
    await bare.cx.close();
    const {cx,p,errs}=await open(browser,{vp});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait',60000);
    await p.mouse.click(vp.width/2,vp.height/2);
    await until(p,()=>ATU_INTRO.state==='film');
    let worst=0, seen=0, soft=0, thin=[], edge=null;
    for(const t of LAND_AT){
     await p.evaluate(t=>{ATU_INTRO.hold=t;},t);
     await until(p,()=>ATU_INTRO.t===ATU_INTRO.hold,30000);
     await sleep(250);
     const shot=(await p.screenshot()).toString('base64');
     const m=await p.evaluate(async({shot,clean})=>{
      const load=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();
       const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);return g.getImageData(0,0,c.width,c.height);};
      const a=await load(shot), b=await load(clean), W=a.width, H=a.height;
      const d=document.getElementById('srcface').getBoundingClientRect(), x=d.left+d.width/2, y=d.top+d.height/2, rf=SrcFace.rim().rf;
      const E=ATU_INTRO.edge||null, out=Math.max(E?E.r:rf,rf*1.2)+4;
      /* the buttons the landing nudges, and Skip, are the page's to move */
      const boxes=[...document.querySelectorAll('button,[role=button]')].map(n=>n.getBoundingClientRect()).filter(r=>r.width&&r.width<200);
      let n=0,bad=0;
      for(let j=0;j<H;j+=2)for(let i=0;i<W;i+=2){ const k=(j*W+i)*4;
       if(!(b.data[k]===255&&b.data[k+1]===255&&b.data[k+2]===255))continue;
       if(Math.hypot(i-x,j-y)<out||boxes.some(r=>i>r.left-40&&i<r.right+40&&j>r.top-40&&j<r.bottom+40))continue;
       n++; if(!(a.data[k]===255&&a.data[k+1]===255&&a.data[k+2]===255))bad++; }
      /* every canvas or video still showing: its opacity, all the way up */
      const thin=[...document.querySelectorAll('#boot canvas,#boot video')].map(c=>{let o=1;for(let n=c;n&&n.nodeType===1;n=n.parentElement){const s=getComputedStyle(n);if(s.display==='none'||s.visibility==='hidden')return 0;o*=+s.opacity;}return o;}).filter(o=>o>0&&o<1);
      /* and the film's own pixels */
      let soft=0; const gl=document.getElementById('intro-gl');
      if(gl&&getComputedStyle(document.getElementById('intro-gl').parentElement).visibility!=='hidden'){
       const c=document.createElement('canvas');c.width=160;c.height=90;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(gl,0,0,160,90);
       const q=g.getImageData(0,0,160,90).data; for(let i=3;i<q.length;i+=4)if(q[i]!==255)soft++; }
      return {n,bad,thin,soft,E,x,y,rf};},{shot,clean});
     seen+=m.n; worst+=m.bad; soft+=m.soft; thin=thin.concat(m.thin); if(t===14.32)edge=m;
    }
    ok(seen>2000&&worst===0,'outside the edge every landing frame is exactly the white page: '+worst+' of '+seen+' white points changed');
    ok(thin.length===0,'no canvas or video is part see-through at any of them: '+JSON.stringify(thin));
    ok(soft===0,'and the film\'s own pixels are all solid, '+soft+' are not');
    const E=edge&&edge.E;
    ok(!!E&&Math.abs(E.x-edge.x)<1&&Math.abs(E.y-edge.y)<1&&Math.abs(E.r-edge.rf)<1,
     'on the last big note the edge is the live dial: '+JSON.stringify(E)+' against '+(edge?[edge.x,edge.y,edge.rf].map(v=>v.toFixed(2)).join(' '):'-'));
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();});
  }

  /* CHANGED 28 December, owner ruling: it was dark from the first paint */
  await block('a returning visit is white from the first paint, and the light opens a step to a note',async()=>{
   const {cx,p}=await open(browser,{vp:{width:800,height:600},init:()=>{try{localStorage.setItem('source.intro.seen','1');}catch(e){}
     const f=()=>{const b=document.getElementById('boot');if(b)window.__first=getComputedStyle(b).backgroundColor;else requestAnimationFrame(f);};requestAnimationFrame(f);}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done',60000);
   ok(await p.evaluate(()=>window.__first)==='rgb(255, 255, 255)','the first frame is the page\'s own white');
   const page=[], rad=[];
   /* just before each of the four notes, and before the landing */
   for(const t of [.66,1.04,1.41,1.78,2.25]){
    await p.evaluate(t=>{SrcFace.intro(()=>t,{kind:'full'});},t); await sleep(150);
    rad.push(await p.evaluate(()=>SrcFace.state().wake.r));
    const shot=(await p.screenshot()).toString('base64');
    page.push(await p.evaluate(async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();
      const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);
      return Math.min(...[[4,4],[i.width-5,4],[i.width/2,6]].map(([x,y])=>Math.min(...g.getImageData(x,y,1,1).data.slice(0,3))));},shot)); }
   ok(page.every(v=>v>240),'and the page stays white through every note: '+page.join(' '));
   ok(rad[0]===0&&rad[1]>.4&&rad.slice(1,4).every((r,i)=>r>rad[i]*1.15||r>=1)&&rad[3]>=1,'and each note has left the light a clear step wider: '+rad.map(r=>r.toFixed(2)).join(' '));
   await cx.close();});

  await block('a page with no dial: the wave reveals it, no wrong target',async()=>{
   const {cx,p}=await open(browser,{url:'file://'+FILE});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait',60000);
   await p.mouse.click(400,300);
   await until(p,()=>ATU_INTRO.state==='film');
   await p.evaluate(()=>{ATU_INTRO.hold=14.9;});
   await until(p,()=>ATU_INTRO.t===14.9&&ATU_INTRO.landing,30000);
   const a=await p.evaluate(()=>({l:ATU_INTRO.landing,door:LOGIN.open}));
   ok(a.door&&a.l.dial===false&&Math.abs(a.l.x-400)<1,'the door is up, SeaQ stays at the centre: '+JSON.stringify(a));
   await p.evaluate(()=>{ATU_INTRO.hold=null;});
   ok(await until(p,()=>ATU_INTRO.gone!==null,20000),'and the film leaves');
   await cx.close();});

  /* 25 December, owner ruling: "Use the circle there too", over 24 December's
     "fade out and then pop login": the edge closes and shuts, then the card
     pops. The door is the
     file with no ?dev=1. Every 50 ms: what the card shows against what the
     intro still shows. */
  const sample=()=>{
   const eff=n=>{let o=1;for(;n&&n.nodeType===1;n=n.parentElement){const c=getComputedStyle(n);if(c.display==='none'||c.visibility==='hidden')return 0;o*=+c.opacity;}return o;};
   window.__s=[];
   window.__popped=null;
   new MutationObserver((m,mo)=>{ if(!window.ATU_INTRO||document.getElementById('boot'))return; mo.disconnect();
     const c=document.querySelector('#login>.login-card'); if(!c)return;
     const a=getComputedStyle(c), q=document.createElement('i'); q.style.animation='none var(--m-open) var(--m-ease-open)'; document.body.appendChild(q);
     const w=getComputedStyle(q);
     window.__popped={name:a.animationName,dur:a.animationDuration,ease:a.animationTimingFunction,wantDur:w.animationDuration,wantEase:w.animationTimingFunction};
     q.remove();
     const k=c.getAnimations().filter(x=>x.animationName===a.animationName)[0];
     if(k)window.__popped.frames=k.effect.getKeyframes().map(f=>[+f.opacity,f.transform]);
   }).observe(document,{childList:true,subtree:true});
   /* from the moment ui/intro.js has the sheet */
   const one=()=>{ if(!window.ATU_INTRO)return; const c=document.querySelector('#login>.login-card'), b=document.getElementById('boot');
     if(!c)return; const r=c.getBoundingClientRect();
     const top=document.elementFromPoint(r.left+r.width/2,r.top+20);
     /* CHANGED 25 December: the film canvas sits in a box, so the layers are read off what is painted */
     const layer=b?Math.max(0,...[...b.querySelectorAll('canvas,video,button')].map(eff)):0;
     window.__s.push({at:performance.now(),edge:ATU_INTRO.edge?ATU_INTRO.edge.r:null,card:eff(c),open:!!top&&c.contains(top),layer,sheet:!!b,landed:!!b&&b.classList.contains('intro-landed')}); };
   window.__si=setInterval(one,50); };
  const doorUrl='file://'+FILE;
  const ending=async(p,how)=>{
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,30000),how+': the sheet leaves');
   await sleep(900);
   const s=await p.evaluate(()=>{clearInterval(window.__si);return window.__s;});
   const bad=s.filter(x=>(x.card>.02||(x.open&&x.sheet))&&x.layer>.02);
   const seen=s.filter(x=>x.sheet&&x.layer>.02).length;
   ok(seen>2&&bad.length===0,how+': no sample shows the card with the film, '+bad.length+' of '+s.length+', the film on screen in '+seen+(bad.length?' first '+JSON.stringify(bad[0]):''));
   ok(s.filter(x=>x.sheet).every(x=>x.card<=.02&&!x.landed),how+': the card is unpainted and the sheet keeps the presses until it goes');
   const z=s[s.length-1];
   ok(z&&!z.sheet&&z.card===1&&z.open,how+': the card ends fully visible, on top: '+JSON.stringify(z));
   const q=await p.evaluate(()=>window.__popped);
   ok(q&&q.name==='loginPop'&&q.dur===q.wantDur&&q.dur==='0.28s'&&q.ease===q.wantEase,how+': it pops on the open token: '+JSON.stringify(q));
   ok(q&&q.frames&&q.frames[0][0]===0&&q.frames[0][1]==='scale(0.96)'&&q.frames[1][0]===1,how+': from nothing at .96');
   await p.click('#loginb-new',{timeout:5000});
   ok(await p.evaluate(()=>document.querySelector('#login .ob-h').textContent==='Create account'),how+': and it takes a press'); };

  for(const vp of [{width:800,height:600},{width:390,height:844}]){
   await block('at the door, a first visit closes as a circle and then the card pops, at '+vp.width,async()=>{
    const {cx,p,errs}=await open(browser,{url:doorUrl,vp,init:sample});
    ok(await p.evaluate(()=>LOGIN.open),'nobody is signed in: the card is what waits');
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'); await p.mouse.click(vp.width/2,vp.height/2); /* CHANGED 25 December */
    await ending(p,'first visit');
    const a=await p.evaluate(()=>({why:ATU_INTRO.why,ran:(ATU_INTRO.gone-ATU_INTRO.started)/1000,
      thin:window.__s.filter(x=>x.sheet&&x.layer>.02&&x.layer<.98&&x.at>ATU_INTRO.gone-1200).length, last:ATU_INTRO.edge&&ATU_INTRO.edge.r,
      load:(ATU_INTRO.gone-performance.getEntriesByType('navigation')[0].loadEventEnd)/1000}));
    ok(a.why==='end'&&a.ran>7.4&&a.ran<8.4&&a.thin===0&&a.last===0,'the circle shut and nothing thinned, the card usable '+a.ran.toFixed(2)+'s into the film, '+a.load.toFixed(2)+'s after load');
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();});
  }

  await block('at the door, the edge closes over the plain ground, hard, and shuts',async()=>{
   const {cx,p}=await open(browser,{url:doorUrl,vp:{width:800,height:600}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait',60000); await p.mouse.click(400,300);
   await until(p,()=>ATU_INTRO.state==='film'); let was=1e9;
   for(const t of [14.2,14.4,14.7]){
    await p.evaluate(t=>{ATU_INTRO.hold=t;},t); await until(p,()=>ATU_INTRO.t===ATU_INTRO.hold&&ATU_INTRO.edge,30000); await sleep(250);
    const a=await p.evaluate(()=>{const e=ATU_INTRO.edge,b=document.getElementById('boot'),c=document.querySelector('#login>.login-card');
     return {r:e.r,clip:document.getElementById('intro-film').style.clipPath,op:document.getElementById('intro-gl').style.opacity,bg:getComputedStyle(b).backgroundColor,skip:getComputedStyle(document.getElementById('intro-skip')).visibility,card:getComputedStyle(c).opacity};});
    ok(a.r>0&&a.r<was&&/^circle/.test(a.clip)&&a.op===''&&a.bg==='rgb(6, 6, 10)'&&a.skip==='hidden'&&a.card==='0','at '+t+': '+JSON.stringify(a)); was=a.r; }
   await p.evaluate(()=>{ATU_INTRO.hold=null;}); ok(await until(p,()=>ATU_INTRO.gone!==null,20000),'and the sheet leaves');
   await cx.close();});

  /* CHANGED 28 December, owner ruling: no film ahead of the card for a returning
     visitor, so no pop: it simply stands. tests/introwake.js wakes CQ behind it */
  await block('at the door, a returning visitor finds the card standing',async()=>{
   const {cx,p}=await open(browser,{url:doorUrl,vp:{width:390,height:844},init:'try{localStorage.setItem("source.intro.seen","1")}catch(e){};('+sample+')()'});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,4000)&&await p.evaluate(()=>ATU_INTRO.mode==='wake'),'no film');
   await sleep(400);
   const s=await p.evaluate(()=>{clearInterval(window.__si);return window.__s.filter(x=>!x.sheet);});
   ok(s.length>0&&s.every(x=>x.card===1&&x.open),'the card is whole and on top in every sample once the page is there: '+s.length);
   await p.click('#loginb-new',{timeout:5000});
   ok(await p.evaluate(()=>document.querySelector('#login .ob-h').textContent==='Create account'),'and it takes a press');
   await cx.close();});

  for(const how of ['Skip','Escape']){
   await block('at the door, '+how+' fades out first, then pops the card',async()=>{
    const {cx,p}=await open(browser,{url:doorUrl,vp:{width:320,height:568},init:sample});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'); await p.mouse.click(160,270); /* CHANGED 25 December */
    ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='film'&&ATU_INTRO.t>window.INTRO_FIRST_FROM+1.5,20000),'the film is running');
    await sleep(200);
    if(how==='Skip'){const b=await p.locator('#intro-skip').boundingBox(); await p.mouse.click(b.x+b.width/2,b.y+b.height/2);}
    else await p.keyboard.press('Escape');
    await ending(p,how);
    const a=await p.evaluate(()=>({why:ATU_INTRO.why,took:ATU_INTRO.gone-ATU_INTRO.pressed,
      mid:window.__s.filter(x=>x.sheet&&x.at>ATU_INTRO.pressed&&x.layer>.02&&x.layer<.98).length}));
    ok(a.why==='skip'&&a.took>=190&&a.took<450&&a.mid>0,'a fade of about 200ms: '+JSON.stringify(a));
    await cx.close();});
  }

  /* 26 December, the owner: "Moves on by itself." */
  await block('at the door, five seconds with no press moves on by itself',async()=>{
   const {cx,p,errs}=await open(browser,{url:doorUrl,init:sample});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'); const t0=Date.now();
   ok(await until(p,()=>ATU_INTRO.state==='done',9000),'it moved on');
   const ran=(Date.now()-t0)/1000;
   ok(ran>4&&ran<8,'after about five seconds: '+ran.toFixed(1));
   ok(await until(p,()=>!document.getElementById('boot')&&LOGIN.open&&getComputedStyle(document.querySelector('#login>.login-card')).opacity==='1',4000),'the sign in card stands with nothing over it');
   const a=await st(p); ok(a.why==='idle'&&a.starts===0&&a.frames===0,'no film, no sound: '+JSON.stringify(a));
   ok(await p.evaluate(()=>localStorage.getItem('source.intro.seen')==='1'),'and the next visit does not wait on the light again');
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
   await cx.close();});
  await block('a page nobody is looking at does not move on, and a Tab starts the count again',async()=>{
   const {cx,p}=await open(browser,{url:doorUrl,init:"window.__h=true;Object.defineProperty(document,'hidden',{get:()=>window.__h,configurable:true});"});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'); await sleep(6500);
   ok(await p.evaluate(()=>ATU_INTRO.state==='wait'),'out of view it still waits');
   await p.evaluate(()=>{window.__h=false;document.dispatchEvent(new Event('visibilitychange'));}); await sleep(3500);
   await p.keyboard.press('Tab'); await sleep(3500);
   ok(await p.evaluate(()=>ATU_INTRO.state==='wait'),'seven seconds in view with a Tab half way, it still waits');
   ok(await until(p,()=>ATU_INTRO.state==='done'&&ATU_INTRO.why==='idle',5000),'then it moves on');
   await cx.close();});

  await block('at the door with reduced motion, the card is simply there',async()=>{
   const {cx,p}=await open(browser,{url:doorUrl,reduced:true,init:sample});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,3000),'no sheet');
   const a=await p.evaluate(()=>{const c=document.querySelector('#login>.login-card'),s=getComputedStyle(c);
     return {sheet:!!document.getElementById('boot'),o:s.opacity,anim:s.animationName,frames:ATU_INTRO.frames};});
   ok(!a.sheet&&a.o==='1'&&a.anim==='none'&&a.frames===0,'no film and no pop: '+JSON.stringify(a));
   await sleep(200);
   const s=await p.evaluate(()=>{clearInterval(window.__si);return window.__s;});
   ok(s.length>0&&s.every(x=>!x.sheet&&x.card===1),'no stills over it either: '+s.filter(x=>x.sheet).length+' of '+s.length+' with a sheet');
   await cx.close();});

  await block('dev=1 alone has no intro',async()=>{
   const {cx,p}=await open(browser,{url:'file://'+FILE+'?dev=1'});
   ok(await until(p,()=>document.body.classList.contains('booted'),5000),'straight into the app');
   ok(await p.evaluate(()=>!document.getElementById('boot')&&ATU_INTRO.why==='dev'),'no sheet left');
   await cx.close();});

  await block('the two struck lines are gone',async()=>{
   const src=fs.readFileSync(FILE,'utf8');
   ok(!/this is the path home/i.test(src),'no "Release and align, this is the path home."');
   ok(!/Powered by<\/span>|powered by Source OS\s*<|class="bs-by"/.test(src),'no "Powered by Source OS" card');
  });
 }finally{ await browser.close(); }
 console.log('\n  '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
