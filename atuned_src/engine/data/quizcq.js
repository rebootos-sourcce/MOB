/* QUIZ V3, THE 42 AS BUILT, 21 December (QUIZ_V3_SPEC_FINAL, slice A1). Every
   line the quiz says or shows, one place, so a wording change is a diff here
   and a hash change on the item (qzVer) rather than an edit hunted across
   pages. L01 to L21 are the laws, A01 to A12 the archetypes, E01 to E09 the
   emotions. Each item carries one scene and every lens variant of it, on
   screen and spoken, keyed by the lens keys engine/intakemore.js owns: left
   (it costs you), right (nobody would know), neutral (an ordinary day) for
   laws and archetypes, body, act and stays for emotions. rev is 1 for the
   four reversed laws (Humility, Temperance, Detachment, Non-Harm): a high
   number there is the cost side, so the score reverses it. nm is the name the
   product already uses, for the alias table to keep honest when one changes.

   EVERY LINE HERE PASSED THE SOURCE AI LINE CHECK on the talk kind, read by
   tests/quizcq.js on every build of the engine (BUILD-engine.sh), which holds
   a line that fails it and proves the check can fail first, on a known held
   line, before it trusts a pass. A line is not edited here without that run.
   Generated once from the reviewed set; edit by hand from here on. */
