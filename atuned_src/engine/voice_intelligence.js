/* REVIVED 17 NOVEMBER from the closed voice prototype (PR 163, rejected 8
 * November; its last commit is aa449a80 on origin/source-voice-prototype).
 * NOT YET REVIEWED BY HIM. On 17 November he said:
 * "Revive it and put a note next to it for when we review it. I don't quite know
 * what it's doing anymore, the 96 pattern, but let's add it."
 * The open questions for that review are in DECISIONS.md, under "The voice
 * prototype's read only layer, revived, 17 November".
 *
 * WHAT IT DOES. srcVoiceIntelligence bundles the sniffer read, the narrative,
 * the emotion cycle, the evidence ledger and, only when the caller passes
 * consent, the record graph into one read only report. srcVoiceCanon and
 * srcVoicePattern look a name or an id up in the engine's loaded tables and
 * in the 96 pattern library, when a caller asks.
 *
 * WHERE ITS OUTPUT GOES. To its caller as a plain object, and into
 * source_evidence_bus.js. Nothing in the product calls it, so nothing prints,
 * speaks, asks or writes from it. An entry the safety stop (srcSafe,
 * engine/safe.js) holds is read as nothing here, so it feeds nothing
 * downstream. The strings in its report (instruction, note, gaps) are written
 * for a tool and not for a person: if any is ever shown, it is text Source AI
 * composed and takes the Source AI mark.
 */
/* SOURCE VOICE INTELLIGENCE READ SEAM.
 * Stage 2: the canonical Sniffer's already-read seat signals may query the
 * actual record-derived trace graph. Stage 3: Source receives a bounded,
 * evidence-only intelligence report. No writes, no independent CQ scores.
 */
function srcVoiceGraph(text,record,opts){
 var o=opts||{}, t=String(text||'');
 var base={status:'UNREAD',engine:'MOB/traceFromRecord',scope:'ACTIVE_RECORD_ONLY',
  matched:[], graphNodes:0, graphEdges:0, structures:[], gaps:0, refused:0};
 /* A stopped or revoked turn has no reason to traverse a personal graph.
  * Keep the existing safety inquiry, but never consult the supplied record. */
 if(o.revoked===true){base.status='REVOKED';return {voice:srcVoiceSniff(''),graph:base};}
 if(!t.trim())return {voice:srcVoiceSniff(''),graph:base};
 if(srcSafe(t))return {voice:srcVoiceSniff(t),graph:base};
 /* The caller's prior counts and active seats describe profile context,
  * not the current turn. A denied or absent record cannot lend support. */
 var permitted=o.allowProfile===true&&record&&typeof record==='object'&&!Array.isArray(record);
 var voice=srcVoiceSniff(t,permitted?o.prior:null,permitted?o.active:null);
 if(o.allowProfile!==true){base.status='CONSENT_REQUIRED';return {voice:voice,graph:base};}
 if(!record||typeof record!=='object'||Array.isArray(record)){
  base.status='NO_RECORD';return {voice:voice,graph:base};}
 /* Do not silently fall back to CURP, all profiles, a remote graph, or a
  * record with another identity. The caller must pass its active record. */
 /* A profile's canonical compute result is included only when the record
  * is currently held by the engine; readHeld refuses mismatched identities.
  * Never load a different record to make a chain appear. */
 var reading=o.reading!==undefined?o.reading:
  (typeof readHeld==='function'?readHeld(record):null);
 var g=traceFromRecord(record,null,reading);
 /* the canon records each node on it is described by, 29 November. A
  * description, counted in structures as canon, never a match below */
 /* and the laws, 6 December, first, so canon's law rows have their node */
 if(typeof traceLawJoin==='function')traceLawJoin(g,record);
 if(typeof traceFieldAnchorEnsure==='function')traceFieldAnchorEnsure(g);if(typeof traceCanonJoin==='function')traceCanonJoin(g);
 base.status=(g.refused||[]).length?'PARTIAL':'READ';
 base.graphNodes=g.nodes.length;base.graphEdges=g.edges.length;
 var typeCounts={};
 (g.nodes||[]).forEach(function(n){typeCounts[n.type]=(typeCounts[n.type]||0)+1;});
 base.structures=Object.keys(typeCounts).sort().map(function(k){
  return {type:k,count:typeCounts[k],source:'derived canonical record trace'};});
 base.gaps=(g.gaps||[]).length;base.refused=(g.refused||[]).length;
 var seats={};(voice.seats||[]).forEach(function(s){seats[s.seat]=s;});
 var nodes={};(g.nodes||[]).forEach(function(n){nodes[n.type+':'+n.id]=n;});
 var by={};
 traceStorySupportReadEdges(g,record).forEach(function(e){
  /* Known membership between the 108 somatic nodes and 4 field anchors is not evidence that
   * any pattern is embodied. Only a story's specific supports edge is. */
  if(e.edge!=='supports'||String(e.from).indexOf('story:')!==0||
   String(e.to).indexOf('pattern:')!==0)return;
  if(e.src!=='user_confirmed'&&e.src!=='inferred')return;
  var p=nodes[e.to];
  if(!p||!p.seat)return;
  var k=B2K[p.seat];
  if(!k||!seats[k])return;
  var here=by[k]=by[k]||{seat:k,mentions:seats[k].mentions,
   recordInferences:0,userConfirmed:0,status:'CANDIDATE'};
  if(e.src==='user_confirmed')here.userConfirmed++;
  else here.recordInferences++;
  if(here.userConfirmed)here.status='USER_CONFIRMED_RECORD_HISTORY';
 });
 base.matched=Object.keys(by).sort().map(function(k){return by[k];});
 return {voice:voice,graph:base};
}
/* Resolve exact current addresses against past confirmations. An inferred
   address or shared seat alone cannot establish a returning pattern. */
