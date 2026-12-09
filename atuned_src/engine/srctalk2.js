/* ============================================================
   THE CONVERSATION'S OWN SHAPE, HOST FREE. CQAI-004/005 of the Section 49
   TDD addendum (2026-12-06), the owner's direct instruction on 7 December
   to build the smarter conversation layer now. This file is the part of it
   that can be proved headless (tests/srctalk2.js), the same split srcmodel.js
   already keeps: no fetch, no store, pure functions of what the page hands
   in.

   WHAT WAS MISSING, C01 of the TDD's own audit. srcModelKind (srcmodel.js)
   already classifies every turn into one of three buckets the model is told
   (say, social, lead) from the richer move/act the engine and the Journal's
   composer already compute (sourceai.js's move: safe, open, pass, listen,
   ask, vent; storyui.js's finer act on top of it: greet, thanks, bye, sorry,
   check, shift, brief, clarify, decline_advice, decline_question,
   listen_pause, listen_resume). v1's three buckets were never wrong, just
   coarser than what the page already knows turn by turn.

     srcModelAct    the same facts srcModelKind already reads (srcmodel.js's
                    own o shape), mapped instead onto the richer act a v2
                    reply is told, so a clarification is not held to the
                    same budget as a plain said-back line
     srcTalkTurn    one row of the thread, reduced to {speaker, text}: 'me'
                    is Source AI's own earlier line, 'them' is the person's.
                    Reused from srcModelStrip's own placeholder contract: a
                    row already redacted once (it is the stripped text that
                    went out, never the raw text SRC_CHAT keeps for the
                    screen) is never un-redacted here.
     srcTalkRecent  up to srcTalkRecentMax rows, oldest first, newest turn
                    excluded (the current turn travels separately, exactly
                    as v1's text does), each one already run through
                    srcModelStrip with the same who the current turn uses

   WHOSE CONSENT THIS NEEDS, AND WHY IT IS A SECOND YES. srcModelConsent
   (srcmodel.js) grants scopes.utterance only: the current turn, nothing
   before it, name removed first. Sending the turns before it is new data
   leaving the device that a yes to that sentence never covered (CQAI-003,
   the TDD's own separation of consent scopes), so it is its own grant,
   scopes.session, off by default and asked for on its own, never implied by
   the first yes and cleared the moment either one is revoked.
   ============================================================ */

/* same three letters srcModelKind already sorts into 'social' (srcmodel.js,
   SRC_MODEL_SOCIAL), kept here so one list is not retyped as two */
var SRC_TALK_LISTEN_ACTS=['decline_advice','decline_question','listen_pause','listen_resume','brief','clarify'];
/* THE ACT A V2 REPLY IS TOLD, from exactly the facts srcModelKind already
   reads (srcmodel.js's o shape: {said, reflect, move, act, ...}). Where
   srcModelKind would answer 'say', 'social' or 'lead', this answers the
   finer act underneath it; where srcModelKind answers '' (the turn stays
   offline), this is never asked, srcModelEligible having already refused
   it first. Answers 'say' for anything it does not recognise, the same
   safe default talkSystem2 falls back to on the server. */
function srcModelAct(o){
 o=o||{};
 if(!o.said||o.reflect)return 'say';
 if(o.move==='vent')return 'vent';
 if(o.move==='pass')return 'decline_question';
 if(o.move==='ask'&&!o.act)return 'lead';
 if(o.move!=='listen')return 'say';
 if(SRC_MODEL_SOCIAL.indexOf(o.act)>=0)return o.act;
 if(SRC_TALK_LISTEN_ACTS.indexOf(o.act)>=0)return o.act;
 return 'say';}

/* the longest window a v2 call carries, mirrored against the server's own
   TALK_RECENT_MAX (reboot-os src/talk.js) so a longer window is trimmed on
   the device rather than refused by the server after it was already built */
var SRC_TALK_RECENT_MAX=8, SRC_TALK_RECOVERY_REVISION='conversation-recovery-1';
/* one SRC_CHAT row, reduced and already redacted. 'me' row (a person's own
   turn, storyui.js's own naming) becomes speaker 'them': from the model's
   side, the person speaking is always "they". A 'src' row (Source AI's own
   line) becomes speaker 'me': the model is told what it itself said. who is
   srcModelWho's shape, the same name/email/id list the current turn strips
   against, so an earlier turn is never left carrying what the current one
   would have had taken out. Answers null for a row with nothing sendable:
   an empty line, or one srcModelStrip could not turn into text. */
function srcTalkTurn(row,who){
 // Never serialize a provisional or local-history-derived reply.
 if(!row||row.mp||row.mCancelled||row.historyGrant||row.hs||row.mHistory)return null;
 var speaker=row.w==='me'?'them':row.w==='src'?'me':null;
 var raw=row.w==='me'?row.t:row.q;
 if(!speaker||typeof raw!=='string'||!raw.trim())return null;
 var s=srcModelStrip(raw,who);
 if(!s.text.trim()||s.text.length>SRC_MODEL_MAX_TURN)return null;
 return {speaker:speaker, text:s.text};}
/* Earlier finalized rows only. The latest user row travels separately.
   Preserve real repeated utterances by matching the current row by identity,
   not by string. Scan a bounded window and do not cross the subject boundary. */
