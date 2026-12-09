'use strict';
// Node write(false) ACCEPTS the chunk; it only signals backpressure.
// Drain must remove each accepted chunk exactly once.
class RawStream {
 constructor(stream,{maxPendingBytes=32*1024*1024,maxChunkBytes=16*1024*1024}={}){
  this.stream=stream;this.maxPendingBytes=maxPendingBytes;this.maxChunkBytes=maxChunkBytes;
  this.bytes=0;this.pendingBytes=0;this.pending=[];this.stalled=false;this.stalls=0;
  this.writeError=null;this.ending=false;this.endCalled=false;this.settled=false;
  this.closed=new Promise(resolve=>{this.resolve=resolve;});
  stream.on('drain',()=>this.drain());
  stream.on('error',err=>{this.writeError=err;this.pending=[];this.pendingBytes=0;this.finish();});
  stream.on('finish',()=>this.finish());
  stream.on('close',()=>{if(!this.settled){this.writeError??=Error('Raw stream closed before finish');this.finish();}});
 }
 finish(){if(!this.settled){this.settled=true;this.resolve();}}
 fail(message){this.writeError??=Error(message);this.ending=true;this.drainEnd();return false;}
 append(input){
  if(this.ending||this.settled||this.writeError)return false;
  if(!(Buffer.isBuffer(input)||input instanceof Uint8Array)||!input.byteLength||input.byteLength>this.maxChunkBytes)return this.fail('Invalid recording chunk');
  const chunk=Buffer.from(input);
  if(this.stalled){
   if(this.pendingBytes+chunk.length>this.maxPendingBytes)return this.fail('Recording storage could not keep up; raw data retained');
   this.pending.push(chunk);this.pendingBytes+=chunk.length;this.bytes+=chunk.length;return false;
  }
  this.bytes+=chunk.length;
  try{if(!this.stream.write(chunk)){this.stalled=true;this.stalls++;}}catch(err){this.writeError=err;this.finish();return false;}
  return !this.stalled;
 }
 drain(){
  if(this.settled)return;
  this.stalled=false;
  while(this.pending.length&&!this.stalled){
   const chunk=this.pending.shift();this.pendingBytes-=chunk.length;
   try{if(!this.stream.write(chunk)){this.stalled=true;this.stalls++;}}catch(err){this.writeError=err;this.finish();return;}
  }
  this.drainEnd();
 }
 drainEnd(){
  if(this.ending&&!this.pending.length&&!this.endCalled&&!this.settled){
   this.endCalled=true;
   try{this.stream.end();}catch(err){this.writeError=err;this.finish();}
  }
 }
 end(){this.ending=true;this.drainEnd();return this.closed;}
}
module.exports={RawStream};
