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
var ACH_PAT_KEY=/^(found|whole):(sab|cx|hy):[a-z0-9_]{1,64}$/;
function achKind(k){
 if(typeof k!=='string'||k.length>120)return null;
 if(ACH_PAT_KEY.test(k))return 'pattern';
 var m;
 if((m=/^mark:(.+)$/.exec(k)))
  return (typeof MARKS!=='undefined'&&MARKS.some(function(x){return x.k===m[1];}))?'mark':null;
 if((m=/^lv:([1-9]):(ch:.+)$/.exec(k))){
  var e=[]; practiceChalCheck(e,'id',{id:m[2], did:[]});
  /* CHAL_LV_MAX and not CHAL_LEVELS: a level 4 or 5 receipt written under
     the replaced five level rule is a true receipt and must still load */
  return (+m[1]<=CHAL_LV_MAX&&!e.length)?'level':null;}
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
 /* the climb's high mark, ca-12: a coherence, so 0 to 100, and never clamped */
 if(o.hi!==undefined){
  if(typeof o.hi==='number'&&isFinite(o.hi)&&o.hi>=0&&o.hi<=100)out.hi=o.hi;
  else errs.push(path+'.hi is not a coherence from 0 to 100: '+JSON.stringify(o.hi));}
 /* the challenges taken on, ca-13, through their own check */
 if(o.enrol!==undefined)out.enrol=achEnrolCheck(errs,o.enrol,path+'.enrol');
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
 Object.keys(a).forEach(function(k){if(k!=='marks'&&k!=='hi')errs.push('an addition may not carry '+k);});
 if(a.marks!==undefined&&!Array.isArray(a.marks))errs.push('an addition\'s marks is not a list');
 if(errs.length)return {ok:false, errs:errs};
 var next={v:ACH_V, marks:old.marks.concat(a.marks||[])};
 /* the high mark only rises: an addition below it leaves it where it is */
 if(old.hi!==undefined||a.hi!==undefined)next.hi=Math.max(old.hi||0,typeof a.hi==='number'?a.hi:0);
 /* a receipt never changes what was taken on (ca-13) */
 if(old.enrol!==undefined)next.enrol=old.enrol;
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
function achSettle(p,now,o){
 var have={}, out=[];
 ((p&&p.achieve&&p.achieve.marks)||[]).forEach(function(x){if(x)have[x.k]=1;});
 ACH_SOURCES.forEach(function(src){
  src(p,now,have).forEach(function(x){if(!have[x.k]){have[x.k]=1; out.push(x);}});});
 var add={marks:out};
 /* and the climb's high mark, raised to today's coherence when it is
    higher (ca-12); o.cq is the caller's reading, never computed here */
 if(o&&typeof o.cq==='number'&&isFinite(o.cq)&&achHiOf(o.cq)>achHi(p))add.hi=achHiOf(o.cq);
 return add;}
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
function achTry(p,now,o){
 if(!p||typeof p!=='object')return null;
 if(typeof showOnly==='function'&&showOnly(p))return null;
 var held=achHold(p);
 try{
  var add=achSettle(p,now||Date.now(),o);
  if(!add.marks.length&&add.hi===undefined)return {wrote:0};
  var r=achApply(p,add);
  if(!r.ok){achBack(p,held); return {wrote:0, errs:r.errs};}
  p.achieve=r.achieve; return {wrote:add.marks.length};}
 catch(e){achBack(p,held); return null;}}
/* AND THE HOST IS TOLD ONCE THE WRITE HAS LANDED, 24 December. A receipt was
   written on the save and nobody knew: First story landed in silence. The save
   calls this after the disk has taken it and never before, so what a person is
   shown is what the record holds. keys are the marks this save dated to
   today; one written undated was earned some other day and is not news. It
   answers every landed save, with no keys on most, because choosing an act moves a
   person on and earns nothing. A host that throws never costs the save. */
var ACH_HOST=null;
function bindEarned(fn){ACH_HOST=(typeof fn==='function')?fn:null; return !!ACH_HOST;}
function achTold(p,held){
 if(!ACH_HOST||!p)return;
 try{
  var had={}; ((held&&held.marks)||[]).forEach(function(x){if(x)had[x.k]=1;});
  ACH_HOST(p,((p.achieve&&p.achieve.marks)||[]).filter(function(x){return x&&!had[x.k]&&x.at!==null;}).map(function(x){return x.k;}));}
 catch(e){}}
/* ============================================================
   A LEVEL REACHED NEVER GOES DARK, ca-11. His D04 in the V3 handoff: an
   earned level stays lit. Until tonight a level was only read off the done
   days, so a day taken back took the level back with it. Now the save that
   crosses a level writes its receipt, lv:<level>:<challenge id>, and the
   badge reads the receipt.

   THE TEAM'S PICK, flagged on the board for him to catch live: the badge
   follows the receipt and the coherence point does not. chalPoints and
   chalLift (engine/compute.js) still read the live done days, so a day
   taken back takes its CQ point back while the ring it lit stays lit. CQ is
   a reading, and a reading that kept a point for a day no longer on the
   record would be a reading of nothing. The ring is a thing he said is
   earned and kept.

   A receipt is dated only when the day that crossed the level is the day
   it is written, which is every crossing a press makes. A level already
   reached on an older record is written undated, never given an invented
   moment, and its days are its evidence either way.
   ============================================================ */
/* the level rule a challenge reads: the one it was taken on under, pinned
   at the press (ca-13, achEnrol), or the current one for a challenge nobody
   chose */
function achRuleOf(p,id){var e=achEnrolOf(p,id); return e?chalRuleOf(e.r):CHAL_RULE;}
function achLevelSource(p,now,have){
 var out=[], today=pracDay(now), stamp=new Date(now).toISOString();
 chalRows(p).forEach(function(r){
  var rule=achRuleOf(p,r.id), at=chalAt(rule);
  var did=r.did.filter(function(d){return pracSoon(d,today);}).sort(function(a,b){return a-b;});
  for(var L=1;L<=chalLevelOfDays(did.length,rule);L++){
   var k='lv:'+L+':'+r.id; if(have[k])continue;
   var upto=did.slice(0,at[L-1]), cross=upto[upto.length-1];
   out.push({k:k, at:cross===today?stamp:null, v:rule,
    ev:upto.map(function(d){return 'day:'+d+':'+r.id;})});}});
 return out;}
ACH_SOURCES.push(achLevelSource);
/* a day's evidence is present while that day is still on that challenge */
ACH_EVIDENCE.day=function(p,id){
 var m=/^day:(\d+):(ch:.+)$/.exec(id); if(!m)return false;
 return chalRows(p).some(function(r){return r.id===m[2]&&r.did.indexOf(+m[1])>=0;});};
/* THE LEVEL A BADGE SHOWS: the higher of the live level and the highest
   level a receipt holds. The coherence point is never read from here. */
/* A RECEIPT FROM A REPLACED RULE lights the level its days stand for now,
   ruling 248: lv:5 under rule 1 was 42 kept days, which is level 2 of the
   three. Read through the raw row the receipt names (its v), never through
   the replacement, or every old receipt would read as the new numbers. A
   receipt whose rule is the challenge's own rule is its level as written.
   Known edge, written in the PR: a record holding a rule 1 lv:1 cannot also
   be written a rule 2 lv:1 (one key, achApply refuses it twice), so that
   badge follows the live days until the person's next level writes its own. */
function chalLevelKept(p,id){
 var r=chalRows(p).filter(function(x){return x.id===id;})[0];
 var rule=achRuleOf(p,id), lv=chalLevel(r,rule);
 ((p&&p.achieve&&p.achieve.marks)||[]).forEach(function(x){
  var m=x&&/^lv:([1-9]):(ch:.+)$/.exec(x.k); if(!m||m[2]!==id)return;
  var L=+m[1], row=CHAL_RULES[x.v];
  if(chalRuleOf(x.v)!==x.v&&Array.isArray(row)&&row[L-1])L=chalLevelOfDays(row[L-1],rule);
  if(L>lv)lv=L;});
 return Math.min(chalLevels(rule),lv);}
/* ============================================================
   THE CLIMB'S SEALS AND HIGH MARK, ON THE RECORD, ca-12. The Compass kept
   both in the browser under source.climb.<id> (ui/cone.js, clKeep), so a
   seal a person marked was gone with the browser and never travelled with
   the record, which every other part of the practice has done since the 21
   November ruling, "rituals travel with the record". A seal part is now a
   receipt, seal:<teacher>:<rel|rit|aff>, and the highest coherence the
   person has stood at is hi on the same field. Both only ever rise.

   MOVED ONCE, the ritChalAdopt posture (ui/ritcal.js): clAdopt reads the
   browser key, achAdoptClimb turns what it holds into receipts, the record
   is saved, and only once that save has landed is the key taken off the
   device. An imported seal is undated and its evidence is ACH_LEGACY, the
   board's rule that a legacy seal carries no invented level or date. Its
   high mark is a coherence the board measured and stored, so it is kept as
   the number it was.

   THE HIGH MARK RISES ON THE SAVE. The board raised it on every draw and
   wrote the browser each time; a draw that writes the record would be a
   save inside a render. So pSave reads today's coherence (achCqNow, the
   reading tlRowNow already takes in the same save) and settle raises hi to
   it, floored to a tenth so a coherence just under a gate never stands a
   person at the gate. Every coherence rise is itself a save, so the save
   that lifts it is the save that keeps it. The board draws max(hi, today).
   ============================================================ */
ACH_KEYS.push('hi');
var ACH_PARTS=['rel','rit','aff'];
function achHi(p){var h=p&&p.achieve&&p.achieve.hi; return (typeof h==='number'&&isFinite(h))?h:0;}
/* the seal parts a record holds, in the shape the board always read:
   {<teacher>:{rel:true, rit:true, aff:true}} */
function achSeals(p){
 var out={};
 ((p&&p.achieve&&p.achieve.marks)||[]).forEach(function(x){
  var m=x&&/^seal:([A-Z]{2}):(rel|rit|aff)$/.exec(x.k); if(!m)return;
  (out[m[1]]=out[m[1]]||{})[m[2]]=true;});
 return out;}
/* WHICH OF A SEAL'S THREE PARTS ARE DONE, 26 December. A seal under way only
   said so, and which part was missing sat behind a press. A seal covers every
   challenge on its turn, so a part is done for all of them, some, or none */
function achSealParts(p,id){
 var of=((xwOf(id)||{gate:{}}).gate.of)||[], S_=achSeals(p);
 return ACH_PARTS.map(function(part){
  var n=of.filter(function(sid){return !!(S_[sid.slice(6)]||{})[part];}).length;
  return n===0?'none':n===of.length?'all':'some';});}
/* a fetter released is one address of that fetter finished in a release (26
   December): the released addresses that carry this feeling, each once */
function achFetterReleased(p,nm){
 var seen={};
 ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){
  var i=String(k).split(':')[0]; if(BY[+i]&&BY[+i].cf===nm)seen[i]=1;});
 return Object.keys(seen).length;}
