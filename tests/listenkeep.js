#!/usr/bin/env node
/* ============================================================
   LISTEN KEEPS SOUNDING WITH THE SCREEN OFF, in a real browser, 22 December.
   The owner's ask: "If someone has the Listen button on, but their phone
   screen goes off, there is an interrupt. It either kills the music
   sometimes or interrupts it. I would like it to keep going because I am
   about to meditate." The cause: Listen is Web Audio only (ui/insharm.js,
   ui/avharm.js, the release bed), and a phone suspends a Web Audio context
   when the screen locks unless an audible media element is playing and the
   page has told the system it is media. ui/keepalive.js adds both, and wakes
   a context the system suspended.

   THIS GATE CANNOT LOCK A PHONE. It stubs what a lock does to a page
   (visibilityState hidden, pagehide, a context put to sleep, a media pause)
   and asserts the page keeps its sound and gets it back. A real iPhone and a
   real Android phone are still the only proof, and the report says so.

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/listenkeep.js
   ATUNED_FILE=file     runs against another build

   HOLDS, each a named check:
     KA  a keepalive exists, is not running before Listen, and starts with it
     HD  hidden, pagehide and visibilitychange stop nothing while Listen plays
     WK  a context the system suspended is woken on visible
     MS  mediaSession carries a title and play, pause and stop handlers, and
         they act: pause holds the sound, play brings it back
     NW  no wake lock is ever requested
     IN  a media pause the system made is retried and the sound comes back
     OF  Listen off: the element, the title and the idle cost all go away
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
 const ctx=await browser.newContext({viewport:{width:390,height:844}});
 const pg=await ctx.newPage();
 const err=[]; pg.on('pageerror',e=>err.push(e.message));
 await pg.addInitScript(()=>{
  window.__ms={handlers:{}}; window.__wl=0;
  try{ const ms=navigator.mediaSession;
   const set=ms.setActionHandler.bind(ms);
   ms.setActionHandler=function(a,f){ window.__ms.handlers[a]=f; try{return set(a,f);}catch(e){} }; }catch(e){}
  try{ if(navigator.wakeLock){ const r=navigator.wakeLock.request.bind(navigator.wakeLock);
   navigator.wakeLock.request=function(){ window.__wl++; return r.apply(this,arguments); }; } }catch(e){}
 });
 await pg.goto(FILE,{waitUntil:'load'});
 try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 await pg.waitForTimeout(600);
 await pg.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
 /* the roster by name, never by position: Listen plays a reading, and a blank profile has none */
 await pg.evaluate(()=>{const ix=PEOPLE.findIndex(p=>p.nm==='James'); if(ix<0)throw new Error('James is not in the roster any more');
  loadP(ix);rdClose();setTab(TAB.FIELD);render();});
 await pg.waitForTimeout(700);
 const st=()=>pg.evaluate(()=>({
  live:typeof insHarmLive==='function'&&insHarmLive(),
  ac:BED_AC?BED_AC.state:'none',
  el:typeof KA!=='undefined'&&KA.el?{paused:KA.el.paused,hasStream:!!KA.el.srcObject}:null,
  title:(navigator.mediaSession&&navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title)||'',
  handlers:Object.keys(window.__ms.handlers).filter(k=>window.__ms.handlers[k]).sort()}));
 const hide=v=>pg.evaluate(v=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>v});
  Object.defineProperty(document,'hidden',{configurable:true,get:()=>v==='hidden'});
  if(v==='hidden')window.dispatchEvent(new Event('pagehide'));
  document.dispatchEvent(new Event('visibilitychange'));},v);

 g('KA  a keepalive exists, quiet before Listen, running with it');
 const before=await st();
 ok(await pg.evaluate(()=>typeof KA==='object'&&typeof kaLive==='function'),'ui/keepalive.js is loaded: KA and kaLive exist');
 ok(before.el===null&&before.title==='','nothing is held before Listen: '+JSON.stringify(before));
 await pg.mouse.click(5,5);
 await pg.evaluate(()=>{ insHarmTurn(true); });
 await pg.waitForTimeout(1500);
 let s=await st();
 ok(s.live&&s.ac==='running','Listen is sounding on a running context: '+JSON.stringify(s));
 ok(s.el&&!s.el.paused&&s.el.hasStream,'a media element carries a stream and is playing, which is what keeps the phone audio session: '+JSON.stringify(s.el));

 g('MS  the system is told it is media');
 ok(s.title.length>0,'mediaSession has a title: "'+s.title+'"');
 ok(['pause','play','stop'].every(k=>s.handlers.indexOf(k)>=0),'play, pause and stop handlers are set: '+s.handlers);

 g('HD  the screen goes off');
 await hide('hidden'); await pg.waitForTimeout(1200);
 s=await st();
 ok(s.live&&s.ac==='running'&&s.el&&!s.el.paused,'hidden and pagehide stop nothing: '+JSON.stringify(s));

 g('WK  the system suspends the context behind the lock');
 await pg.evaluate(()=>BED_AC.suspend()); await pg.waitForTimeout(300);
 await hide('visible'); await pg.waitForTimeout(800);
 s=await st();
 ok(s.ac==='running'&&s.live,'a suspended context is woken when the page is visible again: '+JSON.stringify(s));
 await pg.evaluate(()=>BED_AC.suspend()); await pg.waitForTimeout(2200);
 s=await st();
 ok(s.ac==='running','and a context suspended while hidden is woken on the keepalive tick: '+JSON.stringify(s));

 g('IN  a pause the system made is retried');
 await pg.evaluate(()=>KA.el.pause()); await pg.waitForTimeout(2200);
 s=await st();
 ok(s.el&&!s.el.paused&&s.ac==='running','the element is played again after an outside pause: '+JSON.stringify(s));

 g('MS  lock screen controls act');
 await pg.evaluate(()=>window.__ms.handlers.pause()); await pg.waitForTimeout(600);
 s=await st();
 ok(s.ac==='suspended'&&s.el&&s.el.paused,'pause holds the sound and the element: '+JSON.stringify(s));
 await pg.waitForTimeout(2200); s=await st();
 ok(s.ac==='suspended','a person\'s pause is not undone by the retry: '+JSON.stringify(s));
 await pg.evaluate(()=>window.__ms.handlers.play()); await pg.waitForTimeout(800);
 s=await st();
 ok(s.ac==='running'&&s.el&&!s.el.paused,'play brings it back: '+JSON.stringify(s));

 g('NW  no wake lock');
 ok(await pg.evaluate(()=>window.__wl)===0,'the page never asked for a screen wake lock');

 g('OF  Listen off');
 await pg.evaluate(()=>{ insHarmTurn(false); });
 await pg.waitForTimeout(6500);
 s=await st();
 ok(!s.live&&s.el===null&&s.title==='','the element, the stream and the title are released once nothing sounds: '+JSON.stringify(s));
 /* the page puts its own idle audio to sleep, and nothing here may undo it */
 await pg.evaluate(()=>BED_AC.suspend()); await pg.waitForTimeout(700);
 await hide('visible'); await pg.waitForTimeout(700);
 s=await st();
 ok(s.ac==='suspended','with Listen off, audio put to sleep stays asleep, so the device is not held awake: '+JSON.stringify(s));
 ok(err.length===0,'no page errors: '+err.slice(0,3).join(' | '));

 await browser.close();
 console.log('\nlistenkeep: '+P+' passed, '+F+' failed');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(2);});
