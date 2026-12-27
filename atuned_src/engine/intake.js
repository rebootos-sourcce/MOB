/* ============================================================
   INTAKE · 21 laws x 3, triangulated left / right / neutral.
   Blocked into 21 units of three. Resumable. Live partial CQ.
   Every completed law is its own finding.
   ============================================================ */
/* left: it costs you something. right: nobody would know. neutral: an ordinary
   day, done without deciding to. */
var Q3=[{k:'left'},{k:'right'},{k:'neutral'}];
var IQ_STEM={
 Truth:'say the true thing', Transparency:'let yourself be seen as you are',
 /* JUSTICE AND HUMILITY WERE RENAMED AND THIS TABLE WAS MISSED, so six of the
    sixty three questions asked a person "how often do you justice?" and "how
    often do you humility?" and shipped that way. The rename was carried into
    SI, into HARM and into the migration table at schema.js, and stopped here.
    The `||` fallback below is what hid it: without it the intake would have
    printed undefined and this would have been found the day it landed. The
    fallback is gone now, so the next missed rename throws instead of reading
    like a broken sentence to somebody answering questions about themselves.

    The two phrases are written to the same pattern as the other nineteen: a
    verb the person can picture doing, no abstraction, nothing they are scored
    against that they cannot recognise. They are mine rather than his, so they
    are the first thing to overrule. */
 Justice:'give the other what is actually theirs',
 Humility:'let the world be more right than you',
 Unity:'act as if the other is not separate',
 Awareness:'notice what you are doing while you do it', Nature:'let things be what they are',
 Presence:'stay in the room with what is happening',
 Equanimity:'stay level when it moves', Compassion:'feel it without fixing it',
 Forgiveness:'put it down', Generosity:'give without a ledger',
 'Aesthetic Beauty':'make the thing well', Courage:'move toward what you are avoiding',
 Duty:'do what is yours to do', Responsibility:'own your part',
 Accountability:'name it out loud to someone', Temperance:'stop at enough',
 Detachment:'let the outcome be the outcome', 'Non-Harm':'take the option that costs others least',
 Patience:'wait without leaking'};
/* THE SIXTY THREE AS A PERSON HEARS THEM, 27 December. His words on Refine:
   "the same thing as the questions when a person goes through the funnel". A
   stem dropped into three frames asked nothing a person could picture, so each
   question is its own small scene with somebody in it, in the order of Q3: it
   costs you, nobody would know, an ordinary day. 0 is never and 10 is always,
   and 10 is the healthy end for all twenty one, the four the quiz asks the
   other way round included, because iqScore reverses nothing. Words only:
   ids, order and scoring are untouched. */
