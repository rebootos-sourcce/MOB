/* ============================================================
   THE JOURNAL'S FULL VIEW. THE CRISIS DOOR ONCE LIVED INSIDE IT; REMOVED
   11 NOVEMBER, his ruling, "if you can't fix it in 1 batch, turn it off
   in 1 batch." crisisBtn/crisisReachBtn (atuned_src/ui/crisis.js) print
   nothing now; Phase 0 and item 6 below check absence where they used to
   check real pointer presses reached the door.
   node tests/stfull.js, and called from tests/functional.js so a full run
   holds it through the same code.

   THE RULING. 2 November, his words: "use a left menu and the right menu",
   for the Journal's Full view only (DECISIONS.md). Dashboard (#stdash) sets
   STV.dash, ui/storyui.js writes body.st-full from it, the shell gives #lcol
   back to the Journal carrying #stleft and nothing else, and ui/stdash.js
   paints Energy into it off this story's parseStory bands.

   EVERY PRESS IS A REAL POINTER PRESS. Playwright's click refuses a target
   that is hidden, off the screen, moving, or covered by something else at
   the point it would press, so a click that lands is itself the proof the
   control is reachable, and a click that times out fails here by name.
   Both widths, because the phone stacks the rails under the stage.

   DISCOVER SPLIT IN TWO, 27 November, his ruling: Journal and Imprints. The
   Journal is always what Full was (STV.dash starts true and #stdash is not
   drawn), it carries Source AI and the imprints and nothing else, and its
   left rail starts shut on every load (LCOLS_OPEN, ui/ui.js) and is opened
   by its own fold. So item 1 is the landing, item 2 is the fold opening the
   rail, and the old item 9, Dashboard back to Simple, has no door left to
   press and is gone.

   THE DOOR IS BACK, 30 November, his words: "After the intro animation, it
   should land on the mini dashboard... So bring that mini dashboard button
   back." STV.dash starts false again and #stdash is drawn, so item 1 lands
   on Simple and presses the door into Full before everything below it.

   WHAT IT HOLDS
     1  the Journal lands on the mini dashboard (Simple) with the Dashboard
        door; a real press on it opens Full with chat on, the door reading
        Minimize, the two cards and nothing else, and the left rail shut with
        nothing stored (30 November, the door restored on his word)
     2  the fold opens the rail: the left column back, #stleft the only
        thing in it but its fold
     3  Energy draws all seven seats with no story too, icon only, every
        one at rest brightness, 13 November's reversal of the no-pill
        silence a sentence used to hold here
     4  with a story, all seven seats Root to Crown, each figure the 'atom'
        percent of min(10, bands/3), the dash where a seat is untouched, and
        the same number the Journal's own chart springs to (STSEAT)
     5  PHASE 0: in Full with chat on, no crisis door anywhere, not on the
        page and not in the profile menu, and no panel host exists
     6  and switching the profile leaves no safety line and no door on a
        record that never wrote one (the door check here is now always
        absence; the line itself still moves correctly)
     7  leaving the tab clears the rail and the class; coming back draws
        both again, with the rail still open from item 2 (one load)
     8  the fold shuts and reopens the rail, writes no stored answer, and
        moves nothing on the Field's own key; a reload shuts it again
        (1600 only, where the column sits beside the stage)
    10  a profile change in Full leaves none of the last person's words, rail,
        page text or parse on screen, writes nothing onto the new
        record, brings the words back on the way home, drops the last
        commit's credit and its safe line, and the fold reopening runs no
        fade on the rail
   ============================================================ */
const path=require('path');

const STORY='My chest was tight and I felt scared when he shouted at me. I was angry and ashamed after.';
const WIDTHS=[[1600,1000,'desktop'],[390,844,'phone']];

