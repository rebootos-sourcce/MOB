// Isolated candidate. Never open a production database or read legacy storage.
export async function openFixtureStore(name, validate, indexedDB = globalThis.indexedDB) {
 if(!name.startsWith('atuned-v2-fixture-'))throw Error('fixture database only');
 const req=indexedDB.open(name,1);
 req.onupgradeneeded=()=>req.result.createObjectStore('record');
 const db=await new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);req.onblocked=()=>no(Error('blocked'));});
 const clone=x=>JSON.parse(JSON.stringify(x));
 const good=rows=>Array.isArray(rows)&&rows.length>0&&rows.every(x=>x&&typeof x.id==='string'&&x.id&&validate(x)===true)&&new Set(rows.map(x=>x.id)).size===rows.length;
 const deny=reason=>({ok:false,reason});
 function run(mode,fn){return new Promise((resolve,reject)=>{
  const tx=db.transaction('record',mode),store=tx.objectStore('record'),get=store.get('envelope');let result;
  get.onsuccess=()=>{try{result=fn(get.result,store,tx);}catch(e){result=deny('transaction_refused');tx.abort();}};
  tx.oncomplete=()=>resolve(result);tx.onabort=()=>resolve(result?.ok===false?result:deny('transaction_aborted'));tx.onerror=()=>{};
 });}
 return {
  close:()=>db.close(),read:()=>run('readonly',x=>x?clone(x):null),
  migrate(raw,{quiescent=false,abort=false}={}){return run('readwrite',(x,store,tx)=>{
   if(x)return deny('already_migrated');if(!quiescent)return deny('legacy_writer_active');
   let rows;try{rows=JSON.parse(raw);if(!good(rows))return deny('invalid_legacy');}catch(_){return deny('invalid_legacy');}
   store.put({revision:0,records:clone(rows),backup:raw},'envelope');if(abort){tx.abort();return deny('migration_aborted');}return {ok:true,revision:0};
  });},
  transact(intent,host,mutate,{abort=false}={}){return run('readwrite',(x,store,tx)=>{
   if(!x)return deny('not_migrated');if(!intent||!host||host.own!==true||host.profileId!==intent.profileId||host.session!==intent.session||host.confirm(intent)!==true)return deny('unauthorized');
   if(intent.revision!==x.revision)return deny('stale_revision');if(!x.records.some(r=>r.id===intent.profileId))return deny('profile_missing');
   const rows=mutate(clone(x.records));if(!good(rows))return deny('invalid_candidate');
   if(rows.length!==x.records.length||x.records.some(r=>!rows.some(y=>y.id===r.id))||x.records.some(r=>r.id!==intent.profileId&&JSON.stringify(r)!==JSON.stringify(rows.find(y=>y.id===r.id))))return deny('scope_violation');
   store.put({...x,revision:x.revision+1,records:clone(rows)},'envelope');if(abort){tx.abort();return deny('transaction_aborted');}return {ok:true,revision:x.revision+1};
  });}
 };
}
