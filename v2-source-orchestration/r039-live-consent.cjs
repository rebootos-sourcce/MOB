'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/release.js','utf8');
function cut(a,b){const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>=0&&j>i,a);return src.slice(i,j);}
const guards=cut('function relV2Owner(){','function relStart(){');
const entry=cut('function relStep(){',' clearTimeout(RUN.timer);')+"\n return 'step-entry';\n}";
let n=0;
for(const phase of ['welcome','opening','run','done'])
 for(const [label,ownerOK,consent,v2] of [['valid',true,true,true],['revoked',true,false,true],['other',false,true,true],['legacy',false,false,false]]){
  const owner={id:'own'},CURP=ownerOK?owner:{id:'other'};
  const RUN={phase,id:'run123456',storyT:'story',mini:true,rerun:false,quickLimit:null,
   v2Intent:v2?{owner,id:'run123456',story:'story',text:'original',ids:[4]}:null,
   pick:[{i:4}],queue:[{i:4}],plan:['4:Llimit:0'],saved:true,done:true};
  const OB={v2Preview:true,v2Owner:owner,commit:{t:'story',text:'original'}};
  let closed=0;
  const result=new Function('RUN','OB','CURP','obV2Context','obV2ReleaseReady','relClose','status','relQuickBlocked',guards+entry+';return relStep();')(RUN,OB,CURP,()=>ownerOK,()=>consent,()=>{closed++;},()=>{},()=>false);
  const refused=phase!=='done'&&v2&&(!ownerOK||!consent);
  assert.equal(result,refused?false:'step-entry',phase+' '+label);
  assert.equal(closed,refused?1:0);
  if(refused){assert.equal(RUN.saved,false);assert.equal(RUN.done,false);assert.equal(RUN.phase,'idle');}
  console.log('PASS '+phase+' '+label);n++;
 }
new Function(src);
console.log(n+' actual release guard/entry checks passed; simulated consent host, not browser.');