async function press(p,sel,ok,what){
 /* setTab hands focus to the tab's own button, and a focused tab opens its
    title as a tip, which since 27 November (two Discover doors on the bar)
    can lie over the Journal's fold. A person pressing anything below the bar
    has left it, so a tab button's focus is put down first. */
 try{ await p.evaluate(()=>{if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#tabbar'))document.activeElement.blur();});
  await p.waitForTimeout(150); }catch(e){}
 try{ await p.click(sel,{timeout:5000}); return true; }
 catch(e){ ok(false,what+': '+sel+' could not be pressed, '+String(e.message).split('\n')[0]); return false; }}
/* REFLECT, 4 December: the Dashboard icon left the Story tab and the bar's
   Reflect door opens Full. Pressed on the bar where the bar shows it; on a
   phone the bar is folded, so it is the setTab that door makes. */
async function reflect(p,ok,what){
 if(await p.evaluate(()=>{const b=document.querySelector('#tabbar .tabtop[data-tabk="'+TAB.REFLECT+'"]'); return !!(b&&b.offsetParent);}))
  return press(p,'#tabbar .tabtop[data-tabk="17"]',ok,what);
 await p.evaluate(()=>setTab(TAB.REFLECT)); return true;}

async function stFullGate(browser,FILE,ok,booted){
 for(const [w,h,wn] of WIDTHS){
  const p=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(FILE); await booted(p);
  const at=wn+': ';

  /* 1. landing: the mini dashboard, then Dashboard pressed: Full, two cards,
     the rail shut. THE DOOR IS BACK, 30 November, his words: "After the intro
     animation, it should land on the mini dashboard. If I press the dashboard
     button, it takes me to my normal journal and imprints. So bring that mini
     dashboard button back." From 27 to 30 November this item held the
     opposite, Full on landing and no door, which was the defect. */
  const m0=await p.evaluate(async()=>{
   loadP(0); setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,320));
   const d=document.getElementById('stdash');
   return {dash:STV.dash, full:document.body.classList.contains('st-full'),
    simple:!!document.querySelector('#stflow.st-simple'),
    door:d?d.getAttribute('aria-label'):null, on:d?d.classList.contains('on'):null};});
  ok(m0.dash===false&&!m0.full&&m0.simple,at+'the Journal lands on the mini dashboard, Simple, '+JSON.stringify(m0));
  /* OVERRIDDEN, 4 December, his words: "Story is going to be our mini
     dashboard. This is going to be purely conversational... we're going to
     get rid of the dashboard icon." The door is Reflect on the bar now. */
  ok(m0.door===null,at+'and carries no Dashboard icon, Reflect on the bar is the door, '+JSON.stringify(m0));
  await reflect(p,ok,at+'the Reflect door, to open the journal and the imprints');
  const s0=await p.evaluate(async()=>{
   await new Promise(r=>setTimeout(r,320));
   const lc=document.getElementById('lcol');
   return {chat:STV.chat, dash:STV.dash, full:document.body.classList.contains('st-full'),
    simple:!!document.querySelector('#stflow.st-simple'), shut:document.body.classList.contains('lshut'),
    key:STORE.get('lcols')||null, lcol:getComputedStyle(lc).display,
    cols:[...document.querySelectorAll('#stflow>*')].map(e=>e.className.split(' ')[0]).join(','),
    gone:['stmini6','strel','stbank','stvault','zfold','rowfold'].filter(id=>document.querySelector('#story #'+id)),
    hasHost:!!document.getElementById('stleft'), plate:!!document.querySelector('#j3host .st-colb'),
    doorShown:(function(){const d=document.getElementById('stdash');return !!(d&&d.getClientRects().length);})()};});
  /* NO MINIMIZE ON THE MAIN DASHBOARD, 4 December, his words: "On the main
     dashboard, we want to get rid of the minimize icon." This item used to
     assert the pressed door read Minimize; it now asserts nothing of it is
     on the screen (shell/head.html, body.st-full #stdash). */
  ok(s0.hasHost&&!s0.doorShown,at+'the Journal carries #stleft in the shell and no Minimize door is on the Dashboard, '+JSON.stringify(s0));
  ok(s0.chat===true&&s0.dash===true&&s0.full&&!s0.simple,at+'Dashboard opens Full with chat on, '+JSON.stringify(s0));
/* JOURNAL ROUND 3, 21 December (rules 261 to 266 and 284, "Let's ship it"): the page is the approved comp now, so the
     lines below that pinned the old design are the new design's own (tests/journal3.js holds the comp's measurements). */
  ok(s0.cols==='st-colw'&&s0.plate&&s0.gone.length===0,at+'the flow is Source AI\'s card, and the imprints card is the right plate, and nothing else, '+JSON.stringify({cols:s0.cols,plate:s0.plate,gone:s0.gone}));
  ok(!s0.shut&&s0.key===null&&s0.lcol==='flex',at+'and the left rail lands open, nothing stored, '+JSON.stringify(s0));
  /* the fold items below start from a shut rail, which is one press from where the page lands */
  await press(p,'#lfold',ok,at+'the Journal\'s fold, to shut the rail it landed open');
  await p.waitForTimeout(250);

  /* 2. The fold opens the rail. The heading is sampled from the press on, because the
     first cut of this rail was drawn, blinked out about 900 ms later under the
     left rail's first sight entrance (ui/railmotion.js), and came back: text
     present the whole time, so a check on the text alone passed it. */
  await press(p,'#lfold',ok,at+'the Journal\'s fold, to open its rail');
  /* the press itself only redraws the Journal; the entrance runs from the next
     render(), which any next event makes (a turn landing, a profile change).
     This gate's first cut sampled without it and passed the blinking build. */
  const blink=await p.evaluate(async()=>{const out=[]; render(); const t0=performance.now();
   for(const ms of [60,300,600,900,1200,1500]){
    await new Promise(r=>setTimeout(r,Math.max(0,ms-(performance.now()-t0))));
    const e=document.getElementById('st-energy-h'); out.push(e?+(+getComputedStyle(e).opacity).toFixed(2):-1);}
   return out;});
  ok(blink.every(v=>v===1),at+'the Energy heading is on screen from the press on and never blinks out, opacity '+blink.join(','));
  const s1=await p.evaluate(()=>{
   const lc=document.getElementById('lcol'), lp=document.getElementById('lpanel'), sl=document.getElementById('stleft');
   const b=lc.getBoundingClientRect(), r=sl.getBoundingClientRect();
   const shown=[...lp.children].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.id||e.className);
   return {dash:STV.dash, chat:STV.chat, full:document.body.classList.contains('st-full'),
    /* .st-colx split in two, 10 November: Imprints/Bank is .st-colb and
       Release is .st-colz now (ui/storyui.js), his own four-column
       mock-up round, so those are the two extra columns Dashboard mode
       brings in beside the chat, not the one .st-colx used to be. */
    simple:!!document.querySelector('#stflow.st-simple'),
    cols:!!document.querySelector('#stflow .st-colz'),
    lcol:getComputedStyle(lc).display, lw:Math.round(b.width), rw:Math.round(r.width), rh:Math.round(r.height),
    shut:document.body.classList.contains('lshut'), shown,
    grid:getComputedStyle(document.querySelector('.mid')).gridTemplateColumns};});
  ok(s1.dash&&s1.chat&&s1.full&&!s1.simple&&!s1.cols,at+'still Full with chat on, and no Release column, '+JSON.stringify({dash:s1.dash,chat:s1.chat,full:s1.full,simple:s1.simple,cols:s1.cols}));
  ok(s1.lcol==='flex'&&s1.rw>0&&s1.rh>0,at+'and the left column is open with the rail in it, '+JSON.stringify({lcol:s1.lcol,lw:s1.lw,rw:s1.rw,rh:s1.rh}));
  ok(!s1.shut,at+'the fold opened the Journal\'s left column');
  /* THE FOLD IS BACK, 17 November, OVERRIDDEN from the 10 November
     ruling kept below for the record: his new annotated screenshot
     names this exact control, "closes left if I click that left box."
     #lpanel's own shown list is #stleft and #lfold now, the same pair
     every other surface's own rail already shows.
     WHAT THIS REPLACED, 10 November, his words then: "the left menu,
     get rid of that close menu... merge that left menu into the full
     panel." */
  ok(s1.shown.length===2&&s1.shown.indexOf('stleft')>=0&&s1.shown.indexOf('lfold')>=0,
   at+'the rail is #stleft and its fold, nothing of the Field\'s, got '+s1.shown.join(','));
  /* 334 since 16 November: the rail is a card set into a grey frame now,
     and the 32 extra pixels are that frame's trim, so the tiles inside it
     keep their size (shell/head.html, the comment at this grid).
     AND THE INFO RAIL ON THE RIGHT, 29 November, his words: the right rail
     on every page "regardless of the section of the app". The row is the
     left rail, the stage, and the right column at 346, its 336 plus the 10
     this view takes off its own grid (shell/head.html, beside --rtrack). */
  /* OVERRIDDEN 19 December, the 300 / 760 / 300 frame (shell/head.html, THE
     FRAME): both rails are 300 design pixels and the gutter between is 16, at
     1440 exactly, and the owner's own pick scales them with the window, one
     design pixel being 1/1440 of it, held between .8 and 1.5 screen pixels
     and rounded to a whole pixel the way the tokens round. So the row is the
     rail plus its gutter on each side, both still exact, read from the same
     arithmetic the tokens do rather than typed as one width's numbers, which
     is how 334 and 346 went stale the day the frame moved. The right rail is
     open here, so --rtrack is the rail. */
  const fu=Math.min(1,Math.max(.8,w/1440)), rk=1+(370/300-1)*Math.max(0,Math.min(1,(w-1440)/480)), fside=Math.round(300*fu*Math.round(rk*1e4)/1e4)+Math.round(16*fu)+'px'; /* --f-u tops out at 1px and --rk widens the rails (rule 287), as the tokens do */
  /* CHANGED 21 December, owner ruling: Journal Today merged with Imprints, marked core theme. The right rail is the one Today
     column and is wider than the left: --rtrack is clamp(380px, 29.5vw, 560px) on the Journal (shell/head.html), plus the gutter. */
  const rside=Math.min(560,Math.max(380,w*.295))+Math.round(16*fu);
  if(wn==='desktop')ok(s1.grid.split(' ').length===3&&s1.grid.split(' ')[0]===fside&&Math.abs(parseFloat(s1.grid.split(' ')[2])-rside)<=1.5,
   at+'the row is the left rail, the stage and the Today column, '+fside+' 1fr '+rside.toFixed(1)+'px, got '+s1.grid);
  /* GREY, WITH A BORDER AND TRIM, 16 November, his words: "it should be
     gray... The left rail needs its border and trim. So it doesn't look
     like it's just black floating on black." The column's ground is
     #stage's own, the rail carries its own visible edge, and the rail's
     top and bottom line up with the cards in #stage beside it. */
  if(wn==='desktop'){
   const fr=await p.evaluate(()=>{
    const lp=getComputedStyle(document.getElementById('lpanel')), st=getComputedStyle(document.getElementById('stage'));
    const sl=document.getElementById('stleft'), c=getComputedStyle(sl), r=sl.getBoundingClientRect();
    const u=document.getElementById('stjr'), ur=u?u.getBoundingClientRect():null;
    return {lpBg:lp.backgroundColor, stBg:st.backgroundColor, bw:c.borderLeftWidth+' '+c.borderRightWidth+' '+c.borderTopWidth+' '+c.borderBottomWidth,
     bc:c.borderLeftColor, top:Math.round(r.top), utop:ur?Math.round(ur.top):null, gap:ur?Math.round(ur.left-r.right):null};});
   ok(fr.lpBg==='rgba(0, 0, 0, 0)',at+'the rail\'s column has no card of its own, it sits on the page\'s white as the comp draws it, '+JSON.stringify(fr));
   ok(fr.bw==='0px 0px 0px 0px',at+'the rail carries no box edge of its own, '+JSON.stringify(fr));
   ok(fr.utop!==null&&Math.abs(fr.top-fr.utop)<=1&&fr.gap>=10,at+'the rail lines up with Uni\'s card and stands clear of it, '+JSON.stringify(fr));}

  /* 3. ALL SEVEN, UNLIT, WITH NO STORY TOO, 13 November, reversing the 8
     November round just below: that round's own words, "I don't want the
     text. I only want the color. And a pill, almost like a light," first
     landed as no pill at all with no story, a whole sentence instead,
     "a hidden surface never sits in the document asserting a stale
     reading." His newest words asked for the opposite of the sentence
     half of that: "when nothing is loaded, I don't want to see this much
     text. I just want to see the icons and the panels unlit." stPillRow
     now always draws all seven, at their own rest brightness (--b, 0)
     when there is nothing to light, which is the tile's own resting look
     (see the header note at the top of ui/stdash.js) and not a reading
     the instrument did not take, since no number is printed either way. */
  const s2=await p.evaluate(()=>{const sl=document.getElementById('stleft');
   const pills=[...sl.querySelectorAll('#st-energy-ls .st-pl')];
   return {txt:ST_TEXT, none:!!sl.querySelector('#st-energy-none'),
    pillCount:pills.length,
    allDim:pills.every(function(r){return r.classList.contains('dim')&&!r.querySelector('.cp');}),
    head:(sl.querySelector('#st-energy-h')||{}).textContent};});
  ok(s2.txt.trim()===''&&s2.head==='Energy',at+'the rail opens on Energy, with no story written, '+JSON.stringify({txt:s2.txt,head:s2.head}));
  ok(!s2.none&&s2.pillCount===7&&s2.allDim,at+'and draws all seven seats as unlit icons, never a sentence, '+JSON.stringify(s2));

  /* 4. a story, all seven, as pills now. ORDER IS STRENGTH NOW, NOT ROOT TO
     CROWN, his own instruction: "arranged according to signal strength."
     So the check moves from an ordered sequence to a set (every band
     present once, whatever order) and a separate, real check that the
     order stPillRow actually drew is non-increasing by value. THE FIGURE
     IS IN THE TITLE NOW, not a visible .cr .v: "I only want the color...
     mouse is over it, they can see what's being lit up", so the hover
     text is checked against the same fmtPct('atom',v) figure the old
     visible text was. */
  const s3=await p.evaluate(t=>{
   ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh();
   const pills=[...document.querySelectorAll('#stleft #st-energy-ls .st-pl')];
   const want=BANDS.map(b=>{const v=Math.min(10,(ST_PARSED.bands[B2K[b]]||0)/3);return {b,v,f:fmtPct('atom',v)};});
   const byband={}; want.forEach(x=>byband[x.b]=x);
   const vals=pills.map(r=>byband[r.getAttribute('data-seat')].v);
   return {seats:pills.map(r=>r.getAttribute('data-seat')).slice().sort(), order:BANDS.slice().sort(),
    nonIncreasing:pills.map(r=>r.getAttribute('data-seat')).join()===BANDS.join(),
    titled:pills.every(r=>{var x=byband[r.getAttribute('data-seat')];
     return x.f!==PCT_DASH?r.title.indexOf(x.f)>=0:r.title.indexOf('nothing from this story')>=0;}),
    spring:want.every(x=>Math.abs(STSEAT[x.b].rdT-x.v)<1e-9),
    dash:want.filter(x=>x.f===PCT_DASH).length, lit:want.filter(x=>x.f!==PCT_DASH).length,
    /* NO MORE .lit CLASS, 9 November: the pill's brightness is a dial now
       (--b, 0 to 1, stBright in ui/stdash.js), not a switch, so "lit" is
       read off that dial rather than a class that no longer exists. */
    brightClass:pills.filter(r=>!r.classList.contains('dim')).length, litSeats:BANDS.filter(b=>j3Count('seat',b)>0).length,
    allTitled:pills.every(r=>!!r.title),
    none:!!document.querySelector('#st-energy-none')};},STORY);
  ok(s3.seats.join()===s3.order.join(),at+'with a story, all seven seats present, got '+s3.seats.join(','));
  ok(s3.nonIncreasing,at+'and the pills stand in the engine\'s own order, Root to Crown, as the comp draws them');
  ok(s3.titled,at+'each figure is the atom percent of min(10, bands/3), in the pill\'s own hover');
  ok(s3.brightClass>0&&s3.brightClass<7&&s3.brightClass===s3.litSeats,at+'a seat in a capture is not dim and carries its count, an untouched seat rests dim, '+s3.brightClass+' lit of '+s3.litSeats+' captured');
  ok(s3.spring,at+'and every pill reads the number the Journal\'s own chart springs to, STSEAT');
  ok(s3.allTitled&&!s3.none,at+'each pill carries its own hover sentence, and the silent line is gone');

  /* 5 and 6. REMOVED, 11 November: his ruling, "if you can't fix it in 1
     batch, turn it off in 1 batch." crisisBtn/crisisReachBtn (atuned_src/
     ui/crisis.js) return '' unconditionally now, so neither the profile
     menu's own row nor the Journal's own two doors print; #crisis is
     never created since crisisOpen() (called only from those gone
     buttons) never runs. This used to walk the door open by real presses,
     the panel's three numbers, each pressable, Talk it through from Full,
     and both Reach someone now doors it used to leave on screen; none of
     that is reachable any more, so this checks absence instead. Checked
     against the build before the removal, where this fails on finding
     the door. */
  await p.evaluate(()=>window.scrollTo(0,0));
  const pre=await p.evaluate(()=>({chat:STV.chat,dash:STV.dash,full:document.body.classList.contains('st-full'),
   own:[...document.querySelectorAll('#story [data-crisis]')].length}));
  ok(pre.chat&&pre.dash&&pre.full,at+'measured in Full with chat on, '+JSON.stringify(pre));
  ok(pre.own===0,at+'no crisis door anywhere in the Full Journal, '+pre.own+' found');
  await press(p,'#profbtn',ok,at+'the profile button');
  const row=await p.evaluate(()=>!document.querySelector('#profmenu [data-pmcrisis]'));
  ok(row,at+'no crisis row in the profile menu');
  await p.keyboard.press('Escape'); await p.waitForTimeout(120);
  const host=await p.evaluate(()=>!document.getElementById('crisis'));
  ok(host,at+'no panel host exists, nothing has ever created one');

  /* 7. leaving clears, returning redraws */
  const s4=await p.evaluate(async()=>{const o={};
   setTab(TAB.FIELD); render(); await new Promise(r=>setTimeout(r,260));
   o.offFull=document.body.classList.contains('st-full'); o.offLeft=document.getElementById('stleft').innerHTML;
   o.offRail=getComputedStyle(document.getElementById('stleft')).display;
   /* a shut column hides every section by the fold's own rule, which is the
      Field's default on a desktop with nothing in the store, so the section
      is read with the fold set aside for the one measurement */
   o.fieldShut=document.body.classList.contains('lshut');
   document.body.classList.remove('lshut');
   /* Root Energetics and not Energetic summary: SV18 hid the summary on his
      words, "Just hide it", so it reads none on every tab and can no longer
      say whether the Field's rail came back. Root Energetics leads it now. */
   o.fieldSec=getComputedStyle(document.querySelector('#lpanel .lsec[data-sec="energetics"]')).display;
   if(o.fieldShut)document.body.classList.add('lshut');
   setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,260));
   o.backFull=document.body.classList.contains('st-full'); o.backDash=STV.dash;
   o.backShut=document.body.classList.contains('lshut');
   o.backRows=document.querySelectorAll('#stleft #st-energy-ls .st-pl').length;
   return o;});
  ok(!s4.offFull&&s4.offLeft===''&&s4.offRail==='none',at+'leaving the Journal clears the rail and the class, '+JSON.stringify(s4));
  ok(s4.fieldSec!=='none',at+'and the Field\'s left rail is the Field\'s again, '+s4.fieldSec);
  ok(s4.backFull&&s4.backDash&&s4.backRows===7,at+'coming back in Full draws the class and all seven seats again, '+JSON.stringify(s4));
  ok(!s4.backShut,at+'and the rail opened in item 2 is still open, the same load, '+JSON.stringify(s4));

  /* 8. THE FOLD, AND NOTHING KEPT, 27 November. The Journal's rail folds
     under its own key since 17 November ("closes left if I click that left
     box"), and since the split of Discover it starts shut on every load and
     is never remembered: his ruling that Source AI and the imprints are
     the first thing seen every time (LCOLS_OPEN, ui/ui.js). Checked here:
     the rail is open from item 2, pressing the fold shuts it and writes
     nothing, a round trip to the Field leaves it shut and never touches the
     Field's own 'lcol' key, pressing it again opens it, and a reload shuts
     it again with nothing in the store. */
  if(wn==='desktop'){
   /* setTab hands focus to the tab's own button, and after item 6's Escape
      that focus is a keyboard one, so the Journal button's title opens as
      a tip, and since 27 November that button is on the bar over this
      corner: put focus down the way a pointer moving off the bar would */
   await p.evaluate(()=>{if(document.activeElement)document.activeElement.blur();});
   await p.mouse.move(800,600); await p.waitForTimeout(200);
   const k0=await p.evaluate(()=>({lcols:STORE.get('lcols')||null,lcol:STORE.get('lcol')||null,
     fold:getComputedStyle(document.getElementById('lfold')).display,
     shut:document.body.classList.contains('lshut')}));
   ok(k0.fold!=='none'&&!k0.shut,at+'the Journal\'s fold is there to press, the rail open, '+JSON.stringify(k0));
   await press(p,'#lfold',ok,at+'the Journal\'s own fold');
   await p.waitForTimeout(250);
   const k1=await p.evaluate(()=>({shut:document.body.classList.contains('lshut'),lcols:STORE.get('lcols')||null}));
   ok(k1.shut&&k1.lcols===null,at+'pressing it shuts the rail and stores nothing, '+JSON.stringify(k1));
   const k2=await p.evaluate(async()=>{const o={};
    setTab(TAB.FIELD); render(); await new Promise(r=>setTimeout(r,200));
    o.lcol=STORE.get('lcol')||null;
    setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,200));
    o.backShut=document.body.classList.contains('lshut'); o.lcols=STORE.get('lcols')||null;
    return o;});
   ok(k2.backShut&&k2.lcols===null&&k2.lcol===k0.lcol,
    at+'the shut rail survives the Field and back, and never writes the Field\'s own lcol key, '+JSON.stringify({k0,k2}));
   await p.evaluate(()=>{if(document.activeElement)document.activeElement.blur();});
   await p.mouse.move(800,600); await p.waitForTimeout(200);
   await press(p,'#lfold',ok,at+'the Journal\'s own fold, reopened');
   await p.waitForTimeout(250);
   const k3=await p.evaluate(()=>({shut:document.body.classList.contains('lshut'),lcols:STORE.get('lcols')||null}));
   ok(!k3.shut&&k3.lcols===null,at+'and pressing it again reopens the rail, still storing nothing, '+JSON.stringify(k3));
   await p.reload({waitUntil:'load'}); await booted(p);
   const k4=await p.evaluate(async()=>{loadP(0); setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,250));
    return {shut:document.body.classList.contains('lshut'),lcols:STORE.get('lcols')||null,dash:STV.dash};});
   ok(!k4.shut&&k4.lcols===null,at+'and a reload lands it open again, '+JSON.stringify(k4));
   /* A RELOAD LANDS ON THE MINI DASHBOARD, 30 November: STV.dash is never
      stored, so the Journal comes back Simple and the rail is the Full view's.
      The door is pressed to get back to it, the way a person would. */
   ok(k4.dash===false,at+'and a reload lands on the mini dashboard again, '+JSON.stringify(k4));
   await reflect(p,ok,at+'the Reflect door, after the reload');
   await p.waitForTimeout(250);
   await press(p,'#lfold',ok,at+'the Journal\'s own fold, open for what follows');
   await p.waitForTimeout(250);}

  /* 9, DASHBOARD BACK TO SIMPLE, IS GONE WITH ITS DOOR, 27 November: see
     the header. */
  await p.evaluate(()=>{window.scrollTo(0,0);ST_TEXT='';ST_PARSED=null;if(typeof stDraft==='function')stDraft();});

  /* 10. THE WORDS ARE THE OPEN RECORD'S, 3 November. The bug this holds was
     on atuned.world from PR #169: in Full, with a story on the Journal, the
     picker moved to another person and render() reached only stFieldPaint,
     which refreshed neither the words nor the Energy rail. S.who said Tomas
     and the rail, the conversation and ST_TEXT were byte for byte You's.
     The picker is moved by a real selectOption, which fires the same change
     event a person's choice does (ui/personas.js, loadP). force only skips
     the visibility wait, because at 390 the select sits behind its menu. */
  const MARK='he shouted at me';
  const a=await p.evaluate(async t=>{loadP(0); ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh();
   await new Promise(r=>setTimeout(r,650));
   const other=[...document.querySelectorAll('#psel option')].map(o=>o.value).find(v=>v!=='0');
   return {other, who:S.who, full:document.body.classList.contains('st-full'),
    rail:document.getElementById('stleft').innerHTML,
    rows:[...document.querySelectorAll('#stleft #st-energy-ls .st-pl')].map(e=>e.getAttribute('data-seat')+':'+e.title).join('|')};},STORY);
  ok(a.who===0&&a.full&&a.rows.split('|').length===7,at+'the switch is measured from You in Full with seven seats drawn, '+JSON.stringify({who:a.who,full:a.full,rows:a.rows}));
  await p.selectOption('#psel',a.other,{force:true});
  await p.waitForTimeout(300);
  const b=await p.evaluate(m=>({who:S.who, text:ST_TEXT, parsed:!!ST_PARSED,
   rail:document.getElementById('stleft').innerHTML,
   rows:document.querySelectorAll('#stleft #st-energy-ls .st-pl').length,
   allDim:[...document.querySelectorAll('#stleft #st-energy-ls .st-pl')].every(function(r){return r.classList.contains('dim');}),
   page:document.getElementById('story').textContent.indexOf(m)>=0,
   draft:(CURP&&CURP.story&&CURP.story.draft)||null,
   youDraft:(PROFILES[0]&&PROFILES[0].story&&PROFILES[0].story.draft)||null}),MARK);
  ok(b.who===+a.other&&b.text===''&&!b.parsed,at+'after the picker moves, the Journal holds none of the last person\'s words, '+JSON.stringify({who:b.who,text:b.text.slice(0,30),parsed:b.parsed}));
  ok(b.rail!==a.rail&&b.rows===7&&b.allDim,at+'and the Energy rail is the new person\'s, all seven unlit, not the last person\'s seven lit seats, '+JSON.stringify({rows:b.rows,allDim:b.allDim}));
  /* the pending imprints (impGhosts) read ST_PARSED, held null above. They
     are not counted here: on Tomas the story's addresses are already live,
     so the count reads 0 with or without the leak and would pass for the
     wrong reason. Measured: 5 on You, 0 on Tomas on the leaking build. */
  ok(!b.page,at+'and no text on the Journal carries the last person\'s story, '+JSON.stringify({page:b.page}));
  ok(b.draft===null&&b.youDraft===STORY,at+'the words stay on their own record and are not written onto the new one, '+JSON.stringify({draft:b.draft,you:!!b.youDraft}));
  await p.selectOption('#psel','0',{force:true});
  await p.waitForTimeout(300);
  const c=await p.evaluate(()=>({who:S.who, text:ST_TEXT,
   rows:[...document.querySelectorAll('#stleft #st-energy-ls .st-pl')].map(e=>e.getAttribute('data-seat')+':'+e.title).join('|')}));
  ok(c.who===0&&c.text===STORY&&c.rows===a.rows,at+'and back on You, the words and the same seven figures return, '+JSON.stringify({who:c.who,rows:c.rows,want:a.rows}));
  /* the last commit is a record's too: STV.lastT is what relPick credits a
     run to, so it may not survive into the next person's release */
  const d=await p.evaluate(async()=>{stCommit(); const k={lastT:STV.lastT, found:STV.lastFound.length};
   const s=document.getElementById('psel'); s.value=[...s.options].map(o=>o.value).find(v=>v!=='0');
   s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,200));
   return {before:k, lastT:STV.lastT, found:STV.lastFound.length};});
  ok(d.before.lastT!==null&&d.lastT===null&&d.found===0,at+'a commit\'s found imprints and its time do not carry to the next person, '+JSON.stringify(d));
  /* BUG #164: found!==STV.lastFound alone cannot tell "just committed, not
     yet released" from "already released, or never coming back to it", since
     stCommit stores the exact same object in both cases. The release panel
     must offer what was just written, and must stop offering it the moment
     a release actually runs against that entry, from any door. */
  await p.evaluate(async t=>{loadP(0); setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,200));
   ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh(); stRender(); await new Promise(r=>setTimeout(r,200));
   stCommit(); await new Promise(r=>setTimeout(r,250));},'My chest went tight and my stomach dropped when he yelled.');
  const f0=await p.evaluate(()=>({take:stRelModel().take.length, open:STV.lastOpen}));
  ok(f0.take>0&&f0.open===true,at+'right after Commit, the release panel offers what was just written, '+JSON.stringify(f0));
  const f1=await p.evaluate(()=>{var ids=stRelModel().take.map(function(n){return n.i;});
   relPick(ids,{story_t:STV.lastT}); var r={take:stRelModel().take.length, open:STV.lastOpen}; relClose(); return r;});
  ok(f1.take===0&&f1.open===false,at+'and once that entry has been released, the offer closes, '+JSON.stringify(f1));
  await p.evaluate(async t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh(); stRender(); await new Promise(r=>setTimeout(r,200));
   stCommit(); await new Promise(r=>setTimeout(r,250));},'My jaw was tight all morning and my shoulders would not drop.');
  const f2=await p.evaluate(()=>{var ids=stRelModel().take.map(function(n){return n.i;});
   relPick(ids,{mini:true,story_t:STV.lastT}); relClose();
   /* #strel draws on the Imprints page alone since 27 November */
   setTab(TAB.IMPRINTS); stRelPanel();
   var o={take:stRelModel().take.length, open:STV.lastOpen, rq:document.querySelectorAll('#strel [data-rq]').length};
   setTab(TAB.STORY); return o;});
  ok(f2.take===0&&f2.open===false&&f2.rq===0,at+'and the same holds for a release run through onboarding\'s own mini shape, '+JSON.stringify(f2));
  await p.evaluate(async t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh(); stRender(); await new Promise(r=>setTimeout(r,200));
   stCommit(); await new Promise(r=>setTimeout(r,250));},'A third entry, committed and never released.');
  await p.selectOption('#psel',a.other,{force:true});
  await p.waitForTimeout(300);
  await p.selectOption('#psel','0',{force:true});
  await p.waitForTimeout(300);
  const f3=await p.evaluate(()=>({take:stRelModel().take.length}));
  ok(f3.take===0,at+'and switching who owns the record, then back, closes an unreleased entry\'s offer too, '+JSON.stringify(f3));
  /* NOR DOES THE SAFE LINE, 4 November. stCommit keeps STV.safeSaid up so
     the line stands once the box empties (stSafe), and stOwn did not clear
     it: a safety commit on one record, a switch, and the next record was
     shown the line and the door, and on Talk heard the line, for words it
     never wrote. A sample person's Journal draws no conversation at all, so
     the picker to Tomas above cannot see it; this switch is New profile, the
     #iqnew handler's own calls (ui/intakeui.js). srcSayNow is what a Talk
     press speaks. The last check is the real trip on the new record, which
     must still draw both. */
  const SAFE='I keep thinking about killing myself.';
  const seen=()=>p.evaluate(()=>({safeSaid:STV.safeSaid, safeUp:SRC_SAFE_UP, rec:CURP&&CURP.name, talk:srcSayNow(),
   line:(document.querySelector('#stsafe p')||{}).textContent||null,
   reach:document.querySelectorAll('[data-crisis="reachnow"]').length}));
  await p.evaluate(async t=>{loadP(0); setTab(TAB.STORY); render(); await new Promise(r=>setTimeout(r,200));
   ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh(); stRender(); await new Promise(r=>setTimeout(r,200));
   stCommit(); await new Promise(r=>setTimeout(r,250));},SAFE);
  const e0=await seen();
  ok(e0.safeSaid&&e0.line&&e0.reach===0&&e0.talk===e0.line,at+'a safety commit keeps the line standing on the record that wrote it, no door (removed 11 November), '+JSON.stringify(e0));
  await p.evaluate(async()=>{pNew('Safe switch'); loadProfile(CURP); IQ_OPEN=null; IQ_SEAT=null; IQ_ARCH=null;
   syncCh(); syncLw(); syncSoul(); renderIntake(); render(); await new Promise(r=>setTimeout(r,250));});
  const e1=await seen();
  ok(e1.rec==='Safe switch'&&!e1.safeSaid&&!e1.safeUp&&e1.line===null&&e1.reach===0&&e1.talk!==e0.line,
   at+'after a switch the next record is shown no safe line and no door, and Talk would not say the line, for words it never wrote, '+JSON.stringify(e1));
  await p.evaluate(async t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stRefresh(); stRender(); await new Promise(r=>setTimeout(r,200));},SAFE);
  const e2=await seen();
  ok(e2.line===e0.line&&e2.reach===0,at+'and its own words trip the line, still no door, '+JSON.stringify(e2));
  await p.evaluate(()=>{ST_TEXT=''; ST_PARSED=null; stDraft(); profDelete(CURP.id);});
  await p.evaluate(()=>{loadP(0); setTab(TAB.STORY); render();});
  /* A FRESH PROFILE LOAD AND A PLAIN render() run no fade on the rail.
     railOpened's reopen fade (ui/railmotion.js) fires only from colFold's
     own press, so this path has nothing to fire it from. The rail is as
     item 8 left it, open on the desktop. */
  if(wn==='desktop'){
   await p.waitForTimeout(300);
   const an=await p.evaluate(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const e=document.getElementById('stleft'); return {shut:document.body.classList.contains('lshut'),
     n:e.getAnimations().length, rows:e.querySelectorAll('#st-energy-ls .st-pl').length};});
   ok(an.rows>0&&an.n===0,at+'the Journal\'s rail runs no fade on a plain load or render, wherever the last press left it, '+JSON.stringify(an));}

  ok(errs.length===0,at+'no page error on the way, '+errs.join(' | '));
  await p.close();}}

