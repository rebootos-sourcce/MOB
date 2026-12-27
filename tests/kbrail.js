#!/usr/bin/env node
/* ============================================================
   THE KNOWLEDGE BASE, round 6, held in a real browser. 20 December.

   env NODE_PATH=$(npm root -g) node tests/kbrail.js
   ATUNED_FILE=file   runs against another build, for checking the checker

   This replaces tests/kbtable.js, which held the tile table the page drew
   before round 6. The subject of that gate is gone by an approved design
   change (the owner, 20 December: "on the knowledge base, the left rail,
   everything is supposed to be stacked. In order... has like links side by
   side. That's not what I approve"; rules 249, 273 and 284), so its tile,
   tier, quotient column and rail assertions have nothing to hold. What
   carried over is carried over here: every law in HARM is on the page and
   no count is typed (the count is read off HARM), the opposite and the
   practice are the book's words from LAWREC, no film is claimed that does
   not exist, the alarm red is nowhere on the page, no E code is printed,
   and there is no horizontal scroll.

   WHAT IT HOLDS, from the comp (kb6_law and kb6_formula) and the rulings:

     the frame: left rail 24 to 324, the white card 340 to 1100, the Videos
     plate 1116 to 1416, all from y 120 to 884, at 1440 by 900;
     the rail's order: the formula, Coherence, Meta-Awareness, then the
     sections, Nature, Human Nature, Moral Integrity, Expression, the nine
     architectures, the instruments, and the laws in each in HARM's order;
     ONE column: in every open section no two law rows share a y, and all
     of them start on one left edge;
     an open section unfurls its laws, another one folds the first, and a
     press on the open one folds it;
     the centre shows the selected item's own text, for all 76: the name, the
     lead (HARM's d), the opposite and the practice (LAWREC's opp and co),
     and nothing else, no percent and no In you (rule 7);
     no warm ground anywhere: no background with R minus B of 6 or more and
     R above 215, on the page, in either state, or under the pop-up;
     every icon has its meaning on hover;
     Next walks HARM's order, Coherence handing on to the formula as in the comp;
     with no film there is no tile, no plate and no TBD, and the words fit from
     1920 to 360; with one, a press opens the pop-up in the
     Release pop-up's design, which closes on its button, its scrim and Esc;
     the type scale on the comp's own sizes (11, 13, 15, 20, 28).
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}};

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const pg=await browser.newPage({viewport:{width:1440,height:900}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(FILE,{waitUntil:'load'}); await booted(pg);
 await pg.evaluate(()=>{setTab(TAB.KNOW);});
 await pg.waitForTimeout(900);
 /* a pointer left over a header control would draw its tooltip over the page */
 await pg.mouse.move(720,520);

 const box=sel=>pg.evaluate(s=>{const e=document.querySelector(s); if(!e)return null; const b=e.getBoundingClientRect();
  return {x:Math.round(b.left),y:Math.round(b.top),w:Math.round(b.width),h:Math.round(b.height)};},sel);
 const settle=()=>pg.waitForTimeout(450);

 /* NO FILM, NO PLATE, 25 December, the creative review: a tile marked TBD opened an empty player. This is the page as it
    ships today, at five widths, before the films below are put in for the rest of this file */
 console.log('\nno film yet');
 ok(await pg.evaluate(()=>Object.keys(KBX_FILM).every(k=>/^\S+$/.test(KBX_FILM[k]))),'every film listed has an address');
 await pg.evaluate(()=>{window.__film=KBX_FILM; KBX_FILM={}; kbtPaintAll();});
 for(const [w,h] of [[1920,1080],[1440,900],[1180,820],[390,844],[360,740]]){
  await pg.setViewportSize({width:w,height:h}); await pg.waitForTimeout(700);
  for(const k of ['cq','E29','E76']){
   await pg.evaluate(x=>{kbxPick(x);},k); await pg.waitForTimeout(350);
   if(process.env.SHOTS)await (w<900?pg.locator('#kbxc'):pg).screenshot({path:process.env.SHOTS+'/kb-'+w+'-'+k+'.png'});
   const n=await pg.evaluate(()=>{const c=document.getElementById('kbxc'), b=c.getBoundingClientRect(), R=e=>e.getBoundingClientRect();
    const words=[...c.querySelectorAll('h1,p,.kbx-nm,.kbx-mx,.kbx-sub,.kbx-cl,.kbx-lb,.kbx-ic')].map(e=>{const g=document.createRange(); g.selectNodeContents(e); return e.classList.contains('kbx-ic')?R(e):g.getBoundingClientRect();});
    const nx=c.querySelector('.kbx-nx'), sq=c.querySelector('.kbx-seaq'), hit=(a,z)=>a.left<z.right-1&&z.left<a.right-1&&a.top<z.bottom-1&&z.top<a.bottom-1;
    return {plate:R(document.getElementById('kbxr')).width, tile:document.querySelectorAll('#kbxplay,.kbx-vtile').length, tbd:/TBD|to be made/i.test(document.getElementById('kbx').innerHTML),
     out:words.filter(r=>r.left<b.left-1||r.right>Math.min(b.right,innerWidth)+1).length, words:words.length, side:document.documentElement.scrollWidth<=innerWidth&&c.scrollWidth<=c.clientWidth+1,
     nx:!!nx&&!words.some(r=>hit(R(nx),r))&&R(nx).height>=44, sq:!!sq&&!words.some(r=>hit(R(sq),r)), wide:Math.round(innerWidth-b.right)};});
   ok(n.plate===0&&n.tile===0&&!n.tbd,w+' '+k+': no film tile, no Videos plate and no TBD: '+JSON.stringify(n));
   ok(n.words>3&&n.out===0&&n.side,w+' '+k+': every word is inside the card and the window: '+n.out+' of '+n.words+' out');
   ok(n.nx&&n.sq&&n.wide<=24,w+' '+k+': Next and SeaQ stand on the card and cover no word, and the reading runs to the margin: '+JSON.stringify(n));}
  if(w>=1440){await pg.evaluate(()=>{kbxPick('cq');}); await pg.waitForTimeout(300); ok(await pg.evaluate(()=>{const c=document.getElementById('kbxc'); return c.scrollHeight<=c.clientHeight+1;}),w+': the formula page and its Next fit the card, nothing cut at the foot');}
  if(w<=390)ok(await pg.evaluate(()=>{kbxPick('cq'); const c=[...document.querySelectorAll('.kbx-tm>div')].map(e=>e.getBoundingClientRect()); return c.length===3&&c[1].top>=c[0].bottom-1&&c[2].top>=c[1].bottom-1&&c.every(b=>Math.abs(b.left-c[0].left)<=1);}),w+': the three terms are stacked, one under the other');}
 await pg.evaluate(()=>{kbxPick('cq'); kbxPopOpen();});
 ok(await pg.evaluate(()=>!document.getElementById('kbxpop')),'with no film nothing opens a player');
 /* and one film brings the plate back for its own law and for no other */
 ok(await pg.evaluate(()=>{KBX_FILM={E29:'data:video/mp4;base64,AAAA'}; kbxPick('E29'); const on=!!document.getElementById('kbxplay')&&!document.getElementById('kbxr').hidden; kbxPick('E30'); return on&&!document.getElementById('kbxplay')&&document.getElementById('kbxr').hidden;}),'one film shows its tile on its own law, and only there');
 await pg.evaluate(()=>{KBX_FILM={cq:'data:video/mp4;base64,AAAA'}; HARM.forEach(e=>{KBX_FILM[e.c]='data:video/mp4;base64,AAAA';}); kbxPick('cq'); KBX.open='nature'; kbtPaintAll();});
 await pg.setViewportSize({width:390,height:844}); await pg.waitForTimeout(600);
 await pg.evaluate(()=>{kbxPopOpen();}); await pg.waitForTimeout(200);
 ok(await pg.evaluate(()=>{const p=document.getElementById('kbxpop').getBoundingClientRect(), v=document.querySelector('.kbx-vd').getBoundingClientRect(), n=document.querySelector('.kbx-nx').getBoundingClientRect(), t=document.querySelector('.kbx-vs').getBoundingClientRect(); return p.left>=0&&p.right<=innerWidth&&v.left>=p.left&&v.right<=p.right&&n.top>=t.bottom;}),'390: with a film the player fits the phone, and Next is under the film\'s name, not over it');
 await pg.evaluate(()=>{kbxPopClose(true); window.scrollTo(0,0);}); await pg.setViewportSize({width:1440,height:900}); await pg.waitForTimeout(700); await pg.mouse.move(720,520);

 console.log('\n1440 · the frame');
 ok(await pg.evaluate(()=>!!document.getElementById('kbx')),'the page is on the knowledge base tab');
 const L=await box('#kbxl'), C=await box('#kbxc'), R=await box('#kbxr');
 ok(L&&Math.abs(L.x-24)<=1&&L.w===300&&Math.abs(L.y-120)<=1&&Math.abs(L.y+L.h-884)<=1,'the rail is 24 to 324, y 120 to 884: '+JSON.stringify(L));
 ok(C&&Math.abs(C.x-340)<=1&&C.w===760&&Math.abs(C.y-120)<=1&&Math.abs(C.y+C.h-884)<=1,'the card is 340 to 1100, y 120 to 884: '+JSON.stringify(C));
 ok(R&&Math.abs(R.x-1116)<=1&&R.w===300&&Math.abs(R.y-120)<=1&&Math.abs(R.y+R.h-884)<=1,'the Videos plate is 1116 to 1416, y 120 to 884: '+JSON.stringify(R));
 ok(!(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth)),'no horizontal scroll');

 console.log('\nthe left out and the gone');
 const gone=await pg.evaluate(()=>({
  old:document.querySelectorAll('#know .kb-rg,#know .kb-row,#know .kbt-t,#know #kbt,#know #kbtrail,#know .kbt-hello,#know .kb-strip,#know #kbq,#know [data-kbseat]').length,
  hello:/Talk to Source AI/.test(document.getElementById('kbx').innerHTML.replace(/aria-label="Talk to Source AI"|data-tip-k="Talk to Source AI"/g,'')),
  pct:/\d\s*%/.test(document.getElementById('kbxc').textContent+document.getElementById('kbxr').textContent),
  inyou:/In you/i.test(document.getElementById('kbx').textContent),
  ecode:/\bE\d\d\b/.test(document.getElementById('kbx').textContent)}));
 ok(gone.old===0,'none of the old tile grid, the deck strip, the search field or the seat tiles is on the page: '+gone.old);
 ok(!gone.hello,'no old "Talk to Source AI" tile; the one door is the SeaQ pill');
 ok(!gone.pct,'no percent anywhere on the page (rule 7)');
 ok(!gone.inyou,'no "In you" line (rule 7)');
 ok(!gone.ecode,'no E code is printed');

 console.log('\nthe rail, in order');
 const rail=await pg.evaluate(()=>{
  const l=document.getElementById('kbxl');
  const seq=[...l.querySelectorAll('.kbx-f,.kbx-top .kbx-r1,.kbx-sh')].map(e=>e.classList.contains('kbx-f')?'FORMULA:'+e.getAttribute('data-kbx'):e.classList.contains('kbx-sh')?'SEC:'+e.querySelector('span').textContent:'ROW:'+e.getAttribute('data-kbx')+':'+e.querySelector('.kbx-n').textContent);
  const per=[...l.querySelectorAll('.kbx-s')].map(s=>({a:s.getAttribute('data-kbxs'),codes:[...s.querySelectorAll('[data-kbx]')].map(x=>x.getAttribute('data-kbx'))}));
  const want=a=>HARM.filter(e=>e.a===a).map(e=>e.c);
  return {seq,per:per.map(p=>({a:p.a,same:p.codes.join()===want(p.a).join(),n:p.codes.length,wn:want(p.a).length})),
   total:l.querySelectorAll('[data-kbx]').length, N:HARM.length,
   y:(()=>{const f=l.querySelector('.kbx-f').getBoundingClientRect().top,c=l.querySelector('.kbx-top .kbx-r1').getBoundingClientRect().top,s=l.querySelector('.kbx-sh').getBoundingClientRect().top;return f<c&&c<s;})()};});
 ok(rail.seq[0]==='FORMULA:cq','the formula is first, as a formula button');
 ok(rail.seq[1]==='ROW:E76:Coherence'&&rail.seq[2]==='ROW:E75:Meta-Awareness','then Coherence, then Meta-Awareness: '+rail.seq.slice(1,3));
 ok(rail.seq.slice(3).join('|')==='SEC:Nature|SEC:Human Nature|SEC:Moral Integrity|SEC:Expression|SEC:The nine architectures|SEC:The instruments','then the sections without "Laws of": '+rail.seq.slice(3).join(' | '));
 ok(rail.y,'the formula sits above the two, and the two above the sections');
 ok(rail.per.every(p=>p.same&&p.n===p.wn),'every section lists its laws in HARM\'s own order, none missing: '+rail.per.map(p=>p.a+' '+p.n).join(', '));
 ok(rail.total===rail.N+1,'the rail holds the formula and every law in HARM, '+rail.total+' for '+rail.N+' laws');
 ok(await pg.evaluate(()=>document.getElementById('kbxl').querySelector('.kbx-lt').textContent==='Knowledge base'),'the rail is headed "Knowledge base"');
 const eq=await pg.evaluate(()=>{const f=document.querySelector('.kbx-f'); return {t:f.textContent.replace(/\s+/g,' ').trim(), frac:!!f.querySelector('.kbx-fr'), h:Math.round(f.getBoundingClientRect().height)};});
 ok(eq.frac&&/^Coherence\s*=\s*Integrity\s*×\s*Intention\s*Resistance$/.test(eq.t),'the formula is a formula, a fraction, and not a written-out sentence: '+eq.t);
 ok(eq.h===60,'the formula button is 60 tall: '+eq.h);

 console.log('\nunfurl, fold, and one column');
 const folds=async()=>pg.evaluate(()=>[...document.querySelectorAll('.kbx-s')].map(s=>({a:s.getAttribute('data-kbxs'),open:s.classList.contains('open'),aria:s.querySelector('.kbx-sh').getAttribute('aria-expanded'),h:Math.round(s.querySelector('.kbx-sbi').getBoundingClientRect().height)})));
 let f=await folds();
 ok(f.filter(s=>s.open).length===1&&f[0].open&&f[0].h>100,'the page opens with one section unfurled, Nature: '+f.map(s=>s.a+(s.open?'*':'')+s.h).join(' '));
 ok(f.filter(s=>!s.open).every(s=>s.h===0&&s.aria==='false'),'the others are folded to nothing');
 const col=async()=>pg.evaluate(()=>{
  const rows=[...document.querySelectorAll('.kbx-s.open .kbx-r1')].map(r=>r.getBoundingClientRect());
  const ys=rows.map(b=>Math.round(b.top));
  return {n:rows.length,uniq:new Set(ys).size,lefts:new Set(rows.map(b=>Math.round(b.left))).size,
   steps:ys.slice(1).every((y,i)=>y-ys[i]===28),
   /* every law row on the whole rail, open or not, that has height: none shares a y with another */
   allY:(()=>{const v=[...document.querySelectorAll('.kbx-r1')].filter(r=>r.getBoundingClientRect().height>0).map(r=>Math.round(r.getBoundingClientRect().top)); return v.length===new Set(v).size;})()};});
 for(const a of ['human','spirit','express','emotion','measure','nature']){
  await pg.click('.kbx-s[data-kbxs="'+a+'"] .kbx-sh'); await settle();
  f=await folds(); const n=(await pg.evaluate(x=>HARM.filter(e=>e.a===x).length,a));
  ok(f.filter(s=>s.open).length===1&&f.find(s=>s.a===a).open,a+': pressing a section unfurls it and folds the one that was open');
  const c=await col();
  ok(c.n===n&&c.uniq===n,a+': one column, '+n+' laws on '+c.uniq+' different y positions');
  ok(c.lefts===1,a+': every law starts on one left edge');
  ok(c.steps,a+': the laws step down at 28 px, chained in one line');
  ok(c.allY,a+': no two law rows on the rail share a y');
 }
 await pg.click('.kbx-s[data-kbxs="nature"] .kbx-sh'); await settle();
 f=await folds(); ok(f.every(s=>!s.open&&s.h===0),'pressing the open section folds it, and then none is open');
 await pg.click('.kbx-s[data-kbxs="nature"] .kbx-sh'); await settle();

 console.log('\nthe centre, for every item');
 const all=await pg.evaluate(()=>['cq'].concat(HARM.map(e=>e.c)));
 const bad=[]; let checked=0;
 for(const c of all){
  await pg.evaluate(x=>kbxPick(x),c); await pg.waitForTimeout(400);
  const r=await pg.evaluate(()=>{
   const card=document.getElementById('kbxc'), e=KBX.sel==='cq'?null:HARM.filter(x=>x.c===KBX.sel)[0];
   const rec=e&&typeof lawRecOf==='function'?lawRecOf(e.c):null, end=t=>/[.!?]$/.test(String(t).trim())?String(t).trim():String(t).trim()+'.';
   /* on the nine architectures the block holds the feeling itself, so it is not called the opposite */
   const ol=e&&e.a==='emotion'?'When it is held':'Opposite';
   const h1=card.querySelector('h1'), ld=card.querySelector('.kbx-ld'), lbs=[...card.querySelectorAll('.kbx-lb')].map(x=>x.textContent);
   const ps=[...card.querySelectorAll('.kbx-pr p')].map(x=>x.textContent);
   if(!e)return {formula:true,h1:h1&&h1.textContent,hero:!!card.querySelector('.kbx-hero svg'),terms:card.querySelectorAll('.kbx-tm>div').length,
    nums:[...card.querySelectorAll('.kbx-tm>div')].map(x=>x.getAttribute('data-tip')||'').join(' '),printed:card.querySelector('.kbx-tm').textContent.trim(),nL:SI.length,nA:NODES.length,lift:String(LIFT_R)};
   const nm=e.c==='E74'?'Coherence, the instrument':e.t;
   return {name:h1&&h1.textContent===nm, lead:ld&&ld.textContent===e.d,
    opp:(rec&&rec.opp)?(lbs.indexOf(ol)>=0&&ps[lbs.indexOf(ol)]===end(rec.opp)):lbs.indexOf(ol)<0,
    co:(rec&&rec.co)?(lbs.indexOf('Practice')>=0&&ps[lbs.indexOf('Practice')]===end(rec.co)):lbs.indexOf('Practice')<0,
    onlyThose:lbs.every(l=>l===ol||l==='Practice'),
    mark:!!card.querySelector('.kbx-ic svg path'),
    eyebrow:(card.querySelector('.kbx-ey')||{}).textContent,
    fam:e.a==='meta'?'The frame':String(HARM_AX[e.a]).replace(/^Laws of /,''),
    rail:document.querySelector('.kbx-l [data-kbx="'+e.c+'"]').classList.contains('on'),
    onlyOne:document.querySelectorAll('.kbx-l .on').length===1,
    visible:(()=>{const r=document.querySelector('.kbx-l [data-kbx="'+e.c+'"]').getBoundingClientRect(),l=document.getElementById('kbxl').getBoundingClientRect();return r.top>=l.top-1&&r.bottom<=l.bottom+1;})()};});
  checked++;
  if(r.formula){
   ok(r.h1==='The coherence formula','the formula page is headed "The coherence formula"');
   ok(r.hero,'the formula page draws its picture');
   ok(r.terms===3,'and its three terms: intention, integrity, resistance');
   ok(r.printed==='IntentionIntegrityResistance','each a name alone on the page, its sum one press away: '+r.printed);
   ok(r.nums.indexOf('210')>=0&&r.nums.indexOf('1\u2026'+r.nL)>=0&&r.nL*10===210,'the integrity term counts the laws the engine holds: 1 to '+r.nL+' over '+r.nL*10);
   ok(r.nums.indexOf('/ '+r.nA)>=0||r.nums.indexOf('\u2215 '+r.nA)>=0,'the resistance term divides by the addresses the engine holds: '+r.nA);
   ok(r.nums.indexOf(r.lift)>=0,'and the lift is the engine\'s own, '+r.lift);
   continue;}
  if(!(r.name&&r.lead&&r.opp&&r.co&&r.onlyThose&&r.mark&&r.rail&&r.onlyOne&&r.eyebrow===r.fam)||!r.visible)bad.push(c+' '+JSON.stringify(r));
 }
 ok(checked===all.length,'every one of the '+(all.length)+' items was pressed');
 ok(bad.length===0,'each law\'s centre is its own name, mark, lead (HARM d), opposite and practice (LAWREC), is lit on the rail and is in view'+(bad.length?': '+bad.slice(0,3).join(' || '):''));
 await pg.evaluate(()=>kbxPick('E29')); await settle();
 const t=await pg.evaluate(()=>document.getElementById('kbxc').innerText.replace(/\s+/g,' ').trim());
 ok(/^MORAL INTEGRITY Truth The body knows before the mind admits it\./.test(t)&&/OPPOSITE Deception\. The nerve registering the falsity before the word arrives\. PRACTICE Word, body, and action carrying the same signal\./.test(t),'Truth reads as the comp reads: '+t.slice(0,120));
 await pg.evaluate(()=>kbxPick('E76')); await settle();
 ok(await pg.evaluate(()=>/^THE FRAME Coherence The destination state/.test(document.getElementById('kbxc').innerText.replace(/\s+/g,' ').trim())),'Coherence is under "The frame"');
 await pg.evaluate(()=>kbxPick('E74')); await settle();
 ok(await pg.evaluate(()=>document.querySelector('#kbxc h1').textContent==='Coherence, the instrument'&&document.querySelector('.kbx-s.open').getAttribute('data-kbxs')==='measure'),'the instrument named Coherence is told apart from the frame\'s, and opens its own section');

 console.log('\nNext, and the top search');
 await pg.evaluate(()=>kbxPick('E01')); await settle();
 ok(await pg.evaluate(()=>/^Next: All Is Motion/.test(document.querySelector('.kbx-nx').textContent)),'Next after All Is One is All Is Motion');
 await pg.click('.kbx-nx'); await settle();
 ok(await pg.evaluate(()=>KBX.sel==='E02'&&document.querySelector('#kbxc h1').textContent==='All Is Motion'),'pressing Next opens it');
 const NH=await pg.evaluate(()=>HARM.length);
 /* Next follows the RAIL's order, not the data's: the formula, Coherence, Meta-Awareness, then each
    section's laws top to bottom. Walked from the formula every step is new, it passes every law once
    and only the very last hands back to the formula. */
 const chain=await pg.evaluate(()=>{let c='cq',seen=[],i=0; do{seen.push(c); c=kbxNextOf(c);}while(c!=='cq'&&i++<400); return seen;});
 ok(chain.length===NH+1&&new Set(chain).size===NH+1,'Next, walked on from the formula, passes the formula and every law once, never a repeat: '+chain.length+' stops');
 ok(chain[1]==='E76'&&chain[2]==='E75','the walk goes formula, Coherence, Meta-Awareness: '+chain.slice(0,3));
 const railOrder=await pg.evaluate(()=>{const o=[];document.querySelectorAll('#kbxl [data-kbx]').forEach(x=>o.push(x.getAttribute('data-kbx')));return o;});
 ok(railOrder.join()===chain.join(),'and it is exactly the order the rail draws them in top to bottom');
 ok(await pg.evaluate(c=>kbxNextOf(c)==='cq'&&kbxNextOf('cq')==='E76'&&kbxNextOf('E75')!=='E76',chain[chain.length-1]),'only the last hands back to the formula; the formula hands to Coherence, and Meta-Awareness goes on, not back');
 ok(await pg.evaluate(()=>{kbxPick('E75'); return /^Next: (?!Coherence)/.test(document.querySelector('.kbx-nx').textContent);}),'Meta-Awareness\'s Next does not name Coherence');
 ok(await pg.evaluate(()=>{kbxPick(HARM.filter(function(h){return kbxNextOf(h.c)==='cq';})[0].c); return /^Next: The coherence formula/.test(document.querySelector('.kbx-nx').textContent);}),'the last law\'s Next is spelled as the page title, The coherence formula');
 ok(await pg.evaluate(()=>kbxFind('truth')==='E29'&&kbxFind('zzzz')===null),'the top search finds a law by its name and says nothing for a word no law holds');

 console.log('\nno warm ground');
 const warm=async lbl=>{
  const w=await pg.evaluate(()=>{const out=[];
   const els=[document.documentElement,document.body,...document.querySelectorAll('body *')];
   for(const e of els){const r=e.getBoundingClientRect(); if(e!==document.body&&e!==document.documentElement&&(r.width===0||r.height===0))continue;
    const cs=getComputedStyle(e); if(cs.display==='none'||cs.visibility==='hidden')continue;
    const m=cs.backgroundColor.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/); if(!m)continue;
    const R=+m[1],B=+m[3],A=m[4]===undefined?1:+m[4];
    if(A>0.05&&R-B>=6&&R>215)out.push((e.id||e.className||e.tagName).toString().slice(0,40)+' '+cs.backgroundColor);}
   return out.slice(0,6);});
  ok(w.length===0,lbl+': no background with R minus B of 6 or more and R above 215'+(w.length?': '+w.join(' ; '):''));};
 await pg.evaluate(()=>kbxPick('cq')); await settle(); await warm('the formula page');
 await pg.evaluate(()=>kbxPick('E29')); await settle(); await warm('a law page');
 const gnd=await pg.evaluate(()=>[document.body,document.getElementById('stage'),document.getElementById('know'),document.getElementById('kbxc'),document.getElementById('kbxr')].map(e=>e?getComputedStyle(e).backgroundColor+'|'+getComputedStyle(e).backgroundImage:'-'));
 ok(gnd[0]==='rgb(255, 255, 255)|none'||/^rgb\(255, 255, 255\)/.test(gnd[0]),'the page ground is white: '+gnd[0]);
 ok(/rgba\(0, 0, 0, 0\)|transparent/.test(gnd[1].split('|')[0]),'the stage draws no card of its own under the knowledge base: '+gnd[1]);
 ok(gnd[3].split('|')[0]==='rgb(255, 255, 255)','the centre card is white: '+gnd[3]);
 ok(/#?EEF1F2|rgb\(238, 241, 242\)/i.test(gnd[4])&&/DDE6EA|221, 230, 234/i.test(gnd[4]),'the Videos plate is the Insight plate, #EEF1F2 to #DDE6EA: '+gnd[4]);
 const plate=await pg.evaluate(()=>getComputedStyle(document.getElementById('kbxr')).boxShadow);
 ok(/176, 200, 214/.test(plate)&&/inset/.test(plate),'with the blue edge #B0C8D6 inset: '+plate.slice(0,70));

 console.log('\nevery icon says what it is');
 const tips=await pg.evaluate(()=>{
  const need=[...document.querySelectorAll('#kbx .kbx-d,#kbx .kbx-ic,#kbx .kbx-pl,#kbx .kbx-cv,#kbx svg')];
  const miss=need.filter(e=>{const h=e.closest('[data-tip],[title],[aria-label][data-tip-k]');return !h||!(h.getAttribute('data-tip')||h.getAttribute('title')||'').trim();}).length;
  const rows=[...document.querySelectorAll('.kbx-r1,.kbx-sh,.kbx-f,.kbx-nx,#kbxplay,.kbx-seaq')];
  const miss2=rows.filter(h=>!(h.getAttribute('data-tip')||'').trim()||!(h.getAttribute('data-tip-k')||'').trim()).length;
  return {n:need.length,miss,rows:rows.length,miss2};});
 ok(tips.n>=NH&&tips.miss===0,'every one of '+tips.n+' icons sits in something that names it on hover: '+tips.miss+' without');
 ok(tips.miss2===0,'every row, section head, button and the pill carries a name and a line: '+tips.miss2+' of '+tips.rows+' without');
 ok(await pg.evaluate(()=>{const e=document.querySelector('.kbx-r1[data-kbx="E29"]'); return e.getAttribute('data-tip-k')==='Truth'&&e.getAttribute('data-tip')===HARM.filter(x=>x.c==='E29')[0].d;}),'a law\'s hover is its name and what it says, from HARM');
 /* and the tooltip actually shows, by the real hover */
 await pg.hover('.kbx-r1[data-kbx="E30"]'); await pg.waitForTimeout(700);
 ok(await pg.evaluate(()=>{const t=document.querySelector('.tip.on, .tip[data-on], .tip');return !!t&&/Transparency/.test(t.textContent);}),'hovering a law row draws the tooltip with its name');
 await pg.mouse.move(720,520);

 console.log('\nVideos');
 const vid=await pg.evaluate(()=>{const r=document.getElementById('kbxr'); return {
  head:(r.querySelector('.kbx-vt')||{}).textContent,
  name:(r.querySelector('.kbx-vn')||{}).textContent, sub:(r.querySelector('.kbx-vs')||{}).textContent,
  tile:(()=>{const b=r.querySelector('.kbx-vtile').getBoundingClientRect(); return Math.round(b.width)+'x'+Math.round(b.height);})(),
  pill:!!r.querySelector('.sum-hello.kbx-seaq'), pillName:(r.querySelector('.kbx-seaq')||{getAttribute:()=>''}).getAttribute('aria-label'), pillIcon:!!r.querySelector('.kbx-seaq svg.cqi'),
  next:(r.querySelector('.kbx-nx')||{}).textContent};});
 ok(vid.head==='Videos','the plate is headed Videos');
 ok(vid.name==='Truth'&&vid.sub==='The film of this law','the film is named for the open law: '+vid.name+' / '+vid.sub);
 ok(vid.tile==='260x146','the tile is 260 by 146: '+vid.tile);
 ok(vid.pill&&vid.pillName==='SeaQ'&&vid.pillIcon,'the SeaQ button is the one Source AI door, named SeaQ and wearing the lens icon ('+vid.pillName+')');
 ok(/^Next: Transparency/.test(vid.next),'Next names the next law: '+vid.next);
 ok(await pg.evaluate(()=>{kbxPick('cq'); return document.querySelector('#kbxr .kbx-vs').textContent==='The film'&&document.querySelector('#kbxr .kbx-vn').textContent==='The coherence formula'&&/^Next: Coherence/.test(document.querySelector('.kbx-nx').textContent);}),'the formula\'s film says "The film" and Next goes to Coherence');
 await pg.evaluate(()=>kbxPick('E29')); await settle();
 const innerWidth0=1440, innerHeight0=900;
 const plateH0=await pg.evaluate(()=>Math.round(document.getElementById('kbxr').getBoundingClientRect().height));
 /* ONLY ON A PRESS, 25 December: his ruling of 22 December took the pop-ups that came by themselves off the page, so every
    law is opened, the film is pointed at and focused, and the page is left alone, and none of it opens anything */
 const alone=await pg.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)), up=()=>document.querySelectorAll('#kbxpop,#kbxpopw').length, ks=[...new Set([...document.querySelectorAll('[data-kbx]')].map(e=>e.getAttribute('data-kbx')))]; let n=0;
  for(const k of ks){kbxPick(k); await w(30); n+=up();}
  setTab(TAB.FIELD); await w(200); setTab(TAB.KNOW); await w(300); n+=up(); kbxPick('E29'); await w(100);
  document.getElementById('kbxplay').focus(); await w(100); n+=up(); document.activeElement.blur(); return {n,ks:ks.length};});
 await pg.hover('#kbxplay'); await pg.waitForTimeout(3000);
 ok(alone.n===0&&alone.ks>20&&await pg.evaluate(()=>!document.getElementById('kbxpop')),'the film never opens by itself: '+alone.ks+' pages opened, the film pointed at, focused and left three seconds, '+alone.n+' pop-ups');
 await pg.mouse.move(720,520); await settle();
 await pg.click('#kbxplay'); await settle();
 const pop=await pg.evaluate(()=>{const d=document.getElementById('kbxpop'); if(!d)return null; const b=d.getBoundingClientRect(), s=document.getElementById('kbxscrim').getBoundingClientRect(), v=d.querySelector('.kbx-vd').getBoundingClientRect();
  return {role:d.getAttribute('role'),modal:d.getAttribute('aria-modal'),title:d.querySelector('.kbx-ptt').textContent,src:d.querySelector('video.kbx-vd').getAttribute('src'),still:d.querySelector('video.kbx-vd').paused,
   x:Math.round(b.left),y:Math.round(b.top),w:Math.round(b.width),h:Math.round(b.height),scrim:Math.round(s.width)+'x'+Math.round(s.height),
   scrimBg:getComputedStyle(document.getElementById('kbxscrim')).backgroundColor,plateL:Math.round(document.getElementById('kbxr').getBoundingClientRect().left),plateH:Math.round(document.getElementById('kbxr').getBoundingClientRect().height),vw:Math.round(v.width),vh:Math.round(v.height),
   say:d.querySelector('.kbx-pp').textContent,focus:document.activeElement&&document.activeElement.id,
   bg:getComputedStyle(d).backgroundImage.slice(0,70),edge:getComputedStyle(d).boxShadow.slice(0,40)};});
 ok(pop&&pop.role==='dialog'&&pop.modal==='true','a press on the film opens a pop-up dialog');
 ok(pop&&pop.title==='Truth'&&/^data:video/.test(pop.src)&&pop.still,'titled for the law, with that law\'s film in the player, waiting to be played');
 ok(pop&&pop.w===798&&pop.y===120&&pop.h===764&&pop.x+pop.w<=pop.plateL-16&&pop.x>=302,'the plate is 798 wide from y 120, and stops 16 or more before the Videos plate: '+JSON.stringify(pop&&[pop.x,pop.y,pop.w,pop.h]));
 ok(pop&&pop.plateH===plateH0,'the Videos plate keeps its height while the pop-up is open: '+plateH0+' / '+(pop&&pop.plateH));
 ok(pop&&pop.vw===742&&pop.vh===417,'the player is 742 by 417: '+(pop&&pop.vw+'x'+pop.vh));
 ok(pop&&pop.scrim===innerWidth0+'x'+innerHeight0&&/27, 23, 20/.test(pop.scrimBg),'the whole window dims under it, the header too: '+(pop&&pop.scrim+' '+pop.scrimBg));
 ok(pop&&/EEF1F2|238, 241, 242/i.test(pop.bg)&&/176, 200, 214/.test(pop.edge),'in the Insight plate\'s own colours, the Release pop-up\'s plate');
 const TRUTH_D=await pg.evaluate(()=>HARM.filter(x=>x.c==='E29')[0].d);
 ok(pop&&pop.say===TRUTH_D,'the law\'s own text sits under the player');
 ok(pop&&pop.focus==='kbxclose','focus lands on the close button');
 await warm('under the pop-up');
 await pg.keyboard.press('Escape'); await settle();
 ok(await pg.evaluate(()=>!document.getElementById('kbxpop')),'Esc closes the pop-up');
 await pg.click('#kbxplay'); await settle(); await pg.click('#kbxclose'); await settle();
 ok(await pg.evaluate(()=>!document.getElementById('kbxpop')),'the close button closes it');
 await pg.click('#kbxplay'); await settle(); await pg.mouse.click(60,500); await settle();
 ok(await pg.evaluate(()=>!document.getElementById('kbxpop')),'a press on the dimmed page closes it');
 ok(await pg.evaluate(()=>KBX.sel==='E29'),'and the page waits where it was');

 console.log('\nthe type, on the comp\'s own sizes');
 const ty=await pg.evaluate(()=>{const f=(s,i=0)=>{const e=document.querySelectorAll(s)[i]; if(!e)return null; const c=getComputedStyle(e); return c.fontFamily.split(',')[0].trim()+' '+c.fontSize+'/'+c.lineHeight+' '+c.fontWeight+' '+c.color;};
  kbxPick('E29');
  return {lt:f('.kbx-lt'),row:f('.kbx-r1 .kbx-n'),on:f('.kbx-r1.on .kbx-n'),sh:f('.kbx-sh span'),eq:f('.kbx-eq'),ey:f('.kbx-ey'),h1:f('.kbx-p h1'),ld:f('.kbx-ld'),lb:f('.kbx-lb'),pr:f('.kbx-pr p'),vt:f('.kbx-vt'),vn:f('.kbx-vn'),vs:f('.kbx-vs'),nx:f('.kbx-nx')};});
 ok(ty.lt==='Onest 11px/14px 600 rgb(111, 103, 95)','the rail label is Onest 11/14 600: '+ty.lt);
 ok(ty.row==='Onest 13px/18px 500 rgb(27, 23, 20)','a rail row is 13/18 500: '+ty.row);
 ok(ty.on==='Onest 13px/18px 600 rgb(255, 255, 255)','the open row is 13/18 600 white: '+ty.on);
 ok(/^Onest 13px\/18px (500|600) /.test(ty.sh),'a section head is 13/18: '+ty.sh);
 ok(/^Onest 15px\/18px 600 /.test(ty.eq),'the formula button is 15/18 600: '+ty.eq);
 ok(ty.ey==='Onest 11px/14px 600 rgb(111, 103, 95)','the eyebrow is 11/14 600: '+ty.ey);
 ok(ty.h1==='Onest 28px/34px 600 rgb(27, 23, 20)','the name is 28/34 600: '+ty.h1);
 /* CHANGED 21 December, owner ruling: thin and light type a smidge thicker, text 400 to 450 */
