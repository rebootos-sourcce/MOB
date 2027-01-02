/* HOW THINGS MOVE, 27 December. The owner: "make sure that all the buttons
   transitions between screens dial animations feel smooth that we have a little
   ease and the lease out like our animations are intentional".

   Real Chromium at 1440 and 390, sampled frame by frame, so a claim of motion
   is a value seen between where a thing was and where it is going:
   a figure and a bar move on a change and land on the true one; a person never
   measured shows the dash at once; a page pop-up's card moves in and out; a
   bead starts from rest; and with Quiet on in the app, or reduced motion, all
   of it is still. Red on the build before. */
const {chromium}=require('playwright');
const path=require('path'), fs=require('fs');
const APP=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{ if(c)pass++; else{fail++; console.log('  FAIL '+m);} };
/* every frame for ms: read() is text in the page, run after act() */
const film=(p,read,act,ms)=>p.evaluate(([read,act,ms])=>new Promise(res=>{
  const get=new Function('return ('+read+')'), out=[get()]; new Function(act)(); out.push(get());
  const t0=performance.now();
  const f=()=>{ out.push(get()); if(performance.now()-t0<ms)requestAnimationFrame(f); else res(out); };
  requestAnimationFrame(f); }),[read,act,ms]);
/* [first, a value strictly between seen, last] for one column of a film */
const between=(a,b,x)=>x>Math.min(a,b)+0.5&&x<Math.max(a,b)-0.5;
const moved=(seq)=>{ const a=seq[0], z=seq[seq.length-1];
  return Math.abs(a-z)>1.5&&seq.some(x=>between(a,z,x)); };
const open=async(b,w,h,opts)=>{ const p=await b.newPage(Object.assign({viewport:{width:w,height:h}},opts||{}));
  p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message));
  await p.goto('file://'+APP+'?dev=1');
  await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
  await p.waitForTimeout(600); return p; };
const go=async(p,tab)=>{ await p.evaluate(t=>{ if(PP.open)pagePopClose(false); loadP(3); setTab(TAB[t]); render(); },tab); await p.waitForTimeout(1600); };
/* each figure on a page: a list of [selector, how to read it as a number] */
const NUMS=(sel)=>`[...document.querySelectorAll('${sel}')].filter(e=>e.offsetParent).map(e=>parseFloat(e.textContent)||0)`;
const WIDE=(sel)=>`[...document.querySelectorAll('${sel}')].filter(e=>e.offsetParent).map(e=>+e.getBoundingClientRect().width.toFixed(2))`;
/* the Body's part buttons fill upward, so theirs is read by height */
const TALL=(sel)=>`[...document.querySelectorAll('${sel}')].filter(e=>e.offsetParent).map(e=>+e.getBoundingClientRect().height.toFixed(2))`;
const column=(frames,i)=>frames.map(f=>f[i]).filter(x=>x!==undefined);
const anyMoved=frames=>frames[0].some((_,i)=>moved(column(frames,i)));
const SWITCH='loadP(6); render();';
/* NO HAND TYPED COPY OF A TOKEN CURVE, so one edit to shell/head.html retimes
   all of it. A keyframe's own animation-timing-function stays written out: the
   browser drops a var() there and falls to its default. The two approved
   panels (ui/revealmotion.js, ui/secret.js) are left as they are, and so is a
   script inside a funnel page, where element.animate takes no var(). */
const TOKEN_CURVES=['.22,1,.36,1','.4,0,.2,1','.4,0,1,1','.34,1.56,.64,1','.37,0,.63,1',
  /* and the strays each one replaced */
  '.45,0,.55,1','.45,0,.15,1','.65,0,.35,1','.55,.085,.68,.53','.2,.8,.2,1'];
