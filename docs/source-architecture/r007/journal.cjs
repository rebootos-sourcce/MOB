'use strict';
// Replaces R006 ledger-only candidate; scoped heard and ledger share one parse.
// Unscoped STR.heard remains authoritative. No history or scoped verdict changes.
const J=require('../r006/journal.cjs');
const heardOriginal="function srcHeardNow(){\n if(!SRC_FROM)return STR.heard||srcHear(ST_TEXT,null);\n if(srcSafe(ST_TEXT))return srcHear(ST_TEXT,null);\n return srcHear(srcConvText(),srcPrior(srcHistoryEntries()),ST_ACTIVE);}";
const core=String.raw`var SRC_ARCH_READ=null;
function srcArchReadNow(){
 try{
  if(typeof srcTurnAnalysis!=='function'||!stMine()||showOnly()||!ST_OWN||
   srcHistoryAllowed(SRC_HISTORY_GRANT)||typeof ST_TEXT!=='string'||ST_TEXT.length>40000||
   !ST_TEXT.trim()||srcSafe(ST_TEXT)||!Number.isInteger(SRC_FROM)||SRC_FROM<0||
   SRC_FROM>ST_TEXT.length||!Array.isArray(SRC_VERDICTS)||SRC_VERDICTS.length>100||
   (SRC_FROM&&SRC_VERDICTS.length)||!Array.isArray(SRC_LOG))return null;
  var asked=SRC_LOG.map(function(r){return r.seat;}).filter(Boolean);
  if(asked.length>200)return null;
  var k=JSON.stringify([ST_TEXT,SRC_FROM,ST_ACTIVE||null,SRC_VERDICTS,asked]);
  if(k.length>200000)return null;
  if(SRC_ARCH_READ&&SRC_ARCH_READ.owner===ST_OWN&&SRC_ARCH_READ.key===k)return SRC_ARCH_READ;
  var a=srcTurnAnalysis(ST_TEXT,[],{subjectStart:SRC_FROM,active:ST_ACTIVE,verdicts:SRC_VERDICTS,asked:asked});
  if(a.state!=='raw'||!a.read||!a.ledger)return null;
  return SRC_ARCH_READ={owner:ST_OWN,key:k,analysis:a};
 }catch(e){return null;}
}
function srcHeardNow(){
 if(!SRC_FROM)return STR.heard||srcHear(ST_TEXT,null);
 if(srcSafe(ST_TEXT))return srcHear(ST_TEXT,null);
 var a=srcArchReadNow();if(a)return a.analysis.read.heard;
 SRC_ARCH_READ=null;
 return srcHear(srcConvText(),srcPrior(srcHistoryEntries()),ST_ACTIVE);}
function srcLedgerNow(){
 var a=srcArchReadNow();
 if(a){SRC_LEDGER=a.analysis.ledger;SRC_LEDGER_K='arch2\u0000'+a.key;return SRC_LEDGER;}
 if(SRC_ARCH_READ||String(SRC_LEDGER_K).indexOf('arch2\u0000')===0){SRC_ARCH_READ=null;SRC_LEDGER=null;SRC_LEDGER_K='';}
 var held=srcSafe(ST_TEXT), t=held?ST_TEXT:srcConvText(), ents=held?[]:srcHistoryEntries();
 var asked=SRC_LOG.map(function(r){return r.seat;}).filter(Boolean);
 var k=t+'\u0000'+ents.length+'\u0000'+JSON.stringify(ST_ACTIVE||null)+'\u0000'+JSON.stringify(SRC_VERDICTS)+'\u0000'+asked.join();
 if(!SRC_LEDGER||k!==SRC_LEDGER_K){
  SRC_LEDGER=evLedger(t,ents,{active:ST_ACTIVE, verdicts:SRC_VERDICTS, asked:asked}); SRC_LEDGER_K=k;}
 return SRC_LEDGER;}
`;
function one(s,a,b){if(s.split(a).length!==2)throw Error('Journal source anchor drift');return s.replace(a,()=>b);}
function install(s){s=one(s,heardOriginal+'\n'+J.original,core.trimEnd());
 // Reset even when a new entry has the exact same text.
 return one(s,"function srcFresh(){","function srcFresh(){SRC_ARCH_READ=null;");}
module.exports={install,core,heardOriginal,pin:J.pin};
