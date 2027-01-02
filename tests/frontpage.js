/* ============================================================
   THE FRONT PAGE. node tests/frontpage.js

   The owner, 26 December: "the summary page and the analytics page need a visual
   overhaul to get all of this into alignment" and, of the Summary, "make it a
   white background and make it look like a newspaper. Right, so instead of it
   being a wall of text, make it like chunks to show how the different
   components run through Anna, or the person."

   WHAT IT HOLDS, on Ana, Marcus, Ana with her birth time taken away and the
   empty profile, at 1920 x 1000, 1280 x 800 and 390 x 844:
     PAGE    white, a masthead with the name, the full name and today's date.
     WORDS   every sentence the Reading is made of is on the page, and every
             grey definition is behind a word (data-tip) and not in the column.
     NUMBERS none on the page that the reading, the three parts and today's date
             do not already carry.
     BLOCKS  no block holds more than one sentence past the four line length.
     LAY     the lead's two columns balance, nothing overlaps, nothing is cut,
             nothing runs sideways, nothing touches a phone's edge.
     SKY     sun, moon and horizon drawn only where read; the moon's phase is
             the real one; no birth, no plate.
     TILES   (Analytics) each tile fills to the percent it prints, in the
             Field's own colours; 24px between lenses; no text under 12px.
   ATUNED_FILE=path runs another build through it, which is how it is shown red
   on the build before the change.
   ============================================================ */
'use strict';
const path=require('path');

const SIZES=[[1920,1000],[1280,800],[390,844]];
const CASES=['Ana','Marcus','Ana, no time','empty'];

async function show(pg,who,tab,page){
 await pg.evaluate(([who,tab,page])=>{
  if(typeof OB!=='undefined'&&OB.open)obClose();
  if(!window.__anaT)window.__anaT=BIRTH.Ana.t;
  BIRTH.Ana.t=who==='Ana, no time'?'':window.__anaT;
  const nm=who==='empty'?'You':who.split(',')[0];
  loadP(PEOPLE.findIndex(x=>x.nm===nm)); setTab(TAB[tab]); render();
  /* 2 January: these pages stand in the pop-up behind The Daily's Full
     reading button, so it is opened before a row is pressed */
  if(tab==='SUMMARY')tdyMoreOpen();
  const row=tab==='SUMMARY'&&document.querySelector('#sumstackl .ss-bar[data-pg="'+(page||4)+'"]'); if(row)row.click();},[who,tab,page]);
 await pg.waitForTimeout(700);}

