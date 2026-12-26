#!/usr/bin/env bash
# =============================================================
# ONE SENDABLE FILE, FOR EACH FUNNEL PAGE.
#
# The funnel is written as several files on purpose: tokens.css is generated
# from the app's own stylesheet so the palette cannot drift, ring.js carries
# the seven band ring once so the funnel and the tab cannot end up with two
# drawings of it, and quiz.html loads ../engine.js rather than carrying a copy
# that goes stale. All three are right for the source.
#
# None of them is sendable. The standing ruling is that a build goes to the
# owner as a download he can open, and a page that needs three siblings beside
# it is a page he cannot open from wherever it lands. So this inlines them
# into dist/, which is a build product and is never edited.
#
#   ./funnel/BUILD-single.sh   ->  funnel/dist/atuned-funnel.html
#                                  funnel/dist/atuned-quiz.html
#                                  funnel/dist/atuned-about.html
#                                  funnel/dist/atuned-buy.html
#                                  funnel/dist/atuned-faq.html
#                                  funnel/dist/privacy.html, terms.html and
#                                  consumer-health-data.html
#
# IT BUILT TWO OF THE FOUR AND dist HELD FOUR. about and buy were in dist from
# an older run of this script, so the two pages nobody rebuilt were the two
# that looked fine and were months behind. A build product that outlives the
# rule that made it is worse than no build product, so dist is emptied of html
# first and every page in the directory is built. The list is read off the
# directory: a page added to the funnel ships without this file being edited.
# =============================================================
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p dist
rm -f dist/*.html

python3 - <<'PY'
import re, pathlib, hashlib, sys
here = pathlib.Path('.')
css  = (here/'tokens.css').read_text(encoding='utf-8')
# Path('.').parent is Path('.'), not the directory above, which is how the
# first cut of this script looked for engine.js in the wrong place twice.
eng  = (here/'engine.js') if (here/'engine.js').exists() else pathlib.Path('../engine.js')
eng  = eng.read_text(encoding='utf-8')
# THE QUIZ CARRIES THE ENGINE THE QUIZ READS, 20 December. It inlined the whole
# of engine.js, comments included: 6.8 MB, of which 2.3 MB is RECDEPTH_SCOPED
# and 0.3 MB RECDEPTH, the draft depth text tables engine/depthtext.js looks up
# behind a typeof guard and the quiz never calls (funnel/quiz.html names
# neither, and tests/quizengine.js holds that every export the quiz could read
# is the same value). The app leaves both out already, atuned_src/BUILD.sh
# APP_OMIT. They come out by the exact text of their own modules, which must
# be found once each in engine.js (engine.js is the plain concatenation of the
# MANIFEST modules, so a module that is not in it whole is a build gone wrong),
# and the rest goes through the same comment stripper the delivery build uses,
# tools/slim.py. Written to funnel/dist/quiz-engine.js so tools/products.js holds
# the committed copy to a fresh build, the way it holds tokens.css.
# THE QUIZ ENGINE IS CUT TO WHAT THE QUIZ CALLS, 21 December (quiz v3 slice
# A2). The cut above (two draft tables) left 2.9 MB in a page a stranger opens
# first. tools/quizshake.py keeps the top level declarations funnel/quiz-keep.txt
# names and what they reach, and what fills them (see its header for what it
# cannot see). tests/quizsize.js holds the page under a ceiling and every root
# equal to the whole engine's; tests/quizengine.js holds the answers.
sys.path.insert(0, str(here/'..'/'tools'))
import quizshake
qeng, _n, _k = quizshake.shake(here/'..'/'atuned_src', quizshake.read_roots(here/'quiz-keep.txt'),
                               {'engine/data/recdepth.js', 'engine/data/recdepth_scoped.js'})
assert 'RECDEPTH_SCOPED=' not in qeng and 'var RECDEPTH=' not in qeng, 'a draft depth table is still in the quiz engine'
(here/'dist'/'quiz-engine.js').write_text(qeng, encoding='utf-8')
# THE REAL UNI, atuned_src/ui/uni.js, inlined into index.html the same way
# engine.js is inlined into quiz.html below: so the funnel never carries a
# second, staler copy of her engine (CLAUDE.md, "never the embedded copy").
uni  = (here/'uni.js') if (here/'uni.js').exists() else pathlib.Path('../atuned_src/ui/uni.js')
uni  = uni.read_text(encoding='utf-8')

# THE DOOR HAS TO POINT AT THE FILE HE ACTUALLY HAS. Every page links to its
# siblings by source name. In dist they are called atuned-something, because a
# download that says what it is beats one that says quiz. A link to a page is
# not an asset the page needs to render, so the four travel together and any
# one of them opens alone.
OUT = {'index.html':'atuned-funnel.html', 'quiz.html':'atuned-quiz.html',
       'about.html':'atuned-about.html',  'buy.html':'atuned-buy.html',
       'faq.html':'atuned-faq.html',       'product.html':'atuned-product.html',
       # THE THREE LEGAL PAGES KEEP THEIR OWN NAMES, 16 October. They are
       # rendered by funnel/legal/render.py and served at atuned.world/privacy,
       # /terms and /consumer-health-data, the addresses the app, Stripe and
       # every funnel footer link. A download named atuned-privacy.html would
       # need a second name on the site, and a page with two names is two
       # pages that drift.
       'privacy.html':'privacy.html', 'terms.html':'terms.html',
       'consumer-health-data.html':'consumer-health-data.html'}
# THE DOOR TO THE APP. quiz.html links ../source.html, the built instrument one
# directory up in the repository, because there is no hosted address yet and a
# made up one is a dead link. A file sent on its own has no directory above it,
# so dist points at atuned.html, which is the name the handover rule in
# CLAUDE.md gives source.html when it is sent. Saved into one folder, the two
# open each other. It is a route and not an asset, so it joins the four below.
APP = ('../source.html', 'atuned.html')
SRC = sorted(p.name for p in here.glob('*.html'))
missing = [s for s in SRC if s not in OUT]
assert not missing, 'no dist name for '+repr(missing)+': add it to OUT'

SCRIPTS = {'quiz.html':  [('<script src="../engine.js"></script>', qeng, 'engine.js')],
           'index.html': [('<script src="../atuned_src/ui/uni.js"></script>', uni, 'uni.js')]}

# PRODUCT.HTML IS A PASSTHROUGH, 15 December. The owner handed over a
# finished, already self-contained product page (its own inline style, no
# tokens.css link, no sibling script) and said ship it as is, temporary or
# not. It carries no design-system link to inline, so it is exempt from the
# tokens.css assertion below; it still has to pass the no-sibling-left check
# at the bottom like every other page.
PASSTHROUGH = {'product.html'}

# her circle as a file of its own too, for a cached page that still asks for it
(here/'dist'/'cq-still.webp').write_bytes((here/'cq-still.webp').read_bytes())
(here/'dist'/'show').mkdir(exist_ok=True)
for f in sorted((here/'show').iterdir()): (here/'dist'/'show'/f.name).write_bytes(f.read_bytes())
# her recorded lines, when there are any: funnel/voice/<id>.mp3
if (here/'voice').is_dir():
    (here/'dist'/'voice').mkdir(exist_ok=True)
    for f in sorted((here/'voice').iterdir()): (here/'dist'/'voice'/f.name).write_bytes(f.read_bytes())
# HER RING FOR THE SPOKEN QUESTIONS, 25 December: the app's own circle as one
# file beside the quiz, loaded only behind ?quiz=3, after the page. Its own cut
# of the engine, shut in a function so it cannot collide with the page's.
reng, _n2, _k2 = quizshake.shake(here/'..'/'atuned_src', quizshake.read_roots(here/'ring-keep.txt'),
                                 {'engine/data/recdepth.js', 'engine/data/recdepth_scoped.js'})
RING_STUBS = r"""/* THE APP'S OWN SCREEN HELPERS, stood in for on the quiz page, where her ring
   runs with no app round it: there is no chain to read, nothing placed and no
   resize gate. */
