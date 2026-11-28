#!/usr/bin/env node
'use strict';
/* Acceptance for the source-of-truth-to-shipped-app integration. */
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..');
const app=path.join(ROOT,'atuned_src');
/* The projection is not a shipped module yet (see the header of
   tools/build-deep-psyche-app.js for why), so this asks the tool for it in a
   scratch file and holds the registry and the projection, which is what the
   tool exists to keep honest. The deck and drill checks the branch carried
   went with the deck, and are at 9c88ee24 for whoever wires one. */
const os=require('os'),cp=require('child_process');
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'deep-psyche-'));
const projected=path.join(scratch,'deep_psyche.js');
cp.execFileSync(process.execPath,[path.join(ROOT,'tools/build-deep-psyche-app.js'),projected],{stdio:'ignore'});
const source=fs.readFileSync(projected,'utf8');
fs.rmSync(scratch,{recursive:true,force:true});
const scope={};vm.runInNewContext(source+';this.loaded=DEEP_PSYCHE;',scope,{timeout:5000});
const db=scope.loaded;
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'docs/data/ATUNED_DEEP_PSYCHOLOGICAL_RECORD_REGISTRY_v1.json'),'utf8'));
assert(db.records.length===registry.recordCount,'App count does not equal source registry');
assert(db.records.every(x=>x.templateId && x.reviewPassCount===4),'Incomplete app records');
assert(db.records.filter(x=>x.displaySlotOnly).length===14,'Visual slots not preserved');
assert(db.records.find(x=>x.id==='blueprint:personal-model'),'Blueprint model absent from app');
assert(db.records.find(x=>x.id==='consciousness:conceptual-group'),'Consciousness model absent from app');
assert(db.records.filter(x=>x.type==='v341_domain_candidate').length===19,'19 source domains missing');
assert(db.records.filter(x=>x.type==='archetype_candidate').length===18,'18 archetype candidates missing');
const nativeCandidates=db.records.flatMap(x=>x.nativeNavigationCandidates||[]);
assert(nativeCandidates.length===108,'Expected 108 source-derived native navigation candidates');
assert(nativeCandidates.filter(x=>x.kind==='seat').length===18,
 '18 documented ARCH18 seat pathways missing');
const aliases={Controller:'Micromanager',Outlaw:'Rebel',Healing:'Restoration',Love:'Connection',Communication:'Exchange',Destruction:'Dissolution',Architect:'Imperium'};
const routed=nativeCandidates.filter(x=>x.targetName);
assert.strictEqual(routed.length,10);
for(const ref of nativeCandidates){
 assert(ref.sourceField);
 if(ref.targetName)assert.strictEqual(ref.targetName,aliases[ref.name]);
 else assert.strictEqual(ref.evidenceStatus,'EXACT_LABEL_NAVIGATION_NOT_CANONICAL_EQUIVALENCE');
}
const by=new Map(db.records.map(x=>[x.id,x]));
/* Verify the real scored archetype roster rather than inventing aliases for
   source archetypes with no native card. Three occurrences per source name:
   the candidate itself, its ARCH18 tuple and its ARCHDOM mapping. */
const canonSource=fs.readFileSync(path.join(app,'engine/data/canon.js'),'utf8');
const archSource=canonSource.match(/const ARCH=\[[\s\S]*?\];/);
assert(archSource,'Native ARCH deck not found');
const nativeArch=vm.runInNewContext(archSource[0]+'\nARCH;');
const nativeArchNames=new Set(nativeArch.map(x=>x.nm));
assert.strictEqual(nativeArchNames.size,12,'Scored archetype roster changed; re-audit source-only routes');
const expectedSourceOnly=['Healer','Hero','Mentor','Orphan','Shadow','Shapeshifter'];
const sourceOnly=nativeCandidates.filter(x=>x.nativeDeckStatus==='SOURCE_ONLY_ARCHETYPE');
assert.strictEqual(sourceOnly.length,18,'Unresolved native occurrences must be explicitly classified');
for(const name of expectedSourceOnly){
 const entries=sourceOnly.filter(x=>x.name===name);
 assert.strictEqual(entries.length,3,'Expected three source-only occurrences for '+name);
 assert(entries.every(x=>x.kind==='arch'&&!x.targetName),'No invented native alias for '+name);
 assert(!nativeArchNames.has(name),'Re-audit source-only classification after deck expansion: '+name);
 const candidate=db.records.find(x=>x.type==='archetype_candidate'&&x.name===name);
 assert(candidate,'Missing accessible source record: '+name);
 const rows=db.records.filter(x=>(x.nativeNavigationCandidates||[]).some(ref=>ref.name===name&&ref.nativeDeckStatus==='SOURCE_ONLY_ARCHETYPE'));
 assert.strictEqual(rows.length,3);
 assert(rows.filter(x=>x.id!==candidate.id).every(x=>x.linkedIds.includes(candidate.id)),
  'Both mapping rows must retain a path to their source archetype: '+name);
}
for(const ref of nativeCandidates.filter(x=>x.kind==='arch')){
 assert.strictEqual(ref.nativeDeckStatus==='SOURCE_ONLY_ARCHETYPE',!nativeArchNames.has(ref.targetName||ref.name),
  'Source-only classification must match actual scored roster: '+ref.name);
}

