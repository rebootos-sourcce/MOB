/* ============================================================
   LETTING GO OF THE GRIP, the engine half. 31 December. Both doors, the quick
   release and the release, read a named addiction here and are handed one card
   in the shape relwRead gives (engine/relwrite.js), so the player, the pairing
   and the line check are the ones already there. No server is asked and the
   person's words go nowhere. No browser. hostfree.py holds it.

   THE EARS ARE THE PERSON'S OWN GRIP AND NOTHING ELSE. Every pattern opens on
   "I" or on a request, so "my dad was addicted" never reaches it, and a no, a
   past tense or a joke drops the whole sentence. "I need a nap" and "I want
   coffee" are everyday words and are not on the list: need and want are rungs
   of the ladder, never the thing that opens it.
   ============================================================ */
/* the Addiction address (engine/data/nodes.js) */
var GRIP_NODE=17;
var GRIP_RUNGS=[9,19,29,39,49];
var GRIP_FLOOR=GRIP_RUNGS.length;
var GRIP_NAME='Letting go of the grip';
var GRIP_WORDS_MAX=4, GRIP_CHARS_MAX=28;
var GRIP_ADV='(?:(?:really|so|totally|completely|just|pretty|very|kind of|a bit|a little|definitely|seriously|actually|honestly|still|also|now) )*';
var GRIP_IAM='^(?:i think )?(?:i am|i\'m|im|i have been|i\'ve been|ive been) '+GRIP_ADV;
var GRIP_SAY=[
 new RegExp(GRIP_IAM+'(?:addicted to|hooked on|dependent on|craving) (.+)$'),
 new RegExp('^i '+GRIP_ADV+'(?:crave|depend on|keep craving) (.+)$'),
 new RegExp('^i '+GRIP_ADV+'(?:can\'t|cant|cannot) (?:seem to )?(?:stop|quit) (\\w+ing\\b.*)$'),
 new RegExp('^i (?:have|have got|\'ve got|got) (?:a |an )?addiction (?:to|with) (.+)$'),
 new RegExp('^i (?:have|have got|\'ve got|got) (?:a |an )?(.+?) addiction()$')];
/* a request names the release itself, so it is already the person asking */
var GRIP_ASK=new RegExp('^(?:(?:please|can you|could you|help me|i want to|i need to|i would like to|i\'d like to|let us|let\'s) )*'
 +'(?:(?:do|run|start|give me) (?:me )?(?:a )?)?(?:quick )?(?:release|let go of|let go) (?:of )?(?:my |the |this )?'
 +'(?:addiction(?: (?:to|with) (.+))?|craving for (.+)|dependen(?:ce|cy) on (.+)|(.+?) addiction)$');
