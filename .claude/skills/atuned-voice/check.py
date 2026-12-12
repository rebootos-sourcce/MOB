#!/usr/bin/env python3
"""voice check. The mechanical half of the voice test.

Run from the repo root.

    python3 .claude/skills/atuned-voice/check.py --baseline
    python3 .claude/skills/atuned-voice/check.py atuned_src/ui/release.js
    python3 .claude/skills/atuned-voice/check.py --line "Sit back and relax."
    python3 .claude/skills/atuned-voice/check.py --objections
    python3 .claude/skills/atuned-voice/check.py --all
    python3 .claude/skills/atuned-voice/check.py --brief atuned_src/ui ...

--brief is CREATIVE-BRIEF-voice.md made checkable, in brief.py beside this
file: every string gets a layer and a mode, then this file's own gates, his
objections and the brief's rules run over it. See brief.py for its flags.

--objections sweeps the owner's own objections, read out of objections.json,
which is the database built off COPY-OBJECTIONS.md. Every other mode enforces
the same rules at the severity that stops a build, so there is one set of rules
and one place they live.

NO HOUSE NUMBER IS TYPED INTO THIS FILE. The distribution a candidate is
measured against is computed off the shipping copy at run time, every run.
This repository has been bitten nine times by a number typed into a document
that the product then grew past, and a voice gate carrying a hardcoded median
would be the tenth. --baseline prints what the product currently reads.

What this can check is listed under GATES. What it cannot check is printed at
the end of every run, because a score with the unmeasurable part left out is a
lie about how much has been checked.
"""

import json
import os
import re
import sys
import statistics

# ---------------------------------------------------------------- the corpus

# THE DATA TABLES ARE COPY. Four of the seven buckets live in
# engine/data: the tier definitions, the glossary, the practices and the
# printed cards are all read by a person, and the gate could not see one of
# them until this line grew. A corpus that stops at the renderers is a gate
# that checks where the copy is written and not where it is kept.
# THE STATIC SHELL IS COPY TOO, and the corpus did not reach it. shell/body.html
# carries 19 strings a person reads on the first screen, and buy.html and
# about.html are the two funnel pages that ask for money and explain the
# instrument. A corpus that stops at the renderers is a gate that checks where
# the copy is written and not everywhere it is read.
CORPUS = ['atuned_src/ui', 'atuned_src/engine/data', 'atuned_src/shell/body.html',
          'funnel/index.html', 'funnel/quiz.html', 'funnel/about.html',
          'funnel/buy.html', 'funnel/faq.html',
          'funnel/questions.js', 'atuned_src/engine/plan.js']

# A COUNTEREXAMPLE IS COPY ABOUT COPY, and it is written to fail. The release
# card rules carry the owner's own example of a truth that does not work,
# "I am infinite cosmic abundance", keyed under bad. Failing a file for
# holding the line it exists to refuse is the gate lying about the product.
COUNTEREXAMPLE = re.compile(r'\b(?:bad|not|was|old|wrong|fail)\s*:\s*$')

GLUE = re.compile(r"'\s*\+\s*'")
TAGS = re.compile(r'</?(?:b|em|i|br|span|p|div|strong)[^>]*>')

# THE DATA TABLES WERE INVISIBLE, and they are where the definitions live. The
# literal pattern below reads single quotes only, and GLOSS, SABDEF, DOMDEF and
# HCX_LIB are double quoted JSON. Worse, an apostrophe inside a double quoted
# definition ("isn't") opened a single quoted span that ran to the next one, so
# kb.js reported fourteen junk fragments and not one of its fifty six glossary
# entries. Measured on 27 September: 307 prose strings across the data tables
# had never been read by this gate. V21 in SKILL.md was written against the
# glossary, and a rule about plain words that cannot see the definitions is a
# gate lying about the product. So a file under engine/data is read with a
# walker that knows both quotes and where each one ends.
DATA_DIR = 'engine' + os.sep + 'data'


def is_data(path):
    return DATA_DIR in os.path.normpath(path)


def walk_literals(s):
    """[(start, body)] for every quoted literal in comment blanked source.

    Knows single, double and back quotes and the escapes inside them, so an
    apostrophe in a double quoted string is only a character. Checked against
    kb.js before it was trusted: every GLOSS entry comes back whole."""
    out = []
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c in '"\'`':
            j = i + 1
            while j < n and s[j] != c:
                if s[j] == '\\':
                    j += 2
                    continue
                if s[j] == '\n' and c != '`':
                    break
                j += 1
            out.append((i, s[i + 1:j]))
            i = j + 1
            continue
        i += 1
    return out


