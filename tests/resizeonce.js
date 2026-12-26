/* ============================================================
   A RESIZE REDRAWS ONCE A FRAME, REAL CHROMIUM. ui/resizegate.js, 24 December.

   Thirty resize events are fired inside one frame, on each page that answers
   one, and every surface's redraws are counted: one, never thirty, and never
   none, because a gate that stopped the redraw would pass "at most one".

   What is counted is the thing the surface does when it is redrawn (its
   canvas is sized, its placing function runs, its attribute is written), and
   never the listener, so the count means the same on a build with no gate.
   Then the window really moves, and each canvas has to be the size of its own
   box with something drawn in it, in the first picture and not only later.

   And the source is read: a new window resize listener anywhere but the gate
   fails here by file name, with the ones allowed listed and why.
   Needs NODE_PATH at a playwright install and runs from the repo root.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path'), fs=require('fs');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
let pass=0, fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('  FAIL '+m);}};

/* ---- the source ---- */
const ALLOWED={
 'ui/resizegate.js':'the gate itself',
 'ui/analytics.js':'only where there is no ResizeObserver, and it waits 80 ms after the last event',
 'ui/unicloud.js':'only marks its box stale: its own loop reads it and sizes the canvas once, before it draws',
 'ui/insightui.js':'held by the design thread: its insFit still runs on every event',
 'shell/head.html':'writes the rail factor, and only when it changes'};