var GRIP_NOT=/\b(?:not|never|no longer|anymore|any more|used to|joking|kidding|isn't|aren't|don't|doesn't|wasn't)\b/;
/* "I can't stop crying" is a body doing something and "I can't stop overthinking" is a thought: neither is a
   habit with a grip */
var GRIP_NOTDO=/^(?:crying|laughing|shaking|coughing|sneezing|yawning|bleeding|smiling|sweating|itching|vomiting|throwing up|hiccuping|thinking|worrying|feeling|saying|wondering|loving|missing|hurting|dying|being|overthinking|over thinking|overanalyzing|overanalysing|ruminating|obsessing|dwelling|replaying|remembering|regretting|doubting|second[ -]guessing|comparing|judging|blaming|apologizing|apologising|stressing|panicking|caring|grieving|fearing|hating)\b/;
var GRIP_EVERYDAY=/^(?:this|that|the|these|those) (?:new )?(?:song|songs|show|series|podcast|album|game|book|movie|film|track|video|tune|beat|recipe)\b/;
var GRIP_NONAME=/^(?:it|this|that|them|these|those|him|her|you|me|myself|stuff|things|something|anything|one|so much|so many)$/;
/* THE THING, IN THE PERSON'S OWN WORD, cleaned the way a kept phrase is
   (thrClean, engine/threads.js) and held short. It goes inside a line, so a
   clause or a sentence is never put there: what does not fit is "it". */
function gripThing(raw){
 var p=String(raw==null?'':raw).toLowerCase().replace(/[\u2018\u2019]/g,"'")
  .replace(/[.!?;:"\u201c\u201d]+/g,' ').replace(/\s+/g,' ').trim()
  .replace(/(?: (?:lately|too|again|now|right now|so much|a lot|really|please|badly|these days|all the time|every (?:day|night)))+$/,'')
  .replace(/^(?:a|an|some|the habit of) /,'');
 if(!p||GRIP_NONAME.test(p)||/[^a-z0-9' -]|\d{3,}/.test(p)||p.length>GRIP_CHARS_MAX||p.split(' ').length>GRIP_WORDS_MAX)return 'it';
 return p;}
/* ONE SENTENCE, read. {thing, how}: how is 'ask' when the words ask for the
   release and 'say' when they only say the grip, which is asked about first.
   null is everything else. A sentence may go on ("and it costs me"), and the
   thing stops where the next clause starts. */
function gripRead(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/\bcan not\b/g,'cannot')
  .replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'');
 t=t.replace(/^(?:(?:um|uh|ok|okay|so|well|hey|hi|yeah|yes|honestly|look|cq|seaq|sea q|please)[, ]+)+/,'');
 if(!t||/[.!?]\s/.test(t)||GRIP_NOT.test(t)||srcSafe(text))return null;
 var head=t.split(/[,;]| so (?=i |it |that )| (?:and|but|because|since|when|though|although|whenever|while) /)[0].trim()
  .replace(/ (?:please|now|today|for me)$/,'');
 var m=GRIP_ASK.exec(head);
 if(m)return {thing:gripThing(m[1]||m[2]||m[3]||m[4]),how:'ask'};
 for(var i=0;i<GRIP_SAY.length;i++){
  m=GRIP_SAY[i].exec(head); if(!m)continue;
  var x=m[1].trim();
  if(GRIP_EVERYDAY.test(x)||GRIP_NOTDO.test(x)||/ to /.test(' '+x+' '))return null;
  return {thing:gripThing(x),how:'say'};}
 return null;}
/* a story is many sentences: the first one that is the person's own grip */
function gripIn(text){
 var s=String(text==null?'':text); if(!s.trim()||srcSafe(s))return null;
 var L=s.split(/[.!?\n\u2026]+/);
 for(var i=0;i<L.length;i++){var g=gripRead(L[i]); if(g)return g;}
 return null;}
/* what a release was asked about, "sugar addiction" or "addiction to sugar" */
function gripHint(hint){
 var h=String(hint||'').trim().replace(/^(?:my|the|this) /i,'');
 return h?gripRead('release my '+h):null;}
/* THE CARD, in relwRead's shape. thing is already cleaned or is cleaned here,
   so no caller can put a sentence inside a line. */
function gripCard(thing){
 var w=gripThing(thing), put=function(l){return l.split('{t}').join(w);};
 return {v:1,grip:true,thing:w,held:0,sections:{},close:GRIP_LINES.close.slice(),
  lines:{Llimit:GRIP_LINES.rL.map(put),Rlimit:GRIP_LINES.rR.map(put),Ltruth:GRIP_LINES.tL.map(put),Rtruth:GRIP_LINES.tR.map(put)}};}
/* WHICH OF THE FIFTY a pass says. relwRung spaces a dose evenly and misses the
   rungs at most sizes (seven passes said lines 7, 14, 21), so a word could drop
   out of the ladder. Here the five rungs are taken first and the rest of the
   dose fills in between them, in order. The grip release never runs under five
   (ui/release.js), so all five words are heard on each side. A shorter dose can
   only be the Addiction address inside a longer release of other things: there
   the left side takes the first rungs and the right side the last, so the two
   sides together still carry as many words as the dose can. */
function gripRung(p,dose,side){
 var d=Math.max(1,Math.floor(+dose)||1), q=Math.max(0,Math.min(d-1,Math.floor(+p)||0));
 if(d>=RELW_N)return Math.min(q,RELW_N-1);
 if(d<GRIP_FLOOR)return GRIP_RUNGS[side==='R'?GRIP_FLOOR-d+q:q];
 var rest=[], pick=GRIP_RUNGS.slice(), i, more=d-GRIP_FLOOR;
 for(i=0;i<RELW_N;i++)if(GRIP_RUNGS.indexOf(i)<0)rest.push(i);
 for(i=0;i<more;i++)pick.push(rest[Math.floor((i+0.5)*rest.length/more)]);
 return pick.sort(function(a,b){return a-b;})[q];}
