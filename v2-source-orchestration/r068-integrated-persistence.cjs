'use strict';
// Read-only verification of the combined R065/R067 review patch. R062 is held.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const sp='atuned_src/engine/schema.js',ap='atuned_src/ui/auth.js',rp='atuned_src/ui/ritual.js';
const eng=read('engine.js'),schema=read(sp),auth=read(ap),rit=read(rp);
function cut(s,a,b){let i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);}
function replace(s,a,b){assert.equal(s.split(a).length,2,'unique anchor '+a.slice(0,60));return s.replace(a,b);}
// Derive expected source from the previously reviewed candidate scripts, not from the patch.
const r67=read('v2-source-orchestration/r067-sync-single-write-candidate.cjs');
const r65=read('v2-source-orchestration/r065-ritual-save-story-parity.cjs');
const q=new Function('eng','s','auth','assert',cut(r67,'function cut(','function make(')+';return {candidate,newImp,newSync,imp,sync};')(eng,schema,auth,assert);
const proposedRit=new Function('old','assert',cut(r65,'function replace(','const fixture=')+';return proposed;')(rit,assert);
const originals={[sp]:schema,[ap]:auth,[rp]:rit};
const expected={[sp]:replace(schema,q.imp,q.newImp),[ap]:replace(auth,q.sync,q.newSync),[rp]:proposedRit};
// Parse the one-hunk-per-file patch, verify exact old context and expected new bytes.
const blocks=read('v2-source-orchestration/r068-integrated-persistence.patch').trimEnd().split(/(?=^diff --git )/m);
assert.equal(blocks.length,3);
const seen=new Set(),patched={};
for(const block of blocks){
 const lines=block.split('\n');if(lines.at(-1)==='')lines.pop();
 const m=/^diff --git a\/(.+) b\/(.+)$/.exec(lines[0]);assert(m&&m[1]===m[2]);const p=m[1];
 assert(Object.hasOwn(originals,p)&&!seen.has(p));seen.add(p);
 assert.equal(lines[1],'--- a/'+p);assert.equal(lines[2],'+++ b/'+p);
 const h=/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@$/.exec(lines[3]);assert(h);assert.equal(h[1],h[3]);
 const old=[],next=[];for(const l of lines.slice(4)){assert([' ','-','+'].includes(l[0]));if(l[0]!=='+')old.push(l.slice(1));if(l[0]!=='-')next.push(l.slice(1));}
 assert.equal(old.length,+h[2]);assert.equal(next.length,+h[4]);const src=originals[p].split('\n'),at=+h[1]-1;
 assert.deepEqual(src.slice(at,at+old.length),old);src.splice(at,old.length,...next);patched[p]=src.join('\n');assert.equal(patched[p],expected[p]);
}
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name);}
check('all three patch files exactly match tested source candidates',()=>assert.equal(seen.size,3));
function host(){
 const src=q.candidate+'\n'+read('atuned_src/engine/avatargraph.js')+'\nfunction studioScopeSync(){} function obV2Enabled(){return true;} function ritOwn(){return true;} function esc(s){return String(s);}\n'+q.newSync+'\n'+cut(patched[rp],'var RIT_V2_VIEW=','function ritRender(){')+';return {blankProfile,practiceDo,validateProfile,bindStore,pStore,pPersist,pSave,profileSyncImport,ritV2HTML,ritV2Act,key:PKEY,set(list){PROFILES=list;CURP=list[0]||null},current(){return CURP}};';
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
console.log(n+' R068 checks: patch parity and combined actual engine/host seams; simulated storage, not native application.');
