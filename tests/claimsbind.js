#!/usr/bin/env node
/* ============================================================
   CR-04, THE CLAIMS CONTRACT, THE DEVICE HALF. engine/srcclaims.js:
   srcClaimsScope, srcClaimsBind, srcClaimsSupport, srcClaimsResolve. The
   server half is reboot-os atuned/server/src/talk.js (talkClaimsScope,
   talkClaimsTake); the response bodies below are the shape it answers.

   THE GAP IS PROBED FIRST, on the check every V2 line already passes
   through (srcVetLine with the kept turns), so this file fails the day that
   check learns to read assertions itself and this module should be reread.

   No count is typed into this file. Every number is read off the run.
   ============================================================ */
const path=require('node:path'), fs=require('node:fs'), vm=require('node:vm');
/* engine/srcclaims.js is on APP_OMIT (BUILD.sh), so it is off the export
   list and every name is read off a context of its own, tests/canoncite.js's
   route. */
const ENG=path.resolve(process.env.ENGINE||'engine.js'), SRC=fs.readFileSync(ENG,'utf8');
function load(src){
 const ctx={console:{log(){},warn(){},error(){}}};
 vm.createContext(ctx); vm.runInContext(src||SRC,ctx,{filename:ENG});
 return new Proxy({},{get:(_,n)=>vm.runInContext('typeof '+String(n)+'==="undefined"?undefined:'+String(n),ctx)});}
const E=load();
let n=0;
function ok(c,m){n++;if(!c)throw new Error('FAIL: '+m);console.log('  ok    '+m);}

const TID='turn_abcdef012345';
const RID='3f2a9c1e-5b7d-4e2f-9a1b-0c3d5e7f9a1b';
/* srcTalkRecent's own shape: 'them' is the person, 'me' is Source AI */
const RECENT=[
 {speaker:'them', text:'My sister cancelled the meeting today.'},
 {speaker:'me', text:'That sounds like it landed hard on you.'},
 {speaker:'them', text:'I did not say anything to her.'}];
const CUR='Why does that keep happening?';
const scope=()=>E.srcClaimsScope(RECENT,CUR,'question',TID);
/* a body the way the server answers a negotiated turn */
function body(text,claims,extra){
 return Object.assign({version:2, identityVersion:E.SRC_IDENTITY.version, requestId:RID, text:text,
  act:'question', left:12, conversationRevision:E.SRC_TALK_RECOVERY_REVISION,
  claimsRevision:'conversation-claims-1', turnId:TID, claims:claims},extra||{});}
const cl=(type,text,evidence)=>({type:type,text:text,evidence:evidence});

/* 1. THE GAP, ON THE CHECK THAT RUNS TODAY. */
{
 const turns=[RECENT[0].text,RECENT[2].text,CUR];
 const vet=l=>E.srcVetLine(l,{kind:'model',text:turns.join('\n'),last:CUR,evidenceTurns:turns,
  ledger:E.evLedger(turns.join('\n'),[],{}),asked:[],passed:false});
 ok(vet('Your sister keeps letting you down.').ok,
  'gap: a pattern no kept turn says passes srcVetLine against the whole window');
 ok(vet('You said something to her.').ok,
  'gap: the opposite of "I did not say anything to her." passes, every word found somewhere');
 ok(!vet('You felt betrayed by your sister.').ok,
  'held today: a feeling the person never named is already refused at rule 6, and stays so');
}

