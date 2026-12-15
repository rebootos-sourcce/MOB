#!/usr/bin/env node
'use strict';
// Narrow actual Journal ledger consumer; no storyui write until lease granted.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const pin='abdc9e25d5d2b02e936f8abedbc63786e89ce7e2';
const original=String.raw`function srcLedgerNow(){
 var held=srcSafe(ST_TEXT), t=held?ST_TEXT:srcConvText(), ents=held?[]:srcHistoryEntries();
 var asked=SRC_LOG.map(function(r){return r.seat;}).filter(Boolean);
 var k=t+'\u0000'+ents.length+'\u0000'+JSON.stringify(ST_ACTIVE||null)+'\u0000'+JSON.stringify(SRC_VERDICTS)+'\u0000'+asked.join();
 if(!SRC_LEDGER||k!==SRC_LEDGER_K){
  SRC_LEDGER=evLedger(t,ents,{active:ST_ACTIVE, verdicts:SRC_VERDICTS, asked:asked}); SRC_LEDGER_K=k;}
 return SRC_LEDGER;}`;
const replacement=String.raw`var SRC_ARCH_LEDGER_OWNER=null;
function srcLedgerNow(){
 var held=srcSafe(ST_TEXT), t=held?ST_TEXT:srcConvText(), ents=held?[]:srcHistoryEntries();
 var asked=SRC_LOG.map(function(r){return r.seat;}).filter(Boolean);
 var k=t+'\u0000'+ents.length+'\u0000'+JSON.stringify(ST_ACTIVE||null)+'\u0000'+JSON.stringify(SRC_VERDICTS)+'\u0000'+asked.join();
 // R006: first eligible real consumer, private current entry only.
 // History, scoped verdicts, safety, nonowner and unsupported inputs keep legacy.
 var eligible=!held&&!!ST_TEXT.trim()&&typeof srcTurnAnalysis==='function'&&stMine()&&!showOnly()&&
  !srcHistoryAllowed(SRC_HISTORY_GRANT)&&ents.length===0&&Number.isInteger(SRC_FROM)&&SRC_FROM>=0&&
  (!SRC_FROM||!SRC_VERDICTS.length)&&ST_TEXT.length<=40000;
 if(eligible){
  k='arch1\u0000'+JSON.stringify([ST_TEXT,SRC_FROM,ST_ACTIVE||null,SRC_VERDICTS,asked]);
  if(SRC_LEDGER&&SRC_LEDGER_K===k&&SRC_ARCH_LEDGER_OWNER===ST_OWN)return SRC_LEDGER;
  var a=srcTurnAnalysis(ST_TEXT,[],{subjectStart:SRC_FROM,active:ST_ACTIVE,verdicts:SRC_VERDICTS,asked:asked});
  if(a.state==='raw'&&a.ledger){SRC_ARCH_LEDGER_OWNER=ST_OWN;SRC_LEDGER=a.ledger;SRC_LEDGER_K=k;return SRC_LEDGER;}
 }
 SRC_ARCH_LEDGER_OWNER=null;
 if(!SRC_LEDGER||k!==SRC_LEDGER_K){
  SRC_LEDGER=evLedger(t,ents,{active:ST_ACTIVE, verdicts:SRC_VERDICTS, asked:asked}); SRC_LEDGER_K=k;}
 return SRC_LEDGER;}`;
function install(s){assert.equal(s.split(original).length,2,'Journal anchor drift');return s.replace(original,()=>replacement);}
function blob(s){const b=Buffer.from(s);return crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');}
module.exports={install,original,replacement,pin};
if(require.main===module){
 const file=path.resolve(__dirname,'../../../atuned_src/ui/storyui.js'),s=fs.readFileSync(file,'utf8');
 assert.equal(blob(s),pin,'Journal source drift; obtain fresh lease and rebase');
 const out=install(s);new Function(out);
 if(process.argv.includes('--apply')){assert.ok(process.argv.includes('--journal-lease-confirmed'),'Claude lease required');fs.writeFileSync(file,out);}
 console.log('R006 Journal anchor and syntax checked; not browser acceptance');
}
