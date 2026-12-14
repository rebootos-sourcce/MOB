'use strict';
// P01 host-boundary candidate. This is NOT a browser lock or a replacement
// for pSave/pPersist. Host must serialize ALL writers, including other tabs,
// and provide a fresh durable read and a single existing-writer transaction.
function guardedSave(H,req){
 const no=reason=>({ok:false,reason});
 if(!req||!req.profileId||typeof req.expectedBytes!=='string'||!req.candidate)return no('invalid_request');
 try{
  if(typeof H.withExclusiveWriter!=='function')return no('exclusive_writer_unavailable');
  return H.withExclusiveWriter(lease=>{
   if(!lease||lease.exclusive!==true)return no('exclusive_writer_unavailable');
   const old=H.readCurrent(lease);
   if(!old||old.profileId!==req.profileId||old.bytes!==req.expectedBytes||old.own!==true)return no('stale_or_unauthorized');
   const v=H.validate(req.candidate);
   if(!v||!v.ok||v.profile.id!==req.profileId)return no('profile_refused');
   const r=H.saveThroughExistingWriter(lease,v.profile);
   const after=H.readCurrent(lease);
   if(!r||r.ok!==true)return no(after&&after.bytes===old.bytes?'save_refused':'reconcile_required');
   if(!after||after.profileId!==req.profileId||after.own!==true||after.bytes!==r.bytes||!H.verifyCandidate(after,v.profile))return no('reconcile_required');
   return {ok:true,status:'verified_local_save',bytes:after.bytes};
  })||no('exclusive_writer_unavailable');
 }catch(_){return no('reconcile_required');}
}
function persistenceTests(){
 let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++};
 const fixture=()=>{let bytes='old',writes=0;const req={profileId:'p',expectedBytes:'old',candidate:{id:'p',trace:{edges:[1]}}};const H={withExclusiveWriter:f=>f({exclusive:true}),readCurrent:()=>({profileId:'p',bytes,own:true}),validate:x=>({ok:true,profile:x}),saveThroughExistingWriter:(l,x)=>{writes++;bytes=JSON.stringify(x);return {ok:true,bytes}},verifyCandidate:(a,p)=>a.bytes===JSON.stringify(p)};return {H,req,writes:()=>writes,set:x=>bytes=x}};
 let f=fixture();ck(guardedSave(f.H,f.req).ok&&f.writes()===1,'verified save');
 f=fixture();delete f.H.withExclusiveWriter;ck(!guardedSave(f.H,f.req).ok&&f.writes()===0,'no lock');
 f=fixture();f.H.withExclusiveWriter=g=>g({exclusive:false});ck(!guardedSave(f.H,f.req).ok&&f.writes()===0,'not exclusive');
 f=fixture();f.set('other tab');ck(guardedSave(f.H,f.req).reason==='stale_or_unauthorized'&&f.writes()===0,'stale disk');
 f=fixture();f.req.profileId='other';ck(!guardedSave(f.H,f.req).ok&&f.writes()===0,'profile');
 f=fixture();f.H.validate=()=>({ok:false});ck(!guardedSave(f.H,f.req).ok&&f.writes()===0,'invalid');
 f=fixture();f.H.saveThroughExistingWriter=()=>({ok:false});ck(guardedSave(f.H,f.req).reason==='save_refused','unchanged failure');
 f=fixture();f.H.saveThroughExistingWriter=()=>{f.set('corrupt');return {ok:false}};ck(guardedSave(f.H,f.req).reason==='reconcile_required','ambiguous failure');
 f=fixture();f.H.verifyCandidate=()=>false;ck(guardedSave(f.H,f.req).reason==='reconcile_required','wrong candidate');
 f=fixture();f.H.saveThroughExistingWriter=()=>{throw Error('unknown')};ck(guardedSave(f.H,f.req).reason==='reconcile_required','exception');
 return {passed:n,failed:0};
}
module.exports={guardedSave,persistenceTests};
if(require.main===module)console.log(persistenceTests());
