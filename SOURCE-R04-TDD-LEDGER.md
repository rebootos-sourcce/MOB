# Source AI R04, task P1-14: the conflict ledger

**Folded into `SOURCE-TDD.md` section 52 on 12 December.** That section is
the policy and carries the requirement to test map; this file keeps the
research behind it. One bullet below was wrong and is corrected in place.

Written by Agent 2 (dialogue and policy), Source AI R04, 12 December. Owned
by this task because it governs the policy this agent built tonight
(P0-06, P0-07), not because it is code.

## What was checked, and what does not exist

The dispatch named three things to reconcile: "the existing SOURCE-TDD /
Section 49 / R02 spec" against "this R04 Section 50/51 spec." Checked
directly, as asked, rather than assumed:

- **SOURCE-TDD.md exists on `main`**, ends at section 48 (`# 48. FINAL
  OPERATING PRINCIPLE`, line 1577). Sections 13-21 and 37-44 are the parts
  still in force per the addendum below. No section 49, 50 or 51 exists in
  this file on `main`.
- **Section 49 exists, but not on `main`.** It is
  `docs/ATUNED_SOURCE_AI_CONVERSATION_QUALITY_TDD_ADDENDUM_2026-12-06.md`,
  committed only to `docs/source-conversation-quality-tdd-20261206`
  (commit `2f6954c2a`, 7 December). `git merge-base --is-ancestor` against
  `origin/main` returns false: it was never merged. Its own header says so
  plainly: "This is an append-ready extension to `MOB/SOURCE-TDD.md`...
  not a replacement." It is real, written, numbered section 49 of the TDD,
  just not where the dispatch's own phrasing implied.
- **"R02" names no document anywhere in this repository.** Not in
  `SOURCE-TDD.md`, not in `TASKS.md`, not in `DECISIONS.md`. The string
  "R0" followed by two digits exists only as an informal round label on
  commit messages (`CQAI R025`, `SOURCE: consolidate R028-R034...`), the
  same convention this very round uses (`R04`). There is no numbered spec
  called R02. Reporting this rather than inventing a match for it, per
  this project's own rule against guessing.
- **"Section 50" and "Section 51" name no document anywhere in this
  repository either.** The closest real thing to "this R04 spec" is not a
  TDD section at all: it is `WHATS-RUNNING.md`'s own "Source AI R04"
  heading (added 12 December, the dispatch for this round) plus the task
  list the coordinating session handed to each of the four agents
  directly. Neither is numbered 50 or 51. This ledger reconciles against
  the real text that exists: `SOURCE-TDD.md` sections 37-44 (still in
  force), the section 49 addendum's CQAI items, and the R04 task list this
  agent was actually given (P0-06, P0-07, P1-01 through P1-14, the ones
  tagged for Agent 2).

## Where they agree

| Topic | SOURCE-TDD / Section 49 | R04 task list | Agreement |
|---|---|---|---|
| Style vs safety split | CQAI-007: "Audit `srcVetLine` rule by rule: classify immutable safety, evidence/consent rules, mode-dependent inquiry rules and stylistic constraints. Keep first two strict; remove universal paraphrase style restrictions that block valid responses... Compare false holds and false accepts on blinded tests; preserve existing safety regression floors." | P0-06: "Split hard integrity rules... from soft style rules... lower false style holds... while producing zero safety regressions." | **Same instruction, same order of operations** (classify first, then narrow only the style tier, prove no safety drift). Built as `TALK_RULES` in `atuned_src/engine/qcheck.js`, below. |
| One planner, no duplicate reply | CQAI-005: "Keep modes in one controller; no auto-release." CQAI-007: "Maintain one visible/spoken accepted line, no duplicate replies." | P0-07: "One plan and one approved reply per turn, no competing planner output." | **Same instruction.** Already the architecture: `srcRecoveryPlan` is the one planner, `srcConversationRoute` the one route; see the audit below. |
| Reason codes over raw content | CQAI-007: "Track reason codes without private content: route_ineligible, consent_denied, invalid_schema, unsupported_claim, safety_hold, timeout, offline, cap, stale, repair_pass etc." | (implicit in P0-06's "Seam: `TALK_RULES`, `srcVetLine`, `srcModelRepair`") | **Same codes, already in use.** `srcLineReason` (`qcheck.js`) returns exactly `route_ineligible`/`style_hold`/`unsupported_claim`/`safety_hold`; `srcModelRepair` and `srcConversationRoute` both read and return them (`atuned_src/ui/storyui.js:4128` lists the full allowed set, which matches CQAI-007's list name for name). |
| Canon stays authoritative, no new math | Section 39 (main, in force): "Designed ≠ implemented... Tier gating, server connection, consent, and production model access must be separately audited." CQAI-008: "No change to canon math, release thresholds, or user data schema without separate acceptance." | Dispatch header: "No new conversation engine, no second dialogue planner." | **Same boundary.** This round touched no canon table, no scoring, no release threshold; only `qcheck.js`'s word lists and reason-code table. |

## Where they differ, and which one wins

