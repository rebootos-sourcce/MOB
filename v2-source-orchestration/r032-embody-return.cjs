'use strict';
// R032 actual engine graph and hit-log receipt, simulated UI/store host.
// Browser and concurrent storage acceptance remain separate.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,traceFromRecord,traceStorySupportReadEdges,srcSafe,relHitExecute,relHitSession,relHitVoid};')({exports:{}},{});
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)};
const t='2026-12-14T12:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.',sid='release_r032';
let n=0;
function run(mode){
 let p=E.blankProfile('V2 synthetic test');p.id='v2-fixture';
 p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];
 assert(E.relHitExecute(p,sid,[],t).ok);
 const OB={v2Preview:true,v2Pending:{owner:p,id:sid,story:t,text:story,ids:[46]},commit:{ok:true,saved:true,answersSaved:true,t,text:story}};
 const RUN={open:false,id:sid,storyT:t,done:true,saved:true,mini:true,rerun:false,reach:4,planN:4,queue:[{i:46}]};
 if(mode==='stale')OB.v2Pending.owner={id:p.id};
 if(mode==='unsaved')RUN.saved=false;
 if(mode==='other')RUN.id='release_other';
 if(mode==='partial')RUN.reach=2;
 if(mode==='zero')RUN.reach=0;
 if(mode==='wrong-address')RUN.queue=[{i:47}];
 if(mode==='wrong-story')RUN.storyT='other';
 if(mode==='unfinished')RUN.done=false;
 if(mode==='still-open')RUN.open=true;
 if(mode==='bad-count')RUN.reach=5;
 if(mode==='consent')p.story.entries[0].ob={yes:[],no:[46]};
 if(mode==='void')assert(E.relHitVoid(p,sid,true,t).ok);
 let disk=JSON.parse(JSON.stringify(p));
 if(mode==='missing')delete disk.relhit;
 if(mode==='invalid')disk.relhit={v:999,log:[]};
 let bytes=JSON.stringify(mode==='duplicate'?[disk,disk]:[disk]),reads=0;
 const STORE={get:()=>{reads++;return mode==='drift'&&reads===4?bytes+' ':bytes}};
 const got=new Function('OB','CURP','RUN','obV2Context','STORE_BOUND','STORE','PKEY','validateProfile','srcSafe','traceFromRecord','traceStorySupportReadEdges','relHitSession',cut('function obV2ReleaseReady(','function obV2ReleaseRefused(')+';return obV2ReadReturn()')(OB,p,RUN,()=>mode!=='revoked',true,STORE,'profiles',E.validateProfile,E.srcSafe,E.traceFromRecord,E.traceStorySupportReadEdges,E.relHitSession);
 return got;
}
for(const mode of ['complete','partial','stale','unsaved','other','zero','wrong-address','wrong-story','unfinished','still-open','duplicate','missing','bad-count','revoked','consent','void','invalid','drift']){
 const x=run(mode);if(mode==='complete'||mode==='partial'){assert(x,mode);assert.equal(x.lines,mode==='complete'?4:2,mode);assert.equal(x.planned,4,mode);assert.equal(x.addrs.join(','),'46',mode);}else assert.equal(x,null,mode);n++;
}
for(const mode of ['preview','refused','legacy','open']){
 const OB={open:false,v2Pending:mode==='legacy'?null:{}},CURP={ui:{onboarded:mode!=='legacy'}},RUN={open:mode==='open'};let calls=[];
 new Function('OB','CURP','RUN','obV2ReadReturn','obOpen','journeyRead',cut('function obAfterRelease(){','addEventListener(\'click\',function(e){')+';obAfterRelease()')(OB,CURP,RUN,()=>mode==='preview'?{}:null,(...a)=>calls.push(a),()=>({at:'end'}));
 assert.equal(calls.length,mode==='preview'||mode==='legacy'?1:0,mode);
 if(mode==='preview'){assert.equal(calls[0][0],true);assert.equal(calls[0][1].releaseReturn,true);}
 if(mode==='legacy')assert.equal(calls[0][0],false);
 if(mode==='refused')assert.equal(OB.v2Pending,null);
 n++;
}
for(const lines of [2,4]){
 const OB={v2Preview:true,v2Return:{lines,planned:4,addrs:[46]}};
 const x=new Function('OB','obCard',cut('function obEndCard(){','/* ---- one listener')+';return obEndCard()')(OB,(...a)=>a);
 assert.equal(x[1],lines===4?'Release saved.':'Partial release saved.');assert(x[2].includes('No outcome is assumed.'));assert.equal(OB.made.addrs[0],46);n++;
}
console.log(n+' R032 Flow-to-Embody receipt/route checks passed (actual engine, simulated host)');
