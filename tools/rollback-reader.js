/* Synthetic rollback reader contract. No real records, network, or persisted data.
   Run on the freshly rebuilt target, using this guard from the dispatching main. */
'use strict';
const fs=require('fs'), vm=require('vm'), assert=require('assert');
function load(file){
 const ctx={module:{exports:{}},console};
 vm.createContext(ctx);
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:'rollback-target-engine.js',timeout:10000});
 return ctx.module.exports;
}
function verify(E){
 const store=Object.create(null), J=JSON.stringify;
 const copy=x=>JSON.parse(J(x));
 const at=n=>new Date(Date.UTC(2026,2,10+n,12)).toISOString();
 E.bindStore(k=>store[k]??null,(k,v)=>{store[k]=v;});
 const p=E.pNew('Synthetic rollback compatibility');
 const a=E.dlyDayOpen(p,at(0),E.pSave), b=E.dlyDayOpen(p,at(1),E.pSave);
 assert(a.day&&b.day,'target must seal two synthetic days');
 const aim=E.dlyAimSet(p,at(1),'Take a walk today','Throat');
 assert(aim.ok,'target must accept a synthetic associated event');
 p.summaries=aim.S;
 const f=JSON.parse(E.pExport());
 f.summaries.days[0].alg=5; f.summaries.days[1].alg=6;
 const wanted=J(f.summaries), errs=[];
 const clean=E.dlyValidate(errs,copy(f.summaries),'summaries',{now:at(2)});
 assert(!errs.length&&J(clean)===wanted,'target must preserve both known sealed stamps and associated events');
 const v=E.validateProfile(copy(f));
 assert(v.ok&&J(v.profile.summaries)===wanted,'target profile reader must preserve mixed history');
 const imported=E.pImport(J(f));
 assert(imported&&J(imported.summaries)===wanted,'target must import mixed history without restamping');
 assert(J(JSON.parse(E.pExport()).summaries)===wanted,'target must export unchanged mixed history');
 assert(E.pSave(),'target must save mixed history');
 const stored=E.pStore().find(x=>x.id===imported.id);
 assert(stored&&J(stored.summaries)===wanted,'target stored reader must preserve mixed history');
 const reopened=E.dlyDayOpen(imported,at(1),E.pSave);
 assert(reopened.result==='already'&&reopened.day.alg===6,'target must not recompose version-6 frozen history');
 const next=E.dlyDayOpen(imported,at(2),E.pSave);
 assert(next.day&&next.day.alg===E.TRACE_ALG&&J(imported.summaries.days.slice(0,2))===J(f.summaries.days),'new seals use the target writer and preserve old days');
}
function main(){
 const file=process.argv[2];
 assert(file,'supply a freshly rebuilt engine.js');
 verify(load(file));
 if(process.argv.includes('--self-test')){
  // Known-bad boundary injection: the same real engine, with its profile
  // reader refusing a mixed-version bank. Never count that refusal as a pass.
  const bad=load(file), original=bad.validateProfile;
  bad.validateProfile=function(p){
   if(p.summaries&&p.summaries.days.some(d=>d.alg===6))return {ok:false};
   return original.apply(this,arguments);
  };
  assert.throws(()=>verify(bad),/target profile reader must preserve mixed history/);
  console.log('rollback reader negative control: refusal detected');
 }
 console.log('rollback reader: mixed version 5/6 history preserved');
}
if(require.main===module){try{main();}catch(e){console.error('FAIL rollback reader compatibility: '+e.message);process.exitCode=1;}}
module.exports={verify};
