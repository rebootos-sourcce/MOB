/* ============================================================
   THE TRACE GRAPH. Typed relationships between the objects this
   product already holds, and the few it cannot derive.

   WHY IT EXISTS NOW. PRIORITY.md rows 20.H8 and 20.H9 and section 19
   recorded that the engine had no graph and chose not to build one,
   because V3's graph as specified was a second model beside the real
   engine. The owner reversed that call on 1 October: the graph "should
   have been part of our documentation". What did not change is the
   reason the first call was made, so this is not V3's graph. It holds
   no reading of its own. It READS the objects that exist, story entries,
   the 112 address table, the meter's opened lines and the saved
   rituals, and adds only the relationships nothing else holds.

   DERIVE, DON'T STORE. meterNext in engine/schema.js says it plainly: a
   stored cursor and a stored list are two answers to one question and
   they drift. So the graph is a pure function of the record plus one
   small stored set, p.trace, and the split is decided per item:

     story          derived   one node per story entry, keyed by its date
     pattern        derived   one node per address any story, line or
                              stored edge touches, read off NODES
     story supports pattern   derived, inferred. parseStory's imprints,
                              re-read under the record's own soul (below).
                              user_confirmed where the entry's own ob.yes
                              holds the address, the mirror card's Yes
     release, reframe         derived, observed. meter.unique grouped by
                              address and channel, the key meterKey makes
                              with no line. A truth channel is a reframe,
                              the split relCounts already makes.
     release addresses pattern  derived, observed
     ritual         derived   one node per saved ritual
     practice_event derived   one per ritual marked done, observed; one
                              per ritual saved before done existed,
                              inferred, because ledgerRead counts those as
                              practised and nothing ever recorded it
     saboteur, complex,       derived, inferred, and only from a reading
     hyper_complex,           handed in: one node per rung compute()
     super_complex            already built, r.sabs, r.cxs, r.hys and
                              r.sups. Never stored and never confirmed
     a part supports its rung derived, inferred. The reading's own parts:
                              an address supports a saboteur, a saboteur
                              a complex, a complex a hyper-complex, and a
                              hyper-complex a super-complex (THE CHAIN,
                              below)
     everything else          STORED in p.trace: the practice objects'
                              stubs and every edge a person confirmed, a
                              proposal they have not yet answered, and a
                              link somebody observed. None of those can be
                              re-derived from anything on the record.

   PROVENANCE IS NEVER COLLAPSED (TDD section 26). Every node and every
   edge carries exactly one of known, inferred, proposed, user_confirmed,
   observed. A reading the sniffer made is inferred whether or not the
   words named the fetter, because a lexicon match is still an inference
   about a person; whether they named it is carried beside it as named.
   An inferred or proposed edge becomes user_confirmed only by being
   confirmed, and when it does the edge keeps what it was in was.

   REGISTRATION IS NOT CAUSATION (PRIORITY.md S3). A story placing charge
   at an address is a registration, so the derived edge is supports and
   never causes, and causes may only be held as proposed or as the
   person's own user_confirmed claim. Nothing in this engine observes a
   cause.

   THE ENGINE MAY NOT TOUCH THE HOST, and this file does not. The graph is
   plain data: arrays of plain objects, safe to JSON round trip. Functions
   that add to a graph mutate the graph they are handed and nothing else,
   and never throw on bad input: they return {ok, why}.
   ============================================================ */
var TRACE_V=1;
/* WHICH DERIVATION MADE A DERIVED GRAPH, TDD section 27's algorithm
   version. A graph read under one rule compared with one read under
   another is a change of rule, not a change in the person. */
/* 2, 3 October: the mirror card's Yes is read as the person's confirmation.
   3, 22 October: derived story→signal-impression→fetter and canonical
   address→fetter membership are added to the graph read.
   4, 22 October: the chain. A reading made by read() from this record,
   handed in, adds its four rungs, saboteur to super complex, and the parts
   each rung was built from. A graph read with no reading holds what 3
   held, under this number.
   Still 4 after 23 October, on purpose. That day the fourth rung's type
   was renamed, character to super_complex, on the owner's ruling (below).
   A rename is not a new derivation: the same rungs come off the same lists
   with the same edges. And no graph the product stores holds a rung,
   because a day is grounded on a graph read with no reading and every door
   refuses the chain's types. So a day stamped 4 means what it meant, and a
   new number would only stop an older build opening a newer record.
   Still 4 after 31 October, for that same reason, on two changes. The
   Character page's graph and the loop read's are handed the reading now (the
   nerve to celestial audit's first gap), which is this number's derivation
   reaching the graphs a screen is drawn from, not a new one: those graphs are
   read on every paint and never stored. And a reading's named super complex
   is a node (TRACE_NAMED, below), one more rung taken off the same reading
   under the same rules. Neither moves what a day is grounded on, and the
   number is stamped only on days (dlySeal, engine/daily.js), whose range check
   would refuse a 5 in every build before this one.
   Still 4 after 21 November, for the same reason. The rungs above the chain
   (TRACE_ABOVE) come off a reading handed in, and only the same way the chain
   does. A day is grounded on a graph read with no reading, so no day holds
   one. */
/* 6, 29 November: a held story contributes no inferred or confirmed
   pattern support, even when a legacy entry carries a stale Yes. The story
   and any stored edge remain on the record; only the derived read changes.
   Frozen earlier days keep their original derivation stamp. */
var TRACE_ALG=6;

/* THE CHAIN'S FOUR RUNGS, in the order they stack, TDD section 16's second
   block. Derived only: see THE CHAIN, below. Named as the product names
   them on screen (TIERNM in ui/ui.js), written as identifiers.

   THE FOURTH IS super_complex, RULED 23 OCTOBER. His words, in DECISIONS.md
   under "The full stack, nerve to Character": "From fetter to super complex.
   After the super complex are the masks... And then at the very top is the
   character." It was character until that day, and this comment said it
   could never be super complex because that word already names
   Psychopathy's kind in the descent (engine/data/compass.js). The ruling
   took that reason away. The descent files Narcissism as a complex,
   Machiavellianism and Sociopathy as hyper complexes and Psychopathy as a
   super complex (Sociopathy added, and Psychopathy tied to the Grandiosity
   and Predatory pair, on his 26 October ruling):
   the word names the rung each one sits on, and this is that rung, so one
   word still names one thing. Character is no type at all. It is the whole
   person, every rung and every layer above them taken together, which is
   the whole reading and not one node in it.

   The address and the fetter are not here and never will be: both are a
   pattern (tracePatternWhy), and a type of their own would stop every
   stored pattern key resolving. */
var TRACE_CHAIN=['saboteur','complex','hyper_complex','super_complex'];
/* ABOVE THE CHAIN, 21 November, the rest of the owner's settled order (DECISIONS.md,
   "The full stack, nerve to Character", 23 October): "After the super complex
   are the masks... Then one up from that is the archetype to the spiritual. And
   then at the very top is the character." TASKS.md SM5. None of these is a rung
   compute() pairs, so the arithmetic stays as it is. Each one is read off the
   same stamped reading as the chain, through a table this codebase already
   holds: the mask a super complex is worn under by seat (MASKS[].b), the
   archetype seated under that mask (ARCH[].b), the domain that archetype points
   at (ARCHDOM, engine/archdom.js), and the character, the one node every climb
   ends at, keyed by the record. Derived only and refused at every door, the
   same as the chain (THE CHAIN, below). The comment above saying Character is
   no type described the build before this change. Character is still the whole
   person: it is a node because a climb needs a place to end, and nothing about
   the person is counted on it. */
var TRACE_ABOVE=['mask','archetype','domain','character'];
/* every derived-only type, the chain and the rungs above it, for every door
   that refuses one */
var TRACE_DERIVED=TRACE_CHAIN.concat(TRACE_ABOVE);
/* REFERENCE ONLY, 29 November: a canon record (engine/canonrec.js), one row
   or key of canon.json, joined on a read to the thing it describes. Not a
   rung, so not derived from a reading, and not the person's: its existence
   is a fact about a table, so it is always known, like an address. It is
   refused at every door all the same (traceChainWhy), because it is joined
   on every read and a stored copy would be a second, staler answer. */
/* AND A LAW, 6 December (engine/lawrec.js): one of HARM's universal laws,
   joined on a read to a story whose words carry its cue, a domain of its
   name and canon.json's row for it. Reference for the same reasons a canon
   record is: its existence is a fact about a table, so it is known, and it
   is joined on every read, so it is refused at every door. */
/* AND A DEPTH RECORD, 6 December (engine/depthreg.js): a four depth draft
   from the fetters and saboteurs table or the scoped drafts table, keyed the
   way tools/records.js keys it,
   joined on a read to the address, fetter or rung it is the record of. Every
   one is a draft and the node says so (draft, on the node itself), so a
   consumer that walks to one cannot take it for canon without reading past
   that field. Reference for the same reasons: its existence is a fact about a
   table, and a stored copy would be a second answer. */
var TRACE_REFERENCE=['canon','law','depth'];
/* TDD section 16, exactly: its first block, the types that may be added,
   then the chain, the rungs above it and the reference block. */
var TRACE_NODE_TYPES=['story','impression','pattern','goal','behavior','protocol',
 'ritual','practice_event','observation','evidence','outcome','context',
 'somatic_state','reframe','release'].concat(TRACE_CHAIN).concat(TRACE_ABOVE).concat(TRACE_REFERENCE);
/* TDD section 17, exactly. There is no related_to. */
var TRACE_EDGE_TYPES=['causes','associated_with','supports','contradicts','obstructs',
 'reinforces','targets','addresses','requires','implements','executes','produces',
 'measures','occurs_in','replaces','precedes','follows','generalizes_to','transfers_to'];
/* TDD section 26, exactly, and in that order. */
var TRACE_SRC=['known','inferred','proposed','user_confirmed','observed'];

/* ============================================================
   THE RULE TABLE. (from type, edge, to type, and where it comes from.)
   An edge outside it is refused by name.

   SECTION 15 IS WRITTEN IN TWO VOICES AND THE VOCABULARY IN ONE. Section
   15 names eight relationships that are not in section 17's vocabulary:
   desired_outcome, obstructed_by, affected_by, supported_by,
   addressed_by, executed_by, informs and, in section 18, measured_by. Six
   of them are a section 17 edge read backwards, and holding both readings
   of one fact is two answers to one question again. So each is held once,
   in the active direction, and the passive name is what a reader says
   walking it the other way:

     GOAL obstructed_by PATTERN      pattern obstructs goal
     PATTERN supported_by EVIDENCE   evidence supports pattern
     PATTERN addressed_by PROTOCOL   protocol addresses pattern
     PROTOCOL executed_by RITUAL     ritual executes protocol
     GOAL measured_by OUTCOME        outcome measures goal

   The other three are not a reversal and are mapped by meaning:

     GOAL desired_outcome OUTCOME    goal targets outcome. The goal aims
                                     at it; measures is the other half.
     BEHAVIOR affected_by PATTERN    pattern obstructs, reinforces or is
                                     associated_with behavior. Affected
                                     names no sign, and associated_with is
                                     the honest edge when the sign is not
                                     known, which is what it is for.
     EVIDENCE informs BEHAVIOR       evidence supports or contradicts
                                     behavior. Negative evidence is a
                                     type of its own in section 12.

   TARGETS AND ADDRESSES ARE TOLD APART. Section 15 lists both for one
   pair, protocol to pattern. Here targets is the aim and addresses is the
   act: a release key with lines opened under it addresses its pattern,
   observed; one nothing has run yet only targets it.
   ============================================================ */
