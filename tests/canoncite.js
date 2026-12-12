#!/usr/bin/env node
/* ============================================================
   CANON CITED, R04 P1-10. srcCanonCite, srcCanonResolve and srcCanonVersion
   (engine/sourceai.js) over srcVoiceCanon (engine/voice_intelligence.js),
   the engine's one canon retrieval. The criteria: versioned, read only,
   with provenance; never invents an entry; says so when support is missing.

   THE GAPS ARE PROBED FIRST, on srcVoiceCanon itself, the way every round
   here starts: section 1 asserts each one is real on the unwrapped call, so
   this file fails the day srcVoiceCanon grows the field itself and the
   wrapper should be reread. A made up name already came back as nothing;
   section 1 also holds that, because it is the one part that was never
   broken.

   No count is typed into this file. Every number is read off the tables or
   the run.
   ============================================================ */
const path=require('node:path');
/* engine/srccanon.js is left out of the app and so off the export list
   (APP_OMIT, BUILD.sh), so the built engine is run in a context of its own
   and every name is read off it, the way tests/recdepth.js reads RECDEPTH.
   One context per load: E is never written to, fresh() is. */
const fs=require('node:fs'), vm=require('node:vm');
const ENG=path.resolve(process.env.ENGINE||'engine.js'), SRC=fs.readFileSync(ENG,'utf8');
function load(){
 const ctx={console:{log(){},warn(){},error(){}}};
 vm.createContext(ctx); vm.runInContext(SRC,ctx,{filename:ENG});
 return new Proxy({},{get:(_,n)=>vm.runInContext('typeof '+String(n)+'==="undefined"?undefined:'+String(n),ctx)});}
const E=load();
let n=0;
function ok(c,m){n++;if(!c)throw new Error('FAIL: '+m);console.log('  ok    '+m);}
const fresh=load;

/* 1. THE GAPS, ON THE UNWRAPPED CALL. */
{
 const hit=E.srcVoiceCanon('all','fear',3);
 ok(hit.status==='READ'&&hit.version===undefined&&hit.canonVersion===undefined,
  'gap: srcVoiceCanon carries no version a caller could check later');
 const sab=E.srcVoiceCanon('saboteur',E.SAB33[0][0],1).records[0];
 ok(sab&&sab.record.id===undefined&&sab.evidenceId===undefined,
  'gap: a saboteur row comes back with no id and no evidence id, citable only by copying its text');
 const miss=E.srcVoiceCanon('all','zzqx-not-a-canon-entry'), bad=E.srcVoiceCanon('notakind','fear');
 ok(miss.status==='UNREAD'&&miss.records.length===0,'held: a made up name is never answered with an invented entry');
 ok(JSON.stringify([miss.status,miss.records,miss.note])===JSON.stringify([bad.status,bad.records,bad.note]),
  'gap: a registry that does not exist reads exactly like a real registry with no match');
 ok(/catalog entry/.test(miss.note),'gap: the miss carries the note written for a match');
}

/* 2. VERSIONED. */
{
 const v=E.srcCanonVersion(), inv=E.srcVoiceCanon('all','').inventory;
 ok(/^canon-[a-z0-9]+$/.test(v.version),'the canon carries a version: '+v.version);
 ok(E.srcCanonVersion().version===v.version,'the version is the same on every read in one load');
 ok(JSON.stringify(v.tables)===JSON.stringify(inv.map(r=>r.source)),
  'the version hashes exactly the registries srcVoiceCanon indexes, in its order ('+inv.length+')');
 const replies=[E.srcCanonCite('all','fear'),E.srcCanonCite('all','zzqx'),E.srcCanonCite('nope','x'),E.srcCanonCite('all','')];
 ok(replies.every(r=>r.canonVersion===v.version),'every reply, found, missing, unknown and index, carries it');
 ok(fresh().srcCanonVersion().version===v.version,'the same canon in a second load reads the same version, so the one below is not noise');
 const F=fresh(); F.NODES[0].k=F.NODES[0].k+' edited';
 ok(F.srcCanonVersion().version!==v.version,'a canon edit moves the version');
}