const QZ_ITEMS=[
 {id:'L01', kind:'L', nm:'Truth', rev:0, lines:{
   left:['Your boss asks what went wrong, and the true answer is awkward. Saying it could look pretty bad. How often do you tell it straight?',
    'Your boss asks what went wrong. The truth looks bad. How often do you tell it straight?'],
   right:['Your boss asks what went wrong, and the true answer is awkward. No one else could ever check your story... How often do you tell it straight?',
    'Your boss asks what went wrong. No one could ever check. How often do you tell it straight?'],
   neutral:['Your boss asks what went wrong, and the true answer is awkward. You\'re both holding coffee by the printer. How often do you tell it straight?',
    'Your boss asks what went wrong. You\'re both holding coffee. How often do you tell it straight?']}},
 {id:'L02', kind:'L', nm:'Transparency', rev:0, lines:{
   left:['A friend asks how you are, and it\'s been rough. You\'re late, and the truth takes a while. How often do you say how you really are?',
    'A friend asks how you\'ve been. You\'re already running late. How often do you say how you really are?'],
   right:['A friend asks how you are, and it\'s been rough. A quick thumbs-up would fool them. How often do you say how you really are?',
    'A friend asks how you\'ve been. A thumbs-up would fool them. How often do you say how you really are?'],
   neutral:['A friend asks how you are, and it\'s been rough. You\'re both waiting for the same bus. How often do you say how you really are?',
    'A friend asks how you\'ve been. You\'re both at the bus stop. How often do you say how you really are?']}},
 {id:'L03', kind:'L', nm:'Justice', rev:0, lines:{
   left:['You\'re getting thanked for something a coworker actually did. Speaking up means losing the gold star. How often do you say it was them?',
    'You got your coworker\'s thank-you. You\'d lose the gold star. How often do you say it was them?'],
   right:['You\'re getting thanked for something a coworker actually did. They\'re off today and won\'t ever hear. How often do you say it was them?',
    'You got your coworker\'s thank-you. They\'ll never hear about it. How often do you say it was them?'],
   neutral:['You\'re getting thanked for something a coworker actually did. The whole team\'s there, eating bagels. How often do you say it was them?',
    'You got your coworker\'s thank-you. The team\'s eating bagels. How often do you say it was them?']}},
 {id:'L04', kind:'L', nm:'Unity', rev:0, lines:{
   left:['You see a stranger\'s car spinning its wheels in the snow. Helping means running late. How often do you stop and push?',
    'You see a stranger\'s car stuck. Helping means running late. How often do you stop and push?'],
   right:['You see a stranger\'s car spinning its wheels in the snow. No one else is around to see you pass. How often do you stop and push?',
    'You see a stranger\'s car stuck. No one would see you pass. How often do you stop and push?'],
   neutral:['You see a stranger\'s car spinning its wheels in the snow. You\'re walking home with a bag of groceries. How often do you stop and push?',
    'You see a stranger\'s car stuck. You\'ve got your groceries. How often do you stop and push?']}},
 {id:'L05', kind:'L', nm:'Awareness', rev:0, lines:{
   left:['It\'s late, you\'re in bed, and your phone\'s still going. Stopping now means missing the good part. How often do you put it down?',
    'You\'re up late on your phone. You\'d miss the good part. How often do you put it down?'],
   right:['It\'s late, you\'re in bed, and your phone\'s still going. Everyone else is asleep and none the wiser... How often do you put it down?',
    'You\'re up late on your phone. Everyone else is asleep. How often do you put it down?'],
   neutral:['It\'s late, you\'re in bed, and your phone\'s still going. Your charger\'s plugged in right by the pillow. How often do you put it down?',
    'You\'re up late on your phone. Your charger\'s by the pillow. How often do you put it down?']}},
 {id:'L06', kind:'L', nm:'Nature', rev:0, lines:{
   left:['You had the whole day planned, and then it pours. You already paid for the tickets. How often do you just go with it?',
    'Your plans just got rained out. You already paid. How often do you just go with it?'],
   right:['You had the whole day planned, and then it pours. Nobody\'s around to see you sulk... How often do you just go with it?',
    'Your plans just got rained out. Nobody would see you sulk. How often do you just go with it?'],
   neutral:['You had the whole day planned, and then it pours. Your shoes were already on by the door. How often do you just go with it?',
    'Your plans just got rained out. Your shoes were already on. How often do you just go with it?']}},
 {id:'L07', kind:'L', nm:'Presence', rev:0, lines:{
   left:['Your friend\'s telling you something hard, and your phone keeps buzzing. Those buzzes could be plans you\'re missing. How often does your phone stay down?',
    'Your friend\'s opening up, phone buzzing. You might miss some plans. How often does your phone stay down?'],
   right:['Your friend\'s telling you something hard, and your phone keeps buzzing. They\'re looking away and wouldn\'t catch you peeking. How often does your phone stay down?',
    'Your friend\'s opening up, phone buzzing. They wouldn\'t catch you peeking. How often does your phone stay down?'],
   neutral:['Your friend\'s telling you something hard, and your phone keeps buzzing. You\'re both on the couch with a bag of chips. How often does your phone stay down?',
    'Your friend\'s opening up, phone buzzing. You\'ve got chips on the couch. How often does your phone stay down?']}},
 {id:'L08', kind:'L', nm:'Humility', rev:1, lines:{
   left:['You\'re mid-argument and sure you\'re right. Being wrong here would be pretty awkward. How often do you dig in without checking?',
    'You\'re sure you\'re right. Being wrong would sting. How often do you dig in without checking?'],
   right:['You\'re mid-argument and totally sure you\'re right. Nobody else is around to fact-check you. How often do you dig in without checking?',
    'You\'re sure you\'re right. Nobody can fact-check you. How often do you dig in without checking?'],
   neutral:['You\'re mid-argument and totally sure you\'re right. It\'s about who left the milk out. How often do you dig in without checking?',
    'You\'re sure you\'re right. It\'s about the milk. How often do you dig in without checking?']}},
 {id:'L09', kind:'L', nm:'Equanimity', rev:0, lines:{
   left:['You\'re on the road, and someone swerves right in front of you. Now you\'re stuck behind them and running late. How often do you shrug it off?',
    'Someone cuts you off in traffic. Now you\'re running late. How often do you shrug it off?'],
   right:['You\'re on the road, and someone swerves right in front of you. The windows are up, so nobody would hear a thing. How often do you shrug it off?',
    'Someone cuts you off in traffic. Nobody would hear you yell. How often do you shrug it off?'],
   neutral:['You\'re on the road, and someone swerves right in front of you. Your favorite song\'s on. How often do you shrug it off?',
    'Someone cuts you off in traffic. Your song\'s on. How often do you shrug it off?']}},
 {id:'L10', kind:'L', nm:'Compassion', rev:0, lines:{
   left:['Someone you can\'t stand at work is having a rough week. Being nice would eat up your lunch break. How often are you kind to them?',
    'Your least favorite person is having a bad week. Kindness costs your lunch break. How often are you kind to them?'],
   right:['Someone you can\'t stand at work is having a rough week. It could stay a secret. How often are you kind to them?',
    'Your least favorite person is having a bad week. It could stay secret. How often are you kind to them?'],
   neutral:['Someone you can\'t stand at work is having a rough week. You\'re both filling water bottles at the sink. How often are you kind to them?',
    'Your least favorite person is having a bad week. You\'re both at the sink. How often are you kind to them?']}},
 {id:'L11', kind:'L', nm:'Forgiveness', rev:0, lines:{
   left:['Your friend promised to show up... and didn\'t. So now the whole job is yours. How often are you cool with them by tomorrow?',
    'Your friend really lets you down. Now the whole job is yours. How often are you cool with them by tomorrow?'],
   right:['Your friend promised to show up... and didn\'t. They have no clue you even noticed. How often are you cool with them by tomorrow?',
    'Your friend really lets you down. They don\'t know you noticed. How often are you cool with them by tomorrow?'],
   neutral:['Your friend promised to show up... and didn\'t. Your snacks are already out on the table. How often are you cool with them by tomorrow?',
    'Your friend really lets you down. Your snacks are out. How often are you cool with them by tomorrow?']}},
 {id:'L12', kind:'L', nm:'Generosity', rev:0, lines:{
   left:['As you leave a shop, a stranger asks for a few bucks. It\'s the money you saved for a treat. How often do you hand it over?',
    'A stranger asks you for a few bucks. It\'s your treat money. How often do you hand it over?'],
   right:['As you leave a shop, a stranger asks for a few bucks. No one you know is anywhere nearby. How often do you hand it over?',
    'A stranger asks you for a few bucks. No one you know is around. How often do you hand it over?'],
   neutral:['As you leave a shop, a stranger asks for a few bucks. There\'s change in your hand from buying gum. How often do you hand it over?',
    'A stranger asks you for a few bucks. You\'ve got gum change. How often do you hand it over?']}},
 {id:'L13', kind:'L', nm:'Aesthetic Beauty', rev:0, lines:{
   left:['You just finished a job, and honestly... it\'s kind of sloppy. Redoing it means giving up your evening. How often do you do it over?',
    'You finished, but it\'s sloppy. Redoing it eats your evening. How often do you do it over?'],
   right:['You just finished a job, and honestly, it\'s kind of sloppy. No one would ever spot the sloppy bits. How often do you do it over?',
    'You finished, but it\'s sloppy. No one would ever notice. How often do you do it over?'],
   neutral:['You just finished a job, and honestly, it\'s kind of sloppy. Your jacket\'s on the chair and the radio\'s on. How often do you do it over?',
    'You finished, but it\'s sloppy. Your radio\'s still on. How often do you do it over?']}},
 {id:'L14', kind:'L', nm:'Courage', rev:0, lines:{
   left:['You\'ve got an awkward talk you keep putting off. Bringing it up could make things weird for a while. How often do you start it?',
    'You owe someone a hard talk. It could get weird. How often do you start it?'],
   right:['You\'ve got an awkward talk you keep putting off. If you skip it... no one will ever know. How often do you start it?',
    'You owe someone a hard talk. Skip it and no one knows. How often do you start it?'],
   neutral:['You\'ve got an awkward talk you keep putting off. They\'re right there, making a sandwich. How often do you start it?',
    'You owe someone a hard talk. They\'re making a sandwich. How often do you start it?']}},
 {id:'L15', kind:'L', nm:'Duty', rev:0, lines:{
   left:['You spot two little kids going at it on the sidewalk. Stopping means missing your bus. How often do you step in?',
    'You see two kids fighting. Stopping means missing your bus. How often do you step in?'],
   right:['You spot two little kids going at it on the sidewalk. There\'s no one else around to see what you do. How often do you step in?',
    'You see two kids fighting. No one else is watching. How often do you step in?'],
   neutral:['You spot two little kids going at it on the sidewalk. You\'ve got the dog on a leash. How often do you step in?',
    'You see two kids fighting. You\'ve got the dog with you. How often do you step in?']}},
 {id:'L16', kind:'L', nm:'Responsibility', rev:0, lines:{
   left:['Your team project flops, and part of that is on you. Saying so could cost you the next big one. How often do you say which part was yours?',
    'Your project flopped, partly you. It could cost you. How often do you say which part was yours?'],
   right:['Your team project flops, and part of that is on you. Nobody can tell which part was whose. How often do you say which part was yours?',
    'Your project flopped, partly you. Nobody can tell who did what. How often do you say which part was yours?'],
   neutral:['Your team project flops, and part of that is on you. Everyone\'s at the table with their laptops open. How often do you say which part was yours?',
    'Your project flopped, partly you. Laptops are open around you. How often do you say which part was yours?']}},
 {id:'L17', kind:'L', nm:'Accountability', rev:0, lines:{
   left:['You\'re at work and you realize you messed something up. Telling someone means staying late to fix it. How often do you tell someone?',
    'You just goofed at work. Telling means staying late. How often do you tell someone?'],
   right:['You\'re at work and you realize you messed something up. You could quietly patch it and no one would know. How often do you tell someone?',
    'You just goofed at work. No one would ever know. How often do you tell someone?'],
   neutral:['You\'re at work and you realize you messed something up. Your half a sandwich is sitting by the keyboard. How often do you tell someone?',
    'You just goofed at work. Your sandwich is right there. How often do you tell someone?']}},
 {id:'L18', kind:'L', nm:'Temperance', rev:1, lines:{
   left:['You clean your plate, and there\'s plenty more on the stove. Those leftovers were going to be tomorrow\'s lunch. How often do you go back for seconds?',
    'Your plate\'s clean, pot\'s still full. That\'s tomorrow\'s lunch. How often do you go back for seconds?'],
   right:['You clean your plate, and there\'s plenty more on the stove. Everyone\'s left the kitchen... How often do you go back for seconds?',
    'Your plate\'s clean, pot\'s still full. The kitchen\'s all yours. How often do you go back for seconds?'],
   neutral:['You clean your plate, and there\'s plenty more on the stove. Your cousin\'s telling a story across the table. How often do you go back for seconds?',
    'Your plate\'s clean, pot\'s still full. Your cousin\'s still talking. How often do you go back for seconds?']}},
 {id:'L19', kind:'L', nm:'Detachment', rev:1, lines:{
   left:['You gave something your all, and it still didn\'t go your way. There\'s a super early alarm tomorrow. How often do you lie awake thinking about it?',
    'Your hard work didn\'t pay off. The alarm\'s set super early. How often do you lie awake thinking about it?'],
   right:['You gave something your all, and it still didn\'t go your way. To everyone else, you seem totally fine. How often do you lie awake thinking about it?',
    'Your hard work didn\'t pay off. It doesn\'t show one bit. How often do you lie awake thinking about it?'],
   neutral:['You gave something your all, and it still didn\'t go your way. Your pajamas are on and the lamp\'s off. How often do you lie awake thinking about it?',
    'Your hard work didn\'t pay off. Your lamp\'s off. How often do you lie awake thinking about it?']}},
 {id:'L20', kind:'L', nm:'Non-Harm', rev:1, lines:{
   left:['You\'re behind at work and could skip a step. The next person gets stuck, and doing it right means no lunch. How often do you skip it?',
    'You could skip a step at work. Someone else gets stuck, but you\'d get lunch. How often do you skip it?'],
   right:['You\'re behind at work and could skip a step. The next person gets stuck, and nobody would trace it to you. How often do you skip it?',
    'You could skip a step at work. Someone else gets stuck, and nobody would know. How often do you skip it?'],
   neutral:['You\'re behind at work and could skip a step. The next person gets stuck, while your coffee goes cold. How often do you skip it?',
    'You could skip a step at work. Someone else gets stuck with it. How often do you skip it?']}},
 {id:'L21', kind:'L', nm:'Patience', rev:0, lines:{
   left:['You\'re in a checkout line that\'s barely crawling. Your ice cream is melting. How often do you wait without a fuss?',
    'You\'re stuck in a slow line. Your ice cream\'s melting. How often do you wait without a fuss?'],
   right:['You\'re in a checkout line that\'s barely crawling. You don\'t know a soul in there. How often do you wait without a fuss?',
    'You\'re stuck in a slow line. You don\'t know a soul. How often do you wait without a fuss?'],
   neutral:['You\'re in a checkout line that\'s barely crawling. You\'re holding milk and a box of cereal. How often do you wait without a fuss?',
    'You\'re stuck in a slow line. You\'re holding the milk. How often do you wait without a fuss?']}},
 {id:'A01', kind:'A', nm:'Warrior', rev:0, lines:{
   left:['Your group chat blows up because someone needs help. Jumping in could eat your night. How much is it like you to jump in first, think later?',
    'Your group chat has an emergency. It could eat your night. How much is it like you to jump in first, think later?'],
   right:['Your group chat blows up because someone needs help. Nobody would know you helped. How much is it like you to jump in first, think later?',
    'Your group chat has an emergency. No one would know it was you. How much is it like you to jump in first, think later?'],
   neutral:['Your group chat blows up because someone needs help. It\'s about who\'s got a ride to practice. How much is it like you to jump in first, think later?',
    'Your group chat has an emergency. Someone needs a ride. How much is it like you to jump in first, think later?']}},
 {id:'A02', kind:'A', nm:'Sage', rev:0, lines:{
   left:['You hear a wild story about someone you know. Waiting means missing your turn to weigh in. How much is it like you to check first?',
    'You hear some juicy news. Waiting costs you your say. How much is it like you to check first?'],
   right:['You hear a wild story about someone you know. Nobody would know if you just believed it. How much is it like you to check first?',
    'You hear some juicy news. Nobody\'s checking on you. How much is it like you to check first?'],
   neutral:['You hear a wild story about someone you know. Your friend\'s telling it over a plate of fries. How much is it like you to check first?',
    'You hear some juicy news. It comes with fries. How much is it like you to check first?']}},
 {id:'A03', kind:'A', nm:'Rebel', rev:0, lines:{
   left:['You run into a rule that makes zero sense to you. Pushing back could get you on someone\'s bad side. How much is pushing back on it like you?',
    'You hit a silly rule. Pushing back could cost you. How much is pushing back on it like you?'],
   right:['You run into a rule that makes zero sense to you. You could quietly break it and never get caught. How much is pushing back on it like you?',
    'You hit a silly rule. You\'d never get caught. How much is pushing back on it like you?'],
   neutral:['You run into a rule that makes zero sense to you. The sign\'s taped up right by the door. How much is pushing back on it like you?',
    'You hit a silly rule. There\'s a sign by the door. How much is pushing back on it like you?']}},
 {id:'A04', kind:'A', nm:'Caregiver', rev:0, lines:{
   left:['You\'ve got plans, and then a friend texts that they need a hand. Going means missing something you really wanted. How much is dropping your plans like you?',
    'Your friend needs a hand. You\'d miss something fun. How much is dropping your plans like you?'],
   right:['You\'ve got plans, and then a friend texts that they need a hand. No one would hear that you skipped it. How much is dropping your plans like you?',
    'Your friend needs a hand. No one else would know. How much is dropping your plans like you?'],
   neutral:['You\'ve got plans, and then a friend texts that they need a hand. Your plan was laundry and a show. How much is dropping your plans like you?',
    'Your friend needs a hand. Your plan was laundry. How much is dropping your plans like you?']}},
 {id:'A05', kind:'A', nm:'Creator', rev:0, lines:{
   left:['You wish something existed, and it just doesn\'t. Making it would eat your whole weekend. How much is building it yourself like you?',
    'You need a thing nobody\'s made. It\'d eat your weekend. How much is building it yourself like you?'],
   right:['You wish something existed, and it just doesn\'t. You might never show it to anyone. How much is building it yourself like you?',
    'You need a thing nobody\'s made. No one would ever see it. How much is building it yourself like you?'],
   neutral:['You wish something existed, and it just doesn\'t. You\'re standing there with your hands full. How much is building it yourself like you?',
    'You need a thing nobody\'s made. Your hands are full. How much is building it yourself like you?']}},
 {id:'A06', kind:'A', nm:'Magician', rev:0, lines:{
   left:['At your place, the same problem keeps popping up. Really fixing it would take up your Saturday. How much is changing the whole setup like you?',
    'Your same old problem is back. The real fix takes all Saturday. How much is changing the whole setup like you?'],
   right:['At your place, the same problem keeps popping up. No one would ever know you fixed it. How much is changing the whole setup like you?',
    'Your same old problem is back. No one would know it was you. How much is changing the whole setup like you?'],
   neutral:['At your place, the same problem keeps popping up. You\'ve got a toothbrush in your mouth when it happens. How much is changing the whole setup like you?',
    'Your same old problem is back. You\'re holding a toothbrush. How much is changing the whole setup like you?']}},
 {id:'A07', kind:'A', nm:'Ruler', rev:0, lines:{
   left:['You\'re with a group, and nobody can decide what to do. If your plan flops, they\'ll blame you. How much is taking charge like you?',
    'Your group can\'t decide anything. A flop would be on you. How much is taking charge like you?'],
   right:['You\'re with a group, and nobody can decide what to do. You could steer it so smoothly nobody notices. How much is taking charge like you?',
    'Your group can\'t decide anything. You could steer it secretly. How much is taking charge like you?'],
   neutral:['You\'re with a group, and nobody can decide what to do. Your friends are sitting on the curb with their phones. How much is taking charge like you?',
    'Your group can\'t decide anything. Everyone\'s on their phones. How much is taking charge like you?']}},
 {id:'A08', kind:'A', nm:'Explorer', rev:0, lines:{
   left:['You know your way home, but one street is brand new to you. Trying it might mean running late. How much is taking the new way like you?',
    'You spot a street you\'ve never tried. It might mean running late. How much is taking the new way like you?'],
   right:['You know your way home, but one street is brand new to you. Nobody would know which way you went. How much is taking the new way like you?',
    'You spot a street you\'ve never tried. Nobody would ever know. How much is taking the new way like you?'],
   neutral:['You know your way home, but one street is brand new to you. You\'ve got your headphones on. How much is taking the new way like you?',
    'You spot a street you\'ve never tried. Your headphones are on. How much is taking the new way like you?']}},
 {id:'A09', kind:'A', nm:'Lover', rev:0, lines:{
   left:['You really care about someone, and you haven\'t said it lately. Saying it could get super awkward. How much is telling them like you?',
    'Your favorite person\'s right there. It could get awkward. How much is telling them like you?'],
   right:['You really care about someone, and you haven\'t said it lately. It\'d stay just between you two. How much is telling them like you?',
    'Your favorite person\'s right there. It\'d stay between you two. How much is telling them like you?'],
   neutral:['You really care about someone, and you haven\'t said it lately. They\'re right next to you, folding towels. How much is telling them like you?',
    'Your favorite person\'s right there. They\'re folding towels. How much is telling them like you?']}},
 {id:'A10', kind:'A', nm:'Jester', rev:0, lines:{
   left:['You\'re in a room that\'s gone painfully quiet. If the joke flops, that\'s on you. How much is cracking a joke like you?',
    'Your whole table just went quiet. A flop would sting. How much is cracking a joke like you?'],
   right:['You\'re in a room that\'s gone painfully quiet. Only one sleepy person would even hear it. How much is cracking a joke like you?',
    'Your whole table just went quiet. Barely anyone would hear. How much is cracking a joke like you?'],
   neutral:['You\'re in a room that\'s gone painfully quiet. Someone\'s stirring coffee, and that\'s the only sound. How much is cracking a joke like you?',
    'Your whole table just went quiet. You can hear a spoon. How much is cracking a joke like you?']}},
 {id:'A11', kind:'A', nm:'Everyman', rev:0, lines:{
   left:['Your friends pick a plan that isn\'t your favorite. Going along means missing what you wanted. How much is going along with them like you?',
    'Your friends pick a so-so plan. You\'d miss your pick. How much is going along with them like you?'],
   right:['Your friends pick a plan that isn\'t your favorite. They\'d never guess you wanted something else. How much is going along with them like you?',
    'Your friends pick a so-so plan. They\'d never guess. How much is going along with them like you?'],
   neutral:['Your friends pick a plan that isn\'t your favorite. Your shoes are on and everyone\'s by the door. How much is going along with them like you?',
    'Your friends pick a so-so plan. Everyone\'s by the door. How much is going along with them like you?']}},
 {id:'A12', kind:'A', nm:'Innocent', rev:0, lines:{
   left:['Someone tells you something, and you could double-check it on your phone. If it\'s wrong, you lose some money. How much is just believing them like you?',
    'You could double-check what someone said. Being wrong costs you money. How much is just believing them like you?'],
   right:['Someone tells you something, and you could double-check it on your phone. Nobody would know whether you looked. How much is just believing them like you?',
    'You could double-check what someone said. Nobody would see you check. How much is just believing them like you?'],
   neutral:['Someone tells you something, and you could double-check it on your phone. Your friend says it while tying a shoe. How much is just believing them like you?',
    'You could double-check what someone said. Your friend\'s tying a shoe. How much is just believing them like you?']}},
 {id:'E01', kind:'E', nm:'Fear', rev:0, lines:{
   body:['As a kid, you got lost for a minute by the cereal aisle. How big did that feel?',
    'As a kid, you got lost in a store. How big did that feel?'],
   act:['As a kid, you got lost for a minute by the cereal aisle. How badly did you want to run and look?',
    'As a kid, you got lost in a store. How badly did you want to run and look?'],
   stays:['As a kid, you got lost for a minute by the cereal aisle. How long did it stick with you?',
    'As a kid, you got lost in a store. How long did it stick with you?']}},
 {id:'E02', kind:'E', nm:'Anger', rev:0, lines:{
   body:['One time when you were little, someone grabbed your turn and got away with it. How mad did you get?',
    'Someone took your turn when you were little. How mad did you get?'],
   act:['One time when you were little, someone grabbed your turn and got away with it. How badly did you want to take it back?',
    'Someone took your turn when you were little. How badly did you want to take it back?'],
   stays:['One time when you were little, someone grabbed your turn and got away with it. How long did you stay mad?',
    'Someone took your turn when you were little. How long did you stay mad?']}},
 {id:'E03', kind:'E', nm:'Shame', rev:0, lines:{
   body:['When you were a kid, the teams got picked... and you went last. How big did that feel?',
    'When you were little, you got picked last. How big did that feel?'],
   act:['When you were a kid, the teams got picked... and you went last. How badly did you want to do something about it?',
    'When you were little, you got picked last. How badly did you want to do something about it?'],
   stays:['When you were a kid, the teams got picked... and you went last. How long did that one hang around?',
    'When you were little, you got picked last. How long did that one hang around?']}},
 {id:'E04', kind:'E', nm:'Disgust', rev:0, lines:{
   body:['At dinner when you were small, something on your plate smelled really weird. How much did it get to you?',
    'Your dinner smelled really weird when you were little. How much did it get to you?'],
   act:['At dinner when you were small, something on your plate smelled really weird. How badly did you want to push it away?',
    'Your dinner smelled really weird when you were little. How badly did you want to push it away?'],
   stays:['At dinner when you were small, something on your plate smelled really weird. How long did that yuck stick around?',
    'Your dinner smelled really weird when you were little. How long did that yuck stick around?']}},
 {id:'E05', kind:'E', nm:'Apathy', rev:0, lines:{
   body:['Little you kept asking for something, and nobody even looked up. How big did that feel?',
    'Little you asked, and nobody answered. How big did that feel?'],
   act:['Little you kept asking for something, and nobody even looked up. How badly did you want to get louder?',
    'Little you asked, and nobody answered. How badly did you want to get louder?'],
   stays:['Little you kept asking for something, and nobody even looked up. How long did it bug you?',
    'Little you asked, and nobody answered. How long did it bug you?']}},
 {id:'E06', kind:'E', nm:'Shock', rev:0, lines:{
   body:['Kid you found out you were all moving to a new town next week. How big was that news?',
    'Kid you found out you were moving. How big was that news?'],
   act:['Kid you found out you were all moving to a new town next week. How badly did you want to do something about it?',
    'Kid you found out you were moving. How badly did you want to do something about it?'],
   stays:['Kid you found out you were all moving to a new town next week. How long did it stay on your mind?',
    'Kid you found out you were moving. How long did it stay on your mind?']}},
 {id:'E07', kind:'E', nm:'Sad', rev:0, lines:{
   body:['Kid you spotted the best toy in the window, and the answer was... no. How big did that no feel?',
    'Kid you wanted a toy. It was a no. How big did that no feel?'],
   act:['Kid you spotted the best toy in the window, and the answer was... no. How badly did you want to keep asking?',
    'Kid you wanted a toy. It was a no. How badly did you want to keep asking?'],
   stays:['Kid you spotted the best toy in the window, and the answer was... no. How long were you bummed?',
    'Kid you wanted a toy. It was a no. How long were you bummed?']}},
 {id:'E08', kind:'E', nm:'Surprise', rev:0, lines:{
   body:['Back when you were small, someone leapt out from behind a door. How big was that jolt?',
    'Back when you were small, someone went boo. How big was that jolt?'],
   act:['Back when you were small, someone leapt out from behind a door. How badly did you want to get them back?',
    'Back when you were small, someone went boo. How badly did you want to get them back?'],
   stays:['Back when you were small, someone leapt out from behind a door. How long until you shook it off?',
    'Back when you were small, someone went boo. How long until you shook it off?']}},
 {id:'E09', kind:'E', nm:'Anticipation', rev:0, lines:{
   body:['You were little and wide awake the night before your birthday. How big was that buzz?',
    'It was your birthday eve, and you were little. How big was that buzz?'],
   act:['You were little and wide awake the night before your birthday. How badly did you want to sneak a peek?',
    'It was your birthday eve, and you were little. How badly did you want to sneak a peek?'],
   stays:['You were little and wide awake the night before your birthday. How long did that buzz keep you up?',
    'It was your birthday eve, and you were little. How long did that buzz keep you up?']}}];
