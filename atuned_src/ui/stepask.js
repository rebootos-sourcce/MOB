/* ============================================================
   SEAQ ASKS THE NEXT DAY, 1 January 2027. The day after a challenge was
   planned or kept, the talk's first line is one question about it, and what
   the person says back is the talk. It is said once a day, per person.

   It reads the record and writes nothing to it. That it was said is kept on
   the device, beside the other first-run marks. No day counts, and a day that
   was not kept is asked about the same way a friend would, never as a miss.
   ============================================================ */
var STEPASK={shown:''};
function stepAskKey(){return CURP.id+':'+ritToday0();}
/* the line owed today, '' otherwise */
function stepAskLine(){
 if(typeof CURP==='undefined'||!CURP||!CURP.id||showOnly()||stSafe())return '';
 var key=stepAskKey(); if(devGet('stepask')===key)return '';
 /* they are already talking: nothing is put in front of what they came to say */
 if(srcSpokenTo()){if(STEPASK.shown===key)devSet('stepask',key); return '';}
 var y=ritToday0()-1, missed='';
 var L=chalAccepted();
 for(var i=0;i<L.length;i++){
  var id=L[i], s=chalStateOf(id); if(!s||s.st!=='on')continue;
  var row=chalRows(CURP).filter(function(x){return x.id===id;})[0];
  if(row&&row.did.indexOf(y)>=0){STEPASK.shown=key;
   return 'You did your '+chalNameOf(id)+' step yesterday. What was that like?';}
  if(!missed&&s.sched&&ritSchedCovers(s.sched,y))missed=chalNameOf(id);}
 if(!missed)return '';
 STEPASK.shown=key;
 return 'How did yesterday go with your '+missed+' step?';}
function stepAskIs(text){var l=stepAskLine(); return !!l&&String(text||'').indexOf(l)>=0;}
/* heard, so not asked again today */
function stepAskSaid(){devSet('stepask',stepAskKey());}
