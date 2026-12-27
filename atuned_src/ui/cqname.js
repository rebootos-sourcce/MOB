/* ============================================================
   CQ ASKS WHAT TO CALL THEM, ONCE. engine/cqname.js has the ruling and reads
   the answer. The question is the opener the first time there is no name, so
   nothing is added to CQ's screen. It is spent when it was heard or they have
   said something to it, and kept once for this browser, so it is never asked
   on its own again. Not per profile: a blank record that was never saved gets
   a new id on every load, and she asked again each time. A story told instead of an answer is a story.

   THE VOICE NEVER GETS A NAME (ui/auth.js authVoiceText strips it), so a name
   CQ is unsure of cannot be read back aloud. Typed, the line shows it. With
   the microphone on she asks for it again in a form that leaves no doubt.
   ============================================================ */
var CQN={out:null,done:null,heard:null,pend:null,mem:false};
var CQN_ASK='Hey. What should I call you?';
var CQN_AGAIN='I want to get your name right. Say call me, then your name.';
var CQN_KEY='source.cqname';
function cqNameAsked(){
 if(CQN.mem)return true;
 try{return localStorage.getItem(CQN_KEY)==='1';}catch(e){return false;}}
function cqNameSpend(){
 CQN.mem=true;
 try{localStorage.setItem(CQN_KEY,'1');}catch(e){}}
/* the one first name CQ, the release greeting and the top bar all use */
function cqCallName(p){
 p=p||(typeof CURP!=='undefined'?CURP:null); if(!p)return '';
 var f=String((p.who&&p.who.first)||'').trim()||ownName(p.name);
 f=f.split(/[\s,]+/)[0];
 return f&&SRC_MODEL_NOT_NAMES.indexOf(f.toLowerCase())<0?capName(f):'';}
/* the opener's line while the question is theirs to answer, '' otherwise */
function cqNameQuestion(){
 if(typeof CURP==='undefined'||!CURP||(typeof showOnly==='function'&&showOnly())||cqCallName())return '';
 if(CQN.done===CURP.id)return '';
 if(CQN.out!==CURP.id){if(cqNameAsked())return ''; CQN.out=CURP.id;}
 return CQN_ASK;}
/* THE NEXT THING SAID AFTER IT AND NOTHING LATER, 27 December: the question was still open turns into a talk, a one word
   answer to another question became his name, and "Good to meet you, Beers." was said. Any other line of hers closes it */
function cqNameWaiting(){
 if(!CURP||CQN.out!==CURP.id||CQN.done===CURP.id)return false;
 var said=(typeof hubTalked==='function'?hubTalked(SRC_CHAT):SRC_CHAT).filter(function(r){return r.w==='src'&&r.q&&!r.mp;});
 var last=said.length?said[said.length-1].q:'';
 return last?last===CQN_ASK||last===CQN_AGAIN:CQN.heard===CURP.id;}
/* a word she has just used is not their name */
function cqNameHers(name){
 var said=(typeof hubTalked==='function'?hubTalked(SRC_CHAT):SRC_CHAT).filter(function(r){return r.w==='src'&&r.q&&r.q!==CQN_ASK&&r.q!==CQN_AGAIN;}).slice(-3);
 return said.some(function(r){return new RegExp('\\b'+name+'\\b','i').test(r.q);});}
/* what these words would do to the name: null when they are not about it */
function cqNameMeans(v){
 if(typeof CURP==='undefined'||!CURP||(typeof showOnly==='function'&&showOnly())||HUB.story||HUB.armed||HUB.set||HUB.pressing)return null;
 if(typeof stSafe==='function'&&stSafe()||typeof srcSafe==='function'&&srcSafe(v))return null;
 if(CQN.pend&&CQN.pend.pid===CURP.id){
  var s=String(v).replace(/[\u2018\u2019]/g,"'").trim().replace(/[.!?]+$/,'');
  if(/^(?:yes|yeah|yep|yup|correct|that's (?:right|it|me)|thats (?:right|it|me)|right|it is|you did|you got it)(?:,? (?:please|thanks))?$/i.test(s))return {name:CQN.pend.name,sure:true,asked:true};
  var fix=cqNameRead(s.replace(/^(?:no|nope|nah)\b[,.]? */i,''),true);
  if(/^(?:no|nope|nah)\b/i.test(s))return fix&&fix.name?{name:fix.name,sure:true,asked:true}:{no:true};
  return fix;}
 var waiting=cqNameWaiting(), r=cqNameRead(v,waiting);
 if(r&&waiting&&r.name&&!/^(?:please |just )?(?:call me|my name)/i.test(String(v).trim())&&cqNameHers(r.name))return null;
 if(r)r.asked=waiting;
 return r;}
/* asked by the doors that only hand hub requests on. Words that are not about
   the name end the question there: the story comes first */
function cqNameWants(v){
 if(cqNameMeans(v))return true;
 cqNamePassed(); return false;}
function cqNamePassed(){
 CQN.pend=null;
 if(!CURP||CQN.out!==CURP.id||CQN.done===CURP.id)return;
 var seen=CQN.heard===CURP.id||SRC_CHAT.some(function(r){return r.q===CQN_ASK;});
 CQN.done=CURP.id; if(seen)cqNameSpend();}
function cqNameKeep(name){
 var w=CURP.who||(CURP.who={}), was=w.first;
 w.first=name;
 if(!pSave()){w.first=was; status('Not saved. '+(SAVE_ERR||'Your browser refused the write.'),'fail'); return false;}
 if(typeof pselOwnSync==='function')pselOwnSync();
 return true;}
/* one turn, from hubTake: true when it was about the name and is answered */
function cqNameTake(v){
 if(HUB.pressing)return false;
 var r=cqNameMeans(v);
 if(!r){cqNamePassed(); return false;}
 var first=r.asked, had=cqCallName();
 CQN.pend=null; CQN.done=CURP.id; cqNameSpend();
 if(r.no){hubSay('That\u2019s fine. What\u2019s going on?','talk'); return true;}
 if(!r.sure){
  if(typeof ST_WANT_LISTEN!=='undefined'&&ST_WANT_LISTEN){CQN.done=null; hubSay(CQN_AGAIN,'talk');}
  else{CQN.pend={pid:CURP.id,name:r.name}; hubSay('Did I get that right, '+r.name+'?','talk');}
  return true;}
 if(!cqNameKeep(r.name)){hubSay('I couldn\u2019t save that. Nothing has changed.','talk'); return true;}
 hubSay(first&&!had?'Good to meet you, '+r.name+'. What\u2019s going on?':'Okay, '+r.name+'. I\u2019ll call you that.','talk');
 return true;}
