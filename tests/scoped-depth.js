#!/usr/bin/env node
'use strict';
/* Content gate: inventory identity, source excerpts, review status, four
 * distinguishable passes and preservation of the other seat's records. */
const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const root=path.resolve(__dirname,'..'),folder=path.join(root,'records/depth');
const files=['generated-overshot-saboteurs.json','hyper-complexes.json','descent-ladder.json','masks.json','archetypes.json','domains.json','celestial-lines.json',
 'laws-of-action.json','compass-poles.json','circles.json','governors.json','blueprint-inversions.json','cascade.json'];
const book=fs.readFileSync(path.join(root,'index.html'),'utf8').split('\n');
const bookHash=cp.execFileSync('git',['hash-object','index.html'],{cwd:root,encoding:'utf8'}).trim();
assertBook();
function assertBook(){if(bookHash!=='24dea9c95112fe83073e58ef4cb14d7eb5de9928')throw Error('Manuscript edition changed: recheck every book citation');}
const expected={
 'generated-overshot-saboteurs.json':new Set(['Saboteur, generated','Saboteur, overshot']),
 'hyper-complexes.json':new Set(['Hyper complex, family','Hyper complex, overshoot']),
 'descent-ladder.json':new Set(['Descent (complex)','Descent (hyper complex)','Descent (circle governor)','Descent (inversion)','Descent (super complex)']),
 'masks.json':new Set(['Mask']), 'archetypes.json':new Set(['Archetype']),
 'domains.json':new Set(['Domain']), 'celestial-lines.json':new Set(['Blueprint line']),
 'laws-of-action.json':new Set(['Law of action (gate)']), 'compass-poles.json':new Set(['Compass pole and recipe']),
 'circles.json':new Set(['Circle of the descent']), 'governors.json':new Set(['Governor corner']),
 'blueprint-inversions.json':new Set(['Blueprint inversion']), 'cascade.json':new Set(['Cascade state'])
};
const context=vm.createContext({console:{log(){},warn(){},error(){}}});
vm.runInContext(fs.readFileSync(path.join(root,'engine.js'),'utf8'),context);
const table=n=>vm.runInContext(n,context);
const recordsFile=path.join(root,'tools/records.js');
const snap=()=>{
 const filename=path.join('/tmp','atuned-scoped-depth-'+process.pid+'.json');
 try{cp.execFileSync(process.execPath,[recordsFile,'--drafts',folder,'--json',filename],{cwd:root,stdio:'pipe'});return JSON.parse(fs.readFileSync(filename,'utf8'));}
 finally{fs.rmSync(filename,{force:true});}
};
let errors=[];const assert=(test,msg)=>{if(!test)errors.push(msg);};
const all={},ownership={};
for(const f of files){
 const data=JSON.parse(fs.readFileSync(path.join(folder,f),'utf8'));
 for(const [id,x] of Object.entries(data.records||{})){
  assert(!all[id],`duplicate ${id}`);all[id]=x;ownership[id]=f;
  assert(x.reviewState==='draft'&&x.ownerApproved===false,`${id}: draft/approval boundary`);
  assert(!('joins' in x)&&!('joins' in (x.d2||{})),`${id}: duplicated engine joins`);
  assert(x.sourceStatus==='inferred'||x.sourceStatus==='source-defined',`${id}: missing inference status`);
  assert(x.sourceEvidence?.length>0,`${id}: missing quote evidence`);
  for(const p of x.d1.provenance||[]){
   if(!p.source.startsWith('rebootos-sourcce/MOB-Manuscript'))continue;
   const m=p.source.match(/index\.html ([0-9a-f]{40}) L(\d+)-L\d+: (".*")$/);
   assert(!!m&&m[1]===bookHash,`${id}: manuscript hash or citation malformed`);
   if(m){const quote=JSON.parse(m[3]);assert(book[Number(m[2])-1]?.includes(quote),`${id}: manuscript quotation drift at ${m[2]}`);}
  }
  for(const e of x.sourceEvidence||[]){
   assert(fs.existsSync(path.join(root,e.source)),`${id}: unavailable source ${e.source}`);
   let source=table(e.table),v;
   // A row is found by its nm, or by its k where the table has no nm
   // (MIRROR, PATHS, HOME_POLES and TEACHER_RECIPES key a pole by k).
   if(Array.isArray(source))v=source.find(r=>r.nm===e.key)||source.find(r=>r.nm===undefined&&r.k===e.key);
   else v=source[e.key];
   v=e.field==='value'?v:e.field.split('.').reduce((o,k)=>o?.[k],v);
   assert(String(v).trim()===e.quote,`${id}: source excerpt drift (${e.table}/${e.key}/${e.field})`);
   const prose=[x.d1.definition,x.d2.opposite,x.d3.trigger,x.d3.move,x.d3.payoff,x.d3.cost,x.d3.scene,x.d3.inversion,...x.d4.researchPasses.map(p=>p.finding)];
   assert(prose.some(s=>s?.includes(e.quote)),`${id}: canonical quote not used in record`);
  }
  const passes=x.d4?.researchPasses||[];
  assert(passes.length===4&&passes.every((p,i)=>p.pass==='p'+(i+1)),`${id}: four ordered passes`);
  assert(passes.every(p=>p.finding.length>=300&&p.sources.length>=1),`${id}: short or unsourced pass`);
  assert(x.d3?.counterexamples?.some(e=>e.kind==='healthy'||e.kind==='other-cause'),`${id}: no counterexample`);
  assert(x.d4?.disconfirmers?.length>=2,`${id}: fewer than two disconfirmers`);
 }
}
const out=snap(),inventory=new Map(out.map(r=>[r.id,r]));
for(const [id,f] of Object.entries(ownership)){
 const r=inventory.get(id);assert(r,`${id}: missing from engine inventory`);
 if(r){assert(expected[f].has(r.cat),`${id}: category ${r.cat} outside ${f}`);
 assert(r.depth.D3==='P'&&r.depth.D4==='P',`${id}: incomplete D3/D4`);
 assert(r.depthFrom==='draft'&&!r.ownerApproved,`${id}: leaked into approved canon`);}
}
for(const [f,cats] of Object.entries(expected)){
 for(const r of out.filter(r=>cats.has(r.cat)))assert(ownership[r.id]===f,`${r.id}: category missing from ${f}`);
}
const scoped=out.filter(r=>ownership[r.id]),missing=out.filter(r=>!ownership[r.id]);
assert(scoped.length===Object.keys(all).length,'draft identity collision');
assert(missing.every(r=>!r.id.startsWith('sab:S.')&& !r.id.startsWith('over:')),'generated category escaped inventory');
assert(!Object.keys(all).some(id=>id.startsWith('node:')||/^sab:S\d/.test(id)),'touched fetter or named saboteur scope');
/* THE ENGINE CARRIES EXACTLY THESE, AND SAYS EACH IS A DRAFT. 6 December.
 * Until then this gate checked 206 files the product never loaded, and
 * tools/records.js --gate read 0 of 404 beside a green run here. The files
 * now reach the engine as RECDEPTH_SCOPED (tools/build-recdepth-scoped.js),
 * so a file edited without a rebuild, or a record the engine looks up as
 * anything but a draft, fails here by name. */
