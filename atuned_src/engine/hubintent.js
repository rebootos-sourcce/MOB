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

   SIX MORE, 22 December, the owner's own list: "What are my releases? Tell
   me something from the knowledge base. Create a new affirmation. Run an
   audiobook. Let me tell you a story." releases, know, aff, audio and story
   are asked the same strict way, and storyend is the one phrase that is read
   while a story is being told. A STORY TURN IS NEVER MATCHED. ctx.story says
   the person is telling one, and from then until they stop the only thing
   this file answers is the end of it, so "release my anger" said inside a
   story stays story text and cannot open a release. The audio check runs
   before the quick release one on purpose: "do a release in audio mode" would
   otherwise be read as a plain quick release and the audio dropped.

   No browser. hostfree.py holds it.
   ============================================================ */
var HUB_MAX_WORDS=16;
/* the words a person puts in front of a request, taken off until none is left */
/* HER NAME AS SPEECH TO TEXT HEARS IT. SeaQ works as CQ does. "Seek you" is
   ordinary speech, so it and "see cue" are her name only after a greeting. */
/* "AC" TOO, 31 December: the recogniser wrote "CQ" as "AC", "hey AC, let us pick up where we left off" matched
   nothing and went to the model as a story. It is her name after a greeting, here; said bare it is her name only
   in front of a request (hubIntent), because "the AC broke" and "AC is broken" are about a machine. */
var HUB_FILLER=/^(?:(?:hey|hi|hello|ok|okay) (?:ac|a c|cq|c q|seaq|sea q|sea queue|see queue|sea cue|see cue|seek you)|hey|ok|okay|so|um|uh|well|and|then|now|please|cq|c q|seaq|sea q|sea queue|see queue|sea cue|source|can you|could you|would you|will you|can we|could we|let us|i want to|i would like to|i need to|i just want to|go ahead and|just)\s+/;
/* the surfaces a person may ask to be shown, by the word they use. The value
   is a name ui/hub.js turns into TAB, so this file never reads the host. */
var HUB_SURFACE={body:'body','body map':'body',field:'field',compass:'compass',ritual:'ritual',rituals:'ritual',
 practice:'ritual',practices:'ritual',avatar:'avatar',summary:'summary',story:'story',dashboard:'story',home:'story',
 imprint:'imprints',imprints:'imprints',masks:'masks'};
