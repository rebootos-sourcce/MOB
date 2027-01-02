/* ============================================================
   NO WORK THAT SHOWS NOTHING, REAL CHROMIUM. The performance pass, 26 December.

   Four costs found by profiling, each counted here so none comes back:
   the Avatar's figure layer walked every point of the body and blurred an
   empty canvas each frame with the cloud off; its glow was built once on a
   figure that had no camera yet and then again; the Compass laid its canvas
   out three times to open; and a stylesheet rule that asked :has() about an
   inline style made every style write in the page restyle html and body.
   Needs NODE_PATH at a playwright install and runs from the repo root.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path'), fs=require('fs');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('  FAIL '+m);}};
(async()=>{
 const sheet=['head.html','dark.html'].map(f=>fs.readFileSync(path.resolve('atuned_src/shell',f),'utf8')).join('\n');
 ok(!/:has\([^)]*\[style/.test(sheet.replace(/\/\*[\s\S]*?\*\//g,'')),'no :has() rule asks about an inline style');

 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()}), p=await b.newPage({viewport:{width:1440,height:900}});
 const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(FILE+'?dev=1'); await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok');
 await p.waitForTimeout(1500); await p.evaluate(()=>loadP(8)); await p.waitForTimeout(600);
 const frames=n=>p.evaluate(n=>new Promise(r=>{(function f(){n-->0?requestAnimationFrame(f):r()})()}),n);
 const tab=id=>p.evaluate(id=>setTab(TABDEF.find(d=>d.id===id).k),id);

 /* the four elements the sheet asks about say their display */
 const said=await p.evaluate(async()=>{const el=document.getElementById('rel'), was=el.style.display, out=[];
  el.style.display='flex'; await 0; out.push(el.getAttribute('data-d'));
  el.style.display=was; await 0; out.push(el.getAttribute('data-d')===was); return out;});
 ok(said[0]==='flex'&&said[1]===true,'an inline display is carried as data-d, got '+said);

 /* the Avatar: one build of the glow, on a figure with its camera */
 await p.evaluate(()=>{const o={}; AV_LAYERS.forEach(l=>o[l.k]=l.k==='aura'||l.k==='torus'); avFigSave(o);
  window.__geo=new Set(); /* CHANGED 1 January 2027: the center's own sizing (AVC.size, ui/avcenter.js) is what builds the still ground */
  (function f(){if(AVC.ready)__geo.add(AVC.cover.COV); requestAnimationFrame(f)})();});
 await tab('iq'); await p.waitForTimeout(2500);
 ok((await p.evaluate(()=>__geo.size))===1,'the Avatar builds its glow once on opening, got '+await p.evaluate(()=>__geo.size));
 ok(await p.evaluate(()=>AVC.ready&&AVX.running),'and the glow is running');
 const walk=async()=>{await p.evaluate(()=>{window.__bl=0; const s=AVF.sc; if(!s.__w){s.__w=1; const o=s.bloom; s.bloom=function(){__bl++; return o.apply(this,arguments)};}}); await frames(8); return p.evaluate(()=>__bl);};
 ok((await walk())===0,'with the cloud off the empty figure layer is not blurred');
 await p.evaluate(()=>{const o=Object.assign({},avFigOv()); o.ebody=true; avFigSave(o); avFigScene({r:computeSeen()});});
 await frames(30);
 const lit=await p.evaluate(()=>{const c=AVF.sc.cv, d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let n=0; for(let i=3;i<d.length;i+=4)if(d[i])n++; return n;});
 ok(lit>1000,'and with the cloud on it is drawn, lit pixels '+lit);

 /* the Compass: laid out once to open */
 await p.evaluate(()=>{window.__cl=0; const o=coneLayout; coneLayout=function(){__cl++; return o.apply(this,arguments)};});
 await tab('cone'); await p.waitForTimeout(1500);
 ok((await p.evaluate(()=>__cl))===1,'the Compass lays its canvas out once to open, got '+await p.evaluate(()=>__cl));
 await p.setViewportSize({width:1600,height:1000}); await p.waitForTimeout(1500);
 const size=await p.evaluate(()=>[__cl, CONE.cv.clientWidth>0&&Math.abs(CONE.cv.width/CONE.cv.clientWidth-CONE.cv.height/CONE.cv.clientHeight)<.05]);
 ok(size[0]>1&&size[1],'and again when its box moves, got '+size);
 ok(!errs.length,'no page errors: '+errs.join(' | '));
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);
})();
