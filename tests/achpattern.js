#!/usr/bin/env node
/* TWO AWARDS FOR EVERY NAMED PATTERN, 25 December. node tests/achpattern.js
   His words: "Both. I think it's both because I think the discovery of one is
   part of the like, holy crap, look what you found." Found: the reading names a
   saboteur, complex or hyper complex. Integrated: a release later ran through it
   and the reading no longer forms it. No line of its own is drawn anywhere. */
'use strict';
const path=require('path');
const E=require(path.resolve(process.env.ATUNED_ENGINE||path.join(__dirname,'..','engine.js')));
let n=0, f=0; const ok=(c,m)=>{n++; if(!c)f++; console.log((c?'  ok    ':'  FAIL  ')+m);};
const mem={}; E.bindStore(k=>mem[k]===undefined?null:mem[k],(k,v)=>{mem[k]=String(v);},k=>{delete mem[k];});
const J=JSON.stringify;
const heavy=()=>{const p=E.blankProfile('X'); E.CHILD.forEach(c=>p.axes[c.nm]={held:8,opp:0}); return p;};
const got=(p,re)=>((p.achieve&&p.achieve.marks)||[]).filter(x=>re.test(x.k));
const still=p=>{E.CHILD.forEach(c=>{p.axes[c.nm]={held:2,opp:0};}); E.loadProfile(p);};

let p=E.pImport(J(heavy())), r=E.compute();
const sab=r.sabs.filter(s=>!s.over&&!s.unnamed), cx=r.cxs.filter(c=>!c.over&&c.parts.every(s=>!s.unnamed)), hy=r.hys.filter(h=>!h.over);
ok(sab.length&&cx.length&&hy.length,'the fixture runs all three: '+[sab.length,cx.length,hy.length]);
ok(E.pSave(),'saved');
ok(got(p,/^found:sab:/).length===sab.length&&got(p,/^found:cx:/).length===cx.length&&got(p,/^found:hy:/).length===hy.length,
 'one Found for each named saboteur, complex and hyper complex: '+[got(p,/^found:sab/).length,got(p,/^found:cx/).length,got(p,/^found:hy/).length]);
ok(!got(p,/^whole:/).length,'and nothing integrated yet');
const count=got(p,/^found:/).length; E.pSave(); ok(got(p,/^found:/).length===count,'written once');
const rows=()=>E.achievementsRead(p,{}).filter(t=>t.kind==='found'||t.kind==='whole');
ok(rows().length===count&&rows().every(t=>t.state==='earned'&&t.nm),'each is on the page read, earned and named');
ok(E.validateProfile(JSON.parse(E.pExport())).ok,'the record crosses the boundary');

/* gone without a release is not integrated */
let q=E.pImport(J(heavy())); E.pSave(); still(q); E.pSave();
ok(!got(q,/^whole:/).length&&got(q,/^found:/).length===count,'a pattern that stops without a release earns nothing more, and keeps Found');

/* released, and still running: not yet */
q=E.pImport(J(heavy())); E.pSave();
const pats=[{fam:'sab',nm:sab[0].nm},{fam:'cx',nm:cx[0].nm},{fam:'hy',nm:hy[0].nm}];
ok(E.relHitExecute(q,'session-0001',pats,Date.now()).ok,'a release through three of them is on the record');
E.pSave(); ok(!got(q,/^whole:/).length,'still running is not integrated');
still(q); E.pSave();
const w=got(q,/^whole:/);
ok(w.length===3&&['sab','cx','hy'].every(k=>w.some(x=>x.k.indexOf('whole:'+k+':')===0)),'released and no longer formed: integrated, those three and no other: '+J(w.map(x=>x.k)));
ok(w.every(x=>x.at!==null),'dated the day it happened, so the award cue sounds');
E.pSave(); ok(got(q,/^whole:/).length===3,'once');
const back=E.pImport(E.pExport()); ok(back&&got(back,/^whole:/).length===3,'and crosses an export and an import');
/* a discovery on a record already being settled is dated, an old record's is not */
let o=E.pImport(J(heavy())); E.pSave(); ok(got(o,/^found:/).every(x=>x.at===null),'an older record carries no invented day');
let nw=E.pImport(J(Object.assign(heavy(),{achieve:{v:1,marks:[]}}))); E.pSave(); ok(got(nw,/^found:/).length&&got(nw,/^found:/).every(x=>x.at),'a new finding is dated');

/* A HEAVIER STORY IS NOT AN INTEGRATION, 25 December. A pattern also stops
   forming when a feeling climbs past its range, so one release and then one
   hard story landed Integrated on a pattern that had only grown. */
const at=(p,v)=>{E.CHILD.forEach(c=>{p.axes[c.nm]={held:v,opp:0};}); E.loadProfile(p);};
const mid=()=>{const p=heavy(); E.CHILD.forEach(c=>p.axes[c.nm]={held:5,opp:0}); p.achieve={v:1,marks:[]}; return p;};
const formed=()=>E.compute().sabs.filter(s=>!s.over&&!s.unnamed).map(s=>s.nm);
const climbed=old=>{
 const h=E.pImport(J(mid())); E.pSave(); const was=formed();
 if(old)h.achieve.marks.forEach(m=>{m.ev=m.ev.filter(e=>e.indexOf('w:')!==0);});
 ok(E.relHitExecute(h,'session-heavy-01',was.map(nm=>({fam:'sab',nm:nm})),Date.now()).ok,'a release through them is on the record');
 at(h,10); const now=formed(); E.pSave();
 return {h:h, gone:was.filter(nm=>now.indexOf(nm)<0)};};
let c=climbed(false);
ok(c.gone.length>0,'a heavier story stops some patterns forming: '+c.gone.length);
ok(got(c.h,/^found:sab:/).every(m=>m.ev.some(e=>/^w:\d+\.\d\d$/.test(e))),'Found keeps the weight it was found at');
ok(!got(c.h,/^whole:sab:/).length,'and none of them is Integrated: '+J(got(c.h,/^whole:sab:/).map(m=>m.k)));
c=climbed(true);
ok(c.gone.length>0&&c.gone.every(nm=>got(c.h,/^found:sab:/).filter(m=>m.ev[0]==='nm:'+nm).every(m=>!m.ev.some(e=>e.indexOf('w:')===0))),'a Found from before the weight was kept');
ok(!got(c.h,/^whole:sab:/).length,'is not Integrated by a heavier story either: '+J(got(c.h,/^whole:sab:/).map(m=>m.k)));
const l=E.pImport(J(mid())); E.pSave();
E.relHitExecute(l,'session-light-01',formed().map(nm=>({fam:'sab',nm:nm})),Date.now()); at(l,1); E.pSave();
ok(got(l,/^whole:sab:/).length>0,'and a release that closes them still earns it on that save: '+got(l,/^whole:sab:/).length);
ok(E.validateProfile(JSON.parse(E.pExport())).ok,'the record with the new line loads');
console.log('\n'+(n-f)+' passed, '+f+' failed'); process.exit(f?1:0);
