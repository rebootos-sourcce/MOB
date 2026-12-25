#!/usr/bin/env node
/* ============================================================
   ONE CHECK ON EVERY SOURCE AI LINE, the page half. Stage 5 of the Source AI
   Companion plan (3 December), in a real browser, from the repo root, under
   the shared browser slot:

        NODE_PATH=$(npm root -g) tools/gate-lock.sh node tests/srclinepage.js
        SRCLINE_HTML=file      runs against another build, for checking the checker

   tests/srcline.js proves the check on the engine. This proves the door: that
   every place the Source AI mark is drawn asks it, that nothing is shown,
   spoken or read out around it, and that the shipped surfaces hold nothing.

   WHAT IT HOLDS
     FIXED     every fixed line a caller can reach passes the door, in the
               context it is said in
     SURFACES  every tab and every Insight selection, on every example
               profile, draws its marked lines through the door, and none is
               held (lines checked and held, read off the run)
     TALK      a real conversation: every Source AI row passes, the screen
               reader line is the reply, and the good line is said once and
               not again
     FALLBACK  a bad line planted first in a composer's list is passed over for
               the next line in the list that passes, never swapped for filler
     EXITS     the printed reply and the voice both refuse a bad line, and the
               safety line is spoken straight, never read by the check
     HOVER     the mark's hover says how many lines were checked and held,
               read live

   CHECKED AGAINST THE BUILD FROM BEFORE THIS CHANGE FIRST, the standing rule:
   run with SRCLINE_HTML at main's 3854e2a4 build it fails at FIXED, by name,
   because the door does not exist there, and passes on this one.
   ============================================================ */
'use strict';
const path=require('path');
const {chromium}=require('playwright');
const SEED=require('./seed.js');
const SRC=process.env.SRCLINE_HTML?path.resolve(process.env.SRCLINE_HTML):path.resolve(__dirname,'..','source.html');
const CHROME=process.env.CHROME||chromium.executablePath();
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};

async function open(browser){
 const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
 await ctx.addInitScript(SEED.FULL_SIGHT); await ctx.addInitScript(SEED.LCOL_SEED);
 const pg=await ctx.newPage(); pg.errs=[]; pg.on('pageerror',e=>pg.errs.push(String(e.message)));
 await pg.goto('file://'+SRC+'?dev=1',{waitUntil:'load'});
 await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});
 await pg.waitForTimeout(600);
 await pg.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
 pg.ctx=ctx; return pg;}