/* WHAT WAS UNLOCKED, AND WHEN, 26 December. The hidden panel plays a badge's
   symbol and names it, so it needs the day each earned one was won, and only
   the record's own receipts say it: the mark's, the last level's, or the
   latest of a seal's parts. No receipt, or an undated one, is history and is
   never announced. UNLOCK_DAYS keeps an older record from opening one panel
   after another for things done weeks ago (the team's pick) */
var UNLOCK_DAYS=3;
function achEarnedAt(p,t,rows){
 var by={}; ((p.achieve&&p.achieve.marks)||[]).forEach(function(x){if(x&&x.at)by[x.k]=Date.parse(x.at);});
 var one=function(t){
  if(t.kind==='seal'){
   var of=((xwOf(t.id)||{gate:{}}).gate.of)||[], last=0;
   var all=of.every(function(sid){
    var got=sid.indexOf('seal:')===0
     ?one({id:sid, kind:'seal'})
     :ACH_PARTS.reduce(function(a,part){var x=by['seal:'+sid.slice(6)+':'+part]; return a&&x?Math.max(a,x):0;},1);
    last=Math.max(last,got); return !!got;});
   return all?last:0;}
  /* the day the last of its saboteurs was won */
  if(t.label==='stack')return t.parts.reduce(function(a,id){return Math.max(a,one({id:id, kind:'saboteur', label:'challenge'}));},0);
  if(t.label==='challenge')return by['lv:'+chalLevels(achRuleOf(p,t.id))+':'+t.id]||0;
  return by[t.id]||0;};
 return one(t);}
