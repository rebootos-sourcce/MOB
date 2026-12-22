/* ============================================================
   THE MESSAGE LOG, GATED. node tests/msglog.js

   22 December, the owner: "I don't want any pop-ups there." This replaces the
   2 October bottom dock. Held here: a message is never drawn as a bar, the
   region still says role=status so a screen reader hears it, it empties after
   its hold, every message is in the log (the last fifty), the log opens from
   the profile menu and shuts on Escape, and a failure leaves its mark.
   tests/nobar.js holds the mark and the foot of the Story page.

   Called from tests/functional.js on its own page, and runnable alone.
   ============================================================ */
const path=require('path');
async function msgGate(page,ok){
 console.log('\n=== messages are heard and logged, never drawn as a bar ===');
const msgAt=async w=>{
 await page.setViewportSize({width:w,height:w>800?1000:844}); await page.waitForTimeout(300);
 return page.evaluate(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms)), o={}, $=id=>document.getElementById(id);
  loadP(0); setTab(TAB.FIELD); render(); await wait(100);
  MSG_LOG.length=0; status('');
  const st=$('status');
  o.role=st.getAttribute('role')==='status'&&st.getAttribute('aria-live')==='polite';
  o.noBar=!$('msgdock')&&!$('msgkeep')&&!$('msglogbtn');
  status('Saved for the gate.'); await wait(150);
  const r=st.getBoundingClientRect();
  o.hidden=r.width<=1&&r.height<=1&&st.textContent==='Saved for the gate.';
  await wait(3500);
  o.emptied=st.textContent==='';
  o.logged=MSG_LOG.length===1&&MSG_LOG[0].msg==='Saved for the gate.';
  status('Not saved, for the gate.','fail'); await wait(150);
  o.mark=!!$('failmark');
  await wait(3500);
  o.failKept=!!$('failmark')&&MSG_LOG.some(m=>m.kind==='fail'&&m.msg==='Not saved, for the gate.');
  for(let i=0;i<60;i++)status('Line '+i);
  o.cap=MSG_LOG.length===50&&MSG_LOG[49].msg==='Line 59'&&MSG_LOG[0].msg==='Line 10';
  $('profbtn').click(); await wait(250);
  const it=document.querySelector('#profmenu [data-pmlog]'); o.menuItem=!!it&&it.getBoundingClientRect().height>=44;
  if(it)it.click(); await wait(100);
  const lg=$('msglog');
  o.logOpen=!lg.hidden&&lg.querySelectorAll('li').length===50;
  const lr=lg.getBoundingClientRect();
  o.logInside=lr.left>=0&&lr.right<=innerWidth&&lr.bottom<=innerHeight&&lr.top>=0;
  o.closeH=$('msglogx').getBoundingClientRect().height;
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); await wait(60);
  o.esc=lg.hidden;
  return o;});};
const mdesk=await msgAt(1600), mphone=await msgAt(390);
await page.setViewportSize({width:1600,height:1000}); await page.waitForTimeout(300);
for(const [w,m] of [['1600',mdesk],['390',mphone]]){
 ok(m.role&&m.noBar&&m.hidden,'at '+w+', a message is in a hidden role=status region and there is no bar, '+JSON.stringify({role:m.role,noBar:m.noBar,hidden:m.hidden}));
 ok(m.emptied&&m.logged,'at '+w+', the region empties and the log has it, '+JSON.stringify({emptied:m.emptied,logged:m.logged}));
 ok(m.mark&&m.failKept,'at '+w+', a failure leaves a mark that holds and is in the log, '+JSON.stringify({mark:m.mark,failKept:m.failKept}));
 ok(m.cap&&m.menuItem&&m.logOpen&&m.logInside&&m.esc,'at '+w+', the log holds the last fifty, opens from the profile menu and shuts on Escape, '+JSON.stringify({cap:m.cap,menuItem:m.menuItem,logOpen:m.logOpen,logInside:m.logInside,esc:m.esc}));
 ok(m.closeH>=44,'at '+w+', Close is at the 44px floor, '+m.closeH);}
}
module.exports={msgGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);} };
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
  const page=await ctx.newPage(); const err=[]; page.on('pageerror',e=>err.push(e.message));
  await page.goto(FILE,{waitUntil:'load'});
  try{ await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  await page.waitForTimeout(800);
  await page.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
  await page.waitForTimeout(200);
  try{ await msgGate(page,ok); }catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  ok(err.length===0,'no page errors, '+err.join(' | '));
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
