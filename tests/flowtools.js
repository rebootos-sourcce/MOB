/* ============================================================
   FLOW, THE THREE COLUMN PAGE, GATED. node tests/flowtools.js, and called from
   tests/functional.js so a full run holds it through the same code.

   The owner, round QF, 2 October, his words: "And if you'll notice, we're
   re-merging the knowledge base and the accountability tracker. Left menu will
   be for inputting new. Right side of the menu is for the accountability
   tracker. Center piece is for the ritual."

   That reverses round PO, which split Accountability out into a tool set with
   a door of its own and took the left column off Flow. This file moved with
   it: the checks are the same questions asked of the new shape, and the groups
   that asked whether Accountability had its own button and its own host are
   gone, because the answer is now meant to be no.

   The rules are DESIGN-flow-tools.md, FT1 to FT15, linked from the practice
   TDD. Every check below opens its message with the rule it holds, so the rule
   and its gate can be found from either end, and the last group fails the run
   if the two lists disagree: a rule with no check, or a check for a rule
   nobody wrote down, is the defect this file exists to stop.

   NOTHING IS TYPED THAT THE PAGE CAN SAY. The Flow tab is read off TABDEF by
   its .k, the fold of Accountability off TABFOLD, the practices off PRACTICE,
   the miss threshold off the engine's own PR_MISS_AT, and the expected count
   of missed days is worked out in this file from the days and the entries and
   not by asking the page's own function, because a gate that asks the code for
   the answer it is checking passes on any bug.

   Run it against the build from before this round and the column groups fail,
   which is how it was shown to bite.

   ROUND 9, 19 December, ruling 278: the approved frame (ui/rit9.js) redraws
   every column, so each group below asks its rule of the new page, and the
   rules file's section 0 says what each rule now holds. A group whose
   subject left the page holds what took its place, check for check: the
   count read on main before this round, 247, is the count after it.
   ============================================================ */
const fs=require('fs');
const path=require('path');

/* the three columns, by the id of the thing each one is meant to hold, so a
   check names the job and not a position: a column is identified by what is
   in it, the same rule that says a tab is looked up by .k and never by where
   it sits. */
const COLS=[['input','lcol','flownew'],['ritual','stage','rit'],['tracker','rcol','flowrail']];

