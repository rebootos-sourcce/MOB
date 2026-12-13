/* ============================================================
   THE CANON RECORDS, joined to the graph. 29 November. The records are
   engine/data/canonrec.js.

   A RECORD IS REACHED FROM WHAT IT DESCRIBES. Each canon record is one row
   or key of canon.json. Where the row describes something the trace graph
   already holds, an address, a fetter, a saboteur the reading counted, a
   complex it paired, the one named super complex, a mask, an archetype or a
   domain on the climb, traceCanonJoin(g) puts the record in that graph as a
   canon node and joins it with one typed edge:

     <the thing> associated_with canon:<record id>

   associated_with and never supports, because canon.json describing a thing
   is not evidence for it, and nothing about the person is counted on the
   edge. The record's existence is a fact about a table, so the node is known.
   The edge is known from an address or a fetter, which are rows of the
   address table, and inferred from a rung, because a rung is the reading's
   and every edge that touches one is inferred (traceEdgeAdd holds that).

   JOINED, NEVER STORED. A canon node is put in a graph that has been read,
   on the read, and every door that writes to a graph refuses one by name
   (traceChainWhy, engine/trace.js), so no stored layer and no day ever holds
   one, and traceFromRecord, which a day is grounded on, is unchanged.

   A JOIN IS MADE BY IDENTITY, AND NEVER BY A NEAR MISS. An address, a
   saboteur, a structure and an archetype resolve through the codes door with
   canon as the source (codeOf), so canon.json's own names and numbers are
   read the way the codes already read them, Controller as S02 and Gaia
   Gateway at 112. A complex joins the complex the reading paired only when
   both are the same two saboteurs. A mask joins MASKS by its name less the
   word mask, and a domain family joins each of its domains by name, through
   KB_RENAME where the book renamed one. A record that joins nothing says why
   (canonJoinWhy), and the gate holds every record to one or the other.
   ============================================================ */

/* why each part with no counterpart in the graph joins nothing */
var CANON_NOJOIN={
 'registers.axes':'its axes are the six gates here taken in pairs, and the graph holds no gate',
 meta:'who issued canon.json and when, which is about the file and not about a thing the graph holds',
 locks:'a rule about the method, held where this repository enforces it, not a thing the graph holds',
 formula:'how canon.json makes CQ, which this repository makes another way, and not a thing the graph holds',
 time_axis:'how a release settles over days, which nothing here models, and not a thing the graph holds',
 evidence:'figures about the method, not a thing the graph holds',
 contraindications:'when a release should not be run, which the release screens hold in their own words',
 open_rulings:'an open question of the owner\'s, carried into CANON-MERGE-PLAN.md, not a thing the graph holds',
 resolved_rulings:'a question he has closed, applied to the table it names, not a thing the graph holds'};

var CANON_IX=null;
function canonIx(){
 if(CANON_IX)return CANON_IX;
 var by={};
 CANON_REC.forEach(function(r){by[r.c]=r;});
 return (CANON_IX={by:by});}
/* a record is named by its code, CR001 on, which is its node's id */
function canonRecHas(c){ return typeof c==='string'&&Object.prototype.hasOwnProperty.call(canonIx().by,c); }
/* a record's index entry, a copy, never its value: the value is canon.json's
   and is read where it is kept */
function canonRecOf(c){
 if(!canonRecHas(c))return null;
 var r=canonIx().by[c], o={c:r.c, sec:r.sec};
 if(r.nm!==undefined)o.nm=r.nm;
 if(r.n!==undefined)o.n=r.n;
 if(r.parts)o.parts=r.parts.slice();
 return o;}

function canonCode(nm,kind){
 var r=codeOf(nm,{source:'canon',kind:kind});
 return r&&r.ok?r:null;}
function canonPair(code){ return String(code).split('+').sort().join('+'); }
/* the domain DOMAINS holds under a name, directly or across the book's rename */
function canonDomain(nm){
 var k=String(nm).toLowerCase(), alt={};
 alt[k]=1;
 Object.keys(KB_RENAME).forEach(function(old){
  if(old===k)alt[String(KB_RENAME[old]).toLowerCase()]=1;
  if(String(KB_RENAME[old]).toLowerCase()===k)alt[old]=1;});
 var d=DOMAINS.filter(function(x){return alt[String(x.nm).toLowerCase()];})[0];
 return d?d.nm:null;}

