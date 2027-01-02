/* ============================================================
   THE HUB, 22 December. CQ on the Story dashboard runs the product, and CQ
   never acts by itself: engine/hubintent.js says what a person's words ask
   for from a fixed list of cards (engine/cqplug.js), this file runs the one
   action that card names with the app's own functions, and CQ speaks a short canned line about
   what happened. No model is asked, so the answer is as fast as the
   matcher, which is the point (the model alone was 1.7 to 2.0 seconds).

   WHERE IT SITS. srcMicDoor (ui/storyui.js) asks hubTry once for every final
   speech result that has already passed the safety door, the noise check and
   the echo check. A request it handles returns false from the door, so the
   words are never filed as a story turn, never nodded at, and never sent to
   the model. A sentence it does not recognise returns false from hubTry and
   the ordinary conversation carries on untouched.

   READS AND MOVES ASK NOTHING. Showing a surface, naming the heaviest
   address, saying how the avatar stands, saying what changed and opening
   the ritual change no record, so they run on the words alone.

   A WRITE NEEDS THE THING NAMED AND A CLEAR YES IN THE VERY NEXT TURN. The
   quick release stops at its ready screen, which draws and writes nothing,
   and CQ names what it found and asks "Start?". HUB.armed holds that
   question for one turn: whatever the person says next clears it, so a yes
   two turns later, or after a different request, starts nothing. The yes is
   also checked against the screen: the release must still be open, still
   staged, and still be the same addresses CQ named, or it does not start.
   Silence is no, because the arm is dropped after 90 seconds. This is the
   team's pick for the quick release, flagged on the board.

   TRAPS, each one a defect this was built to avoid.
   "The boss thing" names no pattern, so qpgIds would quietly pick the three
   heaviest addresses and the person would be releasing something they never
   named. The story is found first, in the open entry and the saved ones,
   by the words of the hint, and when none is found CQ asks which story.
   ritLog toggles: a second call erases the day, so nothing here calls it.
   A worked example never writes: the quick release is drawn for it and CQ
   says so, nothing is armed, and a yes would find nothing staged.

   SIX MORE, 22 December (the owner's list). RELEASES reads the receipt
   ledger and says the last one or two, what and when, no numbers. KNOWLEDGE
   draws one card from the Wisdom school (HARM, engine/data/kb.js), weighted
   half the time toward the person's heaviest feeling, and says the card's
   own sentences: nothing is composed, and the line is vetted as a define,
   the kind that exists for a thing and not for the person (never friend,
   which holds true facts like vagus nerve and would pass a wrong card).
   AFFIRMATION composes one line with affCompose, says it, and asks Keep
   this?; a yes merges it into the kept set, because affKeptWrite replaces
   the whole set and writing the new line alone would erase every old one.
   affAdd is never called, it jumps to the Ritual tab. The person's own
   words as an affirmation are not here: the engine refuses a line it did not
   compose, and CQ says so. AUDIOBOOK is the only audiobook the product has,
   a release read aloud: it is staged exactly like a quick release, and the
   yes turns the voice on and starts it. The person's own words are NOT
   spoken, before or after: with Voice on every line goes to the voice
   provider, and a person's own clause there is unapproved external narrative
   processing (AR-22, engine/qrgen.js), so they stay on the screen and CQ
   says that. STORY turns the matcher off for the person's talk: from the
   invitation until they stop, hubIntent answers only the end of it, so
   "release my anger" inside a story stays a story. Stopping asks Keep this?
   and a yes is stCommit, the Story's own press.

   A KEYBOARD AND THREE SYMBOLS, 22 December, from a UX review of 0c1ac6dd9
   (headless Chromium, 1600 and 390). With no microphone a typing box opened
   that was not connected to CQ: "show my avatar" typed and Commit pressed was
   filed as a journal entry, and the resting page had no way to type at all, so
   in public a person could not operate CQ. TYPING IS ONE DOOR WITH SPEECH. The
   keyboard on the resting page (stKeyBtn, ui/storyui.js) opens one line, and
   Enter sends it through srcChatSend, which asks hubTry first, so the Start?
   and Keep this? questions, the story mode and the ordinary talk path are the
   very ones speech uses. The box a missing microphone forces open is the
   journal's, and it asks the same door (hubTypedBox) on Enter and on Commit
   before it will file anything: a whole entry that is a request is CQ's, and
   anything else stays the person's words. THE YES CARD shows what CQ heard
   with a ring yes and a ring no, so a person typing or speaking can answer by
   a press; a press is the same hubAnswer a spoken yes is. THE CAN DO SYMBOLS
   (avatar, release, ritual) say the words a person would (hubTap), so a press
   and a sentence cannot drift apart; none runs inside a story, where only its
   end is a request. HELP answers "what can you do" with the three, MORE with
   the rest, and BACK returns to the Story from any surface by setTab alone, so
   SRC_CHAT, the entry and the draft are untouched and the thread is still
   there when CQ is.

   TWO WAYS TO UNDERSTAND, ONE WAY TO ACT, 24 December (CQ design D2). A turn
   the list misses goes to the reply model with the names of what CQ can do
   (hubAbilities), and the reply may name one (hubWant). THE MODEL NEVER ACTS.
   A read is answered by its card and the model's words are dropped. Anything
   else is one short question, armed as an offer, and the yes to it opens the
   very flow the person's own words would have opened, which asks again before
   it writes. A no is kept for the rest of the talk (HUB.turned).

   Every line is passed through srcLineOk before it is shown or spoken, the
   same door every spoken line passes, and a failed action says what did not
   happen instead of claiming it did.
   ============================================================ */
var HUB={run:null,gone:null,armed:null,done:null,story:null,helped:null,typing:false,draft:'',focus:false,ask:'',did:undefined,log:[],turned:{},
 pressing:false,hush:false,typePid:null,from:0,sayN:0,about:null,was:null,wire:null,pulled:{},no:{},used:{},other:false,deepAt:0};
var HUB_LOG_MAX=12;
var HUB_STORY_MS=600000;
var HUB_ARM_MS=90000;
var HUB_TAB={body:'ENERGY',field:'FIELD',compass:'COMPASS',ritual:'RITUAL',avatar:'INTAKE',summary:'SUMMARY',
 story:'STORY',imprints:'IMPRINTS',masks:'MASKS'};
/* WHAT CQ SAID AND DID, FOR THE MODEL, 24 December (CQ design D4). hubSay is
   the one door every hub line goes through, so each line is kept there, in
   memory, with what was asked and the row of the talk it came after.
   srcModelAsk lays them into the turns it sends (srcTalkWithHub). HUB.ask is
   the words being answered, held only while they are. HUB.did is a job's
   outcome: true when its save landed, false when it did not, absent when there
   was no job, and what is kept about a job is read off the saved receipt and
   never off what was asked for. */
function hubNote(line,done){
 var pid=typeof CURP!=='undefined'&&CURP&&CURP.id; if(!pid)return;
 line=hubHush(line);
 /* a line quoting an earlier day goes to the model as its label (ui/hubthread.js) */
 var wire=HUB.wire&&HUB.wire.line===line?HUB.wire.wire:''; HUB.wire=null;
 var x={pid:pid, after:SRC_CHAT[SRC_CHAT.length-1]||null, at:String(typeof ST_TEXT==='string'?ST_TEXT:'').length,
  said:String(HUB.ask||'').trim(), line:line};
 if(done!==undefined)x.job=done;
 if(wire)x.wire=wire;
 /* HIS TURN WENT TO THE MODEL TWICE: words put on the story are already a row of the talk, and were laid in
    again as what he said to her */
 var prev=HUB.log.filter(function(y){return y.pid===pid;}).slice(-1)[0];
 if(x.said&&SRC_CHAT.slice(prev?SRC_CHAT.indexOf(prev.after)+1:0).some(function(r){
   var t=String(r&&r.w==='me'&&r.t||'').trim(); return !!t&&(t===x.said||(t.length>7&&x.said.indexOf(t)>=0));}))x.kept=1;
 HUB.ask=''; HUB.did=undefined;
 HUB.log.push(x); while(HUB.log.length>HUB_LOG_MAX)HUB.log.shift();}
/* A STORY'S OWN WORDS ARE NOT SENT WITH IT. What CQ said is laid into the
   next request to the model, and a story named by its opening phrase would
   carry a sentence of an earlier entry out with it, which is the grant for
   past entries and not this. So the phrase is swapped for its short name. */
var HUB_SAID={};
function hubHush(line){
 return String(line||'').replace(/(?:, about )?\u201c([^\u201d]*)\u201d(?:, and you said \u201c[^\u201d]*\u201d)?/g,function(m,q){
  if(!Object.prototype.hasOwnProperty.call(HUB_SAID,q))return m;
  return (/^, about /.test(m)?', about ':'')+(HUB_SAID[q]||'your story');});}
function hubTalked(chat){
 return srcTalkWithHub(chat,HUB.log.filter(function(x){return !!CURP&&x.pid===CURP.id;}));}
function hubSay(line,kind,job){
 line=String(line||'').trim(); if(!line)return false;
 kind=kind||'reading';
 /* a held line does not undo the action, so something fixed is always said. It
    said "Done." until 24 December, over a refused save as readily as over a
    landed one, so what is said now claims nothing. */
 if(typeof srcLineOk==='function'&&!srcLineOk(line,{kind:kind}))line='Okay.';
 /* a press is answered aloud and draws nothing, hubTap below. The day's summary is spoken and never drawn
    (ui/hubday.js sets unseen), his ruling: no text ever pops up on the CQ screen */
 var unseen=HUB.unseen; HUB.unseen=false;
 if(!unseen&&!HUB.pressing&&typeof talkrHub==='function')talkrHub(HUB.ask,line);
 if(typeof talkLog==='function')talkLog('hub',{line:line,ask:HUB.ask});
 hubNote(job||line,HUB.did);
 /* never a toast over CQ's screen: the line is said */
 if(!(typeof cqBare==='function'&&cqBare()))status(line);
 /* the speaker vets by its own kind, so a card or a definition keeps the kind
    it was checked as and is not read again as a reading */
 var said={kind:kind,quiet:true}, n=++HUB.sayN, pressed=HUB.pressing;
 /* she asked: listen for the answer (hubListen). A line that could not be heard marks Talk (stSrcSpeak) */
 if(pressed)said.onEnd=function(played){if(played&&n===HUB.sayN&&/\?$/.test(line))hubListen(n);};
 if(typeof stSrcSpeak==='function')stSrcSpeak(line,said);
 return true;}
/* the release on screen is the one CQ named, still waiting for its Begin */
function hubStaged(a){
 if(!a||Date.now()-a.at>HUB_ARM_MS)return false;
 /* a line or a story waiting for its yes is the same record, the same words */
 if(a.kind==='aff')return !!CURP&&CURP.id===a.pid&&!showOnly();
 /* and the item CQ named must still be there; a safety sentence ends it */
 if(a.kind==='del')return !!CURP&&CURP.id===a.pid&&!showOnly()&&hubDelAt(a.o)>=0&&!(typeof stSafe==='function'&&stSafe());
 if(a.kind==='count'||a.kind==='changed'||a.kind==='which'||a.kind==='open')return !!CURP&&CURP.id===a.pid;
 if(a.kind==='set')return !!CURP&&CURP.id===a.pid&&!showOnly();
 if(a.kind==='toyou')return !!CURP&&CURP.id===a.pid&&showOnly();
 /* an ask the reply named is one question in the open talk, and the door to help ends it */
 if(a.kind==='ask'||a.kind==='welcome'||a.kind==='five')return !!CURP&&CURP.id===a.pid&&!hubBusy();
 if(a.kind==='offer')return !!CURP&&CURP.id===a.pid&&!showOnly()&&!(typeof stSafe==='function'&&stSafe());
 if(a.kind==='story')return !!CURP&&CURP.id===a.pid&&!showOnly()&&String(typeof ST_TEXT==='string'?ST_TEXT:'').trim().length===a.n;
 /* a card's own job says for itself whether its question still stands */
 var j=cqJob(a.kind); if(j&&j.staged)return !!CURP&&CURP.id===a.pid&&!showOnly()&&j.staged(a);
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 return !!q&&!q.going&&(q.ids||[]).join(',')===a.key;}
var HUB_NUM=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
/* WHAT A STORY IS CALLED, said back: the phrase it opened with, in quotes
   because it is theirs, and the feeling word they said beside it when felt is
   asked for (engine/storyname.js). Never the addresses, which are what the
   release works on inside and are often named for a flaw. Empty when the text
   is not one to quote, and the caller says something plainer. */
function hubStoryNm(text,felt){
 var o=storyOpen(text); if(!o)return '';
 HUB_SAID[o]=storyThing(text);
 var f=felt?storyFelt(text):'';
 return '\u201c'+o+'\u201d'+(f?', and you said \u201c'+f+'\u201d':'');}
/* and a release nobody named a story for is said by its feelings, three at most */
function hubFeels(ids){
 var out=[]; (ids||[]).forEach(function(i){var f=BY[i]&&BY[i].cf&&storyFeelNoun(BY[i].cf); if(f&&out.indexOf(f)<0)out.push(f);});
 return hubJoin(out.slice(0,3));}
/* a release off its receipt: its story when that is still on the record, and
   otherwise the feelings it reached. The receipt holds the entry's date and
   never its words. */
/* what a release let go of: what they stopped doing where their story says it, else the feelings it reached */
function hubLetGo(r){
 var e=r.entry&&((CURP.story&&CURP.story.entries)||[]).filter(function(x){return x&&x.t===r.entry;})[0];
 return (e&&cqLetGo(e.text))||hubFeels(r.addr);}
function hubRcptNm(r){
 var e=r.entry&&((CURP.story&&CURP.story.entries)||[]).filter(function(x){return x&&x.t===r.entry;})[0];
 return (e&&hubStoryNm(e.text))||hubFeels(r.addr);}
/* the entry the words point at: the open box, then the saved entries newest
   first. The one holding the most of the hint's content words wins, so a story
   asked for by its own opening phrase is not lost to a newer one that shares a
   word with it, and it must name something Quick Release can use. Falls back
   to the hint itself, which is right when it is a feeling ("my anger"). Empty
   when neither. */
