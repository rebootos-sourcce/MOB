'use strict';
// Read-only projection; host authorization is a prerequisite, not proven here.
// Never feed this graph output into Journal dialogue or automatic actions.
module.exports=function graphBridge(E,session){
 function project(token,live,request){
  try{
   const q=session.read(token,live);if(!q)return {status:'stale'};
   if(q.a.state!=='raw'||!q.s.graphAllowed||!request||request.authorized!==true||request.record!==q.s.record||
    request.revision!==q.s.revision||request.consentGeneration!==q.s.consentGeneration)return {status:'access_denied'};
   const profile=request.profile;
   if(!profile||profile.id!==q.s.record||request.reading&&request.reading.rec!==profile.id)return {status:'record_mismatch'};
   // Host must provide exact current profile, not a supplied profile from another revision.
   const out=E.avatarGraphProject({authorized:true,profile,reading:request.reading||null,selection:request.selection,engine:E});
   if(!out||typeof out.status!=='string')return {status:'unavailable'};
   return {status:out.status,projection:out,writeAuthority:'none',action:'none'};
  }catch(e){return {status:'unavailable'};}
 }
 return Object.freeze({project});
};
