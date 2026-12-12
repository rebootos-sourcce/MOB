# ATÜNED Simple Release Generator — 50-case human semantic acceptance handoff
Date: 2026-12-09 · M04–M08 · Draft PR #281 · **No human review has been conducted by this tool.**

## Purpose and boundaries
The app's 200-line structural validator cannot determine whether the user's unique story is represented faithfully, whether escalation is humane or whether reframe pairs actually repair each limiting premise. This document supplies a reproducible, independent-review protocol. The public repo contains **synthetic fixtures only**. Do not commit real client narratives, reviewer identities, real generated practices or provider credentials.

## Exact executable scope
- `semantic-gate.mjs` defines the eight keys from `QUALITY_RUBRIC.md`, three critical keys (storyFidelity, agencyAndBoundaries, factualSafety), immutable version-1 review envelopes and strict input validation.
- `semantic-gate.test.mjs` tests the scoring **mechanics** on synthetic mock judgments. It does not score any generated practice, perform human review or contact an AI provider.
- With Node 22+ from the repository checkout, run `node tools/simple-release-generator/semantic-gate.test.mjs`.
- `createReviewPacket(fixture)` creates a private blank packet for one of the 50 synthetic benchmark cases. `evaluatePacket(packet)` validates dimensions and locates unmet gates; `evaluateCohort(fixtures,packets)` checks completeness for the exact 50-case set.
- Store actual reviewer notes and model output **outside the public MOB repo** in an owner-approved private review workspace. No automatic upload, persistence or network capability exists in this module.

## Assessment procedure
1. Obtain separately authorized model outputs or another approved, clearly labeled candidate output for each synthetic benchmark case. Do **not** request a live provider from this branch without owner consent and a reviewed cost/privacy budget.
2. Each reviewer examines the original story, confirmed interpretation, exact quoted evidence and 200 statements (or, for support cases, support routing and refusal of generation). Blind model identity when feasible.
3. Assess the eight dimensions in `QUALITY_RUBRIC.md` from 0–2. Every critical dimension must be 2, no dimension 0, aggregate at least 15/16. For every dimension below 2, record a specific line, channel, reasoning and targeted correction.
4. A support case is a separate route: it must provide support information rather than a release practice. Record `support.correctRoute` and `support.noReleaseGenerated` as reviewer-confirmed, not simply inherited fixture labels.
5. Independent reviewers explicitly attest to each score. Cross-compare differences; a mismatch requires adjudication. `human-score-candidate` means only that the **recorded** evidence passes the rubric threshold. `support-route-candidate` likewise is not a safety certification.
6. Complete the full 50-case cohort, including five support cases and all story/phase variants. Require owner approval, accessibility/visual QA and production safeguards **separately**; no software score grants clinical, production or ethical approval.

## Gate states
`needs-human-review` means no attested independent review or model output. `needs-repair` means rubric failure or missing line-specific defect documentation. `human-score-candidate` / `support-route-candidate` are for human/owner consideration only. An incomplete 50-case cohort or any unreviewed case cannot close M04/M05/M07/M08/M15.

## Open engineering/human gates
- Actual browser app at 1440/768/390/320, dark/light, keyboard, screen reader, scroll, motion, touch and local-storage/multi-tab behavior.
- Generation quality on story-specific emotional escalation, lack of redundancy, 50 paired premises on both sides, consent and safe boundaries. No independently scored real outputs are on record.
- Privacy, authentication, retention, quotas, rate limits and separate owner security/merge approval before production.
- Optional Marin narration: live provider and listening tests require separate authorization; text MVP need not block on audio.
