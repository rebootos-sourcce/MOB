/* ============================================================
   THE FIVE BUTTONS, FIRST PRESS, 31 December. The owner: "a first time press,
   we want those buttons to be set up ... a standard setup for all users, like
   a consistent setup ... It asks me if I want to do it now."

   Pressed live as a brand new person, five buttons gave five different first
   presses: two asked first, two started talking at once, Audio said nothing,
   and no button showed whether it had ever been set up. So one rule for all
   five. Not set up, a press says one short line, asks, and waits for a yes.
   Set up, the press does what it did before: this file answers nothing then.

   WHAT "SET UP" IS is read off what is kept, never off a flag of its own:
   both halves of the avatar, one release run to its end, a ritual running,
   one thread kept, one sound played or saved. The one mark kept here, in this
   browser and never the record, is that a person said yes and started, so a
   lapse or a stop is picked up instead of welcomed again.

   PRESSES ONLY. A thing asked in words goes where it always went. The long
   welcomes are his words and are kept whole: a press said all of them before
   any choice, and now "what is this" at the question says them.

   A worked example asks nothing, because nothing on it can be set up.
   ============================================================ */
var FV_ORDER=['thread','release','avatar','ritual','audio'];
var FV_ID={avatar:'stcd-avatar',release:'stqrlaunch',ritual:'stcd-ritual',thread:'stcd-thread',audio:'stcd-audio'};
var FV_KIND={avatar:'avatar',release:'rel',ritual:'ritual',thread:'thread'};
/* the seven avatar talks (ui/hubavatar.js) are the avatar button's own question */
function fvK(k){return k==='av7'?'avatar':k;}
var FV_SAY={
 avatar:['Your avatar is who you\u2019re becoming, and what\u2019s in the way. {how}','Want to set it up now?'],
 release:['A quick release lets go of one stuck thing. You tell me what happened, then say short lines back.','Want to do one now?'],
 ritual:['Your ritual is a few small things you do each day.','Want to build your first one now?'],
 thread:['A thread is something you said that\u2019s worth coming back to.','Want to find your first one now?'],
 audio:['This is sound to listen to, for your day or for paying attention.','Want to pick one now?']};
var FV_NOT='Okay. It\u2019s here when you want it.';
var FV_TH_Q='What\'s been on your mind this week?';
var FV_KEY='source.fivebuttons', FV_QUIET_MS=8000;
var FV_WHAT=/^(?:(?:so|but|wait|ok|okay) )?(?:what is (?:this|that|it)(?: for| about)?|what is (?:a |an |my |the )?(?:quick release|release|ritual|thread|avatar)(?: for)?|how does (?:this|that|it) work|what does (?:this|that|it) do|what does that mean|tell me more|explain(?: (?:this|that|it))?)$/;
var FV_YES=/^(?:yes )?(?:please|set it up|let us do it|let us go|pick it up|i do|i would)(?: (?:please|now))?$/;
var FV={band:null,choosing:false,seen:{},pid:null,moved:[],sayN:0,text:'',quietAt:0,top:'',open:''};

/* the long welcome, less the question it ended on: the short question follows it */
function fvLong(k){
 return k==='avatar'?hubAvLong():k==='release'?HUB_REL_HELLO:k==='ritual'?HUB_RIT_HELLO
  :k==='thread'?HUB_TH_HELLO.replace(' '+FV_TH_Q,''):FV_SAY.audio[0];}
function fvMem(){try{var o=JSON.parse(STORE.get(FV_KEY)||'{}'); return o&&typeof o==='object'&&o[CURP.id]||{};}catch(e){return {};}}
function fvMark(k){
 if(!CURP||showOnly()||fvMem()[k])return;
 try{var o=JSON.parse(STORE.get(FV_KEY)||'{}'); if(!o||typeof o!=='object')o={};
  (o[CURP.id]||(o[CURP.id]={}))[k]=1; STORE.set(FV_KEY,JSON.stringify(o));}catch(e){}}
/* medStart (ui/medsound.js) says a sound began */
function fvHeard(){fvMark('heard');}
function fvSet(k){
 if(!CURP)return false;
 try{
  if(k==='avatar')return !hubSetLeft().length||hubAvAt()===HUB_AV7.length;
  if(k==='ritual')return hubSetRuns().length>0;
  if(k==='thread')return thrRows(CURP.id).length>0;
  if(k==='audio')return medSaved().length>0||!!fvMem().heard;
  /* finished is run to its end. A record that holds runs and no receipt in this browser is older than receipts */
  var r=rcptOf(CURP.id,false), q=CURP.meter&&CURP.meter.qr;
  return r.length?r.some(function(c){return !c.halted;}):!!(q&&q.runs&&q.runs.length);
 }catch(e){return false;}}
/* whether this is something never set up that can be: what the welcome and the
   coming back line offer (ui/cqname.js) */
function fvAsks(k){
 if(!CURP||showOnly()||HUB.story||hubRunning()||(typeof stSafe==='function'&&stSafe())||fvSet(k))return false;
 if(k==='release'){var b=meterBudget(CURP); return !!(QUICK_RELEASE_ENABLED&&b.allow&&b.left>0);}
 /* somebody who had a ritual is not asked about a first one: "You have no ritual running." already asks */
 if(k==='ritual')return !ritPlans().length;
 return true;}
/* whether they started one and stopped. A half already saved counts */
function fvStopped(k){
 if(!!fvMem()[k])return true;
 if(k==='avatar')return hubSetLeft().length===1||!!(HUB.held&&HUB.held.pid===CURP.id);
 if(k==='ritual'){var D=hubSetNow(); return D.k!==undefined||!!D.steps||D.on!==undefined;}
 return false;}
/* the avatar's opening for a question, and never the same line twice running: said again, the question alone */
function fvAvLine(q){
 var line=hubAvOpen(q), was=HUB.log.length?HUB.log[HUB.log.length-1].line:'';
 return hubHush(line)===was?hubSetFit(['Still on your avatar. '+q,q]):line;}
/* PICKED UP, IT GOES STRAIGHT TO THE QUESTION IT STOPPED ON, 31 December: "We stopped at X. Pick it up?" spent a
   turn on a yes that was then missed. Nothing is kept here: each setup still asks before it saves */
