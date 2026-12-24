/* Quests, headless. Two halves, and the first shipped alone and first.

   KEEP. A build that does not know a quest carries it through load, save,
   export and import exactly as it found it (practiceQuestsCheck, engine/
   practice.js). Until this, practice.quests refused the whole record.

     node tests/quest.js                 the committed engine.js
     ENGINE=other.js node tests/quest.js another build, for the red run */
const path=require('path');
const E=require(path.resolve(process.cwd(),process.env.ENGINE||'engine.js'));
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};
const g=n=>console.log('\n'+n);
const J=x=>JSON.stringify(x), copy=x=>JSON.parse(J(x));
/* a disk, a string map */
function disk(){const m={}; return {m,get:k=>(k in m?m[k]:null),set:(k,v)=>{m[k]=String(v);},remove:k=>{delete m[k];}};}
function open(d){E.bindStore(d.get,d.set,d.remove); const l=E.pStore();
 const a=E.profiles(); a.length=0; l.forEach(p=>a.push(p)); return l;}

g('KEEP · what a later build writes under practice.quests comes back byte for byte');
{
 /* a shape this build has never heard of, on purpose: a version past any it
    knows, keys out of order, nulls, nesting, a unicode string */
 const future={v:99, zeta:null, runs:[{id:'q_future_1', q:'QU404', qv:7, tone:{b:[1,2,{c:null}],a:'caf\u00e9'},
  steps:[{id:'s1', at:'2027-03-01T09:00:00.000Z', act:'something_new', by:'person', n:1.25}]}], alpha:[true,false,[]]};
 const rec=copy(E.blankProfile('Keep')); rec.practice.quests=copy(future);
 const v=E.validateProfile(copy(rec));
 ok(v.ok,'the boundary takes a record holding quests it does not know: '+J(v.errs||[]));
 ok(v.ok&&J(v.profile.practice.quests)===J(future),'and hands them back byte for byte');
 const d=disk(); d.set(E.PKEY,J([rec]));
 const l=open(d);
 ok(l.length===1&&J(l[0].practice.quests)===J(future),'read off the disk at boot, the same bytes');
 ok(E.storeRefused().length===0,'and nothing was refused');
 const text=J(rec), im=E.pImport(text);
 ok(!!im&&J(im.practice.quests)===J(future),'imported, the same bytes: '+J(E.importError()));
 ok(E.pSave()===true,'saved');
 const onDisk=JSON.parse(d.get(E.PKEY));
 ok(onDisk.length>=1&&onDisk.every(p=>J(p.practice.quests)===J(future)),'and every copy on the disk holds the same bytes');
 const ex=JSON.parse(E.pExport()||'null');
 ok(ex&&J(ex.practice.quests)===J(future),'exported, the same bytes');
 const again=E.pImport(J(ex));
 ok(!!again&&J(again.practice.quests)===J(future),'and imported again from that export');
 ok(ex&&ex.v===rec.v,'the record says the version it said before ('+(ex&&ex.v)+')');
 /* an ordinary practice write goes through the same boundary */
 const w=E.practiceDo(v.ok?v.profile.practice:rec.practice,'goal_create',{id:'g1',title:'Something of mine'});
 ok(w.ok&&J(w.P.quests)===J(future),'a goal written beside them leaves them as they were');
}
{
 const rec=copy(E.blankProfile('None')), v=E.validateProfile(copy(rec));
 ok(v.ok&&!('quests' in v.profile.practice),'a record with none gains none');
 ok(J(v.profile.practice)===J(rec.practice),'and its practice object reads back exactly as it went in');
 ok(!('quests' in E.practiceBlank()),'the blank writes no quest field');
 const n=copy(rec); n.practice.quests=null;
 ok(E.validateProfile(n).ok,'null is missing, not wrong');
}
{
 const bad=(f,want,say)=>{const r=copy(E.blankProfile('Bad')); f(r); const v=E.validateProfile(r);
  ok(!v.ok&&v.errs.some(e=>e.indexOf(want)===0),say+': '+J(v.errs||'accepted'));};
 bad(r=>{r.practice.quests=[1];},'practice.quests is not an object','a list in its place is refused by name');
 bad(r=>{r.practice.quests='x';},'practice.quests is not an object','text in its place is refused by name');
 bad(r=>{r.practice.quests={v:99,runs:[{deep:{customer_id:'c'}}]};},'practice.quests may not carry customer_id','an account field at any depth is refused by name');
 bad(r=>{r.practice.quests={v:99,x:'y'.repeat(300000)};},'practice.quests holds','past its ceiling it is refused, never cut');
 bad(r=>{r.practice.goals='no'; r.practice.quests={v:99};},'practice.goals is not a list','a wrong type in a field it knows is still refused');
 bad(r=>{r.practice.extra=[];},'practice may not carry extra','and a key beside it that nobody declared is still refused');
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
