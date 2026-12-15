'use strict';
// Host-owned action ticket for structured behavior rituals. Stages only;
// canonical practiceDo/validateProfile own mutation/validation, host owns save.
// Do not apply to a release protocol or to a different session/profile.
function issuePracticeAction(H,E,request){
 const no=reason=>({ok:false,reason,writeAuthority:'NONE'});
 const json=x=>JSON.stringify(x),copy=x=>JSON.parse(json(x));
 try{
  const s=H.snapshot();
  if(!s||s.own!==true||s.saved!==true||!s.profile||!s.profile.id||
    s.session==null||!Number.isSafeInteger(s.revision)||!request||
    request.profileId!==s.profile.id||request.revision!==s.revision)return no('snapshot_mismatch');
  const checked=E.validateProfile(s.profile,{stored:true});
  if(!checked.ok)return no('invalid_record');
  const P=checked.profile.practice,r=P.rituals.find(x=>x.id===request.ritualId);
  if(!r||!r.active)return no('inactive_ritual');
  const e=P.practice_events.find(x=>x.id===request.eventId);
  const versions=P.protocols.filter(x=>x.id===r.protocol_id).sort((a,b)=>b.version-a.version);
  const p=request.action==='start'?versions.find(x=>x.status==='accepted'):
   e&&versions.find(x=>x.version===e.protocol_version);
  if(!p||p.status!=='accepted'||p.class!=='behavior'||p.version!==request.protocolVersion)return no('protocol_mismatch');
  if(typeof request.eventId!=='string'||!request.eventId)return no('event_required');
  if(request.action==='start'){
   if(e||P.practice_events.some(x=>x.ritual_id===r.id&&['started','interrupted'].includes(x.status)))return no('event_in_progress');
  }else if(!e||e.ritual_id!==r.id||e.protocol_id!==p.id||e.status!==request.expectedStatus)return no('event_mismatch');
  const allowed={start:['none'],interrupt:['started'],resume:['interrupted'],complete:['started'],report:['completed']};
  const status=e?e.status:'none';
  if(!allowed[request.action]||!allowed[request.action].includes(status))return no('action_refused');
  if(request.action==='report'){
   if(!['unchanged','positive','negative'].includes(request.effect)||typeof request.evidenceId!=='string'||!request.evidenceId||
    P.evidence.some(x=>x.id===request.evidenceId)||e.evidence_ids.some(id=>P.evidence.some(x=>x.id===id&&x.metric==='self-reported practice effect')))return no('report_refused');
  }
  if(request.action==='interrupt'&&(!Number.isSafeInteger(request.stepsCompleted)||request.stepsCompleted<e.execution.steps_completed||request.stepsCompleted>=e.execution.steps_expected))return no('invalid_step_count');
  if(request.action==='complete'&&request.stepsCompleted!==e.execution.steps_expected)return no('incomplete_steps');
  const payload=json(request),base=json(s.profile),session=s.session,revision=s.revision,id=s.profile.id;let used=false,busy=false;
  const current=c=>c&&c.own===true&&c.saved===true&&c.session===session&&c.revision===revision&&c.profile?.id===id&&json(c.profile)===base;
  return {ok:true,status:'display_action',request:copy(request),accept(gesture,now){
   if(used||busy)return no('ticket_consumed');
   busy=true;
   try{
    const c=H.snapshot();
    if(!current(c))return no('stale_snapshot');
    if(H.confirmDisplayed(gesture,{profileId:id,session,revision,payload})!==true)return no('gesture_required');
    used=true;
    if(!current(H.snapshot()))return no('stale_snapshot');
    const q=JSON.parse(payload),stable=JSON.parse(base);let Q=stable.practice;
    const go=(action,args)=>{const x=E.practiceDo(Q,action,args,now);if(!x.ok)throw Error('practice_refused');Q=x.P;};
    if(q.action==='start'){
     go('event_schedule',{id:q.eventId,ritual_id:q.ritualId,scheduled_at:now});
     go('event_move',{id:q.eventId,to:'available'});go('event_move',{id:q.eventId,to:'started'});
    }else if(q.action==='interrupt')go('event_move',{id:q.eventId,to:'interrupted',steps_completed:q.stepsCompleted});
    else if(q.action==='resume')go('event_move',{id:q.eventId,to:'started'});
    else if(q.action==='complete')go('event_move',{id:q.eventId,to:'completed',steps_completed:q.stepsCompleted});
    else go('evidence_record',{id:q.evidenceId,source:'user',type:q.effect==='negative'?'negative':'behavioral',dimension:'effect',
     metric:'self-reported practice effect',notes:{unchanged:'No change reported',positive:'Positive change reported',negative:'Negative change reported'}[q.effect],
     protocol_id:p.id,ritual_id:r.id,practice_event_id:q.eventId});
    const v=E.validateProfile({...stable,practice:Q});
    if(!v.ok)return no('invalid_candidate');
    if(!current(H.snapshot()))return no('stale_snapshot');
    return {ok:true,status:'candidate_only',profile:v.profile,expectedRevision:revision,writeAuthority:'NONE'};
   }catch(_){return no('engine_refused');}finally{busy=false;}
  }};
 }catch(_){return no('ticket_refused');}
}
module.exports={issuePracticeAction};
