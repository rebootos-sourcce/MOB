#!/usr/bin/env node
/* PRESSES ANSWER, AND A REDRAW IS NOT AN ARRIVAL. 27 December, the owner:
   "make sure that all the buttons transitions between screens dial animations
   feel smooth ... a little ease and the lease out".

     NODE_PATH=$(npm root -g) node tests/pressfeel.js
   ATUNED_FILE=file   runs against another build

   At 1440 and 390, with a real mouse button held down: every kind of button on
   the main pages moves (or dims) within 100ms; none does under Quiet, and a
   finger that drags lets go of it; a press closes a tooltip; the Account
   rings stay lit on a second press, its switches slide and the keyboard keeps
   its place; the profile menu eases. And the quiz (ATUNED_QUIZ=file): her
   circle holds one place from the first question to the ending.
   An example clip stands alone, full size, with its buttons and her circle
   on the page's center line, at three sizes. */
const path=require('path');
const {chromium}=require('playwright');
const FILE=process.env.ATUNED_FILE||path.join(__dirname,'..','source.html');
let pass=0,fail=0;
const ok=(c,n,x)=>{if(c)pass++;else{fail++;console.log('  FAIL '+n+(x?'  '+x:''));}};
const WHAT='button,[role=button],[role=tab],[role=switch],summary,.kbx-r1,.kbx-sh,.cs-r';
/* left as they are on purpose (PRESSFX_NOT, ui/press.js) */
const LEFT='#boot,#games,.obx,.st-glow,.ach-ic,.ach-ban,.rvc-veil';
const TABS=[0,15,2,5,8,9,10,12,18,19,6,4];
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||undefined});
 for(const [W,H] of [[1440,900],[390,844]]){
  const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/^https?:/,r=>r.abort());
  await p.goto('file://'+path.resolve(FILE)+'?dev=1');
  await p.waitForTimeout(800); await p.keyboard.press('Escape');
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000}).catch(()=>{});
  await p.waitForTimeout(1500);
  await p.evaluate(()=>loadP(3));
  const go=async t=>{await p.mouse.move(1,H-2); await p.evaluate(t=>{setTab(t);render();},t); await p.waitForTimeout(450);};
  /* one button of each kind, pressed and let go away from it, so nothing runs */
  const seen=new Set(), dead=[];
  for(const t of TABS){
   await go(t);
   const list=await p.evaluate(([WHAT,LEFT])=>{
    const out=[];
    document.querySelectorAll('[data-pf]').forEach(e=>e.removeAttribute('data-pf'));
    document.querySelectorAll(WHAT).forEach((e,i)=>{
     if(e.disabled||e.closest(LEFT)||e.querySelector('canvas'))return;
     const r=e.getBoundingClientRect(), c=getComputedStyle(e);
     if(!r.width||!r.height||c.visibility==='hidden')return;
     const kind=e.tagName+'.'+String(e.getAttribute('class')||e.id).split(' ')[0];
     e.setAttribute('data-pf',i); out.push([kind,i]);});
    return out;},[WHAT,LEFT]);
   for(const [kind,i] of list){
    if(seen.has(kind))continue;
    const l=p.locator('[data-pf="'+i+'"]');
    try{await l.scrollIntoViewIfNeeded({timeout:800});}catch(e){continue;}
    const at=await l.evaluate(e=>{const r=e.getBoundingClientRect();
     for(const [fx,fy] of [[.5,.5],[.2,.5],[.8,.5],[.5,.2]]){const x=r.x+r.width*fx,y=r.y+r.height*fy,h=document.elementFromPoint(x,y);
      if(h&&(h===e||e.contains(h)))return {x,y};}
     return null;});
    if(!at)continue;                                 /* covered: not pressable */
    seen.add(kind);
    const look=()=>l.evaluate(e=>[e,...e.querySelectorAll('*')].map(n=>{const c=getComputedStyle(n);
     return c.transform+c.scale+c.opacity;}).join()).catch(()=>'gone');
    await p.mouse.move(at.x,at.y); await p.waitForTimeout(240);
    const a=await look();
    await p.mouse.down(); await p.waitForTimeout(80);
    const d=await look();
    await p.mouse.move(1,H-2,{steps:2}); await p.mouse.up(); await p.waitForTimeout(40);
    if(a===d)dead.push(kind);
    if(await p.evaluate(t=>S.tab!==t,t))await go(t);
   }
  }
  ok(seen.size>20,W+' enough kinds of button were pressed',String(seen.size));
  ok(!dead.length,W+' every kind of button answers a press within 100ms',dead.length+' of '+seen.size+': '+dead.join(' '));
  /* Quiet and a drag */
  await go(0);
  const box=await p.locator('#quickgo').boundingBox();
  const moving=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.id==='pressfx').length);
  await p.evaluate(()=>document.body.classList.add('quiet'));
  await p.mouse.move(box.x+20,box.y+20); await p.mouse.down(); await p.waitForTimeout(60);
  ok(await moving()===0,W+' nothing gives under Quiet');
  await p.mouse.move(1,H-2); await p.mouse.up();
  await p.evaluate(()=>document.body.classList.remove('quiet'));
  const touch=(t,x,y)=>p.evaluate(([t,x,y])=>document.querySelector('#quickgo').dispatchEvent(
   new PointerEvent(t,{bubbles:true,pointerType:'touch',pointerId:7,button:0,clientX:x,clientY:y})),[t,x,y]);
  await touch('pointerdown',box.x+20,box.y+20); await touch('pointermove',box.x+20,box.y+60);
  await p.waitForTimeout(150);
  ok(await moving()===0,W+' a finger that drags or scrolls moves nothing');
  await touch('pointercancel',box.x+20,box.y+60);
  await touch('pointerdown',box.x+20,box.y+20); await touch('pointerup',box.x+20,box.y+20);
  await p.waitForTimeout(40);
  ok(await moving()>0,W+' a quick tap still shows the press');
  await p.waitForTimeout(500);
  ok(await moving()===0,W+' and leaves nothing running or held');
  /* a press closes a tooltip */
  await go(10);
  const kept=p.locator('.r9-kept:not(:disabled)').filter({visible:true}).first();
  if(await kept.count()){
   await kept.scrollIntoViewIfNeeded(); await kept.hover(); await p.waitForTimeout(100);
   await kept.click(); await p.waitForTimeout(900);
   ok(await p.evaluate(()=>!document.querySelector('.tip.on')),W+' no tooltip stands after pressing Kept today');
  }else ok(false,W+' Kept today was not there to press');
  /* Account */
  await go(9); await p.waitForTimeout(1500);
  const acc=await p.evaluate(async()=>{
   const q=()=>[...document.querySelectorAll('#settings .ac-ring')].map(e=>+getComputedStyle(e).opacity);
   const b=document.querySelector('[data-acs="display"]'); b.focus(); b.click();
   await new Promise(r=>setTimeout(r,60));
   return {low:Math.min(...q()),n:q().length,focus:document.activeElement.getAttribute('data-acs')};});
  ok(acc.n===7&&acc.low>.99,W+' the Account rings stay lit on a press',JSON.stringify(acc));
  ok(acc.focus==='display',W+' the keyboard keeps its place on Account',String(acc.focus));
  const sw=await p.evaluate(async()=>{
   const b=document.querySelector('#settings .ac-sw[id]'); if(!b)return 'no switch';
   const id=b.id; b.click(); await new Promise(r=>setTimeout(r,20));
   const n=document.getElementById(id);
   return document.getAnimations().filter(a=>a.transitionProperty==='transform'&&a.effect.target===n.querySelector('i')).length;});
  ok(sw>0,W+' an Account switch slides',String(sw));
  /* leaving and coming back draws the rings once more */
  await go(0); await go(9);
  ok(await p.evaluate(()=>Math.min(...[...document.querySelectorAll('#settings .ac-ring')].map(e=>+getComputedStyle(e).opacity)))<.9,
   W+' arriving on Account still draws the rings');
  /* the profile menu */
  await go(2);
  /* every frame for 400ms each way, so a slow machine cannot sample too early */
  const pm=await p.evaluate(async()=>{
   const q=()=>{const m=document.querySelector('#profmenu');if(!m)return -1;const c=getComputedStyle(m);
    return c.display==='none'?0:+c.opacity;};
   const watch=()=>new Promise(res=>{const v=[],t0=performance.now();(function f(){v.push(q());
    performance.now()-t0<500?requestAnimationFrame(f):res(v);})();});
   document.querySelector('#profbtn').click(); const i=await watch();
   document.querySelector('#profbtn').click(); const o=await watch();
   const mid=v=>v.filter(x=>x>0&&x<1).length;
   return {in:mid(i),open:i[i.length-1],out:mid(o),end:o[o.length-1]};});
  ok(pm.in>0&&pm.open===1&&pm.out>0&&pm.end===0,W+' the profile menu eases in and out',JSON.stringify(pm));
  ok(!errs.length,W+' no page errors',errs.slice(0,3).join(' | '));
  await p.context().close();
 }
 /* A PHONE KEEPS NO HOVER, and a keyboard keeps its place through a redraw */
 {
  const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const p=await c.newPage(); await p.route(/^https?:/,r=>r.abort());
  await p.goto('file://'+path.resolve(FILE)); await p.waitForTimeout(1500);
  const left=await p.evaluate(()=>{const bad=[]; const walk=h=>[].forEach.call(h.cssRules,r=>{
    if(r.media&&/hover/.test(r.media.mediaText))return;
    if(!r.selectorText){ if(r.cssRules&&!r.name)walk(r); return; }
    const own=hoverfxSplit(r.selectorText).some(hoverfxOwn);
    if(own&&[].some.call(r.style,x=>/^(transform|translate|box-shadow|background|color)/.test(x)))bad.push(r.selectorText);});
   [].forEach.call(document.styleSheets,walk); return {none:matchMedia('(hover: none)').matches,n:bad.length,first:bad.slice(0,3)};}).catch(e=>({error:String(e).slice(0,80)}));
  ok(left.none&&left.n===0,'phone: no hover can be left stuck after a tap',JSON.stringify(left));
  await c.close();
  const k=await (await b.newContext({viewport:{width:1440,height:900}})).newPage(); await k.route(/^https?:/,r=>r.abort());
  await k.goto('file://'+path.resolve(FILE)); await k.waitForTimeout(1500);
  const kept=await k.evaluate(async()=>{const h=document.createElement('div');document.body.appendChild(h);
   const draw=()=>{h.innerHTML='<button data-kk="a">a</button><button data-kk="b">b</button>';
    h.querySelectorAll('button').forEach(x=>x.onclick=draw);}; draw();
   const b=h.querySelector('[data-kk="b"]'); b.focus();
   b.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); b.click();
   await new Promise(r=>setTimeout(r,200));
   return document.activeElement&&document.activeElement.getAttribute('data-kk');});
  ok(kept==='b','the keyboard keeps its place through a redraw',String(kept));
  const ease=await k.evaluate(()=>{const x=document.createElement('button');document.body.appendChild(x);
   return getComputedStyle(x).transitionDuration.split(',')[0];});
  ok(ease==='0.12s','a button with no rule of its own still eases its color',ease);
  await k.context().close();
 }
 /* THE SPOKEN QUIZ: her circle holds one place on every question, every
    example clip and the ending, and Ready glides her there once */
 const QUIZ=process.env.ATUNED_QUIZ||path.join(__dirname,'..','funnel','dist','atuned-quiz.html');
 for(const [W,H] of [[1440,900],[1280,720],[390,844]]){
  const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/^https?:|\.mp3$/,r=>r.abort());
  await p.goto('file://'+path.resolve(QUIZ)); await p.waitForTimeout(1200);
  const face=()=>p.evaluate(()=>{const f=document.querySelector('#qz3-'+QZ3.state.on+' .qz3-face');
   if(!f||!f.offsetWidth)return QZ3.state.on+': no circle';
   const r=f.getBoundingClientRect(); return [r.x,r.y,r.width].map(Math.round).join();});
  /* she is in her seat from the first screen, and stays through the hello */
  const first=await face(), hello=[];
  await p.click('#qz3-ready'); await p.waitForTimeout(400); hello.push(await face());
  for(let n=0;n<3;n++){await p.click('#qz3-next'); await p.waitForTimeout(400); hello.push(await face());}
  await p.click('.qz3-n >> nth=5'); await p.waitForTimeout(400); hello.push(await face());
  ok(hello.every(x=>x===first),W+' she holds her place from the first screen through the hello',first+' | '+hello.join(' | '));
  const tk=await p.evaluate(()=>{const b=document.getElementById('qz3-talk').getBoundingClientRect(),
    hit=[...document.querySelectorAll('.qz3-n,.wm')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top;}).length;
   return [Math.round(b.top),Math.round(document.documentElement.clientWidth-b.right),Math.round(b.width),hit];});
  ok(tk.join()==='38,26,52,0',W+' Talk stands top right as on Story, over nothing',tk.join());
  /* stand on question k, through the page's own pause and continue */
  const at=async(k,clips)=>{await p.evaluate(([k,clips])=>{const s=QZ3.state;
    for(let j=0;j<QZ3.order.length;j++)s.v[j]=j<k?6:null;
    s.beats.show1=s.beats.show2=s.beats.show3=!clips;
    document.getElementById('qz3-stop').click(); document.getElementById('qz3-resume').click();},[k,clips]);
   await p.waitForTimeout(60);};
  const places={}, n=await p.evaluate(()=>QZ3.order.length);
  const note=(v,what)=>{(places[v]=places[v]||[]).push(what);};
  for(let k=0;k<n;k++){await at(k,false); note(await face(),'q'+(k+1));}
  const films=[];
  for(const k of [12,24,36]){await at(k,true); await p.waitForTimeout(700);
   films.push(await p.evaluate(()=>{const f=document.querySelector('#qz3-showbox video,#qz3-showbox img');
    if(!f)return {bad:'no film'};
    const r=f.getBoundingClientRect(), mid=document.documentElement.clientWidth/2,
     b=[...document.querySelectorAll('#qz3-show button')].filter(x=>x.offsetWidth).map(x=>x.getBoundingClientRect()),
     off=x=>Math.round((x.x+x.width/2-mid)*10)/10, low=Math.max(...b.map(x=>x.bottom));
    const cs=getComputedStyle(f);
    return {round:['TopLeft','TopRight','BottomLeft','BottomRight'].map(c=>cs['border'+c+'Radius']).join(' '),edge:cs.boxShadow!=='none',
     off:[off(r),...b.map(off)],w:Math.round(r.width),h:Math.round(r.height),
     top:Math.round(r.top),under:Math.round(innerHeight-low),her:[...document.querySelectorAll('.qz3-face')].some(x=>x.offsetWidth)};}));
   await p.click('#qz3-skip'); await p.waitForTimeout(400); note(await face(),'back from the clip before q'+(k+1));}
  const her=await p.evaluate(()=>{const r=document.querySelector('#qz3-ask .qz3-face').getBoundingClientRect();
   return Math.round((r.x+r.width/2-document.documentElement.clientWidth/2)*10)/10;});
  ok(Math.abs(her)<=1&&films.length===3&&films.every(f=>!f.bad&&f.off.every(x=>Math.abs(x)<=1)),
   W+' her circle, each clip with its words, and its buttons share the page center line',JSON.stringify({her,films}));
  ok(films.every(f=>!f.bad&&!f.her&&Math.abs(f.top-f.under)<=1&&f.under>=0&&(W<900?f.w>=W-50:f.h>=H*.7)),
   W+' each clip stands alone at full size with the same space above as below',JSON.stringify(films));
  ok(films.every(f=>!f.bad&&f.round==='12px 12px 12px 12px'&&f.edge),W+' all four corners of each clip are round, with an edge that shows them',JSON.stringify(films.map(f=>[f.round,f.edge])));
  await at(n-1,false);
  await p.evaluate(()=>[...document.querySelectorAll('.qz3-n')].find(x=>x.textContent==='7').click());
  await p.waitForTimeout(3000); note(await face(),'ending');
  ok(n===42&&Object.keys(places).length===1,W+' her circle holds one place on all '+n+' questions, back from each clip, and the ending',
   Object.keys(places).map(k=>k+' x'+places[k].length+' ('+places[k][0]+')').join(' | '));
  ok(!errs.length,W+' quiz: no page errors',errs.slice(0,3).join(' | '));
  await p.context().close();
 }
 /* one row on a wide screen, one screen high */
 for(const [W,H] of [[1440,900],[1280,720]]){
  const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage(); await p.route(/^https?:|\.mp3$/,r=>r.abort());
  await p.goto('file://'+path.resolve(QUIZ)); await p.waitForTimeout(900); await p.click('#qz3-ready'); await p.waitForTimeout(500);
  await p.evaluate(()=>{const s=QZ3.state;s.helloDone=true;for(let j=0;j<6;j++)s.v[j]=5;document.getElementById('qz3-stop').click();document.getElementById('qz3-resume').click();});
  await p.waitForTimeout(700);
  const m=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(), id=x=>R(document.getElementById(x)), n=[...document.querySelectorAll('#qz3-ask .qz3-n')].map(R), face=R(document.querySelector('#qz3-ask .qz3-face'));
   return {level:n.every(r=>Math.abs(r.top-n[0].top)<1),apart:Math.floor(Math.min(...n.slice(1).map((r,k)=>r.left-n[k].right))),
    over:Math.round(n[0].top-face.bottom),under:Math.round(id('qz3-line').top-id('qz3-hi').bottom),
    side:document.documentElement.scrollWidth-innerWidth,down:document.documentElement.scrollHeight-innerHeight};});
  ok(m.level&&m.apart>=4&&Math.abs(m.over-m.under)<=4&&m.side<=0&&m.down<=0,W+'x'+H+': one row, even space over and under it, no scroll',JSON.stringify(m));
  await p.context().close();
 }
 /* even space on a phone, tall and short */
 for(const [W,H] of [[360,800],[390,844],[430,932],[360,667],[390,664],[390,667],[430,667]]){
  const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage(); await p.route(/^https?:|\.mp3$/,r=>r.abort());
  await p.goto('file://'+path.resolve(QUIZ)); await p.waitForTimeout(900);
  const first=await p.evaluate(()=>Math.round(innerHeight-document.getElementById('qz3-ready').getBoundingClientRect().bottom));
  await p.click('#qz3-ready'); await p.waitForTimeout(500);
  const hi=await p.evaluate(()=>Math.round(innerHeight-document.getElementById('qz3-next').getBoundingClientRect().bottom));
  ok(first>=0&&hi>=0,W+'x'+H+' phone: the first screen and the hello fit',JSON.stringify({first,hi}));
  await p.evaluate(()=>{const s=QZ3.state;s.helloDone=true;for(let j=0;j<6;j++)s.v[j]=5;document.getElementById('qz3-stop').click();document.getElementById('qz3-resume').click();});
  await p.waitForTimeout(700);
  const m=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(), id=x=>R(document.getElementById(x)),
    nums=[...document.querySelectorAll('#qz3-ask .qz3-n')].map(R), head=[R(document.querySelector('#qz3 .wm')),id('qz3-talk')];
   const far=(a,c)=>Math.hypot(Math.max(0,a.left-c.right,c.left-a.right),Math.max(0,a.top-c.bottom,c.top-a.bottom));
   const face=R(document.querySelector('#qz3-ask .qz3-face')), mid=document.documentElement.clientWidth/2, rows={};
   nums.forEach(n=>(rows[Math.round(n.top)]=rows[Math.round(n.top)]||[]).push(n));
   return {near:Math.round(Math.min(...nums.map(n=>Math.min(...head.map(h=>far(n,h)))))),
    rows:Object.values(rows).map(r=>r.length).join('+'),centre:Object.values(rows).every(r=>Math.abs((r[0].left+r[r.length-1].right)/2-mid)<=1),
    big:nums.every(n=>n.width>=44&&n.height>=44),apart:Math.floor(Math.min(...nums.map((n,i)=>Math.min(...nums.filter((c,j)=>j!==i).map(c=>far(n,c)))))),
    side:document.documentElement.scrollWidth-innerWidth,down:document.documentElement.scrollHeight-innerHeight,
    over:Math.round(id('qz3-lo').top-face.bottom),
    zero:Math.round(Math.abs(id('qz3-lo').left-nums[0].left)), ten:Math.round(Math.abs(id('qz3-hi').right-nums[10].right)),
    named:id('qz3-lo').bottom<=nums[0].top&&id('qz3-hi').top>=nums[10].bottom,
    under:Math.round(id('qz3-line').top-id('qz3-hi').bottom),foot:Math.round(innerHeight-id('qz3-stop').bottom)};});
  ok(m.near>=16&&Math.abs(m.over-m.under)<=4&&m.foot>=0,W+'x'+H+' phone: even space over the numbers and under them, clear of the logo and Talk, buttons on screen',JSON.stringify(m));
  ok(m.rows==='6+5'&&m.centre&&m.big&&m.apart>=4&&m.side<=0&&m.down<=0,W+'x'+H+' phone: six over five on the center line, each 44 or more, none touching, no scroll',JSON.stringify(m));
  ok(m.named&&m.zero<=1&&m.ten<=1,W+'x'+H+' phone: the zero end above its 0, the ten end below its 10, edge to edge',JSON.stringify(m));
  await p.context().close();
 }
 await b.close();
 console.log('\n  '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
