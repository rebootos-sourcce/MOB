#!/usr/bin/env node
/* ============================================================
   WHAT A RE-READ OF OLD STORIES COSTS, MEASURED. Built 18 December for the
   ruling "The sniffer re-reads old stories as it improves, quietly"
   (DECISIONS.md): a sweep that re-parses every entry whose lex stamp is
   behind LEX_VERSION. This tool prints what one parseStoryEntry costs at a
   given text length, and what a whole year of entries costs, so the budget
   in WHATS-RUNNING.md is read off a run and not typed.

   Why it needs re-running. scanStory does one indexOf pass over the text per
   lexicon key (LEX, ADJ2CHG, PHRASES), so the cost is the number of keys
   times the length of the text. Both grow: the lexicon every time a word is
   added, the text every time someone speaks a long entry. A number measured
   today is wrong after the next lexicon pass.

   The corpus is the build's own example histories (EXDEPTH_HIST), joined and
   cut to length, so the hit density is real story text and not lorem ipsum.

     node tools/sweepcost.js                     node, this machine
     NODE_PATH=/opt/node22/lib/node_modules node tools/sweepcost.js --browser
                                                 real Chromium on source.html,
                                                 at 1x, 4x and 6x CPU throttle.
                                                 4x is the mid tier phone the
                                                 Lighthouse default stands for.
   ============================================================ */
'use strict';
const path=require('path');
const ROOT=path.resolve(__dirname,'..');

/* runs in node and, as text, inside the page; reads only engine globals */
function measure(E){
 const pool=Object.values(E.EXDEPTH_HIST).flatMap(h=>(h.e||[]).map(x=>x[1])).join(' ');
 const now=()=>(typeof performance!=='undefined'?performance:require('perf_hooks').performance).now();
 const out={lexKeys:Object.keys(E.LEX).length, perEntry:{}, year:{}};
 [200,500,1500,5000].forEach(len=>{
  for(let i=0;i<5;i++)E.parseStoryEntry({text:pool.slice(0,len)});
  const per=[];
  for(let i=0;i<40;i++){const o=(i*13)%Math.max(1,pool.length-len), a=now();
   E.parseStoryEntry({text:pool.slice(o,o+len)}); per.push(now()-a);}
  per.sort((a,b)=>a-b);
  out.perEntry[len]={p50:+per[20].toFixed(2), p95:+per[38].toFixed(2)};});
 [[365,500],[365,1500]].forEach(([n,len])=>{
  const ents=[];
  for(let i=0;i<n;i++){const o=(i*7)%Math.max(1,pool.length-len); ents.push({text:pool.slice(o,o+len)});}
  const a=now(); ents.forEach(e=>E.parseStoryEntry(e));
  out.year[n+' x '+len]=Math.round(now()-a);});
 return out;}

function print(label,r){
 console.log(label+'  (lexicon keys '+r.lexKeys+')');
 Object.keys(r.perEntry).forEach(k=>console.log('  one entry, '+k+' chars: p50 '+r.perEntry[k].p50+' ms, p95 '+r.perEntry[k].p95+' ms'));
 Object.keys(r.year).forEach(k=>console.log('  whole sweep, '+k+' chars: '+r.year[k]+' ms'));}

(async()=>{
 if(process.argv.indexOf('--browser')<0){
  const E=require(path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js')));
  print('node',measure(E)); return;}
 const {chromium}=require('playwright');
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()}), pg=await b.newPage();
 await pg.goto('file://'+path.join(ROOT,'source.html'));
 await pg.waitForFunction(()=>typeof parseStoryEntry==='function'&&typeof EXDEPTH_HIST!=='undefined',null,{timeout:60000});
 const cdp=await pg.context().newCDPSession(pg), src='('+measure.toString()+')';
 for(const rate of [1,4,6]){
  await cdp.send('Emulation.setCPUThrottlingRate',{rate});
  const r=await pg.evaluate(s=>eval(s)({EXDEPTH_HIST,LEX,parseStoryEntry}),src);
  print('chromium, '+rate+'x CPU throttle',r);}
 await b.close();})().catch(e=>{console.error(e);process.exit(1);});
