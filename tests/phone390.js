/* THE PHONE AND THE TOOLTIP, NIGHT QA OF 21 DECEMBER. node tests/phone390.js
   Real Chromium, from the repo root, NODE_PATH at a playwright install. Loads source.html
   (or ATUNED_FILE) with ?dev=1, Sofia loaded under the full-sight seed.

   One check group per defect the night walk reproduced twice:
     PH1  Compass at 390x844: the rail has the height of its 21 rows, every row is drawn at
          the tap floor, and a press on a row far down the list lands on that row and
          selects it (the Insight card no longer draws over it)
     PH2  Quick at 390: the column, the box, the slider and Generate sit inside the screen,
          the page does not scroll sideways, and a press at the slider's two ends still
          sets the first and last dose (the pointer maths is unchanged by the scaling)
     PH3  Ritual at 390: each Level pill is wide enough to hold "Level 1" on one line, and
          each calendar block is wide enough to read, the week scrolling inside its frame
     PH4  the menu at 390: Quick is drawn in the open menu, is the thing under its own
          centre, and a real press on it opens the Quick page
     PH5  Compass at 1920: after a station is chosen, the tooltip does not sit over the
          next row's click, and rows pressed one after another in order all select

     PH6  the Field at 390, 24 December: every reading a desktop Field row prints (its name and
          its figure, read off the same render's own rows) is drawn on the phone's rail, CQ and
          Flow among them, a reading not taken yet says so, nothing on a pair's line touches its
          neighbour or leaves its card, and the rail's cards sit one even gap apart

   Known bad case first: on the trunk build before this change PH1 to PH5 each fail. */