function srcConfirmedStoryAddresses(text,record,opts){
 var o=opts||{};
 if(o.revoked===true||o.allowProfile!==true||!record||typeof record!=='object'||Array.isArray(record)||!String(text||'').trim()||srcSafe(text))return [];
 var named=Object.create(null);
 parseStory(text,o.verdicts).imprints.forEach(function(im){
  if(!im.inferred&&im.node!=null)named[traceKey('pattern',im.node)]=im.node;
 });
 if(!Object.keys(named).length)return [];
 /* Replay only stories whose address confirmations can match this turn. */
 var stories=(record.story&&Array.isArray(record.story.entries))?record.story.entries:[];
 var needed=new Set(Object.keys(named)), matching=[];
 for(var i=stories.length-1;i>=0&&needed.size;i--){
  var entry=stories[i], yes=entry&&entry.ob&&entry.ob.yes;
  if(!Array.isArray(yes)||(typeof entry.text==='string'&&srcSafe(entry.text)))continue;
  var declined=storyDeclinedSeats(entry.verdicts), found=false;
  yes.forEach(function(addr){
   var node=BY[addr], key=traceKey('pattern',addr);
   if(typeof addr!=='number'||!node||declined[B2K[node.b]]||!needed.delete(key))return;
   found=true;
  });
  if(found)matching.push(entry);
 }
 if(!matching.length)return [];
 var g=traceFromRecord({who:record.who,story:{entries:matching.reverse()}}), confirmed=new Set();
 g.edges.forEach(function(e){
  if(e.edge==='supports'&&e.src==='user_confirmed'&&e.from.indexOf('story:')===0&&
     Object.prototype.hasOwnProperty.call(named,e.to))confirmed.add(named[e.to]);
 });
 return Array.from(confirmed);
}

/* Stage 3: actual Source intelligence is a constrained READ of Source's
 * evidence ledger and record graph. The model can decide how to speak but
 * may never promote a read to an independently measured CQ or a diagnosis. */
