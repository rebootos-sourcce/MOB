/* ============================================================
   THE TRUNK SMOKE. node tests/trunksmoke.js

   The one browser check the trunk workflow runs before a build goes live
   (.github/workflows/trunk-ship.yml, docs/TRUNK.md). Lean on purpose: the file
   that ships (atuned-slim.html, or ATUNED_FILE) is loaded headless at 1920x1080
   and at 390x844 with ?dev=1, and it must
     boot            data-boot reaches ok, no uncaught page error
     draw the menu   the four section buttons and Quick are drawn with a box
     open every tab  Quick, Discover, Play, Flow, Embody each open with no new
                     console error or page error
   Everything else (functional, design, journeys) is the night run.
   Needs NODE_PATH at a playwright install; CHROME names the browser.
   ============================================================ */
const {chromium}=require('playwright');
const fs=require('fs'), path=require('path');
const FILE=path.resolve(process.env.ATUNED_FILE||(fs.existsSync('atuned-slim.html')?'atuned-slim.html':'source.html'));
const URL='file://'+FILE+'?dev=1';
const SECTIONS=['discover','play','flow','embody'];
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('  FAIL '+m);}};
const t0=Date.now();

async function run(browser,w,h){
  const tag='@'+w+'x'+h+': ';
  const cx=await browser.newContext({viewport:{width:w,height:h}});
  const p=await cx.newPage(); let errs=[];
  p.on('pageerror',e=>errs.push('uncaught: '+String(e&&e.message||e)));
  p.on('console',m=>{ if(m.type()==='error') errs.push('console: '+m.text().slice(0,200)); });
  await p.goto(URL,{waitUntil:'load',timeout:90000});
  const booted=await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:60000}).then(()=>true,()=>false);
  await p.waitForTimeout(800);
  ok(booted,tag+'the app finished booting (data-boot=ok)');
  ok(errs.length===0,tag+'no error while booting: '+errs.join(' | '));
  const menu=await p.evaluate(secs=>{
    const box=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
    return {quick:box(document.getElementById('quickgo')),
            secs:secs.map(s=>[s,box(document.querySelector('.secb[data-sec="'+s+'"]'))])};
  },SECTIONS);
  /* at phone width the section bar is folded away and its buttons have no box
     until it is opened, so there the buttons must exist and be pressable (the
     loop below presses each); on the desktop they must be drawn */
  const wide=w>=1000;
  ok(menu.quick||!wide,tag+'the Quick button is drawn');
  for(const [s,drawn] of menu.secs) ok(drawn||!wide,tag+'the '+s+' button is drawn');
  ok(await p.evaluate(()=>document.body.getBoundingClientRect().height>300),tag+'the page has a body to look at');
  for(const name of ['quick',...SECTIONS]){
    errs=[];
    const sel=name==='quick'?'#quickgo':'.secb[data-sec="'+name+'"]';
    const hit=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;e.click();return true;},sel);
    await p.waitForTimeout(500);
    ok(hit,tag+name+' has a button to press');
    ok(errs.length===0,tag+name+' opened with no error: '+errs.join(' | '));
    if(name!=='quick'){
      const on=await p.evaluate(s=>{const e=document.querySelector(s);return e&&e.getAttribute('aria-pressed')==='true';},sel);
      ok(on,tag+name+' is the section showing after the press');
    }
  }
  await cx.close();
}

(async()=>{
  ok(fs.existsSync(FILE),'the built file exists: '+FILE);
  const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath(),args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  await Promise.all([run(browser,1920,1080),run(browser,390,844)]);
  await browser.close();
  console.log('\ntrunksmoke took '+((Date.now()-t0)/1000).toFixed(1)+'s');
  console.log('===== '+pass+' passed, '+fail+' failed =====');
  process.exit(fail||!pass?1:0);
})().catch(e=>{console.log('  FAIL trunksmoke crashed: '+e);process.exit(1);});
