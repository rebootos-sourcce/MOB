/* THE SCREEN GUIDES' OWN GATE, 21 November (ui/guide.js).

   What it holds, in a real Chromium at 1600 and at 390:
   - every screen with a guide written shows the circle, and a screen with
     none does not, because a press that opens nothing is a dead button;
   - opening it names only elements that are on the page, by checking every
     listed row's element is shown, and draws one ring per row in view;
   - Escape shuts it;
   - the switch in the profile menu hides the circle on every screen, the
     setting outlives a reload, and the switch brings it back;
   - the card's own "Turn screen guides off" line does the same;
   - under reduced motion the overlay has no transition.
   The screen list is read off GUIDE at run time, so a screen added there is
   walked here with no edit to this file. Run from the repo root. */
const {chromium}=require('playwright');
const path=require('path');
let pass=0, fail=0;
const ok=(c,m)=>{ if(c){pass++; console.log('  ok  '+m);} else {fail++; console.log('  FAIL '+m);} };
const booted=async p=>{ try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:20000}); }catch(e){} };
/* how each guide key is reached. A key with no route here is reported, not
   skipped in silence, so a new screen's guide cannot go untested unnoticed. */
const ROUTE={
 /* the Dashboard is the Journal in Full, which is a press of #stdash away
    again since 30 November, when the mini dashboard became the landing once
    more and its door came back; set here the way the door sets it */
 dashboard:()=>{setTab(TAB.STORY); STV.dash=true; stRender(); render();},
 /* the mini view, discover, carries no guide of its own (GUIDE has no key
    for it, as before 27 November), so it needs no route.
    CHANGED 25 December, "Build merged page": the Imprints page is on the
    Journal, its guide rows are in dashboard, and the imps key is gone */
 field:()=>{setTab(TAB.FIELD); render();},
 avatar:()=>{setTab(TAB.INTAKE); if(typeof avSub==='function')avSub('becoming'); render();},
 /* the 5 December rollout, every one by its TAB integer and never by its
    place on the bar. Settings, Games and Character have no door and setTab
    still opens each; Clients' door is behind the practitioner mode and
    setTab opens it the same way (core.js, TAB.PRACTITIONER) */
 rit:()=>{setTab(TAB.RITUAL); render();},
 sum:()=>{setTab(TAB.SUMMARY); render();},
 cone:()=>{setTab(TAB.COMPASS); render();},
 ana:()=>{setTab(TAB.ANALYTICS); render();},
 know:()=>{setTab(TAB.KNOW); render();},
 iqp:()=>{setTab(TAB.QUESTIONS); render();},
 settings:()=>{setTab(TAB.SETTINGS); render();},
 emap:()=>{setTab(TAB.ENERGY); render();},
 cnen:()=>{/* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB.ENERGETICS); render();},
 prac:()=>{setTab(TAB.PRACTITIONER); render();},
 games:()=>{setTab(TAB.GAMES); render();},
 masksview:()=>{setTab(TAB.MASKS); render();}};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 for(const [W,H] of [[1600,1000],[390,844]]){
  console.log('\n=== '+W+' ===');
  const p=await b.newPage({viewport:{width:W,height:H}});
  const errs=[]; p.on('pageerror',e=>errs.push(String(e.message)));
  await p.goto('file://'+path.resolve('source.html')+'?dev=1'); await booted(p);
  await p.evaluate(()=>{ loadP(3); });
  /* CHANGED 26 December: at a phone width the top line is the logo and the profile, and the guide's door is the row
     "Guide to this screen" in the profile menu. There, shown and sized and pressed all mean that row. */
  const phone=W<=720, ROW='#profmenu [data-pmph="guidebtn"]';
  const menu=()=>p.evaluate(()=>{ profMenuShut(); profMenu(); });
  const door=async()=>{ if(!phone)return p.evaluate(()=>{ const x=document.getElementById('guidebtn'); return x&&!x.hidden&&x.getClientRects().length?(r=>[r.width,r.height])(x.getBoundingClientRect()):null; });
   /* CHANGED 27 December, approved motion: the menu grows into place, so the row is sized once it has landed */
   await menu(); await p.waitForFunction(()=>{const m=document.getElementById('profmenu'); return !m||!m.getAnimations({subtree:true}).some(a=>a.playState==='running');},null,{timeout:3000}).catch(()=>{});
   const r=await p.evaluate(s=>{ const x=document.querySelector(s); return x&&x.getClientRects().length?(r=>[r.width,r.height])(x.getBoundingClientRect()):null; },ROW);
   await p.evaluate(()=>profMenuShut()); return r; };
  const shown=async()=>!!(await door());
  const tapDoor=async()=>{ if(!phone)return p.click('#guidebtn'); await menu(); await p.click(ROW); };
  const keys=await p.evaluate(()=>Object.keys(GUIDE));
  /* CHANGED 25 December, one card a page (ui/pagepop.js): the circle brings the page's card back where it has one, and the
     guide is its Show me. A page with no card opens the guide on the first press, as before. */
  const press=async()=>{ await tapDoor(); if(await p.$('#pgpop [data-ppshow]'))await p.click('#pgpop [data-ppshow]'); };
  ok(keys.length>0,'GUIDE carries '+keys.length+' screens: '+keys.join(', '));
  for(const k of keys){
   if(!ROUTE[k]){ ok(false,k+': no route in this gate to reach it'); continue; }
   await p.evaluate('('+ROUTE[k].toString()+')()'); await p.waitForTimeout(500);
   ok(await p.evaluate(()=>guideKey())===k, k+': the screen answers to its own key');
   ok(await shown(), k+': the circle is shown');
   const tb=await door()||[0,0];
   ok(tb[0]>=44&&tb[1]>=44, k+': the circle is '+tb.map(Math.round).join(' by ')+', at the tap floor');
   await press(); await p.waitForTimeout(300);
   const o=await p.evaluate(()=>({open:GD.open, rows:GD.rows.length,
    listed:GUIDE[GD.key].rows.length,
    allShown:GD.rows.every(r=>document.contains(r.e)&&r.e.getClientRects().length>0),
    pins:[...document.querySelectorAll('#guide .gd-pin:not([hidden])')].length,
    away:[...document.querySelectorAll('#guide .gd-row.gd-away')].length,
    words:[...document.querySelectorAll('#guide .gd-row')].every(x=>x.querySelector('svg')&&x.querySelector('b').textContent.trim()&&x.querySelector('.gd-tx span').textContent.trim())}));
   ok(o.open&&o.rows>0, k+': opens with '+o.rows+' of its '+o.listed+' rows, the rest not on this page');
   ok(o.allShown, k+': every row names an element that is on the page');
   ok(o.pins+o.away===o.rows, k+': '+o.pins+' rings in view and '+o.away+' rows marked out of view, one each');
   ok(o.words, k+': every row has a symbol, a header and a sentence, in that order');
   await p.keyboard.press('Escape'); await p.waitForTimeout(200);
   ok(!(await p.evaluate(()=>GD.open)), k+': Escape shuts it');}
  /* the Avatar's rows against the example person Sofia, every one of them: gdRows drops a row whose element is gone without a
     word, so a row naming a part the page no longer draws passes the walk above. Desktop only, a phone hides the right rail. */
  if(W>900){
   await p.evaluate(()=>{ loadP(1); setTab(TAB.INTAKE); avSub('becoming'); render(); }); await p.waitForTimeout(900);
   const av=await p.evaluate(()=>({who:CURP&&CURP.name, miss:GUIDE.avatar.rows.filter(x=>!gdShown(document.querySelector(x.q))).map(x=>x.q),
    q:GUIDE.avatar.rows.map(x=>x.q)}));
   ok(/Sofia/.test(av.who||''), 'avatar: the example person is Sofia, '+av.who);
   ok(av.miss.length===0, 'avatar: every row finds its element on Sofia, missing '+JSON.stringify(av.miss));
   /* CHANGED 1 January 2027: the left menu is four tiles, three layers, the three, the switch and the points */
   ok(['avr-tiles','avr-lays','avr-three','avr-sw','avr-seats'].every(c=>av.q.some(q=>q.indexOf(c)>=0)), 'avatar: every part of the left menu has a row');
   await p.evaluate(()=>{ loadP(3); }); await p.waitForTimeout(300);}
  /* CHANGED 25 December: a screen with a card and no guide shows the circle, and its card has no Show me.
     a screen with no guide This probed Body until Body got
     a guide on 5 December, and the check is conditional on the key having
     none, so from that day it would have passed by not running at all. It
     probes the Journal's conversation view now, discover, which GUIDE does
     not carry; and it fails if the probe ever lands on a key with a guide,
     rather than skipping in silence again. */
  await p.evaluate(()=>{ setTab(TAB.STORY); STV.dash=false; stRender(); render(); }); await p.waitForTimeout(300);
  const ek=await p.evaluate(()=>guideKey());
  const ekHas=await p.evaluate(k=>!!GUIDE[k],ek);
  ok(!ekHas, ek+': the no-guide probe lands on a screen with no guide');
  if(!ekHas){ ok(await shown(), ek+', which has a card and no guide: the circle is shown');
   /* Story has no card since 26 December: no text there, the circle speaks */
   await p.evaluate(()=>{ window.__said=[]; window.__spk=stSrcSpeak; stSrcSpeak=function(l){ __said.push(l); }; });
   await tapDoor(); await p.waitForTimeout(300);
   ok(await p.evaluate(()=>{ stSrcSpeak=__spk; return !document.getElementById('pgpop')&&!GD.open&&__said.length===1; }), ek+': the circle says the opening line and puts nothing up');
   await p.keyboard.press('Escape'); }
  /* the switch */
  await p.evaluate(()=>{ setTab(TAB.FIELD); render(); }); await p.waitForTimeout(300);
  await p.click('#profbtn'); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>{ const x=document.querySelector('[data-pmguide]'); return !!x&&x.getAttribute('aria-checked')==='true'; }),
   'the profile menu carries Screen guides, on by default');
  await p.click('[data-pmguide]'); await p.waitForTimeout(300);
  ok(!(await shown()), 'switched off: the circle is gone');
  for(const k of keys){ if(!ROUTE[k])continue; await p.evaluate('('+ROUTE[k].toString()+')()'); await p.waitForTimeout(200);
   ok(!(await shown()), 'switched off: no circle on '+k); }
  await p.reload(); await booted(p);
  await p.evaluate(()=>{ loadP(3); setTab(TAB.FIELD); render(); }); await p.waitForTimeout(300);
  ok(!(await shown()), 'after a reload the circle stays off: it is a device setting');
  await p.click('#profbtn'); await p.waitForTimeout(300);
  await p.click('[data-pmguide]'); await p.waitForTimeout(300);
  ok(await shown(), 'switched on again: the circle is back');
  await press(); await p.waitForTimeout(300);
  await p.click('[data-gdoff]'); await p.waitForTimeout(300);
  ok(!(await p.evaluate(()=>GD.open))&&!(await shown()), "the card's own off line shuts it and hides the circle");
  await p.evaluate(()=>guideSwitch(true));
  await p.emulateMedia({reducedMotion:'reduce'});
  await press(); await p.waitForTimeout(200);
  ok(await p.evaluate(()=>getComputedStyle(document.getElementById('guide')).transitionDuration)==='0s',
   'reduced motion: the overlay opens with no transition');
  ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' | '):''));
  await p.close();}
 await b.close();
 console.log('\n===== '+pass+' passed, '+fail+' failed =====');
 process.exit(fail?1:0);})();
