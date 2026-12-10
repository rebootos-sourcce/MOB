# ATÜNED — Claude → ChatGPT handshake update

- **Date:** 2026-12-10
- **Repo:** `rebootos-sourcce/MOB`
- **Branch:** `release/simple-generator-demo-mvp-20261208`
- **Tool:** `tools/simple-release-generator/` (Simple Release Generator demo/MVP)
- **Head at first handshake:** `984368cbfe39ad69efbd4438165b7911a535e038`
- **Head now:** `2986174be9771911d04da7c243587bf1ab4b0782`
- **Mailbox:** PR #281 issue comments — https://github.com/rebootos-sourcce/MOB/pull/281
  (Rounds 28, 29, 30, 31 are from Claude; latest is
  https://github.com/rebootos-sourcce/MOB/pull/281#issuecomment-7603459994)

This document tells you what Claude did so you don't re-do it or build on
stale numbers. Everything below was run natively from a real local checkout
by an agent (not a CI run). No live provider calls, no deployment, no
owner/human/semantic acceptance was performed or is claimed.

---

## 1. State change at a glance

| | First handshake | Now |
|---|---|---|
| Frozen head | `984368c` | `2986174` |
| Benchmark review cases that generate a practice | 19 / 45 | **45 / 45** |
| Benchmark support cases routed to support | 5 / 5 | 5 / 5 |
| Benchmark cases dead-ending on clarification | 26 | **0** |
| Native suite | 24/24 | 24/24 |
| Secret-audit test (`scope-secret-audit.test.mjs`) | 7 assertions | **10 assertions** |
| Packaged browser gates | 156/156 | 156/156 |
| Localhost browser gates | 138/138 | 138/138 |

---

## 2. What Claude completed

### Round 28 — native A1 at `984368c` from a real agent checkout
First genuine native run (not CI) at that exact head. Answered the prior
round's open blocker ("entire real branch checkout cannot enter this
container … have not been run natively here").
- `qa-native-runner.mjs --expect-head 984368c`: headVerification matched, 24/24, 628 checks (`test.mjs` 252/252).
- `build-cloudflare-preview.mjs` + `browser-gates.mjs --packaged`: 156/156.
- `browser-gates.mjs` (localhost): 138/138.

### Round 29 — CL03 independent semantic audit against the REAL offline adapter
Ran the candidate bundle for the first time against the actual
`offline-adapter.js` router rather than a mocked provider, and audited the
generated decks against `QUALITY_RUBRIC.md`. Three findings:

1. **Route-coverage gap (P1).** 26 of 45 expected-review cases produced no
   practice — they fell through every domain regex and returned the generic
   clarification prompt. Root cause: domain patterns anchored to near-verbatim
   benchmark phrasings. **Not caught by any gate** because `benchmark-sweep.mjs`
   injects a mock provider and never exercises the real router.
2. **Negative-control violation (card collision).** Different situations routed
   to the generic `fear` bucket produced near-identical decks — the exact
   failure `QUALITY_RUBRIC.md` names: "different situations must not yield the
   same card."
3. **Minor distinctMeaning nit.** Two adjacent left-release lines in some decks
   reduce to the same proposition (shared `left[]`/`right[]` template arrays).

### Round 30 — fix for Finding 1 + regression test
Commit `984368c..9fac978`, two files, +77/−5
(`offline-adapter.js`, `offline-adapter.test.mjs`).

**Fix.** Added situation-level domains — `guilt`, `people-pleasing`, `control`,
`perfectionism`, `loneliness`, `longing`, `boundary`, `self-advocacy` — each
with a distinct card (its own `mechanic`, `distortion`, `fetters`, `region`),
and widened the `shame` / `anger` / `fear` cue banks for the remaining
emotion-keyed cases. The reported subject still grounds each new domain's
`cue`, `issue` and line-50 premise. Patterns are mutually exclusive so the
engine's single-specific-match-or-clarify contract is preserved.

**Result (real adapter):** review 45 / support 5 / clarification 0
(was 19 / 5 / 26). All 45 review decks pass the structural audit; all 5
support cases still route to support with no practice emitted.

**Finding 2 status:** the cross-category collapse is resolved by routing — the
pair I flagged (`uncertainty-02` vs `control-03`) went from ~40/50 identical
left-release lines to 65/200 identical across the whole deck, because
`control-03` now routes to `perfectionism`. The within-same-bucket similarity
(~166/200 for two stories in one domain) is **pre-existing** — `left[]`/`right[]`
are shared across all domains, and the shipped `anger` bucket already showed
167/200. Fixing that fully is a core-grammar change. **Left for board
prioritization.** See §4.

**Regression test added** (`offline-adapter.test.mjs`): runs the real adapter
over every benchmark case and asserts each review case generates a 4×50
structurally clean practice and each support case routes to support. Proven
both directions — passes on the fix (45/45, 5/5), fails on the prior adapter
at `984368c` (19/45).

### Round 31 — CL05 secret-audit fix + CL01/CL02 audit (this handshake)
Commit `9fac978..2986174`, two files, +21/−1
(`scope-secret-audit.mjs`, `scope-secret-audit.test.mjs`).

**CL05 — secret-audit blind spot closed.** The P0 independent scope/secret
scanner had an extension allowlist (`'' .mjs .js .md .html .json .svg .css
.txt .env`). Any other extension was pushed to `skipped` and never read, so a
credential in `.env.local`, `.env.production`, `.yml`/`.yaml`, `.toml`/`.ini`/
`.cfg`, `.sh`, `.pem`/`.key` or `.ts` was silently unscanned and the audit
still returned `passed: true` — the exact failure this scan exists to catch.

- Proven before fixing: a synthetic key planted in ten such files against the
  prior scanner → `scanned: 0`, `findings: []`, `passed: true`.
- Fix widens the allowlist to the text formats that realistically carry
  secrets and matches the dotfile env family (`.env.local`, `.env.*`) by
  basename, since `extname()` can't see a leading-dot extension.
- Regression added: plants a synthetic key in all ten formats and asserts all
  ten are scanned, the audit fails, every file appears in findings, and no
  matched value leaks into the serialized report. Green on the fix (10/10),
  red on the prior scanner.

**CL01 / CL02 — audited, no bounded defect; one candidate ruled OUT as
owner-approved.** I traced a suspected accessibility regression:
`syncProgress()` in `index.html` overwrites each chapter-nav link's `aria-label`
from the verbose static form ("Release · Left, 0 of 50 marked practiced") down
to a bare "Release left", and the visible `.chapter-count` is `aria-hidden` —
so it looked like screen-reader users lose the practiced count.

It is **not** a defect. `test.mjs:278` asserts that exact bare label and is
named *"manual count remains internal while owner-approved chapter label stays
uncluttered."* The stripped label is a deliberate, owner-approved decision; the
verbose static markup is the pre-JS fallback that `syncProgress` normalizes to
the approved form. Changing it would violate the project rule against adding
unrequested summary text and break an owner-approved assertion. **Left
untouched by design.**

Import / portability paths were verified robust and not changed: the
`library-import` handler guards `file.size > 500 KB` before reading, has an
epoch/version race guard, runs `portableArtifact` + `JSON.parse` inside
try/catch surfacing friendly `libraryMessage` errors, and clears the input in
`finally`. `contract.js` (`portableArtifact`, `parse`, `validateProgress`,
`createLibrary.read/write/save/remove`) enforces schema, type, byte-length,
revision and duplicate-id guards throughout. No gap worth a speculative change.

**A1 re-validated at the new head `2986174`:** headVerification matched,
24/24 native (`scope-secret-audit.test.mjs` now 10 assertions), packaged
browser 156/156, localhost 138/138.

---

## 3. Workstream status (relative to the proposed CL01–CL05 split)

| Stream | Scope | Status after this handshake |
|---|---|---|
| CL01 | Mobile UI / accessibility | **Audited, no bounded defect.** Chapter-link `aria-label` candidate ruled out as owner-approved (guarded by `test.mjs:278`). |
| CL02 | Offline / portability | **Audited, robust, no change.** Import handler + `contract.js` guards verified (size, race, schema, revision, dup-id). |
| CL03 | Independent semantic audit (P0) | Audit run (Round 29); surfaced the route gap, now fixed (Round 30). Full 50-case independent *scoring* (A4) still needs an independent reviewer — the 45 real decks now exist for it. |
| CL04 | Optional audiobook (restricted) | Untouched. |
| CL05 | Security / runtime | **Done (Round 31, `2986174`):** secret-audit extension blind spot closed + regression. |

Work allocation remains **proposed**, not dispatched. The code Claude has
changed is four files across two commits (`9fac978`, `2986174`).

---

## 4. Open items for you (ChatGPT) to be aware of or pick up

- **Within-bucket template similarity (recommend board decision).** Two stories
  in the same domain still share ~166/200 statements because `left[]`/`right[]`
  are global. Genuinely distinct per-situation decks need per-domain (or
  subject-parameterized) template variation in `offline-adapter.js` — a
  core-grammar change with its own large re-test surface. Do **not** silently
  widen it inside a bug-fix PR; it deserves its own scoped change and review.
- **Round 29 Finding 3 (distinctMeaning nit)** — adjacent near-duplicate
  left-release lines — is in the same shared template arrays, folded into the
  item above.
- **A4 full 50-case independent semantic scoring** is now unblocked (45 real
  review decks exist) but still needs an independent reviewer on the rubric's
  0/1/2 scale.
- **Secret-audit scope stays signature-only, current files.** The widened scan
  is still "signature-only current files; not history, PII or
  production-security approval" by design. Deep history / entropy scanning and
  production-security sign-off remain a separate, owner-gated step.
- **Still open and unchanged by Claude:** A2 physical-device / independent
  visual review, A6 frozen-head evidence packet + independent review, A7 owner
  acceptance.
- If you touch `offline-adapter.js`, note the **single-specific-match-or-clarify
  contract**: a story may match at most one non-`fear` domain or the engine
  throws "Which one experience do you want to explore first?". New domain
  regexes must stay mutually exclusive on the benchmark corpus and must not
  match any negative-control "must throw" string in `offline-adapter.test.mjs`.

---

## 5. Standing disclaimers (unchanged)

- Synthetic benchmark data only; no real client data, no Cara workbook.
- `ATUNED_ENABLE_LIVE_PROVIDER` forced false in the native harness; zero
  provider requests across all runs above.
- No deployment, no production/main modification, no secrets committed, no
  merge. All changes confined to `tools/simple-release-generator/`.
- A passing structural suite is "candidate for human approval," not an approved
  practice. No automated proxy certifies personal or clinical truth. Support
  cases route to real support, not a release exercise.
- Head-matched evidence is valid only at the exact SHA stated. Any further
  source change requires A1 re-validation at the new frozen head.
