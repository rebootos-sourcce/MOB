'use strict';
// In-memory transaction contract fixture. Not IndexedDB, not a live writer.
// All mutations operate on a copy and require a fresh revision and trusted host.
const copy=x=>JSON.parse(JSON.stringify(x));
function memoryStore(validate){
 let current=null,legacy=null,tail=Promise.resolve();
 const enqueue=fn=>{const p=tail.then(fn);tail=p.catch(()=>{});return p;};
 const no=reason=>({ok:false,reason});
 const good=records=>Array.isArray(records)&&records.length>0&&new Set(records.map(x=>x.id)).size===records.length&&records.every(x=>x&&typeof x.id==='string'&&x.id&&validate(x));
 return {
 read:()=>current&&copy(current),backup:()=>legacy,
 migrate(raw,{quiescent=false,fail=false}={}){return enqueue(()=>{
  if(current)return no('already_migrated');if(!quiescent)return no('legacy_writer_active');
  let records;try{records=JSON.parse(raw);if(!good(records))return no('invalid_legacy');}catch(_){return no('invalid_legacy');}
  if(fail)return no('migration_aborted');
  legacy=raw;current={revision:0,records:copy(records)};return {ok:true,revision:0};
 });},
 transact(intent,host,mutate,{fail=false,ambiguous=false}={}){return enqueue(()=>{
  if(!current)return no('not_migrated');
  if(!intent||!host||host.own!==true||host.profileId!==intent.profileId||host.session!==intent.session||!host.confirm(intent))return no('unauthorized');
  if(intent.revision!==current.revision)return no('stale_revision');
  if(!current.records.some(x=>x.id===intent.profileId))return no('profile_missing');
  let draft;try{draft=mutate(copy(current.records));if(!good(draft))return no('invalid_candidate');
  // This fixture supports own-record updates only; create/delete/sync need separately reviewed intents.
  if(draft.length!==current.records.length||current.records.some(x=>!draft.some(y=>y.id===x.id))||current.records.some(x=>x.id!==intent.profileId&&JSON.stringify(x)!==JSON.stringify(draft.find(y=>y.id===x.id))))return no('scope_violation');}catch(_){return no('mutation_refused');}
  if(fail)return no('transaction_aborted');
  current={revision:current.revision+1,records:copy(draft)};
  if(ambiguous)return {...no('reconcile_required'),unknownCommit:true};
  return {ok:true,revision:current.revision};
 });}
 };
}
async function tests(){
 let n=0;const ck=(x,s)=>{if(!x)throw Error(s);n++},s=memoryStore(x=>Number.isInteger(x.n)&&x.n>=0),raw=JSON.stringify([{id:'p',n:0},{id:'q',n:1}]),session={},host={own:true,profileId:'p',session,confirm:i=>i.gesture==='yes'},i=revision=>({profileId:'p',session,revision,gesture:'yes'}),add=xs=>{xs[0].n++;return xs;};
 ck(!(await s.migrate(raw)).ok,'active legacy writer');ck(!(await s.migrate('bad',{quiescent:true})).ok,'corrupt');ck(!(await s.migrate(raw,{quiescent:true,fail:true})).ok&&!s.read(),'interrupted migration');ck((await s.migrate(raw,{quiescent:true})).ok,'migration');ck(s.backup()===raw,'immutable legacy backup');ck(!(await s.migrate(raw,{quiescent:true})).ok,'duplicate migration');
 const both=await Promise.all([s.transact(i(0),host,add),s.transact(i(0),host,add)]);ck(both[0].ok&&both[1].reason==='stale_revision','competing writes');ck(s.read().records[0].n===1,'no lost overwrite');ck((await s.transact(i(1),host,add)).ok,'fresh intent');ck(s.read().records[0].n===2,'second action');ck(!(await s.transact(i(2),{...host,session:{}},add)).ok,'session');ck(!(await s.transact(i(2),{...host,profileId:'q'},add)).ok,'profile');ck(!(await s.transact({...i(2),gesture:'no'},host,add)).ok,'gesture');
 const snap=JSON.stringify(s.read());ck((await s.transact(i(2),host,x=>{x[1].n++;return x;})).reason==='scope_violation','cross-profile mutation');ck((await s.transact(i(2),host,x=>x.filter(y=>y.id==='p'))).reason==='scope_violation','unscoped deletion');ck(!(await s.transact(i(2),host,x=>[...x,x[0]])).ok,'duplicate imported ID');ck(!(await s.transact(i(2),host,x=>{x[0].n=-1;return x;})).ok,'invalid import');ck(!(await s.transact(i(2),host,()=>{throw Error('abort')})).ok,'mutator throws');ck(!(await s.transact(i(2),host,add,{fail:true})).ok,'transaction abort');ck(JSON.stringify(s.read())===snap,'all failures atomic');
 const x=await s.transact(i(2),host,add,{ambiguous:true});ck(x.unknownCommit&&x.reason==='reconcile_required','uncertain receipt');ck(s.read().revision===3&&s.read().records[0].n===3,'readback reconciles');ck(!(await s.transact(i(2),host,add)).ok,'blind replay refused');let c=s.read();c.records[0].n=99;ck(s.read().records[0].n===3,'read copies');ck(s.backup()===raw,'backup preserved');ck(s.read().records[1].n===1,'unrelated record preserved');return {passed:n,failed:0};
}
module.exports={memoryStore,tests};
if(require.main===module)tests().then(console.log).catch(e=>{console.error(e);process.exitCode=1;});
