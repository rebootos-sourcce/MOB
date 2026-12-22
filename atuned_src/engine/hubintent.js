/* ============================================================
   THE HUB'S EARS, 22 December. The owner's vision, his words: "If I never
   went to any other screen, I could run a release from here, a quick
   release... from my story dashboard I should be able to control
   everything in the entire system." CQ is the hub, and CQ never acts by
   itself. This file is the only thing that decides what a person's words
   ask for: a fixed list of intents, matched by a deterministic rule, with
   no model in the path. ui/hub.js runs the action; CQ then speaks a canned
   line about what happened.

   WHY A MATCHER AND NOT THE MODEL. The model's reply took 1.7 to 2.0
   seconds on its own (ui/srcnod.js measured it) and a model that decides
   to act is a model that can act on a sentence it misread. A fixed list
   answers at once, answers the same way every time, and cannot do a thing
   that is not on the list. The words that reach it are the ones that
   already passed the door (srcMicDoor), so a safety sentence never gets
   here.

   WHY IT IS STRICT. A person tells Source AI a story in the same breath
   they might ask it for something, and a story that happens to contain the
   word release must stay a story. So every pattern is anchored at the
   start of the turn once the fillers are stripped ("can you", "let us",
   "I want to"), a turn over sixteen words is never a command, and a
   sentence that goes on to say what is wrong with a thing ("quick release
   is broken") is not a request for it. The cost is that an odd phrasing
   falls through to the ordinary conversation, which is the safe way to
   miss.

   THE YES IS NOT AN INTENT UNTIL SOMETHING IS STAGED. ctx.staged says a
   release is waiting for its Begin. Only then is a bare yes, go or begin
   read as the answer, and the intent is named confirm. With nothing
   staged those words are ordinary speech and return null, so a stray "go"
   in a story can never start anything.

   No browser. hostfree.py holds it.
   ============================================================ */
var HUB_MAX_WORDS=16;
/* the words a person puts in front of a request, taken off until none is left */
var HUB_FILLER=/^(?:hey|ok|okay|so|um|uh|well|and|then|now|please|cq|source|can you|could you|would you|will you|can we|could we|let us|i want to|i would like to|i need to|i just want to|go ahead and|just)\s+/;
/* the surfaces a person may ask to be shown, by the word they use. The value
   is a name ui/hub.js turns into TAB, so this file never reads the host. */
var HUB_SURFACE={body:'body','body map':'body',field:'field',compass:'compass',ritual:'ritual',rituals:'ritual',
 practice:'ritual',practices:'ritual',avatar:'avatar',summary:'summary',story:'story',dashboard:'story',home:'story',
 imprint:'imprints',imprints:'imprints',masks:'masks'};
