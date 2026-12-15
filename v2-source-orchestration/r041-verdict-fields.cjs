'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,srcSafe,traceFromRecord,traceStorySupportReadEdges,BY,B2K,K2BAND};')({exports:{}},{});
const a=src.indexOf('function obV2ReleaseReady('),b=src.indexOf('/* V2 Flow -> Embody',a);assert(a>=0&&b>a);
const addr=46,seat=E.B2K[E.BY[addr].b],other=Object.keys(E.K2BAND).find(x=>x!==seat);
const t='2026-12-14T12:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.';
let n=0;
for(const mode of ['same','key-order','extra-undefined','row-order','changed-fix','changed-no','duplicate','missing','missing-both','empty-vs-missing','saved-no']){
 const p=E.blankProfile('R041 fixture');p.id='v2-fixture';p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[addr],no:[]}}];
 const disk=JSON.parse(JSON.stringify(p));
 let live=[{seat,v:'yes'},{seat:other,v:'fix',fix:'My words.'}],saved=JSON.parse(JSON.stringify(live));
 switch(mode){
  case 'key-order':live=[{v:'yes',seat},{fix:'My words.',v:'fix',seat:other}];break;
  case 'extra-undefined':live[0].extra=undefined;break;
  case 'row-order':live.reverse();break;
  case 'changed-fix':live[1].fix='Different words.';break;
  case 'changed-no':live[0].v='no';break;
  case 'duplicate':live.push({...live[0]});break;
  case 'missing':live=undefined;break;
  case 'missing-both':live=undefined;saved=undefined;break;
  case 'empty-vs-missing':live=[];saved=undefined;break;
  case 'saved-no':live[0].v=saved[0].v='no';break;
 }
 if(live!==undefined)p.story.entries[0].verdicts=live;
 if(saved!==undefined)disk.story.entries[0].verdicts=saved;
 const OB={v2Preview:true,commit:{ok:true,saved:true,answersSaved:true,t,text:story}},bytes=JSON.stringify([disk]);
 const actual=new Function('OB','CURP','obV2Context','STORE_BOUND','STORE','PKEY','validateProfile','srcSafe','traceFromRecord','traceStorySupportReadEdges',src.slice(a,b)+';return obV2ReleaseReady([46]);')(OB,p,()=>true,true,{get:()=>bytes},'profiles',E.validateProfile,E.srcSafe,E.traceFromRecord,E.traceStorySupportReadEdges);
 assert.equal(actual,['same','key-order','missing-both'].includes(mode),mode);console.log('PASS '+mode);n++;
}
new Function(src);console.log(n+' actual-engine exact verdict-field checks passed; simulated store host.');
