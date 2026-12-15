#!/bin/sh
# Round 026: one isolated checkout; R024 save-retry correction and R026 preview ownership guard.
# PREVIEW ONLY. Obtain named source scope before applying outside this worktree.
# Use an actual MOB clone, Node, Python, and NODE_PATH pointing to Playwright.
# No push, merge, deploy, generated-product commit, schema migration or CI edit.
set -eu
ROOT=$(git rev-parse --show-toplevel)
REF=${1:-HEAD}
COMMIT=$(git -C "$ROOT" rev-parse "$REF^{commit}")
[ "$COMMIT" = "f81d526f793e2fa0cb7257b24fdc0fbd8fa9364c" ] || { echo "Review head drift: re-pin before running"; exit 1; }
TMP=$(mktemp -d "${TMPDIR:-/tmp}/atuned-r026.XXXXXX")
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
# Block an uncorrected R021 from being tested as the final candidate.
python3 - <<'PY' > "$TMP/r024-correction.log" 2>&1 || fatal r024-correction
from pathlib import Path
p=Path("atuned_src/engine/schema.js")
s=p.read_text(encoding="utf-8")
edits=[
("STORE_SEEN=null; STORE_SEEN_SET=false; return STORE;",
 "STORE_SEEN=null; STORE_STORY_SEEN=null; STORE_SEEN_SET=false; return STORE;"),
("STORE_SEEN=txt; STORE_SEEN_SET=true;",
 "STORE_SEEN=txt; STORE_STORY_SEEN=txt; STORE_SEEN_SET=true;"),
("var STORE_SEEN=null, STORE_SEEN_SET=false;",
 "var STORE_SEEN=null, STORE_STORY_SEEN=null, STORE_SEEN_SET=false;"),
("""if(STORE_SEEN_SET&&prior!==STORE_SEEN&&prior!==null&&prior!==undefined){
  if(!storeMergeStoryAnswers(prior,STORE_SEEN)){SAVE_OK=false; SAVE_ERR='StoryAnswerConflict'; return false;}
  storeMergeMeters(prior,STORE_SEEN); STORE_SEEN=prior;}""",
 """/* Story base advances only on read or successful durable write. A failed
    caller may restore its local answer; retry must still reconcile the disk. */
 if(STORE_SEEN_SET&&prior!==STORE_STORY_SEEN&&prior!==null&&prior!==undefined){
  if(!storeMergeStoryAnswers(prior,STORE_STORY_SEEN)){SAVE_OK=false; SAVE_ERR='StoryAnswerConflict'; return false;}}
 if(STORE_SEEN_SET&&prior!==STORE_SEEN&&prior!==null&&prior!==undefined){
  storeMergeMeters(prior,STORE_SEEN); STORE_SEEN=prior;}"""),
("SAVE_OK=true; SAVE_ERR=null; STORE_SEEN=payload; STORE_SEEN_SET=true;",
 "SAVE_OK=true; SAVE_ERR=null; STORE_SEEN=payload; STORE_STORY_SEEN=payload; STORE_SEEN_SET=true;")]
for a,b in edits:
    assert s.count(a)==1, a
    s=s.replace(a,b)
p.write_text(s,encoding="utf-8")
PY
printf 'r024-correction\t0\t%s\n' "$TMP/r024-correction.log" >> "$REPORT"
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
# Preview must reject stale ownership before invoking stCommit, not after.
python3 - <<'PY' > "$TMP/r026-context.log" 2>&1 || fatal r026-context
from pathlib import Path
def edit(p, edits):
    p=Path(p)
    s=p.read_text(encoding="utf-8")
    for a,b in edits:
        assert s.count(a)==1, a
        s=s.replace(a,b)
    return s
