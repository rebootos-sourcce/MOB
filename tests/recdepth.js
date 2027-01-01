/* The depth records gate, engine/data/recdepth.js. Run from tests/engine.js,
   which hands it its own ok() and group printer, or alone:

     node tests/recdepth.js

   WHAT IT HOLDS, 6 December. The owner asked for a four depth record for
   every item from the fetters up, with the inverted pattern and the inferred
   patterns beside each. The first layer is the nine child fetters CHILD
   carries and the named saboteurs SABDEF carries. So this gate holds four
   things. Every row of both tables has one record and no record names a row
   that is not there. Every record is structurally complete by the same
   judgeDepth tools/records.js scores the registry with, carries its inverted
   pattern with a source, and carries at least one inferred pattern with the
   reasoning that produced it. Every address and every complex a record names
   in its prose is what NODES, SAB_LIB, CODE_STRUCT and CODE_PARTS say at run
   time, so prose that a later change leaves behind fails here by name rather
   than standing as a second truth. And nothing outside the data file reads
   the table: it is reference, not copy, not a reading.

   NO COUNT IS TYPED HERE. Every number is read off the tables or the run.

   Checked against known bad cases: each check is run once on the real table,
   which must pass, and once on a copy broken in exactly the way it guards
   against, which must fail. */
const path=require('path'), fs=require('fs'), vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const {judgeDepth}=require(path.join(ROOT,'tools','records.js'));
const J=x=>JSON.stringify(x);
const EVC=['source-originated','practitioner-interpretation','editorial-hypothesis','unverified-empirical'];
const key=s=>String(s||'').replace(/^[Tt]he\s+/,'').toLowerCase().replace(/-/g,' ');

/* CODE_STRUCT, CODE_PARTS, SAB_LIB and RECDEPTH are not on the export list,
   and RECDEPTH must stay off it (RD4 holds that), so the built engine is run
   in a context of its own and the names are read off it, the way
   tools/records.js reads it. */
function tables(file){
 const ctx={console:{log(){},warn(){},error(){}}};
 vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
 const get=n=>vm.runInContext('typeof '+n+'==="undefined"?undefined:'+n,ctx);
 const T={};
 ['RECDEPTH','CHILD','SABDEF','SAB_LIB','NODES','CODE_STRUCT','CODE_PARTS'].forEach(n=>{T[n]=get(n);});
 return T;}

const strings=x=>{const a=[];(function w(v){if(typeof v==='string')a.push(v);else if(v&&typeof v==='object')Object.values(v).forEach(w);})(x);return a;};

/* RD1: the inventory. One record per CHILD row and per SABDEF code. */
function inventory(T,R){
 const want=T.CHILD.map(c=>'axis:'+c.nm).concat(Object.keys(T.SABDEF).map(k=>'sab:'+T.SABDEF[k].c));
 const have=Object.keys(R);
 return {missing:want.filter(k=>have.indexOf(k)<0),stray:have.filter(k=>want.indexOf(k)<0),
  misnamed:have.filter(k=>{const r=R[k];
   if(k.startsWith('axis:'))return r.nm!==k.slice(5);
   const nm=Object.keys(T.SABDEF).find(n=>T.SABDEF[n].c===k.slice(4));
   return !nm||key(r.nm)!==nm;})};}

/* RD2: every record, by the registry's own judge, plus the owner's two asks. */
function complete(R){
 const out=[];
 Object.keys(R).forEach(k=>{
  const j=judgeDepth(R[k]);
  if(j.errors.length)out.push(k+' refused: '+j.errors[0]);
  const low=Object.keys(j.o).filter(c=>j.o[c]<1);
  if(low.length)out.push(k+' short of '+low.join(' '));});
 return out;}
function asks(R){
 const out=[];
 Object.keys(R).forEach(k=>{
  const d3=R[k].d3||{}, iv=d3.inverted, inf=d3.inferred;
  if(!iv||typeof iv.pattern!=='string'||iv.pattern.length<60||!Array.isArray(iv.sources)||!iv.sources.length||EVC.indexOf(iv.evidence)<0)
   out.push(k+' has no sourced inverted pattern');
  if(!Array.isArray(inf)||!inf.length)out.push(k+' has no inferred pattern');
  else inf.forEach((p,i)=>{if(!p||typeof p.pattern!=='string'||p.pattern.length<60||typeof p.basis!=='string'||p.basis.length<40)
   out.push(k+' inferred '+i+' has no pattern or no basis');});});
 return out;}

