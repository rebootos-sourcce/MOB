/* ============================================================
   ACHIEVEMENTS, THE ENGINE HALF. Compass and Achievements, Phases 0 and 1
   of the board module of that name, 6 December.

   THE LOOP IN ONE LINE, the board's: choose a pattern, do its work on days
   you pick, and each finished level lights a mark that never goes dark.

   WHY A MODULE OF ITS OWN, LAST IN THE ENGINE. Everything here reads tables
   other modules define (MARKS in ladder.js, the challenge rows in
   practice.js, the XW station table in engine/data), and it adds to
   the export contract with Object.assign after export.js has written it,
   so nothing here edits the contract's own literal. The points ledger is a
   separate module with a separate field (engine/progress.js, p.progress)
   and a separate seat; nothing in this file pays or counts a point.

   Pure, host free, and the caller passes the moment.
   ============================================================ */
/* ============================================================
   RECEIPTS, ca-10. A mark that never goes dark has to be written down,
   because a read of the record cannot keep it: a level is read off done
   days and a day can be taken back, a state mark is read off an axis and an
   axis can fall back. His D04 in the V3 handoff says an earned mark stays
   lit. So the moment a thing is earned it is written once, as a receipt on
   p.achieve.marks, keyed by what was earned, and never removed.

   HARVESTED FROM PR 259's progress.js, the receipt half only: a blank, a
   boundary, an append only apply, a settle that writes what is due, and a
   why that says whether each piece of evidence is still on the record. Not
   ported, on the board's word (ca-10): its regrouping of the mark families
   into quarters, its point rates and its entity catalogue. Its function
   names are not ported either. progressBlank, progressValidate,
   progressApply, progressSettle and progressWhy are the points ledger's
   (engine/progress.js, p.progress, another seat's module), so the same
   five are achBlank, achValidate, achApply, achSettle and achWhy here, on
   a field of their own. A receipt is never a point and nothing here pays.

   A RECEIPT is {k, at, v, ev}:
     k   what was earned, one of the kinds in achKind below
     at  when, as an ISO stamp, or null when the record cannot say. A
         crossing is dated only when the day it happened is the day it is
         written; a receipt written later for something already true says
         null rather than invent a moment (PR 259's rule, kept)
     v   the rule version it was earned under, so a later rule never
         rewrites one already written
     ev  the evidence ids, which achWhy reads back as present, removed or
         legacy. ACH_LEGACY marks a receipt moved off the browser (ca-12).

   ADDITIVE AND ABSENT UNTIL WRITTEN. Not in blankProfile, so a record from
   before this reads back exactly as it went in, and the field appears on the
   first save that has something to write. Refused by name at
   validateProfile. Outside undo by construction: undoState names the
   fields it keeps and this is not one of them, so an undo can never take a
   receipt back.
   ============================================================ */
var ACH_V=1;
var ACH_CAP=4000, ACH_EV_CAP=64;
var ACH_LEGACY='legacy:browser';
/* a score is not held by this record, under any of its usual names */
var ACH_NEVER=['points','balance','total','score','count','level','userId','user_id'];
var ACH_KEYS=['v','marks'];
var ACH_RKEYS=['k','at','v','ev'];
function achBlank(){return {v:ACH_V, marks:[]};}
function achIso(x){return typeof x==='string'&&!isNaN(Date.parse(x));}
/* what a receipt key names. Every kind is checked against the live table
   it names, so a key for a mark nobody defines is refused, not kept. */
function achKind(k){
 if(typeof k!=='string'||k.length>120)return null;
 var m;
 if((m=/^mark:(.+)$/.exec(k)))
  return (typeof MARKS!=='undefined'&&MARKS.some(function(x){return x.k===m[1];}))?'mark':null;
 if((m=/^lv:([1-9]):(ch:.+)$/.exec(k))){
  var e=[]; practiceChalCheck(e,'id',{id:m[2], did:[]});
  return (+m[1]<=CHAL_LEVELS&&!e.length)?'level':null;}
 if((m=/^seal:([A-Z]{2}):(rel|rit|aff)$/.exec(k)))
  return xwIsChallenge(xwStationId(m[1]))?'seal':null;
 return null;}
/* THE BOUNDARY. Called by validateProfile into its errs, so one bad receipt
   refuses the record and pImport stays atomic. Nothing is clamped. */
function achValidate(errs,o,path){
 path=path||'achieve';
 var out=achBlank();
 if(!o||typeof o!=='object'||Array.isArray(o)){errs.push(path+' is not an object'); return out;}
 Object.keys(o).forEach(function(k){
  if(ACH_NEVER.indexOf(k)>=0)errs.push(path+'.'+k+' is not held by this record: a receipt is kept, never a score');
  else if(ACH_KEYS.indexOf(k)<0)errs.push(path+' may not carry '+k);});
 if(!(Number.isInteger(o.v)&&o.v>=1&&o.v<=ACH_V))errs.push(path+'.v is not a version this build reads: '+JSON.stringify(o.v));
 if(!Array.isArray(o.marks)){errs.push(path+'.marks is not a list'); return out;}
 if(o.marks.length>ACH_CAP){errs.push(path+'.marks holds '+o.marks.length+', more than '+ACH_CAP); return out;}
 var seen={};
 o.marks.forEach(function(x,i){
  var at=path+'.marks['+i+']';
  if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not a receipt'); return;}
  var bad=Object.keys(x).filter(function(k){return ACH_RKEYS.indexOf(k)<0;});
  if(bad.length){errs.push(at+' may not carry '+bad.join(', ')); return;}
  if(!achKind(x.k)){errs.push(at+'.k names nothing that can be earned: '+JSON.stringify(x.k)); return;}
  if(seen[x.k]){errs.push(at+'.k is written twice: '+x.k); return;}
  if(!(x.at===null||achIso(x.at))){errs.push(at+'.at is not a date or null'); return;}
  if(!(Number.isInteger(x.v)&&x.v>=1)){errs.push(at+'.v is not a rule version'); return;}
  if(!(Array.isArray(x.ev)&&x.ev.length<=ACH_EV_CAP&&x.ev.every(function(s){return typeof s==='string'&&s.length>0&&s.length<=120;}))){
   errs.push(at+'.ev is not a list of evidence ids, '+ACH_EV_CAP+' at most'); return;}
  seen[x.k]=1;
  out.marks.push({k:x.k, at:x.at, v:x.v, ev:x.ev.slice()});});
 return out;}
