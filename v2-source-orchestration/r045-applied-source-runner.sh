#!/bin/sh
# Round 045: review already-applied source, no source patching.
# PREVIEW ONLY. Obtain named source scope before applying outside this worktree.
# Use an actual MOB clone, Node, Python, and NODE_PATH pointing to Playwright.
# No push, merge, deploy, generated-product commit, schema migration or CI edit.
set -eu
ROOT=$(git rev-parse --show-toplevel)
REF=${1:-8ce929b985bd5c6ec25c5abde21a241208c573bf}
COMMIT=$(git -C "$ROOT" rev-parse "$REF^{commit}")
[ "$COMMIT" = "8ce929b985bd5c6ec25c5abde21a241208c573bf" ] || { echo "Review head drift: re-pin before running"; exit 1; }
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r045.XXXXXX")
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
git show a9481164926074f8480a62228b768321e7f5f641:source.html > "$TMP/baseline.html"
git show a9481164926074f8480a62228b768321e7f5f641:engine.js > "$TMP/baseline-engine.js"
# Generate the exact regression expansion inside this disposable checkout.
python3 - <<'PY' > "$TMP/retry-fixture.log" 2>&1 || fatal retry-fixture
from pathlib import Path
p=Path("v2-source-orchestration/r021-story-answer-reconcile.cjs")
s=p.read_text(encoding="utf-8")
edits=[["let bytes=JSON.stringify([p]);","let bytes=JSON.stringify([p]),refusal=null;"],["if(k===x.key)bytes=v;","if(k===x.key){if(x===b&&refusal==='throw')throw Error('synthetic refused write');if(x===b&&refusal==='ignore')return;bytes=v;}"],["return {a,b,rows:","return {a,b,refuse:v=>{refusal=v},rows:"],["console.log(n+' actual-engine","\nfor(const mode of ['ignore','throw'])for(const same of [false,true])check('retry '+mode+' same='+same,()=>{const q=pair();q.rows(q.a)[0].ob=answer(46);assert.equal(q.a.pPersist(),true);q.rows(q.b).push(entry(t2,'An unrelated story.'));if(same)q.rows(q.b)[0].ob=answer(46);q.refuse(mode);assert.equal(q.b.pPersist(),false);yes(q);delete q.rows(q.b)[0].ob;q.refuse(null);assert.equal(q.b.pPersist(),true);yes(q);assert.equal(q.disk().length,2);});\nconsole.log(n+' actual-engine"]]
for a,b in edits:
    assert s.count(a)==1, a
    s=s.replace(a,b)
Path("v2-source-orchestration/r025-story-answer-retry.cjs").write_text(s,encoding="utf-8")
PY
printf 'retry-fixture\t0\t%s\n' "$TMP/retry-fixture.log" >> "$REPORT"
python3 - <<'PY' > "$TMP/save-fixture.log" 2>&1 || fatal save-fixture
from pathlib import Path
def edit(p, edits):
    s=Path(p).read_text(encoding="utf-8")
    for a,b in edits:
        assert s.count(a)==1, a
        s=s.replace(a,b)
    return s
Path("v2-source-orchestration/r026-save-regression.cjs").write_text(edit("v2-source-orchestration/r020-save-regression.cjs", [["const rel=cut(","const guard=cut('atuned_src/ui/onboard.js','function obV2Context()','function obV2RouteChoices()');\nconst rel=cut("],["enabled=true}={}","enabled=true,switched=false}={}"],["const OB={text:'story',v2Preview:preview,fixes:[],rec:false};","const OB={text:'story',v2Preview:preview,v2Owner:switched?{}:owner,fixes:[],rec:false};"],["let calls=0;","let calls=0,storyCalls=0;"],["'var ST_TEXT,ST_PARSED,ST_OWN;'+ob","'var ST_TEXT,ST_PARSED,ST_OWN;'+guard+ob"],["owner,x=>x,()=>st,","owner,x=>x,()=>{storyCalls++;return st},"],["return {ent,prior,calls,OB};","return {ent,prior,calls,storyCalls,OB};"],["q=run({enabled:false});check('V2 refuses answer when preview context revoked',q.calls===0&&!Object.hasOwn(q.ent,'ob'));","q=run({enabled:false});check('V2 refuses before story commit when preview context revoked',q.storyCalls===0&&q.calls===0&&!Object.hasOwn(q.ent,'ob'));\nq=run({switched:true});check('V2 refuses before story commit when record object changed',q.storyCalls===0&&q.calls===0&&!Object.hasOwn(q.ent,'ob'));\nq=run({preview:false,switched:true});check('V1 legacy commit is unchanged by preview guard',q.storyCalls===1&&q.calls===1);"]]),encoding="utf-8")
PY
gate diff-check git diff --check || fatal diff-check
gate committed-diff-check git diff --check a9481164926074f8480a62228b768321e7f5f641 "$COMMIT" || fatal committed-diff-check
git diff a9481164926074f8480a62228b768321e7f5f641 "$COMMIT" --stat > "$TMP/source-diff-stat.txt"
git diff a9481164926074f8480a62228b768321e7f5f641 "$COMMIT" -- atuned_src > "$TMP/source.diff"
# The canonical builder embeds the current UTC minute. Compare the two
# generated applications under the same recorded build-time input; no bytes
# are normalized or edited after compilation. Other date calls pass through.
ATUNED_REAL_DATE=$(command -v date)
ATUNED_FIXED_BUILD_MINUTE=$(date -u '+%Y-%m-%d %H:%M')
export ATUNED_REAL_DATE ATUNED_FIXED_BUILD_MINUTE
mkdir "$TMP/stamp-bin"
cat > "$TMP/stamp-bin/date" <<'STAMP_SH'
#!/bin/sh
if [ "$#" -eq 2 ] && [ "$1" = '-u' ] && [ "$2" = '+%Y-%m-%d %H:%M' ]; then
 printf '%s\n' "$ATUNED_FIXED_BUILD_MINUTE"