function copies(){
 const root=path.resolve(__dirname,'..'), out=[];
 const files=['atuned_src/shell/head.html','atuned_src/shell/dark.html','atuned_src/shell/body.html','funnel/index.html','funnel/quiz.html']
  .concat(fs.readdirSync(path.join(root,'atuned_src/ui')).filter(f=>f.endsWith('.js')&&f!=='revealmotion.js'&&f!=='secret.js').map(f=>'atuned_src/ui/'+f));
 for(const f of files){
  let s=fs.readFileSync(path.join(root,f),'utf8');
  if(f.startsWith('funnel/'))s=(s.match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join('\n');
  s=s.replace(/\/\*[\s\S]*?\*\//g,'');
  const re=/cubic-bezier\(([^)']*)\)/g; let m;
  while((m=re.exec(s))){ const before=s.slice(Math.max(0,m.index-60),m.index);
   if(/animation-timing-function\s*:\s*$/.test(before)||/--[a-z-]*ease[a-z-]*\s*:\s*$/.test(before))continue;
   if(TOKEN_CURVES.includes(m[1].split(',').map(x=>x.trim().replace(/^0\./,'.')).join(',')))out.push(f+' '+m[0]); }
 }
 return out;
}
(async()=>{
 const typed=copies();
 ok(!typed.length,'no token curve is typed by hand, '+typed.length+': '+typed.slice(0,6).join(' | '));
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 { const p=await open(b,1440,900);
   const d=await p.evaluate(()=>['out','in','move','land','breath'].filter(k=>{
     const v=getComputedStyle(document.documentElement).getPropertyValue('--ease-'+k).match(/-?[\d.]+/g).map(Number);
     return MOTION.css[k]!=='cubic-bezier('+v.join(',')+')'; }));
   ok(!d.length,'every script curve is the one on the sheet, differing: '+d.join());
   await p.close(); }
 for(const [w,h] of [[1440,900],[390,844]]){
  const at=' at '+w;
  const p=await open(b,w,h);
  /* NAMED CHANGE, 28 December, approved: the Field's rows and the Body's pills say a word and the nerve mark, so they
     change to their new word at once; nothing counts there */
  const SAYS=(q,f)=>`[...document.querySelectorAll('${q}')].map(e=>${f})`;
  const SURF=[['FIELD','Field rows',SAYS('#frows .fr-r',"e.getAttribute('data-pct')+((e.querySelector('.stw-w')||{}).textContent||'')"),SAYS('#frows .fr-r',"(e.querySelector('.nv5')||{getAttribute:()=>''}).getAttribute('data-nv')"),w>900,true],
    ['SUMMARY','Summary parts',NUMS('#sumbody .fmla-p b'),WIDE('#sumbody .fmla-s'),true],
    ['ENERGY','Body seats',SAYS('#bmseatp .bm-spb',"e.getAttribute('aria-label')"),null,w>900,true],
    ['ENERGY','Body bars',null,TALL('#bmregs .bm-pt .bm-bar'),true]];
  for(const [tab,name,nums,wide,on,snap] of SURF){
   if(!on)continue;
   for(const [kind,read] of [['figures',nums],['bars',wide]]){
    if(!read)continue;
    await go(p,tab);
    /* the Summary's parts stand behind The Daily's Full reading button */
    await p.evaluate(()=>{if(S.tab===TAB.SUMMARY)tdyMoreOpen(); else tdyShut();});
    const fr=await film(p,read,SWITCH,900);
    const want=await p.evaluate(r=>new Promise(res=>setTimeout(()=>res(new Function('return ('+r+')')()),300)),read);
    ok(fr[0].length>0,name+' '+kind+' are on the page'+at);
    ok(snap?JSON.stringify(fr[0])!==JSON.stringify(fr[fr.length-1]):anyMoved(fr),name+' '+kind+(snap?' change':' move')+' on a change'+at+', '+JSON.stringify([fr[0].slice(0,3),fr[2]&&fr[2].slice(0,3),want.slice(0,3)]));
    ok(JSON.stringify(fr[fr.length-1])===JSON.stringify(want),name+' '+kind+' land on the true value'+at);
   }
  }
  /* what a figure lands on is what the renderer wrote, not a rounding of the count */
  await go(p,'SUMMARY'); await p.evaluate(()=>{loadP(6);render();tdyMoreOpen();}); await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>[...document.querySelectorAll('#sumbody .fmla-p b')].every(e=>e._figTo===undefined||e.textContent===e._figTo)),'every Summary figure ends on its own words'+at);
  /* a person never measured: the dash, in the first frame, and no count */
  for(const tab of ['FIELD','SUMMARY']){
   if(tab==='FIELD'&&w<=900)continue;
   await go(p,tab);
   if(tab==='SUMMARY')await p.evaluate(()=>tdyMoreOpen());
   const sel=tab==='FIELD'?'#frows .fr-v':'#sumbody .fmla-p b, #sumstackl .ss-f';
   const fr=await film(p,`[...document.querySelectorAll('${sel}')].map(e=>e.textContent).join()`,
     'const n=blankProfile("Nobody"); PROFILES.push(n); CURP=n; loadProfile(n); S.who=-1; render();',700);
   ok(fr.slice(1).every(x=>x===fr[fr.length-1]),tab+': a person never measured shows no count'+at+', '+JSON.stringify([fr[1],fr[fr.length-1]]));
  }
  /* the full reading's own sheet is a .pp too, and this reads the first one */
  await p.evaluate(()=>tdyShut());
  /* the page pop-up: the card travels in, travels out, and is gone */
  await go(p,'SUMMARY');
  const TOP=`(()=>{const c=document.querySelector('.pp-card');return c?+c.getBoundingClientRect().top.toFixed(1):null})()`;
  let fr=await film(p,TOP,'PP.mem={}; pagePopOpen(true);',600);
  const inn=fr.filter(x=>x!==null);
  ok(inn.length>2&&inn[0]-inn[inn.length-1]>4&&inn.some(x=>between(inn[0],inn[inn.length-1],x)),'the pop-up card rises in'+at+', '+inn.slice(0,4).join(' ')+' to '+inn[inn.length-1]);
  fr=await film(p,TOP,'document.querySelector("#pgpop .pp-x").click();',600);
  const out=fr.filter(x=>x!==null);
  ok(out.length>3&&out[out.length-1]-out[0]>2,'the pop-up card settles out'+at+', '+out.length+' frames');
  ok(fr[fr.length-1]===null,'and then it is gone'+at);
  ok(await p.evaluate(()=>!document.getElementById('pgpop')&&!PP.open),'and it gave up its id at once'+at);
  /* A PAGE CHANGE: the pressed door lights before the page is built, the old
     page and the new hand over together, and nothing is left behind */
  const PRESS=to=>p.evaluate(to=>new Promise(res=>{ const btn=document.querySelector('#tabbar [data-tabk="'+TAB[to]+'"]');
    const o={parts:[],circle:[]}, t0=performance.now(); btn.click();
    o.lit=btn.getAttribute('aria-pressed')==='true'; o.builtAtOnce=S.tab===TAB[to];
    const f=()=>{ for(const a of document.getAnimations()){ const q=a.effect&&a.effect.pseudoElement;
        if(q&&/view-transition-(old|new)\(page\)/.test(q)&&!o.parts.includes(q))o.parts.push(q); }
      const c=document.getElementById('srcface');
      if(c&&S.tab===TAB.STORY){ const r=c.getBoundingClientRect(); if(r.width){ const k=[r.x,r.y,r.width,r.height].map(Math.round).join(); if(!o.circle.includes(k))o.circle.push(k); } }
      if(performance.now()-t0<1100)return requestAnimationFrame(f);
      o.built=S.tab===TAB[to]; o.left=document.documentElement.className.includes('vtp'); o.rising=document.querySelectorAll('.tabin').length;
      res(o); };
    requestAnimationFrame(f); }),to);
  await go(p,'SUMMARY');
  let pg=await PRESS('FIELD');
  ok(pg.lit&&!pg.builtAtOnce&&pg.built,'a press lights its door before the page is built'+at+', '+JSON.stringify(pg));
  ok(pg.parts.length===2,'the old page and the new one hand over together'+at+', '+pg.parts.join(' '));
  ok(!pg.left,'and no transition name is left on the page'+at);
  await go(p,'FIELD');
  pg=await PRESS('STORY');
  ok(pg.built&&pg.circle.length===1,'arriving on Story, the circle stands in one place'+at+', '+JSON.stringify(pg.circle));
  await go(p,'SUMMARY'); await p.evaluate(()=>document.body.classList.add('quiet'));
  pg=await PRESS('FIELD');
  ok(pg.built&&!pg.parts.length,'with Quiet on the page is a plain cut'+at+', '+pg.parts.join(' '));
  await p.evaluate(()=>document.body.classList.remove('quiet'));
  /* a drill, a door or a restore still changes the page in the same call */
  ok(await p.evaluate(()=>{ setTab(TAB.SUMMARY); return S.tab===TAB.SUMMARY; }),'setTab itself still answers at once'+at);
  /* a bead starts from rest */
  if(w>900){
   await go(p,'FIELD');
   const step=await p.evaluate(()=>{ let x=0,v=0; if(typeof mvSpring!=='function')return null; const s=[];
     for(let i=0;i<30;i++){ const r=mvSpring(x,v,10,1/60); s.push(r[0]-x); x=r[0]; v=r[1]; } return {s:s.slice(0,8),x}; });
   ok(step&&step.s[0]<step.s[3]&&step.x>9.9&&step.x<=10.05,'a bead starts slow, speeds up and arrives'+at+', '+JSON.stringify(step&&step.s.map(n=>+n.toFixed(2))));
  }
  /* Quiet on, in the app: still */
  const shot=()=>p.evaluate(()=>[...document.querySelectorAll('canvas')].filter(c=>c.offsetParent&&c.width>100).map(c=>c.toDataURL()).join());
  await go(p,'FIELD');
  if(w>900){ let a=await shot(); await p.waitForTimeout(900); ok(a!==await shot(),'the Field breathes with motion on'+at); }
  for(const cls of ['quiet','rm']){
   await p.evaluate(c=>{document.body.classList.add(c);render();},cls); await p.waitForTimeout(1500);
   const a=await shot(); await p.waitForTimeout(1100);
   ok(a===await shot(),'the Field is still with body.'+cls+at);
   fr=await film(p,NUMS('#sumbody .fmla-p b'),'setTab(TAB.SUMMARY); render();',200);
   fr=await film(p,NUMS('#sumbody .fmla-p b'),SWITCH,300);
   ok(!anyMoved(fr),'no figure counts with body.'+cls+at);
   fr=await film(p,TOP,'PP.mem={}; pagePopOpen(true);',300);
   const q=fr.filter(x=>x!==null);
   ok(q.length>0&&q.every(x=>x===q[0]),'the pop-up card does not travel with body.'+cls+at);
   fr=await film(p,TOP,'pagePopClose(true);',100);
   ok(fr[1]===null,'and it shuts in the same frame with body.'+cls+at);
   await p.evaluate(c=>{document.body.classList.remove(c);},cls); await go(p,'FIELD');
  }
  ok(!p.errs.length,'no script errors'+at+': '+p.errs.slice(0,3).join(' | '));
  await p.close();
  const r=await open(b,w,h,{reducedMotion:'reduce'});
  await go(r,'SUMMARY');
  ok(!anyMoved(await film(r,NUMS('#sumbody .fmla-p b'),SWITCH,300)),'no figure counts under reduced motion'+at);
  const f=await film(r,TOP,'PP.mem={}; pagePopOpen(true);',300); const q=f.filter(x=>x!==null);
  ok(q.length>0&&q.every(x=>x===q[0]),'the pop-up card does not travel under reduced motion'+at);
  await r.close();
 }
 await b.close();
 console.log('\n  '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})().catch(e=>{console.log('  FAIL '+e.message);process.exit(1);});
