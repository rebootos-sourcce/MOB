/* THE ACHIEVEMENTS PAGE, IN A REAL BROWSER. Compass and Achievements,
   board task ca-40, 6 December.

   Phase 1 put every target on the record (achievementsRead, engine/
   achieve.js) with no page a person could open. Phase 2 is that page, and
   this gate holds it to the handoff's cases that the engine and the page can
   both be asked about:

   A. THE ENGINE, read through the page's own globals so the build under
      test is the build that answers:
      1. one threshold a level, and a challenge is earned at the last level
         and not before (five levels until ruling 248, three of 21 days
         since 19 December, read off CHAL_LEVELS and never typed here);
      2. no award from coherence or time alone: a record with no done days,
         read at the top of the climb and a year on, earns nothing;
      3. pause keeps every day, and the one writer refuses a new one;
      4. a level's receipt survives the days coming off and a fall in coherence.
   B. THE PAGE:
      5. integer 18, appended, a door in Embody, its own host;
      6. the seven bands in their order, every challenge drawn with one
         segment a level, three states, active dimmed and earned fully lit;
      7. a press opens the right rail with exactly one action;
      8. choosing on either page lands one record, not two (A15, A16);
      9. no count against a total anywhere on the page;
     10. the last station looked at comes back after a reload, and a stored
         one that names nothing falls back to nothing, quietly;
     11. one recommended target pulses, and stops while a card is open;
     12. the Compass record carries a door to the page;
     13. the avatar walks from the old coherence to the new one, and with
         reduced motion it stands at the new one without walking;
     14. at 390 the page has no sideways scroll and every icon is a 44px
         target.

   Run against main's build first, before Phase 2 landed: it fails there,
   on every page check, which is what it is for.

   Run: node tests/achievements.js [path to source.html] */
