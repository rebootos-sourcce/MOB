/* The shipped engine is the fixture. Run before and after the feature lands. */
const assert=require('node:assert/strict');
const E=require(require('node:path').resolve(process.env.ENGINE||'engine.js'));
const now=Date.parse('2026-10-02T12:00:00.000Z');
const day='2026-10-02T09:00:00.000Z';
const p=E.blankProfile('Credits gate');
assert.equal(typeof E.progressSettle,'function','an act needs a credit settlement');
assert.equal(typeof E.storeUnlock,'function','the store needs a purchase boundary');
assert.equal(typeof E.progressValidate,'function','the profile boundary must validate receipts');
p.rituals.push({t:day,done:false,min:5});
assert.equal(E.progressSettle(p,now).credits.length,0,'a planned ritual never pays');
p.rituals.push({t:'2027-01-01T09:00:00.000Z',done:true,min:5});
assert.equal(E.progressSettle(p,now).credits.length,0,'a future ritual never pays');
p.rituals[0].done=true;
p.rituals.push({t:day,done:true,min:5});
p.story.entries.push({t:day,imprints:1,text:'Tight chest'});
p.story.entries.push({t:day,imprints:1,text:'Still tight'});
p.meter.firsts.push({k:'addr:1',t:day,nm:'First release'});
let pending=E.progressSettle(p,now);
assert.deepEqual(E.progressEvents(p,now),E.progressEvents(p,now),'event ids are deterministic');
assert.equal(E.progressEvents(p,now).every(x=>x.day===E.pracDay(x.at)&&x.src&&x.ref),true);
assert.deepEqual(pending.credits.map(x=>[x.id,x.n]).sort(),
 [['ad:1',5],['rd:'+E.pracDay(day),5],['sd:'+E.pracDay(day),2]].sort());
let applied=E.progressApply(p,pending);
assert.equal(applied.ok,true,applied.errs&&applied.errs[0]);
p.progress=applied.progress;
assert.equal(E.pointsRead(p).n,12);
assert.equal(E.progressSettle(p,now).credits.length,0,'an event cannot pay twice');
assert.equal(E.progressApply(p,{credits:[p.progress.credits[0]],marks:[],seen:[]}).ok,false,
 'the append boundary refuses duplicate receipts');
p.rituals=[];p.story.entries=[];p.meter.firsts=[];
assert.equal(E.pointsRead(p).n,12,'deleting evidence never takes earned points');
assert.equal(E.progressWhy(p,'ad:1').rows[0].status,'removed');
let bought=E.storeUnlock(p,'ring.copper',day);
assert.equal(bought.ok,true,bought.errs&&bought.errs[0]);
p.progress=bought.progress;
assert.equal(E.pointsRead(p).n,12,'spending does not rewrite lifetime points');
assert.equal(E.storeRead(p).available,12-E.storeRead(p).spent);
assert.equal(E.storeRead(p).owned.includes('ring.copper'),true);
assert.equal(E.storeUnlock(p,'ring.copper',day).ok,false,'one item cannot be bought twice');
assert.equal(E.storeUnlock(p,'ring.slate',day).ok,false,'insufficient points refuse');
assert.equal(E.storeUnlock(p,'missing.item',day).ok,false,'unknown store keys refuse');
let valid=E.validateProfile(JSON.parse(JSON.stringify(p)));
assert.equal(valid.ok,true,valid.errs&&valid.errs[0]);
assert.deepEqual(valid.profile.progress,p.progress,'import and boot keep receipts');
const claim=E.journeyClaim(valid.profile,now);
assert.equal(claim.ok,true,claim.errs&&claim.errs[0]);
assert.equal(Object.hasOwn(claim.claim.body,'progress'),false,'credits and purchases stay on device');
for(const [field,value] of [['n',9999],['r','1'],['at','bad']]){
 const q=JSON.parse(JSON.stringify(p));q.progress.credits[0][field]=value;
 const v=E.validateProfile(q);assert.equal(v.ok,false,field+' must be refused');
 assert.match(v.errs.join(' '),new RegExp('progress\\.credits.*'+field));
}
for(const bad of [42,[],{v:1,credits:'x',marks:[],seen:[]},{v:1,credits:[],marks:[],seen:[],balance:100}]){
 const q=JSON.parse(JSON.stringify(p));q.progress=bad;
 assert.equal(E.validateProfile(q).ok,false,'wrong typed or unknown progress must be refused');
}
for(const [field,value] of [['k','ring.unknown'],['n',9999],['at','bad']]){
 const q=JSON.parse(JSON.stringify(p));q.progress.buys[0][field]=value;
 const v=E.validateProfile(q);assert.equal(v.ok,false,field+' purchase field must be refused');
 assert.match(v.errs.join(' '),new RegExp('progress\\.buys.*'+field));
}
const old=JSON.parse(JSON.stringify(p));delete old.progress;
assert.deepEqual(E.validateProfile(old).profile.progress,E.progressBlank(),'old records migrate from blank');
const legacy=JSON.parse(JSON.stringify(old));legacy.rituals=[{t:day,done:true,min:5}];
const migrated=E.validateProfile(legacy).profile;
const restored=E.progressApply(migrated,E.progressSettle(migrated,now));
assert.equal(restored.ok,true);
assert.equal(restored.progress.credits[0].at,day,'backfill keeps the act date');
assert.equal(E.validateProfile({...legacy,progress:restored.progress}).ok,true);
const disk={[E.PKEY]:JSON.stringify([legacy])};
E.bindStore(k=>disk[k]||null,(k,v)=>{disk[k]=v;},k=>{delete disk[k];});
const boot=E.pStore();
assert.equal(boot.length,1,'old record loads at boot');
assert.equal(E.pointsRead(boot[0]).n,5,'boot backfills a practised day');
assert.equal(E.pointsRead(E.pStore()[0]).n,5,'a second boot cannot double credit');
const saved={};let refuse=false;
E.bindStore(k=>saved[k]??null,(k,v)=>{if(!refuse)saved[k]=v;},k=>{delete saved[k];});
const own=E.pNew('Write gate');E.loadProfile(own);
own.rituals.push({t:new Date().toISOString(),done:true,min:5});
refuse=true;
assert.equal(E.pSave(),false,'a refused browser write reports failure');
assert.equal(E.pointsRead(own).n,0,'a refused write leaves no paid receipt in memory');
refuse=false;
assert.equal(E.pSave(),true,'retry saves the act');
assert.equal(E.pointsRead(own).n,5);
assert.equal(JSON.parse(saved[E.PKEY]).find(x=>x.id===own.id).progress.credits.length,1,
 'a successful save carries one receipt to durable storage');
const otherTab=JSON.parse(saved[E.PKEY]);
otherTab.find(x=>x.id===own.id).progress.credits.push({id:'ad:1',n:5,r:1,at:day});
saved[E.PKEY]=JSON.stringify(otherTab);
assert.equal(E.pSave(),false,'stale tab refuses to overwrite a newer receipt');
assert.equal(JSON.parse(saved[E.PKEY]).find(x=>x.id===own.id).progress.credits.length,2,
 'the other tab receipt stays on disk');
console.log('progress: credits, store, and boundary assertions passed');
