/* ============================================================
   THE HUB, 22 December. CQ on the Story dashboard runs the product, and CQ
   never acts by itself: engine/hubintent.js says what a person's words ask
   for from a fixed list, this file runs the one action that intent names
   with the app's own functions, and CQ speaks a short canned line about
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

   Every line is passed through srcLineOk before it is shown or spoken, the
   same door every spoken line passes, and a failed action says what did not
   happen instead of claiming it did.
   ============================================================ */
var HUB={armed:null,done:null,story:null};
var HUB_STORY_MS=600000;
var HUB_ARM_MS=90000;
var HUB_TAB={body:'ENERGY',field:'FIELD',compass:'COMPASS',ritual:'RITUAL',avatar:'INTAKE',summary:'SUMMARY',
 story:'STORY',imprints:'IMPRINTS',masks:'MASKS'};
function hubSay(line,kind){
 line=String(line||'').trim(); if(!line)return false;
 kind=kind||'reading';
 /* a held line does not undo the action, so something fixed is always said */
 if(typeof srcLineOk==='function'&&!srcLineOk(line,{kind:kind}))line='Done.';
 status(line);
 /* the speaker vets by its own kind, so a card or a definition keeps the kind
    it was checked as and is not read again as a reading */
 if(typeof stSrcSpeak==='function')stSrcSpeak(line,{kind:kind,quiet:true});
 return true;}
/* the release on screen is the one CQ named, still waiting for its Begin */
function hubStaged(a){
 if(!a||Date.now()-a.at>HUB_ARM_MS)return false;
 /* a line or a story waiting for its yes is the same record, the same words */
 if(a.kind==='aff')return !!CURP&&CURP.id===a.pid&&!showOnly();
 if(a.kind==='story')return !!CURP&&CURP.id===a.pid&&!showOnly()&&String(typeof ST_TEXT==='string'?ST_TEXT:'').trim().length===a.n;
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 return !!q&&!q.going&&(q.ids||[]).join(',')===a.key;}
/* the addresses by name, the way a person would say them. A name carries its
   seat in brackets on some addresses ("Self-judgment (solar)"), which is a
   label and not a word anyone says. Past three the line says how many, so
   the thing named is still exact without reading out a list. */
var HUB_NUM=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
function hubNames(ids,lead){
 var nm=(ids||[]).map(function(i){return BY[i]&&String(BY[i].k||'').replace(/\s*\([^)]*\)/g,'');});
 if(nm.length<=3)return hubJoin(nm);
 return (HUB_NUM[nm.length]||String(nm.length))+' patterns, '+(lead||'starting with')+' '+hubJoin(nm.slice(0,3));}
/* the entry the words point at: the open box first, then the saved entries
   newest first, the first whose text holds one of the hint's content words
   AND names a feeling Quick Release can use. Falls back to the hint itself,
   which is right when it is a feeling ("my anger"). Empty when neither. */
function hubStoryText(hint){
 var words=hubWords(hint); if(!words.length)return '';
 var rows=[typeof ST_TEXT==='string'?ST_TEXT:''];
 ((CURP&&CURP.story&&CURP.story.entries)||[]).slice().reverse().forEach(function(e){rows.push(e&&e.text);});
 var rx=new RegExp('\\b(?:'+words.map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}).join('|')+')\\b','i');
 for(var i=0;i<rows.length;i++){
  var t=String(rows[i]||''); if(!t||!rx.test(t))continue;
  if(qrFoundFromText(t).length)return t;}
 return qrFoundFromText(hint).length?hint:'';}
