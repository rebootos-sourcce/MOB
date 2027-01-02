/* ============================================================
   THE COPY GATE. WP2a-4, open item M62 and gap B1: the privacy words.

   A person deciding whether to write about their worst day reads these
   sentences first, and on 8 October several of them were false. The first
   onboarding card said "Nothing you write leaves this device" while the same
   card had just sent the server a random code and was about to send the topic
   the person picked. The Privacy page said "Held in this browser and nowhere
   else" over a table whose last row, the plan, is read off the server. The
   delete screen said "There is no store yet". The quiz said "There is no
   account and no server". And a switch called "Improve the Models" was drawn
   that nothing reads.

   WHAT IS TRUE, read off the code on 9 October at 8a2d77f, and every sentence
   this gate requires is held to it:
     the opening walk through opens   a random code for this browser
                                      (ui/auth.js authFunnelStart)
     the person picks a topic         that topic's key, one of twelve
                                      (ui/onboard.js, authFunnelCheckpoint)
     the walk through is finished     that it was finished
     the first release ends           a random code for that release
     an answer to What changed        a random code for the answer, not the answer
     sign in                          the email, the password, and the first
                                      visit's credential, which joins the marks
                                      above to the account
   The record itself is never sent on this walk: since 21 November the
   profile sync in ui/auth.js runs only for a person signed in who turned on
   Keep my record on my account, and this walk never signs in. tests/sync.js
   holds what that sends.

   WHAT THIS DOES. Opens the built page in a real Chromium at 1600 and 390 and
   reads every tab TABDEF and TABEXTRA name at run time, every Settings section
   ACC_SECS names, every onboarding card, the profile sheet, the feedback sheet
   and the delete confirm, on a blank profile and a loaded one. Then every
   page in funnel/dist, and every state the quiz's own render() names. It reads
   innerText, SVG text and the tooltip a carrier holds, because innerText does
   not see SVG and a tooltip is read like any other line. It prints
   FAIL <surface> <phrase> for every banned denial it finds, and
   FAIL <surface> missing <what> for every required sentence that is absent.

   AND IT WATCHES WHAT IS SENT. The funnel routes are answered by a stub, so
   the walk's own presses really send, and every body key that leaves is held
   against SENDS below. A send the table does not name fails, because a new
   field leaving the device is the moment the words above stop being true.

   CHECKED AGAINST A KNOWN BAD CASE FIRST, in node, before the browser opens:
   the old first card line must be called banned, and the new privacy lines
   must pass, or nothing after it is trusted.

   Run from the repo root, after the three builds:
     NODE_PATH=/opt/node22/lib/node_modules node tests/copy.js
   ATUNED_FILE=other.html and FUNNEL_DIST=other/dir run another build.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');

/* THE BANNED DENIALS. [where, pattern, what is true instead]. One table, and
   the only place a banned phrase is written. "app" is the built page, "all" is
   the app and every funnel page. A denial can be true on one and false on the
   other: the quiz really sends nothing, so "Nothing you answer leaves this
   browser" is true there and is not banned there. */
