'use strict';
const assert=require('assert');
const {pulseProbe,pulsePass}=require('./pulse-probe.js');
/* No network, product state, or personal data. Drive the exact browser
   probe with synthetic rendered frames; both positive and negative
   controls must be classified correctly before the real browser check. */
async function trace(opt={}){
 const T=4,speed=0.07+0.15*Math.sqrt(T/10),u={q:opt.start??0.99};
 const s={T,dir:opt.initialDir??1,pulses:[u]},BM={t:0,sabs:[s]},queue=[];
 let wall=0,frame=0,wraps=0;
 const promise=pulseProbe({BM,REDUCED:false,performance:{now:()=>wall},requestAnimationFrame:f=>queue.push(f)});
 while(queue.length){
  assert(frame<500,'probe must terminate');
  frame++;
  const dt=opt.gap&&frame===3?0.1:0.025;
  wall+=dt*1000;
  if(!opt.frozen){
   BM.t+=dt;
   if(opt.reverseAt&&frame>=opt.reverseAt)s.dir=-1;
   if(opt.invalidDirection&&frame===3)s.dir=0;
   const next=u.q+speed*s.dir*dt*(opt.mult??1);
   if(next<0||next>=1)wraps++;
   u.q=((next%1)+1)%1;
   if(opt.invalidPosition&&frame===3)u.q=NaN;
  }
  queue.shift()();
 }
 return {result:await promise,wraps};
}
async function verify(){
 const cases=[
  ['forward wrap',{start:0.999},true],
  ['backward wrap',{start:0.001,initialDir:-1},true],
  ['direction reversal',{start:0.999,reverseAt:7},true],
  ['stalled',{mult:0,reverseAt:7},false],
  ['double advancement',{mult:2,reverseAt:7},false],
  ['opposite direction',{mult:-1,reverseAt:7},false],
  ['missed frame',{gap:true},false],
  ['invalid direction',{invalidDirection:true},false],
  ['invalid position',{invalidPosition:true},false],
  ['frozen frame clock',{frozen:true},false]
 ];
 for(const [name,opt,want] of cases){
  const {result,wraps}=await trace(opt);
  assert.strictEqual(pulsePass(result),want,name+': '+JSON.stringify(result));
  if(name.includes('wrap'))assert(wraps>0,name+': boundary actually crossed');
  if(name==='direction reversal')assert(result.turns>0,'direction actually reversed');
 }
 return cases.length;
}
if(require.main===module)verify().then(n=>console.log('pulse probe fixtures: '+n+' passed, 0 failed')).catch(e=>{console.error(e);process.exitCode=1;});
module.exports={verify};
