/* THE NEW COMPASS. 24 December, the owner's approved design: the road board, the two tags in the left list, the
   panel's summary and cards.

     B1  the board is a canvas in the Compass panel and it paints
     B2  nine circles and 21 stations on the road, in opening order
     B3  the frame is the same pixels for a true person and a bent one, the road is not, and Rosa's road is true
     B4  a press on the board selects in the list and the panel, and the reverse; a circle selects itself
     B5  a station's tags are the two marks; red only for a person who holds the tied circle and may see it
     B6  the panel has four summary pages and every card, Release red and Take on green
     B7  every press reaches the function it reached before and changes the record: the seal, take it on, mark
         today, pause, resume, complete, add to ritual, keep it going, the practices, the laws listed
     B8  reduced motion draws one still board
     B9  a phone does not overflow, and no page or console error anywhere
     B10 each point is its own gravity well: its mass is its own reading, the shape is the stated potential, a point
         with its energy sits on the true road, depth stays inside a quarter of the room, an opening station rises out
     B12 one ground for one number: at 20, 50 and 80 the Compass's corners are the Body's, red low and blue high

   CHANGED 1 January, owner ruling on the Compass sides: the left column is one open seat with a card a law; a
   law's name is the general view and a picture is that level's challenge, ritual and release; Accept challenge,
   then a day and a time, then Done today; the swing has no card of its own, a person in it opens on its law.

   Run: node tests/compassboard.js [path to source.html] */
