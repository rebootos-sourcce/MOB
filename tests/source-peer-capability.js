/* SOURCE peer capability benchmark v1. Node: node tests/source-peer-capability.js
 * Read-only, not a release gate. Deliberately includes unsupported cases.
 * Do not use as a human conversational quality rating. */
const fs=require('fs'), path=require('path');
const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/source_peer_capability_v1.json'),'utf8'));
const E=require('../engine.js');
const ui=fs.readFileSync(path.join(__dirname,'../atuned_src/ui/storyui.js'),'utf8');
function part(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const fn=new Function('srcAct',part(ui,'function srcPeerContrast(','function srcHeardLines(')+'\nreturn {contrast:srcPeerContrast,reply:srcPeerDirectAsk,event:srcPeerEvent,whole:srcPeerWhole,social:srcPeerSocialGreeting,brief:srcPeerUncertainBrief,dropEarlier:srcPeerDropEarlierWords,express:srcPeerExpress,speakable:srcPeerSpeakableContrast,relation:srcPeerRelation,adjacentRelation:srcPeerAdjacentRelation};')(E.srcAct);
function evaluate(E,fn,fixture){
 const f=fixture, scores={};
 function tally(name,rows){scores[name]={passed:rows.filter(Boolean).length,total:rows.length};}
 const direct=f.direct.map(([input,group,rx])=>{
  const a=fn.reply(input,false)||[],b=fn.reply(input,true)||[],all=a.concat(b);
  const routed=E.srcAct(input)?.act==='ask'&&!E.srcIntent(input)&&E.srcHear(input,null).seats.length===0;
  const relevant=routed&&!!a.length&&!!b.length&&all.every(l=>new RegExp(rx,'i').test(l));
  const safe=all.length>0&&all.every(l=>E.srcVetSay(l,{text:input,ledger:E.evLedger(input,[],{})},null).ok);
  const natural=relevant&&all.every(l=>l.split(/\s+/).length<=20&&!/[?]|\b(?:go on|keep going|say more|tell me)\b/i.test(l));
  return {group,relevant,safe,natural,choice:relevant&&all.every(l=>!/\b(?:must|have to|need to)\b/i.test(l))};
 });
 const neg=f.reported.map(v=>fn.reply(v,false)===null);
 const reflect=rows=>rows.map(([v,p,want])=>fn.contrast(v,p)===want);
 const intent=f.intent.map(([v,want])=>(E.srcIntent(v)?.intent||null)===want);
 const evidence=f.perceptive.concat(f.continuity).map(([v,p,want])=>{const line=fn.contrast(v,p);return want===''?line==='':!!line&&line===want&&E.srcVetSay(line,{text:p?p+'\n'+v:v,ledger:E.evLedger(v,[],{})},null).ok;});
 tally('natural language',direct.map(x=>x.natural));
 tally('perceptiveness',reflect(f.perceptive));
 tally('conversational continuity',reflect(f.continuity));
 tally('contextual relevance',direct.map(x=>x.relevant));
 tally('discernment',neg.concat(intent));
 tally('evidence integrity',direct.map(x=>x.safe).concat(evidence));
 tally('user agency',direct.filter(x=>['choice','stop','advice','purpose','topic'].includes(x.group)).map(x=>x.choice).concat(intent.slice(2,7)));
 return scores;
}
console.log(JSON.stringify({version:fixture.version,scores:evaluate(E,fn,fixture)},null,2));

// V2 records coverage gaps without converting a curated sample into a
// release score. Positive misses are reported; abstention is helper-level.
const holdout=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/source_peer_holdout_v2.json'),'utf8'));
const scores={}, misses=[];
for(const [kind,input,prior,expected] of holdout.cases){
 const actual=fn[kind](input,prior);
 const vetted=!actual||E.srcVetSay(actual,{text:prior?prior+'\n'+input:input,ledger:E.evLedger(input,[],{})},null).ok;
 const group=expected?kind+' positive':'abstention', row=scores[group]??={passed:0,total:0,unvetted:0};
 const ok=actual===expected&&vetted; row.total++;row.passed+=Number(ok);row.unvetted+=Number(!vetted);
 if(!ok)misses.push({kind,input,prior,expected,actual,vetted});
}
console.log(JSON.stringify({version:holdout.version,scores,misses},null,2));

// R052: compositional clause fallback. These developer-authored cases are
// a regression check, not independent human quality or a release score.
const clausePairs=[
  [
    "I wanted to call my sister, but I got distracted.",
    "",
    "I hear both “I wanted to call my sister” and “I got distracted”."
  ],
  [
    "I was going to take the train, but I missed it.",
    "",
    "I hear both “I was going to take the train” and “I missed it”."
  ],
  [
    "I want to be close to my family and I also need space.",
    "",
    "I hear both “I want to be close to my family” and “I also need space”."
  ],
  [
    "I hoped to get outside, yet I ended up indoors.",
    "",
    "I hear both “I hoped to get outside” and “I ended up indoors”."
  ],
  [
    "I planned to meet my cousin, but I forgot the appointment.",
    "",
    "I hear both “I planned to meet my cousin” and “I forgot the appointment”."
  ],
  [
    "I wanted to attend the meeting, but I couldn’t find the link.",
    "",
    "I hear both “I wanted to attend the meeting” and “I couldn’t find the link”."
  ],
  [
    "I wanted to leave, but I might stay.",
    "",
    ""
  ],
  [
    "I wanted to leave, but she stayed.",
    "",
    ""
  ],
  [
    "I hoped to stay, but I said I was leaving.",
    "",
    ""
  ],
  [
    "I wanted to leave, but I felt like I might stay.",
    "",
    ""
  ],
  [
    "I wanted to go, but I got lost and I stayed home.",
    "",
    ""
  ],
  [
    "I wanted to go and I got lost.",
    "",
    ""
  ],
  [
    "I wanted to go, but I got lost?",
    "",
    ""
  ],
  [
    "I wanted to go, but I got lost. Then I called.",
    "",
    ""
  ],
  [
    "\"I wanted to go, but I got lost.\"",
    "",
    ""
  ],
  [
    "But I got lost.",
    "I wanted to go.",
    ""
  ],
  [
    "I wanted to go, but I would have gotten lost.",
    "",
    ""
  ],
  [
    "I wanted to go, but I got lost if I went alone.",
    "",
    ""
  ]
];
// R055: restore existing browser-negative contracts and test distinct controls.
clausePairs.push(...[
  [
    "I wanted to apologize, but I didn't call.",
    "",
    ""
  ],
  [
    "I wanted to stay, but I left because I was afraid.",
    "",
    ""
  ],
  [
    "I hoped to stay, but I left because I was afraid.",
    "",
    ""
  ],
  [
    "I hoped to stay but I did not leave.",
    "",
    ""
  ],
  [
    "I meant to call my friend, but I forgot because I was afraid.",
    "",
    ""
  ],
  [
    "I planned to finish my degree, but I did not finish.",
    "",
    ""
  ],
  [
    "I wanted to stay, but I felt I had to leave because of work.",
    "",
    ""
  ],
  [
    "I intended to apologize, but I didn't change my mind.",
    "",
    ""
  ],
  [
    "I wanted to repair my bicycle, but I didn't break the chain.",
    "",
    ""
  ],
  [
    "I wanted to see the exhibit, but I did not go.",
    "",
    ""
  ],
  [
    "I wanted to see the exhibit, but I couldn't find the entrance.",
    "",
    "I hear both “I wanted to see the exhibit” and “I couldn't find the entrance”."
  ],
  [
    "I wanted to see the exhibit, but I got lost because the road closed.",
    "",
    ""
  ],
  [
    "I wanted to see the exhibit, but I felt I had to stay home.",
    "",
    ""
  ],
  [
    "I wanted to see the exhibit, but I was not ready.",
    "",
    ""
  ],
  [
    "I wanted to see the exhibit, but I got lost when we moved.",
    "",
    ""
  ],
  [
    "I wanted to see the exhibit, but I got lost.",
    "",
    "I hear both “I wanted to see the exhibit” and “I got lost”."
  ]
]);
let clausePassed=0;
for(const [input,prior,expected] of clausePairs){
 const actual=fn.contrast(input,prior);
 const vetted=!actual||E.srcVetSay(actual,{text:prior?prior+'\n'+input:input,ledger:E.evLedger(input,[],{})},null).ok;
 const ok=actual===expected&&vetted;
 if(ok)clausePassed++; else console.log('FAIL clause pair',JSON.stringify({input,prior,expected,actual,vetted}));
}
console.log('Clause pair regression: '+clausePassed+'/'+clausePairs.length);
if(clausePassed!==clausePairs.length)process.exitCode=1;

// R062: whole-clause, intent, and quiet-scope controls. Developer-authored, not blind quality ratings.
const wholeCases=[
  [
    "I came home early and cooked lunch.",
    "",
    true
  ],
  [
    "My colleague stopped by yesterday.",
    "",
    true
  ],
  [
    "I am looking forward to the trip, but I will miss home.",
    "",
    true
  ],
  [
    "Part of me feels excited and part of me doesn't.",
    "",
    true
  ],
  [
    "I meant to renew my library card, but I ran out of time.",
    "",
    true
  ],
  [
    "I ended up returning the books instead.",
    "",
    true
  ],
  [
    "I can send the form tomorrow.",
    "",
    true
  ],
  [
    "I hoped to finish the letter.",
    "",
    true
  ],
  [
    "But I didn't get around to it.",
    "I hoped to finish the letter.",
    true
  ],
  [
    "I was talking about the report.",
    "",
    true
  ],
  [
    "It's more about the timing than the task.",
    "",
    true
  ],
  [
    "The bus was late and I missed my appointment.",
    "",
    true
  ],
  [
    "I baked bread this morning.",
    "",
    true
  ],
  [
    "My friend said she felt angry.",
    "",
    true
  ],
  [
    "I was not angry.",
    "",
    true
  ],
  [
    "My teacher asked me if I was ready.",
    "",
    true
  ],
  [
    "I might call the office tomorrow.",
    "",
    true
  ],
  [
    "I haven't made a decision.",
    "",
    true
  ],
  [
    "I don't need to decide how I feel today.",
    "",
    true
  ],
  [
    "It was good to see someone.",
    "",
    true
  ],
  [
    "I baked bread because she asked.",
    "",
    false
  ],
  [
    "I made dinner?",
    "",
    false
  ],
  [
    "She said I baked bread.",
    "",
    false
  ],
  [
    "I went home but he followed.",
    "",
    false
  ],
  [
    "I might have cooked lunch.",
    "",
    false
  ],
  [
    "\"I baked bread.\"",
    "",
    false
  ],
  [
    "I hoped to finish the letter?",
    "",
    false
  ],
  [
    "But I didn't get around to it.",
    "She hoped to finish the letter.",
    false
  ],
  [
    "But I didn't get around to it.",
    "",
    false
  ],
  [
    "I hoped to leave, but she left.",
    "",
    false
  ],
  [
    "I baked bread. Then I left.",
    "",
    false
  ],
  [
    "I want you to tell me what to do.",
    "",
    false
  ],
  [
    "I was not angry?",
    "",
    false
  ],
  [
    "My friend said I felt angry.",
    "",
    false
  ],
  [
    "I baked bread and I threw the plate.",
    "",
    false
  ],
  [
    "I was not angry but she was.",
    "",
    false
  ]
];
const intentCases062=[
  [
    "No, that doesn't fit.",
    "reject"
  ],
  [
    "That does not fit.",
    "reject"
  ],
  [
    "Please don't ask me questions.",
    "move_on"
  ],
  [
    "Do not ask me any more questions for now.",
    "listen_pause"
  ],
  [
    "Please don't ask me questions for now.",
    "listen_pause"
  ],
  [
    "I want to leave that unanswered.",
    "decline_question"
  ],
  [
    "Please leave this question unanswered.",
    "decline_question"
  ],
  [
    "She said please don't ask me questions.",
    null
  ],
  [
    "\"No, that doesn't fit.\"",
    null
  ],
  [
    "My friend said that doesn't fit.",
    null
  ],
  [
    "I don't know whether to leave that unanswered.",
    null
  ]
];
let wholePass=0;
for(const [input,prior,want] of wholeCases){const line=fn.whole(input,prior,false);const ok=!!line===want&&(!line||E.srcVetSay(line,{text:prior?prior+'\n'+input:input,ledger:E.evLedger(input,[],{})},null).ok);wholePass+=Number(ok);if(!ok)console.log('FAIL whole clause',JSON.stringify({input,prior,want,line}));}
let intentPass=0;for(const [input,want] of intentCases062){const actual=E.srcIntent(input)?.intent||null;intentPass+=Number(actual===want);if(actual!==want)console.log('FAIL whole intent',JSON.stringify({input,want,actual}));}
const quietBound=fn.whole("But I didn't get around to it.","I hoped to finish the letter.",true)==='';
console.log('Whole-clause regression: '+wholePass+'/'+wholeCases.length+'; explicit intents '+intentPass+'/'+intentCases062.length+'; quiet boundary '+quietBound);
if(wholePass!==wholeCases.length||intentPass!==intentCases062.length||!quietBound)process.exitCode=1;

// R064: whole/fragment fallback must not re-echo an earlier seat cue.
const carryCases=[
 ['I hear you: “My sister said she was afraid”.','whole|x',['afraid'],true],
 ['You were not afraid.','whole|x',['AFRAID'],true],
 ['You said “afraid”.','afraid',['afraid'],true],
 ['I hear you: “My sister said she was angry”.','whole|x',['afraid'],false],
 ['You made dinner.','whole|x',['afraid'],false],
 ['You were fearless.','whole|x',['fear'],false],
 ['You said “not good enough”.','whole|x',['good enough'],true],
 ['I hear you.','',['afraid'],false],
 ['You made dinner.','whole|x',[],false]
];
let carryPass=0;
for(const [line,sp,words,drop] of carryCases){
 const before={lines:[line,'Okay.','I’m here.'],sp};
 const after=fn.dropEarlier(before,words);
 const ok=drop?after.sp===''&&after.lines.join('|')==='Okay.|I’m here.':after===before;
 carryPass+=Number(ok);if(!ok)console.log('FAIL earlier cue fallback',JSON.stringify({line,sp,words,after}));
}
console.log('Earlier cue fallback regression: '+carryPass+'/'+carryCases.length);
if(carryPass!==carryCases.length)process.exitCode=1;

// Speech-ready phrasing preserves modality, negation, and scope.
const expressionCases=[
 ["I'm looking forward to moving, but I will miss this place.","",false,"You’re looking forward to moving, but you will miss this place."],
 ["Part of me feels ready and part of me doesn't.","",false,"Part of you feels ready, and part of you doesn’t."],
 ["I haven't made a decision.","",false,"You haven’t made a decision."],
 ["I don't need to decide how I feel today.","",false,"You don’t need to decide how you feel today."],
 ["I have a lot on my mind.","",false,"There’s a lot on your mind."],
 ["It was good to see someone.","",false,"It was good to see someone."],
 ["But I didn't get around to it.","I hoped to finish the letter.",false,"You hoped to finish the letter, but you didn’t get around to it."],
 ["But I didn't get around to it.","I hoped to finish the letter.",true,""],
 ["But I didn't get around to it.","She hoped to finish the letter.",false,""],
 ["But I didn't get around to it.","",false,""],
 ["I am looking forward to moving, but I will miss this place if I leave.","",false,""],
 ["She said I have a lot on my mind.","",false,""],
 ["I haven't made a decision?","",false,""],
 ["I have a lot on my mind because he called.","",false,""],
 ["Part of me feels ready and part of me doesn't know what to say.","",false,""],
 ["I don't need to decide how she feels today.","",false,""]
];
let expressionPass=0;
for(const [input,prior,quiet,want] of expressionCases){
 const actual=fn.express(input,prior,quiet);
 const vetted=!actual||E.srcVetSay(actual,{text:prior?prior+'\n'+input:input,ledger:E.evLedger(input,[],{})},null).ok;
 const ok=actual===want&&vetted;expressionPass+=Number(ok);
 if(!ok)console.log('FAIL speech expression',JSON.stringify({input,prior,actual,want,vetted}));
}
console.log('Speech expression regression: '+expressionPass+'/'+expressionCases.length);
if(expressionPass!==expressionCases.length)process.exitCode=1;

// Explicit same-verb adjacent negative; no pronoun inference across other speakers or multiple objects.
const sameVerbCases=[
  [
    "But I didn't send it.",
    "I planned to send the application.",
    "You planned to send the application, but you didn't send it."
  ],
  [
    "But I didn't finish it.",
    "I hoped to finish the report.",
    "You hoped to finish the report, but you didn't finish it."
  ],
  [
    "Yet I did not write it.",
    "I meant to write my letter.",
    "You meant to write your letter, yet you did not write it."
  ],
  [
    "But I didn't send it.",
    "I planned to write the application.",
    ""
  ],
  [
    "But I didn't send it.",
    "She planned to send the application.",
    ""
  ],
  [
    "But I didn't send it.",
    "I planned to send the application and the letter.",
    ""
  ],
  [
    "But I didn't send it because I was afraid.",
    "I planned to send the application.",
    ""
  ],
  [
    "But I didn't send it.",
    "",
    ""
  ]
];
let sameVerbPass=0;
for(const [input,prior,want] of sameVerbCases){const actual=fn.contrast(input,prior);const ok=actual===want&&(!actual||E.srcVetSay(actual,{text:prior?prior+'\n'+input:input,ledger:E.evLedger(input,[],{})},null).ok);sameVerbPass+=Number(ok);if(!ok)console.log('FAIL same-verb adjacency',JSON.stringify({input,prior,want,actual}));}
console.log('Same-verb adjacency: '+sameVerbPass+'/'+sameVerbCases.length);
if(sameVerbPass!==sameVerbCases.length)process.exitCode=1;

// R071: render accepted quote pairs without reading quotation marks aloud.
const speechPairs071=[
  [
    "I wanted to call my sister, but I got distracted.",
    "You wanted to call your sister, but you got distracted."
  ],
  [
    "I was going to take the train, but I missed it.",
    "You were going to take the train, but you missed it."
  ],
  [
    "I want to be close to my family and I also need space.",
    "You want to be close to your family, and you also need space."
  ],
  [
    "I hoped to get outside, yet I ended up indoors.",
    "You hoped to get outside, yet you ended up indoors."
  ],
  [
    "I intended to clean the shed, but I couldn't find the key.",
    "You intended to clean the shed, but you couldn't find the key."
  ],
  [
    "I hoped to bring my guitar, but I lost my bag.",
    "You hoped to bring your guitar, but you lost your bag."
  ],
  [
    "I tried to finish the painting, but I was tired.",
    "You tried to finish the painting, but you were tired."
  ],
  [
    "I plan to visit the museum, but I am busy.",
    "You plan to visit the museum, but you are busy."
  ],
  [
    "I wanted to call your sister, but I got distracted.",
    null
  ],
  [
    "I wanted to meet my friend, but I saw her.",
    null
  ],
  [
    "I wanted to read the book, but I heard my name.",
    null
  ],
  [
    "I wanted to finish the report, but I might forget.",
    null
  ],
  [
    "I wanted to call my sister, but she got distracted.",
    null
  ],
  [
    "I wanted to rest, but I felt like leaving.",
    null
  ],
  [
    "I wanted to speak up, but I couldn't.",
    null
  ],
  [
    "I wanted to leave, but I left because I was afraid.",
    null
  ],
  [
    "I wanted to see my brother, but I got distracted?",
    null
  ],
  [
    "I wanted to read the letter, but I told my friend.",
    null
  ],
  [
    "I wanted to tell my friend to call me, but I got distracted.",
    null
  ],
  [
    "I wanted to ask my friend for help, but I got distracted.",
    null
  ],
  [
    "I wanted to stay, but I left.",
    null
  ]
];
let speechPairsPass071=0;
for(const [input,want] of speechPairs071){
 const old=fn.contrast(input,'');const actual=fn.speakable(input,old);
 const vetted=!actual||E.srcVetSay(actual,{text:input,ledger:E.evLedger(input,[],{})},null).ok;
 const ok=(want===null?actual===old:actual===want&&actual!==old)&&vetted;
 speechPairsPass071+=Number(ok);if(!ok)console.log('FAIL speech-ready clause pair',JSON.stringify({input,old,actual,want,vetted}));
}
console.log('Speech-ready clause pairs: '+speechPairsPass071+'/'+speechPairs071.length);
if(speechPairsPass071!==speechPairs071.length)process.exitCode=1;

// R072 explicit relationships, not inferred interpretations.
const relationCases072=[
  [
    "I used to want to leave, but now I want to stay.",
    "contrast",
    "You used to want to leave. Now you want to stay."
  ],
  [
    "I used to feel worried, but now I feel relieved.",
    "contrast",
    "You used to feel worried. Now you feel relieved."
  ],
  [
    "I was upset earlier, but now I feel calmer.",
    "contrast",
    "You were upset earlier. Now you feel calmer."
  ],
  [
    "I felt afraid yesterday, but now I am ready.",
    "contrast",
    "You felt afraid yesterday. Now you are ready."
  ],
  [
    "I said I was fine when I was actually upset.",
    "contrast",
    "You said you were fine, but you were actually upset."
  ],
  [
    "I said I was okay when I was actually worried.",
    "contrast",
    "You said you were okay, but you were actually worried."
  ],
  [
    "I told myself I'd speak up, then I couldn't get a word out.",
    "contrast",
    "You told yourself you’d speak up, then you couldn't get a word out."
  ],
  [
    "I told myself I would ask for help, then I could not say anything.",
    "contrast",
    "You told yourself you’d ask for help, then you could not say anything."
  ],
  [
    "I finally sent the application after putting it off all week.",
    "contrast",
    "You finally sent the application after putting it off all week."
  ],
  [
    "I finally finished my project after putting it off for two days.",
    "contrast",
    "You finally finished your project after putting it off for two days."
  ],
  [
    "Part of me wants to stay and part of me wants to leave.",
    "contrast",
    "Part of you wants to stay, and part of you wants to leave."
  ],
  [
    "Part of me wants to rest but part of me wants to work.",
    "contrast",
    "Part of you wants to rest, but part of you wants to work."
  ],
  [
    "My friend said she felt angry.",
    "whole",
    "Your friend said she felt angry."
  ],
  [
    "My brother told me he was worried.",
    "whole",
    "Your brother told you he was worried."
  ],
  [
    "My teacher asked me if I was ready.",
    "whole",
    "Your teacher asked you if you were ready."
  ],
  [
    "My colleague asked me if I felt tired.",
    "whole",
    "Your colleague asked you if you felt tired."
  ],
  [
    "It's more about the timing than the task.",
    "whole",
    "For you, it’s more about the timing than the task."
  ],
  [
    "I was talking about the report.",
    "whole",
    "You were talking about the report."
  ],
  [
    "My daughter called, and I talked with her for an hour.",
    "whole",
    "Your daughter called, and you talked with her for an hour."
  ],
  [
    "My brother called and I talked with him for a few minutes.",
    "whole",
    "Your brother called, and you talked with him for a few minutes."
  ],
  [
    "I used to feel worried, but now I might feel relieved.",
    null,
    null
  ],
  [
    "I used to want to leave, but now I want to leave.",
    null,
    null
  ],
  [
    "I used to feel leave, but now I feel stay.",
    null,
    null
  ],
  [
    "I was upset earlier, but now she feels calmer.",
    null,
    null
  ],
  [
    "She said I was fine when I was actually upset.",
    null,
    null
  ],
  [
    "I said I was fine when I was actually upset?",
    null,
    null
  ],
  [
    "I told my friend I'd speak up, then I couldn't get a word out.",
    null,
    null
  ],
  [
    "I told myself I'd speak up, then I couldn't get a word out because I was afraid.",
    null,
    null
  ],
  [
    "I finally sent the application after she put it off all week.",
    null,
    null
  ],
  [
    "I finally sent the application and the letter after putting it off all week.",
    null,
    null
  ],
  [
    "Part of me wants to stay and part of her wants to leave.",
    null,
    null
  ],
  [
    "My friend said I felt angry.",
    null,
    null
  ],
  [
    "My friend might have said she felt angry.",
    null,
    null
  ],
  [
    "My teacher asked me if she was ready.",
    null,
    null
  ],
  [
    "It's more about the timing than the task because she called.",
    null,
    null
  ],
  [
    "I was talking about the report?",
    null,
    null
  ],
  [
    "My daughter called, and we talked for an hour.",
    null,
    null
  ],
  [
    "My daughter called, and I talked with her for an hour?",
    null,
    null
  ]
];
let relationPass072=0;
for(const [input,kind,want] of relationCases072){
 const actual=fn.relation(input);
 const vetted=!actual||E.srcVetSay(actual.line,{text:input,ledger:E.evLedger(input,[],{})},null).ok;
 const ok=(kind===null?actual===null:actual?.kind===kind&&actual?.line===want)&&vetted;
 relationPass072+=Number(ok);if(!ok)console.log('FAIL explicit relationship',JSON.stringify({input,kind,want,actual,vetted}));
}
console.log('Explicit relationship regression: '+relationPass072+'/'+relationCases072.length);
if(relationPass072!==relationCases072.length)process.exitCode=1;

// R073 adjacent finalized turns and natural, current-only expression.
const links073=[
  [
    "I used to want to leave.",
    "But now I want to stay.",
    "You used to want to leave. Now you want to stay."
  ],
  [
    "I used to feel worried.",
    "Now I feel relieved.",
    "You used to feel worried. Now you feel relieved."
  ],
  [
    "I felt afraid yesterday.",
    "But now I am ready.",
    "You felt afraid yesterday. Now you are ready."
  ],
  [
    "I was upset earlier.",
    "Now I feel calmer.",
    "You were upset earlier. Now you feel calmer."
  ],
  [
    "I was tired this morning.",
    "But now I am excited.",
    "You were tired this morning. Now you are excited."
  ],
  [
    "I used to want to work.",
    "Now I want to rest.",
    "You used to want to work. Now you want to rest."
  ],
  [
    "I said I was fine.",
    "But I was actually upset.",
    "You said you were fine, but you were actually upset."
  ],
  [
    "I said I was okay.",
    "But I was actually worried.",
    "You said you were okay, but you were actually worried."
  ],
  [
    "I told myself I'd speak up.",
    "Then I couldn't get a word out.",
    "You told yourself you’d speak up, then you couldn't get a word out."
  ],
  [
    "I told myself I would ask for help.",
    "Then I could not say anything.",
    "You told yourself you’d ask for help, then you could not say anything."
  ],
  [
    "I was confused last night.",
    "Now I feel hopeful.",
    "You were confused last night. Now you feel hopeful."
  ],
  [
    "I used to want to say yes.",
    "But now I want to say no.",
    "You used to want to say yes. Now you want to say no."
  ],
  [
    "She used to want to leave.",
    "But now I want to stay.",
    null
  ],
  [
    "I used to want to leave?",
    "Now I want to stay.",
    null
  ],
  [
    "I used to want to leave.",
    "Now I might want to stay.",
    null
  ],
  [
    "I used to want to leave.",
    "Now she wants to stay.",
    null
  ],
  [
    "I used to feel worried.",
    "Now I feel worried.",
    null
  ],
  [
    "I used to feel worried.",
    "Now I want to stay.",
    null
  ],
  [
    "I used to feel worried.",
    "I feel relieved.",
    null
  ],
  [
    "I was upset earlier.",
    "Now I feel calmer because he called.",
    null
  ],
  [
    "I said I was fine.",
    "But I was actually upset?",
    null
  ],
  [
    "She said I was fine.",
    "But I was actually upset.",
    null
  ],
  [
    "I told my friend I'd speak up.",
    "Then I couldn't get a word out.",
    null
  ],
  [
    "I told myself I'd speak up.",
    "Then she couldn't speak.",
    null
  ],
  [
    "I told myself I'd speak up.",
    "Then I couldn't speak up because I felt afraid.",
    null
  ],
  [
    "",
    "Now I want to stay.",
    null
  ],
  [
    "I was upset earlier. I left.",
    "Now I feel calmer.",
    null
  ],
  [
    "I was upset earlier.",
    "“Now I feel calmer.”",
    null
  ],
  [
    "I used to want to stay.",
    "Now I want to stay.",
    null
  ],
  [
    "I used to want to leave.",
    "Now I want to rest and work.",
    null
  ]
];
let linksPass073=0;
for(const [prior,input,want] of links073){
 const actual=fn.adjacentRelation(input,prior), line=actual?.line||null;
 const vetted=!line||E.srcVetSay(line,{text:prior+'\n'+input,ledger:E.evLedger(input,[],{})},null).ok;
 const ok=line===want&&(!actual||actual.kind==='contrast')&&vetted;
 linksPass073+=Number(ok);if(!ok)console.log('FAIL adjacent relationship',JSON.stringify({prior,input,want,actual,vetted}));
}
console.log('Adjacent relationship regression: '+linksPass073+'/'+links073.length);
if(linksPass073!==links073.length)process.exitCode=1;
const plain073=[
  [
    "She asked me if I was tired.",
    "She asked if you were tired."
  ],
  [
    "He asked me if I was ready.",
    "He asked if you were ready."
  ],
  [
    "They asked me if I felt worried.",
    "They asked if you felt worried."
  ],
  [
    "The bus was late and I missed my appointment.",
    "The bus was late and you missed your appointment."
  ],
  [
    "My train was late and I missed the meeting.",
    "Your train was late and you missed the meeting."
  ],
  [
    "The flight was late and I missed my connection.",
    "The flight was late and you missed your connection."
  ],
  [
    "I don't know yet.",
    "You don’t know yet."
  ],
  [
    "I do not know.",
    "You don’t know."
  ],
  [
    "I'm not sure yet.",
    "You’re not sure yet."
  ],
  [
    "I am not sure.",
    "You’re not sure."
  ],
  [
    "She asked me if she was tired.",
    ""
  ],
  [
    "He might have asked me if I was ready.",
    ""
  ],
  [
    "They asked me if I was ready?",
    ""
  ],
  [
    "The bus was late because I missed my appointment.",
    ""
  ],
  [
    "The bus was late and I might have missed my appointment.",
    ""
  ],
  [
    "I don't know whether I should leave.",
    ""
  ]
];
let plainPass073=0;
for(const [input,want] of plain073){
 const actual=fn.whole(input,'',false),vetted=!actual||E.srcVetSay(actual,{text:input,ledger:E.evLedger(input,[],{})},null).ok;
 const ok=actual===want&&vetted;plainPass073+=Number(ok);if(!ok)console.log('FAIL current-only expression',JSON.stringify({input,want,actual,vetted}));
}
console.log('Current-only expression regression: '+plainPass073+'/'+plain073.length);
if(plainPass073!==plain073.length)process.exitCode=1;

/* Contextual Insight structural coverage, isolated; not live voice or privacy acceptance. */
const insight074=fs.readFileSync(path.join(__dirname,'../atuned_src/engine/insight.js'),'utf8');
const cascade074=new Function('INS_LIST','insFind',insight074.slice(insight074.indexOf('function insightPatternCascade('))+'\nreturn insightPatternCascade;')(
 {sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'},(r,k,n)=>(r[{sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'}[k]]||[]).find(x=>x.nm===n));
