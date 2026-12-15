#!/bin/sh
# R069: isolated application rehearsal, not production acceptance.
# Requires three named leases. Never writes main, pushes, commits, or deploys.
set -eu
[ "$#" -eq 4 ] && [ "$2" = --schema-lease-confirmed ] && [ "$3" = --auth-lease-confirmed ] && [ "$4" = --ritual-lease-confirmed ] || { echo 'Usage: sh v2-source-orchestration/r069-application-gate.sh FULL_SHA --schema-lease-confirmed --auth-lease-confirmed --ritual-lease-confirmed'; exit 2; }
case "$1" in *[!0-9a-f]*|'') exit 2;; esac
[ "${#1}" -eq 40 ] || exit 2
ROOT=$(git rev-parse --show-toplevel)
PIN=$(git -C "$ROOT" rev-parse "$1^{commit}")
[ "$PIN" = "$1" ] || exit 2
git -C "$ROOT" merge-base --is-ancestor c09accf27b2a4adad59d4e29106351d35aaa5321 "$PIN"
[ "$(git -C "$ROOT" rev-parse --is-shallow-repository)" = false ]
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r069.XXXXXX")
WORK="$TMP/work"
REPORT="$TMP/results.tsv"
printf 'gate\tstatus\tlog\n' > "$REPORT"
printf 'Evidence: %s\n' "$TMP"
git -C "$ROOT" worktree add --detach "$WORK" "$PIN"
cd "$WORK"
[ -z "$(git status --porcelain)" ]
printf 'preapply=%s\nworktree=%s\n' "$PIN" "$WORK" > "$TMP/provenance.txt"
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
PATCH=v2-source-orchestration/r068-integrated-persistence.patch
[ "$(git hash-object "$PATCH")" = a094fdd1118c0883b5e280657b9ff1dee5c83e0d ] || stop patch-drift
[ "$(git hash-object atuned_src/engine/schema.js)" = 51adec2a2e924be0422a5c9638f5f4731a8e15da ] || stop schema-drift
[ "$(git hash-object atuned_src/ui/auth.js)" = 93166fb8792ede9831b816dcfc039c3f8e6a9105 ] || stop auth-drift
[ "$(git hash-object atuned_src/ui/ritual.js)" = bb8eadab8dc6b42f7041c27f0993594838c4973d ] || stop ritual-drift
for test in r065-ritual-save-story-parity r066-kept-record-import-candidate r067-sync-single-write-candidate r068-integrated-persistence; do
 gate "$test" node "v2-source-orchestration/$test.cjs" || stop "$test"
done
gate patch-check git apply --check "$PATCH" || stop patch-check
gate patch-apply git apply --index "$PATCH" || stop patch-apply
printf '%s\n' atuned_src/engine/schema.js atuned_src/ui/auth.js atuned_src/ui/ritual.js > "$TMP/expected.txt"
git diff --cached --name-only | LC_ALL=C sort > "$TMP/applied.txt"
gate exact-scope cmp "$TMP/expected.txt" "$TMP/applied.txt" || stop exact-scope
gate diff-check git diff --cached --check || stop diff-check
git diff --cached --binary > "$TMP/applied.patch"
for f in atuned_src/engine/schema.js atuned_src/ui/auth.js atuned_src/ui/ritual.js; do printf '%s %s\n' "$(git hash-object "$f")" "$f"; done >> "$TMP/provenance.txt"
gate build-engine ./atuned_src/BUILD-engine.sh || stop build-engine
gate build-app ./atuned_src/BUILD.sh || stop build-app
gate build-funnel ./funnel/BUILD-single.sh || stop build-funnel
for f in engine.js source.html atuned-packed.html funnel/dist/atuned-quiz.html; do
 printf '%s %s %s\n' "$(git hash-object "$f")" "$(wc -c < "$f")" "$f"
done >> "$TMP/provenance.txt"
gate packed-cap sh -c 'test "$(wc -c < atuned-packed.html)" -le 2050000' || :
gate post-apply node v2-source-orchestration/r069-postapply-persistence.cjs || stop post-apply
gate products-self node tools/products.js --self-test || :
gate products node tools/products.js || :
for test in engine avatargraph practice trace tracesummary loop relhit onboarding2 journey2; do
 gate "engine-$test" node "tests/$test.js" || :
done
for test in r060-recovery-consent r060-live-avatar-graph r061-ritual-graph-refusal r063-graph-answer-parity; do
 gate "$test" node "v2-source-orchestration/$test.cjs" || :
done
gate native-vertical node v2-source-orchestration/r044-vertical-browser.cjs || :
gate preview-routes node v2-source-orchestration/r019-browser.cjs || :
gate practice-focus node v2-source-orchestration/r043-practice-focus-browser.cjs || :
for test in boot collide funnel functional design; do gate "browser-$test" node "tests/$test.js" || :; done
git status --porcelain > "$TMP/build-drift.txt"
cat "$REPORT"
printf 'Evidence: %s\nWorktree: %s\n' "$TMP" "$WORK"
printf 'Still required: full standing gates, exact committed integration head/build, B01-B14, independent review and physical devices. No checkpoint award.\n'
exit "$failed"
