/* ============================================================
   QUESTS AND STARTER KITS, THE DEFINITIONS. 24 December.

   A definition is what a quest is. A person's go at one is on their record
   under practice.quests and names a definition by id and version (engine/
   quest.js), so a row here is never edited once a person could have taken it
   on: a change is a new row with the next version, and the run keeps showing
   the version it was accepted under. id is identity and never renumbers.

   EVERY ROW BELOW IS A SAMPLE. The owner, 24 December: "Just get the logic
   and the system set up, and we'll figure out what the content is later on."
   Each carries placeholder:true, and each string says sample in its own
   words, so a row that is shown cannot be taken for the real thing.

   QUEST_PLACEHOLDER_ON IS THE ONE SWITCH, and every reader asks it. On: the
   samples show, by his word the same day (asked "Should the placeholder quest
   text show on the live site so you can check the wiring there?": "Yes.").
   Off: no sample is shown, offered or read back by anything. It goes off
   before the alpha opens on 4 January unless real rows have replaced these.

   levels: how big the person chose to go. time is minutes a day, how is how
   hard in plain words, practices the day's steps. A level is picked by the
   person and by nothing else. pats are codes (engine/data/codes.js), arch the
   twelve's own. after is what a side quest appears on the completion of.
   ============================================================ */
var QUEST_PLACEHOLDER_ON=true;
var QUEST_DEFS=[
 {id:'QU001', v:1, kind:'main', placeholder:true, from:'curated',
  title:'Sample quest: stand in your truth',
  intention:'Sample intention: do the thing you said you would do, today.',
  arch:['AR03'], pats:['S01'], days:21,
  levels:[
   {n:1, time:5, how:'Sample level: light', practices:[
    {k:'release', say:'Sample release: one thing you put off today.'},
    {k:'challenge', say:'Sample challenge: do one small thing you said you would.'}]},
   {n:2, time:10, how:'Sample level: steady', practices:[
    {k:'release', say:'Sample release: one thing you put off today.'},
    {k:'reframe', say:'Sample reframe: the same thing, said as already done.'},
    {k:'challenge', say:'Sample challenge: do it at the hour you said, with no deal made.'}]},
   {n:3, time:20, how:'Sample level: hard', practices:[
    {k:'release', say:'Sample release: the thing you have put off longest.'},
    {k:'reframe', say:'Sample reframe: the same thing, said as already done.'},
    {k:'practice', say:'Sample practice: sit with it for five minutes.'},
    {k:'challenge', say:'Sample challenge: finish the one you would rather trade away.'}]}],
  evidence:{days:21}, after:null},
 {id:'QU002', v:1, kind:'side', placeholder:true, from:'curated',
  title:'Sample side quest: do it again',
  intention:'Sample intention: do the same thing on three days.',
  arch:['AR03'], pats:['S01'], days:3,
  levels:[{n:1, time:5, how:'Sample level: light', practices:[
    {k:'challenge', say:'Sample challenge: do it again, the same way.'}]}],
  evidence:{days:3}, after:{on:'release'}},
 {id:'QU003', v:1, kind:'side', placeholder:true, from:'curated',
  title:'Sample side quest: tell one person',
  intention:'Sample intention: tell one person what changed.',
  arch:['AR03','AR02'], pats:[], days:1,
  levels:[{n:1, time:10, how:'Sample level: light', practices:[
    {k:'challenge', say:'Sample challenge: tell one person what changed.'}]}],
  evidence:{days:1}, after:{on:'quest'}}];
