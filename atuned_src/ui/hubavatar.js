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

   Where they got to is a mark in this browser, not on the record. Every turn
   here is answered by the app: none of it is sent to the talk.

   OVERRIDDEN, 2 January: the welcome of 25 December ("Welcome to setting up
   your avatar ... Congratulations") and its two questions, for a first setup.
   ============================================================ */
var HUB_AV7_KEY='source.avatarseven';
var HUB_AV7_HELLO='Welcome to your avatar setup. Your avatar is the person you\u2019ve always wanted to become. We build them one part of your life at a time, and you can stop whenever you like. Ready to begin?';
var HUB_AV7_VISION='Picture someone you\u2019ve always wanted to become. Tell me about them, as much as you like.';
var HUB_AV7_STAY='Keep going, or stop here?';
var HUB_AV7_NUM=['no','one','two','three','four','five','six','seven'];
/* Root to Crown, in the order of BANDS from the bottom up */
var HUB_AV7=[
 {b:'Root',nm:'home and money',lead:'First part, home and money.',q:['When the bills come in, what does that person do?','And what would someone in the house see?']},
 {b:'Sacral',nm:'the things you enjoy',many:true,lead:'Next, the things you enjoy.',q:['What does that person make or do just because they like it?','And how do they feel while they\u2019re doing it?']},
 {b:'Solar',nm:'work',lead:'Now work.',q:['At work, or anywhere something has to get done, what does that person do?','And when it goes wrong?']},
 {b:'Heart',nm:'your people',many:true,lead:'Now your people.',q:['With the ones they love, what is that person like?','What would one of them say about that person?']},
 {b:'Throat',nm:'speaking up',lead:'Next, speaking up.',q:['When something needs saying, how does that person say it?','Who do they say it to first?']},
 {b:'3rd Eye',nm:'how you see things',lead:'Now how they see things.',q:['When it\u2019s unclear, how does that person work out what\u2019s true?','And what do they stop listening to?']},
 {b:'Crown',nm:'what you live for',lead:'Last one.',q:['What does that person live for?','Tell me one thing about that.']}];
/* the few opposites said plainly; anything else is asked, never guessed */
var HUB_AV7_OPP=[[/\bcalm\b/,'snapping'],[/\bpatient\b/,'snapping'],[/\bpresent\b/,'being somewhere else']];
var HUB_AV7_WANT=[[/\b(?:yell|shout|snap)/,'calm'],[/\bavoid/,'facing it'],[/\bhid(?:e|es|ing)\b/,'being honest about it'],[/\bpanic/,'calm']];
var HUBA_NEG=/^(?:not\b|no longer\b|never\b|doesn'?t\b|does not\b|don'?t\b|do not\b|stop(?:s|ped)? \w+ing\b|nobody\b|without\b|isn'?t\b|won'?t\b)/i;
var HUBA_STOP=/^(?:(?:ok|okay|yes|yeah|no|lets|let's) )?(?:stop|stop here|stop for now|pause|pause here|not now|later|maybe later|that's enough|thats enough|enough|done for now|im done|i'm done)(?: (?:for now|for today|please))?$/;
var HUBA_HOLD=/^(?:(?:um|uh|hm+|ok|okay) )?(?:hold on|hang on|one (?:sec|second|moment|minute)|give me (?:a )?(?:sec|second|moment|minute)|let me think|thinking|wait|hmm+)(?: (?:a )?(?:sec|second|moment|minute|please))?$/;
var HUBA_ON=/^(?:(?:yes|yeah|yep|sure|ok|okay) )?(?:keep going|go|go on|continue|carry on|next|keep on|let's go|lets go|ready|i'm ready|im ready)(?: please)?$/;

function hubAvIs(i){return HUB_AV7[i].many?' are':' is';}
function hubAvMark(){try{var o=JSON.parse(STORE.get(HUB_AV7_KEY)||'{}')[CURP.id]; return o&&typeof o==='object'?o:null;}catch(e){return null;}}
function hubAvPut(m){try{var o=JSON.parse(STORE.get(HUB_AV7_KEY)||'{}'); if(!o||typeof o!=='object')o={}; o[CURP.id]=m; STORE.set(HUB_AV7_KEY,JSON.stringify(o));}catch(e){}}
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
function hubAvList(a){var q=a.map(hubAvQt); return q.length>1?q.slice(0,-1).join(', ')+' and '+q[q.length-1]:q[0]||'';}
/* the short things in their answers, in their own words: the first of each answer, then the rest, three at most */
function hubAvPhrases(answers){
 var first=[], rest=[];
 answers.forEach(function(a){
  String(a).split(/[.;!?]+|,| and (?!then\b)| but /i).map(function(s){
   return s.trim().replace(/^(?:(?:um+|uh+|well|so|and|but|yeah|yes|okay|ok|like|honestly|just|i think|i guess|they|they're|they are|he|he's|he is|she|she's|she is|that person|somebody|someone|would|will|is|are)\b[ ,]*)+/i,'').replace(/["\u201c\u201d]/g,'').trim();})
  .filter(function(s){return s&&s.length<=AV_CAP.tag&&!/^(?:i don'?t know|dunno|idk|not sure|skip|pass|nothing)$/i.test(s);})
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
/* part i is finished: the place moves on before they are asked whether to */
function hubAvStayAt(i,lead){
 hubAvPut({i:i+1});
 if(i+1>=HUB_AV7.length)return hubAvDone(lead);
 return hubAvAsk({step:'stay',i:i+1},(lead?lead+' ':'')+HUB_AV7_STAY);}
function hubAvDone(lead){
 var say=(lead?lead+' ':'')+'That\u2019s all seven. Your avatar is set up, and your releases and rituals now lean toward it.';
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
 var q=x.line.replace(/^(?:I mean the person you want to become, and a few words are enough\. )+/,'').replace(/^(?:Kept|Okay, that stays out|Okay)\. /,'');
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
  var tags=hubAvPhrases((x.a||[]).concat(idk?[]:[v]));
  if(!tags.length)return say(hubAvStayAt(i,'Okay, we can leave that one.'));
  var not=tags.every(function(s){return HUBA_NEG.test(s);});
  return say(hubAvArm({step:'keep',i:i,tags:tags,not:not},'I heard '+hubAvList(tags)+'. Keep '+(tags.length>1?'those':'that')+(not?' as things you\u2019re leaving?':'?')));}
 if(x.step==='oppsay'){
  var theirs=String(v).trim().replace(/[.!?]+$/,'');
  if(idk||no||yes||!theirs)return say(hubAvStayAt(i,'Okay.'));
  if(theirs.length>=200)return say(hubAvAsk(x,'Say that one a bit shorter?'));
  return say(x.not?hubAvArm({step:'pair',i:i,be:theirs,notbe:x.word},'Is '+hubAvQt(theirs)+' what you want instead?')
   :hubAvArm({step:'pair',i:i,be:x.word,notbe:theirs},'Is '+hubAvQt(theirs)+' the thing you\u2019re leaving?'));}
 return false;}

/* after a keep: the other side of the first thing kept, always as a question */
function hubAvOpposite(a){
 var w=a.tags[0], low=w.toLowerCase(), lead=a.some?'Kept the first '+(a.some===1?'one':HUB_AV7_NUM[a.some])+'.':'';
 if(a.some)return hubAvStayAt(a.i,lead);
 if(a.not){
  var want=HUB_AV7_WANT.filter(function(r){return r[0].test(low);})[0];
  if(want)return hubAvArm({step:'pair',i:a.i,be:want[1],notbe:w},'You said '+hubAvQt(w)+'. Is '+want[1]+' what you want instead?');
  return hubAvAsk({step:'oppsay',i:a.i,word:w,not:true},'You said '+hubAvQt(w)+'. What do you want instead?');}
 /* a word with a plain opposite is taken from anything they kept, before one has to be asked for */
 for(var k=0;k<a.tags.length;k++){var L=a.tags[k].toLowerCase(), opp=HUB_AV7_OPP.filter(function(r){return r[0].test(L);})[0];
  if(opp)return hubAvArm({step:'pair',i:a.i,be:a.tags[k],notbe:opp[1]},'You said '+hubAvQt(L.match(opp[0])[0])+'. Is '+opp[1]+' the thing you\u2019re leaving?');}
 return hubAvAsk({step:'oppsay',i:a.i,word:w},'You said '+hubAvQt(w)+'. What\u2019s the opposite of that, for you?');}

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
  HUB.did=true; hubAvPut({i:0}); return hubAvQ1(0,'Kept.');}
 if(a.step==='keep'){
  /* what they are leaving is not a word to grow toward: it waits for its other side */
  ok=a.not||hubAvSaveTags(HUB_AV7[a.i].b,a.tags);
  if(!ok)return HUB_SET_NOT;
  HUB.did=true; return hubAvOpposite(a);}
 ok=hubAvSavePair(HUB_AV7[a.i].b,a.be,a.notbe);
 if(!ok)return HUB_SET_NOT;
 HUB.did=true; return hubAvStayAt(a.i,'Kept.');}
function hubAvNo(a){
 if(a.step==='vision')return hubAvAsk({step:'vision',i:0},'Okay, that stays out. '+HUB_AV7_VISION);
 return hubAvStayAt(a.i,'Okay, that stays out.');}
