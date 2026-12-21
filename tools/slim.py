#!/usr/bin/env python3
"""
THE DELIVERY BUILD.

The owner's browser reported "THE FILE IS SHORT. The end of it never arrived."
with the navigation present and no module having loaded. That is not a defect
in the product: the file is being cut in transit, and three rounds were spent
looking for a fault in code that was fine.

So the shipped file gets smaller. Measured on the build that failed: comments
are 445,164 of 1,267,857 characters, which is 35 per cent of what is being
sent. They are the most valuable thing in the source and they are worth
nothing at all inside a browser.

WHAT THIS IS NOT. It is not a minifier. Nothing is renamed, nothing is
reordered, no expression is rewritten and no whitespace inside a statement is
touched. Every identifier a person could read in a stack trace is the same
identifier. The only thing removed is commentary, which is why the gates can
be run against the result and be expected to pass unchanged.

The JavaScript goes through the TypeScript compiler rather than a regular
expression, because a regular expression cannot tell a comment from the same
characters inside a string or a regex literal, and this file contains both.
CSS and HTML comments are removed with a scanner that tracks string state for
the same reason.

    python3 tools/slim.py source.html atuned-slim.html
"""
import io,os,re,shutil,subprocess,sys,tempfile

def strip_css(css):
    """CSS comments, respecting strings and url() payloads."""
    out=[];i=0;n=len(css);q=None
    while i<n:
        c=css[i]
        if q:
            out.append(c)
            if c=='\\' and i+1<n: out.append(css[i+1]); i+=2; continue
            if c==q: q=None
            i+=1; continue
        if c in '"\'': q=c; out.append(c); i+=1; continue
        if c=='/' and i+1<n and css[i+1]=='*':
            j=css.find('*/',i+2)
            if j<0: break
            i=j+2; continue
        out.append(c); i+=1
    return ''.join(out)

def strip_html_comments(h):
    """<!-- --> only, and only outside script and style, which are handled
    by their own strippers."""
    out=[];i=0;n=len(h)
    while i<n:
        if h.startswith('<!--',i):
            j=h.find('-->',i+4)
            if j<0: break
            i=j+3; continue
        if h.startswith('<style',i):
            j=h.find('</style>',i)
            if j<0: j=n
            out.append(h[i:j]); i=j; continue
        out.append(h[i]); i+=1
    return ''.join(out)

def strip_js(js):
    """Through the TypeScript compiler, which actually parses."""
    d=tempfile.mkdtemp()
    try:
        src=os.path.join(d,'m.js')
        io.open(src,'w',encoding='utf-8').write(js)
        r=subprocess.run(['npx','--no-install','tsc','--allowJs','--removeComments',
                          '--target','esnext','--outDir',os.path.join(d,'o'),src],
                         capture_output=True,text=True)
        out=os.path.join(d,'o','m.js')
        if not os.path.exists(out):
            sys.stderr.write('tsc produced nothing\n'+r.stdout+r.stderr); sys.exit(1)
        return io.open(out,encoding='utf-8').read()
    finally:
        shutil.rmtree(d,ignore_errors=True)

# THE INDENTATION GOES, AND EVERY LINE STAYS. 6 December, on the owner's
# ruling that the packed download sit under 2,000,000 bytes. The header above
# says no whitespace inside a statement is touched, and that still holds: the
# objection to squeezing whitespace was that a regular expression cannot tell
# code from the inside of a string, and that a joined line breaks automatic
# semicolon insertion and every line number a stack trace reports. Leading
# indentation is neither, once the parser decides where it is. tsc reprints
# with four spaces a level, so this was 675,124 bytes of the slim build and
# about 56 KB of its gzip.
#
# Every newline is kept, so ASI sees exactly the same line breaks and a line
# number reported against the shipped file names the same statement it named
# before the strip. (Not the line in source.html: tsc reprints, and
# blank_runs below folds blank runs, so that was already not true.)
#
# A line that begins inside a template literal, a string continued with a
# backslash, or any other literal keeps its indentation, because there it is
# content: a template that builds markup or a sentence would change. The
# TypeScript parser marks those spans; nothing here guesses at them. Then the
# result is parsed again and its syntax tree, node kind by node kind with
# every literal's value, is compared with the tree before, and the build
# stops on any difference. HTML and CSS are left alone: they carried 3,632
# bytes of indentation, not worth a second scanner that would also have to
# know about <pre>.
DEDENT_JS = r"""
const ts=require('typescript'), fs=require('fs');
const src=fs.readFileSync(0,'utf8');
const K=ts.SyntaxKind, LIT=new Set([K.StringLiteral,K.NoSubstitutionTemplateLiteral,
 K.TemplateHead,K.TemplateMiddle,K.TemplateTail,K.RegularExpressionLiteral]);
const parse=t=>{ const sf=ts.createSourceFile('m.js',t,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
 if(sf.parseDiagnostics.length){ process.stderr.write('dedent: the script does not parse: '
  +sf.parseDiagnostics[0].messageText+'\n'); process.exit(1); } return sf; };
const shape=sf=>{ const out=[]; (function w(n){ out.push(LIT.has(n.kind)?n.kind+':'+n.text:n.kind);
 ts.forEachChild(n,w); })(sf); return out; };
const sf=parse(src), spans=[];
(function w(n){ if(LIT.has(n.kind))spans.push([n.getStart(sf),n.end]); ts.forEachChild(n,w); })(sf);
spans.sort((a,b)=>a[0]-b[0]);
let out='', k=0, pos=0;
while(pos<src.length){
 let nl=src.indexOf('\n',pos); if(nl<0)nl=src.length-1;
 /* the line starting at pos opens inside a literal when a span begins before it and ends after */
 while(k<spans.length&&spans[k][1]<=pos)k++;
 let inside=false;
 for(let j=k;j<spans.length&&spans[j][0]<pos;j++) if(spans[j][1]>pos){inside=true;break;}
 let a=pos; if(!inside) while(a<=nl&&(src[a]===' '||src[a]==='\t'))a++;
 out+=src.slice(a,nl+1); pos=nl+1;
}
const before=shape(sf), after=shape(parse(out));
if(before.length!==after.length||before.some((x,j)=>x!==after[j])){
 const j=before.findIndex((x,j)=>x!==after[j]);
 process.stderr.write('dedent: the syntax tree changed at node '+j+', '+before[j]+' became '+after[j]+'\n');
 process.exit(1); }
if(src.split('\n').length!==out.split('\n').length){
 process.stderr.write('dedent: the line count changed\n'); process.exit(1); }
process.stdout.write(out);
"""