const path=require('path');
const {chromium}=require('playwright');
const FILE=path.resolve(process.argv[2]||'source.html');
const SEED=require('./seed.js').FULL_SIGHT;
let P=0,F=0;
const ok=(c,m)=>{if(c){P++;console.log('  ok    '+m);}else{F++;console.log('  FAIL  '+m);}};
const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:30000});}catch(e){}
 await p.waitForTimeout(1500);};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
 const c=await b.newContext({viewport:{width:1600,height:1000}});
 const p=await c.newPage();
 const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.addInitScript(SEED);
 await p.goto('file://'+FILE+'?dev=1');
 await booted(p);
 /* the person's own record with a reading, so the climb has a coherence
    and the reading has patterns to match */
 await p.evaluate(()=>{
  loadP(0); delete CURP.achieve; if(CURP.practice)delete CURP.practice.chal;
  ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
   'I feel worthless and ashamed, I am never enough, I am a failure. I judge myself all day.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
  SINAMES.forEach(l=>{S.law[l]=6;CURP.laws[l]=6;});
  pSave();});

 /* ---------- A. the engine ---------- */
 const A=await p.evaluate(()=>{
  const out={}, id='ch:st:CH', rule=CHAL_RULES[CHAL_RULE], d0=pracDay(Date.now());
  out.levels=CHAL_LEVELS; out.rule=rule.length;
  const at=n=>{const p={practice:{chal:[{id:id, did:Array.from({length:n},(_,i)=>d0-n+1+i)}]}};
   return {lv:chalLevel(p.practice.chal[0]), st:(achievementsRead(p,{cq:50}).find(t=>t.id===id)||{}).state};};
  out.walk=rule.map(n=>[at(n-1),at(n)]);
  /* coherence and time alone */
  const bare={}, later=Date.now()+400*86400000;
  const rows=achievementsRead(bare,{cq:100, now:later}).filter(t=>t.label==='challenge');
  out.bare={earned:rows.filter(t=>t.state==='earned').length, active:rows.filter(t=>t.state==='active').length, n:rows.length};
  out.bareSettle=achSettle(bare,later,{cq:100}).marks.filter(m=>/^lv:/.test(m.k)).length;
  /* pause keeps the work */
  const pz={practice:{chal:[{id:id, did:[d0-2,d0-1]}]}};
  let r=achEnrol(pz,id,'enrol',Date.now()); pz.achieve=r.achieve;
  r=achEnrol(pz,id,'pause',Date.now()); pz.achieve=r.achieve;
  out.pause={ok:r.ok, st:achEnrolOf(pz,id).st, days:pz.practice.chal[0].did.length, refuse:chalMarkRefusal(pz,id)};
  return out;});
 /* THE LEVEL COUNT IS READ OFF THE ENGINE, 19 December. These checks typed
    five and the fifth; ruling 248 made a challenge three levels of 21 days,
    so the typed five failed an engine that was right. Each rule is the one
    it was: one threshold a level, earned at the last and never before, a
    segment a level, all of them lit when earned. tests/engine.js R9-01
    holds the three itself. */
 const LV=A.levels;
 ok(LV>1&&A.levels===A.rule,'one threshold a level: '+A.levels+' levels, '+A.rule+' thresholds');
 ok(A.walk.every((w,i)=>w[0].lv===i&&w[1].lv===i+1),'each threshold is one level, crossed on its own day: '+JSON.stringify(A.walk.map(w=>[w[0].lv,w[1].lv])));
 ok(A.walk.slice(0,LV-1).every(w=>w[1].st==='active')&&A.walk[LV-1][1].st==='earned','earned at the last level and never before: '+JSON.stringify(A.walk.map(w=>w[1].st)));
 ok(A.bare.n>0&&A.bare.earned===0&&A.bare.active===0,'no award from coherence or time alone: at coherence 100 a year on, '+JSON.stringify(A.bare));
 ok(A.bareSettle===0,'and the save writes no level receipt for it');
 ok(A.pause.ok&&A.pause.st==='paused'&&A.pause.days===2&&A.pause.refuse==='paused','pause keeps every day and refuses a new one by name: '+JSON.stringify(A.pause));
 /* a level's receipt survives the days coming off and a fall in coherence */
 const U=await p.evaluate(()=>{
  const id='ch:st:CH', d0=pracDay(Date.now()), n=CHAL_RULES[CHAL_RULE][0];
  CURP.practice=CURP.practice||practiceBlank();
  CURP.practice.chal=[{id:id, did:Array.from({length:n},(_,i)=>d0-n+1+i)}];
  pSave();
  const kept0=chalLevelKept(CURP,id);
  CURP.practice.chal=[]; pSave();
  const kept1=chalLevelKept(CURP,id), rcpt=achHas(CURP,'lv:1:'+id);
  const hi=achHi(CURP);
  const low=(achievementsRead(CURP,{cq:Math.max(0,hi-30)}).find(t=>t.id===id)||{});
  return {kept0:kept0, kept1:kept1, rcpt:rcpt, low:{state:low.state, level:low.level}};});
 ok(U.kept0===1&&U.kept1===1&&U.rcpt,'a level reached survives the days coming off: '+JSON.stringify(U));
 ok(U.low.state==='active'&&U.low.level===1,'and a fall in coherence takes nothing back: '+JSON.stringify(U.low));
 await p.evaluate(()=>{delete CURP.achieve; CURP.practice.chal=[]; pSave();});

 /* ---------- B. the page ---------- */
 const nav=await p.evaluate(()=>{
  const T=(typeof TAB!=='undefined')?TAB:{};
  const d=(typeof TABDEF!=='undefined')?TABDEF.find(t=>t.k===T.ACHIEVE):null;
  const btn=document.querySelector('.tabgrp[data-sec="embody"] .tabtop[data-tabk="18"]');
  const host=document.getElementById(d?d.id:'ach');
  return {k:T.ACHIEVE, sec:d&&d.sec, nm:d&&d.nm, btn:!!btn, host:!!host,
   inOther:!!(host&&host.parentElement&&host.parentElement.closest('.iq'))};});
 ok(nav.k===18,'Achievements is integer 18, appended: '+nav.k);
 ok(nav.sec==='embody'&&nav.btn,'its door is in Embody, in the engine and the bar alike: '+JSON.stringify(nav));
 ok(nav.host&&!nav.inOther,'it has its own host, a sibling and never inside another surface\'s');
 const open=async()=>{await p.evaluate(()=>{if(typeof rdClose==='function')rdClose(); setTab(TAB.ACHIEVE);}); await p.waitForTimeout(900);};
 if(nav.k===18)await open();
 const pg=await p.evaluate(()=>{
  const h=document.getElementById('ach'); if(!h)return null;
  const r=h.getBoundingClientRect();
  const bands=[...h.querySelectorAll('[data-band]')].map(x=>x.getAttribute('data-band'));
  const ch=[...h.querySelectorAll('.ach-ic[data-kind="station"],.ach-ic[data-kind="saboteur"],.ach-ic[data-kind="fetter"]')];
  return {w:r.width, hgt:r.height, bands:bands, BANDS:BANDS.slice(), LV:CHAL_LEVELS,
   ch:ch.length, segs:ch.map(x=>x.querySelectorAll('.ach-seg').length),
   bans:h.querySelectorAll('.ach-ban').length, twice:h.querySelectorAll('.ach-ic[data-kind="station"]').length,
   states:[...new Set([...h.querySelectorAll('.ach-ic,.ach-ban')].map(x=>x.getAttribute('data-state')))]};});
 ok(pg&&pg.w>200&&pg.hgt>200,'the page draws into its host: '+JSON.stringify(pg&&{w:pg.w,h:pg.hgt}));
 ok(pg&&JSON.stringify(pg.bands.slice(0,7))===JSON.stringify(pg.BANDS.slice().reverse()),'grouped by the seven bands, Crown at the top as on the climb: '+JSON.stringify(pg&&pg.bands));
 ok(pg&&pg.ch>0&&pg.LV===LV&&pg.segs.every(n=>n===LV),'every challenge is drawn with one segment a level, '+LV+': '+(pg&&pg.ch)+' challenges');
 /* 25 December: a challenge with a picture is a banner and has no circle too */
 ok(pg&&pg.bans===14&&pg.twice===0,'the fourteen challenges are banners, none drawn twice: '+JSON.stringify(pg&&[pg.bans,pg.twice]));
 ok(pg&&pg.states.length&&pg.states.every(s=>['available','active','earned'].indexOf(s)>=0),'three states and no other: '+JSON.stringify(pg&&pg.states));
 /* THE RING CLOSES, 25 December: the arcs were cut for five levels and there
    are three, so two fifths of every challenge ring were missing */
 const arcs=await p.evaluate(()=>{const e=document.querySelector('#ach .ach-ic[data-kind="saboteur"]');
  return [...e.querySelectorAll('.ach-seg')].reduce((a,x)=>a+x.getTotalLength(),0)/(2*Math.PI*ACH_R);});
 ok(arcs>0.85&&arcs<=1,'the segments go all the way round: '+arcs.toFixed(2)+' of the circle');
 /* A DRAWING EACH, 25 December: thirty three saboteurs wore one triangle and
    two teachers one sun. A seal is its centre's own mark and is not asked */
 const same=await p.evaluate(()=>{const by={};
  document.querySelectorAll('#ach .ach-ic:not([data-kind="seal"]):not([data-kind="found"]):not([data-kind="whole"])').forEach(x=>{
   /* one with a drawn picture wears its window (ui/badgeart.js), named by the target it draws */
   const pic=x.querySelector('.ach-pic');
   const d=pic?'pic '+pic.getAttribute('data-badge'):[...x.querySelectorAll('.ach-gl path,.ach-gl circle')].map(e=>e.getAttribute('d')||'c'+e.getAttribute('r')).join(''); (by[d]=by[d]||[]).push(x.dataset.id);});
  return Object.entries(by).filter(([d,v])=>!d||v.length>1).map(([d,v])=>v.length+' '+v.slice(0,3).join(' '));});
 ok(!same.length,'every badge has a drawing of its own: '+JSON.stringify(same));
 /* walk CH to level two and Compassion to the last: the banners say so */
 await p.evaluate(()=>{const d0=pracDay(Date.now()), R=CHAL_RULES[CHAL_RULE];
  const run=n=>Array.from({length:n},(_,i)=>d0-n+1+i);
  CURP.practice.chal=[{id:'ch:st:CH', did:run(R[1])},{id:'ch:st:IL', did:run(R[R.length-1])}]; pSave();});
 if(nav.k===18)await open();
 const lit=await p.evaluate(()=>{
  const f=id=>{const e=document.querySelector('#ach .ach-ban[data-id="'+id+'"]'); return e?{state:e.getAttribute('data-state'), lv:BADGEART.one(id).lv}:null;};
  return {ch:f('ch:st:CH'), il:f('ch:st:IL')};});
 ok(lit.ch&&lit.ch.state==='active'&&lit.ch.lv===2,'a challenge at level two is active with two windows: '+JSON.stringify(lit.ch));
 ok(lit.il&&lit.il.state==='earned'&&lit.il.lv===LV,'one at the last level is earned with all '+LV+': '+JSON.stringify(lit.il));
 /* 9. no count against a total, on the page or in its hovers */
 const cnt=await p.evaluate(()=>{const h=document.getElementById('ach'); if(!h)return null;
  const txt=h.innerText+' '+[...h.querySelectorAll('[data-tip],[aria-label],[title]')].map(e=>(e.getAttribute('data-tip')||'')+' '+(e.getAttribute('aria-label')||'')+' '+(e.getAttribute('title')||'')).join(' ');
  return {of:(txt.match(/\b\d+\s*(?:of|out of|\/)\s*\d+\b/gi)||[]), pct:(txt.match(/\d\s*%/g)||[]),
   bar:h.querySelectorAll('progress,[role="progressbar"],meter').length};});
 ok(cnt&&!cnt.of.length&&!cnt.pct.length&&!cnt.bar,'no count against a total, no share and no bar on the page or its hovers: '+JSON.stringify(cnt));
 /* 7. a press opens the rail with one action */
 const press=async sel=>{const el=await p.$(sel); if(!el)return false; await el.click(); await p.waitForTimeout(800); return true;};
 ok(await press('#ach .ach-ic[data-id="ch:sab:judge"]'),'the Judge is on the page and can be pressed');
 const card=await p.evaluate(()=>{const r=document.getElementById('rdrill');
  const c=r&&r.querySelector('.ach-card');
  return {shown:!!(r&&r.style.display!=='none'&&r.offsetHeight>0), card:!!c, nm:c?(c.querySelector('.sh-h')||{}).textContent:'',
   acts:c?c.querySelectorAll('[data-acen],[data-acdo],[data-acgo]').length:-1, ev:!!(c&&c.querySelector('.ach-why'))};});
 ok(card.shown&&card.card&&/Judge/.test(card.nm),'the press opens the right rail on that challenge: '+JSON.stringify(card));
 ok(card.acts===1,'with exactly one action: '+card.acts);
 /* 8. one record from both pages: choose here, the Compass card agrees */
 const st=()=>p.evaluate(()=>({en:((CURP.achieve&&CURP.achieve.enrol)||[]).filter(x=>x.id==='ch:st:CH').map(x=>x.st),
  rows:((CURP.practice&&CURP.practice.chal)||[]).filter(x=>x.id==='ch:st:CH').length}));
 ok(await press('#ach .ach-ban[data-id="ch:st:CH"]'),'a station opens its card from this page');
 /* CHANGED 1 January, owner ruling: Accept challenge, then a day and a time, then Done today */
 ok(await press('#rdrill [data-clen="enrol"]'),'and offers Accept challenge, the Compass card\'s own press');
 ok(await press('#sheet-card [data-cta="sched"]'),'and asks for a day and a time');
 const s1=await st();
 ok(JSON.stringify(s1.en)==='["on"]','chosen here, one row on the record: '+JSON.stringify(s1));
 await p.evaluate(()=>{setTab(TAB.COMPASS);}); await p.waitForTimeout(1200);
 await p.evaluate(()=>{clPress('CH');}); await p.waitForTimeout(700);
 const cmp=await p.evaluate(()=>({take:!!document.querySelector('#rdrill [data-clen="enrol"]'), pause:!!document.querySelector('#rdrill [data-clen="pause"]')}));
 ok(!cmp.take&&cmp.pause,'the Compass card reads the same record: no second Take it on, and Pause offered: '+JSON.stringify(cmp));
 ok(await press('#rdrill [data-cta="did"]'),'a day marked from the Compass card');
 const s2=await st();
 ok(JSON.stringify(s2.en)==='["on"]'&&s2.rows===1,'still one taken-on row and one row of days: '+JSON.stringify(s2));
 /* 12. the door to Achievements from the Compass. RE-RULED 21 DECEMBER, Compass round 3 (a81761444): the comp draws
    the 21 stations and the Field's plate and no record, so the record and the Achievements button that stood in
    it (#rdrill .cone-rec #ldach) are gone from the Compass. The door is the bar's own Achievements button, which
    is on the Compass as on every page; this presses it from the Compass and lands on the page. */
 await p.evaluate(()=>{rdClose(); setTab(TAB.STORY); setTab(TAB.COMPASS);}); await p.waitForTimeout(1200);
 /* CHANGED 27 December: the bar shows one section's pages at a time, and Achievements stands under Embody, so the door
   is the section's word and then the page's, both pressed as a person does */