function hubQuick(hint,audio){
 if(typeof QUICK_RELEASE_ENABLED!=='undefined'&&!QUICK_RELEASE_ENABLED)return 'Quick release is not available yet.';
 /* AN AUDIOBOOK THE VOICE CANNOT PLAY IS NOT STAGED. Said now, before the
    person has said yes to something that could not run */
 if(audio&&!(typeof relVoiceCan==='function'&&relVoiceCan()))return 'Voice is down, so I can not read it aloud. Nothing has changed.';
 var text=hint?hubStoryText(hint):'release';
 if(!text)return 'Which story?';
 qpgRun(text,null,null);
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'That did not open. Nothing has changed.';
 if(showOnly())return 'This is a worked example. I can show you the screen, but nothing runs.';
 HUB.armed={at:Date.now(),key:(q.ids||[]).join(','),kind:audio?'audio':'qr'};
 var n=hubNames(q.ids);
 if(audio)return 'I\'ll read, you repeat. '+(hint?'':'You named nothing, so I took your heaviest. ')+'That\'s '+n+'. Your own words stay on the screen. Start?';
 return (hint?'':'You named nothing, so I took your heaviest. ')+'That\'s '+n+'. Start?';}
function hubBegin(){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'Nothing is waiting to start.';
 return relNavClick('relqrgo')?'Starting.':'Begin is not ready. Nothing has started.';}
/* THE AUDIOBOOK'S YES. Voice is a preference the person's own button writes
   (relAudioSet), so it is turned on here and only here, on the yes, and the
   release is then started by the same press every other yes uses. The mode is
   decided at that press and never after (qrGo), so a voice that did not come
   on is a refusal and not a silent text run. */
function hubBeginAudio(){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'Nothing is waiting to start.';
 if(!(typeof relVoiceCan==='function'&&relVoiceCan()))return 'Voice is down, so I can not read it aloud. Nothing has started.';
 if(typeof relVoiceWanted==='function'&&!relVoiceWanted())relAudioSet('voice',true);
 if(!(typeof relVoiceOn==='function'&&relVoiceOn()))return 'Voice is down, so I can not read it aloud. Nothing has started.';
 return relNavClick('relqrgo')?'Starting.':'Begin is not ready. Nothing has started.';}
function hubAvatar(){
 var q=typeof avQueueAll==='function'?avQueueAll():[];
 if(!q.length)return 'The avatar has nothing queued to release yet.';
 /* THE AVATAR IS SPOKEN OF IN THE THIRD PERSON, ruled 22 December: CQ says
    the avatar, never your avatar, and the reason it gives is the avatar's.
    avWhySay's own words are in the second person for the page, so they are
    turned here and nowhere else. */
 var n=q[0], why=avWhySay(avWhyNow(n))
  .replace(/^First, because (.)/,function(m,c){return 'That is because '+c;})
  .replace(/\byou tagged\b/,'it was tagged').replace(/\byour avatar\b/g,'the avatar').replace(/\bwho you are releasing\b/,'the person being released');
 return 'The avatar is releasing '+String(n.k).toLowerCase()+' first. '+why;}
function hubHeaviest(){
 var r=computeSeen(); if(!r||r.unread)return 'Nothing has been entered yet, so nothing is heavy.';
 var top=Object.keys(BY).map(function(k){return BY[k];}).filter(function(n){return n&&n.cf&&n.sq>0;})
  .sort(function(a,b){return b.sq-a.sq;})[0];
 if(!top)return 'Nothing on this record is carrying charge right now.';
 var a=hubJoin(String(top.a||'').split(/,\s*/)).replace(/,/g,'');
 return 'Your heaviest is '+String(top.k).toLowerCase()+(a?'. It is about '+a+'.':'.');}
function hubChanged(){
 var res=null; try{res=dlyLive(CURP,Date.now(),computeSeen());}catch(e){res=null;}
 var st=(res&&res.st)||[];
 var one=st.filter(function(s){return s.k==='changing';})[0]||st.filter(function(s){return s.k==='showing';})[0]||st[0];
 if(!one||!one.text)return 'Nothing has moved yet that I can point to.';
 return one.text;}
