'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),src=fs.readFileSync('atuned_src/ui/avatarui.js','utf8');
const i=src.indexOf('function avV2GraphRecord('),j=src.indexOf('function avMenu(',i);assert(i>=0&&j>i);
const make=new Function('CURP','STORE_BOUND','STORE','PKEY','validateProfile','avOwn','AVATAR_GRAPH','AV','obV2Enabled','readSeenOf','traceFromRecord','traceNeighbors','esc',src.slice(i,j)+';return {avV2GraphRecord,avGraphHTML};');
let n=0;function check(name,fn){fn();n++;console.log('PASS '+name)}
function host(mode){const p={id:'p',story:{entries:[{t:'t',text:'story',ob:{yes:[46],no:[]}}]},practice:{rituals:[]}},d=JSON.parse(JSON.stringify(p));let reads=0,calls=0;
 if(mode==='stale-story')d.story.entries[0].ob={yes:[],no:[46]};if(mode==='stale-practice')d.practice.rituals.push({id:'r'});
 const get=()=>{reads++;if(mode==='throw')throw Error('store');return JSON.stringify(mode==='duplicate'?[d,d]:[d])+(mode==='drift'&&reads>2?' ':'')};
 const h=make(p,true,{get},'key',q=>({ok:true,profile:q}),()=>mode!=='unowned',{project:()=>{calls++;return {status:'ready',nodes:[{type:'pattern',label:'Actual pattern',status:'confirmed'}]}}},{graphOpen:true},()=>mode!=='v1',()=>null,()=>null,()=>null,String);return {h,calls:()=>calls};}
check('current live/durable connection visible',()=>{let x=host('current');assert(x.h.avGraphHTML({seat:'Heart'}).includes('Actual pattern'));assert.equal(x.calls(),1)});
for(const mode of ['stale-story','stale-practice','duplicate','throw','drift'])check('live Connections refuses '+mode,()=>{let x=host(mode);let h=x.h.avGraphHTML({seat:'Heart'});assert(h.includes('could not be verified'));assert(!h.includes('Actual pattern'));assert.equal(x.calls(),mode==='drift'?1:0)});
check('V1 graph remains visible',()=>{let x=host('v1');assert(x.h.avGraphHTML({seat:'Heart'}).includes('Actual pattern'));assert.equal(x.calls(),1)});
check('unowned record never reads projection',()=>{let x=host('unowned');assert.equal(x.h.avGraphHTML({seat:'Heart'}),'');assert.equal(x.calls(),0)});
console.log(n+' R060 live Avatar graph host cases passed (simulated storage).');
