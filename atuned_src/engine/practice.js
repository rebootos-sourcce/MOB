
/* ============================================================
   PRACTICE. The P0 domain of the Practice TDD
   (ATUNED-practice-ritual-accountability-trace-graph-TDD.md, section
   41): Goal, BehaviorObjective, Protocol, ProtocolStep, Ritual,
   PracticeEvent, Evidence and Outcome, their state machines, the event
   log that is their audit trail, versioning, provenance, and the
   persistence of all of it on the record the boundary already guards.

   HOST FREE. Nothing here touches a document, a store or a network. The
   host binds storage and the host draws. Every write goes through one
   pure door, practiceDo, which takes a practice object and returns a new
   one, so a refused write leaves the old object exactly as it was and the
   caller has nothing to put back.

   WHAT IS STORED AND WHAT IS DERIVED, said once. Stored: the eight kinds
   of object and the log. Derived and never stored: whether a protocol
   version is superseded (a higher version exists), the stage after a
   practice event's status (verified, evidence, outcome), the miss run and
   whether it has reached the threshold, the effect and affect reads, and
   the trace intents. A stored derived value is how two truths appear.

   WHAT IS NOT HERE. No UI. No server. No graph: practiceTraceIntents
   returns plain intents and the graph consumes them. No goal
   decomposition and no other P1 intelligence. And no copy of the release
   engine: a release protocol plans through meterPlan and meterRerunPlan
   and verifies against meter.unique, which stay authoritative (TDD
   section 8, rule 8).

   THE OLD RITUAL RECORD IS NOT TOUCHED. p.rituals is the day log the
   Ritual tab, the ladder and the avatar's cycles all read, and the plans
   live beside the record under atuned-ritual-active. practiceFromLegacy
   below states and tests how both map into these objects, and it is NOT
   run on load: running it now would write a second copy of every day
   while the Ritual tab keeps writing the first, which is two truths. The
   cutover is the UI build's, when one writer replaces the other. See
   PRACTICE-AUDIT.md.

   THE PLANS ARE ON THE RECORD NOW, practice schema 2, 21 November. The
   paragraph above said they lived beside the record under
   atuned-ritual-active, and that stopped being true here: see
   practicePlansCheck below for what moved and why.
   ============================================================ */
/* 2 is the plans and the schedule rows, 21 November. A 1 still loads and
   reads as a record with neither, which is what a 1 is. */
var PRACTICE_SCHEMA_V=2;

/* ---------------- the enums, exactly as the TDD writes them ---------------- */
/* section 26. Never collapsed: a value moves only by a named action. */
var PR_SRC=['known','inferred','proposed','user_confirmed','observed'];
/* sections 4 and 5. One list for both, because the TDD writes the same
   four for both and two copies of one list are two lists that drift. */
var PR_LIFE=['active','paused','completed','abandoned'];
var PR_CLASS=['release','behavior','integrity','communication','body','attention',
 'relationship','goal','presence','custom'];
var PR_STEP=['release','reframe','affirmation','behavior','timer','observation',
 'real_world_action','verification'];
var PR_EV_ST=['scheduled','available','started','partial','completed','skipped','missed','interrupted'];
var PR_EVID_SOURCE=['user','system','observation','behavioral_event','outcome'];
var PR_EVID_TYPE=['internal','behavioral','contextual','outcome','negative'];
var PR_OUT_ST=['improved','unchanged','worsened','unclear'];
/* section 24 */
var PR_MISS=['wrong_time','too_long','too_difficult','unclear_purpose','low_relevance',
 'environment','forgot','resistance','goal_changed','protocol_mismatch','unknown'];
var PR_ADAPT=['shorten','reschedule','change_condition','change_protocol','reduce_difficulty',
 'increase_difficulty','pause','replace','investigate_pattern'];
/* section 30, the whole vocabulary, in its order */
var PR_EVENTS=['GOAL_CREATED','GOAL_UPDATED','GOAL_PAUSED','GOAL_COMPLETED','GOAL_ABANDONED',
 'BEHAVIOR_DEFINED','BEHAVIOR_UPDATED',
 'PROTOCOL_GENERATED','PROTOCOL_ACCEPTED','PROTOCOL_REJECTED','PROTOCOL_MODIFIED',
 'PROTOCOL_VERSIONED','PROTOCOL_ADAPTED','PROTOCOL_ADVANCED','PROTOCOL_DEESCALATED',
 'RITUAL_CREATED','RITUAL_STARTED','RITUAL_PAUSED','RITUAL_COMPLETED','RITUAL_SKIPPED',
 'RITUAL_MISSED','RITUAL_RESCHEDULED',
 'PRACTICE_STARTED','PRACTICE_PARTIAL','PRACTICE_COMPLETED','PRACTICE_INTERRUPTED',
 'EVIDENCE_RECORDED','OUTCOME_RECORDED','PATTERN_LINKED','PATTERN_UNLINKED','CONTEXT_TRANSFERRED'];
/* sections 16 and 17, the graph's vocabulary, for the intents */
var PR_NODE=['story','impression','pattern','goal','behavior','protocol','ritual','practice_event',
 'observation','evidence','outcome','context','somatic_state','reframe','release'];
var PR_EDGE=['causes','associated_with','supports','contradicts','obstructs','reinforces','targets',
 'addresses','requires','implements','executes','produces','measures','occurs_in','replaces',
 'precedes','follows','generalizes_to','transfers_to'];

/* ---------------- what the TDD left open, decided here and named ----------------
   PR_PROTO_ST. The TDD gives a protocol GENERATED, ACCEPTED and REJECTED
   events and no status field. A version's status is one of three and is
   set once, from proposed. Superseded is not on the list because it is
   derived: a version is superseded when a higher one exists.
   PR_DIM. Section 13 asks for effect and affect measured separately and
   gives Evidence no field to say which. Every piece of evidence says.
   PR_CADENCE and PR_DAYS. Section 9 writes cadence as a bare string. A
   closed set is the boundary's posture, so it is the shapes the Ritual
   builder can already say plus the two section 25 of the V3 document and
   section 33 here name. */
var PR_PROTO_ST=['proposed','accepted','rejected'];
var PR_DIM=['effect','affect'];
var PR_CADENCE=['daily','selected_days','every_other_day','trigger'];
var PR_DAYS=['mon','tue','wed','thu','fri','sat','sun'];
/* "Practice missed 3 times", section 24's own example. A threshold and not
   a verdict: reaching it opens an investigation, nothing else. */
var PR_MISS_AT=3;
/* WHAT A PRACTICE OBJECT MAY NEVER CARRY, refused by name on every one of
   the eight. user_id is the TDD's own field and it is refused: a practice
   object belongs to the record that holds it, and an account id written on
   it would join the record to the account, which the privacy ruling
   forbids. The rest are the plan's refusals and the top level's, because a
   payment field or a session has no business in a practice. */
var PR_NEVER=['user_id','customer','customer_id','subscription','subscription_id','email',
 'key','secret','token','session','password','card','payment','stripe'];

/* ---------------- the state machines ----------------
   THE PRACTICE EVENT, section 25, as a table and nothing else. available
   is the clock opening a scheduled practice. interrupted goes back to
   started, which is section 37's Continue and Restart, or closes as
   partial. The four end states go nowhere: a record a person can rewrite
   at will is not a record.
   VERIFIED, EVIDENCE, OUTCOME and ADAPTATION are in the diagram and not in
   the status enum, so they are stages read off what is linked to the event
   (practiceStage), never stored as a status. */
var PR_FLOW={scheduled:['available','skipped','missed'],
 available:['started','skipped','missed'],
 started:['interrupted','partial','completed'],
 interrupted:['started','partial'],
 partial:[], completed:[], skipped:[], missed:[]};
/* the event each move emits. Section 30 has no entry for a practice made
   available, so that move emits nothing: it is the clock and not a person
   or the system deciding anything. */
var PR_EV_EMIT={available:null, started:'PRACTICE_STARTED', partial:'PRACTICE_PARTIAL',
 completed:'PRACTICE_COMPLETED', interrupted:'PRACTICE_INTERRUPTED',
 skipped:'RITUAL_SKIPPED', missed:'RITUAL_MISSED'};
/* a goal and a behavior objective. Paused comes back to active; completed
   and abandoned are where it ends. Nothing is deleted: abandoned is the
   TDD's own way out, and a person's history is not ours to remove. */
var PR_LIFE_FLOW={active:['paused','completed','abandoned'],
 paused:['active','completed','abandoned'], completed:[], abandoned:[]};
/* resuming has no event of its own in section 30, so it is an update */
var PR_GOAL_EMIT={active:'GOAL_UPDATED', paused:'GOAL_PAUSED',
 completed:'GOAL_COMPLETED', abandoned:'GOAL_ABANDONED'};
var PR_REVISE_EMIT={modify:'PROTOCOL_MODIFIED', adapt:'PROTOCOL_ADAPTED',
 advance:'PROTOCOL_ADVANCED', deescalate:'PROTOCOL_DEESCALATED'};
/* what each classification of a miss proposes. Every proposal is proposed
   and the person decides (section 24). None of the eleven reads the miss as
   a lack of motivation, and no classification can say so (rule 12). */
var PR_MISS_PROPOSE={
 wrong_time:['reschedule'], too_long:['shorten','reduce_difficulty'],
 too_difficult:['reduce_difficulty','shorten'], unclear_purpose:['investigate_pattern','change_protocol'],
 low_relevance:['change_protocol','replace','investigate_pattern'],
 environment:['change_condition','reschedule'], forgot:['reschedule','change_condition'],
 resistance:['investigate_pattern','reduce_difficulty'], goal_changed:['pause','replace'],
 protocol_mismatch:['change_protocol','replace'], unknown:['investigate_pattern']};
var PR_MOTIVE=['motivation','lazy','laziness','discipline','willpower','weak','weakness','unmotivated'];
/* the metric a system writes when it records only that a practice ran.
   It is evidence the practice happened and never evidence of change. */
var PR_COMPLETION='completion';
/* WHAT CHANGED, ASKED AFTER A RELEASE. The System Congruency TDD, section
   15, and CONGRUENCY-AUDIT.md's next task: after the release has written, the
   person is asked what changed, and the answer is evidence on this list, one
   record per address the run worked, through evidence_record and nothing
   else. There is no second ledger.

   THE FIVE ANSWERS are the TDD's own minimum, in its order, as keys:
   I feel different, I see it differently, something moved, nothing changed,
   not sure. The record holds those five and nothing else, and anything else
   is refused by name at the boundary (prCross below), never read as the
   nearest one.

   SKIP RECORDS NOTHING, and neither does leaving the card unanswered. The
   audit's scope says so in as many words ("a way past it that records
   nothing"), and the reason is the systems seat's: a stored "skipped" is a
   record of a non act, written at every address, and it is derivable
   anyway, since the release itself is on the meter and an unanswered one is
   a release with no answer beside it. Storing it also made a pattern
   appear in Your patterns off nothing the person said. A first cut stored a
   sixth value; it was taken out before it reached the dev branch, so no
   record anywhere carries it, and the boundary refuses it by name. Not sure
   is still kept exactly as cleanly as Something moved: it is an answer.

   A VERIFICATION NEVER BECOMES AN EDGE. practiceTraceIntents turns evidence
   with a pattern_id into "evidence supports pattern", and TRACE_RULE has no
   neutral row. "Nothing changed" written that way would be the graph
   inventing support for a pattern the person just said did not move, which
   the TDD forbids (section 16, and the Sweep's rule 4). So evidence on this
   metric emits no evidence edge in either direction, and loopRead counts it
   off the record directly, as what the person said. A neutral relation in
   the rule table is the larger change and is the owner's.

   Every value is self report about how it felt afterwards, so the dimension
   is affect, never effect: prClaimErr already refuses an outcome claiming
   change on affect alone, which is the TDD's "completion does not equal
   change" held from the other side. */
var RV_METRIC='release_verification';
/* HEAVIER IS THE SIXTH ANSWER, 5 December, the Release flagship handoff of 3
   December (its R09, the plan's R2.9: "accept worse, same, lighter, unsure").
   The five offered nothing for a release that left a person heavier than it
   found them, so the only honest tap was Nothing changed, which is false, or
   Not sure, which is not what they meant. Worse is said as Heavier, the
   product's own word for weight the person feels (the Heavy mark). Same and
   lighter are already Nothing changed and Something moved, and unsure is Not
   sure, so one answer is added and none is renamed. Sits beside Nothing
   changed so the question reads from moved, to still, to heavier, to unsure.
   An older build refuses a record holding it by name at this same boundary
   ("is not a release verification"), which is honest and loses nothing, so
   PRACTICE_SCHEMA_V does not move: the plan asked for the bump only if that
   check needed it. */
var RV_ANSWERS=['feel_different','see_differently','something_moved','nothing_changed','heavier','not_sure'];
/* the words each answer is shown in, one table, read by the question on the
   release card and by Your patterns, so the two never word one answer twice.
   The five are the TDD's minimum responses; "I'm not sure" is cut to the
   product's own Not sure, the wording onboarding already uses for the same
   tap. */
var RV_SAY={feel_different:'I feel different', see_differently:'I see it differently',
 something_moved:'Something moved', nothing_changed:'Nothing changed', heavier:'Heavier', not_sure:'Not sure'};
function prIsVerify(e){return !!(e&&e.metric===RV_METRIC);}
/* THE SAME QUESTION, ANSWERED ALOUD, 5 December, the Release flagship handoff
   of 3 December (plan R4.4, "a closed-vocabulary parser maps the answer onto
   the six RV answers"). At the end of a five minute rest with the eyes shut,
   the buttons are the one way to answer and they need the eyes open, so the
   question was never answered in the state it asks about. The spoken check
   (relAskSpeak, ui/release.js) hears one reply and this maps it.

   CLOSED, AND THE WHOLE REPLY. A reply is one of these phrases and nothing
   else, so "I don't feel any different" is not read as feel_different, and
   anything not here is no answer at all: the buttons stay, and nothing is
   guessed onto the record. The handoff's own words are here as well as the
   card's: worse is Heavier, the same and no change are Nothing changed,
   lighter is Something moved, unsure is Not sure, so a person can answer in
   the words they would use without reading the buttons first. Skip is heard
   and writes nothing, as the Skip button does. */
var RV_HEAR={
 feel_different:['i feel different','feel different','different'],
 see_differently:['i see it differently','see it differently','differently'],
 something_moved:['something moved','it moved','moved','lighter','lighter now'],
 nothing_changed:['nothing changed','nothing','the same','same','no change'],
 heavier:['heavier','worse'],
 not_sure:['not sure','i m not sure','unsure','i don t know','don t know']};
var RV_HEAR_SKIP=['skip'];
/* one reply heard, as an answer, a skip or a refusal, never a guess. The same
   floor and the same normaliser as every other spoken command in a release
   (RELHIT_VOICE_FLOOR, rhHeardNorm, engine/relhit.js), read at call time, so
   load order between the two files does not matter.
     {ok:true, answer}            one of RV_ANSWERS
     {ok:true, skip:true}         skip, which writes nothing
     {ok:false, kind, say}        silent, unknown or unsure; say is one plain
                                  sentence for the screen, and carries none of
                                  the heard words */
function rvHear(heard,conf){
 if(typeof heard!=='string'||!heard.replace(/\s+/g,''))return {ok:false, kind:'silent', say:''};
 if(heard.length>RELHIT_VOICE_RAW_MAX)return {ok:false, kind:'unknown', say:'That was not one of the answers, so nothing was kept. Use the buttons.'};
 var raw=rhHeardNorm(heard), k=null;
 if(RV_HEAR_SKIP.indexOf(raw)>=0)k='skip';
 else RV_ANSWERS.forEach(function(a){if(!k&&(RV_HEAR[a]||[]).indexOf(raw)>=0)k=a;});
 if(!k)return {ok:false, kind:'unknown', say:'That was not one of the answers, so nothing was kept. Use the buttons.'};
 if(typeof conf!=='number'||!(conf>=RELHIT_VOICE_FLOOR))
  return {ok:false, kind:'unsure', say:'That was not heard clearly enough, so nothing was kept. Use the buttons.'};
 return k==='skip'?{ok:true, skip:true}:{ok:true, answer:k};}

/* ---------------- caps, refused above and never truncated ---------------- */
var PR_CAP={goals:200, behavior_objectives:1000, protocols:2000, protocol_steps:10000,
 rituals:500, practice_events:20000, evidence:20000, outcomes:5000, log:100000};
var PR_STRS_MAX=50, PR_STR_SHORT=120;

/* ============================================================
   THE SHAPES. A small field language so the eight specs read as tables:
   t is the kind, req refuses a missing field, nul allows null, max bounds a
   string or a list. A missing field that is not required is filled from
   its blank. Everything else is refused by name with the path to it.
   ============================================================ */
