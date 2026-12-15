'use strict';
// Staged local delivery seam: consume an existing selected question, never choose a new one.
// A host must acquire context through its actual Journal state. No provider call or rendering here.
function createDelivery(host){
 let current=null;
 function issue(){
  current=null;
  const c=host.read();
  if(!c||!c.owner||!c.user||!c.row||c.held||c.paused||c.passed||c.history||c.model||
   c.row.w!=='src'||!/^ask\|/.test(c.row.key||'')||!c.row.q||!c.selection||
   c.selection.ok!==true||c.selection.q!==c.row.q||!c.context)return null;
  const result=host.vet(c.row.q,c.context);
  if(!result||result.ok!==true||result.line!==c.row.q)return null;
  const ticket=Object.freeze({contract:'source-local-delivery-1'});
  current={ticket,owner:c.owner,user:c.user,row:c.row,key:c.row.key,line:result.line,
   state:c.state,selection:c.selection,voiceTicket:host.voiceTicket(c.row)};
  return ticket;
 }
 function project(ticket,surface){
  const p=current,c=host.read();
  if(!p||p.ticket!==ticket||!c||c.held||c.paused||c.passed||c.history||c.model||
   p.owner!==c.owner||p.user!==c.user||p.row!==c.row||p.key!==c.row.key||
   p.line!==c.row.q||p.state!==c.state||p.selection!==c.selection)return null;
  if(surface!=='journal'&&(surface!=='voice'||!p.voiceTicket||!host.voiceCurrent(p.voiceTicket)))return null;
  return Object.freeze({surface,text:p.line,sourceMark:true,writeAuthority:'none',action:'none'});
 }
 return Object.freeze({issue,project,cancel(){current=null;}});
}
// Exact current local row/selection; preserve existing srcReplyHtml and stSrcSpeak final gates.
// No historical/model/safety paths enter this narrow candidate.
function browserHost(h){
 return {read(){
  const c=h.get();if(!c||!c.owner||!c.mine||c.showOnly||!c.chat||!c.user||!c.row)return null;
  const held=c.safe===true, paused=c.vent||c.pause;
  return {owner:c.owner,user:c.user,row:c.row,held,paused,passed:c.passed,history:c.history,
   model:!!(c.row.mg||c.row.mp||c.row.mRecovery||c.row.mStartup),selection:c.selection,
   context:c.context,state:JSON.stringify([c.text,c.from,c.verdicts,c.asked,c.active,c.history])};
 },vet:h.vet,voiceTicket:h.voiceTicket,voiceCurrent:h.voiceCurrent};
}
// Source binding is explicit and only installable after the Journal lease.
// Use in the same lexical scope as storyui.js; this is not a detached user-supplied context.
const binding=`function srcArchDeliveryHost(){
 return {get:function(){
  var user=srcLatestUserTurn(),row=SRC_CHAT[SRC_CHAT.length-1];
  return {owner:ST_OWN,mine:stMine(),showOnly:showOnly(),chat:STV.chat,user:user,row:row,
   safe:stSafe(),vent:SRC_VENT,pause:SRC_LISTEN_PAUSE,passed:SRC_PASSED,
   history:srcHistoryAllowed(SRC_HISTORY_GRANT),selection:SRC_VET,
   text:ST_TEXT,from:SRC_FROM,verdicts:SRC_VERDICTS,asked:srcSaidBefore(),active:ST_ACTIVE,
   context:srcTalkCtx({kind:'talk'})};
 },vet:srcVetLine,voiceTicket:srcPeerVoiceTicket,voiceCurrent:srcPeerVoiceCurrent};
}`;
module.exports={createDelivery,browserHost,binding};