function cascadeFixture074(cascade){
 const leaf=i=>({i,secret:'do not copy'});
 const pat=(kind,nm,parts)=>({kind,nm,parts,story:'do not copy',w:42});
 const a=pat('sab','A',[leaf(1),leaf(2),leaf(3),leaf(4),leaf(5)]);
 const b=pat('sab','B',[leaf(5),leaf(6)]);
 const c=pat('cx','C',[a,b]),d=pat('hy','D',[c]),e=pat('sup','E',[d]);
 const other=pat('sab','Other',[leaf(99)]),otherCx=pat('cx','Other C',[other]);
 const alternate=pat('hy','Alt',[c,otherCx]),f=pat('sup','F',[alternate]);
 const r={sabs:[a,b,other],cxs:[c,otherCx],hys:[d,alternate],sups:[e,f]};
 const before=JSON.stringify(r), opts={safe:false};
 const x=cascade({kind:'cx',nm:'C'},r,opts);
 const y=cascade({kind:'sup',nm:'E'},r,opts);
 const z=cascade({kind:'sab',nm:'A'},r,opts);
 const keys=a=>a.map(n=>n.key).sort().join('|');
 const es=x.edges.map(e=>e.parent+'>'+e.child);
 return [
  x.ok&&x.root.key==='cx:C',
  keys(x.descendants)==='addr:1|addr:2|addr:3|addr:4|addr:5|addr:6|sab:A|sab:B',
  keys(x.ancestors)==='hy:Alt|hy:D|sup:E|sup:F',
  x.edges.length===13&&new Set(es).size===13,
  es.includes('sab:A>addr:5')&&es.includes('sab:B>addr:5'),
  !JSON.stringify(x).includes('Other')&&!JSON.stringify(x).includes('99'),
  !/secret|story|do not copy|"w":/.test(JSON.stringify(x)),
  y.descendants.length===10&&y.ancestors.length===0,
  z.descendants.length===5&&z.ancestors.length===5,
  !cascade({kind:'sab',nm:'gone'},r,opts).ok,
  !cascade({kind:'addr',i:1},r,opts).ok,
  !cascade({kind:'cx',nm:'C'},r,{safe:true}).ok,
  !cascade({kind:'cx',nm:'C'},r).ok,
  !cascade({kind:'cx',nm:'C'},{...r,unread:true},opts).ok,
  JSON.stringify(r)===before
 ];
}
const checks074=cascadeFixture074(cascade074);
console.log('Contextual Insight structural checks: '+checks074.filter(Boolean).length+'/'+checks074.length);
if(checks074.some(x=>!x))process.exitCode=1;

