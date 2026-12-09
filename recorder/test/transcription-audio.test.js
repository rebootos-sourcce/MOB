'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const {execFile}=require('node:child_process');
const {promisify}=require('node:util');
const {binaryPath}=require('../src/main/ffmpeg');
const {decodeAudio,SAMPLE_RATE}=require('../src/main/transcription-audio');
test('real FFmpeg decode produces mono 16kHz normalized Float32 samples and bounds',async()=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-audio-'));
 try{
  const file=path.join(dir,'tone.wav');
  await promisify(execFile)(binaryPath(),['-hide_banner','-loglevel','error','-f','lavfi','-i','sine=frequency=440:sample_rate=48000:duration=1','-ac','2',file]);
  const audio=await decodeAudio(file);
  assert.ok(audio instanceof Float32Array);assert.equal(audio.length,SAMPLE_RATE);
  assert.ok(audio.some(v=>Math.abs(v)>.01));assert.ok(audio.every(v=>Number.isFinite(v)&&v>=-1&&v<=1));
  await assert.rejects(()=>decodeAudio(file,{maxSeconds:.5}),/duration/);
  const ac=new AbortController();ac.abort();await assert.rejects(()=>decodeAudio(file,{signal:ac.signal}),/canceled/);
  await assert.rejects(()=>decodeAudio(path.join(dir,'missing.wav')),/decodable/);
 }finally{await fs.rm(dir,{recursive:true,force:true});}
});
