'use strict';
// Exact-source delta after R008. No new planner, no changes to its wording.
const J=require('../r008/journal-freshness.cjs'),D=require('../r008/question-coverage.cjs');
function swap(s,a,b){if(s.split(a).length!==2)throw Error('R009 anchor drift: '+a.slice(0,100));return s.replace(a,()=>b);}
function install(s){
 s=D.install(J.install(s));
 const old=" var k=[ST_TEXT,SRC_FROM,SRC_CHAT.length,JSON.stringify(SRC_VERDICTS),SRC_PASSED,turn.seat,turn.why,turn.mentions,srcLedgerNow()===SRC_LEDGER&&SRC_LEDGER_K].join('\\u0000');\n if(k===SRC_ASK_K&&SRC_VET)return SRC_ASK_V;\n SRC_ASK_V=srcAskBuild(turn,heard); SRC_ASK_K=k; return SRC_ASK_V;}";
 const next=" var k=null;try{srcLedgerNow();k=JSON.stringify([ST_TEXT,SRC_FROM,SRC_CHAT.map(function(r){return [r.w,r.key,r.q,r.scope,r.a];}),SRC_VERDICTS,SRC_PASSED,turn,heard&&heard.top&&heard.top.words,SRC_LEDGER_K]);}catch(e){}\n if(k&&k.length<=200000&&k===SRC_ASK_K&&SRC_VET)return SRC_ASK_V;\n SRC_ASK_V=srcAskBuild(turn,heard);SRC_ASK_K=k&&k.length<=200000?k:'';return SRC_ASK_V;}";
 s=swap(s,old,next);
 // The verifier is authoritative. Cache the exact input, not an alias for any
 // non-current ledger. Do not serialize unknown/cyclic inputs into the cache.
 const begin=" var k=[ctx.kind||'talk',s,ctx.text||'',ctx.target===undefined?'\\u0001':ctx.target,!!ctx.passed,!!ctx.no,ctx.last||'',\n  (ctx.asked||[]).join('\\u0002'),ctx.ledger&&ctx.ledger===SRC_LEDGER?SRC_LEDGER_K:(ctx.ledger?'L':'')].join('\\u0000');\n // Distinct turn boundaries must not reuse a cached joined-text verdict.\n if(Array.isArray(ctx.evidenceTurns))k=JSON.stringify([k,ctx.evidenceTurns]);\n if(SRC_LINE_SEEN.hasOwnProperty(k))return SRC_LINE_SEEN[k];\n if(++SRC_LINE_SEEN_N>600){SRC_LINE_SEEN={}; SRC_LINE_SEEN_N=1;}";
 const end=" return (SRC_LINE_SEEN[k]=r.ok);}";
 s=swap(s,"var SRC_LINE_TALLY={checked:0, held:0, rules:{}}, SRC_LINE_SEEN={}, SRC_LINE_SEEN_N=0;","var SRC_LINE_TALLY={checked:0, held:0, rules:{}}, SRC_LINE_SEEN={}, SRC_LINE_SEEN_N=0,SRC_ARCH_LINE_BYTES=0;\nfunction srcArchClearApprovalCaches(){SRC_ARCH_READ=null;SRC_LEDGER=null;SRC_LEDGER_K='';SRC_ASK_K='';SRC_ASK_V='';SRC_VET=null;SRC_LINE_SEEN={};SRC_LINE_SEEN_N=0;SRC_ARCH_LINE_BYTES=0;}");
 s=swap(s,begin," var k=null;try{k=JSON.stringify([s,ctx]);if(k.length>200000)k=null;}catch(e){}\n if(k!==null&&Object.prototype.hasOwnProperty.call(SRC_LINE_SEEN,k))return SRC_LINE_SEEN[k];\n if(k!==null&&(SRC_LINE_SEEN_N>=600||SRC_ARCH_LINE_BYTES+k.length>1000000)){SRC_LINE_SEEN={};SRC_LINE_SEEN_N=0;SRC_ARCH_LINE_BYTES=0;}");
 s=swap(s,end," if(k!==null){SRC_LINE_SEEN[k]=r.ok;SRC_LINE_SEEN_N++;SRC_ARCH_LINE_BYTES+=k.length;}return r.ok;}");
 s=swap(s,"function srcFresh(){SRC_ARCH_READ=null;","function srcFresh(){srcArchClearApprovalCaches();");
 s=swap(s," SRC_LEDGER=null; SRC_LEDGER_K=''; STR.heard=null;"," srcArchClearApprovalCaches(); STR.heard=null;");
 return s;
}
module.exports={install};
