#!/usr/bin/env node
'use strict';
// Isolated, synthetic, offline desktop Chromium characterization only.
// No changes to app code, consent defaults, local storage schema or network.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../..');
const {chromium}=require(require.resolve('playwright',{paths:[path.join(root,'tests'),root]}));
const file=path.resolve(process.env.ATUNED_FILE||path.join(root,'source.html'));
const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const N=Number(process.env.SRC_ARCH_TURNS||6);
assert.ok(Number.isInteger(N)&&N>=2&&N<=12,'SRC_ARCH_TURNS must be 2..12');
const lines=['My brother made me feel angry.','I felt worried when I received a message.','I was not angry at my mother.','My sister was upset, but I felt calm.','I felt tightness in my chest.','I wanted to say no and I said yes.'];
const stages=['parseStory','srcHear','srcDims','stAcceptedParse','srcHeardNow','stRead','stRefresh','stRender','stPaintAll','srcPaint','stDraftSave','pSave','uniApply','srcChatSync'];
const fields=['parseMs','refreshMs','draftMs','uniMs','faceMs'];
function dist(xs){xs=xs.filter(Number.isFinite).sort((a,b)=>a-b);return {n:xs.length,p50:xs.length?xs[Math.ceil(xs.length*.5)-1]:null,p95:xs.length?xs[Math.ceil(xs.length*.95)-1]:null};}
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 let report={kind:'offline synthetic Chromium, not native or production',sha256:hash,attempts:[],cohorts:{}};
 try{
 for(const mode of ['typed-close','direct-send','finalized-commit']){
  const cx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
  let blocked=0,errors=0;
  await cx.route(/^https?:\/\//,r=>{blocked++;return r.abort();});
  const p=await cx.newPage();p.on('pageerror',()=>errors++);
  try{
   await p.goto(pathToFileURL(file).href+'?dev=1',{waitUntil:'load'});
   await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});
   await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();setTab(TAB.STORY);render();STV.dash=true;stRender();});
   await p.evaluate((names)=>{
    const state={active:null,stack:[]};
    window.__srcArch=state;
    for(const name of names){
     const original=window[name];if(typeof original!=='function')throw Error('missing stage');
     window[name]=function(...args){
      const a=state.active;if(!a)return original.apply(this,args);
      const parent=state.stack[state.stack.length-1]||'entry';
      const started=performance.now(),row=a.work[name]||(a.work[name]={calls:0,ms:0});
      row.calls++;state.stack.push(name);
      if(name==='parseStory'){
       // Compare exact inputs only in this synthetic page's transient measurement.
       // Never return text, offsets, verdict values or hashes.
       const t=String(args[0]||''),adjusted=!!(args[1]&&args[1].length);
       const scoped=SRC_FROM>0&&SRC_FROM<=ST_TEXT.length?ST_TEXT.slice(SRC_FROM):ST_TEXT;
       const scope=t===ST_TEXT?'full':(t===scoped?'subject':'other');
       const key=parent+':'+scope+':'+(adjusted?'adjusted':'raw');
       a.parseKinds[key]=(a.parseKinds[key]||0)+1;
       if(!adjusted&&t===ST_TEXT)a.fullRaw++;
      }
      try{const out=original.apply(this,args);if(name==='pSave'&&out===false)a.saveRefused++;return out;}
      finally{row.ms+=performance.now()-started;state.stack.pop();}
     };
    }
   },stages);
   for(let i=0;i<N;i++){
    let result;
    try{
     result=await p.evaluate(({mode,line})=>{
      const a={work:{},parseKinds:{},fullRaw:0,saveRefused:0};
      const state=window.__srcArch;
      const before=SRC_TIMING.samples.length, oldRows=SRC_CHAT.filter(x=>x.w==='me').length;
      // No model consent granted. This synthetic offline context cannot send HTTP.
      ST_WANT_LISTEN=false;
      state.active=a;const t0=performance.now();let actionOk=true;
      try{
       if(mode==='typed-close'){
        if(!STV.typed)stType();
        const ta=document.getElementById('sttext');if(!ta)throw Error('missing story input');
        ta.value=ST_TEXT.replace(/\s+$/,'')+(ST_TEXT.trim()?'\n':'')+line;
        ta.dispatchEvent(new Event('input',{bubbles:true}));
        // Typed closure is separate from keystroke work. Retain inclusive totals
        // and count both; the current timing ring starts only on close.
        stType();
       }else if(mode==='direct-send'){
        SRC_CDRAFT=line;const cin=document.getElementById('stcin');if(cin)cin.value=line;
        actionOk=srcChatSend();
       }else{
        const t=srcTimingStart();srcTimingMark('transcriptFinal',t);
        actionOk=srcTurnCommit(line,t);
       }
      }finally{state.active=null;}
      const f=SRC_TIMING.samples.slice(before).filter(s=>s.finalEvent>=t0),last=f[f.length-1],active=SRC_TIMING.active&&SRC_TIMING.active.finalEvent>=t0?SRC_TIMING.active:null;
      const rows=SRC_CHAT.filter(x=>x.w==='me').length;
      const now=performance.now();
      return {actionOk:!!actionOk,turnAdded:rows>oldRows,elapsedMs:now-t0,work:a.work,parseKinds:a.parseKinds,fullRaw:a.fullRaw,saveRefused:a.saveRefused,
       filed:f.length,approved:!!((last&&Number.isFinite(last.approvedText))||(active&&Number.isFinite(active.approvedText))),
       modelDispatched:!!((last&&Number.isFinite(last.modelDispatch))||(active&&Number.isFinite(active.modelDispatch))),
       ringWork:Object.fromEntries(['parseMs','refreshMs','draftMs','uniMs','faceMs'].map(k=>[k,last&&Number.isFinite(last[k])?last[k]:null]))};
     },{mode,line:lines[i%lines.length]});
    }catch(e){result={failed:true};}
    report.attempts.push({mode,cold:i===0,...result});
   }
  }finally{await cx.close();}
  report.cohorts[mode]={blockedNetworkRequests:blocked,pageErrors:errors};
 }
 for(const mode of Object.keys(report.cohorts)){
  const a=report.attempts.filter(x=>x.mode===mode),good=a.filter(x=>!x.failed&&x.actionOk&&x.turnAdded);
  Object.assign(report.cohorts[mode],{attempted:a.length,landed:good.length,failed:a.length-good.length,approved:good.filter(x=>x.approved).length,modelDispatched:good.filter(x=>x.modelDispatched).length,elapsed:dist(good.map(x=>x.elapsedMs)),
   warm:dist(good.filter(x=>!x.cold).map(x=>x.elapsedMs)),cold:dist(good.filter(x=>x.cold).map(x=>x.elapsedMs)),
   work:Object.fromEntries(stages.map(k=>[k,{observed:good.filter(x=>x.work[k]).length,ms:dist(good.map(x=>x.work[k]?.ms)),calls:dist(good.map(x=>x.work[k]?.calls))}])),
   ringCoverage:Object.fromEntries(fields.map(k=>[k,good.filter(x=>Number.isFinite(x.ringWork[k])).length]))});
 }
 console.log(JSON.stringify(report,null,2));
 // The baseline may have missing timing samples; do not hide them or call this
 // a performance pass. A missing landed turn or any model dispatch fails.
 if(Object.values(report.cohorts).some(x=>x.failed||x.modelDispatched||x.pageErrors))process.exitCode=1;
 }finally{await browser.close();}
}
main().catch(()=>{console.error('R002 runner failed before completing; no acceptance receipt');process.exitCode=1;});
