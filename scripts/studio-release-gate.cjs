'use strict';
// Evidence validation, not authority to certify participants, approve a
// release, tag, merge, or publish. A human must verify actual provenance.
const {analyze}=require('./studio-runner.cjs');
const commit=v=>typeof v==='string'&&/^[a-f0-9]{40}$/.test(v);
const sha=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
const ref=v=>typeof v==='string'&&v.trim().length>0&&v.length<=2048;
function evaluatePilot(report){
 const errors=[];
 if(!report||!commit(report.commit)||!sha(report.artifactSha256)||!ref(report.observer)||report.fixture!=='human-pilot')errors.push('Exact artifact and human observer evidence required');
 const rows=Array.isArray(report?.participants)?report.participants:[];
 if(rows.length!==5)errors.push('Five consenting creators required');
 const seen=new Set();
 for(const p of rows){
  if(!p||typeof p.id!=='string'||!/^P[0-9]{2,4}$/.test(p.id)||seen.has(p.id)){errors.push('Unique pseudonymous participant IDs required');continue;}
  seen.add(p.id);
  if(p.consented!==true||!ref(p.consentRef)||p.observed!==true||!ref(p.evidenceRef))errors.push('Consent and direct observation required: '+p.id);
  if(!['Windows 10 x64','Windows 11 x64'].includes(p.os)||p.cleanProfile!==true||p.physicalMachine!==true||p.synthetic!==false)errors.push('Real approved Windows profile required: '+p.id);
  if(typeof p.completed!=='boolean'||typeof p.assisted!=='boolean'||!Number.isFinite(p.elapsedSeconds)||p.elapsedSeconds<=0)errors.push('Incomplete outcome: '+p.id);
 }
 const completed=rows.filter(p=>p?.completed===true&&p.assisted===false).length;
 if(completed<4)errors.push('Fewer than four unaided completions');
 const defects=Array.isArray(report?.defects)?report.defects:null;
 if(!defects)errors.push('Defect register required, even if empty');
 else {
  const ids=new Set();
  for(const d of defects){
   if(!d||!ref(d.id)||ids.has(d.id)||!['P0','P1','P2','P3'].includes(d.severity)||!['open','resolved'].includes(d.status)||!ref(d.evidenceRef)){errors.push('Invalid defect record');continue;}
   ids.add(d.id);
   if(['P0','P1'].includes(d.severity)&&(d.status!=='resolved'||!ref(d.retestRef)||d.retestCommit!==report.commit))errors.push('Unresolved or unverified serious defect: '+d.id);
  }
 }
 return {evidenceStructurePass:errors.length===0,participants:rows.length,unaided:completed,errors,provenanceVerified:false};
}
const REQUIRED_CI=['isolated','windows-packaged','dependency-security','capture-soak','worker-staging','representative-asr','live-social'];
function evaluateRelease(board,evidence){
 const state=analyze(board),errors=[];
 if(!state.complete)errors.push('Independent acceptance missing: '+(state.total-state.accepted)+' tasks');
 if(!commit(evidence?.commit)||!sha(evidence?.artifactSha256))errors.push('Exact candidate commit and artifact digest required');
 const pilot=evaluatePilot(evidence?.pilot);
 if(!pilot.evidenceStructurePass||evidence?.pilot?.commit!==evidence?.commit||evidence?.pilot?.artifactSha256!==evidence?.artifactSha256)errors.push('Matching creator pilot evidence required');
 for(const key of REQUIRED_CI){
  const item=evidence?.checks?.[key];
  if(item?.result!=='PASS'||item.commit!==evidence?.commit||!ref(item.reference)||!ref(item.reviewer))errors.push('Missing passing candidate gate: '+key);
 }
 const owner=evidence?.ownerApproval;
 if(owner?.approved!==true||owner.commit!==evidence?.commit||owner.artifactSha256!==evidence?.artifactSha256||!ref(owner.reference)||!ref(owner.approver))errors.push('Explicit owner approval for exact candidate required');
 // This checks shape and consistency only. It cannot authenticate a person
 // or reference; even a structurally valid report needs actual review.
 return {evidenceStructurePass:errors.length===0,independentlyAccepted:state.accepted,total:state.total,errors,pilot,provenanceVerified:false,publishAuthorized:false};
}
module.exports={evaluatePilot,evaluateRelease,REQUIRED_CI};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 try{
  const board=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/studio-mvp/milestones.json'),'utf8'));
  const report=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,'../docs/studio-mvp/release-evidence-template.json'),'utf8'));
  const result=evaluateRelease(board,report);console.log(JSON.stringify(result,null,2));if(!result.evidenceStructurePass)process.exitCode=1;
 }catch(error){console.error(error.message);process.exitCode=1;}
}