/* 3. PROVENANCE: every row of every registry cites by an id and resolves
   back to itself, and only to itself. */
{
 const keys={NODES:E.NODES.map(x=>String(x.i)),SAB33:E.SAB33.map(r=>r[0]),CHARGES:E.CHARGES.slice(),
  SI:E.SI.map(x=>x.nm),EXPR:E.EXPR.map(x=>x.nm),ARCH:E.ARCH.map(x=>x.nm),DOMAINS:E.DOMAINS.map(x=>x.nm),
  MASKS:E.MASKS.map(x=>x.nm),BANDS:E.BANDS.slice(),PATTERN96:E.PATTERN96.map(p=>p.id),
  RESEARCHANCHOR:E.RESEARCHANCHOR.map(a=>a.id),CANON_REC:E.CANON_REC.map(r=>r.c)};
 const inv=E.srcVoiceCanon('all','').inventory;
 let total=0, bad=[];
 Object.keys(keys).forEach(src=>{
  const row=inv.find(r=>r.source===src);
  if(!row||row.count!==keys[src].length)bad.push(src+' count');
  keys[src].forEach(k=>{total++;
   const r=E.srcCanonResolve('canon:'+src+':'+k);
   if(r.status!=='READ'||r.evidenceId!=='canon:'+src+':'+k)bad.push(src+':'+k+' '+r.status+' '+r.reason);});});
 ok(bad.length===0,'every row of '+Object.keys(keys).length+' registries resolves from its own id ('+total+' rows)'+(bad.length?': '+bad.slice(0,5).join('; '):''));
 /* DEEP_PSYCHE is not exported, so it is reached the way a caller would */
 const dp=E.srcCanonCite('psychology','domain:01');
 ok(dp.support==='found'&&dp.evidenceIds[0]==='canon:DEEP_PSYCHE:domain:01'&&
  E.srcCanonResolve(dp.evidenceIds[0]).record.id==='domain:01','a psychology record cites and resolves by its own id, colon and all');
 const c=E.srcCanonCite('all','fear',6);
 ok(c.support==='found'&&c.evidenceIds.length===c.records.length&&c.records.every((r,i)=>r.evidenceId===c.evidenceIds[i]),
  'a found reply lists one evidence id per row, in row order');
 ok(c.evidenceIds.every(id=>/^canon:[A-Z0-9_]+:/.test(id)),'every canon id is scoped canon:, never entry:, r., NODES. or trace:');
 ok(c.records.every(r=>JSON.stringify(E.srcCanonResolve(r.evidenceId,r.digest).record)===JSON.stringify(r.record)),
  'each id resolves to exactly the record it was cited from');
 const name=E.SAB33[0][0];
 ok(E.srcCanonResolve('canon:SAB33:'+name.slice(0,-1)).reason==='not_found',
  'part of a name is not the name: no nearest row stands in for a missing one');
}

/* 4. AN OLD CITATION LEARNS ITS ENTRY MOVED, and only its own entry. */
{
 const F=fresh();
 const id=F.PATTERN96[0].id, other=F.PATTERN96[1].id;
 const a=F.srcCanonCite('pattern',id).records[0], b=F.srcCanonCite('pattern',other).records[0];
 /* srcVoicePattern hands out the live PATTERN96 record. That is the measured
    read only defect in voice_intelligence.js, used here as the way a table
    changes after a citation was taken. */
 F.srcVoicePattern(id).record.name='edited after it was cited';
 const ra=F.srcCanonResolve(a.evidenceId,a.digest), rb=F.srcCanonResolve(b.evidenceId,b.digest);
 ok(ra.status==='CHANGED'&&ra.reason==='digest_changed'&&ra.record.name==='edited after it was cited',
  'the cited entry changed: CHANGED, with the row as it reads now');
 ok(rb.status==='READ','an untouched entry in the same registry still reads unchanged');
 ok(E.srcCanonResolve('canon:NODES:1','dnotadigest').status==='CHANGED','a stored digest that does not match is never read as current');
}

/* 5. READ ONLY. */
{
 const c=E.srcCanonCite('all','fear',2), r=c.records[0];
 ok(Object.isFrozen(r)&&Object.isFrozen(r.record),'a cited record is frozen');
 try{r.record.name='x';}catch(e){}
 ok(E.srcCanonCite('all','fear',2).records[0].record.name!=='x','nothing done to a reply reaches the tables');
 const res=E.srcCanonResolve('canon:NODES:1');
 ok(Object.isFrozen(res.record),'a resolved record is frozen');
}

/* 6. SAYS SO WHEN SUPPORT IS MISSING, and which kind of missing. */
{
 const miss=E.srcCanonCite('all','zzqx-not-a-canon-entry');
 ok(miss.status==='UNREAD'&&miss.support==='none'&&miss.reason==='no_entry','a miss is support none, reason no_entry');
 ok(miss.records.length===0&&miss.evidenceIds.length===0,'a miss cites nothing');
 ok(/No canon entry matches/.test(miss.gap)&&miss.note===undefined,'a miss says so in a line a log can carry, and does not carry the note written for a match');
 const bad=E.srcCanonCite('notakind','fear');
 ok(bad.support==='none'&&bad.reason==='unknown_kind'&&/no canon registry/.test(bad.gap),
  'a registry that does not exist is named as that, never as a fact about the canon');
 const idx=E.srcCanonCite('all','');
 ok(idx.support==='index'&&idx.evidenceIds.length===0,'an empty question is the index, and cites nothing');
 ok(E.srcCanonResolve('entry:Fear:afraid').reason==='not_canon','a Journal id is not a canon id');
 ok(E.srcCanonResolve('canon:NOSUCH:1').reason==='unknown_source','an unknown registry in an id is named');
 ok(E.srcCanonResolve('canon:NODES:9999').reason==='not_found','an id with no entry is named, never filled');
 const found=E.srcCanonCite('all','fear');
 ok(found.support==='found'&&found.gap==='','a hit has nothing missing to report');
}

console.log('canoncite '+n+'/'+n+' checks passed');
