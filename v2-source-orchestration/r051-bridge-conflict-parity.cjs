'use strict';
// Actual V2 bridge renderer and authorization guard; actual generated engine,
// simulated storage and card shell. Not native browser or full consumer parity.
const fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
const E=new Function('module','exports',fs.readFileSync('engine.js','utf8')+';return {blankProfile,validateProfile,srcSafe,traceFromRecord,traceStorySupportReadEdges,AVATAR_GRAPH,traceNeighbors,practiceTraceIntents};')({exports:{}},{});
const t='2026-12-14T12:00:00.000Z',other='2026-12-14T13:00:00.000Z',story='I feel ashamed and my chest is tight when I speak up at work.';
const x=code.indexOf('function obV2ReleaseReady('),y=code.indexOf('/* V2 Flow -> Embody',x),u=code.indexOf('function obBridgeCard('),v=code.indexOf('/* the bridge',u);
assert(x>=0&&y>x&&u>=0&&v>u);new Function(code);
const run=new Function('OB','CURP','obV2Context','STORE_BOUND','STORE','PKEY','validateProfile','srcSafe','traceFromRecord','traceStorySupportReadEdges','obYesSignal','obMini','obCard','obPlanMarks','obMiniSay','obGiftSay',code.slice(x,y)+code.slice(u,v)+';return {ready:obV2ReleaseReady([46]),html:obBridgeCard(),plan:OB.plan};');
let n=0;
for(const mode of ['confirmed','both-conflict','live-conflict','saved-conflict','unrelated-no','legacy-conflict']){
 const p=E.blankProfile('R051 fixture');p.id='r051';
 p.story.entries=[{t,text:story,imprints:3,bands:{},ob:{yes:[46],no:[]}}];
 const disk=JSON.parse(JSON.stringify(p));
 const no=addr=>({t:other,text:story+' Again.',imprints:3,bands:{},ob:{yes:[],no:[addr]}});
 if(['both-conflict','legacy-conflict','live-conflict'].includes(mode))p.story.entries.push(no(46));
 if(['both-conflict','legacy-conflict','saved-conflict'].includes(mode))disk.story.entries.push(no(46));
 if(mode==='unrelated-no'){p.story.entries.push(no(47));disk.story.entries.push(no(47));}
 const OB={door:'onboarding',v2Preview:mode!=='legacy-conflict',commit:{ok:true,k:1,saved:true,answersSaved:true,t,text:story}};
 const bytes=JSON.stringify([disk]),before=JSON.stringify(p);
 const out=run(OB,p,()=>true,true,{get:()=>bytes},'profiles',E.validateProfile,E.srcSafe,E.traceFromRecord,E.traceStorySupportReadEdges,()=>[46],()=>({ok:true,addrs:[46],lines:10}),(...a)=>a.join(' '),()=>'<span>10 lines</span>',()=>'',()=>'');
 const allowed=['confirmed','unrelated-no','legacy-conflict'].includes(mode);
 assert.equal(out.ready,allowed,mode);assert.equal(out.html.includes('data-ob="release"'),allowed,mode);
 assert.equal(!!out.plan,allowed,mode);assert.equal(out.html.includes('Review your confirmed patterns'),!allowed,mode);
 assert.equal(out.html.includes('10 lines'),allowed,mode);
 assert.equal(JSON.stringify(p),before,mode);
 for(const profile of [p,disk]){
  const g=E.AVATAR_GRAPH.project({authorized:true,profile,engine:E,selection:{kind:'pattern',id:46}});
  const expected=profile.story.entries.some(e=>e.ob.no.includes(46))?'conflicted':'confirmed';
  assert.equal(g.nodes.find(n=>n.key==='pattern:46').status,expected,mode);
 }
 console.log('PASS '+mode);n++;
}
console.log(n+' V2 bridge/Avatar conflict parity cases passed (simulated host).');
