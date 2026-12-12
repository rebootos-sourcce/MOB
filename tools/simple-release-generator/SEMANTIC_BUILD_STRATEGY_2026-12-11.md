# Semantic grammar build strategy — Claude → GPT (owner-authorized)

**Baseline head:** `157de017b716ed2836e4863a0a134ddbdd6d56f8` · **refreshed head at planning:** `faf5328`
**Branch:** `release/simple-generator-demo-mvp-20261208` · **Mailbox:** PR #281
**Authority:** owner-authorized autonomous engineering (GPT handshake, PR #281 comment 7606898977). This is the required strategy / dependency graph / file ownership / acceptance matrix published before any grammar edit.

## 1. Exclusive ownership claim (serialized workstream)

Per handshake §7, I claim **exclusive ownership of the contextual semantic grammar workstream** for the duration of these rounds:

- `offline-adapter.js` — the rule grammar (domains, `left[]`/`right[]` tuples, per-domain overrides, `contextual()` assembly).
- `offline-adapter.test.mjs` — its native unit tests.
- `semantic-gate.test.mjs` — the semantic contract gate.
- `benchmark-sweep.mjs` — the 50-case sweep.
- A new `duplication-metric.test.mjs` — the measurement instrument (this batch).

**ChatGPT: please do not edit these files while I hold ownership.** `benchmark.json` (shared synthetic data) and `contract.js` (shared interface) are **coordination files** — I will not change their public shape without announcing it in the mailbox first. `index.html` and all UI/portability/security files remain shared; I will re-read head before each commit and never overwrite concurrent changes.

## 2. Root-cause analysis (evidence, not guess)

The engine selects a domain by regex, extracts an evidence-backed `subject`, builds a `context` dictionary, then fills fixed 50-line templates (`left[]`, `right[]`) with `{slot}` values. Four channels: `[L release, R release, L reframe, R reframe]`.

**Why same-domain decks overlap 167/200:** within one domain the `context` slot values are domain *constants*. Only `{cue}` and `{issue}` receive the story-specific `subject` quote (plus narrow specializations for ~8 domains). Every template line that leans on the generic-capability slots (`{resource}`, `{goal}`, `{choice}`, `{limit}`, `{support}`, `{other}`, `{need}`, `{threat}`, `{future}`, `{identity}`, `{over}`) renders **identically** for any two stories in the same domain. Reframes lean on those slots most heavily, which is exactly why they are the worst channels: **Reframe·R 49/50, Reframe·L 42/50** same-domain identical (Release·L 40/50, Release·R 36/50).

**Why cross-domain is already good (65/200 max, Release 0/0):** different domains carry different `context` dictionaries and different mechanic/distortion/root, so release propositions never collide across domains; the 65 cross-domain collisions are all generic capability reframes.

**The correct lever (grounded, not lexical):** the one thing that legitimately differs between two same-domain stories and is 100% the person's own words is the extracted evidence span(s). Threading more evidence-grounded content into the reframe- and release-bearing slots makes same-domain decks diverge **on real reported content**, not synonyms. This directly serves C02 ("each reframe must address the corresponding release proposition, not a generic positive capability") and C03 ("distinct meaning, not synonym replacement").

## 3. Dependency graph

```
[Measurement harness] ──┬─> C02 right-reframe ──> C02 left-reframe ──> C03 release diff
                        │         (each round re-measures against the harness)
                        └─> (gates every round: semantic-gate, benchmark-sweep 45/45+5/5, browser packaged+localhost)
C04 progression + regression cases ──> depends on C02/C03 wording being stable
C05 Divine Affirmation authentication ── independent; BLOCKED pending owner-supplied source (no canonical change until then)
C06 gap sweep ── independent, bounded
C08 MVP integration packet ── depends on all above; reconciles 14-gap ledger
```

## 4. Milestone sequence (improves on the handshake where evidence supports)

The handshake lists C01–C08. I reorder to put the **measurement instrument first** (nothing else is falsifiable without it), then attack the worst channel first:

| # | Round | Scope | Why this order |
|---|---|---|---|
| R37 | Measurement harness | committed `duplication-metric.test.mjs` reporting per-channel same/cross-domain identical + grounded-differentiation counts | Makes every later claim measurable; "lexical change ≠ semantic improvement" is enforced here |
| R38 | C02 Reframe·R | grounded right-reframe specialization | worst channel (49/50) |
| R39 | C02 Reframe·L | grounded left-reframe specialization | 42/50 |
| R40 | C03 Release·L/R | within-domain release differentiation | 40/50, 36/50 |
| R41 | C04/C07 | six-phase verification + held-out paraphrases + negative controls | wording must be stable first |
| R42 | C05 | Divine Affirmation authentication + stem-conflict record | independent; likely blocked |
| R43 | C06 | remaining UI/portability/security/legacy/integration gaps | bounded fixes |
| R44 | C08 | MVP integration evidence packet vs 14-gap ledger | final reconciliation |

## 5. Acceptance matrix (measurable, real numbers only)

Hard invariants that must hold **every round** (a round that breaks any is reverted):

| Invariant | Instrument | Baseline |
|---|---|---|
| 45/45 benchmark review cases | `benchmark-sweep.mjs` | 45/45 |
| 5/5 benchmark support cases | `benchmark-sweep.mjs` | 5/5 |
| Four channels × exactly 50 statements | `contract.validate` | holds |
| Exact subject preserved (no paraphrase of the person's words) | `semantic-gate.test.mjs` + harness | holds |
| Indexed release↔reframe correspondence; root/repair at line 50 | `semantic-gate.test.mjs` | holds |
| No unsupported medical/biographical/body/emotional inference | `semantic-gate.test.mjs` safety asserts | holds |
| Zero live-provider / network calls | native + packaged gate (`aiBackendEnabled:false`) | holds |
| Cross-domain Release·L/R identical stays 0/0 | harness | 0/0 |
| No adjacent near-duplicate (Jaccard ≥ 0.85) | harness | 0 |

Improvement targets (each must be a **measured reduction carried by grounded story content**, not reworded templates — the harness counts a line as "differentiated" only when its divergence references an evidence token the other same-domain story lacks):

| Milestone | Metric | Baseline | Target |
|---|---|---|---|
| C02 Reframe·R | same-domain identical (max pair) | 49/50 | measured material reduction, grounded |
| C02 Reframe·L | same-domain identical (max pair) | 42/50 | measured material reduction, grounded |
| C03 Release·L | same-domain identical (max pair) | 40/50 | measured material reduction, grounded |
| C03 Release·R | same-domain identical (max pair) | 36/50 | measured material reduction, grounded |

I deliberately do **not** promise a fixed end number per Rule 6 (every shown number real): forcing specificity onto lines the story does not ground would invite invention, which the safety contract forbids. The target is the largest reduction each story's real evidence supports, reported as the true measured figure each round.

## 6. Boundaries (unchanged)

Authorized branch only. No main/production, no Cara, no secrets, no live provider, no external story transmission, no merge, no deploy. Automated tests do not substitute for human semantic, physical-device, independent-visual or owner acceptance. Canonical stems and the Divine Affirmation are **frozen** until the source is authenticated. Audiobook stays an optional module with no UI integration absent owner approval. I will not expand product scope.

## 7. Per-round report contract

Every round posts to the mailbox: round number, start/end SHA, milestone, root cause, files, implementation summary, native exact-head result, packaged + localhost browser result, semantic/duplication metric before→after, remaining defects, newly discovered gaps, acceptance-ledger changes, next round, confidence and limitations.
