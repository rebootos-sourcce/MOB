#!/usr/bin/env python3
"""
THE DARK TWIN OF SNOW, 25 December. Every colour a token, with two values.

The owner's order, 18 December (WHATS-RUNNING.md): two looks, Snow and a dark
twin of it. A twin is the same design in dark values: same components, same
spacing, same hierarchy. So Snow's rules are the twin's rules. The body wears
both classes, `snow` for the design and `snowdark` for the values, and not one
length is written twice.

What stood in the way was the literals. The sheet and the modules that carry
their own CSS write the comps' colours out by hand, several hundred times, and
a literal reads in one look only. This runs on the joined build, before it is
stamped, and turns each one into a token named for its job with its Snow value
as the fallback:

    color:#1B1714        becomes  color:var(--tw-ink,#1B1714)
    background:#EEF1F2   becomes  background:var(--tw-plate-eef1f2,#EEF1F2)

Snow defines no --tw- token, so Snow computes exactly what it did. The twin
defines them all, in the block this writes at DARK_TWIN_TOKENS in
shell/dark.html. The rewrite is in place, so no rule changes its order or its
weight and nothing can win over a rule it lost to before.

It runs here and not once over the source, because a colour typed into any
module tomorrow gets its dark value on the next build without anybody
remembering to write one.

WHAT IS LEFT ALONE. The dark rooms (the Field, the Body, the Compass, the
stages) are dark in Snow already and are the same room in the twin, so their
grounds and their light inks are not in the tables below. Canvas paint is
script and not CSS, and the shape of the patterns here cannot reach it.

    python3 tools/darktwin.py source.html [--list]
"""
import colorsys,io,re,sys

# ---------- the twin's named values ----------
INK='#ECEEEE'; MID='#C3C9CC'; DIM='#A3ABAF'; ACC='#7EB8D4'
TOK={'ink':INK,'mid':MID,'dim':DIM,'acc':ACC,
     'ink-fill':'#E3E7E8',   # the strongest thing on a page: ink on paper, light on slate
     'on-ink':'#14191B',     # and what is written on it
     'acc-fill':'#397B9F',   # an accent block under white words, 4.5 to 1
     'ground':'#101416',     # the page
     'raise':'#2A3438',      # white card on a plate: the nearest thing to the eye
     'lens':'#07090B',
     'bad':'#E58E88','good':'#68CBA4','gold':'#CDB76E'}
TEXT={}
for k,v in {'ink':'1B1714 16181D 14151C 343434 1F2326 2A2522',
            'mid':'3C4750 57504A 4E4C48 4D453E 4A433E 3C5361 5C5752 5B6573 4A4843',
            'dim':'6F675F 6B6760 62727C 7C756D 8A827A 8A827B 8F8881 6C8290 6E7B86 A49B92 A39B93 A79F98 6E6B65 8B949B',
            'acc':'2F6E92 2F6F8F','bad':'A8413C A8332F D14743 8F2A24','good':'1F7A55 1F8560 125C40',
            'gold':'8A7440 7E6C29 6E5F10'}.items():
    for h in v.split(): TEXT[h]=k
INKS={h for h,k in TEXT.items() if k in('ink','mid','dim')}
INKFILL={'1B1714','2A2522','16181D'}
# selectors whose white is the page itself and not a card standing on it
GROUND=re.compile(r"(^|[\s,>'])(html|#lpanel|#stage|\.stage|#story|\.top|\.kbx-card|#quickpg\.iq|#stjr|body\.tab-quick \.stage)\s*(,|$)|:has\(body\.snow\)")
# white words that sit on a colour, a photograph or a dark room, not on ink
KEEPWHITE=re.compile(r'\.rootb|\.j3-chip\.lt|\.j3-fc\.lt|\.ip-sh|\.tip\b|\.fb-v\b|\.r9-cc|\.r9-tile|\.r9-date|\.r9-dd|\.r9-bk|\.kbx-vb|#strel \.r11-sd|\.cp\b|\.st-pl|#sumhello|\.sum-hello')
# rules that belong to the dark rooms or to a lens that is dark on every look
# Source AI's round mark: a small dark lens with light drawn in it, on every look
# and the films, which are a dark screen with a light glyph
LENS=re.compile(r'#sumhello|\.sum-hello|\.kbx-vtile|\.kbx-vd\b')
ROOM=re.compile(r'\.r9-(?:tile|tnm|tsub|trk|seg|bk)\b|\.fb-lt|\.nojs|\.ft-|\.chp')

