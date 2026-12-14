'use strict';
// Read-only integration gate; no automatic choice when stories conflict.
function consumerGate(p,id,E,avatar,pf,req){
 const no=reason=>({ok:false,reason,writeAuthority:'NONE'});
 if(!p||!req||req.authorized!==true||req.activeProfileId!==p.id||!Number.isSafeInteger(id))return no('unauthorized');
 try{
  const a=avatar.project({authorized:true,profile:p,engine:E,selection:{kind:'pattern',id:String(id)}});
  const l=E.loopRead(p).patterns.find(x=>String(x.id)===String(id)),v=a.nodes.find(x=>x.key==='pattern:'+id);
  if(v?.status==='conflicted')return {ok:true,status:'clarification_required',writeAuthority:'NONE'};
  const confirmed=v?.status==='confirmed',loopConfirmed=l?.state==='confirmed';
  if(confirmed!==loopConfirmed)return no('consumer_disagreement');
  if(!confirmed)return no('unconfirmed_or_unavailable');
  const g=pf({...req,profile:p,patternId:id},E);
  if(!g.ok)return no(g.reason);
  return {ok:true,status:'eligible_for_proposal',writeAuthority:'NONE'};
 }catch(_){return no('projection_failed');}
}
function tests(E,patched,avatar,pf){
 const t='2026-12-14T12:00:00.000Z',clone=x=>JSON.parse(JSON.stringify(x));
 const valid=p=>{const r=E.validateProfile(p);if(!r.ok)throw Error(r.errs);return r.profile};
 let p=E.blankProfile('QA fixture');p.id='qa';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{}}];p=valid(p);
 const req={authorized:true,userSelected:true,saved:true,activeProfileId:'qa',storyId:t,objective:'release'};
 const call=(q,r=req,eng=patched,av=avatar)=>consumerGate(q,46,eng,av,pf,r);
 let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++};
 ck(!call(p,{...req,activeProfileId:'other'}).ok,'profile isolation');
 ck(!call(p,{...req,authorized:false}).ok,'authorization');
 ck(!call(p).ok,'inference not belief');
 let ed=E.traceEditAdd(p,{type:'story',id:t},'supports',{type:'pattern',id:'46'},'user_confirmed',t);if(!ed.ok)throw Error(ed.why);
 p=valid({...p,trace:ed.trace});let before=JSON.stringify(p);
 ck(call(p).status==='eligible_for_proposal','exact confirmation');
 ck(JSON.stringify(p)===before,'pure read');
 ck(!call(p,{...req,saved:false}).ok,'unsaved refused');
 ck(!call(p,{...req,storyId:'other'}).ok,'unknown story');
 let q=clone(p);q.story.entries[0].verdicts=[{seat:'solar',v:'fix',fix:'different feeling'}];q=valid(q);ck(!call(q).ok,'correction');
 q=clone(p);q.story.entries[0].ob={yes:[],no:[46]};q=valid(q);ck(!call(q).ok,'same story no');
 q=clone(p);q.story.entries.push({t:'2026-12-13T12:00:00.000Z',text:'I feel ashamed at work.',imprints:1,bands:{},ob:{yes:[],no:[46]}});q=valid(q);
 ck(call(q).status==='clarification_required','separate contrary story');
 ck(patched.loopRead(q).patterns.find(x=>x.id==='46')?.state==='confirmed','remaining Loop conflict display gap observed');
 ck(call(valid(JSON.parse(JSON.stringify(p)))).status==='eligible_for_proposal','serialized record reload');
 ck(!call(p,req,{...patched,loopRead:()=>({patterns:[]})}).ok,'disagreement blocked');
 ck(!call(p,req,patched,{project:()=>{throw Error('fixture')}}).ok,'projection exception');
 return {passed:n,failed:0};
}
module.exports={consumerGate,tests};
if(require.main===module){const fs=require('node:fs'),source=fs.readFileSync(process.env.ENGINE||'engine.js','utf8'),load=s=>{const m={exports:{}};new Function('module','exports',s+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);return m.exports};const av=require('./avatar-candidate.cjs').avatarCandidate(fs.readFileSync('atuned_src/engine/avatargraph.js','utf8'));console.log(tests(load(source),load(require('./loop-candidate.cjs').loopCandidate(source)),new Function(av+'\nreturn AVATAR_GRAPH;')(),require('./preflight.cjs').preflight));}
