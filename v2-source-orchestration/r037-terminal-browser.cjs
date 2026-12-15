'use strict';
// Real browser gate for the V2 terminal host. A synthetic saved release receipt
// is seeded at the boundary; this does NOT prove story entry or release execution.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('../tests/net.js').guardBrowser(browser);
 let count=0;
 async function boot(page){
  await page.goto(FILE+'?dev=1',{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});
  await page.evaluate(()=>setTab(TAB.SETTINGS));
  await page.click('#acobv2');
  await page.waitForFunction(()=>OB.open&&OB.v2Preview);
  await page.evaluate(()=>{
   const t=new Date().toISOString(),text='I feel ashamed and my chest is tight when I speak up at work.',run='release_r037_browser';
   CURP.story.entries.push({t,text,imprints:3,bands:{},ob:{yes:[46],no:[]}});
   if(!relHitExecute(CURP,run,[],t).ok||!pSave())throw Error('fixture save refused');
   OB.rec=false;OB.step=OB_END;OB.v2Return={run,lines:4,planned:4,addrs:[46],confirmation:{ok:true,saved:true,answersSaved:true,t,text}};
   if(!obV2PracticeContext(46))throw Error('fixture does not satisfy actual host context');
   obRender();
  });
  await page.locator('#obv2goal').waitFor();
 }
 async function record(page){return page.evaluate(()=>{
  const raw=JSON.parse(STORE.get(PKEY)).filter(p=>p.id===CURP.id);
  if(raw.length!==1)throw Error('wrong durable profile');
  const v=validateProfile(raw[0],{stored:true});
  if(!v.ok)throw Error('invalid durable profile');
  return v.profile.practice;
 });}
 async function proposal(page){
  await page.locator('#obv2goal').fill('Speak for myself');
  await page.locator('#obv2behavior').fill('State one need clearly');
  await page.getByRole('button',{name:'Review practice',exact:true}).click();
  await page.getByRole('button',{name:'Accept practice',exact:true}).waitFor();
 }
 async function action(page,name){await page.getByRole('button',{name,exact:true}).click();}
 try{
  for(const viewport of [{width:1600,height:1000},{width:390,height:844}]){
   for(const route of ['discover','play','flow','embody']){
    const page=await browser.newPage({viewport});
    try{
     const errors=[];page.on('pageerror',e=>errors.push(e.message));
     await boot(page);
     const before=await record(page);
     await proposal(page);assert.deepEqual(await record(page),before,'proposal must not write');
     await action(page,'Accept practice');
     let P=await record(page);
     assert.equal(P.rituals.length,before.rituals.length+1);
     assert.equal(P.practice_events.length,before.practice_events.length);
     await action(page,'Start practice');
     await action(page,'Interrupt');await action(page,'Resume practice');await action(page,'I completed it');
     P=await record(page);
     assert.equal(P.practice_events.length,before.practice_events.length+1);
     const event=P.practice_events.find(x=>x.ritual_id===P.rituals[P.rituals.length-1].id);
     assert(event);assert.equal(event.status,'completed');
     assert.equal(P.evidence.length,before.evidence.length);assert.equal(P.outcomes.length,before.outcomes.length);
     await action(page,'No change');
     P=await record(page);assert.equal(P.evidence.length,before.evidence.length+1);assert.equal(P.outcomes.length,before.outcomes.length);
     const group=page.getByRole('group',{name:'Explore the app'});assert.equal(await group.getByRole('button').count(),4);
     await group.locator('[data-ob-route="'+route+'"]').focus();await page.keyboard.press('Enter');
     await page.waitForFunction(()=>!OB.open);
     assert(await page.evaluate(route=>S.tab===({discover:TAB.REFLECT,play:TAB.ENERGY,flow:TAB.RITUAL,embody:TAB.KNOW})[route],route));
     assert.deepEqual(await record(page),P,'terminal navigation cannot alter practice');
     assert.equal(errors.length,0,errors.join('\n'));
     count++;console.log('PASS saved terminal practice',viewport.width,route);
    }finally{await page.close();}
   }
   const page=await browser.newPage({viewport});
   try{
    await boot(page);const before=await record(page);await proposal(page);
    await page.evaluate(()=>{
     const e=CURP.story.entries.find(e=>e.t===OB.v2Return.confirmation.t);
     e.ob={yes:[],no:[46]};if(!pSave())throw Error('fixture refusal save failed');
    });
    await action(page,'Accept practice');
    assert.deepEqual(await record(page),before,'revoked consent cannot accept practice');
    assert.equal(await page.getByRole('button',{name:'Start practice',exact:true}).count(),0);
    count++;console.log('PASS revoked consent',viewport.width);
   }finally{await page.close();}
  }
 }finally{await browser.close();}
 console.log(count+' real browser boundary scenarios passed (synthetic saved release fixture; not full vertical slice)');
})().catch(e=>{console.error(e);process.exitCode=1;});
