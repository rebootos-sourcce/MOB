# CQ as the Atüned intelligence layer — architecture review R001

**Date:** 23 December 2026  
**Status:** Proposed integration contract; repository inspection, not live production certification.  
**Owner direction:** CQ is the natural conversational focal point for the entire product. It knows the stack from nerve to celestial, discerns movement without defining the person, and can read or act through the owning modules. This direction extends the 22 December CQ hub spec, including its explicit exclusion of voice deletion.

## 1. Decision and scope

CQ is one conversational interface over existing domain owners. A person may also use the individual screens. Both paths read and change the same authoritative record. CQ investigates a thread from a deviation in coherence through intention, action, resistance, body report, story, recurring pattern, archetype expression, and symbolic celestial context. It states what was reported, offers inferences as testable readings, and accepts correction as an authoritative personal verdict.

The 100 percent coherence reference is a design lens for inquiry, not proof that the software is perfectly coherent or that every value below 100 identifies pathology. A positive or mixed experience is also a valid thread. The seven affirmations, 10 pillars and 21 measured laws must retain their distinct registries and versioned relationships; do not silently collapse them.

One operational CQ score remains. Current `compute.js` uses `CQ_MODEL=2` and `cqSum()` over the 21 laws. The owner's conceptual formula, `(Intention × Integrity) / Resistance`, describes the same behavioral mechanism and is not a request for a second competing public CQ. Before any scoring change, write worked examples mapping intention as said-versus-did, integrity as law expression, and resistance as observed conditioning. Test zero or unknown intention, zero resistance, partial law coverage, and whether a single action is counted repeatedly. Keep the current calculation until a versioned replacement passes those examples and migration rules. This is a measurement design task, not a release blocker for read/action integration.

## 2. Verified foundations and limits

| Area | Source on `main` | Current reading | Next connection |
| --- | --- | --- | --- |
| Conversation hub | `atuned_src/engine/hubintent.js`, `atuned_src/ui/hub.js` | Deterministic intent matching, several local reads, staged confirmation and limited writes exist. | Extend the existing door for voice, text and taps; add typed capability registration and broader actions. |
| Profile and evidence | `atuned_src/engine/schema.js`, `evidence.js`, `storyui.js` | Local profile and story records; eight evidence states and correction logic. | Versioned personal projection and correction dominance at every answer boundary. |
| Model path | `atuned_src/engine/srcmodel.js`; Reboot-OS `atuned/server/src/talk.js`, `talk-context.js` | Bounded brief is sent to the model, but its plain-text facts can lose observed/inferred status. | Typed fact packets and an answer compiler that limits personal assertions by provenance. |
| CQ | `atuned_src/engine/compute.js`, `data/quizcq.js` | 21-law calculation and 42-question quiz exist. | One explainable CQ snapshot with law coverage and evidence links. |
| Release and ritual | `atuned_src/ui/release.js`, `quickrelease.js`, `ritual.js` | Existing writers, ledger and calendar. | Call owning writers through exact-target action contracts and verify saved receipts. |
| Psyche and celestial | Reboot-OS `atuned/src/45_the-psyche-map.js`, `atuned/data/celestial/` | Visual psyche layers and Eastern, Western and numerology records. | Versioned traversable relations; Human Design completeness and calculation path need separate audit. |
| Notifications | Reboot-OS migrations for push subscriptions and reminders | Content-free web push foundation, not a verified SMS or personalized-summary service. | Notification preferences, schedule and outbox semantics, time zones, delivery receipts. |
| Hub spec | `docs/cq-hub/FINAL-CQ-HUB-SPEC.md`, `ADDENDUM-curiosity.md`, `ADDENDUM-talktime.md` | Narrow alpha action set; curiosity addendum supersedes happy-word veto. | Reconcile as one versioned authority map; retain historical decisions and mark added scope. |

The existing `source_evidence_bus.js` is a provisional read-only packet shaper with no write authority. The existing feedback outbox excludes private story, CQ and profile fields; it is not a ready-made personal action/event store. These two components must not be described as the completed CQ integration.

