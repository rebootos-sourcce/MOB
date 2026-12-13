/* ============================================================
   WHERE A PERSON SITS ON THE DOWNWARD SPIRAL. Read, never asked, and never
   an input to anything. 11 December.

   spiralAt takes a compute() result and returns which of the codex's five
   steps (engine/data/spiral.js) the field holds, the furthest one reached,
   where the next interruption the codex names can be made, the mirror axis
   the field sits lowest on, and whether that axis has inverted.

   READ ONLY, LIKE darkRead AND compassAt. It reads r and writes nothing: not
   r, not S, not a node. CQ, DQ, SQ, PULL and expression do not see it, and
   compute() does not call it, so the arithmetic core keeps its bodies.

   THE FURTHEST STEP HELD, NOT A COUNT. Each step is held when its rung is
   (SPIRAL's why says which), and the stage is the deepest one held, so a
   saboteur at its own bar with no single address over the loaded bar still
   reads Compensation: the thresholds are compute()'s and they were not set
   as one ladder. held lists every step that is, so that gap is visible
   rather than smoothed. Inversion alone also needs Reinforcement, because
   the codex puts it "at sufficient depth".

   THE LOWEST AXIS IS THE INSIGHT READING'S OWN RULE (insParasPath, engine/
   insight.js): compassAt on each MIRROR seat, unanswered seats left out,
   lowest first, ties in MIRROR order. One rule, so this and the reading a
   person already sees can never name two different axes. Two axes share
   the Heart and therefore always tie; tied names both.
   ============================================================ */
function spiralAxes(r){
 var seats=(r&&r.seats)||[];
 function row(b){for(var i=0;i<seats.length;i++)if(seats[i].seat===b)return seats[i];return null;}
 return MIRROR.map(function(m){return {m:m,pos:compassAt(row(m.seat))};})
  .filter(function(x){return x.pos!=null;})
  .sort(function(a,b){return a.pos-b.pos;});}
function spiralHeld(k,r){
 if(k==='SEP')return (r.carrying||[]).length>0;
 if(k==='DIS')return (r.loaded||[]).length>0;
 if(k==='COM')return (r.sabs||[]).some(function(s){return !s.over;});
 if(k==='REI')return (r.cxs||[]).some(function(c){return !c.over;});
 return false;}
function spiralAt(r){
 if(!r||r.unread)return null;
 var held=[];
 SPIRAL.forEach(function(s){if(s.k!=='INV'&&spiralHeld(s.k,r))held.push(s.k);});
 var ax=spiralAxes(r), lo=ax[0]||null;
 var tied=lo?ax.filter(function(x){return x.pos===lo.pos;}).map(function(x){return x.m.k;}):[];
 var inverted=!!(lo&&lo.pos<50);
 if(inverted&&held.indexOf('REI')>=0)held.push('INV');
 var step=null;
 SPIRAL.forEach(function(s){if(held.indexOf(s.k)>=0)step=s;});
 var stage=step?step.n:0, next=null;
 for(var i=0;i<SPIRAL.length&&!next;i++)if(SPIRAL[i].interrupt&&SPIRAL[i].n>=Math.max(1,stage))next=SPIRAL[i];
 var ceil=typeof r.DQ==='number'&&r.DQ>=SPIRAL_CEIL;
 return {stage:stage, step:step?step.k:null, held:held,
  interruptAt:stage?(next?next.k:null):null,
  axis:lo?{k:lo.m.k, q:lo.m.q, seat:lo.m.seat, pos:lo.pos, dn:lo.m.dn, up:lo.m.up}:null,
  tied:tied, inverted:inverted,
  /* the figure is the axis's inverted pole, and only once the polarity has
     reversed at depth; before that the axis is where it is heading, not what
     it is */
  figure:held.indexOf('INV')>=0?lo.m.dn:null,
  terminus:ceil, blueprint:ceil?BLUEPRINT.map(function(b){return b.nm;}):[],
  pick:SPIRAL_PICK.status};}
