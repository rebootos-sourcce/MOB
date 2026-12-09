'use strict';
// Real-model qualification: synthetic public-domain sentence, no user data.
// This intentionally does NOT use MOB_FAKE_TRANSCRIPT or mocked inference.
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const {execFile}=require('node:child_process');
const {promisify}=require('node:util');
const {decodeAudio}=require('../src/main/transcription-audio');
const reference='the quick brown fox jumps over the lazy dog';
const words=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);
function wer(expected,actual){
 const a=words(expected),b=words(actual);
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const next=[i];
  for(let j=1;j<=b.length;j++)next[j]=Math.min(prev[j]+1,next[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));
  prev=next;
 }
 return prev[b.length]/a.length;
}
async function main(){
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-real-whisper-'));
 try{
  const file=path.join(dir,'speech.wav');
  await promisify(execFile)('espeak-ng',['-s','140','-w',file,reference]);
  const audio=await decodeAudio(file),{pipeline,env}=await import('@xenova/transformers');
  env.cacheDir=process.env.STUDIO_MODEL_CACHE||path.join(dir,'models');
  const start=Date.now();
  const pipe=await pipeline('automatic-speech-recognition','Xenova/whisper-base.en',{quantized:true});
  const loadMs=Date.now()-start;
  const inferenceStart=Date.now();
  const result=await pipe(audio,{return_timestamps:'word',chunk_length_s:30,stride_length_s:5});
  const inferenceMs=Date.now()-inferenceStart;
  const score=wer(reference,result.text);
  const timesValid=Array.isArray(result.chunks)&&result.chunks.length>0&&result.chunks.every(c=>Array.isArray(c.timestamp)&&Number.isFinite(c.timestamp[0])&&c.timestamp[0]>=0&&(c.timestamp[1]===null||Number.isFinite(c.timestamp[1])&&c.timestamp[1]>=c.timestamp[0]));
  await pipe.dispose();
  env.allowRemoteModels=false;
  const offline=await pipeline('automatic-speech-recognition','Xenova/whisper-base.en',{quantized:true});
  const repeat=await offline(audio,{return_timestamps:'word',chunk_length_s:30,stride_length_s:5});
  await offline.dispose();
  const report={model:'Xenova/whisper-base.en',reference,observed:result.text,wer:score,loadMs,inferenceMs,timesValid,offlineMatch:words(repeat.text).join(' ')===words(result.text).join(' '),fixture:'synthetic espeak-ng; not representative human speech'};
  console.log(JSON.stringify(report,null,2));
  if(!timesValid||!report.offlineMatch||score>.15)process.exitCode=1;
 }finally{await fs.rm(dir,{recursive:true,force:true});}
}
main().catch(err=>{console.error(err.message);process.exitCode=1;});
