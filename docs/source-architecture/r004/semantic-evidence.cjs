'use strict';
// Reuse the existing ledger; this stage deliberately does not implement a second ledger.
module.exports=function semanticEvidence(E,context){
 function resolve(token,live){
  const s=context.read(token,live);if(!s)return {status:'stale'};
  if(s.read.state!=='raw')return {status:s.read.state};
  // Full-entry verdicts cannot be projected onto a sliced subject without
  // an exact scope contract. Refuse this candidate path rather than guess.
  if(s.subjectStart&&s.verdicts.length)return {status:'verdict_scope_unresolved'};
  if(s.verdicts.some(v=>!E.evVerdictOk(v,true).ok))return {status:'invalid_verdict'};
  const text=s.text.slice(s.subjectStart);
  const ledger=E.evLedger(text,s.entries,{active:s.active,verdicts:s.verdicts});
  if(!ledger||!Array.isArray(ledger.ev)||!ledger.claims)return {status:'ledger_unavailable'};
  // IDs are ledger-local only; never claim durable cross-story identity.
  const observed=ledger.ev.filter(e=>e&&Number.isInteger(e.s)&&Number.isInteger(e.e)&&e.s>=0&&e.e>=e.s&&e.e<=text.length&&e.text===text.slice(e.s,e.e)).map(e=>({id:e.id,kind:e.kind,said:e.said,seat:e.seat||null,start:e.s,end:e.e,quote:e.text}));
  const claims=Object.keys(ledger.claims).map(seat=>({seat,state:ledger.claims[seat].state}));
  return {status:'ready',text,ledger,observed,claims,dimensions:s.read.dimensions,heard:s.read.heard,scope:s.read.scope};
 }
 return Object.freeze({resolve});
};
