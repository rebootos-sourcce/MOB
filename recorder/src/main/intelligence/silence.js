'use strict';
const {validatedWords}=require('./word-timing');
const DEFAULT_MIN_SILENCE_MS=500,KEEP_LEAD_MS=100,KEEP_TRAIL_MS=50;
function detectSilences(words,totalDurationMs,minSilenceMs=DEFAULT_MIN_SILENCE_MS){
 const sorted=validatedWords(words);
 if(!sorted?.length||!Number.isFinite(totalDurationMs)||totalDurationMs<=0||!Number.isFinite(minSilenceMs)||minSilenceMs<150||sorted.some(w=>w.endMs>totalDurationMs||w.endMs<=w.startMs))return [];
 const gaps=[];
 function add(lo,hi,leading=false,trailing=false){
  if(hi-lo<minSilenceMs)return;
  const start=lo+(leading?0:KEEP_LEAD_MS),end=hi-(trailing?0:KEEP_TRAIL_MS);
  if(end>start)gaps.push({start_ms:start,end_ms:end});
 }
 let end=0;
 for(let i=0;i<sorted.length;i++){
  const w=sorted[i];
  if(w.startMs>end)add(end,w.startMs,i===0,false);
  end=Math.max(end,w.endMs); // union overlapping speech; never regress
 }
 add(end,totalDurationMs,false,true);
 return gaps;
}
module.exports={detectSilences};
