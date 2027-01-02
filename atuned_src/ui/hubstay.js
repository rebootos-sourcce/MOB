/* ============================================================
   THE SETUP KEEPS ITS PLACE, 31 December. The owner tried the avatar setup by
   voice and called it "really bad, very stiff, very boring". Read back, it was
   losing its place: "Yeah, dude" was not a yes, one missed answer dropped the
   setup, and the open talk then answered without knowing one had been open.

   So while a setup waits, every turn is read here first and the app answers
   it. The setups are the avatar, the quick release, threads and the ritual.
   It is left only by a no, a stop, a clear new request or a safety line, and
   the safety line is not read here at all. Nothing is sent anywhere new: the
   turns this answers no longer go to the talk.

   engine/hubsetup.js says what kind of turn it is. Nothing here saves or
   starts anything: a yes is handed on to the yes that was already there.
   ============================================================ */
var HUB_STAY_ARMED={five:1,set:1,count:1,qr:1,audio:1,grip:1,gripq:1,relwhat:1};
/* THE LINES, 31 December. The owner: the talk is "very stiff, very boring" and canned. The lines said most have
   several of themselves, taken in turn, so no one hears the same one twice running, and the place in each list is
   kept in this browser across visits: a count and never a word. The first of each is what stood before, or the
   plainest. {q} is the person's own few words, said back */
var HUB_LINES={
 av_be:['Who do you want to become?','Picture yourself at your best. Who is that?','Who do you want to be from here?','What kind of person are you working toward?'],
 av_shed:['What is holding you back?','What gets in your way?','What keeps you from being who you want to be?','What trips you up on the way there?'],
 keep_be:['\u201c{q}\u201d. Keep that as who you want to become?','I heard \u201c{q}\u201d. Save that as who you want to be?','So, \u201c{q}\u201d. Is that who you want to become?'],
 keep_shed:['\u201c{q}\u201d. Keep that as something holding you back?','I heard \u201c{q}\u201d. Save that as one thing in your way?','So, \u201c{q}\u201d. Does that one hold you back?'],
 keep_no:['Okay, not that one.','Scratch that one.','Okay, that stays out.'],
 av_more:['Saved. Anything else holding you back?','That one\u2019s in. What else gets in your way?','Saved. Is there more?'],
 av_saved:['Saved.','Got it, saved.','That\u2019s in.'],
 rel_ask:['What\'s the story we\'re releasing?','Tell me what happened. What are we releasing?','Which story are we releasing?','What\u2019s stuck right now?'],
 rel_feel:['What did that leave you feeling?','Which feeling stayed with you?','What was the feeling in it?'],
 rel_heavy:['I\u2019ve been looking at what you\u2019ve told me. What\u2019s weighing most is {q}. Want to let that go?',
  'From what you\u2019ve told me, {q} is sitting heaviest. Want to start there?',
  'The thing weighing most right now looks like {q}. Want to let that one go?'],
 rel_is:['Is it {q} we\u2019re releasing?','{q}. Is that the one we\u2019re releasing?','So we release {q}. Is that right?'],
 five_release:['A quick release lets go of one stuck thing. You tell me what happened, then say short lines back. Want to do one now?',
  'Quick release works on one stuck thing. You tell it, then say short lines after me. Want to try one?',
  'If something\u2019s stuck, you tell me what happened, then say short lines back. Want to do one?'],
 five_avatar:['Your avatar is who you\u2019re becoming, and what\u2019s in the way. {how} Want to set it up now?',
  'Your avatar has two halves: who you want to be, and what stops you. Want to fill them in?'],
 five_thread:['A thread is something you said that\u2019s worth coming back to. Want to find your first one now?',
  'A thread is a line of yours worth a second look. Want to find one?'],
 five_ritual:['Your ritual is a few small things you do each day. Want to build your first one now?',
  'A ritual is a few small things, done daily. Want to put one together?'],
 five_not:['Okay. It\u2019s here when you want it.','Sure. It can wait.','Okay. Another time.'],
 later:['Okay. We can pick this up later.','Okay. I\u2019ll hold your place.','Sure. It waits where you left it.'],
 th_open:['What\'s been on your mind this week?','What keeps coming back to you this week?','What has your head been busy with lately?'],
 th0:['Take me to one time it happened. Where were you?','Pick one day it happened. Where were you?','Think of the last time. Where were you?'],
 th1:['And what did you do?','What did you do next?','So what did you do?'],
 th2:['What did you want to say?','What was on the tip of your tongue?','What did you keep to yourself?'],
 th3:['What did you tell yourself after?','What did your head say afterward?','Later on, what did you tell yourself?'],
 th4:['What has that stopped you doing?','What don\u2019t you do because of that?','What has that kept you from?'],
 th5:['When\'s the first time you remember telling yourself that?','How far back does that line go for you?','When did you first hear yourself say that?'],
 th6:['Say that line stopped tomorrow. What would you do first?','If that line went quiet tomorrow, what would you try?','Picture tomorrow without that line. What do you do first?'],
 th_meant:['You said \u201c{q}\u201d. What did you mean by that?','\u201c{q}\u201d. What\u2019s in that one for you?','Stay on \u201c{q}\u201d a second. What did you mean?'],
 th_keep:['You said \u201c{q}\u201d. Do you want me to keep that as a thread?','\u201c{q}\u201d is worth coming back to. Keep it as a thread?','Let\u2019s not lose \u201c{q}\u201d. Keep it as a thread?'],
 th_kept:['Kept. We can stay on it or leave it there. Which would you like?','Kept. Stay on it, or leave it there?','That one\u2019s saved. Stay on it, or leave it there?'],
 th_since:['What\'s happened with it since?','Where has it gone since then?','What has it done since?'],
 th_heavy:['I heard that. Take your time.','I\u2019m here. Take your time.','That\u2019s a big one. No rush.'],
 th_one:['Last time you were on \u201c{q}\u201d. Start there?','We left off on \u201c{q}\u201d. Pick it up?','\u201c{q}\u201d is still open. Start there?'],
 th_two:['Last time you were on \u201c{q}\u201d. Start there, or another one?','We left off on \u201c{q}\u201d. Pick it up, or another one?','\u201c{q}\u201d is still open. Start there, or something new?'],
 rit_on:['Which days, or every day?','What days work, or every day?','Which days suit you, or every day?'],
 rit_at:['What time, or any time?','What time suits you, or any time?','When in the day, or any time?']};