/* ============================================================
   THE MINI DASHBOARD AND THE FULL ONE HOLD THE SAME RULINGS, 17 November.
   From 27 to 30 November only the Full one was reachable and walked; both are
   again since the door came back.
   His question: "why don't you fix the dashboard in both locations?" Fix after
   fix landed on the Full Dashboard (STV.dash) and the mini one, the Journal's
   start view, went on showing the same defect, because every gate above
   walked one view or the other and none walked both against one rule. This
   one reads the two presentations of the same record, at both widths, for the
   three kinds of person the page meets (a blank own profile, an own profile
   with a reading, a worked example), against the rulings that are about the
   screen and not about which view it is:

     1  no loose explanatory paragraph on the canvas: nothing in #stjr is a
        sentence of body text, and no .show-note paragraph is printed
        ("symbol first, header second, body text third", 16 November)
     2  the hidden attribute is honoured by every element of the page, so a
        mark drawn hidden is never painted ("0 words hidden" on an empty
        canvas, on the mini view only)
     3  a mark standing under the face stands on the face's own axis, and is
        a 44 pixel target (the 16 November symmetry ruling, the tap floor)
     4  the mini view's words-hidden mark carries no text of its own, the
        sentence being its accessible name and its tip
   ============================================================ */
async function stParityGate(browser,FILE,ok,booted){
 const WID=[[1600,1000,'desktop'],[390,844,'phone']];
 for(const [w,h,wn] of WID){
  const p=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(FILE); await booted(p);
  for(const who of ['blank','read','example']){
   /* BOTH VIEWS AGAIN, 30 November: the mini dashboard is where the Journal
      lands and the Dashboard door is back, so the parity this gate was
      written for (17 November) has two views to hold again. From 27 to 30
      November only Full was walked, since the mini view had no door. */
   for(const dash of [false,true]){
    const at=wn+' '+who+' '+(dash?'Full':'mini')+': ';
    const m=await p.evaluate(async a=>{
     const wait=ms=>new Promise(r=>setTimeout(r,ms));
     if(a.who==='example')loadP(PEOPLE.findIndex(x=>x.nm==='James'));
     else loadP(0);
     if(a.who==='read'){
      ['My chest was tight and I felt scared when he shouted at me. I was angry and ashamed after.',
       'I am scared all the time and my legs shake.'].forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});}
     ST_TEXT=''; ST_PARSED=null;
     setTab(TAB.STORY); STV.chat=true; STV.typed=false; STV.dash=a.dash; render(); stRender();
     await wait(700);
     const vis=e=>{const r=e.getBoundingClientRect(), cs=getComputedStyle(e);
      return r.width>0&&r.height>0&&cs.display!=='none'&&cs.visibility!=='hidden';};
     const jr=document.getElementById('stjr');
     /* any visible element whose own words run to a sentence */
     const loose=[...jr.querySelectorAll('p,div,span,small')].filter(e=>{
      if(!vis(e)||e.closest('button,svg,canvas,textarea,.src-reply,#stsafe'))return false;
      let own=''; e.childNodes.forEach(n=>{if(n.nodeType===3)own+=n.nodeValue;});
      return own.trim().length>=40;}).map(e=>(e.className||e.tagName)+': '+e.textContent.trim().slice(0,50));
     const hiddenLeak=[...document.querySelectorAll('#story [hidden]')].filter(vis).map(e=>e.id||e.className);
     const un=document.getElementById('stuni'), ub=un&&vis(un)?un.getBoundingClientRect():null;
     const marks=[...document.querySelectorAll('#stjr .stmk-ex')].filter(vis).map(e=>{
      const r=e.getBoundingClientRect();
      return {id:e.id||'', txt:e.textContent.trim(), w:Math.round(r.width), h:Math.round(r.height),
       off:ub?Math.round((r.left+r.right)/2-(ub.left+ub.right)/2):null,
       name:(e.getAttribute('aria-label')||'').length>20, tip:!!e.getAttribute('data-tip')};});
     return {loose, hiddenLeak, marks, paras:document.querySelectorAll('#story .st-colw .show-note').length};
    },{who,dash});
    ok(m.loose.length===0,at+'no sentence of body text printed on the canvas, '+JSON.stringify(m.loose));
    ok(m.paras===0,at+'and no worked example paragraph, '+m.paras);
    ok(m.hiddenLeak.length===0,at+'every element drawn hidden is hidden, '+JSON.stringify(m.hiddenLeak));
    m.marks.forEach(k=>{
     ok(k.w>=44&&k.h>=44,at+'the mark '+(k.id||'on the face')+' is a 44 pixel target, '+k.w+' by '+k.h);
     ok(k.off===null||Math.abs(k.off)<=2,at+'and stands on the face\'s own axis, '+k.off+' off');
     ok(k.name&&k.tip,at+'and carries its sentence in its name and its tip, '+JSON.stringify(k));
     if(!dash)ok(k.txt==='',at+'and on the mini view carries no word of its own, '+JSON.stringify(k.txt));});
    /* REVERSED, 1 December, his words on screenshot 119 of the Example mark
       under the sphere: "it's junk." It is gone from both views (ui/storyui.js
       says where the disclosure still stands), so an example draws none */
    if(who==='example')ok(!m.marks.some(k=>k.id===''),at+'no worked example mark under the face, '+JSON.stringify(m.marks));
   }}
  /* the one real hidden word on the mini view, checked here until 27
     November, is gone with that view: on Full with chat on the mark is not
     drawn (stRender, dashTB) */
  ok(errs.length===0,wn+': no page error on the way, '+errs.join(' | '));
  await p.close();}}

