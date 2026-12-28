/* ============================================================
   MORNING, ON SCREEN, 25 December. engine/morning.js picks the places and
   ui/release.js runs them. This file is what stands between: the screen before
   Begin, the voice for the run, and what a run finished in the morning writes.

   ONE RELEASE, NOT A SECOND ONE. RUN.morn is set and nothing else about the
   card is this file's: Pause, Play, End, the marks, the save and the results
   are the release's own. What a morning changes there is short. It is read
   aloud or on screen by its own choice (mornRead), whatever the release's
   switches say, and never writes them. It keeps one beat between lines and not
   the six second list, because its minutes are a promise. It opens no
   microphone, because the person is lying down and has not asked for one. And
   it ends without the five minute rest, which is one press on the results.

   THE LISTENING RUN GOES ON WITH THE SCREEN DARK as far as a web page can:
   ui/keepalive.js holds the sound for it, and the lock screen's Pause and Play
   reach the run (mornLock). It asks for no wake lock, on that file's reason:
   the screen going dark is the point. A phone may still stop a page's timers
   or its network behind the lock, and then the run holds its line and says
   why when the person looks, and nothing said so far is lost.
   ============================================================ */
/* EVERY LINE A MORNING SAYS GOES THROUGH HERE. Today each is the live voice.
   When card lines are recorded once for each voice, a recording for
   (text, relVoiceName()) is played here and the live voice is the answer for a
   line with none. Same contract as speakStudio: false when nothing will sound,
   onend(ms, played), onfail(why) once. */
function mornVoice(text,pace,style,onend,onfail){return speakStudio(text,pace,style,onend,onfail);}
function mornRead(){return !!(RUN.morn&&RUN.morn.read);}
/* what holds weight now, what today's rituals carry, what today has done */
function mornField(){
 var today=ritToday0();
 return {now:Date.now(), done:relDayRead(),
  held:compute().carrying.filter(function(n){return n&&n.cf&&n.sq>0;}).map(function(n){return {i:n.i, w:n.sq};}),
  ritual:ritPlans().filter(function(p){return p.rel!=null&&ritActive(p,today)&&ritCovers(p,today);}).map(function(p){return p.rel;})};}
/* the run for a length, laid on the card. The seconds a line takes are the
   release's own clock, so the plan and the time left cannot disagree */
function mornLay(min){
 var M=RUN.morn, F=mornField(), memo={};
 RUN.plan=[]; COOLING=relClosing({said:0,put:0},false);
 var frame=relSecFrom(null);
 var P=mornPlan(CURP,F,min*60-frame,function(k,p){
  var id=k+'|'+p; if(memo[id]!=null)return memo[id];
  RUN.plan=[k]; return memo[id]=relSec(relStepAt(relAt(0),p));});
 if(!P){RUN.plan=[]; return false;}
 M.min=min; M.fresh=P.fresh; M.again=P.again;
 RUN.plan=P.keys; RUN.dose=P.dose; RUN.queue=P.places.map(function(x){return BY[x.i];}); RUN.pick=RUN.queue.slice(); RUN.planN=0;
 return true;}
/* what is still to run today, heaviest first, and the reason when it is nothing */
function mornLeft(){var F=mornField(); return F.held.filter(function(x){return !F.done[x.i];});}
function mornWhy(){return mornLeft().length?'':mornField().held.length?'You released every place you hold today.':'Tell a story first.';}
/* THE ONE DOOR. Opens on the length last used. A record with nothing to run
   says so and opens the Story, which is what puts something in it. */
function mornOpen(min){
 if(showRefuse('release'))return false;
 var left=mornLeft();
 if(!left.length){var w=mornWhy(); if(!mornField().held.length){setTab(TAB.STORY); w=hubMornWhy()||w;} status(w,'warn'); return false;}
 relPick(left.slice(0,1).map(function(x){return x.i;}));
 RUN.morn={min:MORN_MIN_DEF, dose:RUN.dose, read:!relVoiceCan()||relAudioPrefs().voice===false, rest:false, why:null, fresh:0, again:0};
 if(!mornLay(mornMin(min||+devGet('morning.min')))){relClose(); status('No patterns left, and nothing released yet to repeat.','warn'); return false;}
 relBegin(); return true;}
/* a morning is over for the card: the lines a side go back to what they were
   (relPick and relClose, the two ways out of a run) */
function mornDrop(){if(RUN.morn){RUN.dose=RUN.morn.dose; RUN.morn=null;}}
/* THE SCREEN BEFORE BEGIN. The symbol, the word, what will be released, and two
   choices: how long, and heard or read. */
function mornReadyHtml(){
 var M=RUN.morn, n=[];
 if(M.fresh)n.push(M.fresh+' '+unp('new','new','morn'));
 if(M.again)n.push(M.again+' '+unp('repeats',M.again===1?'repeat':'repeats','morn'));
 var say='AI narration by OpenAI over the network. The requested lines include your pattern words. The next line may be sent before you hear it.';
 var can=relVoiceCan();
 return '<div class="rel-stage rel-ready morn">'+ritIc('sun','morn-sun')
  +'<h2 class="rel-hello" id="relreadyh">Morning</h2>'
  +'<div class="rel-line"><span class="rel-youre">Releasing</span><div class="rel-chosen">'+relChosenHtml()+'</div></div>'
  +'<div class="morn-n" data-say="value">'+n.join(', ')+'</div>'
  +'<div class="seg" role="group" aria-label="Minutes">'+MORN_MIN.map(function(m){
    return '<button type="button" data-mornmin="'+m+'" aria-pressed="'+(M.min===m)+'" aria-label="'+m+' minutes">'+m+' min</button>';}).join('')+'</div>'
  +'<div class="seg" role="group" aria-label="Hear it or read it">'
   +'<button type="button" data-mornread="0" aria-pressed="'+(!M.read)+'"'+(can?rvTip('Listen',say):' disabled'+rvTip('Listen','This browser cannot play the voice.'))+'>Listen</button>'
   +'<button type="button" data-mornread="1" aria-pressed="'+M.read+'"'+rvTip('Read','Each line stays on the screen as long as it takes to read.')+'>Read</button></div>'
  +'</div>';}
