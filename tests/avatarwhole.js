/* avatar-whole-dormant and avatar-remove-old-blocks, round SW, 21 November,
   his words on the avatar system: "as is the avatar system." Two gaps named
   on the board, both checked real against this tip before anything moved:

   1. wholeOf (engine/avatar.js, his 18 November ruling, 35 released, 35
      reframed, 30 practised) was real and already correct, but nothing
      under ui/ called it: the Avatar page's own hero percent was avClosure's
      mean across written stories instead, which never reads CURP.rituals at
      all, so marking a ritual done could never move it. Confirmed below
      against a real profile with zero avatar rows: before this fix,
      avState().overall stayed null across a ritual mark even while wholeOf
      itself already read 1 percent; after, it reads the same number wholeOf
      does, and the ring (.av-prog) is drawn once it is read.

   2. the Avatar page's own Cycles, Rituals and Running cards (avCycHTML,
      avRitHTML, avRunHTML) are superseded and stale per the board's own
      tracking and are gone from the page; the helpers under them
      (avCycles/avCycArc, avRituals, avRunning) stay, because the Ritual
      page still calls them. Release first is checked present and still
      live: it is AVS4's own route to a press that runs the avatar's own
      order, not stale, and tests/becoming.js already exercises the click;
      this file only confirms the card still renders when the avatar carries
      a tag and that the three removed cards do not.

   Run from the repo root:
     NODE_PATH=/opt/node22/lib/node_modules node tests/avatarwhole.js */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const p=await b.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto(FILE);
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}

 console.log('\n=== AVS-WHOLE: a bare profile, a ritual day, and the real figure ===');
 const w1=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  const wholeRow=()=>{const r=document.querySelector('#avrail [data-avrow="whole"]');
   return !!r&&r.querySelector('svg.avr-rg')!==null&&!/\d/.test(r.textContent);};
  loadP(0); CURP.avatar=avatarBlank(); CURP.story={entries:[]}; CURP.rituals=[];
  setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(80);
  const before=avState();
  const o={rowsBefore:before.rows.length, overallBefore:before.overall,
   /* the Whole is Summary's number since the ring left the stage, 11
      December: a dash while nothing is read, a figure once it moves */
   /* CHANGED 21 December (the Avatar redesign, rail S5 and rule 7): the Summary
      number is gone and the Whole is the left rail's Whole row, a ring and no
      printed figure. The row stands in both states and prints no digit; the
      Whole's own value is avState().overall, asserted below. */
   ringBefore:wholeRow()};
  CURP.rituals.push({t:Date.now(), min:5, steps:['embody'], done:true});
  renderAvatar(); await w(80);
  const after=avState(), direct=wholeOf(CURP);
  o.overallAfter=after.overall; o.direct=direct;
  o.ringAfter=wholeRow();
  return o;});
 ok(w1.rowsBefore===0,'the fixture carries no avatar story, so the old mean had nothing to read either way');
 ok(w1.overallBefore===null,'with nothing done at all, the hero reads unread, the dash, not a bare zero');
 ok(w1.direct&&w1.direct.reason==='read'&&w1.direct.n.D===1,'wholeOf itself reads the one ritual day, '+JSON.stringify(w1.direct&&w1.direct.n));
 ok(w1.overallAfter!==null&&Math.round(w1.overallAfter*100)===w1.direct.pct,
  'avState().overall now reads the same pct wholeOf does, '+w1.overallAfter+' vs '+(w1.direct&&w1.direct.pct));
 ok(w1.ringBefore===true&&w1.ringAfter===true&&w1.overallBefore===null&&w1.overallAfter>0,'the Whole is the rail\'s ring row with no printed figure, unread (null) while nothing is read and a real figure in avState() once the ritual day moves it');

 console.log('\n=== AVS-WHOLE: the three removed cards are gone, Release first still lives ===');
 const w2=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(0); CURP.avatar=avatarBlank(); CURP.story={entries:[]}; CURP.rituals=[];
  setTab(TAB.INTAKE); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(80);
  const add=(bb,be,nb)=>{AV.seat=bb; AV.face='story'; AV.edit=null; AV.drafts[bb]={be:be,notbe:nb}; avSeatAdd(bb);};
  add('Heart','Someone who stays close when it gets hard.','My chest aches and I feel lonely when my partner goes quiet.');
  CURP.avatar.tags.Heart={add:['lonely']};
  /* CHANGED 21 December (the Avatar redesign): the Release first card is gone
     from the page; what the avatar carries at its points is the Whole row's
     unfurl in the left rail, one pill for each tag it holds */
  avRailSet('whole',true); renderAvatar(); await w(80);
  const st=avState();
  const pillsOpen=[...document.querySelectorAll('#avrail [data-avrow="whole"] ~ .avr-bd .avr-p')];
  const tagsHeld=AV_AREAS.reduce((n,A)=>n+avTagsOf(st,A.b).length,0);
  avRailSet('whole',false); renderAvatar();
  return {rows:st.rows.length,
   avc:!!document.querySelector('#avbody .avc'), avrit:!!document.querySelector('#avbody .av-rit'),
   avrun:!!document.querySelector('#avbody .av-run'), avq:pillsOpen.length>0,
   avqOne:pillsOpen.length, first:st.first.length, tags:tagsHeld};});
 ok(w2.rows>0,'the fixture now carries a written seat');
 ok(!w2.avc&&!w2.avrit&&!w2.avrun,'Cycles, Rituals and Running are off the Avatar page, '+JSON.stringify(w2));
 ok(w2.avq&&w2.avqOne===w2.tags&&w2.first>0,'the Whole row unfurls to the avatar\'s own tags, one pill each, and its release queue still has them, '+JSON.stringify(w2));

 /* AVF-09: THE AVATAR NEVER SHOWS THE STREAK. Embodiment is acts at points
    and the ground after them; a streak is days in a row, and printed beside
    embodiment it would read as the measure of it. So the page, its words and
    its hovers, is held to carry no streak at all, and the I did it press is
    held to do what it says: one behavioural row, on the record, and no mark
    until ground is released at that point after it. Checked against a known
    bad case before it was trusted: with "Streak 7" injected into #avbody the
    first assertion fails. */
 console.log('\n=== AVF-09: I did it, and no streak on the Avatar ===');
 const w3=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  for(let d=0;d<5;d++)CURP.rituals.push({t:Date.now()-d*86400000, min:5, steps:['embody'], done:true});
  AV.seat='Heart'; renderAvatar(); await w(80);
  const sat=document.querySelector('[data-avsat="love"]'); if(sat)sat.click(); await w(120);
  const host=document.querySelector('#avbody'), tips=[...host.querySelectorAll('[data-tip],[aria-label],[data-tip-t]')]
   .map(e=>(e.getAttribute('data-tip')||'')+' '+(e.getAttribute('aria-label')||'')+' '+(e.getAttribute('data-tip-t')||'')).join(' ');
  const o={streakLive:ladderRead(CURP,Date.now()).streak.run, words:/streak/i.test(host.innerText+' '+tips)};
  /* CHANGED 21 December: the stage is the figure alone and no longer draws
     the line to embody, so the button's own markup is read here and the press
     is its handler, avDid, which the page's delegated click calls */
  const was=showOnly(); const tmp=document.createElement('div'); tmp.innerHTML=avDidHtml('Heart'); const btn=tmp.querySelector('[data-avdid="Heart"]'); o.btn=!!btn;
  const n0=((CURP.practice&&CURP.practice.evidence)||[]).length;
  if(btn)avDid(btn.dataset.avdid); await w(120);
  const ev=(CURP.practice&&CURP.practice.evidence)||[];
  o.example=was; o.wrote=ev.length-n0;
  o.row=ev.length?{type:ev[ev.length-1].type, source:ev[ev.length-1].source}:null;
  o.mark0=ladderRead(CURP,Date.now()).earned.some(m=>m.k==='body1');
  return o;});
 ok(w3.streakLive>=5&&!w3.words,'with a live streak of '+w3.streakLive+', the Avatar page says nothing of a streak, in its words or its hovers');
 ok(w3.btn,'a point with a line to embody carries I did it');
 ok(w3.example?w3.wrote===0:(w3.wrote===1&&w3.row.type==='behavioral'&&w3.row.source==='user'),
  'pressed, it writes one behavioural row the person said, and on a worked example nothing, '+JSON.stringify(w3));
 ok(!w3.mark0,'and the press alone earns no Embodiment mark');

 /* STAGE 3a, 5 December: AVF-12 to AVF-15 of the Avatar feature plan. The
    figure inside the Whole ring, its seven points, the one pill row, the
    three tier-locked layers and the Point section of the rail. Checked
    against a known bad case before it was trusted: with AV_FIG_SHOWN false
    the first block below must see no slot and the old core, and it does
    (the flag case is asserted, not assumed). Diane (loadP(2)) carries a
    reading and a coherence of about 59, so the torus has something to draw;
    loadP(0) is the person nobody has read. */
 console.log('\n=== AVF-13: the figure inside the Whole ring ===');
 const lit=`(cv=>{if(!cv||!cv.width)return 0;const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>12)n++;return n;})`;
 const f1=await p.evaluate(async(lit)=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), L=eval(lit);
  loadP(2); setTab(TAB.INTAKE); AV.sub='becoming'; AV.seat=null; AV.sig='';
  AV_FIG_SHOWN=false; renderAvatar(); await w(60);
  const o={offSlot:!!document.querySelector('#avbody .avh-figslot'), offCore:!!document.querySelector('#avbody .avh-core .avh-sym')};
  AV_FIG_SHOWN=true; renderAvatar(); await w(900);
  const slot=document.querySelector('#avbody .avh-figslot'), cv=slot&&slot.querySelector('#avfig canvas');
  o.slot=!!slot; o.cv=!!cv; o.lit=L(cv); o.core=!!document.querySelector('#avbody .avh-core');
  o.wellPress=cv?getComputedStyle(slot.querySelector('.avf-bm')).pointerEvents:'';
  const R=slot.getBoundingClientRect(), pts=[...slot.querySelectorAll('[data-avpt]')];
  o.keys=pts.map(e=>e.getAttribute('data-avpt')).join();
  const at=pts.map(e=>{const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,d:r.width,bg:getComputedStyle(e).backgroundColor};});
  /* inside the figure's host: a circle until 11 December, a plain upright
     host since the ring left the stage, so the box and not the disc */
  o.inLens=at.every(q=>q.x>R.left&&q.x<R.right&&q.y>R.top&&q.y<R.bottom);
  o.midline=at.every(q=>Math.abs(q.x-(R.left+R.width/2))<1.5);
  o.down=at.every((q,i)=>i===0||q.y>at[i-1].y);
  const ds=at.map(q=>q.d); o.ratio=Math.max(...ds)/Math.min(...ds);
  o.noFill=at.every(q=>/rgba\(0, 0, 0, 0\)|transparent/.test(q.bg));
  /* a seat press repaints the page and keeps the canvas: the same node, still connected */
  const same=cv; document.querySelector('[data-avsat="love"]').click(); await w(150);
  const cv2=document.querySelector('#avbody .avh-figslot #avfig canvas');
  o.kept=cv2===same&&same.isConnected; o.onPt=(document.querySelector('#avbody .avf-pt.on')||{}).dataset;
  /* and a press on a point picks its seat, the same as its ring */
  const pt=document.querySelector('#avbody [data-avpt="voice"]'); if(pt)pt.click(); await w(120);
  o.pick=AV.seat;
  /* a new record, nothing answered and nothing written: the earlier blocks
     wrote a story onto loadP(0), so it is not the unread case any more */
  pNew('Blank, avatarwhole'); loadProfile(CURP); AV.seat=null; AV.sig=''; renderAvatar(); await w(200);
  o.unread=!!computeSeen().unread;
  const bl=[...document.querySelectorAll('#avbody [data-avpt]')];
  o.blank=bl.length===7&&bl.every(e=>e.classList.contains('unread'))&&new Set(bl.map(e=>Math.round(e.getBoundingClientRect().width*10))).size===1;
  return o;},lit);
 ok(!f1.offSlot&&f1.offCore,'with the flag off there is no lens and the old core stands, symbol and all');
 ok(f1.slot&&f1.cv&&!f1.core,'with the flag on, the Whole ring holds the Body\'s own canvas in its lens and the old core is gone');
 ok(f1.lit>800,'the figure draws in the lens, '+f1.lit+' lit pixels');
 ok(f1.wellPress==='none','the figure takes no press of its own, the points over it are the controls');
 ok(f1.keys==='meaning,clarity,voice,love,drive,pleasure,ground','seven points, crown to root, one per seat, got '+f1.keys);
 ok(f1.inLens&&f1.midline&&f1.down,'every point stands on the figure\'s midline inside the lens, in body order top to bottom');
 ok(f1.ratio<=1.35+0.02,'charge grows a point to at most 1.35 times the base, measured '+f1.ratio.toFixed(3));
 ok(f1.noFill,'a point is a ring and never a fill');
 ok(f1.kept&&f1.onPt&&f1.onPt.avpt==='love','a seat press repaints the page and keeps the very same canvas, and lights that seat\'s point');
 ok(f1.pick==='Throat','a press on a point picks its seat, '+f1.pick);
 ok(f1.unread&&f1.blank,'for a reading nobody has made the points are dotted and all one size: no invented charge');

 console.log('\n=== AVF-14: one pill row ===');
 const f2=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(2); AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(80);
  /* CHANGED 21 December (Avatar S5 rail): the one row is the rail's two tiles,
     Questions and Boundary. Harmonics left the Avatar for a Body lens that has
     not landed (19 December), so its card is mounted here by putting its view
     back in the view list for this block only */
  const pills=[...document.querySelectorAll('#avrail [data-avtile]')];
  const o={keys:pills.map(e=>e.dataset.avtile).join(), glyphs:pills.every(e=>e.querySelector('svg')),
   names:pills.every(e=>e.getAttribute('aria-label'))};
  const rec=JSON.stringify(CURP);
  AV_SUBS.push(['harm','Harmonics']); avSub('harm'); await w(80);
  o.wrote=JSON.stringify(CURP)!==rec;
  const sig=ahsOf(ahsSc(compute()));
  o.hz=(document.querySelector('#avbody .avhm-n')||{}).textContent; o.want=String(Math.round(sig.hz));
  o.rows=document.querySelectorAll('#avbody .avhm-r').length;
  pNew('Blank 2, avatarwhole'); loadProfile(CURP); AV.sub='harm'; AV.sig=''; renderAvatar(); await w(60);
  o.empty=!!document.querySelector('#avbody .avhm-none')&&!document.querySelector('#avbody .avhm-n');
  AV.sub='becoming'; AV_SUBS.pop(); renderAvatar();
  return o;});
 /* CHANGED 6 December, named: no Masks pill, the masks stand beside the
    figure on the Avatar view's own stage (ui/avmask.js) */
 /* CHANGED 11 December: no Avatar pill, "Avatar is automatic when you click the link" */
 /* CHANGED 21 December, RL1 (rule 328, Avatar R14): the rail head reads Avatar, Boundary, Refine CQ */
 ok(f2.keys==='avatar,purpose,questions,quest','the tiles, Avatar, Boundary, Refine CQ and Quest, Archetypes still hidden, got '+f2.keys);
 ok(f2.glyphs&&f2.names,'every pill leads with a ring glyph and keeps its name as its accessible name');
 ok(!f2.wrote,'switching to Harmonics writes nothing to the record');
 ok(f2.hz===f2.want&&f2.rows===7,'Harmonics prints the signature in whole hertz, '+f2.hz+', and the seven seat tones');
 ok(f2.empty,'and for a reading nobody has made it prints the empty state, never the 648 Hz anchor mean');

 /* CHANGED 21 December (EN1, rule 320): the three layers are the rail's Energy,
    Auric and Energy body switches (#avrail), not the stage's Layers card */
 console.log('\n=== AVF-15: three layers, locked by tier ===');
 const f3=await p.evaluate(async(lit)=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), L=eval(lit);
  loadP(2); AV.sub='becoming'; AV.sig=''; avFigSave({torus:false,aura:false,ebody:false}); AVF.open=true;
  const at=tier=>{CURP.plan={tier:tier,status:'active'}; AV.sig=''; renderAvatar();
   return [...document.querySelectorAll('#avrail [data-avlay]')].map(e=>[e.dataset.avlay,e.getAttribute('aria-disabled')==='true',Math.round(e.getBoundingClientRect().height)]);};
  const o={one:at('one'), two:at('two'), three:at('three'), four:at('four')};
  o.sc0=!!AVF.sc;
  at('two'); document.querySelector('#avrail [data-avlay="torus"]').click(); await w(900);
  o.sc1=!!AVF.sc; o.torusOn=AVF.sc&&AVF.sc.ov.torus; /* CHANGED 22 December, owner ruling: round 3 torus and Aura E: the torus is AVX's, lit pixels on the two stage canvases, #avsf behind the figure and #avnf in front */
  o.lit=L(document.getElementById('avsf'))+L(document.getElementById('avnf'));
  /* locked by a lapsed plan, the switch reads off and nothing is drawn */
  CURP.plan={tier:'one',status:'active'}; AV.sig=''; renderAvatar(); await w(60);
  o.lapsed=!AVF.sc&&document.querySelector('#avrail [data-avlay="torus"]').getAttribute('aria-pressed')==='false';
  avFigSave({torus:false,aura:false,ebody:false}); AVF.open=false; renderAvatar();
  return o;},lit);
 /* a store that refuses the write is said out loud, never swallowed */
 const full=await p.evaluate(()=>{const was=Storage.prototype.setItem, st=document.getElementById('status'); status('');
  Storage.prototype.setItem=function(){throw new Error('full');};
  try{avFigSave({torus:true,aura:false,ebody:false});}finally{Storage.prototype.setItem=was;}
  const said=st.textContent; status(''); avFigSave({torus:false,aura:false,ebody:false});
  return {said:said,quiet:st.textContent};});
 ok(/did not save which layers/.test(full.said)&&full.quiet==='','a layer choice the browser cannot keep is reported, and one it keeps says nothing: '+JSON.stringify(full));
 const lk=(row,k)=>row.filter(x=>x[0]===k)[0][1];
 ok(lk(f3.one,'torus')&&lk(f3.one,'aura')&&!f3.one.some(x=>x[0]==='ebody'),'on tier one both layers are locked, and no energy body switch is drawn');
 ok(!lk(f3.two,'torus')&&lk(f3.two,'aura'),'tier two opens the torus');
 ok(!lk(f3.three,'aura'),'tier three opens the auric field');
 /* the energy body switch was removed 28 December, his words: "get rid of that energy body? Button?" */
 ok([f3.one,f3.four].every(r=>r.every(x=>x[2]>=44)),'a locked switch keeps its full 44 pixel size, so the layout never moves when one unlocks');
 ok(!f3.sc0,'with every layer off no scene is made, so the page pays nothing for it');
 ok(f3.sc1&&f3.torusOn&&f3.lit>200,'the torus switched on draws on the figure, '+f3.lit+' lit pixels');
 ok(f3.lapsed,'a plan that lapses takes the layer off the figure and the switch reads off');

 console.log('\n=== AVF-12: the selected point in the rail ===');
 const f4=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(2); setTab(TAB.INTAKE); AV.sub='becoming'; AV.seat='Heart'; AV.whole=false; AV.sig=''; renderAvatar(); await w(80);
  /* CHANGED 21 December (Avatar S5, ruling 12): the Point section, its three
     values and its route to the Field are gone; the selected point is the rail
     row marked current, named, with its meaning on hover and tap, and a press
     on a row picks its point */
  const rows=[...document.querySelectorAll('#avrail .avr-r')], cur=document.querySelector('#avrail .avr-r[aria-current="true"]');
  const o={shown:!!cur&&cur.getClientRects().length>0, name:cur?(cur.querySelector('.avr-n')||{}).textContent:'',
   rows:rows.length, tipped:rows.filter(e=>e.getAttribute('data-tip')&&e.getAttribute('data-tip-t')).length};
  const was=AV.seat;
  const th=document.querySelector('#avrail .avr-r[data-avsat="voice"]'); if(th)th.click(); await w(80);
  o.picked=AV.seat; o.was=was;
  setTab(TAB.INTAKE); await w(60);
  return o;});
 ok(f4.shown&&f4.name==='Heart','on the Avatar the selected point is the rail row marked current, '+f4.name);
 ok(f4.rows===8&&f4.tipped===8,'Whole and the seven points, each carrying its meaning on hover and tap, '+f4.rows+' rows');
 ok(f4.picked==='Throat'&&f4.was==='Heart','a press on a row picks its point, '+f4.was+' to '+f4.picked);

 ok(errs.length===0,'no page errors, '+errs.join(' | '));
 await b.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);
})();
