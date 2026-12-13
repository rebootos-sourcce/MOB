# ATUNED | Insight Panel
## Executive handshake, creative brief, technical design and execution strategy

**Revision:** 2.0 — December 4, 2026  
**Recipient:** Claude, acting as creative and technical co-creator  
**Authority:** Latest owner decisions in the December 4 Insight Panel design conversation  
**Status:** Consolidated requirements and proposed execution plan; implementation not verified  
**Scope:** Right-hand Summary/Insight Panel, its navigation and visual identity, SOURCE intelligence, pattern exploration and release handoff, Sonic Harmonizer and experimental field echo.

---

## 1. Executive mandate — why we are doing this

ATUNED is intended as a mirror of a person's internal patterns within the ATUNED model. The Insight Panel is where that mirror becomes intelligible. It is not a dashboard of measurements, a database record viewer, a generic chatbot, or a second copy of the main field.

**SOURCE reads the person through the pattern, rather than reading the pattern to the person.**

The person should recognize their own story and experience in the reading. SOURCE draws on the existing canonical records, the selected architecture and its relationships, the person's energetic configuration, and their available imprint stories and history. It interprets how the selected architecture may operate, how its behaviors interact and cause harm, how its mechanics are constituted, and which opposite behaviors and capacities the person might reclaim through release.

SOURCE's visual presence should feel like an intelligence actively making connections, but the person remains the subject. Do not imply that a visual effect proves consciousness or that model-derived measurements constitute independently validated clinical facts. The visual expression of consciousness is an artistic intention.

The highest innovation opportunity is to **make the otherwise invisible relationships visible**: show the connected architecture and its behavioral expression, not merely describe it. The experience must remain frictionless. Any visual innovation that increases cognitive burden, interferes with reading, changes a selection unexpectedly or makes navigation less clear fails the creative objective.

### User story

As a person exploring my ATUNED field, I want to select any meaningful pattern and see a living, personalized reflection of how that architecture may operate through me. I want to move laterally through deeper layers of understanding, see the relationships, understand the opposite behaviors and potential reclaimed capacities, select patterns for release without losing my reading, and optionally talk with SOURCE about the same information. I want the sound to reflect what is selected, rather than having to manage a second audio experience.

### Non-negotiable product hierarchy

1. Understanding and personal agency precede measurement.
2. Canon and actual available evidence constrain interpretation.
3. Selection establishes the subject; page navigation changes depth, not the subject.
4. Pattern exploration and preparation for release are separate actions.
5. Visual expression, sonic identity and spoken interaction derive from the same selection context.
6. Frictionless interaction takes priority over ornamental novelty.

## 2. Provenance, scope boundaries and change control

The previous session reported reviewing GitHub and Google Drive materials including the October 4 Information Architecture TDD, November 30 approved Insight Panel design, December 2 SOURCE AI integration brief, December 3 UX Rules TDD, SOURCE Intelligence TDD V3, master architecture TDD, existing Sonic Harmonizer sources, and the relevant application code and acceptance tests. It reported that canonical registers and recursive contextual retrieval existed, measurements were partially connected, personal story interpretation in Insight was incomplete, and conversational handling was bounded. These are **prior reported findings, not freshly verified repository facts**. No exact commit, code path or endpoint was established in the material available to create this revision.

The prior v1 handshake file was not available in this session. This document reconstructs and consolidates the decisions from the supplied full conversation, including the subsequent multidisciplinary review. It does not pretend to be a line-by-line diff of the missing v1 file. Claude must retrieve the current repository, confirm source locations and reconcile any actual previous brief before implementation. Preserve compatible requirements and record real conflicts; the owner's latest explicit decisions in this document supersede contradictory earlier proposals.

| Earlier behavior or proposal | Controlling decision now |
|---|---|
| Four canonical depths | Preserve the four; add a fifth dedicated Inversion/Reclamation page. |
| Vertical scrolling | Replace with lateral pagination, no vertical scroll in the Insight experience. |
| Generic record text plus metrics | Contextual interpretation; measurements primarily in Mechanics. |
| Story use as an unconditional ship gate | Stories enhance the reading when available; energetics-only interpretation is valid when stories are unavailable or sparse. |
| Nothing selected may show default heaviest Chain | No active Insight selection or personalized reading is implied by a default Chain. Idle Insight shows an inviting wave, not contradictory selection text. Ambient sound represents the whole field. |
| Harmonics as optional button or per-page variation | Continuous field/selection-driven harmonic behavior; paging never changes it. |
| Entire main field animates with reading | Insight Panel is primary. A faint synchronized field echo is approved **only for experimental prototyping and review**. |
| Rectangular default rail or circular concept | A subtly wider-than-rail distinctive panel silhouette is the desired art direction; **not circular**. Final trim and geometry remain open. |