/* THE ONE WRITE, pure and append only: the record's receipts with the new
   ones after them, both through the boundary. There is no remove path, and
   a key already written is refused rather than written again. */
function achApply(p,add){
 var errs=[], old=achValidate(errs,(p&&p.achieve)||achBlank(),'achieve');
 var a=add||{};
 Object.keys(a).forEach(function(k){if(k!=='marks')errs.push('an addition may not carry '+k);});
 if(a.marks!==undefined&&!Array.isArray(a.marks))errs.push('an addition\'s marks is not a list');
 if(errs.length)return {ok:false, errs:errs};
 var next={v:ACH_V, marks:old.marks.concat(a.marks||[])};
 var v=achValidate(errs,next,'achieve');
 return errs.length?{ok:false, errs:errs}:{ok:true, achieve:v};}
/* has the record a receipt for k */
function achHas(p,k){
 var m=p&&p.achieve&&p.achieve.marks;
 return Array.isArray(m)&&m.some(function(x){return x&&x.k===k;});}
/* WHAT IS DUE. Each source reads the record and answers the receipts it
   owes that are not written yet; settle runs them all. A source is added by
   the task that earns its kind (levels, ca-11; marks, ca-15), so this list
   is the whole of what can write a receipt on a save. */
var ACH_SOURCES=[];
function achSettle(p,now){
 var have={}, out=[];
 ((p&&p.achieve&&p.achieve.marks)||[]).forEach(function(x){if(x)have[x.k]=1;});
 ACH_SOURCES.forEach(function(src){
  src(p,now,have).forEach(function(x){if(!have[x.k]){have[x.k]=1; out.push(x);}});});
 return {marks:out};}
/* WHY A RECEIPT IS THERE. Each evidence id read back against the record as
   it stands: present, removed (the receipt stays, and says so rather than
   hiding it), or legacy for a mark moved off the browser with no evidence
   to point at. ACH_EVIDENCE answers one id; a kind adds its own prefix. */
var ACH_EVIDENCE={};
function achWhy(p,k,now){
 var r=((p&&p.achieve&&p.achieve.marks)||[]).filter(function(x){return x&&x.k===k;})[0];
 if(!r)return {kind:null, receipt:null, rows:[]};
 return {kind:achKind(k), receipt:r, rows:r.ev.map(function(id){
  if(id===ACH_LEGACY)return {id:id, status:'legacy'};
  var pre=id.split(':')[0], f=ACH_EVIDENCE[pre];
  return {id:id, status:f?(f(p,id,now)?'present':'removed'):'removed'};})};}
/* THE SAVE'S SEAM, the timeline's posture (tlHold, tlTry, tlBack in
   engine/schema.js): pSave and pSaveSnap hold the receipts as they were,
   settle what is due into the record, and put them back if the write is
   refused, so memory never holds a receipt the disk was not given. A settle
   that throws never costs the person their write: it is put back and the
   save goes on, and the next save settles again. Never on a worked example. */
function achHold(p){return p?p.achieve:undefined;}
function achBack(p,held){if(!p)return; if(held===undefined)delete p.achieve; else p.achieve=held;}
function achTry(p,now){
 if(!p||typeof p!=='object')return null;
 if(typeof showOnly==='function'&&showOnly(p))return null;
 var held=achHold(p);
 try{
  var add=achSettle(p,now||Date.now());
  if(!add.marks.length)return {wrote:0};
  var r=achApply(p,add);
  if(!r.ok){achBack(p,held); return {wrote:0, errs:r.errs};}
  p.achieve=r.achieve; return {wrote:add.marks.length};}
 catch(e){achBack(p,held); return null;}}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 XW_LABELS:XW_LABELS, XW_RESEARCH:XW_RESEARCH, xwRows:xwRows, xwOf:xwOf, xwIsChallenge:xwIsChallenge,
 xwSabId:xwSabId, xwFetterId:xwFetterId, xwStationId:xwStationId, xwStationKeys:xwStationKeys,
 /* two source tables the XW table reads that the contract never carried,
    so a headless check had no route to compare against them */
 CHALLENGE:CHALLENGE, BECOMING_SAME:BECOMING_SAME,
 /* the level table, engine/practice.js (ca-01), and the hover text a gate
    holds to it */
 CHAL_RULES:CHAL_RULES, CHAL_RULE:CHAL_RULE, chalAt:chalAt, chalLevelOfDays:chalLevelOfDays,
 UNPACK_BASE:UNPACK_BASE,
 /* receipts, ca-10 */
 ACH_V:ACH_V, ACH_CAP:ACH_CAP, ACH_LEGACY:ACH_LEGACY, ACH_NEVER:ACH_NEVER, ACH_SOURCES:ACH_SOURCES,
 ACH_EVIDENCE:ACH_EVIDENCE, achBlank:achBlank, achKind:achKind, achValidate:achValidate,
 achApply:achApply, achHas:achHas, achSettle:achSettle, achWhy:achWhy,
 achHold:achHold, achBack:achBack, achTry:achTry});