/* 2. THE SCOPE: the person's own turns, bounded by a correction, never
   Source AI's line, and only ids on the wire. */
{
 const s=scope();
 ok(JSON.stringify(s.evidence)===JSON.stringify(['r0','r2','u']),
  'the scope approves the person\'s turns and the current one: '+s.evidence.join(','));
 ok(s.evidence.indexOf('r1')<0,'Source AI\'s own earlier line is never approved as evidence');
 const w=E.srcClaimsWire(s);
 ok(JSON.stringify(Object.keys(w).sort())===JSON.stringify(['claimsRevision','evidence','turnId']),
  'the wire carries the revision, the turn id and the ids, and no text');
 ok(!JSON.stringify(w).includes('sister'),'no word of any turn travels as evidence');
 ok(Object.isFrozen(s)&&Object.isFrozen(s.evidence)&&Object.isFrozen(s.turns),'the scope is frozen');
 ok(E.srcClaimsScope(RECENT,CUR,'question','short')===null,'a malformed turn id builds no scope');
 ok(E.srcClaimsScope(RECENT,'   ','question',TID)===null,'an empty current turn builds no scope');
 ok(JSON.stringify(E.srcClaimsScope(RECENT,'No, that is not what I meant.','correct',TID).evidence)==='["u"]',
  'a correction in the current turn approves only the correction');
 /* parity: the ids name exactly the texts srcRecoveryEvidence keeps, on
    every case here, so the two lists cannot drift apart unseen */
 const cases=[
  [RECENT,CUR,'question'],
  [RECENT,'No, I meant my brother.','correct'],
  [[{speaker:'them',text:'A first thing.'},{speaker:'them',text:'No, that is not what I meant.'},
    {speaker:'me',text:'Understood.'},{speaker:'them',text:'It was my brother.'}],'He left early.','say'],
  [[],'Only now.','say'],
  [[{speaker:'me',text:'Hello.'},{speaker:'them',text:'  '},{speaker:'them',text:'Real words.'}],'More.','say']];
 cases.forEach(function(c,i){
  const a=E.srcClaimsScope(c[0],c[1],c[2],TID), b=E.srcRecoveryEvidence(c[0],c[1],c[2]);
  ok(JSON.stringify(a.evidence.map(id=>a.turns[id]))===JSON.stringify(b.turns),
   'case '+(i+1)+': the scope\'s turns are srcRecoveryEvidence\'s turns, '+b.turns.length+' of them');});
}

/* 3. FAIL CLOSED ON SHAPE. Each malformation refuses the whole reply. */
{
 const good=[cl('personal','You said your sister cancelled the meeting.',['r0'])];
 const T='You said your sister cancelled the meeting. What happened after that?';
 const bad=[
  ['an unknown claims revision',body(T,good,{claimsRevision:'conversation-claims-2'}),'invalid_schema','claims_revision'],
  ['no claims revision at all',body(T,good,{claimsRevision:undefined}),'invalid_schema','claims_revision'],
  ['a reply bound to another turn',body(T,good,{turnId:'turn_someoneelse0'}),'stale','turn_id'],
  ['a request id that is not one',body(T,good,{requestId:'1234'}),'invalid_schema','request_id'],
  ['an empty reply',body('  ',good),'invalid_schema','text'],
  ['two paragraphs',body(T+'\nMore.',good),'invalid_schema','text'],
  ['claims that are not a list',body(T,{a:1}),'invalid_schema','claims'],
  ['five claims, over the ceiling',body(T,[0,1,2,3,4].map(()=>good[0])),'invalid_schema','claims'],
  ['an extra field on a claim',body(T,[Object.assign({why:'x'},good[0])]),'invalid_schema','claim_shape'],
  ['a missing field on a claim',body(T,[{type:'personal',text:good[0].text}]),'invalid_schema','claim_shape'],
  ['an unknown claim type',body(T,[cl('fact',good[0].text,['r0'])]),'invalid_schema','claim_shape'],
  ['a span that is not in the reply',body(T,[cl('personal','Your sister cancelled.',['r0'])]),'invalid_schema','span'],
  ['an id naming Source AI\'s own line',body(T,[cl('personal',good[0].text,['r1'])]),'invalid_schema','foreign_evidence'],
  ['an id past the window',body(T,[cl('personal',good[0].text,['r9'])]),'invalid_schema','foreign_evidence'],
  ['a durable id instead of an opaque one',body(T,[cl('personal',good[0].text,['entry:Fear:afraid'])]),'invalid_schema','foreign_evidence'],
  ['the same id twice',body(T,[cl('personal',good[0].text,['r0','r0'])]),'invalid_schema','duplicate_evidence'],
  ['a personal claim citing nothing',body(T,[cl('personal',good[0].text,[])]),'unsupported_claim','empty_evidence']];
 bad.forEach(function(b){
  const r=E.srcClaimsBind(b[1],scope());
  ok(!r.ok&&r.reason===b[2]&&r.detail===b[3],'refused, '+b[2]+'/'+b[3]+': '+b[0]);});
 ok(!E.srcClaimsBind(null,scope()).ok&&!E.srcClaimsBind(body(T,good),null).ok,'no body, or no scope, binds nothing');
 const r=E.srcClaimsBind(body(T,good),scope());
 ok(r.ok,'the same reply, well formed, binds');
 ok(Object.keys(r).indexOf('detail')<0&&!JSON.stringify(bad.map(b=>E.srcClaimsBind(b[1],scope()))).includes('sister'),
  'no refusal carries the person\'s words, only codes');
}

