#!/usr/bin/env python3
"""
THE QUIZ'S ENGINE, CUT TO WHAT THE QUIZ CALLS. Quiz v3 slice A2, 21 December.

funnel/BUILD-single.sh used to inline the whole engine into the quiz page, less
two draft tables: 2.9 MB for a page that calls a few dozen names. This keeps
only the top level declarations those names reach, and what mutates them.

HOW. The engine is the MANIFEST modules concatenated, with the comments
stripped. It is cut into chunks, a chunk being a top level statement: a line
that starts in column 0 and every line under it. A chunk that declares a name
(function, var, let, const, class) is a node; every identifier in a chunk is an
edge to the chunk that declares it. From the roots in funnel/quiz-keep.txt the
reach is followed to a fixpoint. A statement that declares nothing is kept when it names any
kept declaration (IC_NEW['x']=..., PLANS.forEach(p => PLAN_BY[p.k]=p) filling
a table that is already in), because the engine fills its tables that way and
a table left empty throws at load: that is how a table the quiz reads keeps
the lines that fill it in. The module.exports block is dropped and a small one
naming the roots takes its place, so tests/quizengine.js can still require the
file and compare every root with the whole engine's.

WHAT IT CANNOT SEE. A name built from a string (window['x'], an eval) is
invisible to it, and a declaration whose name sits on a later line of a
multi name var is not a node. Both are why the gate that proves it is
tests/quizengine.js running the cut engine against the whole one on a corpus,
and funnel.js and recordlink.js driving the real page, not this file's say so.

    python3 tools/quizshake.py ROOTS_FILE MANIFEST_DIR > quiz-engine.js
"""
import bisect, json, re, subprocess, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import slim

D = re.compile(r'^(?:async\s+)?(?:function\*?|var|let|const|class)\s+([A-Za-z_$][\w$]*)')

def read_roots(path):
    out = []
    for ln in pathlib.Path(path).read_text(encoding='utf-8').splitlines():
        ln = ln.split('#', 1)[0].strip()
        out += ln.split()
    return out

# THE EDGES ARE REAL CODE, 26 December. An identifier was any word in a chunk, so the word "read" or "input"
# inside a sentence of text pulled in the front door and the whole story scanner behind it: 165 KB the page never
# runs, and the engine passed its ceiling. The TypeScript parser says which words are names: a word inside a
# string, a property being read (a.read) and a key being written ({read:1}) are not.
NAMES_JS = r"""
const ts=require('typescript'), fs=require('fs');
const src=fs.readFileSync(0,'utf8');
const sf=ts.createSourceFile('m.js',src,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
const out=[];
(function walk(n){
 if(ts.isIdentifier(n)){const p=n.parent;
  if(!((ts.isPropertyAccessExpression(p)&&p.name===n)||(ts.isPropertyAssignment(p)&&p.name===n)))
   out.push([sf.getLineAndCharacterOfPosition(n.getStart(sf)).line,n.text]);}
 ts.forEachChild(n,walk);})(sf);
process.stdout.write(JSON.stringify(out));
"""

def names_by_line(text):
    r = subprocess.run(['node', '-e', NAMES_JS], input=text, capture_output=True, text=True, encoding='utf-8')
    assert r.returncode == 0, 'the parser could not read the engine: ' + r.stderr[:400]
    return json.loads(r.stdout)

def shake(src_dir, roots, omit):
    src_dir = pathlib.Path(src_dir)
    mods = [l.strip() for l in (src_dir/'MANIFEST').read_text().splitlines() if l.startswith('engine/')]
    mods = [m for m in mods if m not in omit]
    text = '\n'.join((src_dir/m).read_text(encoding='utf-8') for m in mods)
    text = slim.strip_js(text)
    chunks, cur = [], []
    def flush():
        if not cur: return
        txt = '\n'.join(cur); names = []
        mm = D.match(txt)
        if mm:
            names = [mm.group(1)]
            if txt.startswith(('var', 'let', 'const')):
                names += re.findall(r'(?:^|,)\s*([A-Za-z_$][\w$]*)\s*=', txt.split('\n')[0])
        chunks.append((txt, set(names)))
    for ln in text.split('\n'):
        if ln and (ln[0].isalpha() or ln[0] in '_$') and not ln.startswith(('else', 'catch', 'finally', 'while')):
            flush(); cur[:] = [ln]
        else:
            cur.append(ln)
    flush()
    decl = {}
    for i, (t, ns) in enumerate(chunks):
        for n in ns: decl.setdefault(n, []).append(i)
    first, at = [], 0
    for t, ns in chunks:
        first.append(at); at += t.count('\n') + 1
    assert at == text.count('\n') + 1, 'the chunks do not add up to the engine'
    toks = [set() for _ in chunks]
    for line, name in names_by_line(text):
        toks[bisect.bisect_right(first, line) - 1].add(name)
    missing = [r for r in roots if r not in decl]
    assert not missing, 'roots the engine does not declare: ' + ', '.join(missing)
    keep, stack = set(), []
    def add(i):
        if i not in keep: keep.add(i); stack.append(i)
    for r in roots:
        for i in decl[r]: add(i)
    while True:
        while stack:
            i = stack.pop()
            for n in toks[i]:
                for j in decl.get(n, []): add(j)
        grew = False
        for i, (t, ns) in enumerate(chunks):
            if ns or i in keep: continue
            if 'module.exports' in t: continue
            if any(j in keep for n in toks[i] for j in decl.get(n, [])):
                add(i); grew = True
        if not grew and not stack: break
    body = '\n'.join(chunks[i][0] for i in sorted(keep))
    exp = ("\nif (typeof module !== 'undefined' && module.exports) {\n Object.assign(module.exports, {"
           + ', '.join('%s: %s' % (r, r) for r in roots) + "});\n}\n")
    return slim.dedent_js(slim.blank_runs(body + exp)), len(chunks), len(keep)

if __name__ == '__main__':
    out, n, k = shake(sys.argv[2], read_roots(sys.argv[1]), {'engine/data/recdepth.js', 'engine/data/recdepth_scoped.js'})
    sys.stdout.write(out)
    sys.stderr.write('quizshake: kept %d of %d chunks\n' % (k, n))
