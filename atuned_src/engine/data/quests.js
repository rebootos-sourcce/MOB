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
/* A STARTER KIT FOR EACH OF THE TWELVE, keyed by code, in ARCH's order. Written
   25 December by the team, his to correct. Until then the page said what an
   archetype does and stopped, so the two a person was handed gave them nothing
   to do. belief and truth are said in the person's own voice, practice is one
   thing to do now, challenge is one thing to do out in the day. No line says
   where a feeling sits. */
var ARCH_KITS=[
 {a:'AR01', v:1, purpose:'Protects what matters to you.', gift:'You act while other people are still deciding.', shadow:'Every talk can start to feel like a fight.', belief:'If I slow down, I will lose.', truth:'I can wait one breath and still be strong.', practice:'Before you answer someone, take one slow breath out.', challenge:'Let one small thing go today that you would usually push back on.'},
 {a:'AR02', v:1, purpose:'Finds out what is true.', gift:'You see what other people miss.', shadow:'Thinking about it can take the place of doing it.', belief:'I need to know more before I start.', truth:'I know enough to take one step.', practice:'Write down one thing you already know about a choice you keep putting off.', challenge:'Make one small choice today in under a minute.'},
 {a:'AR03', v:1, purpose:'Breaks rules that no longer fit.', gift:'You say what other people are only thinking.', shadow:'You can push back on a thing you actually want.', belief:'If I follow a plan, I lose myself.', truth:'I can choose a rule and still be free.', practice:'Pick one rule you live by. Ask who gave it to you.', challenge:'Keep one promise to yourself today, at the time you said.'},
 {a:'AR04', v:1, purpose:'Looks after people.', gift:'People feel safe around you.', shadow:'You can give until there is nothing left for you.', belief:'If I stop helping, nobody will need me.', truth:'What I need counts too.', practice:'Name one thing you need today. Say it out loud.', challenge:'Ask one person for help with something small.'},
 {a:'AR05', v:1, purpose:'Makes things that were not there before.', gift:'You can make something good out of almost nothing.', shadow:'Nothing you make feels ready to show.', belief:'It has to be perfect or it does not count.', truth:'I can finish it and let it be seen.', practice:'Make something for ten minutes. Stop when the time is up.', challenge:'Show one person something you have not finished.'},
 {a:'AR06', v:1, purpose:'Changes how a thing works.', gift:'You find the one small change that fixes the big problem.', shadow:'You can steer people without telling them.', belief:'If I say what I want, it will not happen.', truth:'I can ask for it plainly.', practice:'Move one thing in your room that keeps getting in your way.', challenge:'Tell one person exactly what you want from them.'},
 {a:'AR07', v:1, purpose:'Puts things in order.', gift:'People know what to do when you are there.', shadow:'You can hold on so tight that nobody else gets to try.', belief:'If I let go, it will all fall apart.', truth:'Other people can carry part of this.', practice:'Write down three things you are holding. Cross out one that is not yours.', challenge:'Hand one job to somebody else, and leave it the way they do it.'},
 {a:'AR08', v:1, purpose:'Goes to see what is out there.', gift:'A new place wakes you up.', shadow:'You can leave just before a thing gets good.', belief:'If I stay, I will be stuck.', truth:'I can stay and still be free.', practice:'Walk a way you have not walked before. Look for one new thing.', challenge:'Stay ten minutes longer with something you want to leave.'},
 {a:'AR09', v:1, purpose:'Brings people close.', gift:'People feel seen by you.', shadow:'You can lose track of what you want.', belief:'If they pull away, I did something wrong.', truth:'I am still whole when I am on my own.', practice:'Do one thing you enjoy by yourself.', challenge:'Tell one person something true about how you feel.'},
 {a:'AR10', v:1, purpose:'Makes hard things easier to get through.', gift:'You can make a bad day feel lighter.', shadow:'A joke can hide what hurts.', belief:'If I get serious, people will leave.', truth:'I can say the real thing out loud.', practice:'Catch one joke today. Ask what it was covering.', challenge:'Say one true thing today with no joke after it.'},
 {a:'AR11', v:1, purpose:'Keeps people together.', gift:'Anyone can talk to you.', shadow:'You can go quiet so that you fit in.', belief:'If I stand out, I will be left out.', truth:'I can be different and still belong.', practice:'Write down one thing you think that your friends do not.', challenge:'Say what you want first, before anybody else picks.'},
 {a:'AR12', v:1, purpose:'Trusts that things can be good.', gift:'You see the good in people.', shadow:'You can miss a warning you did not want to see.', belief:'If I look too closely, it will spoil.', truth:'I can see all of it and still hope.', practice:'Ask one question you have been putting off.', challenge:'Check one thing today before you say yes.'}];
