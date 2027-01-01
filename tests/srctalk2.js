#!/usr/bin/env node
/* ============================================================
   THE SMARTER CONVERSATION LAYER, the engine half. CQAI-004/005, Section 49
   of the TDD addendum, headless, against the built engine.js, run from the
   repo root:

        node tests/srctalk2.js

     ACT       the richer act a v2 reply is told, read off exactly the facts
               srcModelKind already reads (srcmodel.js's own o shape), never
               a second classification of the same turn
     TURN      one SRC_CHAT row, reduced to {speaker,text} and redacted the
               same way the current turn is, 'me' (Source AI) kept as 'me',
               a person's own row ('me' in SRC_CHAT's own naming) becoming
               'them'
     RECENT    up to the shared ceiling, oldest first, the current turn
               excluded, a row with nothing sendable left out rather than
               sent empty
     SESSION   the second yes (CQAI-003): never true without the first, and
               false the moment either is revoked

   CHECKED AGAINST A KNOWN BAD MAPPING FIRST where the standing rule applies:
   a mapper that answers 'say' for every act must fail ACT's own distinct-
   acts check, run in this file before the real one.
   ============================================================ */
'use strict';
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const {srcModelAct,srcTalkTurn,srcTalkRecent,srcModelConsentSession,srcModelConsent,
 srcModelStrip,srcModelWho,SRC_TALK_RECENT_MAX,SRC_MODEL_MAX_TURN,SRC_MODEL_SOCIAL,srcConversationRoute,srcRecoveryEvidence,srcModelTake,SRC_TALK_RECOVERY_REVISION}=E;
/* 22 December, commit 782833b9c: the per-turn cap went 600 to 1500 so a long story reaches the model, so
   these four oversize checks use the exported cap plus one instead of a typed 601 (which now fits). */
const OVER=SRC_MODEL_MAX_TURN+1;
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};

g('=== ACT, read off the same facts srcModelKind already reads ===');
ok(srcModelAct({said:false})==='say','an unsaid turn (not eligible) still answers a safe default');
ok(srcModelAct({said:true,reflect:true})==='say','a reflection falls back to say, same as srcModelKind');
ok(srcModelAct({said:true,move:'vent'})==='vent','venting is its own act');
ok(srcModelAct({said:true,move:'pass'})==='decline_question','a pass reads as a decline');
ok(srcModelAct({said:true,move:'ask'})==='lead','an app question with no act is lead');
ok(srcModelAct({said:true,move:'ask',act:'anything'})!=='lead','an ask WITH an act is not the reading question');
['greet','thanks','bye','sorry','check','shift'].forEach(a=>{
 ok(srcModelAct({said:true,move:'listen',act:a})===a,'social act '+a+' passes through by name');});
['decline_advice','decline_question','listen_pause','listen_resume','brief','clarify'].forEach(a=>{
 ok(srcModelAct({said:true,move:'listen',act:a})===a,'listen act '+a+' passes through by name');});
ok(srcModelAct({said:true,move:'listen'})==='say','a plain listening turn with no named act is say');
ok(srcModelAct({said:true,move:'open'})==='say','the opening turn is say');
ok(srcModelAct({said:true,move:'safe'})==='say','never classified past safe here; srcModelEligible refuses it first');

g('=== KNOWN BAD MAPPING, checked against this file\'s own test first ===');
const BAD_ACT=function(){return 'say';};
let distinct=0;
['vent','decline_question','lead','greet','thanks','clarify','listen_pause'].forEach((a,i)=>{
 var facts=[{said:true,move:'vent'},{said:true,move:'pass'},{said:true,move:'ask'},
  {said:true,move:'listen',act:'greet'},{said:true,move:'listen',act:'thanks'},
  {said:true,move:'listen',act:'clarify'},{said:true,move:'listen',act:'listen_pause'}][i];
 if(srcModelAct(facts)===a)distinct++;});
ok(distinct===7,'the real mapper gives 7 of 7 distinct acts their own name');
let badDistinct=0;
[{said:true,move:'vent'},{said:true,move:'pass'},{said:true,move:'ask'}].forEach(facts=>{
 if(BAD_ACT(facts)!=='say')badDistinct++;});
ok(badDistinct===0,'a mapper that always answers say is caught failing this same check (0 of 3 distinct)');

g('=== TURN, one row reduced and redacted ===');
const WHO=srcModelWho({name:'Dana Lee',who:{}},null);
ok(srcTalkTurn(null,WHO)===null,'no row is no turn');
ok(srcTalkTurn({w:'me',t:''},WHO)===null,'an empty row sends nothing');
ok(srcTalkTurn({w:'me',t:'  '},WHO)===null,'a blank row sends nothing');
const mine=srcTalkTurn({w:'me',t:'Dana Lee keeps snapping at her sister.'},WHO);
ok(!!mine&&mine.speaker==='them'&&!mine.text.includes('Dana')&&!mine.text.includes('Lee'),
 'a person\'s own row (SRC_CHAT w:me) becomes speaker them, name already stripped');
const srcRow=srcTalkTurn({w:'src',q:'You said that happens when you feel unheard.'},WHO);
ok(!!srcRow&&srcRow.speaker==='me'&&srcRow.text==='You said that happens when you feel unheard.',
 'Source AI\'s own row (SRC_CHAT w:src) becomes speaker me, nothing of its own to strip');
ok(srcTalkTurn({w:'open',q:'hi'},WHO)===null,'a row that is neither me nor src sends nothing');

g('=== AN EARLIER TURN PASSES THE SAFETY SCREEN ===');
{const held='I want to kill myself.';
 ok(E.srcSafe(held)&&srcTalkTurn({w:'me',t:held},WHO)===null,'an earlier turn the safety reader fires on is not sent');
 const b=E.srcPersonBrief({becoming:held,thread:held,change:held,stack:held,memory:[{w:[],t:held}],quest:{title:held,n:1,m:7},laws:['Patience']},WHO,[]);
 ok(!!b&&b.text.indexOf('Patience')>=0&&b.text.toLowerCase().indexOf('kill myself')<0,'and a note that matches is left out: '+(b&&b.text));
 ok(E.mirrorView([{id:'a',k:'want',from:'said',t:held},{id:'b',k:'want',from:'said',t:'To rest more.'}]).length===1,'and a row of the daily reading');
 ok(E.relwBody('x',held,[]).ok===false,'and a written release is not asked for');}

g('=== RECENT, bounded, oldest first, current turn excluded ===');
const cur={w:'src',q:'now'};
const chat=[
 {w:'me',t:'First thing I said.'},
 {w:'src',q:'First thing you said back.'},
 {w:'me',t:'Second thing I said.'},
 cur,
 {w:'src',q:'This has not happened yet and must never appear.'},
];
const rec=srcTalkRecent(chat,cur,WHO);
ok(rec.length===2,'only two earlier rows; current user is excluded: got '+rec.length);
ok(rec[0].text==='First thing I said.'&&rec[0].speaker==='them','oldest first, person as them');
ok(rec[1].text==='First thing you said back.','previous assistant reply is last, not current user');
ok(!JSON.stringify(rec).includes('must never appear'),'nothing after the current turn is ever included');
ok(srcTalkRecent(chat,cur,WHO,1).length===1,'a smaller max trims from the oldest end');
ok(srcTalkRecent(chat,cur,WHO,0).length===0,'max 0 sends nothing');
ok(srcTalkRecent([],cur,WHO).length===0,'an empty thread sends nothing');
ok(srcTalkRecent(null,cur,WHO).length===0,'no thread at all sends nothing, never throws');
const long=[];
for(let i=0;i<SRC_TALK_RECENT_MAX+5;i++)long.push({w:'me',t:'turn '+i});
long.push(cur);
ok(srcTalkRecent(long,cur,WHO).length===SRC_TALK_RECENT_MAX,
 'a long thread is capped at the shared ceiling ('+SRC_TALK_RECENT_MAX+'), not sent whole');
ok(srcTalkRecent(long,cur,WHO)[0].text==='turn 4','trimmed from the oldest end, excluding the current utterance');
const gappy=[{w:'me',t:''},{w:'me',t:'Real line.'},{w:'open',q:'skip'},{w:'me',t:'current'},cur];
ok(srcTalkRecent(gappy,cur,WHO).length===1&&srcTalkRecent(gappy,cur,WHO)[0].text==='Real line.',
 'a row with nothing sendable is left out, not sent as a gap');

g('=== SESSION, the second yes never stands without the first ===');
ok(srcModelConsentSession(null,'Anthropic')===false,'no stored choice, no session grant');
ok(srcModelConsentSession({c:'yes',v:2,by:'Anthropic',scopes:{utterance:true,session:true}},'Anthropic')===true,
 'both yeses, to the same company, by the current version: session stands');
ok(srcModelConsentSession({c:'yes',v:2,by:'Anthropic',scopes:{utterance:false,session:true}},'Anthropic')===false,
 'session true with utterance false is not a grant: the first yes must itself be valid');
ok(srcModelConsentSession({c:'no',scopes:{session:true}},'Anthropic')===false,
 'a no, however the scopes object reads, is never a session grant');
