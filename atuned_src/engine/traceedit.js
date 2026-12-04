/* ============================================================
   THE GRAPH EDITOR, the engine half. graph-no-editor on the board.

   WHAT WAS MISSING. engine/trace.js reads the whole graph as what the
   record says plus one small stored layer, p.trace, and the stored layer
   is the only part a person or a content seat can change. Nothing in the
   product wrote it: traceApply had no caller, so an edge could only be put
   there by editing source and rebuilding. This file is the write path, and
   ui/grapheditor.js is the developer screen over it.

   NOT A SECOND RULE TABLE. Every add goes through traceApply, the contract
   trace.js already keeps with the practice build, so an edge is checked by
   TRACE_RULE, the cause rule, the chain's refusal and the loop check, and
   nothing here repeats any of them. Then the whole candidate layer goes
   through validateTrace, the boundary validateProfile hands p.trace to,
   because a layer this file wrote and the next boot refused would cost the
   person their record. Then the record's own graph is read over it,
   traceFromRecord, and a stored edge the read refuses (one that disagrees
   with what the record derives) is refused here too, by the reason that
   read gives. Three checks, all of them trace.js's own.

   NOTHING IS WRITTEN HERE. Each function takes a record and returns the
   next stored layer, validated, or a refusal by name: {ok, why} as trace.js
   does, and never a throw. The host puts the layer on the record and saves
   it, and puts the old one back when the save fails (geCommit,
   ui/grapheditor.js). The engine still never names a browser.

   WHAT THE STORED LAYER MAY HOLD from this door: proposed, user_confirmed
   and observed. Those are the three trace.js's own header names for it, a
   proposal not yet answered, an edge a person confirmed and a link somebody
   observed. known is what a table holds from the start and inferred is what
   the derivation reads, so writing either by hand would be a claim that
   nobody made.

   A REMOVAL TAKES ITS ENDS WITH IT when nothing else in the stored layer
   holds them. The editor makes a node only as the end of an edge, so add
   and then remove gives back the layer that was there, byte for byte.
   ============================================================ */
var TRACE_EDIT_SRC=['proposed','user_confirmed','observed'];

/* the rules a stored edge can be written under: every rule in TRACE_RULES
   whose two ends are types the stored layer may hold. A rule touching a
   rung of the chain is derived only and every door refuses it, so it is
   counted beside the list and never offered. */
function traceEditRules(){
 var out=[], held=0;
 TRACE_RULES.forEach(function(r){
  if(traceEditHeld(r[0])||traceEditHeld(r[2])){held++; return;}
  out.push({from:r[0], edge:r[1], to:r[2], why:r[3]});});
 return {rules:out, derived:held};}

/* a type the stored layer never holds: a rung, or since 29 November a canon
   record (TRACE_REFERENCE), which is joined on every read */
function traceEditHeld(t){ return TRACE_DERIVED.indexOf(t)>=0||TRACE_REFERENCE.indexOf(t)>=0; }
/* the node types a stored edge may join */
function traceEditTypes(){
 return TRACE_NODE_TYPES.filter(function(t){return !traceEditHeld(t);});}

function traceEditLayer(p){
 var s=p&&p.trace;
 return traceIsGraph(s)?JSON.parse(JSON.stringify(s)):traceNew();}

/* every stored edge, in the one order trace.js sorts a graph by */
function traceEditList(p){
 var s=traceEditLayer(p);
 return traceLive(s.edges).map(function(e){
  return {from:e.from, edge:e.edge, to:e.to, src:e.src, at:e.at||null};})
 .sort(function(a,b){
  var x=a.from+'|'+a.edge+'|'+a.to, y=b.from+'|'+b.edge+'|'+b.to; return x<y?-1:x>y?1:0;});}

/* the ids the record already holds for a type, read off its own graph, so
   the screen can offer a story key or an address without anyone typing a
   time to the millisecond. Never a rung. */
function traceEditIds(p,type){
 if(traceEditHeld(type)||!p||typeof p!=='object')return [];
 var g; try{g=traceFromRecord(p);}catch(e){return [];}
 return g.nodes.filter(function(n){return n.type===type;}).map(function(n){return n.id;}).sort();}

/* the stored refusals a read of the record over a layer makes, as text */
function traceEditReadWhy(p,layer){
 var q=Object.assign({},p); q.trace=layer;
 var g; try{g=traceFromRecord(q);}catch(e){return ['the record could not be read: '+((e&&e.message)||'error')];}
 return g.refused.filter(function(r){return r.stored;}).map(function(r){return (r.edge?r.edge+': ':'')+r.why;});}

/* ADD. from and to are {type, id}. now stamps the edge, and is the only
   clock read, so a caller that passes it gets a pure call. */
function traceEditAdd(p,from,edge,to,src,now){
 if(!p||typeof p!=='object')return {ok:false, why:'there is no record to write to'};
 if(TRACE_EDIT_SRC.indexOf(src)<0)
  return {ok:false, why:'the stored layer holds '+TRACE_EDIT_SRC.join(', ')+', never '+src};
 var layer=traceEditLayer(p), before=traceEditReadWhy(p,layer);
 var res=traceApply(layer,[{from:from, to:to, edge:edge, src:src}],now);
 if(res.refused.length)return {ok:false, why:res.refused[0].why};
 if(res.held)return {ok:false, why:'the stored layer already holds this edge as '+src};
 var v=validateTrace(layer);
 if(!v.ok)return {ok:false, why:'the stored layer would not pass the boundary: '+v.errs.join('; ')};
 var after=traceEditReadWhy(p,v.trace).filter(function(w){return before.indexOf(w)<0;});
 if(after.length)return {ok:false, why:after[0]};
 return {ok:true, trace:v.trace, promoted:res.promoted>0};}

/* REMOVE, by the edge's own two keys and type, exactly as listed */
function traceEditRemove(p,from,edge,to){
 if(!p||typeof p!=='object')return {ok:false, why:'there is no record to write to'};
 var layer=traceEditLayer(p), r=traceRemoveEdge(layer,from,edge,to);
 if(!r.ok)return {ok:false, why:r.why};
 var ends=[r.removed.from,r.removed.to], dropped=[];
 ends.forEach(function(k){
  var still=layer.edges.some(function(e){return e.from===k||e.to===k;});
  if(still)return;
  for(var i=layer.nodes.length-1;i>=0;i--){var n=layer.nodes[i];
   if(n&&traceKey(n.type,n.id)===k){layer.nodes.splice(i,1); dropped.push(k);}}});
 var v=validateTrace(layer);
 if(!v.ok)return {ok:false, why:'the stored layer would not pass the boundary: '+v.errs.join('; ')};
 return {ok:true, trace:v.trace, dropped:dropped};}
