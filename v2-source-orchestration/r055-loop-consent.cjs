'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=x=>fs.readFileSync(x,'utf8');
const E=new Function('module','exports',read('engine.js')+'\n'+read('atuned_src/engine/avatargraph.js')+'\n'+read('atuned_src/engine/loop.js')+'\n;return {blankProfile,validateProfile,traceFromRecord,traceStorySupportReadEdges,AVATAR_GRAPH,loopRead};')({exports:{}},{});
let count=0;const t='2026-12-15T08:00:00.000Z',t2='2026-12-15T09:00:00.000Z',text='I feel ashamed and my chest is tight when I speak up at work.';
for(const [mode,state] of [['yes','confirmed'],['conflict','conflicted'],['no','rejected'],['unanswered','unanswered'],['other-no','confirmed']]){
 const p=E.blankProfile('loop test');p.id='r055';
 p.story.entries=[{t,text,imprints:3,bands:{},ob:{yes:['yes','conflict','other-no'].includes(mode)?[46]:[],no:mode==='no'?[46]:[]}}];
 if(['conflict','other-no'].includes(mode))p.story.entries.push({t:t2,text,imprints:3,bands:{},ob:{yes:[],no:[mode==='conflict'?46:47]}});
 const v=E.validateProfile(p,{stored:true});assert(v.ok);
 const legacy=E.loopRead(v.profile),current=E.loopRead(v.profile,undefined,true);
 const g=E.traceFromRecord(v.profile,[]),edges=E.traceStorySupportReadEdges(g,v.profile);
 assert.equal(E.AVATAR_GRAPH.storyVerdict(v.profile,'46',edges),state==='unanswered'?'not_recorded':state);count++;
 const row=current.patterns.find(x=>x.address===46);
 if(row){assert.equal(row.state,state);count++;}
 if(state!=='confirmed'){assert(!current.next||current.next.address!==46);count++;}
 assert.equal(current.confirmed+current.unanswered+current.rejected+current.conflicted,current.patterns.length);count++;
 assert.equal(legacy.conflicted,undefined);count++;
 if(mode==='conflict'){assert.equal(legacy.patterns.find(x=>x.address===46).state,'confirmed');count++;}
}
console.log(count+' canonical graph/Loop exact-consent cases passed; real engine, V1 compatibility seam.');
