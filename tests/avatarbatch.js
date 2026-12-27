const {chromium}=require('playwright');const path=require('path');
/* ============================================================
   AVATAR BATCH A, 21 December, owner rulings (his words to the art director):
   "When I click on boundary, the center panel should switch to boundary. This
   shouldn't change the entire page. Energy, org, energy body in the left-hand
   menu. Put them all in the same row. If I select whole, I get that it opens up,
   but the right-hand panel should change... the tags, whole, third eye, throat.
   Can you make those drop downs the color of the chakra? ... Add some animation,
   ease in and out ... same interaction styles across our site ... AAA quality."
   node tests/avatarbatch.js     Real Chromium, 1920 by 1080, Sofia, full sight.
   ATUNED_FILE overrides source.html.

     BOUNDARY   a press on the Boundary tile switches the centre panel and
                nothing else: the left menu's seat rows and layer buttons are the
                same nodes, the right rail's markup is the same, the columns and
                the top nav have the same boxes, and the grid does not reflow
     ROW        Energy, Auric and Energy body are one segmented row: one .seg
                track, one top, in that order
     RIGHT      a press on Whole or on a point changes what the right panel reads,
                on the Avatar and on the Boundary view alike
     COLOUR     a point's tags carry that point's FLOW_MID colour (read from the
                page's own table), Whole's stay neutral
     MOTION     --m-open 280ms, --m-close 200ms, --m-panel 220ms on the house
                curves, applied to the dropdown (open and shut), the plate's
                crossfade and the centre swap, and reduced motion keeps the
                opacity and drops the travel

   AVATAR MODES, 22 December, owner rulings (his words to the art director): "When I click on the boundary button, my screen,
   left-hand rail underneath the main buttons, where it says whole, crown, etc. That gets replaced with the fields for my
   boundary and for my up triangle and down triangle... the fields in the center column on the right-hand side move to the left
   rail. Then the boundary takes up the full space. And then the insight would be if I select the up triangle, down triangle,
   any of the corners or any of the sides of the 6-sided shape... when I do refine CQ, the buttons underneath that left-hand
   side go away as well."

     MODES      the left rail always starts with Avatar, Boundary, Refine CQ; Avatar shows the layer row and the seats,
                Boundary hides both and holds the Boundary fields (same inputs, same save), Refine CQ hides both and holds
                nothing; leaving either restores the Avatar rail's very nodes
     CENTRE     in Boundary the centre holds the drawing alone, filling the panel
     PARTS      the up triangle, the down triangle, the six corners and the six sides are each selectable, the selection is
                drawn in its stroke, and the right rail reads that part and nothing else
     CQ MOUNT   Refine CQ puts one question in #avcq in the centre, not in the rail (26 December)
   ============================================================ */