const door=await p.evaluate(async()=>{if(S.tab!==TAB.COMPASS)return false; const sec=document.querySelector('#secbar .secb[data-sec="embody"]'); if(!sec)return false; sec.click(); await new Promise(r=>setTimeout(r,500));
 const d=document.querySelector('.tabtop[data-tabk="'+TAB.ACHIEVE+'"]'); if(!d||!d.offsetParent)return false; d.click(); return S.tab===TAB.ACHIEVE;});
ok(door,'the bar carries a door to Achievements, pressed from the Compass');
 await p.waitForTimeout(800);
 /* 11. one recommended target pulses, and stops while a card is open */
 await p.evaluate(()=>{if(typeof rdClose==='function')rdClose();}); await p.waitForTimeout(500);
 const pl=await p.evaluate(()=>({n:document.querySelectorAll('#ach .ach-ic.pulse,#ach .ach-ban.pulse').length,
  match:document.querySelectorAll('#ach .ach-ic.match,#ach .ach-ban.match').length, sabs:(compute().sabs||[]).length}));
 ok(pl.sabs===0||pl.n===1,'one recommended target, never more: '+JSON.stringify(pl));
 ok(pl.sabs===0||pl.match>=1,'every match stays marked: '+JSON.stringify(pl));
 await press('#ach .ach-ic[data-id="ch:sab:judge"]');
 const pl2=await p.evaluate(()=>document.querySelectorAll('#ach .ach-ic.pulse,#ach .ach-ban.pulse').length);
 ok(pl2===0,'and the pulse stops while a card is open: '+pl2);
 /* 10. the last station comes back after a reload */
 await p.reload(); await booted(p);
 await p.evaluate(()=>{loadP(0); setTab(TAB.ACHIEVE);}); await p.waitForTimeout(1200);
 const back=await p.evaluate(()=>{const c=document.querySelector('#rdrill .ach-card'); return c?(c.querySelector('.sh-h')||{}).textContent:'';});
 ok(/Judge/.test(back),'the last one looked at opens again after a reload: '+JSON.stringify(back));
 const gone=await p.evaluate(()=>{try{rdClose(); STORE.set(ACH_LAST_KEY+CURP.id,'ch:st:NOPE'); setTab(TAB.STORY); setTab(TAB.ACHIEVE);}catch(e){return 'threw '+e.message;}
  return {card:!!document.querySelector('#rdrill .ach-card, #rdrill .cl-card'), drawn:document.querySelectorAll('#ach .ach-ic').length};});
 ok(gone&&gone.card===false&&gone.drawn>0,'a stored one that names nothing opens nothing, and the page still draws: '+JSON.stringify(gone));
 /* 13. the avatar walks */
 /* CHANGED 24 December, owner ruling: new Compass (the road board). "You" stands on the road by the person's own
    reading and walks when that reading really changes, so the walk is made by moving every law to nine; a marker
    walking from station to station on a seal went with the pyramid. */
 const mv=await p.evaluate(async()=>{setTab(TAB.COMPASS); await new Promise(r=>setTimeout(r,900));
  const was=CURP.laws[SINAMES[0]], a0=CBOARD.state().walking, cq0=CBOARD.state().cq;
  SINAMES.forEach(l=>{S.law[l]=9;CURP.laws[l]=9;}); pSave(); render(); clRender(); await new Promise(r=>setTimeout(r,500));
  const s=CBOARD.state(); const o={before:a0, walking:s.walking, cq0:cq0, cq:s.cq};
  SINAMES.forEach(l=>{S.law[l]=was;CURP.laws[l]=was;}); pSave(); return o;});
 ok(!mv.before&&mv.walking&&mv.cq!==mv.cq0,'"You" walks on the road when the person\'s reading changes, '+JSON.stringify(mv));
 const rm=await b.newContext({viewport:{width:1600,height:1000}, reducedMotion:'reduce'});
 const q=await rm.newPage(); await q.addInitScript(SEED); await q.goto('file://'+FILE+'?dev=1'); await booted(q);
 /* CHANGED 24 December, owner ruling: new Compass (...) reduced motion draws one still board and "You" does not walk */
 const mv2=await q.evaluate(async()=>{loadP(0); setTab(TAB.COMPASS); await new Promise(r=>setTimeout(r,900));
  SINAMES.forEach(l=>{S.law[l]=9;CURP.laws[l]=9;}); render(); clRender(); await new Promise(r=>setTimeout(r,200));
  const s=CBOARD.state(); return {there:s.mounted, still:s.still, running:s.running, walking:s.walking};});
 ok(mv2.there&&mv2.still&&!mv2.running&&!mv2.walking,'with reduced motion it stands at the new one without walking: '+JSON.stringify(mv2));
 await rm.close();
 /* 15. arriving draws the page once: the redraw that ends setTab leaves it to achEnter, 26 December */
 const once=await p.evaluate(()=>{rdClose(); setTab(TAB.STORY); STORE.set(ACH_LAST_KEY+CURP.id,'');
  let n=0; const o=window.achRender; window.achRender=function(){n++; return o.apply(this,arguments);};
  setTab(TAB.ACHIEVE); const arrive=n; n=0; render(); window.achRender=o; return [arrive,n];});
 ok(once[0]===1&&once[1]===1,'opening the page draws it once, and a redraw on the page still draws it: '+JSON.stringify(once));
 /* EARNED FIRST, 26 December, and one draw with a badge remembered too */
 const first=await p.evaluate(()=>{setTab(TAB.ACHIEVE);
  CURP.achieve={v:1,marks:[{k:'mark:first',at:new Date().toISOString(),v:1,ev:['state:first']}]}; achRender();
  const h=[...document.querySelectorAll('#ach [data-band], #ach [data-grp]')];
  setTab(TAB.STORY); achLastSet('mark:first');
  let n=0; const o=window.achRender; window.achRender=function(){n++; return o.apply(this,arguments);};
  setTab(TAB.ACHIEVE); window.achRender=o;
  return {grp:h[0]&&h[0].getAttribute('data-grp'), in:!!(h[0]&&h[0].querySelector('[data-id="mark:first"]')), twice:document.querySelectorAll('#ach [data-id="mark:first"]').length, draws:n, sel:ACH.sel};});
 ok(first.grp==='earned'&&first.in&&first.twice===1,'what they earned stands first, and once: '+JSON.stringify(first));
 ok(first.draws===1&&first.sel==='mark:first','with a badge remembered the page is still drawn once, with it open: '+JSON.stringify(first));
 /* THE ADDRESS LADDER, THE SIDE QUEST MARK AND THE SEAL'S PARTS, 26 December */
 const more=await p.evaluate(()=>{const q=JSON.parse(JSON.stringify(CURP)); delete q.achieve;
  q.meter=Object.assign({},q.meter,{unique:W.slice(0,108).map(n=>n.i+':x')});
  const got=ns=>{q.meter.unique=W.slice(0,ns).map(n=>n.i+':x'); const k=achMarkLive(q,Date.now()).map(m=>m.k); return ['released','five','ten','quarter','fifty','hundred'].filter(x=>k.includes(x)).length;};
  const rungs=[got(1),got(5),got(10),got(25),got(50),got(100)];
  const cf=CHILD[0].nm, fet=achFetterReleased(q,cf)-W.slice(0,100).filter(n=>n.cf===cf).length, side=achMarkLive(q,Date.now()).some(m=>m.k==='sidequest');
  const pts=JSON.stringify(progressEvents(q,Date.now())); const due=achMarkSource(q,Date.now(),{}).map(x=>x.k); achApply(q,{marks:achMarkSource(q,Date.now(),{})});
  const k=Object.keys(compassLawsOf?{CH:1}:{})[0];
  setTab(TAB.ACHIEVE); CURP.achieve=achBlank(); const t=achRows().filter(x=>x.kind==='seal'&&x.id!=='seal:all')[0], sid=xwOf(t.id).gate.of[0].slice(6);
  CURP.achieve=achSealMark(CURP,sid,'rel').achieve; achRender();
  const el=document.querySelector('#ach .ach-ic[data-id="'+t.id+'"]'), dots=[...el.querySelectorAll('.ach-3 i')].map(i=>i.getAttribute('data-p')), tip=el.getAttribute('data-tip');
  const pics=['five','quarter','hundred','sidequest'].filter(x=>BADGEART.has('mark:'+x)).length;
  return {rungs, fet, side, due:due.filter(x=>/five|quarter|hundred/.test(x)).length, same:pts===JSON.stringify(progressEvents(q,Date.now())), dots, tip, pics};});
 ok(JSON.stringify(more.rungs)==='[1,2,3,4,5,6]','addresses released climb 1, 5, 10, 25, 50, 100: '+JSON.stringify(more.rungs));
 ok(more.fet===0&&more.due===3&&more.same,'a fetter counts its released addresses, and the new marks add no points: '+JSON.stringify([more.fet,more.due,more.same]));
 ok(more.side===false&&more.pics===4,'no side quest, no side quest mark, and each new mark has its picture: '+JSON.stringify([more.side,more.pics]));
 ok(more.dots.length===3&&more.dots[0]!=='none'&&more.dots[1]==='none'&&/Release (partly )?done, Ritual not done/.test(more.tip),'a seal under way shows its three parts: '+JSON.stringify([more.dots,more.tip]));
 /* 14. the phone */
 await p.setViewportSize({width:390,height:844});
 await p.evaluate(()=>{if(typeof rdClose==='function')rdClose(); setTab(TAB.STORY); setTab(TAB.ACHIEVE);}); await p.waitForTimeout(1000);
 const ph=await p.evaluate(()=>{const h=document.getElementById('ach');
  const ics=[...document.querySelectorAll('#ach .ach-ic,#ach .ach-ban')].filter(e=>e.offsetWidth>0);
  return {sw:document.documentElement.scrollWidth, iw:innerWidth, n:ics.length,
   small:ics.filter(e=>{const r=e.getBoundingClientRect(); return r.width<44||r.height<44;}).length,
   out:ics.filter(e=>{const r=e.getBoundingClientRect(); return r.right>innerWidth+1||r.left<-1;}).length};});
 ok(ph.n>0&&ph.sw<=ph.iw,'at 390 the page has no sideways scroll: '+JSON.stringify(ph));
 ok(ph.n>0&&ph.small===0&&ph.out===0,'and every icon is a 44px target inside the screen: '+JSON.stringify(ph));
 ok(!errs.length,'no page errors: '+JSON.stringify(errs));
 await b.close();
 console.log('\n===== '+P+' passed, '+F+' failed =====');
 process.exit(F?1:0);
})();