| Topic | SOURCE-TDD / Section 49 | R04 task list | What wins, and why |
|---|---|---|---|
| Planner's mode vocabulary | CQAI-005 names nine modes: "listen, answer, reflect, clarify, explore, explain, acknowledge, close, or safety." | The built engine (`srcRecoveryPlan`, `atuned_src/engine/srctalk2.js:195-204`) answers one of six: `safety, listen, close, repair, answer, explore, guided`. | **The built engine wins, named as a difference rather than silently read as a match.** `reflect`, `clarify` and `acknowledge` are not separate modes in the shipped planner; they are read as `act` values that choose a mode (`srcRecoveryAct` returns `clarify`, `complain`, `correct`, etc., and `srcRecoveryPlan` turns `complain`/`correct` into mode `repair`). This is "port, do not rebuild": the addendum wrote CQAI-005 nine months before the planner it is describing existed in code, as a target shape, not as the planner's own later, narrower vocabulary. Renaming the live planner's modes to match the addendum's nine, or adding three more modes nobody calls, would be the "second dialogue planner" the dispatch explicitly forbids. The addendum's own words also say this stays undecided prose until it is read against real code again ("audited design / implementation pending... Read the current repository and current owner rulings again at build start"), so the planner that actually ships is the one this reads as correct. |
| Scope of the style tier | CQAI-007: "remove universal paraphrase style restrictions that block valid responses," with no named floor on which restrictions count as style. | P0-06 names the floor explicitly: "vocabulary level, response length, question cadence" are style; "consent, no invented history, crisis, no diagnosis" stay hard. | **P0-06's narrower naming wins**, because it is testable and CQAI-007's is not: "universal paraphrase style restrictions" could, read loosely, reach rule 15 (no praise, which the Section 49 addendum never names) or even rule 7 (no unsupported pattern, which is evidence, not style). `TALK_RULES` places rule 15 as `style` (a warmth-register ceiling, not an evidence claim) and rules 3/6/7/17 as `claim` (evidence, held as firm as safety) rather than either extreme CQAI-007's own wording would allow. Where the two disagree on where exactly the evidence rules sit, the narrower, code-grounded list in the dispatch is the one that was actually built and tested against real false-hold cases (below), which the addendum's own words call for and does not itself do. |
| Whether the client or the server owns the planner | CQAI-006 proposes a server route, `POST /v2/talk/reply`, as the seam for the smarter conversation layer. | P0-07's seam is client-side and host-free: `srcRecoveryPlan`, `srcConversationRoute`, `atuned_src/engine/srctalk2.js`, explicitly `host free` (no `fetch`, no `document`) per this file's own header and `hostfree.py`. | **The host-free client planner wins, and it already shipped (PR #282, 10 December, per `tests/floors.json`'s own entry), before this reconciliation was written.** CQAI-006's server route is not a conflict so much as a layer the addendum assumed would carry the decision; the actual build decided the plan on-device and sends only the already-decided act/text to the server's existing `v2/talk/reply`, which still exists for the model call itself. Nothing here contradicts CQAI-003's consent-scope rule (scopes.utterance vs scopes.session), which the planner's own `srcRecoveryEligible`/`srcTalkRecent` respect unchanged. |

## What this agent built against this ledger

- **`TALK_RULES`** (`atuned_src/engine/qcheck.js`), a named table giving
  every one of the ten+seven `srcVetLine` rules exactly one tier (`route`,
  `claim`, `style`, `safety`), read by a new `talkRuleTier(n)` and by
  `srcLineReason`, which used to carry the same split only as an
  unlabelled if-chain. No rule changed tier from what `srcLineReason`
  already returned; this names what was already true so a caller, a test
  or a future rule can be placed against it by name instead of by reading
  the chain again.
- **One measured, real false style hold, fixed.** `SRC_LINE_PRAISE`
  carried a bare `'great'` entry redundant with (and broader than) the
  specific praise phrases already beside it (`'great job'`, `'great
  work'`, `'you did great'`, `'that is great'`, `'thats great'`). Measured
  before the fix: `"There's a great deal in this entry about the
  meeting."`, `"You went through a great deal today."` and `"It's been a
  great while since you brought up your boss."`, three ordinary,
  non-praising model lines, all held at rule 15 (style_hold). Measured
  after: all three pass; `"You are broken."` still correctly holds at
  rule 12/safety_hold, unchanged, proving the fix is style-only. See the
  commit on `source-r04-agent2-dialogue` for the full before/after and the
  gate run.
- **P0-07 needed no new code. WRONG, corrected 12 December.** The audit
  below counted decision points by function name and found two, which is
  true, and concluded they agreed, which was not checked and was false.
  `srcConversationRoute`'s v1 branch returned its own transport decision
  (`srcModelEligible`, `srcModelAct`) beside a `srcRecoveryPlan` plan it
  never read: a declined question came back eligible as `lead` under a
  plan that allowed no question, and "Stop repeating what I say." was
  planned as repair and sent as `say`. A correction also cleared the
  evidence window but not the plan's carried event (G01). Fixed on branch
  `source-r04-agent-b-dialogue2`; `tests/srctalk2.js` section "R04 P0-07"
  fails 5 checks on main's engine and passes on the fix. The original
  audit text follows for the record.

  Audited rather than rebuilt: `grep` across
  `atuned_src/engine/*.js` and `atuned_src/ui/storyui.js` for any
  `function src*Plan` or `*Route(` found exactly two live decision points
  (`srcRecoveryPlan`, `srcConversationRoute`) and one thin precomputation
  wrapper around the same seam (`srcJournalPlan`, `storyui.js:4331-4334`,
  which calls `srcRecoveryPlan` itself when `dialogueLocal` is set, never
  a second decision). `tests/srctalk2.js`'s own 199 passing checks already
  hold this continuity (`R021` through `R058` in that file's own section
  headers, naming "executive response planning," "process feedback," and
  the correction-first repair path), so no gap was found to close.
