'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const base=fs.readFileSync('engine.js','utf8'),schema=fs.readFileSync('atuned_src/engine/schema.js','utf8');
// If canonical build has not yet been regenerated, overlay the actual
// complete schema module by its exact beginning/end, never hand-edit output.
let code=base;
if(!base.includes('function storePracticeCurrent(')){
 const from=base.indexOf('function storeMergeStoryAnswers('),to=base.indexOf('function saveState(){',from);
 const a=schema.indexOf('function storeMergeStoryAnswers('),b=schema.indexOf('function saveState(){',a);
 assert(from>=0&&to>from&&a>=0&&b>a);
 code=base.slice(0,from)+schema.slice(a,b)+base.slice(to);
}
function make(){return new Function('module','exports',code+';return {blankProfile,practiceDo,bindStore,pStore,pPersist,saveState,key:PKEY,set:function(p){PROFILES=p;CURP=p[0]},get:function(){return PROFILES}};')({exports:{}},{});}
function pair(){
 const a=make(),b=make(),p=a.blankProfile('r056');p.id='practice-shared';
 let disk=JSON.stringify([p]),writes=0;
 for(const x of [a,b]){x.bindStore(k=>k===x.key?disk:null,(k,v)=>{if(k===x.key){writes++;disk=v;}},k=>{if(k===x.key)disk=null;});x.set(x.pStore());}
 return {a,b,disk:()=>JSON.parse(disk),writes:()=>writes,replace:v=>disk=v};
}
const at='2026-12-15T08:00:00.000Z';
function goal(x,id){const p=x.get()[0],z=x.practiceDo(p.practice,'goal_create',{id,title:id},at);assert(z.ok);p.practice=z.P;}
let n=0;
function check(fn){fn();n++;}
check(()=>{const q=pair();goal(q.a,'remote');assert(q.a.pPersist());const w=q.writes();q.b.get()[0].name='stale name';assert.equal(q.b.pPersist(),false);assert.equal(q.b.saveState().err,'PracticeConflict');assert.equal(q.writes(),w);assert.equal(q.disk()[0].practice.goals[0].id,'remote');});
check(()=>{const q=pair();goal(q.a,'remote');assert(q.a.pPersist());goal(q.b,'local');assert.equal(q.b.pPersist(),false);assert.equal(q.disk()[0].practice.goals[0].id,'remote');});
check(()=>{const q=pair();goal(q.a,'same');assert(q.a.pPersist());goal(q.b,'same');assert(q.b.pPersist());assert.equal(q.disk()[0].practice.goals.length,1);});
check(()=>{const q=pair();goal(q.a,'remote');assert(q.a.pPersist());q.b.set(q.b.pStore());q.b.get()[0].name='fresh name';assert(q.b.pPersist());assert.equal(q.disk()[0].practice.goals[0].id,'remote');});
check(()=>{const q=pair();q.a.get()[0].name='a';assert(q.a.pPersist());goal(q.b,'local');assert(q.b.pPersist());assert.equal(q.disk()[0].practice.goals[0].id,'local');});
check(()=>{const q=pair();q.replace(null);assert.equal(q.b.pPersist(),false);assert.equal(q.writes(),0);});
check(()=>{const q=pair();q.replace('invalid JSON');assert.equal(q.b.pPersist(),false);assert.equal(q.writes(),0);});
check(()=>{const q=pair();goal(q.a,'single');assert(q.a.pPersist());assert.equal(q.disk()[0].practice.goals[0].id,'single');});
console.log(n+' actual-engine shared practice writer scenarios passed (simulated shared store, not atomicity).');
