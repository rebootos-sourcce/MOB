'use strict';
// Existing Avatar Connections reader only. Ownership/open are existing access checks,
// not a new graph-consent decision. No Journal data, storage writes or action.
function createGraphReader(host,project){
 return function(selection){
  const before=host.read();
  if(!before||!before.authorized||!before.open||!before.profile||!before.profile.id||
   typeof before.snapshot!=='string')return {status:'access_denied'};
  let result;
  try{result=project({authorized:true,profile:before.profile,reading:before.reading||null,
   selection,engine:before.engine,limit:6});}catch(e){return {status:'unavailable'};}
  const after=host.read();
  if(!after||!after.authorized||!after.open||after.profile!==before.profile||
   after.snapshot!==before.snapshot)return {status:'stale'};
  if(!result||typeof result.status!=='string')return {status:'unavailable'};
  return {status:result.status,projection:result,writeAuthority:'none',action:'none'};
 };
}
const binding=`function avArchGraphHost(){
 return {read:function(){
  if(!avOwn()||showOnly()||!AV.graphOpen||!CURP)return null;
  var p=CURP, snapshot;
  try{snapshot=JSON.stringify(p);if(!snapshot||snapshot.length>200000)return null;}catch(e){return null;}
  var rd=null;try{rd=readSeenOf(p);}catch(e){return null;}
  var engine={traceFromRecord:traceFromRecord,traceNeighbors:traceNeighbors};
  if(typeof practiceTraceIntents==='function')engine.practiceTraceIntents=practiceTraceIntents;
  return {authorized:avOwn()&&!showOnly(),open:!!AV.graphOpen,profile:p,reading:rd,engine:engine,snapshot:snapshot};
 }};
}`;
module.exports={createGraphReader,binding};
