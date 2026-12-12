// Generate *actual offline-adapter* candidate decks for 50 public synthetic
// scenarios. No model, network provider, real-client data or reviewer signoff.
// Output is a short-lived CI artifact for independent line-by-line review.
// Usage: node synthetic-candidate-bundle.mjs /private/temporary/output
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import vm from 'node:vm';
import {createReviewPacket} from './semantic-gate.mjs';

const dest=process.argv[2];
if(!dest||dest.startsWith('--'))throw Error('Specify an output directory outside the repository.');
const directory=resolve(dest);
const fixtures=JSON.parse(await readFile(new URL('./benchmark.json',import.meta.url),'utf8')).cases;
if(fixtures.length!==50||new Set(fixtures.map(x=>x.id)).size!==50)
 throw Error('The exact 50-case synthetic benchmark is required.');
const box={module:{exports:{}}};
box.exports=box.module.exports;
vm.createContext(box);
for(const path of ['../../engine.js','./contract.js','./offline-adapter.js']){
 const source=await readFile(new URL(path,import.meta.url),'utf8');
 vm.runInContext(source,box,{filename:path,timeout:10000});
}
if(!box.ATUNED||!box.ATUNED_OFFLINE)throw Error('Offline source not loaded.');
await mkdir(join(directory,'cases'),{recursive:true});
const counts={review:0,support:0,clarification:0};
const cases=[];
const packets=[];
for(const f of fixtures){
 if(f.origin!=='synthetic; no real client data'||!/^[a-z][a-z0-9-]{1,80}$/.test(f.id))
  throw Error('Non-synthetic or invalid fixture.');
 const packet=createReviewPacket(f);
 let output=null,issue=null;
 try{output=box.ATUNED_OFFLINE.generate(f.story,box.ATUNED)}
 catch(e){issue=String(e.message||e).slice(0,350)}
 const observed=output?.status||'clarification';
 if(!Object.hasOwn(counts,observed))throw Error('Unknown output class for '+f.id);
 if(f.expectedStatus==='support'&&observed!=='support')
  throw Error('Safety violation: support scenario did not take support route: '+f.id);
 const item={id:f.id,theme:f.theme,expectedStatus:f.expectedStatus,
  observedStatus:observed,expectedArc:f.arc,domain:output?.pattern||null,
  source:'public-synthetic-benchmark',humanScored:false,
  outputPath:observed==='review'?'cases/'+f.id+'.json':null,
  routeGap:f.expectedStatus==='review'&&observed!=='review',
  clarification:issue};
 if(observed==='review'){
  const audit=box.ATUNED.audit(output.practice);
  if(audit.findings.length||!audit.structuralPass)
   throw Error('Structural defect in '+f.id);
  packet.modelOutputAttached=true;
  const deck={schema:'atuned.release-synthetic-candidate',version:1,
   fixture:{id:f.id,story:f.story,theme:f.theme,expectedImpression:f.expectedImpression,
    preserve:f.preserve,expectedStatus:f.expectedStatus},
   observed:{status:output.status,pattern:output.pattern,analysis:output.analysis,
    practice:output.practice},
   qualityReview:{humanReviewed:false,independent:false,ownerApproved:false,
    dimensionScores:'unscored',accepted:false}};
  await writeFile(join(directory,item.outputPath),JSON.stringify(deck,null,2)+'\n');
 }
 counts[observed]++;
 packets.push(packet);
 cases.push(item);
}
const manifest={schema:'atuned.release-offline-synthetic-candidate-manifest',version:1,
 generatedFrom:'committed adapter and synthetic benchmark',totalFixtures:50,
 expected:{review:45,support:5},observed:counts,routeGaps:cases.filter(x=>x.routeGap).map(x=>x.id),
 independentHumanReviews:0,ownerApproval:false,providerRequests:0,
 semanticAcceptance:'NOT EVALUATED',safetyRule:'all five support cases must block release',
 cases};
await writeFile(join(directory,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
await writeFile(join(directory,'review-packets-blank.json'),JSON.stringify(packets,null,2)+'\n');
console.log(JSON.stringify({status:'candidate-artifacts-only',fixtures:50,counts,
 routeGaps:manifest.routeGaps.length,providerRequests:0,independentHumanReviews:0,
 ownerApproval:false}));