/* the presses this file owns on the release's card (relRender) */
function mornBind(h){
 if(!RUN.morn)return;
 h.querySelectorAll('[data-mornmin]').forEach(function(b){b.onclick=function(){
  var m=+this.getAttribute('data-mornmin'); mornLay(m); devSet('morning.min',m); relRender(); mornFocus('data-mornmin',m);};});
 h.querySelectorAll('[data-mornread]').forEach(function(b){b.onclick=function(){
  RUN.morn.read=this.getAttribute('data-mornread')==='1'; relRender(); mornFocus('data-mornread',+RUN.morn.read);};});
 var b=document.getElementById('mornread'); if(b)b.onclick=mornToRead;
 b=document.getElementById('mornrest'); if(b)b.onclick=mornRest;}
/* the redraw takes the pressed button with it, so a keyboard keeps its place */
function mornFocus(a,v){var b=document.querySelector('#rel ['+a+'="'+v+'"]'); if(b)b.focus();}
/* offline is known before Begin, and is said there and not at the first line */
function mornGo(){
 if(mornRead()||navigator.onLine!==false)return true;
 RUN.morn.read=true; status('No connection, so I can\'t read this aloud. Begin again to read it on screen.','fail'); relRender(); return false;}
/* A LINE THAT WAS NOT HEARD IS NEVER COUNTED. The run stands on it, says why,
   and offers the screen (relListenPause holds the line; Play says it again). */
function mornLost(){
 return navigator.onLine===false?'No connection, so I can\'t read this aloud.'
  :voiceMonth(RUN.morn.why,RUN.morn.code)?VOICE_MONTH_SAY
  :RUN.morn.why===429?'Today\'s voice is used up.':'The voice stopped. Press Play to try this line again.';}
function mornFoot(){return RUN.morn&&RUN.paused&&RUN.morn.lost?'<button type="button" class="btn pri rel-act1" id="mornread">Read on screen</button>':'';}
function mornToRead(){RUN.morn.read=true; RUN.morn.lost=false; status(''); var p=document.getElementById('relpause'); if(p)p.click();}
/* the lock screen's Pause and Play. Stop there is Pause too: ending a run is
   chosen on the card and not by a thumb in the dark */
function mornLock(play){
 if(!RUN.morn||!RUN.open||(RUN.phase!=='opening'&&RUN.phase!=='run')||RUN.paused!==play)return;
 var p=document.getElementById('relpause'); if(p)p.click();}
/* the five minutes, for somebody who has them: the release's own rest screen */
function mornRest(){
 RUN.morn.rest=true; relHush(); COOLING=[REL_REST]; RUN.cool=0; RUN.paused=false;
 RUN.settleAt=Date.now(); RUN.settled=false; relTicker(true); relStep();}
function mornRestBtn(){return RUN.morn&&RUN.saved&&!RUN.halted&&!RUN.morn.rest?'<button type="button" class="btn rel-act1" id="mornrest">Rest five minutes</button>':'';}

/* IS A MORNING AVAILABLE TODAY, for the card that reveals one (ui/revealcards.js,
   MOB issue 385). null when there is none to offer: a worked example, a record
   that holds nothing, everything held already released today, or a morning
   already finished. Otherwise everything that card needs, read fresh, and go()
   opens the start screen. It says nothing itself and keeps no "shown" mark:
   when and how often to reveal it is the card's to decide. */
function mornToday(){
 if(showOnly()||!CURP||mornDone(CURP,Date.now()))return null;
 var L=mornLeft(); if(!L.length)return null;
 var nm=String(BY[L[0].i].k), F=mornField(), links=[{k:'release', nm:nm, i:L[0].i}];
 ritPlans().filter(function(p){return F.ritual.indexOf(p.rel)>=0;}).forEach(function(p){links.push({k:'ritual', nm:ritName(p.steps), id:p.id});});
 if(!mornDays(CURP))links.push({k:'achievement', nm:'First morning', id:'morning'});
 return {k:'morning', nm:'Morning', ic:'sun', about:'A release from your own record, read to you or by you, in 3 to 20 minutes.',
  why:'You still hold '+nm.toLowerCase()+(L.length>1?', and '+(L.length-1)+' more.':'.'), links:links, min:mornMin(+devGet('morning.min')), go:mornOpen};}
/* "Start my morning", said to CQ: the same screen, or the reason there is none */
cqPlug({id:'morning',read:{mornrun:function(){
 if(showOnly())return 'This is a worked example, so nothing runs.';
 var w=mornWhy(); if(w)return w;
 return mornOpen()?'Your morning is ready. Press Begin.':'That did not open. Nothing has changed.';}}});