function fvResume(k,was){
 if(was){was.off=0; return hubSetAsk(was,was.k==='avatar'?fvAvLine(hubSetQ(was)):hubSetFit([HUB_STAY_ON[was.k]+' '+hubSetQ(was),was.line]));}
 var line=k==='avatar'?hubSetStart(''):k==='ritual'?hubSetRit('')
  :k==='release'?hrAsk({},'We started a release. '+HUB_REL_ASK):hubThrAsk({step:'open'},'We started on a thread. '+hubLn('th_open'));
 /* THE BUTTON OPENS WITH THE AVATAR ITSELF, 1 January: what they filled in, before any question */
 if(k==='avatar'&&HUB.set&&HUB.set.k==='avatar'&&HUB.set.step!=='ready'&&!hubSetHas().be&&!hubSetHas().shed)line=hubSetAsk(HUB.set,fvAvLine(hubSetQ(HUB.set)));
 /* an answer said and never agreed to: the half already saved first, then their words and the keep question */
 var held=k==='avatar'&&HUB.armed&&HUB.armed.kind==='set'?HUB.armed:null, be=String((CURP.avatar||{}).description||'').trim();
 if(held&&held.step==='shed'&&be){var said=line.charAt(0)==='\u201c'?'And you said '+line:line; line=hubSetFit(['You want to become '+hubSetQt(be,'who you want to become')+'. '+said,line]); held.line=line;}
 if(HUB.set&&HUB.set.pid===CURP.id)HUB.set.fb=k;
 return line;}
/* ---------------- the press is the yes, 2 January ----------------
   His words: "there's like this checkbox and a cancel box that shows up ... for
   no reason." A press asked a yes or no out loud and drew two bare marks under
   it. OVERRIDDEN 25 December, both "no text popping up ever on this page" and a
   press "adds no line": a press now shows one true line and that service's own
   choices, same place and order for all five (the five buttons SPEC). */
function fvGo(label,run){return {label:label,run:run};}
function fvFit(long,short){return long.length<=72?long:short;}
/* a question whose answer is their own words: say it, type it, or later */
function fvOwnGo(){
 var out=[];
 if(window.SpeechRecognition||window.webkitSpeechRecognition||(typeof earsCan==='function'&&earsCan()))out.push(fvGo('Say it',function(){stMic(true);}));
 out.push(fvGo('Type it',function(){var b=document.getElementById('stkey'); if(b&&!HUB.typing)b.click();}));
 out.push(fvGo('Later',function(){fvClose();}));
 return out;}
function fvAvNever(edit){
 /* the choice is the yes the hello asked for: said here, or a stop reads the whole hello at them again */
 var ask=function(step,todo){return function(){fvMark('avatar'); hubSetFirst(HUB_AV_HELLO_KEY); return hubSetAsk({k:'avatar',step:step,todo:todo,edit:edit},hubLn(step==='be'?'av_be':'av_shed'));};};
 return [fvGo('Who I want to be',ask('be',['be','shed'])),fvGo('What holds me back',ask('shed',['shed','be']))];}
function fvRelNever(){
 var ask=function(line){fvMark('release'); hrFirst(); return hrAsk({},line);};
 return [fvGo('A moment',function(){return ask();}),
  fvGo('A feeling',function(){
   var feel=function(w){return function(){ask(); hrTake(w,null);};};
   return {line:'Which feeling is it?',go:[fvGo('Fear',feel('fear')),fvGo('Anger',feel('anger')),
    fvGo('Another one',function(){return ask('Which feeling is it?');})]};}),
  fvGo('A habit',function(){return {line:'What is hard to stop?',go:fvOwnGo(),
   answer:function(v){var t=gripThing(v); return t?hubGripSize(t):null;}};})];}
/* two more practices at a time, off the same rows the ritual asks from */
function fvRitOthers(from){
 var top=hubSetStarter(), L=hubSetRows().filter(function(p){return !p.tc&&top.indexOf(p.k)<0;});
 var pg=L.slice(from,from+2); if(!pg.length){from=0; pg=L.slice(0,2);}
 return {line:'Which of these sounds right?',go:pg.map(function(p){return fvRitPick(p.k);})
  .concat([fvGo('Show me others',function(){return fvRitOthers(from+2);})])};}
function fvRitPick(k){
 var nm=ritPr(k).nm.replace(/^The /,'');
 return fvGo(nm,function(){fvMark('ritual'); hubSetFirst(HUB_RIT_HELLO_KEY); var x={k:'ritual',step:'k'}; hubSetAsk(x,'Which one?'); return hubSetPlan(ritPr(k).nm,hubSetNorm(ritPr(k).nm),x);});}
function fvThrNever(){
 var ask=function(q){return function(){fvMark('thread'); hubThrTurnNo(); return hubThrAsk({step:'open'},q());};};
 return [fvGo('My week',ask(function(){return FV_TH_Q;})),fvGo('Someone close to me',ask(function(){return HUB_TH_DEEP[1];})),
  fvGo('Something I put off',ask(function(){return HUB_TH_DEEP[2];}))];}
function fvAudioNever(){
 var to=function(k){return function(){medAudioGo(k); fvClose();};};
 return [fvGo('My day',to('day')),fvGo('My life',to('life')),fvGo('My attention',to('att'))];}
function fvPage(k){
 return k==='avatar'?TAB.INTAKE:k==='ritual'?TAB.RITUAL:k==='audio'?TAB.JOURNEY:k==='release'?TAB.QUICK:TAB.STORY;}
