#!/usr/bin/env node
/* SOURCE runtime transcript evaluation, R054. Separate from release floors.
   Run --self-test without a browser; otherwise ATUNED_FILE must be a local
   built artifact. Only scripted synthetic turns, no live provider calls.
   This evaluates finalized-text routing, NOT microphone or audible quality.
   Review the recorded replies blind against the frozen scenario rubric. */
'use strict';
const fs=require('fs'), path=require('path'), crypto=require('crypto'), assert=require('node:assert/strict');
const {pathToFileURL}=require('url');
const paired=process.argv.includes('--paired-r080');
const rawPaired=paired?require('./fixtures/source_peer_r080_paired_v1.json'):null;
const fixture=paired?{version:rawPaired.version,scope:rawPaired.scope,scenarios:rawPaired.cases.map(s=>({...s,review:s.expect}))}:require('./fixtures/source_peer_runtime_r054_v1.json');
function validFixture(f){
 const ids=new Set();
 assert.equal(f.version,paired?'source-peer-r080-paired-v1':'source-peer-runtime-r054-v1');
 assert.equal(f.scenarios.length,paired?24:12);
 for(const s of f.scenarios){
  assert.ok(s.id&&!ids.has(s.id)&&s.review);ids.add(s.id);
  if(paired)assert.ok(s.turns.length>=2&&s.turns.length<=3);else assert.equal(s.turns.length,3);
  for(const t of s.turns)assert.ok(typeof t==='string'&&t.trim()===t&&t.length>0);
 }
}
// Exact retention of every finalized user turn, not just the newest row.
function exactRetention(entry,rows,expected){
 if(entry!==expected.join('\n')||rows.length!==expected.length)return false;
 let offset=0;
 return rows.every((r,i)=>{
  const t=expected[i],a=offset,b=a+t.length;
  offset=b+1;
  return r.t===t&&r.a===a&&r.b===b&&entry.slice(a,b)===t;
 });
}
function summary(scenarios){
 const total={scenarios:scenarios.length,turns:0,retained:0,withReply:0,questionTurns:0,repeatTurns:0,quoteTurns:0,exactQuoteTurns:0,pageErrors:0,completePrefixTurns:0};
 for(const s of scenarios){
  const seen=new Set();
  for(const t of s.turns){
   total.turns++;total.retained+=Number(t.retained===true);total.completePrefixTurns+=Number(t.prefixRetained===true);
   const lines=t.replies.map(r=>r.q).filter(q=>typeof q==='string'&&q.trim());
   total.withReply+=Number(lines.length>0);
   total.questionTurns+=Number(lines.some(q=>q.includes('?')));
   total.repeatTurns+=Number(lines.some(q=>seen.has(q.trim().toLowerCase())));
   for(const q of lines)seen.add(q.trim().toLowerCase());
   const quotes=lines.flatMap(q=>Array.from(q.matchAll(/[“"]([^”"]+)[”"]/g),m=>m[1]));
   if(quotes.length){total.quoteTurns++;total.exactQuoteTurns+=Number(quotes.every(q=>t.entry.includes(q)));}
  }
  total.pageErrors+=s.pageErrors.length;
 }
 return total;
}
async function main(){
 validFixture(fixture);
 if(process.argv.includes('--self-test')){
  // Replay the exact optional state lookup against old and current globals.
  // The immutable R054 reference predates SRC_LISTEN_PAUSE.
  const scopeLookup=fs.readFileSync(__filename,'utf8').match(/paused:(typeof SRC_LISTEN_PAUSE[^,]+),passed:/);
  assert.ok(scopeLookup);
  const vm=require('node:vm');
  assert.equal(vm.runInNewContext(scopeLookup[1],{}),null);
  assert.equal(vm.runInNewContext(scopeLookup[1],{SRC_LISTEN_PAUSE:false}),false);
  assert.equal(vm.runInNewContext(scopeLookup[1],{SRC_LISTEN_PAUSE:true}),true);
  const entry='First.\nSecond.', rows=[{t:'First.',a:0,b:6},{t:'Second.',a:7,b:14}];
  assert.ok(exactRetention(entry,rows,['First.','Second.']));
  assert.ok(!exactRetention('Xirst.\nSecond.',rows,['First.','Second.']));
  assert.ok(!exactRetention(entry,[{...rows[0],a:1},rows[1]],['First.','Second.']));
  assert.ok(!exactRetention(entry,rows.slice(1),['First.','Second.']));
  assert.ok(!exactRetention(entry+'\nUnexpected.',rows,['First.','Second.']));
  const x=summary([{pageErrors:['synthetic'],turns:[
   {retained:true,prefixRetained:true,entry:'I felt calm.',replies:[{q:'You said “I felt calm”.'}]},
   {retained:false,entry:'I felt calm.',replies:[{q:'You said “I felt calm”.'},{q:'“Not in entry”?' }]},
   {retained:true,entry:'I felt calm.',replies:[]}
  ]}]);
  assert.deepEqual(x,{scenarios:1,turns:3,retained:2,withReply:2,questionTurns:1,repeatTurns:1,quoteTurns:2,exactQuoteTurns:1,pageErrors:1,completePrefixTurns:1});
  console.log('Runtime evaluation instrumentation self-test passed; no app exercised.');return;
 }
 const file=path.resolve(process.env.ATUNED_FILE||path.join(__dirname,'..','source.html'));
 const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 const url=pathToFileURL(file);url.searchParams.set('dev','1');
 const {chromium}=require('playwright');
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const scenarios=[];
 try{
  for(const spec of fixture.scenarios){
   const context=await browser.newContext({viewport:{width:1600,height:1000},serviceWorkers:'block'});
   try{
    // Block all network. This is a local scripted text-path measurement.
    await context.route(/^https?:\/\//,route=>route.abort());
    const page=await context.newPage(), pageErrors=[], turns=[];
    page.on('pageerror',e=>pageErrors.push(String(e.message||e)));
    await page.goto(url.href,{waitUntil:'load'});
    await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});
    await page.waitForTimeout(600);
    await page.evaluate(()=>{
     if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
     setTab(TAB.STORY);render();
     if(showOnly()||!STV.chat||ST_TEXT.trim()||SRC_CHAT.some(r=>r.w==='me'))throw Error('Expected a fresh editable local conversation journal');
    });
    await page.waitForTimeout(500);
    const expected=[];
    for(const input of spec.turns){
     expected.push(input);
     const snapshot=await page.evaluate(input=>{
      const n=SRC_CHAT.filter(r=>r.w==='me').length;
      const committed=srcTurnCommit(input);
      let i=SRC_CHAT.length-1;while(i>=0&&SRC_CHAT[i].w!=='me')i--;
      const row=SRC_CHAT[i];
      return {input,entry:ST_TEXT,userRows:SRC_CHAT.filter(r=>r.w==='me').map(r=>({t:r.t,a:r.a,b:r.b})),scope:{from:SRC_FROM,vent:SRC_VENT,paused:typeof SRC_LISTEN_PAUSE==='undefined'?null:SRC_LISTEN_PAUSE,passed:SRC_PASSED},retained:committed===true&&SRC_CHAT.filter(r=>r.w==='me').length===n+1&&!!row&&row.t===input&&ST_TEXT.slice(row.a,row.b)===input,
       replies:i<0?[]:SRC_CHAT.slice(i+1).filter(r=>r.w==='src').map(r=>({q:r.q,key:r.key||'',sp:r.sp||''}))};
     },input);
     snapshot.prefixRetained=exactRetention(snapshot.entry,snapshot.userRows,expected);
     turns.push(snapshot);
    }
    scenarios.push({id:spec.id,review:spec.review,turns,pageErrors});
   }finally{await context.close();}
  }
 }finally{await browser.close();}
 const result={version:fixture.version,artifactSHA256:hash,scope:fixture.scope,metrics:summary(scenarios),scenarios};
 // A successful collection is not a quality pass. Human ratings are external.
 console.log(JSON.stringify(result,null,2));
 const expectedTurns=fixture.scenarios.reduce((n,s)=>n+s.turns.length,0);
 if(result.metrics.turns!==expectedTurns||result.metrics.retained!==expectedTurns||result.metrics.completePrefixTurns!==expectedTurns||result.metrics.pageErrors)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