(function(){
 const src=path.resolve('atuned_src'), seen={};
 ['ui','shell'].forEach(d=>fs.readdirSync(path.join(src,d)).filter(f=>/\.(js|html)$/.test(f)).forEach(f=>{
  const t=fs.readFileSync(path.join(src,d,f),'utf8');
  if(/addEventListener\(\s*['"]resize['"]|\bonresize\s*=/.test(t))seen[d+'/'+f]=1;}));
 const extra=Object.keys(seen).filter(f=>!ALLOWED[f]);
 ok(!extra.length,'every surface asks the one gate for a resize (atuResize, ui/resizegate.js), and these do not: '+extra.join(', '));
})();

/* ---- the count ---- */
const PROBE=()=>{
 const C=window.__rz={on:false,n:{},add(k){if(this.on)this.n[k]=(this.n[k]||0)+1;}};
 const w=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width');
 Object.defineProperty(HTMLCanvasElement.prototype,'width',{configurable:true,enumerable:w.enumerable,get:w.get,
  set(v){if(this.id)C.add('canvas '+this.id);w.set.call(this,v);}});
 const sp=CSSStyleDeclaration.prototype.setProperty;
 CSSStyleDeclaration.prototype.setProperty=function(k){if(k==='--secx')C.add('section row');return sp.apply(this,arguments);};
 const sa=Element.prototype.setAttribute;
 Element.prototype.setAttribute=function(k){
  if(k==='data-end'&&this.id==='tabbar')C.add('tab edge');
  return sa.apply(this,arguments);};
 const tg=DOMTokenList.prototype.toggle;
 DOMTokenList.prototype.toggle=function(k){if(k==='tip-sheet')C.add('tooltip');return tg.apply(this,arguments);};
 const gr=Element.prototype.getBoundingClientRect;
 Element.prototype.getBoundingClientRect=function(){
  if(this.id==='secbar')C.add('nav pour');
  if(this.id==='unicloud')C.add('cloud');
  return gr.call(this);};
};
const WRAP=()=>{
 /* a function declared at the top of the script is a property of the window,
    and a call to it by name reads that property, so this counts the call */
 const w=(fn,k,only)=>{const f=window[fn]; if(typeof f!=='function'){(window.__miss=window.__miss||[]).push(fn);return;}
  window[fn]=function(){if(!only||String(new Error().stack).indexOf(only)>=0)__rz.add(k);return f.apply(this,arguments);};};
 w('layout','wheel'); w('render','rails'); w('gdPlace','screen guide');
 w('renderMap','body map'); /* the reveal cards ask it for the circle's place too, and theirs is not this card */
 w('tutBlocks','first run card','tutPlace'); w('pwTipHide','paywall card'); w('qrPopZoom','release pop up');
 w('envStagePaint','room'); w('clRender','compass');
};
async function open(browser,w,h,own){
 const cx=await browser.newContext({viewport:{width:w,height:h}});
 await cx.addInitScript(FULL_SIGHT); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(PROBE);
 const p=await cx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(String(e&&e.message||e)));
 await p.goto(FILE,{waitUntil:'load',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok'||document.body.classList.contains('booted'),null,{timeout:90000}).catch(()=>{});
 await p.waitForTimeout(800);
 await p.evaluate(own=>{if(typeof obClose==='function'&&typeof OB!=='undefined'&&OB.open)obClose(); if(!own)loadP(1);},!!own);
 await p.waitForTimeout(600);
 return {cx,p};
}
const go=async(p,tab)=>{await p.evaluate(t=>{setTab(TAB[t]);render();},tab); await p.waitForTimeout(1200);};
/* thirty events in one task, then two frames for whatever they asked for */
const burst=p=>p.evaluate(()=>new Promise(done=>{
 const C=window.__rz; C.n={};
 requestAnimationFrame(()=>{
  C.on=true;
  for(let i=0;i<30;i++)window.dispatchEvent(new Event('resize'));
  requestAnimationFrame(()=>requestAnimationFrame(()=>{C.on=false; done(Object.assign({},C.n));}));});}));
const once=(n,k,where)=>ok(n[k]===1,where+': thirty resize events in one frame redraw the '+k+' once ('+(n[k]||0)+')');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--disable-dev-shm-usage']});
 require('./intro.js').pressFilm(browser);
 {
  const {cx,p}=await open(browser,1600,1000,true);
  await p.evaluate(WRAP);
  const miss=await p.evaluate(()=>window.__miss||[]);
  ok(!miss.length,'every placing function this gate counts still exists: '+miss.join(', '));

  let n;
  /* the first run card opens only for a person's own record, so before the example is loaded */
  await go(p,'STORY');
  ok(await p.evaluate(()=>TUT.open||tutOpen(true)),'the first run card opens');
  await p.waitForTimeout(700);
  /* the card asks for its place once more, 400 ms after it opens. On a slow machine that timer was still waiting
     here and was counted as a second redraw, so the wait is on the page's own clock, behind it */
  await p.evaluate(()=>new Promise(r=>setTimeout(r,500)));
  n=await burst(p); once(n,'first run card','Story, the first run card open');
  /* a card that closed while a frame was waiting is not placed by it */
  const late=await p.evaluate(()=>new Promise(d=>{__rz.n={};__rz.on=true;window.dispatchEvent(new Event('resize'));const at=__rz.n['first run card']||0;
   tutClose('skip');requestAnimationFrame(()=>requestAnimationFrame(()=>{__rz.on=false;d((__rz.n['first run card']||0)-at);}));}));
  ok(late===0,'a card closed before the frame is not placed by it ('+late+')');

  await p.evaluate(()=>{loadP(1);}); await go(p,'FIELD');
  n=await burst(p);
  ['wheel','canvas cv','rails','section row','tab edge','tooltip'].forEach(k=>once(n,k,'Field'));
  ok(n['room']<=2,'Field: the room behind it is asked for no more than twice, the rails and the window ('+n['room']+')');
  ok(n['nav pour']===undefined||n['nav pour']<=2,'Field: the lit pill is measured in one pass ('+n['nav pour']+')');

  ok(await p.evaluate(()=>guideOpen()),'the screen guide opens on the Field'); await p.waitForTimeout(400);
  n=await burst(p); once(n,'screen guide','Field, the guide open');
  await p.evaluate(()=>{guideShut();}); await p.waitForTimeout(300);

  await go(p,'ENERGY'); n=await burst(p); once(n,'body map','Body'); once(n,'rails','Body');

  await p.evaluate(()=>{setTab(TAB.COMPASS);render();}); await p.waitForTimeout(1500);
  n=await burst(p); once(n,'compass','Compass'); once(n,'canvas conecv','Compass');

  await p.evaluate(()=>{paywallOpen(null);}); await p.waitForTimeout(500);
  n=await burst(p); once(n,'paywall card','Paywall');
  await p.evaluate(()=>{paywallClose();}); await p.waitForTimeout(400);

  /* ---- the window really moves ---- */
  const box=(sel)=>p.evaluate(s=>{const c=document.querySelector(s); if(!c)return null;
   const b=c.getBoundingClientRect(), r=c.width/b.width, r2=c.height/b.height;
   const t=document.createElement('canvas'); t.width=60; t.height=60; const g=t.getContext('2d'); g.drawImage(c,0,0,60,60);
   const d=g.getImageData(0,0,60,60).data; let lit=0; for(let i=3;i<d.length;i+=4)if(d[i]>0)lit++;
   return {w:b.width,h:b.height,skew:Math.abs(r-r2),lit};},sel);
  for(const [tab,sel,nm] of [['FIELD','#cv','wheel']]){
   await p.setViewportSize({width:1600,height:1000}); await go(p,tab);
   const a=await box(sel);
   /* every frame of a drag, not only the last: a canvas sized after its loop
      had drawn was blank in each of them */
   await p.evaluate(s=>{window.__bl=0;window.__fr=0;window.__go=1;
    const look=()=>{const c=document.querySelector(s);
     if(c&&__lastW!==undefined&&c.width!==__lastW){__fr++;
      const t=document.createElement('canvas');t.width=60;t.height=60;const g=t.getContext('2d');g.drawImage(c,0,0,60,60);
      const d=g.getImageData(0,0,60,60).data;let l=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)l++; if(!l)__bl++;}
     window.__lastW=c?c.width:0;};
    window.__lastW=undefined;
    /* a task posted from a frame runs after that frame has painted */
    const ch=new MessageChannel(); ch.port1.onmessage=look;
    (function f(){if(!__go)return; ch.port2.postMessage(0); requestAnimationFrame(f);})();},sel);
   for(const w of [1560,1500,1440,1380,1320])await p.setViewportSize({width:w,height:900});
   await p.waitForTimeout(700);
   const m=await p.evaluate(()=>{__go=0;return {bl:__bl,fr:__fr};});
   const b=await box(sel);
   ok(a&&b&&Math.abs(b.h-a.h)>20&&b.skew<0.03&&b.lit>50,'the '+nm+' follows the window, in proportion and drawn ('+JSON.stringify(b)+')');
   ok(m.fr>0&&m.bl===0,'and is never blank on the way ('+m.bl+' of '+m.fr+' new sizes)');
  }
  ok(!p.errs.length,'no page error: '+p.errs.join(' | '));
  await cx.close();
 }
 {
  const {cx,p}=await open(browser,390,844);
  await p.evaluate(WRAP); await go(p,'FIELD');
  const n=await burst(p);
  ['wheel','canvas cv','rails','tooltip'].forEach(k=>once(n,k,'Field at 390'));
  ok(!p.errs.length,'no page error at 390: '+p.errs.join(' | '));
  await cx.close();
 }
 await browser.close();
 console.log('\nresizeonce: '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