async function flowGate(browser,FILE,ok,booted){
 /* EVERY PAGE THIS FILE OPENS RUNS ON ONE FIXED DATE, and no check here reads
    the real clock. FT30 passed on Thursday 8 October 2026 and failed on Friday
    9 October with the source unchanged: the round QX seed sets a ritual for
    Tuesday, Thursday and Saturday, and the check asked the real clock what day
    it was, so the gate answered for the weekday it was run on and not for the
    product. Monday 23 February 2026 at local noon: a Monday so the week loop
    in the QX group walks Monday to Sunday in order, and since SV24 put
    Sunday first its last day opens the next week, in a 28 day month so that
    week runs across a month end into 1 March, and noon so a run of a few
    minutes never crosses midnight. install and not setFixedTime, so the clock
    still runs from there: the release's settle count (ui/release.js) is two
    reads of Date.now, and on a clock that never moves it would never settle. */
 const AT=new Date(2026,1,23,12);
 const newPage=async o=>{const pg=await browser.newPage(o); await pg.clock.install({time:AT}); return pg;};
 /* ---- FT1, FT2, FT3, FT4, FT5, FT6, FT12, FT13, FT14: the page, both widths ---- */
 for(const [W,H] of [[1600,1000],[390,844]]){
  const phone=W<600, tag='@'+W+' ';
  const pg=await newPage({viewport:{width:W,height:H},hasTouch:phone,isMobile:phone});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  /* a group that throws is a failure with a name, not a crash that hides the
     groups after it. This is what lets the gate be run against a build from
     before the round and report which rules it breaks. */
  try{
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(500);
  const wait=ms=>pg.waitForTimeout(ms||260);

  const nav=await pg.evaluate(()=>{
   const flow=TABDEF.filter(t=>t.sec==='flow').map(t=>t.k);
   const btns=[...document.querySelectorAll('.tabgrp[data-sec="flow"] .tabtop')].map(b=>+b.getAttribute('data-tabk'));
   return {flow, btns, ritual:TAB.RITUAL, acct:TAB.ACCOUNT,
    ints:Object.values(TAB).length===new Set(Object.values(TAB)).size,
    folded:TABFOLD[TAB.ACCOUNT], real:TABREAL(TAB.ACCOUNT), sec:SECOF(TAB.ACCOUNT),
    nameR:TABOF(TAB.RITUAL).nm};});
  ok(JSON.stringify(nav.flow)===JSON.stringify([nav.ritual])&&JSON.stringify(nav.btns)===JSON.stringify(nav.flow)
    &&nav.nameR==='Ritual',
   'FT1: '+tag+'Flow is one page, Ritual, with one door, in the engine and the markup alike, '+JSON.stringify(nav));
  ok(nav.acct===14&&nav.ints&&nav.folded===nav.ritual&&nav.real===nav.ritual&&nav.sec==='flow',
   'FT1: '+tag+'Accountability keeps integer 14 and is folded onto Ritual, never renumbered and never lost, '+JSON.stringify(nav));

  /* A PERSON WITH SOMETHING ALREADY RUNNING, and the builder shut, because
     that is the state the stack order is written for. With nothing active the
     input column comes first on a phone by design (ritnone, round QN; FT24
     checks that state), so measuring the order there would be measuring the
     exception. */
  await pg.evaluate(()=>{
   loadP(0); CURP.rituals=[]; ritPlanPut([]); setTab(TAB.RITUAL);
   ritStartPlan({steps:[PRACTICE.filter(p=>!p.tc)[0].k],band:'',track:'',days:7,when:'',where:''},'Started.');
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; ritRender();});
  await wait(600);
  const o=await pg.evaluate(cols=>{
   const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();
    return getComputedStyle(e).display!=='none'&&r.width>0&&r.height>0;};
   const box=e=>{const r=e.getBoundingClientRect();return {l:Math.round(r.left),r:Math.round(r.right),
    t:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height)};};
   const got={};
   cols.forEach(([job,colId,holdId])=>{
    const col=colId==='stage'?document.querySelector('.stage'):document.getElementById(colId);
    const hold=document.getElementById(holdId);
    got[job]={col:vis(col)&&box(col), hold:vis(hold)&&box(hold)};});
   const lp=document.getElementById('lpanel'), rp=document.getElementById('rpanel');
   const kids=p=>[...p.children].filter(c=>vis(c)&&!c.classList.contains('rfold')&&!c.classList.contains('lfold'))
    .map(c=>c.id||c.className);
   return {got, lkids:kids(lp), rkids:kids(rp),
    lsec:[...document.querySelectorAll('.lsec')].filter(vis).map(e=>e.getAttribute('data-sec')),
    rel:vis(document.getElementById('bRel')), vw:innerWidth,
    sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth,
    /* ROUND 9, 19 December, ruling 278: the comp names two of the three
       columns and leaves the left rail its rows. The old heads (#flownewhd,
       #flowhd) are emptied and hidden on this tab (rit9Render), the right
       card is titled Accountability and the centre opens on Challenges */
    lhd:(document.getElementById('flownewhd')||{}).textContent||'',
    rhd:(document.querySelector('#flowside .r9-rtt')||{}).textContent||'',
    chd:(document.querySelector('#rit .r9-legd')||{}).textContent||''};},COLS);
  ok(COLS.every(([job])=>o.got[job].col&&o.got[job].hold),
   'FT2: '+tag+'all three columns are drawn and each holds the thing it is for, '+JSON.stringify(o.got));
  /* side by side above the breakpoint, stacked below it, and never on top of
     each other: measured off the boxes and not read out of the stylesheet */
  const g=o.got;
  const across=g.input.col.r<=g.ritual.col.l+1&&g.ritual.col.r<=g.tracker.col.l+1;
  const down=[g.ritual.col,g.tracker.col,g.input.col].every((b,i,a)=>i===0||a[i-1].t+a[i-1].h<=b.t+1);
  ok(W>1180?across:down,
   'FT2: '+tag+(W>1180?'the three columns sit side by side, input, ritual, tracker'
    :'stacked, the order is the ritual, then the tracker, then inputting new')+', '+JSON.stringify(g));
  /* 29 November, the info rail on every page, his words "regardless of the
     section of the app", put the Insight section above this page's tracker.
     ROUND 9, 19 December, ruling 278, intended change: the comp's right rail
     is one card, Accountability, so the Insight section is not drawn on
     Ritual (rit9Css). That disagrees with the 29 November words, and is
     asked in docs/design/BUILD_STATUS.md row 12 rather than decided twice. */
  ok(o.lkids.length===1&&o.lkids[0]==='flownew'&&o.rkids.length===1&&o.rkids[0]==='flowrail'&&o.lsec.length===0&&!o.rel,
   'FT3: '+tag+'the left rail holds its one panel and the right its one card, Accountability, and nothing else, '+JSON.stringify({l:o.lkids,r:o.rkids,lsec:o.lsec}));
  /* the heads are names alone, round RB and 4 November, and round 9 names
     the two the comp names: Accountability on the right card, Challenges
     over the centre's tiles. The left rail is rows under CQ with no head */
  ok(o.lhd.trim()===''&&o.rhd.trim()==='Accountability'&&o.chd.trim()==='Challenges',
   'FT14: '+tag+'each column is named by its job alone, the right card Accountability and the centre Challenges, '+JSON.stringify([o.lhd,o.rhd,o.chd]));
  ok(COLS.every(([job])=>g[job].col.l>=0&&g[job].col.r<=o.vw+1)&&o.sw<=o.cw,
   'FT12: '+tag+'every column sits inside the screen and the page does not scroll sideways, '+JSON.stringify({vw:o.vw,sw:o.sw,cw:o.cw}));

  /* FT17, THE CENTRE, ROUND 9. The comp's centre is the room with two parts
     over it: the three challenge tiles under their legend, then the week
     with its date and arrows over its grid. The Goal tile, Today and Keep or
     delete of 21 November are not on it (ruling 278), and Avatar never was.
     Measured off the boxes, in the order the page draws them. */
  const six=await pg.evaluate(()=>{
   const w=document.querySelector('#rit .r9-in'), wr=w?w.getBoundingClientRect():null;
   const parts=w?[...w.children].map(e=>{const r=e.getBoundingClientRect();
    return {c:e.classList[0], l:Math.round(r.left), r:Math.round(r.right), t:Math.round(r.top), b:Math.round(r.bottom)};}):[];
   return {parts, tiles:document.querySelectorAll('#rit .r9-tiles>.r9-tile').length,
    room:!!document.querySelector('#rit .r9-cc>canvas.r9-room'),
    av:!!document.querySelector('#rit .rv-c-av,#rit .rv-tgoal,#rit .rv-six'), w:wr&&{l:Math.round(wr.left),r:Math.round(wr.right)}};});
  const S6=six, names=S6.parts.map(c=>c.c);
  ok(!S6.av&&S6.room&&S6.tiles===3&&JSON.stringify(names.slice(0,4))===JSON.stringify(['r9-leg','r9-tiles','r9-wh','r9-grid']),
   'FT17: '+tag+'the centre is the room under the three challenge tiles, then the week\'s head over its grid, and no goal, Today or Avatar on it, '+JSON.stringify([names,S6.tiles,S6.room]));
  const P6=Object.fromEntries(S6.parts.map(x=>[x.c,x]));
  ok(!!P6['r9-tiles']&&!!P6['r9-grid']&&Math.abs(P6['r9-tiles'].l-P6['r9-grid'].l)<=2&&Math.abs(P6['r9-tiles'].r-P6['r9-grid'].r)<=2
    &&P6['r9-tiles'].b<=P6['r9-wh'].t+1&&P6['r9-wh'].b<=P6['r9-grid'].t+1,
   'FT17: '+tag+'the tiles and the week share one width and stack, none side by side, '+JSON.stringify(S6));

  /* off Flow the columns are the product's own again */
  await pg.evaluate(()=>setTab(TAB.FIELD)); await wait(400);
  const off=await pg.evaluate(()=>{
   const d=id=>{const e=document.getElementById(id); return e?getComputedStyle(e).display:'missing';};
   const h=id=>{const e=document.getElementById(id); return e?e.innerHTML.length:-1;};
   return {lrail:d('flownew'), rrail:d('flowrail'), rit:d('rit'),
    reading:getComputedStyle(document.querySelector('.lsec[data-sec="you"]')).display,
    left:h('flowleft'), side:h('flowside')};});
  ok(off.lrail==='none'&&off.rrail==='none'&&off.rit==='none'&&off.reading!=='none'&&off.left===0&&off.side===0,
   'FT3: '+tag+'off Flow both menus are shut and empty and the rails have their sections back, '+JSON.stringify(off));

  /* ---- FT4 and FT5: inputting new is the left column, and only there ----
     ROUND 9, 19 December, ruling 278, intended change: the always open
     builder of round SW is the New ritual pop-up. Inputting new is still the
     left column's, as one black press under CQ, and nothing of the builder
     is on the page until it is pressed. */
  await pg.evaluate(()=>{loadP(0); CURP.rituals=[]; ritPlanPut([]); RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null;
   setTab(TAB.RITUAL); ritRender();}); await wait(500);
  const nr=await pg.evaluate(()=>{
   const lc=document.getElementById('lcol'), rc=document.getElementById('rcol'), rit=document.getElementById('rit');
   const n=(root)=>root.querySelectorAll('[data-act="r9-new"]').length;
   return {inLeft:n(lc), inRight:n(rc), inStage:n(rit), id:!!lc.querySelector('#ritnew[aria-haspopup="dialog"]'),
    fields:document.querySelectorAll('#ritname,#ritat,#rittm,#ritwhere,#rit9pop').length,
    /* round QX and SV16 kept their figures in the centre's own cards; round
       9 adds the Accountability parts, which must never be drawn twice */
    acc:[...rit.querySelectorAll('.rv-rec,.rv-today,.rv-marks,.rv-cal,.rv-key,.rv-hero,.rv-figs,.r9-ac,.r9-bxs,.r9-kept,.r9-sum')].length,
    stage:[...rit.querySelectorAll('.rv-h,.r9-leg')].map(x=>x.textContent)};});
  ok(nr.inLeft===1&&nr.inRight===0&&nr.inStage===0&&nr.id&&nr.fields===0,
   'FT4: '+tag+'New ritual is one press in the left column and nowhere else, and none of its fields is on the page until it is pressed, '+JSON.stringify(nr));
  ok(nr.acc===0,'FT5: '+tag+'the Ritual stage holds no streak, boxes, summary or record, '+nr.acc+' found, '+nr.stage.join(', '));

  /* with one ritual active, New ritual opens one dialog holding everything
     the builder held: the name from the library, the kind as chips, the
     seven days, a time, how long and where, Cancel and the black Add to my
     week. Focus goes into it, Escape shuts it, and focus comes back. */
  const closed=await pg.evaluate(async()=>{
   const k=PRACTICE.filter(p=>!p.tc)[0].k;
   ritStartPlan({steps:[k],band:'',track:'',days:7,when:'',where:''},'Started.');
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT9.pick=null; ritRender();
   await new Promise(r=>setTimeout(r,200));
   document.getElementById('ritnew').click(); await new Promise(r=>setTimeout(r,200));
   const P=document.getElementById('rit9pop'), dlg=P&&P.querySelector('[role="dialog"]');
   if(!dlg)return {none:true};
   const rest={modal:dlg.getAttribute('aria-modal'), name:!!P.querySelector('#ritname[list="ritlib"]'),
    chips:P.querySelectorAll('[data-act="r9-pk"]').length, want:RIT_KINDS.filter(K=>K.k!=='msr').length,
    days:P.querySelectorAll('[data-act="r9-pd"]').length, at:!!P.querySelector('#ritat[type="time"]'), tm:!!P.querySelector('#rittm'),
    where:!!P.querySelector('#ritwhere'), cancel:(P.querySelector('.r9-ghost[data-act="r9-shut"]')||{}).textContent||'',
    add:((P.querySelector('[data-act="r9-add"]')||{}).textContent||'').trim(), focus:(document.activeElement||{}).id};
   /* the seven day row fits its own scroll width, and the card the screen */
   const card=dlg.getBoundingClientRect(), row=P.querySelector('.r9-days'), rr=row.getBoundingClientRect();
   const fits=row.scrollWidth<=row.clientWidth&&rr.left>=card.left-0.5&&rr.right<=card.right+0.5&&card.left>=0&&card.right<=innerWidth+0.5&&card.bottom<=innerHeight+0.5;
   document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); await new Promise(r=>setTimeout(r,150));
   return {rest, fits, card:{l:Math.round(card.left),r:Math.round(card.right),b:Math.round(card.bottom)},
    shut:!document.getElementById('rit9pop'), back:(document.activeElement||{}).id,
    listed:document.querySelectorAll('#rit .r9-grid .r9-bk').length};});
  ok(!closed.none&&closed.rest.modal==='true'&&closed.rest.name&&closed.rest.chips===closed.rest.want&&closed.rest.days===7
    &&closed.rest.at&&closed.rest.tm&&closed.rest.where&&closed.rest.cancel==='Cancel'&&closed.rest.add==='Add to my week'
    &&closed.rest.focus==='ritname'&&closed.shut&&closed.back==='ritnew',
   'FT4: '+tag+'New ritual opens one dialog with the name, the kinds, seven days, time, how long and where, Cancel and Add to my week, and Escape shuts it back to its press, '+JSON.stringify(closed));
  ok(closed.fits,'FT12: '+tag+'the pop-up\'s seven day row fits inside it, and the pop-up inside the screen, '+JSON.stringify(closed));
  /* the active ritual is on the stage as its blocks on the week */
  ok(closed.listed>=1,'FT4: '+tag+'the active ritual stays on the stage, as blocks on the week, '+closed.listed);
  await pg.evaluate(()=>{ritWrite(function(){CURP.rituals=[];return [];},null);});

  /* ---- FT6: the tracker is the right column, and it renders ---- */
  await pg.evaluate(()=>{loadP(0); setTab(TAB.ACCOUNT);}); await wait(500);
  const open=await pg.evaluate(()=>{
   const s=document.getElementById('flowside'), r=s?s.getBoundingClientRect():{width:0,height:0};
   return {landed:S.tab===TAB.RITUAL, cls:document.body.classList.contains('tab-ritual'),
    noDoor:!document.querySelector('.tabgrp[data-sec="flow"] .tabtop[data-tabk="14"]'),
    noHost:!document.getElementById('acct'),
    shown:!!s&&getComputedStyle(s).display!=='none'&&r.width>0&&r.height>0,
    text:s?s.innerText.length:0,
    rit:getComputedStyle(document.getElementById('rit')).display,
    /* ROUND 9: the card's title, its two figures by their labels, and the
       legends under them, read off the card as drawn */
    heads:[...document.querySelectorAll('#flowside .r9-rtt,#flowside .r9-acl,#flowside .r9-leg')].map(x=>x.textContent),
    seaq:!!document.querySelector('#flowside .r9-rt>.sum-hello'),
    kept:!!document.querySelector('#flowside .r9-kept'), word:document.getElementById('flowside').innerText};});
  ok(open.landed&&open.cls&&open.noDoor&&open.noHost&&open.shown&&open.text>60&&open.rit!=='none',
   'FT6: '+tag+'the folded integer lands on the Ritual page, with no door and no host of its own, '+JSON.stringify(open));
  /* ROUND 9, 19 December, ruling 278, intended change: the right column is
     one card, Accountability, with SeaQ in its title row, the two figures,
     Last 30 days, the summary of what is picked and Kept today. History,
     Avatar and Success over time are not on it, nor anything SV19 cut. */
  ok(JSON.stringify(open.heads)===JSON.stringify(['Accountability','Streak','Missed','Last 30 days'])&&open.seaq
    &&!/\b(History|Avatar|Success over time|Marks|Thirty day loop|Record)\b/.test(open.word),
   'FT6: '+tag+'at rest the right column is Accountability with SeaQ, Streak and Missed, then Last 30 days, and nothing the old rail carried, '+JSON.stringify(open.heads));
  /* LAST 30 DAYS, the comp's rows of ten: thirty boxes ending today, each
     one a day with its meaning on the press, today ringed */
  const bx=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#flowside .r9-bxs>.r9-bx')];
   const tops=[...new Set(b.map(e=>Math.round(e.getBoundingClientRect().top)))];
   return {n:b.length, rows:tops.length, per:tops.map(t=>b.filter(e=>Math.round(e.getBoundingClientRect().top)===t).length),
    tips:b.every(e=>(e.getAttribute('data-tip')||'').length>10&&e.getAttribute('tabindex')==='0'),
    now:b.length?b[b.length-1].classList.contains('r9-bxnow'):false, nows:b.filter(e=>e.classList.contains('r9-bxnow')).length};});
  ok(bx.n===30&&bx.rows===3&&bx.per.every(n=>n===10)&&bx.tips&&bx.now&&bx.nows===1,
   'FT6: '+tag+'Last 30 days is thirty boxes in three rows of ten, the last one today and ringed, each saying its day on the press, '+JSON.stringify(bx));
  /* FT36, SV19, "Move the streak to the upper right hand side": round 9
     keeps Streak and Missed as the first thing in the card under its title,
     two figures side by side, each a mark with its word under it and its
     meaning on the press, the comp's two white cards */
  const sk=await pg.evaluate(()=>{const t=document.querySelector('#flowside .r9-rt'), row=document.querySelector('#flowside .r9-acs');
   const tb=t?t.getBoundingClientRect():null;
   return {first:!!row&&!!tb&&row.getBoundingClientRect().top>=tb.bottom-1,
    chips:row?[...row.children].map(c=>({t:c.getAttribute('data-tip-t'), tip:(c.getAttribute('data-tip')||'').length, svg:!!c.querySelector('svg'),
     lab:(c.querySelector('.r9-acl')||{}).textContent, focus:c.getAttribute('tabindex')==='0',
     h:Math.round(c.getBoundingClientRect().height), top:Math.round(c.getBoundingClientRect().top)})):[]};});
  ok(sk.first&&JSON.stringify(sk.chips.map(c=>c.t))===JSON.stringify(['Streak','Missed'])
    &&sk.chips.every(c=>c.svg&&c.tip>20&&c.lab===c.t&&c.focus&&c.h>=48)&&new Set(sk.chips.map(c=>c.top)).size===1,
   'FT36: '+tag+'Streak and Missed lead the card under its title, side by side, 48 tall or more, each a mark and its word with its meaning on the press, '+JSON.stringify(sk));
  }catch(e){ok(false,'FT6: '+tag+'the columns group threw, '+String(e.message).split('\n')[0]);}
  await pg.close();
  ok(err.length===0,tag+'no page errors across the Flow page, '+err.join(' | '));
 }

 /* ---- FT8, FT7, FT9, FT13, FT14: empty states, the reads, the writes ---- */
 {
  const pg=await newPage({viewport:{width:1600,height:1000}});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(500);
  const wait=ms=>pg.waitForTimeout(ms||260);
  try{

  /* FT8, a person with nothing active and nothing on the record. ROUND 9:
     the week says what is empty and names the one press, New ritual, which
     is in the left column and nowhere else; the summary says the same; the
     figures are the house dash for a zero (round J13, COPY.md, the rule
     acctStreakHtml kept), and Kept today is not drawn with nothing to keep */
  await pg.evaluate(()=>{loadP(0); CURP.rituals=[]; ritPlanPut([]); RIT9.pick=null; setTab(TAB.RITUAL);}); await wait(500);
  const e0=await pg.evaluate(()=>({
   due:(document.querySelector('#rit .r9-empty')||{}).textContent||'',
   sum:(document.querySelector('#flowside .r9-sume')||{}).textContent||'',
   miss:document.querySelectorAll('.rv-miss,.rv-done').length,
   add:document.querySelectorAll('#flowside [data-act="r9-new"],#rit [data-act="r9-new"]').length,
   built:!!document.querySelector('#lcol #ritnew'),
   kept:!!document.querySelector('#flowside .r9-kept'),
   streak:(document.querySelector('#flowside .r9-ac-streak b')||{}).textContent,
   missD:(document.querySelector('#flowside .r9-ac-miss b')||{}).textContent,
   made:document.querySelectorAll('#flowside #ritname,#flowside [data-act="r9-add"]').length}));
  ok(e0.due==='Nothing on this week. Press New ritual to add one.'&&/Press New ritual/.test(e0.sum)&&e0.miss===0&&e0.add===0&&e0.built
    &&!e0.kept&&e0.streak==='\u2013'&&e0.missD==='\u2013'&&e0.made===0,
   'FT8: with nothing active the week and the summary say so and name New ritual, the tracker offers no second press and no Kept today, and a zero is the house dash (round J13, COPY.md), not a bare 0, '+JSON.stringify(e0));
  ok(await pg.evaluate(()=>S.tab===TAB.RITUAL&&!!document.querySelector('#lcol #ritnew')&&!document.getElementById('rit9pop')),
   'FT8: New ritual is on the page with no press and nothing opened, because there is nowhere to go');

  /* the seed: three plans and a record of known days. The expected counts are
     worked out below from the days alone. */
  const seed=await pg.evaluate(()=>{
   loadP(0); CURP.rituals=[];
   const DAY=86400000, off=new Date().getTimezoneOffset()*60000;
   const today=Math.floor((Date.now()-off)/DAY);
   const iso=d=>new Date(d*DAY+off+12*3600000).toISOString();
   const ks=PRACTICE.filter(p=>!p.tc).map(p=>p.k);
   const wd=d=>(new Date(d*DAY).getUTCDay()+6)%7;
   const A={id:'ra',steps:[ks[0]],when:'',where:'',days:0,from:iso(today-9),stop:null,band:'',track:'',rel:null,tc:null,tags:[],on:null,tm:null};
   const B={id:'rb',steps:[ks[1]],when:'',where:'',days:0,from:iso(today-2),stop:null,band:'',track:'',rel:null,tc:null,tags:[],on:null,tm:null};
   const C={id:'rc',steps:[ks[2]],when:'',where:'',days:0,from:iso(today-20),stop:null,band:'',track:'',rel:null,tc:null,tags:[],on:[(wd(today)+1)%7],tm:null};
   const done=[[ks[0],today-8],[ks[0],today-7],[ks[0],today-3],[ks[0],today-1],[ks[1],today-2],[ks[1],today-1]];
   done.forEach(([k,d])=>CURP.rituals.push({t:iso(d),steps:[k],min:1,when:'',where:'',done:iso(d)}));
   const ok1=ritPlanPut([A,B,C])&&pSave();
   setTab(TAB.RITUAL);
   /* the expectation, from first principles */
   const missed=p=>{let n=0; for(let d=today-14;d<today;d++){
     const start=Math.floor((new Date(p.from).getTime()-off)/DAY);
     if(d<start)continue; if(p.on&&p.on.indexOf(wd(d))<0)continue;
     const k=p.steps[0];
     const did=done.some(x=>x[0]===k&&x[1]===d); if(!did)n++;} return n;};
   return {ok1, want:{ra:missed(A),rb:missed(B),rc:missed(C)}, names:{ra:ritName(A.steps),rb:ritName(B.steps),rc:ritName(C.steps)},
    keptDays:new Set(done.map(x=>x[1])).size, today,
    /* SV19: the strip's Missed is the dashed cubes, a day in the thirty that
       a plan covered and on which nothing at all was marked done, worked out
       here from the plans and the days and not from the page */
    missDays:(()=>{let n=0; for(let d=today-29;d<today;d++){
      const due=[A,B,C].some(p=>{const st=Math.floor((new Date(p.from).getTime()-off)/DAY); return d>=st&&(!p.on||p.on.indexOf(wd(d))>=0);});
      if(due&&!done.some(x=>x[1]===d))n++;} return n;})()};});
  await wait(500);
  ok(seed.ok1,'FT7: the seed was written through the store and the record');
  const rd=await pg.evaluate(()=>{
   /* ROUND 9: the strip is the card's two figures and the dashed cubes are
      the Last 30 days boxes drawn as a ring, a day a ritual was due and
      nothing was marked done. What is due today is today's cells on the
      week, each block named by its ritual */
   const missN=+((document.querySelector('#flowside .r9-ac-miss b')||{}).textContent||'').replace(/\D+/g,'')||0;
   const dashed=document.querySelectorAll('#flowside .r9-bx-miss').length;
   const tipN=(document.querySelector('#flowside .r9-ac-streak')||{getAttribute:()=>''}).getAttribute('data-tip-n')||'';
   const due=[...document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk')].map(b=>({nm:b.textContent, st:b.className.match(/r9-(done|plan|ahead|miss)/)[1]}));
   return {missN, dashed, tipN, cards:document.querySelectorAll('.rv-miss,.rv-done,.rv-marks').length, due,
    streak:+((document.querySelector('#flowside .r9-ac-streak b')||{}).textContent||'').replace(/\D+/g,''),
    ladder:ladderRead(CURP,Date.now()).streak.run,
    both:document.getElementById('flowrail').innerText+' '+document.getElementById('rit').innerText,
    /* ROUND QS: a percent lives in one place, the pill of a percent whole
       badge (FT25, "percent complete" renamed "percent whole" 18 November,
       tools/vocab-rules.py). Everything else is read with the pills taken
       out. */
    bare:[document.getElementById('flowrail'),document.getElementById('rit')].map(e=>{const c=e.cloneNode(true);
     c.querySelectorAll('.crb-v,.cr .v').forEach(v=>v.remove()); return c.innerText||c.textContent;}).join(' '),
    pills:[...document.querySelectorAll('#flowrail .crb-v,#rit .crb-v,#rit .cr .v')].map(v=>v.textContent)};});
  ok(rd.missN===seed.missDays&&rd.dashed===seed.missDays&&seed.missDays>0,
   'FT7: Missed reads '+seed.missDays+' days, worked out from the days and not from the page, and that is the number of ringed boxes under it, '+JSON.stringify({strip:rd.missN,dashed:rd.dashed}));
  ok(rd.cards===0,'FT7: there is no Done, Missed or Marks card anywhere on the page, '+rd.cards);
  ok(rd.due.length===2&&rd.due.every(d=>d.nm!==seed.names.rc),
   'FT7: today\'s cells on the week carry the two rituals whose day it is and not the one kept on another weekday, '+JSON.stringify(rd.due));
  ok(rd.streak===rd.ladder,'FT7: the streak is the ladder\'s own, '+rd.streak+' against '+rd.ladder);
  ok(new RegExp('Kept\\|'+seed.keptDays+' days?').test(rd.tipN)&&/Best\|/.test(rd.tipN),
   'FT7: Kept is the count of days with something done, '+seed.keptDays+', on the streak\'s press beside Best, got '+JSON.stringify(rd.tipN));
  ok(!/%|\bscore\b|\bpercent\b(?! whole)|\brate\b/i.test(rd.bare)&&!/\bscore\b|\brate\b/i.test(rd.both)&&rd.pills.every(t=>/^(\d+%?|\u2013)$/.test(t)),
   'FT7: no score and no rate anywhere on the Flow page, and a percent only in a badge pill (FT25), '+JSON.stringify(rd.pills)
   +' '+JSON.stringify((rd.bare.match(/.{0,40}(%|\bscore\b|\bpercent\b(?! whole)|\brate\b).{0,40}/gi)||[]).slice(0,4)));

  /* FT14, the unpack rule, ROUND 9: nothing on the page prints what it
     means beside it (27 November, tests/nocaption.js); every figure, every
     box, every block, every kind in the key and every level track carries
     its meaning on its own press, by keyboard too, and Record is gone */
  const mean=await pg.evaluate(()=>{
   const q=sel=>[...document.querySelectorAll(sel)];
   const has=x=>{const e=x.closest('button.r9-cq')||x; /* CQ not read yet is one button, and the meaning is on it */ return (e.getAttribute('data-tip')||'').length>10&&(e.getAttribute('tabindex')==='0'||e.tagName==='BUTTON');};
   const sets={figs:q('#flowside .r9-ac'), boxes:q('#flowside .r9-bx'), blocks:q('#rit .r9-bk'), key:q('#rit .r9-k'), tracks:q('#rit .r9-trk'), cq:q('#flowleft .r9-cqk')};
   const out={}; Object.keys(sets).forEach(k=>{out[k]=[sets[k].length, sets[k].filter(e=>!has(e)).length];});
   out.record=/\bRecord\b/.test(document.getElementById('flowside').innerText);
   /* a How the person opens is a drill, not a surface (UNPACK, 27 November) */
   out.caption=q('#flowside p,#rit p,#flowleft p').filter(p=>!p.matches('.r9-sl,.r9-empty')&&!p.closest('details')).map(p=>p.className);
   return out;});
  ok(['figs','boxes','blocks','key','tracks','cq'].every(k=>mean[k][0]>0&&mean[k][1]===0)&&!mean.record&&mean.caption.length===0,
   'FT14: every figure, box, block, kind, level track and CQ carries its meaning on its press and nothing prints it beside them, and Record is not a heading, '+JSON.stringify(mean));

  /* FT9: a mark is one press, through the one writer, and it says so.
     ROUND 9: a block on today picks its ritual into Accountability's
     summary, and Kept today under it is the old Done ring: the same ritLog,
     the same writer, the block redrawn done */
  const mk=await pg.evaluate(async()=>{
   const nm=ritName(ritPlans().find(p=>p.id==='rb').steps);
   const blk=()=>[...document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk')].find(b=>b.textContent===nm);
   blk().click(); await new Promise(r=>setTimeout(r,150));
   const press=()=>document.querySelector('#flowside .r9-kept');
   const n0=CURP.rituals.length, st=()=>(document.getElementById('status')||{}).textContent||'';
   const before=press().getAttribute('aria-pressed'), picked=(document.querySelector('#flowside .r9-snm')||{}).textContent===nm;
   press().click(); await new Promise(r=>setTimeout(r,200));
   const afterOn={pressed:press().getAttribute('aria-pressed'), n:CURP.rituals.length, said:st(), sash:blk().className, picked};
   press().click(); await new Promise(r=>setTimeout(r,200));
   const afterOff={pressed:press().getAttribute('aria-pressed'), n:CURP.rituals.length, said:st(), sash:blk().className};
   return {before,n0,afterOn,afterOff};});
  ok(mk.before==='false'&&mk.afterOn.picked&&mk.afterOn.pressed==='true'&&mk.afterOn.n===mk.n0+1&&/^Done/.test(mk.afterOn.said)&&/\br9-done\b/.test(mk.afterOn.sash),
   'FT9: a block on today picks its ritual, and Kept today marks the day, adds one entry, says Done through status and fills the block, '+JSON.stringify(mk));
  ok(mk.afterOff.pressed==='false'&&mk.afterOff.n===mk.n0&&/Taken off/.test(mk.afterOff.said)&&/\br9-plan\b/.test(mk.afterOff.sash),
   'FT9: the same press takes it off again and says so, '+JSON.stringify(mk.afterOff));
  const bad=await pg.evaluate(async()=>{
   const was=window.pSave, n0=JSON.stringify(CURP.rituals);
   window.pSave=function(){throw new Error('disk full');};
   const nm=ritName(ritPlans().find(p=>p.id==='rb').steps);
   [...document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk')].find(b=>b.textContent===nm).click(); await new Promise(r=>setTimeout(r,150));
   document.querySelector('#flowside .r9-kept').click(); await new Promise(r=>setTimeout(r,200));
   window.pSave=was;
   return {said:(document.getElementById('status')||{}).textContent||'', kept:JSON.stringify(CURP.rituals)===n0,
    pressed:document.querySelector('#flowside .r9-kept').getAttribute('aria-pressed')};});
  ok(/Could not save/.test(bad.said)&&bad.kept&&bad.pressed==='false',
   'FT9: a save that fails says so through status, keeps nothing and Kept today stays unpressed, '+JSON.stringify(bad));
  /* the same press on a worked example is refused by name and never claims success */
  const ex=await pg.evaluate(async()=>{
   loadP(PEOPLE.findIndex(p=>!p.you)); setTab(TAB.RITUAL); await new Promise(r=>setTimeout(r,300));
   const had=document.querySelectorAll('#rit .r9-bk').length;
   const note=(document.querySelector('#rit .rv-note')||{}).textContent||'';
   /* said once on the page and not once per column: the centre carries it */
   const twice=document.querySelectorAll('.rv-note').length;
   return {note, had, twice};});
  /* SV19, his words: "Get rid of Ana is worked example, so nothing is
     saved." The line is held gone from every column; the refusal below, at
     the moment of a write, is where a worked example still says so */
  const exText=await pg.evaluate(()=>['rit','flowleft','flowside'].map(id=>document.getElementById(id).innerText).join(' '));
  ok(ex.note===''&&ex.twice===0&&!/worked example/.test(exText),
   'FT9: a worked example prints no line saying nothing is saved, in any column, '+JSON.stringify(ex));
  const ex2=await pg.evaluate(async()=>{
   const ok0=ritWrite(function(){return [];},'Done.');
   return {ok0, said:(document.getElementById('status')||{}).textContent||''};});
  ok(ex2.ok0===false&&/worked example/.test(ex2.said),'FT9: a write on a worked example is refused by name, '+JSON.stringify(ex2));

  /* FT9 again, the edit route. ROUND 9: a block picks its ritual, the ring
     beside its name in the summary opens the block's own pop-up, and Edit
     there opens the New ritual pop-up holding that ritual, titled Edit
     ritual, which saves onto the same plan and never leaves the page */
  await pg.evaluate(()=>{loadP(0); RIT9.pick=null; setTab(TAB.RITUAL);}); await wait(400);
  const ed=await pg.evaluate(async()=>{
   const w=()=>new Promise(r=>setTimeout(r,200));
   const o=document.querySelector('#rit .r9-cell.r9-now .r9-bk[data-id^="k:"]'); if(!o)return {none:true};
   o.click(); await w();
   const ring=document.querySelector('#flowside [data-act="r9-open"]'); if(!ring)return {none:true,ring:false};
   ring.click(); await w();
   const b=document.querySelector('#sheet-card [data-sh="edit"]'); if(!b)return {none:true,sheet:true};
   const id=b.getAttribute('data-id'), p=ritPlans().find(x=>x.id===id);
   b.click(); await w();
   const P=document.getElementById('rit9pop'), head=P?(P.querySelector('#r9pt')||{}).textContent:'';
   const nm=P?P.querySelector('#ritname').value:'';
   if(P){P.querySelector('#ritwhere').value='the kitchen table'; P.querySelector('[data-act="r9-add"]').click(); await w();}
   const q=ritPlans().find(x=>x.id===id);
   return {tab:S.tab===TAB.RITUAL, head, nm, want:ritPr(p.steps[0]).nm, said:(document.getElementById('status')||{}).textContent||'',
    where:q&&q.where, same:ritPlans().length, shut:!document.getElementById('rit9pop')};});
  ok(!ed.none&&ed.tab&&ed.head==='Edit ritual'&&ed.nm===ed.want&&/^Saved\./.test(ed.said)&&ed.where==='the kitchen table'&&ed.shut,
   'FT9: Edit on a ritual\'s block opens it in the pop-up as Edit ritual, saves onto the same plan, says so, and never leaves the page, '+JSON.stringify(ed));

  /* FT13: round SW, OVERRIDDEN. Both fold icons used to be the person's own
     and work on Flow; his words now, "get rid of the close-right-icon-column
     and the left-icon-column, get rid of both of those." Neither control is
     on the page any more, and both rails stay open regardless of what either
     store key reads, including the shared rcol a fold on the Field, the
     Compass or the Journal also writes: colShut and railShut (ui/ui.js)
     return false outright for S.tab===TAB.RITUAL, before either key is even
     read, so a rail shut anywhere else cannot arrive shut here with no press
     left to reopen it. */
  const fold=await pg.evaluate(async()=>{
   try{STORE.set('lcolf','shut'); STORE.set('rcol','shut');}catch(e){}
   colTab(); railTab(); await new Promise(r=>setTimeout(r,150));
   const vis=e=>{if(!e)return false; const r=e.getBoundingClientRect();
    return getComputedStyle(e).display!=='none'&&r.width>0&&r.height>0;};
   const out={lBtn:vis(document.getElementById('lopen'))||!!document.getElementById('lfold'), /* CHANGED 22 December, owner ruling */ rBtn:vis(document.getElementById('rfold')),
    lShut:document.body.classList.contains('lshut'), rShut:document.body.classList.contains('rshut'),
    lOpen:getComputedStyle(document.getElementById('flownew')).display!=='none',
    rOpen:getComputedStyle(document.getElementById('flowrail')).display!=='none'};
   try{STORE.set('lcolf','open'); STORE.set('rcol','open');}catch(e){}
   colTab(); railTab();
   return out;});
  ok(!fold.lBtn&&!fold.rBtn,'FT13: neither fold icon is drawn on the Ritual page, '+JSON.stringify(fold));
  ok(!fold.lShut&&!fold.rShut&&fold.lOpen&&fold.rOpen,
   'FT13: both rails stay open on Ritual even with shut stored under their own and the shared key, with no control left to reopen them, '+JSON.stringify(fold));

  }catch(e){ok(false,'FT7: the reads and writes group threw, '+String(e.message).split('\n')[0]);}

  /* ---- FT11: a caller off the page goes to the page ---- */
  try{
  const off=await pg.evaluate(async()=>{
   loadP(0); setTab(TAB.FIELD); await new Promise(r=>setTimeout(r,250));
   ritOpen([{name:'Blame'}]); await new Promise(r=>setTimeout(r,300));
   /* ROUND 9: the release's log lands in the New ritual pop-up, which opens
      on arrival with the release kind picked and what it worked named once */
   const P=document.getElementById('rit9pop');
   const a={tab:S.tab===TAB.RITUAL, from:!!P&&/Blame/.test((P.querySelector('.rit-from')||{}).textContent||''), builder:!!P&&!!P.querySelector('#ritname'),
    kind:!!P&&!!P.querySelector('[data-act="r9-pk"][data-id="rel"][aria-pressed="true"]')};
   setTab(TAB.COMPASS); await new Promise(r=>setTimeout(r,300));
   const rit=getComputedStyle(document.getElementById('rit')).display;
   const side=document.getElementById('flowside').innerHTML.length+(document.getElementById('rit9pop')?1:0);
   ritRender();
   const rit2=getComputedStyle(document.getElementById('rit')).display;
   return {a, rit, rit2, side};});
  ok(off.a.tab&&off.a.from&&off.a.builder&&off.a.kind,
   'FT11: ritOpen from another tab lands on Flow with the New ritual pop-up open on Release and the release\'s log named in it, '+JSON.stringify(off.a));
  ok(off.rit==='none'&&off.rit2==='none'&&off.side===0,
   'FT11: leaving for the Compass shuts the pop-up, and a ritual write there paints nothing over it, in any of the three columns, '+JSON.stringify([off.rit,off.rit2,off.side]));

  }catch(e){ok(false,'FT11: the off tab group threw, '+String(e.message).split('\n')[0]);}

  /* ---- FT11b: the ritual a release opens keeps the place it worked (the
     site audit, 19 December): rit9Add writes the release's first place as
     the plan's rel, the field a release schedule already carries ---- */
  try{
  const link=await pg.evaluate(async()=>{
   loadP(0); CURP.rituals=[]; ritPlanPut([]); setTab(TAB.FIELD); await new Promise(r=>setTimeout(r,250));
   const n=W.find(x=>x.cf&&BY[x.i]);
   ritOpen([{node:n.i,name:n.k}]); await new Promise(r=>setTimeout(r,300));
   const P=RIT9.pop; if(!P)return {noPop:true};
   const pr=rit9Fit(ritRead()).find(x=>rit9KindOfStep(x.k)===P.kind); if(!pr)return {noPractice:true};
   P.nm=pr.nm; P.on=[0,1,2,3,4,5,6];
   const okAdd=rit9Add(); rit9PopShut();
   const plan=ritPlans().find(x=>x.steps[0]===pr.k);
   return {okAdd, rel:plan?plan.rel:undefined, want:n.i};});
  ok(link.okAdd&&link.rel===link.want,'FT11b: the ritual a release opened is written with the place that release worked, '+JSON.stringify(link));
  }catch(e){ok(false,'FT11b: the release link group threw, '+String(e.message).split('\n')[0]);}

  /* ---- FT10: the Compass route still lands, and shows in both columns ---- */
  try{
  const cmp=await pg.evaluate(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms||250));
   /* the pole on the view from above, which is Energetics' since 30
      November: the side column's row this pressed is cut with the figure */
   loadP(0); CURP.rituals=[]; ritPlanPut([]);
   /* a pole is a target only where a reading places it (conePlan) */
   for(let a=0;a<63;a++)CURP.intake.answers[a]=5; iqApply(CURP); syncLw();
   CHARGES.forEach(c=>{S.charge[c]=7;});
   CONE.top=true; CONE.shells=false; /* CHANGED 21 December, owner ruling: Energetics tab hidden, tools moving to Avatar */ setTabHeld(TAB.ENERGETICS); await wait(500);
   const i=MIRROR.findIndex(m=>m.k==='PE');
   const hit=(CONE.hits||[]).find(h=>h.m===MIRROR[i]); if(!hit)return {noRow:true};
   {const b=CONE.cv.getBoundingClientRect(), at={clientX:b.left+hit.x,clientY:b.top+hit.y,pointerId:1,bubbles:true};
    CONE.cv.dispatchEvent(new PointerEvent('pointerdown',at)); CONE.cv.dispatchEvent(new PointerEvent('pointerup',at));}
   await wait();
   const go=document.querySelector('#rdrill [data-tcxgo]');
   const label=go?go.textContent:'';
   if(go)go.click(); await wait(400);
   const plan=ritPlans().filter(p=>p.tc==='PE')[0]||null;
   const said=(document.getElementById('status')||{}).textContent||'';
   setTab(TAB.RITUAL); await wait(400);
   /* round 9: today's cells on the week, each block its ritual's name */
   const due=[...document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk')].map(x=>x.textContent);
   /* the Active list is gone, 21 November: the plan is read off the store,
      active today, and its block on the week is the one place it is drawn */
   const act=ritPlans().filter(p=>p.tc==='PE'&&ritActive(p,ritToday0())).length;
   return {label, plan:!!plan, said, name:plan?ritName(plan.steps):'', due, act};});
  ok(!cmp.noRow&&cmp.label==='Add to my ritual'&&cmp.plan&&/^Added/.test(cmp.said),
   'FT10: Add to my ritual on the Compass teacher panel still writes the plan and says Added, '+JSON.stringify(cmp));
  ok(cmp.act===1&&cmp.due.indexOf(cmp.name)>=0,
   'FT10: the added ritual is active and on today\'s cells of the week, '+JSON.stringify([cmp.act,cmp.due,cmp.name]));
  }catch(e){ok(false,'FT10: the Compass group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'no page errors across the Flow reads and writes, '+err.join(' | '));
  await pg.close();
 }

 /* ---- FT16 to FT23: round QN, the six cards, the loop, history, what is suggested ----
    One seeded record of the person's own, written through the product's own
    writers where one exists (stCommit for the stories), and every expected
    figure below is worked out here from the seed: the days, the entries, the
    field's own places (W) and the practice table. The page is asked only what
    it shows. */
 {
  const pg=await newPage({viewport:{width:1600,height:1000}});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(500);
  const wait=ms=>pg.waitForTimeout(ms||300);
  try{
  const seed=await pg.evaluate(()=>{
   loadP(0); CURP.rituals=[]; CURP.history=[]; ritPlanPut([]);
   const DAY=86400000, off=new Date().getTimezoneOffset()*60000;
   const today=Math.floor((Date.now()-off)/DAY);
   const iso=d=>new Date(d*DAY+off+12*3600000).toISOString();
   /* ROUND QZ: the third line said "when I feel judged and rejected". Once the
      sniffer read "feel judged" (sacral 22) beside "rejected" (heart 22), the
      two seats tied at 7.2 and the first one written won, so this seed's heart
      seat moved to the sacral on a tie break rather than on anything the line
      means. Dropping "judged and" gives the line exactly the reading it had
      before, heart alone, which is what FT18 below is built on. */
   ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
    'I feel worthless and ashamed, I am never enough, I am a failure.',
    'I go quiet and pull away from my partner when I feel rejected.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
   /* a reading from before the first plan started, with a held count the field
      never had, so the card can only print it by reading this row */
   const h0=snapshot(CURP); h0.t=iso(today-15); h0.loaded=17; CURP.history.unshift(h0);
   CURP.avatar=avatarBlank(); CURP.avatar.built=true; CURP.avatar.at=iso(today-30);
   CURP.avatar.pairs=[{be:'I speak up calmly in the room',notbe:'I feel worthless and ashamed, I am never enough'},
    {be:'I stay close to the people I love',notbe:'I go quiet and pull away from my partner when I feel rejected'},
    {be:'I feel safe in my own body',notbe:'I am terrified of being abandoned and I panic and cannot breathe'}];
   const P=(id,k,band,from,days)=>({id,steps:[k],when:'',where:'',days,from:iso(from),stop:null,band,track:'',rel:null,tc:null,tags:[band],on:null,tm:null});
   const plans=[P('qa','noting','Throat',today-12,0),P('qb','listen','3rd Eye',today-6,7),
    P('qd','slow','Heart',today-1,0),P('qc','candle','Crown',today-20,7)];
   const done={qa:[],qb:[today-6,today-4,today-2],qc:[today-20,today-19,today-17]};
   for(let d=today-12;d<today;d++)if(d!==today-5&&d!==today-8)done.qa.push(d);
   const key={qa:'noting',qb:'listen',qc:'candle'}, band={qa:'Throat',qb:'3rd Eye',qc:'Crown'};
   Object.keys(done).forEach(id=>done[id].forEach(d=>CURP.rituals.push({t:iso(d),steps:[key[id]],min:5,when:'',where:'',band:band[id],done:iso(d)})));
   CURP.rituals.sort((a,b)=>Date.parse(a.t)-Date.parse(b.t));
   const wrote=ritPlanPut(plans)&&pSave();
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; setTab(TAB.RITUAL); ritRender();
   /* THE EXPECTATIONS, from the seed and the tables, not from the page */
   const all=[].concat(done.qa,done.qb,done.qc);
   const keptDays=new Set(all).size;
   /* a seat a sentence lands on, tallied off parseStory's imprints here and not
      through readSeat, which is the function under test */
   const seatOfText=t=>{const tl={}; parseStory(t).imprints.forEach(x=>{if(x&&x.band)tl[x.band]=(tl[x.band]||0)+(x.amt||1);});
    let b=null,v=0; Object.keys(tl).forEach(k=>{if(tl[k]>v){v=tl[k];b=k;}}); return b;};
   const r=compute(), tier=r.DQ>=70?1:(r.DQ>=40?2:3);
   const light=seat=>{const tr=TRACK4BAND[seat]; /* a practice of its own (own, Refine CQ) is never what a seat calls for (ritRead). NAMED CHANGE, 27 December */
    const fit=PRACTICE.filter(p=>p.tier<=tier&&!p.tc&&!p.own);
    const f=fit.filter(p=>p.track===tr); const set=f.length?f:fit;
    return set.slice().sort((a,b)=>(a.min-b.min)||(a.tier-b.tier))[0].nm;};
   const avSeats=CURP.avatar.pairs.map(p=>seatOfText(p.notbe)).filter(b=>b&&W.some(n=>n.b===b&&n.sq>0));
   const held=W.filter(n=>n.cf&&n.sq>=4);
   return {wrote, today, keptDays, mins:all.length*5, avSeats:[...new Set(avSeats)],
    want:Object.fromEntries([...new Set(avSeats)].map(b=>[b,light(b)])),
    heldBy:Object.fromEntries(BANDS.map(b=>[b,held.filter(n=>n.b===b).map(n=>String(n.k).toLowerCase())])),
    top8:W.filter(n=>n.cf&&n.sq>0).sort((a,b)=>b.sq-a.sq).slice(0,8).filter(n=>n.sq>=4).map(n=>n.b),
    qaKept:done.qa.length, qaMissed:2, qaLoop:done.qa.filter(d=>d>today-30).length,
    loopRituals:4, now:r.loaded.length};});
  await wait(700);
  ok(seed.wrote,'FT16: the QN seed was written through the store and the record');

  /* read before anything below starts a ritual: a practice that is active is
     not suggested, which FT16 checks on its own further down */
  /* the reasons left the card's face at D-4, 20 November, for the pop-up its
     name opens (FT37 reads them there with their mark), so they are read off
     the list each card is drawn from, by the card's own index */
  /* Called for is in the centre since 21 November and its seats left the
     short face, so they are read off each card's row in RIT.sug */
  /* ROUND 9: what is called for is the Rituals rows of the left rail, each
     row drawn off RIT.sug by its index, so its seats and reasons are read
     off the row it was drawn from */
  const sug=await pg.evaluate(()=>[...document.querySelectorAll('#flowleft .r9-sug [data-act="r9-bank"]')].map(b=>{const x=RIT.sug[+b.getAttribute('data-id')];
   return {nm:x.p.nm, face:b.querySelector('.r9-rnm').textContent, tags:x.seats.map(ritTagNm), why:x.why.slice()};}));
  /* every call the reading makes, the release schedules among them, which
     round 9 draws as the Releases section and not as Rituals rows: the
     held place reasons FT16 checks are theirs, so they are read off the
     full list the rows were filtered from */
  const sugAll=await pg.evaluate(()=>ritSuggest(ritRead()).map(x=>({nm:x.p.nm, why:x.why.slice(), rel:x.rel})));
  /* FT27 reads the rows as they stand now, before FT16's Add takes one
     off: on this seed the calls left after it can be none */
  const sgEarly=await pg.evaluate(()=>{const L=document.getElementById('flowleft');
   const sz=e=>{if(!e)return null; const r=e.getBoundingClientRect(); return [Math.round(r.width),Math.round(r.height)];};
   const cards=[...L.querySelectorAll('.r9-sug')].map(c=>{const nb=c.querySelector('[data-act="r9-bank"]'), x=RIT.sug[+nb.getAttribute('data-id')];
    const K=ritKind(ritKindOf(x)), sw=c.querySelector('.r9-sw'), y=c.querySelector('[data-act="r9-sugadd"]');
    return {nm:x.p.nm, col:!!sw&&sw.style.getPropertyValue('--c').trim()==='var(--kd-'+K.k+')'&&!!y&&y.style.getPropertyValue('--c').trim()==='var(--kd-'+K.k+')',
     tip:(nb.getAttribute('data-tip')||'').length>20, badge:!!c.querySelector('.rv-sgs,.crb,.rv-tg,[data-act="sgwhy"]'),
     yes:sz(y), names:!!y&&/^Add .+ to your week, every day for a week$/.test(y.getAttribute('aria-label')||''),
     face:c.querySelectorAll('[data-act="sug-x"],[data-act="sug-save"],[data-sh="bdrop"]').length, presses:c.querySelectorAll('button').length};});
   return {cards};});
  /* ---- FT18, ROUND 9 ----
     19 December, ruling 278, intended change: the avatar panel is not on
     the Ritual page. What carries the avatar's growth here is CQ, which the
     left rail prints at its top and the room behind the week is coloured
     by, so those are what this group reads, off the same seed. */
  const av=await pg.evaluate(async()=>{const r=compute(), cv=document.querySelector('#rit canvas.r9-room');
   let lit=0, px=null;
   if(cv&&cv.width&&cv.height){const c=cv.getContext('2d'), d=c.getImageData(0,0,cv.width,cv.height).data;
    for(let i=3;i<d.length;i+=16)if(d[i]>0)lit++;
    const m=c.getImageData(cv.width>>1,cv.height>>1,1,1).data; px=[m[0],m[1],m[2]];}
   const k=document.querySelector('#flowleft .r9-cqk');
   return {none:!!document.querySelector('#rit .rv-c-av,#flowside .rv-c-av,#flowleft .rv-c-av,.rv-avhero'),
    cq:(document.querySelector('#flowleft .r9-cqv')||{}).textContent, /* the figure waits for the laws, 18 December (CQX item 7, 7bcfb0612): this seed answered none, so the words stand where a 0 did */
    want:r.unread?'\u2013':cqText(r,Math.round),
    cqTip:!!k&&(k.getAttribute('data-tip')||'').length>10&&k.getAttribute('tabindex')==='0', lit, px,
    first:(()=>{const l=document.querySelector('#flowleft .r9-left'); return !!l&&l.firstElementChild.classList.contains('r9-cq');})()};});
  ok(av.none===false,'FT18: the avatar panel is not on any column of the Ritual page, '+JSON.stringify(av));
  ok(av.cq===av.want&&av.first,'FT18: the left rail opens on CQ, the reading\'s own, '+av.want+', '+JSON.stringify(av));
  ok(av.lit>0&&!!av.px&&av.px.some(v=>v>0),'FT18: the room behind the week is drawn, by the Body page\'s renderer coloured by that CQ, '+JSON.stringify([av.lit,av.px]));
  ok(av.cqTip,'FT18: CQ carries its meaning on its press, by keyboard too, '+JSON.stringify(av));

  /* ---- FT19 ---- */
  /* SV19: the goal is back in the centre, his "Ongoing goals should be in the
     center", so it is looked for there and held absent from the right menu */
  /* 21 November, intended change: the Goal card is the top row's first tile,
     and its whole markup opens in the tile's pop-up, so it is read there; its
     two schedule presses are the sheet's own (data-sh="why") */
  const goal=await pg.evaluate(()=>{ritBankOpen({t:'goal'}); const c=document.querySelector('#sheet-card .rv-c-goal');
   return {be:(c.querySelector('.rv-why-be')||{}).textContent||'', held:(c.querySelector('.rv-why-p b')||{}).textContent||'',
    seat:(c.querySelector('.rv-why-p')||{}).textContent||'', btns:c.querySelectorAll('[data-sh="why"]').length, tile:!!document.querySelector('#rit .rv-tgoal'),
    next:(c.querySelector('.rv-nxt b')||{}).textContent||'', railNext:!!document.querySelector('#flowside .rv-next,#flowside .rv-c-goal'),
    ladder:(ladderRead(CURP,Date.now()).next||{}).nm};});
  ok(/^"I feel safe in my own body"$/.test(goal.be)&&(seed.heldBy.Root||[]).indexOf(goal.held)>=0&&/the root/.test(goal.seat)&&goal.btns===2,
   'FT19: the goal quotes the avatar line whose seat holds a place, names a place held there and offers the schedule once, '+JSON.stringify(goal));
  /* ROUND 9, ruling 278: the comp has no goal tile, so the goal's pop-up is
     held here as the bank draws it and the page carries no tile for it.
     That leaves it with no route on the page, asked in BUILD_STATUS row 12 */
  ok(goal.next&&goal.next===goal.ladder&&!goal.railNext&&!goal.tile,'FT19: the next mark is on the goal\'s pop-up, and neither it nor the old tile is on a column, '+JSON.stringify(goal));
  const sch=await pg.evaluate(async()=>{document.querySelector('#sheet-card .rv-c-goal [data-sh="why"][data-d="7"]').click();
   await new Promise(r=>setTimeout(r,300)); const said=(document.getElementById('status')||{}).textContent||'';
   ritBankOpen({t:'goal'}); const c=document.querySelector('#sheet-card .rv-c-goal');
   const r={said, active:/is active/.test(c.textContent),
    btns:c.querySelectorAll('[data-sh="why"]').length, rel:ritPlans().some(p=>p.rel!=null&&p.band==='Root')};
   sheetShut(); RIT.pop=null; return r;});
  ok(/^Set\./.test(sch.said)&&sch.active&&sch.btns===0&&sch.rel,'FT19: once scheduled it says so and offers nothing, '+JSON.stringify(sch));

  /* ---- FT16 ---- */
  const nameTag=(b)=>{const t=b==='3rd Eye'?'Third eye':b; return sug.some(x=>x.nm===seed.want[b]&&x.tags.indexOf(t)>=0);};
  ok(sug.length>0&&seed.avSeats.length>0&&seed.avSeats.every(nameTag),
   'FT16: every seat an avatar story lands on is suggested, as the lightest practice its track allows at this load, '+JSON.stringify({want:seed.want,sug}));
  const holds=[].concat(...sugAll.map(x=>x.why)).map(w=>/^You hold (.+) at the (.+?)\. /.exec(w)).filter(Boolean);
  const hs=holds.map(m=>({k:m[1],b:Object.keys(seed.heldBy).filter(b=>ritThe0(b)===m[2])[0]}));
  function ritThe0(b){return b==='3rd Eye'?'third eye':b==='Solar'?'solar plexus':b.toLowerCase();}
  const okHold=hs.every(h=>h.b&&h.b!=='Root'&&seed.heldBy[h.b].indexOf(h.k)>=0)&&new Set(hs.map(h=>h.b)).size===hs.length
   &&(hs.length>0)===seed.top8.some(b=>b!=='Root');
  ok(okHold,'FT16: each bank suggestion is a real place held at four or more, one per seat, never at the goal\'s seat, '+JSON.stringify({hs,top8:seed.top8}));
  ok(sug.every(x=>x.why.length>=1&&x.why.every(w=>w.length>20)),'FT16: every suggestion says why, one line a reason, '+JSON.stringify(sug.map(x=>x.why)));
  const fake=await pg.evaluate(()=>({ach:/achievement/i.test(document.getElementById('lcol').innerText+document.getElementById('rit').innerText+document.getElementById('rcol').innerText),
   chainStart:document.querySelectorAll('[data-act="start-called"],#rit .rv-chain .btn').length}));
  ok(!fake.ach&&fake.chainStart===0,'FT16: no achievement is promised on the page and the chain carries no Start, '+JSON.stringify(fake));
  /* ROUND 9: a call's + is the old card's Add, the bank's one writer with
     the pop-up's default, so it says Added in the bank's words, every day,
     any time, for a week, opens no sheet, and the row leaves the calls */
  const st1=await pg.evaluate(async()=>{const b=document.querySelector('#flowleft .r9-sug [data-act="r9-sugadd"]'), x=RIT.sug[+b.getAttribute('data-id')];
   const nm=x.p.nm, tags=x.seats.map(ritTagNm), n0=RIT.sug.length;
   b.click(); await new Promise(r=>setTimeout(r,300));
   const p=ritPlans().filter(q=>ritName(q.steps)===nm&&ritActive(q,ritToday0()))[0];
   return {nm, tags, said:(document.getElementById('status')||{}).textContent||'', plan:!!p, ptags:p?p.tags.map(ritTagNm):[], days:p?p.days:null,
    sheet:!document.getElementById('sheet').hidden, on:p?p.on:'none', at:p?p.at:'none',
    still:[...document.querySelectorAll('#flowleft .r9-sug [data-act="r9-bank"]')].map(e=>RIT.sug[+e.getAttribute('data-id')].p.nm).indexOf(nm)>=0, n0,
    lit:[...document.querySelectorAll('#flowleft .r9-row')].some(r=>(r.querySelector('.r9-rnm')||{}).textContent===nm&&!!r.querySelector('.r9-plx'))};});
  ok(st1.plan&&/^Added\. .+, from today, every day, for a week\.$/.test(st1.said)&&JSON.stringify(st1.ptags)===JSON.stringify(st1.tags)&&st1.days===7
    &&st1.on===null&&st1.at===null&&!st1.sheet&&!st1.still&&st1.lit,
   'FT16: a call\'s + writes the plan every day for a week with its seats as tags, opens no pop-up, says so, and the row moves up to the rituals running, '+JSON.stringify(st1));

  /* ---- FT21, ROUND 9: Last 30 days ----
     The thirty days are the comp's boxes in rows of ten under Accountability,
     ending today, a day a box: solid in the colours of what was done, ringed
     where something was due and nothing was marked. The count of solid
     boxes is worked out from the seed's days. */
  const lp=await pg.evaluate(()=>{const s=document.querySelector('#flowside .r9-bxs'), b=s?[...s.children]:[];
   const DAY=86400000, off=new Date().getTimezoneOffset()*60000, today=Math.floor((Date.now()-off)/DAY);
   const tops=[...new Set(b.map(e=>Math.round(e.getBoundingClientRect().top)))];
   return {n:b.length, done:b.filter(e=>e.classList.contains('r9-bx-done')).length, rows:tops.length,
    last:b.length?b[b.length-1].classList.contains('r9-bxnow'):false,
    /* each box names its own day on its press, the last today's */
    named:b.length===30&&b.every((e,i)=>(e.getAttribute('data-tip-t')||'')===ritDayName(today-29+i,today)),
    tips:b.every(e=>(e.getAttribute('data-tip')||'').length>10),
    head:(s&&s.previousElementSibling||{}).textContent||'', loopWord:/Thirty day loop/i.test(document.getElementById('flowside').textContent),
    figs:document.querySelectorAll('#flowside .rv-cbf,#flowside .rv-cbk,#flowside .rv-cbmo').length};});
  const doneDays=seed.keptDays;
  ok(lp.n===30&&lp.done===doneDays&&lp.rows===3&&lp.last&&lp.named&&lp.tips,
   'FT21: Last 30 days is thirty boxes in rows of ten, each its own day on the press, today last, the '+doneDays+' kept days solid, '+JSON.stringify(lp));
  ok(!lp.loopWord&&lp.figs===0&&lp.head==='Last 30 days',
   'FT21: the boxes are headed Last 30 days, never Thirty day loop, and carry no figures over them, '+JSON.stringify([lp.head,lp.loopWord,lp.figs]));

  /* ---- FT25: a ritual's badge, its percent complete worked out here ---- */
  /* 21 November, intended change: the Today list's rows and their badge
     went with the Today card, and a ritual's days kept is said in its block's
     pop-up (ritSashSheet, "Kept 3 days"), beside its Timer. So each active
     ritual is opened on a day of this week it covers and read there; the
     count is still worked out here from the plan and the entries. */
  /* Today is first sight for these rings since round RB, so they tween in
     from empty (crMotion) and are read once they have landed */
  const pc=await pg.evaluate(async()=>{ritRender(); const st=ritRead(), out=[], sun=st.today-ritWc(st.today);
   for(const p of st.act){let got=null;
    for(let d=sun;d<sun+7&&!got;d++){if(!ritCovers(p,d))continue; const i=ritWeekDay(d,st).findIndex(s=>s.nm===ritName(p.steps));
     if(i<0)continue; ritSashOpen(d,i); await new Promise(r=>setTimeout(r,60));
     const sh=document.getElementById('sheet-card');
     got={id:p.id, pill:((sh.querySelector('.rv-shk')||{}).textContent||'').replace(/^Kept (\d+) days?.*$/,'$1'),
      said:(sh.querySelector('.rv-shk')||{textContent:''}).textContent,
      timer:((sh.querySelector('.rv-tmr span')||{}).textContent||''), stop:!!sh.querySelector('[data-sh="pstop"]')};
     sheetShut(); RIT.pop=null;}
    if(got)out.push(got);}
   return out;});
  const by=Object.fromEntries(pc.map(x=>[x.id,x]));
  /* the percent each span ritual should read, worked out here from its plan
     and the entries, not by asking the page: days in its span on its days of
     the week, and of those the days with an entry for its steps marked done */
  const want=await pg.evaluate(()=>{const DAY=86400000, off=new Date().getTimezoneOffset()*60000;
   const dk=t=>Math.floor((Date.parse(t)-off)/DAY), wd=d=>(new Date(d*DAY).getUTCDay()+6)%7, out={};
   ritPlans().forEach(p=>{if(!p.days)return; const s=dk(p.from); let due=0,kept=0;
    for(let d=s;d<s+p.days;d++){if(p.on&&p.on.indexOf(wd(d))<0)continue; if(p.stop&&d>=dk(p.stop))continue; due++;
     if(CURP.rituals.some(x=>dk(x.t)===d&&x.steps.join('+')===p.steps.join('+')&&x.done!==false))kept++;}
    /* SV17: the days kept, a count, never the percent it used to print and
       never kept of set, his CO-05. A zero is the house dash. */
    out[p.id]=due?String(kept):null;});
   return out;});
  const spans=pc.filter(x=>want[x.id]!=null);
  ok(spans.length>0&&spans.every(x=>x.pill===want[x.id])&&by.qa&&by.qa.pill===String(seed.qaKept)
   &&by.qd&&by.qd.pill==='0'&&pc.every(x=>/^Kept \d+ days?/.test(x.said)&&!/ of /.test(x.said)&&x.timer==='Timer'&&x.stop),
   'FT25: a span ritual\'s pop-up reads its days kept, never a share and never kept of set, '+JSON.stringify(want)+', with its Timer named and its Stop beside it, '+JSON.stringify(pc));

  /* ---- FT26: the tell is on the press, ROUND 9 ----
     Every part that says something about itself says it on its own press:
     the left rail's rows, the challenge tiles' level tracks, the week's
     kinds and blocks, the figures and boxes. Each is reachable by keyboard
     and none prints its sentence at rest (27 November, nocaption). */
  const tell=await pg.evaluate(()=>{const parts={rows:'#flowleft .r9-rowb,#flowleft .r9-lib,#flowleft .r9-pl', tracks:'#rit .r9-trk', key:'#rit .r9-k', blocks:'#rit .r9-bk', figs:'#flowside .r9-ac', boxes:'#flowside .r9-bx'};
   const out={};
   Object.keys(parts).forEach(k=>{const e=[...document.querySelectorAll(parts[k])];
    out[k]={n:e.length, bad:e.filter(x=>!((x.getAttribute('data-tip')||'').length>10&&(x.tagName==='BUTTON'||x.getAttribute('tabindex')==='0'))).length};});
   out.shown=[...document.querySelectorAll('#rit .rv-mean,#flowside .rv-mean,#flowleft .rv-mean')].length;
   return out;});
  ok(['rows','tracks','key','blocks','figs','boxes'].every(k=>tell[k].n>0&&tell[k].bad===0)&&tell.shown===0,
   'FT26: every part\'s sentence is on its own press, reachable by keyboard, and none is printed at rest, '+JSON.stringify(tell));

  /* ---- FT27, ROUND 9: a call wears its kind ----
     D-4's rule, the background colour says what kind it is, held on the
     row: its swatch is the kind's own token, the week's colour, and no
     badge or seat tag is on its face. Two presses: the name opens the
     pop-up with the seats and reasons, the + adds it, at the tap floor and
     named for a screen reader. Dismiss and Save are in the pop-up. */
  const sg=sgEarly;
  ok(sg.cards.length>0&&sg.cards.every(c=>c.col&&c.tip&&!c.badge),
   'FT27: each call is drawn in its kind\'s colour with its reason on the press, no badge, and no seat tag on its face, '+JSON.stringify(sg));
  ok(sg.cards.length>0&&sg.cards.every(c=>c.names&&c.yes&&c.yes[0]>=44&&c.yes[1]>=44&&c.face===0&&c.presses===2),
   'FT27: each call is two presses, its name and an Add at the tap floor named for a screen reader, with Dismiss and Save in its pop-up, '+JSON.stringify(sg));

  /* ---- FT28, ROUND 9: the marks ----
     Ruling 278: the comp carries no marks. The ladder still earns them on
     the days that earned them (markDays) and they are read on the Avatar
     page; this page draws none and names none. */
  const mk2=await pg.evaluate(()=>{const L=ladderRead(CURP,Date.now());
   return {earned:L.earned.map(m=>m.k), drawn:document.querySelectorAll('#flowside .rv-m,#flowside .rv-cbm,#rit .rv-cbm,#flowside .rv-next').length,
    word:/\bMarks?\b/.test(document.getElementById('flowside').innerText+document.getElementById('rit').innerText)};});
  ok(mk2.earned.length>0&&mk2.drawn===0&&!mk2.word,
   'FT28: the ladder still earns its marks, and this page draws and names none of them, '+JSON.stringify(mk2));

  /* ---- FT22, ROUND 9: an ended ritual ----
     History is not on the page (ruling 278). A ritual that ended is not on
     this week and not lit in Rituals, and it goes back in rotation the way
     anything starts: New ritual, named, its days picked. */
  const hi=await pg.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,250)), nm='Candle Visualisation';
   const lit=()=>[...document.querySelectorAll('#flowleft .r9-row')].some(r=>(r.querySelector('.r9-rnm')||{}).textContent===nm&&!!r.querySelector('.r9-plx'));
   const onWeek=()=>[...document.querySelectorAll('#rit .r9-bk')].some(b=>b.textContent===nm);
   const before={lit:lit(), week:onWeek(), active:ritPlans().some(p=>ritName(p.steps)===nm&&ritActive(p,ritToday0())), hist:!!document.querySelector('#flowhd [data-act="hist"],#rvhist')};
   const st=ritRead(), fit=rit9Fit(st).some(p=>p.k==='candle');
   rit9PopOpen({kind:rit9KindOfStep('candle'), nm:nm});
   const P=document.getElementById('rit9pop');
   P.querySelector('[data-act="r9-pd"][data-id="'+ritWd(ritToday0())+'"]').click(); await w();
   document.querySelector('#rit9pop [data-act="r9-add"]').click(); await w();
   return {before, fit, said:(document.getElementById('status')||{}).textContent||'',
    after:{lit:lit(), week:onWeek(), active:ritPlans().some(p=>ritName(p.steps)===nm&&ritActive(p,ritToday0())), open:!!document.getElementById('rit9pop')}};});
  ok(!hi.before.lit&&!hi.before.week&&!hi.before.active&&!hi.before.hist,
   'FT22: an ended ritual is not on this week, not lit in Rituals, and there is no History press, '+JSON.stringify(hi.before));
  ok(hi.fit?(/^Added\./.test(hi.said)&&hi.after.lit&&hi.after.week&&hi.after.active&&!hi.after.open)
    :(/is not in the library/.test(hi.said)&&!hi.after.active&&hi.after.open),
   'FT22: named again in New ritual it starts from today and is lit and on the week, or, past this load, is refused by name with nothing written, '+JSON.stringify(hi));

  /* ---- FT20, ROUND 9: what is ending ----
     Keep or delete is not on the comp (ruling 278). A ritual in its last
     days says so in its block's own pop-up, where its days left sit beside
     its days kept, and Delete is that pop-up's. Asked in BUILD_STATUS row
     12: nothing on the page offers Keep a week more. */
  const kp=await pg.evaluate(async()=>{const st=ritRead(), q=ritPlans().find(p=>p.id==='qb');
   const i=ritWeekDay(st.today,st).findIndex(s=>s.nm===ritName(q.steps)); if(i<0)return {none:true};
   ritSashOpen(st.today,i); await new Promise(r=>setTimeout(r,100));
   const c=document.getElementById('sheet-card'), k=(c.querySelector('.rv-shk')||{}).textContent||'';
   const del=c.querySelector('[data-sh="del-plan"]');
   const out={k, left:ritLeft(q,st.today), del:!!del, card:document.querySelectorAll('#rit .rv-c-keep,#flowside .rv-c-keep').length};
   if(del){del.click(); await new Promise(r=>setTimeout(r,300));}
   out.gone=!ritPlans().some(p=>p.id==='qb'); out.said=(document.getElementById('status')||{}).textContent||'';
   sheetShut(); RIT.pop=null; return out;});
  ok(!kp.none&&kp.left==='Last day'&&kp.k.indexOf('Last day')>=0&&kp.card===0,
   'FT20: a ritual on its last day says so in its block\'s pop-up, beside its days kept, and there is no Keep or delete card, '+JSON.stringify(kp));
  ok(kp.del&&kp.gone&&kp.said.length>0,'FT20: Delete is in that pop-up, takes the ritual off and says so, '+JSON.stringify(kp));

  /* ---- FT23, ROUND 9 ----
     The room behind the week is the Body page's renderer drawn still, one
     frame a paint, never a loop (rit9Room): a setting that costs nothing
     between paints and meets the reduced motion floor by not moving. So at
     rest the room is drawn and nothing on the page runs. */
  const live=await pg.evaluate(async()=>{
   const running=()=>document.getAnimations().filter(a=>{const t=a.effect&&a.effect.target; return t&&t.closest&&t.closest('#rit,#flowside,#flowleft')&&a.playState==='running'&&a.effect.getComputedTiming().iterations===Infinity;}).length;
   setTab(TAB.FIELD); await new Promise(r=>setTimeout(r,200)); setTab(TAB.RITUAL); await new Promise(r=>setTimeout(r,600));
   const cv=document.querySelector('#rit canvas.r9-room'), host=cv&&cv.parentNode;
   return {room:!!cv&&cv.width>0&&cv.height>0, fills:!!host&&Math.abs(cv.getBoundingClientRect().width-host.clientWidth)<2&&Math.abs(cv.getBoundingClientRect().height-host.clientHeight)<2,
    running:running()};});
  ok(live.room&&live.fills&&live.running===0,
   'FT23: the room is drawn behind the whole centre, still, and nothing on the page loops at rest, '+JSON.stringify(live));
  }catch(e){ok(false,'FT16: the round QN group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'no page errors across the round QN group, '+err.join(' | '));
  await pg.close();
 }
 /* FT23, stillness: the same page for a person who asked their system for less motion */
 {
  const pg=await newPage({viewport:{width:1600,height:1000},reducedMotion:'reduce'});
  try{
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  const still=await pg.evaluate(async()=>{loadP(0); setTab(TAB.RITUAL); await new Promise(r=>setTimeout(r,400));
   return document.getAnimations().filter(a=>{const t=a.effect&&a.effect.target; return t&&t.closest&&t.closest('#rit,#flowside')&&a.playState==='running';}).length;});
  ok(still===0,'FT23: under prefers-reduced-motion nothing on the page moves, '+still+' running');
  }catch(e){ok(false,'FT23: the stillness group threw, '+String(e.message).split('\n')[0]);}
  await pg.close();
 }
 /* ---- FT24: Suggested is there with the input, and says each choice once ----
    Found by walking the built page as named people. A blank profile is the
    stranger's first visit; James is a worked example from the roster, read
    only, whose heaviest seat also holds a place, which is the doubled card. */
 {
  const pg=await newPage({viewport:{width:1600,height:1000}});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  try{
  const fresh=()=>pg.evaluate(who=>{loadP(who==null?0:PEOPLE.findIndex(x=>x.nm===who)); CURP.rituals=[]; ritPlanPut([]);
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; setTab(TAB.RITUAL); ritRender();},null);
  await fresh(); await pg.waitForTimeout(300);
  /* ROUND 9, 19 December, ruling 278, intended change. The left rail is
     what is called for, as rows: on a first visit with nothing read the one
     row is the law of the week (ui/ritlaw.js, 22 November), nothing else is
     called for, CQ is the house dash, and New ritual is the one press. */
  const first=await pg.evaluate(()=>{const L=document.getElementById('flowleft');
   const called=ritRead().c.called;
   return {building:document.body.classList.contains('ritbuild'), law:L.querySelectorAll('.r9-law').length,
    sug:L.querySelectorAll('.r9-sug').length, nu:!!L.querySelector('#ritnew'), cq:(L.querySelector('.r9-cqv')||{}).textContent,
    called:called&&called.nm, calledK:called&&called.k, open:!!document.getElementById('rit9pop')};});
  ok(!first.building&&first.law===1&&first.sug===0&&first.nu&&first.cq==='\u2013'&&!!first.called&&!first.open,
   'FT24: a first visit with nothing read shows the law of the week as the one call, nothing else called for, CQ as a dash, and New ritual with nothing opened, '+JSON.stringify(first));
  /* and the lightest practice the reading calls for is already named in
     New ritual, in its kind, so adding it needs only its days: the old
     builder's auto pick (round SW), kept by the pop-up */
  const tileBack=await pg.evaluate(async()=>{document.getElementById('ritnew').click(); await new Promise(r=>setTimeout(r,200));
   const P=document.getElementById('rit9pop');
   const on=P&&P.querySelector('[data-act="r9-pk"][aria-pressed="true"]');
   return {nm:P?P.querySelector('#ritname').value:'', kind:on?on.getAttribute('data-id'):'',
    add:!!P&&!P.querySelector('[data-act="r9-add"]').disabled};});
  ok(tileBack.nm===first.called&&tileBack.kind===await pg.evaluate(k=>rit9KindOfStep(k),first.calledK)&&tileBack.add,
   'FT24: New ritual on a first visit already names the lightest practice called for, in its own kind, and Add is live, '+JSON.stringify(tileBack));
  /* one New ritual press on the whole page, and no second builder */
  const dup=await pg.evaluate(()=>{const shown=sel=>[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0&&r.height>0;}).length;
   return {nu:shown('[data-act="r9-new"]'), add:shown('#lcol [data-act="add"],#rit [data-act="add"],.rv-build'), pops:document.querySelectorAll('#rit9pop').length};});
  ok(dup.nu===1&&dup.add===0&&dup.pops===1,
   'FT24: there is one New ritual press on the page and one pop-up, and no second builder anywhere, '+JSON.stringify(dup));
  /* Cancel writes nothing and leaves nothing behind: a day and a place
     picked, Cancel, and the next New ritual opens clean */
  const open=await pg.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,200)), P=()=>document.getElementById('rit9pop');
   const p0=ritPlans().length;
   P().querySelector('[data-act="r9-pd"][data-id="2"]').click(); await w();
   P().querySelector('#ritwhere').value='the car'; P().querySelector('#ritwhere').dispatchEvent(new Event('input',{bubbles:true}));
   const picked=P().querySelectorAll('[data-act="r9-pd"][aria-pressed="true"]').length;
   P().querySelector('.r9-ghost[data-act="r9-shut"]').click(); await w();
   const gone=!P(), wrote=ritPlans().length!==p0, focus=(document.activeElement||{}).id;
   document.getElementById('ritnew').click(); await w();
   const again={days:P().querySelectorAll('[data-act="r9-pd"][aria-pressed="true"]').length, where:P().querySelector('#ritwhere').value};
   P().querySelector('.r9-scrim').dispatchEvent(new MouseEvent('click',{bubbles:true})); await w();
   return {picked, gone, wrote, focus, again, scrim:!P()};});
  ok(open.picked===1&&open.gone&&!open.wrote&&open.focus==='ritnew'&&open.again.days===0&&open.again.where===''&&open.scrim,
   'FT24: Cancel shuts the pop-up with nothing written and nothing kept for next time, and a press on the scrim shuts it too, '+JSON.stringify(open));
  /* on a record whose calls are longer, no practice is called twice at one
     seat and none that is already running is called again */
  await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='James')); RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; setTab(TAB.RITUAL); ritRender();});
  await pg.waitForTimeout(250);
  const jm=await pg.evaluate(()=>{const rows=[...document.querySelectorAll('#flowleft .r9-sug [data-act="r9-bank"]')];
   const cards=rows.map(b=>{const x=RIT.sug[+b.getAttribute('data-id')]; return {nm:x.p.nm, k:x.k, tags:x.seats.join('/'), rel:x.rel};});
   const st=ritRead(), running=st.act.map(p=>ritKey(p.steps));
   return {cards, n:RIT.sug.length, twice:cards.filter(c=>running.indexOf(c.k)>=0).map(c=>c.nm),
    rel:cards.filter(c=>c.rel!=null).length, relRows:document.querySelectorAll('#flowleft [data-act="r9-rel"].r9-pl').length,
    relWant:Math.min(3,(typeof relQueueOf==='function'?relQueueOf(3):[]).length), allRel:ritSuggest(st).filter(x=>x.rel!=null).length};});
  const pairs=jm.cards.map(c=>c.nm+'@'+c.tags);
  /* more than one call between the two sections: a release schedule is a
     Releases row since round 9, so the Rituals rows alone can be one */
  ok(jm.cards.length>=1&&jm.cards.length+jm.relRows>1&&jm.cards.length===jm.n&&new Set(pairs).size===pairs.length&&jm.twice.length===0,
   'FT24: no practice is called twice at one seat or while it is already running, and every call is a row, '+JSON.stringify(jm));
  /* a call that carries a release schedule is the Releases section's: it
     is not a Rituals row, and Releases names the places held, each with a +
     that starts that release */
  ok(jm.rel===0&&jm.allRel>0&&jm.relWant>0&&jm.relRows===jm.relWant,
   'FT24: a call carrying a release schedule is not a Rituals row, and Releases carries the places held, each with its own +, '+JSON.stringify(jm));
  /* editing an existing ritual is the same pop-up, titled Edit ritual, and
     leaving it writes nothing */
  await fresh(); await pg.waitForTimeout(200);
  const ed=await pg.evaluate(async()=>{const k=PRACTICE.filter(p=>!p.tc)[0].k;
   ritStartPlan({steps:[k],band:'',track:'',days:7,when:'',where:''},'Started.'); RIT.sel={}; RIT.order=[]; RIT.add=false; ritRender();
   const id=ritPlans()[0].id, before=JSON.stringify(ritPlans()); ritEditOpen(id); await new Promise(r=>setTimeout(r,250));
   const P=document.getElementById('rit9pop');
   const during={edit:!!P&&(P.querySelector('#r9pt')||{}).textContent==='Edit ritual', nm:P?P.querySelector('#ritname').value:'', want:ritPr(k).nm,
    days:P?P.querySelectorAll('[data-act="r9-pd"][aria-pressed="true"]').length:0, save:P?P.querySelector('[data-act="r9-add"]').textContent.trim():''};
   if(P)P.querySelector('.r9-ghost').click(); await new Promise(r=>setTimeout(r,250));
   return {during, after:!document.getElementById('rit9pop')&&JSON.stringify(ritPlans())===before&&RIT.edit==null};});
  ok(ed.during.edit&&ed.during.nm===ed.during.want&&ed.during.days===7&&ed.during.save==='Save'&&ed.after,
   'FT24: editing a ritual opens the same pop-up titled Edit ritual, holding its practice and its days, and Cancel leaves the plan as it was, '+JSON.stringify(ed));
  await pg.evaluate(()=>{ritWrite(function(){CURP.rituals=[];return [];},null);});
  }catch(e){ok(false,'FT24: the group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'FT24: no page errors, '+err.join(' | '));
  await pg.close();
 }
 /* ---- FT4, THE REAL BUG, a genuinely fresh page load ----
    Confirmed by direct reproduction in a real browser, round SW. "+ New" was
    a real button once, case 'add' in ui/ritual.js, before 931b4090
    (5 November): pressing it opened the builder and ran ritPick(c.called.k)
    on the same press, so Start worked the moment the column appeared. That
    commit made the builder always open and left the auto pick with nothing
    to run from, so a page opened fresh landed on a disabled Start and a tile
    that looked like the obvious first move and was not: pressing it moved
    the practice into the step list rather than visibly checking the tile,
    which read as the press doing nothing. This is a new page, not a reset
    inside one the way the groups above and below simulate "nothing picked"
    for their own, different checks, because the bug and the fix are both
    scoped to what a real page load does (ritOpen's own RIT.needPick, spent
    on the first paint only), and a mid session reset would not exercise
    either. Run against the commit this round started from (checked out on
    its own, `node tests/flowtools.js` against that build) this block failed
    with enabled:false and wrote:false before anything in ui/ritual.js
    changed; that is the known bad case the house rule asks this to be
    checked against first. */
 {
  const pg=await newPage({viewport:{width:1600,height:1000}});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  try{
  /* ROUND 9: the first paint's New ritual already names the practice
     called for (rit9PopOpen), so one day picked and Add writes a real plan;
     the same bug class as round SW, a first press that does nothing, held
     on the pop-up */
  const r=await pg.evaluate(async()=>{
   loadP(0); CURP.rituals=[]; ritPlanPut([]); setTab(TAB.RITUAL);
   await new Promise(res=>setTimeout(res,300));
   const called=ritRead().c.called, nu=document.getElementById('ritnew');
   if(nu)nu.click(); await new Promise(res=>setTimeout(res,200));
   const P=document.getElementById('rit9pop'), add=P&&P.querySelector('[data-act="r9-add"]');
   const named=!!P&&!!called&&P.querySelector('#ritname').value===called.nm, enabled=!!add&&!add.disabled;
   const p0=ritPlans().map(p=>ritKey(p.steps));
   if(P){P.querySelector('[data-act="r9-pd"][data-id="'+ritWd(ritToday0())+'"]').click(); await new Promise(res=>setTimeout(res,150));
    document.querySelector('#rit9pop [data-act="r9-add"]').click();}
   await new Promise(res=>setTimeout(res,300));
   const p1=ritPlans().map(p=>ritKey(p.steps));
   return {hasPop:!!P, named, enabled, wrote:p1.length>p0.length&&p1.some(k=>p0.indexOf(k)<0)&&!!called&&p1.indexOf(called.k)>=0, p0, p1};});
  ok(r.hasPop&&r.named,
   'FT4: a genuinely fresh page load, nothing active: New ritual already names the practice called for, no typing needed first, '+JSON.stringify(r));
  ok(r.enabled,'FT4: and Add to my week is not disabled on that same first paint, '+JSON.stringify(r));
  ok(r.wrote,'FT4: one day picked and Add on that first paint writes that practice as a real plan, a new signature on the record, '+JSON.stringify(r));
  }catch(e){ok(false,'FT4: the arrival group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'FT4: no page errors on arrival, '+err.join(' | '));
  await pg.close();
 }
 /* FT24 on a phone: with nothing active the column that starts one is first,
    and with one running the stack is back to the ritual, the tracker, then new */
 {
  const pg=await newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  try{
  const top=()=>pg.evaluate(()=>{const t=id=>Math.round(document.getElementById(id).getBoundingClientRect().top);
   /* round 9: what is called for is the left rail's rows, the law of the
      week the one call on a blank profile */
   return {lcol:t('lcol'), rit:t('rit'), rcol:t('rcol'), sug:!!document.querySelector('#flowleft .r9-law')};});
  await pg.evaluate(()=>{loadP(0); CURP.rituals=[]; ritPlanPut([]); RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; setTab(TAB.RITUAL); ritRender();});
  await pg.waitForTimeout(400);
  const none=await top();
  await pg.evaluate(()=>{ritStartPlan({steps:[PRACTICE.filter(p=>!p.tc)[0].k],band:'',track:'',days:7,when:'',where:''},'Started.');
   RIT.sel={}; RIT.order=[]; RIT.add=false; ritRender();});
  await pg.waitForTimeout(400);
  const one=await top();
  await pg.evaluate(()=>{ritWrite(function(){CURP.rituals=[];return [];},null);});
  ok(none.sug&&none.lcol<none.rit&&none.lcol<none.rcol&&one.rit<one.rcol&&one.rcol<one.lcol,
   'FT24: @390 with nothing active the left rail and its calls come first, and with one running the order is the ritual, the tracker, then new, '+JSON.stringify({none,one}));
  }catch(e){ok(false,'FT24: the phone group threw, '+String(e.message).split('\n')[0]);}
  await pg.close();
 }

 /* ---- FT29 to FT32: round QX, the page as a calendar ----
    One seed of the person's own, with a ritual set for Tuesday, Thursday and
    Saturday (his own example cadence), a record that starts forty days back,
    and three avatar lines. Every expected figure is worked out here from the
    seed's days and the tables, never asked of the page's own reads. */
 for(const [W,H] of [[1600,1000],[390,844]]){
  const phone=W<600, tag='@'+W+' ';
  const pg=await newPage({viewport:{width:W,height:H},hasTouch:phone,isMobile:phone});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  try{
  const seed=await pg.evaluate(()=>{
   loadP(0); CURP.rituals=[]; CURP.history=[]; ritPlanPut([]);
   const DAY=86400000, off=new Date().getTimezoneOffset()*60000;
   const today=Math.floor((Date.now()-off)/DAY);
   const iso=d=>new Date(d*DAY+off+12*3600000).toISOString();
   const wd=d=>(new Date(d*DAY).getUTCDay()+6)%7;
   /* THE THIRD STORY IS WHAT GIVES FT30 ITS CHALLENGES, AND IT USED TO BE A
      LEAK. With only the first two, the challenges here were the Procrastinator
      and the Innocent, drawn on the root's Victimhood at 3.41. That charge was
      Sad, and nothing at the root says sad: it came from "abandoned", a heart
      word, through the one wanted map parseStory built for the whole text.
      engine/sniff.js now reads each seat against its own words (the round 1
      exhaustion fix), so the root's terrified, panic and cannot breathe land
      on four Fear addresses at 2.83 each, compute() draws a SAB33 saboteur
      only on an address at 3 or more, and the two stories alone honestly name
      none. The SAB33 levels still fit both, so the gap is the per address
      floor, which this branch did not touch. A third root fear story, in his
      own register, carries the root over that floor on its own words, and the
      assertion below still asks for at least one challenge drawn: it was not
      loosened to accept the empty state. */
   ['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
    'I feel worthless and ashamed, I am never enough, I am a failure.',
    'I am scared all the time and my legs shake.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
   const h0=snapshot(CURP); h0.t=iso(today-60); h0.loaded=19; CURP.history.unshift(h0);
   CURP.avatar=avatarBlank(); CURP.avatar.built=true; CURP.avatar.at=iso(today-30);
   CURP.avatar.pairs=[{be:'I speak up calmly in the room',notbe:'I feel worthless and ashamed, I am never enough'},
    {be:'I feel safe in my own body',notbe:'I am terrified of being abandoned and I panic and cannot breathe'}];
   const P=(id,k,band,from,days,on)=>({id,steps:[k],when:'',where:'',days,from:iso(from),stop:null,band,track:'',rel:null,tc:null,tags:[band],on:on||null,tm:null});
   /* Tuesday, Thursday and Saturday are 1, 3 and 5, Monday first */
   const plans=[P('za','noting','Throat',today-40,0),P('zt','box','Root',today-27,0,[1,3,5])];
   const done={za:[],zt:[]};
   for(let d=today-40;d<today;d++)if(d%5!==0)done.za.push(d);
   for(let d=today-27;d<today;d++)if([1,3,5].indexOf(wd(d))>=0&&d%4!==0)done.zt.push(d);
   const key={za:'noting',zt:'box'}, band={za:'Throat',zt:'Root'};
   Object.keys(done).forEach(id=>done[id].forEach(d=>CURP.rituals.push({t:iso(d),steps:[key[id]],min:5,when:'',where:'',band:band[id],done:iso(d)})));
   CURP.rituals.sort((a,b)=>Date.parse(a.t)-Date.parse(b.t));
   const wrote=ritPlanPut(plans)&&pSave();
   try{STORE.set('atuned-ritual-more','{}');}catch(e){}
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; RIT.span='1m'; setTab(TAB.RITUAL); ritRender();
   return {wrote, today, done, rs:today-40};});
  await pg.waitForTimeout(500);
  ok(seed.wrote,'FT29: '+tag+'the QX seed was written through the store and the record');

  /* ---- FT29: a suggestion says what it is, what it is for, your record with it, and takes three answers ---- */
  /* 21 November, intended change: the card is short, his 18 November
     "Simplify them ... if I click on it, then I got a pop-up that tells me
     information about it". What it is, what it is for and the record with it
     moved into the pop-up its name opens, so they are read there, the same
     counts worked out here; the face keeps its minutes and its two presses */
  /* ROUND 9: the calls are the left rail's rows, each drawn off RIT.sug by
     its index, and the name opens the same pop-up, read the same way */
  const sg=await pg.evaluate(()=>{const L=document.getElementById('flowleft');
   return [...L.querySelectorAll('.r9-sug')].map(c=>{const nb=c.querySelector('[data-act="r9-bank"]'), x=RIT.sug[+nb.getAttribute('data-id')], p=ritPr(x.k);
    ritBankOpen({t:'sug', x:x}); const sh=document.getElementById('sheet-card'), shT=sh.textContent;
    /* the record with this practice, counted here off the entries */
    const days=new Set(CURP.rituals.filter(e=>e.steps.indexOf(x.k)>=0&&e.done!==false).map(e=>pracDay(e.t))).size;
    const b=x.seats[0]||'', n=x.rel!=null?BY[x.rel]:(b?W.filter(h=>h.b===b&&h.cf&&h.sq>=4).sort((a,c)=>c.sq-a.sq)[0]:null);
    const cf=n&&n.cf?CHILD.find(f=>f.nm===n.cf):null;
    const btn=sel=>{const e=c.querySelector(sel); if(!e)return null; const r=e.getBoundingClientRect(); return [Math.round(r.width),Math.round(r.height)];};
    const sw=c.querySelector('.r9-sw'), cs=sw?getComputedStyle(sw):null;
    const R0={nm:p.nm, desc:(p.d?(sh.querySelector('.rv-pwhat')||{}).textContent===p.d:!sh.querySelector('.rv-pwhat'))&&!c.querySelector('.rv-sgd'),
     toward:cf?shT.indexOf('Toward '+cf.opp.toLowerCase())>=0:shT.indexOf('Toward ')<0,
     /* the chip and its own tooltip name one state, 18 November */
     rec:(()=>{const runs=ritPlans().filter(q=>q.steps.indexOf(x.k)>=0).length;
      const want=days?'Kept '+days+(days===1?' day':' days'):runs?'Not kept yet':'Not tried yet';
      const rc=[...sh.querySelectorAll('.rv-kch')].find(e=>e.textContent===want), tip=rc?rc.getAttribute('data-tip')||'':'';
      return !!rc&&!/Kept on 0 days/.test(sh.innerHTML)&&(days?/^Kept on /.test(tip):tip.indexOf(want)===0);})(),
     tips:[...sh.querySelectorAll('.rv-pchips .rv-kch')].every(e=>(e.getAttribute('data-tip')||'').length>20),
     /* Dismiss and Save are the pop-up's, never the row's */
     inPop:!!sh.querySelector('[data-sh="bsave"]')&&!!sh.querySelector('[data-sh="bdrop"]'),
     add:btn('[data-act="r9-sugadd"]'), save:btn('[data-act="sug-save"],[data-sh="bsave"]'), drop:btn('[data-act="sug-x"],[data-sh="bdrop"]'),
     words:[(c.querySelector('.r9-mn')||{}).textContent], min:p.min,
     /* the kind's swatch is one flat disc: no outline, no gradient */
     flat:!!cs&&!/gradient/.test(cs.backgroundImage)&&cs.boxShadow==='none'&&(cs.borderTopWidth==='0px'||cs.borderTopStyle==='none'),
     noRate:!/%|\brate\b|\bscore\b/i.test(c.innerText)};
    sheetShut(); RIT.pop=null; return R0;});});
  ok(sg.length>0&&sg.every(c=>c.desc&&c.toward&&c.rec&&c.tips&&c.noRate),
   'FT29: '+tag+'each call\'s pop-up shows what the practice is, what it is for when a held place gives it one, and your own record with it, counted here, with no rate, '+JSON.stringify(sg));
  ok(sg.length>0&&sg.every(c=>JSON.stringify(c.words)===JSON.stringify([c.min+' min'])&&c.flat),
   'FT29: '+tag+'each row says its minutes as a value and its kind is one flat swatch with nothing outlined, '+JSON.stringify(sg.map(c=>[c.words,c.flat])));
  ok(sg.every(c=>c.add&&c.add[0]>=44&&c.add[1]>=44&&c.save===null&&c.drop===null&&c.inPop),
   'FT29: '+tag+'every row carries Add at least 44 by 44, and Save and Dismiss are in its pop-up and not on the row, '+JSON.stringify(sg.map(c=>[c.add,c.save,c.drop,c.inPop])));
  const ans=await pg.evaluate(async()=>{const L=document.getElementById('flowleft'), w=()=>new Promise(r=>setTimeout(r,250));
   const names=()=>[...L.querySelectorAll('.r9-sug [data-act="r9-bank"]')].map(b=>RIT.sug[+b.getAttribute('data-id')].p.nm);
   const shelf=()=>[...L.querySelectorAll('.r9-svd .r9-rnm')].map(x=>x.textContent);
   const said=()=>(document.getElementById('status')||{}).textContent||'';
   const pop=async i=>{L.querySelector('.r9-sug [data-act="r9-bank"][data-id="'+i+'"]').click(); await w();};
   const out={n0:names()};
   /* Dismiss first, in the pop-up, while there is a call to dismiss */
   const nm1=names()[0]; await pop(0); document.querySelector('#sheet-card [data-sh="bdrop"]').click(); await w(); sheetShut(); RIT.pop=null; ritRender();
   out.drop={gone:names().indexOf(nm1)<0, back:!!L.querySelector('[data-act="sug-all"]')};
   if(out.drop.back){L.querySelector('[data-act="sug-all"]').click(); await w();}
   out.drop.again=names().indexOf(nm1)>=0; out.drop.spent=!L.querySelector('[data-act="sug-all"]');
   /* Save is in the pop-up the name opens */
   const nm0=names()[0]; await pop(0);
   out.saveIn=!document.getElementById('sheet').hidden&&!!document.querySelector('#sheet-card [data-sh="bsave"]');
   document.querySelector('#sheet-card [data-sh="bsave"]').click(); await w(); sheetShut(); RIT.pop=null;
   out.save={said:said(), gone:names().indexOf(nm0)<0, shelf:shelf(), stored:JSON.parse(STORE.get('atuned-ritual-more'))[CURP.id].save.length};
   ritRender(); out.save.kept=shelf().indexOf(nm0)>=0;
   const r0=CURP.rituals.length; L.querySelector('[data-act="sv-add"][data-id="0"]').click(); await w();
   out.add={said:said(), plan:ritPlans().some(p=>ritName(p.steps)===nm0&&ritActive(p,ritToday0())&&p.days===7), shelf:shelf(), r:CURP.rituals.length-r0};
   return out;});
  ok(ans.saveIn&&/^Saved\. .+ waits in Rituals until you add it\.$/.test(ans.save.said)&&ans.save.gone&&ans.save.kept&&ans.save.stored===1,
   'FT29: '+tag+'Save takes it off the calls, keeps it as a saved row in Rituals across a repaint, and says so, '+JSON.stringify(ans.save));
  ok(ans.drop&&ans.drop.gone&&ans.drop.back&&ans.drop.again&&ans.drop.spent,
   'FT29: '+tag+'Dismiss takes it off, Bring back dismissed returns every one, and the offer goes once there is nothing to bring back, '+JSON.stringify(ans.drop));
  ok(/^(Started|Set)\./.test(ans.add.said)&&ans.add.plan&&ans.add.shelf.length===0,
   'FT29: '+tag+'Add on a saved row starts it each day for a week and it leaves the saved rows, '+JSON.stringify(ans.add));
  const we=await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='James')); setTab(TAB.RITUAL); ritRender();
   const n=document.querySelector('#flowleft .r9-sug [data-act="r9-bank"]'); if(n)n.click();
   const b=document.querySelector('#sheet-card [data-sh="bsave"]'); if(b)b.click();
   const r={said:(document.getElementById('status')||{}).textContent||'', btn:!!b};
   sheetShut(); RIT.pop=null; loadP(0); setTab(TAB.RITUAL); ritRender(); return r;});
  ok(we.btn&&/worked example, so nothing was saved/.test(we.said),'FT29: '+tag+'on a worked example the answer is refused by name, '+JSON.stringify(we));

  /* ---- FT30: the week, and Today under it ----
     SV16 took the switch off: the week is its own card at the top of the
     centre and Today is the card under it, carrying what the switch's Today
     carried. So there are no views to press, and the old This month went
     with them (its counts are Success over time's one month). */
  /* 21 November, intended change: the Today card is gone. The top row is
     the Goal and the challenges, the week is under it, and the affirmations
     and their said rings open from the first row under Called for into their
     pop-up, so they are read there; the order of the lines is unchanged */
  /* ROUND 9: the centre leads with the three challenge tiles and then the
     week, no Today card and no view switch; the affirmations are a row in
     the left rail's Rituals that opens their pop-up, the same lines in the
     same order */
  const gl=await pg.evaluate(async()=>{ritRender();
   const inn=document.querySelector('#rit .r9-in'), kids=inn?[...inn.children].map(e=>e.classList[0]):[];
   document.querySelector('#flowleft .r9-rowb[data-act="aff-set"]').click(); await new Promise(r=>setTimeout(r,150));
   const af=[...document.querySelectorAll('#sheet-card .rv-ptk .rv-ptq')].map(x=>x.textContent);
   sheetShut(); RIT.pop=null;
   const ch=[...document.querySelectorAll('#rit .r9-tile .r9-tnm')].map(x=>x.textContent);
   return {views:document.querySelectorAll('#rit [data-act="gview"]').length, today:!!document.querySelector('#rit .rv-goals,#rit .rv-act'),
    week:kids.indexOf('r9-tiles')>=0&&kids.indexOf('r9-tiles')<kids.indexOf('r9-wh'),
    af, ch, pairs:CURP.avatar.pairs.map(p=>p.be).reverse()};});
  const wantAf=gl.pairs.map(b=>'"'+b+'"');
  ok(gl.views===0&&!gl.today&&gl.week&&gl.af.length===3
    &&JSON.stringify(gl.af.slice(0,2))===JSON.stringify(wantAf)&&gl.ch.length===3,
   'FT30: '+tag+'the challenge tiles then the week lead the centre with no Today card and no view switch; the affirmations\' pop-up holds three lines with your own avatar lines first, newest first, and the three challenges are tiles, '+JSON.stringify(gl));
  const sd=await pg.evaluate(async()=>{const r0=CURP.rituals.length, k0=ladderRead(CURP,Date.now()).streak.run, w=()=>new Promise(r=>setTimeout(r,250));
   ritBankOpen({t:'aff'}); const b=()=>document.querySelector('#sheet-card [data-sh="said"]');
   b().click(); await w();
   const on=b().getAttribute('aria-pressed');
   const said=(document.getElementById('status')||{}).textContent||'';
   b().click(); await w();
   const r={on, said, off:b().getAttribute('aria-pressed'),
    rit:CURP.rituals.length-r0, streak:ladderRead(CURP,Date.now()).streak.run-k0};
   sheetShut(); RIT.pop=null; return r;});
  ok(sd.on==='true'&&/^Said\./.test(sd.said)&&sd.off==='false'&&sd.rit===0&&sd.streak===0,
   'FT30: '+tag+'an affirmation is marked said for today in its pop-up and taken off with the same press, and it is not a kept ritual day: the record and the streak do not move, '+JSON.stringify(sd));
  /* ---- FT30 ON EVERY DAY OF ONE WEEK ----
     The seed holds a ritual set for Tuesday, Thursday and Saturday, so Today's
     rows and This week's marks turn on the weekday, and asked on one day they
     hold that day only: this is the check that passed on a Thursday and
     failed on the Friday after. So the page's clock is walked through the
     frozen week, Monday 23 February to Sunday 1 March, across a month end,
     and both views are asked on all seven. The page's own weekday is read back
     beside this test's, so a clock that did not move the page fails here by
     name and does not pass seven times on one day. Then the clock is put back
     for the groups after. */
  const WDF=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], seen=[];
  for(let i=0;i<7;i++){
   await pg.clock.setSystemTime(new Date(AT.getFullYear(),AT.getMonth(),AT.getDate()+i,12));
   const d=await pg.evaluate(()=>{ritRender();
    const DAY=86400000, off=new Date().getTimezoneOffset()*60000, today=Math.floor((Date.now()-off)/DAY), wd=(new Date(today*DAY).getUTCDay()+6)%7;
    /* EVERY ACTIVE RITUAL, AND NOT ONLY THE ONES DUE TODAY. This counted the
       rituals due today against every row drawn, so it failed on each day the
       Tuesday, Thursday and Saturday ritual is not set for, and the page was
       right: Today is the Active list (DESIGN-flow-tools.md FT30), and
       ritActiveBody (ui/ritual.js) draws every active ritual, the ones due
       today first and the rest under Other days, named by their days so
       nobody reads them as missed (round LT, "DUE IS NOT ACTIVE"). So active
       and due are both worked out here off the plans, and the rows are read
       in order with the Other days head where it sits. */
    const dk=t=>Math.floor((Date.parse(t)-off)/DAY);
    const run=ritPlans().filter(p=>!p.stop&&(!p.days||today<dk(p.from)+p.days));
    const set=p=>!p.on||p.on.indexOf(wd)>=0, nm=p=>ritName(p.steps);
    const due=run.filter(set).map(nm).sort(), rest=run.filter(p=>!set(p)).map(nm).sort();

    /* SV16: the week is day columns, each carrying its rituals by name, so
       the Tuesday, Thursday and Saturday ritual is read as the days whose
       column holds it */
    /* SV24: the columns run Sunday first, so the week this day sits in starts
       on its Sunday, and the Sunday of the walk opens the next week. The
       stored weekday, wd and the page's ritWd, is still Monday 0 and is held
       to i above, because every saved plan's on list is written in it. */
    /* ROUND 9: the grid's cells carry their day in data-d, so a day's
       rituals are every block in that day's cells, whatever time row */
    const col=(wd+1)%7, sun=today-col;
    const want=[0,1,2,3,4,5,6].map(i=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][i]+new Date((sun+i)*DAY+off+12*3600000).getDate());
    const names=d=>[...document.querySelectorAll('#rit .r9-cell[data-d="'+d+'"] .r9-bk')].map(b=>b.textContent);
    const setOn=[0,1,2,3,4,5,6].filter(i=>names(sun+i).some(n=>n==='Box Breathing'));
    const nowNames=names(today).sort(), heads=[...document.querySelectorAll('#rit .r9-dh')];
    return {page:new Date().toDateString(), pwd:ritWd(ritToday0()), wd, col, run:run.length, due, rest, nowNames,
     heads:heads.map(c=>c.textContent), want, now:heads.findIndex(c=>c.classList.contains('r9-now')), setOn};});
   seen.push(d.page);
   ok(d.wd===i&&d.pwd===i,
    'FT30: '+tag+'the clock is on '+WDF[i]+' for the page and for this test alike, '+JSON.stringify({page:d.page,pwd:d.pwd,wd:d.wd}));
   ok(d.due.length>0&&d.due.every(n=>d.nowNames.indexOf(n)>=0)&&d.rest.every(n=>d.nowNames.indexOf(n)<0),
    'FT30: '+tag+'on '+WDF[i]+' today\'s cells hold every ritual due today and none that is not, '
    +JSON.stringify({page:d.page,run:d.run,due:d.due,rest:d.rest,now:d.nowNames}));
   ok(JSON.stringify(d.heads)===JSON.stringify(d.want)&&d.now===d.col&&JSON.stringify(d.setOn)===JSON.stringify([2,4,6]),
    'FT30: '+tag+'on '+WDF[i]+' the week is a calendar week, Sunday first with each date and today marked, and a ritual set for Tuesday, Thursday and Saturday is under those three days and no other, '+JSON.stringify(d));
  }
  console.log('  FT30 '+tag+'the page read its clock as '+seen.join(', '));
  await pg.clock.setSystemTime(AT);

  /* ---- FT34, SV16: the week cycles, and every day carries its own rituals ----
     His words: "A weekly calendar. All 7 days. I can cycle through.
     Underneath it, every day shows me which rituals I need to do." Each week
     the arrows reach is read off the page and held against a count made here
     off the plans and the record directly, with its own copy of the coverage
     rule, so a page that drew the right shape with the wrong days fails. A
     day's ritual is its name and its state: done when the record holds it
     done, missed before today, planned today and ahead. Then the bounds: back
     stops at the week the record starts, forward at four weeks, This week is
     offered only while away and brings the week back, and leaving Flow and
     coming back opens on this week. */
  const cy=await pg.evaluate(async()=>{const DAY=86400000, off=new Date().getTimezoneOffset()*60000, today=Math.floor((Date.now()-off)/DAY);
   const wd=d=>(new Date(d*DAY).getUTCDay()+6)%7, dk=t=>Math.floor((Date.parse(t)-off)/DAY), w=()=>new Promise(r=>setTimeout(r,150));
   const plans=ritPlans(), nm=steps=>steps.map(k=>PRACTICE.find(p=>p.k===k).nm).join(', ');
   const covers=(p,d)=>{const s0=dk(p.from); if(d<s0)return false; if(p.on&&p.on.indexOf(wd(d))<0)return false; if(p.days&&d>=s0+p.days)return false; if(p.stop&&d>=dk(p.stop))return false; return true;};
   const want=d=>{const out=new Set(), seen=new Set();
    CURP.rituals.forEach(x=>{if(dk(x.t)!==d)return; const n=nm(x.steps); seen.add(n);
     out.add(n+'|'+(x.done!==false?'done':(d<today?'miss':'plan')));});
    plans.forEach(p=>{const n=nm(p.steps); if(seen.has(n)||!covers(p,d))return; out.add(n+'|'+(d<today?'miss':(d===today?'plan':'ahead')));});
    return [...out].sort();};
   /* ROUND 9: a block carries its name as its text and its state in its
      class, and a day is every block in its cells (data-d). Every block is
      drawn: there is no +N, so nothing is read off a fold */
   const card=()=>document.querySelector('#rit .r9-in');
   const read=sun=>[0,1,2,3,4,5,6].map(i=>[...document.querySelectorAll('#rit .r9-cell[data-d="'+(sun+i)+'"] .r9-bk')]
    .map(e=>e.textContent+'|'+e.className.match(/r9-(done|plan|ahead|miss)/)[1]).sort());
   const press=async d=>{const b=card().querySelector('[data-act="wk"][data-d="'+d+'"]'); if(!b||b.disabled)return false; b.click(); await w(); return true;};
   const mon0=today-(wd(today)+1)%7, rs=Math.min(...CURP.rituals.map(x=>dk(x.t)),...plans.map(p=>dk(p.from)));
   const out={weeks:[], bad:[]};
   /* the range in words, "22 to 28 February", the month once unless the
      week crosses one, worked out here */
   const mo=d=>new Date(d*DAY+off+12*3600000).toLocaleDateString('en-GB',{month:'long'}), dt=d=>new Date(d*DAY+off+12*3600000).getDate();
   const check=()=>{const mon=mon0+7*RIT.wk, got=read(mon);
    const range=card().querySelector('.r9-date').textContent, wantR=dt(mon)+(mo(mon)!==mo(mon+6)?' '+mo(mon):'')+' to '+dt(mon+6)+' '+mo(mon+6);
    const ok1=range===wantR&&got.length===7&&got.every((g,i)=>JSON.stringify(g)===JSON.stringify(want(mon+i)));
    out.weeks.push(RIT.wk); if(!ok1)out.bad.push({wk:RIT.wk, range, wantR, got, want:[0,1,2,3,4,5,6].map(i=>want(mon+i))});
    return got;};
   ritRender(); check(); out.home={zero:RIT.wk===0, now:!!card().querySelector('.r9-dh.r9-now')};
   let n=0; while(await press(1)){check(); n++; if(n>20)break;}
   out.ahead=n; out.fwdOff=card().querySelector('[data-act="wk"][data-d="1"]').disabled; out.away=!card().querySelector('.r9-dh.r9-now');
   for(let j=0;j<n;j++)await press(-1);
   out.home2={zero:RIT.wk===0, now:!!card().querySelector('.r9-dh.r9-now')};
   n=0; while(await press(-1)){check(); n++; if(n>40)break;}
   out.behind=n; out.backOff=card().querySelector('[data-act="wk"][data-d="-1"]').disabled;
   out.firstHasStart=mon0+7*RIT.wk<=rs&&rs<=mon0+7*RIT.wk+6;
   setTab(TAB.FIELD); await w(); setTab(TAB.RITUAL); await w();
   out.reopen={zero:RIT.wk===0, now:!!card().querySelector('.r9-dh.r9-now')};
   /* a day with nothing set is empty cells: no block and no sentence */
   out.dash=[...card().querySelectorAll('.r9-cell')].filter(c=>!c.querySelector('.r9-bk')).every(c=>c.textContent.trim()==='');
   out.arrows=[...card().querySelectorAll('[data-act="wk"]')].map(b=>[b.getAttribute('aria-label'),Math.round(b.getBoundingClientRect().width),Math.round(b.getBoundingClientRect().height)]);
   return out;});
  ok(cy.bad.length===0&&cy.weeks.length===cy.ahead+cy.behind+1,
   'FT34: '+tag+'every week the arrows reach, '+cy.weeks.length+' of them, prints its own dates and each day carries exactly the rituals worked out here, by name and state, '+JSON.stringify(cy.bad.slice(0,2)));
  /* ROUND 9: the comp's two arrows are the whole control; there is no This
     week press, so coming back is the arrows, step by step, to today */
  ok(cy.home.zero&&cy.home.now&&cy.ahead===4&&cy.fwdOff&&cy.away&&cy.home2.zero&&cy.home2.now
    &&JSON.stringify(cy.arrows.map(a=>a[0]))===JSON.stringify(['Week before','Week after']),
   'FT34: '+tag+'forward stops at four weeks, today\'s pill leaves with the week and comes back with it, and the two arrows are named, '+JSON.stringify(cy));
  ok(cy.behind>0&&cy.backOff&&cy.firstHasStart&&cy.reopen.zero&&cy.reopen.now&&cy.dash,
   'FT34: '+tag+'back stops at the week the record starts, leaving Flow and coming back opens on this week, and an empty day is empty, no sentence, '+JSON.stringify(cy));

  /* ---- FT33, round RB: a worked example runs rituals, and the page reads them ----
     engine/ritex.js builds each example's plans and days with its own copy of
     ritCovers, because the engine cannot call a renderer. This holds the two
     to one answer: the page's own kept and missed count for every plan is the
     engine's, and the centre opens on the week with every running ritual in
     it. Then the person's own record is put back. */
  const ex=await pg.evaluate(()=>{const out={};
   ['Derek','Diane','Ana','James'].forEach(nm=>{
    const p=PEOPLE.find(x=>x.nm===nm); loadP(PEOPLE.indexOf(p)); setTab(TAB.RITUAL); ritRender();
    const st=ritRead(), R=ritexBuild(p,Date.now());
    const page=st.plans.reduce((a,q)=>{const r=ritRunRead(q,st.today); return {k:a.k+r.kept, m:a.m+r.missed};},{k:0,m:0});
    /* SV16: the week is its own card and always drawn, so "opens on the
       week" is every running ritual found under a day of this week that it
       covers */
    /* round 9: a block's name is its text */
    const mon=st.today-ritWc(st.today), names=new Set([...document.querySelectorAll('#rit .r9-bk')].map(b=>b.textContent));
    const thisWk=st.act.filter(q=>[0,1,2,3,4,5,6].some(i=>ritCovers(q,mon+i)));
    out[nm]={plans:st.plans.length, act:st.act.length, page, eng:R?{k:R.kept,m:R.missed}:null,
     week:thisWk.length>0&&thisWk.every(q=>names.has(ritName(q.steps))), today:!!document.querySelector('#rit .r9-dh.r9-now'),
     due:document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk').length};});
   loadP(0); setTab(TAB.RITUAL); ritRender(); return out;});
  ok(['Derek','Diane','Ana'].every(n=>{const x=ex[n]; return x.plans>0&&x.act>0&&x.eng&&x.page.k===x.eng.k&&x.page.m===x.eng.m&&x.week&&x.today;})
    &&new Set(['Derek','Diane','Ana'].map(n=>JSON.stringify(ex[n].page))).size===3,
   'FT33: '+tag+'Derek, Diane and Ana each open on their own running rituals, the page counts the same kept and missed days the engine wrote, and the week holds every one with today marked, '+JSON.stringify(ex));
  /* James said yes to nothing until 4 November, when the owner asked for
     every example to run a ritual. He starts one today (engine/ritex.js),
     so his page counts what the engine wrote like the three above */
  ok(ex.James.plans===1&&ex.James.act===1&&ex.James.eng&&ex.James.page.k===ex.James.eng.k&&ex.James.page.m===ex.James.eng.m&&ex.James.today,
   'FT33: '+tag+'James starts his one ritual today and the page counts it as the engine wrote it, '+JSON.stringify(ex.James));
  /* and a record with nothing running draws the week empty, seven dashes and
     no ritual, rather than a week of something. No example is that record
     now, so James's is emptied in memory, the state the page meets for
     anyone who has started nothing */
  const none=await pg.evaluate(()=>{loadP(PEOPLE.findIndex(x=>x.nm==='James')); CURP.rituals=[]; RIT_EX[CURP.id]=[];
   setTab(TAB.RITUAL); ritRender(); const st=ritRead();
   const r={plans:st.plans.length, chips:document.querySelectorAll('#rit .r9-bk').length,
    empty:(document.querySelector('#rit .r9-empty')||{}).textContent||'', heads:document.querySelectorAll('#rit .r9-dh').length};
   delete PROF_BY.James; loadP(0); setTab(TAB.RITUAL); ritRender(); return r;});
  ok(none.plans===0&&none.chips===0&&none.heads===7&&none.empty==='Nothing on this week. Press New ritual to add one.',
   'FT33: '+tag+'a record with nothing running draws the week\'s seven days with no block and says what puts one there, '+JSON.stringify(none));

  /* ---- FT31: the content is real, and says where it came from ---- */
  /* ROUND 9, ruling 278 and the handshake: the three challenges are the
     Compass's, three laws in their own flat colours, not the saboteurs a
     reading names (ritChallengeSab is kept, retired). Each carries its law's
     own recipe as what to do, from the Compass, and says who it answers. */
  const ct=await pg.evaluate(()=>{const miss=CHILD.filter(c=>!AFFIRM[c.nm]||!CHALLENGE[c.nm]).map(c=>c.nm);
   const lines=[].concat(Object.values(AFFIRM),Object.values(CHALLENGE).map(c=>c.act+' '+c.when));
   loadP(PEOPLE.findIndex(x=>x.nm==='James')); const r=compute();
   const got=ritChallenge({r}), want=RIT9_CHAL.map(x=>({id:'st:'+x.k, nm:x.nm, col:x.col}));
   const sabs=r.sabs.map(s=>s.nm.toLowerCase());
   const rows=got.map(c=>({id:c.id, nm:c.nm, col:c.col, law:c.law, act:c.act, who:c.who,
    recipe:(()=>{const R=recipeOf(c.id.slice(3)); return !!R&&String(c.act).length>10;})()}));
   loadP(0); setTab(TAB.RITUAL); ritRender();
   return {miss, dash:lines.some(t=>/—|–/.test(t)), want, rows, sab:rows.some(c=>sabs.indexOf(String(c.nm).toLowerCase())>=0)};});
  ok(ct.miss.length===0&&!ct.dash,'FT31: every one of the nine axes has an affirmation and a challenge, and no line carries a dash, '+JSON.stringify(ct.miss));
  ok(JSON.stringify(ct.rows.map(c=>({id:c.id,nm:c.nm,col:c.col})))===JSON.stringify(ct.want)&&!ct.sab,
   'FT31: the three challenges are the Compass\'s three laws, Expert communication, Self-love and Compassion of others, in their own flat colours, and none is a saboteur, '+JSON.stringify(ct));
  ok(ct.rows.length===3&&ct.rows.every(c=>c.recipe&&!/—|–/.test(c.act)&&String(c.who||'').length>0&&String(c.law||'').length>0),
   'FT31: each challenge carries its law\'s own recipe as what to do, with no dash, names its law, and says who it answers, '+JSON.stringify(ct.rows));

  /* ---- FT32, ROUND 9: the span is Last 30 days ----
     Success over time and its ten spans are not on the comp (ruling 278);
     Last 30 days under Accountability is the one span, honest the same way:
     a day before the record is never counted missed. Every count is worked
     out here from the seed's days and plans. */
  const sx=await pg.evaluate(async()=>{const DAY=86400000, off=new Date().getTimezoneOffset()*60000, today=Math.floor((Date.now()-off)/DAY);
   const wd=d=>(new Date(d*DAY).getUTCDay()+6)%7, dk=t=>Math.floor((Date.parse(t)-off)/DAY);
   const plans=ritPlans(), doneD=new Set(CURP.rituals.filter(x=>x.done!==false).map(x=>dk(x.t)));
   const covers=(p,d)=>{const s=dk(p.from); if(d<s)return false; if(p.on&&p.on.indexOf(wd(d))<0)return false; if(p.days&&d>=s+p.days)return false; if(p.stop&&d>=dk(p.stop))return false; return true;};
   ritRender();
   let kept=0, missed=0; for(let x=today-29;x<=today;x++){if(doneD.has(x)){kept++;continue;} if(x<today&&plans.some(p=>covers(p,x)))missed++;}
   const S=document.querySelector('#flowside .r9-bxs');
   const out={kept, missed, gotK:S.querySelectorAll('.r9-bx-done').length, gotM:S.querySelectorAll('.r9-bx-miss').length,
    fig:+((document.querySelector('#flowside .r9-ac-miss b')||{}).textContent||'').replace(/\D+/g,'')||0,
    spans:document.querySelectorAll('#flowside select[data-act="rng"],#flowside .rv-c-ana').length};
   loadP(PEOPLE.findIndex(x=>x.nm==='James')); CURP.rituals=[]; RIT_EX[CURP.id]=[]; setTab(TAB.RITUAL); ritRender();
   const E=document.querySelector('#flowside .r9-bxs');
   out.empty={none:E.querySelectorAll('.r9-bx-none').length, n:E.children.length,
    figs:[...document.querySelectorAll('#flowside .r9-ac b')].map(b=>b.textContent)};
   delete PROF_BY.James; loadP(0); setTab(TAB.RITUAL); ritRender();
   return out;});
  ok(sx.gotK===sx.kept&&sx.kept>0&&sx.spans===0,
   'FT32: '+tag+'Last 30 days draws the '+sx.kept+' days kept, worked out here, and there is no second span picker, '+JSON.stringify(sx));
  ok(sx.gotM===sx.missed&&sx.fig===sx.missed&&sx.missed>0,
   'FT32: '+tag+'the days due and not marked are ringed, '+sx.missed+' worked out here, and Missed says the same number, '+JSON.stringify(sx));
  ok(sx.empty.n===30&&sx.empty.none===30&&JSON.stringify(sx.empty.figs)===JSON.stringify(['\u2013','\u2013']),
   'FT32: '+tag+'a person with no record has thirty empty boxes, nothing kept or missed, and both figures the dash, '+JSON.stringify(sx.empty));
  }catch(e){ok(false,'FT29: '+tag+'the round QX group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'FT29: '+tag+'no page errors across the round QX group, '+err.join(' | '));
  await pg.close();
 }

 /* ---- FT35, SV17: a day's rituals are sashes, and a sash opens its sheet ----
    His reaction to the SV16 week: too much text, not a calendar, nothing
    leads the eye, and the two pole bar he has asked for three times missing.
    Diane's plans are a worked example's, held in memory (RIT_EX), so two are
    added for the run and nothing is written: a release schedule aimed at the
    heaviest place she holds with a pattern, which is the one ritual with a
    real second pole, and a plain breath at the heart, so today carries four
    and the +N is drawn. Every expected value is read off the plans and CHILD
    here; the page is asked only what it shows. */
 for(const [W,H] of [[1600,1000],[390,844]]){
  const tag='@'+W+' ';
  const pg=await newPage({viewport:{width:W,height:H}});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  try{
  const seed=await pg.evaluate(()=>{
   loadP(PEOPLE.findIndex(x=>x.nm==='Diane')); setTab(TAB.RITUAL);
   const n=ritHeld().filter(h=>h.cf).sort((a,c)=>c.sq-a.sq)[0];
   const DAY=86400000, off=new Date().getTimezoneOffset()*60000, today=Math.floor((Date.now()-off)/DAY);
   const iso=d=>new Date(d*DAY+off+12*3600000).toISOString();
   const mk=(id,k,rel,band)=>({id,steps:[k],when:'',where:'',days:7,from:iso(today-2),stop:null,band,track:'',rel,tc:null,tags:[band],on:null,tm:null});
   RIT_EX[CURP.id]=ritPlans().concat([mk('sv17rel','box',n.i,n.b),mk('sv17slow','slow',null,'Heart')]);
   ritRender();
   const c=CHILD.find(x=>x.nm===n.cf);
   return {poles:[c.nm,c.opp], rel:ritName(['box']), seat:n.b, today};});
  await pg.waitForTimeout(600);
  /* ROUND 9, 19 December, ruling 278, intended change: a day's rituals are
     the comp's blocks, one a ritual in its time row, each in its kind's
     colour or its challenge's, named by its ritual and nothing folded behind
     a +N. The sizes are the comp's: a block is the height of a line of its
     name, read off the 1440 frame, and the floor below is that and not the
     44 of the old sash, which was a press on its own and is not now. */
  const wk=await pg.evaluate(()=>{const g=document.querySelector('#rit .r9-grid'), w=g.getBoundingClientRect();
   const blk=[...document.querySelectorAll('#rit .r9-bk')], st=ritRead(), segs=ritWeekDay(st.today,st);
   const cells=[...document.querySelectorAll('#rit .r9-cell')], rows={};
   cells.forEach(c=>{const t=Math.round(c.getBoundingClientRect().top); (rows[t]=rows[t]||[]).push(Math.round(c.getBoundingClientRect().height));});
   return {bottom:Math.round(w.bottom), top:Math.round(w.top), vh:innerHeight,
    rows:Object.values(rows).map(h=>new Set(h).size), small:blk.filter(b=>b.getBoundingClientRect().height<24).length,
    named:blk.every(b=>{const st=b.className.match(/r9-(done|plan|ahead|miss)/)[1], al=b.getAttribute('aria-label')||'';
     return al.indexOf(b.textContent+'. ')===0&&al.indexOf(RIT_DAY_SAY[st])>0&&!!b.getAttribute('data-tip')&&b.style.getPropertyValue('--c').trim().length>0;}),
    nowBlocks:document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk').length, segs:segs.length,
    more:document.querySelectorAll('#rit .rv-wmore').length,
    pill:[...document.querySelectorAll('#rit .r9-dh.r9-now')].map(e=>+e.getAttribute('data-d')), today:st.today,
    nowCells:cells.filter(c=>c.classList.contains('r9-now')).every(c=>+c.getAttribute('data-d')===st.today),
    gone:['Due today','Say each one out loud','One small act against','More come as your stories','Fewer practices']
     .filter(t=>document.body.innerText.indexOf(t)>=0),
    tile:document.querySelectorAll('#lcol .rv-td').length};});
  ok(wk.top<wk.vh&&(tag.indexOf('390')>=0||wk.bottom<=wk.vh),'FT35: '+tag+'the week starts on the first screen, and on a desk it is whole there, top '+wk.top+' bottom '+wk.bottom+' of '+wk.vh);
  ok(wk.rows.every(n=>n===1)&&wk.small===0,'FT35: '+tag+'every cell in a time row is one height, and every block is at least a line of its name tall, '+JSON.stringify(wk.rows)+' '+wk.small);
  ok(wk.named,'FT35: '+tag+'no block prints a word but its name, and each is named by its ritual, kind and state, with its meaning on the press and its colour set, '+JSON.stringify(wk));
  ok(wk.segs===4&&wk.nowBlocks===4&&wk.more===0,'FT35: '+tag+'four rituals on today are four blocks, none folded behind a +N, '+JSON.stringify([wk.segs,wk.nowBlocks,wk.more]));
  ok(JSON.stringify(wk.pill)===JSON.stringify([wk.today])&&wk.nowCells,'FT35: '+tag+'today alone carries the pill over its column, and its cells are today\'s, '+JSON.stringify([wk.pill,wk.today]));
  ok(wk.gone.length===0&&wk.tile===0,'FT35: '+tag+'the cut lines and Due today are nowhere on the page, '+JSON.stringify(wk.gone));
  /* a block picks its ritual into Accountability's summary, and the ring
     beside its name opens the block's own pop-up: the release schedule's
     carries its two pole bar, a plain one none */
  const sh=await pg.evaluate(async seed=>{const w=()=>new Promise(r=>setTimeout(r,150)), c=document.getElementById('sheet-card'), out={};
   const pick=nm=>{const b=[...document.querySelectorAll('#rit .r9-cell.r9-now .r9-bk')].find(x=>x.textContent===nm); if(b)b.click(); return !!b;};
   out.picked=pick(seed.rel); await w();
   out.sum=(document.querySelector('#flowside .r9-snm')||{}).textContent||'';
   document.querySelector('#flowside [data-act="r9-open"]').click(); await w();
   out.rel={nm:(c.querySelector('.rv-sht .sh-h')||{}).textContent, bars:c.querySelectorAll('.rb2').length,
    poles:[...c.querySelectorAll('.rb2-n')].map(x=>x.textContent), h:c.querySelector('.rb2')?c.querySelector('.rb2').getBoundingClientRect().height:0,
    kept:(c.querySelector('.rv-shk')||{}).textContent||'', d:(c.querySelector('.rv-shd')||{}).textContent||'',
    acts:[...c.querySelectorAll('[data-sh]')].map(b=>b.getAttribute('data-sh'))};
   out.want={d:PRACTICE.find(p=>p.k==='box').d, kept:(()=>{const q=ritPlans().find(p=>p.id==='sv17rel'), P=ritPct(q,ritToday0());
    return 'Kept '+P.kept+(P.kept===1?' day':' days')+ritLeft(q,ritToday0());})()};
   sheetShut();
   const st=ritRead(), segs=ritWeekDay(st.today,st), i=segs.findIndex(s=>{const q=ritSashPlan(s,st.today,st); return q&&q.rel==null&&!s.sc;});
   pick(segs[i].nm); await w();
   document.querySelector('#flowside [data-act="r9-open"]').click(); await w();
   out.plain={i, nm:(c.querySelector('.rv-sht .sh-h')||{}).textContent, want:segs[i].nm, bars:c.querySelectorAll('.rb2').length};
   document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); await w();
   out.shut=document.getElementById('sheet').hidden;
   /* an older day: last week, by the arrow, the first day there that
      carries anything, opened in the block pop-up the ring opens */
   RIT.wk=-1; ritRender(); out.past=null;
   const mon=st.today-ritWc(st.today)-7;
   for(let d=mon;d<mon+7;d++){const sg=ritWeekDay(d,st); if(!sg.length)continue;
    const b=document.querySelector('#rit .r9-cell[data-d="'+d+'"] .r9-bk'); if(!b)break;
    ritSashOpen(d,0); await w();
    out.past={d, want:sg[0].nm, face:b.textContent, got:(c.querySelector('.rv-sht .sh-h')||{}).textContent, done:!!c.querySelector('[data-sh="log"]')}; sheetShut(); break;}
   RIT.wk=0; RIT9.pick=null; ritRender();
   return out;},seed);
  ok(sh.picked&&sh.sum===seed.rel,'FT35: '+tag+'a block picks its ritual into the Accountability summary, by name, '+JSON.stringify([sh.picked,sh.sum]));
  ok(sh.rel.nm===seed.rel&&sh.rel.bars===1&&JSON.stringify(sh.rel.poles)===JSON.stringify(seed.poles)&&sh.rel.h>=44,
   'FT35: '+tag+'a release schedule\'s pop-up carries one two pole bar, '+seed.poles.join(' against ')+', the pattern its address holds, at the tap floor, '+JSON.stringify(sh.rel));
  ok(sh.rel.kept===sh.want.kept&&sh.rel.d===sh.want.d&&['log','edit','del-plan','close'].every(a=>sh.rel.acts.indexOf(a)>=0),
   'FT35: '+tag+'the pop-up carries the days kept and the days left, never kept of set, what the practice is, and Done, Edit and Delete, '+JSON.stringify([sh.rel,sh.want]));
  ok(sh.plain.i>=0&&sh.plain.nm===sh.plain.want&&sh.plain.bars===0&&sh.shut,
   'FT35: '+tag+'a ritual with no target pattern opens with no bar at all, and Escape shuts the pop-up, '+JSON.stringify(sh.plain));
  ok(sh.past&&sh.past.want===sh.past.got&&sh.past.face===sh.past.want&&!sh.past.done,
   'FT35: '+tag+'an older day\'s block is that ritual, and its pop-up offers no Done ring on a day the record will not take, '+JSON.stringify(sh.past));
  /* the Library's rows open New ritual on their own kind */
  const tg=await pg.evaluate(async()=>{const rows=[...document.querySelectorAll('#flowleft .r9-lib')], out=[];
   for(const r of rows){const k=r.getAttribute('data-id'); r.click(); await new Promise(z=>setTimeout(z,120));
    const P=document.getElementById('rit9pop'); out.push([k,!!P&&!!P.querySelector('[data-act="r9-pk"][data-id="'+k+'"][aria-pressed="true"]')]);
    if(P)P.querySelector('.r9-ghost').click(); await new Promise(z=>setTimeout(z,80));}
   return out;});
  ok(tg.length>0&&tg.every(x=>x[1]),'FT35: '+tag+'each Library row opens New ritual on its own kind, '+JSON.stringify(tg));
  /* the week's two arrows are presses at the tap floor, named for a screen
     reader, and the date between them is a value */
  const dh=await pg.evaluate(()=>[...document.querySelectorAll('#rit .r9-wh [data-act="wk"]')].map(b=>({nm:b.getAttribute('aria-label'), tag:b.tagName,
   w:Math.round(b.getBoundingClientRect().width), h:Math.round(b.getBoundingClientRect().height)})));
  ok(dh.length===2&&dh.every(b=>b.tag==='BUTTON'&&b.w>=44&&b.h>=44)&&dh[0].nm==='Week before'&&dh[1].nm==='Week after',
   'FT35: '+tag+'the week before and the week after are two presses at the tap floor, each named, '+JSON.stringify(dh));
  /* the Library counts by kind what this load can take, worked out here off
     the practice table, the tier and the kind map */
  const ls=await pg.evaluate(async()=>{const st=ritRead(), tier=st.c&&st.c.tier||1;
   const want={}; PRACTICE.filter(p=>p.tier<=tier&&(p.k!=='refine'||rqOpen())).forEach(p=>{const k=RIT_KIND_OF[p.k]||'med'; if(k!=='aff'&&k!=='msr')want[k]=(want[k]||0)+1;});
   const got={}; document.querySelectorAll('#flowleft .r9-lib').forEach(r=>{got[r.getAttribute('data-id')]=+r.querySelector('.r9-cnt').textContent;});
   document.getElementById('ritnew').click(); await new Promise(z=>setTimeout(z,150));
   const P=document.getElementById('rit9pop'), add=P&&P.querySelector('[data-act="r9-add"]'), r=add?add.getBoundingClientRect():null;
   const reach=!!r&&r.top>=0&&r.bottom<=innerHeight+0.5&&r.left>=0&&r.right<=innerWidth+0.5;
   if(P)P.querySelector('.r9-ghost').click();
   return {want, got, reach};});
  ok(JSON.stringify(Object.keys(ls.want).sort().map(k=>[k,ls.want[k]]))===JSON.stringify(Object.keys(ls.got).sort().map(k=>[k,ls.got[k]])),
   'FT35: '+tag+'the Library counts every practice this load can take, by kind, worked out here, '+JSON.stringify(ls));
  ok(ls.reach,'FT35: '+tag+'open, New ritual keeps Add to my week inside the screen, '+JSON.stringify(ls));
  }catch(e){ok(false,'FT35: '+tag+'the group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'FT35: '+tag+'no page errors, '+err.join(' | '));
  await pg.close();
 }

 /* ---- FT37: the ritual bank, ui/ritbank.js, 20 November ----
    One Called for card, one pop-up and one writer. Each check below is read
    off the store and the record, never off the page's own answer to the
    question being checked: a plan's days are its on and ex lists, a block is
    a sash on the week, and a refusal is the status line with nothing
    written. Both widths, because the pop-up's When is seven presses on a row
    and the floor that row is held to is the phone's. */
 for(const [W,H] of [[1600,1000],[390,844]]){
  const phone=W<600, tag='@'+W+' ';
  const pg=await newPage({viewport:{width:W,height:H},hasTouch:phone,isMobile:phone});
  const err=[]; pg.on('pageerror',e=>err.push(e.message));
  try{
  await pg.goto(FILE,{waitUntil:'load'}); await booted(pg); await pg.waitForTimeout(400);
  /* the person: their own profile, the three stories FT30 writes so the
     reading names challenges, two avatar lines so the goal card has its held
     pattern sentence, nothing running and nothing set */
  const seed=async()=>pg.evaluate(async()=>{
   loadP(0); CURP.rituals=[]; ritPlanPut([]); CURP.practice.sched=[];
   try{STORE.set(RIT_SCHED_KEY,'{}'); STORE.set(RIT_MORE_KEY,'{}');}catch(e){}
   if(!(CURP.stories||[]).length)['I am terrified of being abandoned and I panic and cannot breathe. My chest is tight.',
    'I feel worthless and ashamed, I am never enough, I am a failure.',
    'I am scared all the time and my legs shake.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
   CURP.avatar=avatarBlank(); CURP.avatar.built=true; CURP.avatar.at=new Date().toISOString();
   CURP.avatar.pairs=[{be:'I speak up calmly in the room',notbe:'I feel worthless and ashamed, I am never enough'}]; pSave();
   RIT.sel={}; RIT.order=[]; RIT.add=false; RIT.edit=null; RIT.wk=0; RIT.pop=null; sheetShut(); setTab(TAB.RITUAL); ritRender();
   await new Promise(r=>setTimeout(r,200));});
  await seed();
  const w=ms=>pg.waitForTimeout(ms||200);
  /* the card's name is the press that opens the pop-up, from the keyboard
     too, and the pop-up carries When: seven days, Every day, Weekdays, Any
     time and a time, and the four repeats, every press at the tap floor */
  /* ROUND 9: the call is a row in the left rail's Rituals, its name the
     press that opens the pop-up */
  const card=await pg.evaluate(()=>{const n=document.querySelector('#flowleft .r9-sug [data-act="r9-bank"]'), x=n?RIT.sug[+n.getAttribute('data-id')]:null;
   return {n:(RIT.sug||[]).length, press:!!n&&n.tagName==='BUTTON', nm:x?(x.re?x.re.to:x.p.nm):'', face:n?n.querySelector('.r9-rnm').textContent:'', k:x?x.k:null};});
  await pg.focus('#flowleft .r9-sug [data-act="r9-bank"]'); await pg.keyboard.press('Enter'); await w();
  /* ONE REPEAT BAND, 20 November, his "those are all describing one
     system": Repeat and For are two dropdowns, the seven days one bar, and
     the time one press under the When icon, drawn hidden until then. The
     words are read off the dropdowns' own options, and the floor is held on
     every press a person can see, before and after When is opened. */
  const popRead=()=>pg.evaluate(()=>{const c=document.getElementById('sheet-card'), wh=c.querySelector('#rv-pwhen');
   const all=wh?[...wh.querySelectorAll('button,input,select')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0&&r.height>0;}):[];
   return {open:!document.getElementById('sheet').hidden, days:wh?wh.querySelectorAll('.rv-rd').length:0,
    words:wh?[...wh.querySelectorAll('select')].map(s=>[...s.options].map(o=>o.text)):[], time:!!(wh&&wh.querySelector('#rv-pat')),
    any:!!(wh&&[...wh.querySelectorAll('.rv-rq')].some(b=>b.textContent==='Any time'&&b.getBoundingClientRect().width>0)),
    small:all.filter(e=>{const r=e.getBoundingClientRect(); return r.height<44||r.width<44;}).length, seen:all.length,
    wide:c.getBoundingClientRect().right<=innerWidth+1&&document.documentElement.scrollWidth<=innerWidth+1&&(!wh||wh.querySelector('.rv-rcd').scrollWidth<=wh.querySelector('.rv-rcd').clientWidth),
    head:(c.querySelector('.sh-h')||{}).textContent||''};});
  const pop=await popRead();
  await pg.evaluate(()=>{const b=document.querySelector('#sheet-card [data-sh="rc-pop"][data-v="when"]'); if(b)b.click();}); await w(80);
  const popW=await popRead();
  await pg.evaluate(()=>{const b=document.querySelector('#sheet-card [data-sh="rc-pop"][data-v="when"]'); if(b)b.click();}); await w(80);
  ok(card.n>0&&card.press&&card.face===card.nm&&pop.open&&pop.head===card.nm&&pop.days===7&&pop.time&&!pop.any&&popW.any&&pop.small===0&&popW.small===0&&pop.wide&&popW.wide
    &&JSON.stringify(pop.words)===JSON.stringify([['Once','Every day','Weekdays','Set days'],['1 week','2 weeks','3 weeks','4 weeks','No end']]),
   'FT37: '+tag+'a call\'s name is a press, reached from the keyboard, that opens the pop-up with Repeat and For, seven days and a time under When, every press at the tap floor and nothing past the screen, '+JSON.stringify({card,pop,popW}));
  /* A SECOND DAY KEEPS THE FIRST, the defect the bank was built to close:
     Tuesday for a week, then the same practice on Thursday, by presses */
  /* the presses go through the element and not a hit test, as FT35's do: on
     a phone the product's status line and the keep notice sit over the
     bottom of every sheet while they show, which is the shell's and not this
     pop-up's, and the floors above are what hold the presses' size */
  const tap=async sel=>{await pg.evaluate(q=>{const b=document.querySelector(q); if(!b)throw new Error('no '+q); b.click();},sel); await w(60);};
  const type=async v=>{await pg.evaluate(v=>{const t=document.getElementById('rv-pat'); t.value=v; t.dispatchEvent(new Event('input'));},v); await w(40);};
  const sel=async(a,v)=>{await pg.evaluate(([a,v])=>{const s=document.querySelector('#sheet-card select[data-sh="'+a+'"]'); if(!s)throw new Error('no '+a);
   s.value=String(v); s.dispatchEvent(new Event('change',{bubbles:true}));},[a,v]); await w(60);};
  const pick=async(days,rep,at)=>{
   await sel('rc-rep','all');
   for(const d of [0,1,2,3,4,5,6].filter(x=>days.indexOf(x)<0))await tap('#sheet-card .rv-rd[data-d="'+d+'"]');
   if(rep===1)await sel('rc-rep','once'); else await sel('rc-for',rep);
   await type(at||'');};
  await pick([1],7,''); await tap('#sheet-card [data-sh="badd"]'); await w();
  const one=await pg.evaluate(k=>ritPlans().filter(p=>p.steps[0]===k).map(p=>({on:p.on,days:p.days})),card.k);
  await pg.evaluate(k=>{const x=(RIT.sug||[]).find(s=>s.k===k)||{k:k,p:ritPr(k),seats:[],why:[],rel:null}; ritBankOpen({t:'sug',x:x});},card.k); await w();
  await pick([3],7,'24:00'); await tap('#sheet-card [data-sh="badd"]'); await w();
  const bad={say:await pg.evaluate(()=>(document.getElementById('status')||{}).textContent||''),
   plans:await pg.evaluate(k=>JSON.stringify(ritPlans().filter(p=>p.steps[0]===k).map(p=>[p.on,p.at])),card.k), open:await pg.evaluate(()=>!document.getElementById('sheet').hidden)};
  await type('7:5'); await tap('#sheet-card [data-sh="badd"]'); await w();
  const bad2=await pg.evaluate(()=>(document.getElementById('status')||{}).textContent||'');
  await type('07:30'); await tap('#sheet-card [data-sh="badd"]'); await w();
  const two=await pg.evaluate(k=>ritPlans().filter(p=>p.steps[0]===k).map(p=>({on:p.on,at:p.at,n:ritPlans().length})),card.k);
  ok(JSON.stringify(one)===JSON.stringify([{on:[1],days:7}])&&two.length===1&&JSON.stringify(two[0].on)===JSON.stringify([1,3])&&two[0].at==='07:30',
   'FT37: '+tag+'a practice put on Tuesday and then on Thursday keeps both days, one plan, and carries the time it was given, '+JSON.stringify({one,two}));
  ok(/^"24:00" is not a time of day/.test(bad.say)&&/Nothing changed/.test(bad.say)&&bad.plans===JSON.stringify([[[1],null]])&&bad.open
    &&/^"7:5" is not a time of day/.test(bad2),
   'FT37: '+tag+'24:00 and 7:5 are refused by name, nothing is written and the pop-up stays open with what was chosen, '+JSON.stringify({bad,bad2}));
  /* ROUND 9, ruling 278, intended change: the comp's rows are presses and
     not drag sources, and the week takes no drop, so the two drag checks of
     20 November became the two presses that do what the drop did. A call's
     + puts it on the week every day for a week, and a running ritual's row
     picks it into Accountability. Held at 1600, where the drag was. */
  await seed();
  if(!phone){
   const plus=await pg.evaluate(async()=>{const b=document.querySelector('#flowleft .r9-sug [data-act="r9-sugadd"]'); if(!b)return null;
    const x=RIT.sug[+b.getAttribute('data-id')], n0=ritPlans().length; b.click(); await new Promise(r=>setTimeout(r,250));
    const st=ritRead(), days=[]; for(let d=st.today;d<st.today+7;d++)if(ritWeekDay(d,st).some(s=>s.nm===x.p.nm))days.push(d-st.today);
    return {nm:x.p.nm, n:ritPlans().length-n0, days, sheet:!document.getElementById('sheet').hidden};});
   ok(!!plus&&plus.n===1&&JSON.stringify(plus.days)==='[0,1,2,3,4,5,6]'&&!plus.sheet,
    'FT37: '+tag+'a call\'s + writes one plan that is on all seven days of the week, and opens no pop-up, '+JSON.stringify(plus));
   const row=await pg.evaluate(async nm=>{const r=[...document.querySelectorAll('#flowleft .r9-row')].find(x=>(x.querySelector('.r9-rnm')||{}).textContent===nm);
    if(!r)return null; r.querySelector('.r9-rowb').click(); await new Promise(z=>setTimeout(z,200));
    return {sum:(document.querySelector('#flowside .r9-snm')||{}).textContent, lit:!!r.querySelector('.r9-plx'),
     kept:!!document.querySelector('#flowside .r9-kept:not([disabled])')};},plus&&plus.nm);
   ok(!!row&&row.sum===(plus&&plus.nm)&&row.lit&&row.kept,
    'FT37: '+tag+'its row is lit as running, and pressing it picks it into Accountability with Kept today live, '+JSON.stringify(row));
   await pg.evaluate(()=>{sheetShut(); RIT.pop=null;}); await seed();}
  /* SOURCE AI'S OWN SENTENCES WEAR ITS MARK, the 15 November ruling: the
     reasons, the goal's held pattern sentence, a challenge's who line. Each
     carries the one mark (srcMark) and the src-ai treatment, and the
     person's own avatar line carries neither */
  /* the reasons are in the pop-up the card's name opens since D-4, under
     Why here, so they are read there; the pop-up is shut again after */
  const ai=await pg.evaluate(async()=>{
   const n=document.querySelector('#flowleft .r9-sug [data-act="r9-bank"]'); if(n)n.click();
   await new Promise(r=>setTimeout(r,150));
   const marked=e=>e.classList.contains('src-ai')&&!!e.querySelector('.src-mk[aria-label="SeaQ"][data-tip]');
   const why=[...document.querySelectorAll('#sheet-card .rv-pwl li')], whyN=why.length, whyOk=why.every(marked);
   sheetShut(); RIT.pop=null;
   /* 21 November: the Today list's challenge rows and the Goal card left the
      stage, so a challenge's who line is read in its pop-up and the goal's
      held pattern sentence in the Goal tile's pop-up */
   const who=[];
   for(const c of ritChallenge(ritRead())){ritBankOpen({t:'chal', id:'ch:'+c.id});
    who.push(...[...document.querySelectorAll('#sheet-card .src-ai')].filter(e=>/^Who it answers/.test(e.textContent.replace(/^\W+/,''))||/Who it answers/.test(e.textContent)).map(marked));
    sheetShut(); RIT.pop=null;}
   /* round 9: no goal tile on the page (FT19), so the goal's pop-up is
      opened the way its tile did */
   ritBankOpen({t:'goal'}); await new Promise(r=>setTimeout(r,150));
   const goal=[...document.querySelectorAll('#sheet-card .rv-c-goal .rv-why-p')].filter(p=>/holding on to|stands in the way/.test(p.textContent));
   const own=[...document.querySelectorAll('#sheet-card .rv-c-goal .rv-why-be')].every(e=>!e.closest('.src-ai')&&!e.querySelector('.src-mk'));
   const goalN=goal.length, goalOk=goal.every(marked);
   sheetShut(); RIT.pop=null;
   return {why:whyN, whyOk, who:who.length, whoOk:who.every(Boolean), goal:goalN, goalOk, own};});
  ok(ai.why>0&&ai.whyOk&&ai.who>0&&ai.whoOk&&ai.goal>0&&ai.goalOk&&ai.own,
   'FT37: '+tag+'the why-here reasons, the goal\'s held pattern sentence and every challenge\'s who line carry the SeaQ mark and treatment, and the avatar\'s own line does not, '+JSON.stringify(ai));
  /* AFFIRMATIONS AND CHALLENGES ON THE WEEK, and IF I MISS. The clock on a
     challenge opens its pop-up; Agree with the default writes the row and
     its If I miss; the week carries its blocks; with three set days gone
     unmarked the offer is one neutral press, the why question first in the
     pop-up, and answering it closes the offer. None of it touches the
     record or the streak, and nothing is drawn red. */
  await seed();
  const ch=await pg.evaluate(async()=>{
   const w=ms=>new Promise(r=>setTimeout(r,ms||150));
   const rec0=JSON.stringify(CURP.rituals), L0=JSON.stringify(ladderRead(CURP,Date.now()).streak);
   /* ROUND 9: a challenge's tile picks it into Accountability, and the ring
      beside its name there opens the challenge's own pop-up */
   const b=document.querySelector('#rit .r9-tile[data-act="r9-pick"]'); if(!b)return {none:true};
   const id='ch:'+b.getAttribute('data-id').slice(2); b.click(); await w();
   document.querySelector('#flowside [data-act="r9-open"]').click(); await w();
   const c=document.getElementById('sheet-card'), miss=c.querySelector('#rv-pmiss');
   const opts=miss?[...miss.querySelectorAll('[data-sh="pmk"]')].map(x=>[x.textContent,x.getAttribute('aria-checked')]):[];
   c.querySelector('[data-sh="bagree"]').click(); await w();
   const row=ritSchedOf(id), st=ritRead();
   const week=[0,1,2,3,4,5,6].map(i=>ritWeekDay(st.today+i,st).some(s=>s.sc&&s.sc.id===id));
   const none0=document.querySelectorAll('#flowleft [data-act="miss-why"],#rit [data-act="miss-why"]').length;
   /* nine set days gone unmarked: one offer, never three */
   /* the rows are on the record since 21 November (practice schema 2), so the nine days are set back there */
   CURP.practice.sched.forEach(r=>{if(r.id===id)r.from=ritDayIso(st.today-9);}); pSave(); ritRender(); await w();
   /* round 9: the offer rides the challenge's row in the left rail */
   const offers=[...document.querySelectorAll('#flowleft [data-act="miss-why"],#rit [data-act="miss-why"]')];
   const col=offers[0]?getComputedStyle(offers[0]):null, red=col?[col.color,col.backgroundColor,col.borderColor].some(v=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(v); return m&&+m[1]>170&&+m[2]<90&&+m[3]<90;}):false;
   if(offers[0])offers[0].click(); await w();
   const pc=document.getElementById('sheet-card'), first=pc.querySelector('.rv-pop>:not(.rv-shh)');
   const whyFirst=!!first&&first.classList.contains('rv-mwhy')&&document.activeElement&&document.activeElement.id==='rv-mwhy';
   pc.querySelector('[data-sh="bwhy"]').click(); await w();
   const empty=(document.getElementById('status')||{}).textContent||'';
   document.getElementById('rv-mwhy').value='Late shifts all week'; pc.querySelector('[data-sh="bwhy"]').click(); await w();
   const after={offers:document.querySelectorAll('#flowleft [data-act="miss-why"],#rit [data-act="miss-why"]').length, ans:(ritSchedOf(id).ans||[]).map(a=>a.why)};
   sheetShut(); RIT.pop=null;
   return {id, opts, row:row&&{miss:row.miss, days:row.days, on:row.on}, week, none0, offers:offers.length, red, whyFirst, empty, after,
    rec:JSON.stringify(CURP.rituals)===rec0, streak:JSON.stringify(ladderRead(CURP,Date.now()).streak)===L0};});
  ok(!ch.none&&JSON.stringify(ch.opts)===JSON.stringify([['Answer why','true'],['In my words','false']])&&ch.row&&ch.row.miss.k==='why'
    &&ch.week.every(Boolean)&&ch.none0===0,
   'FT37: '+tag+'a challenge taken on by Agree, with the default Answer why, is on every day of the week it was set for, and offers nothing until a day is missed, '+JSON.stringify(ch));
  ok(ch.offers===1&&!ch.red&&ch.whyFirst&&/Write a few words first/.test(ch.empty)&&ch.after.offers===0
    &&JSON.stringify(ch.after.ans)===JSON.stringify(['Late shifts all week'])&&ch.rec&&ch.streak,
   'FT37: '+tag+'nine set days missed is one offer, never red, the why question is first and an empty answer is refused, answering closes it, and the record and the streak are untouched, '+JSON.stringify(ch));
  /* the affirmation set gets days of its own the same way */
  const af=await pg.evaluate(async()=>{
   const w=ms=>new Promise(r=>setTimeout(r,ms||150));
   /* round 9: the affirmations are a row in the left rail's Rituals */
   document.querySelector('#flowleft .r9-rowb[data-act="aff-set"]').click(); await w();
   const rp=document.querySelector('#sheet-card select[data-sh="rc-rep"]'); rp.value='wk'; rp.dispatchEvent(new Event('change',{bubbles:true})); await w(80);
   document.querySelector('#sheet-card [data-sh="baff"]').click(); await w();
   const st=ritRead(), r=ritSchedOf('aff'), on=[];
   for(let d=st.today;d<st.today+7;d++)if(ritWeekDay(d,st).some(s=>s.sc&&s.sc.id==='aff'))on.push(ritWd(d));
   return {on:r&&r.on, week:on.sort(), lit:[...document.querySelectorAll('#flowleft .r9-row')].some(r=>(r.querySelector('.r9-rnm')||{}).textContent==='Affirmations'&&!!r.querySelector('.r9-plx'))};});
  ok(JSON.stringify(af.on)==='[0,1,2,3,4]'&&JSON.stringify(af.week)==='[0,1,2,3,4]'&&af.lit,
   'FT37: '+tag+'the affirmations set for weekdays sit on the five weekdays of the week, and their row is lit, '+JSON.stringify(af));
  /* and a deleted profile takes every key held under its id with it */
  const fg=await pg.evaluate(()=>{const id=CURP.id, has=k=>{try{return Object.prototype.hasOwnProperty.call(JSON.parse(STORE.get(k)||'{}'),id);}catch(e){return null;}};
   const onRec=(CURP.practice.sched||[]).length>0, before=[RIT_SCHED_KEY,RIT_MORE_KEY].map(has); const ok=accForget(id); return {onRec, before, after:[RIT_SCHED_KEY,RIT_MORE_KEY,RIT_KEY].map(has), ok};});
  /* the affirmation and challenge days and their answers are on the record since 21 November, so they go with the record itself; the old keys must hold nothing of it afterwards */
  ok(fg.ok&&fg.onRec&&fg.before[0]===false&&fg.after.every(v=>v===false),
   'FT37: '+tag+'the affirmation and challenge days ride the record, and deleting a profile leaves nothing of it under the old keys, '+JSON.stringify(fg));
  const cq=await pg.evaluate(()=>{const id='gone-1', rows=[HUB_SET_KEY,HUB_KEEP_KEY,HUB_AV_HELLO_KEY,HUB_TH_KEY], own=[ACH_LAST_KEY,CL_KEY];
   rows.forEach(k=>STORE.set(k,JSON.stringify({[id]:1,kept:1}))); own.forEach(k=>STORE.set(k+id,'x'));
   const ok=accForget(id); return {ok, rows:rows.map(k=>STORE.get(k)), own:own.map(k=>STORE.get(k+id)||'')};});
  ok(cq.ok&&cq.rows.every(v=>v==='{"kept":1}')&&cq.own.every(v=>v===''),
   'FT37: '+tag+'and nothing CQ or Achievements kept under its id stays, another profile untouched, '+JSON.stringify(cq));
  }catch(e){ok(false,'FT37: '+tag+'the group threw, '+String(e.message).split('\n')[0]);}
  ok(err.length===0,'FT37: '+tag+'no page errors, '+err.join(' | '));
  await pg.close();
 }
 /* ---- FT15: the rules and the gates are one list ---- */
 {
  const md=fs.readFileSync(path.join(__dirname,'..','DESIGN-flow-tools.md'),'utf8');
  const tdd=fs.readFileSync(path.join(__dirname,'..','ATUNED-practice-ritual-accountability-trace-graph-TDD.md'),'utf8');
  const src=fs.readFileSync(__filename,'utf8');
  const rules=[...md.matchAll(/^### (FT\d+)\./gm)].map(m=>m[1]);
  /* a rule's gate line is `Gate:` and names this file, so a rule written with no gate fails here */
  const bare=rules.filter(id=>{
   const at=md.indexOf('### '+id+'.'), nx=md.indexOf('\n### ',at+5), body=md.slice(at,nx<0?undefined:nx);
   return !/^Gate: .*tests\/flowtools\.js/m.test(body);});
  const gated=new Set([...src.matchAll(/'(FT\d+): /g)].map(m=>m[1]));
  const lost=rules.filter(id=>!gated.has(id)), orphan=[...gated].filter(id=>rules.indexOf(id)<0);
  ok(rules.length>0&&bare.length===0,'FT15: every rule in DESIGN-flow-tools.md names its gate, '+bare.join(', '));
  ok(lost.length===0&&orphan.length===0,
   'FT15: every rule has a check in this file and every check names a rule, rules with no check: '+lost.join(', ')+', checks with no rule: '+orphan.join(', '));
  /* FT38, the centre and the rail, 21 November: its page is gated by
     tests/ritweek.js; the one part read here, headless, is that every
     practice in the library has a kind from the four, by hand */
  {const vm=require('vm'), c={console}; vm.createContext(c);
   vm.runInContext(fs.readFileSync(path.join(__dirname,'..','engine.js'),'utf8')+';this.__P=PRACTICE;',c);
   const m=fs.readFileSync(path.join(__dirname,'..','atuned_src','ui','ritweek.js'),'utf8').match(/var RIT_KIND_OF=(\{[\s\S]*?\});/);
   const K=m?vm.runInNewContext('('+m[1]+')'):{}, bad=c.__P.filter(x=>['aff','act','med','rel'].indexOf(K[x.k])<0).map(x=>x.k);
   ok(!!m&&c.__P.length>0&&bad.length===0,'FT38: every practice in the library has a kind from the four, none missing: '+bad.join(', '));}
  ok(/DESIGN-flow-tools\.md/.test(tdd)&&/tests\/flowtools\.js/.test(tdd),
   'FT15: the practice TDD links the Flow rules and names the gate file');
 }
}
module.exports={flowGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const {FULL_SIGHT}=require('./seed.js');
 (async()=>{
  const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);
  let PASS=0,FAIL=0;
  const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
  /* the Field's own left column starts shut on his ruling, and a gate that
     wants to read the rails opens it. Flow's column has its own key and its
     own default, so this says nothing about Flow. */
  const LCOL=`try{if(localStorage.getItem('lcol')===null)localStorage.setItem('lcol','open');}catch(e){}`;
  browser.newPage=(orig=>async function(...a){
   const pg=await orig.apply(this,a); await pg.addInitScript(LCOL); await pg.addInitScript(FULL_SIGHT); return pg;})(browser.newPage);
  const booted=async p=>{try{await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:12000});}catch(e){}
   try{await p.waitForTimeout(600); await p.evaluate(()=>{if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose();});
    await p.waitForTimeout(120);}catch(e){}};
  await flowGate(browser,FILE,ok,booted);
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);
 })();
}