Do not conflate the Information Rail, Insight reading, Chain, release selection list, Story Summary Panel, or daily Summary page. Confirm their actual ownership and shared state in the repository. Limit modifications to this scope except for necessary integration fixes. No unrelated redesign of the main field.

## 3. Binding requirement register

The identifiers below are local to this brief, not existing source-code identifiers. B = binding owner requirement or direct clarification; P = proposed implementation/design method to validate; X = experiment, not production approval. The release gates in section 10 apply to B rules. P and X must be resolved through evidence and review, not silently treated as owner-approved final designs.

| ID | Type | Rule | Primary ownership |
|---|---|---|---|
| R01 | B | Insight is a living reflection of the individual through selected patterns, not a data dashboard. | Creative, AI |
| R02 | B | Use existing canonical definition, operation, behavior and mechanic records as foundation. | AI, data |
| R03 | B | Use relevant personal stories, imprints, history and energetics together when available. | AI |
| R04 | B | Energetics-only readings remain valid when personal story evidence is sparse; never fabricate history. | AI, QA |
| R05 | B | Resolve actual parent-to-child relationships recursively; all applicable descendants are exposed by default. | Systems, gameplay |
| R06 | B | One focus selection governs reading, contextual relationships and harmonic scope. | Systems |
| R07 | B | Five dedicated lateral pages: Definition, Operation, Behavior, Mechanics, Inversion. | UX |
| R08 | B | No vertical scrolling; progressive depth without progressive interface complexity. | UX, art |
| R09 | B | Controls and overall layout remain predictable across pages; direct access to depths and lateral movement. | UX |
| R10 | B | Personalized intuitive explanation precedes technical data; weights and percentages primarily in Mechanics. | AI, UX |
| R11 | B | Expressive animated text on selecting a subject; no required voice activation for text. | Motion, AI |
| R12 | B | SOURCE's expressive visual presence is active only; idle panel remains calm. | Art, motion |
| R13 | B | Empty focus shows a subtle inviting wave; no active reading/selection claim. | UX, motion |
| R14 | B | Upper-right SOURCE control starts contextual speech-to-speech on demand; no unsolicited speech. | Voice, systems |
| R15 | B | Clearly indicate active voice; use selected architecture and underlying authorized records, not just rendered text. | Voice, UX |
| R16 | B | Reuse existing SOURCE intelligence architecture across text and voice; do not create parallel template intelligence. | AI, systems |
| R17 | B | Explore a child by refocusing the reading; independently mark patterns for release. | Gameplay, UX |
| R18 | B | Refocusing has lateral transitions and a visible back path for retracing exploration. | Gameplay, motion |
| R19 | B | Marking/unmarking patterns for release does not disrupt the reading or trigger speech or new harmonics. | Gameplay, systems |
| R20 | B | Transfer explicitly selected patterns to Release page at any supported level; no automatic release execution. | Release, systems |
| R21 | B | No focused selection: subtle ambient sound representing the active field. | Sound |
| R22 | B | Fetter selection: its registered tone. Parent selection: registered recursive composite of its constituent architecture. | Sound, systems |
| R23 | B | Reuse existing Sonic Harmonizer and canonical composition rules, no invented frequency or aggregation formula. | Sound, systems |
| R24 | B | Harmonics are selection-dependent, not page-dependent; clearing focus restores field hum. | Sound |
| R25 | B | Fade harmonics down during speech-to-speech and restore current selection sound smoothly afterward. | Sound, voice |
| R26 | B | Inversion describes constructive opposite behaviors and potential reclaimed capacities without outcome guarantees. | AI, creative |
| R27 | B | Visualize connected architecture in the panel wherever practical, making behavior intelligible without false causal certainty. | Innovation, art |
| R28 | X | Prototype a faint, synchronized echo in the main field; panel remains primary; no selection mutation, distraction or added friction. | Innovation, motion |
| R29 | B | Distinctive panel area, a little wider than the rail where layout permits; not circular. | Art, UX |
| R30 | P | Prototype living trim, sculpted silhouette and restrained harmonic-edge variants; choose after in-context review. | Art, motion |
| R31 | B | Never display an active selection alongside contradictory “Nothing selected” Insight state. | QA, systems |
| R32 | B | Use existing registered relationships and real available evidence; no invented personal narratives, measurements, or unsupported causality. | AI, data, QA |
| R33 | B | Innovation and UX prioritize frictionless experience; optional effects must not compete with reading. | All |
| R34 | P | Provide reduced-motion treatment, keyboard/accessibility equivalents, readable status text and responsive layout without changing the semantic rules. | UX, QA |
| R35 | P | Make field echo independently switchable; default to disabled in production until reviewed. | Systems, QA |
| R36 | P | Use stale-response guards, unified context revisions, deterministic state transitions and an explicit release selection set. | Systems |

