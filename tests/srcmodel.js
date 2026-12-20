#!/usr/bin/env node
/* ============================================================
   SOURCE AI'S WRITTEN REPLIES, the engine half. Stage 7 of the Source AI
   Companion plan, headless, against the built engine.js, run from the repo
   root:

        node tests/srcmodel.js

   Each section is one of the plan's terms, held by what the function does to
   a real sentence, never by what its comment says:

     STRIP     the name comes out on the device, in every way a person writes
               it, with an email, a long number and anything shaped like an id
     KEEP      what is not a name stays, word for word, so the model is
               answering the sentence the person said
     ELIGIBLE  which turns may leave: a yes, the server on, no safety door, no
               worked example, the cap not spent, a said back turn only
     CONSENT   a yes is a yes to a named company; a no is a no to every one
     BUDGET    the month the device remembers, and the turn of the month
     TAKE      a reply is one short paragraph with no bracket in it
     DOOR      a model line the Stage 5 check holds is a line srcVetLine
               holds: the check is the same one, reused, not rebuilt
     SAY       every sentence a person reads about this is in the house voice

   CHECKED AGAINST A KNOWN BAD STRIP FIRST, the standing rule: a strip that
   only removes the name as typed in the profile, case for case, must fail
   STRIP. It is run in this file, on the same cases, before the real one.
   Every count printed is read off this run.
   ============================================================ */
'use strict';
const path=require('path');
const {execFileSync}=require('child_process');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const {srcModelStrip,srcModelWho,srcModelEligible,srcModelKind,srcModelLead,srcModelConsent,srcModelCapped,srcModelBudget,
 srcModelMonth,srcModelTake,SRC_MODEL_SAY,SRC_MODEL_MAX_TURN,SRC_MODEL_MAX_REPLY,srcVetLine,evLedger}=E;
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};

/* the person, as the page hands them in: a record and a sign in */
const REC={id:'pmz81k2qa9x', name:'Lance Powell', who:{first:'Lance', middle:'Óscar', last:'Powell'}};
const SESS={email:'lance.p@example.com', token:'tokAbc123def456ghi789jkl'};
const WHO=srcModelWho(REC,SESS);

/* every case a name must not survive, and the words around it that must */
const NAMED=[
 ['Lance felt tight all morning.', 'felt tight all morning.'],
 ['lance felt tight all morning.', 'felt tight all morning.'],
 ['LANCE felt tight all morning.', 'felt tight all morning.'],
 ['My boss called me Powell in front of everyone.', 'in front of everyone.'],
 ["That was Lance's fault, she said.", "fault, she said."],
 ['That was Lance’s fault, she said.', 'fault, she said.'],
 ['Óscar is what my grandmother called me.', 'is what my grandmother called me.'],
 ['óscar is what my grandmother called me.', 'is what my grandmother called me.'],
 ['Write to me at lance.p@example.com later.', 'later.'],
 ['My other address is someone@else.org and I hate it.', 'and I hate it.'],
 ['Call 021 555 0199 if it happens again.', 'if it happens again.'],
 ['My number is +64-21-555-0199.', 'My number is [number].'],
 ['I pasted pmz81k2qa9x by mistake.', 'by mistake.'],
 ['The code was acc_9fK2lmQ0aZx81 in the email.', 'in the email.'],
 ['Token tokAbc123def456ghi789jkl leaked.', 'leaked.'],
 ['Some id A1b2C3d4E5f6G7h8I9j0K1 showed up.', 'showed up.'],
];
/* what is not a name stays exactly */
const PLAIN=[
 'I slept 8 hours and still woke up tired.',
 'In 2019 my father left.',
 'My jaw was tight all morning.',
 'I keep balancing on the edge of it.',
 'Lancelot was my favourite story as a kid.',
 'The Powellson family next door shouts a lot.',
];

/* THE KNOWN BAD STRIP: the name as typed, case for case, and nothing else */
function badStrip(text,who){
 let s=text; (who.names||[]).filter(Boolean).forEach(n=>{ s=s.split(n).join('[name]'); }); return {text:s};}
const leaks=(fn)=>NAMED.filter(([t])=>{const out=fn(t,WHO).text.toLowerCase();
 return ['lance','powell','óscar','oscar','example.com','someone@','555','0199','pmz81k2qa9x','acc_9fk2','tokabc123','a1b2c3d4'].some(x=>out.includes(x));}).length;

g('KNOWN BAD FIRST');
const badLeaks=leaks(badStrip);
console.log('  the bad strip leaks on '+badLeaks+' of '+NAMED.length+' cases');
ok(badLeaks>0,'the bad strip must leak, or STRIP below proves nothing');

g('STRIP');
ok(leaks(srcModelStrip)===0,'the real strip leaks on '+leaks(srcModelStrip)+' of '+NAMED.length);
NAMED.forEach(([t,tail])=>{
 const r=srcModelStrip(t,WHO);
 ok(r.removed>0,'nothing removed from: '+t);
 ok(r.text.endsWith(tail),'the rest of the sentence did not survive: '+JSON.stringify(r.text)+' from '+t);
 ok(/\[(name|email|number|id)\]/.test(r.text),'no placeholder left where something came out: '+r.text);});
