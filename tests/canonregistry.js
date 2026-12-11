/* The canon records gate, engine/data/canonrec.js and engine/canonrec.js.
   Run from tests/engine.js, which hands it its own ok() and group printer,
   or alone:

     node tests/canonregistry.js

   WHAT IT HOLDS, 29 November. The owner's words: canon.json's content should
   all be in one location, with the rest of the app's own records, wired into
   the graph and the intelligence layer, and not competing with the engine's
   own calibrated tables. So this gate holds four things. The records are
   canon.json's, every part the registers port did not carry, put back
   together into the file word for word, but for the strings the claims rules
   refuse, each named. Nothing computes from them: a reading and the graph a
   day is grounded on are the same with every record scrambled. They are
   reached from the graph by identity and never by a near miss, one typed
   edge each, associated_with, known from a table row and inferred from a
   rung. And no door lets one in: not the public adds, not traceApply, not
   the stored layer, not the profile boundary, not a day.

   NO COUNT IS TYPED HERE. Every number is read off the file, the tables or
   the run.

   THE SUITE IS RUN TWICE OVER, the way tests/trace.js is. Once against the
   real engine, which must pass every check, the known good case, checked
   first. Then against deliberately broken builds, each of which must fail at
   least one check. */
const path=require('path'), fs=require('fs');
const ROOT=path.resolve(__dirname,'..');
const tool=require(path.join(ROOT,'tools','canon-records.js'));
const realm=require(path.join(ROOT,'tools','canon-port.js')).engineRealm;
const J=x=>JSON.stringify(x);

/* a loaded record, every axis held at 7, through the boundary */
function loaded(E,id){
 const p=E.blankProfile(id); p.id=id;
 E.CHILD.forEach(c=>{p.axes[c.nm]={held:7,opp:0};});
 p.soul={doms:[3],arcs:[0,1],roots:[]};
 p.story.entries=[{t:'2026-09-21T08:00:00.000Z',text:'I feel ashamed and my chest is tight when I speak up at work.',imprints:3,bands:{}}];
 const v=E.validateProfile(JSON.parse(J(p)));
 return v.ok?v.profile:null;}
/* the field tests/trace.js TG11d found to reach the named super complex,
   Psychopathy, by the named rule alone. CN4 asserts it still does. */
function named(E){
 const p=E.blankProfile('named-only'); p.id='cn-named';
 const hi=['Fear','Anger','Apathy'];
 E.CHILD.forEach(c=>{p.axes[c.nm]={held:hi.indexOf(c.nm)>=0?7:(c.nm==='Shame'?5:0),opp:0};});
 p.soul={doms:[3],arcs:[0,1],roots:[]};
 const v=E.validateProfile(JSON.parse(J(p)));
 return v.ok?v.profile:null;}
const readOf=(E,p)=>{const r=E.read(JSON.parse(J(p))); return r&&r.reading;};
const sorted=g=>{
 const k=g.nodes.map(n=>n.type+':'+n.id), e=g.edges.map(x=>x.from+'|'+x.edge+'|'+x.to+'|'+x.src);
 return J(k)===J(k.slice().sort())&&J(e)===J(e.slice().sort());};