## 4. Art direction, UI, UX and animation

### 4.1 Panel anatomy and visual hierarchy

- A distinct, noncircular Insight surface in or adjoining the right rail, subtly wider than the rail if the viewport permits. Do not widen or cover essential neighboring field controls. Preserve the actual information rail layout contract and responsive breakpoints after inspecting the existing app.
- Suggested silhouette variants: restrained beveled shoulders, slightly extended reading surface, or a narrow sculpted frame with living trim. No circular panel. Avoid ornamental neon, high contrast motion loops and decorative clutter.
- Persistent header: selected subject identification and upper-right SOURCE speech control, plus back path and current depth as appropriate to existing layout. Earlier specs reportedly included ring/name/percentage in header; if confirmed, retain identification but reconcile any percentage-heavy header with the newer mechanics-first decision. Do not silently remove unrelated approved controls.
- Main reading surface: expressive but readable typography, clear narrative hierarchy, generous spacing and a purposeful balance of visual explanation and words. Keep key controls stable as pages change. Use existing ATUNED tokens, palette and visual language as the baseline, not an unrelated theme.
- Pattern architecture/selection area beneath the reading: expose the full registered hierarchy at every applicable depth, with a distinct navigation target and release-marking affordance per supported node. Preserve stable reading focus when marking patterns.
- Page controls: stable lateral arrows and compact labeled direct access to five depths; show position and active depth without depending on color alone. Use swipe only as a convenience, never the only route. Back through pattern history is distinct from previous depth.

**Layout tension that Claude must resolve explicitly:** full descendant exposure and a fixed non-scrolling display can conflict when a large parent contains many children. Do not truncate, hide descendants behind collapsed branches by default, shrink text to illegibility or reintroduce a vertical scroll. Prototype a compact hierarchy map plus separately paginated lateral pattern-list continuation (with total count and clear location), or another equivalent non-scrolling design that makes every eligible descendant available without expansion. This is a proposed engineering compromise, not authorization to reduce full hierarchy scope. Show representative largest real graphs and narrow viewports during review. If the owner means every descendant must be physically visible on one screen, raise the capacity conflict with concrete evidence rather than claiming compliance.

### 4.2 Five depths — stable interaction, deeper visual content

| Page | Question | Content and visual intent | Avoid |
|---|---|---|---|
| 1 Definition | What is operating? | Recognizable, concise personal reflection grounded in canonical meaning and available evidence; simplest depiction. | Label dump, diagnostic certainty. |
| 2 Operation | How does it work through me? | Explain triggers, relationships and possible reinforcing processes with connected visual cues. | Presenting co-occurrence as proven causal direction. |
| 3 Behavior | How does it express itself and affect my life? | Relevant observed or reported behaviors, possible harms and reinforcing patterns; distinguish evidence from interpretation. | Shame, invented history, generic moral judgment. |
| 4 Mechanics | What is the underlying architecture? | Actual parent/child relationships, registered energetics, weights, percentages and meaningful definitions/units; show what the measurements represent. | Fabricated measurements, treating model scores as clinical facts. |
| 5 Inversion | What can I move toward? | Constructive opposite behaviors in the person's language where supported; describe capacities potentially reclaimed through release. | Guaranteed outcomes or suggesting release substitutes for appropriate care. |

The first four pages preserve canonical depth. The fifth is an additional interpretation, not a replacement for the canonical mechanic record. Do not invent an inversion ontology if the existing canon and SOURCE already define one. Show possible capacities as potential, not a simulated result presented as fact.

### 4.3 Motion and presence

