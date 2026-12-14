'use strict';
// Candidate only: host must bind each action to explicit gesture and current
// authorized snapshot, then persist via existing validated writer.
function becoming(req,E,preflight){
 const no=reason=>({ok:false,reason});
 if(!req||req.objective!=='becoming'||!req.goal||!req.behavior||!req.protocol)return no('objective_required');
 const gate=preflight(req,E);if(!gate.ok)return no(gate.reason);
 if(req.explicitGoal!==true||typeof req.goal.title!=='string'||!req.goal.title.trim())return no('user_goal_required');
 if(req.explicitBehavior!==true||typeof req.behavior.behavior!=='string'||!req.behavior.behavior.trim())return no('user_behavior_required');
 if([req.goal.id,req.behavior.id,req.protocol.id].some(x=>typeof x!=='string'||!x))return no('explicit_ids_required');
 try{
  let P=req.profile.practice;
  const go=(act,a)=>{const r=E.practiceDo(P,act,a,req.now);if(!r.ok)throw Error(r.errs);P=r.P;};
  go('goal_create',{id:req.goal.id,title:req.goal.title});
  go('behavior_define',{id:req.behavior.id,goal_id:req.goal.id,behavior:req.behavior.behavior});
  go('protocol_add',{id:req.protocol.id,class:'behavior',objective_id:req.behavior.id,target_patterns:['addr:'+req.patternId],steps:[{type:'real_world_action',instruction:req.behavior.behavior}],generated_by:{system:'v2-becoming',model_version:'0'}});
  const v=E.validateProfile({...req.profile,practice:P});if(!v.ok)return no('profile_refused');
  return {ok:true,status:'proposed',profile:v.profile,writeAuthority:'NONE'};
 }catch(_){return no('engine_refused');}
}
function reviseAfterMiss(P,req,E){
 const no=reason=>({ok:false,reason});
 if(!req||req.explicit!==true)return no('selection_required');
 try{
  const m=E.practiceMissRead(P,req.ritualId),inv=E.practiceInvestigate(req.classification);
  if(!m||m.stage!=='investigate'||!inv.ok||!inv.proposals.some(x=>x.adaptation===req.adaptation)||req.adaptation!=='shorten')return no('unoffered_or_unsupported');
  const r=P.rituals.find(x=>x.id===req.ritualId);
  const latest=P.protocols.filter(x=>x.id===r.protocol_id).sort((a,b)=>b.version-a.version)[0];
  if(!latest||latest.status!=='accepted'||latest.version!==req.expectedVersion)return no('stale_protocol');
  const old=P.protocol_steps.filter(x=>latest.steps.step_ids.includes(x.id));
  // Narrow scope: plain one-step timer, no other step mechanics to discard.
  if(old.length!==1||old[0].type!=='timer'||old[0].practice||old[0].condition||old[0].completion_rule||old[0].evidence_rule||old[0].quantity?.value!=null)return no('complex_step_unsupported');
  const d=old[0].duration;
  if(!d||d.unit!==req.unit||!Number.isFinite(d.value)||!Number.isFinite(req.duration)||req.duration<=0||req.duration>=d.value)return no('shorter_duration_required');
  const x=E.practiceDo(P,'protocol_revise',{id:latest.id,reason:'modify',set:{steps:[{type:old[0].type,instruction:old[0].instruction,duration:{value:req.duration,unit:d.unit}}]},generated_by:{system:'v2-becoming',model_version:'0'}},req.now);
  if(!x.ok)return no('engine_refused');
  return {ok:true,status:'proposed',practice:x.P,writeAuthority:'NONE'};
 }catch(_){return no('engine_refused');}
}
function acceptRevision(P,req,E){
 const no=reason=>({ok:false,reason});
 if(!req||req.explicit!==true)return no('selection_required');
 const r=P.rituals.find(x=>x.id===req.ritualId),p=r&&P.protocols.filter(x=>x.id===r.protocol_id).sort((a,b)=>b.version-a.version)[0];
 if(!p||p.status!=='proposed'||p.version!==req.version||p.generated_by?.system!=='v2-becoming')return no('stale_proposal');
 const inv=E.practiceInvestigate(req.classification),m=E.practiceMissRead(P,req.ritualId);
 if(!m||m.stage!=='investigate'||!inv.ok||!inv.proposals.some(x=>x.adaptation===req.adaptation)||req.adaptation!=='shorten')return no('stale_or_unoffered');
 // Host must bind accepted version and adaptation context to the actual
 // proposal it displayed. Commit both transitions together or neither.
 const a=E.practiceDo(P,'protocol_accept',{id:p.id},req.now);if(!a.ok)return no('engine_refused');
 const b=E.practiceDo(a.P,'adapt',{ritual_id:r.id,classification:req.classification,adaptation:req.adaptation},req.now);
 if(!b.ok)return no('engine_refused');
 return {ok:true,status:'candidate_only',practice:b.P,writeAuthority:'NONE'};
}
function tests(E,pf){
 const t='2026-12-14T12:00:00.000Z';let p=E.blankProfile('test');p.id='p1';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];p=E.validateProfile(p).profile;
 const req={profile:p,activeProfileId:p.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:46,objective:'becoming',explicitGoal:true,explicitBehavior:true,goal:{id:'g1',title:'Speak for myself'},behavior:{id:'b1',behavior:'State one need clearly'},protocol:{id:'p1'},now:t};
 let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++},before=JSON.stringify(p);
 ck(!becoming({...req,explicitGoal:false},E,pf).ok,'no invented goal');
 ck(!becoming({...req,explicitBehavior:false},E,pf).ok,'no invented behavior');
 ck(!becoming({...req,authorized:false},E,pf).ok,'authorization');
 const a=becoming(req,E,pf);ck(a.ok,'becoming proposed');let P=a.profile.practice;
 ck(P.protocols[0].status==='proposed'&&P.protocols[0].objective_id==='b1','objective linked');
 ck(P.rituals.length===0&&P.practice_events.length===0,'no automatic schedule');
 ck(JSON.stringify(p)===before,'pure candidate');
 ck(!E.practiceDo(P,'ritual_create',{id:'r1',protocol_id:'p1',title:'Practice'},t).ok,'unaccepted protocol');
 const go=(act,args,at=t)=>{const r=E.practiceDo(P,act,args,at);if(!r.ok)throw Error(act+JSON.stringify(r.errs));P=r.P};
 go('protocol_accept',{id:'p1'});go('ritual_create',{id:'r1',protocol_id:'p1',title:'Practice'});
 go('event_schedule',{id:'e1',ritual_id:'r1',scheduled_at:t});go('event_move',{id:'e1',to:'available'});go('event_move',{id:'e1',to:'started'});go('event_move',{id:'e1',to:'completed'});
 ck(P.evidence.length===0&&P.outcomes.length===0,'completion separate');
 go('evidence_record',{id:'feedback',source:'user',type:'behavioral',dimension:'effect',metric:'needs stated',before:0,after:1,unit:'times',practice_event_id:'e1'});
 ck(P.evidence.length===1&&P.outcomes.length===0,'reported effect only');
 const g=E.traceFromRecord({...p,practice:P},E.practiceTraceIntents(P));ck(g.refused.length===0,'canonical graph');
 go('protocol_add',{id:'timed',class:'behavior',target_patterns:['addr:46'],steps:[{type:'timer',instruction:'Practice speaking',duration:{value:2,unit:'min'}}],generated_by:{system:'test',model_version:'0'}});go('protocol_accept',{id:'timed'});go('ritual_create',{id:'rt',protocol_id:'timed',title:'Timed practice'});
 for(let i=1;i<=3;i++){let at='2026-12-0'+i+'T12:00:00.000Z';go('event_schedule',{id:'mt'+i,ritual_id:'rt',scheduled_at:at},at);go('event_move',{id:'mt'+i,to:'missed'},t)}
 const r={explicit:true,ritualId:'rt',classification:'too_long',adaptation:'shorten',expectedVersion:1,duration:1,unit:'min',now:t};
 ck(!reviseAfterMiss(P,{...r,explicit:false},E).ok,'no choice');
 ck(!reviseAfterMiss(P,{...r,duration:3},E).ok,'not shorter');
 ck(!reviseAfterMiss(P,{...r,expectedVersion:2},E).ok,'stale version');
 const rev=reviseAfterMiss(P,r,E);if(!rev.ok)throw Error('revision '+rev.reason+' '+JSON.stringify(P.protocol_steps.filter(x=>x.protocol_id==='timed')));ck(rev.ok,'revision proposed');
 const v=rev.practice.protocols.filter(x=>x.id==='timed');ck(v[0].status==='accepted'&&v[1].status==='proposed','old retained');
 ck(!acceptRevision(rev.practice,{...r,version:2,explicit:false},E).ok,'separate consent');
 const acc=acceptRevision(rev.practice,{...r,version:2},E);ck(acc.ok,'accepted version and adaptation');
 ck(acc.practice.protocols.filter(x=>x.id==='timed')[1].status==='accepted','new accepted');
 ck(!acceptRevision(acc.practice,{...r,version:2},E).ok,'repeat refused');
 return {passed:n,failed:0};
}
module.exports={becoming,reviseAfterMiss,acceptRevision,tests};
if(require.main===module){const fs=require('node:fs'),m={exports:{}};new Function('module','exports',fs.readFileSync(process.env.ENGINE||'engine.js','utf8')+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,practiceMissRead,practiceInvestigate});')(m,m.exports);console.log(tests(m.exports,require('./preflight.cjs').preflight));}
