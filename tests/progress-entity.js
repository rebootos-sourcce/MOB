/* Actual engine integration gate: run after BUILD-engine.sh. */
'use strict';
const assert=require('assert'), e=require('../engine.js');
let n=0;function yes(v,m){assert(v,m);n++}
const now=new Date().toISOString();
const marks=p=>p.progress.marks.map(x=>x.k);
const settle=p=>{const add=e.progressSettle(p,now), r=e.progressApply(p,add);yes(r.ok,JSON.stringify(r.errs));p.progress=r.progress;return add};
const cat=e.pgEntityCatalogue();
yes(cat.length===new Set(cat.map(x=>x.k)).size,'unique registry identities');
yes(cat.filter(x=>x.family==='fetter').length===108,'108 somatic Fetters');
yes(cat.filter(x=>x.family==='saboteur').length===33,'33 named Saboteurs');
yes(cat.filter(x=>/^X/.test(x.code)&&x.status.startsWith('staged_')).length===30,'30 named structures remain explicitly staged');
yes(cat.filter(x=>/^X/.test(x.code)&&x.status==='eligible_confirmed_hit').length===23,'23 named structures eligible for optional explicit hit');
const p=e.blankProfile('Entity fixture');
p.story.entries.push({t:now,text:'Fixture',imprints:1,bands:{},ob:{yes:[1,2,108,109],no:[3]}});
settle(p);
for(const id of [1,2,108])yes(marks(p).includes('entity:fetter:'+id),'confirmed Fetter '+id);
for(const id of [3,109])yes(!marks(p).includes('entity:fetter:'+id),'declined or non-somatic '+id);
yes(e.pointsRead(p).n===2,'one story credit, no Fetter bonus');
yes(!e.progressSettle(p,now).marks.length,'idempotent Fetter grant');
const q=e.blankProfile('Release fixture');
const defs=[['sab','Negotiator','entity:saboteur:S01'],['cx','Negotiator + Micromanager','entity:complex:S01+S02'],['hy','Grandiosity','entity:hypercomplex:K1'],['sup','Grandiosity / Predatory','entity:supercomplex:K1/K2']];
const run='session_1234';
yes(e.relHitExecute(q,run,defs.map(([fam,nm])=>({fam,nm})),now).ok,'execute recorded');
yes(!e.progressSettle(q,now).marks.some(x=>x.k.startsWith('entity:')),'execute does not earn');
let seq=0;function decide(fam,nm,cmd,sid=run){return e.relHitDecide(q,{ev:'decision_'+String(++seq).padStart(4,'0'),sid,pat:e.relHitPat(fam,nm),cmd,mode:'control'},now)}
yes(decide('sab','Negotiator','hold').ok,'hold recorded');
yes(!e.progressSettle(q,now).marks.some(x=>x.k.startsWith('entity:')),'hold does not earn');
for(const [fam,nm,k] of defs){yes(decide(fam,nm,'hit').ok,'hit '+fam);settle(q);yes(marks(q).includes(k),'earned '+k)}
yes(e.pointsRead(q).n===0,'no points for release-hit awards');
yes(!e.progressSettle(q,now).marks.length,'no replay duplicate');
yes(decide('sup','Grandiosity / Predatory','reject').ok,'correction recorded');
settle(q);yes(marks(q).includes(defs[3][2]),'earned receipt survives correction');
yes(e.progressWhy(q,defs[3][2],now).rows[0].status==='removed','corrected evidence disclosed');
const checked=e.validateProfile(JSON.parse(JSON.stringify(q)),{stored:true});
yes(checked.ok,JSON.stringify(checked.errs));
yes(checked.profile.progress.marks.filter(x=>x.k.startsWith('entity:')).length===4,'profile round trip');
const named=e.blankProfile('Named fixture');
const candidateReading={sabs:[{kind:'sab',nm:e.codeName('S02'),parts:[{i:1,b:'Root',sq:2}]},{kind:'sab',nm:e.codeName('S11'),parts:[{i:2,b:'Root',sq:3}]}]};
yes(e.pgNamedReleaseCandidates(candidateReading,[1]).length===0,'every constituent must be reached');
yes(e.pgNamedReleaseCandidates(candidateReading,[1,2]).some(x=>x.code==='X01'),'defined composition, each constituent reached');
yes(e.relHitPat('ncx','Dominance Enforcement')==='ncx:x01','stable named identity');
yes(e.relHitPat('ncx','Narcissistic')===null&&e.relHitPat('nhy','Psychopathy')===null,'clinical names and disputed tier withheld');
yes(e.relHitPat('nhy','Dysregulation')===null,'missing composition withheld');
yes(e.relHitPat('nhy','Dominance Enforcement')===null,'wrong named tier refused');
yes(e.relHitExecute(named,'named_session_01',[{fam:'ncx',nm:'Dominance Enforcement'}],now).ok,'optional presentation recorded');
yes(!e.progressSettle(named,now).marks.some(x=>x.k==='entity:complex:X01'),'presentation is not earned');
yes(e.relHitDecide(named,{ev:'named_hold_01',sid:'named_session_01',pat:'ncx:x01',cmd:'hold',mode:'control'},now).ok,'named hold');
yes(!e.progressSettle(named,now).marks.some(x=>x.k==='entity:complex:X01'),'hold is not earned');
yes(e.relHitDecide(named,{ev:'named_hit_01',sid:'named_session_01',pat:'ncx:x01',cmd:'hit',mode:'control'},now).ok,'explicit named hit');
settle(named);yes(marks(named).includes('entity:complex:X01'),'one named receipt');yes(!e.progressSettle(named,now).marks.length,'named replay idempotent');yes(e.pointsRead(named).n===0,'no extra credits');
yes(e.validateProfile(JSON.parse(JSON.stringify(named)),{stored:true}).ok,'named receipt and hit ledger round trip');
const coverage=e.pgNamedStructureCoverage();
let checkedNamed=0;
for(const row of coverage){
 const def=cat.find(x=>x.code===row.code),fam=def.family==='complex'?'ncx':'nhy';
 const pat=e.relHitPat(fam,def.nm);
 if(row.award!=='explicit_named_hit'){yes(pat===null,'staged named identity '+row.code);continue;}
 const parts=e.structPartsOf(row.code),profile=e.blankProfile('Registry '+row.code);
 const reading={sabs:parts.sabs.map((code,i)=>({kind:'sab',nm:e.codeName(code),parts:[{i:i+1,b:'Root',sq:1}]}))};
 const ids=parts.sabs.map((_,i)=>i+1);
 yes(e.pgNamedReleaseCandidates(reading,ids).some(x=>x.code===row.code),'reachable '+row.code);
 yes(pat===fam+':'+row.code.toLowerCase(),'stable ID '+row.code);
 yes(e.relHitExecute(profile,'session_'+row.code,[{fam,nm:def.nm}],now).ok,'execute '+row.code);
 yes(e.relHitDecide(profile,{ev:'confirm_'+row.code,sid:'session_'+row.code,pat,cmd:'hit',mode:'control'},now).ok,'hit '+row.code);
 settle(profile);
 yes(marks(profile).filter(x=>x===def.k).length===1,'exact receipt '+row.code);
 yes(e.progressSettle(profile,now).marks.length===0,'replay '+row.code);
 yes(e.validateProfile(JSON.parse(JSON.stringify(profile)),{stored:true}).ok,'roundtrip '+row.code);
 checkedNamed++;
}
yes(checkedNamed===23,'every eligible named structure verified');
const supers=e.pgSuperCatalogue();
yes(supers.length===66,'66 resolver-valid family/pole pairs');
yes(supers.filter(x=>x.composition==='families').length===15,'15 family-only pairs');
yes(supers.every(x=>e.codeKind(x.code)==='family-pair'),'all super identities resolve');
yes(cat.filter(x=>x.family==='supercomplex').length===66,'catalogue includes fourth rung');
for(const def of supers){
 const f=e.blankProfile('Fourth rung'), reverse=def.nm.split(' / ').reverse().join(' / ');
 for(const [i,nm] of [def.nm,reverse].entries()){
  const sid='super_session_'+i,pat=e.relHitPat('sup',nm);
  yes(e.relHitExecute(f,sid,[{fam:'sup',nm}],now).ok,'super execution '+def.code);
  yes(e.relHitDecide(f,{ev:'super_decision_'+i,sid,pat,cmd:'hit',mode:'control'},now).ok,'super hit '+def.code);
  settle(f);
 }
 yes(marks(f).filter(k=>k===def.k).length===1,'reverse alias grants once '+def.code);
 yes(marks(f).filter(k=>k.startsWith('entity:supercomplex:')).length===1,'no alternate super key '+def.code);
 yes(e.validateProfile(JSON.parse(JSON.stringify(f)),{stored:true}).ok,'super roundtrip '+def.code);
}
const masks=e.pgMaskCatalogue();
yes(masks.length===6&&cat.filter(x=>x.family==='mask').length===6,'all masks represented');
yes(masks.filter(x=>x.status==='eligible_confirmed_hit').length===5,'five visible masks');
yes(masks.find(x=>x.nm==='Professional').status==='staged_hidden','Professional remains hidden');
yes(e.relHitPat('mask','Professional')===null,'hidden mask cannot be presented');
yes(e.relHitPat('mask','unknown')===null,'unknown mask refused');
yes(e.relHitPat('mask','Religious / Moral Mask')==='mask:ideological','alias uses canonical key');
for(const def of masks.filter(x=>x.status==='eligible_confirmed_hit')){
 const f=e.blankProfile('Mask '+def.nm), m=e.maskNamed(def.nm), addr=e.NODES.find(x=>x.i<=108&&m.b.includes(x.b));
 const reading={maskRing:[{nm:def.nm,w:1}],carrying:[{i:addr.i,sq:2}]};
 yes(e.pgMaskReleaseCandidates(reading,[]).length===0,'unreached mask not offered');
 yes(e.pgMaskReleaseCandidates({maskRing:[{nm:def.nm,w:0}],carrying:reading.carrying},[addr.i]).length===0,'zero mask reading not offered');
 yes(e.pgMaskReleaseCandidates({maskRing:reading.maskRing,carrying:[{i:addr.i,sq:0}]},[addr.i]).length===0,'uncarried address not offered');
 yes(e.pgMaskReleaseCandidates(reading,[addr.i]).some(x=>x.code===def.code),'reached charged address offers '+def.code);
 const sid='mask_session_01',pat=e.relHitPat('mask',def.nm);
 yes(e.relHitExecute(f,sid,[{fam:'mask',nm:def.nm}],now).ok,'mask presentation');
 yes(!e.progressSettle(f,now).marks.some(x=>x.k===def.k),'presentation is not achievement');
 yes(!e.relHitDecide(f,{ev:'mask_voice_01',sid,pat,cmd:'hit',mode:'voice',raw:'hit',conf:1},now).ok,'mask voice refused');
 yes(e.relHitDecide(f,{ev:'mask_hold_01',sid,pat,cmd:'hold',mode:'control'},now).ok,'mask hold');
 yes(!e.progressSettle(f,now).marks.some(x=>x.k===def.k),'hold is not achievement');
 yes(e.relHitDecide(f,{ev:'mask_hit_01',sid,pat,cmd:'hit',mode:'control'},now).ok,'mask explicit hit');
 settle(f);yes(marks(f).filter(k=>k===def.k).length===1,'earned once '+def.code);
 yes(e.relHitDecide(f,{ev:'mask_reject_01',sid,pat,cmd:'reject',mode:'control'},now).ok,'mask correction');
 settle(f);yes(marks(f).includes(def.k)&&e.progressWhy(f,def.k,now).rows[0].status==='removed','mask receipt preserved; corrected evidence labelled');
 yes(e.pointsRead(f).n===0,'no mask bonus');
 yes(e.validateProfile(JSON.parse(JSON.stringify(f)),{stored:true}).ok,'mask round trip');
}
const alias=e.blankProfile('Mask alias');
for(const [i,nm] of ['Ideological','Religious / Moral Mask'].entries()){
 const sid='alias_session_'+i,pat=e.relHitPat('mask',nm);
 yes(e.relHitExecute(alias,sid,[{fam:'mask',nm}],now).ok,'alias presentation');
 yes(e.relHitDecide(alias,{ev:'alias_confirm_'+i,sid,pat,cmd:'hit',mode:'control'},now).ok,'alias confirmed');
 settle(alias);
}
yes(marks(alias).filter(k=>k.startsWith('entity:mask:')).join(',')==='entity:mask:ideological','alias cannot double grant');
const store=new Map();let fail=false;
e.bindStore(k=>store.get(k)||null,(k,v)=>{if(fail&&k===e.PKEY){fail=false;store.set(k,'corrupt');throw Error('injected');}store.set(k,v)},k=>store.delete(k));
const live=e.pNew('Durability fixture');
const before=JSON.stringify(live.progress), raw=store.get(e.PKEY);
live.meter.firsts.push({k:'addr:17',t:now,nm:'Fixture'});
fail=true;yes(!e.pPersist(),'refused storage write');
yes(JSON.stringify(live.progress)===before,'receipt rollback');
yes(store.get(e.PKEY)===raw,'disk rollback');
yes(e.pPersist(),'retry succeeds');
yes(e.pointsRead(live).n===5,'exactly one credit after retry');
yes(e.pPersist()&&e.pointsRead(live).n===5,'second save idempotent');
const saved=e.pStore().find(x=>x.name==='Durability fixture'||x.nm==='Durability fixture'||x.id===live.id);
yes(saved&&e.pointsRead(saved).n===5,'durable readback');
/* Actual computed reading -> simulated release review -> receipt -> claim.
   Does not execute a browser release or establish canonical reachability. */
