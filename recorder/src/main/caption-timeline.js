'use strict';
const {formCaptions}=require('./intelligence/captions');
// A word crossing a removed interval cannot reliably be reconstructed
// from timestamps alone. Omit it rather than claim it survived intact.
// All times are in milliseconds here until caption formation.
function retainedWords(words,entries,durationMs){
 if(!Number.isFinite(durationMs)||durationMs<=0)throw Error('Invalid source duration');
 const timeline=entries.length?entries:[{source_start_ms:0,source_end_ms:durationMs,output_start_ms:0,output_end_ms:durationMs}];
 const output=[];
 for(const w of words){
  if(typeof w.word!=='string'||!w.word.trim()||!Number.isFinite(w.start_ms)||!Number.isFinite(w.end_ms)||w.start_ms<0||w.end_ms<=w.start_ms||w.end_ms>durationMs)continue;
  const seg=timeline.find(e=>w.start_ms>=e.source_start_ms&&w.end_ms<=e.source_end_ms);
  if(!seg)continue;
  const start=seg.output_start_ms+w.start_ms-seg.source_start_ms;
  const end=seg.output_start_ms+w.end_ms-seg.source_start_ms;
  if(start<0||end>seg.output_end_ms||end<=start)continue;
  output.push({word:w.word.trim(),start:start/1000,end:end/1000});
 }
 return output.sort((a,b)=>a.start-b.start||a.end-b.end);
}
function timelineCaptions(words,entries,durationMs){
 const duration=entries.length?entries.at(-1).output_end_ms:durationMs;
 const retained=retainedWords(words,entries,durationMs);
 const caps=formCaptions(retained);
 return caps.map((c,i)=>({...c,end_ms:Math.min(c.end_ms,duration,caps[i+1]?.start_ms??duration)})).filter(c=>c.end_ms>c.start_ms&&c.start_ms>=0);
}
function time(ms,separator){
 const n=Math.round(ms),h=Math.floor(n/3600000),m=Math.floor(n/60000)%60,s=Math.floor(n/1000)%60;
 return [h,m,s].map(x=>String(x).padStart(2,'0')).join(':')+separator+String(n%1000).padStart(3,'0');
}
function captionFile(caps,format){
 if(!['srt','vtt'].includes(format))throw Error('Invalid caption format');
 const separator=format==='srt'?',':'.';
 // Caption text is plain data. Escape WebVTT markup and suppress blank-line
 // injection; SRT players likewise should not parse provider-like tags.
 const plain=text=>String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\s+/g,' ').trim();
 const body=caps.map((c,i)=>(format==='srt'?String(i+1)+'\n':'')+time(c.start_ms,separator)+' --> '+time(c.end_ms,separator)+'\n'+plain(c.text)).join('\n\n');
 return (format==='vtt'?'WEBVTT\n\n':'')+body+'\n';
}
module.exports={retainedWords,timelineCaptions,captionFile};
