'use strict';
// R066 candidate only; do not enable R062 or edit shared source without lease.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const engine=read('engine.js'),schema=read('atuned_src/engine/schema.js'),practice=read('atuned_src/engine/practice.js');
function section(s,a,b){let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);}
function patch(s,a,b){assert.equal(s.split(a).length,2,a);return s.replace(a,b);}
const imp=section(schema,'function pImport(','function importError(');
assert.equal(imp,section(engine,'function pImport(','function importError('));
assert.equal(section(schema,'function pStore(','function storeRefused('),section(engine,'function pStore(','function storeRefused('));
const script=read('v2-source-orchestration/r062-abandoned-event-candidate.cjs');
const edits=new Function(section(script,'const edits=','const fs=')+';return edits;')();
let nextPractice=practice;
for(const [a,b] of edits['atuned_src/engine/practice.js'])nextPractice=patch(nextPractice,a,b);
const newer=patch(engine,practice,nextPractice);
const anchor="var v=validateProfile(o);\n if(!v.ok){ IMPORT_ERR=v.errs; return null; }";
const guard=anchor+"\n /* A refused record still owns its identity. Never import over an identity this build cannot read. */\n if(STORE_KEPT.some(function(q){return q&&q.id===v.profile.id;})){ IMPORT_ERR=['a record with this id is kept but cannot be read by this build']; return null; }";
const candidateImport=patch(imp,anchor,guard);
const corrected=patch(engine,imp,candidateImport);
function make(src){return new Function('module','exports',src+';return {blankProfile,validateProfile,practiceDo,bindStore,pStore,pPersist,pImport,importError,storeRefused,saveState,key:PKEY,set(list){PROFILES=list;CURP=list[0]||null},get(){return PROFILES}}')({exports:{}},{});}
const New=make(newer),Old=make(engine),t='2026-12-15T12:00:00.000Z';
let p=New.blankProfile('Compatibility fixture');p.id='same-id';
for(const [action,args] of [['goal_create',{id:'g',title:'Goal'}],['behavior_define',{id:'b',goal_id:'g',behavior:'One action'}],['protocol_add',{id:'p',class:'behavior',objective_id:'b',steps:[{type:'real_world_action',instruction:'One action'}],generated_by:{system:'v2-becoming',model_version:'0'}}],['protocol_accept',{id:'p'}],['ritual_create',{id:'r',protocol_id:'p',title:'Goal'}],['event_schedule',{id:'e',ritual_id:'r',scheduled_at:t}],['event_move',{id:'e',to:'available'}],['event_move',{id:'e',to:'started'}],['event_move',{id:'e',to:'interrupted'}]]){
 const z=New.practiceDo(p.practice,action,args,t);assert(z.ok,JSON.stringify(z.errs));p.practice=z.P;
}
const before=Old.validateProfile(p);assert(before.ok);const prior=before.profile;
const z=New.practiceDo(p.practice,'event_move',{id:'e',to:'abandoned'},t);assert(z.ok,JSON.stringify(z.errs));p.practice=z.P;
const valid=New.validateProfile(p);assert(valid.ok);p=valid.profile;
const clone=x=>JSON.parse(JSON.stringify(x));
function host(src,rows){
 const e=make(src),data={[e.key]:JSON.stringify(rows)};let writes=0;
 e.bindStore(k=>data[k]??null,(k,v)=>{writes++;data[k]=v},k=>delete data[k]);e.set(e.pStore());
 return {e,writes:()=>writes,bytes:()=>data[e.key],rows:()=>JSON.parse(data[e.key]),load:(row,keep)=>e.pImport(JSON.stringify(row),keep)};
}
let n=0;function check(name,f){f();n++;console.log('PASS '+name);}
check('old reader rejects new enum and new reader accepts it',()=>{assert(!Old.validateProfile(p).ok);assert(New.validateProfile(p).ok);});
for(const keep of [false,true]){
 check('baseline duplicate kept identity reproduced keepId='+keep,()=>{const h=host(engine,[p]);assert.equal(h.e.storeRefused().length,1);assert(h.load(prior,keep));assert.deepEqual(h.rows().map(x=>x.id),['same-id','same-id']);assert.deepEqual(h.rows().map(x=>x.practice.practice_events[0].status),['interrupted','abandoned']);});
 check('candidate preserves unreadable bytes and refuses same identity keepId='+keep,()=>{const h=host(corrected,[p]);const b=h.bytes();assert(!h.load(prior,keep));assert(h.e.importError()[0].includes('kept but cannot be read'));assert.equal(h.writes(),0);assert.equal(h.bytes(),b);assert.equal(h.e.get().length,0);});
 check('candidate accepts unrelated identity keepId='+keep,()=>{const h=host(corrected,[p]),other=clone(prior);other.id='other-id';assert(h.load(other,keep));assert.equal(h.rows().filter(x=>x.id==='other-id').length,1);assert.deepEqual(h.rows().find(x=>x.id===p.id),p);});
}
check('ordinary duplicate manual import remains a distinct copy',()=>{const h=host(corrected,[prior]);const q=h.load(prior,false);assert(q);assert(q.id!==prior.id);assert.equal(new Set(h.rows().map(x=>x.id)).size,2);});
check('newer reader can reopen exact retained record',()=>{const h=host(corrected,[p]);assert(!h.load(prior,true));const next=host(newer,h.rows());assert.equal(next.e.get().length,1);assert.equal(next.e.get()[0].practice.practice_events[0].status,'abandoned');});
check('old reader refuses direct import of new enum without touching existing bytes',()=>{const h=host(corrected,[prior]),b=h.bytes();assert(!h.load(p,true));assert.equal(h.writes(),0);assert.equal(h.bytes(),b);});
check('same-id refused entry still blocks when another valid profile is open',()=>{const other=clone(prior);other.id='other-id';const h=host(corrected,[p,other]),b=h.bytes();assert.equal(h.e.get().length,1);assert(!h.load(prior,true));assert.equal(h.e.get()[0].id,'other-id');assert.equal(h.bytes(),b);assert.equal(h.writes(),0);});
console.log(n+' R066 checks; actual engine, simulated storage, R062 source overlay. No production change.');
// Explicit apply only after manager has approved schema.js lease. This is an import guard,
// not a compatibility solution for already installed old binaries or concurrent writes.
if(process.argv.includes('--apply')){fs.writeFileSync('atuned_src/engine/schema.js',patch(schema,imp,candidateImport));console.log('Applied source only; rebuild and native acceptance required. R062 remains held.');}