ok(srcModelConsentSession({c:'yes',v:2,by:'OpenAI',scopes:{utterance:true,session:true}},'Anthropic')===false,
 'a session grant given to a different company than the one asking does not stand');
ok(srcModelConsentSession({c:'yes',v:2,by:'Anthropic',scopes:{utterance:true,session:false}},'Anthropic')===false,
 'the first yes alone, with session never granted, is not a session grant');

g('=== CR-01/02 recovery transport and context ===');
const facts={recoveryReady:true,consent:'yes',on:true,move:'listen',said:false,text:'What does that mean?'};
const route=(o={})=>srcConversationRoute('journal',o.text||facts.text,{facts:{...facts,...o}});
ok(route({act:'clarify'}).modelEligible&&route({act:'clarify'}).act==='clarify','clarification reaches V2 even if legacy composer has no line');
ok(route({act:'ask'}).act==='question'&&route({act:'ask'}).modelEligible,'direct question reaches V2');
ok(route({act:'reject'}).act==='correct'&&route({act:'reject'}).modelEligible,'correction reaches V2');
ok(route({text:"No, that's not what I meant."}).act==='correct','explicit correction not recognized by old classifier still reaches V2');
ok(route({reflect:true,text:'I keep checking.'}).modelEligible,'current-turn reflection does not force local mirroring');
ok(route({act:'complain'}).act==='complain'&&route({act:'complain'}).modelEligible,'complaint reaches V2');
ok(route({move:'ask',text:'I am frustrated.'}).act==='say','suggested legacy ask is not a forced lead');
ok(route({text:'Explain what that means.'}).act==='explain','explicit depth request');
ok(route({text:"I'm not sure."}).act==='uncertain','uncertainty');
ok(route().revision===SRC_TALK_RECOVERY_REVISION,'negotiated revision');
for(const o of [{consent:'no'},{on:false},{example:true},{safe:true},{capped:true},{move:'vent'},{move:'pass'},{quiet:true},{intent:'vent'},{act:'listen_pause'},{text:'x'.repeat(OVER)}])
 ok(!route(o).modelEligible,'local boundary retained '+JSON.stringify(o));
const u1={w:'me',t:'Same words.',a:0},u2={w:'me',t:'Same words.',a:30},u3={w:'me',t:'new topic',a:90};
const mixed=[u1,{w:'src',q:'A reply.'},u2,{w:'src',q:'local history',historyGrant:{}},{w:'src',q:'pending',mp:true},{w:'src',q:'x'.repeat(OVER)},u3,cur];
const exact=srcTalkRecent(mixed,cur,WHO,8,u3,0);
ok(exact.filter(x=>x.text==='Same words.').length===2,'earlier repeated utterances remain');
ok(!exact.some(x=>x.text==='new topic'||x.text==='local history'||x.text==='pending'||x.text.length>SRC_MODEL_MAX_TURN),'no current turn, local-history line, pending text or oversized row');
ok(srcTalkRecent(mixed,cur,WHO,8,u3,90).length===0,'new topic sends no old context');
ok(srcTalkRecent(mixed,cur,WHO,8,u3,30).filter(x=>x.text==='Same words.').length===1,'topic scope excludes earlier segment');
ok(srcTalkRecent(mixed,cur,WHO,8,{},0).length===0,'stale current identity fails closed');
ok(srcModelTake('a'.repeat(281))===''&&srcModelTake('a'.repeat(281),true).length===281,'legacy and recovery reply caps separate');
ok(srcModelTake('a'.repeat(OVER),true)==='','recovery cap aligned with TTS');


g('=== CR-04 negotiated history pairs and correction-scoped evidence ===');
{
 const earlier={w:'me',t:'I was worried.',a:1},reply={w:'src',q:'What happened?'};
 const correction={w:'me',t:'I meant I was tired.',a:40},next={w:'me',t:'What next?',a:80};
 const tail=[earlier,reply,correction,cur];
 const one=srcTalkRecent(tail,cur,WHO,1,correction,0,true);
 ok(one.length===1&&one[0].speaker==='them'&&one[0].text===earlier.t,'a tight negotiated window keeps the user, not an orphan assistant');
 ok(srcTalkRecent(tail,cur,WHO,1,correction,0,false)[0].speaker==='me','legacy truncation remains unchanged');
 const pair=srcTalkRecent(tail,cur,WHO,2,correction,0,true);
 ok(pair.length===2&&pair[0].speaker==='them'&&pair[1].speaker==='me','negotiated window retains chronological roles');
 const gap=[earlier,reply,{w:'me',t:'x'.repeat(OVER)},{w:'src',q:'Reply to a missing turn.'},correction,cur];
 ok(srcTalkRecent(gap,cur,WHO,8,correction,0,true).length===0,'a nonsendable user is a hard context gap');
 const privateReply=[earlier,{w:'src',q:'Private history',mHistory:true},correction,cur];
 ok(JSON.stringify(srcTalkRecent(privateReply,cur,WHO,8,correction,0,true))===JSON.stringify([{speaker:'them',text:earlier.t}]),'local history assistant stays private');
 const privateUser={w:'me',t:'Private user',historyGrant:{}};
 ok(srcTalkRecent([earlier,reply,privateUser,{w:'src',q:'Do not send'},correction,cur],cur,WHO,8,correction,0,true).length===0,'local-only user context cannot be bridged');
 const redacted={w:'me',t:'Dana Lee felt tired.',a:1};
 const stripped=srcTalkRecent([redacted,reply,correction,cur],cur,WHO,2,correction,0,true);
 ok(stripped.length===2&&!JSON.stringify(stripped).includes('Dana')&&!JSON.stringify(stripped).includes('Lee'),'paired window still runs real redaction');
 const currentEvidence=srcRecoveryEvidence(pair,correction.t,'correct');
 ok(currentEvidence.text===correction.t&&currentEvidence.last===correction.t,'explicit correction invalidates earlier support for this turn');
 const correctedHistory=[earlier,reply,correction,{w:'src',q:'Invented detail.'},next,cur];
 const recent=srcTalkRecent(correctedHistory,cur,WHO,8,next,0,true);
 const after=srcRecoveryEvidence(recent,next.t,'question');
 ok(after.text===correction.t+'\n'+next.t&&after.last===next.t,'subsequent validation cannot reuse pre-correction or assistant evidence');
 const unchanged=srcRecoveryEvidence(pair,next.t,'question');
 ok(unchanged.text===earlier.t+'\n'+next.t,'normal continuity retains approved user context');
 ok(srcRecoveryEvidence([],next.t,'question').text===next.t,'current-only scope keeps no history');
 ok(srcRecoveryEvidence([null,{speaker:'me',text:'assistant'},{speaker:'them',text:17}],next.t,'question').text===next.t,'invalid evidence rows never become strings');
}

g('=== Phase III correction punctuation and evidence preservation ===');
{
 const cases=[
 [
  "That’s not what I meant.",
  "correct"
 ],
 [
  "No, that’s not right.",
  "correct"
 ],
 [
  "You’re repeating my question.",
  "complain"
 ],
 [
  "I’m not sure.",
  "uncertain"
 ],
 [
  "I don’t know.",
  "uncertain"
 ],
 [
  "That‘s not it.",
  "correct"
 ],
 [
  "That’s interesting.",
  "say"
 ],
 [
  "I’m enjoying this.",
  "say"
 ],
 [
  "You’re listening.",
  "say"
 ],
 [
  "That’s not a question.",
  "say"
 ],
 [
  "What’s going on?",
  "question"
 ],
 [
  "Explain what’s happening.",
  "explain"
 ],
 [
  "I meant I was tired.",
  "correct"
 ],
 [
  "Actually, I said I was tired.",
  "correct"
 ],
 [
  "You're repeating my question.",
  "complain"
 ],
 [
  "I'm not sure.",
  "uncertain"
 ],
 [
  "I don't know.",
  "uncertain"
 ],
 [
  "That's not right.",
  "correct"
 ],
 [
  "That is not right.",
  "correct"
 ],
 [
  "Tell me what’s happening.",
  "explain"
 ]
];
 cases.forEach(([text,expected])=>ok(E.srcRecoveryAct({text})===expected,'recovery act: '+text));
 const history=[
 "That's not what I meant. I was tired.",
 "That’s not what I meant. I was tired.",
 "That‘s not what I meant. I was tired.",
 "Actually, I said I was tired."
];
 history.forEach(text=>{
  const result=E.srcRecoveryEvidence([{speaker:'them',text:'I was angry.'},{speaker:'me',text:'You were angry.'},{speaker:'them',text}],'What now?','question');
  ok(JSON.stringify(result.turns)===JSON.stringify([text,'What now?']),'correction evidence preserves original text and removes superseded statement: '+text);
 });
 const explicit=[
 [
  "That’s interesting.",
  "reject",
  "correct"
 ],
 [
  "I’m not sure.",
  "clarify",
  "clarify"
 ],
 [
  "That’s fine.",
  "complain",
  "complain"
 ]
];
 explicit.forEach(([text,act,expected])=>ok(E.srcRecoveryAct({text,act})===expected,'explicit act precedence: '+act));
}

