// Synthetic HTTP disconnect regression, never binds a port or calls a provider.
// Run: node tools/simple-release-generator/server-cancellation.test.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import './contract.js';
import {createReleaseService} from './service.mjs';
import {isLiveProviderEnabled} from './provider-gate.mjs';
const source=readFileSync(new URL('./server.mjs',import.meta.url),'utf8');
const passed=[];const check=(name,value)=>{assert.ok(value,name);passed.push(name)};
let handler=null;const outgoing=[];
class Emitter{
 constructor(){this.listeners=new Map()}
 once(name,callback){const list=this.listeners.get(name)||[];list.push(callback);this.listeners.set(name,list)}
 emit(name){for(const fn of this.listeners.get(name)||[])fn()}
}
const fakeHTTP={createServer(fn){handler=fn;return {listen(){}}}};
const network=(url,options)=>new Promise((resolve,reject)=>{
 outgoing.push({url,options});
 options.signal.addEventListener('abort',()=>reject(Error('Synthetic cancellation')),{once:true});
});
const build=new (Object.getPrototypeOf(async function(){}).constructor)(
 'http','readFile','createReleaseService','isLiveProviderEnabled','process','globalThis','fetch','AbortController','AbortSignal','URL','Buffer',
 source.replace(/^import .*?;\s*$/gm,'').replaceAll("new URL('./index.html',import.meta.url)","'index.html'")+'\nreturn {server};');
await build(fakeHTTP,async()=>'<main>fixture</main>',createReleaseService,isLiveProviderEnabled,{env:{PORT:'8788',OPENAI_API_KEY:'synthetic-test-placeholder',ATUNED_ENABLE_LIVE_PROVIDER:'true'}},globalThis,network,AbortController,AbortSignal,URL,Buffer);
check('localhost handler constructed without binding a port',typeof handler==='function');
const story='I hesitate to contribute ideas because I worry that coworkers might dismiss me.';
function fixture(){
 const data=JSON.stringify({story});
 const req=new Emitter();req.method='POST';req.url='/api/analyze';req.headers={
  host:'127.0.0.1:8788',origin:'http://127.0.0.1:8788','content-type':'application/json', 'content-length':String(Buffer.byteLength(data))};
 req[Symbol.asyncIterator]=async function*(){yield Buffer.from(data)};
 const res=new Emitter();res.destroyed=false;res.writableFinished=false;res.responses=[];
 res.writeHead=function(status,headers){this.status=status;this.headers=headers};
 res.end=function(body){this.writableFinished=true;this.responses.push(body);this.emit('close')};
 return {req,res};
}
const first=fixture();const active=handler(first.req,first.res);
for(let i=0;i<30&&outgoing.length===0;i++)await Promise.resolve();
check('provider fetch was intercepted, no external transport used',outgoing.length===1&&outgoing[0].url==='https://api.openai.com/v1/responses');
check('provider fetch signal starts active',outgoing[0].options.signal.aborted===false);
first.res.destroyed=true;first.res.emit('close');
check('browser disconnect aborts provider fetch',outgoing[0].options.signal.aborted===true);
await active;
check('closed response is never written after abort',first.res.responses.length===0);
const second=fixture();const active2=handler(second.req,second.res);
for(let i=0;i<30&&outgoing.length===1;i++)await Promise.resolve();
check('busy lock released after aborted provider settles',outgoing.length===2);
second.req.emit('aborted');
check('incomplete request abort event propagates to provider',outgoing[1].options.signal.aborted===true);
await active2;
check('aborted request cannot write a reply',second.res.responses.length===0);
check('test never sends real HTTP traffic',outgoing.length===2);
console.log(JSON.stringify({passed:passed.length,tests:passed,realNetworkCalls:0,provider:'mocked'},null,2));
