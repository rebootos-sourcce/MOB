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
var FV={seen:{},pid:null,moved:[],sayN:0,text:'',quietAt:0,top:'',open:''};

/* the long welcome, less the question it ended on: the short question follows it */
function fvLong(k){
 return k==='avatar'?HUB_AV_HELLO.replace(/ Ready\?$/,'').replace(/We build it one part of your life at a time\.$/,function(s){var h=hubAvHow(); return h==='We build it in short talks.'?s:h;}):k==='release'?HUB_REL_HELLO:k==='ritual'?HUB_RIT_HELLO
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
  if(k==='avatar')return !hubSetLeft().length;
  if(k==='ritual')return hubSetRuns().length>0;
  if(k==='thread')return thrRows(CURP.id).length>0;
  if(k==='audio')return medSaved().length>0||!!fvMem().heard;
  /* finished is run to its end. A record that holds runs and no receipt in this browser is older than receipts */
  var r=rcptOf(CURP.id,false), q=CURP.meter&&CURP.meter.qr;
  return r.length?r.some(function(c){return !c.halted;}):!!(q&&q.runs&&q.runs.length);
 }catch(e){return false;}}
/* whether this press is one this file answers */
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
/* ONE PRESS. True when it was answered here */
function fvPress(k){
 cqNamePark();
 if(!FV_SAY[k]||!fvAsks(k))return false;
 var a=HUB.armed, q=HUB.set, was=null, line='';
 if(typeof FS!=='undefined'&&FS.up)fsClose();
 /* she has just asked "Want to set up your avatar" (the welcome, ui/cqname.js): the press is that yes, and is
    not asked a second time */
 if(k==='avatar'&&a&&a.kind==='welcome'&&hubStaged(a)){fvSay(fvYes({btn:k})); return true;}
 /* a second press while its own question is still live says the question again */
 if(a&&a.kind==='set'&&a.k===k&&hubStaged(a)){a.at=Date.now(); line=a.line;}
 else if(q&&q.pid===CURP.id&&q.k===FV_KIND[k]){
  if(Date.now()-q.at<=HUB_SET_MS&&q.step!=='ready'&&q.step!=='hello'){q.at=Date.now(); line=k==='avatar'?fvAvLine(q.line):q.line;}
  else was=q;}
 HUB.ask=HUB_TAP[k]||'';
 if(!line){
  if(a)hubSetHold(a.kind==='set'?a:null);
  var stopped=fvStopped(k), old=stopped&&was&&was.step!=='ready'&&was.step!=='hello'?was:null;
  HUB.set=null;
  if(stopped&&k!=='audio'){HUB.armed=null; line=fvResume(k,old);}
  else{
   line=stopped?'We stopped at picking something to listen to. Pick it up?':k==='audio'?FV_SAY[k].join(' '):hubLn('five_'+k);
   HUB.armed={at:Date.now(),kind:'five',pid:CURP.id,btn:k,pick:stopped,line:line.replace(/^.*[.?!] (?=[^.?!]*\?$)/,''),nocard:true};}}
 fvSay(line);
 return true;}
function fvSay(line){
 var p=HUB.pressing, h=HUB.hush; HUB.pressing=true; HUB.hush=true;
 try{hubSay(line); if(SRC_MODEL.pending)srcModelInvalidate();}
 finally{HUB.pressing=p; HUB.hush=h; HUB.ask=''; fvPaint();}}
/* THE YES. It opens the flow that was already there, at its first question */
function fvYes(a){
 var k=a.btn, line='';
 HUB.armed=null; fvMark(k);
 if(k==='audio'){medAudioToggle(); fvPaint(); return '';}
 if(k==='avatar'){hubSetFirst(HUB_AV_HELLO_KEY); line=hubSetStart('');}
 else if(k==='release'){hrFirst(); line=hubOpenTalk()?hubQuick('',false,undefined,null,true):hrAsk({});}
 else if(k==='ritual'){hubSetFirst(HUB_RIT_HELLO_KEY); line=hubSetRit('');}
 else {hubThrTurnNo(); line=hubThrAsk({step:'open'},hubLn('th_open'));}
 if(HUB.set&&HUB.set.pid===CURP.id)HUB.set.fb=k;
 return line;}
