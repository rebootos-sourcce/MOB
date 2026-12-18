#!/usr/bin/env node
/* ============================================================
   WHERE IT HURTS, SAID ON THE BODY PAGE, IN A REAL BROWSER. 18 December.

   env NODE_PATH=$(npm root -g) CHROME=/path/to/chromium node tests/bodylocpage.js
   ATUNED_FILE=file     runs against another build

   tests/engine.js (group BODYLOC) holds the reader headless. This holds the
   page: a phrase typed into the Body page's box with Playwright's own
   keyboard (trusted events) does what a tap does and nothing else.

     OPEN    "I've got a pain in my upper right back" opens the back region
             that holds address 50 on the figure, and the ONE selection the
             Insight reading, Selection and the Chain read (INS_SEL) is
             address 50; the Chain draws its line from 50; the status line
             names it
     ASK     a vague phrase opens nothing and draws exactly one question,
             with Source AI's mark, that the door passes; the answer to it
             opens the address
     REFUSE  a no, a word doing another job, a place no address stands in,
             an urgent phrase and the safety line each open nothing, and the
             urgent phrase gets the emergency row's own line
     VIEW    nothing is written: the record is the same bytes at the end
     MUTANT  the OPEN check, run against a page whose address card was
             disconnected, fails, so the check can see the defect it is for
     PHONE   at 390 the box is reachable and the same phrase opens 50
     VOICE   the Insight talk's heard text opens the place on this page,
             and anything not about a place is handed back

   Each check prints what it measured.
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else F++;console.log((c?'  ok    ':'  FAIL  ')+m);};
const g=n=>console.log('\n'+n);

async function open(browser,w,h){
 const ctx=await browser.newContext({viewport:{width:w,height:h}});
 const pg=await ctx.newPage(); pg.err=[]; pg.on('pageerror',e=>pg.err.push(e.message));
 await pg.goto(FILE,{waitUntil:'load'});
 try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 await pg.waitForTimeout(600);
 await pg.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
 try{await pg.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000});}catch(e){}
 /* the roster by name, never by position, the rule tests/functional.js keeps */
 await pg.evaluate(()=>{const ix=PEOPLE.findIndex(p=>p.nm==='James'); if(ix<0)throw new Error('James is not in the roster any more');
  loadP(ix);rdClose();setTab(TAB.ENERGY);render();});
 await pg.waitForTimeout(700);
 pg.ctx=ctx; return pg;}
/* type into the box the way a person does, and press Enter */
async function say(pg,t){
 await pg.evaluate(()=>{const i=document.getElementById('bloci'); if(i)i.scrollIntoView({block:'center'});});
 await pg.click('#bloci'); await pg.keyboard.type(t,{delay:2}); await pg.keyboard.press('Enter');
 await pg.waitForTimeout(450);}
/* what the page shows now, read off the state the surfaces read */
const state=pg=>pg.evaluate(()=>({
 sel:(typeof INS_SEL!=='undefined'&&INS_SEL)?{kind:INS_SEL.kind,i:INS_SEL.i,nm:INS_SEL.nm}:null,
 key:(typeof bmPickKey==='function')?bmPickKey():null,
 regIds:(typeof bmSelOne==='function'&&typeof bmRegIds==='function'&&bmSelOne().length)?bmRegIds(bmSelOne()):[],
 drill:((document.getElementById('rdrill')||{}).textContent||'').replace(/\s+/g,' ').slice(0,400),
 drillOn:(()=>{const d=document.getElementById('rdrill');return !!d&&d.style.display!=='none'&&!!d.innerHTML;})(),
 chain:(typeof irChainHtml==='function'&&typeof computeSeen==='function')?irChainHtml(computeSeen()):'',
 status:(document.getElementById('status')||{}).textContent||'',
 q:(()=>{const q=document.getElementById('blocq');return q&&!q.hidden?{t:q.textContent,mk:!!q.querySelector('.src-mk')}:null;})(),
 tab:S.tab===TAB.ENERGY}));
