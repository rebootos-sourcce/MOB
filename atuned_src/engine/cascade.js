/* ============================================================
   THE CASCADE: WHATEVER IS SELECTED IS THE PARENT, AND ONLY ITS CHILDREN
   FOLLOW. Ruled 20 December, his words, on the Insight panel with 3rd Eye
   picked: "It should always cascade from parent to child. Whatever you have
   selected is the parent, and it does all the children down. Why would it do
   the children up? It just sounds like the inside engine itself needs rules
   in a system if it doesn't have it already."

   IT DID NOT HAVE THEM, AND THAT WAS THE DEFECT. The relations were all on
   file: the trace graph carries the stack as 'supports' edges, child to
   parent (TRACE_RULES, engine/trace.js), compute() carries each pattern's
   parts, and every address carries its point and its child emotion. What was
   missing was one rule that reads them in one direction. The rail's only
   chain builder, irChainFrom then tsChainLine (ui/inforail.js,
   ui/tracesummaryui.js), turned every selection into one address number and
   walked parents. A point is not an address, a pattern or a child emotion, so
   3rd Eye fell through to the heaviest saboteur in the whole reading and the
   panel under it climbed from Possession, a root address, through Diffuse
   Freezer to Power. The top half talked about the 3rd eye and the bottom half
   about the root. tests/cascade.js reproduces that against the real ui
   source before it checks this file.

   THE RULE, IN ONE SENTENCE. The selection is the root of its list, and the
   list holds only that root and what sits under it, heaviest first, never
   anything above it. cascadeKids is the one children function for every
   level and it only ever returns the level below. cascadeUp names the one
   parent for a "go up" control and carries no line: navigation, never
   content.

   TWO TREES THAT MEET AT THE ADDRESS. The stack, top to bottom, per the 23
   October ruling: character, domain, archetype, mask, super complex, hyper
   complex, complex, saboteur, child emotion, address. And the body: the core,
   a point, an address, with a law hanging off its point. idx is depth from
   the top of a tree, and the address carries the deepest idx of all so that
   "a child's idx is greater than its parent's" holds in both trees with one
   comparison. The child emotion sits between saboteur and address because
   grouping a saboteur's addresses by the emotion they run on is the one
   placement where every edge still goes down; an address with no child
   emotion on file (Entitlement) hangs straight off its saboteur, which is
   still down, rather than being dropped.

   HEAVIEST FIRST, BY THE FIELD EACH LEVEL ALREADY PRINTS. A pattern by the
   reading's w and ties in the reading's own order, insByW's rule. An address
   by sq. A child emotion by S.charge, insFets' rule. A point by how much it
   holds back, the inverse of r.seats' pass. A mask by the load traceAboveRead
   wrote on its node. An archetype, a domain and the character carry no
   weight of their own, so each is as heavy as the heaviest thing under it,
   and a tie falls to the reading's rank (primary before secondary) and then
   to the key, so the same input is the same tree byte for byte.

   A LOCKED LEVEL CUTS THE TREE THERE AND SAYS SO. The engine does not know
   the viewer's plan, so the host hands in o.sees(k), lockSees in the app,
   with the plan's keys sab, cx, hy and sup. A level it cannot see is never
   drawn and never skipped over: the walk stops at the parent and locked names
   the first level it hid, the same rule the Chain keeps today.

   ONE INDEX A BUILD. traceSummary builds its index per call and
   traceDescendants scans every edge per node, so a deep tree walked through
   them costs nodes times edges. cascadeIx reads g.edges once and every
   lookup after that is a property read.

   THE ENGINE MAY NOT TOUCH THE HOST and this file does not. It sits after
   engine/export.js and adds its names to what export.js left, as
   engine/charfield.js does. Nothing here writes to r, g, S or W.
   ============================================================ */