function runtimeAchievementFixture(e,yes){
 const registry=e.pgEntityCatalogue(false), candidates=e.pgSuperCatalogue();
 yes(!registry.some(x=>x.family==='supercomplex'),'registry-only report excludes resolver pair possibilities');
 yes(candidates.every(x=>x.provenance==='runtime_derived'),'resolver possibilities retain derived provenance');
 const p=e.blankProfile('Runtime receipt fixture'), now=new Date().toISOString();
 for(const a of Object.values(p.axes)){a.held=8;a.opp=0;}
 e.loadProfile(p);
 const r=e.compute(), before=JSON.stringify([r.CQ,r.DQ,r.SQ]);
 const ids=r.carrying.map(n=>n.i), reached=new Set(ids);
 const supers=r.sups.filter(s=>e.leaves(s).some(n=>reached.has(n.i)));
 yes(supers.length>0,'controlled compute fixture produces a reached runtime super-complex');
 yes(supers.every(s=>e.codeOfEntry(s).ok),'actual computed pair resolves');
 const masks=e.pgMaskReleaseCandidates(r,ids);
 yes(masks.length===5&&masks.every(m=>m.reach>0),'actual reading and reached addresses offer all five visible masks in this fixture');
 yes(!masks.some(m=>m.code==='professional'),'hidden mask not offered');
 const defs=supers.map(s=>({fam:'sup',nm:s.nm,k:'entity:supercomplex:'+e.codeOfEntry(s).code}))
   .concat(masks.map(m=>({fam:'mask',nm:m.nm,k:'entity:mask:'+m.code})));
 const keys=()=>p.progress.marks.filter(m=>m.k.startsWith('entity:')).map(m=>m.k).sort();
 const settle=()=>{const a=e.progressApply(p,e.progressSettle(p,now));yes(a.ok,'computed fixture settles');p.progress=a.progress;};
 const sid='runtime_session_01';
 yes(!e.progressSettle(p,now).marks.some(m=>m.k.startsWith('entity:')),'computed reading alone earns no entity receipt');
 yes(e.relHitExecute(p,sid,defs.map(({fam,nm})=>({fam,nm})),now).ok,'simulated review presentation saved');
 settle();yes(keys().length===0,'execution alone earns no entity receipt');
 for(const [i,d] of defs.entries()){
  const pat=e.relHitPat(d.fam,d.nm),decide=cmd=>e.relHitDecide(p,{ev:'runtime_'+cmd+'_'+i,sid,pat,cmd,mode:'control'},now);
  yes(decide('hold').ok,'hold accepted for '+d.k);settle();yes(!keys().includes(d.k),'hold grants no receipt');
  yes(decide('hit').ok,'confirmed hit accepted for '+d.k);settle();yes(keys().filter(k=>k===d.k).length===1,'one earned receipt for '+d.k);
  yes(decide('reject').ok,'correction accepted for '+d.k);settle();
  yes(keys().includes(d.k)&&e.progressWhy(p,d.k,now).rows[0].status==='removed','correction preserves receipt and discloses evidence state');
 }
 yes(JSON.stringify(keys())===JSON.stringify(defs.map(d=>d.k).sort()),'only actual fixture confirmations earned');
 yes(e.pointsRead(p).n===0,'entity feedback does not award points');
 const after=e.compute();yes(JSON.stringify([after.CQ,after.DQ,after.SQ])===before,'entity feedback does not alter CQ DQ SQ');
 yes(!e.progressSettle(p,now).marks.length,'replay cannot grant another receipt');
 const claim=e.journeyClaim(p,now);yes(claim.ok,'account claim accepts earned receipts');
 yes(JSON.stringify(claim.claim.body.progress)===JSON.stringify(p.progress),'claim preserves corrected-evidence receipts');
 const check=e.journeyClaimCheck(claim.claim,now);yes(check.ok&&JSON.stringify(check.body.progress)===JSON.stringify(p.progress),'claim boundary preserves complete receipt bag');
 yes(['name','id','who','ui','plan'].every(k=>!(k in claim.claim.body)),'account claim preserves existing private-field exclusions');
 const known=new Set(e.JOURNEY_CLAIM_SEND.concat(e.JOURNEY_CLAIM_NEVER));
 yes(Object.keys(p).every(k=>known.has(k)),'all top-level fields have explicit account-claim classification');
 const restored=e.validateProfile(JSON.parse(JSON.stringify(p)),{stored:true});
 yes(restored.ok&&JSON.stringify(restored.profile.progress)===JSON.stringify(p.progress),'computed receipt bag survives profile reload');
 e.loadProfile(e.blankProfile('after runtime achievement fixture'));
 return {registryRows:registry.length,resolverCandidates:candidates.length,actualSuperPairs:supers.map(s=>e.codeOfEntry(s).code),maskReceipts:masks.length,earned:defs.length};
}
console.log('progress runtime fixture: '+JSON.stringify(runtimeAchievementFixture(e,yes)));
console.log('progress entity: '+n+' assertions passed');
