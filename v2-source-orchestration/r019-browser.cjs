'use strict';
// Real browser acceptance gate for R019 opt-in integration. Disposable contexts only.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('../tests/net.js').guardBrowser(browser);
 let count=0;
 async function boot(page,dev){
  await page.goto(FILE+(dev?'?dev=1':''),{waitUntil:'load'});
  await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});
  if(!dev){await page.waitForSelector('#loginb-go',{timeout:8000});await page.evaluate(()=>loginClose());}
  await page.evaluate(()=>setTab(TAB.SETTINGS));
  await page.waitForSelector('#acob');
 }
 try{
  for(const viewport of [{width:1600,height:1000},{width:390,height:844}]){
   for(const route of ['discover','play','flow','embody']){
    const page=await browser.newPage({viewport});
    try{
     const errors=[];page.on('pageerror',e=>errors.push(e.message));
     await boot(page,true);await page.click('#acobv2');
     await page.waitForFunction(()=>OB.open&&OB.v2Preview);
     const before=await page.evaluate(()=>{
      OB.step=OB_NSTEPS-1;OB.commit={ok:false,why:'skip'};obRender();
      return JSON.stringify({entries:CURP.story.entries,rituals:CURP.rituals,meter:CURP.meter,protocols:CURP.practice&&CURP.practice.protocols});
     });
     const group=page.getByRole('group',{name:'Explore the app'});
     assert.equal(await group.getByRole('button').count(),4);
     const button=group.locator('[data-ob-route="'+route+'"]');
     await button.focus();await page.keyboard.press('Enter');
     await page.waitForFunction(()=>!OB.open);
     const state=await page.evaluate(route=>{
      const expected={discover:TAB.STORY,play:TAB.ENERGY,flow:TAB.RITUAL,embody:TAB.KNOW};
      return {tab:S.tab,expected:expected[route],journal:route!=='discover'||STV.dash===true,
       record:JSON.stringify({entries:CURP.story.entries,rituals:CURP.rituals,meter:CURP.meter,protocols:CURP.practice&&CURP.practice.protocols}),
       release:!!RUN.open};
     },route);
     assert.equal(state.tab,state.expected,route);assert.equal(state.journal,true);
     assert.equal(state.release,false);assert.equal(state.record,before);
     assert.equal(errors.length,0,errors.join('\n'));count++;console.log('PASS',viewport.width,route);
    }finally{await page.close();}
   }
   const page=await browser.newPage({viewport});
   try{
    await boot(page,false);
    assert.equal(await page.locator('#acobv2').count(),0,'ordinary arrival hides developer option');
    await page.click('#acob');
    await page.waitForFunction(()=>OB.open);
    await page.evaluate(()=>{OB.step=OB_NSTEPS-1;OB.commit={ok:false,why:'skip'};obRender();});
    assert.equal(await page.locator('[data-ob-route]').count(),0,'V1 replay unchanged');
    await page.click('[data-ob="done"]');await page.waitForFunction(()=>!OB.open);
    count++;console.log('PASS',viewport.width,'ordinary replay');
   }finally{await page.close();}
  }
 }finally{await browser.close();}
 console.log(count+' real browser scenarios passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