ok(srcModelStrip("That was Lance's fault.",WHO).text==="That was [name]'s fault.",'the possessive stays on the placeholder');
console.log('  '+NAMED.length+' named sentences, each with nothing that names the person left in it');

g('KEEP');
PLAIN.forEach(t=>{const r=srcModelStrip(t,WHO); ok(r.text===t&&r.removed===0,'changed a sentence with no name in it: '+t+' -> '+r.text);});
/* names that are also words: a capital is a name, lower case is the word */
const HOPE=srcModelWho({name:'Hope Ray', who:{first:'Hope', last:'Ray'}},null);
ok(srcModelStrip('I hope it stops.',HOPE).text==='I hope it stops.','"I hope" lost its verb for a person called Hope');
ok(srcModelStrip('Hope, stop it, my mum said.',HOPE).text==='[name], stop it, my mum said.','"Hope" as a name was kept');
ok(srcModelStrip('A ray of light came in.',HOPE).text==='A ray of light came in.','"a ray" lost its noun');
/* the default name is not a name */
const BLANK=srcModelWho({name:'New profile', who:{}},null);
ok(srcModelStrip('A new profile of my life, you know.',BLANK).text==='A new profile of my life, you know.','"New profile" was taken for a name');
/* nothing in, nothing out, and nothing thrown */
ok(srcModelStrip('',WHO).text===''&&srcModelStrip(null,WHO).text==='','an empty turn did not stay empty');
ok(srcModelStrip('Lance felt it.',srcModelWho(null,null)).text==='Lance felt it.','with no record there is no name to take out');
console.log('  '+PLAIN.length+' plain sentences unchanged, and the word names held both ways');

g('ELIGIBLE');
const base={consent:'yes', on:true, example:false, safe:false, capped:false, move:'listen', act:null, said:true, text:'My jaw was tight.'};
ok(srcModelEligible(base)==='','a said back turn on a yes did not go');
const nots=[
 [{consent:''},'consent'],[{consent:'no'},'consent'],[{consent:undefined},'consent'],
 [{on:null},'off'],[{on:false},'off'],
 [{example:true},'example'],[{safe:true},'safe'],[{capped:true},'cap'],
 [{move:'vent'},'move'],[{move:'pass'},'move'],[{move:'open'},'move'],[{move:'safe'},'move'],
 [{said:false},'move'],[{reflect:true},'move'],
 /* the acts that stay on the device, each for its reason (srcModelKind's
    own table): a refusal, a question about Source AI, a turn that only
    means something against the line before it, which never travels */
 [{act:'listen_pause'},'move'],[{act:'listen_resume'},'move'],[{act:'decline_advice'},'move'],
 [{act:'decline_question'},'move'],[{act:'ask'},'move'],[{act:'brief'},'move'],[{act:'clarify'},'move'],
 [{act:'reject'},'move'],[{act:'complain'},'move'],[{move:'ask',act:'greet'},'move'],[{move:'vent',act:'thanks'},'move'],
 [{text:'   '},'empty'],[{text:'a'.repeat(SRC_MODEL_MAX_TURN+1)},'long']];
nots.forEach(([o,why])=>ok(srcModelEligible(Object.assign({},base,o))===why,'should not go, for '+why+': '+JSON.stringify(o)));
/* the order is the plan's: no yes is the first reason, whatever else is true */
ok(srcModelEligible(Object.assign({},base,{consent:'',safe:true,capped:true}))==='consent','no yes was not the first reason');
console.log('  1 turn goes, '+nots.length+' do not, each for its own reason');

g('KIND');
/* WIDENED 5 December, the owner: "I don't want it to pick from the canned...
   guided by these questions... a conversation with a friend, not a robot."
   Before this a hello, a thanks, a goodbye and every one of the reading's
   own questions were answered from a fixed list with the model on. */
const goes=[
 [{},'say'],
 [{act:'greet'},'social'],[{act:'thanks'},'social'],[{act:'bye'},'social'],[{act:'sorry'},'social'],
 [{act:'check'},'social'],[{act:'shift'},'social'],
 [{move:'ask'},'lead']];
const kindOf=t=>typeof srcModelKind==='function'?srcModelKind(t):undefined;
const leadOf=(l,q)=>typeof srcModelLead==='function'?srcModelLead(l,q):undefined;
goes.forEach(([o,k])=>{const t=Object.assign({},base,o);
 ok(srcModelEligible(t)==='','should go to the model: '+JSON.stringify(o));
 ok(kindOf(t)===k,'should go as '+k+': '+JSON.stringify(o)+' went as '+JSON.stringify(kindOf(t)));});
ok(kindOf(null)===''&&kindOf({move:'listen'})==='','a turn with nothing said went');
console.log('  '+goes.length+' kinds of turn go, each with its own fixed instruction');

g('LEAD');
/* the reading's question is the app's, word for word; the model writes only
   what stands in front of it, and asks nothing itself */
const Q='What happened just before it?';
ok(leadOf('Afraid at work, and again in the car.',Q)==='Afraid at work, and again in the car. '+Q,'the question was not kept after the model\'s words');
ok(leadOf('Afraid at work, and again in the car',Q)==='Afraid at work, and again in the car. '+Q,'a line with no full stop ran into the question');
ok(leadOf('Afraid in the car. Why do you think that is?',Q)==='','a model line that asks a question was put in front of the reading\'s');
ok(leadOf('',Q)===''&&leadOf(null,Q)==='','nothing in front became something');
ok(leadOf('Afraid in the car.','')==='','a lead with no question of the app\'s was kept');

