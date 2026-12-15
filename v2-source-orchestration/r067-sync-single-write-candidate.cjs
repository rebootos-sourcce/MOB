'use strict';
// R067 candidate only. Requires schema.js/auth.js lease and review with R066 before applying.
const fs=require('node:fs'),assert=require('node:assert/strict');
const sp='atuned_src/engine/schema.js',ap='atuned_src/ui/auth.js';
const read=p=>fs.readFileSync(p,'utf8'),eng=read('engine.js'),s=read(sp),auth=read(ap);
function cut(s,a,b){let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);}
function patch(s,a,b){assert.equal(s.split(a).length,2,'unique anchor: '+a.slice(0,90));return s.replace(a,b);}
const base=patch(eng,cut(eng,'function storeMergeStoryAnswers(','function saveState('),cut(s,'function storeMergeStoryAnswers(','function saveState('));
const imp=cut(s,'function pImport(','function importError('),sync=cut(auth,'function profileSyncImport(','function authProfileSync(');
assert.equal(imp,cut(eng,'function pImport(','function importError('));
const newImp=patch(patch(patch(imp,'function pImport(txt,keepId){','function pImport(txt,keepId,replaceId){'),
 ' if(!v.ok){ IMPORT_ERR=v.errs; return null; }',
 " if(!v.ok){ IMPORT_ERR=v.errs; return null; }\n if(replaceId===true&&keepId!==true){ IMPORT_ERR=['replacement requires stable identity']; return null; }\n if(STORE_KEPT.some(function(q){return q&&q.id===v.profile.id;})){ IMPORT_ERR=['a record with this id is kept but cannot be read by this build']; return null; }"),
 ' PROFILES.push(v.profile); CURP=v.profile;',
 ' /* Sync replacement must never write a transient duplicate identity. */\n if(replaceId===true)PROFILES=PROFILES.filter(function(q){return !q||q.id!==v.profile.id;});\n PROFILES.push(v.profile); CURP=v.profile;');
const newSync=patch(patch(sync,'pImport(text,true)','pImport(text,true,true)'),
 " for(var i=list.length-1;i>=0;i--){\n  if(list[i]&&list[i]!==imported){ if(list[i].id===imported.id)list.splice(i,1); else beside=true; }\n }\n if(typeof pPersist==='function'&&!pPersist())return {ok:false, why:['could not save: '+((typeof SAVE_ERR!=='undefined'&&SAVE_ERR)||'error')]};",
 ' for(var i=list.length-1;i>=0;i--){\n  if(list[i]&&list[i]!==imported)beside=true;\n }');
