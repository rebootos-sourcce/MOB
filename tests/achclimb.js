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
 /* 4. TAKE IT ON (ca-13): only by a press, a day through the one writer,
    and pausing keeps every day and refuses a new one */
 const st=()=>p.evaluate(()=>{const e=(CURP.achieve&&CURP.achieve.enrol||[]).find(x=>x.id==='ch:st:CH');
  const r=(CURP.practice.chal||[]).find(x=>x.id==='ch:st:CH');
  return {st:e?e.st:null, days:r?r.did.slice():[], stat:(document.getElementById('status')||{}).textContent||''};});
 await p.evaluate(()=>{clPress('CH');}); await p.waitForTimeout(600);
 ok((await st()).st===null,'opening the card took nothing on: only a press does');
 const press=async sel=>{const el=await p.$(sel); if(!el)return false; await el.click(); await p.waitForTimeout(700); return true;};
  /* CHANGED 1 January, owner ruling: "Accept challenge", then a day and a time, then "Done today" */
 ok(await press('[data-clen="enrol"]'),'the card offers Accept challenge');
 let s1=await st();
 ok(s1.st==='on'&&/Accepted/.test(s1.stat),'pressed, it is accepted: '+s1.stat);
 ok(await press('#sheet-card [data-cta="sched"]'),'and it asks for a day and a time');
 if(process.env.SHOTS){await p.screenshot({path:process.env.SHOTS+'/card-on-1600.png'});}
 ok(await press('.cl-card [data-cta="did"]'),'the card offers Done today');
 s1=await st();
 ok(s1.days.length===1,'the day went through the one writer onto the challenge row: '+JSON.stringify(s1.days));
 ok(await press('[data-clen="pause"]'),'the card offers Pause');
 const s2=await st();
 ok(s2.st==='paused'&&JSON.stringify(s2.days)===JSON.stringify(s1.days)&&/kept/.test(s2.stat),'paused, and every day is kept: '+s2.stat);
 const refused=await p.evaluate(()=>ritChalMark('st:CH'));
 const s3=await st();
 ok(refused===false&&JSON.stringify(s3.days)===JSON.stringify(s1.days)&&/Paused/.test(s3.stat),'while paused the one writer refuses a day by name: '+s3.stat);
 if(process.env.SHOTS){await p.screenshot({path:process.env.SHOTS+'/card-paused-1600.png'});}
 ok(await press('[data-clen="resume"]')&&(await st()).st==='on','Resume puts it back on');
 /* turned over 1 January: this pressed Complete on one day. There is no
    Complete button, and the writer refuses until level 1's days are done */
 ok(!(await p.$('[data-clen="complete"]')),'the card draws no Complete button');
 const short=await p.evaluate(()=>chalEnrolSave('ch:st:CH','complete'));
 ok(short===false&&(await st()).st==='on'&&/the days are not done/.test((await st()).stat),'with the days short it cannot be closed: '+(await st()).stat);
 const full=await p.evaluate(()=>{const d=pracDay(Date.now()), n=chalAt(CHAL_RULE)[0];
  CURP.practice.chal=[{id:'ch:st:CH', did:Array.from({length:n},(_,i)=>d-n+1+i)}]; pSave();
  const r=chalEnrolSave('ch:st:CH','complete'); clPress('CH'); return {r:r,n:n};});
 await p.waitForTimeout(700);
 ok(full.r===true&&(await st()).st==='done','with the days done it closes');
 ok(!!(await p.$('[data-clen="enrol"]'))&&(await st()).days.length===full.n,'a completed challenge can be taken on again, and its days are still there');
 const d3=await disk();
 ok(d3&&(d3.enrol||[]).some(x=>x.id==='ch:st:CH'&&x.st==='done'),'what was taken on is on disk');
 /* 5. AFTER THE LAST LEVEL (ca-16, the fifth until ruling 248): one recipe offered, added through
    ritRecipeAdd by the press, and nothing written until it is pressed */
 await p.evaluate(()=>{const d=pracDay(Date.now()), n=CHAL_RULES[CHAL_RULE][CHAL_RULES[CHAL_RULE].length-1];
  CURP.practice.chal=[{id:'ch:st:CH', did:Array.from({length:n},(_,i)=>d-n+1+i)}];
  /* CHANGED 1 January: accepting above put the door's own ritual on the week, so the week is cleared first */
  CURP.practice.plans=[]; pSave(); clPress('CH');});
 await p.waitForTimeout(700);
 const plans0=await p.evaluate(()=>JSON.stringify((CURP.practice&&CURP.practice.plans)||[]));
 const keep=await p.$('.cl-card [data-clrc]:not(.cl-rcb)');
 ok(!!keep&&/Keep it going/.test(await keep.textContent()),'at the last level the card offers one recipe to keep it going');
 const plans1=await p.evaluate(()=>JSON.stringify((CURP.practice&&CURP.practice.plans)||[]));
 ok(plans0===plans1,'drawing the offer wrote nothing, so not pressing it changes nothing');
 if(process.env.SHOTS){await p.evaluate(()=>{const s=[...document.querySelectorAll('.cl-card .cl-sec')].find(x=>x.textContent==='The challenge'); if(s)s.scrollIntoView({block:'center'});});
  await p.waitForTimeout(300); await p.screenshot({path:process.env.SHOTS+'/card-keep-1600.png'});}
 if(keep){await keep.click(); await p.waitForTimeout(900);}
 const after5=await p.evaluate(()=>({n:((CURP.practice&&CURP.practice.plans)||[]).length, on:!!document.querySelector('.cl-card .cl-mks [data-clgo]'),
  rings:(document.querySelector('.cl-card .rv-lv')||{querySelectorAll:()=>[]}).querySelectorAll('.rv-lvon').length,
  drawn:(document.querySelector('.cl-card .rv-lv')||{querySelectorAll:()=>[]}).querySelectorAll('.rv-lvd').length, levels:CHAL_LEVELS}));
 ok(after5.n>JSON.parse(plans0).length&&after5.on,'pressed, the recipe is on the week and the card says so: '+JSON.stringify(after5));
 /* THE LEVEL COUNT IS READ OFF THE ENGINE, 19 December. This said five
    rings when a challenge was five levels; ruling 248 made it three of 21
    days, and a five typed here then failed a card that was right. The rule
    is unchanged and now also counts the rings drawn: every level lit, and
    not one ring more than there are levels. */
 ok(after5.levels>0&&after5.rings===after5.levels&&after5.drawn===after5.levels,'every level ring lit, and no extra ring: '+after5.rings+' lit, '+after5.drawn+' drawn, of '+after5.levels);
 if(process.env.SHOTS){
  await p.setViewportSize({width:390,height:844}); await p.evaluate(()=>{clPress('CH');}); await p.waitForTimeout(900);
  const card=await p.$('.cl-card'); if(card)await card.screenshot({path:process.env.SHOTS+'/card-390.png'});}
 ok(!errs.length,'no page errors: '+JSON.stringify(errs));
 await b.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
