/* THE SCORE PAGE NAMES THE MOON AND THE RISING, OR SAYS NOTHING, 24 December.
   A person who gave a time and a place read "Moon undefined, Rising undefined":
   the page asked the table's row for a name it keeps in a cell (funnel/quiz.html).
   Run: node tests/quizsigns.js. QUIZ_HTML names another copy of the page. */
const path=require('path'); const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.env.QUIZ_HTML||path.join(__dirname,'..','funnel','quiz.html'));
let P=0,F=0; const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const read=async born=>{
  const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage(); await p.goto(FILE); await p.click('#introStart');
  const o=await p.evaluate(born=>{
   for(var i=0;i<QUESTIONS.length;i++)state.answers[i]=(i*7+3)%11;
   Object.keys(born).forEach(function(k){state.intake[k]=born[k];}); state.intakeSkipped=!born.date;
   goToResults(); var t=document.getElementById('results').textContent, r=computeAll();
   return {t:t,moon:r.moon&&r.moon.nm,rising:r.rising&&r.rising.nm,sun:r.sun&&r.sun.nm,signs:ZSIGN.map(function(z){return z[2];})};},born);
  await p.close(); return o;};
 const f=await read({date:'1988-04-12',time:'09:30',place:'Chicago, IL'}), n=await read({}), d=await read({date:'1988-04-12',place:'Chicago, IL'});
 ok(!/undefined/.test(f.t),'nothing on the page reads undefined with a time and a place given');
 ok(f.signs.includes(f.moon)&&f.t.includes('Moon '+f.moon),'the Moon is a sign and is printed: '+f.moon);
 ok(f.signs.includes(f.rising)&&f.t.includes('Rising '+f.rising),'the Rising is a sign and is printed: '+f.rising);
 ok(!/undefined/.test(d.t)&&!d.rising,'a day with no time prints no rising sign and no undefined, Moon '+d.moon);
 ok(!/undefined/.test(n.t)&&!n.moon&&!n.rising,'with no birth details it prints neither');
 /* A TIME WAS GIVEN AND THE PAGE ASKED FOR ONE. With a birth place outside the
    list the clock cannot be placed, so on a day the Moon changes sign the page
    said it needs the birth time. The day is found by asking the engine. */
 const pf=await (await b.newContext()).newPage(); await pf.goto(FILE);
 const day=await pf.evaluate(()=>{for(var i=1;i<=28;i++){var d='1988-04-'+String(i).padStart(2,'0');if(!moonSign({d:d,t:'09:30',p:'Hobart'}))return d;}});
 await pf.close();
 const moonLine=t=>(t.match(/Moon not read\.[^.]*\.(?: (?:It needs your birth place|Your birth place is[^.]*)\.)?/)||[''])[0];
 const u=await read({date:day,time:'09:30',place:'Hobart, Australia'}), e=await read({date:day,time:'09:30'}), nt=await read({date:day});
 ok(/your birth place is not one of the nine/i.test(moonLine(u.t))&&!/needs your birth time/.test(u.t),'a time and an unlisted place: the place is what is missing: '+moonLine(u.t));
 ok(/needs your birth place/.test(moonLine(e.t))&&!/needs your birth time/.test(u.t+e.t),'a time and no place: it asks for the place: '+moonLine(e.t));
 ok(/needs your birth time/.test(moonLine(nt.t)),'no time given: it asks for the time: '+moonLine(nt.t));
 await b.close(); console.log('\n===== '+P+' passed, '+F+' failed =====\n'); process.exit(F?1:0);
})();
