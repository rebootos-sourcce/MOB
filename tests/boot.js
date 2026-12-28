/* ============================================================
   THE BOOT GUARD, GATED. node tests/boot.js

   Nothing asserted anything about the guard in atuned_src/shell/guard.html,
   and that is how a false alarm reached the owner for weeks: "This build
   stopped while it was starting up." over an app that had started. It was
   reproduced 27 September with a real browser extension, the thing every
   real machine has and a clean headless browser never does. An extension's
   script threw while the raw file was still being read in chunks, the guard
   held the error, and painted it over a finished start up. Its own text gave
   it away: "stopped after ui/ui.js", the last module, and a filename
   beginning chrome-extension://.

   So this gate loads the build the way his browser does, with an extension
   that throws every 20ms, and asserts both halves of the guard's job:
   quiet when the instrument started, whoever threw; loud, with our own error
   first, when it did not. The known bad cases are made from the built file
   at test time, so they cannot drift from it.

   Checked against a known bad guard first, the standing rule for any tool
   here: on the guard as it was before the fix, the first assertion below
   fails under this extension. A gate that passes the bug is not a gate.

   Content scripts from an unpacked extension do not run on file:// by
   default, so the files are served over a local server, from memory.
   Every browser profile made here is removed on the way out, because the
   shared disk has filled before.

   AND THE SHEET THAT IS UP WHILE THE GUARD WATCHES MUST NOT EAT A PRESS,
   section 4, 23 October, the fourth lesson. The owner: "Find why presses
   right after boot are dropped." The sheet's own CSS clock and the script
   that decided its press disagreed at both ends, so a press made in the
   overture before the main script had arrived reached a frame with nothing
   listening, and a press as the app came into view was eaten as a skip. Every gate here waited the
   boot out before pressing, so none of them could see it. Section 4 presses
   during the boot on purpose, on the page's own clock, including through a
   held arrival that keeps the instrument from starting while the sheet is
   up, and it holds the old ruling beside the fix: a press while the overture
   stands is the skip and does not also press the app.
   ============================================================ */
const fs=require('fs'), path=require('path'), os=require('os'), http=require('http');
const {execFileSync}=require('child_process');
const {chromium}=require('playwright');
const CHROME=process.env.CHROME||require('playwright').chromium.executablePath();
const ROOT=process.cwd();
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');

let pass=0, fail=0;
function ok(c,msg){ if(c){pass++;console.log('  ok   '+msg);} else {fail++;console.log('  FAIL '+msg);} }

const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'atuned-boot-'));
const cleanup=()=>{ try{fs.rmSync(TMP,{recursive:true,force:true});}catch(e){} };

/* the extension: a main world script at document start that throws on a
   timer, which is what wallets, password managers and translators do on a
   page they do not understand */
const EXT=path.join(TMP,'ext');
fs.mkdirSync(EXT);
fs.writeFileSync(path.join(EXT,'manifest.json'),JSON.stringify({manifest_version:3,
 name:'boot gate probe',version:'1',content_scripts:[{matches:['<all_urls>'],js:['inpage.js'],
 run_at:'document_start',world:'MAIN',all_frames:true}]}));
fs.writeFileSync(path.join(EXT,'inpage.js'),
 'var n=0,t=setInterval(function(){ if(++n>150)clearInterval(t); null.probeExtension; },20);');

/* the builds: raw, packed by the real packer, and the known bad cases */
const raw=fs.readFileSync(FILE);
const packOut=path.join(TMP,'packed.html');
execFileSync('node',[path.join(ROOT,'tools','pack.js'),path.relative(ROOT,FILE),path.relative(ROOT,packOut)],
 {cwd:ROOT,stdio:'pipe'});
const packed=fs.readFileSync(packOut);
const src=raw.toString('utf8');
/* The checkpoint is found by shape and not by its exact bytes: the delivery
   build (atuned-slim.html, the file atuned.world serves since 20 December)
   is reprinted by the TypeScript compiler, which spreads this one statement
   over four lines. The same gate runs on both files, so the statement as the
   file carries it is what the known bad cases are cut at. */