else
 exec "$ATUNED_REAL_DATE" "$@"
fi
STAMP_SH
chmod +x "$TMP/stamp-bin/date"
printf 'controlled_build_stamp=%s\n' "$ATUNED_FIXED_BUILD_MINUTE" >> "$TMP/provenance.txt"
gate controlled-stamp sh -c 'test "$(PATH="$1:$PATH" date -u "+%Y-%m-%d %H:%M")" = "$ATUNED_FIXED_BUILD_MINUTE"' sh "$TMP/stamp-bin" || fatal controlled-stamp
gate build-app env PATH="$TMP/stamp-bin:$PATH" ./atuned_src/BUILD.sh || fatal build-app
gate build-engine ./atuned_src/BUILD-engine.sh || fatal build-engine
git hash-object source.html engine.js >> "$TMP/provenance.txt"
# Run independent gates even when another fails. A blocked or red gate is not green.
gate return-snapshot node v2-source-orchestration/r042-return-snapshot.cjs || :
gate verdict-fields node v2-source-orchestration/r041-verdict-fields.cjs || :
gate verdict-reconcile node v2-source-orchestration/r040-verdict-reconcile.cjs || :
gate live-consent node v2-source-orchestration/r039-live-consent.cjs || :
gate composed-terminal node v2-source-orchestration/r038-composed-terminal.cjs || :
gate terminal-navigation node v2-source-orchestration/r037-terminal-navigation.cjs || :
gate embody-practice-receipt node v2-source-orchestration/r036-embody-practice-receipt.cjs || :
gate preview-release-ownership node v2-source-orchestration/r033-preview-release-ownership.cjs || :
gate embody-return node v2-source-orchestration/r032-embody-return.cjs || :
gate consent-log node v2-source-orchestration/r031-consent-log-regression.cjs || :
gate journey-handoff node v2-source-orchestration/r030-journey-handoff.cjs || :
gate handoff-route node v2-source-orchestration/r029-handoff-route-regression.cjs || :
gate save-seams node v2-source-orchestration/r026-save-regression.cjs || :
gate receipt-parity node v2-source-orchestration/r019-receipt-parity.cjs || :
gate story-reconciliation-and-retry node v2-source-orchestration/r025-story-answer-retry.cjs || :
gate avatargraph node tests/avatargraph.js || :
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
gate terminal-browser node v2-source-orchestration/r037-terminal-browser.cjs || :
gate practice-focus-browser node v2-source-orchestration/r043-practice-focus-browser.cjs || :
gate native-vertical-browser node v2-source-orchestration/r044-vertical-browser.cjs || :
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
# The old-vs-new comparison is a review gate, not an equivalence claim.
gate intended-diff-review python3 tools/equiv.py "$TMP/baseline.html" source.html || :
cp source.html "$TMP/candidate-first.html"
cp engine.js "$TMP/candidate-first-engine.js"
gate rebuild-app env PATH="$TMP/stamp-bin:$PATH" ./atuned_src/BUILD.sh || fatal rebuild-app
gate rebuild-engine ./atuned_src/BUILD-engine.sh || fatal rebuild-engine
gate same-candidate-equivalence python3 tools/equiv.py "$TMP/candidate-first.html" source.html || :
gate same-candidate-app-bytes cmp "$TMP/candidate-first.html" source.html || :
git hash-object source.html engine.js >> "$TMP/provenance.txt"
gate same-candidate-engine cmp "$TMP/candidate-first-engine.js" engine.js || :
gate pack node tools/pack.js || :
gate packed-ceiling sh -c 'test -f atuned-packed.html && test "$(wc -c < atuned-packed.html)" -le 2050000' || :
wc -c atuned-packed.html >> "$TMP/provenance.txt" 2>/dev/null || :
gate desktop-shots node tools/shots.js "$TMP/desktop" 1600 1000 || :
gate mobile-shots node tools/shots.js "$TMP/mobile" 390 844 || :
gate terms python3 tools/terms.py || :
# Explicit exclusions: exact-head integrated PR CI, actual device visual review,
# B01/B02/B03/B04/B05/B13 true concurrency, shared current graph reader,
# trusted Journal/ritual receipts and live vertical slice still require review.
# A nonzero intentional-diff gate keeps the report non-green until independent review.
# Avatar source is integrated in this review branch; remaining shared-reader parity is open.
cat "$REPORT"
printf 'Evidence: %s\nReview worktree: %s\n' "$TMP" "$WORK"
printf 'Manual review and named source acceptance are mandatory. No milestone award.\n'
exit "$failed"

