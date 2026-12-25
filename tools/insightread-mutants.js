#!/usr/bin/env node
/* ============================================================
   THE INSIGHT READING AGAINST ITS OWN MUTANTS. 18 November.

   node tools/insightread-mutants.js     (run from the repo root, after the engine build)

   tests/insightread.js is only worth its green if each of its groups goes red
   when the thing it guards is broken. This breaks engine.js one way at a time
   (a copy, in the temp directory, never the file), runs the test against the
   copy with ENGINE=copy, and names the group that noticed. A mutant that no
   group notices, or that only an unrelated group notices, exits non zero.
   tests/insightrail.js carries its own mutants for the browser half
   (MUTANTS=1 node tests/insightrail.js).
   ============================================================ */
const fs=require('fs'), cp=require('child_process'), path=require('path');
const ROOT=path.resolve(__dirname,'..'), E=fs.readFileSync(ROOT+'/engine.js','utf8');
const M=[
 ['segment-with-no-src',"src:(src instanceof Array)?src:[src],kind:kind||'model'","src:[],kind:kind||'model'",'IN1'],
 ['src-that-does-not-resolve',"MASKS:MASKS,SI:SI,APC:APC,HARM:HARM,VERP:VERP,MIRROR:MIRROR,TIER_BY:TIER_BY,r:r,","MASKS:MASKS,SI:SI,APC:APC,HARM:HARM,VERP:VERP,MIRROR:MIRROR,TIER_BY:TIER_BY,",'IN1'],
 ['climb-read-off-another-record',"if(g&&rec&&typeof insightTraceScope==='function'){","if(g&&typeof insightTraceScope==='function'){rec=rec||(g.nodes||[]).filter(function(n){return n.type==='character';}).map(function(n){return n.id;})[0]||'x';",'IN17'],
 ['climb-cut-at-the-mask',"var INS_UPPER=['mask','arch','dom','character'];","var INS_UPPER=['mask'];",'IN17'],
 ['decimal-in-a-figure',"return x.nm+' '+fmtPct(x.kind,x.v);}).join(', ')+'.',","return x.nm+' '+(+x.v).toFixed(1)+'%';}).join(', ')+'.',",'IN1'],
 ['banned-word-in-an-offer',"'offer'),1));\n else if(rel.why!=='over')","'offer'),1),insClause(insSeg('You should start now.',['model:x'],'offer'),0));\n else if(rel.why!=='over')",'IN1'],
 ['safety-line-behind-an-offer',"function insP3Pattern(o,r,rel,safe,ev){\n if(safe)return insSafeP3(o);","function insP3Pattern(o,r,rel,safe,ev){\n",'IN3'],
 ['overshot-offered-a-release',"if(p.over){base.why='over';return base;}","",'IN4'],
 /* named IN11 since 6 December: address 8 carries Anger from 29 November, so
    IN4's Entitlement fixture reads the same with or without the feeling
    filter, and the check that tells them apart is IN11's quiet address.
    Measured on the build before R03 too: caught there, and only there. */
 ['entitlement-offered-a-release',"list=list.filter(function(n){return n.cf&&n.sq>=1;});","list=list.filter(function(n){return n.sq>=1;});",'IN11'],
 ['same-input-different-output',"return (b.x.w-a.x.w)||(a.j-b.j);","return (b.x.w-a.x.w)||(Math.random()-.5);",'IN1'],
 ['reading-changes-the-record',"function insightRead(sel,r,g,o){","function insightRead(sel,r,g,o){S.charge.Fear=(S.charge.Fear||0)+1;",'IN1'],
 ['ceilings-lifted',"var INS_MAX=[70,70,70,70,90];","var INS_MAX=[700,700,700,700,900];",'IN0'],
 ['gap-blames-the-person',":insSeg('No entry in your journal is linked to it yet. The reading did not pick one up.',['gap:stories']",":insSeg('You did not write about it.',['gap:stories']",'IN6'],
 ['edges-counted-as-entries',"seen[e.key]=1;});});\n return {any:any,n:Object.keys(seen).length};}","seen[e.key+'@'+i]=1;});});\n return {any:any,n:Object.keys(seen).length};}",'IN6'],
 ['place-with-two-prepositions',"insSeg('The map points it '+insAtPlace(c.addr)+',","insSeg('The map points it at the '+c.addr.toLowerCase()+',",'IN7'],
 ['anchor-read-as-null-nerve',"if(n&&n.n)return 'at the '+String(n.n).toLowerCase();","return 'at the '+String(n&&n.n).toLowerCase();",'IN7'],
 ['quote-not-in-its-sentence',"return insSeg(lead+'“'+q+'”'+(tail||''),src,'book',{q:q,place:!!place});","return insSeg(lead+'“'+q+'x”'+(tail||''),src,'book',{q:q,place:!!place});",'IN1'],
 ['address-listed-twice',"else if(!sn[x.i]){sn[x.i]=1;a.push(x);}})(o);return a;}","else {sn[x.i]=1;a.push(x);}})(o);return a;}",'IN0'],
 ['blank-record-reads',"if(r.unread)return {ok:false,why:'unread'};","",'IN2'],
 ['registers-out-of-order',"var order=insLayered(sel)?INS_LAYER.slice():o.safe?[2,0,1,3,4]:[0,1,2,3,4];","var order=insLayered(sel)?[0,1,2,4,3]:o.safe?[2,0,1,3,4]:[0,1,2,3,4];",'IN5'],
 ['safety-line-behind-a-dot',"var order=insLayered(sel)?INS_LAYER.slice():o.safe?[2,0,1,3,4]:[0,1,2,3,4];","var order=insLayered(sel)&&!o.safe?INS_LAYER.slice():[0,1,2,3,4];",'IN3'],
 ['law-back-to-the-filler',"var K={arch:insParasArch,mask:insParasMask,law:insParasLaw,","var K={arch:insParasArch,mask:insParasMask,law:insParasOther,",'IN8'],
 ['seat-back-to-the-filler',"seat:insParasSeat,gates:insParasGates,","seat:insParasOther,gates:insParasGates,",'IN8'],
 ['gates-said-as-a-plural',"var INS_ONE={gates:'Law of Action',","var INS_ONE={",'IN8'],
 ['six-kinds-back-to-the-filler',":sel.kind==='core'?insParasCore(r):",":sel.kind==='core'?insParasOther(sel,o):",'IN8'],
 ['unread-law-prints-the-seed',"cl1.push(insClause(read?insSeg('On your answers it is '","cl1.push(insClause(true?insSeg('On your answers it is '",'IN8'],
 /* 6 December, the owner's executive handshake R03: the figure placement,
    the shared scope and the person's own words, each broken one way */
 ['percent-back-in-prose'," var axis=insClause(insSeg(ax,['CHILD.'+c.nm+'.opp'],'model'),0);"," var axis=insClause(insSeg(ax+' It sits at '+fmtPct('charge',S.charge[c.nm]||0)+'.',['CHILD.'+c.nm+'.opp'],'model',{fig:[insFig('charge',S.charge[c.nm]||0)]}),0);",'IN1'],
 ['figure-left-out-of-mechanic',"var cl=[], tech=[{nm:insBase(o),kind:'chain',v:o.w,","var cl=[], tech=[{nm:insBase(o),kind:'chain',v:0,",'IN1'],
 ['top-three-in-the-mechanic',"var parts=insPartsOf(o);\n  if(parts.length){built=true;","var parts=insPartsOf(o).slice(0,3);\n  if(parts.length){built=true;",'IN12'],
 ['top-three-at-an-address',"var sabs=insSabsAt(r,n.i);\n if(sabs.length){cl.push","var sabs=insSabsAt(r,n.i).slice(0,3);\n if(sabs.length){cl.push",'IN12'],
 ['scope-walks-sideways',"   (index.get(a)||[]).forEach(function(b){\n    edges.push(reverse?{parent:b,child:a}:{parent:a,child:b});","   Array.from(index.get(a)||[]).concat(reverse?Array.from(down.get(a)||[]):[]).forEach(function(b){\n    edges.push(reverse?{parent:b,child:a}:{parent:a,child:b});",'IN12'],
 ['evidence-from-another-record',"if(!ev||!ev.by||!rec||ev.rec!==rec)return [];","if(!ev||!ev.by)return [];",'IN13'],
 ['the-persons-words-spoken',"speak:!(/%/.test(text)||x.place||x.tech||x.hush)","speak:!(/%/.test(text)||x.place||x.tech)",'IN13'],
 ['a-word-said-with-a-no',"if(!m||m.neg||m.other","if(!m||m.other",'IN13'],
 ['a-word-from-another-point',"if(!m||m.neg||m.other||m.coh||m.question||m.guess||m.bn!==x.band||(m.fet&&m.fet!==x.fet))return;","if(!m||m.neg||m.other||m.coh||m.question||m.guess)return;",'IN13'],
 ['a-yes-kept-after-not-me',"if(typeof a!=='number'||!BY[a]||declined[B2K[BY[a].b]])return;\n   (at[a]","if(typeof a!=='number'||!BY[a])return;\n   (at[a]",'IN13'],
 ['the-lead-says-no-why',"if(built)cl.push(insClause(insSeg(o.kind==='sab'","if(false)cl.push(insClause(insSeg(o.kind==='sab'",'IN14'],
 ['a-missing-card-left-blank',"F=!sn&&cf?INS_FEEL[cf]:null;","F=null;",'IN15'],
 ['a-root-on-the-first-layer',"var INS_KNOW='You may know this one. ';","var INS_KNOW='You may know this one. What is running now is Weaver through Explorer. ';",'IN18'],
];
const tmp=require('os').tmpdir(); let missed=0;
for(const [id,a,b,grp] of M){ if(process.env.ONLY&&process.env.ONLY.split(',').indexOf(id)<0)continue;
 const n=E.split(a).length-1; if(n!==1){console.log('  MUTANT '+id+': the text to break appears '+n+' times, not once'); missed++; continue;}
 const f=path.join(tmp,'insightread-mutant-'+id+'.js'); fs.writeFileSync(f,E.replace(a,()=>b));
 const r=cp.spawnSync('node',['tests/insightread.js'],{cwd:ROOT,env:Object.assign({},process.env,{ENGINE:f}),encoding:'utf8',maxBuffer:1<<26});
 try{fs.unlinkSync(f);}catch(e){}
 const out=(r.stdout||'')+(r.stderr||'').split('\n').slice(0,3).join('\n'); const lines=out.split('\n'); let cur='', first=null, tot=0;
 for(const l of lines){ const m=/^(IN\d+) /.exec(l); if(m)cur=m[1]; if(/^  FAIL /.test(l)){tot++; if(!first)first=cur+' '+l.trim().slice(5,110);} }
 const caught=tot>0&&(r.status!==0);
 const hit=caught&&lines.some((l,i)=>{ return false; });
 const groups=[]; let c2=''; for(const l of lines){const m=/^(IN\d+) /.exec(l); if(m)c2=m[1]; if(/^  FAIL /.test(l)&&groups.indexOf(c2)<0)groups.push(c2);}
 const ok=caught&&groups.indexOf(grp)>=0;
 console.log((ok?'  CAUGHT ':(caught?'  CAUGHT-ELSEWHERE ':'  MISSED '))+id.padEnd(32)+' by '+groups.join(',')+'  '+(first||'nothing').slice(0,100));
 if(!ok)missed++;}
console.log('\n  '+M.length+' mutants, '+missed+' not caught by the group named');
process.exit(missed?1:0);