function frontProbe(){
 const tidy=t=>String(t).replace(/\s+/g,' ').replace(/ ([.,;:!?])/g,'$1').trim();
 const body=document.getElementById('sumbody'), r=computeSeen();
 const o={unread:!!r.unread};
 o.white=getComputedStyle(document.getElementById('stage')).backgroundColor;
 o.name=((body.querySelector('h1.s-pname')||{}).textContent||'').trim();
 o.full=tidy((body.querySelector('.np-date .s-pwho')||{}).textContent||'');
 o.date=tidy((body.querySelector('.np-date time')||{}).textContent||'');
 o.today=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 /* the reference is the engine's own paragraphs, the same on either build */
 const said=[], defs=[];
 if(!r.unread){
  const box=document.createElement('div');
  sumLead(r).concat(sumStoryParts(r)).forEach(h=>{
   box.innerHTML=h;
   box.querySelectorAll('.s-un').forEach(u=>{defs.push(tidy(u.textContent)); u.remove();});
   tidy(box.textContent).split(/(?<=[.!?]["\u201d]?)\s+/).forEach(s=>{if(s)said.push(s);});});}
 const story=body.querySelector('.s-story');
 const printed=story?tidy([...story.querySelectorAll('.s-p')].map(e=>e.textContent).join(' ')):'';
 const tips=[...body.querySelectorAll('[data-tip]')].map(e=>tidy(e.getAttribute('data-tip')));
 const behind=s=>tips.some(t=>t.indexOf(s)>=0);
 o.said=said.length;
 o.lost=said.filter(s=>printed.indexOf(s)<0&&!behind(s));
 o.defs=defs.length;
 o.defLost=defs.filter(s=>!behind(s));
 o.greyInColumn=[...body.querySelectorAll('.s-un')].filter(e=>e.getBoundingClientRect().height>0).length;
 const allowed=new Set();
 [said.join(" "),defs.join(" "),o.today,o.full,formulaBarHtml(formulaRead(r)).replace(/<[^>]*>/g,' '),
  (document.getElementById('sumtalk')||{}).textContent||'',document.getElementById('sumstackl').textContent,(document.getElementById('sumgift')||{}).textContent||'']
  .forEach(t=>(String(t).match(/\d+/g)||[]).forEach(n=>allowed.add(n)));
 o.added=r.unread?[]:(body.innerText.match(/\d+/g)||[]).filter(n=>!allowed.has(n));
 o.long=[...body.querySelectorAll('.np-body .s-p,.np-chunk .s-p')].map(e=>e.textContent)
  .filter(t=>t.length>SUM_BLOCKLIMIT()&&t.trim().split(/(?<=[.!?]["\u201d]?)\s+/).length>1);
 function SUM_BLOCKLIMIT(){return 180;}
 /* layout: the boxes a person reads */
 const W=innerWidth, leaves=[...body.querySelectorAll('h1,h2,h3,h4,.s-p,.np-plate svg,.np-plate figcaption,.np-kick,#sumtalkb,.np-date,.fmla,.stbtn')]
  .filter(e=>e.getBoundingClientRect().height>0&&!e.closest('h1 .x'));
 const rects=[]; leaves.forEach((e,i)=>{[...e.getClientRects()].forEach(q=>rects.push({i,e,l:q.left,t:q.top,r:q.right,b:q.bottom}));});
 const tag=e=>e.tagName+'.'+String(e.className.baseVal!==undefined?e.className.baseVal:e.className)+' '+(e.textContent||'').slice(0,24);
 o.over=[];
 for(let a=0;a<rects.length;a++)for(let b=a+1;b<rects.length;b++){const x=rects[a],y=rects[b];
  if(x.i===y.i||x.e.contains(y.e)||y.e.contains(x.e))continue;
  if(Math.min(x.r,y.r)-Math.max(x.l,y.l)>2&&Math.min(x.b,y.b)-Math.max(x.t,y.t)>2)o.over.push(tag(x.e)+' | '+tag(y.e));}
 o.cut=leaves.filter(e=>{const q=e.getBoundingClientRect();return q.left<-1||q.right>W+1||(e.scrollWidth>e.clientWidth+2&&e.clientWidth>0);}).map(tag);
 o.edge=W<=720?leaves.filter(e=>{const q=e.getBoundingClientRect();return q.left<12||q.right>W-12;}).map(tag):[];
 const sum=document.getElementById('sum');
 o.side=document.documentElement.scrollWidth>W||sum.scrollWidth>sum.clientWidth+1;
 const cols=[...body.querySelectorAll('.np-col')].map(c=>Math.round(c.getBoundingClientRect().left));
 o.cols=cols.length; o.across=new Set(cols).size;
 const nb=body.querySelector('.np-body');
 if(nb){const by={};[...nb.children].forEach(c=>[...c.getClientRects()].forEach(q=>{const k=Math.round(q.left/20);by[k]=Math.max(by[k]||0,q.bottom);}));
  const v=Object.values(by); o.bodyCols=v.length; o.uneven=v.length>1?Math.max(...v)-Math.min(...v):0;}
 const pl=body.querySelector('.np-plate');
 o.plate=!!pl;
 if(pl){o.marks=[...pl.querySelectorAll('[data-mark]')].map(e=>e.dataset.mark).sort().join();
  const sp=sumBirth().sp, at=birthJD(sp.birth), lit=pl.querySelector('[data-mark=phase] .np-lit');
  o.phase=lit?+lit.dataset.el:null; o.want=((moonLon(at.jd)-sunLon(at.jd))%360+360)%360;
  o.rising=sp.rising||null; o.moon=sp.moon||null; o.sun=sp.sun||null;}
 return o;}

/* ANALYTICS, the same ruling: each tile is filled to the percent it prints,
   in the Field's own colours, on the dark stage, one grid. */
function tilesProbe(){
 const o={bad:[],small:[],gaps:[],colour:[],n:0,filled:0};
 const field=Object.values(PAL_FIELD).map(h=>'rgb('+[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(', ')+')');
 document.querySelectorAll('#ana .ana-tm-cell').forEach(c=>{
  const inn=c.querySelector('.ana-tm-in'), f=c.querySelector('.ana-tm-fill'), k=c.dataset.lens, nm=c.dataset.nm;
  const item=anaTmItems(computeSeen(),k).find(x=>x.nm===nm);
  const pct=t=>/%$/.test(String(t))?parseFloat(String(t).replace(/[^0-9.]/g,''))/100:null;
  let want=0;
  if(k==='dom')want=item.sel?1:0;
  else if(!item.un)want=pct(item.f)!==null?pct(item.f):(item.s2&&pct(item.s2.f))||0;
  const got=inn.clientHeight?f.getBoundingClientRect().height/inn.clientHeight:0;
  o.n++; if(want>0)o.filled++;
  if(Math.abs(got-Math.min(1,want))*inn.clientHeight>1.5)o.bad.push(k+' '+nm+' '+want+' '+got.toFixed(3));
  const col=getComputedStyle(inn).borderTopColor;
  if(!field.includes(col)&&!(item.c===GOLD))o.colour.push(k+' '+nm+' '+col);
  /* CHANGED 27 December, the owner's even space on a phone: the smallest squares spell their whole name at 11 */
  c.querySelectorAll('b,i').forEach(t=>{const min=innerWidth<=720&&c.matches('.floored,.on-chip')&&t.matches('.ana-tm-nm')?11:12;
   if(parseFloat(getComputedStyle(t).fontSize)<min)o.small.push(nm);});});
 const lens=[...document.querySelectorAll('#ana .ana-tm-lens')].map(e=>e.getBoundingClientRect());
 lens.forEach((a,i)=>lens.slice(i+1).forEach(b=>{
  const dx=Math.max(b.left-a.right,a.left-b.right), dy=Math.max(b.top-a.bottom,a.top-b.bottom), d=Math.max(dx,dy);
  if(d<23.5)o.gaps.push(Math.round(d));}));
 o.heads=[...new Set([...document.querySelectorAll('#ana .ana-tm-lens')].map(l=>Math.round(l.querySelector('.ana-tm-box').getBoundingClientRect().top-l.getBoundingClientRect().top)))];
 o.boxed=[...document.querySelectorAll('#ana .ana-tm-lens')].filter(l=>getComputedStyle(l).borderTopWidth!=='0px').length;
 o.air=getComputedStyle(document.getElementById('stage')).backgroundImage.slice(0,4);
 o.side=document.documentElement.scrollWidth>innerWidth;
 return o;}

async function frontPageGate(browser,FILE,ok,booted){
 for(const [w,h] of SIZES){
  const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600});
  const pg=await ctx.newPage(), errs=[];
  pg.on('pageerror',e=>errs.push(e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|net::ERR|favicon/i.test(m.text()))errs.push(m.text().slice(0,160));});
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
  for(const who of CASES){
   const at=w+' '+who+': ';
   try{
    await show(pg,who,'SUMMARY');
    const o=await pg.evaluate(frontProbe);
    /* TURNED OVER 1 January: the reading is page 4 and the birth sky is page 1 */
    await show(pg,who,'SUMMARY',1); const o1=await pg.evaluate(frontProbe);
    ['plate','marks','phase','want','rising','moon','sun'].forEach(k=>o[k]=o1[k]);
    ok(!o1.side&&!o1.over.length&&!o1.cut.length&&!o1.edge.length,at+'page 1 too, got '+JSON.stringify([o1.side,o1.over.slice(0,2),o1.cut.slice(0,2),o1.edge.slice(0,2)]));
    await show(pg,who,'SUMMARY');
    ok(o.white==='rgb(255, 255, 255)',at+'the page is white, got '+o.white);
    ok(!o.side,at+'no sideways scroll');
    ok(!o.over.length,at+'nothing overlaps, got '+JSON.stringify(o.over.slice(0,3)));
    ok(!o.cut.length,at+'nothing is cut, got '+JSON.stringify(o.cut.slice(0,3)));
    ok(!o.edge.length,at+'nothing touches the edge, got '+JSON.stringify(o.edge.slice(0,3)));
    if(who==='empty'){ok(o.unread&&!o.plate,at+'no birth, no plate, got '+JSON.stringify([o.unread,o.plate])); continue;}
    ok(o.name&&o.full.indexOf(o.name)===0&&o.date===o.today,at+'the masthead carries the name, the full name and today, got '+JSON.stringify([o.name,o.full,o.date]));
    ok(o.said>5&&!o.lost.length,at+'every sentence of the reading is on the page ('+o.said+'), lost '+JSON.stringify(o.lost.slice(0,3)));
    ok(o.defs>3&&!o.defLost.length&&!o.greyInColumn,at+'every definition is behind a word and out of the column ('+o.defs+'), lost '+o.defLost.length+', printed '+o.greyInColumn);
    ok(!o.added.length,at+'no number was added, got '+JSON.stringify(o.added));
    ok(!o.long.length,at+'no block runs long, got '+o.long.length+' '+JSON.stringify(o.long.slice(0,1)));
    /* CHANGED 2 January: the page stands in the square pop-up behind The
       Daily (ui/thedaily.js), too narrow for three columns at any screen */
    ok(o.cols===3&&o.across===1,at+'three columns, one under another, got '+o.cols+' across '+o.across);
    ok(o.bodyCols!==undefined&&o.uneven<=96,at+'the lead\'s columns balance, got '+o.bodyCols+' columns '+Math.round(o.uneven)+'px apart');
    const timed=who!=='Ana, no time';
    ok(o.plate&&o.marks===['moon','phase','sun'].concat(timed?['rising']:[]).filter(m=>m!=='moon'||o.moon).sort().join()&&!!o.rising===timed,
     at+'the plate draws what was read and no more, got '+o.marks+' rising '+o.rising);
    ok(o.phase!==null&&o.phase!==undefined&&Math.abs(o.phase-o.want)<0.2,at+'the moon\'s phase is the date\'s own, got '+o.phase+' against '+o.want);
    if(who==='Ana'&&w!==1280){
     const tip=await pg.evaluate(async()=>{const c=document.querySelector('.s-story [data-tip]'); if(!c)return null;
      c.scrollIntoView({block:'center'}); c.focus(); await new Promise(r=>setTimeout(r,900));
      const t=document.getElementById('tip'); return {say:c.getAttribute('data-tip'),got:t&&t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):''};});
     ok(tip&&tip.got.indexOf(tip.say)>=0,at+'focus on an underlined word opens its sentences');}
   }catch(e){ok(false,at+'threw '+String(e.message).split('\n')[0]);}}
  for(const who of ['Ana','Marcus','empty']){
   const at=w+' '+who+' analytics: ';
   try{
    await show(pg,who,'FIELD'); await pg.waitForTimeout(600);
    const room=await pg.evaluate(()=>getComputedStyle(document.getElementById('stage')).backgroundImage.slice(0,4));
    ok(w<600||room==='url(',at+'the Field has its atmosphere on a desk, got '+room);
    await show(pg,who,'ANALYTICS'); await pg.waitForTimeout(600);
    const a=await pg.evaluate(tilesProbe);
    ok(a.n>40&&!a.bad.length,at+'every tile fills to the percent it prints ('+a.n+'), got '+JSON.stringify(a.bad.slice(0,3)));
    ok(who==='empty'?a.filled<=1:a.filled>40,at+(who==='empty'?'an unread tile is an empty outline':'the tiles are filled')+', got '+a.filled);
    ok(!a.colour.length,at+'the outlines are the Field\'s own colours, got '+JSON.stringify(a.colour.slice(0,3)));
    ok(!a.small.length,at+'no tile text under 12px, got '+JSON.stringify(a.small.slice(0,3)));
    ok(!a.gaps.length&&!a.boxed,at+'lenses stand 24px apart with no box around the box, got '+JSON.stringify([a.gaps.slice(0,3),a.boxed]));
    ok(a.heads.length===1,at+'every title stands the same height over its tiles, got '+JSON.stringify(a.heads));
    ok((w<600||a.air==='url(')&&!a.side,at+'the atmosphere is behind it on a desk and nothing runs sideways, got '+a.air+' '+a.side);
   }catch(e){ok(false,at+'threw '+String(e.message).split('\n')[0]);}}
  ok(!errs.length,w+': no page or console error, got '+JSON.stringify(errs.slice(0,3)));
  await ctx.close();}}

module.exports={frontPageGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const {FULL_SIGHT,LCOL_SEED}=require('./seed.js');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000}); }catch(e){}
  await p.waitForTimeout(600);};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  browser.newContext=(orig=>async function(...a){const c=await orig.apply(browser,a);
   await c.addInitScript(LCOL_SEED); await c.addInitScript(FULL_SIGHT); return c;})(browser.newContext);
  console.log('\n=== the front page ===');
  try{ await frontPageGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
