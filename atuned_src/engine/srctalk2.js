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
var SRC_TALK_WINDOW_MAX=60, SRC_TALK_RECENT_MAX=8, SRC_TALK_RECOVERY_REVISION='conversation-recovery-1', SRC_TALK_CLAIMS_REVISION='conversation-claims-1', SRC_TALK_WANTS_REVISION='talk-wants-1';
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
 /* a turn the microphone was not sure of, or that he took back, is not his word */
 if(!row||row.mis||row.mp||row.mCancelled||row.historyGrant||row.hs||row.mHistory)return null;
 var speaker=row.w==='me'?'them':row.w==='src'?'me':null;
 var raw=row.w==='me'?row.t:row.q;
 if(!speaker||typeof raw!=='string'||!raw.trim())return null;
 /* an earlier turn passes the same screen the current one does */
 if(typeof srcSafe==='function'&&srcSafe(raw))return null;
 var s=srcModelStrip(raw,who);
 if(!s.text.trim()||s.text.length>SRC_MODEL_WIRE)return null;
 var o={speaker:speaker, text:s.text};
 if(row.hub){o.hub=1; if(row.job!==undefined)o.job=row.job;}
 return o;}
/* CQ KNOWS WHAT IT DID, 24 December (CQ design D4). The hub answers a request
   without the model and files no turn, so the model never saw that CQ had just
   run a release, and "what did you just do?" was answered from nothing. This
   lays what was asked and what CQ said into the conversation at the place they
   happened, for the model's window only: the page's own thread and the entry
   are not touched. chat is SRC_CHAT. log is the hub's items, oldest first,
   {after, at, said, line, job}: after is the last row there was, and one whose
   conversation has since ended goes first. The ask travels with the answer
   because an answer to nothing is refused, by srcTalkRecent below and by a
   provider that wants a person's turn first. */
function srcTalkWithHub(chat,log){
 chat=Array.isArray(chat)?chat:[];
 if(!Array.isArray(log)||!log.length)return chat;
 var out=[], lay=function(i){
  log.forEach(function(x){
   if(!x||chat.indexOf(x.after)!==i)return;
   if(x.said&&!x.kept)out.push({w:'me', a:typeof x.at==='number'?x.at:0, t:x.said, hub:1});
   var r={w:'src', q:x.wire||x.line, hub:1}; if(x.job!==undefined)r.job=x.job; out.push(r);});};
 lay(-1);
 chat.forEach(function(r,i){out.push(r); lay(i);});
 return out;}
/* A REPLY THAT SAYS A JOB WAS DONE. The model writes words and changes nothing,
   so "Done, I added breathing to your ritual" is only true when the app did it
   and has the save to show. The page asks this of every written reply and
   holds one with no saved job behind it. First person and finished only: "No,
   it did not save" and "you saved her" are not claims of this kind, what
   stands in quotes is somebody's words, and "it's done" is left alone because
   people say it of a marriage. */