var PR_ID_RE=/^[A-Za-z0-9_.:-]{1,64}$/;
var PR_S={str:function(max){return {t:'str',max:max};},
 nstr:function(max){return {t:'str',max:max,nul:1};},
 strs:{t:'list',max:PR_STRS_MAX,of:{t:'str',max:PR_STR_SHORT}},
 ndate:{t:'date',nul:1}, date:{t:'date',req:1},
 nnum:function(lo,hi){return {t:'num',lo:lo,hi:hi,nul:1};}};
var PR_QV={t:'obj',keys:{value:PR_S.nnum(-1e9,1e9),unit:PR_S.nstr(40)}};
var PR_COND3={t:'obj',keys:{when:PR_S.strs,where:PR_S.strs,with_whom:PR_S.strs}};
var PR_SN={t:'sn',nul:1};
var PR_META={
 id:{t:'id',req:1},
 src:{t:'enum',of:PR_SRC,req:1},
 schema_version:{t:'num',int:1,lo:1,hi:PRACTICE_SCHEMA_V,req:1},
 generated_by:{t:'obj',keys:{system:PR_S.nstr(80),model_version:PR_S.nstr(80),timestamp:PR_S.ndate}},
 approved_by:{t:'obj',keys:{user:{t:'bool'},at:PR_S.ndate}},
 contract_version:PR_S.nstr(40), algorithm_version:PR_S.nstr(40)};
function prSpec(own){var o={}; Object.keys(PR_META).forEach(function(k){o[k]=PR_META[k];});
 Object.keys(own).forEach(function(k){o[k]=own[k];}); return o;}
var PR_SPEC={
 goals:prSpec({
  title:{t:'str',max:200,min:1,req:1}, description:PR_S.str(2000),
  status:{t:'enum',of:PR_LIFE,req:1},
  desired_outcome:{t:'obj',keys:{description:PR_S.str(2000),measurable:{t:'bool'},
   target_value:PR_S.nnum(-1e9,1e9),target_unit:PR_S.nstr(40)}},
  conditions:{t:'obj',keys:{contexts:PR_S.strs,environments:PR_S.strs,people:PR_S.strs,
   triggers:PR_S.strs,time_windows:PR_S.strs}},
  start_at:PR_S.date, target_at:PR_S.ndate, created_at:PR_S.date, updated_at:PR_S.date}),
 behavior_objectives:prSpec({
  goal_id:{t:'id',req:1}, behavior:{t:'str',max:200,min:1,req:1}, description:PR_S.str(2000),
  frequency:PR_QV, duration:PR_QV, quantity:PR_QV, conditions:PR_COND3,
  quality_dimensions:{t:'obj',keys:{awareness:{t:'bool'},presence:{t:'bool'},
   integrity:{t:'bool'},consistency:{t:'bool'}}},
  priority:{t:'num',lo:0,hi:1e6,req:1}, status:{t:'enum',of:PR_LIFE,req:1},
  created_at:PR_S.date, updated_at:PR_S.date}),
 protocols:prSpec({
  version:{t:'num',int:1,lo:1,hi:10000,req:1}, class:{t:'enum',of:PR_CLASS,req:1},
  status:{t:'enum',of:PR_PROTO_ST,req:1}, objective_id:{t:'id',nul:1},
  target_patterns:{t:'obj',keys:{pattern_ids:{t:'list',max:PR_STRS_MAX,of:{t:'pat'}}}},
  steps:{t:'obj',keys:{step_ids:{t:'list',max:PR_STRS_MAX,of:{t:'id'}}}},
  conditions:PR_COND3,
  schedule:{t:'obj',keys:{cadence:PR_S.nstr(40),duration:PR_S.nstr(40)}},
  progression:{t:'obj',keys:{enabled:{t:'bool'},progression_id:{t:'id',nul:1}}},
  verification:{t:'obj',keys:{required:{t:'bool'},verification_type:PR_S.str(60)}},
  evidence_requirements:{t:'obj',keys:{evidence_types:{t:'list',max:PR_EVID_TYPE.length,uniq:1,
   of:{t:'enum',of:PR_EVID_TYPE}}}},
  adaptation_rules:{t:'obj',keys:{rule_ids:{t:'list',max:PR_STRS_MAX,of:{t:'id'}}}},
  /* WHEN IT WAS READ ACROSS FROM THE BROWSER, AVF-10, 5 December. The kept
     affirmations lived under their own browser key and are moved onto the
     record once, as a protocol of affirmation steps (affKeptWrite, engine/
     affirmgen.js). Additive and optional: every protocol before this has
     none and is filled with null, and a protocol built on the record from
     the start has none either. Kept on the version that did the move, so the
     record itself says the move happened and it is never done twice. */
  moved_at:PR_S.ndate,
  created_at:PR_S.date, updated_at:PR_S.date}),
 /* practice is the one field added to a step: the key of a row in the
    practice library a behavior step asks for, so Box Breathing is the
    library's and is not written out again here. */
 protocol_steps:prSpec({
  protocol_id:{t:'id',req:1}, sequence:{t:'num',int:1,lo:1,hi:1000,req:1},
  type:{t:'enum',of:PR_STEP,req:1}, instruction:PR_S.str(500),
  duration:PR_QV, quantity:PR_QV, condition:PR_S.nstr(500),
  completion_rule:PR_S.nstr(500), evidence_rule:PR_S.nstr(500),
  practice:{t:'prac',nul:1}}),
 /* tags are the seven seats and nothing else: TG4 ruled a closed field
    validated against a table, never free text, and the Ritual tab already
    keeps them that way. The TDD writes string[]; the ruling wins. */
 rituals:prSpec({
  protocol_id:{t:'id',req:1}, title:{t:'str',max:200,min:1,req:1},
  cadence:{t:'obj',keys:{type:{t:'enum',of:PR_CADENCE,req:1}}},
  days:{t:'list',max:7,uniq:1,of:{t:'enum',of:PR_DAYS}},
  start_at:PR_S.ndate, end_at:PR_S.ndate,
  timer:{t:'obj',keys:{enabled:{t:'bool'},duration_seconds:PR_S.nnum(1,86400)}},
  active:{t:'bool',req:1}, order:{t:'num',int:1,lo:0,hi:100000},
  tags:{t:'list',max:7,uniq:1,of:{t:'seat'}},
  created_at:PR_S.date, updated_at:PR_S.date}),
 /* protocol_version is section 27's: the version that ran, kept for ever. */
 practice_events:prSpec({
  ritual_id:{t:'id',req:1}, protocol_id:{t:'id',req:1},
  protocol_version:{t:'num',int:1,lo:1,hi:10000,req:1},
  scheduled_at:PR_S.date, started_at:PR_S.ndate, completed_at:PR_S.ndate,
  status:{t:'enum',of:PR_EV_ST,req:1},
  execution:{t:'obj',keys:{duration_seconds:PR_S.nnum(0,604800),
   steps_completed:{t:'num',int:1,lo:0,hi:1000},steps_expected:{t:'num',int:1,lo:0,hi:1000}}},
  quality:{t:'obj',keys:{awareness:PR_S.nnum(0,10),presence:PR_S.nnum(0,10),
   integrity:PR_S.nnum(0,10),effort:PR_S.nnum(0,10),self_reported_quality:PR_S.nnum(0,10)}},
  evidence_ids:{t:'list',max:500,of:{t:'id'}}, outcome_id:{t:'id',nul:1},
  created_at:PR_S.date, updated_at:PR_S.date}),
 evidence:prSpec({
  source:{t:'enum',of:PR_EVID_SOURCE,req:1}, type:{t:'enum',of:PR_EVID_TYPE,req:1},
  dimension:{t:'enum',of:PR_DIM,req:1}, timestamp:PR_S.date,
  context:PR_S.nstr(500), pattern_id:{t:'pat',nul:1},
  protocol_id:{t:'id',nul:1}, ritual_id:{t:'id',nul:1}, goal_id:{t:'id',nul:1},
  metric:PR_S.nstr(80), value:PR_SN, unit:PR_S.nstr(40),
  before:PR_SN, after:PR_SN, later:PR_SN,
  confidence:PR_S.nnum(0,1), notes:PR_S.nstr(2000),
  /* THE STORY ENTRY IT FOLLOWS, by the entry's own identity, its t. Additive
     and optional: an older record has none and is filled with null, and a
     release with no story behind it (Imprints, a drill, the ritual) has
     none either. A typed field and not a convention inside context, because
     a link written into a free string cannot be checked and is a second
     name for one thing. Not cross checked against story.entries: evidence
     is history and outlives the entry it points at. */
  story_t:PR_S.ndate,
  /* THE SESSION A RELEASE VERIFICATION ANSWERS, 5 December (plan R2.9). The
     answer used to be copied onto every address the run worked, one record
     each, so a run over six addresses read as six separate verdicts about
     six places the person never singled out. A run's answer is now one
     record about the run: session_id is the run's own id, the one the hit
     log keys it by, and addrs the addresses it worked, with pattern_id null.
     Only when the person names one address is a record written about that
     address, and it carries the session too. Additive and optional: every
     record before this has neither and is filled with null and [], and an
     older per-address record is read as part of one session's answer and
     never as target specific (releaseVerifyAt, engine/journey.js). */
  session_id:{t:'id',nul:1},
  addrs:{t:'list',max:500,uniq:1,of:{t:'num',int:1,lo:0,hi:100000}}}),
 outcomes:prSpec({
  goal_id:{t:'id',req:1}, timestamp:PR_S.date, metric:{t:'str',max:80,min:1,req:1},
  before:PR_SN, current:PR_SN, target:PR_SN, status:{t:'enum',of:PR_OUT_ST,req:1},
  evidence_ids:{t:'list',max:500,of:{t:'id'}}, notes:PR_S.nstr(2000)})};
/* the kinds a log entry and an intent may point at. behavior is the
   graph's own word for a BehaviorObjective (section 16). */
var PR_KIND={goal:'goals', behavior:'behavior_objectives', protocol:'protocols',
 ritual:'rituals', practice_event:'practice_events', evidence:'evidence', outcome:'outcomes'};
var PR_LOG_SPEC={seq:{t:'num',int:1,lo:1,hi:1e9,req:1}, type:{t:'enum',of:PR_EVENTS,req:1},
 at:PR_S.date,
 ref:{t:'obj',req:1,keys:{type:{t:'enum',of:Object.keys(PR_KIND).concat(['pattern']),req:1},
  id:{t:'str',max:64,min:1,req:1},version:{t:'num',int:1,lo:1,hi:10000,nul:1}}},
 src:{t:'enum',of:PR_SRC,req:1},
 /* no free text in the log. It feeds the graph, and what a person wrote
    stays in the object it was written on. */
 data:{t:'obj',nul:1,keys:{from:PR_S.nstr(64),to:PR_S.nstr(64),
  classification:{t:'enum',of:PR_MISS,nul:1},adaptation:{t:'enum',of:PR_ADAPT,nul:1},
  version:{t:'num',int:1,lo:1,hi:10000,nul:1}}}};

function practiceBlank(){
 return {v:PRACTICE_SCHEMA_V, goals:[], behavior_objectives:[], protocols:[], protocol_steps:[],
  rituals:[], practice_events:[], evidence:[], outcomes:[], log:[], plans:[], sched:[]};}
var PR_LISTS=['goals','behavior_objectives','protocols','protocol_steps','rituals',
 'practice_events','evidence','outcomes'];

/* ============================================================
   THE RITUAL TAB'S PLANS AND ROWS, ON THE RECORD. Practice schema 2, 21
   November, his words: "rituals travel with the record, they don't stay on
   the device."

   Until today a plan (what is active, on which days, at what time, until
   when) lived beside the record under atuned-ritual-active, and the
   affirmation and challenge rows, with their If I miss cost and their why
   answers, under atuned-ritual-sched, both keyed by profile id in the
   browser. So an export, a record link and a second device all carried the
   day log in p.rituals and none of the plan that wrote it: a person who
   moved browsers kept every day they had done and lost every ritual they
   had set. They are two lists on the practice object now, plans and sched,
   and the UI's one writer for each writes here and saves the record.

   NOT PR_LISTS. Those eight are the TDD's graph objects, with provenance,
   versions and cross checks (prCross). A plan is the Ritual tab's own shape,
   kept exactly as ui/ritual.js has always written it, so nothing that reads
   a plan changes and no plan is translated on the way in.

   THE RULE MOVED HERE AND NOT A SECOND COPY OF IT. ritPlanOk and ritSchedOk
   in the UI used to hold these conditions as one long boolean, which was the
   right posture beside the record: a row out of shape was left out on the
   read. On the record that posture is the lie the boundary exists to stop,
   so the same conditions are here as named refusals, and the UI's two
   checks are this function asked whether it found anything. A missing list
   is an older record and reads as empty; a wrong one is refused by name.

   A CLOSED KEY SET, the posture vKeys takes for the rest of the record. The
   two writers build every plan and row from these keys and nothing else,
   and a row adopted off the device is rebuilt from them (ritPlanShape and
   ritSchedShape, UI) before it lands, so an extra key here is a record
   somebody else wrote.
   ============================================================ */
/* A TIME OF DAY, moved here from ui/ritbank.js, which still says why it is a
   typed field: HH:MM, 00:00 to 23:59, and 24:00 and 7:5 are refused by name
   and never rounded. */
var RIT_AT_RX=/^([01]\d|2[0-3]):[0-5]\d$/;
function ritAtOk(s){return typeof s==='string'&&RIT_AT_RX.test(s);}
/* IF I MISS, the choices, one table, moved here from ui/ritbank.js so the
   boundary and the pop-up read the same list. The team's default is the
   first, and it is the one he may change: ui/ritbank.js's head says why.
   The person's own is their own sentence, so it is quoted back and never
   carries the Source AI mark. */
var RIT_WHY_MAX=280, RIT_OWN_MAX=140, RIT_ANS_MAX=60;
var RIT_MISS=[
 {k:'why', nm:'Answer why', says:'You answer the one question, what got in the way. Nothing else happens.'},
 {k:'own', nm:'In my words', says:'You write what you will do, and the app takes your word that you did it.'}];
/* the days set Once on top of a running plan: day keys, whole and distinct,
   at most a year of them. Moved here from ui/ritual.js. */
function ritExOk(a){
 return Array.isArray(a)&&a.length<=366&&a.every(function(d,i){
  return typeof d==='number'&&Math.floor(d)===d&&d>=0&&a.indexOf(d)===i;});}
/* How many of each a record holds. A plan is never deleted, only stopped,
   so the list is every ritual a person has ever set: two thousand is a new
   one every other day for ten years. A row is one per challenge plus the
   affirmations. Refused over the ceiling, never truncated. */
var PR_PLANS_CAP=2000, PR_SCHED_CAP=400;
var PR_PLAN_KEYS=['id','steps','when','where','days','from','stop','band','track','rel','tc','tags','on','tm','at','ex','jr'];
var PR_SCHED_KEYS=['id','kind','on','at','from','days','ex','miss','ack','ans'];
function prKeysOnly(errs,path,x,keys){
 Object.keys(x).forEach(function(k){if(keys.indexOf(k)<0)errs.push(path+' may not carry '+k);});}
/* a weekday list: Monday 0 to Sunday 6, whole and distinct, one to seven */
function prWeekdays(errs,path,on){
 if(on==null)return;
 if(!Array.isArray(on)||on.length<1||on.length>7||!on.every(function(d,i){
  return typeof d==='number'&&d>=0&&d<=6&&Math.floor(d)===d&&on.indexOf(d)===i;}))
  errs.push(path+' is not a list of weekdays, 0 to 6, each once: '+JSON.stringify(on));}
function prDayStr(s){return typeof s==='string'&&pracDay(s)!==null;}
function prSpan(errs,path,d){
 if(typeof d!=='number'||d<0||d>3660||Math.floor(d)!==d)
  errs.push(path+' is '+JSON.stringify(d)+', not a whole number of days from 0 to 3660');}
