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
var CQN={out:null,done:null,heard:null,pend:null,mem:false,welcome:null,parked:null};
var CQN_ASK='Hey. What should I call you?';
var CQN_AGAIN='I want to get your name right. Say call me, then your name.';
var CQN_LATER='Before we go on, what should I call you?';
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
/* THE FIRST ARRIVAL IS WELCOMED, ONCE, 28 December, his words (DECISIONS.md). It takes the opener's place for a
   person landing for the very first time: armed only by tabLandFirst, never for a worked example or a record that
   holds a story, and spent when it was heard or once they have said something. Their name is asked when CQ has
   none. Then ONE QUESTION, 1 January, "after the summary page, they're asked to go to CQ to kind of start their
   experience ... not dragging things on": one true thing they already told the quiz or the intake and a question
   about it, or, with nothing on the record, that said plainly and an open question. Their answer leads to one
   first thing, the avatar, offered with a yes or no and never started for them. This replaces the two-way offer of
   28 December (the team's pick, DECISIONS.md). Nothing is saved without their yes. */
var CQW_KEY='source.welcome', CQW_OPEN='Welcome to At\u00fcned';
var CQW_SAY='. You\u2019ve taken a big step into seeing what\u2019s been secretly running you. I\u2019m SeaQ, your guide.'
 +' Together we\u2019ll find the stories running your life, name them, and see how they work across your whole system.';
var CQW_NAME='What should I call you?';
var CQW_OPENQ='I don\u2019t know anything about you yet. What\u2019s been on your mind this week?';
/* the three answers said aloud, read after hubNorm */
var CQW_AVSAID=/^(?:yes )?(?:i want to |i would like to |let us )?(?:set up|setup|set it up|set that up|(?:(?:set up|build|make|create|start) )?(?:my |the |an )?avatar(?: setup)?)(?: (?:please|now))?$/;
/* a yes or a hello to an open question is not an answer to it yet */
var CQW_BARE=/^(?:yes|yeah|yep|sure|ok|okay|hi|hey|hello|hmm|good|sounds good|cool)(?: (?:there|seaq|thanks|thank you))?$/;
var CQW_TALKSAID=/^(?:yes )?(?:i want to |i would like to |let us )?(?:talk(?: and start (?:my|your|the|a) story)?|(?:my|the|a) story|start (?:my|the|a) story|start telling (?:my|a) story|tell (?:you )?(?:my|a) story|have a conversation|start talking)(?: (?:please|now))?$/;
function cqWelcomeSet(v){try{if(typeof STORE_BOUND!=='undefined'&&STORE_BOUND)STORE.set(CQW_KEY,v);}catch(e){}}
function cqWelcomeTold(){return !!(CURP&&CURP.story&&CURP.story.entries&&CURP.story.entries.length);}
function cqWelcomeArm(){
 if(typeof DEV_SKIP!=='undefined'&&DEV_SKIP&&!/(?:^|[?&])tour=1(?:&|$)/.test(location.search||''))return;
 if((typeof showOnly==='function'&&showOnly())||cqWelcomeTold())return;
 cqWelcomeSet('due');}
function cqWelcomeIs(q){return String(q||'').indexOf(CQW_OPEN)===0;}
/* the line CQ asked for their name with, either way it was asked */
function cqNameAsks(q){return q===CQN_ASK||q===CQN_AGAIN||q===CQN_LATER||(cqWelcomeIs(q)&&q.slice(-CQW_NAME.length)===CQW_NAME);}
function cqWelcomeAvatar(){return hubSetLeft().length===2;}
/* AFTER THE QUESTIONS THE OFFER IS THEIR STORY, 31 December (DECISIONS.md). They have read their Summary and come
   here to begin, so SeaQ starts on their lowest law, in the words the Summary used, and asks for one time. */
