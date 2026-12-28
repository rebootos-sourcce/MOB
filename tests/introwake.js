/* ============================================================
   CQ WAKES ON THE LIVE PAGE, GATED. node tests/introwake.js

   The owner, 28 December, on the three second film a returning visit used to
   get: "not working well with the way the site is designed... it needs to
   happen inside of CQ's design, almost like you just landed on the page and
   CQ's waking up." This holds what he approved: no dark sheet; asleep is the
   first thing seen and the face is never seen awake first; each ring rests on
   its own chime; no press is ever eaten; reduced motion is simply lit; the
   white page does not change outside the printed scale but for the icons; the
   score only on a note, at .18, and it gives way. The first visit's film is
   tests/introfilm.js.

   Software rendering here: nothing below is a speed claim. A moment that has
   to be exact is pinned by handing the face a stopped clock.
   ============================================================ */
const fs=require('fs'), path=require('path'), http=require('http');
const {chromium}=require('playwright');
const {guardBrowser}=require('./net.js');
const FILE=path.resolve(process.env.ATUNED_FILE||'source.html');
const Q='?dev=1&intro=1', DEV='file://'+FILE+Q;
const EXE={executablePath:process.env.CHROME||require('playwright').chromium.executablePath()};
const HOUR=3600e3;

let pass=0, fail=0;
const ok=(c,m)=>{ if(c){pass++;console.log('  ok   '+m);} else {fail++;console.log('  FAIL '+m);} };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const until=(p,fn,ms)=>p.waitForFunction(fn,null,{timeout:ms||20000,polling:30}).then(()=>true,()=>false);
async function block(name,fn){ console.log('\n=== '+name+' ==='); try{await fn();}
 catch(e){ok(false,name+': the check threw, '+String(e&&e.message||e).split('\n')[0]);} }
/* seen, ago ms since the last visit; undefined is the old mark, '1' */
const seen=ago=>`try{ if(!localStorage.getItem('test.set')){ localStorage.setItem('test.set','1'); localStorage.setItem('source.intro.seen',${ago===undefined?"'1'":`JSON.stringify({t:Date.now()-${ago}})`}); } }catch(e){}`;
async function open(browser,o){
 o=o||{};
 const cx=await browser.newContext({viewport:o.vp||{width:800,height:640},reducedMotion:o.reduced?'reduce':'no-preference'});
 const p=await cx.newPage(), errs=[];
 p.on('pageerror',e=>errs.push(String(e.message||e)));
 await p.addInitScript(()=>{
  window.__starts=[]; window.__tones=[]; window.__press=0;
  const s=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(w,off){ if(this.buffer&&this.buffer.duration>10){ window.__score=this;
    window.__starts.push({off:off||0,wait:Math.max(0,(w||0)-this.context.currentTime),t:window.WAKE&&WAKE.t}); } return s.apply(this,arguments); };
  window.__wires=new Map(); const cn=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(to){ window.__wires.set(this,to); return cn.apply(this,arguments); };
  document.addEventListener('pointerdown',()=>{window.__press++;},false);
  /* what CQ was, every frame from the first: how open the light was, and the sheet */
  window.__log=[]; const f=()=>{ if(window.SrcFace&&document.getElementById('boot')===null&&window.ATU_INTRO){ const s=SrcFace.state(); window.__log.push(s.wake?+s.wake.r.toFixed(3):-1); } requestAnimationFrame(f); }; requestAnimationFrame(f);
 });
 /* a browser that refuses sound before a press. The launch flag alone does not
    hold: every evaluate from here counts as a gesture to the page */
 if(!o.loud)await p.addInitScript(()=>{ const A=window.AudioContext, re=A.prototype.resume; let pressed=false;
  ['mousedown','pointerup','keydown'].forEach(t=>addEventListener(t,e=>{ if(e.isTrusted)pressed=true; },true));
  A.prototype.resume=function(){ return pressed?re.call(this):new Promise(()=>{}); };
  window.AudioContext=class extends A{ constructor(...a){ super(...a); if(!pressed)this.suspend(); } }; });
 if(o.init!==null)await p.addInitScript(o.init||seen(o.ago));
 if(o.more)await p.addInitScript(o.more);
 await p.goto(o.url||DEV,{waitUntil:o.wait||'load',timeout:90000});
 if(!o.wait)await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000});
 return {cx,p,errs}; }