const FILE=process.env.ATUNED_FILE||path.resolve('source.html');
let PASS=0,FAIL=0;const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000});}catch(e){}};
const wait=t=>new Promise(r=>setTimeout(r,t));
const rgb=h=>{const v=parseInt(h.slice(1),16);return 'rgb('+(v>>16)+', '+(v>>8&255)+', '+(v&255)+')';};
const SEATS={Root:'#D14743',Sacral:'#AA6821',Solar:'#917401',Heart:'#00885C',Throat:'#0281A4','3rd Eye':'#5773C6',Crown:'#8C63C2'};
const OPEN=async(p)=>p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
 try{localStorage.removeItem('atuned-avatar-rail');}catch(e){}
 loadP(1); AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.railOpen={}; AV.sig='';
 setTab(TAB.INTAKE); renderAvatar(); await w(1500);});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 require('./net.js').guardBrowser(b);
 const ctx=await b.newContext({viewport:{width:1920,height:1080}});
 await ctx.addInitScript(require('./seed.js').FULL_SIGHT);
 const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
 await p.goto('file://'+FILE+'?dev=1'); await booted(p); await wait(300);
 await OPEN(p);

 console.log('\n=== the row: Energy, Auric, Energy body ===');
 const L=await p.evaluate(()=>{
  const R=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};};
  const q=k=>document.querySelector('#avrail [data-avlay="'+k+'"]');
  const bt=['torus','aura','ebody'].map(q);
  return {names:bt.map(e=>e&&e.textContent.trim()), r:bt.map(e=>e&&R(e)), seg:bt.map(e=>e&&!!e.closest('.seg')), same:bt.every(e=>e&&e.parentNode===bt[0].parentNode),
   n:document.querySelectorAll('#avrail .seg').length, tag:bt.map(e=>e&&e.tagName), pressed:bt.map(e=>e&&e.getAttribute('aria-pressed'))};});
 ok(L.names.join()==='Energy,Auric,Energy body','ROW: the three read Energy, Auric, Energy body, '+L.names.join());
 ok(L.r.every(x=>x&&Math.abs(x.y-L.r[0].y)<=1)&&L.r[0].x<L.r[1].x&&L.r[1].x<L.r[2].x,'ROW: one row, the same top and left to right, '+JSON.stringify(L.r.map(x=>[Math.round(x.x),Math.round(x.y)])));
 ok(L.seg.every(Boolean)&&L.same&&L.n===1,'ROW: they share one .seg track, the site\'s segmented row, '+JSON.stringify([L.seg,L.same,L.n]));
 ok(L.r.every(x=>x.h>=44),'ROW: each is still a 44 pixel target, '+L.r.map(x=>x.h).join());
 ok(L.tag.every(t=>t==='BUTTON')&&L.pressed.join()==='true,true,false','ROW: still three switches, Energy and Auric on, Energy body off, '+L.pressed.join());

 console.log('\n=== Boundary: the centre panel only ===');
 const B=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const R=s=>{const e=document.querySelector(s); if(!e)return null; const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10).join();};
  const strip=h=>h.replace(/ aria-pressed="[a-z]+"/g,'').replace(/ avr-on(?=["' ])/g,'');
  /* CHANGED 22 December, owner ruling: Avatar modes. The Boundary fields are the rail's own child while Boundary is open, so the
     rail's markup is read without them */
  const railHTML=()=>{const c=document.getElementById('avrail').cloneNode(true); c.querySelectorAll('.avr-bnd').forEach(e=>e.remove()); return strip(c.innerHTML);};
  const rail=document.getElementById('avrail'), seats=rail.querySelector('.avr-seats'), seg=rail.querySelector('.avr-seg');
  const rows=[...rail.querySelectorAll('.avr-r')];
  /* CHANGED 22 December, owner ruling: Avatar modes. The seat list and the layer row are hidden in Boundary mode (they are the
     same nodes, checked below as kept), so their boxes leave this comparison and are asserted hidden in the MODES block. */
  const SEL=['#lpanel','#rpanel','#lcol','#rcol','.top','#avrail','#stage','.mid'];
  const snap=()=>({rects:SEL.map(R), tpl:getComputedStyle(document.querySelector('.mid')).gridTemplateColumns,
   /* the guide's circle is per screen: the Avatar has help rows and Boundary none, so its own hidden flag is read apart */
   nav:document.querySelector('.top')?document.querySelector('.top').innerHTML.replace(/<button[^>]*id="guidebtn"[^>]*>/,t=>t.replace(' hidden=""','')).length:0,
   guide:!!(document.getElementById('guidebtn')&&!document.getElementById('guidebtn').hidden), rpanel:document.getElementById('rpanel').innerHTML,
   rail:railHTML(), vis:['lcol','rcol'].map(i=>{const e=document.getElementById(i);return !!e&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none';}),
   avbody:document.getElementById('avbody').innerHTML.length});
  const a=snap();
  document.querySelector('#avrail [data-avtile="purpose"]').click(); await w(60);
  const mid=document.querySelector('#avbody>.av'); const mAn=mid&&{n:getComputedStyle(mid).animationName,d:getComputedStyle(mid).animationDuration,t:getComputedStyle(mid).animationTimingFunction};
  await w(500);
  const c=snap();
  const kept={seats:rail.querySelector('.avr-seats')===seats, seg:rail.querySelector('.avr-seg')===seg, rows:[...rail.querySelectorAll('.avr-r')].every((r,i)=>r===rows[i]),
   rail:document.getElementById('avrail')===rail};
  const o={a,c,kept,mAn,sub:AV.sub,avp:!!document.querySelector('#avbody .avp'),hid:['.avr-seats','.avr-lays'].map(q=>rail.querySelector(q).getClientRects().length===0),tile:document.querySelector('#avrail [data-avtile="purpose"]').getAttribute('aria-pressed'),
   avTile:document.querySelector('#avrail [data-avtile="avatar"]').getAttribute('aria-pressed')};
  /* and back, by the same tile */
  document.querySelector('#avrail [data-avtile="purpose"]').click(); await w(500);
  o.back={sub:AV.sub,avp:!!document.querySelector('#avbody .avp'),fig:!!document.getElementById('avfig'),kept:rail.querySelector('.avr-seats')===seats,tile:document.querySelector('#avrail [data-avtile="purpose"]').getAttribute('aria-pressed')};
  return o;});
 ok(B.sub==='purpose'&&B.avp,'BOUNDARY: the centre panel shows Boundary, '+B.sub);
 ok(B.tile==='true'&&B.avTile==='false','BOUNDARY: the Boundary tile reads pressed and Avatar not, '+B.tile+' '+B.avTile);
 ok(B.a.avbody!==B.c.avbody,'BOUNDARY: the centre panel\'s markup changed');
 ok(B.kept.rail&&B.kept.seats&&B.kept.seg&&B.kept.rows,'BOUNDARY: the left menu\'s rail, seat rows and layer row are the same nodes, not repainted, '+JSON.stringify(B.kept));
 ok(B.a.rail===B.c.rail,'BOUNDARY: the left menu\'s markup is the same apart from the tile\'s pressed state and the fields it now holds');
 ok(B.hid.every(Boolean),'BOUNDARY: and the seat list and the layer row are hidden, not drawn, '+B.hid);
 ok(B.a.rpanel===B.c.rpanel,'BOUNDARY: the right rail\'s markup is untouched');
 ok(B.a.rects.join('|')===B.c.rects.join('|'),'BOUNDARY: the left menu, right rail, top nav and stage have the same boxes (no reflow), '+B.a.rects.join(' | ')+'  VS  '+B.c.rects.join(' | '));
 ok(B.a.tpl===B.c.tpl&&B.c.vis[0]&&B.c.vis[1],'BOUNDARY: the page grid is the same and both columns are drawn, '+B.a.tpl+' / '+B.c.tpl+' '+B.c.vis);
 ok(B.a.nav===B.c.nav,'BOUNDARY: the top nav is untouched');
 /* CHANGED 25 December, one card a page (ui/pagepop.js): Boundary has a card of its own, so the circle stays on it */
 ok(B.a.guide&&B.c.guide,'BOUNDARY: the guide circle stays on the Avatar and on Boundary, whose card it brings back, '+B.a.guide+' '+B.c.guide);
 ok(B.back.sub==='becoming'&&!B.back.avp&&B.back.fig&&B.back.kept&&B.back.tile==='false','BOUNDARY: the same tile again is the way back and the rail is still the same node, '+JSON.stringify(B.back));
 ok(B.mAn&&B.mAn.n==='avsIn'&&B.mAn.d==='0.22s'&&B.mAn.t==='cubic-bezier(0.22, 1, 0.36, 1)','MOTION: the centre swap fades in on --m-panel and the house out curve, '+JSON.stringify(B.mAn));

 console.log('\n=== the right panel follows Whole and a point ===');
 const Rt=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const nm=()=>{const e=document.querySelector('#insight .avs-nm');return e?e.textContent.trim():null;};
  const body=()=>{const e=document.getElementById('insrd');return e?e.textContent.replace(/\s+/g,' ').trim():'';};
  const row=k=>document.querySelector('#avrail [data-avrow="'+k+'"]');
  const o={};
  AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.railOpen={}; AV.sig=''; renderAvatar(); await w(500);
  o.whole0=nm(); o.whole0b=body();
  row('Throat').click(); await w(60); o.xf=!!document.querySelector('#insight.avs-xf .avs-xo'); o.xfIds=document.querySelectorAll('#insight .avs-xo [id]').length; await w(500);
  o.throat=nm(); o.throatB=body(); o.xfGone=!document.querySelector('#insight .avs-xo');
  row('3rd Eye').click(); await w(600); o.third=nm(); o.thirdB=body();
  row('whole').click(); await w(600); o.whole1=nm(); o.whole1b=body();
  /* CHANGED 22 December, owner ruling: Avatar modes. The seat rows are hidden in Boundary mode, so a point is no longer pressed
     there; on Boundary the plate answers a press on a part of the drawing (the up triangle) and the centre stays on Boundary. */
  document.querySelector('#avrail [data-avtile="purpose"]').click(); await w(400);
  document.querySelector('#avbody [data-avpart="cu0"]').dispatchEvent(new MouseEvent('click',{bubbles:true})); await w(600);
  o.onB={nm:nm(),sub:AV.sub,avp:!!document.querySelector('#avbody .avp'),body:body()};
  document.querySelector('#avrail [data-avtile="avatar"]').click(); await w(500);
  return o;});
 /* Whole's plate is titled with the day (its daily reading, DR1) and a point's with its name */
 ok(/^\w+day \d+ \w+$/.test(Rt.whole0)&&Rt.throat==='Throat'&&Rt.third==='Third eye'&&Rt.whole1===Rt.whole0,'RIGHT: the plate reads Whole (the day), then Throat, then Third eye, then Whole again, '+[Rt.whole0,Rt.throat,Rt.third,Rt.whole1]);
 ok(Rt.throatB&&Rt.throatB!==Rt.whole0b&&Rt.thirdB!==Rt.throatB&&Rt.whole1b===Rt.whole0b,'RIGHT: each reads its own text, and Whole reads the same as it did');
 ok(Rt.xf&&Rt.xfGone&&Rt.xfIds===0,'RIGHT: the old reading fades out under the new, with no duplicate ids, and is gone after, '+JSON.stringify([Rt.xf,Rt.xfGone,Rt.xfIds]));
 ok(Rt.onB.nm==='Higher purpose, value 1'&&Rt.onB.sub==='purpose'&&Rt.onB.avp,'RIGHT: on the Boundary view a press on a part changes the plate and leaves the centre on Boundary, '+JSON.stringify([Rt.onB.nm,Rt.onB.sub,Rt.onB.avp]));

 console.log('\n=== the tags wear the chakra colours ===');
 const T=await p.evaluate(async({SEATS})=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const o={table:JSON.stringify(FLOW_MID)===JSON.stringify(SEATS),seats:[],neutral:null};
  AV.sub='becoming'; AV.railOpen={}; AV.sig=''; renderAvatar(); await w(300);
  for(const b of Object.keys(SEATS)){
   const r=document.querySelector('#avrail [data-avrow="'+b+'"]'); if(!r)continue;
   if(r.getAttribute('aria-expanded')!=='true'){r.click(); await w(700);}
   const g=document.querySelector('#avrail [data-avrow="'+b+'"]').closest('.avr-g');
   const pills=[...g.querySelectorAll('.avr-bd .avr-p')];
   o.seats.push({b,n:pills.length,col:pills.map(e=>getComputedStyle(e).borderTopColor),txt:pills.map(e=>getComputedStyle(e).color)});}
  AV.railOpen={}; AV.sig=''; document.querySelector('#avrail [data-avrow="whole"]').click(); await w(700);
  const wp=[...document.querySelectorAll('#avrail .avr-g')[0].querySelectorAll('.avr-bd .avr-p')];
  o.neutral={n:wp.length,pc:wp.filter(e=>e.classList.contains('avr-pc')).length,col:[...new Set(wp.map(e=>getComputedStyle(e).borderTopColor))]};
  return o;},{SEATS});
 ok(T.table,'COLOUR: FLOW_MID is the table the spec names');
 const withTags=T.seats.filter(s=>s.n>0);
 ok(withTags.length>=2,'COLOUR: at least two of Sofia\'s points carry tags to check, '+withTags.map(s=>s.b+':'+s.n).join());
 ok(withTags.every(s=>s.col.every(c=>c===rgb(SEATS[s.b]))),'COLOUR: every tag at a point has that point\'s FLOW_MID border, '+withTags.map(s=>s.b+' '+[...new Set(s.col)].join('/')).join(' ; '));
 ok(withTags.every(s=>s.txt.every(c=>c!=='rgb(27, 23, 20)')),'COLOUR: and its text is tinted toward the point, not plain ink');
 ok(T.neutral.n>0&&T.neutral.pc===0&&T.neutral.col.join()==='rgb(211, 207, 202)','COLOUR: Whole\'s tags stay neutral, '+JSON.stringify(T.neutral));

 console.log('\n=== Avatar modes: the left rail, the centre, the fourteen parts ===');
 /* a real mouse press at a point on a part, found by hit test, never by the part's own click() */
 const press=async(part)=>{
  const pt=await p.evaluate((part)=>{
   const g=document.querySelector('#avbody [data-avpart="'+part+'"]'); if(!g)return null;
   const fig=document.querySelector('#avbody .avp-fig'), m=fig.getScreenCTM();
   const at=(x,y)=>({x:m.a*x+m.e,y:m.d*y+m.f});
   /* CHANGED 26 December, Boundary version A: the figure is drawn on a square dial, so a point inside one triangle only moved */
   if(part==='up')return at(280,200);
   if(part==='dn')return at(280,362);
   const el=part[0]==='s'?g.querySelectorAll('.avp-tk')[2]:g.querySelector('.avp-cn'); const r=el.getBoundingClientRect();
   return {x:r.x+r.width/2,y:r.y+r.height/2};},part);
  if(!pt)return false; await p.mouse.click(pt.x,pt.y); await wait(500); return true;};
 const rail=()=>p.evaluate(()=>{
  const vis=q=>{const e=document.querySelector(q); return !!e&&e.getClientRects().length>0&&getComputedStyle(e).display!=='none';};
  const r=document.getElementById('avrail');
  return {mode:r.getAttribute('data-avmode'),tiles:[...r.querySelectorAll(':scope>.avr-tiles [data-avtile]')].map(e=>e.getAttribute('data-avtile')).join(),
   tilesVis:vis('#avrail .avr-tiles'),lays:vis('#avrail .avr-lays'),seg:vis('#avrail .avr-seg'),seats:vis('#avrail .avr-seats'),rows:[...r.querySelectorAll('.avr-r')].filter(e=>e.getClientRects().length>0).length,
   bnd:vis('#avrail>.avr-bnd'),bndIn:document.querySelectorAll('#avrail>.avr-bnd [data-avpv]').length+'/'+document.querySelectorAll('#avrail>.avr-bnd [data-avpl]').length+'/'+document.querySelectorAll('#avrail>.avr-bnd [data-avside]').length,
   bndTop:document.querySelector('#avrail>.avr-bnd')?Math.round(document.querySelector('#avrail>.avr-bnd').getBoundingClientRect().top):null,tilesBottom:Math.round(r.querySelector('.avr-tiles').getBoundingClientRect().bottom),
   cq:!!document.querySelector('#avrail #avqslot,#avrail .avm-iq')};});
 await p.evaluate(async()=>{AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.face='story'; AV.bpart=null; AV.sig=''; renderAvatar();}); await wait(500);
 /* the Avatar rail as it stands, to be restored exactly (a mode press paints the page whole, so it is the markup that is held) */
 await p.evaluate(()=>{window.__seats=document.querySelector('#avrail .avr-seats').outerHTML; window.__lays=document.querySelector('#avrail .avr-lays').outerHTML; window.__tiles=[...document.querySelectorAll('#avrail .avr-tiles [data-avtile]')].map(e=>e.className.replace(' tip-open','')+'|'+e.getAttribute('aria-pressed')).join();});
 const R0=await rail();
 ok(R0.mode==='avatar'&&R0.tiles==='avatar,purpose,questions'&&R0.tilesVis,'MODES: Avatar mode, the rail starts with Avatar, Boundary, Refine CQ, '+JSON.stringify([R0.mode,R0.tiles]));
 ok(R0.lays&&R0.seg&&R0.seats&&R0.rows===8&&!R0.bnd&&!R0.cq,'MODES: and under them the layer row and the eight rows (Whole and seven points), no fields, '+JSON.stringify(R0));
 await p.click('#avrail [data-avtile="purpose"]'); await wait(700);
 const R1=await rail();
 ok(R1.mode==='purpose'&&R1.tiles==='avatar,purpose,questions'&&R1.tilesVis,'MODES: Boundary mode, the three tiles are still first, '+JSON.stringify([R1.mode,R1.tiles]));
 ok(!R1.lays&&!R1.seg&&!R1.seats&&R1.rows===0,'MODES: Boundary hides the layer row and the seat list, '+JSON.stringify([R1.lays,R1.seg,R1.seats,R1.rows]));
 ok(R1.bnd&&R1.bndIn==='6/5/6'&&R1.bndTop>=R1.tilesBottom,'MODES: the Boundary fields stand in the left rail under the tiles: six values, five lines, six side tabs, '+JSON.stringify([R1.bnd,R1.bndIn,R1.bndTop,R1.tilesBottom]));
 const C1=await p.evaluate(()=>{const iq=document.getElementById('iq').getBoundingClientRect(), f=document.querySelector('#avbody .avp-fig').getBoundingClientRect(), a=document.getElementById('avbody');
  return {fields:a.querySelectorAll('input,textarea,.avp-col,.avp-read,.avp-sb').length,fig:a.querySelectorAll('.avp-fig').length,hdr:a.querySelectorAll('.av-hd,.avs-subs').length,
   w:f.width/iq.width,h:f.height/iq.height,inside:f.left>=iq.left-1&&f.right<=iq.right+1&&f.top>=iq.top-1&&f.bottom<=iq.bottom+1,
   /* CHANGED 26 December, Boundary version A: the drawing shares the panel with its name, its line and its one button, so the
      height that must fill the panel is the drawing through the button, with the drawing still most of it */
   stack:(a.querySelector('.avp>.avp-go').getBoundingClientRect().bottom-a.querySelector('.avp-art').getBoundingClientRect().top)/iq.height};});
 ok(C1.fields===0&&C1.fig===1&&C1.hdr===0,'CENTRE: in Boundary the centre holds the drawing alone, no fields, no header, '+JSON.stringify(C1));
 ok(C1.stack>=0.9&&C1.h>=0.6&&C1.w>=0.85&&C1.inside,'CENTRE: and the drawing with its name and button fills the panel, '+Math.round(C1.w*100)+'% wide and '+Math.round(C1.stack*100)+'% tall, the drawing '+Math.round(C1.h*100)+'%, inside it');
 /* the moved fields still save, on the person's own profile (a worked example refuses every write, by design) */
 const OWN=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(0); AV.sub='purpose'; AV.sig=''; setTab(TAB.INTAKE); renderAvatar(); await w(600);
  const o={own:avOwn()}, f=document.querySelector('#avrail>.avr-bnd [data-avpv="soul"][data-i="0"]'); o.inRail=!!f&&!document.querySelector('#avbody [data-avpv]');
  f.value='dignity'; f.dispatchEvent(new Event('change')); await w(300);
  o.rec=CURP.purpose.soul[0]; o.back=document.querySelector('#avrail>.avr-bnd [data-avpv="soul"][data-i="0"]').value;
  o.figText=[...document.querySelectorAll('#avbody .avp-words .avp-w')].some(t=>t.textContent==='dignity');
  const l=document.querySelector('#avrail>.avr-bnd [data-avside="family"]'); l.click(); await w(400);
  const ln=document.querySelector('#avrail>.avr-bnd [data-avpl="family"][data-i="0"]'); o.lineField=!!ln;
  ln.value='I answer the phone on my terms'; ln.dispatchEvent(new Event('change')); await w(300);
  o.side=JSON.stringify(CURP.purpose.sides.family); o.sideSel=AV.bpart;
  loadP(1); AV.sub='purpose'; AV.sig=''; renderAvatar(); await w(500);
  return o;});
 ok(OWN.own&&OWN.inRail&&OWN.rec==='dignity'&&OWN.back==='dignity'&&OWN.figText,'MODES: on the person\'s own profile a value typed in the rail is saved, shown back in the rail and drawn on the figure, '+JSON.stringify(OWN));
 ok(OWN.lineField&&OWN.side==='["I answer the phone on my terms"]'&&OWN.sideSel==='s:family','MODES: a side tab in the rail turns the fields to that side and selects it on the drawing, and its line saves, '+JSON.stringify([OWN.side,OWN.sideSel]));
 /* a long value was cut in the rail's one line box; it takes a second line */
 const LONG=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(0); AV.sub='purpose'; AV.sig=''; setTab(TAB.INTAKE); renderAvatar(); await w(600);
  const q=()=>document.querySelector('#avrail>.avr-bnd [data-avpv="ego"][data-i="0"]');
  q().value='a studio that keeps its people'; q().dispatchEvent(new Event('change')); await w(500);
  const f=q(), o={v:f.value,h:f.clientHeight,sh:f.scrollHeight,sw:f.scrollWidth,cw:f.clientWidth};
  loadP(1); AV.sub='purpose'; AV.sig=''; renderAvatar(); await w(500); return o;});
 ok(LONG.v==='a studio that keeps its people'&&LONG.sh<=LONG.h+1&&LONG.sw<=LONG.cw+1,'MODES: a long value shows whole in its box, '+JSON.stringify(LONG));
 await wait(300);
 /* the fourteen parts */
 const PARTS=['up','dn','cu0','cu1','cu2','cd0','cd1','cd2','s:alone','s:partner','s:friends','s:coworkers','s:community','s:family'];
 const seen=[], plate=()=>p.evaluate(()=>{const n=document.querySelector('#insight .avs-nm'), b=document.getElementById('insrd'), k=document.querySelector('#insight .avs-kl');
  return {nm:n&&n.textContent.trim(),kl:k&&k.textContent.trim(),body:b?b.textContent.replace(/\s+/g,' ').trim():'',on:[...document.querySelectorAll('#avbody .avp-fig [data-avpart].on')].map(e=>e.getAttribute('data-avpart')),
   pressed:[...document.querySelectorAll('#avbody .avp-fig [data-avpart][aria-pressed="true"]')].length};});
 await p.evaluate(()=>{AV.bpart=null;}); const W0=await plate();
 let allPress=true, allOn=true, allName=true, allBody=true, strokes=true; const names=[], miss=[];
 for(const part of PARTS){
  const did=await press(part); if(!did){allPress=false; miss.push(part); continue;}
  const q=await plate(); names.push(q.nm);
  if(!(q.on.length===1&&q.on[0]===part&&q.pressed===1))allOn=false;
  if(!q.nm||q.nm===W0.nm)allName=false;
  if(!q.body||q.body===W0.body)allBody=false;
  const sw=await p.evaluate((part)=>{const g=document.querySelector('#avbody [data-avpart="'+part+'"]'); const t=part==='up'||part==='dn'?g:(part[0]==='s'?g.querySelector('.avp-trk'):g.querySelector('.avp-cn')); const c=getComputedStyle(t);
   return {s:c.stroke,w:parseFloat(c.strokeWidth)};},part);
  if(!(sw.w>=3.5))strokes=false;
  seen.push(part);}
 ok(allPress&&seen.length===14,'PARTS: all fourteen answer a real mouse press at their own place, '+seen.length+' of 14, missed '+miss);
 ok(allOn,'PARTS: a press leaves exactly that part marked selected on the drawing, and no other');
 ok(strokes,'PARTS: the selected part is drawn heavier, in its stroke');
 ok(allName&&new Set(names).size===14,'PARTS: each part gives the right rail its own name, '+names.join(' | '));
 ok(allBody,'PARTS: and its own reading, never the Whole day\'s');
 const CP=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)), o={};
  const pn=()=>{const b=document.getElementById('insrd'); return b?b.textContent.replace(/\s+/g,' ').trim():'';};
  o.soul=PUR_SOUL; o.ego=PUR_EGO; o.say=PUR_SIDE_SAY.alone.say.replace(/^./,c=>c.toUpperCase())+'.';
  AV.bpart='up'; avBndPick('up'); await w(300); o.up=pn();
  AV.bpart='dn'; avBndPick('dn'); await w(300); o.dn=pn();
  avBndPick('s:alone'); await w(300); o.alone=pn();
  const col=seatCol('Crown'), kl=document.querySelector('#insight .avs-kl'); avBndPick('up'); await w(300); o.col=getComputedStyle(document.querySelector('#insight .avs-kl')).getPropertyValue('--c').trim()===col||document.querySelector('#insight .avs-kl').getAttribute('style').indexOf(col)>=0;
  return o;});
 ok(CP.up.indexOf(CP.soul)>=0&&CP.dn.indexOf(CP.ego)>=0&&CP.alone.indexOf(CP.say)>=0&&CP.soul.length>10,'PARTS: the triangles read the engine\'s own lines (PUR_SOUL, PUR_EGO) and a side its meaning (PUR_SIDE_SAY), '+JSON.stringify(CP));
 ok(CP.col,'PARTS: the Higher purpose reading wears the Crown colour');
 /* Refine CQ */
 await p.click('#avrail [data-avtile="questions"]'); await wait(900);
 const R2=await rail(), Q=await p.evaluate(()=>({cq:!!document.querySelector('#avbody #avcq .rq-line'),one:document.querySelectorAll('#avcq .rq-line').length===1,rows:[...document.querySelectorAll('#avcq .iq-n,#avcq [data-avdil],#avcq #iqbody')].length,
  inRail:!!document.querySelector('#avrail #avcq,#avrail .rq'),hero:!!document.querySelector('#avbody .avs-stage')}));
 ok(R2.mode==='iq'&&R2.tiles==='avatar,purpose,questions'&&R2.tilesVis&&!R2.lays&&!R2.seg&&!R2.seats&&R2.rows===0&&!R2.bnd&&!R2.cq,'MODES: Refine CQ shows the three tiles and nothing under them, '+JSON.stringify(R2));
 /* CHANGED 26 December, owner: Refine CQ is a talk in the centre panel, one question, no rows */
 ok(Q.cq&&Q.one&&Q.rows===0&&!Q.inRail&&!Q.hero,'CQ MOUNT: one question stands in the centre in place of the figure, no rows, and none of it in the rail, '+JSON.stringify(Q));
 /* and back to Avatar: the same nodes, drawn */
 await p.click('#avrail [data-avtile="avatar"]'); await wait(900);
 const R3=await rail(), K=await p.evaluate(()=>({seats:window.__seats===document.querySelector('#avrail .avr-seats').outerHTML,lays:window.__lays===document.querySelector('#avrail .avr-lays').outerHTML,tiles:window.__tiles===[...document.querySelectorAll('#avrail .avr-tiles [data-avtile]')].map(e=>e.className.replace(' tip-open','')+'|'+e.getAttribute('aria-pressed')).join(),t0:window.__tiles,t1:[...document.querySelectorAll('#avrail .avr-tiles [data-avtile]')].map(e=>e.className.replace(' tip-open','')+'|'+e.getAttribute('aria-pressed')).join()}));
 ok(R3.mode==='avatar'&&R3.lays&&R3.seg&&R3.seats&&R3.rows===8&&!R3.bnd&&!R3.cq,'MODES: back in Avatar the layer row and the eight rows are drawn again and the fields are gone, '+JSON.stringify(R3));
 ok(K.seats&&K.lays&&K.tiles,'MODES: and the layer row, the seats and the tiles read exactly as they did before, '+JSON.stringify(K)+' '+K.t0+' vs '+K.t1);
 /* and from Boundary straight back by the Avatar tile */
 await p.click('#avrail [data-avtile="purpose"]'); await wait(600); await p.click('#avrail [data-avtile="avatar"]'); await wait(900);
 const R4=await rail(); ok(R4.mode==='avatar'&&R4.lays&&R4.seats&&R4.rows===8&&!R4.bnd,'MODES: Boundary to Avatar by the Avatar tile restores the rail, '+JSON.stringify([R4.mode,R4.lays,R4.seats,R4.rows,R4.bnd]));

 console.log('\n=== the motion ===');
 const M=await p.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));
  const cs=(e,s)=>getComputedStyle(e,s), root=cs(document.documentElement);
  const tok={open:root.getPropertyValue('--m-open').trim(),close:root.getPropertyValue('--m-close').trim(),panel:root.getPropertyValue('--m-panel').trim(),
   eo:root.getPropertyValue('--m-ease-open').trim(),ec:root.getPropertyValue('--m-ease-close').trim(),out:root.getPropertyValue('--ease-out').trim(),in_:root.getPropertyValue('--ease-in').trim()};
  AV.sub='becoming'; AV.whole=true; AV.seat=null; AV.railOpen={}; AV.sig=''; renderAvatar(); await w(600);
  const row=document.querySelector('#avrail [data-avrow="Heart"]');
  const o={tok};
  row.click(); await w(70);
  let bd=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-bd');
  if(bd){const c=cs(bd); o.open={cls:bd.className,name:c.animationName,d:c.animationDuration,t:c.animationTimingFunction,op:+c.opacity,h:bd.getBoundingClientRect().height,full:+(bd.style.getPropertyValue('--avr-h')||'0').replace('px','')};}
  const chev=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-v svg'); if(chev){const c=cs(chev); o.chevO={name:c.animationName,d:c.animationDuration,t:c.animationTimingFunction};}
  await w(600);
  bd=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-bd'); o.settled=bd&&{cls:bd.className,op:+cs(bd).opacity,anim:cs(bd).animationName};
  document.querySelector('#avrail [data-avrow="Heart"]').click(); await w(70);
  const sh=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-bd');
  if(sh){const c=cs(sh); o.shut={cls:sh.className,name:c.animationName,d:c.animationDuration,t:c.animationTimingFunction};}
  const chevC=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-v svg'); if(chevC){const c=cs(chevC); o.chevC={name:c.animationName,d:c.animationDuration,t:c.animationTimingFunction};}
  await w(500); o.gone=!document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-bd');
  /* the plate's crossfade */
  document.querySelector('#avrail [data-avrow="Crown"]').click(); await w(60);
  const ins=document.getElementById('insight'), kid=ins&&[...ins.children].filter(e=>!e.classList.contains('avs-xo'))[0], xo=ins&&ins.querySelector('.avs-xo');
  if(kid&&xo){const a=cs(kid), z=cs(xo); o.xf={inN:a.animationName,inD:a.animationDuration,inT:a.animationTimingFunction,outN:z.animationName,outD:z.animationDuration,outT:z.animationTimingFunction};}
  await w(400);
  return o;});
 ok(M.tok.open==='280ms'&&M.tok.close==='200ms'&&M.tok.panel==='220ms','MOTION: the tokens are one place, --m-open 280ms, --m-close 200ms, --m-panel 220ms, '+JSON.stringify([M.tok.open,M.tok.close,M.tok.panel]));
 ok(M.tok.out==='cubic-bezier(.22,1,.36,1)'&&M.tok.in_==='cubic-bezier(.4,0,1,1)'&&M.tok.eo===M.tok.out&&M.tok.ec===M.tok.in_,'MOTION: open is the house ease out cubic-bezier(.22,1,.36,1) and shut the house ease in cubic-bezier(.4,0,1,1), the Quick release pop-up\'s own, '+JSON.stringify([M.tok.eo,M.tok.ec]));
 ok(M.open&&M.open.name==='avrOpen'&&M.open.d==='0.28s'&&M.open.t==='cubic-bezier(0.22, 1, 0.36, 1)','MOTION: a dropdown opens on avrOpen, 280ms, the house out curve, '+JSON.stringify(M.open));
 ok(M.open&&M.open.op<1&&M.open.h<M.open.full-1,'MOTION: 70ms in it is part way, opacity '+(M.open&&M.open.op)+' and height '+(M.open&&Math.round(M.open.h))+' of '+(M.open&&M.open.full));
 ok(M.chevO&&M.chevO.name==='avrChevO'&&M.chevO.d==='0.28s','MOTION: the chevron turns with it, '+JSON.stringify(M.chevO));
 ok(M.settled&&M.settled.cls.indexOf('avr-in')<0&&M.settled.op===1&&M.settled.anim==='none','MOTION: when it has opened it is plain, no animation class left, '+JSON.stringify(M.settled));
 ok(M.shut&&M.shut.name==='avrClose'&&M.shut.d==='0.2s'&&M.shut.t==='cubic-bezier(0.4, 0, 1, 1)'&&M.chevC&&M.chevC.name==='avrChevC'&&M.chevC.d==='0.2s','MOTION: it shuts on avrClose, 200ms, the house in curve, the chevron with it, '+JSON.stringify([M.shut,M.chevC]));
 ok(M.gone,'MOTION: and the shut body is taken away when it has closed');
 ok(M.xf&&M.xf.inN==='avsIn'&&M.xf.outN==='avsOut'&&M.xf.inD==='0.22s'&&M.xf.outD==='0.22s'&&M.xf.inT==='cubic-bezier(0.22, 1, 0.36, 1)'&&M.xf.outT==='cubic-bezier(0.4, 0, 1, 1)','MOTION: the plate crossfades, in on the out curve and out on the in curve, 220ms, '+JSON.stringify(M.xf));
 ok(errs.length===0,'no page error, '+errs.join(' | '));
 await ctx.close();

 console.log('\n=== reduced motion keeps the opacity and drops the travel ===');
 const rc=await b.newContext({viewport:{width:1920,height:1080},reducedMotion:'reduce'});
 await rc.addInitScript(require('./seed.js').FULL_SIGHT);
 const rp=await rc.newPage(); const rerr=[]; rp.on('pageerror',e=>rerr.push(String(e.message)));
 await rp.goto('file://'+FILE+'?dev=1'); await booted(rp); await wait(300); await OPEN(rp);
 const RM=await rp.evaluate(async()=>{const w=t=>new Promise(r=>setTimeout(r,t)), cs=getComputedStyle;
  const row=document.querySelector('#avrail [data-avrow="Heart"]'); row.click(); await w(70);
  const g=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g'), bd=g.querySelector('.avr-bd'), chev=g.querySelector('.avr-v svg');
  const o={name:cs(bd).animationName,d:cs(bd).animationDuration,chev:cs(chev).animationName,h:bd.getBoundingClientRect().height,full:+(bd.style.getPropertyValue('--avr-h')||'0').replace('px','')};
  await w(500);
  document.querySelector('#avrail [data-avrow="Heart"]').click(); await w(70);
  const sh=document.querySelector('#avrail [data-avrow="Heart"]').closest('.avr-g').querySelector('.avr-bd'); o.shut=sh&&cs(sh).animationName;
  await w(400);
  document.querySelector('#avrail [data-avrow="Crown"]').click(); await w(60);
  const ins=document.getElementById('insight'), kid=ins&&[...ins.children].filter(e=>!e.classList.contains('avs-xo'))[0], xo=ins&&ins.querySelector('.avs-xo');
  o.xf=kid&&xo?{i:cs(kid).animationName,o:cs(xo).animationName}:null;
  return o;});
 ok(RM.name==='avrOpenR'&&RM.d==='0.28s'&&RM.chev==='none','REDUCED: open is opacity only (avrOpenR) and the chevron does not turn, '+JSON.stringify(RM));
 ok(Math.abs(RM.h-RM.full)<=1.5,'REDUCED: the height does not travel, it stands at its full '+RM.full+', '+RM.h);
 ok(RM.shut==='avrCloseR','REDUCED: shut is opacity only (avrCloseR), '+RM.shut);
 ok(RM.xf&&RM.xf.i==='avsIn'&&RM.xf.o==='avsOut','REDUCED: the plate\'s crossfade is opacity and stays, '+JSON.stringify(RM.xf));
 ok(rerr.length===0,'REDUCED: no page error, '+rerr.join(' | '));
 await rc.close();

 /* Boundary version A, 26 December: the names on screen changed and nothing kept did, and a phone, which no longer draws the
    rail's fields under the figure, still writes every field the old Boundary held */
 console.log('\n=== Boundary: old records, and a phone ===');
 const hc=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await hc.addInitScript(require('./seed.js').FULL_SIGHT);
 const hp=await hc.newPage(); const herr=[]; hp.on('pageerror',e=>herr.push(String(e.message)));
 await hp.goto('file://'+FILE+'?dev=1'); await booted(hp); await wait(300);
 const OLD={soul:['freedom','knowledge','wisdom'],ego:['health','family','money'],sides:{partner:['p1'],family:['f1'],friends:['r1'],community:['m1'],coworkers:['w1'],alone:['a1']}};
 const OK_=await hp.evaluate(async(OLD)=>{const w=t=>new Promise(r=>setTimeout(r,t));
  loadP(0); CURP.purpose=JSON.parse(JSON.stringify(OLD)); const saved=pExport(); const v=validateProfile(JSON.parse(saved));
  AV.sub='purpose'; AV.sig=''; setTab(TAB.INTAKE); renderAvatar(); await w(700);
  const fig=[...document.querySelectorAll('#avbody .avp-fig text,#avbody .avp-w')].map(e=>e.textContent);
  return {keys:PUR_SIDES.join(),kept:JSON.stringify(JSON.parse(saved).purpose),ok:v&&v.ok!==false,fig:fig.join('|')};},OLD);
 ok(OK_.keys==='partner,family,friends,community,coworkers,alone','OLD: the six stored side keys are unchanged, '+OK_.keys);
 ok(OK_.ok&&OK_.kept===JSON.stringify(OLD),'OLD: a record written before loads and saves the same purpose, '+OK_.kept);
 ok(/(^|\|)Self(\||$)/.test(OK_.fig)&&/(^|\|)Work(\||$)/.test(OK_.fig)&&!/Spirit|(^|\|)Body(\||$)|Alone|Coworkers/.test(OK_.fig),'OLD: the figure says Self and Work, never the old names, '+OK_.fig);
 const tapOn=async q=>{await hp.locator(q).first().tap(); await wait(500);};
 const sheet=()=>hp.evaluate(()=>{const e=document.getElementById('avpsheet'); return e&&{h:e.querySelector('h2').textContent,tip:e.querySelector('h2').getAttribute('data-tip'),v:[...e.querySelectorAll('input')].map(i=>i.value)};});
 await tapOn('#avbody [data-avside="alone"] .avp-sl');
 const S1=await sheet(); ok(S1&&S1.h==='Self'&&S1.v.length===5&&S1.v[0]==='a1','PHONE: tapping a side opens its five fields with what was kept, '+JSON.stringify(S1));
 await tapOn('#avpsh');
 ok(S1&&await hp.evaluate(t=>{const e=document.getElementById('tip'); return !!e&&e.classList.contains('on')&&e.textContent.indexOf(t)>=0;},S1.tip),'PHONE: and its meaning is reached by a tap on its name');
 await hp.fill('#avpsheet [data-i="1"]','gym at seven'); await hp.locator('#avpsheet .avp-go').tap(); await wait(400);
 ok(await hp.evaluate(()=>!document.getElementById('avpsheet')&&CURP.purpose.sides.alone[1]==='gym at seven'),'PHONE: a term typed on the sheet is saved and Done puts it away');
 await hp.evaluate(()=>{const e=document.getElementById('tip'); if(e)e.classList.remove('on'); avBndPick('up');}); await wait(300);
 const U=await hp.evaluate(()=>[document.querySelector('#avbody .avp-nm').textContent,document.querySelector('#avbody .avp-one').textContent,document.querySelector('#avbody .avp>.avp-go').textContent]);
 ok(U.join('|')==='Higher purpose|What you are here for.|Add your words','PHONE: a tapped triangle says its name and meaning, and the button turns to its words, '+U.join('|'));
 await tapOn('#avbody .avp>.avp-go');
 const S2=await sheet(); ok(S2&&S2.h==='Higher purpose'&&S2.v.join()==='freedom,knowledge,wisdom','PHONE: which opens the three words, '+JSON.stringify(S2));
 await hp.fill('#avpsheet [data-i="0"]','dignity'); await hp.locator('#avpsheet .avp-go').tap(); await wait(400);
 await hp.evaluate(()=>avBndPick('cd1')); await wait(400);
 const S3=await sheet(); ok(S3&&S3.h==='Ego\u2019s purpose'&&S3.v.length===3,'PHONE: a corner opens its triangle\'s words, '+JSON.stringify(S3));
 ok(await hp.evaluate(()=>CURP.purpose.soul[0]==='dignity'),'PHONE: and a value typed there is saved');
 ok(herr.length===0,'PHONE: no page error, '+herr.join(' | '));
 for(const w of [[1440,900],[390,844]]){
  await hp.setViewportSize({width:w[0],height:w[1]});
  const lie=await hp.evaluate(async()=>{const wt=t=>new Promise(r=>setTimeout(r,t)); avpSheet(null); loadP(3); AV.sub='purpose'; AV.sig=''; setTab(TAB.INTAKE); renderAvatar(); await wt(900);
   const t=[...document.querySelectorAll('#avbody .avp-fig text,#avbody .avp-w')].map(e=>({s:e.textContent,r:e.getBoundingClientRect()})), o=[];
   t.forEach((a,i)=>t.slice(i+1).forEach(b=>{ if(Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left)>1&&Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top)>2)o.push(a.s+' / '+b.s); }));
   return {n:t.length,o,cut:t.filter(a=>/\u2026/.test(a.s)).length};});
  ok(lie.n===13&&lie.o.length===0&&lie.cut===0,'FIGURE '+w[0]+': the six names, the six values whole under the disc and Purpose, none on another, '+JSON.stringify(lie)); }
 await hc.close();
 await b.close();
 console.log('\n'+PASS+' passed, '+FAIL+' failed'); process.exit(FAIL?1:0);
})();
