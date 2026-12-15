'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,srcSafe,traceFromRecord,traceStorySupportReadEdges,BY,B2K};')({exports:{}},{});
const t='2026-12-14T12:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.',addr=46,seat=E.B2K[E.BY[addr].b];
const a=src.indexOf('function obV2ReleaseReady('),b=src.indexOf('/* V2 Flow -> Embody',a);assert(a>=0&&b>a);
let n=0;
for(const mode of ['same','live-no','live-fix','live-yes','saved-no','both-no','live-exact-no','legacy']){
 const p=E.blankProfile('R040 synthetic test');p.id='v2-fixture';p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[addr],no:[]}}];
 let disk=JSON.parse(JSON.stringify(p));
 if(mode==='live-no'||mode==='both-no')p.story.entries[0].verdicts=[{seat,v:'no'}];
 if(mode==='live-fix')p.story.entries[0].verdicts=[{seat,v:'fix'}];
 if(mode==='live-yes')p.story.entries[0].verdicts=[{seat,v:'yes'}];
 if(mode==='saved-no'||mode==='both-no')disk.story.entries[0].verdicts=[{seat,v:'no'}];
 if(mode==='live-exact-no')p.story.entries[0].ob={yes:[],no:[addr]};
 const OB={v2Preview:mode!=='legacy',commit:{ok:true,saved:true,answersSaved:true,t,text:story}};
 const bytes=JSON.stringify([disk]);
 const actual=new Function('OB','CURP','obV2Context','STORE_BOUND','STORE','PKEY','validateProfile','srcSafe','traceFromRecord','traceStorySupportReadEdges',src.slice(a,b)+';return obV2ReleaseReady([46]);')(OB,p,()=>true,true,{get:()=>bytes},'profiles',E.validateProfile,E.srcSafe,E.traceFromRecord,E.traceStorySupportReadEdges);
 assert.equal(actual,mode==='same'||mode==='legacy',mode);console.log('PASS '+mode);n++;
}
new Function(src);console.log(n+' actual-engine verdict checks passed; simulated store host.');
