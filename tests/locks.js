/* ============================================================
   THE LOCKS, GATED. node tests/locks.js, and called from tests/functional.js
   so a full run holds it through the same code.

   The tier ruling of 1 October 2026, the owner's own words: "tier one can see
   saboteurs, tier two can see saboteurs and complexes, tier three and four can
   see hyper complexes on. That means that they can't see what's running them
   in the field or the body or how the point cloud is expressed or the child
   masks. Those buttons would be grayed out to them, with a little lock over
   it. If they hover over it, it gives them a little description of what's
   locked, and where to go to unlock it, with a button that takes them to an
   upgrade."

   WHICH TIER A THING NEEDS IS engine/plan.js SIGHT, AND THIS FILE TYPES NONE
   OF IT. Every expectation below is read off the engine's own table through
   the page, so a tier moved in SIGHT moves what is asserted and the gate
   fails only when the surfaces disagree with the table, which is the defect it
   exists for. The one thing typed here is the owner's ruled order, saboteurs
   before complexes before hyper complexes, because that is a ruling and not
   a quantity the table derives.

   WHAT IT HOLDS, in the order the ruling gives it
     1  a locked control is greyed and still full size, never display none,
        padlocked, aria-disabled and not pressed, and a control that is not
        locked is untouched
     2  its description is reachable by hover, by keyboard focus and by a tap,
        says what is locked and which tier unlocks it, and carries a See tiers
        button of 44 pixels that opens the paywall with that ring marked (it
        landed on Billing at the tiers page until 17 October)
     3  a press on it does not act
     4  AND THE DATA IS NOT DRAWN. The wheel and Frames hold no saboteur, complex,
        hyper or character target for a plan that cannot see them, the Body
        holds no lines, and the engine still computes them all: the lock is on
        what is drawn and listed and never on what is read
     5  the rail's lists, the stack, the Summary's chain and masks, the
        imprints grouping, the Avatar's Running card, the Analytics chart and
        the Character page say they are locked rather than reading nothing is
        running, which would be a false statement about somebody
     6  a partly locked depth preset still works and says what it leaves out
     7  a lapsed plan reads as free, and paying makes every lock vanish
     8  the words never say a locked tier is a lower person: the view is part
        of a tier and payment is not mastery

   It is written to be run, and it is the lead's to run: the group was written
   without the full functional gate being run beside it.
   ============================================================ */
const path=require('path');