var TRACE_RULES=[
 /* section 15, read as above */
 ['goal','targets','outcome','15, desired_outcome'],
 ['goal','requires','behavior','15'],
 ['pattern','obstructs','goal','15, obstructed_by'],
 ['pattern','obstructs','behavior','15, affected_by, the sign that hinders'],
 ['pattern','reinforces','behavior','15, affected_by, the sign that holds a behaviour in place'],
 ['pattern','associated_with','behavior','15, affected_by, sign not known'],
 ['behavior','produces','outcome','15'],
 ['evidence','supports','pattern','15, supported_by'],
 ['evidence','contradicts','pattern','12, negative evidence'],
 ['protocol','addresses','pattern','15, addressed_by'],
 ['protocol','targets','pattern','15'],
 ['pattern','occurs_in','context','15'],
 ['protocol','implements','behavior','15'],
 ['ritual','executes','protocol','15, executed_by'],
 ['ritual','produces','practice_event','15'],
 ['practice_event','produces','evidence','15'],
 ['practice_event','produces','outcome','15'],
 ['evidence','supports','behavior','15, informs'],
 ['evidence','contradicts','behavior','15, informs, negative'],
 ['evidence','supports','outcome','15'],
 ['evidence','contradicts','outcome','12, negative evidence'],
 ['outcome','measures','goal','15 and 18, measured_by'],
 /* the return check, CQX item 3, 18 December (traceReturnCheck, below):
    what the week after a release showed at its address. measures and never
    produces: a quiet week after a release is the order things happened in,
    not proof the release did it */
 ['outcome','measures','pattern','35, the return check: whether an address came back in the week after a release'],
 /* section 18: the protocol carries a release and a reframe */
 ['protocol','requires','release','18, and 8: a release step calls the release engine'],
 ['protocol','requires','reframe','18'],
 /* section 8 and the meter: a line run at an address */
 ['release','addresses','pattern','8, lines opened at that address, the meter'],
 ['release','targets','pattern','8, the address a release key names'],
 ['reframe','addresses','pattern','8, truth lines installed at that address'],
 ['reframe','targets','pattern','8, the address a reframe key names'],
 ['reframe','replaces','pattern','8, pattern replacement'],
 /* the story system, the one relationship the engine already computes */
 ['story','supports','pattern','2, the story system: parseStory imprints'],
 ['story','produces','impression','16, and the priority list 20.H8: the reading of an entry'],
 ['impression','supports','pattern','16, and the priority list 20.H8'],
 ['story','occurs_in','context','36'],
 /* the chain, read off a reading (THE CHAIN, below). supports and never
    causes: the reading counted a part toward a rung, a registration */
 ['pattern','supports','saboteur','16 and 17, the chain: a cluster of addresses co-firing'],
 ['saboteur','supports','complex','16 and 17, the chain: two saboteurs of one family compounded'],
 ['complex','supports','hyper_complex','16 and 17, the chain: a family\'s complexes compounded'],
 ['hyper_complex','supports','super_complex','16 and 17, the chain: two hyper-complexes paired'],
 /* above the chain, 21 November (TRACE_ABOVE) */
 ['super_complex','supports','mask','16, above the chain: the mask worn over the points the super complex sits at'],
 ['mask','supports','archetype','16, above the chain: the archetype seated under that mask'],
 ['archetype','supports','domain','16, above the chain: the domain the archetype points at, ARCHDOM'],
 ['domain','supports','character','16, above the chain: at the very top, the character'],
 /* the canon records, 29 November (TRACE_REFERENCE). associated_with and
    never supports: canon.json describing a thing is not evidence for it */
 ['pattern','associated_with','canon','16, reference only: canon.json\'s row for this address or fetter'],
 ['saboteur','associated_with','canon','16, reference only: canon.json\'s row for this saboteur'],
 ['complex','associated_with','canon','16, reference only: canon.json\'s named complex of the same two saboteurs'],
 ['hyper_complex','associated_with','canon','16, reference only: canon.json\'s row for this structure'],
 ['super_complex','associated_with','canon','16, reference only: canon.json\'s row for this structure'],
 ['mask','associated_with','canon','16, reference only: canon.json\'s row for this mask'],
 ['archetype','associated_with','canon','16, reference only: canon.json\'s row for this archetype'],
 ['domain','associated_with','canon','16, reference only: canon.json\'s family that files this domain'],
 /* the law records, 6 December (engine/lawrec.js). associated_with for the
    same reason: a law describing an entry is not evidence about anyone */
 ['story','associated_with','law','16, reference only: the entry\'s words carry a cue of this law, LAWCUE'],
 ['domain','associated_with','law','16, reference only: the law of the same name as this domain, HARM'],
 ['law','associated_with','canon','16, reference only: canon.json\'s row for this law'],
 /* the depth records, 6 December (engine/depthreg.js). associated_with for
    the same reason again: a draft describing a rung is not evidence for it */
 ['pattern','associated_with','depth','16, reference only: the depth draft of this fetter'],
 ['saboteur','associated_with','depth','16, reference only: the depth draft of this saboteur or its overshoot'],
 ['hyper_complex','associated_with','depth','16, reference only: the depth draft of this family, its overshoot, or its descent step'],
 ['super_complex','associated_with','depth','16, reference only: the depth draft of the named descent step'],
 ['mask','associated_with','depth','16, reference only: the depth draft of this mask'],
 ['archetype','associated_with','depth','16, reference only: the depth draft of this archetype'],
 ['domain','associated_with','depth','16, reference only: the depth draft of this domain'],
 /* section 12 and 13: observation and the somatic state */
 ['practice_event','produces','observation','12, source observation'],
 ['observation','supports','evidence','12, source observation'],
 ['observation','measures','somatic_state','13, affect'],
 ['observation','occurs_in','context','36'],
 ['somatic_state','associated_with','pattern','the priority list S3: registration, not causation'],
 /* section 36, context transfer */
 ['behavior','occurs_in','context','36'],
 ['behavior','transfers_to','context','36'],
 ['evidence','occurs_in','context','12, evidence.context'],
 ['practice_event','occurs_in','context','36'],
 ['behavior','generalizes_to','behavior','36: works beyond its first context'],
 ['pattern','generalizes_to','pattern','17'],
 /* feedback. These are the only edges allowed to close a loop. */
 ['pattern','reinforces','pattern','17 and 1: the loop'],
 ['behavior','reinforces','pattern','17 and 1: avoidance feeding the thing avoided'],
 ['pattern','associated_with','pattern','17'],
 ['pattern','causes','pattern','17, a claim, never derived (S3)'],
 ['pattern','causes','behavior','17, a claim, never derived (S3)'],
 ['context','causes','pattern','4, conditions and triggers, a claim (S3)'],
 /* succession and order, section 27 and 23 */
 ['protocol','replaces','protocol','27: v2 replaces v1, and v1 is never mutated'],
 ['behavior','replaces','behavior','23'],
 ['protocol','precedes','protocol','23, progression'],
 ['ritual','precedes','ritual','23'],
 ['practice_event','precedes','practice_event','10'],
 ['story','precedes','story','2'],
 ['outcome','precedes','outcome','35, 30 60 90']];
/* follows is precedes read backwards (TRACE_INVERSE), so every precedes
   rule is a follows rule with the ends swapped. Generated rather than typed,
   so the two can never disagree. */
var TRACE_INVERSE={follows:'precedes'};
TRACE_RULES.filter(function(r){return r[1]==='precedes';}).forEach(function(r){
 TRACE_RULES.push([r[2],'follows',r[0],r[3]+', read backwards']);});
var TRACE_RULE={};
TRACE_RULES.forEach(function(r){TRACE_RULE[r[0]+' '+r[1]+' '+r[2]]=r[3];});
function traceRuleOf(ft,e,tt){ return TRACE_RULE[ft+' '+e+' '+tt]||null; }

/* THE ONLY EDGES THAT MAY CLOSE A LOOP ON THEMSELVES. A pattern that
   reinforces a pattern that reinforces the first is the feedback the
   document's own loop draws, and a person describing one is describing
   something real. Every other edge type is held acyclic WITHIN ITS OWN
   KIND: time does not loop (precedes, and follows as its reverse), a
   succession does not (replaces), a hierarchy does not (generalizes_to),
   and a requirement that requires itself is a deadlock. A cycle through
   several kinds, an outcome that measures a goal that targets that
   outcome, is the document's section 1 loop and is not a contradiction,
   so it is neither refused nor reported. */
var TRACE_LOOP=['reinforces','causes','associated_with'];
/* associated_with has no direction between two things of one type, so
   A with B and B with A are one fact and the second is a repeat. */
var TRACE_SYMMETRIC=['associated_with'];
/* S3. A cause is a claim somebody makes, never a reading the engine
   makes, so it is held only as a proposal or as the person's own. */
var TRACE_CAUSE_SRC=['proposed','user_confirmed'];
/* WHAT A PROVENANCE MAY BECOME. A proposal or an inference can be
   confirmed by the person, or borne out by something observed. Nothing
   moves the other way, and nothing becomes known after the fact: known is
   what the record or a table holds from the start. */
var TRACE_PROMOTE={proposed:['user_confirmed','observed'], inferred:['user_confirmed','observed']};
/* THE TYPES WHOSE IDS RESOLVE AGAINST A FIXED TABLE, the 112 addresses.
   Their existence is a fact about the table and never a claim about a
   person, so such a node is always known; what is claimed of it is
   carried on its edges. */
var TRACE_TABLE=['pattern','release','reframe'];
/* THE TYPES THE RECORD CAN ANSWER FOR. Anything else stored in p.trace
   belongs to the practice objects, whose schema is not this file's, and
   is counted as unchecked rather than claimed to resolve. */
var TRACE_RESOLVED=['story','impression','pattern','release','reframe'];
/* A truth channel is a reframe. The same test relCounts makes in
   ui/release.js over the channel part of a meter key. */
var TRACE_TRUTH=/truth$/;
/* the ceilings at the boundary. An id is somebody's key, never prose, and
   120 characters is twice the longest key the meter can write. The stored
   layer holds only what cannot be derived, so a hundred thousand relations
   is far past any record a person writes by hand and exists to stop a
   pasted file, not to shape one. Refused above it, never truncated. */
var TRACE_ID_MAX=120, TRACE_MAX=100000;

/* WHAT A GAP IS. A node of these types that lacks one of these links is
   missing something the document says it must have, and traceOrphans
   names it. Required, not merely expected: a ritual that has never been
   done is not a gap, a ritual that executes nothing is.

   The reasons below are read by a person and carry no citation. Where each
   one comes from, in the practice and trace design document: ritual 1,
   protocol 15, practice event 15, evidence 12, outcome 14, goal 19,
   impression in the priority list at 20.H8, and the four rungs of the chain
   in section 16's second block. A rung read off a reading always has its
   parts, because traceReadingWhy refuses one that does not; these four say
   so of a graph assembled anywhere else. */
var TRACE_NEEDS={
 ritual:[{dir:'out',edges:['executes'],types:['protocol'],
  why:'a ritual is the scheduled execution of a protocol, and this one executes none'}],
 protocol:[{dir:'out',edges:['targets','addresses'],types:['pattern'],
  why:'a protocol targets a pattern, and this one names none'}],
 practice_event:[{dir:'in',edges:['produces'],types:['ritual'],
  why:'a practice event is produced by a ritual, and nothing produced this one'}],
 evidence:[{dir:'out',edges:['supports','contradicts'],types:['pattern','behavior','outcome'],
  why:'evidence is about something, and this bears on nothing'}],
 outcome:[{dir:'out',edges:['measures'],types:['goal','pattern'],
  why:'an outcome measures progress against a goal, or what a week did at an address, and this measures neither'}],
 goal:[{dir:'out',edges:['requires'],types:['behavior'],
  why:'a goal decomposes into observable behaviour, and this one has none'}],
 impression:[{dir:'in',edges:['produces'],types:['story'],
  why:'an impression is the reading of a story, and no story produced this one'}],
 release:[{dir:'out',edges:['targets','addresses'],types:['pattern'],
  why:'a release works at an address'}],
 reframe:[{dir:'out',edges:['targets','addresses'],types:['pattern'],
  why:'a reframe works at an address'}],
 saboteur:[{dir:'in',edges:['supports'],types:['pattern'],
  why:'a saboteur is a cluster of addresses co-firing, and no address is counted toward this one'}],
 complex:[{dir:'in',edges:['supports'],types:['saboteur'],
  why:'a complex is saboteurs compounded, and no saboteur is counted toward this one'}],
 hyper_complex:[{dir:'in',edges:['supports'],types:['complex'],
  why:'a hyper-complex is complexes compounded, and no complex is counted toward this one'}],
 super_complex:[{dir:'in',edges:['supports'],types:['hyper_complex'],
  why:'a super-complex is hyper-complexes paired, and no hyper-complex is counted toward this one'}],
 mask:[{dir:'in',edges:['supports'],types:['super_complex'],
  why:'a mask sits above a super complex, and no super complex sits under this one'}],
 archetype:[{dir:'in',edges:['supports'],types:['mask'],
  why:'an archetype sits above a mask, and no mask is worn over this one\'s point'}],
 domain:[{dir:'in',edges:['supports'],types:['archetype'],
  why:'a domain is the one an archetype points at, and no archetype points at this one'}],
 character:[{dir:'in',edges:['supports'],types:['domain'],
  why:'the character is the top of the climb, and no domain reaches this one'}]};

/* ---------- keys ---------- */
/* A key is type and id. A type never holds a colon, so the first colon
   splits it, and an id may hold as many as it likes: a release id is a
   meter key and a story id is a time. */
function traceKey(type,id){ return String(type)+':'+String(id); }
function traceSplit(key){
 var s=String(key), i=s.indexOf(':');
 return i<0?{type:s,id:''}:{type:s.slice(0,i),id:s.slice(i+1)};}
function traceNew(){ return {v:TRACE_V, nodes:[], edges:[]}; }

/* an id is a string, or a whole number, which is read as its string. The
   address table keys by number and the practice build should not have to
   know which. Anything else is refused. */
function traceId(id){
 if(typeof id==='number'&&isFinite(id)&&id>=0&&id%1===0)return String(id);
 if(typeof id==='string')return id;
 return null;}
/* AN ADDRESS HAS ONE ID. The record already writes an address as addr:12
   (meter.firsts, through meterFirst in ui/release.js), and the practice
   build names patterns that way, so on the way IN an id of that form is
   read as the address it names. Two spellings of one address would be two
   nodes for one place in the body. What is stored is only ever the bare
   number, and the boundary refuses the other spelling rather than quietly
   rewriting a stored record. */
var TRACE_ADDR_ALIAS=/^addr:([0-9]+)$/;
function traceInId(type,id){
 var s=traceId(id);
 if(s!==null&&type==='pattern'){var m=TRACE_ADDR_ALIAS.exec(s); if(m)return m[1];}
 return s;}
