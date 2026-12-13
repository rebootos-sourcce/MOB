/* ============================================================
   CR-04, THE CLAIMS CONTRACT, THE DEVICE HALF. Source AI R04 round 3,
   12 December. The server half is reboot-os atuned/server/src/talk.js
   (talkClaimsScope, talkClaimsTake), built beside this by the dialogue seat
   to the same shape, which is the shape GPT's mailbox proposal set ("CR-04
   contract decision request", SOURCE_AI_PARALLEL_SIGNAL.md) and the
   handshake's own last line said was still unbuilt: "The full
   CQAI-004/005/006 claims/evidence field scope also remains unbuilt".

   THE GAP, measured before anything here was written. recovery-1 sends the
   person's earlier turns as a role window and gets back one line of text.
   What holds that line to the person's own words today is srcVetLine
   (qcheck.js) reading it against ticket.evidenceTurns, every user turn
   srcRecoveryEvidence kept. It is good at words: a feeling the person never
   named is held at rule 6. It cannot say which turn a sentence leaned on,
   and it does not read what a sentence asserts. Measured on main at
   789547b86 with the kept turns "My sister cancelled the meeting today.",
   "I did not say anything to her." and "Why does that keep happening?":

     "Your sister keeps letting you down."   passes, a pattern no turn says
     "You said something to her."            passes, the opposite of what
                                             the person said, every word
                                             of it found somewhere

   Nothing in the reply says which turn it was reporting and which it was
   inferring. srcCanonCite (srccanon.js) and srcJournalClaimsOf
   (sourceai.js) both cite by id; a remembered turn was the one source a V2
   reply could only lean on by copying its words.

   THE WIRE, both halves, agreed field for field:

     request    claimsRevision  SRC_CLAIMS_REVISION, only beside recovery-1
                turnId          the host's own ephemeral id for this turn,
                                echoed, so a reply binds to the turn that
                                asked and not only to the server's requestId
                evidence        the ids this device approves: 'u' is the
                                current turn and is always there, 'r'+i is
                                recent[i] and only where recent[i] is the
                                person's own turn. Source AI's own earlier
                                line is never evidence for a fact about the
                                person, so this never names one, and the
                                server refuses one before it charges.
     response   claimsRevision, turnId, and claims: at most SRC_CLAIMS_MAX
                of {type, text, evidence}. type is personal, general or
                process; text is a span copied from the reply itself;
                evidence is a subset of the approved ids, and a personal
                claim names at least one.

   The ids are positions in this one request. They name no entry, no row,
   no device and nothing durable, which is CQAI-003's line: nothing that
   identifies the person leaves as evidence. Here, on the device, they are
   turned back into 'turn:'+turnId+':'+id, the same kind of scoped id
   srcCanonCite gives canon ('canon:') and srcJournalClaimsOf gives an entry
   ('entry:'), so a remembered turn can never be mistaken for either and the
   reverse, P1-12's line between the surfaces held for a fourth scope.

   MEMBERSHIP PROVES SCOPE, NOT SUPPORT. The server checks that a claim's
   ids are ones this device approved. Whether the cited turn actually says
   what the sentence says is this file's job and nobody else's, read on
   the cited turns only (srcClaimsSupport). A claim that cites honestly and
   says more than the turn said is held. A sentence about the person that
   the reply did not claim at all is held. A personal sentence filed as
   general or process is read as personal, because a label the model chose
   cannot launder what the sentence says.

   FAIL CLOSED, the way srcCanonCite answers UNREAD rather than the nearest
   row: an unknown revision, a turnId that is not this turn's, a malformed
   or extra field, a duplicate or foreign id, an empty personal claim, a
   span that is not in the reply, each refuses the whole reply. Nothing is
   repaired, guessed or partly kept, and the reason is a content free code
   from CQAI-007's own list so it can be counted without the person's words.

   NOT HERE, and named: which rule tier a claim falls under, and whether the
   reply's move fits the dialogue plan, are the policy seat's (qcheck.js,
   srctalk2.js). This file decides only whether each claim's evidence is
   real, in scope, and says what the claim says. A bound reply still goes
   through srcModelRepair and srcLineOk exactly as today.

   WHY THE APP DOES NOT CARRY THIS YET, srccanon.js's own reason: no app
   module calls it until the owner accepts the wire, and the packed file
   sits at its ceiling. APP_OMIT in BUILD.sh keeps it in engine.js and out
   of source.html; tests/claimsbind.js loads it from engine.js. Host free.
   ============================================================ */