const px=(p,shot,fn,arg)=>p.evaluate(async({s,fn,arg})=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();
  const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);
  return (new Function('d','w','h','arg','return ('+fn+')(d,w,h,arg)'))(g.getImageData(0,0,c.width,c.height).data,c.width,c.height,arg);},{s:shot.toString('base64'),fn:String(fn),arg});
/* the face's stopped clock */
const pin=(p,t,o)=>p.evaluate(([t,o])=>{ window.__at=t; SrcFace.intro(()=>window.__at,o||{kind:'full'}); },[t,o]);

(async()=>{
 const browser=guardBrowser(await chromium.launch({args:['--autoplay-policy=document-user-activation-required'],executablePath:EXE.executablePath}));
 const loud=guardBrowser(await chromium.launch({args:['--autoplay-policy=no-user-gesture-required'],executablePath:EXE.executablePath}));
 /* a file that arrives slowly: the page's own start, a wait, then the rest */
 const src=fs.readFileSync(FILE), cut=src.indexOf('<canvas id="bgaura"');
 const srv=http.createServer((q,r)=>{ if(q.url.split('?')[0]!=='/')return r.writeHead(404).end();
  r.writeHead(200,{'content-type':'text/html; charset=utf-8'}); r.write(src.subarray(0,cut)); setTimeout(()=>r.end(src.subarray(cut)),2500); });
 await new Promise(r=>srv.listen(0,'127.0.0.1',r)); const SLOW='http://127.0.0.1:'+srv.address().port+'/'+Q;
 try{
  for(const vp of [{width:1920,height:1080},{width:390,height:844}]){ const at=' at '+vp.width;
   await block('no dark sheet, and asleep is the first thing seen'+at,async()=>{
    const {cx,p,errs}=await open(browser,{vp,url:SLOW,wait:'commit'});
    ok(cut>0&&await until(p,()=>{const b=document.getElementById('boot');return !!b&&b.getBoundingClientRect().width>0;},8000),'the first of the file is here and the rest is not');
    await sleep(400);
    const early=await p.screenshot(), was=await p.evaluate(()=>({boot:document.documentElement.getAttribute('data-boot'),mode:document.getElementById('boot').getAttribute('data-mode'),skip:getComputedStyle(document.getElementById('intro-skip')).display}));
    /* every frame the screen shows from here to well past the wake */
    const cdp=await cx.newCDPSession(p), shots=[];
    cdp.on('Page.screencastFrame',f=>{shots.push(f.data);cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{});});
    await cdp.send('Page.startScreencast',{format:'png',everyNthFrame:1});
    ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done',40000),'CQ wakes and it ends');
    await sleep(500); await cdp.send('Page.stopScreencast');
    const d=await p.evaluate(()=>{const c=document.getElementById('srcface').getBoundingClientRect();return {x:c.x+c.width/2,y:c.y+c.height/2,r:SrcFace.rim().rf};});
    ok(was.boot!=='ok'&&was.mode==='wake'&&was.skip==='none','while it loads it is the wake and there is no Skip: '+JSON.stringify(was));
    const look=(D,w,h,d)=>{ const L=(x,y)=>{const i=(Math.round(y)*w+Math.round(x))*4;return Math.min(D[i],D[i+1],D[i+2]);};
      let lit=0,n=0; for(let a=0;a<360;a+=3)for(let k=.3;k<.78;k+=.01){const i=(Math.round(d.y+Math.sin(a/57.3)*d.r*k)*w+Math.round(d.x+Math.cos(a/57.3)*d.r*k))*4;lit+=Math.max(D[i],D[i+1],D[i+2]);n++;}
      return {page:Math.min(L(d.x-d.r*1.12,d.y-d.r*.62),L(d.x+d.r*.95,d.y+d.r*.95),L(2,h-3),L(w-3,h/2)),
       edge:[L(d.x-d.r+3,d.y),L(d.x+d.r-3,d.y),L(d.x,d.y+d.r-3)],lit:lit/n}; };
    const E=await px(p,early,look,d);
    ok(E.page>235&&E.edge.every(v=>v<60),'white, with the dial already standing where it will stand: '+JSON.stringify(E));
    const S=[]; for(const s of shots)S.push(await px(p,Buffer.from(s,'base64'),look,d));
    const dark=S.filter(x=>x.page<235).length, top=Math.max(...S.map(x=>x.lit)), first=S.findIndex(x=>x.lit>E.lit+(top-E.lit)*.3);
    ok(shots.length>8&&dark===0,'no frame is dark where the page is white: '+dark+' of '+shots.length);
    ok(first>0&&S.slice(0,first).every(x=>x.lit<E.lit+(top-E.lit)*.3)&&E.lit<top*.6,'dim, then it opens: '+S.map(x=>x.lit.toFixed(0)).join(' '));
    /* the live face, from the first frame without the sheet: asleep, then opening, then itself */
    const log=await p.evaluate(()=>window.__log), a=log.findIndex(r=>r>0), z=log.indexOf(-1);
    ok(log[0]===0&&a>0&&log.slice(0,a).every(r=>r===0)&&z>a&&log.slice(z).every(r=>r===-1),'the live face is asleep on its first frame, never awake before it, and stays awake after: '+a+' asleep, '+(z-a)+' opening');
    /* a store asked for in the document's first instant can be lost in silence, tests/seed.js */
    const S0=src.toString('utf8'), ask=S0.indexOf('localStorage'), body=S0.search(/<body[\s>]/);
    ok(body>0&&ask>body,'nothing asks for the store ahead of the body');
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();});

   await block('each ring wakes in turn and rests on its own chime'+at,async()=>{
    const {cx,p,errs}=await open(browser,{vp,more:'window.__introHeld={key:"Escape"};'});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done'); await sleep(400);
    const read=async t=>{ await pin(p,t); await sleep(30); return p.evaluate(()=>SrcFace.state().wake); };
    const dim=await read(0.2), n1=await read(1.05), n2=await read(1.41), n3=await read(1.78);
    const at_=(w,want)=>w.rings.every((v,i)=>want[i]?v>.98:v<.26);
    ok(at_(dim,[0,0,0,0,0,0,0])&&dim.flower<.01,'asleep: every ring at a quarter, the flower folded');
    ok(at_(n1,[1,1,1,1,0,0,0])&&n1.flower>.95&&Math.abs(n1.r-.47)<.01,'note 1: Root to Heart, the flower open, light at '+n1.r.toFixed(2));
    ok(at_(n2,[1,1,1,1,1,1,1])&&Math.abs(n2.r-.83)<.01,'note 2: Throat, Brow and Crown, light at '+n2.r.toFixed(2));
    ok(n3.r>=1,'note 3: light at the rim');
    /* the score's chimes: the film's own seven rests, 14.95 and .09 apart (tests/introfilm.js), from 12.06 */
    let off=[]; for(let i=0;i<7;i++){ const c=14.95-12.06+.09*i, b=await read(c-.012), a=await read(c+.09); off.push([b.bright[i],a.bright[i],i<6?a.bright[i+1]:1]); }
    ok(off.every(x=>x[0]===1&&x[1]<.95),'each holds bright to its chime and then goes, Root first: '+off.map(x=>x[1].toFixed(2)).join(' '));
    const left=[]; for(const t of [3.9,4.6,5.2]){ await pin(p,t,{kind:'full',left:3}); await sleep(30); left.push((await p.evaluate(()=>{const w=SrcFace.state().wake;return w?w.bright:[0,0,0,0,0,0,0];}))); }
    ok(left[0][3]>.5&&left[1][3]>.95&&left[2][3]<.05&&left.every(b=>b.every((v,i)=>i===3||v<.05)),'the seat they left off on is lit alone, then eases: '+left.map(b=>b[3].toFixed(2)).join(' '));
    const sh=[]; for(const t of [1.75,1.85,2.0]){ await pin(p,t,{kind:'short'}); await sleep(30); sh.push(await p.evaluate(()=>SrcFace.state().wake.r)); }
    ok(sh[0]===0&&sh[2]>=1,'away a few hours: one opening straight to the rim');
    await p.evaluate(()=>SrcFace.intro(null)); await sleep(80);
    ok(await p.evaluate(()=>SrcFace.state().wake===null&&SrcFace.state().hi<.05),'and nothing of it is left on the face, and no lock');
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();});

   await block('the white page is the same with the wake on and off, bar the icons'+at,async()=>{
    const {cx,p,errs}=await open(browser,{vp,more:'window.__introHeld={key:"Escape"};'});
    await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done'); await sleep(1500);
    const mask=await p.evaluate(()=>{const c=document.getElementById('srcface').getBoundingClientRect(),r=SrcFace.rim();
      return {x:c.x+c.width/2,y:c.y+c.height/2,r:r.on?r.r2+1.5:Math.min(r.w,r.h)/2+1.5,icons:[...document.querySelectorAll('#strtalk,#stkey,#sthello,.st-qrl-btn')].map(b=>{const v=b.querySelector('svg').getBoundingClientRect();return [v.x-5,v.y-5,v.right+5,v.bottom+5];})};});
    /* with no printed scale the dial's own place on the page ends at its canvas; the landing's swell stays in it */
    const off=(await p.screenshot()).toString('base64');
    const D=(d,w,h,a)=>{let n=0,at=null;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i]===a.o[i]&&d[i+1]===a.o[i+1]&&d[i+2]===a.o[i+2])continue;
      if(Math.hypot(x-a.m.x,y-a.m.y)<=a.m.r)a.in++;else if(!a.m.icons.some(b=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3])){n++;at=at||[x,y];}}return {out:n,at,in:a.in};};
    const diff=async on=>p.evaluate(async({A,B,m,D})=>{const rd=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);return [g.getImageData(0,0,c.width,c.height).data,c.width,c.height];};
      const a=await rd(A),b=await rd(B);return (new Function('d','w','h','a','return ('+D+')(d,w,h,a)'))(b[0],b[1],b[2],{o:a[0],m,in:0});},{A:off,B:on.toString('base64'),m:mask,D:String(D)});
    for(const [t,what] of [[-1,'asleep'],[.78,'note 1'],[1.52,'note 3'],[2.31,'the landing'],[3.1,'the rests']]){
     await pin(p,t); await sleep(120); const r=await diff(await p.screenshot());
     ok(r.out===0&&r.in>500,what+': '+r.out+' pixels outside the printed scale changed'+(r.at?' first '+r.at:'')+', '+r.in+' inside'); }
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();});

   await block('the live wake moves the icons and never a button, and ends clean'+at,async()=>{
    const {cx,p,errs}=await open(browser,{vp,more:`window.__b=[];(()=>{const f=()=>{ if(window.WAKE&&WAKE.state==='run'){const q=[...document.querySelectorAll('#strtalk,#stkey,#sthello,.st-qrl-btn')];
       window.__b.push({t:WAKE.t,b:q.map(n=>{const r=n.getBoundingClientRect();return r.x+','+r.y;}).join(' '),v:Math.max(0,...q.map(n=>Math.hypot(...(getComputedStyle(n.querySelector('svg')).translate.match(/-?[\\d.]+(?=px)/g)||[0,0]).map(Number))))});} requestAnimationFrame(f);};f();})();`});
    ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='done',20000),'it ends');
    const a=await p.evaluate(()=>({why:WAKE.why,kind:WAKE.kind,n:window.__b.length,places:new Set(window.__b.map(x=>x.b)).size,most:Math.max(...window.__b.map(x=>x.v)),before:Math.max(0,...window.__b.filter(x=>x.t<2.28).map(x=>x.v)),
      left:[...document.querySelectorAll('.st-qrl-btn svg')].filter(v=>v.style.translate).length,sheet:!!document.getElementById('boot'),starts:window.__starts.length}));
    ok(a.why==='end'&&a.kind==='full'&&!a.sheet,'the whole wake, to its end: '+JSON.stringify(a));
    ok(a.places===1&&a.before===0&&a.most>.3&&a.most<=4.05&&a.left===0,'no button moved; the icons rocked '+a.most.toFixed(1)+' px at the landing and are home');
    ok(a.starts===0,'and silent where the browser has not allowed sound');
    ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
    await cx.close();}); }

  await block('a press is never eaten',async()=>{
   const run=()=>window.WAKE&&WAKE.state==='run';
   let o=await open(browser,{vp:{width:1920,height:1080}}), p=o.p;
   await until(p,run); const b=await p.locator('#quickgo').boundingBox(), n0=await p.evaluate(()=>window.__press);
   await p.evaluate(()=>{window.__q=0;document.getElementById('quickgo').addEventListener('click',()=>window.__q++);});
   await p.mouse.click(b.x+b.width/2,b.y+b.height/2);
   ok(await p.evaluate(()=>window.__q)===1&&await p.evaluate(()=>window.__press)===n0+1,'a menu button pressed mid wake does its job, once');
   await o.cx.close();
   o=await open(browser,{vp:{width:1920,height:1080}}); p=o.p; await until(p,run);
   await p.mouse.click(1000,200); await sleep(60);
   ok(await p.evaluate(()=>WAKE.state==='run'),'a press on the empty page leaves it running');
   await p.evaluate(()=>{window.__k=0;document.getElementById('strtalk').addEventListener('click',()=>window.__k++);});
   const k=await p.locator('#strtalk').boundingBox(), t=await p.evaluate(()=>performance.now()); await p.mouse.click(k.x+k.width/2,k.y+k.height/2);
   await until(p,()=>SrcFace.state().wake===null,3000);
   const a=await p.evaluate(()=>({k:window.__k,why:WAKE.why}));
   ok(a.k===1&&a.why==='spoken','talk does its job and CQ finishes as if spoken to: '+JSON.stringify(a));
   await o.cx.close();
   o=await open(browser,{vp:{width:1920,height:1080}}); p=o.p; await until(p,run); await p.mouse.click(900,520);
   ok(await until(p,()=>WAKE.why==='spoken',2000),'and so does a press on CQ itself'); await o.cx.close();
   o=await open(browser,{vp:{width:1920,height:1080}}); p=o.p; await until(p,run); await p.keyboard.press('Escape');
   ok(await until(p,()=>WAKE.why==='escape'&&SrcFace.state().wake===null,2000),'Escape finishes it');
   ok(o.errs.length===0,'no page error'); await o.cx.close();
   o=await open(browser,{vp:{width:1920,height:1080}}); p=o.p; await until(p,run); await p.evaluate(()=>setTab(TAB.FIELD));
   ok(await until(p,()=>WAKE.why==='left'&&SrcFace.state().wake===null,3000),'leaving the page ends it');
   await o.cx.close();
   /* while the file is still arriving: kept, and carried out */
   /* CHANGED 28 December: Quick release left the top bar for Discover and the sections moved left, so where Play
      stands is read off a loaded page at this size and pressed there while the file is still arriving */
   o=await open(browser,{vp:{width:1920,height:1080}});
   const at_play=await o.p.evaluate(()=>{const r=document.querySelector('.secb[data-sec="play"]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2];});
   await o.cx.close();
   o=await open(browser,{vp:{width:1920,height:1080},url:SLOW,wait:'commit',more:`document.addEventListener('click',e=>{const s=e.target&&e.target.closest&&e.target.closest('.secb');if(s)window.__sec=s.dataset.sec;},true);`}); p=o.p;
   await until(p,()=>{const b=document.getElementById('boot');return !!b&&b.getBoundingClientRect().width>0;},8000); await sleep(300);
   await p.mouse.click(at_play[0],at_play[1]);
   ok(await until(p,()=>window.__sec==='play',30000),'a press made on the loading page is carried out when there is a page: '+await p.evaluate(()=>window.__sec));
   ok(o.errs.length===0,'no page error: '+o.errs.slice(0,2).join(' | ')); await o.cx.close();});

  await block('how much of it, by how long they were away',async()=>{
   for(const [ago,kind,lo,hi] of [[7*HOUR,'full',3.6,4.2],[2*HOUR,'short',3.6,4.2],[60e3,'breath',1.3,2]]){
    const {cx,p}=await open(browser,{ago});
    await until(p,()=>window.WAKE&&WAKE.state==='done',20000);
    const a=await p.evaluate(()=>({k:WAKE.kind,t:WAKE.t,why:WAKE.why,m:Math.max(...window.__log)}));
    ok(a.k===kind&&a.why==='end'&&a.t>=lo&&a.t<=hi,kind+': '+JSON.stringify(a)); await cx.close(); }
   /* the mark: a visit leaves its time and its dial, and the next reads it */
   /* served, not opened as a file: a file's store can be lost across a reload, tests/persist.js */
   const {cx,p}=await open(browser,{ago:9*HOUR,vp:{width:1920,height:1080},url:SLOW});
   await until(p,()=>window.WAKE&&WAKE.state==='done',20000); await p.reload({waitUntil:'load'});
   await until(p,()=>window.WAKE&&WAKE.state!=='off');
   const m=await p.evaluate(()=>({m:window.__introMark,k:WAKE.kind}));
   ok(m.k==='breath'&&m.m.w===1920&&Math.abs(m.m.r-256.9)<1&&/^rgb/.test(m.m.bg),'a refresh is one breath, and the mark holds the page: '+JSON.stringify(m)); await cx.close();});

  await block('the score: whole, quiet, and only on a note',async()=>{
   let {cx,p,errs}=await open(loud,{loud:true,vp:{width:480,height:700}});
   await until(p,()=>window.WAKE&&WAKE.state==='done',20000);
   let a=await p.evaluate(()=>{let n=window.__score,hops=[];while(n&&hops.length<6){if(n.gain)hops.push(+n.gain.value.toFixed(3));n=window.__wires.get(n);}return {s:window.__starts,hops,j:WAKE.joined};});
   ok(a.s.length===1&&a.s[0].off>=12.05&&a.s[0].off<=12.462&&a.j.fade>=.2&&a.s[0].off+a.j.fade<12.75,'up from nothing before the first note: '+JSON.stringify(a.s)+' over '+a.j.fade.toFixed(2)+'s');
   ok(a.hops.includes(.18),'at .18, through the app\'s own stage: '+a.hops.join(' > '));
   ok(errs.length===0,'no page error'); await cx.close();
   ({cx,p}=await open(loud,{loud:true,vp:{width:480,height:700},ago:60e3})); await until(p,()=>WAKE.state==='done');
   ok(await p.evaluate(()=>window.__starts.length)===0,'a refresh is silent'); await cx.close();
   ({cx,p}=await open(loud,{loud:true,vp:{width:480,height:700},ago:2*HOUR})); await until(p,()=>WAKE.state==='done');
   a=await p.evaluate(()=>window.__starts); ok(a.length===1&&Math.abs(a[0].off-13.867)<.002,'away a while: it enters on the fourth note: '+JSON.stringify(a)); await cx.close();
   ({cx,p}=await open(loud,{loud:true,vp:{width:480,height:700},more:'window.__mute=1;'})); await until(p,()=>WAKE.sound); await p.evaluate(()=>{SFX_SESSION=false;});
   ok(await until(p,()=>!WAKE.sound,600)&&await p.evaluate(()=>WAKE.state==='run'),'turned off mid wake it stops and CQ goes on waking'); await cx.close();
   ({cx,p}=await open(loud,{loud:true,vp:{width:480,height:700},more:'addEventListener("DOMContentLoaded",()=>{SFX_SESSION=false;});'})); await until(p,()=>WAKE.state==='done');
   ok(await p.evaluate(()=>window.__starts.length)===0,'and off is off'); await cx.close();
   /* refused, then a press */
   ({cx,p}=await open(browser,{vp:{width:480,height:700}})); await until(p,()=>WAKE.state==='run'&&WAKE.t>.75); await p.mouse.click(240,690);
   await until(p,()=>window.__starts.length>0||WAKE.state==='done');
   a=await p.evaluate(()=>window.__starts); ok(a.length===1&&[13.133,13.5,13.867,14.335].some(n=>Math.abs(n-a[0].off)<.002),'a press brings it in on a note: '+JSON.stringify(a)); await cx.close();
   const E=await (async()=>{const q=await open(browser,{vp:{width:480,height:700}});const r=await q.p.evaluate(()=>[12.06,12.5,13.2,14.0,14.34,14.6].map(t=>{const e=wakeEntry(t);return e&&e.off;}));await q.cx.close();return r;})();
   ok(E[0]===12.06&&E[1]===12.75&&E[2]===13.5&&Math.abs(E[3]-14.335)<1e-6&&E[4]===null&&E[5]===null,'never between notes, never after the landing: '+E.join(' '));});

  await block('CQ answers a first touch after a silent wake, once',async()=>{
   const {cx,p,errs}=await open(browser,{vp:{width:1920,height:1080}});
   await until(p,()=>WAKE.state==='done',20000); await p.mouse.click(1500,600); await sleep(300);
   const a=await p.evaluate(()=>({tone:WAKE.tone,ans:WAKE.answered,waves:SrcFace.state().voiceWaves}));
   ok(a.ans&&a.tone&&a.tone.hz===396&&a.waves>0,'a ripple and the home note: '+JSON.stringify(a));
   await p.evaluate(()=>{WAKE.tone=null;}); await p.mouse.click(1500,700); await sleep(300);
   ok(await p.evaluate(()=>WAKE.tone===null),'and not a second time');
   ok(errs.length===0,'no page error'); await cx.close();
   const q=await open(browser,{vp:{width:1920,height:1080}}); await until(q.p,()=>WAKE.state==='done',20000); await q.p.evaluate(()=>{window.__at0=ATM_PLAYED;});
   await q.p.click('.st-qrl-btn[id="stcd-ritual"]'); await sleep(250);
   const b=await q.p.evaluate(()=>({tone:!!WAKE.tone,clicks:ATM_PLAYED-window.__at0,big:Date.now()-SFX_AT<600}));
   ok(b.tone!==b.big&&b.clicks===0,'on a button it takes the plain click\'s place, or stands down for a bigger sound: '+JSON.stringify(b)); await q.cx.close();});

  await block('the seat they left off on is the last story\'s own, or none',async()=>{
   const {cx,p}=await open(browser,{});
   const a=await p.evaluate(()=>{ const was=CURP.story, t=(text,bands)=>{CURP.story={entries:[{t:1,text:'old',bands:{crown:9}},{t:2,text,bands}]};return wakeLeft();};
     const r=[t('I was angry at work',{heart:4,root:2}),t('I was angry at work',{heart:4,root:4}),t('I was angry at work',{}),t('I want to kill myself',{heart:4})]; CURP.story={entries:[]}; r.push(wakeLeft()); CURP.story=was; return r; });
   ok(a.join()==='3,-1,-1,-1,-1','heaviest, a tie, unread, flagged, no story: '+a.join(' ')); await cx.close();});

  await block('reduced motion: lit from the first frame',async()=>{
   const {cx,p,errs}=await open(browser,{reduced:true,vp:{width:1920,height:1080}});
   ok(await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,4000),'the page is there');
   await sleep(300); const a=await p.evaluate(()=>({why:WAKE.why,log:[...new Set(window.__log)],starts:window.__starts.length}));
   ok(a.why==='still'&&a.log.join()==='-1'&&a.starts===0,'no dimming, no wake, no sound: '+JSON.stringify(a));
   ok(errs.length===0,'no page error'); await cx.close();});

  await block('signed out: the card is simply there, and CQ wakes as it leaves',async()=>{
   const {cx,p,errs}=await open(browser,{url:'file://'+FILE,vp:{width:1920,height:1080},ago:60e3});
   await until(p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,4000);
   const a=await p.evaluate(()=>{const c=document.querySelector('#login>.login-card'),s=getComputedStyle(c);return {o:s.opacity,an:s.animationName,sheet:!!document.getElementById('boot'),st:WAKE.state};});
   ok(a.o==='1'&&a.an==='none'&&!a.sheet&&a.st==='door','the card stands, still: '+JSON.stringify(a));
   await p.evaluate(()=>{window.__log.length=0;loginClose();loginEnter();});
   ok(await until(p,()=>WAKE.state==='run',4000),'the card leaves and it wakes');
   await until(p,()=>WAKE.state==='done',20000); const b=await p.evaluate(()=>({k:WAKE.kind,why:WAKE.why,first:window.__log[0]}));
   ok(b.k==='full'&&b.why==='end'&&b.first===0,'all of it, from asleep: '+JSON.stringify(b));
   /* and the next time, nothing but the card's own paper ahead of it */
   ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | ')); await cx.close();
   const o=await open(browser,{url:SLOW.replace(/\?.*/,''),wait:'commit',init:`localStorage.setItem('source.intro.seen',JSON.stringify({t:Date.now()-6e4,door:1}))`});
   await until(o.p,()=>{const b=document.getElementById('boot');return !!b&&b.getBoundingClientRect().width>0;},8000);
   const early=await o.p.evaluate(()=>getComputedStyle(document.getElementById('boot')).backgroundColor);
   await until(o.p,()=>window.ATU_INTRO&&ATU_INTRO.gone!==null,30000);
   const card=await o.p.evaluate(()=>getComputedStyle(document.querySelector('#login>.login-card')).backgroundColor);
   ok(early===card,'back at the card, the loading page is the card\'s own paper: '+early+' then '+card); await o.cx.close();});

  await block('a first visit still has the film; a store that cannot remember has the wake',async()=>{
   let {cx,p}=await open(browser,{init:null}); await until(p,()=>window.ATU_INTRO&&ATU_INTRO.state==='wait');
   const a=await p.evaluate(()=>({m:document.getElementById('boot').getAttribute('data-mode'),bg:getComputedStyle(document.getElementById('boot')).backgroundColor,s:ATU_INTRO.state,w:WAKE.state}));
   ok(a.m==='film'&&a.bg==='rgb(1, 2, 7)'&&a.s==='wait'&&a.w==='off','the light waits on its dark: '+JSON.stringify(a));
   await p.mouse.click(400,300); ok(await until(p,()=>ATU_INTRO.state==='film'&&ATU_INTRO.t>7.4),'and a press plays the film'); await cx.close();
   ({cx,p}=await open(browser,{init:()=>{const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(String(k).indexOf('source.intro')===0)throw new Error('full');return s.call(this,k,v);};}}));
   ok(await until(p,()=>window.WAKE&&WAKE.state==='done'&&WAKE.why==='end'),'storage that throws is treated as returning'); await cx.close();});
 }finally{ await browser.close(); await loud.close(); srv.close(); }
 console.log('\n  '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