## 3. Three-layer relationship model

| Layer or bridge | Candidate content | CQ behavior | Evidence boundary |
| --- | --- | --- | --- |
| Physical | Nerve, plexus, reported sensation and address; fetter through complex or hyper-complex/super-complex as the canonical registry specifies | Describe timing, movement, intensity, location and change | A body location is user-reported unless instrumented; a nerve mapping is a model relation, not a diagnosis. |
| Psychophysiological bridge | Story, behavior, protective pattern, masks and repeated response | Trace what happened before and after and what intention was interrupted | Preserve direction and source of each association; do not promote correlation into cause. |
| Psychological | Archetypes, sub-avatars, domains and blueprints; negative impressions obscuring expression | Ask what was trying to express, what interrupted it, and whether the reading fits | Archetype readings are hypotheses unless confirmed. |
| Psychospiritual bridge | Values, purpose, meaning, chosen practice and reported spiritual experience | Offer a lens and invite the person's own interpretation | The person decides meaning; CQ never asserts a hidden spiritual cause. |
| Celestial | Eastern and Western systems, Human Design, numerology | Supply optional symbolic context for a morning read or a requested exploration | Source, calculation inputs, date, time zone, version and uncertainty travel with each reading. Symbolic context is not a physiological measurement. |

Make relations traversable in both directions, with explicit edge type (`associated_with`, `reported_at`, `expresses`, `obscures`, `supports`, `hypothesized_from`, `derived_from`) and version. Do not substitute `causes` for an association. A query retrieves a bounded subgraph for the current thread, not the full graph on every turn.

## 4. Minimal domain contracts

### 4.1 Personal fact packet

```ts
type EvidenceState = 'observed'|'inferred'|'candidate'|'supported'|
  'confirmed'|'rejected'|'corrected'|'unknown';
type FactPacket = {
  id: string; subjectId: string; topic: string; value: unknown;
  sourceKind: 'person'|'module'|'model'|'canon'|'symbolic';
  evidenceState: EvidenceState; evidenceIds: string[];
  originalWordsRef?: string; correctionOf?: string; rejectedBy?: string;
  canonVersion: string; algorithmVersion?: string; profileRevision: number;
  observedAt: string; expiresAt?: string; consentScope: string;
};
```

The model receives only selected packets. Rejected facts cannot be used as personal claims. Corrected facts replace the prior personal reading in projections and in the next model brief. Unknown is never converted to zero. A model suggestion does not become a confirmed personal fact because it appears in a brief. The server wording that treats all brief notes as “true and theirs” must be revised in concert with typed packets.

### 4.2 Read projection

```ts
type CQReadView = {
  profileId: string; profileRevision: number; evidenceRevision: number;
  correctionRevision: number; ritualRevision: number; canonVersion: string;
  localDate: string; timeZone: string;
  cq?: {value: number|null; lawCoverage: number; algorithmVersion: string};
  heaviest?: {addressId: string; evidenceIds: string[]; status: EvidenceState};
  today?: {ritualIds: string[]; recentReceiptIds: string[]};
  celestial?: {sourceVersion: string; inputCompleteness: string};
};
```

Build from the authoritative profile and evidence ledger, not a new competing store. Cache only derived, minimal views. Invalidate on story save, verdict/correction, ritual write, release receipt, profile change and deletion. Key a morning view additionally by local date, time zone and celestial source/version. Never let a stale cached sentence speak after a correction.

### 4.3 Capability and action

```ts
type CQAction = {
  turnId: string; profileId: string; expectedProfileRevision: number;
  capability: string; targetType: string; targetId: string; args: unknown;
  proposedFrom: 'explicit_request'|'model_suggestion';
  confirmationToken?: string; idempotencyKey: string;
};
type ActionReceipt = {
  actionId: string; capability: string; targetId: string;
  status: 'saved'|'not_saved'|'cancelled'|'needs_clarification';
  committedRevision?: number; changedIds: string[]; occurredAt: string;
};
```