function suite(T,E,ok,g){
 const canon=JSON.parse(fs.readFileSync(tool.VENDORED,'utf8'));
 const REC=T.CANON_REC||[], M=E.REG_MAP;
 const isPorted=sec=>M.some(r=>r[0]===sec&&r[1]==='ported');
 const partsHere=tool.parts(canon,M);

 g('CN1 · the records are canon.json\'s, every part the registers port did not carry');
 const all=Object.keys(canon).filter(k=>k!=='registers').concat(Object.keys(canon.registers).map(k=>'registers.'+k));
 ok(all.length>0&&all.every(sec=>isPorted(sec)||REC.some(r=>r.sec===sec)),
  'every part of canon.json is either a ported register or a canon record: '+all.filter(sec=>!isPorted(sec)&&!REC.some(r=>r.sec===sec)).join(', '));
 ok(REC.length>0&&REC.every(r=>!isPorted(r.sec)),
  'no record is of a part the registers port already carries, so no part has two answers here');
 ok(J([...new Set(REC.map(r=>r.sec))])===J(partsHere),
  'the records hold exactly the parts REG_MAP does not mark ported, in canon.json\'s order');
 ok(REC.every((r,i)=>r.c==='CR'+String(i+1).padStart(3,'0')),
  'every record has a code, CR001 on, in order and with no gap');
 ok(new Set(REC.map(r=>r.canonKey)).size===REC.length,'no two records share a key');
 const back=tool.reassemble(REC,canon);
 partsHere.forEach(sec=>{
  const reg=/^registers\./.test(sec)?sec.slice(10):null;
  ok(J(reg?(back.registers||{})[reg]:back[sec])===J(reg?canon.registers[reg]:canon[sec]),
   sec+': the records put back together are canon.json\'s, word for word');});
 /* WITHHELD, NEVER REWORDED. Each held string is one the claims rules refuse,
    and every string they refuse is held: the record's own list against the
    rule run fresh over the file's value. */
 const heldOk=REC.every(r=>{
  const v=tool.dig(canon,r.canonAt), w=tool.withhold(v);
  return J(w.held)===J(r.held||[])&&J(w.value)===J(r.canonBody);});
 ok(heldOk,'every string the claims rules refuse is withheld by name, and nothing else is');
 ok(REC.filter(r=>r.held).every(r=>r.held.every(h=>tool.dig(r.canonBody,h.at)===null&&typeof tool.dig(tool.dig(canon,r.canonAt),h.at)==='string')),
  'a withheld string is null in the record and whole in the vendored file');
 const claimsSrc=fs.readFileSync(path.join(ROOT,'tests','claims.js'),'utf8');
 const cm=/const CLAIMS\s*=\s*(\[[^\]]*\])/.exec(claimsSrc);
 ok(!!cm&&J(eval(cm[1]))===J(tool.CLAIMS),'the rules a string is withheld by are the claims gate\'s own, '+(cm?cm[1]:'not found'));
 const src=fs.readFileSync(tool.DATA,'utf8');
 ok(tool.carried(src)===tool.emit(canon,M,REC),'the data file carries exactly what tools/canon-records.js emit writes');
 ok(tool.emit(canon,M,REC)===tool.emit(canon,M,REC.slice().reverse()),'a record keeps its code by its key, whatever order the table is read in');

 g('CN2 · nothing computes from them, and no profile carries them');
 const P=loaded(E,'cn-loaded'), N=named(E);
 ok(!!P&&!!N,'the worked records pass the boundary');
 const before=P?J(readOf(E,P)):null, gBefore=P?J(T.traceFromRecord(P,undefined,readOf(E,P))):null, dayBefore=P?J(T.traceFromRecord(P)):null;
 const saved=J(E.CANON_REC);
 E.CANON_REC.forEach((r,i)=>{r.canonBody=['scrambled',i]; if(r.nm!==undefined)r.nm='x'+i; if(r.parts)r.parts=['y'+i];});
 const after=P?J(readOf(E,P)):null, gAfter=P?J(T.traceFromRecord(P,undefined,readOf(E,P))):null, dayAfter=P?J(T.traceFromRecord(P)):null;
 JSON.parse(saved).forEach((r,i)=>{Object.keys(E.CANON_REC[i]).forEach(k=>{delete E.CANON_REC[i][k];}); Object.assign(E.CANON_REC[i],r);});
 ok(J(E.CANON_REC)===saved,'the scrambled records are put back exactly');
 ok(before!==null&&before===after,'a reading is the same with every canon record scrambled');
 ok(gBefore!==null&&gBefore===gAfter,'the graph read with a reading is the same with every canon record scrambled');
 ok(dayBefore!==null&&dayBefore===dayAfter,'the graph a day is grounded on is the same with every canon record scrambled');
 const gr=P?T.traceFromRecord(P,undefined,readOf(E,P)):{nodes:[],edges:[]};
 ok(gr.nodes.length>0&&gr.nodes.every(n=>n.type!=='canon')&&gr.edges.every(e=>!/^canon:/.test(e.to)&&!/^canon:/.test(e.from)),
  'traceFromRecord makes no canon node: a record is joined only by traceCanonJoin, on a graph already read');
 ok(Object.keys(E.blankProfile('x')).every(k=>!/canon/i.test(k)),'a blank profile carries no canon field');
 const vp=E.blankProfile('x'); vp.trace={v:1,nodes:[{type:'canon',id:'CR001',src:'known'}],edges:[]};
 const vr=E.validateProfile(JSON.parse(J(vp)));
 ok(!vr.ok&&(vr.errs||[]).some(x=>/canon record/.test(x)),'the profile boundary refuses a stored canon node by name, '+J(vr.errs||[]).slice(0,120));

 g('CN3 · no door lets one in');
 const let1=[];
 E.TRACE_SRC.forEach(s=>{const G=T.traceNew(), r=T.traceAddNode(G,'canon','CR001',s);
  if(!(r&&!r.ok&&/canon record/.test(r.why)&&G.nodes.length===0))let1.push(s);});
 ok(!let1.length,'traceAddNode refuses a canon node under every provenance'+(let1.length?', let through as '+let1.join(', '):''));
 const G1=T.traceNew(); T.traceAddNode(G1,'pattern','12','known');
 const ae=T.traceAddEdge(G1,'pattern:12','associated_with','canon:CR001','known');
 ok(ae&&!ae.ok&&/canon record/.test(ae.why)&&G1.edges.length===0,'traceAddEdge refuses an edge to a canon node by name');
 const ap=T.traceApply(T.traceNew(),[{from:{type:'pattern',id:'12'},to:{type:'canon',id:'CR001'},edge:'associated_with',src:'proposed'}],'2026-11-29T00:00:00.000Z');
 ok(ap.added===0&&ap.refused.length===1&&/canon record/.test(ap.refused[0].why),'traceApply refuses an intent naming a canon record');
 const vt=T.validateTrace({v:1,nodes:[{type:'pattern',id:'12',src:'known'}],edges:[{from:'pattern:12',edge:'associated_with',to:'canon:CR001',src:'known'}]});
 ok(!vt.ok&&vt.errs.some(x=>/canon record/.test(x)),'validateTrace refuses a stored edge to a canon node');
 if(P){const q=JSON.parse(J(P)); q.trace={v:1,nodes:[{type:'canon',id:'CR001',src:'known'}],edges:[]};
  const gq=T.traceFromRecord(q);
  ok(gq.refused.some(r=>r.stored&&/canon record/.test(r.why))&&gq.nodes.every(n=>n.type!=='canon'),
   'the stored layer under traceFromRecord refuses a canon node by name');}
 ok(E.traceEditTypes().indexOf('canon')<0&&E.traceEditRules().rules.every(r=>r.to!=='canon'&&r.from!=='canon'),
  'the graph editor offers no canon type and no canon rule');
 const X=realm();
 ok(/canon record/.test(String(X("dlyRefWhy('canon','CR001')"))),'a day may not cite a canon record');
 ok(/not one of the canon records/.test(String(X("traceNodeWhy('canon','CR999999','known')"))),'a canon node must name a record');
 ok(/known, not inferred/.test(String(X("traceNodeWhy('canon','CR001','inferred')"))),'a canon node is known, never inferred');

 g('CN4 · the join is by identity, one typed edge each');
 const JN=T.canonJoins();
 ok(JN.length===REC.length&&JN.every(j=>(!!j.wants)!==(!!j.why)),'every record either joins or says why it does not, never both');
 /* the parts with a twin in the graph: every row of them joins */
 ['registers.nodes','registers.fetters','registers.saboteurs','registers.hyper_complexes','registers.domains'].forEach(sec=>{
  const rows=JN.filter(j=>j.sec===sec);
  ok(rows.length>0&&rows.every(j=>j.wants),sec+': every row joins, '+rows.filter(j=>!j.wants).map(j=>j.c+' '+j.why).join('; '));});
 Object.keys(E.CANON_NOJOIN).forEach(sec=>ok(JN.filter(j=>j.sec===sec).every(j=>j.why===E.CANON_NOJOIN[sec]),sec+' joins nothing, and says why'));
 const real=k=>{const i=k.indexOf(':'), t=k.slice(0,i), id=k.slice(i+1);
  if(t==='pattern')return /^fetter:/.test(id)?E.CHARGES.indexOf(id.slice(7))>=0:!!E.NODES.find(n=>String(n.i)===id);
  if(t==='saboteur')return E.SAB33.some(r=>r[0]===id);
  if(t==='archetype')return E.ARCH.some(a=>a.nm===id);
  if(t==='mask')return E.MASKS.some(m=>m.nm===id);
  if(t==='domain')return E.DOMAINS.some(d=>d.nm===id);
  /* a law, 6 December: canon.json's law rows land on HARM's law of the same
     number and name, engine/lawrec.js */
  if(t==='law')return E.HARM.some(h=>h.c===id);
  return false;};
 const keyed=[].concat(...JN.filter(j=>j.wants).map(j=>j.wants.filter(w=>w.key).map(w=>w.key)));
 ok(keyed.length>0&&keyed.every(real),'every fixed join names a real row of the engine\'s own table: '+keyed.filter(k=>!real(k)).slice(0,4).join(', '));
 const addrJoin=JN.filter(j=>j.sec==='registers.nodes').map(j=>j.wants[0].key);
 ok(new Set(addrJoin).size===addrJoin.length&&addrJoin.length===E.NODES.length,'every address is described by exactly one canon node row, and no two rows land on one address');
 const n109=REC.filter(r=>r.sec==='registers.nodes'&&r.n>108).every(r=>{
  const j=JN.find(x=>x.c===r.c), a=E.NODES.find(n=>'pattern:'+n.i===j.wants[0].key);
  return a&&E.codeOf(r.nm,{source:'canon',kind:'address'}).code===String(a.i);});
 ok(n109,'the four field anchors join by name through the codes, not by canon.json\'s number');
 /* on a real graph */
 const RD=P?readOf(E,P):null, gx=P?T.traceFromRecord(P,undefined,RD):null;
 /* the laws are joined first, 6 December, the order every caller now uses,
    so canon's law rows have their node to land on. The field anchors are
    ensured next, 9 December, so their canon rows have a node too. */
 if(gx)T.traceLawJoin(gx,P);
 if(gx)T.traceFieldAnchorEnsure(gx);
 const n0=gx?gx.nodes.length:0, e0=gx?gx.edges.length:0, had=gx?new Set(gx.nodes.map(n=>n.type+':'+n.id)):new Set();
 const res=gx?T.traceCanonJoin(gx):{ok:false};
 const cn=gx?gx.nodes.filter(n=>n.type==='canon'):[], ce=gx?gx.edges.filter(e=>/^canon:/.test(e.to)):[];
 ok(res.ok&&res.refused.length===0,'the join on the loaded record refuses nothing, '+J(res.refused||[]).slice(0,160));
 ok(cn.length>0&&res.records===cn.length&&gx.nodes.length===n0+cn.length,'the join adds the canon nodes it says and no other node');
 ok(ce.length>0&&res.edges===ce.length&&gx.edges.length===e0+ce.length,'the join adds the edges it says and no other edge');
 ok(cn.every(n=>n.src==='known'&&E.canonRecHas(n.id)),'every canon node is known and names a record');
 ok(ce.every(e=>e.edge==='associated_with'&&had.has(e.from)),'every canon edge is associated_with, from a node the graph already held');
 ok(ce.every(e=>e.src===(E.TRACE_DERIVED.indexOf(e.from.split(':')[0])>=0?'inferred':'known')),'a canon edge is known from a table row and inferred from a rung');
 ok(cn.every(n=>ce.some(e=>e.to==='canon:'+n.id)),'every canon node is joined to something');
 ok(sorted(gx||{nodes:[],edges:[]}),'the joined graph is sorted the way traceFromRecord sorts one');
 ok(gx&&T.traceCycles(gx).illegal.length===0,'the join closes no loop that may not loop');
 const sabs=gx?gx.nodes.filter(n=>n.type==='saboteur'&&/^S\d\d$/.test((E.codeOf(n.id,{kind:'saboteur'})||{}).code||'')):[];
 ok(sabs.length>0&&sabs.every(n=>ce.filter(e=>e.from==='saboteur:'+n.id).length===1),'every coded saboteur on the climb is described by exactly one canon row');
 ok(ce.filter(e=>/^saboteur:/.test(e.from)).every(e=>{const r=REC.find(x=>'canon:'+x.c===e.to);
  return r&&E.codeOf(r.nm,{source:'canon',kind:'saboteur'}).code===E.codeOf(e.from.slice(9),{kind:'saboteur'}).code;}),
  'a saboteur joins the canon row of its own code, Micromanager to Controller and nothing near');
 ok(ce.filter(e=>/^complex:/.test(e.from)).every(e=>{const r=REC.find(x=>'canon:'+x.c===e.to);
  const a=r.parts.map(p=>E.codeOf(p,{source:'canon',kind:'saboteur'}).code).sort().join('+');
  return a===E.codeOf(e.from.slice(8),{kind:'pair'}).code.split('+').sort().join('+');}),
  'a complex joins canon.json\'s named complex only when the two are the same two saboteurs');
 const again=gx?T.traceCanonJoin(gx):{};
 ok(again.ok&&again.records===0&&again.edges===0,'a second join adds nothing');
 const NR=N?readOf(E,N):null;
 ok(!!(NR&&NR.psychopathy),'the named field still reaches Psychopathy, so the next check tests something');
 const gn=N?T.traceFromRecord(N,undefined,NR):null; if(gn)T.traceCanonJoin(gn);
 const psy=REC.find(r=>r.sec==='registers.hyper_complexes'&&r.nm==='Psychopathy');
 ok(!!psy&&!!gn&&gn.edges.some(e=>e.from==='super_complex:Psychopathy'&&e.to==='canon:'+psy.c&&e.src==='inferred'),
  'the named super complex is joined to canon.json\'s Psychopathy row, inferred');
 ok(T.traceCanonJoin(null).ok===false&&T.traceCanonJoin({}).ok===false,'a join on something that is not a graph refuses, and throws nothing');

 g('CN5 · the intelligence layer and the Character page reach them');
 const inv=E.srcVoiceCanon('all','').inventory.find(x=>x.kind==='canon');
 ok(!!inv&&inv.count===REC.length&&inv.source==='CANON_REC','the Source AI catalogue lists every canon record');
 const av=E.srcVoiceCanon('canon','avoider');
 ok(av.status==='READ'&&av.records.some(x=>x.record.id===REC.find(r=>r.nm==='Avoider'&&r.sec==='registers.saboteurs').c),'a canon record is found by its name');
 ok(av.records.every(x=>Object.keys(x.record).every(k=>['name','id','section'].indexOf(k)>=0)),'the catalogue hands on a code, a part and a name, never the record\'s value');
 const vg=P?E.srcVoiceGraph('I feel ashamed and my chest is tight.',P,{allowProfile:true,reading:RD}):null;
 const vs=vg?vg.graph.structures.find(s=>s.type==='canon'):null;
 ok(!!vs&&vs.count===cn.length,'the record graph Source AI reads carries the same canon joins, '+(vs?vs.count:'none'));
 const ch=fs.readFileSync(path.join(ROOT,'atuned_src','ui','character.js'),'utf8');
 const chg=ch.slice(ch.indexOf('function chGraph('),ch.indexOf('function chChain('));
 ok(/traceFromRecord\(p,undefined,rd\);(if\(typeof traceLawJoin==='function'\)traceLawJoin\(g,p\);)?(if\(typeof traceFieldAnchorEnsure==='function'\)traceFieldAnchorEnsure\(g\);)?traceCanonJoin\(g\);/.test(chg),'the Character page\'s graph, chGraph, is joined to the canon records, after the laws and the field anchors');
 const reads=[];
 (function walk(d){fs.readdirSync(d,{withFileTypes:true}).forEach(f=>{const q=path.join(d,f.name);
  if(f.isDirectory())return walk(q);
  if(!/\.js$/.test(f.name)||q===tool.DATA)return;
  if(/\bcanon(Body|Key|At)\b/.test(fs.readFileSync(q,'utf8')))reads.push(path.relative(ROOT,q));});})(path.join(ROOT,'atuned_src'));
 ok(!reads.length,'nothing that ships reads a record\'s value, key or path, so the voice gate\'s set aside holds: '+reads.join(', '));}