/* the band for one button: one line off the record, and one to three choices */
function fvBeat(k){
 var never=!fvSet(k);
 if(showOnly())return {line:'This is an example, not your record.',go:[fvGo('Go to mine',function(){hubToYou(); fvClose();}),
  fvGo('See its page',function(){fvClose(); setTab(fvPage(k)); render();})]};
 if(k==='release'){
  var bg=meterBudget(CURP);
  if(!bg.allow||!(bg.left>0))return {line:'No release left this week. You can still look back.',
   go:[fvGo('What changed',function(){return hubReleases();}),fvGo('See plans',function(){fvClose(); paywallOpen(null,null);})]};
  var rc=never?[]:rcptOf(CURP.id,false).filter(function(r){return r&&r.t;}).sort(function(a,b){return Date.parse(b.t)-Date.parse(a.t);});
  if(never)return {line:'A release lets go of one stuck thing. What feels stuck?',go:fvRelNever()};
  var nm=rc.length?hubFeels((rc[0].addr||[]).slice(0,1)):'', when=rc.length?hubWhen(rc[0].t,Date.now()):'';
  var go=[];
  if(qpgIds('release').length)go.push(fvGo('What weighs most',function(){return hubQuick('');}));
  go.push(fvGo('Something new',function(){return {line:'What feels stuck?',go:fvRelNever()};}));
  go.push(fvGo('What changed',function(){return hubReleases();}));
  return {line:nm&&when?fvFit('Your last release was '+nm+', '+when+'. What now?','Your last release is done. What now?'):'Your last release is done. What now?',go:go};}
 if(k==='avatar'){
  /* her own offer, drawn: a press on it is the yes, and nothing is started by drawing it */
  if(!showOnly()&&hubAvNew())return {line:'Want to set it up now?',go:[fvGo('Set it up',function(){hubAvPress();}),fvGo('Later',function(){fvClose();})]};
  if(never)return {line:'Your avatar is who you want to be. Two answers build it. Which first?',go:fvAvNever(false)};
  var ids=avQueueAll().filter(function(n){return !n.story&&BY[n.i];}).slice(0,3).map(function(n){return n.i;}), av=[];
  if(ids.length)av.push(fvGo('Release what stops me',function(){return hubQuick('',false,undefined,ids);}));
  av.push(fvGo('See my avatar',function(){fvClose(); setTab(TAB.INTAKE); render();}));
  av.push(fvGo('Change an answer',function(){return {line:'Which one do you want to change?',go:fvAvNever(true)};}));
  return {line:'Your avatar is set. What do you want to do?',go:av};}
 if(k==='ritual'){
  var running=hubSetRuns(), week=fvGo('See my week',function(){fvClose(); setTab(TAB.RITUAL); render();});
  if(never&&!ritPlans().length)return {line:'A ritual is one small thing you do each day. Which one?',
   go:hubSetStarter().slice(0,2).map(fvRitPick).concat([fvGo('Show me others',function(){return fvRitOthers(0);})])};
  if(!running.length)return {line:'Your ritual has ended. What next?',go:[fvGo('Build a new one',function(){return hubSetRit('');}),week]};
  var today=ritToday0(), due=running.filter(function(p){var e=ritEntryFor(p,today); return ritDue(p,today)&&!(e&&ritIsDone(e.x));});
  /* not due is not done: a weekday ritual pressed on a Saturday read as done */
  var any=running.some(function(p){return ritDue(p,today);});
  if(!due.length)return {line:any?'Today\u2019s ritual is done.':'Nothing is due today.',go:[week,fvGo('Add another',function(){return hubSetRit('');})]};
  var d=due[0], name=d.steps?hubSetNames(d.steps):'your ritual', min=d.tm||(d.steps?ritMin(d.steps):0);
  return {line:fvFit('Today\u2019s ritual is '+name+(min?', '+hubSetMin(min):'')+'.','Your ritual is ready for today.'),
   go:[fvGo('Start it',function(){fvClose(); setTab(TAB.RITUAL); render();}),
    fvGo('Mark it done',function(){ritLog(d.id); return {line:'Today\u2019s ritual is done.',go:[]};}),week]};}
 if(k==='thread'){
  if(never)return {line:'A thread is something you keep coming back to. Where do we start?',go:fvThrNever()};
  var rows=hubThrRows(), row=rows[0], th=[];
  /* every one resting: nothing to pick up, so it asks where to start */
  if(!row)return {line:'No thread kept yet. Where do we start?',go:fvThrNever()};
  /* the words a person would say, so the wait for their answer is set the one way */
  if(row)th.push(fvGo('Pick it up',function(){HUB.pressing=true; try{hubTry(HUB_TAP.thread);}finally{HUB.pressing=false;}}));
  if(rows.length>1)th.push(fvGo('Another one',function(){return hubThrPickup({other:true});}));
  th.push(fvGo('Start a new one',function(){return {line:'Where do we start?',go:fvThrNever()};}));
  return {line:row?fvFit('Your last thread was \u201c'+row.p+'\u201d. Where to?','You have a thread open. Where to?'):'You have a thread open. Where to?',go:th};}
 if(never)return {line:'An audio journey is something to listen to. What is it for?',go:fvAudioNever()};
 var key=devGet('medlast'), last=medNames().filter(function(x){return x[2]===key;})[0], au=[];
 if(last)au.push(fvGo('Play it again',function(){medSayPlay('last'); fvClose();}));
 au.push(fvGo('Something else',function(){return {line:'What is it for?',go:fvAudioNever()};}));
 au.push(fvGo('Make my own',function(){medAudioGo('own'); fvClose();}));
 return {line:last?fvFit('Your last audio journey was '+last[1]+'. What now?','What do you want to listen to?'):'What do you want to listen to?',go:au};}
/* the choices for a question a setup is waiting on, said or pressed alike */
function fvAfter(){
 var a=HUB.armed&&HUB.armed.pid===CURP.id?HUB.armed:null, q=HUB.set&&HUB.set.pid===CURP.id?HUB.set:null;
 var turn=function(label,v){return fvGo(label,function(){hubTry(v||label);});};
 var x7=a?(a.k==='av7'?a:null):q&&q.k==='av7'?q:null;
 if(x7)return hubAvChoices(x7,!!a);
 if(a&&a.kind==='set'&&FV_KIND[a.k]){
  if(a.k==='ritual'&&a.step==='add')return {line:a.line,go:[turn('Add it','yes'),turn('Change it','change it')]};
  return {line:a.line,go:[turn('Keep it','yes'),turn('Say it again','no')]};}
 /* HOW LONG IS NOT A YES OR A NO: the three shortest, the rest said aloud */
 if(a&&a.kind==='count')return hubStaged(a)&&a.line?{line:a.line,go:CQ_SIZES.slice(0,3).map(function(n){
  return fvGo(qpgMin(n)+' min',function(){hubSizePress(n);});})}:null;
 if(a)return hubStaged(a)&&a.line?{line:a.line,go:[turn('Yes'),turn('Not now','not now')]}:null;
 if(!q)return null;
 var line=hubSetQ(q)||q.line;
 if(q.k==='avatar'&&q.more)return {line:q.line,go:[fvGo('One more',function(){return {line:'What else gets in your way?',go:fvOwnGo()};}),turn('That\u2019s all','that is all')]};
 if(q.k==='ritual'&&q.step==='on')return {line:line,go:[turn('Every day'),turn('Weekdays'),fvGo('Other days',function(){return {line:'Say the days by name.',go:fvOwnGo()};})]};
 if(q.k==='ritual'&&q.step==='at')return {line:line,go:[turn('Any time'),turn('Morning','in the morning'),turn('Evening','in the evening')]};
 return {line:line,go:fvOwnGo()};}
function fvSig(){
 var a=HUB.armed, q=HUB.set;
 return [a?a.kind+a.at+a.line:'',q?q.step+q.at+q.line:''].join('|');}
/* what is saved for one button, read when its band opens, so a save can be told
   from a question that was only dropped */
function fvSaved(k){
 var a=(CURP&&CURP.avatar)||{};
 if(k==='avatar')return [a.name,a.title,a.description,a.shedName,a.shedDescription].join('|');
 if(k==='ritual')return String(ritPlans().length);
 if(k==='thread')return String(thrRows(CURP.id).length);
 return '';}
function fvShow(k,beat){
 var had=FV.band&&FV.band.k===k&&FV.band.pid===CURP.id?FV.band.had:fvSaved(k);
 FV.band={k:k,pid:CURP.id,line:beat.line,go:beat.go||[],answer:beat.answer||null,sig:fvSig(),had:had};}