# ------------------------------------------------------------------- not copy
#
# A RECORD ABOUT THE COPY IS NOT COPY, 23 October. Each entry of DESCENT in
# engine/data/compass.js carries a research record beside its copy: the three
# passes that checked it, against which sources, and what each found, and the
# basis for calling the entry source defined or inferred. Those are notes for
# whoever reviews the entry, written in a reviewer's words, and this gate read
# them as copy. Measured on 23 October at 45fe5649: nine of the eleven
# abstract-word stops --objections reported were in researchPasses, and in
# every other mode the caps gate failed inferenceBasis three times on the
# word DESCENT. Nothing that ships reads either field.
#
# TWO KEYS, AND BOTH ARE NEEDED. A path is set aside only when it is named
# below with the reason it is a record and not copy, AND nothing that ships
# reads it. The second key is measured on every run and never assumed:
# not_copy_lapsed() reads every file under NOT_COPY_READERS, raw, for the
# names on the path, and one read lapses the rule, so its strings are read as
# copy again and the run names the line that reads them. Unread alone is not
# enough. This gate reads the data tables because copy is checked where it is
# kept, before a surface shows it, so behavior, triggerMechanism, livedExample,
# impact, practice and the opposite stay under every gate although nothing
# renders them yet. The other two of the eleven stops are in behavior, and they
# stay.
#
# WHAT THE GUARD CANNOT SEE, said here so it is not taken for more. It reads
# names: a dot or a bracket on any key of the path, and the last key written
# anywhere. A walk over a whole entry, Object.keys or JSON.stringify, names
# none of them. The one route a DESCENT entry has to a screen is the dark read
# in ui/drills.js, and tests/functional.js holds that what it paints carries
# none of a record's strings. Tests and tools are not readers: they never put
# a string in front of a person.
#
# A TABLE MAY NAME ITS ROUTES OUT, 2 November. The name search above cannot be
# stated for a key like label or note: those words are read all over ui/ off
# objects that have nothing to do with the table, so the rule lapses on its
# first run and can never hold. Measured at edd64721: the only stops left in
# --objections were four published paper titles in RESEARCHANCHOR[].label,
# and a title rewritten to pass a plain words gate is a false citation.
#
# So a table can declare, in NOT_COPY_ROUTES, every name its rows leave the
# data file by: a function that hands them on, or a second declaration built
# from them. For such a table the second key is measured as a closure rather
# than by key names. The rule holds only while nothing under NOT_COPY_READERS
# names the table or any of its routes outside their own declarations and the
# module.exports map. The table cannot be reached any other way, so a key read
# off it cannot happen anywhere else. It is stricter than the name search, not
# looser: a new reader that takes only .name off a row lapses every rule on
# the table, and so does a caller of a route, until a person adds the reader
# to the routes and says why. It also sees the whole entry walk the name
# search admits it cannot, because srcVoicePattern hands on whole rows and is
# held as a route. A route declared here and found nowhere lapses the rule,
# because a renamed route is an unnamed reader. Comments are stripped for
# this measure only: a comment is not a route.
#
# A route reads the row, so the keys a route reads are not reads that ship.
# The table is still copy wherever no route carries it: the pattern content of
# PATTERN96, generationalTransformation and the rest, stays under every gate.
# What it cannot see is the class the paragraph above names, plus access built
# out of a string, and any host outside this repository.
NOT_COPY = (
    ('DESCENT', ('[]', 'content', 'researchPasses'),
     'the three research passes behind each descent record: what was checked, '
     'against which sources, and what each found'),
    ('DESCENT', ('[]', 'content', 'inferenceBasis'),
     'why each descent record is called source defined or inferred: a note '
     'about the record, not a line in it'),
    ('DESCENT', ('[]', 'content', 'crosswalk'),
     'how a record ties, or does not tie, into compute()\'s own chain: a '
     'wiring note for whoever reviews it, not a line a person reads'),
    ('DESCENT', ('[]', 'content', 'falsification'),
     'the concrete signs that would argue against a record applying to a '
     'specific person: a practitioner\'s checklist, not a line a person reads'),
    ('DESCENT', ('[]', 'content', 'trustBoundary'),
     'what consent, sight and revocation machinery a record would need before '
     'anyone saw it, and that none of it exists yet: a boundary note for '
     'whoever builds practitioner mode, not a line a person reads'),
    ('DESCENT', ('[]', 'content', 'reviewStatus'),
     'which research passes a record has been through and what is still open: '
     'a status line for whoever reviews it next, not a line a person reads'),
    ('CX_DEEP', ('[]', 'inferenceBasis'),
     'why each deep complex record is called source defined or inferred: a '
     'note about the record, not a line in it, the same shape as DESCENT\'s '
     'own field of the same name'),
    ('CX_DEEP', ('[]', 'reviewStatus'),
     'which research passes a record has been through and what is still open: '
     'a status line for whoever reviews it next, not a line a person reads, '
     'the same shape as DESCENT\'s own field of the same name'),
    ('RESEARCHANCHOR', ('[]', 'label'),
     'the citation each research anchor points at, the authors, year and '
     'published title as the source prints them'),
    ('RESEARCHANCHOR', ('[]', 'note'),
     'the scope and limit the source package states for each research anchor'),
    ('PATTERN96', ('[]', 'evidenceFitNote'),
     'how well the cited research fits each pattern record: a note about the '
     'evidence behind the record, not a line in it'),
    ('CANON_REC', ('[]', 'canonKey'),
     'the part and the row\'s own key each canon record is kept by, the '
     'keys canon.json gives its sections, written for a programmer: an '
     'identifier, not a line a person reads'),
    ('CANON_REC', ('[]', 'canonAt'),
     'where each canon record\'s value sits in canon.json, a path of keys '
     'and positions the generator puts the file back together from'),
    ('CANON_REC', ('[]', 'canonBody'),
     'canon.json\'s own value for each record, its author\'s notes, rulings '
     'and figures exactly as the file writes them, ported on 29 November as '
     'reference and never as copy (engine/data/canonrec.js). The names and '
     'members the graph join and the Source AI catalogue read stay under '
     'every gate'),
    ('RECDEPTH', (),
     'the depth records, 6 December (engine/data/recdepth.js): a four pass '
     'research record per child fetter and per named saboteur, quoting the '
     'book, the engine\'s tables and canon.json word for word, with the '
     'clinical words and address serials those sources use, written for the '
     'owner and a reviewer and never for a person. The whole table is set '
     'aside, by the closure rule below: nothing names it outside its own '
     'declaration and the lookups in engine/depthtext.js, so no string in it '
     'can reach a screen. The day a renderer reads it, the rule lapses and '
     'every line is copy again'),
    ('RECDEPTH_SCOPED', (),
     'the scoped depth drafts, 6 December (engine/data/recdepth_scoped.js, '
     'generated from records/depth/ by tools/build-recdepth-scoped.js): a four '
     'pass draft per generated and overshot saboteur, hyper complex, descent '
     'step, mask, archetype, domain and celestial line, and since 11 December '
     'per Law of Action, compass pole, circle, governor corner, blueprint '
     'inversion and cascade state, every one reviewState '
     'draft and ownerApproved false, written for the owner and a reviewer and '
     'never for a person. On its first run every failure this gate reported '
     'was in it. The whole table is set aside by the closure rule '
     'below, and the day a renderer calls one of its routes the rule lapses '
     'and every line is copy again'),
)
NOT_COPY_ROUTES = {
    # RECDEPTH and RECDEPTH_SCOPED leave their files only through the three
    # lookups in engine/depthtext.js, which call each other and nothing else.
    # The graph join (engine/depthreg.js) asks DEPTH_KEYS, keys and a state,
    # and neither table, so a graph reader is not a reader of the drafts'
    # text; depthRegOf is. Both tables and depthtext.js are also left out of
    # the app by BUILD.sh's APP_OMIT, which refuses any app module naming them.
    # RECDEPTH had no route at all until 6 December, when the one registry
    # lookup for both depth tables was added; it is the same three names for
    # both, so the two tables are held one way. A caller of any of them under
    # atuned_src lapses both rules, by design: that caller is the first
    # reader, and it has to be named here with a reason. tests/recdepth.js
    # RD4 holds the same line for RECDEPTH from the other side.
    'RECDEPTH': (
        ('depthRegTables', 'the depth tables this build carries, read by the '
         'three below'),
        ('depthRegCollide', 'the keys carried by two tables, for the gate'),
        ('depthRegOf', 'one whole record by its key, a copy, marked draft'),
    ),
    'RECDEPTH_SCOPED': (
        ('depthRegTables', 'the depth tables this build carries, read by the '
         'three below'),
        ('depthRegCollide', 'the keys carried by two tables, for the gate'),
        ('depthRegOf', 'one whole record by its key, a copy, marked draft'),
    ),
    'PATTERN96': (
        ('PATTERN96_BY_LAYER', 'the same rows split by layer, built beside '
         'the table'),
        ('srcVoiceCanon', 'the catalog search, which hands on name, id, layer, '
         'domain and status'),
        ('srcVoicePattern', 'one whole row with its anchors resolved'),
    ),
    'RESEARCHANCHOR': (
        ('srcVoiceCanon', 'the catalog search, which hands on label, id and '
         'namespace'),
        ('srcVoicePattern', 'the anchors of one pattern row, whole'),
        # engine/srccanon.js, 12 December, R04 P1-10. A caller of a route is a
        # reader, so the four are declared together: Tables feeds Version,
        # and Cite and Resolve each call Version. Nothing under atuned_src
        # calls Cite or Resolve, and BUILD.sh's APP_OMIT keeps the module out
        # of the app and refuses any app module that names them.
        ('srcCanonTables', 'every table this build loads, folded into a '
         'version hash and never read out by field'),
        ('srcCanonVersion', 'that hash, a version string and the table names'),
        ('srcCanonCite', 'srcVoiceCanon\'s rows as frozen copies, cited by id'),
        ('srcCanonResolve', 'one cited row back by its id, a frozen copy'),
    ),
}
NOT_COPY_READERS = ('atuned_src', 'funnel', 'marketing', 'functions')
NOT_COPY_SKIP = ('dist', 'node_modules')
NOT_COPY_EXT = ('.js', '.mjs', '.cjs', '.ts', '.html')
# the repository this file sits in, three folders up, so the guard reads the
# right tree whatever directory a caller runs it from
REPO = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                     '..', '..', '..'))
_NC_LAPSED = {}


def not_copy_id(rule):
    """DESCENT[].content.researchPasses, the path as a person would write it."""
    name, steps = rule[0], rule[1]
    return name + ''.join('[]' if k == '[]' else '.' + k for k in steps)


def _js_skip(s, i):
    """The index just past the string or comment that opens at s[i], or i."""
    c = s[i]
    if c in '"\'`':
        j, n = i + 1, len(s)
        while j < n and s[j] != c:
            if s[j] == '\\':
                j += 2
                continue
            if s[j] == '\n' and c != '`':
                break
            j += 1
        return j + 1
    if s.startswith('//', i):
        j = s.find('\n', i)
        return len(s) if j < 0 else j
    if s.startswith('/*', i):
        j = s.find('*/', i + 2)
        return len(s) if j < 0 else j + 2
    return i


def _ws(s, i):
    """The next index that is not white space or a comment."""
    n = len(s)
    while i < n:
        if s[i].isspace():
            i += 1
        elif s.startswith('//', i) or s.startswith('/*', i):
            i = _js_skip(s, i)
        else:
            break
    return i


def _value_end(s, i):
    """Where a value inside a literal stops: the first comma, semicolon or
    closing bracket at its own depth, with strings and comments stepped over.
    For a whole declaration use _close, which matches the bracket exactly and
    cannot run on into the statement after it."""
    depth, n = 0, len(s)
    while i < n:
        j = _js_skip(s, i)
        if j != i:
            i = j
            continue
        c = s[i]
        if c in '([{':
            depth += 1
        elif c in ')]}':
            if depth == 0:
                return i
            depth -= 1
        elif c in ',;' and depth == 0:
            return i
        i += 1
    return n