function traceAddrWhy(id){
 if(TRACE_ADDR_ALIAS.test(id))return id+' is the spoken form; an address is stored as its number';
 if(!/^[0-9]+$/.test(id))return id+' is not an address number';
 return BY[+id]?null:id+' is not one of the 112 addresses';}
/* A PATTERN IS AN ADDRESS OR ONE OF THE NINE FETTERS. practicePatternOk
   (engine/practice.js) has always allowed a protocol to target fetter:Fear,
   and this refused it twice with "is not an address number", so every intent
   from a protocol aimed at a fetter was dropped from the graph without a word
   (audit probe X6, SUMMARY-AUDIT.md). The two builds were each right alone and
   disagreed at the seam. Repaired here, in the graph, because the graph is the
   side that was narrower than the document: section 16 says a pattern, and a
   fetter is one. Expanding a fetter into its addresses on the practice side
   would instead have invented a link from a dozen addresses nobody named. The
   spelling is the one practice writes, fetter:Name, and it is stored as it is
   written, with no second spelling to alias. Release and reframe keys still
   name an address and nothing else. */
var TRACE_FETTER=/^fetter:(.+)$/;
function tracePatternWhy(id){
 var m=TRACE_FETTER.exec(id);
 if(m)return CHARGES.indexOf(m[1])>=0?null:id+' is not one of the nine fetters';
 return traceAddrWhy(id);}
/* why an id cannot be one of this type, or null */
function traceIdWhy(type,id){
 if(id===null)return 'id is not a string or a whole number';
 if(!id.length)return 'id is empty';
 if(id.length>TRACE_ID_MAX)return 'id is '+id.length+' characters and the cap is '+TRACE_ID_MAX;
 if(/[\u0000-\u001f]/.test(id))return 'id carries a control character';
 if(type==='pattern')return tracePatternWhy(id);
 if(type==='release'||type==='reframe'){
  var parts=id.split(':');
  if(parts.length!==2||!parts[1])return id+' is not an address and a channel';
  var aw=traceAddrWhy(parts[0]); if(aw)return aw;
  var truth=TRACE_TRUTH.test(parts[1]);
  if(type==='release'&&truth)return parts[1]+' is a truth channel, so this is a reframe';
  if(type==='reframe'&&!truth)return parts[1]+' is not a truth channel, so this is a release';}
 return null;}
function traceNodeWhy(type,id,src){
 if(TRACE_NODE_TYPES.indexOf(type)<0)return 'is not a node type: '+type;
 if(TRACE_SRC.indexOf(src)<0)return 'carries no provenance this graph knows: '+src;
 var w=traceIdWhy(type,id); if(w)return w;
 if(TRACE_TABLE.indexOf(type)>=0&&src!=='known')
  return traceKey(type,id)+' is a row of the address table, so it is known, not '+src;
 if(TRACE_DERIVED.indexOf(type)>=0&&src!=='inferred')
  return traceKey(type,id)+' is a rung read off the reading, so it is inferred, not '+src;
 if(TRACE_REFERENCE.indexOf(type)>=0){
  if(src!=='known')return traceKey(type,id)+' is a row of the '+type+' records, so it is known, not '+src;
  if(type==='law'){if(typeof lawRecHas!=='function'||!lawRecHas(id))return id+' is not one of the law records';}
  else if(type==='depth'){if(typeof depthRegHas!=='function'||!depthRegHas(id))return id+' is not one of the depth records';}
  else if(typeof canonRecHas!=='function'||!canonRecHas(id))return id+' is not one of the canon records';}
 return null;}

/* ============================================================
   THE CHAIN. Nerve to super-complex, as edges the graph can walk.

   compute() already builds four rungs from the addresses up, and each
   rung holds the rung below it as its parts: a saboteur is a cluster of
   addresses co-firing (r.sabs), a complex is two saboteurs of one family
   compounded (r.cxs), a hyper-complex is a family's complexes compounded
   (r.hys), and a super-complex is two hyper-complexes paired (r.sups). This
   file adds no rung and moves no threshold. It writes down, one typed
   edge each, which part the reading counted toward which rung, so a path
   from an address to a super-complex is a path tracePath can find. Above
   the chain the owner's stack goes on, masks, then archetype through
   domain, then Character, the whole of it (DECISIONS.md, 23 October).
   None of those is a rung compute() pairs, so none is in this list. Since 21
   November they are types of their own, TRACE_ABOVE, read through the tables
   that hold them (traceAboveRead), under every rule this block sets.

   DERIVED ONLY. A rung exists because a reading of a field says so, on
   that read, and for no other reason. So nothing but the derivation may
   make one: traceAddNode, traceAddEdge, traceApply, validateTrace and the
   stored layer under traceFromRecord all refuse the four types by name,
   and the practice build's own vocabulary (PR_NODE, engine/practice.js)
   does not hold them, so an intent cannot name one either.

   INFERRED, AND NEVER CONFIRMED. A rung is the arithmetic's reading of a
   field and not a claim a person made, so there is nothing for them to
   confirm and nothing observed could bear it out. traceNodeWhy above and
   traceEdgeAdd below refuse every provenance on a rung but inferred, which
   is what keeps TRACE_PROMOTE from ever turning one into user_confirmed.

   REGISTRATION IS NOT CAUSATION. Every edge is supports, the word a story
   placing charge at an address already uses. Nothing here says one rung
   causes the next.
   ============================================================ */
/* each rung, the list of the reading it is read from, and the reason its
   part supports it, read by a person */
var TRACE_CHAIN_OF=[
 {type:'saboteur', list:'sabs', why:'the reading counted this address toward this saboteur, a cluster of addresses co-firing. A registration, not a cause'},
 {type:'complex', list:'cxs', why:'the reading compounded this saboteur with another of its family into this complex. A registration, not a cause'},
 {type:'hyper_complex', list:'hys', why:'the reading compounded this complex into its family\'s hyper-complex. A registration, not a cause'},
 {type:'super_complex', list:'sups', why:'the reading paired this hyper-complex with another into this super-complex. A registration, not a cause'}];
/* THE ONE NAMED SUPER COMPLEX, off r.psychopathy and never off sups, 31
   October (the nerve to celestial audit's second gap). compute() asks for the
   Grandiosity and Predatory hyper complexes by name, wherever they rank, on the
   owner's ruling of 26 October, and keeps the result out of sups on purpose so
   it moves no count (engine/compute.js). The chain above reads sups only, so
   Psychopathy, the one super complex the product names, was never a node, even
   on a graph handed the reading that held it.

   Its id is the name the DESCENT entry gives it, which compute() copies to
   named and nothing here types. The name was settled on 30 October (TASKS.md,
   round SM): it keeps its clinical name. It sits on the super complex rung
   because the descent files it there, so it is that type and not a fifth one.
   When the pairing by rank also paired the two, the graph holds both nodes,
   the generic one under its pair's name and this one under its own, because
   they are two rules that happened to agree, and inSups says they did. */
var TRACE_NAMED={type:'super_complex', list:'psychopathy', part:'hyper_complex', from:'hys',
 why:'the reading found this hyper-complex and the one it is named with, which together are the one named super-complex, asked for by name and not paired by rank. A registration, not a cause'};
/* why a type may not come in through a door, or null */
function traceChainWhy(type){
 if(TRACE_REFERENCE.indexOf(type)>=0)
  return 'a '+type+' record is joined to a graph from the '+type+' records on every read, so it is never stored, applied or added by hand';
 return TRACE_DERIVED.indexOf(type)>=0
  ?'a '+type+' is read off the reading on every read, so it is never stored, applied or added by hand':null;}
function traceChainKeyWhy(key){
 return typeof key==='string'?traceChainWhy(traceSplit(key).type):null;}

/* ---------- the index ----------
   Never stored on the graph. A cache on the object is one more copy that
   can disagree with the arrays, so the public functions build one per
   call, and the bulk builders build one and keep it in step themselves. */
/* an edge read as an arc: follows is precedes reversed, so both land in
   one family and a cycle through either is one cycle in time */
function traceArc(e){
 var inv=TRACE_INVERSE[e.edge];
 return inv?{a:e.to,b:e.from,t:inv,e:e}:{a:e.from,b:e.to,t:e.edge,e:e};}
function traceCanon(arc){
 var a=arc.a, b=arc.b;
 if(TRACE_SYMMETRIC.indexOf(arc.t)>=0&&traceSplit(a).type===traceSplit(b).type&&b<a){var x=a;a=b;b=x;}
 return a+'|'+arc.t+'|'+b;}
/* the entries of a list that are objects at all. A graph assembled by
   hand, or read past the boundary, can hold anything, and reading it must
   not throw; traceOrphans counts what was passed over. */
function traceLive(list){
 return (Array.isArray(list)?list:[]).filter(function(x){return x&&typeof x==='object'&&!Array.isArray(x);});}
function traceIx(g){
 var ix={node:{}, edge:{}, out:{}, inn:{}};
 traceLive(g.nodes).forEach(function(n){ix.node[traceKey(n.type,n.id)]=n;});
 traceLive(g.edges).forEach(function(e){traceIxEdge(ix,e);});
 return ix;}
function traceIxEdge(ix,e){
 var arc=traceArc(e);
 ix.edge[traceCanon(arc)]=e;
 (ix.out[arc.a]=ix.out[arc.a]||[]).push(arc);
 (ix.inn[arc.b]=ix.inn[arc.b]||[]).push(arc);}
function traceIsGraph(g){
 return !!(g&&typeof g==='object'&&Array.isArray(g.nodes)&&Array.isArray(g.edges));}
/* WHAT THE CHARACTER HOLDS, 26 December. The node at the top of the climb was
   written with {}, so the graph named a whole person and said nothing about
   them. The owner's ruling: Character is the sum of CQ, DQ and the shadow. So
   it carries what compute() already worked out and works out nothing here:
   coherence and expression (null until every law is answered, cqFigure's one
   rule), the shadow total, and the three addresses carrying the most with
   where each sits. Derived with the node and never stored: the boundary
   refuses a character node on a record. */
function traceCharacterHolds(r){
 var one=function(v){return typeof v==='number'&&isFinite(v)?Math.round(v*10)/10:null;};
 var read=cqFigure(r)!==null;
 return {cq:read?one(r.CQ):null, expressed:read?one(r.EX):null, dq:one(r.DQ),
  /* off r.SQ, the reading's own copy. r.carrying holds the live addresses, and
     loading another record moves them, which gave one reading two graphs */
  heaviest:(r.SQ||[]).map(function(v,k){return {v:v,k:k};}).filter(function(x){return x.v>0;})
   .sort(function(x,y){return y.v-x.v;}).slice(0,3).map(function(x){var at=addrPlace(NODES[x.k].i);
    return {i:at.i, sq:one(x.v), seat:at.seat, view:at.view};})};}
/* a node named as 'type:id' or as {type,id} */
function traceRef(r){
 if(typeof r==='string'){var s=traceSplit(r), a=traceInId(s.type,s.id); return traceKey(s.type,a);}
 if(r&&typeof r==='object'){var id=traceInId(r.type,r.id); if(id!==null)return traceKey(r.type,id);}
 return null;}

/* ---------- adding ---------- */
function traceNodeAdd(g,ix,type,id,src,attrs,was){
 var sid=traceId(id), why=traceNodeWhy(type,sid,src);
 if(why)return {ok:false, why:why};
 var key=traceKey(type,sid), have=ix.node[key];
 if(have){
  if(have.src===src)return {ok:true, key:key, held:true};
  if((TRACE_PROMOTE[have.src]||[]).indexOf(src)>=0){
   have.was=have.src; have.src=src; return {ok:true, key:key, promoted:true};}
  return {ok:false, why:key+' is held as '+have.src+' and may not become '+src};}
 var n={type:type, id:sid, src:src};
 if(was!==undefined){
  if((TRACE_PROMOTE[was]||[]).indexOf(src)<0)
   return {ok:false, why:'was '+was+' cannot have become '+src};
  n.was=was;}
 if(attrs)Object.keys(attrs).forEach(function(k){if(n[k]===undefined)n[k]=attrs[k];});
 g.nodes.push(n); ix.node[key]=n;
 return {ok:true, key:key, added:true};}

/* does b reach a inside one family, over arcs of type t only */
function traceReach(ix,from,to,t){
 var seen={}, q=[from]; seen[from]=1;
 while(q.length){var k=q.shift(); if(k===to)return true;
  (ix.out[k]||[]).forEach(function(arc){
   if(arc.t===t&&!seen[arc.b]){seen[arc.b]=1; q.push(arc.b);}});}
 return false;}

/* o: {at, was, attrs, strict, nocycle}. strict refuses a repeat even when
   it could promote, which is the boundary's reading: a stored layer holding
   one relation twice is corruption, not a confirmation. */
