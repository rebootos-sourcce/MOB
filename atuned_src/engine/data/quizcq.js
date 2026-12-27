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
   left:['Your boss asks what went wrong, and the honest answer is awkward. When it costs you, how often do you give the honest answer?',
    'Your boss asks what went wrong. When it costs you, how often do you give the honest answer?'],
   right:['Your boss asks what went wrong, and the honest answer is awkward. When nobody would know, how often do you give the honest answer?',
    'Your boss asks what went wrong. When nobody would know, how often do you give the honest answer?'],
   neutral:['Your boss asks what went wrong, and the honest answer is awkward. On an ordinary day, how often do you give the honest answer?',
    'Your boss asks what went wrong. On an ordinary day, how often do you give the honest answer?']}},
 {id:'L02', kind:'L', nm:'Transparency', rev:0, lines:{
   left:['A friend asks how you are, and things are not great. When it costs you, how often do you give the real answer?',
    'A friend asks how you are. When it costs you, how often do you give the real answer?'],
   right:['A friend asks how you are, and things are not great. When nobody would know, how often do you give the real answer?',
    'A friend asks how you are. When nobody would know, how often do you give the real answer?'],
   neutral:['A friend asks how you are, and things are not great. On an ordinary day, how often do you give the real answer?',
    'A friend asks how you are. On an ordinary day, how often do you give the real answer?']}},
 {id:'L03', kind:'L', nm:'Justice', rev:0, lines:{
   left:['A coworker did the work and you got the thanks. When it costs you, how often do you say whose work it was?',
    'You got thanked for a coworker\'s work. When it costs you, how often do you say whose work it was?'],
   right:['A coworker did the work and you got the thanks. When nobody would know, how often do you say whose work it was?',
    'You got thanked for a coworker\'s work. When nobody would know, how often do you say whose work it was?'],
   neutral:['A coworker did the work and you got the thanks. On an ordinary day, how often do you say whose work it was?',
    'You got thanked for a coworker\'s work. On an ordinary day, how often do you say whose work it was?']}},
 {id:'L04', kind:'L', nm:'Unity', rev:0, lines:{
   left:['A stranger\'s car is stuck in the snow. When it costs you, how often do you stop and help push?',
    'A stranger\'s car is stuck. When it costs you, how often do you stop and help push?'],
   right:['A stranger\'s car is stuck in the snow. When nobody would know, how often do you stop and help push?',
    'A stranger\'s car is stuck. When nobody would know, how often do you stop and help push?'],
   neutral:['A stranger\'s car is stuck in the snow. On an ordinary day, how often do you stop and help push?',
    'A stranger\'s car is stuck. On an ordinary day, how often do you stop and help push?']}},
 {id:'L05', kind:'L', nm:'Awareness', rev:0, lines:{
   left:['You\'re up late, scrolling on your phone. When it costs you, how often do you put the phone down?',
    'You\'re up late on your phone. When it costs you, how often do you put the phone down?'],
   right:['You\'re up late, scrolling on your phone. When nobody would know, how often do you put the phone down?',
    'You\'re up late on your phone. When nobody would know, how often do you put the phone down?'],
   neutral:['You\'re up late, scrolling on your phone. On an ordinary day, how often do you put the phone down?',
    'You\'re up late on your phone. On an ordinary day, how often do you put the phone down?']}},
 {id:'L06', kind:'L', nm:'Nature', rev:0, lines:{
   left:['Rain wrecks the plans you made for the day. When it costs you, how often do you go with it?',
    'Rain wrecks your plans. When it costs you, how often do you go with it?'],
   right:['Rain wrecks the plans you made for the day. When nobody would know, how often do you go with it?',
    'Rain wrecks your plans. When nobody would know, how often do you go with it?'],
   neutral:['Rain wrecks the plans you made for the day. On an ordinary day, how often do you go with it?',
    'Rain wrecks your plans. On an ordinary day, how often do you go with it?']}},
 {id:'L07', kind:'L', nm:'Presence', rev:0, lines:{
   left:['A friend is telling you something hard, and your phone keeps buzzing. When it costs you, how often do you stay with them, phone down?',
    'A friend is telling you something hard. When it costs you, how often do you stay with them, phone down?'],
   right:['A friend is telling you something hard, and your phone keeps buzzing. When nobody would know, how often do you stay with them, phone down?',
    'A friend is telling you something hard. When nobody would know, how often do you stay with them, phone down?'],
   neutral:['A friend is telling you something hard, and your phone keeps buzzing. On an ordinary day, how often do you stay with them, phone down?',
    'A friend is telling you something hard. On an ordinary day, how often do you stay with them, phone down?']}},
 {id:'L08', kind:'L', nm:'Humility', rev:1, lines:{
   left:['You\'re sure you\'re right in an argument. When it costs you, how often do you dig in without checking?',
    'You\'re sure you\'re right. When it costs you, how often do you dig in without checking?'],
   right:['You\'re sure you\'re right in an argument. When nobody would know, how often do you dig in without checking?',
    'You\'re sure you\'re right. When nobody would know, how often do you dig in without checking?'],
   neutral:['You\'re sure you\'re right in an argument. On an ordinary day, how often do you dig in without checking?',
    'You\'re sure you\'re right. On an ordinary day, how often do you dig in without checking?']}},
 {id:'L09', kind:'L', nm:'Equanimity', rev:0, lines:{
   left:['Someone cuts you off in traffic. When it costs you, how often do you shrug it off?',
    'Someone cuts you off in traffic. When it costs you, how often do you shrug it off?'],
   right:['Someone cuts you off in traffic. When nobody would know, how often do you shrug it off?',
    'Someone cuts you off in traffic. When nobody would know, how often do you shrug it off?'],
   neutral:['Someone cuts you off in traffic. On an ordinary day, how often do you shrug it off?',
    'Someone cuts you off in traffic. On an ordinary day, how often do you shrug it off?']}},
 {id:'L10', kind:'L', nm:'Compassion', rev:0, lines:{
   left:['Someone you don\'t like is having a rough week. When it costs you, how often do you show them some kindness?',
    'Someone you don\'t like has a rough week. When it costs you, how often do you show them some kindness?'],
   right:['Someone you don\'t like is having a rough week. When nobody would know, how often do you show them some kindness?',
    'Someone you don\'t like has a rough week. When nobody would know, how often do you show them some kindness?'],
   neutral:['Someone you don\'t like is having a rough week. On an ordinary day, how often do you show them some kindness?',
    'Someone you don\'t like has a rough week. On an ordinary day, how often do you show them some kindness?']}},
 {id:'L11', kind:'L', nm:'Forgiveness', rev:0, lines:{
   left:['Someone lets you down. When it costs you, how often do you put it down overnight?',
    'Someone lets you down. When it costs you, how often do you put it down overnight?'],
   right:['Someone lets you down. When nobody would know, how often do you put it down overnight?',
    'Someone lets you down. When nobody would know, how often do you put it down overnight?'],
   neutral:['Someone lets you down. On an ordinary day, how often do you put it down overnight?',
    'Someone lets you down. On an ordinary day, how often do you put it down overnight?']}},
 {id:'L12', kind:'L', nm:'Generosity', rev:0, lines:{
   left:['Someone on the street asks you for a few dollars. When it costs you, how often do you give it?',
    'Someone asks you for a few dollars. When it costs you, how often do you give it?'],
   right:['Someone on the street asks you for a few dollars. When nobody would know, how often do you give it?',
    'Someone asks you for a few dollars. When nobody would know, how often do you give it?'],
   neutral:['Someone on the street asks you for a few dollars. On an ordinary day, how often do you give it?',
    'Someone asks you for a few dollars. On an ordinary day, how often do you give it?']}},
 {id:'L13', kind:'L', nm:'Aesthetic Beauty', rev:0, lines:{
   left:['A job is finished, but it isn\'t done well. When it costs you, how often do you do it over properly?',
    'A job is done, but not well. When it costs you, how often do you do it over properly?'],
   right:['A job is finished, but it isn\'t done well. When nobody would know, how often do you do it over properly?',
    'A job is done, but not well. When nobody would know, how often do you do it over properly?'],
   neutral:['A job is finished, but it isn\'t done well. On an ordinary day, how often do you do it over properly?',
    'A job is done, but not well. On an ordinary day, how often do you do it over properly?']}},
 {id:'L14', kind:'L', nm:'Courage', rev:0, lines:{
   left:['There\'s a hard talk that is overdue. When it costs you, how often do you start it yourself?',
    'A hard talk is overdue. When it costs you, how often do you start it yourself?'],
   right:['There\'s a hard talk that is overdue. When nobody would know, how often do you start it yourself?',
    'A hard talk is overdue. When nobody would know, how often do you start it yourself?'],
   neutral:['There\'s a hard talk that is overdue. On an ordinary day, how often do you start it yourself?',
    'A hard talk is overdue. On an ordinary day, how often do you start it yourself?']}},
 {id:'L15', kind:'L', nm:'Duty', rev:0, lines:{
   left:['Two kids are fighting on the sidewalk. When it costs you, how often do you step in and break it up?',
    'Two kids are fighting. When it costs you, how often do you step in and break it up?'],
   right:['Two kids are fighting on the sidewalk. When nobody would know, how often do you step in and break it up?',
    'Two kids are fighting. When nobody would know, how often do you step in and break it up?'],
   neutral:['Two kids are fighting on the sidewalk. On an ordinary day, how often do you step in and break it up?',
    'Two kids are fighting. On an ordinary day, how often do you step in and break it up?']}},
 {id:'L16', kind:'L', nm:'Responsibility', rev:0, lines:{
   left:['A project at work failed, and part of it was yours. When it costs you, how often do you own your part?',
    'A project failed, partly yours. When it costs you, how often do you own your part?'],
   right:['A project at work failed, and part of it was yours. When nobody would know, how often do you own your part?',
    'A project failed, partly yours. When nobody would know, how often do you own your part?'],
   neutral:['A project at work failed, and part of it was yours. On an ordinary day, how often do you own your part?',
    'A project failed, partly yours. On an ordinary day, how often do you own your part?']}},
 {id:'L17', kind:'L', nm:'Accountability', rev:0, lines:{
   left:['You made a mistake at work. When it costs you, how often do you tell someone about it?',
    'You made a mistake at work. When it costs you, how often do you tell someone about it?'],
   right:['You made a mistake at work. When nobody would know, how often do you tell someone about it?',
    'You made a mistake at work. When nobody would know, how often do you tell someone about it?'],
   neutral:['You made a mistake at work. On an ordinary day, how often do you tell someone about it?',
    'You made a mistake at work. On an ordinary day, how often do you tell someone about it?']}},
 {id:'L18', kind:'L', nm:'Temperance', rev:1, lines:{
   left:['Your plate is clean and there\'s more on the stove. When it costs you, how often do you go back for seconds?',
    'Your plate is clean. When it costs you, how often do you go back for seconds?'],
   right:['Your plate is clean and there\'s more on the stove. When nobody would know, how often do you go back for seconds?',
    'Your plate is clean. When nobody would know, how often do you go back for seconds?'],
   neutral:['Your plate is clean and there\'s more on the stove. On an ordinary day, how often do you go back for seconds?',
    'Your plate is clean. On an ordinary day, how often do you go back for seconds?']}},
 {id:'L19', kind:'L', nm:'Detachment', rev:1, lines:{
   left:['You worked hard on something and it went the other way. When it costs you, how often do you lie awake that night?',
    'It went the other way. When it costs you, how often do you lie awake that night?'],
   right:['You worked hard on something and it went the other way. When nobody would know, how often do you lie awake that night?',
    'It went the other way. When nobody would know, how often do you lie awake that night?'],
   neutral:['You worked hard on something and it went the other way. On an ordinary day, how often do you lie awake that night?',
    'It went the other way. On an ordinary day, how often do you lie awake that night?']}},
 {id:'L20', kind:'L', nm:'Non-Harm', rev:1, lines:{
   left:['Cutting a corner would save you time, and someone else would pay for it. When it costs you, how often do you cut the corner?',
    'A shortcut would cost someone else. When it costs you, how often do you cut the corner?'],
   right:['Cutting a corner would save you time, and someone else would pay for it. When nobody would know, how often do you cut the corner?',
    'A shortcut would cost someone else. When nobody would know, how often do you cut the corner?'],
   neutral:['Cutting a corner would save you time, and someone else would pay for it. On an ordinary day, how often do you cut the corner?',
    'A shortcut would cost someone else. On an ordinary day, how often do you cut the corner?']}},
 {id:'L21', kind:'L', nm:'Patience', rev:0, lines:{
   left:['The line at the shop barely moves. When it costs you, how often do you wait without a fuss?',
    'The line barely moves. When it costs you, how often do you wait without a fuss?'],
   right:['The line at the shop barely moves. When nobody would know, how often do you wait without a fuss?',
    'The line barely moves. When nobody would know, how often do you wait without a fuss?'],
   neutral:['The line at the shop barely moves. On an ordinary day, how often do you wait without a fuss?',
    'The line barely moves. On an ordinary day, how often do you wait without a fuss?']}},
 {id:'A01', kind:'A', nm:'Warrior', rev:0, lines:{
   left:['When it costs you, you act first and sort it out after. How like you is that?',
    'When it costs you, you act first, sort it out after. How like you is that?'],
   right:['When nobody would know, you act first and sort it out after. How like you is that?',
    'When nobody would know, you act first, sort it out after. How like you is that?'],
   neutral:['On an ordinary day, you act first and sort it out after. How like you is that?',
    'On an ordinary day, you act first, sort it out after. How like you is that?']}},
 {id:'A02', kind:'A', nm:'Sage', rev:0, lines:{
   left:['When it costs you, you hold off until you\'ve worked out what\'s true. How like you is that?',
    'When it costs you, you work out what\'s true first. How like you is that?'],
   right:['When nobody would know, you hold off until you\'ve worked out what\'s true. How like you is that?',
    'When nobody would know, you work out what\'s true first. How like you is that?'],
   neutral:['On an ordinary day, you hold off until you\'ve worked out what\'s true. How like you is that?',
    'On an ordinary day, you work out what\'s true first. How like you is that?']}},
 {id:'A03', kind:'A', nm:'Rebel', rev:0, lines:{
   left:['When it costs you, you push back on a rule you didn\'t pick. How like you is that?',
    'When it costs you, you push back on a rule. How like you is that?'],
   right:['When nobody would know, you push back on a rule you didn\'t pick. How like you is that?',
    'When nobody would know, you push back on a rule. How like you is that?'],
   neutral:['On an ordinary day, you push back on a rule you didn\'t pick. How like you is that?',
    'On an ordinary day, you push back on a rule. How like you is that?']}},
 {id:'A04', kind:'A', nm:'Caregiver', rev:0, lines:{
   left:['When it costs you, you drop your own plans to help someone. How like you is that?',
    'When it costs you, you drop your plans to help. How like you is that?'],
   right:['When nobody would know, you drop your own plans to help someone. How like you is that?',
    'When nobody would know, you drop your plans to help. How like you is that?'],
   neutral:['On an ordinary day, you drop your own plans to help someone. How like you is that?',
    'On an ordinary day, you drop your plans to help. How like you is that?']}},
 {id:'A05', kind:'A', nm:'Creator', rev:0, lines:{
   left:['When it costs you, you build the thing that\'s missing yourself. How like you is that?',
    'When it costs you, you build what\'s missing. How like you is that?'],
   right:['When nobody would know, you build the thing that\'s missing yourself. How like you is that?',
    'When nobody would know, you build what\'s missing. How like you is that?'],
   neutral:['On an ordinary day, you build the thing that\'s missing yourself. How like you is that?',
    'On an ordinary day, you build what\'s missing. How like you is that?']}},
 {id:'A06', kind:'A', nm:'Magician', rev:0, lines:{
   left:['When it costs you, you change the setup so the problem stops coming back. How like you is that?',
    'When it costs you, you change the setup. How like you is that?'],
   right:['When nobody would know, you change the setup so the problem stops coming back. How like you is that?',
    'When nobody would know, you change the setup. How like you is that?'],
   neutral:['On an ordinary day, you change the setup so the problem stops coming back. How like you is that?',
    'On an ordinary day, you change the setup. How like you is that?']}},
 {id:'A07', kind:'A', nm:'Ruler', rev:0, lines:{
   left:['When it costs you, you take charge and set the plan for the group. How like you is that?',
    'When it costs you, you take charge. How like you is that?'],
   right:['When nobody would know, you take charge and set the plan for the group. How like you is that?',
    'When nobody would know, you take charge. How like you is that?'],
   neutral:['On an ordinary day, you take charge and set the plan for the group. How like you is that?',
    'On an ordinary day, you take charge. How like you is that?']}},
 {id:'A08', kind:'A', nm:'Explorer', rev:0, lines:{
   left:['When it costs you, you leave the known path to see what\'s past it. How like you is that?',
    'When it costs you, you leave the known path. How like you is that?'],
   right:['When nobody would know, you leave the known path to see what\'s past it. How like you is that?',
    'When nobody would know, you leave the known path. How like you is that?'],
   neutral:['On an ordinary day, you leave the known path to see what\'s past it. How like you is that?',
    'On an ordinary day, you leave the known path. How like you is that?']}},
 {id:'A09', kind:'A', nm:'Lover', rev:0, lines:{
   left:['When it costs you, you move closer to someone and say what\'s real. How like you is that?',
    'When it costs you, you move closer and say what\'s real. How like you is that?'],
   right:['When nobody would know, you move closer to someone and say what\'s real. How like you is that?',
    'When nobody would know, you move closer and say what\'s real. How like you is that?'],
   neutral:['On an ordinary day, you move closer to someone and say what\'s real. How like you is that?',
    'On an ordinary day, you move closer and say what\'s real. How like you is that?']}},
 {id:'A10', kind:'A', nm:'Jester', rev:0, lines:{
   left:['When it costs you, you crack a joke when the room goes quiet. How like you is that?',
    'When it costs you, you crack a joke in a quiet room. How like you is that?'],
   right:['When nobody would know, you crack a joke when the room goes quiet. How like you is that?',
    'When nobody would know, you crack a joke in a quiet room. How like you is that?'],
   neutral:['On an ordinary day, you crack a joke when the room goes quiet. How like you is that?',
    'On an ordinary day, you crack a joke in a quiet room. How like you is that?']}},
 {id:'A11', kind:'A', nm:'Everyman', rev:0, lines:{
   left:['When it costs you, you go with the group\'s plan to keep everyone together. How like you is that?',
    'When it costs you, you go with the group. How like you is that?'],
   right:['When nobody would know, you go with the group\'s plan to keep everyone together. How like you is that?',
    'When nobody would know, you go with the group. How like you is that?'],
   neutral:['On an ordinary day, you go with the group\'s plan to keep everyone together. How like you is that?',
    'On an ordinary day, you go with the group. How like you is that?']}},
 {id:'A12', kind:'A', nm:'Innocent', rev:0, lines:{
   left:['When it costs you, you take what people tell you at their word. How like you is that?',
    'When it costs you, you take people at their word. How like you is that?'],
   right:['When nobody would know, you take what people tell you at their word. How like you is that?',
    'When nobody would know, you take people at their word. How like you is that?'],
   neutral:['On an ordinary day, you take what people tell you at their word. How like you is that?',
    'On an ordinary day, you take people at their word. How like you is that?']}},
 {id:'E01', kind:'E', nm:'Fear', rev:0, lines:{
   body:['As a kid, you get lost in a crowded shop. Picturing it now, how much does your body react?',
    'As a kid, you get lost in a shop. How much does your body react now?'],
   act:['As a kid, you get lost in a crowded shop. Picturing it now, how strong is the pull to do something?',
    'As a kid, you get lost in a shop. How strong is the pull to act now?'],
   stays:['As a kid, you get lost in a crowded shop. Picturing it now, how long does it stay with you?',
    'As a kid, you get lost in a shop. How long does it stay with you now?']}},
 {id:'E02', kind:'E', nm:'Anger', rev:0, lines:{
   body:['As a kid, someone takes your turn and nobody stops them. Picturing it now, how much does your body react?',
    'As a kid, someone takes your turn. How much does your body react now?'],
   act:['As a kid, someone takes your turn and nobody stops them. Picturing it now, how strong is the pull to do something?',
    'As a kid, someone takes your turn. How strong is the pull to act now?'],
   stays:['As a kid, someone takes your turn and nobody stops them. Picturing it now, how long does it stay with you?',
    'As a kid, someone takes your turn. How long does it stay with you now?']}},
 {id:'E03', kind:'E', nm:'Shame', rev:0, lines:{
   body:['As a kid, you get picked last for a team. Picturing it now, how much does your body react?',
    'As a kid, you get picked last. How much does your body react now?'],
   act:['As a kid, you get picked last for a team. Picturing it now, how strong is the pull to do something?',
    'As a kid, you get picked last. How strong is the pull to act now?'],
   stays:['As a kid, you get picked last for a team. Picturing it now, how long does it stay with you?',
    'As a kid, you get picked last. How long does it stay with you now?']}},
 {id:'E04', kind:'E', nm:'Disgust', rev:0, lines:{
   body:['As a kid, you\'re made to eat something that smells wrong. Picturing it now, how much does your body react?',
    'As a kid, you\'re made to eat something gross. How much does your body react now?'],
   act:['As a kid, you\'re made to eat something that smells wrong. Picturing it now, how strong is the pull to do something?',
    'As a kid, you\'re made to eat something gross. How strong is the pull to act now?'],
   stays:['As a kid, you\'re made to eat something that smells wrong. Picturing it now, how long does it stay with you?',
    'As a kid, you\'re made to eat something gross. How long does it stay with you now?']}},
 {id:'E05', kind:'E', nm:'Apathy', rev:0, lines:{
   body:['As a kid, you keep asking for something and nobody answers. Picturing it now, how much does your body react?',
    'As a kid, nobody answers you. How much does your body react now?'],
   act:['As a kid, you keep asking for something and nobody answers. Picturing it now, how strong is the pull to do something?',
    'As a kid, nobody answers you. How strong is the pull to act now?'],
   stays:['As a kid, you keep asking for something and nobody answers. Picturing it now, how long does it stay with you?',
    'As a kid, nobody answers you. How long does it stay with you now?']}},
 {id:'E06', kind:'E', nm:'Shock', rev:0, lines:{
   body:['As a kid, you\'re told you\'re moving to a new town next week. Picturing it now, how much does your body react?',
    'As a kid, you hear you\'re moving next week. How much does your body react now?'],
   act:['As a kid, you\'re told you\'re moving to a new town next week. Picturing it now, how strong is the pull to do something?',
    'As a kid, you hear you\'re moving next week. How strong is the pull to act now?'],
   stays:['As a kid, you\'re told you\'re moving to a new town next week. Picturing it now, how long does it stay with you?',
    'As a kid, you hear you\'re moving next week. How long does it stay with you now?']}},
 {id:'E07', kind:'E', nm:'Sad', rev:0, lines:{
   body:['As a kid, you want the toy in the shop window and the answer is no. Picturing it now, how much does your body react?',
    'As a kid, the answer is no. How much does your body react now?'],
   act:['As a kid, you want the toy in the shop window and the answer is no. Picturing it now, how strong is the pull to do something?',
    'As a kid, the answer is no. How strong is the pull to act now?'],
   stays:['As a kid, you want the toy in the shop window and the answer is no. Picturing it now, how long does it stay with you?',
    'As a kid, the answer is no. How long does it stay with you now?']}},
 {id:'E08', kind:'E', nm:'Surprise', rev:0, lines:{
   body:['As a kid, someone jumps out at you from behind a door. Picturing it now, how much does your body react?',
    'As a kid, someone jumps out at you. How much does your body react now?'],
   act:['As a kid, someone jumps out at you from behind a door. Picturing it now, how strong is the pull to do something?',
    'As a kid, someone jumps out at you. How strong is the pull to act now?'],
   stays:['As a kid, someone jumps out at you from behind a door. Picturing it now, how long does it stay with you?',
    'As a kid, someone jumps out at you. How long does it stay with you now?']}},
 {id:'E09', kind:'E', nm:'Anticipation', rev:0, lines:{
   body:['As a kid, it\'s the night before your birthday. Picturing it now, how much does your body react?',
    'As a kid, it\'s the night before your birthday. How much does your body react now?'],
   act:['As a kid, it\'s the night before your birthday. Picturing it now, how strong is the pull to do something?',
    'As a kid, it\'s the night before your birthday. How strong is the pull to act now?'],
   stays:['As a kid, it\'s the night before your birthday. Picturing it now, how long does it stay with you?',
    'As a kid, it\'s the night before your birthday. How long does it stay with you now?']}}];
