'use strict';
// Reproduce computational reachability, never canonical or clinical validation.
// node tests/supercomplex-reachability.js
const E=require(require('node:path').resolve(process.env.ENGINE||'engine.js'));
let seed=20261130;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const pick=a=>a[Math.floor(rand()*a.length)], clone=x=>JSON.parse(JSON.stringify(x));
const c10=x=>Math.max(0,Math.min(10,x));
let assertions=0;
function check(x,msg){assertions++;if(!x)throw Error(msg);}
const codes=Array.from({length:6},(_,i)=>'K'+(i+1)).flatMap(k=>[k,k+'o']).sort(), all=[];
for(let i=0;i<codes.length;i++){
 check(!E.codeOf(E.codeName(codes[i])+' / '+E.codeName(codes[i])).ok,'self pair');
 for(let j=i+1;j<codes.length;j++){
  const k=codes[i]+'/'+codes[j];all.push(k);
  check(E.codeKind(k)==='family-pair','pair kind');
  check(E.codeOf(E.codeName(codes[i])+' / '+E.codeName(codes[j])).code===k,'forward alias');
  check(E.codeOf(E.codeName(codes[j])+' / '+E.codeName(codes[i])).code===k,'reverse alias');
 }
}
const found=new Set(), witnesses={};
let accepted=0, named=0, overlap=0;
for(let i=0;i<1000;i++){
 const p=E.blankProfile('synthetic-baseline');
 p.id='sc-baseline-'+i;
 const pe=E.PEOPLE[i%E.PEOPLE.length];
 p.soul={doms:pe.doms||[pe.dom],arcs:pe.arcs||[pe.a1,pe.a2],roots:pe.roots||[]};
 for(let j=0;j<6;j++){
  const mode=(i+j)%6;
  for(const c of E.CHILD){const x=rand(),y=rand();
   p.axes[c.nm]={held:mode===0?7+3*x:mode===1?10*x:mode===2?2*x:mode===3?4+6*x:mode===4?10*x:10*(x>.5),
    opp:mode===0?2*y:mode===1?7+3*y:mode===2?8+2*y:mode===3?6+4*y:mode===4?10*y:10*(y>.5)};}
  for(const l of Object.keys(p.laws))p.laws[l]=mode===2?10:mode===0?0:mode===1?8:10*rand();
  p.addr={};for(const n of E.NODES)if(n.i<=108&&rand()<.18)p.addr[n.i]=10*rand();
  const v=E.validateProfile(clone(p));check(v.ok,'profile validation');accepted++;
  const q=E.read(v.profile).reading, expected=[];
  for(let h=0;h+1<q.hys.length;h+=2){const a=q.hys[h],b=q.hys[h+1];if((a.w+b.w)/2>=5.6)expected.push([E.codeOfEntry(a).code,E.codeOfEntry(b).code].sort().join('/'));}
  const actual=q.sups.map(s=>{const c=E.codeOfEntry(s);check(c.ok&&all.includes(c.code),'resolved pair');
   check(s.parts.length===2&&Math.abs(s.w-(s.parts[0].w+s.parts[1].w)/2)<1e-9&&s.w>=5.6,'pair gate');
   found.add(c.code);return c.code;});
  check(new Set(actual).size===actual.length,'distinct pairs');
  check(JSON.stringify(actual)===JSON.stringify(expected),'rank coverage');
  const parts=q.hys.filter(h=>['K1','K2'].includes(E.codeOfEntry(h).code));
  const isNamed=parts.length===2&&(parts[0].w+parts[1].w)/2>=5.6;
  check(!!q.psychopathy===isNamed,'named gate');
  if(q.psychopathy){named++;check(q.psychopathy.inSups===actual.includes('K1/K2'),'named overlap');if(q.psychopathy.inSups)overlap++;}
 }
}
const baseline={accepted,assertions,observed:found.size,named,overlap,unobserved:all.filter(k=>!found.has(k))};
seed=20261131;
let evaluations=0;
function fresh(){
 const p=E.blankProfile('synthetic-target');p.id='sc-target';
 const pe=pick(E.PEOPLE);p.soul={doms:pe.doms||[pe.dom],arcs:pe.arcs||[pe.a1,pe.a2],roots:pe.roots||[]};
 for(const c of E.CHILD)p.axes[c.nm]={held:rand()<.6?7+3*rand():10*rand(),opp:rand()<.6?7+3*rand():10*rand()};
 for(const l of Object.keys(p.laws))p.laws[l]=8+2*rand();
 for(const n of E.NODES)if(n.i<=108&&rand()<.35)p.addr[n.i]=10*rand();
 return p;
}
function evaluate(p,k){
 evaluations++;const q=E.read(p).reading;
 if(q.sups.some(s=>E.codeOfEntry(s).code===k))return {fit:100,hit:true};
 const ns=k.split('/').map(E.codeName), i=q.hys.findIndex(h=>h.nm===ns[0]), j=q.hys.findIndex(h=>h.nm===ns[1]);
 function score(n){const h=q.hys.find(x=>x.nm===n);if(h)return 15+h.w;
  const cx=q.cxs.filter(x=>x.hcx===n);if(cx.length)return 5+Math.max(...cx.map(x=>x.w));
  const sb=q.sabs.filter(x=>x.hcx===n);return sb.length?Math.min(4.9,sb[0].w/3+sb.length):0;}
 return {fit:score(ns[0])+score(ns[1])+(i>=0&&j>=0?10-2*Math.abs(i-j)+(Math.floor(i/2)===Math.floor(j/2)?5:0):0),hit:false};
}
function mutate(p,k){
 const q=clone(p),ns=k.split('/').map(c=>E.codeName(c.replace(/o$/,'')));
 const ids=E.ALL_SAB.filter(s=>ns.includes(s.hcx)).flatMap(s=>s.nids);
 for(let t=0;t<1+Math.floor(rand()*4);t++){
  const v=rand();
  if(v<.44){const c=pick(E.CHILD).nm,f=pick(['held','opp']);q.axes[c][f]=rand()<.3?pick([0,3,6,8,10]):c10(q.axes[c][f]+(rand()-.5)*5);}
  else if(v<.8){const n=rand()<.75&&ids.length?pick(ids):1+Math.floor(rand()*108);q.addr[n]=rand()<.4?pick([0,10]):c10((q.addr[n]||0)+(rand()-.4)*7);}
  else if(v<.95){const l=pick(Object.keys(q.laws));q.laws[l]=rand()<.5?10:10*rand();}
  else{const pe=pick(E.PEOPLE);q.soul={doms:pe.doms||[pe.dom],arcs:pe.arcs||[pe.a1,pe.a2],roots:pe.roots||[]};}
 }
 return q;
}
for(const k of baseline.unobserved){
 outer:for(let restart=0;restart<24;restart++){
  let p=fresh(),e=evaluate(p,k);
  for(let it=0;it<130;it++){
   if(e.hit){const v=E.validateProfile(clone(p));if(v.ok){const q=E.read(v.profile).reading,s=q.sups.find(s=>E.codeOfEntry(s).code===k);
    if(s){found.add(k);witnesses[k]={restart,it,parts:s.parts.map(h=>({code:E.codeOfEntry(h).code,weight:h.w})),profile:v.profile};break outer;}}}
   const n=mutate(p,k),ne=evaluate(n,k);
   if(ne.fit>=e.fit||rand()<.035){p=n;e=ne;}
  }
 }
}
const out={baseline,evaluations,observed:found.size,unobserved:all.filter(k=>!found.has(k)),witnesses:Object.fromEntries(Object.entries(witnesses).map(([k,v])=>[k,{restart:v.restart,it:v.it,parts:v.parts}]))};
console.log(JSON.stringify(out,null,2));
if(process.env.SC_WITNESSES)require('node:fs').writeFileSync(process.env.SC_WITNESSES,JSON.stringify(witnesses,null,2));
