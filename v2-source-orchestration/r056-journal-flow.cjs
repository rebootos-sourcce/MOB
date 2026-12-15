'use strict';
// R056 Journal-to-Flow production source seams. No fabricated run receipt.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
function cut(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j);}
const plan=cut('function obV2JournalPlan(','function obBridgeCard(');
let n=0;
const good={ok:true,saved:true,answersSaved:true};
function check(opts,expected){
 const OB={v2JournalReview:{},v2Preview:true,commit:good,...opts.OB};let calls=0;
 const f=new Function('OB','obV2Context','obYesSignal','obMini','obV2ReleaseReady',plan+';return obV2JournalPlan();');
 const p=f(OB,()=>opts.context!==false,()=>opts.yes===false?[]:[{node:46}],()=>opts.plan===false?{ok:false}:{ok:true,addrs:[46]},ids=>{calls++;return opts.ready!==false&&ids[0]===46;});
 assert.equal(!!p,expected);if(expected)assert.equal(calls,1);n++;
}
check({},true);for(const opts of [{OB:{v2JournalReview:null}},{OB:{v2Preview:false}},{OB:{commit:null}},{OB:{commit:{...good,saved:false}}},{OB:{commit:{...good,answersSaved:false}}},{context:false},{yes:false},{plan:false},{ready:false}])check(opts,false);
const bridge=cut('function obBridgeCard()','/* the bridge');
const b=new Function('OB','obV2JournalPlan','obCard','obPlanMarks','obMiniSay',bridge+';return obBridgeCard();');
for(const ready of [true,false]){
 const OB={v2JournalReview:{},commit:good};const html=b(OB,()=>ready?{ok:true,addrs:[46]}:null,(_a,_b,c,d)=>c+d,()=>'',()=> '');
 assert.equal(html.includes('data-ob="release"'),ready);assert(html.includes('Back to Journal'));n++;
}
const click=cut(" if(k==='release'){"," /* THE END CARD");
for(const mode of ['success','refused','synthetic','stale-after-close']){
 const OB={v2JournalReview:{},v2Preview:true,step:7,rec:false,commit:{ok:true,t:'t',text:'story'},v2Pending:null};
 const RUN={open:true,id:'r',storyT:'t',v2Intent:{text:'story'}};let close=0,pick=0,refused=0,reads=0,how;
 const f=new Function('OB','RUN','k','e','b','obV2JournalPlan','obV2ReleaseReady','obV2ReleaseRefused','obClose','relPick','obV2Context',click);
 f(OB,RUN,'release',{isTrusted:mode!=='synthetic'},{closest:()=>true},()=>mode==='refused'?null:{ok:true,addrs:[46]},ids=>{reads++;return ids.length===1&&!(mode==='stale-after-close'&&reads===2);},()=>refused++,h=>{close++;how=h},(ids,o)=>{pick++;assert.equal(ids[0],46);assert.equal(o.story_text,'story');assert.equal(o.v2Preview,true)},()=>true);
 assert.equal(pick,mode==='success'?1:0);assert.equal(close,['success','stale-after-close'].includes(mode)?1:0);
 if(mode==='success'){assert.equal(how,'release');assert.equal(OB.v2Pending,RUN.v2Intent);}
 n++;
}
assert(src.includes('journalReview:OB.v2JournalReview||null'));assert(src.includes('OB.v2JournalReview=jt||(returned&&returned.journalReview)||null;'));n+=2;
console.log(n+' Journal-to-Flow actual source handoff checks passed (simulated host).');