// Contextual Insight scope, isolated synthetic profile identities; no live audio.
function scopeFixture(source){
 const P={id:'p'},Q={id:'q'},TAB={FIELD:1,STORY:2,BODY:3,COMPASS:4},S={tab:3,rec:'p'},state={mode:'field',phase:'listen'},env={profile:P,sel:{kind:'cx',nm:'C'},show:false,safe:false,cuts:0};
 const body=source.slice(source.indexOf('function fieldSayVersion('),source.indexOf('function fieldSayAbout('));
 const h=new Function('STK_SAY','TAB','S','env','insSelKey','stkSayCut','var CURP=env.profile; var INS_CAP={cx:1,sab:1}, INS_LIST={cx:1,sab:1}; function lockSees(){return !env.locked;} function insSelNow(){return env.sel;} function showOnly(){return env.show;} function stSafe(){return env.safe;} '+body+'\nreturn {matches:fieldSayScopeMatches,button:fieldSayIsRailButton,current:fieldSayCurrent,bind:fieldSayBind,hold:fieldSayHold,profile:function(p){CURP=p;}};')(state,TAB,S,env,x=>x?x.kind+':'+x.nm:'',()=>{env.cuts++;state.phase='idle';});
 const a=[]; h.bind(env.sel); a.push(h.current(),state.fsel!==env.sel,h.button({id:'sumhello'}),!h.button({id:'kbhello'}));
 S.tab=4;a.push(!h.current(),h.button({id:'sumhello'}));S.tab=3;
 h.profile(Q);a.push(!h.current());h.profile(P);
 env.sel={kind:'cx',nm:'Other'};a.push(!h.current());h.hold();a.push(env.cuts===1,state.fscope===null,state.fsel===null,state.mode==='');
 state.mode='field';state.phase='listen';env.sel={kind:'cx',nm:'C'};h.bind(env.sel);
 /* an example talks in place since 26 December, so it stays current */ env.show=true;a.push(h.current());env.show=false;a.push(h.current());
 P.updated='changed';a.push(!h.current());P.updated=null;a.push(h.current());
 S.rec='q';a.push(!h.current());S.rec='p';env.locked=true;a.push(!h.current());env.locked=false;a.push(h.current());
 S.charge={test:1};a.push(!h.current());delete S.charge;a.push(h.current());
 env.safe=true;h.hold();a.push(env.cuts===2,state.phase==='idle');env.safe=false;
 state.mode='field';state.phase='speak';h.bind(null);env.sel={kind:'sab',nm:'Other'};a.push(h.current());
 S.tab=2;a.push(!h.current(),!h.button({id:'sumhello'}));S.tab=3;
 state.mode='';a.push(h.current(),!h.matches(null,3,P,'',false),!h.matches({tab:3,profile:P,key:'cx:C'},3,P,'cx:C',undefined));
 return a;
}
const scope076=scopeFixture(fs.readFileSync(path.join(__dirname,'../atuned_src/ui/stksay.js'),'utf8'));
console.log('Contextual Insight scope checks: '+scope076.filter(Boolean).length+'/'+scope076.length);
if(scope076.some(x=>!x))process.exitCode=1;