HEX=r'#(?:[0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})(?![0-9A-Fa-f\w])'
COL=re.compile(HEX+r'|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)')
PROP=r'--ic|--k|background(?:-color|-image)?|color|fill|stroke|caret-color|border(?:-(?:top|right|bottom|left))?(?:-color)?|border-image|outline(?:-color)?|box-shadow|text-decoration(?:-color)?|scrollbar-color'
JOIN=r"""'\s*\+\s*[\w.$]+(?:\([^()'"]*\))?\s*\+\s*'"""
DECL=re.compile(r'(?<![\w$.-])('+PROP+r')(\s*:\s*)((?:[^;{}\'"<>]|'+JOIN+r')*)')
ATTR=re.compile(r'(\b(fill|stroke|stop-color)=\\?["\'])('+COL.pattern+r')(\\?["\'])')
used={}

def six(h):
    h=h.lstrip('#'); h=''.join(c*2 for c in h) if len(h)==3 else h
    return h.upper()
def parse(c):
    if c[0]=='#':
        h=six(c); return tuple(int(h[i:i+2],16) for i in (0,2,4))+(1.0,)
    n=[float(x) for x in re.findall(r'[\d.]+',c)]
    return (int(n[0]),int(n[1]),int(n[2]),n[3] if len(n)>3 else 1.0)
def tohex(r,g,b): return '#%02X%02X%02X'%tuple(max(0,min(255,round(x*255))) for x in (r,g,b))
def tok(name,val,lit):
    used[name]=val; return 'var(--tw-%s,%s)'%(name,lit)
def sem(name,lit): return tok(name,TOK[name],lit)
def plate(r,g,b):
    """a pale ground, moved to the dark end with its order kept: what stood
    nearer the eye than the plate still does, what was pressed into it is a
    step lighter, the way a pressed thing reads on a dark ground."""
    h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255)
    chroma=max(r,g,b)-min(r,g,b)
    d=.12+(l-.941)/.059*.07 if l>.941 else .12+(.941-l)*.72
    if chroma>=26 or (chroma>=9 and not(b>=g>=r) and not(r>=g>=b and r-b<=12)):
        return tohex(*colorsys.hls_to_rgb(h,max(d,.165),.22))
    return tohex(*colorsys.hls_to_rgb(200/360,d,.145))
def a(x): return ('%.3f'%min(1,x)).rstrip('0').rstrip('.')
def key(r,g,b): return '%02x%02x%02x'%(r,g,b)

def bg(c,sel):
    r,g,b,al=parse(c); h='%02X%02X%02X'%(r,g,b)
    if al<1:
        if max(r,g,b)<=60 and r>=g>=b and r>0 and al<=.3: return tok('wash-%d'%round(al*100),'rgba(228,236,241,%s)'%a(al),c)
        if min(r,g,b)>=236 and al>=.45: return tok('veil-%s-%d'%(key(r,g,b),round(al*100)),'rgba(26,32,35,%s)'%a(al),c)
        return None
    if h in INKFILL and LENS.search(sel): return sem('lens',c)
    if h in INKFILL: return sem('ink-fill',c)
    if h=='2F6E92': return sem('acc-fill',c)
    if h=='FFFFFF': return sem('ground' if GROUND.search(sel) else 'raise',c)
    if min(r,g,b)>=0xA8 and max(r,g,b)-min(r,g,b)<=48:
        return tok('plate-'+h.lower(),plate(r,g,b),c)
    return None
def line(c,sel):
    r,g,b,al=parse(c); h='%02X%02X%02X'%(r,g,b)
    if al<1:
        if max(r,g,b)<=60 and max(r,g,b)>0: return tok('hair-%d'%round(al*100),'rgba(228,236,241,%s)'%a(al),c)
        return None
    if h in TEXT: return sem(TEXT[h],c)
    if h=='FFFFFF': return sem('raise',c)
    if min(r,g,b)>=0x8F and max(r,g,b)-min(r,g,b)<=70:
        hh,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255); ch=max(r,g,b)-min(r,g,b)
        v=tohex(*colorsys.hls_to_rgb(hh if ch>=26 else 200/360,.165+(.94-l)*.75,.24 if ch>=26 else .12))
        return tok('line-'+h.lower(),v,c)
    return None
def text(c,sel):
    r,g,b,al=parse(c); h='%02X%02X%02X'%(r,g,b)
    if al<1:
        if max(r,g,b)<=60 and max(r,g,b)>0: return tok('ink-%d'%round(al*100),'rgba(236,238,238,%s)'%a(al*1.1),c)
        return None
    if h in TEXT: return sem(TEXT[h],c)
    if h=='FFFFFF' and not KEEPWHITE.search(sel): return sem('on-ink',c)
    # a deep colour nobody has listed yet: a grey goes to the ink of its own
    # depth, and a hue is lifted the way a drawn mark is. A near black nobody
    # has listed is a word on a coloured block, and stays with its block
    l=(max(r,g,b)+min(r,g,b))/510
    if .17<=l<.46:
        if max(r,g,b)-min(r,g,b)<=26: return sem('mid' if l<.36 else 'dim',c)
        return drawn(c)
    return None
