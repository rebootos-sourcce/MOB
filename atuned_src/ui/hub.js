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

   Every line is passed through srcLineOk before it is shown or spoken, the
   same door every spoken line passes, and a failed action says what did not
   happen instead of claiming it did.
   ============================================================ */
var HUB={armed:null,done:null};
var HUB_ARM_MS=90000;
var HUB_TAB={body:'ENERGY',field:'FIELD',compass:'COMPASS',ritual:'RITUAL',avatar:'INTAKE',summary:'SUMMARY',
 story:'STORY',imprints:'IMPRINTS',masks:'MASKS'};
function hubSay(line){
 line=String(line||'').trim(); if(!line)return false;
 /* a held line does not undo the action, so something fixed is always said */
 if(typeof srcLineOk==='function'&&!srcLineOk(line,{kind:'reading'}))line='Done.';
 status(line);
 if(typeof stSrcSpeak==='function')stSrcSpeak(line,{kind:'reading',quiet:true});
 return true;}
/* the release on screen is the one CQ named, still waiting for its Begin */
function hubStaged(a){
 if(!a||Date.now()-a.at>HUB_ARM_MS)return false;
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
function hubQuick(hint){
 if(typeof QUICK_RELEASE_ENABLED!=='undefined'&&!QUICK_RELEASE_ENABLED)return 'Quick release is not available yet.';
 var text=hint?hubStoryText(hint):'release';
 if(!text)return 'Which story?';
 qpgRun(text,null,null);
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'That did not open. Nothing has changed.';
 if(showOnly())return 'This is a worked example. I can show you the screen, but nothing runs.';
 HUB.armed={at:Date.now(),key:(q.ids||[]).join(',')};
 var n=hubNames(q.ids);
 return (hint?'':'You named nothing, so I took your heaviest. ')+'That\'s '+n+'. Start?';}
function hubBegin(){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 var q=typeof RUN!=='undefined'&&RUN.open&&RUN.qrReady;
 if(!q||q.going)return 'Nothing is waiting to start.';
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
/* THE RELEASE SCREEN'S OWN EARS. A staged release opens the release's own
   microphone when Voice is on (relListenOpen), and from that moment a yes is
   heard there, not by the Story's. relLvHeard (ui/release.js) hands every
   final here first; true means the words were the answer to CQ's question
   and have been taken. Anything else spoken clears the question, the same
   rule hubTry keeps, and goes on to the release's own commands. */
function hubRelHeard(text,conf){
 var armed=HUB.armed; if(!armed)return false;
 HUB.armed=null;
 var floor=typeof RELHIT_VOICE_FLOOR==='number'?RELHIT_VOICE_FLOOR:0.8;
 if(typeof conf==='number'&&conf<floor)return false;
 var it=hubIntent(text,{staged:hubStaged(armed)});
 if(!it||(it.intent!=='confirm'&&it.intent!=='decline'))return false;
 hubAnswer(it.intent);
 return true;}
function hubAnswer(intent){
 var line=intent==='confirm'?hubBegin():'Okay. Nothing has started.';
 HUB.done={intent:intent,at:Date.now()};
 hubSay(line);}
/* ONE CALL PER FINAL SPEECH RESULT. True when the words were a request on the
   list and have been answered, so the caller does not file them as a turn. */
function hubTry(v){
 var armed=HUB.armed; HUB.armed=null;
 /* BOTH MICROPHONES MAY HEAR ONE YES. The Story's and the release's recognisers
    are separate, and a yes spoken once reaches both. The second hearing finds
    nothing staged, which would file "yes" as a story turn and ask the model,
    so a yes or no taken in the last three seconds is taken once. */
 if(!armed&&HUB.done&&Date.now()-HUB.done.at<3000&&hubIntent(v,{staged:true})){HUB.done=null; return true;}
 if(typeof hubIntent!=='function'||!CURP||(typeof stSafe==='function'&&stSafe()))return false;
 var it=hubIntent(v,{staged:hubStaged(armed)}); if(!it)return false;
 var line='';
 try{
  if(it.intent==='confirm'||it.intent==='decline'){hubAnswer(it.intent); return true;}
  else if(it.intent==='qr')line=hubQuick(it.arg);
  else if(it.intent==='avatar')line=hubAvatar();
  else if(it.intent==='heaviest')line=hubHeaviest();
  else if(it.intent==='changed')line=hubChanged();
  else if(it.intent==='show')line=hubShow(it.arg);
  else if(it.intent==='ritual')line=hubRitual();
 }catch(e){HUB.armed=null; line='That did not work. Nothing has changed.';}
 if(!line)return false;
 /* a line the check holds is not said, and a request that was answered with
    nothing said still ran, so the words are still not a turn */
 hubSay(line);
 return true;}
