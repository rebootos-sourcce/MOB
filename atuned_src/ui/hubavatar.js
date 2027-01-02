/* ============================================================
   THE AVATAR SETUP, SEVEN SHORT TALKS, 2 January. The owner, typed 1 January:
   "Welcome to your avatar setup ... she gives a little description of what the
   avatar is ... we use the chakras to kind of like orient the questions to the
   highest sense of self ... maybe she does each section at a time ... you can
   either continue the session or you can pause right there."

   SeaQ welcomes, asks for the person they have always wanted to become, then
   goes Root to Crown in plain life words, one question at a time. Nothing is
   kept without a yes. What is kept goes where the Avatar page already keeps
   it: the description, the words under each point (avatar.tags) and pairs
   (what they want against what they are leaving), so releases and rituals
   lean toward them by the weighting that already exists. No new field.

   THE WORDS, 2 January: the lines between the questions change each time, the
   other side is asked three times at most and never of something done for fun,
   what they stop listening to is kept as something they are leaving, and a
   person on their own ("my wife", a name) is never kept as a word.

   Where they got to is a mark in this browser, not on the record. Every turn
   here is answered by the app: none of it is sent to the talk.

   OVERRIDDEN, 2 January: the welcome of 25 December ("Welcome to setting up
   your avatar ... Congratulations") and its two questions, for a first setup.
   ============================================================ */
var HUB_AV7_KEY='source.avatarseven';
var HUB_AV7_HELLO='Welcome to your avatar setup. Your avatar is the person you\u2019ve always wanted to become. We build them one part of your life at a time, and you can stop whenever you like. Ready to begin?';
var HUB_AV7_VISION='Picture someone you\u2019ve always wanted to become. Tell me about them, as much as you like.';
/* after part one to six */
var HUB_AV7_STAY=['That\u2019s home and money. Next is the fun one. Now, or another day?','Work is next. Now, or another day?',
 'Your people are next. Want to?','Four down. Next is speaking up. Keep going?','Two left. Want to do them now?',
 'One more, and it\u2019s the big one. Ready?'];
var HUB_AV7_ACK=['Got it.','Kept.','Good one.'];
var HUB_AV7_OPPS=3;
var HUB_AV7_NUM=['no','one','two','three','four','five','six','seven'];
/* Root to Crown, in the order of BANDS from the bottom up */
var HUB_AV7=[
 {b:'Root',nm:'home and money',lead:'First part, home and money.',q:['When the bills come in, what does that person do?','And what would someone in the house see?']},
 {b:'Sacral',nm:'the things you enjoy',many:true,lead:'Next, the things you enjoy.',q:['What does that person make or do just because they like it?','And how do they feel while they\u2019re doing it?']},
 {b:'Solar',nm:'work',lead:'Now work.',q:['At work, or anywhere something has to get done, what does that person do?','And when it goes wrong?']},
 {b:'Heart',nm:'your people',many:true,lead:'Now your people.',q:['With the ones they love, what is that person like?','What would one of them say about that person?']},
 {b:'Throat',nm:'speaking up',lead:'Next, speaking up.',q:['When something needs saying, how does that person say it?','And if the other person gets upset?']},
 {b:'3rd Eye',nm:'how you see things',lead:'Now how they see things.',q:['When it\u2019s unclear, how does that person work out what\u2019s true?','And what do they stop listening to?']},
 {b:'Crown',nm:'what you live for',lead:'Last one.',q:['What does that person live for?','Tell me one thing about that.']}];
