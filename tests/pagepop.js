/* THE PAGE POP-UPS' OWN GATE, 25 December (ui/pagepop.js). His words: "Each of
   these pages is supposed to have a pop-up that explains what you're supposed
   to do on each page."

   Real Chromium at 1600 and 390: every page on the bar, plus Quick and Games,
   opens one card on the first visit each time the app opens, until turned off
   for that page; the card is a square in the Insight panel's blue, the why first,
   three marks and the page's own art, and moves nothing behind it; Story has no
   card and says its line aloud; X, Escape and Got it close it; the top bar
   circle brings it back and Show me opens the screen guide; the Screen guides
   switch turns it all off; Settings lists a switch a page; it never opens over a release, safety text, the
   microphone, a sheet or the first tutorial, and then waits for a later visit.
   The page list is read off TABDEF at run time. Run from the repo root.
   SHOTS=dir writes one picture per width. */
const {chromium}=require('playwright');
const path=require('path');
const APP=path.resolve(process.env.ATUNED_FILE||'source.html');
let pass=0, fail=0;
const ok=(c,m)=>{ if(c)pass++; else{fail++; console.log('  FAIL '+m);} };
const booted=p=>p.waitForFunction(()=>typeof isBooted==='function'&&isBooted(),null,{timeout:30000});
/* THE BOARD CARD. His words on the close ups it replaced: "the elements don't
   look like they point to anything on the board." So: what the page is for,
   the board itself whole, and each number on the thing it names, joined to its
   words. A copy of the board nothing can find or press */
async function boardChecks(p,nm,W,H,ok,wait){
 await wait(2500);   /* the board may still be building itself in */
 const g=await p.evaluate(()=>{ const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
  const box=q('#pgpop .pp-board'), b=box.getBoundingClientRect(), c=q('#pgpop .pp-card'), r=c.getBoundingClientRect(), cs=getComputedStyle(c);
  const marks=all('#pgpop .pp-mark').map(m=>{const k=m.getBoundingClientRect(), x=k.left+k.width/2, y=k.top+k.height/2; return x>b.left&&x<b.right&&y>b.top&&y<b.bottom;});
  const lit=all('#pgpop .pp-board canvas').filter(cv=>{ if(cv.getBoundingClientRect().width<100)return false;   /* painted and shown at no width is still an empty board */
   const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0; for(let i=3;i<d.length;i+=64)if(d[i]>0)n++; return n>50; }).length;
  const whole=all('#pgpop .pp-board [data-band]').filter(h=>{const c=h.firstElementChild.firstElementChild, k=c&&c.getBoundingClientRect(); return !!k&&k.width>20&&k.height>10;}).length;
  const words=all('#pgpop .pp-hd p').map(e=>e.getBoundingClientRect()), tag=q('#pgpop .pp-ex'), tr=tag&&tag.getBoundingClientRect();
  return {w:r.width,h:r.height,mid:[r.left-(innerWidth-r.right),r.top-(innerHeight-r.bottom)],paper:cs.backgroundImage,ink:cs.color,
   whole, lit, words:box.textContent.trim().length, hidden:box.getAttribute('aria-hidden')==='true'&&box.hasAttribute('inert'), bw:b.width, bh:b.height,
   /* what stands between the words and the buttons: the picture, its tag and the three lines */
   gaps:(()=>{ const mid=[b].concat(tr?[tr]:[],[q('#pgpop .pp-steps').firstElementChild.getBoundingClientRect(),q('#pgpop .pp-steps').lastElementChild.getBoundingClientRect()]);
    const foot=(q('#pgpop .pp-bank')||q('#pgpop .pp-ft')).getBoundingClientRect();
    return [Math.min(...mid.map(x=>x.top))-words[words.length-1].bottom, foot.top-Math.max(...mid.map(x=>x.bottom))]; })(), tag:tr?[tr.bottom<=b.top+1, Math.round(tr.top-words[words.length-1].bottom)]:null,
   named:all('#pgpop .pp-board>div [id], #pgpop .pp-board>div [class]:not(.pp-lit), #pgpop .pp-board button, #pgpop .pp-board [data-cs], #pgpop .pp-board [tabindex]').length,
   pts:all('#pgpop .pp-steps li').length, marks, page:ppPage(PP.key),
   wires:all('#pgpop .pp-wires path:not(.pp-spark)').length, why:q('#pgpop .pp-why').textContent.trim(), see:q('#pgpop .pp-look').textContent.trim(),
   okh:q('#pgpop [data-ppok]').getBoundingClientRect().height, offh:q('#pgpop [data-ppoff]').getBoundingClientRect().height, xh:q('#pgpop .pp-x').getBoundingClientRect().height,
   side:c.scrollWidth-c.clientWidth, letters:all('#pgpop .pp-steps li b').map(e=>e.textContent).join('')+'|'+all('#pgpop .pp-mark i').map(e=>e.textContent).join(''), foot:!!q('#pgpop .pp-foot'), over:c.scrollHeight-c.clientHeight, text:c.textContent}; });
 if(W>900){
  const want=Math.min(Math.max(H*.7,600),H-32,W-32);
  ok(Math.abs(g.w-g.h)<1&&Math.abs(g.w-want)<2, nm+': a square, 15 in a hundred clear above and below '+JSON.stringify([g.w,g.h,want]));
  ok(Math.abs(g.mid[0])<2&&Math.abs(g.mid[1])<2, nm+': centred '+JSON.stringify(g.mid));
  ok(g.over<2, nm+': fits without scrolling '+g.over); }
 ok(/238, 241, 242/.test(g.paper)&&g.ink==='rgb(27, 23, 20)', nm+': the Insight panel\u2019s paper and dark ink '+g.ink);
 ok(g.side<2, nm+': nothing runs off the side');
 ok(g.why.length>20&&g.see.length>10, nm+': the why, then what is being looked at');
 ok(g.bw>=100&&g.bh>=100&&(g.lit>=1||g.words>8||g.whole===3), nm+': the board is drawn, not a gray box '+JSON.stringify([g.bw,g.bh,g.lit,g.whole]));
 ok(Math.abs(g.gaps[0]-g.gaps[1])<=3&&g.gaps[0]>=16, nm+': equal gaps above and below the picture '+JSON.stringify(g.gaps.map(Math.round)));
 if(g.tag)ok(g.tag[0], nm+': the Example tag stands above the picture '+JSON.stringify(g.tag));
 ok(!!g.tag===(g.page==='emap'||g.page==='prac'), nm+': on a filled record only the drawn Body and the made up clients are marked Example');
 ok(g.hidden&&g.named===0, nm+': the copy is inert, hidden from a screen reader, and nothing can find it '+g.named);
 const n=3;
 ok(g.pts===3&&g.marks.length===n&&g.marks.every(Boolean), nm+': every sentence has its letter on the picture '+JSON.stringify([g.pts,g.marks]));
 ok(g.letters==='ABC|ABC', nm+': lettered A, B, C, in the words and on the picture '+g.letters);
 ok(!g.foot, nm+': no shared foot line');
 /* a line runs to the words only where it crosses no figure and no board */
 if(W>900)ok(g.wires===0||g.wires===n, nm+': a line for every letter or for none '+g.wires);
 if(/^(field|cone)$/.test(g.page))ok(g.wires===0, nm+': no line runs across the picture');
 else if(W>900&&!g.taken)ok(g.wires===n, nm+': a line from each letter to its words '+g.wires);
 ok(g.okh>=44&&g.offh>=44&&g.xh>=44, nm+': 44 px controls');
 ok(!/\u2014|not a doctor|most people|pluck/i.test(g.text), nm+': no em dash, no doctor words');
 await clean(p,nm,ok); }
