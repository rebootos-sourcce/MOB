'use strict';
// Bounded, single-session candidate. The host supplies authoritative live context.
module.exports=function evidenceSession(E){
 let current=null,seq=0;const issued=new WeakMap();
 const cap=200000;
 function json(x){const s=JSON.stringify(x);if(typeof s!=='string'||s.length>cap)throw Error('snapshot_limit');return s;}
 function snapshot(x){
  if(!x||typeof x.record!=='string'||!x.record||x.record.length>200||
   !Number.isSafeInteger(x.revision)||x.revision<0||!Number.isSafeInteger(x.consentGeneration)||x.consentGeneration<0||
   typeof x.text!=='string'||x.text.length>40000||!Number.isInteger(x.subjectStart)||x.subjectStart<0||x.subjectStart>x.text.length||
   !Array.isArray(x.verdicts||[])||!Array.isArray(x.askedSeats||[]))throw Error('invalid_context');
  const entries=x.historyAllowed===true?x.entries||[]:[];
  if(!Array.isArray(entries)||entries.length>200)throw Error('history_limit');
  const verdicts=x.verdicts||[],active=x.active||{};
  if(!active||typeof active!=='object'||Array.isArray(active)||verdicts.length>100||verdicts.some(v=>!E.evVerdictOk(v,true).ok))throw Error('invalid_verdict');
  return json({record:x.record,revision:x.revision,consentGeneration:x.consentGeneration,text:x.text,subjectStart:x.subjectStart,
   historyAllowed:x.historyAllowed===true,graphAllowed:x.graphAllowed===true,entries,verdicts,active,askedSeats:x.askedSeats||[]});
 }
 function begin(x){
  current=null;let key,s,a;
  try{key=snapshot(x);s=JSON.parse(key);a=E.srcTurnAnalysis(s.text,s.entries,{subjectStart:s.subjectStart,verdicts:s.verdicts,active:s.active,asked:s.askedSeats});}
  catch(e){return {status:'invalid_or_over_limit',token:null};}
  const token=Object.freeze({contract:'source-evidence-session-1',sequence:++seq});
  const rows=[],claims=[];
  if(a.ledger){
   const scoped=s.text.slice(s.subjectStart),seen=new Set();
   for(const r of a.ledger.ev){
    if(!r||typeof r.id!=='string'||seen.has(r.id))return {status:'invalid_evidence',token:null};seen.add(r.id);
    if(r.src==='earlier'){rows.push({id:r.id,origin:'history_count',seat:r.seat,count:r.count,span:null,ownership:'historical'});continue;}
    if(!Number.isInteger(r.s)||!Number.isInteger(r.e)||r.s<0||r.e<r.s||r.e>scoped.length||r.text!==scoped.slice(r.s,r.e))return {status:'invalid_evidence',token:null};
    rows.push({id:r.id,origin:r.src,kind:r.kind,seat:r.seat||null,span:{start:r.s+s.subjectStart,end:r.e+s.subjectStart},quote:r.text,ownership:r.unclear?'unclear':r.said,observation:'observed'});
   }
   for(const k of Object.keys(a.ledger.claims)){
    const c=a.ledger.claims[k],ids=(c.ev||[]).slice(),coherent=(c.coh||[]).slice();
    if(ids.concat(coherent).some(id=>!seen.has(id)))return {status:'invalid_evidence',token:null};
    claims.push({seat:k,state:c.state,evidenceIds:ids,coherentIds:coherent,confidence:null});
   }
  }
  issued.set(token,{key,s,a,rows,claims});current=token;return {status:a.state,token};
 }
 function read(token,live){try{const q=issued.get(token);return token===current&&q&&q.key===snapshot(live)?q:null;}catch(e){return null;}}
 function view(token,live){const q=read(token,live);return q?JSON.parse(json({state:q.a.state,rows:q.rows,claims:q.claims})):null;}
 function cancel(){current=null;}
 return Object.freeze({begin,read,view,cancel});
};
