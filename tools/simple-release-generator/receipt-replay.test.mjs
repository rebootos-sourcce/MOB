// One successful generation per confirmed review receipt; no provider network.
import assert from 'node:assert/strict';
import './contract.js';
import {createReleaseService} from './service.mjs';
const C=globalThis.ATUNED;
let passed=0;const check=(label,ok)=>{assert.ok(ok,label);passed++};
const story='I hesitate because I expect criticism from synthetic reviewers.';
const review=Object.fromEntries(C.fields.map(k=>[k,'']));
Object.assign(review,{title:'Anticipating critique',coreStory:'Synthetic scenario of hesitating',centralBelief:'I should hide my ideas',status:'review',evidence:['I hesitate']});
const p={sections:C.LABELS.map((label,i)=>({label,statements:Array.from({length:50},(_,j)=>(i<2?'that I':'I know')+' synthetic proposition '+i+' example '+j)}))};
let nextId=0,generateCalls=0,repairCalls=0,mode='ok';
const service=createReleaseService(C,async(_prompt,_input,_schema,name)=>{
 if(name==='impression')return review;
 if(name==='practice'){generateCalls++;if(mode==='fail')throw Error('synthetic provider failed');return p}
 if(name==='repair'){repairCalls++;return {release:'that I can name this synthetic uncertainty.',reframe:'I know I can choose my response.'}}
 throw Error('unexpected provider route');
},{makeId:()=>String(++nextId),now:()=>10});
const a=(await service('/api/analyze',{story})).body;
check('first receipt issued',a.reviewId==='1');
const request={story,analysis:a,confirmed:true};
const first=await service('/api/generate',request);
check('first generation is successful',first.status===200&&C.validate(first.body)===first.body);
check('provider invoked only once',generateCalls===1);
const repeated=await service('/api/generate',request);
check('replayed receipt rejected',repeated.status===409);
check('replay does not call provider',generateCalls===1);
check('replay error asks for fresh discovery',repeated.body.error.includes('Discover'));
const rep=await service('/api/repair',{...request,practice:p,side:0,index:0,requestRepair:true});
check('post-generation targeted repair remains available',rep.status===200&&repairCalls===1);
check('repair does not reopen generation',generateCalls===1);
const b=(await service('/api/analyze',{story})).body;
check('new analysis gets new receipt',b.reviewId==='2');
check('new receipt can generate',(await service('/api/generate',{story,analysis:b,confirmed:true})).status===200&&generateCalls===2);
mode='fail';const c=(await service('/api/analyze',{story})).body;
check('failed generation is safe error',(await service('/api/generate',{story,analysis:c,confirmed:true})).status===422);
mode='ok';check('failed generation leaves receipt retriable',(await service('/api/generate',{story,analysis:c,confirmed:true})).status===200&&generateCalls===4);
check('successful retry cannot generate twice',(await service('/api/generate',{story,analysis:c,confirmed:true})).status===409&&generateCalls===4);
check('support gate cannot bypass receipt', (await service('/api/generate',{story,analysis:{...a,status:'support'},confirmed:true})).status===422);
console.log(JSON.stringify({passed,networkCalls:0,provider:'injected synthetic mock'}));