var SRC_CLAIMS_REVISION='conversation-claims-1';
/* the server's own ceilings, TALK_CLAIMS_MAX, TALK_CLAIM_MAX_CHARS and
   TALK_RECOVERY_MAX_REPLY in reboot-os talk.js. Mirrored, not imported: the
   device re-reads what the server already checked, the same discipline
   authTalk2 keeps over every recovery-1 field it is handed. */
var SRC_CLAIMS_MAX=4, SRC_CLAIM_MAX_CHARS=240, SRC_CLAIMS_MAX_REPLY=600;
var SRC_CLAIM_TYPES=['personal','general','process'];
var SRC_CLAIMS_TURN_ID=/^[A-Za-z0-9_-]{8,64}$/;
var SRC_CLAIMS_REQUEST_ID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/* THE SCOPE, built before the call. recent is srcTalkRecent's own output,
   speaker 'them' for the person and 'me' for Source AI, already redacted.
   The approved turns are exactly the ones srcRecoveryEvidence keeps, by
   index instead of by text: a correction drops every user turn before it
   and keeps itself, and a turn whose own act is 'correct' keeps only the
   current one. Two lists computed two ways would drift, so
   tests/claimsbind.js holds this one to srcRecoveryEvidence's texts on
   every case it has. Answers null when the turn cannot carry a scope at
   all: a malformed turnId or an empty current turn. */
function srcClaimsScope(recent,current,act,turnId){
 if(typeof turnId!=='string'||!SRC_CLAIMS_TURN_ID.test(turnId))return null;
 var cur=typeof current==='string'?current:'';
 if(!cur.trim())return null;
 var ids=[], turns={};
 if(act!=='correct'&&Array.isArray(recent)){
  recent.forEach(function(r,i){
   if(!r||r.speaker!=='them'||typeof r.text!=='string'||!r.text.trim())return;
   if(srcRecoveryAct({text:r.text})==='correct'){ids=[];turns={};}
   ids.push('r'+i); turns['r'+i]=r.text;});}
 ids.push('u'); turns.u=cur;
 return Object.freeze({claimsRevision:SRC_CLAIMS_REVISION, turnId:turnId,
  evidence:Object.freeze(ids.slice()), turns:Object.freeze(turns)});}
/* what goes on the wire, and only that: the local texts stay here */
function srcClaimsWire(scope){
 return scope?{claimsRevision:scope.claimsRevision, turnId:scope.turnId, evidence:scope.evidence.slice()}:null;}

/* A SENTENCE, KEPT WITH ITS MARK. qcSentences drops the punctuation, and
   whether a sentence asks or asserts is the whole question here: a
   question about the person claims nothing about them. */
function srcClaimsSentences(s){
 return (String(s==null?'':s).match(/[^.!?]+[.!?]*/g)||[])
  .map(function(x){return x.trim();}).filter(function(x){return /[A-Za-z0-9]/.test(x);});}
/* words that frame a claim and carry none of it: the person turned round,
   the verbs a reply reports with, and the joining words. A word left out
   here is a word the cited turn must contain, so the list errs short. */
var SRC_CLAIMS_FRAME=('you your yours yourself youre youve youd youll i me my mine myself im ive id ill '+
 'said say says saying told tell telling asked ask asks asking mentioned mention wrote write shared share put earlier before '+
 'a an the and or but so to of in on at for with from about as by that this these those it its '+
 'was were is are am be been being have has had do does did there then just also when what how').split(' ');
var SRC_CLAIMS_NEG=('not no never nor nothing nobody none cannot dont didnt doesnt isnt wasnt werent arent '+
 'cant couldnt wouldnt shouldnt wont havent hasnt hadnt aint mustnt neednt').split(' ');