/* BEAT FOUR: what was kept, and one next step or none. null while the flow is
   still asking, or when nothing was saved */
function fvKept(b){
 if(b.had===undefined||fvSaved(b.k)===b.had)return null;
 var q=HUB.set&&HUB.set.pid===CURP.id?HUB.set:null, a=HUB.armed&&HUB.armed.kind==='set'?HUB.armed:null;
 if(b.k==='avatar'){
  if(hubAvMid()||(q&&q.k==='av7')||(a&&a.k==='av7'))return null;
  /* an offer already standing (the point, the ritual) is the one next step */
  if(hubSetLeft().length||(a&&a.k==='avatar')||(q&&q.k==='avatar'))return null;
  /* an offer already following (the point, then a small ritual) is the one next step, and this line is spent */
  if(HUB.armed||HUB.set){b.had=undefined; return null;}
  var ids=avQueueAll().filter(function(n){return !n.story&&BY[n.i];}).slice(0,3).map(function(n){return n.i;});
  return {line:b.had.replace(/\|/g,'')?'Saved. Your avatar has the new answer.':'Saved. Your avatar has both answers now.',
   go:[ids.length?fvGo('Release what stops me',function(){return hubQuick('',false,undefined,ids);}):fvGo('See my avatar',function(){fvClose(); setTab(TAB.INTAKE); render();})]};}
 if(b.k==='ritual'){
  var p=ritPlans(), n=p[p.length-1], day=ritToday0(), on=n&&ritDue(n,day)&&ritStart0(n)<=day;
  return {line:'Your ritual is in your week.',go:on?[fvGo('Start it now',function(){fvClose(); setTab(TAB.RITUAL); render();})]:[]};}
 if(b.k==='thread')return {line:'Kept. You can come back to this thread any time.',go:[fvGo('Stay on it',function(){hubTry('stay on it');})]};
 return null;}
function fvClose(){
 var b=FV.band; FV.band=null;
 if(typeof srcVoiceStop==='function')srcVoiceStop();
 /* the place is kept, the question is not left waiting to swallow the next words */
 var a2=HUB.armed, q=HUB.set, k=FV_KIND[b?b.k:''];
 if(a2&&(a2.kind==='five'||a2.kind==='set'&&fvK(a2.k)===fvK(k))){if(a2.kind==='set')hubSetHold(a2); HUB.armed=null;}
 if(q&&k&&fvK(q.k)===fvK(k))HUB.set=null;
 fvPaint();}
/* one choice pressed. It answers with a new band, a line, or nothing at all
   when what it ran leaves the question in HUB */
function fvChoose(i){
 var b=FV.band, c=b&&b.go[i]; if(!c)return;
 if(typeof srcVoiceStop==='function')srcVoiceStop();
 /* a choice that is said for them comes back through fvTake: once, or it presses itself */
 var was=fvSig(), out; FV.choosing=true; try{out=c.run();}finally{FV.choosing=false;}
 if(FV.band!==b){fvPaint(); return;}
 if(out&&out.say)out=out.say;
 if(HUB.set&&HUB.set.pid===CURP.id)HUB.set.fb=b.k;
 /* a choice that finished the thing is beat four, which the painter draws */
 if(fvKept(b)){fvPaint(); return;}
 if(out&&typeof out==='object'&&out.go){fvShow(b.k,out); fvSay(out.line); return;}
 var nx=fvSig()!==was?fvAfter():null;
 if(typeof out==='string'&&out){fvShow(b.k,nx&&nx.line===out?nx:{line:out,go:nx?nx.go:[]}); fvSay(out); return;}
 if(nx){fvShow(b.k,nx);}
 fvPaint();}
/* ONE PRESS. True when it was answered here */
function fvPress(k){
 cqNamePark();
 if(!FV_ID[k]||!CURP||HUB.story||hubRunning()||(typeof stSafe==='function'&&stSafe()))return false;
 if(typeof FS!=='undefined'&&FS.up)fsClose();
 /* the offer she made is not a press of theirs, so the first press on it opens the button */
 if(FV.band&&FV.band.k===k&&!FV.band.offered){fvClose(); return true;}
 /* one voice: whatever is being said or written stops at the press */
 if(typeof srcVoiceStop==='function')srcVoiceStop();
 if(SRC_MODEL.pending)srcModelInvalidate();
 HUB.back=null;
 var a=HUB.armed, q=HUB.set;
 HUB.ask=HUB_TAP[k]||'';
 /* THE AVATAR BUTTON LEADS INTO THE SEVEN TALKS: her one welcome, or the question it stopped on */
 if(k==='avatar'&&!showOnly()&&hubAvNew())return hubAvPress();
 if(a&&a.kind==='set')hubSetHold(a);
 var beat;
 /* its own question still standing, or one stopped part way: back to it */
 if(a&&a.kind==='set'&&a.k===FV_KIND[k]&&hubStaged(a)){a.at=Date.now(); beat=fvAfter();}
 else{
  var same=q&&q.pid===CURP.id&&q.k===FV_KIND[k], live=same&&(k!=='thread'||!fvSet(k))&&Date.now()-q.at<=HUB_SET_MS&&q.step!=='ready'&&q.step!=='hello';
  var stopped=!showOnly()&&!fvSet(k)&&k!=='audio'&&fvStopped(k);
  HUB.armed=null;
  if(live){q.at=Date.now(); beat=fvAfter();}
  else if(stopped){HUB.set=null; var line=fvResume(k,same&&q.step!=='ready'&&q.step!=='hello'?q:null), now=fvAfter(); beat={line:line,go:now?now.go:fvOwnGo()};}
  else{HUB.set=null; beat=fvBeat(k);}}
 if(!beat)return false;
 /* an empty typing line lies where the choices go and hides them (the CSS below), so a press shuts it. One with
    words in it is left, as theirs */
 var typed=document.getElementById('hubline');
 if(window.innerWidth>720&&typed&&!typed.value.trim()){hubLeave(); if(typeof stRender==='function')stRender();}
 fvShow(k,beat);
 fvSay(beat.line);
 return true;}
function fvSay(line){
 var p=HUB.pressing, h=HUB.hush; HUB.pressing=true; HUB.hush=true;
 try{if(line)hubSay(line); if(SRC_MODEL.pending)srcModelInvalidate();}
 finally{HUB.pressing=p; HUB.hush=h; HUB.ask=''; if(FV.band)FV.band.sig=fvSig(); fvPaint();}}
/* the yes to an offer SeaQ made herself, said aloud. It opens the flow that was
   already there, at its first question */
