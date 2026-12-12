import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {summarizeProgress} from './milestone-progress.mjs';
const data=JSON.parse(readFileSync(new URL('./MVP_PROGRESS.json',import.meta.url),'utf8'));
const passed=[];function check(msg,cond){assert.ok(cond,msg);passed.push(msg)}
const result=summarizeProgress(data);
check('seven gates',result.gates.length===7&&result.gatesTotal===7);
check('milestone order',result.gates.map(x=>x.id).join(',')==='A1,A2,A3,A4,A5,A6,A7');
check('stable 38-item acceptance inventory',result.itemsTotal===38&&result.gates.map(g=>g.total).join(',')==='4,6,7,6,7,5,3');
const actualCompleted=data.gates.reduce((n,g)=>n+g.items.filter(x=>x.done).length,0);
check('readiness is calculated from evidence items, not pinned to a historical score',result.itemsCompleted===actualCompleted&&result.readinessPercent===Math.round(100*actualCompleted/38));
check('previously verified engineering evidence remains present',data.gates[0].items.every(x=>x.done)&&data.gates[1].items.slice(0,2).every(x=>x.done)&&data.gates[2].items.slice(0,3).every(x=>x.done)&&data.gates[3].items.slice(0,2).every(x=>x.done)&&data.gates[4].items.slice(0,3).every(x=>x.done)&&data.gates[5].items[0].done);
check('gate closure derives from all evidence items',result.gatesClosed===result.gates.filter(g=>g.completed===g.total).length&&result.gates.every(g=>g.gateClosed===(g.completed===g.total)));
check('each percentage is exact rounded fraction',result.gates.every(x=>x.readinessPercent===Math.round(100*x.completed/x.total)));
check('no fabricated human semantic work',data.gates[3].items[3].done===false&&data.gates[3].items[5].done===false);
check('no owner acceptance',result.gates.find(x=>x.id==='A7').completed===0);
check('exact tested code receipt recorded',/^[a-f0-9]{40}$/.test(data.lastVerifiedCodeCommit)&&/^https:\/\/github\.com\/rebootos-sourcce\/MOB\/actions\/runs\/\d+$/.test(data.lastVerifiedWorkflowUrl));
const a1Receipt=readFileSync(new URL('./R62_NATIVE_ACCEPTANCE_EVIDENCE.md',import.meta.url),'utf8');
// Bind the commit and workflow to the SAME dated evidence section, not an
// unrelated historical success or a stale hard-coded head.
function matchingReceipt(markdown,commit,workflow){
 return markdown.split(/^##\s+/m).some(section=>{
  const lines=section.split('\n');
  const shaLine=lines.find(line=>line.includes(commit)&&/(?:tested code commit|code tested|verified code SHA)/i.test(line));
  const runLine=lines.find(line=>line.includes(workflow)&&/\bSUCCESS\b/.test(line));
  const suite=section.match(/\b(\d+)\/(\d+)\s+(?:full\s+)?(?:scoped\s+)?native QA suites|\b(\d+)\/(\d+)\s+native suites/i);
  const passed=Number(suite?.[1]??suite?.[3]),total=Number(suite?.[2]??suite?.[4]);
  return Boolean(shaLine&&runLine&&Number.isInteger(passed)&&passed===total&&total>0);
 });
}
check('A1 receipt records real code head and CI',matchingReceipt(a1Receipt,data.lastVerifiedCodeCommit,data.lastVerifiedWorkflowUrl));
check('receipt rejects mismatched historical workflow',!matchingReceipt(a1Receipt,data.lastVerifiedCodeCommit,'https://github.com/rebootos-sourcce/MOB/actions/runs/48584727847'));
check('receipt rejects unrecorded code',!matchingReceipt(a1Receipt,'0'.repeat(40),data.lastVerifiedWorkflowUrl));
check('receipt rejects failed or partial run',!matchingReceipt('## Synthetic\nExact tested code commit: '+data.lastVerifiedCodeCommit+'\n'+data.lastVerifiedWorkflowUrl+' FAILURE 23/24 native suites',data.lastVerifiedCodeCommit,data.lastVerifiedWorkflowUrl));
check('seven-gate scorecard does not claim global MVP before owner acceptance',result.gatesClosed<7&&data.gates[6].items.every(x=>x.done===false));

check('round estimate conditional and not a delivery guarantee',data.remainingRoundEstimate.conditional===true&&data.remainingRoundEstimate.minimum<=data.remainingRoundEstimate.maximum);
for(const g of data.gates)for(const item of g.items)if(item.done)check('evidence file exists: '+g.id+' '+item.evidence,existsSync(new URL('./'+item.evidence,import.meta.url)));
const copy=structuredClone(data);
copy.gates[0].items[0].evidence='';
assert.throws(()=>summarizeProgress(copy));check('missing evidence cannot earn readiness',true);
copy.gates[0].items[0].evidence='qa-native-runner.mjs';
copy.gates[1].id='A1';
assert.throws(()=>summarizeProgress(copy));check('duplicate milestone cannot be counted',true);
copy.gates[1].id='A2';
copy.gates[0].items.push({label:'Synthetic new unverified work item',done:false});
const next=summarizeProgress(copy);
check('new undone work lowers readiness',next.readinessPercent<=result.readinessPercent&&next.gates[0].readinessPercent<result.gates[0].readinessPercent);
const advancing=structuredClone(data);
const newlyDone=advancing.gates[2].items.find(item=>!item.done);
newlyDone.done=true;newlyDone.evidence='synthetic-test-receipt.md';
const advanced=summarizeProgress(advancing);
check('one newly evidenced item advances the score without changing the inventory',advanced.itemsCompleted===result.itemsCompleted+1&&advanced.itemsTotal===38&&advanced.readinessPercent>result.readinessPercent);
const claimed=structuredClone(data);const unproved=claimed.gates.flatMap(g=>g.items).find(x=>!x.done);unproved.done=true;
assert.throws(()=>summarizeProgress(claimed));check('attempt to mark native tests complete without evidence rejected',true);
console.log(JSON.stringify({passed:passed.length,checks:passed,mode:'native-node-synthetic-only',providerCalls:0},null,2));