function srcTalkRecent(chat,cur,who,max,current,from,recovery){
 max=typeof max==='number'&&max>=0?Math.min(SRC_TALK_RECENT_MAX,Math.floor(max)):SRC_TALK_RECENT_MAX;
 if(!max||!Array.isArray(chat))return [];
 var upto=chat.indexOf(cur);
 if(upto<0)return [];
 var i=current?chat.indexOf(current):-1;
 if(!current)for(var j=upto-1;j>=0;j--){if(chat[j]&&chat[j].w==='me'){i=j;break;}}
 if(i<0||i>=upto||chat[i].w!=='me')return [];
 if(typeof from==='number'&&from>0&&typeof chat[i].a==='number'&&chat[i].a<=from)return [];
 var out=[], boundary=typeof from==='number'&&from>0?from:null, pending=[];
 for(var k=i-1;k>=0&&i-k<=SRC_TALK_RECENT_MAX*4;k--){
  var r=chat[k]; if(!r)continue;
  if(r.w==='me'){
   if(boundary!==null&&(typeof r.a!=='number'||r.a<boundary))break;
   var u=srcTalkTurn(r,who);
   // The negotiated role window must never send a reply without the
   // user turn it answers. Do not bridge across an unsendable user turn.
   if(recovery&&!u)break;
   var limit=recovery?max-1:max;
   for(var q=0;q<pending.length&&out.length<limit;q++){var tr=srcTalkTurn(pending[q],who);if(tr)out.push(tr);}
   pending=[];
   if(u&&out.length<max)out.push(u);
   if(out.length>=max)break;
  }else if(r.w==='src')pending.push(r);
 }
 return out.reverse();
}

// Local recovery evidence uses user statements only, bounded by explicit corrections.
function srcRecoveryEvidence(recent,current,act){
 var last=typeof current==='string'?current:'', evidence=[];
 if(act!=='correct'&&Array.isArray(recent)){
  recent.forEach(function(r){
   if(!r||r.speaker!=='them'||typeof r.text!=='string'||!r.text.trim())return;
   if(srcRecoveryAct({text:r.text})==='correct')evidence=[];
   evidence.push(r.text);
  });
 }
 var turns=evidence.concat([last]);
 return {text:turns.join('\n'),last:last,turns:turns};
}

// CR-01: transport/consent and conversational policy are distinct.
// Explicit refusals, crisis, quiet/vent and selected local actions stay local.
function srcRecoveryEligible(o){
 o=o||{};
 if(o.consent!=='yes')return 'consent';
 if(o.on!==true)return 'off';
 if(o.example)return 'example';
 if(o.safe)return 'safe';
 if(o.capped)return 'cap';
 if(o.quiet||o.guided||o.history||
    ['listen','ask'].indexOf(o.move)<0||
    ['decline_advice','decline_question','listen_pause','listen_resume'].indexOf(o.act)>=0||
    ['move_on','vent','listen_pause','listen_resume','decline_advice','decline_question'].indexOf(o.intent)>=0)return 'move';
 var t=String(o.text==null?'':o.text).trim();
 if(!t)return 'empty';
 if(t.length>SRC_MODEL_MAX_TURN)return 'long';
 return '';
}
function srcRecoveryAct(o){
 o=o||{};var a=o.act||'',t=String(o.text||'').trim().replace(/[‘’]/g,"'");
 if(a==='reject'||a==='correct'||o.intent==='reject'||/^(?:no[, ]+)?(?:that(?:'s| is) not (?:what i (?:meant|said)|it|right)|i meant\b|actually,? i (?:meant|said))\b/i.test(t))return 'correct';
 if(a==='complain'||/^(?:you keep (?:repeating|saying)|you(?:'re| are) repeating)\b/i.test(t))return 'complain';
 if(a==='clarify'||o.intent==='clarify')return 'clarify';
 if(SRC_MODEL_SOCIAL.indexOf(a)>=0||a==='brief')return a;
 if(/^(?:explain|define|compare|tell me what|what is the difference)\b/i.test(t))return 'explain';
 if(a==='ask'||/\?\s*$/.test(t)||/^(?:what|how|why|when|where|who|can you|could you|do you|does that|is it)\b/i.test(t))return 'question';
 if(/^(?:i (?:do not|don't) know|i am not sure|i'm not sure|not sure)\b/i.test(t))return 'uncertain';
 // The application's suggested question is not mandatory wording.
 return 'say';
}

/* One host-free turn decision for both surfaces. The Journal's own act and
   existing context stay authoritative; Insight answers only from its scoped
   computed evidence. It never sends a selected reading or journal entry to
   the provider by implication, and an action remains a local command. */
function srcConversationRoute(surface,text,o){
 o=o||{};
 var identity=SRC_IDENTITY.version;
 if(surface==='journal'){
  var facts=o.facts||{};
  if(facts.recoveryReady){
   var why=srcRecoveryEligible(facts);
   return {surface:surface,identityVersion:identity,act:srcRecoveryAct(facts),
    modelEligible:!why,reason:why,recovery:true,revision:SRC_TALK_RECOVERY_REVISION,answer:null};
  }
  var oldWhy=srcModelEligible(facts);
  return {surface:surface,identityVersion:identity,act:srcModelAct(facts),
   modelEligible:!oldWhy,reason:oldWhy,answer:null};}
 if(surface!=='insight')return {surface:surface,identityVersion:identity,
  act:'',modelEligible:false,reason:'route_ineligible',answer:null};
 if(o.safe)return {surface:surface,identityVersion:identity,act:'safe',
  modelEligible:false,reason:'safety_hold',answer:null};
 var answer=insightConversationAnswer(o.context,String(text||''));
 return {surface:surface,identityVersion:identity,act:answer?'explain':'clarify',
  modelEligible:false,reason:answer?'':'unsupported_claim',answer:answer};}

/* exported through engine/export.js, which loads after this file and assigns
   module.exports whole, so an Object.assign here would be overwritten */
