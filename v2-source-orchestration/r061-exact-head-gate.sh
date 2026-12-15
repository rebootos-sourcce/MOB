#!/bin/sh
# R061: read-only acceptance of a pinned integration review commit in an isolated worktree.
# Run from a full checkout with the existing canonical build dependencies and Playwright.
# No push, deploy, workflow edit, automatic regeneration commit, or checkpoint award.
set -eu
[ "$#" -eq 1 ] || { echo "Usage: sh v2-source-orchestration/r061-exact-head-gate.sh FULL_COMMIT_SHA"; exit 2; }
case "$1" in *[!0-9a-f]*|'') echo "Full lowercase commit SHA required"; exit 2;; esac
[ "${#1}" -eq 40 ] || { echo "Full commit SHA required"; exit 2; }
ROOT=$(git rev-parse --show-toplevel)
COMMIT=$(git -C "$ROOT" rev-parse "$1^{commit}")
[ "$COMMIT" = "$1" ] || exit 2
git -C "$ROOT" merge-base --is-ancestor 7520e951169013e89c5c6e77e9cb2a33d8e6762a "$COMMIT" || { echo "Not a descendant of reviewed R060"; exit 2; }
[ "$(git -C "$ROOT" rev-parse --is-shallow-repository)" = false ] || { echo "Full history required for canonical build stamp"; exit 2; }
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r061.XXXXXX")
WORK="$TMP/work"
REPORT="$TMP/results.tsv"
printf 'gate\tstatus\tlog\n' > "$REPORT"
git -C "$ROOT" worktree add --detach "$WORK" "$COMMIT"
cd "$WORK"
printf 'commit=%s\nworktree=%s\n' "$COMMIT" "$WORK" > "$TMP/provenance.txt"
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
stop() { cat "$REPORT"; printf 'BLOCKED: %s\nEvidence: %s\n' "$1" "$TMP"; exit 1; }
gate diff-check git diff --check 7520e951169013e89c5c6e77e9cb2a33d8e6762a "$COMMIT" || stop diff-check
gate build-engine ./atuned_src/BUILD-engine.sh || stop build-engine
gate build-app ./atuned_src/BUILD.sh || stop build-app
gate build-funnel ./funnel/BUILD-single.sh || stop build-funnel
git hash-object engine.js source.html atuned-packed.html >> "$TMP/provenance.txt"
wc -c atuned-packed.html >> "$TMP/provenance.txt"
gate packed-cap sh -c 'test "$(wc -c < atuned-packed.html)" -le 2050000' || :
# Must follow the fresh builds. Failure is expected on stale committed products.
gate products-self node tools/products.js --self-test || :
gate committed-products node tools/products.js || :
git status --porcelain > "$TMP/build-drift.txt"
for test in r055-structured-ritual r055-loop-consent r056-journal-flow r060-recovery-consent r060-live-avatar-graph r061-ritual-graph-refusal; do
 gate "$test" node "v2-source-orchestration/$test.cjs" || :
done
for test in engine avatargraph practice trace tracesummary loop relhit onboarding2 journey2; do
 gate "engine-$test" node "tests/$test.js" || :
done
gate native-vertical node v2-source-orchestration/r044-vertical-browser.cjs || :
gate preview-routes node v2-source-orchestration/r019-browser.cjs || :
gate practice-focus node v2-source-orchestration/r043-practice-focus-browser.cjs || :
for test in boot collide funnel functional design; do
 gate "browser-$test" node "tests/$test.js" || :
done
cat "$REPORT"
printf 'Evidence: %s\nWorktree: %s\n' "$TMP" "$WORK"
printf 'Still required separately: exact-head CI/full CLAUDE.md gates, B01-B14 concurrency/sync/reload, physical devices and independent review. No milestone award.\n'
exit "$failed"
