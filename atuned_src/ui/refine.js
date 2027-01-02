/* ============================================================
   REFINE CQ IS A TALK, 26 December. His words: "I want that to be a
   conversation with CQ ... the same thing as the questions when a person goes
   through the funnel. It's just a continuation of that." DECISIONS.md, "Refine
   CQ is a talk". It replaces a panel of two situations and the whole Intake
   page's rows of 0 to 10, laid over the Avatar.

   NOTHING HERE IS NEW BUT THE SCREEN. The questions are the app's own sixty
   three (iqList, engine/intake.js), the write is the Intake page's own press
   (iqPress, ui/intakeui.js), and a spoken answer is read by the quiz's closed
   reader (qzHeard, engine/quizresult.js), which answers null for anything it
   cannot be sure of. So a guess is never written: one more ask, then the
   question is left open.

   WHERE A PERSON IS comes off the record every time, never off a saved
   position: the first question with no answer, law by law in the order the
   Intake page walks (iqBodyOrder). A person who did the funnel holds one of
   three per law and is asked the other two.

   AND IT IS ANSWERED THE QUIZ'S WAY, the same day: "you should be able to
   speak or press a number ... I like symmetry and space ... just
   frictionless". Zero to ten stand round SeaQ like a clock (funnel/quiz.html),
   the two ends say Never and Always, and after the first press the
   microphone listens by itself. The circle is drawn first and nothing above
   it changes, so it never moves.

   The state lives here and not in the page, because renderAvatar rewrites its
   host on every saved answer and an open microphone has to outlive that. */
var RQ={who:null, set:null, at:null, revisit:false, skip:{}, miss:{}, rit:null, last:null, heard:null, note:'',
 want:false, off:false, pressed:false, more:false, focus:null, armed:false, said:null, talking:false, rec:null, net:0, t:0};
