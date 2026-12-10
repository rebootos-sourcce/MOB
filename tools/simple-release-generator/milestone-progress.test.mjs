import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {summarizeProgress} from './milestone-progress.mjs';
const data=JSON.parse(readFileSync(new URL('./MVP_PROGRESS.json',import.meta.url),'utf8'));
const passed=[];function check(msg,cond){assert.ok(cond,msg);passed.push(msg)}
const result=summarizeProgress(data);
check('seven gates',result.gates.length===7&&result.gatesTotal===7);
check('milestone order',result.gates.map(x=>x.id).join(',')==='A1,A2,A3,A4,A5,A6,A7');
check('evidence-backed current readiness remains below MVP acceptance',result.itemsCompleted===15&&result.itemsTotal===38&&result.readinessPercent===39);
check('only exact-code native checklist gate marked complete',result.gatesClosed===1&&result.gates[0].gateClosed&&result.gates.slice(1).every(x=>!x.gateClosed));
check('each percentage is exact rounded fraction',result.gates.every(x=>x.readinessPercent===Math.round(100*x.completed/x.total)));
check('no fabricated human semantic work',data.gates[3].items[2].done===false&&data.gates[3].items[3].done===false);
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
check('seven-gate scorecard does not claim global MVP',result.gatesClosed===1&&data.gates[6].items.every(x=>x.done===false));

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
const claimed=structuredClone(data);claimed.gates[1].items[2].done=true;
assert.throws(()=>summarizeProgress(claimed));check('attempt to mark native tests complete without evidence rejected',true);
console.log(JSON.stringify({passed:passed.length,checks:passed,mode:'native-node-synthetic-only',providerCalls:0},null,2));