var CASCADE_LADDER=[
 {lv:'character',tree:'stack',idx:0,type:'character',kind:'character',word:'character'},
 {lv:'domain',tree:'stack',idx:1,type:'domain',kind:'dom',word:'domain'},
 {lv:'archetype',tree:'stack',idx:2,type:'archetype',kind:'arch',word:'archetype'},
 {lv:'mask',tree:'stack',idx:3,type:'mask',kind:'mask',word:'mask'},
 {lv:'super_complex',tree:'stack',idx:4,type:'super_complex',kind:'sup',word:'super complex',lock:'sup'},
 {lv:'hyper_complex',tree:'stack',idx:5,type:'hyper_complex',kind:'hy',word:'hyper complex',lock:'hy'},
 {lv:'complex',tree:'stack',idx:6,type:'complex',kind:'cx',word:'complex',lock:'cx'},
 {lv:'saboteur',tree:'stack',idx:7,type:'saboteur',kind:'sab',word:'saboteur',lock:'sab'},
 {lv:'fet',tree:'stack',idx:8,type:null,kind:'fet',word:'child emotion'},
 {lv:'core',tree:'body',idx:0,type:null,kind:'core',word:'core'},
 {lv:'seat',tree:'body',idx:1,type:null,kind:'seat',word:'point'},
 {lv:'law',tree:'body',idx:2,type:null,kind:'law',word:'law'},
 /* the leaf of both trees, so it carries the deepest idx of either */
 {lv:'addr',tree:'both',idx:9,type:'pattern',kind:'addr',word:'address'}];
var CASCADE_LV={}, CASCADE_OF_KIND={};
CASCADE_LADDER.forEach(function(L){CASCADE_LV[L.lv]=L; CASCADE_OF_KIND[L.kind]=L;});
/* the level each level's children sit at. A saboteur has two, because an
   address with no child emotion on file hangs off it directly */
var CASCADE_DOWN={character:['domain'],domain:['archetype'],archetype:['mask'],mask:['super_complex'],
 super_complex:['hyper_complex'],hyper_complex:['complex'],complex:['saboteur'],saboteur:['fet','addr'],
 fet:['addr'],addr:[],core:['seat'],seat:['addr'],law:['addr']};

/* the graph's 'supports' edges, both ways, read once. Each list is sorted
   by key so nothing downstream depends on the order edges were added in */
function cascadeIx(g){
 var kids={}, ups={}, node={};
 if(!g||!Array.isArray(g.edges))return {kids:kids,ups:ups,node:node};
 (g.nodes||[]).forEach(function(n){node[n.type+':'+n.id]=n;});
 g.edges.forEach(function(e){
  if(!e||e.edge!=='supports'||typeof e.from!=='string'||typeof e.to!=='string')return;
  (kids[e.to]=kids[e.to]||[]).push(e.from); (ups[e.from]=ups[e.from]||[]).push(e.to);});
 Object.keys(kids).forEach(function(k){kids[k].sort();});
 Object.keys(ups).forEach(function(k){ups[k].sort();});
 return {kids:kids,ups:ups,node:node};}

/* ANY SELECTION THE RAIL CAN HOLD, AS ONE NODE WITH ITS LEVEL NAMED, or null
   for a kind with no tree (gates, an imprint, the Compass, Balance, a pole).
   Those keep their own reading, untouched. The key is the graph's own key
   wherever the level is on the graph, so a node found here and a node found
   by walking the graph are the same node. */
function cascadeSel(sel,r,g){
 if(!sel||typeof sel!=='object')return null;
 var L=CASCADE_OF_KIND[sel.kind]; if(!L)return null;
 if(L.lv==='addr')return BY[sel.i]?{lv:'addr',key:'pattern:'+sel.i,i:+sel.i,label:BY[sel.i].k}:null;
 if(L.lv==='core')return {lv:'core',key:'core',label:'Core'};
 if(L.lv==='character'){
  var ck=null;
  if(g&&Array.isArray(g.nodes))g.nodes.forEach(function(n){if(!ck&&n.type==='character')ck=n.type+':'+n.id;});
  if(!ck&&r&&r.rec!=null)ck='character:'+r.rec;
  return ck?{lv:'character',key:ck,label:ck.slice(10)}:null;}
 if(typeof sel.nm!=='string'||!sel.nm)return null;
 if(L.lv==='fet')return {lv:'fet',key:'fet:'+sel.nm,nm:sel.nm,label:sel.nm};
 if(L.lv==='seat')return {lv:'seat',key:'seat:'+sel.nm,nm:sel.nm,label:sel.nm};
 if(L.lv==='law')return {lv:'law',key:'law:'+sel.nm,nm:sel.nm,label:sel.nm};
 return {lv:L.lv,key:L.type+':'+sel.nm,nm:sel.nm,label:sel.nm};}