const CHECK=(/try\s*\{\s*window\.__at\s*&&\s*window\.__at\('engine\/read\.js'\);?\s*\}\s*catch\s*\(e\)\s*\{\s*\}/.exec(src)||[''])[0];
if(!CHECK){console.log('  FAIL the engine/read.js checkpoint is not in the build, so the known bad case cannot be made');process.exit(1);}
const ownFatal=Buffer.from(src.replace(CHECK,CHECK+'\nnull.probeOwnFatal;'),'utf8');
const ownFatalOut=path.join(TMP,'own-fatal.html');
fs.writeFileSync(ownFatalOut,ownFatal);
execFileSync('node',[path.join(ROOT,'tools','pack.js'),path.relative(ROOT,ownFatalOut),path.relative(ROOT,path.join(TMP,'own-fatal-packed.html'))],
 {cwd:ROOT,stdio:'pipe'});
const PAGES={
 '/raw.html':raw, '/packed.html':packed, '/own-fatal.html':ownFatal,
 '/own-fatal-packed.html':fs.readFileSync(path.join(TMP,'own-fatal-packed.html')),
 '/cut60.html':raw.subarray(0,Math.floor(raw.length*0.6)),
 '/raw-held.html':raw, '/raw-held-long.html':raw};
/* THE HELD ARRIVAL, for section 4. Everything up to the end of the guard's own
   block is sent as usual, so the sheet is painted and the guard is listening,
   and then nothing for HELD_MS, so nothing of the instrument has run: what a
   slow connection does to the live file, made exact rather than lucky. Then
   the rest goes in one write, so the start up follows as soon as it can. Found
   by its own text, never by an offset, and a build without it fails by name.
   The long one is held until the test lets it go, past the sheet's own fade,
   which is the slow phone or the slow connection whose start up outlasts the
   overture; let go by the test, not a timer, so the start up lands as early
   as the measurement allows and well clear of the guard's own watchdog. */
const HELD_MS=1200;
const gEnd=(()=>{const m=/window\.__bootOk\s*=\s*function/.exec(src); if(!m)return -1;
 const i=src.indexOf('</script>',m.index); return i<0?-1:Buffer.byteLength(src.slice(0,i+9),'utf8');})();
if(gEnd<0){console.log('  FAIL the end of the guard\'s block is not in the build, so the held arrival cannot be made');process.exit(1);}
let releaseLong=()=>{};
const HELD={'/raw-held.html':{at:gEnd,go:()=>new Promise(r=>setTimeout(r,HELD_MS))},
 '/raw-held-long.html':{at:gEnd,go:()=>new Promise(r=>{releaseLong=r;})}};

/* SERVED IN CHUNKS, AND THIS IS THE LOAD BEARING LINE OF THE GATE. The first
   cut sent each file in one write and passed the unfixed guard: with the
   whole file in hand the parser runs the guard and the main script with no
   turn of the event loop between them, so no extension error can land in the
   gap. His browser reads a two and a half megabyte file from disk or a
   preview pane in pieces, and the gap is where the false alarm lived. 64KB
   every 10ms makes that gap certain rather than lucky. */
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0], b=PAGES[u];
 if(!b){r.writeHead(404);r.end();return;}
 r.writeHead(200,{'content-type':'text/html; charset=utf-8'});
 let i=0, hold=HELD[u]||null;
 const step=()=>{ if(i>=b.length){r.end();return;}
  if(hold&&i===hold.at){const h=hold; hold=null; h.go().then(()=>{r.write(b.subarray(i)); i=b.length; r.end();}); return;}
  const n=hold&&hold.at>i?Math.min(65536,hold.at-i):65536;
  r.write(b.subarray(i,i+n)); i+=n; setTimeout(step,10); }; step();});

async function withExtension(page,fn){
 const ud=fs.mkdtempSync(path.join(TMP,'ud-'));
 const ctx=await chromium.launchPersistentContext(ud,{headless:false,executablePath:CHROME,
  viewport:{width:1600,height:1000},
  args:['--headless=new','--disable-extensions-except='+EXT,'--load-extension='+EXT]});
 try{ const p=ctx.pages()[0]||await ctx.newPage();
  await p.goto(BASE+page); await p.waitForTimeout(9000); return await fn(p); }
 finally{ await ctx.close(); fs.rmSync(ud,{recursive:true,force:true}); }}
