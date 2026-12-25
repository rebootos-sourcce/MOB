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
  ok(d.margin>=115*d.scale-1,'B1: the frame keeps its 115 margin, scaled with the panel, '+d.margin+' at '+d.scale);
  ok(d.circ==='9,8,7,6,5,4,3,2,1'&&d.inner,'B2: nine circles along the road, 9 to 1, before the stations, '+d.circ);
  ok(d.ns===21&&d.order&&d.names===d.want,'B2: 21 stations along the road in opening order, '+d.names);
  ok(d.hits==='9,21','B2: a button over each of the nine and the 21, '+d.hits);});

 await section('B3',async()=>{
  const read=async nm=>{await person(p,nm); return p.evaluate(()=>{const s=CBOARD.state();return {dq:s.dq,bend:s.bend,frame:CBOARD.layer('frame'),road:CBOARD.layer('road')};});};
  const rosa=await read('Rosa'), bent=await read('Derek');
  ok(rosa.frame.length>2000&&rosa.frame===bent.frame,'B3: the frame and its gate are the same pixels for a true person and a bent one');
  ok(bent.dq>5&&rosa.road!==bent.road,'B3: and their roads differ, DQ '+rosa.dq+' and '+bent.dq);
  const t=await p.evaluate(async()=>{loadP(PEOPLE.findIndex(x=>x.nm==='Rosa')); setTab(TAB.COMPASS); render(); await new Promise(r=>setTimeout(r,1800)); const s=CBOARD.state(); CBOARD.layer('road'); return {dq:s.dq,bend:CBOARD.state().bend};});
  ok(t.bend<0.05,'B3: Rosa\'s road is true, '+JSON.stringify(t));});

 await section('B4',async()=>{
  await person(p,'Sofia');
  const now=()=>p.evaluate(()=>({cs:CONE.cs,circle:CONE.circle,board:CBOARD.state().selected,bc:CBOARD.state().circle,
    row:[...document.querySelectorAll('#clrail .cs-r.open')].map(e=>e.getAttribute('data-cs')).join(),
    nm:(document.querySelector('#insight .cp-nm')||{}).textContent,want:csStations()[CONE.cs].nm,
    ey:(document.querySelector('#insight .cp-ey')||{}).textContent}));
  await press(p,'#cnclimb .cb-hit[data-cs="4"]'); let s=await now();
  ok(s.cs===4&&s.row==='4'&&s.nm===s.want&&s.board===4,'B4: a station pressed on the board is selected in the list and the panel, '+JSON.stringify(s));
  await press(p,'#clrail .cs-r[data-cs="11"] .cs-h'); s=await now();
  ok(s.cs===11&&s.board===11&&s.nm===s.want,'B4: and a row pressed in the list is selected on the board and the panel, '+JSON.stringify(s));
  await press(p,'#cnclimb .cb-hit[data-circ="6"]'); s=await now();
  const c6=await p.evaluate(()=>{const c=CIRCLES.find(x=>x.c===6);return c.sin||c.nm;});
  ok(s.circle===6&&s.bc===6&&/^Circle 6(\D|$)/.test(s.ey)&&s.nm===c6,'B4: a circle pressed is selected, the panel says it, '+JSON.stringify(s));
  const open=await p.$('#insight [data-st]');
  ok(!!open,'B4: a circle with a tied station offers to open it');
  const i=+(await open.getAttribute('data-st')); await press(p,'#insight [data-st="'+i+'"]'); s=await now();
  ok(s.cs===i&&s.circle===null&&s.nm===s.want,'B4: and Open goes to that station, '+JSON.stringify(s));
  await press(p,'#cnclimb .cb-hit[data-circ="3"]');
  ok(await p.evaluate(()=>/No station is tied to this circle yet/.test(document.getElementById('insight').innerText)),'B4: circle 3 says it has no station yet');});

 await section('B5',async()=>{
  await person(p,'Derek');
  const tag=()=>p.evaluate(async()=>{
   const held=csHeld(), T=csStations();
   const i=T.findIndex(s=>{const q=csPole(s);return q&&csTies(q.dn).some(n=>n===9);});
   csSelect(i); await new Promise(r=>setTimeout(r,300));
   const row=document.querySelector('#clrail .cs-r.open'), d=row.querySelector('.tg-dn'), u=row.querySelector('.tg-up');
   return {i:i,pair:!!u&&!!d&&!!row.querySelector('.tg-pin')&&document.querySelectorAll('#clrail .tg').length===1,
    held:!!held[9],red:d.classList.contains('held'),bd:(d.querySelector('.tg-bd')||{}).textContent||'',
    col:getComputedStyle(d.querySelector('.tg-n')).borderTopColor,
    board:CBOARD.state().circles.filter(c=>c.held).length};});
  let t=await tag();
  ok(t.pair,'B5: the unfurled row carries the two marks joined by the pin, and only it');
  ok(t.held&&t.red&&/9/.test(t.bd)&&t.col==='rgb(168, 65, 60)'&&t.board>0,'B5: a person who holds circle 9 reads its opposite red with the number, and the board has held circles, '+JSON.stringify(t));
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
    head:q('.cp-h>span').textContent,levels:document.querySelectorAll('#insight .cp-lv').length,
    red:getComputedStyle(q('.cp-red')).backgroundColor,grn:getComputedStyle(q('.cp-grn')).backgroundColor,
    seal:[...document.querySelectorAll('#insight .cp-seal .cp-b')].map(e=>e.textContent).join(),laws:[...document.querySelectorAll('#insight .cp-laws li')].map(e=>e.textContent).join(),wantLaws:compassLawsOf(k).join(),
    rit:document.querySelectorAll('#insight .cp-rit').length,wantRit:R.rituals.length,
    prac:document.querySelectorAll('#insight .cp-it').length,wantPrac:csRituals(csStations()[0]).length,
    note:(q('.cp-note')||{}).textContent||'',presses:document.querySelectorAll('#insight [data-clen],#insight [data-cldo],#insight [data-clrc]').length,
    scroll:getComputedStyle(q('.cp-sc')).overflowY, over:document.getElementById('rpanel').getBoundingClientRect().bottom<=innerHeight};});
  ok(d.pages==='The station,What it is,Why this challenge,The challenge'&&d.head==='Challenge','B6: the summary\'s four pages, then Challenge, '+d.pages);
  ok(d.levels===3,'B6: Level 1, 2 and 3, '+d.levels);
  ok(await p.evaluate(()=>!/\b\d+\s*(?:of|out of)\s*\d+\b/i.test(document.getElementById('insight').innerText)),'B6: no count against a total is printed in the panel');
  ok(d.red==='rgb(244, 215, 212)'&&d.grn==='rgb(211, 235, 222)','B6: the Release card is red and the Take on card green, '+d.red+' '+d.grn);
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
    acts:[...document.querySelectorAll('#insight .cp-lv .cp-b')].map(e=>e.textContent).join()};},k);
  let s=await st();
  ok(s.st===null&&s.acts==='Take it on','B7: nothing is taken on until it is pressed, '+s.acts);
  await press(p,'#insight [data-clen="enrol"]'); s=await st();
  ok(s.st==='on'&&s.n.chalEnrolSave===1&&s.acts==='Mark today done,Pause,Complete','B7: Take it on writes through chalEnrolSave, then mark, pause and complete, '+JSON.stringify(s));
  await press(p,'#insight [data-cldo]'); s=await st();
  ok(s.days===1&&s.n.ritChalMark===1&&s.acts.indexOf('Done today')===0,'B7: Mark today done writes the day through ritChalMark, '+JSON.stringify(s));
  await press(p,'#insight [data-clen="pause"]'); s=await st();
  ok(s.st==='paused'&&s.n.chalEnrolSave===2&&s.acts==='Resume,Complete'&&s.days===1,'B7: Pause keeps the day and offers Resume and Complete, '+JSON.stringify(s));
  await press(p,'#insight [data-clen="resume"]'); s=await st();
  ok(s.st==='on'&&s.n.chalEnrolSave===3,'B7: Resume, '+JSON.stringify(s));
  await press(p,'#insight [data-clen="complete"]'); s=await st();
  ok(s.st==='done'&&s.n.chalEnrolSave===4&&s.acts==='Take it on','B7: Complete, and it can be taken on again, '+JSON.stringify(s));
  await press(p,'#insight [data-clmk$=":rel"]'); s=await st();
  ok(s.n.clSeal===1&&s.marks.indexOf('seal:'+k+':rel')>=0,'B7: a seal part is marked through clSeal, '+JSON.stringify(s.marks));
  const before=s.plans;
  await press(p,'#insight .cp-rit [data-clrc]'); s=await st();
  ok(s.n.ritRecipeAdd===1&&s.plans===before+1&&await p.evaluate(()=>!!document.querySelector('#insight .cp-rit [data-clgo]')),'B7: Add to ritual puts it on the week through ritRecipeAdd and then says On your ritual, '+JSON.stringify(s));
  await p.evaluate(async k=>{const t=ritToday0(), did=[]; for(let i=70;i>0;i--)did.push(t-i); CURP.practice.chal=[{id:'ch:st:'+k,did:did}];
   const list=ritPlans(); if(CURP.practice.plans)CURP.practice.plans=[]; else if(CURP.rituals)list.length=0; pSave(); render(); await new Promise(r=>setTimeout(r,500));},k);
  s=await st();
  ok(/Keep it going|On your ritual/.test(s.acts),'B7: after the last level the top card offers Keep it going, '+s.acts);
  const kg=await p.$('#insight .cp-lv [data-clrc]');
  if(kg){await kg.click(); await p.waitForTimeout(500); const z=await st(); ok(z.n.ritRecipeAdd===2,'B7: Keep it going adds through ritRecipeAdd, '+JSON.stringify(z.n));}
  else ok(await p.evaluate(()=>!!document.querySelector('#insight .cp-lv [data-clgo]')),'B7: or says it is on the ritual already');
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

 ok(errs.length===0,'B9: no page or console error, '+errs.slice(0,3).join(' | '));
 await b.close();
 console.log('\n===== compassboard: '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
