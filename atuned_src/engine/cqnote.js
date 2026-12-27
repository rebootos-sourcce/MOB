/* ============================================================
   THE PICTURE NOTE, 27 December (training rule 29): the pieces the reply keeps beside what it says, each with a level
   1 to 5, the number of the piece above it and whether it is open, seen or released. A broken note is nothing. Pure.
   ============================================================ */
var SRC_PICTURE_REVISION='talk-picture-1', CQ_NOTE_MAX=8;
function cqNoteRead(a){
 var out=[];
 (Array.isArray(a)?a:[]).forEach(function(x){
  if(out.length<CQ_NOTE_MAX&&x&&x.l>=1&&x.l<=5&&x.u>=0&&x.u<=out.length&&(x.s==='open'||x.s==='seen'||x.s==='released')&&typeof x.p==='string'&&x.p&&x.p.length<=80)
   out.push({l:Math.floor(x.l),u:Math.floor(x.u),s:x.s,p:x.p.replace(/[;|\[\]\r\n]+/g,' ')});});
 return out;}
function cqNoteText(p){return (p||[]).map(function(x){return [x.l,x.u,x.s,x.p].join('|');}).join('; ');}
/* what a thread takes: the words and the level, top down */
function cqNoteThread(p){return (p||[]).filter(function(x){return x.s!=='released';}).slice().sort(function(a,b){return a.l-b.l;}).map(function(x){return {p:x.p,l:x.l};});}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqNoteRead:cqNoteRead,cqNoteText:cqNoteText,cqNoteThread:cqNoteThread,SRC_PICTURE_REVISION:SRC_PICTURE_REVISION});