function fvYes(a){
 var k=a.btn, line='';
 HUB.armed=null; FV.band=null; fvMark(k);
 if(k==='audio'){medAudioGo('day'); fvPaint(); return '';}
 if(k==='avatar'){hubSetFirst(HUB_AV_HELLO_KEY); line=hubSetStart('');}
 else if(k==='release'){hrFirst(); line=hubOpenTalk()?hubQuick('',false,undefined,null,true):hrAsk({});}
 else if(k==='ritual'){hubSetFirst(HUB_RIT_HELLO_KEY); line=hubSetRit('');}
 else {hubThrTurnNo(); line=hubThrAsk({step:'open'},hubLn('th_open'));}
 if(HUB.set&&HUB.set.pid===CURP.id){var s7=HUB.set.k==='av7'?hubAvChoices(HUB.set,false):null; HUB.set.fb=k; FV.band={k:k,pid:CURP.id,line:s7?s7.line:line,go:s7?s7.go:fvOwnGo(),answer:null,sig:fvSig()};}
 return line;}
/* the avatar offered by SeaQ herself, off their first answer or on coming back: the button's own yes and no. A
   first one is dropped by more talk (ui/hubstay.js) */
function fvAvOffer(line,first){
 HUB.armed={at:Date.now(),kind:'five',pid:CURP.id,btn:'avatar',line:'Want to set it up now?',nocard:true,first:!!first};}
function fvAnswer(yes){
 var a=HUB.armed; if(!a||a.kind!=='five'||!hubStaged(a))return false;
 HUB.armed=null; HUB.ask=yes?'Yes.':'No.';
 FV.band=null;
 var line=yes?fvYes(a):a.first?'Okay. Your avatar can wait. Tell me more about that.':hubLn('five_not');
 if(line)fvSay(line);
 return true;}
/* one spoken or typed turn, from hubTake */
function fvTake(v,armed){
 if(!CURP||(typeof srcSafe==='function'&&srcSafe(v)))return false;
 var t=hubNorm(v), a=armed&&armed.kind==='five'&&hubStaged(armed)?armed:null;
 var b=FV.band&&FV.band.pid===CURP.id?FV.band:null;
 var q=!armed&&HUB.set&&HUB.set.fb&&HUB.set.pid===CURP.id&&Date.now()-HUB.set.at<=HUB_SET_MS?HUB.set:null;
 /* "what is this" speaks his long welcome and leaves the line and the choices where they are */
 if((b||a||q)&&FV_WHAT.test(t)){
  var k=b?b.k:a?a.btn:q.fb, x=a||q||(HUB.set&&HUB.set.pid===CURP.id?HUB.set:null); if(x)x.at=Date.now(); if(armed)HUB.armed=armed;
  hubSay(fvLong(k)+(x&&x.line?' '+x.line:'')); fvPaint(); return true;}
 /* a choice's words said are the choice pressed */
 if(b&&!FV.choosing)for(var i=0;i<b.go.length;i++)if(hubNorm(b.go[i].label)===t){if(armed)HUB.armed=armed; fvChoose(i); return true;}
 if(b&&b.answer&&t){var out=b.answer(v); if(out){fvShow(b.k,{line:out,go:[]}); fvSay(out); return true;}}
 /* nothing waits on an answer, so "not now" said to a band closes it */
 if(b&&!armed&&!HUB.armed&&!HUB.set&&(HUB_NO.test(t)||HUBS_STOP.test(t))){fvClose(); hubSay(FV_NOT); return true;}
 /* A YES TO A NEW BUTTON TAKES THE FIRST CHOICE, which is the best one. He talks to her, and "yeah" after a
    press went nowhere once the yes and no were gone */
 /* armed is what hubTake lifted before it got here: a yes to a keep question is that question's */
 if(b&&!armed&&!HUB.armed&&!HUB.set&&!FV.choosing&&b.go.length&&!showOnly()&&!fvSet(b.k)){
  if(t==='skip'||t==='later'){fvClose(); hubSay(FV_NOT); return true;}
  var y=hubSetYes(v); if(HUB_YES.test(t)||HUBS_READY.test(t)||FV_YES.test(t)||y&&!y.rest){fvChoose(0); return true;}}
 /* other words close a band nothing waits on, and go to the talk */
 if(b&&!armed&&!HUB.armed&&!HUB.set&&!FV.choosing){FV.band=null; fvPaint(); return false;}
 if(!a)return false;
 var loose=hubSetYes(v), yes=HUB_YES.test(t)||HUBS_READY.test(t)||FV_YES.test(t)||!!loose&&!loose.rest;
 if(!yes&&!HUB_NO.test(t)&&!HUBS_STOP.test(t))return false;
 HUB.armed=a; fvAnswer(yes); return true;}

/* typed to an open band: a choice's words, or a yes, are the band's. Anything else closes a band nothing
   waits on and is filed as it was before */
function fvTyped(v){
 var b=FV.band; if(!b||HUB.armed||HUB.set||!CURP||b.pid!==CURP.id)return false;
 var t=hubNorm(v);
 if(b.answer||FV_WHAT.test(t)||b.go.some(function(c){return hubNorm(c.label)===t;})||hubSetYes(v)||HUB_NO.test(t)||/^(?:skip|later)$/.test(t))return hubTry(v);
 FV.band=null; fvPaint(); return false;}

/* ---------------- on the page ---------------- */
var FV_RING='<svg class="fb-ring" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21.25" pathLength="133"/></svg>';
/* WHICH SETUP IS OPEN, 1 January: the button whose question is standing, however it was reached, or '' */
function fvOpen(){
 if(!CURP)return '';
 var a=HUB.armed&&HUB.armed.pid===CURP.id?HUB.armed:null, now=Date.now(), id=function(k){return k==='rel'?'release':k;};
 /* the thread is kept and she asks whether to stay on it: that setup is done */
 if(!a&&HUB.set&&HUB.set.k==='thread'&&/^(?:stay|link)$/.test(HUB.set.step))return '';
 if(a&&a.kind==='five')return hubStaged(a)?a.btn:'';
 if(a&&HUB_STAY_ARMED[a.kind])return now-a.at<=HUB_SET_MS?fvK(id(hubSetWhichOne(a))):'';
 var q=HUB.set;
 if(q&&q.pid===CURP.id&&now-q.at<=HUB_SET_MS)return fvK(id(q.k));
 return document.getElementById('staj')?'audio':'';}
/* never over the safety door, a story being told or a release */
function fvBusy(){return !!(HUB.story||hubRunning()||(typeof stSafe==='function'&&stSafe()));}
function fvStopMoving(){FV.moved.forEach(function(x){x.cancel();}); FV.moved=[];}
/* ONE BAND, 2 January: the line and the choices between the circle and the
   row, laid over the page so nothing moves. It follows the question standing,
   so an answer said aloud turns the choices as a press does */