/* THE BROKEN BUILDS. Each must fail at least one check. */
function mutants(E){
 const X=Object.assign({},E);
 const wrap=(o,f)=>Object.assign({},X,o,f||{});
 return [
  ['traceFromRecord joins canon itself', wrap({traceFromRecord:function(p,i,r){const g=E.traceFromRecord(p,i,r); E.traceCanonJoin(g); return g;}})],
  ['the join takes a near miss', wrap({traceCanonJoin:function(g){const r=E.traceCanonJoin(g);
   (g&&g.edges||[]).forEach(e=>{if(/^saboteur:/.test(e.from)&&/^canon:/.test(e.to))e.to='canon:'+E.CANON_REC.find(x=>x.sec==='registers.saboteurs').c;});
   return r;}})],
  ['the join calls every edge known', wrap({traceCanonJoin:function(g){const r=E.traceCanonJoin(g);
   (g&&g.edges||[]).forEach(e=>{if(/^canon:/.test(e.to))e.src='known';}); return r;}})],
  ['the join says supports', wrap({traceCanonJoin:function(g){const r=E.traceCanonJoin(g);
   (g&&g.edges||[]).forEach(e=>{if(/^canon:/.test(e.to))e.edge='supports';}); return r;}})],
  ['a door lets a canon node in', wrap({traceAddNode:function(g,t,id,s){
   if(t==='canon'){g.nodes.push({type:t,id:String(id),src:s}); return {ok:true};} return E.traceAddNode(g,t,id,s);}})],
  ['the stored layer keeps a canon node', wrap({traceFromRecord:function(p,i,r){const g=E.traceFromRecord(p,i,r);
   const s=p&&p.trace; (s&&s.nodes||[]).forEach(n=>{if(n.type==='canon'){g.nodes.push(n); g.refused=g.refused.filter(x=>!/canon record/.test(x.why));}}); return g;}})],
  ['a record lost a word', wrap({CANON_REC:E.CANON_REC.map((r,i)=>i===0?Object.assign({},r,{canonBody:'SOURCE OS'}):r)})],
  ['a part was left out', wrap({CANON_REC:E.CANON_REC.filter(r=>r.sec!=='registers.laws')})],
  ['a claims string ships whole', wrap({CANON_REC:E.CANON_REC.map(r=>r.held?Object.assign({},r,{held:undefined,canonBody:tool.dig(JSON.parse(fs.readFileSync(tool.VENDORED,'utf8')),r.canonAt)}):r)})]];}

function run(E,ok,g){
 let F0=0;
 const okReal=(c,m)=>{if(!c)F0++; ok(c,m);};
 suite(E,E,okReal,g);
 g('CN6 · the gate bites: each broken build fails it');
 mutants(E).forEach(([nm,M])=>{
  let f=0;
  try{suite(M,E,(c)=>{if(!c)f++;},()=>{});}catch(e){f++;}
  ok(f>0,'a build where '+nm+' fails '+f+' check'+(f===1?'':'s'));});
 E.loadProfile(E.blankProfile('after the canon records gate'));
 return F0;}

module.exports=run;
if(require.main===module){
 const E=require(path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js')));
 let P=0,F=0;
 const ok=(c,m)=>{if(c)P++; else{F++; console.log('  FAIL  '+m);}};
 run(E,ok,n=>console.log('\n'+n));
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);}
