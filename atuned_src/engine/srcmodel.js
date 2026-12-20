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
   this is answered offline, which is what it would have been anyway. */
var SRC_MODEL_MAX_TURN=600;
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
function srcModelCapped(b,month){
 return !!b&&b.month===month&&typeof b.left==='number'&&b.left<=0;}
function srcModelBudget(month,left){
 return {month:month, left:Math.max(0,Math.floor(+left||0))};}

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
   turn (the session scope), and the voice is sent a line as it stands, the
   name and the earlier-entry sentence included (authVoiceText in ui/auth.js,
   srcVoiceOwn in ui/storyui.js). false: the ruling holds again as #365 left
   it, srcModelConsent answers no for OpenAI whatever is stored, and the voice
   strips the name and drops the earlier-entry sentence. What does not move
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
/* The standing yes the paused ruling stands in for: the current turn, the
   last few lines of this conversation, and (context, 20 December) the
   person's own CQ, laws, imprints, reading and recent entries, below.
   localHistory and shareHistory stay false: they are the "use my past
   entries" box's business on the device (the composer's own memory), and
   what a model is shown of the entries is the context scope's, gated again
   by that same box (srcPastOn). Null when the switch is off or no company is
   named yet. */
function srcModelDefaultGrant(by,enabled){
 if(enabled===undefined)enabled=SRC_TALK_MODEL_ENABLED;
 if(!enabled||!by)return null;
 return {c:'yes',v:2,by:String(by),
  scopes:{utterance:true,session:true,context:true,localHistory:false,shareHistory:false},at:'mvp-default'};}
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

/* THE PERSON'S OWN DATA, SHOWN TO THE MODEL, 20 December, the owner, typed:
   "It needs to. It should see all that." Until then the model got the turn
   and a few lines of this conversation, and CQ in its prompt was a persona
   name, never the person's figure (AUDIT_WIRING.md, CQ end to end, step 8).
   srcModelContext builds what the server's talk-context.js takes, and the
   server holds the same bounds, refusing by name and never clamping; here
   the bounds are met by choosing, so a request the server would refuse is
   never sent.

     cq           the person's CQ, a whole number
     laws         the lowest three and highest three answered, by name
     imprints     the six heaviest named feelings, by charge
     reading      up to four lines of what Source AI worked out, as shown
     pastEntries  the last three entries, only on the person's own yes to
                  past entries (o.past is [] when it is no or unanswered)

   THE NAME IS NOT IN IT. Every string, a law name and a reading line and an
   entry alike, goes through srcModelStrip first, the same strip the turn
   gets, so the name, an email, long numbers and id shapes are brackets
   before they leave. That is the separate ruling and it did not move. An
   entry the safety door holds (srcSafe) never leaves, the same door the turn
   has.

   facts IS THE EVIDENCE, in label order: ids[i] is 'c'+i, and facts[i] is
   the sentence the server shows the model as line [c<i>] and the sentence a
   claim citing c<i> is checked against (srcClaimsVerdict). The strings are
   pinned against the server's by tests/srcmodel.js and
   test/talk-context.test.mjs, so a model reply can say only what a line
   carries. Answers {context, facts, ids, chars} or null when there is
   nothing to send. Pure: the page hands in the values it read. */
var SRC_CONTEXT_REVISION='person-context-1';
var SRC_CONTEXT_MAX={laws:6,imprints:6,reading:4,past:3,name:40,line:300,entry:400,chars:6000};
/* WHOLE NUMBERS, NOT ONE DECIMAL. A figure with a point in it is split into two
   sentences by the claims check (qcSentences reads the point as a full stop),
   so "Your CQ is 62.4 out of 100." could never be supported by its own line,
   measured on the first cut. A whole number is also all the person has ever
   been shown for these (CQ, a law, a charge read as a share of ten). */
function srcModelRound1(x){return Math.round(x);}
/* a line cut at the last sentence end that fits, or whole; '' when no whole
   sentence fits, so a half sentence is never sent as if it were one */
function srcModelFit(t,max){
 t=String(t==null?'':t).replace(/\s+/g,' ').trim();
 if(t.length<=max)return t;
 var cut=t.slice(0,max), i=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('! '),cut.lastIndexOf('? '));
 return i>0?cut.slice(0,i+1):'';}
/* an entry is the person's own words, so it may be cut at a word, which a
   reading line may not be cut at */
function srcModelFitEntry(t,max){
 t=String(t==null?'':t).replace(/\s+/g,' ').trim();
 if(t.length<=max)return t;
 var cut=t.slice(0,max), i=cut.lastIndexOf(' ');
 return (i>0?cut.slice(0,i):cut).replace(/[\s,;:]+$/,'');}
