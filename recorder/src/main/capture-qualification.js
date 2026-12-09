'use strict';
const {execFile}=require('node:child_process');
const {promisify}=require('node:util');
const ffmpeg=require('./ffmpeg');
const execute=promisify(execFile);
function progress(stdout){
 const rows=String(stdout).split(/\r?\n/),result={endMs:null,frames:null};
 for(const row of rows){
  const [key,value]=row.split('=');
  if(key==='out_time_us'&&/^\d+$/.test(value))result.endMs=Number(value)/1000;
  if(key==='frame'&&/^\d+$/.test(value.trim()))result.frames=Number(value);
 }
 if(!rows.includes('progress=end')||!Number.isFinite(result.endMs)||result.endMs<=0)throw Error('Stream measurement incomplete');
 return result;
}
async function stream(file,kind){
 const {stdout}=await execute(ffmpeg.binaryPath(),['-hide_banner','-v','error','-i',file,'-map','0:'+kind+':0',...(kind==='v'?['-an','-vsync','0']:['-vn']),'-progress','pipe:1','-nostats','-f','null','-'],{timeout:900000,maxBuffer:4*1024*1024,windowsHide:true});
 return progress(stdout);
}
function summarize(samples){
 if(!samples.length)return null;
 return {count:samples.length,cpuMean:samples.reduce((n,s)=>n+s.cpu,0)/samples.length,workingSetPeakKiB:Math.max(...samples.map(s=>s.workingSetKiB))};
}
async function measureCapture({file,durationMs,captureMs,finalizeMs,canvas,samples,compositor}){
 const [video,audio,containerMs]=await Promise.all([stream(file,'v'),stream(file,'a'),ffmpeg.probeDuration(file)]);
 if(!Number.isFinite(containerMs)||!Number.isFinite(finalizeMs)||!Number.isSafeInteger(video.frames)||video.frames<1)throw Error('Missing measurement: '+JSON.stringify({containerMs,finalizeMs,video,audio}));
 const skewMs=Math.abs(video.endMs-audio.endMs);
 return {fixture:'synthetic capture, not physical device qualification',requestedMs:captureMs,recordedMs:durationMs,containerMs,finalizeMs,canvas,video,audio,streamEndSkewMs:skewMs,compositor,idle:summarize(samples.idle),recording:summarize(samples.recording),gates:{duration:Math.abs(containerMs-durationMs)<=Math.max(250,durationMs*.01),finalization:finalizeMs<=durationMs,streamEndSkew:skewMs<=100},limitations:['Stream endpoint skew is not calibrated A/V synchronization drift.','Variable-frame-rate compositor skips unchanged frames deliberately; dropped-frame percentage remains unmeasured.','Synthetic devices and hosted runner resources are not representative Windows hardware.']};
}
module.exports={measureCapture,progress,summarize};
