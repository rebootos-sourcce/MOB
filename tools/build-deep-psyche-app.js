#!/usr/bin/env node
'use strict';
/*
 * ATUNED source-of-truth Deep Psyche bridge for the shipped HTML app.
 * No independent labels, generated aliases, or asserted scoring weights.
 *
 * VALIDATES ALWAYS, WRITES ONLY WHEN GIVEN A PATH, 28 November. PR #232 had
 * BUILD.sh and BUILD-engine.sh call this to write engine/data/deep_psyche.js
 * and MANIFEST load it, with a Deep Psyche deck in ui/knowledge.js reading it.
 * Rebased onto main that build failed the voice gate
 * (.claude/skills/atuned-voice/check.py --objections), 77 abstract-word stops:
 * 71 in the projection's own strings, because the descriptions are a
 * reviewer's notes about the source ("The tuple's semantic status remains
 * unverified"), and six more in engine/data/compass.js, because the
 * projection's keys reviewStatus and crosswalk lapsed the not copy rules that
 * keep DESCENT's and CX_DEEP's research notes off the copy gates. The deck
 * also printed snake case statuses, private repository addresses and three
 * rows each for Knowledge, one per candidate list, and the domain count is
 * his open ruling. So the registry and this check land, and nothing ships
 * it yet: whoever wires a deck writes its reader-facing copy first. The deck
 * and drill as the branch had them are at 9c88ee24, ui/knowledge.js. */
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const registry=JSON.parse(fs.readFileSync(path.join(root,'docs/data/ATUNED_DEEP_PSYCHOLOGICAL_RECORD_REGISTRY_v1.json'),'utf8'));
const templates=JSON.parse(fs.readFileSync(path.join(root,'docs/data/ATUNED_DEEP_PSYCHOLOGICAL_TEMPLATE_CATALOG_v1.json'),'utf8'));
const by=new Map();
const kind=new Map(templates.templates.map(x=>[x.id,x]));
for(const r of registry.records){
 if(!r.id||by.has(r.id))throw Error('Duplicate/missing Deep Psyche ID: '+r.id);
 const t=kind.get(r.templateId);
 if(!t||t.kind!==r.kind)throw Error('Missing or mismatched template: '+r.id);
 for(const field of t.fields)if(r[field]===undefined||r[field]===null||r[field]==='')throw Error('Missing field '+field+' on '+r.id);
 by.set(r.id,r);
}
if(registry.records.length!==registry.recordCount)throw Error('Declared count differs from records');
for(const r of registry.records){
 for(const id of r.links||[]){
  const other=by.get(id);
  if(!other)throw Error('Dangling link '+r.id+' -> '+id);
  if(!(other.links||[]).includes(r.id))throw Error('Non-reciprocal link '+r.id+' -> '+id);
 }
}
const vm=require('node:vm');
function sourceTable(file,table){
 const src=fs.readFileSync(path.join(root,'atuned_src/engine/data',file),'utf8');
 return vm.runInNewContext(src+'\n'+table);
}
const ARCHDOM_SNAPSHOT=sourceTable('archdom.js','ARCHDOM_SNAPSHOT');
const SAB_PI_AS=sourceTable('canon.js','SAB_PI_AS');
const nativeArchNames=new Set(sourceTable('canon.js','ARCH').map(a=>a.nm));
function nativeNavigationCandidates(r) {
 const out=[];
 const add=(kind,name,field)=>{
  if(typeof name!=='string'||!name.trim())return;
  name=name.trim();
  const ref={kind,name,sourceField:field,evidenceStatus:'EXACT_LABEL_NAVIGATION_NOT_CANONICAL_EQUIVALENCE'};
  if(kind==='dom'){
   const word=ARCHDOM_SNAPSHOT.rows[r.archetypeName];
   const route=ARCHDOM_SNAPSHOT.words[word];
   if(route && word===name && route.nm && route.nm!==name){
    ref.targetName=route.nm;
    ref.evidenceStatus='Domain link / '+route.how;
   }
  }else if(kind==='arch'){
   const alias=Object.entries(ARCHDOM_SNAPSHOT.alias).find(([,value])=>value.as===name);
   if(alias){ref.targetName=alias[0];ref.evidenceStatus='Book alias / provisional';}
   // A source archetype outside the scored deck is not a missing alias.
   if(!nativeArchNames.has(ref.targetName||name))ref.nativeDeckStatus='SOURCE_ONLY_ARCHETYPE';
  }else if(kind==='sab' && name==='Controller' && SAB_PI_AS.Micromanager===name){
   ref.targetName='Micromanager';
   ref.evidenceStatus='S02 / need for control';
  }
  out.push(ref);
 };
 if(r.recordType==='archetype_candidate')add('arch',r.canonicalName,'archetype_candidate.canonicalName');
 if(r.recordType==='mapping_record') {
  add('arch',r.archetypeName,'mapping_record.archetypeName');
  add('sab',r.fetterLabel,'mapping_record.fetterLabel');
  const seat={root:'Root',sacral:'Sacral',solar:'Solar',heart:'Heart',
   throat:'Throat',eye:'3rd Eye',crown:'Crown'}[String(r.seatLabel||'').trim().toLowerCase()];
  add('seat',seat,'mapping_record.seatLabel');
  add('dom',r.domainTarget,'mapping_record.domainTarget');
 }
 return out;
}
/* Copy-safe delivery projection: the canonical research registry stays unchanged.
 * Count notation such as n=14 belongs in evidence, not in a person's drill.
 * This only changes copy-facing fields, never IDs, sourceRefs, links or
 * relationship evidence. The existing voice objections gate remains strict.
 */
