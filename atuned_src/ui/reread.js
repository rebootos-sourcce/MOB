/* ============================================================
   OLD STORIES ARE READ AGAIN, QUIETLY. His ruling, 18 December (DECISIONS.md,
   "The sniffer re-reads old stories as it improves, quietly"). The engine's
   half, what is read again and what is kept of the first read, is lexSweep in
   engine/relex.js. This is the half that has a clock: when it runs.

   ONE STORY AN IDLE MOMENT, never at boot. A year of stories is seconds on a
   phone (tools/sweepcost.js), so nothing runs until the page has drawn, one
   story is read each time the browser says it is idle, and a run of the
   release or a person typing is waited out. The check for work is a stamp
   compare, so an open with nothing behind reads nothing and writes nothing.

   THE ENTRY IS WRITTEN INTO, NOT REPLACED. The Story page holds the entry it
   is asking about, and an answer given to a replaced copy would be lost.

   ONE SAVE FOR THE LOT, or one every RR_KEEP. A refused save puts every entry
   of it back as it was and stops until the next open (RR.off): nothing the person did
   was lost, so nothing is said, and the entry stays behind and due.
   Nothing is ever shown. CQ, the field, the history and the words do not move.
   ============================================================ */
var RR_KEEP=25, RR={on:false, held:[], p:null, skip:0, off:null};
function rrIdle(fn,ms){
 setTimeout(function(){
  if(typeof requestIdleCallback==='function')requestIdleCallback(fn,{timeout:4000}); else fn();},ms||0);}
var RR_FIELDS=['imprints','bands','lex','reread'];
/* the save, or every entry read since the last one put back */
function rrKeep(){
 var h=RR.held, ok=true; RR.held=[];
 if(h.length&&!(ok=pPersist()))h.forEach(function(x){
  RR_FIELDS.forEach(function(k){if(x.was[k]===undefined)delete x.e[k]; else x.e[k]=x.was[k];});});
 return ok;}
function rrStep(){
 var p=RR.p;
 /* another profile was opened part way: keep what was read, start again on it */
 if(p!==CURP){if(rrKeep())rrGo(); else RR.on=false; return;}
 if(joinBusy()||document.hidden){rrIdle(rrStep,2000); return;}
 /* a story whose read throws is stepped over, and never holds up the rest */
 var ents=p.story.entries, r=lexSweep(p,undefined,1+RR.skip), i=r.ok?r.changed.concat(r.same)[0]:undefined;
 if(i===undefined){
  if(r.ok&&r.left>RR.skip+1){RR.skip++; rrIdle(rrStep); return;}
  rrKeep(); RR.off=p; RR.on=false; return;}
 var e=ents[i], x=r.profile.story.entries[i], was={};
 RR_FIELDS.forEach(function(k){was[k]=e[k]; e[k]=x[k];});
 RR.held.push({e:e, was:was});
 var more=lexDue(p).due.length>RR.skip;
 if((!more||RR.held.length>=RR_KEEP)&&!rrKeep()){RR.off=p; RR.on=false; return;}
 if(more)rrIdle(rrStep); else RR.on=false;}
/* the cheap look, on every open and on every change of profile */
function rrGo(){
 RR.p=CURP; RR.skip=0; RR.on=!!CURP&&RR.off!==CURP&&!showOnly(CURP)&&PROFILES.indexOf(CURP)>=0&&lexDue(CURP).due.length>0;
 if(RR.on)rrIdle(rrStep);}
afterBoot(function(){
 setTimeout(rrGo,3000);
 /* a profile switched to later, and an entry another tab brought in */
 setInterval(function(){if(!RR.on&&!document.hidden)rrGo();},60000);});