/* is this node real on this reading. A pattern that is gone, a point or a
   law no table has, or a child emotion that is not one of the nine is not a
   root: the reading says so rather than drawing an empty tree under it */
function cascadeReal(node,r,ix){
 var L=CASCADE_LV[node.lv];
 if(L.lock)return !!insFind(r,L.kind,node.nm);
 if(node.lv==='addr')return !!BY[node.i];
 if(node.lv==='fet')return CHILD.some(function(c){return c.nm===node.nm;});
 if(node.lv==='seat')return BANDS.indexOf(node.nm)>=0;
 if(node.lv==='law')return SI.some(function(x){return x.nm===node.nm;});
 if(node.lv==='core')return true;
 return !!ix.node[node.key];}

/* THE FIGURE A NODE IS SORTED BY, and the field it is printed from where the
   level prints one: [fmtPct kind, value], or null. w is the sort key only. */
function cascadeWeigh(node,r,ix){
 var L=CASCADE_LV[node.lv];
 if(L.lock){var o=insFind(r,L.kind,node.nm); return o?{w:+o.w||0,fig:['chain',o.w],j:(r[INS_LIST[L.kind]]||[]).indexOf(o)}:{w:0,fig:null,j:Infinity};}
 if(node.lv==='addr'){var n=BY[node.i]; return {w:n?(+n.sq||0):0,fig:n?['weight',n.sq]:null,j:node.i};}
 if(node.lv==='fet'){var v=S.charge[node.nm]||0; return {w:v,fig:['charge',v],j:CHILD.map(function(c){return c.nm;}).indexOf(node.nm)};}
 if(node.lv==='seat'){var row=insSeatRow(r,node.nm), p=row?+row.pass:1;
  return {w:row?1-p:0,fig:row?['pass',row.pass]:null,j:BANDS.indexOf(node.nm)};}
 if(node.lv==='mask'){var m=ix.node[node.key]; return {w:m&&typeof m.w==='number'?m.w:0,fig:null,j:Infinity};}
 if(node.lv==='archetype'){var a=ix.node[node.key]; return {w:0,fig:null,j:a&&a.rank==='primary'?0:a&&a.rank==='secondary'?1:Infinity};}
 return {w:0,fig:null,j:Infinity};}

/* ONE CHILDREN FUNCTION FOR EVERY LEVEL. Down only: every node returned sits
   at a level CASCADE_DOWN names under this one, and none of them is read
   from a parent list. Unsorted here; cascadeTree sorts once it has weighed. */
