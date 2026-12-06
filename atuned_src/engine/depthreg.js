/* ============================================================
   THE DEPTH REGISTRY, LOOKED UP BY IDENTITY. 6 December. The records are
   RECDEPTH (engine/data/recdepth.js, the Fetters and named Saboteurs, when
   that layer is in the build) and RECDEPTH_SCOPED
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

   NOTHING READS THIS YET. No renderer, no reading and no number calls it.
   It is not joined into the trace graph: a draft node beside the canon and
   law nodes (engine/canonrec.js, engine/lawrec.js) would be read by every
   consumer of the graph, Insight included, and whether an unapproved draft
   may reach a reading at all is the owner's call, not this file's.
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
function depthRegHas(key){
 return typeof key==='string'&&depthRegTables().some(function(x){return DR_OWN(x.t,key);});}
/* a record by its key, a copy, with where it came from and whether it is a
   draft beside it, or null. The first table holding the key answers; a key
   in two is refused by the gate before it ever ships. */
function depthRegOf(key){
 if(!depthRegHas(key))return null;
 var x=depthRegTables().filter(function(x){return DR_OWN(x.t,key);})[0], r=x.t[key];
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
