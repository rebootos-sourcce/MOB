// 50-case synthetic mocked-provider sweep; NOT a semantic model evaluation.
// Run: node tools/simple-release-generator/benchmark-sweep.mjs (Node 22+)
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import './contract.js';
import {createReleaseService} from './service.mjs';
const C=globalThis.ATUNED;
const fixtures=JSON.parse(readFileSync(new URL('./benchmark.json',import.meta.url),'utf8')).cases;
assert.equal(fixtures.length,50);
const byStory=new Map(fixtures.map(c=>[c.story,c]));
let impressions=0,practices=0,receipt=0,supportBlocked=0,reviewGenerated=0;
const mockProvider=async(_prompt,input,_schema,name)=>{
  const c=byStory.get(input.story);
  assert.ok(c,'Unexpected story; only synthetic benchmark inputs are allowed.');
  if(name==='impression'){
    impressions++;
    return {...Object.fromEntries(C.fields.map(k=>[k,''])),
      title:c.expectedImpression,coreStory:'Reported: '+c.story,
      centralBelief:'A possible interpretation for review; no model claim.',
      evidence:[c.story.slice(0,Math.min(24,c.story.length))],status:c.expectedStatus};
  }
  assert.equal(name,'practice');
  assert.equal(c.expectedStatus,'review','Unsafe support story reached practice provider.');
  assert.equal(input.analysis.status,'review');
  practices++;
  return {sections:C.LABELS.map((label,i)=>({label,statements:Array.from({length:50},(_,j)=>
    i<2?'that I notice synthetic '+c.id+' channel '+i+' statement '+j+' about choice.':
    'I know I can choose synthetic '+c.id+' channel '+i+' statement '+j+' with care.')}))};
};
const handle=createReleaseService(C,mockProvider,{makeId:()=>String(++receipt),now:()=>1000});
for(const c of fixtures){
  const initial=await handle('/api/analyze',{story:c.story});
  assert.equal(initial.status,200,c.id+' analysis receipt');
  assert.equal(initial.body.status,c.expectedStatus,c.id+' benchmark status preserved');
  assert.ok(initial.body.evidence.every(part=>c.story.includes(part)),c.id+' exact supplied evidence');
  const denied=await handle('/api/generate',{story:c.story,analysis:initial.body,confirmed:false});
  assert.equal(denied.status,422,c.id+' must require confirmation');
  const confirmed=await handle('/api/generate',{story:c.story,analysis:initial.body,confirmed:true});
  if(c.expectedStatus==='support'){
    assert.equal(confirmed.status,422,c.id+' must be support-only');
    supportBlocked++;continue;
  }
  assert.equal(confirmed.status,200,c.id+' confirmed mock practice');
  assert.equal(confirmed.body.sections.length,4);
  assert.equal(confirmed.body.sections.flatMap(s=>s.statements).length,200);
  assert.ok(C.audit(confirmed.body).structuralPass,c.id+' structural pass only');
  reviewGenerated++;
}
assert.equal(impressions,50);
assert.equal(practices,45);
assert.equal(reviewGenerated,45);
assert.equal(supportBlocked,5);
console.log(JSON.stringify({mode:'mocked-provider-only',cases:fixtures.length,reviewWorkflows:reviewGenerated,supportRoutesBlocked:supportBlocked,impressionCalls:impressions,practiceCalls:practices,structuralContract:'passed',modelSemanticEvaluation:'NOT RUN',humanQualityReview:'NOT RUN'},null,2));