var IQ_ASK={
 Truth:[
  "When your boss asks if you checked the numbers and you didn't, how often do you admit it?",
  "When you haven't read your friend's story and she'd never guess, how often do you tell her?",
  "When your boss asks what time you got in, how often do you give the real time without thinking?"],
 Transparency:[
  "When a new group laughs at a show you love, how often do you still say you love it?",
  "When a new friend thinks you love camping and would not find out, how often do you say you don't?",
  "When a neighbor knocks and your place is messy, how often do you let them in without thinking?"],
 Justice:[
  "When your rent is due and you split tips with a coworker, how often do you hand over half?",
  "When a cashier hands you too much change and nobody saw, how often do you give it back?",
  "When you're done with a friend's charger, how often do you take it back without thinking?"],
 Humility:[
  "When a friend proves you wrong in front of everyone, how often do you say they're right?",
  "When you're alone and see someone you love was right in a fight, how often do you change your mind?",
  "When your friend says there's a faster way there, how often do you just try it without thinking?"],
 Unity:[
  "When your coworker is swamped at closing time, how often do you stay like the mess is yours?",
  "When a stranger's papers blow past you on an empty street, how often do you chase them like yours?",
  "When your neighbor's trash can tips over, how often do you pick it up like yours without thinking?"],
 Awareness:[
  "When you're arguing with someone you love and want to win, how often do you hear yourself getting loud?",
  "When you're home alone eating chips in front of a show, how often do you notice each handful?",
  "When you're walking with a friend you know well, how often do you notice your pace without trying?"],
 Nature:[
  "When a friend gets a haircut you hate right before a party, how often do you leave it alone?",
  "When you could redo a coworker's tidy shelf and they'd never know, how often do you leave it?",
  "When your friend tells a very slow story, how often do you let her finish without thinking?"],
 Presence:[
  "When someone you love calls upset while your friends wait, how often does your mind stay with them?",
  "When a neighbor tells a long story on the phone and can't see you, how often do you keep listening?",
  "When your friend is talking over lunch, how often does your mind stay at the table without trying?"],
 Equanimity:[
  "When your bus breaks down and you'll lose a day's pay, how often do you stay calm?",
  "When you spill coffee on your papers and nobody's home to hear, how often do you stay calm?",
  "When a friend changes your breakfast plans, how often do you stay calm without trying?"],
 Compassion:[
  "When your friend cries about her job and you're late, how often do you listen without fixing it?",
  "When a friend sends a sad voice note and would never know you skipped, how often do you listen?",
  "When your friend has a bad day, how often do you just feel for them, not fix it, without thinking?"],
 Forgiveness:[
  "When your friend never paid you back or said sorry, how often do you drop it anyway?",
  "When a coworker was rude and you could quietly get even, how often do you drop it?",
  "When someone in your family snaps at you at breakfast, how often is it gone by dinner without trying?"],
 Generosity:[
  "When your friend needs a ride on your day off, how often do you drive and never bring it up?",
  "When you could leave groceries for a broke neighbor with no name on them, how often do you leave them?",
  "When you're making coffee and a coworker walks in, how often do you pour them one without thinking?"],
 'Aesthetic Beauty':[
  "When you're worn out and your friend's cake needs frosting, how often do you do it with care?",
  "When you paint a shelf for a friend, how often do you paint the back they'll never see?",
  "When you make lunch for someone on a busy day, how often do you make it nice without thinking?"],
 Courage:[
  "When you want a raise and your boss might say no, how often do you ask her?",
  "When you get a scary bank letter and no one knows, how often do you open it that day?",
  "When someone you've been dodging calls, how often do you pick up without thinking?"],
 Duty:[
  "When you promised to cook for a friend and others invite you out, how often do you cook?",
  "When it's your turn to clean the break room and nobody checks, how often do you clean it?",
  "When a neighbor's package sits in your way, how often do you take it to their door without thinking?"],
 Responsibility:[
  "When your boss blames a coworker for a mess you both made, how often do you say you helped?",
  "When your group runs late and nobody can tell you were slow too, how often do you say so?",
  "When you misread the map and you both get lost, how often do you say so without thinking?"],
 Accountability:[
  "When you crack your friend's phone and fixing it won't be cheap, how often do you tell her?",
  "When you break a coworker's mug and they blame someone else, how often do you say it was you?",
  "When you forgot to text a friend back, how often do you tell them you forgot without thinking?"],
 Temperance:[
  "When you're full and your friend will be hurt if you say no, how often do you stop?",
  "When you're alone with a bag of cookies and nobody's counting, how often do you stop when you've had enough?",
  "When your show ends and the next one starts itself, how often do you turn it off without thinking?"],
 Detachment:[
  "When you worked weeks for a job someone else got, how often do you leave it at that?",
  "When you don't make the team and nobody knows you tried, how often do you leave it be?",
  "When a friend picks a different place to eat than yours, how often are you fine without trying?"],
 'Non-Harm':[
  "When the short way cuts through your neighbor's new grass, how often do you walk the long way?",
  "When your bin is full and you could sneak trash into your neighbor's, how often do you keep it?",
  "When someone nearby is asleep and you want music, how often do you grab headphones without thinking?"],
 Patience:[
  "When you're starving and your friend is still getting dressed, how often do you wait without sighing?",
  "When you're home alone on hold with the bank, how often do you wait without grumbling?",
  "When the person ahead of you slowly counts out coins, how often do you just wait without thinking?"]};
