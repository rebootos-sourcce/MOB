'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {evaluatePilot,evaluateRelease,REQUIRED_CI}=require('./studio-release-gate.cjs');
const commit='a'.repeat(40),artifactSha256='b'.repeat(64);
function pilot(){
 return {fixture:'human-pilot',commit,artifactSha256,observer:'independent-observer-fixture',participants:Array.from({length:5},(_,i)=>({id:'P0'+(i+1),consented:true,consentRef:'consent-fixture-'+i,observed:true,evidenceRef:'observation-fixture-'+i,os:'Windows 11 x64',cleanProfile:true,physicalMachine:true,synthetic:false,completed:i!==4,assisted:false,elapsedSeconds:120})),defects:[]};
}
test('shape pass is not provenance or actual acceptance',()=>{
 const p=evaluatePilot(pilot());assert.equal(p.evidenceStructurePass,true);assert.equal(p.unaided,4);assert.equal(p.provenanceVerified,false);
});
test('duplicate creators, synthetic runs, assistance and serious unresolved defects fail',()=>{
 for(const change of [p=>{p.participants[1].id=p.participants[0].id;},p=>{p.participants[0].synthetic=true;},p=>{p.participants[0].assisted=true;},p=>{p.participants[0].consented=false;},p=>{p.defects=[{id:'P0-defect',severity:'P0',status:'open',evidenceRef:'fixture'}];}]){
  const p=pilot();change(p);assert.equal(evaluatePilot(p).evidenceStructurePass,false);
 }
});
test('current incomplete board denies release, even with fixture evidence',()=>{
 const board=require('../docs/studio-mvp/milestones.json');
 const evidence={commit,artifactSha256,pilot:pilot(),checks:Object.fromEntries(REQUIRED_CI.map(k=>[k,{result:'PASS',commit,reference:'fixture',reviewer:'fixture'}])),ownerApproval:{approved:true,commit,artifactSha256,reference:'fixture',approver:'fixture'}};
 const result=evaluateRelease(board,evidence);assert.equal(result.evidenceStructurePass,false);assert.equal(result.publishAuthorized,false);assert.ok(result.errors.some(e=>e.includes('Independent acceptance')));
});
test('empty report cannot authorize anything',()=>{
 const result=evaluateRelease(require('../docs/studio-mvp/milestones.json'),{});
 assert.equal(result.evidenceStructurePass,false);assert.equal(result.publishAuthorized,false);
});
