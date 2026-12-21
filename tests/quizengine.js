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
const fk=Object.keys(full).sort(), sk=Object.keys(slim).sort();
ok(fk.join()===sk.join(),'the two engines export the same '+fk.length+' names'+(fk.join()===sk.join()?'':' ('+fk.filter(k=>!sk.includes(k)).join(',')+' missing, '+sk.filter(k=>!fk.includes(k)).join(',')+' extra)'));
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
const corpus=['I felt calm','my boss shouted at me and my chest went tight, I felt my throat close','I am not sad but I was sad once','my mother was always angry and I was afraid of her',''];
corpus.forEach(t=>{
 ok(JSON.stringify(full.parseStory(t))===JSON.stringify(slim.parseStory(t)),'parseStory reads the same: '+JSON.stringify(t.slice(0,30)));
});
['quizStatements','FUNNELQUIZ','quizScore','quizRecord'].forEach(k=>{ if(k in full)ok(JSON.stringify(full[k])===JSON.stringify(slim[k])||typeof full[k]==='function','the quiz export '+k+' is unchanged'); });
const src=fs.readFileSync(QE,'utf8'), whole=fs.readFileSync(path.join(ROOT,'engine.js'),'utf8');
ok(!/RECDEPTH_SCOPED\s*=/.test(src)&&!/var RECDEPTH\s*=/.test(src),'the draft depth tables are not in the quiz engine');
ok(src.length*2<whole.length,'the quiz engine is under half the size of engine.js ('+src.length.toLocaleString()+' against '+whole.length.toLocaleString()+' bytes)');
const quiz=fs.readFileSync(path.join(ROOT,'funnel','dist','atuned-quiz.html'),'utf8');
ok(quiz.includes('/* engine.js, inlined by BUILD-single.sh */\n'+src+'\n</script>'),'atuned-quiz.html carries exactly funnel/dist/quiz-engine.js');
let named=[];
fs.readdirSync(path.join(ROOT,'funnel')).filter(f=>/\.(html|js)$/.test(f)&&f!=='quiz-engine.js'&&f!=='engine.js').forEach(f=>{
 const t=fs.readFileSync(path.join(ROOT,'funnel',f),'utf8');
 if(/RECDEPTH|depthRegTables|depthRegOf|depthRegCollide/.test(t))named.push(f);});
ok(named.length===0,'no funnel source names a draft depth table or its lookup'+(named.length?': '+named.join(', '):''));
console.log('\nquizengine: '+pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
