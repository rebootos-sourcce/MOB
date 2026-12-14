'use strict';
// Actual integrated app gate. Run after applying R018 patch and BUILD.sh.
// Run from MOB root: NODE_PATH=... node v2-source-orchestration/r018-navigation-browser.cjs
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 require('../tests/net.js').guardBrowser(browser);
 let n=0;
 try{
  for(const viewport of [{width:1600,height:1000},{width:390,height:844}]){
   for(const route of ['discover','play','flow','embody']){
    const page=await browser.newPage({viewport});
    try{
     const errors=[]; page.on('pageerror',e=>errors.push(e.message));
     await page.goto(FILE,{waitUntil:'load'});
     await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});
     await page.waitForSelector('#loginb-go',{timeout:8000});
     const before=await page.evaluate(()=>{
      loginClose();obOpen(true);OB.step=7;OB.commit={ok:false,why:'skip'};obRender();
      return JSON.stringify({story:CURP.story,practice:CURP.practice,meter:CURP.meter});
     });
     const group=page.getByRole('group',{name:'Explore the app'});
     assert.equal(await group.getByRole('button').count(),4);
     const button=group.locator('[data-ob-route="'+route+'"]');
     await button.focus(); await page.keyboard.press('Enter');
     await page.waitForFunction(()=>!OB.open);
     const state=await page.evaluate(route=>{
      const expected={discover:TAB.STORY,play:TAB.ENERGY,flow:TAB.RITUAL,embody:TAB.KNOW};
      return {tab:S.tab,expected:expected[route],journal:route!=='discover'||STV.dash===true,
       record:JSON.stringify({story:CURP.story,practice:CURP.practice,meter:CURP.meter}),
       release:!!RUN.open};
     },route);
     assert.equal(state.tab,state.expected,route+' actual route');
     assert.equal(state.journal,true,'Journal full view');
     assert.equal(state.release,false,'no practice started by navigation');
     assert.equal(state.record,before,'no new story, practice or meter mutation from route');
     assert.equal(errors.length,0,errors.join('\n'));
     n++; console.log('PASS',viewport.width,route);
    }finally{await page.close();}
   }
  }
 }finally{await browser.close();}
 console.log(n+' actual browser scenarios passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
