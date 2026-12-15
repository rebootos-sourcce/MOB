'use strict';
// R046 isolated consumer candidates. No host mutation, new store, graph engine,
// or automatic action. Manager review and named UI scope required before wiring.
function currentPattern(engine,profile,address,authorized){
 if(authorized!==true||!Number.isSafeInteger(address)||address<0)return null;
 const p=engine.AVATAR_GRAPH.project({authorized:true,profile,engine,selection:{kind:'pattern',id:address}});
 if(!['ready','partial','no_evidence'].includes(p.status))return null;
 const n=p.nodes.find(x=>x.key==='pattern:'+address);
 if(!n||p.graph.refused||p.graph.flagged)return null;
 return Object.freeze({address,status:n.status,mayOfferRelease:n.status==='confirmed'});
}
function structuredRituals(engine,profile,authorized){
 if(authorized!==true||!profile||!profile.id)return null;
 const checked=engine.validateProfile(profile,{stored:true});
 if(!checked.ok)return null;
 const P=checked.profile.practice;
 if(!P)return [];
 return P.rituals.filter(r=>r.active).map(r=>{
  const versions=P.protocols.filter(p=>p.id===r.protocol_id).sort((a,b)=>b.version-a.version);
  const p=versions.find(x=>x.status==='accepted');
  if(!p)return null;
  const pending=versions[0].status==='proposed'?versions[0].version:null;
  const steps=p.steps.step_ids.map(id=>P.protocol_steps.find(s=>s.id===id&&s.protocol_id===p.id));
  if(steps.some(s=>!s))return null;
  const events=P.practice_events.filter(e=>e.ritual_id===r.id);
  return Object.freeze({id:r.id,title:r.title,protocolId:p.id,protocolVersion:p.version,
   pendingVersion:pending,stepCount:steps.length,steps:steps.map(s=>({id:s.id,type:s.type,instruction:s.instruction})),
   events:events.map(e=>({id:e.id,status:e.status,protocolVersion:e.protocol_version,
    stepsExpected:e.execution.steps_expected,stepsCompleted:e.execution.steps_completed,
    evidenceIds:e.evidence_ids.slice()})),
   completed:events.filter(e=>e.status==='completed').length,
   evidenceCount:P.evidence.filter(e=>e.ritual_id===r.id).length});
 }).filter(Boolean);
}
module.exports={currentPattern,structuredRituals};
