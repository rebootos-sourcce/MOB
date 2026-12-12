// No client data or live provider. Runs node milestone-progress.mjs [--json].
import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync(new URL('./MVP_PROGRESS.json',import.meta.url),'utf8'));
export function summarizeProgress(data){
 if(data?.schema!=='atuned.release-generator.milestone-progress'||data.version!==1||!Array.isArray(data.gates)||data.gates.length!==7)throw Error('Invalid scorecard schema');
 const ids=new Set(),scores=[];let totalDone=0,total=0;
 for(const g of data.gates){
  if(!/^A[1-7]$/.test(g.id)||ids.has(g.id)||!Array.isArray(g.items)||g.items.length<3)throw Error('Invalid or duplicate gate');
  ids.add(g.id);
  let done=0;for(const item of g.items){
   if(typeof item.label!=='string'||item.label.length<8||typeof item.done!=='boolean')throw Error('Invalid evidence item');
   if(item.done&&(!item.evidence||typeof item.evidence!=='string'))throw Error('Claimed done without evidence');
   if(!item.done&&item.evidence)throw Error('Open item has an unsupported completion claim');
   if(item.done)done++;
  }
  const all=g.items.length,closed=done===all;total+=all;totalDone+=done;
  scores.push({id:g.id,name:g.name,completed:done,total:all,readinessPercent:Math.round(100*done/all),gateClosed:closed});
 }
 return {schema:data.schema,version:data.version,scoreType:'checklist readiness, NOT acceptance',itemsCompleted:totalDone,itemsTotal:total,readinessPercent:Math.round(100*totalDone/total),gatesClosed:scores.filter(x=>x.gateClosed).length,gatesTotal:7,gates:scores,rounds:data.remainingRoundEstimate};
}
if(process.argv[1]&&new URL(import.meta.url).pathname===process.argv[1]){
 const report=summarizeProgress(data);
 console.log(JSON.stringify(report,null,process.argv.includes('--json')?0:2));
}
