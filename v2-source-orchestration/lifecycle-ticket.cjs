'use strict';
// Candidate-only lifecycle. Trusted host issues one displayed-action ticket at a
// time and owns actual atomic persistence; no ticket is a model authorization.
function ticket(H,req,D,action,args){
 const no=reason=>({ok:false,reason,writeAuthority:'NONE'});
 const copy=x=>JSON.parse(JSON.stringify(x));
 try{
 const s=H.snapshot();if(!s||s.own!==true||!s.profile||s.profile.id!==req.activeProfileId||s.session==null||!Number.isSafeInteger(s.revision)||JSON.stringify(s.profile)!==JSON.stringify(req.profile))return no('snapshot_mismatch');
 const gate=D.consumerGate(s.profile,req.patternId,D.patched,D.avatar,D.preflight,req);if(!gate.ok||gate.status!=='eligible_for_proposal')return no(gate.reason||'clarification_required');
 const P=s.profile.practice,scope='addr:'+req.patternId;
 const protocols=P.protocols,find=id=>protocols.filter(p=>p.id===id).sort((a,b)=>b.version-a.version)[0],rit=id=>P.rituals.find(r=>r.id===id),event=id=>P.practice_events.find(e=>e.id===id),match=p=>p&&p.class===(req.objective==='becoming'?'behavior':'release')&&p.target_patterns?.pattern_ids?.length===1&&p.target_patterns.pattern_ids[0]===scope;
 let p,ev,r;
 if(action==='protocol_accept'){p=find(args.id);if(!match(p)||p.status!=='proposed')return no('protocol_mismatch');}
 else if(action==='ritual_create'){p=find(args.protocol_id);if(!match(p)||p.status!=='accepted')return no('protocol_mismatch');}
 else if(action==='event_schedule'){r=rit(args.ritual_id);if(!r||!match(find(r.protocol_id)))return no('ritual_mismatch');}
 else if(action==='event_move'||action==='evidence_record'){ev=event(action==='event_move'?args.id:args.practice_event_id);r=ev&&rit(ev.ritual_id);if(!r||!match(find(r.protocol_id)))return no('event_mismatch');
 if(action==='evidence_record'&&ev.status!=='completed')return no('practice_not_completed');
 if(action==='evidence_record'&&(args.source!=='user'||args.type!=='behavioral'||!['effect'].includes(args.dimension)||!Number.isFinite(args.before)||!Number.isFinite(args.after)))return no('user_feedback_required');}
 else return no('unsupported_action');
 const profile=s.profile.id,session=s.session,revision=s.revision,base=JSON.stringify(s.profile),payload=JSON.stringify(args);let used=false;
 return {ok:true,status:'display_action',action,args:copy(args),accept(gesture,now){
 try{if(used)return no('ticket_consumed');const c=H.snapshot();if(!c||c.own!==true||c.session!==session||c.revision!==revision||c.profile?.id!==profile||JSON.stringify(c.profile)!==base)return no('stale_snapshot');
 if(!H.confirmDisplayed(gesture,{profile,session,revision,action,payload}))return no('selection_required');
 const result=D.E.practiceDo(c.profile.practice,action,JSON.parse(payload),now);if(!result.ok)return no('engine_refused');
 const v=D.E.validateProfile({...c.profile,practice:result.P});if(!v.ok)return no('profile_refused');
 used=true;return {ok:true,status:'candidate_only',profile:v.profile,writeAuthority:'NONE'};
 }catch(_){return no('candidate_refused');}}};
 }catch(_){return no('ticket_refused');}
}
function tests(D){
 const E=D.E,t='2026-12-14T12:00:00.000Z',valid=p=>{const v=E.validateProfile(p);if(!v.ok)throw Error(JSON.stringify(v.errs));return v.profile};
 let p=E.blankProfile('fixture');p.id='life';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];p=valid(p);
 const req=()=>({profile:p,activeProfileId:p.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:46,objective:'becoming',explicitGoal:true,explicitBehavior:true,goal:{id:'g1',title:'Speak clearly'},behavior:{id:'b1',behavior:'State one need'},protocol:{id:'pr'},now:t});
 let s={own:true,profile:p,session:{},revision:0},n=0;const ck=(x,m)=>{if(!x)throw Error(m);n++},H={snapshot:()=>s,confirmDisplayed:(g,d)=>g==='yes'&&typeof d.payload==='string'},issue=(a,b,r=req())=>ticket(H,r,D,a,b);
 const proposal=D.orchestrate(req(),D);ck(proposal.ok&&proposal.status==='becoming_proposal','join proposal');p=proposal.candidate.profile;s={...s,profile:p,revision:1};ck(p.practice.rituals.length===0,'no auto ritual');ck(!issue('ritual_create',{id:'r',protocol_id:'pr',title:'Practice'}).ok,'unaccepted');ck(!issue('protocol_accept',{id:'other'}).ok,'other protocol');
 const accept=issue('protocol_accept',{id:'pr'});ck(accept.ok,'display');ck(!accept.accept('no',t).ok,'no gesture');accept.args.id='other';const a=accept.accept('yes',t);ck(a.ok&&a.profile.practice.protocols[0].status==='accepted','immutable acceptance');ck(!accept.accept('yes',t).ok,'replay');ck(p.practice.protocols[0].status==='proposed','original unchanged');
 const commit=v=>{p=v.profile;s={...s,profile:p,revision:s.revision+1};};commit(a);
 const stale=issue('ritual_create',{id:'r',protocol_id:'pr',title:'Practice'});s.revision++;ck(!stale.accept('yes',t).ok,'stale revision');
 const go=(a,b)=>{const x=issue(a,b);if(!x.ok)throw Error(a+':'+x.reason);const v=x.accept('yes',t);if(!v.ok)throw Error(a+':'+v.reason);ck(v.writeAuthority==='NONE','candidate only '+a);commit(v);};
 go('ritual_create',{id:'r',protocol_id:'pr',title:'Practice'});ck(p.practice.practice_events.length===0,'no auto schedule');go('event_schedule',{id:'e',ritual_id:'r',scheduled_at:t});ck(!issue('evidence_record',{id:'early',source:'user',type:'behavioral',dimension:'effect',metric:'needs stated',before:0,after:0,unit:'times',practice_event_id:'e'}).ok,'not yet completed');go('event_move',{id:'e',to:'available'});go('event_move',{id:'e',to:'started'});go('event_move',{id:'e',to:'completed'});ck(p.practice.evidence.length===0&&p.practice.outcomes.length===0,'completion is not evidence');
 const feedback={id:'f',source:'user',type:'behavioral',dimension:'effect',metric:'needs stated',before:1,after:1,unit:'times',practice_event_id:'e'};
 ck(!issue('evidence_record',{...feedback,source:'model'}).ok,'no inferred feedback');ck(!issue('evidence_record',{...feedback,practice_event_id:'other'}).ok,'wrong event');go('evidence_record',feedback);ck(p.practice.evidence.length===1&&p.practice.outcomes.length===0,'no change report, not outcome');
 ck(!issue('outcome_record',{}).ok,'no automatic outcome');const dup=issue('event_move',{id:'e',to:'completed'});ck(!dup.ok||!dup.accept('yes',t).ok,'duplicate completion');
 const g=E.traceFromRecord(p,E.practiceTraceIntents(p.practice));ck(g.refused.length===0,'canonical graph');ck(g.edges.some(e=>e.from==='practice_event:e'&&e.to==='evidence:f'),'feedback event link');ck(!g.edges.some(e=>e.from==='evidence:f'&&e.to==='pattern:46'&&e.edge==='supports'),'no invented belief proof');
 return {passed:n,failed:0};
}
module.exports={ticket,tests};