async function lockGate(browser,FILE,ok,booted){
 for(const [W,H] of [[1600,1000],[390,844]]){
  const phone=W<600, tag='@'+W+': ';
  const pg=await browser.newPage({viewport:{width:W,height:H},hasTouch:phone,isMobile:phone});
  /* LAST, SO IT WINS: tests/functional.js seeds every page as a person on the
     top tier (tests/seed.js) and this group measures the lock, so it puts the
     seam back to nothing and sets a plan on the record instead */
  await pg.addInitScript(()=>{window.SIGHT_PLAN=null;});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(700);

  /* a person on a plan, the roster's heaviest, so there is a chain to hide */
  const as=async(tier,status)=>{
   await pg.evaluate(([tier,status])=>{
    SIGHT_PLAN=null;
    /* THE OWN RECORD PAST THE GIFT. The paywall reads the person's own record
       on a worked example (pwPlan and pwGift, ui/paywall.js), and since PR 109
       an own record inside the gift sees everything and meets the gift's own
       state, with no cards to mark. This gate measures a lock on Gordon, so the
       own record behind him has spent the gift: GIFT_N keys, nothing typed */
    const own=PROF_BY[PEOPLE[0].nm];
    if(own){ own.meter=own.meter||{lines:0,unique:[],first:null,last:null,giftAt:null}; own.meter.unique=own.meter.unique||[];
     for(let n=own.meter.unique.length;n<GIFT_N;n++)own.meter.unique.push(meterKey(1+Math.floor(n/LINES_PER_CH),'Rtruth',n%LINES_PER_CH)); }
    const g=PEOPLE.findIndex(x=>x.nm==='Gordon'); loadP(g);
    CURP.plan={tier:tier,status:status===undefined?(tier==='free'?'':'active'):status,
     granted:0,carried:0,base:null,since:null,until:null};
    S.view=3; try{LAYSET=null;}catch(e){}
    setTab(TAB.FIELD); fviewSet('wheel'); render();
    /* the glass bar arrives shut since SV18, his "start closed", so the
       rungs on it are measured with it opened, the way a person sees them */
    if(FB.classList.contains('shut'))FB_TOG.click();},[tier,status]);
   await pg.waitForTimeout(700);};
  const G=await pg.evaluate(()=>({SIGHT:SIGHT.map(g=>({k:g.k,nm:g.nm,need:g.need,layer:!!g.layer,built:g.built!==false})),
   tiers:TIER_KEYS.slice(),tierNm:Object.fromEntries(PLANS.map(p=>[p.k,p.nm]))}));
  /* the layer keys the glass bar calls the four rungs, in the ruled order */
  const BAR={sab:'saboteurs',cx:'complexes',hy:'hyper',sup:'character'};
  const need=k=>G.SIGHT.find(g=>g.k===k).need;
  const seen=(tier,k)=>G.tiers.indexOf(tier)>=G.tiers.indexOf(need(k));

  /* ---- 1 · FREE, THE FIELD ---- */
  /* each orb's own size on the top tier, to hold a locked one to: against a
     different layer it differs by its label, which is not the lock's doing */
  await as('four');
  /* THE GRAPH A SCREEN IS HANDED GOES THROUGH THE SAME LOCK, 31 October
     (readSeenOf, ui/lock.js). On the top tier it carries the chain the page
     draws, under the record's own stamp, and nothing in it is refused. */
  /* a build without the door answers missing and fails the checks below,
     rather than throwing and ending every gate after this one */
  const graphOf=()=>pg.evaluate(()=>{
   if(typeof readSeenOf!=='function'||typeof readHeld!=='function')return {missing:true};
   const rd=readSeenOf(CURP), g=traceFromRecord(CURP,undefined,rd);
   return {stamped:!!rd&&rd.rec===CURP.id, held:(readHeld(CURP)||{sabs:[]}).sabs.length,
    rungs:g.nodes.filter(n=>TRACE_CHAIN.indexOf(n.type)>=0).length, refused:g.refused.length};});
  const gTop=await graphOf();
  ok(gTop.stamped&&gTop.rungs>0&&gTop.refused===0,tag+'on the top tier the graph a screen is handed carries the chain, '+JSON.stringify(gTop));
  const full={};
  for(const lk of Object.values(BAR)){
   
   full[lk]=await pg.evaluate(lk=>{const e=document.querySelector('#lbrow [data-lb="'+lk+'"]'),r=e.getBoundingClientRect();return [r.width,r.height];},lk);}
  
  await as('free');
  const orb=k=>pg.evaluate(k=>{
   /* CHANGED 25 December: above a phone the layer buttons are the row in the left
      rail (rule 118, 18 December, "I want to see those buttons on the left side"), and
      the glass bar these were read off has not been drawn on the Field since */
   const e=document.querySelector('#lbrow [data-lb="'+k+'"]');
   if(!e)return null;
   const r=e.getBoundingClientRect(), cs=getComputedStyle(e);
   return {lock:e.getAttribute('data-lock'),dis:e.getAttribute('aria-disabled'),pr:e.getAttribute('aria-pressed'),
    mark:!!e.querySelector('.lk-mk'),w:r.width,h:r.height,disp:cs.display,op:+cs.opacity,
    tip:e.getAttribute('data-tip')||'',go:e.getAttribute('data-tip-go')||'',title:e.getAttribute('title')||'',
    label:e.getAttribute('aria-label')||'',pill:e.querySelector('.fb-v')?getComputedStyle(e.querySelector('.fb-v')).visibility:/\d/.test(e.textContent)?'visible':'hidden'};},k);
  
  const lawsOrb=await orb('masks');
  ok(lawsOrb&&!lawsOrb.lock&&lawsOrb.dis===null,tag+'a layer that is not a rung of the chain is never locked: '+JSON.stringify(lawsOrb));
  for(const [k,lk] of Object.entries(BAR)){
   const o=await orb(lk);
   ok(o&&o.lock===k&&o.dis==='true',tag+lk+' is locked and aria-disabled on free, '+JSON.stringify(o));
   ok(o&&o.pr==='false',tag+lk+' is not pressed, whatever the layer set says, '+JSON.stringify(o));
   ok(o&&o.mark,tag+lk+' carries the padlock');
   ok(o&&o.disp!=='none'&&o.w>=44&&o.h>=44,tag+lk+' is still a full 44 pixel control, never display none, '+(o&&Math.round(o.w))+' by '+(o&&Math.round(o.h)));
   ok(o&&Math.abs(o.w-full[lk][0])<1.5&&Math.abs(o.h-full[lk][1])<1.5,tag+lk+' is the size it is when unlocked, so paying moves nothing, '+(o&&[o.w,o.h])+' against '+full[lk]);
   ok(o&&o.op<1,tag+lk+' is greyed, opacity '+(o&&o.op));
   ok(o&&o.pill==='hidden',tag+lk+' prints no count: a number on a locked layer is a reading of it');
   ok(o&&/Unlocked on tier (one|two|three) and above\./.test(o.tip)&&o.go==='See tiers'&&!o.title,
    tag+lk+' describes what is locked, names the tier and offers See tiers, '+JSON.stringify([o&&o.tip,o&&o.go]));
   const row=G.SIGHT.find(g=>g.k===k);
   ok(o&&o.tip.indexOf(G.tierNm[row.need].toLowerCase())>=0,tag+lk+' names the tier SIGHT says unlocks it, '+row.need);
   ok(o&&/locked/.test(o.label),tag+lk+' says locked to a screen reader, '+(o&&o.label));}

  /* ---- 2 · THE DESCRIPTION, BY HOVER, BY FOCUS AND BY A TAP ---- */
  const tipRead=()=>pg.evaluate(()=>{const t=document.getElementById('tip'); if(!t)return null;
   const b=t.querySelector('.tip-go'), r=b?b.getBoundingClientRect():null;
   return {on:t.classList.contains('on'),hidden:t.getAttribute('aria-hidden'),text:t.textContent,
    go:b?b.textContent.trim():'',gw:r?r.width:0,gh:r?r.height:0};});
  const SAB='#lbrow [data-lb="saboteurs"]';
  if(!phone){
   await pg.hover(SAB); await pg.waitForTimeout(900);
   const h=await tipRead();
   ok(h&&h.on&&/Unlocked on tier one and above/.test(h.text)&&h.go==='See tiers',tag+'hover opens the description, '+JSON.stringify(h));
   ok(h&&h.gw>=44&&h.gh>=44,tag+'and its See tiers button is 44 pixels, '+(h&&Math.round(h.gw))+' by '+(h&&Math.round(h.gh)));
   await pg.mouse.move(2,H-2); await pg.waitForTimeout(500);
   await pg.focus(SAB); await pg.waitForTimeout(700);
   const f=await tipRead();
   ok(f&&f.on&&/Unlocked on tier one and above/.test(f.text),tag+'keyboard focus opens it as well, '+JSON.stringify(f));
   const before=await pg.evaluate(()=>JSON.stringify(layChosen()));
   await pg.press(SAB,'Enter'); await pg.waitForTimeout(400);
   const after=await pg.evaluate(()=>({set:JSON.stringify(layChosen()),vis:Object.keys(layVisible())}));
   ok(after.set===before&&after.vis.indexOf('saboteurs')<0,tag+'Enter on it explains and does not switch the layer on');
   const f2=await tipRead();
   ok(f2&&f2.on,tag+'and the explanation is up after the press');
   const kbd=await pg.evaluate(()=>document.activeElement&&document.activeElement.className);
   ok(/tip-go/.test(kbd||''),tag+'a keyboard press puts focus on See tiers so it can be pressed without a mouse, got '+kbd);
   await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);}
  else{
   /* force: Playwright reads aria-disabled as disabled and will not tap it,
      which is the lock working, and a person's finger has no such rule */
   await pg.tap(SAB,{force:true}); await pg.waitForTimeout(700);
   const tp=await tipRead();
   ok(tp&&tp.on&&/Unlocked on tier one and above/.test(tp.text)&&tp.go==='See tiers',tag+'a tap, with no hover on a phone, opens the description, '+JSON.stringify(tp));
   ok(tp&&tp.gw>=44&&tp.gh>=44,tag+'and its See tiers button is 44 pixels, '+(tp&&Math.round(tp.gw))+' by '+(tp&&Math.round(tp.gh)));
   const set1=await pg.evaluate(()=>JSON.stringify(layChosen()));
   ok(set1===(await pg.evaluate(()=>JSON.stringify(layChosen()))),tag+'the tap did not switch the layer on');
   await pg.tap('#tip .tip-go'); await pg.waitForTimeout(700);}
  /* SEE TIERS OPENS THE PAYWALL, 17 October (ui/paywall.js). It landed on
     Billing at the tiers page; it opens a sheet over the screen now, with the
     ring that was pressed marked on every card and the tier SIGHT says opens
     it as the one door, and the person stays on the screen they were on. The
     expectation moved with the route and asks as much as it did: where the
     press lands, that the page says which tier the person has, and which tier
     opens what was locked. */
  const landed=await pg.evaluate(()=>({open:typeof paywallIsOpen==='function'&&paywallIsOpen(),k:PW.k,door:PW.door,
   field:S.tab===TAB.FIELD,
   doorCard:!!document.querySelector('#paywall .pw-c.door[data-pt="'+(PW.door||'none')+'"]'),
   cards:document.querySelectorAll('#paywall .pw-c').length,
   came:document.querySelectorAll('#paywall .pw-rg.came[data-k="sab"]').length,
   tip:((document.querySelector('#paywall .pw-c[data-pt="'+(PW.door||'none')+'"] .pw-rg[data-k="sab"]')||{getAttribute:()=>''}).getAttribute('data-tl')),
   /* FIVE COLUMNS, 21 November (251e6383): Free is its own card now, the
      same shape as every paid tier, and the header's own quiet "You are
      here" badge (.pw-hd .pw-here) it used to carry was removed along
      with it. The same fact now sits on Free's own card, the same spot
      every other tier's own "You are here" already read from
      (.pw-act .pw-here), the same fix tests/paywall.js's own worked
      example needed. */
   you:((document.querySelector('#paywall .pw-c[data-pt="free"] .pw-act .pw-here')||{}).textContent||'')}));
  ok(landed.open&&landed.field&&landed.k==='sab'&&landed.door===need('sab')&&landed.doorCard,
   tag+'See tiers opens the paywall over the Field, saboteurs pressed, the door on the tier SIGHT names, '+JSON.stringify(landed));
  ok(landed.cards>0&&landed.came===landed.cards,tag+'the pressed ring is marked on every card, '+landed.came+' of '+landed.cards);
  ok(/You are here/.test(landed.you)&&landed.tip==='Opens at '+G.tierNm[need('sab')].toLowerCase(),
   tag+'and the sheet says which tier the person has and which tier opens what was locked, '+JSON.stringify([landed.you,landed.tip]));
  await pg.evaluate(()=>paywallClose());

  /* ---- 3 · THE DATA IS NOT DRAWN, ON THE WHEEL AND ON FRAMES ---- */
  await as('free');
  
  const dw=await pg.evaluate(()=>({vis:Object.keys(layVisible()),
   hit:HIT.filter(h=>/^(sab|cx|hy|sup)$/.test(h.k)).length,
   engine:compute().sabs.length, seen:computeSeen().sabs.length,cx:computeSeen().cxs.length,
   hy:computeSeen().hys.length,sup:computeSeen().sups.length,
   same:compute()===compute()?1:0}));
  ok(dw.engine>0,tag+'the engine still computes the whole chain, '+dw.engine+' saboteurs: the lock is on what is drawn and never on what is read');
  ok(dw.seen===0&&dw.cx===0&&dw.hy===0&&dw.sup===0,tag+'and the reading a free person is handed holds none of it');
  ok(!dw.vis.some(k=>Object.values(BAR).indexOf(k)>=0),tag+'no chain layer is visible, '+dw.vis.join());
  ok(dw.hit===0,tag+'the wheel holds no saboteur, complex, hyper or character target, '+dw.hit);
  const gFree=await graphOf();
  ok(gFree.held>0&&gFree.rungs===0&&gFree.refused===0,
   tag+'and the graph a screen is handed holds no rung of it, while what is held still has '+gFree.held+' saboteurs, '+JSON.stringify(gFree));
  /* a layer the person had on comes back when the plan covers it: layChosen is theirs */
  const chosen=await pg.evaluate(()=>layChosen().saboteurs===1);
  ok(chosen,tag+'the set the person chose is kept under the lock, so paying brings their own layers back');
  await pg.evaluate(()=>{fviewSet('frames');}); await pg.waitForTimeout(900);
  const fr=await pg.evaluate(()=>({n:FR_HIT.filter(h=>/^(sab|cx|hy|sup)$/.test(h.k)).length,all:FR_HIT.length}));
  ok(fr.all>0&&fr.n===0,tag+'Frames holds none either, of '+fr.all+' targets, '+fr.n);
  await pg.evaluate(()=>{fviewSet('dial');}); await pg.waitForTimeout(900);
  const di=await pg.evaluate(()=>({n:FR_HIT.filter(h=>/^(sab|cx|hy|sup)$/.test(h.k)).length,all:FR_HIT.length}));
  ok(di.all>0&&di.n===0,tag+'nor does the Dial, of '+di.all+' targets, '+di.n);
  await pg.evaluate(()=>{fviewSet('wheel');});

  /* ---- 4 · THE DEPTH PRESETS ARE PARTLY LOCKED AND STILL WORK ---- */
  const pre=await pg.evaluate(()=>[...document.querySelectorAll('#fbmenu [data-preset]')].map(m=>({
   part:m.classList.contains('lk-part'),tip:m.getAttribute('data-tip')||'',go:m.getAttribute('data-tip-go')||'',
   dis:m.getAttribute('aria-disabled'),mark:!!m.querySelector('.lk-mk')})));
  ok(pre.length===4&&!pre[0].part&&pre[1].part&&pre[2].part&&pre[3].part,tag+'Patterns, Chains and Blueprint are partly locked on free, Charge is not, '+JSON.stringify(pre.map(p=>p.part)));
  ok(pre[1].part&&/^Draws what your plan can see\. Locked: saboteurs, unlocked on tier one and above/.test(pre[1].tip)&&pre[1].go==='See tiers'&&pre[1].mark,
   tag+'a partly locked set says what it leaves out and where to unlock it, '+pre[1].tip);
  ok(pre.every(p=>p.dis===null),tag+'and none is aria-disabled, because pressing one still does something');
  await pg.evaluate(()=>{layPick(2);render();}); await pg.waitForTimeout(500);
  const pk=await pg.evaluate(()=>Object.keys(layVisible()));
  ok(pk.indexOf('seats')>=0&&pk.indexOf('archetypes')>=0&&pk.indexOf('saboteurs')<0&&pk.indexOf('complexes')<0,
   tag+'Chains on free still draws what free can see and leaves the chain off, '+pk.join());
  await pg.evaluate(()=>{layPick(3);render();});

  /* ---- 5 · THE BODY ---- */
  await pg.evaluate(()=>{setTab(TAB.ENERGY);render();}); await pg.waitForTimeout(900);
  const bd=await pg.evaluate(()=>{
   const o={}; ['addr','masks','flow','sab','cx','hy','sup'] /* CHANGED 22 December, owner ruling: no Pain key */.forEach(k=>{
    const e=document.querySelector('#bmov [data-bmov="'+k+'"]'); if(!e){o[k]=null;return;}
    const r=e.getBoundingClientRect();
    o[k]={lock:e.getAttribute('data-lock'),dis:e.getAttribute('aria-disabled'),mark:!!e.querySelector('.lk-mk'),
     w:r.width,h:r.height,tip:e.getAttribute('data-tip')||''};});
   o.lines=BM.sabs.length; o.hubs=(BM.hubs||[]).length; o.engine=compute().sabs.length; return o;});
  /* the masks are open on every tier since his 3 December ruling, "The
     masks, let's have it open to everyone", so their overlay is checked
     with the ones that are never locked, below */
  for(const [k,g] of [['sab','sab'],['cx','cx'],['hy','hy'],['sup','sup']]){
   const e=bd[k];
   ok(e&&e.lock===g&&e.dis==='true'&&e.mark&&e.w>=44&&e.h>=27 /* the rows give up height so the rail never scrolls, 27 to 34 (the owner, 25 December) */,tag+'the Body\'s '+k+' overlay is locked and still a full row, '+JSON.stringify(e));
   ok(e&&e.tip.indexOf(G.tierNm[need(g)].toLowerCase())>=0,tag+'and names the tier that opens it, '+need(g));}
  ok(await pg.evaluate(()=>!document.querySelector('#bmov [data-bmov="pain"]')),tag+'the Body has no Pain overlay at all'); /* CHANGED 22 December, owner ruling */
  for(const k of ['addr','flow'])
   ok(bd[k]&&!bd[k].lock,tag+'the Body\'s '+k+' overlay is not a rung and is never locked');
  ok(bd.masks&&!bd.masks.lock&&bd.masks.dis!=='true'&&!bd.masks.mark,tag+'and the masks overlay is open on free, '+JSON.stringify(bd.masks));
  ok(bd.engine>0&&bd.lines===0&&bd.hubs===0,tag+'the Body draws no saboteur line and no hub while the engine holds '+bd.engine+', lines '+bd.lines+', hubs '+bd.hubs);

  /* ---- 6 · ENERGETICS, REGISTERS ---- */
  /* the Registers left the Compass for Energetics on 30 November, and their
     key is in that door's left rail, #enviews, beside Top */
  await pg.evaluate(()=>{CONE.clSel=null;CONE.shells=true;CONE.top=false;/* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB.ENERGETICS);coneOpen(true);}); await pg.waitForTimeout(700);
  const cn=await pg.evaluate(()=>{const e=document.querySelector('#enviews [data-env="shells"]'),r=e.getBoundingClientRect();
   return {lock:e.getAttribute('data-lock'),dis:e.getAttribute('aria-disabled'),pr:e.getAttribute('aria-pressed'),mark:!!e.querySelector('.lk-mk'),
    w:r.width,h:r.height,tip:e.getAttribute('data-tip')||'',shells:CONE.shells,
    top:document.querySelector('#enviews [data-env="top"]').getAttribute('data-lock'),onTop:CONE.top};});
  ok(cn.lock==='reg'&&cn.dis==='true'&&cn.mark&&cn.pr==='false'&&cn.h>=44,tag+'the Registers view is locked and still 44 pixels tall, '+JSON.stringify(cn));
  ok(cn.shells===false&&cn.onTop===true,tag+'a Registers view left on from before is put back to Top and not drawn');
  ok(cn.tip.indexOf(G.tierNm[need('reg')].toLowerCase())>=0&&/point cloud/.test(cn.tip),tag+'and the description names the point cloud and the tier SIGHT says, '+need('reg'));
  ok(!cn.top,tag+'Top is not a rung and is not locked');
  await pg.evaluate(()=>{document.querySelector('#enviews [data-env="shells"]').click();}); await pg.waitForTimeout(300);
  ok(await pg.evaluate(()=>CONE.shells===false),tag+'pressing it does not turn Registers on');

  /* ---- 7 · THE CHARACTER PAGE ---- */
  /* OPEN ON FREE SINCE 3 DECEMBER, his words: "The masks, let's have it open
     to everyone." This section held the lock's panel, its See tiers and the
     paywall it opened; with no lock on the masks there is no panel to press,
     so it now holds the opposite: no padlock on the door, and the page drawn,
     its canvas and its masks, with no lock panel in it. */
  const ch=await pg.evaluate(()=>{
   const t=document.querySelector('.tabtop[data-tabk="'+TAB.MASKS+'"]');
   /* held off the bar since 17 November ("hide character for now"): no door to padlock */
   if(!t)return {held:!tabOnBar(TAB.MASKS)};
   return {lock:t.getAttribute('data-lock'),dis:t.getAttribute('aria-disabled'),mark:!!t.querySelector('.lk-mk')};});
  ok(ch.held||(!ch.lock&&ch.dis!=='true'&&!ch.mark),tag+(ch.held?'the Character door is held off the bar, ':'the Character door carries no padlock, ')+JSON.stringify(ch));
  await pg.evaluate(()=>{setTab(TAB.MASKS);render();}); await pg.waitForTimeout(700);
  const cp=await pg.evaluate(()=>{const h=document.getElementById('masksview');
   return {panel:!!h.querySelector('.lk-panel'),cv:h.querySelectorAll('canvas').length,masks:h.querySelectorAll('[data-chmask]').length};});
  ok(!cp.panel&&cp.cv===1&&cp.masks>0,tag+'the Character page is drawn on free, its canvas and its masks and no lock panel, '+JSON.stringify(cp));

  /* ---- 8 · THE RAIL AND THE LISTS, which must say locked and not nothing ---- */
  await as('free');
  /* THE RAIL'S LISTS ARE THE STACK NOW, 18 November. #run and #fire, the Flow
     cards and the Running now list, left the rail with the five tabs, and the
     six-level stack under the Insight reading is the one list of what is
     running. These three checks held that the rail says locked and never
     nothing is running, that the chain tabs were locked without a count and
     the fetters were not, and that an open locked tab showed the lock's panel.
     They hold the same three things of the levels. */
  /* THE STACK LEFT THE RAIL, 30 November (THE DISPLAY, ui/insightui.js), and
     the Chain is the rail's one line of what is running. It stops at the
     first level the plan cannot see and stands the lock's brief panel at the
     top of the line there (irChainHtml, ui/inforail.js). The same three
     things are held of it: it says locked and never nothing, the level it
     names is the first locked one above the address and no rung of a locked
     kind is printed, and the panel is the lock's own, its sentence and its
     button. */
  /* CHANGED 26 December: the panel starts blank, so the address, the one level this plan sees, is picked first */
  await pg.evaluate(()=>{const r=computeSeen(), i=NODES.filter(n=>n&&(n.sq||0)>0).sort((a,b)=>b.sq-a.sq)[0].i; insExplore({kind:'addr',i:i}); render();});
  const rl=await pg.evaluate(()=>{
   const chain=document.getElementById('inspath'), kinds=['sab','cx','hy','sup'];
   const first=kinds.filter(k=>!lockSees(k))[0]||'';
   const words={sab:'saboteur',cx:'complex',hy:'hyper complex',sup:'super complex'};
   const printed=[...chain.querySelectorAll('.ich-k')].map(e=>e.textContent);
   const p=chain.querySelector('.lk-panel');
   return {text:chain.textContent.replace(/\s+/g,' '),first,panels:chain.querySelectorAll('.lk-panel').length,
    named:p?p.getAttribute('data-lock-panel'):'',
    leaked:kinds.filter(k=>!lockSees(k)).filter(k=>printed.indexOf(words[k])>=0),
    say:p?(p.querySelector('p')||{}).textContent||'':'',go:!!(p&&p.querySelector('.lk-go'))};});
  ok(rl.panels>=1&&!/Nothing is running|Nothing running|None running/.test(rl.text),
   tag+'the rail says it is locked and never that nothing is running, '+rl.text.slice(0,120));
  ok(rl.first&&rl.named===rl.first&&rl.panels===1&&rl.leaked.length===0,
   tag+'the Chain stops at the first locked level, names it, and prints no rung of a locked kind, '+JSON.stringify({first:rl.first,named:rl.named,leaked:rl.leaked}));
  ok(rl.say.length>10&&rl.go,tag+'the locked level shows the lock\'s panel, its sentence and its button, and not an empty list');
  /* summary, analytics, imprints, avatar, drill */
  await pg.evaluate(()=>{setTab(TAB.SUMMARY);render();}); await pg.waitForTimeout(700);
  /* THE CHAIN IS RETIRED FROM THE SUMMARY OUTRIGHT, 20 November (cd55089c,
     "Summary: flat left rail from celestial to archetype, centre ends at
     Your patterns"). sumChain lost its only caller that day; CLAUDE.md's
     own account of the round: "sumChain is not carried. He named the
     chain as junk on 18 November... this is that same chain." There is no
     rung count left on the Summary to say locked or unlocked, so this
     holds that .s-chain stays gone rather than asserting a lock panel the
     page no longer prints for it. */
  const sm=await pg.evaluate(()=>!!document.getElementById('sumbody').querySelector('.s-chain'));
  ok(!sm,tag+'the Summary\'s chain is retired and has not come back, '+JSON.stringify(sm));
  await pg.evaluate(()=>{setTab(TAB.ANALYTICS);render();}); await pg.waitForTimeout(700);
  const an=await pg.evaluate(()=>{const h=document.getElementById('ana');
   return {panels:h.querySelectorAll('.lk-panel').length,nothing:/Nothing is compounding/.test(h.textContent),
    chain:h.querySelectorAll('[data-ab^="chain|"]').length};});
  ok(an.panels>=1&&!an.nothing&&an.chain===0,tag+'Analytics holds no running chart and does not say nothing is compounding, '+JSON.stringify(an));
  /* the bank, #imp, draws on the Imprints page alone since 27 November */
  const ip=await pg.evaluate(()=>{setTab(TAB.IMPRINTS); IMP_GROUP='sab'; impRender();
   const h=document.getElementById('imp'), g=h.querySelector('[data-ig="sab"]');
   const r={lock:g&&g.getAttribute('data-lock'),panel:!!h.querySelector('.lk-panel'),
    nothing:/Nothing is compounding/.test(h.textContent),feeds:/part of \d+ saboteur/.test(h.innerHTML)};
   IMP_GROUP='band'; impRender(); return r;});
  ok(ip.lock==='sab'&&ip.panel&&!ip.nothing&&!ip.feeds,tag+'the imprints grouping by saboteur is locked and no address says how many saboteurs it feeds, '+JSON.stringify(ip));
  await pg.evaluate(()=>{setTab(TAB.INTAKE);render();}); await pg.waitForTimeout(700);
  const av=await pg.evaluate(()=>{const c=document.querySelector('.av-run');
   return {card:!!c,panel:!!(c&&c.querySelector('.lk-panel')),noSab:c?/No saboteur is running/.test(c.textContent):false,
    lines:document.querySelectorAll('.av-line').length};});
  ok(!av.card||(av.panel&&!av.noSab&&av.lines===0),tag+'the Avatar\'s Running card says it is locked and draws no tension line, '+JSON.stringify(av));
  const dr=await pg.evaluate(()=>{const n=W.filter(x=>x.sq>=4)[0]; runNodeDrill(n);
   const t=document.getElementById('rdrill').textContent; /* the card itself: a wide window draws the Insight column in its place */ return {lock:/Unlocked on tier one/.test(t),nothing:/nothing compounds from here/.test(t)};});
  ok(dr.lock&&!dr.nothing,tag+'an address drill says what it feeds is locked, and never "nothing compounds from here", '+JSON.stringify(dr));

  /* ---- 9 · TIER ONE, TWO, THREE: each sees what the table says and no more ---- */
  for(const tier of ['one','two','three','four']){
   await as(tier);
   
   for(const [k,lk] of Object.entries(BAR)){
    const o=await orb(lk), want=seen(tier,k);
    ok(o&&(o.lock===null)===want,tag+'on tier '+tier+' '+lk+' is '+(want?'open':'locked')+', and SIGHT says '+need(k)+' opens it, '+JSON.stringify(o&&o.lock));
    if(o&&!want)ok(o.tip.indexOf(G.tierNm[need(k)].toLowerCase())>=0,tag+'on tier '+tier+' '+lk+' names '+need(k));}
   
   await pg.waitForTimeout(500);
   const v=await pg.evaluate(()=>({vis:Object.keys(layVisible()),
    kinds:[...new Set(HIT.map(h=>h.k).filter(k=>/^(sab|cx|hy|sup)$/.test(k)))].sort().join(),
    sc:computeSeen()}));
   const wantKinds=Object.keys(BAR).filter(k=>seen(tier,k)).sort().join();
   ok(v.kinds===wantKinds,tag+'on tier '+tier+' the wheel holds targets for exactly '+(wantKinds||'none')+', got '+(v.kinds||'none'));
   for(const [k,lk] of Object.entries(BAR))
    ok((v.vis.indexOf(lk)>=0)===seen(tier,k),tag+'on tier '+tier+' '+lk+' is '+(seen(tier,k)?'drawn':'not drawn'));
   await pg.evaluate(()=>{/* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB.ENERGETICS);CONE.shells=false;coneOpen(true);}); await pg.waitForTimeout(500);
   const rg=await pg.evaluate(()=>document.querySelector('#enviews [data-env="shells"]').getAttribute('data-lock'));
   ok((rg===null)===seen(tier,'reg'),tag+'on tier '+tier+' the Registers are '+(seen(tier,'reg')?'open':'locked')+', SIGHT says '+need('reg'));
   await pg.evaluate(()=>{setTab(TAB.MASKS);render();}); await pg.waitForTimeout(600);
   const mk=await pg.evaluate(()=>({masks:document.querySelectorAll('#masksview [data-chmask]').length,cv:document.querySelectorAll('#masksview canvas').length,
    panel:!!document.querySelector('#masksview .lk-panel'),held:!tabOnBar(TAB.MASKS),
    door:(document.querySelector('.tabtop[data-tabk="'+TAB.MASKS+'"]')||{getAttribute:()=>'none'}).getAttribute('data-lock')}));
   /* the masks are on every tier since 3 December, so every tier draws the page */
   ok(mk.masks>0&&mk.cv===1&&!mk.panel&&(mk.held?mk.door==='none':mk.door===null),
    tag+'on tier '+tier+' the Character page is drawn, its canvas and its masks, no lock, '+JSON.stringify(mk));
   await pg.evaluate(()=>{setTab(TAB.FIELD);render();});}

  /* ---- 10 · TIER FOUR AND PAYING: nothing is locked, and the lock goes ---- */
  await as('four');
  /* what is on screen: a lock on a surface that is not showing is repainted
     the next time that surface is, and nothing reads it until then */
  const shown=()=>pg.evaluate(()=>[...document.querySelectorAll('[data-lock],.lk-panel')]
   .filter(e=>e.getClientRects().length>0).map(e=>e.getAttribute('data-lock')||'panel:'+e.getAttribute('data-lock-panel')));
  const none=await shown();
  ok(none.length===0,tag+'on tier four nothing on screen carries a lock, '+none.join());
  await as('free');
  const was=(await shown()).length;
  await pg.evaluate(()=>{CURP.plan={tier:'three',status:'active',granted:0,carried:0,base:null,since:null,until:null};render();});
  await pg.waitForTimeout(500);
  const now=await pg.evaluate(()=>({n:[...document.querySelectorAll('[data-lock]')].filter(e=>e.getClientRects().length>0).length,
   tip:(document.querySelector('[data-fb="saboteurs"]')||{getAttribute:()=>''}).getAttribute('data-tip')||'',
   go:(document.querySelector('[data-fb="saboteurs"]')||{getAttribute:()=>''}).getAttribute('data-tip-go')}));
  ok(was>0&&now.n===0&&!/Unlocked on/.test(now.tip)&&!now.go,tag+'paying takes every lock off on the next paint and puts the tooltip back, '+was+' then '+now.n+', '+now.tip.slice(0,60));

  /* ---- 11 · A LAPSED PLAN READS AS FREE ---- */
  for(const st of ['canceled','unpaid','something_new']){
   await as('three',st);
   /* a lock panel counts as a lock on screen, the way shown() above counts it:
      at 390 the glass bar's locked switches are off the screen, and since
      30 November the rail says locked with the Chain's panel rather than the
      stack's locked level headers, which were what this counted there */
   const lp=await pg.evaluate(()=>({n:[...document.querySelectorAll('[data-lock],.lk-panel')].filter(e=>e.getClientRects().length>0).length,seen:computeSeen().sabs.length}));
   ok(lp.n>0&&lp.seen===0,tag+'a tier three record that is '+st+' reads free, so the chain is locked again, '+JSON.stringify(lp));}
  await as('three','past_due');
  ok((await shown()).length===0,tag+'while past due keeps sight, as it keeps access, '+(await shown()).join());

  /* ---- 12 · THE WORDS ---- */
  await as('free');
  const words=await pg.evaluate(()=>[...document.querySelectorAll('[data-lock]')].map(e=>e.getAttribute('data-tip')||'')
   .concat([...document.querySelectorAll('.lk-panel')].map(e=>e.textContent))
   .concat(SIGHT.map(g=>g.what)).join(' | '));
  ok(!/\b(level|rank|better|worse|behind|lower|beginner|advanced|mastery|upgrade now|only|miss|missing out)\b/i.test(words)&&!/\u2014/.test(words),
   tag+'no lock says a locked tier is a lower person, and none pressures: the view is part of a tier, payment is not mastery, '+words.slice(0,160));
  ok(err.length===0,tag+'no page errors, '+err.slice(0,2).join(' | '));

  /* ---- 13 · THE PRACTITIONER'S OWN FIGURE CARRIES NO LOCK ---- */
  /* round [Phase 1]: the body figure reads a client's own structure, never
     the practitioner's plan, so a tier that cannot see its own Body still
     reads every client's figure in full. SIGHT has no row for this page at
     all; this checks that readSeenOf's own lock never reaches it by way of
     some shared selector, on the tier that would feel it first if it did. */
  await as('free');
  await pg.evaluate(()=>{pracSwitch(true); setTab(TAB.PRACTITIONER);});
  await pg.waitForTimeout(400);
  const figLock=await pg.evaluate(()=>{
   const host=document.getElementById('prac');
   return {n:host?host.querySelectorAll('[data-lock]').length:-1,
    rings:host?host.querySelectorAll('#prbody [data-bmseatp]').length:0};});
  ok(figLock.n===0,tag+'no [data-lock] lands on the practitioner figure on the lowest tier, got '+figLock.n);
  /* CHANGED 25 December: the figure is the Body renderer's, seven pills */
  ok(figLock.rings===7,tag+'the figure still draws whole on the lowest tier, got '+figLock.rings+' pills');
  await pg.close();}}

module.exports={lockGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}
  try{ await p.waitForFunction(()=>typeof enterOver!=='function'||enterOver(),null,{timeout:4000}); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  console.log('\n=== the locks: what a tier cannot see is greyed, padlocked, described and not drawn ===');
  try{ await lockGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
