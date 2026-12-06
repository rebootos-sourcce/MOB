/* ============================================================
   THE DEPTH REGISTRY, LOOKED UP BY IDENTITY. 6 December. The records are
   RECDEPTH (engine/data/recdepth.js, the Fetters and named Saboteurs,
   written by hand) and RECDEPTH_SCOPED
   (engine/data/recdepth_scoped.js, generated from records/depth/ by
   tools/build-recdepth-scoped.js).

   WHY THIS IS ITS OWN FILE. 206 drafts went into the engine and the only
   thing that could find one was tools/records.js, reading the table whole
   from outside. The graph and the reading name what they hold by a reading
   entry ({kind:'sab', nm:'Root Flincher overshot', over:true}) and the
   registry names a record by a key ('over:S.root.Fear'), and nothing put the
   two together, so "is there a depth record for the thing this person's
   reading holds" had no answer inside the product. This is that answer, and
   only that: a key from an entry, and a record from a key.

   A KEY IS MADE BY IDENTITY, NEVER BY A DISPLAY NAME. A saboteur is its code
   through the codes door (codeOfEntry), so a generated one is its cluster
   code and a renamed one is not lost, which is the reason tools/records.js
   keys the same way: Root Flincher vanished once under a generated name when
   SAB_LIB was filled on 22 October. A hyper complex is its HCX_LIB family,
   and its overshoot is the family FAM_POLE poles it from, never the pole's
   own word. The one named super complex is its DESCENT step. A complex has
   no key, because the registry's inventory holds no complex.
   Every other key is the table's own name and is built by the caller:
   descent:<nm>, mask:<nm>, arch:<nm>, dom:<nm>, line:<TABLE>:<key>.

   A DRAFT SAYS IT IS A DRAFT, ON EVERY ANSWER. depthRegOf returns approved
   false and draft true unless the record carries reviewState owner-approved,
   approvedBy and approvedOn, the same three tools/records.js judgeDepth asks
   for, so a caller that prints one cannot print it as canon without reading
   past a field named draft. Today no record anywhere is approved.

   JOINED TO THE GRAPH, BY KEY ONLY. 6 December, on the owner's order that
   the depth records be reachable from the graph, parent to child, so Insight
   can read a cascade through them. traceDepthJoin(g) puts a depth node beside
   each address, fetter or rung of a read graph that has a record, the way
   traceCanonJoin and traceLawJoin put canon and law nodes there, and
   traceDepthCascade(g,key) walks the chain and the climb above it (TRACE_RULES,
   pattern to saboteur to complex to hyper complex to super complex to mask to
   archetype to domain to character) and names the depth record at each step.
   Both hand on keys and a draft or approved state read off DEPTH_KEYS
   (engine/data/depthkeys.js), never a record's text. The text leaves only
   through depthRegOf, which the voice gate holds as the tables' route: the
   first surface that calls it is the first reader of the drafts, and is named
   there with a reason before it ships.

   NO SURFACE CALLS EITHER YET. Insight's own text is another seat's change
   (R03); this is what it builds on.
   ============================================================ */

/* the depth tables this build carries, in the order a key is looked for */
function depthRegTables(){
 var t=[];
 if(typeof RECDEPTH!=='undefined'&&RECDEPTH)t.push({nm:'RECDEPTH',t:RECDEPTH});
 if(typeof RECDEPTH_SCOPED!=='undefined'&&RECDEPTH_SCOPED)t.push({nm:'RECDEPTH_SCOPED',t:RECDEPTH_SCOPED});
 return t;}
var DR_OWN=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};
/* every key carried by more than one table. Each is two truths about one
   record, and tools/records.js --gate fails on any. */
function depthRegCollide(){
 var seen={}, out=[];
 depthRegTables().forEach(function(x){Object.keys(x.t).forEach(function(k){
  if(DR_OWN(seen,k)&&out.indexOf(k)<0)out.push(k); seen[k]=1;});});
 return out;}
/* whether a key has a record, and its state, read off DEPTH_KEYS so the
   graph can ask without reading either table */
function depthRegHas(key){
 return typeof key==='string'&&typeof DEPTH_KEYS!=='undefined'&&DR_OWN(DEPTH_KEYS,key);}
function depthRegState(key){ return depthRegHas(key)?DEPTH_KEYS[key]:null; }
/* a record by its key, a copy, with where it came from and whether it is a
   draft beside it, or null. The first table holding the key answers; a key
   in two is refused by the gate before it ever ships. */
function depthRegOf(key){
 if(typeof key!=='string')return null;
 var x=depthRegTables().filter(function(x){return DR_OWN(x.t,key);})[0];
 if(!x)return null;
 var r=x.t[key];
 var approved=r.ownerApproved===true&&r.reviewState==='owner-approved'&&!!r.approvedBy&&!!r.approvedOn;
 return {key:key, table:x.nm, nm:typeof r.nm==='string'?r.nm:null,
  reviewState:r.reviewState, approved:approved, draft:!approved,
  rec:JSON.parse(JSON.stringify(r))};}
/* the registry key of one entry of a reading, compute()'s sabs, hys and the
   named super complex, or null where the registry has no category for it */
