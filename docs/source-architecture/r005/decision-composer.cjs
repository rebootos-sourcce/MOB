'use strict';
// Existing question composers supplied by host; no arbitrary question text approval.
module.exports=function decisionComposer(E,session,templates){
 const approvals=new WeakMap(),dims=['trigger','contact','feeling','body','prediction','behaviour','meaning'];
 function plan(token,live,c){
  const q=session.read(token,live);if(!q)return {status:'stale',move:'hold'};
  const a=q.a,s=q.s;c=c||{};
  if(a.state==='held')return {status:'held',move:'safe'};
  if(a.state!=='raw')return {status:a.state,move:'hold'};
  const base=E.srcTurn(a.read.heard,{typed:true,passed:c.passed===true});
  let move=base.move,seat=base.seat||null;
  const claim=seat&&a.ledger.claims[seat];
  if(move==='ask'&&claim&&['rejected','corrected','unknown'].includes(claim.state)){move='listen';seat=null;}
  if((c.vent===true||c.listenPause===true)&&(move==='ask'||move==='listen')){move='vent';seat=null;}
  let act=null;
  if(Number.isInteger(c.latestStart)&&c.latestStart>=s.subjectStart&&c.latestStart<s.text.length&&c.latestEnd===s.text.length)act=E.srcAct(s.text.slice(c.latestStart,c.latestEnd));
  if(act&&(move==='ask'||move==='listen')){move='listen';seat=null;}
  const allowed=dims.filter(k=>typeof templates[k]==='function'&&(!Array.isArray(c.askable)||c.askable.includes(k)));
  const dimension=move==='ask'?E.srcNext(a.read.dimensions,Array.isArray(c.asked)?c.asked:[],allowed):null;
  return {status:'ready',move,seat,dimension,act:act?act.act:null};
 }
 function approve(token,live,c,line){
  try{
   const p=plan(token,live,c),q=session.read(token,live);
   if(!q||p.status!=='ready'||p.move==='open'||p.move==='hold')return null;
   const text=q.s.text.slice(q.s.subjectStart);let candidate;
   if(p.move==='ask'){
    if(!p.dimension||typeof templates[p.dimension]!=='function')return null;
    candidate=templates[p.dimension]('',null);
    if(line!==undefined&&line!==candidate)return null;
   }else{
    if(typeof line!=='string'||!line.trim()||/\?/.test(line))return null;
    candidate=line;
   }
   const v=E.srcVetLine(candidate,{kind:'talk',text,ledger:q.a.ledger,target:p.seat||null,family:p.move==='ask'?'dim':'say',dim:p.dimension||null,asked:(c||{}).askedLines||[],passed:p.move==='pass'});
   if(!v||v.ok!==true||!v.line)return null;
   const packet=Object.freeze({contract:'source-approved-local-2'});approvals.set(packet,{token,key:JSON.stringify(c||{}),line:v.line,decision:p});return packet;
  }catch(e){return null;}
 }
 function project(packet,token,live,c,surface){
  try{const p=approvals.get(packet);if(!p||p.token!==token||!session.read(token,live)||p.key!==JSON.stringify(c||{})||!['journal','voice'].includes(surface))return null;
   return Object.freeze({surface,text:p.line,sourceMark:true,decision:p.decision.move,writeAuthority:'none',action:'none'});
  }catch(e){return null;}
 }
 return Object.freeze({plan,approve,project});
};
