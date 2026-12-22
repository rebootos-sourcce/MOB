/* ============================================================
   THE INTRO, GATED. node tests/intro.js

   The owner, 22 December: "Build intro M." This holds what he was told and
   accepted: a first visit waits on one point of light; a press plays the film
   with sound; untouched, it plays silently; after that the short version;
   anyone can skip and is in the app inside 200ms; the last frame is the live
   page, landed on the real dial; no WebGL, no storage or reduced motion never
   traps anyone; the two struck lines are gone.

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
  window.__starts=0; window.__appPress=0;
  const s=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...a){ if(this.buffer&&this.buffer.duration>10)window.__starts++; return s.apply(this,a); };
  document.addEventListener('pointerdown',()=>{window.__appPress++;},true);
 });
 await p.goto(o.url||DEV,{waitUntil:'load',timeout:90000});
 await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000});
 return {cx,p,errs};
}
const st=p=>p.evaluate(()=>{const I=window.ATU_INTRO||{};return{state:I.state,why:I.why,sound:I.sound,t:I.t,frames:I.frames,error:I.error,
 starts:window.__starts,sheet:!!document.getElementById('boot'),booted:document.body.classList.contains('booted'),press:window.__appPress};});
const until=(p,fn,ms)=>p.waitForFunction(fn,null,{timeout:ms||20000,polling:50}).then(()=>true,()=>false);
async function block(name,fn){ console.log('\n=== '+name+' ==='); try{await fn();}
 catch(e){ok(false,name+': the check threw, '+String(e&&e.message||e).split('\n')[0]);} }

(async()=>{
 const browser=guardBrowser(await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}));
 try{
  await block('a first visit waits for a press, and the press starts film and sound',async()=>{
   const {cx,p,errs}=await open(browser);
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait'),'the point of light is waiting');
   await sleep(2000);
   const a=await st(p);
   ok(a.state==='wait'&&a.starts===0&&a.sheet&&!a.booted,'two seconds on it still waits, silent: '+JSON.stringify(a));
   const seed=await p.evaluate(()=>{const b=document.querySelector('.intro-seed');return b&&{name:b.getAttribute('aria-label'),text:b.textContent.trim(),
     shown:getComputedStyle(b).display!=='none',words:document.getElementById('boot').innerText.trim()};});
   ok(seed&&seed.shown&&seed.name&&!seed.text&&!seed.words,'one point, an accessible name and no words on the field: '+JSON.stringify(seed));
   await p.mouse.click(400,300);
   ok(await until(p,()=>ATU_INTRO.state==='film'&&ATU_INTRO.sound===true&&window.__starts===1,8000),'the press starts the film with its sound');
   const b=await st(p);
   ok(b.press===0,'and that press never reached the app');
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

  await block('untouched, it plays silently after about six seconds',async()=>{
   const {cx,p}=await open(browser);
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   const t0=Date.now();
   ok(await until(p,()=>ATU_INTRO.state==='film',12000),'the film starts by itself');
   const w=Date.now()-t0;
   await sleep(800);
   const a=await st(p);
   ok(w>4000&&w<10000&&a.starts===0&&!a.sound,'after '+w+'ms, with no sound');
   await cx.close();});

  for(const how of ['Skip','Escape']){
   await block(how+' reaches the app under 200ms and leaves nothing behind',async()=>{
    const {cx,p}=await open(browser,{vp:{width:390,height:844}});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
    await p.mouse.click(195,400);
    ok(await until(p,()=>ATU_INTRO.sound===true&&ATU_INTRO.t>1.5,15000),'the film is running with sound');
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

  await block('the second visit takes the short path',async()=>{
   const {cx,p}=await open(browser);
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   await p.mouse.click(400,300); await until(p,()=>ATU_INTRO.state==='film');
   await p.keyboard.press('Escape'); await until(p,()=>ATU_INTRO.gone!==null,5000);
   const t0=Date.now();
   await p.reload({waitUntil:'load'});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state!=='loading',60000);
   const a=await st(p);
   ok(a.state==='tune'||a.state==='done','the short tune in, not the film: '+a.state);
   ok(await until(p,()=>ATU_INTRO.gone!==null,15000),'and it ends by itself');
   const b=await p.evaluate(()=>({why:ATU_INTRO.why,mode:ATU_INTRO.mode,ran:(ATU_INTRO.gone-ATU_INTRO.started)/1000,starts:window.__starts}));
   ok(b.mode==='tune'&&b.why==='end'&&b.ran>2&&b.ran<4.5&&b.starts===0,'2.4 seconds of film, silent: '+JSON.stringify(b));
   await cx.close();});

  await block('a browser that cannot remember gets the short path, never the wait',async()=>{
   const {cx,p}=await open(browser,{init:()=>{const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(String(k).indexOf('source.intro')===0)throw new Error('full');return s.call(this,k,v);};}});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state!=='loading');
   const a=await st(p);
   ok(a.state==='tune'||(a.state==='done'&&a.why==='end'),'storage that throws is treated as returning: '+JSON.stringify(a));
   ok(await until(p,()=>ATU_INTRO.gone!==null,15000),'and the app is reached');
   await cx.close();});

  await block('no WebGL never traps anyone',async()=>{
   const {cx,p,errs}=await open(browser,{init:()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return this.id==='intro-gl'?null:g.call(this,k,...a);};}});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,5000),'the sheet leaves at once');
   const a=await st(p);
   ok(a.why==='error'&&!a.sheet&&a.booted,'into the app: '+JSON.stringify(a));
   ok(errs.length===0,'with no uncaught error');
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
