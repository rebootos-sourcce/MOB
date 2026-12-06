/* AVATAR STAGE 3a LEFTOVERS AND STAGE 4a, IN A REAL BROWSER. 6 December.

   1. Source AI's question is in the Insight rail (#avai), not in the hero,
      on the Avatar view only, and an answer still moves it on.
   2. The lens wakes when the Avatar is shown without a repaint. THE DEFECT:
      a profile loaded on another tab painted the page hidden, the Body
      renderer's loop stopped on its first frame, and pressing Avatar reached
      avRefresh with nothing changed, so the lens bitmap stayed 300 by 150 and
      lit 0 pixels. tools/monitor.js's new lens floor found it.
   3. Drills land in the Point section: the Harmonics info ring (a milestone),
      a Source AI line (a reading) and the picked mask. THE DEFECT: avhInfo
      wrote through rdShell into Selection, hidden on this tab, a 0 by 0 box.
   4. The masks are grouped by where they are worn (AVMK_GROUP, the team's
      pick), rows read off the masks' own seats, crown at the top, every row
      centred on the stage's axis.

   Checked against the known bad case first: on the build before this change
   (pass it as the argument) blocks 1 to 4 fail by name, and on this build
   they pass.

   Run: node tests/avstage3a.js [path to source.html] */