/* WHAT EACH RECORD JOINS, the same for every graph: a list of wants, each a
   fixed key or a code a node of some type must resolve to. Or a reason. */
function canonWantsOf(r){
 var sec=r.sec, nm=r.nm, c;
 if(CANON_NOJOIN[sec])return {why:CANON_NOJOIN[sec]};
 /* A LAW ROW LANDS ON ITS LAW, 6 December. This part joined nothing while
    the graph held no law; engine/lawrec.js put the laws in, and LAWREC's cr
    names the canon row each law was matched to by number and name, so the
    match is the generator's, made once, and not made again here. */
 if(sec==='registers.laws'){
  var lr=(typeof LAWREC!=='undefined'?LAWREC:[]).filter(function(x){return x.cr===r.c;})[0];
  if(!lr)return {why:'canon.json\'s '+nm+' is not the law HARM holds under its number'};
  return {wants:[{key:traceKey('law',lr.c)}]};}
 if(sec==='registers.nodes'){
  c=canonCode(nm,'address');
  if(!c||!BY[+c.code])return {why:'canon.json\'s '+nm+' resolves to no address'};
  var said=String(r.n)===c.code?null:'canon.json numbers it '+r.n+' and NODES holds it at '+c.code;
  return {wants:[{key:traceKey('pattern',c.code), note:said}]};}
 if(sec==='registers.fetters'){
  if(CHARGES.indexOf(nm)<0)return {why:nm+' is not one of the nine fetters'};
  return {wants:[{key:traceKey('pattern','fetter:'+nm)}]};}
 if(sec==='registers.saboteurs'){
  c=canonCode(nm,'saboteur');
  if(!c)return {why:'canon.json\'s '+nm+' has no saboteur code here'};
  return {wants:[{key:traceKey('saboteur',c.nm), note:c.nm===nm?null:'canon.json names it '+nm+' and SAB33 '+c.nm}]};}
 if(sec==='registers.complexes'){
  var ps=r.parts||[];
  if(ps.length!==2)return {why:'compute() pairs two saboteurs, and canon.json makes '+nm+' of '+ps.length};
  var cs=ps.map(function(p){return canonCode(p,'saboteur');});
  if(!cs[0]||!cs[1])return {why:'a member of '+nm+' has no saboteur code here'};
  return {wants:[{type:'complex', pair:canonPair(cs[0].code+'+'+cs[1].code)}]};}
 if(sec==='registers.hyper_complexes'){
  c=canonCode(nm,'structure');
  if(!c)return {why:'canon.json\'s '+nm+' has no structure code here'};
  return {wants:[{type:'hyper_complex', code:c.code, kind:'structure'},{type:'super_complex', code:c.code, kind:'structure'}]};}
 if(sec==='registers.archetypes'||sec==='registers.jungian'){
  c=canonCode(nm,'archetype');
  if(!c)return {why:'canon.json\'s '+nm+' has no archetype code here'};
  return {wants:[{key:traceKey('archetype',c.nm), note:c.nm===nm?null:'canon.json names it '+nm+' and ARCH '+c.nm}]};}
 if(sec==='registers.masks'){
  var bare=String(nm).replace(/ Mask$/,''), m=MASKS.filter(function(x){return x.nm===bare;})[0];
  if(!m&&typeof maskOf==='function'){var mo=maskOf(bare); if(mo&&mo.nm)m=mo;}
  if(!m)return {why:'MASKS holds no mask named '+bare};
  return {wants:[{key:traceKey('mask',m.nm)}]};}
 if(sec==='registers.domains'){
  var ws=(r.parts||[]).map(function(p){var d=canonDomain(p); return d?{key:traceKey('domain',d), note:d===p?null:'canon.json names it '+p+' and DOMAINS '+d}:null;}).filter(Boolean);
  if(!ws.length)return {why:'no domain of '+nm+' is one DOMAINS holds'};
  return {wants:ws};}
 return {why:'no join is written for '+sec};}

var CANON_JOIN=null;
function canonJoins(){
 if(CANON_JOIN)return CANON_JOIN;
 return (CANON_JOIN=CANON_REC.map(function(r){var w=canonWantsOf(r); return {c:r.c, sec:r.sec, nm:r.nm, wants:w.wants||null, why:w.why||null};}));}