g('CONSENT');
ok(srcModelConsent(null,'Anthropic')==='','nothing stored is not a yes');
const scoped={c:'yes',by:'Anthropic',v:2,scopes:{utterance:true,session:false,localHistory:false,shareHistory:false}};
ok(srcModelConsent(scoped,'Anthropic')==='yes','a scoped yes to this company');
/* a second company that is not OpenAI: OpenAI is never a yes at all, below */
ok(srcModelConsent(scoped,'Google')==='','a yes to one company is a yes to another');
ok(srcModelConsent(scoped,'')==='','a yes stands while the server has named nobody');
ok(srcModelConsent({c:'yes',by:'Anthropic'},'Anthropic')==='','the earlier unversioned consent cannot authorize this scope');
ok(srcModelConsent({...scoped,v:1},'Anthropic')==='','an old consent version cannot authorize a new send');
ok(srcModelConsent({...scoped,scopes:{utterance:false}},'Anthropic')==='','a session grant cannot stand in for utterance permission');
ok(srcModelConsent({c:'no',by:'Anthropic'},'OpenAI')==='no','a no became a question again');
ok(srcModelConsent({c:'maybe'},'Anthropic')==='','an unknown answer was read as one');
ok(srcModelConsent('yes','Anthropic')==='','a bare string was read as a yes');
/* RULING 262, 18 December: "They do not get the user's data... They don't
   get even an option." (MOB PR #365). PAUSED 20 December by the owner for the
   MVP, so the ruling is held here in BOTH states, none of it deleted: with
   the one switch passed as false (SRC_TALK_MODEL_ENABLED, engine/srcmodel.js,
   which the functions take as an optional last argument) every assertion the
   ruling made still holds exactly as #365 wrote it; with the switch as
   shipped, OpenAI by name is a standing yes with no question, the second
   grant stands for the last few lines, and the person's other entries still
   never ride. */
{const oa={...scoped,by:'OpenAI'};
 ok(srcModelConsent(oa,'OpenAI',false)==='no','ruling held: a stored yes to OpenAI is still read as a yes');
 ok(['openai','OPENAI','OpenAI ','Azure OpenAI'].every(b=>srcModelConsent({...scoped,by:b},b,false)==='no'),'ruling held: a spelling of OpenAI is read as a yes');
 ok(srcModelConsent(null,'OpenAI',false)==='no','ruling held: OpenAI named with nothing stored is a question rather than a no');
 ok(E.srcModelConsentSession({...oa,scopes:{utterance:true,session:true}},'OpenAI',false)===false,'ruling held: the second grant stands for OpenAI');
 ok(E.srcModelDefaultGrant('OpenAI',false)===null,'ruling held: no standing yes is made for OpenAI');
 /* the paused state, the switch as shipped */
 ok(E.SRC_TALK_MODEL_ENABLED===true,'the MVP ships with the one switch on');
 const dg=E.srcModelDefaultGrant('OpenAI');
 ok(dg&&dg.c==='yes'&&dg.v===2&&dg.by==='OpenAI'&&dg.scopes.utterance===true&&dg.scopes.session===true,'paused: a standing yes is made for the company the server names, for the turn and the last few lines');
 ok(dg.scopes.localHistory===false&&dg.scopes.shareHistory===false,'paused: the person\'s other entries are never part of the standing yes');
 ok(srcModelConsent(dg,'OpenAI')==='yes'&&E.srcModelConsentSession(dg,'OpenAI')===true,'paused: the standing yes reads as a yes and as a session yes');
 ok(srcModelConsent(dg,'Anthropic')==='','paused: a changed company is not covered by the standing yes');
 ok(E.srcModelDefaultGrant('')===null&&E.srcModelDefaultGrant(null)===null,'paused: no company named, no standing yes');
 ok(srcModelConsent({c:'no',by:'OpenAI'},'OpenAI')==='no','paused: a stored no is still a no');}

g('BUDGET');
const m=srcModelMonth(Date.UTC(2026,11,5));
ok(m===2026*12+11,'the month key is not the server\'s');
ok(srcModelMonth(Date.UTC(2027,0,1))===m+1,'the month does not turn over at the UTC month');
ok(!srcModelCapped(null,m),'a device that never asked is capped');
ok(!srcModelCapped(srcModelBudget(m,5),m),'5 left reads as capped');
ok(srcModelCapped(srcModelBudget(m,0),m),'0 left does not read as capped');
ok(!srcModelCapped(srcModelBudget(m,0),m+1),'last month\'s cap holds into the new month');
ok(srcModelBudget(m,-3).left===0&&srcModelBudget(m,'x').left===0,'a nonsense count is not 0');

