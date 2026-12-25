/* ============================================================
   THE FIRST TURN OF THE LOOP, 24 December, the owner: "What is their first
   achievement as a full core loop experience? Or first three achievements?"
   and "I want to make sure that all the schema, foundation, logic systems,
   information architecture, that everything's wired and connected."

   WHY THIS EXISTS. Every part of a first session was built and nothing said
   what came next: a story was kept in silence, a finished release named no
   achievement of its own, and a person who had done both was left standing.
   This file answers one question, off the record and nothing else: where is
   this person in their first turn of discover, play, flow and embody, and
   what is the one next step.

   IT STORES NOTHING. The turn is read each time from what is already there:
   the stories, the ground released, the ritual plans, the ritual days, and
   the receipts of the three achievements (engine/achieve.js), so a story
   deleted later never sends a person back to the start. There is no saved
   step to go stale and no new field to cross the boundary.

   A STEP IS NAMED, NEVER COUNTED. Each quarter is asked its own question, so
   a person who marked a ritual before they told a story is read as having done
   the one and not the other. The next step is the first quarter of the loop
   they have not done.

   THE TURN IS THREE ACHIEVEMENTS AND FOUR QUARTERS. Flow is choosing the act
   and embody is doing it, one act and not two, so flow has no achievement
   of its own. A finished turn answers no next step, for ever, which is what
   keeps this away from a person who went round long ago.

   WHO CALLS WHAT. firstNext is the one next step (the card in
   ui/firstturn.js, and CQ's spoken hand offs when that lane is built).
   firstClosed is whether the turn is closed (the quest engine, and CQ's notes
   about the person). fsGo, in ui/firstturn.js, takes a person to a step, and
   is what the signal test and the observer test call when they end.

   Pure and host free; the caller passes the moment.
   ============================================================ */
var FIRST_STEPS=[
 /* q the quarter, k the step's own name, mark the achievement that closes it */
 {q:'discover', k:'story', mark:'told'},
 {q:'play', k:'release', mark:'released'},
 {q:'flow', k:'act', mark:null},
 {q:'embody', k:'do', mark:'first'}];
/* the achievements of the turn, in loop order */
var FIRST_MARKS=FIRST_STEPS.filter(function(s){return s.mark;}).map(function(s){return s.mark;});
/* the ritual a person has chosen and can do today: the newest plan on the
   record not stopped, started, and not run out. Null when there is none. */
function firstPlan(p,today){
 var L=(p&&p.practice&&Array.isArray(p.practice.plans))?p.practice.plans:[], best=null, at=null;
 L.forEach(function(x){
  if(!x||x.stop||!Array.isArray(x.steps)||!x.steps.length)return;
  var d=pracDay(x.from); if(!pracSoon(d,today)||(x.days&&today>=d+x.days))return;
  if(best===null||Date.parse(x.from)>=at){best=x; at=Date.parse(x.from);}});
 return best;}
/* the whole read: what each quarter holds, where the person is, the one next
   step, and whether the turn is closed. A worked example is nobody's first
   session and is answered with nothing to do. */
function firstRead(p,now){
 now=now||Date.now();
 var out={at:null, next:null, closed:false, done:{discover:false, play:false, flow:false, embody:false}};
 if(!p||typeof p!=='object'||(typeof showOnly==='function'&&showOnly(p)))return out;
 var live={}, plan=firstPlan(p,pracDay(now)), l=null, s=null;
 try{l=ledgerRead(p,now); s=streakRead(p,now);}catch(e){return out;}
 MARKS.forEach(function(m){
  if(FIRST_MARKS.indexOf(m.k)<0)return;
  live[m.k]=achHas(p,'mark:'+m.k)||!!m.t(l,s,p);});
 FIRST_STEPS.forEach(function(x){
  out.done[x.q]=x.mark?!!live[x.mark]:(!!plan||!!live.first);});
 out.closed=FIRST_MARKS.every(function(k){return !!live[k];});
 if(out.closed)return out;
 var n=FIRST_STEPS.filter(function(x){return !out.done[x.q];})[0];
 out.at=n.q; out.next={k:n.k, q:n.q};
 /* the act to do is named by the plan's own id, so whoever draws it marks that one */
 if(n.k==='do'&&plan)out.next.plan=plan.id;
 return out;}
/* the one next step of the first turn, {k, q}, or null once it is closed */
function firstNext(p,now){return firstRead(p,now).next;}
/* has this person been once round the loop */
function firstClosed(p,now){return firstRead(p,now).closed;}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{
 FIRST_STEPS:FIRST_STEPS, FIRST_MARKS:FIRST_MARKS, firstPlan:firstPlan, firstRead:firstRead,
 firstNext:firstNext, firstClosed:firstClosed, bindEarned:bindEarned, achTold:achTold});