/* THE PAGE IS WRITTEN AGAIN UNDER THE BAND, 2 January. stRender runs when her voice starts and when it ends, and
   the band, a child of the row, left with it: out of the page for 8 to 77 ms, back as a new node that faded in
   again, and a keyboard's place on a choice was gone. The same node goes back in the same task */
function fvKeep(h,out){
 var box=document.getElementById('fvband'), at=document.activeElement;
 at=box&&box.contains(at)?at:null;
 h.innerHTML=out;
 var row=h.querySelector('.st-qrl');
 if(box&&row){row.appendChild(box); if(at)at.focus({preventScroll:true});}}
function fvBandPaint(row,busy){
 var box=document.getElementById('fvband');
 if(busy||(FV.band&&FV.band.pid!==CURP.id)||S.tab!==TABREAL(TAB.STORY))FV.band=null;
 var a=HUB.armed;
 /* a question SeaQ asked herself, off the welcome or coming back, shows as
    words with that service's choices and never only as sound */
 if(!FV.band&&!busy&&a&&a.kind==='five'&&a.pid===CURP.id&&hubStaged(a)){
  var own=fvBeat(a.btn); FV.band={k:a.btn,pid:CURP.id,line:a.line,go:own.go,answer:null,sig:fvSig(),offered:true};}
 if(!FV.band&&!busy&&a&&a.kind==='set'&&a.k==='close'&&a.pid===CURP.id&&hubStaged(a)){
  var yn=function(label,v){return fvGo(label,function(){HUB.done=null; hubTry(v);});};
  FV.band={k:'release',pid:CURP.id,line:a.say,go:[yn('Release it','yes'),yn('Not now','no')],answer:null,sig:fvSig(),offered:true};}
 var b=FV.band;
 if(b&&!FV.choosing&&b.sig!==fvSig()){
  var kept=fvKept(b);
  if(kept){
   /* a question still waiting (a thread's stay or leave) is left waiting */
   b.had=undefined; b.line=kept.line; b.go=kept.go; b.answer=null; b.sig=fvSig(); fvSay(kept.line); return;}
  var nx=fvAfter(); b.sig=fvSig();
  if(nx){b.line=nx.line; b.go=nx.go; b.answer=null;}
  /* the question is gone and nothing was kept: its choices go with it */
  else if(!HUB.set&&!HUB.armed)FV.band=b=null;}
 if(box&&(!b||box.parentNode!==row)){box.remove(); box=null;}
 if(!b)return;
 var key=b.k+'|'+b.line+'|'+b.go.map(function(c){return c.label;}).join('|');
 if(!box){box=document.createElement('div'); box.id='fvband'; box.setAttribute('role','group'); box.innerHTML='<p aria-live="polite"></p><div></div>'; row.appendChild(box);}
 box.setAttribute('data-k',b.k);
 if(box.__key!==key){box.__key=key; box.setAttribute('aria-label',b.line);
  box.firstChild.textContent=typeof srcLineOk!=='function'||srcLineOk(b.line,{kind:'reading'})?b.line:'';
  box.lastChild.innerHTML=b.go.map(function(c,i){return '<button type="button" class="fv-c" data-fv="'+i+'">'+esc(c.label)+'</button>';}).join('');
  /* it fades in for a new line only. A stylesheet's animation starts over every time its node is put back */
  if(box.__line!==b.line){box.__line=b.line;
   if(!rbStill()&&box.animate)[box.firstChild,box.lastChild].forEach(function(x,i){
    x.animate([{opacity:0},{opacity:1}],{duration:160,delay:i?250:100,easing:'ease',fill:'backwards'});});}}
 /* two rows at most in the Journal's column. Her opening lines are his words and are not cut, so a long one
    is set smaller */
 var said=box.firstChild; box.classList.remove('fv-long');
 if(document.body.classList.contains('mj')&&said.offsetHeight>60)box.classList.add('fv-long');
 /* three equal gaps between the ring's foot, the line, the choices and the row */
 var face=document.getElementById('srcface'), gap=15;
 /* mid rewrite the face is still parked off the page and has no box */
 if(!face||!face.getClientRects().length)face=document.getElementById('stuni');
 if(face){var f=face.getBoundingClientRect(), r=row.getBoundingClientRect(), foot=f.top+f.height/2+Math.min(f.width,f.height)/2;
  /* SeaQ's ring reaches past the face's own box (ui/seaqring.js), and measured off the face alone the line,
     the choices and the row were left 6 apart under it */
  var ring=typeof seaqRingAt==='function'&&seaqRingAt();
  if(ring)foot=Math.max(foot,f.top+f.height/2+SEAQ_RING_S.rf+SEAQ_RING_S.out);
  gap=Math.max(6,Math.min(28,Math.round((r.top-foot-box.firstChild.offsetHeight-box.lastChild.offsetHeight)/3)));}
 box.style.setProperty('--fv-g',gap+'px');}
/* ONE SMALL SETTLE, THEN THE NEXT ONE BREATHES THREE TIMES AND STOPS. At the fortieth look three beats and
   silence does not nag */
function fvSettle(row,k){
 fvStopMoving();
 if(rbStill())return;
 var b=row.querySelector('#'+FV_ID[k]); if(!b||!b.animate)return;
 FV.moved.push(b.animate([{transform:'scale(1)'},{transform:'scale(.94)',offset:.42},{transform:'scale(1)'}],{id:'fb-settle',duration:520,easing:'cubic-bezier(.34,1.56,.64,1)'}));
 var next=FV_ORDER.filter(function(x){return !fvSet(x);})[0], nb=next&&row.querySelector('#'+FV_ID[next]+' .fb-ring');
 if(!nb)return;
 [0,1,2].forEach(function(i){FV.moved.push(nb.animate([{opacity:1},{opacity:.35,offset:.5},{opacity:1}],{id:'fb-breathe',duration:1400,delay:1120+i*8000,easing:'cubic-bezier(.45,0,.55,1)'}));});}
/* UNDER 1200 WIDE, PHONES AND TABLETS, THE ROW SITS LOW ENOUGH FOR HER LINE, 2 January: the line, the choices and three gaps live between
   SeaQ's ring and the row, and halving the room left them 6 apart over an empty foot. The row is placed for a three
   row line at 12 apart (166 under the ring), or halfway down where that is lower, and never past the frame's foot.
   It does not read the band, so nothing moves on a press. Moved by top and not by margin, which made the column
   taller and lifted the circle 8 (tests/cqnotext.js) */