function traceEdgeAdd(g,ix,from,edge,to,src,o){
 o=o||{};
 if(TRACE_EDGE_TYPES.indexOf(edge)<0)return {ok:false, why:'is not an edge type: '+edge};
 if(TRACE_SRC.indexOf(src)<0)return {ok:false, why:'carries no provenance this graph knows: '+src};
 if(typeof from!=='string'||!ix.node[from])return {ok:false, why:'from names no node in the graph: '+from};
 if(typeof to!=='string'||!ix.node[to])return {ok:false, why:'to names no node in the graph: '+to};
 if(from===to)return {ok:false, why:from+' '+edge+' itself: a relationship of a thing to itself says nothing the node does not'};
 var ft=ix.node[from].type, tt=ix.node[to].type;
 if(!TRACE_RULE[ft+' '+edge+' '+tt])
  return {ok:false, why:'no rule lets a '+ft+' '+edge+' a '+tt};
 if(edge==='causes'&&TRACE_CAUSE_SRC.indexOf(src)<0)
  return {ok:false, why:'a cause is a claim and is held only as '+TRACE_CAUSE_SRC.join(' or ')
   +', never as '+src+': registration is not causation'};
 /* THE CHAIN, never confirmed (THE CHAIN, above). Checked here, past the
    rule table, so the derivation itself cannot get it wrong. */
 if((TRACE_DERIVED.indexOf(ft)>=0||TRACE_DERIVED.indexOf(tt)>=0)&&src!=='inferred')
  return {ok:false, why:from+' '+edge+' '+to+' is the reading counting a part toward a rung, so it is inferred, not '+src};
 var e={from:from, to:to, edge:edge, src:src};
 if(o.at!==undefined){
  if(typeof o.at!=='string'||isNaN(new Date(o.at).getTime()))return {ok:false, why:'at is not a date'};
  e.at=o.at;}
 if(o.was!==undefined){
  if((TRACE_PROMOTE[o.was]||[]).indexOf(src)<0)return {ok:false, why:'was '+o.was+' cannot have become '+src};
  e.was=o.was;}
 var arc=traceArc(e), have=ix.edge[traceCanon(arc)];
 if(have){
  var said=have.from+' '+have.edge+' '+have.to;
  if(o.strict)return {ok:false, why:'repeats '+said};
  if(have.src===src)return {ok:true, held:true, edge:have};
  if((TRACE_PROMOTE[have.src]||[]).indexOf(src)>=0){
   have.was=have.src; have.src=src; if(e.at)have.at=e.at;
   return {ok:true, promoted:true, edge:have};}
  return {ok:false, why:said+' is held as '+have.src+' and may not become '+src};}
 /* a cycle within an acyclic kind. The new arc closes one exactly when its
    head already reaches its tail through arcs of its own kind. */
 if(!o.nocycle&&TRACE_LOOP.indexOf(arc.t)<0&&traceReach(ix,arc.b,arc.a,arc.t))
  return {ok:false, why:from+' '+edge+' '+to+' would close a loop of '+arc.t
   +', and '+arc.t+' does not loop'};
 if(o.attrs)Object.keys(o.attrs).forEach(function(k){if(e[k]===undefined)e[k]=o.attrs[k];});
 g.edges.push(e); traceIxEdge(ix,e);
 return {ok:true, added:true, edge:e};}

/* THE PUBLIC FOUR. Each builds its own index, so a graph is only ever its
   two arrays. The two that add refuse a rung of the chain by name, on any
   graph, a derived one included: a rung is never added by hand, and an
   edge to one held by hand would be one more way to confirm it. */
function traceAddNode(g,type,id,src){
 if(!traceIsGraph(g))return {ok:false, why:'there is no graph to add to'};
 var cw=traceChainWhy(type); if(cw)return {ok:false, why:cw};
 return traceNodeAdd(g,traceIx(g),type,traceInId(type,id),src);}
function traceAddEdge(g,from,edge,to,src,opt){
 if(!traceIsGraph(g))return {ok:false, why:'there is no graph to add to'};
 var f=traceRef(from), t=traceRef(to), cw=traceChainKeyWhy(f)||traceChainKeyWhy(t);
 if(cw)return {ok:false, why:cw};
 var o=opt&&typeof opt==='object'?{at:opt.at, was:opt.was}:{};
 if(o.at===undefined)delete o.at; if(o.was===undefined)delete o.was;
 return traceEdgeAdd(g,traceIx(g),f,edge,t,src,o);}
function traceRemoveEdge(g,from,edge,to){
 if(!traceIsGraph(g))return {ok:false, why:'there is no graph to remove from'};
 var f=traceRef(from), t=traceRef(to);
 if(TRACE_EDGE_TYPES.indexOf(edge)<0)return {ok:false, why:'is not an edge type: '+edge};
 var ix=traceIx(g), have=ix.edge[traceCanon(traceArc({from:f,to:t,edge:edge}))];
 if(!have)return {ok:false, why:'no such edge: '+f+' '+edge+' '+t};
 g.edges.splice(g.edges.indexOf(have),1);
 return {ok:true, removed:have};}

/* ---------- reading ---------- */
/* every edge touching a node, both ways, each carrying its own provenance.
   A proposed edge comes back proposed. */
function traceNeighbors(g,node,edgeType){
 if(!traceIsGraph(g))return [];
 var k=traceRef(node), out=[];
 if(k===null)return [];
 traceLive(g.edges).forEach(function(e){
  if(edgeType&&e.edge!==edgeType)return;
  if(e.from===k)out.push({key:e.to, edge:e.edge, dir:'out', src:e.src, e:e});
  else if(e.to===k)out.push({key:e.from, edge:e.edge, dir:'in', src:e.src, e:e});});
 return out.sort(function(a,b){
  return a.key<b.key?-1:a.key>b.key?1:(a.edge<b.edge?-1:a.edge>b.edge?1:(a.dir<b.dir?-1:a.dir>b.dir?1:0));});}

/* ALL THE CHILDREN DOWN, FLAT. The real gap neither function above closes:
   traceNeighbors reads one hop only, by design, for one selected node's
   own immediate parents and children; tracePath finds a path between two
   NAMED nodes, never a subtree grown from one. "If I shift click I get
   all the children down" needs the full descending subtree, not one hop.

   Same primitive as traceNeighbors just above it: walk g.edges directly,
   never the ix cache (traceIx is for the add/remove path's own cycle and
   lookup checks; a reader builds nothing it does not need). Filtered to
   the one edge type the chain itself is built from, 'supports'
   (TRACE_RULES: pattern supports saboteur, saboteur supports complex, and
   on up) -- no other edge type names a child built from a parent on this
   graph, so no other edge type belongs in a descent. 'supports' runs
   child-to-parent (e.from is the child, e.to the parent: THE CHAIN, above,
   and traceEdgeAdd's own refusal of any other source for it), so a
   node's children are found on e.to===the node, read off e.from.

   Recurses hop by hop off the running frontier, breadth first, the same
   discipline traceReach already uses one call up (walk, mark seen, do not
   revisit), until nothing more is found, and returns the flat, sorted set
   of keys reached -- never the edges, never the node itself (a node is
   not its own descendant), the key alone, because that is the one thing
   a shift-click selection needs to add to S.pin's array. */
function traceDescendants(g,key){
 if(!traceIsGraph(g))return [];
 var k=traceRef(key);
 if(k===null)return [];
 var seen={}, q=[k], out=[];
 while(q.length){
  var cur=q.shift();
  traceLive(g.edges).forEach(function(e){
   if(e.edge==='supports'&&e.to===cur&&!seen[e.from]){
    seen[e.from]=1; out.push(e.from); q.push(e.from);}});}
 return out.sort();}

/* THE SHORTEST CHAIN from one node to another, as the edges walked, or
   null. o.undirected walks edges either way, which the document's own
   example needs: a goal requires a behaviour that a protocol implements.
   o.src keeps only the provenances named, so "is there a confirmed chain"
   is asked by naming the confirmed ones and a proposal never answers it.
   o.edges keeps only the edge types named. */
function tracePath(g,from,to,o){
 if(!traceIsGraph(g))return null;
 o=o||{};
 var a=traceRef(from), b=traceRef(to);
 if(a===null||b===null)return null;
 var ix=traceIx(g); if(!ix.node[a]||!ix.node[b])return null;
 if(a===b)return [];
 var okE=function(e){
  return (!o.src||o.src.indexOf(e.src)>=0)&&(!o.edges||o.edges.indexOf(e.edge)>=0);};
 var adj={};
 traceLive(g.edges).forEach(function(e){if(!okE(e))return;
  (adj[e.from]=adj[e.from]||[]).push({k:e.to, e:e, dir:'out'});
  if(o.undirected)(adj[e.to]=adj[e.to]||[]).push({k:e.from, e:e, dir:'in'});});
 Object.keys(adj).forEach(function(k){adj[k].sort(function(x,y){return x.k<y.k?-1:x.k>y.k?1:0;});});
 var prev={}, q=[a]; prev[a]=null;
 while(q.length){var k=q.shift(); if(k===b)break;
  (adj[k]||[]).forEach(function(s){if(prev[s.k]===undefined){prev[s.k]={k:k,s:s}; q.push(s.k);}});}
 if(prev[b]===undefined)return null;
 var path=[], c=b;
 while(prev[c]){var p=prev[c];
  path.unshift({from:p.s.e.from, edge:p.s.e.edge, to:p.s.e.to, src:p.s.e.src, dir:p.s.dir}); c=p.k;}
 return path;}

/* ============================================================
   CYCLES. Strongly connected components, one kind of edge at a time.

   Every arc inside a component of its own kind lies on a cycle of that
   kind, so a component in an acyclic kind is a contradiction and every
   arc in it is named, with one cycle through it as the witness. A
   component in a loop kind is a feedback loop and is reported as one.
   Iterative, so a long chain of practice events cannot run out of stack.
   ============================================================ */
function traceScc(keys,adj){
 var idx=0, index={}, low={}, on={}, stack=[], out=[];
 keys.forEach(function(root){
  if(index[root]!==undefined)return;
  var work=[{k:root,i:0}]; index[root]=low[root]=idx++; stack.push(root); on[root]=1;
  while(work.length){
   var f=work[work.length-1], nb=adj[f.k]||[];
   if(f.i<nb.length){var w=nb[f.i++];
    if(index[w]===undefined){index[w]=low[w]=idx++; stack.push(w); on[w]=1; work.push({k:w,i:0});}
    else if(on[w])low[f.k]=Math.min(low[f.k],index[w]);}
   else{
    work.pop();
    if(work.length){var up=work[work.length-1].k; low[up]=Math.min(low[up],low[f.k]);}
    if(low[f.k]===index[f.k]){var comp=[],x;
     do{x=stack.pop(); on[x]=0; comp.push(x);}while(x!==f.k);
     if(comp.length>1)out.push(comp.sort());}}}});
 return out;}
function traceCycles(g){
 var res={illegal:[], loops:[]};
 if(!traceIsGraph(g))return res;
 var by={};
 traceLive(g.edges).forEach(function(e){var arc=traceArc(e); (by[arc.t]=by[arc.t]||[]).push(arc);});
 Object.keys(by).sort().forEach(function(t){
  var arcs=by[t], adj={}, keys={};
  arcs.forEach(function(a){(adj[a.a]=adj[a.a]||[]).push(a.b); keys[a.a]=1; keys[a.b]=1;});
  Object.keys(adj).forEach(function(k){adj[k].sort();});
  traceScc(Object.keys(keys).sort(),adj).forEach(function(comp){
   if(TRACE_LOOP.indexOf(t)>=0){res.loops.push({edge:t, nodes:comp}); return;}
   var inC={}; comp.forEach(function(k){inC[k]=1;});
   arcs.forEach(function(a){
    if(!inC[a.a]||!inC[a.b])return;
    /* the witness: the way back from the head to the tail, in kind */
    var prev={}, q=[a.b]; prev[a.b]=null;
    while(q.length){var k=q.shift(); if(k===a.a)break;
     (adj[k]||[]).forEach(function(w){if(inC[w]&&prev[w]===undefined){prev[w]=k; q.push(w);}});}
    var cyc=[a.a], c=a.a;
    while(c!==null&&c!==a.b){c=prev[c]; if(c===undefined)break; cyc.unshift(c);}
    cyc.unshift(a.a);
    res.illegal.push({edge:a.e, kind:t, cycle:cyc});});});});
 return res;}

/* ============================================================
   THE GAPS. Never papered over.

   isolated  a node with no edge at all
   missing   a node without a link TRACE_NEEDS says its type must have
   dangling  a stored node naming a record object that is not there, a
             story entry deleted after something linked to it
   gaps      what the derivation could not place, carried on a derived
             graph: an imprint the sniffer seated at no address, a meter
             key that names no address, an entry with no date to key by
   unchecked the stored nodes of types this record cannot answer for,
             counted by type, so nobody reads a clean report as proof
             that a goal or a protocol named here exists
   ============================================================ */
function traceOrphans(g){
 var res={isolated:[], missing:[], dangling:[], gaps:[], unchecked:{}};
 if(!traceIsGraph(g))return res;
 var ix=traceIx(g), live=traceLive(g.edges), nodes=traceLive(g.nodes), by={out:{},in:{}};
 live.forEach(function(e){
  (by.out[e.from]=by.out[e.from]||[]).push({e:e,other:e.to});
  (by['in'][e.to]=by['in'][e.to]||[]).push({e:e,other:e.from});});
 nodes.slice().sort(function(a,b){
  var x=traceKey(a.type,a.id), y=traceKey(b.type,b.id); return x<y?-1:x>y?1:0;})
 .forEach(function(n){
  var k=traceKey(n.type,n.id);
  if(!by.out[k]&&!by['in'][k])res.isolated.push(k);
  if(n.dangling)res.dangling.push({key:k, why:n.why||'names nothing on the record'});
  (TRACE_NEEDS[n.type]||[]).forEach(function(need){
   var met=(by[need.dir][k]||[]).some(function(x){
    return need.edges.indexOf(x.e.edge)>=0&&ix.node[x.other]&&need.types.indexOf(ix.node[x.other].type)>=0;});
   if(!met)res.missing.push({key:k, type:n.type, dir:need.dir, edges:need.edges.slice(),
    types:need.types.slice(), why:need.why});});});
 var junk=(g.nodes.length-nodes.length)+(g.edges.length-live.length);
 if(junk)res.gaps.push({kind:'malformed', why:junk+' entr'+(junk===1?'y is':'ies are')+' not an object and could not be read'});
 if(Array.isArray(g.gaps))res.gaps=res.gaps.concat(g.gaps);
 if(g.unchecked&&typeof g.unchecked==='object')Object.keys(g.unchecked).forEach(function(t){res.unchecked[t]=g.unchecked[t];});
 return res;}

