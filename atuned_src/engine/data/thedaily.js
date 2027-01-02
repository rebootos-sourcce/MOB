/* ============================================================
   THE DAILY'S WORDS, 2 January, the owner on the-daily-4: "let's go with
   this". Six panels on the Summary: the three signs, the Chinese animal, the
   life path number and all of them together. He had just rejected a page that
   named no symbol ("How do I know where my Aries is?"), so every panel says
   what it is and what the person's is, and then one plain line.

   Plain words a ten year old reads. No line gives a sign as the cause of
   anything. front is the line on the card. bit is the short doing phrase the
   All together line is built from. may is the "In your life" line used when
   the record holds nothing fit to print, and it is worded as a possibility or
   a question because nothing was measured to get it. go is a small act, one
   picked by the date (engine/thedaily.js).

   Every front line in a set of twelve is different from the other eleven, and
   tests/thedaily.js holds that.
   ============================================================ */
const TDY_POS=['sun','moon','rising'];
const TDY_SIGN={
 Aries:{sun:['You go first and figure it out on the way.','go first'],
  moon:['Your feelings come fast and pass fast.','feel things fast'],
  rising:['You come across as ready to start.','look ready for anything'],
  may:['You may like the start of a thing more than the middle.','Did something bother you fast this week, then fade?','People may think you want to lead when you only want to move.'],
  go:['Finish one thing before you start the next.','Count to five before you answer.','Ask someone else to go first.','Pick one small start and do it now.']},
 Taurus:{sun:['You stay with a thing until it is solid.','stick with it'],
  moon:['You feel safe when things stay the same.','like things steady'],
  rising:['You come across as calm and hard to rush.','stay calm on the outside'],
  may:['You may keep at something after others have moved on.','What change are you putting off?','People may think you are fine with it because you look calm.'],
  go:['Change one small part of your routine.','Sit down and eat one meal with no screen.','Say yes to one new idea before you judge it.','Fix one thing you use every day.']},
 Gemini:{sun:['You keep a lot of things going at once.','juggle a lot'],
  moon:['You talk it out to find out how you feel.','talk it through'],
  rising:['You come across as quick and curious.','have a question ready'],
  may:['You may have more open tabs than finished ones.','Is there a feeling you keep explaining and not saying?','People may think you are all talk when you are thinking.'],
  go:['Close one open thing.','Write three lines about how you feel.','Ask one person a question and wait.','Do one task with your phone in another room.']},
 Cancer:{sun:['You look after your own people first.','look after your people'],
  moon:['You feel things deeply and remember them.','remember how it felt'],
  rising:['You come across as gentle and a bit guarded.','keep your guard up'],
  may:['You may notice when someone at home is off.','Who looks after you when you are the one who is low?','People may take your quiet for being cold.'],
  go:['Ask for one thing you need.','Send a kind note to someone at home.','Let someone else handle dinner.','Say what you want before you ask what they want.']},
 Leo:{sun:['You want what you make to be seen.','want to be seen'],
  moon:['You need to know you matter to people.','want to matter'],
  rising:['You come across as warm and sure of yourself.','look sure of yourself'],
  may:['You may work harder when someone is watching.','Who noticed you this week?','People may not guess that you need praise too.'],
  go:['Praise someone out loud.','Show one person something you made.','Do one good thing and tell nobody.','Let someone else tell their story first.']},
 Virgo:{sun:['You fix things so they work right.','fix what is off'],
  moon:['You notice what’s wrong first.','see every flaw'],
  rising:['You come across as careful and neat.','look careful'],
  may:['You may redo work that was already fine.','What went right today?','People may think you are judging when you are trying to help.'],
  go:['Write down one win. No “but.”','Leave one small flaw alone.','Call one job done at good enough.','Thank someone before you correct anything.']},
 Libra:{sun:['You look for what is fair to everyone.','try to keep it fair'],
  moon:['You feel uneasy when people around you fight.','want the peace'],
  rising:['You come across as easy to get along with.','look easy to be around'],
  may:['You may take a long time to pick a side.','What would you choose if nobody minded?','People may not know when you disagree.'],
  go:['Pick one thing without asking anyone.','Say what you like and what you don’t.','Give your real opinion once.','Let two people sort out their own fight.']},
 Scorpio:{sun:['You go all in or you stay out.','go all in'],
  moon:['You feel a lot and show very little.','keep it hidden'],
  rising:['You come across as private and hard to read.','stay hard to read'],
  may:['You may keep testing people before you trust them.','What are you holding that one person could hear?','People may think you are angry when you are paying attention.'],
  go:['Tell one true small thing to someone you trust.','Let one little thing go without a word.','Ask a question and take the answer as it is.','Do one thing halfway, on purpose.']},
 Sagittarius:{sun:['You look for the bigger, better view.','look past the problem'],
  moon:['You need room when a feeling gets heavy.','need room'],
  rising:['You come across as open and up for it.','look up for it'],
  may:['You may plan the next trip before this one ends.','What is close by that you keep looking past?','People may think it is a joke when you mean it.'],
  go:['Stay with one dull task to the end.','Take a walk down a street you don’t know.','Keep one small promise today.','Listen to a whole story before you add yours.']},
 Capricorn:{sun:['You keep going when other people stop.','don’t quit'],
  moon:['You keep it in and keep working.','keep quiet'],
  rising:['You look like you’ve got it handled.','look like you have it handled'],
  may:['You may find it hard to call a day finished.','Who knows you are having a long week?','People may not see it when you need rest.'],
  go:['Pick your stopping point before you start.','Ask one person for one small thing.','Tell one person you’re tired.','Take a break you did not earn first.']},
 Aquarius:{sun:['You do it your own way.','do it your way'],
  moon:['You think about a feeling before you feel it.','think before you feel'],
  rising:['You stand a little outside and watch.','watch from the edge'],
  may:['You may like an idea more because it is new.','What do you feel, before you explain it?','People may not see it when you need something.'],
  go:['Join in before you have it figured out.','Call someone instead of typing.','When someone asks how you are, tell them.','Try one thing the normal way.']},
 Pisces:{sun:['You soak up how everyone feels.','feel it all'],
  moon:['Other people’s moods can become yours.','catch every mood'],
  rising:['You come across as soft and easy to talk to.','look easy to talk to'],
  may:['You may feel tired after a room full of people.','Which feeling from today is yours?','People may tell you more than you have room for.'],
  go:['Name one feeling that isn’t yours.','Take ten quiet minutes alone.','Say no to one small ask.','Draw or hum something for five minutes.']}};