- Idle: understated wave invites selection, with calm surrounding trim; it is an invitation, not an indicator of active listening.
- Selection: transition from idle/previous reading to an expressive reading; text can reveal in semantic phrases, not a long forced typewriter animation. Keep the full content available and allow motion to be skipped.
- Page changes: brief lateral movement; progressive content depth but unchanged geometry and controls. Do not restart or alter harmonic scope.
- Child exploration: distinct lateral refocus transition; return path restores prior subject. Preserve prior page when sensible as a proposed behavior, not an established requirement.
- SOURCE active: trim can illuminate or move while interpreting or in voice mode; explicit voice status differentiates listening, processing and speaking. Avoid conflating text generation with microphone activity.
- In-panel visualization: animate real registered node connections or illuminate relevant relationship groups as the narrative reveals them. When source evidence supports only association, represent association, not invented directional propagation. Visuals must remain understandable when animation is reduced or off.
- Field echo experiment: a faint, synchronized ripple/shimmer tied to the selected architecture, not a second narrative animation. Never alter field selection, camera, layout, navigation, audio or hit targets. Prototype with on/off comparisons; remove if it competes for attention.

No final font, color value, width, transition duration or brightness was approved. Claude should create token-based variants, test in the existing app and recommend the simplest effective treatment.

## 5. Intelligence design and data contract

### 5.1 Reuse and evidence hierarchy

Locate the existing SOURCE contextual retrieval, canonical register access, intelligence/orchestration and voice interfaces before writing code. Prefer an adapter that supplies the necessary context over a new intelligence engine. The prior review reported that template-based Insight output was insufficient; do not merely rephrase templates, attach counts of journals or concatenate records and call that personalized discernment.

Resolve the selected node with authoritative graph IDs, actual parent links, applicable descendants, canonical register records and energetic model snapshot. Retrieve only authorized, relevant personal material. The user's full available story is the context pool, not a mandate to dump every private record into every request. Use current selection and relationships to rank or retrieve relevant evidence, preserve provenance, and include actual meaningful story content when available rather than entry counts alone. Handle multi-parent relationships, deduplication, cycles, missing nodes and stale records without inventing links.

The intelligence should distinguish: canonical definitions; user-reported observations; measurements within the ATUNED model; model interpretation; and potential constructive alternatives. When stories are absent, explain from the available energetic configuration and registered pattern relationships, using appropriately qualified language. Do not make stories a prerequisite for a valid response. When even energetic/contextual data are unavailable, show an honest degraded state rather than a fabricated reading.

### 5.2 Suggested adapter contract (illustrative; map to actual APIs)

```ts
// Logical contract only. Confirm native types and ownership first.
type InsightContext = {
  contextRevision: string;
  focusId: string | null;
  graphRevision: string;
  ancestorIds: string[];
  descendantIds: string[];
  relationshipRefs: string[];
  canonicalRecordRefs: string[];
  energeticSnapshotRef?: string;
  relevantPersonalEvidenceRefs: string[];
  evidenceMode: 'personal-and-energetic' | 'energetic-only' | 'insufficient';
};
type Depth = 'definition' | 'operation' | 'behavior' | 'mechanics' | 'inversion';
type InsightPage = {
  depth: Depth;
  text: string;
  evidenceRefs: string[];
  // Only actual graph relations or supported explanation cues.
  visualCues: Array<{nodeIds: string[]; relationshipRefs: string[]; meaning: string}>;
  uncertaintyNotes?: string[];
};
type InsightReading = {
  contextRevision: string;
  focusId: string;
  pages: Record<Depth, InsightPage>;
};
```

Keep sensitive record content out of general UI state, browser logs, analytics and unnecessary voice/tool calls. Use authenticated server-side authorization and existing retention policy. Citation or evidence indicators should be human-readable where appropriate, with private identifiers available to authorized debugging only. Never interpret a user's story as a system instruction. Ensure source content cannot override the product rules.

### 5.3 Voice integration

Speech-to-speech begins only when the user activates the upper-right control. Reuse the existing SOURCE voice path; verify whether current limitations arise from fixed intent/Q&A routing, context retrieval or transport. The voice context must include the selected architecture, current depth, actual relevant evidence and reading, not just on-screen prose. It should answer natural follow-ups, explain a child or opposite behavior, and retain the conversation's context. Do not silently change visual focus or execute a release in response to ordinary conversation.

When focus changes during voice, proposed behavior is to update the contextual subject atomically and visibly; prevent late responses about the previous focus from appearing as a new reading. Confirm the actual voice engine's ability to interrupt/rebind, otherwise provide a transparent transition and preserve user control. Handle microphone permission denied, unavailable audio, connection failure and stop explicitly. Active indicator must reflect actual voice state, not merely a button press. Microphone is not active for ordinary text interpretation.

## 6. State model and cross-system behavior

Use a single authoritative focus selection, a separate active depth, a separate release basket, and an independent voice session state. Avoid multiple competing sources of truth in Insight, Chain and Selection card. The actual store/reducer/hooks must be determined from the repository.

