/* WHAT A WALK OF THE LIVE SITE AS A NEW PERSON FOUND, 27 December. Real Chromium, the network shut.
   One check each: the bank row beside "In your bank"; an older story says its day; no line of hope on the
   results and nothing under the button there; the empty side quest says what puts one there; the workshop
   rows are the owner's; a new person is not asked about past entries; and no film between the quiz and the
   sign up form. Run: node tests/walkfixes.js (ATUNED_FILE names the build). */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
const STORY='Yesterday my boss shouted at me in front of the whole team and my chest went tight. I felt ashamed and angry and said nothing.';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}); require('./net.js').guardBrowser(b);
 for(const [w,h] of [[1440,900],[390,844]]){
  const at=w+': ';
  const cx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600}), p=await cx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const up=async(u)=>{await p.goto(u,{waitUntil:'load'}); await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:90000}); await p.waitForTimeout(500);
   await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});};
  try{
  await up(FILE+'?dev=1');
  await p.evaluate(t=>{CURP.name='Zofia'; ST_TEXT=t; ST_PARSED=parseStory(t); stCommit(); compute(); saveYou(); pSave(); setTab(TAB.IMPRINTS);},STORY);
  await p.waitForTimeout(900);
  const bank=await p.evaluate(()=>({row:document.getElementById('stbn').textContent,pills:document.querySelectorAll('#imp .ip-ql').length,day:document.querySelectorAll('#imp .ip-day').length}));
  ok(bank.pills>0&&+bank.row===bank.pills,at+'the Bank row says as many as pressing it shows: '+JSON.stringify(bank));
  ok(bank.day===0,at+'today\'s story needs no day over it');
  const old=await p.evaluate(()=>{const e=CURP.story.entries[CURP.story.entries.length-1]; e.t=new Date(Date.now()-864e5).toISOString(); pSave(); impRender();
   return [...document.querySelectorAll('#imp .ip-day')].map(x=>x.textContent);});
  ok(old.join()==='Yesterday',at+'the next day it says Yesterday: '+JSON.stringify(old));
  /* the results card */
  await p.evaluate(()=>{for(let i=0;i<63;i++)iqAnswer(CURP,i,6); iqApply(CURP); compute(); pSave(); const ids=relQueueOf(4).map(n=>n.i); relPick(ids); relTicker(false); RUN.phase='run'; RUN.idx=RUN.plan.length-1; RUN.pass=3; RUN.halted=false; RUN.paused=true;
   relCoolDown(); RUN.settleAt=Date.now()-REL_SETTLE_S*1000-1; RUN.settled=false; relSecond();});
  await p.waitForTimeout(900);
  const res=await p.evaluate(()=>{const s=document.getElementById('relsc'),f=document.getElementById('relfoot');
   return {phase:RUN.phase,text:document.getElementById('rel').innerText,under:s&&f?Math.round(s.getBoundingClientRect().bottom-f.getBoundingClientRect().top):null,
    cq:[...document.querySelectorAll('#rel .rel-basev b')].map(e=>Math.round(e.getBoundingClientRect().bottom)),edge:s?Math.round(s.getBoundingClientRect().bottom):0};});
  ok(res.phase==='done'&&!/lighter and brighter/.test(res.text),at+'the results carry no line of hope');
  ok(res.under!==null&&res.under<=1,at+'the figures scroll above the button and never under it: '+res.under);
  ok(res.cq.length===2&&res.cq.every(y=>y<=res.edge-8),at+'the number before and after is whole on the first view, clear of the button: '+JSON.stringify([res.cq,res.edge]));
  await p.screenshot({path:path.join(process.env.WALK_SHOTS||require('os').tmpdir(),'walk-results-'+w+'.png')});
  /* the side quest before the main one is taken */
  const side=await p.evaluate(()=>{relClose(); return questNoneHTML('side');});
  ok(/Take the main quest first\./.test(side)&&!/after a release/.test(side),at+'an empty side quest says the main one comes first');
  /* the profile menu */
  const menu=async()=>p.evaluate(()=>{const m=document.getElementById('profmenu'); if(m)m.hidden=true; document.getElementById('profbtn').click();
   const x=document.getElementById('profmenu'); const r={log:!!x.querySelector('[data-pmlog]'),talk:!!x.querySelector('[data-pmtalk]')}; profMenuShut(); return r;});
  await p.evaluate(()=>{window.__dev=DEV_SKIP; DEV_SKIP=false;});
  const plain=await menu();
  ok(!plain.log&&!plain.talk,at+'Talk test and Message log are in nobody else\'s menu: '+JSON.stringify(plain));
  await p.evaluate(()=>planOwnerSet(true));
  const owner=await menu();
  ok(owner.log&&owner.talk,at+'the owner keeps both: '+JSON.stringify(owner));
  /* the sign up card */
  const past=await p.evaluate(()=>{LOGIN.signup=true; const a=/loginpast/.test(loginCard()); const keep=CURP.story.entries; CURP.story.entries=[]; const n=/loginpast/.test(loginCard()); CURP.story.entries=keep; LOGIN.signup=false; return [a,n];});
  ok(past[0]===true&&past[1]===false,at+'only somebody with entries is asked about past entries: '+JSON.stringify(past));
  /* the film */
  const link=await p.evaluate(async()=>{const rec=blankProfile('Your reading'); const raw=new TextEncoder().encode(JSON.stringify(rec));
   const buf=await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(); return linkWrap(new Uint8Array(buf));});
  const fresh=async(hash)=>{const c2=await b.newContext({viewport:{width:w,height:h}}), q=await c2.newPage(); q.on('pageerror',e=>errs.push(e.message));
   await q.goto(FILE+hash,{waitUntil:'load'}); await q.waitForFunction(()=>window.ATU_INTRO&&ATU_INTRO.state!=='loading',null,{timeout:90000}); await q.waitForTimeout(400);
   const r=await q.evaluate(()=>({state:ATU_INTRO.state,sheet:!!document.getElementById('boot'),form:!!document.getElementById('loginform')})); await c2.close(); return r;};
  const first=await fresh('');
  ok(first.state==='wait',at+'an ordinary first visit still opens on the film: '+JSON.stringify(first));
  const arrive=await fresh('#r='+link);
  ok(arrive.state==='done'&&!arrive.sheet&&arrive.form,at+'arriving from the quiz goes straight to the form: '+JSON.stringify(arrive));
  }catch(e){F++;console.log('  FAIL  '+at+'threw '+e.message.slice(0,300));}
  ok(errs.length===0,at+'no page error '+errs.slice(0,2).join(' | '));
  await cx.close();
 }
 await b.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
