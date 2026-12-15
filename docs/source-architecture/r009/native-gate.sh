#!/bin/sh
# R009 native gate, R011 sequencing correction. Clean isolated checkout only.
# No commits, pushes or merges. Committed-product parity is a separate post-review gate.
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
./funnel/BUILD-single.sh
# products.js compares against HEAD, which intentionally still contains old products.
# Check the fresh artifact ceiling from the canonical definition, and report hashes.
node - <<'NODE'
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const caps=[...fs.readFileSync('tools/products.js','utf8').matchAll(/^const PACKED_MAX = (\d+);$/gm)];
assert.equal(caps.length,1,'canonical packed ceiling missing or ambiguous');
const paths=['engine.js','source.html','atuned-packed.html','funnel/tokens.css',...fs.readdirSync('funnel/dist').filter(x=>x.endsWith('.html')).sort().map(x=>'funnel/dist/'+x)];
assert.ok(paths.length>4,'missing funnel pages');
for(const p of paths){const b=fs.readFileSync(p);assert.ok(b.length>0,'empty '+p);console.log(JSON.stringify({path:p,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')}));if(p==='atuned-packed.html')assert.ok(b.length<=Number(caps[0][1]),'fresh packed product exceeds canonical ceiling');}
NODE
echo 'COMMITTED_PRODUCTS=PENDING_REVIEWED_COMMIT (not passed)'
node tests/engine.js
node tests/srcthread.js
node tests/avatargraph.js
node tests/srcconvo.js
node tests/srclinepage.js
node tests/srcchat.js
node docs/source-architecture/r002-offline-browser-timing.cjs
# After review and an explicitly approved isolated source+product commit, rebuild all
# products and run node tools/products.js at that exact committed HEAD. Mandatory.
# Remaining standing gates, native timing and physical-device receipts still required.
git diff --stat
git status --short
echo 'PRECOMMIT_SELECTED_GATES=passed; COMMITTED_PRODUCTS=pending; NATIVE_ACCEPTANCE=pending'
