/* THE NEW QUESTION SET, 29 December, BEHIND ONE SWITCH, ON. The words
   are the reviewed ones, used exactly: two ends written into each question, so
   the number fits what was asked. The old set (engine/data/quizcq.js) is what
   the page asks while QZ_NEW_SET is false, and what saved answers with no mark
   were given to. The new set has clips of its own.

   ITS ANSWERS ARE KEPT APART. A reading from this set carries set:2 and an item
   id that starts with 2, so it can never be counted under an old question, and
   a reading with no mark is the old set. An older build handed one refuses it
   by name and does not miscount it.

   ADDING A GROUP OR A QUESTION is rows here: ids, counts, the order asked and
   the boundary all read this table. APPEND ONLY inside a group, since an id is
   a row's place in it. All the laws run zero breaks, ten keeps, so none is
   reversed. The bold names in the reviewed set are never shown. Saboteurs never
   touch the CQ, which is the laws alone. */
const QZ_NEW_SET=true;
/* the nine childhood questions: asked in the new set, or left out of it */
const QZ2_CHILDHOOD=true;
const QZ2_GROUPS=[
{kind:'L', lens:'neutral', rows:[
 ['Generosity', 'A man on the corner asks you for money. You have a five, and it\'s your lunch. Zero, you always walk past. Ten, you always give it.'],
 ['Courage', 'Two kids are fighting, and the small one\'s losing. Their dads might come at you. Zero, you always keep walking. Ten, you always break it up.'],
 ['Justice', 'The waiter forgot to charge you for two meals. It\'s eighty dollars, and he pays for his mistakes. Zero, you always walk out. Ten, you always tell him.'],
 ['Equanimity', 'You work two jobs. At dinner, your uncle calls you lazy, and everyone laughs. Zero, you always fire back. Ten, you always let it roll off.'],
 ['Transparency', 'Your best friend plans a birthday trip. You can\'t afford it, and you\'re ashamed. Zero, you always say you\'re busy. Ten, you always say why.'],
 ['Patience', 'You\'re teaching your grandmother her phone. She asks the same thing a fifth time, and you\'re late. Zero, you always snap. Ten, you always go slow.'],
 ['Truth', 'Your friend Jo asks if her shop will work. She\'s spent her savings, and you think it\'ll fail. Zero, you always say yes. Ten, you always tell her.'],
 ['Temperance', 'You\'ve finally got enough saved, but being broke still scares you. Your little girl asks if you\'ll be home for dinner. Zero, you always take the extra shift. Ten, you always go home.'],
 ['Non-Harm', 'You\'re losing a fight with your brother. One line about his divorce would shut him up. Zero, you always say it. Ten, you always hold it back.'],
 ['Presence', 'A kid you love is showing you a drawing. The text you\'ve waited for all day lights up. Zero, you always read it. Ten, you always stay with the kid.'],
 ['Responsibility', 'You made the mistake, and your coworker Sam is getting blamed. Speaking up could cost you your job. Zero, you always let it ride. Ten, you always own it.'],
 ['Unity', 'You and your godmother stopped speaking over politics. She\'ll be alone this holiday, and calling means going first. Zero, you always wait for her to call. Ten, you always call.'],
 ['Detachment', 'Your ex got married today, and it still stings. The photos are up. Zero, you always go through them all. Ten, you always leave them alone.'],
 ['Duty', 'You promised your grandfather every Sunday. He won\'t remember you came, and you\'re worn out from work. Zero, you always skip it. Ten, you always go.'],
 ['Humility', 'Your teenager says you never listen. You\'ve got a whole speech ready about why that\'s wrong. Zero, you always give the speech. Ten, you always ask what you missed.'],
 ['Forgiveness', 'Your dad missed your graduation, and he\'s said sorry. Letting it go feels like saying it was fine. Zero, you always stay cold. Ten, you always let it go.'],
 ['Accountability', 'You looked through the phone of the person you love, and found nothing. They\'d be hurt if they knew. Zero, you always keep quiet. Ten, you always tell them.'],
 ['Compassion', 'The guy who bullied you at school is crying alone. He could laugh at you again. Zero, you always leave him. Ten, you always ask what\'s wrong.'],
 ['Aesthetic Beauty', 'You\'re late for your mom\'s birthday. You only signed your name in the card, and she keeps them all. Zero, you always hand it over. Ten, you always stop and write more.'],
 ['Nature', 'Your oldest friend has a new life now. You miss how it was, and you\'re the only one who calls. Zero, you always keep pushing. Ten, you always let it change.'],
 ['Awareness', 'You come home mad about work, and pick a fight over the dishes. Stopping means saying sorry. Zero, you always keep going. Ten, you always catch yourself.']]},
{kind:'A', lens:'neutral', rows:[
 ['Caregiver', 'Your sister calls crying. You give up your only night off and drive over. Zero, not you at all. Ten, so you.'],
 ['Rebel', 'Your boss makes a rule that makes no sense. You say so in front of everyone. Zero, not you at all. Ten, so you.'],
 ['Sage', 'A friend says your partner kissed someone else. You tell nobody until you\'ve found out if it\'s true. Zero, not you at all. Ten, so you.'],
 ['Everyman', 'Your friends tell a joke about you, and it stings. You laugh the loudest, so the night stays easy. Zero, not you at all. Ten, so you.'],
 ['Warrior', 'At a party, a man makes fun of how your shy friend talks. You\'re telling him off before you\'ve put your drink down. Zero, not you at all. Ten, so you.'],
 ['Creator', 'You\'ve been writing a book for six years. Nobody\'s asked for it. You get up at five and write one more page. Zero, not you at all. Ten, so you.'],
 ['Explorer', 'You find a job in a country where you know nobody. You pack, and tell people after. Zero, not you at all. Ten, so you.'],
 ['Magician', 'Two people you love aren\'t speaking. On the long drive home, you play the old song they both know. By the chorus, they\'re singing. Zero, not you at all. Ten, so you.'],
 ['Lover', 'A friend\'s moving away for good. You say, I love you, and they might not say it back. Zero, not you at all. Ten, so you.'],
 ['Ruler', 'Nobody in the family can agree on selling the old house. You make the call, and you take the blame. Zero, not you at all. Ten, so you.'],
 ['Jester', 'After a funeral, the whole table\'s silent. You tell a funny story about the man who died, and hope. Zero, not you at all. Ten, so you.'],
 ['Innocent', 'Your cousin says he\'s changed. Everyone laughs. You believe him, and you give him your spare key. Zero, not you at all. Ten, so you.']]},
{kind:'S', lens:'neutral', rows:[
 ['Judge', 'You said one clumsy thing in a meeting. Everyone\'s forgotten it. Three days later, in the shower, you\'re still calling yourself an idiot. Zero, not you at all. Ten, so you.'],
 ['Avoider', 'A letter comes from the bank. You drop it in the drawer with the others. The fees keep growing. At least you don\'t know how much. Zero, not you at all. Ten, so you.'],
 ['Micromanager', 'The one you live with makes the bed. You wait till they\'re gone, then make it again. They\'ve noticed. They\'ve stopped making it. Zero, not you at all. Ten, so you.'],
 ['Hyper-Achiever', 'You win the award you chased for years. It feels good until breakfast. Then you\'re working again. A day off feels like losing. Zero, not you at all. Ten, so you.'],
 ['Hyper-Rational', 'Someone you\'re dating starts crying. You give three good reasons it isn\'t that bad. All true. Now they\'re crying in the other room. Zero, not you at all. Ten, so you.'],
 ['Hyper-Vigilant', 'You finally make a good friend. She takes a day to text, and you decide she\'s done with you. When she answers, you\'re cold. Zero, not you at all. Ten, so you.'],
 ['Pleaser', 'A coworker asks you to take her shift again. You hear yourself say, no problem. You\'re home before you admit it was one. Zero, not you at all. Ten, so you.'],
 ['Restless', 'You\'re reading your nephew a bedtime story. You skip two pages to finish faster, and he notices. You had nowhere to be. Zero, not you at all. Ten, so you.'],
 ['Stickler', 'You wrote a message to someone you miss. You\'ve fixed it eleven times. It still isn\'t right. You wrote it in spring. Zero, not you at all. Ten, so you.'],
 ['Victim', 'People from work went out without you. You tell everyone nobody ever asks you. You leave out the last five times you said no. Zero, not you at all. Ten, so you.']]},
{kind:'E', lens:'body', rows:[
 ['Fear', 'You broke the lamp your aunt loved, and hid the pieces. Then you heard her come in. How much did your heart pound? Zero, not one bit. Ten, a whole lot.'],
 ['Anger', 'You got punished for a window another kid broke. You said so, and nobody believed you. How tight did your fists get? Zero, not one bit. Ten, a whole lot.'],
 ['Shame', 'The teams got picked, and you went last. The kid you liked most was the one picking. How hot did your face get? Zero, not one bit. Ten, a whole lot.'],
 ['Disgust', 'They wouldn\'t let you leave the table until you ate the fish. It was cold, and it smelled. How much did your stomach turn? Zero, not one bit. Ten, a whole lot.'],
 ['Apathy', 'You built a tower to show a grown-up, and they didn\'t look up. So you stopped showing them things. How much did you go quiet inside? Zero, not one bit. Ten, a whole lot.'],
 ['Shock', 'One night, they told you the family was moving. Your friends, your room, your school, all gone. How hard did it hit you? Zero, not one bit. Ten, a whole lot.'],
 ['Sad', 'The kid you ate lunch with every day found somebody they liked more. You watched them laughing. How heavy did your chest get? Zero, not one bit. Ten, a whole lot.'],
 ['Surprise', 'The strictest teacher kept you after class. You expected trouble. She said she was proud of you. How much did it surprise you? Zero, not one bit. Ten, a whole lot.'],
 ['Anticipation', 'The person you missed most promised to come on Saturday. You waited at the window. How much did your stomach flutter at every car? Zero, not one bit. Ten, a whole lot.']]}];