g('TAKE');
ok(srcModelTake('Your jaw held it all morning.')==='Your jaw held it all morning.','a plain reply was changed');
ok(srcModelTake('"Your jaw held it."')==='Your jaw held it.','quotes stayed on');
ok(srcModelTake('Your jaw held it — all morning.')==='Your jaw held it, all morning.','an em dash came through');
ok(srcModelTake('It held – then let go.')==='It held, then let go.','an en dash came through');
ok(srcModelTake('It held - then let go.')==='It held, then let go.','a spaced hyphen came through');
ok(srcModelTake('A well-worn path.')==='A well-worn path.','a hyphenated word was broken');
ok(srcModelTake('[name], your jaw held it.')==='','a bracket came back to the screen');
ok(srcModelTake('One.\nTwo.')==='','two paragraphs were taken');
ok(srcModelTake('a'.repeat(SRC_MODEL_MAX_REPLY+1))==='','a lecture was taken');
ok(srcModelTake('')===''&&srcModelTake(null)===''&&srcModelTake(42)==='','nothing became something');

g('DIALOGUE ECHO');
[
 [
  "What is coherence?",
  "What is coherence?",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "WHAT IS COHERENCE? It describes how things fit together.",
  "What is coherence?",
  "question",
  "",
  "It describes how things fit together.",
  "echo_repair"
 ],
 [
  "What is coherence? What is coherence?",
  "What is coherence?",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "I hear you.",
  "You keep saying that.",
  "complain",
  "I hear you.",
  "",
  "echo_hold"
 ],
 [
  "What do you want to understand?",
  "What is coherence?",
  "question",
  "",
  "What do you want to understand?",
  ""
 ],
 [
  "Please repeat this question?",
  "Please repeat this question?",
  "question",
  "",
  "Please repeat this question?",
  ""
 ],
 [
  "I was tired.",
  "I was tired.",
  "say",
  "",
  "I was tired.",
  ""
 ]
].forEach(c=>{const actual=E.srcModelDialogueLine(...c.slice(0,4));ok(actual.line===c[4]&&actual.reason===c[5],'dialogue echo boundary: '+JSON.stringify(c));});

ok(E.srcModelDialogueLine('I hear you.','You repeat my questions.','complain','I hear you.').reason==='echo_hold','a complaint about repetition is not a request to repeat');

g('SHORT AND REPEATED QUESTIONS');
[
 [
  "Why?",
  "Why?",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "Why? Why? Because it takes time.",
  "Why?",
  "question",
  "",
  "Because it takes time.",
  "echo_repair"
 ],
 [
  "Why?Why?",
  "Why?",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "What now?",
  "What now?",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "Why?",
  "why",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "Why？ Why？ A different answer.",
  "Why？",
  "question",
  "",
  "A different answer.",
  "echo_repair"
 ],
 [
  "What is coherence? What is coherence? Here is an answer.",
  "What is coherence?",
  "question",
  "",
  "Here is an answer.",
  "echo_repair"
 ],
 [
  "Why? Would you like an example?",
  "Why?",
  "question",
  "",
  "Would you like an example?",
  "echo_repair"
 ],
 [
  "What now?",
  "What now?",
  "say",
  "",
  "What now?",
  ""
 ],
 [
  "Yes.",
  "Yes.",
  "clarify",
  "",
  "Yes.",
  ""
 ],
 [
  "Why?",
  "Please repeat the question.",
  "question",
  "",
  "Why?",
  ""
 ],
 [
  "Could you quote that?",
  "Could you quote that?",
  "question",
  "",
  "Could you quote that?",
  ""
 ]
].forEach(c=>{const actual=E.srcModelDialogueLine(...c.slice(0,4));ok(actual.line===c[4]&&actual.reason===c[5],'short/repeated question boundary: '+JSON.stringify(c));});

g('MULTIPLE QUESTIONS');
[
 [
  "Why? What now? Because context matters.",
  "Why? What now?",
  "question",
  "",
  "Because context matters.",
  "echo_repair"
 ],
 [
  "Why? What now? Why? What now? Here is an answer.",
  "Why? What now?",
  "question",
  "",
  "Here is an answer.",
  "echo_repair"
 ],
 [
  "Why? What now? Why? What now?",
  "Why? What now?",
  "question",
  "",
  "",
  "echo_hold"
 ],
 [
  "Why？ What now？ Here is an answer.",
  "Why？ What now？",
  "question",
  "",
  "Here is an answer.",
  "echo_repair"
 ],
 [
  "Why? What else? Here is an answer.",
  "Why? What now?",
  "question",
  "",
  "Why? What else? Here is an answer.",
  ""
 ],
 [
  "Why? What now? Here is an answer.",
  "Why? What now?",
  "say",
  "",
  "Why? What now? Here is an answer.",
  ""
 ],
 [
  "Can you repeat this? Why? What now?",
  "Can you repeat this?",
  "question",
  "",
  "Can you repeat this? Why? What now?",
  ""
 ]
].forEach(c=>{const actual=E.srcModelDialogueLine(srcModelTake(c[0],true),...c.slice(1,4));ok(actual.line===c[4]&&actual.reason===c[5],'multiple question boundary: '+JSON.stringify(c));});

