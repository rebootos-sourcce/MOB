/* THE INTAKE KNOWS WHAT THE QUIZ MEASURED, 24 December. A person came from the
   quiz's score to "No laws measured yet", a dash and an empty ring, because the
   header counted this page's own answers and not the laws on the record. The
   record comes through the real link, one the old quiz made (fixtures/oldquiz.json). Run: node tests/intakequiz.js (ATUNED_FILE the build). */
const path=require('path'); const {chromium}=require('playwright');
const APP='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
/* an old quiz record: the page that made it is archived (archive/quiz-59/) */
 const link=require('./fixtures/oldquiz.json').mixed.payload;
 const hero=async(w,h,hash)=>{
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();
  await p.goto(APP+(hash?'#r='+hash:''),{waitUntil:'load'});
  await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000}); await p.waitForTimeout(1500);
  const o=await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open)obClose(); setTab(TAB.QUESTIONS); renderIntake(); var t=document.querySelector('.iqa-hs').textContent;
   return {t:t,cq:document.querySelector('.iqa-hn b').textContent,want:fmtPct('cq',compute().CQ).replace('%',''),tier:compute().tier,seen:document.querySelector('.iqa-hero').innerText,hd:document.querySelector('.iqa-hh').textContent,left:SI.length*3-Object.keys(CURP.intake.answers||{}).length,ring:(function(r){return {k:r.dataset.tipK||'',t:r.dataset.tip||'',f:r.tabIndex,a:r.getAttribute('aria-label')||''};})(document.querySelector('.iqa-hr')),laws:SI.filter(function(l){return CURP.laws[l.nm]!=null;}).length,
    lit:document.querySelectorAll('.iqa-hr .iqa-sg').length,answered:Object.keys(CURP.intake.answers||{}).length};});
  if(hash)o.p=p; else await p.context().close(); return o;};
 for(const [w,h] of [[1600,1000],[390,844]]){
  const o=await hero(w,h,link);
  ok(o.laws===21&&o.answered===0,'the quiz put its laws on the record and answered none of this page, '+o.laws+' at '+w);
  ok(o.t.indexOf('21 laws measured')===0,'the header says so: "'+o.t+'" at '+w);
  ok(o.cq===o.want&&/\d/.test(o.cq),'the ring carries the CQ those laws make, '+o.cq+' at '+w);
  ok(o.tier&&o.seen.indexOf(o.tier)<0&&o.seen.indexOf('%')<0,'no band name and no percent sign is on the header, "'+o.seen.replace(/\s+/g,' ')+'" at '+w);
  /* CHANGED 25 December: "63 questions left" to a person who has just finished the
     quiz was the fault. Their quiz is named until they answer something here, and
     from the first answer the count of what is left is back. */
  ok(o.hd==='Your quiz is in','the headline owes nobody who has just finished the quiz 63 questions, "'+o.hd+'" at '+w);
  const one=await o.p.evaluate(()=>{const p=JSON.stringify(CURP); iqAnswer(CURP,0,5); renderIntake(); const t=document.querySelector('.iqa-hh').textContent; loadProfile(JSON.parse(p)); renderIntake(); return t;});
  ok(one===(o.left-1)+' questions left','and one answer here brings back what is left, "'+one+'" at '+w);
  ok(o.ring.k===o.tier&&o.ring.t.length>20&&o.ring.f===0&&o.ring.a.indexOf(o.tier)>0,'the name and its meaning are on the ring, by hover, tap and keyboard, '+JSON.stringify(o.ring)+' at '+w);
  await o.p.keyboard.press('Tab'); await o.p.focus('.iqa-hr'); await o.p.waitForTimeout(700);
  const tip=await o.p.evaluate(()=>{const e=document.getElementById('tip');return e&&e.checkVisibility()&&getComputedStyle(e).opacity!=='0'?e.innerText.replace(/\s+/g,' '):'';});
  ok(tip.indexOf(o.tier)>=0,'and keyboard focus shows it, "'+tip.slice(0,60)+'" at '+w);
  await o.p.context().close();
  const n=await hero(w,h,'');
  ok(n.t.indexOf('No laws measured yet')===0&&!/\d/.test(n.cq),'a person with nothing measured still reads as nothing measured, "'+n.t+'" at '+w);}
 /* A CQ NOT READ YET LEADS HERE, and an empty page names what fills it, 25 December */
 for(const [w,h] of [[1600,1000],[390,844]]){
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage(); await p.goto(APP,{waitUntil:'load'});
  await p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:60000});
  const r=await p.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t)), vis=e=>!!e&&e.checkVisibility()&&e.getBoundingClientRect().height>0;
   if(OB.open)obClose(); loadP(0); const o={go:{}};
   for(const [nm,t,q] of [['Ritual',TAB.RITUAL,'.r9-cqgo'],['Compass',TAB.COMPASS,'[data-cl="src"][data-iqgo]'],['Field',TAB.FIELD,'.kb[data-q="cq"]']]){
    if(nm==='Field'&&innerWidth<=900)continue;
    setTab(t); render(); await W(900); const e=[...document.querySelectorAll(q)].filter(vis)[0]; o.go[nm]=!!e; if(e){e.click(); await W(200); o.go[nm]=(S.tab===TAB.INTAKE&&document.body.classList.contains('av-qall'));}}
   setTab(TAB.IMPRINTS); render(); await W(400); IMP_GROUP='story'; render(); await W(200);
   const t=[...document.querySelectorAll('.ip-tell')].filter(vis)[0]; o.tell=t&&[t.textContent,t.getBoundingClientRect().height]; o.txt=(document.querySelector('.ip-none')||{}).textContent;
   loadP(1); setTab(TAB.RITUAL); render(); await W(300); o.ex=document.querySelectorAll('.r9-cqgo').length; return o;});
  /* ON A PHONE THE FIELD HAS NO DIALS, the owner's word of 26 December, so no CQ
     dash to press. The way from that page is its own "Answer the questions"
     door, pressed with the pointer as a person would, past the first visit card */
  if(w<=900){await p.evaluate(()=>{loadP(0); setTab(TAB.FIELD); render();}); await p.waitForTimeout(900);
   const x=p.locator('.pp-x'); if(await x.isVisible())await x.click();
   r.go.Field=await p.locator('.stbtn[data-start="questions"]').first().click({timeout:5000}).then(()=>p.waitForTimeout(300)).then(()=>p.evaluate(()=>(S.tab===TAB.INTAKE&&document.body.classList.contains('av-qall'))),()=>false);
   await p.evaluate(()=>loadP(1));}
  ok(Object.values(r.go).every(Boolean),'a dash for CQ on Ritual, Compass and Field is a press to the questions, '+JSON.stringify(r.go)+' at '+w);
  /* CHANGED 25 December, his words over the line and its button: "What's that junk?" */
  ok(r.txt==='Nothing yet.'&&!r.tell,'an empty imprints list is one quiet line and no button, '+JSON.stringify([r.txt,r.tell])+' at '+w);
  ok(r.ex===0,'and a person with a CQ keeps the figure at '+w); await p.context().close();}
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