const BANNED=[
 ['all', /improve the models/i, 'no model is trained on a story, and nothing reads that switch'],
 ['all', /refine the reading/i, 'the same dead switch, by its row label'],
 ['all', /\bno store\b/i, 'our server keeps a sign in and what a first visit sent'],
 ['all', /\bthere is no account\b/i, 'there are accounts'],
 ['all', /\bno server\b/i, 'there is a server'],
 /* 22 December, the owner's ruling: the first name goes to CQ. The sync copy
    ("It never holds the name you enter") is a different thing and still true,
    so only the device-wide promise is banned. */
 ['app', /\bfirst name goes to (?:SeaQ|CQ)\b/i, 'the app takes the first name out since 1 January'],
 ['funnel', /\bfirst name goes to (?:SeaQ|CQ)\b/i, 'the app takes the first name out since 1 January'],
 ['all', /\bname you enter\b[^.]{0,12}\bnever leaves\b/i, 'the first name goes to CQ since 22 December'],
 /* 21 December: Guest left the door on 12 November and the owner then ruled the
    corner Skip out as well, so Terms section 5 said a way in that is not there.
    The true sentence is that an account is needed, and the quiz needs none. */
 ['funnel', /\bpress guest at the door\b/i, 'there is no Guest button; an account is needed to use the app'],
 ['funnel', /\buse at[uü]ned without an account\b/i, 'an account is needed to use the app; only the quiz needs none'],
 ['funnel', /\bpaid plans are not open yet\b/i, 'one paid plan is open (Tier 1, 29 December); only Practitioner is not'],
 ['all', /no request of any kind while you use it/i, 'the app sends a first visit code, a topic and marks'],
 ['all', /\bonly on your device\b/i, 'a first visit sends to our server'],
 ['all', /some things leave, and only when you choose/i, 'a first visit sends without a choice'],
 ['app', /nothing (?:that )?you (?:write|answer|type|enter)\b[^.]{0,24}\b(?:leaves|left) this (?:device|browser)/i,
  'the walk through sends a random code, the topic picked and how far a person gets'],
 ['app', /\bnothing has left this device\b/i, 'a first visit has already sent a random code'],
 ['app', /\beverything\b[^.]{0,20}\b(?:held|kept|stays?|stored)\b[^.]{0,12}\b(?:this|your) (?:device|browser)\b/i,
  'the plan is read off the server and the first visit marks are held there'],
 ['app', /\b(?:held|kept|stored|stays?)\b[^.]{0,40}\bnowhere else\b/i, 'the plan and the first visit marks are also on the server'],
 ['app', /\bnothing about who you are travels\b/i, 'feedback carries the coherence band, the day, the version and the screen'],
 /* a clinical word, 15 October, the owner's non clinical ruling: the instrument
    asks questions and reads answers, it does not diagnose, and a card that said
    "From your diagnostic" claimed a clinic it is not */
 ['app', /\bdiagnos(?:tic|tics|is|ed|e)\b/i, 'the instrument asks questions and does not diagnose'],
 /* a decimal weight or change, 16 October, the owner's 14 October ruling of no
    raw scores on a person's screen: the two pills and the Analytics line printed
    "at a weight of 6.3" and "CQ up 0.1", figures the page shows nowhere else to
    that precision. They print whole numbers like CQ and DQ */
 /* NAMED CHANGE, percent phase 2 slice 2, 17 October: the reason moved. A
    weight prints as a percent of its range now (engine/pct.js), so a decimal
    is still banned, and the percent form itself is held on each moved
    surface by tests/pct.js. The pattern stays as it was until the last
    writer of a whole number weight moves (slice 5), when it widens to every
    weight that is not a percent. */
 ['app', /\bat a weight of \d+\.\d/i, 'a weight prints as a percent of its range, never a decimal'],
 /* NAMED CHANGE, percent phase 2 slice 3, 17 October: a change in CQ is said
    as before and after ("CQ moved from 58% to 61%", pctMove in engine/pct.js),
    so the pattern widens from a decimal move to any signed move */
 ['app', /\bCQ (?:up|down) \d/i, 'a change in CQ is said as before and after, never as a move in a unit the page does not show'],
 /* the top rung's old name, 17 October, the owner's words: "There are four
    tiers. Free, tier one, tier two, tier three, practitioner." It is keyed four
    and is called Practitioner wherever a person can read it */
 ['all', /\btier[ -]?(?:four|4)\b/i, 'the top rung is called Practitioner']];

/* THE REQUIRED SENTENCES. [surface, [patterns that must all sit in one
   sentence], what it must say]. Held by sentence, so two halves on two
   different lines of the page do not add up to one true sentence. */