/* A STARTER KIT FOR EACH OF THE TWELVE, keyed by code, in ARCH's order. */
var ARCH_KITS=[
 {a:'AR01', v:1, placeholder:true, purpose:'Sample purpose for the Warrior.', gift:'Sample gift for the Warrior.', shadow:'Sample shadow for the Warrior.', belief:'Sample limiting belief for the Warrior.', truth:'Sample embodied truth for the Warrior.', practice:'Sample practice for the Warrior.', challenge:'Sample challenge for the Warrior.'},
 {a:'AR02', v:1, placeholder:true, purpose:'Sample purpose for the Sage.', gift:'Sample gift for the Sage.', shadow:'Sample shadow for the Sage.', belief:'Sample limiting belief for the Sage.', truth:'Sample embodied truth for the Sage.', practice:'Sample practice for the Sage.', challenge:'Sample challenge for the Sage.'},
 {a:'AR03', v:1, placeholder:true, purpose:'Sample purpose for the Rebel.', gift:'Sample gift for the Rebel.', shadow:'Sample shadow for the Rebel.', belief:'Sample limiting belief for the Rebel.', truth:'Sample embodied truth for the Rebel.', practice:'Sample practice for the Rebel.', challenge:'Sample challenge for the Rebel.'},
 {a:'AR04', v:1, placeholder:true, purpose:'Sample purpose for the Caregiver.', gift:'Sample gift for the Caregiver.', shadow:'Sample shadow for the Caregiver.', belief:'Sample limiting belief for the Caregiver.', truth:'Sample embodied truth for the Caregiver.', practice:'Sample practice for the Caregiver.', challenge:'Sample challenge for the Caregiver.'},
 {a:'AR05', v:1, placeholder:true, purpose:'Sample purpose for the Creator.', gift:'Sample gift for the Creator.', shadow:'Sample shadow for the Creator.', belief:'Sample limiting belief for the Creator.', truth:'Sample embodied truth for the Creator.', practice:'Sample practice for the Creator.', challenge:'Sample challenge for the Creator.'},
 {a:'AR06', v:1, placeholder:true, purpose:'Sample purpose for the Magician.', gift:'Sample gift for the Magician.', shadow:'Sample shadow for the Magician.', belief:'Sample limiting belief for the Magician.', truth:'Sample embodied truth for the Magician.', practice:'Sample practice for the Magician.', challenge:'Sample challenge for the Magician.'},
 {a:'AR07', v:1, placeholder:true, purpose:'Sample purpose for the Ruler.', gift:'Sample gift for the Ruler.', shadow:'Sample shadow for the Ruler.', belief:'Sample limiting belief for the Ruler.', truth:'Sample embodied truth for the Ruler.', practice:'Sample practice for the Ruler.', challenge:'Sample challenge for the Ruler.'},
 {a:'AR08', v:1, placeholder:true, purpose:'Sample purpose for the Explorer.', gift:'Sample gift for the Explorer.', shadow:'Sample shadow for the Explorer.', belief:'Sample limiting belief for the Explorer.', truth:'Sample embodied truth for the Explorer.', practice:'Sample practice for the Explorer.', challenge:'Sample challenge for the Explorer.'},
 {a:'AR09', v:1, placeholder:true, purpose:'Sample purpose for the Lover.', gift:'Sample gift for the Lover.', shadow:'Sample shadow for the Lover.', belief:'Sample limiting belief for the Lover.', truth:'Sample embodied truth for the Lover.', practice:'Sample practice for the Lover.', challenge:'Sample challenge for the Lover.'},
 {a:'AR10', v:1, placeholder:true, purpose:'Sample purpose for the Jester.', gift:'Sample gift for the Jester.', shadow:'Sample shadow for the Jester.', belief:'Sample limiting belief for the Jester.', truth:'Sample embodied truth for the Jester.', practice:'Sample practice for the Jester.', challenge:'Sample challenge for the Jester.'},
 {a:'AR11', v:1, placeholder:true, purpose:'Sample purpose for the Everyman.', gift:'Sample gift for the Everyman.', shadow:'Sample shadow for the Everyman.', belief:'Sample limiting belief for the Everyman.', truth:'Sample embodied truth for the Everyman.', practice:'Sample practice for the Everyman.', challenge:'Sample challenge for the Everyman.'},
 {a:'AR12', v:1, placeholder:true, purpose:'Sample purpose for the Innocent.', gift:'Sample gift for the Innocent.', shadow:'Sample shadow for the Innocent.', belief:'Sample limiting belief for the Innocent.', truth:'Sample embodied truth for the Innocent.', practice:'Sample practice for the Innocent.', challenge:'Sample challenge for the Innocent.'}];