const candidate=patch(base,imp,newImp);
function make(src,sy){return new Function('module','exports',src+'\nvar scopeCalls=0;function studioScopeSync(){scopeCalls++;}\n'+sy+';return {blankProfile,validateProfile,bindStore,pStore,pPersist,pImport,importError,profileSyncImport,key:PKEY,set(list){PROFILES=list;CURP=list[0]||null},get(){return PROFILES},current(){return CURP},scope(){return scopeCalls}}')({exports:{}},{});}
function host(src,sy,{fail=0,after=false,other=true,kept=false}={}){
 const E=make(src,sy);let p=E.blankProfile('Local');p.id='same';let o=E.blankProfile('Other');o.id='other';let q=E.blankProfile('Remote');q.id='same';
 const rows=[p,...(other?[o]:[])];if(kept){p.v=999;}
 let bytes=JSON.stringify(rows),before=bytes,attempts=0,snap=[],data={};
 E.bindStore(k=>k===E.key?bytes:data[k]??null,(k,v)=>{if(k===E.key){attempts++;if(attempts===fail&&!after)throw Error('simulated write denied');bytes=v;snap.push(JSON.parse(v).map(x=>[x.id,x.name]));if(attempts===fail&&after)throw Error('simulated throw after write');}else data[k]=v;},k=>{if(k===E.key)bytes=null;else delete data[k];});
 E.set(E.pStore());return {E,q,run:()=>E.profileSyncImport(q,3),attempts:()=>attempts,snap,final:()=>JSON.parse(bytes).map(x=>[x.id,x.name]),unchanged:()=>bytes===before,live:()=>E.get().map(x=>[x.id,x.name])};
}
let n=0;function check(name,f){f();n++;console.log('PASS '+name);}
check('baseline writes transient duplicate identity even on success',()=>{const h=host(base,sync);assert(h.run().ok);assert.equal(h.attempts(),2);assert.deepEqual(h.snap[0],[['same','Local'],['other','Other'],['same','Remote']]);});
check('baseline second-write refusal leaves duplicate durable identity',()=>{const h=host(base,sync,{fail:2});assert(!h.run().ok);assert.equal(h.attempts(),2);assert.equal(h.final().filter(x=>x[0]==='same').length,2);assert.equal(h.live().filter(x=>x[0]==='same').length,1);});
check('candidate same-id sync uses one durable write, retains unrelated record',()=>{const h=host(candidate,newSync);let r=h.run();assert(r.ok&&r.beside);assert.equal(r.version,3);assert.equal(h.attempts(),1);assert.deepEqual(h.final(),[['other','Other'],['same','Remote']]);assert.deepEqual(h.live(),h.final());assert.equal(h.E.scope(),1);});
check('candidate same-id only has no beside flag',()=>{const h=host(candidate,newSync,{other:false});let r=h.run();assert(r.ok&&!r.beside);assert.equal(h.attempts(),1);assert.deepEqual(h.final(),[['same','Remote']]);});
check('candidate denied write restores original profile and does not rescope voice',()=>{const h=host(candidate,newSync,{fail:1});assert(!h.run().ok);assert(h.unchanged());assert.deepEqual(h.live(),h.final());assert.equal(h.E.current().name,'Local');assert.equal(h.E.scope(),0);assert.equal(h.attempts(),1);});
check('candidate throw after write restores original durable snapshot when rollback works',()=>{const h=host(candidate,newSync,{fail:1,after:true});assert(!h.run().ok);assert(h.unchanged());assert.deepEqual(h.live(),h.final());assert.equal(h.E.scope(),0);assert.equal(h.attempts(),2);assert(h.snap.every(rows=>new Set(rows.map(x=>x[0])).size===rows.length));});
check('candidate refuses unreadable kept identity with no write',()=>{const h=host(candidate,newSync,{kept:true});assert(!h.run().ok);assert(h.unchanged());assert.equal(h.attempts(),0);assert.equal(h.E.scope(),0);});
check('candidate manual import still makes distinct copy',()=>{const h=host(candidate,newSync);let r=h.E.pImport(JSON.stringify(h.q),false);assert(r&&r.id!=='same');assert.equal(h.attempts(),1);assert.equal(new Set(h.final().map(x=>x[0])).size,3);});
check('candidate new remote identity retains local record',()=>{const h=host(candidate,newSync,{other:false});h.q.id='new';let r=h.run();assert(r.ok&&r.beside);assert.equal(h.attempts(),1);assert.deepEqual(h.final(),[['same','Local'],['new','Remote']]);});
check('candidate invalid remote refuses without write',()=>{const h=host(candidate,newSync);h.q.v=999;assert(!h.run().ok);assert(h.unchanged());assert.equal(h.attempts(),0);});
check('replacement without stable identity flag refuses',()=>{const h=host(candidate,newSync);assert(!h.E.pImport(JSON.stringify(h.q),false,true));assert(h.unchanged());assert.equal(h.attempts(),0);});
console.log(n+' R067 checks, actual engine with current persistence source overlay, actual sync host, simulated storage.');
// Combined candidate includes R066 kept-ID guard; do not apply R066 and R067 separately.
// Deliberately no --apply switch: paired source edit and canonical rebuild must be reviewed.