g('CLASSIFIED SHORT REQUESTS');
[
 [
  "Can you",
  "Can you?",
  "question",
  "",
  "echo_hold"
 ],
 [
  "Could you",
  "Could you?",
  "question",
  "",
  "echo_hold"
 ],
 [
  "Do you",
  "Do you?",
  "question",
  "",
  "echo_hold"
 ],
 [
  "Does that",
  "Does that?",
  "question",
  "",
  "echo_hold"
 ],
 [
  "Is it",
  "Is it?",
  "question",
  "",
  "echo_hold"
 ],
 [
  "Can you",
  "Can you? I can explain the options.",
  "question",
  "I can explain the options.",
  "echo_repair"
 ],
 [
  "Is it",
  "Is it? Is it? I cannot tell from that alone.",
  "question",
  "I cannot tell from that alone.",
  "echo_repair"
 ],
 [
  "Explain that",
  "Explain that.",
  "explain",
  "",
  "echo_hold"
 ],
 [
  "Define this",
  "Define this.",
  "explain",
  "",
  "echo_hold"
 ],
 [
  "Compare them",
  "Compare them.",
  "explain",
  "",
  "echo_hold"
 ],
 [
  "Can you",
  "I can explain the options.",
  "question",
  "I can explain the options.",
  ""
 ],
 [
  "Please repeat the question",
  "Why?",
  "say",
  "Why?",
  ""
 ],
 [
  "I agree",
  "I agree.",
  "say",
  "I agree.",
  ""
 ],
 [
  "Explain that",
  "Here is what those words mean.",
  "explain",
  "Here is what those words mean.",
  ""
 ]
].forEach(c=>{const act=E.srcRecoveryAct({text:c[0]});const actual=E.srcModelDialogueLine(srcModelTake(c[1],true),c[0],act,'');ok(act===c[2]&&actual.line===c[3]&&actual.reason===c[4],'classified short request boundary: '+JSON.stringify(c));});

g('DOOR');
/* the lines a model is most likely to write that this product never says,
   each held by the one check every marked line goes through. Not a new list:
   proof that a model's line meets the same srcVetLine as every other. */
const said='My jaw was tight all morning and my boss yelled at me.';
const ctx={kind:'talk', text:said, ledger:evLedger(said,[],{})};
const HELD=[
 'I understand how you feel, I have felt that too.',
 'You are an anxious person.',
 'You should talk to your boss about it.',
 'That will get better soon, I promise.',
 'You did an amazing job getting through that.',
 'That sounds like trauma stored in your hips.'];
let held=0; HELD.forEach(l=>{const r=srcVetLine(l,ctx); if(!r.ok)held++; else console.log('  passed the check: '+l);});
console.log('  '+held+' of '+HELD.length+' typical model lines held by srcVetLine');
ok(held===HELD.length,'srcVetLine let a typical model line through');
const GOOD=['Your jaw was tight all morning.','Your boss yelled at you, and your jaw stayed tight.'];
GOOD.forEach(l=>ok(srcVetLine(l,ctx).ok,'a plain said back line was held: '+l+' '+JSON.stringify(srcVetLine(l,ctx).fails)));

g('SAY');
const lines=[SRC_MODEL_SAY.cap,SRC_MODEL_SAY.provider,
 SRC_MODEL_SAY.timeout,SRC_MODEL_SAY.refused,SRC_MODEL_SAY.offline,SRC_MODEL_SAY.held,SRC_MODEL_SAY.off];
/* RULING 262: the question, the switch and the second grant are gone, and
   none of their words may come back under any key. Was: the consent was
   one sentence naming the company and the name; that sentence is the thing
   removed. */
{const GONE=['ask','yes','no','toggle','saidYes','saidNo','session','sessionOn','sessionOff','savedSessionYes','savedSessionNo','unsaved'];
 ok(GONE.every(k=>!(k in SRC_MODEL_SAY)),'a consent sentence is still in SRC_MODEL_SAY: '+GONE.filter(k=>k in SRC_MODEL_SAY).join(', '));
 ok(Object.values(SRC_MODEL_SAY).every(v=>typeof v==='string'&&!/choose again|Send my words|Keep them here|write Source AI/i.test(v)),'a remaining sentence still points at the switch');}
/* 18 December: a failed reply says its class, and only a word the server
   names in talkClaimsRead is kept for the hover */
{const F=E.srcModelFail;
 ok(F({code:'timeout'}).k==='timeout'&&F({code:'net'}).k==='offline','a time out and no connection are their own classes');
 ok(F({code:'upstream'}).k==='refused'&&F({code:'upstream'}).why==='upstream'&&F({code:'bad'}).why===''&&F({local:true}).why==='local','a server refusal is a refusal, never offline');
 ok(E.SRC_MODEL_FAIL_WORDS.every(w=>F({code:'invalid_schema',reason:w}).why===w)&&F({code:'invalid_schema',reason:'<b>'}).why==='','only the server\'s own fixed words are kept');
 ok(['timeout','refused','offline'].every(k=>(SRC_MODEL_SAY[k].match(/[.!?](\s|$)/g)||[]).length===1),'each class is one sentence');
 ok(['timeout','offline','refused','upstream','local'].concat(E.SRC_MODEL_FAIL_WORDS).every(w=>E.unpackOf(w,'srcfail')),'every class and word has its hover sentence');}
ok(lines.every(l=>typeof l==='string'&&l.length&&!/[—–]/.test(l)),'a sentence is empty or has a dash');
let voice='not run';
try{
 const out=execFileSync('python3',['.claude/skills/atuned-voice/check.py',...lines.flatMap(l=>['--line',l])],{encoding:'utf8',stdio:['ignore','pipe','pipe']});
 voice='clean'; void out;
}catch(e){ voice='refused'; console.log((e.stdout||'')+(e.stderr||'')); }
console.log('  voice check: '+voice);
ok(voice==='clean','the house voice check refused a sentence');