function practicePlanCheck(errs,path,p){
 if(!p||typeof p!=='object'||Array.isArray(p)){errs.push(path+' is not an object'); return;}
 prKeysOnly(errs,path,p,PR_PLAN_KEYS);
 if(typeof p.id!=='string'||!p.id||p.id.length>=40)errs.push(path+'.id is not a plan id: '+JSON.stringify(p.id));
 if(!Array.isArray(p.steps)||!p.steps.length||p.steps.length>PRACTICE.length)
  errs.push(path+'.steps is not a list of one to '+PRACTICE.length+' practices');
 else p.steps.forEach(function(k,j){if(!RIT_STEP[k])errs.push(path+'.steps['+j+'] names no practice: '+JSON.stringify(k));});
 /* the spans are what the chooser offers. What is kept is any whole number
    of days, because a ritual woken again runs on from where it is. */
 prSpan(errs,path+'.days',p.days);
 if(!prDayStr(p.from))errs.push(path+'.from is not a date: '+JSON.stringify(p.from));
 if(p.stop!=null&&!prDayStr(p.stop))errs.push(path+'.stop is not a date: '+JSON.stringify(p.stop));
 ['when','where'].forEach(function(k){
  if(p[k]!=null&&(typeof p[k]!=='string'||p[k].length>RIT_PLAN_MAX))
   errs.push(path+'.'+k+' is not text of '+RIT_PLAN_MAX+' characters or fewer');});
 if(p.band&&BANDS.indexOf(p.band)<0)errs.push(path+'.band is not a point: '+JSON.stringify(p.band));
 if(p.track&&!RIT_TRACK[p.track])errs.push(path+'.track is not a track in the practice library: '+JSON.stringify(p.track));
 if(p.rel!=null&&(typeof p.rel!=='number'||!BY[p.rel]))errs.push(path+'.rel is not an address: '+JSON.stringify(p.rel));
 /* tc is the teacher a ritual of becoming was started toward */
 if(p.tc!=null&&(typeof p.tc!=='string'||!becomingOf(p.tc)))errs.push(path+'.tc names no teacher: '+JSON.stringify(p.tc));
 /* TAGS ARE A CLOSED SET, TG4: the seven points, each once */
 if(p.tags!=null&&!(Array.isArray(p.tags)&&p.tags.length<=BANDS.length
  &&p.tags.every(function(b,i){return BANDS.indexOf(b)>=0&&p.tags.indexOf(b)===i;})))
  errs.push(path+'.tags is not a list of points, each once: '+JSON.stringify(p.tags));
 prWeekdays(errs,path+'.on',p.on);
 /* the longest timer the builder offers is every practice in the library once */
 if(p.tm!=null&&(typeof p.tm!=='number'||p.tm<1||p.tm>RIT_MIN_MAX||Math.floor(p.tm)!==p.tm))
  errs.push(path+'.tm is '+JSON.stringify(p.tm)+', not a whole number of minutes from 1 to '+RIT_MIN_MAX);
 if(p.at!=null&&!ritAtOk(p.at))errs.push(path+'.at is '+JSON.stringify(p.at)+', not a time of day, 00:00 to 23:59');
 if(p.ex!=null&&!ritExOk(p.ex))errs.push(path+'.ex is not a list of distinct day numbers, a year at most');
 /* jr, the journey a listening ritual plays. A key and not a table lookup, so
    a journey renamed or retired later never sets a record aside */
 if(p.jr!=null&&!(typeof p.jr==='string'&&/^[a-z0-9]{1,24}$/.test(p.jr)))errs.push(path+'.jr is '+JSON.stringify(p.jr)+', not the name of a journey');}
function practiceSchedCheck(errs,path,r){
 if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(path+' is not an object'); return;}
 prKeysOnly(errs,path,r,PR_SCHED_KEYS);
 var str=function(s,n){return typeof s==='string'&&s.length<=n;};
 /* the affirmations are one row, aff, and each challenge one row, ch: and its key */
 if(!(typeof r.id==='string'&&r.id.length<=80&&((r.kind==='aff'&&r.id==='aff')||(r.kind==='chal'&&/^ch:/.test(r.id)))))
  errs.push(path+' is not an affirmation row (aff) or a challenge row (ch:): '+JSON.stringify([r.id,r.kind]));
 if(!prDayStr(r.from))errs.push(path+'.from is not a date: '+JSON.stringify(r.from));
 prSpan(errs,path+'.days',r.days);
 if(r.at!=null&&r.at!==''&&!ritAtOk(r.at))errs.push(path+'.at is '+JSON.stringify(r.at)+', not a time of day, 00:00 to 23:59');
 prWeekdays(errs,path+'.on',r.on);
 if(r.ex!=null&&!ritExOk(r.ex))errs.push(path+'.ex is not a list of distinct day numbers, a year at most');
 if(r.miss!=null){
  if(typeof r.miss!=='object'||Array.isArray(r.miss)){errs.push(path+'.miss is not an object');}
  else {
   prKeysOnly(errs,path+'.miss',r.miss,['k','own']);
   if(!RIT_MISS.some(function(m){return m.k===r.miss.k;}))
    errs.push(path+'.miss.k is not one of '+RIT_MISS.map(function(m){return m.k;}).join(', ')+': '+JSON.stringify(r.miss.k));
   if(r.miss.own!=null&&!str(r.miss.own,RIT_OWN_MAX))errs.push(path+'.miss.own is not text of '+RIT_OWN_MAX+' characters or fewer');}}
 if(r.ack!=null&&(typeof r.ack!=='number'||Math.floor(r.ack)!==r.ack))errs.push(path+'.ack is not a day number: '+JSON.stringify(r.ack));
 if(r.ans!=null){
  if(!Array.isArray(r.ans)||r.ans.length>RIT_ANS_MAX)errs.push(path+'.ans is not a list of '+RIT_ANS_MAX+' answers or fewer');
  else r.ans.forEach(function(a,j){
   var q=path+'.ans['+j+']';
   if(!a||typeof a!=='object'||Array.isArray(a)){errs.push(q+' is not an object'); return;}
   prKeysOnly(errs,q,a,['d','why']);
   if(typeof a.d!=='number'||Math.floor(a.d)!==a.d)errs.push(q+'.d is not a day number');
   if(!str(a.why,RIT_WHY_MAX))errs.push(q+'.why is not text of '+RIT_WHY_MAX+' characters or fewer');});}}
/* both lists, for practiceValidate. Returns the list to keep: a copy of
   what came in when it is whole, empty when it is missing or refused. */
function practicePlansCheck(errs,path,v,cap,one){
 if(v===undefined||v===null)return [];
 if(!Array.isArray(v)){errs.push(path+' is not a list'); return [];}
 if(v.length>cap){errs.push(path+' holds '+v.length+', more than '+cap); return [];}
 var n=errs.length;
 v.forEach(function(x,i){one(errs,path+'['+i+']',x);});
 /* two plans with one id are two rituals the writer cannot tell apart */
 var ids={};
 v.forEach(function(x,i){if(x&&typeof x.id==='string'){
  if(ids[x.id])errs.push(path+'['+i+'].id '+JSON.stringify(x.id)+' is already used'); ids[x.id]=1;}});
 return errs.length>n?[]:JSON.parse(JSON.stringify(v));}

/* ============================================================
   A CHALLENGE DONE IS ON THE RECORD, and it has five levels. 5 December,
   Avatar Stage 3c.

   THE DEFECT THIS ENDS. AVF-02(d), reproduced at Stage 1 on 4 December: a
   challenge marked done wrote its day only under the browser key
   atuned-ritual-more (ritDayMark, ui/ritcal.js), and wholeDays reads the
   record, so the Whole never moved for it. His 18 November words were "when
   a ritual is marked done, it should move the slider", and his 3 December
   words were "the challenge system is part of the rituals". The probe's
   control, a ritual done entry on the same record, moved wholeDays by one on
   the same day the challenge moved it by none. A challenge's done days were
   also the one part of the Ritual tab still left on the device after the 21
   November ruling, "rituals travel with the record", which is the same
   defect seen from the other side: an export carried every challenge set and
   none of the days it was done.

   So each challenge done is a row here, by the challenge row's own id
   (ch:<id>, the key practiceSchedCheck already keeps), with the day numbers
   it was marked done on. A challenge marked done with no row on the week is
   still a challenge done, which is why this is not a key on the sched row:
   the tile's tick works before the challenge is put on any week.

   FIVE LEVELS, RULED 3 December, his words: "So there'll be 5 levels to
   every challenge", and "going up one level... let's have it go up 1
   point... let's keep it 5 points, or 1 point per level." Provisional by his
   own words until the points logic is built. THE TEAM'S PICK, open to his
   correction, is what climbs a level: one level for each day the challenge
   was marked done, up to five. The challenge library carries one act per
   challenge (CHALLENGE in engine/data), so a level is that act done again on
   another day, not a harder act nobody has written, and the writer only
   marks today, so five points cannot be bought in one sitting. A level is
   read off the days and never stored, so a day taken back takes its level
   back with it and nothing can drift.

   THAT PICK IS REPLACED, 6 December, by his 5 December rule in the V3
   handoff: five levels across one challenge of 35 to 56 days, not five in
   five days. One level a day climbed a whole challenge in a working week,
   which is a streak in all but name. THE TEAM'S PICK, flagged on the board
   (ca-01) for him to catch live: a level is a count of done days, not in a
   row, at 7, 14, 21, 28 and 42, which is the handoff's own 42 day fixture.
   Not in a row because nothing here punishes a missed day (DESIGN-ladder,
   no streak). His 3 December words still stand untouched: one CQ point a
   level, so a full challenge is still five points.

   ONE TABLE, APPEND ONLY. A row is a rule version, its index, and a change
   is a new row and CHAL_RULE moved to it, never an edit to a row, because a
   challenge a person has taken on keeps the rule it was chosen under
   (achEnrol pins r, engine/achieve.js). The gloss's numbers are held to this
   row by tests/engine.js, so the hover cannot drift from the rule.

   Not in practiceBlank, the meter's rule for a field added late: it appears
   once written, so every older record reads back exactly as it went in.
   ============================================================ */
/* THREE LEVELS OF 21 DAYS, ruling 248, 18 December, his words: "3 levels
   per station (not 5), each level 21 days. Small incremental changes." Built
   19 December with the Ritual builder round 9, whose level track draws three
   segments filling with days kept of 21. Row 2 is that rule.

   ROW 1 IS REPLACED, NOT VERSIONED. The pin (achEnrol, engine/achieve.js)
   exists so a later tuning of the table never moves a challenge already
   under way. This is not a tuning: he ruled five levels out. A challenge
   taken on under rule 1 reading five levels on a page that draws three
   would be a level the owner no longer has, so CHAL_REPLACED reads a
   replaced row through the rule that replaced it. The row and every pin
   that names it stay on the record exactly as written, because what an
   older record really holds is kept days, and days map honestly: 42 days
   was level 5 of rule 1 and is level 2 of 3 now. A receipt written under
   rule 1 maps the same way, through the days its level stood for
   (chalLevelKept), and a level credit already paid stays paid. A miss
   still costs nothing: the days count, not in a row, as they always have. */
/* FIVE LEVELS, 25 December, his words: "Let's do 5." Ruling 248's three of
   21 days is replaced by five over the same 63, about a fortnight each, so
   something lands sooner and the whole asks no more than it did. Rows 1 and
   2 stay (append only) and are read through row 3 by kept days: 21 days was
   level 1 of 3 and is 1 of 5, 42 was 2 and is 3, 63 is complete. */
var CHAL_RULES=[null,[7,14,21,28,42],[21,42,63],[13,25,38,50,63]];
var CHAL_RULE=3;
var CHAL_REPLACED={1:3,2:3};
/* THE POINT IS NOT THE LEVEL, the same day: "the score does not move". Points
   were one a level, so five levels read off the level table would have raised
   coherence and the credits for everyone on the day this shipped. They are
   paid where they always were, three in all, on this list of kept days. */
var CHAL_PAY=[21,42,63];
/* the one replaced rule whose receipts can stand above the days, and so the
   only receipts the point reads (chalPaid) */
var CHAL_PAID_RULE=1;
function chalPayLevel(n){return CHAL_PAY.filter(function(x){return n>=x;}).length;}
/* the row a rule is read through: its replacement when a ruling replaced
   it, the current one when it is not a row */
function chalRuleOf(rule){
 var r=CHAL_REPLACED[rule]||rule;
 return Array.isArray(CHAL_RULES[r])?r:CHAL_RULE;}
/* the done days each level needs under a rule */
function chalAt(rule){return CHAL_RULES[chalRuleOf(rule)];}
/* how many levels a rule has, counted off its row, never typed */
function chalLevels(rule){return chalAt(rule).length;}
var CHAL_LEVELS=chalLevels(CHAL_RULE);
/* the most levels any row has ever had. A receipt or a paid credit for a
   level of a replaced row (lv:5, cl:5 under rule 1) is checked against this
   at the boundary, so an older record still validates rather than being
   refused for a number it was right to write on the day it wrote it. */
var CHAL_LV_MAX=CHAL_RULES.reduce(function(m,r){return r?Math.max(m,r.length):m;},0);
/* the level n done days stand at, under a rule */
function chalLevelOfDays(n,rule){return chalAt(rule).filter(function(x){return n>=x;}).length;}
/* WHERE n KEPT DAYS STAND ON THE TRACK, which the Ritual builder draws: the
   current level (1 based, the segment drawn white), the days kept inside it
   and the days it needs, and whether the challenge is complete. 21 kept
   days is level 2 with nothing in it yet; 63 is level 3 full and done. */
function chalStep(n,rule){
 var at=chalAt(rule), L=chalLevelOfDays(n,rule), done=L>=at.length;
 var cur=done?at.length:L+1, lo=cur>1?at[cur-2]:0, hi=at[cur-1];
 return {level:cur, kept:Math.min(n,hi)-lo, of:hi-lo, done:done};}
/* a year of days on one challenge. The writer keeps the newest when it is
   full; levels need sixty three and the Whole thirty, so neither runs short. */
var CHAL_DID_CAP=366;
var CHAL_KEYS=['id','did'];
function practiceChalCheck(errs,path,r){
 if(!r||typeof r!=='object'||Array.isArray(r)){errs.push(path+' is not an object'); return;}
 prKeysOnly(errs,path,r,CHAL_KEYS);
 if(!(typeof r.id==='string'&&r.id.length<=80&&/^ch:./.test(r.id)))
  errs.push(path+'.id is not a challenge id (ch:): '+JSON.stringify(r.id));
 /* A COMPASS STATION IS A CHALLENGE ROW HERE, 6 December (ca-02), so the
    climb and the Ritual page mark days through one writer, ritChalMark, and
    there is no second challenge engine. The station prefix is new, so it is
    held to the XW table from its first day: ch:st:<key> must name a station
    the climb draws, and AW or BO, the two axes read twice, are refused by
    name because their days belong to the station they alias. The older
    prefixes stay as loose as they were: a record already holding a tile id
    the library has since dropped must still load. */
 else if(/^ch:st:/.test(r.id)&&typeof xwIsChallenge==='function'&&!xwIsChallenge(r.id))
  errs.push(path+'.id names no station on the climb: '+JSON.stringify(r.id));
 if(!(Array.isArray(r.did)&&r.did.length<=CHAL_DID_CAP&&r.did.every(function(d,i){
  return typeof d==='number'&&Math.floor(d)===d&&d>=0&&r.did.indexOf(d)===i;})))
  errs.push(path+'.did is not a list of distinct day numbers, '+CHAL_DID_CAP+' at most');}
/* the rows a record holds, read through the same rule, so a reader never
   counts a row the boundary would refuse */
function chalRows(p){
 var a=p&&p.practice&&p.practice.chal;
 if(!Array.isArray(a))return [];
 return a.filter(function(r){var e=[]; practiceChalCheck(e,'chal',r); return !e.length;});}
/* the level one row stands at, off its done days through the level table,
   at most the rule's own count. rule is the version the challenge was chosen under, when it
   was (achEnrol); a row nobody chose reads the current rule. */
function chalLevel(r,rule){return r&&Array.isArray(r.did)?chalLevelOfDays(r.did.length,rule):0;}
/* every level climbed on the record, which is the coherence points the
   ruling gives: one a level, a full challenge its rule's count.

   A POINT PAID UNDER A REPLACED RULE STAYS PAID, 19 December, the site
   audit. Ruling 248 replaced five levels at 7, 14, 21, 28 and 42 days with
   three of 21, and this read only the live level under the row in force, so
   the day it landed 14 kept days that had paid 2 points paid 0 and 42 that
   had paid 5 paid 2: coherence fell for everyone who had kept a challenge,
   for nothing they did. What a replaced rule paid is on the record as its
   level receipts (lv:<L>:<id>, v the rule written, achLevelSource), so a row
   pays the higher of its live level and the highest level a replaced rule's
   receipt holds as written.

   NOT chalLevelKept, which the badges read. It maps an old receipt down
   through its days on purpose (42 days lights ring 2 of 3), so reading it
   here would pay 2 and take back the same 3 points. And a receipt under the
   rule in force is not read: there a day taken back still takes its point
   and only the ring stays (ca-11). */
function chalPaid(p,id){
 var hi=0;
 ((p&&p.achieve&&p.achieve.marks)||[]).forEach(function(x){
  var m=x&&typeof x.k==='string'&&/^lv:([1-9]):(ch:.+)$/.exec(x.k); if(!m||m[2]!==id)return;
  if(x.v!==CHAL_PAID_RULE)return;
  hi=Math.max(hi,Math.min(+m[1],CHAL_RULES[x.v].length));});
 return hi;}
