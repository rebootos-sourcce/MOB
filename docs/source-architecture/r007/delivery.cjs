'use strict';
// Actual row binding candidate. Only exact selected local questions enter.
// Existing model, history, safety, marked rendering and TTS checks stay intact.
const core=String.raw`var SRC_ARCH_QUESTIONS=new WeakMap();
function srcArchQuestionSnapshot(){
 var user=srcLatestUserTurn();
 if(!user||!ST_OWN||!stMine()||showOnly()||!STV.chat||stSafe()||
    SRC_PASSED||SRC_VENT||SRC_LISTEN_PAUSE||srcHistoryAllowed(SRC_HISTORY_GRANT))return null;
 var state=JSON.stringify([ST_TEXT,SRC_FROM,SRC_VERDICTS,ST_ACTIVE||null,srcSaidBefore()]);
 if(state.length>200000)return null;
 return {owner:ST_OWN,user:user,state:state};
}
function srcArchQuestionBind(row,ask){
 try{
  if(!row||!row.q||row.q!==ask||!/^ask\|/.test(row.key||'')||
     !SRC_VET||!SRC_VET.ok||SRC_VET.q!==ask||row.historyGrant)return;
  var s=srcArchQuestionSnapshot();if(!s)return;
  var v=srcVetLine(row.q,srcTalkCtx({kind:'talk'}));
  if(!v||!v.ok||v.line!==row.q)return;
  SRC_ARCH_QUESTIONS.set(row,{owner:s.owner,user:s.user,state:s.state,line:v.line,key:row.key});
 }catch(e){}
}
function srcArchQuestionGate(row){
 if(!row)return true;
 var p=SRC_ARCH_QUESTIONS.get(row);if(!p)return true;
 // Model takeover keeps its existing negotiated route, never this approval.
 if(row.mg||row.mp||row.mRecovery||row.mStartup)return true;
 try{
  var s=srcArchQuestionSnapshot();
  return !!s&&s.owner===p.owner&&s.user===p.user&&s.state===p.state&&
   row.q===p.line&&row.key===p.key&&row===SRC_CHAT[SRC_CHAT.length-1];
 }catch(e){return false;}
}
`;
function one(s,a,b){if(s.split(a).length!==2)throw Error('Delivery source anchor drift');return s.replace(a,()=>b);}
function install(s){
 s=one(s,"function srcReplyHtml(line,kind,modelContext){",core+"\nfunction srcReplyHtml(line,kind,modelContext){\n var row=SRC_CHAT[SRC_CHAT.length-1];\n if(row&&row.q===line&&!srcArchQuestionGate(row))return '';");
 s=one(s," if(srcJournalActive(plan,turn)&&!srcJournalReplyAllowed(r.q,plan))r.q='';\n r.w='src'; return r;}",
 " if(srcJournalActive(plan,turn)&&!srcJournalReplyAllowed(r.q,plan))r.q='';\n r.w='src'; srcArchQuestionBind(r,ask); return r;}");
 s=one(s," return !!row&&row.w==='src'&&row.key===ticket.key&&row.q===ticket.q;",
 " return !!row&&row.w==='src'&&row.key===ticket.key&&row.q===ticket.q&&srcArchQuestionGate(row);");
 return s;
}
module.exports={install,core};