function depthRegKeyOf(o){
 if(!o||typeof o!=='object'||typeof o.nm!=='string')return null;
 if(o.kind==='sab'){
  var c=codeOfEntry(o); if(!c||!c.ok)return null;
  return o.over?'over:'+String(c.code).replace(/\.over$/,''):'sab:'+c.code;}
 if(o.kind==='hy'){
  if(!o.over)return HCX_LIB.some(function(h){return h.nm===o.nm;})?'hcx:'+o.nm:null;
  var f=Object.keys(FAM_POLE).filter(function(k){return FAM_POLE[k]===o.nm;})[0];
  return f?'hcxo:'+f:null;}
 /* r.psychopathy carries named, the DESCENT step's own name */
 if(typeof o.named==='string')
  return DESCENT.some(function(d){return d.nm===o.named;})?'descent:'+o.named:null;
 return null;}

/* the depth keys of one node of a read graph, most specific first. A
   hyper complex tied to a descent step (trace.js traceDescentOf writes
   descent on the node) has both records, its family's and its step's; the
   named super complex has only its step's. A complex has none: the
   registry's inventory holds no complex. */
function depthKeysOfNode(n){
 if(!n||typeof n.id!=='string')return [];
 var k=[], add=function(x){if(x&&depthRegHas(x)&&k.indexOf(x)<0)k.push(x);};
 if(n.type==='pattern'){var m=/^fetter:(.+)$/.exec(n.id); add(m?'axis:'+m[1]:'node:'+n.id);}
 else if(n.type==='saboteur')add(depthRegKeyOf({kind:'sab',nm:n.id,over:!!n.over}));
 else if(n.type==='hyper_complex'){add(depthRegKeyOf({kind:'hy',nm:n.id,over:!!n.over})); if(n.descent)add('descent:'+n.descent);}
 else if(n.type==='super_complex'){if(n.named)add('descent:'+n.id); else if(n.descent)add('descent:'+n.descent);}
 else if(n.type==='mask')add('mask:'+n.id);
 else if(n.type==='archetype')add('arch:'+n.id);
 else if(n.type==='domain')add('dom:'+n.id);
 return k;}
/* traceDepthJoin(g) puts every depth record that is the record of a node of
   g in g, joined to it: <node> associated_with depth:<key>. It mutates the
   graph it is handed and nothing else, never throws, and answers {ok, depth,
   edges, refused}. A second call adds nothing. The edge is known from an
   address or a fetter, which are rows of the address table, and inferred
   from a rung, the rule traceEdgeAdd already holds for canon. */
function traceDepthJoin(g){
 var res={ok:false, depth:0, edges:0, refused:[]};
 if(!traceIsGraph(g)){res.why='there is no graph to join'; return res;}
 var ix=traceIx(g);
 g.nodes.filter(function(n){return n.type!=='depth';}).slice().forEach(function(n){
  depthKeysOfNode(n).forEach(function(key){
   var st=depthRegState(key);
   var r=traceNodeAdd(g,ix,'depth',key,'known',{derived:true, state:st, draft:st!=='approved'});
   if(!r.ok){res.refused.push({node:traceKey('depth',key), why:r.why}); return;}
   if(r.added)res.depth++;
   var from=traceKey(n.type,n.id);
   var e=traceEdgeAdd(g,ix,from,'associated_with',r.key,n.type==='pattern'?'known':'inferred',{nocycle:true, attrs:{derived:true,
    why:'the '+(st==='approved'?'owner approved':'draft')+' depth record of this '+n.type.replace('_',' ')+', keyed by identity. A description, not a reading of the person'}});
   if(!e.ok)res.refused.push({edge:from+' associated_with '+r.key, why:e.why});
   else if(e.added)res.edges++;});});
 g.nodes.sort(function(a,b){var x=traceKey(a.type,a.id), y=traceKey(b.type,b.id); return x<y?-1:x>y?1:0;});
 g.edges.sort(function(a,b){
  var x=a.from+'|'+a.edge+'|'+a.to+'|'+a.src, y=b.from+'|'+b.edge+'|'+b.to+'|'+b.src;
  return x<y?-1:x>y?1:0;});
 res.ok=true;
 return res;}
/* traceDepthCascade(g,key): from one node of a joined graph, the climb up
   (each parent, by the derived supports edges the chain and TRACE_ABOVE
   write) and the fall down (each child), every step with the depth records
   joined to it. Keys and states only. Breadth first, nearest step first,
   each node once. Answers null for a node the graph does not hold. */
function traceDepthCascade(g,key){
 if(!traceIsGraph(g)||typeof key!=='string')return null;
 var ix=traceIx(g); if(!ix.node[key])return null;
 var depthOf=function(k){return g.edges.filter(function(e){return e.from===k&&e.edge==='associated_with'&&/^depth:/.test(e.to);})
  .map(function(e){var id=e.to.slice(6); return {key:id, state:depthRegState(id)};});};
 var walk=function(up){
  var seen={}, out=[], q=[{k:key,d:0}]; seen[key]=1;
  for(var i=0;i<q.length;i++){
   g.edges.forEach(function(e){
    if(e.edge!=='supports'||e.derived!==true)return;
    var next=up?(e.from===q[i].k?e.to:null):(e.to===q[i].k?e.from:null);
    if(!next||seen[next])return; seen[next]=1;
    q.push({k:next,d:q[i].d+1}); out.push({key:next, step:q[i].d+1, depth:depthOf(next)});});}
  return out;};
 return {key:key, depth:depthOf(key), up:walk(true), down:walk(false)};}