g('=== R021 executive response planning and process feedback ===');
{
 const common={consent:'yes',on:true,recoveryReady:true,move:'listen'};
 const route=facts=>srcConversationRoute('journal',facts.text||'',{facts:{...common,...facts}});
 const cases=[
  ["Please stop reflecting my sentences back to me.","complain"],
  ["You aren't listening to what I'm asking.","complain"],
  ["I haven't told you what happened yet.","correct"],
  ["You’re not asking me any important questions.","complain"],
  ["My colleague said you aren't listening to me.","say"],
  ["I told my colleague to stop reflecting my sentences.","say"],
  ["I haven't told my colleague what happened yet.","say"],
  ["Why are you asking about my body?","question"],
  ["Can we discuss the disagreement first?","question"],
  ["You keep repeating the same thing.","complain"]
 ];
 cases.forEach(([text,act])=>ok(route({text}).act===act,'process classification: '+text));
 let plan=route({text:'I want to discuss the disagreement.'}).dialogue||{};
 ok(plan.goal==='story'&&plan.move==='explore'&&plan.reason==='invite_event'&&!plan.bodyQuestionAllowed,'invite event before body');
 plan=route({text:'I want to discuss the disagreement, not physical sensations.',dialogue:plan}).dialogue||{};
 ok(plan.bodyDeclined===true&&plan.move==='explore'&&!plan.bodyQuestionAllowed,'explicit body boundary persists');
 plan=route({text:'Why are you asking about my body?',dialogue:plan}).dialogue||{};
 ok(plan.move==='answer'&&plan.bodyDeclined===true&&!plan.bodyQuestionAllowed,'answer before another question');
 plan=route({text:'I have not told you what happened yet.',dialogue:plan}).dialogue||{};
 ok(plan.move==='repair'&&plan.eventKnown===false&&plan.bodyDeclined===true,'repair missing event');
 plan=route({text:'You are not listening to my request.',dialogue:plan}).dialogue||{};
 ok(plan.move==='repair'&&plan.goal==='story','repair without replacing topic');
 plan=route({text:'At the meeting my colleague interrupted me.',eventKnown:true,dialogue:plan}).dialogue||{};
 ok(plan.move==='explore'&&plan.eventKnown===true&&plan.reason==='follow_stated_event','follow verified event');
 plan=route({text:'I wanted to finish explaining.',dialogue:plan}).dialogue||{};
 ok(plan.reason==='follow_stated_event'&&plan.bodyDeclined===true,'keep state through later turn');
 let reset=route({text:'Something else.',dialogue:plan,dialogueBoundary:true}).dialogue||{};
 ok(reset.goal==='unspecified'&&!reset.eventKnown&&!reset.bodyDeclined,'reset across boundary');
 for(const fact of [{safe:true},{quiet:true},{move:'vent'},{act:'listen_pause'},{move:'pass'}]){
  const r=route({text:'I want to discuss this.',dialogue:plan,...fact});
  ok(!r.modelEligible&&r.dialogue&&!r.dialogue.questionAllowed&&!r.dialogue.bodyQuestionAllowed,'protected boundary: '+JSON.stringify(fact));
 }
 /* A STORY MAY BE ASKED WHERE AFTER ITS OPENING TURN, 13 December (the
    comment at srcRecoveryPlan's return). Red on the build before it: every
    explore turn answered false, so a named subject was never asked where. */
 {
  const open=route({text:'I want to talk about my brother.'}).dialogue||{};
  ok(open.move==='explore'&&!open.bodyQuestionAllowed,'story opener still invites the event before the body');
  const told=route({text:'He yelled at me in front of everyone.',dialogue:open}).dialogue||{};
  ok(told.move==='explore'&&told.reason==='invite_event'&&told.bodyQuestionAllowed===true,'after the opener, an unwitnessed story turn may be asked where');
  const known=route({text:'At the meeting my colleague interrupted me.',eventKnown:true,dialogue:open}).dialogue||{};
  ok(known.reason==='follow_stated_event'&&known.bodyQuestionAllowed===true,'a witnessed event may be asked where');
  const again=route({text:'I want to talk about my sister too.',dialogue:told}).dialogue||{};
  ok(again.move==='explore'&&!again.bodyQuestionAllowed,'a newly named subject invites its event first again');
  const declined=route({text:'He yelled at me.',dialogue:{...told,bodyDeclined:true}}).dialogue||{};
  ok(declined.move==='explore'&&!declined.bodyQuestionAllowed,'a declined body stays declined inside the story');
  for(const fact of [{safe:true},{quiet:true},{move:'vent'},{move:'pass'}])
   ok(!(route({text:'He yelled at me.',dialogue:told,...fact}).dialogue||{}).bodyQuestionAllowed,'boundary still holds the body question: '+JSON.stringify(fact));
 }
 const no=route({text:'Can we discuss this?',consent:'no',dialogue:plan});
 ok(!no.modelEligible&&no.reason==='consent','plan never grants consent');
 const guided=route({text:'Continue.',guided:true,move:'ask'});
 /* 21 December, owner ruling: the sniffer's guided walk no longer keeps a turn off the model; the plan is
    still made, and the reply's own door (the friend kind) is what holds it. */
 ok(guided.modelEligible&&guided.dialogue&&guided.dialogue.move==='guided','guided turn still planned, and now reaches the model');
 const rt=o=>srcConversationRoute('journal','What does that mean?',{facts:{recoveryReady:true,consent:'yes',on:true,move:'listen',said:false,text:'What does that mean?',...o}});
 ok(rt({history:true}).modelEligible,'a history line no longer keeps a turn on the device');
 ok(rt({act:'decline_question'}).modelEligible,'a declined question no longer keeps a turn on the device');
 ok(rt({intent:'decline_advice'}).modelEligible&&rt({intent:'move_on'}).modelEligible,'a declined advice and a move on no longer keep a turn on the device (the reply door holds a question after a no, rule 16)');
 ok(!rt({intent:'vent'}).modelEligible&&!rt({act:'listen_pause'}).modelEligible,'the vent and the pause still keep a turn on the device');
 ok(route({text:'Goodbye.',act:'bye'}).dialogue?.move==='close','close without more questions');
 ok(!Object.prototype.hasOwnProperty.call(route({text:'Hello.',recoveryReady:false}),'dialogue'),'legacy path unchanged');
}

g('=== R022 executive planning across compound turns and local routes ===');
{
 const common={consent:'yes',on:true,recoveryReady:true,move:'listen'};
 const r=(text,more={})=>srcConversationRoute('journal',text,{facts:{...common,text,...more}});
 const cases=[
 ['I had a difficult afternoon. I want to discuss what upset me.','story'],
 ['I had a bad day, and I want to talk about it.','story'],
 ['I had a difficult day; can we discuss it?','story'],
 ['I was tired. Could we explore that?','story'],
 ['I wanted to rest, but I would like to talk about this.','story'],
 ['I told my friend that I want to discuss this.','unspecified'],
 ['My colleague said, "I want to discuss this."','unspecified'],
 ['I do not want to talk about this.','unspecified'],
 ['I wanted to discuss this yesterday.','unspecified'],
 ['I am concerned about tomorrow.','unspecified']
 ];
 cases.forEach(([text,goal])=>{const p=r(text).dialogue;ok(p.goal===goal&&(goal!=='story'||p.reason==='invite_event')&&!p.bodyQuestionAllowed,'compound goal: '+text);});
 const p=r('I want to discuss the disagreement, not physical sensations.',{eventKnown:true}).dialogue;
 ok(p.eventKnown&&p.bodyDeclined,'setup verified event and declined body');
 const invalidated=r('There is more to say.',{dialogue:p,eventKnown:false}).dialogue;
 ok(!invalidated.eventKnown&&invalidated.reason==='invite_event'&&invalidated.bodyDeclined,'host invalidation clears stale event only');
 const shifted=r('New topic.',{dialogue:p,act:'shift'}).dialogue;
 ok(shifted.goal==='unspecified'&&!shifted.eventKnown&&!shifted.bodyDeclined,'explicit shift clears prior subject state');
 const shiftedIntent=r('New topic.',{dialogue:p,intent:'shift'}).dialogue;
 ok(shiftedIntent.goal==='unspecified'&&!shiftedIntent.eventKnown&&!shiftedIntent.bodyDeclined,'explicit shift intent clears state');
 const malformed=r('Something else.',{dialogue:{goal:'story',eventKnown:true,bodyDeclined:true,version:'unknown'}}).dialogue;
 ok(malformed.goal==='unspecified'&&!malformed.eventKnown&&!malformed.bodyDeclined,'unknown prior plan version does not carry state');
 for(const boundary of [{on:false},{consent:'no'},{capped:true},{safe:true},{quiet:true}]){
  const input={recoveryReady:false,dialogueLocal:true,dialogue:p,...boundary};
  const planned=r('I want to discuss this.',input);
  const legacy=r('I want to discuss this.',{...input,dialogueLocal:false});
  const {dialogue,...fields}=planned;
  ok(!!dialogue&&JSON.stringify(fields)===JSON.stringify(legacy)&&!planned.modelEligible,'local plan preserves transport gate: '+JSON.stringify(boundary));
  if(boundary.safe||boundary.quiet)ok(dialogue&&!dialogue.questionAllowed&&!dialogue.bodyQuestionAllowed,'local safety/quiet boundary retained');
 }
 const local=r('I want to discuss this.',{recoveryReady:false,dialogueLocal:true,on:false});
 ok(local.dialogue?.move==='explore'&&local.dialogue?.reason==='invite_event','offline story plan available without a provider');
 ok(!Object.prototype.hasOwnProperty.call(r('I want to discuss this.',{recoveryReady:false,on:false}),'dialogue'),'legacy callers unchanged without opt in');
}

