/* ============================================================
   THEN AND NOW, and the two offered back. 25 December (the first session,
   lanes 3 and 4). The owner: "What is Atuned? Your avatar."

   WHY THIS EXISTS. The first turn ended on an Avatar page that looked as it
   did before the person did anything. The plan was to redraw the point they
   worked at its new size, and that was measured first: over three stories a
   twenty line release moved the heaviest point's diameter by under a twentieth
   of a pixel. A change nobody can see is not an answer, and drawing a bigger
   one would be a change the record does not hold. So the answer is their own
   words, before and after, and what they did.

   firstThen       Then: who they said they are releasing, and the story the
                   first release came from. Now: who they said they are
                   becoming, what that release reached, and the act they did.
                   Each is there only when the record holds it. Null until the
                   turn is closed, and on a worked example.
   firstArchs      the primary two off the quiz (primaryTwo, engine/quest.js)
                   the person scored six or more of ten and has not yet kept,
                   with the sentence they scored. A tie names nobody, there
                   and so here. They are never asked about a rating typed on
                   the Avatar page, because no sentence was agreed with there.
   firstArchKeep   the person's yes, as one row of their own evidence. A no is
                   kept nowhere.

   Pure and host free; the caller passes the moment and does the saving.
   ============================================================ */
var FIRST_ARCH='primary_archetype', FIRST_ARCH_FLOOR=.6;
function firstArchKept(p){
 var ev=(p&&p.practice&&Array.isArray(p.practice.evidence))?p.practice.evidence:[], out=[];
 ev.forEach(function(e){if(e&&e.metric===FIRST_ARCH&&ARCH_SAID[e.value]&&out.indexOf(e.value)<0)out.push(e.value);});
 return out;}
function firstArchs(p){
 if(!p||(typeof showOnly==='function'&&showOnly(p)))return [];
 var had=firstArchKept(p);
 return primaryTwo(p).two.filter(function(x){return x.from==='quiz'&&x.value>=FIRST_ARCH_FLOOR&&ARCH_SAID[x.nm]&&had.indexOf(x.nm)<0;})
  .map(function(x){return {nm:x.nm, said:ARCH_SAID[x.nm]};});}
function firstArchKeep(p,nm,now){
 if(typeof showRefuse==='function'&&showRefuse('practice',p))return {ok:false, errs:['example']};
 if(!ARCH_SAID[nm])return {ok:false, errs:['no archetype is '+nm]};
 return practiceDo(p.practice||practiceBlank(),'evidence_record',{source:'user', type:'internal', dimension:'affect', metric:FIRST_ARCH, value:nm},now);}
/* rows are the record's receipts, newest first or last: the earliest finished
   release is the one the turn was made of */
function firstThen(p,rows,now){
 if(!firstClosed(p,now)||(typeof showOnly==='function'&&showOnly(p)))return null;
 var a=p.avatar||{}, es=(p.story&&p.story.entries)||[], w=function(v){return String(v==null?'':v).trim();};
 var r=(rows||[]).filter(function(x){return x&&!x.undone&&!x.halted;}).sort(function(x,y){return Date.parse(x.t)-Date.parse(y.t);})[0]||null;
 var e=r&&r.entry?es.filter(function(x){return x&&x.t===r.entry;})[0]:null, d=null, feels=[];
 (p.rituals||[]).forEach(function(x){if(!d&&x&&x.done&&Array.isArray(x.steps))d=x;});
 ((r&&r.addr)||[]).forEach(function(i){var f=BY[i]&&BY[i].cf&&storyFeelNoun(BY[i].cf); if(f&&feels.indexOf(f)<0)feels.push(f);});
 return {then:{who:w(a.shedDescription)||w(a.shedName), story:storyOpen((e||es[0]||{}).text)},
  now:{who:w(a.description)||w(a.name), feels:feels.slice(0,3), steps:d?d.steps.slice():[], archs:firstArchKept(p)}};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 FIRST_ARCH:FIRST_ARCH, firstArchs:firstArchs, firstArchKept:firstArchKept, firstArchKeep:firstArchKeep, firstThen:firstThen});
