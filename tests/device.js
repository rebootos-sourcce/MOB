/* ============================================================
   DEVICE SETTINGS ON A WORKED EXAMPLE, GATED. node tests/device.js

   2 October. The sound switch and the Practitioner switch were written onto
   the profile with uiSet, which saves the profile, so on a worked example
   the save was refused and "Nothing saved on a worked example." flashed.
   For Practitioner the switch slid on, the menu stayed shut and nothing
   opened. Both are the browser's settings now (devGet and devSet in the
   engine, one key in the bound store). Held here in the person's terms, on a
   worked example:

     1  flip Practitioner mode: no message about saving, the switch reads on,
        the Practitioner section is in the bar, it opens, and its Clients tab
        (TAB.PRACTITIONER's own bar label, core.js) is the surface that opens,
        with a real client already standing open in the centre.
     2  the profile itself was not written.
     3  a reload keeps it.
     4  a browser that will not keep the setting is told so, and the door
        still opens for this visit.

   Checked against the build from before the change, where step 1 fails.
   Called from tests/functional.js, and runnable alone.

   Round [Phase 1] moved what step 1 checks inside #prac. Before the rebuild
   the centre panel printed the word "Clients" itself, so the host check
   below matched that text directly. After the rebuild #prac holds only the
   open client's own name and their body map (practitioner.js, pracCentreHtml):
   "Clients" now lives on the tab bar label and the left rail heading only,
   never inside #prac, so matching /Clients/ against the host's own text is
   checking a surface that no longer carries that word and failed for that
   reason, not because anything broke. The host check now asks what #prac is
   actually for: a real client auto opened with a name in its heading, per
   pracAutoOpen, rather than the empty "Open a client to read it here" state.
   ============================================================ */
const path=require('path');

