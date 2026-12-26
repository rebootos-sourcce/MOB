/* ============================================================
   A RED LIGHT BRINGS A QUEST, 26 December. The owner: "if a light goes red,
   then that gives a new quest." "the user can accept it or save it, or like
   add it to the ritual queue." "Or delete it."

   A LIGHT THAT CAN GO RED IS A LAW'S. SeaQ's circle lights laws, archetypes
   and feelings, and only a law holds a figure that can be low: the person's
   own answer, nought to ten. An archetype carries no meter (his ruling, 24
   December, "no progress meter on each") and a feeling's figure is weight,
   where high is the heavy end, so neither is ever red.

   RED IS UNDER 4. His own scale: "Four to six is oscillating, five is
   average" (DECISIONS.md, "One CQ"). Under four is below that band. A law
   never answered is not measured and is never red. The figure is the law as
   CQ reads it (lawNow), so releases and challenge levels can lift one out.

   The quest is a side quest made for the person, like a saboteur's, carried
   whole on its own run: no table row and no new key, so a build from before
   this one loads it. No browser. The safety stop is the screen's to hold
   (questCalm, ui/questui.js): nothing here can see it.
   ============================================================ */
var LIGHT_RED=4;
var QL_ID='QL.';
/* the red laws, lowest first, ties in the table's own order. A worked
   example is nobody's record */
function lightsRed(p){
 if(!p||!p.laws||(typeof showOnly==='function'&&showOnly(p)))return [];
 var mine=lawRec()===p;
 return SINAMES.map(function(nm,i){
   if(p.laws[nm]==null)return null;
   var v=+(mine?lawNow(nm):p.laws[nm]).toFixed(1);
   return v<LIGHT_RED?{nm:nm, v:v, i:i}:null;})
  .filter(Boolean).sort(function(a,b){return a.v-b.v||a.i-b.i;}).map(function(x){return x.nm;});}
function questLawIs(d){return !!d&&String(d.id).indexOf(QL_ID)===0;}
function questLawNm(d){return String(d.title).replace(/^Practice /,'');}
/* a quest has to name an archetype (questDefWhy, and every build before this
   one refuses a record whose quest names none), so it carries their first as a
   saboteur's does, and no screen prints it on a law's quest */
function questLawDef(p,nm){
 var two=primaryTwo(p).two;
 return {id:QL_ID+String(nm).replace(/[^A-Za-z0-9]+/g,'_'), v:1, kind:'side', from:'generated', title:'Practice '+nm,
  intention:'You put '+nm+' low. Practice it once a day, in one small way.',
  arch:[questArch(two.length?two[0].nm:ARCH[0].nm)], pats:[], days:7,
  levels:[{n:1, time:5, how:'One small act', practices:[{k:'challenge', say:'Practice '+nm+' once today, in one small way.'}]}],
  evidence:{days:7}, after:{on:'release'}};}
/* ASKED ONCE A LAW. Any run of its quest on the record, taken, saved or
   deleted, and that light never offers again. The rest is the side quests'
   own: after a release run to its end, so the main quest has been put first
   (questDue), one side quest at a time, and a day's quiet after a save or a
   delete (questSideRests, engine/questpick.js) */
function questLawDue(p,now){
 var red=lightsRed(p); if(!red.length)return null;
 if(!rcptOf(p.id,false).some(function(c){return !c.halted;})||questSideRests(p,now))return null;
 var had={}; questRuns(p).forEach(function(r){had[r.q]=1;});
 for(var i=0;i<red.length;i++){
  var d=questLawDef(p,red[i]);
  /* said not now to SeaQ's ring, it waits its seven days like the main one */
  if(!had[d.id])return questRested(p,d.id,now)?null:{def:d, red:red[i], after:null};}
 return null;}
/* THE FOUR ANSWERS, SAID. One reader for the panel on the Story page and for
   SeaQ's ring, so a way of saying one is a way of saying it in both. t is
   lowercase words with the punctuation gone. A bare yes is the caller's */
var QUEST_SAID=[
 ['take',/^(?:start(?: it| that| the quest)?|take (?:it|that|the quest)|begin(?: it)?|i'll take it|ill take it|i will take it|i want it|i do|let'?s do it|let'?s start(?: it)?)$/],
 ['save',/^(?:save(?: it| that| this| the quest)?(?: for later)?|keep (?:it|that)(?: for later)?|hold on ?to (?:it|that))$/],
 ['ritual',/^(?:(?:add|put) (?:(?:it|that|this|the quest) )?(?:to|in|on|into) (?:my |the )?(?:ritual(?:s| queue)?|queue)|make (?:it|that) a ritual)$/],
 ['delete',/^(?:delete(?: it| that| the quest)?|remove (?:it|that|the quest)|get rid of (?:it|that)|(?:bin|trash) (?:it|that))$/]];
function questSaid(t){
 var w=String(t||'').replace(/^(?:(?:yes|yeah|ok|okay|sure|please|now) )+/,'').replace(/ please$/,'');
 var hit=QUEST_SAID.filter(function(x){return x[1].test(w);})[0];
 return hit?hit[0]:'';}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{LIGHT_RED:LIGHT_RED, lightsRed:lightsRed,
 questLawDef:questLawDef, questLawDue:questLawDue, questLawIs:questLawIs, questLawNm:questLawNm, questSaid:questSaid});
