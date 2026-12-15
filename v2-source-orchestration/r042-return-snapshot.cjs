'use strict';
// Actual engine + extracted application function; simulated storage, not a browser.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,traceFromRecord,traceStorySupportReadEdges,srcSafe,relHitExecute,relHitSession,relHitVoid};')({exports:{}},{});
const t='2026-12-14T12:00:00.000Z',other='2026-12-14T13:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.',sid='release_r042';
const start=src.indexOf('function obV2ReleaseReady('),end=src.indexOf('function obV2ReleaseRefused(',start);assert(start>=0&&end>start);
let n=0;
for(const mode of ['same','partial','other-confirmed-story','missing-commit','wrong-text','between-reads','void','same-timestamp-rewritten','missing-original-text']){
 const p=E.blankProfile('R042 fixture');p.id='v2-fixture';
 p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}},{t:other,text:story+' Again.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];
 assert(E.relHitExecute(p,sid,[],t).ok);
 const OB={v2Preview:true,v2Pending:{owner:p,id:sid,story:t,text:story,ids:[46]},commit:{ok:true,saved:true,answersSaved:true,t,text:story}};
 const RUN={open:false,id:sid,storyT:t,done:true,saved:true,mini:true,rerun:false,reach:4,planN:4,queue:[{i:46}]};
 if(mode==='other-confirmed-story'){OB.commit.t=other;OB.commit.text=story+' Again.';}
 if(mode==='missing-commit')OB.commit=null;
 if(mode==='same-timestamp-rewritten'){p.story.entries[0].text=story+' Edited.';OB.commit.text=p.story.entries[0].text;}
 if(mode==='missing-original-text')delete OB.v2Pending.text;
 if(mode==='wrong-text')OB.commit.text='Different story';
 if(mode==='partial')RUN.reach=2;
 if(mode==='void')assert(E.relHitVoid(p,sid,true,t).ok);
 const disk=JSON.parse(JSON.stringify(p)),bytes=JSON.stringify([disk]);
 disk.story.entries[0].ob={yes:[],no:[46]};
 const changed=JSON.stringify([disk]);let reads=0;
 const STORE={get:()=>{reads++;return mode==='between-reads'&&reads>=3?changed:bytes;}};
 const got=new Function('OB','CURP','RUN','obV2Context','STORE_BOUND','STORE','PKEY','validateProfile','srcSafe','traceFromRecord','traceStorySupportReadEdges','relHitSession',src.slice(start,end)+';return obV2ReadReturn()')(OB,p,RUN,()=>true,true,STORE,'profiles',E.validateProfile,E.srcSafe,E.traceFromRecord,E.traceStorySupportReadEdges,E.relHitSession);
 assert.equal(!!got,['same','partial'].includes(mode),mode);
 if(got){assert.equal(got.confirmation.t,t);assert.equal(got.lines,mode==='partial'?2:4);}
 console.log('PASS '+mode);n++;
}
new Function(src);console.log(n+' actual-engine return snapshot checks passed; simulated storage.');
