'use strict';
// Run from repository root: node v2-source-orchestration/run-candidates.cjs
const fs=require('node:fs');
const s=fs.readFileSync(process.env.ENGINE||'engine.js','utf8');
const avsrc=fs.readFileSync('atuned_src/engine/avatargraph.js','utf8');
const load=s=>{const m={exports:{}};new Function('module','exports',s+'\nObject.assign(module.exports,{traceStorySupportReadEdges,srcSafe,AVATAR_GRAPH,practiceMissRead,practiceInvestigate});')(m,m.exports);return m.exports};
const E=load(s),A=require('./avatar-candidate.cjs'),L=require('./loop-candidate.cjs'),pf=require('./preflight.cjs'),B=require('./becoming-handoff.cjs'),R=require('./release-handoff.cjs'),G=require('./consumer-integration-gate.cjs'),C=require('./compass-handoff.cjs'),J=require('./orchestration-join.cjs');
const patched=load(L.loopCandidate(s)),avatar=new Function(A.avatarCandidate(avsrc)+'\nreturn AVATAR_GRAPH;')();
const cases=[
 ['preflight',()=>pf.runTests(pf.preflight)],
 ['avatar',()=>A.avatarTests(E,avsrc,A.avatarCandidate)],
 ['release',()=>R.releaseTests(E,pf.preflight,R.releaseHandoff)],
 ['compass',()=>C.compassTests(E,pf.preflight,C.compassHandoff)],
 ['host',()=>require('./host-confirmation.cjs').hostTests(E,pf.preflight)],
 ['progression',()=>require('./ritual-progression.cjs').progressionTests(E)],
 ['loop',()=>L.parityTests(E,patched,avatar)],
 ['persistence',()=>require('./persistence-boundary.cjs').persistenceTests()],
 ['becoming',()=>B.tests(E,pf.preflight)],
 ['consumer',()=>G.tests(E,patched,avatar,pf.preflight)],
 ['writer',()=>require('./writer-coverage-gate.cjs').tests()],
 ['revision',()=>require('./revision-ticket.cjs').tests(E,B)],
 ['conflict',()=>require('./conflict-read.cjs').tests(E,patched,avatar)],
 ['join',()=>J.tests({E,patched,avatar,preflight:pf.preflight,consumerGate:G.consumerGate,releaseHandoff:R.releaseHandoff,becoming:B.becoming})],
 ['transaction',()=>require('./transaction-fixture.cjs').tests()],
 ['lifecycle',()=>require('./lifecycle-ticket.cjs').tests({E,patched,avatar,preflight:pf.preflight,consumerGate:G.consumerGate,orchestrate:J.orchestrate,releaseHandoff:R.releaseHandoff,becoming:B.becoming})],
 ['release-lifecycle',()=>require('./release-lifecycle.cjs').tests({E,patched,avatar,preflight:pf.preflight,consumerGate:G.consumerGate,orchestrate:J.orchestrate,releaseHandoff:R.releaseHandoff,becoming:B.becoming,ticket:require('./lifecycle-ticket.cjs').ticket})]
];
async function run(){let passed=0;const rows=[];for(const [name,fn] of cases){const r=await fn();if(!Number.isSafeInteger(r.passed)||r.passed<=0||r.failed)throw Error(name+' failed '+JSON.stringify(r));passed+=r.passed;rows.push({name,passed:r.passed});}return {passed,failed:0,rows,scope:'candidate tests only; standalone real-engine.cjs runs separately'};}
module.exports={run};
if(require.main===module)run().then(r=>console.log(JSON.stringify(r,null,2))).catch(e=>{console.error(e);process.exitCode=1;});
