/* ============================================================
   SOURCE AI'S WORDS, WRITTEN BY A LANGUAGE MODEL: THE PURE HALF. Stage 7 of
   the Source AI Companion plan (Source_AI_Companion_Plan_2026-12-03.md), his
   yes to its Decision 1 on 4 December, DECISIONS.md "OVERRIDDEN, 4
   December": "Yes, of course I want it flipped on. That's why I had it
   designed. You shouldn't have to ask." The plan's privacy terms came with
   the yes, and this file is the part of them that runs on the device and can
   be proved headless (tests/srcmodel.js):

     srcModelStrip     the name is removed on the device, before anything is
                       sent, and an email, a long run of digits and anything
                       shaped like an id go with it
     srcModelEligible  which turns may be sent at all: only on a yes, only
                       while the server says it is on, never under the safety
                       door, never for a worked example, never past the cap,
                       and only for a turn Source AI was going to answer by
                       saying something back (listen), never the reading's
                       own questions (ask), which drive the walk and the
                       verdict rows and are not the model's to rewrite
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
 srcModelNameParts(who.names).forEach(function(w){
  var word=SRC_MODEL_WORD_NAMES.indexOf(w.toLowerCase())>=0;
  var re=new RegExp('(^|[^\\p{L}\\p{M}\\p{N}])('+srcModelEsc(w)+')((?:[\'’]s)?)(?=$|[^\\p{L}\\p{M}\\p{N}])','giu');
  s=s.replace(re,function(m,pre,hit,poss){
   if(word&&hit.charAt(0)===hit.charAt(0).toLowerCase())return m;
   n++; return pre+SRC_MODEL_PH.name+poss;});});
 return {text:s, removed:n};}

/* WHICH TURNS MAY LEAVE. Answers '' when this one may, or the reason it may
   not, one word each, so the page and the gate read the same answer:
     consent  no yes on this device, to this company
     off      the server says written replies are not on, or has not said
     example  a worked example is open, which is nobody's own words
     safe     the safety door is up: those words never leave, and the door
              is the product's own, never a model's
     cap      this month's turns are spent
     move     not a said back turn (an ask, an act, a vent, Move on), or one
              Source AI had chosen to answer with silence
     empty    nothing to send
     long     more than the server takes */
function srcModelEligible(o){
 o=o||{};
 if(o.consent!=='yes')return 'consent';
 if(o.on!==true)return 'off';
 if(o.example)return 'example';
 if(o.safe)return 'safe';
 if(o.capped)return 'cap';
 if(o.move!=='listen'||o.act||!o.said)return 'move';
 var t=String(o.text==null?'':o.text).trim();
 if(!t)return 'empty';
 if(t.length>SRC_MODEL_MAX_TURN)return 'long';
 return '';}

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
   saying no, and the switch beside the conversation is where it changes. */
function srcModelConsent(stored,by){
 if(!stored||typeof stored!=='object')return '';
 if(stored.c==='no')return 'no';
 if(stored.c==='yes'&&by&&stored.by===by)return 'yes';
 return '';}

/* A REPLY, OR NOT. Trimmed; the quotation marks a model sometimes wraps its
   answer in come off; a dash used as punctuation becomes a comma, since this
   product writes none (CLAUDE.md, voice) and the instruction not to is not a
   guarantee. Refused, so the turn is answered offline: empty, more than one
   paragraph, longer than a reply, or carrying back one of the brackets the
   strip put in, which would print "[name]" at a person. Nothing else in the
   words is changed: whether they may be shown is srcVetLine's to say. */
function srcModelTake(raw){
 var s=typeof raw==='string'?raw.trim():'';
 var q=s.match(/^["“‘'](.*)["”’']$/);
 if(q)s=q[1].trim();
 s=s.replace(/\s*[\u2014\u2013]\s*/g,', ').replace(/\s+-\s+/g,', ');
 if(!s||/[\r\n]/.test(s)||s.length>SRC_MODEL_MAX_REPLY||/\[[a-z]+\]/i.test(s))return '';
 return s;}

/* THE WORDS A PERSON READS ABOUT IT. One plain sentence before the first
   turn that would ever leave, the plan's term, and the switch that changes
   it later, and what status() says each time something changes or fails.
   Held to the house voice (python3 .claude/skills/atuned-voice/check.py): the
   fact, the company by name, what is taken out, what is kept. "Keeps none of
   it" is true because the server refuses to talk until the company's written
   promise is filed (src/talk.js, TALK_PROVIDER_CONFIRMED) and itself writes
   nothing down. */
var SRC_MODEL_SAY={
 ask:function(by){return 'Source AI can answer in its own words by sending what you just said, without your name, to '+by+', which keeps none of it.';},
 yes:'Send my words',
 no:'Keep them here',
 toggle:function(by){return 'Let '+by+' write Source AI’s replies';},
 saidYes:function(by){return 'Saved. Source AI’s replies are written by '+by+' now. Your name is taken out before anything is sent.';},
 saidNo:'Saved. Source AI’s replies stay on this device.',
 unsaved:'This browser would not save the choice, so it lasts until this page closes.',
 cap:'This month’s written replies are used up. Source AI answers from this device until the month turns.',
 upstream:'The written reply did not arrive. This reply is from this device.',
 held:'A written reply failed the line check. This reply is from this device.',
 off:'Written replies are switched off on the server. Source AI answers from this device.'
};

/* exported through engine/export.js, which loads after this file and assigns
   module.exports whole, so an Object.assign here would be overwritten */