function cqWelcomeTell(){
 var reads=CURP&&CURP.intake&&CURP.intake.reads; if(!qzFromQuiz(reads))return '';
 var f=qzFull(reads);
 /* their own quiz answer is not read back at them in the first breath, and the welcome stays under 20 seconds */
 return 'Tell me about one '+(f.first?'recent '+qzIngOf(f.set)[f.first]:'thing that bothered you this week')+', and we\u2019ll start there.';}
/* answered in the app's own intake and not the quiz: the one law that came out lowest */
function cqWelcomeLaw(){
 if(!CURP||qzFromQuiz(CURP.intake&&CURP.intake.reads))return '';
 var sc=iqScore(CURP), names=Object.keys(sc); if(!names.length)return '';
 var low=names[0]; names.forEach(function(n){if(sc[n].score<sc[low].score)low=n;});
 if(names.every(function(n){return sc[n].score===sc[low].score;}))return '';
 return 'Your own answers put '+low+' lowest. When did that get tested this week?';}
function cqWelcomeNext(){return cqWelcomeTell()||cqWelcomeLaw()||(cqWelcomeAvatar()?CQW_OPENQ:'');}
/* the question on the end of a line, '' when it ends on none */
function cqWelcomeQ(line){
 if(line.slice(-CQW_OPENQ.length)===CQW_OPENQ)return 'What\u2019s been on your mind this week?';
 var t=cqWelcomeTell(), l=cqWelcomeLaw();
 if(t&&line.slice(-t.length)===t)return t.slice(t.indexOf('Tell me about'));
 if(l&&line.slice(-l.length)===l)return 'When did that get tested this week?';
 return '';}
/* a line carrying his welcome or the first question, the two the talk limit of 32 words would hold */
function cqWelcomeOwn(s){
 if((cqWelcomeIs(s)&&s.indexOf(CQW_SAY)>0)||s.slice(-CQW_OPENQ.length)===CQW_OPENQ)return true;
 if(!/start there\.$/.test(s))return false;
 var t=cqWelcomeTell(); return !!t&&s.slice(-t.length)===t;}
/* the welcome while it is owed, '' otherwise */
function cqWelcomeLine(){
 try{if(typeof STORE_BOUND==='undefined'||!STORE_BOUND||STORE.get(CQW_KEY)!=='due')return '';}catch(e){return '';}
 if(typeof CURP==='undefined'||!CURP||(typeof showOnly==='function'&&showOnly()))return '';
 if(cqWelcomeTold()||srcSpokenTo()){cqWelcomeSet('done'); return '';}
 var f=cqCallName(), ask=cqNameQuestion()?CQW_NAME:cqWelcomeNext();
 return CQW_OPEN+(f?', '+f:'')+CQW_SAY+(ask?' '+ask:'');}
/* the first question waits the way any offer CQ makes waits, with nothing drawn */
function cqWelcomeAsk(q){HUB.armed={at:Date.now(),kind:'welcome',pid:CURP.id,nocard:true,q:q};}
/* what these words answer the first question with: 'av', 'talk', 'no', 'dunno', 'bare', 'ask:<kind>', 'answer', or ''
   when they are a request of their own or a safety line */
