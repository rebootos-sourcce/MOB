'use strict';
// Session-only turn authority. Not authentication or durable record validation.
module.exports=function turnContext(E){
 const issued=new WeakMap();let current=null,seq=0;
 function snapshot(x){return JSON.stringify(x);}
 function valid(x){return !!x&&typeof x.record==='string'&&!!x.record&&Number.isSafeInteger(x.revision)&&x.revision>=0&&Number.isSafeInteger(x.consentGeneration)&&x.consentGeneration>=0&&typeof x.text==='string'&&Number.isInteger(x.subjectStart)&&x.subjectStart>=0&&x.subjectStart<=x.text.length;}
 function same(a,b){return valid(b)&&a.record===b.record&&a.revision===b.revision&&a.consentGeneration===b.consentGeneration&&a.text===b.text&&a.subjectStart===b.subjectStart&&a.historyAllowed===(b.historyAllowed===true)&&a.verdictKey===snapshot(b.verdicts||[])&&a.activeKey===snapshot(b.active||{})&&a.historyKey===snapshot(b.historyAllowed===true?b.entries||[]:[]);}
 function begin(x){
  current=null;
  if(!valid(x))return null;
  const token=Object.freeze({sequence:++seq,contract:'source-turn-context-1'});
  const entries=x.historyAllowed===true?JSON.parse(snapshot(x.entries||[])):[];
  const active=JSON.parse(snapshot(x.active||{})),verdicts=JSON.parse(snapshot(x.verdicts||[]));
  if(!Array.isArray(entries)||!Array.isArray(verdicts)||!active||typeof active!=='object'||Array.isArray(active))return null;
  const state={record:x.record,revision:x.revision,consentGeneration:x.consentGeneration,text:x.text,subjectStart:x.subjectStart,historyAllowed:x.historyAllowed===true,entries,active,verdicts,verdictKey:snapshot(verdicts),activeKey:snapshot(active),historyKey:snapshot(entries)};
  state.read=E.srcTurnRead(state.text,E.srcSafe(state.text)?{}:E.srcPrior(entries),active,state.subjectStart);
  issued.set(token,state);current=token;return token;
 }
 function read(token,live){const s=issued.get(token);return token===current&&s&&same(s,live)?s:null;}
 function cancel(){current=null;}
 return Object.freeze({begin,read,cancel});
};
