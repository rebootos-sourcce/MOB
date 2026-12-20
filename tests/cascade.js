/* ============================================================
   THE CASCADE, HEADLESS. engine/cascade.js, 20 December.

   The owner, with 3rd Eye picked on the Insight panel: "It should always
   cascade from parent to child. Whatever you have selected is the parent, and
   it does all the children down. Why would it do the children up?"

   KNOWN BAD CASE FIRST, per the repository's rule that a check is shown
   failing on the defect before it is trusted to pass on the fix. CX0 lifts
   today's chain builder out of the real ui source, irChainFrom and irPick
   from ui/inforail.js and tsChainLine from ui/tracesummaryui.js, runs it on
   Tomas with 3rd Eye picked, and holds the gate below against what it draws.
   The gate must fail on it: the line starts at Possession, a root address,
   and climbs. Then every group after it holds cascadeTree to the same gate,
   over the roster:

     CX1  the root of every tree is the selection, by key
     CX2  every edge goes strictly down the ladder
     CX3  nothing in a tree is an ancestor of its root
     CX4  a point, a law or the core never yields a pattern, a mask, an
          archetype or a domain under it
     CX5  children are heaviest first
     CX6  a level the plan locks cuts the tree there and says so
     CX7  same input, same tree byte for byte, and reading changes nothing
     CX8  cascadeUp names one parent, one level up, and carries no line

   Run from the repo root:  node tests/cascade.js
   ENGINE=path runs it against another build.
   ============================================================ */
const fs=require('fs'), path=require('path'), vm=require('vm');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
const {S,CHARGES,PEOPLE,SINAMES,LAWSET,compute,buildSoul,CHILD,W,BY,INS_LIST,
 cascadeTree,cascadeUp,cascadeSel,cascadeIx,CASCADE_LV,CASCADE_DOWN}=E;
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c){P++}else{F++;console.log('  FAIL  '+m)}};

function load(p){
 S.doms=[p.dom];S.arcs=[p.a1,p.a2];S.roots=[];buildSoul();
 CHARGES.forEach(c=>{S.charge[c]=p.c[c]||0;S.replace[c]=(p.rep&&p.rep[c])||0;});
 const LS=LAWSET[p.nm]||{_:E.LAW_DEFAULT};
 SINAMES.forEach(l=>S.law[l]=LS[l]!==undefined?LS[l]:LS._);
 SINAMES.forEach(l=>{E.LAW_UNSET[l]=false;});
 return compute();}
/* the record's own graph, its reading stamped as that record's, the way
   tests/insightread.js IN17 builds it */
function graphOf(r,id){r.rec=id; return E.traceFromRecord({id:id},[],r);}

/* the level a key sits at, read off the key's own prefix */
const LV_OF_TYPE={pattern:'addr',saboteur:'saboteur',complex:'complex',hyper_complex:'hyper_complex',
 super_complex:'super_complex',mask:'mask',archetype:'archetype',domain:'domain',character:'character',
 fet:'fet',seat:'seat',law:'law',core:'core'};
const lvOf=k=>LV_OF_TYPE[k.indexOf(':')<0?k:k.slice(0,k.indexOf(':'))];

/* THE GATE, written once and held against both builders. A tree is
   {root, nodes:[{key,kids,w}], edges:[{from,to}]}; sel is the selection,
   ix the graph's index. Returns the list of what broke, empty when it holds. */
