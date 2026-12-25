#!/usr/bin/env node
/* ============================================================
   WHAT THE CORE JOURNEY COUNT SENDS. 24 December, docs/KPI-REGISTER.md.

        NODE_PATH=$(npm root -g) node tests/actcount.js
        ACTCOUNT_HTML=file   runs against another build, for checking the checker

   The page is served at its own address, https://atuned.world, by this gate
   and never by the network, because the count is off everywhere else. The
   Worker is a stand in that keeps every request whole.

     PRESS     opening the page counts nothing, a press counts the day once
     STEP      a real save with a story in it sends its step, once a day,
               through a second save and through a reload
     BARE      every request is one word off the list: no other key, no sign
               in, no first visit code, no device code, nothing of the story
     FAIL      with the Worker down the save still lands, nothing is said, and
               the step goes with the next one
     REFUSED   a refusal is not asked again
     OFF       a copy opened from another address, a worked example and the
               owner's own browser count nothing

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST: it fails PRESS and
   STEP by name, because nothing was ever sent.
   ============================================================ */
const fs=require('fs'), path=require('path');
const {chromium}=require('playwright');
const HTML=fs.readFileSync(process.env.ACTCOUNT_HTML||path.join(__dirname,'..','source.html'),'utf8');
let P=0,F=0;
const ok=(c,m)=>{ if(c){P++;console.log('  ok   '+m);}else{F++;console.log('  FAIL '+m);} };
const STEPS=['day','loop.start','story.day','address.first','ritual.day','challenge.level','loop.done'];
const WORD='Quillfeather';

async function open(b,opt){
 opt=opt||{};
 const ctx=await b.newContext({viewport:{width:1600,height:1000}});
 const box={acts:[],status:200,ctx,errs:[]};
 await ctx.route('**/*',async r=>{
  const q=r.request(), u=new URL(q.url());
  if(u.protocol==='data:'||u.protocol==='blob:')return r.continue();
  if(u.pathname==='/atuned.html')return r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:HTML});
  const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
  if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
  if(u.pathname==='/v1/act'){
   box.acts.push({body:q.postData(),headers:q.headers(),url:q.url(),method:q.method()});
   if(box.status===0)return r.abort();
   return r.fulfill({status:box.status,headers:H,contentType:'application/json',body:box.status===200?'{"ok":true}':'{"error":"x"}'});}
  return r.fulfill({status:404,headers:H,contentType:'application/json',body:'{"error":"stand in"}'});});
 box.page=await ctx.newPage();
 box.page.on('pageerror',e=>box.errs.push(String(e)));
 box.go=async()=>{await box.page.goto((opt.at||'https://atuned.world')+'/atuned.html',{timeout:180000});
  await box.page.waitForFunction(()=>typeof pPersist==='function'&&typeof CURP!=='undefined'&&typeof render==='function',null,{timeout:180000});
  /* CHANGED 25 December: the functions stand before the page has started, and a press then reached no listener */
  await box.page.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:180000});
  await box.page.waitForTimeout(400);};
 await box.go();
 box.words=()=>box.acts.map(a=>{try{return JSON.parse(a.body).act;}catch(e){return a.body;}});
 /* a story put on the person's own record and saved by the product's own writer */
 box.story=()=>box.page.evaluate(w=>{
  const p=PROFILES.find(x=>!(typeof showOnly==='function'&&showOnly(x)))||CURP; CURP=p;
  p.story=p.story||{}; p.story.entries=(p.story.entries||[]).concat([{t:new Date().toISOString(),text:'My '+w+' story'}]);
  return pPersist();},WORD);
 /* waits for the count a check expects, up to ninety seconds on a loaded
    machine, then a moment more so one request too many is still seen */
 box.wait=async n=>{const t=Date.now(); while(box.acts.length<(n||0)&&Date.now()-t<90000)await box.page.waitForTimeout(50);
  await box.page.waitForTimeout(400);};
 return box;}

