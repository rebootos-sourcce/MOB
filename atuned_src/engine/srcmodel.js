/* ============================================================
   SOURCE AI'S WORDS, WRITTEN BY A LANGUAGE MODEL: THE PURE HALF. Stage 7 of
   the Source AI Companion plan (Source_AI_Companion_Plan_2026-12-03.md), his
   yes to its Decision 1 on 4 December, DECISIONS.md "OVERRIDDEN, 4
   December": "Yes, of course I want it flipped on. That's why I had it
   designed. You shouldn't have to ask."
   OVERRIDDEN 18 December, ruling 262: "They do not get the user's data...
   They don't get even an option." The question and the switch that let a
   person send a turn are off the page (ui/storyui.js), a yes kept in a
   browser from before is not read (srcModelStored), and srcModelConsent
   never answers yes when the company is OpenAI. Nothing a person can press
   reaches the route below; the gates still drive it from inside the page.
   The plan's privacy terms came with
   the yes, and this file is the part of them that runs on the device and can
   be proved headless (tests/srcmodel.js):

     srcModelStrip     the name is removed on the device, before anything is
                       sent, and an email, a long run of digits and anything
                       shaped like an id go with it
     srcModelEligible  which turns may be sent at all: only on a yes, only
                       while the server says it is on, never under the safety
                       door, never for a worked example, never past the cap,
                       and only for the three kinds of turn srcModelKind
                       names (said back, talk to Source AI, and the words in
                       front of the reading's own question)
     srcModelKind      which of the three, and so which fixed instruction the
                       server adds (reboot-os src/talk.js, TALK_KINDS)
     srcModelLead      the reading's question kept word for word, with the
                       model's words only in front of it
     srcModelBudget    the monthly cap per person, as the device remembers
                       what the server last said it had left
     srcModelConsent   a yes is a yes to the company it was given to: a
                       different company named by the server asks again
     srcModelTake      a reply is one paragraph of a few sentences, or it is
                       not a reply

   NO FETCH HERE, AND NO STORE. The request is ui/auth.js's (authTalk, the one
   file in the product that calls fetch) and the remembered yes and month are
   ui/storyui.js's, in the browser store and never in the record: Export
   copies a record to the clipboard, and a consent written onto it would
   travel to a device where nobody said yes. The engine stays host free and
   hostfree.py says so.

   WHAT THE MODEL'S LINE STILL HAS TO PASS IS NOT IN THIS FILE. Every line
   Source AI shows, speaks or reads goes through srcLineOk (ui/storyui.js) and
   srcVetLine (engine/qcheck.js), Stage 5, and a model's line is one of those
   lines. Built first for exactly this: a model's sentence is read on the
   device before anyone sees or hears it, and a line it holds is never shown;
   the turn is answered from the offline composers instead.
   ============================================================ */

/* The server's own bound, src/talk.js TALK_MAX_CHARS, mirrored so a turn it
   will refuse is never sent. A spoken turn is a few sentences; a turn past
   this is answered offline, which is what it would have been anyway.
   1500 since 22 December, was 600: a person telling a story runs past 600
   characters in one breath and every such turn got the device's canned line.
   SRC_MODEL_WIRE is what is actually sent: it is the cap until the server
   refuses a turn over 600 (its old bound), then 600, and a longer turn is
   cut at a word to it so the model still answers from the start of it. */
var SRC_MODEL_MAX_TURN=1500;
var SRC_MODEL_WIRE=1500;
/* and the longest reply the app will draw, src/talk.js TALK_MAX_REPLY */
var SRC_MODEL_MAX_REPLY=280;
/* WHAT A REMOVED DETAIL BECOMES. One placeholder per kind, in brackets, so
   the model is told (src/talk.js's fixed instructions) that a bracket is a
   thing taken out and is never to be guessed at. A reply that carries a
   bracket back is not shown, srcModelTake. */
var SRC_MODEL_PH={name:'[name]', email:'[email]', number:'[number]', id:'[id]'};
/* THE DEFAULT NAME IS NOT A NAME. blankProfile writes "New profile" until a
   person types one, and taking "New" and "profile" out of what they say
   would damage their sentence to protect nothing. */
var SRC_MODEL_NOT_NAMES=['new profile','you'];
/* NAMES THAT ARE ALSO WORDS. A person called Hope who writes "I hope it
   stops" has not said their name, and "I [name] it stops" is a sentence the
   model cannot answer. So for these a name is taken out only where it is
   written as a name, with a capital: "Hope said no" loses it, "I hope"
   keeps it. Every other name is taken out however it is written, because a
   name typed in lower case is still the name. Over removal is the safe
   failure: a sentence with a word missing still reaches no one with a name
   in it. */
var SRC_MODEL_WORD_NAMES=['hope','will','joy','grace','faith','may','june','april','august','rose','mark','bill','sky',
 'summer','dawn','rich','art','guy','frank','ray','pat','sue','max','chance','honor','honour','iris','ivy','lily',
 'jack','rob','drew','sunny','storm','autumn','winter','crystal','amber','ruby','pearl','violet','hunter','miles',
 'christian','harmony','destiny','melody','skye','page','reed','wade','dean','gene','don','penny','robin','jay'];