/* the avatar offered by SeaQ herself, off their first answer or on coming back: the button's own yes and no. A
   first one is dropped by more talk (ui/hubstay.js) */
function fvAvOffer(line,first){
 HUB.armed={at:Date.now(),kind:'five',pid:CURP.id,btn:'avatar',line:'Want to set it up now?',nocard:true,first:!!first};}
function fvAnswer(yes){
 var a=HUB.armed; if(!a||a.kind!=='five'||!hubStaged(a))return false;
 HUB.armed=null; HUB.ask=yes?'Yes.':'No.';
 var line=yes?fvYes(a):a.first?'Okay. Your avatar can wait. Tell me more about that.':hubLn('five_not');
 if(line)fvSay(line);
 return true;}
/* one spoken or typed turn, from hubTake */
function fvTake(v,armed){
 if(!CURP||(typeof srcSafe==='function'&&srcSafe(v)))return false;
 var t=hubNorm(v), a=armed&&armed.kind==='five'&&hubStaged(armed)?armed:null;
 var q=!armed&&HUB.set&&HUB.set.fb&&HUB.set.pid===CURP.id&&Date.now()-HUB.set.at<=HUB_SET_MS?HUB.set:null;
 if((a||q)&&FV_WHAT.test(t)){
  var k=a?a.btn:q.fb, x=a||q; x.at=Date.now(); if(a)HUB.armed=a;
  hubSay(fvLong(k)+' '+x.line); fvPaint(); return true;}
 if(!a)return false;
 var loose=hubSetYes(v), yes=HUB_YES.test(t)||HUBS_READY.test(t)||FV_YES.test(t)||!!loose&&!loose.rest;
 if(!yes&&!HUB_NO.test(t)&&!HUBS_STOP.test(t))return false;
 HUB.armed=a; fvAnswer(yes); return true;}

