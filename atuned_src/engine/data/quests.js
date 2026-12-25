/* ============================================================
   QUESTS AND STARTER KITS, THE DEFINITIONS. 24 December.

   A definition is what a quest is. A person's go at one is on their record
   under practice.quests and names a definition by id and version (engine/
   quest.js), so a row here is never edited once a person could have taken it
   on: a change is a new row with the next version, and the run keeps showing
   the version it was accepted under. id is identity and never renumbers.

   THE ROWS ARE REAL SINCE 25 DECEMBER, written by the team for the alpha and
   the owner's to correct (DECISIONS.md, "Three real quests"). They are one
   story: the Negotiator, the voice that talks you out of starting, which he
   named as the Rebel's pattern, worked toward the Warrior's discipline; and
   People Pleaser, the other half of his "Both.". The words come from what the
   product already says of the two (SABDEF, SABCARD). No line names a place in
   the body. The samples that stood here are QU001 to QU003, and those ids are
   never used again: somebody may have a run at one on their record. It loads,
   it reads as past, and nothing shows it.

   QUEST_PLACEHOLDER_ON IS THE ONE SWITCH, and every reader asks it. A row with
   placeholder:true is shown, offered or read back only while it is on. It is
   off, and stays off in anything a person opens.

   levels: how big the person chose to go. time is minutes a day, how is how
   hard in plain words, practices the day's steps. A level is picked by the
   person and by nothing else. pats are codes (engine/data/codes.js), arch the
   twelve's own. after is what a side quest appears on the completion of.
   ============================================================ */
var QUEST_PLACEHOLDER_ON=false;
var QUEST_DEFS=[
 {id:'QU004', v:1, kind:'main', from:'curated',
  title:'Keep your word to yourself',
  intention:'You mean to start, and a reasonable voice says tomorrow. Each day, do one thing you said you would, on the day you said it.',
  arch:['AR03','AR01'], pats:['S01'], days:21,
  levels:[
   {n:1, time:5, how:'One small thing', practices:[
    {k:'release', say:'Release the pull to put it off.'},
    {k:'challenge', say:'Do one small thing you said you would do today.'}]},
   {n:2, time:10, how:'One thing, at a time you set', practices:[
    {k:'release', say:'Release the pull to put it off.'},
    {k:'reframe', say:'Say it as already true: I do what I said I would.'},
    {k:'challenge', say:'Pick a time this morning. Start when it comes, ready or not.'}]},
   {n:3, time:20, how:'The thing you have put off longest', practices:[
    {k:'release', say:'Release the pull to put it off.'},
    {k:'reframe', say:'Say it as already true: I do what I said I would.'},
    {k:'practice', say:'Sit for two minutes. Hear out the voice that says later.'},
    {k:'challenge', say:'Give fifteen minutes to the thing you have put off longest.'}]}],
  evidence:{days:21}, after:null},
 {id:'QU005', v:1, kind:'side', from:'curated',
  title:'Finish three small things',
  intention:'You just finished a release. On three days, finish one thing you left half done.',
  arch:['AR01'], pats:['S01'], days:3,
  levels:[{n:1, time:5, how:'A drawer, a reply, a form', practices:[
    {k:'challenge', say:'Finish one small thing you left half done.'}]}],
  evidence:{days:3}, after:{on:'release'}},
 {id:'QU006', v:1, kind:'side', from:'curated',
  title:'Say one plain no',
  intention:'You kept your word to yourself. Now say no once, to something you would have said yes to just to keep the peace.',
  arch:['AR03'], pats:['S16'], days:1,
  levels:[{n:1, time:5, how:'One sentence', practices:[
    {k:'challenge', say:'Say no once, kindly, and leave out the excuse.'}]}],
  evidence:{days:1}, after:{on:'quest'}}];
/* A STARTER KIT FOR EACH OF THE TWELVE, keyed by code. None is written yet, so
   the page says what the archetype does (ARCH) and shows no kit. */
var ARCH_KITS=[];
