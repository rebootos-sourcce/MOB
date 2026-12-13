# V3 intelligence requirement triage — R23

Pinned source: SOURCE-TDD-V3-intelligence.md at 66a20d0b888e31dff464ad42f0381ca76a632cd1. This expands the existing grouped QA audit into 63 individually named tracking rows. P = partial implementation/verification evidence, U = not verified in this pass; neither means completed. The grouped findings are inherited from qa/SOURCE-INTELLIGENCE-INTEGRATION-2026-11-29.md, with practice receipts from qa/PRACTICE-INTELLIGENCE-2026-11-29.md. This is a triage map, not a full schema/algorithm/test/runtime audit. No section is certified complete. Latest accepted native R20 run 46359204786: 8474 engine, 932 practice, 55 bus, 60 hostfree, 29 products; R21/R22 native pending.

| V3 | Requirement | Status | Evidence / remaining gate |
|---|---|---|---|
| 1 | Document Purpose | P | Existing architecture audit; not full runtime acceptance |
| 2 | Core Product Intelligence Principle | P | User-led Source and provenance; verify all consumers |
| 3 | Core Intelligence Loop | P | Trace/Source/practice seams; full closed loop unproven |
| 4 | Architectural Principles | P | Consent, provenance and conservative reads; all invariants not independently verified |
| 5 | Data Architecture | P | trace.js/evidence.js/schema.js; field-by-field schema concordance open |
| 6 | Node Types | P | Existing graph types; complete V3 type concordance open |
| 7 | Trace Edge | P | Existing graph edges; historical mismatch and replay open |
| 8 | Evidence Schema | P | Existing evidence ledger; complete schema and provenance audit open |
| 9 | Sniffer Architecture | P | sniff.js/sourceai.js/voice_sniffer.js; full recall and negative tests open |
| 10 | Limiter Detection | P | Existing sniffer; limiter-specific coverage unverified |
| 11 | Expression Channels | P | Existing sniffer and voice mapping; channel coverage unverified |
| 12 | Somatic Intelligence | P | Existing somatic mappings; V3 measurement conformance unverified |
| 13 | Harmonic Resonance Algorithm | P | Existing voice/sniffer algorithms; V3 harmonic range conformance unverified |
| 14 | Intensity Curve | P | voice_charge_cycle.js; trajectory coverage and provenance open |
| 15 | Trace Graph Update Algorithm | P | trace.js; version/replay with #251/#252/#253 unresolved |
| 16 | Relationship Scoring | P | Existing trace and read boundaries; persistent strengthening/weakening model not verified |
| 17 | Contradiction Engine | P | R21 verdict-aware read projections pending native; full contradiction engine not established |
| 18 | SourceOS Question Selection Algorithm | P | qcheck.js/sourceai.js/storyui.js; preserve user-led question gate; V3 selection coverage open |
| 19 | Pattern Detection | P | compute.js/trace.js/loop.js; persistent pattern identity lifecycle open |
| 20 | Pattern Merge | U | Merge lifecycle, canonical identity and versioned replay not verified |
| 21 | Pattern Split | U | Split lifecycle and historical identity not verified |
| 22 | Actionability | P | Existing Source/practice; actionability decision audit open |
| 23 | Prioritization | P | Existing compute/Source; V3 prioritization behavior not independently verified |
| 24 | Bank and Vault | P | storyui.js/loop.js; distinguish working patterns from billed Vault; runtime mapping open |
| 25 | Ritual Builder | P | practice.js and ritual UI; end-to-end ritual builder acceptance open |
| 26 | Ritual Consolidation | U | Ritual consolidation behavior and duplicate handling unverified |
| 27 | Intervention Fidelity | P | R12 recorded fidelity signals native; no absence inference; adherence thresholds and workflow open |
| 28 | Release Verification | P | Verification distinct from resolution; R22 local historical support fix pending native |
| 29 | Four-Dimensional Change Model | P | Longitudinal dimensions and explicit directions; full four-dimensional user flow open |
| 30 | Change States | P | Native narrow internal/behavioral signals; complete state machine not established |
| 31 | Causal Confidence | U | No causal claim from observed association; causal confidence policy/runtime unverified |
| 32 | Pattern Replacement | P | R20 exact paired opposing measurement candidate native; no persistent replacement edge |
| 33 | Negative Evidence | P | Recorded negative evidence signals native; absence is not negative evidence |
| 34 | Context Transfer | P | R19 exact comparable-context signals native; no whole-goal transfer inference |
| 35 | 90-Day Longitudinal Engine | P | Read-only as-of windows; persistent 90-day trajectory engine unverified |
| 36 | Day-1 Baseline | P | Current snapshot/goal evidence; immutable per-pattern day-1 identity open |
| 37 | Pattern Timeline | P | Exact pattern grouping; persistent trajectory timeline open |
| 38 | Longitudinal Algorithm | P | Current as-of window projection; complete versioned longitudinal state machine open |
| 39 | 30-Day Synthesis | P | 30-day scoped read; synthesis and UI acceptance open |
| 40 | 60-Day Synthesis | P | 60-day scoped read; synthesis and UI acceptance open |
| 41 | 90-Day Synthesis | P | 90-day scoped read; synthesis and UI acceptance open |
| 42 | 90-Day Classifications | P | Six narrow failure-case signals native; all V3 classification conditions and durable states unverified |
| 43 | Analytics Architecture | P | Existing individual analytics; consumer integration and data governance open |
| 44 | Individual Analytics | P | Local analytic surfaces exist; runtime verified identity/purpose scope open |
| 45 | Global Analytics | U | No authorized dated population upload or global feedback demonstrated |
| 46 | Analytics Feedback Algorithm | U | Global feedback algorithm and policy not authorized/verified |
| 47 | Graph Complexity Management | P | Existing graph architecture; complexity budget and historical derivation audit open |
| 48 | AI Handshake | P | Handshake and evidence bus contracts exist; complete runtime handshake unverified |
| 49 | AI Handshake Input | P | Local session/report inputs; purpose-bound consumer input audit open |
| 50 | AI Handshake Contract | P | Bus contract provisional; no write/dispatch authority or trusted graph export |
| 51 | AI Handshake Decision Rules | P | Existing read boundaries; end-to-end decision rules unverified |
| 52 | AI Handshake Algorithm | P | Source and bus code; complete handshake orchestration not proven |
| 53 | AI Must Never | P | Consent/safety tests; full must-never matrix unverified |
| 54 | SourceOS Operating Model | P | Existing Source flow; full operational integration unverified |
| 55 | User Authority | P | User consent and verdict rules; R21 native and other consumers open |
| 56 | Full 90-Day Simulation | U | No full real 90-day simulation receipt established |
| 57 | Failure Test Matrix | P | Six of seven narrow failure-case signals native; rejection projection pending and full case semantics not complete |
| 58 | MVP Priorities | U | MVP acceptance requires cross-workstream dependency and runtime review |
| 59 | Implementation Validation | U | Exact-head normal CI and browser acceptance pending |
| 60 | Required Test Matrix | P | Native engine/practice/bus/product gates; broader required matrix and mutation evidence open |
| 61 | Completion Standard | U | No integrated completion or production release proof |
| 62 | AI Receiving Handshake | P | Coordination records maintained; complete receiving-agent workflow unverified |
| 63 | Final Operating Principle | P | Conservative evidence boundaries preserved on candidate; whole-product principle acceptance open |

## Nine evidence bus destinations
SOURCE, BODY_MAP, AVATAR, COMPASS, STORY_BANK, GRAPH_EDITOR, CQDQ_LAWS, RITUAL_BUILDER, RELEASE_PROTOCOL: the existing bus constructs provisional packets, dispatch/action/write authority NONE, graph status NOT_EXPORTED_UNTRUSTED_HOST. Contract tests are not proof of actual consumer invocation or separate purpose-specific grants. Local finalized Source history is a separately scoped read; do not activate downstream dispatch. Full call-site review remains open. Public catalog typed reciprocal evidence #240 is preferred to #221 hardcoded pilot; reconcile #243 against accepted parent and keep public catalog separate from personal record.

## Release boundary
Do not advance an active regeneration ref; no historical rewrite, schema/Canon change or new clinical metric. #252 reader, #253 rollback, #251 writer, #254 practice; full normal CI/browser/device acceptance before merge or deployment. R24 requires actual current goal-selection and Summary/ritual call paths, record/account scope and stale-cache checks. No production claim.
