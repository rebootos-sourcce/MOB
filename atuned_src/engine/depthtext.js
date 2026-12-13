/* ============================================================
   THE DEPTH RECORDS' TEXT, ENGINE ONLY. 6 December. Left out of the app with
   the two tables it reads (APP_OMIT, atuned_src/BUILD.sh): BUILD.sh refuses
   any app module that names a name this file declares, so the app can never
   call into a table it does not carry. engine.js carries all three, for
   tools/records.js, tests/recdepth.js and tests/scoped-depth.js.

   A DRAFT SAYS IT IS A DRAFT, ON EVERY ANSWER. depthRegOf returns approved
   false and draft true unless the record carries reviewState owner-approved,
   approvedBy and approvedOn, the same three tools/records.js judgeDepth asks
   for. These three are the voice gate's declared routes for both tables
   (check.py, NOT_COPY_ROUTES).
   ============================================================ */
var DT_OWN=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};
/* the depth tables this build carries, in the order a key is looked for */
function depthRegTables(){
 var t=[];
 if(typeof RECDEPTH!=='undefined'&&RECDEPTH)t.push({nm:'RECDEPTH',t:RECDEPTH});
 if(typeof RECDEPTH_SCOPED!=='undefined'&&RECDEPTH_SCOPED)t.push({nm:'RECDEPTH_SCOPED',t:RECDEPTH_SCOPED});
 return t;}
/* every key carried by more than one table. Each is two truths about one
   record, and tools/records.js --gate fails on any. */
function depthRegCollide(){
 var seen={}, out=[];
 depthRegTables().forEach(function(x){Object.keys(x.t).forEach(function(k){
  if(DT_OWN(seen,k)&&out.indexOf(k)<0)out.push(k); seen[k]=1;});});
 return out;}
/* a record by its key, a copy, with where it came from and whether it is a
   draft beside it, or null. The first table holding the key answers; a key
   in two is refused by the gate before it ever ships. */
function depthRegOf(key){
 if(typeof key!=='string')return null;
 var x=depthRegTables().filter(function(x){return DT_OWN(x.t,key);})[0];
 if(!x)return null;
 var r=x.t[key];
 var approved=r.ownerApproved===true&&r.reviewState==='owner-approved'&&!!r.approvedBy&&!!r.approvedOn;
 return {key:key, table:x.nm, nm:typeof r.nm==='string'?r.nm:null,
  reviewState:r.reviewState, approved:approved, draft:!approved,
  rec:JSON.parse(JSON.stringify(r))};}
