/* HOW A RELEASE ENDS, 25 December. Four of the alpha must fixes, read off the
   page: Escape in the middle of the list ended the session with no question;
   the rest had no way on but closing, so its results were never seen; the
   results counted lines two and three ways; and what the run changed sat under
   eight sections. Run: node tests/relends.js (ATUNED_FILE names the build; red
   on 2198ae458). */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SH=process.argv.indexOf('--shots')>0?process.argv[process.argv.indexOf('--shots')+1]:null;
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}); require('./net.js').guardBrowser(b);
 for(const [w,h] of [[1600,1000],[390,844]]){
  const cx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600}), p=await cx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const at=w+': ', shot=n=>SH?p.screenshot({path:path.join(SH,'end-'+n+'-'+w+'.png')}):null;
  try{
  await p.goto(FILE,{waitUntil:'load'}); await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000}); await p.waitForTimeout(500);
  await p.evaluate(t=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
   CURP.name='Lance'; ST_TEXT=t; ST_PARSED=parseStory(t); stCommit(); compute(); saveYou(); pSave(); setTab(TAB.IMPRINTS);},
   'I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.');
  const start=async(n,idx,pass)=>{await p.evaluate(n=>{if(RUN.open)relClose(); relOpen(W.filter(x=>x.cf&&x.sq>=1).sort((a,b)=>b.sq-a.sq).slice(0,n).map(x=>x.i)); relStart();},n); await p.waitForTimeout(200);
   await p.evaluate(a=>{clearTimeout(RUN.timer); RUN.phase='run'; RUN.idx=a[0]; RUN.pass=a[1]; relStep();},[idx,pass]); await p.waitForTimeout(200);};
  const st=()=>p.evaluate(()=>{const q=document.getElementById('relendq'); return {ph:RUN.phase,open:RUN.open,paused:!!RUN.paused,u:CURP.meter.unique.length,q:q?q.textContent:null,
   fit:q?[].every.call(q.querySelectorAll('button'),e=>{const r=e.getBoundingClientRect(),c=e.closest('.rel-card').getBoundingClientRect();return r.height>=44&&r.left>=c.left&&r.right<=c.right&&r.bottom<=c.bottom-8;}):null,
   pill:(()=>{const e=document.getElementById('relstop')||document.getElementById('relqrstop');return e?e.getBoundingClientRect().height>0:null;})(),foc:document.activeElement&&document.activeElement.id};});
  /* 0. the repeat mark stands clear of the words, on every line it is drawn on */
  await start(2,3,0); const rp=[]; for(let k=0;k<5;k++){rp.push(await p.evaluate(()=>{const e=document.querySelector('#rel .rel-cr-i[data-d="0"]'); if(!e)return null; const m=e.querySelector('.rel-cr-m'),t=e.querySelector('.rel-cr-t'); if(!m||!t)return null; const q=m.getBoundingClientRect(),g=document.createRange(); g.selectNodeContents(t);
    return {on:[].some.call(g.getClientRects(),r=>r.width&&r.left<q.right-1&&r.right>q.left+1&&r.top<q.bottom-3&&r.bottom>q.top+3),w:m.offsetWidth,say:t.textContent.trim().slice(0,40),in:q.bottom<=(document.getElementById('relft')||{getBoundingClientRect(){return {top:9999};}}).getBoundingClientRect().top};})); await p.evaluate(()=>{clearTimeout(RUN.timer); relAdvance();}); await p.waitForTimeout(350);}
  await shot('repeat'); const seenR=rp.filter(Boolean); ok(seenR.length>0&&seenR.every(x=>!x.on&&x.w>=44&&x.in),at+'the repeat mark covers no word of the line and stays above the clocks '+JSON.stringify(seenR));
  /* 1. Escape asks, on the opening breath as on the list */
  await p.evaluate(n=>{if(RUN.open)relClose(); relOpen(W.filter(x=>x.cf&&x.sq>=1).sort((a,b)=>b.sq-a.sq).slice(0,n).map(x=>x.i)); relStart();},2); await p.waitForTimeout(300);
  await p.keyboard.press('Escape'); await p.waitForTimeout(150); const o1=await st(); await shot('ask-opening');
  ok(o1.ph==='opening'&&o1.open&&o1.paused&&o1.q==='End this release?Keep goingEnd session'&&o1.fit&&o1.pill===false,at+'Escape on the opening breath asks and closes nothing '+JSON.stringify(o1));
  await p.keyboard.press('Escape'); await p.waitForTimeout(150); const o2=await st();
  ok(o2.ph==='opening'&&o2.open&&!o2.paused&&o2.q===null,at+'Escape again carries on with the opening '+JSON.stringify(o2));
  await p.keyboard.press('Escape'); await p.waitForTimeout(100); await p.evaluate(()=>{const e=document.getElementById('relendyes'); if(e)e.click();}); await p.waitForTimeout(400); const o3=await st();
  ok(!o3.open&&o3.u===o1.u,at+'End session on the opening closes it and charges nothing '+JSON.stringify(o3));
  await start(2,3,1); const u0=(await st()).u;
  await p.keyboard.press('Escape'); await p.waitForTimeout(150); const a1=await st(); await shot('ask');
  ok(a1.ph==='run'&&a1.open&&a1.paused&&a1.u===u0,at+'Escape in the middle of the list ends nothing and charges nothing, the line is paused '+JSON.stringify(a1));
  ok(a1.q==='End this release?Keep goingEnd session'&&a1.fit&&a1.pill===false&&a1.foc==='relendno',at+'the card asks, both answers a finger\'s size and whole, Keep going holding the focus '+JSON.stringify([a1.q,a1.fit,a1.pill,a1.foc]));
  await p.keyboard.press('Escape'); await p.waitForTimeout(150); const a2=await st();
  ok(a2.ph==='run'&&!a2.paused&&a2.q===null&&a2.pill===true,at+'Escape again carries on '+JSON.stringify(a2));
  await p.evaluate(()=>{const e=document.getElementById('relpause'); if(e&&!RUN.paused)e.click();}); await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  await p.evaluate(()=>{const e=document.getElementById('relendno'); if(e)e.click();}); await p.waitForTimeout(100); const a3=await st();
  ok(a3.ph==='run'&&a3.paused&&a3.q===null,at+'a run the person had paused stays paused after Keep going');
  await p.keyboard.press('Escape'); await p.waitForTimeout(100); await p.evaluate(()=>{const e=document.getElementById('relendyes'); if(e)e.click();}); await p.waitForTimeout(400); const a4=await st();
  ok(a4.ph==='done'&&a4.u>u0,at+'End session ends it and keeps what was reached');
  /* 2. the rest, and 3. one count */
  const r1=await p.evaluate(()=>{const e=document.getElementById('relrest'); const r=e&&e.getBoundingClientRect(); return {rest:relResting(),t:e&&e.textContent,h:r&&r.height,cl:RUN.tally.said+RUN.tally.put,all:RUN.tally.of+RUN.tally.putOf,say:COOLING[0]};});
  await shot('rest');
  const br=await p.evaluate(()=>{const e=document.querySelector('#rel .rel-sd'); if(!e)return null; const c=getComputedStyle(e,'::before'); return {n:c.animationName,d:c.animationDuration,t:c.animationDirection};});
  await p.emulateMedia({reducedMotion:'reduce'}); const br2=await p.evaluate(()=>{const e=document.querySelector('#rel .rel-sd'); return e?getComputedStyle(e,'::before').animationName:null;}); await p.emulateMedia({reducedMotion:'no-preference'});
  ok(br&&br.n==='relRest'&&br.d==='5s'&&br.t==='alternate'&&br2==='none',at+'the rest breathes, five seconds each way, and stands still for reduced motion '+JSON.stringify([br,br2]));
  ok(r1.rest&&r1.t==='Skip the rest'&&r1.h>=44,at+'the rest offers Skip '+JSON.stringify(r1));
  if(r1.t)await p.click('#relrest'); await p.waitForTimeout(300); await shot('results-early');
  const r2=await p.evaluate(()=>{const q=s=>{const e=document.querySelector('#rel '+s);return e?e.textContent:'';}; return {ph:document.querySelector('#rel .rel-card')&&document.querySelector('#rel .rel-card').getAttribute('data-ph'),
   hero:q('.rel-hero'),note:q('#relendnote'),open:RUN.open,co:(CURP.relhit&&JSON.stringify(CURP.relhit).match(/"cooldown":"(\w+)"/)||[])[1]};});
  ok(r2.open&&r2.ph==='done'&&/^You released \d+ lines?\.$/.test(r2.hero),at+'and Skip shows the results, not the page behind '+JSON.stringify(r2));
  ok(r2.co==='skipped',at+'the session says its rest was skipped: '+r2.co);
  const N=r1.cl;
  ok(new RegExp('released '+N+' line').test(r2.hero)&&new RegExp('early\\. '+N+' of '+r1.all+' lines were said').test(r2.note)&&new RegExp('The other '+(r1.all-N)+' line').test(r2.note)&&new RegExp('released '+N+' line').test(r1.say||''),
   at+'the closing, the heading and the note under it say one number, '+N+' of '+r1.all+': '+JSON.stringify([r1.say,r2.hero,r2.note]));
  /* 4. what moved, first */
  const mv=()=>p.evaluate(()=>{const c=document.getElementById('relsc').getBoundingClientRect(); return [].map.call(document.querySelectorAll('#rel .rel-relr'),(e,i)=>{const m=e.querySelector('.rel-relmv'),r=e.getBoundingClientRect(),x=RUN.log[i];
   return {t:m&&m.textContent,want:fmtPct('weight',x.sq0)+' \u2192 '+fmtPct('weight',x.sq1),moved:fmtPct('weight',x.sq0)!==fmtPct('weight',x.sq1),seen:r.top>=c.top&&r.bottom<=c.bottom+1,fits:e.scrollWidth<=e.clientWidth+1&&r.left>=c.left&&r.right<=c.right&&![].some.call(document.querySelectorAll('#rel .rel-rl'),l=>{const q=l.getBoundingClientRect();return q.width&&q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top;})};});});
  await start(2,0,0); await p.evaluate(()=>{clearTimeout(RUN.timer); RUN.idx=RUN.plan.length-1; RUN.pass=RUN.dose-1; relAdvance();}); await p.waitForTimeout(400);
  const full=await p.evaluate(()=>({say:COOLING[0],n:RUN.tally.said+RUN.tally.put})); const heard=await p.evaluate(()=>{const k=[],s=sfx; sfx=function(n){k.push(n);return true;}; RUN.settleAt-=REL_SETTLE_S*1000; relSecond(); sfx=s; return k;}); await p.waitForTimeout(300); await shot('results');
  ok(heard.join()==='time',at+'the rest runs out on the soft swell and not a knock: '+heard);
  const m=await mv();
  ok(m.length>0&&m.some(x=>x.moved)&&m.every(x=>x.moved?x.t===x.want:!x.t),at+'each address released says what it weighed before and now, off the record '+JSON.stringify(m.map(x=>x.t)));
  ok(m.length>0&&m[0].seen&&m.every(x=>x.fits),at+'on the first screen of the results, before any scrolling, whole and clear of the bars');
  ok(new RegExp('release: '+full.n+' lines').test(full.say),at+'a finished run\'s closing counts the same lines as its results: '+full.say);
  const left=await p.evaluate(()=>{const t=()=>document.querySelector('#rel .rel-card').textContent, o={ans:compute().answered,off:/left to give you|points more in it/.test(t()),exp:/Expression/.test(t()),bar:!!document.querySelector('#rel .fmla'),sig:!!document.getElementById('relrsahs'),mv:RUN.ahs0&&RUN.ahs1?ahsMove(RUN.ahs0,RUN.ahs1):null};
   if(RUN.ahs0){const k=RUN.ahs1; RUN.ahs1=Object.assign({},RUN.ahs0); relRender(); o.flat=!!document.getElementById('relrsahs'); RUN.ahs1=Object.assign({},RUN.ahs0,{hz:RUN.ahs0.hz+5}); relRender(); o.five=!!document.getElementById('relrsahs'); RUN.ahs1=k; relRender();} return o;});
  /* the line about Expression is gone since 25 December (56e0f6377), and the three part bar that replaced it is not drawn until there is something to read */
  ok(left.ans===0&&!left.bar&&!left.exp&&!left.off,at+'with no law answered the results name no points left to give '+JSON.stringify(left));
  ok(left.flat!==true&&left.five!==false&&left.sig===(left.mv!=null),at+'a signature that did not move is left out, and one that did is shown');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok((await st()).open===false,at+'on the results Escape leaves, as it did');
  /* 5. a Quick release ends on the same results */
  await p.evaluate(()=>{setTab(TAB.QUICK); REL_REVIEWED_CLOCK={set:fn=>setTimeout(fn,30),clear:t=>clearTimeout(t)};}); await p.fill('#qpg-text','I keep bracing for the worst when my boss calls'); await p.click('#qpg-go');
  await p.waitForSelector('#relqrgo',{timeout:30000}); await p.click('#relqrgo');
  await p.waitForFunction(()=>{const r=document.querySelector('#relqr [aria-current="true"]'); return r&&+(r.getAttribute('data-relh')||'0:0').split(':')[0]>=1;},null,{timeout:60000});
  await p.keyboard.press('Escape'); await p.waitForTimeout(300); const q1=await st(); await shot('quick-ask');
  ok(q1.open&&q1.q&&q1.fit&&await p.evaluate(()=>!!(REL_REVIEWED_VIEW&&!REL_REVIEWED_VIEW.ended)),at+'Escape asks in a Quick release too '+JSON.stringify(q1));
  await p.evaluate(()=>{const e=document.getElementById('relendno'); if(e)e.click();});
  await p.waitForFunction(()=>!!document.getElementById('relqrdone'),null,{timeout:90000}); await p.waitForTimeout(500);
  const calm=await p.evaluate(()=>{const c=document.querySelector('#rel .rel-card'), e=document.querySelector('.rel-qrend'), l=document.getElementById('relft'); return {t:c.textContent,say:(e&&e.textContent)||'',rule:l?getComputedStyle(l,'::before').display:'none'};});
  ok(/Saved to your record\./.test(calm.say)&&!/charged|allowance/.test(calm.t)&&calm.rule==='none',at+'the rest after a Quick release says it is saved, speaks of no charge, and has no rule across it '+JSON.stringify([calm.say,calm.rule]));
  const before=await p.evaluate(()=>({n:CURP.meter.qr.runs.length,u:CURP.meter.unique.length})); const heardQ=await p.evaluate(()=>{const k=[],s=sfx; sfx=function(n){k.push(n);return true;}; RUN.settleAt-=REL_SETTLE_S*1000; relReviewedRestTick(REL_REVIEWED_VIEW); sfx=s; return k;}); await p.waitForTimeout(400); await shot('quick-results');
  ok(heardQ.join()==='time',at+'and so does the rest after a Quick release: '+heardQ);
  const q2=await p.evaluate(()=>({ph:(document.querySelector('#rel .rel-card')||{getAttribute(){}}).getAttribute('data-ph'),hero:(document.querySelector('#rel .rel-hero')||{}).textContent,n:RUN.tally&&RUN.tally.said+RUN.tally.put,rows:document.querySelectorAll('#rel .rel-relmv').length,ask:!!document.querySelector('#relask .seg'),runs:CURP.meter.qr.runs.length,u:CURP.meter.unique.length}));
  ok(await p.evaluate(()=>{const e=document.querySelector('#rel .rel-chg'); return !!e&&new RegExp('^'+RUN.meter.added+' new lines? charged to your allowance\\.$').test(e.textContent);}),at+'and the results say what it charged');
  ok(q2.ph==='done'&&q2.hero==='Congratulations! You released '+q2.n+' lines.'&&q2.rows>0&&q2.ask,at+'a finished Quick release shows the same results '+JSON.stringify(q2));
  ok(q2.runs===before.n&&q2.u===before.u,at+'and nothing is charged by looking');
  if(await p.$('#relclose'))await p.click('#relclose'); ok((await st()).open===false,at+'and the way back closes it');
  ok(errs.length===0,at+'no page errors '+errs.join(' | '));
  }catch(e){ok(false,at+String(e.message).split('\n')[0]);}
  await cx.close();}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