function cascadeKids(node,r,g,ix){
 ix=ix||cascadeIx(g);
 var want=CASCADE_DOWN[node.lv]||[], out=[];
 var mk=function(lv,key,extra){var x={lv:lv,key:key}; for(var p in extra)x[p]=extra[p]; return x;};
 var addr=function(n){return mk('addr','pattern:'+n.i,{i:n.i,label:n.k});};
 if(node.lv==='core')return BANDS.map(function(b){return mk('seat','seat:'+b,{nm:b,label:b});});
 if(node.lv==='seat'||node.lv==='law'){
  var b=node.lv==='seat'?node.nm:((SI.filter(function(x){return x.nm===node.nm;})[0]||{}).b);
  return W.filter(function(n){return n.b===b&&n.sq>=SEAT_LOADED;}).map(addr);}
 if(node.lv==='fet'){
  /* inside a saboteur, the addresses of that saboteur that run on this
     emotion; as the root, every held address that runs on it */
  var pool=node.under?(ix.kids[node.under]||[]).filter(function(k){return /^pattern:[0-9]+$/.test(k);}).map(function(k){return BY[+k.slice(8)];})
   :W.filter(function(n){return (n.sq||0)>0;});
  return pool.filter(function(n){return n&&n.cf===node.nm;}).map(addr);}
 if(node.lv==='saboteur'){
  var seen={};
  (ix.kids[node.key]||[]).forEach(function(k){
   if(!/^pattern:[0-9]+$/.test(k))return; var n=BY[+k.slice(8)]; if(!n)return;
   if(n.cf){if(!seen[n.cf]){seen[n.cf]=1; out.push(mk('fet','fet:'+n.cf+'@'+node.key,{nm:n.cf,under:node.key,label:n.cf}));}}
   else out.push(addr(n));});
  return out;}
 var types=want.map(function(lv){return CASCADE_LV[lv].type;});
 (ix.kids[node.key]||[]).forEach(function(k){
  var t=k.slice(0,k.indexOf(':')), lv=null;
  CASCADE_LADDER.forEach(function(L){if(L.type===t&&types.indexOf(t)>=0)lv=L.lv;});
  if(lv)out.push(mk(lv,k,{nm:k.slice(t.length+1),label:k.slice(t.length+1)}));});
 return out;}

/* THE TREE, ROOT FIRST. Breadth first so a node reached twice (a super
   complex worn under two masks, an address under two saboteurs) sits at its
   shallowest place, once, with every edge into it kept. o.sees(lockKey)
   cuts at a locked level, o.deep caps depth, o.wide caps children a node and
   counts the rest in more. Never reads a parent. */
function cascadeTree(sel,r,g,o){
 o=o||{};
 var base={ok:false,root:null,nodes:[],edges:[],locked:'',why:''};
 if(!r||r.unread){base.why='unread'; return base;}
 var ix=cascadeIx(g), root=cascadeSel(sel,r,g);
 if(!root){base.why='no_tree'; return base;}
 var sees=typeof o.sees==='function'?o.sees:function(){return true;};
 var RL=CASCADE_LV[root.lv];
 if(RL.lock&&!sees(RL.lock)){base.why='locked'; base.locked=RL.lock; return base;}
 if(!cascadeReal(root,r,ix)){base.why='gone'; return base;}
 var deep=o.deep>0?o.deep:Infinity, wide=o.wide>0?o.wide:Infinity;
 var memo={};
 /* a node with no weight of its own is as heavy as the heaviest thing under
    it, read on the whole graph so a cap or a lock never reorders a row */
 var heft=function(nd,stack){
  if(memo[nd.key])return memo[nd.key];
  var x=cascadeWeigh(nd,r,ix);
  if(!x.w&&!x.fig&&!stack[nd.key]){stack[nd.key]=1;
   cascadeKids(nd,r,g,ix).forEach(function(c){var y=heft(c,stack); if(y.w>x.w)x.w=y.w;});
   delete stack[nd.key];}
  memo[nd.key]=x; return x;};
 var order=function(list){
  return list.map(function(c){var h=heft(c,{}); return {c:c,w:h.w,j:h.j};})
   .sort(function(a,b){return (b.w-a.w)||(a.j-b.j)||(a.c.key<b.c.key?-1:a.c.key>b.c.key?1:0);})
   .map(function(z){return z.c;});};
 var at={}, nodes=[], edges=[], locked='';
 var place=function(nd,depth,parent){
  var h=heft(nd,{}), L=CASCADE_LV[nd.lv];
  var row={key:nd.key,lv:nd.lv,idx:L.idx,tree:L.tree,word:L.word,label:nd.label!=null?String(nd.label):'',
   depth:depth,parent:parent,w:h.w,fig:h.fig,kids:[],more:0};
  if(nd.nm!=null)row.nm=nd.nm; if(nd.i!=null)row.i=nd.i; if(nd.under)row.under=nd.under;
  at[nd.key]=row; nodes.push(row); return row;};
 place(root,0,null);
 var frontier=[root];
 for(var d=0;frontier.length&&d<deep;d++){
  var next=[];
  frontier.forEach(function(nd){
   var row=at[nd.key], ks=order(cascadeKids(nd,r,g,ix));
   ks=ks.filter(function(c){
    var L=CASCADE_LV[c.lv];
    if(L.lock&&!sees(L.lock)){if(!locked)locked=L.lock; return false;}
    return true;});
   if(ks.length>wide){row.more=ks.length-wide; ks=ks.slice(0,wide);}
   ks.forEach(function(c){
    row.kids.push(c.key); edges.push({from:nd.key,to:c.key});
    if(!at[c.key]){place(c,d+1,nd.key); next.push(c);}});});
  frontier=next;}
 return {ok:true,root:root.key,nodes:nodes,edges:edges,locked:locked,why:locked?'locked_below':''};}