function hubNorm(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'")
  .replace(/\b(what|how|who|where|that|there|it|let)'s\b/g,function(m,w){return w==='let'?'let us':w+' is';})
  .replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
 var again=true;
 while(again){again=false; var m=HUB_FILLER.exec(t); if(m){t=t.slice(m[0].length); again=true;}}
 return t;}
/* THE YES STARTS IT, ruled 22 December, his words: "when you're ready, let's
   start on your yes." There is no separate Begin step: a clear yes while a
   release is staged runs it. Ready, I am ready and a bare okay are yeses here
   and only here, because a release is waiting on them. */
var HUB_YES=/^(?:yes|yeah|yep|yup|sure|ok|okay|ready|i am ready|i'm ready|im ready|go|begin|start|go ahead|do it|start it|begin it|go on)(?: (?:please|now|begin|start|go|do it|ready))?$/;
var HUB_NO=/^(?:no|nope|cancel|not now|stop|never mind|nevermind|not yet|wait)$/;
var HUB_QR1=/^(?:(?:do|run|start|begin|open|make|try|give me|get me)\s+(?:me\s+)?(?:a|an|the|my)\s+)?quick release\b\s*(.*)$/;
var HUB_QR2=/^(?:do|run|start|begin|open|make|give me|get me)\s+(?:me\s+)?(?:a|an|the|my)\s+release\b\s*(.*)$/;
var HUB_QR_NOT=/^(?:is|was|isn't|doesn't|does|did|won't|keeps|has|had|didn't|never|always|broke|broken)\b/;
var HUB_AVATAR=/^(?:how is|how are|what is|tell me about|check on|check in on|update me on|give me an update on|where is|status of)\s+my avatar(?:\s+(?:doing|going|today|now|right now|at))*$/;
var HUB_HEAVY=[
 /^(?:what is|which is|tell me|show me|name)\s+(?:the\s+)?(?:my\s+)?(?:heaviest|loudest|biggest|most charged|top)(?:\s+(?:thing|one|pattern|address|charge|load|right now|now|today|for me|on me|i have))*$/,
 /^(?:what is|which is)\s+(?:weighing|sitting|pressing|heaviest)(?:\s+(?:on me|in me|on|for me))?(?:\s+(?:the )?(?:most|heaviest|hardest))?(?:\s+(?:right now|now|today))?$/,
 /^(?:what is|which is)\s+(?:carrying|holding)\s+the\s+most(?:\s+charge)?(?:\s+(?:right now|now|today|in me))?$/,
 /^(?:what is|which is)\s+(?:my\s+)?(?:most|heaviest)\s+(?:charged|loaded|weight|load)(?:\s+(?:thing|one|pattern|address))?$/];
var HUB_CHANGED=[
 /^(?:what|anything)\s+(?:has\s+|have\s+)?(?:changed|moved|shifted|is new|is different|is going on)(?:\s+(?:for me|with me|in me|on me))?(?:\s+(?:this|over the|in the|the|since)\s+(?:past\s+|last\s+)?(?:week|few days|days|month|lately))?$/,
 /^(?:what is|anything)\s+new(?:\s+(?:this|over the|in the|the)\s+(?:past\s+)?(?:week|few days|days|month))?$/,
 /^(?:how was|how is|how has)\s+(?:my|the)\s+(?:week|month|few days)(?:\s+(?:been|gone|going))?$/,
 /^(?:catch me up|bring me up to date|update me|give me an update|what did i miss|what have i missed)(?:\s+(?:on this week|this week|on the week))?$/];
var HUB_SHOW=/^(?:show|take|bring up|bring|open|go to|pull up|switch to|jump to|let me see|can i see|i want to see|see)(?:\s+me)?(?:\s+to)?\s+(?:the |my )?(body map|body|field|compass|rituals?|practices?|avatar|summary|story|dashboard|home|imprints?|masks)(?:\s+(?:page|tab|screen|view))?$/;
var HUB_RITUAL=[
 /^(?:start|begin|do|open|run|try|let us do|time for|ready for)\s+(?:my |the |today's |today )?(?:ritual|practice)(?:\s+(?:now|today|please))?$/,
 /^(?:what is|which is)\s+(?:my\s+)?(?:ritual|practice)(?:\s+(?:today|now|for today|for now))$/,
 /^(?:what is|which is)\s+(?:my\s+)?(?:ritual|practice)$/];
/* ctx is {staged:boolean}. Returns null for anything that is not a request on
   the list, or {intent, arg}. arg is the story a quick release names, the
   surface a show names, and nothing else. */
function hubIntent(text,ctx){
 ctx=ctx||{};
 var t=hubNorm(text); if(!t)return null;
 if(t.split(' ').length>HUB_MAX_WORDS)return null;
 if(ctx.staged){
  if(HUB_YES.test(t))return {intent:'confirm',arg:''};
  if(HUB_NO.test(t))return {intent:'decline',arg:''};}
 var m=HUB_QR1.exec(t)||HUB_QR2.exec(t);
 if(m){
  var rest=String(m[1]||'').trim();
  if(HUB_QR_NOT.test(rest))return null;
  rest=rest.replace(/^(?:please\s+)?(?:on|about|for|of|with|from|around|regarding|over|to do with|to deal with|to handle)\s+/,'')
   .replace(/\s+(?:please|now|today)$/,'').trim();
  return {intent:'qr',arg:rest};}
 if(HUB_AVATAR.test(t))return {intent:'avatar',arg:''};
 var i;
 for(i=0;i<HUB_HEAVY.length;i++)if(HUB_HEAVY[i].test(t))return {intent:'heaviest',arg:''};
 for(i=0;i<HUB_CHANGED.length;i++)if(HUB_CHANGED[i].test(t))return {intent:'changed',arg:''};
 var s=HUB_SHOW.exec(t);
 if(s)return {intent:'show',arg:HUB_SURFACE[s[1]]||''};
 for(i=0;i<HUB_RITUAL.length;i++)if(HUB_RITUAL[i].test(t))return {intent:'ritual',arg:''};
 return null;}
/* the feeling names a staged release is about, said as a person would: "fear",
   "fear and shame", "fear, shame and guilt". names is a list of strings. */
function hubJoin(names){
 var a=[]; (names||[]).forEach(function(n){n=String(n||'').trim().toLowerCase(); if(n&&a.indexOf(n)<0)a.push(n);});
 if(a.length<2)return a.join('');
 return a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* the words of a story hint that can find an entry: the content words, with
   the filler a person says around a story ("the boss thing") taken out */
var HUB_STOP=/^(?:the|a|an|my|that|this|thing|things|story|stories|one|issue|stuff|situation|whole|with|and|about|on|of|it|me|i|from|at|in|to|is|was|there|thing)$/;
function hubWords(hint){
 return String(hint||'').toLowerCase().replace(/[^a-z0-9' ]+/g,' ').split(/\s+/)
  .filter(function(w){return w.length>1&&!HUB_STOP.test(w);});}
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{hubIntent:hubIntent,hubNorm:hubNorm,hubJoin:hubJoin,hubWords:hubWords,HUB_SURFACE:HUB_SURFACE});}
