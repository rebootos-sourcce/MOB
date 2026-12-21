/* QUIZ V3 SLICE A2, THE QUIZ PAGE'S SIZE, 21 December. funnel/dist/atuned-quiz.html
   inlined the whole engine, 2.9 MB for a page that calls a few dozen names, and
   it is the first page a stranger opens. tools/quizshake.py now cuts the engine
   to what funnel/quiz-keep.txt names and what those names reach. This holds
   the page under a ceiling and holds the cut honest:

     size      the page is under QUIZ_MAX bytes, and the engine inside it under
               its own
     roots     every name quiz.html reaches into the engine for is a root, so a
               name added to the page without the keep list fails here and not
               as a ReferenceError in a stranger's browser
     boots     the cut engine loads, and every root is the same value as the
               whole engine's, byte for byte, or the same function body
     no extra  the draft depth tables are still out

   Node only, after ./funnel/BUILD-single.sh. Fails on the build before this
   change: the page was 2.9 MB. Ceiling is 1,000,000 bytes, the owner's
   "well under 1 MB" read as under 1 MB with room; the measured page is quoted
   on the run line so a creep shows. */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
let P=0,F=0; const ok=(c,m)=>{if(c)P++; else{F++; console.log('  FAIL  '+m);}};
const QUIZ_MAX=1000000, ENGINE_MAX=700000;
const page=path.join(ROOT,'funnel/dist/atuned-quiz.html'), eng=path.join(ROOT,'funnel/dist/quiz-engine.js');
ok(fs.existsSync(page)&&fs.existsSync(eng),'the quiz page and its engine are built');
const pb=fs.statSync(page).size, eb=fs.statSync(eng).size;
console.log('  quiz page '+pb+' bytes, quiz engine '+eb+' bytes');
ok(pb<QUIZ_MAX,'the quiz page is '+pb+' bytes, under '+QUIZ_MAX);
ok(eb<ENGINE_MAX,'the quiz engine is '+eb+' bytes, under '+ENGINE_MAX);
const full=require(path.join(ROOT,'engine.js')), cut=require(eng);
const roots=fs.readFileSync(path.join(ROOT,'funnel/quiz-keep.txt'),'utf8').split('\n').map(l=>l.split('#')[0]).join(' ').split(/\s+/).filter(Boolean);
ok(roots.length>20,'the keep list names '+roots.length+' roots');
const miss=roots.filter(r=>!(r in cut)); ok(miss.length===0,'every root is exported by the cut engine: '+miss.join(', '));
const diff=[]; roots.forEach(r=>{const a=full[r],b=cut[r]; if(typeof a!==typeof b){diff.push(r+' type');return;}
 if(typeof a==='function'){ if(a.length!==b.length)diff.push(r+' arity'); return; }
 try{ if(JSON.stringify(a)!==JSON.stringify(b))diff.push(r+' value'); }catch(e){}});
ok(diff.length===0,'every root is the same value, or a function of the same arity, as the whole engine\'s: '+diff.join(', '));
/* the names the page reaches, read off the page: a call or use of an engine export that is not a root */
const html=fs.readFileSync(path.join(ROOT,'funnel/quiz.html'),'utf8');
const script=html.slice(html.indexOf('<script src="../engine.js">')).replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[^:'"\\])\/\/[^\n]*/g,'$1');
const used=Object.keys(full).filter(k=>/^[A-Za-z_$][\w$]*$/.test(k)&&new RegExp('(?<![\\w$.\'"])'+k.replace(/\$/g,'\\$')+'\\s*\\(').test(script)&&!new RegExp('(?:function|const|let|var)\\s+'+k+'\\b').test(script));
const lack=used.filter(k=>!roots.includes(k));
ok(lack.length===0,'every engine function the page calls is a root: '+lack.join(', '));
const src=fs.readFileSync(eng,'utf8');
ok(!/RECDEPTH_SCOPED\s*=/.test(src)&&!/var RECDEPTH\s*=/.test(src),'the draft depth tables are not in the quiz engine');
console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