function canonJoinWhy(c){
 var j=canonJoins().filter(function(x){return x.c===c;})[0];
 return j?j.why:'is not one of the canon records';}

/* traceFieldAnchorEnsure(g) gives a full somatic record graph the four
   field anchors' known identity, which a full fetter-membership table
   never carries on its own. A separate step from the canon join below,
   so that join's own contract (canon nodes and edges, nothing else)
   stays true; call this first, then traceCanonJoin, as every real
   caller does. Mutates the graph it is handed and nothing else, never
   throws, and answers {ok, added, refused}. A second call adds nothing.
   Does not change the saved layer, the personal reading, or the
   derivation used by sealed days. A partial graph is left alone. */
function traceFieldAnchorEnsure(g){
 var res={ok:false, added:0, refused:[]};
 if(!traceIsGraph(g)){res.why='there is no graph to join'; return res;}
 var ix=traceIx(g);
 if(g.alg===TRACE_ALG&&W.every(function(n){return !!ix.node[traceKey('pattern',String(n.i))];})){
  NODES.forEach(function(n){
   if(n.b!=='Field-Above'&&n.b!=='Field-Below')return;
   var id=String(n.i), key=traceKey('pattern',id);
   if(ix.node[key])return;
   var attrs=tracePatternAttrs(id); attrs.derived=true;
   var a=traceNodeAdd(g,ix,'pattern',id,'known',attrs);
   if(!a.ok)res.refused.push({node:key,why:a.why});
   else if(a.added)res.added++;
  });
 }
 res.ok=true;
 return res;}

/* traceCanonJoin(g) puts every canon record that describes a node of g in
   g, joined to it. It mutates the graph it is handed and nothing else, never
   throws, and answers {ok, records, edges, refused}. A second call adds
   nothing. The graph is sorted again the way traceFromRecord sorts one, so
   one record is still one graph. */
function traceCanonJoin(g){
 var res={ok:false, records:0, edges:0, refused:[]};
 if(!traceIsGraph(g)){res.why='there is no graph to join'; return res;}
 var ix=traceIx(g), codes={};
 var codeAt=function(n,kind){
  var k=n.type+':'+n.id+'|'+kind;
  if(codes[k]===undefined){var r=codeOf(n.id,{kind:kind}); codes[k]=r&&r.ok?r.code:null;}
  return codes[k];};
 var byType={};
 g.nodes.forEach(function(n){(byType[n.type]=byType[n.type]||[]).push(n);});
 canonJoins().forEach(function(j){
  if(!j.wants)return;
  var hits=[];
  j.wants.forEach(function(w){
   if(w.key){if(ix.node[w.key])hits.push({key:w.key, note:w.note||null}); return;}
   (byType[w.type]||[]).forEach(function(n){
    var c=w.pair?codeAt(n,'pair'):codeAt(n,w.kind);
    if(c!==null&&(w.pair?canonPair(c)===w.pair:c===w.code))hits.push({key:traceKey(n.type,n.id), note:null});});});
  if(!hits.length)return;
  var r=traceNodeAdd(g,ix,'canon',j.c,'known',{derived:true, sec:j.sec, nm:j.nm===undefined?null:j.nm});
  if(!r.ok){res.refused.push({node:traceKey('canon',j.c), why:r.why}); return;}
  if(r.added)res.records++;
  hits.forEach(function(h){
   var ft=ix.node[h.key].type, src=TRACE_DERIVED.indexOf(ft)>=0?'inferred':'known';
   var e=traceEdgeAdd(g,ix,h.key,'associated_with',r.key,src,{nocycle:true, attrs:{derived:true,
    why:'canon.json\'s record of this '+ft.replace(/_/g,' ')+(h.note?'. '+h.note:'')+'. A description, not a reading of the person'}});
   if(!e.ok)res.refused.push({edge:h.key+' associated_with '+r.key, why:e.why});
   else if(e.added)res.edges++;});});
 g.nodes.sort(function(a,b){
  var x=traceKey(a.type,a.id), y=traceKey(b.type,b.id); return x<y?-1:x>y?1:0;});
 g.edges.sort(function(a,b){
  var x=a.from+'|'+a.edge+'|'+a.to+'|'+a.src, y=b.from+'|'+b.edge+'|'+b.to+'|'+b.src;
  return x<y?-1:x>y?1:0;});
 res.ok=true;
 return res;}