/* A COMPLEX AND A HYPER COMPLEX ARE EARNED THROUGH THEIR SABOTEURS, 26
   December, the team's pick: nothing said what earns one. A complex's are the
   ones CXROSTER names, a hyper complex's are the ones SAB_LIB files in its
   family, and it is earned when every one of those challenges is earned. Read
   off the rows and written nowhere, so no record changes and no point is paid.
   The seat is the family's (a complex takes its first saboteur's). Kept out of
   achievementsRead, whose list is the challenges and the marks. */
function achStackRows(rows){
 var by={}; rows.forEach(function(t){by[t.id]=t;});
 var seatOf=function(fam){return (HCX_LIB.filter(function(h){return h.nm===fam;})[0]||{}).b||null;};
 var row=function(kind,nm,seat,sabs){
  var parts=sabs.map(function(s){return xwSabId(KB_KEY(s));});
  var won=parts.filter(function(id){return by[id]&&by[id].state==='earned';}).length;
  var under=parts.some(function(id){return by[id]&&by[id].state!=='available';});
  return {id:kind+':'+KB_KEY(nm).replace(/\s+/g,'_'), kind:kind, label:'stack', nm:nm, seat:seat, sub:null, parts:parts,
   state:parts.length&&won===parts.length?'earned':under?'active':'available'};};
 return CXROSTER.map(function(c){
   var first=SAB_LIB.filter(function(s){return KB_KEY(s.nm)===KB_KEY(c.sab[0]);})[0];
   return row('cx',c.nm,first?seatOf(first.hcx):null,c.sab);})
  .concat(HCX_LIB.map(function(h){
   return row('hy',h.nm,h.b,SAB_LIB.filter(function(s){return s.hcx===h.nm;}).map(function(s){return s.nm;}));}));}
/* the earned rows won in the last few days, oldest first. side is what it was:
   gold for something let go, green for something done */
function achUnlocks(p,now){
 now=now||Date.now();
 var rows=achievementsRead(p,{now:now}), least=pracDay(now)-UNLOCK_DAYS+1;
 return rows.concat(achStackRows(rows)).filter(function(t){return t.state==='earned';}).map(function(t){
  return {t:t, at:achEarnedAt(p,t), side:/^(saboteur|fetter|whole|found|cx|hy)$/.test(t.kind)?'gold':'green'};})
  .filter(function(x){return x.at&&pracDay(x.at)>=least;})
  .sort(function(a,b){return a.at-b.at;});}
/* ONE SEAL PART, pressed. Pure: answers the next achieve or why not. A part
   already marked is not written twice and answers same. */
function achSealMark(p,k,part,now){
 var key='seal:'+k+':'+part;
 if(ACH_PARTS.indexOf(part)<0||achKind(key)!=='seal')return {ok:false, err:'that is not a part of a seal on the climb'};
 if(achHas(p,key))return {ok:true, same:true, achieve:p.achieve};
 var r=achApply(p,{marks:[{k:key, at:new Date(now||Date.now()).toISOString(), v:1, ev:['press:'+part]}]});
 return r.ok?{ok:true, achieve:r.achieve}:{ok:false, err:r.errs.join('; ')};}
/* a press is the person's own report, and a report does not go away */
ACH_EVIDENCE.press=function(){return true;};
/* WHAT A BROWSER'S CLIMB KEY BECOMES. Only what the board itself could have
   written: a station the climb draws, a part of its seal, set true. Anything
   else in the key is left out rather than guessed at. */