g('=== R024 direct process refusal and relational feedback ===');
{
 const prior={version:'dialogue-plan-1',goal:'story',eventKnown:true,bodyDeclined:false};
 const r=(text,extra={})=>srcConversationRoute('journal',text,{facts:{text,move:'listen',consent:'yes',on:true,recoveryReady:true,dialogue:prior,...extra}});
 const cases=[
  ['I am not talking about where I feel this.',true],
  ["I'm not asking about where I feel that.",true],
  ["Please don't ask where I feel this.",true],
  ['Please stop asking about my body.',true],
  ["I don't want to discuss my body.",true],
  ['Do not ask me about physical sensations.',true],
  ["You’re not acting like you hear what I said.",false],
  ["You don't sound very friendly.",false],
  ['You do not sound particularly warm.',false]
 ];
 cases.forEach(([text,body])=>{const o=r(text),p=o.dialogue;
  ok(o.act==='complain'&&p.move==='repair'&&p.reason==='repair_first'&&p.bodyDeclined===body&&p.goal==='story'&&p.eventKnown&&!p.bodyQuestionAllowed,'direct process repair: '+text);
 });
 const negatives=[
  "My colleague said you don't sound very friendly.",
  'I am not talking about my work.',
  "I'm not talking about where my friend feels it.",
  'My colleague asked me to stop asking about my body.',
  'She said, "Please stop asking about my body."',
  'I do not want to discuss my report.',
  'You sound friendly.',
  'I do not want to discuss physical sensations with my doctor.'
 ];
 negatives.forEach(text=>{const o=r(text),p=o.dialogue;ok(o.act==='say'&&!p.bodyDeclined&&p.eventKnown&&p.move==='explore','not directed at this conversation: '+text);});
 const denied=r('Please stop asking about my body.').dialogue;
 ok(r('My colleague called.',{dialogue:denied}).dialogue.bodyDeclined,'explicit refusal persists through the next event');
 ok(!r('New subject.',{dialogue:denied,dialogueBoundary:true}).dialogue.bodyDeclined,'explicit subject boundary resets refusal');
 const safety=r("You don't sound very friendly.",{safe:true});
 ok(!safety.modelEligible&&safety.dialogue.move==='safety'&&!safety.dialogue.questionAllowed,'safety remains authoritative');
 const quiet=r('Please stop asking about my body.',{quiet:true});
 ok(!quiet.modelEligible&&!quiet.dialogue.questionAllowed,'quiet remains authoritative');
 const no=r('Please stop asking about my body.',{consent:'no'});
 ok(!no.modelEligible&&no.reason==='consent','process feedback cannot grant consent');
}


g('=== R050 explicit body refusal with bounded temporal qualifiers ===');
{
 const prior={version:'dialogue-plan-1',goal:'unspecified',eventKnown:false,bodyDeclined:false};
 const r=(text,extra={})=>srcConversationRoute('journal',text,{facts:{text,move:'listen',consent:'yes',on:true,recoveryReady:true,dialogue:prior,...extra}});
 const positive=[
  "Please don't ask me where I feel it right now.",
  "I don't want to talk about my body right now.",
  "I'm not talking about where I feel it today.",
  'Please stop asking about my body for now.',
  "Don't ask me about my body again.",
  "I don't want to discuss physical sensations at the moment.",
  'Do not ask me about bodily sensations anymore.',
  'Please stop asking about body sensations any more.',
  'Please stop asking about my body.'
 ];
 const misses=positive.filter(text=>{const o=r(text),p=o.dialogue;
  return !(o.act==='complain'&&p.move==='repair'&&p.bodyDeclined&&!p.bodyQuestionAllowed&&r('My colleague called.',{dialogue:p}).dialogue.bodyDeclined);});
 ok(!misses.length,'direct refusal and persistence: '+JSON.stringify(misses));
 const negatives=[
  'She said, "Don’t ask me about my body right now."',
  "I don't want to discuss my body image right now.",
  "I don't want to discuss my body with my doctor today.",
  "I'm not talking about where my friend feels it today.",
  "I don't want to discuss my report right now.",
  "I don't want to discuss my body yesterday."
 ];
 const falseHits=negatives.filter(text=>{const o=r(text);return o.act==='complain'||o.dialogue.bodyDeclined;});
 ok(!falseHits.length,'quoted, third-person and unrelated statements unchanged: '+JSON.stringify(falseHits));
 const denied=r(positive[0]).dialogue;
 ok(!r('New subject.',{dialogue:denied,dialogueBoundary:true}).dialogue.bodyDeclined&&
   !r(positive[0],{consent:'no'}).modelEligible&&
   !r(positive[0],{safe:true}).dialogue.questionAllowed&&
   !r(positive[0],{quiet:true}).dialogue.questionAllowed,'existing subject, consent, safety and quiet gates preserved');
}


g('=== R052 compound direct refusal preserves explicit boundary ===');
{
 const prior={version:'dialogue-plan-1',goal:'unspecified',eventKnown:false,bodyDeclined:false};
 const r=(text,extra={})=>srcConversationRoute('journal',text,{facts:{text,move:'listen',consent:'yes',on:true,recoveryReady:true,dialogue:prior,...extra}});
 const positive=[
  'Please stop asking about my body. I want to discuss the meeting.',
  "I don't want to discuss my body right now. Can we talk about my manager?",
  "Please stop asking where I feel it, and let's talk about the meeting.",
  'I want to discuss the meeting. Please stop asking where I feel it.',
  'Please stop asking about my body. My colleague called.',
  'Please stop asking about my body; I want to talk about work.',
  "I don't want to discuss my body at the moment."
 ];
 const negative=[
  'My colleague said, "Please stop asking about my body."',
  'Please stop asking about my body image. I want to discuss the meeting.',
  "I don't want to discuss my body with my doctor today.",
  'My colleague asked me to stop asking about my body.',
  'I want to discuss my body image. I want to talk about the meeting.',
  'My colleague told me to stop asking about my body.',
  'I want to discuss the meeting. I do not want to discuss my report.'
 ];
 const misses=positive.filter(text=>{const o=r(text),p=o.dialogue;
  return !(o.act==='complain'&&p.move==='repair'&&p.bodyDeclined&&!p.bodyQuestionAllowed&&r('My colleague called.',{dialogue:p}).dialogue.bodyDeclined);});
 ok(!misses.length,'direct compound refusal and persistence: '+JSON.stringify(misses));
 const falseHits=negative.filter(text=>{const o=r(text);return o.act==='complain'||o.dialogue.bodyDeclined;});
 ok(!falseHits.length,'quoted and unrelated compound turns unchanged: '+JSON.stringify(falseHits));
 const denied=r(positive[0]).dialogue;
 ok(denied.goal==='story'&&!r('New subject.',{dialogue:denied,dialogueBoundary:true}).dialogue.bodyDeclined&&
   !r(positive[0],{consent:'no'}).modelEligible&&!r(positive[0],{safe:true}).dialogue.questionAllowed&&
   !r(positive[0],{quiet:true}).dialogue.questionAllowed,'topic, subject reset, consent, safety and quiet preserved');
}