/* ============================================================
   THE BOUNDARY. validateProfile hands p.trace here.

   Missing is an older profile and reads as an empty stored layer. A
   wrong type, a key nobody declared, a node or edge the rules refuse, a
   reference to a node that is not in the layer, a repeat, or a loop in an
   acyclic kind is refused by name and never dropped, because a relation
   quietly removed is one a person thinks they confirmed. Every check is
   the same function the live graph uses, so there is one rule table and
   not a second copy of it here.

   A rung of the chain is refused by name, as a node and as either end of
   an edge. The stored layer holds only what cannot be derived, and a rung
   is nothing but derived, so a stored one could only ever be a second,
   staler answer to what the next reading says.
   ============================================================ */
var TRACE_KEYS=['v','nodes','edges'], TRACE_NODE_KEYS=['type','id','src','was'],
    TRACE_EDGE_KEYS=['from','to','edge','src','at','was'];
function validateTrace(o){
 if(o===undefined||o===null)return {ok:true, errs:[], trace:traceNew()};
 if(typeof o!=='object'||Array.isArray(o))return {ok:false, errs:['is not an object']};
 var errs=[], g=traceNew(), ix=traceIx(g);
 Object.keys(o).forEach(function(k){if(TRACE_KEYS.indexOf(k)<0)errs.push('may not carry '+k);});
 if(o.v!==undefined&&!(typeof o.v==='number'&&o.v%1===0&&o.v>=1&&o.v<=TRACE_V))
  errs.push('v is '+o.v+', not 1 to '+TRACE_V);
 var list=function(f){
  if(o[f]===undefined)return [];
  if(!Array.isArray(o[f])){errs.push(f+' is not a list'); return [];}
  if(o[f].length>TRACE_MAX){errs.push(f+' holds '+o[f].length+' and the cap is '+TRACE_MAX); return [];}
  return o[f];};
 list('nodes').forEach(function(n,i){
  var path='nodes['+i+']';
  if(!n||typeof n!=='object'||Array.isArray(n)){errs.push(path+' is not an object'); return;}
  var bad=0;
  Object.keys(n).forEach(function(k){if(TRACE_NODE_KEYS.indexOf(k)<0){errs.push(path+' may not carry '+k); bad++;}});
  if(bad)return;
  var cw=traceChainWhy(n.type); if(cw){errs.push(path+' '+cw); return;}
  var sid=traceId(n.id);
  if(sid!==null&&ix.node[traceKey(n.type,sid)]){errs.push(path+' repeats '+traceKey(n.type,sid)); return;}
  var r=traceNodeAdd(g,ix,n.type,n.id,n.src,null,n.was);
  if(!r.ok)errs.push(path+' '+r.why);});
 list('edges').forEach(function(e,i){
  var path='edges['+i+']';
  if(!e||typeof e!=='object'||Array.isArray(e)){errs.push(path+' is not an object'); return;}
  var bad=0;
  Object.keys(e).forEach(function(k){if(TRACE_EDGE_KEYS.indexOf(k)<0){errs.push(path+' may not carry '+k); bad++;}});
  if(bad)return;
  var cw=traceChainKeyWhy(e.from)||traceChainKeyWhy(e.to); if(cw){errs.push(path+' '+cw); return;}
  var r=traceEdgeAdd(g,ix,e.from,e.edge,e.to,e.src,{at:e.at, was:e.was, strict:true, nocycle:true});
  if(!r.ok)errs.push(path+' '+r.why);});
 /* the loops, once, over the whole layer rather than per edge */
 traceCycles(g).illegal.forEach(function(c){
  errs.push('edges close a loop of '+c.kind+', which does not loop: '+c.cycle.join(' then '));});
 return errs.length?{ok:false, errs:errs}:{ok:true, errs:[], trace:g};}

/* ============================================================
   THE CONTRACT WITH THE PRACTICE BUILD. Fixed; they code against it
   without this file present.

     intent = {from:{type,id}, to:{type,id}, edge, src}

   Nodes are made on demand. A node made for an intent takes the intent's
   provenance, except a row of the address table, which is known whoever
   names it, because an AI proposing a protocol for address 12 has not
   made address 12 a proposal. A node already present is left exactly as
   it is: confirming an edge confirms the edge, not the things at its ends.

   Each intent is all or nothing. One refused leaves no node behind that
   was made for it. Every refusal is returned with its reason and the
   intent it refused; nothing is dropped. An intent already held is
   counted as held and is not a refusal, so a build that replays its
   intents on every save is not told it failed. now stamps the edges, and
   is the only clock this file reads: pass it and the call is pure.

   An intent naming a rung of the chain at either end is refused by name,
   at read time as well as here: a rung is read off a reading and never
   applied (THE CHAIN). PR_NODE does not hold the four, so the practice
   build cannot emit one, and this is the door that says so if anything
   else tries.
   ============================================================ */
var TRACE_INTENT_KEYS=['from','to','edge','src'], TRACE_END_KEYS=['type','id'];
function traceIntentWhy(it){
 if(!it||typeof it!=='object'||Array.isArray(it))return 'an intent is not an object';
 var ks=Object.keys(it).filter(function(k){return TRACE_INTENT_KEYS.indexOf(k)<0;});
 if(ks.length)return 'an intent may not carry '+ks.join(', ');
 var ends=['from','to'];
 for(var i=0;i<2;i++){var x=it[ends[i]];
  if(!x||typeof x!=='object'||Array.isArray(x))return ends[i]+' is not {type, id}';
  var ek=Object.keys(x).filter(function(k){return TRACE_END_KEYS.indexOf(k)<0;});
  if(ek.length)return ends[i]+' may not carry '+ek.join(', ');}
 return null;}
function traceApplyIx(g,ix,intents,at,res){
 intents.forEach(function(it){
  var why=traceIntentWhy(it);
  if(why){res.refused.push({intent:it, why:why}); return;}
  var fw=traceChainWhy(it.from.type), tw=traceChainWhy(it.to.type);
  if(fw||tw){res.refused.push({intent:it, why:fw?'from '+fw:'to '+tw}); return;}
  var made=[], keys=[];
  for(var i=0;i<2;i++){var end=i?it.to:it.from;
   var src=TRACE_TABLE.indexOf(end.type)>=0?'known':it.src;
   var sid=traceInId(end.type,end.id), k=sid===null?null:traceKey(end.type,sid);
   if(k!==null&&ix.node[k]){keys.push(k); continue;}
   var r=traceNodeAdd(g,ix,end.type,sid===null?end.id:sid,src);
   if(!r.ok){
    made.forEach(function(m){g.nodes.splice(g.nodes.indexOf(ix.node[m]),1); delete ix.node[m];});
    res.refused.push({intent:it, why:(i?'to ':'from ')+r.why}); return;}
   made.push(r.key); keys.push(r.key);}
  var e=traceEdgeAdd(g,ix,keys[0],it.edge,keys[1],it.src,at===undefined?{}:{at:at});
  if(!e.ok){
   made.forEach(function(m){g.nodes.splice(g.nodes.indexOf(ix.node[m]),1); delete ix.node[m];});
   res.refused.push({intent:it, why:e.why}); return;}
  if(e.promoted)res.promoted++; else if(e.held)res.held++; else res.added++;});
 return res;}
function traceApply(g,intents,now){
 var res={added:0, promoted:0, held:0, refused:[]};
 var all=Array.isArray(intents)?intents:[intents];
 if(!traceIsGraph(g)){
  all.forEach(function(it){res.refused.push({intent:it, why:'there is no graph to apply to'});});
  return res;}
 if(!Array.isArray(intents)){res.refused.push({intent:intents, why:'intents is not a list'}); return res;}
 var at=now===undefined?new Date().toISOString():now;
 if(typeof at!=='string'||isNaN(new Date(at).getTime())){
  all.forEach(function(it){res.refused.push({intent:it, why:'now is not a date'});});
  return res;}
 return traceApplyIx(g,traceIx(g),intents,at,res);}

/* ============================================================
   WHAT THE RECORD ALREADY SAYS.
   ============================================================ */
/* AN ENTRY IS KEYED BY ITS TIME, not by its place in the list (19.B7).
   Two entries stamped the same instant are told apart by order among
   themselves only, as #1, #2. An entry with no readable time has no
   identity of its own, is keyed by position as entry#i, and is reported
   as a gap, because a position key moves when anything before it is
   deleted. */
function traceTimeIds(list){
 var seen={};
 return (list||[]).map(function(x,i){
  var t=x&&x.t;
  if(typeof t!=='string'||isNaN(new Date(t).getTime()))return 'entry#'+i;
  seen[t]=(seen[t]||0)+1;
  return seen[t]>1?t+'#'+(seen[t]-1):t;});}
function traceStoryIds(p){ return traceTimeIds(p&&p.story&&p.story.entries); }
function traceRitualIds(p){ return traceTimeIds(p&&p.rituals); }

/* ============================================================
   THE READING BELONGS TO THE RECORD IT IS A READING OF.

   parseStory chooses which addresses a fallback reading lands on by
   susceptibility, and susceptibility is set from whichever soul S holds.
   compute.js already records what that cost once: 944 of 1560 profile
   pairs read differently by order. Measured here before this was written,
   over the fourteen roster stories: 2 of 14 land on different addresses
   depending on which roster soul is loaded. Angela's own sentence lands
   on 53, 54, 55 and 56 under her soul and on 61, 62, 53 and 54 under
   Sofia's.

   So the read is made under the record's own soul, and everything it
   moved is put back after, including when the read throws. Nothing here
   moves a charge or a law; S is borrowed for the length of one parse and
   returned as it was. The soul is read the way the boundary fills it: an
   empty list of domains is the first domain, never whichever domain the
   last profile left in S.dom.
   ============================================================ */
function traceWithSoul(p,fn){
 var soul=(p&&p.soul&&typeof p.soul==='object')?p.soul:{};
 var keep={doms:S.doms, arcs:S.arcs, roots:S.roots, dom:S.dom, a1:S.a1, a2:S.a2,
  D:DOMAIN, susc:W.map(function(n){return n.susc;}), self:S.archSelf};
 try{
  S.doms=(Array.isArray(soul.doms)&&soul.doms.length?soul.doms:[0]).slice();
  S.arcs=(Array.isArray(soul.arcs)&&soul.arcs.length?soul.arcs:[0,1]).slice();
  S.roots=(Array.isArray(soul.roots)?soul.roots:[]).slice();
  /* the self report travels with the soul it seeded (engine/archseed.js).
     Bound to S.rec, which this borrow does not move, or affinity() reads the
     record in S's self report against p's soul whenever the two picks agree. */
  S.archSelf=archSelfLoad(p,S.rec);
  buildSoul(); suscAll();
  return fn();}
 finally{
  S.archSelf=keep.self;
  S.doms=keep.doms; S.arcs=keep.arcs; S.roots=keep.roots;
  S.dom=keep.dom; S.a1=keep.a1; S.a2=keep.a2; DOMAIN=keep.D;
  W.forEach(function(n,i){n.susc=keep.susc[i];});}}

function tracePatternAttrs(i){
 var f=TRACE_FETTER.exec(String(i));
 if(f)return {name:f[1], seat:null, nerve:null, fetter:f[1], toneHz:null, toneSource:null};
 var n=BY[+i];
 if(!n)return {};
 /* FLOWSEAT owns the symbolic seat-tone reference. Attach its resolved value
    to the derived address view, never copy it into the saved node/profile.
    This is a configured sound-healing reference, not a measured nerve signal. */
 var hz=(typeof seatHz==='function')?seatHz(n.b):null;
 return {name:n.k, seat:n.b, nerve:n.n||null, fetter:n.cf||null,
  toneHz:typeof hz==='number'&&isFinite(hz)?hz:null,
  toneSource:typeof hz==='number'&&isFinite(hz)?'FLOWSEAT seat-tone mapping':null};}

/* ============================================================
   THE READING HANDED IN, and whether it is this record's.

   compute() reads whatever field is loaded, so a reading on its own could
   be anybody's, and this file promises one graph for one record whatever
   is loaded. So a reading is read into a record's graph only when read()
   stamped it with that record's id: rec, the key loadProfile already sets
   as S.rec, for the same reason, "key the thing to the record it came
   from". A reading with no stamp, another record's, or one read past a
   story the record does not hold yet (read() leaves that one unstamped)
   is refused by name, and the graph carries no chain.

   ALL OR NOTHING. One rung that does not resolve refuses the whole
   reading, because half a chain is a chain that stops somewhere the field
   does not, and nobody reading the graph could tell.

   THE PARTS ARE NAMES, NEVER THE OBJECTS. A saboteur's parts are the
   address objects in W, and the next compute() rewrites them, so the sq
   they hold by the time a graph is read belongs to whoever was read last.
   Only the address number is taken from a part. A rung's weight is the one
   compute() wrote onto that rung's own object, which nothing rewrites.
   ============================================================ */