/* THE FIXED LINES, by key: the opening, the beats between acts, the
   acknowledgements, the asks for a number again, the close, the two result
   slots and the sign up line. */
/* THE LIGHT SUMMARY, 25 December. His words: "Get your complete summary, and
   see what's running you." Two lines at the end of the spoken questions, one
   law held strongly and one to look at, off a number they gave. qzLight picks;
   the Summary page prints the same lines.
   SAID BACK PLAINLY, 27 December. Found walking the live site: "You said you
   sleep well when your hard work does not pay off", to a person who was asked
   how often they lie awake, and "You said not cutting corners when someone else
   would pay for it comes less often", which is three negatives in one line. So
   each line is the question's own scene and their own answer to it, in the
   words they were asked with, and a reversed law says the thing they were asked
   about. Each row: law, scene, the line when it is held, the line when it is
   not, and the moment to tell SeaQ about. */
const QZ_LIGHT={}, QZ_ING={};
[
 ['Truth','When your boss asks what went wrong, you','usually tell it straight','tell it straight less than half the time','time your boss asked what went wrong'],
 ['Transparency','When a friend asks how you have been, you','usually say how you really are','say how you really are less than half the time','time a friend asked how you were'],
 ['Justice','When you get thanked for a coworker\'s work, you','usually say it was them','say it was them less than half the time','time you got thanked for work someone else did'],
 ['Unity','When a stranger\'s car is stuck, you','usually stop and push','stop and push less than half the time','time a stranger needed a push'],
 ['Awareness','When you are up late on your phone, you','usually put it down','put it down less than half the time','night you stayed up on your phone'],
 ['Nature','When rain wrecks your plans, you','usually just go with it','just go with it less than half the time','time rain wrecked your plans'],
 ['Presence','When a friend opens up and your phone buzzes, your phone','usually stays down','stays down less than half the time','time your phone buzzed while a friend was opening up'],
 ['Humility','When you are sure you are right, you','usually check before you dig in','usually dig in without checking','time you were sure you were right'],
 ['Equanimity','When someone cuts you off in traffic, you','usually shrug it off','shrug it off less than half the time','time someone cut you off in traffic'],
 ['Compassion','When someone you dislike has a bad week, you','are usually kind to them','are kind to them less than half the time','time someone you dislike had a bad week'],
 ['Forgiveness','When a friend really lets you down, you','are usually cool with them by the next day','are cool with them by the next day less than half the time','time a friend let you down'],
 ['Generosity','When a stranger asks you for a few dollars, you','usually hand it over','hand it over less than half the time','time a stranger asked you for money'],
 ['Aesthetic Beauty','When a job comes out sloppy, you','usually do it over','do it over less than half the time','job you finished that came out sloppy'],
 ['Courage','When you owe someone a hard talk, you','usually start it','start it less than half the time','hard talk you have been putting off'],
 ['Duty','When you see two kids fighting, you','usually step in','step in less than half the time','time you saw two kids fighting'],
 ['Responsibility','When a project flops and some of it is yours, you','usually say which part','say which part less than half the time','project that flopped, partly on you'],
 ['Accountability','When you goof at work, you','usually tell someone','tell someone less than half the time','goof you made at work'],
 ['Temperance','When your plate is clean and the pot is still full, you','seldom go back for seconds','usually go back for seconds','meal where there was plenty left in the pot'],
 ['Detachment','After hard work comes to nothing, you','seldom lie awake over it','usually lie awake over it','time your hard work came to nothing'],
 ['Non-Harm','When skipping a step at work would stick someone else with it, you','seldom skip it','usually skip it','time you could have skipped a step at work'],
 ['Patience','When you are stuck in a slow line, you','usually wait without a fuss','wait without a fuss less than half the time','time you were stuck in a slow line']
].forEach(function(x){ QZ_ING[x[0]]=x[4]; QZ_LIGHT[x[0]]=[x[1]+' '+x[2]+'.', x[1]+' '+x[3]+'.']; });
const QZ_LIGHT_SAY={
 FLAT:'You gave every one the same number, so nothing stands out yet.',
 MID:'Your numbers sit close to the middle, so nothing stands out yet.',
 NONE:'There are not enough answers yet to say anything true.',
 ACCOUNT:'This isn\'t in your profile yet. Create an account and I\'ll add it, so we can keep going from here.',
 MORE:'Get your complete summary, and see what\'s running you.'};