ok(ty.ld==='Onest 20px/30px 450 rgb(27, 23, 20)','the lead is 20/30 450: '+ty.ld);
 ok(ty.lb==='Onest 11px/14px 600 rgb(111, 103, 95)'&&ty.pr==='Onest 15px/22px 450 rgb(27, 23, 20)','Opposite and Practice are an 11/14 label over 15/22 text: '+ty.lb+' / '+ty.pr);
 ok(ty.vt==='Onest 20px/26px 500 rgb(27, 23, 20)','"Videos" is 20/26 500: '+ty.vt);
 ok(ty.vn==='Onest 15px/20px 600 rgb(27, 23, 20)'&&/^Onest 13px\/18px 450 rgb\(87, 80, 74\)$/.test(ty.vs),'the film\'s name is 15/20 600 and its line 13/18: '+ty.vn+' / '+ty.vs);
 ok(/^Onest 16px\/\S+ 500 rgb\(255, 255, 255\)$/.test(ty.nx),'Next is 16 500 white: '+ty.nx);
 const geo=await pg.evaluate(()=>{const r=s=>{const e=document.querySelector(s).getBoundingClientRect();return [Math.round(e.left),Math.round(e.top),Math.round(e.width),Math.round(e.height)].join(',');};
  return {row:r('.kbx-top .kbx-r1'),disc:r('.kbx-top .kbx-d'),sh:r('.kbx-sh'),ic:r('.kbx-ic'),nx:r('.kbx-nx'),vtile:r('.kbx-vtile'),ld:r('.kbx-ld')};});
 ok(/,28$/.test(geo.row),'a rail row is 28 tall: '+geo.row);
 ok(/,22,22$/.test(geo.disc),'its disc is 22: '+geo.disc);
 ok(/,30$/.test(geo.sh),'a section head is 30 tall: '+geo.sh);
 ok(/,56,56$/.test(geo.ic),'the page\'s mark sits in a 56 disc: '+geo.ic);
 ok(/,48$/.test(geo.nx),'Next is 48 tall: '+geo.nx);

 /* the review's defects, asserted where they landed */
 const rv=await pg.evaluate(()=>{kbxPick('cq'); const nm=[...document.querySelectorAll('.kbx-nm')].map(e=>getComputedStyle(e).fontWeight);
  const g=document.querySelector('.kbx-seaq svg.cqi').getBoundingClientRect(), pl=document.querySelector('.kbx-seaq').getBoundingClientRect(), tk=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk'))||1;
  return {nm:nm.join(),g:(Math.round(g.width*2)/2)+'x'+(Math.round(g.height*2)/2),want:(Math.round(22*tk*2)/2)+'x'+(Math.round(22*tk*2)/2),n:document.querySelectorAll('.kbx-nm').length};});
 ok(rv.n===3&&rv.nm==='600,600,600','INTENTION, INTEGRITY and RESISTANCE are weight 600: '+rv.nm);
 ok(rv.g===rv.want,'the SeaQ icon is 22 by 22 at this size (22 times --tk, rule 303): '+rv.g+' wants '+rv.want);
 const nxb=await pg.evaluate(()=>{kbxPick('E76'); const n=document.querySelector('.kbx-nx').getBoundingClientRect(), p=document.getElementById('kbxr').getBoundingClientRect(); const sp=getComputedStyle(document.querySelector('.kbx-nx span'));return {l:n.left-p.left,r:p.right-n.right,ff:sp.fontFamily,fs:sp.fontSize};});
 ok(nxb.l>=20-1&&nxb.r>=20-1&&/Onest/.test(nxb.ff),'Next sits inside the plate\'s 20 padding and its arrow is Onest: '+JSON.stringify(nxb));
 const tipGone=await pg.evaluate(()=>{const r=document.querySelector('.kbx-r1[data-kbx="E29"]'); TIP.showAt?0:0; TIP.show(r); r.click(); return new Promise(res=>setTimeout(()=>{const t=document.getElementById('tip'); res(!t||!t.classList.contains('on')&&t.getAttribute('aria-hidden')!=='false');},250));});
 ok(tipGone,'a law\'s tooltip is shut by the press that opens the law');

 console.log('\n1920 · the frame is the Field\'s');
 await pg.setViewportSize({width:1920,height:1080}); await pg.waitForTimeout(900);
 await pg.evaluate(()=>{kbxPick('E29');}); await pg.waitForTimeout(500);
 const fr9=await pg.evaluate(()=>{const r=id=>{const b=document.getElementById(id).getBoundingClientRect();return [Math.round(b.left),Math.round(b.right),Math.round(b.top),Math.round(b.bottom)];};
  const cs=getComputedStyle(document.documentElement); const u=parseFloat(getComputedStyle(document.querySelector('.kbx')).gridTemplateColumns.split(' ')[0]);
  return {l:r('kbxl'),c:r('kbxc'),r:r('kbxr'),fr:parseFloat(getComputedStyle(document.querySelector('.kbx')).gridTemplateColumns.split(' ')[2]),sw:document.documentElement.scrollWidth,iw:innerWidth};});
 ok(fr9.l[0]===24&&fr9.r[1]===1896&&fr9.sw<=fr9.iw,'at 1920 the rail starts at 24 and the Videos plate ends at 1896, the window\'s margin, no empty strip: '+JSON.stringify(fr9));
 ok(fr9.c[0]===fr9.l[1]+16&&fr9.r[0]===fr9.c[1]+16,'the centre takes the rest between the two rails: '+JSON.stringify(fr9));
 await pg.evaluate(()=>{kbxPopOpen();}); await pg.waitForTimeout(300);
 const pp=await pg.evaluate(()=>{const p=document.getElementById('kbxpop').getBoundingClientRect(), s=document.getElementById('kbxscrim').getBoundingClientRect(), r=document.getElementById('kbxr').getBoundingClientRect();return {pr:Math.round(p.right),rl:Math.round(r.left),sx:s.left,sy:s.top,sw:s.width,sh:s.height,plateH:Math.round(r.height)};});
 ok(pp.pr<=pp.rl-16,'at 1920 the pop-up stops before the Videos plate: '+pp.pr+' / '+pp.rl);
 ok(pp.sx===0&&pp.sy===0&&pp.sw===1920&&pp.sh===1080,'the scrim covers the whole window, header included: '+JSON.stringify(pp));
 ok(pp.plateH===944,'and the Videos plate is still 944 tall: '+pp.plateH);
 await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
 await pg.evaluate(()=>{kbxPick('E29');}); await pg.waitForTimeout(300);
 const fade=await pg.evaluate(()=>{const l=document.getElementById('kbxl'); l.scrollTop=0; l.dispatchEvent(new Event('scroll')); const top=l.classList.contains('more')||l.scrollHeight<=l.clientHeight; l.scrollTop=l.scrollHeight; l.dispatchEvent(new Event('scroll')); return {fitsOrFade:top, atFootClear:!l.classList.contains('more'), last:(function(){const h=[...l.querySelectorAll('.kbx-sh')].pop().getBoundingClientRect(), lb=l.getBoundingClientRect(); return h.bottom<=lb.bottom+1;})()};});
 ok(fade.fitsOrFade&&fade.atFootClear&&fade.last,'the rail either fits or fades its foot while more is below, and its last heading is reachable: '+JSON.stringify(fade));
 /* ROUND 7, the centre's use of its width (owner, 21 December: "The center column format for the Embody is
    terrible use of space"). At 1920 the card is 1100 and the article held a 664 strip of it. The comp sets
    its column 48 in from each side of a 760 card; the same 48 on a 1100 card is 1004. */
 console.log('\n1920 · the centre uses its width');
 const cgeo=()=>pg.evaluate(()=>{const R=s=>{const e=document.querySelector(s); if(!e)return null; const b=e.getBoundingClientRect(); return {l:b.left,r:b.right,t:b.top,b:b.bottom,w:b.width,h:b.height};};
  const fs=s=>{const e=document.querySelector(s); return e?parseFloat(getComputedStyle(e).fontSize):null;};
  const card=document.getElementById('kbxc'), tk=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tk'))||1;
  const tx=s=>{const e=document.querySelector(s); if(!e)return null; const cs=getComputedStyle(e); return e.getBoundingClientRect().width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);};
  let z=false; for(let e=card;e;e=e.parentElement){const cs=getComputedStyle(e); if((cs.zoom&&cs.zoom!=='1')||(cs.transform&&cs.transform!=='none'&&cs.transform!=='matrix(1, 0, 0, 1, 0, 0)'))z=true;}
  return {tk,card:R('#kbxc'),hero:R('.kbx-hero'),svg:R('.kbx-hero svg'),tm:R('.kbx-tm'),cl:R('.kbx-cl'),df:R('.kbx-df'),clText:tx('.kbx-cl'),
   cells:[...document.querySelectorAll('.kbx-tm>div')].map(e=>{const b=e.getBoundingClientRect(); return {l:b.left,w:b.width};}),
   ey:R('.kbx-ey'),hd:R('.kbx-hd'),ld:R('.kbx-ld'),prs:[...document.querySelectorAll('.kbx-pr')].map(e=>{const b=e.getBoundingClientRect(); return {l:b.left,r:b.right,t:b.top,b:b.bottom};}),
   f:{h1:fs('.kbx-fp h1')||fs('.kbx-p h1'),df:fs('.kbx-df'),cl:fs('.kbx-cl'),nm:fs('.kbx-nm'),ld:fs('.kbx-ld'),prp:fs('.kbx-pr p')},
   cover:card.scrollWidth<=card.clientWidth+1,zoomed:z};});
 await pg.evaluate(()=>{kbxPick('cq');}); await pg.waitForTimeout(500);
 const F9=await cgeo(), g9=F9.card.l+48;
 ok(F9.tk>1.069&&F9.tk<1.071,'--tk is 1.07 at 1920: '+F9.tk);
 ok(Math.abs(F9.hero.l-g9)<=1&&Math.abs(F9.card.r-F9.hero.r-48)<=1&&Math.abs(F9.hero.w-1004)<=1,'the formula page\'s picture runs the card 48 in from each side, 1004 wide, as the comp sets its column: '+JSON.stringify(F9.hero));
 ok(Math.abs(F9.tm.l-F9.hero.l)<=1&&Math.abs(F9.tm.r-F9.hero.r)<=1&&Math.abs(F9.cl.l-F9.hero.l)<=1&&Math.abs(F9.cl.r-F9.hero.r)<=1,'the picture, the three terms and the closing rule share one left and one right edge');
 /* CHANGED 25 December, owner ruling: "half as tall but equally as wide" (was 664 to 248) */
 ok(Math.abs(F9.hero.w/F9.hero.h-664/124)<0.03&&Math.abs(F9.svg.w-F9.hero.w)<=1&&Math.abs(F9.svg.h-F9.hero.h)<=1,'the picture is 664 to 124, and its drawing fills the box: '+Math.round(F9.hero.w)+' x '+Math.round(F9.hero.h));
 ok(F9.cells.length===3&&F9.cells[0].l<F9.cells[1].l&&F9.cells[1].l<F9.cells[2].l&&F9.cells.every(c=>c.w>=300),'the three terms stand in three columns of 300 or more: '+JSON.stringify(F9.cells.map(c=>Math.round(c.w))));
 ok(F9.df.w<=700*F9.tk+1&&F9.clText<=700*F9.tk+1,'the running text keeps its measure, 700 times --tk at most, in the lead ('+Math.round(F9.df.w)+') and the closing line ('+Math.round(F9.clText)+')');
 const near=(a,b)=>Math.abs(a-b)<=.05;
 ok(near(F9.f.h1,28*F9.tk)&&near(F9.f.df,18*F9.tk)&&near(F9.f.cl,15*F9.tk)&&F9.f.nm>=13,'the formula page\'s type is the comp\'s size times --tk: '+JSON.stringify(F9.f));
 ok(!F9.zoomed,'nothing from the card up is zoomed or scaled');
 ok(F9.cover&&F9.hero.b<=F9.card.b&&F9.cl.b<=F9.card.b,'no horizontal scroll in the card, and the whole formula page is inside it at 1080');
 await pg.evaluate(()=>{kbxPick('E29');}); await pg.waitForTimeout(500);
 const L9=await cgeo();
 ok(L9.ld&&L9.prs.length===2&&L9.prs[0].l===L9.prs[1].l&&L9.prs[0].l>=L9.ld.r+40,'a law: the lead on the left, the opposite and the practice stacked on the right, at least 40 apart: '+JSON.stringify([L9.ld&&[Math.round(L9.ld.l),Math.round(L9.ld.r)],L9.prs.map(x=>Math.round(x.l))]));
 ok(L9.prs[0].b<=L9.prs[1].t+1&&Math.abs(L9.prs[1].r-(L9.card.r-48))<=1,'the two stand one over the other and the right edge is 48 in from the card: '+Math.round(L9.prs[1].r)+' / '+Math.round(L9.card.r-48));
 ok(Math.abs(L9.ld.l-g9)<=1&&L9.ld.w>=360&&L9.ld.w<=600*L9.tk&&L9.prs[0].r-L9.prs[0].l>=380,'both columns hold a reading measure: lead '+Math.round(L9.ld.w)+', practice '+Math.round(L9.prs[0].r-L9.prs[0].l));
 ok(L9.ld.t<=L9.prs[0].t+30&&L9.hd.w>=1000,'the head runs the width and the lead and the opposite begin on one line');
 ok(near(L9.f.h1,28*L9.tk)&&near(L9.f.ld,20*L9.tk)&&near(L9.f.prp,15*L9.tk),'a law\'s type is the comp\'s size times --tk: '+JSON.stringify(L9.f));
 ok(L9.cover,'no horizontal scroll in a law\'s card');
 /* built 21 December: the comp's rail at 1920 is its 1440 sizes times --ks, so the disc, the mark, the
    name, the section head and the formula card each carry it, and the rail still does not scroll */
 console.log('\n1920 · the rail is the comp\'s big-icon rail');
 await pg.evaluate(()=>{KBX.open=HARM.filter(x=>x.a!=='meta')[0].a; kbxPick('cq');}); await pg.waitForTimeout(700);
 const RL=await pg.evaluate(()=>{const ks=parseFloat(getComputedStyle(document.querySelector('.kbx')).getPropertyValue('--ks'))||1;
  const sz=(s,k)=>{const e=document.querySelector(s); if(!e)return null; const b=e.getBoundingClientRect(); return k==='h'?b.height:b.width;};
  const fs=s=>{const e=document.querySelector(s); return e?parseFloat(getComputedStyle(e).fontSize):null;};
  const open=document.querySelector('.kbx-s.open .kbx-r1'), ch=document.querySelector('.kbx-s.open .kbx-ch'), d=open&&open.querySelector('.kbx-d');
  const cb=ch&&ch.getBoundingClientRect(), db=d&&d.getBoundingClientRect(), l=document.getElementById('kbxl');
  return {ks,row:sz('.kbx-r1','h'),disc:sz('.kbx-d','w'),mark:sz('.kbx-d svg','w'),nm:fs('.kbx-n'),sh:sz('.kbx-sh','h'),shf:fs('.kbx-sh'),fb:sz('.kbx-f','h'),
   chLeft:cb&&db?Math.abs((cb.left+cb.width/2)-(db.left+db.width/2)):null,chH:cb?cb.height:null,n:document.querySelectorAll('.kbx-s.open .kbx-r1').length};});
 ok(RL.ks===1.25,'--ks, the rail\'s size at 1920, is 1.25: '+RL.ks);
 ok(Math.abs(RL.row-35)<=.6&&Math.abs(RL.disc-27.5)<=.6&&Math.abs(RL.mark-20)<=.6,'a law row is 35 tall, its disc 27.5 and its mark 20: '+JSON.stringify([RL.row,RL.disc,RL.mark]));
 ok(Math.abs(RL.nm-16.25)<=.05&&Math.abs(RL.shf-16.25)<=.05&&Math.abs(RL.sh-37.5)<=.6&&Math.abs(RL.fb-75)<=.6,'the row name and the section head are 16.25, the head 37.5 tall and the formula card 75: '+JSON.stringify([RL.nm,RL.shf,RL.sh,RL.fb]));
 ok(RL.n>1&&RL.chLeft!==null&&RL.chLeft<=1.5&&Math.abs(RL.chH-(RL.n-1)*35)<=1,'the chain line runs through the discs and spans the rows at the larger row height: '+JSON.stringify([RL.chLeft,RL.chH,RL.n]));
 /* every family, the longest included, opened by its own head: nothing scrolls */
 await pg.evaluate(()=>{KBX.open=null; kbxPaintOpen(); kbxFade();});
 const heads=await pg.$$('.kbx-sh'), fam=[];
 for(const h of heads){await h.click(); await pg.waitForTimeout(800);
  fam.push(await pg.evaluate(()=>{const l=document.getElementById('kbxl'), o=l.querySelector('.kbx-s.open'), rs=[...o.querySelectorAll('.kbx-r1')], ch=o.querySelector('.kbx-ch');
   return {nm:o.querySelector('.kbx-sh span').textContent,n:rs.length,over:l.scrollHeight-l.clientHeight,row:rs[0].getBoundingClientRect().height,
    ch:ch?Math.abs(ch.getBoundingClientRect().height-(rs.length-1)*rs[0].getBoundingClientRect().height):0};}));}
 ok(fam.length>=6&&fam.every(f=>f.over<=1),'the rail does not scroll at 1920 by 1080 with any family open: '+JSON.stringify(fam.map(f=>[f.nm,f.n,f.over])));
 ok(fam.every(f=>f.row>=24&&f.ch<=1),'each open family keeps rows of 24 or more and its chain spans them: '+JSON.stringify(fam.map(f=>[f.nm,f.row,f.ch])));
 await pg.setViewportSize({width:1440,height:900}); await pg.waitForTimeout(600);
 console.log('\n1440 · the comp\'s own numbers, unmoved');
 await pg.evaluate(()=>{kbxPick('cq');}); await pg.waitForTimeout(500);
 const F4=await cgeo();
 ok(F4.tk===1&&Math.abs(F4.hero.l-388)<=1&&Math.round(F4.hero.w)===664&&Math.round(F4.hero.h)===124 /* CHANGED 25 December, owner ruling: half as tall (was 248) */&&Math.round(F4.hero.t)===294,'1440: the picture is 664 by 124 at x 388, y 294: '+JSON.stringify(F4.hero));
 /* CHANGED 25 December: the sums went behind hover and tap, so the closing rule stands higher */
 ok(Math.round(F4.tm.t)===444&&Math.round(F4.cl.t)===480&&Math.round(F4.df.t)===196,'1440: the lead, the terms and the closing rule are at y 196, 444 and 480');
 ok(await pg.evaluate(()=>{const c=document.getElementById('kbxc'); return c.scrollHeight<=c.clientHeight+1;}),'1440: the formula page fits the card as the comp does, no scroll');
 ok(F4.f.h1===28&&F4.f.df===18&&F4.f.cl===15&&F4.f.nm>=13,'1440: the type is the comp\'s own, unscaled: '+JSON.stringify(F4.f));
 await pg.evaluate(()=>{kbxPick('E29');}); await pg.waitForTimeout(500);
 const L4=await cgeo();
 ok(L4.prs.length===2&&Math.abs(L4.prs[0].l-L4.ld.l)<=1&&L4.prs[0].t>=L4.ld.b&&Math.round(L4.ld.w)===600,'1440: a law is the comp\'s one column, the lead 600 wide and the opposite and practice under it');
 for(const [w,h] of [[1180,820],[390,844]]){
  await pg.setViewportSize({width:w,height:h}); await pg.waitForTimeout(700);
  for(const k of ['cq','E29']){
   await pg.evaluate(x=>{kbxPick(x);},k); await pg.waitForTimeout(400);
   const n=await pg.evaluate(()=>{const c=document.getElementById('kbxc'), b=c.getBoundingClientRect(), els=[...c.querySelectorAll('h1,.kbx-ld,.kbx-df,.kbx-hero,.kbx-tm,.kbx-cl,.kbx-pr')];
    return {h:b.height,w:b.width,inside:els.every(e=>{const r=e.getBoundingClientRect(); return r.left>=b.left-1&&r.right<=b.right+1;}),inView:els.every(e=>e.getBoundingClientRect().right<=innerWidth),sw:document.documentElement.scrollWidth<=innerWidth,n:els.length};});
   ok(n.h>100&&n.n>=3&&n.inside&&n.inView&&n.sw,w+' '+k+': the centre has a body, its parts sit inside the card and the window, and nothing scrolls sideways: '+JSON.stringify(n));}}
 await pg.setViewportSize({width:1440,height:900}); await pg.waitForTimeout(600);

 ok(errs.length===0,'no page error: '+errs.slice(0,2).join(' | '));
 await browser.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed');
 process.exit(FAIL?1:0);
})();
