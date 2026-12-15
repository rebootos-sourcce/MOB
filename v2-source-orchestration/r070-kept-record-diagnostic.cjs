'use strict';
// Read-only diagnostic, not an acceptance test or a source patch.
const assert=require('node:assert/strict');
function run(loadEngine,tests){
 const marker="T('two tabs through the save',()=>{";
 assert.equal(tests.split(marker).length,2,'exact test anchor');
 const at=tests.indexOf(marker),end=tests.indexOf('\n}\n',at);
 assert(end>at);
 const scenario=tests.slice(at,end),result=[];
 for(const kind of ['clean','bad-story','bad-practice','duplicate-kept']){
  const E=loadEngine(),bad=E.blankProfile('Unreadable');bad.id='unrelated';
  if(kind==='bad-story')bad.story.entries=[{t:'2026-12-15T12:00:00.000Z',text:'fixture',imprints:0,bands:{},ob:{yes:[46],no:[46]}}];
  if(kind==='bad-practice')bad.practice={bad:true};
  if(kind==='duplicate-kept')bad.v=999;
  const rows=kind==='clean'?[]:kind==='duplicate-kept'?[bad,bad]:[bad];
  const mem={[E.PKEY]:JSON.stringify(rows)};
  E.bindStore(k=>mem[k]??null,(k,v)=>mem[k]=v);
  E.pStore();assert.equal(E.storeRefused().length,rows.length);
  const checks=[];
  new Function('E','T','ok','K',scenario)(E,(_,f)=>f(),(v,m)=>checks.push({pass:!!v,description:m,err:E.saveState().err}),j=>E.meterKey(9,'Rlimit',j));
  assert.equal(checks.length,8);
  result.push({kind,pass:checks.filter(x=>x.pass).length,total:checks.length,firstError:checks.find(x=>!x.pass)?.err||null,checks});
 }
 return result;
}
function summarize(rows){return rows.map(({kind,pass,total,firstError})=>({kind,pass,total,firstError}));}
function expected(rows,mode){
 const want=mode==='--expect-main'?[8,8,8,8]:mode==='--expect-r063'?[8,3,3,3]:null;
 assert(want,'use --expect-main or --expect-r063');
 assert.deepEqual(rows.map(x=>x.pass),want);
 if(mode==='--expect-r063')assert.deepEqual(rows.map(x=>x.firstError),[null,'StoryAnswerConflict','PracticeConflict','PracticeConflict']);
}
module.exports={run,summarize,expected};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 const engine=path.resolve('engine.js'),tests=fs.readFileSync('tests/engine.js','utf8');
 const rows=run(()=>{delete require.cache[engine];return require(engine)},tests);
 console.log(JSON.stringify(rows,null,2));expected(rows,process.argv[2]);
 console.log('Expected diagnostic behavior reproduced (not an acceptance pass).');
}