function gate(sel,tree,r,gr){
 const bad=[], ix=cascadeIx(gr), want=cascadeSel(sel,r,gr);
 if(!want){bad.push('no level for the selection');return bad;}
 if(tree.root!==want.key)bad.push('root is '+tree.root+', not the selection '+want.key);
 tree.edges.forEach(e=>{
  const a=CASCADE_LV[lvOf(e.from)], b=CASCADE_LV[lvOf(e.to)];
  if(!a||!b){bad.push('an edge at no level, '+e.from+' to '+e.to);return;}
  if(!(b.idx>a.idx))bad.push('climbs, '+e.from+' to '+e.to);
  if(a.tree==='body'&&b.tree==='stack')bad.push('crosses from the body to the stack, '+e.from+' to '+e.to);});
 /* every ancestor of the selection on the graph, and on the body tree */
 const anc=new Set(), q=[want.key];
 while(q.length){const k=q.shift();(ix.ups[k]||[]).forEach(u=>{if(!anc.has(u)){anc.add(u);q.push(u);}});}
 if(want.lv==='seat'||want.lv==='law')anc.add('core');
 if(want.lv==='law')anc.add('seat:'+E.SI.find(x=>x.nm===want.nm).b);
 tree.nodes.forEach(n=>{if(anc.has(n.key))bad.push(n.key+' sits above the selection and is in its tree');});
 if(['seat','law','core'].indexOf(want.lv)>=0)
  tree.nodes.forEach(n=>{const L=lvOf(n.key); if(['saboteur','complex','hyper_complex','super_complex','mask','archetype','domain','character','fet'].indexOf(L)>=0)
   bad.push('a '+want.lv+' yields a '+L+', '+n.key);});
 const by={}; tree.nodes.forEach(n=>by[n.key]=n);
 tree.nodes.forEach(n=>{(n.kids||[]).forEach((k,j,a)=>{if(j&&by[a[j-1]]&&by[k]&&by[k].w>by[a[j-1]].w+1e-9)
  bad.push('under '+n.key+', '+k+' is heavier than '+a[j-1]+' above it');});});
 return bad;}

/* ---------------------------------------------------------------------------
   CX0, the known bad case. The ui functions are read out of the real source
   by name and run against the engine, never retyped here, so this is the
   chain the rail draws today and not a copy that could drift from it.
   --------------------------------------------------------------------------- */
function lift(file,name){
 const src=fs.readFileSync(path.resolve('atuned_src',file),'utf8');
 const at=src.indexOf('function '+name+'('); if(at<0)return null;
 let i=src.indexOf('{',at), d=0, q=null;
 for(;i<src.length;i++){const c=src[i], n=src[i+1];
  if(q){if(c==='\\'){i++;continue;} if(c===q)q=null; continue;}
  if(c==='/'&&n==='*'){i=src.indexOf('*/',i+2)+1;continue;}
  if(c==='/'&&n==='/'){i=src.indexOf('\n',i);continue;}
  if(c==='"'||c==="'")q=c;
  else if(c==='{')d++;
  else if(c==='}'&&--d===0)return src.slice(at,i+1);}
 return null;}
g('CX0 · known bad case: today\'s chain fails the gate on 3rd Eye');
const TOM=PEOPLE.find(p=>p.nm==='Tomas');
{
 const r=load(TOM), gr=graphOf(r,'cascade-tomas'), sel={kind:'seat',nm:'3rd Eye'};
 const parts=[['ui/inforail.js','irChainFrom'],['ui/inforail.js','irPick'],['ui/tracesummaryui.js','tsChainLine']].map(x=>lift(x[0],x[1]));
 ok(parts.every(Boolean),'irChainFrom, irPick and tsChainLine are read out of the ui source');
 /* run in a fresh copy of the whole engine, so the names it keeps and does
    not export (insByW, traceIsGraph) are there exactly as the app has them,
    and the profile is loaded inside that copy by the same load() as below */
 const eng=fs.readFileSync(path.resolve(process.env.ENGINE||'engine.js'),'utf8');
 const run=parts.join('\n')+'\nvar IR_KIND={saboteur:"sab",complex:"cx",hyper_complex:"hy",super_complex:"sup"};'
  +'\nvar E={LAW_DEFAULT:LAW_DEFAULT,LAW_UNSET:LAW_UNSET};'
  +'\n(function(){var r=('+load.toString()+')(PEOPLE.filter(function(x){return x.nm==="Tomas";})[0]);'
  +'r.rec="cascade-tomas"; var gr=traceFromRecord({id:"cascade-tomas"},[],r);'
  +'var i0=irChainFrom('+JSON.stringify(sel)+',r);'
  +'return {i0:i0,line:tsChainLine(gr,"pattern:"+i0,irPick(r,null,gr)).map(function(x){return x.pt.key;})};})()';
 const got=vm.runInContext(eng+'\n'+run,vm.createContext({console:console}));
 const i0=got.i0;
 const keys=['pattern:'+i0].concat(got.line);
 /* as the rail draws it, parent first, so the top row is the list's root */
 const shown=keys.slice().reverse();
 const old={root:shown[0],nodes:shown.map((k,j)=>({key:k,kids:j+1<shown.length?[shown[j+1]]:[],w:0})),
  edges:shown.slice(1).map((k,j)=>({from:shown[j],to:k}))};
 console.log('  today, 3rd Eye on Tomas draws: '+shown.join(' > ')+(BY[i0]?' ('+BY[i0].k+')':''));
 ok(BY[i0]&&BY[i0].b!=='3rd Eye','today\'s line starts at an address that is not at the 3rd eye point, '+(BY[i0]?BY[i0].k+' at '+BY[i0].b:i0));
 const bad=gate(sel,old,r,gr);
 ok(bad.length>0,'and the gate fails on it');
 ok(bad.some(b=>/^root is/.test(b)),'because its root is not the selection');
 ok(bad.some(b=>/a seat yields a saboteur/.test(b)),'and because a point yields a saboteur');
 bad.slice(0,3).forEach(b=>console.log('    '+b));
 /* the same press through the new rule */
 const t=cascadeTree(sel,r,gr);
 const tb=gate(sel,t,r,gr);
 ok(t.ok&&tb.length===0,'cascadeTree passes the same gate on the same press'+(tb.length?': '+tb.slice(0,3).join('; '):''));
 const first=t.nodes.filter(n=>n.parent==='seat:3rd Eye').map(n=>n.label);
 console.log('  now, 3rd Eye on Tomas: 3rd Eye > '+first.slice(0,4).join(', ')+(first.length>4?', and '+(first.length-4)+' more':''));
 ok(t.nodes.slice(1).every(n=>BY[n.i]&&BY[n.i].b==='3rd Eye'),'and everything under it is an address at the 3rd eye point');
 const top=W.filter(n=>n.b==='3rd Eye'&&n.sq>=4).sort((a,b)=>b.sq-a.sq)[0];
 ok(top&&t.nodes[1]&&t.nodes[1].i===top.i,'heaviest first: '+(top?top.k:'none')+' opens the list');
}