/* ============================================================
   THE THREE CORNER FOLDS, 17 November. His annotated screenshot of the Full
   Dashboard named three boxes that close: the left rail "closes left", the
   Release column "closes right", and "the down panel with all the widgets
   closes down". They shipped (ui/ui.js colFold for the rail, ui/storyui.js
   zFoldWire and rowFoldWire for the other two, keys lcols, stzfold and
   strowfold) and only the rail's own press had a check, at 1600 alone, in
   stFullGate item 8. The other two had none, and nothing held what a person
   actually sees when one of them is shut: the other columns take the width,
   the picture of the face stays on its column's axis, and the choice is still
   there after a reload.

   THE BUG THIS EXISTS FOR, the same day. Shut, body.st-zshut laid three grid
   tracks onto .st-flow with !important, and the mini dashboard is the same
   .st-flow with ONE track, so the face sat in the first of three and read off
   centre ("It's no longer centered", his words). Every check there was green,
   because none of them measured the face against the page with the column
   shut. The mini block below does, at both widths.

   EVERY PRESS IS A REAL POINTER PRESS, as in stFullGate. Both widths: the
   desktop flow lays its columns side by side and the phone stacks them, so
   what "takes the width" means is read off the flow's own display, and the
   gate says which of the two it measured.

   PER CONTROL, A LOADED PROFILE, THE FULL VIEW:
     1  it arrives open: no body class, no stored answer, aria-expanded true,
        a 44 pixel target, and the face on its column's axis
     2  pressed, the class is on, aria-expanded false, the label says open,
        its own key reads shut, the other two controls and keys did not move
     3  the layout answers: the freed width or height goes to what is left,
        the face stays on its column's axis
     4  Dashboard turned off, the mini view with the control still shut keeps
        the face on the flow's own axis and its one track
     5  a reload keeps it shut, on the same layout
     6  a profile change and back keeps it shut, and its control says so
     7  pressed again it opens and every box is where it was
   and the three shut at once, then open at once. Every number a check
   compares with is read off the same page in the same run.
   ============================================================ */
