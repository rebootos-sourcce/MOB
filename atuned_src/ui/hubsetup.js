/* ============================================================
   SET UP IN THE TALK, 24 December. The owner, on the Story page: "It seems
   like this is a good page for us to actually set up the avatar. Set up the
   ritual ... if I click on these buttons, then CQ knows that I'm asking for
   the avatar stuff. And if the avatar hasn't been set up, then I'm prompted
   to walk through basic setup."

   THE PRESS IS THE SENTENCE. The symbols still say their words through hubTap
   (ui/hub.js), so this is only what the avatar and ritual cards answer. Set
   up, the answer is the one it always was with an offer to open the page.
   Not set up, CQ asks one question at a time.

   NOTHING HERE STORES A FIELD ITS OWN WAY. The avatar's two questions are the
   two people of the Avatar page's own form, saved by its own writers (avIdPut,
   avShedPut); the form has had no place on that page since 20 December, so
   this is where the two are asked. The ritual's are the New ritual pop-up's practice,
   days and time, saved by its own Add (rit9Add), so its refusals, its three
   weeks and its shape on the record are the pop-up's. How long is taken when
   it is said and left to the practice when it is not, and Where is left
   empty, the way the pop-up leaves them.

   EVERY SAVE IS SHOWN AND WAITS FOR A YES (HUB.armed, kind set). The person's
   words are on the card and are never spoken, which is the rule deleting a
   story keeps. A no asks again.

   STOPPING LOSES NOTHING. Where the avatar got to is read off the record,
   because each half is saved on its own yes. The ritual is one save at the
   end, so its answers wait in the browser's own store (source.ritualsetup),
   and never in the record, where a ritual that nobody agreed to would be a
   ritual. An avatar answer not yet agreed to waits in memory only: it is the
   person's own words.
   ============================================================ */
var HUB_SET_MS=180000, HUB_SET_KEY='source.ritualsetup', HUB_SET_LATER='Okay. We can pick this up later.', HUB_SET_NOT='That didn\'t save. Nothing changed.';
/* BOTH HALVES, 25 December. The owner: "It's both, right? Who you want to become, and then the harder part, like
   the honest part, what's holding you back? ... for the avatar, you're already that person. It's these negative
   conditionings that are holding you back." The second question was "Who are you releasing?" and took one answer.
   It asks what holds them back now, and asks again until they say there is no more, each kept on its own yes. */
var HUB_SET_Q={be:'Who do you want to become?',shed:'What is holding you back?'};
var HUB_SET_K={be:'Keep that as who you want to become?',shed:'Keep that as something holding you back?'};
/* THE FIRST PRESS WELCOMES. It said "The avatar isn't set up yet", which told a person on their first press that
   they had nothing. "Welcome" and "Congratulations" are his words, and override the rule against opening lines
   for this one line. Said once a profile, kept in this browser and never the record. */
var HUB_AV_HELLO='Welcome to setting up your avatar. You\'ve chosen to become the very best version of yourself. Congratulations. You are already that person. Old conditioning holds you back, and releasing its charge is the work. I\'ll ask who you want to become, then what holds you back. Ready?';
var HUB_AV_HELLO_KEY='source.avatarhello';
var HUB_AV_MORE='Anything else holding you back?';
/* "You'll find it" was held by the line check as a promise (rule 14) and CQ said "Okay." in its place */
var HUB_AV_DONE='Your avatar is set up. It is under Play, then Avatar. Ask me about it here any time.';
/* THE BUILDER IS INTRODUCED ONCE, 28 December, the team's pick of his dictation, "upregulation" being his word.
   Once a profile, on a press of its symbol and never on a worked example, kept in this browser. */
