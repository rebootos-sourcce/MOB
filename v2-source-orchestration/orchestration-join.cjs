'use strict';
// Host-free read/candidate join; never saves or authorizes a gesture.
function orchestrate(req,D){
 const no=reason=>({ok:false,reason,writeAuthority:'NONE'});
 if(!req||!['release','becoming'].includes(req.objective))return no('objective_required');
 try{
 const gate=D.consumerGate(req.profile,req.patternId,D.patched,D.avatar,D.preflight,req);
 if(!gate.ok)return no(gate.reason);
 if(gate.status==='clarification_required')return {ok:true,status:'clarification_required',next:null,writeAuthority:'NONE'};
 if(gate.status!=='eligible_for_proposal')return no('ineligible');
 const v=req.objective==='release'?D.releaseHandoff(req,D.E,D.preflight,req.channels,req.protocolId,req.mode):D.becoming(req,D.E,D.preflight);
 if(!v.ok)return no(v.reason);
 return {ok:true,status:req.objective==='release'?'release_preview':'becoming_proposal',candidate:v,writeAuthority:'NONE'};
 }catch(_){return no('candidate_unavailable');}
}
function tests(D){
 const E=D.E,t='2026-12-14T12:00:00.000Z',valid=p=>{const v=E.validateProfile(p);if(!v.ok)throw Error(JSON.stringify(v.errs));return v.profile};
 let p=E.blankProfile('fixture');p.id='join-fixture';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];p=valid(p);
 const r={profile:p,activeProfileId:p.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:46,objective:'becoming',explicitGoal:true,explicitBehavior:true,goal:{id:'g1',title:'Speak clearly'},behavior:{id:'b1',behavior:'State one need'},protocol:{id:'b1'},now:t};
 let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++},call=(q=r,d=D)=>orchestrate(q,d),before=JSON.stringify(p);
 const b=call();ck(b.ok&&b.status==='becoming_proposal','becoming');ck(b.candidate.profile.practice.protocols[0].status==='proposed','not accepted');ck(b.candidate.profile.practice.rituals.length===0,'no schedule');ck(JSON.stringify(p)===before,'no mutation');ck(b.writeAuthority==='NONE','no authority');ck(!call({...r,explicitGoal:false}).ok,'no invented goal');ck(!call({...r,authorized:false}).ok,'auth');ck(!call({...r,activeProfileId:'other'}).ok,'profile');ck(!call({...r,saved:false}).ok,'saved');ck(!call({...r,objective:'other'}).ok,'branch');
 let P=p.practice;for(const [a,args] of [['protocol_add',{id:'rel',class:'release',target_patterns:['addr:46'],steps:[{type:'release',instruction:'Practice'}],generated_by:{system:'test',model_version:'0'}}],['protocol_accept',{id:'rel'}]]){const z=E.practiceDo(P,a,args,t);if(!z.ok)throw Error(JSON.stringify(z.errs));P=z.P;}
 const q=valid({...p,practice:P}),rr={...r,profile:q,objective:'release',protocolId:'rel',channels:['Llimit','Rlimit','Ltruth','Rtruth'],mode:'new'},qb=JSON.stringify(q);
 const a=call(rr);ck(a.ok&&a.status==='release_preview','release');ck(a.candidate.lines.length>0,'canonical lines');ck(JSON.stringify(q)===qb,'no meter write');ck(!call({...rr,protocolId:'missing'}).ok,'accepted only');ck(!call({...rr,channels:['bad']}).ok,'channel');
 let c=JSON.parse(JSON.stringify(q));c.story.entries.push({t:'2026-12-13T12:00:00.000Z',text:'I feel ashamed at work.',imprints:1,bands:{},ob:{yes:[],no:[46]}});c=valid(c);ck(call({...rr,profile:c}).status==='clarification_required','release conflict');ck(call({...r,profile:c}).status==='clarification_required','becoming conflict');
 ck(!call(r,{...D,consumerGate:()=>{throw Error('fixture')}}).ok,'fail closed');
 return {passed:n,failed:0};
}
module.exports={orchestrate,tests};
