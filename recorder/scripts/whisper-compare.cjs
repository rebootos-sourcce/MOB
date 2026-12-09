'use strict';
// Fixed benchmark; no production model is changed automatically.
// Three synthetic sentences test generalization beyond the first failure.
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const {execFile}=require('node:child_process');
const {promisify}=require('node:util');
const {decodeAudio}=require('../src/main/transcription-audio');
const FIXTURES=[
 'the quick brown fox jumps over the lazy dog',
 'please open the recording and check the audio before publishing the video',
 'the project includes a camera microphone screen capture and a local library'
];
const CONFIGS=[
 {model:'Xenova/whisper-base.en',quantized:true},
 {model:'Xenova/whisper-base.en',quantized:false},
 {model:'Xenova/whisper-small.en',quantized:true}
];
const words=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean);
function errors(expected,actual){
 const a=words(expected),b=words(actual);let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const next=[i];
  for(let j=1;j<=b.length;j++)next[j]=Math.min(prev[j]+1,next[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));
  prev=next;
 }
 return {errors:prev[b.length],words:a.length};
}
async function main(){
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'atune-whisper-compare-'));
 try{
  const {pipeline,env}=await import('@xenova/transformers');
  env.cacheDir=path.join(dir,'models');
  const audio=[];
  for(let i=0;i<FIXTURES.length;i++){
   const file=path.join(dir,'speech-'+i+'.wav');
   await promisify(execFile)('espeak-ng',['-s','140','-w',file,FIXTURES[i]]);
   audio.push(await decodeAudio(file));
  }
  const reports=[];
  for(const config of CONFIGS){
   let pipe;
   try{
    const start=Date.now();pipe=await pipeline('automatic-speech-recognition',config.model,{quantized:config.quantized});
    const loadMs=Date.now()-start,cases=[];
    for(let i=0;i<audio.length;i++){
     const then=Date.now(),r=await pipe(audio[i],{return_timestamps:'word',chunk_length_s:30,stride_length_s:5});
     const e=errors(FIXTURES[i],r.text);
     cases.push({reference:FIXTURES[i],observed:r.text,wer:e.errors/e.words,errors:e.errors,words:e.words,inferenceMs:Date.now()-then,timesValid:Array.isArray(r.chunks)&&r.chunks.length>0&&r.chunks.every(c=>Array.isArray(c.timestamp)&&Number.isFinite(c.timestamp[0])&&c.timestamp[0]>=0&&(c.timestamp[1]===null||Number.isFinite(c.timestamp[1])&&c.timestamp[1]>=c.timestamp[0]))});
    }
    const wer=cases.reduce((n,c)=>n+c.errors,0)/cases.reduce((n,c)=>n+c.words,0);
    const report={...config,loadMs,wer,cases,meetsSyntheticGate:wer<=.15&&cases.every(c=>c.timesValid&&c.wer<=.15)};
    reports.push(report);console.log('STUDIO_WHISPER_COMPARISON '+JSON.stringify(report));
   }catch(err){const report={...config,error:err.message};reports.push(report);console.log('STUDIO_WHISPER_COMPARISON '+JSON.stringify(report));}
   finally{if(pipe)await pipe.dispose();}
  }
  console.log('STUDIO_WHISPER_RESULT '+JSON.stringify({reports,selected:null,notes:'Synthetic speech only; model choice requires independent review and human-speech qualification.'}));
  if(!reports.some(r=>r.meetsSyntheticGate))process.exitCode=1;
 }finally{await fs.rm(dir,{recursive:true,force:true});}
}
main().catch(err=>{console.error(err.message);process.exitCode=1;});