art={}
def drawn(c):
    """the two-tone marks, whose paths each carry a fill. Deep on paper, so they
    are lifted here with their hue and their order kept: the deeper tone stays
    the deeper one. Drawn on the lit pill of the menu they are on the same blue
    in both looks, so there they take their own colours back (main, below)."""
    r,g,b,al=parse(c)
    if al<1 or max(r,g,b)-min(r,g,b)<26: return None
    h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255)
    if l>.72: return None
    name='art-'+key(r,g,b); art[name]=c
    v=.64+(l-.2)*.24; q=min(s,.62)
    return tok(name,tohex(*colorsys.hls_to_rgb(h,v,q)),c)
def shadow(val,sel):
    out=[]
    for part in re.split(r',(?![^(]*\))',val):
        nums=re.findall(r'(?<![\w#.])-?[\d.]+(?:px)?(?![\w.%])',COL.sub('',part))
        ring=len(nums)<3 or float(nums[2].replace('px',''))==0
        def f(m):
            c=m.group(0); r,g,b,al=parse(c)
            if ring: return line(c,sel) or c
            if al<1 and max(r,g,b)<=90 and max(r,g,b)>0: return tok('drop-%s-%d'%(key(r,g,b),round(al*100)),'rgba(0,0,0,%s)'%a(al*1.8),c)
            if al<1 and min(r,g,b)>=236 and al>.3: return tok('lit-%d'%round(al*100),'rgba(255,255,255,%s)'%a(al*.08),c)
            if al==1 and min(r,g,b)>=0xA8: return tok('glow-'+key(r,g,b),plate(r,g,b),c)
            return c
        out.append(COL.sub(f,part))
    return ','.join(out)

left={}
def rewrite(t):
    def selof(i):
        o=t.rfind('{',0,i); c=t.rfind('}',0,i)
        if o<0 or o<c: return ''
        st=max(t.rfind('}',0,o),t.rfind('{',0,o),t.rfind("\n'",0,o)); return ' '.join(t[max(st+1,o-900):o].split())
    def d(m):
        p,sep,v=m.group(1),m.group(2),m.group(3)
        if '#' not in v and 'rgb' not in v: return m.group(0)
        sel=selof(m.start())
        if ROOM.search(sel): return m.group(0)
        if p=='box-shadow': return p+sep+shadow(v,sel)
        if p.startswith('--'): return p+sep+COL.sub(lambda c:drawn(c.group(0)) or text(c.group(0),sel) or c.group(0),v)
        fn=bg if p.startswith('background') else line if re.match('border|outline|scroll',p) else text
        def one(c):
            r=fn(c.group(0),sel)
            if r is None: left.setdefault((fn.__name__,c.group(0).upper()),[]).append(sel[-70:])
            return r or c.group(0)
        # a fallback inside a var() that is already there is somebody's token
        return p+sep+COL.sub(one,v)
    t=DECL.sub(d,t)
    def at(m):
        c=m.group(3); h=six(c) if c[0]=='#' else ''
        if h=='FFFFFF': return m.group(0)
        r=text(c,'') if h in INKS else drawn(c) or text(c,'')
        return m.group(1)+r+m.group(4) if r else m.group(0)
    return ATTR.sub(at,t)

def main():
    p=sys.argv[1]; s=io.open(p,encoding='utf-8').read()
    if 'DARK_TWIN_TOKENS' not in s: print('the dark twin has no block to write its tokens in, shell/dark.html'); sys.exit(1)
    # comments are the record and are left as written; the font is not CSS colour
    out=[]
    for i,part in enumerate(re.split(r'(/\*.*?\*/|url\(data:[^)]*\))',s,flags=re.S)):
        out.append(part if i%2 else rewrite(part))
    s=''.join(out)
    block='body.snowdark{'+''.join('--tw-%s:%s;'%(k,used[k]) for k in sorted(used))+'}'\
      +'body.snowdark .top [aria-pressed="true"]{'+''.join('--tw-%s:%s;'%(k,art[k]) for k in sorted(art))+'}'
    s=s.replace('/*DARK_TWIN_TOKENS*/',block)
    if '--list' in sys.argv:
        for k,v in sorted(left.items(),key=lambda x:-len(x[1])): print(len(v),*k,' ~ '.join(sorted(set(v))[:3])[:200])
    else: io.open(p,'w',encoding='utf-8').write(s)
    print('dark twin: %d tokens, %d uses'%(len(used),s.count('var(--tw-')))
main()
