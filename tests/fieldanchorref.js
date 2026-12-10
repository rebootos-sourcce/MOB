/* Reference graph coverage for the four field anchors.
 * Run after the canonical full-history engine rebuild: node tests/fieldanchorref.js
 * No synthetic supports edges, profile writes or CQ claims.
 */
const e=require('../engine.js');
let pass=0, fail=0;
function check(name,ok){
 if(ok)pass++;
 else{fail++;console.error('FAIL '+name);}
}
const p=e.blankProfile();
e.loadProfile(p);
const r=e.compute(), cq=[r.CQ,r.SQ,r.DQ];
const saved=JSON.stringify(p), g=e.traceFromRecord(p);
const base=JSON.stringify(g);
const anchors=e.NODES.filter(n=>/^Field-/.test(n.b));
const refs=e.canonJoins().filter(j=>j.wants&&j.wants.some(w=>anchors.some(n=>w.key==='pattern:'+n.i)));
const ensure=e.traceFieldAnchorEnsure(g);
const join=e.traceCanonJoin(g);
check('four declared field anchors',anchors.length===4);
check('four distinct canonical anchor records',refs.length===4);
anchors.forEach(n=>{
 const k='pattern:'+n.i, a=g.nodes.find(x=>x.type==='pattern'&&x.id===String(n.i));
 const ref=refs.find(j=>j.wants.some(w=>w.key===k));
 const nb=e.traceNeighbors(g,k);
 check(k+' known identity',!!a&&a.src==='known');
 check(k+' typed canonical reference',!!ref&&nb.some(x=>x.key==='canon:'+ref.c&&x.edge==='associated_with'&&x.src==='known'));
 check(k+' reverse traversal',!!ref&&e.traceNeighbors(g,'canon:'+ref.c).some(x=>x.key===k&&x.edge==='associated_with'));
 check(k+' no personal evidence edges',nb.every(x=>x.edge==='associated_with'));
});
const snap=JSON.stringify(g), again=e.traceCanonJoin(g);
const partial=e.traceNew();
e.traceCanonJoin(partial);
const after=e.compute();
check('no field anchor refusals',ensure.ok&&ensure.refused.length===0);
check('no join refusals',join.ok&&join.refused.length===0);
check('idempotent projection',snap===JSON.stringify(g)&&again.records===0&&again.edges===0);
check('empty partial graph unchanged',partial.nodes.length===0&&partial.edges.length===0);
check('profile unchanged',saved===JSON.stringify(p));
check('CQ SQ DQ unchanged',JSON.stringify(cq)===JSON.stringify([after.CQ,after.SQ,after.DQ]));
check('no isolated projection nodes',e.traceOrphans(g).isolated.length===0);
check('base graph unchanged',base===JSON.stringify(e.traceFromRecord(p)));
console.log('FIELD ANCHOR REFERENCE PASS '+pass+' FAIL '+fail);
process.exitCode=fail?1:0;