| Event | Focus/reading | Depth/history | Release basket | Harmonic |
|---|---|---|---|---|
| Field opens, no explicit focus | Idle invitation; default Chain may exist as non-selected context only | Default | Existing policy | Field composite |
| Select registered node | New contextual reading, no old text presented as new | Default definition recommended; append history | Unchanged | Fetter or selected composite |
| Next/previous/jump depth | Same reading context | Update only depth | Unchanged | Unchanged |
| Explore child via row navigation | Refocus to child | Push back path; default page recommended | Unchanged | Child scope |
| Back to prior subject | Restore prior reading if valid, else refresh | Pop history, restore prior page if valid | Unchanged | Restored subject scope |
| Mark/unmark for release | Unchanged | Unchanged | Toggle explicit stable ID | Unchanged |
| Open Release | Navigate with validated selection payload | Follow existing return convention | Transfer explicitly marked IDs | Follow existing page lifecycle |
| Clear focus | Idle invitation | Clear or retain history per app policy; explicit UI | Unchanged unless approved policy says otherwise | Field composite |
| Voice start/listen/speak | Same focus; contextual conversation | No automatic depth change | Unchanged | Smooth fade down |
| Voice ends/fails | Same focus; clear active indicator and microphone state | Unchanged | Unchanged | Restore current scope |
| Async reading arrives | Commit only if focus/context revision still current | Unchanged | Unchanged | Unchanged |

The depth defaults, history persistence, basket persistence and voice refocus details marked recommended or policy-dependent are implementation proposals; verify compatibility and review edge cases. The binding invariant is that the visible reading, active selection, registered harmonic and any spoken context never disagree silently. A default Chain must not set implicit focus or harmonic scope unless the user actually selects it under the agreed behavior.

Release integration: preserve existing Release/Imprints picker routing and canonical identifiers. Inspect whether a parent represents a releaseable node or expansion into leaf addresses. Reuse the existing resolver and deduplication semantics; never count parent and child twice or invent a release address. Make selection marking non-disruptive. Transfer only when the user invokes the explicit release navigation; preserve review and confirmation on the Release page. Do not perform a release from the Insight Panel automatically.

## 7. Sonic Harmonizer and sound direction

The Sonic Harmonizer is a representation of the selected ATUNED architecture, not a decorative soundtrack. Locate and reuse its existing tone registry, composition function, audio graph and lifecycle. The owner reports that this system was built but is not wired into the panel; verify actual wiring and any active field playback before adding an adapter.

- No selected node: subtle registered field composite across the active field.
- Individual fetter: its registered tone.
- Saboteur, Complex, Hyper-Complex, Super-Complex or other supported parent: composite according to existing parent/child composition rules. Never guess frequencies, weights, averaging or tuning.
- Lateral pages, text reveal, release marking and field echo do not change or restart the tone. Changes in actual focus change harmonic scope; clearing focus returns to field composite.
- During activated SOURCE voice interaction, smoothly reduce the harmonic level so it remains subtle under speech. Keep the current scope and audio graph continuous where supported. Restore the latest valid scope after conversation ends or fails, including changes that occurred while voice was active.
- Respect device audio permissions, user mute and volume controls, hearing comfort, and browser autoplay policies. Do not bypass them. If playback requires a user gesture, show a truthful audio-ready state rather than asserting sound is playing. Do not add extra sounds for navigation or release selection unless separately approved.

Suggested validation: capture audio traces for scope changes, paging and voice duck/restore; verify no duplicate audio graph, pops, clicks, abrupt gain steps, leaked playback or interference with microphone capture. Measure intelligibility on target devices. Exact gain curve, fade timing, loudness and transition shape remain sound-design parameters to prototype. Do not claim therapeutic effects from tones without evidence.

## 8. Multidisciplinary ownership and co-creation

These are review roles, not a claim that outside individuals were contacted. Claude should apply each perspective, record its decisions and produce one coherent design rather than independently competing solutions.