/* RD3: the prose against the tables. An address is written "address N (Name)"
   and a structure "complex Xnn (Name), tagged R". A saboteur record may name
   an address that is not its own only where it says so: "NODES files address
   N" introduces another address on purpose, and "not one of its addresses"
   says the same. It may name a complex it is not part of only in a string that
   says it is in none ("No complex in canon.json contains"). */
function references(T,R){
 const out=[], N={}; T.NODES.forEach(n=>{N[n.i]=n;});
 const ADDR=/address (\d+) \(((?:[^()]|\([^()]*\))+)\)/gi;
 const CF=/address (\d+) \(((?:[^()]|\([^()]*\))+)\),? (?:(?:both |all |all three )?filed )?under (\w+)/gi;
 const CX=/(hyper )?complex (X\d\d) \(([^)]+)\)(?:, tagged ([RIG]))?/g;
 const parts=x=>(T.CODE_PARTS.find(p=>p[0]===x)||[0,[]])[1];
 Object.keys(R).forEach(k=>{
  const code=k.startsWith('sab:')?k.slice(4):null;
  const nm=code?Object.keys(T.SABDEF).find(n=>T.SABDEF[n].c===code):null;
  const lib=nm?T.SAB_LIB.find(l=>key(l.nm)===nm):null;
  strings(R[k]).forEach(s=>{
   for(const m of s.matchAll(ADDR)){
    const n=N[+m[1]];
    /* a research record keeps the name the row had when it was written (n.was, ADDR_NM) */
    if(!n||(n.k!==m[2]&&n.was!==m[2])){out.push(k+': '+m[0]+' is '+(n?n.k:'no address'));continue;}
    const own=lib&&lib.nids.indexOf(+m[1])>=0, said=/NODES files $/i.test(s.slice(0,m.index))||/not one of its addresses/.test(s);
    if(code&&!own&&!said)out.push(k+': '+m[0]+' is not one of its SAB_LIB addresses');}
   for(const m of s.matchAll(CF)){
    const n=N[+m[1]];
    if(n&&n.cf!==m[3]&&T.CHILD.some(c=>c.nm===m[3]))out.push(k+': '+m[0]+' is filed under '+n.cf);}
   for(const m of s.matchAll(CX)){
    const r=T.CODE_STRUCT.find(x=>x[0]===m[2]);
    if(!r||r[1]!==m[3]){out.push(k+': '+m[0]+' is '+(r?r[1]:'no structure'));continue;}
    if(r[2]!==(m[1]?'hyper_complex':'complex'))out.push(k+': '+m[0]+' is a '+r[2]);
    if(m[4]&&r[4]!==m[4])out.push(k+': '+m[0]+' is tagged '+r[4]);
    if(code&&!/No complex in canon\.json contains/.test(s)){
     const inIt=m[1]?parts(m[2]).some(c=>parts(c).indexOf(code)>=0):parts(m[2]).indexOf(code)>=0;
     if(!inIt)out.push(k+': '+m[0]+' does not contain '+code);}}});});
 return out;}

/* RD4: nothing reads it. Comments are stripped first: a comment naming the
   table is not a reader. ONE NAMED ROUTE, 6 December: engine/depthtext.js
   is the text lookup for both depth tables, left out of the app with them,
   and depthRegTables is the one place it names RECDEPTH. That body is blanked before the search, so the
   same file naming the table anywhere else, or any other file naming it, is
   still a reader. The voice gate holds the route's callers (check.py,
   NOT_COPY_ROUTES), so a renderer calling depthRegOf lapses the rule there. */
const ROUTE=/function depthRegTables\(\)\{[\s\S]*?\n return t;\}/;
function readers(){
 const src=path.join(ROOT,'atuned_src'), hits=[];
 (function walk(d){fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{
  const f=path.join(d,e.name);
  if(e.isDirectory())return walk(f);
  if(!/\.(js|html)$/.test(e.name)||f.endsWith(path.join('engine','data','recdepth.js')))return;
  const t=fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:])\/\/.*$/gm,'$1');
  const u=f.endsWith(path.join('engine','depthtext.js'))?t.replace(ROUTE,''):t;
  if(/\bRECDEPTH\b/.test(u))hits.push(path.relative(ROOT,f));});})(src);
 return hits;}

