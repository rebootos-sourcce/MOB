/* ============================================================
   THE GREEN RING, 26 December. The owner: "does CQ notify the user when
   there's a new quest? Like there's a ring turn green when a new quest has
   arrived." Nothing did: only the Quest door on the Avatar page showed one.

   SeaQ's button turns green on every page while a quest waits for an answer.
   WHEN is questWaiting's answer (ui/questui.js) and no rule of its own. The
   first press says the quest where the person is and asks, by voice, so no
   page is changed and no words are drawn. Yes takes it and no turns it down,
   by the same writers the quest page uses. Anything short of a no leaves it
   waiting. Asked once a visit: after that the ring stays green and the button
   goes back to talking about the page.
   ============================================================ */
var QRING={told:''};
var QRING_SIDE='Do you want to run a side quest?';
var QRING_TIP='A new quest is here. Press to hear it.';
function questRingDue(){
 try{return typeof questWaiting==='function'&&typeof CURP!=='undefined'&&CURP?questWaiting():null;}catch(e){return null;}}
function questRingKey(x){return CURP.id+'|'+x.def.id;}
function questRingPaint(){
 var x=questRingDue(), ask=!!x&&QRING.told!==questRingKey(x);
 /* on the Story page the ring is the secret panel's own (ui/secret.js). It was
    drawn on the face's canvas inside a 400 pixel size test, so at 1280 by 800
    there was no ring at all */
 document.querySelectorAll('.sum-hello').forEach(function(b){
  if(!x){
   if(!b.hasAttribute('data-quest'))return;
   b.removeAttribute('data-quest'); b.setAttribute('aria-label','SeaQ'); fieldSayHelloPaint(); return;}
  b.setAttribute('data-quest',ask?'new':'told');
  if(!ask){b.setAttribute('aria-label','SeaQ. A quest is waiting.'); return;}
  if(/^(?:speak|listen)$/.test(b.getAttribute('data-fsay')||''))return;
  b.setAttribute('aria-label','SeaQ. '+QRING_TIP); b.setAttribute('data-tip',QRING_TIP);});}
function questRingSpeak(said,ask){
 var out=fieldSayChunks(said);
 if(ask)out=out.concat(ask===true?'Do you wish to take it?':ask);
 stkSaySpeak(out,!!ask);}
function questRingPress(){
 var x=questRingDue(); if(!x||QRING.told===questRingKey(x))return false;
 QRING.told=questRingKey(x); fieldSayHelloPaint(); questRingPaint();
 /* with no voice the quest page asks. avSub alone turned that page over out of
    sight when the press was made anywhere but the Avatar */
 if(srcVoiceWhyNot()){setTab(TAB.INTAKE); if(AV.sub!=='quest')avSub('quest'); render(); return true;}
 stkSayJournalOff(); STK_SAY.mode='field'; STK_SAY.key='quest|'+x.def.id; fieldSayBind(null); STK_SAY.quest=x.def.id;
 questRingSpeak('You have a new quest. '+x.def.title+'. '+(x.pick?questSabLine(x.pick):x.def.intention),x.pick?QRING_SIDE:true);
 return true;}
function questRingHeard(text){
 var x=questRingDue(), t=lucNorm(text).replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim(), L, k;
 if(!x){stkSayIdle(); return;}
 L=x.def.levels[0];
 /* a saboteur's quest has three answers, the card's own three */
 if(x.pick){
  var how=/\britual\b|\bsave it\b/.test(t)?'later'
   :HUB_YES.test(t)||/^(?:(?:yes|yeah) )?(?:release it(?: now)?|now|do it now|lets do it|let's do it)$/.test(t)?'now'
   :stkSayIntent(text)==='stop'?'wait':HUB_NO.test(t)||/^(?:later|maybe later|not today)$/.test(t)?'no':null;
  if(how==='wait'){if(typeof mtAdd==='function')mtAdd('quest.answer',4); questRingEnd('Okay. It\'ll wait for you.'); return;}
  if(!how){questRingSpeak(questSabLine(x.pick),QRING_SIDE); return;}
  var out=questSabAnswer(x,how); questRingPaint(); questRingEnd(out); return;}
 if(HUB_YES.test(t)||/^(?:yes |yeah |ok |sure )?(?:i do|i'll take it|ill take it|i will take it|take it|i want it|let's do it|lets do it)$/.test(t)){
  k=questKeep(CURP,questTake(CURP,x.def.id,L.n,{by:'person',from:'rule',after:x.after}));
  questPaint(); questRingPaint();
  questRingEnd(k.ok?'It\'s on. Day 1 is today. '+L.practices[0].say:'That didn\'t save. Nothing changed.'); return;}
 if(/^(?:no|nope|no thanks|no thank you|i don't want it|i dont want it)$/.test(t)){
  k=questKeep(CURP,questTurnDown(CURP,x.def.id,{by:'person',from:'rule',after:x.after}));
  questPaint(); questRingPaint(); questRingEnd(k.ok?'Okay. It costs you nothing.':'That didn\'t save. Nothing changed.'); return;}
 if(HUB_NO.test(t)||/^(?:later|maybe later|not today)$/.test(t)||stkSayIntent(text)==='stop'){
  if(stkSayIntent(text)!=='stop'){questRestMain(x); questRingPaint();}
  questRingEnd('Okay. It\'ll wait for you.'); return;}
 questRingSpeak('It takes about '+L.time+' minutes a day. '+L.how+'.',true);}
function questRingEnd(said){STK_SAY.quest='said'; stkSaySpeak(fieldSayChunks(said),false);}
if(typeof document!=='undefined'){
 var qringCss=document.createElement('style'); qringCss.id='qring-css';
 qringCss.textContent=[
  '.sum-hello[data-quest]:not(#_):not(#__){box-shadow:inset 0 0 0 4px #2FB584!important;border-radius:50%}',
  '.sum-hello[data-quest=new]:not(#_):not(#__){animation:qringin 1.4s ease-in-out 3}',
  '@keyframes qringin{0%,100%{transform:scale(1)}45%{transform:scale(1.1)}}',
  'body.quiet .sum-hello[data-quest]:not(#_):not(#__),body.rm .sum-hello[data-quest]:not(#_):not(#__){animation:none}',
  '@media (prefers-reduced-motion:reduce){.sum-hello[data-quest]:not(#_):not(#__){animation:none}}'
 ].join('\n');
 document.head.appendChild(qringCss);
 /* ahead of the thread mark's press and the rail's own */
 window.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('.sum-hello[data-quest=new]'):null;
  if(!b||/^(?:speak|listen)$/.test(b.getAttribute('data-fsay')||''))return;
  if(questRingPress()){e.preventDefault(); e.stopImmediatePropagation();}},true);}
