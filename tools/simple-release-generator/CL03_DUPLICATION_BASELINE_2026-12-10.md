# CL03 — duplication baseline across the 45 real candidate decks

- **Date:** 2026-12-10
- **Head measured:** `49181849ec45dc67620d6ecb37a76d66a6e55c6a`
- **Source:** the actual `offline-adapter.js` router (loaded with `engine.js` +
  `contract.js` in a Node `vm`), generating each of the 45 non-support
  benchmark cases. No mock provider.
- **Status:** READ-ONLY measurement. No grammar, stem or engine edit was made.
  This is an automated structural measurement; it is **not** a human semantic
  review and **not** owner acceptance.

## Method

Each review case is generated once and flattened to 200 statements
(`[Release·L 1–50, Release·R 1–50, Reframe·L 1–50, Reframe·R 1–50]`). Four
measures:

1. **Adjacent near-duplicate propositions** — consecutive lines in the same
   channel whose token-Jaccard (after stripping the stem and punctuation) is
   ≥ 0.85.
2. **Same-domain identical** — for every pair of decks the router routed to the
   *same* pattern, count position-identical statements out of 200.
3. **Cross-domain identical** — same count for pairs routed to *different*
   patterns (the R02 negative control: different situations must not yield the
   same card).
4. **Unsupported inference** — statements asserting a body site, a
   medical/clinical mechanism, or a guaranteed outcome not grounded in the
   story (R04).

(The contract's `validate()` already forbids *exact* in-deck duplicates, so
measure 1 is about near-duplicates, and 2–3 about cross-deck repetition.)

## Results

| Measure | Result |
|---|---|
| Decks generated | **45 / 45** review (0 errors, 0 fell through to clarification) |
| Adjacent near-duplicates (Jaccard ≥ 0.85) | **0** |
| Same-domain identical, max | **167 / 200 (84%)** (range 159–167) |
| Cross-domain identical, max | **65 / 200 (33%)**; pairs ≥ 60%: **0** |
| Unsupported inference (anatomical / medical / promissory) | **0** |

### 1. Adjacent near-duplicates — 0

No channel has two consecutive lines at ≥ 0.85 Jaccard. (Round 29 Finding 3
flagged adjacent near-duplicates; at this threshold on the current head there
are none. A stricter threshold or a hand review may still find softer
near-synonyms — see "limits".)

### 2 & 3. Where the repetition lives — the Reframe channels, not the Release channels

This is the key structural finding. Breaking identical lines down by channel:

- **Cross-domain** (different situations, e.g. scarcity vs rejection,
  `uncertainty-01` vs `belonging-01`): **Release·L 0/50, Release·R 0/50,
  Reframe·L 26/50, Reframe·R 39/50** = 65/200. Every shared line is a generic
  reframe capability statement (e.g. Reframe·L 5: *"I know that I am capable of
  separating a worry from a known outcome."*). The Release channels are fully
  subject-specific and do **not** collide across situations — R02 holds at the
  release level.
- **Same-domain** (two stories in one pattern, e.g. `anger-01` vs `anger-02`):
  **Release·L 40/50, Release·R 36/50, Reframe·L 42/50, Reframe·R 49/50** =
  167/200. Here even the Release channels are largely shared, because two
  stories in one domain get similar subject extraction and draw on the same
  template arrays.

So the duplication has two distinct sources, and they call for different fixes:
- The **Reframe (right-side) capability statements are a shared scaffold** that
  repeats across *different* situations (65/200 cross-domain). Per-situation
  reframe specialization would differentiate them.
- **Within a single domain**, the Release channels also repeat (≈76/100),
  because the `left[]`/`right[]` template arrays are global and two same-domain
  subjects map through them almost identically.

Representative divergence (proof the Release channels specialize correctly,
`uncertainty-01` A vs `belonging-01` B):
- Release·L 1 — A: *"…uneasy about financial uncertainty…"* / B: *"…uneasy about hesitation about an anticipated dismissal…"*
- Release·L 5 — A: *"…worried about not having enough to meet my needs."* / B: *"…worried about my idea being dismissed."*

### 4. Unsupported inference — 0

No deck asserts a body site (pelvis/hips/chest/spine/jaw/throat/vagus…), a
medical/clinical mechanism (cortisol/amygdala/diagnose/clinically/cured…), or a
promissory outcome ("guaranteed to"/"will definitely"/"cures your"). R04 holds.

Note on a false positive worth recording: a naïve lexicon flagged 153 hits on
the bare word **"guarantee"**, but every one is the *grounded* striving the
story reports (e.g. *"that I am burdened by trying to guarantee my financial
future."*) — the person's own control pattern, not a promise the deck makes.
After excluding that verb sense, the true count is 0.

## What this baseline implies for the grammar (GPT-owned; not changed here)

1. The **Release channels already differentiate by situation** — leave them.
2. The duplication to reduce is in the **Reframe capability statements**: they
   repeat across different situations (the cross-domain 65/200) and are near-
   total within a domain (Reframe·R 49/50). Per-situation reframe specialization
   is where distinctness is bought.
3. **Within-domain** release repetition (two stories, same pattern, ≈76/100)
   needs subject-parameterized template variation — a core-grammar change with
   its own re-test surface. It is not a bug-fix and should be scoped on its own.

## Limits

Automated position-identity and token-Jaccard only. It does not judge whether a
statement is *true* for a person, whether the emotional arc is right, or whether
a non-identical line is still semantically redundant (a softer near-duplicate).
Those need the rubric's independent human 0/1/2 scoring, which this does not
replace. AI measurement is not human or owner acceptance.
