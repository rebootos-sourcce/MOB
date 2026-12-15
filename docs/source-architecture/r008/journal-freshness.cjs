'use strict';
// Supersedes only R007 cache fallback. Equal history counts are not equal evidence.
// Do not persist historical data or introduce a new history index.
const R=require('../r007/journal.cjs');
function install(s){
 s=R.install(s);
 const a=" var k=t+'\\u0000'+ents.length+'\\u0000'+JSON.stringify(ST_ACTIVE||null)+'\\u0000'+JSON.stringify(SRC_VERDICTS)+'\\u0000'+asked.join();";
 const b=" var k;try{k=JSON.stringify([t,ents,ST_ACTIVE||null,SRC_VERDICTS,asked]);}catch(e){SRC_LEDGER=null;SRC_LEDGER_K='';return evLedger(t,ents,{active:ST_ACTIVE,verdicts:SRC_VERDICTS,asked:asked});}\n if(k.length>200000){SRC_LEDGER=null;SRC_LEDGER_K='';return evLedger(t,ents,{active:ST_ACTIVE,verdicts:SRC_VERDICTS,asked:asked});}";
 if(s.split(a).length!==2)throw Error('R008 Journal anchor drift');
 s=s.replace(a,()=>b);
 const held=" if(srcSafe(ST_TEXT))return srcHear(ST_TEXT,null);\n var a=srcArchReadNow();";
 if(s.split(held).length!==2)throw Error('R008 safety anchor drift');
 return s.replace(held,()=> " if(srcSafe(ST_TEXT)){SRC_ARCH_READ=null;SRC_LEDGER=null;SRC_LEDGER_K='';return srcHear(ST_TEXT,null);}\n var a=srcArchReadNow();");
}
module.exports={install};