async function deviceGate(browser,FILE,ok,booted){
 console.log('\n=== a device setting works on a worked example ===');
 const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
 const pg=await ctx.newPage(); const err=[]; pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
 const a=await pg.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms)), o={}, $q=s=>document.querySelector(s);
  loadP(1); o.example=S.who!==0; o.name=CURP.name;
  ACC_OPEN='account'; setTab(TAB.SETTINGS); renderAccount(); await wait(250);
  const sw=$q('#acprac'); o.has=!!sw; if(!sw)return o;
  o.before=sw.getAttribute('aria-checked');
  o.profBefore=JSON.stringify(CURP.ui);
  sw.click(); await wait(300);
  o.after=$q('#acprac').getAttribute('aria-checked');
  o.line=(document.getElementById('status')||{}).textContent||'';
  o.kind=(document.getElementById('status')||{}).getAttribute('data-kind');
  o.profAfter=JSON.stringify(CURP.ui);
  o.dev=devGet('practitioner');
  const door=$q('#secbar .secb[data-sec="practitioner"]');
  o.door=!!door&&getComputedStyle(door).display!=='none';
  if(door){ door.click(); await wait(350); }
  o.tab=S.tab===TAB.PRACTITIONER;
  const ct=$q('#tabbar .tabtop[data-tabk="'+TAB.PRACTITIONER+'"]');
  o.clients=!!ct&&!!ct.offsetParent&&/Clients/.test(ct.textContent);
  const host=$q('#prac'); /* CHANGED 25 December: the name heads the right rail now */
  const h2=host&&$q('#prrail .pr-head .ins-nm');
  o.host=!!host&&host.getBoundingClientRect().height>200&&!!h2
   &&h2.textContent.trim().length>0&&h2.textContent.trim()!=='Open a client to read it here';
  return o;});
 ok(a.example&&a.has&&a.before==='false'&&a.after==='true'&&!/Nothing saved/.test(a.line)&&a.kind!=='fail',
  'on '+a.name+', a worked example, flipping Practitioner mode reads on and says nothing about saving, '+JSON.stringify({before:a.before,after:a.after,line:a.line,kind:a.kind}));
 ok(a.door&&a.tab&&a.clients&&a.host,
  'and the Practitioner section is in the bar, opens, its Clients tab is the surface that opens, and a real client stands open in the centre, '+JSON.stringify({door:a.door,tab:a.tab,clients:a.clients,host:a.host}));
 ok(a.dev===true&&a.profBefore===a.profAfter,'the setting is in the device store and the profile was not written, '+JSON.stringify({dev:a.dev,same:a.profBefore===a.profAfter}));
 /* the setting has left the page before the reload, tests/persist.js */
 ok(await require('./persist.js').persisted(pg,()=>{try{return JSON.parse(localStorage.getItem('source.profiles.device')||'{}').practitioner===true;}catch(e){return false;}}),
  'the setting reached the browser before the reload');
 await pg.reload({waitUntil:'load'}); await booted(pg);
 const k=await pg.evaluate(()=>({on:pracOn(), door:getComputedStyle(document.querySelector('#secbar .secb[data-sec="practitioner"]')).display!=='none'}));
 ok(k.on&&k.door,'and a reload keeps it, '+JSON.stringify(k));
 const bad=await pg.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  loadP(1); var keep=Storage.prototype.setItem; Storage.prototype.setItem=function(){ throw new Error('QuotaExceededError'); };
  var r=pracSwitch(false); Storage.prototype.setItem=keep; await wait(150);
  var st=document.getElementById('status');
  return {r:r, on:pracOn(), line:st.textContent, kind:st.getAttribute('data-kind'),
   door:getComputedStyle(document.querySelector('#secbar .secb[data-sec="practitioner"]')).display};});
 ok(bad.r===false&&bad.on===false&&bad.kind==='fail'&&/this visit only/.test(bad.line)&&bad.door==='none',
  'a browser that will not keep it is told so, and the door still does what was asked, '+JSON.stringify(bad));
 /* THE STORE, 29 December: practitioner mode's pattern, a switch in the menu,
    a row under it only while on, and the plan cards Billing draws */
 const sh=await pg.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms)), $q=s=>document.querySelector(s), o={};
  const line=()=>document.getElementById('status').textContent;
  const cards=r=>Array.prototype.map.call(document.querySelectorAll(r+' .pt-row'),
   c=>c.querySelector('.pt-nm').textContent+'|'+c.querySelector('.pt-pr').textContent+'|'+c.querySelector('.pt-li').textContent);
  devSet('store',false); SHOP.session=null; profMenuShut(); profMenu();
  o.off=$q('#profmenu [data-pmshop]').getAttribute('aria-checked'); o.noRow=!$q('#profmenu [data-pmstore]');
  o.profBefore=JSON.stringify(CURP.ui);
  $q('#profmenu [data-pmshop]').click(); await wait(150);
  o.on=$q('#profmenu [data-pmshop]').getAttribute('aria-checked'); o.row=!!$q('#profmenu [data-pmstore]');
  o.saidOn=line(); o.dev=devGet('store'); o.same=o.profBefore===JSON.stringify(CURP.ui); delete o.profBefore;
  $q('#profmenu [data-pmstore]').click(); await wait(350);
  const h=$q('#shop'); o.open=!!h&&h.getAttribute('role')==='dialog'&&$q('#profmenu').hidden;
  if(h){ const b=h.querySelector('.shop-card').getBoundingClientRect();
   o.square=innerWidth>760?Math.abs(b.width-b.height)<1:b.width<=innerWidth;
   o.inside=b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight+1;
   /* nothing a card holds pokes out of it */
   o.held=Array.prototype.every.call(h.querySelectorAll('.pt-row'),r=>{const c=r.getBoundingClientRect();
    return Array.prototype.every.call(r.querySelectorAll('.pt-pr b,.pt-pr em,.pt-pr span:not(.pt-vh),li,.pt-go .btn'),
     x=>{const q=x.getBoundingClientRect(); return q.left>=c.left-1&&q.right<=c.right+1;});}); }
  const shop=cards('#shop'); o.n=shop.length;
  shopShut(); planTiersOpen(); await wait(400);
  o.cardsSame=shop.length>0&&JSON.stringify(shop)===JSON.stringify(cards('#plantiers'));
  shopOpen(); await wait(250);
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); await wait(100);
  o.escaped=!$q('#shop');
  shopOpen(); shopSwitch(false); o.offShuts=!$q('#shop');
  profMenuShut(); profMenu(); o.gone=!$q('#profmenu [data-pmstore]'); profMenuShut();
  renderAccount(); await wait(150); o.billing=cards('#plantiers').length===shop.length;
  var keep=Storage.prototype.setItem; Storage.prototype.setItem=function(){ throw new Error('QuotaExceededError'); };
  o.kept=shopSwitch(true); Storage.prototype.setItem=keep; await wait(150);
  o.fail=line(); o.forVisit=shopOn(); shopSwitch(false);
  return o;});
 ok(sh.off==='false'&&sh.noRow&&sh.on==='true'&&sh.row&&sh.dev===true&&sh.same&&/Store mode is on/.test(sh.saidOn),
  'Store mode is off until asked for, the switch puts a Store row in the menu, and it is a device setting, '+JSON.stringify(sh));
 ok(sh.open&&sh.square&&sh.inside&&sh.held&&sh.n===3&&sh.cardsSame,'the Store opens a square pop-up with the three cards Billing draws, '+JSON.stringify(sh));
 ok(sh.escaped&&sh.offShuts&&sh.gone&&sh.billing,'Escape shuts it, switching off shuts it and takes the row away, and Billing keeps its cards, '+JSON.stringify(sh));
 ok(sh.kept===false&&sh.forVisit===true&&/this visit only/.test(sh.fail),'a browser that will not keep it is told so, '+JSON.stringify(sh));
 ok(err.length===0,'no page errors, '+err.join(' | '));
 await ctx.close();}

module.exports={deviceGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  try{ await deviceGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
