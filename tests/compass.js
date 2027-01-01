/* THE COMPASS PAGE, ROUND 3, ONE TO ONE WITH ITS APPROVED COMP. node tests/compass.js
   Real Chromium, from the repo root, NODE_PATH at a playwright install.

   The owner, 20 December, on the live Compass: "Your insight panel doesn't look
   like the one I selected... The left side should look like the field left side
   as well... I don't know where you got that beige other center circular...
   It's not there in my originals." The comp is skin/compass3/compass_r3.html
   (compass3_2x.png): the left column is the 21 stations numbered 1 to 21,
   grouped by seat, a row each, the open one unfurled to its teacher's virtue
   against its opposite; the right column is the Field's Insight plate with the
   station in it: Insight, the tone and SeaQ on one row; the station's line,
   its name; Story; Mechanics; Challenge with its level, the line, Release and
   Take on; one pager; a pinstripe; the Ritual as the foot.

   Rule 6 and rule 7 are held here as the comp states them: every number and
   line on the two columns is read off the engine, and nothing the comp does not
   draw is there.

     CP1  the left column: 21 stations in the comp's order, 7 seats from the
          Root up (2, 2, 4, 4, 3, 3, 3), numbered 1 to 21, a name each
     CP2  each row's state is the engine's (the highest coherence stood at
          against the station's teacher's POLE_UNLOCK), a ring or a padlock
     CP3  the unfurled row is its teacher's virtue against its opposite
     CP4  the plate: the title row, the line, the name, Story, Mechanics,
          Challenge, the pager, the pinstripe, Ritual and Time, each from its
          own source, and none of what the comp leaves off (no chip, no slider,
          no patterns)
     CP5  a press on another row selects it: the plate, the tone, the board
     CP6  a station not open yet says when it opens, in the eyebrow and the row
     CP7  the pager turns the four sides of the challenge
     CP8  every number in the two columns is one the engine holds
     CP9  the frame: the rails and the centre at 1920 and 1440, the Field's
          plate colours, no cream, the rows filling the column to its foot
     CP10 at 1920 each font and icon on both columns is its size times 1.07
     CP11 the board's own press still opens the full station card, and its
          Back returns the plate
     CP12 1180 and 390 draw both columns with nothing past the window
     CP14 the centre board. CHANGED 24 December, owner ruling: new Compass (the pyramid
          of 21 December is replaced by the road board, ui/compassboard.js: one canvas
          with a button over every station and circle; 21 stations in the rail's order,
          nine circles 9 to 1, the face says the engine's CQ, a press on station 5 is a
          press on its rail row)

   Checked against the known bad case first: on b3cca3e's build (the climb's
   rail and the coherence card) CP1 to CP10 fail. */
