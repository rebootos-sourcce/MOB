# Source intelligence integration, Round 01 / 2026-11-29

Base: 3a9d92d13f91b9b72e495b96d240630a8f270866. Canonical sources: SOURCE-TDD-V3-intelligence.md (sections 1–63), SOURCE-TDD-handoff-master.md, AUDIT-source-tdd-v3.md, DECISIONS.md and Reboot-OS executive handshake. Existing parallel drafts #243/#240 (knowledge), #221 (knowledge graph pilot), #220 (Source UX), #247–249 (audio) are not superseded. No production changes, new Canon, profile schema change, external collection, or approval bypass.

## Requirement map (initial implementation review)
| TDD V3 sections | Existing implementation | State / next gate |
|---|---|---|
| 1–4 | host-free engine and user-led Source; provenance | EXISTS; validate all call paths |
| 5–8, 15–17 | trace.js, evidence.js, schema.js | PARTIAL; reconcile current graph derivation and historical verdicts against spec |
| 9–14 | sniff.js, sourceai.js, voice_sniffer.js, voice_charge_cycle.js | PARTIAL; measure semantic coverage, negation and intensity provenance |
| 18 | qcheck.js, sourceai.js, storyui.js | EXISTS; preserve owner-led question gating, do not replace with invented weights |
| 19–24 | compute.js, trace.js, storyui.js, loop.js | PARTIAL; distinguish working patterns, recurrence and billed Vault |
| 25–28 | practice.js, ritual UI, relhit.js | EXISTS/PARTIAL; verify fidelity and explicit outcome rather than execution |
| 29–34 | evidence, daily, trace, relhit | PARTIAL; measure four dimensions, context transfer, negative evidence and replacement separately |
| 35–42 | schema snapshot, daily.js, analytics | PARTIAL; current snapshots carry counts, not pattern IDs; preserve old records and unknown history |
| 43–47 | individual analytics and existing privacy boundaries | PARTIAL; global dated data not authorized; do not upload |
| 48–55 | evidence.js, qcheck.js, voice_intelligence.js, source_evidence_bus.js | PARTIAL; local approved consumers only, no autonomous mutation; trust boundary first |
| 56–63 | engine/voice/graph/functional CI and TDD scenarios | UNVERIFIED end-to-end; run exact-head full tests and synthetic longitudinal fixtures |

## Round 01 defect and evidence
The actual generated engine on base was loaded in an isolated JS runtime. A safety-stopped synthetic turn still caused graph traversal and returned 234 nodes / 225 edges; explicit revocation did not stop graph or report reads. A proxy throwing on any record property access proved the boundary leak. The source correction prevents traversal before safety/revocation, suppresses revoked voice/report output, and refuses revoked history lookups. No changes to ordinary consented reads, scores, graph writes or Canon. Targeted checks before 4/15, after 15/15; expanded standalone contract 382 assertions passed in isolated actual engine with source substitution and lightweight assertion harness. Full canonical build, native Node tests and browser CI remain required. Local checkout DNS unavailable. Generated files must be rebuilt by canonical scripts, never hand edited.

## Next rounds
1. Verify branch-only regeneration and exact-head normal PR CI; remove temporary workflow. 2. Reconcile #243/#240/#221 and current main; avoid duplicated knowledge adapters. 3. Trace the existing finalized Source history grant, identity and revocation lifecycle; connect approved read-only evidence consumers through local host without new consent assumptions. 4. Longitudinal snapshot identity, replay/version rules and state transitions; no historical backfill or new score. 5. Four-dimensional outcome/fidelity and synthetic 30/60/90-day trajectories. 6. Full cross-system tests and explicit owner decisions on unresolved Canon, data policy and population analytics. No external provider, schema migration or production deploy by this round.

## Round 02 staged: stopped history cannot feed later intelligence
The actual generated engine with Round 01 source substitution was exercised against synthetic sessions. An earlier turn held by srcSafe still promoted a family-to-self candidate (FAMILY_TO_SELF_CANDIDATE) and contributed 2 emotion observations to a later turn. Replacing held earlier turns with empty slots preserves session reference positions and retains ordinary prior turns. Before 6/12; after 12/12, zero targeted failures. The complete expanded source-voice-intelligence contract passed 389 assertions in the isolated engine harness. No new Canon, data retention, or downstream action. Native regenerated-app and required CI gates remain pending. Do not claim full acceptance or advance a ref under an active regeneration without reconciliation.

## Round 03: native regeneration setup repair
Round 01 GitHub run 46339964446 / job 141589040695 failed before standalone tests: BUILD-engine succeeded (host-free self-test 60/60, engine 1194 exports, funnel generated); BUILD.sh parse/div/claims checks passed (claims 108/108) then tsc was absent. The temporary regeneration workflow omitted the same pinned TypeScript install used by deploy.yml and prior regeneration. Added that dependency, no change to normal CI, floors, or application source beyond rounds 01–02. Retry both candidate fixes together after prior run completed; do not report native test pass before its logs.

## Round 04 staged: denied record context must not strengthen a candidate
Actual engine reproduction: without profile consent, caller-supplied historical count and active-seat map promoted a single reported candidate from rung 5 to 10, claimed 4 earlier entries and marked it supported. A missing or malformed record could do the same. Gate both maps on profile-read eligibility and exclude them from the denied ledger. Targeted checks 3/9 before and 9/9 after; ordinary permitted path retained. Expanded intelligence contract 395 assertions and evidence bus 55 assertions passed in isolated source-substitution engine. This is not authentication: authorized callers must still derive maps from the verified record at the trusted host, not rely on arbitrary opts. No new production consumer or graph mutation. Candidate staged until current regeneration has a result; reconcile against its eventual generated commit before moving the branch.


## Regeneration evidence and Round 04 application
Round 03 native run 46340290631 / job 141590084494 succeeded. Standalone voice-intelligence and evidence bus contracts passed (bus 55); engine 8357 passed, 0 failed, 0 expected red; claims 108/108; voice objections zero build stops; product checker self-test 29/29 and actual canonical engine, raw/packed application, tokens and eight funnel pages matched. Bot generated commit c8b7d9a737b5c86831bde6042a1a8582c300028f verified; source/test/audit blobs unchanged. Applied staged Round 04 (70f225aedc2e874f8a0cb9d76ff908ea383d2b7a) onto bot commit, restored branch-only regeneration workflow with pinned compiler. No full CI or production claim; regenerate new exact head before PR.