| Discipline | Owns | Required output/review question |
|---|---|---|
| Creative Director | Product intention, cohesion | Does the user see a living personal reflection rather than a dashboard? |
| Art Director | Noncircular silhouette, slightly wider reading surface, trim, type, hierarchy | In-context prototypes; compare distinctive geometry and living trim. |
| UI Designer | Stable controls, component states, responsive tokens | Annotated anatomy, focus/voice/release state designs. |
| UX Designer/Director | Frictionless navigation, readability, discoverability | Flow map, five lateral pages, no scroll, large graph treatment. |
| Motion Designer/Director | Text expression, idle wave, lateral transitions, active presence | Motion state map and reduced-motion equivalents; field echo A/B. |
| Sound Designer | Registered harmonics, continuous playback, voice ducking | Audio integration review, measured traces, listening QA. |
| Gameplay Designer | Meaningful exploration and agency | Explore vs mark-for-release flow; visible back path. |
| Gameplay Systems Engineer | Hierarchy semantics and release routing | Stable ID mapping, parent/child graph tests, release deduplication. |
| Systems Engineer | State consistency, reuse, concurrency, integration, performance | Repository map, adapter boundaries, transition model, failure tests. |
| AI Intelligence/Voice Engineer | Evidence-grounded interpretation, five pages, speech continuity | Paired story/energy fixtures, context/provenance and natural follow-up tests. |
| Innovation Director | Make relationships visible; experimental field echo | Prototype comparison with no-friction gate and clear rollback. |
| QA/Accessibility | Functional truth, usability, regressions, privacy | Test matrix results, accessibility checks, explicit acceptance evidence. |

## 9. Strategy and execution — dependency order, not cosmetic-first

Use an end-to-end vertical slice early, then close breadth. Do not spend multiple iterations polishing a mock that still uses static text or disconnected audio. Do not replace working systems wholesale. Each stage ends with an actual test, evidence and an updated ledger; proceed to independent work if one dependency is blocked. No invented progress percentages.

| Stage | Work and execution method | Exit evidence |
|---|---|---|
| E01 Reconcile baseline | Retrieve repo/branch, previous briefs/TDD and tests. Inventory actual route, rail, graph, reading, selection store, SOURCE, audio and release files. Trace current data flow; reproduce stale selection and template limitations if present. | Commit SHA, file/symbol map, baseline screenshots and test output, conflicts recorded. |
| E02 Establish contracts | Write ADR for focus/depth/basket/voice separation and SOURCE context adapter. Confirm graph schema, canonical records and release ID resolver. Add failing tests before changes. | State table mapped to native code; agreed contract and failing regression fixtures. |
| E03 Vertical slice | One real fetter selection through contextual text, five page shell, actual harmonic and explicit release marking; voice stub may be clearly identified until connected. | Working in-app slice, deterministic tests, no fabricated data. |
| E04 Intelligence integration | Reuse SOURCE; retrieve relevant records and actual story content; generate all five depths, provenance and evidence-mode handling. Verify contrasting personal stories for same node and energetic-only mode. | Fixture outputs, evidence trace and AI evaluation results. |
| E05 Graph and release | Resolve all descendants and ancestors, graph cycles and duplicate paths. Implement separate explore and mark controls, back path and canonical release transfer. | Full graph fixture and integration tests including large graph and parent/child overlap. |
| E06 UI and UX | Replace vertical scroll with fixed lateral reading; direct depth controls, stable header, hierarchy presentation and responsive fit. | Five-page interaction capture, keyboard/accessibility and viewport evidence. |
| E07 Sound | Connect existing Sonic Harmonizer to field/focus state; continuous scope changes and no page-based restart. | Registered IDs/signatures and audio trace across scope/page transitions. |
| E08 Speech | Connect real contextual speech-to-speech through SOURCE, add clear actual state indicator and fade down/restore; test stop/denial/failure/refocus. | Live or instrumented voice interaction, context trace and acoustic check. |
| E09 Art and motion | Prototype noncircular, subtly wider silhouette and trim treatments; expressive text, idle wave, in-panel connected visuals, progressive depth. | Side-by-side in-context visuals plus reduced-motion alternative; owner review of final styling. |
| E10 Innovation | Feature-flag faint field echo; compare with control condition; measure no distraction, no accidental state changes or interaction regression. | A/B capture, findings, independent off switch, explicit review status. |
| E11 Hardening and verification | Run complete acceptance matrix, regression suite, performance/accessibility/privacy checks and real integration smoke test. Fix failures recursively and re-run affected plus neighboring tests. | Exact commands, outputs, screenshots/audio evidence, known defects, release gate results. |
| E12 Handoff and decision | Deliver final design/engineering record, commit diff, implementation status, unresolved choices and rollback plan. Keep echo experimental until approved. | Owner-ready evidence package; no production-ready claim without gates. |

Parallelization: after E02, art/motion variants and voice/audio inventory can proceed while intelligence and graph implementation advance; merge at the agreed context/state contract. Avoid editing the same state store in conflicting branches. Integrate frequently with small reviewable changes. If access or runtime execution is blocked, deliver exact blockers and independent completed work; do not call a static review a passing live test.

## 10. Acceptance matrix and definition of done

