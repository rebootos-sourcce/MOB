/* THE GAME LOOP, 1 January 2027, owner: "If a person never went to the compass, they should still be able to have
   things appear on their quests ... going to the compass allows them to actually see what's going on", and "if you
   accept the challenge, it gets added. But you get to schedule the date and time. Or queue it."

     G1  a person who never opens the Compass: the challenge meets them on the Story page, Accept challenge, a day
         and a time, Done today, one record
     G2  Add to queue accepts with no day: nothing on the week, and the card says Queued
     G3  a person who does: a picture is that level, only their own level carries Accept, the same writers, and the
         Story page shows the same day kept
     G4  the five pictures agree with the Achievements page, and their rings are the days kept, with no tick
     G5  the moment a level closes moves once, and not at all under reduced motion
     G6  SeaQ asks the next day, once, kept or not, with no scold and no count
     G7  a blank profile can accept the Root challenge, and is shown no coherence number

   Run: node tests/gameloop.js */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
/* the person's own record, holding what Derek's worked example holds, with two stories told */
const OWN=()=>{try{obClose();}catch(e){}
 loadP(PEOPLE.findIndex(x=>x.nm==='James')); const ch=Object.assign({},S.charge);
 loadP(0); delete CURP.achieve; if(CURP.practice){delete CURP.practice.chal; delete CURP.practice.sched; delete CURP.practice.plans;}
 ['I feel worthless and ashamed, I am never enough, I am a failure.','I hate him and I want to hurt him, my jaw is clenched and I am furious.']
  .forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
 Object.assign(S.charge,ch); Object.assign(CURP.charge||{},ch); SINAMES.forEach(l=>{S.law[l]=5;CURP.laws[l]=5;}); pSave(); setTab(TAB.STORY); render();};