function achAdoptClimb(p,kept){
 var add={marks:[]};
 if(!kept||typeof kept!=='object')return add;
 if(typeof kept.hi==='number'&&isFinite(kept.hi)&&kept.hi>0)add.hi=Math.min(100,kept.hi);
 var done=(kept.done&&typeof kept.done==='object')?kept.done:{};
 Object.keys(done).forEach(function(k){
  var d=done[k]; if(!d||typeof d!=='object')return;
  ACH_PARTS.forEach(function(part){
   var key='seal:'+k+':'+part;
   if(d[part]===true&&achKind(key)==='seal'&&!achHas(p,key))add.marks.push({k:key, at:null, v:1, ev:[ACH_LEGACY]});});});
 return add;}
/* today's coherence for the save to raise hi to, or null on a record with
   no reading. The same read tlRowNow makes in the same save. */
function achCqNow(){
 try{var r=compute(); return (r&&!r.unread&&isFinite(r.CQ))?Math.max(0,Math.min(100,r.CQ)):null;}catch(e){return null;}}
function achHiOf(cq){return Math.floor(cq*10)/10;}
/* ============================================================
   TAKE IT ON, PAUSE, RESUME, COMPLETE, ca-13. The handoff's loop starts
   with "choose a pattern", and until tonight nothing on the record said a
   person had chosen one: a challenge was whatever the reading put on the
   Ritual page. achieve.enrol holds one row per challenge a person chose,
   by the same id its done days sit under.

   ONLY EVER BY A PRESS. Nothing in the engine calls achEnrol; the Compass
   station card's presses do (clEnrol, ui/cone.js), and the Achievements
   page will when it exists. A reading never enrols anyone.

   PAUSE KEEPS EVERY DAY. Pausing changes the row's state and nothing else:
   the done days stay on practice.chal and every level receipt stays. While
   paused, or once completed, the one writer refuses a new day by name
   (chalMarkRefusal, read by ritChalMark), so a paused challenge cannot
   climb. A challenge nobody chose is not refused: the Ritual page's tiles
   mark days as they always have.

   THE PLAN IS PINNED WHEN CHOSEN. r is the level rule (CHAL_RULES) at the
   moment of the press, and achRuleOf reads it, so a later change to the
   level table never moves a challenge already under way. Taking a completed
   challenge on again is choosing it again, under the rule of that day.
   ============================================================ */
ACH_KEYS.push('enrol');
var ACH_ENROL_ST=['on','paused','done'];
var ACH_ENROL_KEYS=['id','st','r','at','t'];
var ACH_ENROL_CAP=400;
/* what each press may follow, and what it leaves */
var ACH_ACTS={enrol:{from:[null,'done'], to:'on'}, pause:{from:['on'], to:'paused'},
 resume:{from:['paused'], to:'on'}, complete:{from:['on','paused'], to:'done'}};
function achEnrolOf(p,id){
 var L=p&&p.achieve&&p.achieve.enrol;
 return Array.isArray(L)?(L.filter(function(x){return x&&x.id===id;})[0]||null):null;}
/* the enrol list's boundary, called from achValidate */
function achEnrolCheck(errs,v,path){
 var out=[], seen={};
 if(!Array.isArray(v)){errs.push(path+' is not a list'); return out;}
 if(v.length>ACH_ENROL_CAP){errs.push(path+' holds '+v.length+', more than '+ACH_ENROL_CAP); return out;}
 v.forEach(function(x,i){
  var at=path+'['+i+']';
  if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(at+' is not a challenge taken on'); return;}
  var bad=Object.keys(x).filter(function(k){return ACH_ENROL_KEYS.indexOf(k)<0;});
  if(bad.length){errs.push(at+' may not carry '+bad.join(', ')); return;}
  if(!xwIsChallenge(x.id)){errs.push(at+'.id names no challenge: '+JSON.stringify(x.id)); return;}
  if(seen[x.id]){errs.push(at+'.id is taken on twice: '+x.id); return;}
  if(ACH_ENROL_ST.indexOf(x.st)<0){errs.push(at+'.st is not one of '+ACH_ENROL_ST.join(', ')+': '+JSON.stringify(x.st)); return;}
  if(!(Number.isInteger(x.r)&&x.r>=1&&Array.isArray(CHAL_RULES[x.r]))){errs.push(at+'.r is not a level rule: '+JSON.stringify(x.r)); return;}
  if(!achIso(x.at)||!achIso(x.t)){errs.push(at+' is not dated'); return;}
  seen[x.id]=1;
  out.push({id:x.id, st:x.st, r:x.r, at:x.at, t:x.t});});
 return out;}
/* ONE PRESS, pure: the next achieve, or why not */
function achEnrol(p,id,act,now){
 var A=ACH_ACTS[act];
 if(!A)return {ok:false, err:'that is not a press this card has'};
 if(!xwIsChallenge(id))return {ok:false, err:'that is not a challenge'};
 var cur=achEnrolOf(p,id), st=cur?cur.st:null;
 if(A.from.indexOf(st)<0)return {ok:false, err:st?'it is '+st+' already':'it has not been taken on'};
 /* NOTHING CLOSES ON NO DAYS, 1 January, the Compass plan. A level closes
    itself when its done days reach it (chalLevelKept), and the press that
    closes a challenge is refused until the first level is kept. */
 if(act==='complete'&&chalLevelKept(p,id)<1)return {ok:false, err:'the days are not done'};
 var errs=[], old=achValidate(errs,(p&&p.achieve)||achBlank(),'achieve');
 if(errs.length)return {ok:false, err:errs.join('; ')};
 var stamp=new Date(now||Date.now()).toISOString();
 var row=act==='enrol'?{id:id, st:'on', r:CHAL_RULE, at:stamp, t:stamp}:{id:id, st:A.to, r:cur.r, at:cur.at, t:stamp};
 var next=JSON.parse(JSON.stringify(old));
 next.enrol=(old.enrol||[]).filter(function(x){return x.id!==id;}).concat([row]);
 var v=achValidate(errs,next,'achieve');
 return errs.length?{ok:false, err:errs.join('; ')}:{ok:true, achieve:v, row:row};}