/* THE FIXED LINES, by key: the opening, the beats between acts, the
   acknowledgements, the asks for a number again, the close, the two result
   slots and the sign up line. */
/* THE LIGHT SUMMARY, 25 December. His words: "Get your complete summary, and
   see what's running you." Two lines at the end of the spoken questions, one
   law held strongly and one to look at, each a fixed line so it can be
   recorded once. [strong, to look at]. Every line starts "You said", because
   a number they said is all it stands on. qzLight picks; the Summary page
   prints the same lines. */
const QZ_LIGHT={}, QZ_ING={};
[
 ['Truth','you give the honest answer','giving the honest answer'],
 ['Transparency','you tell a friend how you really are','telling a friend how you really are'],
 ['Justice','you say who really did the work','saying who really did the work'],
 ['Unity','you stop to help a stranger who is stuck','stopping to help a stranger who is stuck'],
 ['Awareness','you put the phone down at night','putting the phone down at night'],
 ['Nature','you go with it when rain wrecks your plans','going with it when rain wrecks your plans'],
 ['Presence','you put your phone away when a friend needs you','putting your phone away when a friend needs you'],
 ['Humility','you check you are right before you dig in','checking you are right before you dig in'],
 ['Equanimity','you shrug it off when someone cuts you off','shrugging it off when someone cuts you off'],
 ['Compassion','you are kind to someone you do not like','being kind to someone you do not like'],
 ['Forgiveness','you let it go by the next day when someone lets you down','letting it go by the next day when someone lets you down'],
 ['Generosity','you give a few dollars when someone asks','giving a few dollars when someone asks'],
 ['Aesthetic Beauty','you redo a job until it is done well','redoing a job until it is done well'],
 ['Courage','you start the hard talk yourself','starting the hard talk yourself'],
 ['Duty','you step in when kids are fighting','stepping in when kids are fighting'],
 ['Responsibility','you own your part when a project fails','owning your part when a project fails'],
 ['Accountability','you tell someone when you make a mistake','telling someone when you make a mistake'],
 ['Temperance','you stop at one plate','stopping at one plate'],
 ['Detachment','you sleep well when your hard work does not pay off','sleeping well when your hard work does not pay off'],
 ['Non-Harm','you do not cut corners when someone else would pay for it','not cutting corners when someone else would pay for it'],
 ['Patience','you wait in a slow line without a fuss','waiting in a slow line without a fuss']
].forEach(function(x){ QZ_ING[x[0]]=x[2]; QZ_LIGHT[x[0]]=['You said '+x[1]+', most of the time.','You said '+x[2]+' comes less often. That one is worth a look.']; });
const QZ_LIGHT_SAY={
 FLAT:'You gave every one the same number, so nothing stands out yet.',
 MID:'Your numbers sit close to the middle, so nothing stands out yet.',
 NONE:'There are not enough answers yet to say anything true.',
 ACCOUNT:'This isn\'t in your profile yet. Create an account and I\'ll add it, so we can keep going from here.',
 MORE:'Get your complete summary, and see what\'s running you.'};
