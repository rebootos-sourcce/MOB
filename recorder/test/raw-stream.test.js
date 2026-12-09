'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {RawStream}=require('../src/main/raw-stream');
class Fake extends EventEmitter{
 constructor(){super();this.writes=[];this.ok=false;this.ended=false;}
 write(b){this.writes.push(b.toString());return this.ok;}
 end(){this.ended=true;this.emit('finish');}
}
test('write(false) is accepted once; queued chunks drain before end',async()=>{
 const sink=new Fake(),raw=new RawStream(sink);
 raw.append(Buffer.from('a'));raw.append(Buffer.from('b'));raw.append(Buffer.from('c'));
 const closing=raw.end();assert.equal(sink.ended,false);
 sink.emit('drain');assert.deepEqual(sink.writes,['a','b']);assert.equal(sink.ended,false);
 sink.emit('drain');await closing;assert.deepEqual(sink.writes,['a','b','c']);assert.equal(raw.bytes,3);assert.equal(sink.ended,true);
});
test('bounded queue stops recording on overflow without silently dropping accepted chunks',async()=>{
 const sink=new Fake(),raw=new RawStream(sink,{maxPendingBytes:2});
 raw.append(Buffer.from('a'));raw.append(Buffer.from('bb'));raw.append(Buffer.from('c'));
 assert.match(raw.writeError.message,/keep up/);assert.equal(raw.pendingBytes,2);
 sink.emit('drain');await raw.end();assert.deepEqual(sink.writes,['a','bb']);assert.equal(raw.bytes,3);
});
test('stream error while awaiting end settles and preserves error',async()=>{
 const sink=new Fake(),raw=new RawStream(sink);
 raw.append(Buffer.from('a'));raw.append(Buffer.from('b'));const closed=raw.end();
 sink.emit('error',Error('disk full'));await closed;assert.match(raw.writeError.message,/disk full/);
});