function hubShow(name){
 var k=HUB_TAB[name], t=k&&TAB[k];
 if(t===undefined)return 'I can not open that one. Nothing has changed.';
 setTab(t);
 return S.tab===TABREAL(t)?'Here.':'That did not open. Nothing has changed.';}
/* ASKING FOR THE RITUAL READS TODAY'S PRACTICE AND DOES NOT MOVE THE PAGE;
   only "show my ritual" moves (the show intent). Nothing here logs a day:
   ritLog toggles, so a second ask would erase the first. */
function hubRitual(){
 var plans=typeof ritPlans==='function'?ritPlans():[], today=pracDay(Date.now());
 var due=plans.filter(function(p){return ritDue(p,today);});
 if(!plans.length)return 'You have no ritual yet.';
 if(!due.length)return 'Nothing is due today.';
 var s=due[0].steps&&due[0].steps[0], k=s&&typeof s==='object'?s.k:s;
 var p=PRACTICE.filter(function(x){return x.k===k;})[0];
 return p?'Today is '+p.nm+'.':'Something is due today.';}
/* THE NAME OF A WORKED EXAMPLE, for the line that says whose record it is */
function hubExName(){return (CURP&&CURP.name)||'this example';}
function hubExample(){return 'That\'s '+hubExName()+'\'s record. Switch to yours first.';}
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
/* WHAT ARE MY RELEASES. The receipt ledger is the record of a release that
   ran (engine/capture.js), so it is read and nothing is written. An undone
   receipt is left out by rcptOf. The words of the story are never in a
   receipt and are never said. */
function hubReleases(){
 if(showOnly())return 'That\'s '+hubExName()+'\'s record. Nothing\'s waiting.';
 var L=typeof rcptRead==='function'?rcptRead():{ok:false};
 if(!L.ok)return 'I can not read your releases right now. Nothing has changed.';
 var rows=rcptOf(CURP.id,false).filter(function(r){return r&&r.t;}).sort(function(a,b){return Date.parse(a.t)-Date.parse(b.t);});
 if(!rows.length){
  /* a record can hold judged releases from before receipts were kept */
  var h=typeof relHitCount==='function'?relHitCount(CURP):null;
  return h&&h.sessions>0?'You have let some patterns go, but I have no receipt to name them from.':'Nothing\'s waiting.';}
 var now=Date.now();
 var say=function(r){return hubNames(r.addr,'led by')+', '+hubWhen(r.t,now)+(r.halted?', stopped early':'');};
 var last=rows[rows.length-1], prev=rows[rows.length-2];
 return 'Your last release was '+say(last)+'.'+(prev?' Before that, '+say(prev)+'.':'');}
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
function hubHeaviestFeeling(){
 try{
  var r=computeSeen(); if(!r||r.unread)return '';
  var top=Object.keys(BY).map(function(k){return BY[k];}).filter(function(n){return n&&n.cf&&n.sq>0;})
   .sort(function(a,b){return b.sq-a.sq;})[0];
  return top?String(top.cf):'';
 }catch(e){return '';}}