p=Path("atuned_src/ui/onboard.js")
p.write_text(edit(p, [["function obV2RouteChoices(){","/* A preview belongs to the exact live record object it opened on. */\nfunction obV2Context(){return !OB.v2Preview||(obV2Enabled({v2:true})&&CURP===OB.v2Owner);}\nfunction obV2Stale(){\n if(obV2Context())return false;\n if(typeof status==='function')status('The active record changed. Close this preview and open it again.','fail');\n return true;\n}\nfunction obV2RouteChoices(){"],["OB.v2Preview=obV2Enabled(options);","OB.v2Preview=obV2Enabled(options); OB.v2Owner=OB.v2Preview?CURP:null;"],["||!obV2Enabled({v2:true})||typeof setTab","||!obV2Context()||typeof setTab"],["var station=JOURNEY_WALK[OB.step]||null, keep=(how==='release');","var station=JOURNEY_WALK[OB.step]||null, keep=(how==='release'), stale=!obV2Context();\n if(stale){if(typeof ST_OWN!=='undefined'&&ST_OWN===OB.v2Owner&&typeof ST_TEXT==='string'&&ST_TEXT===OB.text){ST_TEXT=''; ST_PARSED=null; ST_OWN=null;} OB.text=''; OB.read=null; OB.commit=null; OB.plan=null;}"],["if(!keep)try{","if(!keep&&!stale)try{"],["if(!keep&&typeof tabLandFirst","if(!keep&&!stale&&typeof tabLandFirst"],["function obCommit(){\n if(!OB.text","function obCommit(){\n if(obV2Stale())return;\n if(!OB.text"],["r.saved!==true||!obV2Enabled({v2:true})","r.saved!==true||!obV2Context()"],["function obStoryDone(){\n var ta","function obStoryDone(){\n if(obV2Stale())return;\n var ta"],["function obHandOff(pl,door,t){\n if(!CURP","function obHandOff(pl,door,t){\n if(obV2Stale())return false;\n if(!CURP"],["function obWalkSave(){\n if(!OB.rec","function obWalkSave(){\n if(obV2Stale())return;\n if(!OB.rec"],["if(!OB.open)return;\n var t=e.target&&e.target.closest?e.target:null;","if(!OB.open)return;\n if(obV2Stale()){obClose();return;}\n var t=e.target&&e.target.closest?e.target:null;"]]),encoding="utf-8")
Path("v2-source-orchestration/r026-save-regression.cjs").write_text(edit("v2-source-orchestration/r020-save-regression.cjs", [["const rel=cut(","const guard=cut('atuned_src/ui/onboard.js','function obV2Context()','function obV2RouteChoices()');\nconst rel=cut("],["enabled=true}={}","enabled=true,switched=false}={}"],["const OB={text:'story',v2Preview:preview,fixes:[],rec:false};","const OB={text:'story',v2Preview:preview,v2Owner:switched?{}:owner,fixes:[],rec:false};"],["let calls=0;","let calls=0,storyCalls=0;"],["'var ST_TEXT,ST_PARSED,ST_OWN;'+ob","'var ST_TEXT,ST_PARSED,ST_OWN;'+guard+ob"],["owner,x=>x,()=>st,","owner,x=>x,()=>{storyCalls++;return st},"],["return {ent,prior,calls,OB};","return {ent,prior,calls,storyCalls,OB};"],["q=run({enabled:false});check('V2 refuses answer when preview context revoked',q.calls===0&&!Object.hasOwn(q.ent,'ob'));","q=run({enabled:false});check('V2 refuses before story commit when preview context revoked',q.storyCalls===0&&q.calls===0&&!Object.hasOwn(q.ent,'ob'));\nq=run({switched:true});check('V2 refuses before story commit when record object changed',q.storyCalls===0&&q.calls===0&&!Object.hasOwn(q.ent,'ob'));\nq=run({preview:false,switched:true});check('V1 legacy commit is unchanged by preview guard',q.storyCalls===1&&q.calls===1);"]]),encoding="utf-8")
PY
printf 'r026-context\t0\t%s\n' "$TMP/r026-context.log" >> "$REPORT"
gate diff-check git diff --check || fatal diff-check
git diff --stat > "$TMP/source-diff-stat.txt"
git diff -- atuned_src > "$TMP/source.diff"
gate build-app ./atuned_src/BUILD.sh || fatal build-app
gate build-engine ./atuned_src/BUILD-engine.sh || fatal build-engine
git hash-object source.html engine.js >> "$TMP/provenance.txt"
# Run independent gates even when another fails. A blocked or red gate is not green.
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
gate rebuild-app ./atuned_src/BUILD.sh || fatal rebuild-app
gate rebuild-engine ./atuned_src/BUILD-engine.sh || fatal rebuild-engine
gate same-candidate-equivalence python3 tools/equiv.py "$TMP/candidate-first.html" source.html || :
gate same-candidate-engine cmp "$TMP/candidate-first-engine.js" engine.js || :
gate pack node tools/pack.js || :
gate packed-ceiling sh -c 'test -f atuned-packed.html && test "$(wc -c < atuned-packed.html)" -lt 2000000' || :
wc -c atuned-packed.html >> "$TMP/provenance.txt" 2>/dev/null || :
gate desktop-shots node tools/shots.js "$TMP/desktop" 1600 1000 || :
gate mobile-shots node tools/shots.js "$TMP/mobile" 390 844 || :
gate terms python3 tools/terms.py || :
# Explicit exclusions: exact-head integrated PR CI, actual device visual review,
# B01/B02/B03/B04/B05/B13 true concurrency, shared current graph reader,
# trusted Journal/ritual receipts and live vertical slice still require review.
# A nonzero intentional-diff gate keeps the report non-green until independent review.
# Narrow Avatar evidence correction is separate; this runner does not apply it.
cat "$REPORT"
printf 'Evidence: %s\nReview worktree: %s\n' "$TMP" "$WORK"
printf 'Manual review and named source acceptance are mandatory. No milestone award.\n'
exit "$failed"

