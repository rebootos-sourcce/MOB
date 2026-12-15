'use strict';
// R029: execute exact source control-flow seams; host and storage are simulated.
// Does not substitute for browser or durable storage acceptance.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('atuned_src/ui/onboard.js','utf8');
let n=0;
function cut(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j);}
function run(opts){
 let logs=[],ready=0;
 const OB={plan:{ok:true,addrs:[46]},rec:opts.rec!==false,v2Preview:opts.preview!==false,door:'test',commit:{ok:true,t:'t'}};
 new Function('k','OB','obMini','obYesSignal','obV2ReleaseReady','obV2ReleaseRefused','obHandOff','obClose','relPick',cut("if(k==='release'){","/* THE END CARD"))('release',OB,()=>{},()=>{},()=>{ready++;return opts.bad!==ready},()=>logs.push('refuse'),()=>{logs.push('handoff');return opts.saved!==false},()=>logs.push('close'),()=>logs.push('release'));
 return logs.join(',');
}
for(const [name,opts,expected] of [
 ['failed handoff',{saved:false},'handoff,refuse'],
 ['stale after handoff',{bad:2},'handoff,refuse'],
 ['stale after close',{bad:3},'handoff,close,refuse'],
 ['valid',{},'handoff,close,release'],
 ['legacy failure',{preview:false,saved:false},'handoff,close,release'],
 ['replay',{rec:false},'close,release'],
 ['initial refusal',{bad:1},'refuse']
]){assert.equal(run(opts),expected,name);n++;}
for(const stale of [true,false]){
 let calls=0,active=true;
 const result=new Function('OB','OB_NSTEPS','OB_END','obV2Context','setTab','TABDEF','TAB','obClose',cut('function obV2RouteGo(','function obOpen(')+";return obV2RouteGo('discover');")({v2Preview:true,open:true,step:4},5,6,()=>active,()=>calls++,[{k:'r',sec:'discover'}],{REFLECT:'r'},()=>{if(stale)active=false});
 assert.equal(result,!stale);assert.equal(calls,stale?0:1);n++;
}
console.log(n+' R029 source-seam checks passed (simulated host)');