/* THE ORDER THEY ARE ASKED IN, by item id. An id stays with its question and
   its clip, so a new order is this list and nothing is renumbered. A row not
   listed is asked after its list. */
const QZ2_ORDER=[
 '2L01','2L02','2L03','2L04','2L19','2L05','2L06','2L12','2L07','2L08','2L14',
 '2L10','2L09','2L11','2L13','2L15','2L18','2L20','2L21','2L16','2L17',
 '2A01','2A02','2A03','2A05','2A04','2A06','2A07','2A08','2A10','2A11','2A12','2A09',
 '2S01','2S02','2S06','2S08','2S04','2S07','2S03','2S05','2S10','2S09',
 '2E01','2E02','2E03','2E04','2E05','2E06','2E07','2E08','2E09'];
/* by id, so a record answered with the childhood nine in still loads if they
   are later left out: the boundary reads the whole table, the page what is asked */
function qz2Items(childhood){
 var out=[];
 QZ2_GROUPS.forEach(function(g){
  if(g.kind==='E'&&!childhood)return;
  g.rows.forEach(function(r,i){ var lines={}; lines[g.lens]=[r[1],r[1]];
   out.push({id:'2'+g.kind+('0'+(i+1)).slice(-2), kind:g.kind, nm:r[0], rev:0, set:2, lens:g.lens, lines:lines});});});
 return out;}
