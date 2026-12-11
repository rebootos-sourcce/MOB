# A6 — Claude independent review (frozen head)

**Reviewed head:** `33b73ec` (branch `release/simple-generator-demo-mvp-20261208`). **Fix landed:** this commit. **Date:** 2026-12-11.
**Scope:** `offline-adapter.js` (owned engine), `contract.js`, `index.html` — full read, then fuzzing (single/multi-domain, unicode/emoji, long, punctuation-only, denial/negation, multi-sentence, multi-line) plus export and library-path inspection.
**Method:** adversarial, non-anchored independent read (fresh reviewer), every finding reproduced against the real engine before acceptance.

## Result: 2 genuine defects found and fixed; no others.

Heavily-tested surfaces held up: no near-duplicates, no exact-duplicate throws, export fully `esc()`'d (no injection — verified with a hostile export at real origin), no network path in offline mode, ReDoS bounds / crisis routing / provider fail-safe / library concurrency all sound and already locked.

Both defects shared one root cause — subject extraction via a whole-story `.match()` with `[^.!?;]` classes — and both were in the owned file.

### P0 (fixed) — crash on a plausible multi-line story
- **Trigger:** `"I am anxious because my boss\nkeeps changing the deadline"` (ordinary two-line textarea paste; `index.html` preserves internal newlines).
- **Was:** the captured subject contained the line break; `.trim()` left it; `contract.js validate()` `/[\r\n]/` guard threw `Invalid statement in section 1`. Generation failed outright. **Reproduced** before fix.
- **Fix:** collapse whitespace in the captured subject (`subjectMatch[1].replace(/\s+/g,' ')`). Now generates a complete 4×50 practice; the second line's words survive, collapsed to one line.

### P1 (fixed) — practice bound to the wrong subject from an unrelated sentence
- **Trigger:** `"My coworker brought cake because it was her birthday. Lately I feel worthless at my job."`
- **Was:** the generic `because/since/about/when/of/for` fallback scanned the whole story and took the first clause, unrelated to the feeling cue. Line-50 root and grounded statements built around *"it was her birthday."* Also `"We moved for my husband's job last year. Now I feel afraid about the future."` → built around *"my husband's job last year."* Internally consistent, so the duplication/semantic gates didn't catch it — a rule-7 failure (a real substring treated as license to put it onscreen). **Reproduced** before fix.
- **Fix:** scope the generic fallback to the sentence that carries the selected feeling cue (`cueScope`). The cake/birthday story now yields a clean generic unworthiness practice (no wrong-subject binding); the relocation story anchors to "the future," not the husband's job.

## Regression lock (proven to bite)
`subject-extraction.test.mjs` (7 checks, registered in `qa-native-runner.mjs`): multi-line story generates without a line break in any statement; cake/birthday practice contains no "birthday"/"cake"; relocation practice contains no "husband"; single-sentence capture still works. Proven against the pre-fix engine from `33b73ec`: P0 throws, P1a embeds "birthday", P1b embeds "husband" — all 3 go red without the fix.

## Verification at fix head
- Native: 37/37 suites, 764 checks (was 36/757; +1 suite, +7 checks).
- Browser: localhost 138 + packaged 159, `mock-only`, zero provider POSTs.

## Still open (unchanged by this review)
A6 "packet complete" (depends on A4 human scoring) and "handoff approved without P0" (owner); all A2 UX / A4 semantic / A5 runtime+security / A7 owner gates remain human. This review closes only the "Claude independent review" item.