const genMod=require(path.join(root,'tools/build-recdepth-scoped.js')),gen=genMod.build();
assert(fs.readFileSync(path.join(root,'atuned_src/engine/data/depthkeys.js'),'utf8')===genMod.buildKeys(gen.all),
 'engine/data/depthkeys.js is stale against the two depth tables: run node tools/build-recdepth-scoped.js and rebuild');
for(const id of Object.keys(all))assert(table('depthRegState('+JSON.stringify(id)+')')==='draft',`${id}: DEPTH_KEYS does not carry it as a draft`);
assert(fs.readFileSync(path.join(root,'atuned_src/engine/data/recdepth_scoped.js'),'utf8')===gen.text,
 'engine/data/recdepth_scoped.js is stale against records/depth/: run node tools/build-recdepth-scoped.js and rebuild');
const engKeys=Object.keys(table('RECDEPTH_SCOPED')).sort();
assert(JSON.stringify(engKeys)===JSON.stringify(Object.keys(all).sort()),'engine.js RECDEPTH_SCOPED carries '+engKeys.length+' keys, the files '+Object.keys(all).length+': rebuild');
for(const id of Object.keys(all)){
 const d=table('depthRegOf('+JSON.stringify(id)+')');
 assert(d&&d.table==='RECDEPTH_SCOPED'&&d.draft===true&&d.approved===false&&d.reviewState==='draft',`${id}: depthRegOf does not answer it as a draft from RECDEPTH_SCOPED`);
}
assert(table('depthRegCollide()').length===0,'a key is carried by both RECDEPTH and RECDEPTH_SCOPED');
/* The text lookups, engine/depthtext.js, are left out of the app and off the
 * export list, so they are held here, in engine.js's own context. */
assert(table('depthRegTables().map(t=>t.nm).join()')==='RECDEPTH,RECDEPTH_SCOPED','engine.js does not carry both depth tables');
{const nm=table('depthRegOf("sab:S06")'),ax=table('depthRegOf("axis:Fear")');
 assert(nm&&nm.table==='RECDEPTH'&&nm.draft&&ax&&ax.table==='RECDEPTH'&&ax.draft,'a named saboteur and a child fetter are not found in RECDEPTH as drafts');}
assert(table('depthRegOf("no such key")')===null&&table('depthRegOf(42)')===null,'an unknown key or a non string answers something');
assert(table('(function(){var a=depthRegOf("hcx:Collapse");a.rec.d1.definition="changed";return depthRegOf("hcx:Collapse").rec.d1.definition!=="changed";})()'),'depthRegOf hands out the table, not a copy');
/* approval is the three fields judgeDepth asks for, never ownerApproved alone */
assert(table(`(function(){var T=RECDEPTH_SCOPED,b=JSON.parse(JSON.stringify(T["hcx:Collapse"]));
 T["zz:probe"]=Object.assign({},b,{ownerApproved:true});var h=depthRegOf("zz:probe");
 T["zz:probe"]=Object.assign({},b,{ownerApproved:true,reviewState:"owner-approved",approvedBy:"owner",approvedOn:"2026-12-06"});
 var f=depthRegOf("zz:probe");delete T["zz:probe"];return h.draft&&!h.approved&&f.approved&&!f.draft;})()`),
 'ownerApproved alone answers approved, or the full approval does not');
if(errors.length){errors.forEach(x=>console.error('FAIL '+x));process.exit(1);}
const pass=scoped.filter(r=>r.pass).length;
console.log(`scoped depth gate: ${scoped.length}/${scoped.length} records have source-checked drafts, ${pass} pass all four inventory depths, ${scoped.length-pass} need upstream joins, ${missing.length} records outside this scope, 0 owner approved`);
