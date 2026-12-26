#!/bin/sh
# Atuned / SOURCE build.
#
# The build is a concatenation and THE ORDER IS LOAD BEARING. Data before
# engine, engine before renderers, renderers before ui. A var referenced
# before its declaration throws at parse, and each of those costs a turn.
# MANIFEST is the canonical order. Nothing else may decide it.
set -e
cd "$(dirname "$0")"
# Regenerate full Deep Psyche source records for the shipped knowledge browser.
node ../tools/build-deep-psyche-app.js
# And the scoped depth drafts, records/depth/ into RECDEPTH_SCOPED, for the
# same reason: a generated module is never a build behind its source.
node ../tools/build-recdepth-scoped.js
node ../tools/build-badges.js
OUT="${1:-../source.html}"
MODS=$(grep -v '^[[:space:]]*$' MANIFEST)

# A REFERENCE TABLE NOTHING IN THE APP READS STAYS IN engine.js AND OUT OF THE
# APP. 6 December, on the owner's ruling that the packed download sit under
# 2,000,000 bytes. engine/data/recdepth.js landed the same day at 333 KB, 79 KB
# of the download's gzip, and its own header says "NOT COPY, AND NOTHING READS
# IT. No renderer, no reading and no number reads this table." Its two readers,
# tests/recdepth.js and tools/records.js, load engine.js, which
# BUILD-engine.sh still builds from every engine module in MANIFEST. So the
# app leaves it out. MANIFEST still decides the order: this only drops a line,
# it never moves one.
#
# The guard below is why this cannot go quietly wrong. A table left out of the
# app and then read by an app module would be a ReferenceError at the moment
# it is read, which no parse check sees. So every top level name an omitted
# module declares is looked for, whole word, comments included, in every
# module the app does carry, and the build stops on the first one found.
# The same, 6 December, for the scoped depth drafts: engine/data/recdepth_scoped.js
# (generated, 1.8 MB, about 72 KB of gzip, which alone would carry the packed
# download over the ceiling) and engine/depthtext.js, the three lookups that
# hand a record's text on. The app keeps engine/data/depthkeys.js, keys and a
# draft or approved state and no text, so the graph can join a record by key
# (engine/depthreg.js) without carrying a word of it.
# And 12 December, engine/srccanon.js, the canon citation layer (R04 P1-10):
# no app module calls it, and carrying it put the download 1,208 bytes over.
# And 13 December, two more no app module names, found when PR #325's real
# support check put the download 840 bytes over: engine/rise.js, the Kundalini
# rise, ported and tested with no screen drawing it (plan.js keeps the kund row
# built:false for exactly that reason), and engine/data/funnelquiz.js, the 59
# quiz statements, which the funnel quiz reads out of engine.js and the app
# never asks for. Every name both declare was looked for in every shipped
# module, strings included, and in every browser gate, before they came off.
# When the Kundalini gets a surface, rise.js comes off this list with it.
APP_OMIT="engine/data/recdepth.js engine/data/recdepth_scoped.js engine/depthtext.js engine/srccanon.js engine/rise.js engine/data/funnelquiz.js"
APP_OMIT="$APP_OMIT" python3 - $MODS <<'PY' || exit 1
import os,re,sys
omit=set(os.environ['APP_OMIT'].split())
mods=sys.argv[1:]
for o in omit:
    if o not in mods: print('APP_OMIT names %s, which MANIFEST does not carry'%o); sys.exit(1)
    names=re.findall(r'(?m)^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)',open(o,encoding='utf-8').read())
    for f in mods:
        if f in omit: continue
        s=open(f,encoding='utf-8').read()
        for n in names:
            if re.search(r'(?<![\w$])'+re.escape(n)+r'(?![\w$])',s):
                print('%s is left out of the app, and %s names %s, which it declares'%(o,f,n)); sys.exit(1)
PY
MODS=$(for f in $MODS; do case " $APP_OMIT " in *" $f "*) ;; *) echo "$f";; esac; done)

# every module must parse before any of them are joined
for f in $MODS; do
  case "$f" in *.js)
    node --check "$f" || { echo "parse failed: $f" >&2; exit 1; } ;;
  esac
done

