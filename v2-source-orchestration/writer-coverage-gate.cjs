'use strict';
// Design candidate only. Every producer of a profile write must use one
// host-owned exclusive transaction; no independent localStorage writer.
// Existing sync and pagehide remain blockers until migrated and tested.
function writerPlan(entries,capability){
 const required=['save','snapshot','debounce','import','sync_pull','profile_create_delete','pagehide','rollback'];
 if(!capability||capability.exclusive!==true||capability.revision!==true||capability.readback!==true)return {ok:false,reason:'missing_transaction_capability'};
 if(!Array.isArray(entries))return {ok:false,reason:'writer_map_required'};
 const missing=required.filter(k=>entries.filter(x=>x.kind===k&&x.shared===true&&x.verified===true).length!==1);
 if(missing.length)return {ok:false,reason:'writer_coverage_incomplete',missing};
 if(entries.some(x=>x.shared!==true||x.verified!==true))return {ok:false,reason:'bypass_or_unverified_writer'};
 return {ok:true,status:'candidate_ready_for_browser_gate',writeAuthority:'NONE'};
}
function tests(){
 const kinds=['save','snapshot','debounce','import','sync_pull','profile_create_delete','pagehide','rollback'],all=kinds.map(kind=>({kind,shared:true,verified:true})),cap={exclusive:true,revision:true,readback:true};
 let n=0;const ck=(v,s)=>{if(!v)throw Error(s);n++};
 ck(writerPlan(all,cap).ok,'complete map');
 for(const kind of kinds)ck(!writerPlan(all.filter(x=>x.kind!==kind),cap).ok,'missing '+kind);
 ck(!writerPlan([...all,{kind:'unknown',shared:false,verified:true}],cap).ok,'bypass');
 ck(!writerPlan([...all,all[0]],cap).ok,'duplicate');
 ck(!writerPlan(all,{...cap,exclusive:false}).ok,'no exclusivity');
 ck(!writerPlan(all,{...cap,revision:false}).ok,'no revision');
 ck(!writerPlan(all,{...cap,readback:false}).ok,'no readback');
 return {passed:n,failed:0};
}
module.exports={writerPlan,tests};
if(require.main===module)console.log(tests());