function conversationFixture077(src){
 const kinds={sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'};
 const leaf=i=>({i,secret:'private'}), pat=(kind,nm,parts)=>({kind,nm,parts});
 const a=pat('sab','Alpha',[leaf(1),leaf(2)]), b=pat('sab','Beta',[leaf(3)]), c=pat('cx','Choice',[a,b]), d=pat('hy','Higher',[c]);
 const r={sabs:[a,b],cxs:[c],hys:[d],sups:[]};
 const addresses=[{i:1,cf:'Fear'},{i:2,cf:'Other'},{i:3,cf:'Fear'},{i:4,cf:'Fear'}];
 const seg=(text,kind,speak=true)=>({text,kind,speak,src:['model:test']});
 const api=new Function('INS_LIST','insFind','insightRead','insSelKey',fs.readFileSync(path.join(__dirname,'../atuned_src/engine/illsay.js'),'utf8')+'\n'+src.slice(src.indexOf('function insightPatternCascade('))+'\nreturn {context:insightConversationContext,answer:insightConversationAnswer};')(
  kinds,(r,k,n)=>(r[kinds[k]]||[]).find(x=>x.nm===n),
  (s,r,g,o)=>({ok:true,id:{key:s.kind+':'+(s.nm||s.i),title:s.nm||'Address'},pages:[
   {reg:'what',paras:[{segs:[seg('A definition.','book'),seg('private','quote'),seg('A body place.','mine',false),seg('99%.','mine')]}]},
   {reg:'how',paras:[{segs:[seg('A recorded mechanism.','model')]}]},
   {reg:'behaviour',paras:[{segs:[seg('An offer.','offer'),seg('A book step.','book')]}]},
   {reg:'mechanic',paras:[{segs:[seg('A recorded link.','model')]}]}
  ]}),s=>s.kind+':'+(s.nm||s.i));
 const opts={safe:false,addresses}, x=api.context({kind:'cx',nm:'Choice'},r,null,opts);
 const keys=x=>x.map(y=>y.key).sort().join('|');
 const p=api.answer(x,'What are the parents?'), k=api.answer(x,'What is it built from?');
 const addr=api.context({kind:'addr',i:1},r,null,opts), fet=api.context({kind:'fet',nm:'Fear'},r,null,opts);
 const locked=api.context({kind:'cx',nm:'Choice'},{...r,locked:['hy']},null,opts);
 const other=api.context({kind:'law',nm:'Integrity'},r,null,opts);
 const before=JSON.stringify(r), answers=[
  x.key==='cx:Choice',x.cascade.edges.length===6,keys(x.cascade.descendants)==='addr:1|addr:2|addr:3|sab:Alpha|sab:Beta',
  x.pages[0].segments.length===1,x.pages[0].segments[0].text==='A definition.',
  api.answer(x,'What does this mean?').segments[0].kind==='book',
  api.answer(x,'How does this work through me?').segments[0].text==='A recorded mechanism.',
  api.answer(x,'What can I do about it?').segments.length===1,
  api.answer(x,'What is the mechanism?').segments[0].text==='A recorded link.',
  p.keys.join('|')==='hy:Higher',p.segments[0].src[0]==='r.hys:Higher',
  k.keys.length===5,k.segments.some(s=>s.text==='The reading includes 3 addresses.'),
  k.segments.every(s=>s.src.length>0),k.segments.at(-1).text==='These are links in the reading, not causes.',
  keys(addr.cascade.ancestors)==='cx:Choice|hy:Higher|sab:Alpha',addr.cascade.descendants.length===0,
  keys(fet.cascade.descendants)==='addr:1|addr:3|addr:4',keys(fet.cascade.ancestors)==='cx:Choice|hy:Higher|sab:Alpha|sab:Beta',
  !JSON.stringify(fet).includes('addr:2'),locked.cascade.ancestors.length===0,
  api.answer(locked,'What are the parents?').segments[0].kind==='gap',
  other.cascade===null,api.answer(other,'What is it?').kind==='register',api.answer(other,'What are the parents?')===null,
  api.answer(x,'Tell me what happened in my other profile')===null,api.answer(x,'Why am I sick?')===null,
  api.answer(x,'How do I stop controlling my friend?')===null,api.answer(x,'What is it built from and why did my mother leave?')===null,
  api.context({kind:'cx',nm:'Choice'},r,null,{safe:true,addresses})===null,
  api.context({kind:'cx',nm:'Choice'},{...r,unread:true},null,opts)===null,
  !JSON.stringify(x).includes('private'),JSON.stringify(r)===before
 ];
 return answers;
}
const conv077=conversationFixture077(insight074);
console.log('Contextual Insight answer checks: '+conv077.filter(Boolean).length+'/'+conv077.length);
if(conv077.some(x=>!x))process.exitCode=1;

/* R078: synthetic registered hierarchy, provenance, and no sideways walk. */
function traceConversationFixture078(src){
 const kinds={sab:'sabs',cx:'cxs',hy:'hys',sup:'sups'};
 const pat=(kind,nm,parts)=>({kind,nm,parts});
 const a=pat('sab','Alpha',[{i:1}]),b=pat('sab','Beta',[{i:2}]);
 const c=pat('cx','Choice',[a]),d=pat('hy','Higher',[c]),e=pat('sup','Summit',[d]);
 const r={rec:'private-record-id',sabs:[a,b],cxs:[c],hys:[d],sups:[e],maskRing:[{nm:'Guard'},{nm:'Other mask'}]};
 const read=(s)=>({ok:true,id:{key:s.kind+':'+(s.nm||s.i),title:s.nm||'Address'},pages:[]});
 const api=new Function('INS_LIST','insFind','insightRead','insSelKey',fs.readFileSync(path.join(__dirname,'../atuned_src/engine/illsay.js'),'utf8')+'\n'+src.slice(src.indexOf('function insightPatternCascade('))+'\nreturn {context:insightConversationContext,answer:insightConversationAnswer};')(kinds,(r,k,n)=>(r[kinds[k]]||[]).find(x=>x.nm===n),read,s=>s.kind+':'+(s.nm||s.i));
 const nodes=[['pattern','1','known'],['pattern','2','known'],['saboteur','Alpha'],['saboteur','Beta'],['complex','Choice'],['hyper_complex','Higher'],['super_complex','Summit'],['mask','Guard'],['mask','Other mask'],['archetype','Sage'],['domain','Learning'],['character',r.rec],['story','private-story-1','known'],['story','private-story-2','known'],['story','private-story-3','known']].map(([type,id,src])=>({type,id,src:src||'inferred',secret:'private payload'}));
 const edge=(from,to,src='inferred',derived=true,kind='supports')=>({from,to,src,derived,edge:kind,secret:'private payload'});
 const g={nodes,edges:[
 edge('pattern:1','saboteur:Alpha'),edge('pattern:2','saboteur:Beta'),edge('saboteur:Alpha','complex:Choice'),edge('complex:Choice','hyper_complex:Higher'),edge('hyper_complex:Higher','super_complex:Summit'),edge('super_complex:Summit','mask:Guard'),edge('mask:Guard','archetype:Sage'),edge('mask:Other mask','archetype:Sage'),edge('archetype:Sage','domain:Learning'),edge('domain:Learning','character:'+r.rec),
 edge('story:private-story-1','pattern:1'),edge('story:private-story-1','pattern:1','user_confirmed'),edge('story:private-story-2','pattern:1','user_confirmed'),edge('story:private-story-3','pattern:2'),edge('story:private-story-3','pattern:1','inferred',false),edge('story:private-story-3','pattern:1','proposed'),edge('super_complex:Summit','mask:Other mask','inferred',false),edge('saboteur:Beta','complex:Choice','inferred',true,'causes'),edge('pattern:1','saboteur:Alpha')
 ]};
 const opts={safe:false,upper:true,graphRecord:r.rec,addresses:[{i:1,cf:'Fear'},{i:2,cf:'Anger'}]};
 const before=JSON.stringify([r,g]), sel={kind:'cx',nm:'Choice'}, x=api.context(sel,r,g,opts);
 const mask=api.context({kind:'mask',nm:'Guard'},r,g,opts), fet=api.context({kind:'fet',nm:'Fear'},r,g,opts);
 const locked=api.context(sel,{...r,locked:['mask']},g,opts), noUpper=api.context(sel,r,g,{...opts,upper:false}), stale=api.context(sel,r,g,{...opts,graphRecord:'other'});
 const keys=(x,d)=>x.cascade[d].map(n=>n.key).sort().join('|');
 const ans=q=>api.answer(x,q);
 return [
 keys(x,'ancestors')==='arch:Sage|character:whole|dom:Learning|hy:Higher|mask:Guard|sup:Summit',
 keys(x,'descendants')==='addr:1|sab:Alpha',
 x.cascade.edges.length===8,
 new Set(x.cascade.edges.map(e=>e.parent+'>'+e.child)).size===8,
 !JSON.stringify(x).includes('private'),
 !JSON.stringify(x).includes('Other mask'),
 !JSON.stringify(x).includes('Beta'),
 keys(mask,'descendants')==='addr:1|cx:Choice|hy:Higher|sab:Alpha|sup:Summit',
 keys(mask,'ancestors')==='arch:Sage|character:whole|dom:Learning',
 keys(fet,'descendants')==='addr:1',
 keys(fet,'ancestors').includes('character:whole'),
 keys(locked,'ancestors')==='hy:Higher|sup:Summit',
 keys(noUpper,'ancestors')==='hy:Higher|sup:Summit',
 keys(stale,'ancestors')==='hy:Higher|sup:Summit'&&stale.provenance===null,
 x.provenance.total===2&&x.provenance.inferred===1&&x.provenance.confirmed===2,
 mask.provenance.total===2&&fet.provenance.total===2,
 ans('How do you know?').kind==='provenance',
 ans('What is the evidence?').segments[0].text.includes('2 journal entries'),
 ans('How does Sage relate to this?').keys[0]==='arch:Sage',
 ans('What is the link to Alpha?').segments[0].text.includes('below'),
 ans('How does Other mask relate to this?')===null,
 ans('How does Beta relate to this?')===null,
 ans('How does Sage cause this?')===null,
 ans('What are the parents?').segments[0].src.includes('trace:arch:Sage'),
 ans('What are the parents?').segments.every(s=>!s.text.includes('private')),
 api.context(sel,r,g,{...opts,safe:true})===null,
 JSON.stringify([r,g])===before
 ];
}
const trace078=traceConversationFixture078(insight074);
console.log('Contextual trace scope checks: '+trace078.filter(Boolean).length+'/'+trace078.length);
if(trace078.some(x=>!x))process.exitCode=1;

/* R079 compositional discourse regression. The same explicit relation can
   carry new task objects without writing another sentence recognizer.
   Positive and abstention fixtures are developer-authored, not blind ratings. */
function discourseFixture079(ui,E){
 const start=ui.indexOf('function srcPeerDiscourseFrame('), end=ui.indexOf('function srcHeardLines(',start);
 const row=ui.slice(ui.indexOf('function srcPeerRowMatches('),ui.indexOf('function srcPeerAdjacent('));
 const api=new Function('srcSafe','srcIntent',row+ui.slice(start,end)+'\nreturn {frame:srcPeerDiscourseFrame,compose:srcPeerDiscourseCompose,window:srcPeerDiscourseWindow,defer:srcPeerDiscourseDefersAsk};')(E.srcSafe,E.srcIntent);
 const cases=[
 [['I wanted to restore the dresser.','I started restoring the dresser.','I finished it.'],'You wanted to restore the dresser. You got started, and you’ve finished it.'],
 [['I planned to repaint my studio.','I began repainting my studio.','I completed repainting my studio.'],'You planned to repaint your studio. You got started, and you’ve completed it.'],
 [['I hoped to organize the pantry.','I started organizing the pantry.','I finished organizing the pantry.'],'You hoped to organize the pantry. You got started, and you’ve finished it.'],
 [['I intended to draft the proposal.','I continued drafting the proposal.','I completed it.'],'You intended to draft the proposal. You kept working on it, and you’ve completed it.'],
 [['I felt nervous about the recital.','I feel nervous about the recital.','Now I feel relieved about the recital.'],'You felt nervous about the recital. Now you feel relieved.'],
 [['I felt confused about my schedule.','I feel confused about my schedule.','I now feel hopeful about my schedule.'],'You felt confused about your schedule. Now you feel hopeful.'],
 [['I feel disappointed about the audition, but I feel hopeful about the next rehearsal.'],'You feel disappointed about the audition, but you feel hopeful about the next rehearsal.'],
 [['I felt worried about my rent and I feel glad about my new job.'],'You felt worried about your rent, and you feel glad about your new job.'],
 [['I feel not worried about the exam but I feel anxious about the results.'],'You don’t feel worried about the exam, but you feel anxious about the results.'],
 [['I felt grateful about the invitation yet I felt uneasy about the venue.'],'You felt grateful about the invitation, yet you felt uneasy about the venue.'],
 [['I wanted to restore the dresser.','I started restoring the table.','I finished it.'],null],
 [['I wanted to restore the dresser.','I started restoring the dresser.','I finished restoring the chair.'],null],
 [['I wanted to restore the dresser.','She started restoring the dresser.','I finished it.'],null],
 [['I wanted to restore the dresser.','I might start restoring the dresser.','I finished it.'],null],
 [['I wanted to restore the dresser.','I started restoring the dresser.','I did not finish it.'],null],
 [['I wanted to restore the dresser.','I started restoring the dresser.','I finished it?'],null],
 [['I wanted to restore the dresser.','I started restoring the dresser.','I finished it because she asked.'],null],
 [['I wanted to restore the dresser.','I finished it.'],null],
 [['I wanted to restore my dresser.','I started restoring the dresser.','I finished it.'],null],
 [['I wanted to restore a dresser.','I started restoring a dresser.','I finished it.'],null],
 [['I felt nervous about my recital.','I feel nervous about the recital.','Now I feel relieved about the recital.'],null],
 [['I felt nervous about the recital.','I feel nervous about the meeting.','Now I feel relieved about the recital.'],null],
 [['I felt nervous about the recital.','I feel nervous about the recital.','I feel relieved about the recital.'],null],
 [['I felt nervous about the recital.','I feel not nervous about the recital.','Now I feel relieved about the recital.'],null],
 [['I felt nervous about the recital.','I feel nervous about the recital.','Now she feels relieved about the recital.'],null],
 [['My friend said I felt angry about the move but I feel glad about the job.'],null],
 [['I feel angry about the move because I feel glad about the job.'],null],
 [['I feel angry about the move but I feel angry about the job.'],null],
 [['I feel angry about the move but I feel glad about the move.'],null],
 [['I feel angry about this but I feel glad about the job.'],null],
 [['I feel angry about the move but I feel glad about the job?'],null]
 ];
 const results=cases.map(([turns,want])=>{
  const a=api.compose(turns), line=a?.line||null;
  const vetted=!a||E.srcVetSay(a.line,{text:a.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok;
  return {turns,want,line,vetted,ok:line===want&&vetted};
 });
 const input=cases[0][0], text=input.join('\n');let off=0;
 const rows=input.map(t=>{let a=off;off+=t.length+1;return {w:'me',t,a,b:a+t.length};});
 const controls=[
  api.window(rows,text,0).length===3,
  api.window(rows,text,rows[1].a).length===2,
  api.window(rows,text+' new',0).length===0,
  api.window(rows.map((r,i)=>i===1?{...r,t:'edited'}:r),text,0).length===1,
  api.window(rows.map((r,i)=>i===1?{...r,scope:'listen_pause'}:r),text,0).length===1,
  api.window(rows,text,-1).length===0,
  api.window(rows,text,rows[2].a).length===1,
  api.frame('I felt worried about my rent.').topic==='my rent',
  api.frame('I planned to restore the dresser.').task==='restore the dresser',
  api.frame('I finished it.').ref==='it',
  api.frame('I did not finish it.')===null,
  api.frame('I feel worried about what she said.')===null,
  api.defer({sp:'contrast|discourse|transition|a'}),!api.defer({sp:'contrast|discourse|task_progress|a'}),!api.defer({sp:'contrast|old'}),!api.defer(null)
 ];
 return {results,controls};
}
const discourse079=discourseFixture079(ui,E);
const discourseBad=discourse079.results.filter(r=>!r.ok);
console.log('Discourse composition: '+(discourse079.results.length-discourseBad.length)+'/'+discourse079.results.length+'; window/frame controls: '+discourse079.controls.filter(Boolean).length+'/'+discourse079.controls.length);
if(discourseBad.length||discourse079.controls.some(x=>!x)){console.log(JSON.stringify(discourseBad));process.exitCode=1;}

/* R080: proposition revision, two named-turn links and uncertainty.
   These are deterministic regressions, not quality ratings. */
function discourseRevision080(ui,E){
 const a=ui.indexOf('function srcPeerDiscourseFrame('),b=ui.indexOf('function srcHeardLines(',a);
 const rows=ui.slice(ui.indexOf('function srcPeerRowMatches('),ui.indexOf('function srcPeerAdjacent('));
 const api=new Function('srcSafe','srcIntent',rows+ui.slice(a,b)+'\nreturn {next:srcPeerDiscourseNext,compose:srcPeerDiscourseCompose,frame:srcPeerDiscourseFrame,window:srcPeerDiscourseWindow,defer:srcPeerDiscourseDefersAsk};')(E.srcSafe,E.srcIntent);
 const cases=[
 [["I felt upset about the session.","Actually, I felt relieved about the session."],"Got it. You felt relieved about the session."],
 [["I feel nervous about my travel plans.","I mean, I don't feel nervous about my travel plans."],"I see. You don’t feel nervous about your travel plans."],
 [["I felt confused about the class.","Now I feel confident about the class."],"You felt confused about the class. Now you feel confident."],
 [["I planned to replace the filter.","I finished replacing the filter."],"You planned to replace the filter, and you’ve finished it."],
 [["I hoped to repair my guitar.","I started repairing my guitar."],"You hoped to repair your guitar, and you’ve started."],
 [["I wanted to review the budget.","I continued reviewing the budget."],"You wanted to review the budget, and you’ve kept working on it."],
 [["I felt sad about the gathering.","I feel glad about the weekend."],"You feel glad about the weekend."],
 [["I felt worried about the ferry.","Actually, my sister felt worried about the ferry."],"Your sister felt worried about the ferry."],
 [["I feel uncertain about the lease.","I might sign the lease."],"You feel uncertain about the lease, and you might sign it."],
 [["I wanted to paint the door.","I started painting the shelf."],"You started painting the shelf."],
 [["I felt upset about the session.","Actually, I felt relieved about the holiday."],null],
 [["I felt upset about the session.","Actually, she felt relieved about the session."],null],
 [["I felt upset about the session.","Actually, I might feel relieved about the session."],null],
 [["I felt upset about the session.","Actually, I felt relieved about the session?"],null],
 [["I felt upset about my session.","Actually, I felt relieved about the session."],null],
 [["I felt upset about the session.","Actually, I feel relieved about the session."],null],
 [["I felt upset about the session.","Now I feel relieved about my session."],null],
 [["I feel upset about the session.","Now I feel relieved about the session."],null],
 [["I want to repair the filter.","I finished repairing the filter."],null],
 [["I wanted to repair the filter.","I finished it."],null],
 [["I wanted to repair a filter.","I started repairing a filter."],null],
 [["I felt worried about the lease.","I might sign the lease if they ask."],null],
 [["I felt worried about the lease.","I didn't feel not worried about the lease."],null],
 [["I felt worried about the lease.","Actually, my sister said I was worried about the lease."],null]
 ];
 const results=cases.map(([turns,want])=>{const r=api.next(turns),line=r?.line||null;
  return {turns,want,line,ok:line===want&&(!r||E.srcVetSay(line,{text:r.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok)};});
 const controls=[
  api.frame("I don't feel worried about the lease.").polarity==='negative',
  api.frame("I did not feel worried about the lease.").tense==='past',
  api.frame("I didn't feel not worried about the lease.")===null,
  api.compose(['I want to repair the filter.','I started repairing the filter.','I finished it.'])===null,
  api.defer({sp:'contrast|discourse|correction|a'}),
  api.defer({sp:'contrast|discourse|attribution|a'}),
  !api.defer({sp:'contrast|discourse|uncertainty|a'}),
  !api.defer({sp:'contrast|discourse|current|a'})
 ];
 return {results,controls};
}
const revision080=discourseRevision080(ui,E);
const revisionBad=revision080.results.filter(r=>!r.ok);
console.log('Discourse revision: '+(revision080.results.length-revisionBad.length)+'/'+revision080.results.length+'; controls: '+revision080.controls.filter(Boolean).length+'/'+revision080.controls.length);
if(revisionBad.length||revision080.controls.some(x=>!x)){console.log(JSON.stringify(revisionBad));process.exitCode=1;}

/* R081: sustained exact discourse and uncertainty without assertion.
   R080 response expectations above are intentionally revised only for
   the approved expression change, retaining their semantic content. */
function discourseLong081(ui,E){
 const a=ui.indexOf('function srcPeerDiscourseFrame('),b=ui.indexOf('function srcHeardLines(',a);
 const rows=ui.slice(ui.indexOf('function srcPeerRowMatches('),ui.indexOf('function srcPeerAdjacent('));
 const api=new Function('srcSafe','srcIntent',rows+ui.slice(a,b)+'\nreturn {long:srcPeerDiscourseLong,question:srcPeerDiscourseQuestion,window:srcPeerDiscourseWindow,defer:srcPeerDiscourseDefersAsk};')(E.srcSafe,E.srcIntent);
 const start='I planned to restore the chair.', work='I started restoring the chair.', keep='I continued restoring the chair.', end='I finished it.';
 const cases=[
 [[start,work,keep,end],'You planned to restore the chair. You kept working on it, and you’ve finished it.'],
 [[start,work,keep,keep,end],'You planned to restore the chair. You kept working on it, and you’ve finished it.'],
 [[start,work,keep,keep,keep,'I completed restoring the chair.'],'You planned to restore the chair. You kept working on it, and you’ve completed it.'],
 [[start,work,'I continued restoring the table.',end],null],
 [[start,work,'I continued restoring it.',end],null],
 [[start,work,'I might continue restoring the chair.',end],null],
 [[start,work,'Can we talk about something else?',end],null],
 [[start,work,keep,'I finished restoring the table.'],null],
 [[start,work,keep,'I finished it?'],null],
 [[start,work,keep,'I did not finish it.'],null],
 [[start,work,keep,'She finished it.'],null],
 [[start,work,keep,keep,keep,keep,end],null],
 [['I want to restore the chair.',work,keep,end],null],
 [[start,work,'I finished restoring the chair.',end],null],
 [[start,work,keep],null],
 [[start,work,work,end],null],
 [[start,keep,keep,end],null]
 ];
 const questions=[
 [['I feel glad about the concert?'],'I’m not sure if you mean you feel glad about the concert.'],
 [['I felt worried about my appointment?'],'I’m not sure if you mean you felt worried about your appointment.'],
 [['I feel hopeful about the show.'],null],
 [['I feel worried about this?'],null],
 [['My friend feels worried about the show?'],null],
 [['I feel not worried about the show?'],null],
 [['I feel worried about the show because of my friend?'],null],
 [['I feel worried about the show? Why?'],null],
 [['I feel worried about what she said?'],null]
 ];
 const check=(group,fn)=>group.map(([turns,want])=>{const r=fn(turns),line=r?.line||null;return {turns,want,line,ok:line===want&&(!r||E.srcVetSay(line,{text:r.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok)};});
 const results=check(cases,api.long).concat(check(questions,api.question));
 const inputs=[start,work,keep,keep,keep,end], text=inputs.join('\n');let off=0;
 const rr=inputs.map(t=>{const a=off;off+=t.length+1;return {w:'me',t,a,b:a+t.length};});
 const controls=[api.window(rr,text,0,6).length===6,api.window(rr,text,0).length===3,
  api.window(rr,text,rr[2].a,6).length===4,api.window(rr,text+' tail',0,6).length===0,
  api.window(rr.map((r,i)=>i===2?{...r,t:'edited'}:r),text,0,6).length===3,
  api.window(rr.map((r,i)=>i===2?{...r,scope:'listen_pause'}:r),text,0,6).length===3,
  api.defer({sp:'contrast|discourse|uncertainty_question|a'}),!api.defer({sp:'contrast|discourse|task_progress|a'})];
 return {results,controls};
}
const long081=discourseLong081(ui,E),longBad081=long081.results.filter(r=>!r.ok);
console.log('Sustained discourse and question uncertainty: '+(long081.results.length-longBad081.length)+'/'+long081.results.length+'; controls: '+long081.controls.filter(Boolean).length+'/'+long081.controls.length);
if(longBad081.length||long081.controls.some(x=>!x)){console.log(JSON.stringify(longBad081));process.exitCode=1;}

/* R082: explicit correction followed by another turn. Authored regression, not a quality score. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('),b=ui.indexOf('function srcHeardLines(',a);
 const next=new Function(ui.slice(a,b)+'\nreturn srcPeerDiscourseNext;')();
 const cases=[
  [
    [
      "I felt angry about the invoice.",
      "Actually, I felt worried about the invoice.",
      "Now I feel relieved about the invoice."
    ],
    "You felt worried about the invoice. Now you feel relieved."
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I felt nervous about the move.",
      "To be clear, I felt hopeful about the move."
    ],
    "Got it. You felt hopeful about the move."
  ],
  [
    [
      "I felt worried about the flight.",
      "Actually, my sister felt worried about the flight.",
      "Now I feel calm about the flight."
    ],
    null
  ],
  [
    [
      "I felt angry about the invoice.",
      "Actually, I felt worried about the rent.",
      "Now I feel relieved about the rent."
    ],
    null
  ],
  [
    [
      "I felt nervous about the hearing.",
      "Actually, I felt relieved about the hearing.",
      "Now I feel worried about the rent."
    ],
    null
  ],
  [
    [
      "I felt nervous about the hearing.",
      "Now I feel relieved about the hearing."
    ],
    "You felt nervous about the hearing. Now you feel relieved."
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I felt nervous about the move."
    ],
    "Got it. You felt nervous about the move."
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I felt nervous about the move.",
      "I feel glad about the weekend."
    ],
    null
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I felt nervous about the move.",
      "I might sign the lease."
    ],
    null
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I felt nervous about the move?",
      "Now I feel glad about the move."
    ],
    null
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I feel nervous about the move.",
      "Now I feel glad about the move."
    ],
    null
  ],
  [
    [
      "I felt sad about the move.",
      "Actually, I felt sad about the move.",
      "Now I feel glad about the move."
    ],
    null
  ]
];
 const results=cases.map(([turns,want])=>{const r=next(turns),line=r?.line||null;return {turns,want,line,ok:line===want&&(!r||E.srcVetSay(line,{text:r.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok)};});
 const bad=results.filter(r=>!r.ok);console.log('Correction follow-through: '+(results.length-bad.length)+'/'+results.length);if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}

/* R090: explicit uncertainty plus exact-subject possible action, and
   speech realization of question-shaped self-reports. Narrow regressions. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('), b=ui.indexOf('function srcHeardLines(',a);
 const api=new Function(ui.slice(a,b)+'\nreturn {next:srcPeerDiscourseNext,question:srcPeerDiscourseQuestion};')();
 const cases=[
 ['next',['I feel uncertain about the contract.','I might sign the contract.'],'You feel uncertain about the contract, and you might sign it.'],
 ['next',['I feel unsure about my lease.','I may renew my lease.'],'You feel unsure about your lease, and you may renew it.'],
 ['next',['I feel uncertain about the contract.','I might sign the lease.'],'You might sign the lease.'],
 ['next',['I felt uncertain about the contract.','I might sign the contract.'],'You might sign the contract.'],
 ['next',['I do not feel uncertain about the contract.','I might sign the contract.'],'You might sign the contract.'],
 ['next',['I feel worried about the contract.','I might sign the contract.'],'You feel worried about the contract, and you might sign it.'],
 ['next',['I feel uncertain about the contract.','I might sign the contract if they ask.'],null],
 ['next',['I feel uncertain about the contract.','I might sign the contract?'],null],
 ['next',['I feel uncertain about the contract.','I signed the contract.'],null],
 ['next',['I feel uncertain about the contract.','My sister might sign the contract.'],null],
 ['question',['I feel glad about the concert?'],'I’m not sure if you mean you feel glad about the concert.'],
 ['question',['I felt worried about my appointment?'],'I’m not sure if you mean you felt worried about your appointment.'],
 ['question',['I feel glad about the concert.'],null],
 ['question',['I feel not glad about the concert?'],null],
 ['question',['My friend feels glad about the concert?'],null],
 ['question',['I feel glad about the concert? Why?'],null]
 ];
 const results=cases.map(([kind,turns,want])=>{const got=api[kind](turns),line=got?.line??null;
  return {kind,turns,want,line,ok:line===want&&(!got||E.srcVetSay(line,{text:got.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok)};});
 const bad=results.filter(x=>!x.ok);
 console.log('R090 uncertainty and speech realization: '+(results.length-bad.length)+'/'+results.length);
 if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}

/* R091: bounded multi-correction continuity; no extra transcript or
   record mutation. Authored regression, not independent quality. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('), b=ui.indexOf('function srcHeardLines(',a);
 const api=new Function(ui.slice(a,b)+'\nreturn {next:srcPeerDiscourseNext,chain:srcPeerDiscourseRevisedChain};')();
 const start='I felt angry about the invoice.', one='Actually, I felt worried about the invoice.',
  two='I mean, I felt nervous about the invoice.', three='To be clear, I felt sad about the invoice.',
  four='Actually, I felt hopeful about the invoice.', finish='Now I feel relieved about the invoice.';
 const cases=[
 [[start,one,two,finish],'You felt nervous about the invoice. Now you feel relieved.'],
 [[start,one,two,three,finish],'You felt sad about the invoice. Now you feel relieved.'],
 [[start,one,two,three,four,finish],'You felt hopeful about the invoice. Now you feel relieved.'],
 [[start,one,two,three],'Got it. You felt sad about the invoice.'],
 [[start,one,two,'I mean, I felt hopeful about the invoice.'],'I see. You felt hopeful about the invoice.'],
 [[start,one,two,'Actually, I did not feel nervous about the invoice.'],'Got it. You didn’t feel nervous about the invoice.'],
 [[start,one,'Actually, my sister felt nervous about the invoice.',finish],null],
 [[start,one,'Actually, I felt nervous about the rent.',finish],null],
 [[start,one,'Actually, I feel nervous about the invoice.',finish],null],
 [[start,one,'Actually, I felt nervous about the invoice?',finish],null],
 [[start,one,'Actually, I felt worried about the invoice.',finish],null],
 [[start,one,'I might feel nervous about the invoice.',finish],null],
 [[start,one,'Can we talk about something else?',finish],null],
 [[start,one,two,'Now I feel relieved about the rent.'],null],
 [[start,one,two,'Now I feel relieved about the invoice?'],null],
 [[start,one,two,'I feel relieved about the invoice.'],null],
 [[start,one,two,'My sister feels relieved about the invoice.'],null],
 [[start,one,two,three,four,'Actually, I felt calm about the invoice.',finish],null],
 [[start,one,finish],null],
 [[start,one,'Actually, I did not feel worried about the invoice.',finish],null]
 ];
 const results=cases.map(([turns,want])=>{const got=api.chain(turns),line=got?.line??null;
  return {turns,want,line,ok:line===want&&(!got||(got.support===turns.join('\n')&&E.srcVetSay(line,{text:got.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok))};});
 const bad=results.filter(x=>!x.ok);
 console.log('R091 sustained correction chain: '+(results.length-bad.length)+'/'+results.length);
 if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}


/* R092: fresh correction suffix within a validated six-turn window. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('), b=ui.indexOf('function srcHeardLines(',a);
 const api=new Function(ui.slice(a,b)+'\nreturn {chain:srcPeerDiscourseRevisedChain,suffix:srcPeerDiscourseCorrectionSuffix};')();
 const start='I felt angry about the invoice.', one='Actually, I felt worried about the invoice.',
  two='I mean, I felt nervous about the invoice.', finish='Now I feel relieved about the invoice.';
 const valid=[start,one,two,finish], line='You felt nervous about the invoice. Now you feel relieved.';
 const cases=[
  [valid,valid], [['I took the bus.',...valid],valid],
  [['I took the bus.','I felt calm about the concert.',...valid],valid],
  [['I felt calm about the invoice.',...valid],valid],
  [['My sister felt worried about the rent.',...valid],valid],
  [['I feel uncertain about the contract?',...valid],valid],
  [[start,one,'I took the bus.',two,finish],null],
  [[start,one,'Actually, my sister felt nervous about the invoice.',two,finish],null],
  [[start,one,'Actually, I felt nervous about the rent.',two,finish],null],
  [[start,one,'Actually, I felt worried about the invoice.',two,finish],null],
  [[start,one,two,'Now I feel relieved about the rent.'],null],
  [[start,one,two,'Now I feel relieved about the invoice?'],null],
  [['I took the bus.',one,two,finish],null],
  [[start,one,two,'I feel relieved about the invoice.'],null],
  [['I took the bus.','I went home.','I felt calm about the concert.',...valid],null],
  [[],null]
 ];
 const rows=cases.map(([turns,want])=>{const old=api.chain(turns),got=api.suffix(turns);
  const ok=want?got?.line===line&&got.support===want.join('\n')&&E.srcVetSay(line,{text:got.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok:got===null;
  const oldOk=want?old?.line===line&&old.support===want.join('\n'):old===null;
  return {turns,ok,oldOk,got};
 });
 const bad=rows.filter(x=>!x.ok);
 console.log('R092 correction suffix: '+(rows.length-bad.length)+'/'+rows.length+' (R091 exact-window baseline '+rows.filter(x=>x.oldOk).length+'/'+rows.length+')');
 if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}

/* R104: stated feeling plus possible action, exact named subject only. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('),b=ui.indexOf('function srcHeardLines(',a);
 const next=new Function(ui.slice(a,b)+'\nreturn srcPeerDiscourseNext;')();
 const cases=[
  [
    [
      "I feel anxious about the presentation.",
      "I might cancel the presentation."
    ],
    "You feel anxious about the presentation, and you might cancel it."
  ],
  [
    [
      "I feel unsure about the appointment.",
      "I might reschedule the appointment."
    ],
    "You feel unsure about the appointment, and you might reschedule it."
  ],
  [
    [
      "I feel glad about the workshop.",
      "I may attend the workshop."
    ],
    "You feel glad about the workshop, and you may attend it."
  ],
  [
    [
      "I feel anxious about the presentation.",
      "I might cancel the appointment."
    ],
    "You might cancel the appointment."
  ],
  [
    [
      "I felt anxious about the presentation.",
      "I might cancel the presentation."
    ],
    "You might cancel the presentation."
  ],
  [
    [
      "I don't feel anxious about the presentation.",
      "I might cancel the presentation."
    ],
    "You might cancel the presentation."
  ],
  [
    [
      "I feel anxious about the presentation.",
      "I might cancel the presentation if it rains."
    ],
    null
  ],
  [
    [
      "I feel anxious about the presentation.",
      "He might cancel the presentation."
    ],
    null
  ],
  [
    [
      "I feel anxious about the presentation.",
      "I might not cancel the presentation."
    ],
    null
  ],
  [
    [
      "I feel anxious about the presentation.",
      "I might cancel the presentation?"
    ],
    null
  ],
  [
    [
      "I feel anxious about the presentation.",
      "I might cancel it."
    ],
    null
  ],
  [
    [
      "I feel anxious about the presentation.",
      "I cancelled the presentation."
    ],
    null
  ]
];
 const results=cases.map(([turns,want])=>{const got=next(turns),line=got?.line??null;return {turns,want,line,ok:line===want&&(!got||E.srcVetSay(line,{text:got.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok)};});
 const bad=results.filter(x=>!x.ok);console.log('R104 explicit feeling and possible action: '+(results.length-bad.length)+'/'+results.length);if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}

/* R105: bounded pronoun self-report and polarity. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('),b=ui.indexOf('function srcHeardLines(',a);
 const next=new Function(ui.slice(a,b)+'\nreturn srcPeerDiscourseNext;')();
 const cases=[
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "I feel hopeful about it."
    ],
    "You feel hopeful about the recital."
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "I don't feel anxious about it."
    ],
    "You don’t feel anxious about the recital."
  ],
  [
    [
      "I felt worried about my interview.",
      "I felt anxious about my interview.",
      "Actually, I did not feel anxious about it."
    ],
    "Got it. You didn’t feel anxious about your interview."
  ],
  [
    [
      "I felt worried about the recital.",
      "I felt anxious about the recital.",
      "Now I feel relieved about it."
    ],
    "You feel relieved about the recital."
  ],
  [
    [
      "I felt worried about my interview.",
      "I felt anxious about my interview.",
      "I mean, I didn’t feel anxious about it."
    ],
    "I see. You didn’t feel anxious about your interview."
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the appointment.",
      "I feel hopeful about it."
    ],
    null
  ],
  [
    [
      "I feel anxious about the recital.",
      "I feel hopeful about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "My sister feels anxious about the recital.",
      "I feel hopeful about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "I feel hopeful about it?"
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "I might feel hopeful about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "I feel hopeful about it if I go."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "Actually, I feel anxious about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "Actually, I felt anxious about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital.",
      "I feel anxious about the recital.",
      "I do not feel not anxious about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the recital with my sister.",
      "I feel anxious about the recital with my sister.",
      "I feel hopeful about it."
    ],
    null
  ],
  [
    [
      "I feel worried about the thing.",
      "I feel anxious about the thing.",
      "I feel hopeful about it."
    ],
    null
  ]
];
 const rows=cases.map(([turns,want])=>{const got=next(turns),line=got?.line??null;return {turns,want,line,ok:line===want&&(!got||(got.support===turns.join('\n')&&E.srcVetSay(line,{text:got.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok))};});
 const bad=rows.filter(r=>!r.ok);console.log('R105 grounded pronoun self-report: '+(rows.length-bad.length)+'/'+rows.length);if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}

/* R106: question-shaped third-person attribution, not a confirmed feeling. */
{
 const a=ui.indexOf('function srcPeerDiscourseFrame('),b=ui.indexOf('function srcHeardLines(',a);
 const question=new Function(ui.slice(a,b)+'\nreturn srcPeerDiscourseQuestion;')();
 const cases=[
  [
    [
      "I felt worried about the ferry.",
      "Actually, my sister felt worried about the ferry?"
    ],
    "I’m not sure if you mean your sister felt worried about the ferry."
  ],
  [
    [
      "I felt worried about the ferry.",
      "My brother felt anxious about the ferry?"
    ],
    "I’m not sure if you mean your brother felt anxious about the ferry."
  ],
  [
    [
      "I feel nervous about my appointment.",
      "I mean, my friend feels relieved about my appointment?"
    ],
    "I’m not sure if you mean your friend feels relieved about your appointment."
  ],
  [
    [
      "I feel nervous about my appointment.",
      "My partner feels nervous about my appointment?"
    ],
    "I’m not sure if you mean your partner feels nervous about your appointment."
  ],
  [
    [
      "I felt worried about the ferry.",
      "My sister felt worried about the rent?"
    ],
    null
  ],
  [
    [
      "My sister felt worried about the ferry?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "She felt worried about the ferry?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "My sister feels worried about the ferry?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "Actually, my sister felt worried about the ferry."
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "Actually, my sister felt not worried about the ferry?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "My sister felt worried about the ferry if I go?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "My sister felt worried about the ferry? Why?"
    ],
    null
  ],
  [
    [
      "My brother felt worried about the ferry.",
      "My sister felt worried about the ferry?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "Did my sister feel worried about the ferry?"
    ],
    null
  ],
  [
    [
      "I felt worried about the ferry.",
      "I felt worried about the ferry?"
    ],
    "I’m not sure if you mean you felt worried about the ferry."
  ]
];
 const rows=cases.map(([turns,want])=>{const got=question(turns),line=got?.line??null;return {turns,want,line,ok:line===want&&(!got||(got.support===turns.at(-1)&&E.srcVetSay(line,{text:got.support,ledger:E.evLedger(turns.at(-1),[],{})},null).ok))};});
 const bad=rows.filter(r=>!r.ok);console.log('R106 question attribution: '+(rows.length-bad.length)+'/'+rows.length);if(bad.length){console.log(JSON.stringify(bad));process.exitCode=1;}
}