/* every selection the rail can hold on one reading, and every stack node
   the graph carries, so a mask or archetype only the graph reached is held */
function selections(r,gr){
 const out=[{kind:'character'},{kind:'core'}];
 ['sab','cx','hy','sup'].forEach(k=>(r[INS_LIST[k]]||[]).forEach(o=>out.push({kind:k,nm:o.nm})));
 CHILD.forEach(c=>out.push({kind:'fet',nm:c.nm}));
 W.slice().sort((a,b)=>b.sq-a.sq).slice(0,6).forEach(n=>out.push({kind:'addr',i:n.i}));
 out.push({kind:'addr',i:8});
 E.SI.forEach(l=>out.push({kind:'law',nm:l.nm}));
 E.BANDS.forEach(b=>out.push({kind:'seat',nm:b}));
 (gr.nodes||[]).forEach(n=>{const k={mask:'mask',archetype:'arch',domain:'dom'}[n.type]; if(k)out.push({kind:k,nm:n.id});});
 out.push({kind:'dom',nm:E.DOMAINS[0].nm},{kind:'arch',nm:E.ARCH[0].nm},{kind:'mask',nm:E.MASKS[0].nm});
 return out;}
/* the roster: Tomas, Lance 15, and the heaviest person, looked up by the
   weight of their reading and never by where they sit in PEOPLE */
const weightOf=p=>{const r=load(p); return r.unread?0:(r.sabs||[]).reduce((a,x)=>a+x.w,0);};
const HEAVY=PEOPLE.slice().sort((a,b)=>weightOf(b)-weightOf(a))[0];
const ROSTER=[TOM,PEOPLE.find(p=>p.nm==='Lance 15'),HEAVY].filter((p,j,a)=>a.indexOf(p)===j);
console.log('\n  roster: '+ROSTER.map(p=>p.nm).join(', ')+' (heaviest by weight: '+HEAVY.nm+')');