function srcModelEsc(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
/* every piece of a name worth taking out: each word of the profile's name and
   of who.first, who.middle and who.last, two letters or longer, once each,
   longest first so "Mary Ann" is taken out before "Mary" could leave "Ann" */
function srcModelNameParts(names){
 var seen={}, out=[];
 (names||[]).forEach(function(n){
  var s=String(n==null?'':n).trim(); if(!s||SRC_MODEL_NOT_NAMES.indexOf(s.toLowerCase())>=0)return;
  s.split(/[^\p{L}\p{M}'’-]+/u).forEach(function(w){
   w=w.replace(/^['’-]+|['’-]+$/g,'');
   if([...w].length<2)return;
   var k=w.toLowerCase(); if(seen[k])return; seen[k]=1; out.push(w);});});
 return out.sort(function(a,b){return b.length-a.length;});}

/* WHO, read off the open record and the sign in, as plain values. Pure: the
   caller hands in the record and the session, the page's own CURP and
   authSession(), so the test can hand in any. ids are values that must never
   leave even if a person pasted one: the record's own id and, signed in, the
   email the account is under. */
function srcModelWho(profile,session){
 var p=profile||{}, w=p.who||{};
 return {names:[p.name,w.first,w.middle,w.last],
  emails:session&&session.email?[session.email]:[],
  ids:[p.id,session&&session.token].filter(function(x){return typeof x==='string'&&x.length>=6;})};}

/* THE NAME IS REMOVED ON THE DEVICE. Answers {text, removed}, removed being
   how many things were taken out, which the gate reads and the page never
   prints. The order matters: an email first, because the name is often in
   the address and taking the name out first would leave half an address;
   then the exact ids; then anything shaped like an id or a token; then long
   runs of digits; then the name. */
function srcModelStrip(text,who){
 who=who||{};
 var s=String(text==null?'':text), n=0;
 var put=function(re,ph){s=s.replace(re,function(){n++; return ph;});};
 put(/[^\s@<>()"]+@[^\s@<>()"]+\.[^\s@<>()".,;:!?]+/g,SRC_MODEL_PH.email);
 (who.emails||[]).forEach(function(e){if(e)put(new RegExp(srcModelEsc(e),'gi'),SRC_MODEL_PH.email);});
 (who.ids||[]).forEach(function(i){if(i)put(new RegExp(srcModelEsc(i),'g'),SRC_MODEL_PH.id);});
 /* the server's own id shape (prefix, underscore, base64url) and any long
    run of letters and digits with both in it, which no word a person says
    is: a session token, a device code, a research id pasted by mistake */
 put(/\b[a-z]{1,10}_[A-Za-z0-9_-]{10,}\b/g,SRC_MODEL_PH.id);
 put(/\b(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{20,}\b/g,SRC_MODEL_PH.id);
 /* a phone number, a card, an account number: seven digits or more, with
    the spaces, dots and dashes people write them with. "I slept 8 hours"
    and "in 2019" are left alone. */
 s=s.replace(/\+?\d[\d\s().-]{4,}\d/g,function(m){
  if(m.replace(/\D/g,'').length<7)return m;
  n++; return SRC_MODEL_PH.number;});
 srcModelNameParts(who.names).flatMap(function(w){return Array.from(new Set([w,w.normalize('NFC'),w.normalize('NFD')]));}).forEach(function(w){
  var word=SRC_MODEL_WORD_NAMES.indexOf(w.toLowerCase())>=0;
  var re=new RegExp('(^|[^\\p{L}\\p{M}\\p{N}])('+srcModelEsc(w)+')((?:[\'’]s)?)(?=$|[^\\p{L}\\p{M}\\p{N}])','giu');
  s=s.replace(re,function(m,pre,hit,poss){
   if(word&&hit.charAt(0)===hit.charAt(0).toLowerCase())return m;
   n++; return pre+SRC_MODEL_PH.name+poss;});});
 return {text:s, removed:n};}

/* THE VOICE NEVER HEARS THE NAME EITHER, 19 December, ruling 262: "They do
   not get the user's data." The written replies were taken out that morning
   and the voice was not: the opener srcOpen builds, "Hey, <first name>.
   What's going on?", went to /v1/voice/synthesize as written, and the Worker
   hands every line it is sent to OpenAI to be turned into sound. So the name
   in a person's own greeting reached the company the ruling names, on the
   first press of Talk, for every person who had typed a first name.

   NOT srcModelStrip, ON PURPOSE. Its "[name]" is a word the model is told to
   leave alone, and a voice reads it out: "Hey, name." So a spoken line loses
   the name and the comma that led it in, "Hey, Lance." becomes "Hey.", a
   possessive becomes "your", and a name opening a sentence takes its comma
   with it. The screen keeps the name, because the name on screen goes
   nowhere. The same word list as srcModelStrip decides when "Hope" is a
   name. Answers {text, removed} the same way, removed being what the gate
   (tests/voicesend.js) reads. */
function srcVoiceStrip(text,who){
 who=who||{};
 var s=String(text==null?'':text), n=0, L='\\p{L}\\p{M}\\p{N}';
 srcModelNameParts(who.names).flatMap(function(w){return Array.from(new Set([w,w.normalize('NFC'),w.normalize('NFD')]));}).forEach(function(w){
  var word=SRC_MODEL_WORD_NAMES.indexOf(w.toLowerCase())>=0;
  var re=new RegExp('(,[ \\t]*)?(^|[^'+L+'])('+srcModelEsc(w)+')((?:[\'’]s)?)(?=$|[^'+L+'])([ \\t]*,)?','giu');
  s=s.replace(re,function(m,lead,pre,hit,poss,trail){
   if(word&&hit.charAt(0)===hit.charAt(0).toLowerCase())return m;
   n++;
   if(poss)return (lead||'')+pre+'your'+(trail||'');
   /* "Hey, Lance." and "I hear you, Lance, and": the comma before goes with
      the name and the one after stays. "Lance, it's late": the comma after
      goes with it. */
   if(lead)return trail||'';
   return pre;});});
 if(n)s=s.replace(/[ \t]{2,}/g,' ').replace(/[ \t]+([.,!?;:])/g,'$1').replace(/^[ \t]+/,'')
  .replace(/^\p{Ll}/u,function(c){return c.toUpperCase();});
 return {text:s, removed:n};}

/* WHICH TURNS THE MODEL WRITES, AND WHY THE REST STAY ON THE DEVICE.
   Widened 5 December, the owner's words: "I don't want it to pick from the
   canned. I want source to be lucid and have its own identity, but to be
   guided by these questions. When I come into the software, I want it to
   feel like I'm having a conversation with a friend, not a robot." The
   first cut sent said back turns only (DECISIONS.md, Stage 7, a team's pick
   and not a ruling of his), so a hello, a thanks, a goodbye and every one of
   the reading's questions still read from a fixed list. Three kinds go now,
   each with its own fixed instruction on the server, never the caller's:

     say     a turn Source AI answers by saying it back (listen, no act)
     social  talk to Source AI rather than about their life, which a friend
             answers in kind: a hello, a thanks, a goodbye, a sorry, "can you
             hear me", "let's talk about something else" (SRC_MODEL_SOCIAL)
     lead    the reading's own question (ask). The question is the app's and
             is kept word for word, because it drives the walk, is what the
             verdict rows answer and is logged as asked; the model writes only
             the words in front of it, and asks nothing itself (srcModelLead)

   WHAT STAYS ON THE DEVICE, each for a reason a model cannot meet:
     the safety door                the product's own door, never a model's
     venting, Move on, "just        the person asked not to be engaged, and
       listen"                      their words are not sent out to be
                                    answered at more length
     "no advice", "leave that       the person's own refusals: they are owed
       unanswered", "keep going"    exactly that acknowledgement
     a question about Source AI     "can you diagnose me", "why do I keep
       (act ask)                    doing that", "is that weird": each asks
                                    for the diagnosis, the cause or the grade
                                    the server's rules forbid, so the fixed
                                    statement of what Source AI does not do
                                    is the answer, and what Source AI is must
                                    be said truly, which a model does not know
     "yes", "what do you mean",     one turn travels and nothing before it
       "that's not it", "you keep   (the narrowest reading of the plan), so a
       saying that"                 model sees "yes" or "not that one" with no
       (brief, clarify, reject,     idea what it answers; the composers read
       complain)                    the line it refers to
     a reflection on earlier        built from earlier entries, which never
       entries                      leave; a model's line could not carry it

   Answers 'say', 'social', 'lead' or '' (the turn stays offline). */
var SRC_MODEL_SOCIAL=['greet','thanks','bye','sorry','check','shift'];
function srcModelKind(o){
 o=o||{};
 if(!o.said||o.reflect)return '';
 if(o.move==='listen')return !o.act?'say':(SRC_MODEL_SOCIAL.indexOf(o.act)>=0?'social':'');
 if(o.move==='ask'&&!o.act)return 'lead';
 return '';}
/* WHICH TURNS MAY LEAVE. Answers '' when this one may, or the reason it may
   not, one word each, so the page and the gate read the same answer:
     consent  no yes on this device, to this company
     off      the server says written replies are not on, or has not said
     example  a worked example is open, which is nobody's own words
     safe     the safety door is up: those words never leave, and the door
              is the product's own, never a model's
     cap      this month's turns are spent
     move     not one of srcModelKind's three, or one Source AI had chosen
              to answer with silence
     empty    nothing to send
     long     more than the server takes */
function srcModelEligible(o){
 o=o||{};
 if(o.consent!=='yes')return 'consent';
 if(o.on!==true)return 'off';
 if(o.example)return 'example';
 if(o.safe)return 'safe';
 if(o.capped)return 'cap';
 if(!srcModelKind(o))return 'move';
 var t=String(o.text==null?'':o.text).trim();
 if(!t)return 'empty';
 if(t.length>SRC_MODEL_MAX_TURN)return 'long';
 return '';}
/* THE WORDS IN FRONT OF THE READING'S QUESTION. The model's line, already
   through srcModelTake, then the app's own question exactly as the composer
   wrote it. A model line that asks anything is refused, so the person is
   never handed two questions at once. '' means the offline line stands. */
function srcModelLead(line,ask){
 var a=String(ask==null?'':ask).trim(), s=String(line==null?'':line).trim();
 if(!a||!s||/\?/.test(s))return '';
 if(!/[.!]$/.test(s))s+='.';
 return s+' '+a;}

/* THE MONTH, UTC, the server's own key (src/talk.js monthOf), so the device
   and the server turn the month over at the same moment */
function srcModelMonth(ms){var d=new Date(ms); return d.getUTCFullYear()*12+d.getUTCMonth();}
/* THE CAP AS THE DEVICE KNOWS IT. The server is the one that counts and the
   one that refuses; this remembers what it last said, {month, left}, so a
   device that has spent its month stops asking and says why, instead of
   sending a turn every time only to be refused. A new month is a new
   budget: what the device remembers about last month says nothing. */
/* A STORED ZERO EXPIRES, AND ONE FROM BEFORE THIS BUILD IS NOT READ. The
   device used to keep {month, left:0} until the month turned and never ask
   the server again, so when the server's cap was raised (300 to 1200 per
   device) everyone who had already hit the old one heard the stock lines
   until 1 January, which is the robotic voice the owner reported. A zero
   now holds for ten minutes (SRC_MODEL_ZERO_MS, stamped in `at`), then the
   next turn is sent as the one probe: refused, it stores a fresh zero with
   a new stamp; answered, the answer's own count replaces it. `v` is the
   shape's version, so a zero written before the stamp existed carries no
   `v` and is ignored outright. `now` is optional so a caller that only
   asks about the month still gets the month's answer. */
var SRC_MODEL_BUDGET_V=2, SRC_MODEL_ZERO_MS=600000;
function srcModelCapped(b,month,now){
 if(!b||b.v!==SRC_MODEL_BUDGET_V||b.month!==month||typeof b.left!=='number'||b.left>0)return false;
 if(now==null)return true;
 return typeof b.at==='number'&&now-b.at>=0&&now-b.at<SRC_MODEL_ZERO_MS;}
function srcModelBudget(month,left,at){
 return {v:SRC_MODEL_BUDGET_V, month:month, left:Math.max(0,Math.floor(+left||0)), at:at==null?0:+at};}

/* A YES IS A YES TO A NAMED COMPANY. The consent sentence names who receives
   the words (the server says, GET /v1/talk), and if the owner later moves to
   another company the person has not agreed to that one, so they are asked
   again. A no stays a no whoever is named: nobody is asked twice after
   saying no. The switch beside the conversation that changed it is gone,
   ruling 262, below. */
/* THE ONE SWITCH FOR RULING 262, PAUSED FOR THE MVP, 20 December. Ruling 262
   (18 December, MOB PR #365): "They do not get the user's data... They don't
   get even an option." The owner, 20 December, typed: "Get rid of the private.
   Can you put that privacy ruling on pause for right now? I don't want that
   fucking with my MVP. Anymore." So the ruling is PAUSED, not repealed, and
   this is the only line on the device that pauses it. true: a written reply
   is asked of the server's company (OpenAI today) with no question and no
   switch on any screen, the last few lines of the conversation ride with the
   turn (the session scope), and the voice is sent the earlier-entry sentence
   (srcVoiceOwn in ui/storyui.js). It is never sent the name: authVoiceText in
   ui/auth.js takes that out whether the ruling is paused or not. false: the ruling holds again as #365 left
   it, srcModelConsent answers no for OpenAI whatever is stored, and the voice
   drops the earlier-entry sentence. What does not move
   either way: srcModelStrip still takes the name, email, long numbers and
   key shapes out of every turn before it leaves, a held line is never shown
   or spoken (srcVetLine), and crisis help, a bare yes and a question about
   Source AI itself never leave. The server has its own switch,
   TALK_MODEL_ENABLED in reboot-os src/talk.js, and tests/privacyswitch.js
   fails when either side disagrees with funnel/privacy.html. The functions
   below take the switch as an optional last argument, defaulting to this
   constant, so the held state is still tested headless: a gate passes false
   and asserts the ruling as #365 wrote it. */
var SRC_TALK_MODEL_ENABLED=true;
/* The standing yes the paused ruling stands in for: the current turn and the
   last few lines of this conversation, never the person's other entries
   (localHistory and shareHistory stay false, they are the "use my past
   entries" box's business and are not sent to a model). Null when the switch
   is off or no company is named yet. */
function srcModelDefaultGrant(by,enabled){
 if(enabled===undefined)enabled=SRC_TALK_MODEL_ENABLED;
 if(!enabled||!by)return null;
 return {c:'yes',v:2,by:String(by),
  scopes:{utterance:true,session:true,localHistory:false,shareHistory:false},at:'mvp-default'};}
/* OPENAI IS NEVER A YES while the ruling stands (SRC_TALK_MODEL_ENABLED
   false), ruling 262's own words above. The door that asked is gone from the
   page, but a yes given through it before is still in some browsers' stores,
   and the server names its company at run time (reboot-os src/talk.js,
   TALK_PROVIDERS), so a door taken off a page is not the whole of the
   promise. Answered as a no, so nothing asks again. */
var SRC_MODEL_NEVER=/openai/i;
function srcModelConsent(stored,by,enabled){
 if(enabled===undefined)enabled=SRC_TALK_MODEL_ENABLED;
 if(!enabled&&SRC_MODEL_NEVER.test(String(by||'')))return 'no';
 if(!stored||typeof stored!=='object')return '';
 if(stored.c==='no')return 'no';
 /* Version 2 grants only the current redacted utterance. Local earlier entries
    and outbound session/history context need separate, affirmative grants. */
 if(stored.c==='yes'&&stored.v===2&&by&&stored.by===by&&stored.scopes&&
    stored.scopes.utterance===true)return 'yes';
 return '';}
/* THE SECOND GRANT, CQAI-003's own separation of scopes. A yes to the first
   sentence (srcModelConsent) is a yes to the current turn alone; sending the
   turns before it is new data leaving the device that sentence never named,
   so it stays off until its own switch is on, under the same utterance yes
   (a session grant with no utterance grant is not a grant: revoking the
   first silently revokes the second too, never leaving a stale 'session' on
   its own). Answers true only on an unambiguous yes to both. */
function srcModelConsentSession(stored,by,enabled){
 return srcModelConsent(stored,by,enabled)==='yes'&&!!stored&&!!stored.scopes&&stored.scopes.session===true;}

/* THE PERSON BRIEF, 22 December, the owner (mayday): "Why is the intelligence
   not hooked up to my data? Why can it not communicate to me about me?" The
   model was handed the turn and a few lines and nothing of the person, so it
   could only ask. This builds the brief the server's top level `brief` field
   takes (reboot-os talk.js, a string of at most SRC_BRIEF_MAX characters),
   rebuilt on every turn from what the page hands in, plain sentences and no
   record, no journal text and no name: every string goes through
   srcModelStrip first, the same strip the turn gets, so a name, an email, a
   long number or an id shape is a bracket before it leaves.

   o holds words the page already reads where it reads them, each optional:
     cq (a whole number once every law is in, else null), band, laws (the
     lowest, by name), feelings (heaviest first), places (seats, plain),
     becoming, mask (a real pick only), releasing (avWhySay's sentence),
     lastRelease, practice (the streak and today), ritual, stack, topic
     (what the last entry was about, never its words), change (one this week).
   The order below is the order they are kept in when the brief must be cut:
   the tail goes first, so the CQ and the lowest laws are the last to leave.

   skip is the list of keys the last reply already used. One remembered thing
   per reply, ruled 22 December, never the same thing two turns running
   unless he asks: a key in skip is left out, and the page passes none on a
   turn where the person's own words name it again. srcBriefSaid reads which
   keys a reply used, off the words each part carries, so the next turn can
   skip them. Answers {text, parts:[{k,w,t}], chars} or null when nothing is
   known, which is a blank profile: nothing is sent, and a blank profile is
   never described. Pure. */
var SRC_BRIEF_MAX=1200;
/* a part cut at the last whole sentence that fits, else at a word, else not
   at all: a half sentence is never sent as if it were a whole one */
function srcModelFit(t,max){
 t=String(t==null?'':t).replace(/\s+/g,' ').trim();
 if(t.length<=max)return t;
 var cut=t.slice(0,max), i=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('! '),cut.lastIndexOf('? '));
 if(i>0)return cut.slice(0,i+1);
 i=cut.lastIndexOf(' ');
 return i>0?cut.slice(0,i).replace(/[\s,;:]+$/,''):'';}
/* THREE LABELLED GROUPS, 24 December (CQ design D3, ruled that day). The server
   told the model every one of these notes was "true and theirs", and some are
   readings the app inferred, so CQ said its guesses back as facts. Each part
   now carries its group: told is their own words and choices, rec is measured
   on their record, guess is what the engine made of it. The lead's first words
   are how the server knows the notes are grouped (TALK_BRIEF_GROUPED, reboot-os
   talk.js), so the two are changed together or not at all. */
var SRC_BRIEF_LABEL={told:'They told you:', rec:'From their record:', guess:'Guesses, not confirmed:'};
var SRC_BRIEF_REVISION='person-brief-2';
/* THE FORMULA'S FACTS, 25 December, shipped dark. Off, the brief and its
   revision are what they were, byte for byte. On, one record line is added and
   the revision is 3: the server has to know it first, so the two are turned
   together or not at all. */
var SRC_BRIEF_FORMULA={on:false};
/* WHAT THEY HOLD ABOUT THEMSELVES, 27 December: their boundaries, the saboteurs and the archetype, shipped dark.
   It is a new kind of record leaving the device and the Privacy page does not list it, so it stays off until that
   page says so. Confirmed goes with their record, a reading of ours goes with the guesses, and what they turned down
   does not go. Only what this turn is about goes, and never more than SRC_BRIEF_SELF_MAX characters in all. */
var SRC_BRIEF_SELF={on:false}, SRC_BRIEF_SELF_MAX=300;
var SRC_SELF_ASK=/\b(?:about me|who am i|why do i|why am i|i always|i keep|pattern|saboteurs?|self[- ]?sabotag\w*|archetypes?|boundar\w+)\b/i;
var SRC_SELF_SIDE={husband:'partner',wife:'partner',partner:'partner',boyfriend:'partner',girlfriend:'partner',mum:'family',dad:'family',stepmum:'family',stepdad:'family',
 son:'family',daughter:'family',baby:'family',child:'family',brother:'family',sister:'family',gran:'family',grandad:'family',uncle:'family',aunt:'family',cousin:'family',
 niece:'family',nephew:'family',parents:'family',friend:'friends',neighbour:'community',boss:'coworkers',colleague:'coworkers'};
/* x: {bounds:{side:[their lines]}, sabSaid:[names], sabRead:[names], archYes:[names], archRead:[names], archNo}. Pure. */
function srcBriefSelf(x,said){
 x=x||{}; said=String(said==null?'':said);
 var out={}, self=SRC_SELF_ASK.test(said), two=function(a){return (Array.isArray(a)?a:[]).filter(function(v){return typeof v==='string'&&v.trim();}).slice(0,2);};
 var sides=[], who=srcWho(said);
 who.people.forEach(function(p){var s=SRC_SELF_SIDE[p.k]; if(s&&sides.indexOf(s)<0)sides.push(s);});
 if(who.things.some(function(t){return t.k==='work';})&&sides.indexOf('coworkers')<0)sides.push('coworkers');
 if(/\b(?:alone|on my own|by myself|lonely)\b/i.test(said))sides.push('alone');
 var B=x.bounds||{};
 if(!sides.length&&/\bboundar/i.test(said))sides=Object.keys(B);
 var lines=[], from='';
 sides.forEach(function(s){two(B[s]).forEach(function(l){if(lines.length<2){lines.push('\u201c'+srcBriefCut(l,100)+'\u201d'); from=from||s;}});});
 if(lines.length)out.bound={w:[],t:'Their own boundary for '+from+': '+lines.join(' ')+'.'};
 var mine=two(x.sabSaid), read=two(x.sabRead).filter(function(n){return mine.indexOf(n)<0;}).slice(0,1);
 if(self&&mine.length)out.sab={w:mine,t:'Saboteurs they ticked as sounding like them: '+srcBriefList(mine)+'.'};
 else if(self&&read.length)out.sabg={w:read,t:'A saboteur the app reads: '+read[0]+'.'};
 var yes=two(x.archYes), guess=two(x.archRead);
 if(!x.archNo&&/\barchetype|\bwho am i\b|\babout me\b/i.test(said)){
  if(yes.length)out.arch={w:yes,t:'Archetypes they said fit them: '+srcBriefList(yes)+'.'};
  else if(guess.length)out.archg={w:guess,t:'An archetype the app reads: '+srcBriefList(guess)+'.'};}
 return out;}
function srcBriefRevision(){return SRC_BRIEF_FORMULA.on?'person-brief-3':SRC_BRIEF_REVISION;}
/* words and no figures, off formulaRead (engine/compute.js). Intention is who
   they want to become, so the rituals are their kept word and never that. */
function srcBriefFormula(f){
 if(!f||!f.ready)return null;
 var s=[], w=[], h=f.place, k=f.kept;
 if(f.notBuilt>=0.5||f.held>=0.5)s.push(f.cause==='laws'?'more of the gap in their CQ is laws not yet kept than charge in the body'
  :'more of the gap in their CQ is charge in the body than laws not yet kept');
 if(f.law){s.push('the lowest law is '+f.law.nm); w.push(f.law.nm);}
 if(h&&SURG_PLACE[h.b]){
  var pat=h.k?surgName(h.k).toLowerCase():'';
  s.push('the heaviest place is '+SURG_PLACE[h.b].replace(/\byour\b/,'their')+', at the '+SURG_CHAKRA[h.b]+' chakra'+(pat?', where the pattern is '+pat:''));
  if(pat)w.push(pat);}
 if(k&&k.said>0)s.push('their kept word this week is '+(k.did>=k.said?'every ritual':k.did>0?'some of the rituals':'none of the rituals')+' they said they would do');
 var t=s.join('; '); if(!t)return null;
 t=t.charAt(0).toUpperCase()+t.slice(1)+'.';
 return /\d/.test(t)||!srcVetLine(t,{kind:'reading'}).ok?null:{w:w,t:t};}
var SRC_BRIEF_LEAD='What you know about this person, in labelled groups (mention one thing only when it fits, never recite numbers, never in the greeting):';
/* THE WHOLE PERSON'S LINE, 27 December, shipped dark. The Privacy page says the
   brief holds no birth sign and nothing off the name but the first one, so
   this is turned on only with a sentence there that says otherwise. */
var SRC_BRIEF_WHOLE={on:false};
function srcBriefWhole(w){
 if(!w)return null;
 var g=w.signs||{}, s=[], n=(w.names||[]).map(function(x){return String(x).toLowerCase();});
 if(n.length)s.push('their name carries '+srcBriefList(n));
 var sg=[g.sun&&'sun in '+g.sun,g.moon&&'moon in '+g.moon,g.rising&&g.rising+' rising',g.animal&&'born in a '+(g.element?g.element+' ':'')+g.animal+' year'].filter(Boolean);
 if(sg.length)s.push(sg.join(', '));
 if(!s.length)return null;
 return {w:[g.sun,g.moon,g.rising].filter(Boolean),
  t:'Quiet guides to how their energy moves, never a reason you say to them: '+s.join('; ')+'.'};}
var SRC_BRIEF_ORDER=['name','top','cq','formula','laws','bound','sab','arch','mem','avatar','mask','rel','last','practice','ritual','quest','turn','thread','stack','change','tests'];
/* the story and 'recent' (the excerpts) are fitted after these, and the
   guesses after everything, so a guess is the first thing the cap takes */
var SRC_BRIEF_GUESS=['sabg','archg','feel','heard','week','topic','whole'];
var SRC_BRIEF_REC=['top','cq','formula','laws','bound','sab','arch','last','practice','ritual','quest','turn','change','tests'];
function srcBriefGroup(k){return k==='name'?'':SRC_BRIEF_GUESS.indexOf(k)>=0?'guess':SRC_BRIEF_REC.indexOf(k)>=0?'rec':'told';}
function srcBriefList(a){
 var o=(Array.isArray(a)?a:[]).filter(function(x){return typeof x==='string'&&x.trim();}).map(function(x){return x.replace(/\s+/g,' ').trim();});
 return o.length<2?o.join(''):o.slice(0,-1).join(', ')+' and '+o[o.length-1];}
/* an entry excerpt, cut at a word, no ellipsis, whitespace folded */
function srcBriefCut(t,max){
 t=String(t==null?'':t).replace(/\s+/g,' ').trim();
 if(t.length<=max)return t;
 var c=t.slice(0,max),i=c.lastIndexOf(' ');
 return (i>0?c.slice(0,i):c).replace(/[\s,;:.]+$/,'');}
/* OLD ENTRIES ARE NOT TODAY, 22 December, the owner: "it's still acting
   stupid ... not listening". Up to three past entries rode on every turn,
   undated, so the model said "you mentioned your boss" about an argument from
   another day. A past entry now travels only when the words he is saying now
   touch it, or he asks about what he said before, and it carries its date.
   Pure: a content word shared between the two, or an asking phrase. */
var SRC_BRIEF_STOP=' the and but for you your yours with that this these those was were have has had not are from they them their she her hers him his its our out off all any some because been being will would could should can did does doing done get got getting going gone want wanted know knew think thought feel felt feeling today tonight tomorrow yesterday night morning day week month time lot thing things stuff bit kind make made take took keep kept back again still also too much more most now just like really very about into over under then than when what who whom why how where here there one two said say says saying tell told talk talking ask asked asking question questions something anything nothing everything someone people last first next even only well yeah yes okay dont cant wont didnt doesnt isnt wasnt ive youre thats whats hes shes theyre gonna wanna after before other same another always never badly good bad fine ';
function srcBriefWords(t){
 var out=[];
 String(t==null?'':t).toLowerCase().replace(/['\u2019]/g,'').split(/[^a-z0-9\u00c0-\u024f]+/).forEach(function(w){
  if(w.length<3||SRC_BRIEF_STOP.indexOf(' '+w+' ')>=0)return;
  if(out.indexOf(w)<0)out.push(w);});
 return out;}
function srcBriefTouches(said,entry){
 var one=function(w){return w.length>3?w.replace(/s$/,''):w;};
 var a=srcBriefWords(said).map(one), b=srcBriefWords(entry).map(one);
 return a.some(function(w){return b.indexOf(w)>=0;});}
/* "I said I felt small" is him saying it again a second later, and it pulled in
   three old stories. Said and told count only when he says when, or asks what. */
var SRC_BRIEF_PAST=/\b(journal|entry|entries|i (wrote|mentioned)|(what|something|anything) i (had )?(said|told you)|i (said|told you) (about |it )?(last|before|yesterday|earlier|the other)|did i (say|tell|write|mention)|do you remember|remember (when|what|that|the|my)|remind me|what do you know|know about me|last time|my past|my history)\b/i;
/* WHO OR WHAT IT IS ABOUT, 25 December. The match above needs a shared word, so
   "I miss him" never found "My dad died in March" and "Work is great" never
   found "My boss makes me feel tiny". People and things are read as what they
   are: the ways to say one person are one key, a boss and a shift are work, and
   he, she or they is the person already named in this talk, or the only one the
   entries hold who fits. Two who fit is nobody: a line about the wrong person
   costs more than a line not sent. Answers the person's own lines, at most two,
   newest first, each the part of the entry that names them. No reading, no
   score, no guess is in it. Pure. */
var SRC_WHO=[['mum','f','mum mom mother mam mama mummy mommy'],['dad','m','dad father daddy papa'],['stepmum','f','stepmum stepmom stepmother'],['stepdad','m','stepdad stepfather'],
 ['husband','m','husband'],['wife','f','wife'],['boyfriend','m','boyfriend'],['girlfriend','f','girlfriend'],['partner','x','partner fiance fianc\u00e9 fianc\u00e9e'],['ex','x','ex'],
 ['son','m','son'],['daughter','f','daughter'],['baby','x','baby'],['child','x','child kid children kids'],['brother','m','brother'],['sister','f','sister'],
 ['gran','f','grandmother grandma gran nan nana granny'],['grandad','m','grandfather grandpa grandad granddad'],['uncle','m','uncle'],['aunt','f','aunt auntie'],['cousin','x','cousin'],['niece','f','niece'],['nephew','m','nephew'],
 ['friend','x','friend mate'],['neighbour','x','neighbour neighbor'],['teacher','x','teacher'],['dog','x','dog puppy'],['cat','x','cat kitten'],['parents','p','parents'],['boss','x','boss manager'],['colleague','x','colleague coworker']];
var SRC_THING=[['work','work job office shift boss manager colleague coworker career promotion'],['school','school college university class exam teacher'],['money','money rent debt bills mortgage broke'],['home','house home flat apartment'],['health','hospital surgery illness cancer']];
var SRC_WHO_MISS=/\bi (?:(?:really|still|just|do|so) )*miss(?:ed)? (?:him|her|them|my (?!(?:bus|train|flight|stop|appointment|alarm|call)\b)|our |being )/i, SRC_WHO_MISSN=/\b[Ii] (?:(?:really|still|just|do|so) )*miss [A-Z][a-z]/;
function srcWhoWords(t){return String(t==null?'':t).replace(/[\u2018\u2019]/g,"'").replace(/'s\b/g,'').toLowerCase().split(/[^a-z\u00c0-\u024f]+/).filter(Boolean);}
/* somebody named by name: a capital inside a sentence, or a name first with a verb after it */
var SRC_WHO_NOT=' the and but she his her him they them you your its this that then when what who why how where yesterday today tomorrow monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december christmas easter god seaq source atuned ';
function srcWhoNames(t){
 var out=[], s=String(t==null?'':t);
 s.replace(/([a-z,;]['\u2019]?\s+)([A-Z][a-z\u00c0-\u024f]{2,})\b/g,function(_,a,n){n=n.toLowerCase(); if(SRC_WHO_NOT.indexOf(' '+n+' ')<0&&out.indexOf(n)<0)out.push(n); return _;});
 return out;}
function srcWho(t){
 var ws=srcWhoWords(t), has=function(l){return l.split(' ').some(function(w){return ws.indexOf(w)>=0||(w.length>3&&ws.indexOf(w+'s')>=0);});};
 return {people:SRC_WHO.filter(function(r){return has(r[2]);}).map(function(r){return {k:r[0],g:r[1],w:r[2]};}).concat(srcWhoNames(t).map(function(n){return {k:'@'+n,g:'x',w:n};})),
  things:SRC_THING.filter(function(r){return has(r[1]);}).map(function(r){return {k:r[0],w:r[1]};})};}
/* the person a he, a she or a they stands for, or null */
function srcWhoMeant(said,turns,entries){
 var ws=srcWhoWords(said), g=ws.some(function(w){return w==='he'||w==='him'||w==='his';})?'m':ws.some(function(w){return w==='she'||w==='her'||w==='hers';})?'f':ws.some(function(w){return w==='they'||w==='them';})?'p':'';
 if(!g)return null;
 var fits=function(p){return p.g===g||p.g==='x';};
 for(var i=0;i<(turns||[]).length;i++){var h=srcWho(turns[i]).people.filter(fits); if(h.length)return h.length===1?h[0]:null;}
 var all={}, ks=[];
 (entries||[]).forEach(function(e){srcWho(e&&e.text).people.filter(function(p){return p.g===g;}).forEach(function(p){if(!all[p.k]){all[p.k]=p; ks.push(p.k);}});});
 return ks.length===1?all[ks[0]]:null;}
/* turns: what they said earlier in this talk, newest first. entries: oldest first */
function srcAbout(said,turns,entries){
 entries=(Array.isArray(entries)?entries:[]).filter(function(e){return e&&typeof e.text==='string'&&e.text.trim()&&!(typeof srcSafe==='function'&&srcSafe(e.text));});
 if(!entries.length)return [];
 var w=srcWho(said), who=w.people.length?null:srcWhoMeant(said,turns,entries);
 var ask=w.people.length?w.people:who?[who]:w.things; if(!ask.length)return [];
 var hit=function(t){var ws=srcWhoWords(t); return ask.some(function(a){return a.w.split(' ').some(function(x){return ws.indexOf(x)>=0||(x.length>3&&ws.indexOf(x+'s')>=0);});});};
 var out=[], seen={};
 for(var i=entries.length-1;i>=0&&out.length<2;i--){
  var parts=entries[i].text.match(/[^.!?\n]+[.!?]*/g)||[], at=-1;
  for(var j=0;j<parts.length;j++)if(hit(parts[j])){at=j;break;}
  if(at<0)continue;
  var line=parts.slice(at,at+2).join('').trim(), key=line.toLowerCase();
  if(seen[key])continue; seen[key]=1; out.push({text:line,t:entries[i].t});}
 return out;}
/* "That's not what I said, you got it wrong" says "what I said", which read as asking for the past and sent it */
var SRC_PUT_RIGHT=/^\W*(?:no\b[, ]*)?(?:that|this|it)(?:'s| is| was)? ?(?:not|isn't|wasn't) what i (?:said|meant|told you)\b|\byou(?:'ve)? (?:got|heard|have) (?:it|that|me|this) (?:all )?wrong\b/i;
function srcPutsRight(t){return SRC_PUT_RIGHT.test(String(t==null?'':t).replace(/[\u2018\u2019]/g,"'"));}
/* a turn that names a feeling, and missing somebody is one */
function srcNamesFeeling(said,read){return !!(read&&read.feel&&read.feel.length)||SRC_WHO_MISS.test(String(said==null?'':said))||SRC_WHO_MISSN.test(String(said==null?'':said));}
function srcBriefAsksPast(said){return !lucRead(said).act&&SRC_BRIEF_PAST.test(String(said==null?'':said));}
function srcPersonBrief(o,who,skip){
 o=o||{}; skip=Array.isArray(skip)?skip:[];
 /* EVERY NOTE PASSES THE SAME SCREEN THE CURRENT TURN DOES, 25 December: a
    field the safety reader fires on is left out, whole, before it is cut */
 var cl=function(t,max){var s=String(t==null?'':t); return typeof srcSafe==='function'&&srcSafe(s)?'':srcModelFit(srcModelStrip(s,who).text,max||200);};
 var list=function(a,n){return (Array.isArray(a)?a:[]).map(function(x){return cl(x,60);}).filter(Boolean).slice(0,n);};
 var laws=list(o.laws,3), feel=list(o.feelings,3), places=list(o.places,2), P={};
 var band=cl(o.band,40);
 /* THE FIRST NAME, 22 December, the owner: "The AI should know my fucking name.
    It is the brain of the entire system." One token, letters only, so a
    surname, an email or an id typed into the name field never rides along,
    and the line itself asks for sparing use because the model's own habit is
    to open every reply with it. Never dropped by skip: it is not a thing a
    reply "used", it is who is speaking. Omitted when no name is set. */
 var fn=String(o.first==null?'':o.first).trim().split(/[^\p{L}\p{M}'\u2019-]+/u)[0].replace(/^['\u2019-]+|['\u2019-]+$/g,'');
 if(fn&&[...fn].length>=2&&[...fn].length<=30&&!/@/.test(String(o.first))&&SRC_MODEL_NOT_NAMES.indexOf(fn.toLowerCase())<0)
  P.name={w:[],t:'Their name is '+fn+'. Use it rarely, about once a conversation, never in every reply.'};
 if(typeof o.cq==='number'&&isFinite(o.cq)&&o.cq>=0&&o.cq<=100)
  P.cq={w:[band].filter(Boolean),t:'Their CQ is '+Math.round(o.cq)+' of 100'+(band?', the band called '+band:'')+'.'};
 else if(o.cq===null&&o.answering)P.cq={w:[],t:'They have not answered every law yet, so there is no CQ figure to speak of.'};
 var tp0=o.top&&cl(o.top.t,320); if(tp0)P.top={w:[cl(o.top.nm,40)],t:tp0};
 var fm=SRC_BRIEF_FORMULA.on&&srcBriefFormula(o.formula); if(fm)P.formula=fm;
 if(laws.length)P.laws={w:laws,t:'Lowest laws: '+laws.join(', ')+'.'};
 if(SRC_BRIEF_SELF.on&&o.self){var me=srcBriefSelf(o.self,o.said), room=SRC_BRIEF_SELF_MAX;
  ['bound','sab','sabg','arch','archg'].forEach(function(k){if(!me[k])return; var t=cl(me[k].t,200); if(t&&t.length<=room){P[k]={w:me[k].w,t:t}; room-=t.length;}});}
 if(feel.length||places.length)P.feel={w:feel.concat(places),
  t:(feel.length?'Heaviest feelings: '+feel.join(', then ')+(places.length?', mostly at '+srcBriefList(places):''):'Most of the charge sits at '+srcBriefList(places))+'.'};
 var be=cl(o.becoming,100).replace(/[.\s]+$/,''); if(be)P.avatar={w:[be],t:'Avatar: becoming '+be+'.'};
 var mk=cl(o.mask,40); if(mk)P.mask={w:[mk],t:'The mask they wear most is '+mk+'.'};
 var rl=cl(o.releasing,200); if(rl){var rt0=rl.replace(/^First, because /,'Their avatar releases first because ').replace(/\byour\b/g,'their').replace(/\byou tagged\b/g,'they tagged').replace(/\bwho you are\b/g,'who they are').replace(/[.\s]*$/,'.');
  /* the avatar's own tag is their choice; a feeling heard in the avatar's words
     is the engine's reading of them, so it is a guess (o.heard names it) */
  if(o.heard)P.heard={w:list([o.heard],1),t:rt0}; else P.rel={w:[],t:rt0};}
 var ls=cl(o.lastRelease,120); if(ls)P.last={w:ls.split(', '),t:'Last release: '+ls+'.'};
 var pr=cl(o.practice,80); if(pr)P.practice={w:[],t:'Practice: '+pr+'.'};
 var rt=cl(o.ritual,60); if(rt)P.ritual={w:[rt],t:'Today\u2019s ritual: '+rt+'.'};
 /* THE QUEST UNDER WAY, 24 December: its name and the day, read by the quest's
    own card (questBrief), the way the laws and the releases are read by theirs.
    A paused quest, or none, is no line. The level is not in it: how big a
    quest is belongs to the person and is never CQ's to raise. */
 var qc=typeof cqCard==='function'?cqCard('quest'):null, qt=o.quest!==undefined?o.quest:qc&&qc.brief?qc.brief():null;
 var qn=qt?cl(qt.title,80):''; if(qn)P.quest={w:[qn],t:'Their quest: '+qn+', day '+qt.n+' of '+qt.m+'.'};
 /* the first turn of the loop is closed (firstClosed, engine/firstturn.js), so
    CQ never walks a person through a first session they have had */
 if(o.turn===true)P.turn={w:[],t:'They have told a story, run a release and done one small act, so they are not new here.'};
 var sk=cl(o.stack,160); if(sk)P.stack={w:[],t:sk.replace(/\bYour\b/g,'Their').replace(/\byour\b/g,'their')};
 var ch=cl(o.change,160); if(ch)P.change={w:[],t:'This week: '+ch.replace(/\.$/,'')+'.'};
 /* the two first tests, whether each was done and nothing more (ftBrief, engine/firsttests.js) */
 var ft=cl(o.tests,80); if(ft)P.tests={w:[],t:ft+'.'};
 /* the week's line when it names a point the engine read, which is a guess */
 var wk=cl(o.week,160); if(wk)P.week={w:BANDS.filter(function(b){return new RegExp('\\b'+b+'\\b').test(wk);}),t:'This week: '+wk.replace(/\.$/,'')+'.'};
 /* THE OPEN THREAD, 22 December (engine/threads.js): one phrase, the one the
    next offer would name, cut with the same strip as the rest. It sits ahead
    of the stack, the week and the topic, so the cut takes those first. */
 /* 27 December: with its pieces, depth and agreed links where the page has them (thrBriefLine) */
 var th=cl(o.thread,60), tl=th?cl(o.threadLine,THR_LINE_MAX):''; if(th)P.thread={w:[th],t:tl||'Open thread: '+th+'.'};
 /* WHAT THEY ASKED CQ TO REMEMBER, 25 December (memBrief, engine/memory.js): only
    what today's words name, three at the most, each kept on their own yes */
 var mm=(Array.isArray(o.memory)?o.memory:[]).slice(0,3).map(function(x){return {w:x.w||[],t:cl(x.t,120)};}).filter(function(x){return x.t;});
 var mem=function(n){var r=mm.slice(0,n); return {w:r.reduce(function(a,x){return a.concat(x.w);},[]),
  t:'You remember, from what they kept and released: '+r.map(function(x){return x.t;}).join('; ')+'. Never list this or open with it. Say a name only when they bring that person up. If today sounds like something here, ask if it is, never say it is.'};};
 if(mm.length)P.mem=mem(mm.length);
 var wh=SRC_BRIEF_WHOLE.on&&srcBriefWhole(o.whole); if(wh)P.whole=wh;
 var tp=cl(o.topic,60); if(tp)P.topic={w:[tp],t:'Their last entry landed at '+tp+'.'};
 /* THE LAST ENTRIES, SHORT, 22 December, the owner: "Any context." Up to three,
    newest first, about 200 characters each, name taken out like everything
    else, a held (safety) entry never. They go last and shrink first: when the
    rest leaves less than the three need, each excerpt is cut shorter, then
    the oldest drops, so the figures above them are never the cost. The page
    hands none when the person said no to past entries. */
 var ex=(Array.isArray(o.excerpts)?o.excerpts:[]).filter(function(t){
   var x=t&&typeof t==='object'?t.t:t;
   return typeof x==='string'&&x.trim()&&!(typeof srcSafe==='function'&&srcSafe(x));}).slice(0,3)
   .map(function(t){return typeof t==='string'?{t:t,d:''}:{t:t.t,d:String(t.d||'')};});
 var parts=[], used=SRC_BRIEF_LEAD.length, open={};
 /* what a group's label costs, paid once by the first part in it */
 var lab=function(k){var g=srcBriefGroup(k); return g&&!open[g]?1+SRC_BRIEF_LABEL[g].length:0;};
 var put=function(k,w,t){used+=lab(k)+1+t.length; open[srcBriefGroup(k)]=1; parts.push({k:k,g:srcBriefGroup(k),w:w,t:t});};
 var fit=function(k){
  if(!P[k]||(k!=='name'&&skip.indexOf(k)>=0))return;
  /* THE MEMORY SHRINKS BEFORE IT IS LOST, 26 December: three long rows that did not fit left all three out. The
     rows come best first, so the last goes first */
  if(k==='mem')for(var n=mm.length-1;n>0&&used+lab(k)+1+P[k].t.length>SRC_BRIEF_MAX;n--)P[k]=mem(n);
  if(used+lab(k)+1+P[k].t.length<=SRC_BRIEF_MAX)put(k,P[k].w,P[k].t);};
 SRC_BRIEF_ORDER.forEach(fit);
 /* THE STORY SO FAR, 22 December (CQ review, step 3). The request carries the
    last few messages and no more, so a story told over a dozen turns lost its
    beginning: the boss was gone by the time dad arrived. The page hands the
    earlier turns of the one pinned thread (threads.js thrPin) that the recent
    window no longer holds, and they ride here in the order they were told, up
    to four, name taken out, each cut at a word. They go ahead of the past
    entries and share the one 1200 cap, which stays the ceiling: the figures
    above are never the cost and the entries below shrink first. */
 var sy=(Array.isArray(o.story)?o.story:[]).filter(function(t){
   return typeof t==='string'&&t.trim()&&!(typeof srcSafe==='function'&&srcSafe(t));}).slice(-4);
 if(sy.length&&skip.indexOf('story')<0){
  var shead=' Earlier in this story, in their own words, in the order told:', sleft=Math.min(560,SRC_BRIEF_MAX-used-lab('story')-shead.length-1);
  for(var m=sy.length;m>0;m--){
   var seach=Math.min(200,Math.floor((sleft-(m-1)*3)/m)-2);
   if(seach<40)continue;
   var sq=sy.slice(sy.length-m).map(function(t){return '\u201c'+srcBriefCut(srcModelStrip(t,who).text,seach)+'\u201d';}).filter(function(x){return x.length>2;});
   if(!sq.length)break;
   var stx=shead.trim()+' '+sq.join(' ');
   put('story',[],stx); break;}}
 if(ex.length&&skip.indexOf('recent')<0){
  var head=' Older journal entries, newest first, not from this conversation: ', left=SRC_BRIEF_MAX-used-lab('recent')-head.length-1;
  for(var n=ex.length;n>0;n--){
   var dates=ex.slice(0,n).reduce(function(a,e){return a+(e.d?e.d.length+3:0);},0);
   var each=Math.min(200,Math.floor((left-dates-(n-1)*3)/n)-2);
   if(each<40)continue;
   var q=ex.slice(0,n).map(function(e){var c=srcBriefCut(srcModelStrip(e.t,who).text,each);return c?(e.d?'('+e.d+') ':'')+'\u201c'+c+'\u201d':'';}).filter(Boolean);
   if(!q.length)break;
   var tx=head.trim()+' '+q.join(' ');
   /* its words are the entries' own, so a reply that used one is seen by
      srcBriefSaid and the next turn does not say it again */
   put('recent',srcBriefWords(ex.slice(0,n).map(function(e){return e.t;}).join(' ')),tx); break;}}
 SRC_BRIEF_GUESS.forEach(fit);
 /* a name alone is not a brief: the server is never sent a line that says
    only who they are */
 if(!parts.some(function(x){return x.k!=='name';}))return null;
 var G=['','told','rec','guess'];
 parts=G.reduce(function(a,g){return a.concat(parts.filter(function(x){return x.g===g;}));},[]);
 var say=function(gs){return [SRC_BRIEF_LEAD].concat(gs.map(function(g){
  var own=parts.filter(function(x){return x.g===g;}).map(function(x){return x.t;}).join(' ');
  return own&&g?SRC_BRIEF_LABEL[g]+' '+own:own;}).filter(Boolean)).join(' ');};
 /* sure is the same notes with no guess in them. It is what a server that
    does not know the labels is sent, since that server calls every note true,
    and it is what a reply may state (srcModelLand). '' when all was a guess. */
 var sure=parts.some(function(x){return x.g==='told'||x.g==='rec';})?say(G.slice(0,3)):'';
 return {text:say(G), sure:sure, parts:parts, chars:used};}
/* WHAT THE PERSON TURNED DOWN IS NEVER SENT AGAIN, 24 December (D3). rows are
   the record's entries and, last, the entry being written, each {text,
   verdicts}. Answers the seats whose last answer is a no or a correction
   (evCarried, so a later yes reopens one) and the feelings those entries read
   at those seats, because "grief at the heart, not me" turns down the grief as
   well as the heart. Only an entry that carries a no is parsed. Pure. */
function srcBriefDeclined(rows){
 var seats=evCarried(rows), feel={};
 (rows||[]).forEach(function(e){
  if(!e||!e.text)return;
  var no=storyDeclinedSeats(e.verdicts);
  if(!Object.keys(no).some(function(k){return seats[k];}))return;
  parseStory(e.text).imprints.forEach(function(im){
   var k=B2K[im.band]; if(k&&no[k]&&seats[k]&&im.fetter)feel[im.fetter]=true;});});
 return {seats:seats, feelings:feel};}
/* which parts a reply used: a part is used when the reply says one of its own
   words (a law, a feeling, a mask, a topic). A part with no words of its own
   (the CQ, the practice) is read by its figure or its leading noun. */
function srcBriefSaid(line,brief){
 var l=' '+String(line==null?'':line).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').replace(/\s+/g,' ')+' ';
 var lead={cq:'cq',practice:'practice',stack:'archetype',change:'this week',week:'this week',rel:'releasing',heard:'releasing',tests:'test'};
 return ((brief&&brief.parts)||[]).filter(function(x){
  var hit=x.w.some(function(w){var n=w.toLowerCase().replace(/[^a-z0-9\u00c0-\u024f ]+/g,' ').replace(/\s+/g,' ').trim(); return n&&l.indexOf(' '+n+' ')>=0;});
  return hit||(lead[x.k]&&l.indexOf(' '+lead[x.k]+' ')>=0);}).map(function(x){return x.k;});}
/* A GUESS MAY BE ASKED ABOUT AND NEVER STATED, 24 December (D3). The server
   asks the model for that, and this holds it: a sentence that is not a question
   and says a guess's own word, which neither the sure notes nor the person's
   words carry, is cut. A question that says it is kept. Pure. */
function srcGuessCut(line,brief,said){
 var fold=function(t){return ' '+String(t==null?'':t).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g,' ').trim()+' ';};
 var sure=fold((brief&&brief.sure||'')+' '+String(said||'')), ws=[];
 ((brief&&brief.parts)||[]).forEach(function(x){if(x.g==='guess')x.w.forEach(function(w){if(sure.indexOf(fold(w))<0)ws.push(fold(w));});});
 return (String(line==null?'':line).match(/[^.!?]+[.!?]*["\u201d\u2019]?/g)||[]).map(function(x){return x.trim();}).filter(function(x){
  return x&&(/\?["\u201d\u2019]?$/.test(x)||!ws.some(function(w){return fold(x).indexOf(w)>=0;}));}).join(' ');}
/* the guesses a reply asked about, by their own words, longest first. Pure. */
function srcGuessAsked(line,brief){
 var fold=function(t){return ' '+String(t==null?'':t).toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g,' ').trim()+' ';};
 var qs=(String(line==null?'':line).match(/[^.!?]+\?/g)||[]).map(fold), out=[];
 ((brief&&brief.parts)||[]).forEach(function(x){if(x.g==='guess')x.w.forEach(function(w){
  if(out.indexOf(w)<0&&qs.some(function(q){return q.indexOf(fold(w))>=0;}))out.push(w);});});
 return out;}
/* A NUMBER OR A DAY THE REPLY SAYS MUST BE IN THE BRIEF OR IN THE PERSON'S OWN
   WORDS, 22 December. A model told a person's CQ and last release will round,
   guess a weekday or invent a count; "You let go of shame on Tuesday" is true
   only if Tuesday is in what it was shown. Every digit run and every weekday
   name in the reply is looked up in the brief and the turn text; one that is in
   neither holds the line. Pure; true when the line may stand. */
var SRC_DAYS=/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|yesterday|last (?:week|month|night))\b/gi;
function srcBriefGround(line,brief,said){
 var l=String(line==null?'':line), src=(String(brief||'')+' '+String(said||'')).toLowerCase();
 var nums=l.match(/\d+/g)||[], days=(l.match(SRC_DAYS)||[]).map(function(x){return x.toLowerCase();});
 return nums.every(function(n){return new RegExp('(^|\\D)'+n+'(\\D|$)').test(src);})&&
  days.every(function(d){return src.indexOf(d)>=0;});}

/* A REPLY, OR NOT. Trimmed; the quotation marks a model sometimes wraps its
   answer in come off; a dash used as punctuation becomes a comma, since this
   product writes none (CLAUDE.md, voice) and the instruction not to is not a
   guarantee. Refused, so the turn is answered offline: empty, more than one
   paragraph, longer than a reply, or carrying back one of the brackets the
   strip put in, which would print "[name]" at a person. Nothing else in the
   words is changed: whether they may be shown is srcVetLine's to say. */
/* CQ NEVER RECOMMENDS A DOCTOR, 22 December, the owner: "No, I do not want CQ ever recommending seeing a doctor.
   Ever." A sentence of the model's that recommends one, or a therapist or any medical help, is dropped. A mention of
   the person's own doctor stays. The safety line is not a model reply and never passes here. */
var NODOC_WHO='\\b(?:doctor|physician|gp|clinician|therapist|therapy|counsell?or|counsell?ing|psychologist|psychiatrist|medical|health ?care|professional)\\b';
var NODOC=new RegExp([
 '(?:^|[,;:] *|\\b(?:please|should|could|might|may want to|need to|ought to|consider|try|recommend(?:ed)?|suggest|worth|help to|make sure(?: to| you)?|be sure to|why not|can you|have you (?:thought about|considered))\\s+(?:you\\s+)?)(?:see(?:ing)?|talk(?:ing)? (?:to|with)|speak(?:ing)? (?:to|with)|consult(?:ing)?|visit(?:ing)?|seek(?:ing)?|get(?:ting)?|book(?:ing)?|call(?:ing)?|check(?:ing)? (?:in )?with|reach(?:ing)? out to)\\b[^.?!]{0,60}?'+NODOC_WHO,
 '\\bget(?:ting)? (?:it|that|this) (?:checked|looked at|seen to)\\b',
 NODOC_WHO+'[^.?!]{0,30}\\b(?:can|could|may|might|would) help\\b'].join('|'),'i');
function srcNoDoctor(line){
 var s=String(line||'');
 if(!NODOC.test(s)&&!new RegExp(NODOC_WHO+'|checked|looked at','i').test(s))return s;
 return (s.match(/[^.!?]+[.!?]*\s*/g)||[]).filter(function(x){return !NODOC.test(x.trim());}).join('').trim();}
function srcModelTake(raw,recovery){
 var s=typeof raw==='string'?raw.trim():'';
 var q=s.match(/^["“‘'](.*)["”’']$/);
 if(q)s=q[1].trim();
 s=s.replace(/\s*[\u2014\u2013]\s*/g,', ').replace(/\s+-\s+/g,', ');
 if(!s||/[\r\n]/.test(s)||s.length>(recovery?SRC_MODEL_MAX_TURN:SRC_MODEL_MAX_REPLY)||/\[[a-z]+\]/i.test(s))return '';
 return srcNoDoctor(s);}

/* A narrow dialogue guard for negotiated recovery, not a semantic judge.
   A question is not answered by playing it back. Preserve deliberate
   quotation requests and all other non-identical, potentially useful lines.
   Any trimmed remainder still has to pass the original evidence gate. */
function srcModelDialogueLine(line,current,act,previous){
 var s=String(line||'').trim(),u=String(current||'').trim();
 if(['question','explain','clarify','complain'].indexOf(act)<0||!u||!s)return {line:s,reason:''};
 if(act!=='complain'&&/^(?:(?:(?:can|could|would|will) you\s+)?please\s+|(?:can|could|would|will) you\s+)?(?:repeat|quote|say back|read back)\b/i.test(u))return {line:s,reason:''};
 var norm=function(v){return String(v||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim();};
 var key=norm(u),reply=norm(s),prior=norm(previous);
 // Short explicit questions also require an answer; retain ordinary short affirmations.
 var questionMark=/[?？]$/.test(u),shortQuestion=act==='question'&&/^(?:why|how|what|when|where|who|which|whose|whom|can you|could you|do you|does that|is it)(?:\s|$)/.test(key);
 // Match the explicit short request forms already classified by srcRecoveryAct.
 var shortExplanation=act==='explain'&&/^(?:explain|define|compare)(?:\s|$)/.test(key);
 var eligible=!!key&&(key.split(/\s+/).length>=3||questionMark||shortQuestion||shortExplanation);
 if((eligible&&reply===key)||(act==='complain'&&prior&&reply===prior))return {line:'',reason:'echo_hold'};
 // Consume repeated literal prefixes, not paraphrases. Every remainder still goes through the door.
 if(eligible&&(questionMark||shortQuestion)){
  var rest=s,removed=false;
  // Match the complete question even when the user asked more than one.
  // A partial match must never consume a different question.
  while(rest){
   var marks=/[?？]/g,mark,end=-1;
   while((mark=marks.exec(rest))){
    var prefix=norm(rest.slice(0,mark.index+1));
    if(prefix===key){end=mark.index+1;break;}
    if(key.indexOf(prefix+' ')!==0)break;
   }
   if(end<0)break;
   rest=rest.slice(end).trim();removed=true;
   if(!rest||norm(rest)===key)return {line:'',reason:'echo_hold'};
  }
  if(removed)return {line:rest,reason:'echo_repair'};
 }
 return {line:s,reason:''};
}

/* A FAILED REPLY, BY CLASS. r is authTalk's or authTalk2's failure (ui/auth.js):
   code is the server's own word, or 'timeout' when the wait ran out, or 'net'
   when no server answered at all; reason is the fixed word reboot-os
   src/talk.js (talkClaimsRead) sends beside invalid_schema for the rule a
   refused envelope broke. Only a word on this list is kept: the field
   crosses a network, and anything else in it would be printed into a hover
   as if the server had said it. local is a reply that arrived and this
   device refused itself (srcModelTake), which is a refusal too, and the
   hover says whose. Answers {k:'timeout'|'offline'|'refused', why}. */
var SRC_MODEL_FAIL_WORDS=['not_json','fields','text','type','span','evidence','undeclared'];
function srcModelFail(r){
 var code=r&&typeof r.code==='string'?r.code:'';
 if(code==='timeout')return {k:'timeout',why:''};
 if(code==='net')return {k:'offline',why:''};
 if(r&&r.local)return {k:'refused',why:'local'};
 var why=code==='invalid_schema'&&SRC_MODEL_FAIL_WORDS.indexOf(r.reason)>=0?r.reason:code==='upstream'?'upstream':'';
 return {k:'refused',why:why};}

/* THE WORDS A PERSON READS ABOUT IT, what status() says when something
   changes or fails. Held to the house voice (python3 .claude/skills/
   atuned-voice/check.py).
   THE CONSENT WORDS ARE GONE, ruling 262, 18 December: the question that
   named the company (ask, yes, no), the switch beside the conversation
   (toggle, saidYes, saidNo), the second grant for the last few lines
   (session, sessionOn, sessionOff, savedSessionYes, savedSessionNo) and the
   unsaved notice that went with both. The owner: "They don't get even an
   option." tests/srcmodel.js holds that none of them comes back. */
var SRC_MODEL_SAY={
 cap:'This month’s written replies are used up. SeaQ answers from this device until the month turns.',
 /* WHY IT DID NOT ARRIVE, 18 December. One line, 'The written reply did not
    arrive', stood for a reply that ran past the wait, a server that refused
    the model's answer and a page with no connection, and the tally counted a
    server refusal as offline: measured on a 502 upstream, the bar said "did
    not arrive" and srcModelRouteSummary read offline 1. srcModelFail names
    the class; the server's own fixed word, when it sent one, is the hover
    (engine/data/gloss.js, srcfail:), never a caption under the bar. */
 timeout:'The written reply timed out, so this reply is from this device.',
 refused:'The written reply was refused, so this reply is from this device.',
 offline:'The server could not be reached, so this reply is from this device.',
 held:'A written reply failed the line check. This reply is from this device.',
 /* "until you choose again" came off with the switch it pointed at */
 provider:'The reply provider changed. SeaQ is answering from this device.',
 off:'Written replies are switched off on the server. SeaQ answers from this device.'
};

/* exported through engine/export.js, which loads after this file and assigns
   module.exports whole, so an Object.assign here would be overwritten */