def dedent_js(js):
    """leading indentation off every line that does not open inside a literal,
    proved by comparing syntax trees, every newline kept"""
    env=dict(os.environ)
    root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','node_modules')
    env['NODE_PATH']=os.pathsep.join([p for p in [root,env.get('NODE_PATH','')] if p])
    r=subprocess.run(['node','-e',DEDENT_JS],input=js,capture_output=True,text=True,env=env)
    if r.returncode!=0:
        sys.stderr.write(r.stderr or 'dedent failed\n'); sys.exit(1)
    return r.stdout

def blank_runs(s):
    """collapse runs of blank lines left behind, and trailing spaces. Nothing
    inside a line is touched, so no statement can change meaning."""
    s=re.sub(r'[ \t]+\n','\n',s)
    return re.sub(r'\n{3,}','\n\n',s)

def main():
    src=sys.argv[1] if len(sys.argv)>1 else 'source.html'
    dst=sys.argv[2] if len(sys.argv)>2 else 'atuned-slim.html'
    s=io.open(src,encoding='utf-8').read()
    before=len(s.encode('utf-8'))

    # every script block, in order, handled by the JS stripper
    parts=[];last=0
    for m in re.finditer(r'<script>(.*?)</script>',s,re.S):
        parts.append(('html',s[last:m.start()]))
        parts.append(('js',m.group(1)))
        last=m.end()
    parts.append(('html',s[last:]))

    out=[]
    for kind,txt in parts:
        if kind=='js':
            out.append('<script>'+dedent_js(blank_runs(strip_js(txt)))+'</script>')
        else:
            # style blocks inside this stretch
            def css_sub(m): return '<style'+m.group(1)+'>'+strip_css(m.group(2))+'</style>'
            txt=re.sub(r'<style([^>]*)>(.*?)</style>',css_sub,txt,flags=re.S)
            out.append(blank_runs(strip_html_comments(txt)))
    r=''.join(out)

    # THE LENGTH STAMP IS NOW WRONG AND HAS TO BE RE-SOLVED, because the whole
    # point of it is that a browser can tell a short file from a stopped one.
    # Fixed width again, so writing it cannot change it.
    m=re.search(r'data-len="(\d{9})"',r)
    if not m:
        sys.stderr.write('the end of file marker did not survive\n'); sys.exit(1)
    r=r[:m.start(1)]+'%09d'%0+r[m.end(1):]
    r=re.sub(r'data-len="\d{9}"','data-len="%09d"'%len(r.encode('utf-8')),r,count=1)

    io.open(dst,'w',encoding='utf-8').write(r)
    after=len(r.encode('utf-8'))
    print('%s  %s bytes  from %s  %.1f%% smaller'
          %(dst,format(after,','),format(before,','),100.0*(before-after)/before))
    # the stamp has to be true or the guard lies about a short file
    chk=io.open(dst,encoding='utf-8').read()
    said=int(re.search(r'data-len="(\d{9})"',chk).group(1))
    if said!=after:
        sys.stderr.write('length stamp %d does not match the file %d\n'%(said,after)); sys.exit(1)
    print('length stamp is exact')

if __name__=='__main__':
    main()