const read=p=>p.evaluate(()=>{const a=document.querySelector('[role=alert]');
 return {alert:!!a,pre:a&&a.querySelector('pre')?a.querySelector('pre').textContent:'',
  tabs:document.querySelectorAll('#tabbar [data-tabk]').length,
  def:typeof TABDEF!=='undefined'?TABDEF.length:-1};});

/* SECTION 4's TOOLS. CHANGED 22 December, owner ruling: intro M. The sheet is
   the intro's (shell/body.html, ui/intro.js): it no longer leaves on a CSS
   clock, so these read its state off window.ATU_INTRO instead of a fade. A
   window listener records each press that gets past the sheet's own trap. */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const RETURNING=()=>{try{localStorage.setItem('source.intro.seen','1');}catch(e){}};
async function pressPage(b,pg,o){o=o||{};
 const ctx=await b.newContext({viewport:{width:o.w||1600,height:o.h||1000},hasTouch:!!o.touch,isMobile:!!o.touch});
 const p=await ctx.newPage();
 if(o.returning)await p.addInitScript(RETURNING);
 await p.goto(BASE+pg,{waitUntil:'commit'});
 return {ctx,p};}
async function waitFor(p,fn,ms,what){
 try{return await p.waitForFunction(fn,null,{timeout:ms,polling:50});}
 catch(e){throw new Error('waiting for '+what+': '+String(e&&e.message||e).split('\n')[0]);}}
const booted=p=>waitFor(p,()=>document.documentElement.getAttribute('data-boot')==='ok',30000,'the start up to say it finished');
async function block(name,fn){try{await fn();}
 catch(e){ok(false,name+': the check itself threw, '+String(e&&e.message||e).split('\n')[0]);}}
/* the sheet on screen, its press trap in place, nothing of the instrument run */
const sheetUp=p=>waitFor(p,()=>!!document.getElementById('intro-skip')&&document.body.offsetWidth>0,30000,'the sheet to be on screen');
async function arm(p,sel){
 return p.evaluate(sel=>{
  window.__press=null; addEventListener('pointerdown',e=>{if(window.__press==null)window.__press=e.timeStamp;},true);
  /* TAB is the navigation a person reaches for: the first tab in the bar
     that is on screen and is not the open one, or, when the open section
     shows only its own tab, the first section door on screen that is not
     pressed, whose press opens what secGo opens. */
  const vis=x=>{const b=x.getBoundingClientRect();return b.width>0&&b.height>0;};
  let t=null,k=null,what=null;
  if(sel==='TAB'){
   t=[...document.querySelectorAll('#tabbar [data-tabk]')].find(x=>+x.getAttribute('data-tabk')!==S.tab&&vis(x))||null;
   if(t){k=+t.getAttribute('data-tabk'); what='the tab for '+k;}
   else{t=[...document.querySelectorAll('#secbar .secb[aria-pressed="false"]')].find(vis)||null;
    if(t){const sec=t.getAttribute('data-sec'), last=typeof SEC_LAST!=='undefined'?SEC_LAST[sec]:undefined;
     const f=TABDEF.filter(T=>T.sec===sec)[0]; k=last!==undefined?last:f?f.k:null;
     what='the section door for '+sec+', which opens '+k;}}}
  else t=sel&&document.querySelector(sel);
  const r=t&&t.getBoundingClientRect();
  return {x:r?r.x+r.width/2:null,y:r?r.y+r.height/2:null,k,what,
   real:(k!=null&&typeof TABREAL==='function')?TABREAL(k):k};},sel);}