const REC=()=>({en:((CURP.achieve&&CURP.achieve.enrol)||[]).map(x=>x.id+' '+x.st),
 did:((CURP.practice&&CURP.practice.chal)||[]).map(x=>x.id+' '+x.did.length),
 sched:((CURP.practice&&CURP.practice.sched)||[]).map(x=>x.id), plans:ritPlans().length});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const errs=[];
 const open=async(W,H,opts)=>{
  const c=await b.newContext(Object.assign({viewport:{width:W,height:H}},opts||{}));
  const p=await c.newPage(); p.on('pageerror',e=>errs.push(String(e.message).slice(0,200)));
  await p.addInitScript(SEED); await p.goto(FILE,{timeout:90000});
  try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:40000});}catch(e){}
  await p.evaluate(OWN); await p.waitForTimeout(1600); return p;};
 const press=async(p,sel)=>{await p.click(sel,{timeout:6000}); await p.waitForTimeout(800);};
 const section=async(name,fn)=>{try{await fn();}catch(e){ok(false,name+': threw '+String(e.message).slice(0,400));}};
 const card=p=>p.evaluate(()=>{const e=document.getElementById('chalcard'); return e?{text:e.textContent.replace(/\s+/g,' '),
   accept:!!e.querySelector('[data-cta="accept"]'),did:(e.querySelector('[data-cta="did"]')||{getAttribute:()=>null}).getAttribute('aria-pressed')}:null;});

 for(const [W,H] of [[1440,900],[390,844]]){
  await section('G1 '+W,async()=>{
   const p=await open(W,H);
   let c=await card(p);
   ok(c&&c.accept&&c.did===null,'G1 '+W+': the Story page offers Accept challenge and no Done today yet, '+JSON.stringify(c));
   await press(p,'#chalcard [data-cta="accept"]');
   let r=await p.evaluate(REC);
   ok(r.en.length===1&&/ on$/.test(r.en[0])&&r.did.length===0&&r.sched.length===0,'G1 '+W+': Accept writes one taken-on row and no day, '+JSON.stringify(r));
   await press(p,'#chalcard [data-cta="sched"]'); r=await p.evaluate(REC);
   ok(r.sched.length===1&&r.plans===1,'G1 '+W+': Schedule puts the challenge and its ritual on the week, '+JSON.stringify(r));
   await press(p,'#chalcard [data-cta="did"]'); r=await p.evaluate(REC); c=await card(p);
   ok(r.did.length===1&&/ 1$/.test(r.did[0])&&c.did==='true','G1 '+W+': Done today writes the day once, '+JSON.stringify([r,c.did]));
   ok(!/secret|\bCQ\b|days kept/i.test(c.text),'G1 '+W+': the card counts no days and says no secret, '+c.text.slice(0,160));
   await p.context().close();});}

 await section('G2',async()=>{
  const p=await open(1440,900);
  await press(p,'#chalcard [data-cta="accept"]'); await press(p,'#chalcard [data-cta="queue"]');
  const r=await p.evaluate(REC), c=await card(p);
  ok(r.en.length===1&&r.sched.length===0&&r.plans===0&&/Queued/.test(c.text),'G2: queued is accepted with nothing on the week, '+JSON.stringify(r));
  await p.context().close();});

 await section('G3',async()=>{
  const p=await open(1440,900);
  await p.evaluate(()=>setTab(TAB.COMPASS)); await p.waitForTimeout(2000);
  await press(p,'#clrail .cs-lv[data-lv="3"]');
  const q=()=>p.evaluate(()=>({accept:!!document.querySelector('#insight [data-cta="accept"]'),mine:!!document.querySelector('#insight [data-cta="mine"]')}));
  let s=await q(); ok(!s.accept&&s.mine,'G3: level 3 can be read, with Go to my level and no Accept, '+JSON.stringify(s));
  await press(p,'#insight [data-cta="mine"]'); s=await q(); ok(s.accept&&!s.mine,'G3: their own level carries Accept challenge, '+JSON.stringify(s));
  await press(p,'#insight [data-cta="accept"]'); await press(p,'#insight [data-cta="sched"]'); await press(p,'#insight [data-cta="did"]');
  const r=await p.evaluate(REC);
  ok(r.en.length===1&&r.did.length===1&&/ 1$/.test(r.did[0])&&r.sched.length===1,'G3: the Compass wrote the same one record, '+JSON.stringify(r));
  ok(await p.evaluate(()=>document.querySelector('#clrail .cs-lv[data-lv="1"]').getAttribute('aria-label')==='Level 1, 1 of its days kept'),'G3: the ring says its days to a screen reader');
  await p.evaluate(()=>setTab(TAB.STORY)); await p.waitForTimeout(1500);
  const c=await card(p); ok(c&&c.did==='true','G3: and the Story page shows that day kept, '+JSON.stringify(c&&c.did));
  await p.context().close();});

 await section('G4',async()=>{
  const p=await open(1440,900);
  for(const days of [0,13,46,63]){
   await p.evaluate(n=>{const t=ritToday0(); CURP.practice.chal=n?[{id:'ch:st:CH',did:Array.from({length:n},(_,i)=>t-n+i)}]:[];
    CURP.achieve={enrol:[{id:'ch:st:CH',st:'on',at:new Date().toISOString()}]}; pSave(); CONE.csWho=null; setTab(TAB.COMPASS); render(); csSelect(0); csLevel(1);},days);
   await p.waitForTimeout(900);
   const comp=await p.evaluate(()=>({st:[...document.querySelectorAll('#clrail .cs-lv')].map(e=>e.getAttribute('data-st')),
     say:[...document.querySelectorAll('#clrail .cs-lv')].map(e=>e.getAttribute('aria-label')),
     rings:[...document.querySelectorAll('#clrail .cs-lv')].map(e=>e.querySelectorAll('.cs-ring').length),
     tick:document.querySelectorAll('#clrail .cs-tk').length,kept:chalLevelKept(CURP,'ch:st:CH'),pic:achPicState(achOne('ch:st:CH')),
     small:Math.min(...[...document.querySelectorAll('#clrail .cs-lv')].map(e=>e.getBoundingClientRect().width))}));
   const lit=comp.st.filter(x=>x==='lit').length;
   ok(lit===comp.kept&&comp.say.filter(x=>/complete$/.test(x)).length===lit,'G4 '+days+': lit is the level kept, '+JSON.stringify(comp.st)+' kept '+comp.kept);
   ok(comp.rings.every((n,i)=>n===(i<=lit&&i<5?1:0)),'G4 '+days+': a ring on each level done and on the one in progress, nothing else, '+comp.rings.join());
   ok(comp.tick===0&&comp.small>=44,'G4 '+days+': no tick, and each picture is 44 px or more, '+comp.tick+' '+comp.small);
   await p.evaluate(()=>setTab(TAB.ACHIEVE)); await p.waitForTimeout(1200);
   const ach=await p.evaluate(()=>{const c=document.querySelector('canvas[data-badge="ch:st:CH"]'); return c?+c.getAttribute('data-lv'):null;});
   ok(ach===lit,'G4 '+days+': the Achievements page draws the same level, '+ach+' against '+lit);}
  await p.context().close();});

 for(const still of [false,true]){
  await section('G5',async()=>{
   const p=await open(1440,900,still?{reducedMotion:'reduce'}:{});
   await p.evaluate(()=>{const t=ritToday0(), n=chalAt(CHAL_RULE)[0]-1; CURP.practice.chal=[{id:'ch:st:CH',did:Array.from({length:n},(_,i)=>t-n+i)}];
    CURP.achieve={enrol:[{id:'ch:st:CH',st:'on',at:new Date().toISOString()}]}; ritSchedSet('ch:st:CH','chal',{on:null,at:'',rep:0}); pSave(); setTab(TAB.COMPASS); render(); csSelect(0); csLevel(1);});
   await p.waitForTimeout(1200);
   await p.click('#insight [data-cta="did"]'); await p.waitForTimeout(100);
   const moving=await p.evaluate(()=>!!document.querySelector('#clrail .cs-gold'));
   ok(moving===!still,'G5: closing a level '+(still?'moves nothing under reduced motion':'moves once')+', '+moving);
   await p.waitForTimeout(1300);
   const after=await p.evaluate(()=>({lv:chalLevelKept(CURP,'ch:st:CH'),again:(clRender(),!!document.querySelector('#clrail .cs-gold'))}));
   ok(after.lv===1&&!after.again,'G5: and it does not play again, '+JSON.stringify(after));
   await p.context().close();});}

 await section('G6',async()=>{
  const p=await open(1440,900);
  const say=(did,planned)=>p.evaluate(a=>{const t=ritToday0(); try{localStorage.removeItem('source.stepask');}catch(e){} devSet('stepask',''); CQN.parked=CURP.id;
    CURP.achieve={enrol:[{id:'ch:st:CH',st:'on',at:new Date().toISOString()}]}; CURP.practice.chal=a[0]?[{id:'ch:st:CH',did:[t-1]}]:[];
    CURP.practice.sched=a[1]?[{id:'ch:st:CH',kind:'chal',on:null,at:'',from:ritDayIso(t-3),days:30,ex:null,miss:null,ack:null,ans:[]}]:[]; pSave();
    const l=stepAskLine(); return {l:l,open:srcOpen(),q:srcQuestion(),ok:!l||srcLineOk(l,{kind:'reading'}),is:stepAskIs(l||'x')};},[did,planned]);
  let r=await say(true,true);
  ok(/^You did your Non-Harm and Patience step yesterday\./.test(r.l)&&r.open===r.l&&r.q===r.l&&r.ok&&r.is,'G6: kept yesterday is asked about first thing, '+JSON.stringify(r));
  r=await say(false,true);
  ok(/^How did yesterday go with your /.test(r.l)&&r.open===r.l&&r.ok&&!/miss|forgot|didn|days|\d/i.test(r.l),'G6: a planned day not kept is asked with no scold and no count, '+JSON.stringify(r));
  r=await say(false,false); ok(r.l===''&&r.open!=='','G6: nothing planned, nothing asked, '+JSON.stringify(r));
  await say(true,true);
  ok(await p.evaluate(()=>{stepAskSaid(); return stepAskLine()==='';}),'G6: once heard it is not asked again that day');
  await p.context().close();});

