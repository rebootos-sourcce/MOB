'use strict';
// R069 post-application gate. Read-only, no candidate overlays, no --apply.
// Requires freshly regenerated engine.js and source.html after R068 patch.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const eng=read('engine.js'),app=read('source.html'),schema=read('atuned_src/engine/schema.js'),auth=read('atuned_src/ui/auth.js'),rit=read('atuned_src/ui/ritual.js'),av=read('atuned_src/engine/avatargraph.js');
function cut(s,a,b){let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);}
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name);}
const sync=cut(auth,'function profileSyncImport(','function authProfileSync('),ritHost=cut(rit,'var RIT_V2_VIEW=','function ritRender(){');
check('fresh engine contains exact canonical persistence, import and graph',()=>{
 for(const [a,b] of [['function storeMergeStoryAnswers(','function saveState('],['function pImport(','function importError(']])assert.equal(cut(eng,a,b),cut(schema,a,b));
 assert(eng.includes(av),'stale graph module');
 assert(cut(schema,'function pImport(','function importError(').includes('function pImport(txt,keepId,replaceId)'));
});
check('fresh app contains exact applied sync and ritual source',()=>{
 assert(app.includes(sync));assert(app.includes(ritHost));
 assert(sync.includes('pImport(text,true,true)'));assert(ritHost.includes('storyBefore'));
});
function host(){
 const src=eng+'\nfunction studioScopeSync(){} function obV2Enabled(){return true;} function ritOwn(){return true;} function esc(s){return String(s);}\n'+sync+'\n'+ritHost+';return {blankProfile,practiceDo,validateProfile,bindStore,pStore,pPersist,pSave,profileSyncImport,ritV2HTML,ritV2Act,key:PKEY,set(list){PROFILES=list;CURP=list[0]||null},current(){return CURP}};';
 const E=new Function('module','exports',src)({exports:{}},{});
 const t='2026-12-15T12:00:00.000Z',p=E.blankProfile('Local');p.id='same';
 p.story.entries=[{t,text:'I feel ashamed and my chest is tight when I speak up at work.',imprints:3,bands:{},ob:{yes:[46],no:[]}}];
 for(const [a,args] of [['goal_create',{id:'v2-x-g',title:'Goal'}],['behavior_define',{id:'v2-x-b',goal_id:'v2-x-g',behavior:'One action'}],['protocol_add',{id:'v2-x-p',class:'behavior',objective_id:'v2-x-b',target_patterns:['addr:46'],steps:[{type:'real_world_action',instruction:'One action'}],generated_by:{system:'v2-becoming',model_version:'0'}}],['protocol_accept',{id:'v2-x-p'}],['ritual_create',{id:'v2-x-r',protocol_id:'v2-x-p',title:'Goal'}]]){
  const z=E.practiceDo(p.practice,a,args,t);assert(z.ok,JSON.stringify(z.errs));p.practice=z.P;
 }
 const v=E.validateProfile(p);assert(v.ok);let bytes=JSON.stringify([v.profile]),writes=0,denied=false,data={};
 E.bindStore(k=>k===E.key?bytes:data[k]??null,(k,v)=>{if(k===E.key){writes++;if(denied){denied=false;throw Error('write denied');}bytes=v;}else data[k]=v;},k=>delete data[k]);
 E.set(E.pStore());return {E,rows:()=>JSON.parse(bytes),writes:()=>writes,deny:()=>denied=true,html:()=>E.ritV2HTML(),act:(a,trusted=true)=>E.ritV2Act('v2-x-r',a,trusted),sync:(edit=()=>{})=>{let r=JSON.parse(bytes)[0];r.name='Remote';edit(r);return E.profileSyncImport(r,3);}};
}
check('successful sync invalidates stale ritual view; fresh view writes once',()=>{let h=host();assert(h.html().includes('Start practice'));assert(h.sync().ok);assert.equal(h.writes(),1);assert(!h.act('start'));assert.equal(h.writes(),1);assert(h.html().includes('Start practice'));assert(h.act('start'));assert.equal(h.writes(),2);assert.equal(h.rows()[0].practice.practice_events[0].status,'started');assert.equal(h.rows().length,1);});
check('sync revokes consent and blocks stale and fresh start',()=>{let h=host();assert(h.html().includes('Start practice'));assert(h.sync(p=>{p.story.entries[0].ob={yes:[],no:[46]};}).ok);assert(!h.act('start'));assert(!h.html().includes('Start practice'));assert(!h.act('start'));assert.equal(h.writes(),1);assert.equal(h.rows()[0].practice.practice_events.length,0);});
check('failed sync preserves original owner and no duplicate identity',()=>{let h=host();h.html();let owner=h.E.current();h.deny();assert(!h.sync().ok);assert.equal(h.E.current(),owner);assert.equal(h.rows().length,1);assert.equal(h.rows()[0].name,'Local');assert(h.html().includes('Start practice'));assert(h.act('start'));assert.equal(h.writes(),2);});
check('untrusted start after sync cannot write',()=>{let h=host();assert(h.sync().ok);h.html();assert(!h.act('start',false));assert.equal(h.writes(),1);});
check('completed ritual survives sync and stale completion cannot replay',()=>{let h=host();h.html();assert(h.act('start'));h.html();assert(h.act('complete'));h.html();assert(h.sync().ok);assert(!h.act('complete'));h.html();assert(!h.act('complete'));assert.equal(h.rows()[0].practice.practice_events.length,1);assert.equal(h.rows()[0].practice.practice_events[0].status,'completed');assert.equal(h.writes(),3);});