/* Read one explicitly requested public catalog relationship. This is not
 * a profile trace, a semantic equivalence, or a personal reading. The
 * registry supplies the evidence; missing or ambiguous links yield none.
 */
function srcKnowledgePair(db){
 if(!db||!Array.isArray(db.records))return [];
 var a=db.records.filter(function(r){return r&&r.id==='domain:01';});
 var b=db.records.filter(function(r){return r&&r.id==='blueprint:personal-model';});
 if(a.length!==1||b.length!==1)return [];
 var from=a[0],to=b[0];
 if(from.name!=='Knowledge'||to.name!=='Personal Blueprint'||from.displaySlotOnly||to.displaySlotOnly)return [];
 if(!Array.isArray(from.linkedIds)||!Array.isArray(to.linkedIds)||
    !from.linkedIds.includes(to.id)||!to.linkedIds.includes(from.id))return [];
 function edges(r,other){
  return (Array.isArray(r.relationships)?r.relationships:[]).filter(function(e){
   return e&&e.fromId===r.id&&e.toId===other.id&&
    e.type==='versioned_domain_to_blueprint_model'&&
    e.status==='SOURCE_LEVEL_STRUCTURE_VERSIONED_NO_EQUIVALENCE'&&
    e.reciprocalRequired===true&&typeof e.sourceRef==='string'&&e.sourceRef.trim();
  });
 }
 var left=edges(from,to),right=edges(to,from);
 if(left.length!==1||right.length!==1||left[0].sourceRef!==right[0].sourceRef)return [];
 if(left[0].confidence!==right[0].confidence||
  (left[0].confidence!==undefined&&(typeof left[0].confidence!=='number'||!Number.isFinite(left[0].confidence)||left[0].confidence<0||left[0].confidence>1)))return [];

 if(!/^[a-f0-9]{64}$/.test(from.sourceEvidenceDigest||'')||
    !/^[a-f0-9]{64}$/.test(to.sourceEvidenceDigest||''))return [];
 return [{from:from.id,to:to.id,relationship:left[0].type,source:left[0].sourceRef,
  status:left[0].status,scope:'PUBLIC_CATALOG_ONLY',personalReading:false,
  evidenceDigests:[from.sourceEvidenceDigest,to.sourceEvidenceDigest]}];
}
/* Read only an explicitly requested pair of named public records. Match
 * the generator's two reciprocal provenance conventions without rewriting
 * the source direction, or converting a reference into personal evidence. */
