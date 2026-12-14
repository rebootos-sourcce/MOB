'use strict';
// Isolated read model for orchestration, not a production Loop/Avatar patch.
// Preserve the distinction between contrary stories and a corrected story.
// Neither consumer's own counters are rewritten or persisted.
function conflictRead(p,id,E,avatar){
 const no=reason=>({ok:false,reason,writeAuthority:'NONE'});
 try{
  const a=avatar.project({authorized:true,profile:p,engine:E,selection:{kind:'pattern',id:String(id)}});
  const l=E.loopRead(p),v=a.nodes.find(x=>x.key==='pattern:'+id),row=l.patterns.find(x=>String(x.id)===String(id));
  if(v?.status==='conflicted')return {ok:true,status:'clarification_required',next:null,writeAuthority:'NONE'};
  if((v?.status==='confirmed')!==(row?.state==='confirmed'))return no('consumer_disagreement');
  if(v?.status!=='confirmed')return {ok:true,status:'unconfirmed',next:null,writeAuthority:'NONE'};
  return {ok:true,status:'confirmed',next:null,writeAuthority:'NONE'};
 }catch(_){return no('projection_unavailable');}
}
function tests(E,patched,avatar){
 const t='2026-12-14T12:00:00.000Z',clone=x=>JSON.parse(JSON.stringify(x));
 const valid=p=>{const v=E.validateProfile(p);if(!v.ok)throw Error(v.errs);return v.profile};
 let p=E.blankProfile('fixture');p.id='qa';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{}}];p=valid(p);
 const call=(q,e=patched,a=avatar)=>conflictRead(q,46,e,a);let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++};
 ck(call(p).status==='unconfirmed','inferred only');
 const ed=E.traceEditAdd(p,{type:'story',id:t},'supports',{type:'pattern',id:'46'},'user_confirmed',t);if(!ed.ok)throw Error(ed.why);
 p=valid({...p,trace:ed.trace});ck(call(p).status==='confirmed','confirmed exact link');
 let q=clone(p);q.story.entries.push({t:'2026-12-13T12:00:00.000Z',text:'I feel ashamed at work.',imprints:1,bands:{},ob:{yes:[],no:[46]}});q=valid(q);
 const before=JSON.stringify(q);ck(call(q).status==='clarification_required','separate conflicting story');ck(call(q).next===null,'no automatic action');ck(JSON.stringify(q)===before,'read only');
 ck(call(valid(JSON.parse(before))).status==='clarification_required','reload preserves conflict');
 q=clone(p);q.story.entries[0].ob={yes:[],no:[46]};q=valid(q);ck(call(q).status!=='confirmed','same-story no');
 q=clone(p);q.story.entries[0].verdicts=[{seat:'solar',v:'fix',fix:'different feeling'}];q=valid(q);ck(call(q).status!=='confirmed','correction');
 ck(!call(p,{...patched,loopRead:()=>({patterns:[]})}).ok,'disagreement');
 ck(!call(p,patched,{project:()=>{throw Error('test')}}).ok,'unavailable');
 return {passed:n,failed:0};
}
module.exports={conflictRead,tests};
if(require.main===module){const fs=require('node:fs'),source=fs.readFileSync(process.env.ENGINE||'engine.js','utf8'),load=s=>{const m={exports:{}};new Function('module','exports',s+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);return m.exports};const av=require('./avatar-candidate.cjs').avatarCandidate(fs.readFileSync('atuned_src/engine/avatargraph.js','utf8'));console.log(tests(load(source),load(require('./loop-candidate.cjs').loopCandidate(source)),new Function(av+'\nreturn AVATAR_GRAPH;')()));}