const QZ_FIXED={
 /* THE HELLO, 27 December, the owner: the quiz shot words at him "before
    greeting me, before getting me onboarded". Five lines, one at a time, then
    the questions. OPEN_4 is a practice one, never scored or saved. */
 OPEN_1:'Hey, I\'m SeaQ. Glad you\'re here.',
 OPEN_2:'I\'ll tell you some small moments, the kind that happen in a normal week. You tell me how often you\'d do the thing.',
 OPEN_3:'Zero is never. Ten is every single time. Say it, or press it.',
 OPEN_4:'Let\'s warm up. It\'s Monday... your alarm goes off, and you hit snooze. How often is that you?',
 OPEN_5:'Good. Now the real ones. There\'s no right number... just yours.',
 WARM_LOW:'Up and at \'em, mostly. Your snooze button barely knows you.',
 WARM_MIDDLE:'So some Mondays you win, and some Mondays the pillow does.',
 WARM_HIGH:'Ha... you and that snooze button go way back.',
 REACT_1:'Mm. Okay.',
 REACT_2:'Got it.',
 REACT_3:'Huh. Okay.',
 REACT_4:'Fair.',
 REACT_5:'I\'m with you.',
 REACT_6:'Yep, heard you.',
 /* said before the microphone opens */
 MIC:'If you speak, your browser may send the sound to the company that makes it. We keep only your number.',
 /* Refine CQ, where our own ears listen too. The owner, 27 December: "Change
    the sentence." */
 MIC_EARS:'If you speak, your voice goes through our server to ElevenLabs, which turns it into text. Your browser\'s maker may hear it too. We keep only your number.',
 MIC_NO:'Press your number.',
 ASK_TWO:'I heard two numbers. Which one?',
 ASK_RANGE:'Zero to ten.',
 OPEN_BACK:'Hey, you\'re back. We\'ll pick up right where you left off.',
 PAUSE:'Paused. Pick up when you like.',
 B_LAWS:'Here we go: stuff from a normal week. Zero is never, ten is every single time.',
 B_HALF:'That\'s about half.',
 B_ARCH:'Now, a different kind of question. Zero is not me at all. Ten is so me.',
 B_EMO:'Back to when you were a kid. Zero is not one bit, ten is a whole lot.',
 B_EMO2:'Back to kid you. This time zero means you\'d have just sat there, ten means you really wanted to act.',
 B_EMO3:'Same kid, new question: how long. Zero is gone in a blink, ten is all day.',
 ACK1:'Got it.',
 ACK2:'Okay.',
 ACK3:'Mm, okay.',
 ASK_NUM:'What number would that be?',
 ASK_ROUGH:'A rough number is fine.',
 ASK_SHORT:'Just the number is fine.',
 ASK_PAIR:'Seven or eight?',
 ASK_CONF:'Seven, right?',
 CLOSE:'That\'s a starting shape, not a verdict.',
 CQ_UNP:'Round one of three. It can read about three points either way.',
 R1_COST:'You gave your highest numbers to the questions where it cost you.',
 R1_UNSEEN:'You gave your highest numbers to the questions where nobody would know.',
 R1_ORD:'You gave your highest numbers to the questions about an ordinary day.',
 K_Fear:'Your biggest number as a kid was getting lost by the cereal aisle.',
 K_Anger:'Your biggest number as a kid was someone taking your turn.',
 K_Shame:'Your biggest number as a kid was getting picked last.',
 K_Disgust:'Your biggest number as a kid was the food that smelled wrong.',
 K_Apathy:'Your biggest number as a kid was asking and nobody answering.',
 K_Shock:'Your biggest number as a kid was hearing you were moving.',
 K_Sad:'Your biggest number as a kid was the toy in the window.',
 K_Surprise:'Your biggest number as a kid was someone jumping out at you.',
 K_Anticipation:'Your biggest number as a kid was the night before your birthday.',
 R2_Warrior:'You leaned toward the one who acts first and sorts it out after. Sound like you?',
 R2_Sage:'You leaned toward the one who works out what\'s true first. Sound like you?',
 R2_Rebel:'You leaned toward the one who pushes back on a rule they didn\'t pick. Sound like you?',
 R2_Caregiver:'You leaned toward the one who drops their plans to help. Sound like you?',
 R2_Creator:'You leaned toward the one who builds what\'s missing. Sound like you?',
 R2_Magician:'You leaned toward the one who changes the setup so the problem stops. Sound like you?',
 R2_Ruler:'You leaned toward the one who takes charge and sets the plan. Sound like you?',
 R2_Explorer:'You leaned toward the one who leaves the known path. Sound like you?',
 R2_Lover:'You leaned toward the one who moves closer and says what\'s real. Sound like you?',
 R2_Jester:'You leaned toward the one who cracks the joke in a quiet room. Sound like you?',
 R2_Everyman:'You leaned toward the one who goes with the group to keep it together. Sound like you?',
 R2_Innocent:'You leaned toward the one who takes people at their word. Sound like you?',
 R2_NONE:'No one way of moving stood out yet.',
 SIGNUP:'Make an account and we\'ll do the next two rounds together, a few a day.',
 R2_OPEN:'Round two, seven today. Same moments, from another side.',
 R3_OPEN:'Round three, seven today. Same moments, from the last side.',
 DAY_DONE:'That\'s today\'s seven.'};
/* AN ITEM'S VERSION, so a reading says which wording it answered. A short
   hash of the rev and every line the item carries, in a fixed order: it moves
   when a word moves or the reversal moves, and for nothing else. FNV-1a over
   the UTF-16 units, eight hex digits, no host call. */
function qzVer(item){
 var lens=Object.keys(item.lines).sort(), s=String(item.rev)+'|'+item.id;
 lens.forEach(function(ln){ s+='|'+ln+'|'+item.lines[ln][0]+'|'+item.lines[ln][1]; });
 var h=0x811c9dc5;
 for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; }
 return ('00000000'+h.toString(16)).slice(-8);}
/* both sets, engine/data/quizcq2.js: their ids never meet */
function qzItemById(id){
 var all=QZ_ITEMS.concat(QZ2_ALL);
 for(var i=0;i<all.length;i++)if(all[i].id===id)return all[i];
 return null;}