function srcKnowledgeRelationships(db,a,b){
 if(!db||!Array.isArray(db.records)||typeof a!=='string'||typeof b!=='string'||a===b)return [];
 var left=db.records.filter(function(r){return r&&r.id===a;});
 var right=db.records.filter(function(r){return r&&r.id===b;});
 if(left.length!==1||right.length!==1)return [];
 var x=left[0], y=right[0];
 if(x.displaySlotOnly!==false||y.displaySlotOnly!==false||
  typeof x.name!=='string'||!x.name.trim()||typeof y.name!=='string'||!y.name.trim()||
  !/^[a-f0-9]{64}$/.test(x.sourceEvidenceDigest||'')||
  !/^[a-f0-9]{64}$/.test(y.sourceEvidenceDigest||'')||
  !Array.isArray(x.linkedIds)||!Array.isArray(y.linkedIds)||
  !x.linkedIds.includes(b)||!y.linkedIds.includes(a))return [];
 function same(e,v,reverse){
  return v&&v.fromId===(reverse?e.toId:e.fromId)&&v.toId===(reverse?e.fromId:e.toId)&&
   v.type===e.type&&v.status===e.status&&v.sourceRef===e.sourceRef&&
   v.confidence===e.confidence&&v.reciprocalRequired===true;
 }
 /* Only known source-declared type/status pairs can be exposed. These
  * are provenance labels, never owner approval or personal evidence. */
 var allowedTypeStatus={
  source_table_membership:'source_backed_open_ruling',
  v341_roster_cluster_membership:'source_roster_membership_cross_version_root_provisional',
  cultural_table_target_label:'SOURCE_ROW_LABEL_NOT_SEMANTIC_EQUIVALENCE',
  cross_version_exact_label_candidate:'exact_label_only_not_semantic_equivalence',
  versioned_domain_to_blueprint_model:'SOURCE_LEVEL_STRUCTURE_VERSIONED_NO_EQUIVALENCE',
  cultural_table_target_label_candidate:'CANDIDATE_DEVOTION_LABEL_TO_LONGER_DOMAIN_NAME',
  source_row_archetype_label:'source_table_reference_not_semantic_approval',
  blueprint_to_archetype_expression:'SOURCE_LEVEL_STRUCTURE_CANON_ARCHETYPE_SET_OPEN',
  source_conscious_domain_containment:'source_declared_state_relationship_without_affirmation_assignment',
  conscious_domain_collection_member:'SOURCE_GROUPING_NOT_SEMANTIC_EQUIVALENCE',
  source_row_cultural_figure_domain_label:'source_table_reference_not_semantic_approval',
  source_row_domain_label:'source_table_reference_not_semantic_approval',
  visual_slot_of_blueprint_view:'DISPLAY_SLOT_ONLY_NOT_DOMAIN',
  universal_domain_to_blueprint_model:'SOURCE_LEVEL_STRUCTURE_NONINDIVIDUAL_CONFIG',
  related_consciousness_concept:'SOURCE_GROUPING_NOT_SEMANTIC_EQUIVALENCE'
 };
 var le=Array.isArray(x.relationships)?x.relationships:[],
     re=Array.isArray(y.relationships)?y.relationships:[];
 return le.filter(function(e){
  if(!e||typeof e.type!=='string'||!e.type.trim()||typeof e.status!=='string'||!e.status.trim()||
   typeof e.sourceRef!=='string'||!e.sourceRef.trim()||e.reciprocalRequired!==true)return false;
  if(!Object.prototype.hasOwnProperty.call(allowedTypeStatus,e.type)||allowedTypeStatus[e.type]!==e.status)return false;
  if(e.confidence!==undefined&&(typeof e.confidence!=='number'||!Number.isFinite(e.confidence)||e.confidence<0||e.confidence>1))return false;
  var directed=e.type==='source_table_membership';
  if(!(e.fromId===a&&e.toId===b)&&!(directed&&e.fromId===b&&e.toId===a))return false;
  return le.filter(function(v){return same(e,v,false);}).length===1&&
   re.filter(function(v){return same(e,v,!directed);}).length===1;
 }).map(function(e){
  return {from:e.fromId,to:e.toId,relationship:e.type,source:e.sourceRef,status:e.status,
   direction:e.type==='source_table_membership'?'SOURCE_DIRECTED':'RECIPROCAL',
   scope:'PUBLIC_CATALOG_ONLY',personalReading:false,
   evidenceDigests:e.fromId===a?[x.sourceEvidenceDigest,y.sourceEvidenceDigest]:
    [y.sourceEvidenceDigest,x.sourceEvidenceDigest]};
 });
}
/* An opt-in catalog pilot does not turn a mention or a refusal into a
 * relationship request. Require affirmative current-turn intent first. */
