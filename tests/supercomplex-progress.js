'use strict';
// Synthetic integration acceptance, not clinical or canonical validation.
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
let n=0;function ok(x,m){if(!x)throw Error(m);n++;}
const now=new Date().toISOString(),p=E.blankProfile('combined synthetic fixture');
for(const axis of Object.values(p.axes)){axis.held=8;axis.opp=0;}
E.loadProfile(p);
const r=E.compute(),before=JSON.stringify([r.CQ,r.DQ,r.SQ]),graph=E.traceFromRecord(p,undefined,r);
ok(Array.isArray(graph.nodes),'trace graph');ok(r.sups.length>0,'computed pair');
const pair=r.sups[0],code=E.codeOfEntry(pair).code,key='entity:supercomplex:'+code;
ok(graph.nodes.some(x=>x.type==='super_complex'&&x.entityCode===code),'trace identity matches pair');
ok(E.pgMarkDef(key).code===code,'receipt identity matches pair');
const reverse=pair.nm.split(' / ').reverse().join(' / ');
ok(E.codeOfEntry({kind:'sup',nm:reverse}).code===code,'reverse alias');
const settle=()=>{const a=E.progressApply(p,E.progressSettle(p,now));ok(a.ok,'settle');p.progress=a.progress;};
const earned=()=>p.progress.marks.filter(x=>x.k===key);
ok(!E.progressSettle(p,now).marks.some(x=>x.k===key),'read and trace earn nothing');
const sid='combined_session_01',pat=E.relHitPat('sup',pair.nm);
ok(E.relHitExecute(p,sid,[{fam:'sup',nm:pair.nm}],now).ok,'saved presentation');
settle();ok(earned().length===0,'execution earns nothing');
function decide(cmd,ev){return E.relHitDecide(p,{ev,sid,pat,cmd,mode:'control'},now);}
ok(decide('hold','combined_hold_01').ok,'hold accepted');settle();ok(earned().length===0,'hold earns nothing');
ok(decide('hit','combined_hit_01').ok,'hit accepted');settle();ok(earned().length===1,'one receipt');
ok(E.progressWhy(p,key,now).rows.some(x=>x.status==='present'),'current evidence');
ok(decide('hit','combined_repeat_01').ok,'repeat accepted');settle();ok(earned().length===1,'repeat earns nothing extra');
ok(decide('reject','combined_reject_01').ok,'correction');settle();
ok(earned().length===1&&E.progressWhy(p,key,now).rows.every(x=>x.status==='removed'),'historical receipt distinct from current hit');
ok(E.pointsRead(p).n===0,'no points for entity feedback');
const after=E.compute();ok(JSON.stringify([after.CQ,after.DQ,after.SQ])===before,'scores unchanged');
ok(!E.progressSettle(E.blankProfile('other synthetic record'),now).marks.some(x=>x.k===key),'record isolation');
const restored=E.validateProfile(JSON.parse(JSON.stringify(p)),{stored:true});
ok(restored.ok&&restored.profile.progress.marks.some(x=>x.k===key),'reload');
const claim=E.journeyClaim(p,now),checked=claim.ok&&E.journeyClaimCheck(claim.claim,now);
ok(checked&&checked.ok&&checked.body.progress.marks.some(x=>x.k===key),'claim receipt');
ok(checked.body.relhit.log.some(x=>x.cmd==='reject'),'claim correction');
E.loadProfile(E.blankProfile('after combined fixture'));
console.log('combined super-complex receipt: '+n+' passed, 0 failed');
