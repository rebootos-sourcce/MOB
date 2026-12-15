'use strict';
// Browser-only vertical slice. No fabricated story, consent, release receipt,
// RUN progress or practice state. Test setup navigates to Settings only.
// Guided reading in a network-guarded disposable browser; no audio claim.
const assert=require('node:assert/strict'),path=require('node:path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
const STORY='I feel ashamed and my chest is tight when I speak up at work. I am afraid of being judged.';
const LIMIT=Number(process.env.ATUNED_RELEASE_TIMEOUT_MS||300000);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('../tests/net.js').guardBrowser(browser);
 let passed=0;const failed=[];
 async function snapshot(page){return page.evaluate(()=>{
  const rows=JSON.parse(STORE.get(PKEY)).filter(p=>p.id===CURP.id);
  if(rows.length!==1)throw Error('expected one durable profile');
  const v=validateProfile(rows[0],{stored:true});if(!v.ok)throw Error('invalid stored record');
  return v.profile;
 });}
 try{
  for(const scenario of [{width:1600,height:1000,partial:false,journal:false},{width:390,height:844,partial:true,journal:false},{width:1600,height:1000,partial:false,journal:true},{width:390,height:844,partial:true,journal:true}]){
   const page=await browser.newPage({viewport:{width:scenario.width,height:scenario.height},reducedMotion:'reduce'});
   const errors=[];let stage='boot';page.on('pageerror',e=>errors.push(e.message));
   try{
    await page.goto(FILE+'?dev=1',{waitUntil:'load'});
    await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});
    await page.evaluate(()=>setTab(TAB.SETTINGS));
    await page.locator('#acobv2').click();
    const ob=page.locator('#ob .obx-slot');
    const click=sel=>ob.locator(sel).first().click();
    const action=name=>ob.getByRole('button',{name,exact:true}).click();
    let before=await snapshot(page);
    stage='real story';
    if(scenario.journal){
     // Close the existing tutorial preview using its real exit, then open
     // the actual Journal. Do not inject story data or a consent receipt.
     await page.locator('#ob .obx-x').click();
     await page.waitForFunction(()=>!OB.open);
     await page.evaluate(()=>setTab(TAB.REFLECT));
     before=await snapshot(page);
     const input=page.locator('#sttext');
     if(!await input.isVisible())await page.locator('#sttype').click();
     await input.fill(STORY);
     await page.locator('#srcv2review').click();
     assert(await page.evaluate(()=>!!OB.v2JournalReview&&OB.step===6&&!OB.rec));
    }else{
     await click('[data-ob="next"]');
     await click('[data-obpick]');
     await click('[data-ob="next"]');
     await click('[data-obfeel]');
     await click('[data-obplace]');
     await ob.locator('#obtext').fill(STORY);
     await click('[data-ob="storydone"]');
    }
    const yes=ob.locator('[data-obans="yes"]').first();await yes.waitFor();
    const addr=Number(await yes.getAttribute('data-obi'));assert(Number.isSafeInteger(addr));
    await yes.click();
    await click('[data-ob="mirrorcommit"]');
    await ob.locator('[data-ob="release"]').waitFor();
    const story=await page.evaluate(()=>({t:OB.commit.t,text:OB.commit.text,saved:OB.commit.saved,answersSaved:OB.commit.answersSaved}));
    assert.equal(story.saved,true);assert.equal(story.answersSaved,true);
    const stored=await snapshot(page);
    const entry=stored.story.entries.filter(e=>e.t===story.t&&e.text===story.text);
    assert.equal(entry.length,1);assert.equal(stored.story.entries.length,before.story.entries.length+1);
    assert(entry[0].ob.yes.includes(addr));assert(!entry[0].ob.no.includes(addr));
    const canonical=await page.evaluate(({t,addr})=>{const p=validateProfile(JSON.parse(STORE.get(PKEY)).find(x=>x.id===CURP.id),{stored:true}).profile;
      return traceStorySupportReadEdges(traceFromRecord(p,[]),p).some(e=>e.from==='story:'+t&&e.to==='pattern:'+addr&&e.edge==='supports'&&e.src==='user_confirmed');
    },{t:story.t,addr});assert.equal(canonical,true);
    stage='native release';
    await click('[data-ob="release"]');await page.locator('#relgo').waitFor();
    const mode=page.locator('#relplaymode');if(await mode.count())await mode.selectOption('guided');
    await page.locator('#relgo').click();await page.locator('#relbegin').click();
    await page.locator('#relskip').click();
    if(scenario.partial){
     await page.waitForFunction(()=>RUN.phase==='run'&&relReach()>0,null,{timeout:LIMIT});
     await page.locator('#relstop').click();
    }
    await page.waitForFunction(()=>RUN.done&&RUN.phase==='done'&&RUN.saved===true,null,{timeout:LIMIT});
    const receipt=await page.evaluate(()=>{const p=validateProfile(JSON.parse(STORE.get(PKEY)).find(x=>x.id===CURP.id),{stored:true}).profile;
      const h=relHitSession(p,RUN.id);return {id:RUN.id,story:RUN.storyT,reach:RUN.reach,planned:RUN.planN,executed:!!(h&&h.executed&&!h.void)};
    });
    assert.equal(receipt.story,story.t);assert(receipt.executed);assert(receipt.reach>0&&receipt.reach<=receipt.planned);
    if(scenario.partial)assert(receipt.reach<receipt.planned,'partial scenario reached the entire plan; it is not partial evidence');
    else assert.equal(receipt.reach,receipt.planned);
    await page.locator('#relclose').click();
    stage='real Embody return';
    await ob.locator('#obv2goal').waitFor({timeout:15000});
    assert(await page.evaluate(id=>OB.v2Return.run===id,receipt.id));
    assert.equal(await page.evaluate(()=>!!OB.v2JournalReview),scenario.journal);
    const prePractice=await snapshot(page);
    await ob.locator('#obv2goal').fill('Speak for myself');
    await ob.locator('#obv2behavior').fill('State one need clearly');
    await action('Review practice');
    assert.deepEqual((await snapshot(page)).practice,prePractice.practice);
    await action('Accept practice');await action('Start practice');
    await action('Interrupt');await action('Resume practice');await action('I completed it');
    const after=await snapshot(page);
    assert.equal(after.practice.rituals.length,prePractice.practice.rituals.length+1);
    assert.equal(after.practice.practice_events.length,prePractice.practice.practice_events.length+1);
    const ritual=after.practice.rituals.at(-1),event=after.practice.practice_events.find(e=>e.ritual_id===ritual.id);
    assert(event);assert.equal(event.status,'completed');
    assert.equal(after.practice.evidence.length,prePractice.practice.evidence.length);
    await action('No change');
    const final=await snapshot(page);
    assert.equal(final.practice.evidence.length,after.practice.evidence.length+1);
    assert.equal(final.practice.outcomes.length,prePractice.practice.outcomes.length);
    stage='section transition';
    const group=ob.getByRole('group',{name:'Explore the app'});
    assert.equal(await group.count(),1);assert.equal(await group.getByRole('button').count(),4);
    await group.locator('[data-ob-route="flow"]').focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>!OB.open&&S.tab===TAB.RITUAL);
    assert.deepEqual((await snapshot(page)).practice,final.practice);
    stage='real Ritual page repeat practice';
    const structured=page.getByRole('region',{name:'Becoming practices'});
    await structured.waitFor();
    const practice=structured.locator('.rv-card').filter({hasText:'Speak for myself'});
    assert.equal(await practice.count(),1);
    const legacy=JSON.stringify((await snapshot(page)).rituals);
    await practice.getByRole('button',{name:'Start practice',exact:true}).click();
    await practice.getByRole('button',{name:'I completed it',exact:true}).click();
    await practice.getByRole('button',{name:'No change',exact:true}).click();
    const repeated=await snapshot(page);
    assert.equal(repeated.practice.practice_events.length,final.practice.practice_events.length+1);
    assert.equal(repeated.practice.evidence.length,final.practice.evidence.length+1);
    assert.equal(repeated.practice.outcomes.length,final.practice.outcomes.length);
    assert.equal(JSON.stringify(repeated.rituals),legacy);
    assert.equal(errors.length,0,errors.join('\n'));
    console.log('PASS',scenario.width,scenario.journal?'Journal':'onboarding',scenario.partial?'partial':'full',JSON.stringify(receipt));passed++;
   }catch(e){console.error('FAIL',scenario.width,stage,e);failed.push({width:scenario.width,journal:scenario.journal,stage,message:String(e),pageErrors:errors});}finally{await page.close();}
  }
 }finally{await browser.close();}
 console.log(passed+' native vertical browser scenarios passed. Not physical-device or submission acceptance.');
 console.log('VERTICAL_RESULT '+JSON.stringify({passed,failed}));
 if(failed.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