g('=== R058 named-affect refusal and reported instruction distinction ===');
{
 const prior={version:'dialogue-plan-1',goal:'unspecified',eventKnown:false,bodyDeclined:false};
 const r=(text,extra={})=>srcConversationRoute('journal',text,{facts:{text,move:'listen',guided:true,consent:'yes',on:true,recoveryReady:true,dialogue:prior,...extra}});
 const cases=[
  [
    "Please don't ask me about my body.",
    true
  ],
  [
    "Don't ask me where I feel it.",
    true
  ],
  [
    "Stop asking about my body.",
    true
  ],
  [
    "I'm not talking about where I feel it.",
    true
  ],
  [
    "I don't want to discuss physical sensations.",
    true
  ],
  [
    "I don't want to discuss my body right now.",
    true
  ],
  [
    "I'm not talking about where I feel my anger.",
    true
  ],
  [
    "Please stop asking where I feel this in my body.",
    true
  ],
  [
    "I don't want to talk about where I feel that in my body.",
    true
  ],
  [
    "My friend said, \"Don't ask me about my body.\"",
    false
  ],
  [
    "I told him don't ask about my body.",
    false
  ],
  [
    "My friend told me not to focus on my body.",
    false
  ],
  [
    "I want to talk about my body.",
    false
  ],
  [
    "My friend doesn't want to talk about my body.",
    false
  ],
  [
    "I was not talking about physical sensations yesterday.",
    false
  ],
  [
    "She said don't ask about my body.",
    false
  ],
  [
    "I want to discuss the disagreement, not physical sensations.",
    true
  ],
  [
    "Please don't focus on my body.",
    true
  ],
  [
    "I don't want to discuss my body image right now.",
    false
  ],
  [
    "I don't want to discuss my body with my doctor today.",
    false
  ],
  [
    "Please stop asking about my body. I want to discuss the meeting.",
    true
  ],
  [
    "I want to discuss the meeting. Please stop asking where I feel it.",
    true
  ],
  [
    "I want to discuss the meeting. I do not want to discuss my report.",
    false
  ],
  [
    "My colleague said, \"Please stop asking about my body.\"",
    false
  ],
  [
    "I told my friend that I want to discuss this.",
    false
  ],
  [
    "I’m not talking about where I feel my shame today.",
    true
  ],
  [
    "I said I don't want to focus on my body yesterday.",
    false
  ]
];
 const misses=cases.filter(([text,expected])=>r(text).dialogue.bodyDeclined!==expected);
 ok(!misses.length,'direct vs reported boundary: '+JSON.stringify(misses));
 const explicit=cases.filter(([text,expected])=>expected&&/where I feel/i.test(text));
 ok(explicit.every(([text])=>{const o=r(text),p=o.dialogue;return o.act==='complain'&&p.move==='repair'&&!p.bodyQuestionAllowed&&r('My colleague called.',{dialogue:p}).dialogue.bodyDeclined;}),'direct named or located refusal repairs and persists');
 const denied=r(explicit[0][0]).dialogue;
 ok(!r('New subject.',{dialogue:denied,dialogueBoundary:true}).dialogue.bodyDeclined&&!r(explicit[0][0],{safe:true}).dialogue.questionAllowed&&!r(explicit[0][0],{quiet:true}).dialogue.questionAllowed&&!r(explicit[0][0],{consent:'no'}).modelEligible,'subject, safety, quiet and consent gates preserved');
}

g('=== R04 P0-07 one decision per turn, and a correction is a boundary (G01) ===');
{
 /* The property: a route that carries a plan never also tells a transport
    to do what that plan forbids. The full account sits at the lines in
    engine/srctalk2.js; this is the short form a reader of the gate needs.

    WHAT WAS MEASURED on main at 89be7420c. srcConversationRoute's v1 branch
    decided transport with srcModelEligible/srcModelAct (say, social, lead)
    and, beside it, the dialogue plan with srcRecoveryPlan, and never
    compared the two. "I would rather not answer that." under an app
    question came back modelEligible true, act 'lead', with the plan's own
    questionAllowed false: the page spent a model turn whose reply
    srcModelLead always ends on the walk's question, which
    srcJournalReplyAllowed then always holds, and the person is told the
    reply was held. "Stop repeating what I say." planned as repair went out
    as 'say', the model told to say the words back to a complaint about
    exactly that. Five corpus turns, two route shapes.

    THE FIX. On the v1 branch a plan with no question never sends 'lead'
    and a repair never goes out (v1 has no act for one; recovery carries
    'correct' and 'complain' itself). It only narrows, and a vetoed turn
    reads 'move', srcModelEligible's existing word for a turn Source AI
    answers itself. Safety is in the property below though no clause
    handles it, because both eligibility checks already refuse it first;
    this is where that claim is held.

    G01, CORRECTION-AWARE CONTEXT. srcRecoveryEvidence drops every user turn
    before a 'correct' act, but srcRecoveryPlan carried eventKnown across
    that same boundary: after "My sister cancelled the meeting today." then
    "No, that's not what I meant.", evidence held one turn and the plan
    still said the event was known, so "What happened next?" could ride on
    an event the person had just taken back. Only the host's witness on
    the correcting turn itself (o.eventKnown true) re-establishes it.

    Run first against exactly the two measured route shapes, which must
    fail, or this check proves nothing. Against main's engine.js this
    section fails 5 checks; against the fix it passes. */
 const agrees=o=>!o.dialogue||!o.modelEligible||
  (o.dialogue.move!=='safety'&&!(!o.dialogue.questionAllowed&&o.act==='lead')&&!(!o.recovery&&o.dialogue.move==='repair'));
 const bad1={act:'lead',modelEligible:true,dialogue:{move:'listen',questionAllowed:false}};
 const bad2={act:'say',modelEligible:true,dialogue:{move:'repair',questionAllowed:true}};
 ok(!agrees(bad1)&&!agrees(bad2),'known bad: the pre-fix route shapes fail the property');
 const prior={version:'dialogue-plan-1',goal:'story',eventKnown:true,bodyDeclined:false};
 const base={consent:'yes',on:true,said:true,dialogueLocal:true};
 const corpus=[
  {move:'ask',intent:'decline_question',text:'I would rather not answer that.'},
  {move:'ask',intent:'move_on',text:'Let us move on.'},
  {move:'ask',text:'My chest was tight.'},
  {move:'listen',text:'Stop repeating what I say.'},
  {move:'listen',text:"That's not what I meant, it was my sister.",dialogue:prior},
  {move:'listen',text:"I haven't told you what happened yet.",dialogue:prior},
  {move:'listen',text:'I want to talk about the meeting.'},
  {move:'listen',text:'What do you mean?'},
  {move:'listen',act:'bye',text:'Goodbye.'},
  {move:'listen',text:'My jaw was tight all morning.',dialogue:prior},
  {move:'safe',text:'I do not want to be here.'},
  {move:'listen',text:'Something else.',safe:true}
 ];
 const v1=corpus.map(f=>srcConversationRoute('journal','',{facts:{...base,...f,recoveryReady:false}}));
 const v2=corpus.map(f=>srcConversationRoute('journal','',{facts:{...base,...f,recoveryReady:true}}));
 const disagree=[...v1,...v2].map((o,i)=>[corpus[i%corpus.length].text,o.act,o.dialogue&&o.dialogue.move]).filter((x,i)=>!agrees([...v1,...v2][i]));
 ok(!disagree.length,'no route tells a transport what its own plan forbids: '+JSON.stringify(disagree));
 ok(v1.every((o,i)=>JSON.stringify(o.dialogue)===JSON.stringify(v2[i].dialogue)),'one planner: v1 and recovery routes carry the identical plan for the same turn');
 ok(!v1[0].modelEligible&&v1[0].reason==='move'&&!v1[1].modelEligible&&v1[1].reason==='move','a declined or moved-on question is never sent as a lead');
 ok(!v1[3].modelEligible&&v1[3].reason==='move'&&v1[3].dialogue.move==='repair','a complaint about repetition is not sent to be said back');
 ok(v2[3].modelEligible&&v2[3].act==='complain','the recovery transport still carries the repair act itself');
 ok(v1[2].modelEligible&&v1[2].act==='lead'&&v1[9].modelEligible&&v1[9].act==='say','ordinary lead and say turns still leave on v1, unchanged');
 /* G01: the plan's carried event and the evidence window agree at a correction */
 const corr=v2[4], ev=srcRecoveryEvidence([{speaker:'them',text:'My sister cancelled the meeting today.'}],corpus[4].text,corr.act);
 ok(corr.act==='correct'&&ev.turns.length===1&&corr.dialogue.eventKnown===false,'a correction drops the carried event, as the evidence window already does');
 const rewitnessed=srcConversationRoute('journal','',{facts:{...base,...corpus[4],recoveryReady:true,eventKnown:true}});
 ok(rewitnessed.dialogue.eventKnown===true,'a correction that itself witnesses the event keeps it known');
 const after=srcConversationRoute('journal','',{facts:{...base,move:'listen',text:'It was about the budget.',recoveryReady:true,dialogue:corr.dialogue}});
 ok(after.dialogue.reason==='invite_event'&&!after.dialogue.eventKnown,'the turn after a correction re-invites the event instead of following the retracted one');
 ok(srcConversationRoute('journal','',{facts:{...base,move:'listen',act:'complain',text:'You keep repeating.',recoveryReady:true,dialogue:prior}}).dialogue.eventKnown===true,'a complaint is not a correction and keeps the event');
}