function chalPoints(p){return chalRows(p).reduce(function(t,r){return t+Math.max(chalPayLevel(r.did.length),chalPaid(p,r.id));},0);}
/* THE ONE WRITE, pure: a copy of the list with day d put on challenge id, or
   taken off when it is already there. The UI's writer saves it and reports. */
function chalToggle(list,id,d){
 var out=(Array.isArray(list)?list:[]).map(function(r){return {id:r.id, did:r.did.slice()};});
 var r=out.filter(function(x){return x.id===id;})[0];
 if(!r){r={id:id, did:[]}; out.push(r);}
 var at=r.did.indexOf(d);
 if(at>=0)r.did.splice(at,1);
 else {r.did.push(d); r.did.sort(function(a,b){return a-b;});
  if(r.did.length>CHAL_DID_CAP)r.did=r.did.slice(-CHAL_DID_CAP);}
 return out.filter(function(x){return x.did.length;});}

/* ---------------- one field ---------------- */
function prBlank(f){
 if(f.nul)return null;
 if(f.t==='str')return '';
 if(f.t==='bool')return false;
 if(f.t==='list')return [];
 if(f.t==='num')return 0;
 if(f.t==='obj'){var o={}; Object.keys(f.keys).forEach(function(k){o[k]=prBlank(f.keys[k]);}); return o;}
 return null;}
/* a pattern is an address in the node table or one of the nine fetters,
   and it is keyed the way meterFirst already keys an address, addr:N */
function practicePatternOk(id){
 if(typeof id!=='string')return false;
 var m=/^addr:(\d{1,4})$/.exec(id);
 if(m)return !!BY[+m[1]];
 m=/^fetter:(.+)$/.exec(id);
 return !!(m&&CHARGES.indexOf(m[1])>=0);}
function prField(errs,path,v,f){
 if(v===undefined){
  if(f.req){errs.push(path+' is missing'); return prBlank(f);}
  return prBlank(f);}
 if(v===null&&f.nul)return null;
 switch(f.t){
  case 'str':{var s=vStr(errs,path,v,f.max); if(s===null)return prBlank(f);
   if(f.min&&s.trim().length<f.min){errs.push(path+' is empty'); return prBlank(f);}
   return s;}
  case 'id':
   if(typeof v!=='string'||!PR_ID_RE.test(v)){errs.push(path+' is not an id: '+JSON.stringify(v)); return null;}
   return v;
  case 'date':{var d=vDate(errs,path,v); return d===null?null:d;}
  case 'num':{
   if(!NUM(v)){errs.push(path+' is not a number'); return prBlank(f);}
   if(v<f.lo||v>f.hi){errs.push(path+' is '+v+', outside '+f.lo+' to '+f.hi); return prBlank(f);}
   if(f.int&&v%1!==0){errs.push(path+' is '+v+', not a whole number'); return prBlank(f);}
   return v;}
  case 'bool':
   if(typeof v!=='boolean'){errs.push(path+' is not true or false'); return false;}
   return v;
  case 'enum':
   if(f.of.indexOf(v)<0){errs.push(path+' is not one of '+f.of.join(', ')+': '+JSON.stringify(v)); return null;}
   return v;
  case 'sn':
   if(typeof v==='string'){var q=vStr(errs,path,v,200); return q===null?null:q;}
   if(!NUM(v)){errs.push(path+' is not a number, a short string or null'); return null;}
   return v;
  case 'pat':
   if(!practicePatternOk(v)){errs.push(path+' names no pattern: '+JSON.stringify(v)); return null;}
   return v;
  case 'prac':
   if(typeof v!=='string'||!RIT_STEP[v]){errs.push(path+' names no practice in the library: '+JSON.stringify(v)); return null;}
   return v;
  case 'seat':
   if(BANDS.indexOf(v)<0){errs.push(path+' is not a point: '+JSON.stringify(v)); return null;}
   return v;
  case 'list':{
   if(!Array.isArray(v)){errs.push(path+' is not a list'); return [];}
   if(v.length>f.max){errs.push(path+' holds '+v.length+', more than '+f.max); return [];}
   var out=[];
   v.forEach(function(x,i){
    var y=prField(errs,path+'['+i+']',x,f.of);
    if(f.uniq&&out.indexOf(y)>=0){errs.push(path+' names '+JSON.stringify(y)+' twice'); return;}
    out.push(y);});
   return out;}
  case 'obj':
   if(!v||typeof v!=='object'||Array.isArray(v)){errs.push(path+' is not an object'); return prBlank(f);}
   return prObj(errs,path,v,f.keys);}
 errs.push(path+' has no kind'); return null;}
/* a closed key set, with the never list refused by its own name first so
   the reason is the real one */
function prObj(errs,path,x,keys){
 Object.keys(x).forEach(function(k){
  if(PR_NEVER.indexOf(k)>=0)errs.push(path+' may not carry '+k
   +': a practice object belongs to the record that holds it and carries no account, payment or session field');
  else if(!keys.hasOwnProperty(k))errs.push(path+' may not carry '+k);});
 var o={};
 Object.keys(keys).forEach(function(k){o[k]=prField(errs,path+'.'+k,x[k],keys[k]);});
 return o;}

/* ============================================================
   THE BOUNDARY FOR THE PRACTICE OBJECT. Called by validateProfile, so an
   import is atomic with everything else on the record: one error here
   refuses the whole record and nothing moves. Every error is named by its
   path from practice down.
   ============================================================ */
function practiceValidate(errs,o,base){
 var path=base||'practice', P=practiceBlank();
 if(!o||typeof o!=='object'||Array.isArray(o)){errs.push(path+' is not an object'); return P;}
 Object.keys(o).forEach(function(k){
  if(k!=='v'&&k!=='log'&&k!=='plans'&&k!=='sched'&&k!=='chal'&&k!=='quests'&&PR_LISTS.indexOf(k)<0)errs.push(path+' may not carry '+k);});
 /* schema 2's two lists. A 1 has neither and reads as empty, from the blank */
 P.plans=practicePlansCheck(errs,path+'.plans',o.plans,PR_PLANS_CAP,practicePlanCheck);
 P.sched=practicePlansCheck(errs,path+'.sched',o.sched,PR_SCHED_CAP,practiceSchedCheck);
 /* the challenge done days, kept only once written (chalRows above) */
 if(o.chal!==undefined&&o.chal!==null)
  P.chal=practicePlansCheck(errs,path+'.chal',o.chal,PR_SCHED_CAP,practiceChalCheck);
 if(o.quests!==undefined&&o.quests!==null)practiceQuestsCheck(errs,path+'.quests',o.quests,P);
 /* a newer practice schema than this build knows is refused rather than
    read with a guess. A missing one is the only version there has been. */
 if(o.v!==undefined&&(!NUM(o.v)||o.v<1||o.v>PRACTICE_SCHEMA_V||o.v%1!==0))
  errs.push(path+'.v is '+JSON.stringify(o.v)+', not a practice schema this build reads (1 to '+PRACTICE_SCHEMA_V+')');
 PR_LISTS.forEach(function(L){
  if(o[L]===undefined||o[L]===null)return;
  if(!Array.isArray(o[L])){errs.push(path+'.'+L+' is not a list'); return;}
  if(o[L].length>PR_CAP[L]){errs.push(path+'.'+L+' holds '+o[L].length+', more than '+PR_CAP[L]); return;}
  P[L]=o[L].map(function(x,i){
   var p2=path+'.'+L+'['+i+']';
   if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(p2+' is not an object'); return null;}
   return prObj(errs,p2,x,PR_SPEC[L]);}).filter(Boolean);});
 if(o.log!==undefined&&o.log!==null){
  if(!Array.isArray(o.log))errs.push(path+'.log is not a list');
  else if(o.log.length>PR_CAP.log)errs.push(path+'.log holds '+o.log.length+', more than '+PR_CAP.log);
  else P.log=o.log.map(function(x,i){
   var p2=path+'.log['+i+']';
   if(!x||typeof x!=='object'||Array.isArray(x)){errs.push(p2+' is not an object'); return null;}
   return prObj(errs,p2,x,PR_LOG_SPEC);}).filter(Boolean);}
 prCross(errs,P,path);
 return P;}

/* QUESTS, THE HOME, AND THE BUILD THAT KEEPS WHAT IT DOES NOT KNOW, 24
   December. A later build writes a person's quests here, beside the goals,
   plans and days they point at. A key this boundary does not name refuses the
   whole record, so a build one version behind would have shut a person out of
   their own record. This carries the object through as it was found, every
   byte of it, and writes none. It is held to three things only: that it is an
   object, that nothing in it at any depth is an account, payment or session
   field (PR_NEVER), and a ceiling, over which it is refused and never cut.
   What this build does know of a quest is questsWhy's to hold (engine/
   quest.js), which refuses by name and takes nothing out. */
var PR_QUESTS_MAX=262144;
function practiceQuestsCheck(errs,path,v,P){
 if(typeof v!=='object'||Array.isArray(v)){errs.push(path+' is not an object'); return;}
 var txt=JSON.stringify(v), bad={};
 if(txt.length>PR_QUESTS_MAX){errs.push(path+' holds '+txt.length+' characters, more than '+PR_QUESTS_MAX); return;}
 P.quests=JSON.parse(txt,function(k,x){if(!Array.isArray(this)&&PR_NEVER.indexOf(k)>=0)bad[k]=1; return x;});
 Object.keys(bad).forEach(function(k){errs.push(path+' may not carry '+k
  +': a practice object belongs to the record that holds it and carries no account, payment or session field');});
 if(typeof questsWhy==='function')questsWhy(errs,path,P.quests);}

/* the indexes the cross checks and the actions both read */
function prIndex(P){
 var ix={}; PR_LISTS.forEach(function(L){ix[L]={};});
 PR_LISTS.forEach(function(L){if(L==='protocols')return;
  P[L].forEach(function(x){if(x&&x.id)ix[L][x.id]=x;});});
 P.protocols.forEach(function(x){
  var e=ix.protocols[x.id]||(ix.protocols[x.id]={v:{},latest:null,accepted:null});
  e.v[x.version]=x;
  if(!e.latest||x.version>e.latest.version)e.latest=x;
  if(x.status==='accepted'&&(!e.accepted||x.version>e.accepted.version))e.accepted=x;});
 return ix;}
/* Resolve the historical event version, not the current protocol. A
   missing objective is unknown, not permission to invent a goal. */
function prEventGoal(pe,ix){
 var versions=ix.protocols[pe.protocol_id], protocol=versions&&versions.v[pe.protocol_version];
 var objective=protocol&&ix.behavior_objectives[protocol.objective_id];
 return objective?objective.goal_id:null;}
function prEvidenceEventMismatch(e,pe,ix){
 if(e.protocol_id&&e.protocol_id!==pe.protocol_id)return 'evidence protocol does not match the practice event';
 if(e.ritual_id&&e.ritual_id!==pe.ritual_id)return 'evidence ritual does not match the practice event';
 var goal=prEventGoal(pe,ix);
 if(e.goal_id&&goal&&e.goal_id!==goal)return 'evidence goal does not match the practice event goal';
 return null;}
function prOutcomeGoalMismatch(o,ix){
 var other=(o.evidence_ids||[]).some(function(id){var e=ix.evidence[id];return !!(e&&e.goal_id&&e.goal_id!==o.goal_id);});
 return other?'outcome cites evidence for a different goal':null;}
/* AN OUTCOME THAT CLAIMS A CHANGE NAMES THE EVIDENCE OF IT. Rule 4 and rule
   5, and section 13: the evidence has to be of effect, not of affect, not a
   record that the practice ran, and not evidence against. Unclear is the one
   status that claims nothing and so needs nothing. Returns the reason it
   fails, or null. */
function prClaimErr(o,ix){
 if(o.status==='unclear')return null;
 var good=(o.evidence_ids||[]).filter(function(id){
  var e=ix.evidence[id];
  return !!(e&&e.dimension==='effect'&&e.metric!==PR_COMPLETION&&e.type!=='negative');});
 if(good.length)return null;
 return 'is '+o.status+' and names no evidence of effect: a practice that ran, '
  +'or felt good, is not evidence of change';}