const settled=async p=>{await sleep(500);
 return p.evaluate(()=>({press:window.__press,gone:!document.getElementById('boot'),
  door:typeof LOGIN!=='undefined'?LOGIN.open:null,tab:typeof S!=='undefined'&&S?S.tab:null,
  /* THE DOOR THAT READS PRESSED, 4 December. Reflect (17) folds onto Story
     (0), so a press on it that lands leaves S.tab at 0, and a check on S.tab
     read a landed press as eaten. The pressed door is what the person sees
     move, and it is 17 only if the press reached the bar. */
  lit:(function(){var t=document.querySelector('#tabbar .tabtop[aria-pressed="true"]');return t?+t.getAttribute('data-tabk'):null;})(),
  /* THE DOOR'S OWN ERROR LINE, 12 November: a press that reaches Log in with
     the card blank writes the field check's line before any request (ui/auth.js
     authFieldsWhy), so it is proof the press landed. */
  msg:(function(){var m=document.getElementById('loginmsg');return m?m.textContent:'';})()}));};
const intro=p=>p.evaluate(()=>{const I=window.ATU_INTRO||{},e=document.getElementById('boot');
 return {state:I.state,why:I.why,sheet:!!e,op:e?+getComputedStyle(e).opacity:null,
  door:typeof LOGIN!=='undefined'?LOGIN.open:null,
  msg:(function(){var m=document.getElementById('loginmsg');return m?m.textContent:'';})()};});