/* ---------------- on the page ---------------- */
var FV_RING='<svg class="fb-ring" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21.25" pathLength="133"/></svg>';
var FV_ICON={yes:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',no:'<path d="M6 6l12 12M18 6L6 18"/>'};
/* WHICH SETUP IS OPEN, 1 January: the button whose question is standing, however it was reached, or '' */
function fvOpen(){
 if(!CURP)return '';
 var a=HUB.armed&&HUB.armed.pid===CURP.id?HUB.armed:null, now=Date.now(), id=function(k){return k==='rel'?'release':k;};
 /* the thread is kept and she asks whether to stay on it: that setup is done */
 if(!a&&HUB.set&&HUB.set.k==='thread'&&/^(?:stay|link)$/.test(HUB.set.step))return '';
 if(a&&a.kind==='five')return hubStaged(a)?a.btn:'';
 if(a&&HUB_STAY_ARMED[a.kind])return now-a.at<=HUB_SET_MS?id(hubSetWhichOne(a)):'';
 var q=HUB.set;
 if(q&&q.pid===CURP.id&&now-q.at<=HUB_SET_MS)return id(q.k);
 return document.getElementById('staj')?'audio':'';}
/* ONE WAY TO STOP ANY OF THEM: the words "not now", said, typed or tapped */
function fvStop(){
 var k=fvOpen(); if(!k)return;
 if(k==='audio'&&document.getElementById('staj')){medAudioShut(); fvPaint(); return;}
 hubTry('not now'); fvPaint();}
/* YES AND NOT NOW, WITH OR WITHOUT A MICROPHONE. The yes card is not drawn on this screen, so a person with no
   microphone was asked a question with nowhere to answer it. Two ring symbols stand over the row while the
   question waits, laid over the page so nothing moves. The question is spoken and never drawn, his ruling that
   no text pops up on this screen (tests/cqpress.js caught a first cut that drew it where her voice could not
   play). A screen reader has it as the pair's own name, and Talk wears its mark when she cannot be heard.
   Once the setup is under way the X alone stands there, over the same button: one way to stop all five. */
function fvAskPaint(row,open){
 var a=HUB.armed, ask=!!(a&&a.kind==='five'&&hubStaged(a)), box=document.getElementById('fbask'), key=ask?a:open&&open!=='audio'?open:null;
 if(box&&(!key||box.parentNode!==row||box.__a!==key)){box.remove(); box=null;}
 if(!key)return;
 if(!box){
  var q=ask?hubSetQ(a):'';
  box=document.createElement('div'); box.id='fbask'; box.__a=key; box.setAttribute('role','group'); box.setAttribute('aria-label',ask?q:'Stop');
  var b=function(id,nm,ic){return '<button type="button" id="'+id+'" aria-label="'+nm+'" title="'+nm+'"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+FV_ICON[ic]+'</svg></button>';};
  /* THE CHECK AND THE X SAY WHAT THEY ANSWER, 1 January, his second talk: they stand over the button that asked,
     with a stem down to it, and their names carry the question. Still nothing written on this screen */
  box.innerHTML=ask?b('fbyes','Yes. '+q,'yes')+b('fbno','Not now. '+q,'no'):b('fbstop','Stop. Not now','no');
  row.appendChild(box);}
 var own=row.querySelector('#'+FV_ID[ask?a.btn:open]);
 if(own&&box.offsetWidth){
  var mid=own.offsetLeft+own.offsetWidth/2, half=box.offsetWidth/2, x=Math.max(half,Math.min(row.clientWidth-half,mid));
  box.style.left=x+'px'; box.style.setProperty('--fbx',(mid-x+half)+'px');}}
/* never over the safety door, a story being told or a release */
function fvBusy(){return !!(HUB.story||hubRunning()||(typeof stSafe==='function'&&stSafe()));}
function fvStopMoving(){FV.moved.forEach(function(x){x.cancel();}); FV.moved=[];}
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
/* EVEN SPACE ON A PHONE: 68 above the row and 151 below it. The circle's size follows the width and the frame's
   foot follows the height, so no one number is right on two phones: the difference is measured and halved. The row
   is moved by top and not by margin, which made the column taller and lifted the circle 8 (tests/cqnotext.js) */
function fvSpace(row){
 var root=document.documentElement.style;
 /* the typing line hangs under the row, and the tour card and a reveal card stand in the room below it: with any
    of them up the row goes back to where they were measured against (tests/firstrun.js) */
 if(window.innerWidth>720||document.querySelector('.st-hline,.rvp,#ftut')){if(FV.top){root.removeProperty('--fb-top'); FV.top='';} return;}
 var face=document.getElementById('srcface')||document.getElementById('stuni'), stage=document.getElementById('stage');
 if(!face||!stage||!row.closest('.cq-bare'))return;
 var f=face.getBoundingClientRect(), r=row.getBoundingClientRect(); if(!r.height||!f.height)return;
 var ring=f.top+f.height/2+Math.min(f.width,f.height)/2, above=r.top-ring, below=stage.getBoundingClientRect().bottom-r.bottom;
 if(Math.abs(above-below)<=1)return;
 var to=Math.max(0,Math.round((parseFloat(FV.top)||0)+(below-above)/2))+'px';
 if(to!==FV.top){FV.top=to; root.setProperty('--fb-top',to);}}
function fvPaint(){
 var row=typeof document!=='undefined'&&document.querySelector('.st-qrl'); if(!row||typeof CURP==='undefined'||!CURP)return;
 var pid=CURP.id, busy=fvBusy(), fresh=FV.pid!==pid, done=null;
 if(fresh){FV.pid=pid; FV.seen={}; fvStopMoving();}
 if(busy)fvStopMoving();
 /* its ring takes its own colour while a setup is open, and it chimes once as it opens (ui/sound.js) */
 var open=busy?'':fvOpen();
 if(!fresh&&open&&open!==FV.open&&typeof sfx==='function')sfx('fv_'+open);
 FV.open=open;
 FV_ORDER.forEach(function(k){
  var b=row.querySelector('#'+FV_ID[k]); if(!b)return;
  var on=fvSet(k), v=on?'1':'0';
  if(!b.querySelector('.fb-ring'))b.insertAdjacentHTML('beforeend',FV_RING);
  var o=open===k?'1':'0';
  if(b.getAttribute('data-set')!==v||b.getAttribute('data-open')!==o){b.setAttribute('data-set',v); b.setAttribute('data-open',o);
   b.setAttribute('aria-description',o==='1'?'Open now':on?'Set up':'Not set up');}
  /* a finish inside a release or a story settles once it is over, so what was seen is not moved on until then */
  if(fresh||!(k in FV.seen))FV.seen[k]=on;
  else if(!busy&&row.getClientRects().length){if(on&&!FV.seen[k])done=k; FV.seen[k]=on;}});
 if(done)fvSettle(row,done);
 fvAskPaint(row,open);
 hubBackTick();
 fvSpace(row);}
/* started is read off the question standing, however it was reached, so a setup begun by voice and stopped is
   picked up from the button too */
function fvStarted(){
 var q=HUB.set; if(!q||!CURP||q.pid!==CURP.id||q.step==='ready'||q.step==='hello')return;
 var k=Object.keys(FV_KIND).filter(function(x){return FV_KIND[x]===q.k;})[0]; if(k&&!fvMem()[k])fvMark(k);}
/* THE PARKED NAME IS ASKED AT THE NEXT NATURAL STOP: nothing waiting, nothing playing, and eight quiet seconds */
function fvNameStop(){
 if(!CURP||CQN.parked!==CURP.id)return;
 if(cqCallName()){CQN.parked=null; return;}
 var talk=String(typeof ST_TEXT==='string'?ST_TEXT:'')+'|'+HUB.draft;
 var held=S.tab!==TABREAL(TAB.STORY)||showOnly()||fvBusy()||document.hidden||(HUB.armed&&hubStaged(HUB.armed))
  ||(HUB.set&&HUB.set.pid===CURP.id&&Date.now()-HUB.set.at<=HUB_SET_MS)||SRC_MODEL.pending||SRC_VOICE.el||SRC_VOICE.pendingAbort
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
  '#fbask{position:absolute;bottom:calc(100% + 12px);left:50%;transform:translateX(-50%);z-index:5;display:flex;gap:16px}',
  '#fbask::after{content:"";position:absolute;top:100%;left:var(--fbx,50%);width:1px;height:12px;background:var(--ink)}',
  '#fbask button{width:var(--tap);height:var(--tap);flex:0 0 auto;display:flex;align-items:center;justify-content:center;border:1px solid var(--ink);border-radius:999px;background:var(--bg,#fff);color:var(--ink);cursor:pointer;padding:0}',
  /* the row 40 in from the frame's foot, the corner symbols' own inset from its top. Their sides are held to the
     comp (tests/storycq.js B19) and are left where they are */
  '@media(min-width:721px){#story .cq-bare .st-qrl{margin-bottom:21px}}',
  '@media(max-width:720px){#story #stflow.cq-bare .st-qrl{top:var(--fb-top,0px)}}'
 ].join('\n');
 document.head.appendChild(fvCss);
 addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('#fbyes,#fbno,#fbstop'):null; if(!b)return;
  e.preventDefault(); if(b.id==='fbstop')fvStop(); else fvAnswer(b.id==='fbyes');});
 addEventListener('resize',fvPaint);
 setInterval(function(){if(!CURP)return; fvStarted(); fvPaint(); fvNameStop();},300);}