const QZ2_ALL=qz2Items(true);
const QZ2_ITEMS=qz2Items(QZ2_CHILDHOOD);
/* DO THE SABOTEUR ANSWERS WRITE CHARGE, 31 December: not yet. Written into the
   self report (engine/sabseed.js) they become charge, and the app then read a
   body nothing was read on: a saboteur's scene stood above the person's own
   answers on Summary, Orientation printed a lean and the archetypes a figure
   (tests/quizjoin.js holds all three). The answers are kept as readings, so
   true here writes them on the next load and nothing is lost meanwhile. */
const QZ2_SAB_SEEDS=false;
/* the lines of hers that change with the set. Their clips are voice/2_<key>. */
const QZ2_FIXED={
 OPEN_2:'I\'ll put you in a moment. Picture it happening to you, and tell me what you\'d really do.',
 OPEN_3:'Each one has two sides. Zero is all one side. Ten is all the other. Five is a coin flip. Say it, or press it.',
 OPEN_4:'Let\'s warm up. It\'s Monday, and your alarm goes off. Zero, you always get up. Ten, you always hit snooze.',
 B_SAB:'Each one is a habit that once kept you safe. Now it costs you something. The number says how much it is you.'};
/* THE TWO ENDS OF THE DIAL. A law and the warm up write their own into the
   question; the rest share a pair by kind. */
