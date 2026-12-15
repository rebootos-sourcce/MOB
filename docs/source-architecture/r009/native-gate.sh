#!/bin/sh
# R009 native gate. Clean isolated checkout only. No commits, pushes or merges.
set -eu
cd "$(git rev-parse --show-toplevel)"
test "$(git branch --show-current)" = source/architecture-consolidation-20261215
test -z "$(git status --porcelain)"
test "$#" = 2
test "$1" = --journal-lease-confirmed
test "$2" = --avatar-lease-confirmed
echo "PREAPPLY_HEAD=$(git rev-parse HEAD)"
node docs/source-architecture/r006/smoke.cjs
node docs/source-architecture/r007/smoke.cjs
node docs/source-architecture/r008/smoke.cjs
node docs/source-architecture/r009/preflight.cjs
node docs/source-architecture/r009/route-smoke.cjs
node docs/source-architecture/r002-offline-browser-timing.cjs
node docs/source-architecture/r001-thread-window.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node docs/source-architecture/r003-turn-read.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node docs/source-architecture/r005/engine-fusion.cjs --apply
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node docs/source-architecture/r005/smoke.cjs
node docs/source-architecture/r006/package.cjs --apply
node docs/source-architecture/r009/apply.cjs --apply "$1" "$2"
./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh
node tools/products.js
node tests/engine.js
node tests/srcthread.js
node tests/avatargraph.js
node tests/srcconvo.js
node tests/srclinepage.js
node tests/srcchat.js
node docs/source-architecture/r002-offline-browser-timing.cjs
# Remaining standing gates, native timing and physical-device receipts still required.
git diff --stat
git status --short
