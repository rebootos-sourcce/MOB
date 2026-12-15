#!/usr/bin/env node
'use strict';
// R002 characterization of the existing numeric timing ring, with actual source
// functions and synthetic host/clock. This is NOT a browser or latency receipt.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const source=fs.readFileSync(path.resolve(__dirname,'../../atuned_src/ui/storyui.js'),'utf8');
const expected='abdc9e25d5d2b02e936f8abedbc63786e89ce7e2';
const actual=crypto.createHash('sha1').update('blob '+Buffer.byteLength(source)+'\0').update(source).digest('hex');
assert.equal(actual,expected,'Journal source changed; reconcile lease and re-characterize before interpreting baseline');

function characterize(source, eq) {
 const section=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i+1);if(i<0||j<=i)throw Error('source anchor drift');return source.slice(i,j);};
 const timing=section('var SRC_TIMING={','/* Counts only stable codes');
 const commit=section('function srcTurnCommit(v,timing){','/* the reply line.');
 const type=section('function stType(){',' ST_WANT_LISTEN=false;')+'}';
 const make=new Function(timing+'\n'+commit+'\n'+type+'\n'+
 'var clock, ST_TEXT, ST_PARSED, SRC_CHAT, STV, calls; var SRC_MODEL={pending:null},SRC_CDRAFT="synthetic",SRC_CPRESS=false,SRC_FROM=0,UNI_APPLY_N=0;'+
 'var performance={now:function(){return clock;}}; var document={getElementById:function(){return null;}};'+
 'var window={SrcFace:{read:function(){calls.face++;clock+=11;}}};'+
 'function srcIntentLand(){return null;} function srcChatSync(){if(!STV.typed&&!SRC_CHAT.length)SRC_CHAT.push({w:"me"});}'+
 'function srcModelStartupClear(){} function srcModelInvalidate(){} function srcModelActivate(){} function srcSafe(){return false;}'+
 'function parseStory(){calls.parse++;clock+=3;return {};} function stRefresh(){calls.refresh++;clock+=5;srcTimingMark("planning");clock+=2;srcTimingMark("approvedText");clock+=3;}'+
 'function stDraftSave(){calls.save++;clock+=7;} function uniApply(){calls.uni++;clock+=4;} function stRender(){clock+=8;srcTimingMark("planning");clock+=2;srcTimingMark("approvedText");clock+=4;}'+
 'return function(mode){'+
 'SRC_TIMING={active:null,samples:[],recognition:[],n:0}; clock=0; ST_TEXT=""; ST_PARSED=null; SRC_CHAT=[]; STV={typed:true,draftT:true}; calls={parse:0,refresh:0,save:0,uni:0,face:0};'+
 'if(mode==="typed_commit"){var t=srcTimingStart();t.typed=1;srcTurnCommit("synthetic",t);}'+
 'if(mode==="voice_commit"){var t=srcTimingStart();srcTimingMark("transcriptFinal",t);srcTurnCommit("synthetic",t);srcTimingMark("firstAudio",t);srcTimingMark("listeningReady",t);}'+
 'if(mode==="direct_send"){srcChatSend();}'+
 'if(mode==="typed_close"){stType();}'+
 'if(mode==="stale"){var first=srcTimingStart();srcTimingWork("parseMs",function(){clock+=2;srcTimingStart();clock+=4;});srcTimingMark("approvedText",first);srcTimingMark("superseded");}'+
 'if(mode==="privacy"){for(var i=0;i<45;i++){var t=srcTimingStart();t.typed=1;t.privateText="synthetic";t.parseMs=NaN;srcTimingMark("approvedText",t);}}'+
 'return {samples:SRC_TIMING.samples,summary:srcTimingSummary(),calls:calls,active:!!SRC_TIMING.active};};');
 const run=make(), report={};
 const fields=['parseMs','refreshMs','draftMs','uniMs','faceMs'];
 let a=run('typed_commit');eq(a.calls,{parse:1,refresh:1,save:1,uni:1,face:1});eq(a.samples.length,1);eq(a.samples[0].parseMs,3);eq(fields.filter(k=>k in a.samples[0]),['parseMs']);eq(a.summary.stages.finalToApprovedText.p50,10);report.typedCommit={observed:fields.filter(k=>k in a.samples[0]),missing:fields.filter(k=>!(k in a.samples[0]))};
 a=run('voice_commit');eq(a.calls,{parse:1,refresh:1,save:1,uni:1,face:1});eq(fields.map(k=>a.samples[0][k]),[3,10,7,4,11]);eq(a.summary.totalSamples,1);report.voiceCommit={observed:fields};
 a=run('direct_send');eq(a.calls.parse,1);eq(a.samples.length,0);report.directSend={filed:0};
 a=run('typed_close');eq(a.samples.length,1);eq(fields.filter(k=>k in a.samples[0]),[]);report.typedClose={filed:1,observed:[]};
 a=run('stale');eq(a.samples.length,2);eq(a.samples.some(s=>'parseMs' in s||'approvedText' in s),false);report.staleIsolation=true;
 a=run('privacy');eq(a.samples.length,40);eq(a.samples.every(s=>Object.keys(s).every(k=>['finalEvent','approvedText','typed','cold'].includes(k))&&Object.values(s).every(Number.isFinite)),true);report.privacyBound=40;
 return report;
}
let assertions=0;
const report=characterize(source,(a,b)=>{assert.deepEqual(a,b);assertions++;});
console.log(JSON.stringify({kind:'source-characterization-simulated-host',assertions,report},null,2));