/* second person, as normMap spells it, and the social formulas that carry
   "you" and say nothing about the person */
var SRC_CLAIMS_YOU=['you','your','yours','yourself','youre','youve','youd','youll'];
var SRC_CLAIMS_SOCIAL=['thank you','i hear you','see you','with you','here for you','talk to you','i am with you'];
function srcClaimsWords(s){return normMap(String(s==null?'':s)).s.trim().split(' ').filter(Boolean);}
/* a light stem, so cancel and cancels and cancelled meet. Never below three
   letters, so "need" is not cut to "nee". */
function srcClaimsStem(w){
 var s=w.replace(/(?:ing|ed|es|s)$/,'');
 if(s.length<3)s=w;
 return s.replace(/([b-df-hj-np-tv-z])\1$/,'$1');}
/* a sentence that says something about the person: second person, not a
   question, and not only a social formula */
function srcClaimsPersonal(sentence){
 var s=String(sentence==null?'':sentence).trim();
 if(!s||/\?\s*$/.test(s))return false;
 var n=' '+normMap(s).s.trim()+' ';
 SRC_CLAIMS_SOCIAL.forEach(function(p){n=n.split(' '+p+' ').join(' ');});
 return n.trim().split(' ').some(function(w){return SRC_CLAIMS_YOU.indexOf(w)>=0;});}

/* DOES ONE CITED TURN SAY IT. Every content word of the sentence must be in
   ONE sentence of ONE cited turn, and that sentence must carry the same
   polarity: "You said why" is not supported by "I did not say why", though
   every word of it is there. One sentence and not the union of the turns,
   srcRecoveryQuoteSupport's own rule, because words gathered from two turns
   into one claim are a sentence the person never said. turns is the cited
   texts only, never the whole window. Pure. */
function srcClaimsSupport(sentence,turns){
 if(!Array.isArray(turns)||!turns.length)return false;
 var ws=srcClaimsWords(sentence);
 var neg=ws.some(function(w){return SRC_CLAIMS_NEG.indexOf(w)>=0;});
 var need=ws.filter(function(w){return SRC_CLAIMS_FRAME.indexOf(w)<0&&SRC_CLAIMS_NEG.indexOf(w)<0;}).map(srcClaimsStem);
 return turns.some(function(t){
  return typeof t==='string'&&srcClaimsSentences(t).some(function(part){
   var pw=srcClaimsWords(part);
   if(pw.some(function(w){return SRC_CLAIMS_NEG.indexOf(w)>=0;})!==neg)return false;
   var have=pw.map(srcClaimsStem);
   return need.every(function(w){return have.indexOf(w)>=0;});});});}

/* THE REPLY, BOUND OR REFUSED. resp is the server's JSON body, scope is the
   one srcClaimsScope built for this turn. Answers
     {ok:true, text, claims:[{type, text, evidence, refs}], citedTurns, scopeTurns}
   or {ok:false, reason, detail}, where reason is CQAI-007's: stale for a
   reply bound to another turn, invalid_schema for anything malformed,
   unsupported_claim for a claim its evidence does not carry. detail names
   which check, and never carries the person's words.
   citedTurns is what the personal claims cited; scopeTurns is everything
   this device approved, which is what the line's own srcLineOk reads, so a
   question that quotes the person's word is read against their turns. */