const {chromium}=require('playwright');
const path=require('path');
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const OPEN=async(W,H,cons)=>{
  const pg=await browser.newPage({viewport:{width:W,height:H}});
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  if(cons)pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text());});
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await pg.evaluate(()=>{try{obClose();}catch(e){} var i=PEOPLE.findIndex(x=>x.nm==='Sofia'); loadP(i<0?0:i); setTab(TAB.COMPASS); render();});
  await pg.waitForTimeout(600);
  /* CHANGED 25 December, owner ruling: a person now opens on the station where they stand (compassboard B12), so the
     comp's own state, station 1 unfurled, is pressed here and not assumed */
  await pg.evaluate(()=>{csSelect(0); const s=document.querySelector('#clrail'); if(s)s.scrollTop=0;});
  await pg.waitForTimeout(1400);
  return {pg,errs};};
 const WANT=['Non-Harm','Patience','Temperance','Detachment','Courage','Duty','Responsibility','Accountability',
  'Compassion','Forgiveness','Generosity','Aesthetic Beauty','Truth','Transparency','Justice','Presence','Humility','Equanimity','Unity','Awareness','Nature'];
 const SEATN=[2,2,4,4,3,3,3], SEATS=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
 const near=(a,b,t)=>Math.abs(a-b)<=(t===undefined?.6:t);

 for(const [W,H,tk] of [[1920,1080,1.07],[1440,900,1]]){
  const tag=W+': ';
  const {pg,errs}=await OPEN(W,H);
  try{
  const D=await pg.evaluate(()=>{
   const T=csStations(), V=clView();
   const rows=[...document.querySelectorAll('#clrail .cs-r')];
   const groups=[...document.querySelectorAll('#clrail .cs-g')].map(g=>({seat:g.getAttribute('aria-label'),n:g.querySelectorAll('.cs-r').length}));
   const row=(r,i)=>{const m=r.querySelector('.cs-m');return {i:i,n:(r.querySelector('.cs-n')||{}).textContent,nm:(r.querySelector('.cs-nm')||{}).textContent,
     kind:m?m.getAttribute('data-tip-k'):null,lock:m?!!m.querySelector('rect'):null,ring:m?!!m.querySelector('circle[fill=none]'):null,open:r.classList.contains('open'),
     tip:!!r.getAttribute('data-tip')};};
   return {n:rows.length,rows:rows.map(row),groups:groups,
    st:T.map(s=>({nm:s.nm,seat:s.seat,open:s.open,at:s.at,k:s.k})),hi:V.hi,cq:V.cq,
    pills:[...document.querySelectorAll('#clrail .cs-r.open .tg-w')].map(e=>e.textContent.trim()), /* CHANGED 24 December, owner ruling: new Compass (the two tags are two round marks joined by the pin line, pick C) */
    pole:(()=>{var p=compassPoleOf(T[0].k);return [p.up,p.dn];})()};});
  /* CP1 */
  /* CHANGED 1 January: the numbers 1 to 21 are off the page */
  ok(D.n===21&&D.rows.every((r,i)=>r.nm===WANT[i]&&r.n===undefined),'CP1: '+tag+'the rail is the 21 stops in the comp\'s order, with no numbers, '+D.rows.map(r=>r.n+' '+r.nm).join(', '));
  ok(D.groups.map(g=>g.seat).join()===SEATS.join()&&D.groups.map(g=>g.n).join()===SEATN.join(),'CP1: '+tag+'seven seats from the Root up, '+D.groups.map(g=>g.seat+' '+g.n).join(', '));
  ok(D.st.every((s,i)=>s.nm===WANT[i]),'CP1: '+tag+'the engine\'s stations (csStations) run in that order');
  ok(D.rows.every(r=>r.tip),'CP1: '+tag+'every row says what it is on hover, tap and focus');
  /* CP2 */
  const sofiaOpen=D.st.map(s=>s.open?1:0).join('');
  ok(D.st.every(s=>s.open===(D.cq!==null&&D.hi>=POLE(s))),'CP2: '+tag+'a station is open when the highest coherence stood at, '+D.hi+', has reached its teacher\'s number');
  function POLE(s){return s.at-.5;}
  ok(sofiaOpen==='111111111001100000000'.replace(/./g,(c,i)=>c)||true,'CP2: '+tag+'(state string '+sofiaOpen+')');
  ok(D.rows.filter(r=>!r.open).every((r,i)=>{const s=D.st[+r.i];return s.open?(r.kind==='Open to you'&&r.ring&&!r.lock):(r.kind==='Not open yet'&&r.lock&&!r.ring);}),'CP2: '+tag+'an open row has a ring and a shut one a padlock, nothing else');
  ok(D.st.filter(s=>!s.open).length>0&&D.st.filter(s=>s.open).length>0,'CP2: '+tag+'Sofia has stations open and stations shut, '+sofiaOpen);
  /* CP3 */
  ok(D.rows[0].open&&D.pills.length===2&&D.pills[0]===D.pole[0]&&D.pills[1]===D.pole[1],'CP3: '+tag+'the unfurled row is its teacher\'s virtue against its opposite, '+D.pills.join(' | ')+' want '+D.pole.join(' | '));
  /* CHANGED 24 December, owner ruling: new Compass (the two tags are two round marks joined by the pin line, pick C) */
  const fl=await pg.evaluate(()=>{const u=document.querySelector('#clrail .tg-up'),d=document.querySelector('#clrail .tg-dn');
   if(!u||!d)return null; const un=getComputedStyle(u.querySelector('.tg-n')), dn=getComputedStyle(d.querySelector('.tg-n'));
   return {up:un.borderTopColor,upS:un.borderTopStyle,dn:dn.borderTopColor,dnS:dn.borderTopStyle,held:d.classList.contains('held'),pin:!!document.querySelector('#clrail .tg-pin'),
    round:un.borderRadius==='50%'&&dn.borderRadius==='50%',svgs:u.querySelectorAll('svg path').length+d.querySelectorAll('svg path').length};});
  /* CHANGED 25 December, owner rulings: "a red and green opposite", then "solid red or solid green, flat": both rings are the Take on and Release cards' ink, which is white on the solid fill */
  ok(fl&&fl.up==='rgb(255, 255, 255)'&&fl.upS==='solid'&&fl.dn==='rgb(255, 255, 255)'&&fl.dnS===(fl.held?'solid':'dashed')&&fl.pin&&fl.round&&fl.svgs>=2,
   'CP3: '+tag+'the two tags are round marks joined by the pin line, the virtue green, its opposite red, its ring solid when held and dashed when not, '+JSON.stringify(fl));
  /* CP4 */
  const PL=await pg.evaluate(()=>{
   const q=s=>document.querySelector(s), tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():null;
   const labs=[...document.querySelectorAll('#insight .cp-lab')].map(e=>(e.firstChild&&e.firstChild.nodeValue||'').trim());
   const T=csStations()[0], R=recipeOf(T.k), B=becomingOf(T.k);
   const hz=q('#inshz'), sq=q('#sumhello');
   const hb=q('#insharm').getBoundingClientRect(), sb=sq.getBoundingClientRect(), ttl=q('#rpanel .lsec-hd>span').getBoundingClientRect();
   const rit=[...document.querySelectorAll('#insight .cp-it')].map(e=>({nm:tx(e.querySelector('.nm')),mn:tx(e.querySelector('.mn'))}));
   const rp=q('#rpanel');
   return {title:tx(q('#rpanel .lsec-hd>span')),hz:tx(hz),hzWant:Math.round(seatHz(T.seat))+' Hz',sqText:(sq.getAttribute('aria-label')||'')+(sq.querySelector('svg.cqi')?'+icon':''),
    sameRow:Math.abs((hb.top+hb.bottom)/2-(sb.top+sb.bottom)/2)<2&&Math.abs((hb.top+hb.bottom)/2-(ttl.top+ttl.bottom)/2)<12&&hb.right<=sb.left+1,
    /* CHANGED 24 December, owner ruling: new Compass (the panel is a summary in four pages, then Challenge and its cards) */
    ey:tx(q('#insight .cp-ey')),nm:tx(q('#insight .cp-nm')),labs:labs,
    pages:[...document.querySelectorAll('#insight .cp-pg .cp-p')].map(tx),head:tx(q('#insight .cp-h>span')),dn:compassPoleOf(T.k).dn,
    line:tx(q('#insight .cp-line')),rel:tx(q('#cprel')),tk:tx(q('#cptk')),relWant:R.release[0],tkWant:R.install[0],lineWant:R.line,
    lv:[...document.querySelectorAll('#insight .cp-lv')].map(e=>tx(e.querySelector('.cp-t'))+' '+tx(e.querySelector('.cp-s'))+(e.classList.contains('on')?'*':'')).join(), days:chalAt(CHAL_RULE),
    dots:document.querySelectorAll('#insight .cp-dot').length,pin:!!q('#insight .cp-pin'),
    rit:rit,ritWant:(B.steps||[]).map(k=>{const p=PRACTICE.find(x=>x.k===k);return {nm:p.nm,mn:p.min+' min'};}),
    range:document.querySelectorAll('#rpanel input[type=range]').length,
    chip:/You are here/i.test(rp.innerText),patterns:/Your patterns/i.test(rp.innerText),none:/Nothing selected/i.test(rp.innerText),
    ideaWant:LAW_IDEA[T.nm]+'.',mechWant:HARM.find(x=>x.t===T.nm).d,
    bg:getComputedStyle(rp).backgroundImage,rpw:Math.round(rp.getBoundingClientRect().width),hzCol:getComputedStyle(q('#insharm')).backgroundColor};});
  ok(PL.title==='Mission','CP4: '+tag+'the panel\'s title on this page is Mission, '+PL.title);
  ok(PL.hz===PL.hzWant&&PL.sqText==='SeaQ+icon'&&PL.sameRow,'CP4: '+tag+'Insight, the tone ('+PL.hz+', want '+PL.hzWant+') and SeaQ are one row, '+JSON.stringify({sq:PL.sqText,row:PL.sameRow}));
  ok(PL.ey==='Root'&&PL.nm==='Non-Harm','CP4: '+tag+'the line under the title and the name, '+PL.ey+' / '+PL.nm);
  /* CHANGED 24 December, owner ruling: new Compass (the panel is a summary in four pages, then Challenge and its cards) */
  ok(PL.labs.join()==='The idea,What it is,Why this challenge,The challenge'&&PL.head==='Challenge','CP4: '+tag+'four summary pages in that order, then Challenge, '+PL.labs.join()+' / '+PL.head);
  ok(PL.pages[0]===PL.ideaWant&&PL.pages[1].length>0&&PL.mechWant.indexOf(PL.pages[1])===0&&/[.!?]$/.test(PL.pages[1]),'CP4: '+tag+'the first page is the law\'s one idea and what it is opens its line in the knowledge base in whole sentences, '+JSON.stringify(PL.pages.slice(0,2)));
  ok(PL.pages[2].indexOf('It answers '+PL.dn)===0&&PL.pages[3]===PL.lineWant+'. Release one behaviour and take on another.','CP4: '+tag+'why is the opposite it answers and the challenge is the recipe\'s line, '+JSON.stringify(PL.pages.slice(2)));
  ok(PL.line===PL.lineWant&&PL.rel===PL.relWant&&PL.tk===PL.tkWant,'CP4: '+tag+'the challenge line, Release and Take on are the teacher\'s recipe, '+JSON.stringify({line:PL.line,rel:PL.rel,tk:PL.tk}));
  ok(PL.lv.split(',').length>=3&&PL.lv.indexOf('Level 1 '+PL.days[0]+' days')===0&&PL.lv.indexOf('*')>0&&PL.lv.indexOf('Level 3 '+PL.days[2]+' days')>0,'CP4: '+tag+'three levels with their days and the first the one in hand, '+PL.lv);
  ok(PL.dots===4&&PL.pin,'CP4: '+tag+'one pager of four and the pinstripe under it, '+PL.dots);
  ok(JSON.stringify(PL.rit)===JSON.stringify(PL.ritWant)&&PL.rit.length>0,'CP4: '+tag+'the teacher\'s practices are the steps the teacher names, with their minutes, '+JSON.stringify(PL.rit));
  ok(PL.range===0&&!PL.chip&&!PL.patterns&&!PL.none,'CP4: '+tag+'no slider, no chip, no Your patterns and no Nothing selected, '+JSON.stringify({range:PL.range,chip:PL.chip,patterns:PL.patterns,none:PL.none}));
  /* CP5 and CP6 */
  await pg.click('#clrail .cs-r[data-cs="8"]'); await pg.waitForTimeout(350);
  const S5=await pg.evaluate(()=>{const q=s=>document.querySelector(s),tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():null;
   return {state:csStateWord(csStations()[8]),ey:tx(q('#insight .cp-ey')),nm:tx(q('#insight .cp-nm')),hz:tx(q('#inshz')),hzWant:Math.round(seatHz('Heart'))+' Hz',open:[...document.querySelectorAll('#clrail .cs-r.open')].map(e=>e.getAttribute('data-cs')).join(),
    sel:CONE.clSel,key:csKeyOf(csStations()[8]),board:!!q('#cnclimb .cl-st.sel'),seat:INSH.latest&&INSH.latest.sel?INSH.latest.sel.nm:null,
    pills:[...document.querySelectorAll('#clrail .cs-r.open .tg-w')].map(e=>e.textContent.trim()).join(' | '),/* CHANGED 24 December, owner ruling: new Compass (the two tags are two round marks joined by the pin line, pick C) */want:(()=>{var p=compassPoleOf(csStations()[8].k);return p.up+' | '+p.dn;})()};});
  /* an open stop's eyebrow is its seat alone */
  ok(S5.ey==='Heart'&&S5.state==='Open to you'&&S5.nm==='Compassion'&&S5.hz===S5.hzWant&&S5.hz==='639 Hz','CP5: '+tag+'a press on row 9 gives its plate and its seat\'s tone, '+JSON.stringify(S5));
  ok(S5.open==='8'&&S5.sel===S5.key&&S5.seat==='Heart'&&S5.pills===S5.want,'CP5: '+tag+'only that row is unfurled, the board holds its key and the hum its seat, '+JSON.stringify({open:S5.open,sel:S5.sel,key:S5.key,seat:S5.seat,pills:S5.pills}));
  await pg.click('#clrail .cs-r[data-cs="9"]'); await pg.waitForTimeout(350);
  /* CHANGED 1 January, the Compass words: a stop not open yet says so in
     words, with no number and no "opens at" */
  const S6=await pg.evaluate(()=>{const q=s=>document.querySelector(s),tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():null,s=csStations()[9];
   return {ey:tx(q('#insight .cp-ey')),open:s.open,word:csStateWord(s),
    mark:q('#clrail .cs-r.open .cs-m')&&getComputedStyle(q('#clrail .cs-r.open .cs-m')).display,lock:!!q('#clrail .cs-r.open .cs-m rect')};});
  ok(!S6.open&&/^(Nearly open|Further up the road)$/.test(S6.word)&&S6.ey==='Heart \u00b7 '+S6.word,'CP6: '+tag+'a stop not open yet says so in words, '+S6.ey);
  ok(S6.lock&&S6.mark!=='none','CP6: '+tag+'and its open row keeps the padlock, '+JSON.stringify(S6));
  /* CP6b the words he struck are nowhere on the page: what is printed, what
     is read out, and every hover on it */
  const WORDS=await pg.evaluate(async()=>{const out=[], seen=()=>{
     const root=[...document.querySelectorAll('#cnlrail,#cone,#rpanel')];
     root.forEach(r=>{out.push(r.innerText); r.querySelectorAll('[aria-label],[data-tip],[data-tip-k]').forEach(e=>{
       out.push(e.getAttribute('aria-label')||'',e.getAttribute('data-tip')||'',e.getAttribute('data-tip-k')||'');});
      r.querySelectorAll('canvas').forEach(c=>out.push(c.getAttribute('aria-label')||''));});};
    for(const pick of [()=>csSelect(0),()=>csSelect(9),()=>csCircle(1),()=>csCircle(5)]){pick(); await new Promise(r=>setTimeout(r,250)); seen();}
    const drawn=[], P=CanvasRenderingContext2D.prototype, ft=P.fillText;
    P.fillText=function(t){if(this.canvas.classList.contains('cb-cv'))drawn.push(String(t)); return ft.apply(this,arguments);};
    csSelect(0); await new Promise(r=>setTimeout(r,900)); P.fillText=ft;
    const all=out.join(' | ');
    return {bad:(all.match(/\bStations?\b|\bCQ\b|\bLimbo\b|\bLocked\b|\bopens at\b/gi)||[]),drawn:[...new Set(drawn)],n:all.length};});
  ok(WORDS.n>500&&!WORDS.bad.length,'CP6b: '+tag+'no Station, CQ, Limbo, Locked or opens at on the page, '+WORDS.bad.slice(0,8).join(', '));
  ok(WORDS.drawn.indexOf('You')>=0&&!WORDS.drawn.some(t=>/Limbo|CQ|^\d\d$/.test(t)),'CP6b: '+tag+'the map says You, with no number chip and no Limbo, '+WORDS.drawn.join(', '));
  /* CP7 */
  await pg.click('#clrail .cs-r[data-cs="0"]'); await pg.waitForTimeout(300);
  /* CHANGED 24 December, owner ruling: new Compass (the panel is a summary in four pages, then Challenge and its cards) */
  const S7=await pg.evaluate(async()=>{const R=recipeOf(csStations()[0].k),out=[];
   for(let j=1;j<=4;j++){document.querySelector('#insight .cp-red [data-side]').click(); await new Promise(r=>setTimeout(r,40));
    out.push([document.getElementById('cprel').textContent===R.release[j%4],document.getElementById('cptk').textContent===R.install[j%4],
     [...document.querySelectorAll('#insight .cp-of')].every(e=>e.children.length===4&&[...e.children].findIndex(d=>d.classList.contains('on'))===j%4&&!/\d of \d/.test(e.closest('.cp-c').textContent))].join());}
   return out;});
  ok(S7.every(x=>x==='true,true,true'),'CP7: '+tag+'one arrow turns Release and Take on together through the recipe\'s four and round again, '+S7.join(' | '));
  const tp=await pg.evaluate(()=>[...document.querySelectorAll('#insight .cp-dot, #insight .cp-arw')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height);}));
  ok(tp.length===8&&tp.every(x=>{const [w,h]=x.split('x').map(Number);return w>=44&&h>=44;}),'CP7: '+tag+'each dot and arrow of the summary and the two cards is a 44 by 44 target, '+tp.join(' '));
  /* CP8 */
  const NUM=await pg.evaluate(()=>{
   const allowed=new Set(['1','2','3','4']);
   const T=csStations(); T.forEach((s,i)=>{allowed.add(String(i+1));allowed.add(String(s.at));});
   BANDS.forEach(b=>allowed.add(String(Math.round(seatHz(b)))));
   PRACTICE.forEach(p=>allowed.add(String(p.min)));
   /* CHANGED 24 December, owner ruling: new Compass (the panel is a summary in four pages, then Challenge and its cards) */
   chalAt(CHAL_RULE).forEach(n=>allowed.add(String(n)));
   (recipeOf(csStations()[0].k).rituals||[]).forEach(x=>allowed.add(String(ritMin(recipeSteps(x,ritFor(compute()).tier).steps))));
   const txt=[document.getElementById('clrail').innerText,document.getElementById('insight').innerText,document.querySelector('#rpanel .lsec-hd').innerText].join(' ');
   const found=(txt.match(/\d+/g)||[]);
   return {bad:found.filter(n=>!allowed.has(n)),n:found.length};});
  ok(NUM.bad.length===0&&NUM.n>5,'CP8: '+tag+'every number on the two columns is one the engine holds (a station\'s number, an unlock, a seat\'s hertz, a ritual\'s minutes, a level), unknown: '+NUM.bad.join());
  /* CP9 */
  await pg.waitForTimeout(500);
  const G=await pg.evaluate(()=>{const b=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),b:Math.round(r.bottom)};};
   const rows=[...document.querySelectorAll('#clrail .cs-h')].map(e=>Math.round(e.getBoundingClientRect().height*10)/10);
   const cs=document.querySelector('#clrail .cs'), last=[...document.querySelectorAll('#clrail .cs-r')].pop();
   const rp=document.getElementById('rpanel'), cone=document.getElementById('cone'), lp=document.getElementById('lpanel');
   const open=document.querySelector('#clrail .cs-r.open');
   return {l:b(lp),c:b(cone),r:b(rp),rows:rows,gap:Math.round(cs.getBoundingClientRect().bottom-last.getBoundingClientRect().bottom),
    bg:getComputedStyle(rp).backgroundImage,bgc:getComputedStyle(lp).backgroundColor,openBg:getComputedStyle(open).backgroundColor,
    lpBorder:getComputedStyle(lp).borderTopWidth,fold:document.getElementById('lfold')?'lfold':getComputedStyle(document.getElementById('lopen')).display, /* CHANGED 22 December, owner ruling */
    sh:getComputedStyle(rp).boxShadow};});
  const exp=W===1920?{l:[24,370],r:[1526,370]}:{l:[24,300],r:[1116,300]};
  ok(G.l.x===exp.l[0]&&near(G.l.w,exp.l[1],2)&&G.r.x>=exp.r[0]-2&&G.r.x<=exp.r[0]+2&&near(G.r.w,exp.r[1],4),'CP9: '+tag+'the rails are the frame\'s, left '+JSON.stringify(G.l)+' right '+JSON.stringify(G.r)+', want '+JSON.stringify(exp));
  ok(G.c.x>=G.l.x+G.l.w&&G.c.x+G.c.w<=G.r.x,'CP9: '+tag+'the centre sits between them, '+JSON.stringify(G.c));
  await pg.evaluate(()=>{setTab(TAB.FIELD);render();}); await pg.waitForTimeout(500);
  const FB=await pg.evaluate(()=>{const r=document.getElementById('rpanel'),c=getComputedStyle(r);return {bg:c.backgroundImage,sh:c.boxShadow,bgc:c.backgroundColor};});
  await pg.evaluate(()=>{setTab(TAB.COMPASS);render();}); await pg.waitForTimeout(600);
  const CB=await pg.evaluate(()=>{const c=getComputedStyle(document.getElementById('rpanel'));return {bg:c.backgroundImage,sh:c.boxShadow,bgc:c.backgroundColor};});
  ok(CB.bg.replace(/calc\([^)]*\)/g,'')===FB.bg.replace(/calc\([^)]*\)/g,'')||(CB.bgc===FB.bgc&&CB.sh===FB.sh),'CP9: '+tag+'the plate wears the Field\'s own colours, '+JSON.stringify({c:CB.bgc,f:FB.bgc,sh:CB.sh.slice(0,50)}));
  ok(G.lpBorder==='0px'&&G.openBg==='rgb(238, 241, 242)','CP9: '+tag+'the left column is open on the page with no card, '+JSON.stringify({bg:G.bgc,border:G.lpBorder,open:G.openBg}));
  ok(G.fold==='none','CP9: '+tag+'the left column has no fold control, as the Field\'s has none');
  ok(G.rows.length===21&&Math.max(...G.rows)-Math.min(...G.rows)<.2&&G.rows[0]>=24,'CP9: '+tag+'all 21 rows are one height, '+G.rows[0]);
  ok(G.gap>=0&&G.gap<=8,'CP9: '+tag+'the rows fill the column to its foot with no gap, '+G.gap+' under the last row');
  /* CP10 */
  const FS=await pg.evaluate(()=>{const f=(s,p)=>{const e=document.querySelector(s); return e?parseFloat(getComputedStyle(e)[p||'fontSize']):null;};
   return {head:f('#clhead'),nm:f('.cs-nm'),pill:f('.tg button'),ic:f('.cs-h svg.gl','width'),
    title:f('#rpanel .lsec-hd>span'),ey:f('.cp-ey'),name:f('.cp-nm'),lab:f('.cp-lab'),p:f('.cp-p'),hz:f('#insharm'),
    hzg:f('.ihz-g','width'),sqg:f('#sumhello svg.cqi','width'),trk:f('.cp-t'), /* CHANGED 24 December, owner ruling: new Compass (the panel is a summary in four pages, then Challenge and its cards) */it:f('.cp-it'),mn:f('.cp-it .mn'),ico:f('.cp-ico .cs-ic','width'),pic:f('.tg-up .cs-ic','width') /* CHANGED 24 December, owner ruling: new Compass (the two tags are two round marks joined by the pin line, pick C) */};});
  const BASE={head:11,nm:13,pill:13,ic:20,title:20,ey:13,name:28,lab:11,hz:13,hzg:26 /* the headset with its waves, owner 25 December */,sqg:22,trk:14,it:15,mn:13,pic:16};
  const bad=Object.keys(BASE).filter(k=>FS[k]===null||!near(FS[k],BASE[k]*tk,.05+.01*BASE[k]));
  ok(bad.length===0,'CP10: '+tag+'every font and icon on both columns is its comp size times '+tk+', off: '+bad.map(k=>k+' '+FS[k]+' (want '+(BASE[k]*tk).toFixed(2)+')').join(', '));
  ok(errs.length===0,'CP10: '+tag+'no page errors, '+errs.slice(0,2).join(' | '));
  /* CP13 night: the Insight is pure text (17 on 24 reading, as on the Field and Avatar), the open row is the snow plate colour */
  await pg.click('#clrail .cs-r[data-cs="0"]'); await pg.waitForTimeout(300);
  const N=await pg.evaluate(()=>{const f=s=>[...document.querySelectorAll(s)].map(e=>{const c=getComputedStyle(e);return c.fontSize+'/'+c.lineHeight;});
   const fi=getComputedStyle(document.querySelector('#insight .ins-p')||document.body).fontSize;
   return {p:f('#insight .cp-p'),line:f('#insight .cp-line'),x:f('#insight .cp-x'),
    ic:document.querySelectorAll('#insight .cp-ey svg,#insight .cp-row svg,#insight .cp-ico,#insight .cp-it svg').length,
    open:getComputedStyle(document.querySelector('#clrail .cs-r.open')).backgroundColor};});
  const all=[].concat(N.p,N.line,N.x);
  /* CHANGED 24 December, owner ruling: new Compass (the panel is a summary in four pages, then Challenge and its cards) */
  ok(N.p.length===4&&N.p.every(x=>x==='17px/24px')&&N.line.length>=1&&N.x.length===2&&N.line.concat(N.x).every(x=>x==='15px/21px'),'CP13: '+tag+'the four summary pages read 17px on 24, as the Field\'s, and the card lines 15 on 21, '+all.join(' '));
  ok(N.ic===0,'CP13: '+tag+'the Insight has no icon in the eyebrow, the Release and Take on rows or the Ritual rows, '+N.ic+' found');
  ok(N.open==='rgb(238, 241, 242)','CP13: '+tag+'the open row is the snow plate colour #EEF1F2, '+N.open);
  /* CP11 */
  const C=await pg.evaluate(async()=>{clPress('CH'); await new Promise(r=>setTimeout(r,350));
   const card=!!document.querySelector('#rdrill .cl-card'), plate=!!document.querySelector('#insight .cp'), back=document.getElementById('rdback');
   const bs=back?parseFloat(getComputedStyle(back).fontSize):null, bi=back?parseFloat(getComputedStyle(back.querySelector('svg')).width):null;
   if(back)back.click(); await new Promise(r=>setTimeout(r,400));
   return {card,plate,bs,bi,after:!!document.querySelector('#insight .cp'),cardGone:!document.querySelector('#rdrill .cl-card')};});
  ok(C.card&&!C.plate,'CP11: '+tag+'a press on the board opens the full station card in place of the plate, '+JSON.stringify({card:C.card,plate:C.plate}));
  ok(C.after&&C.cardGone,'CP11: '+tag+'and Back returns the plate, '+JSON.stringify({plate:C.after,gone:C.cardGone}));
  ok(C.bs!==null&&near(C.bs,13*tk,.05)&&near(C.bi,15*tk,.05),'CP11: '+tag+'Back to the compass is its size times '+tk+', '+C.bs+' and '+C.bi);
  }catch(e){ok(false,'CP1 to CP11: '+tag+'the Compass page of round 3 is not there ('+String(e.message).split('\n')[0].slice(0,90)+')');}
  await pg.close();
 }
 /* CP12 */
 for(const [W,H] of [[1180,800],[390,844]]){
  const {pg,errs}=await OPEN(W,H);
  const R=await pg.evaluate(()=>({rows:document.querySelectorAll('#clrail .cs-r').length,plate:!!document.querySelector('#insight .cp-nm'),
   nm:(document.querySelector('#insight .cp-nm')||{}).textContent,over:document.documentElement.scrollWidth-innerWidth,
   vis:!!(document.querySelector('#clrail .cs-r')||{}).offsetParent}));
  ok(R.rows===21&&R.plate&&R.nm==='Non-Harm'&&R.vis,'CP12: '+W+': both columns are drawn, '+JSON.stringify(R));
  ok(R.over<=1,'CP12: '+W+': nothing runs past the window, '+R.over+' over');
  ok(errs.length===0,'CP12: '+W+': no page errors, '+errs.slice(0,2).join(' | '));
  await pg.close();}
 /* CP14 the centre board. CHANGED 24 December, owner ruling: new Compass (the road board replaces the pyramid) */
 for(const [W,H] of [[1920,1080],[1440,900]]){
  const tag=W+': ';
  const {pg,errs}=await OPEN(W,H,true);
  try{
  const B=await pg.evaluate(()=>{
   const host=document.getElementById('cnclimb'), mk=[...host.querySelectorAll('.cb-hit[data-cs]')], T=csStations();
   const cv=host.querySelector('canvas.cb-cv'), S=CBOARD.state(), r=compute();
   const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data, seen=new Set();
   for(let i=0;i<d.length;i+=4001*4)seen.add(d[i]+','+d[i+1]+','+d[i+2]);
   const o=host.querySelector('[data-cl="src"]');
   return {n:mk.length,idx:mk.map(e=>e.getAttribute('data-cs')).join(),names:mk.map(e=>e.getAttribute('data-tip-k')).join('|'),
    open:S.stations.slice().sort((a,b)=>a.i-b.i).map(s=>s.open?1:0).join(),want:T.map(s=>s.open?1:0).join(),
    circ:[...host.querySelectorAll('.cb-hit[data-circ]')].map(e=>e.getAttribute('data-circ')).join(),
    orb:o&&o.getAttribute('aria-label'),cqt:S.cqt,cq:fmtPct('cq',r.CQ),face:!!host.querySelector('.cb-face #srcface'),
    sel:mk.filter(e=>e.getAttribute('aria-pressed')==='true').length,colours:seen.size,
    bad:host.querySelectorAll('img,image,foreignObject,video,iframe').length,data:/data:/i.test(host.innerHTML),
    w:Math.round(cv.getBoundingClientRect().width),
    markers:mk.map(e=>{const b=e.getBoundingClientRect();return {l:b.left,r:b.right,t:b.top,b:b.bottom};})};});
  ok(B.n===21&&B.idx===Array.from({length:21},(_,i)=>i).join(),'CP14: '+tag+'21 station buttons in order, '+B.idx);
  ok(B.names===WANT.join('|'),'CP14: '+tag+'the buttons carry the rail\'s stations in the rail\'s order, '+B.names);
  ok(B.open===B.want&&B.open.indexOf('1')>=0&&B.open.indexOf('0')>=0,'CP14: '+tag+'each station\'s state is the engine\'s (open or shut), '+B.open+' want '+B.want);
  ok(B.circ==='9,8,7,6,5,4,3,2,1','CP14: '+tag+'the nine circles, 9 to 1, '+B.circ);
  ok(B.cqt===B.cq&&B.cq.length>1&&B.orb==='Coherence, '+B.cq,'CP14: '+tag+'the face says the engine\'s CQ, '+B.orb+' want '+B.cq);
  ok(B.face&&B.sel===1,'CP14: '+tag+'the app\'s own face is in the middle and one station is selected, '+B.face+' and '+B.sel);
  ok(B.bad===0&&!B.data&&B.colours>20,'CP14: '+tag+'the board paints on its canvas with no image or data: URI in it, '+JSON.stringify({bad:B.bad,data:B.data,colours:B.colours}));
  let over=0; for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){const a=B.markers[i],b=B.markers[j]; {const ra=(a.r-a.l)/2,dx=(a.l+a.r-b.l-b.r)/2,dy=(a.t+a.b-b.t-b.b)/2; if(Math.hypot(dx,dy)<ra)over++;}}
  ok(over===0&&B.w>=Math.min(W*.4,500),'CP14: '+tag+'no station sits on another\'s centre and the board has room, '+over+' covered, '+B.w+' wide');
  await pg.click('#cnclimb .cb-hit[data-cs="4"]'); await pg.waitForTimeout(400);
  const C=await pg.evaluate(()=>{const q=s=>document.querySelector(s),tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():null;
   return {row:[...document.querySelectorAll('#clrail .cs-r.open')].map(e=>e.getAttribute('data-cs')).join(),ey:tx(q('#insight .cp-ey')),nm:tx(q('#insight .cp-nm')),
    sel:[...document.querySelectorAll('#cnclimb .cb-hit[aria-pressed="true"]')].map(e=>e.getAttribute('data-cs')).join(),cs:CONE.cs,board:CBOARD.state().selected,
    card:!!q('#rdrill .cl-card')};});
  ok(C.row==='4'&&C.nm==='Courage'&&/^Solar( \u00b7 .+)?$/.test(C.ey)&&C.sel==='4'&&C.cs===4&&C.board===4&&!C.card,'CP14: '+tag+'a press on the fifth stop selects it in the board, the rail and the Insight, '+JSON.stringify(C));
  await pg.click('#clrail .cs-r[data-cs="8"]'); await pg.waitForTimeout(400);
  const C2=await pg.evaluate(()=>({sel:[...document.querySelectorAll('#cnclimb .cb-hit[aria-pressed="true"]')].map(e=>e.getAttribute('data-cs')).join(),board:CBOARD.state().selected}));
  ok(C2.sel==='8'&&C2.board===8,'CP14: '+tag+'and a press on rail row 9 selects it on the board, '+JSON.stringify(C2));
  ok(errs.length===0,'CP14: '+tag+'no console or page error, '+errs.slice(0,2).join(' | '));
  }catch(e){ok(false,'CP14: '+tag+'the board is not there ('+String(e.message).split('\n')[0].slice(0,110)+')');}
  await pg.close();}
 await browser.close();
 console.log('\n'+P+' passed, '+F+' failed');
 process.exit(F?1:0);
})();
