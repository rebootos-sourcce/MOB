'use strict';
// Release proposal and lifecycle candidate; no line execution or meter writes.
function releaseProposal(req,D){
 const no=reason=>({ok:false,reason,writeAuthority:'NONE'});
 if(!req||req.objective!=='release'||req.explicitObjective!==true||!req.protocolId)return no('objective_required');
 try{const g=D.consumerGate(req.profile,req.patternId,D.patched,D.avatar,D.preflight,req);
 if(!g.ok||g.status!=='eligible_for_proposal')return no(g.reason||'clarification_required');
 const x=D.E.practiceDo(req.profile.practice,'protocol_add',{id:req.protocolId,class:'release',target_patterns:['addr:'+req.patternId],steps:[{type:'release',instruction:'Practice selected release'}],generated_by:{system:'v2-release',model_version:'0'}},req.now);
 if(!x.ok)return no('engine_refused');const v=D.E.validateProfile({...req.profile,practice:x.P});if(!v.ok)return no('profile_refused');return {ok:true,status:'proposed',profile:v.profile,writeAuthority:'NONE'};
 }catch(_){return no('candidate_refused');}
}
function tests(D){
 const E=D.E,t='2026-12-14T12:00:00.000Z',valid=p=>{const v=E.validateProfile(p);if(!v.ok)throw Error(JSON.stringify(v.errs));return v.profile};let p=E.blankProfile('fixture');p.id='release-life';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];p=valid(p);
 const rq=()=>({profile:p,activeProfileId:p.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:46,objective:'release',explicitObjective:true,protocolId:'rel',now:t,channels:['Llimit','Rlimit','Ltruth','Rtruth'],mode:'new'});let s={own:true,profile:p,revision:0,session:{}},n=0;const ck=(x,m)=>{if(!x)throw Error(m);n++},H={snapshot:()=>s,confirmDisplayed:g=>g==='yes'},commit=v=>{p=v.profile;s={...s,profile:p,revision:s.revision+1};},issue=(a,b)=>D.ticket(H,rq(),D,a,b),go=(a,b)=>{const x=issue(a,b);if(!x.ok)throw Error(a+':'+x.reason);const v=x.accept('yes',t);if(!v.ok)throw Error(a+':'+v.reason);ck(v.writeAuthority==='NONE','candidate '+a);commit(v);};
 const orig=JSON.stringify(p);ck(!releaseProposal({...rq(),explicitObjective:false},D).ok,'no explicit choice');ck(!releaseProposal({...rq(),authorized:false},D).ok,'unauthorized');const a=releaseProposal(rq(),D);ck(a.ok&&a.profile.practice.protocols[0].status==='proposed','proposal');ck(JSON.stringify(p)===orig,'pure proposal');commit(a);ck(!D.orchestrate(rq(),D).ok,'no preview before accept');ck(!issue('ritual_create',{id:'r',protocol_id:'rel',title:'Release'}).ok,'no ritual before accept');
 go('protocol_accept',{id:'rel'});const snap=JSON.stringify(p),preview=D.orchestrate(rq(),D);ck(preview.ok&&preview.status==='release_preview','accepted preview');ck(preview.candidate.lines.some(x=>x.truth)&&preview.candidate.lines.some(x=>!x.truth),'both channels');ck(JSON.stringify(p)===snap,'preview no writes');ck(p.practice.rituals.length===0,'no automatic ritual');
 go('ritual_create',{id:'r',protocol_id:'rel',title:'Release'});ck(p.practice.practice_events.length===0,'no auto schedule');go('event_schedule',{id:'e',ritual_id:'r',scheduled_at:t});go('event_move',{id:'e',to:'available'});go('event_move',{id:'e',to:'started'});go('event_move',{id:'e',to:'completed'});ck(p.practice.evidence.length===0&&p.practice.outcomes.length===0,'event is not evidence');
 const f={id:'f',source:'user',type:'behavioral',dimension:'effect',metric:'needs stated',before:1,after:0,unit:'times',practice_event_id:'e'};ck(!issue('evidence_record',{...f,source:'model'}).ok,'model cannot report effect');go('evidence_record',f);ck(p.practice.evidence.length===1&&p.practice.outcomes.length===0,'user negative change retained without outcome');ck(!issue('outcome_record',{}).ok,'no automatic outcome');
 const g=E.traceFromRecord(p,E.practiceTraceIntents(p.practice));ck(g.refused.length===0,'canonical graph');ck(g.edges.some(e=>e.from==='practice_event:e'&&e.to==='evidence:f'),'event link');ck(!g.edges.some(e=>e.from==='evidence:f'&&e.to==='pattern:46'&&e.edge==='supports'),'feedback not belief proof');ck(D.orchestrate({...rq(),mode:'rerun'},D).candidate.lines.length===0,'completion did not mark lines run');
 return {passed:n,failed:0};
}
module.exports={releaseProposal,tests};
