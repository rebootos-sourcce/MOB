/* THE WORKED EXAMPLES' OWN LINES for the Avatar page's Insight, written one at a time and approved on the page in
   docs/avatar_2027, 1 January 2027. They are about Marcus, Ana, Gordon and Tomas and are shown on their records and nobody
   else's (avInsSay, ui/avinsight.js). h is the line, q what the person said, d the one thing to do, a the button. */
var AV_SAY={
 Marcus:{
  Crown:{be:{h:'Five days out of six, you’ve sat in the review and listened. You used to cut in after four seconds.', d:'In the next review, let everyone else speak first.'},
    rel:{h:'They go quiet, you feel alone, and it comes out as anger. That makes them quieter.', q:'“The room went cold and I was angry.”', a:'Release the anger'}},
  '3rd Eye':{be:{h:'You see the flaw in four seconds. You don’t see the person holding it.', d:'In the next review, look at the person before the page.'},
    rel:{h:'You saw what was wrong with the work. You didn’t see the junior until they cried.', q:'“I felt disgust at the work and then at myself.”', a:'Release the disgust'}},
  Throat:{be:{h:'You say what’s wrong out loud all the time. You said what was good once, and you felt it.', d:'Say the next good thing the moment you see it.', q:'“I praised a piece out loud for once.”'},
    rel:{h:'It’s out of your mouth before you’ve felt it. You find out when the room goes cold.', q:'“The room went cold and I was angry, my neck burning with it.”', a:'Release the anger'}},
  Heart:{be:{h:'You want them to still want you in the room. Let them hear what you liked while you’re in it.', d:'Tell one person what you liked, today.'},
    rel:{h:'There’s something quieter under the anger. They go silent, your chest goes tight, and you’re alone.', a:'Release the anger'}},
  Solar:{be:{h:'You find the flaw in four seconds. Look for what’s good first.', d:'On the next draft, write down one thing that works before you speak.'},
    rel:{h:'A flaw hits your stomach first. It knots, it climbs to your neck, and by the time you speak it’s anger.', a:'Release the anger'}},
  Sacral:{be:{h:'A draft is somebody halfway through making something. Let them get there.', d:'Let one junior’s draft stand uncorrected for a day.'},
    rel:{h:'When your junior cried, the disgust went to the work first. Then it came back to you.', a:'Release the disgust'}},
  Root:{be:{h:'This has cost you two studios. What you want most is one that keeps its people.', d:'Thank one person for staying.'},
    rel:{h:'The pitch was over and your hands were still in the fight.', q:'“My hands would not stop.”', a:'Release it from your hands'}},
  whole:{be:{h:'Your chest opened once in December. It was the day you praised somebody’s work.', d:'Tomorrow, say one good thing before you say what’s wrong.', q:'“My chest felt open and strange, like a window left up.”'},
    rel:{h:'Your anger moved from the client, to the team, to nobody. It isn’t about whoever’s in front of you.', q:'“Lost the pitch. I was angry at the client, then at the team, then at nobody, and my hands would not stop.”', a:'Release the anger'}},
  Warrior:{be:{h:'You protect the work. The person who made it needs protecting too.', d:'In the next review, ask how they made it before you say what’s wrong.', q:'“My junior cried after the review.”'},
    rel:{h:'You go at the work first. Then you turn around and go at yourself.', q:'“I felt disgust at the work and then at myself.”', a:'Release the disgust'}},
  Creator:{be:{h:'Your eye gets there in four seconds. Everyone else needs time to arrive.', d:'Hold your next note until tomorrow.'},
    rel:{h:'You hold them to a standard you don’t let yourself meet either.', q:'“I felt disgust at the work and then at myself.”', a:'Release the disgust'}},
  Leader:{be:{h:'You want a studio that keeps its people. The review is where you keep them or lose them.', d:'Hand one job to somebody else, and leave it the way they do it.'},
    rel:{h:'You lost the pitch and went looking for who to blame. You ran out of people before you ran out of anger.', a:'Release the anger'}},
  purpose:{h:'Your two boundaries are the same one. At dinner and at work, you’re practicing letting it stand.', d:'Pick one for today: the dinner or the draft.', a:'I kept it'},
  quest:{h:'You kept your practice five days out of six. You can keep your word when it’s small enough.', d:'Do one thing each day that you said you would, for 21 days.', a:'Take the quest'},
  refine:{h:'Beauty is your highest. Forgiveness is your lowest. You know what perfect looks like, and you can’t forgive what isn’t.', d:'Find one flaw today and let it go by.'}},
 Ana:{
  Solar:{be:{h:'For ten minutes in the park, nothing was tight. Your body can still do that.', d:'Go to the park tomorrow. Ten minutes is enough.', q:'“For about ten minutes my chest was not tight.”'},
    rel:{h:'You left teaching, but your body hasn’t heard. The school calls and your stomach still knots.', a:'Release the anger'}},
  whole:{be:{h:'The clerk was kind, and you cried. Somebody saw how tired you are.', d:'Tell one friend you’re not fine.', q:'“I cried at the bank because the clerk was kind.”'},
    rel:{h:'The interview went well and you still felt sick. That fear was there before you walked in.', q:'“Interview went well and I felt sick and afraid afterwards anyway.”', a:'Release the fear'}}},
 Gordon:{
  Crown:{be:{h:'You want to be someone people stay with. The four who left know why they didn’t.', d:'Ask one of them what actually happened.'},
    rel:{h:'The room went quiet when you walked in. You felt something under your own disgust, and looked away.'}},
  whole:{be:{h:'Four people left, and you explained each one. Your daughter said the part you left out.', d:'Ask her what she meant, and let her finish.', q:'“My daughter said I frighten people.”'},
    rel:{h:'You shouted first. Then your hands shook, and that part wasn’t anger.', q:'“I shouted, and then my hands shook on the steering wheel.”'}}},
 Tomas:{
  Root:{be:{h:'You used to drive nine hundred miles and feel nothing. Now you feel one street. That’s feeling coming back.', d:'Tomorrow morning, walk to the corner and breathe there. You don’t have to cross it.'},
    rel:{h:'It isn’t the street that stops you. It’s the crash, and your legs still remember it.', q:'“My legs went to water at the corner and the fear came up hot.”', a:'Release the fear'}},
  Crown:{be:{h:'You asked for stillness. Being stuck isn’t it. Stillness is something you choose.', d:'Tomorrow, sit outside your front door for ten minutes, because you want to.'},
    rel:{h:'You feel nothing, and then all of it at once. Going numb is how you hold it back.', q:'“Felt nothing at all, then a hot wave of grief.”', a:'Release the grief'}},
  whole:{be:{h:'You couldn’t go out, so your daughter came to you, and she brought dinner.', d:'When she calls, answer on the first ring.'},
    rel:{h:'Fear stops you at the corner. Then shame finds you at the dinner table.', q:'“The shame sat in my stomach like a stone.”', a:'Release the shame'}}}};
/* what the two of them wrote for their Leader: a goal, and a thing that sets it off */
var AV_SAY_SUBS={
 Marcus:{Leader:{off:[], be:[], rel:[], goals:['See what is good in the work first.'], sets:['Seeing a flaw in somebody else’s design.']}},
 Ana:{Leader:{off:[], be:[], rel:[], goals:['Stay steady in the middle of it.'], sets:['The school calling about my job.']}}};