/* a stop a person already held when the swing's two numbers moved: its seal
   whole, or a challenge taken on before CQ_SWING_SINCE. Nothing goes down */
function achKeptOpen(p,k){
 var s=achSeals(p)[k]; if(s&&s.rel&&s.rit&&s.aff)return true;
 var e=achEnrolOf(p,'ch:st:'+k);
 return !!(e&&typeof e.at==='string'&&e.at<CQ_SWING_SINCE);}
var CL_FIRST_DOOR='CH';
/* why the one writer would refuse a day on this challenge, or null.

   A COMPASS STATION IS MARKED ONLY OPEN AND TAKEN ON, 19 December, the site
   audit. The Compass card draws Mark today done only for a station taken on,
   and only once the person has stood at its coherence (clChalHtml, its open
   and st), while the Ritual page's three challenges are the same stations
   (RIT9_CHAL, ch:st:TU, IL, TR) and its kept press reached ritChalMark with
   neither, so a day could be counted on the Ritual page on a challenge the
   Compass said was shut. Both pages write a day through ritChalMark and
   ritChalMark asks this, so the rule is in one place and both read it.

   'locked' is the Compass's own open, read the same way clView reads it: the
   higher of the kept high mark (achHi) and today's coherence, and nothing
   open on a profile with no reading. It is asked only when the caller hands
   o.cq, because an engine reader with no coherence in hand cannot know.
   'off' is a station nobody took on. A challenge that is not a station (a
   record's old sab: and cf: rows) is refused only paused or done, as it
   always was. */
function chalMarkRefusal(p,id,o){
 var e=achEnrolOf(p,id);
 if(e&&(e.st==='paused'||e.st==='done'))return e.st;
 var k=(typeof id==='string'&&id.indexOf('ch:st:')===0)?id.slice(6):null;
 var at=k&&typeof compassUnlockOf==='function'?compassUnlockOf(k):null;
 if(at===null)return null;
 if(o&&Object.prototype.hasOwnProperty.call(o,'cq')){
  var cq=(typeof o.cq==='number'&&isFinite(o.cq))?o.cq:null;
  /* a swing's door may be taken from the foot of the swing, and one taken
     that way stays markable. It does not open the stop on the map */
  var sw=SWINGS.some(function(x){return swingDoor(x)===id;})
   &&((cq!==null&&cq>=CQ_SWING_LO)||!!(e&&e.at>=CQ_SWING_SINCE));
  /* THE FIRST DOOR IS OPEN TO A PERSON NOTHING HAS BEEN READ FOR, 2 January:
     on the first day everyone is new, and a Compass with every card shut
     holds nothing to do. One taken that way stays theirs once their
     coherence is read, whatever it reads. */
  var first=k===CL_FIRST_DOOR&&(cq===null||!!e);
  if(!first&&(cq===null||(!sw&&Math.max(achHi(p),cq)<at&&!achKeptOpen(p,k))))return 'locked';}
 return e?null:'off';}
/* ============================================================
   ONE READ OF EVERY TARGET, ca-14. achievementsRead(p, o) answers, for every
   row of the XW table labelled challenge or legacy mark, where the person
   stands with it: state is available, active or earned, and sub is paused
   or held or null. Alias and research only rows are never targets, so they
   are never in it. The Achievements page (Phase 2) and the Compass card
   read this one projection rather than each working it out.

   held is the climb's own coherence gate read against the kept high mark:
   a station whose number today's coherence is under, opened by the highest
   coherence the person has stood at. Nothing goes down (DESIGN-teachers.md
   6d), so a held station is still open; held only says it is the high mark
   holding it there. o.cq is today's coherence, from the caller; without it
   nothing can be held and none is.

   NO COUNT AGAINST A TOTAL. It answers a list of targets, each with its own
   state, and no figure of how many of how many: no total, no share, no n of
   n. A level is the level a ring shows, never a level out of five on a
   surface. Pure and host free; the caller passes the moment.
   ============================================================ */
/* the ladder's own test, live, never reading a receipt, so a reader (and
   later settle, ca-15) can ask what is true now without asking itself */
function achMarkLive(p,now){
 var l=ledgerRead(p,now), s=streakRead(p,now), out=[];
 MARKS.forEach(function(m){var ok=false; try{ok=!!m.t(l,s,p);}catch(e){ok=false;} if(ok)out.push(m);});
 return out;}
/* THE LADDERS, lowest step first. A live test cannot break their order, but a
   receipt can: a mark kept from before its lower step existed, or from days
   that have since come off the record, showed Seven days earned over Three
   days not. A step under an earned one reads earned */