const REQUIRED=[
 ['privacy', [/\bfirst visit\b/i, /\bsends?\b/i, /\bserver\b/i, /\brandom code\b/i, /\btopic\b/i],
  'one plain sentence naming what a first visit sends'],
 /* 22 December, the owner: "The AI should know my fucking name." The first name
    goes to CQ in the brief, so "the name you enter never leaves this device"
    is false and is banned above; the true sentence is held here instead. The
    rest of the profile name still is not a field of its own. */
/* TURNED OVER, 1 January (ui/aiout.js, DECISIONS.md "SeaQ may read the whole
   person, never who they are"): the screen said the first name goes to SeaQ.
   It is taken out on the device now, with other names and places, and the
   screen says that. The policy page below has its own rows. */
 ['privacy', [/\bname\b/i, /\bplaces\b/i, /\btaken out before\b/i, /\bAI\b/],
  'names and places are taken out before anything goes to the AI'],
 ['privacy', [/\bNo tool catches every name\b/],
  'that no tool catches every name'],
 ['privacy', [/\bHelp\b/, /\bDiscord\b/],
  'Help goes to Discord as written'],
 ['delete', [/\bour server\b/i, /\bfirst visit\b/i],
  'the delete screen says what our server still keeps'],
 /* THE CRISIS PANEL'S NUMBERS, 16 October (engine/data/crisis.js). A number
    nobody explains is a symbol, and a deleted line here is a person in
    trouble left with a bare 741741, so each number is held with the name of
    what it reaches, how to use it and who is there, and the line under them
    is held with what to call anywhere else. Read off the app's panel and the
    quiz's copy of it. Since the review of these screens each number reads as
    its name and short sentences, so each part is held in its own sentence,
    to its full stop. Not from the sentence's start: a button's label carries
    no full stop, so the splitter runs "Call 988" into the next line. */
 ['crisis', [/\b988, Suicide and Crisis Lifeline\.$/], '988 named as the Suicide and Crisis Lifeline'],
 ['crisis', [/\bCall or text, any hour\.$/], 'how to reach 988, by call or text at any hour'],
 ['crisis', [/\bA trained person answers\.$/], 'who answers 988'],
 ['crisis', [/\b741741, Crisis Text Line\.$/], '741741 named as the Crisis Text Line'],
 ['crisis', [/\bText the word home\.$/], 'what to text 741741'],
 ['crisis', [/\bA trained person writes back\.$/], 'who writes back from 741741'],
 ['crisis', [/\b911, police, fire or an ambulance\.$/], '911 named by what it sends'],
 ['crisis', [/\bIf you are in danger now\.$/], 'when 911 is the one'],
 ['crisis', [/\b988 also works in Canada\.$/], 'where else 988 answers'],
 ['crisis', [/\bElsewhere, call your local emergency number\.$/], 'what to call anywhere else'],
 /* and the question's own view, the app's only: where Talk it through goes
    and who reads it (a claim tests/onboarding2.js holds true of the build) */
 ['crisis-ask', [/\bTalk it through opens your journal\.$/], 'where Talk it through goes'],
 ['crisis-ask', [/\bNo person reads it\.$/], 'that no person reads the journal'],
 /* the quiz's question view: where its Talk it through goes, and only what
    tests/funnel.js proves about the page, that it sends nothing */
 ['crisis-quizask', [/\bTalk it through opens the story box on this page\.$/], 'where the quiz\'s Talk it through goes'],
 ['crisis-quizask', [/\bThis page sends nothing anywhere\.$/], 'that the quiz page sends nothing'],
 /* THE PUBLIC PAGES, 16 October, served at atuned.world/privacy and /terms.
    The draft said the release voice went to "the browser's maker" while every
    line went to ElevenLabs, and it named none of the companies below. Each
    company that gets anything is named, and the terms hold the owner's own
    line, "we're not a clinician", and the US crisis numbers. */
 ['privacy-page', [/\bOpenAI\b/, /\bvoice\b/i, /\blines?\b/i],
  'one sentence naming OpenAI and the voice lines it gets'],
 ['privacy-page', [/\bAudiobook\b/i, /\bnext line\b/i, /\bbefore you hear it\b/i],
  'Audiobook can request the next line before playback'],
 ['privacy-page', [/\b30 days\b/i, /\babuse.monitoring\b/i, /\bretained\b/i],
  'published provider retention window'],
 ['privacy-page', [/\bdo not promise zero retention\b/i],
  'no unsupported zero retention promise'],
 /* TURNED OVER, 1 January: the page said the first name goes to CQ. The
    approved top part says it never does, and these hold what it says now */
 ['privacy-page', [/\bname\b/i, /\bnever go to the AI\b/i], 'that their name never goes to the AI'],
 ['privacy-page', [/\bSettings, Privacy\b/, /\bnothing is sent\b/i], 'the switch that stops the AI'],
 ['privacy-page', [/\bno tool catches every name\b/i], 'that no tool catches every name'],
 ['privacy-page', [/\btells a story only you could tell\b|\bstory only you could tell\b/i], 'that their own words can point to them'],
 ['privacy-page', [/\bfirst visit\b/i, /\bsends?\b/i, /\bserver\b/i, /\brandom code\b/i, /\btopic\b/i],
  'one plain sentence naming what a first visit sends'],
 /* the core journey count, 24 December (ui/auth.js authActs): what a step
    sends, and what is kept of it, each in one sentence */
 ['privacy-page', [/\bstep\b/i, /\bserver\b/i, /\bone word\b/i], 'one sentence naming the word a step sends'],
 ['privacy-page', [/\bNothing sent says it was you\b/], 'that a step does not say who took it'],
 ['privacy-page', [/\bCloudflare\b/, /\bserver\b/i], 'Cloudflare, which runs the server'],
 ['privacy-page', [/\bSupabase\b/, /\bfirst visit\b/i], 'Supabase, which holds the first visit'],
 ['privacy-page', [/\bResend\b/, /\bemail\b/i], 'Resend, which sends the reset email'],
 ['privacy-page', [/\bDiscord\b/, /\bHelp\b/], 'Discord, where what is sent from Help goes'],
 ['privacy-page', [/\bStripe\b/, /\bcard\b/i], 'Stripe, which takes the card'],
 /* WHO CAN READ HELP, 16 October. The relay posts to a webhook on a channel
    of the team's Discord server (functions/feedback.js), and whether that
    channel is private to the team or open to the community is the owner's to
    set. "Our team reads that channel" was true and incomplete, so the page
    says what the feedback sheet already says, in the same words: anyone who
    can read that channel can read it. */
 ['privacy-page', [/\bDiscord\b/, /\bHelp\b/, /\banyone who can read that channel can read it\b/i],
  'that anyone who can read the Discord channel can read what Help sends'],
 /* THE CRISIS BUTTON ON THE PUBLIC PAGES, 16 October (ui/crisis.js). The
    splitter breaks a sentence at a question mark, so "Is this a crisis?" is
    its own sentence and the rows hold the ones after it. "No person reads
    it" is the app's own claim, true while profile sync is off, which
    tests/onboarding2.js holds of the build; the day sync goes on, this page
    is wrong with the panel. */
 ['privacy-page', [/\bsends nothing and reads nothing you write\b/i], 'that the crisis button sends nothing and reads nothing'],
 ['privacy-page', [/\bdialler or messages\b/i, /\bnever through us\b/i], 'that a crisis number is called from the phone and not through us'],
 ['privacy-page', [/\bjournal\b/i, /\bno person reads it\b/i], 'that the journal stays on the device and no person reads it'],
 ['health-page', [/\bOpenAI\b/, /\btext\b/i, /\bvoice\b/i], 'speech processor and payload'],
 ['health-page', [/\bAudiobook\b/i, /\bnext line\b/i, /\bin advance\b/i], 'advance narration requests'],
 ['health-page', [/\btext\b/i, /\bidentifying details\b/i], 'identifying text caveat'],
 ['health-page', [/\b30 days\b/i, /\babuse.monitoring\b/i], 'published retention window'],
 ['terms-page', [/\bOpenAI\b/], 'the actual AI speech provider'],
 ['terms-page', [/\bnot a clinician\b/i], 'the owner\'s line, we are not a clinician'],
 ['terms-page', [/\bnot a substitute for care\b/i], 'that it is not a substitute for care'],
 ['terms-page', [/\bcall or text 988\b/i], 'the 988 line, call or text'],
 /* "Text HOME to 741741" is the line's own wording, said in sentence case
    because the voice gate holds every word in capitals; the keyword is not
    case sensitive */
 ['terms-page', [/\btext\b[^.]{0,20}\bhome to 741741\b/i], 'the Crisis Text Line'],
 ['terms-page', [/\b911\b/, /\bdanger\b/i], '911 for danger now'],
 ['terms-page', [/\bnumbers\b/i, /\bUnited States\b/], 'that the numbers are United States numbers'],
 /* NAMED CHANGE, 20 December: checkout has been open since 16 November, so
    Terms section 6 says one paid plan is open (29 December) and only
    Practitioner is not. The old sentence is held out by the banned table above. */
 ['terms-page', [/\bone paid plan is open\b/i, /\bTier 1, 19 dollars a month\b/i], 'that one paid plan is open, at 19'],
 ['terms-page', [/\bPractitioner\b[^.]{0,40}\bis not open yet\b[^.]{0,20}\bnobody can buy it\b/i], 'that only Practitioner is not open yet, and nobody can buy it'],
 ['terms-page', [/\bYou need an account to pay\b/i], 'that paying needs an account'],
 ['terms-page', [/\byou type your card on Stripe's own page\b/i], 'that the card is typed on Stripe, not here'],
 ['terms-page', [/\bwatches your words\b/i, /\bdanger\b/i], 'that nothing watches what a person writes for danger'],
 ['terms-page', [/\breads nothing you write\b/i, /\bsends nothing\b/i], 'that the crisis button reads nothing and sends nothing'],
 ['terms-page', [/\b988 also works in Canada\b/], 'where else 988 answers, as the panel says']];
/* which funnel page answers to which set above, by the name the stage serves */
const PAGE_NEED={'privacy.html':'privacy-page','terms.html':'terms-page','consumer-health-data.html':'health-page'};

/* WHAT MAY LEAVE DURING THE WALK. [method, path, the body keys it may carry],
   read off ui/auth.js. The walk never signs in, so these are the only routes
   it can reach. */
const SENDS=[
 ['POST', /\/v1\/funnel\/session$/, ['anonymousId']],
 ['PATCH', /\/v1\/funnel\/session\/[^/]+\/checkpoint$/, ['selectedGroundId','tutorialCompleted','firstReleaseId','verificationId']],
 ['POST', /\/v1\/funnel\/session\/[^/]+\/attach$/, ['credential']],
 /* one step of the core journey as a word off a list, 24 December: tests/actcount.js */
 ['POST', /\/v1\/act$/, ['act']],
 /* which price to show, asked as a price screen opens. It carries nothing: tests/alphaprice.js */
 ['GET', /\/v1\/price$/, []]];

const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
const DIST=path.resolve(process.env.FUNNEL_DIST||'funnel/dist');
let PASS=0,FAIL=0;
const fail=(surface,what)=>{FAIL++;console.log('FAIL '+surface+' '+what);};
const sentences=t=>String(t||'').replace(/\s+/g,' ').split(/(?<=[.?!])\s+/);

/* the scan, one surface's text against the tables */
function banned(scope,text){
 const t=String(text||'').replace(/\s+/g,' '), out=[];
 BANNED.forEach(([where,re])=>{
  if(where==='app'&&scope!=='app')return;
  const m=re.exec(t); if(m)out.push(m[0]);});
 return out;}
function missing(name,text){
 const ss=sentences(text);
 return REQUIRED.filter(r=>r[0]===name&&!ss.some(s=>r[1].every(re=>re.test(s)))).map(r=>r[2]);}
function hold(scope,surface,text,need){
 /* an empty surface passes every banned phrase, which is how a sheet that
    rendered the word undefined once read as clean, so empty is a failure */
 if(text==null||String(text).replace(/\s+/g,'').length<20){fail(surface,'missing its text');return;}
 const hits=banned(scope,text);
 hits.forEach(h=>fail(surface,JSON.stringify(h)));
 if(!hits.length)PASS++;
 (need?missing(need,text):[]).forEach(w=>fail(surface,'missing '+w));
 if(need&&!missing(need,text).length)PASS++;}

/* THE CHECKER, against a known bad case and a known good one, before it is
   trusted on anything real. */
{const before=FAIL;
 const bad=banned('app','Nothing you write leaves this device.');
 const good=banned('app','No tool catches every name. Help goes to Discord as you write it.');
 const quiz=banned('funnel','Nothing you answer leaves this browser. This page makes no request of any kind.');
 if(bad.length!==1)fail('self','the old first card line is not called banned: '+JSON.stringify(bad));
 if(good.length)fail('self','a true privacy line is called banned: '+JSON.stringify(good));
 if(quiz.length)fail('self','the quiz line, true on the quiz, is called banned: '+JSON.stringify(quiz));
 /* the rung's old name is caught on the funnel too, and the new one passes */
 if(banned('funnel','The free plan costs nothing. Paid plans are not open yet.').length!==1)fail('self','the old false Terms line is not called banned');
 if(banned('funnel','One paid plan is open. Practitioner is not open yet, and nobody can buy it.').length)fail('self','the true Terms line is called banned');
 if(banned('funnel','You can use Atüned without an account. Press Guest at the door.').length!==2)fail('self','the old false Terms section 5 line is not called banned twice');
 if(banned('funnel','You need an account to use Atüned. The quiz needs none.').length)fail('self','the true Terms section 5 line is called banned');
 if(banned('funnel','Tier four cannot be bought yet.').length!==1)fail('self','the old top rung name is not called banned');
 if(banned('funnel','Practitioner cannot be bought yet. Tier one shows you your saboteurs.').length)
  fail('self','Practitioner, or tier one, is called banned');
 if(!missing('privacy','Held in this browser and nowhere else.').length)fail('self','an empty privacy footer is not called incomplete');
 const NCRX=REQUIRED.filter(r=>r[0]==='crisis').length;
 if(missing('crisis','Call 988. Text 741741. Call 911.').length!==NCRX)fail('self','bare crisis numbers are not called incomplete');
 if(missing('crisis','988, Suicide and Crisis Lifeline. Call or text, any hour. A trained person answers. '
  +'741741, Crisis Text Line. Text the word home. A trained person writes back. '
  +'911, police, fire or an ambulance. If you are in danger now. '
  +'988 also works in Canada. Elsewhere, call your local emergency number.').length)fail('self','the whole crisis panel is called incomplete');
 if(missing('crisis','Call or text 988 to reach the Suicide and Crisis Lifeline, where a trained person answers at any hour. '
  +'These are US numbers. Outside the US, call your local emergency number.').length!==NCRX)
  fail('self','the panel before the review, with no name opening any line, is not called incomplete on every row');
 if(missing('privacy','A first visit sends our server a random code, the topic you pick and whether you finish. Your name, other names, places, email addresses and long numbers are taken out before anything goes to the AI, and your name is put back on this device. No tool catches every name. Help goes to Discord as you write it.').length)
  fail('self','a complete privacy footer is called incomplete');
 /* Old provider and absolute name claim must fail the new transport contract. */
 const old=missing('privacy-page','The voice sends its lines to ElevenLabs. The name you enter never leaves this device.');
 const voiceRequirements=['one sentence naming OpenAI and the voice lines it gets','that their name never goes to the AI','the switch that stops the AI','that no tool catches every name','Audiobook can request the next line before playback','published provider retention window','no unsupported zero retention promise'];
 if(!voiceRequirements.every(w=>old.includes(w)))fail('self','obsolete speech disclosure is not rejected');
 const truthful='The voice sends its lines to OpenAI. Your name and your email never go to the AI. Turn it off under Settings, Privacy, and nothing is sent. No tool catches every name. Audiobook may request the next line before you hear it. Abuse-monitoring logs may be retained for up to 30 days. We do not promise zero retention.';
 if(missing('privacy-page',truthful).some(w=>voiceRequirements.includes(w)))fail('self','current speech disclosure is not accepted');
 /* and the Discord row before it said who else can read the channel */
 if(missing('privacy-page','Discord holds what you send from Help, in a channel our team reads.').indexOf('that anyone who can read the Discord channel can read what Help sends')<0)
  fail('self','a privacy page that says only our team reads the Discord channel is not called incomplete');
 if(missing('terms-page','We are not a clinician, and no clinician is involved.').indexOf('the owner\'s line, we are not a clinician')>=0)
  fail('self','the terms line we are not a clinician is not found');
 if(FAIL>before){console.log('the checker failed its own known cases, so nothing below is trusted');process.exit(1);}
 PASS++;}

/* THE PAGE SIDE. Visible text, SVG text and tooltips under one root. */
function harvest(sel){
 var root=sel?document.querySelector(sel):document.body; if(!root)return null;
 var on=function(e){return e.getClientRects().length>0;};
 var parts=[root.innerText||''];
 root.querySelectorAll('svg text').forEach(function(t){if(on(t))parts.push(t.textContent);});
 root.querySelectorAll('[data-tip],[title]').forEach(function(e){if(on(e))
  parts.push(e.getAttribute('data-tip')||e.getAttribute('title')||'');});
 return parts.join('\n');}

(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(b);
const sent=[];
/* the stub. The funnel routes answer as the Worker does, so a pick is really
   sent and its keys can be read; anything else off the file is refused. */
const route=async r=>{
 const q=r.request(), u=q.url();
 if(/^(file|data|blob):/.test(u))return r.continue();
 let body=null; try{body=JSON.parse(q.postData()||'null');}catch(e){body=null;}
 sent.push({m:q.method(),u:u,keys:body&&typeof body==='object'?Object.keys(body):[]});
 if(/\/v1\/funnel\/session/.test(u))return r.fulfill({status:200,contentType:'application/json',
  body:JSON.stringify({session:{id:'copygate',anonymousId:'copygate-anon'},credential:'copygate-cred'})});
 return r.abort();};

for(const [w,h,wn] of [[1600,1000,'1600'],[390,844,'390']]){
 for(const who of ['blank','loaded']){
  const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600});
  await c.route('**/*',route);
  const p=await c.newPage();
  await p.addInitScript(require('./seed.js').FULL_SIGHT);
  /* THE PAGE IS OPENED FROM A FILE AND MUST STILL SEND, 16 October. From that
     day a copy on a file page never starts a first visit against the production
     address (ui/auth.js authFunnelStart: every gate's openings were landing in
     the live store as sessions, 6,965 of them). The walk here has to send, so
     the stub is named as the server before the page's own script runs: a
     getter on the global wins over the page's later var, the same way a gate
     that assigns AUTH_API at run time points the app at its own stub. */
  await p.addInitScript(()=>{
   Object.defineProperty(window,'AUTH_API',{get(){return 'https://copygate.stub.test';},set(){},configurable:true});
   Object.defineProperty(window,'AUTH_API_LIVE',{get(){return 'https://atuned-api.lance-o-powell.workers.dev';},set(){},configurable:true});});
  let dialogAction='dismiss';
  const dialogs=[]; p.on('dialog',d=>{
   dialogs.push({type:d.type(),message:d.message(),action:dialogAction});
   (dialogAction==='accept'?d.accept():d.dismiss()).catch(()=>{});
  });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto(FILE);
  try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}
  catch(e){fail('app/'+wn+'/'+who,'missing a booted page');await c.close();continue;}
  await p.waitForTimeout(700);
  if(who==='loaded'){
   const at=await p.evaluate(()=>{var i=PEOPLE.findIndex(function(x){return x.nm==='Derek';});
    if(i>=0)loadP(i); return i;});
   if(at<0){fail('app/'+wn+'/loaded','missing the worked example named Derek');await c.close();continue;}
   await p.waitForTimeout(500);}
  const at=s=>'app/'+wn+'/'+who+'/'+s;

  /* every tab, read off TABDEF and TABEXTRA, by integer and never by place */
  const tabs=await p.evaluate(()=>TABDEF.map(function(t){return [t.k,t.nm];})
   .concat(Object.keys(TABEXTRA).map(function(k){return [TABEXTRA[k].k,TABEXTRA[k].nm];})));
  for(const [k,nm] of tabs){
   await p.evaluate(k=>setTab(k),k); await p.waitForTimeout(400);
   hold('app',at('tab:'+nm),await p.evaluate(harvest,null));}

  /* every Settings section, read off ACC_SECS */
  const secs=await p.evaluate(()=>{setTab(TAB.SETTINGS);return ACC_SECS.map(function(s){return s.k;});});
  for(const k of secs){
   await p.evaluate(k=>{ACC_OPEN=k;renderAccount();},k); await p.waitForTimeout(250);
   hold('app',at('settings:'+k),await p.evaluate(harvest,'#settings'),k==='privacy'?'privacy':null);}

  /* The demo persona in PEOPLE is not a persisted profile. Create or open a
     real PROFILES record so this destructive path exercises the engine boundary. */
  let targetId=null;
  if(who==='loaded'){
   const state=await p.evaluate(()=>{
    let target=PROFILES.find(x=>x&&x.name==='Derek');
    if(target)target=profOpen(target.id);
    else target=profCreate('Derek');
    setTab(TAB.SETTINGS); ACC_OPEN='privacy'; renderAccount();
    const p=CURP;
    return {curp:!!p,name:p&&p.name,id:p&&p.id,
     inProfiles:!!p&&PROFILES.indexOf(p)>=0,found:!!p&&!!profFind(p.id)};
   });
   if(!state.curp||!state.inProfiles||!state.found){
    fail('app/'+wn+'/'+who+'/delete:setup','could not create/open a persisted test profile: '+JSON.stringify(state));
   }else targetId=state.id;
   await p.waitForTimeout(250);
  }else{
   await p.evaluate(()=>{ACC_OPEN='privacy';renderAccount();}); await p.waitForTimeout(250);
   targetId=await p.evaluate(()=>CURP&&CURP.id||null);
  }
  const del=await p.evaluate(()=>{var d=document.getElementById('acdel');
   var g=d&&d.closest('.ac-grp'); return g?g.innerText:null;});
  if(del==null)fail(at('delete'),'missing the group that holds Delete');
  else hold('app',at('delete'),del,'delete');
  const delButton=await p.$('#acdel');
  if(!delButton){fail(at('delete:confirm'),'missing #acdel control; confirmation cannot be tested');}
  else {
   const visible=await delButton.isVisible().catch(()=>false);
   if(!visible)fail(at('delete:confirm'),'#acdel exists but is not visible');
   else {
    const before=dialogs.length;
    try { await delButton.click({timeout:3000}); await p.waitForTimeout(100); }
    catch(e){fail(at('delete:confirm'),'could not activate #acdel: '+String(e.message||e).slice(0,180));}
    if(dialogs.length===before)fail(at('delete:confirm'),'Delete activation produced no browser confirmation; assertion not exercised');
    const cancelDialogs=dialogs.slice(before);
    const cancelConfirm=cancelDialogs.find(d=>d.type==='confirm'&&/^Delete .+ from this browser\?/.test(d.message));
    if(!cancelConfirm)fail(at('delete:confirm'),'expected a native profile-delete confirmation naming the profile and browser scope');
    else if(cancelConfirm.action!=='dismiss')fail(at('delete:cancel'),'the first delete confirmation was not dismissed');
    const afterCancel=await p.evaluate(id=>({exists:!!profFind(id),current:CURP&&CURP.id}),targetId);
    if(!afterCancel.exists)fail(at('delete:cancel'),'cancel removed the profile instead of preserving it');
    if(afterCancel.current!==targetId)fail(at('delete:cancel'),'cancel changed the open profile');
    if(who==='loaded'&&targetId){
     dialogAction='accept';
     const acceptedBefore=dialogs.length;
     try { await p.click('#acdel',{timeout:3000}); await p.waitForTimeout(150); }
     catch(e){fail(at('delete:accept'),'could not activate Delete a second time: '+String(e.message||e).slice(0,180));}
     if(dialogs.length===acceptedBefore)fail(at('delete:accept'),'second Delete activation produced no browser confirmation');
     const acceptDialogs=dialogs.slice(acceptedBefore);
     const acceptConfirm=acceptDialogs.find(d=>d.type==='confirm'&&/^Delete .+ from this browser\?/.test(d.message));
     if(!acceptConfirm)fail(at('delete:accept'),'expected a native profile-delete confirmation naming the profile and browser scope');
     else if(acceptConfirm.action!=='accept')fail(at('delete:accept'),'the second delete confirmation was not accepted');
     const removed=await p.evaluate(id=>!profFind(id),targetId);
     if(!removed)fail(at('delete:accept'),'accept did not remove the selected profile');
    }
   }
  }
  dialogs.forEach(m=>hold('app',at('delete:confirm'),m.message));

  /* the profile sheet, which nothing opens today, opened here so its words
     are still held; and the feedback sheet, where a person decides to send */
  const ps=await p.evaluate(()=>{if(typeof profileSheet!=='function')return null;
   profileSheet(); return true;});
  if(ps){await p.waitForTimeout(250); hold('app',at('sheet:profile'),await p.evaluate(harvest,'#sheet-card'));
   await p.evaluate(()=>sheetShut());}
  const fb=await p.evaluate(()=>{if(typeof obCompose!=='function')return null; obCompose('comment'); return true;});
  if(fb){await p.waitForTimeout(250); hold('app',at('sheet:feedback'),await p.evaluate(harvest,'#sheet-card'));
   await p.evaluate(()=>sheetShut());}

  /* the crisis panel, on its numbers, where the required sentences are */
  const cx=await p.evaluate(()=>{if(typeof crisisOpen!=='function')return null;
   crisisOpen(); CRISIS.view='reach'; crisisPaint(); return true;});
  if(!cx)fail(at('crisis'),'missing the crisis panel');
  else {await p.waitForTimeout(150); hold('app',at('crisis'),await p.evaluate(harvest,'#crisis'),'crisis');
   /* and its question view, where the journal line is */
   await p.evaluate(()=>{CRISIS.view='ask'; crisisPaint();}); await p.waitForTimeout(100);
   hold('app',at('crisis:ask'),await p.evaluate(harvest,'#crisis'),'crisis-ask');
   await p.evaluate(()=>crisisShut());}

  /* every onboarding card, counted off its own dots. The topic is picked by
     a real press, so the pick is really sent through the stub. */
  if(who==='blank'){
   const n=await p.evaluate(()=>{obOpen(true);OB.step=0;obRender();return document.querySelectorAll('#ob .ob-dot').length;});
   if(!n)fail(at('onboarding'),'missing its step dots, so its cards cannot be counted');
   for(let s=0;s<n;s++){
    const r=await p.evaluate(s=>{try{OB.step=s;obRender();return 'ok';}catch(e){return e.message;}},s);
    await p.waitForTimeout(120);
    if(r!=='ok'){console.log('  note '+at('onboarding:'+s)+' does not render without the cards before it ('+r+')');continue;}
    hold('app',at('onboarding:'+s),await p.evaluate(harvest,'#ob'));
    if(s===1&&await p.$('#ob [data-obpick]')){await p.click('#ob [data-obpick]').catch(()=>{}); await p.waitForTimeout(400);}}
   await p.evaluate(()=>{try{obClose();}catch(e){}});}
  if(errs.length)console.log('  note '+at('')+' page errors: '+errs.slice(0,3).join(' | '));
  await c.close();}}