function displayCopy(value){
 if(typeof value!=='string')return value;
 return value.replace(/\bn\s*=\s*14\b/g,'fourteen');
}
// The canonical registry retains the exact research claim. In the shipped
// projection only, express the visual-slot count in words; never imply
// that the fourteen positions are approved domain records.
function projectSourceClaims(r){
 const visualCountClaim='The Psyche Map visualization declares a Blueprint Domains layer with n=14. This supports fourteen visualization positions only; it does not supply fourteen canonical domain names or prove a fourteen-record denominator.';
 return (r.sourceClaims||[]).map(claim=>r.slotOnly&&claim===visualCountClaim?
  claim.replace('with n=14.','with a count of fourteen.'):claim);
}
const out={
 schema:'atuned.deep_psyche.shipped_app.v1',
 sourceRegistryVersion:registry.version,
 sourceRecordCount:registry.records.length,
 reviewDepth:4,
 records:registry.records.map(r=>({
  id:r.id,kind:r.kind,type:r.recordType,
  name:r.canonicalName||r.nm||r.id,
  family:r.fam||r.layer||'Deep Psyche',
  description:displayCopy(r.def||r.definition||''),
  body:displayCopy(r.body||r.definition||r.def||''),
  clear:displayCopy(r.sourceVersionSpecificDescription?.clearExpression||
    (Array.isArray(r.healthyExpression)?r.healthyExpression[0]:null)||null),
  distorted:displayCopy(r.sourceVersionSpecificDescription?.distortedExpression||
    (Array.isArray(r.decoherentExpression)?r.decoherentExpression[0]:null)||null),
  reviewStatus:r.status||null,
  sourceRefs:r.sourceRefs||[],
  sourceClaims:projectSourceClaims(r),
  relationships:r.relationships||[],
  nativeNavigationCandidates:nativeNavigationCandidates(r),
  relationshipAudit:r.relationshipAudit||null,
  depthReviewStatus:r.depthReviewStatus||null,
  linkedIds:r.links||[],
  parentId:r.parentId||null,
  displaySlotOnly:!!r.slotOnly,
  templateId:r.templateId,
  reviewPassCount:(r.depthReviewPasses||[]).length,
  canonStatus:r.canonicalStatus||null
 }))
};
if(out.records.some(r=>r.reviewPassCount!==4))throw Error('Every record requires four review passes');
for(const r of out.records) {
 if(!r.relationships.length)throw Error('Unmapped relationship provenance: '+r.id);
 // Every navigable pair needs its own typed evidence on this source row.
 // One unrelated relationship must never make an otherwise unproven link pass.
 for(const linkedId of r.linkedIds){
  if(!r.relationships.some(e=>
   (e.fromId===r.id&&e.toId===linkedId)||
   (e.toId===r.id&&e.fromId===linkedId)))
   throw Error('Link missing pair provenance: '+r.id+' -> '+linkedId);
 }
 for(const e of r.relationships) {
  if(!e.type||!e.fromId||!e.toId||!e.status||!e.sourceRef)
   throw Error('Relationship missing provenance: '+r.id);
  if(!by.has(e.fromId)||!by.has(e.toId))
   throw Error('Relationship target missing: '+r.id);
  if(e.fromId!==r.id&&e.toId!==r.id)
   throw Error('Relationship not attached to endpoint: '+r.id);
 }
}
const content='/* Generated by tools/build-deep-psyche-app.js; do not edit. */\nvar DEEP_PSYCHE='+JSON.stringify(out).replace(/</g,'\\u003c')+';\n';
if(content.includes('\u2014'))throw Error('Generated file contains em dash forbidden by build');
const dest=process.argv[2]?path.resolve(process.argv[2]):null;
if(dest)fs.writeFileSync(dest,content);
console.log(JSON.stringify({status:'PASS',output:dest,records:out.records.length,fullyAudited:out.records.filter(x=>x.reviewPassCount===4).length,visualOnly:out.records.filter(x=>x.displaySlotOnly).length,bytes:Buffer.byteLength(content)}));
