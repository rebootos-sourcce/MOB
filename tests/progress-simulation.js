/* Deterministic six-month synthetic reward invariant gate. No retention or clinical claims.
   node tests/progress-simulation.js after BUILD-engine.sh. */
'use strict';
function run(e, ids){
 const days=183, users=1000, start=Date.UTC(2026,0,1,12), day=86400000;
 let seed=0x20261130, checks=0, min=Infinity,max=0,total=0,marks=0,grants=0,failures=[];
 function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 function check(v,msg){checks++;if(!v&&failures.length<20)failures.push(msg);}
 function stamp(d){return new Date(start+d*day).toISOString();}
 function blank(){return {rituals:[],story:{entries:[]},meter:{firsts:[],unique:[]},history:[],axes:{},progress:e.progressBlank()};}
 const groups=[{n:250,rit:.12,story:.08,addr:.025},{n:250,rit:.55,story:.35,addr:.08},{n:200,rit:.85,story:.60,addr:.22},{n:150,rit:.65,story:.45,addr:.40},{n:100,rit:.40,story:.25,addr:.08},{n:50,rit:.80,story:.60,addr:.35}];
 let u=0, groupResults=[];
 for(const g of groups){let groupPoints=0;
  for(let i=0;i<g.n;i++,u++){
   const p=blank(), r=new Set(),s=new Set(),a=new Set();let previous=0,previousMarks=new Set();
   for(let d=0;d<days;d++){
    const t=stamp(d),paused=g===groups[4]&&d>=45&&d<100;
    if(!paused&&rng()<g.rit){p.rituals.push({t,done:t,min:5});r.add(d);if(rng()<.3)p.rituals.push({t,done:t,min:5});}
    else if(rng()<.1)p.rituals.push({t,done:false,min:5});
    if(!paused&&rng()<g.story){p.story.entries.push({t,imprints:1});s.add(d);if(rng()<.3)p.story.entries.push({t,imprints:2});}
    else if(rng()<.1)p.story.entries.push({t,imprints:0});
    if(!paused&&rng()<g.addr){const id=ids[Math.floor(rng()*ids.length)];p.meter.firsts.push({k:'addr:'+id,t});a.add(id);if(rng()<.4)p.meter.firsts.push({k:'addr:'+id,t});}
    if(g===groups[5]){p.meter.firsts.push({k:'addr:0',t},{k:'addr:001',t});if(d===0)p.rituals.push({t:stamp(400),done:stamp(400),min:5});}
    if(d%30===29||d===days-1){
     const add=e.progressSettle(p,t),res=e.progressApply(p,add);check(res.ok,'settle '+u+':'+d);
     if(!res.ok)continue;p.progress=res.progress;grants+=add.credits.length;
     const expected=5*r.size+2*s.size+5*a.size, actual=e.pointsRead(p).n;
     check(actual===expected,'independent expected points '+u+':'+d+' '+actual+' != '+expected);
     check(actual>=previous,'points decreased '+u);previous=actual;
     const keys=new Set(p.progress.marks.map(x=>x.k));
     check([...previousMarks].every(k=>keys.has(k)),'mark disappeared '+u);previousMarks=keys;
     check(new Set(p.progress.credits.map(x=>x.id)).size===p.progress.credits.length,'duplicate credit '+u);
     const retry=e.progressSettle(p,t);check(!retry.credits.length&&!retry.marks.length,'retry '+u);
     const errs=[];const validated=e.progressValidate(errs,JSON.parse(JSON.stringify(p.progress)),'progress');
     check(!errs.length&&JSON.stringify(validated)===JSON.stringify(p.progress),'roundtrip '+u);
    }
   }
   const final=e.pointsRead(p).n, bytes=JSON.stringify(p.progress);p.rituals=[];p.story.entries=[];p.meter.firsts=[];p.history=[];p.cq=100;p.sq=0;
   const after=e.progressApply(p,e.progressSettle(p,stamp(days)));check(after.ok&&JSON.stringify(after.progress)===bytes,'delete/CQ invariant '+u);
   check(e.pointsRead(blank()).n===0,'blank isolation '+u);
   total+=final;groupPoints+=final;min=Math.min(min,final);max=Math.max(max,final);marks+=p.progress.marks.length;
  }groupResults.push({users:g.n,meanPoints:groupPoints/g.n});
 }
 return {seed:'0x20261130',users,days,checks,failures,credits:grants,marks,minPoints:min,maxPoints:max,meanPoints:total/users,groupResults};
}
function runEntities(e){
 const users=1000,months=6,start=Date.UTC(2026,0,1,12),day=86400000;
 const eligible=e.pgEntityCatalogue().filter(x=>/^X/.test(x.code)&&x.status==='eligible_confirmed_hit');
 const defs=[{fam:'sab',nm:'Negotiator',k:'entity:saboteur:S01'},{fam:'cx',nm:'Negotiator + Micromanager',k:'entity:complex:S01+S02'},{fam:'hy',nm:'Grandiosity',k:'entity:hypercomplex:K1'},{fam:'sup',nm:'Grandiosity / Predatory',k:'entity:supercomplex:K1/K2'}]
  .concat(eligible.map(x=>({fam:x.family==='complex'?'ncx':'nhy',nm:x.nm,k:x.k})))
  .concat(e.pgSuperCatalogue().filter(x=>x.k!=='entity:supercomplex:K1/K2').map(x=>({fam:'sup',nm:x.nm,k:x.k})))
  .concat(e.pgMaskCatalogue().filter(x=>x.status==='eligible_confirmed_hit').map(x=>({fam:'mask',nm:x.nm,k:x.k})));
 let checks=0,failures=[],earned=0,confirmed=0,held=0,rejected=0;
 function check(v,m){checks++;if(!v&&failures.length<20)failures.push(m);}
 for(let u=0;u<users;u++){
  const p={rituals:[],story:{entries:[]},meter:{firsts:[],unique:[]},history:[],axes:{},progress:e.progressBlank()};
  const oracle=new Set();
  for(let m=0;m<months;m++){
   const now=new Date(start+m*30*day).toISOString(),d=defs[(u+7*m)%defs.length],sid='user_'+u+'_month_'+m,pat=e.relHitPat(d.fam,d.nm);
   const f=(u*13+m*17)%108+1, declined=(u+m)%7===0;
   p.story.entries.push({t:now,imprints:0,ob:{yes:[f],no:declined?[f]:[]}});
   if(!declined)oracle.add('entity:fetter:'+f);
   check(e.relHitExecute(p,sid,[{fam:d.fam,nm:d.nm}],now).ok,'execute '+sid);
   const cmd=['hit','hit','hold','reject'][(u+m)%4];
   const decision=e.relHitDecide(p,{ev:'ev_'+sid,sid,pat,cmd,mode:'control'},now);
   check(decision.ok,'decision '+sid);
   if(cmd==='hit'){oracle.add(d.k);confirmed++;}else if(cmd==='hold')held++;else rejected++;
   const a=e.progressApply(p,e.progressSettle(p,now));check(a.ok,'settle '+sid);if(!a.ok)continue;p.progress=a.progress;
   const keys=p.progress.marks.filter(x=>x.k.startsWith('entity:')).map(x=>x.k);
   check(keys.length===oracle.size&&keys.every(k=>oracle.has(k)),'entity oracle '+sid);
   check(new Set(keys).size===keys.length,'duplicates '+sid);
   check(e.pointsRead(p).n===0,'no bonus points '+sid);
   check(!e.progressSettle(p,now).marks.length,'retry '+sid);
   if(cmd==='hit'&&(u+m)%5===0){
    const correction=e.relHitDecide(p,{ev:'correction_'+sid,sid,pat,cmd:'reject',mode:'control'},now);
    check(correction.ok,'correction '+sid);
    const after=e.progressApply(p,e.progressSettle(p,now));check(after.ok&&JSON.stringify(after.progress)===JSON.stringify(p.progress),'correction preserves receipt '+sid);
   }
  }
  earned+=oracle.size;
  const errs=[],round=e.progressValidate(errs,JSON.parse(JSON.stringify(p.progress)),'progress');check(!errs.length&&JSON.stringify(round)===JSON.stringify(p.progress),'roundtrip '+u);
 }
 return {users,months,checks,failures,entityReceipts:earned,confirmed,held,rejected,definitions:defs.length};
}
module.exports=run;
module.exports.entities=runEntities;
if(typeof require!=='undefined'&&require.main===module){
 const e=require('../engine.js'), result=run(e,e.NODES.map(n=>n.i));console.log(JSON.stringify(result,null,2));const entities=runEntities(e);console.log(JSON.stringify(entities,null,2));if(result.failures.length||entities.failures.length)process.exitCode=1;
}
