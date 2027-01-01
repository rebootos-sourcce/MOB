/* ============================================================
   THE GREEN RING, 26 December. The owner: "does CQ notify the user when
   there's a new quest? Like there's a ring turn green when a new quest has
   arrived." Nothing did: only the Quest door on the Avatar page showed one.

   SeaQ's button turns green on every page while a quest waits for an answer.
   WHEN is questWaiting's answer (ui/questui.js) and no rule of its own. The
   first press says the quest where the person is and asks, by voice, so no
   page is changed and no words are drawn. Yes or start takes it, save keeps
   it, add to my ritual writes the ritual, delete asks first, and no turns it
   down (questRight, ui/questui.js). Anything short of those leaves it
   waiting. Asked once a visit: after that the ring stays green and the button
   goes back to talking about the page.
   ============================================================ */
var QRING={told:'', sure:''};
var QRING_SIDE='Do you want to run a side quest?';
var QRING_TIP='A new quest is here. Press to hear it.';
/* THE FIRST SECRET DOOR wears the same ring, ahead of any quest, so there is
   one green ring and never two (ftDoorDue, ui/firsttests.js) */
var QRING_DOOR='Your first secret. Press to open it.';
function questRingDue(){
 try{return typeof questWaiting==='function'&&typeof CURP!=='undefined'&&CURP?questWaiting():null;}catch(e){return null;}}
function questRingKey(x){return CURP.id+'|'+x.def.id;}
function questRingPaint(){
 var door=typeof ftDoorDue==='function'&&ftDoorDue();
 var x=door?null:questRingDue(), ask=!!x&&QRING.told!==questRingKey(x);
 /* on the Story page the ring is the secret panel's own (ui/secret.js). It was
    drawn on the face's canvas inside a 400 pixel size test, so at 1280 by 800
    there was no ring at all */
 document.querySelectorAll('.sum-hello').forEach(function(b){
  if(door){
   if(/^(?:speak|listen)$/.test(b.getAttribute('data-fsay')||''))return;
   b.setAttribute('data-quest','door'); b.setAttribute('aria-label','SeaQ. '+QRING_DOOR); b.setAttribute('data-tip',QRING_DOOR); return;}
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
 /* with no voice the line is read and answered by typing, on the page they are
    on (ui/seaqhere.js). It used to turn to the quest page */
 if(S.tab!==TABREAL(TAB.STORY))seaqHereOpen();
 else if(srcVoiceWhyNot()){setTab(TAB.INTAKE); if(AV.sub!=='quest')avSub('quest'); render(); return true;}
 stkSayJournalOff(); STK_SAY.mode='field'; STK_SAY.key='quest|'+x.def.id; fieldSayBind(null); STK_SAY.quest=x.def.id;
 questRingSpeak('You have a new quest. '+x.def.title+'. '+(x.pick?questSabLine(x.pick):x.def.intention),x.pick?QRING_SIDE:true);
 return true;}
function questRingHeard(text){
 var x=questRingDue(), t=lucNorm(text).replace(/[^a-z' ]+/g,' ').replace(/\s+/g,' ').trim(), L, k;
 if(!x){QRING.sure=''; stkSayIdle(); return;}
 L=x.def.levels[0];
 var sure=QRING.sure===questRingKey(x), how=questSaid(t); QRING.sure='';
 /* a delete said aloud is asked before it is done */
 if(sure){
  if(HUB_YES.test(t)||how==='delete')questRingAnswer(x,'delete'); else questRingEnd('Okay. Nothing changed.');
  return;}
 if(how==='delete'){QRING.sure=questRingKey(x); questRingSpeak('','Delete '+x.def.title+'?'); return;}
 if(!how&&(HUB_YES.test(t)||x.pick&&/^(?:(?:yes|yeah) )?(?:release it(?: now)?|now|do it now)$/.test(t)))how='take';
 if(how){questRingAnswer(x,how); return;}
 var stop=stkSayIntent(text)==='stop', later=HUB_NO.test(t)||/^(?:later|maybe later|not today)$/.test(t);
 /* a saboteur's no is the card's own: it rests a week */
 if(x.pick){
  if(stop){if(typeof mtAdd==='function')mtAdd('quest.answer',4); questRingEnd('Okay. It\'ll wait for you.'); return;}
  if(!later){questRingSpeak(questSabLine(x.pick),QRING_SIDE); return;}
  var out=questSabAnswer(x,'no'); questRingPaint(); questRingEnd(out); return;}
 if(/^(?:no|nope|no thanks|no thank you|i don't want it|i dont want it)$/.test(t)){
  k=questKeep(CURP,questTurnDown(CURP,x.def.from==='generated'?x.def:x.def.id,{by:'person',from:'rule',after:x.after}));
  questPaint(); questRingPaint(); questRingEnd(k.ok?'Okay. It costs you nothing.':'That didn\'t save. Nothing changed.'); return;}
 if(later||stop){
  if(!stop){questRestMain(x); questRingPaint();}
  else if(typeof mtAdd==='function')mtAdd('quest.answer',4);
  questRingEnd('Okay. It\'ll wait for you.'); return;}
 questRingSpeak('It takes about '+L.time+' minutes a day. '+L.how+'.',true);}
function questRingAnswer(x,how){
 var had=questRuns(CURP).length, r=questRight(x,how); questRingPaint(); questRingEnd(r.said);
 /* their yes, saved: the visual event, unless a release has just opened */
 if(r.ok&&!r.opened&&how!=='delete'){var run=questRuns(CURP)[had]; if(run)questMoment(run.id);}}
function questRingEnd(said){STK_SAY.quest='said'; stkSaySpeak(fieldSayChunks(said),false);}
if(typeof document!=='undefined'){
 var qringCss=document.createElement('style'); qringCss.id='qring-css';
 qringCss.textContent=[
  '.sum-hello[data-quest]:not(#_):not(#__){box-shadow:inset 0 0 0 4px #2FB584!important;border-radius:50%}',
  '.sum-hello[data-quest=new]:not(#_):not(#__),.sum-hello[data-quest=door]:not(#_):not(#__){animation:qringin 1.4s ease-in-out 3}',
  '@keyframes qringin{0%,100%{transform:scale(1)}45%{transform:scale(1.1)}}',
  'body.quiet .sum-hello[data-quest]:not(#_):not(#__),body.rm .sum-hello[data-quest]:not(#_):not(#__){animation:none}',
  '@media (prefers-reduced-motion:reduce){.sum-hello[data-quest]:not(#_):not(#__){animation:none}}'
 ].join('\n');
 document.head.appendChild(qringCss);
 /* ahead of the thread mark's press and the rail's own */
 window.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('.sum-hello[data-quest=new],.sum-hello[data-quest=door]'):null;
  if(!b||/^(?:speak|listen)$/.test(b.getAttribute('data-fsay')||''))return;
  if(b.getAttribute('data-quest')==='door'?ftDoorOpen(true):questRingPress()){e.preventDefault(); e.stopImmediatePropagation();}},true);}