function traceReadingWhy(p,r){
 if(!r||typeof r!=='object'||Array.isArray(r))return 'the reading is not an object';
 if(typeof r.rec!=='string'||!r.rec)
  return 'the reading carries no record stamp, so it could be the reading of whatever field was loaded; read() stamps one';
 if(typeof p.id!=='string'||!p.id)return 'this record has no id, so no reading can be shown to be its own';
 if(r.rec!==p.id)return 'the reading is of another record';
 var below=null, of={};
 for(var i=0;i<TRACE_CHAIN_OF.length;i++){
  var row=TRACE_CHAIN_OF[i], list=r[row.list], here=Object.create(null);
  if(!Array.isArray(list))return 'the reading has no '+row.list+' list';
  for(var j=0;j<list.length;j++){
   var x=list[j], at=row.list+'['+j+']';
   if(!x||typeof x!=='object'||Array.isArray(x))return at+' is not an object';
   var w=traceIdWhy(row.type,typeof x.nm==='string'?x.nm:null); if(w)return at+' '+w;
   if(here[x.nm])return at+' names '+x.nm+' a second time';
   here[x.nm]=1;
   if(!Array.isArray(x.parts)||!x.parts.length)return at+' '+x.nm+' has no parts';
   for(var k=0;k<x.parts.length;k++){
    var q=x.parts[k], a=q&&typeof q==='object'?traceId(q.i):null;
    if(!q||typeof q!=='object')return at+' '+x.nm+' has a part that is not an object';
    if(below===null){
     if(a===null||!/^[0-9]+$/.test(a)||!BY[+a])return at+' '+x.nm+' counts a part that is not one of the 112 addresses';}
    else if(typeof q.nm!=='string'||!below[q.nm])
     return at+' '+x.nm+' counts '+String(q.nm)+', which is not a '+TRACE_CHAIN_OF[i-1].type+' of this reading';}}
  below=here; of[row.list]=here;}
 return traceNamedWhy(r,of)||traceAboveWhy(r);}
/* THE NAMED ONE, under the same all or nothing as every rung. Absent is a
   reading from before 26 October, and null is a field that does not hold it or
   a plan that may not see it (sightR, ui/lock.js), and both are no named node.
   Present, it is two hyper complexes of this same reading, under a name the
   pairing by rank does not already use, or the whole reading is refused. */
function traceNamedWhy(r,of){
 var x=r[TRACE_NAMED.list], at=TRACE_NAMED.list;
 if(x===undefined||x===null)return null;
 if(typeof x!=='object'||Array.isArray(x))return at+' is not an object';
 var nm=typeof x.named==='string'?x.named:null;
 var w=traceIdWhy(TRACE_NAMED.type,nm); if(w)return at+' '+w;
 if(of.sups[nm])return at+' names '+nm+', which the pairing by rank already names';
 if(!Array.isArray(x.parts)||x.parts.length!==2)return at+' '+nm+' does not count two hyper-complexes';
 for(var k=0;k<2;k++){
  var q=x.parts[k];
  if(!q||typeof q!=='object')return at+' '+nm+' has a part that is not an object';
  if(typeof q.nm!=='string'||!of[TRACE_NAMED.from][q.nm])return at+' '+nm+' counts '+String(q.nm)+', which is not a '+TRACE_NAMED.part+' of this reading';}
 if(x.parts[0].nm===x.parts[1].nm)return at+' '+nm+' counts '+x.parts[0].nm+' twice';
 return null;}
/* ABOVE THE CHAIN, under the same all or nothing. A reading with no maskRing
   comes from before 21 November, or was made by hand, and the graph holds no
   rung above the super complex for it. A reading that has one has every field
   the climb reads, and they are checked: a mask the table does not name, a
   seat that is not a seat, or a first or second archetype that is not one of
   the twelve refuses the whole reading by name. Nothing is left out quietly. */
function traceAboveWhy(r){
 var mr=r.maskRing;
 if(mr===undefined||mr===null)return null;
 if(!Array.isArray(mr))return 'maskRing is not a list';
 var names=MASKS.map(function(m){return m.nm;}), here={};
 for(var i=0;i<mr.length;i++){
  var m=mr[i], at='maskRing['+i+']';
  if(!m||typeof m!=='object'||Array.isArray(m))return at+' is not an object';
  if(typeof m.nm!=='string'||names.indexOf(m.nm)<0)return at+' names '+String(m.nm)+', which is not one of the masks';
  if(here[m.nm])return at+' names '+m.nm+' a second time';
  here[m.nm]=1;
  if(!Array.isArray(m.bands)||!m.bands.length||!m.bands.every(function(b){return BANDS.indexOf(b)>=0;}))
   return at+' '+m.nm+' is worn over a point that is not one of the seven';
  if(typeof m.w!=='number'||!isFinite(m.w))return at+' '+m.nm+' carries no weight';}
 /* -1 is nobody: the answers singled out one archetype or none (compute(),
    archLead). It is a reading like any other, and refusing it here dropped the
    whole chain, saboteurs upward, from such a person's graph. */
 var arch=function(k){var v=r[k];
  return v===-1||(typeof v==='number'&&v%1===0&&v>=0&&ARCH[v])?null:k+' is '+String(v)+', which is not one of the '+ARCH.length+' archetypes';};
 return arch('pi')||arch('si');}
/* THE CLIMB ABOVE THE CHAIN, read once the chain is in the graph (TRACE_ABOVE).
   Each step goes through a table this codebase already holds, so it adds no
   reading of its own:
     super complex to mask    the masks compute() reads (r.maskRing) that are
                              worn over a seat holding one of the super
                              complex's own addresses. The edge carries the
                              share of those addresses under the mask
     mask to archetype        the reading's first and second archetype (r.pi,
                              r.si), where the mask is worn over the
                              archetype's seat (ARCH[].b). The archetype also
                              carries its primary saboteur from ARCH18 and
                              whether that saboteur is running, as data and
                              not as an edge. This is the substance of PR #131,
                              its source-table bridges, ported into this rule
                              table instead of becoming a second graph. No
                              rule links a saboteur to an archetype, because
                              that edge would skip the mask
     archetype to domain      ARCHDOM, archDomainOf (engine/archdom.js). A table,
                              the same for everybody, so the domain carries no
                              weight
     domain to character      the top, one node keyed by the record
   Where a step cannot be taken, the climb stops there and g.stops says where
   and why. That is its own list and not g.gaps: a gap is something on the
   record the derivation could not place, and loopRead counts those for the
   person. An archetype seated where no mask is worn is the tables not meeting,
   which says nothing is missing from the record. */
function traceAboveRead(p,r,g,ix,node,edge){
 if(!Array.isArray(r.maskRing))return;
 var sups=g.nodes.filter(function(n){return n.type==='super_complex';})
  .map(function(n){return traceKey(n.type,n.id);}).sort();
 if(!sups.length)return;
 var worn={};
 sups.forEach(function(sk){
  var addrs=traceDescendants(g,sk).filter(function(k){return /^pattern:[0-9]+$/.test(k);})
   .map(function(k){return BY[+k.slice(8)];}).filter(Boolean);
  if(!addrs.length)return;
  /* a field anchor is worn under the mask of the seat it extends (FIELD_SEAT,
     engine/core.js), the torus ruling of 25 September, since no mask is worn
     over a point outside the body. 11 December, when the anchors entered the
     chain. */
  r.maskRing.forEach(function(m){
   var n=addrs.filter(function(a){return m.bands.indexOf(FIELD_SEAT[a.b]||a.b)>=0;}).length;
   if(!n)return;
   var mk=node('mask',m.nm,'inferred',{w:Math.round(m.w*10)/10, bands:m.bands.slice()});
   if(!mk)return;
   worn[m.nm]=m;
   edge(sk,'supports',mk,'inferred',{derived:true, w:Math.round(n/addrs.length*100)/100,
    why:n+' of this super complex\'s '+addrs.length+' addresses sit at a point the '+m.nm+' mask is worn over. A registration, not a cause'});});});
 var masks=Object.keys(worn).sort();
 if(!masks.length)return;
 var seen={}, tops=[];
 [[r.pi,'primary'],[r.si,'secondary']].forEach(function(x){
  var a=ARCH[x[0]]; if(!a||seen[a.nm])return; seen[a.nm]=1;
  var over=masks.filter(function(nm){return worn[nm].bands.indexOf(a.b)>=0;});
  if(!over.length){g.stops.push({kind:'unseated', archetype:a.nm,
   why:'the '+x[1]+' archetype, '+a.nm+', is seated at the '+a.b+' point, and no mask this reading reached is worn there, so the climb stops at the mask'}); return;}
  /* ARCH18 names Rebel as Outlaw, so the row is found under the name ARCHDOM's
     own alias reads it as (archDomainOf's upstream) and never under a guess */
  var d=typeof archDomainOf==='function'?archDomainOf(a.nm):null, up=(d&&d.upstream)||a.nm;
  var row=(typeof ARCH18!=='undefined'?ARCH18:[]).filter(function(y){return y[0]===up;})[0]||null, sab=row?row[1]:null;
  var ak=node('archetype',a.nm,'inferred',{rank:x[1], seat:a.b, primarySab:sab,
   primarySabRunning:!!(sab&&ix.node[traceKey('saboteur',sab)])});
  if(!ak)return;
  over.forEach(function(nm){
   edge(traceKey('mask',nm),'supports',ak,'inferred',{derived:true,
    why:'the '+a.nm+' archetype is seated at the '+a.b+' point, which the '+nm+' mask is worn over. A registration, not a cause'});});
  if(!d||!d.nm){g.stops.push({kind:'no_domain', archetype:a.nm,
   why:'the archetype to domain table does not resolve '+a.nm+(d&&d.open?', which is still open':'')+', so the climb stops at the archetype'}); return;}
  var dk=node('domain',d.nm,'inferred',{root:d.root||null, how:d.how, word:d.word});
  if(!dk)return;
  edge(ak,'supports',dk,'inferred',{derived:true,
   why:'the archetype to domain table, ARCHDOM, says '+a.nm+' points at '+d.nm+'. The table is the same for everybody, so nothing about this person is carried up it. A registration, not a cause'});
  if(tops.indexOf(dk)<0)tops.push(dk);});
 if(!tops.length)return;
 var ck=node('character',p.id,'inferred',traceCharacterHolds(r));
 if(ck)tops.forEach(function(dk){
  edge(dk,'supports',ck,'inferred',{derived:true,
   why:'at the very top is the character, the whole of what sits below it. A registration, not a cause'});});}
/* what a rung carries beside its key: its weight as compute() wrote it,
   its family, and whether it is the overshoot. Never d, the line a person
   is shown, and never sub, the clinical correspondence compute() calls
   internal: a graph that carried them would be one more place to print
   them from. */
/* THE DESCENT IS ONE LADDER, AND LUCIFER IS ITS NAME. Built 21 November,
   TASKS.md SM16, on a reading of his "Inferno itself, the nine layers is the
   descent of no empathy" that the board carried as the plan unless he
   corrected it. He confirmed it on 12 December, his words: "Yes, with the
   descent super complexes. Just get it all wired in." So this is a ruling
   and no longer a reading: Lucifer is not a third two-piece super complex
   competing for Psychopathy's pair. He names the whole ladder, the DESCENT
   table (engine/data/compass.js), and Psychopathy is its far end. Nothing
   below changed with the confirmation, because the code already did this.
   So a rung the descent ties to compute()'s own chain carries the step it is
   (descent) and the ladder that step belongs to (ladder), as data. The ties
   are the ones the descent already holds, read the way descentHeld does: a
   hyper complex by its family (fam) and the named super complex by its name
   (Psychopathy, the pair). When this was written Sociopathy's Predatory was
   the one fam row. As of 6 December (bf07757c) five rows carry one:
   Sociopathy (Predatory), Collapse, Unbending, Dysregulation and
   Dissociation, so six rungs of the ladder are tied with Psychopathy.
   traceDescentOf below reads the fam and pair fields at call time, so the
   code followed that change by itself; only this sentence had to. Read the
   tied set off DESCENT, not off this comment. Nothing is lit by depth, and
   nothing new is paired. Lucifer is a key here and is never printed: the
   word a person reads for him is the behaviour word compass.js carries.

   GERYON AND ASMODEUS ARE CHECKED AGAINST THE TWO-PIECE RULE AND NOT WIRED.
   That rule (SM9, ruled 30 October) is two hyper complexes paired, the one
   Psychopathy runs on (compute.js, SUP_W). Their nearest pairs are from
   reviews/shadow-figure-research-2026-10-30.md, section 3.3:
     Geryon    Grandiosity + Predatory, the same pair Psychopathy owns. The
               codex's way to tell the two apart (coherence that reads high on
               a heavily loaded field) is a measure the engine does not have,
               and a false Geryon on a coherent person costs more than a missed
               one. No home until that measure exists and is checked.
     Asmodeus  Dysregulation + Collapse, read off the seat and the line, and
               rated inferred, low, by the same research. A second reading of
               the figure would move it toward Predatory.
   Kept here as data so the next pass reads the result and does not redo the
   check. None of them is a node, an edge or a rule.

   THE PAIR ROUTE IS STILL UNWIRED; THE FETTER ROUTE IS WIRED, 11 December.
   The owner approved the figures' parentage as canon, and it landed at the
   fetter rung, not the pair: DESCENT's Fraud row (Geryon) carries layer 8
   and its Compulsive Craving row (Asmodeus) layers 2 and 7, held through
   r.inferno (engine/data/compass.js, descentHeld). held names the DESCENT
   row that carries each figure now; for Lucifer that is Shadow, the ninth
   circle's stop, while of names the ladder he is. The two piece check above
   is unchanged and, for Geryon, still unanswered (TASKS.md SM17), and the graph still carries no figure: a layer is
   not a rung of this chain, so traceDescentOf below still reads fam and
   pair only. */