function srcClaimsBind(resp,scope){
 var no=function(reason,detail){return {ok:false, reason:reason, detail:detail};};
 if(!scope||!scope.turns)return no('invalid_schema','no_scope');
 if(!resp||typeof resp!=='object')return no('invalid_schema','no_body');
 if(resp.claimsRevision!==SRC_CLAIMS_REVISION)return no('invalid_schema','claims_revision');
 if(resp.turnId!==scope.turnId)return no('stale','turn_id');
 if(typeof resp.requestId!=='string'||!SRC_CLAIMS_REQUEST_ID.test(resp.requestId))return no('invalid_schema','request_id');
 var text=typeof resp.text==='string'?resp.text.trim():'';
 if(!text||text.length>SRC_CLAIMS_MAX_REPLY||/\n/.test(text))return no('invalid_schema','text');
 if(!Array.isArray(resp.claims)||resp.claims.length>SRC_CLAIMS_MAX)return no('invalid_schema','claims');
 var own=function(o,keys){return !!o&&typeof o==='object'&&!Array.isArray(o)&&
  Object.keys(o).length===keys.length&&keys.every(function(k){return Object.prototype.hasOwnProperty.call(o,k);});};
 var ids=scope.evidence, claims=[], cited=[];
 for(var i=0;i<resp.claims.length;i++){
  var c=resp.claims[i];
  if(!own(c,['type','text','evidence'])||SRC_CLAIM_TYPES.indexOf(c.type)<0)return no('invalid_schema','claim_shape');
  var span=typeof c.text==='string'?c.text.trim():'';
  if(!span||span.length>SRC_CLAIM_MAX_CHARS||text.indexOf(span)<0)return no('invalid_schema','span');
  if(!Array.isArray(c.evidence))return no('invalid_schema','evidence');
  for(var j=0;j<c.evidence.length;j++){
   var id=c.evidence[j];
   if(typeof id!=='string'||ids.indexOf(id)<0)return no('invalid_schema','foreign_evidence');
   if(c.evidence.indexOf(id)!==j)return no('invalid_schema','duplicate_evidence');}
  if(c.type==='personal'&&!c.evidence.length)return no('unsupported_claim','empty_evidence');
  var texts=c.evidence.map(function(x){return scope.turns[x];});
  var sentences=srcClaimsSentences(span);
  /* the type is the model's word for its own sentence; a sentence about the
     person is personal whatever it was filed under */
  var personal=c.type==='personal'||sentences.some(srcClaimsPersonal);
  if(personal){
   if(!texts.length)return no('unsupported_claim','filed_as_'+c.type);
   for(var k=0;k<sentences.length;k++){
    if(/\?\s*$/.test(sentences[k]))continue;
    if(!srcClaimsSupport(sentences[k],texts))return no('unsupported_claim','not_in_cited_turn');}
   texts.forEach(function(t){if(cited.indexOf(t)<0)cited.push(t);});}
  claims.push(Object.freeze({type:c.type, text:span, evidence:Object.freeze(c.evidence.slice()),
   refs:Object.freeze(c.evidence.map(function(x){return 'turn:'+scope.turnId+':'+x;}))}));}
 /* a sentence about the person that no claim covers asserted something
    with no reference at all, the one thing this contract exists to stop */
 var spans=claims.map(function(c){return c.text;});
 var bare=srcClaimsSentences(text).filter(function(s){
  var core=s.replace(/[.!?]+$/,'');
  return !spans.some(function(sp){return sp.indexOf(core)>=0;});});
 if(bare.some(srcClaimsPersonal))return no('unsupported_claim','unclaimed_personal');
 return {ok:true, text:text, claims:Object.freeze(claims), citedTurns:cited,
  scopeTurns:scope.evidence.map(function(x){return scope.turns[x];})};}

/* AN ID BACK TO ITS TURN, srcCanonResolve's shape. A ref from another turn,
   or one this turn never approved, is UNREAD with the reason and never the
   nearest turn standing in. The scope lives only as long as the turn, so a
   ref outlives its text on purpose: an old reply cites, it cannot reread. */
function srcClaimsResolve(ref,scope){
 var m=/^turn:([A-Za-z0-9_-]{8,64}):(u|r\d{1,2})$/.exec(String(ref==null?'':ref));
 if(!m)return {status:'UNREAD', reason:'not_turn', text:null};
 if(!scope||m[1]!==scope.turnId)return {status:'UNREAD', reason:'other_turn', text:null};
 if(scope.evidence.indexOf(m[2])<0)return {status:'UNREAD', reason:'not_in_scope', text:null};
 return {status:'READ', reason:'', id:m[2], text:scope.turns[m[2]]};}
