'use strict';
// Run from MOB root: node v2-source-orchestration/real-engine.cjs
// Generated engine is read only; expose internal functions in test memory.
// Avatar projection is observed rather than accepted; parity gap is still open.
const fs=require('node:fs'),path=require('node:path');
const {preflight}=require('./preflight.cjs');
function realFixture(E,preflight){
 const passed=[],assert=(c,n)=>{if(!c)throw Error(n);passed.push(n)};
 const t='2026-12-14T12:00:00.000Z', id=46, from='story:'+t,to='pattern:'+id;
 const p=E.blankProfile('V2 synthetic test person');p.id='v2-fixture';p.story.entries=[{t,text:'I feel ashamed and my chest is tight when I speak up at work.',imprints:3,bands:{}}];
 const copy=x=>JSON.parse(JSON.stringify(x));
 const validate=x=>{const v=E.validateProfile(copy(x));assert(v.ok,'profile validates '+(v.errs||[]).join('; '));return v.profile;};
 const req=q=>({profile:q,activeProfileId:q.id,authorized:true,userSelected:true,saved:true,storyId:t,patternId:id,objective:'release'});
 let q=validate(p);
 assert(preflight(req(q),E).reason==='exact_pattern_confirmation_required','unconfirmed story refused');
 const mirror=copy(q);mirror.story.entries[0].ob={yes:[id],no:[]};
 assert(preflight(req(validate(mirror)),E).ok,'onboarding exact confirmation');
 const before=JSON.stringify(q);
 const edit=E.traceEditAdd(q,{type:'story',id:t},'supports',{type:'pattern',id:String(id)},'user_confirmed',t);
 assert(edit.ok,'existing graph editor accepts exact confirmed link');
 assert(JSON.stringify(q)===before,'graph editor does not mutate original profile');
 q=validate({...q,trace:edit.trace});
 assert(preflight(req(q),E).ok,'stored exact confirmation passes');
 assert(!E.traceEditAdd(q,{type:'story',id:t},'supports',{type:'pattern',id:String(id)},'user_confirmed',t).ok,'duplicate edge refused');
 const denied=copy(q);denied.story.entries[0].verdicts=[{seat:'solar',v:'no'}];
 assert(!preflight(req(validate(denied)),E).ok,'seat rejection suppresses historical edge');
 const corrected=copy(q);corrected.story.entries[0].verdicts=[{seat:'solar',v:'fix',fix:'a different feeling'}];
 assert(!preflight(req(validate(corrected)),E).ok,'seat correction suppresses historical edge');
 assert(!preflight({...req(q),activeProfileId:'other'},E).ok,'cross-profile refused');
 let P=q.practice;
 const go=(act,args)=>{const r=E.practiceDo(P,act,args,t);assert(r.ok,act+' '+(r.errs||[]).join('; '));P=r.P;};
 go('protocol_add',{id:'v2-p1',class:'release',target_patterns:['addr:46'],steps:[{type:'release',instruction:'Release the shame'}],generated_by:{system:'v2-fixture',model_version:'0'}});
 assert(P.protocols[0].status==='proposed','generated practice is proposed');
 assert(!E.practiceDo(P,'ritual_create',{id:'v2-r1',protocol_id:'v2-p1',title:'Practice speaking clearly'},t).ok,'unaccepted ritual creation refused');
 go('protocol_accept',{id:'v2-p1'});go('ritual_create',{id:'v2-r1',protocol_id:'v2-p1',title:'Practice speaking clearly'});
 go('event_schedule',{id:'v2-e1',ritual_id:'v2-r1',scheduled_at:t});
 go('event_move',{id:'v2-e1',to:'available'});go('event_move',{id:'v2-e1',to:'started'});go('event_move',{id:'v2-e1',to:'completed'});
 assert(P.evidence.length===0&&P.outcomes.length===0,'completion does not invent evidence or outcomes');
 assert(!E.practiceDo(P,'event_move',{id:'v2-e1',to:'completed'},t).ok,'duplicate completion refused');
 go('evidence_record',{id:'v2-feedback',source:'user',type:'behavioral',dimension:'effect',metric:'times I spoke up',before:0,after:2,unit:'times',practice_event_id:'v2-e1'});
 q=validate({...q,practice:P});
 const g=E.traceFromRecord(q,E.practiceTraceIntents(P));
 assert(g.refused.length===0,'graph has no refused edges');
 assert(E.traceStorySupportReadEdges(g,q).some(e=>e.from===from&&e.to===to&&e.src==='user_confirmed'),'story link retained');
 const edge=(f,t,r)=>g.edges.some(e=>e.from===f&&e.to===t&&e.edge===r);
 assert(edge('protocol:v2-p1',to,'targets'),'protocol targets canonical address');
 assert(edge('ritual:v2-r1','protocol:v2-p1','executes'),'ritual executes accepted protocol');
 assert(edge('ritual:v2-r1','practice_event:v2-e1','produces'),'ritual links execution');
 assert(edge('practice_event:v2-e1','evidence:v2-feedback','produces'),'execution links user feedback');
 assert(!g.edges.some(e=>e.from==='evidence:v2-feedback'&&e.to===to&&e.edge==='supports'),'improved behavior does not prove limiting pattern');
 const project=r=>E.AVATAR_GRAPH.project({authorized:true,profile:r,engine:E,selection:{kind:'pattern',id:'46'}});
 const view=project(q), correctedView=project({...q,story:corrected.story});
 return {passed:passed.length,checks:passed,avatar:{status:view.status,patternStatus:view.nodes.find(n=>n.key===to)?.status,confirmedCount:view.evidence.confirmed,correctedPatternStatus:correctedView.nodes.find(n=>n.key===to)?.status,correctedProvenance:correctedView.evidence.user_confirmed,storyLinks:correctedView.evidence.storyLinks},loop:E.loopRead(q).patterns.find(x=>x.id==='46')?.state};
}
const enginePath=path.resolve(process.env.ENGINE||'engine.js');
const m={exports:{}};
new Function('module','exports',fs.readFileSync(enginePath,'utf8')+"\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});")(m,m.exports);
console.log(JSON.stringify(realFixture(m.exports,preflight),null,2));