/* the twelve animals, by the names engine/data/people.js CHINESE uses. open
   marks the ones whose bit leads the All together line. */
const TDY_ANIMAL={
 Rat:{front:'You spot the opening before others do.',bit:'spot the opening',open:1,may:'You may have a plan B nobody knows about.',go:['Share one tip you would keep to yourself.','Finish one plan before you make a new one.','Ask someone what they noticed.']},
 Ox:{front:'You carry the weight and don’t complain.',bit:'carry the load',may:'You may be the one who gets handed the hard job.',go:['Leave one slot empty this week.','Hand one job to someone else.','Say out loud that one thing is heavy.']},
 Tiger:{front:'You jump first and think after.',bit:'start fast',open:1,may:'You may say yes before you look at the week.',go:['Wait one hour before you sign up for anything.','Ask one question before you jump.','Write down the cost of one new idea.']},
 Rabbit:{front:'You step around a fight to keep the peace.',bit:'dodge the fight',may:'You may say “it’s fine” when you would like it changed.',go:['Say one small thing you don’t agree with.','Give one clear no.','Ask for the window seat, or the like.']},
 Dragon:{front:'You think big and fill the room.',bit:'think big',open:1,may:'You may want the large version of most plans.',go:['Let someone quieter speak first.','Do one small job with full care.','Ask for help with one big idea.']},
 Snake:{front:'You wait, watch, then make your move.',bit:'wait for your moment',may:'You may know what you will do long before you say it.',go:['Tell someone what you are thinking about.','Make one small move today.','Answer one message you are sitting on.']},
 Horse:{front:'You move when you feel boxed in.',bit:'keep moving',open:1,may:'You may get restless when a day has no gap.',go:['Take five minutes outside.','Sit still until a timer ends.','Finish one lap of a thing before you switch.']},
 Goat:{front:'You give way on top and hold on underneath.',bit:'hold your ground',may:'You may agree in the room and change your mind at home.',go:['Say what you really want, once.','Make one small thing by hand.','Pick the plan you like best and name it.']},
 Monkey:{front:'You find the shortcut and take it.',bit:'find a shortcut',open:1,may:'You may get bored once you know the trick.',go:['Do one job the long way.','Teach someone your shortcut.','Stay with one puzzle for ten minutes.']},
 Rooster:{front:'You say the thing out loud.',bit:'say it out loud',may:'You may be the first to name the problem.',go:['Say one good thing you noticed.','Ask before you give advice.','Let one small mistake pass.']},
 Dog:{front:'You stick by people, even when it’s hard.',bit:'stay loyal',may:'You may keep showing up for people who rarely ask how you are.',go:['Check in on one friend.','Ask a friend to check in on you.','Keep one hour just for you.']},
 Pig:{front:'You give more than you were asked for.',bit:'give a lot',may:'You may pick up the bill before anyone reaches.',go:['Let someone else pay or help.','Give only what was asked, once.','Do one nice thing for yourself.']}};