var $=function(i){return document.getElementById(i);};
function computeSeen(){return null;}
function atuDpr(cap,lo){var d=window.devicePixelRatio||1; if(cap)d=Math.min(cap,d); if(lo)d=Math.max(lo,d); return d;}
function atuResize(){}
function atuFrame(f){requestAnimationFrame(f);}
function stPlacedNow(){return [];}
"""
(here/'dist'/'ring.js').write_text('(function(){\n'+reng+RING_STUBS
  +(here/'..'/'atuned_src'/'ui'/'envfx.js').read_text(encoding='utf-8')
  +(here/'..'/'atuned_src'/'ui'/'srcface.js').read_text(encoding='utf-8')+'})();\n', encoding='utf-8')

# THE DOOR, only while the app's own switch is on (atuned_src/ui/meter.js,
# METER_ON). The front page and the quiz write where this browser came from
# onto the device and send nothing, so the quiz's promise stays true. Off, the
# pages are built exactly as if this block were not here.
meter = (here/'..'/'atuned_src'/'ui'/'meter.js').read_text(encoding='utf-8')
DOORS = {}
if re.search(r'(?m)^const METER_ON=true;', meter):
    block = meter.split('/* METER-DOOR */')[1].split('/* /METER-DOOR */')[0]
    DOORS = {src: '<script>'+block+"mtDoorWrite('"+page+"');\n</script>\n"
             for src, page in (('index.html', 'front'), ('quiz.html', 'quiz'))}

built = {}
for src in SRC:
    h = (here/src).read_text(encoding='utf-8')
    if src not in PASSTHROUGH:
        assert '<link rel="stylesheet" href="tokens.css">' in h, src+' does not link tokens.css'
        h = h.replace('<link rel="stylesheet" href="tokens.css">',
                      '<style>\n/* tokens.css, inlined by BUILD-single.sh */\n'+css+'</style>')
    for tag, body, name in SCRIPTS.get(src, []):
        assert tag in h, src+' is missing '+tag
        h = h.replace(tag, '<script>\n/* '+name+', inlined by BUILD-single.sh */\n'
                      + body + '\n</script>')
    for a, b in OUT.items():
        h = h.replace('href="'+a+'"', 'href="'+b+'"')
    h = h.replace('href="'+APP[0]+'"', 'href="'+APP[1]+'"').replace('href="'+APP[0]+'?', 'href="'+APP[1]+'?')
    if src == 'quiz.html':  # the start is drawn on every open, so its picture travels in the page
        import base64
        still = 'data:image/webp;base64,' + base64.b64encode((here/'cq-still.webp').read_bytes()).decode()
        assert h.count('CQ_STILL="cq-still.webp"') == 1, 'quiz.html lost CQ_STILL'
        h = h.replace('CQ_STILL="cq-still.webp"', 'CQ_STILL="'+still+'"')
    if src in DOORS:
        at = h.rindex('</body>')
        h = h[:at] + DOORS[src] + h[at:]
    p = here/'dist'/OUT[src]
    p.write_text(h, encoding='utf-8')
    built[OUT[src]] = h
    print('  %-24s %9d bytes  md5 %s'
          % (OUT[src], len(h.encode('utf-8')), hashlib.md5(p.read_bytes()).hexdigest()))

# a sendable file that still reaches for a sibling has not been made sendable.
# The four dist names are routes and not assets, so they are the only strings
# allowed to remain. tel: and sms: are not siblings either, 16 October: the
# crisis panel's numbers dial and text from a phone, and a number to call is
# never a file the page needs beside it.
for nm, h in built.items():
    left = [u for u in re.findall(r'(?:src|href)="(?!https?:|#|data:|mailto:|tel:|sms:)([^"]+)"', h)
            if u not in OUT.values() and u.split('?')[0] != APP[1]]
    assert not left, nm+' still reaches for '+repr(left)
print('  %d pages, and none of them needs a sibling to render' % len(built))
PY