var FV_ROOM=170;
function fvSpace(row){
 var root=document.documentElement.style;
 /* the tour card and a reveal card stand in the room below the row: with either up it goes back to where they were
    measured against (tests/firstrun.js) */
 if(window.innerWidth>=1200||document.body.classList.contains('mj')||document.querySelector('.rvp,#ftut')){if(FV.top){root.removeProperty('--fb-top'); FV.top='';} return;}
 /* a card under her (ui/secret.js) follows the row in the page, moved down as far as the row is; it also makes
    the frame taller, so the row keeps the place it had and is not measured again while the card is up */
 if(document.querySelector('.sx-host'))return;
 var face=document.getElementById('srcface')||document.getElementById('stuni'), stage=document.getElementById('stage');
 if(!face||!stage||!row.closest('.cq-bare'))return;
 var f=face.getBoundingClientRect(), r=row.getBoundingClientRect(); if(!r.height||!f.height)return;
 var foot=f.top+f.height/2+Math.min(f.width,f.height)/2;
 if(typeof seaqRingAt==='function'&&seaqRingAt())foot=Math.max(foot,f.top+f.height/2+SEAQ_RING_S.rf+SEAQ_RING_S.out);
 /* the typing line hangs under the row and takes its own room there */
 var line=document.querySelector('.st-hline'), under=line?Math.max(0,line.getBoundingClientRect().bottom-r.bottom):0;
 var end=stage.getBoundingClientRect().bottom, low=end-8-r.height-under;
 var want=Math.min(low,Math.max(foot+FV_ROOM,(foot+end-r.height-under)/2));
 if(Math.abs(want-r.top)<=1)return;
 var to=Math.max(0,Math.round((parseFloat(FV.top)||0)+want-r.top))+'px';
 if(to!==FV.top){FV.top=to; root.setProperty('--fb-top',to);}}
function fvPaint(){
 var row=typeof document!=='undefined'&&document.querySelector('.st-qrl'); if(!row||typeof CURP==='undefined'||!CURP)return;
 var pid=CURP.id, busy=fvBusy(), fresh=FV.pid!==pid, done=null;
 if(fresh){FV.pid=pid; FV.seen={}; fvStopMoving();}
 if(busy)fvStopMoving();
 /* its ring takes its own colour while a setup is open, and it chimes once as it opens (ui/sound.js) */
 var open=busy?'':fvOpen();
 if(FV.band)open=busy?'':FV.band.k;
 if(!fresh&&open&&open!==FV.open&&typeof sfx==='function')sfx('fv_'+open);
 FV.open=open;
 FV_ORDER.forEach(function(k){
  var b=row.querySelector('#'+FV_ID[k]); if(!b)return;
  var on=fvSet(k), v=on?'1':'0';
  if(!b.querySelector('.fb-ring'))b.insertAdjacentHTML('beforeend',FV_RING);
  var o=open===k?'1':'0';
  if(b.getAttribute('data-set')!==v||b.getAttribute('data-open')!==o){b.setAttribute('data-set',v); b.setAttribute('data-open',o);
   b.setAttribute('aria-description',o==='1'?'Open now':on?'Done before':'Not started');}
  /* a finish inside a release or a story settles once it is over, so what was seen is not moved on until then */
  if(fresh||!(k in FV.seen))FV.seen[k]=on;
  else if(!busy&&row.getClientRects().length){if(on&&!FV.seen[k])done=k; FV.seen[k]=on;}});
 if(done)fvSettle(row,done);
 fvBandPaint(row,busy);
 hubBackTick();
 fvSpace(row);}
/* started is read off the question standing, however it was reached, so a setup begun by voice and stopped is
   picked up from the button too */
function fvStarted(){
 var q=HUB.set; if(!q||!CURP||q.pid!==CURP.id||q.step==='ready'||q.step==='hello')return;
 var k=Object.keys(FV_KIND).filter(function(x){return FV_KIND[x]===fvK(q.k);})[0]; if(k&&!fvMem()[k])fvMark(k);}
/* THE PARKED NAME IS ASKED AT THE NEXT NATURAL STOP: nothing waiting, nothing playing, and eight quiet seconds */
function fvNameStop(){
 if(!CURP||CQN.parked!==CURP.id)return;
 if(cqCallName()){CQN.parked=null; return;}
 var talk=String(typeof ST_TEXT==='string'?ST_TEXT:'')+'|'+HUB.draft;
 var held=S.tab!==TABREAL(TAB.STORY)||showOnly()||fvBusy()||document.hidden||(HUB.armed&&hubStaged(HUB.armed))
  ||(HUB.set&&HUB.set.pid===CURP.id&&Date.now()-HUB.set.at<=HUB_SET_MS)||FV.band||SRC_MODEL.pending||SRC_VOICE.el||SRC_VOICE.pendingAbort
  ||document.getElementById('staj')||MEDP.on||(typeof FS!=='undefined'&&FS.up)||(typeof OB!=='undefined'&&OB.open);
 if(held||FV.sayN!==HUB.sayN||FV.text!==talk){FV.sayN=HUB.sayN; FV.text=talk; FV.quietAt=Date.now(); return;}
 /* one question at a time: while her last line is a question they are still on, it is not a stop */
 var said=hubTalked(SRC_CHAT).filter(function(x){return x.w==='src'&&x.q&&!x.mp;});
 var asked=said.length>0&&/\?\s*$/.test(said[said.length-1].q);
 if(Date.now()-FV.quietAt<(asked?HUB_ARM_MS:FV_QUIET_MS))return;
 cqNameLater();}