/* how long a number stands before the next question, the quiz's own SHOW */
var RQ_SHOW=1100;
function rqIc(d){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';}
var RQ_IC={back:'<path d="M14.5 6l-6 6 6 6"/>', skip:'<path d="M7 6l6 6-6 6M13 6l6 6-6 6"/>',
 done:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 mic:'<path d="M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM6 11a6 6 0 0012 0M12 17v3"/>',
 voice:'<path d="M5 10v4h3l4 3.5v-11L8 10zM15.5 9.5a4 4 0 010 5"/>',
 more:'<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>'};
/* one quiet icon, its meaning on hover, tap and focus */
var RQ_SAYS={'Go back':'To the question before.', 'Go back over them':'Read them again and change any.',
 'Listen':'Say your number.', 'Stop listening':'Shuts the microphone.',
 'Voice on':'SeaQ reads each question. Press for quiet.', 'Voice off':'Press to have each question read.',
 'Skip':'Leaves this one for later.', 'Done for now':'Closes the questions. Your answers are kept.', 'More':'Other ways to answer.'};
function rqTool(k,say){
 return '<button type="button" class="rq-ic" data-rq="'+k+'" aria-label="'+say+'" data-tip-t="'+say+'" data-tip="'+RQ_SAYS[say]+'">'+rqIc(RQ_IC[k])+'</button>';}
function rqName(b,say){ if(!b)return; b.setAttribute('aria-label',say); b.setAttribute('data-tip-t',say); b.setAttribute('data-tip',RQ_SAYS[say]); }
/* zero at seven o'clock round to ten at five, the quiz's own places */
function rqDial(){
 var h='';
 for(var k=0;k<=10;k++){var a=(210+30*k)*Math.PI/180;
  h+='<button type="button" class="rq-n" data-v="'+k+'" aria-pressed="false" style="left:'+(50+46*Math.sin(a)).toFixed(3)+'%;top:'+(50-46*Math.cos(a)).toFixed(3)+'%">'+k+'</button>';}
 return '<div class="rq-dial"><div class="rq-face" aria-hidden="true"></div>'
  +'<div class="rq-nums" role="group" aria-label="Your number, zero to ten">'+h+'</div>'
  +'<span class="rq-lo">Never</span><span class="rq-hi">Always</span></div>';}
function rqMode(){return typeof avMode==='function'&&avMode()==='iq';}
function rqOn(){return rqMode()&&S.tab===TAB.INTAKE&&!document.hidden&&!!document.getElementById('avcq');}
function rqSR(){return window.SpeechRecognition||window.webkitSpeechRecognition||null;}
/* the browser's recogniser, or our own ears (ui/ears.js, one listener) */
function rqCanHear(){return !!(rqSR()||earsCan());}
/* may the sound leave for our server: a short rest does not hide it */
function rqSends(){return !!(earsOn()&&earsMime()&&!srcVoiceWhyNot());}
var RQ_EARS={
 on:function(){return RQ.want&&rqOn()&&RQ.at!=null;},
 muted:function(){return RQ.talking||RQ.heard!=null;},
 rec:function(){return RQ.rec;},
 drop:function(){rqDeaf();},
 heard:function(t){rqHear(t);},
 tell:function(m){RQ.note=m; rqPaint(); rqSpeak(m);}};
/* the sixty three, as answer indexes in the order they are asked */
function rqOrder(){
 var out=[]; iqBodyOrder().forEach(function(li){for(var t=0;t<3;t++)out.push(li*3+t);}); return out;}
function rqHas(p,a){return p.intake.answers[a]!=null;}
/* the next question with no answer after place i, going round, skips left out */
function rqNext(p,i){
 var o=rqOrder();
 for(var k=1;k<=o.length;k++){var a=o[(i+k)%o.length]; if(!rqHas(p,a)&&!RQ.skip[a])return a;}
 return null;}
/* the question on screen, or null when there is none left to ask */
function rqNow(){
 var p=iqEnsure(), who=S.who+'|'+(CURP&&CURP.id);
 if(RQ.who!==who){RQ.who=who; RQ.set=null; RQ.at=null; RQ.revisit=false; RQ.skip={}; RQ.miss={}; RQ.last=null; RQ.heard=null; RQ.note=''; RQ.said=null; clearTimeout(RQ.t);}
 if(RQ.set)return RQ.at;
 /* answered somewhere else meanwhile (the Intake page, the week's law), so
    carry on from the first that still is not */
 if(RQ.at==null||(!RQ.revisit&&RQ.heard==null&&rqHas(p,RQ.at)))RQ.at=rqNext(p,-1);
 return RQ.at;}

/* is any of the sixty three still without an answer */
function rqOpen(){var p=iqEnsure(); return rqOrder().some(function(a){return !rqHas(p,a);});}
/* the questions being walked: the ritual's one, or all of them */
function rqList(){return RQ.set||rqOrder();}
function rqAfter(a){
 var p=iqEnsure();
 return RQ.set?(RQ.set[RQ.set.indexOf(a)+1]!=null?RQ.set[RQ.set.indexOf(a)+1]:null):rqNext(p,rqOrder().indexOf(a));}
/* THE RITUAL'S STEP: one question with no answer, on the talk as it is. id is
   the ritual, marked done when the answer is saved (ritRefineDone). voice says
   the ritual is being talked through, so the number can be said */
function rqRitual(id,voice){
 if(!rqOpen())return false;
 AV.sub='becoming'; AV.face='iq'; rqArm(); rqNow();
 var a=rqNext(iqEnsure(),-1); RQ.set=[a]; RQ.at=a; RQ.rit=id||null;
 if(voice&&rqCanHear())RQ.want=true;
 /* drawn again: coming back to a talk already on the page left the last
    question's words standing over the new one */
 setTab(TAB.INTAKE); render(); renderAvatar(); return true;}
/* the ritual's question is still standing on the screen */
function rqAsking(id){return RQ.rit===id&&rqMode()&&S.tab===TAB.INTAKE&&RQ.at!=null;}
function rqPlan(){
 var k=ritKey(['refine']), today=ritToday0();
 if(ritPlans().some(function(x){return ritKey(x.steps)===k&&ritActive(x,today);})){
  RQ.note='Already on your rituals.'; rqPaint(); return;}
 var ok=ritStartPlan({steps:['refine'], days:0, on:[ritWd(today)]},'Added. Refine CQ, once a week.');
 RQ.note=ok===false?'Not saved. Nothing was added.':'On your rituals, once a week.'; rqPaint();}

/* ---------------- the screen ---------------- */
function rqHTML(){
 return '<section id="avcq" class="rq" aria-label="Refine CQ"><div class="rq-in">'
  +rqDial()
  +'<div class="rq-q"><p class="rq-line" aria-live="polite"></p></div>'
  +'<p class="rq-heard rq-sr" aria-live="polite"></p><p class="rq-say" role="status"></p>'
  +'<div class="rq-bar rq-end" hidden><button type="button" class="btn pri" data-rq="open">Answer the open ones</button>'
  +'<button type="button" class="btn pri" data-rq="ritual">Add one a week to my rituals</button></div>'
  +'<div class="rq-bar rq-tools">'+rqTool('back','Go back')+rqTool('mic','Listen')+rqTool('voice','Voice on')
  +rqTool('skip','Skip')+rqTool('done','Done for now')+rqTool('more','More')+'</div>'
  +'<div class="rq-bar rq-more" hidden><button type="button" class="rq-a" data-rq="all" data-tip-t="All questions" data-tip="Every question, to read or change.">All questions</button>'
  +'<button type="button" class="rq-a" data-avqopen data-tip-t="In your own words" data-tip="Questions you answer in a sentence.">In your own words</button></div>'
  +'<p class="rq-privacy"></p></div></section>';}
/* SeaQ reads a question only where the app's own voice is already on */
function rqAloud(){return !srcVoiceWhyNot()&&relAudioPrefs().voice!==false;}
function rqPaint(){
 var h=document.getElementById('avcq'); if(!h)return;
 var p=iqEnsure(), a=rqNow(), q=a==null?null:iqList()[a], ex=showOnly();
 var open=rqOrder().some(function(i){return !rqHas(p,i);});
 var $q=function(s){return h.querySelector(s);};
 $q('.rq-line').textContent=q?q.q:RQ.set?(rqHas(p,RQ.set[0])?'Answered.':'Left for later.'):open?'Some are still open.':'That is every question.';
 if(q)$q('.rq-line').setAttribute('data-a',a); else $q('.rq-line').removeAttribute('data-a');
 var held=q?(RQ.heard!=null?RQ.heard:p.intake.answers[a]):null;
 held=held==null?null:Math.round(held);
 $q('.rq-heard').textContent=held==null?'':String(held);
 /* the circle stays where it is at the end too: only its numbers go */
 $q('.rq-dial').classList.toggle('rq-off',!q);
 h.querySelectorAll('.rq-n').forEach(function(b){
  b.setAttribute('aria-pressed',String(+b.getAttribute('data-v')===held)); b.disabled=!q||ex;});
 $q('.rq-say').textContent=ex?showLine('intake'):RQ.note||(RQ.want&&q?'Listening.':'');
 var sr=rqCanHear(), mic=$q('[data-rq="mic"]');
 mic.hidden=!sr||!q||ex; mic.setAttribute('aria-pressed',String(RQ.want)); rqName(mic,RQ.want?'Stop listening':'Listen');
 /* the quiz's own line, said once: before the first press, which opens the microphone */
 $q('.rq-privacy').textContent=q&&sr&&!ex&&!RQ.pressed?QZ_FIXED[rqSends()?'MIC_EARS':'MIC']:'';
 $q('.rq-end').hidden=!!q||!!RQ.set||(!open&&ex);
 $q('[data-rq="open"]').hidden=!open;
 /* offered while a question is still open: with every one answered the ritual
    would hold a step with nothing to ask */
 $q('[data-rq="ritual"]').hidden=!open||ex||!ritOwn();
 var back=$q('[data-rq="back"]'), at=q?rqList().indexOf(a):rqList().length;
 back.disabled=at<=0; rqName(back,q?'Go back':'Go back over them');
 $q('[data-rq="skip"]').hidden=!q;
 var v=$q('[data-rq="voice"]'), quiet=devGet('rqquiet')===true;
 v.hidden=!rqAloud(); v.setAttribute('aria-pressed',String(!quiet)); rqName(v,quiet?'Voice off':'Voice on');
 $q('.rq-more').hidden=!RQ.more;
 $q('[data-rq="more"]').setAttribute('aria-expanded',String(RQ.more));
 /* the door to the written-answer questions stands only while one waits */
 $q('[data-avqopen]').hidden=!avqWaiting();}
/* called after every paint of the Avatar that drew the talk */
function rqBind(host){
 var h=host.querySelector('#avcq');
 if(!h){rqLeave(); return;}
 rqNow();
 h.querySelectorAll('[data-rq]').forEach(function(b){b.onclick=function(){rqPress(b.getAttribute('data-rq'));};});
 h.querySelectorAll('.rq-n').forEach(function(b){b.onclick=function(){rqTap(+b.getAttribute('data-v'));};});
 rqPaint();
 var face=h.querySelector('.rq-face');
 if(window.SrcFace&&SrcFace.mount(face)){SrcFace.sync(compute()); SrcFace.refit();}
 if(RQ.armed)rqAsk();
 if(RQ.focus!=null){var n=h.querySelector('.rq-n[data-v="'+RQ.focus+'"]'); RQ.focus=null; if(n)n.focus({preventScroll:true});}}
/* the person opened it: she may speak, and a phone is brought up to it */
function rqArm(){
 if(typeof AV!=='undefined'&&AV)AV.qall=false;
 RQ.set=null; RQ.rit=null; RQ.armed=true; RQ.off=false; RQ.pressed=false; RQ.more=false; RQ.said=null; RQ.skip={}; RQ.miss={}; RQ.note=''; RQ.at=null; RQ.revisit=false; RQ.heard=null;
 if(innerWidth<=900)requestAnimationFrame(function(){var h=document.getElementById('avcq'); if(h)h.scrollIntoView({block:'start'});});}
function rqLeave(){
 if(!RQ.armed&&!RQ.want&&!RQ.talking&&!RQ.rec)return;
 clearTimeout(RQ.t);
 RQ.armed=false; RQ.want=false; RQ.heard=null; RQ.said=null; RQ.focus=null;
 rqDeaf(); rqHush();
 if(window.SrcFace)SrcFace.pause();}

/* ---------------- her voice and the ears ---------------- */
function rqHush(){ if(RQ.talking){RQ.talking=false; srcVoiceStop();} }
function rqSpeak(text){
 if(devGet('rqquiet')===true||!rqAloud()){rqListen(); return;}
 /* the microphone is shut while she talks, so she never answers herself */
 rqDeaf(); rqHush(); RQ.talking=true;
 var n=RQ.n=(RQ.n||0)+1;
 /* own: the app's written questions, not a sentence CQ composed */
 stSrcSpeak(text,{own:true, quiet:true, onEnd:function(){ if(n!==RQ.n)return; RQ.talking=false; rqListen(); }});}
/* each question is said once. Before the first one she says out loud in this
   visit she says what the numbers mean, 27 December, and not again: a person
   talking a ritual through may never look at the two ends of the dial. It is
   spoken only, so nothing is added to the screen */
var RQ_SCALE='Zero is never. Ten is always.', rqScaled=false;
function rqAsk(){
 var a=RQ.at; if(a==null||RQ.heard!=null||RQ.said===a){rqListen(); return;}
 RQ.said=a;
 var first=!rqScaled&&devGet('rqquiet')!==true&&rqAloud();
 if(first)rqScaled=true;
 rqSpeak((first?RQ_SCALE+' ':'')+iqList()[a].q);}
function rqDeaf(){ var r=RQ.rec; RQ.rec=null; if(r){r.onend=r.onresult=r.onerror=null; try{r.abort();}catch(e){}} }
function rqListen(){
 var SR=rqSR();
 if(!RQ.want||RQ.talking||!rqOn()||RQ.at==null)return;
 if(earsCan())earsUse(RQ_EARS);
 if(RQ.rec||!SR||ST_EARS.deaf)return;
 var r; try{r=new SR();}catch(e){rqNoMic(); return;}
 RQ.rec=r; r.lang='en-US'; r.interimResults=true; r.continuous=true; r.maxAlternatives=1;
 r.onresult=function(ev){
  RQ.net=0; earsUseWord();
  if(!rqOn()){rqLeave(); return;}
  for(var i=ev.resultIndex;i<ev.results.length;i++)if(ev.results[i].isFinal)rqHear(ev.results[i][0].transcript);};
 r.onerror=function(ev){var e=ev&&ev.error;
  if(e==='not-allowed'||e==='service-not-allowed'||e==='audio-capture'||e==='language-not-supported'||(e==='network'&&++RQ.net>2))rqNoMic();};
 r.onend=function(){ if(RQ.rec===r){RQ.rec=null; setTimeout(rqListen,250);} };
 try{r.start();}catch(e){rqNoMic();}}
function rqNoMic(){
 RQ.want=false; RQ.off=true; rqDeaf(); RQ.note='The microphone is off. Press a number instead.'; rqPaint();}
function rqHear(text){
 /* the same stop the app puts on typed and spoken words */
 if(srcSafe(text)){RQ.want=false; rqDeaf(); rqHush(); rqPaint(); crisisOpen(); return;}
 if(RQ.at==null)return;
 var h=qzHeard(text);
 if(h&&h.k==='back'){rqBack(); return;}
 if(h&&h.k==='again'){RQ.said=null; rqAsk(); return;}
 if(h&&h.k==='pause'){RQ.want=false; RQ.off=true; rqDeaf(); rqPaint(); return;}
 if(h&&h.k==='go'){rqSkip(); return;}
 if(h&&h.k==='fix'){rqAnswer(h.v,RQ.heard!=null||RQ.last==null?RQ.at:RQ.last); return;}
 if(h&&h.k==='num'){ if(RQ.heard==null)rqAnswer(h.v,RQ.at); return; }
 rqMiss(h&&h.k==='two'?QZ_FIXED.ASK_TWO:h&&h.k==='range'?QZ_FIXED.ASK_RANGE:QZ_FIXED.ASK_SHORT);}
/* not understood: asked once more, then left open. Never guessed. */
function rqMiss(say){
 var a=RQ.at; if(a==null||RQ.heard!=null)return;
 RQ.miss[a]=(RQ.miss[a]||0)+1;
 if(RQ.miss[a]<2){RQ.note=say; rqPaint(); rqSpeak(say); return;}
 rqSkip(); RQ.note='Leaving that one for now.'; rqPaint();}

/* ---------------- moving and writing ---------------- */
function rqGo(a){
 clearTimeout(RQ.t); RQ.at=a; RQ.heard=null; RQ.note='';
 rqPaint();
 if(a!=null&&RQ.armed)rqAsk(); else if(a==null){rqDeaf();}}
function rqSkip(){
 var a=RQ.at; if(a==null)return;
 RQ.skip[a]=true; RQ.revisit=false;
 rqGo(rqAfter(a));}
function rqBack(){
 var o=rqList(), i=RQ.at==null?o.length:o.indexOf(RQ.at);
 if(i<=0)return;
 RQ.revisit=true; delete RQ.skip[o[i-1]]; delete RQ.miss[o[i-1]];
 rqGo(o[i-1]);}
/* forward from a question: one on while going back over them, else the next
   with no answer */
function rqOnward(a){
 var p=iqEnsure(), o=rqOrder(), i=o.indexOf(a);
 if(RQ.set){RQ.revisit=false; rqGo(rqAfter(a)); return;}
 if(RQ.revisit&&i+1<o.length&&rqHas(p,o[i+1])){rqGo(o[i+1]); return;}
 RQ.revisit=false; rqGo(rqNext(p,i));}
function rqAnswer(v,a){
 if(a==null||!(v%1===0&&v>=0&&v<=10))return;
 /* the Intake page's own press: it saves, and says so or says why not. A
    save the browser refused is put back, so the talk asks it again and does
    not walk on past an answer that will not be there tomorrow */
 var was=JSON.stringify([CURP.intake,CURP.laws]);
 if(!iqPress(a,v)){RQ.note='Not saved. That answer was not recorded.'; rqPaint(); return;}
 if(!saveState().ok){
  var w=JSON.parse(was); CURP.intake=w[0]; CURP.laws=w[1];
  Object.keys(w[1]).forEach(function(k){S.law[k]=w[1][k];}); syncLw();
  RQ.note='Not saved. Storage is full or blocked.'; render(); rqPaint(); return;}
 RQ.miss[a]=0;
 if(RQ.rit&&RQ.set&&RQ.set[0]===a)ritRefineDone(RQ.rit);
 var here=a===RQ.at;
 RQ.last=a; RQ.note=here?'':'Changed the one before to '+v+'.';
 if(here)RQ.heard=v;
 render(); rqPaint();
 if(!here)return;
 clearTimeout(RQ.t); RQ.t=setTimeout(function(){if(RQ.at===a)rqOnward(a);},RQ_SHOW);}
/* a number round the circle. The first one also opens the microphone, unless
   the person has shut it: from there a number can be said or pressed */
function rqTap(v){
 if(RQ.at==null)return;
 RQ.armed=true; RQ.pressed=true; rqHush();
 if(!RQ.want&&!RQ.off&&rqCanHear())RQ.want=true;
 var f=document.activeElement; if(f&&f.classList&&f.classList.contains('rq-n'))RQ.focus=v;
 rqAnswer(v,RQ.at); rqListen();}
function rqPress(k){
 if(k==='done'){rqClose(); return;}
 if(k==='ritual'){rqPlan(); return;}
 if(k==='all'){rqLeave(); AV.qall=true; renderAvatar(); return;}
 RQ.armed=true;
 if(k==='more'){RQ.more=!RQ.more; rqPaint(); return;}
 if(k==='mic'){
  RQ.want=!RQ.want; RQ.off=!RQ.want; RQ.pressed=true; RQ.note='';
  if(!RQ.want){rqDeaf(); rqPaint(); return;}
  rqPaint(); if(!RQ.talking)rqAsk(); return;}
 if(k==='voice'){
  var quiet=devGet('rqquiet')!==true; devSet('rqquiet',quiet);
  if(quiet){rqHush(); rqListen();}else{RQ.said=null; rqAsk();}
  rqPaint(); return;}
 if(k==='back'){rqBack(); return;}
 if(k==='skip'){rqSkip(); return;}
 if(k==='open'){RQ.skip={}; RQ.miss={}; rqGo(rqNext(iqEnsure(),-1));}}
/* back to the Avatar, the keyboard on the tile that opens this */
function rqClose(){
 var ritual=!!RQ.set;
 rqLeave(); AV.face='story'; AV.sub='refine'; RQ.set=null; RQ.rit=null;
 if(ritual){setTab(TAB.RITUAL); render(); return;}
 renderAvatar();
 var t=document.querySelector('#avrail [data-avtile="questions"]'); if(t)t.focus();}
/* on the way up, so a card over the talk (the written question, the help
   panel) takes Escape first and the talk under it stays */
document.addEventListener('keydown',function(e){
 if(e.key!=='Escape'||!rqOn()||AVS.popen||CRISIS.open)return;
 if(document.querySelector('[aria-modal="true"]:not([hidden])'))return;
 e.stopPropagation();
 if(RQ.more){RQ.more=false; rqPaint(); var k=document.querySelector('#avcq [data-rq="more"]'); if(k)k.focus(); return;}
 if(RQ.want){RQ.want=false; RQ.off=true; rqDeaf(); rqPaint(); return;}
 rqClose();});
/* one microphone at a time: SeaQ's own talk and the written questions take it */
document.addEventListener('click',function(e){
 if(!e.target||!e.target.closest||!e.target.closest('#sumhello,[data-avqopen]'))return;
 if(!RQ.want&&!RQ.talking)return;
 RQ.want=false; rqDeaf(); rqHush(); rqPaint();},true);
document.addEventListener('visibilitychange',function(){
 if(document.hidden){rqDeaf(); rqHush();} else rqListen();});