function srcModelContextFacts(c){
 var f=[];
 if(!c)return f;
 if(typeof c.cq==='number')f.push('Your CQ is '+c.cq+' out of 100.');
 (c.laws||[]).forEach(function(x){f.push('Your '+x.name+' law is at '+x.score+' out of 10.');});
 (c.imprints||[]).forEach(function(x){f.push('Your '+x.name+' imprint carries a charge of '+x.charge+' out of 10.');});
 (c.reading||[]).forEach(function(t){f.push(t);});
 (c.pastEntries||[]).forEach(function(t){f.push(t);});
 return f;}
function srcModelContext(o,who){
 o=o||{};
 var M=SRC_CONTEXT_MAX, c={}, strip=function(t){return srcModelStrip(t,who).text;};
 var num=function(v,hi){return typeof v==='number'&&isFinite(v)&&v>=0&&v<=hi;};
 if(num(o.cq,100))c.cq=srcModelRound1(o.cq);
 var named=function(list,key){
  return (Array.isArray(list)?list:[]).map(function(x){
   if(!x||!num(x[key],10))return null;
   var n=strip(String(x.name==null?'':x.name)).replace(/\s+/g,' ').trim();
   if(!n||n.length>M.name)return null;
   var q={name:n}; q[key]=srcModelRound1(x[key]); return q;}).filter(Boolean);};
 var laws=named(o.laws,'score').sort(function(a,b){return a.score-b.score;});
 if(laws.length){
  var low=laws.slice(0,3), high=laws.slice(Math.max(3,laws.length-3));
  c.laws=low.concat(high);}
 var imps=named(o.imprints,'charge').filter(function(x){return x.charge>0;}).sort(function(a,b){return b.charge-a.charge;}).slice(0,M.imprints);
 if(imps.length)c.imprints=imps;
 var reading=(Array.isArray(o.reading)?o.reading:[]).map(function(t){return srcModelFit(strip(t),M.line);}).filter(Boolean).slice(0,M.reading);
 if(reading.length)c.reading=reading;
 var past=(Array.isArray(o.past)?o.past:[]).filter(function(t){
   return typeof t==='string'&&t.trim()&&!(typeof srcSafe==='function'&&srcSafe(t));})
  .map(function(t){return srcModelFitEntry(strip(t),M.entry);}).filter(Boolean).slice(-M.past);
 if(past.length)c.pastEntries=past;
 var facts=srcModelContextFacts(c);
 if(!facts.length)return null;
 var chars=facts.reduce(function(n,t){return n+t.length;},0);
 if(chars>M.chars)return null;
 return {context:c,facts:facts,ids:facts.map(function(t,i){return 'c'+i;}),chars:chars};}
/* THE CONTEXT SCOPE, a third grant beside utterance and session, under the
   same utterance yes: revoking the first revokes it. A yes stored before it
   existed has no context scope, so it is not read as one. */
function srcModelConsentContext(stored,by,enabled){
 return srcModelConsent(stored,by,enabled)==='yes'&&!!stored&&!!stored.scopes&&stored.scopes.context===true;}

/* A REPLY, OR NOT. Trimmed; the quotation marks a model sometimes wraps its
   answer in come off; a dash used as punctuation becomes a comma, since this
   product writes none (CLAUDE.md, voice) and the instruction not to is not a
   guarantee. Refused, so the turn is answered offline: empty, more than one
   paragraph, longer than a reply, or carrying back one of the brackets the
   strip put in, which would print "[name]" at a person. Nothing else in the
   words is changed: whether they may be shown is srcVetLine's to say. */
function srcModelTake(raw,recovery){
 var s=typeof raw==='string'?raw.trim():'';
 var q=s.match(/^["“‘'](.*)["”’']$/);
 if(q)s=q[1].trim();
 s=s.replace(/\s*[\u2014\u2013]\s*/g,', ').replace(/\s+-\s+/g,', ');
 if(!s||/[\r\n]/.test(s)||s.length>(recovery?SRC_MODEL_MAX_TURN:SRC_MODEL_MAX_REPLY)||/\[[a-z]+\]/i.test(s))return '';
 return s;}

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
 cap:'This month’s written replies are used up. Source AI answers from this device until the month turns.',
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
 provider:'The reply provider changed. Source AI is answering from this device.',
 off:'Written replies are switched off on the server. Source AI answers from this device.'
};

/* exported through engine/export.js, which loads after this file and assigns
   module.exports whole, so an Object.assign here would be overwritten */