function hubKnow(topic){
 var picks=[];
 if(topic){
  var c=typeof kbxFind==='function'?kbxFind(topic):null, e=c&&kbxLaw(c);
  if(!e)return 'I can not find that in the wisdom school. Nothing has changed.';
  picks.push(e);}
 else{
  var f=hubHeaviestFeeling().toLowerCase();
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
 var top=null;
 try{var r=computeSeen(); if(r&&!r.unread)top=Object.keys(BY).map(function(k){return BY[k];}).filter(function(n){return n&&n.cf&&n.sq>0;}).sort(function(a,b){return b.sq-a.sq;})[0]||null;}catch(e){top=null;}
 if(!theme){
  var opp=top&&affFlips()[String(top.cf).toLowerCase()];
  if(!opp)return 'What do you want to hear?';
  theme=opp;}
 var res=affCompose(theme,null);
 if(!res.ok){
  if(res.refuse==='flip'&&res.offer)return 'That is what you release. Ask me for '+res.offer+'.';
  if(res.refuse==='person'||res.refuse==='sentence')return 'I only make lines from a quality, like calm or courage. Your own words are not something I can write in yet. Nothing has changed.';
  return 'I can not make one from that. Try one quality, like calm or courage. Nothing has changed.';}
 var at=top&&BANDS.indexOf(top.b)>=0?BANDS.indexOf(top.b):3, l=res.lines[at]||res.lines[0];
 if(typeof srcLineOk==='function'&&!srcLineOk(l.plain,{kind:'card'}))return 'I can not make one from that. Nothing has changed.';
 var row={b:l.b,core:l.core,tail:l.tail||'',src:null,composed:true};
 if(!affKeptOk(row))return 'I can not make one from that. Nothing has changed.';
 HUB.armed={at:Date.now(),key:l.plain,kind:'aff',pid:CURP.id,row:row};
 return {line:l.plain+' Keep this?',kind:'card'};}
/* THE YES. Read the kept set, add the one line, write the whole set. A line
   already kept is said so and written twice by nobody. */
function hubAffKeep(a){
 if(showOnly())return hubExample();
 if(!(typeof STORE_BOUND!=='undefined'&&STORE_BOUND&&CURP&&CURP.id))return 'That didn\'t save. Nothing changed.';
 var cur=affKept(), old=cur?cur.rows:[];
 if(old.some(function(r){return r.core===a.row.core;}))return 'It\'s already in your ritual.';
 if(old.length>=7)return 'Your ritual has seven lines already. Nothing changed.';
 var w=affKeptWrite(CURP.practice,old.concat([a.row])), was=CURP.practice;
 if(!w.ok)return 'That didn\'t save. Nothing changed.';
 CURP.practice=w.P;
 if(pSave()!==true){CURP.practice=was; return 'That didn\'t save. Nothing changed.';}
 return 'It\'s in your ritual.';}
/* LET ME TELL YOU A STORY. From here until they stop, the matcher is off for
   the person's own talk (hubTry), so what they say is a story and reaches the
   ordinary conversation untouched. */
function hubStoryOpen(){
 HUB.story={at:Date.now()};
 return 'Go ahead. I\'m listening.';}
/* STOPPING asks to keep what was said, naming it by the feelings it reached
   and never by its words. Nothing is saved before the yes. */
function hubStoryEnd(){
 HUB.story=null;
 var t=String(typeof ST_TEXT==='string'?ST_TEXT:'').trim();
 if(!t)return 'Okay.';
 if(showOnly())return hubExample();
 var ids=[]; try{ids=qrFoundFromText(t).map(function(n){return n.i;});}catch(e){ids=[];}
 HUB.armed={at:Date.now(),key:'story',kind:'story',pid:CURP.id,n:t.length};
 /* THE QUESTION IS LAST. Rule 1 of the line check holds a line that asks and
    then goes on to say something, so the thing is named first and asked after. */
 return 'Okay. That\'s your story'+(ids.length?', about '+hubNames(ids,'led by'):'')+'. Keep this?';}
function hubStoryKeep(){
 if(showOnly())return hubExample();
 var r=stCommit();
 return r&&r.ok?'Saved.':'That didn\'t save. Nothing changed.';}
/* THE RELEASE SCREEN'S OWN EARS. A staged release opens the release's own
   microphone when Voice is on (relListenOpen), and from that moment a yes is
   heard there, not by the Story's. relLvHeard (ui/release.js) hands every
   final here first; true means the words were the answer to CQ's question
   and have been taken. Anything else spoken clears the question, the same
   rule hubTry keeps, and goes on to the release's own commands. */
function hubRelHeard(text,conf){
 var armed=HUB.armed; if(!armed||(armed.kind!=='qr'&&armed.kind!=='audio'))return false;
 HUB.armed=null;
 var floor=typeof RELHIT_VOICE_FLOOR==='number'?RELHIT_VOICE_FLOOR:0.8;
 if(typeof conf==='number'&&conf<floor)return false;
 var it=hubIntent(text,{staged:hubStaged(armed)});
 if(!it||(it.intent!=='confirm'&&it.intent!=='decline'))return false;
 hubAnswer(it.intent,armed);
 return true;}
function hubAnswer(intent,armed){
 var k=armed&&armed.kind, line;
 if(intent==='confirm')line=k==='audio'?hubBeginAudio():k==='aff'?hubAffKeep(armed):k==='story'?hubStoryKeep():hubBegin();
 else line=(k==='aff'||k==='story')?'Okay. Nothing saved.':'Okay. Nothing has started.';
 HUB.done={intent:intent,at:Date.now()};
 hubSay(line);}
/* ONE CALL PER FINAL SPEECH RESULT. True when the words were a request on the
   list and have been answered, so the caller does not file them as a turn. */
function hubTry(v){
 var armed=HUB.armed; HUB.armed=null;
 /* A STORY BEING TOLD. Only its end is a request. A person who says nothing
    for ten minutes has stopped, and a story that was flagged unsafe is the
    door's, so the mode is dropped and the words go on as they always did. */
 if(HUB.story&&(Date.now()-HUB.story.at>HUB_STORY_MS||(typeof stSafe==='function'&&stSafe())))HUB.story=null;
 if(HUB.story&&CURP){
  if(hubIntent(v,{story:true})){hubSay(hubStoryEnd()); return true;}
  HUB.story.at=Date.now(); return false;}
 /* BOTH MICROPHONES MAY HEAR ONE YES. The Story's and the release's recognisers
    are separate, and a yes spoken once reaches both. The second hearing finds
    nothing staged, which would file "yes" as a story turn and ask the model,
    so a yes or no taken in the last three seconds is taken once. */
 /* ONLY A YES OR A NO IS SWALLOWED. hubIntent with something staged answers any request on the list, so
    this took a real request spoken within three seconds of an answer ("no", then "run an audiobook") and
    dropped it without a word. */
 var dh=(!armed&&HUB.done&&Date.now()-HUB.done.at<3000)?hubIntent(v,{staged:true}):null;
 if(dh&&(dh.intent==='confirm'||dh.intent==='decline')){HUB.done=null; return true;}
 if(typeof hubIntent!=='function'||!CURP||(typeof stSafe==='function'&&stSafe()))return false;
 var it=hubIntent(v,{staged:hubStaged(armed)}); if(!it)return false;
 var line='', kind='reading';
 try{
  if(it.intent==='confirm'||it.intent==='decline'){hubAnswer(it.intent,armed); return true;}
  else if(it.intent==='qr')line=hubQuick(it.arg);
  else if(it.intent==='audio')line=hubQuick(it.arg,true);
  else if(it.intent==='releases')line=hubReleases();
  else if(it.intent==='know'){var kr=hubKnow(it.arg); if(typeof kr==='string')line=kr; else{line='From the wisdom school. '+kr.card; kind='define';}}
  else if(it.intent==='aff'){var ar=hubAffirm(it.arg); if(typeof ar==='string')line=ar; else{line=ar.line; kind=ar.kind;}}
  else if(it.intent==='story')line=hubStoryOpen();
  else if(it.intent==='avatar')line=hubAvatar();
  else if(it.intent==='heaviest')line=hubHeaviest();
  else if(it.intent==='changed')line=hubChanged();
  else if(it.intent==='show')line=hubShow(it.arg);
  else if(it.intent==='ritual')line=hubRitual();
 }catch(e){HUB.armed=null; line='That did not work. Nothing has changed.';}
 if(!line)return false;
 /* a line the check holds is not said, and a request that was answered with
    nothing said still ran, so the words are still not a turn */
 hubSay(line,kind);
 return true;}