def _close(s, i):
    """The index just past the bracket that closes the one at s[i], or -1
    when s[i] opens nothing or the file ends first."""
    if i < 0 or i >= len(s) or s[i] not in '([{':
        return -1
    depth, n = 0, len(s)
    while i < n:
        j = _js_skip(s, i)
        if j != i:
            i = j
            continue
        if s[i] in '([{':
            depth += 1
        elif s[i] in ')]}':
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    return -1


_NC_KEY = re.compile(r'[A-Za-z_$][\w$]*')
_NC_LAZY = re.compile(r"get\s+([A-Za-z_$][\w$]*)\s*\(\s*\)\s*\{\s*return\s+onFirstRead\(\s*this\s*,"
                      r"\s*'\1'\s*,\s*function\s*\(\s*\)\s*\{\s*return\s*\{")


def _members(s, i):
    """(key, value start, value end) for the object literal opening at s[i].
    Anything it does not recognise ends the walk early, which sets aside less
    and never more."""
    out, n = [], len(s)
    i = _ws(s, i + 1)
    while i < n and s[i] != '}':
        if s[i] in '"\'':
            j = _js_skip(s, i)
            key = s[i + 1:j - 1]
        else:
            # A VALUE COMPILED ON FIRST READ, 6 December. DESCENT's content
            # became get content(){return onFirstRead(this,'content',
            # function(){return {...};});} so the browser compiles it only
            # when read (engine/data/compass.js). It is still the same
            # literal, so the walk reads the object the getter returns, and
            # only in exactly this shape: anything else still ends the walk.
            g = _NC_LAZY.match(s, i)
            if g:
                a = s.index('{', g.end() - 1)
                b = _close(s, a)
                end = _close(s, s.index('{', i + len('get ')))
                if b < 0 or end < 0:
                    return out
                out.append((g.group(1), a, b))
                i = _ws(s, end)
                if i < n and s[i] == ',':
                    i = _ws(s, i + 1)
                elif i < n and s[i] != '}':
                    return out
                continue
            m = _NC_KEY.match(s, i)
            if not m:
                return out
            key, j = m.group(0), m.end()
        j = _ws(s, j)
        if j >= n or s[j] != ':':
            return out
        a = _ws(s, j + 1)
        b = _value_end(s, a)
        out.append((key, a, b))
        i = _ws(s, b)
        if i < n and s[i] == ',':
            i = _ws(s, i + 1)
        elif i < n and s[i] != '}':
            return out
    return out


def _elements(s, i):
    """(value start, value end) for the array literal opening at s[i]."""
    out, n = [], len(s)
    i = _ws(s, i + 1)
    while i < n and s[i] != ']':
        b = _value_end(s, i)
        out.append((i, b))
        i = _ws(s, b)
        if i < n and s[i] == ',':
            i = _ws(s, i + 1)
        elif i < n and s[i] != ']':
            return out
    return out


def _path_spans(s, i, steps):
    """[(start, end)] of the values the steps reach from the value at s[i]."""
    i = _ws(s, i)
    if i >= len(s):
        return []
    if not steps:
        return [(i, _value_end(s, i))]
    step, rest = steps[0], steps[1:]
    if step == '[]':
        if s[i] != '[':
            return []
        return [x for a, _ in _elements(s, i) for x in _path_spans(s, a, rest)]
    if s[i] != '{':
        return []
    return [x for k, a, _ in _members(s, i) if k == step
            for x in _path_spans(s, a, rest)]


def _decl_value(s, name):
    """Where the value of a top level const, let or var called name opens."""
    m = re.search(r'(?m)^(?:const|let|var)\s+%s\s*=\s*' % re.escape(name), s)
    return m.end() if m else -1


def _not_copy_raw(s):
    """[(start, end, rule id)] for every NOT_COPY path in s, holding or not."""
    out = []
    for rule in NOT_COPY:
        i = _decl_value(s, rule[0])
        if i >= 0:
            out += [(a, b, not_copy_id(rule)) for a, b in _path_spans(s, i, rule[1])]
    return out


def not_copy_lapsed():
    """{rule id: [(file, line), ...]}, every place something that ships reads a
    NOT_COPY path. Measured once a run, raw, with comments left in: a comment
    that names a path lapses it too, which is the safe way to be wrong. A
    reader tree that cannot be read lapses every rule, because then nothing
    has been shown to be unread."""
    if _NC_LAPSED:
        return _NC_LAPSED['lapsed']
    pats = {}
    for rule in NOT_COPY:
        if rule[0] in NOT_COPY_ROUTES:
            continue
        keys = [k for k in rule[1] if k != '[]']
        alt = [r'\.%s\b' % re.escape(k) for k in keys]
        alt += [r'\[\s*[\'"]%s[\'"]\s*\]' % re.escape(k) for k in keys]
        alt += [r'\b%s\b' % re.escape(keys[-1])]
        pats[not_copy_id(rule)] = re.compile('|'.join(alt))
    lapsed = {not_copy_id(rule): [] for rule in NOT_COPY}
    files = []
    for top in NOT_COPY_READERS:
        for d, dirs, fs in os.walk(os.path.join(REPO, top)):
            dirs[:] = sorted(x for x in dirs if x not in NOT_COPY_SKIP)
            files += [os.path.join(d, f) for f in sorted(fs)
                      if f.endswith(NOT_COPY_EXT)]
    if not files:
        for k in lapsed:
            lapsed[k].append(('nothing under %s could be read'
                              % ', '.join(NOT_COPY_READERS), 0))
    for f in files:
        try:
            s = open(f, encoding='utf-8', errors='replace').read()
        except OSError:
            continue
        # a declaration names its own keys, so its value is blanked first,
        # newlines kept, and only a read from outside it counts. The bracket
        # is matched exactly: blanking past it could hide a read
        for rule in NOT_COPY:
            i = _decl_value(s, rule[0])
            j = _close(s, i)
            if j > 0:
                s = s[:i] + re.sub(r'[^\n]', ' ', s[i:j]) + s[j:]
        for k, p in pats.items():
            for m in p.finditer(s):
                lapsed[k].append((os.path.relpath(f, REPO),
                                  s.count('\n', 0, m.start()) + 1))
    for table, reads in _routes_lapsed(files).items():
        for rule in NOT_COPY:
            if rule[0] == table:
                lapsed[not_copy_id(rule)] += reads
    _NC_LAPSED['lapsed'] = lapsed
    return lapsed


_JS_TOKEN = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"|"
                       r"`(?:[^`\\]|\\.)*`|//[^\n]*|/\*.*?\*/", re.S)


def _blank(s, a, b):
    """s with s[a:b] turned to spaces, newlines kept, so lines still count."""
    return s[:a] + re.sub(r'[^\n]', ' ', s[a:b]) + s[b:]


def _strip_comments(s):
    """s with every comment blanked and every string left as it is."""
    return _JS_TOKEN.sub(lambda m: m.group(0) if m.group(0)[0] in '\'"`'
                         else re.sub(r'[^\n]', ' ', m.group(0)), s)


def _decl_span(s, name):
    """(start, end) of the whole top level declaration of name, a function or
    a const, let or var, from its first character to the bracket that closes
    it, or None. Column 0 only, the way _decl_value reads one: an indented
    declaration of the same name is a local and is not the route."""
    n = re.escape(name)
    m = re.search(r'(?m)^function\s+%s\s*\(' % n, s)
    if m:
        p = _close(s, m.end() - 1)
        e = _close(s, _ws(s, p)) if p > 0 else -1
        return (m.start(), e) if e > 0 else None
    m = re.search(r'(?m)^(?:const|let|var)\s+%s\s*=\s*' % n, s)
    if m:
        e = _close(s, m.end())
        return (m.start(), e if e > 0 else _value_end(s, m.end()))
    return None