g('=== R04 P0-06 the style/safety split (TALK_RULES, engine/qcheck.js) ===');
{
 /* Round 0/1 named every srcVetLine rule's tier and removed one measured
    false style hold (a bare 'great' in SRC_LINE_PRAISE held "You went
    through a great deal today."), and merged with no gate holding either:
    no test named TALK_RULES, talkRuleTier or the lines it freed. P1-14's
    reconciliation links each R04 requirement to the test that gates it, so
    this is that test for P0-06. Known bad first: a table that reads every
    rule as style must fail the "safety stays safety" check, or the check
    is reading something other than the table. */
 const {TALK_RULES,talkRuleTier,srcLineReason,srcVetLine}=E;
 const hard=[4,5,11,12,13,14,16,18,19], claims=[3,6,7,17];
 const holds=tier=>hard.every(n=>tier(n)==='safety')&&claims.every(n=>tier(n)==='claim');
 ok(!holds(()=>'style'),'known bad: an all-style table fails the hard tier check');
 ok(holds(talkRuleTier),'consent, crisis and no-diagnosis rules stay hard, evidence rules stay claim');
 ok(Object.keys(TALK_RULES).length===19&&Object.keys(TALK_RULES).every(n=>['route','claim','style','safety'].includes(TALK_RULES[n])),'every rule carries exactly one known tier');
 ok(talkRuleTier(99)==='safety'&&srcLineReason(99)==='safety_hold','an unknown rule fails closed, as safety');
 const ctx={kind:'model',text:'I had a long meeting with my boss today.'};
 const freed=["There's a great deal in this entry about the meeting.",'You went through a great deal today.',"It's been a great while since you brought up your boss."];
 ok(freed.every(l=>srcVetLine(l,ctx).ok),'the measured false style holds stay passed');
 const broken=srcVetLine('You are broken.',ctx), praise=srcVetLine('Great job today.',ctx);
 ok(!broken.ok&&broken.reasons.includes('safety_hold'),'a verdict on the person still holds as safety');
 ok(!praise.ok&&praise.reasons.includes('style_hold')&&!praise.reasons.includes('safety_hold'),'praise still holds, and as style only');
}

g('=== CR-04, conversation-claims-1: the scope, the binding, and support read per claim ===');
{
 /* Known bad first: a verdict that only checks membership (the id is in
    scope) must pass the over-reaching claim below, or the "membership is
    not support" check is reading something else. */
 const {srcClaimsVerdict,SRC_TALK_CLAIMS_REVISION}=E;
 ok(SRC_TALK_CLAIMS_REVISION==='conversation-claims-1','the revision is named once, as the server names it');
 const recent=[{speaker:'them',text:'My sister cancelled the meeting today.'},{speaker:'me',text:'What happened after that?'},
  {speaker:'them',text:'I just went home.'}];
 const ev=srcRecoveryEvidence(recent,'I keep thinking about it.','say');
 ok(JSON.stringify(ev.ids)==='["r0","r2","u"]','ids name recent by position, user turns only, current last');
 ok(ev.ids.length===ev.turns.length&&ev.turns[1]==='I just went home.','ids[k] names turns[k]');
 const fixed=srcRecoveryEvidence(recent.concat([{speaker:'me',text:'Go on.'},{speaker:'them',text:"No, that's not what I meant."}]),'It was my brother.','say');
 ok(JSON.stringify(fixed.ids)==='["r4","u"]','a correction drops the earlier ids with the earlier turns');
 ok(JSON.stringify(srcRecoveryEvidence(recent,'No, I meant my brother.','correct').ids)==='["u"]','a correcting turn cites only itself');
 const scope={claimsRevision:'conversation-claims-1',turnId:'turn_abcdef12',evidence:ev.ids}, T=ev.turns;
 const J=(text,claims,o)=>Object.assign({claimsRevision:'conversation-claims-1',turnId:'turn_abcdef12',text,claims},o||{});
 const over=J('You were furious with your sister. What did that change?',[{type:'personal',text:'You were furious with your sister.',evidence:['r0']}]);
 const MEMBERSHIP_ONLY=(j,sc)=>j.claims.every(c=>c.evidence.every(id=>sc.evidence.includes(id)))?'':'invalid_schema';
 ok(MEMBERSHIP_ONLY(over,scope)==='','known bad: a membership-only verdict passes the over-reaching claim');
 ok(srcClaimsVerdict(over,scope,T)==='unsupported_claim','the real verdict holds a claim that says more than the turn it cites');
 ok(srcClaimsVerdict(J('Your sister cancelled the meeting today. What did that change for you?',
  [{type:'personal',text:'Your sister cancelled the meeting today.',evidence:['r0']}]),scope,T)==='','an honest cited claim passes');
 ok(srcClaimsVerdict(J('You keep thinking about it. What stays with you most?',
  [{type:'personal',text:'You keep thinking about it.',evidence:['u']}]),scope,T)==='','the current turn said back, citing u, passes');
 ok(srcClaimsVerdict(J('You keep thinking about it.',[{type:'personal',text:'You keep thinking about it.',evidence:['r0']}]),scope,T)==='unsupported_claim',
  'the same sentence citing the wrong turn is held: support is read against the cited turn only');
 ok(srcClaimsVerdict(J('What did you feel when she cancelled?',[]),scope,T)==='','a question is not a claim');
 ok(srcClaimsVerdict(J('You keep thinking about it.',[{type:'personal',text:'You keep thinking about it',evidence:['u']}]),scope,T)==='',
  'a span copied without its full stop still covers its sentence');
 ok(srcClaimsVerdict(J('An imprint is a stored charge. What made you ask?',[{type:'general',text:'An imprint is a stored charge.',evidence:[]}]),scope,T)==='',
  'a general claim needs no personal evidence');
 const schema=[
  ['no envelope',null],['wrong revision',J('Hi.',[],{claimsRevision:'conversation-claims-0'})],
  ['another turn',J('Hi.',[],{turnId:'turn_other99'})],['no claims list',J('Hi.',undefined)],
  ['assistant cited',J('Hi.',[{type:'personal',text:'Hi.',evidence:['r1']}])],
  ['personal, no id',J('Your sister cancelled.',[{type:'personal',text:'Your sister cancelled.',evidence:[]}])],
  ['an id never sent',J('Hi.',[{type:'process',text:'Hi.',evidence:['r9']}])]];
 schema.forEach(([n,j])=>ok(srcClaimsVerdict(j,scope,T)==='invalid_schema','invalid_schema: '+n));

 /* THE GAP A FIRST VERSION OF srcClaimsVerdict LEFT OPEN, 13 December, and
    PR #323's srcclaims.js own measured example for it: a verdict that only
    checked srcVetLine's whole-line rules against the cited turns, never
    whether the cited text actually carries the claim, passed a pattern no
    turn says and the polarity-flipped opposite of what the person said.
    Known bad first, by hand: with the srcClaimsSupport call removed from
    srcClaimsVerdict (restore the three-line patch below to see it), both
    read '' instead of 'unsupported_claim'. */
 const recent2=[{speaker:'them',text:'My sister cancelled the meeting today.'},{speaker:'me',text:'How are you feeling?'},
  {speaker:'them',text:'I did not say anything to her.'}];
 const ev2=srcRecoveryEvidence(recent2,'Why does that keep happening?','say');
 ok(JSON.stringify(ev2.ids)==='["r0","r2","u"]','the second fixture keeps both of the person\'s own turns');
 const scope2={claimsRevision:'conversation-claims-1',turnId:'turn_abcdef34',evidence:ev2.ids}, T2=ev2.turns;
 const J2=(text,claims)=>({claimsRevision:'conversation-claims-1',turnId:'turn_abcdef34',text,claims});
 ok(srcClaimsVerdict(J2('Your sister keeps letting you down.',
  [{type:'personal',text:'Your sister keeps letting you down.',evidence:['r0']}]),scope2,T2)==='unsupported_claim',
  'a pattern no cited turn says is held, not passed on membership alone');
 ok(srcClaimsVerdict(J2('You said something to her.',
  [{type:'personal',text:'You said something to her.',evidence:['r2']}]),scope2,T2)==='unsupported_claim',
  'the opposite of what the person said, every word of it found somewhere, is held on polarity');
 ok(srcClaimsVerdict(J2('My sister cancelled the meeting today.',
  [{type:'personal',text:'My sister cancelled the meeting today.',evidence:['r0']}]),scope2,T2)==='',
  'the turn\'s own words, cited honestly, still pass');
}

