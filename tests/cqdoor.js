#!/usr/bin/env node
/* ============================================================
   THE CQ DOOR ON THE INSIGHT RAIL. 22 December. node tests/cqdoor.js

   The owner, on the right rail: "Check to see if CQ works on the Insight
   panel. So far it doesn't. I click it, I get a little pop-up that says it
   doesn't work." The ring in the rail's upper right wears the gold CQ arc
   (rule 303, seaqIcon in ui/inforail.js) and on the Field, the Body, the
   Compass and Energetics it is the SeaQ talk door (fieldSayPress,
   ui/stksay.js). On a worked example that press went to showRefuse('talk')
   and the status line said "On your own profile, SeaQ reads a pattern aloud
   and talks it through with you. Open your own profile to run it." Every
   example the owner reviews on is a worked example, so the CQ mark he pressed
   answered with a refusal on exactly the profiles he looks at.

   WHAT IT HOLDS
     CQ1  on a worked example, the door on each rail page opens the CQ
          questions (the Avatar's Refine CQ face), and no refusal line is
          left in the status
     CQ2  the face it opens is the CQ face: the figure on the face is the
          figure the door's arc was drawn at
     CQ3  with nothing read, the door still says what puts a reading in, and
          never that it does not work
     CQ4  no page error

   Known bad first: on trunk fcf6b9901 CQ1 and CQ2 fail on every page, the
   tab stays where it was and the status reads the refusal.
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const SEED=require('./seed.js');
const SRC=path.resolve(__dirname,'..','source.html');
const CHROME=process.env.CHROME||chromium.executablePath();
let pass=0, fail=0;
const ok=(c,m)=>{ if(c)pass++; else{fail++; console.log('FAIL '+m);} };
(async()=>{
 const b=await chromium.launch({executablePath:CHROME});
 const ctx=await b.newContext({viewport:{width:1600,height:1000}});
 await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
 const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
 await pg.goto('file://'+SRC+'?dev=1');
 await pg.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
 await pg.waitForTimeout(500);
 for(const t of ['FIELD','ENERGY','COMPASS','ENERGETICS']){
  const pre=await pg.evaluate(t=>{
   if(AVS.popen)avqClose();
   for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='Lance 15')loadP(i);
   AV.face='story'; /* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB[t]); status('');
   var e=document.getElementById('sumhello'), c=e&&e.querySelector('svg.cqi');
   return {w:e?e.getBoundingClientRect().width:0, cq:c?c.getAttribute('data-cq'):null};},t);
  await pg.waitForTimeout(250);
  ok(pre.w>0&&pre.cq!=='','CQ1 '+t+': the door is drawn and wears a CQ arc, '+JSON.stringify(pre));
  await pg.click('#sumhello',{force:true}); await pg.waitForTimeout(500);
  const post=await pg.evaluate(()=>{
   var f=document.querySelector('#iqbody .iq-fig, #iqbody'), s=document.getElementById('status');
   return {tab:S.tab, face:AV.face, body:!!document.getElementById('iqbody'), text:(document.getElementById('iqbody')||{innerText:''}).innerText.slice(0,60),
    status:s?s.textContent:'', kind:s?s.getAttribute('data-kind'):''};});
  ok(post.tab===5&&post.face==='iq'&&post.body,'CQ1 '+t+': a press opens the CQ questions, '+JSON.stringify(post));
  ok(!/Open your own profile|does not work|cannot speak/i.test(post.status)&&post.kind!=='fail','CQ1 '+t+': no refusal is left in the status, '+JSON.stringify(post.status));
  const n=parseFloat(pre.cq), shown=parseFloat((post.text.match(/(\d+(?:\.\d+)?)\s*%/)||[])[1]);
  ok(isFinite(n)&&isFinite(shown)&&Math.round(n)===Math.round(shown),'CQ2 '+t+': the face reads the figure the arc was drawn at, '+JSON.stringify({arc:pre.cq,face:post.text}));
 }
 /* nothing read: the line says what puts a reading in */
 const blank=await pg.evaluate(()=>{
  if(AVS.popen)avqClose(); for(var i=0;i<PEOPLE.length;i++)if(PEOPLE[i].nm==='You')loadP(i);
  AV.face='story'; setTab(TAB.FIELD); status(''); return true;});
 await pg.click('#sumhello',{force:true}); await pg.waitForTimeout(300);
 const nr=await pg.evaluate(()=>document.getElementById('status').textContent);
 ok(/Record a story/.test(nr)&&!/does not work|doesn.t work/i.test(nr),'CQ3: with nothing read the door says what puts a reading in, '+JSON.stringify(nr));
 ok(errs.length===0,'CQ4: no page error, '+JSON.stringify(errs));
 await b.close();
 console.log(pass+' passed, '+fail+' failed'); process.exit(fail?1:0);
})();