function prCross(errs,P,path){
 var ix=prIndex(P), seen;
 /* ids unique within each kind, and a protocol is its id and its version */
 PR_LISTS.forEach(function(L){
  seen={};
  P[L].forEach(function(x,i){
   var k=L==='protocols'?x.id+'@'+x.version:x.id;
   if(seen[k])errs.push(path+'.'+L+'['+i+'] repeats the id '+k);
   seen[k]=1;});});
 /* provenance, never collapsed. user_confirmed is a person's yes and must
    say so. A goal is the person's own (rule 10): it is stored only once
    they have said it or confirmed it. Something a system generated is not
    known or observed until a person says yes (rule 9). */
 PR_LISTS.forEach(function(L){
  P[L].forEach(function(x,i){
   var p2=path+'.'+L+'['+i+']';
   if(x.src==='user_confirmed'&&!(x.approved_by&&x.approved_by.user))
    errs.push(p2+'.src is user_confirmed and approved_by.user is not true');
   if(x.generated_by&&x.generated_by.system&&!(x.approved_by&&x.approved_by.user)
    &&(x.src==='known'||x.src==='observed'))
    errs.push(p2+'.src is '+x.src+' on something a system generated and nobody approved');});});
 P.goals.forEach(function(g,i){
  if(g.src!=='known'&&g.src!=='user_confirmed')
   errs.push(path+'.goals['+i+'].src is '+g.src+': a goal is the person\'s own, and is kept only once they have said it or confirmed it');});
 P.behavior_objectives.forEach(function(b,i){
  if(!ix.goals[b.goal_id])errs.push(path+'.behavior_objectives['+i+'].goal_id names no goal: '+b.goal_id);});
 /* protocols: versions run 1 to n with no gap, references resolve, and a
    release protocol has something for the release engine to do */
 Object.keys(ix.protocols).forEach(function(id){
  var e=ix.protocols[id];
  for(var n=1;n<=e.latest.version;n++)
   if(!e.v[n])errs.push(path+'.protocols '+id+' has version '+e.latest.version+' and no version '+n);});
 P.protocols.forEach(function(x,i){
  var p2=path+'.protocols['+i+']';
  if(x.objective_id&&!ix.behavior_objectives[x.objective_id])
   errs.push(p2+'.objective_id names no behavior objective: '+x.objective_id);
  x.steps.step_ids.forEach(function(sid,j){
   var s=ix.protocol_steps[sid];
   if(!s)errs.push(p2+'.steps.step_ids['+j+'] names no step: '+sid);
   else if(s.protocol_id!==x.id)errs.push(p2+'.steps.step_ids['+j+'] is a step of '+s.protocol_id+', not of '+x.id);});
  if(x.status==='accepted'&&!(x.approved_by&&x.approved_by.user))
   errs.push(p2+'.status is accepted and approved_by.user is not true');
  if(x.class==='release'){
   var addr=x.target_patterns.pattern_ids.filter(function(pp){return /^addr:/.test(pp);});
   var rel=x.steps.step_ids.filter(function(sid){var s=ix.protocol_steps[sid]; return s&&s.type==='release';});
   if(!addr.length)errs.push(p2+' is a release protocol and targets no address for the release engine');
   if(!rel.length)errs.push(p2+' is a release protocol and has no release step');}});
 P.protocol_steps.forEach(function(s,i){
  if(!ix.protocols[s.protocol_id])errs.push(path+'.protocol_steps['+i+'].protocol_id names no protocol: '+s.protocol_id);});
 P.rituals.forEach(function(r,i){
  var e=ix.protocols[r.protocol_id], p2=path+'.rituals['+i+']';
  if(!e)errs.push(p2+'.protocol_id names no protocol: '+r.protocol_id);
  else if(!e.accepted)errs.push(p2+' schedules protocol '+r.protocol_id+', which has no accepted version');
  if(r.cadence.type==='selected_days'&&!r.days.length)errs.push(p2+'.days is empty and the cadence is selected days');});
 /* practice events: the version that ran exists, and the status agrees
    with the timestamps and the step counts */
 P.practice_events.forEach(function(x,i){
  var p2=path+'.practice_events['+i+']', r=ix.rituals[x.ritual_id], e=ix.protocols[x.protocol_id];
  if(!r)errs.push(p2+'.ritual_id names no ritual: '+x.ritual_id);
  else if(r.protocol_id!==x.protocol_id)errs.push(p2+'.protocol_id is '+x.protocol_id+' and its ritual runs '+r.protocol_id);
  if(!e||!e.v[x.protocol_version])errs.push(p2+' names protocol '+x.protocol_id+' version '+x.protocol_version+', which does not exist');
  var ex=x.execution, st=x.status;
  if(ex.steps_completed>ex.steps_expected)
   errs.push(p2+'.execution has '+ex.steps_completed+' steps completed of '+ex.steps_expected+' expected');
  if(st==='completed'){
   if(!x.completed_at)errs.push(p2+' is completed with no completed_at');
   if(ex.steps_completed!==ex.steps_expected)
    errs.push(p2+' is completed with '+ex.steps_completed+' of '+ex.steps_expected+' steps, which is partial');}
  else if(x.completed_at)errs.push(p2+' is '+st+' and carries a completed_at');
  if(st==='partial'&&!(ex.steps_completed>0&&ex.steps_completed<ex.steps_expected))
   errs.push(p2+' is partial with '+ex.steps_completed+' of '+ex.steps_expected+' steps');
  if((st==='started'||st==='interrupted'||st==='partial')&&!x.started_at)
   errs.push(p2+' is '+st+' with no started_at');
  if((st==='scheduled'||st==='available'||st==='skipped'||st==='missed')&&x.started_at)
   errs.push(p2+' is '+st+' and carries a started_at');
  x.evidence_ids.forEach(function(id,j){
   if(!ix.evidence[id])errs.push(p2+'.evidence_ids['+j+'] names no evidence: '+id);});
  if(x.outcome_id&&!ix.outcomes[x.outcome_id])errs.push(p2+'.outcome_id names no outcome: '+x.outcome_id);});
 P.evidence.forEach(function(x,i){
  var p2=path+'.evidence['+i+']';
  if(x.protocol_id&&!ix.protocols[x.protocol_id])errs.push(p2+'.protocol_id names no protocol: '+x.protocol_id);
  if(x.ritual_id&&!ix.rituals[x.ritual_id])errs.push(p2+'.ritual_id names no ritual: '+x.ritual_id);
  if(x.goal_id&&!ix.goals[x.goal_id])errs.push(p2+'.goal_id names no goal: '+x.goal_id);
  /* a verification is the person's answer about one release, and it is one
     of RV_ANSWERS, refused by name otherwise. A skip is not one: it records
     nothing, so a stored "skipped" is refused here like any other. It is
     about one named address (pattern_id addr:), or about the whole session
     (pattern_id null, with the session and the addresses it worked), and
     never about nothing */
  if(prIsVerify(x)){
   if(RV_ANSWERS.indexOf(x.value)<0)
    errs.push(p2+'.value is not a release verification ('+RV_ANSWERS.join(', ')+'): '+JSON.stringify(x.value));
   if(x.pattern_id===null){
    if(!x.session_id)errs.push(p2+' is a release verification about a session and names no session');
    if(!(Array.isArray(x.addrs)&&x.addrs.length))errs.push(p2+' is a release verification about a session and names no address it worked');}
   else if(!(typeof x.pattern_id==='string'&&/^addr:/.test(x.pattern_id)))
    errs.push(p2+' is a release verification and names no address');
   if(x.source!=='user')errs.push(p2+' is a release verification and its source is '+x.source+', not user');
   if(x.dimension!=='affect')errs.push(p2+' is a release verification and its dimension is '+x.dimension+', not affect');}});
 P.outcomes.forEach(function(x,i){
  var p2=path+'.outcomes['+i+']';
  if(!ix.goals[x.goal_id])errs.push(p2+'.goal_id names no goal: '+x.goal_id);
  x.evidence_ids.forEach(function(id,j){
   if(!ix.evidence[id])errs.push(p2+'.evidence_ids['+j+'] names no evidence: '+id);});
  var c=prClaimErr(x,ix); if(c)errs.push(p2+'.status '+c);});
 /* the log is append only: numbered from one with no gap, and every entry
    points at something that is on the record */
 P.log.forEach(function(x,i){
  var p2=path+'.log['+i+']';
  if(x.seq!==i+1)errs.push(p2+'.seq is '+x.seq+', and the log is numbered from 1 with no gap');
  var r=x.ref;
  if(!r||!r.type)return;
  if(r.type==='pattern'){if(!practicePatternOk(r.id))errs.push(p2+'.ref names no pattern: '+r.id); return;}
  if(r.type==='protocol'){var e=ix.protocols[r.id];
   if(!e||(r.version&&!e.v[r.version]))errs.push(p2+'.ref names no protocol '+r.id+(r.version?' version '+r.version:''));
   return;}
  if(!ix[PR_KIND[r.type]][r.id])errs.push(p2+'.ref names no '+r.type+': '+r.id);});}

/* ============================================================
   THE ONE DOOR FOR A WRITE. practiceDo(P, act, args, now) is pure: it
   copies P, applies the action to the copy, appends the events the action
   emits to the copy's log, validates the copy with the same boundary an
   import goes through, and returns it. A refusal returns the reasons by
   name and the P it was given, untouched. So nothing can be written that
   the boundary would refuse on the way back in.
   ============================================================ */
