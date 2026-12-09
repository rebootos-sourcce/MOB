'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createJobGate}=require('../src/main/transcription-job');
test('concurrent work refused, wrong recording cancel rejected, subsequent job unaffected',async()=>{
 const gate=createJobGate();let release;
 const wait=new Promise(r=>{release=r;});
 const active=gate.run('a',async job=>{await wait;job.check();});
 await assert.rejects(()=>gate.run('b',()=>{}),/already/);
 assert.equal(gate.cancel('b').ok,false);
 assert.equal(gate.cancel('a').ok,true);release();
 await assert.rejects(()=>active,/canceled/);
 assert.equal(await gate.run('b',job=>{job.check();return 42;}),42);
});
test('cancel during commit is not reported as accepted',async()=>{
 const gate=createJobGate();let release;
 const wait=new Promise(r=>{release=r;});
 const active=gate.run('a',async job=>{job.beginCommit();await wait;return 'done';});
 assert.deepEqual(gate.cancel('a'),{ok:false,reason:'finishing'});
 release();assert.equal(await active,'done');
 assert.equal(gate.cancel('a').ok,false);
});
test('cancellation before persistence is enforced',async()=>{
 const gate=createJobGate();
 await assert.rejects(()=>gate.run('a',job=>{gate.cancel('a');job.beginCommit();}),/canceled/);
});