g('CX1 to CX5 · every selection on every profile: root, down only, nothing above, body stays body, heaviest first');
let trees=0, nodesSeen=0, kinds={};
ROSTER.forEach(p=>{
 const r=load(p), gr=graphOf(r,'cascade-'+p.nm);
 const bad=[];
 selections(r,gr).forEach(sel=>{
  const t=cascadeTree(sel,r,gr), tag=p.nm+' '+sel.kind+' '+(sel.nm||sel.i||'');
  if(!t.ok){
   /* a domain, an archetype or a mask the reading never reached is not a
      tree, and says it is gone rather than drawing one */
   if(!(t.why==='gone'&&['dom','arch','mask'].indexOf(sel.kind)>=0))bad.push(tag+' did not build: '+t.why);
   return;}
  trees++; nodesSeen+=t.nodes.length; kinds[sel.kind]=(kinds[sel.kind]||0)+1;
  gate(sel,t,r,gr).forEach(b=>bad.push(tag+': '+b));
  /* every child sits at a level CASCADE_DOWN names under its parent */
  const by={}; t.nodes.forEach(n=>by[n.key]=n);
  t.edges.forEach(e=>{if(CASCADE_DOWN[by[e.from].lv].indexOf(by[e.to].lv)<0)bad.push(tag+': '+e.from+' to '+e.to+' skips a level');});
  /* a pattern root carries exactly its reading's parts below it, one level */
  if(INS_LIST[sel.kind]&&sel.kind!=='sab'){
   const o=r[INS_LIST[sel.kind]].find(x=>x.nm===sel.nm);
   const graphKids=new Set(t.nodes.filter(n=>n.parent===t.root).map(n=>n.nm));
   (o.parts||[]).forEach(c=>{if(c.kind&&c.kind!=='sab'&&!graphKids.has(c.nm))bad.push(tag+': its part '+c.nm+' is not under it');});}});
 ok(bad.length===0,p.nm+': every tree holds'+(bad.length?', '+bad.length+' broke: '+bad.slice(0,4).join(' | '):''));});
ok(trees>100,'trees built: '+trees+', nodes placed: '+nodesSeen);
ok(['character','dom','arch','mask','sup','hy','cx','sab','fet','addr','core','seat','law'].every(k=>kinds[k]),
 'every level was a root at least once: '+Object.keys(kinds).sort().join(', '));

g('CX4 · the character is the whole stack, the core the whole body');
{
 const r=load(TOM), gr=graphOf(r,'cascade-tomas'), t=cascadeTree({kind:'character'},r,gr);
 const lvs=new Set(t.nodes.map(n=>n.lv));
 ok(['domain','archetype','mask','super_complex','hyper_complex','complex','saboteur','fet','addr'].every(l=>lvs.has(l)),
  'from the character the tree reaches every stack level: '+[...lvs].join(', '));
 const c=cascadeTree({kind:'core'},r,gr);
 ok(c.nodes.filter(n=>n.lv==='seat').length===E.BANDS.length&&c.nodes.every(n=>['core','seat','addr'].indexOf(n.lv)>=0),
  'from the core: the points, then their held addresses, and nothing else');
 const sab=r.sabs[0], s=cascadeTree({kind:'sab',nm:sab.nm},r,gr);
 const under=new Set(s.nodes.filter(n=>n.lv==='addr').map(n=>n.i)), parts=new Set(sab.parts.map(n=>n.i));
 ok(under.size===parts.size&&[...parts].every(i=>under.has(i)),'a saboteur carries exactly its own addresses, grouped by the child emotion each runs on');
 const top=t.nodes.find(n=>n.parent===t.root);
 console.log('  Tomas, from the top: '+t.nodes.filter(n=>n.depth<=4&&(n.depth===0||n.kids.length||n.depth===4)).slice(0,1).map(n=>n.label).join('')
  +' > '+['domain','archetype','mask','super_complex'].map(l=>(t.nodes.find(n=>n.lv===l)||{}).label).join(' > '));
 ok(top&&top.lv==='domain','the first row under the character is a domain, '+(top&&top.label));
}

g('CX6 · a level the plan locks cuts the tree there');
{
 const r=load(TOM), gr=graphOf(r,'cascade-tomas');
 const free=k=>E.planSees(null,k);
 ok(free('sab')===false&&free('sup')===false,'a free plan sees no saboteurs and no super complexes');
 const t=cascadeTree({kind:'character'},r,gr,{sees:free});
 ok(t.ok&&t.locked==='sup'&&t.why==='locked_below','from the character, the tree stops at the mask and names the super complex it hid');
 ok(t.nodes.every(n=>['saboteur','complex','hyper_complex','super_complex','fet','addr'].indexOf(n.lv)<0),
  'and nothing below the cut is drawn, so it never skips over a hidden level to the addresses');
 const s=cascadeTree({kind:'sab',nm:r.sabs[0].nm},r,gr,{sees:free});
 ok(!s.ok&&s.why==='locked'&&s.locked==='sab','a saboteur picked on a free plan is not a tree, and says it is locked');
 const f=cascadeTree({kind:'fet',nm:'Apathy'},r,gr,{sees:free});
 ok(f.ok&&!f.locked,'a child emotion has nothing locked under it, so a free plan sees its addresses');
 const blank=PEOPLE.slice().sort((a,b)=>weightOf(a)-weightOf(b))[0], rb=load(Object.assign({},blank,{c:{},rep:{}}));
 const tb=cascadeTree({kind:'core'},rb,graphOf(rb,'cascade-blank'));
 ok(rb.unread?(!tb.ok&&tb.why==='unread'):(tb.ok&&tb.nodes.every(n=>n.lv!=='addr')),'a blank profile builds nothing it has not read: '+(tb.why||'no held address'));
 const off=cascadeTree({kind:'gates',nm:'Awareness'},r,gr);
 ok(!off.ok&&off.why==='no_tree','a kind with no tree says so and keeps its own reading');
}