function practiceId(pre){
 return pre+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
function prMeta(src,t,a){
 var g=(a&&a.generated_by)||null;
 return {schema_version:PRACTICE_SCHEMA_V, src:src,
  generated_by:{system:g&&g.system||null, model_version:g&&g.model_version||null,
   timestamp:g?(g.timestamp||t):null},
  approved_by:{user:false, at:null},
  contract_version:(a&&a.contract_version)||null, algorithm_version:(a&&a.algorithm_version)||null};}
function prMerge(base,over){
 if(over===undefined)return base;
 if(!over||typeof over!=='object'||Array.isArray(over)||!base||typeof base!=='object'||Array.isArray(base))return over;
 var o={}; Object.keys(base).forEach(function(k){o[k]=base[k];});
 Object.keys(over).forEach(function(k){o[k]=prMerge(base[k],over[k]);});
 return o;}
function prNew(L,fields,src,t,a){
 var o=prMeta(src,t,a); o.id=(a&&a.id)||practiceId({goals:'g',behavior_objectives:'b',protocols:'pr',
  protocol_steps:'ps',rituals:'r',practice_events:'pe',evidence:'ev',outcomes:'oc'}[L]);
 var spec=PR_SPEC[L];
 Object.keys(spec).forEach(function(k){if(PR_META[k])return;
  o[k]=prMerge(prBlank(spec[k]),fields[k]);});
 return o;}
function prEmit(ev,type,ref,src,t,data){
 ev.push({seq:0, type:type, at:t, ref:ref, src:src, data:data||null});}
function prFind(P,L,id){
 for(var i=0;i<P[L].length;i++)if(P[L][i].id===id)return P[L][i];
 return null;}
function prProto(P,id){return prIndex(P).protocols[id]||null;}
function prDay(t){return (typeof pracDay==='function')?pracDay(t):Math.floor(new Date(t).getTime()/86400000);}
function prSrcOf(a,dflt){return (a&&a.src)||dflt;}
/* a generated object is proposed until a person says yes. A person's own is
   known. A caller may say inferred; it may not say user_confirmed on a
   create, because the yes is its own action and leaves its own mark. */
function prCreateSrc(a,errs,what){
 var gen=!!(a&&a.generated_by&&a.generated_by.system);
 var s=(a&&a.src)||(gen?'proposed':'known');
 if(s==='user_confirmed'){errs.push(what+' is not created confirmed: a person confirms it with its own action'); return s;}
 if(gen&&(s==='known'||s==='observed'))errs.push(what+' was generated by '+a.generated_by.system+' and cannot be created as '+s);
 return s;}
/* the steps a protocol is given, made into step objects. Each is new and
   immutable, so a step shared by two versions can be shared safely. */
function prSteps(P,pid,specs,t,src,errs){
 var ids=[];
 (specs||[]).forEach(function(s,i){
  if(!s||typeof s!=='object'){errs.push('steps['+i+'] is not an object'); return;}
  var f={}; Object.keys(s).forEach(function(k){f[k]=s[k];});
  f.protocol_id=pid; f.sequence=i+1;
  var o=prNew('protocol_steps',f,src,t,{id:s.id});
  P.protocol_steps.push(o); ids.push(o.id);});
 return ids;}
function prPatDiff(ev,a0,a1,ref,src,t){
 (a1||[]).forEach(function(p){if((a0||[]).indexOf(p)<0)prEmit(ev,'PATTERN_LINKED',{type:'pattern',id:p,version:null},src,t,{from:null,to:ref.id,classification:null,adaptation:null,version:ref.version});});
 (a0||[]).forEach(function(p){if((a1||[]).indexOf(p)<0)prEmit(ev,'PATTERN_UNLINKED',{type:'pattern',id:p,version:null},src,t,{from:ref.id,to:null,classification:null,adaptation:null,version:ref.version});});}
var PR_GOAL_EDIT=['title','description','desired_outcome','conditions','target_at'];
var PR_BEH_EDIT=['behavior','description','frequency','duration','quantity','conditions','quality_dimensions','priority'];
var PR_RIT_EDIT=['cadence','days','start_at','end_at','timer'];
function prData(from,to,more){
 var d={from:from==null?null:String(from), to:to==null?null:String(to), classification:null, adaptation:null, version:null};
 if(more)Object.keys(more).forEach(function(k){d[k]=more[k];});
 return d;}
var PR_ACT={
 goal_create:function(P,a,t,ev,errs){
  var src=prCreateSrc(a,errs,'a goal');
  if(src!=='known')errs.push('a goal is created as known, the person\'s own words, and not as '+src);
  var g=prNew('goals',{title:a.title, description:a.description, status:'active',
   desired_outcome:a.desired_outcome, conditions:a.conditions,
   start_at:a.start_at||t, target_at:a.target_at==null?null:a.target_at, created_at:t, updated_at:t},src,t,a);
  P.goals.push(g); prEmit(ev,'GOAL_CREATED',{type:'goal',id:g.id,version:null},src,t);
  return g.id;},
 goal_update:function(P,a,t,ev,errs){
  var g=prFind(P,'goals',a.id); if(!g){errs.push('no goal is '+a.id); return null;}
  Object.keys(a.set||{}).forEach(function(k){
   if(PR_GOAL_EDIT.indexOf(k)<0){errs.push('a goal\'s '+k+' is not edited here'); return;}
   g[k]=prMerge(g[k],a.set[k]);});
  g.updated_at=t; prEmit(ev,'GOAL_UPDATED',{type:'goal',id:g.id,version:null},'known',t);
  return g.id;},
 goal_status:function(P,a,t,ev,errs){
  var g=prFind(P,'goals',a.id); if(!g){errs.push('no goal is '+a.id); return null;}
  if((PR_LIFE_FLOW[g.status]||[]).indexOf(a.to)<0){
   errs.push('a goal cannot go from '+g.status+' to '+a.to); return null;}
  var from=g.status; g.status=a.to; g.updated_at=t;
  prEmit(ev,PR_GOAL_EMIT[a.to],{type:'goal',id:g.id,version:null},'known',t,prData(from,a.to));
  return g.id;},
 behavior_define:function(P,a,t,ev,errs){
  if(!prFind(P,'goals',a.goal_id)){errs.push('no goal is '+a.goal_id); return null;}
  var src=prCreateSrc(a,errs,'a behavior objective');
  var f={status:'active', created_at:t, updated_at:t, priority:a.priority==null?0:a.priority};
  ['goal_id','behavior','description','frequency','duration','quantity','conditions','quality_dimensions']
   .forEach(function(k){if(a[k]!==undefined)f[k]=a[k];});
  var b=prNew('behavior_objectives',f,src,t,a);
  P.behavior_objectives.push(b); prEmit(ev,'BEHAVIOR_DEFINED',{type:'behavior',id:b.id,version:null},src,t);
  return b.id;},
 behavior_update:function(P,a,t,ev,errs){
  var b=prFind(P,'behavior_objectives',a.id); if(!b){errs.push('no behavior objective is '+a.id); return null;}
  Object.keys(a.set||{}).forEach(function(k){
   if(PR_BEH_EDIT.indexOf(k)<0){errs.push('a behavior objective\'s '+k+' is not edited here'); return;}
   b[k]=prMerge(b[k],a.set[k]);});
  var from=b.status;
  if(a.to!==undefined){
   if((PR_LIFE_FLOW[b.status]||[]).indexOf(a.to)<0){errs.push('a behavior objective cannot go from '+b.status+' to '+a.to); return null;}
   b.status=a.to;}
  b.updated_at=t;
  prEmit(ev,'BEHAVIOR_UPDATED',{type:'behavior',id:b.id,version:null},'known',t,a.to!==undefined?prData(from,a.to):null);
  return b.id;},
 /* a person's yes on something proposed or inferred. The one way src
    becomes user_confirmed. */
 confirm:function(P,a,t,ev,errs){
  var L=PR_KIND[a.kind];
  if(['behavior_objectives','evidence','outcomes'].indexOf(L)<0){
   errs.push('confirm takes a behavior, a piece of evidence or an outcome; a protocol is accepted'); return null;}
  var x=prFind(P,L,a.id); if(!x){errs.push('no '+a.kind+' is '+a.id); return null;}
  if(x.src!=='proposed'&&x.src!=='inferred'){errs.push('a '+a.kind+' that is '+x.src+' has nothing to confirm'); return null;}
  var from=x.src; x.src='user_confirmed'; x.approved_by={user:true, at:t};
  if(x.updated_at!==undefined)x.updated_at=t;
  prEmit(ev,{behavior_objectives:'BEHAVIOR_UPDATED',evidence:'EVIDENCE_RECORDED',outcomes:'OUTCOME_RECORDED'}[L],
   {type:a.kind,id:x.id,version:null},'user_confirmed',t,prData(from,'user_confirmed'));
  return x.id;},
 /* a protocol, generated (proposed, and waits for a yes) or built by the
    person (known, and accepted as they built it) */
 protocol_add:function(P,a,t,ev,errs){
  var gen=!!(a.generated_by&&a.generated_by.system);
  var src=prCreateSrc(a,errs,'a protocol');
  var id=a.id||practiceId('pr');
  if(prProto(P,id)){errs.push('a protocol '+id+' already exists; a change is a revision'); return null;}
  var stepIds=prSteps(P,id,a.steps,t,src,errs);
  var o=prNew('protocols',{version:1, class:a.class, status:gen?'proposed':'accepted',
   objective_id:a.objective_id==null?null:a.objective_id,
   target_patterns:{pattern_ids:a.target_patterns||[]}, steps:{step_ids:stepIds},
   conditions:a.conditions, schedule:a.schedule, progression:a.progression,
   verification:a.verification, evidence_requirements:a.evidence_requirements,
   adaptation_rules:a.adaptation_rules, moved_at:a.moved_at==null?null:a.moved_at,
   created_at:t, updated_at:t},src,t,{id:id,generated_by:a.generated_by,
   contract_version:a.contract_version, algorithm_version:a.algorithm_version});
  if(!gen)o.approved_by={user:true, at:t};
  P.protocols.push(o);
  var ref={type:'protocol',id:id,version:1};
  prEmit(ev,gen?'PROTOCOL_GENERATED':'PROTOCOL_ACCEPTED',ref,src,t);
  prPatDiff(ev,[],o.target_patterns.pattern_ids,ref,src,t);
  return id;},
 protocol_accept:function(P,a,t,ev,errs){
  var e=prProto(P,a.id); if(!e){errs.push('no protocol is '+a.id); return null;}
  var x=e.latest;
  if(x.status!=='proposed'){errs.push('protocol '+a.id+' version '+x.version+' is '+x.status+', not proposed'); return null;}
  x.status='accepted'; x.src='user_confirmed'; x.approved_by={user:true, at:t}; x.updated_at=t;
  prEmit(ev,'PROTOCOL_ACCEPTED',{type:'protocol',id:x.id,version:x.version},'user_confirmed',t,prData('proposed','accepted'));
  return x.id;},
 protocol_reject:function(P,a,t,ev,errs){
  var e=prProto(P,a.id); if(!e){errs.push('no protocol is '+a.id); return null;}
  var x=e.latest;
  if(x.status!=='proposed'){errs.push('protocol '+a.id+' version '+x.version+' is '+x.status+', not proposed'); return null;}
  x.status='rejected'; x.updated_at=t;
  prEmit(ev,'PROTOCOL_REJECTED',{type:'protocol',id:x.id,version:x.version},'known',t,prData('proposed','rejected'));
  return x.id;},
 /* A REVISION IS A NEW VERSION, and the old one is never written to again
    (rule 11, section 27). The new version starts from a copy of the latest
    and takes the changes; steps given are new step objects. Events that ran
    under the old version keep its number. Who revised it decides where it
    stands: the person's revision is accepted as they wrote it, a system's
    is proposed and waits. */
 protocol_revise:function(P,a,t,ev,errs){
  var e=prProto(P,a.id); if(!e){errs.push('no protocol is '+a.id); return null;}
  var why=a.reason||'modify';
  if(!PR_REVISE_EMIT[why]){errs.push('a revision is for '+Object.keys(PR_REVISE_EMIT).join(', ')+', not '+why); return null;}
  var old=e.latest, gen=!!(a.generated_by&&a.generated_by.system);
  var src=prCreateSrc(a,errs,'a revision');
  var nv=JSON.parse(JSON.stringify(old));
  nv.version=old.version+1; nv.created_at=t; nv.updated_at=t;
 /* a revision is written here and was not read across from anywhere, so it
    never inherits the version before it's moved_at (AVF-10) */
 if(nv.moved_at!==undefined)nv.moved_at=null;
  var m=prMeta(src,t,a); Object.keys(m).forEach(function(k){nv[k]=m[k];});
  nv.status=gen?'proposed':'accepted'; nv.approved_by=gen?{user:false,at:null}:{user:true,at:t};
  var ch=a.set||{};
  ['class','objective_id','conditions','schedule','progression','verification','evidence_requirements','adaptation_rules']
   .forEach(function(k){if(ch[k]!==undefined)nv[k]=prMerge(nv[k],ch[k]);});
  if(ch.target_patterns!==undefined)nv.target_patterns={pattern_ids:ch.target_patterns};
  if(ch.steps!==undefined)nv.steps={step_ids:prSteps(P,old.id,ch.steps,t,src,errs)};
  P.protocols.push(nv);
  var ref={type:'protocol',id:nv.id,version:nv.version};
  prEmit(ev,'PROTOCOL_VERSIONED',ref,src,t,prData(old.version,nv.version,{version:nv.version}));
  prEmit(ev,PR_REVISE_EMIT[why],ref,src,t,a.adaptation?prData(null,null,{adaptation:a.adaptation,classification:a.classification||null}):null);
  prPatDiff(ev,old.target_patterns.pattern_ids,nv.target_patterns.pattern_ids,ref,src,t);
  return nv.id;},
 ritual_create:function(P,a,t,ev,errs){
  var e=prProto(P,a.protocol_id);
  if(!e){errs.push('no protocol is '+a.protocol_id); return null;}
  if(!e.accepted){errs.push('protocol '+a.protocol_id+' has no accepted version, so there is nothing to schedule'); return null;}
  var src=prCreateSrc(a,errs,'a ritual');
  var r=prNew('rituals',{protocol_id:a.protocol_id, title:a.title, cadence:a.cadence||{type:'daily'},
   days:a.days, start_at:a.start_at==null?t:a.start_at, end_at:a.end_at==null?null:a.end_at,
   timer:a.timer, active:true, order:a.order==null?P.rituals.length:a.order, tags:a.tags,
   created_at:t, updated_at:t},src,t,a);
  P.rituals.push(r); prEmit(ev,'RITUAL_CREATED',{type:'ritual',id:r.id,version:null},src,t);
  return r.id;},
 ritual_pause:function(P,a,t,ev,errs){
  var r=prFind(P,'rituals',a.id); if(!r){errs.push('no ritual is '+a.id); return null;}
  if(!r.active){errs.push('ritual '+a.id+' is already paused'); return null;}
  r.active=false; r.updated_at=t;
  prEmit(ev,'RITUAL_PAUSED',{type:'ritual',id:r.id,version:null},'known',t,prData('active','paused'));
  return r.id;},
 /* section 30 has no resumed event. A paused ritual taking up again is the
    ritual starting, so it is RITUAL_STARTED, said here once. */
 ritual_resume:function(P,a,t,ev,errs){
  var r=prFind(P,'rituals',a.id); if(!r){errs.push('no ritual is '+a.id); return null;}
  if(r.active){errs.push('ritual '+a.id+' is already active'); return null;}
  if(r.end_at&&prDay(r.end_at)<prDay(t)&&!(a.set&&a.set.end_at!==undefined)){
   errs.push('ritual '+a.id+' ended; resuming it needs a new end'); return null;}
  if(a.set&&a.set.end_at!==undefined)r.end_at=a.set.end_at;
  r.active=true; r.updated_at=t;
  prEmit(ev,'RITUAL_STARTED',{type:'ritual',id:r.id,version:null},'known',t,prData('paused','active'));
  return r.id;},
 ritual_reschedule:function(P,a,t,ev,errs){
  var r=prFind(P,'rituals',a.id); if(!r){errs.push('no ritual is '+a.id); return null;}
  Object.keys(a.set||{}).forEach(function(k){
   if(PR_RIT_EDIT.indexOf(k)<0){errs.push('rescheduling does not change a ritual\'s '+k); return;}
   r[k]=prMerge(r[k],a.set[k]);});
  r.updated_at=t; prEmit(ev,'RITUAL_RESCHEDULED',{type:'ritual',id:r.id,version:null},'known',t);
  return r.id;},
 ritual_end:function(P,a,t,ev,errs){
  var r=prFind(P,'rituals',a.id); if(!r){errs.push('no ritual is '+a.id); return null;}
  r.active=false; r.end_at=t; r.updated_at=t;
  prEmit(ev,'RITUAL_COMPLETED',{type:'ritual',id:r.id,version:null},'known',t);
  return r.id;},
 /* one practice, scheduled. It runs the latest accepted version of its
    ritual's protocol, and that number is kept on it for ever. Section 30
    has no event for a practice scheduled; the ritual's creation is the
    decision, and this is its consequence. */
 event_schedule:function(P,a,t,ev,errs){
  var r=prFind(P,'rituals',a.ritual_id); if(!r){errs.push('no ritual is '+a.ritual_id); return null;}
  if(!r.active){errs.push('ritual '+a.ritual_id+' is paused, so nothing is scheduled on it'); return null;}
  var e=prProto(P,r.protocol_id); if(!e||!e.accepted){errs.push('ritual '+r.id+' has no accepted protocol to run'); return null;}
  var x=prNew('practice_events',{ritual_id:r.id, protocol_id:r.protocol_id, protocol_version:e.accepted.version,
   scheduled_at:a.scheduled_at||t, status:'scheduled',
   execution:{duration_seconds:null, steps_completed:0, steps_expected:e.accepted.steps.step_ids.length},
   created_at:t, updated_at:t},prSrcOf(a,'known'),t,a);
  P.practice_events.push(x);
  return x.id;},
 /* THE TRANSITION. The table decides; this applies what it allows and
    refuses what it does not, by name. */
 event_move:function(P,a,t,ev,errs){
  var x=prFind(P,'practice_events',a.id); if(!x){errs.push('no practice event is '+a.id); return null;}
  var tr=practiceTransition(x.status,a.to);
  if(!tr.ok){errs.push(tr.err); return null;}
  /* A MISS IS NOT WRITTEN WHILE THE DAY CAN STILL BE MARKED. The Ritual tab
     lets a person mark today or yesterday done (ritLog), so a practice
     scheduled yesterday is not missed until the day after. */
  if(a.to==='missed'&&prDay(t)-prDay(x.scheduled_at)<2){
   errs.push('a practice scheduled '+x.scheduled_at.slice(0,10)+' can still be marked until the end of the next day, so it is not missed yet'); return null;}
  var ex=x.execution, from=x.status;
  if(a.to==='started'&&!x.started_at)x.started_at=t;
  if(a.steps_completed!==undefined)ex.steps_completed=a.steps_completed;
  if(a.duration_seconds!==undefined)ex.duration_seconds=a.duration_seconds;
  if(a.to==='completed'){
   if(a.steps_completed===undefined)ex.steps_completed=ex.steps_expected;
   x.completed_at=t;}
  if(a.quality)x.quality=prMerge(x.quality,a.quality);
  x.status=a.to; x.updated_at=t;
  if(PR_EV_EMIT[a.to])prEmit(ev,PR_EV_EMIT[a.to],{type:'practice_event',id:x.id,version:null},prSrcOf(a,'known'),t,prData(from,a.to));
  return x.id;},
 evidence_record:function(P,a,t,ev,errs){
  var dflt=a.source==='user'?'known':'observed';
  var src=prCreateSrc({src:a.src||dflt, generated_by:a.generated_by},errs,'evidence');
  var f={timestamp:a.timestamp||t};
  ['source','type','dimension','context','pattern_id','protocol_id','ritual_id','goal_id','metric',
   'value','unit','before','after','later','confidence','notes','story_t','session_id','addrs'].forEach(function(k){if(a[k]!==undefined)f[k]=a[k];});
  var x=prNew('evidence',f,src,t,a);
  P.evidence.push(x);
  if(a.practice_event_id){
   var pe=prFind(P,'practice_events',a.practice_event_id);
   if(!pe){errs.push('no practice event is '+a.practice_event_id); return null;}
   var mismatch=prEvidenceEventMismatch(x,pe,prIndex(P));
   if(mismatch){errs.push(mismatch);return null;}
   pe.evidence_ids.push(x.id); pe.updated_at=t;}
  prEmit(ev,'EVIDENCE_RECORDED',{type:'evidence',id:x.id,version:null},src,t);
  return x.id;},
 outcome_record:function(P,a,t,ev,errs){
  var src=prCreateSrc({src:a.src||'known', generated_by:a.generated_by},errs,'an outcome');
  var x=prNew('outcomes',{goal_id:a.goal_id, timestamp:a.timestamp||t, metric:a.metric,
   before:a.before, current:a.current, target:a.target, status:a.status,
   evidence_ids:a.evidence_ids||[], notes:a.notes},src,t,a);
  /* Reject new explicit cross-goal links without rewriting older records. */
  var ix=prIndex(P), mismatch=prOutcomeGoalMismatch(x,ix);
  if(mismatch){errs.push(mismatch);return null;}
  P.outcomes.push(x);
  if(a.practice_event_id){
   var pe=prFind(P,'practice_events',a.practice_event_id);
   if(!pe){errs.push('no practice event is '+a.practice_event_id); return null;}
   if(pe.outcome_id){errs.push('practice event '+pe.id+' is already measured by outcome '+pe.outcome_id); return null;}
   var goal=prEventGoal(pe,ix);
   if(goal&&goal!==x.goal_id){errs.push('outcome goal does not match the practice event goal');return null;}
   for(var j=0;j<x.evidence_ids.length;j++){
    var item=ix.evidence[x.evidence_ids[j]];
    if(item){var why=prEvidenceEventMismatch(item,pe,ix);if(why){errs.push(why);return null;}}
   }
   pe.outcome_id=x.id; pe.updated_at=t;}
  prEmit(ev,'OUTCOME_RECORDED',{type:'outcome',id:x.id,version:null},src,t);
  return x.id;},
 /* THE PERSON'S DECISION ON AN ADAPTATION, section 24's last line. Pause
    is applied here because it is the ritual's own switch. Every other
    adaptation changes the protocol and is a revision, with this decision
    on the log ahead of it. */
 adapt:function(P,a,t,ev,errs){
  var inv=practiceInvestigate(a.classification);
  if(!inv.ok){errs.push(inv.err); return null;}
  if(PR_ADAPT.indexOf(a.adaptation)<0){errs.push('an adaptation is one of '+PR_ADAPT.join(', ')+', not '+a.adaptation); return null;}
  var r=prFind(P,'rituals',a.ritual_id); if(!r){errs.push('no ritual is '+a.ritual_id); return null;}
  var e=prProto(P,r.protocol_id);
  prEmit(ev,'PROTOCOL_ADAPTED',{type:'protocol',id:r.protocol_id,version:e&&e.accepted?e.accepted.version:null},'known',t,
   prData(null,null,{classification:a.classification, adaptation:a.adaptation}));
  if(a.adaptation==='pause'&&r.active){
   r.active=false; r.updated_at=t;
   prEmit(ev,'RITUAL_PAUSED',{type:'ritual',id:r.id,version:null},'known',t,prData('active','paused',{adaptation:'pause'}));}
  return r.id;}};
/* WHAT EACH ACTION TAKES. An argument it does not take is refused by name
   rather than ignored, because an ignored typo on an optional field is a
   write that silently did less than it was asked to. */
var PR_GEN_ARGS=['src','generated_by','contract_version','algorithm_version'];
var PR_ARGS={
 goal_create:['id','title','description','desired_outcome','conditions','start_at','target_at'].concat(PR_GEN_ARGS),
 goal_update:['id','set'], goal_status:['id','to'],
 behavior_define:['id','goal_id','behavior','description','frequency','duration','quantity','conditions',
  'quality_dimensions','priority'].concat(PR_GEN_ARGS),
 behavior_update:['id','set','to'], confirm:['kind','id'],
 protocol_add:['id','class','objective_id','target_patterns','steps','conditions','schedule','progression',
  'verification','evidence_requirements','adaptation_rules','moved_at'].concat(PR_GEN_ARGS),
 protocol_accept:['id'], protocol_reject:['id'],
 protocol_revise:['id','reason','set','adaptation','classification'].concat(PR_GEN_ARGS),
 ritual_create:['id','protocol_id','title','cadence','days','start_at','end_at','timer','order','tags','src'],
 ritual_pause:['id'], ritual_resume:['id','set'], ritual_reschedule:['id','set'], ritual_end:['id'],
 event_schedule:['id','ritual_id','scheduled_at','src'],
 event_move:['id','to','steps_completed','duration_seconds','quality','src'],
 evidence_record:['id','source','type','dimension','timestamp','context','pattern_id','protocol_id','ritual_id',
  'goal_id','metric','value','unit','before','after','later','confidence','notes','story_t','session_id','addrs','practice_event_id','src','generated_by'],
 outcome_record:['id','goal_id','timestamp','metric','before','current','target','status','evidence_ids','notes',
  'practice_event_id','src','generated_by'],
 adapt:['ritual_id','classification','adaptation']};
/* and what a step given to a protocol may say. Its protocol and its place
   in the order are the protocol's to set. */
var PR_STEP_ARGS=['id','type','instruction','duration','quantity','condition','completion_rule','evidence_rule','practice'];
function practiceDo(P,act,a,now){
 var t=now||new Date().toISOString(), errs=[], ev=[];
 var base=P||practiceBlank();
 if(!PR_ACT[act])return {ok:false, errs:['no practice action is named '+act], P:base};
 Object.keys(a||{}).forEach(function(k){
  if(PR_ARGS[act].indexOf(k)<0)errs.push(act+' does not take '+k);});
 if(act==='protocol_add'||act==='protocol_revise'){
  var ss=act==='protocol_add'?(a&&a.steps):(a&&a.set&&a.set.steps);
  (Array.isArray(ss)?ss:[]).forEach(function(s,i){
   if(s&&typeof s==='object')Object.keys(s).forEach(function(k){
    if(PR_STEP_ARGS.indexOf(k)<0)errs.push('steps['+i+'] does not take '+k);});});}
 if(errs.length)return {ok:false, errs:errs, P:base};
 var Q=JSON.parse(JSON.stringify(base)), id=null;
 try{ id=PR_ACT[act](Q,a||{},t,ev,errs); }
 catch(e){ errs.push(act+' failed: '+((e&&e.message)||'error')); }
 if(errs.length)return {ok:false, errs:errs, P:base};
 ev.forEach(function(x){x.seq=Q.log.length+1; Q.log.push(x);});
 var V=practiceValidate(errs,Q,'practice');
 if(errs.length)return {ok:false, errs:errs, P:base};
 return {ok:true, P:V, id:id, events:ev.map(function(x){return JSON.parse(JSON.stringify(x));})};}

/* the practice event table, asked directly, refusing by name */
function practiceTransition(from,to){
 if(PR_EV_ST.indexOf(from)<0)return {ok:false, err:'no practice status is '+from};
 if(PR_EV_ST.indexOf(to)<0)return {ok:false, err:'no practice status is '+to};
 if(PR_FLOW[from].indexOf(to)<0)
  return {ok:false, err:'a practice that is '+from+' cannot become '+to
   +(PR_FLOW[from].length?', only '+PR_FLOW[from].join(', '):', it is where that practice ended')};
 return {ok:true, err:null};}

/* ============================================================
   READS. Pure functions of the practice object. Nothing here is stored.
   ============================================================ */
/* THE MISS PATH, section 25. Missed runs back from the newest practice of a
   ritual; a skip is a choice and neither counts nor breaks the run; a
   practice that happened at all, completed or partial, ends it. At the
   threshold the stage is investigate, and after the person has decided an
   adaptation on this ritual's protocol it is adapt. Nothing here reads a
   reason into the run: that is the person's to give. */
function practiceMissRead(P,ritualId){
 var r=prFind(P,'rituals',ritualId); if(!r)return null;
 var evs=P.practice_events.filter(function(x){return x.ritual_id===ritualId;})
  .sort(function(a,b){return Date.parse(b.scheduled_at)-Date.parse(a.scheduled_at);});
 var run=0, last=null;
 for(var i=0;i<evs.length;i++){
  var s=evs[i].status;
  if(s==='missed'){run++; if(!last)last=evs[i].scheduled_at; continue;}
  if(s==='skipped'||s==='scheduled'||s==='available')continue;
  break;}
 var adapted=last&&P.log.some(function(x){return x.type==='PROTOCOL_ADAPTED'&&x.ref.id===r.protocol_id&&Date.parse(x.at)>=Date.parse(last);});
 return {ritual_id:ritualId, run:run, at:PR_MISS_AT,
  stage:!run?null:(adapted?'adapt':(run>=PR_MISS_AT?'investigate':'missed')),
  /* stated so no caller can put it any other way */
  motivation:false};}
/* the person's classification of a miss, and what it proposes */
function practiceInvestigate(cls){
 if(typeof cls==='string'&&PR_MOTIVE.indexOf(cls.toLowerCase())>=0)
  return {ok:false, err:'a miss is not read as a failure of motivation, so '+cls
   +' is not a classification (rule 12); the eleven are '+PR_MISS.join(', ')};
 if(PR_MISS.indexOf(cls)<0)return {ok:false, err:'a miss is classified as one of '+PR_MISS.join(', ')+', not '+cls};
 return {ok:true, classification:cls, decided_by:'user',
  proposals:PR_MISS_PROPOSE[cls].map(function(k){return {adaptation:k, src:'proposed'};})};}
/* EFFECT AND AFFECT, side by side and never summed (section 13, rule 15).
   Affect is also what a practice event's quality carries, which is the
   person's report of how it felt. f filters by goal, protocol, ritual or
   one practice event. */
function practiceEffectAffect(P,f){
 f=f||{};
 var ix=prIndex(P), pick=null;
 if(f.practice_event_id){var pe=ix.practice_events[f.practice_event_id]; pick={}; (pe?pe.evidence_ids:[]).forEach(function(id){pick[id]=1;});}
 var out={effect:{n:0, ids:[]}, affect:{n:0, ids:[], quality:[]}};
 P.evidence.forEach(function(e){
  if(pick&&(!pick[e.id]||!pe||prEvidenceEventMismatch(e,pe,ix)))return;
  if(f.goal_id&&e.goal_id!==f.goal_id)return;
  if(f.protocol_id&&e.protocol_id!==f.protocol_id)return;
  if(f.ritual_id&&e.ritual_id!==f.ritual_id)return;
  var b=out[e.dimension]; b.n++; b.ids.push(e.id);});
 P.practice_events.forEach(function(x){
  if(f.practice_event_id&&x.id!==f.practice_event_id)return;
  if(f.ritual_id&&x.ritual_id!==f.ritual_id)return;
  if(f.protocol_id&&x.protocol_id!==f.protocol_id)return;
  if(f.goal_id)return;
  var q=x.quality, any=Object.keys(q).some(function(k){return q[k]!==null;});
  if(any)out.affect.quality.push({practice_event_id:x.id, quality:JSON.parse(JSON.stringify(q))});});
 return out;}
/* WHAT AN OUTCOME COULD HONESTLY SAY OF ONE PRACTICE. Unclear, unless
   there is effect evidence linked to it, and even then this does not say
   improved: the direction of a metric is the person's to read, so the
   answer is that it is theirs. A completed practice with nothing linked to
   it is unclear, which is rule 4 as a function. */
/* This is the read boundary, not a rewrite of an older evidence row.
   A negative report stays evidence against, and verification stays the
   person's answer, never support for an outcome claiming change. */
function prEventOutcomeSupport(e,pe,ix){
 return !!(e&&!prIsVerify(e)&&e.type!=='negative'&&e.dimension==='effect'&&e.metric!==PR_COMPLETION&&!prEvidenceEventMismatch(e,pe,ix));
}
function practiceOutcomeRead(P,peId){
 var ix=prIndex(P), x=ix.practice_events[peId]; if(!x)return null;
 var eff=x.evidence_ids.filter(function(id){var e=ix.evidence[id];
  return prEventOutcomeSupport(e,x,ix);});
 if(!eff.length)return {status:'unclear', evidence:[],
  because:x.status==='completed'?'it was completed and nothing records what changed':'nothing records what changed'};
 return {status:null, evidence:eff, because:'there is evidence of effect, and whether it improved is read by the person'};}
/* the stage after a status, read off what is linked, never stored */
function practiceStage(P,peId){
 var ix=prIndex(P), x=ix.practice_events[peId]; if(!x)return null;
 var outcome=ix.outcomes[x.outcome_id], goal=prEventGoal(x,ix);
 if(outcome&&(!goal||outcome.goal_id===goal)&&!prOutcomeGoalMismatch(outcome,ix)&&
    !(outcome.evidence_ids||[]).some(function(id){var e=ix.evidence[id];return e&&prEvidenceEventMismatch(e,x,ix);})&&
    (outcome.status==='unclear'||(outcome.evidence_ids||[]).some(function(id){return prEventOutcomeSupport(ix.evidence[id],x,ix); })))return 'outcome';
 if(x.evidence_ids.length){
  var obs=x.evidence_ids.some(function(id){var e=ix.evidence[id]; return e&&!prIsVerify(e)&&!prEvidenceEventMismatch(e,x,ix)&&e.source!=='user';});
  var real=x.evidence_ids.some(function(id){var e=ix.evidence[id]; return e&&!prIsVerify(e)&&!prEvidenceEventMismatch(e,x,ix)&&e.metric!==PR_COMPLETION;});
  /* a person's own note that it ran verifies nothing; only an observation
     does, and only evidence that is not a completion is evidence */
  if(real)return 'evidence';
  if(obs)return 'verified';}
 return x.status;}

/* A goal-scoped, read-only longitudinal evidence projection. These are
   trailing UTC 24-hour windows, not a claim to reconstruct a historical
   state or certify a 30/60/90-day milestone. The caller supplies asOf.
   Read only recorded measurements, never infer a direction from a number,
   completion from a schedule, or integration from internal change.
   No text, notes, context labels, credentials or record writes. */
function practiceLongitudinalRead(P,goalId,asOf){
 var end=typeof asOf==='string'?Date.parse(asOf):NaN;
 if(!P||!Array.isArray(P.goals)||!isFinite(end)||typeof goalId!=='string')return {ok:false,why:'goal and explicit readable as-of time required'};
 var ix=prIndex(P), goal=ix.goals[goalId];
 if(!goal)return {ok:false,why:'no such goal'};
 var ms=function(v){return typeof v==='string'?Date.parse(v):NaN;};
 var valid=function(v){return typeof v==='number'&&isFinite(v)?v:null;};
 var beforeEnd=function(v){var n=ms(v);return isFinite(n)&&n<=end;};
 if(!beforeEnd(goal.created_at))return {ok:false,why:'goal was not recorded by as-of time'};
 var eventLinks=Object.create(null), selected=[];
 P.practice_events.forEach(function(pe){
  if(prEventGoal(pe,ix)!==goalId||!beforeEnd(pe.created_at))return;
  selected.push(pe);
  /* A later edit means we cannot reconstruct the earlier link set. */
  if(!beforeEnd(pe.updated_at))return;
  pe.evidence_ids.forEach(function(id){var e=ix.evidence[id];
   if(e&&!prEvidenceEventMismatch(e,pe,ix))eventLinks[id]=true;});
 });
 var evidence=P.evidence.filter(function(e){
  if(!beforeEnd(e.timestamp)||e.goal_id&&e.goal_id!==goalId)return false;
  return e.goal_id===goalId||eventLinks[e.id]===true;
 });
 var scopedEvidence=Object.create(null);
 evidence.forEach(function(e){scopedEvidence[e.id]=true;});
 var windows=[30,60,90].map(function(days){
  var start=end-days*86400000, inWindow=function(v){var n=ms(v);return isFinite(n)&&n>start&&n<=end;};
  var fidelity={scheduled:0,attempted:0,completed:0,partial:0,missed:0,skipped:0,interrupted:0,statusUnknown:0,qualityReported:0,eventRefs:[]};
  var dimensions={internal:[],behavioral:[],contextual:[],outcome:[]}, negative=[], completion=[], other=[], contexts=Object.create(null);
  var patterns=Object.create(null), unassignedPatternEvidenceRefs=[], missedRefs=[], verificationRefs=[];
  selected.forEach(function(pe){
   if(!inWindow(pe.scheduled_at))return;
   fidelity.scheduled++; fidelity.eventRefs.push(pe.id);
   if(!beforeEnd(pe.updated_at)){fidelity.statusUnknown++;return;}
   if(beforeEnd(pe.started_at))fidelity.attempted++;
   if(pe.status==='completed'&&beforeEnd(pe.completed_at))fidelity.completed++;
   else if(['partial','missed','skipped','interrupted'].indexOf(pe.status)>=0){
    fidelity[pe.status]++; if(pe.status==='missed')missedRefs.push(pe.id);
   }
   if(pe.quality&&valid(pe.quality.self_reported_quality)!==null)fidelity.qualityReported++;
  });
  evidence.forEach(function(e){
   if(!inWindow(e.timestamp))return;
   if(e.metric===PR_COMPLETION){completion.push(e.id);return;}
   if(prIsVerify(e)){verificationRefs.push(e.id);return;}
   var patternId=practicePatternOk(e.pattern_id)?e.pattern_id:null;
   var row={id:e.id,at:e.timestamp,dimension:e.dimension,patternId:patternId,
    metric:typeof e.metric==='string'?e.metric:null,unit:typeof e.unit==='string'?e.unit:null,
    before:valid(e.before),after:valid(e.after),later:valid(e.later),value:valid(e.value)};
   if(patternId===null)unassignedPatternEvidenceRefs.push(e.id);
   else (patterns[patternId]||(patterns[patternId]=[])).push(e.id);
   if(e.type==='negative')negative.push(row);
   else if(Object.prototype.hasOwnProperty.call(dimensions,e.type))dimensions[e.type].push(row);
   else other.push(row);
   if(typeof e.context==='string'&&e.context.trim())contexts[e.context]=true;
  });
  var outcomes=[], excludedOutcomeRefs=[], changeByPattern=Object.create(null), contextByPattern=Object.create(null);
  var confirmed=function(x){return x&&(x.src==='known'||x.src==='observed'||x.src==='user_confirmed'&&x.approved_by&&x.approved_by.user===true)&&!(x.generated_by&&x.generated_by.system&&!(x.approved_by&&x.approved_by.user===true));};
  P.outcomes.forEach(function(o){
   if(o.goal_id!==goalId||!inWindow(o.timestamp))return;
   var usable=(o.evidence_ids||[]).filter(function(id){var e=ix.evidence[id];return e&&beforeEnd(e.timestamp)&&ms(e.timestamp)<=ms(o.timestamp)&&scopedEvidence[id]===true&&e.type!=='negative'&&e.dimension==='effect'&&e.metric!==PR_COMPLETION&&!prIsVerify(e);});
   if(prOutcomeGoalMismatch(o,ix)||(o.status!=='unclear'&&!usable.length)){excludedOutcomeRefs.push(o.id);return;}
   outcomes.push({id:o.id,at:o.timestamp,reportedStatus:o.status,evidenceRefs:usable,before:valid(o.before),current:valid(o.current),target:valid(o.target)});
   if(!confirmed(o)||!usable.length||usable.length!==(o.evidence_ids||[]).length)return;
   /* Do not assign a goal-level verdict to multiple patterns or dimensions.
      Only an explicit, homogeneous, in-window measurement can carry it. */
   var first=ix.evidence[usable[0]];
   if(!usable.every(function(id){var e=ix.evidence[id];return confirmed(e)&&inWindow(e.timestamp)&&practicePatternOk(e.pattern_id)&&e.pattern_id===first.pattern_id&&e.type===first.type&&e.metric&&e.metric===o.metric&&e.unit===first.unit&&Object.prototype.hasOwnProperty.call(dimensions,e.type);}))return;
   /* A direction report cannot be distributed across distinct contexts.
      Retain context labels only inside this local read. */
   if(first.type==='internal'||first.type==='behavioral'){
    var cp=contextByPattern[first.pattern_id]||(contextByPattern[first.pattern_id]={internal:Object.create(null),behavioral:Object.create(null)});
    var key=JSON.stringify([first.metric,first.unit]);
    var series=cp[first.type][key]||(cp[first.type][key]={contexts:Object.create(null),ambiguous:false});
    var label=first.context;
    if(typeof label!=='string'||!label.trim()||!usable.every(function(id){return ix.evidence[id].context===label;}))series.ambiguous=true;
    else {
     var ctx=series.contexts[label]||(series.contexts[label]=[]);
     usable.forEach(function(id){ctx.push({status:o.status,outcomeRef:o.id,evidenceRef:id});});
    }
   }
   usable.forEach(function(id){var e=ix.evidence[id];
    var group=changeByPattern[e.pattern_id]||(changeByPattern[e.pattern_id]={internal:[],behavioral:[],contextual:[],outcome:[]});
    group[e.type].push({status:o.status,outcomeRef:o.id,evidenceRef:id});
   });
  });
  var changeSignals=[];
  Object.keys(changeByPattern).sort().forEach(function(id){
   var group=changeByPattern[id];
   var all=function(kind,status){return group[kind].length>0&&group[kind].every(function(x){return x.status===status;});};
   var classification=null, refs=[];
   if(all('behavioral','improved')){classification='BEHAVIORAL_CHANGE';refs=group.behavioral;}
   else if(all('internal','improved')&&all('behavioral','unchanged')&&all('outcome','unchanged')&&(!group.contextual.length||all('contextual','unchanged'))){
    classification='INTERNAL_CHANGE_ONLY';refs=group.internal.concat(group.behavioral,group.outcome,group.contextual);
   }
   if(classification)changeSignals.push({classification:classification,patternId:id,scope:'recorded_reported_direction',
    outcomeRefs:refs.map(function(x){return x.outcomeRef;}),evidenceRefs:refs.map(function(x){return x.evidenceRef;})});
  });
  var contextSignals=[];
  Object.keys(contextByPattern).sort().forEach(function(id){
   var cp=contextByPattern[id], ik=Object.keys(cp.internal), bk=Object.keys(cp.behavioral);
   /* No arbitrary metric selection or cross-unit comparison. */
   if(ik.length!==1||bk.length!==1)return;
   var a=cp.internal[ik[0]], b=cp.behavioral[bk[0]], labels=Object.keys(a.contexts);
   if(a.ambiguous||b.ambiguous||labels.length<2||labels.length!==Object.keys(b.contexts).length||!labels.every(function(k){return Object.prototype.hasOwnProperty.call(b.contexts,k);}))return;
   var improved=0, limited=0, refs=[];
   var coherent=labels.every(function(k){
    var x=a.contexts[k], y=b.contexts[k];
    var all=function(z,status){return z.length>0&&z.every(function(r){return r.status===status;});};
    if(all(x,'improved')&&all(y,'improved'))improved++;
    else if((all(x,'unchanged')||all(x,'worsened'))&&(all(y,'unchanged')||all(y,'worsened')))limited++;
    else return false;
    x.forEach(function(r){refs.push(r);});y.forEach(function(r){refs.push(r);});return true;
   });
   if(!coherent||!improved)return;
   var classification=improved===labels.length?'CONTEXTUAL_TRANSFER':improved===1&&limited===labels.length-1?'CONTEXT_SPECIFIC':null;
   if(classification)contextSignals.push({classification:classification,patternId:id,scope:'recorded_internal_and_behavioral_contexts',
    comparedContexts:labels.length,improvedContexts:improved,outcomeRefs:refs.map(function(r){return r.outcomeRef;}),evidenceRefs:refs.map(function(r){return r.evidenceRef;})});
  });
  /* Opposing changes suggest investigation, not proof of replacement.
     Require paired charge/intensity measurements at the same recorded
     instant, context and unit, with concordant explicit verdicts. */
  var replacementSignals=[], paired=Object.create(null);
  Object.keys(contextByPattern).sort().forEach(function(id){
   var cp=contextByPattern[id], keys=Object.keys(cp.internal);
   var namespace=id.indexOf('addr:')===0?'addr':'fetter';
   if(namespace==='addr'&&id!=='addr:'+Number(id.slice(5)))return;
   if(keys.length!==1)return;
   var series=cp.internal[keys[0]], identity=JSON.parse(keys[0]);
   if(series.ambiguous||['charge','intensity'].indexOf(identity[0])<0||typeof identity[1]!=='string'||!identity[1].trim())return;
   Object.keys(series.contexts).forEach(function(label){
    var rows=series.contexts[label], status=rows[0].status;
    if(['improved','worsened'].indexOf(status)<0||!rows.every(function(r){
     var e=ix.evidence[r.evidenceRef], before=valid(e.before), after=valid(e.after);
     return r.status===status&&before!==null&&after!==null&&(status==='improved'?after<before:after>before);
    }))return;
    rows.forEach(function(r){
     var e=ix.evidence[r.evidenceRef], key=JSON.stringify([namespace,identity[0],identity[1],label,ms(e.timestamp)]);
     var bucket=paired[key]||(paired[key]={improved:Object.create(null),worsened:Object.create(null),at:e.timestamp});
     var group=bucket[status][id]||(bucket[status][id]=[]);
     group.push(r);
    });
   });
  });
  Object.keys(paired).sort().forEach(function(key){
   var b=paired[key], weak=Object.keys(b.improved), strong=Object.keys(b.worsened);
   if(weak.length!==1||strong.length!==1||weak[0]===strong[0])return;
   var refs=b.improved[weak[0]].concat(b.worsened[strong[0]]);
   replacementSignals.push({classification:'PATTERN_REPLACEMENT',status:'CANDIDATE',
    scope:'opposing_recorded_charge_trajectories',weakeningPatternId:weak[0],strengtheningPatternId:strong[0],at:b.at,
    evidenceRefs:refs.map(function(r){return r.evidenceRef;}),outcomeRefs:refs.map(function(r){return r.outcomeRef;})});
  });
  return {days:days,fromExclusive:new Date(start).toISOString(),through:new Date(end).toISOString(),fidelity:fidelity,
   dimensions:dimensions,negativeEvidence:negative,completionEvidenceRefs:completion,otherEvidence:other,
   distinctReportedContexts:Object.keys(contexts).length,reportedOutcomes:outcomes,excludedOutcomeRefs:excludedOutcomeRefs,
   patternEvidence:Object.keys(patterns).sort().map(function(id){return {patternId:id,evidenceRefs:patterns[id]};}),
   unassignedPatternEvidenceRefs:unassignedPatternEvidenceRefs,
   verificationEvidenceRefs:verificationRefs,changeSignals:changeSignals,contextSignals:contextSignals,replacementSignals:replacementSignals,
   /* These are recorded signals, not a verdict about overall change. */
   failureSignals:[{classification:'LOW_INTERVENTION_FIDELITY',scope:'recorded_missed_event',eventRefs:missedRefs},
    {classification:'NEGATIVE_EVIDENCE',scope:'recorded_negative_evidence',evidenceRefs:negative.map(function(e){return e.id;})}]
    .filter(function(signal){return (signal.eventRefs||signal.evidenceRefs).length>0;}),
   integration:'NOT_ASSESSED',causation:'NOT_ASSESSED',contextTransfer:'NOT_ASSESSED',replacement:'NOT_ASSESSED'};
 });
 return {ok:true,goalId:goalId,asOf:new Date(end).toISOString(),scope:'RECORDED_EVIDENCE_ONLY',windows:windows};
}

/* ============================================================
   THE RELEASE PROTOCOL CALLS THE RELEASE ENGINE (section 8, rule 8).
   Nothing about a release is decided here. The plan is meterPlan's, at the
   cap meterBudget allows, or meterRerunPlan's for a rerun, which is free;
   the run is the release card's (relPick and relCoolDown in
   ui/release.js); whether a line was opened is meter.unique's to say. The
   channels are the release card's own list (CHAN in ui/release.js), passed
   in by the host, so that table stays in the one place it lives.
   ============================================================ */
function practiceReleaseAddrs(P,protocolId){
 var e=prProto(P,protocolId); if(!e||!e.accepted)return null;
 if(e.accepted.class!=='release')return null;
 return e.accepted.target_patterns.pattern_ids.filter(function(x){return /^addr:/.test(x);})
  .map(function(x){return +x.slice(5);});}
function practiceReleasePlan(p,protocolId,chans,mode){
 var P=(p&&p.practice)||practiceBlank();
 var ids=practiceReleaseAddrs(P,protocolId);
 if(!ids)return {ok:false, err:'protocol '+protocolId+' is not an accepted release protocol', keys:[]};
 if(mode==='rerun')
  return {ok:true, mode:'rerun', addrs:ids, cap:RUN_MAX, keys:meterRerunPlan(p,ids,chans,RUN_MAX)};
 var cap=meterBudget(p).cap;
 if(cap<=0)return {ok:true, mode:'new', addrs:ids, cap:0, keys:[], because:'nothing is left to open on this plan'};
 return {ok:true, mode:'new', addrs:ids, cap:cap, keys:meterPlan(p,ids,chans,cap)};}
/* which of a plan's lines the meter holds as opened. The verification a
   release step gets is this, observed, and never a person's say so. */
function practiceReleaseVerify(p,keys){
 var have={}; ((p&&p.meter&&p.meter.unique)||[]).forEach(function(k){have[k]=1;});
 var open=[], not=[];
 (keys||[]).forEach(function(k){(have[k]?open:not).push(k);});
 return {open:open, not:not, all:(keys||[]).length>0&&!not.length};}

/* ============================================================
   THE TRACE INTENTS. Every practice object connects to the graph (rule 6)
   and nothing here calls the graph. Each intent is
   {from:{type,id}, to:{type,id}, edge, src}, typed from section 16, edged
   from section 17, sourced from section 26. The graph's traceApply takes
   the list.

   Section 15 names its edges both ways (targets and addressed_by, measures
   and measured_by); section 17 names one direction, so each fact is one
   intent in the direction section 17 has a word for: a ritual executes a
   protocol, a pattern obstructs a goal. One fact, one edge.

   src is the provenance of the object that states the link. A link nobody
   stated, a pattern standing in the way of a goal because a protocol for
   that goal targets it, is inferred, and says so.
   ============================================================ */
function practiceTraceIntents(P){
 P=(P&&P.goals)?P:((P&&P.practice)||practiceBlank());
 var ix=prIndex(P), out=[], seen={};
 var put=function(ft,fi,tt,ti,edge,src){
  var k=ft+':'+fi+'>'+tt+':'+ti+'>'+edge+'>'+src; if(seen[k])return; seen[k]=1;
  out.push({from:{type:ft,id:fi}, to:{type:tt,id:ti}, edge:edge, src:src});};
 P.behavior_objectives.forEach(function(b){put('goal',b.goal_id,'behavior',b.id,'requires',b.src);});
 P.protocols.forEach(function(x){
  if(x.status==='rejected')return;
  x.target_patterns.pattern_ids.forEach(function(pp){put('protocol',x.id,'pattern',pp,'targets',x.src);});
  if(x.objective_id){
   put('protocol',x.id,'behavior',x.objective_id,'implements',x.src);
   var b=ix.behavior_objectives[x.objective_id];
   if(b)x.target_patterns.pattern_ids.forEach(function(pp){put('pattern',pp,'goal',b.goal_id,'obstructs','inferred');});}});
 P.rituals.forEach(function(r){put('ritual',r.id,'protocol',r.protocol_id,'executes',r.src);});
 P.practice_events.forEach(function(x){
  put('ritual',x.ritual_id,'practice_event',x.id,'produces',x.src);
  x.evidence_ids.forEach(function(id){var e=ix.evidence[id];
   if(e&&!prIsVerify(e))put('practice_event',x.id,'evidence',id,'produces',e.src);});
  if(x.outcome_id&&ix.outcomes[x.outcome_id])put('practice_event',x.id,'outcome',x.outcome_id,'produces',ix.outcomes[x.outcome_id].src);});
 /* a release verification is never an edge, see RV_METRIC: no evidence node
    is made for it, so it cannot read as support, and the graph does not
    count it as evidence bearing on nothing either */
 /* AND A POINT EMBODIED IS NEVER SUPPORT FOR THE PATTERN THERE (AVF-09,
    embodyDid in engine/ladder.js). Its pattern_id only says which of the
    seven points the person acted at, so the act read as "evidence supports"
    the address would be the graph saying that doing the brave thing proves
    the fear, the same inversion the release verification above is kept out
    for. It stays evidence, and an outcome may still cite it. */
 P.evidence.forEach(function(e){
  if(typeof EMB_METRIC==='string'&&e.metric===EMB_METRIC)return;
  if(e.pattern_id&&!prIsVerify(e))put('evidence',e.id,'pattern',e.pattern_id,e.type==='negative'?'contradicts':'supports',e.src);});
 P.outcomes.forEach(function(o){
  o.evidence_ids.forEach(function(id){var e=ix.evidence[id];
   if(e&&!prIsVerify(e))put('evidence',id,'outcome',o.id,e.type==='negative'?'contradicts':'supports',e.src);});
  put('outcome',o.id,'goal',o.goal_id,'measures',o.src);});
 return out;}
function practiceIntentOk(i){
 return !!(i&&i.from&&i.to&&PR_NODE.indexOf(i.from.type)>=0&&PR_NODE.indexOf(i.to.type)>=0
  &&typeof i.from.id==='string'&&i.from.id&&typeof i.to.id==='string'&&i.to.id
  &&PR_EDGE.indexOf(i.edge)>=0&&PR_SRC.indexOf(i.src)>=0);}

/* ============================================================
   THE MIGRATION, STATED AND NOT RUN. What the Ritual tab keeps today maps
   into these objects like this, and the gate holds it to it:

     a plan (the side store, ritPlans)   one Protocol v1 and one Ritual.
                                         A plan with rel is a release
                                         protocol on addr:rel, a release
                                         step first; any other is custom,
                                         because no track maps to a class
                                         without a diagnosis nothing made.
                                         Its practices are behavior steps
                                         naming the library row. Both are
                                         user_confirmed: a person pressed
                                         Start on each.
     a day entry (p.rituals)             one PracticeEvent on the plan with
                                         the same steps covering that day.
                                         done stamped or true: completed,
                                         known. done false and the late mark
                                         window shut: missed, observed. done
                                         false and still markable:
                                         scheduled. no done key, written
                                         before done existed: completed,
                                         inferred, which is ledgerRead's
                                         reading and says it is a reading.
     an entry no plan covers             grouped by its steps under a
                                         protocol and ritual of its own,
                                         inferred, inactive. Nothing is
                                         dropped.

   What is lost and said so: a done stamp does not say whether a press or a
   finished release wrote it (ritMarkOn writes both), so a release that
   marked a day reads as known and not as observed. The log starts empty:
   writing events dated in the past would be inventing a history.

   p is never written. The plans are the host's to read and pass in.
   ============================================================ */
function practiceFromLegacy(p,plans,now){
 var t=now||new Date().toISOString(), today=prDay(t), P=practiceBlank(), notes=[];
 /* a plan, and an entry no plan covers, were each started by a press, so
    the protocol and ritual made from them carry the person's yes. A
    practice event carries none: it is what happened, not a thing agreed. */
 var meta=function(src,at,yes){return {schema_version:PRACTICE_SCHEMA_V, src:src,
  generated_by:{system:null,model_version:null,timestamp:null},
  approved_by:{user:!!yes, at:yes?at:null},
  contract_version:null, algorithm_version:null};};
 var put=function(L,o,m){Object.keys(m).forEach(function(k){o[k]=m[k];}); P[L].push(o); return o;};
 var key=function(steps){return (steps||[]).join('+');};
 var prac=function(k){for(var i=0;i<PRACTICE.length;i++)if(PRACTICE[i].k===k)return PRACTICE[i]; return null;};
 var made=function(pid,steps,rel,at,src,title,on,tm,from,end,active,tags,order,cls){
  var sids=[], seq=0;
  if(rel!=null){seq++; sids.push(put('protocol_steps',{id:pid+'_s'+seq, protocol_id:pid, sequence:seq, type:'release',
   instruction:BY[rel]?String(BY[rel].k):'', duration:{value:null,unit:null}, quantity:{value:null,unit:null},
   condition:null, completion_rule:null, evidence_rule:null, practice:null},meta(src,at,true)).id);}
  steps.forEach(function(k){var pr=prac(k); seq++;
   sids.push(put('protocol_steps',{id:pid+'_s'+seq, protocol_id:pid, sequence:seq, type:'behavior',
    instruction:pr?pr.nm:'', duration:{value:pr?pr.min:null,unit:pr?'min':null}, quantity:{value:null,unit:null},
    condition:null, completion_rule:null, evidence_rule:null, practice:pr?k:null},meta(src,at,true)).id);});
  put('protocols',{id:pid, version:1, class:cls, status:'accepted', objective_id:null,
   target_patterns:{pattern_ids:rel!=null&&BY[rel]?['addr:'+rel]:[]}, steps:{step_ids:sids},
   conditions:{when:[],where:[],with_whom:[]}, schedule:{cadence:null,duration:null},
   progression:{enabled:false,progression_id:null}, verification:{required:false,verification_type:''},
   evidence_requirements:{evidence_types:[]}, adaptation_rules:{rule_ids:[]},
   created_at:at, updated_at:at},meta(src,at,true));
  return put('rituals',{id:'r_'+pid, protocol_id:pid, title:title||'A ritual',
   cadence:{type:on?'selected_days':'daily'}, days:on?on.map(function(d){return PR_DAYS[d];}):[],
   start_at:from, end_at:end, timer:{enabled:!!tm, duration_seconds:tm?tm*60:null},
   active:active, order:order, tags:tags||[], created_at:at, updated_at:at},meta(src,at,true));};
 var name=function(steps){return steps.map(function(k){var pr=prac(k); return pr?pr.nm:'';}).filter(Boolean).join(', ');};
 var byPlan=[];
 (plans||[]).forEach(function(pl,i){
  var pid='pr_mig_'+String(pl.id).replace(/[^A-Za-z0-9_.:-]/g,'');
  var s0=prDay(pl.from);
  var end=pl.stop||(pl.days?new Date(Date.parse(pl.from)+pl.days*86400000).toISOString():null);
  var active=!pl.stop&&(pl.days===0||today<s0+pl.days);
  var rel=(pl.rel!=null&&BY[pl.rel])?pl.rel:null;
  if(pl.rel!=null&&rel===null)notes.push('plan '+pl.id+' names address '+pl.rel+', which is not in the node table, so it is custom');
  var r=made(pid,pl.steps,rel,pl.from,'user_confirmed',name(pl.steps),pl.on,pl.tm,pl.from,end,active,
   (pl.tags||[]).filter(function(b){return BANDS.indexOf(b)>=0;}),i,rel!==null?'release':'custom');
  byPlan.push({pl:pl, r:r, k:key(pl.steps), s0:s0, stop:pl.stop?prDay(pl.stop):null});});
 var orphan={}, entryMap=[];
 ((p&&p.rituals)||[]).forEach(function(x,i){
  if(!x||typeof x!=='object'){entryMap.push(null); notes.push('rituals['+i+'] is not an entry and is left'); return;}
  var d=prDay(x.t), k=key(x.steps), hit=null;
  for(var j=0;j<byPlan.length;j++){var b=byPlan[j];
   if(b.k===k&&d>=b.s0&&(b.stop===null||d<b.stop)){hit=b.r; break;}}
  if(!hit)for(var j2=0;j2<byPlan.length;j2++)if(byPlan[j2].k===k){hit=byPlan[j2].r; break;}
  if(!hit){
   if(!orphan[k]){var opid='pr_mig_x'+Object.keys(orphan).length;
    orphan[k]=made(opid,x.steps||[],null,x.t,'inferred',name(x.steps||[]),null,null,x.t,null,false,
     (x.band&&BANDS.indexOf(x.band)>=0)?[x.band]:[],byPlan.length+Object.keys(orphan).length,'custom');}
   hit=orphan[k];}
  var st, src, n=(x.steps||[]).length, at=null;
  if(x.done===undefined){st='completed'; src='inferred'; at=x.t;}
  else if(x.done){st='completed'; src='known'; at=typeof x.done==='string'?x.done:x.t;}
  else if(today-d>=2){st='missed'; src='observed';}
  else {st='scheduled'; src='known';}
  var o=put('practice_events',{id:'pe_mig_'+i, ritual_id:hit.id, protocol_id:hit.protocol_id, protocol_version:1,
   scheduled_at:x.t, started_at:null, completed_at:st==='completed'?at:null, status:st,
   execution:{duration_seconds:null, steps_completed:st==='completed'?n:0, steps_expected:n},
   quality:{awareness:null,presence:null,integrity:null,effort:null,self_reported_quality:null},
   evidence_ids:[], outcome_id:null, created_at:x.t, updated_at:x.t},meta(src,x.t,false));
  entryMap.push(o.id);});
 var errs=[], V=practiceValidate(errs,P,'practice');
 return {ok:!errs.length, errs:errs, P:V, entries:entryMap,
  plans:byPlan.map(function(b){return {plan:b.pl.id, ritual:b.r.id, protocol:b.r.protocol_id};}),
  orphans:Object.keys(orphan).length, notes:notes};}
