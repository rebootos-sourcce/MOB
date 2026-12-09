'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {progress,summarize}=require('../src/main/capture-qualification');
test('stream progress uses last completed timestamp and frame count',()=>{
 assert.deepEqual(progress('frame= 9\nout_time_us=100000\nprogress=continue\nframe= 30\nout_time_us=1000000\nprogress=end\n'),{endMs:1000,frames:30});
 assert.throws(()=>progress('out_time_us=1000\nprogress=continue'),/incomplete/);
});
test('resource summaries disclose sample count and peak, no fabricated zero samples',()=>{
 assert.equal(summarize([]),null);
 assert.deepEqual(summarize([{cpu:10,workingSetKiB:12},{cpu:20,workingSetKiB:14}]),{count:2,cpuMean:15,workingSetPeakKiB:14});
});
