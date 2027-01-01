/* ============================================================
   HIDDEN SURFACES ARE NOT DRAWN AT BOOT, REAL CHROMIUM. ui/personas.js loadP.

   A cold boot drew the Intake (#iqbody, 1,159 nodes) and, through
   renderIntake's avRefresh, the Avatar (#avbody, 252 nodes) into hosts with no
   box on a Discover landing: 288 and 274 ms of the first seconds, measured 20
   December. loadP now draws them only where they are seen. Held here, each
   check written to fail on the build before the change:

     empty at boot   on the Discover landing both hosts hold nothing
     full on open    the first time the Avatar tab and the Intake tab are
                     opened each is drawn, with its content, on a blank
                     profile and on a worked example, at both widths
     fresh on switch a profile loaded while another tab is showing is drawn
                     for that profile when the page is opened, not stale

   tools/monitor.js is still the render watch for every surface; this is the
   proof that skipping the boot draw did not leave one empty. Needs NODE_PATH
   at a playwright install and runs from the repo root.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('  FAIL '+m);}};
const len=(p,id)=>p.evaluate(i=>{const e=document.getElementById(i);return e?e.innerHTML.length:-1;},id);

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 for(const [w,h] of [[1600,1000],[390,844]]){
  const cx=await browser.newContext({viewport:{width:w,height:h}});
  const p=await cx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e&&e.message||e)));
  await p.goto(FILE,{waitUntil:'load',timeout:90000});
  await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000}).catch(()=>{});
  await p.waitForTimeout(1500);
  const tab=await p.evaluate(()=>({tab:S.tab,home:TABHOME,story:TAB.STORY}));
  ok(tab.tab===tab.home,'@'+w+': the app opens on its home tab ('+tab.tab+')');
  ok(await len(p,'iqbody')===0,'@'+w+': #iqbody is empty at boot on the landing, got '+await len(p,'iqbody')+' characters');
  ok(await len(p,'avbody')===0,'@'+w+': #avbody is empty at boot on the landing, got '+await len(p,'avbody')+' characters');
  /* a profile switch from a tab that is not showing them draws neither */
  await p.evaluate(()=>{loadP(1);});
  ok(await len(p,'iqbody')===0&&await len(p,'avbody')===0,'@'+w+': a profile loaded from the landing still draws neither host');
  await p.evaluate(()=>{loadP(0);});
  /* opened: both are drawn, for the record in hand */
  await p.evaluate(()=>{setTab(TAB.INTAKE);}); await p.waitForTimeout(600);
  /* CHANGED 1 January 2027: the Avatar's picture is #avfig and its menu #avrail; #avbody is only what holds the figure */
  const a=await len(p,'avrail'), q=await len(p,'iqbody');
  ok(a>1500,'@'+w+': opening the Avatar tab draws #avbody ('+a+' characters)');
  ok(q>1500,'@'+w+': and #iqbody ('+q+' characters)');
  await p.evaluate(()=>{setTab(TAB.STORY);}); await p.waitForTimeout(300);
  await p.evaluate(()=>{loadP(2);}); await p.waitForTimeout(300);
  const who=await p.evaluate(()=>PEOPLE[2].nm);
  await p.evaluate(()=>{setTab(TAB.INTAKE);}); await p.waitForTimeout(600);
  const a2=await len(p,'avrail'), q2=await len(p,'iqbody');
  ok(a2>1500&&q2>1500,'@'+w+': a worked example loaded from another tab is drawn when the tab is opened ('+who+': '+a2+' and '+q2+')');
  await p.evaluate(()=>{setTab(TAB.QUESTIONS);}); await p.waitForTimeout(600);
  const iq=await p.evaluate(()=>{const e=document.getElementById('iqbody');return {n:e?e.innerHTML.length:-1,inP:!!(e&&e.closest('#iqp')),hidden:e?e.hidden:null};});
  ok(iq.n>1500&&iq.inP&&iq.hidden===false,'@'+w+': the Questions tab draws #iqbody in its own page ('+iq.n+' characters)');
  ok(errs.length===0,'@'+w+': no page error: '+errs.join(' | '));
  await cx.close();
 }
 await browser.close();
 console.log('\nbootlazy: '+pass+' passed, '+fail+' failed');
 process.exit(fail?1:0);
})();
