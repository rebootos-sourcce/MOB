'use strict';
// Deterministic planning and evidence validation, not an autonomous coding agent.
const STATES=new Set(["NOT_STARTED","IN_PROGRESS","BLOCKED","PASSED","REVIEWED_PENDING_QA","IMPLEMENTED_PENDING_QA","PARTIAL_PENDING_QA"]);
function analyze(board){
  if(!board||!Array.isArray(board.milestones)||!board.milestones.length)throw Error("missing milestones");
  const map=new Map(),ids=new Set();
  let weights=0,total=0,accepted=0,weighted=0;
  for(const m of board.milestones){
    if(typeof m.id!=="string"||map.has(m.id)||!Array.isArray(m.depends_on)||!Array.isArray(m.tasks)||!m.tasks.length||typeof m.weight!=="number"||!Number.isFinite(m.weight)||m.weight<=0)throw Error("invalid milestone");
    map.set(m.id,m);weights+=m.weight;
    let count=0;
    for(const t of m.tasks){
      if(typeof t.id!=="string"||ids.has(t.id)||!STATES.has(t.status)||!Array.isArray(t.evidence))throw Error("invalid task");
      ids.add(t.id);total++;
      if(t.status==="PASSED"){
        if(!t.evidence.some(e=>e.kind==="independent_acceptance"&&e.result==="PASS"&&typeof e.reviewer==="string"&&e.reviewer!==m.owner&&e.reviewer.trim()&&typeof e.commit==="string"&&/^[a-f0-9]{40}$/.test(e.commit)&&typeof e.reference==="string"&&e.reference.trim()))throw Error("unverified acceptance: "+t.id);
        count++;accepted++;
      }
    }
    weighted+=m.weight*count/m.tasks.length;
  }
  if(Math.abs(weights-100)>0.000001)throw Error("weights must total 100");
  const visited=new Set(),visiting=new Set();
  function visit(id){
    if(visiting.has(id))throw Error("dependency cycle: "+id);
    if(visited.has(id))return;
    const m=map.get(id);if(!m)throw Error("unknown dependency: "+id);
    visiting.add(id);for(const dep of m.depends_on)visit(dep);visiting.delete(id);visited.add(id);
  }
  for(const id of map.keys())visit(id);
  const complete=m=>m.tasks.every(t=>t.status==="PASSED");
  const ready=[],waiting=[],review=[],blocked=[];
  for(const m of board.milestones){
    const unmet=m.depends_on.filter(id=>!complete(map.get(id)));
    for(const t of m.tasks){
      if(t.status==="PASSED"){if(unmet.length)throw Error("accepted task before dependency: "+t.id);continue;}
      const item={milestone:m.id,id:t.id,owner:m.owner,title:t.title,status:t.status,unmet};
      if(t.status==="BLOCKED")blocked.push(item);
      else if(unmet.length)waiting.push(item);
      else if(t.status.endsWith("_PENDING_QA"))review.push(item);
      else ready.push(item);
    }
  }
  return {total,accepted,weightedProgress:Number(weighted.toFixed(2)),complete:accepted===total,ready,review,blocked,waiting};
}
module.exports={analyze};
if(require.main===module){
 const fs=require('node:fs');const path=require('node:path');
 try{
  const board=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/studio-mvp/milestones.json'),'utf8'));
  const r=analyze(board);
  console.log(JSON.stringify(r,null,2));
 }catch(error){console.error(error.message);process.exitCode=1;}
}
