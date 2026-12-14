'use strict';
// In-memory loop source candidate, not a production edit.
function loopCandidate(source){
 const a="if(e.src==='user_confirmed'&&!confirmedBy)confirmedBy=typeOf(e.from===k?e.to:e.from);";
 const b="if(e.src==='user_confirmed'&&e.edge==='supports'&&e.to===k&&typeOf(e.from)==='story'&&!confirmedBy){var en=sourceByStory[e.from],ob=en&&en.ob;if(en&&!(ob&&Array.isArray(ob.no)&&ob.no.some(function(v){return String(v)===String(n.id); })))confirmedBy='story';}";
 if(source.split(a).length!==2)throw Error('loop source drift');
 return source.replace(a,b);
}
function parityTests(E,patched,avatar){
 const t='2026-12-14T12:00:00.000Z',clone=x=>JSON.parse(JSON.stringify(x));let n=0;
 const ck=(x,s)=>{if(!x)throw Error(s);n++},valid=p=>{const v=E.validateProfile(p);if(!v.ok)throw Error(v.errs);return v.profile};
 const base=()=>{const p=E.blankProfile('V2 test');p.id='p1';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{}}];return valid(p)};
 const ap=q=>avatar.project({authorized:true,profile:q,engine:patched,selection:{kind:'pattern',id:'46'}}),ls=q=>patched.loopRead(q).patterns.find(x=>x.id==='46')?.state,as=q=>ap(q).nodes.find(n=>n.key==='pattern:46')?.status;
 let p=base();const ed=E.traceEditAdd(p,{type:'story',id:t},'supports',{type:'pattern',id:'46'},'user_confirmed',t);if(!ed.ok)throw Error(ed.why);p=valid({...p,trace:ed.trace});
 ck(ls(p)==='confirmed'&&as(p)==='confirmed','exact link parity');
 let q=clone(p);q.story.entries[0].verdicts=[{seat:'solar',v:'fix',fix:'different feeling'}];q=valid(q);ck(ls(q)!=='confirmed'&&as(q)!=='confirmed','correction parity');
 q=clone(p);q.story.entries[0].ob={yes:[],no:[46]};q=valid(q);ck(ls(q)!=='confirmed'&&as(q)!=='confirmed','explicit no parity');
 let P=base().practice;for(const [act,args] of [['protocol_add',{id:'p1',class:'release',target_patterns:['addr:46'],steps:[{type:'release',instruction:'Practice'}],generated_by:{system:'test',model_version:'0'}}],['protocol_accept',{id:'p1'}]]){const r=E.practiceDo(P,act,args,t);if(!r.ok)throw Error(r.errs);P=r.P;}
 q=valid({...base(),practice:P});ck(E.loopRead(q).patterns.find(x=>x.id==='46')?.state==='confirmed','baseline defect reproduced');ck(ls(q)!=='confirmed'&&as(q)!=='confirmed','accepted protocol not belief');
 const before=JSON.stringify(q);ls(q);ap(q);ck(JSON.stringify(q)===before,'read only');
 q=base();q.story.entries[0].ob={yes:[46],no:[]};q=valid(q);ck(ls(q)==='confirmed'&&as(q)==='confirmed','onboarding preserved');
 return {passed:n,failed:0};
}
module.exports={loopCandidate,parityTests};
if(require.main===module){const fs=require('node:fs'),source=fs.readFileSync(process.env.ENGINE||'engine.js','utf8'),load=s=>{const m={exports:{}};new Function('module','exports',s+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);return m.exports};const av=require('./avatar-candidate.cjs').avatarCandidate(fs.readFileSync('atuned_src/engine/avatargraph.js','utf8'));console.log(parityTests(load(source),load(loopCandidate(source)),new Function(av+'\nreturn AVATAR_GRAPH;')()));}