const {chromium}=require('playwright');
const path=require('path');
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c)P++;else{F++;console.log('  FAIL '+m);}};
(async()=>{
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 const browser=await chromium.launch({executablePath:process.env.CHROME||chromium.executablePath()});
 const OPEN=async(W,H,tab)=>{
  const cx=await browser.newContext({viewport:{width:W,height:H},hasTouch:W<500,isMobile:false});
  await cx.addInitScript(SEED);
  const pg=await cx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(String(e.message)));
  await pg.goto(FILE,{timeout:90000});
  try{await pg.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await pg.evaluate(t=>{try{obClose();}catch(e){} var i=PEOPLE.findIndex(x=>x.nm==='Sofia'); loadP(i<0?0:i); if(t)setTab(TAB[t]); render();},tab||null);
  await pg.waitForTimeout(1400);
  return {pg,errs,cx};};

 /* PH1 */
 {const {pg,errs,cx}=await OPEN(390,844,'COMPASS');
  const R=await pg.evaluate(()=>{
   var rail=document.getElementById('clrail'), rows=[].slice.call(document.querySelectorAll('#clrail .cs-r'));
   return {rh:rail.getBoundingClientRect().height, n:rows.length,
    small:rows.filter(r=>{var b=r.querySelector('.cs-h').getBoundingClientRect();return b.height<43.5||b.width<200;}).length,
    sw:document.documentElement.scrollWidth};});
  ok(R.n===21,'PH1: 21 station rows on the phone, '+R.n);
  ok(R.rh>=21*43,'PH1: the rail has its rows\' height, '+R.rh.toFixed(0)+'px');
  ok(R.small===0,'PH1: every row head is drawn at 44px or more and wide, '+R.small+' are not');
  ok(R.sw<=390,'PH1: the page does not scroll sideways, '+R.sw);
  for(const k of [2,7,13,20]){
   const hit=await pg.evaluate(k=>{var r=document.querySelector('#clrail [data-cs="'+k+'"] .cs-h'); r.scrollIntoView({block:'center'});
    var b=r.getBoundingClientRect(), e=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);
    return {top:!!(e&&e.closest('#clrail [data-cs="'+k+'"]')),x:b.left+b.width/2,y:b.top+b.height/2};},k);
   ok(hit.top,'PH1: station '+(k+1)+': the thing under its centre is its own row');
   await pg.mouse.click(hit.x,hit.y); await pg.waitForTimeout(250);
   const cs=await pg.evaluate(()=>CONE.cs);
   ok(cs===k,'PH1: a press on station '+(k+1)+' selects it, CONE.cs is '+cs);}
  ok(errs.length===0,'PH1: no page errors, '+errs.slice(0,2).join(' | '));
  await cx.close();}

 /* PH2 */
 {const {pg,errs,cx}=await OPEN(390,844,'QUICK');
  const R=await pg.evaluate(()=>{
   var rr=s=>{var e=document.querySelector(s); return e?e.getBoundingClientRect():null;};
   var t=document.querySelector('#quickpg .qpg-t');
   return {sw:document.documentElement.scrollWidth, bsw:document.body.scrollWidth, col:rr('#quickpg .qpg-col'), box:rr('#qpg-text'),
    sl:rr('#qpg-stops'), go:rr('#qpg-go'), bin:rr('#qpg-bin'), v:rr('#qpg-stops [aria-checked=true]'), title:t?{sw:t.scrollWidth,cw:t.clientWidth,r:t.getBoundingClientRect().right}:null};});
  ok(R.sw<=390&&R.bsw<=390,'PH2: the page is 390 wide, '+R.sw+' / '+R.bsw);
  for(const [n,r] of [['column',R.col],['box',R.box],['stops',R.sl],['Generate',R.go],['Binaural',R.bin],['chosen stop',R.v]]){
   ok(r&&r.left>=0&&r.right<=390.5,'PH2: the '+n+' is inside the screen'+(r?', '+r.left.toFixed(0)+' to '+r.right.toFixed(0):', missing'));}
  ok(R.title&&R.title.sw<=R.title.cw+1&&R.title.r<=390,'PH2: the title is whole, '+JSON.stringify(R.title));
  /* CHANGED 24 December, owner ruling: Quick Release design F */
  const press=async d=>{await pg.click('#qpg-stops [data-total="'+d+'"]',{timeout:5000}); await pg.waitForTimeout(150); return pg.evaluate(()=>QPG.total);};
  const doses=await pg.evaluate(()=>REL_DOSES.slice());
  ok(await press(doses[0])===doses[0],'PH2: a press on the first stop sets the first dose');
  ok(await press(doses[doses.length-1])===doses[doses.length-1],'PH2: a press on the last stop sets the last dose');
  ok(doses.length===5&&await press(doses[2])===doses[2],'PH2: a press on the middle stop sets the middle dose');
  /* 24 December: the sizes, each reads in minutes, and the pop-up says the time and then the number.
     CHANGED 24 December, owner: "Go with F" (the stops read the minutes under "Minutes"; the number of
     patterns is said by the pop-up, "show me like 2 minutes and then the number of patterns") */
  const Z=await pg.evaluate(()=>{var o=[],pc=RUN.pace; RUN.pace=1;
   REL_DOSES.forEach((d,i)=>{qpgDose(i); o.push([d,document.querySelector('#qpg-stops [data-total="'+d+'"]').textContent,document.querySelector('#qpg-stops [data-total="'+d+'"]').getAttribute('aria-label')].join('/'));});
   qpgDose(0); qpgRun('I am furious at my boss'); var b=document.querySelector('.qpop-ring b'),n=document.querySelector('.qpop-n'),rr=e=>e.getBoundingClientRect(),c=document.querySelector('.qpop-ring');
   var r={o,said:RUN.plan.length*RUN.dose,t:b&&b.textContent,n:n&&n.textContent,real:relMMSS(relNomSec(null)),stop:document.querySelectorAll('#qpg-stops [role=radio]').length,
    fit:!!(n&&rr(n).top>=rr(b).bottom-1&&rr(n).bottom<=rr(c).bottom)}; relClose(); RUN.pace=pc; return r;});
  ok(Z.o.join()==='20/2/Up to 2 minutes,40/4/Up to 4 minutes,60/6/Up to 6 minutes,80/8/Up to 8 minutes,100/10/Up to 10 minutes'&&Z.stop===5,'PH2: five sizes, each in minutes, '+JSON.stringify(Z.o));
  ok(Z.said>0&&Z.said<=20&&Z.t===Z.real&&Z.n===Z.said+' patterns'&&Z.fit,'PH2: a run of the smallest size opens on its real time and then its number, '+JSON.stringify(Z));
  ok(errs.length===0,'PH2: no page errors, '+errs.slice(0,2).join(' | '));
  await cx.close();}

 /* PH3 */
 {const {pg,errs,cx}=await OPEN(390,844,'RITUAL');
  const R=await pg.evaluate(()=>{
   var segs=[].slice.call(document.querySelectorAll('.r9-seg')), bks=[].slice.call(document.querySelectorAll('.r9-bk')), g=document.querySelector('.r9-grid');
   return {nseg:segs.length, segw:Math.min.apply(null,segs.map(e=>e.getBoundingClientRect().width)),
    segwrap:segs.filter(e=>{var s=e.querySelector('span'); return s&&s.getBoundingClientRect().height>20;}).length,
    nbk:bks.length, bkw:Math.min.apply(null,bks.map(e=>e.getBoundingClientRect().width)),
    grid:g?{sw:g.scrollWidth,cw:g.clientWidth,ov:getComputedStyle(g).overflowX}:null,
    sw:document.documentElement.scrollWidth};});
  ok(R.nseg>=9,'PH3: the three challenge cards each draw three Level pills, '+R.nseg);
  ok(R.segw>=60,'PH3: each Level pill is 60px or wider, the narrowest is '+R.segw.toFixed(1));
  ok(R.segwrap===0,'PH3: "Level 1" is one line in every pill, '+R.segwrap+' wrap');
  ok(R.nbk>=1,'PH3: the week has blocks, '+R.nbk);
  ok(R.bkw>=60,'PH3: each calendar block is 60px or wider, the narrowest is '+R.bkw.toFixed(1));
  ok(R.grid&&R.grid.ov==='auto'&&R.grid.sw>R.grid.cw,'PH3: the week scrolls inside its own frame, '+JSON.stringify(R.grid));
  ok(R.sw<=390,'PH3: the page does not scroll sideways, '+R.sw);
  ok(errs.length===0,'PH3: no page errors, '+errs.slice(0,2).join(' | '));
  await cx.close();}

 /* PH4 */
 {const {pg,errs,cx}=await OPEN(390,844,'COMPASS');
  const closed=await pg.evaluate(()=>{var r=document.getElementById('quickgo').getBoundingClientRect();return r.width*r.height;});
  ok(closed===0,'PH4: the folded menu does not draw Quick over the page, '+closed);
  await pg.evaluate(()=>document.querySelector('.navtog').click()); await pg.waitForTimeout(500);
  const R=await pg.evaluate(()=>{var q=document.getElementById('quickgo'), r=q.getBoundingClientRect(), e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
   var tabs=document.getElementById('tabbar').getBoundingClientRect();
   return {w:r.width,h:r.height,l:r.left,rt:r.right,top:r.top,hit:!!(e&&(e===q||q.contains(e))),above:r.bottom<=tabs.top+1,x:r.left+r.width/2,y:r.top+r.height/2};});
  ok(R.w>=100&&R.h>=44,'PH4: Quick is drawn in the open menu at the tap floor, '+R.w.toFixed(0)+' x '+R.h.toFixed(0));
  ok(R.l>=0&&R.rt<=390.5,'PH4: Quick is inside the screen, '+R.l.toFixed(0)+' to '+R.rt.toFixed(0));
  ok(R.hit,'PH4: the thing under Quick\'s centre is Quick');
  ok(R.above,'PH4: Quick is the first line of the menu, above the tabs');
  await pg.mouse.click(R.x,R.y); await pg.waitForTimeout(600);
  const on=await pg.evaluate(()=>document.body.classList.contains('tab-quick'));
  ok(on,'PH4: a press on Quick opens the Quick page');
  ok(errs.length===0,'PH4: no page errors, '+errs.slice(0,2).join(' | '));
  await cx.close();}

 /* PH5 */
 {const {pg,errs,cx}=await OPEN(1920,1080,'COMPASS');
  let landed=0, tried=0;
  for(const k of [0,1,2,3,4,5]){
   const c=await pg.evaluate(k=>{var r=document.querySelector('#clrail [data-cs="'+k+'"] .cs-h').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},k);
   await pg.mouse.move(c.x,c.y); await pg.waitForTimeout(450);
   const under=await pg.evaluate(k=>{var r=document.querySelector('#clrail [data-cs="'+k+'"] .cs-h').getBoundingClientRect(), e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
     return !!(e&&e.closest('#clrail [data-cs="'+k+'"]'));},k);
   ok(under,'PH5: before the press on station '+(k+1)+', its row is the thing under the pointer (no tooltip over it)');
   await pg.mouse.click(c.x,c.y); await pg.waitForTimeout(250);
   tried++; if(await pg.evaluate(()=>CONE.cs)===k)landed++;}
  ok(landed===tried,'PH5: six rows pressed one after another all select, '+landed+' of '+tried);
  const tip=await pg.evaluate(()=>{var t=document.getElementById('tip');return t?getComputedStyle(t).pointerEvents:'none';});
  ok(tip==='none','PH5: a tooltip with nothing to press takes no pointer, '+tip);
  ok(errs.length===0,'PH5: no page errors, '+errs.slice(0,2).join(' | '));
  await cx.close();}

 /* PH6. The desktop rows (#frows) are written on every render and hidden on a phone, so they are
    the list of what a phone owes: each one's name and figure must be drawn in the phone's own rail. */
 for(const [W,who] of [[390,'Sofia'],[390,'Gordon'],[390,'Tomas'],[390,''],[360,'Gordon']]){
  const {pg,errs,cx}=await OPEN(W,844,'FIELD');
  const tag='PH6 '+W+' '+(who||'nothing read')+': ';
  const set=await pg.evaluate(n=>{let i=n?PEOPLE.findIndex(x=>x.nm===n):PEOPLE.findIndex((x,j)=>{loadP(j);return compute().unread;});
   if(i<0)return false; loadP(i); setTab(TAB.FIELD); render(); return true;},who);
  if(!set&&!who){await cx.close(); console.log('  no unread person in the roster, skipped'); continue;}
  ok(set,tag+'the person is in the roster');
  await pg.waitForTimeout(2600);
  const R=await pg.evaluate(()=>{
   const vis=e=>{if(!e||!e.getClientRects().length)return false; const r=e.getBoundingClientRect(),c=getComputedStyle(e);
     return r.width>0&&r.height>0&&c.visibility!=='hidden'&&+c.opacity>0;};
   const t=e=>(e?e.textContent:'').trim(), dock=document.getElementById('fdock');
   const want=[...document.querySelectorAll('#frows .fr-r')].map(e=>[t(e.querySelector('.fr-n')),t(e.querySelector('.fr-v'))].join(' '));
   const got=[];
   [...dock.querySelectorAll('.rb-orb')].filter(vis).forEach(o=>{if(vis(o.querySelector('.fb-nm'))&&vis(o.querySelector('.fb-v')))got.push(t(o.querySelector('.fb-nm'))+' '+t(o.querySelector('.fb-v')));});
   const pairs=[...dock.querySelectorAll('.rb2')].filter(vis);
   pairs.forEach(p=>{const lit=!!p.querySelector('.rb2-p.lit'), mid=p.querySelector('.rb2-v');
    p.querySelectorAll('.rb2-p').forEach(q=>{const o=q.querySelector('.rb2-o'), own=q.classList.contains('lit')||!lit?mid:o;
     if(vis(q.querySelector('.rb2-n'))&&vis(own))got.push(t(q.querySelector('.rb2-n'))+' '+t(own));});});
   const fl=dock.querySelector('.rb-flow'); if(vis(fl))got.push('Flow '+t(fl.querySelector('.rb-v')));
   const bad=[];
   pairs.forEach(p=>{const box=p.getBoundingClientRect();
    const bits=[...p.querySelectorAll('.rb2-ln .rb-ic,.rb2-ln .rb2-n,.rb2-ln .rb2-o,.rb2-ln .rb2-v')].filter(vis).map(e=>({s:t(e)||'mark',r:e.getBoundingClientRect(),cut:e.scrollWidth>e.clientWidth+1&&e.classList.contains('rb2-n')})).sort((a,b)=>a.r.left-b.r.left);
    bits.forEach((b,i)=>{if(b.cut)bad.push(b.s+' is cut');
     if(b.r.left<box.left+4||b.r.right>box.right-4)bad.push(b.s+' leaves its card');
     if(i&&b.r.left-bits[i-1].r.right<3)bad.push(bits[i-1].s+' touches '+b.s+' by '+(b.r.left-bits[i-1].r.right).toFixed(1));});});
   const cards=[...dock.querySelectorAll('.rb-orb,.rb2,.rb-flow')].filter(vis).map(e=>e.getBoundingClientRect());
   const rows=[...new Map(cards.map(r=>[Math.round(r.top),r])).values()].sort((a,b)=>a.top-b.top);
   const gaps=rows.slice(1).map((r,i)=>Math.round(r.top-rows[i].bottom));
   return {want,got,bad,gaps,flowSeats:[...dock.querySelectorAll('.rb-flow *')].filter(e=>vis(e)&&!e.children.length&&rbSeatNames().includes(t(e))).length,
    wide:document.documentElement.scrollWidth-innerWidth};});
  const miss=R.want.filter(w=>!R.got.includes(w));
  ok(R.want.length===17,tag+'the desktop rail names its seventeen readings, '+R.want.length);
  ok(miss.length===0,tag+'every reading the desktop Field prints is drawn on the phone, missing: '+(miss.join(', ')||'none'));
  ok(R.got.some(g=>/^CQ /.test(g))&&R.got.some(g=>/^Flow \S/.test(g)),tag+'CQ and Flow are both on the phone, '+R.got.filter(g=>/^(CQ|Flow)/.test(g)).join(', '));
  ok(R.flowSeats===7,tag+'Flow names its seven seats, '+R.flowSeats);
  ok(R.bad.length===0,tag+'nothing on a pair\'s line touches, is cut or leaves its card, '+(R.bad.join('; ')||'none'));
  ok(R.gaps.length>0&&Math.max(...R.gaps)-Math.min(...R.gaps)<=1,tag+'one even gap between the rail\'s cards, '+R.gaps.join(' '));
  ok(R.wide<=0,tag+'the page does not scroll sideways, '+R.wide);
  ok(errs.length===0,tag+'no page errors, '+errs.slice(0,2).join(' | '));
  await cx.close();}

 await browser.close();
 console.log('===== '+P+' passed, '+F+' failed =====');
 process.exit(F||!P?1:0);
})().catch(e=>{console.log('  FAIL phone390 crashed: '+e);process.exit(1);});