const path=require('path');
const {chromium}=require('playwright');
const FILE='file://'+path.resolve(process.argv[2]||process.env.ATUNED_FILE||'source.html')+'?dev=1';
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const errs=[];
 const open=async(W,H,opts)=>{
  const c=await b.newContext(Object.assign({viewport:{width:W,height:H}},opts||{}));
  const p=await c.newPage();
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,200)));
  p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,200));});
  await p.addInitScript(SEED);
  await p.goto(FILE,{timeout:90000});
  try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  return p;};
 const person=async(p,nm)=>{await p.evaluate(nm=>{try{obClose();}catch(e){} try{rdClose();}catch(e){}
   loadP(PEOPLE.findIndex(x=>x.nm===nm)); setTab(TAB.COMPASS); render();},nm); await p.waitForTimeout(1300);};
 const section=async(name,fn)=>{try{await fn();}catch(e){ok(false,name+': threw '+String(e.message).split('\n')[0].slice(0,140));}};
 const press=async(p,sel)=>{await p.click(sel,{timeout:4000}); await p.waitForTimeout(450);};
 const p=await open(1920,1080);

 await section('B1 B2',async()=>{
  await person(p,'Sofia');
  const d=await p.evaluate(()=>{const cv=document.querySelector('#cone #cnclimb canvas'); if(!cv)return {cv:false};
   const px=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data, seen=new Set();
   for(let i=0;i<px.length;i+=4001*4)seen.add(px[i]+','+px[i+1]+','+px[i+2]+','+px[i+3]);
   const s=CBOARD.state(), by=s.stations.slice().sort((a,c)=>a.pos-c.pos);
   return {cv:true,n:seen.size,circ:s.circles.slice().sort((a,c)=>a.pos-c.pos).map(c=>c.c).join(),
    ns:by.length,order:by.every((x,i)=>!i||x.at>=by[i-1].at),names:by.map(x=>x.nm).join(),want:csStations().slice().sort((a,c)=>a.at-c.at||a.i-c.i).map(x=>x.nm).join(),
    inner:s.circles.every(c=>c.pos<by[0].pos),face:!!document.querySelector('#cnclimb #srcface'),
    hits:[document.querySelectorAll('#cnclimb .cb-hit[data-circ]').length,document.querySelectorAll('#cnclimb .cb-hit[data-cs]').length].join(),
    margin:Math.min.apply(null,s.margin),scale:s.S};});
  ok(d.cv&&d.n>20,'B1: a canvas in the Compass panel, painted, '+JSON.stringify({cv:d.cv,colours:d.n}));
  ok(d.face,'B1: the app\'s own face canvas is in the middle of it');
  /* CHANGED 26 December, his words: "increase the game board size by 20% more". The margin was 115 drawn units; the air is now 26, all round */
  ok(d.margin>=26*d.scale-1&&d.margin<=26*d.scale+3,'B1: the frame fills the stage to its 26 units of air, '+d.margin+' at '+d.scale);
  ok(d.circ==='9,8,7,6,5,4,3,2,1'&&d.inner,'B2: nine circles along the road, 9 to 1, before the stations, '+d.circ);
  ok(d.ns===21&&d.order&&d.names===d.want,'B2: 21 stations along the road in opening order, '+d.names);
  ok(d.hits==='9,21','B2: a button over each of the nine and the 21, '+d.hits);});

 /* THE PLACE IS READ OFF COHERENCE, 1 January. It was read off expression, so
    Ana at 37 stood in place 3 and not place 1. */
 await section('B14',async()=>{
  const all=await p.evaluate(()=>PEOPLE.map(x=>x.nm));
  const got=[];
  for(const nm of all){await person(p,nm); got.push(await p.evaluate(()=>{const r=computeSeen(), c=r.unread?null:circleAt(r.CQ);
    return {nm:PEOPLE[S.who].nm,cq:r.unread?null:r.CQ,board:CBOARD.state().depth,want:c?c.c:null};}));}
  const wrong=got.filter(x=>x.board!==x.want);
  ok(got.length===all.length&&!wrong.length,'B14: for every example the board\'s place is circleAt of coherence, '+JSON.stringify(wrong));
  const read=got.filter(x=>x.cq!==null), deeper=[];
  read.forEach(a=>read.forEach(b=>{if(a.cq>b.cq&&(a.board||0)>(b.board||0))deeper.push(a.nm+' over '+b.nm);}));
  ok(!deeper.length,'B14: nobody with a higher coherence stands deeper, '+deeper.slice(0,4));
  const ana=got.find(x=>x.nm==='Ana');
  ok(ana&&ana.board===1,'B14: Ana stands in place 1, not 3, '+JSON.stringify(ana));});

 /* ONE STORY, NO ANSWERS, NO PLACE, 1 January 2027. It computed 0 and stood at
    the ninth. A record with the answers in keeps its place (B14). */
 await section('B15',async()=>{
  const got=[];
  for(const n of [0,3,21]){got.push(await p.evaluate(async n=>{
   const q=JSON.parse(JSON.stringify(blankProfile('New'))); q.id='pnew'+n; PROFILES.push(q); CURP=q; loadProfile(q);
   SINAMES.slice(0,n).forEach(l=>{S.law[l]=2;}); CHILD.slice(0,3).forEach(c=>{S.charge[c.nm]=7;});
   setTab(TAB.COMPASS); render(); await new Promise(r=>setTimeout(r,1200));
   return {n:n,unread:!!computeSeen().unread,place:CBOARD.state().depth,rail:clCq()};},n));}
  ok(got.every(x=>!x.unread),'B15: each record has a story read, '+JSON.stringify(got));
  ok(got.slice(0,2).every(x=>x.place===null&&x.rail===null),'B15: with the answers not in, nobody is stood at a place, '+JSON.stringify(got));
  ok(got[2].place===5&&got[2].rail===20,'B15: with all 21 in the place is there, '+JSON.stringify(got[2]));});

 await section('B3',async()=>{
  const read=async nm=>{await person(p,nm); return p.evaluate(()=>{const s=CBOARD.state();return {dq:s.dq,bend:s.bend,frame:CBOARD.layer('frame'),road:CBOARD.layer('road')};});};
  const rosa=await read('Rosa'), bent=await read('Derek');
  ok(rosa.frame.length>2000&&rosa.frame===bent.frame,'B3: the frame and its gate are the same pixels for a true person and a bent one');
  ok(bent.dq>5&&rosa.road!==bent.road,'B3: and their roads differ, DQ '+rosa.dq+' and '+bent.dq);
  const t=await p.evaluate(async()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Rosa')); setTab(TAB.COMPASS); render(); await new Promise(r=>setTimeout(r,1800)); const s=CBOARD.state(); CBOARD.layer('road'); return {dq:s.dq,bend:CBOARD.state().bend};});
  /* CHANGED 25 December, owner ruling ("The points act more like a gravity well that pull in when they don't have
     enough energy to express themselves"). Rosa stands at 97 and two of her stations open at 99, so the road is no
     longer true at those two. It is true, to the pixel, everywhere past their reach, and they barely dent it. */
  const w=await p.evaluate(()=>{const s=CBOARD.state(), shut=s.stations.filter(x=>!x.open);
   const far=s.road.filter(r=>shut.every(q=>Math.hypot(r[0]-q.x0,r[1]-q.y0)>=160));
   return {shut:shut.map(x=>x.nm).join(),n:far.length,all:s.road.length,off:Math.max(0,...far.map(r=>Math.hypot(r[2]-r[0],r[3]-r[1])))};});
  ok(t.bend<3&&w.shut==='Unity,Awareness'&&w.n>w.all/2&&w.off<0.05,'B3: Rosa\'s road is true but for her two unopened stations, '+JSON.stringify([t,w]));});

 await section('B4',async()=>{
  await person(p,'Sofia');
  const now=()=>p.evaluate(()=>({cs:CONE.cs,circle:CONE.circle,board:CBOARD.state().selected,bc:CBOARD.state().circle,
    row:[...document.querySelectorAll('#clrail .cs-r.open')].map(e=>e.getAttribute('data-cs')).join(),
    nm:(document.querySelector('#insight .cp-nm')||{}).textContent,want:csStations()[CONE.cs].nm,
    ey:(document.querySelector('#insight .cp-ey')||{}).textContent}));
  await press(p,'#cnclimb .cb-hit[data-cs="4"]'); let s=await now();
  ok(s.cs===4&&s.row==='4'&&s.nm===s.want&&s.board===4,'B4: a station pressed on the board is selected in the list and the panel, '+JSON.stringify(s));
  /* CHANGED 1 January: the list holds one seat at a time, so the seat is pressed first */
  await press(p,'#clrail .cs-seat[data-seat="Heart"]');
  await press(p,'#clrail .cs-r[data-cs="11"] .cs-h'); s=await now();
  ok(s.cs===11&&s.board===11&&s.nm===s.want,'B4: and a row pressed in the list is selected on the board and the panel, '+JSON.stringify(s));
  await press(p,'#cnclimb .cb-hit[data-circ="6"]'); s=await now();
  const c6=await p.evaluate(()=>circleName(CIRCLES.find(x=>x.c===6)));
  ok(s.circle===6&&s.bc===6&&/^(Still held|Behind you)$/.test(s.ey)&&s.nm===c6,'B4: a circle pressed is selected, the panel says it, '+JSON.stringify(s));
  const open=await p.$('#insight [data-st]');
  ok(!!open,'B4: a circle with a tied station offers to open it');
  const i=+(await open.getAttribute('data-st')); await press(p,'#insight [data-st="'+i+'"]'); s=await now();
  ok(s.cs===i&&s.circle===null&&s.nm===s.want,'B4: and Open goes to that station, '+JSON.stringify(s));
  await press(p,'#cnclimb .cb-hit[data-circ="3"]');
  /* turned over 1 January: it printed that no station was tied to it */
  ok(await p.evaluate(()=>!document.querySelector('#insight [data-st]')&&!/station/i.test(document.getElementById('insight').innerText)),'B4: circle 3 has nothing tied to it and says nothing about that');
  /* the going down words: every written row, shut, unlit, pattern words and no diagnosis names */
  const dn=()=>p.evaluate(()=>{const e=[...document.querySelectorAll('#insight .cp-dn')];
   return {n:e.length,want:DESCENT.filter(d=>d.content&&d.content.behavior).length,open:e.filter(x=>x.open).length,text:e.map(x=>x.textContent).join(' '),
    names:DESCENT.filter(d=>d.content&&d.content.behavior).map(d=>d.nm),shown:e[0]?e[0].querySelectorAll('.cp-line').length:0};});
  let w=await dn();
  ok(w.n===w.want&&w.want>0&&w.open===0&&w.shown===3,'B4: the circle lists every written way down, shut, three lines each, '+JSON.stringify([w.n,w.want,w.open,w.shown]));
  ok(w.names.every(n=>w.text.indexOf(n)<0)&&!/clinician|diagnos|disorder|most people|avoidan|attachment/i.test(w.text),'B4: in pattern words, naming no diagnosis and no referral');
  const sm=await p.$('#insight .cp-dn summary');
  if(sm){await sm.scrollIntoViewIfNeeded(); await sm.click(); await p.waitForTimeout(200);}
  ok((await dn()).open===1,'B4: and a press opens one');});

 await section('B5',async()=>{
  await person(p,'Derek');
  const tag=()=>p.evaluate(async()=>{
   const held=csHeld(), T=csStations();
   const i=T.findIndex(s=>{const q=csPole(s);return q&&csTies(q.dn).some(n=>n===9);});
   csSelect(i); await new Promise(r=>setTimeout(r,300));
   const row=document.querySelector('#clrail .cs-r.open'), d=row.querySelector('.tg-dn'), u=row.querySelector('.tg-up');
   return {i:i,pair:!!u&&!!d&&!!row.querySelector('.tg-pin')&&document.querySelectorAll('#clrail .tg').length===1,
    held:!!held[9],red:d.classList.contains('held'),bd:(d.querySelector('.tg-bd')||{}).textContent||'',
    col:getComputedStyle(d.querySelector('.tg-n')).borderTopColor,fill:getComputedStyle(d).backgroundColor,
    board:CBOARD.state().circles.filter(c=>c.held).length};});
  let t=await tag();
  ok(t.pair,'B5: the unfurled row carries the two marks joined by the pin, and only it');
  ok(t.held&&t.red&&/9/.test(t.bd)&&t.board>0 /* CHANGED 1 January: the pole is a plain word on the law's own card */,'B5: a person who holds circle 9 reads its opposite red with the number, and the board has held circles, '+JSON.stringify(t));
  await press(p,'#clrail .tg-dn');
  ok(await p.evaluate(()=>(CBOARD.state().answering||[]).indexOf(9)>=0),'B5: pressing the opposite lights the tied circle on the board');
  const none=await p.evaluate(async()=>{const T=csStations(), i=T.findIndex(s=>{const q=csPole(s);return q&&!csTies(q.dn).length;});
   csSelect(i); await new Promise(r=>setTimeout(r,300)); document.querySelector('#clrail .tg-dn').click(); await new Promise(r=>setTimeout(r,200));
   return {i:i,a:CBOARD.state().answering};});
  ok(none.i>=0&&none.a===null,'B5: a station tied to no circle lights nothing, '+JSON.stringify(none));
  /* the same record on a plan that may not see the inferno layers */
  await p.evaluate(()=>{window.__sp=SIGHT_PLAN; SIGHT_PLAN={tier:'free',status:'active'}; render(); clRender(); insRefresh();});
  await p.waitForTimeout(400); t=await tag();
  ok(await p.evaluate(()=>!(computeSeen().inferno||[]).length&&(compute().inferno||[]).length>0),'B5: the plan that may not see them is the app\'s own gate (computeSeen)');
  ok(t.pair&&!t.held&&!t.red&&t.bd===''&&t.col!=='rgb(168, 65, 60)'&&t.board===0,'B5: and there is no red anywhere for them, '+JSON.stringify(t));
  await press(p,'#cnclimb .cb-hit[data-circ="9"]');
  ok(await p.evaluate(()=>!/still held/i.test(document.getElementById('insight').innerText)&&![...document.querySelectorAll('#cnclimb .cb-hit')].some(e=>/held/i.test(e.getAttribute('aria-label')+e.getAttribute('data-tip')))),'B5: no "still held" in the panel or on the board\'s buttons');
  await p.evaluate(()=>{SIGHT_PLAN=window.__sp;});});

 await section('B6',async()=>{
  await person(p,'Sofia');
  await p.evaluate(()=>csSelect(0)); await p.waitForTimeout(500);
  const d=await p.evaluate(()=>{const q=s=>document.querySelector('#insight '+s), k=csStations()[0].k, R=recipeOf(k);
   return {pages:[...document.querySelectorAll('#insight .cp-pg .cp-lab')].map(e=>e.textContent).join(),
    levels:document.querySelectorAll('#clrail .cs-r.open .cs-lv').length,
    seal:[...document.querySelectorAll('#insight .cp-seal .cp-b')].map(e=>e.textContent).join(),laws:[...document.querySelectorAll('#insight .cp-laws li')].map(e=>e.textContent).join(),wantLaws:compassLawsOf(k).join(),
    rit:document.querySelectorAll('#insight .cp-rit').length,wantRit:R.rituals.length,
    prac:document.querySelectorAll('#insight .cp-it').length,wantPrac:csRituals(csStations()[0]).length,
    note:(q('.cp-note')||{}).textContent||'',presses:document.querySelectorAll('#insight [data-clen],#insight [data-cldo],#insight [data-clrc]').length,
    scroll:getComputedStyle(q('.cp-sc')).overflowY, over:document.getElementById('rpanel').getBoundingClientRect().bottom<=innerHeight};});
  /* CHANGED 1 January: the law's own page is the general view; the levels are the pictures on its card */
  ok(d.pages==='The idea,What it is,Why this challenge,The pattern','B6: the summary\'s four pages, '+d.pages);
  ok(d.levels===5,'B6: five levels, a picture each, '+d.levels);
  ok(await p.evaluate(()=>!/\b\d+\s*(?:of|out of)\s*\d+\b/i.test(document.getElementById('insight').innerText)),'B6: no count against a total is printed in the panel');
  await p.evaluate(()=>csLevel(1)); await p.waitForTimeout(400);
  const c=await p.evaluate(()=>['ctc-ch','ctc-rit','ctc-rel'].map(k=>{const e=document.querySelector('#insight .'+k); return e?getComputedStyle(e).backgroundColor:'';}).join(' '));
  ok(/^rgb\(106, 53, 181\) rgb\(0, 121, 79\)( rgb\(200, 50, 47\))?$/.test(c),'B6: on a level the challenge is purple, the ritual green and the release red, '+c);
  await p.evaluate(()=>csSelect(0)); await p.waitForTimeout(400);
  ok(d.seal==='Release,Ritual,Affirm'&&d.laws===d.wantLaws&&d.laws.length>0,'B6: the seal\'s three parts and the laws to affirm, '+d.seal+' / '+d.laws);
  ok(d.rit===d.wantRit&&d.rit===3&&d.prac===d.wantPrac&&d.prac>0,'B6: the three rituals and the teacher\'s practices, '+d.rit+' and '+d.prac);
  ok(/worked example/.test(d.note)&&d.presses===0,'B6: a worked example is offered no press that would write to it, '+d.presses);
  ok(d.scroll==='auto'&&d.over,'B6: the cards scroll inside the panel');
  const pg=async()=>p.evaluate(()=>[...document.querySelectorAll('#insight .cp-pg')].map(e=>e.classList.contains('on')?1:0).join(''));
  await p.evaluate(()=>csPage(0)); await press(p,'#insight [data-pg="1"]'); const a=await pg();
  await press(p,'#insight [data-pg="-1"]'); await press(p,'#insight [data-pg="-1"]'); const z=await pg();
  ok(a==='0100'&&z==='0001','B6: the arrows turn the summary both ways and round, '+a+' '+z);
  await p.mouse.move(5,5); await p.evaluate(()=>{document.activeElement&&document.activeElement.blur(); csPage(0);}); await p.waitForTimeout(6800);
  ok((await pg())==='0100','B6: and it turns itself after six seconds, '+await pg());});

 await section('B7',async()=>{
  await person(p,'Sofia');
  const set=await p.evaluate(async()=>{
   loadP(0); delete CURP.achieve; if(CURP.practice)delete CURP.practice.chal;
   ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
    'I feel worthless and ashamed, I am never enough, I am a failure.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
   SINAMES.forEach(l=>{S.law[l]=9;CURP.laws[l]=9;}); pSave();
   /* every writer the panel's presses reached before, counted as it is called */
   window.__n={};
   ['clSeal','chalEnrolSave','ritChalMark','ritRecipeAdd','setTab'].forEach(f=>{const real=window[f]; window[f]=function(){window.__n[f]=(window.__n[f]||0)+1; return real.apply(this,arguments);};});
   setTab(TAB.COMPASS); csSelect(0); render(); await new Promise(r=>setTimeout(r,900));
   return {own:ritOwn(),open:csStations()[0].open,k:csStations()[0].k};});
  ok(set.own&&set.open,'B7: a record of the person\'s own with station 1 open, '+JSON.stringify(set));
  const k=set.k;
  const st=()=>p.evaluate(k=>{const e=(CURP.achieve&&CURP.achieve.enrol||[]).find(x=>x.id==='ch:st:'+k), r=((CURP.practice||{}).chal||[]).find(x=>x.id==='ch:st:'+k);
   return {st:e?e.st:null,days:r?r.did.length:0,n:Object.assign({},window.__n),marks:((CURP.achieve||{}).marks||[]).map(x=>x.k),plans:ritPlans().length,
    acts:[...document.querySelectorAll('#insight .cp-lvl button[data-cta]')].filter(e=>['accept','did','pause','resume','pick','sched','queue'].indexOf(e.getAttribute('data-cta'))>=0).map(e=>e.textContent.trim()).join()};},k);
  /* CHANGED 1 January, owner ruling: Accept challenge, then a day and a time, then Done today */
  await p.evaluate(()=>csLevel(1)); await p.waitForTimeout(400);
  let s=await st();
  ok(s.st===null&&s.acts==='Accept challenge','B7: nothing is accepted until it is pressed, '+s.acts);
  await press(p,'#insight [data-cta="accept"]'); s=await st();
  ok(s.st==='on'&&s.n.chalEnrolSave===1&&s.acts==='Schedule,Add to queue,Pause','B7: Accept writes through chalEnrolSave and asks for a day and a time, '+JSON.stringify(s));
  await press(p,'#insight [data-cta="sched"]'); s=await st();
  ok(s.days===0&&s.acts==='Done today,Pause','B7: scheduled, it offers Done today and Pause, and no Complete, '+JSON.stringify(s));
  await press(p,'#insight [data-cta="did"]'); s=await st();
  ok(s.days===1&&s.n.ritChalMark===1,'B7: Done today writes the day through ritChalMark, '+JSON.stringify(s));
  await press(p,'#insight [data-cta="pause"]'); s=await st();
  ok(s.st==='paused'&&s.n.chalEnrolSave===2&&s.acts==='Resume'&&s.days===1,'B7: Pause keeps the day and offers Resume, '+JSON.stringify(s));
  await press(p,'#insight [data-cta="resume"]'); s=await st();
  ok(s.st==='on'&&s.n.chalEnrolSave===3,'B7: Resume, '+JSON.stringify(s));
  /* turned over 1 January: Complete closed a level with one day done */
  const short=await p.evaluate(k=>chalEnrolSave('ch:st:'+k,'complete'),k); s=await st();
  ok(short===false&&s.st==='on','B7: with the days short the writer will not close it, '+JSON.stringify(s));
  const full=await p.evaluate(async k=>{const t=ritToday0(), n=chalAt(CHAL_RULE)[0], was=CURP.practice.chal;
   CURP.practice.chal=[{id:'ch:st:'+k,did:Array.from({length:n},(_,i)=>t-n+1+i)}]; pSave();
   const r=chalEnrolSave('ch:st:'+k,'complete'); CURP.practice.chal=was; pSave(); csLevel(chalNext('ch:st:'+k)); csPaint(); return r;},k); s=await st();
  ok(full===true&&s.st==='done'&&s.acts==='Accept challenge','B7: with the days done it closes, and it can be accepted again, '+JSON.stringify(s));
  /* the seal and the rituals are on the law's own page */
  await p.evaluate(()=>{CURP.practice.plans=[]; pSave(); csSelect(0);}); await p.waitForTimeout(400);
  const r0=(await st()).n.ritRecipeAdd||0;
  await press(p,'#insight [data-clmk$=":rel"]'); s=await st();
  ok(s.n.clSeal===1&&s.marks.indexOf('seal:'+k+':rel')>=0,'B7: a seal part is marked through clSeal, '+JSON.stringify(s.marks));
  const before=s.plans;
  await press(p,'#insight .cp-rit [data-clrc]'); s=await st();
  ok(s.n.ritRecipeAdd===r0+1&&s.plans===before+1&&await p.evaluate(()=>!!document.querySelector('#insight .cp-rit [data-clgo]')),'B7: Add to ritual puts it on the week through ritRecipeAdd and then says On your ritual, '+JSON.stringify(s));
  await p.evaluate(async k=>{const t=ritToday0(), did=[]; for(let i=70;i>0;i--)did.push(t-i); CURP.practice.chal=[{id:'ch:st:'+k,did:did}];
   const list=ritPlans(); if(CURP.practice.plans)CURP.practice.plans=[]; else if(CURP.rituals)list.length=0; pSave(); render(); csLevel(5); await new Promise(r=>setTimeout(r,500));},k);
  ok(await p.evaluate(()=>/Keep it going|On your ritual/.test(document.querySelector('#insight .cp-lvl').textContent)),'B7: after the last level the card offers Keep it going');
  const kg=await p.$('#insight .cp-lvl [data-clrc]');
  if(kg){const n=(await st()).n.ritRecipeAdd||0; await kg.click(); await p.waitForTimeout(500); const z=await st(); ok(z.n.ritRecipeAdd===n+1,'B7: Keep it going adds through ritRecipeAdd, '+JSON.stringify(z.n));}
  await p.evaluate(()=>csSelect(0)); await p.waitForTimeout(400);
  const n0=(await st()).n.setTab||0;
  await press(p,'#insight .cp-it[data-cpgo]');
  ok(((await st()).n.setTab||0)===n0+1&&await p.evaluate(()=>S.tab===TAB.RITUAL),'B7: a practice opens the Ritual page');});

 await section('B8',async()=>{
  const q=await open(1600,1000,{reducedMotion:'reduce'});
  await person(q,'Derek');
  const a=await q.evaluate(()=>({s:CBOARD.state(),u:document.querySelector('#cnclimb canvas').toDataURL()}));
  await q.waitForTimeout(1500);
  const u=await q.evaluate(()=>document.querySelector('#cnclimb canvas').toDataURL());
  ok(a.s.still&&!a.s.running&&!a.s.walking&&a.u===u,'B8: reduced motion draws one still board');
  ok(await q.evaluate(()=>[...document.querySelectorAll('#insight .cp-dot b, #insight .cp-sc>*')].every(e=>getComputedStyle(e).animationName==='none')),'B8: and nothing in the panel animates or turns itself');
  await q.context().close();});

 await section('B9',async()=>{
  const q=await open(390,844);
  await person(q,'Derek');
  const d=await q.evaluate(()=>{const s=CBOARD.state(), h=document.getElementById('cnclimb').getBoundingClientRect();
   return {over:document.documentElement.scrollWidth-innerWidth,w:h.width,h:h.height,l:h.left,r:h.right,iw:innerWidth,st:s.stations.length};});
  ok(d.over<=0&&d.l>=0&&d.r<=d.iw&&d.st===21,'B9: at 390 nothing runs past the window, '+JSON.stringify(d));
  ok(d.h<d.w,'B9: and the board takes the width in its own shape, '+d.w+' by '+d.h);
  await q.context().close();});

 await section('B12',async()=>{
  const q=await open(1600,900,{reducedMotion:'reduce'});
  await person(q,'Ana');
  /* the stage's four corners as a person sees them, read off a screenshot */
  const ground=async(tab,cq)=>{
   await q.evaluate(([tab,cq])=>{window.__l=window.__l||Object.assign({},S.law); let lo=-10,hi=10;
     for(let n=0;n<24;n++){const m=(lo+hi)/2; SINAMES.forEach(l=>S.law[l]=Math.max(0,Math.min(10,__l[l]+m))); if(computeSeen().CQ<cq)lo=m; else hi=m;}
     setTab(TAB[tab]); render();},[tab,cq]);
   await q.waitForTimeout(900);
   const bx=await q.evaluate(()=>{const r=document.getElementById('stage').getBoundingClientRect();return [r.left,r.top,r.width,r.height];});
   /* CHANGED 26 December: the bigger board covers the old points, so the ground is read in the air beside it, down both sides */
   const out=[];
   for(const [fx,fy] of [[.011,.12],[.989,.12],[.011,.8],[.989,.8]]){
    const u=(await q.screenshot({clip:{x:bx[0]+bx[2]*fx-3,y:bx[1]+bx[3]*fy-3,width:6,height:6}})).toString('base64');
    out.push(await q.evaluate(async u=>{const im=new Image(); im.src='data:image/png;base64,'+u; await im.decode();
      const c=document.createElement('canvas'); c.width=c.height=1; const g=c.getContext('2d'); g.drawImage(im,0,0,1,1);
      return [...g.getImageData(0,0,1,1).data].slice(0,3);},u));}
   return out;};
  const mean=a=>[0,1,2].map(j=>Math.round(a.reduce((s,c)=>s+c[j],0)/a.length));
  const far=(a,b)=>Math.max(...a.map((c,i)=>Math.max(...c.map((v,j)=>Math.abs(v-b[i][j])))));
  const seen={};
  for(const cq of [20,50,80]){
   const body=await ground('ENERGY',cq), comp=await ground('COMPASS',cq), field=await ground('FIELD',cq);
   seen[cq]={body:mean(body),comp:mean(comp),field:mean(field)};
   ok(far(body,comp)<=8,'B12: at '+cq+' the Compass\'s corners are the Body\'s, '+JSON.stringify([body,comp]));}
  const warm=c=>c[0]-c[2];
  ok(['body','comp','field'].every(k=>warm(seen[20][k])>warm(seen[50][k])&&warm(seen[50][k])>warm(seen[80][k])),
   'B12: and the three move together, red at 20 to blue at 80, '+JSON.stringify(seen));
  await q.context().close();});

 await section('B10',async()=>{
  const q=await open(1920,1080,{reducedMotion:'reduce'});
  /* the potential written out again here, so the board is checked against the words and not against itself */
  await q.addScriptTag({content:`window.__air=function(z){const gx=v=>v<4?0:v, ex=gx((766*z[0]/z[1]-922)/2), ey=gx((922*z[1]/z[0]-766)/2); return {ex:ex,ey:ey,X0:550+ex,Y0:459+ey};};
   window.__g=function(x,y){
    const phi=d=>{const e=20,R=160,k=e/Math.hypot(R,e); return d>=R?0:(e/Math.hypot(d,e)-k)/(1-k);};
    /* CHANGED 26 December with the bigger board: the frame takes the stage's own shape inside 26 units of air, so its centre
       and half sizes grow by ex and ey, written out here from the stage's size */
    const s=CBOARD.state(), {ex,ey,X0,Y0}=__air(s.size); let sum=0; s.stations.concat(s.circles).forEach(w=>{sum+=w.massNow*phi(Math.hypot(x-w.x0,y-w.y0));});
    const dx=x-X0,dy=y-Y0,r=Math.hypot(dx,dy),th=Math.atan2(dy,dx),c=Math.cos(th),n=Math.sin(th);
    const plate=Math.pow(Math.pow(Math.abs(c)/(435+ex),7)+Math.pow(Math.abs(n)/((n<0?344:370)+ey),7),-1/7);
    const gk=Math.max(0,Math.min(1,(r-184)/(plate-184))), e=Math.min(1,Math.hypot(x-X0,y-829-2*ey)/120);
    const b=CBOARD.bent(x,y), got=Math.hypot(b[0]-x,b[1]-y), room=plate-184;
    return {got:got,want:r<=184?0:0.25*Math.tanh(0.6*sum*s.gain/0.25)*room*Math.pow(gk,0.25)*e*e*(3-2*e),room:room,
     inward:Math.hypot(b[0]-X0,b[1]-Y0)<=r+1e-9};};`});
  const read=async nm=>{await person(q,nm); return q.evaluate(()=>{const s=CBOARD.state();
   const sink=w=>{const g=__g(w.x0,w.y0);return {moved:Math.hypot(w.x-w.x0,w.y-w.y0),want:g.want,share:g.got/g.room};};
   return {cq:s.cq,gain:s.gain,faceBox:s.faceBox,margin:s.margin.join(),
    st:s.stations.map(x=>Object.assign({nm:x.nm,x0:x.x0,y0:x.y0,at:x.at,open:x.open,mass:x.mass,massNow:x.massNow,r:x.drawnR/x.size,a:x.drawnA},sink(x))),
    circ:s.circles.map(c=>Object.assign({c:c.c,x0:c.x0,y0:c.y0,held:c.held,mass:c.mass},sink(c)))};});};
  const R={}; for(const nm of ['Rosa','Sofia','Derek','Ana'])R[nm]=await read(nm);
  const all=Object.values(R), by=(o,n)=>o.st.find(x=>x.nm===n);
  ok(all.every(o=>o.st.every(x=>Math.abs(x.mass-(x.open?0:1-o.cq/x.at))<1e-9&&x.massNow===x.mass)),'B10: a station\'s mass is what it lacks, 1 less coherence over its opening number, and nothing once open, '+JSON.stringify(['Non-Harm','Courage','Unity'].map(n=>[n,by(R.Derek,n).mass])));
  ok(all.every(o=>o.circ.every(c=>c.held?c.mass>0&&c.mass<=1:c.mass===0))&&R.Derek.circ.filter(c=>c.mass>0).map(c=>c.c).sort().join()==='6,8,9','B10: a circle has mass only while it is held');
  ok(all.every(o=>o.st.concat(o.circ).every(x=>Math.abs(x.moved-x.want)<0.05)),'B10: every point sits where the stated potential puts it');
  const own=(o,n)=>by(o,n).share;
  ok(by(R.Sofia,'Forgiveness').mass<by(R.Sofia,'Truth').mass&&by(R.Sofia,'Truth').mass<by(R.Sofia,'Unity').mass&&own(R.Sofia,'Forgiveness')<own(R.Sofia,'Truth')&&own(R.Sofia,'Truth')<own(R.Sofia,'Unity'),
   'B10: stations with different readings sink by different amounts, in order, '+JSON.stringify(['Forgiveness','Truth','Unity'].map(n=>[n,by(R.Sofia,n).mass,own(R.Sofia,n)])));
  ok(by(R.Derek,'Courage').mass<by(R.Ana,'Courage').mass&&own(R.Derek,'Courage')<own(R.Ana,'Courage'),'B10: and the same station sinks deeper for the person with less, '+own(R.Derek,'Courage')+' '+own(R.Ana,'Courage'));
  const full=by(R.Derek,'Courage'), open1=by(R.Rosa,'Courage');
  /* every open station with no shut station and no held circle inside the reach */
  const calm=all.reduce((a,o)=>a.concat(o.st.filter(x=>x.open&&o.st.filter(y=>!y.open).concat(o.circ.filter(c=>c.held)).every(y=>Math.hypot(x.x0-y.x0,x.y0-y.y0)>=160))),[]);
  ok(calm.length>10&&calm.every(x=>x.moved===0&&Math.abs(x.r-1)<1e-6&&x.a===1),'B10: a station with its energy sits on the true road at full size, '+calm.length+' '+JSON.stringify(calm.filter(x=>x.moved||x.a!==1).slice(0,3).map(x=>[x.nm,x.moved])));
  ok(R.Derek.st.every(x=>Math.abs(x.r-(1-0.4*x.mass))<0.01&&Math.abs(x.a-(1-0.5*x.mass))<0.01)&&full.r<1&&full.a<1,'B10: and one without is smaller and dimmer by the same number, '+JSON.stringify([full.mass,full.r,full.a]));
  ok(all.every(o=>o.gain===1&&o.faceBox===all[0].faceBox&&o.margin===all[0].margin)&&all[0].faceBox.length>10,'B10: the dial and the frame do not move, and a still board does not breathe');
  /* the shape, at three distances from one well, on the side away from the other */
  await person(q,'Rosa');
  const sm=await q.evaluate(()=>{const s=CBOARD.state(), u=s.stations.find(x=>x.nm==='Unity'), a=s.stations.find(x=>x.nm==='Awareness');
   const d=Math.hypot(u.x0-a.x0,u.y0-a.y0), vx=(u.x0-a.x0)/d, vy=(u.y0-a.y0)/d;
   return [0,30,80,161].map(k=>__g(u.x0+vx*k,u.y0+vy*k));});
  ok(sm.slice(0,3).every(x=>Math.abs(x.got-x.want)<0.05&&x.inward)&&sm[0].got>2*sm[1].got&&sm[1].got>1.5*sm[2].got&&sm[2].got>0&&sm[3].got<0.05,
   'B10: the profile is the softened Newtonian at 0, 30 and 80, steep then a long tail, and nothing past the reach, '+JSON.stringify(sm.map(x=>[+x.got.toFixed(3),+x.want.toFixed(3)])));
  const deep=await q.evaluate(async()=>{const out=[];
   for(let i=0;i<PEOPLE.length;i++){loadP(i); setTab(TAB.COMPASS); render(); await new Promise(r=>setTimeout(r,500));
    let share=0,near=1e9; const {ex,ey,X0,Y0}=__air(CBOARD.state().size); CBOARD.state().road.forEach(([x,y,bx,by])=>{const th=Math.atan2(y-Y0,x-X0),c=Math.cos(th),n=Math.sin(th);
     const room=Math.pow(Math.pow(Math.abs(c)/(435+ex),7)+Math.pow(Math.abs(n)/((n<0?344:370)+ey),7),-1/7)-184;
     share=Math.max(share,Math.hypot(bx-x,by-y)/room); if(!(Math.abs(x-X0)<100&&y>600+ey&&y<700+ey))near=Math.min(near,Math.hypot(bx-X0,by-Y0));});
    out.push({nm:PEOPLE[i].nm,share:+share.toFixed(3),near:Math.round(near)});}
   return out;});
  ok(deep.length>=5&&deep.every(o=>o.share<=0.25&&o.near>177),'B10: no example road goes past a quarter of the room or into the dial, '+JSON.stringify(deep));
  await q.context().close();
  /* a real record change: a station that opens rises out of its well */
  const c=await open(1920,1080);
  const o=await c.evaluate(async()=>{try{obClose();}catch(e){} loadP(0); delete CURP.achieve; if(CURP.practice)delete CURP.practice.chal;
   const set=v=>{SINAMES.forEach(l=>{S.law[l]=v;CURP.laws[l]=v;}); pSave();}, wait=ms=>new Promise(r=>setTimeout(r,ms));
   const at=()=>{const x=CBOARD.state().stations.find(z=>z.nm==='Non-Harm'); return {cq:CBOARD.state().cq,open:x.open,mass:x.mass,now:x.massNow,off:Math.hypot(x.x-x.x0,x.y-x.y0),r:x.drawnR/x.size};};
   set(3); setTab(TAB.COMPASS); render(); clRender(); await wait(3000); const a=at();
   set(7); render(); clRender(); await wait(150); const b=at(); await wait(4000); return {a:a,b:b,z:at()};});
  ok(!o.a.open&&o.a.mass>0.2&&o.a.off>10&&o.a.r<0.95,'B10: before, the station is shut, sunk and small, '+JSON.stringify(o.a));
  ok(o.b.open&&o.b.mass===0&&o.b.now>0.1,'B10: it opens and is still down in the well, '+JSON.stringify(o.b));
  ok(o.z.now===0&&o.z.off<o.a.off/2&&o.z.r>0.99,'B10: and it has risen out of it to full size, '+JSON.stringify(o.z));
  /* every station open while charge is still carried: only a held circle may bend anything */
  const f=await c.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));
   ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
    'I feel worthless and ashamed, I am never enough, I am a failure.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
   SINAMES.forEach(l=>{S.law[l]=10;CURP.laws[l]=10;}); pSave(); setTab(TAB.COMPASS); render(); clRender(); await wait(4500);
   const s=CBOARD.state(), held=s.circles.filter(x=>x.held), R=computeSeen();
   const calm=s.stations.filter(x=>held.every(y=>Math.hypot(x.x0-y.x0,x.y0-y.y0)>=160));
   return {dq:s.dq,shut:s.stations.filter(x=>!x.open).length,n:calm.length,off:Math.max(0,...calm.map(x=>Math.hypot(x.x-x.x0,x.y-x.y0)))};});
  ok(f.dq>1&&f.shut===0&&f.n>8&&f.off<0.01,'B10: with every station open, charge alone bends no station, '+JSON.stringify(f));
  await c.context().close();});

 /* A SWITCH FROM THE HEADER PICKER REPAINTS THE COMPASS, 25 December, his words: "When I switch between profiles, my
    compass doesn't update." Pressed on the page itself (#psel), never through render or setTab, which would repaint it
    for the test and hide the defect. */
 await section('B11',async()=>{
  for(const [W,H] of [[1600,1000],[390,844]]){
   const c=await open(W,H);
   const pick=async nm=>{await c.evaluate(nm=>{const s=document.getElementById('psel');
     s.value=String(PEOPLE.findIndex(x=>x.nm===nm)); s.dispatchEvent(new Event('change'));},nm); await c.waitForTimeout(900);};
   const look=()=>c.evaluate(()=>({who:CBOARD.state().key.split('|')[0]===String(S.who),
     cq:CBOARD.state().cqt===fmtPct('cq',compute().CQ),
     list:document.getElementById('clrail').textContent===(()=>{const d=document.createElement('div');d.innerHTML=csRailIn();return d.textContent;})()}));
   await c.evaluate(()=>{try{obClose();}catch(e){}}); await pick('Sofia');
   await c.evaluate(()=>setTab(TAB.COMPASS)); await c.waitForTimeout(900);
   await pick('Marcus'); const on=await look();
   ok(on.who&&on.cq&&on.list,'B11: switched while on Compass, board and list are the new person, at '+W+' '+JSON.stringify(on));
   await c.evaluate(()=>setTab(TAB.STORY)); await pick('Sofia'); await c.evaluate(()=>setTab(TAB.COMPASS)); await c.waitForTimeout(900);
   const away=await look();
   ok(away.who&&away.cq&&away.list,'B11: switched elsewhere then opened, at '+W+' '+JSON.stringify(away));
   await c.evaluate(()=>setTab(TAB.SETTINGS)); await pick('Marcus');
   const acc=await c.evaluate(()=>{const h=document.getElementById('settings').innerHTML; renderAccount(); return h===document.getElementById('settings').innerHTML;});
   ok(acc,'B11: and the profile page repaints on a switch too, at '+W);
   await c.context().close();}});

 /* EACH PERSON OPENS WHERE THEY STAND, 25 December, his words: "I should be able to click the different profiles and see
    the different nodes light up or the compass where they are on their compass". The list, the board and Insight open on
    the last station of the open run from station 1; a press stays through a repaint; another person resets it. */
 await section('B12',async()=>{
  const c=await open(1920,1080);
  const at=()=>c.evaluate(()=>{const T=csStations(); let want=0; for(let i=0;i<T.length&&T[i].open;i++)want=i;
    const row=document.querySelector('#clrail .cs-r.open'), rb=row&&row.getBoundingClientRect(), box=document.getElementById('cnlrail').getBoundingClientRect();
    return {want,swing:CONE.swing,due:!T[0].open&&clView().cq>=CQ_SWING_LO,/* CHANGED 1 January: when that law shares its door with the first stop, the first stop opens, the one the road points at */
     law:(w=>w.k===T[0].k?0:w.i)(csSwingLaw(SWINGS[csSwingOf()])),cs:CONE.cs,circle:CONE.circle,row:row?+row.getAttribute('data-cs'):null,board:CBOARD.state().selected,
     bc:CBOARD.state().circle,nm:(document.querySelector('#insight .cp-nm')||{}).textContent===T[want].nm,
     sel:CONE.clSel===csKeyOf(T[want]),seen:!!rb&&rb.top>=box.top-1&&rb.bottom<=Math.min(box.bottom,innerHeight)+1};});
  const stands=s=>s.cs===s.want&&s.row===s.want&&s.board===s.want&&s.nm&&s.sel&&s.circle===null&&s.bc===0;
  /* and a person in the swing, the first stop still shut to them, opens on the swing's own card, 1 January */
  /* CHANGED 1 January: there is no swing card; the swing's own law is the one open */
  const swings=s=>s.cs===s.law&&s.row===s.law&&s.board===s.law&&s.circle===null&&s.bc===0;
  const where=[], due=[];
  for(const nm of ['Gordon','Sofia','Wren','Marcus','Abraham','Diane']){
   await person(c,nm); const s=await at(); where.push(s.due?'swing':s.cs); due.push(s.due);
   if(s.due){ok(swings(s),'B12: '+nm+' is in the swing and opens on its card, '+JSON.stringify(s)); continue;}
   ok(stands(s),'B12: '+nm+' opens on the station where they stand, list, board and Insight, '+JSON.stringify(s));
   ok(s.seen,'B12: '+nm+'\'s row is in view in the list, '+JSON.stringify(s));}
  ok(new Set(where).size>=4,'B12: and the six do not all open on one station, '+where.join());
  ok(due.some(Boolean)&&!due.every(Boolean),'B12: some of the six stand in the swing and some do not, '+due.join());
  await person(c,'Sofia');
  await press(c,'#clrail .cs-seat[data-seat="Sacral"]');
  await c.evaluate(()=>{render(); clRender(); insRefresh();}); await c.waitForTimeout(400);
  await c.evaluate(()=>setTab(TAB.ENERGY)); await c.waitForTimeout(400); await c.evaluate(()=>setTab(TAB.COMPASS)); await c.waitForTimeout(900);
  let s=await at();
  ok(s.want!==2&&s.cs===2&&s.row===2&&s.board===2,'B12: a press stays through a repaint and a return to the page, '+JSON.stringify(s));
  await press(c,'#cnclimb .cb-hit[data-circ="3"]');
  await c.evaluate(()=>{render(); clRender();}); await c.waitForTimeout(400);
  ok(await c.evaluate(()=>CONE.circle===3),'B12: a pressed circle stays through a repaint too');
  await person(c,'Marcus'); s=await at();
  ok(stands(s),'B12: switching the person resets to theirs and clears the circle, '+JSON.stringify(s));
  await person(c,'Sofia'); s=await at();
  ok(stands(s),'B12: and back again opens where they stand, not on the old press, '+JSON.stringify(s));
  await c.context().close();
  const low=await open(1280,620);
  await person(low,'Wren');
  ok(await low.evaluate(()=>{const row=document.querySelector('#clrail .cs-r.open'), r=row.getBoundingClientRect();
    const hit=document.elementFromPoint(r.left+30,r.top+10); return !!hit&&row.contains(hit);}),'B12: at 1280 by 620 the list has that row in view');
  await low.context().close();});

 /* B13. The owner, 26 December: "Limbo's expression, keep it", and a side quest is "a little offshoot, like an enclave". */
 await section('B13',async()=>{
  const c=await open(1600,900);
  const stand=async q=>{await person(c,'Ana'); await c.evaluate(q=>{setTab(TAB.ENERGY);const l0=Object.assign({},S.law);let lo=-10,hi=10;
    for(let n=0;n<26;n++){const m=(lo+hi)/2;SINAMES.forEach(l=>S.law[l]=Math.max(0,Math.min(10,l0[l]+m)));if(cqSum()<q)lo=m;else hi=m;}
    setTab(TAB.COMPASS); render();},q); await c.waitForTimeout(3600);
   return c.evaluate(()=>{const s=CBOARD.state(),L=s.limbo;return {cq:s.cq,lit:L&&L.lit,side:L&&L.side,from:L&&L.from,to:L&&L.to,pocket:L&&L.pocket,S:s.S,
    near:L&&Math.min(...s.stations.map(z=>Math.hypot(z.x-L.pocket[0],z.y-L.pocket[1])),...s.circles.map(z=>Math.hypot(z.x-L.pocket[0],z.y-L.pocket[1]))),
    off:L&&Math.min(...s.road.map(r=>Math.hypot(r[2]-L.pocket[0],r[3]-L.pocket[1]))),ats:s.stations.map(z=>z.at).join()};});};
  const mid=await stand(50), hi=await stand(75), lo=await stand(25);
  ok([[mid,50],[hi,75],[lo,25]].every(z=>Math.abs(z[0].cq-z[1])<1),'B13: the person really stands at 50, 75 and 25, '+[mid.cq,hi.cq,lo.cq].map(z=>z.toFixed(1)).join());
  ok(mid.lit&&mid.side,'B13: at 50 limbo is lit and its side quest is there, '+JSON.stringify(mid));
  ok(!hi.lit&&!lo.lit&&hi.side,'B13: at 75 and at 25 it rests, '+[hi.cq,hi.lit,lo.cq,lo.lit].join());
  ok(mid.from<mid.to&&mid.ats===hi.ats&&mid.ats===lo.ats,'B13: it is a stretch of the road and moves no station number');
  ok([mid,hi,lo].every(z=>z.near>36&&z.off>24),'B13: the pocket stands clear of every mark and off the road, '+[mid,hi,lo].map(z=>z.near.toFixed(0)+'/'+z.off.toFixed(0)).join(' '));
  await stand(50);
  /* turned over 1 January: it asserted that the press opened circle 1 */
  await press(c,'#cnclimb .cb-hit[data-cl="limbo"]'); await c.waitForTimeout(300);
  /* CHANGED 1 January, owner ruling: "What is the swing, by the way? I don't get that". The press opens the law of
     the swing at the person's level, as any other law */
  const ex=await c.evaluate(()=>({circle:CONE.circle,law:csStations()[CONE.cs].nm,want:SWINGS[csSwingOf()].law,lv:CONE.csLv,
    nm:(document.querySelector('#insight .cp-nm')||{}).textContent,presses:document.querySelectorAll('#insight [data-cta="accept"],#insight [data-cta="did"]').length}));
  ok(ex.circle===null&&ex.law===ex.want&&ex.nm===ex.want&&ex.lv===1,'B13: pressing the swing opens its law at the person\'s level, '+JSON.stringify(ex));
  ok(ex.presses===0,'B13: a worked example draws no press on it, '+ex.presses);
  /* a record of the person's own, at 50 and then at 39 */
  const own=async q=>{await c.evaluate(q=>{loadP(0); delete CURP.achieve; if(CURP.practice)delete CURP.practice.chal;
    ST_TEXT='I am terrified of being abandoned and I panic and cannot breathe.'; ST_PARSED=parseStory(ST_TEXT); stCommit();
    const at=v=>{SINAMES.forEach(l=>{S.law[l]=v;CURP.laws[l]=v;});return cqSum();};
    let lo=0,hi=10; for(let n=0;n<30;n++){const m=(lo+hi)/2; at(m); if(compute().CQ<q)lo=m; else hi=m;}
    at((lo+hi)/2); pSave(); setTab(TAB.COMPASS); render();},q); await c.waitForTimeout(900);
   await press(c,'#cnclimb .cb-hit[data-cl="limbo"]');
   return c.evaluate(()=>({cq:compute().CQ,id:'ch:st:'+csStations()[CONE.cs].k,yes:!!document.querySelector('#insight [data-cta="accept"]')}));};
  const read=id=>c.evaluate(id=>{const st=csStations()[CONE.cs];
    return {st:(achEnrolOf(CURP,id)||{}).st||null,open:st.open,on:st.on,
     did:!!document.querySelector('#insight [data-cta="did"]'),n:document.querySelectorAll('#insight .ctc-pips i').length,
     days:(chalRows(CURP).find(r=>r.id===id)||{did:[]}).did.length};},id);
  const u=await own(39);
  const ur=await read(u.id);
  ok(u.cq<40&&(ur.open?u.yes:!u.yes)&&ur.st===null,'B13: at 39 the swing is not offered early and nothing is saved, '+JSON.stringify([u,ur]));
  const o=await own(50);
  ok(Math.abs(o.cq-50)<1&&o.yes,'B13: at 50 it offers Accept challenge, '+JSON.stringify(o));
  await press(c,'#insight [data-cta="accept"]'); await press(c,'#insight [data-cta="sched"]');
  let r=await read(o.id);
  ok(r.st==='on'&&r.did&&r.n===13,'B13: accepted, with Done today and 13 days, '+JSON.stringify(r));
  ok(!r.open&&r.on,'B13: it does not open the stop on the road, which shows as taken on, '+JSON.stringify(r));
  await press(c,'#insight [data-cta="did"]'); r=await read(o.id);
  ok(r.days===1&&r.did,'B13: Done today marks the day once, '+JSON.stringify(r));
  await press(c,'#cnclimb .cb-hit[data-cl="side"]'); await c.waitForTimeout(900);
  /* CHANGED 2 January, owner: the press stays on the Compass and the quest opens in the right panel */
  ok(await c.evaluate(()=>S.tab===TABREAL(TAB.COMPASS)&&!!document.querySelector('#insight .cp-q')),'B13: pressing the pocket opens the quest in the right panel, '+await c.evaluate(()=>S.tab));
  await c.context().close();});

 ok(errs.length===0,'B9: no page or console error, '+errs.slice(0,3).join(' | '));
 await b.close();
 console.log('\n===== compassboard: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