var TRACE_SHADOW={
 Lucifer:{home:'ladder', of:'DESCENT', wired:true, held:'Shadow'},
 Geryon:{home:'pair', pair:['Grandiosity','Predatory'], wired:false, held:'Fraud',
  why:'the same pair Psychopathy already owns, and the engine has no measure to tell the two apart'},
 Asmodeus:{home:'pair', pair:['Dysregulation','Collapse'], wired:false, held:'Compulsive Craving',
  why:'the nearest pair is an inference rated low, and a second reading of the figure moves it'}};
function traceDescentOf(type,x){
 var D=typeof DESCENT!=='undefined'?DESCENT:[], hit=null;
 D.forEach(function(d){
  if(hit)return;
  if(type==='hyper_complex'&&d.fam&&!x.over&&d.fam===x.nm)hit=d;
  if(type==='super_complex'&&d.pair&&x.named===d.nm)hit=d;});
 return hit?{descent:hit.nm, ladder:'Lucifer'}:null;}
function traceChainAttrs(type,x){
 var a={w:typeof x.w==='number'&&isFinite(x.w)?Math.round(x.w*10)/10:null};
 var ds=traceDescentOf(type,x); if(ds){a.descent=ds.descent; a.ladder=ds.ladder;}
 if(type==='super_complex')return a;
 a.family=type==='hyper_complex'?x.nm:(typeof x.hcx==='string'?x.hcx:null);
 a.over=!!x.over;
 if(type==='saboteur')a.unnamed=!!x.unnamed;
 return a;}
/* and the named one: its weight the same way, that it is the named one, and
   whether the pairing by rank paired the same two. Never d or refer, the line
   and the referral the descent prints, for the reason above. */
function traceNamedAttrs(x){
 var a=traceChainAttrs(TRACE_NAMED.type,x);
 a.named=true; a.inSups=!!x.inSups;
 return a;}

/* ============================================================
   traceFromRecord(p, intents, reading)

   The whole graph for one record: what the record says, then the stored
   layer p.trace over it, then any intents handed in at read time. Same
   record, same graph, byte for byte, whatever profile the engine happens
   to have loaded.

   reading is optional, and is the reading read() made of this same record
   (THE READING HANDED IN, above). With one, the graph carries the chain,
   saboteur to super-complex, read off its four lists. Without one there is no
   chain, which is every caller written before 22 October, and their
   graphs hold what they held. Same record and same reading, same graph.

   intents here are for relationships a practice object's own fields
   already state, a protocol's own list of patterns, say. Those should be
   handed in on every read and never stored, for the same reason nothing
   else derivable is stored. Only what has no other home goes into
   p.trace through traceApply.

   Every derived node and edge goes through the same rule table as a
   stored one. A derived edge the table refused would be a defect in this
   file, so it is reported in refused rather than kept, and the gate holds
   refused empty on the worked record.
   ============================================================ */
/* Read-only consumer boundary: a stored historical support edge can
   outlive its story's verdict. Suppress exact declined address support
   in projections, never in sealed graph derivation or stored history.
   Distinct stories, protocol targets and other provenance remain distinct. */