function qz2Ends(kind,text){
 var m=/Zero, you always (.+?)\. Ten, you always (.+?)\.$/.exec(text||'');
 if(m)return [m[1],m[2]].map(function(x){return x.charAt(0).toUpperCase()+x.slice(1);});
 return kind==='E'?['Not one bit','A whole lot']:['Not you at all','So you'];}
/* IS THIS ONE OF THE QUIZ'S OWN FIXED QUESTIONS, word for word. srcVetLine
   (engine/qcheck.js) asks, and only for a caller that says it is the quiz. */
var QZ2_SAID=null;
function qzQuizLine(line){
 if(!QZ2_SAID){ QZ2_SAID={};
  QZ2_ALL.forEach(function(it){QZ2_SAID[it.lines[it.lens][0]]=1;});
  Object.keys(QZ2_FIXED).forEach(function(k){QZ2_SAID[QZ2_FIXED[k]]=1;}); }
 return QZ2_SAID[String(line)]===1;}
/* WHAT THE SUMMARY SAYS BACK FOR THIS SET: the question's own scene and the
   end their number leaned to. Law, scene, held, not held, the moment. */
const QZ2_LIGHT={}, QZ2_ING={};
[
 ['Generosity','When a man on the corner asks for money and all you have is your lunch five, you','usually give it','usually walk past','time someone asked you for money'],
 ['Courage','When two kids are fighting and the small one is losing, you','usually break it up','usually keep walking','fight you walked up on'],
 ['Justice','When a waiter forgets to charge you for two meals, you','usually tell him','usually walk out','time you were charged too little'],
 ['Equanimity','When your uncle calls you lazy at dinner, you','usually let it roll off','usually fire back','time someone put you down in front of others'],
 ['Transparency','When a friend plans a birthday trip that costs more than you have, you','usually say why','usually say you are busy','time money was tight and you were asked along'],
 ['Patience','When your grandmother asks about her phone a fifth time, you','usually go slow','usually snap','time someone needed the same help again'],
 ['Truth','When your friend Jo asks if her shop will work, you','usually tell her','usually say yes','time a friend asked what you really thought'],
 ['Temperance','When you have enough saved and your little girl asks if you will be home for dinner, you','usually go home','usually take the extra shift','time you had to choose between more work and home'],
 ['Non-Harm','When one line about your brother\'s divorce would end the fight, you','usually hold it back','usually say it','fight where you had something sharp to say'],
 ['Presence','When a kid is showing you a drawing and your text lights up, you','usually stay with the kid','usually read it','time your phone pulled at you while someone was with you'],
 ['Responsibility','When your coworker Sam is getting blamed for your mistake, you','usually own it','usually let it ride','mistake of yours that landed on someone else'],
 ['Unity','When your godmother will be alone for the holiday and calling means going first, you','usually call','usually wait for her to call','falling out where someone had to go first'],
 ['Detachment','When the photos of your ex getting married are up, you','usually leave them alone','usually go through them all','time something that was over pulled you back'],
 ['Duty','When your Sunday with your grandfather comes and work has worn you out, you','usually go','usually skip it','promise that was hard to keep'],
 ['Humility','When your teenager has a complaint about how you listen, you','usually ask what you missed','usually give the speech','time someone said you were not listening'],
 ['Forgiveness','When your dad says sorry for missing your graduation, you','usually let it go','usually stay cold','old hurt that someone said sorry for'],
 ['Accountability','When you have looked through the phone of the person you love and found nothing, you','usually tell them','usually keep quiet','secret that was yours to own up to'],
 ['Compassion','When the guy who bullied you is crying alone, you','usually ask what\'s wrong','usually leave him','time someone who hurt you was having a hard time'],
 ['Aesthetic Beauty','When you are late for your mom\'s birthday and only your name is in the card, you','usually stop and write more','usually hand it over','time you rushed something for someone you love'],
 ['Nature','When your oldest friend has a new life and you are the only one who calls, you','usually let it change','usually keep pushing','time something you loved started to change'],
 ['Awareness','When you come home mad and pick a fight over the dishes, you','usually catch yourself','usually keep going','fight that started over something small']
].forEach(function(x){ QZ2_ING[x[0]]=x[4]; QZ2_LIGHT[x[0]]=[x[1]+' '+x[2]+'.', x[1]+' '+x[3]+'.']; });