module.exports=function(E,ok,g){
 const T=tables(path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js')));
 const R=T.RECDEPTH;
 const copy=()=>JSON.parse(J(R));

 g('RD1 · one depth record per child fetter and per named saboteur, keyed by identity');
 ok(R&&typeof R==='object'&&Object.keys(R).length>0,'RECDEPTH is in the built engine');
 /* an engine from before the table, main at the day this landed, is the
    known bad case for the whole file: it fails here once, and the rest is
    not run against nothing */
 if(!R||typeof R!=='object')return;
 const inv=inventory(T,R);
 ok(!inv.missing.length,'every CHILD row and every SABDEF code has a record'+(inv.missing.length?'; missing '+inv.missing.join(', '):''));
 ok(!inv.stray.length,'no record names a row the tables do not hold'+(inv.stray.length?'; stray '+inv.stray.join(', '):''));
 ok(!inv.misnamed.length,'each record\'s name is its row\'s name'+(inv.misnamed.length?'; not: '+inv.misnamed.join(', '):''));
 const badInv=copy(); delete badInv[Object.keys(badInv)[0]]; badInv['sab:S99']=R[Object.keys(R)[1]];
 const bi=inventory(T,badInv);
 ok(bi.missing.length===1&&bi.stray.length===1,'known bad: a record dropped and one keyed to no row are both named, '+J(bi));

 g('RD2 · every record is four depths by the registry\'s own judge, with its inverted and inferred patterns');
 const c=complete(R);
 ok(!c.length,'every record scores every component full under judgeDepth and none is refused'+(c.length?'; '+c.slice(0,3).join('; '):''));
 ok(Object.keys(R).every(k=>R[k].reviewState==='draft'&&R[k].ownerApproved===false),
  'every record is a draft and none claims owner approval: approval moves only with the owner\'s name and date');
 const a=asks(R);
 ok(!a.length,'every record carries a sourced inverted pattern and at least one inferred pattern with its basis'+(a.length?'; '+a.slice(0,3).join('; '):''));
 const badA=copy(), k0=Object.keys(badA)[0]; badA[k0].d3.inferred=[{pattern:badA[k0].d3.inferred[0].pattern}];
 ok(asks(badA).length===1,'known bad: an inferred pattern with its basis taken out is named');
 const badC=copy(); badC[k0].d4.researchPasses.pop();
 ok(complete(badC).length===1,'known bad: a record with three research passes is short');
 const badO=copy(); badO[k0].ownerApproved=true;
 ok(complete(badO).some(x=>/refused/.test(x)),'known bad: a record claiming approval without a name and a date is refused');

 g('RD3 · every address and structure a record names is what the tables say today');
 const rf=references(T,R);
 ok(!rf.length,'every "address N (Name)" matches NODES and the saboteur\'s own SAB_LIB row, and every complex its CODE_STRUCT name, kind, tag and parts'+(rf.length?'; '+rf.slice(0,4).join('; '):''));
 const sab=Object.keys(R).find(k=>k.startsWith('sab:')&&strings(R[k]).some(s=>/address \d+ \(/.test(s)));
 const badR=copy(); badR[sab].d4.researchPasses=badR[sab].d4.researchPasses.map(p=>Object.assign({},p,{finding:p.finding.replace(/address (\d+) \(/,'address 112 (')}));
 ok(references(T,badR).some(x=>x.startsWith(sab)),'known bad: an address renamed in the prose is named, on '+sab);
 const cxk=Object.keys(R).find(k=>strings(R[k]).some(s=>/, tagged R/.test(s)));
 const badT=JSON.parse(J(R).split(', tagged R').join(', tagged I'));
 ok(references(T,badT).some(x=>/is tagged R/.test(x)),'known bad: canon.json\'s ruled tag flipped to inferred in the prose is named, first on '+cxk);
 const badM=copy(); const notIn=Object.keys(badM).find(k=>k.startsWith('sab:')&&((T.CODE_PARTS.find(p=>p[0]==='X05')||[0,[]])[1]).indexOf(k.slice(4))<0);
 badM[notIn].d3.inferred.push({pattern:'complex X05 (Machiavellian Tactics), tagged R, planted here as if it held this saboteur, which it does not.',basis:'A planted claim for the known bad case, never a record.'});
 ok(references(T,badM).some(x=>x.startsWith(notIn)&&/does not contain/.test(x)),'known bad: a complex named as holding a saboteur it does not hold is named, on '+notIn);

 g('RD4 · reference, not copy: nothing reads the table and no reading moves');
 const rd=readers();
 ok(!rd.length,'no file in atuned_src outside engine/data/recdepth.js and depthRegTables reads RECDEPTH'+(rd.length?'; read by '+rd.join(', '):''));
 ok(E.RECDEPTH===undefined,'the table is not on the engine\'s export list');
 ok(Object.keys(E.blankProfile('rd')).every(k=>!/depth|recdepth/i.test(k)),'a blank profile carries no depth record field');
};

if(require.main===module){
 let P=0,F=0;
 const E=require(path.resolve(process.env.ENGINE||path.join(ROOT,'engine.js')));
 module.exports(E,(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}},n=>console.log('\n'+n));
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);}