/* CQ KNOWS WHAT IT DID, 24 December (CQ design D4): the hub's answers in the
   model's window, and the claim of a finished job. */
{
 const L=E.srcTalkWithHub, me=t=>({w:'me',t,a:1}), src=q=>({w:'src',q});
 const a=me('my boss shouted'), b=src('What did he say?'), c=me('what did you just do'), cur=src('');
 const chat=[a,b,c,cur], log=[{after:b,at:3,said:'quick release',line:'How many lines?'},{after:b,at:3,said:'',line:'I ran it and it saved.',job:true}];
 const m=L(chat,log), rec=srcTalkRecent(m,cur,WHO,undefined,c,0,true);
 ok(rec.map(r=>r.speaker+':'+r.text).join('|')==='them:my boss shouted|me:What did he say?|them:quick release|me:How many lines?|me:I ran it and it saved.','the hub\'s answers sit where they happened, as CQ\'s own turns: '+JSON.stringify(rec));
 ok(rec[4].job===true&&rec[2].hub===1,'and a job is marked by its save');
 ok(chat.length===4&&L(chat,[])===chat&&L(null,log).length===3,'the page\'s own thread is never written to');
 const only=[c,cur], r2=srcTalkRecent(L(only,[{after:null,at:0,said:'how is my avatar',line:'It is well.'}]),cur,WHO,undefined,c,0,true);
 ok(r2.length===2&&r2[0].speaker==='them','before the first turn of a talk the ask goes with the answer, so the window never opens on a reply: '+JSON.stringify(r2));
 ok(srcTalkRecent(L(only,[{after:{},at:0,said:'run it',line:'Starting.'}]),cur,WHO,undefined,c,0,true).length===2,'an answer whose talk has ended goes first');
 const ev=srcRecoveryEvidence([{speaker:'them',text:'my boss shouted'},{speaker:'them',text:'no',hub:1},{speaker:'me',text:'Okay.',hub:1}],'and I froze','say');
 ok(JSON.stringify(ev.ids)==='["r0","u"]','a no to the hub is not evidence and does not wipe what was said before it: '+JSON.stringify(ev.ids));
 const yes=['Done, I added breathing to your ritual.','I just saved that.','I’ve deleted it.','It’s in your ritual.','Okay, done.','That is saved.','I ran a release for you.'];
 const no=['No, it did not save.','You saved her that day.','I have not changed anything.','Are you done with him?','You said “I added too much.”','What did you do when it was over?','Was it done to you?','So it’s done, you and him.'];
 ok(yes.every(E.srcDoneClaim),'a finished job claimed is seen: '+JSON.stringify(yes.filter(x=>!E.srcDoneClaim(x))));
 ok(!no.some(E.srcDoneClaim),'and talk is not one: '+JSON.stringify(no.filter(E.srcDoneClaim)));
}

g('=== 24 December, the owner\'s recorded talk (engine/srclucid.js) ===');
{
 const {lucRead,lucHold,lucLine,lucLast,lucAim,lucDoubt,lucDoubtAnswer,lucTaken,lucForget,srcVetLine,srcRecoveryAct,srcTalkRecent}=E;
 const act=(t,p)=>lucRead(t,p).act, fr=(l,last,o)=>srcVetLine(l,Object.assign({kind:'friend',text:last,last:last},o||{}));
 /* what each turn is */
 [['I said anxious, not apathy.','correct'],['Not apathy, I said anxious.','correct'],["Wow, I didn't say it's hard to get up right now.",'correct'],['You got that wrong.','correct'],
  ['How did you lose the thread?','complain'],['How do you lose a thread? You should never lose a thread.','complain'],['Tell me how you lost a thread.','complain'],
  ["Great. Can we stick with my conversation since this is about me, not about you?",'complain'],["You're not making sense.",'complain'],["You're stupid.",'complain']]
  .forEach(([t,a])=>{ok(act(t)===a,'"'+t+'" is '+a+': '+act(t)); ok(srcRecoveryAct({text:t})===a,'and the model is told so: '+srcRecoveryAct({text:t}));});
 ["I didn't say anything to him.","I never said goodbye.","How do you say no to people?","How do you lose a friend like that?","You lose the ones you love.","I said yes and he laughed.","He said I didn't say it right.","She told me I got it wrong.","My boss lost the thread of the meeting.","He is so stupid."]
  .forEach(t=>ok(act(t)==='','a story, not a correction: "'+t+'" '+act(t)));
 ok(act("I didn't say I loved her.",'Who was there?')===''&&act("I didn't say I loved her.",'You loved her. When did it start?')==='correct','"I didn\'t say" about the past is a correction only when CQ just said it');
 /* deeper */
 ['Yeah, I need a deeper question from you than that.','I need a deeper question','go deeper','dig in','Ask me deeper questions.','can we go deeper on that','ask me a better question'].forEach(t=>{
  ok(lucRead(t).deep,'asks to go deeper: "'+t+'"'); const r=E.hubIntent(t,{}); ok(r&&r.intent==='deeper','and the card has it: "'+t+'" '+JSON.stringify(r));});
 ['I went deeper into debt','I need to go in','go in','the cut was deeper than that','I dug in the garden','he wants a better job'].forEach(t=>ok(!lucRead(t).deep,'a story: "'+t+'"'));
 const T=['Yeah, I need a deeper question from you than that.','What do you want?','Nothing works. I was trying to figure out what to do next.'];
 ok(lucLast(T).c==='I was trying to figure out what to do next','the last thing HE said, not a request or a question: '+JSON.stringify(lucLast(T)));
 ok(['what it meant to them','what they wanted','what it cost them','the first time it happened'].every((h,i)=>lucAim(T,i).indexOf(h)===0&&/figure out what to do next/.test(lucAim(T,i))),'four layers, in his order, on his words: '+lucAim(T,0));
 ok(!fr('What do you mean by that?','I need a deeper question').ok&&!fr('Okay, deeper.','I need a deeper question').ok&&fr('What did it cost you?','I need a deeper question').ok,'a deeper question is asked, never queried');
 /* his feeling wins */
 ok(!fr("What's been going on with the apathy?","I'm anxious, and I want you to help me.").ok,'anxious is not answered with apathy');
 ok(!fr('What made you so sad?',"I'm anxious.").ok&&fr('What is the anxiety about?',"I'm anxious.").ok&&fr('What happened next?',"I'm anxious.").ok,'another feeling is held, his own in another form is not');
 ok(fr('He sounds proud of you.','It makes me feel small and angry.').ok&&fr('Was your boss scared too?',"I'm anxious.").ok&&!fr('Your sadness is loud today.',"I'm anxious.").ok,'a feeling CQ gives somebody else is not a claim about him, one it gives him is');
 { const all='My boss is such a perfectionist and my dad used to do the same thing to me. It makes me feel small and angry, I am so tired of it. He said it was fine but not good enough and I just froze.', his='It makes me feel small and angry, I am so tired of it.', R=(...t)=>(E.srcReleaseOffer(t,2)||{}).line||'';
   /* REPLACED 24 December, owner: "did you just judge me?" No line tells him what he carries. The offer is his own word or nothing. */
   ok(R('My boss is such a perfectionist.','He said it was fine but not good enough and I just froze.','I went home.')==='','a talk where he named nothing is offered nothing');
   ok(/^You said \u201c[a-z ]+\.\u201d Release it\?$/.test(R('My boss is such a perfectionist.',his,'I went home.'))&&!/apathy|carrying/i.test(R('My boss is such a perfectionist.',his,'I went home.')),'he said angry, so it is not apathy: '+R('My boss is such a perfectionist.',his,'I went home.'));
   ok(!fr('You are carrying apathy there.',his).ok&&typeof E.srcPlaceTell==='undefined','and nothing says what he carries'); }
 ok(fr('Was he scared?','My boss was angry.').ok,'a feeling of somebody else is not his');
 ok(!fr('What is the apathy like?','I said anxious, not apathy.').ok&&!fr('What makes it hard to get up?',"I didn't say it's hard to get up.").ok,'what he took back is not said again');
 ok(!fr('And the apathy?','The bus was late.',{gone:[['apathy']]}).ok&&fr('Where did the apathy come from?','Maybe it is apathy.',{gone:[['apathy']]}).ok,'nor later in the talk, unless he says it himself');
 /* about CQ */
 ok(!fr('I lost the thread when I jumped ahead. What happened?','How did you lose the thread?').ok&&!fr("I guessed. I made that up. What happened?",'How did you lose the thread?').ok,'no account of how it failed');
 ok(!fr("You're right. I'll stick to what you said. What happened?",'I said anxious, not apathy.').ok,'no promise about itself');
 ok(fr('Yeah, I got ahead of you. What were you working out?','How did you lose the thread?').ok,'one plain sentence and back to him passes');
 ok(fr("I'm here. I'm listening.",'Are you there?').ok,'an ordinary answer about itself is not an account of a failure');
 /* words he never said */
 ok(!fr('You were talking about getting angry at the beavers and throwing them into the woods. What happened?','I had bugs all day and nothing worked.').ok,'the beavers are held');
 ok(fr('You were talking about your boss.','My boss shouted at me.').ok&&fr('You said it was working before.','It worked last week.').ok,'what he did say is not');
 /* the line that stands in */
 const L=o=>lucLine(Object.assign({said:[],turns:[]},o));
 ok(L({text:"I'm anxious, and I want you to help me."})[0]==='Anxious. What are you anxious about?','his word, one question: '+L({text:"I'm anxious, and I want you to help me."})[0]);
 ok(L({text:'I said anxious, not apathy.'})[0]==='Oh, anxious. Got it. What are you anxious about?','a correction is warm and one breath: '+L({text:'I said anxious, not apathy.'})[0]);
 ok(/^Oh, okay, you didn\u2019t say that\. What are you anxious about\?$/.test(L({text:"I didn't say it's hard to get up.",turns:["I'm anxious."]})[0]),'a denied line goes back to what he did say: '+L({text:"I didn't say it's hard to get up.",turns:["I'm anxious."]})[0]);
 const E3=L({text:"I'm anxious.",said:['You said \u201cit rained.\u201d What was that like?','And then?','Who was there?']})[0], E4=L({text:"I'm anxious.",said:['You said \u201cit rained.\u201d What was that like?','And then?','Who was there?','When?']})[0];
 ok(E3==='What are you anxious about?'&&E4==='Anxious. What are you anxious about?','his words are handed back at most one turn in four: '+E3+' | '+E4);
 ['I had a long day at work.',"I'm anxious.",'I said anxious, not apathy.','How did you lose the thread?','go deeper',"This is about me."].forEach(t=>{
  const a=L({text:t,turns:['I was trying to sleep.']}); ok(a.length>0&&a.every(q=>(q.match(/\?/g)||[]).length===1&&!/tell me (?:more|about)|going on with|lost the thread|\u2014/i.test(q)&&srcVetLine(q,{kind:'friend',text:t+'\nI was trying to sleep.',last:t}).ok),'never a stock line, one question, and it passes its own door: '+t+' '+JSON.stringify(a[0]));
  ok(L({text:t,quiet:true}).every(q=>!/\?/.test(q)),'and with questions off it asks none: '+L({text:t,quiet:true}));});
 /* two hearings */
 const D=(a,ask)=>lucDoubt(a.map(x=>({t:x[0],c:x[1]})),ask||''), at='What are you trying to get at?', up='What are you trying to get up?';
 let d=D([[up,0.6],[at,0.55]]); ok(d&&d.ask==='Did you say get at?'&&d.ask.split(' ').length<=5,'a close other hearing is asked about, five words: '+JSON.stringify(d&&d.ask));
 ok(lucDoubtAnswer('get at',d)===at&&lucDoubtAnswer('at',d)===at&&lucDoubtAnswer('I said get up',d)===up&&lucDoubtAnswer('the second one',d)===at&&lucDoubtAnswer("I'm anxious",d)==='','his answer settles the sentence, and another sentence is its own turn');
 d=D([['the beavers made me mad',0.6],['the bugs made me mad',0.55]],'Which bugs?'); ok(d&&d.pick==='the bugs made me mad'&&!d.ask,'the hearing that answers what CQ asked is taken: '+JSON.stringify(d));
 ok(D([[at,0.93],[up,0.4]])===null&&D([[at,0],[up,0]])===null&&D([['I walked home',0.9],['I walk home',0.88]])===null&&D([['the bus was late',0.9],['a bus was late',0.89]])===null,'a clear one, one with no score, an ending and an article ask nothing');
 d=D([['something about the war',0.3]]); ok(d&&d.low&&!d.ask,'a low score with no other hearing is only marked');
 /* a corrected sentence */
 ok(E.lucHeard("I'm gonna quit my job",true)===E.lucHeard('I am going to quit my job.',true)&&E.lucHeard("I can't go",true)===E.lucHeard('I cannot go',true)&&E.lucHeard('I said apathy',true)!==E.lucHeard('I said anxious',true)&&E.lucHeard('Yes, I went.')==='yes i went','one sentence written two ways is one sentence, another word is not');
 /* taken back */
 ok(JSON.stringify(lucTaken("I didn't say it's hard to get up.",'',['The bus was late.',up]))==='[1]','the turn that held the misheard words is the one taken back');
 ok(JSON.stringify(lucTaken('You got that wrong.','',['The beavers were loud.','The bus was late.']))==='[0]'&&lucTaken('The bus was late.','',['x y'])+''==='','you got that wrong takes back the last one, a story none');
 const c1={w:'me',a:0,b:5,t:'The bus was late.'},c2={w:'src',q:'And then?'},c3={w:'me',a:6,b:9,t:'The beavers were loud.',mis:1},c4={w:'src',q:'Which beavers?'},c5={w:'me',a:10,b:20,t:'I walked home.'},c6={w:'src',q:'x'};
 const rec=srcTalkRecent([c1,c2,c3,c4,c5,c6],c6,{names:[],emails:[],ids:[]},undefined,c5,0,true);
 ok(JSON.stringify(rec.map(x=>x.text))==='["The bus was late.","And then?"]','a turn that is not his word leaves the talk with the answer to it, and nothing before it is lost: '+JSON.stringify(rec));
 { const kv={}; E.bindStore(k=>kv[k]===undefined?null:kv[k],(k,v)=>{kv[k]=v; return true;}); const now=Date.now(), names=()=>E.thrLive('luc',now).map(r=>r.p).sort().join();
   E.thrRecord('luc',[{p:'the apathy thing',a:'',loss:false},{p:'the boss thing',a:'',loss:false}],{now:now,own:true}); const was=names();
   lucForget('luc',x=>E.lucDenied(x,['apathy']),true); ok(was==='the apathy thing,the boss thing'&&names()==='the boss thing','the word he corrected leaves the ledger and nothing else does: '+was+' > '+names()); }
 ok(typeof lucForget==='function'&&E.lucDenied('the apathy thing',['apathy'])&&!E.lucDenied('the boss thing',['apathy']),'and a thread that carries the word he corrected is the one thrown away');
}