# NO TWO MODULES MAY DECLARE THE SAME TOP LEVEL FUNCTION.
#
# Concatenation means the second declaration silently wins: whichever body
# actually runs is decided by MANIFEST order, not by either author's intent,
# and nothing before this threw to say so.
python3 dupefunc.py $MODS || exit 1

# THE JOINED SCRIPT MUST PARSE, NOT ONLY EACH MODULE.
#
# Every .js module lands in one <script>, so a name declared with const in two
# modules passes `node --check` on each and is still a SyntaxError for the
# whole app. The build used to print its all clear and write source.html, the
# slim file and the packed file, and all three opened to an empty shell.
# Compiled here in MANIFEST order as a classic script, which is how a browser
# reads it, and the error is named by the module its line falls in. Nothing
# runs: vm.Script compiles and stops.
node - $MODS <<'JS' || exit 1
const fs=require('fs'),vm=require('vm');
const mods=process.argv.slice(2).filter(f=>f.endsWith('.js'));
let src='',starts=[];
for(const f of mods){starts.push([src.split('\n').length,f]);src+=fs.readFileSync(f,'utf8')+'\n';}
try{new vm.Script(src,{filename:'joined'});}
catch(e){
  const m=/joined:(\d+)/.exec(e.stack||'');const line=m?+m[1]:0;
  let at='an unknown module';
  for(const [s,f] of starts) if(s<=line) at=f+' line '+(line-s+1);
  console.error('the joined script does not parse: '+e.message+', at '+at);
  process.exit(1);
}
console.log('the joined script parses, '+mods.length+' modules in MANIFEST order');
JS

# EVERY MODULE SAYS IT FINISHED.
#
# A build came back from the owner reporting that the script never reached the
# end of its own start up, with nothing thrown, on a current Chrome. Nothing
# thrown and not finished is a very small set of causes and guessing between
# them had already cost two rounds, so the build now records how far it got.
#
# One line after each module. The guard reads the last one and names it, which
# turns "it stopped somewhere" into "it stopped after engine/schema.js".
#
# Injected here rather than written into the modules, because a checkpoint a
# person has to remember to add is a checkpoint that is missing from the one
# module that needed it.
: > "$OUT"
for f in $MODS; do
  cat "$f" >> "$OUT"
  case "$f" in *.js)
    printf '\ntry{window.__at&&window.__at(%s);}catch(e){}\n' "'$f'" >> "$OUT" ;;
  esac
done

# THE DARK TWIN OF SNOW, 25 December. Every literal colour in the joined CSS
# becomes a token with its Snow value as the fallback, and the twin's values are
# written at shell/dark.html. Before the stamp, because it changes the length.
python3 ../tools/darktwin.py "$OUT"

# WHICH BUILD THIS IS, STAMPED INTO THE FILE ITSELF.
#
# Two builds went out with a fix in them and the same failure came back both
# times, and there was no way to tell from this side whether the file being
# opened was the file that was sent. A browser saves a second download of the
# same name as atuned(1).html and leaves the first where it was, so "I opened
# the file" can mean last week's. The stamp settles that in one glance, on the
# one screen every person sees every time.
#
# THE VERSION IS A COUNT, NEVER A TYPED NUMBER. Asked for at round KS: "with
# each build, please give it a version number." A number typed into a file and
# then left behind is exactly the defect this project's own CLAUDE.md names
# nine times over, so the version is read off the tree instead of stored: the
# number of commits reachable from HEAD, which only ever goes up and needs no
# file of its own to drift out of date. Two builds from the same commit still
# carry the same version, which is correct, since they are the same build; the
# date beside it is what tells them apart.
VER="v$(git -C .. rev-list --count HEAD 2>/dev/null || echo 0)"
STAMP="$(git -C .. rev-parse --short HEAD 2>/dev/null || echo nogit)"
STAMP="$VER $STAMP $(date -u +%Y-%m-%d\ %H:%M)"
python3 - "$OUT" "$STAMP" <<'PY2'
import io,sys
p,stamp=sys.argv[1],sys.argv[2]
s=io.open(p,encoding='utf-8').read()
if 'BUILD_STAMP' not in s:
    print('the build stamp placeholder is gone from the shell'); sys.exit(1)