/* the few opposites said plainly; anything else is asked, never guessed */
var HUB_AV7_OPP=[[/\bcalm\b/,'snapping'],[/\bpatient\b/,'snapping'],[/\bpresent\b/,'being somewhere else']];
var HUB_AV7_WANT=[[/\b(?:yell|shout|snap)/,'calm'],[/\bavoid/,'facing it'],[/\bhid(?:e|es|ing)\b/,'being honest about it'],[/\bpanic/,'calm']];
var HUBA_NEG=/^(?:not\b|no longer\b|never\b|doesn'?t\b|does not\b|don'?t\b|do not\b|stop(?:s|ped)? \w+ing\b|nobody\b|without\b|isn'?t\b|won'?t\b)/i;
var HUBA_STOP=/^(?:(?:ok|okay|yes|yeah|no|lets|let's) )?(?:stop|stop here|stop for now|pause|pause here|not now|later|maybe later|another day|some other day|tomorrow|maybe tomorrow|that's enough|thats enough|enough|done for now|im done|i'm done)(?: (?:for now|for today|please))?$/;
var HUBA_HOLD=/^(?:(?:um|uh|hm+|ok|okay) )?(?:hold on|hang on|one (?:sec|second|moment|minute)|give me (?:a )?(?:sec|second|moment|minute)|let me think|thinking|wait|hmm+)(?: (?:a )?(?:sec|second|moment|minute|please))?$/;
var HUBA_ON=/^(?:(?:yes|yeah|yep|sure|ok|okay) )?(?:now|right now|let's do it|lets do it|i want to|i do|i would|you did|that's right|thats right|keep going|go|go on|continue|carry on|next|keep on|let's go|lets go|ready|i'm ready|im ready)(?: please)?$/;

function hubAvIs(i){return HUB_AV7[i].many?' are':' is';}
function hubAvMark(){try{var o=JSON.parse(STORE.get(HUB_AV7_KEY)||'{}')[CURP.id]; return o&&typeof o==='object'?o:null;}catch(e){return null;}}
function hubAvPut(m){try{var o=JSON.parse(STORE.get(HUB_AV7_KEY)||'{}'); if(!o||typeof o!=='object')o={}; o[CURP.id]=Object.assign({},o[CURP.id],m); STORE.set(HUB_AV7_KEY,JSON.stringify(o));}catch(e){}}
/* how far they are: parts finished, or null when this was never started */
function hubAvAt(){var m=hubAvMark(); return m&&Math.floor(m.i)===m.i&&m.i>=0&&m.i<=HUB_AV7.length?m.i:null;}
function hubAvMid(){var i=hubAvAt(); return i!==null&&i<HUB_AV7.length;}
function hubAvNew(){return hubAvMid()||hubSetLeft().length===2;}
/* their words in a line. Registered so the voice says a plain name in their place (hubHush) */
function hubAvQt(t){
 var s=String(t).replace(/["\u201c\u201d]/g,'').replace(/\s+/g,' ').trim().replace(/[.,;:!?]+$/,'');
 if(!s)return '';
 HUB_SAID[s]='your words';
 return '\u201c'+s+'\u201d';}
/* what a path does, said in the button's own two lines (fivebuttons.js, hubstay.js) */
function hubAvHow(){
 if(hubAvMid()||hubSetLeft().length===2)return 'We build it in short talks.';
 return hubSetLeft().length===1?'One question is left.':'I\u2019ll ask who you want to become, then what holds you back.';}
/* the next yes line in turn. "Good one." never follows something painful */
function hubAvAck(hurt){
 var n=(hubAvMark()||{}).y|0, w=HUB_AV7_ACK[n%HUB_AV7_ACK.length];
 hubAvPut({y:n+1});
 return hurt&&w==='Good one.'?HUB_AV7_ACK[0]:w;}
var HUBA_HURT=/\b(?:panic\w*|yell\w*|shout\w*|snap\w*|hid(?:e|es|ing)|alone|afraid|scar\w*|fear\w*|worst|hurt\w*|cry\w*|cried|dead|death|die\w*|lost|loss|angry|anger|fight\w*|drink\w*|shame\w*)\b/i;
/* a person on their own is not a word about anybody: "my wife", "the kids", a name */
function hubAvPerson(s){
 var w=(String(s).match(/[A-Za-z\u00c0-\u024f'\u2019]+/g)||[]).filter(function(x){return !/^(?:my|his|her|hers|their|our|your|the|a|an|and|or|best|old|little|big|own|both)$/i.test(x);});
 var named=typeof maskReady==='function'&&maskReady();
 return !!w.length&&w.every(function(x){var l=x.toLowerCase().replace(/['\u2019]s$/,'');
  if(MASK_KIN.test(l)||/^(?:kids|children|parents|family|friends|folks|brothers|sisters|sons|daughters|partners|people|team|grandkids|grandchildren)$/.test(l))return true;
  if(!named||MASK_NM.amb.has(l))return false;
  return MASK_NM.m.has(l)||MASK_NM.f.has(l)||(/^[A-Z]/.test(x)&&l!=='i'&&!maskEveryday(l));});}
/* one answer less the words in front of it */
function hubAvBare(s){return String(s).trim().replace(/^(?:(?:that (?:he|she|they|i)|um+|uh+|well|so|and|but|yeah|yes|okay|ok|like|honestly|just|i think|i guess|they|they're|they are|he|he's|he is|she|she's|she is|that person|somebody|someone|would|will|is|are)\b[ ,]*)+/i,'').replace(/["\u201c\u201d]/g,'').replace(/[.,;:!?]+$/,'').trim();}
function hubAvUp(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function hubAvList(a){var q=a.map(hubAvQt); return q.length>1?q.slice(0,-1).join(', ')+' and '+q[q.length-1]:q[0]||'';}
/* the short things in their answers, in their own words: the first of each answer, then the rest, three at most */
function hubAvPhrases(answers){
 var first=[], rest=[];
 answers.forEach(function(a){
  String(a).split(/[.;!?]+|,| and (?!then\b)| but /i).map(function(s){
   return hubAvBare(s);})
  .filter(function(s){return s&&s.length<=AV_CAP.tag&&!hubAvPerson(s)&&!/^(?:i don'?t know|dunno|idk|not sure|skip|pass|nothing)$/i.test(s);})
  .forEach(function(s,i){s=/^I\b/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1); (i?rest:first).push(s);});});
 return first.concat(rest).filter(function(s,i,l){return l.indexOf(s)===i;}).slice(0,3);}

function hubAvAsk(x,line){return hubSetAsk(Object.assign({k:'av7'},x),line);}
function hubAvArm(x,line){return hubSetArm(Object.assign({k:'av7'},x),line,'',true);}
function hubAvQ1(i,lead){
 var S7=HUB_AV7[i];
 return hubAvAsk({step:'q1',i:i},(lead?lead+' ':'')+S7.lead+' '+S7.q[0]);}
/* the avatar symbol, or "set up my avatar", while it is not finished */
function hubAvStart(){
 if(showOnly())return hubExample();
 var i=hubAvAt();
 if(i>0&&i<HUB_AV7.length){
  var did=HUB_AV7.slice(0,i).map(function(p){return p.nm;});
  var said=did.length>3?HUB_AV7_NUM[i]+' parts':did.length>1?did.slice(0,-1).join(', ')+' and '+did[did.length-1]:did[0];
  var nx=HUB_AV7[i].nm;
  return hubAvAsk({step:'back',i:i},'Welcome back to your avatar. We did '+said+'. '+nx.charAt(0).toUpperCase()+nx.slice(1)+hubAvIs(i)+' next. Ready?');}
 if(i===0&&String((CURP.avatar||{}).description||'').trim())return hubAvQ1(0,'');
 return hubAvAsk({step:'ready',i:0},HUB_AV7_HELLO);}
/* ---------------- the avatar button (ui/fivebuttons.js) ----------------
   Its press is her first press: one welcome. The voice says the whole line and
   the band shows the question alone. */
function hubAvShort(x){
 if(x.step==='ready')return 'Welcome to your avatar setup. Ready to begin?';
 if(x.step==='back')return 'Welcome back to your avatar. Ready?';
 return String(x.line).replace(/^(?:(?:Got it|Kept|Good one|Okay, that stays out|Okay, we can leave that one|Okay)\. )+/,'').replace(/^(?:First part, home and money|Next, the things you enjoy|Now work|Now your people|Next, speaking up|Now how they see things|Last one)\. /,'');}
function hubAvChoices(x,armed){
 /* a press is not the other microphone hearing the last yes */
 var turn=function(label,v){return fvGo(label,function(){HUB.done=null; hubTry(v||label);});}, go;
 if(armed)go=x.step==='vision'?[turn('Keep it','yes'),turn('Say it again','no')]:x.step==='keep'?[turn('Keep it','yes'),turn('Leave it out','no')]:[turn('Yes'),turn('No')];
 else if(x.step==='ready'||x.step==='back')go=[turn('Ready'),turn('Later','no')];
 else if(x.step==='stay')go=[turn('Now'),turn('Another day')];
 else go=fvOwnGo();
 return {line:hubAvShort(x),go:go};}
/* HER LINE CLEARS THE CIRCLE. A line of this talk can take two rows or more, so the row of symbols goes down by
   what the line needs, never past the foot of the page, and comes back for a short one */
function hubAvRoom(row){
 var box=document.getElementById('fvband'), face=document.getElementById('srcface'), stage=document.getElementById('stage');
 if(!box||box.getAttribute('data-k')!=='avatar'||!face||!stage||!face.getClientRects().length){if(row.__av){row.style.top=''; row.__av=0;} return false;}
 var f=face.getBoundingClientRect(), r=row.getBoundingClientRect(), rim=window.SrcFace&&SrcFace.rim&&SrcFace.rim();
 /* the glass, and the engraved band round it where it is drawn */
 var foot=f.top+f.height/2+(rim&&rim.on?Math.max(Math.min(f.width,f.height)/2,rim.rf+44):Math.min(f.width,f.height)/2+12);
 var cur=parseFloat(getComputedStyle(row).top)||0, base=window.innerWidth>720?0:parseFloat(FV.top)||0;
 var over=foot+2-box.getBoundingClientRect().top, room=stage.getBoundingClientRect().bottom-r.bottom-8;
 var to=Math.round(Math.max(base,cur+Math.min(over,room)));
 if(Math.abs(to-cur)>1){row.style.top=to+'px'; row.__av=1;}
 return row.__av===1;}
function hubAvPress(){
 var a=HUB.armed, q=HUB.set, x=a&&a.kind==='set'&&a.k==='av7'&&hubStaged(a)?a:q&&q.k==='av7'&&q.pid===CURP.id&&Date.now()-q.at<=HUB_SET_MS?q:null, line;
 if(x){x.at=Date.now(); line=x.line;}
 else{HUB.armed=null; HUB.set=null; line=hubAvStart(); x=HUB.set;}
 if(!x)return false;
 /* a record loaded after the app opened shows the wordless ring until it is pressed: she is there when she speaks */
 if(typeof stHello==='function')stHello();
 fvMark('avatar'); x.fb='avatar';
 fvShow('avatar',hubAvChoices(x,x===HUB.armed));
 fvSay(line);
 return true;}
/* "what is this", at the avatar button or in the middle of a talk */
function hubAvLong(){
 if(hubAvNew())return 'Your avatar is the person you\u2019ve always wanted to become. We build them one part of your life at a time, and you can stop whenever you like.';
 var t=HUB_AV_HELLO.replace(/ Ready\?$/,'');
 return hubSetLeft().length===1?t.replace(/I'll ask who you want to become, then what holds you back\.$/,'One question is left.'):t;}
/* part i is finished: the place moves on before they are asked whether to */
function hubAvStayAt(i,lead){
 hubAvPut({i:i+1});
 if(i+1>=HUB_AV7.length)return hubAvDone(lead);
 return hubAvAsk({step:'stay',i:i+1},(lead?lead+' ':'')+HUB_AV7_STAY[i]);}
function hubAvDone(lead){
 var say=(lead?lead+' ':'')+'That\u2019s all seven. This is who you\u2019re building, and your releases and rituals lean that way now.';
 return hubSetRitOffer(say)||say;}
function hubAvKeptAt(){
 var i=hubAvAt()||0;
 if(!i)return 'Okay. Your place is kept. '+(String((CURP.avatar||{}).description||'').trim()?'Home and money is next.':'We can start whenever you like.');
 var j=Math.min(i,HUB_AV7.length-1);
 return 'Okay. Your place is kept. We\u2019re '+HUB_AV7_NUM[i]+(i===1?' part':' parts')+' in, and '+HUB_AV7[j].nm+hubAvIs(j)+' next.';}

/* the person they want to become */
function hubAvVision(v){
 var text=String(v).trim().replace(/\s+/g,' '), cap=AV_CAP.description;
 if(/^(?:not\b|i don'?t\b|i do not\b|never\b|nothing like\b)/i.test(text)){
  var w=HUB_AV7_WANT.filter(function(r){return r[0].test(text.toLowerCase());})[0];
  if(w)return hubAvArm({step:'vision',i:0,text:w[1].charAt(0).toUpperCase()+w[1].slice(1)},hubAvQt(text)+'. Is '+w[1]+' the person you want to become?');
  return hubAvAsk({step:'vision',i:0},'That\u2019s who you don\u2019t want to be. Who do you want to be instead?');}
 if(text.length>cap)return hubAvAsk({step:'vision',i:0},'I can keep about '+cap+' characters. Give me the heart of it?');
 var q=hubAvQt(text);
 return hubAvArm({step:'vision',i:0,text:text},(text.split(' ').length<=14?q+'. Keep that':'Keep what you just said')+' as who you want to become?');}

/* every turn while one of these questions waits. True when it was taken here */
function hubAvTake(v,t,x,armed){
 /* a death or tears put the setup away; the turn is the talk's */
 if((typeof HUBS_TEARS!=='undefined'&&HUBS_TEARS.test(v))||(typeof HUBS_LOSS!=='undefined'&&HUBS_LOSS.test(v)))return false;
 var say=function(l){hubSay(l); return true;};
 if(HUBA_STOP.test(t))return say(hubAvKeptAt());
 var yes=HUB_YES.test(t)||HUBS_READY.test(t)||HUBA_ON.test(t), no=HUB_NO.test(t);
 /* not an answer: the question stays where it was, and nothing is kept from it */
 var q=x.line.replace(/^(?:I mean the person you want to become, and a few words are enough\. )+/,'').replace(/^(?:(?:Got it|Kept|Good one|Okay, that stays out|Okay, we can leave that one|Okay)\. )+/,'');
 var wait=function(line){x.at=Date.now(); if(armed)HUB.armed=x; else HUB.set=x; if(line)hubSay(line); return true;};
 if(hubSetHush(v)==='hush'||HUBA_HOLD.test(t))return wait('');
 if(HUBS_AGAIN.test(t)&&!yes)return wait(q);
 if(HUBS_ASK.test(t)||/\b(?:can you hear me|what do you mean|are you there)\b/.test(t))return wait('I mean the person you want to become, and a few words are enough. '+q);
 if(armed){
  var some=x.step==='keep'&&t.match(/^(?:(?:keep|just|only) )?(?:the )?first( two| one)?(?: one| ones)?(?: only)?$/);
  if(some){x.tags=x.tags.slice(0,/two/.test(some[1]||'')?2:1); x.some=x.tags.length; hubAnswer('confirm',x); return true;}
  if(yes){if(hubStaged(x))hubAnswer('confirm',x); else{x.at=Date.now(); HUB.armed=x; hubSay(x.line);} return true;}
  if(no){hubAnswer('decline',x); return true;}}
 /* a request for something else is that request, and the setup waits where it was */
 if(t.split(' ').length<=5&&!yes&&!no&&hubIntent(v,{running:hubRunning()}))return false;
 if(armed){x.at=Date.now(); HUB.armed=x; return say(x.line);}
 var i=x.i;
 if(x.step==='ready'||x.step==='back'){
  if(no)return say('Okay. It\u2019s here when you want it.');
  if(!yes)return false;
  if(x.step==='back'||String((CURP.avatar||{}).description||'').trim())return say(hubAvQ1(i,''));
  hubAvPut({i:0});
  return say(hubAvAsk({step:'vision',i:0},HUB_AV7_VISION));}
 if(x.step==='stay'){
  if(no)return say(hubAvKeptAt());
  if(yes)return say(hubAvQ1(i,''));
  return false;}
 if(x.step==='vision'){
  if(yes||no||t.length<3)return say(hubAvAsk(x,x.line));
  return say(hubAvVision(v));}
 var idk=/^(?:(?:um|uh) )?(?:i don'?t know|dunno|idk|not sure|no idea|skip|pass|nothing)$/.test(t);
 if(x.step==='q1')return say(hubAvAsk({step:'q2',i:i,a:idk?[]:[v]},HUB_AV7[i].q[1]));
 if(x.step==='q2'){
  var said=(x.a||[]).concat(idk?[]:[v]), leave='';
  /* what they stop listening to is something they are leaving, never a word to grow toward */
  if(i===5){
   said=x.a||[]; leave=idk?'':hubAvBare(v);
   if(leave.length>=200||hubAvPerson(leave))leave='';
   if(leave&&!/^I\b/.test(leave))leave=leave.charAt(0).toLowerCase()+leave.slice(1);}
  var tags=hubAvPhrases(said);
  var not=!!tags.length&&tags.every(function(s){return HUBA_NEG.test(s);});
  if(leave&&not){tags=tags.concat([leave]).slice(0,3); leave='';}
  if(!tags.length){
   if(leave)return say(hubAvLeave(i,'',leave,''));
   return say(hubAvStayAt(i,'Okay, we can leave that one.'));}
  return say(hubAvArm({step:'keep',i:i,tags:tags,not:not,leave:leave},hubAvBack(i,tags,not)));}
 if(x.step==='oppsay'){
  var theirs=String(v).trim().replace(/[.!?]+$/,'');
  if(idk||no||yes||!theirs)return say(hubAvStayAt(i,'Okay.'));
  if(theirs.length>=200)return say(hubAvAsk(x,'Say that one a bit shorter?'));
  return say(x.not?hubAvArm({step:'pair',i:i,be:theirs,notbe:x.word},'Is '+hubAvQt(theirs)+' what you want instead?')
   :hubAvArm({step:'pair',i:i,be:x.word,notbe:theirs},hubAvQt(hubAvUp(theirs))+'. Is that what you\u2019re leaving behind?'));}
 return false;}

/* read back, three ways in turn */
function hubAvBack(i,tags,not){
 var L=hubAvList(tags), as=not?' as things you\u2019re leaving':'', w=i%3;
 if(w===1)return 'I\u2019d keep '+L+as+'. Would you?';
 if(w===2)return hubAvList([hubAvUp(tags[0])].concat(tags.slice(1)))+(as?','+as:'')+'. Did I get that right?';
 return 'So, '+L+(as?','+as:'')+'. Keep '+(tags.length>1?'those':'that')+'?';}
function hubAvLeave(i,be,leave,lead){
 return hubAvArm({step:'leave',i:i,be:be,notbe:leave},(lead?lead+' ':'')+hubAvQt(hubAvUp(leave))+'. Is that one you\u2019re leaving behind?');}
/* what they are leaving, with nothing to set against it, goes where the page keeps what holds them back */
function hubAvShed(words){
 var av=CURP.avatar||avatarBlank(), l=String(av.shedDescription||'').split('; ').filter(Boolean);
 words.forEach(function(w){if(l.indexOf(w)<0&&l.concat([w]).join('; ').length<=AV_CAP.shedDescription)l.push(w);});
 return avShedPut({shedName:av.shedName,shedDescription:l.join('; ')});}
/* after a keep: the other side, always as a question, three in the whole setup at most */
function hubAvOpposite(a,lead){
 if(a.leave)return hubAvLeave(a.i,a.tags[0],a.leave,lead);
 var m=hubAvMark()||{}, used=m.opp|0, w=a.tags[0], low=w.toLowerCase();
 /* one of the three is held for work and one for what they live for, until those parts have been */
 var crown=a.i<6?1:0, table=(a.i<2?1:0)+crown;
 var ask=function(arm,x,line){hubAvPut({opp:(m.opp|0)+1}); return (arm?hubAvArm:hubAvAsk)(x,lead+' '+line);};
 if(a.some)return hubAvStayAt(a.i,lead);
 if(a.not){
  if(used>=HUB_AV7_OPPS)return hubAvShed(a.tags)?hubAvStayAt(a.i,lead):HUB_SET_NOT;
  var want=HUB_AV7_WANT.filter(function(r){return r[0].test(low);})[0];
  if(want)return ask(true,{step:'pair',i:a.i,be:want[1],notbe:w},'You said '+hubAvQt(w)+'. Is '+want[1]+' what you want instead?');
  return ask(false,{step:'oppsay',i:a.i,word:w,not:true},'You said '+hubAvQt(w)+'. What do you want instead?');}
 /* never of something done for fun */
 if(used>=HUB_AV7_OPPS||a.i===1)return hubAvStayAt(a.i,lead);
 var had=((CURP.avatar||{}).pairs||[]).map(function(p){return p.notbe;});
 for(var k=0;used+(a.i===2?crown:table)<HUB_AV7_OPPS&&k<a.tags.length;k++){var L=a.tags[k].toLowerCase(), opp=HUB_AV7_OPP.filter(function(r){return r[0].test(L)&&had.indexOf(r[1])<0;})[0];
  if(opp)return ask(true,{step:'pair',i:a.i,be:a.tags[k],notbe:opp[1]},'You said '+hubAvQt(L.match(opp[0])[0])+'. Is '+opp[1]+' what you\u2019re leaving behind?');}
 /* work, and what they live for */
 if(a.i===6||(a.i===2&&used+crown<HUB_AV7_OPPS))return ask(false,{step:'oppsay',i:a.i,word:w},a.i===6?'On a bad day, what gets in the way?':'On a bad day, what do you do instead?');
 return hubAvStayAt(a.i,lead);}

/* ---------------- the yes and the no ---------------- */
function hubAvSaveTags(b,tags){
 return avRecWrite(function(av){
  av.tags=av.tags||{}; var t=av.tags[b]||{add:[],off:[]};
  t.add=(t.add||[]).concat(tags.filter(function(w){return (t.add||[]).indexOf(w)<0;})).slice(-AV_CAP.tags);
  t.off=(t.off||[]).filter(function(w){return tags.indexOf(w)<0;});
  av.tags[b]=t;},'Saved.');}
/* the pair goes on the avatar only. The journal is not written: they were not asked about that */
function hubAvSavePair(b,be,notbe){
 return avRecWrite(function(av){
  if(!av.pairs.some(function(p){return p.seat===b&&p.be===be&&p.notbe===notbe;}))av.pairs.push({be:be,notbe:notbe,seat:b,id:avatarNewId()});
  av.built=true; if(!av.at)av.at=new Date().toISOString(); if(av.status==='draft')av.status='active';},'Saved.');}
function hubAvRun(a){
 var ok=false;
 if(a.step==='vision'){
  var v=CURP.avatar||avatarBlank();
  ok=avIdPut({name:v.name,title:v.title,description:a.text});
  if(!ok)return HUB_SET_NOT;
  HUB.did=true; hubAvPut({i:0,y:0,opp:0}); return hubAvQ1(0,hubAvAck(false));}
 if(a.step==='keep'){
  /* what they are leaving is not a word to grow toward: it waits for its other side */
  ok=a.not||hubAvSaveTags(HUB_AV7[a.i].b,a.tags);
  if(!ok)return HUB_SET_NOT;
  HUB.did=true; return hubAvOpposite(a,hubAvAck(a.not||!!a.leave||HUBA_HURT.test(a.tags.join(' '))));}
 ok=a.be?hubAvSavePair(HUB_AV7[a.i].b,a.be,a.notbe):hubAvShed([a.notbe]);
 if(!ok)return HUB_SET_NOT;
 /* a pair names what they are leaving */
 HUB.did=true; return hubAvStayAt(a.i,hubAvAck(true));}
function hubAvNo(a){
 if(a.step==='vision')return hubAvAsk({step:'vision',i:0},'Okay, that stays out. '+HUB_AV7_VISION);
 return hubAvStayAt(a.i,'Okay, that stays out.');}

/* ---------------- "you're close", 2 January ----------------
   His words: "you're close to like releasing your child mask on your anxiety.
   That, do you want to release it?" Said only off what the record shows: what a
   release of theirs has let go of under a mask (its receipts, run to the end)
   against what is still carried there. A number that moved for any other reason
   counts for nothing. Once a day at most, on coming back (ui/cqname.js), and a
   mask they said no to is not offered again. */
var HUB_CLOSE_KEY='source.youreclose', HUB_CLOSE_MIN=3, HUB_CLOSE_SHARE=0.7;
function hubCloseMem(){try{var o=JSON.parse(STORE.get(HUB_CLOSE_KEY)||'{}')[CURP.id]; return o&&typeof o==='object'?o:{};}catch(e){return {};}}
function hubCloseMark(k,v){try{var o=JSON.parse(STORE.get(HUB_CLOSE_KEY)||'{}'); if(!o||typeof o!=='object')o={};
 var m=o[CURP.id]||(o[CURP.id]={}); if(k==='no')(m.no||(m.no={}))[v]=1; else m[k]=v; STORE.set(HUB_CLOSE_KEY,JSON.stringify(o));}catch(e){}}
function hubCloseOf(r,rc,no){
 if(!r||r.unread)return null;
 var held=r.carrying||[], left={}, done={}, best=null;
 held.forEach(function(n){left[n.i]=1;});
 (rc||[]).forEach(function(c){if(c&&!c.halted&&!c.undone)(c.addr||[]).forEach(function(i){if(BY[i]&&!left[i])done[i]=1;});});
 (r.maskRing||[]).forEach(function(m){
  if(no&&no[m.nm])return;
  var l=held.filter(function(n){return m.bands.indexOf(n.b)>=0;});
  var d=Object.keys(done).filter(function(i){return m.bands.indexOf(BY[i].b)>=0;}).length, share=l.length?d/(d+l.length):0;
  if(d>=HUB_CLOSE_MIN&&share>=HUB_CLOSE_SHARE&&(!best||share>best.share))best={m:m.nm,l:l,share:share};});
 if(!best)return null;
 var feel=''; best.l.some(function(n){return !!(feel=hubFeels([n.i]));});
 if(!feel)return null;
 var row=MASKS.filter(function(x){return x.nm===best.m;})[0];
 return {mask:best.m,ids:best.l.map(function(n){return n.i;}),
  line:'You\u2019re close to releasing your '+maskSay(best.m)+' mask on '+feel+'.'+(row&&row.v?' That\u2019s the part that '+row.v+'.':'')+' Do you want to release it?'};}
/* what may be said now, or null */
function hubClose(){
 if(!CURP||showOnly()||typeof QUICK_RELEASE_ENABLED!=='undefined'&&!QUICK_RELEASE_ENABLED)return null;
 var m=hubCloseMem(); if(m.day===new Date().toDateString())return null;
 var b=meterBudget(CURP); if(!b.allow||!(b.left>0))return null;
 try{var c=hubCloseOf(compute(),rcptOf(CURP.id,false),m.no);
  return c&&(typeof srcLineOk!=='function'||srcLineOk(c.line,{kind:'reading'}))?c:null;}catch(e){return null;}}
/* it was said: spent for today, and its yes and no wait */
function hubCloseHeard(c){
 hubCloseMark('day',new Date().toDateString());
 if(!HUB.armed&&!HUB.set){hubSetArm({k:'close',ids:c.ids,mask:c.mask,say:c.line},'Do you want to release it?','',true);}}
/* a yes or a no is the app's. Anything else leaves the offer and is the talk's */
function hubCloseTake(v,t,x){
 var y=hubSetYes(v);
 if(HUB_YES.test(t)||HUBS_READY.test(t)||/^(?:release it|i do|yes release it)$/.test(t)||y&&!y.rest){if(hubStaged(x)){hubAnswer('confirm',x); return true;} return false;}
 if(HUB_NO.test(t)){hubAnswer('decline',x); return true;}
 return false;}
