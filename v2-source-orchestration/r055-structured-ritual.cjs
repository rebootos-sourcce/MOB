'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=x=>fs.readFileSync(x,'utf8');
const E=new Function('module','exports',read('engine.js')+'\n'+read('atuned_src/engine/avatargraph.js')+'\n;return {blankProfile,validateProfile,practiceDo,prProto,traceFromRecord,traceStorySupportReadEdges,AVATAR_GRAPH};')({exports:{}},{});
const src=read('atuned_src/ui/ritual.js'),i=src.indexOf('var RIT_V2_VIEW='),j=src.indexOf('function ritRender(){',i);assert(i>=0&&j>i);
const t='2026-12-15T12:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.';
function host(){
 let p=E.blankProfile('V2 ritual');p.id='r055';p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];
 for(const [a,args] of [['goal_create',{id:'v2-x-g',title:'Goal'}],['behavior_define',{id:'v2-x-b',goal_id:'v2-x-g',behavior:'One action'}],['protocol_add',{id:'v2-x-p',class:'behavior',objective_id:'v2-x-b',target_patterns:['addr:46'],steps:[{type:'real_world_action',instruction:'One action'}],generated_by:{system:'v2-becoming',model_version:'0'}}],['protocol_accept',{id:'v2-x-p'}],['ritual_create',{id:'v2-x-r',protocol_id:'v2-x-p',title:'Goal'}]]){const z=E.practiceDo(p.practice,a,args,t);assert(z.ok,JSON.stringify(z.errs));p.practice=z.P;}
 const v=E.validateProfile(p);assert(v.ok);p=v.profile;
 let bytes=JSON.stringify([p]),calls=0,mode='ok',enabled=true;
 const h=new Function('CURP','obV2Enabled','ritOwn','STORE_BOUND','STORE','PKEY','validateProfile','practiceDo','prProto','traceFromRecord','traceStorySupportReadEdges','AVATAR_GRAPH','esc','pSave',src.slice(i,j)+';return {ritV2Rows,ritV2HTML,ritV2Act};')(p,()=>enabled,()=>true,true,{get:()=>bytes},'profiles',E.validateProfile,E.practiceDo,E.prProto,E.traceFromRecord,E.traceStorySupportReadEdges,E.AVATAR_GRAPH,String,()=>{calls++;if(mode==='fail')return false;if(mode==='throw')throw Error('refused');bytes=JSON.stringify([p]);return mode!=='unknown';});
 return {p,h,calls:()=>calls,disk:()=>JSON.parse(bytes)[0],mode:m=>mode=m,disable:()=>enabled=false,drift:()=>bytes+=' '};
}
let n=0;const check=(name,f)=>{f();n++;console.log('PASS '+name)};
function act(x,a,gesture=true){x.h.ritV2HTML();return x.h.ritV2Act('v2-x-r',a,gesture);}
check('real ritual visible; view does not write',()=>{let x=host();assert(x.h.ritV2HTML().includes('Start practice'));assert.equal(x.calls(),0);assert.equal(x.h.ritV2Rows(x.p)[0].behavior,'One action');});
check('lifecycle and report, then second event, legacy unchanged',()=>{let x=host(),old=JSON.stringify(x.p.rituals);for(const a of ['start','interrupt','resume','complete','unchanged','start','complete','positive'])assert(act(x,a),a);const P=x.disk().practice;assert.equal(P.practice_events.length,2);assert.equal(P.evidence.length,2);assert.equal(P.outcomes.length,0);assert.equal(JSON.stringify(x.p.rituals),old);});
check('untrusted start refused',()=>{let x=host();assert(!act(x,'start',false));assert.equal(x.calls(),0)});
check('stale storage refused',()=>{let x=host();x.h.ritV2HTML();x.drift();assert(!x.h.ritV2Act('v2-x-r','start',true));assert.equal(x.calls(),0)});
check('revoked permission refuses',()=>{let x=host();x.h.ritV2HTML();x.disable();assert(!x.h.ritV2Act('v2-x-r','start',true));assert.equal(x.calls(),0)});
check('changed consent refuses and no action offered',()=>{let x=host();x.p.story.entries[0].ob={yes:[],no:[46]};assert(!act(x,'start'));assert.equal(x.calls(),0);assert.equal(x.h.ritV2Rows(x.p)[0].actions.length,0)});
for(const mode of ['fail','throw','unknown'])check(mode+' blocks blind retry',()=>{let x=host();x.mode(mode);assert(!act(x,'start'));assert(x.h.ritV2HTML().includes('could not be verified'));assert(!x.h.ritV2Act('v2-x-r','start',true));assert.equal(x.calls(),1);});
check('cannot complete before start or report twice',()=>{let x=host();assert(!act(x,'complete'));assert(act(x,'start'));assert(!act(x,'start'));assert(act(x,'complete'));assert(act(x,'negative'));assert(!act(x,'positive'));assert.equal(x.calls(),3);});
console.log(n+' structured Ritual page actual host seam cases passed (simulated persistence).');
