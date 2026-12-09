'use strict';
// Candidate-only timing analysis. A transcript gap is not proof of
// acoustic silence. Malformed or ambiguous timing fails closed.
function validatedWords(words){
 if(!Array.isArray(words)||words.some(w=>!w||typeof w.word!=='string'||!w.word.trim()||!Number.isFinite(w.start)||!Number.isFinite(w.end)||w.start<0||w.end<=w.start))return null;
 return words.map(w=>({...w,startMs:Math.round(w.start*1000),endMs:Math.round(w.end*1000)})).sort((a,b)=>a.startMs-b.startMs||a.endMs-b.endMs);
}
module.exports={validatedWords};
