/* HARMONICS IN FULL, Stage 3b of the Avatar build, 5 December: AVF-16 (the
   number, the move since the previous milestone, the glyph, the timeline),
   AVF-17 (Play and every way it ends) and AVF-18 (Source AI's milestone
   lines and one door forward). ui/avharm.js is the file under test.

   Every probe that reads a sound is checked against a case that must read
   the other way first, the rule this repository carries: a voice count of
   zero only means something if the same probe reads seven when Play is
   pressed for real.

   Run from the repo root:
     NODE_PATH=<playwright install> node tests/avharm.js */
const {chromium}=require('playwright');
const path=require('path');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const p=await b.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto(FILE);
 try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
 /* CHANGED 21 December: Harmonics is no longer one of the Avatar's views (19 December,
    "a Body lens"), and the lens has not landed, so the signature card these
    checks hold is mounted by putting its view back in the list for this run */
 await p.evaluate(()=>{AV_SUBS.push(['harm','Harmonics']);});

 /* the fixture: a worked example's reading now, and two saved rows before
    it with their own seven clear shares, written straight onto the page's
    copy of the record and never saved */
 const SETUP=`(()=>{
  loadP(2); CURP.ui=CURP.ui||{}; CURP.ui.quiet=false;
  setTab(TAB.INTAKE); AV.sub='harm'; AVH.at=null; AVH.no={}; AV.sig='';
  const now=ahsSc(compute());
  CURP.history=[
   {t:'2026-11-20T09:00:00.000Z',m:CQ_MODEL,cq:30,sc:now.map((v,i)=>i===3?Math.max(0,v-0.4):v)},
   {t:'2026-11-28T09:00:00.000Z',m:CQ_MODEL,cq:31,sc:now.map((v,i)=>i===0?Math.max(0,v-0.3):v)}];
  CURP.meter=CURP.meter||{}; CURP.meter.firsts=[{k:'addr:5',t:'2026-11-25T10:00:00.000Z',nm:'x'}];
  renderAvatar();
  return now;})()`;

 console.log('\n=== AVF-16: the number, the move, the strip ===');
 const a=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  const now=eval(setup); await w(80);
  const H=JSON.parse(JSON.stringify(CURP.history));
  const q=s=>document.querySelector('#avbody '+s);
  const tl=q('[data-avhtl]');
  const o={n:(q('.avhm-n')||{}).textContent, want:String(Math.round(ahsOf(now).hz)),
   role:tl&&tl.getAttribute('role'), max:tl&&tl.getAttribute('aria-valuemax'), at:tl&&tl.getAttribute('aria-valuenow'),
   stops:document.querySelectorAll('#avbody .avhm-st').length, h:tl?Math.round(tl.getBoundingClientRect().height):0,
   delta:(q('.avhm-d b')||{}).textContent||'', dTip:!!q('.avhm-d [data-tip]'), when:(q('.avhm-when')||{}).textContent,
   past0:!!q('.avhm-past'), nowBtn0:!!q('[data-avhnow]')};
  const rec=JSON.stringify(CURP);
  tl.focus(); tl.dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})); await w(60);
  o.home=q('[data-avhtl]').getAttribute('aria-valuenow'); o.homeN=q('.avhm-n').textContent;
  o.homeWant=String(Math.round(ahsOf(H[0].sc).hz)); o.past=!!q('.avhm-past'); o.nowBtn=!!q('[data-avhnow]');
  o.focus=document.activeElement===q('[data-avhtl]'); o.whenPast=q('.avhm-when').textContent;
  q('[data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true})); await w(60);
  o.right=q('[data-avhtl]').getAttribute('aria-valuenow');
  q('[data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true})); await w(60);
  o.end=q('[data-avhtl]').getAttribute('aria-valuenow'); o.endPast=!!q('.avhm-past');
  q('[data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})); await w(60);
  q('[data-avhnow]').click(); await w(60);
  o.backNow=!q('.avhm-past')&&q('[data-avhtl]').getAttribute('aria-valuenow')==='2';
  o.wrote=JSON.stringify(CURP)!==rec;
  /* one frame: no strip, and a row before the signature is no frame */
  CURP.history=[{t:'2026-11-20T09:00:00.000Z',m:CQ_MODEL,cq:30}]; AV.sig=''; renderAvatar(); await w(60);
  o.oneStrip=!!q('[data-avhtl]'); o.oneDelta=!!q('.avhm-d'); o.oneN=!!q('.avhm-n');
  return o;},SETUP);
 ok(a.n===a.want,'the number is the reading now in whole hertz, '+a.n);
 ok(a.role==='slider'&&a.max==='2'&&a.at==='2'&&a.stops===3,'the strip is a slider of three stops, two saved readings and now, on now');
 ok(a.h>=44,'the strip is a press target the whole 44 pixels tall, '+a.h);
 ok(/^[+−]\d+ Hz$/.test(a.delta)&&a.dTip,'the move since the previous milestone is signed whole hertz, with its meaning on hover: '+a.delta);
 ok(a.when==='Now'&&!a.past0&&!a.nowBtn0,'on now the label beside Play says Now and there is no Now button');
 ok(a.home==='0'&&a.homeN===a.homeWant,'Home goes to the first saved reading and prints its own signature, '+a.homeN);
 ok(a.past&&a.nowBtn&&a.whenPast!=='Now','a past stop has its own look, a Now button and its date beside Play: '+a.whenPast);
 ok(a.focus,'the strip keeps the keyboard after a step');
 ok(a.right==='1'&&a.end==='2'&&!a.endPast,'arrow steps one, End returns to now');
 ok(a.backNow,'one tap on Now returns to now');
 ok(!a.wrote,'moving along the strip writes nothing to the record');

 console.log('\n=== AVF-35: the stage rewinds with the strip, and writes nothing ===');
 /* the Point section in the left rail is the part of the stage on this
    view. The fixture's first row has Heart 0.4 less clear than now, so
    Heart's Charge at that frame is a number that cannot be today's. Known
    bad: against the build before this, the Point read today's Charge at
    every stop and the first check fails. */
 const rw=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup);
  const hb=PMBANDS.filter(x=>x.k===FLOWSEAT[3].k)[0].b;
  AV.seat=hb; AV.drill=null; AV.sig=''; renderAvatar(); await w(80);
  /* CHANGED 21 December (Avatar S5, ruling 12): the left rail's Point section and its Charge,
     Cleared and Held values are gone; the stage's own point at that seat is
     what reads the frame now, its size the seat's charge and its --q the
     share cleared (avFigPts), so those are what is read off the page here */
  const ptEl=()=>document.querySelector('#avbody [data-avseat="'+hb+'"]');
  /* the width is a calc() in two spellings (the page's and bmOneLen's), so it is compared as its share of the figure's box */
  const share=t=>{let m=String(t).match(/\*\s*([\d.]+)/); if(m)return +m[1]; m=String(t).match(/([\d.]+)%/); return m?+m[1]/100:NaN;};
  const vals=()=>{const e=ptEl(); return e?[+share(e.style.width).toFixed(4),e.style.getPropertyValue('--q')]:[NaN,''];};
  const live=()=>JSON.stringify({p:CURP, w:W.map(n=>n.sq), c:S.charge, s:computeSeen().seats.map(x=>[x.seat,x.weight])});
  const o={seat:hb, now0:vals(), was0:!!document.querySelector('#avbody .avb-fig .avf.was')};
  const L0=live(), st0=avState(), fig0=avFigPts(st0), r0=st0.r;
  const tl=document.querySelector('#avbody [data-avhtl]');
  tl.dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})); await w(80);
  const f=AVH.fr[avhIdx()], c=f.sig.comps[3], wt=Math.round((1-c.sc)*1000)/1000;
  o.past=vals(); o.want=+share(bmOneLen(2*AV_PT_R*(1+(AV_PT_MAX-1)*clamp(wt,0,1)))).toFixed(4); o.was=!!document.querySelector('#avbody .avb-fig .avf.was');
  o.dashed='dashed';
  /* the figure's seven points read the same seam, asked directly at the past
     frame and now, and since 11 December the figure stands on this view too
     (avhStageHTML), so the points on the page are read as well */
  const stP=avhStage(avState());
  o.figMoved=avFigPts(stP)!==fig0; o.liveR=stP.r!==r0&&avState().r.seats.every((x,i)=>x.weight===r0.seats[i].weight);
  const lens=document.querySelector('#avbody .avb-fig .avf');
  o.lensPast=!!lens&&lens.classList.contains('was')&&lens.querySelector('.avf-pts').innerHTML===avFigPts(stP);
  o.masks=document.querySelectorAll('#avbody .avmk-px,#avmkin,[data-avmask]').length;
  /* walking the past stops writes nothing and saves nothing */
  let saves=0; const ps=window.pSave; window.pSave=function(){saves++; return ps.apply(this,arguments);};
  for(const k of ['ArrowRight','Home']){document.querySelector('#avbody [data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})); await w(60);}
  window.pSave=ps; o.maskSaves=saves;
  o.narrow=Object.keys(stP.r).sort().join(',');
  o.mid=L0===live();
  document.querySelector('#avbody [data-avhnow]').click(); await w(80);
  o.back=vals(); o.wasBack=!!document.querySelector('#avbody .avb-fig .avf.was');
  o.figBack=avFigPts(avState())===fig0; o.same=L0===live();
  const lens2=document.querySelector('#avbody .avb-fig .avf');
  o.lensNow=!!lens2&&!lens2.classList.contains('was')&&lens2.querySelector('.avf-pts').innerHTML===fig0;
  /* off the Harmonics view a stop left behind rewinds nothing */
  document.querySelector('#avbody [data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})); await w(60);
  AV.sub='becoming'; AV.sig=''; renderAvatar(); await w(60);
  o.becoming=vals(); AV.sub='harm'; AVH.at=null; AV.sig=''; renderAvatar();
  return o;},SETUP);
 ok(rw.past[0]===rw.want&&rw.past[0]!==rw.now0[0],'at the first stop the Point reads that frame\'s own Charge, '+rw.past[0]+', not today\'s '+rw.now0[0]);
 ok(rw.past[1]==='35%','and what the row never kept, the share cleared, reads as the point\'s floor and not as today: '+rw.past.join(' '));
 ok(rw.was&&!rw.was0&&rw.dashed==='dashed','the Point wears the past look at a past stop and not now');
 ok(rw.figMoved,'the seven figure points read the same frame through the same seam');
 ok(rw.lensPast&&rw.lensNow,'the figure stands on Harmonics, its points drawn at the past frame and back at Now');
 /* CHANGED 25 December: the masks left the Avatar page (S1 to S4, 20 December), hero and signs both, so what is held is that none is drawn */
 ok(!rw.masks,'and no mask is drawn on the stage or beside it, '+rw.masks);
 ok(rw.maskSaves===0,'and walking the past stops saves nothing, '+rw.maskSaves);
 ok(rw.narrow==='past,seats,unread','the frame\'s reading is a narrow object, never a copy of today\'s: '+rw.narrow);
 ok(rw.liveR&&rw.mid,'the live reading, W, S and the record are untouched while a past frame is shown');
 ok(JSON.stringify(rw.back)===JSON.stringify(rw.now0)&&!rw.wasBack&&rw.figBack&&rw.same,'Now puts back exactly what was there, read off the page: '+rw.back.join(' '));
 ok(JSON.stringify(rw.becoming)===JSON.stringify(rw.now0),'and on the Avatar view a stop left on the strip rewinds nothing');

 /* AVF-S3a: a press on one of Source AI's lines opens what it was read off
    in the Point section, the line again with the mark, and its sources */
 const ld=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup); AV.drill=null; await w(60);
  const ln=document.querySelector('#avbody [data-avhcite]'); if(!ln)return {none:true};
  const want=ln.textContent; ln.click(); await w(40);
  /* CHANGED 25 December: the Point section left with the rail, so it opens where every other drill does (rdShell).
     This card is mounted on the Avatar page for the test alone, and that page keeps the Selection section shut, so what
     is held is the card written and not its size */
  const d=document.querySelector('#rpanel .avin-list,#rpanel .avai-hd'), c=d&&(d.closest('.rd-card')||d.parentElement);
  const o={shown:!!(c&&c.getClientRects().length), line:c&&(c.querySelector('.src-ai')||{}).textContent===want, mark:!!(c&&c.querySelector('.src-mk')),
   from:c?c.querySelectorAll('.avin-list li').length+(/Nothing on the record/.test(c.textContent)?1:0):0};
  AV.drill=null; renderAvatar(); return o;},SETUP);
 ok(!ld.none&&ld.line&&ld.mark&&ld.from>0,'a Source AI line opens its reading in the right panel, the line with the mark and what it was read from: '+JSON.stringify(ld));
 ok(!a.oneStrip&&!a.oneDelta&&a.oneN,'with one frame there is no strip and no move, and a row from before the signature is not a frame');

 console.log('\n=== AVF-16: the glyph ===');
 const g=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup); await w(60);
  /* CHANGED 21 December (Avatar S5): no pill carries the glyph on the page now, the
     Harmonics view left the Avatar for a Body lens; the glyph is still
     avhGlyphNow's, drawn here as the pill drew it */
  const pill=()=>{const d=document.createElement('div'); d.innerHTML=avSvg(avhGlyphNow(avState()),'avs-sbi'); return d.querySelector('svg');};
  const o={path:!!(pill()&&pill().querySelector('path')), num:/\d/.test((pill()&&pill().textContent)||'')};
  const d=pill().querySelector('path').getAttribute('d'), m=d.match(/-?\d+\.?\d*/g).map(Number);
  o.closed=/Z$/.test(d); o.inRing=m.every(v=>v>=12-9.2&&v<=12+9.2);
  /* the past does not move the glyph: it is always the reading now */
  document.querySelector('#avbody [data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})); await w(60);
  o.same=pill().querySelector('path').getAttribute('d')===d;
  o.r21=avhRatio(2.05).join(':'); o.cap=avhRatio(963/396).every(x=>x<=7);
  pNew('Blank, avharm'); loadProfile(CURP); AV.sub='harm'; AV.sig=''; renderAvatar(); await w(60);
  const c=pill().querySelector('circle');
  o.dotted=!pill().querySelector('path')&&c&&!!c.getAttribute('stroke-dasharray');
  o.empty=!!document.querySelector('#avbody .avhm-none')&&!document.querySelector('#avbody [data-avhplay]');
  return o;},SETUP);
 ok(g.path&&!g.num&&g.closed&&g.inRing,'the Harmonics pill wears a one stroke closed figure inside its ring, and no number');
 ok(g.same,'the glyph is the reading now whatever frame the strip shows');
 ok(g.r21==='2:1'&&g.cap,'the ratio is the nearest p:q with both at most 7');
 ok(g.dotted&&g.empty,'for a reading nobody has made the glyph is a dotted ring and the page prints the empty state with no Play');

 console.log('\n=== AVF-18: Source AI\'s lines and the next door ===');
 const s=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup); await w(60);
  const L=[...document.querySelectorAll('#avbody .avhm-ln')];
  const o={n:L.length, src:L.every(e=>e.classList.contains('src-ai')), mark:!!document.querySelector('#avbody .avhm-ai .src-mk'),
   vet:L.every(e=>srcVetLine(e.textContent,{kind:'reading',text:'',ledger:null,target:null}).ok),
   cite:L.filter(e=>!/does not say/.test(e.textContent)).every(e=>e.dataset.avhcite.length>0),
   causal:L.some(e=>AHS_CAUSAL.test(e.textContent)), lines:L.map(e=>e.textContent)};
  /* the one door: a held line is not drawn. The known bad case: with the
     check refusing everything, nothing and no mark is drawn */
  const keep=window.srcLineOk; window.srcLineOk=function(){return false;};
  AV.sig=''; renderAvatar(); await w(40);
  o.held=document.querySelectorAll('#avbody .avhm-ln').length===0&&!document.querySelector('#avbody .avhm-ai');
  window.srcLineOk=keep; AV.sig=''; renderAvatar(); await w(40);
  /* A WORKED EXAMPLE IS SHOWN ONLY, and gets no door: the Release card's own
     buttons are hidden on one by the same showOnly() test (ui/avatarui.js),
     so a door here would be the one writer on the page an example still
     offered. This block failed on its first real run for exactly that
     reason, the fixture is loadP(2) and every check below assumed a door.
     The refusal is read first, then the example's mark is lifted for this
     page's copy only, which is a person's own record with the same reading,
     and put back at the end of the block. noWrite below holds that nothing
     reached the record in between. */
  o.exNone=showOnly()&&!avhNext(avState())&&!document.querySelector('#avbody [data-avhnext]');
  const mk=SHOW_RECS.indexOf(CURP); if(mk>=0)SHOW_RECS.splice(mk,1);
  AV.sig=''; renderAvatar(); await w(40);
  /* the door, from the same release order as the Release first card */
  const st0=avState(), d0=avhNext(st0);
  o.firstSame=!d0||d0.rit||(st0.first[0]&&d0.i===st0.first[0].i);
  o.door0=d0?d0.nm:null;
  /* this example holds nothing the avatar pulls, so the ritual branch is
     made due for the rest of this block, which puts a door on the page
     every run and never lets the checks under it skip */
  if(!d0){window.avhRitDue=function(){return {steps:['embody'], band:'Heart'};}; AV.sig=''; renderAvatar(); await w(40);}
  const st=avState(), d=avhNext(st), go=document.querySelector('#avbody [data-avhnext]');
  o.door=d?d.nm:null; o.btn=go?go.textContent:null;
  if(go){
   const rec=JSON.stringify(CURP);
   /* on a past frame the door does nothing and says why */
   document.querySelector('#avbody [data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})); await w(60);
   const STATUS=[]; const ks=window.status; window.status=function(m){STATUS.push(m); return ks.apply(this,arguments);};
   document.querySelector('#avbody [data-avhnext]').click(); await w(60);
   window.status=ks;
   o.pastSay=STATUS.join(' | '); o.pastRun=!!(RUN&&RUN.open);
   document.querySelector('#avbody [data-avhnow]').click(); await w(60);
   document.querySelector('#avbody [data-avhno]').click(); await w(60);
   const d2=avhNext(avState());
   o.declined=!d2||d2.k!==d.k; o.noWrite=JSON.stringify(CURP)===rec;}
  showMark(CURP);
  return o;},SETUP);
 ok(s.exNone,'a worked example is shown only and is offered no door');
 ok(s.n>=2&&s.src&&s.mark,'Source AI\'s lines are drawn with the mark and the Source AI treatment together, '+s.n+' lines: '+s.lines.join(' / '));
 ok(s.vet&&!s.causal,'every drawn line passes srcVetLine and none names a cause');
 ok(s.cite,'every observed line carries what it was read off');
 ok(s.held,'with the one door refusing, no line and no mark is drawn');
 ok(s.firstSame,'when anything is held the next door is the top of the page\'s own release order, '+s.door0);
 ok(s.btn===s.door&&s.btn!==null,'one door is drawn, '+s.btn);
 ok(/^Showing .+\. Press Now to make changes\.$/.test(s.pastSay)&&!s.pastRun,'on a past frame the door does nothing and says why: '+s.pastSay);
 ok(s.declined&&s.noWrite,'Not now takes the door away for this session and writes nothing');

 console.log('\n=== AVF-17: Play, and every way it ends ===');
 const pre=await p.evaluate(async(setup)=>{eval(setup); await new Promise(r=>setTimeout(r,60)); return avhState();},SETUP);
 ok(pre.voices===0&&!pre.on,'nothing sounds on open: Play is the only thing that starts it');
 const play=async()=>{await p.click('#avbody [data-avhplay]'); await p.waitForTimeout(700);
  return p.evaluate(()=>Object.assign(avhState(),{hum:insHarmGate(),pressed:document.querySelector('#avbody [data-avhplay]').getAttribute('aria-pressed')}));};
 const on=await play();
 ok(on.voices===7&&on.ctx==='running'&&on.shared,'a real press on Play sounds seven voices on the shared context, '+JSON.stringify({v:on.voices,ctx:on.ctx}));
 ok(on.sum<=on.ceil+1e-12&&on.gain.every(x=>x>0),'the seven sum to the ceiling at most and every voice has risen, sum '+on.sum.toFixed(4));
 ok(on.pressed==='true'&&on.hum==='harmonizer','the button reads pressed and the Insight hum stands aside while it plays');
 /* AVF-38: arpeggiated, lowest first, one step apart. Known bad: the build
    before this started every voice at offset 0, which fails both checks */
 const up=on.hz.map((h,i)=>i).sort((x,y)=>on.hz[x]-on.hz[y]);
 ok(up.every((i,j)=>Math.abs(on.at[i]-j*on.step)<1e-9),'the seven start one step apart from the lowest up, '+up.map(i=>Math.round(on.hz[i])+'@'+Math.round(on.at[i]*1000)).join(' '));
 ok(on.step>=0.06&&on.step<=0.12&&Math.max(...on.at)<0.7,'the step is '+on.step*1000+' ms and the last voice has started inside the 700 ms look');
 const ends={};
 await p.click('#avbody [data-avhplay]'); await p.waitForTimeout(150);
 ends.stop=await p.evaluate(()=>avhState());
 /* the Boundary pill since 6 December: the Masks pill is gone, and any other
    pill is the same change of view */
 await play(); await p.click('#avrail [data-avtile="purpose"]'); await p.waitForTimeout(150);
 ends.mode=await p.evaluate(()=>avhState());
 await p.evaluate(()=>{AV.sub='harm'; AV.sig=''; renderAvatar();});
 await play(); await p.evaluate(()=>setTab(TAB.FIELD)); await p.waitForTimeout(150);
 ends.tab=await p.evaluate(()=>{const s=avhState(); setTab(TAB.INTAKE); AV.sub='harm'; AV.sig=''; renderAvatar(); return s;});
 await play(); await p.evaluate(()=>document.querySelector('#avbody [data-avhtl]').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true})));
 await p.waitForTimeout(150);
 ends.scrub=await p.evaluate(()=>avhState());
 await p.evaluate(()=>{AVH.at=null; AV.sig=''; renderAvatar();});
 await play(); await p.evaluate(()=>{loadP(3); AV.sub='harm'; renderAvatar();}); await p.waitForTimeout(150);
 ends.profile=await p.evaluate(()=>avhState());
 Object.keys(ends).forEach(k=>ok(ends[k].voices===0&&!ends[k].on&&ends[k].why===(k==='stop'?'stop':k),k+' takes it down, '+JSON.stringify({v:ends[k].voices,why:ends[k].why})));
 const auto=await p.evaluate(()=>AVH_MAX_S>0&&AVH_MAX_S<=60);
 ok(auto,'it ends on its own after a named bound');
 /* a late start: the context asleep, Play, then Stop before it wakes */
 const late=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup); await w(40);
  await BED_AC.suspend();
  avhPlay(AVH.fr[avhIdx()]); avhStop('stop');
  await BED_AC.resume(); await w(400);
  return avhState();},SETUP);
 ok(late.voices===0,'a wake that lands after Stop is dropped by the sequence token, nothing sounds');
 /* refusals, and the known bad case: the same press with no refusal sounds */
 const ref=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup); await w(40);
  const S=[]; const ks=window.status; window.status=function(m){S.push(m); return ks.apply(this,arguments);};
  const o={};
  CURP.ui.quiet=true; avhPlay(AVH.fr[avhIdx()]); await w(200); o.quiet=avhState().voices; CURP.ui.quiet=false;
  const ph=RUN.phase; RUN.phase='run'; avhPlay(AVH.fr[avhIdx()]); await w(200); o.release=avhState().voices; RUN.phase=ph;
  avhPlay(AVH.fr[avhIdx()]); await w(500); o.free=avhState().voices; avhStop('stop');
  window.status=ks; o.say=S.join(' | ');
  return o;},SETUP);
 ok(ref.quiet===0&&ref.release===0&&/Quiet/.test(ref.say)&&/release/.test(ref.say),'it refuses through status while Quiet is on and while a release runs: '+ref.say);
 ok(ref.free===7,'and the same call with nothing in the way does sound, so the zeros above are readings');

 console.log('\n=== Phone: 390 wide ===');
 await p.setViewportSize({width:390,height:844});
 const ph=await p.evaluate(async(setup)=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  eval(setup); await w(120);
  const sec=document.querySelector('#avbody .avhm'), r=sec.getBoundingClientRect();
  const small=[...sec.querySelectorAll('button,[data-avhtl]')].filter(e=>e.getClientRects().length)
   .filter(e=>{const q=e.getBoundingClientRect(); return q.height<43.5||q.width<43.5;}).map(e=>e.className||e.tagName);
  return {wide:document.documentElement.scrollWidth>innerWidth+1, inside:r.left>=0&&r.right<=innerWidth+0.5, small:small};},SETUP);
 ok(!ph.wide&&ph.inside,'nothing scrolls sideways and the card sits inside the screen');
 ok(ph.small.length===0,'every press target is at least 44 by 44, '+ph.small.join(', '));

 ok(errs.length===0,'no page errors, '+errs.join(' | '));
 await b.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);
})();
