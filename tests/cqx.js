/* CQX, Source AI at full quality, the build queue's items 5, 6 and 7
   (WHATS-RUNNING.md, "CQX master research document (R009)", 17 December).
   Headless, against the built engine.js, run from the repo root:

     node tests/cqx.js

   Every count printed is read off this run. Items 1 to 4 of the same queue
   are a second seat's and have their own gates; nothing here re-tests them. */
const fs=require('fs');
const path=require('path');
const E=require(path.resolve(process.env.ENGINE||'engine.js'));
let P=0,F=0;
const g=n=>console.log('\n'+n);
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL  '+m);}};

/* the source with its comments taken out, so a historical tag in a comment
   (CQAI-006, CQX orb) never reads as a string a person sees. Block comments,
   markup comments and whole line comments only: a // inside a string is a
   URL, and cutting from it would hide the rest of that line. */
const SRC_DIRS=['atuned_src/ui','atuned_src/shell','atuned_src/engine'];
const srcFiles=[];
const walk=d=>fs.readdirSync(d).forEach(f=>{const q=path.join(d,f);
 if(fs.statSync(q).isDirectory())walk(q);else if(/\.(js|html)$/.test(q))srcFiles.push(q);});
SRC_DIRS.forEach(walk);
const bare=f=>fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/<!--[\s\S]*?-->/g,'')
 .split('\n').filter(l=>!/^\s*\/\//.test(l)).join('\n');

g('Q5 · SeekQ is the name a person reads, and it carries its meaning on hover and tap');
{
 const s=E.unpackOf('SeekQ');
 ok(typeof s==='string'&&/^SeekQ is /.test(s),'the table has a sentence for SeekQ, got '+JSON.stringify(s));
 ok(E.unpackOf('seekq')===s&&E.unpackKey('  SEEKQ ')==='seekq','the lookup folds case and space the way every other term does');
 ok(!/\d/.test(s),'the sentence names no number: the 100 binds the conduct and is never printed beside a person');
 ok(!/[\u2014\u2013]/.test(s),'no dash in it');
 ok(s!==E.unpackOf('cq')&&!/\bCQ\b/.test(s),'and it is not the CQ sentence, so the two names never read as one thing');
 /* the rename itself: no string a person can read says the retired names */
 const hits=[];
 srcFiles.forEach(f=>{const m=bare(f).match(/\b(CQAI|CQX)\b/g); if(m)hits.push(path.relative('.',f)+' '+m.join(','));});
 ok(hits.length===0,'no string outside a comment says CQAI or CQX, '+JSON.stringify(hits.slice(0,5)));
 const said=srcFiles.filter(f=>/\bSeekQ\b/.test(bare(f))).map(f=>path.relative('.',f));
 ok(said.length>=1&&said.every(f=>/gloss\.js$/.test(f)||/ui\//.test(f)),
  'SeekQ is written in the meaning table and on surfaces only, never as an engine identifier, '+JSON.stringify(said));
 console.log('  '+srcFiles.length+' source files read, SeekQ said in '+said.length);
}

console.log('\n===== '+P+' passed, '+F+' failed =====');
process.exit(F?1:0);
