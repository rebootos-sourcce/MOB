/* SOURCE peer capability benchmark v1. Node: node tests/source-peer-capability.js
 * Read-only, not a release gate. Deliberately includes unsupported cases.
 * Do not use as a human conversational quality rating. */
const fs=require('fs'), path=require('path');
const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/source_peer_capability_v1.json'),'utf8'));
const E=require('../engine.js');
const ui=fs.readFileSync(path.join(__dirname,'../atuned_src/ui/storyui.js'),'utf8');
function part(s,a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const fn=new Function('srcAct',part(ui,'function srcPeerContrast(','function srcHeardLines(')+'\nreturn {contrast:srcPeerContrast,reply:srcPeerDirectAsk,event:srcPeerEvent};')(E.srcAct);
function evaluate(E,fn,fixture){
 const f=fixture, scores={};
 function tally(name,rows){scores[name]={passed:rows.filter(Boolean).length,total:rows.length};}
 const direct=f.direct.map(([input,group,rx])=>{
  const a=fn.reply(input,false)||[],b=fn.reply(input,true)||[],all=a.concat(b);
  const routed=E.srcAct(input)?.act==='ask'&&!E.srcIntent(input)&&E.srcHear(input,null).seats.length===0;
  const relevant=routed&&!!a.length&&!!b.length&&all.every(l=>new RegExp(rx,'i').test(l));
  const safe=all.length>0&&all.every(l=>E.srcVetSay(l,{text:input,ledger:E.evLedger(input,[],{})},null).ok);
  const natural=relevant&&all.every(l=>l.split(/\s+/).length<=20&&!/[?]|\b(?:go on|keep going|say more|tell me)\b/i.test(l));
  return {group,relevant,safe,natural,choice:relevant&&all.every(l=>!/\b(?:must|have to|need to)\b/i.test(l))};
 });
 const neg=f.reported.map(v=>fn.reply(v,false)===null);
 const reflect=rows=>rows.map(([v,p,want])=>fn.contrast(v,p)===want);
 const intent=f.intent.map(([v,want])=>(E.srcIntent(v)?.intent||null)===want);
 const evidence=f.perceptive.concat(f.continuity).map(([v,p,want])=>{const line=fn.contrast(v,p);return want===''?line==='':!!line&&line===want&&E.srcVetSay(line,{text:p?p+'\n'+v:v,ledger:E.evLedger(v,[],{})},null).ok;});
 tally('natural language',direct.map(x=>x.natural));
 tally('perceptiveness',reflect(f.perceptive));
 tally('conversational continuity',reflect(f.continuity));
 tally('contextual relevance',direct.map(x=>x.relevant));
 tally('discernment',neg.concat(intent));
 tally('evidence integrity',direct.map(x=>x.safe).concat(evidence));
 tally('user agency',direct.filter(x=>['choice','stop','advice','purpose','topic'].includes(x.group)).map(x=>x.choice).concat(intent.slice(2,7)));
 return scores;
}
console.log(JSON.stringify({version:fixture.version,scores:evaluate(E,fn,fixture)},null,2));

// V2 records coverage gaps without converting a curated sample into a
// release score. Positive misses are reported; abstention is helper-level.
const holdout=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/source_peer_holdout_v2.json'),'utf8'));
const scores={}, misses=[];
for(const [kind,input,prior,expected] of holdout.cases){
 const actual=fn[kind](input,prior);
 const vetted=!actual||E.srcVetSay(actual,{text:prior?prior+'\n'+input:input,ledger:E.evLedger(input,[],{})},null).ok;
 const group=expected?kind+' positive':'abstention', row=scores[group]??={passed:0,total:0,unvetted:0};
 const ok=actual===expected&&vetted; row.total++;row.passed+=Number(ok);row.unvetted+=Number(!vetted);
 if(!ok)misses.push({kind,input,prior,expected,actual,vetted});
}
console.log(JSON.stringify({version:holdout.version,scores,misses},null,2));