def _routes_lapsed(files):
    """{table: [(file, line), ...]} for every table in NOT_COPY_ROUTES: each
    place something that ships names the table or one of its routes outside
    their own declarations and the module.exports map, and each route that is
    declared nowhere. See A TABLE MAY NAME ITS ROUTES OUT, above."""
    out = {}
    for table, routes in NOT_COPY_ROUTES.items():
        names = [table] + [r for r, _ in routes]
        alt = '|'.join(re.escape(x) for x in names)
        pat = re.compile(r'(?<![\w$])(?:%s)(?![\w$])' % alt)
        found, reads = set(), []
        for f in files:
            try:
                s = open(f, encoding='utf-8', errors='replace').read()
            except OSError:
                continue
            if not pat.search(s):
                continue
            s = _strip_comments(s)
            for x in names:
                span = _decl_span(s, x)
                if span:
                    found.add(x)
                    s = _blank(s, *span)
            m = re.search(r'module\.exports\s*=\s*', s)
            e = _close(s, m.end()) if m else -1
            if e > 0:
                for x in re.finditer(r'(?<![\w$])(%s)\s*:\s*\1(?![\w$])' % alt,
                                     s[m.end():e]):
                    s = _blank(s, m.end() + x.start(), m.end() + x.end())
            for x in pat.finditer(s):
                reads.append((os.path.relpath(f, REPO),
                              s.count('\n', 0, x.start()) + 1))
        for x in names:
            if x not in found:
                reads.append(('%s is named as %s but declared nowhere under %s'
                              % (x, 'the table' if x == table else
                                 'a route of ' + table,
                                 ', '.join(NOT_COPY_READERS)), 0))
        out[table] = reads
    return out


def not_copy_spans(s):
    """[(start, end, rule id)] in s for every NOT_COPY rule that holds."""
    lapsed = not_copy_lapsed()
    return [x for x in _not_copy_raw(s) if not lapsed.get(x[2])]


