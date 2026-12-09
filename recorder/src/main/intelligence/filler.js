'use strict';
const {validatedWords}=require('./word-timing');
// Preserve affirmations (uh-huh, mhm) and ambiguous reflective sounds.
const FILLERS=new Set(['um','uh','er','uhh','umm']);
const PRE_PAD_MS=150,POST_PAD_MS=50;
function isFillerWord(word){
 return typeof word==='string'&&FILLERS.has(word.toLowerCase().trim().replace(/^[.,!?]+|[.,!?]+$/g,''));
}
function detectFillers(words){
 const sorted=validatedWords(words);if(!sorted)return [];
 const raw=[];
 for(let i=0;i<sorted.length;i++){
  const w=sorted[i];if(!isFillerWord(w.word)||w.endMs<=w.startMs)continue;
  let lo=Math.max(0,w.startMs-PRE_PAD_MS),hi=w.endMs+POST_PAD_MS,blocked=false;
  for(const other of sorted){
   if(other.startMs>=hi)break;
   if(isFillerWord(other.word))continue;
   if(other.endMs<=w.startMs)lo=Math.max(lo,other.endMs);
   else if(other.startMs>=w.endMs)hi=Math.min(hi,other.startMs);
   else {blocked=true;break;} // ambiguous overlapping meaningful speech
  }
  if(!blocked&&hi>lo)raw.push({start_ms:lo,end_ms:hi});
 }
 const out=[];
 for(const seg of raw){
  const last=out.at(-1);
  if(last&&seg.start_ms<=last.end_ms)last.end_ms=Math.max(last.end_ms,seg.end_ms);
  else out.push({...seg});
 }
 return out;
}
// Use actual lexical identity, not a padded interval containing a
// neighboring word's start timestamp.
function safeFillerWords(words){
 const sorted=validatedWords(words);if(!sorted)return [];
 const meaningful=sorted.filter(w=>!isFillerWord(w.word));
 return sorted.filter(w=>isFillerWord(w.word)&&w.endMs>w.startMs&&!meaningful.some(m=>m.startMs<w.endMs&&m.endMs>w.startMs));
}
module.exports={detectFillers,isFillerWord,safeFillerWords};
