'use strict';
// V2-P01 isolated candidate, not in product manifest. Run from MOB root.
// Actual engine used in test memory only. No persisted writes.
function avatarCandidate(source){
 const replace=(a,b)=>{if(source.split(a).length!==2)throw Error('Avatar source drift: '+a.slice(0,50));source=source.replace(a,b)};
 replace("function verdict(p,id){","function verdict(p,id,validEdges){");
 replace(" var yes=false,no=false,arr=p&&p.story&&Array.isArray(p.story.entries)?p.story.entries:[];"," var yes=validEdges.some(function(x){return x.to==='pattern:'+id&&kind(x.from)==='story'&&x.edge==='supports'&&x.src==='user_confirmed';}),no=false,arr=p&&p.story&&Array.isArray(p.story.entries)?p.story.entries:[];");
 replace(" if(Array.isArray(o.yes)&&o.yes.some(function(x){return String(x)===id;}))yes=true;\n","");
 replace("function safeNode(n,p){","function safeNode(n,p,validEdges){");
 replace("verdict(p,id):'not_recorded'","verdict(p,id,validEdges):'not_recorded'");
 replace(" g.edges.forEach(function(x){"," var currentEdges;\n try{if(typeof e.traceStorySupportReadEdges!=='function'||typeof e.traceStoryIds!=='function')return base('unavailable','Current story evidence filter unavailable.');\n  var ids=e.traceStoryIds(p),entries=(p.story&&p.story.entries)||[];\n  currentEdges=e.traceStorySupportReadEdges(g,p).filter(function(x){\n   if(!x||x.edge!=='supports'||kind(x.from)!=='story'||kind(x.to)!=='pattern')return true;\n   var idx=ids.indexOf(x.from.slice(6)),entry=idx<0?null:entries[idx];\n   if(!entry)return false;\n   var ob=entry.ob;return !(ob&&Array.isArray(ob.no)&&ob.no.some(function(n){return String(n)===x.to.slice(8);}));});\n }catch(err){return base('unavailable','Current story evidence filter failed.');}\n currentEdges.forEach(function(x){");
 replace("verdict(p,String(n.id));","verdict(p,String(n.id),validEdges);");
 replace("safeNode(n,p);","safeNode(n,p,validEdges);");
 return source;
}
function avatarTests(E,source,avatarCandidate){
 const p=E.blankProfile('Fixture');p.id='avatar-fixture';const t='2026-12-14T12:00:00.000Z';p.story.entries=[{t,text:'I feel ashamed when I speak up at work.',imprints:3,bands:{}}];
 const valid=x=>{const v=E.validateProfile(x);if(!v.ok)throw Error(v.errs);return v.profile};
 const base=valid(p),edit=E.traceEditAdd(base,{type:'story',id:t},'supports',{type:'pattern',id:'46'},'user_confirmed',t);if(!edit.ok)throw Error(edit.why);
 const q=valid({...base,trace:edit.trace}),clone=x=>JSON.parse(JSON.stringify(x));const patched=new Function(avatarCandidate(source)+'\nreturn AVATAR_GRAPH;')();
 const project=(x,engine=E)=>patched.project({authorized:true,profile:x,engine,selection:{kind:'pattern',id:'46'}});
 const status=x=>x.nodes.find(n=>n.key==='pattern:46')?.status||'absent';let n=0;const check=(c,s)=>{if(!c)throw Error(s);n++};
 check(status(project(q))==='confirmed','exact stored confirmation');
 check(project(q).evidence.confirmed===1,'count exact confirmation');
 const before=JSON.stringify(q);project(q);check(JSON.stringify(q)===before,'read only');
 const correction=clone(q);correction.story.entries[0].verdicts=[{seat:'solar',v:'fix',fix:'different feeling'}];const cv=project(valid(correction));check(status(cv)!=='confirmed'&&cv.evidence.storyLinks===0,'correction suppresses link');
 const no=clone(q);no.story.entries[0].ob={yes:[],no:[46]};check(status(project(valid(no)))!=='confirmed','explicit no overrides stored yes');
 const two=clone(q);two.story.entries.push({t:'2026-12-15T12:00:00.000Z',text:'I feel shame at work.',imprints:1,bands:{},ob:{yes:[],no:[46]}});check(status(project(valid(two)))==='conflicted','separate contrary story retained');
 const mirror=clone(base);mirror.story.entries[0].ob={yes:[46],no:[]};check(status(project(valid(mirror)))==='confirmed','onboarding mirror still works');
 const proto=E.practiceDo(base.practice,'protocol_add',{id:'p1',class:'release',target_patterns:['addr:46'],steps:[{type:'release',instruction:'Practice'}],generated_by:{system:'test',model_version:'0'}},t);if(!proto.ok)throw Error(proto.errs);
 const acc=E.practiceDo(proto.P,'protocol_accept',{id:'p1'},t);if(!acc.ok)throw Error(acc.errs);
 check(status(project(valid({...base,practice:acc.P})))!=='confirmed','ritual acceptance not belief confirmation');
 check(project(q,{...E,traceStorySupportReadEdges:undefined}).status==='unavailable','missing canonical filter fails closed');
 check(patched.project({authorized:false,profile:q,engine:E,selection:{kind:'pattern',id:'46'}}).status==='access_denied','authorization');
 return {passed:n,failed:0};
}
module.exports={avatarCandidate,avatarTests};
if(require.main===module){const fs=require('node:fs'),path=require('node:path');const m={exports:{}};new Function('module','exports',fs.readFileSync(path.resolve(process.env.ENGINE||'engine.js'),'utf8')+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH});')(m,m.exports);const E=m.exports;console.log(JSON.stringify(avatarTests(E,fs.readFileSync(path.resolve('atuned_src/engine/avatargraph.js'),'utf8'),avatarCandidate),null,2));}