Each owner registers `read`, `resolveTarget`, `preview`, `authorize`, `execute`, `readBack` and `undo` where possible. The model may suggest a capability; the app validates the account, profile, exact target, entitlement, current revision and confirmation, then calls the owning writer. A repeated turn or retry returns the same result. CQ says “done” only from a saved receipt. An ambiguous target asks for a choice. A story containing a command-like phrase remains a story unless the person clearly requests an action. The current hub's confirmation behavior is a starting point, not a reason to add an unbounded agent tool loop.

Deletion by voice is **new owner direction** beyond the 22 December hub spec. Resolve the exact item, preview its name and scope, obtain one clear yes, write a recoverable tombstone where feasible, propagate invalidation to projections and reminders, and give a receipt. Account-wide irreversible deletion requires its own product and data-retention contract; do not equate it with removing one ritual.

## 5. Conversation and inference algorithm

1. Pass the safety, echo and speech-finalization doors.
2. Resolve a deterministic known command/read first; do not send a command to story storage.
3. For an open story, preserve exact words and chronology. Detect both **weight and light**; keep mixed signals separate. The curiosity addendum supersedes the earlier happy-word veto. Do not offer a release merely because a happy event includes a difficult word.
4. Extract behavioral sequence: event, intention, action, reported sensation, consequence, repetition. Follow the user's active detail before exploring origin. Do not ask about childhood or family until the person raises it or repetition supports a gentle question.
5. Generate a bounded candidate reading from relevant facts and subgraph. Label model assumptions as candidate; never use a definition as a substitute for observed movement.
6. Ask one useful question or give the requested answer first. The person can confirm, correct, reject or pass. Persist their verdict and invalidate stale projections.
7. Offer a release, ritual or other action only when it fits the thread and the person asks or accepts. The owning module executes.
8. After action, verify the saved result and update the read view. Later CQ readings cite the same event and its evidence without silently counting it several times.

Example golden line: “My daughter passed her test; I'm proud and also tired.” Preserve pride and tiredness. Do not infer bereavement from “passed,” invent a grief address, or force a release.

## 6. Performance contract

The 22 December hub spec reports approximately **3.5 seconds median** from end of speech to first sound. Its **1.18-second typical / 2.0-second slow** pipeline is an estimate. Establish measured p50 and p90 on a real phone before treating any target as achieved. Preserve the spec's P0 target of 2.5 seconds typical / 4 seconds slow as a gate to validate, not as a current result.

- Fast lane: known reads and safe commands use a local precomputed view and deterministic executor; no model call.
- Conversation lane: select only topic-relevant evidence packets and graph edges, with a strict context budget; one model request for the uncertain turn. A brief may be precomputed but must be invalidated synchronously on correction.
- First useful sentence: answer a direct request before elaboration. Stream only checked text; an unverified action result cannot be spoken early. Chosen dramatic pauses are tracked separately from network lag.
- One audio owner: conversation, release narration or audiobook. Interruption must stop speech and prevent playback from being recognized as the person's story.
- Bound the work: token and retrieval budgets, per-stage timeouts, cancellation, backpressure, quota-aware graceful fallback and deduplicated requests. Avoid full-stack prompt dumps and unbounded model tool loops.
- Observability: measure end of speech, intent resolved, context ready, model first sentence, line checked, voice first byte, first audible and saved receipt. Log codes, counts and timings, not private words.
- Performance gates: p50/p90 first audible and first useful answer; local command latency; cache hit and stale-read rate; context size and cost; model error/fallback; zero false “saved” claims; zero unauthorized writes. Test on iPhone and Android under slow network and interrupted audio.

## 7. Morning summary and notifications

The morning read is a derived answer, not a second source of truth: one timely verified personal fact, today's confirmed practice, one optional celestial lens, and a question or choice if useful. It may trace celestial to psychological to physical as a symbolic interpretation, but never asserts that astrology caused a symptom. It exposes supporting evidence on request. A correction, ritual change, date rollover or birth-input change invalidates the cached summary.

