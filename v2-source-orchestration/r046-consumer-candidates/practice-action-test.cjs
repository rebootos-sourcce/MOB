'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{issuePracticeAction}=require('./practice-action.cjs');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,practiceDo};')({exports:{}},{});
const t='2026-12-15T09:00:00.000Z';
let p=E.blankProfile('synthetic practice fixture');p.id='r048-profile';
function go(action,args){const x=E.practiceDo(p.practice,action,args,t);assert(x.ok,action);p={...p,practice:x.P};}
go('goal_create',{id:'g',title:'Speak clearly'});go('behavior_define',{id:'b',goal_id:'g',behavior:'State a need'});
go('protocol_add',{id:'p',class:'behavior',objective_id:'b',target_patterns:['addr:46'],steps:[{type:'real_world_action',instruction:'State a need'},{type:'real_world_action',instruction:'Ask for help'}]});
go('ritual_create',{id:'r',protocol_id:'p',title:'Speak clearly'});p=E.validateProfile(p).profile;
let rev=0,session={},own=true,saved=true;
const H={snapshot:()=>({profile:p,revision:rev,session,own,saved}),confirmDisplayed:(g,x)=>g==='yes'&&typeof x.payload==='string'};
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name);}
function request(action,extra={}){return {profileId:p.id,revision:rev,ritualId:'r',eventId:'e1',protocolVersion:1,action,expectedStatus:'none',...extra};}
function issue(a,x){return issuePracticeAction(H,E,request(a,x));}
function apply(a,x){const k=issue(a,x);assert(k.ok,k.reason);const q=k.accept('yes',t);assert(q.ok,q.reason);assert.equal(q.writeAuthority,'NONE');assert.equal(q.expectedRevision,rev);p=q.profile;rev++;return q;}
check('no permission or unsaved source refuses',()=>{own=false;assert(!issue('start').ok);own=true;saved=false;assert(!issue('start').ok);saved=true;});
check('no action on stale revision or other profile',()=>{assert(!issue('start',{revision:99}).ok);assert(!issue('start',{profileId:'other'}).ok);});
check('confirmation-time permission and revision revocation refuses staging',()=>{const original=H.confirmDisplayed,k=issue('start');assert(k.ok);try{H.confirmDisplayed=()=>{own=false;rev++;return true;};const q=k.accept('yes',t);assert(!q.ok);assert.equal(q.reason,'stale_snapshot');}finally{own=true;rev--;H.confirmDisplayed=original;}});
check('confirmation-time session switch refuses staging',()=>{const original=H.confirmDisplayed,old=session,k=issue('start');assert(k.ok);try{H.confirmDisplayed=()=>{session={};return true;};const q=k.accept('yes',t);assert(!q.ok);assert.equal(q.reason,'stale_snapshot');}finally{session=old;H.confirmDisplayed=original;}});
check('confirmation callback cannot reenter same ticket',()=>{const original=H.confirmDisplayed,k=issue('start');assert(k.ok);let inner,calls=0;try{H.confirmDisplayed=()=>{if(++calls===1)inner=k.accept('yes',t);return true;};const outer=k.accept('yes',t);assert(outer.ok);assert(!inner.ok);assert.equal(inner.reason,'ticket_consumed');assert.equal(calls,1);assert.equal(p.practice.practice_events.length,0);}finally{H.confirmDisplayed=original;}});
check('ticket uses exact displayed immutable action and no write before acceptance',()=>{const old=JSON.stringify(p),k=issue('start');assert(k.ok);assert(!k.accept('no',t).ok);k.request.eventId='other';const q=k.accept('yes',t);assert(q.ok);assert.equal(q.profile.practice.practice_events[0].id,'e1');assert.equal(JSON.stringify(p),old);assert(!k.accept('yes',t).ok);p=q.profile;rev++;});
check('duplicate or concurrent practice cannot start',()=>{assert(!issue('start').ok);assert(!issue('start',{eventId:'e2'}).ok);});
check('incomplete or wrong-event completion refuses',()=>{assert(!issue('complete',{expectedStatus:'started',stepsCompleted:1}).ok);assert(!issue('complete',{eventId:'other',expectedStatus:'started',stepsCompleted:2}).ok);});
check('interrupted progress and no automatic evidence',()=>{apply('interrupt',{expectedStatus:'started',stepsCompleted:1});const x=p.practice.practice_events[0];assert.equal(x.execution.steps_completed,1);assert.equal(x.status,'interrupted');assert.equal(p.practice.evidence.length,0);});
check('session change invalidates old display ticket',()=>{const k=issue('resume',{expectedStatus:'interrupted'});assert(k.ok);session={};assert(!k.accept('yes',t).ok);});
check('revision change invalidates old display ticket',()=>{const k=issue('resume',{expectedStatus:'interrupted'});assert(k.ok);rev++;assert(!k.accept('yes',t).ok);});
check('resume and complete exact historical event',()=>{apply('resume',{expectedStatus:'interrupted'});apply('complete',{expectedStatus:'started',stepsCompleted:2});assert.equal(p.practice.practice_events[0].status,'completed');assert.equal(p.practice.evidence.length,0);});
check('report is explicit and separate, no invented outcome',()=>{apply('report',{expectedStatus:'completed',effect:'unchanged',evidenceId:'f1'});assert.equal(p.practice.evidence[0].notes,'No change reported');assert.equal(p.practice.outcomes.length,0);assert(!issue('report',{expectedStatus:'completed',effect:'positive',evidenceId:'f2'}).ok);});
check('pending protocol revision leaves prior accepted version available',()=>{go('protocol_revise',{id:'p',reason:'modify',set:{steps:[{type:'real_world_action',instruction:'Ask for help'}]},generated_by:{system:'v2-becoming',model_version:'0'}});rev++;assert(!issue('start',{eventId:'e2',protocolVersion:2}).ok);apply('start',{eventId:'e2'});assert.equal(p.practice.practice_events[1].protocol_version,1);});
check('new accepted revision does not alter in-flight historical version',()=>{go('protocol_accept',{id:'p'});rev++;assert(!issue('complete',{eventId:'e2',expectedStatus:'started',stepsCompleted:1,protocolVersion:2}).ok);apply('complete',{eventId:'e2',expectedStatus:'started',stepsCompleted:2});assert.equal(p.practice.practice_events[1].protocol_version,1);});
check('next repeat binds new accepted version after reload',()=>{p=JSON.parse(JSON.stringify(p));session={};rev++;apply('start',{eventId:'e3',protocolVersion:2});assert.equal(p.practice.practice_events[2].execution.steps_expected,1);assert.equal(p.practice.practice_events[2].protocol_version,2);});
check('negative report cannot precede completion',()=>assert(!issue('report',{eventId:'e3',protocolVersion:2,expectedStatus:'started',effect:'negative',evidenceId:'f3'}).ok));
console.log(n+' structured practice action candidate checks passed');