/* THE FIRST DAY: a blank profile, nothing answered, no example data */
 await section('G7',async()=>{
  const c=await b.newContext({viewport:{width:1440,height:900}}); const p=await c.newPage();
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,200)));
  await p.goto(FILE,{timeout:90000});
  try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:40000});}catch(e){}
  await p.evaluate(()=>{try{obClose();}catch(e){} setTab(TAB.COMPASS); render();}); await p.waitForTimeout(2200);
  const read=()=>p.evaluate(()=>{const all=[...document.querySelectorAll('#clrail,#insight,#clrail [data-tip],#insight [data-tip],#clrail [aria-label],#insight [aria-label]')]
     .map(e=>[e.textContent,e.getAttribute('data-tip'),e.getAttribute('aria-label')].join(' ')).join(' ').replace(/\s+/g,' ');
    return {num:(all.match(/coherence[^.]{0,20}?\d+/ig)||[]).slice(0,3),ask:/Answer the questions/.test(all),
     open:[...document.querySelectorAll('#clrail .cs-op')].length,locks:document.querySelectorAll('#clrail .cs-seat[data-tip="Answer the questions to open this."]').length,
     accept:!!document.querySelector('#insight [data-cta="accept"]'),own:ritOwn(),cq:achCqNow()};});
  let s=await read();
  ok(s.own&&s.cq===null,'G7: a blank profile of their own, nothing read, '+JSON.stringify(s));
  ok(s.open===2&&s.accept,'G7: the two Root cards are open and can be accepted, '+JSON.stringify(s));
  ok(s.num.length===0&&s.locks===6,'G7: every other card says how to open it, and no coherence number, '+JSON.stringify(s));
  await press(p,'#clrail .cs-seat[data-seat="Sacral"]'); s=await read();
  ok(s.ask&&!s.accept&&s.num.length===0&&await p.evaluate(()=>/Answer the questions to open this/.test(document.getElementById('insight').innerText)),'G7: a shut card pressed says to answer the questions, '+JSON.stringify(s));
  await press(p,'#clrail .cs-seat[data-seat="Root"]');
  await press(p,'#insight [data-cta="mine"]');
  await press(p,'#insight [data-cta="accept"]'); await press(p,'#insight [data-cta="sched"]'); await press(p,'#insight [data-cta="did"]');
  const r=await p.evaluate(REC);
  ok(r.en.length===1&&r.did.length===1&&r.sched.length===1,'G7: accepted, scheduled and done on the first day, '+JSON.stringify(r));
  ok(await p.evaluate(()=>chalMarkRefusal(CURP,'ch:st:CH',{cq:12})===null&&chalMarkRefusal(CURP,'ch:st:TU',{cq:null})==='locked'),
   'G7: it stays theirs once coherence is read low, and no other door opens unread');
  await c.close();});

 ok(errs.length===0,'no page errors, '+errs.slice(0,3).join(' | '));
 await b.close();
 console.log('\n===== gameloop: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