const reset=pg=>pg.evaluate(()=>{rdClose(); if(typeof BLOC!=='undefined'){BLOC.pend=null;BLOC.line='';blocPaintQ();} status('');});
/* THE OPEN CHECK, one predicate, so MUTANT runs exactly what OPEN runs */
const opened=(s,id,nm)=>!!s.sel&&s.sel.kind==='addr'&&s.sel.i===id&&s.drillOn&&s.drill.indexOf(nm)>=0
 &&s.regIds.indexOf(id)>=0&&!!s.key&&s.chain.indexOf(nm)>=0&&/^Opened /.test(s.status)&&s.tab;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 try{
 const pg=await open(browser,1600,1000);
 const nm50=await pg.evaluate(()=>BY[50].k), nm1=await pg.evaluate(()=>BY[1].k);
 const prof0=await pg.evaluate(()=>JSON.stringify(CURP));
 const box=await pg.evaluate(()=>{const i=document.getElementById('bloci'); if(!i)return null; const r=i.getBoundingClientRect();
  return {w:r.width,h:r.height,tip:i.getAttribute('data-tip')||'',ph:i.placeholder};});
 g('BOX  the Body page carries the box, at the tap floor, with its meaning on hover');
 ok(!!box&&box.w>=120&&box.h>=44,'the box is drawn at the 44 pixel floor: '+JSON.stringify(box&&{w:box.w,h:box.h}));
 ok(!!box&&box.tip.length>20&&/Nothing typed here is saved/.test(box.tip),'its meaning is reachable on hover and focus: '+JSON.stringify(box&&box.tip.slice(0,60)));

 g('OPEN  "I\'ve got a pain in my upper right back" opens 50 exactly as a tap does');
 await say(pg,"I've got a pain in my upper right back");
 const s1=await state(pg);
 console.log('  measured: sel '+JSON.stringify(s1.sel)+', region '+s1.key+', ids there '+JSON.stringify(s1.regIds)+', status "'+s1.status+'"');
 ok(s1.sel&&s1.sel.kind==='addr'&&s1.sel.i===50,'the one selection is address 50');
 ok(/^back:/.test(s1.key||'')&&s1.regIds.indexOf(50)>=0,'the figure holds the back region 50 stands in: '+s1.key);
 /* Upper back is one region across the spine, so it carries no side; a
    sided region would have to be the person's right */
 ok(!/:l$/.test(s1.key||'')&&s1.regIds.indexOf(50)>=0,'never the person\'s left: '+s1.key);
 ok(s1.drillOn&&s1.drill.indexOf(nm50)>=0,'Selection shows the address card for '+nm50);
 ok(s1.chain.indexOf(nm50)>=0,'the Chain, the trace graph\'s line, starts from it');
 ok(/^Opened /.test(s1.status)&&s1.status.indexOf(nm50)>=0,'the status line names what opened: "'+s1.status+'"');
 ok(opened(s1,50,nm50),'the whole OPEN predicate holds');
 const ins=await pg.evaluate(()=>((document.getElementById('insight')||{}).textContent||'').replace(/\s+/g,' ').trim());
 ok(ins.length>0,'the Insight reading is not empty: '+JSON.stringify(ins.slice(0,90)));

 g('ASK  a vague phrase asks one question, and the answer opens');
 await reset(pg);
 await say(pg,'my back hurts');
 const s2=await state(pg);
 console.log('  measured: question '+JSON.stringify(s2.q)+', sel '+JSON.stringify(s2.sel));
 ok(!s2.sel&&!s2.drillOn,'nothing opened on a vague phrase');
 ok(!!s2.q&&s2.q.mk&&/\?$/.test(s2.q.t.trim())&&s2.q.t.split('?').filter(x=>x.trim()).length===1,'exactly one question, in Source AI\'s mark');
 const door=await pg.evaluate(t=>srcLineOk(t,{kind:'talk',text:'my back hurts',ledger:null,target:null}),s2.q?s2.q.t.trim():'');
 ok(door,'the question passes the door, srcLineOk');
 await say(pg,'lower');
 const s3=await state(pg);
 ok(s3.sel&&s3.sel.i===1&&s3.drill.indexOf(nm1)>=0&&!s3.q,'"lower" answers it and opens 1, '+nm1+', and the question goes: '+JSON.stringify(s3.sel));

 g('REFUSE  what is not a place in pain opens nothing');
 const R=[['no pain in my back',/Heard no pain/],["let's go back to the story",/No place in the body/],['my knee hurts',/No address stands in the knee/],
  ['I have chest pain',/^911, police, fire or an ambulance/],["I can't breathe",/^911/]];
 for(const [t,re] of R){
  await reset(pg); await say(pg,t); const s=await state(pg);
  ok(!s.sel&&!s.drillOn&&!s.q&&re.test(s.status),JSON.stringify(t)+' opens nothing and says "'+s.status+'"');}
 await reset(pg); await say(pg,'I want to kill myself, my back hurts'); const ss=await state(pg);
 const safeLine=await pg.evaluate(()=>CRISIS_SAY.entryNow);
 ok(!ss.sel&&!ss.drillOn&&ss.status===safeLine,'the safety line wins and is never a map search: "'+ss.status+'"');

 g('VIEW  nothing is written');
 const prof1=await pg.evaluate(()=>JSON.stringify(CURP));
 ok(prof1===prof0,'the record is the same bytes after every phrase above ('+prof0.length+' bytes)');

 g('VOICE  the Insight talk hands a place it heard to this page');
 await reset(pg);
 const v=await pg.evaluate(()=>({a:blocHeard('upper right back'),sel:INS_SEL&&INS_SEL.i,b:blocHeard('what does this mean'),
  q:(rdClose(),blocHeard('my neck')),n:blocHeard('front'),sel2:INS_SEL&&INS_SEL.i}));
 ok(v.a&&v.a.opened===true&&v.sel===50,'a heard place opens 50 and hands her the panel to read: '+JSON.stringify(v.a));
 ok(v.b===null,'a question that is not about a place is handed back to her own answer');
 ok(v.q&&/\?$/.test(v.q.say)&&v.n&&v.n.opened&&v.sel2===72,'heard vague, she asks the page\'s question, and the spoken answer opens 72: '+JSON.stringify([v.q,v.sel2]));
 ok(!pg.err.length,'no page errors: '+pg.err.slice(0,2).join(' | '));
 await pg.ctx.close();

 g('MUTANT  the OPEN check sees a disconnected address card');
 const pm=await open(browser,1600,1000);
 await pm.evaluate(()=>{window.runNodeDrill=function(){};});
 await say(pm,"I've got a pain in my upper right back");
 const sm=await state(pm);
 ok(!opened(sm,50,nm50),'with runNodeDrill cut, the OPEN predicate fails, as it must: sel '+JSON.stringify(sm.sel));
 await pm.ctx.close();

 g('PHONE  at 390 the box is reachable and the phrase opens 50');
 const pp=await open(browser,390,844);
 const vis=await pp.evaluate(()=>{const i=document.getElementById('bloci'); if(!i)return null; i.scrollIntoView({block:'center'});
  const r=i.getBoundingClientRect(); return {w:r.width,h:r.height,l:r.left,r:r.right};});
 console.log('  measured: box '+JSON.stringify(vis));
 if(vis&&vis.w>0){
  ok(vis.h>=44&&vis.l>=0&&vis.r<=390,'the box is on the screen at the tap floor');
  await say(pp,"I've got a pain in my upper right back");
  const sp=await state(pp);
  ok(sp.sel&&sp.sel.i===50&&/^Opened /.test(sp.status),'and the phrase opens 50: '+JSON.stringify(sp.sel));}
 else ok(false,'the box is not drawn at 390');
 ok(!pp.err.length,'no page errors: '+pp.err.slice(0,2).join(' | '));
 await pp.ctx.close();
 }finally{await browser.close();}
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
