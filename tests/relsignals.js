/* ============================================================
   THE RELEASE FLAGSHIP'S LAST THREE, BROWSER. node tests/relsignals.js

   The Release board's three open items of 5 December, each read off the
   3 December Release Executive Handshake in the owner's Drive:

     S1  imprint-signals, its D15 and D16. Every pill in the Imprints bank
         wears the nerve mark of his 3 December ruling (five linear rungs,
         nerve5Of), drawn in the shape for its rung; every pill is one size;
         a lighter address is a thinner wash, monotone in its weight; the
         mark unpacks on the pill's title; a ghost, which has not landed,
         carries no mark.
     S2  connected-field-repaint, its D17. Pressing a pill lights exactly
         the addresses one computed saboteur holds with it, dashed and
         never as a pick, lights the seat it sits in, and lights nothing
         the reading does not hold. Pressing it again puts every light out.
     S3  connected-field-repaint, its D18. One committed release repaints
         every panel on the page from the one record: each pill's figure
         and mark, the connections, the release column's marks and the
         Insight figure all read the weight the record holds after the save.
     S4  mockups, the team's pick of the handoff's three concepts: one
         imprint, recognisable across the release. The release column row
         wears its bank pill's mark, and each address on the results shows
         the mark it wore when picked and the one it wears after the write.

   Known bad first: run against main's build before this change (e5bf61de),
   6 passed and 21 failed: no mark on any pill, sizes stepping with the
   charge, nothing lit (it wanted 4, 5, 6, 8 and 92 lit for the pick and got
   none), no mark on the column or the results. S3 could not run there, since
   it reads the mark: the repaint it guards was measured on that build with a
   probe first, and already held (bank, vault, release column and Insight all
   read the saved weight after one commit), so S3 keeps it from here on.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const J=JSON.stringify;
const ok=(c,m)=>{if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);}};
const ev=async(page,fn,arg)=>{try{return await page.evaluate(fn,arg);}catch(e){return {err:String(e.message).split('\n')[0]};}};
const STORY='I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight. My father never listened and I swallowed the anger for years.';
/* the pill a mark is read off: its rung, and the glyph's path drawn for it */
const READ=`window.__pills=function(){
 return [].map.call(document.querySelectorAll('#imp .ip[data-imp]'),function(p){
  var i=+p.dataset.imp, g=p.querySelector('.nv5'), cs=getComputedStyle(p), r=p.getBoundingClientRect();
  return {i:i,ghost:p.classList.contains('ghost'),kid:p.classList.contains('kid'),inst:p.classList.contains('inst'),
   hot:p.classList.contains('hot'),seat:BY[i].b,sq:BY[i].sq,nv:p.dataset.nv||null,gk:g?g.dataset.nv:null,
   gd:g?(g.querySelector('path')||{getAttribute:function(){return '';}}).getAttribute('d'):null,
   lab:g?g.getAttribute('aria-label'):null,fs:cs.fontSize,h:Math.round(r.height),bg:cs.backgroundColor,
   title:p.title,on:p.classList.contains('on'),conn:p.classList.contains('conn'),txt:p.textContent};});};`;

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(browser);
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE,{waitUntil:'load'});
 try{await page.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000});}catch(e){}
 await page.waitForTimeout(600);
 await page.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();
  var d=document.getElementById('msgdock'); if(d)d.style.visibility='hidden';});
 await page.evaluate(READ);
 try{

 console.log('\nS1 · every pill wears its nerve mark, one size, and lighter reads more open');
 const s1=await ev(page,()=>{
  var who=PEOPLE.findIndex(function(p){return /Lance/.test(p.nm||'');});
  loadP(who>=0?who:0); IMP_PICK={}; IMP_GROUP='band'; setTab(TAB.IMPRINTS); render();
  var P=__pills(), held=P.filter(function(p){return !p.ghost;});
  var want={}, glyph={}; held.forEach(function(p){var s=nerve5Of(p.sq); want[p.i]=s.k; glyph[p.i]=NERVE5GLYPH[s.k];});
  return {n:held.length,P:held,want:want,glyph:glyph,
   ks:held.map(function(p){return p.nv;}).filter(function(k,i,a){return a.indexOf(k)===i;})};});
 ok(!s1.err&&s1.n>10,'a worked example fills the bank, '+(s1.err||s1.n+' pills'));
 const P1=s1.P||[];
 const off=P1.filter(p=>p.nv!==s1.want[p.i]||p.gk!==s1.want[p.i]);
 ok(P1.length&&!off.length,'every pill wears the rung nerve5Of reads off its own weight, off: '+J(off.slice(0,4).map(p=>[p.txt,p.nv,p.gk,s1.want[p.i]])));
 const badg=P1.filter(p=>p.gd!==s1.glyph[p.i]);
 ok(P1.length&&!badg.length,'and the mark is drawn in that rung\'s own shape, off: '+J(badg.slice(0,3).map(p=>p.txt)));
 ok(P1.length&&P1.every(p=>p.lab&&p.lab.indexOf('nerve state ')===0),'the mark names its state to a screen reader, '+J(P1.slice(0,1).map(p=>p.lab)));
 ok(P1.length&&P1.every(p=>/Nerve state, [A-Z][a-z]/.test(p.title)&&/%/.test(p.title.split('Nerve state, ')[1]||'')),
  'and unpacks on the pill\'s own title, its name and the range it covers, '+J(P1.slice(0,1).map(p=>p.title.split('Nerve state, ')[1])));
 ok((s1.ks||[]).length>=2,'a real bank shows more than one rung, '+J(s1.ks));
 const sizes=P1.map(p=>p.fs+'/'+p.h).filter((v,i,a)=>a.indexOf(v)===i);
 ok(P1.length&&sizes.length===1,'every pill is one size, type and height, '+J(sizes));
 /* density: inside one seat and one class, a heavier pill is never a thinner
    wash than a lighter one. The wash's alpha is read off the computed colour. */
 const alpha=c=>{const m=String(c).match(/rgba?\(([^)]+)\)/)||String(c).match(/color\(srgb ([^)]+)\)/); if(!m)return null;
  const v=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return v.length>3?v[3]:1;};
 let mono=[], pairs=0;
 const groups={}; P1.filter(p=>!p.hot&&!p.inst).forEach(p=>{const k=p.seat+'|'+p.kid; (groups[k]=groups[k]||[]).push(p);});
 Object.keys(groups).forEach(k=>{const g=groups[k].slice().sort((a,b)=>a.sq-b.sq);
  for(let i=1;i<g.length;i++){if(g[i].sq-g[i-1].sq<0.5)continue; pairs++;
   const a0=alpha(g[i-1].bg), a1=alpha(g[i].bg); if(a0===null||a1===null||!(a1>a0))mono.push([g[i-1].txt,a0,g[i].txt,a1]);}});
 ok(pairs>0&&!mono.length,'a heavier address is a denser pill than a lighter one in its seat, '+pairs+' pairs, off: '+J(mono.slice(0,3)));
 const g1=await ev(page,(STORY)=>{
  loadP(0); IMP_PICK={}; setTab(TAB.IMPRINTS);
  ST_TEXT=STORY; ST_PARSED=parseStory(ST_TEXT); render(); impRender();
  return __pills().filter(function(p){return p.ghost;}).map(function(p){return {nv:p.nv,gk:p.gk};});},STORY);
 ok(Array.isArray(g1)&&g1.length>0&&g1.every(p=>!p.nv&&!p.gk),'a ghost, which has not landed, carries no mark, '+J(Array.isArray(g1)?g1.slice(0,3):g1));
 await ev(page,()=>{ST_TEXT=''; ST_PARSED=null;});

 console.log('\nS2 · a pick lights what one computed saboteur holds with it, and nothing else');
 const s2=await ev(page,()=>{
  var who=PEOPLE.findIndex(function(p){return /Lance/.test(p.nm||'');});
  loadP(who>=0?who:0); IMP_PICK={}; IMP_ORDER=[]; IMP_FSEL={}; IMP_GROUP='band'; setTab(TAB.IMPRINTS); render();
  var r=computeSeen(), shown={}; __pills().forEach(function(p){if(!p.ghost)shown[p.i]=1;});
  /* the first pill a saboteur holds with another pill on the page */
  var pick=null;
  r.sabs.some(function(s){var ids=leaves(s).map(function(n){return n.i;}).filter(function(i){return shown[i];});
   if(ids.length>=2){pick=ids[0]; return true;} return false;});
  if(pick===null)return {nopick:true};
  var want={}; r.sabs.forEach(function(s){var ids=leaves(s).map(function(n){return n.i;});
   if(ids.indexOf(pick)>=0)ids.forEach(function(i){if(i!==pick&&shown[i])want[i]=1;});});
  document.querySelector('#imp .ip[data-imp="'+pick+'"]').click();
  var after=__pills(), lit=after.filter(function(p){return p.conn;}).map(function(p){return p.i;}).sort(function(a,b){return a-b;});
  var heads=[].map.call(document.querySelectorAll('#imp .ip-bh.lit'),function(h){return h.firstChild.textContent;});
  var pk=after.filter(function(p){return p.i===pick;})[0];
  var oneTitle=(after.filter(function(p){return p.conn;})[0]||{}).title||'';
  document.querySelector('#imp .ip[data-imp="'+pick+'"]').click();
  var gone=__pills().filter(function(p){return p.conn;}).length+document.querySelectorAll('#imp .ip-bh.lit').length;
  return {pick:pick,seat:BY[pick].b,nm:BY[pick].k,want:Object.keys(want).map(Number).sort(function(a,b){return a-b;}),lit:lit,
   heads:heads,pkOn:pk&&pk.on,pkConn:pk&&pk.conn,shownN:Object.keys(shown).length,oneTitle:oneTitle,gone:gone};});
 ok(!s2.err&&!s2.nopick,'a saboteur holds two pills on this page, '+J(s2.err||s2.nopick||[s2.nm,s2.seat]));
 ok(s2.want&&s2.want.length>0&&J(s2.lit)===J(s2.want),'the lit pills are exactly the ones a computed saboteur holds with the pick, '+J({want:s2.want,lit:s2.lit}));
 ok(s2.lit&&s2.lit.length<s2.shownN-1,'and not the whole bank: '+(s2.lit||[]).length+' of '+s2.shownN);
 ok(s2.pkOn===true&&s2.pkConn===false,'the pick stays a pick and never reads as connected to itself');
 ok(s2.heads&&s2.heads.length===1&&s2.heads[0]===s2.seat,'the seat it sits in is lit, and only that one, '+J(s2.heads));
 ok(/Shares a pattern with /.test(s2.oneTitle||'')&&(s2.oneTitle||'').indexOf(s2.nm)>=0,'a lit pill says on its title which pick it shares a pattern with, '+J((s2.oneTitle||'').split('Shares')[1]));
 ok(s2.gone===0,'pressed again, every light goes out, '+s2.gone);

 console.log('\nS3 · one committed release repaints every panel from the one record');
 const s3=await ev(page,(STORY)=>{
  loadP(0); IMP_PICK={}; IMP_ORDER=[]; IMP_FSEL={}; IMP_GROUP='band';
  for(var k=0;k<4;k++){ST_TEXT=STORY; ST_PARSED=parseStory(ST_TEXT); stCommit();}
  ST_TEXT=''; ST_PARSED=null;
  compute(); setTab(TAB.IMPRINTS); render();
  var live=__pills().filter(function(p){return !p.ghost&&!p.inst;}).map(function(p){return p.i;});
  var ids=live.slice(0,2);
  ids.forEach(function(i){document.querySelector('#imp .ip[data-imp="'+i+'"]').click();});
  var sq0=ids.map(function(i){return BY[i].sq;});
  relPick(ids); RUN.dose=4; RUN.plan=relPlan(); RUN.queue=relReached(RUN.pick,RUN.plan);
  relTicker(false); clearTimeout(RUN.timer);
  RUN.phase='run'; RUN.idx=RUN.plan.length; RUN.pass=0; RUN.halted=false; RUN.heavy={};
  /* the rest switched off, relwire's R3.12 way, so the results card is up
     the moment the write lands and S4 can read it */
  uiSet('restoff',true);
  relCoolDown(); relRender();
  uiSet('restoff',false);
  /* S4's second half reads the results card while it is up */
  var rows=[].map.call(document.querySelectorAll('#rel .rel-row:has(.rel-nv)'),function(row){
   var g=row.querySelectorAll('.rel-nv .nv5'); return [].map.call(g,function(x){return x.dataset.nv;});});
  var logs=RUN.log.map(function(x){return [nerve5Of(x.sq0).k,nerve5Of(x.sq1).k];});
  var tip=(document.querySelector('#rel .rel-nv[data-tip]')||{getAttribute:function(){return '';}}).getAttribute('data-tip');
  relClose(); render();
  var P=__pills(), by={}; P.forEach(function(p){by[p.i]=p;});
  var pills=ids.map(function(i){var p=by[i]; return p?{txt:p.txt,nv:p.nv,want:nerve5Of(BY[i].sq).k,fig:fmtPct('weight',BY[i].sq)}:null;});
  var conn=P.filter(function(p){return p.conn;}).map(function(p){return p.i;}).sort(function(a,b){return a-b;});
  var r=computeSeen(), want={}, pk={}; ids.forEach(function(i){pk[i]=1;});
  if(lockSees('sab'))r.sabs.forEach(function(s){var L=leaves(s).map(function(n){return n.i;});
   ids.forEach(function(p){if(L.indexOf(p)>=0)L.forEach(function(i){if(!pk[i]&&by[i]&&!by[i].ghost)want[i]=1;});});});
  var col=[].map.call(document.querySelectorAll('#strel .st-rq'),function(b){
   var g=b.querySelector('.nv5'); return {i:+b.dataset.rq,nv:g?g.dataset.nv:null};});
  var ins=((document.getElementById('insight')||{}).innerText||'');
  return {ids:ids,sq0:sq0,sq1:ids.map(function(i){return BY[i].sq;}),saved:RUN.saved,pills:pills,conn:conn,
   want:Object.keys(want).map(Number).sort(function(a,b){return a-b;}),col:col,
   colWant:col.map(function(c){return nerve5Of(BY[c.i].sq).k;}),ins:ins.slice(0,200),
   insFig:fmtPct('weight',BY[ids[ids.length-1]].sq),rows:rows,logs:logs,tip:tip};},STORY);
 ok(!s3.err&&s3.saved===true,'a release on the person\'s own record commits and saves, '+J(s3.err||s3.saved));
 ok(s3.sq1&&s3.sq1.every((v,i)=>v<s3.sq0[i]),'and it moved the weight at both addresses, '+J({before:s3.sq0,after:s3.sq1}));
 ok(s3.pills&&s3.pills.every(p=>p&&p.txt.indexOf(p.fig)>=0&&p.nv===p.want),'every pill reads the weight and the mark the record holds now, '+J(s3.pills));
 ok(s3.conn&&J(s3.conn)===J(s3.want),'the connections are read again off the committed reading, '+J({want:s3.want,lit:s3.conn}));
 ok(s3.col&&s3.col.length>0&&s3.col.every((c,i)=>c.nv===s3.colWant[i]),'the release column wears the committed marks, '+J({got:s3.col,want:s3.colWant}));
 ok(s3.ins&&s3.ins.indexOf(s3.insFig)>=0,'and the Insight reading prints the committed figure, '+J({want:s3.insFig,ins:(s3.ins||'').slice(0,60)}));

 console.log('\nS4 · the team\'s pick: one imprint, recognisable from the bank to the return');
 ok(s3.rows&&s3.rows.length>0&&s3.rows.every((r,i)=>J(r)===J(s3.logs[i])),
  'each address on the results shows the mark it wore when picked and the one it wears after the write, '+J({rows:s3.rows,want:s3.logs}));
 ok(/^Before: [A-Z].*%.* Now: [A-Z].*%/.test(s3.tip||''),'and the pair unpacks on its tip, before and now, '+J(s3.tip));
 const s4=await ev(page,()=>{
  var P=__pills(), by={}; P.forEach(function(p){by[p.i]=p;});
  return [].map.call(document.querySelectorAll('#strel .st-rq'),function(b){
   var g=b.querySelector('.nv5'), i=+b.dataset.rq; return {i:i,col:g?g.dataset.nv:null,bank:by[i]?by[i].nv:null,title:b.title};});});
 ok(Array.isArray(s4)&&s4.length>0&&s4.every(x=>x.col&&x.col===x.bank),'the release column row wears the same mark as its pill in the bank, '+J(s4));
 ok(Array.isArray(s4)&&s4.every(x=>/Nerve state, [A-Z]/.test(x.title)),'and unpacks it on the row\'s own title');

 }catch(e){FAIL++; console.log('  FAIL the gate threw: '+e.stack);}
 ok(errs.length===0,'no page errors, '+errs.join(' | '));
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