const QZ_FIXED={
 /* ONE LINE, 26 December, over the four things of the day before: "It needs to
    be as frictionless as possible. We're not trying to like bombard people
    with a lot of text." */
 OPEN:'I\'m SeaQ. I\'ll ask, you give me a number. Say it or press it.',
 OPEN_WHY:'About five minutes.',
 /* said before the microphone opens */
 MIC:'If you speak, your browser may send the sound to the company that makes it. We keep only your number.',
 /* Refine CQ, where our own ears listen too. The owner, 27 December: "Change
    the sentence." */
 MIC_EARS:'If you speak, your voice goes through our server to ElevenLabs, which turns it into text. Your browser\'s maker may hear it too. We keep only your number.',
 MIC_NO:'Press your number.',
 ASK_TWO:'I heard two numbers. Which one?',
 ASK_RANGE:'Zero to ten.',
 OPEN_BACK:'Picking up where you left off.',
 PAUSE:'Paused. Pick up when you like.',
 B_LAWS:'First, what you do when it counts. Zero means never. Ten means always.',
 B_HALF:'That\'s about half.',
 B_ARCH:'Now, who you lean toward. Zero is not me. Ten is me.',
 B_EMO:'Last nine, from when you were a kid. Zero is nothing. Ten is a lot.',
 B_EMO2:'From when you were a kid. Zero is no pull. Ten is a strong pull.',
 B_EMO3:'From when you were a kid. Zero is gone at once. Ten is it stays all day.',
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
 K_Fear:'Your biggest number as a kid was getting lost in the shop.',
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
function qzItemById(id){
 for(var i=0;i<QZ_ITEMS.length;i++)if(QZ_ITEMS[i].id===id)return QZ_ITEMS[i];
 return null;}