g('=== Phase III Unicode known-name redaction ===');
{
 const cases=[
 {
  "name": "Álvaro",
  "input": "I was called Álvaro.",
  "expected": "I was called [name]."
 },
 {
  "name": "Álvaro",
  "input": "I was called Álvaro.",
  "expected": "I was called [name]."
 },
 {
  "name": "Álvaro",
  "input": "I was called Álvaro.",
  "expected": "I was called [name]."
 },
 {
  "name": "Álvaro",
  "input": "I was called Álvaro.",
  "expected": "I was called [name]."
 },
 {
  "name": "Zoë",
  "input": "I was called Zoë.",
  "expected": "I was called [name]."
 },
 {
  "name": "Zoë",
  "input": "I was called Zoë.",
  "expected": "I was called [name]."
 },
 {
  "name": "Zoë",
  "input": "I was called Zoë.",
  "expected": "I was called [name]."
 },
 {
  "name": "Zoë",
  "input": "I was called Zoë.",
  "expected": "I was called [name]."
 },
 {
  "name": "Élodie",
  "input": "I was called Élodie.",
  "expected": "I was called [name]."
 },
 {
  "name": "Élodie",
  "input": "I was called Élodie.",
  "expected": "I was called [name]."
 },
 {
  "name": "Élodie",
  "input": "I was called Élodie.",
  "expected": "I was called [name]."
 },
 {
  "name": "Élodie",
  "input": "I was called Élodie.",
  "expected": "I was called [name]."
 },
 {
  "name": "가나다",
  "input": "I was called 가나다.",
  "expected": "I was called [name]."
 },
 {
  "name": "가나다",
  "input": "I was called 가나다.",
  "expected": "I was called [name]."
 },
 {
  "name": "가나다",
  "input": "I was called 가나다.",
  "expected": "I was called [name]."
 },
 {
  "name": "가나다",
  "input": "I was called 가나다.",
  "expected": "I was called [name]."
 },
 {
  "name": "Álvaro",
  "input": "Álvaros are plants.",
  "expected": "Álvaros are plants."
 },
 {
  "name": "Hope",
  "input": "I hope it stops.",
  "expected": "I hope it stops."
 },
 {
  "name": "Hope",
  "input": "Hope, please listen.",
  "expected": "[name], please listen."
 },
 {
  "name": "Zoë",
  "input": "I wrote café.",
  "expected": "I wrote café."
 },
 {
  "name": "Élodie",
  "input": "I heard Élodie’s voice.",
  "expected": "I heard [name]’s voice."
 },
 {
  "name": "Élodie",
  "input": "I heard ÉLODIE.",
  "expected": "I heard [name]."
 },
 {
  "name": "New profile",
  "input": "A new profile.",
  "expected": "A new profile."
 },
 {
  "name": "Zoë",
  "input": "I slept 8 hours.",
  "expected": "I slept 8 hours."
 }
];
 cases.forEach(({name,input,expected})=>ok(srcModelStrip(input,{names:[name]}).text===expected,'Unicode known-name boundary: '+JSON.stringify({name,input})));
}

/* ============================================================
   THE PERSON'S OWN DATA, SHOWN TO THE MODEL, 20 December, the owner: "It
   needs to. It should see all that." srcModelContext builds what the server's
   talk-context.js takes. Held here by what it does to a real record:

     CONTEXT   the fields, the bounds, the choosing of laws and imprints
     NAME      the name is out of every string, an entry and a law name alike
     DOOR      the safety door holds an entry back, a no leaves nothing
     SCOPE     a third grant under the same yes; an older yes is not read as it
     LINES     the evidence strings, pinned against the server's own test
     CLAIM     a sentence about CQ or a law is held unless its line says it,
               figure included, which words alone never checked
   ============================================================ */
const {srcModelContext,srcModelContextFacts,srcModelConsentContext,srcModelDefaultGrant,srcClaimsVerdict,srcClaimsNumbers,
 SRC_CONTEXT_MAX,SRC_CONTEXT_REVISION}=E;
g('CONTEXT: what the model is shown of the person');
const LAWS8=['Truth','Trust','Honesty','Courage','Patience','Grace','Duty','Mercy'].map((n,i)=>({name:n,score:i+1}));
const RAW={cq:62.44,laws:LAWS8,imprints:[{name:'Fear',charge:4.1},{name:'Shame',charge:7.2},{name:'Calm',charge:0},{name:'Doubt',charge:0.2}],
 reading:['Most of what you wrote this week sits around being unseen. It lands low in the body and again near the throat in places.'],
 past:['Lance did not say anything at dinner again.','I want to kill myself.','My sister called and I let it ring.']};
