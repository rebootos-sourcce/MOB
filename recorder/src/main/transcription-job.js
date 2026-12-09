'use strict';
class TranscriptionCancelledError extends Error {
 constructor(){super('Transcription canceled');this.name='TranscriptionCancelledError';}
}
function createJobGate(){
 let active=null;
 async function run(recordingId,task){
  if(typeof recordingId!=='string'||!recordingId)throw Error('Recording identity required');
  if(active)throw Error('Transcription already in progress');
  const job={recordingId,canceled:false,committing:false,controller:new AbortController()};
  active=job;
  const check=()=>{if(job.canceled)throw new TranscriptionCancelledError();};
  const beginCommit=()=>{check();job.committing=true;};
  try{return await task({check,beginCommit,signal:job.controller.signal});}
  finally{if(active===job)active=null;}
 }
 function cancel(recordingId){
  if(!active)return {ok:false,reason:'not running'};
  if(recordingId!==active.recordingId)return {ok:false,reason:'different recording'};
  if(active.committing)return {ok:false,reason:'finishing'};
  active.canceled=true;active.controller.abort();
  return {ok:true};
 }
 return {run,cancel};
}
module.exports={createJobGate,TranscriptionCancelledError};