var ACH_LADDERS=[['days3','week','days14','month','days60','season'],
 ['first','rit5','rit10','rit25','rit50','rit100'],
 ['told','kept','told30','told50','told100'],
 ['released','five','ten','quarter','fifty','hundred'],
 ['body1','body3','body7']];
function achClimb(rows){
 var by={}; rows.forEach(function(t){by[t.id]=t;});
 ACH_LADDERS.forEach(function(L){var held=false;
  for(var i=L.length-1;i>=0;i--){var t=by['mark:'+L[i]]; if(!t)continue;
   if(held)t.state='earned'; else if(t.state==='earned')held=true;}});
 return rows;}
function achievementsRead(p,o){
 o=o||{};
 var now=o.now||Date.now(), cq=(typeof o.cq==='number'&&isFinite(o.cq))?o.cq:null;
 var hi=Math.max(achHi(p),cq===null?0:cq), seals=achSeals(p), live=null, out=[];
 var rows={}; chalRows(p).forEach(function(r){rows[r.id]=r;});
 xwRows().forEach(function(r){
  if(r.label!=='challenge'&&r.label!=='legacy mark')return;
  var t={id:r.id, kind:r.kind, label:r.label, nm:r.nm, seat:r.seat, state:'available', sub:null};
  if(r.label==='challenge'){
   var e=achEnrolOf(p,r.id), row=rows[r.id]||null, kept=chalLevelKept(p,r.id);
   t.level=kept; t.levelNow=chalLevel(row,achRuleOf(p,r.id)); t.taken=e?e.st:null;
   if(kept>=chalLevels(achRuleOf(p,r.id)))t.state='earned';
   else if((e&&e.st!=='done')||kept>0||(row&&row.did.length))t.state='active';
   if(e&&e.st==='paused')t.sub='paused';
   if(r.kind==='station'){
    t.open=hi>=r.gate.at;
    if(t.sub===null&&cq!==null&&cq<r.gate.at&&hi>=r.gate.at)t.sub='held';}}
  else if(r.kind==='mark'){
   if(live===null){live={}; achMarkLive(p,now).forEach(function(m){live[m.k]=1;});}
   if(live[r.id.slice(5)]||achHas(p,r.id))t.state='earned';}
  else if(r.kind==='seal'&&r.gate.kind==='seals'){
   /* after the seven, which xwRows lists first */
   var got=out.filter(function(x){return r.gate.of.indexOf(x.id)>=0&&x.state==='earned';}).length;
   if(got===r.gate.of.length)t.state='earned'; else if(got)t.state='active';}
  else if(r.kind==='seal'){
   var whole=function(sid){var d=seals[sid.slice(6)]; return !!(d&&d.rel&&d.rit&&d.aff);};
   if(r.gate.of.length&&r.gate.of.every(whole))t.state='earned';
   else if(r.gate.of.some(function(sid){return !!seals[sid.slice(6)];}))t.state='active';}
  out.push(t);});
 return achClimb(out).concat(achPatRows(p));}
/* ============================================================
   EVERY EARNED MARK HOLDS, ca-15. A state mark was read off the record each
   time it was drawn, so First clearing went dark the day an axis fell back
   under four, and Five clear with it: a mark the ladder told a person they
   had earned, taken back without a word. His D04 says an earned mark stays
   lit. So the save that finds a mark true writes mark:<key>, and ladderRead
   counts a mark with a receipt as earned whatever its test reads today.

   DATED ONLY WHERE THE RECORD CAN SAY. A practice mark is a count of days
   that only rises, and markDays already names the day it crossed, so its
   receipt is dated when that day is the day written. A state mark has no
   crossing day on the record (markDays leaves it undated for that reason),
   so it is dated when it turns true on a record that is already being
   settled, and left null on the first settle of an older record, because
   that save cannot tell a mark earned today from one earned in October.
   ============================================================ */
function achMarkSource(p,now,have){
 var live=achMarkLive(p,now), out=[];
 if(!live.length)return out;
 var today=pracDay(now), stamp=new Date(now).toISOString(), days=null, settled=!!(p&&p.achieve);
 live.forEach(function(m){
  var k='mark:'+m.k; if(have[k])return;
  if(m.fam==='Practice'){
   if(days===null)days=markDays(p,now)||{};
   var d=days[m.k];
   out.push({k:k, at:d===today?stamp:null, v:1, ev:typeof d==='number'?['pday:'+d]:['state:'+m.k]});}
  /* A MARK THE RECORD CAN DATE IS DATED OFF THE RECORD, 24 December. A new
     person's first save has no receipts yet, so their First story, told that
     minute, was written undated like one told last year; and First release,
     added today, would have been dated today on a record that released months
     ago. on answers the day it happened, and only that day is stamped. */
  else if(m.on){var w=m.on(p); out.push({k:k, at:w!==null&&pracDay(w)===today?stamp:null, v:1, ev:['state:'+m.k]});}
  else out.push({k:k, at:settled?stamp:null, v:1, ev:['state:'+m.k]});});
 return out;}
ACH_SOURCES.push(achMarkSource);