function hubStoryText(hint){
 var words=hubWords(hint); if(!words.length)return '';
 var rows=[typeof ST_TEXT==='string'?ST_TEXT:''];
 ((CURP&&CURP.story&&CURP.story.entries)||[]).slice().reverse().forEach(function(e){rows.push(e&&e.text);});
 var rx=words.map(function(w){return new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');}), best='', top=0;
 rows.forEach(function(r){
  var s=String(r||'').replace(/[\u2018\u2019]/g,"'"), n=s?rx.filter(function(x){return x.test(s);}).length:0; if(n<=top)return;
  var t=qrStoryWords(String(r)); if(t&&qrFoundFromText(t).length){best=String(r); top=n;}});
 if(best)return best;
 return qrFoundFromText(hint).length?hint:'';}
/* THE QUICK RELEASE IS THE FIRST FLOW: what, how many lines, Start?, the run,
   the rest, what changed. Nothing opens before the number is known. */
/* IT ASKS IN MINUTES, 25 December, because every size reads in minutes since the
   24th (qpgMin, at the pace set now). Lines said by number still work. */
function hubMins(){return CQ_SIZES.map(qpgMin);}
function hubMinSay(){var m=hubMins(); return m.slice(0,-1).join(', ')+' or '+m[m.length-1]+' minutes';}
/* HOW LONG IS ONE NUMBER, OFFERED, 1 January: five lengths read aloud was a form. The one they used last, or the
   second shortest, and a word changes it */
function hubUsual(){
 var l=typeof rcptOf==='function'&&CURP?rcptOf(CURP.id,false).filter(function(r){return r.origin==='quick'&&CQ_SIZES.indexOf(r.lines)>=0;}):[];
 return l.length?l[l.length-1].lines:CQ_SIZES[1];}
function hubRange(){var m=hubMins(); return 'I can do anything from '+m[0]+' to '+m[m.length-1]+' minutes. What suits you?';}
function hubHowLong(){
 var u=hubUsual(), m=qpgMin(u), used=typeof rcptOf==='function'&&CURP&&rcptOf(CURP.id,false).some(function(r){return r.origin==='quick'&&r.lines===u;});
 var n=m+(m===1?' minute':' minutes');
 return used?'Same '+n+' as last time, or longer, or shorter?':'Shall we take '+n+', or longer, or shorter?';}
/* pick is the patterns already named in the open talk. asked says the person
   only said yes to a question of CQ's, so they did not name nothing */
function hubQuick(hint,audio,n,pick,asked,named){
 if(typeof QUICK_RELEASE_ENABLED!=='undefined'&&!QUICK_RELEASE_ENABLED)return 'Quick release is not available yet.';
 /* AN AUDIOBOOK THE VOICE CANNOT PLAY IS NOT STAGED. Said now, before the
    person has said yes to something that could not run */
 if(audio&&!(typeof relVoiceCan==='function'&&relVoiceCan()))return 'Voice is down, so I can\'t read it aloud. Nothing has changed.';
 /* a named addiction, in the ask or in the open talk, is the grip release (ui/hub.js, hubGripSize) */
 var grip=!pick&&(hint?gripHint(hint):gripIn(hubOpenTalk()));
 if(grip)return hubGripSize(grip.thing,n,audio,!hint&&!named);
 /* the first press says what it is and asks for the story, and so does a record with nothing on it (ui/hubrelease.js) */
 var hello=!hint&&!pick?hrOpening(audio,n):''; if(hello)return hello;
 /* A RELEASE ASKED FOR IN THE MIDDLE OF A TALK IS ABOUT THAT TALK, 24 December.
    It took the heaviest on the record and said "You named nothing" to a person
    who had just typed their story */
 var open=!hint&&!pick?hubOpenTalk():'', text=pick?String(ST_TEXT).trim()?ST_TEXT:'release':hint?hubStoryText(hint):open||'release',
  /* 26 December: the stand in word went on to the release as if it had been said, and the results called it
     "Your words for this release". Nothing said is marked, and the release carries the feeling's name */
  unsaid=pick?!String(ST_TEXT).trim():!hint&&!open;
 if(!text)return hrAsk({audio:!!audio,n:n},'I can\u2019t find that one. Which story do you mean?');
 /* the story these words are, before they are cut to what the release reads: a
    talk of more than one turn holds line breaks, which qrPlain refuses, and a
    refused text was read as no pattern named and took the heaviest instead */
 var raw=text, tie=hubTie(raw,hint); text=qrStoryWords(raw)||raw.replace(/\s+/g,' ').trim().slice(0,1200).trim();
 if(showOnly()){qpgRun(text,null,null); return 'This is a worked example. I can show you the screen, but nothing runs.';}
 var b=meterBudget(CURP);
 if(!b.allow||!(b.left>0))return 'No patterns left in your allowance. Nothing has started.';
 var ids=pick||qpgIds(text);
 if(!ids.length)return Object.keys(relDayRead()).length?'Everything on your record was released today. Nothing has started.':hrAsk({audio:!!audio,n:n});
 if(unsaid)text=hubFeels(ids)||text;
 var a={at:Date.now(),kind:'count',pid:CURP.id,ids:ids,text:text,unsaid:unsaid,hint:hint||'',audio:!!audio,story:tie.story,thr:tie.thr};
 /* a hint that found no story is a feeling and is said as one, and so is what
    was named a turn ago, which may not be what this talk opened with */
 /* nothing said is never quoted back: the stand in word was read out as their story ("release") */
 var told=!unsaid&&raw!==hint&&(hint||open||(pick&&!asked))?raw:'', lead='That\'s ';
 a.nm=(told&&hubStoryNm(told))||hubFeels(ids);
 if(n!==undefined&&CQ_SIZES.indexOf(n)>=0)return hubStage(a,n,lead+a.nm);
 var who=lead+((told&&hubStoryNm(told,true))||a.nm);
 HUB.armed=a;
 /* NOBODY IS ASKED HOW LONG FOR A THING THEY HAVE NOT PICKED, 31 December, the owner: "the quick release needs a
    prompt of what are we releasing". What SeaQ picked itself, off the record or the open talk, is named and waits
    for a yes; anything else said is the story instead */
 if(!hint&&!named){a.kind='relwhat';
  var plain='Is it '+a.nm+' we\u2019re releasing?';
  return hubLn(unsaid?'rel_heavy':'rel_is',a.nm,plain);}
 if(n!==undefined)return who+'. '+hubRange();
 return who+'. '+hubHowLong();}
function hubStage(a,n,who){
 if(a.grip)return hubGripStage(a,n);
 /* a ready screen already up is closed first, so the new size is the one on it */
 if(typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady&&!RUN.qrReady.going)relClose();
 qpgRun(a.text,null,null,n,a.ids,a.unsaid);
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'That did not open. Nothing has changed.';
 /* asked by voice: no pop-up, one ring (ui/relquiet.js) */
 if(relQuietCan())relQuietOn(q.ids); else relQuietOff();
 HUB.armed={at:Date.now(),key:(q.ids||[]).join(','),kind:a.audio?'audio':'qr',hint:a.hint,pid:a.pid,ids:a.ids,text:a.text,unsaid:a.unsaid,nm:a.nm,audio:a.audio,story:a.story,thr:a.thr};
 var line=(who||'That\'s '+(a.nm||hubFeels(q.ids)))+', up to '+n+' lines.'+(a.story&&a.story.open?' I\'ll keep your story first.':'');
 return a.audio?'I\'ll read, you repeat. '+line+' Your own words stay on the screen. '+HUB_REL_PLACE+' Start?':line+' '+HUB_REL_PLACE+' Start?';}
/* WHAT A RELEASE CAME FROM, 24 December (CQ design D5): the open talk, or the
   saved entry its words were found in, and the open thread it is on. Nothing
   when the words are neither, so a receipt never points at a story by guess. */
function hubTie(text,hint){
 var open=!!text&&text===ST_TEXT, es=(CURP.story&&CURP.story.entries)||[], w=hubWords(hint), e=null, thr='';
 if(!open)es.forEach(function(x){if(x&&x.text===text)e=x;});
 if(open&&SRC_THR.pin)thr={id:SRC_THR.pin.id,p:SRC_THR.pin.p};
 else if(w.length)thrLive(CURP.id,Date.now()).forEach(function(r){
  var has=hubWords(r.p); if(!thr&&w.every(function(x){return has.indexOf(x)>=0;}))thr={id:r.id,p:r.p};});
 return {story:open?{open:true}:e?{t:e.t}:null, thr:thr};}
/* RELEASE IT? (S1). Offered only when the yes could run, and answered as every
   other question here is. A yes goes into the quick release at its own first
   question, with the patterns CQ named and no others. */
function hubOfferCan(ids){
 var b=CURP&&!showOnly()&&QUICK_RELEASE_ENABLED&&meterBudget(CURP);
 return !!(b&&b.allow&&b.left>0&&ids&&ids.length&&!(typeof RUN!=='undefined'&&RUN.open));}
function hubOffer(row){HUB.armed={at:Date.now(),kind:'offer',pid:CURP.id,ids:row.ids,heard:row.heard}; hubCardPaint();}
/* LETTING GO OF THE GRIP, BY VOICE OR TYPING, 31 December (engine/grip.js). A
   grip only said is asked about, once; a release asked for goes to how long.
   Either way nothing runs before "Start?" is answered. */
function hubGrip(thing,it){
 if(it&&it.how==='ask')return hubGripSize(thing,it.n);
 HUB.armed={at:Date.now(),kind:'gripq',pid:CURP.id,thing:thing};
 return 'Do you want to let go of the grip '+thing+' has?';}
function hubGripSize(thing,n,audio,unnamed){
 if(audio&&!(typeof relVoiceCan==='function'&&relVoiceCan()))return 'Voice is down, so I can\'t read it aloud. Nothing has changed.';
 if(showOnly()){gripOpen(thing,n); return 'This is a worked example. I can show you the screen, but nothing runs.';}
 var b=meterBudget(CURP);
 if(!b.allow||!(b.left>0))return 'No patterns left in your allowance. Nothing has started.';
 var a={at:Date.now(),kind:'count',pid:CURP.id,grip:thing,audio:!!audio};
 if(n!==undefined&&CQ_SIZES.indexOf(n)>=0)return hubGripStage(a,n);
 HUB.armed=a;
 if(unnamed){a.kind='relwhat'; a.nm='the grip '+thing+' has'; return 'Is it the grip '+thing+' has we\'re releasing?';}
 return 'That\'s the grip '+thing+' has. '+hubHowLong();}
function hubGripStage(a,n){
 if(typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady&&!RUN.qrReady.going)relClose();
 gripOpen(a.grip,n);
 if(!(gripRun()&&RUN.open&&RUN.phase==='welcome'))return 'That did not open. Nothing has changed.';
 relQuietOff();
 HUB.armed={at:Date.now(),kind:'grip',pid:a.pid,id:RUN.id,audio:a.audio};
 return 'Letting go of the grip '+a.grip+' has, '+n+' lines and their reframes. '+HUB_REL_PLACE+' Start?';}
function hubGripBegin(a){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 if(!(RUN.open&&RUN.id===a.id&&RUN.phase==='welcome'))return 'Nothing is waiting to start.';
 if(a.audio){
  if(!(typeof relVoiceCan==='function'&&relVoiceCan()))return 'Voice is down, so I can\'t read it aloud. Nothing has started.';
  if(!relVoiceWanted())relAudioSet('voice',true);}
 HUB.run={id:RUN.id,pid:CURP.id,grip:true,thr:''};
 relStart();
 return 'Starting.';}
/* a number said while "How long?" or "Start?" is waiting */
function hubCount(n,a){
 if(!a)return '';
 /* a bare small number is one of the minutes on the buttons, unless they said lines */
 var at=/\b(?:lines?|patterns?)\b/i.test(HUB.ask)?-1:hubMins().indexOf(n); if(CQ_SIZES.indexOf(n)<0&&at>=0)n=CQ_SIZES[at];
 if(CQ_SIZES.indexOf(n)<0){a.at=Date.now(); HUB.armed=a; return hubRange();}
 return hubStage(a,n,'');}
/* THE RUN CQ STARTED, told back by ui/release.js */
function hubRunMine(){return !!(HUB.run&&typeof RUN!=='undefined'&&HUB.run.id===RUN.id);}
function hubRunEnd(o){
 var run=HUB.run; if(!run||run.id!==o.id||!CURP||CURP.id!==run.pid)return false;
 var saved=!!(CURP.meter&&CURP.meter.qr&&CURP.meter.qr.runs.some(function(r){return r.id===run.id;}));
 /* the job as the receipt has it, or as not kept */
 var rc=rcptOf(run.pid,false).filter(function(r){return r.id===run.id;})[0];
 /* a grip run is the ordinary walker's and is not on the quick ledger: its receipt is its record */
 if(run.grip)saved=!!rc;
 HUB.did=!!(saved&&rc);
 if(!saved){HUB.run=null; return hubSay(o.reach>0?'That didn\'t save. Nothing was charged.':'You ended early. No line was reached, so nothing was saved.');}
 var line=o.ph==='complete'?HUB_REL_DONE:'You ended early. You released '+o.reach+' '+(o.reach===1?'line':'lines')+'.';
 /* a grip run is named by its own name: the address behind it would read back as a feeling they never named */
 var job=rc?'I ran '+(run.grip?'Letting go of the grip':'a quick release of '+hubRcptNm(rc))+' with you. '+(o.ph==='complete'?'You finished it':'You ended it early, after '+o.reach+' '+(o.reach===1?'line':'lines'))+' and it saved.'
  :'The quick release ran, and this browser kept no receipt of it.';
 run.ended=true;
 /* A RELEASE NAMES WHAT WAS LET GO, 27 December: the feelings the receipt says it reached */
 var gone=rc?hubLetGo(rc):''; if(gone)line+=' You let go of '+gone+'.';
 /* finished is finished: the thread it was on closes (S3). Stopped early leaves it open */
 if(rc&&run.thr&&o.ph==='complete'){srcThrTold(thrFinish(run.pid,run.thr,SRC_THR.last[run.thr.id],Date.now(),!showOnly()));
  /* and what was only heard about it is let go with it, so an answer to something else cannot open it */
  if(SRC_THR.held&&SRC_THR.held.item.id===run.thr.id)SRC_THR.held=null;
  srcThrUnwait(function(x){return x.id===run.thr.id;});}
 if(o.rest&&RUN.open&&RUN.id===run.id)return hubSay(line+' '+HUB_REL_SIT,undefined,job);
 hubSay(line,undefined,job); return hubRestDone();}
/* the rest is over, skipped, or the card was left: one question, once */
function hubRestDone(){
 var run=HUB.run; if(!run||!run.ended)return false;
 HUB.run=null;
 HUB.armed={at:Date.now(),kind:'changed',pid:run.pid,run:run.id};
 return hubSay('What changed?');}
/* ONLY WHAT THE RECORD SHOWS. An answer from the closed list the release card
   uses (rvHear) is kept; anything else is heard and nothing is claimed for it.
   The reading is the receipt's own, before and after. */
function hubWhatChanged(v,a){
 var n=hubNorm(v);
 if(/^(?:done|i am done|i'm done|im done|stop|that is all|nothing more)$/.test(n))return 'Okay. Go easy.';
 var rc=rcptOf(a.pid,false).filter(function(r){return r.id===a.run;})[0];
 if(!rc)return 'I have no receipt for that run, so I can\'t say what moved.';
 /* the whole sentence is read as well as the closed list, and what is said back
    is their word and then the record in plain words (engine/relfelt.js) */
 var bad='', h=rvHear(v,1), felt=relFelt(v), ans=h.ok&&h.answer?h.answer:felt.rv;
 if(ans){
  var r=releaseVerify(CURP.practice||null,ans,rc.addr,{session_id:a.run}), was=CURP.practice;
  if(r.ok){CURP.practice=r.P; if(pSave()!==true){CURP.practice=was; bad=' That answer didn\'t save.';}}}
 return relFeltSay(felt,relFeltMove(rc.dq0,rc.dq1))+bad;}
/* the answer to "What changed?", or false when the words are another request */
function hubHeardChanged(v,a){
 var other=hubIntent(v,{running:true});
 if((other&&other.intent!=='changed')||hubNorm(v).split(' ').length>HUB_MAX_WORDS)return false;
 /* in the first turn the answer carries what comes next (ui/hubfirst.js) */
 /* with no first turn step to carry, the close: another one, or a good day */
 var said=hubWhatChanged(v,a), after=fhAfter();
 hubSay(said+(after||(said==='Okay. Go easy.'?'':hrOffer()))); hubCardPaint(); return true;}
function hubBegin(a){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'Nothing is waiting to start.';
 return hubStarted(a);}
/* THE STORY IS KEPT BEFORE THE RUN, 24 December (CQ design S2), through the
   Story's own commit, so there is an entry for the receipt to name. The question
   said so. A save the browser refuses starts nothing. The press picks the run
   again and clears its story (relPick), so the time goes on after it. */
function hubStarted(a){
 var st=a&&a.story, kept=false;
 if(st&&st.open){
  /* a story told to the release question goes on the page now, with the yes (ui/hubrelease.js) */
  if(st.words){if(!j3AddLine(st.words))return 'Your story didn\'t save, so nothing has started.'; st.words='';}
  var r=stCommit(); if(!(r&&r.ok&&r.saved))return 'Your story didn\'t save, so nothing has started. Your words are still here.';
  a.story=st={t:r.t}; kept=true;}
 if(!relNavClick('relqrgo'))return (kept?'Your story is saved. ':'')+'Begin is not ready. Nothing has started.';
 RUN.storyT=st?st.t:null; if(st&&STV.lastT===st.t)STV.lastOpen=false;
 HUB.run={id:RUN.id,pid:CURP.id,thr:a&&a.thr||''}; return kept?'Your story is saved. Starting.':'Starting.';}
/* BEGIN PRESSED BY HAND IS THE SAME YES, 24 December, from the walk of the live
   site as a new person. CQ said it would keep the story first, and only the
   spoken yes did: the button on the ready screen went straight to the run, so
   the story was on no record, First story was never earned and the receipt named
   nothing. The ready screen is matched by its own patterns and not by the
   question's ninety seconds, because a person may read it for longer. relNavClick
   comes back through this press, and the armed question is spent by then. */
function hubBeginPress(){
 var a=HUB.armed, q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!a||(a.kind!=='qr'&&a.kind!=='audio')||!a.story||!CURP||a.pid!==CURP.id||!q||q.going||(q.ids||[]).join(',')!==a.key)return false;
 HUB.armed=null;
 var line=hubStarted(a); if(!HUB.run||HUB.run.id!==RUN.id)HUB.armed=a;
 hubSay(line); hubCardPaint(); return true;}
/* the open talk, when it holds a story a release can work on, or nothing */
function hubOpenTalk(){
 var t=String(typeof ST_TEXT==='string'?ST_TEXT:''), w=t.trim()&&qrStoryWords(t);
 return w&&qrFoundFromText(w).length?ST_TEXT:'';}
/* THE AUDIOBOOK'S YES. Voice is a preference the person's own button writes
   (relAudioSet), so it is turned on here and only here, on the yes, and the
   release is then started by the same press every other yes uses. The mode is
   decided at that press and never after (qrGo), so a voice that did not come
   on is a refusal and not a silent text run. */
function hubBeginAudio(a){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'Nothing is waiting to start.';
 if(!(typeof relVoiceCan==='function'&&relVoiceCan()))return 'Voice is down, so I can\'t read it aloud. Nothing has started.';
 if(typeof relVoiceWanted==='function'&&!relVoiceWanted())relAudioSet('voice',true);
 if(!(typeof relVoiceOn==='function'&&relVoiceOn()))return 'Voice is down, so I can\'t read it aloud. Nothing has started.';
 return hubStarted(a);}
function hubAvatar(){
 var q=typeof avQueueAll==='function'?avQueueAll():[];
 /* "THE AVATAR HAS NOTHING QUEUED" WAS THE ANSWER TO A BLANK PROFILE, when the reply model and not the word
    list named the request (hubSetGuess). A person with nothing set up is asked whether to set it up, and the
    yes is the same welcome the button gives. */
 if(!q.length&&!showOnly()&&!HUB.armed&&hubSetLeft().length===2){
  HUB.armed={at:Date.now(),kind:'ask',pid:CURP.id,net:{name:'set-up-avatar',intent:'avset',arg:''},heard:HUB.ask||'Your avatar'};
  return 'Want to set up your avatar?';}
 if(!q.length)return 'Your avatar has nothing waiting to release yet.';
 /* THE AVATAR IS SPOKEN OF IN THE THIRD PERSON, ruled 22 December: CQ says
    the avatar, never your avatar, and the reason it gives is the avatar's.
    avWhySay's own words are in the second person for the page, so they are
    turned here and nowhere else. */
 if(q[0].story)return 'The avatar is releasing '+hubStoryNm(q[0].text)+' first. That is because you kept it.';
 return 'The avatar is releasing '+String(q[0].k).toLowerCase()+' first. '+avCqWhy(q[0]);}
/* ONE READER PER FACT, 24 December (CQ design D7). "Heaviest" was worked out
   two ways: CQ said the heaviest address, and the notes the model gets ranked
   the nine feelings by the raw charge entered, so one person could be told
   shame here and sadness there. THE ADDRESS IS KEPT, because it is what every
   page calls heaviest (r.heaviest, engine/compute.js): an address is weighed
   with everything that feeds it, and the raw feeling is only one part of that.
   The feelings the notes name are now the feelings at those same addresses,
   in that order. The affirmation and the wisdom card read it here too. */
function hubTop(){
 var r=computeSeen();
 return r&&!r.unread?(r.carrying||[]).filter(function(n){return n.cf;}):null;}
/* THE SURGERY IS OPEN from the answer that started it until the person says
   something that is not about it (engine/surgery.js). HUB.surg holds the
   address and how far down they have gone, in memory only. */
var HUB_SURG_MS=15*60*1000, HUB_SURG_IN=/^(?:surgdeep|surgfit|surgtone|heaviest|sabs|lawsay|lawfrom)$/;
function hubSurgOn(){var s=HUB.surg; return !!(s&&CURP&&s.pid===CURP.id&&Date.now()-s.at<HUB_SURG_MS);}
function hubSurgRead(at){return surgeryRead(CURP,computeSeen(),at);}
function hubSurgOpen(x){HUB.surg=x?{pid:CURP.id,at:Date.now(),i:x.i,seen:{}}:null;}
/* their own words are read to them and are not sent on in the talk (hubHush) */
function hubSurgSaid(x){
 if(x&&x.becoming)HUB_SAID[x.becoming.v]='who you want to become';
 if(x&&x.holding)HUB_SAID[x.holding.v]='what holds you back';}
/* READING THE WEIGHT OPENS NOTHING, 26 December. The brief that goes with every
   model turn asks for the heaviest feelings, and it asked hubHeaviest, which
   also opens the talk about where the weight sits. So after any reply a bare
   "yes" was taken as "that fits" and answered about a layer nobody had been
   shown. The read is here; only a person asking opens the talk. */
function hubHeavy(){
 var L=hubTop(); if(!L)return {say:'Nothing has been entered yet, so nothing is heavy.',facts:null};
 var top=L[0], feel=[], x=top&&hubSurgRead(top.i);
 if(!x)return {say:'Nothing on this record is carrying charge right now.',facts:null};
 L.forEach(function(n){if(feel.indexOf(n.cf)<0)feel.push(n.cf);});
 return {say:surgFirst(x),x:x,facts:{i:top.i,k:top.k,feelings:feel}};}
function hubHeaviest(){
 var h=hubHeavy(); if(h.x){hubSurgOpen(h.x); hubSurgSaid(h.x);}
 return {say:h.say,facts:h.facts};}
function hubSabs(){
 var o=surgerySabs(CURP,computeSeen()), x=o.at===null?null:hubSurgRead(o.at);
 hubSurgOpen(x);
 return {say:o.say,facts:o.names.length?{saboteurs:o.names}:null};}
function hubSurgDeep(){
 var s=HUB.surg, x=hubSurgOn()?hubSurgRead(s.i):null, L=surgeryLayers(x);
 if(!x){HUB.surg=null; return 'That spot is not carrying charge now. Ask what is weighing on you to look again.';}
 /* what they have just told in this talk outranks their saved stories, and
    nothing hard just told gets a law at all */
 var told=SRC_CHAT.filter(function(c){return c.w==='me'&&String(c.t).split(/\s+/).length>5;}).slice(-6).map(function(c){return c.t;}), lc=lawSee(told);
 if(affHard())L=L.filter(function(l){return l.k!=='law';});
 else if(lc&&!s.seen.law){var at=L.map(function(l){return l.k;}).indexOf('law'), row={k:'law',law:lc,say:lawSay(lc,told)};
  if(at>=0)L[at]=row; else L.splice(L.length-1,0,row);}
 /* by name and not by count: the law row can come or go between two turns */
 var one=L.filter(function(l){return !s.seen[l.k];})[0]||L[L.length-1];
 s.seen[one.k]=1; s.at=Date.now(); hubSurgSaid(x);
 if(one.law)HUB.law={c:one.law,pid:CURP.id,at:Date.now()};
 if(one.k==='end')HUB.surg=null;
 return one.say;}
function hubSurgTone(){
 var x=hubSurgOn()?hubSurgRead(HUB.surg.i):null;
 if(!x){x=hubSurgRead(); hubSurgOpen(x);} else HUB.surg.at=Date.now();
 return surgTone(x)||'Nothing is carrying charge, so there is no tone to name.';}
function hubSurgFit(a){
 if(a==='yes'){if(HUB.surg)HUB.surg.at=Date.now(); return 'Okay. Say go deeper for the next layer.';}
 HUB.surg=null;
 return 'Okay, then leave it. The map is worked out, and you know better. What does fit?';}
/* THE LAW BY NAME, only when asked */
function hubLawSay(){
 var l=HUB.law; if(!l||l.pid!==CURP.id||Date.now()-l.at>HUB_SURG_MS)return 'I have not pointed at one. You can ask me about one by name, like the law of rhythm.';
 if(HUB.surg)HUB.surg.at=Date.now();
 return 'People often call it '+LAWSEE[l.c].nm+'. '+LAWSEE[l.c].means;}
function hubLawWhat(c){HUB.law={c:c,pid:CURP.id,at:Date.now()}; return 'It says this. '+LAWSEE[c].means;}
function hubLawFrom(){return 'It is a teaching from the book, The Mechanics of Being. It is not proven physics.';}
/* THE LOWEST LAWS, read by the notes and by CQ. A law is lowest only when it
   sits below the ones left out: laws that all tied still gave three "lowest",
   the first three on the list. */
function hubLaws(){
 var L=SINAMES.filter(lawIn).sort(function(a,b){return lawNow(a)-lawNow(b);});
 if(L.length<2)return {say:'Your lowest laws are not set yet. Answer the laws in the Intake first.',facts:null};
 var bar=lawNow(L[Math.min(3,L.length-1)]), low=L.slice(0,3).filter(function(n){return lawNow(n)<bar;});
 return {say:!low.length?'Your laws tie, so none is lowest.':'Your lowest '+(low.length>1?'laws are ':'law is ')+stkSayList(low)+'.',facts:{lowest:low}};}
/* THE FIGURES, 24 December (CQ design T3). Each is the page's own reader and
   the page's own rounding (cqFigure, pct), so CQ cannot say one number while
   the page shows another, and a figure nobody has set is said to be not set. */
function hubPct(kind,v){var p=pct(kind,v); return p?p+' percent':'under 1 percent';}
function hubCq(){
 var r=computeSeen(), v=r&&!r.unread?cqFigure(r):null;
 return v===null?{say:'Your CQ is not set yet. It needs every law answered.',facts:null}
  :{say:'Your CQ is '+hubPct('cq',v)+'. That is your laws added up.',facts:{cq:v}};}
function hubDq(){
 var r=computeSeen();
 return !r||r.unread?{say:'Your DQ is not set yet. Nothing has been entered.',facts:null}
  :{say:'Your DQ is '+hubPct('dq',r.DQ)+'. That is the charge you carry.',facts:{dq:r.DQ}};}
function hubPoints(){
 var n=pointsRead(CURP,Date.now()).n;
 return {say:n?'You have '+n+(n===1?' point.':' points.'):'You have no points yet.',facts:{points:n}};}
function hubDoing(){
 var d=hubDq(), p=hubPoints(), dq=d.facts?'Your DQ is '+hubPct('dq',d.facts.dq)+'.':'Your DQ is not set yet.';
 return {say:dq+' '+p.say,facts:{dq:d.facts&&d.facts.dq,points:p.facts.points}};}
/* the marks, seals and challenges the Achievements page draws as earned */
function hubAchieved(){
 var nm=achRows().filter(function(t){return t.state==='earned';}).map(function(t){return t.nm;});
 return {say:nm.length?'You have earned '+stkSayList(nm)+'.':'You have earned no achievement yet.',facts:{earned:nm}};}
/* the sun sign the Summary draws, off the same record (sumStackRead) */
function hubSun(){
 var p=PEOPLE[S.who]||PEOPLE[0], sp=spiritual(p.nm)||spiritualOf(bornAsBirth(CURP)), v=sp&&sp.sun;
 return {say:v?'Your sun sign is '+v+'.':'Your sun sign is not set yet. It needs your birth date, time and place.',facts:v?{sun:v}:null};}
function hubStack(){return {say:sumTalkStack(true),facts:null};}
/* the first two lines of today's summary, as the Summary page has them */
function hubMorning(){
 var res=null; try{res=dlyLive(CURP,Date.now(),computeSeen());}catch(e){res=null;}
 var st=((res&&res.st)||[]).filter(function(s){return s&&s.text;}).slice(0,2).map(function(s){return s.text;});
 return {say:st.length?st.join(' '):'There is no summary for today yet.',facts:null};}
/* a pick nobody made is not theirs (sumTalkStack says why) */
function hubArchetype(){
 var a=sumStackRead(true).arcs;
 return {say:a.length?sumArcSay(a):archTied()?ARCH_TIED:'Your archetype is not set yet.',facts:a.length?{archetypes:a}:null};}
function hubChanged(){
 var res=null; try{res=dlyLive(CURP,Date.now(),computeSeen());}catch(e){res=null;}
 var st=(res&&res.st)||[];
 var one=st.filter(function(s){return s.k==='changing';})[0]||st.filter(function(s){return s.k==='showing';})[0]||st[0];
 if(!one||!one.text)return 'Nothing has moved yet that I can point to.';
 return one.text;}
function hubShow(name){
 var k=HUB_TAB[name], T=k?null:hubPageOf(name), t=k?TAB[k]:T?T.k:undefined;
 if(t===undefined)return 'I can\'t open that one. Nothing has changed.';
 /* A PAGE WHOSE SWITCH IS OFF HAS NO TAB (pracPaint, ui/practitioner.js), and
    setTab does not ask, so naming it opened a page the bar was hiding. */
 if(T&&SECTIONS.some(function(s){return s.k===T.sec&&s.mode;})&&!pracOn())return T.nm+' is off. Turn on Practitioner mode in your profile.';
 setTab(t);
 if(S.tab===TABREAL(t))return 'Here.';
 /* a held page is sent on by setTab itself, so what opened is said by name */
 return T&&TABEXTRA[t]&&TABEXTRA[t].held?T.nm+' is closed for now. This is the '+TABOF(S.tab).nm+'.':'That did not open. Nothing has changed.';}
/* ASKING FOR THE RITUAL READS TODAY'S PRACTICE AND DOES NOT MOVE THE PAGE;
   only "show my ritual" moves (the show intent). Nothing here logs a day:
   ritLog toggles, so a second ask would erase the first. */
function hubRitual(){
 var plans=typeof ritPlans==='function'?ritPlans():[], today=pracDay(Date.now());
 var due=plans.filter(function(p){return ritCovers(p,today);});
 if(!plans.length)return 'You have no ritual yet.';
 if(!due.length)return 'Nothing is due today.';
 var s=due[0].steps&&due[0].steps[0], k=s&&typeof s==='object'?s.k:s;
 var p=PRACTICE.filter(function(x){return x.k===k;})[0];
 var e=ritEntryFor(due[0],today);
 return p?'Today is '+p.nm+'.'+(e&&ritIsDone(e.x)?' It\'s done.':''):'Something is due today.';}
/* THE NAME OF A WORKED EXAMPLE, for the line that says whose record it is */
function hubExName(){return (CURP&&CURP.name)||'this example';}
/* NO NAME IN THIS LINE, 31 December. It named the example, and the voice takes the loaded record's name out of
   what it says (authVoiceText), so he heard "That's your record. Switch to yours first." And the switch is
   offered: a yes makes it */
function hubExample(){
 HUB.set=null; HUB.armed={at:Date.now(),kind:'toyou',pid:CURP.id,nocard:true};
 return 'This is a worked example, not your record. Want me to switch to yours?';}
function hubToYou(){
 toYou(); if(showOnly())return 'That didn\u2019t switch. You\u2019re still on the example.';
 setTab(TAB.STORY); render(); return 'You\u2019re on your own record now. What would you like to do?';}
/* a moment said as a person would: today, yesterday, on Tuesday, last week */
function hubWhen(iso,now){
 var t=Date.parse(iso); if(isNaN(t))return '';
 var a=new Date(t), b=new Date(now), d0=new Date(b.getFullYear(),b.getMonth(),b.getDate()).getTime(),
  d1=new Date(a.getFullYear(),a.getMonth(),a.getDate()).getTime(), days=Math.round((d0-d1)/86400000);
 if(days<=0)return 'today';
 if(days===1)return 'yesterday';
 if(days<7)return 'on '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][a.getDay()];
 if(days<14)return 'last week';
 return 'a while ago';}
/* HOW IS IT NOW, 24 December (CQ design S4), for a later day's hello and never
   for an ask. traceReturnCheck was built for this and no caller handed it a
   receipt. This profile's newest finished release, and of its patterns the one
   the person's own words have gone back to since, when there is one. No place in
   the body is said. A release that came out of a loss is not brought up cold. */
function hubFollow(o){
 if(showOnly()||(typeof stSafe==='function'&&stSafe()))return null;
 var now=Date.now(), rc=rcptOf(CURP.id,false).filter(function(r){return r&&r.t&&!r.undone&&!r.halted;}).sort(function(a,b){return Date.parse(b.t)-Date.parse(a.t);})[0];
 if(!rc||!thrBack(CURP.id,rc,now,{said:o&&o.said,day:relDayStamp(rc.t),today:relDayStamp(),off:srcThrOff()}))return null;
 var e=rc.entry&&((CURP.story&&CURP.story.entries)||[]).filter(function(x){return x&&x.t===rc.entry;})[0];
 if(e&&(srcSafe(e.text)||srcAngleLoss(e.text,parseStory(e.text).hits)))return null;
 var back=traceReturnCheck(CURP,[rc],new Date(now).toISOString()), again=back.filter(function(x){return x.state==='came_back';});
 var ids=(again.length?again:back).map(function(x){return x.addr;}).filter(function(i){return !memSaidNo(CURP,'released',memRelName(i));}); if(!ids.length)return null;
 /* by the feeling at them and never the address, because an address can be a flaw
    ("you released arrogance"), and never the story, because this line goes to the model */
 var nm=hubFeels(ids.length>3?ids.slice(0,1):ids); if(!nm)return null;
 return {id:rc.id,nm:nm,say:'Last time you released '+nm+'. How is it now?'};}
/* WHAT ARE MY RELEASES. The receipt ledger is the record of a release that
   ran (engine/capture.js), so it is read and nothing is written. An undone
   receipt is left out by rcptOf. The words of the story are never in a
   receipt: it holds the entry's date, and the name is read off the entry. The
   facts, which go to the model, carry the addresses as data and never the
   words. */
function hubReleases(){
 /* the facts are the person's own newest release and are read on a worked
    example too, because the notes are (srcPersonBriefNow); only the line
    says whose record it is */
 var L=typeof rcptRead==='function'?rcptRead():{ok:false};
 var rows=L.ok?rcptOf(CURP.id,false).filter(function(r){return r&&r.t;}).sort(function(a,b){return Date.parse(a.t)-Date.parse(b.t);}):[];
 var now=Date.now(), last=rows[rows.length-1], prev=rows[rows.length-2], nm=[];
 if(last)(last.addr||[]).forEach(function(i){
  /* a feeling they had forgotten is not told to the reply model with the last release either */
  if(memSaidNo(CURP,'released',memRelName(i)))return;
  var k=BY[i]&&avTagNm(BY[i].k).toLowerCase(); if(k&&nm.indexOf(k)<0)nm.push(k);});
 var out=function(say){return {say:say,facts:last?{when:hubWhen(last.t,now),names:nm}:null};};
 if(showOnly())return out('This is a worked example. Nothing\'s waiting.');
 if(!L.ok)return out('I can\'t read your releases right now. Nothing has changed.');
 if(!last){
  /* a record can hold judged releases from before receipts were kept */
  var h=typeof relHitCount==='function'?relHitCount(CURP):null;
  return out(h&&h.sessions>0?'You have let some patterns go, but I have no receipt to name them from.':'Nothing\'s waiting.');}
 var say=function(r){return hubRcptNm(r)+', '+hubWhen(r.t,now)+(r.halted?', stopped early':'');};
 return out('Your last release was '+say(last)+'.'+(prev?' Before that, '+say(prev)+'.':''));}
/* ONE CARD FROM THE WISDOM SCHOOL. The card is a law (HARM) and its own words
   are what is said, whole sentences only and short: nothing is composed, so
   nothing is invented. Half the time the pick leans to the person's heaviest
   feeling, the card that names it; otherwise any card. A topic names a law
   through the school's own search (kbxFind). A card the define check holds is
   skipped for the next, and when every try is held nothing is said wrongly. */
function hubCardText(e){
 var title=String(kbxName?kbxName(e):e.t).replace(/\s*\u00B7\s*/g,' and ');
 var ss=String(e.d||'').match(/[^.!?]+[.!?]+(?:\s+|$)/g)||[String(e.d||'')], out='';
 for(var i=0;i<ss.length;i++){
  var nx=(out+ss[i]).trim(); if(i>0&&nx.length>180)break; out=nx+' ';}
 return title+'. '+out.trim();}
function hubKnow(topic){
 var picks=[];
 if(topic){
  var c=typeof kbxFind==='function'?kbxFind(topic):null, e=c&&kbxLaw(c);
  if(!e)return 'I can\'t find that in the wisdom school. Nothing has changed.';
  picks.push(e);}
 else{
  var L=hubTop(), f=L&&L[0]?String(L[0].cf).toLowerCase():'';
  if(f&&Math.random()<0.5){
   var m=HARM.filter(function(x){return x.a==='emotion'&&String(x.t).toLowerCase().indexOf(f)===0;})[0];
   if(m)picks.push(m);}}
 for(var i=0;i<6;i++)picks.push(HARM[Math.floor(Math.random()*HARM.length)]);
 for(var j=0;j<picks.length;j++){
  var card=hubCardText(picks[j]);
  if(typeof srcLineOk==='function'&&!srcLineOk(card,{kind:'define'}))continue;
  return {card:card};}
 return 'I could not find one to read. Nothing has changed.';}
/* CREATE A NEW AFFIRMATION. One line of the seven the composer makes, the one
   at the seat of the heaviest feeling (the Heart when there is none), said
   with the question. Nothing is written until the yes. */
function hubAffirm(theme){
 if(showOnly())return hubExample();
 theme=String(theme||'').trim();
 var top=(hubTop()||[])[0]||null;
 if(!theme){
  var opp=top&&affFlips()[String(top.cf).toLowerCase()];
  if(!opp)return 'What do you want to hear?';
  theme=opp;}
 var res=affCompose(theme,null);
 if(!res.ok){
  if(res.refuse==='flip'&&res.offer)return 'That is what you release. Ask me for '+res.offer+'.';
  if(res.refuse==='person'||res.refuse==='sentence')return 'I only make lines from a quality, like calm or courage. Your own words are not something I can write in yet. Nothing has changed.';
  return 'I can\'t make one from that. Try one quality, like calm or courage. Nothing has changed.';}
 var at=top&&BANDS.indexOf(top.b)>=0?BANDS.indexOf(top.b):3, l=res.lines[at]||res.lines[0];
 if(typeof srcLineOk==='function'&&!srcLineOk(l.plain,{kind:'card'}))return 'I can\'t make one from that. Nothing has changed.';
 var row={b:l.b,core:l.core,tail:l.tail||'',src:null,composed:true};
 if(!affKeptOk(row))return 'I can\'t make one from that. Nothing has changed.';
 HUB.armed={at:Date.now(),key:l.plain,kind:'aff',pid:CURP.id,row:row};
 return {say:l.plain+' Keep this?',kind:'card'};}
/* THE YES. Read the kept set, add the one line, write the whole set. A line
   already kept is said so and written twice by nobody. */
function hubAffKeep(a){
 HUB.did=false;
 if(showOnly())return hubExample();
 if(!(typeof STORE_BOUND!=='undefined'&&STORE_BOUND&&CURP&&CURP.id))return 'That didn\'t save. Nothing changed.';
 var cur=affKept(), old=cur?cur.rows:[];
 if(old.some(function(r){return r.core===a.row.core;}))return 'It\'s already in your ritual.';
 if(old.length>=7)return 'Your ritual has seven lines already. Nothing changed.';
 var w=affKeptWrite(CURP.practice,old.concat([a.row])), was=CURP.practice;
 if(!w.ok)return 'That didn\'t save. Nothing changed.';
 CURP.practice=w.P;
 if(pSave()!==true){CURP.practice=was; return 'That didn\'t save. Nothing changed.';}
 HUB.did=true; return 'It\'s in your ritual.';}
/* LET ME TELL YOU A STORY. From here until they stop, the matcher is off for
   the person's own talk (hubTry), so what they say is a story and reaches the
   ordinary conversation untouched. */
function hubStoryOpen(){
 HUB.story={at:Date.now()};
 return 'Go ahead. I\'m listening.';}
/* HIS OWN WORDS, IN QUOTES, AND NOTHING AFTER THEM: no question and no verdict,
   so what comes next is his. */
function hubStoryBack(){
 var b=storyBack(typeof ST_TEXT==='string'?ST_TEXT:'');
 if(b)return 'You said, \u201c'+b+'\u201d';
 /* a story already kept is still told, 26 December: with the box empty it answered "You have not told me one yet" */
 var es=((CURP&&CURP.story&&CURP.story.entries)||[]).slice().sort(function(x,y){return (y&&y.t||0)-(x&&x.t||0);}), i, k;
 for(i=0;i<es.length;i++){k=storyBack(es[i]&&es[i].text); if(k)return (relDay(es[i].t)?'On '+relDay(es[i].t)+' you said, \u201c':'You said, \u201c')+k+'\u201d';}
 return 'You have not told me one yet.';}
/* STOPPING asks to keep what was said, naming it by the phrase it opened with
   and the feeling said in it, and never by a judgement on it. Nothing is saved before the yes. */
function hubStoryEnd(){
 HUB.story=null;
 var t=stSaid().trim(), n=ST_TEXT.trim().length;
 if(!t)return 'Okay.';
 if(showOnly())return hubExample();
 /* by its short name and the feeling they said, and never the sentence. It was
    the sentence for a day of builds, and the check that keeps CQ from hearing
    itself (srcEcho, engine/evidence.js) then read the person as CQ: whoever
    said that sentence again right after it was dropped without a word. */
 var nm=storyThing(t), f=storyFelt(t);
 HUB.armed={at:Date.now(),key:'story',kind:'story',pid:CURP.id,n:n,wait:(SRC_THR.wait||[]).slice()};
 /* THE QUESTION IS LAST. Rule 1 of the line check holds a line that asks and
    then goes on to say something, so the thing is named first and asked after. */
 return 'Okay. That\'s your story'+(nm?', about '+nm:'')+(f?', and you said \u201c'+f+'\u201d':'')+'. Keep this?';}
/* stCommit answers ok for an entry the browser refused, because it stays on the
   page with its words, so saved is what is read. The next yes writes the same
   entry and not a second one (again, stCommit). */
function hubStoryKeep(){
 if(showOnly())return hubExample();
 var r=stCommit('seaq'); HUB.did=!!(r&&r.ok&&r.saved);
 return HUB.did?'Saved.':r&&r.ok?'That didn\'t save. Your words are still here.':'That didn\'t save. Nothing changed.';}
/* THE SAME QUESTION IN ORDINARY TALK (T4). The words of the ask are not a
   story: the journal's own box holds nothing else when they are typed there. */
function hubKeep(arg){
 var t=stSaid().trim();
 if(!t||t===String(HUB.ask).trim())return arg==='done'?'Okay.':'There is nothing new to keep.';
 return hubStoryEnd();}
function hubRunning(){return !!(typeof RUN!=='undefined'&&RUN.open);}
/* THE RELEASE SCREEN'S OWN EARS. A staged release opens the release's own
   microphone when Voice is on (relListenOpen), and from that moment a yes is
   heard there, not by the Story's. relLvHeard (ui/release.js) hands every
   final here first; true means the words were the answer to CQ's question
   and have been taken. Anything else spoken clears the question, the same
   rule hubTry keeps, and goes on to the release's own commands. */
function hubRelHeard(text,conf){
 var armed=HUB.armed; if(!armed||(armed.kind!=='qr'&&armed.kind!=='audio'&&armed.kind!=='changed'&&armed.kind!=='again'))return false;
 HUB.armed=null;
 var floor=typeof RELHIT_VOICE_FLOOR==='number'?RELHIT_VOICE_FLOOR:0.8;
 if(typeof conf==='number'&&conf<floor)return false;
 if(armed.kind==='changed'){
  HUB.ask=text; var heard=hubStaged(armed)&&hubHeardChanged(text,armed); HUB.ask=''; return heard;}
 var it=hubIntent(text,{staged:hubStaged(armed)});
 if(!it||(it.intent!=='confirm'&&it.intent!=='decline'))return false;
 HUB.ask=text; hubAnswer(it.intent,armed);
 return true;}
function hubAnswer(intent,armed){
 var k=armed&&armed.kind, jb=cqJob(k), line, say;
 if(k==='ask'){
  if(intent==='confirm'){var r=cqRun({intent:armed.net.intent,arg:armed.net.arg,n:armed.n,pick:armed.ids,asked:true,named:armed.named}); line=r.say; say=r.kind;
   if(HUB.armed)HUB.armed.heard=armed.heard;}
  else{HUB.turned[armed.net.name]=armed.pid; line='Okay.';}}
 else if(intent==='confirm'&&k==='count'){line=hubCount(hubUsual(),armed);}
 else if(intent==='confirm')line=(jb||cqJob('qr')).run(armed);
 else{
  line=jb&&(typeof jb.no==='function'?jb.no(armed):jb.no)||'Okay. Nothing has started.';
  /* A NO KEEPS NOTHING, 25 December, his rule: nothing is kept without a yes.
     The no here used to write the phrase they had named ("the boss thing") to
     the threads ledger, so a release somebody turned down came back as an
     offer on another day. A story still keeps its own thread when it is told. */
 }
 if(k==='story'&&(intent!=='confirm'||HUB.did===true))catchDone(intent==='confirm',armed);
 if(k==='story'&&intent!=='confirm')hubKeepMark(true);
 HUB.done={intent:intent,at:Date.now()};
 hubSay(line,say);
 hubCardPaint();}
/* WHAT THE MODEL MAY NAME THIS TURN, names only and nothing about the person.
   None while a story is being told, while the door to help is open or while a
   release is on the screen, and never one turned down in this talk. */
function hubBusy(){return !!(HUB.story||(typeof stSafe==='function'&&stSafe())||(typeof RUN!=='undefined'&&RUN.open));}
function hubNets(){
 if(!CURP||hubBusy())return [];
 return cqNets().filter(function(x){return HUB.turned[x.name]!==CURP.id;});}
function hubAbilities(){return hubNets().map(function(x){return x.name;});}
/* THE PATTERN JUST NAMED: what the newest of their last few turns named that
   Quick Release can use, or null. The asking turn is not read, because
   "release it" under "I am so angry" reads as the anger being let go. */
function hubJustNamed(ask){
 var L=SRC_CHAT.filter(function(r){return r&&r.w==='me'&&r!==ask;}).slice(-6);
 for(var i=L.length-1;i>=0;i--){var f=qrFoundFromText(L[i].t); if(f.length)return f.map(function(n){return n.i;});}
 return null;}
/* THE NAME THE MODEL CAME BACK WITH. Answers {line, kind} to say in place of
   the model's words, or null and the reply is used as it came. sent is the list
   that went out with the turn: a name not on it is nobody's answer, and it is
   asked again here because a story or a release may have opened while the reply
   was on its way. Nothing here runs a job. The offer only arms a question. */
function hubWant(name,sent){
 if(typeof name!=='string'||!Array.isArray(sent)||sent.indexOf(name)<0)return null;
 var w=hubNets().filter(function(x){return x.name===name;})[0], r;
 if(!w||(HUB.armed&&hubStaged(HUB.armed)))return null;
 /* ACT OR ASK, 25 December: a read (a page, the tour, a story to start) is
    done at once; a job saves or deletes and is asked first */
 var as=cqAsk(w.intent);
 if(w.offer&&!(as&&as.ask.kind==='read')){
  if(!srcLineOk(w.offer,{kind:'reading'}))return null;
  var u=srcLatestUserTurn();
  HUB.armed={at:Date.now(),kind:'ask',pid:CURP.id,net:w,ids:hubJustNamed(u),heard:String(u&&u.t||w.offer).trim()};
  return {line:w.offer,kind:'reading'};}
 try{r=cqRun(w);}catch(e){r={say:''};}
 if(w.intent==='heaviest'&&r.facts)r=hubHeavyTurn(r.say);
 var line=hubAgainSay(w.intent,String(r.say||'').trim()), kind=r.kind||'reading';
 return line&&srcLineOk(line,{kind:kind})?{line:line,kind:kind}:{line:'I can\'t read that right now.',kind:'reading'};}
/* ONE CALL PER FINAL SPEECH RESULT. True when the words were a request on the
   list and have been answered, so the caller does not file them as a turn. */
function hubTry(v){
 if(!HUB.pressing&&!HUB.armed&&!HUB.set)HUB.hush=false;
 /* "are you there?" is answered at once and stops nothing (ui/srcwait.js) */
 if(typeof srcWaitPresence==='function'&&srcWaitPresence(v))return true;
 /* a test SeaQ is walking has the words first (ui/firsttests.js) */
 if(typeof ftvTake==='function'&&ftvTake(v))return true;
 HUB.ask=String(v==null?'':v);
 /* read now: opening the release stops the microphone (ui/relquiet.js) */
 HUB.voice=!!(ST_WANT_LISTEN||ST_LISTEN);
 /* a talk is going: no panel walks in on it (ui/secret.js) */
 if(typeof SX!=='undefined')SX.saidAt=Date.now();
 /* a reply still being written is for the turn before this one, 24 December */
 /* a call that failed was that turn's: the next one is hers to try again */
 if(typeof SRC_FRIEND==='object')SRC_FRIEND.down=false;
 /* they have started to talk: the note's two taps are put away, unanswered */
 if(typeof friendAskShows==='function'&&friendAskShows()){devSet('seaqAsked','1'); hubCardPaint();}
 if(hubCostTake(v)){hubCardPaint(); return true;}
 /* the screen's color, by name (ui/storycolor.js) */
 if(typeof scSay==='function'&&scSay(v)){HUB.ask=''; if(SRC_MODEL.pending)srcModelInvalidate(); srcWaitEnd(); return true;}
 try{if(typeof friendLive==='function'&&friendLive()){HUB.tap=null; if(!friendAppTurn(v)){hubCardPaint(); return false;}}
  var took=hubTake(v); if(took&&typeof talkLog==='function')talkLog('took',{v:v}); if(took&&SRC_MODEL.pending)srcModelInvalidate(); if(took)srcWaitEnd(); return took;}finally{HUB.ask=''; HUB.did=undefined; HUB.voice=false;}}
function hubTake(v){
 var armed=HUB.armed; HUB.armed=null;
 /* A STORY BEING TOLD. Only its end is a request. A person who says nothing
    for ten minutes has stopped, and a story that was flagged unsafe is the
    door's, so the mode is dropped and the words go on as they always did. */
 if(HUB.story&&(Date.now()-HUB.story.at>HUB_STORY_MS||(typeof stSafe==='function'&&stSafe())))HUB.story=null;
 if(HUB.story&&CURP){
  if(hubIntent(v,{story:true})){hubSay(hubStoryEnd()); if(HUB.armed&&!HUB.armed.heard)HUB.armed.heard=String(v).trim(); hubCardPaint(); return true;}
  HUB.story.at=Date.now(); return false;}
 /* A SETUP THAT WAITS READS THE TURN FIRST (ui/hubstay.js), so it is never lost to the talk */
 if(typeof hubStay==='function'&&CURP){var st=hubStay(v,armed); if(st){if(st.talk){hubCardPaint(); return false;} if(st.done){hubCardPaint(); return true;} v=st.v; armed=st.armed;}}
 /* yes, not now or "what is this" to a button's first question (ui/fivebuttons.js) */
 if(typeof fvTake==='function'&&fvTake(v,armed)){hubCardPaint(); return true;}
 /* BOTH MICROPHONES MAY HEAR ONE YES. The Story's and the release's recognisers
    are separate, and a yes spoken once reaches both. The second hearing finds
    nothing staged, which would file "yes" as a story turn and ask the model,
    so a yes or no taken in the last three seconds is taken once. */
 /* ONLY A YES OR A NO IS SWALLOWED. hubIntent with something staged answers any request on the list, so
    this took a real request spoken within three seconds of an answer ("no", then "run an audiobook") and
    dropped it without a word. */
 var dh=(!armed&&HUB.done&&Date.now()-HUB.done.at<3000)?hubIntent(v,{staged:true}):null;
 /* "go on" to "Keep going, or stop here?" is an answer and never the echo of the yes before it (ui/hubavatar.js) */
 if(dh&&HUB.set&&HUB.set.k==='av7'&&HUBA_ON.test(hubNorm(v)))dh=null;
 if(dh&&(dh.intent==='confirm'||dh.intent==='decline')&&!(HUB.set&&dh.intent!==HUB.done.intent)){   /* a setup asks its next question on the yes, so "yes" then "not now" is two answers */HUB.done=null; return true;}
 if(typeof hubIntent!=='function'||!CURP||(typeof stSafe==='function'&&stSafe()))return false;
 /* their first story has come to rest (ui/cqname.js) */
 if(!armed&&!HUB.set&&cqRestTake(v)){hubCardPaint(); return true;}
 /* the story question, or another one (ui/hubrelease.js) */
 if(hrTake(v,armed)){hubCardPaint(); return true;}
 /* the answer to the first arrival's offer (ui/cqname.js) */
 if(armed&&armed.kind==='welcome'&&hubStaged(armed)&&cqWelcomeTake(v,armed))return true;
 /* their name, asked once or said any time (ui/cqname.js) */
 /* "yes" or "money" answering her own question about a sound is not a name */
 var medQ=(typeof medNeed==='function'&&medNeed())||(typeof medKeepWaits==='function'&&medKeepWaits());
 if(!armed&&!medQ&&cqNameTake(v))return true;
 var ex=!armed&&!srcSafe(v)?hubThrExplain(v):''; if(ex){hubSay(ex); return true;}
 var ta=!armed&&!srcSafe(v)?hubThreadAnswer(v):''; if(ta){hubSay(ta,'talk'); return true;}
 if(!armed&&lucWantsThread(v)&&!srcSafe(v)){hubSay(hubAskThread(),'talk'); return true;}
 var one=!armed&&!cqNameWaiting()&&!srcSafe(v)?hubAskWord(v):''; if(one){hubSay(one,'talk'); return true;}
 /* "next", "back", "close" turn the panel they asked for (ui/secret.js) */
 if(!armed&&typeof sxHeard==='function'&&sxHeard(v))return true;
 /* what CQ has just named stands for one turn: this one reads it, and only an answer about it keeps it */
 var onTopic=hubOnTopic(); if(HUB.topic)HUB.topic.fresh=false;
 var live=hubStaged(armed), kind0=armed&&armed.kind;
 if(live&&kind0==='changed')return hubHeardChanged(v,armed);
 /* "now or later?" is answered in its own words; anything else drops the question (ui/questui.js) */
 if(live&&kind0==='qpick'){var w=questPickHeard(v);
  if(w){if(w==='later')hubSay(questPickLater(armed)); else hubAnswer(w==='now'?'confirm':'decline',armed); hubCardPaint(); return true;}}
 /* asked to lead while a thread question waits: it is a request and not the answer to that question, which
    read "are you asking me" as "can you hear me" and "hello?" as a telling (ui/hubsetup.js) */
 HUB.was=null;
 if(HUB.set&&HUB.set.k==='thread'&&!srcSafe(v)){var ld=hubIntent(v,{underway:hubThrUnder()}); if(ld&&/^(?:lead|thread)$/.test(ld.intent)){HUB.was=HUB.set; HUB.set=null;}
  else if(/^(?:talk|open)$/.test(HUB.set.step)&&hubNotAnswer(v))HUB.set=null;}
 /* a setup question is waiting (ui/hubsetup.js) */
 if(hubSetTake(v,armed)){hubCardPaint(); return true;}
 if(live&&kind0==='which'&&!hubIntent(v,{})){
  var pk=hubDelPick(v,armed);
  if(pk){hubSay(pk); hubCardPaint(); return true;}}
 HUB.readWas=hubReadOn()?HUB.read:null; HUB.read=null;
 var helped=!!(HUB.helped&&Date.now()-HUB.helped.at<HUB_ARM_MS); HUB.helped=null; HUB.selfWas=HUB.self||''; HUB.self='';
 var it=hubIntent(v,{staged:live&&kind0!=='count'&&kind0!=='del'&&kind0!=='which',counting:live&&kind0==='count',
  deleting:kind0==='del',gone:hubDelHeld(''),helped:helped,reading:!!HUB.readWas,self:HUB.selfWas,running:hubRunning(),ritOn:ritsayHears(),ritSaid:ritsaySaid(),
  medOn:typeof medHears==='function'&&medHears(),medAsked:typeof medAsked==='function'&&medAsked(),
  underway:hubThrUnder(),medNeed:typeof medNeed==='function'?medNeed():'',medKeep:typeof medKeepWaits==='function'&&medKeepWaits(),
  offered:kind0==='offer'||(kind0==='first'&&armed.k==='release')||(kind0==='ask'&&armed.net.intent==='qr'),topic:onTopic,surg:hubSurgOn()});
  /* DANGER WORDS ANYWHERE IN THE TURN go to the safety door: a request after them is not run */
  if(it&&/^(?:thread|lead)$/.test(it.intent)&&srcSafe(v))it=null;
  HUB.other=/\b(?:another|different|something else)\b/i.test(v);
  if(!it||!HUB_SURG_IN.test(it.intent))HUB.surg=null;
 /* they have finished, and the model heard something in it (ui/catchui.js) */
 if(!it){if(live&&kind0==='count'&&hrMore(v,armed)){hubCardPaint(); return true;}if(hubPainTake(v,armed,live))return true;
  var pair=hubPair(v); if(pair){hubSay(pair); hubCardPaint(); return true;}
  var co=lucAimed(v)?'':catchOffer(v); if(co)hubSay(co); hubCardPaint(); return !!co;}
 /* what came before a request at the end of a longer turn is still theirs, and stays on the story */
 var before=it.head?it.head.replace(/^(?:(?:ok|okay|so|um|well|and|anyway|right|alright)\b[ ,.]*)+/i,'').replace(/(?:[ ,]+(?:ok|okay|so|alright))+[ ,]*$/i,'').trim():'';
 if(before&&lucStory(before).trim()&&!srcSafe(v))j3AddLine(lucStory(before));
 var line='', kind='reading';
 try{
  if(kind0==='del'&&/^(?:confirm|decline|unclear)$/.test(it.intent)){
   /* A YES THAT CAME TOO LATE, OR HALF HEARD, DELETES NOTHING. The browser
      scores its own hearing; under the floor a release's spoken mark uses, or
      on a word that is not a yes or a no, the question is asked once more */
   if(!live&&it.intent!=='decline'){hubSay('That question has closed. Nothing was deleted.'); hubCardPaint(); return true;}
   var low=typeof SRC_MIC_CONF==='number'&&SRC_MIC_CONF>0&&SRC_MIC_CONF<RELHIT_VOICE_FLOOR;
   if(it.intent==='unclear'||(it.intent==='confirm'&&low)){
    if(armed.again)line='I didn\'t hear a clear yes. Nothing was deleted.';
    else{armed.again=true; HUB.armed=armed; line='Nothing is deleted yet. Is that a yes or a no?';}
    hubSay(line); hubCardPaint(); return true;}}
  if(it.intent==='confirm'||it.intent==='decline'){hubAnswer(it.intent,armed); return true;}
  /* a number said to an offer is the yes and the size in one, and only a
     release has a size: said to any other offer it is not an answer */
  else if(it.intent==='count'&&kind0==='ask'){
   if(!/^(?:qr|audio)$/.test(armed.net.intent)){hubCardPaint(); return false;}
   armed.n=it.arg; hubAnswer('confirm',armed); return true;}
  else if(it.intent==='count')line=hubCount(it.arg,armed);
  else if(it.intent==='putback')line=cqJob('del').back(it.arg);
  else{
   HUB.two=!!it.then; var r=cqRun(it); HUB.two=false; if(it.intent==='heaviest'&&r.facts)r=hubHeavyTurn(r.say);
   line=hubAgainSay(it.intent,r.say); kind=r.kind||kind;
   /* two asks: the question is answered first, then the job */
   if(it.then)line=cqRun(it.then).say+' '+line;}
 }catch(e){HUB.armed=null; line='That did not work. Nothing has changed.';}
 if(!line){hubCardPaint(); return false;}
 /* a line the check holds is not said, and a request that was answered with
    nothing said still ran, so the words are still not a turn */
 hubSay(line,kind);
 /* the yes card names what CQ heard, only for a question that is waiting */
 if(HUB.armed&&!HUB.armed.heard)HUB.armed.heard=String(v).trim();
 hubCardPaint();
 return true;}

/* WHAT CAN YOU DO. Three things, named in the order the symbols sit, and a
   pointer to the rest. The words are fixed, so the same vetted line is said
   every time. */
/* WHAT WERE WE ON, and every way of asking for a thread. The symbol's press asks its own way; said or typed
   is the day, their words and one question (hubThrPickup, ui/hubthread.js). name is the thread they named. */
function hubThread(name,it){
 if(HUB.pressing)return hubThrPress();
 return hubThrPickup(hubSetGuess(it)?{guess:true}:name?{name:name}:{other:HUB.other});}
/* asked to lead, or "hello?" into silence: she asks something real */
function hubLeadTurn(how){
 var x=hubThrPickup(how==='hello'?{lead:true,hello:true}:{lead:true,other:HUB.other});
 /* asked whether she is curious, she says so first */
 if(how==='curious'&&x&&x.say){
  var line='I am. '+x.say;
  if(HUB.wire&&HUB.wire.line===x.say)HUB.wire={line:line,wire:'I am. '+HUB.wire.wire};
  if(HUB.about&&HUB.about.line===x.say)HUB.about.line=line;
  if(HUB.set&&HUB.set.line===x.say)HUB.set.line=line;
  x.say=line;}
 return x;}
/* WHAT CQ KNOWS ABOUT THEM (engine/picture.js): what they told it and what was counted, never a guess, then one question */
function hubKnowMe(){
 if(showOnly())return hubExample();
 return picSay(picRead(CURP,{past:srcHistoryAllowed(SRC_HISTORY_GRANT),releases:rcptOf(CURP.id).length}));}
/* the menu only: what she is for is engine/data/seaqself.js, 29 December */
function hubHelp(){return 'I can check your avatar, run a quick release, or start your ritual. Ask for more and I say the rest.';}
/* SHOW ME AROUND opens the first arrival's card again (ui/firstrun.js), from
   any page: the Story page is where its symbols are, so it goes there first.
   A worked example is never shown it, and a card that is already open is not
   opened twice. */
function hubTour(){
 if(typeof showOnly==='function'&&showOnly())return 'The tour is on your own profile.';
 if(typeof tutOpen!=='function')return '';
 if(S.tab!==TABREAL(TAB.STORY))setTab(TAB.STORY);
 return tutOpen(true)?'Here is the tour.':'That did not open. Nothing has changed.';}
function hubMore(){return 'I can also open any page, like your body or your field, say your CQ, DQ, points or lowest laws, name what is heaviest, say what changed, read your releases, make an affirmation, teach you from the wisdom school, run an audiobook, hear a story, or delete one.';}
/* GO BACK TO CQ. setTab is the whole of it: the conversation (SRC_CHAT), the
   open entry (ST_TEXT) and the draft live in their own globals and are not
   cleared by a tab change, so the thread is whole on the way back. */
function hubBack(){
 if(S.tab===TABREAL(TAB.STORY))return 'I\'m here.';
 setTab(TAB.STORY);
 return S.tab===TABREAL(TAB.STORY)?'I\'m here.':'That did not open. Nothing has changed.';}
/* ONE TRUE THING, 31 December (engine/fullread.js): the top rung first, one
   short thing a turn, one rung down each time they ask. HUB.read holds the
   rung last said, for one turn, the way a menu stands for one */
function hubReadOn(){return !!(HUB.read&&CURP&&HUB.read.pid===CURP.id&&Date.now()-HUB.read.t<HUB_ARM_MS);}
function hubReadFrom(at){
 if(showOnly())return hubExample();
 var x=fullNext(fullRead(CURP,{r:computeSeen(),past:srcPastOn()}),at);
 HUB.read=x.more?{pid:CURP.id,at:x.at,t:Date.now()}:null;
 return x.say;}
function hubReadMe(){return hubReadFrom(-1);}
function hubReadNext(){return hubReadFrom(HUB.readWas?HUB.readWas.at:-1);}
/* their yes or no is heard and kept nowhere, and the place in the read holds */
function hubReadFit(a){
 /* a no just moves on: nothing is remembered, so nothing is promised */
 if(a!=='yes')return 'Okay. '+hubReadNext();
 if(HUB.readWas)HUB.read={pid:CURP.id,at:HUB.readWas.at,t:Date.now()};
 return 'Okay. Say show me more and I go one step down.';}
cqPlug({id:'cq',read:{readme:hubReadMe,readnext:hubReadNext,readfit:hubReadFit}});
/* THE HANDS OF THE CARDS, 24 December (engine/cqplug.js, CQ design D1). The
   words are plugged in by engine/hubintent.js; this is what answers each. */
cqPlug({id:'release',job:{
 qr:{find:hubStoryText,preview:function(hint,it){return hubQuick(hint,false,it.n,it.pick,it.asked,it.named);},run:hubBegin},
 audio:{find:hubStoryText,preview:function(hint,it){return hubQuick(hint,true,it.n,it.pick,it.asked,it.named);},run:hubBeginAudio},
 offer:{run:function(a){return hubQuick('',false,undefined,a.ids,false,true);}},
 gripq:{staged:function(){return true;},run:function(a){return hubGripSize(a.thing);}},
 grip:{staged:function(a){return !!(RUN.open&&RUN.id===a.id&&RUN.phase==='welcome');},run:hubGripBegin}},
 read:{grip:hubGrip}});
cqPlug({id:'avatar',read:{avatar:hubSetAvatar}});
cqPlug({id:'cq',job:{toyou:{run:hubToYou,no:'Okay. We\u2019ll stay on the example.'}}});
cqPlug({id:'record',read:{sabs:hubSabs,surgdeep:hubSurgDeep,surgtone:hubSurgTone,surgfit:hubSurgFit,lawsay:hubLawSay,lawwhat:hubLawWhat,lawfrom:hubLawFrom,heaviest:hubHeaviest,laws:hubLaws,changed:hubChanged,cq:hubCq,dq:hubDq,doing:hubDoing,morning:hubMorning}});
cqPlug({id:'stack',read:{archetype:hubArchetype,sun:hubSun,stack:hubStack}});
cqPlug({id:'progress',read:{points:hubPoints,achieved:hubAchieved}});
cqPlug({id:'pages',read:{show:hubShow,back:hubBack}});
cqPlug({id:'cq',read:{knowme:hubKnowMe,more:hubMore,tour:hubTour,thread:hubThread,lead:hubLeadTurn,
 setnum:function(){return 'I can\'t set a number by voice. Your answers in the Intake set it. Nothing has changed.';},
 remind:function(){return 'I can\'t set a reminder from here. Nothing is set.';},help:function(){HUB.helped={at:Date.now()}; return hubHelp();}}});
cqPlug({id:'ritual',read:{ritual:hubSetRitual}});
/* it says nothing: the words go on to the model as his turn, with the aim set */
cqPlug({id:'deeper',read:{deeper:function(){SRC_DEEP=srcDeepAim(); return '';}}});
cqPlug({id:'receipts',read:{releases:hubReleases,follow:hubFollow}});
cqPlug({id:'wisdom',read:{know:function(topic){
 var k=hubKnow(topic); return typeof k==='string'?k:{say:'From the wisdom school. '+k.card,kind:'define'};}}});
cqPlug({id:'affirmation',job:{aff:{preview:hubAffirm,run:hubAffKeep,no:'Okay. Nothing saved.'}}});
cqPlug({id:'story',read:{story:hubStoryOpen,storyback:hubStoryBack},job:{story:{preview:hubStoryEnd,run:hubStoryKeep,no:function(a){return a.auto?'Okay. I won\'t ask again. Your words are still here.':a.held?'Okay. Not kept yet. Your words are still here.':'Okay. Nothing saved.';}},keep:{preview:hubKeep,run:hubStoryKeep}}});
/* A CAN DO SYMBOL IS A SENTENCE. The words are the ones the matcher is held to
   in tests/hubintent.js, so the press is the intent and not a copy of it. A
   story being told keeps every word it hears, so a press is ignored there. */
var HUB_TAP={avatar:'how is my avatar',release:'quick release',ritual:'start my ritual',thread:'where were we'};
/* A PRESS PROMPTS CQ AND CHANGES NOTHING ON THE PAGE, 25 December, his words: "when I press these buttons at
   the bottom, I don't want my screen morphing. I don't want CQ moving. ... Why if I press these buttons, a text
   field shows up? They should prompt CQ. That's it." A press used to open the typing line, echo "how is my
   avatar" as if the person had typed it, list the answer, put the same question on a card under that, and
   shrink the circle from 513 to 276 pixels to make room. HUB.pressing keeps the press out of the talk on
   screen. HUB.hush keeps the yes card off while the question the press asked is being answered aloud. It is
   never taken off by another press, only by the person opening or using the typing line, or saying
   something when nothing is waiting. */
function hubTap(k){
 if(HUB.story||!HUB_TAP[k]||typeof hubTry!=='function')return false;
 /* not set up, the press asks before anything starts (ui/fivebuttons.js) */
 if(typeof fvPress==='function'&&fvPress(k))return true;
 HUB.pressing=true; HUB.hush=true;
 try{return hubTry(HUB_TAP[k]);}finally{HUB.pressing=false; hubCardPaint();}}
/* SHE ASKED, SO SHE LISTENS, 25 December. A press asked a question and there was nowhere to answer it but
   Talk. The microphone opens the way Talk opens it, once her question has played, and only where the
   browser has ALREADY granted it: a press of a symbol never raises a permission prompt. Talk shows it,
   and one tap on Talk stops it. */
function hubListen(n){
 var P=typeof navigator!=='undefined'&&navigator.permissions;
 if(!P||typeof P.query!=='function'||!(window.SpeechRecognition||window.webkitSpeechRecognition||earsCan()))return;
 var pid=CURP&&CURP.id, q;
 try{q=P.query({name:'microphone'});}catch(e){return;}
 Promise.resolve(q).then(function(s){
  if(!s||s.state!=='granted')return;
  /* after the same tail a recording waits out, so her own last word is not taken for theirs */
  setTimeout(function(){
   if(n!==HUB.sayN||!CURP||CURP.id!==pid||ST_WANT_LISTEN||ST_LISTEN||S.tab!==TABREAL(TAB.STORY)||stSafe()||document.hidden)return;
   stMic(true);},SRC_TAIL_MS);
 },function(){});}
/* ONE WHOLE LINE, ASKED. True when it was a request and CQ took it. The answer
   is one to read, 25 December: it was said to a screen reader and drawn
   nowhere here, so "how is my avatar" typed in the Journal emptied the box and
   showed nothing (hubReplyHtml puts the talk and the yes card under the box). */
function hubTypedAsk(v){
 v=String(v==null?'':v).trim();
 if(!v||HUB.story||(typeof srcSafe==='function'&&srcSafe(v)))return false;
 HUB.hush=false;
 /* a telling typed over the offer to switch drops the offer */
 if(HUB.armed&&HUB.armed.kind==='toyou'&&hubSetTold(v))HUB.armed=null;
 /* a choice typed is the choice pressed (ui/fivebuttons.js) */
 if(typeof fvTyped==='function'&&fvTyped(v))return true;
 /* typed while a setup waits, or asking for quiet, is answered here and never filed as a story */
 if(((typeof hubSetOpen==='function'&&CURP&&hubSetOpen(HUB.armed))||(typeof hubSetHush==='function'&&hubSetHush(v)==='hush'))&&hubTry(v))return true;
 var meant=hubThreadMeant(v)&&!!hubThrFresh();
 var k=HUB.armed&&HUB.armed.kind, live=hubStaged(HUB.armed);
 if(!(typeof scWants==='function'&&scWants(v))&&!(typeof sxWord==='function'&&sxWord(v))&&!cqNameWants(v)&&!meant&&!(k==='welcome'&&cqWelcomeMeans(v))&&k!=='which'&&k!=='set'&&k!=='five'&&k!=='painq'&&!HUB.set&&!hubPair(v)&&!hubIntent(v,{topic:hubOnTopic(),surg:hubSurgOn(),staged:live&&k!=='del'&&k!=='count',counting:live&&k==='count',deleting:k==='del',gone:hubDelHeld(''),helped:!!HUB.helped,reading:hubReadOn(),self:HUB.self||'',running:hubRunning(),offered:k==='offer',ritOn:ritsayHears(),ritSaid:ritsaySaid(),underway:hubThrUnder()}))return false;
 var was=typeof TALKR!=='undefined'&&TALKR.hand; if(typeof TALKR!=='undefined'&&!ST_WANT_LISTEN)TALKR.hand=true;
 if(hubTry(v))return true;
 if(typeof TALKR!=='undefined')TALKR.hand=was;
 return false;}
/* THE TYPED DOOR FOR THE JOURNAL'S OWN BOX (forced open when there is no
   microphone). Only a whole entry that is a request is taken, and only when
   no story is being told, so a sentence about a release stays a sentence. A
   safety sentence is the door's and is never taken here. */
function hubTypedBox(){
 /* a grip only said, committed on the journal's box, is the person's entry and is filed: only a request is taken */
 var grip=gripRead(typeof ST_TEXT==='string'?ST_TEXT:'');
 if(grip&&grip.how==='say')return false;
 if(!hubTypedAsk(typeof ST_TEXT==='string'?ST_TEXT:''))return false;
 var ta=document.getElementById('sttext');
 if(ta){ta.value=''; if(typeof ta.oninput==='function')ta.oninput();} else ST_TEXT='';
 return true;}
/* THE ONE LINE FIELD. Open or shut is HUB.typing; the draft survives the
   page's repaints in HUB.draft and focus is given back after one (stRender
   calls hubLineRestore), because stRender rewrites the whole column. */
function hubEsc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
/* leaving the screen or the person shuts the typing line and clears it */
function hubLeave(){HUB.typing=false; HUB.focus=false; HUB.draft='';}
function hubReplyHtml(){
 return (typeof talkrHtml==='function'?talkrHtml():'')
  +'<div class="st-hcard" id="hubcard" role="group" aria-label="SeaQ heard you" hidden></div>';}
function hubLineHtml(){
 if(HUB.typing&&HUB.typePid!==(CURP&&CURP.id))hubLeave();
 /* on CQ's screen there is no card and no talk to draw: only what the keyboard opened, hung under the
    symbols so nothing above it moves */
 if(typeof cqBare==='function'&&cqBare())return '<div class="st-tbox">'+(HUB.typing?hubFieldHtml()+talkrHtml():'')+'</div>';
 return hubReplyHtml()+(HUB.typing?hubFieldHtml():'');}
function hubFieldHtml(){
 return ('<div class="st-hline"><input type="text" id="hubline" autocomplete="off" enterkeyhint="send" aria-label="Type to SeaQ" value="'+hubEsc(HUB.draft)+'">'
   +'<button type="button" class="st-qrl-btn" id="hubsend" aria-label="Send to SeaQ"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></div>');}
function hubLineRestore(){
 /* the journal's own line gets CQ's answer and its yes and no above it */
 var j=document.getElementById('j3line');
 if(j&&!STV.crisis&&!document.getElementById('hubcard'))j.closest('.j3-in').insertAdjacentHTML('beforebegin',hubReplyHtml());
 if(typeof talkrPaint==='function')talkrPaint();
 hubCardPaint();
 if(!HUB.typing||!HUB.focus)return;
 var el=document.getElementById('hubline'); if(!el)return;
 el.focus(); try{el.setSelectionRange(el.value.length,el.value.length);}catch(e){}}
function hubLineSend(){
 var el=document.getElementById('hubline'), v=String(el?el.value:HUB.draft).trim();
 if(!v||typeof srcChatSend!=='function')return false;
 HUB.hush=false; HUB.draft=''; if(el)el.value='';
 /* srcChatSend asks hubTry first and takes anything else as the next turn of
    the talk, the same two steps a spoken sentence takes */
 SRC_CDRAFT=v; var r=srcChatSend();
 el=document.getElementById('hubline'); if(el)el.focus();
 return r;}
/* THE YES CARD: what CQ heard, quoted, and a ring yes and no. It exists only
   while a question is waiting (hubStaged), is repainted by every step that
   arms or clears one, and takes itself down when the 90 seconds are up. */
var HUB_CARD_T=0;
function hubYesNo(){
 return '<button type="button" class="st-qrl-btn" id="hubyes" aria-label="Yes"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>'+hubNo();}
function hubNo(){
 return '<button type="button" class="st-qrl-btn" id="hubno" aria-label="No"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';}
/* HOW LONG IS NOT A YES OR A NO, 25 December: the tick only asked it again.
   The cross stays, because a person who presses has to be able to press no. */
function hubSizes(){
 return '<span class="st-hsz">'+CQ_SIZES.map(function(n){var m=qpgMin(n);
  return '<button type="button" class="st-qrl-btn hubsz" data-n="'+n+'" aria-label="Up to '+m+(m===1?' minute, ':' minutes, ')+n+' lines"><span aria-hidden="true">'+m+'<small>min</small></span></button>';}).join('')+hubNo()+'</span>';}
function hubCardPaint(){
 var c=typeof document!=='undefined'&&document.getElementById('hubcard');
 /* CQ's own screen draws no card; with the companion on, a tap she offered and the note's yes go under it */
 if(!c&&typeof friendOn==='function'&&friendOn()&&cqBare()){var box=document.querySelector('#stflow .st-tbox');
  if(box){box.insertAdjacentHTML('beforeend','<div class="st-hcard" id="hubcard" role="group" aria-label="SeaQ offers" hidden></div>'); c=box.lastChild;}}
 if(!c)return;
 var friendAskOn=typeof friendAskShows==='function'&&friendAskShows();
 if(typeof seaqBefore==='function')seaqBefore();
 c.classList.remove('st-hnote');
 if(friendAskOn&&!HUB.armed&&!HUB.hush){c.style.visibility=''; c.classList.remove('st-hsize'); c.hidden=false;
  c.classList.add('st-hnote'); var st=seaqMay()&&seaqMaskOk();
  c.innerHTML='<span class="st-hheard">'+hubEsc(st?SEAQ_ASK:FRIEND_ASK)+'</span><button type="button" class="st-qrl-btn" id="friendyes">'+(st?'Okay':'Yes')+'</button><button type="button" class="st-qrl-btn" id="friendno">Not now</button>'; return;}
 /* under a press the card is neither drawn nor taken away: one already standing keeps its room, unseen, so
    nothing under or over it moves */
 if(typeof cqBare==='function'&&cqBare()&&!HUB.tap&&!friendAskOn){clearTimeout(HUB_CARD_T); clearTimeout(HUB_SET_T); c.hidden=true; c.innerHTML=''; return;}
 c.style.visibility=HUB.hush?'hidden':'';
 if(HUB.hush){clearTimeout(HUB_CARD_T); clearTimeout(HUB_SET_T); return;}
 var a=HUB.armed, on=!!(a&&a.heard&&!a.nocard&&hubStaged(a));
 if(hubSetCard(c))return;
 clearTimeout(HUB_CARD_T);
 /* what she named, to press (ui/srcfriend.js) */
 if(!on&&HUB.tap&&CURP&&HUB.tap.pid===CURP.id){
  c.innerHTML='<button type="button" class="st-qrl-btn" id="hubyes">'+hubEsc(HUB.tap.label)+'</button>'+(HUB.tap.kind==='ask'&&friendOn()?'<button type="button" class="st-qrl-btn" id="hubno">Not now</button>':''); c.classList.remove('st-hsize'); c.hidden=false; return;}
 if(!on){c.hidden=true; c.innerHTML=''; return;}
 var h=a.heard.length>80?a.heard.slice(0,79)+'\u2026':a.heard;
 c.innerHTML=(a.kind==='count'?'':'<span class="st-hheard">\u201C'+hubEsc(h)+'\u201D</span>')
  +(a.kind==='count'?hubSizes():hubYesNo());
 c.classList.toggle('st-hsize',a.kind==='count');
 c.hidden=false;
 HUB_CARD_T=setTimeout(hubCardPaint,Math.max(0,HUB_ARM_MS-(Date.now()-a.at))+50);}
function hubCardPress(intent){
 var a=HUB.armed;
 if((!a||!hubStaged(a))&&HUB.tap&&intent==='confirm'){a=HUB.tap; HUB.tap=null; HUB.ask=a.label; hubAnswer(intent,a); hubCardPaint(); return true;}
 if(!a||!hubStaged(a))return false;
 HUB.armed=null; HUB.ask=intent==='confirm'?'Yes.':'No.'; hubAnswer(intent,a); return true;}
function hubSizePress(n){
 var a=HUB.armed; if(!a||a.kind!=='count'||!hubStaged(a)){hubCardPaint(); return false;}
 var m=qpgMin(n); HUB.armed=null; HUB.ask=m+(m===1?' minute':' minutes');
 hubSay(hubCount(n,a)); if(HUB.armed&&!HUB.armed.heard)HUB.armed.heard=m+(m===1?' minute':' minutes'); hubCardPaint(); return true;}
/* NOTHING REMEMBERED OPENS A TALK, his ruling, and 27 December on "You were telling me this. Keep it?": "I was telling
   you what about what?" That line is gone. Words a reload brought back stay where they are, silent, and are not sent
   as this talk unless they ask to go back to them (srcTalkText, ui/storyui.js). */
/* CQ OFFERS TO KEEP A STORY BY ITSELF, 26 December. A tester told nine lines and none were kept: the
   only way in was to say "I'm done" and then yes, and nothing said so. So once a real story has gone quiet
   CQ asks, once, aloud. Nothing is kept without the yes. A no is not asked again for that story, and a
   question left unanswered is asked again only after more has been told. The mark is a hash and a length
   in this browser, never their words. */
/* no thank you, and only asked when what "it" is can be named, 27 December */
var HUB_KEEPQ='Shall I keep it?';
var HUB_KEEP_MS=15000, HUB_KEEP_KEY='source.keepasked';
var HUB_K={t:null,at:0,away:false,tried:false};
/* the words that would be kept, when there is enough in them to be a story; '' otherwise */
function hubKeepStory(){
 var t=stSaid().trim(), n=t?t.split(/\s+/).length:0;
 return n>=25||(n>=8&&(parseStory(t).hits.length||srcSpot(t)))?t:'';}
function hubKeepHash(t){
 var x=String(t).toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,40), h=5381;
 for(var i=0;i<x.length;i++)h=(h*33+x.charCodeAt(i))>>>0;
 return h;}
function hubKeepAll(){try{return JSON.parse(STORE.get(HUB_KEEP_KEY)||'{}')||{};}catch(e){return {};}}
function hubKeepRec(t){var m=CURP&&hubKeepAll()[CURP.id]; return m&&m.h===hubKeepHash(t)?m:null;}
function hubKeepMark(no){
 var t=stSaid().trim(); if(!CURP||!t)return;
 var all=hubKeepAll(); all[CURP.id]={h:hubKeepHash(t),n:t.length,no:!!no};
 try{STORE.set(HUB_KEEP_KEY,JSON.stringify(all));}catch(e){}}
function hubKeepForget(){
 var all=hubKeepAll(); if(!CURP)return; delete all[CURP.id];
 try{STORE.set(HUB_KEEP_KEY,JSON.stringify(all));}catch(e){}}
function hubKeepNoed(){var m=hubKeepRec(stSaid().trim()); return !!(m&&m.no);}
function hubKeepArm(line,t,held){
 HUB.armed={at:Date.now(),kind:'story',pid:CURP.id,n:ST_TEXT.trim().length,heard:t,held:held,auto:true,nocard:true,wait:(SRC_THR.wait||[]).slice()};
 talkrHub('',line); hubNote(line);}
/* the question to say now, armed, or '' */
function hubKeepDue(){
 if(!CURP||showOnly()||S.tab!==TABREAL(TAB.STORY)||HUB.story||HUB.set||(HUB.armed&&hubStaged(HUB.armed))||hubRunning()||(typeof OB!=='undefined'&&OB.open)
  ||stSafe()||srcSafe(ST_TEXT))return '';
 var t=hubKeepStory(); if(!t)return '';
 /* once, never while they are complaining to her, and never about words a reload brought back */
 var m=hubKeepRec(t), u=srcLatestUserTurn(), rd=u?lucRead(u.t,srcCqLast()).act:'';
 if(m||rd==='complain'||rd==='correct'||(u&&lucAimed(u.t,srcCqLast())))return '';
 var h=STV.held; if(h&&h.pid===CURP.id&&h.t===ST_TEXT)return '';
 var sj=cqSubject(t); if(!sj)return '';
 var line=sj.c.charAt(0).toUpperCase()+sj.c.slice(1)+'. '+HUB_KEEPQ;
 if(!srcLineOk(line,{kind:'reading'}))return '';
 hubKeepMark(false); hubKeepArm(line,t,false);
 return line;}
/* SHE IS ASKED TO PICK, "Ask me a thread.", 27 December: one real thing from their own record, with its day and what it
   was about, offered and never assumed; with nothing on record, the plain opener */
var HUB_THREAD_NONE='What happened today that\u2019s still on your mind?';
var HUB_THREAD={asked:[],wait:null,open:null};
function hubThreadDay(t){
 var d=new Date(t), now=new Date(); if(isNaN(d.getTime()))return '';
 var days=Math.round((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
 if(days<=0)return 'Earlier today';
 if(days===1)return 'Yesterday';
 return 'On '+(days<7?d.toLocaleDateString('en-US',{weekday:'long'}):d.toLocaleDateString('en-US',{month:'long',day:'numeric'}));}
/* one word asked back that this talk never said: it is something from their record, named with its day */
function hubAskWord(v){
 var m=/^\s*(?:the )?([a-z][a-z'-]{3,})\s*\?\s*$/i.exec(String(v)); if(!m||!lucCore(m[1]).length)return '';
 var w=m[1].toLowerCase(), rx=new RegExp('\\b'+w.replace(/s$/,'')+'s?\\b','i');
 var here=SRC_CHAT.map(function(r){return r.w==='me'?r.t:r.q||'';}).concat((HUB.log||[]).map(function(x){return (x.line||'')+' '+(x.said||'');})).join(' ');
 if(rx.test(here))return '';
 return srcHistoryEntries().some(function(e){return e&&rx.test(lucStory(e.text));})?hubAskThread(rx):'';}
/* A YES OPENS IT, 27 December, on the live app: "Want to go there?" then "Yes" got "Okay." and nothing. A yes asks one
   thing about that same entry, which is then part of this talk; a no gets another one or the plain opener */
function hubThreadAnswer(v){
 var w=HUB_THREAD.wait, mine=HUB.log.filter(function(r){return !!CURP&&r.pid===CURP.id&&r.line;}), last=mine.length?mine[mine.length-1].line:'';
 var rows=SRC_CHAT.filter(function(r){return r.w==='src'&&r.q&&!r.mp;}), asked=rows.length?rows[rows.length-1].q:'';
 var x=lucNorm(v).replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim(), short=x.split(' ').length<=5;
 var yes=short&&(cqgYes(v)||/^(?:yes|yeah|yep|yup|sure|ok|okay|alright|please|go on|go ahead|let's)\b/.test(x)&&!/\bnot\b/.test(x)), no=short&&/^(?:no|nope|nah|not)\b/.test(x);
 if(/Do you want to tell me about it\?$/.test(asked||last))return yes?'I\u2019m listening. Start wherever you like.':'';
 if(!w||!CURP||w.pid!==CURP.id||last.indexOf(w.line)<0)return '';
 HUB_THREAD.wait=null;
 if(no){var next=hubAskThread(); return 'Okay. '+next;}
 if(!yes)return '';
 HUB_THREAD.open={pid:CURP.id,text:w.text};
 var parts=w.text.split(/[.!?\n]+| and (?=i\b)| but (?=i\b)/i), other='';
 for(var i=0;i<parts.length&&!other;i++){var s=cqSubject(parts[i]); if(s&&/^you \S+/i.test(s.c)&&s.c.toLowerCase()!==w.said.toLowerCase())other=s.c;}
 var q=(other||w.said); q=q.charAt(0).toUpperCase()+q.slice(1)+'. What did you tell yourself?';
 q=srcLineOk(q,{kind:'reading'})?q:'What happened then?';
 if(w.off)HUB.wire={line:q,wire:'What did you tell yourself?'};
 return q;}
function hubAskThread(about){
 var all=srcHistoryEntries();
 for(var i=all.length-1;i>=0&&HUB_THREAD.asked.length<3;i--){
  var e=all[i]; if(!e||!e.text||srcSafe(e.text))continue;
  var parts=lucSentences(lucStory(e.text));
  if(about)parts=[].concat.apply([],parts.map(function(x){return x.split(/ and (?=i\b)/i);})).filter(function(x){return about.test(x);});
  if(about&&!about.test(e.text))continue;
  for(var k=0;k<parts.length;k++){
   /* the person's own part of it. A sentence that opens on somebody else is told by what they themselves did in it,
      never by what the other one felt (1 January, the exam) */
   var sj=[about?parts[k]:parts[k].split(/ (?:and|but) (?=i\b)/i)[0],parts[k]].map(cqSubject).filter(function(x){return x&&/^you \S+/i.test(x.c);})[0]; if(!sj)continue;
   var day=hubThreadDay(e.t), line=day+' you told me '+sj.c.charAt(0).toLowerCase()+sj.c.slice(1)+'. Want to go there?';
   if(day&&(about||HUB_THREAD.asked.indexOf(line)<0)&&srcLineOk(line,{kind:'reading'})){HUB_THREAD.asked.push(line);
    HUB_THREAD.wait={pid:CURP.id,line:line,text:lucStory(e.text),said:sj.c}; return line;}}}
 return HUB_THREAD_NONE;}
/* a question nobody could hear was not asked, unless the line is on screen beside their typing */
function hubKeepUnheard(played,why){
 if(played){hubListen(HUB.sayN); return;}
 if(/^(?:stale|cut|talkedOver)$/.test(why||'')||HUB.typing)return;
 if(HUB.armed&&HUB.armed.auto)HUB.armed=null;
 hubKeepForget(); HUB_K.tried=true;}
/* ONE LOOK A SECOND. Quiet means nothing new told, nothing half typed or half said, and nothing of CQ's on
   its way; a question of CQ's own left hanging is given twice as long. Leaving the page and coming back is
   also an end: the offer is made shortly after they return. Nothing is said before they have pressed or
   typed anything, because a browser plays no voice until then. */
function hubKeepTick(){
 if(typeof STV==='undefined'||!CURP)return;
 var now=Date.now();
 if(document.hidden||S.tab!==TABREAL(TAB.STORY)){HUB_K.away=true; HUB_K.tried=false; return;}
 if(HUB_K.away){HUB_K.away=false; HUB_K.at=Math.min(HUB_K.at,now-HUB_KEEP_MS+2000);}
 if(HUB_K.t!==ST_TEXT){HUB_K.t=ST_TEXT; HUB_K.at=now; HUB_K.tried=false; return;}
 /* half typed is read off the fields that are on the page: a sent line can be left in SRC_CDRAFT after a
    reply that never came, and it would hold the question back for good */
 var cin=document.getElementById('stcin');
 if(SRC_MODEL.pending||SRC_VOICE.el||SRC_VOICE.pendingAbort||ST_LIVE||String(HUB.draft||'').trim()||(cin&&cin.value.trim())){HUB_K.at=now; return;}
 if(HUB_K.tried||(navigator.userActivation&&!navigator.userActivation.hasBeenActive))return;
 var last=HUB.log.filter(function(x){return x.pid===CURP.id;}).slice(-1)[0];
 if(now-HUB_K.at<HUB_KEEP_MS*(last&&/\?$/.test(last.line)?2:1))return;
 var line=hubKeepDue();
 if(line)stSrcSpeak(line,{rest:true,kind:'reading',onEnd:hubKeepUnheard});}
/* MORNING SAYS WHY IT CANNOT RUN, 26 December. It jumped to the Story with its reason in a line nobody
   could see. It is said aloud, and a story that is only waiting to be kept is offered. */
var HUB_MORN_KEEP='Morning reads from a story you keep, and this one isn\'t kept yet. Shall I keep it?';
var HUB_MORN_TELL='Morning reads from a story you keep. Tell me one, and say yes when I ask to keep it.';
function hubMornWhy(){
 var t=CURP&&!showOnly()&&!stSafe()&&!srcSafe(ST_TEXT)?hubKeepStory():'', ask=!!t&&!hubKeepNoed(), line=ask?HUB_MORN_KEEP:HUB_MORN_TELL;
 if(!srcLineOk(line,{kind:'reading'}))return '';
 if(ask){hubKeepMark(false); hubKeepArm(line,t,false);} else {talkrHub('',line); hubNote(line);}
 stSrcSpeak(line,{rest:true,kind:'reading'});
 return line;}
/* ONE DELEGATED SET OF LISTENERS, the shape the launcher uses: every control
   here is rebuilt on each stRender, so nothing is bound to the node. */
var CQ_KEEP='#fvband,#stcant,#strtalk,#stkey,#stuni,#sthello,#stlivecap,.st-qrl,.st-tbox,.rvp,.sq-ring';
function hubCss(){
 if(typeof document==='undefined'||document.getElementById('hub-css'))return;
 var st=document.createElement('style'); st.id='hub-css';
 st.textContent=[
  '.st-rkey{position:absolute;top:38px;left:26px;z-index:3;box-sizing:border-box;width:52px;height:52px;min-width:var(--tap);min-height:var(--tap);',
  ' padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;cursor:pointer;background:#fff;color:#6F675F;border:1px solid #D3CFCA;',
  ' transition:color var(--t-element) var(--ease-out),border-color var(--t-element) var(--ease-out)}',
  '.st-rkey:hover,.st-rkey[aria-expanded="true"]{border-color:#B9B4AD;color:var(--ink)}',
  '.st-rkey:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.st-qrl{gap:16px;position:relative}',
  /* THE ONE GATE ON CQ'S SCREEN, 25 December: everything under #story is gone unless it is on this list or
     holds something on it, so a new row, card or line is hidden the day it is written and has to be let
     in by name. The door to help and the safety line stand the gate down and draw as they always did. */
  '#story:has(>#stflow.cq-bare):not(:has(#stsafe,.st-crisis)) :not(:is('+CQ_KEEP+'),:is('+CQ_KEEP+') *,:has('+CQ_KEEP+')){display:none!important}',
  '.st-tbox #hubcard:not([hidden]){position:absolute;bottom:var(--cq-row,66px);left:0;right:0;justify-content:center;margin:0 auto}',
  '.st-tbox{position:relative;height:0;width:min(560px,calc(100% - 32px));margin:0 auto;align-self:center;z-index:4}',
  /* hung upward, over the gap under the circle: the page ends a few lines below the symbols */
  '.st-tbox .st-hline{position:absolute;bottom:var(--cq-row,66px);left:0;right:0;width:auto;margin:0 auto}',
  '.st-tbox .cq-read{position:absolute;bottom:calc(var(--cq-row,66px) + var(--tap) + 8px);left:0;right:0;width:auto;max-height:72px;margin:0 auto;background:var(--bg,#fff)}',
  /* with the safety line up, its card stands in the gap the box hangs into: the box takes its own room */
  '#story:has(#stsafe) .st-tbox{height:auto;margin-top:12px}',
  '#story:has(#stsafe) .st-tbox :is(.st-hline,.cq-read){position:static;margin:8px auto 0}',
  /* and a phone's reveal card: the box hangs above its anchor, which is inside the card's place, so it stands in line under it */
  /* on a phone the typed line and the reply lay across the foot of the wheel, a white strip
     through the circle on every reply (walk fault 7). They hang below the symbols, and the
     box keeps no height, so the circle does not move */
  '@media(max-width:600px){#story:has(.st-hline):not(:has(#stsafe,.rvp)) .st-tbox{--cq-row:-132px}}',
  '#story:has(.rvp) .st-tbox{height:auto;margin-top:12px;display:flex;flex-direction:column}',
  '#story:has(.rvp) .st-tbox .cq-read{order:-1}',
  '#story:has(.rvp) .st-tbox :is(.st-hline,.cq-read){position:static;margin:8px auto 0}',
  '.st-cant{position:absolute;top:96px;right:26px;z-index:4;width:52px;height:52px;border:0;background:none;padding:0;color:#B4642C;cursor:pointer;display:flex;align-items:center;justify-content:center}',
  '.st-cant span{position:absolute;right:100%;top:50%;transform:translateY(-50%);width:max-content;max-width:240px;font-size:14px;color:var(--ink);background:var(--bg,#fff);padding:6px 10px;opacity:0;pointer-events:none}',
  '.st-cant:is(:hover,:focus,:focus-visible) span{opacity:1}',
  '.st-rtalk.mute::after{content:"";position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%;border:2px solid #B4642C}',
  '.st-hline,.st-hcard{display:flex;align-items:center;justify-content:center;gap:12px;margin:18px auto 0;width:min(440px,calc(100% - 32px))}',
  '.st-hcard[hidden]{display:none}',
  /* what they are agreeing to is read whole, never cut short */
  /* the page it stands on goes above the ring while it is there, or the ring takes the press */
  '#story:has(#hubcard.st-hnote:not([hidden])){z-index:6!important}','.st-hcard.st-hnote{flex-wrap:wrap;box-sizing:border-box;padding:12px;background:var(--panel,var(--bg));border-radius:16px}',
  '.st-hnote .st-hheard{flex:1 1 100%;white-space:normal;overflow:visible}',
  /* five and the cross in a row at 390, each its full 52, with even space */
  '.st-hcard .st-qrl-btn{flex:0 0 auto}',
  '.st-hsz{display:flex;justify-content:center;gap:10px;max-width:100%}',
  '.st-hsz .hubsz{flex:0 0 auto;padding:0;font:inherit;font-size:16px;line-height:1}','.st-hsz .hubsz span{display:flex;flex-direction:column;align-items:center;gap:2px}','.st-hsz small{font-size:12px}',
  /* the id, because the page's own input rule paints a grey fill that read as a pressed slab beside the ring symbols */
  '.st-hline #hubline{flex:1 1 auto;min-width:0;box-sizing:border-box;height:var(--tap);padding:0 18px;border-radius:999px;border:1px solid var(--edge-2);background:transparent;box-shadow:none;color:var(--ink);font:inherit}',
  '.st-hline #hubline:focus,.st-hline #hubline:focus-visible{border-color:var(--ink);outline:none}',
  '.st-hheard{flex:1 1 auto;min-width:0;text-align:center;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
 ].join('\n');
 document.head.appendChild(st);}
if(typeof document!=='undefined'){
 hubCss();
 addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('#stkey,#hubsend,#stcd-avatar,#stcd-ritual,#stcd-thread,#hubyes,#hubno,#friendyes,#friendno,.hubsz'):null; if(!b)return;
  e.preventDefault();
  if(b.id==='stkey'){HUB.hush=false; HUB.typing=!HUB.typing; HUB.focus=HUB.typing; HUB.draft=''; HUB.typePid=CURP&&CURP.id; HUB.from=typeof TALKR!=='undefined'?(talkrSync(),TALKR.rows.length):0; if(typeof stRender==='function')stRender(); if(!HUB.typing)HUB.focus=false; return;}
  if(b.id==='hubsend'){hubLineSend(); return;}
  if(b.classList.contains('hubsz')){hubSizePress(+b.getAttribute('data-n')); return;}
  if(b.id==='friendyes'||b.id==='friendno'){friendAnswer(b.id==='friendyes'); return;}
  if(b.id==='hubyes'){hubCardPress('confirm'); return;}
  if(b.id==='hubno'){hubCardPress('decline'); return;}
  hubTap(b.id.slice(5));});
 setInterval(hubKeepTick,1000);
 addEventListener('input',function(e){if(e.target&&e.target.id==='hubline')HUB.draft=e.target.value;});
 addEventListener('focusin',function(e){if(e.target&&e.target.id==='hubline')HUB.focus=true;});
 addEventListener('keydown',function(e){
  if(!e.target||e.target.id!=='hubline')return;
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault(); hubLineSend();}
  else if(e.key==='Escape'){HUB.typing=false; HUB.focus=false; if(typeof stRender==='function')stRender(); var k=document.getElementById('stkey'); if(k)k.focus();}});}