/* his own dictated words, kept as he said them, 1 January */
var HUB_RIT_HELLO='This is your ritual builder, an engine of becoming. It looks in your story for what\'s holding you back, then gives you releases, affirmations, practices, and awareness challenges that widen how you see yourself and your world. Ten to twenty minutes a day, and you stay in charge. It helps you settle and regulate: upregulation.';
var HUB_RIT_ASK='Want to build your first one?', HUB_RIT_HELLO_KEY='source.ritualhello';
var HUBS_READY=/^(?:yes )?(?:i am |i'm )?(?:ready|let's go|let us go|go ahead|go)$/;
var HUBS_NOMORE=/^(?:(?:no|nope|nah)(?: (?:that's|that is) (?:all|it|everything))?|(?:that's|that is) (?:all|it|everything|enough)|nothing(?: else| more)?|no more|none|done|i'm done|i am done)(?: (?:thanks|thank you|for now))?$/;
var HUB_SET_T=0;

/* ---------------- what is set up ---------------- */
function hubSetHas(){
 var a=(CURP&&CURP.avatar)||{}, any=function(f){return f.some(function(k){return !!String(a[k]||'').trim();});};
 /* a story at a point carries both people, so it is both halves */
 var pair=(a.pairs||[]).some(avatarValid);
 return {be:pair||any(['name','title','description']),shed:pair||any(['shedName','shedDescription'])};}
function hubSetLeft(){var h=hubSetHas(); return ['be','shed'].filter(function(k){return !h[k];});}
function hubSetRuns(){var d=ritToday0(); return ritPlans().filter(function(p){return ritActive(p,d);});}
/* the offer, only as the last thing said, and not from the page it opens */
function hubSetOffer(line,name){
 if(HUB.armed||S.tab===TABREAL(TAB[HUB_TAB[name]]))return line;
 HUB.armed={at:Date.now(),kind:'open',pid:CURP.id,page:name};
 return line+' Want to open it?';}
/* a quick release in the same breath has its own question waiting, and one
   question at a time is the rule, so nothing else is asked then */
/* A NAME THE MODEL GUESSED IS READ AND NOTHING MORE. hubWant (ui/hub.js) runs
   these two reads when the reply model names them, with its own row, which
   carries offer. Starting a setup there put a question the person never asked
   for in front of them and took their next sentence as the answer. The model
   has two names of its own for the setups, and each asks first. */
function hubSetGuess(it){return !!it&&it.offer!==undefined;}
function hubSetAvatar(arg,it){
 if(hubSetGuess(it))return hubAvatar();
 return showOnly()||HUB.armed||(!hubSetLeft().length&&!hubAvMid())?hubSetOffer(hubAvatar(),'avatar'):hubSetStart('');}
function hubSetRitual(arg,it){
 if(hubSetGuess(it))return hubRitual();
 /* a worked example with no ritual has nothing to open to */
 if(showOnly()&&!ritPlans().length)return hubRitual();
 /* a person who already has a ritual is not asked about a first one: introduced, then today's answer */
 if(HUB.pressing&&!showOnly()&&!HUB.armed&&hubSetFirst(HUB_RIT_HELLO_KEY))return ritPlans().length?HUB_RIT_HELLO+' '+hubSetRitualOn()
  :hubSetAsk({k:'ritual',step:'hello'},HUB_RIT_HELLO+' '+HUB_RIT_ASK);
 return hubSetRitualOn();}
function hubSetRitualOn(){
 return showOnly()||HUB.armed||hubSetRuns().length?hubSetOffer(hubRitual(),'ritual'):hubSetRit(ritPlans().length?'You have no ritual running.':'You have no ritual yet.');}

/* ---------------- asking ---------------- */
/* the question on screen and waiting. x is {k, step, todo} */
/* THE KEEP QUESTION HOLDS THE THING ITSELF, 1 January: never "that" alone */
function hubSetKeepQ(step,text){
 return hubSetEcho(step==='be'?'keep_be':'keep_shed',text,step==='be'?'who you want to become':'what holds you back',
  step==='be'?'Keep what you just said as who you want to become?':'Keep what you just said as something holding you back?');}
function hubSetAsk(x,line){
 if(x.k==='thread'&&typeof hubThrWarm==='function'){var w=hubThrWarm(x,line); x=w.x; line=w.line;}
 HUB.armed=null;
 HUB.set=Object.assign({},x,{at:Date.now(),pid:CURP.id,line:line});
 return line;}
/* NOTHING HERE OPENS THE TYPING LINE. It did, so a question had somewhere to be answered, and a press of the
   avatar or ritual symbol put a text field on the page. OVERRIDDEN 25 December: "Why are these text fields
   here?" CQ asks aloud; only the person's own keyboard button opens the line (hubTap, ui/hub.js). */
function hubSetArm(x,ask,heard,plan){
 HUB.set=null;
 HUB.armed=Object.assign({},x,{at:Date.now(),kind:'set',pid:CURP.id,heard:heard,plan:!!plan,line:ask});
 return ask;}
/* true the first time only. A store that will not hold the mark welcomes again, which costs nothing */
function hubSetFirst(key){
 try{var o=JSON.parse(STORE.get(key)||'{}'); if(!o||typeof o!=='object')o={};
  if(o[CURP.id])return false; o[CURP.id]=1; STORE.set(key,JSON.stringify(o));}catch(e){}
 return true;}
/* the avatar. arg is a half the person named, or everything still missing */
function hubSetStart(arg){
 if(showOnly())return hubExample();
 /* a first setup, or one part way, is the seven talks (ui/hubavatar.js) */
 if(!arg&&hubAvNew()){HUB.held=null; return hubAvStart();}
 var left=hubSetLeft(), all=!left.length, todo=arg==='becoming'?['be']:arg==='releasing'?['shed']:all?['be','shed']:left;
 var h=HUB.held; HUB.held=null;
 if(!arg&&h&&h.pid===CURP.id&&h.step===todo[0])return hubSetArm({k:'avatar',step:h.step,todo:todo,text:h.text},hubSetKeepQ(h.step,h.text),h.text);
 if(!arg&&todo.length>1&&!all&&hubSetFirst(HUB_AV_HELLO_KEY))return hubSetAsk({k:'avatar',step:'ready',todo:todo},HUB_AV_HELLO);
 return hubSetAsk({k:'avatar',step:todo[0],todo:todo,edit:all||!!arg},!arg&&todo.length===1&&!all?hubSetPickUp(todo[0]):hubLn(todo[0]==='be'?'av_be':'av_shed'));}
/* 31 December: "Picking up says what they already said" */
function hubSetPickUp(step){
 var a=(CURP&&CURP.avatar)||{}, had=String((step==='shed'?a.description||a.name:a.shedDescription)||'').trim().split('; ')[0];
 var q=step==='shed'?'what holds you back?':'who do you want to become?';
 var said=had?(step==='shed'?'You want to become ':'Holding you back: ')+hubSetQt(had,step==='shed'?'who you want to become':'what holds you back')+'. ':'';
 return hubSetFit([said&&said+'One question left: '+q,HUB_SET_Q[step]]);}
/* the ritual's answers so far, read strictly: a row this file would not write
   is no row */
function hubSetDrafts(){
 try{var o=JSON.parse(STORE.get(HUB_SET_KEY)||'{}'); return o&&typeof o==='object'&&!Array.isArray(o)?o:{};}catch(e){return {};}}
function hubSetDraft(){
 var d=hubSetDrafts()[CURP.id], out={}; if(!d||typeof d!=='object')return out;
 if(hubSetRows().some(function(p){return p.k===d.k;}))out.k=d.k;
 if(Array.isArray(d.steps)&&d.steps.length&&d.steps.length<4&&d.steps.every(function(k){return hubSetRows().some(function(p){return p.k===k;});}))out.steps=d.steps;
 /* the mark of a ritual that came off the avatar's answers */
 if(BANDS.indexOf(d.seat)>=0)out.seat=d.seat;
 if(d.on===null||(Array.isArray(d.on)&&d.on.length&&d.on.every(function(n){return [0,1,2,3,4,5,6].indexOf(n)>=0;})))out.on=d.on;
 if(d.at===''||ritAtOk(d.at))out.at=d.at;
 if(Math.floor(d.tm)===d.tm&&d.tm>=1&&d.tm<=240)out.tm=d.tm;
 if(HUBS_PART.test(String(d.part||'')))out.part=String(d.part);
 return out;}
function hubSetPut(D){
 HUB.rit={pid:CURP.id,D:D};
 try{var o=hubSetDrafts(); if(D)o[CURP.id]=D; else delete o[CURP.id]; STORE.set(HUB_SET_KEY,JSON.stringify(o));}catch(e){}}
/* a store that will not hold it still has this visit's answers */
function hubSetNow(){return HUB.rit&&HUB.rit.pid===CURP.id?(HUB.rit.D||{}):hubSetDraft();}
function hubSetRows(){return rit9Fit(ritRead());}
function hubSetTop(){return ritRead().c.called;}
function hubSetRit(lead){
 if(showOnly())return hubExample();
 var D=hubSetNow(), on=D.k!==undefined||!!D.steps;
 return hubSetNext(D,on?hubSetFit([hubSetSoFar({k:'ritual'}),'Let\'s pick up where we stopped.']):lead||'');}
/* the next thing the pop-up needs, or the whole of it with the question */
function hubSetNext(D,lead){
 var q=function(step,line){return hubSetAsk({k:'ritual',step:step},(lead?lead+' ':'')+line);};
 if(!D.k&&!D.steps){var c=hubSetTop(); return q('k','Do you want '+c.nm+', '+hubSetMin(c.min)+', or another?');}
 var picked=D.steps?hubSetNames(D.steps):D.k?ritPr(D.k).nm:'';
 if(D.on===undefined)return q('on',hubSetFit([lead?'':picked+'. '+hubLn('rit_on'),hubLn('rit_on')]));
 if(D.at===undefined){var days=hubSetSayDays(D.on), ask=D.part?'What time in the '+D.part+'?':hubLn('rit_at');
  return q('at',hubSetFit([lead?'':days.charAt(0).toUpperCase()+days.slice(1)+'. '+ask,ask]));}
 var nm=D.steps?hubSetNames(D.steps):ritPr(D.k).nm, len=D.tm||(D.steps?ritMin(D.steps):ritPr(D.k).min);
 var say=nm+', '+hubSetSayDays(D.on)+(D.at?' at '+hubSetSayAt(D.at):'')+', '+hubSetMin(len)+', '+RIT_REP_SAY[RIT9_REP];
 return hubSetArm({k:'ritual',step:'add'},(lead?lead+' ':'')+say+'. Add it?',say,true);}
function hubSetMin(n){return n+(n===1?' minute':' minutes');}

/* ---------------- hearing ---------------- */
/* called once for every turn that reaches the hub (hubTake), after the arm
   has been lifted. True when the words were an answer. Another request on the
   list is that request, and the setup waits where it was. */
function hubSetTake(v,armed){
 var q=HUB.set; HUB.set=null;
 /* a safety sentence is never an answer to keep */
 if(typeof srcSafe==='function'&&srcSafe(v))return false;
 var t=hubNorm(v), a=armed&&armed.pid===CURP.id?armed:null;
 if(a&&a.kind==='open'&&hubStaged(a)&&/^(?:yes )?(?:open|show me)(?: (?:it|that|the page))?(?: please)?$/.test(t)){hubAnswer('confirm',a); return true;}
 a=a&&a.kind==='set'?a:null; q=q&&q.pid===CURP.id?q:null;
 var x=a||q; if(!x||Date.now()-x.at>HUB_SET_MS)return false;
 if(x.k==='av7')return hubAvTake(v,t,x,!!a);
 if(x.k==='close')return hubCloseTake(v,t,x);
 /* asked for more, a stop or a no is the end of the list and not a setup left off */
 if(x.more&&!a&&(HUBS_STOP.test(t)||HUBS_NOMORE.test(t))){hubSay(hubSetDone(x)); return true;}
 /* a thread reads its own no and not now: on an offer they rest that thread (ui/hubthread.js) */
 if(HUBS_STOP.test(t)&&(x.k!=='thread'||a)){hubSetHold(a); hubSay(hubLn('later')); return true;}
 if(a&&HUB_YES.test(t)){
  /* a yes past the 90 seconds is asked for once more, and saves nothing */
  if(hubStaged(a))hubAnswer('confirm',a); else{a.at=Date.now(); HUB.armed=a; hubSay(a.line);}
  return true;}
 if(a&&HUB_NO.test(t)){hubAnswer('decline',a); return true;}
 /* "can you hear me", "are you offering me one": said back to, and the question stands. It was read as
    a practice pick, and on a live turn it dropped the setup without a word, 25 December */
 if(/\b(?:can you hear me|are you (?:there|offering|asking|setting))\b/.test(t)){
  var heard=x.k==='ritual'&&x.step==='k'?'Yes, I hear you. We are setting up your ritual. Do you want to start with '+hubSetTop().nm+', or pick another?':'Yes, I hear you, and we are still setting this up. '+x.line;
  if(a){a.at=Date.now(); HUB.armed=a;}else HUB.set=Object.assign(q,{at:Date.now()});
  hubSay(heard); return true;}
 if(hubIntent(v,{running:hubRunning()})){hubSetHold(a); return false;}
 /* a question back is never an answer to keep, and it no longer hands the turn to the talk */
 if(x.k!=='ritual'&&HUBS_ASK.test(t)&&!HUBS_AGAIN.test(t)&&!(x.k==='thread'&&!a&&/\b(?:i|my|me)\b/.test(t)&&!/\b(?:you|we)\b/.test(t)))return !!hubSetAway(x,!!a,v).done;
 /* the two offers after the avatar take a yes, a no or a repeat, and anything else is talk */
 if(a&&(a.k==='point'||a.k==='rstart')){
  if(!HUBS_AGAIN.test(t))return hubSetOff(a,true,'other');
  a.at=Date.now(); HUB.armed=a; hubSay(a.line); return true;}
 var line=!a&&HUBS_AGAIN.test(t)&&!((x.step==='k'||x.step==='ready'||x.step==='hello'||x.more||x.step==='pick'||x.step==='stay')&&HUB_YES.test(t))?hubSetAsk(x,x.line)
  :x.k==='avatar'?hubSetWho(v,t,x):x.k==='thread'?(a?'':hubThrHear(v,t,x))
  :x.step==='hello'?hubSetHello(v,t):hubSetPlan(v,t,x);
 /* the pick-up question's answer is the talk's (ui/hubthread.js) */
 if(!line&&x.since)return false;
 /* not read as an answer: the setup says where it is and waits. What they told of their day is still kept */
 if(!line){hubSetKeepSaid(x,v); return hubSetOff(x,!!a,'other');}
 hubSetKeepSaid(x,v); hubSay(line); return true;}
/* SAID WHILE A QUESTION WAITED, AND STILL THEIRS, 26 December. With the Thread
   symbol's question open, or the ritual's, a sentence about their day was taken
   as the answer and written nowhere: "Yesterday my father called and told me he
   is selling the house" came back as "Which days, or every day?" and was gone.
   CQ still hears it, and it goes on the story too. A ritual answer is a short
   one about when, so only a long first person sentence about something that
   happened is kept from there. */
function hubSetKeepSaid(x,v){
 var w=String(v||'').trim().split(/\s+/).length;
 if(x.k==='thread'?w>3:x.k==='ritual'&&w>=10&&/\b(?:i|my|me)\b/i.test(v)&&/\b(?:yesterday|today|tonight|was|were|had|told|said|called|left|felt|got|did)\b/i.test(v))j3AddLine(v);}
/* the answer to the introduction: a yes or a practice named goes on into the builder, a no leaves it */
function hubSetHello(v,t){
 if(HUB_NO.test(t))return 'Okay. It\'s here when you want it.';
 if(HUB_YES.test(t)||HUBS_READY.test(t))return hubSetRit('');
 return hubSetPractice(v,hubSetMins(hubSetNorm(v)).rest,hubSetRows(),true).length?hubSetPlan(v,t,{k:'ritual',step:'k'}):'';}
function hubSetHold(a){if(a&&a.k==='avatar'&&a.text)HUB.held={pid:a.pid,step:a.step,text:a.text};}
/* WHAT HOLDS THEM BACK IS SEVERAL, ON ONE FIELD. shedDescription is the record's own sentence for it, and the
   release queue already reads it (avatarMarks, engine/avatar.js), so each one is added to it behind "; " and
   no new field is made. The page's cap is the cap for all of them together. */
function hubSetAll(a){
 var had=a.more?String((CURP.avatar||{}).shedDescription||'').trim():'';
 return had?had+'; '+a.text.replace(/[.;\s]+$/,''):a.text.replace(/[.;\s]+$/,'');}
/* the answer is kept as it was said, the way the page keeps what is typed */
function hubSetWho(v,t,x){
 var text=String(v).trim(), cap=AV_CAP[x.step==='be'?'description':'shedDescription'];
 if(x.step==='ready'){
  if(/^(?:no|nope|nah)$/.test(t))return 'Okay. It\'s here when you want it.';
  if(HUB_YES.test(t)||HUBS_READY.test(t))return hubSetAsk({k:'avatar',step:x.todo[0],todo:x.todo},hubLn(x.todo[0]==='be'?'av_be':'av_shed'));
  return '';}
 if(x.more){
  if(HUBS_NOMORE.test(t))return hubSetDone(x);
  if(HUB_YES.test(t))return hubSetAsk(x,'What is it?');
  cap-=String((CURP.avatar||{}).shedDescription||'').length+2;
  if(text.length>cap)return hubSetAsk(x,'That one\u2019s a bit long to save. Can you make it shorter?');}
 if(/^(?:no|nope|nah)$/.test(t))return hubLn('later');
 if(x.edit&&HUBS_KEEP.test(t))return hubSetOn(x,'Okay.');
 if(text.length>cap)return hubSetAsk(x,'That\'s longer than '+cap+' characters. '+HUB_SET_Q[x.step]);
 /* 31 December: their few words are said back with the question, since nothing is drawn on this screen */
 return hubSetArm({k:'avatar',step:x.step,todo:x.todo,edit:x.edit,more:x.more,text:text},hubSetKeepQ(x.step,text),text);}
function hubSetOn(x,lead){
 var todo=x.todo.slice(1);
 return todo.length?hubSetAsk({k:'avatar',step:todo[0],todo:todo,edit:x.edit},lead+' '+hubLn(todo[0]==='be'?'av_be':'av_shed'))
  :lead+' '+hubSetDone(x);}
/* one half may still be open when the person asked to change only the other */
function hubSetDone(x){
 if(hubSetLeft().length)return 'Your avatar is under Play, then Avatar.';
 /* a first setup goes on to the point and a ritual; a change to one half does not */
 var next=x&&!x.edit?hubSetPoint()||hubSetRitOffer(HUB_AV_DONE):'';
 return next||HUB_AV_DONE+fhArch();}   /* the two offered back, ui/hubfirst.js */
/* ---------------- from the answers to a ritual, 28 December ----------------
   "the avatar builder, when that gets set up, should already tease out the starting rituals". The two answers are
   put on a point of the avatar by the page's own writer (avSeatAdd), on a yes. Then a small ritual is offered, two
   practices from the library picked off their stories where there are any, with the days and time asked the usual
   way and saved only on a yes. Then the release that is in the avatar's way, offered and never started. */
/* the point carrying the most on their reading, their own answer with no reading, the root with neither */
function hubSetSeat(text){
 var R=ritRead(); if(!R.r.unread)return R.c.band;
 var b=text?parseStory(text).bands:null; return b&&b.length?b[0]:'Root';}
/* one line each way, under 200 characters, which is all the boundary takes back for a point */
function hubSetPair(){
 var a=(CURP&&CURP.avatar)||{}, be=String(a.description||'').trim(), no=String(a.shedDescription||'').trim();
 if(no.length>=200)no=no.split('; ')[0];
 return be&&no&&be.length<200&&no.length<200&&!(a.pairs||[]).some(avatarValid)?{be:be,notbe:no}:null;}
function hubSetPoint(){
 var pr=showOnly()?null:hubSetPair(); if(!pr)return '';
 var seat=hubSetSeat(pr.notbe), story=parseStory(pr.notbe).imprints.length;
 return hubSetArm({k:'point',seat:seat,be:pr.be,notbe:pr.notbe},HUB_AV_DONE+' Want me to keep those two side by side'
  +(story?', and put what holds you back in your journal':'')+', so your releases lean toward who you want to be?','',true);}
function hubSetPointSave(a){
 var n=((CURP.avatar||{}).pairs||[]).length;
 AV.drafts[a.seat]={be:a.be,notbe:a.notbe}; AV.edit=null;
 avSeatAdd(a.seat);
 return ((CURP.avatar||{}).pairs||[]).length>n;}
/* the reading's own practice where a story gives one, then breath. With no story, breath and one for the point */
function hubSetStarter(seat){
 var rows=hubSetRows(), R=ritRead(), has=function(k){return rows.some(function(p){return p.k===k;});};
 var fit=rows.filter(function(p){return !p.tc&&p.track===TRACK4BAND[seat]&&p.min<=10&&['box','sig','refine'].indexOf(p.k)<0;})[0];
 var first=!R.r.unread&&R.c.called&&has(R.c.called.k)?R.c.called.k:'box';
 var second=first!=='box'?'box':fit?fit.k:'slow';
 return [first,second].filter(function(k,i,l){return has(k)&&l.indexOf(k)===i;});}
function hubSetNames(steps){return steps.map(function(k){return ritPr(k).nm;}).join(' and ');}
/* '' when there is nothing to offer: an example, or a ritual already running */
function hubSetRitOffer(lead){
 if(showOnly()||hubSetRuns().length)return '';
 var a=(CURP&&CURP.avatar)||{}, seat=hubSetSeat(String(a.shedDescription||'')), steps=hubSetStarter(seat);
 if(!steps.length)return '';
 return hubSetArm({k:'rstart',steps:steps,seat:seat},lead+' Want a small ritual to practise it: '+hubSetNames(steps)+', '+hubSetMin(ritMin(steps))+'?','',true);}
/* what is in the avatar's way, offered once the ritual is in. Nothing starts without the yes */
function hubSetRelOffer(){
 var b=meterBudget(CURP); if(!b.allow||!(b.left>0)||hubRunning())return '';
 var ids=avQueueAll().filter(function(n){return !n.story&&BY[n.i];}).slice(0,3).map(function(n){return n.i;});
 var feel=ids.length?hubFeels(ids):''; if(!feel)return '';
 HUB.armed={at:Date.now(),kind:'fullrel',pid:CURP.id,ids:ids};
 return ' Your release is lined up, starting with what gets in your avatar\u2019s way. That\u2019s '+feel+'. Open it?';}
/* one sentence may hold more than the question asked for ("box breathing,
   weekdays at seven"), so every field said is read, and only the field asked
   about may be read loosely. A LONG SENTENCE WITH NONE OF THEM IN IT IS TALK:
   "the one we talked about I guess" had picked Stop One Thing. It is not
   answered here, and the setup waits. */
function hubSetPlan(v,t,x){
 var D=Object.assign({},hubSetNow()), m=hubSetMins(hubSetNorm(v)), s=x.step, rows=hubSetRows(), got=false;
 var wide=s==='k'||s==='fix'||s==='add';
 /* past the first question a practice is already chosen, and only a whole name
    may take its place: "make it eight" had swapped it for Make the Call */
 var days=hubSetDays(m.rest,s==='on'), at=hubSetTime(m.rest,D.part,s==='at'), long=t.split(' ').length>5, hit=hubSetPractice(v,m.rest,rows,s!=='k'||long);
 if(m.n!==null&&!(hit.length&&hubSetNorm(hit[0].nm)===hubSetNorm(v))){D.tm=m.n; got=true;}
 if(days!==undefined){D.on=days; got=true;}
 if(at){if(at.at!==undefined){D.at=at.at; delete D.part;} else{D.part=at.part; delete D.at;} got=true;}
 if(hit.length===1){D.k=hit[0].k; delete D.steps; got=true;}
 else if(hit.length>1&&s==='k'){hubSetPut(D); return hubSetWhich(hit.slice(0,3));}
 if(long&&!hit.length&&m.n===null&&days===undefined&&!at&&!/\b(?:another|other|different|practice|days?|time)\b/.test(t))return '';
 if(s==='k'&&!hit.length){
  if(HUB_YES.test(t)||/^(?:yes )?(?:that|that one|this one|that is fine|sounds good|good|fine|the first one)$/.test(t)){D.k=hubSetTop().k; got=true;}
  else if(!got||/\b(?:another|other|else|different|no|nope)\b/.test(t)){
   var c=hubSetTop(), from=x.from||0, L=rows.filter(function(p){return !p.tc&&p.k!==c.k;}).sort(function(a,b){return a.min-b.min;}), pg=L.slice(from,from+3);
   if(!pg.length){from=0; pg=L.slice(0,3);}
   if(got)hubSetPut(D);
   return hubSetWhich(pg,from+3,/\b(?:another|other|others|else|different|no|nope|list|more)\b/.test(t)?'':'I can\'t find that one.');}}
 if(s==='fix'&&!got){
  if(/\bdays?\b/.test(t)){delete D.on; got=true;}
  else if(/\btime|when|hour\b/.test(t)){delete D.at; delete D.part; got=true;}
  else if(/\b(?:practice|ritual|what|exercise)\b/.test(t)){delete D.k; delete D.steps; got=true;}}
 if(!got)return hubSetAsk(x,s==='add'||s==='fix'?'What should change: the practice, the days or the time?'
  :s==='on'?'Say every day, weekdays, or the days by name.':s==='at'?'Say an hour, like seven in the morning, or any time.':x.line);
 hubSetPut(D);
 return hubSetNext(D,'');}
/* one sentence, 1 January: a choice said back ("box breathing") is read as the person's and not as her own voice
   heard again only when the "or" and the question mark share a sentence (srcEcho, engine/evidence.js). Cut in two,
   the pick was dropped without a word */
function hubSetWhich(list,from,lead){
 var nm=list.map(function(p){return p.nm.replace(/^The /,'');});
 return hubSetAsk({k:'ritual',step:'k',from:from||0},(lead?lead+' ':'')+'We\u2019ve got '+(nm.length>1?nm.slice(0,-1).join(', ')+' or ':'')+nm[nm.length-1]+', which sounds right?');}

/* ---------------- the yes and the no ---------------- */
function hubSetRun(a){
 HUB.did=false;
 if(showOnly())return hubExample();
 if(a.k==='thread')return hubThrRun(a);
 if(a.k==='av7')return hubAvRun(a);
 if(a.k==='close')return hubQuick('',false,undefined,a.ids,true,true);
 if(a.k==='point'){
  if(!hubSetPointSave(a))return HUB_SET_NOT;
  HUB.did=true; return hubSetRitOffer('Saved.')||'Saved.'+fhArch();}
 if(a.k==='rstart'){
  hubSetPut({steps:a.steps,seat:a.seat});
  return hubSetNext(hubSetNow(),'');}
 if(a.k==='avatar'){
  var v=CURP.avatar||avatarBlank();
  var ok=a.step==='be'?avIdPut({name:v.name,title:v.title,description:a.text}):avShedPut({shedName:v.shedName,shedDescription:hubSetAll(a)});
  if(!ok){hubSetHold(a); return HUB_SET_NOT;}
  HUB.did=true;
  if(S.tab===TABREAL(TAB.INTAKE))renderAvatar();
  if(a.step==='shed')return hubSetAsk({k:'avatar',step:'shed',todo:['shed'],edit:a.edit,more:true},hubLn('av_more'));
  return hubSetOn(a,hubLn('av_saved'));}
 var D=hubSetNow(), p=D.steps?null:ritPr(D.k), was=RIT9.pop, done=false;
 if(!(p||D.steps)||D.on===undefined||D.at===undefined)return HUB_SET_NOT;
 if(D.steps){
  /* more than one practice is one ritual, which the pop-up cannot add, so its own start is called */
  var W={on:D.on,at:D.at,rep:RIT9_REP}, S0=ritWhenSpan(W,ritToday0()), st=ritRead(), seat=st.r.unread?D.seat||'':st.c.band;
  done=ritStartPlan({steps:D.steps,band:seat,track:ritPr(D.steps[0]).track,tags:seat?[seat]:null,at:D.at||null,tm:D.tm||null,where:'',
   on:D.on,days:S0.days,fromDay:S0.from,join:true},'Added. '+hubSetNames(D.steps)+'.')===true;}
 else{
  RIT9.pop={kind:rit9KindOfStep(D.k),nm:p.nm,on:D.on||[0,1,2,3,4,5,6],at:D.at,tm:D.tm?String(D.tm):'',where:'',from:null,rel:null,edit:null};
  try{done=rit9Add()===true;}finally{RIT9.pop=was;}}
 if(!done)return HUB_SET_NOT;
 HUB.did=true; hubSetPut(null);
 var d0=ritToday0(), first=ritWhenSpan({on:D.on,rep:RIT9_REP},d0).from;
 return 'It\'s in your week. It starts '+(first===d0?'today':first===d0+1?'tomorrow':'on '+RIT_WDF[ritWd(first)])+'.'
  +(D.seat?hubSetRelOffer()||fhArch():'');}
function hubSetNo(a){
 if(a.k==='thread')return hubThrNo(a);
 if(a.k==='av7')return hubAvNo(a);
 if(a.k==='close'){hubCloseMark('no',a.mask); return 'Okay. It stays where it is.';}
 if(a.k==='point')return hubSetRitOffer('Okay, not saved there.')||'Okay, not saved there.'+fhArch();
 if(a.k==='rstart')return 'Okay. It\u2019s here when you want it.'+fhArch();
 if(a.k==='avatar')return hubSetAsk({k:'avatar',step:a.step,todo:a.todo,edit:a.edit,more:a.more},hubLn('keep_no')+' '+(a.more?hubLn('av_more').replace(/^[^.?]*\. /,''):hubLn(a.step==='be'?'av_be':'av_shed')));
 return hubSetAsk({k:'ritual',step:'fix'},'What should change: the practice, the days or the time?');}

/* ---------------- on the page ---------------- */
/* THE QUESTION STANDS UNTIL IT IS ANSWERED. CQ says it once, and a person
   typing in a quiet room may not hear it, so it is on the card with the
   Source AI mark, through the line check, and nothing beside it. */
function hubSetCard(c){
 var a=HUB.armed, x=a&&(a.kind==='set'||a.kind==='open')&&hubStaged(a)?a:HUB.set&&CURP&&HUB.set.pid===CURP.id&&Date.now()-HUB.set.at<HUB_SET_MS?HUB.set:null;
 clearTimeout(HUB_SET_T); c.classList.toggle('st-hset',!!x);
 if(!x)return false;
 clearTimeout(HUB_CARD_T);
 var line=x.kind==='open'?'Want to open it?':x.line, own=x===a&&a.kind==='set'&&!a.plan;
 /* ONE LINE, ONCE. With the talk on screen the question is already its last line, and the card drew it
    again under that: the same sentence twice (his screenshot, 25 December) */
 var said=talkrOn()&&TALKR.rows.filter(function(r){return r.w==='src'&&!r.row;}).pop();
 c.innerHTML=(!(said&&String(said.t).indexOf(line)>=0)&&srcLineOk(line,{kind:'reading'})?'<p class="st-hq src-ai" data-say="question">'+srcMark('SeaQ asks this. It is a question, never a reading.')+esc(line)+'</p>':'')
  +(own?'<p class="st-hown" data-say="value">\u201C'+esc(a.text)+'\u201D</p>':'')+(x===a?'<span class="st-hyn">'+hubYesNo()+'</span>':'');
 c.hidden=false;
 HUB_SET_T=setTimeout(hubCardPaint,Math.max(0,(x===a?HUB_ARM_MS:HUB_SET_MS)-(Date.now()-x.at))+50);
 return true;}
cqPlug({id:'avatar',job:{avset:{preview:hubSetStart},set:{run:hubSetRun,no:hubSetNo},open:{run:function(a){return hubShow(a.page);},no:'Okay.'}}});
cqPlug({id:'ritual',job:{ritset:{preview:function(){return hubSetRit('');}}}});
/* ---------------- four plain asks, 25 December ---------------- */
/* ADD A PRACTICE is the setup with its first answer given: days and time are
   still asked, and the whole of it is said back for a yes */
function hubSetAdd(what){
 if(showOnly())return hubExample();
 hubSetPut({});
 return hubSetPlan(what,hubNorm(what),{k:'ritual',step:'k'})||hubSetNext({},'');}
/* what is due today and not marked. ritLog is a toggle, so only these reach it */
function hubSetDue(){
 var d=ritToday0(), all=ritPlans().filter(function(p){return ritCovers(p,d);});
 return {all:all,left:all.filter(function(p){var e=ritEntryFor(p,d); return !(e&&ritIsDone(e.x));})};}
function hubSetDid(){
 if(showOnly())return hubExample();
 var D=hubSetDue(), L=D.left;
 if(!L.length)return D.all.length?'Today is already marked done.':ritPlans().length?'Nothing is due today.':'You have no ritual yet.';
 HUB.armed={at:Date.now(),kind:'ritdid',pid:CURP.id,ids:L.map(function(p){return p.id;})};
 var nm=L.map(function(p){return ritName(p.steps);});
 return (nm.length>1?nm.slice(0,-1).join(', ')+' and '+nm[nm.length-1]:nm[0])+'. Mark '+(L.length>1?'them':'it')+' done for today?';}
function hubSetDidRun(a){
 if(showOnly())return hubExample();
 var mine=function(p){return a.ids.indexOf(p.id)>=0;};
 hubSetDue().left.filter(mine).forEach(function(p){ritLog(p.id);});
 HUB.did=!hubSetDue().left.some(mine);
 return HUB.did?'Marked done for today.':'That didn\'t save. Today is not marked.';}
/* A FULL RELEASE is the release page's own, opened on its ready screen. What it
   works on is what a quick one would take, and Begin stays the person's press. */
function hubSetFull(){
 if(showOnly())return hubExample();
 var b=meterBudget(CURP); if(!b.allow||!(b.left>0))return 'No patterns left in your allowance. Nothing has started.';
 var ids=hubJustNamed()||qpgIds(hubOpenTalk()||'release');
 if(!ids.length)return hrAsk({});
 HUB.armed={at:Date.now(),kind:'fullrel',pid:CURP.id,ids:ids};
 return 'That\'s '+hubFeels(ids)+'. Open the full release?';}
function hubSetFullRun(a){
 if(hubRunning())return 'A release is already open.';
 relOpen(a.ids);
 return RUN.open&&RUN.phase==='welcome'?'It\'s open. Begin is on the screen.':'That did not open. Nothing has changed.';}
/* STOP BRINGING IT UP. The rows that hold the thing leave CQ's own list of what
   to ask about, with what was kept to ask after, and this talk opens nothing
   earlier by itself. The record keeps every story. Only the person can raise it. */
function hubSetSame(what){var w=hubWords(what); return function(p){var h=hubWords(p); return !!w.length&&w.every(function(x){return h.indexOf(x)>=0;});};}
/* quiet at once, and nothing is deleted without a yes */
function hubSetQuiet(what){
 if(showOnly())return hubExample();
 var same=hubSetSame(what); SRC_THR.shut=true;
 if(SRC_THR.active&&same(SRC_THR.active))SRC_THR.active='';
 if(SRC_THR.pin&&same(SRC_THR.pin.p)){SRC_THR.pin=null; SRC_THR.first=null;}
 if(!thrRows(CURP.id).some(function(r){return same(r.p);}))return 'Okay. I won\u2019t bring that up.';
 HUB.armed={at:Date.now(),kind:'quiet',pid:CURP.id,what:what};
 return 'Okay, not now. Do you want me to forget it for good?';}
function hubSetForget(a){
 var same=hubSetSame(a.what); srcThrGone(same);
 return thrRows(CURP.id).some(function(r){return same(r.p);})?'That didn\u2019t save. It is still there.':'Okay. It\u2019s forgotten.';}
cqPlug({id:'ritual',job:{ritadd:{preview:hubSetAdd},ritdid:{preview:hubSetDid,run:hubSetDidRun,staged:function(){return true;},no:'Okay. Nothing is marked.'}}});
cqPlug({id:'release',job:{fullrel:{preview:hubSetFull,run:hubSetFullRun,staged:function(){return !hubRunning();}}}});
cqPlug({id:'cq',job:{quiet:{preview:hubSetQuiet,run:hubSetForget,staged:function(){return true;},no:'Okay. I kept it.'}}});
if(typeof document!=='undefined'){
 var hubSetCss=document.createElement('style'); hubSetCss.id='hubset-css';
 hubSetCss.textContent=[
  '.st-hcard.st-hset{flex-wrap:wrap;gap:14px;text-align:center}',
  '.st-hset .st-hq,.st-hset .st-hown{flex:1 1 100%;margin:0;color:var(--ink)}',
  '.st-hset .st-hq .src-mk{margin-right:8px;vertical-align:-2px}',
  '.st-hset .st-hown{overflow-wrap:anywhere}',
  '.st-hyn{display:inline-flex;gap:18px}'].join('\n');
 document.head.appendChild(hubSetCss);}
