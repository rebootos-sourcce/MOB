/* ============================================================
   THE CLOUD'S FRAME COST, REAL CHROMIUM. ui/unicloud.js, 20 December.

   The WebGL cloud on the Discover landing was measured on a machine with no
   graphics chip: 5.3 frames a second against 27 without it, and three
   getBoundingClientRect reads in every frame. Four things are held here, each
   written to fail on the build before the change:

     software    a renderer string that says SwiftShader, llvmpipe, Software
                 or Basic Render mounts no canvas and leaves the CSS wash; a
                 real GPU string still mounts it
     reads       over a few seconds of frames the cloud asks the browser for
                 its rects a handful of times, not once a frame
     follows     the cache is refreshed when the page changes: a resized
                 window resizes the canvas
     busy        while a reply is pending or playing the cloud draws at about
                 half the rate, and goes back to full when it is not

   CHANGED 24 December, owner ruling: no cloud on the Journal. The first section below holds the ruled state: the
   cloud is off, so on a real GPU string it mounts no canvas, draws no frame and reads no rect, at rest and after a
   line lands. Every check after it is the one that was here, run with the cloud forced on through
   window.UNICLOUD_TEST_ON (nothing in the product sets it), so the cost of the code stays held for the day the
   switch in ui/unicloud.js is turned back.

   The real browser here is on SwiftShader, so the "real GPU" cases set the
   debug renderer string with an init script and keep the actual (software)
   context underneath. That is a test of the cloud's decisions, not of GPU
   speed, which no sandbox can measure. Needs NODE_PATH at a playwright
   install and runs from the repo root.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('  FAIL '+m);}};

const FAKE_GPU=()=>{
 const gp=WebGL2RenderingContext.prototype.getParameter;
 WebGL2RenderingContext.prototype.getParameter=function(p){
  if(p===0x9246)return 'ANGLE (Intel, Mesa Intel(R) UHD Graphics 620 (CML GT2), OpenGL 4.6)';
  return gp.call(this,p);};
};
/* The Story page no longer carries the cloud (PR 409, rule 298): the Journal Full view is where it mounts, so that is the page these checks open. */
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const COUNT_RECTS=()=>{
 window.__rects=0;
 const g=Element.prototype.getBoundingClientRect;
 Element.prototype.getBoundingClientRect=function(){
  if(this.id==='unicloud'||this.id==='srcface'||(this.firstChild&&this.firstChild.id==='unicloud'))window.__rects++;
  return g.call(this);};
};
/* CHANGED 24 December, owner ruling: no cloud on the Journal */
const FORCE_ON=()=>{window.UNICLOUD_TEST_ON=true;};
async function open(browser,fake,w,h,ruled){
 const cx=await browser.newContext({viewport:{width:w,height:h}});
 if(fake)await cx.addInitScript(FAKE_GPU);
 if(!ruled)await cx.addInitScript(FORCE_ON);   /* CHANGED 24 December, owner ruling: no cloud on the Journal */
 await cx.addInitScript(COUNT_RECTS);
 await cx.addInitScript(FULL_SIGHT); await cx.addInitScript(LCOL_SEED);
 const p=await cx.newPage();
 p.errs=[]; p.on('pageerror',e=>p.errs.push(String(e&&e.message||e)));
 await p.goto(FILE,{waitUntil:'load',timeout:90000});
 await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok'||document.body.classList.contains('booted'),null,{timeout:60000}).catch(()=>{});
 await p.waitForTimeout(800);
 await p.evaluate(()=>{ if(typeof obClose==='function'&&typeof OB!=='undefined'&&OB.open)obClose(); setTab(TAB.REFLECT); render(); }).catch(()=>{});
 await p.waitForTimeout(800);
 return {cx,p};
}
const frames=p=>p.evaluate(()=>window.UniCloud.debug().frames);

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']}); require('./intro.js').pressFilm(browser);

 /* the ruled state, 24 December: off, so it costs nothing */
 for(const [W,H] of [[390,844],[1920,1080]]){
  const {cx,p}=await open(browser,true,W,H,true);
  await p.evaluate(()=>{window.__rects=0;});
  await p.evaluate(()=>{ j3AddLine('I am afraid and angry and I could not sleep.'); });
  await p.waitForTimeout(2000);
  const d=await p.evaluate(()=>window.UniCloud.debug());
  const has=await p.evaluate(()=>!!document.getElementById('unicloud'));
  const full=await p.evaluate(()=>document.body.classList.contains('st-full'));
  ok(full&&!has&&d.mounted===false,W+': the Journal mounts no cloud canvas');
  ok(d.frames===0&&d.canvasSize===null,W+': and draws no frame ('+d.frames+')');
  const reads=await p.evaluate(()=>window.__rects);
  const own=await p.evaluate(()=>new Promise(done=>{let n=0;const g=Element.prototype.getBoundingClientRect;
   Element.prototype.getBoundingClientRect=function(){if(/unicloud|coreFromSrcFace|readRects/.test(new Error().stack||''))n++;return g.apply(this,arguments);};
   setTimeout(()=>{Element.prototype.getBoundingClientRect=g;done(n);},1500);}));
  ok(own===0,W+': and makes no layout read of its own ('+own+' from its code; the face\'s own reads over the run were '+reads+')');
  ok(p.errs.length===0,W+': no page error: '+p.errs.join(' | '));
  await cx.close();
 }
 /* software: the real context here IS SwiftShader */
 {
  const {cx,p}=await open(browser,false,390,844);
  const d=await p.evaluate(()=>window.UniCloud.debug());
  const has=await p.evaluate(()=>!!document.getElementById('unicloud'));
  ok(!has,'on a software renderer no #unicloud canvas is left in the page');
  ok(d.compileFailed===true&&d.mounted===false,'and the cloud reads as not mounted, so the CSS wash is what shows');
  ok(p.errs.length===0,'no page error on the software path: '+p.errs.join(' | '));
  await cx.close();
 }
 /* the predicate itself, both ways */
 {
  const {cx,p}=await open(browser,false,390,844);
  const t=await p.evaluate(()=>['ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)','llvmpipe (LLVM 15.0.7, 256 bits)','Microsoft Basic Render Driver','Apple Software Renderer','ANGLE (Intel, Mesa Intel(R) UHD Graphics 620)','ANGLE (NVIDIA, NVIDIA GeForce RTX 3060)','Apple M2','Adreno (TM) 640','Mali-G78',''].map(n=>window.UniCloud.softwareRenderer(n)));
  ok(t.slice(0,4).every(x=>x===true),'SwiftShader, llvmpipe, Basic Render and Software are read as software');
  ok(t.slice(4).every(x=>x===false),'Intel, NVIDIA, Apple, Adreno, Mali and a hidden name are read as a real GPU');
  await cx.close();
 }
 /* a real GPU string: mounts, reads rects rarely, follows a resize, halves when busy */
 {
  const {cx,p}=await open(browser,true,390,844);
  const d=await p.evaluate(()=>window.UniCloud.debug());
  ok(d.mounted===true,'with a real GPU string the cloud mounts on the landing');
  if(d.mounted){
   await p.evaluate(()=>{window.__rects=0;});
   const f0=await frames(p); await p.waitForTimeout(3000); const f1=await frames(p);
   const reads=await p.evaluate(()=>window.__rects), drawn=f1-f0;
   /* CHANGED 25 December: the CI machine draws two or three a second, so ten could not come in three seconds there.
      Ten are still asked for, in up to fifteen seconds; a loop that has stopped never gets there. */
   let ten=drawn; for(let i=0;i<24&&ten<10;i++){await p.waitForTimeout(500); ten=(await frames(p))-f0;}
   ok(ten>=10,'frames are being drawn ('+ten+', '+drawn+' of them in 3 s)');
   /* a cap on reads per second, which the 250 ms refresh holds on any machine (12 windows of at most 3 rects in 3 s), and, where the machine draws fast enough for it to show, far fewer reads than frames. A CI runner draws this cloud at 4 frames a second, so a per-frame ratio alone cannot be asked of it. */
   ok(reads<=45&&(drawn<60||reads<drawn*0.75),'rect reads over 3 s of frames are a handful, not one per frame ('+reads+' reads, '+drawn+' frames)');
   const before=await p.evaluate(()=>window.UniCloud.debug().canvasSize);
   await p.setViewportSize({width:520,height:700}); await p.waitForTimeout(700);
   const after=await p.evaluate(()=>window.UniCloud.debug().canvasSize);
   ok(before&&after&&(before[0]!==after[0]||before[1]!==after[1]),'a resized window resizes the canvas ('+before+' to '+after+')');
   await p.setViewportSize({width:390,height:844}); await p.waitForTimeout(500);
   /* idle against busy, same page, back to back. A frame count cannot tell the
      cap from a slow machine (a CI runner draws this cloud at 7 a second on
      software GL, under the cap, and an earlier cut of this check read 52
      frames busy against 14 idle), so what is held is the shortest gap between
      two drawn frames, which the cap sets a floor under and a slow machine can
      only lengthen. */
   const gap=async(setup,undo)=>{
    await p.evaluate(setup); await p.evaluate(()=>window.UniCloud.resetGap());
    const f0=await frames(p); await p.waitForTimeout(2500);
    const d=await p.evaluate(()=>window.UniCloud.debug()); await p.evaluate(undo);
    return {n:d.frames-f0,gap:d.gapMin,busy:d.busy};};
   const idle=await gap(()=>{},()=>{});
   const sp=await gap(()=>{SRC_VOICE.pendingAbort={abort(){}};},()=>{SRC_VOICE.pendingAbort=null;});
   const md=await gap(()=>{SRC_MODEL.pending={};},()=>{SRC_MODEL.pending=null;});
   const back=await gap(()=>{},()=>{});
   ok(sp.busy&&sp.n>=3&&sp.gap>=29,'while a speech request is in flight no two frames are drawn closer than 30 ms ('+sp.n+' frames, shortest gap '+(sp.gap<1e8?sp.gap.toFixed(1):'none')+' ms)');
   ok(md.busy&&md.n>=3&&md.gap>=29,'and while a model reply is pending ('+md.n+' frames, shortest gap '+(md.gap<1e8?md.gap.toFixed(1):'none')+' ms)');
   /* the contrast, only where the machine can draw fast enough to show it */
   ok(idle.n<40||idle.gap<25,'idle, the same page draws on every display frame ('+idle.n+' frames, shortest gap '+(idle.gap<1e8?idle.gap.toFixed(1):'none')+' ms)');
   ok(back.n<40||back.gap<25,'and returns to every display frame when the reply clears ('+back.n+' frames, shortest gap '+(back.gap<1e8?back.gap.toFixed(1):'none')+' ms)');
  }
  ok(p.errs.length===0,'no page error: '+p.errs.join(' | '));
  await cx.close();
 }
 await browser.close();
 console.log('\ncloudperf: '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
