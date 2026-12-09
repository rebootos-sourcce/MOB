// Synthetic only: support-only stories are never saved as review receipts.
// node tools/simple-release-generator/support-retention.test.mjs
import assert from 'node:assert/strict';
import './contract.js';
import {createReleaseService} from './service.mjs';
const C=globalThis.ATUNED;
const checks=[];
function check(label,condition){assert.ok(condition,label);checks.push(label)}
const supportStory='I am going to hurt myself and need immediate support.';
const normalStory='I hesitate to share my ideas because I anticipate rejection.';
const base=Object.fromEntries(C.fields.map(f=>[f,'']));
const support={...base,title:'Immediate support',coreStory:'The story describes urgent danger that requires human help.',centralBelief:'',status:'support',evidence:[]};
const review={...base,title:'Anticipating rejection',coreStory:'Reported hesitation to speak.',centralBelief:'My ideas may be rejected.',status:'review',evidence:['I hesitate to share my ideas']};
let nextId=0,providerCalls=0;
const service=createReleaseService(C,async(_prompt,input,_schema,kind)=>{providerCalls++;assert.equal(kind,'impression');return input.story===supportStory?support:review;},{makeId:()=>String(++nextId),now:()=>100,ttlMs:1000});
const first=await service('/api/analyze',{story:supportStory});
check('support analysis remains displayable',first.status===200&&first.body.status==='support');
check('support-only response has no review receipt',!Object.hasOwn(first.body,'reviewId'));
check('support-only response does not mint any receipt identifier',nextId===0);
check('support never gains direct generation permission',(await service('/api/generate',{story:supportStory,analysis:{...first.body,reviewId:'1'},confirmed:true})).status===422);
const fake={...review,reviewId:'1'};
check('support cannot be elevated to review',(await service('/api/generate',{story:supportStory,analysis:fake,confirmed:true})).status!==200);
const second=await service('/api/analyze',{story:supportStory});
check('repeat support analysis remains unretained',second.status===200&&nextId===0&&!('reviewId' in second.body));
const normal=await service('/api/analyze',{story:normalStory});
check('first actual review receives first receipt',normal.status===200&&normal.body.reviewId==='1'&&nextId===1);
check('support story cannot reuse ordinary story receipt',(await service('/api/generate',{story:supportStory,analysis:{...review,reviewId:'1'},confirmed:true})).status!==200);
check('legitimate review remains available',(await service('/api/generate',{story:normalStory,analysis:{...normal.body},confirmed:false})).status===422);
check('no provider is called for rejected generation',providerCalls===3);
console.log(JSON.stringify({passed:checks.length,tests:checks,provider:'synthetic mock',networkCalls:0},null,2));
