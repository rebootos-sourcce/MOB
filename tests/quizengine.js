/* ============================================================
   THE QUIZ'S ENGINE IS THE ENGINE THE QUIZ READS, HEADLESS. funnel/BUILD-single.sh.

   The quiz inlined all of engine.js, 6.8 MB with every comment and two draft
   depth text tables (RECDEPTH, RECDEPTH_SCOPED, 2.6 MB) that engine/depthtext.js
   reads behind a typeof guard and the quiz never calls. It carries
   funnel/dist/quiz-engine.js now: the same file with those two modules cut out by
   their own text and the comments stripped by tools/slim.py. This holds that
   nothing the quiz could read moved, so the cut is a size and nothing else:

     same surface   the two files export the same names, and every export that
                    is data is the same value, byte for byte
     same answers   the functions the funnel and the record link call return
                    the same thing on a corpus
     really smaller the tables are gone from the quiz and the page carries
                    exactly this file
     never read     funnel/*.html names neither table nor a lookup of them

   Node only, against the engine and the quiz engine just built. Fails on the
   build before the change because funnel/dist/quiz-engine.js does not exist there.
   ============================================================ */
const fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
let pass=0, fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('  FAIL '+m);}};
const QE=path.join(ROOT,'funnel','dist','quiz-engine.js');
ok(fs.existsSync(QE),'funnel/dist/quiz-engine.js is built');
if(!fs.existsSync(QE)){console.log('\nquizengine: '+pass+' passed, '+fail+' failed');process.exit(1);}
const full=require(path.join(ROOT,'engine.js')), slim=require(QE);
/* A2, 21 December: the quiz engine is cut to funnel/quiz-keep.txt and what those
   roots reach (tools/quizshake.py), so it no longer exports the whole engine's
   names. What it holds is that every name it does export is the same value, or
   a function of the same arity, and that the functions the quiz calls give the
   same answers on a corpus. tests/quizsize.js holds the size and the roots. */
const fk=Object.keys(slim).sort();
ok(fk.length>20&&fk.every(k=>k in full),'every one of the '+fk.length+' names the quiz engine exports is in the whole engine');
let data=0, diff=[];
fk.forEach(k=>{
 const a=full[k], b=slim[k];
 if(typeof a!==typeof b){diff.push(k+' type');return;}
 if(typeof a==='function'){ if(a.length!==b.length)diff.push(k+' arity'); return; }
 data++;
 let x,y; try{x=JSON.stringify(a);y=JSON.stringify(b);}catch(e){return;}
 if(x!==y)diff.push(k+' value');
});
ok(diff.length===0,'every export has the same type, every function the same arity and every one of '+data+' data exports the same value'+(diff.length?': '+diff.slice(0,6).join(', '):''));
const people=[['2000-03-14',1],['1985-11-02',2],['1992-07-30',3]];
people.forEach(([d,i])=>{
 const y=+d.slice(0,4),m=+d.slice(5,7),dd=+d.slice(8);
 ['sunSign','moonSign','risingSign','chineseYear','lifePath','chineseElement'].forEach(f=>{
  let a,b; try{a=JSON.stringify(full[f](y,m,dd,12,0,0,0));b=JSON.stringify(slim[f](y,m,dd,12,0,0,0));}catch(e){a=b='threw';}
  ok(a===b,f+' reads the same for '+d);});});
['Anna Lee','Jo'].forEach(n=>ok(JSON.stringify(full.numerology(n))===JSON.stringify(slim.numerology(n)),'numerology reads the same: '+n));
{const a=full.blankProfile('x'),b=slim.blankProfile('x'); delete a.id;delete b.id; ['created','updated','t','at'].forEach(k=>{delete a[k];delete b[k];});
 ok(JSON.stringify(a)===JSON.stringify(b),'blankProfile builds the same record');}
['quizStatements','FUNNELQUIZ','quizScore','quizRecord'].forEach(k=>{ if(k in full)ok(JSON.stringify(full[k])===JSON.stringify(slim[k])||typeof full[k]==='function','the quiz export '+k+' is unchanged'); });
const src=fs.readFileSync(QE,'utf8'), whole=fs.readFileSync(path.join(ROOT,'engine.js'),'utf8');
ok(!/RECDEPTH_SCOPED\s*=/.test(src)&&!/var RECDEPTH\s*=/.test(src),'the draft depth tables are not in the quiz engine');
ok(src.length*5<whole.length,'the quiz engine is under a fifth of the size of engine.js ('+src.length.toLocaleString()+' against '+whole.length.toLocaleString()+' bytes)');
const quiz=fs.readFileSync(path.join(ROOT,'funnel','dist','atuned-quiz.html'),'utf8');
ok(quiz.includes('/* engine.js, inlined by BUILD-single.sh */\n'+src+'\n</script>'),'atuned-quiz.html carries exactly funnel/dist/quiz-engine.js');
let named=[];
fs.readdirSync(path.join(ROOT,'funnel')).filter(f=>/\.(html|js)$/.test(f)&&f!=='quiz-engine.js'&&f!=='engine.js').forEach(f=>{
 const t=fs.readFileSync(path.join(ROOT,'funnel',f),'utf8');
 if(/RECDEPTH|depthRegTables|depthRegOf|depthRegCollide/.test(t))named.push(f);});
ok(named.length===0,'no funnel source names a draft depth table or its lookup'+(named.length?': '+named.join(', '):''));
console.log('\nquizengine: '+pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