s=s.replace('BUILD_STAMP',stamp)
# THE LENGTH IS WRITTEN LAST, AT A FIXED WIDTH, so writing it cannot change it.
# Substituting a number of a different length than the placeholder moves the
# total, which is a fixed point problem nobody needs: the placeholder is nine
# characters and the number is written zero padded to nine.
if 'BUILD_LEN' not in s:
    print('the end of file marker is gone from the shell'); sys.exit(1)
# BYTES, NOT CHARACTERS. The file carries an umlaut and a middle dot among
# other things, so a character count and a byte count differ by 177 here, and
# the number a browser and a download can both check is the byte count.
s=s.replace('BUILD_LEN','%09d'%len(s.encode('utf-8')))
io.open(p,'w',encoding='utf-8').write(s)
PY2

# the shell must close every div it opens
python3 - "$OUT" <<'PY'
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
d=0
for m in re.finditer(r'<div\b|</div>',s): d+= 1 if m.group(0)=='<div' else -1
if d: print('div balance %d, not 0'%d); sys.exit(1)
if '—' in s: print('em dash found'); sys.exit(1)
print('built %s  %d bytes  div balance 0  no em dashes'%(sys.argv[1],len(s)))
PY

# THE FUNNEL INHERITS THE APP'S TOKENS, and does it here so it cannot drift.
# The web funnel is a separate artifact from source.html, and the two have to
# look like one product. A palette copied by hand into a second file is
# correct on the day it is copied and wrong afterwards, and the first person
# to notice is somebody clicking through from the page to the app who sees the
# greens disagree. Regenerated on every build from the block above.
python3 ../tools/tokens.py

# THE CLAIMS GATE, ON EVERY BUILD, because it was a gate that nothing ran.
#
# marketing/refuse.js existed and was required by no test and called by no
# build, so "Mindset programming is the cause." and "is making us ill" sat on
# the public landing page through every green run. tests/claims.js reads every
# string a stranger can read on the funnel, its sendable copies, the legal
# pages, the engine's printed tables and the hooks, and refuses a medical,
# causal, AI, testimonial or scarcity claim. It proves itself against a known
# bad set before it reads a page. The owner's own lines that break it are held
# by exact sentence and printed on every run until he rules on them.
node ../tests/claims.js

# THE DELIVERY BUILD, SMALLER, because the file was arriving cut.
#
# His browser reported "THE FILE IS SHORT. The end of it never arrived." with
# the navigation present and no module loaded, which is a transfer problem and
# not a defect in the product. Comments are 35 per cent of what was being sent
# and are worth nothing inside a browser, so the shipped file drops them.
#
# Nothing is renamed, reordered or rewritten, which is why the same gates run
# against it. See tools/slim.py.
python3 ../tools/slim.py "$OUT" "$(dirname "$OUT")/atuned-slim.html"

# THE PACKED BUILD, ON EVERY BUILD, 16 October. atuned-packed.html is the
# owner's ruled download route and was packed by hand, so it fell behind: on
# 16 October it inflated to v2028 018bb70 while source.html was v2046 e9ca1ae.
# Packed here from the slim build just written, beside it, so every build
# writes all three products from one run and they carry one stamp.
# tools/products.js in gates-fast fails a commit whose products disagree.
# Resolved against the repo root, which an absolute path passes through.
node ../tools/pack.js "$(cd "$(dirname "$OUT")" && pwd)/atuned-slim.html" "$(cd "$(dirname "$OUT")" && pwd)/atuned-packed.html"

# THE FUNNEL TOO, ON EVERY BUILD, 21 November. funnel/dist/atuned-quiz.html
# carries engine.js inlined and every funnel page carries the tokens.css this
# build just wrote, so they are build products of this run as much as the
# packed file is. They were a third command a seat had to remember, and on 21
# November seats rebuilt engine.js and source.html without it often enough that
# "committed build products match their source" in gates-fast read red after
# merge upon merge, with the quiz one engine behind every time. The stamp was
# never the cause: tools/products.js sets it aside. Run last, so the quiz
# carries the engine.js and tokens.css that sit beside it now. Under half a
# second. ATUNED_NO_FUNNEL=1 skips it, for a caller that runs it itself.
if [ -z "${ATUNED_NO_FUNNEL:-}" ]; then ../funnel/BUILD-single.sh; fi