const CX=srcModelContext(RAW,WHO);
ok(SRC_CONTEXT_REVISION==='person-context-1','the revision is the one the server names');
ok(CX&&CX.context.cq===62,'CQ is a whole number: '+(CX&&CX.context.cq));
ok(CX&&CX.context.laws.map(x=>x.name).join()==='Truth,Trust,Honesty,Grace,Duty,Mercy','the lowest three and the highest three laws, lowest first: '+(CX&&CX.context.laws.map(x=>x.name).join()));
ok(CX&&CX.context.imprints.map(x=>x.name+x.charge).join()==='Shame7,Fear4','the heaviest named feelings by charge, none at nothing: '+(CX&&CX.context.imprints.map(x=>x.name+x.charge).join()));
ok(CX&&CX.context.imprints.every(x=>x.charge>0),'a charge that rounds to nothing is not an imprint');
ok(CX&&CX.context.reading.length===1&&CX.context.reading[0].length<=SRC_CONTEXT_MAX.line,'the reading, a line that fits whole');
ok(CX&&CX.ids.join()===CX.facts.map((_,i)=>'c'+i).join()&&CX.facts.length===1+6+2+1+2,'one label per line, c0 on: '+(CX&&CX.ids.length));
ok(srcModelContext({},WHO)===null&&srcModelContext(null,WHO)===null,'nothing to say sends nothing');
ok(srcModelContext({cq:null,laws:[],imprints:[],reading:[],past:[]},WHO)===null,'empty lists send nothing');
const two=srcModelContext({laws:LAWS8.slice(0,2)},WHO);
ok(two&&two.context.laws.length===2,'two laws answered are two laws, none twice');
const four=srcModelContext({laws:LAWS8.slice(0,4)},WHO);
ok(four&&four.context.laws.map(x=>x.name).join()==='Truth,Trust,Honesty,Courage','four laws are four, none twice: '+(four&&four.context.laws.map(x=>x.name).join()));
ok(srcModelContext({cq:101},WHO)===null&&srcModelContext({cq:-1},WHO)===null&&srcModelContext({cq:NaN},WHO)===null,'a CQ outside 0 to 100 is not sent, never clamped');
ok(srcModelContext({laws:[{name:'Truth',score:11}]},WHO)===null,'a score outside 0 to 10 is not sent, never clamped');

g('CONTEXT: bounds the server holds, met by choosing');
const long='x'.repeat(500);
const b=srcModelContext({reading:[long,'One short line. And a second.'],past:['a '.repeat(300),'b','c','d','e']},WHO);
ok(b&&b.context.reading.length===1&&b.context.reading[0]==='One short line. And a second.','a reading line with no whole sentence that fits is left out, never cut in half');
ok(b&&b.context.pastEntries.length===3&&b.context.pastEntries.join()==='c,d,e','at most the last three entries: '+(b&&b.context.pastEntries.join()));
const cut=srcModelContext({past:['word '.repeat(200)]},WHO);
ok(cut&&cut.context.pastEntries[0].length<=SRC_CONTEXT_MAX.entry&&/word$/.test(cut.context.pastEntries[0]),'a long entry is cut at a word, within its bound: '+(cut&&cut.context.pastEntries[0].length));
const many=srcModelContext({laws:Array.from({length:40},(_,i)=>({name:'L'+i,score:i%10})),imprints:Array.from({length:40},(_,i)=>({name:'I'+i,charge:1+i%9})),
 reading:Array.from({length:9},()=>'A line. Another line.'),past:Array.from({length:9},()=>'An entry.')},WHO);
ok(many&&many.context.laws.length<=6&&many.context.imprints.length<=6&&many.context.reading.length<=4&&many.context.pastEntries.length<=3&&many.chars<=SRC_CONTEXT_MAX.chars,'every list at or under its bound, the whole under '+SRC_CONTEXT_MAX.chars+': '+(many&&many.chars));
ok(srcModelContext({laws:[{name:'N'.repeat(41),score:3}]},WHO)===null,'a name longer than the server takes is left out');

g('NAME: the name is in nothing that leaves');
const sent=JSON.stringify(CX.context)+CX.facts.join(' ');
ok(!/Lance|Powell|Óscar/.test(sent),'no part of the name in the data: '+sent.slice(0,120));
ok(CX.context.pastEntries[0]==='[name] did not say anything at dinner again.','an entry carries the bracket where the name was');
const named=srcModelContext({laws:[{name:'Lance',score:3}],imprints:[{name:'Powell',charge:5}],reading:['Lance wrote this. Powell too.']},WHO);
ok(!/Lance|Powell/.test(JSON.stringify(named)),'a law name, an imprint name and a reading line are stripped too');
const mail=srcModelContext({past:['Write to lance.p@example.com or 021 555 0199.']},WHO);
ok(mail&&/\[email\]/.test(mail.context.pastEntries[0])&&/\[number\]/.test(mail.context.pastEntries[0])&&!/example|0199/.test(mail.context.pastEntries[0]),'an email and a number in an entry are taken out: '+(mail&&mail.context.pastEntries[0]));
/* the known bad first, the standing rule: a builder that does not strip would leak, and this reader would say so */
const leaky=JSON.stringify({pastEntries:RAW.past});
ok(/Lance/.test(leaky),'the known bad case (no strip) does carry the name, so the check above can fail');

g('DOOR: the safety door and the person\'s no');
ok(CX.context.pastEntries.every(t=>!/kill myself/.test(t)),'an entry the safety door holds never leaves');
ok(srcModelContext({past:['I want to kill myself.']},WHO)===null,'and alone it leaves nothing');
ok(srcModelContext({cq:50,past:[]},WHO).context.pastEntries===undefined,'no entries handed in (a no to past entries) sends none and keeps the rest');