async function stFoldGate(browser,FILE,ok,booted){
 const WID=[[1600,1000,'desktop'],[390,844,'phone']];
 const READ=['My chest was tight and I felt scared when he shouted at me. I was angry and ashamed after.',
  'I am scared all the time and my legs shake.'];
 const TOL=2;
 const near=(a,b,t)=>Math.abs(a-b)<=(t===undefined?TOL:t);
 /* the face stands on its column's axis. Read as the centre of the face
    against the centre of the column that carries it, so a column that grows or
    shrinks cannot be mistaken for a face that moved. */
 const face=(s)=>{const f=[];
  if(!s.uni||!s.uni.shown)f.push('the face is not on screen');
  else if(!s.colw||!near(s.uni.ax,s.colw.ax))f.push('the face is '+Math.round(s.uni.ax-(s.colw?s.colw.ax:0))+' px off its column\'s axis');
  return f;};
 /* the same arrangement, to within a couple of pixels. Lefts and widths, and
    the heights of the boxes named in tall: a press scrolls the phone's page,
    which moves every top, and a reload changes the page's own chrome (the
    first visit's strip under the stage is gone on the next one, measured at
    1600: the stage 824 tall on the first load and 913 on the reload), which
    moves every height that is only the flow's share of what is left. A box
    that is its own content's height, the widgets row and at 390 the stacked
    columns, is compared across a reload too. */
 const SHAPE=['stage','flow','colw','colb','colz','row','lcol'];
 const sameShape=(a,b,tall)=>{const f=[]; tall=tall||[];
  SHAPE.forEach(k=>{const x=a[k], y=b[k];
   if(!x&&!y)return;
   if(!x||!y||x.shown!==y.shown){f.push(k+' is '+(y&&y.shown?'shown':'hidden')+' now and was '+(x&&x.shown?'shown':'hidden'));return;}
   if(!x.shown)return;
   const th=tall.indexOf(k)>=0;
   if(!near(x.l,y.l)||!near(x.w,y.w)||(th&&!near(x.h,y.h)))
    f.push(k+' was '+Math.round(x.l)+'+'+Math.round(x.w)+(th?'x'+Math.round(x.h):'')+' now '+Math.round(y.l)+'+'+Math.round(y.w)+(th?'x'+Math.round(y.h):''));});
  return f;};
 const own=side=>side==='stack'?['row','colz','lcol']:['row'];
 /* WHAT EACH CONTROL SHUTS, as a list of what is wrong. side is 'row' when the
    flow lays columns beside each other and 'stack' when it stacks them. */
 const LAY={
  l:(a,b,side)=>{const f=[];
   if(!b.left||b.left.shown)f.push('the rail still draws its sections');
   if(side==='row'){
    if(!(b.stage.w-a.stage.w>=a.lcol.w-b.lcol.w-4))f.push('the stage took '+Math.round(b.stage.w-a.stage.w)+' px of the '+Math.round(a.lcol.w-b.lcol.w)+' px the column gave back');
    if(!(b.lcol.w<=b.ctl.l.w+16))f.push('the shut column is '+Math.round(b.lcol.w)+' wide round a '+Math.round(b.ctl.l.w)+' px control');
    if(!(b.colw.w>a.colw.w))f.push('the face column did not grow, '+Math.round(a.colw.w)+' to '+Math.round(b.colw.w));
   }else{
    if(!(b.lcol.h<=b.ctl.l.h+16&&b.lcol.h<a.lcol.h))f.push('the shut column is '+Math.round(b.lcol.h)+' tall, was '+Math.round(a.lcol.h));}
   return f.concat(face(b));},
  z:(a,b,side)=>{const f=[];
   if(b.rel&&b.rel.shown)f.push('Release still draws');
   if(!(b.colz.w>0))f.push('the shut Release column has no box');
   if(side==='row'){
    const freed=a.colz.w-b.colz.w;
    if(!(freed>0))f.push('the column gave back no width, '+Math.round(a.colz.w)+' to '+Math.round(b.colz.w));
    if(!(b.colz.w<=b.ctl.z.w+16))f.push('the shut column is '+Math.round(b.colz.w)+' wide round a '+Math.round(b.ctl.z.w)+' px control');
    ['colw','colb'].forEach(k=>{if(!(b[k].w-a[k].w>=freed/2-4))f.push(k+' took '+Math.round(b[k].w-a[k].w)+' px of the '+Math.round(freed)+' px given back, half is '+Math.round(freed/2));});
    if(!near(b.colw.w,b.colb.w))f.push('the two columns that took it are '+Math.round(b.colw.w)+' and '+Math.round(b.colb.w)+' wide, not even');
    if(!near(b.colz.r,b.flow.r,1))f.push('the shut column ends '+Math.round(b.colz.r-b.flow.r)+' px from the flow\'s edge');
   }else{
    if(!(b.colz.h<=b.ctl.z.h+16&&b.colz.h<a.colz.h))f.push('the shut column is '+Math.round(b.colz.h)+' tall, was '+Math.round(a.colz.h));
    if(!near(b.ctl.z.ax,b.flow.ax))f.push('the control is '+Math.round(b.ctl.z.ax-b.flow.ax)+' px off the page\'s axis');}
   return f.concat(face(b));},
  r:(a,b,side)=>{const f=[];
   if(!(a.minis>0&&a.minis===a.minisAll))f.push('the row did not arrive whole, '+a.minis+' of '+a.minisAll+' cards');
   if(b.minis!==0)f.push(b.minis+' cards still draw in the shut row');
   if(!near(b.row.h,b.ctl.r.h))f.push('the shut row is '+Math.round(b.row.h)+' tall round a '+Math.round(b.ctl.r.h)+' px control');
   if(!near(b.ctl.r.r,b.row.r))f.push('the control is '+Math.round(b.row.r-b.ctl.r.r)+' px in from the row\'s right edge');
   const freed=a.row.h-b.row.h;
   if(!(freed>0))f.push('the row gave back no height');
   else if(side==='row'){ if(!(b.colw.h-a.colw.h>=freed-4))f.push('the columns took '+Math.round(b.colw.h-a.colw.h)+' px of the '+Math.round(freed)+' px given back');}
   else if(!(a.flow.h-b.flow.h>=freed-4))f.push('the page shrank '+Math.round(a.flow.h-b.flow.h)+' px for the '+Math.round(freed)+' px given back');
   return f.concat(face(b));}};
 /* ONE FOLD LEFT, 27 November. The Release column and the widgets row left
    the Journal when Discover split in two, and their folds with them
    (zFoldWire and rowFoldWire are defined and uncalled). The left rail's
    fold stays, and its ruling changed: it lands shut on every load and is
    never stored, so the walk below starts shut, opens, and checks a reload
    shuts it again where it used to check a reload kept it. LAY.z and LAY.r
    above are the measures those two folds were held to, kept for the
    record of what they asserted. */
 for(const [w,h,wn] of WID){
  const p=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(FILE); await booted(p);
  const snap=()=>p.evaluate(()=>{
   const B=document.body.classList, rd=x=>Math.round(x*10)/10;
   const R=e=>{if(!e)return null; const cs=getComputedStyle(e), r=e.getBoundingClientRect();
    return {l:rd(r.left),r:rd(r.right),w:rd(r.width),h:rd(r.height),ax:rd((r.left+r.right)/2),
     shown:cs.display!=='none'&&cs.visibility!=='hidden'&&r.width>0&&r.height>0};};
   const Q=s=>R(document.querySelector(s));
   const ctl=id=>{const e=document.getElementById(id); if(!e)return null;
    const o=R(e); o.exp=e.getAttribute('aria-expanded'); o.label=e.getAttribute('aria-label')||''; return o;};
   const fl=document.getElementById('stflow'), grid=fl&&getComputedStyle(fl).display==='grid';
   return {
    cls:{l:B.contains('lshut'),full:B.contains('st-full')},
    key:{l:STORE.get('lcols')||null},
    ctl:{l:ctl('lfold')},
    stage:Q('#stage'),flow:Q('#stflow'),colw:Q('.st-colw'),colb:Q('.st-colb'),colz:Q('.st-colz'),
    uni:Q('#stuni'),row:Q('#stmini6'),lcol:Q('#lcol'),left:Q('#stleft'),
    side:grid?'row':'stack', tracks:grid?getComputedStyle(fl).gridTemplateColumns.split(' ').length:null,
    vw:innerWidth};});
  const settle=async()=>{let prev=null, cur=null;
   for(let i=0;i<30;i++){cur=JSON.stringify(await snap()); if(cur===prev)break; prev=cur; await p.waitForTimeout(140);}
   return JSON.parse(cur);};
  const prep=()=>p.evaluate(async a=>{
   loadP(0); a.forEach(t=>{ST_TEXT=t; ST_PARSED=parseStory(t); stCommit();});
   ST_TEXT=''; ST_PARSED=null;
   /* the rail and its fold are the Full view's, and since 30 November the
      Journal lands on the mini dashboard, so Full is set the way the door
      sets it */
   setTab(TAB.STORY); STV.chat=true; STV.typed=false; STV.dash=true; render(); stRender();
   await new Promise(r=>setTimeout(r,500));},READ);
  const pick=async(v)=>{await p.selectOption('#psel',v,{force:true}); await p.waitForTimeout(350); return settle();};
  await prep();
  const other=await p.evaluate(()=>[...document.querySelectorAll('#psel option')].map(o=>o.value).find(v=>v!=='0'));
  const at=wn+' the left rail: ';
  /* 1. lands shut, nothing stored, two even cards and nothing else */
  const sOpen=await settle();
  ok(sOpen.cls.full&&!sOpen.cls.l&&sOpen.key.l===null&&!!sOpen.ctl.l&&sOpen.ctl.l.exp==='true'&&/^Close/.test(sOpen.ctl.l.label),
   at+'lands open, saying so, nothing stored, '+JSON.stringify({cls:sOpen.cls,key:sOpen.key,ctl:sOpen.ctl.l}));
  await press(p,'#lfold',ok,at+'fold, to shut what landed open');
  const s0=await settle(), side=s0.side, c0=s0.ctl.l;
  ok(s0.cls.full&&s0.cls.l&&s0.key.l===null&&!!c0&&c0.shown&&c0.exp==='false'&&/^Open/.test(c0.label)
   &&c0.w>=44&&c0.h>=44&&face(s0).length===0&&(wn==='desktop')===(side==='row'),
   at+'lands shut, a 44 pixel target, nothing stored, the face on its axis, the flow laid '+side+'ways, '+JSON.stringify({cls:s0.cls,key:s0.key,ctl:c0,face:face(s0),side}));
  ok(!s0.colz&&!s0.row&&(side!=='row'||s0.tracks===1),
   at+'the Journal is the one column, its imprints on the right plate, and no third column or widget row, '+JSON.stringify({colw:s0.colw&&s0.colw.w,tracks:s0.tracks,colz:!!s0.colz,row:!!s0.row}));
  /* 2. a real press opens it, and stores nothing */
  await press(p,'#lfold',ok,at+'fold');
  const s1=await settle(), c1=s1.ctl.l;
  ok(!s1.cls.l&&!!c1&&c1.exp==='true'&&/^Close/.test(c1.label)&&s1.key.l===null&&c1.w>=44&&c1.h>=44,
   at+'pressed, it opens, says so, and stores nothing, '+JSON.stringify({cls:s1.cls.l,ctl:c1&&{exp:c1.exp,label:c1.label,w:c1.w,h:c1.h},key:s1.key.l}));
  /* 3. what a person sees, open against shut: LAY.l reads its second
     argument as the shut one */
  const bad=LAY.l(s1,s0,side);
  ok(bad.length===0,at+'the layout answers on the '+side+' flow, '+bad.join('; '));
  /* 4. a profile change and back, the same load, keeps it open */
  const sa=await pick(other), sb=await pick('0');
  ok(!sa.cls.l&&!sb.cls.l&&sb.key.l===null,at+'another profile and back keeps it open in the same load, '+JSON.stringify({other:sa.cls.l,back:sb.cls.l,key:sb.key.l}));
  /* 5. a reload lands it shut again, on the first layout */
  await p.reload({waitUntil:'load'}); await booted(p); await prep();
  const s3=await settle(), d3=sameShape(sOpen,s3,own(side));
  ok(!s3.cls.l&&s3.key.l===null&&s3.ctl.l&&s3.ctl.l.exp==='true'&&d3.length===0,
   at+'a reload lands it open again, on the same layout, '+JSON.stringify({cls:s3.cls.l,key:s3.key.l,d3}));
  /* 6. open, then shut again: every box back where it was */
  await press(p,'#lfold',ok,at+'fold, shut');
  await settle();
  await press(p,'#lfold',ok,at+'fold, open');
  await settle();
  await press(p,'#lfold',ok,at+'fold, shut again');
  const s4=await settle(), d4=sameShape(s0,s4,own(side));
  ok(s4.cls.l&&s4.ctl.l&&s4.ctl.l.exp==='false'&&s4.key.l===null&&d4.length===0,
   at+'pressed twice more it is shut, stores nothing, and every box is where it was, '+JSON.stringify({cls:s4.cls.l,key:s4.key.l,d4}));
  ok(errs.length===0,wn+': no page error on the way, '+errs.join(' | '));
  await p.close();}}