function srcKnowledgeExplicitRequest(text){
 var q=String(text||'').trim();
 if(!/^(?:(?:how|what|which|why|is|are|can|could|do|does)\b|(?:please\s+)?(?:show|explain|describe|tell|compare|trace)\b)/i.test(q))return false;
 if(!/\b(?:relat\w*|connect\w*|link\w*)\b/i.test(q))return false;
 if(/\b(?:do\s+not|don't|never|stop|avoid|cancel|(?:can|could|would|will)\s+you\s+not\b(?!\s+only\b)|(?:i\s+)?chang(?:ed|e)\s+my\s+mind|no[\s,]+thanks|rather\s+not|retract|revoke|not\s+asking|not\s+now|not\s+today|no\s+need|ignore|skip|withdraw|disregard|scratch\s+that|forget\s+(?:that\s+question|it)|never\s+mind)\b/i.test(q.replace(/[\u2018\u2019]/g,"'")))return false;
 return true;
}
function srcVoiceIntelligence(text,record,opts){
 var o=opts||{}, t=String(text||'');
 var v=srcVoiceGraph(t,record,o);
 var out={status:t.trim()?'READ':'UNREAD',engine:'MOB/evLedger+srcVoiceGraph',
  graphStatus:v.graph.status,recordScope:'ACTIVE_RECORD_ONLY',
  coherence:'NOT_MEASURED',ancestry:'NOT_ASSESSED',
  userLead:true,automaticQuestions:false,evidence:[],
  graphMatches:v.graph.matched,claims:[], narrative:null,emotionCycle:null,
  gaps:['ancestral lineage relationships not independently measured',
   'CQDQ law grades and full knowledge graph traversal not connected to voice'],
  instruction:'Respond to actual words. An inference is not an identity or a cause. Never auto-prompt.'};
 if(o.revoked===true){out.status='UNREAD';return {voice:v.voice,intelligence:out};}
 if(!t.trim())return {voice:v.voice,intelligence:out};
 /* An entry srcSafe (engine/safe.js) stops is heard as nothing everywhere
  * else in the engine, so it is read as nothing here: no evidence, no
  * narrative, no cycle, and so no packet for the evidence bus to carry. */
 if(typeof srcSafe==='function'&&srcSafe(t)){out.status='UNREAD';out.safe=true;
  out.gaps.push('an entry the safety stop holds is read as nothing');
  return {voice:v.voice,intelligence:out};}
 /* Read user-attributed narrative over a bounded explicit session window.
  * No historic raw journal or user identifiers leave this function. */
 if(o.knowledgeGraphPilot===true){
  out.knowledgeEvidence=[];
  if(srcKnowledgeExplicitRequest(t)&&typeof DEEP_PSYCHE!=='undefined'){
   /* Exact record IDs must appear in this turn. No caller-supplied pair,
    * implicit profile lookup, fuzzy name guessing or unbounded traversal. */
   var ids=Array.from(new Set(t.match(/[A-Za-z][A-Za-z0-9_-]*:[A-Za-z0-9_-]+(?::[A-Za-z0-9_-]+)*/g)||[]));
   if(ids.length===2)out.knowledgeEvidence=srcKnowledgeRelationships(DEEP_PSYCHE,ids[0],ids[1]);
   else if(!ids.length&&/\bknowledge domain\b/i.test(t)&&/\bpersonal blueprint\b/i.test(t))
    out.knowledgeEvidence=srcKnowledgePair(DEEP_PSYCHE);
  }
 }
 /* Keep positions for the session-local references but do not let a
  * held earlier turn become narrative or charge evidence on a later turn. */
 var userTurns=Array.isArray(o.turns)?o.turns.slice(-11).filter(function(x){return typeof x==='string';})
  .map(function(x){return srcSafe(x)?'':x;}):[];
 if(userTurns[userTurns.length-1]!==t)userTurns.push(t);
 out.narrative=srcVoiceNarrative(userTurns);
 /* The TULA episode reader is a pure report of explicit user turns. A rank
  * refers to the exact source adjective, never to CQ, profile or curve height. */
 out.emotionCycle=srcVoiceChargeCycle(userTurns);
 /* A tool consumer must not get any historical raw journal text or profile
  * identifiers. The ledger is computed locally; only this turn's words and
  * the non-identifying claim state leave this seam. */
 var permitted=v.graph.status==='READ'||v.graph.status==='PARTIAL';
 var entries=(permitted&&record.story&&
  Array.isArray(record.story.entries))?record.story.entries:[];
 var ledger=evLedger(t,entries,{active:permitted?o.active||null:null});
 out.evidence=(ledger.ev||[]).filter(function(e){return e.src!=='earlier';})
  .slice(0,12).map(function(e){return {
   source:'current_turn',text:typeof e.text==='string'?e.text.slice(0,80):null,
   kind:e.kind||null,said:e.said||'unknown',status:'USER_REPORTED'};});
 out.claims=(ledger.order||[]).slice(0,7).map(function(k){
  var c=ledger.claims[k]||{};
  return {state:c.state||'unknown',evidenceCount:Array.isArray(c.ev)?c.ev.length:0,
   reportedSeat:c.state==='confirmed'||c.state==='corrected'?k:null,
   status:'not a diagnosis or identity'};});
 if(v.graph.status!=='READ')out.gaps.push('record graph access not available: '+v.graph.status);
 return {voice:v.voice,intelligence:out};
}

/* Actual canon registry retrieval for explicit questions, not user profiling.
 * The source records are the ones already loaded into the engine. An empty
 * query returns counts; other queries return small sourced name matches.
 * Never claim a matching word proves that somebody carries that pattern. */
function srcVoiceCanon(kind,query,limit){
 var k=String(kind||'all').toLowerCase(), q=String(query||'').toLowerCase().trim();
 var cap=Math.max(1,Math.min(12,Math.floor(+limit||6)));
 var registries=[
  {kind:'address',source:'NODES',rows:NODES.map(function(n){
   return {id:n.i,name:n.k,seat:n.b,category:n.c||null};})},
  {kind:'saboteur',source:'SAB33',rows:SAB33.map(function(r){
   return {name:r[0],axisBands:r[1].map(function(b){return b[0];})};})},
  {kind:'axis',source:'CHARGES',rows:CHARGES.map(function(c){return {name:c};})},
  {kind:'law',source:'SI',rows:SI.map(function(x){return {name:x.nm,seat:x.b};})},
  {kind:'expression',source:'EXPR',rows:EXPR.map(function(x){return {name:x.nm,seat:x.b};})},
  {kind:'archetype',source:'ARCH',rows:ARCH.map(function(x){return {name:x.nm,seat:x.b};})},
  {kind:'domain',source:'DOMAINS',rows:DOMAINS.map(function(x){return {name:x.nm,root:x.r};})},
  {kind:'mask',source:'MASKS',rows:MASKS.map(function(x){return {name:x.nm};})},
  {kind:'chakra',source:'BANDS',rows:BANDS.map(function(x){return {name:x};})},
  {kind:'pattern',source:'PATTERN96',rows:PATTERN96.map(function(p){
   return {name:p.name,id:p.id,layer:p.layer,domain:p.domain,
    scientificStatus:p.scientificStatus};})},
  {kind:'researchanchor',source:'RESEARCHANCHOR',rows:RESEARCHANCHOR.map(function(a){
   return {name:a.label,id:a.id,namespace:a.namespace};})},
  /* the rest of canon.json, 29 November (engine/canonrec.js): each record's
     code, part and name, never its value, so a caller finds it by name and
     reads the record where it is kept. A domain family is named by its
     members, and a section's key by its code */
  {kind:'canon',source:'CANON_REC',rows:CANON_REC.map(function(r){
   return {name:r.nm||(r.parts?r.parts.join(', '):r.c),id:r.c,section:r.sec};})}
 ];
 /* The shipped psychology registry is public reference data, not a
  * person's record. Exclude unresolved display slots and preserve the
  * source status rather than promoting provisional entries to canon. */
 if(typeof DEEP_PSYCHE!=='undefined'&&DEEP_PSYCHE&&Array.isArray(DEEP_PSYCHE.records))
  registries.push({kind:'psychology',source:'DEEP_PSYCHE',rows:DEEP_PSYCHE.records.filter(function(r){
   return r&&r.displaySlotOnly===false&&typeof r.id==='string'&&typeof r.name==='string'&&r.name.trim();
  }).map(function(r){return {id:r.id,name:r.name,recordKind:r.kind,
   sourceStatus:r.sourceStatus,sourceEvidenceDigest:r.sourceEvidenceDigest,
   scope:'PUBLIC_CATALOG_ONLY',personalReading:false};})});
 /* THE INDEX MAY NOT OPEN ON A BARE 112. DECISIONS.md, "The voice prototype's
    read only layer", 17 November, named this exact row as the one place the
    structure still has to be said before this is ever shown: "its catalog
    index, which lists the addresses as one count, must say 108 somatic and
    4 field anchors and never a flat total." CLAUDE.md's 28 October ruling is
    the same rule for the whole product. count stays the flat NODES.length
    (tests/source-voice-intelligence.js asserts it, and the arithmetic has
    never been wrong); structure is the one new field, additive and never
    read by that gate, so a caller that only prints count still gets the
    right number and a caller that prints the index whole no longer can open
    on a bare 112. A field anchor is identified the same way canonregistry.js
    already identifies one for canon.json's own rows (n>108), not a second
    rule: NODES carries no nerve name for the four of them (engine/data/
    nodes.js's own header). */
 var somaticCount=NODES.filter(function(n){return n&&n.i<=108;}).length;
 var inventory=registries.map(function(r){
  var row={kind:r.kind,source:r.source,count:r.rows.length};
  if(r.kind==='address')row.structure=somaticCount+' somatic, '+(r.rows.length-somaticCount)+' field anchor';
  return row;});
 if(!q)return {status:'INDEX',source:'MOB canonical loaded tables',
  inventory:inventory,records:[],otherRegistries:'NOT_INDEXED_BY_VOICE'};
 var exact=[], matches=[];
 registries.forEach(function(r){
  if(k!=='all'&&k!==r.kind)return;
  r.rows.forEach(function(x){
   var item={kind:r.kind,source:r.source,record:x};
   if(x.id!==undefined&&x.id!==null&&String(x.id).toLowerCase()===q)exact.push(item);
   else if(String(x.name||'').toLowerCase().indexOf(q)>=0)matches.push(item);});});
 /* Identity lookup wins over a coincidental name substring. Never use a
  * partial id as proof of identity; duplicate ids remain separate results. */
 if(exact.length)matches=exact;
 return {status:matches.length?'READ':'UNREAD',
  source:'MOB canonical loaded tables',inventory:inventory,
  records:matches.slice(0,cap),
  more:matches.length>cap,
  note:'A name match is a catalog entry, not an observation about a person.'};
}

/* A single PATTERN96 record, with its research anchors resolved. The catalog
 * search above returns a name and an id; a caller that already has the id
 * uses this to read the full record rather than guessing at a shape. */
function srcVoicePattern(id){
 var pid=String(id||'').toUpperCase().trim();
 var rec=null;
 for(var i=0;i<PATTERN96.length;i++){if(PATTERN96[i].id===pid){rec=PATTERN96[i];break;}}
 if(!rec)return {status:'UNREAD',id:pid,record:null,anchors:[]};
 var anchors=(rec.researchAnchorIds||[]).map(function(aid){
  for(var j=0;j<RESEARCHANCHOR.length;j++){if(RESEARCHANCHOR[j].id===aid)return RESEARCHANCHOR[j];}
  return {id:aid,namespace:null,label:null,note:null,url:null,kind:null,unresolved:true};
 });
 return {status:'READ',id:pid,record:rec,anchors:anchors,
  note:'A named pattern is a catalog entry with its own stated alternative explanations, never a diagnosis or a measured CQ.'};
}