/* American spelling on every card; on the newer boards no mark sits on a word
   and no line crosses another */
async function clean(p,nm,ok){
 const c=await p.evaluate(()=>{ const all=s=>[...document.querySelectorAll(s)], w=PP_PAGES[ppPage(PP.key)], on=[], rg=document.createRange();
  const tw=document.createTreeWalker(document.querySelector('#pgpop .pp-board'),NodeFilter.SHOW_TEXT); let n;
  const marks=all('#pgpop .pp-mark').map(m=>{const r=m.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2,h:r.width/2};});
  while((n=tw.nextNode())){ if(!n.nodeValue.trim()||n.parentElement.closest('.pp-mark,.pp-ex'))continue; rg.selectNodeContents(n);
   for(let r of rg.getClientRects()){ const host=n.parentElement.closest('.pp-board>div'), hr=host&&host.style.overflow==='hidden'&&host.getBoundingClientRect();
    if(hr){ r={left:Math.max(r.left,hr.left),right:Math.min(r.right,hr.right),top:Math.max(r.top,hr.top),bottom:Math.min(r.bottom,hr.bottom)}; if(r.right-r.left<=1||r.bottom-r.top<=1)continue; }
    for(const k of marks){ const dx=Math.max(r.left-k.x,0,k.x-r.right), dy=Math.max(r.top-k.y,0,k.y-r.bottom); if(Math.hypot(dx,dy)<k.h-4)on.push(n.nodeValue.trim().slice(0,20)); } } }
  const lines=all('#pgpop .pp-wires path:not(.pp-spark)').map(e=>{const L=e.getTotalLength(); return Array.from({length:41},(_,i)=>e.getPointAtLength(L*i/40));});
  const side=(a,b,c)=>Math.sign((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)); let cross=0;
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){ let hit=false;
   for(let a=0;a<40;a++)for(let b=0;b<40;b++){ const p1=lines[i][a],p2=lines[i][a+1],q1=lines[j][b],q2=lines[j][b+1];
    if(side(p1,p2,q1)*side(p1,p2,q2)<0&&side(q1,q2,p1)*side(q1,q2,p2)<0)hit=true; }
   if(hit)cross++; }
  /* nothing a person can read is sliced by an edge of the picture or of a band,
     the bands are one width in one line, and the Example pill lies on none */
  const box=document.querySelector('#pgpop .pp-board'), bands=all('#pgpop .pp-board [data-band]'), cut=[];
  const tw2=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);
  while((n=tw2.nextNode())){ if(!n.nodeValue.trim()||n.parentElement.closest('.pp-ex'))continue; rg.selectNodeContents(n);
   const edge=(n.parentElement.closest('[data-band]')||box).getBoundingClientRect();
   for(const r of rg.getClientRects()){ if(r.width<2)continue;
    const inx=Math.min(r.right,edge.right)-Math.max(r.left,edge.left), iny=Math.min(r.bottom,edge.bottom)-Math.max(r.top,edge.top);
    if(inx>1&&iny>1&&(r.left<edge.left-2||r.right>edge.right+2||r.top<edge.top-2||r.bottom>edge.bottom+2))cut.push(n.nodeValue.trim().slice(0,20)); } }
  const br=bands.map(e=>e.getBoundingClientRect()), even=br.every(r=>Math.abs(r.left-br[0].left)<1&&Math.abs(r.width-br[0].width)<1);
  const pill=document.querySelector('#pgpop .pp-ex'), pr=pill&&pill.getBoundingClientRect(), under=!!pr&&br.some(r=>r.top<pr.bottom-1&&r.bottom>pr.top+1);
  return {cut, bands:bands.length, units:!!(w.board&&w.board.units), even, under, clear:!!(w.board&&w.board.clear), on, cross, text:all('#pgpop .pp-card h2, #pgpop .pp-hd p, #pgpop .pp-steps li, #pgpop .pp-bank').map(e=>e.textContent).join(' ')}; });
 ok(!/practis|centre|colour/i.test(c.text), nm+': American spelling');
 if(c.units)ok(c.bands===3&&c.even&&!c.under, nm+': three bands of one width in one line, the Example pill on none '+JSON.stringify([c.bands,c.even,c.under]));
 if(c.clear){ ok(c.cut.length===0, nm+': no words are cut by an edge '+JSON.stringify(c.cut));
  ok(c.on.length===0, nm+': no mark sits on a word '+JSON.stringify(c.on));
  ok(c.cross===0, nm+': no line crosses another '+c.cross); } }
