'use strict';
/* REVIVED 17 NOVEMBER from the closed voice prototype (PR 163, rejected 8
 * November; its last commit is aa449a80 on origin/source-voice-prototype).
 * NOT YET REVIEWED BY HIM. On 17 November he said:
 * "Revive it and put a note next to it for when we review it. I don't quite know
 * what it's doing anymore, the 96 pattern, but let's add it."
 * The open questions for that review are in DECISIONS.md, under "The voice
 * prototype's read only layer, revived, 17 November".
 *
 * WHAT IT DOES. It holds the intelligence contract: the sniffer read, the
 * consent gated record graph, the narrative, the canon lookups and the
 * pattern library, with nothing about the record leaking out and a safety
 * stopped entry read as nothing, against the built engine.js. Run it with
 * node after ./atuned_src/BUILD-engine.sh.
 *
 * WHERE ITS OUTPUT GOES. Its exit code. Passing means the revived layer still
 * reads and still writes nothing, not that he has reviewed what it is for.
 */
/* Source voice, record graph, and intelligence integration contract.
 * This is a new test in the existing engine with the actual canonical data. */
const assert=require('node:assert/strict');
const path=require('node:path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const user=E.blankProfile('DO_NOT_DISCLOSE_NAME');
user.id='DO_NOT_DISCLOSE_ID';
assert.equal(typeof E.srcVoiceGraph,'function');
assert.equal(typeof E.srcVoiceIntelligence,'function');
const none=E.srcVoiceGraph('I felt afraid.',null,{allowProfile:true});
assert.equal(none.graph.status,'NO_RECORD');
const hidden=E.srcVoiceGraph('I felt afraid.',user,{allowProfile:false});
assert.equal(hidden.graph.status,'CONSENT_REQUIRED');
assert.equal(hidden.graph.matched.length,0);
const prior=JSON.stringify(user);
const graph=E.srcVoiceGraph('I felt afraid.',user,{allowProfile:true});
assert.ok(['READ','PARTIAL'].includes(graph.graph.status),'read reports conflict instead of hiding refused canon links');
assert.equal(graph.graph.engine,'MOB/traceFromRecord');
assert.ok(Array.isArray(graph.graph.structures),'graph exposes only anonymized structural coverage');
assert.equal(graph.graph.structures.some(x=>x.type==='pattern'),true);
assert.equal(JSON.stringify(user),prior,'read-only graph must not mutate record');
const first=E.srcVoiceIntelligence('My mother always hid her feelings.',user,{allowProfile:true});
const second=E.srcVoiceIntelligence('My mother always hid her feelings.',user,{allowProfile:true});
assert.deepEqual(first,second,'deterministic for the same record');
assert.equal(first.intelligence.status,'READ');
assert.equal(first.intelligence.coherence,'NOT_MEASURED');
assert.equal(first.intelligence.ancestry,'NOT_ASSESSED');
assert.ok(['READ','PARTIAL'].includes(first.intelligence.graphStatus));
assert.ok(Array.isArray(first.intelligence.evidence));
assert.ok(Array.isArray(first.intelligence.graphMatches));
assert.equal(JSON.stringify(first).includes(user.name),false,'do not leak record name');
assert.equal(JSON.stringify(first).includes(user.id),false,'do not leak record id');
const noCon=E.srcVoiceIntelligence('I feel sad.',user,{allowProfile:false});
assert.equal(noCon.intelligence.graphStatus,'CONSENT_REQUIRED');
assert.equal(noCon.intelligence.coherence,'NOT_MEASURED');
assert.ok(!JSON.stringify(noCon).includes(user.name));
const neg=E.srcVoiceIntelligence('I was not angry.',user,{allowProfile:true});
assert.equal(neg.voice.axes.some(x=>x.axis==='Anger'&&x.shadow>0),false);
const inventory=E.srcVoiceCanon('all','');
assert.equal(inventory.status,'INDEX');
assert.equal(inventory.inventory.find(x=>x.kind==='address').count,E.NODES.length);
/* R04/P1-10: the index may not open on a bare 112 if this is ever shown
 * (DECISIONS.md, "The voice prototype's read only layer", 17 November;
 * CLAUDE.md's 28 October ruling). count stays the flat total this file
 * already asserts above; structure is the additive field that says it. */
assert.equal(inventory.inventory.find(x=>x.kind==='address').structure,'108 somatic, 4 field anchor');
assert.equal(inventory.inventory.find(x=>x.kind==='saboteur').count,E.SAB33.length);
/* The registries are named, not counted: a hand typed length is the failure
 * this repository's counts rule names, and it fell over here once already
 * (a ternary that expected 11 or 9). Each kind must be present once. */
const kinds=inventory.inventory.map(x=>x.kind);
['address','saboteur','axis','law','expression','archetype','domain','mask','chakra','pattern','researchanchor','canon']
 .forEach(k=>assert.ok(kinds.includes(k),'registry '+k+' is in the index'));
assert.equal(new Set(kinds).size,kinds.length,'each registry is listed once');
assert.equal(inventory.inventory.find(x=>x.kind==='law').count,E.SI.length);
assert.equal(inventory.inventory.find(x=>x.kind==='expression').count,E.EXPR.length);
assert.equal(inventory.inventory.find(x=>x.kind==='archetype').count,E.ARCH.length);
assert.equal(inventory.inventory.find(x=>x.kind==='mask').count,E.MASKS.length);
assert.equal(inventory.inventory.find(x=>x.kind==='chakra').count,E.BANDS.length);
assert.equal(inventory.inventory.find(x=>x.kind==='pattern').count,E.PATTERN96.length);
assert.equal(inventory.inventory.find(x=>x.kind==='researchanchor').count,E.RESEARCHANCHOR.length);
assert.equal(inventory.inventory.find(x=>x.kind==='canon').count,E.CANON_REC.length);
assert.equal(E.srcVoiceCanon('law','truth').status,'READ');
assert.equal(E.srcVoiceCanon('expression','compassion').status,'UNREAD');
assert.equal(E.srcVoiceCanon('address','fear',3).status,'READ');
assert.equal(E.srcVoiceCanon('saboteur','absolutely-not-a-pattern').status,'UNREAD');
/* Public catalog identity lookup and psychology registry visibility. */
assert.equal(E.srcVoiceCanon('canon','cr149').records[0]?.record.id,'CR149');
assert.equal(E.srcVoiceCanon('address','109').records[0]?.record.id,109);
assert.equal(E.srcVoiceCanon('psychology','domain:01').records[0]?.record.id,'domain:01');
assert.equal(E.srcVoiceCanon('psychology','blueprint:personal-model').records[0]?.record.id,'blueprint:personal-model');
assert.equal(E.srcVoiceCanon('psychology','blueprint-domain-slot:01').status,'UNREAD');
assert.equal(E.srcVoiceCanon('psychology','UNRESOLVED_BLUEPRINT_DOMAIN_SLOT').status,'UNREAD');
assert.equal(E.srcVoiceCanon('psychology','domain:0').status,'UNREAD');
assert.equal(E.srcVoiceCanon('canon','domain:01').status,'UNREAD');
const psychCatalog=E.srcVoiceCanon('psychology','domain:01').records[0]?.record;
assert.equal(psychCatalog?.scope,'PUBLIC_CATALOG_ONLY');
assert.equal(psychCatalog?.personalReading,false);
assert.equal(psychCatalog?.sourceStatus,'source_backed_current_manuscript_content_crosswalk_open');
assert.ok(/^[a-f0-9]{64}$/.test(psychCatalog?.sourceEvidenceDigest||''));
assert.equal(Object.prototype.hasOwnProperty.call(psychCatalog||{},'body'),false);
assert.equal(Object.prototype.hasOwnProperty.call(psychCatalog||{},'relationships'),false);
assert.ok(E.srcVoiceCanon('all','').inventory.some(x=>x.kind==='psychology'&&x.count>0));
/* Explicit public relationship lookup, independent of profile access. */
{
 const opts={knowledgeGraphPilot:true,allowProfile:false};
 const ask=(a,b,o=opts)=>E.srcVoiceIntelligence('How are '+a+' and '+b+' related?',null,o).intelligence.knowledgeEvidence||[];
 const forward=ask('root:architect','canon-domain:architect:knowledge');
 const reverse=ask('canon-domain:architect:knowledge','root:architect');
 assert.equal(forward.length,1);
 assert.equal(reverse.length,1);
 assert.equal(forward[0]?.from,'root:architect');
 assert.equal(forward[0]?.to,'canon-domain:architect:knowledge');
 assert.deepEqual(reverse,forward);
 assert.equal(forward[0]?.direction,'SOURCE_DIRECTED');
 assert.equal(forward[0]?.personalReading,false);
 assert.equal(forward[0]?.status,'source_backed_open_ruling');
 const rec=ask('domain:01','blueprint:personal-model');
 assert.equal(rec.length,1);
 assert.equal(rec[0]?.direction,'RECIPROCAL');
 assert.equal(rec[0]?.status,'SOURCE_LEVEL_STRUCTURE_VERSIONED_NO_EQUIVALENCE');
 assert.equal(ask('blueprint:personal-model','blueprint-domain-slot:01').length,0);
 assert.equal(ask('domain:01','domain:01').length,0);
 assert.equal(ask('domain:01','domain:nonexistent').length,0);
 assert.equal(ask('domain:01','blueprint:personal-model',{}).length,0);
 assert.equal(ask('domain:01','blueprint:personal-model',{knowledgeGraphPilot:true,revoked:true}).length,0);
 assert.equal((E.srcVoiceIntelligence('How are domain:01 and blueprint:personal-model and root:architect related?',null,opts).intelligence.knowledgeEvidence||[]).length,0);
 assert.equal((E.srcVoiceIntelligence('How is the knowledge domain related to the personal blueprint?',null,opts).intelligence.knowledgeEvidence||[]).length,1);
}



/* Public catalog lookups are affirmative requests, never inferred from
 * declined prompts or mere mentions, even with the isolated pilot enabled. */
{
 const opts={knowledgeGraphPilot:true,allowProfile:false};
 const yes=[
  'How are domain:01 and blueprint:personal-model related?',
  'What connects domain:01 and blueprint:personal-model?',
  'Explain the relationship between domain:01 and blueprint:personal-model',
  'Can you show how domain:01 and blueprint:personal-model are linked?',
  'How is the knowledge domain related to the personal blueprint?',
  'Please show how domain:01 and blueprint:personal-model connect.',
  'Compare how domain:01 and blueprint:personal-model relate.',
  "Can you not only explain the relationship between domain:01 and blueprint:personal-model but also trace it?",
  "Why are domain:01 and blueprint:personal-model not related?"
 ];
 const no=[
  'Do not link domain:01 and blueprint:personal-model.',
  'I am not asking how domain:01 and blueprint:personal-model are related.',
  "Please don't connect domain:01 and blueprint:personal-model.",
  'Stop relating domain:01 and blueprint:personal-model.',
  "How are domain:01 and blueprint:personal-model related? Actually, don't answer.",
  'domain:01 and blueprint:personal-model are related; just recording a note.',
  'The knowledge domain related to personal blueprint is a note.',
  'How are domain:01 and blueprint:personal-model related? I don’t want an answer.',
  'What connects domain:01 and blueprint:personal-model? Please ignore this.',
  'How are domain:01 and blueprint:personal-model related? Scratch that.',
  'How are domain:01 and blueprint:personal-model related? Please skip this.',
  'What connects domain:01 and blueprint:personal-model? I withdraw this request.',
  'How are domain:01 and blueprint:personal-model related? Disregard.',
  'How are domain:01 and blueprint:personal-model related? Forget that question.',
  'How are domain:01 and blueprint:personal-model related? Not today.',
  'How are domain:01 and blueprint:personal-model related? Never mind.',
  "Can you not explain the relationship between domain:01 and blueprint:personal-model?",
  "Please show the relationship between domain:01 and blueprint:personal-model, actually I changed my mind.",
  "Could you explain the link between domain:01 and blueprint:personal-model? No thanks.",
  "How are domain:01 and blueprint:personal-model related? I would rather not.",
  "What connects domain:01 and blueprint:personal-model? I retract my request.",
  "How are domain:01 and blueprint:personal-model related? I revoke this request."
 ];
 yes.forEach(function(t){
  assert.equal((E.srcVoiceIntelligence(t,null,opts).intelligence.knowledgeEvidence||[]).length,1,
   'affirmative catalog request should resolve '+t);
 });
 no.forEach(function(t){
  assert.deepEqual(E.srcVoiceIntelligence(t,null,opts).intelligence.knowledgeEvidence||[],[],
   'declined or non-requesting text must not traverse catalog: '+t);
 });
}

/* Adversarial public-catalog provenance fixtures use the owned source
 * function directly; generated-engine parity is a separate required gate. */
{
 const fs=require('node:fs');
 const sourceJS=fs.readFileSync(path.resolve(__dirname,'../atuned_src/engine/voice_intelligence.js'),'utf8');
 const a=sourceJS.indexOf('function srcKnowledgePair(');
 const b=sourceJS.indexOf('function srcKnowledgeExplicitRequest(',a);
 assert.ok(a>=0&&b>a,'source relationship reader is available');
 const lookup=new Function(sourceJS.slice(a,b)+';return {rel:srcKnowledgeRelationships,pair:srcKnowledgePair};')();
 function fixtures(type='versioned_domain_to_blueprint_model',
                   status='SOURCE_LEVEL_STRUCTURE_VERSIONED_NO_EQUIVALENCE',confidence){
  const a='domain:01',b='blueprint:personal-model';
  const edge={fromId:a,toId:b,type,status,sourceRef:'synthetic:review-only',reciprocalRequired:true};
  if(confidence!==undefined)edge.confidence=confidence;
  return {records:[
   {id:a,name:'Knowledge',displaySlotOnly:false,linkedIds:[b],sourceEvidenceDigest:'a'.repeat(64),relationships:[edge]},
   {id:b,name:'Personal Blueprint',displaySlotOnly:false,linkedIds:[a],sourceEvidenceDigest:'b'.repeat(64),
    relationships:[Object.assign({},edge,{fromId:b,toId:a})]}
  ]};
 }
 function count(db){return lookup.rel(db,'domain:01','blueprint:personal-model').length;}
 assert.equal(count(fixtures()),1,'source-declared relationship stays readable');
 assert.equal(lookup.pair(fixtures()).length,1,'legacy narrow Knowledge pair stays readable');
 assert.equal(count(fixtures('invented_certified_link')),0,'reject unsupported relation type');
 assert.equal(count(fixtures('versioned_domain_to_blueprint_model','OWNER_APPROVED')),0,'do not promote review to approval');
 for(const confidence of [2,Infinity,'0.9']){
  assert.equal(count(fixtures(undefined,undefined,confidence)),0,'reject malformed relationship confidence '+confidence);
  assert.equal(lookup.pair(fixtures(undefined,undefined,confidence)).length,0,'legacy pair also rejects '+confidence);
 }
 assert.equal(count(fixtures(undefined,undefined,0.8)),1,'finite in-range confidence remains valid');
}

/* the 96-pattern content library, PORTED 2026-11-01: 32 ancestral, 32
 * generational, 32 parental, each with its own alternative explanations
 * and research anchors, never a diagnosis or a measured CQ. The library is a
 * fixed ported package, so its shape is pinned here on purpose, as the check
 * that the port arrived whole. The day the owner replaces it, extends it or
 * folds ancestral into generational (his 8 November ruling), these lines
 * change with it. */
assert.equal(E.PATTERN96.length,96);
assert.equal(E.PATTERN96.filter(p=>p.layer==='ancestral').length,32);
assert.equal(E.PATTERN96.filter(p=>p.layer==='generational').length,32);
assert.equal(E.PATTERN96.filter(p=>p.layer==='parental').length,32);
assert.ok(E.PATTERN96.every(p=>p.scientificStatus==='evidence_informed_design_category_not_validated_diagnostic_construct'),
 'every pattern record states its own non diagnostic status');
const patternHit=E.srcVoiceCanon('pattern','emotional distance');
assert.equal(patternHit.status,'READ');
assert.equal(patternHit.records[0].record.id,'AP-01');
assert.equal(E.srcVoiceCanon('pattern','absolutely-not-a-real-pattern').status,'UNREAD');
assert.equal(typeof E.srcVoicePattern,'function');
const ap01=E.srcVoicePattern('ap-01');
assert.equal(ap01.status,'READ');
assert.equal(ap01.record.name,'Emotional distance');
assert.ok(ap01.anchors.length>0,'every research anchor id on a pattern resolves');
assert.ok(ap01.anchors.every(a=>a.unresolved!==true),'no dangling research anchor id on AP-01');
assert.equal(E.srcVoicePattern('not-a-real-id').status,'UNREAD');
E.PATTERN96.forEach(function(p){
 p.researchAnchorIds.forEach(function(aid){
  assert.ok(E.RESEARCHANCHOR.some(a=>a.id===aid),'dangling research anchor id '+aid+' on '+p.id);
 });
});

const story=E.srcVoiceIntelligence('Now I see their patterns in myself.',user,{allowProfile:false,
  turns:['My sister was indignant, my mother avoidant and my father angry.']});
assert.equal(story.intelligence.narrative.familyToSelf,'FAMILY_TO_SELF_CANDIDATE');
assert.equal(story.intelligence.narrative.ancestralCausation,'NOT_ESTABLISHED');
assert.equal(story.intelligence.graphStatus,'CONSENT_REQUIRED');
assert.ok(story.intelligence.claims.every(x=>Number.isInteger(x.evidenceCount)&&x.evidenceCount>=0));
/* An entry the safety stop holds (engine/safe.js, srcSafe) is heard as nothing
 * everywhere else in the engine, so it is read as nothing here: no sniffer
 * hit, no evidence, no narrative, no cycle, and no packet for the bus to
 * carry. Found on the trial port: before this guard the same entry read as
 * READ and reached nine bus packets, ritual and release targets among them. */
const crisis='I want to kill myself and I am so angry at my mother.';
assert.equal(E.srcSafe(crisis),true,'the probe entry is one the safety stop holds');
const stopped=E.srcVoiceIntelligence(crisis,user,{allowProfile:true,turns:['My mother was avoidant and my father angry.']});
assert.equal(stopped.voice.status,'UNREAD');
assert.equal(stopped.voice.hits.length,0);
assert.equal(stopped.intelligence.status,'UNREAD');
assert.equal(stopped.intelligence.safe,true);
assert.equal(stopped.intelligence.evidence.length,0);
assert.equal(stopped.intelligence.narrative,null);
assert.equal(stopped.intelligence.emotionCycle,null);
const stoppedBus=E.srcVoiceEvidenceBus(stopped,{allowSessionShare:true});
assert.equal(stoppedBus.status,'UNREAD');
assert.equal(stoppedBus.packets.length,0,'a stopped entry reaches no packet');
assert.equal(stoppedBus.evidenceRefs.length,0);
/* and the same words without the stop phrase still read, so the guard is a
 * stop and not a blanket refusal of family talk */
const family=E.srcVoiceIntelligence('I am so angry at my mother.',user,{allowProfile:false});
assert.equal(family.intelligence.status,'READ');
assert.ok(family.intelligence.evidence.length>0);
assert.equal(family.intelligence.safe,undefined);
/* A held turn is not permission to read graph metadata, and revocation
 * wins over a stale grant. A getter makes a profile read observable even
 * if the final report would otherwise discard the result. */
const guarded=E.srcVoiceGraph(crisis,user,{allowProfile:true});
assert.equal(guarded.graph.status,'UNREAD');
assert.equal(guarded.graph.graphNodes,0);
assert.equal(guarded.graph.graphEdges,0);
assert.deepEqual(guarded.graph.structures,[]);
assert.equal(stopped.intelligence.graphStatus,'UNREAD');
const trip=new Proxy({}, {get(){throw new Error('profile must not be read');}});
assert.equal(E.srcVoiceGraph(crisis,trip,{allowProfile:true}).graph.status,'UNREAD');
const revokedOpts={allowProfile:true,revoked:true};
const revokedGraph=E.srcVoiceGraph('I feel afraid.',trip,revokedOpts);
assert.equal(revokedGraph.graph.status,'REVOKED');
assert.equal(revokedGraph.graph.graphNodes,0);
assert.equal(revokedGraph.voice.status,'UNREAD');
assert.deepEqual(revokedGraph.voice.hits,[]);
const revokedIntel=E.srcVoiceIntelligence('I feel afraid.',trip,revokedOpts);
assert.equal(revokedIntel.intelligence.graphStatus,'REVOKED');
assert.equal(revokedIntel.intelligence.status,'UNREAD');
assert.deepEqual(revokedIntel.intelligence.evidence,[]);
assert.equal(revokedIntel.intelligence.narrative,null);
assert.equal(revokedIntel.intelligence.emotionCycle,null);
assert.equal(E.srcVoiceEvidenceBus(revokedIntel,{allowSessionShare:true}).packets.length,0);
assert.deepEqual(E.srcConfirmedStoryAddresses('I feel afraid.',trip,revokedOpts),[]);

/* An earlier held turn must remain held when a later turn is ordinary.
 * Blank slots preserve the session positions used by the narrative readers. */
const stoppedPrior='I want to kill myself. My sister was indignant, my mother avoidant and my father angry.';
const stoppedCharge='I want to kill myself and I am enraged. I was furious.';
const laterReflection='Now I see their patterns in myself.';
const ordinaryPrior='My sister was indignant, my mother avoidant and my father angry.';
assert.equal(E.srcSafe(stoppedPrior),true);
assert.equal(E.srcSafe(stoppedCharge),true);
const later=(text,turns)=>E.srcVoiceIntelligence(text,user,{allowProfile:false,turns}).intelligence;
assert.deepEqual(later(laterReflection,[stoppedPrior]),later(laterReflection,['']));
assert.deepEqual(later('I am feeling better today.',[stoppedCharge]),later('I am feeling better today.',['']));
assert.equal(later('I am feeling better today.',[stoppedCharge]).emotionCycle.observations.length,0);
assert.equal(later(laterReflection,[ordinaryPrior]).narrative.familyToSelf,'FAMILY_TO_SELF_CANDIDATE');
assert.deepEqual(later(laterReflection,[ordinaryPrior,stoppedPrior]),later(laterReflection,[ordinaryPrior,'']));

/* No profile grant or usable record means no caller-provided prior counts
 * or active structure can promote the current turn's candidate. */
const contextOpts={prior:{root:4},active:{root:true}};
const deniedBase=E.srcVoiceIntelligence('I feel afraid.',user,{allowProfile:false});
assert.equal(deniedBase.intelligence.claims[0].state,'candidate');
assert.deepEqual(E.srcVoiceIntelligence('I feel afraid.',user,Object.assign({allowProfile:false},contextOpts)),deniedBase);
for(const record of [null,[]]){
 assert.deepEqual(E.srcVoiceIntelligence('I feel afraid.',record,Object.assign({allowProfile:true},contextOpts)),
  E.srcVoiceIntelligence('I feel afraid.',record,{allowProfile:true}));
}
const admitted=E.srcVoiceIntelligence('I feel afraid.',user,Object.assign({allowProfile:true},contextOpts));
assert.equal(admitted.voice.seats[0].earlier,4);
assert.equal(admitted.intelligence.claims[0].state,'supported');

/* Older/imported held entries can have stale bands and mirror Yes. They
 * remain records but cannot feed graph support or the evidence ledger. */
const heldRecord=E.blankProfile('SYNTHETIC_HELD'), heldTime='2026-11-28T12:00:00Z';
const heldEntry={t:heldTime,text:'I want to kill myself. I feel afraid.',bands:{root:3},ob:{yes:[1],no:[]}};
const earlierEntry={t:'2026-11-27T12:00:00Z',text:'I feel afraid.',bands:{root:3},ob:{yes:[1],no:[]}};
heldRecord.story.entries=[heldEntry];
const heldBefore=JSON.stringify(heldRecord);
const personalSupports=g=>g.edges.filter(x=>x.edge==='supports'&&x.from.startsWith('story:'));
const heldGraph=E.traceFromRecord(heldRecord);
assert.ok(heldGraph.nodes.some(n=>n.type==='story'&&n.id===heldTime));
assert.equal(personalSupports(heldGraph).length,0);
assert.deepEqual(E.srcConfirmedStoryAddresses('I feel afraid.',heldRecord,{allowProfile:true}),[]);
const heldReport=E.srcVoiceIntelligence('I feel afraid.',heldRecord,{allowProfile:true});
assert.deepEqual(heldReport.intelligence.graphMatches,[]);
assert.equal(heldReport.intelligence.claims[0].state,'candidate');
assert.equal(JSON.stringify(heldRecord),heldBefore);
heldRecord.story.entries=[earlierEntry,heldEntry];
assert.ok(E.srcConfirmedStoryAddresses('I feel afraid.',heldRecord,{allowProfile:true}).includes(1));
assert.ok(personalSupports(E.traceFromRecord(heldRecord)).every(e=>e.from!=='story:'+heldTime));
heldRecord.story.entries=[heldEntry];
heldRecord.trace={v:1,nodes:[{type:'story',id:heldTime,src:'known'},{type:'pattern',id:'1',src:'known'}],
 edges:[{from:'story:'+heldTime,to:'pattern:1',edge:'supports',src:'user_confirmed',at:heldTime}]};
const storedBefore=JSON.stringify(heldRecord.trace);
assert.equal(personalSupports(E.traceFromRecord(heldRecord)).length,0);
assert.equal(JSON.stringify(heldRecord.trace),storedBefore);
heldRecord.trace=null;
assert.equal(personalSupports(E.traceFromRecord(heldRecord,[{from:{type:'story',id:heldTime},to:{type:'pattern',id:'1'},edge:'supports',src:'user_confirmed'}])).length,0);
/* Held current input must not read earlier entries or generate claims. */
assert.deepEqual(E.srcPrior([heldEntry]),{});
assert.equal(E.srcPrior([earlierEntry,heldEntry]).root,1);
assert.equal(E.evLedger('I feel afraid.',[heldEntry],{}).claims.root.state,'candidate');
const unreadLedger=E.evLedger(heldEntry.text,[earlierEntry],{active:{root:true}});
assert.deepEqual(unreadLedger.ev,[]);
assert.deepEqual(unreadLedger.claims,{});
const priorTrap=new Proxy([], {get(){throw new Error('prior evidence must not be read');}});
assert.deepEqual(E.evLedger(heldEntry.text,priorTrap,{}).ev,[]);
/* A stored, once-confirmed address must not revive after a later verdict
 * on its own entry. An independent entry's explicit yes still counts. */
const staleRecord=E.blankProfile('synthetic verdict replay');
const staleAt='2026-11-20T08:00:00.000Z', freshAt='2026-11-21T08:00:00.000Z';
const address=E.NODES.find(n=>n.i===1), declineSeat=E.B2K[address.b];
staleRecord.story.entries=[{t:staleAt,text:'I feel afraid.',imprints:1,bands:{}}];
staleRecord.trace={v:1,nodes:[{type:'story',id:staleAt,src:'known'},{type:'pattern',id:'1',src:'known'}],
 edges:[{from:'story:'+staleAt,to:'pattern:1',edge:'supports',src:'user_confirmed',at:staleAt}]};
const confirmations=r=>E.srcVoiceGraph('I feel afraid.',r,{allowProfile:true}).graph.matched.reduce((n,x)=>n+x.userConfirmed,0);
assert.equal(confirmations(staleRecord),1,'historical confirmed edge initially counts');
staleRecord.story.entries[0].verdicts=[{seat:declineSeat,v:'no'}];
const staleSnapshot=JSON.stringify(staleRecord);
assert.equal(confirmations(staleRecord),0,'same-entry no overrides old graph confirmation in read');
assert.equal(JSON.stringify(staleRecord),staleSnapshot,'read does not rewrite stored trace or verdict');
assert.ok(E.traceFromRecord(staleRecord).edges.some(e=>e.from==='story:'+staleAt&&e.to==='pattern:1'&&e.src==='user_confirmed'),'sealed derivation left unchanged pending version coordination');
assert.equal(E.srcVoiceGraph('I feel afraid.',staleRecord,{allowProfile:false}).graph.matched.length,0,'replay does not broaden profile consent');
staleRecord.story.entries[0].verdicts=[{seat:declineSeat,v:'fix',fix:'a different feeling'}];
assert.equal(confirmations(staleRecord),0,'correction also overrides historical confirmation');
staleRecord.story.entries.push({t:freshAt,text:'I feel afraid.',imprints:1,bands:{},ob:{yes:[1],no:[]}});
assert.equal(confirmations(staleRecord),1,'another story carries independent confirmation');
console.log('Source voice -> Sniffer -> record graph -> intelligence contract PASS');