/* ============================================================
   THE JOURNAL'S LEFT RAIL DRAWS SOMETHING, AT 390 AS AT 1600, 17 November.
   TASKS.md, "Found in passing, 14 November": at 390 the rail (#stleft) had a
   non zero box and 21,099 characters of real markup, and a crop of exactly
   that region was solid background, no pill and no label. It was never root
   caused and it predated the rail's redesign, and every check on the rail in
   this file reads the DOM (counts, titles, computed styles, boxes), so a rail
   that was all there and drew nothing would have passed every one of them.
   This one reads pixels.

   WHAT IT FOUND, 17 November, on the build in hand: the defect does not
   reproduce. At 390 on Lance 100, the heaviest rail the roster draws, the
   rail's own screenshot lights about half of its pixels, and every pill in it
   draws. The 14 November crop was almost certainly the capture and not the
   page: at 390 the document does not scroll, the body does (scrollHeight of
   the document equals the window, the body's is three times that), the rail
   sits below the first screen, and tools/shots.js takes the first screen only
   (fullPage false), so a crop taken at the rail's coordinates is outside the
   image. A screenshot of the element itself scrolls it into view first, which
   is what this does.

   HOW IT COUNTS, the way tools/monitor.js counts the Field's canvas: the
   drawn bitmap, and how many of its pixels are not the ground. The ground is
   the commonest colour in the region, a pixel is lit when any channel is more
   than 12 away from it, and a region that drew nothing reads exactly nought.
   The floors are well clear of nought and well under what the build measures
   (the rail lights about half of itself, the smallest pill about 2.5 percent
   of its own box), so they separate drew from did not rather than grading how
   much. Measured on this build: rail 49 percent at 390 and 42 at 1600, the
   thinnest pill 48 lit pixels in 1,806.

   CHECKED AGAINST A KNOWN BAD CASE FIRST: a copy of the build with the rail
   clipped away by clip-path keeps its box, its markup and every computed
   style the DOM checks read, and this reads nought.
   ============================================================ */
