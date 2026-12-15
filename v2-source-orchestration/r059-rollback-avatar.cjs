'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),read=p=>fs.readFileSync(p,'utf8');
const base=read('engine.js'),schema=read('atuned_src/engine/schema.js'),av=read('atuned_src/engine/avatargraph.js'),ui=read('atuned_src/ui/avatarui.js');
const a=base.indexOf('function storeMergeStoryAnswers('),b=base.indexOf('function saveState(){',a),i=schema.indexOf('function storeMergeStoryAnswers('),j=schema.indexOf('function saveState(){',i);assert(a>=0&&b>a&&i>=0&&j>i);
const code=base.slice(0,a)+schema.slice(i,j)+base.slice(b)+'\n'+av;
const make=()=>new Function('module','exports',code+';return {blankProfile,bindStore,pStore,pPersist,saveState,set(p){PROFILES=p;CURP=p[0]},get(){return PROFILES},key:PKEY};')({exports:{}},{});
let n=0;function check(name,f){f();n++;console.log('PASS '+name)}
function run(mode){const E=make(),p=E.blankProfile('Local');p.id='r059';let disk=JSON.stringify([p]),prior=disk,writes=0,remote=JSON.parse(disk);remote[0].name='Other tab';remote=JSON.stringify(remote);
 E.bindStore(k=>k===E.key?disk:null,(k,v)=>{if(k!==E.key)return;writes++;if(writes===1){if(mode==='third'||mode==='throw-third')disk=remote;else if(mode==='deleted')disk=null;else if(mode==='corrupt')disk=v.slice(0,-1);else disk=v;if(mode==='throw-third'||mode==='throw-own')throw Error('adapter failed');}else disk=v;});
 E.set(E.pStore());E.get()[0].name='My edit';const ok=E.pPersist();return {ok,state:E.saveState(),disk,prior,remote,writes};}
for(const mode of ['third','throw-third','deleted'])check('rollback refuses observed competing snapshot '+mode,()=>{let x=run(mode);assert(!x.ok);assert.equal(x.state.err,'RollbackConflict');assert.equal(x.disk,mode==='deleted'?null:x.remote);assert.equal(x.writes,1);});
for(const mode of ['corrupt','throw-own'])check('rollback still restores known own damage '+mode,()=>{let x=run(mode);assert(!x.ok);assert.equal(x.disk,x.prior);assert.equal(x.writes,2);});
const x=ui.indexOf('function avV2GraphVisible('),y=ui.indexOf('function avQueue(',x);assert(x>=0&&y>x);
for(const [v2,answer,expected] of [[true,true,true],[true,false,false],[true,null,false],[false,false,true]])check('Avatar recommendation display '+v2+'/'+answer,()=>{const owner={},g=answer===null?undefined:(p,ids)=>{assert.equal(p,owner);assert.deepEqual(ids,[46]);return answer;};const f=new Function('CURP','obV2Enabled','obV2GraphReady',ui.slice(x,y)+';return avV2GraphVisible;')(owner,()=>v2,g);assert.equal(f([{i:46}]),expected);assert.equal(f([]),false);});
console.log(n+' R059 engine and Avatar actual source seam checks, simulated storage/host.');