const TDY_PATH={
 1:{nm:'One',front:'You would rather lead than wait.',bit:'lead the way',may:'You may start things alone because it is quicker.',go:['Ask one person to join you.','Start the thing you keep talking about.','Let someone else pick the plan.']},
 2:{nm:'Two',front:'You work best side by side.',bit:'bring people together',may:'You may smooth things over before anyone asks.',go:['Say what you want first.','Thank your closest helper.','Do one small thing on your own.']},
 3:{nm:'Three',front:'You need to make things and share them.',bit:'share what you make',may:'You may have ideas you never finish.',go:['Finish one small thing you made.','Show someone a rough draft.','Make something for ten minutes, just for you.']},
 4:{nm:'Four',front:'You build things that last.',bit:'build things to last',may:'You may put rest after the list is done.',go:['Put rest on the calendar, like a meeting.','Do one thing with no plan.','Fix one small thing and stop there.']},
 5:{nm:'Five',front:'You need change and room to move.',bit:'look for change',may:'You may feel stuck when every day looks alike.',go:['Try one new food or street.','Stay with one task until it is done.','Change the order of your morning.']},
 6:{nm:'Six',front:'You take care of people, often before yourself.',bit:'take care of people',may:'You may be the one people call first.',go:['Do one thing for you before helping.','Let someone help you today.','Skip one job that is not yours.']},
 7:{nm:'Seven',front:'You dig until a thing makes sense.',bit:'dig for the answer',may:'You may need time alone to think.',go:['Tell someone what you are working out.','Stop looking things up for one hour.','Write the question in one line.']},
 8:{nm:'Eight',front:'You like to run things and get results.',bit:'run the show',may:'You may find it hard to hand over control.',go:['Let someone else decide one thing.','Praise effort, not just the result.','Take one hour off the scoreboard.']},
 9:{nm:'Nine',front:'You finish what other people drop.',bit:'finish things',may:'You may take on jobs that were never yours.',go:['Let one small thing stay unfinished.','Give one thing away.','Ask who else could finish it.']},
 11:{nm:'Eleven',front:'You pick up on things others miss.',bit:'pick up on everything',may:'You may get worn out by busy places.',go:['Take a quiet ten minutes.','Write down one hunch and check it later.','Do one plain job with your hands.']},
 22:{nm:'Twenty-two',front:'You turn big ideas into real things.',bit:'make big ideas real',may:'You may carry a plan too big for one week.',go:['Do the smallest next step.','Tell one person the big plan.','Cut one thing from the plan.']},
 33:{nm:'Thirty-three',front:'You teach by doing it first.',bit:'show people how',may:'You may put others’ lessons before your own.',go:['Learn one thing from someone else.','Let someone try it their way.','Rest before you help again.']}};
/* THE WORDS A PERSON'S OWN LINE MAY NOT CARRY onto the front page. The brief:
   "Never print shame, grief, a death, abuse, a painful quote or anything
   heavy; when unsure, leave it out." A stem list, read against the person's
   own text, and it errs toward leaving a line out: a goal that is not shown
   costs nothing, and one shown to somebody who is hurting costs a lot. The
   third person is in it too, because a line about "her" may be about somebody
   else's hurt and the page speaks to "you". */
const TDY_HEAVY=/\b(di(e|es|ed|ing)|dead|death|kill\w*|suicid\w*|grie[fv]\w*|mourn\w*|funeral|lost|loss|miscarr\w*|abort\w*|abus\w*|assault\w*|rape\w*|hit|hits|hitting|beat\w*|violen\w*|sham\w*|asham\w*|guilt\w*|hate\w*|hurt\w*|pain\w*|harm\w*|cut|cuts|cutting|bleed\w*|blood|fractur\w*|injur\w*|sick\w*|ill|illness|disease|cancer|diagnos\w*|disorder|depress\w*|anxi\w*|panic\w*|trauma\w*|divorc\w*|left|leav\w*|cry\w*|cried|drunk|drink\w*|drug\w*|alcohol\w*|sober|sobriety|relaps\w*|addict\w*|weight|diet\w*|starv\w*|sex\w*|affair|cheat\w*|fired|debt\w*|broke|bankrupt\w*|prison|jail|arrest\w*|police|court|custody|hospital|surgery|therap\w*|medic\w*|pill\w*|fail\w*|stupid|worthless|fear\w*|afraid|scared|angr\w*|anger|rage|yell\w*|scream\w*|recover\w*|tumor|chemo|disab\w*|he|she|they|him|her|hers|his|them|their|dad\w*|mom|mum|mother|father)\b/i;
