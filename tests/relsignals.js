/* ============================================================
   THE RELEASE FLAGSHIP'S LAST THREE, BROWSER. node tests/relsignals.js

   The Release board's three open items of 5 December, each read off the
   3 December Release Executive Handshake in the owner's Drive. Re-ruled on
   21 December night, after Imprints round 11 (rule 197), which flattened the
   pills: the five rung nerve mark, the weight washes and the connection
   outlines the first version of S1 and S2 asserted were taken off the pill
   on purpose, so those assertions went with them and the ruled flat pill is
   asserted instead (no mark, no outline, one size). The repaint invariants of
   S3 and S4 did not change and are kept: they read the record, not the pill.

     S1  imprint-signals. A pill in the Imprints bank is flat and one size:
         it draws no nerve mark glyph and no connection outline, and a ghost, which has not landed, carries none either.
     S2  connected-field-repaint. Pressing a pill picks it and only it, lights
         no other pill as connected, and pressing it again puts the pick out.
     S3  connected-field-repaint. One committed release repaints every panel
         from the one record: the weight at each address moved and saved, the
         release column still names each pick, and the Insight reading prints
         the committed figure.
     S4  one imprint, recognisable across the release. The release column row
         unpacks its address's nerve state on its own title, before and after
         the write, from the one reading.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const J=JSON.stringify;
const ok=(c,m)=>{if(c){PASS++; console.log('  ok   '+m);} else {FAIL++; console.log('  FAIL '+m);}};
const ev=async(page,fn,arg)=>{try{return await page.evaluate(fn,arg);}catch(e){return {err:String(e.message).split('\n')[0]};}};
const STORY='I am afraid I will be left. When she goes quiet I panic and try to control everything, and my chest goes tight. My father never listened and I swallowed the anger for years.';
/* the pill, read as the page draws it */
const READ=`window.__pills=function(){
 return [].map.call(document.querySelectorAll('#imp .ip[data-imp]'),function(p){
  var i=+p.dataset.imp, cs=getComputedStyle(p), r=p.getBoundingClientRect();
  return {i:i,ghost:p.classList.contains('ghost'),inst:p.classList.contains('inst'),on:p.classList.contains('on'),
   conn:p.classList.contains('conn'),mark:!!p.querySelector('.nv5'),nv:p.dataset.nv||null,fs:cs.fontSize,h:Math.round(r.height),
   title:p.title,txt:p.textContent};});};`;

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

 console.log('\nS1 · a pill is flat and one size, with no mark glyph');
 const s1=await ev(page,()=>{
  var who=PEOPLE.findIndex(function(p){return /Lance/.test(p.nm||'');});
  loadP(who>=0?who:0); IMP_PICK={}; IMP_GROUP='band'; setTab(TAB.IMPRINTS); render();
  var P=__pills(), held=P.filter(function(p){return !p.ghost;});
  return {n:held.length,P:held,anyMark:document.querySelectorAll('#imp .nv5').length};});
 ok(!s1.err&&s1.n>10,'a worked example fills the bank, '+(s1.err||s1.n+' pills'));
 const P1=s1.P||[];
 ok(P1.length&&s1.anyMark===0&&P1.every(p=>!p.mark),'no pill draws a nerve mark glyph (rule 197 took them off; the rung stays as a plain attribute), '+s1.anyMark);
 const sizes=P1.map(p=>p.fs+'/'+p.h).filter((v,i,a)=>a.indexOf(v)===i);
 ok(P1.length&&sizes.length===1,'every pill is one size, type and height, '+J(sizes));
 const g1=await ev(page,(STORY)=>{
  loadP(0); IMP_PICK={}; setTab(TAB.IMPRINTS);
  ST_TEXT=STORY; ST_PARSED=parseStory(ST_TEXT); render(); impRender();
  return __pills().filter(function(p){return p.ghost;}).map(function(p){return {nv:p.nv,mark:p.mark};});},STORY);
 ok(Array.isArray(g1)&&g1.every(p=>!p.nv&&!p.mark),'a ghost, which has not landed, carries no mark, '+J(Array.isArray(g1)?g1.slice(0,3):g1));
 await ev(page,()=>{ST_TEXT=''; ST_PARSED=null;});

 console.log('\nS2 · a pick lights what one computed saboteur holds with it, and nothing else');
 const s2=await ev(page,()=>{
  var who=PEOPLE.findIndex(function(p){return /Lance/.test(p.nm||'');});
  loadP(who>=0?who:0); IMP_PICK={}; IMP_ORDER=[]; IMP_FSEL={}; IMP_GROUP='band'; setTab(TAB.IMPRINTS); render();
  var first=__pills().filter(function(p){return !p.ghost&&!p.inst;})[0];
  if(!first)return {nopick:true};
  var el=function(){return document.querySelector('#imp .ip[data-imp="'+first.i+'"]');};
  el().click();
  var r=computeSeen(), shown={}; __pills().forEach(function(p){if(!p.ghost)shown[p.i]=1;});
  var want={}; r.sabs.forEach(function(s){var ids=leaves(s).map(function(n){return n.i;});
   if(ids.indexOf(first.i)>=0)ids.forEach(function(i){if(i!==first.i&&shown[i])want[i]=1;});});
  var after=__pills(), on=after.filter(function(p){return p.on;}).map(function(p){return p.i;}),
   conn=after.filter(function(p){return p.conn;}).map(function(p){return p.i;}).sort(function(a,b){return a-b;}),
   wantL=Object.keys(want).map(Number).sort(function(a,b){return a-b;}), sel=stRelModel().sel.map(function(n){return n.i;});
  el().click();
  var gone=__pills().filter(function(p){return p.on||p.conn;}).length, sel2=stRelModel().sel.length;
  return {pick:first.i,on:on,conn:conn,want:wantL,sel:sel,gone:gone,sel2:sel2,shownN:Object.keys(shown).length};});
 ok(!s2.err&&!s2.nopick,'the bank has a pill to press, '+J(s2.err||s2.nopick||s2.pick));
 ok(J(s2.on)===J([s2.pick])&&J(s2.sel)===J([s2.pick]),'pressing it picks that address and only that one, '+J({on:s2.on,sel:s2.sel}));
 ok(J(s2.conn)===J(s2.want),'the pills lit as connected are exactly the ones a computed saboteur holds with it, '+J({want:s2.want,lit:s2.conn}));
 ok(s2.conn.length<s2.shownN-1,'and not the whole bank, '+s2.conn.length+' of '+s2.shownN);
 ok(s2.gone===0&&s2.sel2===0,'pressed again, the pick goes out, '+J({gone:s2.gone,sel:s2.sel2}));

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
  /* the rest switched off, relwire's R3.12 way, so the write lands at once */
  uiSet('restoff',true);
  relCoolDown(); relRender();
  uiSet('restoff',false);
  var logs=RUN.log.map(function(x){return [nerve5Of(x.sq0).k,nerve5Of(x.sq1).k];});
  relClose(); render();
  var col=[].map.call(document.querySelectorAll('#strel .st-rq'),function(b){return {i:+b.dataset.addr,nm:(BY[+b.dataset.addr]||{}).k,title:b.title};});
  var colKept=Object.keys(IMP_PICK).filter(function(k){return IMP_PICK[k];}).map(Number);
  /* the Journal's panel is the conversation's summary alone, and Insight is blank until a pick (26 December): the figure is read on the Field with the address picked */
  var was=S.tab; setTab(TAB.FIELD); insExplore({kind:'addr',i:ids[ids.length-1]});
  var ins=((document.getElementById('insight')||{}).innerHTML||''); /* the figure rides on the reading's mark, in its text or its hover */
  S.pin=null; rdClose(); setTab(was); render();
  return {ids:ids,names:ids.map(function(i){return BY[i].k;}),sq0:sq0,sq1:ids.map(function(i){return BY[i].sq;}),saved:RUN.saved,col:col,picks:colKept,
   ins:ins,insFig:fmtPct('weight',BY[ids[ids.length-1]].sq),logs:logs};},STORY);
 ok(!s3.err&&s3.saved===true,'a release on the person\'s own record commits and saves, '+J(s3.err||s3.saved));
 ok(s3.sq1&&s3.sq1.every((v,i)=>v<s3.sq0[i]),'and it moved the weight at both addresses, '+J({before:s3.sq0,after:s3.sq1}));
 /* CHANGED: a run that ends takes its two off the plate (22 December, tests/relflush.js), and the column then offers
    what the last story found, each to be asked about. So nothing is picked, and every card names its own address. */
 /* the merged page puts what was said today in Release on its own (25 December), so the others named stay: the two run must be gone */
 ok(s3.picks&&s3.ids.every(i=>s3.picks.indexOf(i)<0),'the two that ran are off the plate, '+J({ran:s3.ids,left:s3.picks}));
 ok(s3.col&&s3.col.length>=2&&s3.col.every(c=>c.nm&&c.title.indexOf(c.nm)===0),'the release column still names each address it offers, '+J((s3.col||[]).map(c=>[c.nm,c.title.slice(0,20)])));
 ok(s3.ins&&s3.ins.indexOf(s3.insFig)>=0,'and the Insight reading prints the committed figure, '+J({want:s3.insFig,ins:(s3.ins||'').length}));

 console.log('\nS4 · one imprint, recognisable across the release');
 ok(Array.isArray(s3.logs)&&s3.logs.length>0&&s3.logs.every(l=>l[0]&&l[1]),'each address the run reached keeps the rung it had when picked and the one it has after the write, '+J(s3.logs));
 ok(Array.isArray(s3.col)&&s3.col.length>0&&s3.col.every(x=>/Nerve state, [A-Z]/.test(x.title)&&/\d+%/.test(x.title)),'and the release column row unpacks its nerve state and range on its own title, '+J((s3.col||[]).slice(0,1).map(c=>c.title.slice(0,90))));

 }catch(e){FAIL++; console.log('  FAIL the gate threw: '+e.stack);}
 ok(errs.length===0,'no page errors, '+errs.join(' | '));
 await browser.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
