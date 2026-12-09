'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {exportWithForeignKeys}=require('../src/main/db/export-safe');
test('restore attempted even after failed export',()=>{
 let restored=false;const err=Error('export failed');
 const db={export(){throw err;},run(){restored=true;},exec(){return [{values:[[1]]}];}};
 assert.throws(()=>exportWithForeignKeys(db),e=>e===err);assert.equal(restored,true);
});
test('fail closed when foreign key restoration cannot be verified',()=>{
 const db={export(){return new Uint8Array([1]);},run(){},exec(){return [{values:[[0]]}];}};
 assert.throws(()=>exportWithForeignKeys(db),/enforcement unavailable/);
});
test('both failure causes retained',()=>{
 const db={export(){throw Error('export');},run(){throw Error('restore');}};
 assert.throws(()=>exportWithForeignKeys(db),e=>e instanceof AggregateError&&e.errors.length===2);
});
