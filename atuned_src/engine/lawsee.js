/* ============================================================
   WHAT CQ NOTICES AND ASKS, 25 December. The owner: "You should embody the
   universal laws ... those are the tools in which she utilizes to kind of
   see the person as a whole person", and "I don't want it to be like a
   heavy-handed. This isn't a spiritual app per se". The 13 laws of nature
   sat in the knowledge base and CQ saw nothing through them.

   Keyed on HARM's own codes (engine/data/kb.js), so there is no second list
   of laws: this holds only what to notice in what a person says, what she
   says back and asks, and the short answer when the law is asked for by
   name. see and ask never name a law. nm is read out only when asked.

   HER GUESSES ARE NEVER SAID BACK. see is said only when the person's own
   words said it (own); otherwise the question goes alone.
   No browser. hostfree.py holds it.
   ============================================================ */
var LAWSEE={
 E01:{nm:'all is one',also:['oneness'],notice:'They feel cut off and alone with it.',rx:/\b(?:on my own|all alone|by myself|cut off|just me|no one else|left out|so alone)\b/gi,
  own:/\bi(?:'m| am)\b[^.!?]{0,60}\b(?:on my own|by myself|all alone)\b/i,see:'You said you are doing this on your own.',ask:['Who else is in this with you?','Where do you feel joined to people, even a little?'],means:'Nothing runs on its own. What happens in one place is felt in the others.'},
 E02:{nm:'motion',also:['all is motion','vibration'],notice:'They say nothing moves.',rx:/\b(?:stuck|nothing (?:ever )?changes|frozen|can'?t move|going nowhere|numb)\b/gi,
  own:/\bi(?:'m| am| feel) (?:so |really |completely |totally )?stuck\b/i,see:'Stuck was your word.',ask:['What is the smallest thing that did move this week?','If it could move one step, which way would it go?'],means:'Nothing holds perfectly still. Even a stuck thing is moving a little.'},
 E03:{nm:'polarity',also:[],notice:'Only one end of it is spoken of.',rx:/\b(?:always|never|everything|completely|totally|only ever|not once)\b/gi,
  ask:['What is the other side of that?','When was it a bit the opposite, even once?'],means:'Every side has another side. You feel one because the other exists.'},
 E04:{nm:'all fields correspond',also:[],notice:'The same shape shows up at work, at home or in the body.',rx:/\b(?:at home too|at work too|same (?:thing )?(?:at|with)|everywhere|with everyone|it happens with)\b/gi,
  own:/\b(?:at home too|at work too|it happens everywhere)\b/i,see:'More than one place, you said.',ask:['Where else does this happen?','What does your body do when it happens?'],means:'The same shape repeats at home, at work and in the body.'},
 E05:{nm:'attraction',also:['like fields attract'],notice:'The same kind of person or scene keeps turning up.',rx:/\b(?:same kind of|(?:always|keep) end(?:ing)? up|same type of|keeps happening to me)\b/gi,
  own:/\bsame (?:kind|type) of\b/i,see:'The same kind of thing again, in your words.',ask:['What feels familiar about it?','What were you hoping for when it started?'],means:'Things that match tend to find each other.'},
 E06:{nm:'inspired action',also:[],notice:'They are forcing it.',rx:/\b(?:forc(?:e|ed|ing)|push(?:ing)? (?:myself|through|hard)|mak(?:e|ing) myself|drag(?:ging)? myself)\b/gi,
  own:/\bi(?:'m| am)? (?:\w+ ){0,3}?(?:force|forcing|push|pushing) (?:myself|through)\b/i,see:'Pushing yourself, you said.',ask:['What part of it would you do even if nobody asked?','Which bit of it feels easy to start?'],means:'A move that comes from real interest goes further than a forced one.'},
 E07:{nm:'transmutation',also:[],notice:'There is heat or pressure in it.',rx:/\b(?:angry|furious|pressure|frustrat\w*|boiling|fed up|wound up)\b/gi,
  own:/\bi(?:'m| am| feel| get) (?:so |really |very )?angry\b/i,see:'Angry was the word you used.',ask:['What could that heat be for?','When it cools, what is it usually turning into?'],means:'Energy does not just vanish. It turns into something else.'},
 E08:{nm:'cause and effect',also:['cause & effect'],notice:'One thing sets off the next.',rx:/\b(?:so then|which led|led to|because of|after that|and then|set(?:s)? (?:me )?off)\b/gi,
  ask:['What did it lead to?','What happened right before it?'],means:'What you do sets something moving, and it shows up later.'},
 E09:{nm:'compensation',also:[],notice:'One side works extra to make up for another.',rx:/\b(?:make up for|making up for|over ?work\w*|give and give|work(?:ing)? (?:twice|extra))\b/gi,
  own:/\bi(?:'m| am)? (?:\w+ ){0,3}?(?:make|making) up for\b/i,see:'You told me you are making up for something.',ask:['What is all that extra work carrying for you?','What gets less when that gets more?'],means:'When one side gets pushed too far, something pushes back to even it out.'},
 E10:{nm:'potential',also:[],notice:'They want something that has had no first move.',rx:/\b(?:i wish|some ?day|one day|haven'?t started|keep thinking about (?:starting|doing)|i could be)\b/gi,
  own:/\bi wish\b/i,see:'There is something you wish for.',ask:['What do you picture when it goes well?','What would the first small move be?'],means:'A thing can be possible long before it happens. It needs a first move.'},
 E11:{nm:'relativity',also:[],notice:'They measure it against something.',rx:/\b(?:compared (?:to|with)|better than me|worse than|ahead of me|behind everyone|everyone else (?:is|has|can))\b/gi,
  own:/\bcompared (?:to|with)\b/i,see:'You set it beside something else just now.',ask:['Compared with who, or with what?','How did it look a year ago?'],means:'Big and small, good and bad, all depend on what you hold it next to.'},
 E12:{nm:'rhythm',also:[],notice:'A swing that repeats.',rx:/\b(?:again|every (?:time|week|night|month|morning|sunday|few)|keeps? (?:coming|happening)|comes? back|on and off|up and down|cycle)\b/gi,
  own:/\b(?:it|this) (?:comes?|came|keeps? coming) back\b/i,see:'It comes back, you said.',ask:['What usually comes right before it?','What happens when it swings back the other way?'],means:'Things swing out and swing back. Fighting the swing tends to make it harder.'},
 E13:{nm:'gender',also:['give and receive'],notice:'All pushing and no taking in.',rx:/\b(?:do (?:it all|everything)|can'?t ask (?:for )?help|never (?:rest|stop)|have to be the strong one|no time to stop)\b/gi,
  own:/\bi (?:have to|need to|must) be the strong one\b/i,see:'The strong one. You said you have to be.',ask:['Where do you get to take something in?','What might happen if you waited a bit?'],means:'Making something takes both a push and room to receive. One alone runs dry.'}};
/* the narrow shapes first: always and never are in everyday speech, so the one
   sided reading wins only when nothing more particular is there */
var LAWSEE_ORDER=['E04','E05','E09','E13','E11','E06','E10','E12','E02','E07','E01','E08','E03'];
/* WHEN THE REPEAT IS HOW OTHERS TREAT THEM, four rows stay shut: "what were
   you hoping for", "what happened right before it" and "what is the other side
   of that" all put it on the person who keeps being treated that way */
var LAWSEE_TREATED=/\b(?:he|she|they|people|everyone|boss|manager|partner|husband|wife|boyfriend|girlfriend|mum|mom|dad|guys?|men|women)\b(?:[^.!?]{0,60}?\bme\b| (?:never|always|keeps?|just) )|\b(?:happen(?:s|ing)? to me|treat\w* me|end(?:ing)? up with)\b/i;
/* losses the shared loss list does not hear */
var LAWSEE_LOSS=/\b(?:left me|walked out|broke up|divorc\w*|miscarr\w*|diagnos\w*|got fired|fired me|laid off)\b/i;
var LAWSEE_BLAMES={E03:1,E05:1,E08:1,E12:1};
/* the one law that fits what they said, or null. Most words fit none. After
   harm, loss or a verdict on themselves no law is brought at all */
function lawSee(texts){
 var t=(texts||[]).filter(Boolean);
 if(!t.length||t.some(function(x){return LAWSEE_LOSS.test(x)||cqgLoss(x)||!!cqgVerdict(x)||cqgHurt(x)||(typeof srcSafe==='function'&&srcSafe(x));}))return null;
 var all=t.join(' \n ').replace(/\u2019/g,'\''), best=null, n=0, treated=LAWSEE_TREATED.test(all);
 LAWSEE_ORDER.forEach(function(c){var k=(all.match(LAWSEE[c].rx)||[]).length; if(k>n&&!(treated&&LAWSEE_BLAMES[c])){n=k; best=c;}});
 return best;}
/* one turn of it: the question, and what they said ahead of it only where
   their words said exactly that */
function lawSay(c,texts,k){
 var r=LAWSEE[c], q=r.ask[(k||0)%r.ask.length];
 return r.own&&(texts||[]).some(function(x){return r.own.test(String(x||'').replace(/\u2019/g,'\''));})?r.see+' '+q:q;}
/* the law a person named, "cause and effect" or "rhythm", or null */
function lawNamed(s){
 var w=String(s||'').toLowerCase().replace(/&/g,'and').replace(/\s+/g,' ').trim().replace(/^correspondence$/,'all fields correspond');
 return LAWSEE_ORDER.filter(function(c){var r=LAWSEE[c];
  return [r.nm].concat(r.also).some(function(x){return x.replace(/&/g,'and')===w;});})[0]||null;}

if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{LAWSEE:LAWSEE,LAWSEE_ORDER:LAWSEE_ORDER,lawSee:lawSee,lawSay:lawSay,lawNamed:lawNamed});