/* THE ONE PARENT, FOR A "GO UP" CONTROL. A key and a name and nothing to
   say about it: the panel re-roots on it when pressed, so whatever is shown
   about the parent is shown by the parent's own tree. In the stack an
   address goes up to its child emotion, a child emotion to the heaviest
   saboteur running on it, and a pattern to its heaviest parent on the graph;
   in the body a law and an address with o.tree 'body' go up to their point,
   and a point to the core. The character and the core have no parent. */
function cascadeUp(sel,r,g,o){
 o=o||{};
 var ix=cascadeIx(g), nd=cascadeSel(sel,r,g); if(!nd||!r||r.unread)return null;
 var heavy=function(keys,lv){
  var L=CASCADE_LV[lv], best=null, bw=-1, bj=Infinity;
  keys.forEach(function(k){var c={lv:lv,key:k,nm:k.slice(k.indexOf(':')+1)}, h=cascadeWeigh(c,r,ix);
   if(h.w>bw||(h.w===bw&&h.j<bj)){bw=h.w; bj=h.j; best=c;}});
  return best?{lv:best.lv,key:best.key,label:best.nm,word:L.word}:null;};
 if(nd.lv==='addr'){
  var n=BY[nd.i];
  if(o.tree==='body')return {lv:'seat',key:'seat:'+n.b,label:n.b,word:'point'};
  if(n.cf)return {lv:'fet',key:'fet:'+n.cf,label:n.cf,word:'child emotion'};
  return heavy((ix.ups[nd.key]||[]).filter(function(k){return /^saboteur:/.test(k);}),'saboteur');}
 if(nd.lv==='fet'){
  var sabs={};
  W.forEach(function(n){if(n.cf!==nd.nm)return;
   (ix.ups['pattern:'+n.i]||[]).forEach(function(k){if(/^saboteur:/.test(k))sabs[k]=1;});});
  return heavy(Object.keys(sabs).sort(),'saboteur');}
 if(nd.lv==='law'){var b=(SI.filter(function(x){return x.nm===nd.nm;})[0]||{}).b; return b?{lv:'seat',key:'seat:'+b,label:b,word:'point'}:null;}
 if(nd.lv==='seat')return {lv:'core',key:'core',label:'Core',word:'core'};
 if(nd.lv==='core'||nd.lv==='character')return null;
 var i=CASCADE_LV[nd.lv].idx, up=CASCADE_LADDER.filter(function(L){return L.tree==='stack'&&L.idx===i-1;})[0];
 if(!up||!up.type)return null;
 return heavy((ix.ups[nd.key]||[]).filter(function(k){return k.indexOf(up.type+':')===0;}),up.lv);}

if(typeof module!=='undefined'&&module.exports){
 Object.assign(module.exports,{CASCADE_LADDER:CASCADE_LADDER, CASCADE_LV:CASCADE_LV, CASCADE_DOWN:CASCADE_DOWN,
  cascadeIx:cascadeIx, cascadeSel:cascadeSel, cascadeKids:cascadeKids, cascadeTree:cascadeTree, cascadeUp:cascadeUp});}