/* every page in funnel/dist, read off the directory, and every state the
   quiz's own render() names */
const pages=fs.readdirSync(DIST).filter(f=>/\.html$/.test(f)).sort();
if(!pages.length)fail('funnel','missing every page in '+DIST);
for(const [w,h,wn] of [[1600,1000,'1600'],[390,844,'390']]){
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600});
 await c.route('**/*',r=>/^(file|data|blob):/.test(r.request().url())?r.continue():r.abort());
 for(const f of pages){
  const p=await c.newPage();
  await p.goto('file://'+path.join(DIST,f),{waitUntil:'load'}); await p.waitForTimeout(500);
  hold('funnel','funnel/'+wn+'/'+f,await p.evaluate(harvest,null),PAGE_NEED[f]||null);
  /* the quiz's own copy of the crisis panel, held to the same sentences while
     it existed; removed 11 November with the rest of the door, his ruling
     ("if you can't fix it in 1 batch, turn it off in 1 batch"), crxOpen is
     now a no-op and #crxq no longer renders, so there is nothing left here
     to open or harvest. */
  const states=await p.evaluate(()=>{if(typeof render!=='function'||typeof STATE==='undefined')return [];
   var s=[], re=/STATE==='(\w+)'/g, m; while((m=re.exec(String(render))))s.push(m[1]);
   s.push('read'); return s.filter(function(x,i){return s.indexOf(x)===i;});});
  if(states.length){
   await p.evaluate(()=>{A={};QQ.forEach(function(q,i){A[i]=2;});save();});
   for(const st of states){
    const r=await p.evaluate(st=>{try{STATE=st;render();return 'ok';}catch(e){return e.message;}},st);
    await p.waitForTimeout(150);
    if(r!=='ok'){fail('funnel/'+wn+'/'+f+':'+st,'missing a render ('+r+')');continue;}
    hold('funnel','funnel/'+wn+'/'+f+':'+st,await p.evaluate(harvest,null));}}
  await p.close();}
 await c.close();}

/* what the walk sent, against SENDS */
if(!sent.length)fail('send','missing any send at all, so the stub saw nothing and SENDS was not tested');
sent.forEach(x=>{
 const pth=x.u.replace(/^https?:\/\/[^/]+/,'').replace(/\?.*$/,'');
 const row=SENDS.find(s=>s[0]===x.m&&s[1].test(pth));
 if(!row){fail('send',x.m+' '+pth+' is not a route SENDS names');return;}
 const extra=x.keys.filter(k=>row[2].indexOf(k)<0);
 if(extra.length)fail('send',x.m+' '+pth+' carried '+extra.join(', ')+', which SENDS does not name');
 else PASS++;});
const kinds=[...new Set(sent.map(x=>x.m+' '+x.u.replace(/^https?:\/\/[^/]+/,'').replace(/\/session\/[^/]+/,'/session/:id')))];
console.log('\nsent during the walk: '+(kinds.join(', ')||'nothing'));

await b.close();
console.log('\ncopy: '+PASS+' passed, '+FAIL+' failed');
process.exit(FAIL?1:0);
})().catch(e=>{console.log('FAIL copy gate crashed: '+(e&&e.stack||e));process.exit(1);});