(async()=>{
 const b=await chromium.launch(process.env.PW_EXE?{executablePath:process.env.PW_EXE}:{}); require('./intro.js').pressFilm(b);
 const count=(x,k)=>x.words().filter(w=>w===k).length;

 console.log('\nPRESS');
 let x=await open(b);
 ok(x.acts.length===0,'opening the page counts nothing: '+x.words().join(' '));
 await x.page.keyboard.press('Shift'); await x.wait(1);
 ok(count(x,'day')===1,'a press counts the day: '+x.words().join(' '));
 await x.page.keyboard.press('Shift'); await x.page.mouse.click(5,5); await x.wait();
 ok(count(x,'day')===1,'and a second press counts nothing more');

 console.log('\nSTEP');
 ok(await x.story()===true,'the save landed'); await x.wait(3);
 ok(count(x,'loop.start')===1&&count(x,'story.day')===1,'a first story sends the start and the story: '+x.words().join(' '));
 await x.story(); await x.wait();
 ok(x.acts.length===3,'a second story the same day sends nothing: '+x.words().join(' '));
 await x.go(); await x.page.keyboard.press('Shift'); await x.wait();
 ok(x.acts.length===3,'and neither does a reload: '+x.words().join(' '));

 console.log('\nBARE');
 ok(x.acts.length>0&&x.acts.every(a=>{const o=JSON.parse(a.body); return Object.keys(o).join()==='act'&&STEPS.includes(o.act);}),'every request is one word off the list and no other key');
 const all=JSON.stringify(x.acts);
 const ids=await x.page.evaluate(()=>['source.voicedev','funnel.session','source.auth'].map(k=>localStorage.getItem(k)).filter(Boolean));
 ok(x.acts.length>0&&!all.includes(WORD)&&!/authorization|x-funnel|cookie/i.test(all)&&!ids.some(i=>all.includes(i))&&x.acts.every(a=>!/\?/.test(a.url)),'and carries no story, sign in, first visit code or device code');
 ok(x.errs.length===0,'no page errors '+x.errs.join(' | ')); await x.ctx.close();

 console.log('\nFAIL');
 x=await open(b); x.status=0;
 const said=await x.page.evaluate(()=>{window.__said=[]; const s=window.status; window.status=function(m){window.__said.push(String(m)); return s.apply(this,arguments);}; return true;});
 ok(said&&await x.story()===true,'with the Worker down the save still lands'); await x.wait(2);
 const tried=x.acts.length;
 ok(tried===2&&(await x.page.evaluate(()=>window.__said.length))===0,'both steps were tried and nothing was said about it: '+tried);
 x.status=200; await x.page.keyboard.press('Shift'); await x.wait(tried+3);
 ok(x.words().slice(tried).sort().join(' ')==='day loop.start story.day','what waited goes with the next one: '+x.words().slice(tried).join(' '));
 await x.ctx.close();

 console.log('\nREFUSED');
 x=await open(b); x.status=429; await x.page.keyboard.press('Shift'); await x.wait(1);
 x.status=200; await x.story(); await x.wait(3);
 ok(count(x,'day')===1&&count(x,'story.day')===1,'a refused step is not asked again: '+x.words().join(' ')); await x.ctx.close();

 console.log('\nOFF');
 x=await open(b,{at:'https://preview.example'}); await x.page.keyboard.press('Shift'); await x.story(); await x.wait();
 ok(x.acts.length===0,'a copy at another address counts nothing: '+x.words().join(' ')); await x.ctx.close();
 x=await open(b);
 const shown=await x.page.evaluate(()=>{const p=blankProfile('example'); SHOW_RECS.push(p); PROFILES.push(p); CURP=p;
  p.story.entries.push({t:new Date().toISOString(),text:'x'}); return showOnly(p)&&pPersist();});
 await x.wait();
 ok(shown===true&&x.acts.length===0,'a worked example saves and counts nothing: '+x.words().join(' '));
 await x.page.evaluate(()=>{if(typeof planOwnerSet==='function')planOwnerSet(true);}); await x.page.keyboard.press('Shift'); await x.wait();
 await x.page.evaluate(()=>planOwnerSet(false)); await x.go(); await x.page.keyboard.press('Shift'); await x.story(); await x.wait();
 ok(x.acts.length===0,'a browser that has opened the owner account counts nothing, after signing out too: '+x.words().join(' '));
 await x.ctx.close(); await b.close();
 console.log('\n'+P+' passed, '+F+' failed'); process.exit(F?1:0);
})().catch(e=>{console.log('FAIL the gate itself stopped: '+(e&&e.stack||e)); process.exit(1);});