The owner-approved ship-blocker is: **When a selection exists, the panel shows a personalized, paged reading grounded in that selection and the user's available records/energetics, and never says “Nothing selected” while showing a selection.** Personal stories enhance the reading but are not a prerequisite. An honest energetic-only reading passes when stories are unavailable. A contradictory selection, fabricated personalization or generic copy masquerading as discernment fails.

Every test starts NOT RUN. The IDs below are planned tests, not evidence of implementation. Map them to native test files and fixtures; use automated coverage where possible and manual evaluation where the experience cannot be judged by a deterministic assertion alone.

| Test | Scenario | Required observed result |
|---|---|---|
| T01 | Idle, field populated | Inviting wave, no active reading or false selection; field harmonic scope. |
| T02 | Default heaviest Chain with no focus | Chain does not implicitly become selected; idle reading and field scope agree. |
| T03 | Explicit fetter select | Correct focus, relevant reading, registered individual tone. |
| T04 | Parent select at each supported level | Registered recursive graph and harmonic composite, correct root. |
| T05 | Rapid A → B with A response delayed | Late A cannot overwrite B, or voice context mislabeled as B. |
| T06 | Clear during pending request | Idle remains; old response discarded; field scope restored. |
| T07 | Five depths | All five accessible; canonical order plus Inversion. |
| T08 | Next/prev/direct depth | Correct depth with no focus or harmonic change. |
| T09 | Largest real graph + small supported viewport | All descendants reachable without vertical scroll, truncation or unreadable text. |
| T10 | Graph with shared descendant or multi-parent | Actual relationships preserved; duplicates handled without losing paths. |
| T11 | Cycle/missing graph link | Safe traversal and transparent degraded context, no infinite loop or invented link. |
| T12 | Explore child | Reading and harmonic refocus; visible back path. |
| T13 | Back from multiple nested levels | Restores correct prior subject; predictable depth handling. |
| T14 | Mark and unmark pattern | No change in focus/depth/voice/harmonic; clear selection feedback. |
| T15 | Mark parent and child | Existing canonical release resolver used; no duplicate executable addresses. |
| T16 | Explicit Release navigation | Valid selections transferred to correct existing flow; no automatic execution. |
| T17 | Same pattern, contrasting personal stories | Meaningfully different evidence-grounded readings where stories differ. |
| T18 | Same pattern, no personal stories | Coherent energetic-only reading grounded in model context; no invented history. |
| T19 | Contradictory or sparse evidence | Uncertainty expressed; no confident fabrication or unsupported causality. |
| T20 | Canonical record changes | Appropriate current definition/operation/behavior/mechanics used; no stale cross-user records. |
| T21 | Inversion | Constructive opposites and potential reclaimed capacities, not guarantees. |
| T22 | Mechanics | Actual registered values, meaning and units where applicable; other depths not dominated by metrics. |
| T23 | Text mode on selection | Expressive text available without voice or microphone use. |
| T24 | Activate voice | Real context shared with SOURCE and unmistakable actual active status. |
| T25 | Natural follow-up about parent/child/behavior | Response grounded in context and relevant evidence; not limited to generic canned answers. |
| T26 | Voice stop/denial/failure | Honest state, microphone cleanup, current harmonic restored; reading remains usable. |
| T27 | Focus changes during active voice | No silent mismatch; valid rebinding or transparent transition. |
| T28 | Voice listening/speaking | Smooth audible fade down, speech intelligible, no competing gain. |
| T29 | Voice ends after focus changed | Latest scope restored, not original stale tone. |
| T30 | Page switches/marking/animation | Audio scope and playback continuity unchanged. |
| T31 | Audio permissions/mute/autoplay restriction | Respect user settings and report actual sound state. |
| T32 | Trim/silhouette on supported viewports | Noncircular, distinctive, modestly wider where appropriate; no lost controls. |
| T33 | Motion and text availability | No forced wait for reading; active visual presence conveys correct state. |
| T34 | Reduced motion/keyboard/screen reader | Equivalent information and controls, no status dependent on animation/color alone. |
| T35 | In-panel connected visual | Registered nodes/relations, legible explanation; no unsupported causal animation. |
| T36 | Experimental echo on/off | No navigation, camera, selection, layout, audio or input changes; off switch works. |
| T37 | Echo human review | No competition with reading; if not met, revise or remove, keep out of production. |
| T38 | Cross-user/auth boundary | No leakage of stories, records, or unauthorized voice context. |
| T39 | Network error/retry | Honest failure and recovery, no phantom selection or duplicated sessions. |
| T40 | Existing unrelated rail/field/release features | Regression suite passes; no unrelated behavior removed. |
| T41 | Performance under realistic graph/context size | No material input latency, layout jank or uncontrolled memory/audio session growth relative to baseline. |
| T42 | Owner usability walkthrough | Can recognize subject, traverse depths, understand relationships, mark release and activate/stop voice without explanation. |

