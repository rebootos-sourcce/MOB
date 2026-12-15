'use strict';
// Framework planner, not a replacement for current Journal composition.
module.exports=function dialoguePlanner(E,context,evidence){
 function plan(token,live,controls){
  const s=context.read(token,live);if(!s)return {status:'stale',move:'hold'};
  if(s.read.state==='held')return {status:'held',move:'safe'};
  if(s.read.state==='empty')return {status:'ready',move:'open',question:null};
  const data=evidence.resolve(token,live);if(data.status!=='ready')return {status:data.status,move:'hold'};
  const c=controls||{}, base=E.srcTurn(data.heard,{typed:!!data.text.trim(),passed:c.passed===true});
  let move=base.move,seat=base.seat||null;
  const claim=seat&&data.ledger.claims[seat];
  if(move==='ask'&&claim&&['rejected','corrected','uncertain','unsure'].includes(claim.state)){move='listen';seat=null;}
  if((c.vent===true||c.listenPause===true)&&(move==='ask'||move==='listen')){move='vent';seat=null;}
  // The host must supply the exact latest turn span; a made-up act cannot bypass a question.
  const start=c.latestStart,end=c.latestEnd;
  let act=null;
  if(Number.isInteger(start)&&Number.isInteger(end)&&start>=s.subjectStart&&end===s.text.length&&end>start)act=E.srcAct(s.text.slice(start,end));
  if(act&&(move==='ask'||move==='listen')){move='listen';seat=null;}
  const question=move==='ask'?E.srcNext(data.dimensions,Array.isArray(c.asked)?c.asked:[],Array.isArray(c.askable)?c.askable:[]):null;
  return {status:'ready',move,seat,question,act:act?act.act:null};
 }
 return Object.freeze({plan});
};