Calendar writes require local time zone, daylight-saving rules, recurrence, conflict detection and read-back. Existing web push subscriptions are for generic/content-free reminders. Personalized SMS needs consent, phone verification, delivery provider, opt-out, quiet hours, retries, cost controls and an outbox that is explicitly authorized to hold the minimum delivery payload. Do not reuse the current feedback outbox with private data.

## 8. Delivery and acceptance

| Stage | Scope | Exit gate |
| --- | --- | --- |
| A. Authority and current-state audit | Reconcile final hub spec with curiosity/talktime addenda and this owner direction; map code paths and data owners. | Each requirement marked implemented, tested, unverified, blocked or conflict, with source and date. No proposed behavior presented as shipped. |
| B. Evidence and read view | Typed fact packets, provenance-aware answer compiler, correction invalidation and minimal CQ view. | A rejected inference never returns as fact after the next turn, reload or profile switch; empty/unknown fields stay empty. |
| C. Action vertical slice | Heaviest address → evidence → confirmed quick release → receipt → scheduled ritual → read-back. | Golden run on own profile and example profile; no wrong target, no premature “done,” no duplicate write on retry. |
| D. Full-stack thread | Versioned edge registry, bounded subgraph retrieval, archetype obscuration and symbolic celestial lens. | Can explain a relationship without asserting unsupported causation; mixed/light stories pass. |
| E. Expanded actions | Calendar edit, recoverable item deletion, reminder preferences, morning view; SMS only after provider and consent contract. | Exact-target confirmation, successful and failed action receipts, undo path, time-zone tests and delivery tests. |
| F. Production quality | Real-device voice, streaming, interruption, privacy, load and cost tests. | Measured latency and accuracy gates; no invented personal fact; zero unauthorized writes; rollback and recovery exercised. |

The January 4 alpha scope in the prior spec is narrow. Stages D and E are new or expanded scope and must not be counted as already shipped. No vendor deprecation date, model name, price, or completion estimate from the hub papers is production fact until separately verified.

## 9. Open decisions to resolve with worked examples

1. Exact versioned mapping from the owner's conceptual coherence formula to the single operational CQ, including absent intention and resistance normalization.
2. Canonical names and edges for fetter → super-complex, domains and blueprints; which visual slots are only display placeholders.
3. Human Design computation and provenance, and which celestial inputs may be used when birth time is unknown.
4. Which deletion scopes are reversible, and whether user-directed deletion includes story text, derived claims, scheduled reminders and provider copies.
5. Calendar ownership and whether SMS is required in alpha or a later release. The user has expressed the desired capability, not a vendor or delivery timeline.
6. Privacy and retention contract for a server action log if cross-device transactional writes are introduced; the current local profile and feedback outbox are not that log.

## 10. Sources and review confidence

- `docs/cq-hub/FINAL-CQ-HUB-SPEC.md`, `ADDENDUM-curiosity.md`, `ADDENDUM-talktime.md` (22 December).
- MOB `atuned_src/engine/{hubintent,cqplug,evidence,compute,schema,srcmodel}.js`, `atuned_src/ui/{hub,ritual,release,storyui}.js`.
- Reboot-OS `atuned/server/src/{talk,talk-context}.js`, `atuned/server/test/latency.test.mjs`, celestial data and user schema.
- `CQ100_CQ_ENLIGHTEN_COMPLETE_MASTER.md` and `ATUNED_SYSTEM_BUILD_AND_AI_HANDOFF_v2.md` in the owner's saved materials, used as historical contracts rather than runtime proof.

Technical/source inventory confidence 0.92; integration gap completeness 0.80; proposed sequence 0.88; live end-to-end certification 0.40. Values review: truth/traceability 9/10, action integrity 10/10, story fidelity 10/10, performance discipline 9/10.