/* which one is next is held for the visit only: asking a question writes nothing on the device */
var HUB_LINE_AT={};
/* the next of a kind that the line check passes; q fills {q}; plain is what is said if none of them does */
function hubLn(key,q,plain){
 var L=HUB_LINES[key], i=0, k, s;
 i=+HUB_LINE_AT[key]||0;
 for(k=0;k<L.length;k++){
  s=L[(i+k)%L.length]; if(q!==undefined)s=s.replace('{q}',function(){return q;});
  if(s.indexOf('{how}')>=0)s=s.replace('{how}',hubAvHow());
  s=s.charAt(0)==='\u201c'?s:s.charAt(0).toUpperCase()+s.slice(1);
  if(typeof srcLineOk!=='function'||srcLineOk(s,{kind:'reading'})){
   HUB_LINE_AT[key]=(i+k+1)%L.length;
   return s;}}
 return plain!==undefined?plain:L[0];}
/* a short stretch of what they just said, word for word, or nothing: the first clause, when it is eight words
   or fewer and carries no figure */
function hubSetPhrase(v){
 var s=String(v==null?'':v).replace(/^(?:\s*(?:um+|uh+|well|so|and|but|yeah|yes|okay|ok|like|honestly|just|i guess|i think)\b[\s,.]*)+/i,'');
 var c=s.split(/[.;:!?,]+| (?:and|but|so|because|then) /i)[0].trim(), n=c.split(/\s+/).length;
 return c&&n>=3&&n<=8&&!/[\d\[\]"\u201c\u201d]/.test(c)?c:'';}
/* their words in a line: the variants with their quote, and the plain question if the check holds every one */
function hubSetEcho(key,text,label,plain){
 var q=hubSetQt(text,label);
 return q?hubLn(key,q.slice(1,-1),plain):plain;}
/* a thread line from ui/hubthread.js, warmed here so that file stays as it is. A rung is said in one of its ways,
   after a few of their words, every other turn. Where the question points back ("that", "that line"), their words
   are put in front of it, and if none can be, it is asked whole */
var HUB_TH_WHOLE={4:'What have you stopped yourself doing since?',5:'How long have you been talking to yourself like this?',6:'Picture tomorrow with a quiet head. What do you do first?'};
function hubThrWarm(x,line){
 var i=typeof HUB_TH_RUNG!=='undefined'?HUB_TH_RUNG.indexOf(line):-1, said=x.said||[];
 if(i<0){if(line==='Kept. We can stay on it or leave it there. Which would you like?')line=hubLn('th_kept'); return {x:x,line:line};}
 var points=i>=4, from=points?String(said[3]||said[said.length-1]||''):String(said[said.length-1]||'');
 var hurt=!from||cqcHurts(from)||cqgSore(from), back=!hurt&&(points||!x.echoed)?hubSetPhrase(from)||(points?from:''):'';
 var q=hubLn('th'+i), qt=back?hubSetQt(back,'your words'):'', with_=qt?qt+'. '+q:'';
 if(with_&&srcLineOk(with_,{kind:'reading'}))return {x:Object.assign({},x,{echoed:true}),line:with_};
 return {x:Object.assign({},x,{echoed:false}),line:points?HUB_TH_WHOLE[i]:q};}
/* the opening of the avatar's button: what they have already filled in, then the question. Nothing filled in says so */
function hubAvOpen(q){
 var a=(CURP&&CURP.avatar)||{}, be=String(a.description||'').trim(), no=String(a.shedDescription||'').trim(), lead=[];
 if(be){var bq=hubSetQt(be,'who you want to become'); lead.push(bq?'You want to become '+bq+'.':'You\u2019ve told me who you want to become.');}
 if(no){var nq=hubSetQt(no.split('; ')[0],'what holds you back'); lead.push(nq?'And what holds you back is '+nq+'.':'And you\u2019ve told me what holds you back.');}
 var line=lead.length?lead.join(' ')+' '+q:'Your avatar has nothing saved in it yet. '+q;
 return hubSetFit([line,q]);}
/* a question they are answering in their own words */
function hubSetFree(w){
 var x=w.x; return !w.armed&&!x.more&&!!(x.k==='avatar'&&(x.step==='be'||x.step==='shed')||x.k==='rel'||x.k==='thread'&&(x.step==='talk'||x.step==='open'||x.step==='own'||x.step==='which'));}
/* WHAT IT COSTS IS ANSWERED BY THE APP, AND TRULY: the numbers are engine/plan.js's own and no price is typed */
var HUB_COST=/^(?:(?:um|so|and|wait|but|okay|ok|hey) )*(?:(?:does|is|will) (?:this|it|that|atuned|seaq|the app) (?:cost(?: me)?(?: (?:money|anything|something))?|free|cost money to use)|(?:do|will) i (?:have to |need to )?pay(?: for (?:this|it))?|how much (?:is (?:this|it)|does (?:this|it|atuned) cost)|what does (?:this|it|atuned) cost|is there (?:a (?:price|cost|fee|paid plan)))(?: (?:to use|for this|at all))?$/;
function hubCostTake(v){
 if(!CURP||!HUB_COST.test(hubNorm(v))||srcSafe(v))return false;
 var w=hubSetOpen(HUB.armed), q=w?hubSetQ(w.x):''; if(w)w.x.at=Date.now();
 var a='It\u2019s free to use: '+PLAN_BY.gift.grant+' patterns to start, then '+PLAN_BY.free.grant+' a week. There\u2019s a paid plan too, under Billing.';
 hubSay(a+(q?' '+q:''),'talk'); return true;}
/* what is waiting, or null */
function hubSetOpen(armed){
 if(!CURP)return null;
 var a=armed&&armed.pid===CURP.id?armed:null, now=Date.now();
 if(a){
  if(!HUB_STAY_ARMED[a.kind])return null;
  /* a release on its ready screen starts on a yes, so it keeps its ninety seconds */
  if(a.kind==='qr'||a.kind==='audio'||a.kind==='grip'){if(!hubStaged(a))return null;}
  else if(now-a.at>HUB_SET_MS)return null;
  else if(a.kind==='five'&&(a.btn==='audio'||!hubStaged(a)&&hubBusy()))return null;
  return {x:a,armed:true};}
 var q=HUB.set;
 return !armed&&q&&q.pid===CURP.id&&now-q.at<=HUB_SET_MS?{x:q,armed:false}:null;}
function hubSetWhichOne(x){
 if(x.kind==='five')return x.btn==='release'?'rel':x.btn;
 return x.kind==='count'||x.kind==='relwhat'||x.kind==='qr'||x.kind==='audio'||x.kind==='grip'||x.kind==='gripq'?'rel':x.k==='point'||x.k==='rstart'?'avatar':x.k;}
var HUB_STAY_ON={avatar:'We\u2019re on your avatar.',rel:'We\u2019re lining up your release.',thread:'We\u2019re on your thread.',ritual:'We\u2019re building your ritual.'};
/* their own few words, said back. Spoken only: on the way into the talk they are swapped for their short name (hubHush) */
function hubSetQt(text,label){
 var w=String(text==null?'':text).replace(/["\u201c\u201d]/g,'').replace(/\s+/g,' ').trim().replace(/[.,;:!?]+$/,'').split(' ');
 if(!w[0])return '';
 /* whole or not at all, 1 January: half a sentence read back is form filling */
 if(w.length>12)return '';
 var s=w.join(' ');
 HUB_SAID[s]=label||'your words';
 return '\u201c'+s+'\u201d';}
/* the first of these the line check passes, so a held quote never turns the whole answer into "Okay." */
function hubSetFit(list){
 for(var i=0;i<list.length;i++)if(list[i]&&(typeof srcLineOk!=='function'||srcLineOk(list[i],{kind:'reading'})))return list[i];
 return list[list.length-1]||'';}
var HUB_FIVE_Q={avatar:'Want to set up your avatar now?',release:'Want to do a quick release now?',thread:'Want to find your first thread now?',ritual:'Want to build your first ritual now?',audio:'Want to pick a sound to listen to?'};
/* the question the setup is on, short */
function hubSetQ(x){
 /* asked again, the thing is named: never "it" or "one" alone */
 if(x.kind==='five')return x.pick?'Want to pick a sound to listen to?':HUB_FIVE_Q[x.btn];
 if(x.kind==='count')return hubHowLong();
 if(x.kind==='qr'||x.kind==='grip')return 'Shall we start the release?';
 if(x.kind==='audio')return 'Shall we start the reading?';
 if(x.k==='avatar'){
  if(x.kind==='set')return HUB_SET_K[x.step];
  if(x.step==='ready')return 'Ready?';
  return x.more?hubLn('av_more').replace(/^[^.?]*\. /,''):hubLn(x.step==='be'?'av_be':'av_shed');}
 if(x.k==='rel')return hubLn('rel_ask');
 if(x.k==='ritual'&&(x.step==='on'||x.step==='at')&&!hubSetNow().part)return hubLn('rit_'+x.step);
 if(x.k==='ritual'&&x.step==='hello')return 'Want to build your first ritual?';
 return x.line;}
/* what is saved or picked so far */
function hubSetSoFar(x){
 var k=hubSetWhichOne(x);
 if(k==='avatar'){
  var a=(CURP&&CURP.avatar)||{}, be=String(a.description||'').trim(), no=String(a.shedDescription||'').trim(), out=[];
  if(x.kind==='set'&&x.k==='avatar'&&x.text)return 'You said '+hubSetQt(x.text,'your answer')+'. It is not saved yet.';
  if(be)out.push('You want to become '+hubSetQt(be,'who you want to become')+'.');
  if(no)out.push('Holding you back: '+hubSetQt(no.split('; ')[0],'what holds you back')+'.');
  return out.join(' ')||'Nothing is saved yet.';}
 if(k==='rel'){
  if((x.kind==='count'||x.kind==='relwhat'||x.kind==='qr'||x.kind==='audio')&&x.nm)return 'We have '+x.nm+'. Nothing has started.';
  return 'Nothing is picked yet.';}
 if(k==='thread'){
  if(x.kind==='set')return 'You said '+hubSetQt(x.text,'your words')+'. It is not kept yet.';
  var L=x.said||[];
  return L.length?'You said '+hubSetQt(L[L.length-1],'your words')+'. Nothing is kept yet.':x.row?'Last time: '+hubSetQt(x.row.p,'your thread')+'.':'Nothing is kept yet.';}
 var D=hubSetNow(), got=[];
 if(D.steps)got.push(hubSetNames(D.steps)); else if(D.k&&ritPr(D.k))got.push(ritPr(D.k).nm);
 if(D.on!==undefined)got.push(hubSetSayDays(D.on));
 if(D.at)got.push(hubSetSayAt(D.at));
 return got.length?'So far: '+got.join(', ')+'.':'Nothing is picked yet.';}
/* what a question means, in one line */
function hubSetMeans(x){
 var k=hubSetWhichOne(x);
 if(x.kind==='five')return FV_SAY[x.btn][0].replace('{how}',hubAvHow);
 if(k==='avatar')return x.kind==='set'?'Keep means I save it, and it stays with your avatar.':x.step==='be'?'I mean the kind of person you want to be. One word works.'
  :'I mean the habit or fear that gets in your way.';
 if(k==='rel')return x.kind==='count'?'I mean how many minutes you want to spend on it.':x.kind==='qr'||x.kind==='audio'||x.kind==='grip'?'Say start and we begin. Say not now and we leave it.':'I mean the thing that is stuck. Something that happened is enough.';
 if(k==='thread')return x.kind==='set'?'Keeping it means we can come back to it.':'Any moment from your own day will do.';
 return 'Three things: what to do, which days, and what time.';}
/* THE ANSWER TO A TURN THAT WAS NOT ONE: said, and the setup stands where it was. The first time it says where
   they are; after that the question alone, so no line is heard twice running */
function hubSetOff(x,armed,kind){
 x.at=Date.now();
 if(armed)HUB.armed=x; else HUB.set=x;
 var q=hubSetQ(x), n=x.off||0, on=HUB_STAY_ON[hubSetWhichOne(x)]||'', line;
 if(kind==='status')line=hubSetFit([(/setting|building/.test(HUB.ask.toLowerCase())?'Yes. ':'')+hubSetSoFar(x)+' '+q,on+' '+q]);
 else if(kind==='mean')line=hubSetFit([hubSetMeans(x)+' '+q,q]);
 else if(kind==='repeat')line=n%2?'Once more. '+q:q;
 else if(kind==='hear')line='I hear you. '+on+' '+q;
 else if(kind==='pause'){line=n%2?'No rush. I\u2019m here.':'Take your time.';}
 else if(kind==='cross')line=hubSetFit([['My mistake. ','That one\u2019s on me. ','Sorry. '][n%3]+q,on+' '+q,q]);
 else if(kind==='dunno')line=(n%2?'No rush. A rough answer is fine. ':'That\u2019s fine. Say it rough. ')+q;
 else if(kind==='who')line=hubSetFit(['I\u2019m SeaQ. I ask a few things, and nothing is kept unless you say yes. '+q,'I\u2019m SeaQ. '+q,q]);
 else if(kind==='go')line=(n%2?'Go ahead. ':'Good. Go ahead. ')+q;
 else line=hubSetFit([['Let\u2019s park that a second. '+q,'Or not now, if you like. '+q,'Still here. '+q][n%3],q]);
 x.off=n+1;
 /* never the same line twice running: if it would be, nothing is said and the question stays open */
 var was=HUB.log.length?HUB.log[HUB.log.length-1].line:'';
 /* asked to say it again is the one time the same question is wanted: it is said, and marked as again */
 if(hubHush(line)===was&&kind==='repeat')line='Once more. '+q;
 if(hubHush(line)!==was)hubSay(line);
 return true;}
/* A REAL QUESTION GETS A REAL ANSWER, AND THE SETUP WAITS, 1 January. The turn goes to the open talk, which knows
   the answers. When the answer is done she comes back to it once, in a new way (hubBackTick, off fvPaint) */
var HUBS_TEARS=/\b(?:i(?:'m| am|\u2019m) (?:crying|in tears|sobbing)|i can(?:'|\u2019)?t stop crying|i(?:'ve| have|\u2019ve) been crying)\b/i;
var HUBS_LOSS=/\b(?:died|passed away|funeral|miscarriage|lost (?:my|our) (?:mom|mum|dad|baby|brother|sister|son|daughter|wife|husband|dog|cat|friend))\b/i;
var HUB_BACK_LEAD=['Okay, back to you. ','So, where we were. ','Right. Your turn again. '], HUB_BACK_N=0;
function hubSrcSaid(){return SRC_CHAT.filter(function(r){return r.w==='src'&&r.q&&!r.mp;});}
/* with no AI to ask, she says so as a person would and comes straight back */
var HUB_DUNNO=['Honestly, I don\u2019t know that one. ','I wish I knew that one. ','Good question, and I don\u2019t know. '];
function hubAiThere(){return (typeof friendLive==='function'&&friendLive())||(SRC_MODEL.state==='ready'&&srcModelConsentNow()==='yes');}
/* the few things this app can answer itself: their own word, who she is, how long it takes */
function hubAppKnows(v){
 v=String(v||''); var w=hubAskWord(v); if(w)return w;
 if(/\bwho are you\b|\bwhat are you\b/i.test(v))return 'I\u2019m SeaQ, your guide in here.';
 if(/\bhow long\b/i.test(v))return 'A few minutes, and you can stop whenever you like.';
 return '';}
function hubSetAway(x,armed,said){
 x.at=Date.now();
 if(armed)HUB.armed=x; else HUB.set=x;
 /* a thread's question was the talk's already */
 if(!hubAiThere()&&x.k==='thread')return {talk:true};
 if(!hubAiThere()){var q=hubSetQ(x), a=hubAppKnows(said)+' '; if(a===' ')a=HUB_DUNNO[HUB_BACK_N++%HUB_DUNNO.length];
  hubSay(hubSetFit([a+q,q])); return {done:true};}
 HUB.back={pid:CURP.id,x:x,n:hubSrcSaid().length,asked:false};
 return {talk:true};}
function hubBackTick(){
 var b=HUB.back; if(!b)return;
 if(!CURP||b.pid!==CURP.id||(HUB.set!==b.x&&HUB.armed!==b.x)){HUB.back=null; return;}
 var said=hubSrcSaid();
 if(said.length<=b.n||SRC_MODEL.pending||SRC_VOICE.el||SRC_VOICE.pendingAbort)return;
 /* the answer ended on a question of its own: theirs to answer first, one at a time */
 var asks=said[said.length-1].q.indexOf('?')>=0;
 if(asks&&!b.asked){b.n=said.length; b.asked=true; return;}
 HUB.back=null; b.x.at=Date.now();
 /* asked twice running, she stops waiting for a gap and says only that the place is kept */
 if(asks){hubSay('Your place is kept, whenever you want to go on.'); return;}
 var q=hubSetQ(b.x);
 hubSay(hubSetFit([HUB_BACK_LEAD[HUB_BACK_N++%HUB_BACK_LEAD.length]+q,q]));}
/* this turn against the setup that waits. Null: not this file's, hand it on as it is. {done}: answered here.
   {v, armed}: hand on these words in their place */
function hubStay(v,armed){
 if(HUB.pressing||HUB.story||typeof srcSafe!=='function'||srcSafe(v)||(typeof stSafe==='function'&&stSafe()))return null;
 /* the seven avatar talks read their own turns (ui/hubavatar.js) */
 if((armed&&armed.k==='av7')||(!armed&&HUB.set&&HUB.set.k==='av7'))return null;
 if(armed&&armed.k==='close')return null;
 /* QUIET: nothing is said, and whatever was waiting waits on, its clock started again */
 var hush=hubSetHush(v);
 if(hush&&!hubRunning()){
  var hw=hubSetOpen(armed);
  /* an aside is never swallowed where they answer in their own words: a story may sound like one */
  if(hw&&hush==='aside'&&hubSetFree(hw))hw=null;
  if(hw){hw.x.at=Date.now(); if(hw.armed)HUB.armed=hw.x; return {done:true};}
  if(hush==='hush'){if(armed){armed.at=Date.now(); HUB.armed=armed;} return {done:true};}}
 var w=hubSetOpen(armed), done={done:true};
 /* the switch to their own record, offered: a loose yes makes it */
 if(!w&&armed&&armed.kind==='toyou'&&hubStaged(armed)){var sy=hubSetYes(v); return sy&&!sy.rest?{v:'yes',armed:armed}:hubSetNope(v)?{v:'no',armed:armed}:null;}
 /* an offer to set one up, asked in the talk: a loose yes or no answers it, and anything else is talk */
 if(!w&&armed&&armed.kind==='ask'&&hubStaged(armed)&&/^(?:avset|ritset|qr|audio)$/.test(armed.net.intent)){
  var ay=hubSetYes(v); return ay&&!ay.rest?{v:'yes',armed:armed}:hubSetNope(v)?{v:'no',armed:armed}:null;}
 if(!w)return null;
 /* A THREAD QUESTION THAT IS OPEN IS READ BY THE THREAD (ui/hubthread.js): what her line meant, a call into
    silence, an ask to lead, and a turn that is no answer. One reading, so no turn is answered twice */
 if(!w.armed&&w.x.k==='thread'){
  /* the pick-up question: their answer is the talk's, and a drop or a no is the thread's */
  if(w.x.since)return null;
  if(hubThreadMeant(v)&&hubThrFresh())return null;
  var ld=hubIntent(v,{underway:hubThrUnder()}); if(ld&&/^(?:lead|thread)$/.test(ld.intent))return null;
  if(/^(?:talk|open)$/.test(w.x.step)&&hubNotAnswer(v))return null;}
 /* TEARS AND LOSS PUT THE SETUP AWAY: what is agreed is on the record, the button and the next visit pick it up,
    and nothing of it is said after this. The turn is the talk's. A release or a thread may well be about a loss */
 if(HUBS_TEARS.test(v)||(w.x.k!=='thread'&&w.x.k!=='rel'&&w.x.kind!=='set'&&HUBS_LOSS.test(v))){
  if(w.x.k==='avatar')hubSetHold(w.x); HUB.armed=null; HUB.set=null; HUB.back=null;
  HUB.first={pid:CURP.id,n:0,hurt:true,offered:true}; return {talk:true};}
 /* she asked something while answering their question: this turn is still that talk */
 if(HUB.back&&HUB.back.asked&&!HUB.back.routed&&HUB.back.x===w.x&&!hubSetYes(v)&&!hubSetNope(v)&&!hubIntent(v,{running:hubRunning()})){
  HUB.back.routed=true; w.x.at=Date.now(); if(w.armed)HUB.armed=w.x; else HUB.set=w.x; return {talk:true};}
 /* A STORY BEATS THE OFFER: at a yes or no, a telling drops the offer without a word and goes to the talk */
 if((w.x.kind==='five'||w.x.kind==='relwhat'||w.x.step==='hello')&&!hubSetYes(v)&&!hubSetNope(v)&&hubSetTold(v)
   &&!hubIntent(v,{running:hubRunning()})&&!hubSetKind(v)&&!((w.x.kind==='five'||w.x.fb)&&FV_WHAT.test(hubNorm(v)))){
  HUB.armed=null; HUB.set=null; return {talk:true};}
 /* her own offer after their first answer is never pressed on them: anything but a yes, a no or a question about it
    is them going on talking, and the talk has it */
 if(w.x.first&&!hubSetYes(v)&&!hubSetNope(v)&&!hubSetKind(v)&&!FV_WHAT.test(hubNorm(v))&&!hubIntent(v,{running:hubRunning()})
   ){HUB.armed=null; HUB.set=null; return {talk:true};}
 var x=w.x, arm=w.armed, kind=x.kind, k=hubSetWhichOne(x), to=function(word){return {v:word,armed:armed};};
 /* a day told while something else was asked still goes on the story, as it did before this file */
 var off=function(kd){if(kd==='other')hubSetKeepSaid({k:k},v); hubSetOff(x,arm,kd); return done;};
 var t=hubNorm(v), five=kind==='five';
 if((five||x.fb)&&FV_WHAT.test(t))return null;
 var choice=five||kind==='set'||kind==='qr'||kind==='audio'||kind==='grip'||kind==='gripq'||kind==='relwhat'||x.more||/^(?:ready|hello|pick|stay|link)$/.test(x.step||'');
 /* a question they are answering in their own words */
 var free=hubSetFree(w)||!arm&&x.more&&x.k==='avatar';
 var step=kind==='count'&&/^(?:(?:a (?:bit|little) )?(longer|more time)|(?:a (?:bit|little) )?(shorter|less(?: time)?|quicker))(?: please)?$/.exec(t);
 if(step){var at=CQ_SIZES.indexOf(hubUsual())+(step[1]?1:-1), m=qpgMin(CQ_SIZES[Math.max(0,Math.min(CQ_SIZES.length-1,at))]); return {v:m+' minutes',armed:armed};}
 var Y=hubSetYes(v);
 if(kind==='set'&&hubSetSure(v))return to('yes');
 if(Y&&!Y.rest){
  if(kind==='set')return off('other');
  if(kind==='count')return to('yes');
  if(choice||x.k==='ritual'&&x.step==='k'||x.k==='rel'&&!arm)return to('yes');
  if(kind==='count')return off('go');
  return off('go');}
 if(Y){
  var sub=hubSetKind(Y.rest)||(Y.q?'ask':'');
  if(!five&&Y.q&&sub==='ask')return hubSetAway(w.x,w.armed,v);
  /* a yes that starts or picks up: take it, answer the rest, ask the first question */
  if(five){
   HUB.armed=null; var first=fvYes(x), now=HUB.set;
   if(Y.q&&now){now.off=1; hubSay(hubSetFit([(sub==='status'||/first thing|did i|have i/.test(hubSetLow(Y.rest))?hubSetSoFar(now):'We can get to that after this.')+' '+hubSetQ(now),first])); return done;}
   if(sub||!now||hubIntent(Y.rest,{})){if(first)hubSay(first); return done;}
   return {v:Y.rest,armed:null};}
  if(Y.q)return off(sub);
  if(choice&&(x.step==='ready'||x.step==='hello'))return null;
  if(choice&&sub)return off(sub);}
 var N=hubSetNope(v);
 if(N==='talk'){HUB.armed=null; hubSetHold(x); HUB.set=null; hubSay('Okay. We\u2019ll leave that for now. Go ahead.'); return done;}
 if(N==='no')return to('no');
 if(N==='stop')return HUBS_STOP.test(t)||HUB_NO.test(t)?null:to('not now');
 var kd=hubSetKind(v);
 /* a thread takes its own "I don't know", and in any story a question a person puts to themselves is their answer */
 if(free&&(k==='thread'&&kd==='dunno'||kd==='ask'&&/\b(?:i|my|me)\b/i.test(v)&&!/\b(?:you|we)\b/i.test(v)))kd='';
 if(kd==='status'||kd==='mean'||kd==='repeat'||kd==='pause'||kd==='hear'||kd==='cross')return off(kd);
 var it=hubIntent(v,{running:hubRunning(),counting:kind==='count'||kind==='relwhat',staged:arm&&kind!=='count'&&hubStaged(x)});
 /* a question about SeaQ or about the thing being set up is not a new request: said briefly, and the setup stands */
 if(it&&(it.intent==='self'||it.intent==='tour'))return off(it.who||it.arg==='main'?'who':'mean');
 /* a length, said to "is that what we're releasing?", takes it and sizes it. Start is still asked */
 if(kind==='relwhat'&&it&&it.intent==='count')return {v:v,armed:Object.assign({},x,{kind:'count'})};
 /* the rest of the list is a clear new request, and it is that request */
 if(it)return null;
 if(kd==='ask')return hubSetAway(x,arm,v);
 if(kd)return off(kd);
 var words=String(v).trim().split(/\s+/).length;
 if(kind==='count')return x.telling&&words>=4?null:off('other');
 if(kind==='relwhat'){HUB.armed=null; hrAsk({audio:x.audio}); return {v:v,armed:null};}
 /* what stands to be kept may be said again another way, and nothing else replaces it */
 /* "yeah but wait" is neither a yes nor another answer */
 if(kind==='set')return x.k==='avatar'&&words>3&&!/^(?:yes|yeah|yep|yup|sure|ok|okay|wait|hold on|but)\b/i.test(String(v).trim())?null:off('other');
 if(arm||five)return off('other');
 /* "yeah, someone calm": the yes is not part of their answer */
 if(free){var bare=String(v).replace(/^(?:(?:yes|yeah|yep|yup|okay|ok|sure|so|um|uh|well)\b[,.!]+\s*)+/i,''); if(bare&&bare!==v)return {v:bare,armed:armed};}
 return null;}