const path=require('path');
const {chromium}=require('playwright');
const FILE=path.resolve(process.argv[2]||'source.html');
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[390,844]]){
  console.log('\n=== '+W+' wide ===');
  const c=await b.newContext({viewport:{width:W,height:H}});
  const p=await c.newPage();
  const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.addInitScript(SEED);
  await p.goto('file://'+FILE+'?dev=1');
  try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
  await p.waitForTimeout(1500);
  /* the example is looked up by name, never by its place in the roster */
  const L=await p.evaluate(()=>PEOPLE.findIndex(x=>x.nm==='Lance 85'));
  ok(L>=0,'Lance 85 is in the roster');

  /* 2 first, because it needs a page that has never shown the Avatar: the
     profile is loaded in one task while another tab is open, and the tab is
     pressed in the next, the way a person does it */
  await p.evaluate(i=>{setTab(TAB.FIELD); loadP(i);},L);
  await p.waitForTimeout(300);
  await p.evaluate(()=>setTab(TAB.INTAKE));
  await p.waitForTimeout(900);
  const lens=await p.evaluate(()=>{
   const cv=document.querySelector('#avbody .avh-figslot #avfig canvas'); if(!cv)return null;
   const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let lit=0;
   for(let i=3;i<d.length;i+=4*29)if(d[i]>8)lit++;
   return {w:cv.width,h:cv.height,lit};});
  ok(lens&&!(lens.w===300&&lens.h===150),'the lens bitmap is sized to the lens, not left at 300 by 150: '+JSON.stringify(lens));
  ok(lens&&lens.lit>=60,'and it lit the figure, at least the monitor\'s 60 samples: '+(lens&&lens.lit));

  /* 1 */
  const ai=await p.evaluate(async()=>{
   const w=t=>new Promise(r=>setTimeout(r,t));
   loadP(0); CURP.avatar=avatarBlank(); setTab(TAB.INTAKE); AV.sub='becoming'; AV.seat='Root'; AV.ask={}; renderAvatar(); await w(60);
   const host=document.getElementById('avai'), card=host&&host.querySelector('.avai');
   const r=card&&card.getBoundingClientRect(), rp=document.getElementById('rpanel').getBoundingClientRect();
   const o={inRail:!!card&&!!card.closest('#rpanel'), inHero:!!document.querySelector('#avbody .avai'),
    shown:!!r&&r.width>0&&r.height>0, inside:!!r&&r.left>=rp.left-1&&r.right<=rp.right+1,
    marked:!!(card&&card.querySelector('.src-mk')&&card.querySelector('.avai-q.src-ai')),
    q0:(document.querySelector('#avai [data-avaiq]')||{}).textContent};
   document.querySelector('#avai [data-avaiskip]').click(); await w(60);
   o.q1=(document.querySelector('#avai [data-avaiq]')||{}).textContent;
   AV.sub='masks'; renderAvatar(); await w(40);
   o.offMasks=!document.querySelector('#avai .avai');
   setTab(TAB.FIELD); await w(60);
   const a=document.getElementById('avai'); o.offTab=!a||getComputedStyle(a).display==='none';
   setTab(TAB.INTAKE); AV.sub='becoming'; renderAvatar(); await w(40);
   return o;});
  ok(ai.inRail&&!ai.inHero,'Source AI\'s question is in the Insight rail and not in the hero: '+JSON.stringify({rail:ai.inRail,hero:ai.inHero}));
  ok(ai.shown&&ai.inside,'and it is drawn, inside the rail\'s box');
  ok(ai.marked,'it wears the mark and the src-ai treatment together');
  ok(ai.q0&&ai.q1&&ai.q0!==ai.q1,'a pass moves it to the next question: "'+ai.q0+'" then "'+ai.q1+'"');
  ok(ai.offMasks,'it is the Avatar view\'s: emptied on Masks');
  ok(ai.offTab,'and hidden on every other tab');

  /* 3 */
  const dr=await p.evaluate(async i=>{
   const w=t=>new Promise(r=>setTimeout(r,t));
   const vis=s=>{const e=document.querySelector(s); if(!e)return false; const r=e.getBoundingClientRect(); return r.width>0&&r.height>0;};
   loadP(i); setTab(TAB.INTAKE); AV.sub='harm'; AV.drill=null; renderAvatar(); await w(150);
   const o={};
   const inf=document.querySelector('[data-avhinfo]'); if(inf){inf.click(); await w(150);}
   o.mile=vis('#avinsp [data-avidrill="milestone"]');
   const rd=document.getElementById('rdrill'); o.rdrillEmpty=!rd||!/Harmonic signature/.test(rd.textContent||'');
   o.mileText=/Harmonic signature/i.test((document.getElementById('avinsp')||{}).textContent||'');
   const bk=document.querySelector('#avinsp [data-avidback]'); if(bk){bk.click(); await w(60);}
   o.backGone=!document.querySelector('#avinsp [data-avidrill]');
   const ln=document.querySelector('#avbody [data-avhcite]');
   o.line=!!ln;
   if(ln){ln.click(); await w(150);}
   o.read=vis('#avinsp [data-avidrill="reading"]')&&!!document.querySelector('#avinsp .src-mk')&&!!document.querySelector('#avinsp .src-ai');
   o.readFrom=document.querySelectorAll('#avinsp .avin-list li').length;
   AV.sub='masks'; AV.drill=null; renderAvatar(); await w(100);
   const pick=avMaskPick();
   o.mask=(document.querySelector('#avinsp .avin-mk .avin-t b')||{}).textContent===pick.nm;
   o.seats=[...document.querySelectorAll('#avinsp [data-avimseat]')].map(e=>e.getAttribute('data-avimseat'));
   o.want=pick.b.map(b=>AV_OF[b]&&AV_OF[b].k);
   o.seatH=Math.min(...[...document.querySelectorAll('#avinsp [data-avimseat]')].map(e=>e.getBoundingClientRect().height));
   const s0=document.querySelector('#avinsp [data-avimseat]'); if(s0){s0.click(); await w(100);}
   o.went={sub:AV.sub, seat:AV.seat, want:pick.b[0]};
   return o;},L);
  ok(dr.mile&&dr.mileText,'the Harmonics info ring opens its milestone in the Point section, drawn');
  ok(dr.rdrillEmpty,'and not into the hidden Selection host');
  ok(dr.backGone,'Back returns the section to what it showed');
  ok(dr.line&&dr.read&&dr.readFrom>=1,'a Source AI line opens its reading there, marked, with what it was read from: '+dr.readFrom+' item(s)');
  ok(dr.mask,'on Masks the section reads the picked mask, not the last point');
  ok(JSON.stringify(dr.seats)===JSON.stringify(dr.want),'its rows are the seats the mask is worn over, read off its data: '+dr.seats.join(', '));
  ok(dr.seatH>=44,'each seat row is a 44 pixel press: '+dr.seatH);
  ok(dr.went.sub==='becoming'&&dr.went.seat===dr.went.want,'and a press opens that point on the Avatar view: '+JSON.stringify(dr.went));

  /* 4 */
  const mk=await p.evaluate(async()=>{
   const w=t=>new Promise(r=>setTimeout(r,t));
   loadP(0); setTab(TAB.INTAKE); AV.sub='masks'; renderAvatar(); await w(100);
   const rows=[...document.querySelectorAll('.avmk-set .avmk-row')].map(r=>[...r.querySelectorAll('[data-avmask]')].map(e=>e.dataset.avmask));
   /* what the rows should be, worked out here from MASKS_READ and BANDS
      rather than typed: the mean seat place, lower body to 2, middle to 4 */
   const mean=m=>m.b.reduce((a,b)=>a+BANDS.indexOf(b),0)/m.b.length;
   const R=[[],[],[]]; MASKS_READ.forEach(m=>{const v=mean(m); R[v<=2?2:v<=4?1:0].push(m);});
   const want=R.filter(r=>r.length).map(r=>r.sort((a,b)=>mean(a)-mean(b)).map(m=>m.nm));
   const stg=document.getElementById('avbody').getBoundingClientRect(), mid=stg.left+stg.width/2;
   const off=[...document.querySelectorAll('.avmk-set .avmk-row')].map(r=>{const q=r.getBoundingClientRect(); return Math.abs(q.left+q.width/2-mid);});
   return {pick:AVMK_GROUP, rows, want, off:Math.max(...off), all:rows.flat().length, n:MASKS_READ.length};});
  ok(mk.pick==='body','the team\'s pick is the body grouping');
  ok(JSON.stringify(mk.rows)===JSON.stringify(mk.want),'rows read off the masks\' seats, crown at the top: '+JSON.stringify(mk.rows));
  ok(mk.all===mk.n,'every mask MASKS_READ carries is drawn once: '+mk.all+' of '+mk.n);
  ok(mk.off<=2,'every row is centred on the stage\'s axis, within 2 pixels: '+mk.off.toFixed(1));

  ok(!errs.length,'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await c.close();}
 await b.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
