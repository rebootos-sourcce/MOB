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
/* what a thread takes: the words and the level, top down. A thread is shown back to them as theirs, so only pieces
   made of words they used, at any level: a name she gave the program is never kept as their own */
function cqNoteFold(t){return String(t||'').toLowerCase().replace(/[\u2018\u2019']/g,'').replace(/[^a-z0-9\u00c0-\u024f]+/g,' ').trim();}
function cqNoteThread(p,said){
 var theirs=' '+cqNoteFold(said)+' ';
 return (p||[]).filter(function(x){return x.s!=='released'&&cqNoteFold(x.p).split(' ').every(function(w){return w&&theirs.indexOf(' '+w+' ')>=0;});}).slice().sort(function(a,b){return a.l-b.l;}).map(function(x){return {p:x.p,l:x.l};});}
/* rule 44: the one word running their talk and the feeling family the engine's own matching puts it in, as a private
   line beside the notes. Saboteurs are not read off a few sentences. turns: their lines only */
var CQ_WORD_SKIP=/^(?:about|after|again|because|before|being|could|didn|doesn|don|every|going|gonna|have|just|know|like|really|said|should|something|that|their|them|then|there|they|thing|things|think|this|time|want|was|were|what|when|which|with|would|yeah|your|i'm|it's|don't|can't|didn't)$/;
function cqTalkHint(turns){
 var all=(turns||[]).join('. ').toLowerCase().replace(/\u2019/g,"'"), n={}, word='', fet={}, top='';
 (all.match(/[a-z']{4,}/g)||[]).forEach(function(w){if(!CQ_WORD_SKIP.test(w))n[w]=(n[w]||0)+1;});
 Object.keys(n).forEach(function(w){if(n[w]>=3&&(!word||n[w]>n[word]))word=w;});
 (all?parseStory(all).imprints:[]).forEach(function(x){if(x.fetter){fet[x.fetter]=(fet[x.fetter]||0)+x.amount; if(!top||fet[x.fetter]>fet[top])top=x.fetter;}});
 if(!word&&!top)return '';
 return 'For you only, never name it: '+(word?'the word running this talk is \u201c'+word+'\u201d':'')+(word&&top?', and ':'')+(top?'what they have said leans to '+top.toLowerCase():'')+'.';}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{cqNoteRead:cqNoteRead,cqNoteText:cqNoteText,cqNoteThread:cqNoteThread,SRC_PICTURE_REVISION:SRC_PICTURE_REVISION,cqTalkHint:cqTalkHint});