/* The source registry retains literal research notes; the shipped drill
   must not present statistical sample notation as reader-facing copy. */
const displayFields=['description','body','clear','distorted'];
for(const record of db.records){
 for(const field of displayFields)
  assert(!/\bn\s*=\s*14\b/.test(record[field]||''),
   'Research notation leaked into displayed '+field+': '+record.id);
}
/* The known slot-count notation is research geometry, not a domain roster.
   The canonical text stays literal; only the delivered wording may change. */
const literalSlotClaim='The Psyche Map visualization declares a Blueprint Domains layer with n=14. This supports fourteen visualization positions only; it does not supply fourteen canonical domain names or prove a fourteen-record denominator.';
const readerSlotClaim='The Psyche Map visualization declares a Blueprint Domains layer with a count of fourteen. This supports fourteen visualization positions only; it does not supply fourteen canonical domain names or prove a fourteen-record denominator.';
let projectedClaims=0;
for(const original of registry.records){
 const delivered=by.get(original.id);
 assert(delivered,'Shipped app record missing: '+original.id);
 assert.deepStrictEqual(JSON.parse(JSON.stringify(delivered.relationships)),original.relationships,
  'Typed source relationship provenance lost: '+original.id);
 assert.deepStrictEqual(JSON.parse(JSON.stringify(delivered.sourceRefs)),original.sourceRefs,
  'Source citations lost: '+original.id);
 const expectedClaims=(original.sourceClaims||[]).map(claim=>{
  if(original.slotOnly&&claim===literalSlotClaim){projectedClaims++;return readerSlotClaim;}
  return claim;
 });
 assert.deepStrictEqual(JSON.parse(JSON.stringify(delivered.sourceClaims)),expectedClaims,
  'Unexpected modification of source claims: '+original.id);
 assert(!(delivered.sourceClaims||[]).some(claim=>/\bn\s*=\s*14\b/.test(claim)),
  'Research notation leaked into shipped source claims: '+original.id);
 assert(delivered.reviewStatus===original.status,'Source status mutated: '+original.id);
 assert(delivered.depthReviewStatus?.structuralStatus==='PASS',
  'Depth structural review missing: '+original.id);
}
assert.strictEqual(projectedClaims,14,'Exactly fourteen canonical visual-slot claims require projection');
/* Deliberately remove one pair's evidence while keeping other relationships.
   This must never be accepted as complete provenance. */
function missingPairProvenance(row,linkedId){
 return !row.relationships.some(e=>
  (e.fromId===row.id&&e.toId===linkedId)||
  (e.toId===row.id&&e.fromId===linkedId));
}
for(const row of db.records){
 for(const linkedId of row.linkedIds)
  assert(!missingPairProvenance(row,linkedId),'Pair provenance missing: '+row.id+' -> '+linkedId);
}
const manyLinks=db.records.find(row=>row.linkedIds.length>1);
assert(manyLinks,'Expected multi-link record for negative evidence fixture');
const deletedId=manyLinks.linkedIds[0];
const damaged={...manyLinks,relationships:manyLinks.relationships.filter(e=>
 !((e.fromId===manyLinks.id&&e.toId===deletedId)||
   (e.toId===manyLinks.id&&e.fromId===deletedId)))};
assert(damaged.relationships.length>0,'Negative fixture must retain unrelated evidence');
assert(missingPairProvenance(damaged,deletedId),
 'Negative fixture did not detect missing per-pair provenance');
for(const x of db.records){
 for(const link of x.linkedIds){
  const other=by.get(link);
  assert(other && other.linkedIds.includes(x.id),'Non-reciprocal app link '+x.id+' -> '+link);
 }
}
console.log(JSON.stringify({status:'PASS',sourceRecords:registry.recordCount,appRecords:db.records.length,fourPassRecords:db.records.filter(x=>x.reviewPassCount===4).length,domainRoster:19,archetypes:18,visualSlots:14},null,2));
