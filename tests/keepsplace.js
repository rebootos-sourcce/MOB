/* A RELOAD KEEPS WHAT A PERSON WAS IN THE MIDDLE OF, 25 December. Two of the
   alpha must fixes: the picks on the Imprints page were memory only, so a
   reload put the three seeded ones back over the person's own; and a Quick
   release was lost whole, the words in the box before it and every line said
   once it was running. Real Chromium, the real page, real reloads and Back.
   Run: node tests/keepsplace.js (ATUNED_FILE names the build; red on
   2198ae458, which keeps neither). */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}); require('./net.js').guardBrowser(b);
 for(const [w,h] of [[1600,1000],[390,844]]){
  const cx=await b.newContext({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600}), p=await cx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const at=w+': ';
  const up=async()=>{await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000}); await p.waitForTimeout(500);
   await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});};
  try{
  await p.goto(FILE,{waitUntil:'load'}); await up();
  await p.evaluate(t=>{CURP.name='Lance'; ST_TEXT=t; ST_PARSED=parseStory(t); stCommit(); compute(); saveYou(); pSave(); setTab(TAB.IMPRINTS);},
   'I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight.');
  await p.waitForTimeout(400);
  /* a story just written is asked about and seeds nothing, so the page is opened on the next visit */
  await p.reload({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.IMPRINTS)); await p.waitForTimeout(300);
  /* the person's own picks: every seeded one off, two others on */
  const want=await p.evaluate(()=>{const seeded=Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number);
   const other=W.filter(n=>n.cf&&n.sq>0&&!seeded.includes(n.i)).sort((a,b)=>b.sq-a.sq).slice(0,2).map(n=>n.i);
   seeded.forEach(i=>{IMP_PICK[i]=false;}); other.forEach(i=>{IMP_PICK[i]=true;}); impRender(); return {seeded,other};});
  const picks=()=>p.evaluate(()=>Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]).map(Number).sort((a,b)=>a-b));
  ok(want.seeded.length>0&&want.other.length===2,at+'the page opens on seeded picks and the person makes two of their own '+JSON.stringify(want));
  await p.reload({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.IMPRINTS)); await p.waitForTimeout(300);
  const back=await picks();
  ok(JSON.stringify(back)===JSON.stringify(want.other.slice().sort((a,b)=>a-b)),at+'a reload brings back the two they made and not the seeded ones '+JSON.stringify(back));
  await p.goto('about:blank'); await p.goBack({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.IMPRINTS)); await p.waitForTimeout(300);
  ok(JSON.stringify(await picks())===JSON.stringify(back),at+'and so does leaving the page and pressing Back');
  await p.evaluate(()=>{Object.keys(IMP_PICK).forEach(k=>{IMP_PICK[k]=false;}); impRender();});
  await p.reload({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.IMPRINTS)); await p.waitForTimeout(300);
  ok((await picks()).length===0,at+'taking every pick off is kept too, and nothing is picked for them again');
  const leak=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.indexOf('source.picks.')===0).map(k=>localStorage.getItem(k)));
  ok(leak.length===1&&/^\[[\d,]*\]$/.test(leak[0]),at+'what is kept is address numbers and never a word '+JSON.stringify(leak));
  const ex=await p.evaluate(()=>{const n=Object.keys(localStorage).filter(k=>k.indexOf('source.picks.')===0).length;
   loadP(PEOPLE.findIndex((x,i)=>i>0)); setTab(TAB.IMPRINTS); const m=Object.keys(localStorage).filter(k=>k.indexOf('source.picks.')===0).length; loadP(0); return [n,m];});
  ok(ex[0]===1&&ex[1]===1,at+'a worked example keeps no picks '+JSON.stringify(ex));

  /* the words in the Quick box */
  const SAID='I keep bracing for the worst when my boss calls';
  await p.evaluate(()=>setTab(TAB.QUICK)); await p.fill('#qpg-text',SAID);
  await p.reload({waitUntil:'load'}); await up(); await p.evaluate(()=>setTab(TAB.QUICK)); await p.waitForTimeout(300);
  ok(await p.inputValue('#qpg-text')===SAID,at+'the words typed for a Quick release are still in the box after a reload');
  /* and the run they start */
  if(await p.inputValue('#qpg-text')!==SAID)await p.fill('#qpg-text',SAID);
  await p.evaluate(()=>{REL_REVIEWED_CLOCK={set:fn=>setTimeout(fn,60),clear:t=>clearTimeout(t)};});
  const u0=await p.evaluate(()=>({u:CURP.meter.unique.length,r:rcptOf(CURP.id,false).length}));
  await p.click('#qpg-go'); await p.waitForSelector('#relqrgo',{timeout:30000}); await p.click('#relqrgo');
  await p.waitForFunction(()=>{const r=document.querySelector('#relqr [aria-current="true"]'); return r&&+(r.getAttribute('data-relh')||'0:0').split(':')[0]>=3;},null,{timeout:60000});
  /* the sentence is a confirmation and clears itself, so it is caught as it is said */
  await p.addInitScript(()=>{window.__say=''; new MutationObserver(()=>{const e=document.getElementById('status'),t=e&&e.textContent; if(t&&/Quick Release stopped/.test(t))window.__say=t;}).observe(document,{childList:true,subtree:true,characterData:true});});
  await p.reload({waitUntil:'load'}); await up();
  const after=await p.evaluate(()=>({u:CURP.meter.unique.length,r:rcptOf(CURP.id,false).slice(-1)[0]||null,n:rcptOf(CURP.id,false).length,say:window.__say||(document.getElementById('status')||{}).textContent||'',
   disk:JSON.parse(localStorage.getItem(PKEY)).filter(x=>x.id===CURP.id)[0].meter.unique.length}));
  const got=after.u-u0.u;
  ok(got>=3&&after.disk===after.u&&after.n===u0.r+1&&after.r&&after.r.origin==='quick'&&after.r.halted===true&&after.r.lines===got,
   at+'a Quick release cut off by a reload keeps the '+got+' lines it reached, once, on the record and as a stopped run '+JSON.stringify({got,n:after.n-u0.r,r:after.r&&{o:after.r.origin,h:after.r.halted,l:after.r.lines}}));
  ok(/Your last Quick Release stopped before its end\. The \d+ of \d+ lines you reached are on your record/.test(after.say),at+'and says so: '+after.say.slice(0,150));
  await p.reload({waitUntil:'load'}); await up();
  const twice=await p.evaluate(()=>({u:CURP.meter.unique.length,n:rcptOf(CURP.id,false).length}));
  ok(twice.u===after.u&&twice.n===after.n,at+'a second reload charges nothing again');
  ok(errs.length===0,at+'no page errors '+errs.join(' | '));
  }catch(e){ok(false,at+String(e.message).split('\n')[0]);}
  await cx.close();}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
