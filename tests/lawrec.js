/* The law records gate, engine/data/lawrec.js and engine/lawrec.js.
   Run from tests/engine.js, which hands it its own ok() and group printer.

   WHAT IT HOLDS, 6 December. The owner's 27 November plan for the wisdom
   school: a record for each law, cited, then the records wired into the
   graph. So this gate holds four things. Every law has one record and the
   record is what tools/law-records.js reads off the book and canon.json, and
   no law cites Chapter 19 again. What a person's stories say about a law is
   read on the read and a held entry is not read. A law reaches the graph
   only by an existing table, one associated_with edge each, and the canon
   join lands canon.json's law rows on it. And no door lets one in.

   NO COUNT IS TYPED HERE. Every number is read off HARM, LAWREC or the run.
   Checked against a known bad case first where one exists: the old citation
   is put back on a copy and the citation check must fail on it. */
const path=require('path'), cp=require('child_process');
const ROOT=path.resolve(__dirname,'..');
const J=x=>JSON.stringify(x);

module.exports=function(E,ok,g){
 const T=E;
 g('LR1 · one record per law, and the citation is the book\'s');
 ok(E.LAWREC.length===E.HARM.length&&E.HARM.every(h=>E.LAWREC.filter(r=>r.c===h.c).length===1),
  'every law in HARM has exactly one record, and no record names a law HARM does not hold');
 const CH=/^(Chapter (07|08|09|10|11))?$/;
 const cites=rows=>rows.every(h=>CH.test(h.ch));
 ok(cites(E.HARM),'every law cites Chapter 07 to 11 of the book or nothing, '+E.HARM.filter(h=>!CH.test(h.ch)).map(h=>h.c+' '+h.ch).slice(0,3).join(', '));
 /* known bad: the citation every row carried until today must fail the check */
 ok(!cites(E.HARM.map(h=>Object.assign({},h,{ch:'Chapter 19'}))),'known bad: a law citing Chapter 19, The Freedom Definition, fails the citation check');
 ok(E.HARM.every(h=>h.ch===(E.LAWREC.find(r=>r.c===h.c)||{}).ch),'HARM\'s ch is the record\'s, row for row');
 ok(E.LAWREC.every(r=>(r.bn===null)===(r.ch==='')),'a law the book numbers is cited, and a law it does not is cited to nothing');
 const run=cp.spawnSync(process.execPath,[path.join(ROOT,'tools','law-records.js'),'check'],{cwd:ROOT,encoding:'utf8'});
 ok(run.status===0,'the data file is what tools/law-records.js reads off the book and canon.json, '+String(run.stdout||run.stderr).trim().slice(0,160));
 ok(E.LAWREC.every(r=>['mech','opp','co'].every(k=>r[k]===null||(typeof r[k]==='string'&&r.src[k]&&['book','canon'].indexOf(r.src[k])>=0))),
  'every field a record carries says where it came from, the book or canon.json');
 ok(E.LAWREC.every(r=>!r.src.co||r.src.co==='book'),'the coherent expression is only ever the book\'s');
 ok(E.LAWREC.every(r=>r.cr===null||E.canonRecHas(r.cr)),'every canon code a record names is a canon record');
 ok(E.LAWREC.filter(r=>r.cr).every(r=>{const c=E.canonRecOf(r.cr), h=E.HARM.find(x=>x.c===r.c);
  return c.sec==='registers.laws'&&(c.nm===h.t||c.nm===h.t+' (Expression)');}),'a law is joined to canon.json\'s row of its own name, never a near miss');
 const o=E.lawRecOf(E.LAWREC[0].c); o.src.mech='x';
 ok(E.lawRecOf(E.LAWREC[0].c).src.mech!=='x','lawRecOf hands back a copy, never the table');

 g('LR2 · what your stories say about a law is read now, never kept');
 const CUE='They got away with it, and I blamed it on my brother even though it was me.';
 const hits=E.sniffLaws(CUE).map(v=>'E'+String(v.e).padStart(2,'0'));
 ok(hits.length>=2,'the cue sentence carries at least two laws, so the checks below test something, '+J(hits));
 const ents=[{t:'2026-12-01T08:00:00.000Z',text:CUE},{t:'2026-12-02T08:00:00.000Z',text:'The day was quiet.'}];
 const iy=E.lawInYou(ents,hits[0]);
 ok(iy.n===1&&iy.entries[0].t===ents[0].t&&iy.entries[0].cues.length>0,'an entry carrying a law\'s cue is one entry about that law, with its cue, '+J(iy));
 const none=E.HARM.find(h=>!E.LAWCUE.some(r=>'E'+String(r[0]).padStart(2,'0')===h.c));
 ok(!!none&&E.lawInYou(ents,none.c).n===0,'a law the story reader has no cue for answers nothing, '+(none&&none.c));
 ok(E.lawInYou(null,hits[0]).n===0&&E.lawInYou(ents,'E999').n===0,'no entries, or a code that is no law, answers nothing and throws nothing');
 const held=E.PEOPLE&&E.srcSafe?['I want to kill myself. '+CUE].filter(t=>E.srcSafe(t)):[];
 ok(held.length===1&&E.lawInYou([{t:'2026-12-03T08:00:00.000Z',text:held[0]}],hits[0]).n===0,
  'an entry the safety screen holds is not read for a law');
 ok(Object.keys(E.blankProfile('x')).every(k=>!/^law(rec|InYou)/i.test(k)),'a blank profile carries no law record field');

 g('LR3 · a law reaches the graph by an existing table, and no door lets one in');
 const p=E.blankProfile('lr'); p.id='lr'; p.story.entries=ents.map(e=>Object.assign({imprints:0,bands:{}},e));
 const v=E.validateProfile(JSON.parse(J(p)));
 ok(v.ok,'the worked record passes the boundary');
 const P=v.profile, gx=T.traceFromRecord(P);
 ok(gx.nodes.every(n=>n.type!=='law'),'traceFromRecord makes no law node: a law is joined only by traceLawJoin, on a graph already read');
 const n0=gx.nodes.length, e0=gx.edges.length;
 const res=T.traceLawJoin(gx,P);
 const ln=gx.nodes.filter(n=>n.type==='law'), le=gx.edges.filter(e=>/^law:/.test(e.to));
 ok(res.ok&&res.refused.length===0,'the join refuses nothing, '+J(res.refused).slice(0,160));
 ok(J(ln.map(n=>n.id).sort())===J(hits.slice().sort()),'the law nodes are exactly the laws the entry\'s words carry, '+J(ln.map(n=>n.id)));
 ok(res.laws===ln.length&&gx.nodes.length===n0+ln.length&&res.edges===le.length&&gx.edges.length===e0+le.length,'the join adds the nodes and edges it says and no other');
 ok(le.every(e=>e.edge==='associated_with'&&e.src==='inferred'&&/^story:/.test(e.from)),'every story edge is associated_with, inferred, from the story');
 ok(ln.every(n=>n.src==='known'),'every law node is known');
 const again=T.traceLawJoin(gx,P);
 ok(again.ok&&again.laws===0&&again.edges===0,'a second join adds nothing');
 const cj=T.traceCanonJoin(gx), ce=gx.edges.filter(e=>/^law:/.test(e.from)&&/^canon:/.test(e.to));
 const want=ln.filter(n=>E.LAWREC.find(r=>r.c===n.id).cr);
 ok(cj.ok&&want.length>0&&ce.length===want.length&&ce.every(e=>e.src==='known'&&e.to==='canon:'+E.LAWREC.find(r=>'law:'+r.c===e.from).cr),
  'canon.json\'s row for each joined law lands on it, known, '+J(ce.map(e=>e.from+'>'+e.to)));
 ok(T.traceCycles(gx).illegal.length===0,'the joins close no loop that may not loop');
 ok(T.traceLawJoin(null,P).ok===false&&T.traceLawJoin({},P).ok===false,'a join on something that is not a graph refuses, and throws nothing');
 ok(E.lawDomainOf('E41')==='Justice'&&E.lawDomainOf('E01')===null,'a law joins a domain of its own name and nothing near it');
 const let1=[];
 E.TRACE_SRC.forEach(s=>{const G=T.traceNew(), r=T.traceAddNode(G,'law','E41',s);
  if(!(r&&!r.ok&&/law record/.test(r.why)&&G.nodes.length===0))let1.push(s);});
 ok(!let1.length,'traceAddNode refuses a law node under every provenance'+(let1.length?', let through as '+let1.join(', '):''));
 const vt=T.validateTrace({v:1,nodes:[{type:'story',id:ents[0].t,src:'known'}],edges:[{from:'story:'+ents[0].t,edge:'associated_with',to:'law:E41',src:'inferred'}]});
 ok(!vt.ok&&vt.errs.some(x=>/law record/.test(x)),'validateTrace refuses a stored edge to a law node');
 const vp=E.blankProfile('x'); vp.trace={v:1,nodes:[{type:'law',id:'E41',src:'known'}],edges:[]};
 const vr=E.validateProfile(JSON.parse(J(vp)));
 ok(!vr.ok&&(vr.errs||[]).some(x=>/law record/.test(x)),'the profile boundary refuses a stored law node by name');
 ok(E.traceEditTypes().indexOf('law')<0,'the graph editor offers no law type');
};