var SRC_DONE_CLAIM=/^\s*(?:(?:okay|ok|alright|sure|yes|yep)[,.!]?\s+)?(?:all\s+)?(?:done|saved|added|deleted|removed)\b\s*(?:[,.!:]|$)|\bi(?:'ve| have)?(?: just| now| already)? (?:added|saved|deleted|removed|logged|marked|recorded|updated|scheduled|ran (?:a|the|your)|started (?:a|the|your))\b|\b(?:it|that|this)(?:'s| is| has been) (?:now |all |already )?(?:saved|added|deleted|in your ritual)\b/i;
function srcDoneClaim(line){
 return SRC_DONE_CLAIM.test(String(line==null?'':line).replace(/[\u2018\u2019]/g,"'").replace(/["\u201c][^"\u201d]*["\u201d]/g,' '));}
/* Earlier finalized rows only. The latest user row travels separately.
   Preserve real repeated utterances by matching the current row by identity,
   not by string. Scan a bounded window and do not cross the subject boundary. */
function srcTalkRecent(chat,cur,who,max,current,from,recovery){
 /* more than 8 only when the server said it takes them (recentMax), so an older server is sent what it always was */
 max=typeof max==='number'&&max>=0?Math.min(SRC_TALK_WINDOW_MAX,Math.floor(max)):SRC_TALK_RECENT_MAX;
 if(!max||!Array.isArray(chat))return [];
 var upto=chat.indexOf(cur);
 if(upto<0)return [];
 var i=current?chat.indexOf(current):-1;
 if(!current)for(var j=upto-1;j>=0;j--){if(chat[j]&&chat[j].w==='me'){i=j;break;}}
 if(i<0||i>=upto||chat[i].w!=='me')return [];
 if(typeof from==='number'&&from>0&&typeof chat[i].a==='number'&&chat[i].a<=from)return [];
 var out=[], boundary=typeof from==='number'&&from>0?from:null, pending=[];
 for(var k=i-1;k>=0&&i-k<=max*4;k--){
  var r=chat[k]; if(!r)continue;
  if(r.w==='me'&&r.mis){pending=[];continue;}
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
/* ids IS THE SAME SCOPE, NAMED FOR THE WIRE, CR-04 (conversation-claims-1,
   reboot-os src/talk.js talkClaimsScope). ids[k] names turns[k]: 'r'+i is
   recent[i], the index into the very array that travels as recent, and 'u'
   is the current turn. It is computed here and not beside the call because
   this function already decides which user turns survive a correction, and
   a second list of approved turns kept anywhere else could disagree with it:
   the server would let a reply cite a turn this one dropped. Positions only,
   never text or a durable id, so the scope says nothing the request did not
   already carry. */
function srcRecoveryEvidence(recent,current,act){
 var last=typeof current==='string'?current:'', evidence=[], ids=[];
 if(act!=='correct'&&Array.isArray(recent)){
  recent.forEach(function(r,i){
   /* a request to the hub is not a statement about the person, and "no" to
      "Start?" is not a correction of what they said before it */
   if(!r||r.hub||r.speaker!=='them'||typeof r.text!=='string'||!r.text.trim())return;
   if(srcRecoveryAct({text:r.text})==='correct'){evidence=[];ids=[];}
   evidence.push(r.text);ids.push('r'+i);
  });
 }
 var turns=evidence.concat([last]);
 return {text:turns.join('\n'),last:last,turns:turns,ids:ids.concat(['u'])};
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
 /* 21 December, owner ruling: the talk AI is a normal conversation. Only the
    pause, the vent and a quiet mode keep a turn on the device; the sniffer's
    guided walk, a history line and a declined question or advice no longer
    do (the reply's own door holds a question asked after a no, rule 16). */
 if(o.quiet||['listen','ask'].indexOf(o.move)<0||
    ['listen_pause','listen_resume'].indexOf(o.act)>=0||
    ['vent','listen_pause','listen_resume'].indexOf(o.intent)>=0)return 'move';
 var t=String(o.text==null?'':o.text).trim();
 if(!t)return 'empty';
 if(t.length>SRC_MODEL_MAX_TURN)return 'long';
 return '';
}
// Conversational-process feedback is about this exchange, not a new emotion
// or a canonical judgment. Keep recognition conservative and direct.
// A direct refusal of bodily inquiry is feedback about the current
// conversation, not evidence of a feeling, event, or canonical claim.
function srcRecoveryBodyRefusal(t){
 t=String(t||'').trim().replace(/[‘’]/g,"'");
 if(/[“”"]/.test(t)||/^[']/.test(t)||/\b(?:said|told|asked) me (?:that |to )/i.test(t))return false;
 // Match independently stated clauses, retaining whole-turn quotation safeguards.
 return t.split(/[.!?;]+\s*|,\s+(?:and|but)\s+/i).some(function(clause){
  return /^(?:(?:i am|i'm) not (?:talking|asking) about|i (?:do not|don't) want to (?:talk about|discuss)|(?:please )?(?:do not|don't) ask(?: me)?(?: about)?|(?:please )?stop asking(?: me)?(?: about)?)\s+(?:where i feel (?:(?:it|this|that)|my (?:anger|sadness|fear|anxiety|shame|guilt|grief|frustration|stress|hurt|pain))(?: in my body)?|my body|physical sensations|bodily sensations|body sensations)\b(?: (?:right now|for now|today|at the moment|again|anymore|any more))?[.!?]*$/i.test(clause.trim());
 });
}

function srcRecoveryProcessAct(t){
 t=String(t||'').trim().replace(/[‘’]/g,"'");
 if(/^[“"']/.test(t)||/\b(?:said|told|asked) me (?:that |to )/i.test(t))return '';
 if(srcRecoveryBodyRefusal(t)||/^(?:you(?:'re| are) not acting like you (?:hear|understand) (?:me|what i (?:said|asked))|you (?:don't|do not) sound (?:very |particularly )?(?:friendly|warm|helpful))[.!?]*$/i.test(t))return 'complain';
 if(/^(?:i (?:haven't|have not) told you what happened(?: yet)?|we (?:haven't|have not|never) (?:gotten|got|come) to (?:my|the) story)[.!?]*$/i.test(t))return 'correct';
 if(/^(?:(?:please )?stop (?:reflecting|repeating|mirroring) (?:my|what i)\b|(?:no[, ]+)?you (?:aren't|are not|don't|do not|(?:are|'re) not acting like you) (?:listening|hear|hearing)\b|you(?:'re| are) not asking me (?:any )?(?:useful|important|relevant) questions\b)/i.test(t))return 'complain';
 return '';
}
// Pure, session-local planning contract. The host owns verified event/context
// facts and passes them back on the next turn; never send this state by itself.
// A plan is a response decision, not permission to send, infer or mutate.
function srcRecoveryPlan(o,act){
 o=o||{};
 var prev=o.dialogueBoundary||act==='shift'||o.intent==='shift'?null:o.dialogue;
 if(!prev||prev.version!=='dialogue-plan-1')prev=null;
 var t=String(o.text||'').trim().replace(/[‘’]/g,"'");
 var goal=prev&&prev.goal==='story'?'story':'unspecified';
 var eventKnown=!!(prev&&prev.eventKnown===true);
 var bodyDeclined=!!(prev&&prev.bodyDeclined===true);
 var direct=!/^[“"']/.test(t)&&!/[“"]/.test(t)&&!/\b(?:said|told|asked) me (?:that |to )/i.test(t);
 // A stated goal can follow the person's account of their day. Only
 // direct clauses count; reported/quoted speech is not a new instruction.
 var topicRequest=direct&&t.split(/[.!?;]+\s*|,\s+(?:and|but)\s+/i).some(function(clause){
  return /^(?:i (?:want|would like) to|can we|could we|let's) (?:talk about|discuss|explore)\b/i.test(clause.trim());
 });
 if(topicRequest)goal='story';
 if(srcRecoveryBodyRefusal(t))bodyDeclined=true;
 if(direct&&t.split(/[.!?;]+\s*|,\s+(?:and|but)\s+/i).some(function(clause){
  clause=clause.trim();
  return /^(?:(?:please )?(?:don't|do not) (?:ask (?:me )?about|focus on) (?:my body|physical sensations|bodily sensations)|not (?:physical sensations|bodily sensations|body sensations|where i feel (?:it|this|that)))(?: (?:right now|for now|today|at the moment|again|anymore|any more))?$/i.test(clause)||
   /^(?:i (?:want|would like) to|can we|could we|let's) (?:talk about|discuss|explore) [^,]+,\s*not (?:physical sensations|bodily sensations|body sensations|where i feel (?:it|this|that))$/i.test(clause);
 }))bodyDeclined=true;
 // The host may invalidate its prior event evidence after an edit.
 if(typeof o.eventKnown==='boolean')eventKnown=o.eventKnown;
 if(srcRecoveryProcessAct(t)==='correct')eventKnown=false;
 /* A CORRECTION IS A BOUNDARY HERE TOO, R04 P0-07 (gap G01, correction
    aware context). srcRecoveryEvidence above already drops every user turn
    before a 'correct' act, so the evidence a reply may lean on is only the
    correction itself. This plan kept the prior turn's eventKnown across that
    same boundary, measured on main at 89be7420c: after "My sister cancelled
    the meeting today." then "No, that's not what I meant.", the evidence
    carried one turn and the plan still said eventKnown true, so one turn's
    two halves disagreed on whether the event was still known, and
    srcJournalReplyAllowed would let "What happened next?" ride on an event
    the person had just taken back. Only the host's own witness on THIS turn
    (o.eventKnown true, srcJournalContext) re-establishes it. The line above
    is left as it was: it reads the process sentence and ignores a witness,
    and widening it is not this fix. */
 if(act==='correct'&&o.eventKnown!==true)eventKnown=false;
 var mode='listen',why='ordinary_turn',questionAllowed=true;
 if(o.safe||o.move==='safe'){mode='safety';why='safety';questionAllowed=false;}
 else if(o.quiet||o.move==='vent'||o.move==='pass'||['move_on','vent','listen_pause','decline_question'].indexOf(o.intent)>=0||['decline_question','listen_pause','decline_advice'].indexOf(o.act)>=0){mode='listen';why='boundary';questionAllowed=false;}
 else if(act==='bye'){mode='close';why='closing';questionAllowed=false;}
 else if(act==='complain'||act==='correct'){mode='repair';why='repair_first';}
 else if(!topicRequest&&['question','explain','clarify'].indexOf(act)>=0){mode='answer';why='answer_first';}
 else if(goal==='story'){mode='explore';why=eventKnown?'follow_stated_event':'invite_event';}
 else if(o.guided){mode='guided';why='explicit_guidance';}
 /* A STORY MAY BE ASKED WHERE, AFTER ITS OPENING TURN, 13 December. This
    read mode==='guided' alone, and goal 'story' is tested above guided, so
    a person who opened with "I want to talk about my brother" was never
    asked where they feel it for the rest of that subject: srcJournalReplyAllowed
    (ui/storyui.js) holds every body question while goal is story and this
    is false. Measured on the real composer before this fix, the PLACE
    conversation tests/srcchat.js already holds, with that one opener put
    in front: srcPlaceReady said yes on the fourth turn and the reply was
    "You said “furious” twice." where the same words without the opener
    asked "Where do you feel it right now?". The owner, the same day: "not
    sensitive enough to picking up my stories and then asking me questions."

    The narrow reading this had a reason, kept: the turn that names the
    subject invites the event first ("What happened?"), never the body,
    which is what tests/srctalk2.js calls invite event before body. So the
    opening turn still holds it, and so does a later turn that names a new
    subject. It is not tied to eventKnown, because the body question asks
    about a feeling and not an event, and srcJournalEventWitness only knows
    a handful of sentence shapes: "My manager yelled at me in front of
    everyone at the meeting." never makes the event known, so a gate on it
    would have reopened this same hole for nearly every real story. When the
    feeling is ripe enough to ask about stays srcPlaceReady's call
    (engine/sourceai.js, the owner's own 5 December ruling), exactly as it
    already is for a conversation with no stated subject. bodyDeclined and
    every boundary that sets questionAllowed false still win. */
 return {version:'dialogue-plan-1',goal:goal,eventKnown:eventKnown,bodyDeclined:bodyDeclined,move:mode,reason:why,questionAllowed:questionAllowed,
  bodyQuestionAllowed:questionAllowed&&!bodyDeclined&&(mode==='guided'||mode==='explore'&&!topicRequest)};
}
function srcRecoveryAct(o){
 o=o||{};var a=o.act||'',t=String(o.text||'').trim().replace(/[‘’]/g,"'");
 if(a==='reject'||a==='correct'||o.intent==='reject'||/^(?:no[, ]+)?(?:that(?:'s| is) not (?:what i (?:meant|said)|it|right)|i meant\b|actually,? i (?:meant|said))\b/i.test(t))return 'correct';
 if(a==='complain'||/^(?:you keep (?:repeating|saying)|you(?:'re| are) repeating)\b/i.test(t))return 'complain';
 var process=srcRecoveryProcessAct(t);if(process)return process;
 /* "I said anxious, not apathy", "how did you lose the thread" (engine/srclucid.js) */
 var lu=lucRead(t,o.prev);if(lu.act)return lu.act;
 if(a==='clarify'||o.intent==='clarify')return 'clarify';
 if(SRC_MODEL_SOCIAL.indexOf(a)>=0||a==='brief')return a;
 if(/^(?:explain|define|compare|tell me what|what is the difference)\b/i.test(t))return 'explain';
 if(a==='ask'||/\?\s*$/.test(t)||/^(?:what|how|why|when|where|who|can you|could you|do you|does that|is it)\b/i.test(t))return 'question';
 if(/^(?:i (?:do not|don't) know|i am not sure|i'm not sure|not sure)\b/i.test(t))return 'uncertain';
 // The application's suggested question is not mandatory wording.
 return 'say';
}

/* CQAI-006's own named gap, closed for the one surface that can close it
   honestly: Insight's answer already carries, on every segment, exactly
   what it is grounded in (insight.js's own src array: a trace key, a
   NODES id, a provenance tag), because insightConversationAnswer refuses
   a generative claim by design (its own comment: "No arbitrary utterance
   or private record leaves this function"). This turns that same real
   data into the field CQAI-006 names, a rename and an expose, never a
   second, independent evidence system: an insight claim is a segment's
   own text, and its evidenceIds are that segment's own src, unchanged. A
   segment with an empty src (every 'model'-kind commentary line already
   carries one) surfaces as an empty evidenceIds array, never a fabricated
   id. */
function srcClaimsOf(answer){
 if(!answer||!Array.isArray(answer.segments))return [];
 return answer.segments.map(function(s){
  return {text:(s&&typeof s.text==='string')?s.text:'',
   evidenceIds:(s&&Array.isArray(s.src))?s.src.slice():[]};});}

/* One host-free turn decision for both surfaces. The Journal's own act and
   existing context stay authoritative; Insight answers only from its scoped
   computed evidence. It never sends a selected reading or journal entry to
   the provider by implication, and an action remains a local command.

   claims IS CQAI-006'S FIELD, always present, never guessed. Insight fills
   it from the answer it already composed (srcClaimsOf, above). Journal
   stays an empty array here on purpose: a Journal reply is not yet
   composed at the point this function decides act/eligibility (the v2
   model's own text, or a deterministic composer line built further down
   the pipeline), so there is nothing yet to cite without inventing it.
   That boundary is named, not hidden. */
function srcConversationRoute(surface,text,o){
 o=o||{};
 var identity=SRC_IDENTITY.version;
 if(surface==='journal'){
  var facts=o.facts||{};
  if(facts.recoveryReady){
   var why=srcRecoveryEligible(facts), act=srcRecoveryAct(facts);
   return {surface:surface,identityVersion:identity,act:act,
    modelEligible:!why,reason:why,recovery:true,revision:SRC_TALK_RECOVERY_REVISION,answer:null,
    claims:[],dialogue:srcRecoveryPlan(facts,act)};
  }
  var oldWhy=srcModelEligible(facts);
  var local={surface:surface,identityVersion:identity,act:srcModelAct(facts),
   modelEligible:!oldWhy,reason:oldWhy,answer:null,claims:[]};
  // Explicit local planner opt-in for the host when recovery is unavailable.
  // It must not authorize any model call or change legacy transport fields.
  if(facts.dialogueLocal===true){
   var d=local.dialogue=srcRecoveryPlan(facts,srcRecoveryAct(facts));
   /* ONE DECISION PER TURN, R04 P0-07. This branch answered one turn with
      two classifiers and never compared them: srcModelEligible and
      srcModelAct (v1's say, social, lead) decided whether the turn left and
      what the model was told, and srcRecoveryPlan just above decided what
      the turn was. Measured on main at 89be7420c: "I would rather not
      answer that." under an app question came back modelEligible with act
      'lead' while its own plan said questionAllowed false, so the page spent
      a model turn whose reply srcModelLead always ends on the walk's
      question and srcJournalReplyAllowed therefore always holds, and the
      person was told a reply was held; and "Stop repeating what I say.",
      planned as repair, went out as 'say', the model told to say the words
      back to a complaint about exactly that.

      The plan is the decision. v1 has no repair act and no way to say "no
      question", so where the plan needs either, the turn stays on the
      device as 'move', the word srcModelEligible already gives a turn
      Source AI answers itself and one srcModelRouteCount already counts.
      It only narrows: a turn v1 refused keeps v1's own reason.

      NOT IN THE RECOVERY BRANCH ABOVE, on purpose. There the same two
      conflicts cannot happen: srcRecoveryAct never answers 'lead', and the
      recovery transport carries 'correct' and 'complain' as acts. A safety
      plan is not checked here either, because srcModelEligible and
      srcRecoveryEligible both refuse o.safe and a 'safe' move first. A
      clause for a case that cannot arise would be shipped bytes against a
      packed ceiling this build sat 133 bytes under. tests/srctalk2.js
      holds the property, safety included, across both branches. */
   if(local.modelEligible&&(d.move==='repair'||!d.questionAllowed&&local.act==='lead')){
    local.modelEligible=false;local.reason='move';}}
  return local;}
 if(surface!=='insight')return {surface:surface,identityVersion:identity,
  act:'',modelEligible:false,reason:'route_ineligible',answer:null,claims:[]};
 if(o.safe)return {surface:surface,identityVersion:identity,act:'safe',
  modelEligible:false,reason:'safety_hold',answer:null,claims:[]};
 var answer=insightConversationAnswer(o.context,String(text||''));
 return {surface:surface,identityVersion:identity,act:answer?'explain':'clarify',
  modelEligible:false,reason:answer?'':'unsupported_claim',answer:answer,claims:srcClaimsOf(answer)};}

/* exported through engine/export.js, which loads after this file and assigns
   module.exports whole, so an Object.assign here would be overwritten */
