'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {execFile}=require('node:child_process');
const {promisify}=require('node:util');
const ffmpeg=require('../src/main/ffmpeg');
const {createDerivative}=require('../src/main/derivative');
const run=promisify(execFile);
async function ff(args){
 return run(ffmpeg.binaryPath(),['-hide_banner','-loglevel','error',...args],{encoding:'buffer',maxBuffer:8*1024*1024,timeout:30000,windowsHide:true});
}
const hash=async file=>crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');
async function fixture(root,format){
 const output=path.join(root,'source.'+format);
 const args=['-y','-f','lavfi','-i','color=c=red:s=160x120:r=30:d=1','-f','lavfi','-i','color=c=green:s=160x120:r=30:d=1','-f','lavfi','-i','color=c=blue:s=160x120:r=30:d=1','-f','lavfi','-i','sine=frequency=440:sample_rate=48000:duration=3','-filter_complex','[0:v][1:v][2:v]concat=n=3:v=1:a=0[v]','-map','[v]','-map','3:a','-pix_fmt','yuv420p'];
 const encoder=format==='webm'?['-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','5','-c:a','libopus']:['-c:v','libx264','-preset','ultrafast','-c:a','aac'];
 await ff([...args,...encoder,output]);
 return output;
}
async function pixel(file,seconds){
 const {stdout}=await ff(['-ss',String(seconds),'-i',file,'-frames:v','1','-vf','scale=1:1','-pix_fmt','rgb24','-f','rawvideo','pipe:1']);
 assert.equal(stdout.length,3);
 return Array.from(stdout);
}
const kept=[{source_start_ms:0,source_end_ms:1000},{source_start_ms:2000,source_end_ms:3000}];
for(const format of ['mp4','webm']){
 test('real '+format+' source: cut middle segment, preserve original and render playable MP4',{timeout:90000},async()=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'atune-media-'));
  try{
   const original=await fixture(root,format),before=await hash(original);
   const progress=[];
   const artifact=await createDerivative(path.join(root,'derived'),'mp4',p=>ffmpeg.renderEdl(original,p,kept,v=>progress.push(v)));
   const duration=await ffmpeg.probeDuration(artifact.path);
   assert.ok(duration!==null&&Math.abs(duration-2000)<=100,'duration '+duration);
   const first=await pixel(artifact.path,0.4),last=await pixel(artifact.path,1.5);
   assert.ok(first[0]>180&&first[1]<80&&first[2]<80,'expected retained red: '+first);
   assert.ok(last[2]>180&&last[0]<80&&last[1]<80,'expected retained blue: '+last);
   const audio=await ffmpeg.extractPeaks(artifact.path,100);
   assert.ok(Math.abs(audio.durationMs-duration)<=100,'audio duration '+audio.durationMs);
   assert.ok(audio.peaks.some(v=>v>0.5));
   assert.equal(progress.at(-1),1);
   assert.equal(await hash(original),before);
   assert.ok(artifact.size>0);
   const clip=await createDerivative(path.join(root,'derived'),'mp4',p=>ffmpeg.extractSegment(original,p,1000,2000));
   assert.notEqual(artifact.path,clip.path);
   const mid=await pixel(clip.path,0.5);
   assert.ok(mid[1]>80&&mid[0]<70&&mid[2]<70,'expected green clip: '+mid);
   assert.equal(await hash(original),before);
   console.log(JSON.stringify({fixture:format,renderDurationMs:duration,audioDurationMs:audio.durationMs,sourcePreserved:true,first,last,clipPixel:mid}));
  }finally{await fs.rm(root,{recursive:true,force:true});}
 });
}
