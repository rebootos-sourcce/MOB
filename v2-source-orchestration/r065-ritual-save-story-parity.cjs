'use strict';
// R065 residual implementation candidate. No runtime writes by default.
// Claude owns integration; --apply is for a reviewed, agreed file lease only.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const rp='atuned_src/ui/ritual.js',fp='v2-source-orchestration/r061-ritual-graph-refusal.cjs';
const old=fs.readFileSync(rp,'utf8');
const sha=s=>crypto.createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
assert.equal(sha(old),'bb8eadab8dc6b42f7041c27f0993594838c4973d','ritual.js changed; review/rebase candidate rather than overwriting shared source');
function replace(s,a,b){assert.equal(s.split(a).length,2,'unique anchor required: '+a);return s.replace(a,b);}
const proposed=replace(replace(old,
 'var P=q.p.practice,owner=q.owner,prior=owner.practice,at=new Date().toISOString(),event=row.event;',
 'var P=q.p.practice,owner=q.owner,prior=owner.practice,at=new Date().toISOString(),event=row.event;\n var storyBefore=JSON.stringify(q.p.story.entries);'),
 'if(ok&&saved&&saved.owner===owner&&JSON.stringify(saved.p.practice)===JSON.stringify(P)){',
 'if(ok&&saved&&saved.owner===owner&&JSON.stringify(saved.p.practice)===JSON.stringify(P)&&\n  JSON.stringify(saved.p.story.entries)===storyBefore){');
const fixture=replace(fs.readFileSync(fp,'utf8'),
 "bytes=JSON.stringify([p]);return mode!=='unknown';",
 "if(mode==='revoke-during-save')p.story.entries[0].ob={yes:[],no:[46]};if(mode==='edit-during-save')p.story.entries[0].text='Changed authorizing story';if(mode==='append-during-save')p.story.entries.push({t:'2026-12-15T12:01:00.000Z',text:'Another story',imprints:0,bands:{}});bytes=JSON.stringify([p]);return mode!=='unknown';");
const checks=`
for(const mode of ['revoke-during-save','edit-during-save','append-during-save'])check('changed story during write refuses success '+mode,()=>{let x=host();x.mode(mode);assert(!act(x,'start'),'success returned after story drift');assert.equal(x.calls(),1);assert.equal(x.disk().practice.practice_events[0].status,'started');assert(x.h.ritV2HTML().includes('could not be verified'));assert(!x.h.ritV2Act('v2-x-r','start',true));assert.equal(x.calls(),1);});
check('unchanged story normal save and already-refused safe interrupt remain available',()=>{let x=host();assert(act(x,'start'));x.graph('refused');assert(act(x,'interrupt'));assert.equal(x.disk().practice.practice_events[0].status,'interrupted');assert.equal(x.calls(),2);});
console.log(n+' R065 tests total');`;
function run(source,tail,log=console){
 return new Function('require','console',fixture+'\n'+tail)(x=>x==='node:fs'?{readFileSync:(p,...args)=>p===rp?source:fs.readFileSync(p,...args)}:require(x),log);
}
// First prove the exact inherited fixture is clean without the candidate.
run(old,'');
let baselineFailure=null;
try{run(old,`check('valid story edit during save must refuse success',()=>{let x=host();x.mode('edit-during-save');assert(!act(x,'start'),'R065 baseline false success');});`,{log:()=>{}});}
catch(e){baselineFailure=e;}
assert(baselineFailure&&String(baselineFailure).includes('R065 baseline false success'),'baseline must fail for the specific reproduced defect');
console.log('Confirmed baseline false success after valid story edit');
run(proposed,checks);
if(process.argv.includes('--apply')){
 fs.writeFileSync(rp,proposed);
 console.log('Applied isolated source only; canonical rebuild and native acceptance still required');
}else console.log('Candidate only; source untouched.');