/* TWO AWARDS FOR EVERY NAMED PATTERN, 25 December. His words: "Both. I think
   it's both because I think the discovery of one is part of the like, holy
   crap, look what you found." Saboteurs, complexes and hyper complexes.

   NO LINE OF ITS OWN. Found is the reading naming it (compute's sabs, cxs,
   hys). Integrated is two things the engine already holds: a release after it
   was found ran through it (the execute line, engine/relhit.js, which names the
   patterns a run reached), and the reading no longer forms it. Either alone is
   not enough: a changed answer can stop a pattern forming with nothing done.

   An overshoot is the same pattern past its mark and an unnamed cluster has no
   name to find, so neither earns. A complex is its two names in either order.

   AND HEAVIER IS NOT DONE. A pattern also stops forming when a feeling climbs
   past its range, so one release and then one hard story landed Integrated on
   a pattern that had only grown. Found now keeps the weight it was found at
   (w:), and Integrated wants it lighter than that. A Found written before has
   no weight and cannot be edited, so it is refused while any of its feelings
   sits above its own range. A hyper complex has no emotions of its own to
   weigh and keeps the older rule. */
/* one saboteur's own emotions, each with the top of its range where the table
   gives one. The reading's w swaps between two measures, so it cannot be used. */
function achSabFeel(nm){
 var row=SAB33_BY[KB_KEY(nm)];
 if(row){var L=sabLevels(true); return row[1].map(function(q){return {v:L[q[0]]||0, hi:q[2]};});}
 var lib=ALL_SAB.filter(function(s){return KB_KEY(s.nm)===KB_KEY(nm);})[0], seen={}, out=[];
 ((lib&&lib.nids)||[]).forEach(function(i){var c=BY[i]&&BY[i].cf;
  if(c&&!seen[c]){seen[c]=1; out.push({v:S.charge[c]||0, hi:10});}});
 return out;}
/* weight 0 to 10, the mean of those, and of both halves for a complex; null
   where there is nothing to weigh. over is a feeling past its range. */
function achPatWeight(fam,nm){
 if(fam!=='sab'&&fam!=='cx')return null;
 var each=(fam==='cx'?String(nm).split(' + '):[String(nm)]).map(achSabFeel);
 if(!each.every(function(f){return f.length;}))return null;
 var mean=function(l){return l.reduce(function(a,x){return a+x;},0)/l.length;};
 return {w:+mean(each.map(function(f){return mean(f.map(function(q){return q.v;}));})).toFixed(2),
  over:each.some(function(f){return f.some(function(q){return q.v>q.hi;});})};}
function achGrown(fam,x){
 var now=achPatWeight(fam,(x.ev[0]||'').slice(3));
 if(!now)return false;
 var was=x.ev.filter(function(s){return s.indexOf('w:')===0;})[0];
 return was?now.w>=+was.slice(2):now.over;}
function achPatId(fam,nm){
 return relHitPat(fam,fam==='cx'?String(nm).split(' + ').sort().join(' + '):String(nm));}
function achPatNow(r){
 var out={}, put=function(fam,o){var id=achPatId(fam,o.nm); if(id)out[id]=o.nm;};
 var named=function(s){return !s.over&&!s.unnamed;};
 (r.sabs||[]).forEach(function(s){if(named(s))put('sab',s);});
 (r.cxs||[]).forEach(function(c){if(!c.over&&c.parts.every(named))put('cx',c);});
 (r.hys||[]).forEach(function(h){if(!h.over)put('hy',h);});
 return out;}
function achPatSource(p,now,have){
 /* the reading is of the open record only (compute reads the shared state) */
 if(typeof CURP==='undefined'||p!==CURP)return [];
 var r; try{r=compute();}catch(e){return [];}
 if(!r||r.unread)return [];
 var out=[], on=achPatNow(r), today=pracDay(now), stamp=new Date(now).toISOString();
 var log=(p.relhit&&p.relhit.log)||[], top=log.length?log[log.length-1].seq:0;
 /* a record never settled cannot say when an old pattern was found, unless
    the words that found it were told today (achMarkSource's reason) */
 var dated=!!p.achieve||((p.story&&p.story.entries)||[]).some(function(e){return e&&pracDay(e.t)===today;});
 Object.keys(on).forEach(function(id){
  if(have['found:'+id])return;
  var ev=['nm:'+on[id].slice(0,110),'seq:'+top], wt=achPatWeight(id.split(':')[0],on[id]);
  if(wt)ev.push('w:'+wt.w.toFixed(2));
  out.push({k:'found:'+id, at:dated?stamp:null, v:1, ev:ev});});
 ((p.achieve&&p.achieve.marks)||[]).forEach(function(x){
  var id=x&&x.k.indexOf('found:')===0&&x.k.slice(6);
  if(!id||have['whole:'+id]||on[id])return;
  var from=+((x.ev.filter(function(s){return s.indexOf('seq:')===0;})[0]||'seq:0').slice(4));
  var ran=log.filter(function(e){return e.kind==='execute'&&e.seq>from&&(e.pats||[]).some(function(q){
   return achPatId(id.split(':')[0],q.nm)===id;});})[0];
  if(ran&&!achGrown(id.split(':')[0],x))out.push({k:'whole:'+id, at:stamp, v:1, ev:[x.ev[0],'ran:'+ran.sid]});});
 return out;}
ACH_SOURCES.push(achPatSource);
ACH_EVIDENCE.nm=ACH_EVIDENCE.seq=ACH_EVIDENCE.w=ACH_EVIDENCE.ran=function(){return true;};
function achPatRows(p){
 return ((p&&p.achieve&&p.achieve.marks)||[]).filter(function(x){return x&&ACH_PAT_KEY.test(x.k);}).map(function(x){
  var nm=(x.ev.filter(function(s){return s.indexOf('nm:')===0;})[0]||'').slice(3);
  return {id:x.k, kind:x.k.split(':')[0], fam:x.k.split(':')[1], label:'pattern', nm:nm||x.k.split(':')[2], seat:null, state:'earned', sub:null};});}
