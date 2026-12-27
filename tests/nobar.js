/* NO BOTTOM BAR. node tests/nobar.js
   22 December, the owner, on a bar at the foot of the Story page: "you have
   these pop-up messages like keep log, still listening, heard you, shit like
   that. I don't want any pop-ups there. So find a solution, get rid of it."
   After a status() of any kind, and after the storage line is raised, nothing
   new may float over the bottom half of the Story page. A failure marks the
   control it belongs to and its words open on a tap. The voice states ring the
   Talk button. ATUNED_FILE names another build. */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{ if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);} };
/* every drawn fixed box, not the page's own shell, whose foot is in the bottom half */
const floating=p=>p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{
  if(e.matches('.app,#bgaura'))return false;
  const cs=getComputedStyle(e); if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false;
  const r=e.getBoundingClientRect(); return r.width>2&&r.height>2&&r.bottom>innerHeight*0.75&&r.top<innerHeight;})
  .map(e=>e.id||e.className));
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 for(const [w,h] of [[1600,1000],[390,844]]){
  console.log('\n=== '+w+' ===');
  const ctx=await browser.newContext({viewport:{width:w,height:h}});
  await ctx.addInitScript(()=>{ try{Object.defineProperty(navigator,'storage',{value:{persist:()=>Promise.resolve(false),persisted:()=>Promise.resolve(false)}});}catch(e){} });
  const p=await ctx.newPage(); const err=[]; p.on('pageerror',e=>err.push(e.message));
  await p.goto(FILE,{waitUntil:'load'});
  await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000}).catch(()=>{});
  await p.waitForTimeout(800);
  await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open)obClose(); setTab(TAB.STORY); render(); status(''); });
  await p.waitForTimeout(500);
  const base=await floating(p);
  const added=async()=>(await floating(p)).filter(x=>!base.includes(x));
  for(const [m,k] of [['Saved.',''],['Heard you.',''],['Still listening, nothing heard yet. Press Talk again.',''],['Kept on your record.','ok']]){
   await p.evaluate(a=>status(a[0],a[1]||undefined),[m,k]); await p.waitForTimeout(150);
   const a=await added(); ok(!a.length,'nothing floats over the foot after "'+m+'": '+JSON.stringify(a));}
  const s=await p.evaluate(()=>{ const e=document.getElementById('status'), r=e.getBoundingClientRect();
   return {role:e.getAttribute('role'), w:r.width, h:r.height, text:e.textContent, log:MSG_LOG[MSG_LOG.length-1].msg,
    keep:!!document.getElementById('msgkeep'), btn:!!document.getElementById('msglogbtn')};});
  ok(s.role==='status'&&s.w<=1&&s.h<=1&&s.text&&s.log===s.text,'the live region is hidden, holds the words and the log has them: '+JSON.stringify(s));
  ok(!s.keep&&!s.btn,'no Keep and no Log button');
  /* a real failure, raised by a press */
  const sel=await p.evaluate(()=>document.getElementById('j3talk')&&document.getElementById('j3talk').getBoundingClientRect().width?'#j3talk':(document.getElementById('strtalk')?'#strtalk':'#profbtn'));
  await p.evaluate(sel=>{ const b=document.querySelector(sel); b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); status('Not saved, for the gate.','fail'); },sel);
  await p.waitForTimeout(400);
  const f=await p.evaluate(sel=>{ const m=document.getElementById('failmark'); if(!m)return null;
   const r=m.getBoundingClientRect(), a=document.querySelector(sel).getBoundingClientRect(), c=document.getElementById('failcard');
   return {w:r.width,h:r.height,near:Math.abs(r.left+22-a.right)<=30&&Math.abs(r.top+22-a.top)<=30,closed:c.hidden,label:m.getAttribute('aria-label')};},sel);
  ok(f&&f.w>=44&&f.h>=44&&f.w<=48&&f.near&&f.closed,'a failure is a small mark on its control '+sel+', words closed: '+JSON.stringify(f));
  ok(f&&/Not saved, for the gate\./.test(f.label),'and a screen reader reads the words off the mark');
  if(f){ await p.click('#failmark'); await p.waitForTimeout(150);
   const c=await p.evaluate(()=>{const c=document.getElementById('failcard'),r=c.getBoundingClientRect(); return {text:c.textContent,open:!c.hidden,in:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,w:r.width};});
   ok(c.open&&c.in&&c.w<=262&&/Not saved, for the gate\./.test(c.text),'a tap on the mark shows the words beside it, not a bar: '+JSON.stringify(c)); }
  await p.waitForTimeout(3400);
  ok(await p.evaluate(()=>!!document.getElementById('failmark')),'the mark holds after the live region empties');
  await p.evaluate(()=>status('Saved.'));
  ok(await p.evaluate(()=>!document.getElementById('failmark')),'and a later save clears it');
  /* the storage line */
  await p.evaluate(()=>{ setTab(TAB.FIELD); KEEP.line=null; keepShow('save'); }); await p.waitForTimeout(300);
  const k=await p.evaluate(()=>{const r=document.getElementById('keepline').getBoundingClientRect(); return {t:r.top,b:r.bottom,h:r.height};});
  ok(k.h>0&&k.b<h*0.5,'the storage line stands under the bar, not at the foot: '+JSON.stringify(k));
  const a2=await added(); ok(!a2.length,'and nothing floats over the foot with it up: '+JSON.stringify(a2));
  await p.evaluate(()=>keepHide());
  /* the voice states */
  const v=await p.evaluate(async()=>{ const wait=()=>new Promise(r=>setTimeout(r,350)), out={}, q=()=>document.querySelector('#j3talk,#strtalk,.st-glow');
   const get=()=>[...document.querySelectorAll('#j3talk,#strtalk,.st-glow')].map(e=>e.getAttribute('data-voice'))[0]||'';
   ST_LISTEN=true; await wait(); out.listening=get();
   VOICE_HEARD_UNTIL=Date.now()+600; await wait(); out.heard=get();
   VOICE_HEARD_UNTIL=0; SRC_CHAT.push({w:'src',mp:true,q:''}); await wait(); out.thinking=get(); SRC_CHAT.pop();
   ST_HUSH=true; await wait(); out.speaking=get(); ST_HUSH=false;
   document.body.classList.add('rm'); await wait(); const e=[...document.querySelectorAll('[data-voice]')][0];
   out.still=!e||getComputedStyle(e).animationName==='none'; ST_LISTEN=false; await wait(); out.idle=get(); return out;});
  ok(v.listening==='listening'&&v.heard==='listening'&&v.thinking==='thinking'&&v.speaking==='speaking'&&v.idle===''&&v.still,
   'the Talk control shows listening, thinking and speaking, and never that he was heard while he may be breathing, still under reduced motion: '+JSON.stringify(v));
  ok(!err.length,'no page errors: '+err.join(' | '));
  await ctx.close();}
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
