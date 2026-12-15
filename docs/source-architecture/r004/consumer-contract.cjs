'use strict';
// Single approved local projection for Journal/voice. No write, transport or UI.
module.exports=function consumerContract(E,context,evidence,planner){
 const packets=new WeakMap();
 function approve(token,live,controls,line){
  const decision=planner.plan(token,live,controls);
  if(decision.status!=='ready'||decision.move==='safe'||decision.move==='hold'||decision.move==='open')return null;
  const d=evidence.resolve(token,live);if(d.status!=='ready'||typeof line!=='string'||!line.trim())return null;
  // No questions while listening, venting, or passed. Existing verifier is
  // still required even for non-question lines.
  if(/\?/.test(line)&&decision.move!=='ask')return null;
  const v=E.srcVetLine(line,{kind:'talk',text:d.text,ledger:d.ledger,target:decision.seat||null,asked:(controls||{}).askedLines||[],passed:decision.move==='pass'});
  if(!v||v.ok!==true||typeof v.line!=='string'||!v.line)return null;
  const packet=Object.freeze({contract:'source-approved-local-1'});
  packets.set(packet,{token,line:v.line,decision,controlKey:JSON.stringify(controls||{})});return packet;
 }
 function project(packet,token,live,controls,surface){
  const p=packets.get(packet);
  if(!p||p.token!==token||!context.read(token,live)||p.controlKey!==JSON.stringify(controls||{}))return null;
  if(surface!=='journal'&&surface!=='voice')return null;
  return Object.freeze({surface,text:p.line,sourceMark:true,action:'none',writeAuthority:'none'});
 }
 return Object.freeze({approve,project});
};
