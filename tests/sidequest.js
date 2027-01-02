/* THE SIDE QUEST ON THE COMPASS, 2 January 2027, owner: "it takes me to my avatar side quest panel ... I don't want
   that functionality."
     S1  the pocket's press stays on the Compass and opens the quest in the right panel: its name, one button, and
         the button writes the quest's own record
     S2  with nothing of their own it still stays on the Compass
     S3  a worked example is told so

   Run: node tests/sidequest.js */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const SHOTS=process.env.SHOTS||require('os').tmpdir();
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
 /* press the Side quest pocket on the board, as a finger does */
 const side=async p=>{await p.evaluate(()=>{setTab(TAB.COMPASS); render();}); await p.waitForTimeout(1500);
  await p.evaluate(()=>document.querySelector('#cnclimb .cb-hit[data-cl="side"]').click()); await p.waitForTimeout(700);};
 const see=p=>p.evaluate(()=>{const h=document.getElementById('insight'), b=[...h.querySelectorAll('[data-cqa]')];
  return {tab:S.tab===TABREAL(TAB.COMPASS),text:h.textContent.replace(/\s+/g,' '),b:b.map(x=>x.textContent),a:b.map(x=>x.getAttribute('data-cqa')),
   hidden:!h.offsetWidth,runs:questRuns(CURP).filter(r=>{const d=questRunDef(r); return d&&d.kind==='side';}).map(r=>questState(r).status)};});
 for(const [W,H] of [[1440,900],[390,844]]){
  await section('S1 '+W,async()=>{
   const p=await open(W,H);
   await p.evaluate(()=>{const d=questList('side')[0]; if(!questKeep(CURP,questTake(CURP,d.id,1,{by:'person',from:'rule'})).ok)throw new Error('no take');});
   await side(p);
   let s=await see(p);
   ok(s.tab&&!s.hidden&&s.runs[0]==='active'&&/Side quest/.test(s.text),'S1 '+W+': the press stays on the Compass and opens the quest in the right panel, '+JSON.stringify(s));
   const title=await p.evaluate(()=>questList('side')[0].title);
   ok(s.text.indexOf(title)>=0&&s.b.length===1,'S1 '+W+': its name and one button, '+s.b.join('|'));
   await p.screenshot({path:path.join(SHOTS,'quest-on-'+W+'.png')});
   for(let i=0;i<6;i++){s=await see(p); if(s.a[0]!=='did')break; await press(p,'#insight [data-cqa="did"]');}
   s=await see(p);
   const kept=await p.evaluate(()=>{const r=questActive(CURP,'side')[0]; return questState(r).refs.length;});
   ok(s.tab&&kept>0,'S1 '+W+': Done today writes the day on the same record, '+kept+' '+s.text.slice(0,160));
   if(s.a[0]==='pause'){await press(p,'#insight [data-cqa="pause"]'); s=await see(p);
    ok(s.tab&&s.runs[0]==='paused'&&s.a[0]==='resume','S1 '+W+': Pause pauses it and offers Resume, '+JSON.stringify(s.a));
    await press(p,'#insight [data-cqa="resume"]'); s=await see(p);
    ok(s.runs[0]==='active','S1 '+W+': Resume puts it on again');}
   await p.screenshot({path:path.join(SHOTS,'quest-after-'+W+'.png')});
   await p.evaluate(()=>csSelect(0)); await p.waitForTimeout(500);
   ok(!(await p.evaluate(()=>document.querySelector('#insight [data-cqa]'))),'S1 '+W+': choosing a law puts the quest away');
   await p.context().close();});
 }
 await section('S2',async()=>{
  const p=await open(1440,900);
  await p.evaluate(()=>{const q=PEOPLE.length; try{obClose();}catch(e){}
   CURP.story={entries:[]}; delete CURP.practice.quests; delete CURP.quests; Object.keys(S.charge).forEach(k=>{S.charge[k]=0;}); CURP.charge={}; pSave(); render();});
  await side(p);
  const s=await see(p);
  ok(s.tab&&!s.hidden&&/No side quest yet|Side quest/.test(s.text),'S2: with nothing of their own it still stays on the Compass, '+JSON.stringify(s));
  await p.screenshot({path:path.join(SHOTS,'quest-none-1440.png')});
  await p.context().close();});
 await section('S3',async()=>{
  const p=await open(1440,900);
  await p.evaluate(()=>loadP(1)); await side(p);
  const s=await see(p);
  ok(s.tab&&/worked example/.test(s.text)&&!s.b.length,'S3: a worked example is told so and offered nothing, '+JSON.stringify(s));
  await p.context().close();});
 ok(errs.length===0,'no page errors: '+errs.join(' | '));
 await b.close();
 console.log('===== sidequest: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