g('CX7 · same input, same tree, and reading it changes nothing');
{
 const r=load(HEAVY), gr=graphOf(r,'cascade-heavy');
 const snap=()=>JSON.stringify({c:S.charge,rp:S.replace,l:S.law,sq:W.map(n=>n.sq),
  r:[r.sabs,r.cxs,r.hys,r.sups].map(l=>l.map(x=>x.nm+x.w)),gn:gr.nodes.length,ge:JSON.stringify(gr.edges)});
 const before=snap();
 let same=true;
 selections(r,gr).forEach(sel=>{const a=JSON.stringify(cascadeTree(sel,r,gr)), b=JSON.stringify(cascadeTree(sel,r,gr)); if(a!==b)same=false;});
 ok(same,'every tree on '+HEAVY.nm+' is byte for byte the same when built twice');
 ok(snap()===before,'and the reading, the field and the graph are unchanged after');
 const t0=process.hrtime.bigint(); cascadeTree({kind:'character'},r,gr); const ms=Number(process.hrtime.bigint()-t0)/1e6;
 console.log('  one full tree from the character on '+HEAVY.nm+': '+ms.toFixed(2)+' ms (reported, not gated)');
}

g('CX8 · cascadeUp is navigation: one parent, one level up, no line');
{
 const r=load(TOM), gr=graphOf(r,'cascade-tomas'), bad=[];
 selections(r,gr).forEach(sel=>{
  const nd=cascadeSel(sel,r,gr); if(!nd)return;
  const up=cascadeUp(sel,r,gr); if(!up)return;
  const a=CASCADE_LV[nd.lv], b=CASCADE_LV[up.lv];
  if(!(b.idx<a.idx))bad.push(nd.key+' goes up to '+up.key+', which is not above it');
  if(Object.keys(up).some(k=>['lv','key','label','word'].indexOf(k)<0))bad.push(nd.key+' up carries more than a name');
  /* the parent's own tree holds the selection: going up and back down
     returns to where the person was */
  const back={saboteur:'sab',complex:'cx',hyper_complex:'hy',super_complex:'sup',mask:'mask',archetype:'arch',domain:'dom',fet:'fet',seat:'seat',core:'core',character:'character'}[up.lv];
  const pt=cascadeTree({kind:back,nm:up.label},r,gr);
  /* a law hangs off its point rather than sitting in the point's list, so
     what is under it, the held addresses there, is what the point holds */
  if(nd.lv==='law'){const mine=cascadeTree(sel,r,gr), there=new Set(pt.nodes.map(n=>n.key));
   if(!mine.nodes.slice(1).every(n=>there.has(n.key)))bad.push(nd.key+' holds an address its point '+up.key+' does not');}
  else if(pt.ok&&!pt.nodes.some(n=>n.key===nd.key||(n.lv==='fet'&&nd.lv==='fet'&&n.nm===nd.nm)))bad.push(nd.key+' is not under its own parent '+up.key);});
 ok(bad.length===0,'every selection on Tomas goes up one level to a parent that has it as a child'+(bad.length?': '+bad.slice(0,3).join(' | '):''));
 ok(cascadeUp({kind:'character'},r,gr)===null&&cascadeUp({kind:'core'},r,gr)===null,'the character and the core have no parent');
 const idl=W.filter(n=>n.b==='3rd Eye').sort((a,b)=>b.sq-a.sq)[0];
 ok(cascadeUp({kind:'addr',i:idl.i},r,gr,{tree:'body'}).key==='seat:3rd Eye','an address goes up to its point on the body tree, '+idl.k);
}

console.log('\n'+(F?'FAILED':'passed')+': '+P+' passed, '+F+' failed');
process.exit(F?1:0);