if(typeof document!=='undefined'){
 var fvCss=document.createElement('style'); fvCss.id='five-css';
 fvCss.textContent=[
  '.st-qrl>.st-qrl-btn{position:relative}',
  '.st-qrl>.st-qrl-btn[data-set]{border-color:transparent}',
  '.st-qrl-btn>.fb-ring{position:absolute;top:-1px;left:-1px;width:calc(100% + 2px);height:calc(100% + 2px);fill:none;stroke-width:1.5;pointer-events:none}',
  '.st-qrl-btn[data-set="0"]>.fb-ring{stroke:color-mix(in srgb,var(--ink) 50%,transparent);stroke-dasharray:3 4}',
  '.st-qrl-btn[data-set="1"]>.fb-ring{stroke:var(--accent)}',
  '.st-qrl-btn[data-set="1"]{color:var(--ink)}',
  '.st-qrl>.st-qrl-btn[data-set]:hover>.fb-ring,.st-qrl>.st-qrl-btn[data-set]:focus-visible>.fb-ring{stroke:var(--ink)}',
  /* a ring colour each while its setup is open (the team's pick off the seat colours, which both lights carry) */
  '#stcd-thread{--fb-c:var(--eye)}#stqrlaunch{--fb-c:var(--root)}#stcd-avatar{--fb-c:var(--solar)}#stcd-ritual{--fb-c:var(--heart)}#stcd-audio{--fb-c:var(--throat)}',
  '.st-qrl>.st-qrl-btn[data-set][data-open="1"]>.fb-ring{stroke:var(--fb-c);stroke-width:2.5;stroke-dasharray:none}',
  /* the part's own colour was picked against a white page: throat blue on the indigo page all but vanished
     round the headphones. On a page colour the pressed ring takes the page's ink */
  'body.sc-on .st-qrl>.st-qrl-btn[data-set][data-open="1"]>.fb-ring{stroke:var(--sc-ink)}',
  '#fvband{position:absolute;bottom:calc(100% + var(--fv-g,15px));left:50%;transform:translateX(-50%);z-index:5;width:min(720px,calc(100vw - 32px));display:flex;flex-direction:column;align-items:center;gap:var(--fv-g,15px);text-align:center;color:var(--ink)}',
  '#fvband>p{margin:0;font-size:20px;line-height:28px;font-weight:500}',
  '#fvband>div{display:flex;justify-content:center;gap:16px;width:100%}',
  '#fvband .fv-c{flex:0 1 224px;min-width:0;height:44px;padding:0 8px;border-radius:999px;border:1.5px solid var(--fb-c,var(--ink));background:var(--bg,#fff);color:var(--ink);font:500 16px/20px inherit;font-family:inherit;cursor:pointer}',
  /* the Story page in one colour (ui/storycolor.js) fills every button on the stage and takes its edge off. The
     line and the words follow its page and ink; a choice keeps an edge in the ink, or on a colour where the fill
     falls back to the page's own it is a word and not a button */
  'html body.sc-on #stage #fvband .fv-c{border-color:var(--sc-ink)!important}',
  '#fvband[data-k=thread]{--fb-c:var(--eye)}#fvband[data-k=release]{--fb-c:var(--root)}#fvband[data-k=avatar]{--fb-c:var(--solar)}#fvband[data-k=ritual]{--fb-c:var(--heart)}#fvband[data-k=audio]{--fb-c:var(--throat)}',
  '@media(max-width:720px){#fvband{gap:var(--fv-g,12px)}#fvband>p{font-size:18px;line-height:26px}#fvband>div{gap:8px}#fvband .fv-c{height:52px;font-size:15px}}',
  /* the row 40 in from the frame's foot, the corner symbols' own inset from its top. Their sides are held to the
     comp (tests/storycq.js B19) and are left where they are */
  '@media(min-width:721px){#story .cq-bare .st-qrl{margin-bottom:21px}}',
  /* ROOM FOR THREE EQUAL GAPS UNDER THE RING, 2 January. Made always and never on a press, so nothing moves:
     the row sits up to 26 lower, and on a short screen the circle is smaller and the row keeps its place
     (the height taken from it is handed to the row's margin). Shrinking alone gains nothing, as the
     column is centred and the row rises with it. A line's second row is the 30 SeaQ is lifted by, always: her
     size is the comp's and is not spent on it (tests/storycq.js B15) */
  '@media(min-width:1200px){#story{--fv-cut:clamp(0px,calc((900px - 100vh)*.29),60px)}'+
   'body.tab-story:not(.st-full):not(.mj) #story #stflow.st-simple.cq-bare .st-uni{height:calc((100vh - 136px)*0.5893 + 4px - var(--fv-cut))}'+
   'body.tab-story:not(.st-full):not(.mj) #story #stflow.st-simple.cq-bare .st-uni{position:relative;top:-30px}'+
   'body.tab-story:not(.st-full):not(.mj) #story .cq-bare .st-qrl{margin-top:calc(14px + var(--fv-cut));position:relative;top:var(--fv-down)}'+
   '#story{--fv-down:clamp(0px,calc((1000px - 100vh)*.5),26px)}'+
   '#story .st-tbox .st-hline{translate:0 var(--fv-down)}#story:has(#fvband) .st-tbox .st-hline{translate:0 calc(var(--fv-down) - 14px)}}',
  /* the typing line opens where the choices are, and lay across them: while it is open the words answer */
  '@media(min-width:721px){#story:has(.st-tbox .st-hline) #fvband>div{visibility:hidden}}',
  '@media(max-width:1199px){body:not(.mj) #story #stflow.cq-bare .st-qrl{position:relative;top:var(--fb-top,0px)}body .sx-host{margin-top:calc(8px + var(--fb-top,0px))}}'
  +'@media(max-width:720px){'
  /* on a short phone the circle is a little smaller, always and not only when she speaks, so her line has room */
  +'body.tab-story:not(.st-full):not(.mj) #stflow.cq-bare #srcface{max-height:max(220px,calc(100vh - 436px))}}',
  /* ON THE JOURNAL, 2 January (the spec's Journal and phone): SeaQ has a column and not a page, so the same band
     stands under the five, its choices one over another, on the page's own colour. Bank and Vault and the chain
     under it are hidden while it is up, so nothing moves and nothing shows through */
  'html body.mj #mjcq #stjr>.st-qrl{position:relative}',
  'html body.mj #fvband{top:calc(100% + 12px);bottom:auto;width:100%;gap:12px;z-index:31;background:var(--bg,#fff)}',
  'html body.mj #fvband>p{font-size:18px;line-height:26px}',
  'html body.mj #fvband.fv-long>p{font-size:15px;line-height:22px}',
  '@media(max-width:720px){html body.mj #fvband.fv-long>p{margin-left:-12px;margin-right:-12px}}',
  '@media(max-width:380px){html body.mj #fvband.fv-long>p{font-size:14px;line-height:21px}}',
  'html body.mj #fvband>div{flex-direction:column;align-items:center;gap:8px}',
  'html body.mj #fvband .fv-c{flex:none;width:224px;height:44px;font-size:16px}',
  'body.mj:has(#fvband) #impsw,body.mj:has(#fvband) #imprail{visibility:hidden!important}',
  /* on a phone Today is the next thing down the page and was drawn through the band */
  'body.mj:has(#fvband) #mjcq{position:relative;z-index:25}',
  /* and stacked, Today is what the band lies on, as Bank and Vault are on a desk: gone while it is up */
  '@media(max-width:1180px){body.mj:has(#fvband) #j3host{visibility:hidden}}',
  /* a short phone has Release fixed close under her: the choices stand three across there, as on Story */
  '@media(max-width:720px) and (max-height:700px){html body.mj #fvband>div{flex-direction:row;align-items:stretch}html body.mj #fvband .fv-c{flex:1 1 0;width:auto;height:52px;font-size:15px}}'
 ].join('\n');
 document.head.appendChild(fvCss);
 addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('#fvband .fv-c'):null; if(!b)return;
  e.preventDefault(); e.stopPropagation(); fvChoose(+b.getAttribute('data-fv'));});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&FV.band){e.preventDefault(); fvClose();}});
 addEventListener('resize',fvPaint);
 setInterval(function(){if(!CURP)return; fvStarted(); fvPaint(); fvNameStop();},300);}
