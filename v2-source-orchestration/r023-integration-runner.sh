#!/bin/sh
# Round 023: one isolated checkout, all three reviewed candidates.
# PREVIEW ONLY. Obtain named source scope before applying outside this worktree.
# Use an actual MOB clone, Node, Python, and NODE_PATH pointing to Playwright.
# No push, merge, deploy, generated-product commit, schema migration or CI edit.
set -eu
ROOT=$(git rev-parse --show-toplevel)
REF=${1:-HEAD}
COMMIT=$(git -C "$ROOT" rev-parse "$REF^{commit}")
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r023.XXXXXX")
WORK="$TMP/work"
REPORT="$TMP/results.tsv"
printf 'gate\tstatus\tlog\n' > "$REPORT"
git -C "$ROOT" worktree add --detach "$WORK" "$COMMIT"
cd "$WORK"
printf 'base=%s\nworktree=%s\n' "$COMMIT" "$WORK" > "$TMP/provenance.txt"
git status --porcelain >> "$TMP/provenance.txt"
failed=0
gate() {
 name=$1; shift
 log="$TMP/$name.log"
 if "$@" > "$log" 2>&1; then rc=0; else rc=$?; failed=1; fi
 printf '%s\t%s\t%s\n' "$name" "$rc" "$log" >> "$REPORT"
 printf '%s: %s (%s)\n' "$name" "$rc" "$log"
 return "$rc"
}
fatal() { cat "$REPORT"; printf 'BLOCKED: %s\nEvidence retained: %s\n' "$1" "$TMP"; exit 1; }
gate baseline-app ./atuned_src/BUILD.sh || fatal baseline-app
gate baseline-engine ./atuned_src/BUILD-engine.sh || fatal baseline-engine
cp source.html "$TMP/baseline.html"
cp engine.js "$TMP/baseline-engine.js"
for patch in R020_OPT_IN_ONBOARDING.patch R019_RELEASE_FEEDBACK_ROLLBACK.patch R021_STORY_ANSWER_RECONCILIATION.patch; do
 gate "$patch-check" git apply --check "v2-source-orchestration/$patch" || fatal "$patch-check"
 gate "$patch-apply" git apply "v2-source-orchestration/$patch" || fatal "$patch-apply"
done
gate diff-check git diff --check || fatal diff-check
git diff --stat > "$TMP/source-diff-stat.txt"
git diff -- atuned_src > "$TMP/source.diff"
gate build-app ./atuned_src/BUILD.sh || fatal build-app
gate build-engine ./atuned_src/BUILD-engine.sh || fatal build-engine
git hash-object source.html engine.js >> "$TMP/provenance.txt"
# Run independent gates even when another fails. A blocked or red gate is not green.
gate save-seams node v2-source-orchestration/r020-save-regression.cjs || :
gate receipt-parity node v2-source-orchestration/r019-receipt-parity.cjs || :
gate story-reconciliation node v2-source-orchestration/r021-story-answer-reconcile.cjs || :
gate engine env NODE_V8_COVERAGE="$TMP/coverage" node tests/engine.js || :
gate insightread node tests/insightread.js || :
gate onboarding node tests/onboarding2.js || :
gate journey node tests/journey2.js || :
gate landing node tests/landing.js || :
gate practice node tests/practice.js || :
gate release-hit node tests/relhit.js || :
gate trace node tests/trace.js || :
gate trace-summary node tests/tracesummary.js || :
gate loop node tests/loop.js || :
gate preview-browser node v2-source-orchestration/r019-browser.cjs || :
gate functional node tests/functional.js || :
gate collide node tests/collide.js || :
gate design node tests/design.js || :
gate insight-rail node tests/insightrail.js || :
gate monitor node tools/monitor.js || :
gate funnel node tests/funnel.js || :
gate boot node tests/boot.js || :
gate voice python3 .claude/skills/atuned-voice/check.py --objections || :
gate source-line node tests/srcline.js || :
gate source-line-page node tests/srclinepage.js || :
gate equivalence python3 tools/equiv.py "$TMP/baseline.html" source.html || :
gate desktop-shots node tools/shots.js "$TMP/desktop" 1600 1000 || :
gate mobile-shots node tools/shots.js "$TMP/mobile" 390 844 || :
gate terms python3 tools/terms.py || :
# Explicit exclusions: exact-head integrated PR CI, actual device visual review,
# B01/B02/B03/B04/B05/B13 true concurrency, shared current graph reader,
# trusted Journal/ritual receipts and live vertical slice still require review.
# Equiv may report intentional named changes. Retain and review; never suppress.
cat "$REPORT"
printf 'Evidence: %s\nReview worktree: %s\n' "$TMP" "$WORK"
printf 'Manual review and named source acceptance are mandatory. No milestone award.\n'
exit "$failed"