function iqList(){ var out=[];
 SI.forEach(function(l,li){ Q3.forEach(function(t,ti){
  out.push({law:l.nm, band:l.b, side:t.k, i:li*3+ti, block:li,
   /* NO FALLBACK. See the note on IQ_STEM above: a law with no questions has
      to throw and not read like a broken sentence. */
   q:IQ_ASK[l.nm][ti]});});});
 return out;}
function iqScore(p){
 if(!p||!p.intake||!p.intake.answers)return {};
 /* three answers per law -> one 0-10 score. the neutral is the baseline,
    left and right are the pull. the spread is the signal strength. */
 var out={};
 SI.forEach(function(l,li){
  var a=p.intake.answers, v=[a[li*3],a[li*3+1],a[li*3+2]];
  if(v.some(function(x){return x==null;})) return;
  var mean=(v[0]+v[1]+v[2])/3;
  var spread=Math.max.apply(null,v)-Math.min.apply(null,v);
  /* a spread under 3 is inside self-report noise. do not name a lean the
     instrument cannot actually see. */
  out[l.nm]={score:Math.round(mean*10)/10, spread:Math.round(spread*10)/10,
   reliable: spread>=3,
   /* "within measurement noise" was a lab word on a line a person reads.
      The fact is the same and the words are his reader's. Round RG. */
   lean: spread<3 ? 'too close together to show a lean'
       : v[0]>v[1] ? 'holds when it costs, slips when unseen'
       : 'holds when unseen, slips when it costs'};});
 return out;}
/* ONE ANSWER OF THE SIXTY THREE, WRITTEN. This was four lines inside the Intake
   page's press handler, a property set straight onto the record, so the one
   rule the engine holds about whose record may move (showRefuse, engine/
   showonly.js) could not see it: on a worked example the answer landed, the
   laws moved through iqApply and every reading re-read it at the example's
   tier four, and only the save after it refused. The four lines are the same
   four, in the same order, and the press calls this. a is the answer's index,
   v its value. Returns false, and writes nothing, when it is refused.

   A CHANGED ANSWER IS A NEW READING, 24 December. The quiz keeps a list of
   readings and every load derives the answers from it (qzViews), so an answer
   written here alone was gone on the next open: the quiz said Truth 2, the
   person answered 9 three times, the law read 9, and after a reload it read 2.
   Where the quiz has read the law, the answer joins that list (qzAnswered).
   And a value the boundary would refuse is refused here, by false: 9999 used
   to be written, and then the whole record would not load. */
function iqAnswer(p,a,v){
 if(!p||!p.intake)return false;
 if(showRefuse('intake',p))return false;
 if(v===null||v===''||typeof v==='boolean'||!NUM(+v)||+v<0||+v>10||+v%1!==0)return false;
 if(!NUM(+a)||+a<0||+a>62||+a%1!==0)return false;
 var li=Math.floor(+a/3);
 if(p.intake.answers[+a]!==+v&&SI[li])lawAnswered(p,SI[li].nm);
 p.intake.answers[+a]=+v;
 qzAnswered(p,li,+a%3,+v);
 if(!p.intake.startedAt)p.intake.startedAt=new Date().toISOString();
 return true;}
function iqApply(p){
 if(!p||!p.intake)return {};
 var sc=iqScore(p);
 Object.keys(sc).forEach(function(nm){ p.laws[nm]=sc[nm].score; S.law[nm]=sc[nm].score; });
 /* a law the quiz read once has one answer and not three, so iqScore says
    nothing of it. It takes its value from the readings here, as a load does, or
    the change would show only on the next open. */
 var qz=qzLaws(p.intake.reads);
 Object.keys(qz).forEach(function(nm){ if(!sc[nm]){p.laws[nm]=qz[nm]; S.law[nm]=qz[nm];} });
 p.intake.done=Object.keys(sc);
 if(p.intake.done.length===21 && !p.intake.completedAt) p.intake.completedAt=new Date().toISOString();
 return sc;}

