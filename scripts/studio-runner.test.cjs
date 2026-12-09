'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {analyze}=require('./studio-runner.cjs');
const evidence={kind:'independent_acceptance',result:'PASS',reviewer:'aaa-qa',commit:'a'.repeat(40),reference:'test-report'};
const task=(id,status='NOT_STARTED',e=[])=>({id,title:id,status,evidence:e});
const sample=()=>({milestones:[{id:'M0',owner:'aaa-lead',weight:40,depends_on:[],tasks:[task('T1')]},{id:'M1',owner:'aaa-engineer',weight:60,depends_on:['M0'],tasks:[task('T2')]}]});
test('dependency runner emits eligible tasks and blocks later milestones',()=>{
 const x=analyze(sample());assert.deepEqual(x.ready.map(t=>t.id),['T1']);assert.deepEqual(x.waiting.map(t=>t.id),['T2']);assert.equal(x.weightedProgress,0);
});
test('QA evidence required and accepted dependency unlocks next task',()=>{
 const b=sample();b.milestones[0].tasks[0]=task('T1','PASSED');assert.throws(()=>analyze(b),/unverified/);
 b.milestones[0].tasks[0].evidence=[{...evidence,reviewer:'aaa-lead'}];assert.throws(()=>analyze(b),/unverified/);
 b.milestones[0].tasks[0].evidence=[evidence];const r=analyze(b);assert.equal(r.weightedProgress,40);assert.equal(r.ready[0].id,'T2');
 b.milestones[1].tasks[0]=task('T2','PASSED',[evidence]);assert.equal(analyze(b).complete,true);
});
test('cycles, missing dependencies, weights, duplicate IDs, premature passes are rejected',()=>{
 let b=sample();b.milestones[0].depends_on=['M1'];assert.throws(()=>analyze(b),/cycle/);
 b=sample();b.milestones[1].depends_on=['missing'];assert.throws(()=>analyze(b),/unknown dependency/);
 b=sample();b.milestones[0].weight=39;assert.throws(()=>analyze(b),/weights/);
 b=sample();b.milestones[1].tasks[0].id='T1';assert.throws(()=>analyze(b),/invalid task/);
 b=sample();b.milestones[1].tasks[0]=task('T2','PASSED',[evidence]);assert.throws(()=>analyze(b),/before dependency/);
});
test('blocked and pending QA are distinct from new work',()=>{
 const b=sample();b.milestones[0].tasks=[task('T1','BLOCKED'),task('T3','IMPLEMENTED_PENDING_QA')];
 const r=analyze(b);assert.equal(r.ready.length,0);assert.equal(r.blocked[0].id,'T1');assert.equal(r.review[0].id,'T3');
});
test('current committed program is structurally valid',()=>{
 const b=require('../docs/studio-mvp/milestones.json');assert.equal(analyze(b).total,b.milestones.flatMap(m=>m.tasks).length);
});
