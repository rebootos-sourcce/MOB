'use strict';
// Local lexical signals, not sentiment inference or instructions to an AI.
// Every example is traceable to a stored comment and rendered as plain text.
const STOP=new Set('about after again also and are been before being but can could did does for from had has have here how into just like more not only other our out over really said should some than that the their them then there these they this those through too use very was were what when where which who why will with would you your'.split(' '));
const rules=[
 {id:'questions',label:'Questions',match:s=>/\?|\b(?:how|why|what|when|where|which)\b/i.test(s),suggestion:'Review the question and draft a factual answer.'},
 {id:'requests',label:'Requests and suggestions',match:s=>/\b(?:please|could you|can you|would you|wish|suggest|request)\b/i.test(s),suggestion:'Consider a follow-up or demonstration addressing the request.'},
 {id:'issues',label:'Reported issues',match:s=>/\b(?:bug|error|crash|broken|does not work|not working|cannot|failed)\b/i.test(s),suggestion:'Verify the reported issue before proposing a resolution.'},
 {id:'thanks',label:'Expressions of appreciation',match:s=>/\b(?:thanks|thank you|appreciate|helpful)\b/i.test(s),suggestion:'Consider acknowledging the feedback.'}
];
function summarizeFeedback(rows,{total=rows.length,limit=500}={}){
 if(!Array.isArray(rows)||rows.length>limit||!Number.isSafeInteger(total)||total<rows.length)throw Error('Invalid feedback sample');
 const groups=new Map(rules.map(r=>[r.id,{id:r.id,label:r.label,count:0,examples:[],suggestion:r.suggestion}]));
 const terms=new Map(),seen=new Set();
 let sampled=0;
 for(const row of rows){
  if(!row||typeof row.body!=='string'||row.deleted||!row.body.trim())continue;
  const ref={platform:row.platform,accountId:row.account_id,postId:row.post_id,commentId:row.comment_id};
  if(Object.values(ref).some(v=>typeof v!=='string'||!v))continue;
  const key=JSON.stringify(ref);if(seen.has(key))continue;seen.add(key);sampled++;
  const body=row.body.slice(0,10000);
  for(const rule of rules){
   if(!rule.match(body))continue;
   const g=groups.get(rule.id);g.count++;
   if(g.examples.length<3)g.examples.push({...ref,excerpt:body.slice(0,240)});
  }
  const unique=new Set((body.toLowerCase().match(/[a-z][a-z0-9]{2,29}/g)||[]).filter(w=>!STOP.has(w)));
  for(const w of unique){let item=terms.get(w);if(!item){item={term:w,count:0,examples:[]};terms.set(w,item);}item.count++;if(item.examples.length<3)item.examples.push(ref);}
 }
 return {method:'local keyword heuristics; categories can overlap; English-oriented',total,sampled,truncated:total>rows.length,groups:[...groups.values()],terms:[...terms.values()].filter(t=>t.count>=2).sort((a,b)=>b.count-a.count||a.term.localeCompare(b.term)).slice(0,10)};
}
module.exports={summarizeFeedback};