function traceStorySupportReadEdges(g,p){
 var storyIds=traceStoryIds(p), storyEntries=(p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
 var sourceByStory=Object.create(null);
 storyIds.forEach(function(id,i){sourceByStory['story:'+id]=storyEntries[i]||null;});
 return g.edges.filter(function(e){
  if(e.edge!=='supports'||e.from.indexOf('story:')!==0||e.to.indexOf('pattern:')!==0)return true;
  var entry=sourceByStory[e.from], id=traceSplit(e.to).id;
  if(!entry||!/^[0-9]+$/.test(id)||!BY[+id])return true;
  return !storyDeclinedSeats(entry.verdicts)[B2K[BY[+id].b]];
 });
}

/* ============================================================
   THE RETURN CHECK, CQX item 3, 18 December. The build queue's words: "one
   week after a release, did it come back", fed to the graph as an outcome.

   WHAT IT READS. A release receipt (engine/capture.js) names its moment and
   its addresses and carries no words, and the entries the person wrote in
   the seven days after it. Each address is read through parseStoryEntry
   under the record's own soul, the reading the graph's story edges come
   from, so a return and a story edge can never disagree about where an
   entry landed. A seat the person said not me to on that entry is not a
   return, and a held entry (srcSafe) is read for nothing, the same two
   rules the story edges keep.

   FOUR ANSWERS, EACH A PERSON COULD CHECK BY READING THEIR OWN ENTRIES.
     came_back  an entry in the week reads at the address again. Known the
                moment that entry exists, before the week is out.
     quiet      the week is over, entries were written in it, and none of
                them reads at the address.
     pending    the week is not over and nothing has come back yet.
     unread     the week is over and nothing was written in it. Silence in
                a week nobody wrote in is not quiet, it is no evidence, and
                it is never counted as either.

   READ ONLY, and that is the whole contract. It writes nothing, not the
   record, not the receipts, not the field, and no quotient reads it: CQ and
   DQ move only on what moved them before. Receipts are handed in, never
   fetched, because they live in the bound store and not on the record
   (rcptOf), and this file does not reach for the store. Pure. */
var TRACE_RETURN_MS=7*86400000;
function traceReturnCheck(p,receipts,now){
 var out=[];
 if(!p||typeof p!=='object'||!Array.isArray(receipts))return out;
 var nowMs=(typeof now==='string')?Date.parse(now):NaN; if(isNaN(nowMs))nowMs=new Date().getTime();
 var rel=receipts.filter(function(r){
  return r&&typeof r==='object'&&typeof r.t==='string'&&!isNaN(Date.parse(r.t))&&!r.undone&&
   Array.isArray(r.addr)&&(typeof p.id!=='string'||r.pid===p.id);});
 if(!rel.length)return out;
 var ents=(p.story&&Array.isArray(p.story.entries))?p.story.entries:[], ids=traceStoryIds(p);
 var reads=traceWithSoul(p,function(){
  return ents.map(function(e){
   if(!e||typeof e.text!=='string'||typeof e.t!=='string'||isNaN(Date.parse(e.t))||srcSafe(e.text))return null;
   var at={}, dec=storyDeclinedSeats(e.verdicts);
   try{storyPlaced(parseStoryEntry(e)).forEach(function(x){
    if(x&&BY[x.node]&&!dec[B2K[BY[x.node].b]])at[x.node]=1;});}catch(err){return null;}
   return {ms:Date.parse(e.t), at:at};});});
 rel.forEach(function(r){
  var t0=Date.parse(r.t), due=t0+TRACE_RETURN_MS, end=Math.min(due,nowMs);
  var seen=reads.filter(function(x){return x&&x.ms>t0&&x.ms<=end;}).length;
  r.addr.forEach(function(a){
   if(!BY[a])return;
   var hits=[];
   reads.forEach(function(x,i){if(x&&x.ms>t0&&x.ms<=end&&x.at[a])hits.push(ids[i]);});
   out.push({rcpt:r.id, addr:a, t:r.t, due:new Date(due).toISOString(),
    state:hits.length?'came_back':(nowMs<due?'pending':(seen?'quiet':'unread')), at:hits, seen:seen});});});
 return out;}

/* o, CQX item 3: {receipts, now}, the return check's inputs. Handed in by a
   screen that draws a graph and never by the day's seal (dlySeal reads a
   graph with no reading and no receipts), so no stored day holds an outcome
   and TRACE_ALG keeps its number, the same reason it kept it for the chain. */
function traceFromRecord(p,intents,reading,o){
 var g=traceNew(); g.alg=TRACE_ALG; g.lex=LEX_VERSION;
 g.gaps=[]; g.stops=[]; g.refused=[]; g.restated=[]; g.unchecked={};
 var ix=traceIx(g);
 if(!p||typeof p!=='object'){g.gaps.push({kind:'no_record', why:'there is no record to read'}); return g;}
 var node=function(type,id,src,attrs){
  var r=traceNodeAdd(g,ix,type,id,src,attrs);
  if(!r.ok)g.refused.push({derived:true, node:traceKey(type,id), why:r.why});
  return r.ok?r.key:null;};
 var edge=function(from,e,to,src,attrs){
  var r=traceEdgeAdd(g,ix,from,e,to,src,{attrs:attrs, nocycle:true});
  if(!r.ok)g.refused.push({derived:true, edge:from+' '+e+' '+to, why:r.why});};

 /* THE PERSON'S OWN YES, read off the entry and never stored twice.

    The mirror card in onboarding (ui/onboard.js, F4) asks Yes or Not me at
    every address it shows and writes the answers onto the entry as ob.yes and
    ob.no, which the boundary already checks (vEntryOb in engine/schema.js).
    Nothing read them. So a person who pressed Yes at every address their
    story lit read back, on loopRead and every surface over it, as having
    confirmed nothing: measured 3 October, eight Yes answers, zero confirmed,
    eight unanswered. That is the one place on the record a person has said
    an inference is theirs, and the graph's word for that is user_confirmed.

    A Yes on an edge the reading made promotes it, and the edge keeps that it
    was inferred (TRACE_PROMOTE). A Yes on an address today's reading no
    longer reaches, because the lexicon moved since, is still the person's
    word about that story and that address, so it is held as user_confirmed
    with nothing it was before. A later Journal rejection or correction on
    the same entry suppresses that seat's support. The verdict stays on
    the story record.

    This is a change of derivation, so TRACE_ALG says so. */
 var yesOf=function(sk,e){
  var yes=(e&&e.ob&&Array.isArray(e.ob.yes))?e.ob.yes:[];
  var declined=storyDeclinedSeats(e&&e.verdicts);
  var at=(e&&typeof e.t==='string'&&!isNaN(new Date(e.t).getTime()))?e.t:undefined;
  yes.forEach(function(a){
   if(typeof a!=='number'||!BY[a]||declined[B2K[BY[a].b]])return;
   var pk=node('pattern',String(a),'known',tracePatternAttrs(String(a)));
   if(!pk)return;
   var r=traceEdgeAdd(g,ix,sk,'supports',pk,'user_confirmed',{at:at, nocycle:true,
    attrs:{derived:true, w:0, named:false, why:'the person answered Yes to this address for this story'}});
   if(!r.ok){g.refused.push({derived:true, edge:sk+' supports '+pk, why:r.why}); return;}
   r.edge.yes=true;});};

 /* THE STORIES, read under the record's own soul. Cached per profile
    (parseCacheFor, engine/sniff.js), since this function is called fresh on
    every draw of the character, stack and trace summary screens and every
    daily read, each of which used to re-parse every entry a person has
    ever written, every time. The cache key also carries this soul
    (parseCacheKey), since a placed answer's imprints land on whichever
    addresses the loaded soul's susceptibility picks; the same entry under
    a different soul is cached apart, never read back as this one's. */
 var ents=(p.story&&Array.isArray(p.story.entries))?p.story.entries:[];
 var sids=traceStoryIds(p), heldStories=Object.create(null), pcache=parseCacheFor(p), psoul=p&&p.soul;
 var reads=traceWithSoul(p,function(){
  return ents.map(function(e){
   if(!e||typeof e.text!=='string')return null;
   try{return srcSafe(e.text)?{held:true}:parseStoryEntryCached(e,pcache,psoul).imprints;}catch(err){return {err:(err&&err.message)||'error'};}});});
 ents.forEach(function(e,i){
  var id=sids[i];
  if(/^entry#/.test(id))g.gaps.push({kind:'undated', story:traceKey('story',id),
   why:'entry '+i+' has no readable time, so it is keyed by its position, which moves'});
  var sk=node('story',id,'known',{t:(e&&e.t)||null, lex:(e&&e.lex)||null,
   imprints:(e&&typeof e.imprints==='number')?e.imprints:null});
  if(!sk)return;
  /* THE READING IS TODAY'S. An entry read under another lexicon, or before
     the stamp existed, is re-read under this one, so its edges are what
     the sniffer says now and not what the person was shown then. Named,
     never hidden. */
  if(!e||e.lex!==LEX_VERSION)g.restated.push({story:sk, lex:(e&&e.lex)||null, now:LEX_VERSION});
  var im=reads[i];
  /* No reading, including an old mirror Yes, is promoted from a held entry.
     Keep the stop local to this read; never stamp the story with it. */
  if(im&&im.held){heldStories[sk]=true;return;}
  if(im===null){g.gaps.push({kind:'no_text', story:sk, why:'the entry carries no text to read'}); yesOf(sk,e); return;}
  if(im.err){g.gaps.push({kind:'unread', story:sk, why:'the sniffer could not read it: '+im.err}); yesOf(sk,e); return;}
  var by={}, order=[];
  im.forEach(function(x){
   if(x.node===null||x.node===undefined||!BY[x.node]){
    g.gaps.push({kind:'unplaced', story:sk, seat:x.band||null, fetter:x.fetter||null,
     why:'the reading seated charge at the '+(x.band||'unknown point')+' and named no address'});
    return;}
   var k=String(x.node);
   if(!by[k]){by[k]={amt:0, named:false}; order.push(k);}
   by[k].amt+=x.amt||0; if(!x.inferred)by[k].named=true;
   by[k].fetter=x.fetter||null;});
  /* THE SIGNAL → FETTER PATH.
     Story text is the raw source, not a fully structured waveform. Use the
     existing impression node as the derived signal-reading layer. Keep
     story→address supports unchanged for legacy consumers; the signal
     impression supports the parser-identified fetter separately. Both edges
     are derived with inferred provenance, never causation or metric writes.
     A STORY THE SNIFFER READ NOTHING IN HAS NO READING, SO IT HAS NO
     IMPRESSION. An impression is the reading of a story (TRACE_NEEDS), and
     one made for a reading that found nothing joined the story to the graph,
     so the drawer, which flags a story connected to nothing and never hides
     it (daily.js, dlyWhy), stopped seeing it. Red in tests/daily.js until
     this, and main, which has no signal path, never was. */
  var signalId='signal:'+id;
  var signal=im.length?node('impression',signalId,'inferred',{derived:true}):null;
  if(signal)edge(sk,'produces',signal,'inferred',{derived:true,
   why:'the story text was read as a signal impression; this is a derived interpretation, not a separate persisted waveform'});
  var fetters={};
  im.forEach(function(x){
   var f=x&&typeof x.fetter==='string'?x.fetter:null;
   if(f&&CHARGES.indexOf(f)>=0)fetters[f]=1;
  });
  Object.keys(fetters).sort().forEach(function(f){
   var fk=node('pattern','fetter:'+f,'known',tracePatternAttrs('fetter:'+f));
   if(signal&&fk)edge(signal,'supports',fk,'inferred',{derived:true,
    why:'the parser identified '+f+' as the limiting-belief pattern in this source; this is an interpretation, not causation'});
  });
  order.forEach(function(k){
   var pk=node('pattern',k,'known',tracePatternAttrs(k));
   if(!pk)return;
   var b=by[k];
   edge(sk,'supports',pk,'inferred',{derived:true, w:Math.round(b.amt*10)/10, named:b.named,
    why:b.named?'the words named '+b.fetter+' and the sniffer placed it here'
     :'the point was read and the address was chosen by the fallback, not by the words'});});
  yesOf(sk,e);});

 /* CANONICAL ADDRESS→FETTER MEMBERSHIP. NODES[].cf owns this mapping.
    It is a known classification edge, not a claim about the person's state. */
 W.forEach(function(n){
  if(!n||!n.cf||CHARGES.indexOf(n.cf)<0)return;
  var ak=node('pattern',String(n.i),'known',tracePatternAttrs(String(n.i)));
  var fk=node('pattern','fetter:'+n.cf,'known',tracePatternAttrs('fetter:'+n.cf));
  if(ak&&fk)edge(ak,'associated_with',fk,'known',{derived:true,
   why:'canonical NODES[].cf membership; association does not imply causation'});
 });
 /* THE LINES OPENED. One node per address and channel, which is
    meterKey's own form with no line. */
 var groups={}, gorder=[];
 ((p.meter&&Array.isArray(p.meter.unique))?p.meter.unique:[]).forEach(function(mk){
  var parts=String(mk).split(':');
  if(parts.length<2||!/^[0-9]+$/.test(parts[0])||!BY[+parts[0]]||!parts[1]){
   g.gaps.push({kind:'unreadable_key', key:String(mk), why:'the key names no address and channel'}); return;}
  var gk=meterKey(+parts[0],parts[1]);
  if(!groups[gk]){groups[gk]={node:parts[0], chan:parts[1], lines:0}; gorder.push(gk);}
  groups[gk].lines++;});
 gorder.forEach(function(gk){
  var gr=groups[gk], type=TRACE_TRUTH.test(gr.chan)?'reframe':'release';
  var rk=node(type,gk,'known',{address:+gr.node, chan:gr.chan, lines:gr.lines});
  var pk=node('pattern',gr.node,'known',tracePatternAttrs(gr.node));
  if(rk&&pk)edge(rk,'addresses',pk,'observed',{derived:true, w:gr.lines,
   why:gr.lines+' line'+(gr.lines===1?'':'s')+' opened at this address down this channel'});});

 /* THE RETURNS, only when the receipts are handed in. A decided return is
    an outcome that measures its address; a pending one is nothing yet, and
    an unread week is a gap, named, because "we could not tell" is a fact
    about the record and not an outcome. Inferred, not observed: whether an
    entry landed at an address is the sniffer's reading of it. */
 if(o&&typeof o==='object'&&!Array.isArray(o)&&Array.isArray(o.receipts))
  traceReturnCheck(p,o.receipts,o.now).forEach(function(x){
   if(x.state==='pending')return;
   if(x.state==='unread'){g.gaps.push({kind:'return_unread', rcpt:x.rcpt, addr:x.addr,
    why:'nothing was written in the week after this release, so whether it came back cannot be read'}); return;}
   var ok=node('outcome','return:'+x.rcpt+':'+x.addr,'inferred',
    {state:x.state, rcpt:x.rcpt, address:x.addr, t:x.t, due:x.due, at:x.at.slice()});
   var pk=node('pattern',String(x.addr),'known',tracePatternAttrs(String(x.addr)));
   if(ok&&pk)edge(ok,'measures',pk,'inferred',{derived:true,
    why:x.state==='came_back'?'an entry in the week after the release reads at this address again'
     :'entries were written in the week after the release and none reads at this address'});});

 /* THE SAVED RITUALS. Planned is not done, and done is not change. */
 var rits=Array.isArray(p.rituals)?p.rituals:[];
 var rids=traceRitualIds(p);
 rits.forEach(function(x,i){
  if(!x||typeof x!=='object')return;
  var id=rids[i];
  if(/^entry#/.test(id))g.gaps.push({kind:'undated', ritual:traceKey('ritual',id),
   why:'ritual '+i+' has no readable time, so it is keyed by its position, which moves'});
  var rk=node('ritual',id,'known',{t:x.t||null, band:x.band||'', track:x.track||'',
   steps:Array.isArray(x.steps)?x.steps.slice():[], min:typeof x.min==='number'?x.min:0});
  if(!rk||x.done===false)return;
  var older=x.done===undefined;
  var src=older?'inferred':'observed';
  var ek=node('practice_event',id,src,{at:typeof x.done==='string'?x.done:null});
  if(ek)edge(rk,'produces',ek,src,{derived:true,
   why:older?'saved before planned and practiced were split; ledgerRead counts it practiced and nothing recorded it'
    :'marked done'});});

 /* THE CHAIN, read off the reading handed in, and only then. A reading
    that is not this record's is the caller's to fix and is refused whole,
    by name. Past that, each rung is made lowest first, so every part a
    rung counts is already a node: the addresses are, from the membership
    above, and each rung is made before the one it is a part of. One edge
    per part, however often it is listed. A refusal past that point is a
    defect in this file and is reported, never dropped, the same as every
    other derived edge. */
 if(reading!==undefined&&reading!==null){
  var rw=traceReadingWhy(p,reading);
  if(rw)g.refused.push({reading:true, why:rw});
  else{
   TRACE_CHAIN_OF.forEach(function(row,i){
    reading[row.list].forEach(function(x){
     var ck=node(row.type,x.nm,'inferred',traceChainAttrs(row.type,x));
     if(!ck)return;
     var seen={};
     x.parts.forEach(function(q){
      var from=i===0?node('pattern',traceId(q.i),'known',tracePatternAttrs(traceId(q.i)))
       :traceKey(TRACE_CHAIN_OF[i-1].type,q.nm);
      if(from===null||seen[from])return;
      seen[from]=1;
      edge(from,'supports',ck,'inferred',{derived:true, why:row.why});});});});
   /* the named super complex last, once the hyper complexes it counts are
      nodes, by the same rule table and with the same refusal on a miss */
   var nx=reading[TRACE_NAMED.list];
   if(nx){
    var nk=node(TRACE_NAMED.type,nx.named,'inferred',traceNamedAttrs(nx));
    if(nk)nx.parts.forEach(function(q){
     edge(traceKey(TRACE_NAMED.part,q.nm),'supports',nk,'inferred',{derived:true, why:TRACE_NAMED.why});});}
   /* and the rungs above it, once every super complex is a node */
   traceAboveRead(p,reading,g,ix,node,edge);}}
 /* every derived node so far is the record's own */
 g.nodes.forEach(function(n){n.derived=true;});

 /* THE STORED LAYER over it. A stored node the record already derived
    keeps the derived one. A stored story the record no longer holds is
    kept and marked dangling. A stored release nothing has run yet targets
    its address, known from its own key, and does not address it. A stored
    rung of the chain, or a stored edge to one, is refused by name, checked
    before the derived graph is consulted, so one that matches what the
    reading derived is refused too rather than quietly passed over. This is
    the boundary for a record that never went through validateTrace. */
 var s=p.trace;
 if(s!==undefined&&s!==null){
  if(!traceIsGraph(s))g.refused.push({stored:true, why:'p.trace is not a graph'});
  else{
   s.nodes.forEach(function(n){
    if(!n||typeof n!=='object'){g.refused.push({stored:true, why:'a stored node is not an object'}); return;}
    var sid=traceId(n.id), k=sid===null?null:traceKey(n.type,sid);
    var cw=traceChainWhy(n.type); if(cw){g.refused.push({stored:true, node:k, why:cw}); return;}
    if(k!==null&&ix.node[k])return;
    var attrs=n.type==='pattern'?tracePatternAttrs(sid):{};
    if(n.type==='story')attrs={dangling:true, why:'no entry on this record is keyed '+sid};
    if(n.type==='release'||n.type==='reframe')attrs={lines:0};
    var r=traceNodeAdd(g,ix,n.type,n.id,n.src,attrs,n.was);
    if(!r.ok){g.refused.push({stored:true, node:k, why:r.why}); return;}
    if(n.type==='release'||n.type==='reframe'){
     var ak=traceKey('pattern',sid.split(':')[0]);
     if(!ix.node[ak])traceNodeAdd(g,ix,'pattern',sid.split(':')[0],'known',tracePatternAttrs(sid.split(':')[0]));
     edge(r.key,'targets',ak,'known',{derived:true, why:'the key names this address; no line has run here'});}});
   s.edges.forEach(function(e){
    if(!e||typeof e!=='object'){g.refused.push({stored:true, why:'a stored edge is not an object'}); return;}
    var cw=traceChainKeyWhy(e.from)||traceChainKeyWhy(e.to);
    if(cw){g.refused.push({stored:true, edge:e.from+' '+e.edge+' '+e.to, why:cw}); return;}
    if(heldStories[e.from]&&(e.edge==='supports'||e.edge==='produces')){
     g.refused.push({stored:true,edge:e.from+' '+e.edge+' '+e.to,why:'story has no current evidence reading'});return;}
    var r=traceEdgeAdd(g,ix,e.from,e.edge,e.to,e.src,{at:e.at, was:e.was});
    if(!r.ok)g.refused.push({stored:true, edge:e.from+' '+e.edge+' '+e.to, why:r.why});});}}

 /* THE READ TIME INTENTS */
 if(intents!==undefined&&intents!==null){
  var res={added:0, promoted:0, held:0, refused:[]};
  if(!Array.isArray(intents))g.refused.push({intent:intents, why:'intents is not a list'});
  else traceApplyIx(g,ix,intents.filter(function(it){
   if(it&&it.from&&it.from.type==='story'&&typeof it.from.id==='string'&&
    heldStories[traceKey('story',it.from.id)]&&(it.edge==='supports'||it.edge==='produces')){
    g.refused.push({intent:it,why:'story has no current evidence reading'});return false;}
   return true;}),undefined,res);
  res.refused.forEach(function(r){g.refused.push(r);});}

 /* WHAT THE RECORD CANNOT ANSWER FOR, counted */
 g.nodes.forEach(function(n){
  if(n.derived||TRACE_RESOLVED.indexOf(n.type)>=0)return;
  g.unchecked[n.type]=(g.unchecked[n.type]||0)+1;});

 /* one order, so one record is one graph */
 g.nodes.sort(function(a,b){
  var x=traceKey(a.type,a.id), y=traceKey(b.type,b.id); return x<y?-1:x>y?1:0;});
 g.edges.sort(function(a,b){
  var x=a.from+'|'+a.edge+'|'+a.to+'|'+a.src, y=b.from+'|'+b.edge+'|'+b.to+'|'+b.src;
  return x<y?-1:x>y?1:0;});
 return g;}