let BASE='';
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 BASE='http://127.0.0.1:'+server.address().port;
 try{
  console.log('\n=== quiet when the instrument started, whoever threw ===');
  for(const pg of ['/raw.html','/packed.html']){
   const r=await withExtension(pg,read);
   ok(!r.alert,pg+' under a throwing extension: no full screen message'
    +(r.alert?', it said: '+r.pre.split('\n').slice(0,5).join(' | '):''));
   ok(r.def>0&&r.tabs===r.def,pg+' and every tab is there, '+r.tabs+' of '+r.def);}

  console.log('\n=== loud, and our own error first, when it did not ===');
  for(const pg of ['/own-fatal.html','/own-fatal-packed.html']){
   const r=await withExtension(pg,read);
   ok(r.alert,pg+' a module that throws at the top level stops the build, and the guard says so');
   const own=r.pre.indexOf('probeOwnFatal'), ext=r.pre.indexOf('chrome-extension://');
   ok(own>=0&&(ext<0||own<ext),pg+' our error is named before any extension line'
    +' (at '+own+', extension at '+ext+')');
   ok(/stopped after engine\/read\.js/.test(r.pre),pg+' and it names the module it stopped after');}
  {const r=await withExtension('/cut60.html',read);
   ok(r.alert&&/The file is short\. The end of it never arrived\./.test(r.pre),'a file cut to 60 percent says the file is short');}

  console.log('\n=== one press copies the lines ===');
  {const b=await chromium.launch({executablePath:CHROME});
   try{const c=await b.newContext({permissions:['clipboard-read','clipboard-write']});
    const p=await c.newPage(); await p.goto(BASE+'/own-fatal.html'); await p.waitForTimeout(3000);
    const btn=p.locator('[role=alert] button');
    if(!(await btn.count()))throw new Error('there is no copy button on the message');
    const box=await btn.boundingBox();
    ok(!!box&&box.height>=44,'the copy button is there, at the touch floor, '+(box?box.height:0)+'px');
    await btn.click(); await p.waitForTimeout(300);
    const got=await p.evaluate(async()=>({clip:await navigator.clipboard.readText(),
     pre:document.querySelector('[role=alert] pre').textContent}));
    ok(got.clip.length>0&&got.clip===got.pre,'and the clipboard holds exactly the lines shown, '+got.clip.length+' characters');}
   finally{await b.close();}}

  /* ============================================================
     4. A PRESS IS NEVER LOST TO THE BOOT SHEET. 23 October.

     The owner: "Find why presses right after boot are dropped." The lesson
     stands under the intro: the sheet's own script, shell/body.html, owns the
     presses from before it can be painted and holds one made before the
     instrument is there to act on it. A press on the sheet never also presses
     the app under it, and once the app is in view a press lands there.

     CHANGED 22 December, owner ruling: intro M. A first visit's press starts
     the film (it used to skip the overture); a returning visit's press still
     skips; the sheet no longer lifts on a CSS clock, so it cannot lift over an
     empty frame, and its only clock of its own is the 20s one for a page where
     no script of the instrument ever runs.

     CHANGED 28 December, owner ruling: a returning visit has no film to skip
     (tests/introwake.js). Its sheet is the page's own paper, still up until
     the instrument is ready and still holding presses off the frame under it;
     a held press is carried out on the page itself, checked there.
     ============================================================ */
  console.log('\n=== a press is never lost to the boot sheet ===');
  {const b=await chromium.launch({executablePath:CHROME});
   try{
    for(const returning of [false,true]){
     const label='raw, held arrival, '+(returning?'returning':'first visit');
     await block(label,async()=>{const {ctx,p}=await pressPage(b,'/raw-held.html',{returning});
      try{await sheetUp(p);
       const pre=await p.evaluate(()=>({guard:typeof window.__bootOk==='function',started:typeof TABDEF!=='undefined',
         ok:document.documentElement.getAttribute('data-boot'),mode:document.getElementById('boot').getAttribute('data-mode')}));
       ok(pre.guard&&!pre.started&&pre.ok!=='ok'&&pre.mode===(returning?'wake':'film'),
        label+': the sheet is up, the guard is listening, and nothing of the instrument has run: '+JSON.stringify(pre));
       await p.mouse.click(800,500,{delay:60});
       await booted(p);
       await sleep(700);
       const r=await intro(p);
       if(returning)ok(!r.sheet&&r.state==='door',label+': there is nothing left to skip: the sheet is gone and CQ waits behind the card: '+JSON.stringify(r));
       else ok(r.sheet&&r.state==='film',label+': a press made before the start up had run is kept and starts the film, not lost: '+JSON.stringify(r));
       ok(r.door===true&&!r.msg,label+': and that press did not also press the app: the door is standing and the card is blank');}
      finally{await ctx.close();}});}

    await block('raw, long arrival',async()=>{const {ctx,p}=await pressPage(b,'/raw-held-long.html',{returning:true});
     try{await sheetUp(p);
      await p.evaluate(()=>{window.__fell=false;
       /* a press that gets past the trap reached the frame under the sheet */
       document.addEventListener('pointerdown',()=>{window.__fell=true;},true);});
      /* and the page busy, the way a slow phone's parser chews a large piece
         of the file as it arrives */
      await sleep(1500); await p.evaluate(()=>{const s=performance.now();while(performance.now()-s<500){}}); await sleep(1000);
      const mid=await p.evaluate(()=>{const e=document.getElementById('boot');
       return {started:typeof TABDEF!=='undefined',ok:document.documentElement.getAttribute('data-boot'),
        op:e?+getComputedStyle(e).opacity:null};});
      ok(!mid.started&&mid.ok!=='ok','raw, long arrival: three seconds in, nothing of the instrument has run');
      ok(mid.op===1,'and the sheet is still standing, opacity '+mid.op+', not lifted over a frame with nothing in it');
      await p.mouse.click(800,500,{delay:60});
      ok(!(await p.evaluate(()=>window.__fell)),'and a press then is taken by the sheet, not dropped onto the frame under it');
      releaseLong();
      await booted(p);
      try{await p.waitForFunction(()=>!document.getElementById('boot'),null,{timeout:8000});}catch(e){}
      const r=await intro(p);
      ok(!r.sheet&&r.state==='door'&&r.door===true&&!r.msg,'and once the instrument is here the card stands, blank, with nothing over it: '+JSON.stringify(r));}
     finally{releaseLong(); await ctx.close();}});

    await block('raw, long arrival with no press',async()=>{const {ctx,p}=await pressPage(b,'/raw-held-long.html',{returning:true});
     try{await sheetUp(p); await sleep(3000);
      ok(await p.evaluate(()=>!!document.getElementById('boot')),'raw, long arrival with no press: the sheet waits for the instrument');
      releaseLong(); await booted(p);
      try{await p.waitForFunction(()=>!document.getElementById('boot'),null,{timeout:20000});}catch(e){}
      const r=await intro(p);
      ok(!r.sheet&&r.state==='door','and then it goes: '+JSON.stringify(r));}
     finally{releaseLong(); await ctx.close();}});

    await block('raw, no script',async()=>{const ctx=await b.newContext({javaScriptEnabled:false});
     try{const p=await ctx.newPage(); await p.goto(BASE+'/raw.html',{waitUntil:'load'});
      const a=await p.locator('#boot').evaluate(e=>{const c=getComputedStyle(e);return {n:c.animationName,d:parseFloat(c.animationDelay)};});
      ok(a.n==='bootOut'&&a.d>=10,'with no script at all the sheet still carries its own way out, '+JSON.stringify(a));}
     finally{await ctx.close();}});

    /* ONCE THE APP IS IN VIEW a press is the person reaching for what is
       there and must land. */
    const release=(pg,label,sel,o,landed)=>block(label,async()=>{
     const {ctx,p}=await pressPage(b,pg,Object.assign({returning:true},o));
     try{await booted(p);
      await waitFor(p,()=>{const e=document.getElementById('boot');return !e||e.classList.contains('intro-landed');},30000,'the app to be in view');
      const a=await arm(p,sel);
      if(a.x==null){ok(false,label+': there is no '+sel+' on the page to press');return;}
      if(o&&o.touch)await p.touchscreen.tap(a.x,a.y); else await p.mouse.click(a.x,a.y,{delay:60});
      const r=await settled(p);
      ok(r.press!=null&&landed(r,a),label+(a.what?', '+a.what:'')+': a press on the app in view reaches it');}
     finally{await ctx.close();}});
    const msgLanded=r=>!!(r.msg&&r.msg.length);
    await release('/raw.html','raw, the door at 1600, Log in','#loginb-go',null,msgLanded);
    await release('/packed.html','packed, the door at 1600, Log in','#loginb-go',null,msgLanded);
    await release('/raw.html?dev=1','raw, the navigation at 1600','TAB',null,(r,a)=>r.lit===a.k&&r.tab===a.real);
    await release('/raw.html','raw, the door at 390 by touch, Log in','#loginb-go',{w:390,h:844,touch:true},msgLanded);

    /* AND WITH THE PAGE BUSY as the app comes into view: the press waits for
       the page and must still be the app's, never eaten by a sheet that has
       finished. */
    await block('raw, busy page',async()=>{const {ctx,p}=await pressPage(b,'/raw.html',{returning:true});
     try{await booted(p);
      await waitFor(p,()=>{const e=document.getElementById('boot');return !e||e.classList.contains('intro-landed');},30000,'the app to be in view');
      const a=await arm(p,'#loginb-go');
      const busy=p.evaluate(()=>{const s=performance.now();while(performance.now()-s<300){}}).catch(()=>{});
      await sleep(100);
      await p.mouse.click(a.x,a.y,{delay:60}); await busy;
      const r=await settled(p);
      ok(r.press!=null&&r.msg&&r.msg.length,'raw, the door at 1600, Log in, with the page busy: a press on the app in view reaches it');}
     finally{await ctx.close();}});

    /* AND THE RULING STANDS. A press while the sheet is standing is the
       sheet's and only the sheet's: Log in is under this one, so an empty
       #loginmsg is proof the press never reached the card. */
    await block('raw, the overture',async()=>{const {ctx,p}=await pressPage(b,'/raw.html');
     try{await booted(p);
      await waitFor(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait',30000,'the point of light');
      const a=await arm(p,'#loginb-go');
      await p.mouse.click(a.x,a.y,{delay:60});
      await sleep(700);
      const r=await intro(p);
      ok(r.state==='film'&&r.sheet,'raw, the overture: a press on the waiting sheet starts the film');
      ok(r.door===true&&!r.msg,'and it did not also press the app: Log in was under it, the door is still standing and the card is still blank');}
     finally{await ctx.close();}});
   }finally{await b.close();}}
 }catch(e){ fail++; console.log('  FAIL the gate itself threw: '+(e&&e.message)); }
 finally{ server.close(); cleanup(); }
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