async function stRailPixelGate(browser,FILE,ok,booted){
 const WID=[[390,844,'phone'],[1600,1000,'desktop']];
 /* JOURNAL ROUND 3, 21 December: the rail is white tiles with the Integrity section folded (the comp), so it carries fewer lit pixels than the grey card it replaced. 4.9 percent measured; the floor stays a blank-rail guard at 4. The per-pill floor is unchanged. */
 const RAIL_FLOOR=0.04, PILL_FLOOR=0.01;
 const dec=await browser.newPage();
 /* a blank page that only decodes a PNG into pixels, so this needs no image
    library: a Blob and createImageBitmap, nothing fetched. rects are in the
    screenshot's own pixels. */
 const count=(buf,rects)=>dec.evaluate(async a=>{
  const bin=atob(a.b64), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const bmp=await createImageBitmap(new Blob([u],{type:'image/png'}));
  const c=document.createElement('canvas'); c.width=bmp.width; c.height=bmp.height;
  const g=c.getContext('2d'); g.drawImage(bmp,0,0);
  const lit=(x0,y0,w0,h0)=>{
   x0=Math.max(0,Math.round(x0)); y0=Math.max(0,Math.round(y0));
   w0=Math.min(c.width-x0,Math.round(w0)); h0=Math.min(c.height-y0,Math.round(h0));
   if(w0<=0||h0<=0)return {lit:0,total:0};
   const d=g.getImageData(x0,y0,w0,h0).data, cnt=new Map();
   for(let i=0;i<d.length;i+=4){const k=(d[i]<<16)|(d[i+1]<<8)|d[i+2]; cnt.set(k,(cnt.get(k)||0)+1);}
   let mode=0,mc=0; cnt.forEach((v,k)=>{if(v>mc){mc=v;mode=k;}});
   const mr=mode>>16, mg=(mode>>8)&255, mb=mode&255; let n=0;
   for(let i=0;i<d.length;i+=4)if(Math.max(Math.abs(d[i]-mr),Math.abs(d[i+1]-mg),Math.abs(d[i+2]-mb))>12)n++;
   return {lit:n,total:w0*h0};};
  return {w:c.width,h:c.height,all:lit(0,0,c.width,c.height),parts:a.rects.map(r=>lit(r.x,r.y,r.w,r.h))};},
  {b64:buf.toString('base64'),rects});
 for(const [w,h,wn] of WID){
  const p=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(FILE); await booted(p);
  const at=wn+' left rail pixels: ';
  /* by name, and loud when the name is gone, the way tools/monitor.js does it */
  const seen=await p.evaluate(async nm=>{
   const i=PEOPLE.findIndex(x=>x.nm===nm); if(i<0)return null;
   loadP(i); setTab(TAB.STORY); STV.chat=true; STV.typed=false; STV.dash=true; render(); stRender();
   /* the rail lands shut since 27 November, so its own fold opens it */
   if(document.body.classList.contains('lshut'))document.getElementById('lfold').click();
   await new Promise(r=>setTimeout(r,900));
   const rail=document.getElementById('stleft'), rr=rail.getBoundingClientRect();
   /* visible to a person: shown, not transparent anywhere up its own chain,
      a box with some size, and inside the rail's own box */
   const chain=e=>{let o=1; for(let n=e;n&&n!==document.documentElement;n=n.parentElement)o*=parseFloat(getComputedStyle(n).opacity); return o;};
   const pills=[...rail.querySelectorAll('section:not(.j3shut) .st-pl')].map(e=>{
    const r=(e.querySelector('.ico svg')||e).getBoundingClientRect(), cs=getComputedStyle(e);
    return {t:(e.getAttribute('title')||e.getAttribute('aria-label')||e.className).slice(0,24),
     x:r.left-rr.left, y:r.top-rr.top, w:r.width, h:r.height,
     seen:cs.display!=='none'&&cs.visibility!=='hidden'&&chain(e)>0&&r.width>0&&r.height>0,
     inside:r.left>=rr.left-1&&r.right<=rr.right+1&&r.top>=rr.top-1&&r.bottom<=rr.bottom+1};});
   return {who:CURP&&CURP.name, w:rr.width, h:rr.height, html:rail.innerHTML.length, pills};},'Lance 100');
  ok(!!seen,at+'Lance 100 is still in the roster, the loaded profile this rail was reported on');
  if(!seen){await p.close(); continue;}
  const hidden=seen.pills.filter(q=>!q.seen||!q.inside).map(q=>q.t+' '+Math.round(q.w)+'x'+Math.round(q.h));
  ok(seen.w>0&&seen.h>0&&seen.html>0&&seen.pills.length>0&&hidden.length===0,
   at+'the rail has a box, markup and pills, and every pill is on screen and inside it, '+JSON.stringify({w:seen.w,h:seen.h,html:seen.html,pills:seen.pills.length,hidden}));
  /* the rail's own screenshot scrolls it into view, which a crop of the first
     screen at the rail's coordinates does not (the note above) */
  /* CHANGED 22 December, owner ruling: Discover menu stacked like Field. Stacked rows run past the window and
     scroll inside #lpanel, so a shot at this height would photograph the clipped rows as blank. The window is
     made tall enough to draw the whole menu; the rows are still measured where they are. */
  const need=await p.evaluate(()=>{const l=document.getElementById('lpanel'); return l.scrollHeight;});
  await p.setViewportSize({width:w,height:Math.max(h,need+500)}); await p.waitForTimeout(700);
  const shot=await p.locator('#stleft').screenshot();
  const px=await count(shot,seen.pills.map(q=>({x:q.x,y:q.y,w:q.w,h:q.h})));
  const share=px.all.lit/Math.max(1,px.all.total);
  ok(px.all.total>0&&share>=RAIL_FLOOR,
   at+'the rail draws, '+px.all.lit+' of '+px.all.total+' pixels lit, '+(share*100).toFixed(1)+' percent, floor '+(RAIL_FLOOR*100)+' percent');
  const blank=seen.pills.map((q,i)=>({q,c:px.parts[i]})).filter(o=>!(o.c.total>0&&o.c.lit/o.c.total>=PILL_FLOOR))
   .map(o=>o.q.t+' '+o.c.lit+' of '+o.c.total);
  ok(blank.length===0,at+'every one of its '+seen.pills.length+' pills draws something over its own ground, '+blank.join(' | '));
  ok(errs.length===0,at+'no page error on the way, '+errs.join(' | '));
  await p.close();}
 await dec.close();}

