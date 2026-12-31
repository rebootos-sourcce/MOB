/* QUIZ V3 SLICE A1, THE 42 AS BUILT, 21 December. Every line the quiz says is
   in engine/data/quizcq.js, and every one of them has to pass the Source AI
   line check (srcVetLine, kind talk) that every other line of the product
   passes. BUILD-engine.sh runs this on every engine build with --self-test.

   THE CHECK IS PROVEN BEFORE IT IS TRUSTED. --self-test first feeds the vet
   "Sounds like you lean Sage." (a line that names a type the person did not
   say, held by the check) and fails the whole run when that line passes: a
   gate that cannot fail has shown nothing about the 294 lines it then reads.
   Then the structure: every item has its three lenses on screen and spoken,
   the reversed laws are the four the spec names, ver moves with a word and
   with rev and with nothing else, and the lens keys match the ones the
   reader (engine/intakemore.js) accepts.

   Run: node tests/quizcq.js [--self-test]. ENGINE names the built engine. */
const E=require(require('path').resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const ok=(c,m)=>{if(c){P++;}else{F++;console.log('  FAIL  '+m);}};
const vet=l=>E.srcVetLine(l,{kind:'talk'});

/* the known held line first, so a vet that passes everything cannot pass this gate */
const BAD=['Sounds like you lean Sage.','You are a Sage.','I feel it too.'];
BAD.forEach(l=>{const r=vet(l); ok(!r.ok,'self-test: the line check holds a known bad line: '+JSON.stringify(l));});
if(F){console.log('\n===== '+P+' passed, '+F+' failed (the line check passes a line it must hold, so no quiz line was read) ====='); process.exit(1);}

const {QZ_ITEMS,QZ_FIXED,qzVer,qzItemById}=E;
const kinds={L:21,A:12,E:9};
Object.keys(kinds).forEach(k=>ok(QZ_ITEMS.filter(i=>i.kind===k).length===kinds[k],'the '+k+' items are all there, '+kinds[k]));
ok(new Set(QZ_ITEMS.map(i=>i.id)).size===QZ_ITEMS.length,'no item id is used twice');
const LENS={L:['left','right','neutral'],A:['left','right','neutral'],E:['body','act','stays']};
let shape=true;
QZ_ITEMS.forEach(i=>{
 const have=Object.keys(i.lines).sort().join(), want=LENS[i.kind].slice().sort().join();
 if(have!==want){shape=false; console.log('  item '+i.id+' carries lenses '+have+', wants '+want);}
 LENS[i.kind].forEach(ln=>{const v=i.lines[ln]; if(!v||!v[0]||!v[1]){shape=false; console.log('  item '+i.id+' lens '+ln+' lacks a screen or spoken line');}
  /* the reader accepts exactly this item and lens */
  else if(!E.qzItemLens(i.id+'.'+ln)){shape=false; console.log('  the reader refuses '+i.id+'.'+ln);}});});
ok(shape,'every item carries its three lenses, screen and spoken, and the reader accepts each');
ok(QZ_ITEMS.filter(i=>i.rev===1).map(i=>i.nm).join()==='Humility,Temperance,Detachment,Non-Harm','the four reversed laws, and no others');
ok(Object.keys(QZ_FIXED).length>0&&Object.keys(QZ_FIXED).every(k=>QZ_FIXED[k].length>0),'every fixed line has words');

/* the lines themselves, each distinct line once */
const all=[]; QZ_ITEMS.forEach(i=>Object.keys(i.lines).forEach(ln=>i.lines[ln].forEach(t=>all.push(t))));
Object.keys(QZ_FIXED).forEach(k=>all.push(QZ_FIXED[k]));
const uniq=Array.from(new Set(all));
ok(all.every(t=>!/\u2014|\u2013/.test(t)),'no em or en dash in any line');
const held=uniq.filter(l=>!vet(l).ok);
held.forEach(l=>console.log('  HELD  '+JSON.stringify(l)+'  <= '+vet(l).fails.map(f=>f.n+':'+f.why).join(' | ')));
ok(held.length===0,uniq.length+' distinct lines, '+held.length+' held by the line check');

/* ver moves with a word, with rev, and with nothing else */
{const it=QZ_ITEMS[0], v0=qzVer(it);
 ok(/^[0-9a-f]{8}$/.test(v0),'ver is eight hex digits: '+v0);
 ok(qzVer(JSON.parse(JSON.stringify(it)))===v0,'the same item gives the same ver');
 const t=JSON.parse(JSON.stringify(it)); t.lines.left[0]+=' '; ok(qzVer(t)!==v0,'a changed word changes ver');
 const r=JSON.parse(JSON.stringify(it)); r.rev=1; ok(qzVer(r)!==v0,'a changed rev changes ver');
 const n=JSON.parse(JSON.stringify(it)); n.nm='Renamed'; ok(qzVer(n)===v0,'a rename alone does not change ver: the id is the identity');
 ok(new Set(QZ_ITEMS.map(qzVer)).size===QZ_ITEMS.length,'no two items share a ver');
 ok(qzItemById('A02')&&qzItemById('A02').nm==='Sage'&&qzItemById('Z99')===null,'lookup by id');}
/* THE NEW SET AND ITS ONE EXEMPTION, 29 December. Its fixed lines are made up
   scenes, so they pass only for a caller that says it is the quiz; the same
   words from SeaQ about a person's own story are held as before. */
{const {QZ2_ITEMS,QZ2_FIXED,qz2Items}=E, quiz=l=>E.srcVetLine(l,{kind:'talk',quiz:true});
 const set2=qz2Items(true).map(i=>i.lines[i.lens][0]).concat(Object.keys(QZ2_FIXED).map(k=>QZ2_FIXED[k]));
 ok(QZ2_ITEMS.length>0&&set2.every(l=>quiz(l).ok),'every new quiz line passes as the quiz\'s own');
 ok(set2.every(l=>!/\u2014|\u2013/.test(l)),'no em or en dash in the new set');
 const dad=set2.filter(l=>/\bdad\b/.test(l))[0];
 ok(!!dad&&!vet(dad).ok,'the same line said by SeaQ, not as the quiz, is held');
 ok(!E.srcVetLine(dad+' Right?',{kind:'talk',quiz:true}).ok,'one word added and it is not a fixed line: held');
 ok(!quiz('Your dad made you feel small, and your family knows it.').ok,'a line of its own is held, whatever it calls itself');
 ['talk','reading','model'].forEach(k=>ok(!E.srcVetLine('You are still angry at your dad.',{kind:k,text:'My boss yelled at me.'}).ok,'a word they never said is still held in SeaQ\'s '+k));}
console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