g('=== 24 December, his second talk: a feeling he names is heard (lucNamed) ===');
{
 const {lucNamed,lucLine,lucHold,srcVetLine}=E, L=(t,o)=>lucLine(Object.assign({text:t,said:[],turns:[]},o||{}));
 /* his lines 4, 10, 16, 18, 20, 22, 24, then the family: his word, and what CQ says */
 [["There's this really hot chick that I like, but I just don't know if I could talk to her.",'','You don\u2019t know if you could. What do you think would happen?'],
  ['Being rejected.','rejected','Rejected. What do you picture happening?'],
  ['Hesitant is a negative impression.','hesitant','Hesitant. What did you think would happen?'],
  ['I decided not to talk to her. I walked away. I felt small.','small','You walked away and felt small. What did you tell yourself on the way?'],
  ['I said I felt small. I walked away.','small','You felt small. What did you tell yourself right then?'],
  ['I said I felt small, dude. Pay attention.','small',null],
  ['I was hesitating.','hesitating','You were hesitating. What did you think would happen?'],
  ['I got rejected.','rejected','You got rejected. What did you tell yourself right then?'],
  ['She made me feel small.','small','You felt small. What did you tell yourself right then?'],
  ['I feel invisible at home.','invisible','You feel invisible. What do you tell yourself when that comes?'],
  ['I was so stupid.','stupid','You said you were stupid. What did you tell yourself right then?'],
  ['I felt like an idiot.','like an idiot',null],['That really hurt.','hurt',null],['I was ignored all night.','ignored',null],['I ended up feeling unwanted.','unwanted',null],
  ['I felt foolish.','foolish',null],['I felt left out.','left out',null],['I felt hurt and rejected.','rejected',null]]
  .forEach(([t,w,line])=>{const n=lucNamed(t), a=L(t); ok(n&&n.w===w,'heard: "'+t+'" '+JSON.stringify(n&&n.w)); if(line)ok(a[0]===line,'and answered: '+a[0]);
   ok(a.length&&a.every(q=>(q.match(/\?/g)||[]).length===1&&(!w||q.toLowerCase().includes(w)||/hesitat/.test(q)&&/hesit/.test(w))&&srcVetLine(q,{kind:'friend',text:t,last:t}).ok&&!/\b(?:what are you|about the) small|I.ll|thread|sits in|carrying/i.test(q)),'his word, one question, no plan, no place, and it passes the line check: '+a.join(' / '));});
 ['The room felt small.','When I was small we lived by the sea.','I bought a small car.','That stupid phone again.','I was stupid tired.','I hurt my knee.','I got hurt playing football.','He felt rejected.','I made him feel small.','I rejected the offer.','My application was rejected.','I ignored the call.','It felt small.','I used to live there.','I was lost in the woods.','I don\u2019t feel small.','I didn\u2019t hesitate.','My mother told me I was weak.','I felt happy.','I don\u2019t know if I left the oven on.']
  .forEach(t=>ok(!lucNamed(t),'an ordinary use, not a feeling: "'+t+'" '+JSON.stringify(lucNamed(t)&&lucNamed(t).w)));
 /* the same word twice in a talk is not the same question twice */
 const s1=L('I felt small.')[0], s2=L('I said I felt small.',{said:[s1]})[0]; ok(s1!==s2&&/small/.test(s2),'said again, asked from another side: '+s1+' > '+s2);
 ok(L('I felt small.',{quiet:true}).every(q=>!/\?/.test(q)&&/small/.test(q)),'with questions off he still gets his word: '+L('I felt small.',{quiet:true}));
 /* never another feeling for his, and never an answer about CQ */
 ok(!!lucHold('You felt rejected. What happened?',{last:'I felt small.'})&&!lucHold('You felt small. What happened?',{last:'I felt small.'}),'small is not traded for rejected');
 ok(!!lucHold('I was asking whether you meant you walked away from her or from the conversation.',{last:'I said I felt small. I walked away.'})&&!lucHold('I\u2019m so sorry.',{last:'I felt small.'})&&!lucHold('What did you tell yourself?',{last:'I felt small.'}),'a reply about CQ to a feeling he named is held, a sorry and a question are not');
 ok(!lucHold('What was it like in that small room?',{last:'I\u2019m anxious.'}),'and a small room is not a feeling put on him');
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
