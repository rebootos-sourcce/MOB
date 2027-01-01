/* ONE NAME, ONE THING. The build joins every file into one script, so two top level declarations of one name are
   one variable and each part wipes the other's. Two pairs shipped that way until 1 January: the arrow on a panel
   face lost its memory to the story list, and the breath before SeaQ speaks was held a second time on a slow reply.
   Headless. Reads the files in the order MANIFEST gives. */
const fs=require('fs'),path=require('path'),SRC=path.join(__dirname,'..','atuned_src');
let pass=0,fail=0;const ok=(c,m,x)=>{if(c)pass++;else{fail++;console.log('  FAIL  '+m+(x?'  '+JSON.stringify(x):''));}};
function names(text){
 const t=text.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,'')),out=[];
 t.split('\n').forEach((l,i)=>{
  const f=/^(?:async )?function\*? ([\w$]+)/.exec(l);if(f){out.push([f[1],i+1]);return;}
  if(!/^(?:var|let|const) /.test(l))return;
  const s=l.replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g,'""');let d=0,cur='';const parts=[];
  for(const c of s.slice(s.indexOf(' ')+1)){if('([{'.includes(c))d++;if(')]}'.includes(c))d--;
   if(c===','&&!d){parts.push(cur);cur='';continue;}if(c===';'&&!d)break;cur+=c;}
  parts.push(cur);parts.forEach(p=>{const n=/^\s*([A-Za-z_$][\w$]*)\s*(?:=|$)/.exec(p);if(n)out.push([n[1],i+1]);});});
 return out;}
function twice(files){const at={};files.forEach(([f,t])=>names(t).forEach(([n,l])=>(at[n]=at[n]||[]).push(f+':'+l)));
 return Object.keys(at).filter(n=>at[n].length>1).map(n=>n+' '+at[n].join(' and '));}
/* the known bad case first, then a good one, so a green run means the reader works */
ok(twice([['a.js','var A=1, B={x:[1,2]};'],['b.js','var C=3, B={};']]).length===1,'a name in two files is found');
ok(twice([['a.js','/* var A=1; */\nvar A=1;\nfunction f(a,b){}\n var A=2;']]).length===0,'a comment and an inner name are not');
const files=fs.readFileSync(path.join(SRC,'MANIFEST'),'utf8').split('\n').map(l=>l.split('#')[0].trim()).filter(l=>/\.js$/.test(l)).map(f=>[f,fs.readFileSync(path.join(SRC,f),'utf8')]);
ok(files.length>100&&files.reduce((n,f)=>n+names(f[1]).length,0)>5000,'the whole app was read',files.length);
const bad=twice(files);ok(!bad.length,'every top level name is declared once',bad);
console.log(pass+' passed, '+fail+' failed');process.exit(fail?1:0);