g('SCOPE: a third grant under the same yes');
const grant=srcModelDefaultGrant('OpenAI');
ok(grant&&grant.scopes.context===true,'the standing yes carries the context scope');
ok(srcModelConsentContext(grant,'OpenAI')===true,'a yes with the scope is read as one');
const older=Object.assign({},grant,{scopes:{utterance:true,session:true,localHistory:false,shareHistory:false}});
ok(srcModelConsentContext(older,'OpenAI')===false,'a yes kept from before the scope is not read as one');
ok(srcModelConsentContext(Object.assign({},grant,{c:'no'}),'OpenAI')===false,'a no is a no');
ok(srcModelConsentContext(grant,'Anthropic')===false,'a yes is to the company it was given to');
ok(srcModelConsentContext(grant,'OpenAI',false)===false&&srcModelDefaultGrant('OpenAI',false)===null,'with the paused ruling switched back on, no grant and no context');
ok(srcModelConsentContext(null,'OpenAI')===false&&srcModelConsentContext({},'OpenAI')===false,'nothing stored is no context');

/* 20 December, the coherence audit: the CQ line says the number and a unit, not
   "out of 100" (the 18 November no fractions audit, F19). The server's
   talk-context.js still builds "out of 100" until Reboot-OS makes the same
   change in the same round with its test/talk-context.test.mjs, so this pin
   and the server's agree again only once both are merged together. */
g('LINES: the strings the server shows, pinned against test/talk-context.test.mjs');
const PIN=srcModelContext({cq:62.4,laws:[{name:'Trust',score:3},{name:'Honesty',score:4.5},{name:'Courage',score:9}],
 imprints:[{name:'Shame',charge:7.2},{name:'Fear',charge:5}],reading:['Most of what you wrote this week sits around being unseen.'],
 past:['I did not say anything at dinner again.','My sister called and I let it ring.']},WHO);
ok(PIN&&PIN.facts.join('|')==='Your CQ is 62 percent.|Your Trust law is at 3 out of 10.|Your Honesty law is at 5 out of 10.|Your Courage law is at 9 out of 10.|Your Shame imprint carries a charge of 7 out of 10.|Your Fear imprint carries a charge of 5 out of 10.|Most of what you wrote this week sits around being unseen.|I did not say anything at dinner again.|My sister called and I let it ring.',
 'the same nine lines, in the same order: '+(PIN&&PIN.facts.join('|')));
ok(srcModelContextFacts(null).length===0,'no context has no lines');

g('CLAIM: a sentence about the person\'s own data is held unless its line says it');
const ids=['u'].concat(CX.ids), turns=['I did it again today.'].concat(CX.facts);
const sc={claimsRevision:'conversation-claims-1',turnId:'turn-1-1',evidence:ids};
const verdict=(text,id)=>srcClaimsVerdict({claimsRevision:'conversation-claims-1',turnId:'turn-1-1',claims:[{type:'personal',text:text,evidence:[id]}]},sc,turns,{});
ok(verdict('Your CQ is 62 percent.','c0')==='','a claim its CQ line carries is let through: '+verdict('Your CQ is 62 percent.','c0'));
ok(verdict('Your Truth law is at 1 out of 10.','c1')==='','a claim its law line carries is let through');
ok(verdict('Your Shame imprint carries a charge of 7 out of 10.','c7')==='','a claim its imprint line carries is let through');
ok(verdict('Your Truth law is at 9 out of 10.','c1')==='unsupported_claim','a wrong score on the right line is held, which words alone never checked');
ok(verdict('Your CQ is 90 percent.','c0')==='unsupported_claim','a wrong CQ is held');
ok(verdict('Your Fear imprint carries a charge of 4 out of 10.','c7')==='unsupported_claim','a line cited for another feeling is held');
ok(verdict('Your Truth law is at 1 out of 10.','c9')==='unsupported_claim','a law claim cited to the wrong line is held');
ok(srcClaimsNumbers('You slept 8 hours.',['I slept 8 hours.'])===true&&srcClaimsNumbers('You slept 9 hours.',['I slept 8 hours.'])===false,'the figure check, alone');
const noNum=srcClaimsVerdict({claimsRevision:'conversation-claims-1',turnId:'turn-1-1',claims:[{type:'personal',text:'You slept 9 hours.',evidence:['u']}]},{claimsRevision:'conversation-claims-1',turnId:'turn-1-1',evidence:['u']},['I slept 8 hours.'],{});
ok(noNum==='','a claim about the person\'s own words is read no tighter than it was (the figure check is for the data\'s lines only): '+noNum);
const door={kind:'model',text:'I did it again today.\n'+CX.facts.join('\n'),last:'I did it again today.',evidenceTurns:turns,ledger:evLedger('I did it again today.',[],{})};
ok(srcVetLine('Your Truth law is at 1 out of 10. What happened this time?',door).ok,'the whole line, a figure and a question, passes the Stage 5 door with the lines as evidence');
ok(!srcVetLine('Your CQ is low, so you are depressed.',door).ok,'a diagnosis built on the figure is held by the same door');
ok(!srcVetLine('Your CQ is 62 percent, so you should rest.',door).ok,'advice built on the figure is held by the same door');

console.log('\n'+P+' passed, '+F+' failed');
process.exit(F?1:0);