module.exports={stFullGate,stParityGate,stFoldGate,stRailPixelGate};

if(require.main===module){
 const {chromium}=require('playwright');
 const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html')+'?dev=1';
 let PASS=0,FAIL=0;
 const ok=(c,m)=>{ if(c){PASS++;} else {FAIL++; console.log('  FAIL '+m);} };
 const booted=async p=>{
  try{ await p.waitForFunction(()=>document.documentElement.getAttribute('data-boot')==='ok',null,{timeout:30000}); }catch(e){}
  try{ await p.waitForFunction(()=>document.body.classList.contains('booted'),null,{timeout:15000}); }catch(e){}
  try{ await p.waitForTimeout(600);
   await p.evaluate(()=>{ if(typeof OB!=='undefined'&&OB.open&&typeof obClose==='function')obClose(); });
   await p.waitForTimeout(120); }catch(e){}};
 (async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
  require('./net.js').guardBrowser(browser);
  /* the same sight the full run seeds, tests/seed.js */
  const {FULL_SIGHT}=require('./seed.js');
  browser.newPage=(orig=>async function(...a){const pg=await orig.apply(this,a); await pg.addInitScript(FULL_SIGHT); return pg;})(browser.newPage);
  console.log('\n=== the Journal\'s Full view, and the crisis door inside it ===');
  try{ await stFullGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the gate threw: '+e.stack); }
  console.log('\n=== the mini dashboard and the Full one, one set of rulings ===');
  try{ await stParityGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the parity gate threw: '+e.stack); }
  console.log('\n=== the Journal\'s left rail fold, shut on every load ===');
  try{ await stFoldGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the fold gate threw: '+e.stack); }
  console.log('\n=== the left rail draws something, in pixels, at 390 and 1600 ===');
  try{ await stRailPixelGate(browser,FILE,ok,booted); }
  catch(e){ FAIL++; console.log('  FAIL the rail pixel gate threw: '+e.stack); }
  await browser.close();
  console.log('\n===== '+PASS+' passed, '+FAIL+' failed =====');
  process.exit(FAIL?1:0);})();}
