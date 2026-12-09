'use strict';
const {spawn}=require('node:child_process');
const {binaryPath}=require('./ffmpeg');
const SAMPLE_RATE=16000;
const MAX_SECONDS=3600;
// Node has no Web Audio AudioContext: provide Whisper with mono 16kHz PCM.
// Decode s16le to keep intermediate memory bounded; no shell or network.
function decodeAudio(file,{signal,maxSeconds=MAX_SECONDS}={}){
 if(typeof file!=='string'||!file||!Number.isFinite(maxSeconds)||maxSeconds<=0||maxSeconds>MAX_SECONDS)throw Error('Invalid transcription audio request');
 return new Promise((resolve,reject)=>{
  if(signal?.aborted){reject(Error('Audio decode canceled'));return;}
  const child=spawn(binaryPath(),['-hide_banner','-loglevel','error','-nostdin','-i',file,'-map','0:a:0','-vn','-ac','1','-ar',String(SAMPLE_RATE),'-f','s16le','pipe:1'],{windowsHide:true});
  const maxBytes=Math.floor(maxSeconds*SAMPLE_RATE)*2;
  let buffers=[],length=0,done=false,error=null;
  function stop(err){if(!error)error=err;try{child.kill('SIGKILL');}catch(_){}}
  function finish(err,result){
   if(done)return;done=true;signal?.removeEventListener('abort',abort);
   if(err)reject(err);else resolve(result);
  }
  function abort(){stop(Error('Audio decode canceled'));}
  signal?.addEventListener('abort',abort,{once:true});
  if(signal?.aborted)abort();
  child.stdout.on('data',chunk=>{
   if(error)return;
   if(length+chunk.length>maxBytes){buffers=[];stop(Error('Recording exceeds the supported transcription duration'));return;}
   length+=chunk.length;buffers.push(chunk);
  });
  child.stderr.on('data',()=>{});
  child.on('error',err=>finish(error||err));
  child.on('close',code=>{
   if(error)return finish(error);
   if(code!==0||length===0||length%2)return finish(Error('No decodable audio track'));
   const pcm=Buffer.concat(buffers,length),audio=new Float32Array(length/2);buffers=[];
   for(let i=0;i<audio.length;i++)audio[i]=pcm.readInt16LE(i*2)/32768;
   finish(null,audio);
  });
 });
}
module.exports={decodeAudio,SAMPLE_RATE,MAX_SECONDS};