/* 4. SUPPORT: the cited turn has to say it. */
{
 const bind=(text,claims)=>E.srcClaimsBind(body(text,claims),scope());
 const r=bind('You said your sister cancelled the meeting. What happened after that?',
  [cl('personal','You said your sister cancelled the meeting.',['r0'])]);
 ok(r.ok&&r.claims.length===1&&r.claims[0].refs[0]==='turn:'+TID+':r0','a supported personal claim binds, cited as turn:'+TID+':r0');
 ok(JSON.stringify(r.citedTurns)===JSON.stringify([RECENT[0].text]),'citedTurns is the one cited turn, nothing else');
 ok(r.scopeTurns.length===3&&r.scopeTurns.indexOf(RECENT[1].text)<0,'scopeTurns is the approved scope, never Source AI\'s line');
 ok(Object.isFrozen(r.claims)&&Object.isFrozen(r.claims[0])&&Object.isFrozen(r.claims[0].refs),'a bound claim is frozen');

 const refused=[
  /* this one changes a content word too ("something" for "anything"), so
     it is held even with the polarity check gone. The case after it moves
     the polarity alone, and section 5 proves that one is what holds it. */
  ['"I did not say anything" read back as said, with a word changed',
   'You said something to her.',[cl('personal','You said something to her.',['r2'])]],
  ['the polarity alone flipped, every content word the turn\'s own',
   'Your sister did not cancel the meeting.',[cl('personal','Your sister did not cancel the meeting.',['r0'])]],
  ['a pattern no cited turn says',
   'Your sister keeps letting you down.',[cl('personal','Your sister keeps letting you down.',['r0'])]],
  ['a true sentence citing the wrong turn',
   'You said your sister cancelled the meeting.',[cl('personal','You said your sister cancelled the meeting.',['u'])]],
  ['words gathered from two turns into one sentence the person never said',
   'Your sister did not say anything about the meeting.',
   [cl('personal','Your sister did not say anything about the meeting.',['r0','r2'])]],
  ['a feeling added to what the turn said',
   'Your sister cancelled the meeting and you were hurt.',
   [cl('personal','Your sister cancelled the meeting and you were hurt.',['r0'])]]];
 refused.forEach(function(x){
  const b=bind(x[1],x[2]);
  ok(!b.ok&&b.reason==='unsupported_claim'&&b.detail==='not_in_cited_turn','refused: '+x[0]);});

 const fg=bind('Your sister keeps letting you down.',[cl('general','Your sister keeps letting you down.',[])]);
 ok(!fg.ok&&fg.reason==='unsupported_claim'&&fg.detail==='filed_as_general',
  'a sentence about the person filed as general is read as personal, and refused with nothing cited');
 const fp=bind('You were furious.',[cl('process','You were furious.',['r0'])]);
 ok(!fp.ok&&fp.detail==='not_in_cited_turn','filed as process and citing a turn, it is still held to what the turn says');
 const un=bind('Patterns repeat when nothing changes. You keep letting it happen.',
  [cl('general','Patterns repeat when nothing changes.',[])]);
 ok(!un.ok&&un.reason==='unsupported_claim'&&un.detail==='unclaimed_personal',
  'a sentence about the person that no claim covers is refused');

 const fine=[
  ['a question claims nothing about the person','What happened after she cancelled?',[]],
  ['a social formula is not a claim','Thank you. What happened next?',[]],
  ['a process claim about this exchange','I misread that. What did you mean?',[cl('process','I misread that.',[])]],
  ['a general claim about an idea','A cancelled plan can leave a gap in the day.',[cl('general','A cancelled plan can leave a gap in the day.',[])]],
  ['the person\'s own polarity, kept','You did not say anything to her.',[cl('personal','You did not say anything to her.',['r2'])]],
  ['a light stem meets its word','Your sister cancels the meeting.',[cl('personal','Your sister cancels the meeting.',['r0'])]],
  ['the current turn, cited as u','You asked why that keeps happening.',[cl('personal','You asked why that keeps happening.',['u'])]]];
 fine.forEach(function(x){ok(bind(x[1],x[2]).ok,'binds: '+x[0]);});
}