/* a state is present while the mark's test still reads true; a practice day
   while that day is still a day practised */
ACH_EVIDENCE.state=function(p,id,now){var k=id.slice(6); return achMarkLive(p,now).some(function(m){return m.k===k;});};
ACH_EVIDENCE.pday=function(p,id,now){return pracDays(p,now).indexOf(+id.slice(5))>=0;};
/* TWO COPIES OF ONE RECORD'S RECEIPTS, by the one join every copy goes through
   (JN_TREE, engine/join.js): every receipt either holds, the higher high mark,
   and of two presses on one challenge the later by its own stamp. A merge that
   would not pass the boundary keeps the incoming copy as it came. */
function achMerge(had,came){
 if(!had)return came;
 var errs=[], a=achValidate(errs,had,'had'), b=came?achValidate(errs,came,'came'):achBlank();
 if(errs.length)return came;
 var v=achValidate(errs,jnVal(a,b,undefined,JN_TREE.kids.achieve,{base:false, late:'theirs'}),'achieve');
 return errs.length?came:v;}
/* ============================================================
   AFTER THE FIFTH LEVEL, ONE RECIPE TO KEEP IT, ca-16. A challenge ends at
   its fifth level: no sixth level, no second badge. What a person can be
   offered then is a way to keep the work going, and the one route the
   product has for that is a recipe put on the week through ritRecipeAdd,
   the same press as the station card's own Add (ui/ritual.js).

   achMaintenance answers one recipe ritual id once a challenge's kept level
   is five, or null. A station's is the first of its teacher's recipes
   (recipeOf, engine/data/teachers_recipes.js), in the order the recipe
   table carries them. A saboteur or a fetter challenge has no recipe in the
   data, so it is offered nothing rather than an invented one: the gap is
   named, not filled. Reading the offer writes nothing, so declining it,
   by not pressing, changes nothing.
   ============================================================ */
function achMaintenance(p,id){
 if(chalLevelKept(p,id)<chalLevels(achRuleOf(p,id)))return null;
 var r=xwOf(id);
 return (r&&r.label==='challenge'&&Array.isArray(r.recipe)&&r.recipe.length)?r.recipe[0]:null;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{UNLOCK_DAYS:UNLOCK_DAYS, achUnlocks:achUnlocks, achEarnedAt:achEarnedAt,
 XW_LABELS:XW_LABELS, achStackRows:achStackRows, CXROSTER:CXROSTER, XW_RESEARCH:XW_RESEARCH, xwRows:xwRows, xwOf:xwOf, xwIsChallenge:xwIsChallenge,
 xwSabId:xwSabId, xwFetterId:xwFetterId, xwStationId:xwStationId, xwStationKeys:xwStationKeys,
 /* two source tables the XW table reads that the contract never carried,
    so a headless check had no route to compare against them */
 CHALLENGE:CHALLENGE, BECOMING_SAME:BECOMING_SAME,
 /* the level table, engine/practice.js (ca-01), and the hover text a gate
    holds to it */
 CHAL_RULES:CHAL_RULES, CHAL_RULE:CHAL_RULE, chalAt:chalAt, chalLevelOfDays:chalLevelOfDays,
 /* ruling 248: three levels of 21, the replaced row read through it */
 CHAL_REPLACED:CHAL_REPLACED, CHAL_LV_MAX:CHAL_LV_MAX, chalRuleOf:chalRuleOf, chalLevels:chalLevels, chalStep:chalStep,
 UNPACK_BASE:UNPACK_BASE,
 /* receipts, ca-10 */
 ACH_V:ACH_V, ACH_CAP:ACH_CAP, ACH_LEGACY:ACH_LEGACY, ACH_NEVER:ACH_NEVER, ACH_SOURCES:ACH_SOURCES,
 ACH_EVIDENCE:ACH_EVIDENCE, achBlank:achBlank, achKind:achKind, achValidate:achValidate,
 achApply:achApply, achHas:achHas, achSettle:achSettle, achWhy:achWhy,
 achHold:achHold, achBack:achBack, achTry:achTry,
 /* level receipts, ca-11 */
 achRuleOf:achRuleOf, achLevelSource:achLevelSource, chalLevelKept:chalLevelKept,
 /* the climb on the record, ca-12 */
 ACH_PARTS:ACH_PARTS, achHi:achHi, achSeals:achSeals, achSealMark:achSealMark, achAdoptClimb:achAdoptClimb,
 achCqNow:achCqNow, achHiOf:achHiOf, achSealParts:achSealParts, achFetterReleased:achFetterReleased,
 /* taking a challenge on, ca-13 */
 ACH_ENROL_ST:ACH_ENROL_ST, ACH_ACTS:ACH_ACTS, achEnrolOf:achEnrolOf, achEnrolCheck:achEnrolCheck,
 achEnrol:achEnrol, chalMarkRefusal:chalMarkRefusal, achKeptOpen:achKeptOpen,
 /* the one read, ca-14 */
 achMarkLive:achMarkLive, achievementsRead:achievementsRead, ACH_LADDERS:ACH_LADDERS,
 /* every mark holds, ca-15 */
 achMarkSource:achMarkSource, achMerge:achMerge,
 /* after the fifth level, ca-16 */
 achMaintenance:achMaintenance});