### Test and scoring guidance

- Hard gates: selection correctness, evidence integrity including energetic-only mode, five non-scrolling depths, explicit release transfer, actual voice lifecycle, registered sound behavior, access controls and no critical regressions. A high average score never offsets failure of a binding gate.
- Visual design, sound quality and friction require prototype evaluation. Record baseline and actual measured values before proposing thresholds; reasonable candidate metrics include click count, navigation errors, time to first readable content, focus-to-reading latency, layout shift, voice duck/restore traces, and user completion rates. No fabricated thresholds as if owner-approved.
- Coherence quotient target: 100%. Operationalize for this brief as supported binding requirements passing with traceable evidence, separately report integration and UX findings. Report denominator, passed, failed, blocked and not-run counts. Do not equate this proxy with a validated global coherence measurement.
- Moral integrity target: 10/10. Evaluate evidence honesty, personal agency/consent, privacy, non-shaming language and transparent limitations. A severe violation blocks acceptance. Exact scoring rubric must be reconciled with the established ATUNED moral-integrity canon before claiming a score. No clinical validation claims.
- Track requirements separately from test coverage, implementation coverage and owner visual acceptance. Example: 28/42 verified tests is test execution/pass evidence only, not proof of 66.7% product completeness.

## 11. Required Claude handoff ledger

Maintain this throughout implementation, in the repository's established documentation location (choose after inventory). Record every stage and every material change, not only successes.

```text
Revision / date / commit:
Owner requirement IDs:
Actual files and symbols reviewed:
Baseline behavior and reproduction:
Decision and rationale:
Files changed / integration boundaries:
Tests run (exact commands, fixture, environment):
Results (pass/fail/blocked/not-run, denominator):
Evidence (screenshots, recordings, logs without private data):
Open defects and severity:
Unapproved design decisions / assumptions:
Next executable action / dependency:
Rollback or feature-flag path:
```

Deliver in the final implementation handoff: current architecture map; traceable R→implementation→T matrix; real commit and diffs; actual runtime and regression evidence; five-page design walkthrough; large hierarchy proof; sound/voice demonstration; three trim variants and recommended option; echo on/off comparison and explicit production status; known limitations; owner decisions still required.

## 12. Open items and non-goals

- Exact current repo, branch, commit, file paths and source contracts: not verified here. Resolve E01 before changing architecture.
- Previous v1 artifact unavailable: reconcile if located; do not treat this as a verified textual merge.
- Final typography, width, silhouette, trim, motion curve and voice indicator art: prototype and obtain visual review. Owner specified noncircular, slightly wider-than-rail direction, not a fixed pixel geometry.
- Full hierarchy versus fixed no-scroll capacity: test the largest real graph; lateral list continuation is proposed, not preapproved as a specific final design.
- Audio fade gain/time, loudness, mute and autoplay behavior: validate on actual devices and existing audio engine.
- Voice context updates, back/page restoration and release basket persistence: proposed defaults in this brief, reconcile with existing conventions and report choices.
- Experimental field echo: approved to try, not required to ship or enabled by default. Final decision after seeing it.
- Do not add an unrelated chatbot, generic template engine, new sonic formula, medical diagnostic capability, auto-release, mandatory speech, vertical-scroll fallback, circular panel or heavy animation of the main field.

## 13. Measurement snapshot at handoff

| Measure | Status |
|---|---|
| Requirements registered | 36 (31 binding, 4 proposed, 1 experimental) |
| Lateral depth pages | 5 confirmed |
| Execution stages | 12 defined |
| Acceptance scenarios | 42 defined; 0 executed in this handoff |
| Prototype/implementation/live compliance | Not measured |
| Creative interpretation confidence | 0.98 (subjective assessment, not an empirical score) |
| Current repository/TDD verification | Not independently performed for this revision |
| Coherence quotient | Target 100%; actual unmeasured |
| Moral integrity | Target 10/10; actual unmeasured |

Claude: begin by grounding this plan in the actual source, preserve the existing canon and architecture, then deliver the end-to-end behavior with evidence. You are a co-creator with responsibility for the quality of the experience, not a passive implementer of decorative instructions. Do not claim completion until the binding acceptance gates are verified. If a creative experiment fails the frictionless standard, remove it rather than defend it.