(async()=>{
 const browser=await chromium.launch({executablePath:CHROME});
 require('./net.js').guardBrowser(browser);
 try{
 g('FIXED · every fixed line a caller can reach passes the door');
 {const pg=await open(browser);
  const r=await pg.evaluate(()=>{
   if(typeof srcLineOk!=='function')return {missing:true};
   const flat=o=>[].concat(...Object.keys(o||{}).map(k=>[].concat(o[k]).filter(x=>typeof x==='string')));
   setTab(TAB.STORY); render();
   const was=ST_TEXT; ST_TEXT='I was afraid all night.';
   const talk=srcTalkCtx({passed:false,last:''});
   const out=[], one=(l,c,from)=>{if(l)out.push({l:l,from:from,ok:srcVetLine(l,c).ok,why:srcVetLine(l,c).fails.map(f=>f.n+' '+f.why).join('; ')});};
   SRC_HEARD.forEach(l=>one(l,talk,'SRC_HEARD'));
   flat(SRC_ACT_SAY).forEach(l=>one(l,talk,'SRC_ACT_SAY'));
   if(typeof SRC_QUIET_ACT!=='undefined')flat(SRC_QUIET_ACT).forEach(l=>one(l,talk,'SRC_QUIET_ACT'));
   flat(SRC_VSTAT).forEach(l=>one(l,talk,'SRC_VSTAT'));
   one(SRC_OPEN,talk,'SRC_OPEN'); one(srcOpen(),talk,'srcOpen');
   if(typeof SRC_LISTENING==='string')one(SRC_LISTENING,talk,'SRC_LISTENING');
   if(typeof SRC_NOD_LINES!=='undefined')SRC_NOD_LINES.forEach(l=>one(l,talk,'SRC_NOD_LINES'));
   if(typeof SRC_SPACE==='string')one(SRC_SPACE,talk,'SRC_SPACE');
   one(srcNone(),talk,'srcNone');
   one('Here is what I picked up. Tell me where I am off.',srcTalkCtx({target:null,passed:false,last:''}),'the verdict header');
   ['Sure. I’ll just listen.','I’ll keep listening.','Sure, no advice. I’ll just listen.','No problem, skip it.'].forEach(l=>one(l,talk,'the four acts'));
   one(SRC_INTRO_SAY,{kind:'reading'},'SRC_INTRO_SAY');
   one(AV_AI_DONE,{kind:'talk',text:'',ledger:null,target:null},'AV_AI_DONE');
   ST_TEXT=was;
   return {out:out};});
  ok(!r.missing,'the door exists on this build (srcLineOk)');
  if(!r.missing){
   r.out.filter(x=>!x.ok).forEach(x=>ok(false,'held: '+JSON.stringify(x.l)+' ('+x.from+') '+x.why));
   console.log('  fixed lines read: '+r.out.length+', held: '+r.out.filter(x=>!x.ok).length);
   ok(r.out.length>20&&r.out.every(x=>x.ok),'every fixed line passes');}
  ok(!pg.errs.length,'no page errors: '+pg.errs.slice(0,2).join(' | '));
  await pg.ctx.close();
  if(r.missing)throw new Error('no door on this build, nothing further can be read');}

 g('SURFACES · every tab and every Insight selection on every example profile');
 {const pg=await open(browser);
  const r=await pg.evaluate(()=>{
   const held=[], orig=srcVetLine, before=JSON.parse(JSON.stringify(SRC_LINE_TALLY));
   window.srcVetLine=function(l,c){const v=orig(l,c); if(!v.ok)held.push(v.kind+' '+String(l).slice(0,120)+' => '+v.fails.map(f=>f.n).join()); return v;};
   const errs=[];
   for(let pi=0;pi<PEOPLE.length;pi++){
    try{loadP(pi);}catch(e){errs.push('load '+pi+' '+e.message);continue;}
    TABDEF.forEach(t=>{try{setTab(t.k);render();}catch(e){errs.push(PEOPLE[pi].nm+' '+t.k+' '+e.message);}});
    try{setTab(TAB.FIELD); const s=computeSeen(); if(!s.unread)
     [].concat(s.hys||[],s.sabs||[],s.cxs||[]).slice(0,12).forEach(p=>{S.pin=p; runDrill(p); render();});}
    catch(e){errs.push(PEOPLE[pi].nm+' field '+e.message);}}
   window.srcVetLine=orig;
   return {held:held, errs:errs, people:PEOPLE.length, tabs:TABDEF.length,
    checked:SRC_LINE_TALLY.checked-before.checked, heldN:SRC_LINE_TALLY.held-before.held};});
  console.log('  '+r.people+' profiles, '+r.tabs+' tabs each, lines checked: '+r.checked+', held: '+r.heldN);
  ok(!r.errs.length,'every surface renders: '+r.errs.slice(0,3).join(' | '));
  ok(r.checked>100,'the surfaces really ask the door, '+r.checked+' distinct lines');
  ok(r.heldN===0&&!r.held.length,'no shipped line is held: '+JSON.stringify(r.held.slice(0,4)));
  ok(!pg.errs.length,'no page errors: '+pg.errs.slice(0,2).join(' | '));
  await pg.ctx.close();}

 g('TALK · a real conversation, through srcTurnCommit and srcPaint');
 {const pg=await open(browser);
  const r=await pg.evaluate(async()=>{
   setTab(TAB.STORY); render();
   const out=[];
   for(const t of ['Work was rough today.','I was shaking the whole time but I did the presentation anyway.',
    'I was scared again but I spoke up in the meeting anyway.','My sister called last night.']){
    srcTurnCommit(t); render(); await new Promise(r=>setTimeout(r,60));
    /* a first turn on a cold page waits for the talk capability check, up to
       SRC_STARTUP_WAIT_MS (20 December, ui/storyui.js), and shows nothing
       while it does; the line is read once the turn has settled */
    for(let i=0;i<40&&SRC_CHAT.some(x=>x.mp);i++)await new Promise(r=>setTimeout(r,50));
    const rows=SRC_CHAT.filter(x=>x.w==='src'), q=rows.length?rows[rows.length-1].q:'';
    out.push({t:t, q:q, live:(document.getElementById('srcsay')||{}).textContent||''});}
   const ctx=srcTalkCtx({passed:false,last:''});
   return {out:out, /* each row is read against the line that came before it: the newest one, read as if it had already been said, only
      ever repeats itself */
    rows:SRC_CHAT.filter(x=>x.w==='src').map((x,i,all)=>({q:x.q, ok:srcVetLine(x.q,Object.assign({},ctx,{kind:'talk',prev:i?all[i-1].q:''})).ok}))};});
  r.out.forEach(x=>console.log('  me  '+x.t+'\n  src '+x.q));
  ok(r.rows.length>=4&&r.rows.every(x=>x.ok),'every Source AI row passes the door: '+JSON.stringify(r.rows.filter(x=>!x.ok)));
  ok(r.out.every(x=>x.live===x.q),'the screen reader line is the reply, every turn');
  const good='You were shaking the whole time but you did the presentation anyway.';
  ok(r.out[1].q.indexOf(good)>=0,'the strength is said back in the person’s own words: '+JSON.stringify(r.out[1].q));
  ok(r.out.filter(x=>/but you (did|spoke)/.test(x.q)).length===1,'and said once in the conversation, not again on the next strength');
  ok(!pg.errs.length,'no page errors: '+pg.errs.slice(0,2).join(' | '));
  await pg.ctx.close();}

 g('FALLBACK · a bad line first in the list is passed over for the next that passes');
 {const pg=await open(browser);
  const r=await pg.evaluate(async()=>{
   setTab(TAB.STORY); render();
   SRC_HEARD.unshift('You will be fine.','I know how you feel.');
   const t0=SRC_LINE_TALLY.held;
   srcTurnCommit('Work was rough today.'); render(); await new Promise(r=>setTimeout(r,60));
   const rows=SRC_CHAT.filter(x=>x.w==='src');
   return {q:rows[rows.length-1].q, held:SRC_LINE_TALLY.held-t0};});
  console.log('  reply: '+JSON.stringify(r.q)+', held on the way: '+r.held);
  ok(r.q!=='You will be fine.'&&r.q!=='I know how you feel.','neither planted line is said');
  ok(!!r.q,'and the turn is still answered, by a line from the same list');
  ok(r.held>=2,'both planted lines were read and held, and counted');
  await pg.ctx.close();}

 g('EXITS · the printed reply and the voice refuse a bad line; the safety line is spoken straight');
 {const pg=await open(browser);
  const r=await pg.evaluate(()=>{
   setTab(TAB.STORY); render();
   ST_TEXT='I was afraid all night.';
   const calls=[]; window.authVoice=function(t){calls.push(String(t)); return new Promise(function(){});};
   window.srcVoiceWhyNot=function(){return '';};
   const bad=srcReplyHtml('You will be fine.'), good=srcReplyHtml('I hear you.');
   stSrcSpeak('You will be fine.',{quiet:true});
   stSrcSpeak('I hear you.',{quiet:true});
   stSrcSpeak('It sounds like Grandiosity.',{quiet:true,kind:'talk'});
   const crisis=CRISIS_SAY.entry;
   stSrcSpeak(crisis,{quiet:true,force:true});
   /* every safety line passes every door and is not counted: insightrail
      caught the rail's CRISIS_SAY.q held the first time every site was routed */
   const t0=SRC_LINE_TALLY.checked, says=Object.keys(CRISIS_SAY).filter(k=>typeof CRISIS_SAY[k]==='string').map(k=>CRISIS_SAY[k]);
   const allSafe=says.every(s=>srcLineOk(s,{kind:'talk',text:''})&&srcLineOk(s,{kind:'reading'})), uncounted=SRC_LINE_TALLY.checked===t0;
   return {bad:bad, good:good, calls:calls, crisis:crisis, says:says.length, allSafe:allSafe, uncounted:uncounted};});
  ok(r.bad==='','the printed reply draws nothing for a held line');
  ok(/src-mk/.test(r.good)&&/I hear you/.test(r.good),'and draws the mark and the words for a line that passes');
  ok(!r.calls.some(c=>/fine|Grandiosity/.test(c)),'the voice is never handed a held line: '+JSON.stringify(r.calls));
  ok(r.calls.some(c=>/I hear you/.test(c)),'the voice is handed a line that passes');
  ok(r.calls.some(c=>c.indexOf(r.crisis.slice(0,30))>=0),'the safety line is spoken straight, never read by the check');
  ok(r.says>0&&r.allSafe,'every one of the '+r.says+' safety lines passes every door, as talk and as a reading');
  ok(r.uncounted,'and none of them is counted as a line checked');
  await pg.ctx.close();}

 g('HOVER · the mark says how many lines were checked and held, read live');
 {const pg=await open(browser);
  /* 19 December, Field round 14: the comp draws the Field's reading with no
     Source AI mark beside its section names, so the mark is read where the
     same reading still draws it, the Summary */
  /* 21 December: that setup draws no visible mark. The Summary's only one on a loaded profile is
     the Insight rail's, which Field round 14 hides on every tab (head.html, .ins-rg .src-mk), and
     a SeaQ reading needs a pinned tree and a press. So this failed on 7fb1677bf, before the talk
     change, with the same 22 and 1, measured by running this file on that commit's own
     source.html. The Summary's Talk panel (sumTalkPanel) is the live place a mark is drawn on it:
     one line that passes the check and one the check holds, so the mark is read where it is
     visible, and the held line is shown to draw nothing. */
  await pg.evaluate(()=>{loadP(1); setTab(TAB.SUMMARY); render(); SUM_TALK.turns=[{w:'src',t:'I hear you.'},{w:'src',t:'You will be fine.'}]; sumTalkPaint();});
  await pg.waitForTimeout(400);
  const mk=await pg.$$('.src-mk');
  let vis=null; for(const m of mk){const b=await m.boundingBox(); if(b&&b.width>0){vis=m; break;}}
  ok(!!vis,'a mark is on screen');
  ok(!(await pg.evaluate(()=>/will be fine/.test(document.body.innerText))),'and the held line beside it is not printed');
  if(vis){await vis.hover(); await pg.waitForTimeout(500);
   const t=await pg.evaluate(()=>{const e=document.getElementById('tip'); return e?e.textContent:'';});
   const want=await pg.evaluate(()=>SRC_LINE_TALLY.checked);
   console.log('  hover: '+JSON.stringify(t.slice(0,240)));
   ok(/checked/.test(t)&&/held back/.test(t),'the hover carries the count');
   ok(t.indexOf(String(want)+' line')>=0,'and it is the live count, '+want);}
  await pg.ctx.close();}
 }catch(e){F++; console.log('  FAIL  '+e.message);}
 await browser.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);})();