function cqWelcomeMeans(v){
 if(typeof srcSafe==='function'&&srcSafe(v))return '';
 /* the person button pressed is the yes, and is not asked a second time */
 if(HUB.pressing)return v===HUB_TAP.avatar?'av':'';
 var t=hubNorm(v);
 if(!t)return '';
 if(CQW_TALKSAID.test(t))return 'talk';
 if(CQW_AVSAID.test(t))return 'av';
 if(CQ_LIGHT.test(t))return 'dunno';
 if(/^(?:(?:um|uh|well) )?(?:i (?:do not|don't) know|not sure|i'm not sure|i am not sure|no idea|nothing(?: really| much)?|not (?:much|a lot)|dunno|skip|pass)(?: (?:yet|really))?$/.test(t))return 'dunno';
 if(HUB_NO.test(t)||HUBS_STOP.test(t))return 'no';
 if(CQW_BARE.test(t))return 'bare';
 var kd=hubSetKind(v);
 /* a question a person puts to themselves is their answer */
 if(kd==='ask'&&/\b(?:i|my|me)\b/i.test(v)&&!/\b(?:you|we)\b/i.test(v))kd='';
 if(kd==='mean'||kd==='repeat'||kd==='pause'||kd==='who'||kd==='cross')return 'ask:'+kd;
 if(hubIntent(v,{}))return '';
 /* a real question is the talk's, which knows the answers */
 if(kd==='ask')return '';
 if(kd==='status'||kd==='hear')return 'ask:'+kd;
 return 'answer';}
/* A HURT IS MET, NEVER PITCHED AT, 1 January. SeaQ is a friend before she is a setup. Anything that happened or
   was felt goes to the open talk and nothing is offered with it (cqRestTake below offers later, if ever). The avatar
   is offered at once only when the first answer held nothing: "nothing much", "just looking" */
var CQ_LIGHT=/^(?:(?:um|uh|well|just|oh) )*(?:looking(?: around)?|checking (?:it|this|things) out|browsing|curious|nothing much|not much|not a lot|all good|i(?:'m| am) (?:good|fine|ok|okay|just looking|just curious|just checking)|fine|good|not really|same old)(?: (?:really|today|thanks|i guess|around))?$/;
/* words that say it hurt. Wide on purpose: a miss offers a setup to somebody hurting */
var CQ_HURT=/\b(?:died|dies|dead|death|funeral|passed away|miscarriage|lost|cry|cried|crying|tears|sobbing|hurt|hurts|shout\w*|yell\w*|scream\w*|humiliat\w*|bull(?:y|ied)|abus\w*|hit me|left me|divorce\w*|broke up|dumped|fired|laid off|cancer|sick|hospital|scared|afraid|panic\w*|ashamed|shame|angry|furious|hate\w*|alone|lonely|depress\w*|anxious|miss (?:him|her|them)|fight\w*|fought|argu\w*|snapp\w*|froze)\b/i;
function cqHurtNow(v){return CQ_HURT.test(v)||cqcHurts(v)||cqgSore(v);}
/* their first story, marked: this visit only, never written down */
function cqRestStart(v){if(CURP)HUB.first={pid:CURP.id,n:1,hurt:cqHurtNow(v),offered:false,tie:cqTie(v)};}
/* the offer is tied to what they said, by what it was about and never by reading their words back */
var CQ_TIE=[[/\b(?:boss|work|job|office)\b/i,' at work'],[/\bmov(?:e|ed|ing)\b/i,' through this move'],[/\bsister\b/i,' with your sister'],
 [/\bbrother\b/i,' with your brother'],[/\b(?:mom|mum|mother)\b/i,' with your mom'],[/\b(?:dad|father)\b/i,' with your dad'],
 [/\b(?:kids?|son|daughter)\b/i,' with your kids'],[/\b(?:wife|husband|partner|girlfriend|boyfriend)\b/i,' with your partner']];
function cqTie(v){for(var i=0;i<CQ_TIE.length;i++)if(CQ_TIE[i][0].test(v))return CQ_TIE[i][1]; return '';}
/* WITH NO AI IN THE TALK, A HURT GETS NO PROBING LINE. The device's own questions ("What would you rather be
   doing?") are not what a friend says after a death */
var CQ_STAY=['I\u2019m sorry. That sounds hard. I\u2019m listening.','Take your time. I\u2019m not going anywhere.','Mm. I\u2019m with you.',
 'Say as much or as little as you like.','I hear you.'];
function cqStayLine(row){
 var f=HUB.first, u=srcLatestUserTurn();
 if(!f||!f.hurt||!CURP||f.pid!==CURP.id||!u||!row||!row.q||stSafe()||srcSafe(u.t)||srcAskedTurn(u.t)&&/\?$/.test(u.t.trim()))return;
 if(row.q.indexOf('?')<0&&!/^tell me/i.test(row.q))return;
 var said=SRC_CHAT.map(function(r){return r.w==='src'&&r!==row?r.q:'';});
 var l=CQ_STAY.filter(function(x){return said.indexOf(x)<0;})[0]||'I\u2019m here.';
 row.tq=row.tq||row.q; row.q=row.stand=l; if(row.mq)row.mq=l; row.mCtx=srcTalkCtx({kind:'friend'});}
var CQ_REST=/^(?:(?:ok|okay|yeah|cool|alright) )?(?:thanks|thank you|that helps|that helped|what now|now what|what next|what's next|whats next)(?: (?:so much|seaq|a lot))?$/;
var CQ_SETTLED=/^(?:ok|okay|yeah|yep|i guess|i guess so|that is it|that's it|that's all|cool|alright)$/;
var CQ_REST_LINE='If you like, we can work out who you want to be the next time that comes round. That\u2019s your avatar. Want to?';
/* a turn of theirs on its way to the talk. True when the story has come to rest and the offer is the answer: two
   turns of it answered, they are light or ask what is next, nothing in it hurt, and not yet offered this visit */
function cqRestTake(v){
 var f=HUB.first; if(!f||!CURP||f.pid!==CURP.id||f.offered||(typeof srcSafe==='function'&&srcSafe(v)))return false;
 if(cqHurtNow(v))f.hurt=true;
 if(f.hurt){
  /* "what now" after a hurt asks for nothing to be done */
  if(/^(?:what now|now what|what next|what's next|whats next)$/.test(hubNorm(v))){hubSay('Nothing you have to do right now. We can just talk.'); return true;}
  return false;}
 if(!f.tie)f.tie=cqTie(v);
 var t=hubNorm(v), said=SRC_CHAT.filter(function(r){return r.w==='src'&&r.q;}), last=said.length?said[said.length-1].q:'';
 if(f.n>=2&&(CQ_REST.test(t)||CQ_SETTLED.test(t)&&last.indexOf('?')<0)&&hubSetLeft().length===2&&fvAsks('avatar')){
  var line=f.tie?CQ_REST_LINE.replace(' the next time that comes round',f.tie):CQ_REST_LINE;
  f.offered=true; fvAvOffer(line,true); hubSay(line); fvPaint(); return true;}
 f.n++; return false;}
/* nothing to tell yet, so the one first thing is offered. The yes is the Avatar button's own (ui/fivebuttons.js),
   so the two marks to tap stand over that button */
function cqWelcomeLead(){
 if(!fvAsks('avatar'))return false;
 var line='That\u2019s fine. We can start with you instead. Your avatar is who you\u2019re becoming, and what\u2019s in the way. Want to set it up now?';
 if(HUB.first&&CURP&&HUB.first.pid===CURP.id)HUB.first.offered=true; else if(CURP)HUB.first={pid:CURP.id,n:0,hurt:false,offered:true};
 fvAvOffer(line,true);
 hubSay(line);
 fvPaint();
 return true;}
/* one turn, from hubTake: false hands it on to the talk */
function cqWelcomeTake(v,a){
 var m=cqWelcomeMeans(v); if(!m)return false;
 var q=(a&&a.q)||'What\u2019s been on your mind this week?';
 /* the setup's own welcome is said as the yes on any offer says it, not held to a talk line */
 if(m==='av'){hubSay(hubSetStart('')); return true;}
 if(m==='talk'){hubSay(FH_SAY.story,'talk'); return true;}
 if(m==='no'){hubSay('Okay. It\u2019s here when you want it.','talk'); return true;}
 if(m==='bare'&&!(a&&a.bare)){cqWelcomeAsk(q); HUB.armed.bare=true; hubSay(hubSetFit(['Take your time. '+q,q]),'talk'); return true;}
 if(m==='bare'||m==='dunno')return cqWelcomeLead();
 if(m.indexOf('ask:')===0){
  var k=m.slice(4);
  cqWelcomeAsk(q); HUB.armed.bare=!!(a&&a.bare);
  hubSay(hubSetFit([k==='mean'?'Anything that happened is enough, big or small. '+q:k==='who'?'I\u2019m SeaQ. I ask a few things, and nothing is saved unless you say yes. '+q
   :k==='pause'?'Take your time.':k==='cross'?'Sorry. '+q:'Once more. '+q,q]),'talk');
  return true;}
 /* something happened, or something was felt: the talk's */
 cqRestStart(v); return false;}
function cqWelcomeHeard(line){
 cqWelcomeSet('done');
 var q=cqWelcomeQ(line);
 if(line.slice(-CQW_NAME.length)===CQW_NAME){CQN.heard=CURP.id; CQN.welcome=CURP.id; cqNameSpend();}
 else if(q&&!HUB.armed&&!HUB.set)cqWelcomeAsk(q);}
/* COMING BACK, NOT ARRIVING, 1 January: "Somebody coming back picks up where they left off". A setup they started
   and left, or the avatar never begun after the welcome, is the first line in place of the hour's hello: the name
   of the thing and one question, never their saved words, which the setup says back once they say yes. Said once a
   day for a setup left off, and once ever for the avatar they never started */
var CQB_KEY='source.back', CQB_OPEN='Welcome back';
var CQB_SAY={avatar:'One question left on your avatar. Want to finish it now?',
 release:'We started a release and didn\u2019t finish it. Want to pick it up?',
 ritual:'We were building your ritual. Want to finish it now?',
 thread:'We started on a thread and haven\u2019t kept one yet. Want to pick it up?',
 avnew:'Your avatar isn\u2019t set up yet. It\u2019s two questions. Want to do it now?'};
function cqBackIs(q){return String(q||'').indexOf(CQB_OPEN)===0;}
function cqBackMem(){try{var o=JSON.parse(STORE.get(CQB_KEY)||'{}'); return o&&typeof o==='object'?o:{};}catch(e){return {};}}
function cqBackKind(){
 if(typeof STORE_BOUND==='undefined'||!STORE_BOUND||typeof CURP==='undefined'||!CURP||(typeof showOnly==='function'&&showOnly())||srcSpokenTo())return '';
 var mem=cqBackMem()[CURP.id]||{}, day=new Date().toDateString(), half=hubSetLeft().length;
 var left=['avatar','release','ritual','thread'].filter(function(k){
  return (k==='avatar'?half===1:!!fvMem()[k])&&mem[k]!==day&&fvAsks(k);})[0];
 if(left)return left;
 var met=''; try{met=STORE.get(CQW_KEY);}catch(e){}
 if(met==='done'&&half===2&&!fvMem().avatar&&!mem.avnew&&fvAsks('avatar'))return 'avnew';
 /* "you're close" (ui/hubavatar.js): only when the record shows it */
 return hubClose()?'close':'';}
function cqBackLine(){
 var k=cqBackKind(); if(!k)return '';
 var f=cqCallName();
 return CQB_OPEN+(f?', '+f:'')+'. '+(k==='close'?hubClose().line:CQB_SAY[k]);}
/* heard, it is spent and its question waits: the yes and no are the five buttons' own */
function cqBackHeard(line){
 var c=CURP&&hubClose(); if(c&&line.slice(-c.line.length)===c.line){hubCloseHeard(c); fvPaint(); return;}
 var k=Object.keys(CQB_SAY).filter(function(x){return line.slice(-CQB_SAY[x].length)===CQB_SAY[x];})[0]; if(!k||!CURP)return;
 var o=cqBackMem(); (o[CURP.id]||(o[CURP.id]={}))[k]=k==='avnew'?1:new Date().toDateString();
 try{STORE.set(CQB_KEY,JSON.stringify(o));}catch(e){}
 if(!HUB.armed&&!HUB.set)HUB.armed={at:Date.now(),kind:'five',pid:CURP.id,btn:k==='avnew'?'avatar':k,line:CQB_SAY[k].replace(/^.*\. /,''),nocard:true};
 fvPaint();}
/* the opener's line while the question is theirs to answer, '' otherwise */
function cqNameQuestion(){
 if(typeof CURP==='undefined'||!CURP||(typeof showOnly==='function'&&showOnly())||cqCallName())return '';
 if(CQN.done===CURP.id||CQN.parked===CURP.id)return '';
 if(CQN.out!==CURP.id){if(cqNameAsked())return ''; CQN.out=CURP.id;}
 return CQN_ASK;}
/* THE NEXT THING SAID AFTER IT AND NOTHING LATER, 27 December: the question was still open turns into a talk, a one word
   answer to another question became his name, and "Good to meet you, Beers." was said. Any other line of hers closes it */
function cqNameWaiting(){
 if(!CURP||CQN.out!==CURP.id||CQN.done===CURP.id)return false;
 var said=(typeof hubTalked==='function'?hubTalked(SRC_CHAT):SRC_CHAT).filter(function(r){return r.w==='src'&&r.q&&!r.mp;});
 var last=said.length?said[said.length-1].q:'';
 return last?cqNameAsks(last):CQN.heard===CURP.id;}
/* A BUTTON PRESS PARKS THE QUESTION AND NEVER SPENDS IT, 31 December. Reproduced: "Hey. What should I call
   you?" still waiting, a new person pressed a button, her line about the button closed the question, the next
   thing said spent it, and their name was never asked again on that browser. It is put by and asked once at
   the next natural stop (fvNameStop, ui/fivebuttons.js). A question already answered, or spent in an earlier
   visit, stays so. */
function cqNamePark(){
 if(typeof CURP==='undefined'||!CURP||(typeof showOnly==='function'&&showOnly())||cqCallName()||CQN.done===CURP.id)return;
 if(cqNameAsked()&&CQN.out!==CURP.id&&CQN.heard!==CURP.id)return;
 CQN.parked=CURP.id; CQN.out=null; CQN.heard=null; CQN.welcome=null; CQN.pend=null; CQN.mem=false;
 try{localStorage.removeItem(CQN_KEY);}catch(e){}}
function cqNameLater(){
 CQN.parked=null; CQN.out=CURP.id; CQN.done=null; CQN.heard=CURP.id;
 hubSay(CQN_LATER,'talk');}
/* a word she has just used is not their name */
function cqNameHers(name){
 var said=(typeof hubTalked==='function'?hubTalked(SRC_CHAT):SRC_CHAT).filter(function(r){return r.w==='src'&&r.q&&!cqNameAsks(r.q);}).slice(-3);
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
 var seen=CQN.heard===CURP.id||SRC_CHAT.some(function(r){return cqNameAsks(r.q);});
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
 /* asked by the welcome, the next thing is the offer and not "What's going on?" */
 var nx=first&&CQN.welcome===CURP.id?cqWelcomeNext():'', nq=nx?cqWelcomeQ(nx):'';
 if(r.no){CQN.welcome=null; if(nq)cqWelcomeAsk(nq); hubSay('That\u2019s fine. '+(nx||'What\u2019s going on?'),'talk'); return true;}
 if(!r.sure){
  if(typeof ST_WANT_LISTEN!=='undefined'&&ST_WANT_LISTEN){CQN.done=null; hubSay(CQN_AGAIN,'talk');}
  else{CQN.pend={pid:CURP.id,name:r.name}; hubSay('Did I get that right, '+r.name+'?','talk');}
  return true;}
 if(!cqNameKeep(r.name)){hubSay('I couldn\u2019t save that. Nothing has changed.','talk'); return true;}
 CQN.welcome=null; if(nq&&!had)cqWelcomeAsk(nq);
 hubSay(first&&!had?'Good to meet you, '+r.name+'. '+(nx||'What\u2019s going on?'):'Okay, '+r.name+'. I\u2019ll call you that.','talk');
 return true;}
