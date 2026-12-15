'use strict';
// Execute in a canonical checkout after ./atuned_src/BUILD-engine.sh.
// Candidate only: no live UI, physical device, persistence or production acceptance.
const assert=require('node:assert/strict'),fs=require('node:fs');
const M=require('./consumer-candidates.cjs');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,traceFromRecord,traceNeighbors,traceStorySupportReadEdges,practiceTraceIntents,AVATAR_GRAPH,loopRead,practiceDo};')({exports:{}},{});
const t='2026-12-14T12:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.';
const p=E.blankProfile('Synthetic fixture');p.id='r046-fixture';
p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];
const clone=x=>JSON.parse(JSON.stringify(x));
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name);}
check('yes uses canonical current status',()=>{assert.equal(M.currentPattern(E,p,46,true).status,'confirmed');assert(M.currentPattern(E,p,46,true).mayOfferRelease);});
const conflict=clone(p);conflict.story.entries.push({t:'2026-12-14T13:00:00.000Z',text:story+' Again.',imprints:3,bands:{},ob:{yes:[],no:[46]}});
check('contrary stories are conflict not consent',()=>{assert.equal(E.loopRead(conflict).patterns.find(x=>x.key==='pattern:46').state,'confirmed');const x=M.currentPattern(E,conflict,46,true);assert.equal(x.status,'conflicted');assert.equal(x.mayOfferRelease,false);});
const no=clone(p);no.story.entries[0].ob={yes:[],no:[46]};
check('explicit no never becomes unanswered release suggestion',()=>{assert.equal(E.loopRead(no).next.address,46);const x=M.currentPattern(E,no,46,true);assert.equal(x.status,'rejected');assert.equal(x.mayOfferRelease,false);});
check('no access or invalid address',()=>{assert.equal(M.currentPattern(E,p,46,false),null);assert.equal(M.currentPattern(E,p,-1,true),null);assert.equal(M.structuredRituals(E,p,false),null);});
check('no automatic rituals',()=>assert.equal(M.structuredRituals(E,p,true).length,0));
let P=p.practice;
function go(act,args){let z=E.practiceDo(P,act,args,t);assert(z.ok,act);P=z.P;p.practice=P;}
go('goal_create',{id:'g046',title:'State a need'});go('behavior_define',{id:'b046',goal_id:'g046',behavior:'Ask for help'});
go('protocol_add',{id:'p046',class:'behavior',objective_id:'b046',target_patterns:['addr:46'],steps:[{type:'real_world_action',instruction:'Ask for help'}],generated_by:{system:'v2-becoming',model_version:'0'}});
go('protocol_accept',{id:'p046'});go('ritual_create',{id:'r046',protocol_id:'p046',title:'State a need'});
check('accepted structured ritual visible without legacy plan or invented event',()=>{const before=JSON.stringify(p);const x=M.structuredRituals(E,p,true);assert.equal(P.plans.length,0);assert.equal(x.length,1);assert.equal(x[0].id,'r046');assert.equal(x[0].stepCount,1);assert.equal(x[0].completed,0);assert.equal(x[0].events.length,0);assert.equal(x[0].evidenceCount,0);assert.equal(JSON.stringify(p),before);});
go('event_schedule',{id:'e046',ritual_id:'r046',scheduled_at:t});go('event_move',{id:'e046',to:'available'});go('event_move',{id:'e046',to:'started'});go('event_move',{id:'e046',to:'interrupted'});
check('interrupted event not a completion',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.events[0].status,'interrupted');assert.equal(x.completed,0);});
go('event_move',{id:'e046',to:'started'});go('event_move',{id:'e046',to:'completed'});
check('completion is not evidence',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.completed,1);assert.equal(x.evidenceCount,0);});
check('reload preserves canonical ritual history',()=>assert.equal(JSON.stringify(M.structuredRituals(E,clone(p),true)),JSON.stringify(M.structuredRituals(E,p,true))));
check('invalid record refused',()=>{const bad=clone(p);bad.practice.v=999;assert.equal(M.structuredRituals(E,bad,true),null);});
go('protocol_revise',{id:'p046',reason:'modify',set:{steps:[{type:'real_world_action',instruction:'Ask for help'},{type:'real_world_action',instruction:'State a boundary'}]},generated_by:{system:'v2-becoming',model_version:'0'}});
check('pending revision does not hide accepted ritual or change historical event',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.protocolVersion,1);assert.equal(x.pendingVersion,2);assert.equal(x.events[0].protocolVersion,1);assert.equal(x.events[0].stepsExpected,1);});
go('event_schedule',{id:'e046b',ritual_id:'r046',scheduled_at:t});
check('practice while revision pending uses previous accepted version',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.events[1].protocolVersion,1);assert.equal(x.events[1].stepsExpected,1);});
go('protocol_accept',{id:'p046'});
go('event_schedule',{id:'e046c',ritual_id:'r046',scheduled_at:t});
check('accepted revision changes future practice only',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.protocolVersion,2);assert.equal(x.pendingVersion,null);assert.equal(x.stepCount,2);assert.equal(x.events[0].protocolVersion,1);assert.equal(x.events[0].stepsExpected,1);assert.equal(x.events[2].protocolVersion,2);assert.equal(x.events[2].stepsExpected,2);});
go('event_move',{id:'e046c',to:'available'});go('event_move',{id:'e046c',to:'started'});go('event_move',{id:'e046c',to:'interrupted',steps_completed:1});
check('interruption preserves measured progress without inventing completion',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.events[2].stepsCompleted,1);assert.equal(x.events[2].status,'interrupted');assert.equal(x.completed,1);});
go('event_move',{id:'e046c',to:'started'});go('event_move',{id:'e046c',to:'completed'});
go('evidence_record',{id:'ev046c',source:'user',type:'behavioral',dimension:'effect',metric:'self-reported practice effect',notes:'No change reported',ritual_id:'r046',protocol_id:'p046',practice_event_id:'e046c'});
check('separate evidence remains linked to exact repeat event',()=>{const x=M.structuredRituals(E,p,true)[0];assert.equal(x.completed,2);assert.equal(x.evidenceCount,1);assert.equal(x.events[0].evidenceIds.length,0);assert.equal(x.events[2].evidenceIds[0],'ev046c');assert.equal(p.practice.outcomes.length,0);});
console.log(n+' isolated consumer candidate checks passed');