/* 5. THE CHECKS AGAINST KNOWN BAD ENGINES. Each variant is this engine
   with one check taken out, built here from the source text, and each must
   go red on the case that check exists for. The anchor is asserted present
   first, so a refactor that moves it fails this section instead of
   quietly loading the unchanged engine as the "bad" one. */
{
 const variant=(anchor,with_)=>{
  ok(SRC.split(anchor).length===2,'anchor present once for the variant: '+anchor.slice(0,48));
  return load(SRC.replace(anchor,with_));};
 const flip=body('Your sister did not cancel the meeting.',
  [cl('personal','Your sister did not cancel the meeting.',['r0'])]);
 const NOPOL=variant('if(pw.some(function(w){return SRC_CLAIMS_NEG.indexOf(w)>=0;})!==neg)return false;','');
 ok(NOPOL.srcClaimsBind(flip,NOPOL.srcClaimsScope(RECENT,CUR,'question',TID)).ok,
  'known bad: with the polarity check removed, the polarity-only flip binds');
 ok(!E.srcClaimsBind(flip,scope()).ok,'the real engine refuses it');
 const said=body('You said something to her.',[cl('personal','You said something to her.',['r2'])]);
 const NOSUP=variant('function srcClaimsSupport(sentence,turns){','function srcClaimsSupport(sentence,turns){return true;');
 ok(NOSUP.srcClaimsBind(said,NOSUP.srcClaimsScope(RECENT,CUR,'question',TID)).ok,
  'known bad: with the support check removed, a claim its turn does not carry binds');
 ok(!E.srcClaimsBind(said,scope()).ok,'the real engine refuses it');
 const loose=body('Patterns repeat when nothing changes. You keep letting it happen.',
  [cl('general','Patterns repeat when nothing changes.',[])]);
 const NOUNC=variant("if(bare.some(srcClaimsPersonal))return no('unsupported_claim','unclaimed_personal');",'');
 ok(NOUNC.srcClaimsBind(loose,NOUNC.srcClaimsScope(RECENT,CUR,'question',TID)).ok,
  'known bad: with the unclaimed sentence check removed, an uncited sentence about the person binds');
 ok(!E.srcClaimsBind(loose,scope()).ok,'the real engine refuses it');
 /* and what the server can prove alone: id membership accepts both */
 const s=scope();
 ok([flip,said].every(b=>b.claims.every(c=>c.evidence.length&&c.evidence.every(id=>s.evidence.indexOf(id)>=0))),
  'known bad: id membership alone, the server\'s proof, accepts both flipped claims');
 ok(E.srcClaimsSupport('You did not say anything to her.',[RECENT[2].text])&&
  !E.srcClaimsSupport('You did not say anything to her.',[RECENT[0].text]),
  'srcClaimsSupport reads only the turns it is handed');
 ok(!E.srcClaimsSupport('Your sister cancelled the meeting.',[]),'no cited turn supports nothing');
}

/* 6. RESOLVE, srcCanonResolve's shape, a fourth scope. */
{
 const s=scope();
 const r=E.srcClaimsResolve('turn:'+TID+':r2',s);
 ok(r.status==='READ'&&r.text===RECENT[2].text,'a ref resolves to its own turn');
 ok(E.srcClaimsResolve('turn:'+TID+':r1',s).reason==='not_in_scope','a ref to Source AI\'s line is not in scope');
 ok(E.srcClaimsResolve('turn:turn_otherturn00:r0',s).reason==='other_turn','a ref from another turn is not read against this one');
 ok(E.srcClaimsResolve('canon:NODES:1',s).reason==='not_turn'&&E.srcClaimsResolve('entry:Fear:afraid',s).reason==='not_turn',
  'a canon or a Journal id is not a turn id');
 ok(E.srcCanonResolve('turn:'+TID+':r0').reason==='not_canon','and a turn id is not a canon id, both ways');
 ok(E.srcClaimsResolve('turn:'+TID+':r0',null).status==='UNREAD','with no scope, nothing resolves');
}

console.log('claimsbind '+n+'/'+n+' checks passed');
