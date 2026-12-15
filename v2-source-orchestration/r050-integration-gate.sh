#!/bin/sh
# Run from full MOB checkout. Explicit immutable integration head required.
# Read-only against original checkout; all build products stay in disposable worktree.
set -eu
[ "$#" -eq 1 ] || { echo "usage: sh r050-integration-gate.sh FULL_COMMIT_SHA" >&2; exit 2; }
case "$1" in *[!0-9a-f]*) exit 2;; esac
[ "${#1}" -eq 40 ] || exit 2
PIN=$1
ROOT=$(git rev-parse --show-toplevel)
[ "$(git -C "$ROOT" rev-parse --is-shallow-repository)" = false ] || { echo "BLOCKED shallow checkout"; exit 2; }
[ "$(git -C "$ROOT" rev-parse "$PIN^{commit}")" = "$PIN" ] || exit 2
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r050.XXXXXX")
WORK="$TMP/work"
REPORT="$TMP/results.tsv"
printf 'gate\tstatus\tlog\n' > "$REPORT"
git -C "$ROOT" worktree add --detach "$WORK" "$PIN"
cd "$WORK"
printf 'head=%s\ncommits=%s\n' "$PIN" "$(git rev-list --count HEAD)" > "$TMP/provenance.txt"
git status --porcelain >> "$TMP/provenance.txt"
printf 'Evidence retained: %s\n' "$TMP"
failed=0
gate() {
 name=$1; shift
 log="$TMP/$name.log"
 if "$@" > "$log" 2>&1; then rc=0; else rc=$?; failed=1; fi
 printf '%s\t%s\t%s\n' "$name" "$rc" "$log" >> "$REPORT"
 printf '%s: %s\n' "$name" "$rc"
 return "$rc"
}
finish() { cat "$REPORT"; printf 'Evidence retained: %s\n' "$TMP"; exit "$failed"; }
unset ATUNED_NO_FUNNEL
gate toolchain sh -c 'node --version && python3 -c "from importlib.metadata import version; assert version(\"zopfli\")==\"0.4.3\"; print(version(\"zopfli\"))"' || finish
gate cap-contract sh -c 'grep -Eq "^const PACKED_MAX = 2050000;" tools/products.js' || finish
gate build-engine ./atuned_src/BUILD-engine.sh || finish
gate build-app ./atuned_src/BUILD.sh || finish
gate build-funnel ./funnel/BUILD-single.sh || finish
git hash-object engine.js source.html atuned-packed.html funnel/dist/atuned-quiz.html > "$TMP/generated-blobs.txt"
wc -c atuned-packed.html > "$TMP/packed-bytes.txt"
gate pack-ceiling sh -c 'test "$(wc -c < atuned-packed.html)" -le 2050000' || :
gate product-self-test node tools/products.js --self-test || :
gate product-parity node tools/products.js || :
git diff --stat > "$TMP/regenerated-diff-stat.txt"
git status --porcelain > "$TMP/regenerated-status.txt"
# Product parity failure does not hide independent functional failures.
gate graph node tests/avatargraph.js || :
gate loop node tests/loop.js || :
gate practice node tests/practice.js || :
gate native-vertical env ATUNED_FILE="$WORK/source.html" node v2-source-orchestration/r044-vertical-browser.cjs || :
gate functional node tests/functional.js || :
# These are not all CLAUDE.md gates, B01-B14 or physical-device/independent review.
# A green report alone cannot certify a release. No writes to original checkout.
finish