function make(src,sy){return new Function('module','exports',src+'\nvar scopeCalls=0;function studioScopeSync(){scopeCalls++;}\n'+sy+';return {blankProfile,validateProfile,bindStore,pStore,pPersist,pImport,importError,profileSyncImport,key:PKEY,set(list){PROFILES=list;CURP=list[0]||null},get(){return PROFILES},current(){return CURP},scope(){return scopeCalls}}')({exports:{}},{});}
function syncHost(src,sy,{fail=0,after=false,other=true,kept=false}={}){
 const E=make(src,sy);let p=E.blankProfile('Local');p.id='same';let o=E.blankProfile('Other');o.id='other';let q=E.blankProfile('Remote');q.id='same';
 const rows=[p,...(other?[o]:[])];if(kept){p.v=999;}
 let bytes=JSON.stringify(rows),before=bytes,attempts=0,snap=[],data={};
 E.bindStore(k=>k===E.key?bytes:data[k]??null,(k,v)=>{if(k===E.key){attempts++;if(attempts===fail&&!after)throw Error('simulated write denied');bytes=v;snap.push(JSON.parse(v).map(x=>[x.id,x.name]));if(attempts===fail&&after)throw Error('simulated throw after write');}else data[k]=v;},k=>{if(k===E.key)bytes=null;else delete data[k];});
 E.set(E.pStore());return {E,q,run:()=>E.profileSyncImport(q,3),attempts:()=>attempts,snap,final:()=>JSON.parse(bytes).map(x=>[x.id,x.name]),unchanged:()=>bytes===before,live:()=>E.get().map(x=>[x.id,x.name])};
}

check('applied same-id sync uses one durable write, retains unrelated record',()=>{const h=syncHost(eng,sync);let r=h.run();assert(r.ok&&r.beside);assert.equal(r.version,3);assert.equal(h.attempts(),1);assert.deepEqual(h.final(),[['other','Other'],['same','Remote']]);assert.deepEqual(h.live(),h.final());assert.equal(h.E.scope(),1);});
check('applied same-id only has no beside flag',()=>{const h=syncHost(eng,sync,{other:false});let r=h.run();assert(r.ok&&!r.beside);assert.equal(h.attempts(),1);assert.deepEqual(h.final(),[['same','Remote']]);});
check('applied denied write restores original profile and does not rescope voice',()=>{const h=syncHost(eng,sync,{fail:1});assert(!h.run().ok);assert(h.unchanged());assert.deepEqual(h.live(),h.final());assert.equal(h.E.current().name,'Local');assert.equal(h.E.scope(),0);assert.equal(h.attempts(),1);});
check('applied throw after write restores original durable snapshot when rollback works',()=>{const h=syncHost(eng,sync,{fail:1,after:true});assert(!h.run().ok);assert(h.unchanged());assert.deepEqual(h.live(),h.final());assert.equal(h.E.scope(),0);assert.equal(h.attempts(),2);assert(h.snap.every(rows=>new Set(rows.map(x=>x[0])).size===rows.length));});
check('applied refuses unreadable kept identity with no write',()=>{const h=syncHost(eng,sync,{kept:true});assert(!h.run().ok);assert(h.unchanged());assert.equal(h.attempts(),0);assert.equal(h.E.scope(),0);});
check('applied manual import still makes distinct copy',()=>{const h=syncHost(eng,sync);let r=h.E.pImport(JSON.stringify(h.q),false);assert(r&&r.id!=='same');assert.equal(h.attempts(),1);assert.equal(new Set(h.final().map(x=>x[0])).size,3);});
check('applied new remote identity retains local record',()=>{const h=syncHost(eng,sync,{other:false});h.q.id='new';let r=h.run();assert(r.ok&&r.beside);assert.equal(h.attempts(),1);assert.deepEqual(h.final(),[['same','Local'],['new','Remote']]);});
check('applied invalid remote refuses without write',()=>{const h=syncHost(eng,sync);h.q.v=999;assert(!h.run().ok);assert(h.unchanged());assert.equal(h.attempts(),0);});
check('replacement without stable identity flag refuses',()=>{const h=syncHost(eng,sync);assert(!h.E.pImport(JSON.stringify(h.q),false,true));assert(h.unchanged());assert.equal(h.attempts(),0);});

console.log(n+' R069 post-apply checks; exact generated source seams, simulated storage, not browser acceptance.');
