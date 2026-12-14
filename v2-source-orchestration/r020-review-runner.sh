#!/bin/sh
# Review runner: detached disposable worktree, no push, merge, deployment or CI edits.
# Run from an actual MOB checkout on the isolated V2 branch, with Playwright installed.
set -eu
ROOT=$(git rev-parse --show-toplevel)
REF=${1:-HEAD}
COMMIT=$(git -C "$ROOT" rev-parse "$REF^{commit}")
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r020.XXXXXX")
WORK="$TMP/work"
LOG="$TMP/gates.log"
git -C "$ROOT" worktree add --detach "$WORK" "$COMMIT"
echo "Source commit $COMMIT; worktree $WORK; evidence $LOG"
# Keep the worktree for inspection; explicitly clean it up when review is finished.
(
 cd "$WORK"
 for patch in R020_OPT_IN_ONBOARDING.patch R019_RELEASE_FEEDBACK_ROLLBACK.patch; do
  git apply --check "v2-source-orchestration/$patch"
  git apply "v2-source-orchestration/$patch"
 done
 git diff --check
 ./atuned_src/BUILD.sh
 ./atuned_src/BUILD-engine.sh
 node v2-source-orchestration/r020-save-regression.cjs
 node v2-source-orchestration/r019-receipt-parity.cjs
 node v2-source-orchestration/r019-browser.cjs
 node tests/onboarding2.js
 node tests/journey2.js
 node tests/landing.js
 node tests/engine.js
 node tests/insightread.js
 node tests/functional.js
 node tests/collide.js
 node tests/design.js
 node tests/insightrail.js
 node tools/monitor.js
 node tests/funnel.js
 node tests/boot.js
 python3 .claude/skills/atuned-voice/check.py --objections
 node tests/srcline.js
 node tests/srclinepage.js
 git diff --stat
 echo "R020 local review gates passed; no product acceptance or deployment claimed."
) >"$LOG" 2>&1 || { cat "$LOG"; echo "FAILED: $LOG"; exit 1; }
cat "$LOG"
echo "Review worktree retained: $WORK"
