const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   THE AVATAR'S LEFT RAIL, S5 and M1, 20 December (docs/design/avatar/
   AVATAR_HANDSHAKE.md, the rulings 12, 14, 15, 16, 20, 40 and 41). Two tiles
   across the top, Questions and Boundary, then Whole and the seven points
   from Crown to Root, each row unfurling to the tags the avatar carries at
   that point and the challenges taken on there with their level dots.

   Held here, each against the real page in a real Chromium:
     the rows     eight, Whole then Crown to Root, in that order, the page
                  landing on Whole
     the unfurl   a press opens a row and a second closes it, any number can
                  stand open, and the open rows survive a reload
     the data     what a row shows is what avTagsOf and the Ritual page's own
                  level read (rit9Lv) say, a point with neither shows nothing
                  under its name, and nothing of the open state is on the
                  record
     the panel    a press on a point moves the right panel to that point and
                  Whole puts it back, through the selection the old picker set
     the tiles    Questions and Boundary, each with its meaning on hover and
                  tap, Questions opening the questions where they were and
                  Boundary the Boundary view with its way back; no Harmonics
                  tile (ruling 40), no Point picker, none of the sections the
                  rail replaced
     the ground   no warm ground anywhere in the rail (a background where red
                  less blue is 6 or more and red is over 215)
     the store    a browser store that throws opens every row shut and breaks
                  nothing

   Run from the repo root:
     NODE_PATH=/opt/node22/lib/node_modules node tests/avseats.js
   ============================================================ */
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}};
const wait=t=>new Promise(r=>setTimeout(r,t));
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const ctx=await b.newContext({viewport:{width:1440,height:900}});
 await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
 const p=await ctx.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto(FILE); await booted(p); await wait(300);

 /* one profile with something real at two points: two stories written
    through the page's own commit (avSeatAdd), and one Ritual challenge at the
    heart with 22 kept days, which is level 1 of the rule's levels */
 const SEED=async()=>p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(0); CURP.avatar=avatarBlank(); CURP.story={entries:[]};
  CURP.practice=CURP.practice||practiceBlank();
  CURP.practice.chal=[{id:'ch:st:IL',did:Array.from({length:22},(_,i)=>i)}];
  AV.whole=true; AV.seat=null; AV.face='story'; AV.sub='becoming'; AV.railOpen=null; AV.sig='';
  setTab(TAB.INTAKE); renderAvatar(); await w(60);
  const add=(bd,be,nb)=>{AV.seat=bd; AV.face='story'; AV.edit=null; AV.drafts[bd]={be:be,notbe:nb}; avSeatAdd(bd);};
  add('Heart','Someone who stays close when it gets hard.','My chest aches and I feel lonely and rejected when my partner goes quiet.');
  add('Solar','Someone who does the work and lets it be checked.','My stomach knots and I get angry when my boss checks my work.');
  AV.whole=true; AV.seat=null; AV.sig=''; renderAvatar(); await w(80);
  return true;});
 await SEED();

 console.log('\n=== the rows ===');
 const R=await p.evaluate(()=>{
  const rows=[...document.querySelectorAll('#lpanel #avrail .avr-r')];
  return {keys:rows.map(e=>e.dataset.avrow), names:rows.map(e=>e.querySelector('.avr-n').textContent),
   cur:rows.filter(e=>e.getAttribute('aria-current')==='true').map(e=>e.dataset.avrow),
   shut:rows.every(e=>e.getAttribute('aria-expanded')==='false'),
   open:rows.some(e=>e.closest('.avr-g').classList.contains('avr-open')),
   glyphs:rows.every(e=>!!e.querySelector('.avr-i svg')&&!!e.querySelector('.avr-v svg')),
   tips:rows.every(e=>!!e.getAttribute('data-tip-t')&&!!e.getAttribute('data-tip')),
   cols:rows.slice(1).map(e=>e.style.getPropertyValue('--c').trim()),
   want:(o=>AV_AREAS.map(A=>o[A.b]?seatCol(A.b):'#1B1714'))(avrOff(avState())), order:AV_AREAS.map(A=>A.b), nm:AV_AREAS.map(A=>A.nm),
   host:!!document.querySelector('#lpanel #avrail'), tabs:document.body.className.indexOf('tab-intake')>=0};});
 ok(R.host&&R.tabs,'the rail stands in the left panel on the Avatar');
 ok(R.keys.length===8&&R.keys[0]==='whole'&&R.keys.slice(1).join()===R.order.join(),'eight rows, Whole then Crown to Root, '+R.keys.join());
 ok(R.names.join()==='Whole,'+R.nm.join()&&R.names.join()==='Whole,Crown,Third eye,Throat,Heart,Solar plexus,Sacral,Root','the names read Whole, Crown, Third eye, Throat, Heart, Solar plexus, Sacral, Root, '+R.names.join());
 ok(R.cur.join()==='whole','the page lands on Whole, '+R.cur.join());
 ok(R.shut&&!R.open,'every row is shut before anything is pressed');
 ok(R.glyphs,'every row has its glyph and its chevron');
 ok(R.tips,'every row says its meaning on hover and tap');
 /* CHANGED 25 December: a colour in the build is a token with its Snow value as the fallback (tools/darktwin.py), so the value is what is compared */
 const lit=a=>a.map(x=>x.replace(/^var\(--tw-[\w-]+,(.*)\)$/,'$1')).join();
 ok(lit(R.cols)===lit(R.want),'each point\'s glyph is ink, and wears its own seat colour only while something held there is not passing (ruling 38), '+R.cols.join());

 console.log('\n=== the unfurl ===');
 const row=k=>p.locator('#avrail .avr-r[data-avrow="'+k+'"]');
 const st=()=>p.evaluate(()=>{const o={}; document.querySelectorAll('#avrail .avr-r').forEach(e=>{o[e.dataset.avrow]=e.getAttribute('aria-expanded')==='true';}); return o;});
 await row('Heart').click(); await wait(150);
 let s1=await st();
 ok(s1.Heart===true&&Object.keys(s1).filter(k=>s1[k]).length===1,'a press opens that row and no other, '+JSON.stringify(s1));
 await row('Crown').click(); await wait(150);
 let s2=await st();
 ok(s2.Heart===true&&s2.Crown===true,'any number of rows stand open at once, '+JSON.stringify(s2));
 await row('Heart').click(); await wait(150);
 let s3=await st();
 ok(s3.Heart===false&&s3.Crown===true,'a second press on a row closes it and leaves the others, '+JSON.stringify(s3));
 await row('Heart').click(); await wait(150);
 await row('whole').click(); await wait(150);

 console.log('\n=== what an open row holds is the record\'s ===');
 await row('Solar').click(); await wait(150);
 const D=await p.evaluate(()=>{
  const st=avState(), names=t=>t.map(x=>avTagNm(x.t));
  const grp=b=>document.querySelector('#avrail .avr-r[data-avrow="'+b+'"]').closest('.avr-g');
  const pills=b=>[...grp(b).querySelectorAll('.avr-bd .avr-p')].map(e=>e.textContent.trim());
  const o={};
  o.heartWant=names(avTagsOf(st,'Heart')); o.heartGot=pills('Heart');
  o.solarWant=names(avTagsOf(st,'Solar')); o.solarGot=pills('Solar');
  /* Whole holds every point's, each with its point's own glyph */
  let all=[]; AV_AREAS.forEach(A=>{all=all.concat(names(avTagsOf(st,A.b)));});
  o.wholeWant=all; o.wholeGot=pills('whole'); o.wholeIc=[...grp('whole').querySelectorAll('.avr-p')].every(e=>!!e.querySelector('svg')&&!!e.getAttribute('data-tip'));
  o.pillEdge=[...document.querySelectorAll('#avrail .avr-p:not(.avr-pc)')].map(e=>{const c=getComputedStyle(e); return [c.borderTopWidth,c.borderTopColor,c.backgroundColor,c.fontSize,c.fontWeight].join('|');});
  /* the challenge: the Ritual page's own read of the same row */
  const lv=rit9Lv('st:IL'), c=[...grp('Heart').querySelectorAll('.avr-c')];
  o.chalRows=c.length; o.chalName=c[0]&&c[0].querySelector('.avr-cn').textContent;
  o.dots=c[0]?c[0].querySelectorAll('.avr-d').length:0; o.filled=c[0]?c[0].querySelectorAll('.avr-d.avr-y').length:0;
  o.lvN=lv.N; o.lvFull=lv.full; o.want=(ritChallenge({}).filter(x=>x.id==='st:IL')[0]||{}).nm;
  o.noNumber=!/\d/.test(grp('Heart').querySelector('.avr-bd').textContent);
  o.dotTip=!!(c[0]&&c[0].querySelector('.avr-ds').getAttribute('data-tip'));
  /* a seat with nothing at it unfurls to nothing, no placeholder */
  return o;});
 ok(D.heartWant.length>0&&JSON.stringify(D.heartGot)===JSON.stringify(D.heartWant),'Heart\'s pills are avTagsOf\'s tags, '+JSON.stringify([D.heartGot,D.heartWant]));
 ok(D.solarWant.length>0&&JSON.stringify(D.solarGot)===JSON.stringify(D.solarWant),'Solar\'s pills are avTagsOf\'s tags, '+JSON.stringify([D.solarGot,D.solarWant]));
 ok(D.wholeWant.length>0&&JSON.stringify(D.wholeGot)===JSON.stringify(D.wholeWant)&&D.wholeIc,'Whole holds every point\'s tags, each with its point\'s glyph and meaning, '+JSON.stringify([D.wholeGot,D.wholeWant]));
 /* CHANGED 21 December, owner ruling: Avatar batch A, "make those drop downs the color of the chakra". A point's own tags (.avr-pc) wear the point's FLOW_MID edge and a tint (tests/avatarbatch.js holds them); the neutral white pill with the #D3CFCA edge is Whole's, which stays neutral. */
 ok(D.pillEdge.length>0&&D.pillEdge.every(x=>x==='1px|rgb(211, 207, 202)|rgb(255, 255, 255)|12px|500'),'a pill is white with a 1px #D3CFCA edge, 12 and 500, '+D.pillEdge[0]);
 ok(D.chalRows===1&&D.chalName===D.want,'Heart shows the one challenge the record has taken on, not the two the Ritual page offers there, '+D.chalRows+' '+D.chalName);
 ok(D.lvN>0&&D.dots===D.lvN&&D.filled===D.lvFull&&D.lvFull===1,'its dots are the levels the rule has and the levels climbed, '+D.filled+' of '+D.dots+' against rit9Lv '+D.lvFull+' of '+D.lvN);
 ok(D.noNumber&&D.dotTip,'no number is printed and the dots say their level on hover and tap');

 const E=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  const rt=document.querySelector('#avrail .avr-r[data-avrow="Root"]'); rt.click(); await w(150);
  const g=document.querySelector('#avrail .avr-r[data-avrow="Root"]').closest('.avr-g');
  const o={open:document.querySelector('#avrail .avr-r[data-avrow="Root"]').getAttribute('aria-expanded')==='true',
   kids:g.children.length, text:g.textContent.replace(/\s+/g,' ').trim(), want:avTagsOf(avState(),'Root').length, chals:avSeatChals('Root').length};
  /* a seat with no story and no challenge: one child, the row itself */
  document.querySelector('#avrail .avr-r[data-avrow="Root"]').click(); await w(100);
  document.querySelector('#avrail .avr-r[data-avrow="whole"]').click(); await w(100);
  return o;});
 ok(E.open&&E.want===0&&E.chals===0&&E.kids===1&&E.text==='Root','a point with no tag and no challenge unfurls to nothing under its name, '+JSON.stringify(E));

 console.log('\n=== the open rows survive a reload ===');
 await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  const shut=k=>{const e=document.querySelector('#avrail .avr-r[data-avrow="'+k+'"]'); if(e&&e.getAttribute('aria-expanded')==='true')e.click();};
  const open=k=>{const e=document.querySelector('#avrail .avr-r[data-avrow="'+k+'"]'); if(e&&e.getAttribute('aria-expanded')!=='true')e.click();};
  ['whole','Crown','3rd Eye','Throat','Heart','Solar','Sacral','Root'].forEach(shut); await w(80);
  open('Crown'); await w(80); open('Heart'); await w(80); open('Root'); await w(80); return true;});
 const stored=await p.evaluate(()=>{try{return localStorage.getItem('atuned-avatar-rail');}catch(e){return null;}});
 ok(!!stored&&Object.keys(JSON.parse(stored)).sort().join()==='Crown,Heart,Root','the open rows are in the browser store, '+stored);
 await p.reload(); await booted(p); await wait(400);
 await SEED();
 const after=await st();
 ok(after.Crown===true&&after.Heart===true&&after.Root===true&&Object.keys(after).filter(k=>after[k]).length===3,'after a reload the same three rows stand open, '+JSON.stringify(after));
 const rec=await p.evaluate(()=>JSON.stringify(saveProfile(CURP)));
 ok(rec.indexOf('avatar-rail')<0&&rec.indexOf('avrail')<0,'the open state is not on the record');

 console.log('\n=== a press on a point drives the right panel ===');
 const panel=()=>p.evaluate(()=>{const e=document.querySelector('#insight .avs-nm'); return e?e.textContent.replace(/\s+/g,' ').trim():'(none)';});
 const whole0=await panel();
 await row('Crown').click(); await wait(200);
 const crown=await panel();
 await row('Heart').click(); await wait(200);
 const heart=await panel();
 ok(/Crown/.test(crown)&&/Heart/.test(heart)&&crown!==heart,'the right panel follows the point pressed, '+JSON.stringify([crown,heart]));
 const cur=await p.evaluate(()=>[...document.querySelectorAll('#avrail .avr-r[aria-current="true"]')].map(e=>e.dataset.avrow).join());
 ok(cur==='Heart','one row is current, the one pressed, '+cur);
 const sel=await p.evaluate(()=>({seat:AV.seat,whole:AV.whole,st:avState().seat}));
 ok(sel.seat==='Heart'&&sel.whole===false&&sel.st==='Heart','it is the selection the old picker set, AV.seat, '+JSON.stringify(sel));
 await row('whole').click(); await wait(200);
 const whole1=await panel();
 const w1=await p.evaluate(()=>({seat:AV.seat,whole:AV.whole,cur:[...document.querySelectorAll('#avrail .avr-r[aria-current="true"]')].map(e=>e.dataset.avrow).join()}));
 ok(w1.whole===true&&w1.seat===null&&w1.cur==='whole'&&whole1===whole0&&whole1!==heart,'Whole shows what the page showed on arrival, '+JSON.stringify([whole0,whole1,heart]));
 /* the figure's own points set the same selection and the rail follows */
 await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)); avPickSeat('voice'); await w(150);});
 const fig=await p.evaluate(()=>[...document.querySelectorAll('#avrail .avr-r[aria-current="true"]')].map(e=>e.dataset.avrow).join());
 ok(fig==='Throat','a point pressed on the figure is current in the rail, '+fig);
 await row('whole').click(); await wait(150);

 console.log('\n=== the tiles ===');
 const T=await p.evaluate(()=>{
  const t=[...document.querySelectorAll('#lpanel .avr-tile')], q=document.querySelector('[data-avtile="questions"]'), bd=document.querySelector('[data-avtile="purpose"]');
  const cs=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect(); return {h:Math.round(r.height),rad:c.borderTopLeftRadius,bg:c.backgroundColor,sh:c.boxShadow,fs:c.fontSize,fw:c.fontWeight,col:c.color,svg:Math.round(e.querySelector('svg').getBoundingClientRect().width)};};
  const body=document.getElementById('lpanel').innerText;
  return {n:t.length, names:t.map(e=>e.textContent.trim()), tips:t.every(e=>!!e.getAttribute('data-tip-t')&&!!e.getAttribute('data-tip')),
   tipT:t.map(e=>e.getAttribute('data-tip-t')), sub:bd&&bd.getAttribute('data-avsub'), q:cs(q),
   harmTile:document.querySelectorAll('[data-avtile="harm"],[data-avsub="harm"],#lpanel [data-avharm]').length, harmWord:/Harmonics/.test(body),
   pressed:t.map(e=>e.getAttribute('aria-pressed')), top:t[0].getBoundingClientRect().top<document.querySelector('#avrail .avr-seats').getBoundingClientRect().top,
   stagePills:document.querySelectorAll('#avbody .avs-subs,#avbody [data-avsub]').length};});
 ok(T.n===3&&T.names.join()==='Avatar,Boundary,Refine CQ'&&T.top,'three tiles stand across the top, Avatar, Boundary and Refine CQ, above the rows (RL1, rule 328: was Questions and Boundary), '+T.names.join());
 ok(T.tips&&T.tipT.join()==='Avatar,Boundary,Refine CQ','each tile says its meaning on hover and tap');
 ok(T.sub==='purpose'&&T.stagePills===0,'Boundary is the page\'s own purpose switch and the stage\'s lone switch is gone, '+T.sub+' '+T.stagePills);
 ok(T.harmTile===0&&!T.harmWord,'no Harmonics tile and no Harmonics word in the rail (ruling 40)');
 ok(T.q.h===64&&T.q.rad==='14px'&&T.q.fs.replace('px','')>=14&&T.q.fw==='500'&&T.q.svg===22&&T.q.col==='rgb(27, 23, 20)'&&/rgba\(27, 23, 20, 0\.1\)/.test(T.q.sh),'a tile is 64 high, 14 round (the Body comp\'s), a 1px inset edge, glyph 22, label 14 or more at 500 in ink, '+JSON.stringify(T.q));
 ok(T.pressed.join()==='true,false,false','at rest the Avatar tile is on, Boundary and Refine CQ are not (RL1)');

 const Q=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), vis=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().width>0;
  document.querySelector('[data-avtile="questions"]').click(); await w(200);
  /* CHANGED 22 December, owner ruling: Avatar modes. Refine CQ leaves the rail with only its three tiles, so the intake host and the
     situations stand in #avcq in the centre, and the rows are hidden (still there) while it is open. */
  const o={on:document.querySelector('[data-avtile="questions"]').getAttribute('aria-pressed'), inSlot:!!document.querySelector('#avbody #avcq #avqslot #iqbody'),
   shown:vis(document.getElementById('iqbody')), rows:[...document.querySelectorAll('#avrail .avr-r')].filter(vis).length, sit:document.querySelectorAll('#avrail .avd-one').length};
  /* a repaint while the questions stand must not take them away (round PP) */
  renderAvatar(); await w(150);
  o.kept=!!document.querySelector('#avbody #avcq #avqslot #iqbody')&&vis(document.getElementById('iqbody'));
  document.querySelector('[data-avtile="questions"]').click(); await w(200);
  o.off=document.querySelector('[data-avtile="questions"]').getAttribute('aria-pressed'); o.home=document.getElementById('iqbody').parentNode.id; o.hidden=!vis(document.getElementById('iqbody'));
  o.rowsBack=document.querySelectorAll('#avrail .avr-r').length;
  return o;});
 ok(Q.on==='true'&&Q.inSlot&&Q.shown&&Q.rows===0,'Questions opens the intake questions, now in the centre\'s #avcq (22 December, Avatar modes), '+JSON.stringify(Q));
 ok(Q.kept,'a repaint with the questions open does not take them away');
 ok(Q.off==='false'&&Q.home==='iq'&&Q.hidden&&Q.rowsBack===8,'a second press shuts them, the host goes home and the eight rows come back, '+JSON.stringify([Q.off,Q.home,Q.hidden,Q.rowsBack]));

 const B=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t)), vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0;
  document.querySelector('[data-avtile="purpose"]').click(); await w(250);
  const o={sub:AV.sub, avp:!!document.querySelector('#avbody .avp'), lcol:vis(document.getElementById('lcol')), back:document.querySelectorAll('#avrail [data-avtile="purpose"][aria-pressed="true"]').length};
  /* CHANGED 22 December, owner ruling: Avatar modes. The centre carries no Boundary pill any more; the pressed Boundary tile in the left rail is the way back. */
  document.querySelector('#avrail [data-avtile="purpose"]').click(); await w(250);
  o.sub2=AV.sub; o.rows=document.querySelectorAll('#avrail .avr-r').length; o.lcol2=vis(document.getElementById('lcol'));
  o.on=document.querySelector('[data-avtile="purpose"]').getAttribute('aria-pressed');
  return o;});
 ok(B.sub==='purpose'&&B.avp,'Boundary opens the Boundary view, '+JSON.stringify(B));
 /* CHANGED 21 December, owner ruling: Avatar batch A. "When I click on boundary, the center panel should switch to boundary. This shouldn't change the entire page." The 18 November no-rails ruling is replaced: the left rail stands on Boundary. The pressed Boundary pill in the centre stays as a second way back. */
 ok(B.lcol&&B.back===1,'and the left rail stands on the Boundary view (batch A, replaces the 18 November no-rails ruling), with the pressed Boundary tile in the rail as the way back (22 December, Avatar modes)');
 ok(B.sub2==='becoming'&&B.rows===8&&B.lcol2&&B.on==='false','the way back lands on the Avatar with the rail, '+JSON.stringify([B.sub2,B.rows,B.lcol2,B.on]));

 console.log('\n=== what the rail replaced is gone from the build ===');
 const G=await p.evaluate(()=>{
  const q=s=>document.querySelectorAll(s).length;
  const secs=['avinsp','avmkin','avnrg','avfield','avsum'].map(k=>k+':'+q('.lsec[data-sec="'+k+'"]'));
  return {pick:q('.avin-pick'), secs, ids:['avinsp','avmkin','avnrg','avfdock','avsum','avdetail','avdethome'].filter(i=>document.getElementById(i)),
   vals:q('#lpanel .avin-v,#lpanel .avin-vals'), title:q('#lpanel .avin-hd,#lpanel .avin-t'), field:q('[data-avifield]'),
   rel:q('#lpanel [data-avf="notbe"]'), story:q('[data-avface]'), mask:q('#lpanel [data-avmask]'),
   fns:['avPickHTML','avInspHTML','avInspPaint','avMenu','avSumPaint','avNrgPaint','avDetPlace','avFieldLend'].filter(f=>typeof window[f]==='function'),
   sat:q('#lpanel [data-avsat]'), onFigure:q('#avbody [data-avsat]')};});
 ok(G.pick===0,'no .avin-pick anywhere, '+G.pick);
 ok(G.secs.every(s=>/:0$/.test(s))&&G.ids.length===0,'no Point, Mask, Energy, Field or Summary section in the document, '+G.secs.join()+' '+G.ids.join());
 ok(G.vals===0&&G.title===0&&G.field===0&&G.rel===0&&G.story===0&&G.mask===0,'no Charge, Cleared or Held tiles, no title block, no Open in the Field, no To release box, no Your story or Intake card, no Mask picker, '+JSON.stringify(G));
 ok(G.fns.length===0,'none of the functions that drew them is left in the build, '+G.fns.join());
 const A2=await p.evaluate(()=>({gone:document.querySelectorAll('.lsec[data-sec="avrb"],#avrel,#avbec,#avemb,[data-avrb],.avq,.avq-one,.avr-heard,.avr-bank,.avr-gh:not([aria-label="Sub-Avatars"]>.avr-gh),[data-avfirst]').length,
  secs:[...document.querySelectorAll('#lpanel>.lsec.av-rail')].filter(e=>e.getClientRects().length).map(e=>e.dataset.sec).join(),
  txt:/Release first|Heard|Banked|Become/.test(document.getElementById('lpanel').innerText), src:/Source AI/.test(document.getElementById('lpanel').innerText)}));
 ok(A2.gone===0&&A2.secs==='avseats'&&!A2.txt,'the rail is the tiles, Whole and the seven rows and nothing else: no Release, Become, Heard, Banked or Release first, '+JSON.stringify(A2));
 ok(!A2.src,'no shown Source AI in the rail (it reads SeaQ)');
 ok(G.sat===7&&G.onFigure===0,'the seven rows carry data-avsat, the seven the old picker\'s, and none stands on the stage, '+G.sat+' '+G.onFigure);

 console.log('\n=== no warm ground in the rail ===');
 const W=await p.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  /* the rows open, so the pills and the dots are measured too */
  ['whole','Crown','Heart','Solar'].forEach(k=>{const e=document.querySelector('#avrail .avr-r[data-avrow="'+k+'"]'); if(e.getAttribute('aria-expanded')!=='true')e.click();});
  await w(200);
  const warm=c=>{const m=/rgba?\(([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?/.exec(c); if(!m)return false;
   const a=m[4]===undefined?1:+m[4]; return a>0&&(+m[1])-(+m[3])>=6&&(+m[1])>215;};
  const bad=[];
  document.querySelectorAll('#lpanel, #lpanel *').forEach(e=>{
   const c=getComputedStyle(e);
   if(warm(c.backgroundColor))bad.push((e.id?'#'+e.id:e.className&&e.className.baseVal===undefined?'.'+String(e.className).split(' ')[0]:e.tagName)+' '+c.backgroundColor);
   (c.backgroundImage.match(/rgba?\([^)]*\)/g)||[]).forEach(x=>{if(warm(x))bad.push((e.id?'#'+e.id:e.tagName)+' image '+x);});});
  return {bad:bad.slice(0,8), n:document.querySelectorAll('#lpanel *').length};});
 ok(W.bad.length===0&&W.n>50,'no background in #lpanel with red less blue at 6 or more and red over 215, '+W.bad.join(' | ')+' of '+W.n+' elements');

 console.log('\n=== a browser store that throws ===');
 const ctx2=await b.newContext({viewport:{width:1440,height:900}});
 await ctx2.addInitScript(require('./seed.js').FULL_SIGHT);
 await ctx2.addInitScript(()=>{
  const real=Storage.prototype;
  ['getItem','setItem','removeItem'].forEach(k=>{const o=real[k]; real[k]=function(key){
   if(String(key)==='atuned-avatar-rail')throw new Error('blocked'); return o.apply(this,arguments);};});});
 const p2=await ctx2.newPage(); const errs2=[]; p2.on('pageerror',e=>errs2.push(String(e.message)));
 await p2.goto(FILE); await booted(p2); await wait(300);
 const X=await p2.evaluate(async()=>{
  const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(0); AV.railOpen=null; AV.whole=true; AV.seat=null; setTab(TAB.INTAKE); AV.sig=''; renderAvatar(); await w(80);
  const shut=[...document.querySelectorAll('#avrail .avr-r')].every(e=>e.getAttribute('aria-expanded')==='false');
  document.querySelector('#avrail .avr-r[data-avrow="Crown"]').click(); await w(150);
  const e=document.querySelector('#avrail .avr-r[data-avrow="Crown"]');
  return {shut, rows:document.querySelectorAll('#avrail .avr-r').length, opens:e.getAttribute('aria-expanded')==='true'};});
 ok(X.shut&&X.rows===8&&X.opens,'with the store refusing the key every row opens shut, a press still opens it for the session, '+JSON.stringify(X));
 ok(errs2.length===0,'and nothing throws, '+errs2.join(' | '));

 ok(!errs.length,'no page errors, '+errs.join(' | '));
 await b.close();
 console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
 process.exit(FAIL?1:0);})();
