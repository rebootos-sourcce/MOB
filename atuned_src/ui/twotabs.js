/* ============================================================
   THE OTHER TAB. 24 December, an alpha must fix ("stories lost between two
   tabs"). The join itself is the engine's (storeJoin, engine/join.js), which
   may not touch a window. This is the half that has one: it hears another
   tab's write, takes it into memory, and redraws what is on screen.

   A joined save would be safe without any of it. But a page still showing
   yesterday's rituals after the other tab marked today's reads as a loss, and
   the person marks the day again.
   ============================================================ */
var JOIN_REFUSED='Not saved. Another tab saved this profile, and the two copies could not be joined. Reload to open the saved one.';
/* somebody is typing, part way through a release, or has words in a box they
   have not sent. A redraw writes the host over again and would take them out
   from under the person. Memory is already joined, so the next draw the page
   makes for its own reasons shows it, and nothing waits on a blur: a redraw
   between a press and its click would swallow the press. */
function joinBusy(){
 if(typeof RUN!=='undefined'&&RUN&&RUN.open)return true;
 var a=document.activeElement;
 if(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))return true;
 return Array.prototype.some.call(document.querySelectorAll('textarea'),function(t){
  return t.offsetParent&&t.value!==t.defaultValue;});}
/* PEOPLE[0] FOLLOWS, or the way back from a worked example (loadP) reads the
   person's field out of a row filled before the join, and the next save writes
   those older numbers over the joined ones. With an example in front the
   working state is the example's, so the row is filled from the record. */
function joinMirror(){
 var own=PROF_BY[PEOPLE[0].nm]; if(!own)return;
 if(S.who===0&&S.rec===own.id){mirrorYou(); return;}
 var Y=PEOPLE[0]; Y.rep={}; Y.law={};
 var a=soulAsLoaded(own.soul); Y.doms=a.doms.slice(); Y.arcs=a.arcs.slice(); Y.roots=a.roots.slice();
 Y.dom=Y.doms[0]; Y.a1=Y.arcs[0]; Y.a2=Y.arcs[1];
 CHARGES.forEach(function(c){var x=own.axes[c]||{}; Y.c[c]=x.held!=null?x.held:AXIS_BLANK; Y.rep[c]=x.opp||0;});
 Y.addr=Object.assign({},own.addr||{});
 SINAMES.forEach(function(l){if(own.laws[l]!=null)Y.law[l]=own.laws[l];});}
function joinPaint(){
 if(joinBusy())return;
 try{ syncCh(); syncLw(); syncSoul(); render(); }catch(e){ if(window.console)console.error('[atuned] redraw after another tab saved',e); }}
bindJoin(function(o){
 if(o&&o.refused){
  /* every caller words its own failure as full storage, which this is not. A
     tick later, so this is the line that stands */
  setTimeout(function(){status(JOIN_REFUSED,'fail');},0); return;}
 joinMirror(); setTimeout(joinPaint,0);});
/* a run writes the meter line by line off the state it opened on, so the other
   tab's write waits for the run to end */
function joinHear(wrote,over){
 if(typeof RUN!=='undefined'&&RUN&&RUN.open){setTimeout(function(){joinHear(wrote,over);},1000); return;}
 var r=storePull(wrote,over);
 if(r.ok&&r.moved){joinMirror(); joinPaint();}}
addEventListener('storage',function(e){if(e.key===PKEY&&e.newValue!==null)joinHear(e.newValue,e.oldValue);});
