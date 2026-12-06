/* THE CLIMB ON THE RECORD, IN A REAL BROWSER. Compass and Achievements,
   board task ca-12, 6 December.

   1. A browser holding the old source.climb.<id> key gives it to the record
      once, as legacy receipts with no invented date, and the key is taken
      off the device only after the save has landed.
   2. A seal part pressed on a station card is a dated receipt on the record,
      saved to disk, and the browser key is never written again.
   3. A worked example is refused by name and nothing is written.

   Run: node tests/achclimb.js [path to source.html] */
const path=require('path');
const {chromium}=require('playwright');
const FILE=path.resolve(process.argv[2]||'source.html');
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const c=await b.newContext({viewport:{width:1600,height:1000}});
 const p=await c.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.addInitScript(SEED);
 await p.goto('file://'+FILE+'?dev=1');
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
 await p.waitForTimeout(1500);
 /* the person's own record, with a reading and laws answered so the climb
    has a coherence to stand at, and the old key on the device */
 const set=await p.evaluate(()=>{
  loadP(0); delete CURP.achieve;
  ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
   'I feel worthless and ashamed, I am never enough, I am a failure.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
  SINAMES.forEach(l=>{S.law[l]=6;CURP.laws[l]=6;});
  pSave();
  STORE.set(CL_KEY+clId(),JSON.stringify({hi:55.5, done:{CH:{rel:true}, ZZ:{rel:true}}}));
  return {own:ritOwn(), key:!!STORE.get(CL_KEY+clId())};});
 ok(set.own&&set.key,'a record of the person\'s own is current and the old climb key is on the device');
 await p.evaluate(()=>{setTab(TAB.COMPASS);});
 await p.waitForTimeout(1500);
 const disk=()=>p.evaluate(()=>{const all=JSON.parse(STORE.get(PKEY)||'[]'); const r=all.find(x=>x.id===CURP.id); return r&&r.achieve||null;});
 const moved=await p.evaluate(()=>({key:STORE.get(CL_KEY+clId()), a:CURP.achieve||null}));
 ok(moved.a&&moved.a.marks.some(x=>x.k==='seal:CH:rel'&&x.at===null&&x.ev[0]==='legacy:browser'),'the seal moved onto the record, undated and marked legacy: '+JSON.stringify(moved.a&&moved.a.marks));
 ok(moved.a&&!moved.a.marks.some(x=>/ZZ/.test(x.k)),'a part the board could never have written did not move');
 ok(moved.a&&moved.a.hi>=55.5,'the high mark moved with it: '+(moved.a&&moved.a.hi));
 ok(!moved.key,'and the key is off the device');
 const d1=await disk();
 ok(d1&&d1.marks.some(x=>x.k==='seal:CH:rel'),'the moved seal is on disk, so it was saved before the key went');
 /* 2. a press on the card */
 await p.evaluate(()=>{clPress('CH');});
 await p.waitForTimeout(800);
 const btn=await p.$('[data-clmk="CH:rit"]');
 ok(!!btn,'the station card offers the ritual part of its seal');
 if(btn){await btn.click(); await p.waitForTimeout(800);}
 const after=await p.evaluate(()=>({a:CURP.achieve, key:STORE.get(CL_KEY+clId()), got:!!document.querySelector('.cl-card .cl-got')}));
 const rit=after.a&&after.a.marks.find(x=>x.k==='seal:CH:rit');
 ok(rit&&typeof rit.at==='string'&&rit.ev[0]==='press:rit','the press is a dated receipt on the record: '+JSON.stringify(rit));
 ok(!after.key,'the browser key is never written again');
 ok(after.got,'the card shows the part done');
 const d2=await disk();
 ok(d2&&d2.marks.some(x=>x.k==='seal:CH:rit'),'and it is on disk');
 /* 3. a worked example */
 const ex=await p.evaluate(()=>{const sw=S.who; S.who=1; const n=(CURP.achieve||{marks:[]}).marks.length;
  const r=clSeal('CH','aff'); S.who=sw; return {r:r, n:n, m:(CURP.achieve||{marks:[]}).marks.length};});
 ok(ex.r===false&&ex.n===ex.m,'a record that is not the person\'s own is refused and nothing is written');
 ok(!errs.length,'no page errors: '+JSON.stringify(errs));
 await b.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
