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
const COUNT_RECTS=()=>{
 window.__rects=0;
 const g=Element.prototype.getBoundingClientRect;
 Element.prototype.getBoundingClientRect=function(){
  if(this.id==='unicloud'||this.id==='srcface'||(this.firstChild&&this.firstChild.id==='unicloud'))window.__rects++;
  return g.call(this);};
};
async function open(browser,fake,w,h){
 const cx=await browser.newContext({viewport:{width:w,height:h}});
 if(fake)await cx.addInitScript(FAKE_GPU);
 await cx.addInitScript(COUNT_RECTS);
 const p=await cx.newPage();
 p.errs=[]; p.on('pageerror',e=>p.errs.push(String(e&&e.message||e)));
 await p.goto(FILE,{waitUntil:'load',timeout:90000});
 await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok'||document.body.classList.contains('booted'),null,{timeout:60000}).catch(()=>{});
 await p.waitForTimeout(800);
 await p.evaluate(()=>{ if(typeof obClose==='function'&&typeof OB!=='undefined'&&OB.open)obClose(); setTab(TAB.STORY); render(); }).catch(()=>{});
 await p.waitForTimeout(800);
 return {cx,p};
}
const frames=p=>p.evaluate(()=>window.UniCloud.debug().frames);

(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});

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
   ok(drawn>=10,'frames are being drawn ('+drawn+' in 3 s)');
   ok(reads<=40&&reads*3<drawn+30,'rect reads over 3 s of frames are a handful, not one per frame ('+reads+' reads, '+drawn+' frames)');
   const before=await p.evaluate(()=>window.UniCloud.debug().canvasSize);
   await p.setViewportSize({width:520,height:700}); await p.waitForTimeout(700);
   const after=await p.evaluate(()=>window.UniCloud.debug().canvasSize);
   ok(before&&after&&(before[0]!==after[0]||before[1]!==after[1]),'a resized window resizes the canvas ('+before+' to '+after+')');
   await p.setViewportSize({width:390,height:844}); await p.waitForTimeout(500);
   /* idle against busy, same page, back to back */
   const idle0=await frames(p); await p.waitForTimeout(2000); const idleN=(await frames(p))-idle0;
   await p.evaluate(()=>{SRC_VOICE.pendingAbort={abort(){}};});
   const b0=await frames(p); await p.waitForTimeout(2000); const busyN=(await frames(p))-b0;
   await p.evaluate(()=>{SRC_VOICE.pendingAbort=null;});
   const r0=await frames(p); await p.waitForTimeout(2000); const backN=(await frames(p))-r0;
   ok(busyN<=idleN*0.75,'while a speech request is in flight the cloud draws at about half rate ('+busyN+' frames against '+idleN+' idle)');
   ok(backN>=idleN*0.75,'and returns to full rate when it clears ('+backN+' frames against '+idleN+')');
   await p.evaluate(()=>{SRC_MODEL.pending={};});
   const m0=await frames(p); await p.waitForTimeout(2000); const modelN=(await frames(p))-m0;
   await p.evaluate(()=>{SRC_MODEL.pending=null;});
   ok(modelN<=idleN*0.75,'and while a model reply is pending ('+modelN+' frames against '+idleN+' idle)');
  }
  ok(p.errs.length===0,'no page error: '+p.errs.join(' | '));
  await cx.close();
 }
 await browser.close();
 console.log('\ncloudperf: '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
