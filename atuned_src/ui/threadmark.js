/* ============================================================
   THE THREAD MARK, 25 December. The owner, 22 December: "You are creating a
   language for Source in the upper right-hand corner when it wants to
   communicate: we found a thread to talk with you about. Do these threads
   animate to call attention to themselves?" It was asked of the design thread
   twice with no answer and sat open, so this is the team's pick.

   One drawn line on the lens's upper right, on every copy of the door
   (.sum-hello), drawn three times and then left still. It is its own file
   because the lens is painted in ui/inforail.js, which the design thread
   holds: this only adds to the button and takes away what it added.

   WHEN is thrOffer's answer and no rule of its own (engine/threads.js): their
   own record, never a loss, never a thread they rested or dropped, one a day.
   A press is the person asking, so the talk opens on that thread and the
   day's offer is spent, exactly as if CQ had said it. The hello stays a
   hello, his 24 December ruling: nothing is brought up without the press.
   ============================================================ */
var THRM_SAY='A story thread is waiting. Press to open it.';
/* one soft tone when a thread is newly there, beside the line (sfx 'thread').
   The first look at a person is silent: that thread is not news. Never after
   a turn that was a loss or a hurt. */
var THRM_HEARD={pid:null, id:''};
function thrMarkTone(row){
 var pid=typeof CURP!=='undefined'&&CURP?CURP.id:null, id=row?String(row.id||row.p):'';
 if(THRM_HEARD.pid!==pid){THRM_HEARD={pid:pid, id:id}; return false;}
 if(!row||THRM_HEARD.id===id)return false;
 THRM_HEARD.id=id;
 var said=typeof srcLatestUserTurn==='function'?srcLatestUserTurn():null;
 if(said&&(cqcHurts(said.t)||cqgSore(said.t)))return false;
 return sfx('thread')==='thread';}
function thrMarkRow(){
 if(typeof CURP==='undefined'||!CURP||showOnly()||(typeof avOwn==='function'&&!avOwn()))return null;
 if((typeof stSafe==='function'&&stSafe())||hubBusy())return null;
 var o=thrOffer(CURP.id,Date.now(),{off:srcThrOff()});
 return o&&o.row;}
function thrMarkPaint(){
 if(typeof document==='undefined')return;
 var row=thrMarkRow(), on=!!row, doors=document.querySelectorAll('.sum-hello');
 if(doors.length)thrMarkTone(row);
 doors.forEach(function(b){
  var m=b.querySelector('svg.thrm');
  if(!on){
   if(!b.hasAttribute('data-thread'))return;
   b.removeAttribute('data-thread'); if(m)m.parentNode.removeChild(m);
   b.setAttribute('aria-label','SeaQ'); b.setAttribute('data-tip',b.getAttribute('data-thrtip')||''); b.removeAttribute('data-thrtip');
   return;}
  if(!b.hasAttribute('data-thread'))b.setAttribute('data-thrtip',b.getAttribute('data-tip')||'');
  b.setAttribute('data-thread','1');
  b.setAttribute('aria-label','SeaQ. '+THRM_SAY); b.setAttribute('data-tip',THRM_SAY);
  if(!m){
   if(getComputedStyle(b).position==='static')b.style.position='relative';
   b.insertAdjacentHTML('beforeend','<svg class="thrm" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path pathLength="100" d="M2 13C7 13 13 9 12.5 5.500C12 2 7 3 8 6.500C8.800 9.200 12 9.500 14.500 8"/></svg>');}});}
var THRM_T=0;
function thrMarkSoon(){clearTimeout(THRM_T); THRM_T=setTimeout(function(){thrMarkPaint(); questRingPaint();},0);}
function thrMarkOpen(){
 var row=thrMarkRow(); if(!row)return false;
 /* OFF THE STORY PAGE IT OPENS WHERE THEY ARE, 1 January: this press was the
    CQ button that "takes me to the story page" */
 var here=S.tab!==TABREAL(TAB.STORY);
 if(here){stkSayIdle(); stkSayJournalOff(); seaqHereOpen('thread');}
 else if(typeof stHello==='function')stHello();
 memPin(row.id,row.p);
 srcThrTold(thrOffered(CURP.id,Date.now(),true,srcThrOff()));
 var line=hubThrPickup({row:row}).say;
 if(here)seaqHereSaid(line);
 hubSay(line);
 thrMarkPaint();
 return true;}
if(typeof document!=='undefined'){
 var thrCss=document.createElement('style'); thrCss.id='thrm-css';
 thrCss.textContent=[
  /* important: the rail hides every mark in that header with !important and
     names its own back, so the line was on the button and drawn nowhere */
  '.sum-hello svg.thrm:not(#_):not(#__){display:block!important;position:absolute;top:0;right:0;width:16px;height:16px;fill:none;stroke:#D6B270;stroke-width:1.6;stroke-linecap:round;overflow:visible;pointer-events:none}',
  '.thrm path{stroke-dasharray:100;animation:thrmdraw 1.4s ease-in-out 3}',
  '@keyframes thrmdraw{from{stroke-dashoffset:100}70%,to{stroke-dashoffset:0}}',
  /* while the ring is talking it says Stop, so the thread waits */
  '.sum-hello[data-fsay=speak] svg.thrm:not(#_):not(#__),.sum-hello[data-fsay=listen] svg.thrm:not(#_):not(#__){display:none!important}',
  'body.quiet .thrm path,body.rm .thrm path{animation:none}',
  '@media (prefers-reduced-motion:reduce){.thrm path{animation:none}}'
 ].join('\n');
 document.head.appendChild(thrCss);
 /* ahead of the rail's own press (ui/inforail.js), which on the Field reads
    the page aloud; a marked ring has something else to say */
 window.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('.sum-hello[data-thread]'):null;
  if(!b||/^(?:speak|listen)$/.test(b.getAttribute('data-fsay')||''))return;
  if(thrMarkOpen()){e.preventDefault(); e.stopImmediatePropagation();}},true);}
