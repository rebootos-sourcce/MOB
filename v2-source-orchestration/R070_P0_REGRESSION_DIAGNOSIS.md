# R070 — concurrent-save regression diagnosis (review-only evidence)
Compared current main `ac2ec02cb3fb147e4b9f3f0816aada2050472adc` and Claude's exact R063 pin `1189532a2870d3934f6f9e1c9e2308caf5edd109`. tests/engine.js is byte-identical (blob dd8bc86373163fd16fbdb4ba6673d4d39a19d189). Reused its exact "two tabs through the save" block, with four isolated storage fixtures loaded by actual pStore. Actual fetched engine with canonical source persistence section overlaid in V8; no full checkout, canonical rebuild, full Node suite or Chromium.

- ac2ec02cb3fb147e4b9f3f0816aada2050472adc: clean 8/8; bad-story 8/8; bad-practice 8/8; duplicate-kept 8/8.
- 1189532a2870d3934f6f9e1c9e2308caf5edd109: clean 8/8; bad-story 3/8 (StoryAnswerConflict); bad-practice 3/8 (PracticeConflict); duplicate-kept 3/8 (PracticeConflict).

R063 storePracticeCurrent validates every practice including unchanged opaque records and rejects duplicate IDs globally; storeMergeStoryAnswers validates every story including unchanged malformed answers. Either can block a valid meter-only concurrent save. Main passes these fixtures but lacks V2 story/practice refusal guards. This reproduces the same five failed assertions as Claude's report under three fixtures; it does not identify which exact retained row existed in his full suite, establish browser atomicity, or prove unsaved local changes vanish on reload.

## Correction acceptance (proposal only)
Keep opaque retained records verbatim. Do not just skip invalid records: refuse if a remote opaque record changes or its identity collides with readable/local records; compare opaque multiplicity and content before safe separation. Preserve real story/practice conflict guards, meterMerge/undo, and unsaved/recovery behavior. A shared exclusive writer remains a separate requirement. No implementation or lease assumed; no review requested ahead of Claude's current backlog.

## Reproduction
From each exact full checkout, canonical engine build first, then run this diagnostic file from an absolute path with --expect-main or --expect-r063 respectively. Both modes returning success means the differential reproduced, not that the R063 product passed. No new checkpoints.