function hubNorm(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'")
  .replace(/(\d)[.,]5\b/g,'$1 and a half')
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
var HUB_NO=/^(?:no|no thanks|no thank you|nope|cancel|not now|stop|never mind|nevermind|not yet|wait)$/;
var HUB_QR1=/^(?:(?:do|run|start|begin|open|make|try|give me|get me)\s+(?:me\s+)?(?:a|an|the|my)\s+)?quick release\b\s*(.*)$/;
var HUB_QR2=/^(?:do|run|start|begin|open|make|give me|get me|set up)\s+(?:me\s+)?(?:a|an|the|my)\s+release\b\s*(.*)$/;
var HUB_QR_NOT=/^(?:is|was|isn't|doesn't|does|did|won't|keeps|has|had|didn't|never|always|broke|broken)\b/;
var HUB_AVATAR=/^(?:how is|how are|what is|tell me about|check on|check in on|update me on|give me an update on|where is|status of)\s+my avatar(?:\s+(?:doing|going|today|now|right now|at))*$/;
var HUB_HEAVY=[
 /^(?:what is|which is|tell me|show me|name)\s+(?:the\s+)?(?:my\s+)?(?:heaviest|loudest|biggest|most charged|top|main)(?:\s+(?:point|spot|place|thing|one|pattern|address|charge|load|right now|now|today|for me|on me|i have))*$/,
 /^(?:what is|which is)\s+(?:weighing|sitting|pressing|heaviest)(?:\s+(?:on me|in me|on|for me))?(?:\s+(?:the )?(?:most|heaviest|hardest))?(?:\s+(?:right now|now|today))?$/,
 /^(?:what is|which is)\s+(?:carrying|holding)\s+the\s+most(?:\s+charge)?(?:\s+(?:right now|now|today|in me))?$/,
 /^(?:what is|which is)\s+(?:my\s+)?(?:most|heaviest)\s+(?:charged|loaded|weight|load)(?:\s+(?:thing|one|pattern|address))?$/];
/* THE SURGERY'S ASKS, 25 December (engine/surgery.js). Matched loosely and
   still whole: each has to be a question about the person themselves and end
   where the question ends, so "what is weighing on me is my mom" and "where
   did we get stuck" stay the talk's. */
var HUB_SURGE='(?: (?:the most|most|right now|now|today|at|it|in my body|in me|on me|on|down|back|onto|on to|charge|weight|energy|please))*$';
var HUB_HEAVYX=[
 new RegExp('^(?=.*\\b(?:my|me|i)\\b)(?:where|what part of (?:me|my body)|which part of (?:me|my body))(?: [a-z\']+){0,6}? (?:resistance|resisting|sq|weighed down|weighed|stuck|blocked|holding|carrying|heaviest)'+HUB_SURGE),
 new RegExp('^(?:what is|show me|tell me|tell me about|read me|name)(?: me)? my (?:resistance|sq)'+HUB_SURGE),
 new RegExp('^what am i (?:resisting|carrying|holding)'+HUB_SURGE),
 new RegExp('^what is (?:weighing|holding|blocking|dragging|pulling)(?: me)?(?: down| back| on me)'+HUB_SURGE),
 new RegExp('^(?:what|which) (?:of my )?chakras? (?:is|are) (?:the )?(?:weighed down|weighed|blocked|stuck|heaviest|heavy)'+HUB_SURGE)];
var HUB_SABS=[
 /^(?:what|which|who) (?:is|are) (?:my |the )?saboteurs?(?: (?:right now|now|today|running|doing|active))*$/,
 /^(?:what|which)(?: of my)? saboteurs? (?:do i have|am i running|are (?:running|active|on|loud)(?: (?:in|on) me)?)(?: (?:right now|now|today))*$/,
 /^(?:show|tell|name|list|read|give)(?: me)? (?:about )?(?:what )?my saboteurs?(?: (?:are|please|now))*$/,
 /^(?:do i have (?:a |any )?saboteurs?|my saboteurs?)$/];
var HUB_DEEP=/^(?:(?:(?:can you |let us )?(?:go|dig|take me) )?(?:deeper|further)(?: (?:please|on that|into (?:that|it)|then|now))*|go on|keep going|next|next layer|more|more please|tell me more(?: (?:about (?:that|it)))?|what else(?: (?:is there|is on it|is under that))?|(?:what is )?(?:under|underneath|behind) (?:that|it)|what is next)$/;
var HUB_TONE=/^(?:(?:what is|tell me|give me)(?: the| my)? (?:tone|frequency|hertz)|what (?:tone|hertz|frequency) is (?:that|it))(?: (?:for|of|on) (?:that|it|this))?(?: (?:please|now))?$/;
var HUB_FITS=/^(?:(?:yes|yeah|yep|yes it does|it does|that does)|(?:(?:yes|yeah) )?(?:that|it) (?:does )?(?:fits?|sounds? (?:right|like me)|is right|is me|tracks|lands|matches)(?: me)?)$/;
var HUB_NOFIT=/^(?:no|nope|not really|(?:(?:no|not really) )?(?:that|it) (?:does not|doesn't) (?:fit|sound right|sound like me|match)(?: me)?|that is not (?:me|right))$/;
var HUB_CHANGED=[
 /^(?:what|anything)\s+(?:has\s+|have\s+)?(?:changed|moved|shifted|is new|is different|is going on)(?:\s+(?:for me|with me|in me|on me))?(?:\s+(?:this|over the|in the|the|since)\s+(?:past\s+|last\s+)?(?:week|few days|days|month|lately))?$/,
 /^(?:what is|anything)\s+new(?:\s+(?:this|over the|in the|the)\s+(?:past\s+)?(?:week|few days|days|month))?$/,
 /^(?:how was|how is|how has)\s+(?:my|the)\s+(?:week|month|few days)(?:\s+(?:been|gone|going))?$/,
 /^(?:catch me up|bring me up to date|update me|give me an update|what did i miss|what have i missed)(?:\s+(?:on this week|this week|on the week))?$/];
var HUB_SHOW=/^(?:show|take|bring up|bring|open|go to|pull up|switch to|jump to|let me see|can i see|i want to see|see)(?:\s+me)?(?:\s+to)?\s+(?:the |my )?(body map|body|field|compass|rituals?|practices?|avatar|summary|story|dashboard|home|imprints?|masks)(?:\s+(?:page|tab|screen|view))?$/;
/* "Avatar" said alone, and where a person is on their compass, open those
   pages. Read whole, so "my avatar in the game was braver" stays a story. */
var HUB_BARE=/^(?:my )?(avatar)(?: page)?(?: please)?$/;
var HUB_WHEREAT=/^(?:(?:tell me|show me) where i(?: am|'m)(?: at)?|where (?:am i|i am|i'm)(?: at)?) (?:on|in) (?:my|the) (compass)(?: (?:right now|now|today|please))?$/;
var HUB_RITUAL=[
 /^(?:start|begin|do|open|run|try|let us do|time for|ready for)\s+(?:my |the |today's |today )?(?:ritual|practice)(?:\s+(?:now|today|please))?$/,
 /^(?:what is|which is)\s+(?:my\s+)?(?:ritual|practice)(?:\s+(?:today|now|for today|for now))$/,
 /^(?:what is|which is)\s+(?:my\s+)?(?:ritual|practice)$/,
 /^what are\s+(?:my\s+)?(?:rituals|practices)(?:\s+(?:today|now|for today|for now))?$/];

/* WHAT ARE MY RELEASES. Reads the receipts, writes nothing. */
var HUB_REL=[
 /^(?:what are|what is|which are|show me|tell me|tell me about|read me|read out|list|name|give me|say)\s+(?:my |the )?(?:last |latest |recent |most recent |past |previous )?(?:one |two |few |couple of )?releases?(?:\s+(?:so far|lately|recently|this week|today|again|please))?$/,
 /^(?:my|the)\s+(?:last |latest |recent |most recent )?releases?$/,
 /^(?:what|which)\s+(?:have i|did i|have we)\s+(?:released|let go of|let go|put down|dropped)(?:\s+(?:so far|lately|recently|this week|today|before))?$/,
 /^(?:how are|how is)\s+my\s+releases?(?:\s+(?:going|doing|been))?$/,
 /^(?:what|anything)\s+(?:did i|have i)\s+(?:release|let go)(?:\s+(?:of\s+)?(?:lately|recently|today|this week|last))?$/,
 /^when\s+(?:was|is)\s+my\s+(?:last|latest|most recent)\s+release$/,
 /^(?:tell me|show me|read me)\s+what\s+i\s+(?:released|let go of|have let go of|have released)(?:\s+(?:lately|recently|so far))?$/];
/* TELL ME SOMETHING FROM THE KNOWLEDGE BASE. The Wisdom school is the name a
   person reads, and the old name is still the one they say. The one capture
   is an optional topic ("about courage"). */
var HUB_KBW='(?:the |my )?(?:knowledge base|knowledge|wisdom school|wisdom)';
var HUB_KNOW=[
 new RegExp('^(?:tell|give|show|read|teach|share)(?:\\s+me)?\\s+(?:something|a thing|one thing|a card|a law|a lesson|a fact|an idea|one)\\s+(?:from|out of|in|off)\\s+'+HUB_KBW+'(?:\\s+(?:about|on)\\s+(.+))?$'),
 new RegExp('^(?:tell|give|show|read|teach)\\s+me\\s+(?:something|a thing|a card|a law|one thing)\\s+(?:about|on)\\s+(.+?)\\s+from\\s+'+HUB_KBW+'$'),
 new RegExp('^(?:what does|what do)\\s+'+HUB_KBW+'\\s+(?:say|have|teach)(?:\\s+(?:about|on)\\s+(.+))?$'),
 /^(?:teach me|educate me)(?:\s+something)?(?:\s+(?:about|on)\s+(.+))?$/,
 /^(?:give me|pull|draw|pick|open)\s+(?:me\s+)?(?:a|one)\s+(?:wisdom|knowledge|wisdom school|knowledge base)\s+(?:card|lesson|law)()$/];
/* CREATE A NEW AFFIRMATION. The capture is the theme, "about courage". */
var HUB_AFF=[
 /^(?:(?:create|make|write|give|compose|get|build|do|start)\s+(?:me\s+)?)?(?:a\s+|an\s+|one\s+|another\s+)?(?:new\s+|fresh\s+|another\s+|more\s+)?affirmations?\b\s*(.*)$/,
 /^(?:i need|i want|i would like)\s+(?:a|an|one)\s+(?:new\s+)?affirmation\b\s*(.*)$/];
var HUB_AFF_NOT=/^(?:is|are|was|were|isn't|aren't|doesn't|don't|does|did|do|won't|keep|keeps|feel|feels|sound|sounds|never|always|broke|broken|suck|sucks)\b/;
/* RUN AN AUDIOBOOK. The only audiobook in the product is a release read
   aloud, so the capture is the story it is about, the way quick release's is. */
var HUB_AB=[
 /^(?:(?:do|run|start|begin|play|open|make|try|give me|get me)\s+(?:me\s+)?(?:a|an|the|my)\s+)?(?:audiobook|audio book)(?:\s+release)?\b\s*(.*)$/,
 /^(?:read|play|say)\s+(?:me\s+)?(?:a |my |the )?(?:quick )?releases?\s+(?:aloud|out loud|to me)\b\s*(.*)$/,
 /^(?:(?:do|run|start|begin|use|switch to|turn on|go to|give me|make)\s+(?:me\s+)?(?:the\s+|an\s+|a\s+)?)?audio\s+(?:mode|release)\b\s*(.*)$/,
 /^(?:do|run|start|make|give me|get me)\s+(?:me\s+)?(?:a |the |my )?(?:quick )?release\s+(?:as an audiobook|as an audio book|in audio(?: mode)?|with audio|with the voice|out loud|aloud)\b\s*(.*)$/];
/* LET ME TELL YOU A STORY, and the one phrase that ends it */
var HUB_STORY=[
 /^(?:let me|can i|could i|may i)\s+tell you\s+(?:a story|something|about something|about my day|what happened|a thing|about it)$/,
 /^tell you\s+(?:a story|something|what happened|about my day|about it)$/,
 /^(?:i have|i got|i've got|ive got)\s+(?:a story|something to tell you|something to say|something to share|something on my mind)(?:\s+for you)?$/,
 /^(?:can|could|may) i\s+(?:talk|vent|share|talk to you|vent to you|share something|talk to someone)$/,
 /^(?:story time|here is a story|here is something)$/];
var HUB_STORYEND=/^(?:stop|that is all|that is it|that is everything|i am done|i'm done|im done|i am finished|i'm finished|done|finished|all done|end|enough|that will do|that is enough|stop talking|stop the story|end the story|i am done talking|i'm done talking|i am through)(?: (?:now|talking|here|for now|please|there))?$/;
/* KEEP THE TALK, 24 December (CQ design T4). Inside a story its end already
   asked Keep this?; in ordinary talk "save this" fell through and was filed as
   one more line of the story. Read whole and never as a wish ("I want to keep
   this"), and never while a release is open, where "I'm done" is the release's. */
var HUB_KEEP=/^(?:(?:i am|i'm|im) (?:done|finished)(?: talking)?|(?:save|keep|remember) (?:this|that)(?: (?:story|talk|conversation|one))?|(?:save|keep) my (?:story|talk))(?: (?:now|for now|for today|for me|please))?$/;
function hubAskKeep(t,raw,ctx){
 return !ctx.running&&HUB_KEEP.test(t)&&!HUBD_WISH.test(String(raw||'').toLowerCase())?{arg:/^i/.test(t)?'done':''}:null;}
/* HIS STORY, HANDED BACK, 25 December (storyBack, engine/storyname.js): the
   app reads out his own sentences, so no model has to remember them. */
var HUB_STORYBACK=[
 /^(?:read|say|play|tell|give|repeat)\s+(?:me\s+)?(?:my story|the story|that|this|it|what i(?: just)? (?:said|told you))\s+back(?:\s+to me)?(?:\s+(?:now|again|please))?$/,
 /^(?:read|say|play)(?:\s+me)?\s+back\s+(?:to me\s+)?(?:my story|the story|that|what i(?: just)? (?:said|told you))(?:\s+(?:to me|now|again|please))*$/,
 /^what\s+(?:did i|have i)\s+(?:just\s+)?(?:say|said|tell you|told you)(?:\s+(?:so far|today|just now|again))?$/];
/* WHAT WERE WE ON, 22 December (engine/threads.js): the person asks where they
   left off, and CQ answers from the ledger of open threads. Anchored and short
   like every other request here, and the words are the ones tests/threads.js
   holds, so a story that happens to carry "where were we" inside a long
   sentence is never taken for it. "What are we talking about" is NOT here,
   on purpose: it is what a person says back to the old opener, and
   tests/srcconvo.js 1b caught the first cut of this list taking it for a
   request and dropping the turn. Only the past tense asks where we left off. */
/* not HUB_THREAD: ui/hub.js has an object of that name, and this list is now read when a turn is, not once at load */
var HUB_WEREON=[
 /^(?:what|where)\s+(?:were|was)\s+(?:we|i)\s+(?:on|at|up to|talking about|doing)(?:\s+(?:last time|before|yesterday|the other day|again))?$/,
 /^where\s+(?:did|do)\s+we\s+(?:leave off|leave it|stop|get to|finish)(?:\s+(?:last time|before|yesterday))?$/,
 /^(?:what|which)\s+(?:did we|have we|is|are)\s+(?:leave\s+)?open$/,
 /^where\s+(?:were|are)\s+we$/,
 /^(?:pick up|take me back to|go back to|remind me)\s+(?:from\s+)?where\s+we\s+(?:left off|were|stopped)$/,
 /^(?:go back to|take me back to|remind me)\s+what\s+we\s+were\s+(?:on|talking about|saying|discussing)$/];
/* PULL A THREAD, AND EVERY OTHER WAY HE ASKED, 31 December. "Let us pull on a thread", "can you pull a
   thread", "is the thread button working", "let us get back to my story" and "take me back to last time" were
   matched by nothing, so each went to the model as a story. Still anchored whole, as above: "he pulled a thread
   on my sweater" and "we left off work early" stay the story. HUB_LED is what he puts in front that hubNorm
   does not take off. */
var HUB_LED='^(?:(?:no|nah|alright|actually|anyway|yes|yeah|so|switching gears) )*(?:(?:can you|could you|can we|let us|i want you to|i need you to|i would like you to|i want to|why do not you|why don\'t you) )*';
var HUB_PULL=[
 '(?:pull up|pull|pick up|grab)(?: on)? (?:a different|one of my|a|the|that|one|another|my)(?: story)? threads?(?: (?:for me|with me|now|please|here|again|from last time))*$',
 '(?:another|a different)(?: story)? thread(?: please)?$',
 '(?:any|what)(?: story)? threads?(?: (?:do you have|have you got|for me))?(?: (?:today|now))?$',
 '(?:what did we (?:talk|speak) about|what were we (?:talking about|saying)|what was i saying) last time$',
 'do you remember (?:last time|what we (?:talked|spoke) about(?: last time)?)$',
 '(?:is|does) (?:the |your |this )?threads? button (?:even )?(?:work|working|broken)$',
 '(?:do you have|have you got|got) (?:any |some |a )?threads?(?: (?:that )?(?:you want to pull|you can pull|to pull|for me))?(?: (?:on|now))?$',
 '(?:continue|carry on|keep going|pick up|pick it up|start)(?: from)? (?:where we (?:left off|were|stopped)|last time)$',
 '(?:go|get) back to (?:my story|where we were|where we left off|last time)$',
 'take me back to (?:my story|last time|where we were)$'].map(function(s){return new RegExp(HUB_LED+s);});
/* the same asked by the thread's own name. The name goes back as arg, and one that is no saved thread and
   no earlier entry is left to the talk (hubThrPickup, ui/hubthread.js) */
var HUB_NAMEDTH=[
 '(?:(?:go|get) back to|take me back to) (?:the|my|that) ([a-z\']+(?: [a-z\']+)?) thing$',
 'take me (?:back )?(?:to )?(?:the )?last time (?:you|we) (?:were|was) (?:on|talking about) (?:the |my |that )?([a-z\']+(?: [a-z\']+)?) thing$',
 '(?:what do you mean )?we were (?:on|talking about) (?:the|my|that) ([a-z\']+(?: [a-z\']+)?) thing$'].map(function(s){return new RegExp(HUB_LED+s);});
function hubAskThreadWords(t){
 if(HUB_WEREON.concat(HUB_PULL).some(function(r){return r.test(t);}))return {arg:''};
 var m=hubFirst(HUB_NAMEDTH,t); return m&&{arg:m[1]};}
/* ASKED TO LEAD, 31 December: "are you asking me any questions", "do you have anything to say to me", "are
   you curious about my life", and a "hello?" into the silence after all of it. The hello only when it is the
   whole turn and the talk is under way: a first hello is a greeting and is answered as one. */
var HUB_LEADS=[
 'are you (?:even )?(?:asking me (?:any )?(?:questions|anything)|going to ask me (?:anything|something|a question|any questions))$',
 '(?:are you|are not you|aren\'t you) (?:even )?curious(?: at all)?(?: about (?:me|my [a-z\' ]{2,40}|anything|what(?: the (?:hell|heck))? is (?:going on|happening) (?:in|with) (?:my life|me)))?$',
 'ask me (?:something|anything|a question|a real question)$',
 '(?:you (?:can )?(?:take the )?lead|can you (?:take the )?lead|lead the way)$',
 '(?:do not|don\'t) you have (?:any )?questions?(?: for me)?$',
 'do you want to know (?:anything|something) about me$',
 'what do you want to know(?: about me)?$',
 'say something$',
 '(?:do|have) you (?:have |got )?(?:anything|something) (?:(?:you want )?to (?:say|ask)(?: to)?(?: me)?|for me)$',
 '(?:do you want to|are you going to) ask me (?:anything|something|a question|any questions)$',
 '(?:do you have|have you got|got) (?:any |some )?questions?(?: for me)?$'].map(function(s){return new RegExp(HUB_LED+s);});
function hubAskLead(t,raw,ctx){
 if(ctx.underway&&/^hello(?: (?:hello|cq|seaq))*$/.test(t))return {arg:'hello'};
 /* "can you" is taken off before this, so the bare word is read with what was said */
 if(!HUB_LEADS.some(function(r){return r.test(t);})&&!(t==='lead'&&/^\W*can you (?:take the )?lead\W*$/i.test(raw)))return null;
 return {arg:/curious/.test(t)?'curious':''};}
/* NOT AN ANSWER to a thread question, 31 December: "what AC?", "switching gears, let us talk" and a
   complaint at her were each taken as the next rung of the ladder and answered "take me to one time it
   happened". A question back, a change of subject or words aimed at her go to the talk. */
function hubNotAnswer(text){
 var raw=String(text==null?'':text), t=hubNorm(raw);
 return /\b(?:switching gears|change the subject|different (?:topic|subject)|let(?:'s| us) talk)\b/i.test(raw)
  ||(/\?\s*$/.test(raw)&&/^(?:what|why|who|how|where|are|is|do|does|did)\b/.test(t))||lucAimed(raw);}
/* WHAT DOES HER OWN LINE MEAN, 31 December. "What parents thing?" and "what is the subject?" straight after
   she named a thread went to the model, which is sent no thread on a story turn and so asked him what he
   meant by his own. null, or {name}: '' is a bare "what do you mean", which the caller answers only right
   after such a line; a name is answered when it is a saved thread's. Whole turn only, so "what do you mean,
   she said" stays the story. */
function hubThreadMeant(text){
 var t=hubNorm(text).replace(/(?: (?:hello|hi))+$/,'').replace(/^(?:(?:no|nah|wait|sorry) )+/,'').replace(/^when you say [a-z' ]{2,40}? (?=what )/,'');
 if(!t||t.split(' ').length>12)return null;
 if(/^(?:what do you mean(?: by (?:that|this|it))?|what is (?:the |your )?subject|what subject|(?:what|which) (?:thing|one)|what (?:was|is) (?:that|this|it)(?: about)?|what was (?:i|that) (?:saying|about))$/.test(t))return {name:''};
 var m=/^(?:(?:what|which)(?: do you mean(?: by)?)?)(?: the| that| my)? ([a-z']+(?: [a-z']+)?) (?:thing|story|stuff)$/.exec(t);
 return m?{name:m[1]}:null;}
/* A REQUEST AFTER HER NAME AT THE END OF A LONGER TURN, 31 December: "...really has to be fixed. Okay, hey
   CQ, let us pick up from where we left off" was over sixteen words and so no request at all. Only the two
   thread asks are read this way, only after a greeting and her name or her name opening a sentence, and never
   reported of somebody else. head is what came before it, still theirs. */
var HUB_NAMECALL=/(?:\b(?:hey|ok|okay|hi|hello)[ ,]+(?:cq|c q|seaq|sea q|ac|a c)\b|[.!?]\s+(?:cq|seaq)\b)/gi;
function hubTail(text){
 var raw=String(text==null?'':text), m, at=-1; HUB_NAMECALL.lastIndex=0;
 while((m=HUB_NAMECALL.exec(raw)))at=m.index;
 if(at<0)return null;
 var head=raw.slice(0,at+(/^[.!?]/.test(raw.charAt(at))?1:0)).trim(), tail=raw.slice(at).replace(/^[.!?]\s+/,'');
 if(!head||/\b(?:said|says|asked|asks|told (?:me|him|her|them)|yelled|texted)\s*[,:]?\s*["\u201c]?$/i.test(head))return null;
 return {head:head,tail:tail};}
/* WHAT CAN YOU DO, and the one follow up. The finding that added them (UX
   review of 0c1ac6dd9, 22 December): nothing on the page said what CQ could run
   and "what can you do" matched no command, so it went to the model as a
   story. A plea ("help me", "I need help") is deliberately NOT here: that
   belongs to the safety door, which runs before this file, and a matcher must
   never be the thing that answers it with a menu. MORE is only read while the
   menu was the last thing said (ctx.helped), so a stray "more" in a story is
   never a request. */
var HUB_HELP=/^(?:what can you do|what can i say|what can i ask|what can i ask you|what can i ask for|what can i do|what can i do here|how do i use you|how do i use this|what are my options|show me what you can do|tell me what you can do)(?: (?:here|now|for me|please))?$/;
/* THE TOUR, 22 December, the owner's first arrival ruling: the tutorial on the
   Story page opens by itself once and these words open it again from anywhere.
   A bare "help" moved here from the menu above: the menu is one sentence away
   through "what can you do", and a plea ("help me", "I need help") is still
   not matched by anything in this file, since each pattern is anchored whole. */
var HUB_TOUR=[
 /^(?:show|take)(?: me)? (?:around|on a tour|through)(?: the (?:app|software|place|page|screen))?$/,
 /^(?:give me|take|do|start|begin|run|replay|play|show me|show|open|redo|restart|see|watch|run through)(?: me)?(?: on)? (?:a |the |that |this )?(?:tour|tutorial|walkthrough|walk through|intro)(?: again)?$/,
 /^(?:the )?(?:tour|tutorial|walkthrough|intro)(?: again| please)?$/,
 /^(?:help|how does this work|how does it work|where do i start|how do i start)$/];
var HUB_MORE=/^(?:more|more please|tell me more|what else|what else can you do|what else can i say|anything else|what more|go on|keep going)$/;
/* BACK TO CQ from wherever the person is. "take me home" is already a show
   (HUB_SURFACE.home), the same destination, so it is read there first. */
var HUB_BACK=/^(?:go back|back|back to you|back to cq|back to seaq|back to the story|back to story|back home|go home|go back home|go back to cq|go back to seaq|go back to you|go back to the story|take me back|take me back to cq|take me back to seaq|take me back to you|take me back home|bring me back|bring me home|return home|return to cq|return to seaq|return to you|come back)$/;
/* TWO ASKS IN ONE BREATH, and the two avatar readers */
var HUB_WHERE=/^(?:(?:tell me|show me)\s+where\s+(?:my|the) avatar is|(?:tell me\s+)?where is (?:my|the) avatar)(?:\s+(?:at|now))?$/;
var HUB_CHALS=/^(?:(?:tell me|show me|read me|list|what|which)\b[a-z ']*\bavatar\b[a-z' ]*\bchallenges\b[a-z ']*|(?:tell me|show me|read me|list|what|which)\b[a-z ']*\bchallenges\b[a-z ']*\bavatar\b[a-z ']*|(?:my|the) avatar(?:'s)? challenges)$/;
var HUB_RELAT=/^(?:(?:tell me|show me|what|which)\b[a-z ']*?\breleases?\b[a-z ']*?\bavatar(?:'s)?\s+(root|sacral|solar|heart|throat|third eye|crown)\b[a-z ']*)$/;
var HUB_SECOND=/\b(?:(?:and|then)\s+)?(?:tell me|show me|where is|how is|what is|what are|which)\b/;
/* THE FIGURES THE PAGES SHOW, 24 December (CQ design T3). "What's my CQ" fell
   through to the model, which could not see the page. Every one is anchored
   whole and says my or I: "what is CQ" asks what the word means and stays
   the conversation's, and "what are my points against his money" is a story.
   tests/fixtures/cqstories.json holds the sentences that must start nothing. */
var HUB_OF='(?:what is|what are|whats|tell me|show me|read me|give me|say|how is|how high is|how are) my ';
var HUB_NOW='(?: (?:right now|now|today|at|doing|so far|please|again))*$';
var HUB_FIG=function(w){return new RegExp('^(?:'+HUB_OF+'|my )(?:'+w+')'+HUB_NOW);};
var HUB_CQ=[HUB_FIG('(?:current )?(?:(?:c ?q|coherence)(?: score| number)?|score)')];
var HUB_DQ=[HUB_FIG('(?:current )?(?:d ?q|shadow weight)(?: score| number)?')];
var HUB_LAWS=[HUB_FIG('(?:two |three |few )?(?:lowest|weakest) laws?'),
 /^(?:which|what)(?: of my)? laws are (?:my )?(?:the )?(?:lowest|weakest)$/];
var HUB_ARCH=[HUB_FIG('archetypes?'),/^(?:which|what) archetypes? am i$/,/^who (?:is|are) my archetypes?$/];
var HUB_POINTS=[HUB_FIG('points'),/^how many points (?:do i have|have i got|have i earned|have i)(?: (?:now|today|so far))*$/];
var HUB_DID=[/^(?:what have i|what did i) (?:achieved?|earned?|unlock(?:ed)?)(?: (?:so far|lately|today|this week))*$/,/^(?:what are|tell me|list|read me) my (?:achievements|badges)(?: so far)?$/];
var HUB_DOING=/^how am i (?:doing|going|getting on)(?: (?:right now|now|today|so far|lately|this week))*$/;
/* WHAT THE EXAM STILL MISSED, 24 December. The sun sign, the chosen stack and
   the daily summary's own lines, each read off the page that draws it, and two
   things CQ can not do, said plainly instead of left to a model that might say
   it did. Anchored whole, as every one above is. */
var HUB_SUN=[HUB_FIG('(?:sun|star|zodiac) sign'),/^(?:what|which) (?:(?:sun|star|zodiac) )?sign am i$/];
var HUB_WHO=[/^who am i$/,HUB_FIG('stack')];
var HUB_MORNING=[/^(?:read|give|tell|show)(?: me)? my (?:morning|morning summary)(?: (?:now|today|please))?$/,/^what is my morning summary$/];
/* THE DAY'S SUMMARY, 25 December (ui/hubday.js). "Show me my summary" stays the
   page (HUB_SHOW): these ask to be told. */
var HUB_TODAY=[/^(?:(?:read|give|tell)(?: me)?|show me) (?:(?:my|a|the) )?(?:daily (?:summary|reading)|today's summary|summary (?:for|of) (?:today|my day))(?: (?:now|today|please))?$/,
 /^(?:(?:read|give|tell)(?: me)?) (?:my|the) summary(?: (?:now|today|please))?$/,
 /^(?:(?:what is )?(?:my )?daily (?:summary|reading)|what is (?:my |today's )summary)(?: (?:today|please))?$/,
 /^what (?:did i|have i) (?:do|done) today(?: so far)?$/,
 /^how (?:was|is) (?:today|my day)(?: looking| going)?$/,/^how did (?:today|my day) go$/,
 /^(?:tell me about|sum up|summarise|summarize) (?:today|my day)$/];
/* only the app's own numbers: "put my kids to bed at 8" is an evening */
var HUB_SETNUM=/^(?:set|put|change|move|turn) my (?:c ?q|d ?q|coherence|shadow weight|score|anger|shame|guilt|fear|grief|apathy|desire|pride|craving|sadness|anxiety|[a-z]+ law|law of [a-z]+) (?:down |up |back )?(?:to|at) (?:a )?(?:\d+|zero|one|two|three|four|five|six|seven|eight|nine|ten)$/;
var HUB_REMIND=/^(?:remind me|set (?:me )?(?:a|an) (?:reminder|alarm)|set my alarm)(?: to [a-z' ]+?)? (?:(?:(?:at|in|for|on|every) )?(?:\d{1,4}|one|two|three|four|five|six|seven|eight|nine|ten|noon|midnight|an hour|half an hour|day|night|the morning|the evening|(?:sun|mon|tues|wednes|thurs|fri|satur)day|tomorrow|tonight|am|pm|o'clock|minutes?|hours?|morning|evening)(?: |$))+$/;
/* EVERY PAGE BY THE NAME ON ITS DOOR, 24 December (CQ design T9). The names
   are read off TABDEF and TABEXTRA (engine/core.js), so a page added there
   opens by name with nothing written here. HUB_PAGE_TOO is only what people
   say for a page that is not its name. */
var HUB_PAGE_TOO={'wisdom school':'knowledge base',knowledge:'knowledge base',questions:'refine cq',intake:'refine cq','intake page':'refine cq',badges:'achievements'};
/* names that are also ordinary words: "go to the games" is a day out */
var HUB_PAGE_PLAIN=/^(?:games|clients|character|quick)$/;
var HUB_PAGE=/^(open|show me|pull up|bring up|switch to|jump to|let me see|can i see|go to|take me to)(?: the| my)? (.+?)( page| tab| screen| view)?$/;
/* a screen that is no tab of its own still opens by name: every question,
   under the Avatar's Refine CQ (TABFOLD, engine/core.js) */
var HUB_PAGE_DOOR=[{k:TAB.QUESTIONS,nm:'Refine CQ'}];
function hubPages(){return TABDEF.concat(Object.keys(TABEXTRA).map(function(k){return TABEXTRA[k];}),HUB_PAGE_DOOR);}
function hubPageOf(name){
 var n=HUB_PAGE_TOO[name]||name;
 return hubPages().filter(function(T){return T.nm.toLowerCase()===n;})[0]||null;}
/* the same pages for the reply model to name (engine/cqplug.js). A closed page
   and one whose name is an ordinary word are left out, and the page is asked about first: a guess never moves anyone */
function hubPageNets(){
 return hubPages().filter(function(T){return !T.held&&T.k!==TAB.STORY&&!HUB_PAGE_PLAIN.test(T.nm.toLowerCase());}).map(function(T){
  return {name:'open-'+T.nm.toLowerCase().replace(/[^a-z0-9]+/g,'-'),arg:T.nm.toLowerCase(),offer:'Open '+T.nm+'?'};});}
function hubAskPage(t,raw){
 var m=HUB_SHOW.exec(t)||HUB_BARE.exec(t)||HUB_WHEREAT.exec(t); if(m)return {arg:HUB_SURFACE[m[1]]||''};
 m=HUB_PAGE.exec(t); var T=m&&hubPageOf(m[2]); if(!T)return null;
 var go=/^(?:go to|take me to)$/.test(m[1]);
 /* "I want to go to clients" is a wish and not a request, unless it says open */
 if(m[1]!=='open'&&!m[3]&&HUBD_WISH.test(String(raw||'').toLowerCase()))return null;
 if(go&&!m[3]&&HUB_PAGE_PLAIN.test(m[2]))return null;
 return {arg:T.nm.toLowerCase()};}
/* THE DIALS, ASKED FOR, 28 December. His words: "be hooked into all the
   instrument panels. So if I ask how's my balance, she can go, you're leaning
   a little feminine, would you like to talk about what that means?" Whole and
   with my in it, so "what is balance" asks for the word (hubAskWord2) and a
   story about balance stays a story. */
var HUB_DIALS='balance|radiance|vitality|awareness|will|energy|flow|orientation|compass';
var HUB_DIALW=new RegExp('^(?:a |an |the )?(?:'+HUB_DIALS+')$');
var HUB_DIAL=[
 new RegExp('^(?:how is|how are|what is|what about|tell me|tell me about|read me|what does|check) my (?:current )?('+HUB_DIALS+')(?: (?:score|reading|number))?(?: (?:say|saying|doing|looking|at|today|now|right now|so far|please))*$'),
 /^how am i (balanc)ed(?: (?:today|now|right now))?$/];
function hubAskDial(t){var m=hubFirst(HUB_DIAL,t); return m&&{arg:m[1]==='balanc'?'balance':m[1]};}
/* HOW DO I LIFT A DIAL, 29 December, the owner's test question: "What would help me improve my radiance?"
   It went to the reply model, which is sent no dial. Whole and with my in it, so a story stays a story. */
var HUB_UPW='(radiance|vitality|awareness|will|energy|flow|balance|stress|cq|dq)(?: score| level| reading| number)?';
var HUB_UPV='(?:improve|raise|lift|increase|boost|grow|lower|reduce|ease|help|work on|build)';
var HUB_UP=[
 new RegExp('^what (?:would|will|could|can|might) help (?:me )?(?:to )?'+HUB_UPV+' my '+HUB_UPW+'$'),
 new RegExp('^how (?:do|can|could|would|should) i '+HUB_UPV+' my '+HUB_UPW+'$'),
 new RegExp('^(?:what can i do|what should i do|what do i do) (?:about|for|to '+HUB_UPV+') my '+HUB_UPW+'$'),
 new RegExp('^why (?:is|are) my '+HUB_UPW+' (?:so )?(?:low|high|down|up|impaired|moderately impaired|heavily impaired|blocked|stuck)$'),
 /^why am i (?:so )?(stress)ed(?: out)?$/,
 /^(?:how is|what is) my (stress)(?: level| score| reading)?(?: today| now| right now)?$/,
 /^how (stress)ed am i(?: today| now| right now)?$/];
function hubAskUp(t){var m=hubFirst(HUB_UP,t); return m&&{arg:m[1]};}
/* words the app shows that the word list has no line for */
var HUB_SAYW={
 stress:'Stress is your body gearing up to meet something. In this app, what it leaves behind is the charge you carry.',
 flowing:'Flowing means a place is open: little or nothing held, and the flow moves through.',
 sleepscape:'A sleepscape is a sleep journey you play to wind down. Say play a sleepscape to start one.'};
function hubSayWord(w){
 if(HUB_SAYW[w])return HUB_SAYW[w];
 /* the words without a range: two tables draw the lines in two places */
 var n=NERVE5.filter(function(x){return x.k!=='open'&&x.nm===w;})[0];
 return n?n.nm.charAt(0).toUpperCase()+n.nm.slice(1)+' means '+n.say+'.':'';}
/* A SEAT'S TONE, "what is the harmonic register of my heart chakra", and play it */
var HUB_SEATW='(root|sacral|solar plexus|solar|heart|throat|third eye|brow|crown)';
var HUB_SEATK={root:'root',sacral:'sacral','solar plexus':'solar',solar:'solar',heart:'heart',throat:'throat','third eye':'eye',brow:'eye',crown:'crown'};
var HUB_SEATX='(?: (?:chakra|seat|center))?';
var HUB_TONEQ=[
 new RegExp('^(?:what is|tell me|give me|name|what about)(?: the)? (?:harmonic register|harmonic tone|tone|frequency|hertz|sound) (?:of|for)(?: my| the)? '+HUB_SEATW+HUB_SEATX+'(?: please)?$'),
 new RegExp('^what (?:tone|frequency|hertz) is (?:my|the) '+HUB_SEATW+HUB_SEATX+'$'),
 new RegExp('^(?:what is|tell me)(?: my| the)? '+HUB_SEATW+HUB_SEATX+' (?:tone|frequency|harmonic register)$')];
var HUB_TONEP=[
 new RegExp('^(?:play|sound|hear|let me hear)(?: me)?(?: the| my)? '+HUB_SEATW+HUB_SEATX+' (?:tone|frequency|harmonic register|register|sound)(?: please)?$'),
 new RegExp('^(?:play|sound)(?: me)?(?: the| my)? '+HUB_SEATW+' chakra(?: please)?$'),
 new RegExp('^(?:play|let me hear)(?: me)? (?:the )?(?:tone|frequency|harmonic register) (?:of|for)(?: my| the)? '+HUB_SEATW+HUB_SEATX+'(?: please)?$')];
function hubAskTone(t){
 var m=hubFirst(HUB_TONEQ,t), play=false; if(!m){m=hubFirst(HUB_TONEP,t); play=!!m;}
 return m?{arg:HUB_SEATK[m[1]]+(play?'|play':'')}:null;}
/* WHAT DOES THAT WORD MEAN, "what does radiance mean": only a word the app
   itself has a meaning for, asked whole, so "what does he mean" is nobody's */
var HUB_WORDQ=[
 /^what does (?:a |an |the |my )?([a-z ]+?) mean(?: here| please)?$/,
 /^what do you mean by (?:a |an |the )?([a-z ]+)$/,
 /^explain (?:to me )?what (?:a |an |the )?([a-z ]+?) (?:is|means)$/,
 /^(?:what is|explain) (?:(?:a|an|the) )?([a-z ]+?)(?: please)?$/];
function hubTerm(w){
 w=String(w||'').replace(/^(?:a|an|the|my) /,'').trim(); if(!w)return null;
 var g=function(x){return GLOSS.filter(function(e){return e.t.toLowerCase()===x;})[0];};
 var u=unpackAll(), e=u['rail:'+w]?null:g(w);
 var d=hubSayWord(w)||u['rail:'+w]||(e&&e.d)||u['char:'+w]||u[w];
 return d?{w:w,d:d}:null;}
function hubAskWord2(t){var m=hubFirst(HUB_WORDQ,t); return m&&hubTerm(m[1])?{arg:m[1]}:null;}
/* THE WEEK'S CHALLENGES, 28 December: "If I asked her to remind me of my
   challenges for the week, she should be able to do that too." A read, never
   a reminder being set. The avatar's challenges stay their own ask. */
var HUB_WEEKW='(?: (?:for (?:the|this) week|this week|today|right now))?';
var HUB_WEEKCHAL=[
 new RegExp('^(?:remind me (?:of|about)|what are|what is|tell me|read me|list|show me|give me) (?:my |the )?(?:weekly )?challenges?'+HUB_WEEKW+'$'),
 new RegExp('^remind me what (?:my|the) (?:weekly )?challenges? (?:are|is)'+HUB_WEEKW+'$'),
 new RegExp('^what (?:weekly )?challenges? (?:do i have|have i got|am i on)'+HUB_WEEKW+'$')];
/* THE CARDS' WORDS, 24 December (engine/cqplug.js, CQ design D1). Each ask is
   on the card of the thing it asks about, and ui/hub.js and ui/hubdel.js plug
   in what answers it. The cards are walked in the order they stand here and
   the first that fits wins: delete first, because its verb opens the turn;
   the audiobook before the quick release, for the reason at the top. */
function hubTheme(s){
 return s.replace(/^(?:please\s+)?(?:on|about|for|of|with|from|around|regarding|over|to do with|to deal with|to handle)\s+/,'').replace(/\s+(?:please|now|today)$/,'').trim();}
function hubFirst(list,t){for(var i=0,m;i<list.length;i++){m=list[i].exec(t); if(m)return m;} return null;}
function hubAskAudio(t){
 var m=hubFirst(HUB_AB,t); if(!m)return null;
 var ab=String(m[1]||'').trim();
 if(HUB_QR_NOT.test(ab))return false;
 /* a ritual's audiobook is the ritual read aloud, not a release (engine/ritsay.js) */
 if(/\b(?:rituals?|practices?)\b/.test(ab))return null;
 var ac=cqSplitCount(hubTheme(ab)), ao={arg:ac.rest}; if(ac.n!==null)ao.n=ac.n;
 return ao;}
/* RELEASE IT, 25 December, the walk as a new tester: said straight after a story
   it was filed as one more line of the story and CQ asked "What did you do?".
   Whole and never as a wish: "I just want to let it go" is the story. */
var HUB_RELIT=/^(?:yes )?(?:release (?:it|this|that)|let (?:it|this|that) go)(?: (?:now|please|then))?$/;
function hubAskQr(t,raw,ctx){
 if(HUB_RELIT.test(t))return (ctx&&ctx.running)||HUBD_WISH.test(String(raw||'').toLowerCase())?null:{arg:''};
 var m=HUB_QR1.exec(t)||HUB_QR2.exec(t); if(!m)return null;
 var rest=String(m[1]||'').trim(), then=null, sm=HUB_SECOND.exec(rest);
 if(HUB_QR_NOT.test(rest))return false;
 if(sm){
  var second=hubIntent(rest.slice(sm.index).replace(/^(?:and|then)\s+/,'')), sa=second&&cqAsk(second.intent);
  if(sa&&sa.ask.also){then=second; rest=rest.slice(0,sm.index).trim();}}
 rest=rest.replace(/(?:^|\s+)please$/,'').replace(/^for (?:me|us)\b\s*/,'').replace(/\s+for (?:me|us)$/,'');
 var c=cqSplitCount(rest), out={arg:hubTheme(c.rest)};
 if(c.n!==null)out.n=c.n; if(then)out.then=then;
 return out;}
function hubAskAff(t){
 var m=hubFirst(HUB_AFF,t); if(!m)return null;
 var th=String(m[1]||'').trim();
 if(HUB_AFF_NOT.test(th))return false;
 return {arg:th.replace(/^(?:please\s+)?(?:about|for|on|around|of|to help with|that says|to say|regarding|with|using|from)\s+/,'').replace(/^(?:my|the)\s+/,'').replace(/\s+(?:please|now|today)$/,'').trim()};}
cqPlug({id:'delete',asks:[{name:'del',kind:'job',words:function(t,raw){var d=hubDel(t,raw); return d&&{arg:d.arg};}}]});
cqPlug({id:'release',asks:[
 /* a named grip is read first, off the words as said (engine/grip.js): "I want to" is filler to hubNorm */
 {name:'grip',kind:'read',words:function(t,raw,ctx){var g=!ctx.running&&gripRead(raw); return g?{arg:g.thing,how:g.how}:null;}},
 {name:'audio',kind:'job',net:'audiobook',offer:'Want an audiobook release?',words:hubAskAudio},
 {name:'qr',kind:'job',net:'quick-release',offer:'Want a quick release?',words:hubAskQr}]});
cqPlug({id:'avatar',asks:[
 {name:'challenges',kind:'read',net:'avatar-challenges',also:true,words:[HUB_CHALS]},
 {name:'relat',kind:'read',also:true,words:function(t){var m=HUB_RELAT.exec(t); return m&&{arg:m[1]};}},
 {name:'avatar',kind:'read',net:'avatar-status',also:true,words:[HUB_AVATAR,HUB_WHERE]}]});
var HUB_LAWSAY=/^(?:(?:which|what) law is (?:that|this|it|at work(?: here)?)|what is that law(?: called)?)$/;
var HUB_LAWFROM=/^(?:where does (?:that|this|that law) come from|who says(?: that)?|is (?:that|this) (?:science|proven|true))$/;
/* a law of nature by name; any other "law of" is left to the wisdom school */
function hubAskLaw(t){var m=/^(?:what is|what about|tell me about|explain) the law of ([a-z& ]+)$/.exec(t), c=m&&lawNamed(m[1]); return c?{arg:c}:null;}
cqPlug({id:'record',asks:[
 /* only while the surgery is open: these are ordinary words any other time */
 {name:'surgdeep',kind:'read',words:function(t,raw,ctx){return ctx.surg&&(HUB_DEEP.test(t)||lucRead(raw).deep)?{arg:''}:null;}},
 {name:'surgfit',kind:'read',words:function(t,raw,ctx){return ctx.surg&&HUB_FITS.test(t)?{arg:'yes'}:ctx.surg&&HUB_NOFIT.test(t)?{arg:'no'}:null;}},
 {name:'surgtone',kind:'read',words:[HUB_TONE]},
 /* a law is named only when it is asked for (engine/lawsee.js) */
 {name:'lawsay',kind:'read',words:[HUB_LAWSAY]},{name:'lawwhat',kind:'read',words:hubAskLaw},
 {name:'lawfrom',kind:'read',words:function(t,raw,ctx){return ctx.surg&&HUB_LAWFROM.test(t)?{arg:''}:null;}},
 {name:'sabs',kind:'read',also:true,words:HUB_SABS},
 {name:'heaviest',kind:'read',net:'heaviest-pattern',also:true,words:HUB_HEAVY.concat(HUB_HEAVYX)},{name:'changed',kind:'read',net:'what-changed',also:true,words:HUB_CHANGED},
 {name:'cq',kind:'read',net:'cq-score',also:true,words:HUB_CQ},{name:'dq',kind:'read',net:'dq-score',also:true,words:HUB_DQ},
 {name:'laws',kind:'read',net:'lowest-laws',also:true,words:HUB_LAWS},{name:'doing',kind:'read',net:'progress-so-far',also:true,words:[HUB_DOING]},
 {name:'today',kind:'read',words:HUB_TODAY},
 {name:'morning',kind:'read',net:'morning-summary',words:HUB_MORNING}]});
cqPlug({id:'record',asks:[
 {name:'dialup',kind:'read',words:hubAskUp},
 {name:'dial',kind:'read',words:hubAskDial},
 /* reached only by the yes to "would you like to talk about it" */
 {name:'dialmean',kind:'read',words:function(){return null;}},
 {name:'seattone',kind:'read',words:hubAskTone},
 {name:'toneplay',kind:'read',words:function(){return null;}}]});
cqPlug({id:'pages',asks:[
 {name:'show',kind:'read',net:hubPageNets,words:hubAskPage},
 {name:'back',kind:'read',words:[HUB_BACK]}]});
cqPlug({id:'cq',asks:[
 /* more is read only while the menu was the last thing said */
 {name:'more',kind:'read',words:function(t,raw,ctx){return ctx.helped&&HUB_MORE.test(t)?{arg:''}:null;}},
 {name:'help',kind:'read',net:'what-cq-can-do',words:[HUB_HELP]},{name:'tour',kind:'read',net:'app-tour',offer:'Want the tour?',words:HUB_TOUR},
 {name:'thread',kind:'read',net:'where-we-left-off',words:hubAskThreadWords},
 {name:'lead',kind:'read',words:hubAskLead},
 {name:'setnum',kind:'read',words:[HUB_SETNUM]},{name:'remind',kind:'read',words:[HUB_REMIND]}]});
/* GO DEEPER, 24 December (engine/srclucid.js): a request, answered by the model
   with the aim this sets and never by "what do you mean by that" */
cqPlug({id:'deeper',asks:[{name:'deeper',kind:'read',words:function(t,raw){return lucRead(raw).deep?{arg:''}:null;}}]});
cqPlug({id:'ritual',asks:[{name:'ritual',kind:'read',net:'todays-ritual',words:HUB_RITUAL}]});
cqPlug({id:'ritual',asks:[{name:'weekchal',kind:'read',words:HUB_WEEKCHAL}]});
cqPlug({id:'receipts',asks:[{name:'releases',kind:'read',net:'past-releases',also:true,words:HUB_REL}]});
cqPlug({id:'wisdom',asks:[{name:'know',kind:'read',net:'wisdom-card',words:function(t){
 var m=hubFirst(HUB_KNOW,t); return m&&{arg:String(m[1]||'').replace(/^(?:the |my |a |an )/,'').trim()};}}]});
cqPlug({id:'affirmation',asks:[{name:'aff',kind:'job',net:'new-affirmation',offer:'Want a new affirmation?',words:hubAskAff}]});
/* the first ask only opens the listening; the job is keeping it once they stop */
cqPlug({id:'story',asks:[{name:'story',kind:'read',net:'tell-a-story',offer:'Want to tell me a story?',words:HUB_STORY},
 {name:'storyback',kind:'read',words:HUB_STORYBACK},
 {name:'keep',kind:'job',net:'keep-this-talk',offer:'Want to keep this talk?',words:hubAskKeep}]});
cqPlug({id:'stack',asks:[{name:'archetype',kind:'read',net:'archetypes',also:true,words:HUB_ARCH},
 {name:'sun',kind:'read',net:'sun-sign',words:HUB_SUN},{name:'stack',kind:'read',net:'chosen-stack',words:HUB_WHO}]});
cqPlug({id:'progress',asks:[{name:'points',kind:'read',net:'points',also:true,words:HUB_POINTS},{name:'achieved',kind:'read',net:'achievements-earned',also:true,words:HUB_DID}]});
/* THE QUEST, 24 December (ui/questui.js has the hands). Every form names the
   word quest except the level, which is asked with its own number or by "my
   level", so a story about somebody's quest starts nothing. A level has no net:
   its size is the person's, so the model may never bring one up. */
var HUB_QUEST=[/^(?:what is|which is|tell me|tell me about|show me|read me|how is|where am i (?:on|in|with)|what day (?:am i on|is it) (?:in|on|of|for))\s+(?:my|today's|the)\s+(?:side\s+)?quest(?:\s+(?:going|today|now|right now|again))*$/,
 /^(?:do i have|am i on)\s+a\s+quest(?:\s+(?:today|now|on|right now))*$/];
var HUB_QUESTWHY=/^(?:why (?:this|that|my|do i have this|am i on this|did you (?:pick|give me|choose) (?:this|that))\s+quest|why is (?:this|that) my quest|what is my quest for)$/;
var HUB_QUESTSHOW=/^(?:(?:open|show me|take me to|go to)\s+(?:my\s+)?(?:quests|quest page|quest screen)|(?:give me|offer me|start|show me|find me|choose|pick|i want)\s+a\s+(?:new\s+)?quest)$/;
/* THEIR QUESTS, ALL OF THEM, 31 December, the owner: "show me my quests" left
   Story for the Avatar page while "show me my secrets" opened the panel beside
   SeaQ. A command that names a panel opens that panel where the person is
   (ui/secret.js). "Open", "go to" and "take me to" still mean the page, so
   this is asked before HUB_QUESTSHOW and takes the show, the read and the bare
   words only. arg is 'side' when they asked for those alone. */
var HUB_QUESTS=[/^(?:(?:show(?: me)?(?: up)?|bring up|pull up|read(?: me)?|tell me|what are|what're) )?(?:(?:all )?(?:of )?)my (?:(side|main) )?quests(?: (?:please|now))?$/,
 /^what (?:(side|main) )?quests (?:do i have|have i got|am i on)(?: (?:please|now))?$/];
var HUB_QUESTACT=/^(pause|resume|restart|continue|unpause|stop|end|quit|cancel|drop)\s+(?:my|the|this)\s+quest(?:\s+(?:for now|now|today|again))?$/;
var HUB_QUESTLV=/^(?:change|set|move|switch|put|turn|make|take)\s+(?:my|the)\s+(?:quest(?:'s)?\s+)?(level|quest)(?:\s+(?:up|down))?(?:\s+to)?(\s+level)?(?:\s+(1|2|3|one|two|three))?$/;
var HUB_QUESTADD=/^(?:add|put)\s+(.{2,120}?)\s+(?:to|in|into)\s+(?:my|the|this)\s+quest$/;
function hubQuestAct(w){return function(t){var m=HUB_QUESTACT.exec(t); return m&&w.indexOf(m[1])>=0?{arg:''}:null;};}
/* "What should I work on?", answered any time (engine/questpick.js) */
var HUB_WORKON=[/^(?:what|where) (?:should|do|can|shall) (?:i|we) (?:work on|start|focus on|tackle|release|begin)(?: (?:first|next|now|today|here))*$/,
 /^what (?:do|would) you (?:think|say|suggest|recommend) (?:i|we) (?:should )?(?:work on|start with|focus on)(?: (?:first|next|now|today))*$/,
 /^what (?:is|should be) (?:my |the )?next (?:thing )?(?:to work on|for me)$/];
cqPlug({id:'quest',asks:[{name:'workon',kind:'read',net:'what-to-work-on',words:HUB_WORKON},{name:'quest',kind:'read',net:'my-quest',words:HUB_QUEST},{name:'questwhy',kind:'read',net:'why-this-quest',words:[HUB_QUESTWHY]},
 {name:'quests',kind:'read',words:function(t){var m=hubFirst(HUB_QUESTS,t); return m&&{arg:m[1]||''};}},
 {name:'questshow',kind:'read',net:'choose-a-quest',offer:'Want to see your quest page?',words:[HUB_QUESTSHOW]},
 {name:'questpause',kind:'job',net:'pause-quest',offer:'Want to pause your quest?',words:hubQuestAct(['pause'])},
 {name:'questresume',kind:'job',net:'resume-quest',offer:'Want to start your quest again?',words:hubQuestAct(['resume','restart','continue','unpause'])},
 {name:'queststop',kind:'job',words:hubQuestAct(['stop','end','quit','cancel','drop'])},
 {name:'questlevel',kind:'job',words:function(t){var m=HUB_QUESTLV.exec(t); if(!m||(m[1]==='quest'&&!m[2]&&!m[3]))return null;
  return {arg:({one:'1',two:'2',three:'3'})[m[3]]||m[3]||''};}},
 {name:'questadd',kind:'job',words:function(t){var m=HUB_QUESTADD.exec(t); return m&&{arg:m[1]};}}]});
/* WORDS SAID TO CQ AND NOT INTO THE STORY, 25 December: a plea to stop, or an
   order about the talk itself ("shut up", "new thread"). Each is answered where
   it always was, and none is a line of the entry (stSaid, ui/storyui.js). The
   whole turn has to be the order: "a new thread about my dad" names a subject
   and "that is not me" lands a verdict, so both stay. */
var HUB_ASIDE=/^(?:(?:please|just|cq|seaq|ok|okay|no) )*(?:shut up|be quiet|quiet|stop|stop it|stop talking|stop asking(?: me)?(?: (?:questions|that|this))?|leave me alone|enough|that is enough|never mind|nevermind|drop it)(?: (?:now|please|cq|seaq|already))*$/;
/* SMALL TALK IS NOT A STORY, 26 December. A tester's "yes" and "Can you help me let it go?" sat in the
   Journal among the lines about being yelled at, and would have been kept as part of them. Read on the words
   as said and not through hubNorm, which takes "can you" off the front as filler. */
var HUB_SMALL=/^(?:(?:yes|yeah|yep|yup|no|nope|ok|okay|sure|thanks|thank you|hi|hello|hey|hmm|um|uh|alright|all right|please|cool|right|good|fine|cq|seaq)(?: |$))+$/;
var HUB_SMALLASK=/^(?:(?:hi|hey|hello|ok|okay|so|yes|please|cq|seaq) )*(?:(?:can|could|will|would) you (?:please )?help(?: me)?|help me|i need help|can you hear me|are you there|how are you|what can you do|what should i do)(?: (?:please|now|let it go|let this go|release it|release this|with this|with that|with it|out|here|today|cq|seaq))*$/;
function hubSmall(text){
 var t=String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
 return !!t&&(HUB_SMALL.test(t)||HUB_SMALLASK.test(t));}
/* PUTTING CQ RIGHT IS NOT PART OF THE STORY, 26 December. With no reply model
   "no, that's wrong" and "you keep asking me the same thing" were filed as
   lines of the person's day, kept in the draft and committed with it. The
   whole turn has to be the correction or the complaint: "that's wrong, she was
   my sister" carries the story and stays, "it was wrong" is about the day, and
   "that is not me" still lands its verdict and stays. */
var HUB_PUSH_1="(?:(?:that|this)(?:'s|s| is)? (?:not (?:quite |really )?(?:right|true|correct|it)|wrong|incorrect)"
 +"|(?:that|this) isn't (?:right|true|correct|it)"
 +"|(?:(?:that's|thats|that is|this is) )?not what i (?:said|meant)"
 +"|i (?:didn't|did not|never) (?:say|said|mean) that"
 +"|you(?:'ve| have)? got (?:that|it|me) wrong"
 +"|you(?:'re|re| are) (?:wrong|not listening(?: to me)?|not hearing me|repeating yourself)"
 +"|you (?:misheard|misunderstood)(?: me)?"
 +"|you keep (?:asking|saying|repeating)(?: me)?(?: (?:that|this|yourself|the same (?:things?|questions?)(?: again)?))?"
 +"|you (?:have )?already (?:asked|said)(?: me)? that|you (?:asked|said)(?: me)? that already"
 +"|stop (?:repeating yourself|saying that|asking(?: me)?(?: (?:that|this|questions|that question))?))";
var HUB_PUSH=new RegExp("^(?:(?:(?:no|nope|nah|wait|actually|hey|um|uh|ok|okay|sorry|so|please|cq|seaq) )*"
 +HUB_PUSH_1+"(?: (?:at all|again|please|cq|seaq|though))*(?: |$))+$");
function hubPushback(text){
 return HUB_PUSH.test(String(text==null?'':text).toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim());}
function hubAside(text){
 if(hubPushback(text))return true;
 var t=hubNorm(text); if(!t)return false;
 if(HUB_ASIDE.test(t))return true;
 var it=srcIntent(text); if(!it||it.intent==='reject')return false;
 if(it.intent==='shift')return !/[.!?;\n]\s*\S/.test(String(text).trim())&&!/\b(?:about|on|with)\s+\S/.test(t);
 if(/^(?:listen_pause|listen_resume|decline_advice|decline_question)$/.test(it.intent))return true;
 return t.split(' ').length-String(it.cue).split(' ').length<=2;}
/* ctx is {staged, story, helped, counting, deleting, gone, running, offered, surg, topic}, all booleans. Returns null for anything that is not a request on
   the list, or {intent, arg}. arg is the story a quick release names, the
   surface a show names, and nothing else. What is waiting for an answer is read
   here first; an ask is whatever card fits (engine/cqplug.js). */
function hubIntent(text,ctx){
 ctx=ctx||{};
 var t=hubNorm(text); if(!t)return null;
 /* her name said bare, in front of a request and nothing else (HUB_FILLER has the greeted form) */
 var ac=/^(?:ac|a c) (.+)$/.exec(t);
 if(ac){var named=hubIntent(ac[1],ctx); if(named)return named;}
 if(!ctx.story&&!ctx.staged){var tl=hubTail(text), end=tl&&hubIntent(tl.tail,ctx);
  if(end&&/^(?:thread|lead)$/.test(end.intent))return Object.assign(end,{head:tl.head});}
 /* ASKED THREE WAYS IN ONE BREATH, "I want you to pull a thread. Can you pull a thread? Is the thread button
    working?": every sentence a thread ask is one thread ask. One sentence of anything else and it is talk */
 var each=String(text).split(/[.?!]+/).filter(function(x){return x.trim()&&!/^\s*(?:hello|hi)\s*$/i.test(x);});
 if(each.length>1&&!ctx.story&&!ctx.staged){
  var all=each.map(function(x){return hubIntent(x,ctx);});
  if(all.every(function(x){return x&&/^(?:thread|lead)$/.test(x.intent);}))return all[0];}
 if(t.split(' ').length>HUB_MAX_WORDS)return null;
 /* A STORY IS BEING TOLD: only its end is a request, everything else is the story */
 if(ctx.story)return HUB_STORYEND.test(t)?{intent:'storyend',arg:''}:null;
 /* a ritual being walked through ends on a stop, a release question waiting
    inside it or not (engine/ritsay.js); a no still answers only the question */
 if(ctx.ritOn&&HUB_RITCTL[0][1].test(t))return {intent:'ritctl',arg:'stop'};
 /* a sound is playing: "stop", "pause", "louder" are about it (engine/medsay.js) */
 if(ctx.medOn){var mc=medsayCtl(t); if(mc)return {intent:'medctl',arg:mc};}
 /* she asked whether to keep the one just played, or one of her three
    questions about what to play is waiting (engine/medsay.js) */
 if(ctx.medKeep&&!ctx.staged){if(HUB_YES.test(t))return {intent:'medkeep',arg:'yes'}; if(HUB_NO.test(t))return {intent:'medkeep',arg:''};}
 if(ctx.medNeed){var ma=medtellAnswer(t,ctx.medNeed); if(ma)return {intent:'medans',arg:JSON.stringify(ma)};}
 /* DELETE IT? takes one clear yes and nothing softer (engine/hubdel.js) */
 if(ctx.deleting){var da=hubDelAnswer(t); if(da)return {intent:da,arg:''};}
 if(ctx.gone){var db=hubDelBack(t,text); if(db)return db;}
 /* "How many lines?" or "Start?" is waiting, and a number answers it */
 if(ctx.staged||ctx.counting){var k=cqCount(t); if(k!==null)return {intent:'count',arg:k};}
 if(ctx.counting){
  if(HUB_YES.test(t))return {intent:'confirm',arg:''};
  if(HUB_NO.test(t))return {intent:'decline',arg:''};}
 if(ctx.staged){
  /* "Release it?" is answered in its own words too */
  if(ctx.offered&&/^(?:yes )?(?:release it|let it go)$/.test(t))return {intent:'confirm',arg:''};
  if(HUB_YES.test(t))return {intent:'confirm',arg:''};
  if(HUB_NO.test(t))return {intent:'decline',arg:''};}
 return cqMatch(t,text,ctx);}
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
/* THE FOLLOW UP, 25 December (ui/hubmore.js): "what do you mean" and "tell me
   more" are read only while CQ has just named an address (ctx.topic). Naming
   the address or what it is about is read at any time, and only when the words
   named are one of the two, so "what is new" stays what it was. */
var HUB_WHYNOT=/^why (?:can't|cant|cannot|won't|wont|don't|dont) you (?:tell me|explain)(?:(?: more)?(?: about)? (.+))?$/;
var HUB_NAMED=/^(?:what do you mean(?: by)?|what does|what is|whats|tell me (?:more )?about|tell me what|explain|define) (.+?)(?: (?:mean|means|is|about))?$/;
var HUB_MEAN=/^(?:what|what do you mean(?: by that)?|what does (?:that|this|it) mean|what is (?:that|that about|that supposed to mean)|meaning what|explain(?: (?:that|this|it))?(?: to me)?|i (?:don't|do not|dont) (?:understand|get it)(?: that)?)$/;
var HUB_FURTHER=/^(?:tell me more|more|go on|what else|say more|keep going|why)(?: (?:about|on) (?:that|this|it))?$/;
function hubAddrNamed(s){
 s=String(s||'').replace(/^(?:the |my |a |an )+/,'').replace(/ (?:please|now)$/,'').replace(/s$/,'');
 if(!s)return null;
 var bare=function(x){return String(x||'').toLowerCase().replace(/\s*\([^)]*\)/,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim().replace(/s$/,'');};
 var k=NODES.filter(function(n){return bare(n.k)===s;})[0]; if(k)return {i:k.i,how:'mean'};
 var a=NODES.filter(function(n){return bare(n.a)===s;})[0]; return a?{i:a.i,how:'theme'}:null;}
function hubAskExplain(t,raw,ctx){
 var m=HUB_WHYNOT.exec(t), a;
 if(m){a=hubAddrNamed(m[1]); return a?{arg:a.i,how:'why'}:ctx.topic&&!m[1]?{arg:'',how:'why'}:null;}
 if(ctx.topic&&HUB_MEAN.test(t))return {arg:'',how:'mean'};
 if(ctx.topic&&HUB_FURTHER.test(t))return {arg:'',how:'more'};
 m=HUB_NAMED.exec(t); if(m&&HUB_DIALW.test(m[1]))return null; a=m&&hubAddrNamed(m[1]);
 return a?{arg:a.i,how:a.how}:null;}
cqPlug({id:'explain',asks:[{name:'explain',kind:'read',words:hubAskExplain},{name:'word',kind:'read',words:hubAskWord2}]});
if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{hubIntent:hubIntent,hubThreadMeant:hubThreadMeant,hubNotAnswer:hubNotAnswer,hubAside:hubAside,hubSmall:hubSmall,hubNorm:hubNorm,hubJoin:hubJoin,hubWords:hubWords,HUB_SURFACE:HUB_SURFACE,hubPageOf:hubPageOf,TABDEF:TABDEF,TABEXTRA:TABEXTRA});}