def _literals(s, path):
    """(start, body) for every literal the gate can read in this file."""
    if is_data(path):
        return walk_literals(s)
    return [(m.start(), m.group(1))
            for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'", s)]


def literal_iter(s, path):
    """(start, body) for the literals the gate reads in this file: all of
    them, less the ones a holding NOT_COPY rule sets aside. Every mode reads
    through here, so a path is set aside in all of them or in none."""
    out = _literals(s, path)
    spans = not_copy_spans(s)
    if spans:
        out = [(a, t) for a, t in out if not any(x <= a < y for x, y, _ in spans)]
    return out


def not_copy_block(targets):
    """What the run set aside and why, over the files it read. A rule that
    sets nothing aside in these files and holds is not printed."""
    lapsed = not_copy_lapsed()
    seen = {}
    for t in targets:
        for rid, body in _raw_literals(t):
            seen.setdefault(rid, []).append(body)
    lines = []
    for rule in NOT_COPY:
        rid = not_copy_id(rule)
        bodies = seen.get(rid, [])
        reads = lapsed.get(rid) or []
        if not bodies and not reads:
            continue
        # what the set aside strings would carry as copy, counted the way each
        # mode counts it, so the number is true in whichever mode prints it:
        # the sweep reads every literal, the sentence gates only the ones
        # strings_js keeps
        obj = sum(1 for t in bodies for _, sev, _ in objection_hits(t)
                  if sev == 'stop')
        sen = sum(len(scan(sentences([('', 0, t)]))) for t in bodies
                  if len(t) >= 14 and re.search(r'[a-z] [a-z]', t)
                  and not re.search(r'[{}#;=]|px\b|\.js\b', t))
        if reads:
            f, ln = reads[0]
            state = ('LAPSED, read at %s:%d, so its strings are copy again'
                     % (f, ln) if ln else
                     'LAPSED, %s, so its strings are copy again' % f)
        else:
            state = ('holds. %d string%s set aside, which as copy would stop '
                     'the build %d time%s under his objections and %d under '
                     'the sentence gates' % (
                         len(bodies), '' if len(bodies) == 1 else 's',
                         obj, '' if obj == 1 else 's', sen))
        lines.append('  %s' % rid)
        lines.append('      %s' % state)
        lines.append('      %s' % rule[2])
        routes = NOT_COPY_ROUTES.get(rule[0])
        if routes and not reads:
            lines.append('      carried out only by %s, and nothing that ships '
                         'names %s or a route' % (
                             ', '.join(r for r, _ in routes), rule[0]))
    if lines:
        lines = ['NOT COPY, SET ASIDE AND NAMED. A record about the copy, kept '
                 'beside it and never printed.'] + lines + [
            '  Holds means no file under %s names the path, read raw on this '
            'run.' % ', '.join(NOT_COPY_READERS),
            '  For a table with routes it means no file there names the table '
            'or a route outside their own declarations and module.exports.',
            '  One read lapses the rule. A walk over a whole entry names '
            'nothing, and only the routes see it.']
    return lines


def _raw_literals(target):
    """(rule id, body) for every literal a NOT_COPY path holds under target,
    holding or lapsed, read the way literals_raw reads a file."""
    out = []
    if os.path.isdir(target):
        for f in sorted(os.listdir(target)):
            out += _raw_literals(os.path.join(target, f))
        return out
    if not target.endswith('.js'):
        return out
    try:
        s = open(target, encoding='utf-8').read()
    except OSError:
        return out
    s = re.sub(r'/\*.*?\*/',
               lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    spans = _not_copy_raw(s)
    if not spans:
        return out
    for start, body in _literals(s, target):
        for x, y, rid in spans:
            if x <= start < y:
                out.append((rid, body))
                break
    return out


def root():
    d = os.path.abspath('.')
    while d != '/':
        if os.path.exists(os.path.join(d, 'CLAUDE.md')):
            return d
        d = os.path.dirname(d)
    return os.path.abspath('.')


def strings_js(path):
    """Prose string literals, with concatenation glued back into sentences.

    The copy in this product is built by ordered concatenation, so a sentence
    lives across four literals. Measuring the literals instead of the sentences
    reported a median of 5 words where the real figure is 6, which is the
    probe lying about the thing it was built to watch.
    """
    try:
        s = open(path, encoding='utf-8').read()
    except OSError:
        return []
    # THE NEWLINES IN A COMMENT ARE KEPT, so a reported line number is the
    # real one. Collapsing a block comment to a single space put every finding
    # in this file dozens of lines early, and a gate that names the wrong line
    # sends a writer to the wrong string. literals_raw already did it this way;
    # this function did not, which is one probe disagreeing with another about
    # the same file.
    s = re.sub(r'/\*.*?\*/',
               lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    s = re.sub(r'(?m)^\s*//.*$', '', s)
    s = GLUE.sub('', s)
    if is_data(path):
        s = re.sub(r'"\s*\+\s*"', '', s)
    out = []
    for start, t in literal_iter(s, path):
        if len(t) < 14 or not re.search(r'[a-z] [a-z]', t):
            continue
        if re.search(r'[{}#;=]|px\b|\.js\b', t):
            continue
        if COUNTEREXAMPLE.search(s[:start]):
            continue
        out.append((path, s[:start].count('\n') + 1, t))
    return out


def text_html(path):
    try:
        s = open(path, encoding='utf-8').read()
    except OSError:
        return []
    # THE NEWLINES IN A STRIPPED BLOCK ARE KEPT, so a reported line number is
    # the real one. Collapsing a style block to one space put a finding in
    # funnel/about.html at line 176 when the string is at 428, and a gate that
    # names the wrong line sends a writer to the wrong string. This file
    # already records the same defect against the comment stripper, which is
    # one probe disagreeing with another about the same file.
    for pat in [r'<style.*?</style>', r'<script.*?</script>',
                r'<!--.*?-->', r'<head.*?</head>', r'<svg.*?</svg>']:
        s = re.sub(pat, lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    s = re.sub(r'</(?:p|div|li|h1|h2|h3|h4|dd|dt|section)>', '\n', s)
    s = re.sub(r'<[^>]+>', ' ', s)
    out = []
    for i, line in enumerate(s.split('\n'), 1):
        line = ' '.join(line.split())
        if len(line) > 14 and re.search(r'[a-z] [a-z]', line):
            out.append((path, i, line))
    return out


def harvest(target):
    """(path, line, string) for one file or directory."""
    out = []
    if os.path.isdir(target):
        for f in sorted(os.listdir(target)):
            out += harvest(os.path.join(target, f))
    elif target.endswith('.js'):
        out += strings_js(target)
    elif target.endswith('.html'):
        out += text_html(target)
    return out


def sentences(strings):
    out = []
    for path, line, t in strings:
        t = TAGS.sub('', t).replace('\\n', ' ')
        for s in re.split(r'(?<=[.!?])\s+', t):
            s = s.strip()
            if len(re.findall(r'[A-Za-z]+', s)) >= 2:
                out.append((path, line, s))
    return out


def words(s):
    return len(re.findall(r"[A-Za-z][A-Za-z'’-]*", s))


# ----------------------------------------------------------------- the gates
#
# Each gate is (key, label, matcher). A matcher returns a list of the offending
# spans in one sentence. A gate that cannot fail is not a gate, so every one of
# these fires on a line that is currently in the product or was until it was
# fixed, and the SKILL.md names which.

PREAMBLE = re.compile(
    r'\b(?:welcome to|let us begin|let’s begin|in this section|'
    r'before we begin|first,? let|we will be here|this guide will|'
    r'in the following)\b', re.I)

SOFT = re.compile(
    r'\b(?:sit back|relax|unwind|nurtur\w*|gently|softly|self ?care|'
    r'self ?love|mindful\w*|holistic|wellness|well ?being|journey|'
    r'embrace|honour your|honor your|hold space|inner child|'
    r'authentic self|best self|your truth|abundance|manifest\w*|'
    r'high vibration|raise your vibration|sacred space|safe space|'
    r'lean into|show up for yourself|tune in to yourself)\b', re.I)

FILLER = re.compile(
    r'\b(?:simply|just click|please note|kindly|feel free to|'
    r'in order to|it is important to note|as you can see|'
    r'remember,|don’t worry|do not worry|no worries|oops|'
    r'unfortunately|we’re sorry|we are sorry)\b', re.I)

ANTI = re.compile(
    r'(?:,\s*not\s+[a-z])'
    r'|(?:\bnot\s+[a-z][^.,;]{1,40},\s*(?:it|they|but)\b)'
    r'|(?:\brather than\b)'
    r'|(?:\bnot\s+[a-z]+\.\s+[A-Z])')

GLOSS = re.compile(r',\s*which\s+(?:is|means|was|says|makes|gives)\b')

COPULA = re.compile(r'^(?:It|That|This|These|Those|There)\s+(?:is|are|was|were)\b')

# A reassurance is a sentence that denies a fear in the abstract. It is not
# banned, it is held: it must answer a fear the person has already met on this
# surface or one screen earlier. The gate flags, a person rules.
REASSURE = re.compile(
    r'\b(?:no judg\w*|nothing here grades|you are not alone|'
    r'not carrying it alone|there is no right answer|it is okay|'
    r'it’s okay|is not unusual|nothing to be ashamed|'
    r'you have not failed|that is normal|perfectly normal|'
    r'nothing is wrong with you)\b', re.I)

# A number with no unit and no denominator. "25 of your allowance" and
# "92 of the gift left" both ship. Both are real.
NAKED_NUM = re.compile(
    r'(?<![\w.])\d+(?:\.\d+)?\s+of\s+(?:your|the|these|those|his|her|their)\s+'
    r'(?!\d)(?:\w+)')

UNITS = re.compile(
    r'\b(?:pattern|patterns|address|addresses|line|lines|law|laws|'
    r'question|questions|card|cards|minute|minutes|second|seconds|'
    r'seat|seats|point|points|axis|axes|per cent|percent|day|days|'
    r'week|weeks|month|months|year|years|hundred|character|characters)\b', re.I)

# The same defect in template form, which is how it actually ships. The
# literal is " of your allowance" and the digit arrives at run time, so the
# sentence gate above cannot see it. This one reads the literal.
TEMPLATE_NUM = re.compile(
    r'^\s*of\s+(?:your|the|these|those|his|her|their)\s+(.{0,48})')

# V21, the rate half. A word ending -tion, -ment, -ity, -ness and the rest is
# usually a verb that has been embalmed, and a ten year old reads the verb. It
# is a RATE, reported per file against the house rate and never failed: plenty
# of these words are plain ("question", "moment", "tension"), so the count
# points at the file to read first and says nothing about any one line.
# Checked against a known good and a known bad case before it was trusted, on
# 27 September: the funnel questions, which SKILL.md section 7 holds up as the
# model, carried one in 12 per cent of sentences and the glossary as it then
# stood carried one in 44. The renderers under ui/ read 14.
ABSTRACT = re.compile(
    r'\b[a-z]{3,}(?:tion|sion|ment|ness|ity|ance|ence|ism|ology)s?\b', re.I)

CAPS = re.compile(r'\b[A-Z]{3,}\b')
CAPS_OK = {'CQ', 'SQ', 'DQ', 'IQ', 'MBTI', 'INFJ', 'ENTP', 'JSON', 'HTML',
           'CSS', 'URL', 'API', 'OK', 'AM', 'PM', 'UTC', 'ICP', 'IBS',
           'FAQ', 'LLC'}

# ------------------------------------------------------- V17, a figure's label
#
# His rule, and it is the resolution of a collision between two of his own: a
# number must say what it is out of, and the answer given to that was a second
# line of prose under every figure. The label is one word. The unit rides on
# the figure. Anything past that is in the tooltip or is not needed.
#
# THE CLASS NAMES ARE READ OFF THE STYLESHEET, never typed here. A list typed
# into a gate is the defect this repository has been bitten by nine times.
# A LABEL is a class the sheet capitalises, which is the sheet's own definition
# of a name for a region. A FIGURE is a class the sheet sets in the numeric
# typeface, which is the sheet's own definition of a number on the screen.
#
# Only a selector that is the element itself counts as a figure. ".rec-big"
# is a figure; ".rit-sv-h b" is a row that happens to contain one, and the
# first cut of this gate reported "Today's ritual" as a figure label because
# it could not tell the two apart. Checked against that known good case before
# it was trusted, which is the rule this repository already carries about
# tools that lie.

SHEET = 'atuned_src/shell/head.html'
FIG_ARTICLE = re.compile(r'^(?:the|a|an)\s+', re.I)


_SHEET_CACHE = {}


def sheet_classes(rt):
    """(label classes, figure classes), read off the stylesheet at run time."""
    if rt in _SHEET_CACHE:
        return _SHEET_CACHE[rt]
    try:
        css = open(os.path.join(rt, SHEET), encoding='utf-8').read()
    except OSError:
        _SHEET_CACHE[rt] = ([], [])
        return _SHEET_CACHE[rt]
    i = css.find('{text-transform:capitalize}')
    lab = []
    if i > 0:
        j = max(css.rfind('}', 0, i), css.rfind('*/', 0, i))
        lab = sorted(set(re.findall(r'\.([a-zA-Z][\w-]*)', css[j + 1:i])))
    # SPLIT ON THE BRACES RATHER THAN MATCHING BETWEEN THEM. A pattern of the
    # shape [^{}]*{ over a stylesheet this size took thirty one seconds and the
    # gate read as hung. Splitting is linear and reads the same rules.
    fig = set()
    for chunk in css.split('}'):
        k = chunk.rfind('{')
        if k < 0 or 'font-family:var(--num)' not in chunk[k:]:
            continue
        for sel in chunk[:k].split(','):
            sel = sel.strip().split('\n')[-1].strip()
            # the element itself, not a descendant of it
            if re.fullmatch(r'(?:\.[a-zA-Z][\w-]*)+', sel):
                fig |= set(re.findall(r'\.([a-zA-Z][\w-]*)', sel))
    _SHEET_CACHE[rt] = (lab, sorted(fig))
    return _SHEET_CACHE[rt]


# THE MATCH IS ONE PASS AND THE CLASS NAMES ARE COMPARED AS SETS. The first
# cut built one regular expression with eighty seven alternatives inside a
# class attribute and it did not return: an optional run of any character in
# front of an alternation that size backtracks exponentially on a literal the
# size of a rendered drill. The shape is found in one pass, the two class
# attributes come back as strings, and membership is a set lookup.
FIGPAIR = re.compile(
    r'class="([^"]{1,90})"\s*>([^<>]{1,90})</(?:div|span|b|em|p|h\d)>'
    r'\s*<(?:div|span|b|em|p|h\d)\s+class="([^"]{1,90})"')


# the row pair: a label and a run time value, which is the other shape a
# figure ships in. The second element must not be a literal, or the pair is a
# table of copy rather than a figure.
ROWPAIR = re.compile(r"\[\s*'([^'\n]{2,60})'\s*,\s*(?!')([^\n]{1,140}?)\]")


def figure_label_fault(label):
    """Why this label is not a figure's label, or None."""
    t = re.sub(r'<[^>]*>', '', label).replace(chr(92) + "'", "'").strip()
    t = re.sub(r'\s+', ' ', t).strip(' .')
    if not t or not re.search(r'[a-z]', t):
        return None
    if re.search(r'[,;:]', t):
        return ('a comma in a figure\'s label is a sentence wearing a label\'s '
                'clothes. One word.')
    n = len(FIG_ARTICLE.sub('', t).split())
    if n > 1:
        return 'a figure\'s label is one word, and this is %d.' % n
    return None

# ------------------------------------------------- his objections, as a database
#
# "create a log of all the times I said I do not like this copy type. Create a
# database, sweep for it, and kill it. And add that to the style guide."
#
# The log is COPY-OBJECTIONS.md and the database is objections.json beside this
# file. NO RULE IS WRITTEN TWICE. A rule whose gate is not "objections" is
# already enforced somewhere else and this file only carries the citation, so a
# writer reads one scheme and a rule has one home. A rule nobody can express as
# a check is in the guidance list at the foot of that file, marked not gateable
# rather than quietly dropped or quietly turned into a bad pattern.

OBJ_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                        'objections.json')
_OBJ = {}


def objections():
    """The database, compiled once. Rules whose gate is this sweep's own."""
    if _OBJ:
        return _OBJ
    try:
        db = json.load(open(OBJ_FILE, encoding='utf-8'))
    except (OSError, ValueError) as e:
        sys.stderr.write('objections.json unreadable: %s\n' % e)
        db = {'rules': [], 'guidance': []}
    mine = []
    for r in db.get('rules', []):
        if r.get('gate') != 'objections' or not r.get('re'):
            continue
        mine.append((r, [re.compile(x, re.I | re.M) for x in r['re']]))
    _OBJ['db'] = db
    _OBJ['mine'] = mine
    return _OBJ


# THE NEGATOR GUARD, TAKEN FROM marketing/refuse.js, WHICH LEARNED IT THE HARD
# WAY. Five of its first fourteen findings were lines that were the product
# refusing the thing: the gate read the word and not the sentence. A match is
# discarded when a negator sits in the forty characters before it, which is a
# clause. The same failure mode is recorded against this file's own first cut of
# the naked number check.
NEGATORS = re.compile(
    r"\b(?:no|not|never|nothing|none|without|neither|nor|cannot|refus\w*|"
    r"declin\w*|free of|absent|does not|do not|is not|are not|has no|have no|"
    r"makes no|will not|won't|prints no|says no)\b[^.?!]{0,40}$", re.I)


def objection_hits(text):
    """[(rule, severity, matched)] for one string. Tags stripped first."""
    t = re.sub(r'<[^>]*>', ' ', text).replace('\\n', ' ')
    out = []
    for r, pats in objections()['mine']:
        for pat in pats:
            m = pat.search(t)
            if not m:
                continue
            if NEGATORS.search(t[max(0, m.start() - 40):m.start()]):
                continue
            out.append((r, r.get('severity', 'stop'), m.group(0).strip()))
            break
    return out


def objection_strings(target):
    """(path, line, raw) for every string the objection sweep reads.

    IT READS THE LITERAL AND NOT THE SENTENCE. The swing label ships inside an
    SVG text element, so the sentence walk drops it on the attribute quote and
    would have reported the product clean while the string was on the screen.
    This also reaches the 24 strings inside drills that no surface walk opens.
    """
    out = []
    if os.path.isdir(target):
        for f in sorted(os.listdir(target)):
            out += objection_strings(os.path.join(target, f))
        return out
    if target.endswith('.js'):
        return [(p, l, t) for p, l, t, _ in literals_raw(target)]
    if target.endswith('.html'):
        return text_html(target)
    return out


def scan_objections(target, severities=('stop',)):
    """His objections, over one file or directory."""
    bad = []
    for path, line, t in objection_strings(target):
        for r, sev, hit in objection_hits(t):
            if sev not in severities:
                continue
            bad.append((r['id'], path, line, t,
                        '%s "%s" %s [%s]' % (
                            'FAILS' if sev == 'stop' else 'flagged,',
                            hit, r['why'].split('.')[0].lower() + '.',
                            ', '.join(r['log']))))
    return bad


# AN INVENTED ANSWER IN A FIELD, CO-32. "after I put the kettle on" and "the
# chair by the window" sat in the Ritual builder's two placeholders from the day
# they were written until 5 November, through four rounds of cutting text off
# that page, and no gate ever read them. Two reasons, and this reader answers
# both. objection_hits strips tags before it matches, so a placeholder written
# inside a whole <input ...> literal is deleted before any rule sees it. And the
# Avatar page's two story boxes took theirs from a table, placeholder="'+esc(
# rel?ask.notbe:ask.be)+'", so the literal the sweep reads holds no words at
# all. So the attribute is read raw, and a placeholder built from an expression
# is followed to the table key it names (ask.notbe reads every notbe:'...' in
# the same file). One that cannot be followed, a function parameter, is
# reported as review and named, never passed as clean.
EX_ATTR = re.compile(r'\b(placeholder|value)\s*=\s*(\\?["\'])(.*?)\2', re.S)
EX_DYN = re.compile(r"""placeholder\s*=\s*\\?["']\s*['"]\s*\+\s*([^+]{1,80}?)\s*\+\s*['"]""")
# the shape of an invented answer, read off the corpses: the person speaking in
# the first person (an answer, never a hint, because a hint talks to you); a
# scene with two definite nouns tied by a place word, the chair by the window;
# and the be line's own opening, Someone who. I is matched in its capital only,
# the rest in any case, so My at the start of a line is caught too.
EX_FIRST = re.compile(r"\bI(?:'m|'ve)?\b|(?i:\b(?:my|me|myself|we|our)\b)")
EX_SCENE = re.compile(r'\bthe [a-z]+ (?:by|on|at|in|near|under|beside|next to|before|after) the [a-z]+\b', re.I)
EX_SOMEONE = re.compile(r'^\s*(?:someone|a person|somebody) who\b', re.I)
EX_YOU = re.compile(r'\b(?:you|your)\b', re.I)


def example_fault(text):
    """The part of a field's sample text that makes it an invented answer, or
    None. A hint that talks to the person, "What happened, and where you felt
    it.", names the shape of an answer and is never this, so a line carrying
    you or your is only caught on the first person."""
    t = re.sub(r'\s+', ' ', text.replace('\\n', ' ')).strip()
    if not t or not re.search(r'[A-Za-z]{2}', t):
        return None
    m = EX_FIRST.search(t)
    if m:
        return 'first person, "%s"' % m.group(0)
    if EX_YOU.search(t):
        return None
    m = EX_SCENE.search(t) or EX_SOMEONE.search(t)
    if m:
        return 'a scene, "%s"' % m.group(0).strip()
    return None


def _table_values(s, key):
    """(line, text) for every key:'...' in a source, the values a data fed
    placeholder can carry."""
    out = []
    for m in re.finditer(r'\b%s\s*:\s*(["\'])((?:\\.|(?!\1).)*)\1' % re.escape(key), s):
        out.append((s[:m.start()].count('\n') + 1, m.group(2)))
    return out


def scan_examples(target):
    """[(rule id, path, line, text, note, severity)] over one file or folder."""
    out = []
    if os.path.isdir(target):
        for f in sorted(os.listdir(target)):
            out += scan_examples(os.path.join(target, f))
        return out
    if not target.endswith(('.js', '.html')):
        return out
    try:
        s = open(target, encoding='utf-8').read()
    except OSError:
        return out
    # comments blanked and their newlines kept, so the rationale that quotes a
    # corpse, the comment above the Ritual builder's fields among them, is not
    # read as copy
    s = re.sub(r'/\*.*?\*/', lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    s = re.sub(r'<!--.*?-->', lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)

    def line(i):
        return s[:i].count('\n') + 1
    for m in EX_ATTR.finditer(s):
        body = m.group(3)
        if "'+" in body or '"+' in body or '${' in body:
            continue
        why = example_fault(body)
        if why:
            out.append(('invented-example-copy', target, line(m.start()), body,
                        'FAILS: a %s holds an invented answer, %s.' % (m.group(1), why), 'stop'))
    for m in EX_DYN.finditer(s):
        expr = m.group(1).strip()
        keys = sorted(set(re.findall(r'\.([A-Za-z_]\w*)\b', expr)))
        # an expression that carries its own words, k==='bug'?'What you did,
        # ...':'', is read for them, and that is a follow and not a review
        own = [x[1] for x in re.findall(r"(['\"])((?:\\.|(?!\1).)*)\1", expr)
               if re.search(r'[a-z] [a-z]', x[1])]
        for v in own:
            why = example_fault(v)
            if why:
                out.append(('invented-example-copy', target, line(m.start()), v,
                            'FAILS: a placeholder holds an invented answer, %s.' % why, 'stop'))
        if own:
            continue
        if not keys:
            out.append(('invented-example-copy', target, line(m.start()), expr,
                        'review: this placeholder is built from %s, which the gate cannot '
                        'follow. Read what is passed in.' % expr, 'review'))
            continue
        for k in keys:
            for ln, v in _table_values(s, k):
                why = example_fault(v)
                if why:
                    out.append(('invented-example-copy', target, ln, v,
                                'FAILS: the placeholder at line %d reads this through %s, '
                                'and it is an invented answer, %s.' % (line(m.start()), expr, why),
                                'stop'))
    return out


# built from its codepoint so this file does not itself contain one. The
# ruling is no em dashes anywhere, and a gate that breaks the rule it enforces
# is the tool lying about the thing it watches.
EMDASH = chr(0x2014)

BUCKETS = ('menu', 'label', 'value', 'definition', 'instruction',
           'reading', 'refusal')


def scan(sents):
    """Every hard failure, in one pass. Returns a list of (gate, path, line, text, note)."""
    bad = []
    for path, line, s in sents:
        if EMDASH in s:
            bad.append(('emdash', path, line, s, 'em dash. Ruled out everywhere.'))
        if re.search(r'(?<!\d)108(?!\d)', s):
            bad.append(('108', path, line, s, 'the count stated to users is 112.'))
        m = PREAMBLE.search(s)
        if m:
            bad.append(('preamble', path, line, s,
                        '"%s" announces that a thing is starting. Start it.' % m.group(0)))
        m = SOFT.search(s)
        if m:
            bad.append(('soft', path, line, s,
                        '"%s" is category language. Name the physical fact.' % m.group(0)))
        m = FILLER.search(s)
        if m:
            bad.append(('filler', path, line, s, '"%s" carries nothing.' % m.group(0)))
        if '!' in s and not re.search(r'\w!\w', s):
            bad.append(('bang', path, line, s, 'no exclamation marks.'))
        for m in CAPS.finditer(s):
            if m.group(0) not in CAPS_OK:
                bad.append(('caps', path, line, s,
                            '"%s" in copy. Sentence case in body, title case in headers.'
                            % m.group(0)))
        for m in NAKED_NUM.finditer(s):
            if not UNITS.search(m.group(0)):
                bad.append(('naked number', path, line, s,
                            '"%s" has no unit. A reader cannot say it out loud.'
                            % m.group(0).strip()))
    return bad


def literals_raw(target):
    """Literals WITHOUT the concatenation glue, so the line number is the real
    one and a glue artifact cannot be mistaken for a shipped string."""
    out = []
    if os.path.isdir(target):
        for f in sorted(os.listdir(target)):
            out += literals_raw(os.path.join(target, f))
        return out
    if not target.endswith('.js'):
        return out
    try:
        s = open(target, encoding='utf-8').read()
    except OSError:
        return out
    # comments blanked but their newlines kept, so a reported line number is
    # the real one. Collapsing them to spaces put every finding 50 lines early.
    s = re.sub(r'/\*.*?\*/',
               lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    for start, body in literal_iter(s, target):
        before = s[:start].rstrip()
        # interp is True only when a run time VALUE lands immediately in front
        # of this literal. Preceded by ':' it is a table entry, and preceded by
        # another literal it is the middle of a sentence. The first cut of this
        # checked neither and reported five false findings out of seven: the
        # KBOF denominator table in knowledge.js, which is the correct pattern,
        # and a glued sentence in panels.js. Checked against those known good
        # cases before it was trusted.
        interp = (before.endswith('+')
                  and not before[:-1].rstrip().endswith(("'", '"')))
        out.append((target, s[:start].count('\n') + 1, body, interp))
    return out


def scan_literals(target):
    """Gates that have to read the unrendered literal, not the sentence.

    A template is where the naked number actually lives. The literal is
    " of your allowance" and the digit is interpolated at run time, so the
    sentence gate cannot see it and only this one can.
    """
    bad = []
    for path, line, t, interp in literals_raw(target):
        if not interp:
            continue
        m = TEMPLATE_NUM.match(t)
        if m and not UNITS.search(m.group(1)):
            bad.append(('naked number', path, line, t,
                        'a run time number lands in front of this. '
                        '"N of %s" has no unit, so it cannot be read out loud.'
                        % re.sub(r'<[^>]*>', '', m.group(1)).strip()))
    bad += scan_figures(target)
    bad += scan_objections(target)
    # the field sample reader, CO-32. Only its stops fail a file; a review is
    # printed by --objections, where it is named
    bad += [f[:5] for f in scan_examples(target) if f[5] == 'stop']
    return bad


def glued_files(target):
    """(path, source with literal to literal concatenation closed up).

    A figure and its label are written as two literals joined by a plus, so
    the shape only exists once the glue is closed. The comments are blanked
    with their newlines kept, so a reported line number is the real one."""
    out = []
    if os.path.isdir(target):
        for f in sorted(os.listdir(target)):
            out += glued_files(os.path.join(target, f))
        return out
    if not target.endswith('.js'):
        return out
    try:
        s = open(target, encoding='utf-8').read()
    except OSError:
        return out
    s = re.sub(r'/\*.*?\*/',
               lambda m: '\n' * m.group(0).count('\n'), s, flags=re.S)
    out.append((target, GLUE.sub('', s)))
    return out


def scan_figures(target):
    """V17. A figure's label is one word.

    Two shapes, because a figure ships in two. A label element standing
    immediately in front of an element the sheet sets in the numeric face,
    and a row pair whose second member is a run time value.
    """
    lab, fig = sheet_classes(root())
    lab, fig = set(lab), set(fig)
    bad = []
    for path, src in glued_files(target):
        if lab and fig:
            for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'", src):
                for x in FIGPAIR.finditer(m.group(1)):
                    if not (set(x.group(1).split()) & lab):
                        continue
                    if not (set(x.group(3).split()) & fig):
                        continue
                    why = figure_label_fault(x.group(2))
                    if why:
                        bad.append(('figure label', path,
                                    src[:m.start()].count('\n') + 1,
                                    x.group(2), why))
        for m in ROWPAIR.finditer(src):
            why = figure_label_fault(m.group(1))
            if why:
                bad.append(('figure label', path,
                            src[:m.start()].count('\n') + 1,
                            m.group(1), why))
    return bad


def rates(sents):
    """The soft gates, as a rate per hundred sentences."""
    n = max(1, len(sents))
    L = sorted(words(s) for _, _, s in sents)
    return {
        'n': len(sents),
        'median': statistics.median(L) if L else 0,
        'p90': L[min(len(L) - 1, int(len(L) * .90))] if L else 0,
        'p95': L[min(len(L) - 1, int(len(L) * .95))] if L else 0,
        'over25': 100.0 * sum(1 for x in L if x > 25) / n,
        'anti': 100.0 * sum(1 for _, _, s in sents if ANTI.search(s)) / n,
        'gloss': 100.0 * sum(1 for _, _, s in sents if GLOSS.search(s)) / n,
        'copula': 100.0 * sum(1 for _, _, s in sents if COPULA.match(s)) / n,
        'reassure': 100.0 * sum(1 for _, _, s in sents if REASSURE.search(s)) / n,
        'abstract': 100.0 * sum(1 for _, _, s in sents if ABSTRACT.search(s)) / n,
    }


def baseline(rt):
    allstr = []
    for c in CORPUS:
        allstr += harvest(os.path.join(rt, c))
    return rates(sentences(allstr)), allstr


UNMEASURABLE = """
WHAT THIS DID NOT CHECK. Five things, and they are the five that decide it.

  1  Is it true. Whether the sentence overstates what the instrument measured.
     No regex reads a claim against a reading. Check the value it names exists.
  2  Is it one bucket. %s.
     A string that is two buckets passes every gate above.
  3  Does it land for Angela, Derek and James. Level 5 who wants magic, level 7
     who wants the diagnostic, level 3 who is defended. Read it as each.
  4  Rhythm. Where the sentence breaks. Read it out loud, standing up.
  5  Would a ten year old understand it, with no word explained first. V21.
     The lexicon catches the words that are always abstract. A sentence built
     of short words can still say nothing a person could point at.
     And V22: does one line serve the practitioner and the layman without
     telling them different things, and is the picture beside the figure.
     The bare-weight flag sees a missing node state, in the string it reads.

A green run here means nothing above this line is broken. It does not mean the
line is good.
""" % ', '.join(BUCKETS)


def report(label, r, base, bad, verbose=True):
    print('\n%s' % label)
    print('  sentences %d   median %g   p90 %g   p95 %g   over 25 words %.1f%%'
          % (r['n'], r['median'], r['p90'], r['p95'], r['over25']))
    print('  house      median %g   p90 %g   p95 %g   over 25 words %.1f%%'
          % (base['median'], base['p90'], base['p95'], base['over25']))
    print()
    print('  %-10s %8s %8s' % ('rate', 'here', 'house'))
    for k, name in [('anti', 'antithesis'), ('gloss', 'gloss'),
                    ('copula', 'it-is open'), ('reassure', 'reassurance'),
                    ('abstract', 'abstract')]:
        flag = ''
        if r['n'] >= 12 and r[k] > max(6.0, base[k] * 2.0):
            flag = '   <-- over house'
        print('  %-10s %7.1f%% %7.1f%%%s' % (name, r[k], base[k], flag))
    if bad:
        print('\n  %d hard failure%s' % (len(bad), '' if len(bad) == 1 else 's'))
        for gate, path, line, s, note in bad:
            where = '%s:%s' % (os.path.basename(path), line)
            print('   [%s] %s' % (gate, where))
            print('        %s' % s[:150])
            print('        %s' % note)
    else:
        print('\n  no hard failures')
    return len(bad)


def report_objections(rt):
    """The sweep. His objections, read out of the database, over every user
    facing string in the product.

    Grouped by rule, because a finding without its rule is a finding nobody can
    act on, and the rule is his rather than mine."""
    db = objections()['db']
    rules = db.get('rules', [])
    found = {}
    review = set()
    for c in CORPUS:
        for f in scan_objections(os.path.join(rt, c), ('stop', 'flag')):
            found.setdefault(f[0], []).append(f)
        # CO-32 reads attributes and tables and not literals, so it has its own
        # reader, scan_examples above. A review it cannot follow is printed
        # with the rule and never counted as a stop.
        for f in scan_examples(os.path.join(rt, c)):
            found.setdefault(f[0], []).append(f[:5])
            if f[5] != 'stop':
                review.add((f[1], f[2]))
    print('HIS OBJECTIONS, SWEPT. Database: %s'
          % os.path.relpath(OBJ_FILE, rt))
    print('Log: COPY-OBJECTIONS.md. Corpus: %s' % ', '.join(CORPUS))
    stop = 0
    for r in rules:
        hits = found.get(r['id'], [])
        if r.get('gate') != 'objections':
            print('\n  %-20s %-6s %s' % (r['id'], r['severity'], r['gate']))
            print('      enforced there, not here. From %s' % ', '.join(r['log']))
            continue
        print('\n  %-20s %-6s %d found   from %s'
              % (r['id'], r['severity'], len(hits), ', '.join(r['log'])))
        print('      %s' % r['why'])
        print('      fails: %s' % r['fail'])
        print('      fixed: %s' % r['fix'])
        for _, path, line, t, note in hits:
            print('      %s:%s' % (os.path.relpath(path, rt), line))
            print('          %s' % re.sub(r'\s+', ' ', t)[:120])
            if (path, line) in review:
                print('          %s' % note)
        if r['severity'] == 'stop':
            stop += len([h for h in hits if (h[1], h[2]) not in review])
    nc = not_copy_block([os.path.join(rt, c) for c in CORPUS])
    if nc:
        print('\n' + '\n'.join(nc))
    print('\nNOT GATEABLE, AND NAMED RATHER THAN DROPPED.')
    for g in db.get('guidance', []):
        print('  %-28s %s' % (g['id'], ', '.join(g['log'])))
        print('      %s' % g['not_gateable'])
    n = sum(len(v) for v in found.values())
    print('\n%d finding%s, %d at a severity that stops a build.'
          % (n, '' if n == 1 else 's', stop))
    print(UNMEASURABLE)
    return 1 if stop else 0


def main():
    rt = root()
    os.chdir(rt)
    args = sys.argv[1:]
    # THE BRIEF IS A MODE OF THIS GATE, NOT A THIRD SYSTEM. brief.py imports
    # this file, runs its scan() and his objections over every string it
    # classifies, and adds the layer, the mode and the brief's own rules. It
    # dispatches before the house distribution is measured because it reads
    # its own corpus, and every mode below is untouched.
    if args and args[0] == '--brief':
        import brief
        return brief.main(args[1:])
    base, allstr = baseline(rt)

    if not args or args[0] == '--baseline':
        print('HOUSE DISTRIBUTION, measured off the shipping copy just now.')
        print('Corpus: %s' % ', '.join(CORPUS))
        bad = scan(sentences(allstr))
        for c in CORPUS:
            bad += scan_literals(os.path.join(rt, c))
        report('the product as it stands', base, base, bad)
        nc = not_copy_block([os.path.join(rt, c) for c in CORPUS])
        if nc:
            print('\n' + '\n'.join(nc))
        print(UNMEASURABLE)
        return 1 if bad else 0

    if args[0] == '--objections':
        return report_objections(rt)

    if args[0] == '--line':
        text = ' '.join(args[1:])
        sents = sentences([('<stdin>', 0, text)])
        bad = scan(sents)
        for r, sev, hit in objection_hits(text):
            if sev == 'stop':
                bad.append((r['id'], '<stdin>', 0, text,
                            'his objection. "%s". %s' % (hit, r['why'])))
        return report('the line', rates(sents), base, bad) and 1 or 0

    if args[0] == '--all':
        worst = 0
        for c in CORPUS:
            ss = harvest(os.path.join(rt, c))
            by = {}
            for path, line, t in ss:
                by.setdefault(path, []).append((path, line, t))
            for path, group in sorted(by.items()):
                sents = sentences(group)
                if len(sents) < 12:
                    continue
                bad = scan(sents) + scan_literals(path)
                worst += report(os.path.relpath(path, rt), rates(sents), base, bad, False)
        nc = not_copy_block([os.path.join(rt, c) for c in CORPUS])
        if nc:
            print('\n' + '\n'.join(nc))
        print(UNMEASURABLE)
        return 1 if worst else 0

    # A NAMED FILE THAT WAS NOT READ IS NOT A PASS, 16 October. A path that
    # did not exist, or a file with nothing in it to read, printed "no prose
    # strings found" and exited 0, so tests/engine.js's known bad probe read
    # exit 0 when a second engine run had deleted its file, and any caller
    # that named the wrong file got green. Exit 2 says the input was refused,
    # which is neither a pass (0) nor a finding (1).
    fails = 0
    unread = 0
    for a in args:
        if not os.path.exists(a):
            print('%s: no such file or directory. Nothing was checked, so this is not a pass.' % a)
            unread += 1
            continue
        ss = harvest(a)
        if not ss:
            print('%s: no prose strings found. A named input with nothing to read is refused, not passed.' % a)
            unread += 1
            continue
        sents = sentences(ss)
        fails += report(a, rates(sents), base, scan(sents) + scan_literals(a))
    nc = not_copy_block([a for a in args if os.path.exists(a)])
    if nc:
        print('\n' + '\n'.join(nc))
    print(UNMEASURABLE)
    if unread:
        return 2
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