/* the last four boards on a new record: three bands, nothing of the person's
   changed, and each press a card asks for does what it says */
async function lastFour(b,W,H,ok,errs){
 const n=await b.newContext({viewport:{width:W,height:H}}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
 await q.goto('file://'+APP+'?dev=1'); await booted(q);
 const go=async k=>{ await q.evaluate(k=>{ setTab(TAB[k]); render(); },k); await q.waitForTimeout(1500); };
 const tap=async s=>{ await q.evaluate(s=>document.querySelector(s).click(),s); await q.waitForTimeout(900); };
 const panel=()=>q.evaluate(()=>['#rpanel','#rdrill'].map(s=>{const e=document.querySelector(s); return e&&e.getBoundingClientRect().width?e.innerText.replace(/\s+/g,' '):'';}).join(' '));
 const snap=()=>q.evaluate(()=>JSON.stringify([S.who,CURP.name,S.charge,S.law,computeSeen().unread,PROFILES.length,typeof KBX==='object'&&[KBX.sel,KBX.open],Object.keys(localStorage).filter(k=>!/pagepop/.test(k)).sort().map(k=>localStorage[k])]));
 for(const [k,nm] of [['KNOW','Knowledge base'],['ANALYTICS','Analytics'],['QUESTIONS','Intake'],['ACHIEVE','Achievements']]){
  await go(k); const before=await snap();
  await q.evaluate(()=>pagePopOpen(true)); await q.waitForTimeout(900);
  const o=await q.evaluate(()=>({ex:!!document.querySelector('#pgpop .pp-ex'), marks:[...document.querySelectorAll('#pgpop .pp-mark i')].map(e=>e.textContent).join(''), lit:[...document.querySelectorAll('#pgpop .pp-lit g')].filter(g=>g.childElementCount&&g.getBBox().width>5).length, ghost:document.querySelectorAll('.ana-tm-ghost').length}));
  ok(o.ex===(k==='ANALYTICS')&&o.marks==='ABC'&&o.lit===3&&o.ghost===0, 'new record, '+nm+': three letters, each thing lit, Example only on made up numbers '+JSON.stringify(o));
  await clean(q,'new record, '+nm,ok);
  if(k==='KNOW'){
   const film=()=>q.evaluate(()=>{const c=document.querySelector('#pgpop [data-band] > canvas'); return c?c.toDataURL():'';});
   const a=await film(); await q.waitForTimeout(1300); ok(a.length>2000&&a!==await film(), 'Knowledge base: the drawn laws move on the card'); }
  await q.evaluate(()=>pagePopClose(true)); await q.waitForTimeout(300);
  ok(await q.evaluate(()=>!PP.raf&&!PP.film), 'new record, '+nm+': nothing draws once it is closed');
  const after=await snap(); ok(before===after, 'new record, '+nm+': opening and closing changed nothing of the person\u2019s'); }
 await go('KNOW'); await tap('#kbxl [data-kbx="E03"]');
 ok(await q.evaluate(()=>/Opposite/i.test(document.getElementById('kbxc').innerText)&&/Practice/i.test(document.getElementById('kbxc').innerText)&&!!document.querySelector('#kbx13 canvas')), 'Knowledge base: pressing a law opens its words, its opposite, its practice and its drawing');
 await go('ANALYTICS');
 const p0=await panel(); await tap('#ana .ana-tm-cell[data-ana^="axis|"]'); const p1=await panel();
 ok(p1!==p0&&/Back to the analytics/.test(p1), 'Analytics: pressing a box says what it is');
 await tap('#ana button.ana-tm-head[data-ana^="mask|"]'); ok(/Mask/.test(await panel())&&p1!==await panel(), 'Analytics: pressing a name opens the biggest one under it');
 await go('QUESTIONS');
 const hd=()=>q.evaluate(()=>document.querySelector('#iqp .iqp-card').innerText);
 const h0=await hd(); await q.evaluate(()=>document.querySelectorAll('#iqp .iqp-stn')[3].click()); await q.waitForTimeout(900);
 ok(h0!==await hd(), 'Intake: pressing a point shows its questions');
 const h1=await hd(); await q.evaluate(()=>document.querySelectorAll('#iqp .iq-n')[7].click()); await q.waitForTimeout(1200);
 ok(h1!==await hd(), 'Intake: pressing a number answers and moves on');
 await go('ACHIEVE');
 await tap('#ach .ach-ban'); ok(/A light comes at/.test(await panel()), 'Achievements: a pressed banner says what lights it');
 await tap('#ach .ach-ic:not([data-id^="seal:"])'); ok((await panel()).length>40, 'Achievements: a pressed circle says how it is earned');
 await tap('#ach .ach-ic[data-id="seal:Root"]'); ok(/on the Compass/.test(await panel()), 'Achievements: a seal says which challenges on the Compass earn it');
 await n.close(); }
/* a new record on the Summary, the Journal and the Ritual: the board is the
   worked example, the record and the store are as they were, and each press
   the card asks for does what it says on the person's own page */
async function emptyThree(b,W,H,ok,errs){
 const n=await b.newContext({viewport:{width:W,height:H}}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
 await q.goto('file://'+APP+'?dev=1'); await booted(q);
 const go=async k=>{ await q.evaluate(k=>{ setTab(TAB[k]); render(); },k); await q.waitForTimeout(1500); };
 const tap=async s=>{ await q.evaluate(s=>document.querySelector(s).click(),s); await q.waitForTimeout(900); };
 const snap=()=>q.evaluate(()=>JSON.stringify([S.who,CURP.name,S.charge,S.law,computeSeen().unread,PROFILES.length,(CURP.rituals||[]).length,Object.keys(IMP_PICK).filter(k=>IMP_PICK[k]),!!document.getElementById('j3line'),document.querySelectorAll('#imp .ip, #rit .r9-bk').length,Object.keys(localStorage).filter(k=>!/pagepop/.test(k)).sort().map(k=>localStorage[k])]));
 for(const [k,nm] of [['SUMMARY','Summary'],['REFLECT','Journal'],['RITUAL','Ritual']]){
  await go(k); const before=await snap();
  await q.evaluate(()=>pagePopOpen(true)); await q.waitForTimeout(900);
  const o=await q.evaluate(()=>({ex:!!document.querySelector('#pgpop .pp-ex'), marks:[...document.querySelectorAll('#pgpop .pp-mark i')].map(e=>e.textContent).join(''), lit:[...document.querySelectorAll('#pgpop .pp-lit g')].filter(g=>g.childElementCount&&g.getBBox().width>5).length}));
  ok(o.ex&&o.marks==='ABC'&&o.lit===3, 'new record, '+nm+': the example, marked, three letters, each thing lit '+JSON.stringify(o));
  await clean(q,'new record, '+nm,ok);
  await q.evaluate(()=>pagePopClose(true)); await q.waitForTimeout(300);
  const after=await snap(); ok(before===after, 'new record, '+nm+': opening and closing changed nothing of the person\u2019s'); }
 await go('REFLECT');
 await q.fill('#j3line','My boss shouted at me and I froze. I am angry and ashamed.'); await q.press('#j3line','Enter'); await q.waitForTimeout(1500);
 await tap('#stapply');
 const picked=()=>q.evaluate(()=>[...document.querySelectorAll('#imp .ip')].map(e=>e.classList.contains('on')?1:0).join(''));
 const was=await picked(); ok(was.length>0, 'Journal: after Add to bank the beliefs show '+was);
 await tap('#imp .ip:not(.on)'); ok(was!==await picked(), 'Journal: pressing a belief picks it');
 await tap('#strun, #strshow'); ok(await q.evaluate(()=>RUN.open&&!!document.getElementById('relbegin')), 'Journal: Release now opens the release');
 await q.evaluate(()=>relClose());
 await go('RITUAL');
 await q.click('#ritnew'); await q.waitForTimeout(600);
 await q.evaluate(()=>{ const all=[...document.querySelectorAll('.r9-pop button')], days=all.filter(e=>/^[SMTWF]$/.test(e.textContent)); days[new Date().getDay()].click(); });
 await q.evaluate(()=>[...document.querySelectorAll('.r9-pop button')].find(e=>/Add to my week/.test(e.textContent)).click()); await q.waitForTimeout(900);
 ok(await q.evaluate(()=>document.querySelectorAll('#rit .r9-bk').length>0), 'Ritual: New ritual, a day, Add to my week puts it on the week');
 await tap('#rit .r9-bk'); ok(await q.evaluate(()=>!!document.querySelector('.r9-kept')), 'Ritual: pressing it shows it, with Kept today');
 await tap('.r9-kept'); ok(await q.evaluate(()=>(document.querySelector('.r9-kept')||{getAttribute:()=>''}).getAttribute('aria-pressed')==='true'), 'Ritual: Kept today marks it');
 await go('SUMMARY');
 ok(await q.evaluate(()=>!!document.getElementById('sumtalkb')), 'Summary: after an entry, SeaQ is there to press');
 await q.evaluate(()=>loadP(3)); await go('SUMMARY');
 await q.locator('#sumstackl .ss-bar').nth(1).click(); await q.waitForTimeout(600);
 ok(await q.evaluate(()=>!!document.querySelector('#sumstackl .ss-bar.tip-open')), 'Summary: pressing a birth detail opens what it means');
 await n.close(); }
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[1440,900],[390,844]]){
  console.log('\n=== '+W+' ===');
  const cx=await b.newContext({viewport:{width:W,height:H}});
  const p=await cx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  const wait=ms=>p.waitForTimeout(ms);
  const up=()=>p.evaluate(()=>!!document.getElementById('pgpop'));
  const go=async k=>{ await p.evaluate(k=>{ setTab(k); render(); },k); await wait(1000); };
  /* the quiet way in the other gates use: under dev=1 alone, no card */
  await p.goto('file://'+APP+'?dev=1'); await booted(p); await p.evaluate(()=>loadP(3));
  await go(2); ok(!(await up()), 'dev=1 without pops=1 opens no card');
  await p.goto('file://'+APP+'?dev=1&pops=1'); await booted(p);
  ok(await p.evaluate(()=>typeof pagePopSeenAll==='function'), 'pagePopSeenAll exists');
  if(!(await p.evaluate(()=>typeof pagePopSeenAll==='function'))){ await cx.close(); continue; }
  await p.evaluate(()=>{ loadP(3); });
  await wait(1000);
  if(await up())await p.click('#pgpop [data-ppok]');
  const fresh=()=>p.evaluate(()=>{ devSet('pagepopoff',{}); PP.mem={}; PP.off={}; });
  const shut=async()=>{ if(await up())await p.click('#pgpop [data-ppok]'); };
  const away=async()=>{ await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300); };
  await fresh();
  const pages=await p.evaluate(()=>TABDEF.filter(d=>d.k!==TAB.REFLECT&&d.k!==TAB.IMPRINTS).map(d=>[d.k,d.nm])
   .concat([[TAB.REFLECT,'Journal'],[TAB.QUICK,'Quick'],[TAB.GAMES,'Games']]));
  await away(); await wait(600);
  ok(!(await up()), 'Settings has no card');
  const still=()=>p.evaluate(()=>['.top','#stage','#cv','#srcface','#lcol','#rcol'].map(q=>{const e=document.querySelector(q); if(!e)return ''; const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join();}).join('|'));
  let how=0;
  for(const [k,nm] of pages){
   await go(k);
   /* Story: no text ever pops up there. The circle says the line aloud */
   if(nm==='Story'){ ok(!(await up()), 'Story: the first visit opens nothing');
    await p.evaluate(()=>{ window.__said=[]; window.__spk=stSrcSpeak; stSrcSpeak=function(l){ __said.push(l); }; });
    await p.evaluate(()=>document.getElementById('guidebtn').click()); await wait(500);
    const said=await p.evaluate(()=>{ stSrcSpeak=__spk; return {s:__said, gd:GD.open, ok:__said.length===1&&srcLineOk(__said[0],{kind:'reading'})}; });
    ok(!(await up())&&!said.gd&&said.ok&&/^Hey\. You have won that argument.*What.s going on\?$/.test(said.s[0]||''), 'Story: the circle says the opening line and puts no card up '+JSON.stringify(said));
    continue; }
   const shown=await up(); ok(shown, nm+': first visit opens its card');
   if(!shown)continue;
   await boardChecks(p,nm,W,H,ok,wait);
   if(process.env.SHOTS&&(nm==='Story'||nm==='Body'))await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-'+nm+'-'+W+'.png')});
   const a=await still();
   const way=how++%3;
   if(way===0)await p.click('#pgpop [data-ppok]'); else if(way===1)await p.click('#pgpop .pp-x'); else await p.keyboard.press('Escape');
   await wait(400);
   ok(!(await up()), nm+': '+['Got it','X','Escape'][way]+' closes it');
   ok(a===(await still()), nm+': nothing behind moved');
   await away(); await go(k); ok(!(await up()), nm+': a second visit opens nothing');}
  await go(15); ok(!(await up()), 'the Journal and Imprints are one entry');
  /* each time the app is opened, until turned off for that page */
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await wait(900); await shut(); await away(); await p.evaluate(()=>{ PP.mem={}; }); await go(2);
  ok(await up(), 'it comes again the next time the app is opened');
  await p.click('#pgpop [data-ppoff]'); await wait(300);
  ok(!(await up()), 'Turn off for this page closes it');
  await p.reload(); await booted(p); await p.evaluate(()=>loadP(3)); await wait(900); await shut(); await away(); await go(2);
  ok(!(await up()), 'turned off stays off after a reload');
  await go(3); ok(await up(), 'another page still has its card'); await shut();
  /* the settings list */
  await away();
  await p.evaluate(()=>{ setTab(TAB.SETTINGS); render(); }); await wait(300);
  await p.click('#profbtn'); await wait(300); await p.click('[data-pms="display"]'); await wait(600);
  ok(await p.evaluate(()=>!document.getElementById('acpp-story')), 'no switch for Story, which has no card');
  const list=await p.evaluate(()=>Object.keys(PP_PAGES).filter(g=>g!=='story').map(g=>{const e=document.getElementById('acpp-'+g); return e?e.getAttribute('aria-checked'):null;}));
  ok(list.every(x=>x!==null)&&list.filter(x=>x==='false').length===1, 'Settings lists a switch a page, one off '+JSON.stringify(list));
  ok(await p.evaluate(()=>!!document.getElementById('acguides')), 'and the one switch for all of them');
  if(process.env.SHOTS){ await p.evaluate(()=>document.getElementById('acguides').scrollIntoView({block:'start'})); await wait(300);
   await p.screenshot({path:path.join(process.env.SHOTS,'pagepop-settings-'+W+'.png')}); }
  await p.click('#acpp-field'); await wait(300);
  ok(await p.evaluate(()=>pagePopOn('field')&&document.getElementById('acpp-field').getAttribute('aria-checked')==='true'), 'the switch turns the page back on');
  await go(2); ok(await up(), 'and its card comes back');
  await shut();
  /* the circle brings it back, and Show me opens the screen guide */
  await p.evaluate(()=>document.getElementById('guidebtn').click()); await wait(400);
  ok(await up(), 'the top bar circle brings the card back');
  await p.click('#pgpop [data-ppshow]'); await wait(400);
  ok(!(await up())&&await p.evaluate(()=>GD.open), 'Show me shuts the card and opens the screen guide');
  await p.keyboard.press('Escape'); await wait(200);
  /* never over */
  const holds=[['a release','RUN.open=true','RUN.open=false'],['safety text','STV.safeSaid=true','STV.safeSaid=false'],
   ['SeaQ listening','ST_LISTEN=true','ST_LISTEN=false'],['SeaQ speaking','SRC_VOICE.el=new Audio()','SRC_VOICE.el=null'],
   ['the tutorial','TUT.open=true','TUT.open=false'],['sign in','LOGIN.open=true','LOGIN.open=false'],
   ['a sheet',"document.getElementById('sheet').hidden=false","document.getElementById('sheet').hidden=true"]];
  for(const [nm,on,off] of holds){
   await away(); await fresh(); await p.evaluate(on); await go(8);
   ok(!(await up()), 'never over '+nm);
   await p.evaluate(off); await away(); await go(8); ok(await up(), 'after '+nm+' it comes on a later visit');
   await shut();}
  await away(); await fresh(); await go(8);
  if(await up()){ await p.evaluate('ST_LISTEN=true'); await wait(900);
   ok(!(await up())&&!(await p.evaluate(()=>PP.mem.cone)), 'the microphone opening takes the card down, unseen'); await p.evaluate('ST_LISTEN=false'); }
  else ok(false,'no card to interrupt');
  await away(); await fresh(); await p.evaluate(()=>pagePopSeenAll()); await go(8);
  ok(!(await up()), 'pagePopSeenAll: no card anywhere');
  await away(); await fresh(); await p.evaluate(()=>guideSwitch(false)); await go(8);
  ok(!(await up()), 'Screen guides off: no card');
  await p.evaluate(()=>guideSwitch(true));
  await p.emulateMedia({reducedMotion:'reduce'}); await away(); await go(3);
  ok(await up()&&await p.evaluate(()=>getComputedStyle(document.getElementById('pgpop')).transitionDuration)==='0s', 'reduced motion: no transition');
  await p.emulateMedia({reducedMotion:'no-preference'});
  /* the Story line is spoken on the first press to talk, once, never drawn */
  const hello=await p.evaluate(()=>{ try{
    devSet('storyhello',0); setTab(TAB.STORY); render(); const was=SRC_OPENED; SRC_OPENED=false;
    const a=ppHello(); SRC_OPENED=true; const b=ppHello(); SRC_OPENED=false;
    const wired=/ppHello\(\)/.test(String(stMic)); ppHelloHeard(); const c=ppHello(); devSet('storyhello',0);
    guideSwitch(false); const d=ppHello(); guideSwitch(true); SRC_OPENED=was;
    return {a,b,c,d,wired,ok:srcLineOk(a,{kind:'reading'})}; }catch(e){ return {err:e.message}; }});
  ok(/^Hey\. You have won/.test(hello.a)&&/What.s going on\?$/.test(hello.a), 'the first press says the line, then asks '+JSON.stringify(hello));
  ok(/^You have won.*happened next\.$/.test(hello.b), 'after a greeting the question is not asked twice');
  ok(hello.ok&&hello.wired, 'the line passes the line check and Talk asks for it');
  ok(hello.c===''&&hello.d==='', 'once heard it is not said again, and Screen guides off says nothing');
  /* SAY BANK, 25 December, "that should also be added to the pop up". On the
     release's own cards (Quick's page card, and the release's first card),
     never on a page card with no release in sight, and never a word nobody is
     hearing */
  const tail=' if you feel strong resistance and want to keep it in rotation.';
  const line=async(k,set)=>{ await p.evaluate(([k,set])=>{ window.SpeechRecognition=window.SpeechRecognition||function(){this.start=this.stop=this.abort=function(){};};
     devSet('pagepopoff',{}); PP.mem={}; PP.off={}; pagePopClose(true); CURP.demo=false; CURP.ui.voice=true; if(set)eval(set); setTab(TAB[k]); render(); pagePopOpen(true); },[k,set||'']);
    await wait(500); const t=await p.evaluate(()=>{ const e=document.querySelector('#pgpop .pp-bank'); return e?e.textContent:''; }); await shut(); return t; };
  const mine=await p.evaluate(()=>{ const id=CURP.id; return id; });
  await p.evaluate(()=>{ showOnly=function(){return false;}; });
  for(const k of ['QUICK']){
   ok(await line(k)==='Say bank'+tail, k+': the card says Say bank');
   ok(await line(k,'CURP.ui.voice=false')==='Tap the line'+tail, k+': Voice off, the card says tap');
   ok(await line(k,'REL_LV.denied=true')==='Tap the line'+tail, k+': a refused microphone, the card says tap');
   await p.evaluate(()=>{REL_LV.denied=false;});}
  ok(await line('REFLECT')==='', 'the Journal card does not offer it, with no release in sight');
  ok(await line('ENERGY')==='', 'the Body card does not offer it');
  ok(await line('RITUAL')==='', 'the Ritual card does not offer it');
  const first=async set=>p.evaluate(set=>{ CURP.ui.voice=true; REL_LV.denied=false; if(set)eval(set); setTab(TAB.FIELD); render(); relOpen(NODES.slice(0,40).map(n=>n.i));
     const e=document.querySelector('#rel .rel-bankline'), r=e&&e.getBoundingClientRect(), d=document.querySelector('#rel .rel-wd'), l=document.querySelector('#rel .rel-rd');
     const o={ph:RUN.phase, t:e?e.textContent:'', clear:!!(r&&r.height&&r.top>=l.getBoundingClientRect().bottom&&(!d||r.bottom<=d.getBoundingClientRect().top)), at:r&&[r.top,r.bottom,l.getBoundingClientRect().bottom,d&&d.getBoundingClientRect().top]}; relClose(); REL_LV.denied=false; CURP.ui.voice=true; return o; },set||'');
  { const a=await first(), v=await first('CURP.ui.voice=false'), d=await first('REL_LV.denied=true');
    ok(a.ph==='welcome'&&a.t==='In a release, say bank'+tail, 'the release\u2019s first card says it, where it is used '+JSON.stringify(a));
    ok(a.clear, 'under the four lines and over the dial, covering neither '+JSON.stringify(a.at));
    await p.evaluate(()=>{ setTab(TAB.FIELD); render(); relOpen(NODES.slice(0,40).map(n=>n.i)); });
    await wait(600);
    const at=await p.evaluate(()=>{ const c=document.querySelector('#rel .rel-scroll'); if(c){ c.style.scrollBehavior='auto'; c.scrollTop=c.scrollHeight; }
      const r=document.querySelector('#rel .rel-bankline').getBoundingClientRect(), b=document.getElementById('relbegin').getBoundingClientRect(); return [r.top,r.bottom,b.top]; });
    ok(at[0]>0&&at[1]<=at[2], 'and Begin does not lie over it '+JSON.stringify(at));
    await p.evaluate(()=>relClose());
    ok(v.t==='In a release, tap the line'+tail, 'Voice off, the release card says tap '+v.t);
    ok(d.t==='In a release, tap the line'+tail, 'a refused microphone, the release card says tap '+d.t); }
  /* and the word is heard: a run that is reading a line, the word handed to the
     run's own ear, one mark in the bank pile and the bank sound */
  await p.evaluate(()=>{ CURP.ui.voice=true; setTab(TAB.FIELD); render(); });
  await p.mouse.click(5,5);
  const got=await p.evaluate(()=>{ relOpen(relRerunPick().slice(0,2)); if(!RUN.plan.length)relOpen(NODES.slice(0,40).map(n=>n.i)); relBegin();
    RUN.phase='run'; RUN.idx=0; RUN.pass=0; relStep(); REL_LV.cur={rid:RUN.id,idx:0,pass:0,at:-1e9,text:'a line'}; REL_LV.prev=null;
    const open=RUN.open&&Object.keys(RUN.heavy).length===0; SFX_ROW=null; relLvHeard('Bank.',0.95);
    const r={open, mark:RUN.heavy['0:0']||'', sound:SFX_ROW&&SFX_ROW.k}; relClose(); return r; });
  ok(got.open&&got.mark==='bank', 'bank said during a run marks the line '+JSON.stringify(got));
  ok(got.sound==='bank', 'and the bank sound answers it '+JSON.stringify(got));
  { await fresh(); await p.evaluate(()=>loadP(3)); await go(8); if(!(await up()))await p.evaluate(()=>pagePopOpen(true));
    const two=await p.evaluate(()=>new Promise(res=>{ let n=0; const was=ppBlit; ppBlit=function(){ n++; was(); }; setTimeout(()=>{ const up=n; pagePopClose(true); setTimeout(()=>{ res([up,n-up]); ppBlit=was; },700); },2500); }));
       ok(two[0]>1&&two[1]===0, 'a filled record: the board is repainted while the card is up and not once after '+JSON.stringify(two));
    ok(await p.evaluate(()=>!PP.raf), 'and the loop is stopped'); }
  /* the Avatar, the Quests and Quick: a new record, the page's own board, and
     each press the card asks for does what it says */
  { const n=await b.newContext({viewport:{width:W,height:H}}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
    await q.goto('file://'+APP+'?dev=1'); await booted(q);
    const card=async (nm,want='ABC')=>{ /* three letters on every one */ await q.evaluate(()=>pagePopOpen(true)); await q.waitForTimeout(700);
      const o=await q.evaluate(()=>({name:document.getElementById('pp-h').textContent, marks:[...document.querySelectorAll('#pgpop .pp-mark i')].map(e=>e.textContent).join(''), ex:!!document.querySelector('#pgpop .pp-ex'), lit:[...document.querySelectorAll('#pgpop .pp-lit g')].filter(g=>g.childElementCount&&g.getBBox().width>5).length}));
      ok(o.name===nm&&o.marks===want&&!o.ex, 'new record, '+nm+': its letters on their own things, and nothing made up '+JSON.stringify(o));
      await clean(q,'new record, '+nm,ok);
      await q.evaluate(()=>pagePopClose(true)); };
    await q.evaluate(()=>{ AV.sub='becoming'; AV.face='story'; setTab(TAB.INTAKE); render(); }); await q.waitForTimeout(1500);
    await card('Avatar');
    await q.locator('#avrail .avr-r',{hasText:'Heart'}).click(); await q.waitForTimeout(600);
    ok(/Heart/.test(await q.locator('#rpanel').innerText()), 'Avatar: pressing Heart reads Heart');
    await q.locator('#stage .qst-door').click(); await q.waitForTimeout(900);
    /* a quest not yet taken showed no circle, so "Mark the day" pointed at
       nothing: the card draws the day's row before there is one */
    await card('Quests');
    ok(await q.evaluate(()=>!document.querySelector('.qst-c .qst-k')), 'Quests: the row the card drew is off the page again');
    const how=()=>q.evaluate(()=>document.querySelector('.qst-c').innerText.match(/\d+ minutes a day/)[0]);
    const one=await how(); await q.locator('.qst-c [data-qlv="2"]').click(); await q.waitForTimeout(500);
    ok(one!==await how(), 'Quests: pressing Level 2 changes how much');
    await q.locator('.qst-c [data-qact="take"]').click(); await q.waitForTimeout(700);
    ok(await q.evaluate(()=>!!document.querySelector('.qst-c .qst-k')&&ppTaken()), 'Quests: Take it starts it, and there is a circle to mark');
    await q.evaluate(()=>pagePopOpen(true)); await q.waitForTimeout(500);
    ok(await q.evaluate(()=>document.querySelectorAll('#pgpop .pp-steps li strong')[1].textContent==='Today'), 'Quests: once taken, the card says Today');
    ok(await q.evaluate(()=>[...document.querySelectorAll('#pgpop .pp-mark i')].map(e=>e.textContent).join('')==='ABC'), 'Quests: once taken, the day circle has its letter');
    await q.evaluate(()=>{ pagePopClose(true); setTab(TAB.QUICK); render(); }); await q.waitForTimeout(1200);
    await card('Quick');
    await q.fill('#qpg-text','My boss shouted at me and I froze. I am angry and ashamed.'); await q.locator('#qpg-stops button').first().click(); await q.click('#qpg-go'); await q.waitForTimeout(2000);
    ok(await q.evaluate(()=>!!document.getElementById('relbegin')||[...document.querySelectorAll('#rel button')].some(e=>e.textContent.trim()==='Begin')), 'Quick: the bolt opens the release with a Begin');
    await n.close(); }
  await emptyThree(b,W,H,ok,errs);
  await lastFour(b,W,H,ok,errs);
  /* "press one that holds stress": on a phone the block is a few pixels wide
     under the seats' and fetters' dots, and the press takes it all the same */
  if(W<600){ await fresh(); await p.evaluate(()=>loadP(3)); await go(2); await shut(); await wait(800);
    const r=await p.evaluate(()=>HIT.filter(h=>h.k==='node'&&h.n.sq>=1).map(h=>{ const a=(h.a0+h.a1)/2, m=(h.r0+h.r1)/2, t=hitTest(h.cx+Math.cos(a)*m,h.cy+Math.sin(a)*m); return !!t&&t.k==='node'&&t.n===h.n; }));
    ok(r.length>0&&r.every(Boolean), 'a press on a block holding stress picks that block, all '+r.length+' of them: missed '+r.filter(x=>!x).length); }
  /* a new record: the wheel comes from a worked example, marked, and the
     person's own field, record and store are as they were. Closed, nothing
     is left drawing */
  { const n=await b.newContext({viewport:{width:W,height:H}}), q=await n.newPage(); q.on('pageerror',e=>errs.push(String(e.message)));
    await q.goto('file://'+APP+'?dev=1'); await booted(q);
    const snap=()=>q.evaluate(()=>JSON.stringify([S.who,CURP.name,S.charge,S.law,S.dom,computeSeen().CQ,computeSeen().unread,CONE.cs,CONE.circle,/(^| )rm( |$)/.test(document.body.className),(document.querySelector('#emap')||{}).textContent,Object.keys(localStorage).filter(k=>!/pagepop/.test(k)).sort().map(k=>localStorage[k])]));
    for(const [k,nm] of [[2,'Field'],[8,'Compass'],[3,'Body']]){
     await q.evaluate(k=>{ setTab(k); render(); },k); await q.waitForTimeout(1500);
     const before=await snap();
     await q.evaluate(()=>pagePopOpen(true)); await q.waitForTimeout(600);
     ok(await q.evaluate(()=>!!document.querySelector('#pgpop .pp-ex')), 'new record, '+nm+': the board shown is the example, marked');
     ok(await q.evaluate(()=>{ const n=PP_PAGES[ppPage(PP.key)].pts.length, g=[...document.querySelectorAll('#pgpop .pp-lit g')]; return (ppPage(PP.key)==='emap'?g.length===0:g.length===n&&g.every(e=>e.childElementCount>0&&e.getAnimations().length===1&&e.getBBox().width>10)); }), 'new record, '+nm+': what each sentence names lights, in its turn');
     if(nm==='Field')ok(await q.evaluate(()=>!!document.querySelector('#pgpop .pp-ex')&&computeSeen().unread), 'new record, Field: the board is the example, marked, and the record still reads as new');
     await q.evaluate(()=>pagePopClose(true));
     ok(before===await snap(), 'new record, '+nm+': opening and closing changed nothing of the person\u2019s'); }
    /* every page showing sample content carries the one tag above its picture,
       and the Compass marker on the sample says You */
    await q.evaluate(()=>{ setTab(3); render(); pagePopOpen(true); }); await q.waitForTimeout(600);
    ok(await q.evaluate(()=>{ const t=document.querySelector('#pgpop .pp-hold>.pp-ex'), b=document.querySelector('#pgpop .pp-board'); return !!t&&t.getBoundingClientRect().bottom<=b.getBoundingClientRect().top+1&&!b.querySelector('.pp-ex'); }), 'new record, Body: the Example tag above the picture');
    ok(await q.evaluate(()=>document.querySelectorAll('#pgpop .pp-steps li span')[2].textContent==='Press Let this go.'), 'Body: the third mark names the button as it reads');
    await q.evaluate(()=>pagePopClose(true));
    await q.emulateMedia({reducedMotion:'reduce'}); await q.reload(); await booted(q); await q.evaluate(()=>{ setTab(TAB.FIELD); render(); }); await q.waitForTimeout(800); await q.evaluate(()=>pagePopOpen(true)); await q.waitForTimeout(500);
    ok(await q.evaluate(()=>!PP.raf&&getComputedStyle(document.querySelector('#pgpop .pp-mark')).animationName==='none'), 'reduced motion: the board card holds still');
    await n.close(); }
  ok(errs.length===0, 'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await cx.close();}
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);})();
