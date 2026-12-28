/* ============================================================
   THE ONBOARDING GATE, ROUND PS.

   WHY THIS FILE EXISTS. The reviewed, merged mockup (mockups/onboarding-v2/)
   was wired into real code this round: arrive, the twelve starting points,
   settle, feel, body, story, a mirror with a correction path, then a bridge
   into the real release engine. Nothing in tests/functional.js walked that
   far before: its own onboarding block stopped at the old four step signal
   test and asserted, by name, that the sheet "wrote nothing to the nine
   axes" (round MP's ruling for that sheet). This flow now carries a real
   entry, on purpose, the same way the Day One tutorial did, so a gate that
   still asserted the old shape would be asserting a product this repository
   no longer ships. This file is the new shape's own gate.

   WHAT IT WALKS, never through ?dev=1, because "a real release, from a
   real browser state" is the thing asked for and a flag that skips the
   login card entirely would be skipping real state the test depends on.
   UPDATED 18 November: the real door (ui/login.js) no longer opens this
   sheet at all, so its own mechanics below are opened directly, obOpen,
   on the same real page; a separate block holds what the real door does
   now, straight to the dashboard, and the login card itself is still
   closed the same way on every walk below:

     1  a fresh Guest profile through every onboarding step to a real
        release, reading the real engine's own output at the mirror and
        handing real node ids to ui/release.js's one entry, relPick, which is
        then run to its own real cooldown, exactly as tests/design.js already
        proves the release card does.
     2  THE DAY ONE TUTORIAL IS DELETED, NOT HIDDEN, 23 October. It walked
        here as the other path into the same first run until the owner ruled
        it removed: "I want that hidden one completely removed. We're not
        doing that anymore." No arrival opened it; its one door was a replay
        button in Account. So this holds that nothing of it is left on the
        page: no name of it, no rule of its poses, no sheet host of its own,
        and no row in Account, the way tests/voice.js holds the browser
        voice deleted. Checked first against the build from before the
        removal, 45fe5649, where those four fail by name.
     3  that the mirror's one real-engine line is actually read off
        parseStory and not a scripted stand-in: a sentence the engine reads
        as nothing prints the honest-empty line, and a sentence it reads
        fully prints the node it actually found, checked against what
        parseStory itself returns for that exact string.

     4  THE FIRST RELEASE'S SIZE, F5 in REVIEW-funnel/FINAL-SPEC.md, ruled
        round PA: "The mini release is 12 lines." The onboarding hands relPick
        the plan onbMiniPlan made and never every address the story read,
        the run the release card builds is exactly the twelve keys the plan
        counted, the card prints that count and not the count of addresses,
        and when the story read more than three it says how many more, and
        how many of them the words did not name. Checked first against the
        build before the fix, where these assertions fail: that build handed
        over all eight addresses, ran 25 lines and printed "8 lines".

     5  WHAT CHANGED, the step the System Congruency audit found missing from
        every release path. The finished card asks it with the TDD's five
        answers and none chosen; the answer is written as practice evidence
        per address, linked to the entry the run came from; it survives a
        reload; and Your patterns shows it on the pattern's row. Then each of
        the five, Skip, and leaving unanswered, each on a fresh store and each
        reloaded, so nothing changed and not sure are held exactly as hard as
        a positive answer, and the graph is read after each one to show no
        evidence edge was drawn for it, nothing changed above all. Skip and
        leaving record nothing, across the reload too. Checked first against
        known bad builds: the build before this step, which asks nothing, a
        copy where the answer is shown as kept and never put on the record,
        a copy where the answer becomes a trace edge, and the first cut of
        this step, which stored a skip as a sixth value.

     6  THE ACCOUNT HEADER, ported from ab691ec on the old line. Signed in,
        the header carries the account's email under the profile name;
        signed out, it carries the name alone. The same commit's bypass of
        the opening is not here: it is parked, see TASKS.md.

   WHAT IT DOES NOT CLAIM. No distress detector exists anywhere in this
   engine, and this file does not pretend otherwise: see the J0 check near
   the foot, which reports the gap rather than papering over it, the same
   rule atuned_src/ui/onboard.js's own header states. Since 17 October there
   is a narrow phrase stop, srcSafe (engine/safe.js): a closed list that
   makes the reader read nothing and puts the crisis door beside the entry
   on the Story page. It reads words, not the person, and the J0 check says
   exactly that much and no more.

       NODE_PATH=/opt/node22/lib/node_modules node tests/onboarding2.js

   Run from the repository root. Exits non zero on any failure.
   ============================================================ */
const {chromium}=require('playwright');
const path=require('path');
const {answerObserver}=require('./lib/observer.js');
const FILE='file://'+path.resolve(process.env.ATUNED_FILE||'source.html');
let PASS=0,FAIL=0;
const ok=(c,m)=>{if(c)PASS++;else{FAIL++;console.log('  FAIL '+m);}};
const booted=async p=>{try{await p.waitForFunction(
  ()=>document.body.classList.contains('booted'),null,{timeout:12000});}
 catch(e){}};
/* the clock is shrunk the exact way tests/design.js already shrinks it, so a
   release that takes minutes at speaking pace takes seconds here while still
   going through relStep, relAdvance and relCoolDown in order. */
const SHRINK=`REL_WORD_S=0.0004;REL_GAP_S=0.001;REL_HEAD_S=0;REL_FRAME_S=0;`;
/* a sentence checked against the engine directly (see the report): it reads
   as real imprints at the Heart and the Solar seats, never typed here as a
   number, only as the string the engine is asked to read. */
const REAL_STORY='I felt tight in my chest when my boss yelled at me and I could not breathe.';

(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||require('playwright').chromium.executablePath()});
require('./net.js').guardBrowser(browser);

console.log('=== onboarding reaches a real release, opened directly, on a fresh profile ===');
/* THE REAL DOOR NO LONGER OPENS THIS SHEET, 18 November: his words, "once you
   get past the initial attuned intro, it goes straight to your dashboard...
   we're just getting rid of the second tutorial stuff." ui/login.js's
   loginEnter no longer calls srcIntro or obOpen; see the new block below,
   "the real door goes straight to the dashboard", for that. The sheet's own
   mechanics below (the walk, the mirror, the release hand off, F4/F5, What
   changed, reload persistence, Your patterns) are still real product, still
   reachable from Settings/Account (#acob, obOpen(true)) or from a resumed
   walk, so this opens it directly, obOpen(false), a non replay first run,
   rather than through a door that no longer leads here. */
{
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE,{waitUntil:'load'}); await booted(page);
 /* No ?dev=1: this is the login card ui/login.js draws on a first visit.
    Guest is gone, 12 November, the owner's own instruction, and this gate is
    not the one testing login itself (tests/boot.js and tests/functional.js
    hold that), so it closes the door the same way the app's own dev harness
    does rather than drive a real sign in here, then opens the sheet itself. */
 await page.waitForSelector('#loginb-go',{timeout:8000});
 await page.evaluate(()=>{loginClose(); if(typeof obOpen==='function')obOpen(false);});
 await page.waitForTimeout(300);
 const opened=await page.evaluate(()=>!!(typeof OB!=='undefined'&&OB.open));
 ok(opened,'a fresh profile\'s onboarding sheet opens, a real non replay first run');

 const step=async()=>page.evaluate(()=>({h:(document.querySelector('.ob-h')||{}).textContent,
  step:OB.step,dots:document.querySelectorAll('.ob-dot').length}));
 let st=await step();
 ok(st.step===0,'opens on arrive, step '+st.step);
 ok(st.dots===8,'eight steps on the dots, arrive through the bridge, got '+st.dots);

 await page.click('[data-ob="next"]'); await page.waitForTimeout(80);     /* arrive -> ask */
 st=await step(); ok(st.step===1,'ask, step '+st.step);
 const starts=await page.evaluate(()=>document.querySelectorAll('[data-obpick]').length);
 ok(starts===12,'the twelve starting points, got '+starts);
 await page.click('[data-obpick="2"]'); await page.waitForTimeout(80);    /* overwhelm, picking is the advance */
 st=await step(); ok(st.step===2,'picking a starting point is the advance, into settle, step '+st.step);

 await page.click('[data-ob="next"]'); await page.waitForTimeout(80);     /* settle -> feel */
 st=await step(); ok(st.step===3,'feel, step '+st.step);
 const feels=await page.evaluate(()=>document.querySelectorAll('[data-obfeel]').length);
 ok(feels===7,'six feeling words and Not sure, got '+feels);
 await page.click('[data-obfeel="0"]'); await page.waitForTimeout(80);    /* heavy */
 st=await step(); ok(st.step===4,'feel advances into body, step '+st.step);
 const places=await page.evaluate(()=>document.querySelectorAll('[data-obplace]').length);
 ok(places===8,'seven body places and Not sure, got '+places);
 await page.click('[data-obplace="3"]'); await page.waitForTimeout(80);   /* chest, the Heart seat */
 st=await step(); ok(st.step===5,'body advances into story, step '+st.step);

 /* THE REAL ENTRY. Typed, not pasted by assignment, so the Done button's
    own disabled state (fewer than three words) is exercised honestly. */
 await page.fill('#obtext',''); await page.type('#obtext',REAL_STORY);
 const enabled=await page.evaluate(()=>!document.getElementById('obdone').disabled);
 ok(enabled,'Done frees itself once three words are typed');
 const before=await page.evaluate(()=>({ch:Object.assign({},S.charge),
  n:(CURP.story&&CURP.story.entries||[]).length}));
 await page.click('#obdone'); await page.waitForTimeout(80);
 st=await step(); ok(st.step===6,'story advances into the mirror, step '+st.step);
 /* ROUND QH. THE BODY ON THE STAGE SAYS WHAT THE MIRROR SAYS, and nothing
    else. page.click above moved a real pointer onto the Chest chip before it
    pressed it, which is how the preview light got stuck: the chip was removed
    under the pointer and never said pointerout. So, on the mirror: no seat is
    in preview, the seats lit are exactly the seats the read put weight on,
    and the seat the person tapped is either lit by the words or marked as
    the tap, never silently dropped, which is what the card's own sentence
    "Both are kept as they are" promises. */
 const fig=await page.evaluate(()=>{
  const read=[]; (OB.read||[]).forEach(g=>{if(read.indexOf(g.seat)<0)read.push(g.seat);});
  const lit=[...document.querySelectorAll('.obx-near .obx-s.on')].map(e=>e.getAttribute('data-obseat'));
  const mark=[...document.querySelectorAll('.obx-near .obx-s.mark')].map(e=>e.getAttribute('data-obseat'));
  return {read:read.sort(), lit:lit.sort(), mark:mark, prev:document.querySelectorAll('.obx-near .prev').length,
   tap:OB_PLACES[OB.place]&&OB_PLACES[OB.place].b};});
 ok(fig.prev===0,'no seat is left in hover preview once the Body step is gone, '+fig.prev+' still are');
 ok(JSON.stringify(fig.lit)===JSON.stringify(fig.read),'the body lights exactly the seats the read put weight on, lit '+fig.lit+' read '+fig.read);
 ok(fig.read.indexOf(fig.tap)>=0?fig.mark.length===0:(fig.mark.length===1&&fig.mark[0]===fig.tap),
  'the tapped seat, '+fig.tap+', is lit by the words or marked as the tap, marked '+JSON.stringify(fig.mark));
 /* F4, ROUND QA. THE MIRROR COMES BEFORE THE COMMIT. Done reads the story
    and writes nothing: no entry, no charge, until the mirror's own Commit.
    Before this round the charge was in the field before the card was shown,
    so a no on it had nothing to take back. */
 const pre=await page.evaluate(()=>({ch:Object.assign({},S.charge),
  n:(CURP.story&&CURP.story.entries||[]).length, commit:OB.commit}));
 ok(pre.n===before.n,'Done writes no entry before the mirror is answered, entries '+before.n+' to '+pre.n);
 ok(Object.keys(before.ch).every(k=>Math.abs((before.ch[k]||0)-(pre.ch[k]||0))<1e-9),
  'and moves no charge before the mirror is answered');
 ok(pre.commit===null,'and the commit has not run');
 const mirror=await page.evaluate(story=>{
  const card=document.querySelector('.ob-card'), p=parseStory(story);
  const rows=[...card.querySelectorAll('[data-obrow]')].map(r=>({i:+r.getAttribute('data-obrow'),
   text:r.innerText, guess:!!r.querySelector('.ob-tag:not(.ob-tag-said)'), said:!!r.querySelector('.ob-tag-said')}));
  const inf={}; p.imprints.forEach(im=>{inf[im.node]=im.inferred;});
  return {text:card.innerText, rows:rows, inf:inf, k:p.imprints.length,
   yes:card.querySelectorAll('[data-obans="yes"]').length, no:card.querySelectorAll('[data-obans="no"]').length,
   global:card.querySelectorAll('[data-ob="mirroryes"]').length,
   b0:(OB.read&&OB.read[0])?OB.read[0].seat:null};},REAL_STORY);
 ok(mirror.k>0&&mirror.rows.length>0,'the real engine read real imprints out of the typed entry, k='+mirror.k);
 ok(/Heart|Solar/.test(mirror.b0||''),'the first seat the mirror leads with is a real seat, got '+mirror.b0);
 ok(/This separates into its own components/.test(mirror.text),
  'the mirror prints the real-engine line, not a scripted stand in');
 ok(!/anticipation|solar plex/i.test(mirror.text),
  'and never a seat name the owner struck from this sheet');
 /* A GUESS IS NEVER PRINTED AS A QUOTE. Each row is checked against what
    parseStory itself says about that address for this exact string. */
 ok(!/around the word/i.test(mirror.text),'no address is printed "around the word", which reads as a quotation');
 ok(mirror.rows.every(r=>r.guess===!!mirror.inf[r.i]&&r.said===!mirror.inf[r.i]),
  'every address is tagged a guess exactly when parseStory marks it inferred: '
   +mirror.rows.map(r=>r.i+(r.guess?'g':'')+(r.said?'s':'')+'/'+mirror.inf[r.i]).join(' '));
 ok(mirror.rows.filter(r=>r.guess).every(r=>/The engine.s guess, from your (Heart|Solar|Sacral|Root|Throat|3rd Eye|Crown) point/.test(r.text)),
  'and every guess says it is the engine\'s guess and names the seat it came from');
 ok(/An assemblage point, or point, is one of seven places/.test(mirror.text)&&/An address is one exact place/.test(mirror.text),
  'seat and address carry their plain meaning on the card, round PO');
 /* ONE ANSWER PER ADDRESS. */
 ok(mirror.global===0,'there is no single global "That is me" confirming every address at once');
 ok(mirror.yes===mirror.rows.length&&mirror.no===mirror.rows.length,
  'every address shown has its own Yes and its own Not me, rows '+mirror.rows.length+' yes '+mirror.yes+' no '+mirror.no);

 /* THE CORRECTION PATH, sourced only from the person's own words. */
 await page.click('[data-ob="mirrorno"]'); await page.waitForTimeout(60);
 await page.fill('#obcorr','it also sits in my jaw');
 await page.click('[data-ob="mirroradjust"]'); await page.waitForTimeout(80);
 const adj=await page.evaluate(()=>({text:document.querySelector('.ob-card').innerText,
  n:(CURP.story&&CURP.story.entries||[]).length}));
 ok(/You added:.*jaw/.test(adj.text),'the correction is shown back exactly as typed, never rewritten');
 ok(adj.n===before.n,'and a correction writes no entry of its own before Commit');

 /* ACCEPT ONE GUESS, REJECT ANOTHER, IN THE SAME MIRROR. The first seat is
    opened so its second address is reachable, through the button that says
    how many more there are. */
 const g0=await page.evaluate(()=>OB.read[0].id);
 await page.click('[data-obmore="'+g0+'"]'); await page.waitForTimeout(60);
 const ids=await page.evaluate(()=>[...document.querySelectorAll('[data-obrow]')].map(r=>+r.getAttribute('data-obrow')));
 ok(ids.length>=2,'opening a seat shows its other addresses, rows now '+ids.length);
 const yesI=ids[0], noI=ids[1];
 await page.click('[data-obans="yes"][data-obi="'+yesI+'"]'); await page.waitForTimeout(40);
 await page.click('[data-obans="no"][data-obi="'+noI+'"]'); await page.waitForTimeout(40);
 const ans=await page.evaluate(([a,b])=>({ya:document.querySelector('[data-obans="yes"][data-obi="'+a+'"]').getAttribute('aria-pressed'),
  nb:document.querySelector('[data-obans="no"][data-obi="'+b+'"]').getAttribute('aria-pressed'),
  yb:document.querySelector('[data-obans="yes"][data-obi="'+b+'"]').getAttribute('aria-pressed'),
  text:document.querySelector('.ob-card').innerText}),[yesI,noI]);
 ok(ans.ya==='true'&&ans.nb==='true'&&ans.yb==='false','one address says yes and the next says no, each on its own control');
 ok(/In your release\./.test(ans.text)&&/Kept out of your release/.test(ans.text),'and each row says what its answer does');
 /* F5 ON F4. The person now opens every seat and says yes to every other
    address, keeping the one no. That leaves more yes rows than the first
    release takes, so the cap below has something to cut, and the no is
    still there to prove it is never planned. */
 await page.evaluate(()=>{ let b;
  while((b=document.querySelector('[data-obmore]')))b.click();
  while((b=[...document.querySelectorAll('[data-obans="yes"][aria-pressed="false"]')]
   .find(x=>!document.querySelector('[data-obans="no"][data-obi="'+x.getAttribute('data-obi')+'"][aria-pressed="true"]'))))b.click();});
 const yesAll=await page.evaluate(()=>Object.keys(OB.ans).filter(k=>OB.ans[k]==='yes').map(Number));
 ok(yesAll.indexOf(yesI)>=0&&yesAll.indexOf(noI)<0,'every other address is a yes and the one no stays a no');

 await page.click('[data-ob="mirrorcommit"]'); await page.waitForTimeout(80);
 st=await step(); ok(st.step===7,'Commit advances into the bridge, step '+st.step);
 const ent=await page.evaluate(()=>{const e=CURP.story.entries[CURP.story.entries.length-1];
  return {n:CURP.story.entries.length, ob:e.ob, ch:Object.assign({},S.charge), k:OB.commit&&OB.commit.k};});
 ok(ent.n===before.n+1,'Commit writes the one real entry, entries '+before.n+' to '+ent.n);
 ok(ent.k>0&&Object.keys(before.ch).some(k=>Math.abs((before.ch[k]||0)-(ent.ch[k]||0))>1e-9),
  'and the real commit moves the field only now, k='+ent.k);
 ok(ent.ob&&ent.ob.yes&&ent.ob.yes.indexOf(yesI)>=0&&ent.ob.no&&ent.ob.no.indexOf(noI)>=0,
  'the yes and the no are written onto the real entry, got '+JSON.stringify(ent.ob&&{yes:ent.ob.yes,no:ent.ob.no}));
 ok(ent.ob&&ent.ob.fixes&&ent.ob.fixes[0]==='it also sits in my jaw',
  'and the correction is written onto the same entry, word for word, got '+JSON.stringify(ent.ob&&ent.ob.fixes));
 const bridge=await page.evaluate(()=>document.querySelector('.ob-card').innerText);
 ok(/Begin the release/.test(bridge),'the bridge offers a real release, found a node to carry it');

 /* F5, THE FIRST RELEASE'S SIZE. Every number below is read off the build:
    the ruled size off its own tables, what was found off the commit, and
    what the card says off the card. Nothing typed but the sentence. */
 const mini=await page.evaluate(()=>{
  const pl=(typeof OB.plan==='object'&&OB.plan)||null;
  /* F4 gates what counts: the plan is held to the yes rows on the real
     entry, and the raw story read is kept beside it only to show the two
     differ. */
  const e=CURP.story.entries[CURP.story.entries.length-1];
  const yes=(e.ob&&e.ob.yes||[]).slice(), no=(e.ob&&e.ob.no||[]).slice();
  const kept=(OB.commit&&OB.commit.kept||[]).map(n=>n.i);
  return {pl:pl, yes:yes, no:no, kept:kept,
   size:(typeof ONB_MINI_ADDRS==='number'&&typeof RUN_MIN==='number')?ONB_MINI_ADDRS*RUN_MIN:null,
   chans:(typeof ONB_CHANS!=='undefined'&&typeof CHAN!=='undefined')
    ?{onb:ONB_CHANS.slice(),rel:CHAN.map(c=>c[0]+c[2])}:null};});
 ok(mini.size===12,'the ruled first release is twelve lines, three addresses at four, read off the tables: '+mini.size);
 ok(mini.chans&&JSON.stringify(mini.chans.onb)===JSON.stringify(mini.chans.rel),
  'the engine plans down the same four channels the release card walks, in the same order: '+JSON.stringify(mini.chans));
 ok(mini.yes.length>3,'the person said yes to more than three addresses, so the cap has something to cut: '+mini.yes.length);
 ok(mini.pl&&mini.pl.ok&&mini.pl.lines===mini.size&&mini.pl.addrs.length===3,
  'the bridge plans three addresses and twelve lines, not every address read: '+JSON.stringify(mini.pl&&{a:mini.pl.addrs,l:mini.pl.lines}));
 ok(mini.pl&&mini.pl.addrs.every(i=>mini.yes.indexOf(i)>=0),'and every planned address is one the person said yes to, none invented: '+JSON.stringify(mini.pl&&mini.pl.addrs));
 ok(mini.pl&&mini.no.length>0&&mini.pl.addrs.every(i=>mini.no.indexOf(i)<0),'and none is one they said no to');
 ok(mini.pl&&mini.pl.found===mini.yes.length,'the plan counts the yes rows, '+(mini.pl&&mini.pl.found)+' of '+mini.yes.length+', never the raw story read');
 ok(mini.pl&&new RegExp('\\b'+mini.pl.lines+' lines\\b').test(bridge),'the card prints the true count of lines, '+(mini.pl&&mini.pl.lines));
 ok(!new RegExp('\\b'+mini.yes.length+' lines\\b').test(bridge),
  'and never the count of addresses dressed as lines, the old "'+mini.yes.length+' lines" label');
 ok(mini.pl&&new RegExp('You said yes to '+mini.yes.length+' places').test(bridge)&&new RegExp(mini.pl.rest===1?'other one waits':'other '+mini.pl.rest+' wait').test(bridge),
  'it says how many places the person said yes to and how many wait, '+(mini.pl&&(mini.yes.length+' and '+mini.pl.rest)));
 ok(!/Your story touched/.test(bridge),'and not the story\'s own count, which would include the no');
 ok(mini.pl&&(mini.pl.foundInferred===0?/point to all/.test(bridge)
   :new RegExp((mini.pl.foundInferred===mini.pl.found?'All ':'other ')+mini.pl.foundInferred+' come from where the feeling sits').test(bridge)),
  'and how many of them the words did not name, '+(mini.pl&&mini.pl.foundInferred)+' of '+(mini.pl&&mini.pl.found));
 ok(/A line is one short sentence/.test(bridge),'a line is unpacked where the card first uses it (round PO)');
 ok(!/addresses?\b/i.test(bridge),'and the card never says address, which he ruled means nothing to a person (SX1)');

 /* THE HAND OFF. Never a second engine: this closes onboarding and opens
    ui/release.js's own one entry, relPick, on the addresses the person said
    yes to, and never on one they said no to. */
 await page.evaluate(SHRINK);
 await page.click('[data-ob="release"]'); await page.waitForTimeout(150);
 const rel=await page.evaluate(()=>({open:RUN.open,queueI:(RUN.queue||[]).map(n=>n.i),
  obClosed:!OB.open}));
 ok(rel.open,'the release card opens, handed off rather than duplicated');
 ok(rel.obClosed,'and the onboarding sheet is gone, never stacked behind it');
 ok(rel.queueI.length&&rel.queueI.every(i=>mini.yes.indexOf(i)>=0),
  'and it carries only addresses the person said yes to, never a guess built from a pick or a feeling word');
 ok(rel.queueI.indexOf(noI)<0,'and never the address they said no to');
 /* F5 at the door: the queue is the plan's, and the run is the plan's keys.
    This assertion used to be queueI[0]===mirror.i0, the first node the mirror
    read. The plan puts stated before named before inferred, so its first
    address is the reading's first only when the reading weighed them that
    way; the queue is now held to the plan, which is held to the reading. */
 const runPlan=await page.evaluate(()=>({queue:(RUN.queue||[]).map(n=>n.i),plan:(RUN.plan||[]).slice()}));
 ok(mini.pl&&JSON.stringify(runPlan.queue)===JSON.stringify(mini.pl.addrs),
  'the release opens on exactly the plan\'s three addresses: '+JSON.stringify(runPlan.queue));
 ok(mini.pl&&JSON.stringify(runPlan.plan)===JSON.stringify(mini.pl.keys),
  'and builds exactly the twelve lines the card counted, '+runPlan.plan.length+' of them');

 /* RUN IT TO A REAL COOLDOWN, the same way tests/design.js already proves
    the card itself can finish, so "reaches a release" means the walker
    actually ran and the engine actually wrote, not only that a button
    exists. */
 const d=await page.$('#reldose');
 if(d){await d.evaluate(el=>{el.value='1';el.dispatchEvent(new Event('change'));});}
 await page.click('#relgo');
  await page.click('#relbegin');
 const obs=await answerObserver(page);
 ok(obs>0,'the observer test stands before a first release, and answered to its end it starts it, '+obs+' presses');
 const t0=Date.now();
 await page.waitForFunction(()=>RUN.phase==='done'&&RUN.cool>=COOLING.length,
  null,{timeout:60000}).catch(()=>{});
 const after=await page.evaluate(()=>({ch:Object.assign({},S.charge),
  phase:RUN.phase,cool:RUN.cool,coolOf:COOLING.length,meter:(CURP.meter&&CURP.meter.relLines)||0}));
 ok(after.phase==='done'&&after.cool>=after.coolOf,
  'the release walks itself to its own cooldown for real, phase '+after.phase+' cool '+after.cool+'/'+after.coolOf);
 const moved=Object.keys(before.ch).some(k=>Math.abs((before.ch[k]||0)-(after.ch[k]||0))>1e-9);
 ok(moved,'and the field actually moved: a release that opens a card but changes nothing is not a release');
 ok(after.meter>0,'the record keeps a real line released, got '+after.meter);
 const spent=await page.evaluate(()=>(CURP.meter&&CURP.meter.unique||[]).length);
 ok(mini.pl&&spent===mini.pl.lines,'the first release opened '+spent+' lines of new ground, the twelve it was shown and no more');
 ok(errs.length===0,'no script error the whole way through: '+errs.slice(0,3).join(' | '));
 console.log('  reached a real release in '+(Date.now()-t0)+'ms of wall clock, shrunk timing');

 /* WHAT CHANGED, on the card the run landed on. Read off the build: the five
    keys and their words off the engine's own table, never typed here.
    ROUND QH: the two minutes are their own screen now, between the list and
    this card, and the card arrives when they run out or are skipped. This
    gate is not here to sit through two minutes, so it skips them through the
    button a person uses, which is itself checked to be there. */
 const rested=await page.evaluate(()=>{const r=RUN.settleAt&&relResting(); if(r){RUN.settleAt-=REL_SETTLE_S*1000;relSecond();} return !!r;});
 ok(rested,'the run lands on the rest first, and the rest runs out into the results');
 const ask=await page.evaluate(()=>{const a=document.getElementById('relask');
  return {there:!!a, text:a?a.textContent:'',
   answers:[...document.querySelectorAll('#relask .seg [data-relsaid]')].map(b=>({k:b.getAttribute('data-relsaid'),
    p:b.getAttribute('aria-pressed'),t:b.textContent})),
   skip:!!document.querySelector('#relask .rel-act [data-relskip]'),
   ev:((CURP.practice&&CURP.practice.evidence)||[]).filter(e=>e.metric!=='observer_test').length,
   obs:((CURP.practice&&CURP.practice.evidence)||[]).filter(e=>e.metric==='observer_test').length,
   five:(typeof RV_ANSWERS!=='undefined')?RV_ANSWERS.slice():null, say:(typeof RV_SAY!=='undefined')?RV_SAY:{}};});
 ok(ask.there&&/What changed\?/.test(ask.text),'the finished card asks what changed, got "'+ask.text.slice(0,60)+'"');
 ok(ask.five&&JSON.stringify(ask.answers.map(a=>a.k))===JSON.stringify(ask.five)&&ask.five.length===6&&ask.five.indexOf('heavier')>=0,
  'with exactly the answers, the TDD\'s five and Heavier (named diff, 5 December, plan R2.9): '+JSON.stringify(ask.answers.map(a=>a.k)));
 ok(ask.answers.length===6&&ask.answers.every(a=>a.p==='false'),'and none of them chosen before the person chooses');
 ok(ask.answers.length===6&&ask.answers.every(a=>a.t===ask.say[a.k]),'each worded from the one table: '+ask.answers.map(a=>a.t).join(' / '));
 ok(ask.skip,'and a way past it, Skip');
 /* NAMED CHANGE, 25 December: the observer test answered above keeps one
    dated row of its own, so it is counted by itself and the release's own
    rows are still held to none before an answer. */
 ok(ask.obs===1,'the observer test kept its one row, '+ask.obs);
 ok(ask.ev===0,'nothing about the release is recorded before an answer, evidence '+ask.ev);
 if(ask.there)await page.click('#relask [data-relsaid="something_moved"]');
 await page.waitForTimeout(80);
 const said=await page.evaluate(()=>({said:(typeof RUN.said!=='undefined')?RUN.said:null,
  ev:((CURP.practice&&CURP.practice.evidence)||[]).filter(e=>e.metric!=='observer_test').map(e=>({m:e.metric,v:e.value,p:e.pattern_id,s:e.story_t,src:e.source,sid:e.session_id,ad:e.addrs})),
  rid:RUN.id, q:(RUN.queue||[]).map(n=>n.i), t:CURP.story.entries[CURP.story.entries.length-1].t,
  text:(document.getElementById('relask')||{}).innerText||'', disk:localStorage.getItem(PKEY)}));
 /* named diff, 5 December (plan R2.9): one answer was one record per
    address; it is one record about the session now, naming what it worked */
 ok(said.said==='something_moved'&&said.ev.length===1&&said.q.length>0,
  'one answer is one record about the session, '+said.ev.length+' for '+said.q.length+' addresses');
 ok(said.ev.length===1&&said.ev.every(e=>e.m==='release_verification'&&e.v==='something_moved'&&e.p===null&&e.sid===said.rid&&JSON.stringify(e.ad)===JSON.stringify(said.q)&&e.src==='user'),
  'each carries the metric, the answer and its own address: '+JSON.stringify(said.ev.map(e=>e.p)));
 ok(said.ev.length>0&&said.ev.every(e=>e.s===said.t),'and each names the story entry the release came from, by its t, '+said.t);
 ok(/You said: Something moved\. Kept on your record\./.test(said.text),'the card says what was kept only once it is: "'+said.text.replace(/\n/g,' ')+'"');
 ok(!!said.disk&&said.disk.indexOf('release_verification')>=0,'and it is on the disk before the reload');

 /* THE NEXT VISIT, ROUND QB. Every assertion above ran inside the one page
    that wrote the record, and nothing in this file ever loaded it back, so
    the profile boundary never saw what onboarding writes. It refused it:
    obCommit puts ob on the story entry, ENT_KEYS did not name ob, and the
    boot's validateProfile refused the whole profile, "story.entries[0] may
    not carry ob". A blank "You" opened in its place, the welcome sheet
    replayed, and the status line said nothing, because storeRefused() had
    no caller. Checked against that build first: these assertions fail on
    it and pass on the fix.

    A real reload in the same page, so the same browser store, through the
    real boot. What is compared is read off the disk before the reload and
    off the loaded record after it, never typed here. */
 const kept=await page.evaluate(()=>{const e=CURP.story.entries[CURP.story.entries.length-1];
  return {id:CURP.id, n:CURP.story.entries.length, ob:JSON.stringify(e.ob), text:e.text,
   onboarded:!!(CURP.ui&&CURP.ui.onboarded), disk:localStorage.getItem(PKEY)};});
 ok(kept.disk&&kept.disk.indexOf('"ob":')>=0,'the answers are on the disk before the reload');
 await page.reload({waitUntil:'load'}); await booted(page);
 const back=await page.evaluate(()=>{const es=(CURP&&CURP.story&&CURP.story.entries)||[], e=es[es.length-1]||{};
  return {id:CURP&&CURP.id, n:es.length, ob:JSON.stringify(e.ob), text:e.text,
   onboarded:!!(CURP&&CURP.ui&&CURP.ui.onboarded), refused:storeRefused(), unread:storeUnread(),
   profiles:PROFILES.length, status:(document.getElementById('status')||{}).textContent||''};});
 ok(back.refused.length===0,'the boundary takes the record onboarding wrote, refused '+JSON.stringify(back.refused));
 ok(back.unread===null,'and the store reads at all');
 ok(back.id===kept.id&&back.n===kept.n&&back.text===kept.text,
  'the same profile comes back after a reload, with the same story, '+back.n+' entries of '+kept.n);
 ok(back.ob===kept.ob,'and every yes, no and correction comes back as written: '+back.ob);
 /* F13 MOVED WHERE THE FIRST RUN ENDS. It ended at the hand off to the
    release, so this asserted the record said onboarding was finished. It ends
    on the end card now (ui/onboard.js obEndCard), after the release, so a
    record whose release landed and whose end card was never closed is not
    finished, and says it is at its end. tests/journey2.js walks the rest. */
 const jr=await page.evaluate(()=>(typeof journeyRead==='function'&&CURP)?journeyRead(CURP):null);
 ok(!back.onboarded&&!!jr&&jr.at==='end'&&jr.landed,'the record says the first run reached its end card and has not been closed yet: '
  +JSON.stringify(jr&&{at:jr.at,landed:jr.landed,onboarded:back.onboarded}));
 const vback=await page.evaluate(()=>((CURP&&CURP.practice&&CURP.practice.evidence)||[]).filter(e=>e.metric!=='observer_test')
  .map(e=>({m:e.metric,v:e.value,p:e.pattern_id,s:e.story_t})));
 ok(vback.length>0&&JSON.stringify(vback)===JSON.stringify(said.ev.map(e=>({m:e.m,v:e.v,p:e.p,s:e.s}))),
  'every answer comes back after the reload, linked to the same addresses and entry: '+vback.length);
 /* F13's own resume still stands: a walk that reached its end card and was
    never explicitly closed opens there again, not from the welcome, on the
    next obOpen(false). This used to be read through the real door's own
    next-visit reopen; that vehicle is gone, 18 November (loginEnter no
    longer calls obOpen at all, so it never reopens anything), and the real
    door going straight to the dashboard on every visit, first or next, is
    the new block below. What survives here is obBegin's own resume logic,
    still real and still reachable, read by calling it directly. */
 const replay=await page.evaluate(()=>{obOpen(false);
  return {open:!!(typeof OB!=='undefined'&&OB.open),step:OB.step,end:OB_END};});
 ok(replay.open&&replay.step===replay.end,'and a direct open resumes at the end of the first run, never the welcome, '
  +JSON.stringify(replay));
 /* YOUR PATTERNS, after the reload: the answer is on each released
    pattern's row as what the person said, and the graph counts it as
    evidence for nothing. Every row is listed so the check does not depend
    on which four come first. */
 /* ON SUMMARY, not the Field, 14 November: his words, "I'm not quite
    certain what that does or what it's for" took this block off the
    Field's own rail, loopPaint with it. Summary's own zone, #sumloop,
    through sumLoopSlot, is the one home left, so the check reads it there. */
 const lp=await page.evaluate(q=>{
  if(typeof setTab==='function')setTab(TAB.SUMMARY);
  if(typeof LP!=='undefined'){LP.all=true;}
  if(typeof sumRender==='function')sumRender();
  const L=loopRead(CURP), rows=L.patterns.filter(x=>q.indexOf(x.address)>=0);
  /* Your Patterns is off the Summary since 27 November (no #sumloop on the
     page), so the row is read where the renderer still produces it: the same
     block sumLoopSlot drew, built off screen. The page's own absence is held
     by tests/loopui.js. */
  const side=document.createElement('div'); side.innerHTML=sumLoopSlot(computeSeen());
  return {rows:rows.map(x=>({a:x.address,said:x.said||null,evFor:x.evFor,evAgainst:x.evAgainst})),
   rail:side?side.textContent:'',
   evEdges:traceFromRecord(CURP,practiceTraceIntents(CURP.practice)).edges.filter(e=>/^evidence:/.test(e.from)).length};},said.q);
 ok(lp.rows.length===said.q.length&&lp.rows.every(r=>r.said&&r.said.n===1&&r.said.by.something_moved===1),
  'Your patterns reads the answer on every released address\'s row: '+JSON.stringify(lp.rows.map(r=>r.said)));
 ok(lp.rows.every(r=>r.evFor===0&&r.evAgainst===0),'and never counts it as evidence for or against');
 ok(lp.evEdges===0,'and the graph holds no evidence edge for it, got '+lp.evEdges);
 ok(/"Something moved" after 1 release/.test(lp.rail),'Summary\'s zone prints it on the row, in the question\'s own words');
 await page.close();
}

console.log('\n=== the real door goes straight to the dashboard, 18 November ===');
/* HIS WORDS: "once you get past the initial attuned intro, it goes straight
   to your dashboard. We're not using any of this, these two systems
   anymore... We're just getting rid of the second tutorial stuff." The two
   systems are Source's own example read (ui/srcintro.js) and this sheet
   (ui/onboard.js); the "initial attuned intro" is the boot/loading
   animation (bootUni, ui/panels.js), untouched, named only to say it still
   runs before any of this. ui/login.js's loginEnter no longer calls srcIntro
   or obOpen on a fresh profile: it marks the profile onboarded, the same
   guarded way obClose already does leaving the sheet on its own first
   frame, saves it, lands once on Story (tabLandFirst), and renders.
   Checked against the build before this change, where a fresh profile
   behind this same door meets #srcintro, then #ob, instead. */
{
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE,{waitUntil:'load'}); await booted(page);
 await page.waitForSelector('#loginb-go',{timeout:8000});
 /* THE DOOR STILL STARTS THE FIRST VISIT, 11 December. The 18 November
    change took obOpen out of this door, and obOpen's first line was the
    only authFunnelStart a person walking in the ordinary way ever met, so
    from that day no such person made a session on the server: its last
    real one is dated 18 November, and only a quiz link (recordLinkBoot,
    ui/panels.js) still made one. Counted by wrapping the real function,
    which still runs: from a file page it returns without a request
    (ui/auth.js, the copy rule of 16 October), so the count is of the
    call and nothing leaves the machine. Checked against the build before
    the fix first, where it reads 0. */
 await page.evaluate(()=>{window.__fsN=0; const real=window.authFunnelStart;
  window.authFunnelStart=function(){ window.__fsN++; return real.apply(this,arguments); };});
 await page.evaluate(()=>{loginClose(); if(typeof loginEnter==='function')loginEnter();});
 await page.waitForTimeout(500);
 const fsN=await page.evaluate(()=>window.__fsN);
 ok(fsN===1,'the door starts the first visit session once, with no sheet, authFunnelStart called '+fsN+' time(s)');
 const d=await page.evaluate(()=>({
  srcintro:!!document.getElementById('srcintro'),
  ob:!!(typeof OB!=='undefined'&&OB.open),
  obHost:!!document.getElementById('ob')&&document.getElementById('ob').style.display!=='none',
  obDom:['[data-obpick]','[data-obfeel]','[data-obplace]','#obtext','.ob-card','.obx-slot']
   .filter(sel=>document.querySelector(sel)).length,
  onboarded:!!(CURP&&CURP.ui&&CURP.ui.onboarded),
  landed:!!(typeof STORE!=='undefined'&&STORE.get&&STORE.get(TAB_LANDED_KEY)),
  tab:(typeof S!=='undefined')?S.tab:null,
  tabIsStory:(typeof S!=='undefined'&&typeof TAB!=='undefined')?S.tab===TAB.STORY:false}));
 ok(!d.srcintro,'no Source example read opens behind the door any more');
 ok(!d.ob&&!d.obHost,'no onboarding sheet opens either, '+JSON.stringify(d));
 ok(d.obDom===0,'and none of its DOM (ask/settle/feel/body/story/mirror/bridge) is anywhere on the page, found '+d.obDom);
 ok(d.onboarded,'the profile is marked onboarded at once, the same flag a replay sets on its own leave');
 /* NAMED CHANGE, 25 December: his 22 December ruling, "Everyone lands on the
    Story page after their login, their first login" (tabLandFirst,
    ui/panels.js), took the first landing from Summary to Story. */
 ok(d.landed&&d.tabIsStory,'the one-time landing still runs, straight onto Story, tab '+d.tab);
 ok(errs.length===0,'no script error: '+errs.slice(0,3).join(' | '));

 /* a second launch of the same device is no different: nothing left to
    flip, nothing opens, the dashboard is wherever the person left it */
 await page.reload({waitUntil:'load'}); await booted(page);
 const again=await page.evaluate(()=>!!(document.getElementById('login')
  &&getComputedStyle(document.getElementById('login')).display!=='none'));
 await page.evaluate(()=>{window.__fsN=0; const real=window.authFunnelStart;
  window.authFunnelStart=function(){ window.__fsN++; return real.apply(this,arguments); };});
 /* entered whether or not the card stood, so the count below is of the door
    itself on a returning profile and not of a door that was never walked */
 await page.evaluate(()=>{ if(typeof loginClose==='function')loginClose(); if(typeof loginEnter==='function')loginEnter();});
 await page.waitForTimeout(300);
 const fsN2=await page.evaluate(()=>window.__fsN);
 ok(fsN2===0,'and a returning profile does not start another first visit, the same as obOpen never reopening for it, called '+fsN2+' time(s)'+(again?'':' (no card stood)'));
 const d2=await page.evaluate(()=>({srcintro:!!document.getElementById('srcintro'),
  ob:!!(typeof OB!=='undefined'&&OB.open)}));
 ok(!d2.srcintro&&!d2.ob,'and a later visit opens neither sheet either, '+JSON.stringify(d2));
 await page.close();
}

console.log('\n=== the Day One tutorial is deleted, not hidden (23 October) ===');
{
 /* THE HIDDEN ONE. The owner, 23 October: "I want that hidden one completely
    removed. We're not doing that anymore." It was the Day One tutorial
    (ui/tutorial.js), a second first run on this stage that no arrival
    opened, behind a switch that defaulted off and a replay button in
    Account. Read off the running page and not off the file, because the
    build's own comments say what was removed and why, and a comment is not
    the product. Every check but the last fails on 45fe5649, the build from
    before the removal: it carried tutorialOpen, TUT and the rest, the five
    poses under .tutx, the #tutorial host, and the Account row #actut. */
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const live=await page.evaluate(()=>{
  const names=Object.getOwnPropertyNames(window).filter(k=>/^(tut[A-Z]|tutorial[A-Z]|TUT($|_)|DEV_PLAY_TUTORIAL$)/.test(k))
   /* NAMED CHANGE, 25 December: the short card he asked for on 22 December
      ("There should be a pop-up with the tutorial") lives in ui/firstrun.js
      under these exact names. Anything else with the prefix still fails.
      27 December: that card gained TUT_DUE_KEY and tutBoot (a visit that ended
      first is still shown it next time) and tutOwed (the first secret waits
      for the card). */
   .filter(k=>['TUT_KEY','TUT','TUT_SVG','TUT_STEPS','tutSeen','tutOpenNow','tutEsc','tutHtml','tutBlocks','tutHits','tutPlace','tutPaint','tutCss','tutKey','tutPress','tutOpen','tutClose','tutArm','tutBusy','tutDoor','tutTry','TUT_DUE_KEY','tutOwed','tutBoot'].indexOf(k)<0);
  const css=[], walk=list=>list.forEach(r=>{
   if(r.selectorText&&/tutx|tut-on/.test(r.selectorText))css.push(r.selectorText);
   if(r.cssRules)walk([].slice.call(r.cssRules));});
  [].slice.call(document.styleSheets).forEach(sh=>{ try{ walk([].slice.call(sh.cssRules)); }catch(e){} });
  return {names:names, css:css, host:!!document.getElementById('tutorial'),
   welcome:!!document.getElementById('paidwelcome'), tut:document.querySelectorAll('[data-tut]').length};});
 ok(live.names.length===0,'no name of the Day One tutorial is left on the page: '+JSON.stringify(live.names));
 ok(live.css.length===0,'no rule of its poses is left in the style: '+JSON.stringify(live.css.slice(0,3)));
 ok(!live.host&&live.welcome&&live.tut===0,'its sheet host is gone, and the welcome after paying has a host of its own: '
  +JSON.stringify({host:live.host,welcome:live.welcome,tut:live.tut}));
 const acc=await page.evaluate(()=>{ setTab(TAB.SETTINGS);
  const s=document.getElementById('settings')||document.body;
  return {ob:!!document.getElementById('acob'), tut:!!document.getElementById('actut'), dayone:/Day One/i.test(s.innerText||'')};});
 ok(acc.ob&&!acc.tut&&!acc.dayone,'Account offers the onboarding again and nothing else: '+JSON.stringify(acc));
 ok(errs.length===0,'no script error: '+errs.slice(0,3).join(' | '));
 await page.close();
}

console.log('\n=== the first run\'s own stage: no chrome, a ghost with no live control, still under reduced motion (round QJ) ===');
/* HELD ON THE DAY ONE TUTORIAL'S WALK UNTIL 23 OCTOBER. That sequence stood
   on this same stage (obStage, obSwap) and was the only walk these checks
   rode; it was removed that day. The stage is the first run's and still does
   every one of them, so they ride the first run now: it fills the viewport
   with no card chrome, its rail has the first run's stations, nothing is lit
   on arrival, a step change leaves a ghost that carries no live control, the
   rail and the pose follow the step, Not now takes the stage down and gives
   the host back plain, and with reduced motion set nothing on it runs at
   all, pseudo elements included. Opened as a replay, obOpen(true), so no
   record is written. */
for(const calm of [false,true]){
 const ctx=await browser.newContext({viewport:{width:1600,height:1000},reducedMotion:calm?'reduce':'no-preference'});
 const page=await ctx.newPage();
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const tag=calm?'reduced motion: ':'';
 const running=()=>page.evaluate(()=>{const h=document.getElementById('ob');
  return document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.target&&h.contains(a.effect.target))
   .map(a=>(a.animationName||a.transitionProperty||'script')+(a.effect.pseudoElement||'')).slice(0,6);});
 await page.evaluate(()=>{ loadP(0); obOpen(true); });
 await page.waitForTimeout(calm?60:2600);
 const s0=await page.evaluate(()=>{const h=document.getElementById('ob'), r=h.getBoundingClientRect(),
   c=h.querySelector('.obx-slot .ob-card'), cs=c?getComputedStyle(c):null;
  return {full:r.width===innerWidth&&r.height===innerHeight, stage:h.classList.contains('obx'),
   border:cs?cs.borderTopWidth:'-', bg:cs?cs.backgroundColor:'-', dots:h.querySelectorAll('.obx-rail .ob-dot').length,
   n:OB_NSTEPS, inCard:c?c.querySelectorAll('.ob-dot,.ob-wash').length:-1, lit:h.querySelectorAll('.obx-near .obx-s.on').length,
   appHidden:getComputedStyle(document.querySelector('.app')).visibility==='hidden'};});
 ok(s0.full&&s0.stage,tag+'the first run fills the viewport on the stage, '+JSON.stringify(s0));
 ok(s0.border==='0px'&&/rgba\(0, 0, 0, 0\)|transparent/.test(s0.bg)&&s0.inCard===0,
  tag+'no card chrome: no border, no fill, no wash and no dots inside the column, '+s0.border+' '+s0.bg+' '+s0.inCard);
 ok(s0.dots===s0.n&&s0.appHidden,tag+'the first run\'s '+s0.n+' stations on the rail and the app out of the picture, '+s0.dots);
 ok(s0.lit===0,tag+'nothing is lit on arrival, '+s0.lit);
 if(calm)ok((await running()).length===0,tag+'nothing runs on arrival, '+JSON.stringify(await running()));
 await page.click('#ob .obx-slot [data-ob="next"]'); await page.waitForTimeout(calm?60:120);
 const s1=await page.evaluate(()=>({step:OB.step,
  ghosts:document.querySelectorAll('#ob .obx-ghost').length,
  ghostLive:document.querySelectorAll('#ob .obx-ghost [data-ob],#ob .obx-ghost [id]').length}));
 if(calm){
  ok(s1.ghosts===0,tag+'no ghost is made, '+s1.ghosts);
  ok((await running()).length===0,tag+'nothing runs on the step change, '+JSON.stringify(await running()));}
 else ok(s1.step===1&&s1.ghosts===1&&s1.ghostLive===0,tag+'the old card leaves as one ghost with no live control or id in it, '+JSON.stringify(s1));
 /* Ask moves on the pick, Settle on Continue, Feel on the pick */
 for(const sel of ['[data-obpick="0"]','[data-ob="next"]','[data-obfeel="0"]']){
  await page.click('#ob .obx-slot '+sel); await page.waitForTimeout(calm?60:120);
  if(calm)ok((await running()).length===0,tag+'nothing runs on the step after '+sel+', even under a pointer that has not moved: '+JSON.stringify(await running()));}
 const s4=await page.evaluate(()=>({step:OB.step, ds:document.getElementById('ob').getAttribute('data-step'),
  name:(document.querySelector('#ob .obx-step')||{}).textContent||''}));
 ok(s4.step===4&&s4.ds==='4'&&new RegExp('Step 5 of '+s0.n+'(?!\\d)').test(s4.name),tag+'the rail and the pose follow the step, '+JSON.stringify(s4));
 await page.click('#ob .obx-top [data-ob="skip"]'); await page.waitForTimeout(700);
 const out=await page.evaluate(()=>{const h=document.getElementById('ob');
  return {shown:getComputedStyle(h).display, cls:h.className, app:getComputedStyle(document.querySelector('.app')).visibility};});
 ok(out.shown==='none'&&!/obx/.test(out.cls)&&out.app!=='hidden',
  tag+'Not now takes the stage down and gives the host back plain, '+JSON.stringify(out));
 ok(errs.length===0,tag+'no script error, '+errs.slice(0,3).join(' | '));
 await ctx.close();}

console.log('\n=== what changed: every answer kept across a reload, Skip and leaving keep nothing ===');
{
 /* EIGHT FRESH STORES. The six answers (Heavier since 5 December), Skip, and Done pressed with nothing
    answered, each on its own browser context so nothing carries over, each
    through a real story commit and a real release to its own cooldown, then
    reloaded. Nothing changed and not sure are asserted exactly as a positive
    answer is: the TDD's "the user must not be forced to report a positive
    result" is only true if the negative ones are kept as well. */
 const CASES=[['feel_different','answer'],['see_differently','answer'],['something_moved','answer'],
  ['nothing_changed','answer'],['heavier','answer'],['not_sure','answer'],[null,'skip'],[null,'leave']];
 for(const [want,how] of CASES){
  const ctx=await browser.newContext({viewport:{width:1600,height:1000}});
  const page=await ctx.newPage();
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
  const tag=how==='answer'?want:'no answer, by '+how;
  /* THE COMMIT AND THE HAND OFF. This rode the Day One tutorial's screens
     until that sequence was removed on 23 October. It now makes the same two
     calls those screens made, and nothing more: the Story page's own commit
     (stCommit) and the first release's own plan (obMini), handed to the
     release's one entry, relPick, as the mini release with the entry it came
     from. The release card under test is the same card, run the same way. */
  await page.evaluate(SHRINK);
  /* the read is kept before the commit, as the tutorial kept it: stCommit
     clears ST_PARSED once the entry is on (ui/storyui.js) */
  const handed=await page.evaluate(story=>{ loadP(0);
   const ps=parseStory(story); ST_TEXT=story; ST_PARSED=ps; const c=stCommit();
   const pl=(c&&c.ok)?obMini(obImprints(ps)):null;
   if(pl&&pl.ok)relPick(pl.addrs,{mini:true,story_t:c.t});
   return {committed:!!(c&&c.ok&&c.k), planned:!!(pl&&pl.ok), open:!!(typeof RUN!=='undefined'&&RUN.open)};},REAL_STORY);
  ok(handed.committed&&handed.planned&&handed.open,tag+': the story is committed and its first release opens: '+JSON.stringify(handed));
  await page.waitForTimeout(120);
  const d=await page.$('#reldose');
  if(d){await d.evaluate(el=>{el.value='1';el.dispatchEvent(new Event('change'));});}
  await page.click('#relgo');
  await page.click('#relbegin');
  await answerObserver(page);
  await page.waitForFunction(()=>RUN.phase==='done'&&RUN.cool>=COOLING.length,null,{timeout:60000}).catch(()=>{});
  /* past the two minutes, round QH, through the button a person uses */
  await page.evaluate(()=>{const r=(RUN.settleAt&&(RUN.settleAt-=REL_SETTLE_S*1000,relSecond()),null); if(r)r.click();});
  const pre=await page.evaluate(()=>({asked:!!document.querySelector('#relask .seg'),
   ev:((CURP.practice&&CURP.practice.evidence)||[]).length, q:(RUN.queue||[]).map(n=>n.i),
   t:(CURP.story.entries[CURP.story.entries.length-1]||{}).t}));
  ok(pre.asked&&pre.ev===0&&pre.q.length>0,tag+': asked, with nothing recorded yet');
  if(pre.asked){
   if(how==='answer')await page.click('#relask [data-relsaid="'+want+'"]');
   else if(how==='skip'){const sb=await page.$('#relask [data-relskip]');
    ok(!!sb,tag+': the card offers Skip'); if(sb)await sb.click();}}
  if(how==='leave')await page.click('#relclose');
  await page.waitForTimeout(80);
  if(how==='skip'){
   const sk=await page.evaluate(()=>({said:(document.getElementById('relsaid')||{}).textContent||'',
    ev:((CURP.practice&&CURP.practice.evidence)||[]).length}));
   ok(/Skipped\. No answer was recorded\./.test(sk.said)&&sk.ev===0,tag+': the card says no answer was kept, and none was: "'+sk.said+'", evidence '+sk.ev);}
  await page.reload({waitUntil:'load'}); await booted(page);
  const back=await page.evaluate(q=>{
   const ev=((CURP.practice&&CURP.practice.evidence)||[]).filter(e=>e.metric==='release_verification');
   /* THE GRAPH, read directly: every edge that leaves an evidence node, and
      every edge that lands on a released address's pattern from one */
   const g=traceFromRecord(CURP,practiceTraceIntents(CURP.practice||null));
   return {ev:ev.map(e=>({v:e.value,p:e.pattern_id,s:e.story_t,ad:e.addrs})), refused:storeRefused().length,
    rows:loopRead(CURP).patterns.filter(x=>x.said&&x.said.n).map(x=>({a:x.address,by:x.said.by,evFor:x.evFor})),
    evEdges:g.edges.filter(e=>/^evidence:/.test(e.from)).map(e=>e.from+' '+e.edge+' '+e.to),
    onReleased:g.edges.filter(e=>/^evidence:/.test(e.from)&&q.some(a=>e.to==='pattern:'+a)).length};},pre.q);
  ok(back.refused===0,tag+': the record is taken back at the boundary');
  ok(back.evEdges.length===0&&back.onReleased===0,tag+': the graph holds no evidence edge for it, to a released address or anywhere: '+JSON.stringify(back.evEdges));
  if(how==='answer'){
   ok(back.ev.length===1&&back.ev.every(e=>e.v===want),
    tag+': kept across the reload as '+want+', once for the session, '+JSON.stringify(back.ev.map(e=>e.v)));
   ok(back.ev.length===1&&back.ev.every(e=>e.p===null&&JSON.stringify(e.ad)===JSON.stringify(pre.q)&&e.s===pre.t),tag+': linked to the addresses it worked and the story entry');
   ok(back.rows.length===pre.q.length&&back.rows.every(r=>r.by[want]===1&&r.evFor===0),
    tag+': Your patterns shows it on each row and never as support');}
  else{
   ok(back.ev.length===0,tag+': nothing is on the record after the reload, '+JSON.stringify(back.ev.map(e=>e.v)));
   ok(back.rows.length===0,tag+': and Your patterns grows no row from it, '+back.rows.length);}
  ok(errs.length===0,tag+': no script error: '+errs.slice(0,3).join(' | '));
  await ctx.close();}
}

console.log('\n=== the mirror is checked against the engine directly, never trusted by eye ===');
{
 /* THE TOOL AGAINST A KNOWN CASE, so this file does not repeat the lesson
    CLAUDE.md names: reproduce before trusting. A sentence with nothing for
    the sniffer to read prints the honest-empty line, never a fabricated
    finding. */
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const q=await page.evaluate(story=>{
  loadP(0);
  ST_TEXT=story; ST_PARSED=parseStory(story);
  const direct=ST_PARSED.imprints.length;
  obOpen(true);
  OB.step=5; obRender();
  document.getElementById('obtext').value=story;
  document.getElementById('obtext').dispatchEvent(new Event('input'));
  document.getElementById('obdone').click();
  const text=document.querySelector('.ob-card').innerText;
  const rows=document.querySelectorAll('[data-obrow]').length;
  document.querySelector('[data-ob="mirrorcommit"]').click();
  return {direct:direct,shown:text,rows:rows,k:OB.commit.k};
 },'the weather was fine today and nothing much happened');
 ok(q.direct===0,'a check sentence the engine itself reads as nothing, confirmed off parseStory directly');
 ok(q.k===0&&q.rows===0,'the onboarding reads the identical nothing, same engine call, and shows no address');
 ok(/Nothing in that one lit anything the engine could name/.test(q.shown),
  'and says so in the honest-empty words, never inventing a finding');
 await page.close();
}

console.log('\n=== F4: the mirror says which addresses are guesses, on the review\'s own sentences ===');
{
 /* THE SENTENCES ARE THE FUNNEL REVIEW'S OWN (REVIEW-funnel/FINAL-SPEC.md,
    section 3), the three walks that measured the defect: Diane's twelve
    addresses, every one inferred; Marcus's angry, which names anger and
    never says Pride; Angela's bereavement, inferred, with Martyrdom in it.
    And one more, "I am exhausted", which states a feeling (apathy) the Solar
    seat has no address for, the one case where a stated feeling sits at an
    address of another family. Each is checked against parseStory for that
    exact string, never against a number typed here. */
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const read=story=>page.evaluate(story=>{
  loadP(0); obOpen(true); OB.step=5; obRender();
  const ta=document.getElementById('obtext'); ta.value=story; ta.dispatchEvent(new Event('input'));
  document.getElementById('obdone').click();
  const p=parseStory(story), card=document.querySelector('.ob-card');
  const grp=[...card.querySelectorAll('.ob-grp')].map(g=>g.innerText);
  const firstGrp=card.querySelector('.ob-grp');
  const lead=firstGrp?firstGrp.querySelector('p').innerText:'';
  return {text:card.innerText, grp:grp, lead:lead,
   inferred:p.imprints.filter(i=>i.inferred).length, stated:p.imprints.filter(i=>!i.inferred).length,
   guessTags:card.querySelectorAll('.ob-tag:not(.ob-tag-said)').length,
   saidTags:card.querySelectorAll('.ob-tag-said').length,
   rows:card.querySelectorAll('[data-obrow]').length, seats:grp.length,
   entries:(CURP.story&&CURP.story.entries||[]).length};},story);
 const diane=await read('I snapped at my co-founder in front of the team and I cannot stop replaying it.');
 ok(diane.stated===0&&diane.inferred>0,'Diane\'s sentence is all inferred by parseStory itself, '+diane.inferred+' inferred, '+diane.stated+' stated');
 ok(diane.saidTags===0&&diane.guessTags===diane.rows,'and every address on her mirror is tagged a guess, none as her words');
 ok(/^At your (Solar|Sacral|3rd Eye|Heart|Root|Throat|Crown) point\./.test(diane.lead),
  'with nothing stated, each seat leads, not an address name, got "'+diane.lead.slice(0,40)+'"');
 ok(/snapped/.test(diane.text),'and the seat is tied to her own word that put weight there');
 ok(!/around the word/i.test(diane.text),'never "around the word" for a word she did not say');
 ok(diane.rows===diane.seats,'one address per seat shows, the rest behind a button that says how many: rows '+diane.rows+' seats '+diane.seats);
 ok(/more guesses at this point/.test(diane.text),'and that button says they are guesses');
 ok(diane.entries===0,'nothing is written while she reads it');

 const marcus=await read('My partner says I am impossible to work with. She is probably right and I am still angry about it.');
 ok(marcus.stated>0,'Marcus\'s "angry" is stated by parseStory itself, '+marcus.stated+' stated');
 ok(marcus.saidTags===marcus.rows&&marcus.guessTags===0,'and his mirror tags his address as named by him, not as a guess');
 ok(/Your word .angry. named/.test(marcus.text),'quoting the word he actually used');
 ok(/you named anger/.test(marcus.text)&&!/around the word/i.test(marcus.text),
  'the tag says he named anger, and nowhere that he said Pride');

 const angela=await read('My mother died last spring and I keep feeling her in my chest when I try to sleep.');
 ok(angela.stated===0&&angela.guessTags===angela.rows,'Angela\'s bereavement is all guesses and says so');
 ok(/The engine.s guess, from your Heart point/.test(angela.text),'in the review\'s own words: the engine\'s guess, from your Heart seat');
 const ang2=await page.evaluate(()=>{
  OB.more[OB.read[0].id]=true; obRender();
  const r=[...document.querySelectorAll('[data-obrow]')].find(x=>/Martyrdom/.test(x.innerText));
  return r?{guess:!!r.querySelector('.ob-tag:not(.ob-tag-said)'),text:r.innerText}:null;});
 ok(!ang2||(ang2.guess&&/guess/.test(ang2.text)),
  'a moral word on a bereavement, if the engine reaches it, is shown as a guess, got '+(ang2&&ang2.text));
 /* SHE SAYS NOT ME TO ALL OF IT, AND THE NO LANDS. Nothing goes to a release. */
 const ang3=await page.evaluate(()=>{
  /* each press redraws the card, so the next unpressed control is found
     again every time rather than clicking a list of detached buttons */
  let b; while((b=document.querySelector('[data-obans="no"][aria-pressed="false"]')))b.click();
  document.querySelector('[data-ob="mirrorcommit"]').click();
  const e=CURP.story.entries[CURP.story.entries.length-1];
  return {bridge:document.querySelector('.ob-card').innerText, release:!!document.querySelector('[data-ob="release"]'),
   no:(e.ob&&e.ob.no||[]).length, yes:(e.ob&&e.ob.yes||[]).length, shown:OB.read.reduce((a,g)=>a+g.rows.length,0)};});
 ok(!ang3.release&&/did not say yes to any place/.test(ang3.bridge),'a no to every address offers no release on them');
 ok(ang3.no===ang3.shown&&ang3.yes===0,'and every no is on her record as a no, '+ang3.no+' of '+ang3.shown);

 const tired=await read('I am exhausted.');
 ok(tired.stated>0&&/you named apathy/.test(tired.text),'"exhausted" names apathy, stated');
 ok(/has no place for apathy, so the engine holds it here/.test(tired.text)&&!/One place apathy sits/.test(tired.text),
  'and where the seat has no apathy address the card says so, never "one place apathy sits"');

 /* LEAVING BEFORE COMMIT KEEPS NOTHING AND LOSES NOTHING. */
 const esc=await page.evaluate(()=>{
  loadP(0); const n0=(CURP.story&&CURP.story.entries||[]).length;
  obOpen(true); OB.step=5; obRender();
  const ta=document.getElementById('obtext'); ta.value='I snapped at my brother and I hate it.'; ta.dispatchEvent(new Event('input'));
  document.getElementById('obdone').click();
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  return {n0:n0, n1:(CURP.story&&CURP.story.entries||[]).length, pending:ST_TEXT,
   status:(document.getElementById('status')||{}).textContent};});
 ok(esc.n1===esc.n0,'Escape on the mirror writes no entry');
 ok(/snapped at my brother/.test(esc.pending),'and the words wait as the Story tab\'s pending text');
 ok(/Nothing committed/.test(esc.status||''),'and the status line says so, got "'+esc.status+'"');
 ok(errs.length===0,'no script error: '+errs.slice(0,3).join(' | '));
 await page.close();
}

console.log('\n=== F5 on F4: one yes is a release of one place, whatever the story read ===');
{
 /* THE PLAN READS THE ANSWERS, NOT THE STORY. The same sentence that read
    more than three addresses above, with a yes to exactly one of them. Fed
    the raw read, the plan would take three; fed the yes rows, it takes the
    one. Checked both ways off onbMiniPlan itself, so the difference is
    measured and not assumed. */
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const one=await page.evaluate(story=>{
  loadP(0); obOpen(true); OB.step=5; obRender();
  const ta=document.getElementById('obtext'); ta.value=story; ta.dispatchEvent(new Event('input'));
  document.getElementById('obdone').click();
  const raw=onbMiniPlan(CURP,{imprints:parseStory(story).imprints});
  const b=document.querySelector('[data-obans="yes"]'), i=+b.getAttribute('data-obi'); b.click();
  document.querySelector('[data-ob="mirrorcommit"]').click();
  return {i:i, raw:raw, pl:OB.plan, bridge:document.querySelector('.ob-card').innerText};},REAL_STORY);
 ok(one.raw&&one.raw.ok&&one.raw.addrs.length===3,'fed the raw story read, the plan would take three: '+JSON.stringify(one.raw&&one.raw.addrs));
 ok(one.pl&&one.pl.ok&&JSON.stringify(one.pl.addrs)===JSON.stringify([one.i])&&one.pl.lines===4,
  'fed the one yes, it takes that one place and its four lines: '+JSON.stringify(one.pl&&{a:one.pl.addrs,l:one.pl.lines}));
 ok(/\b4 lines, all at one place\b/.test(one.bridge)&&!/touched|wait for your next/.test(one.bridge),
  'and the card says four lines at one place, with no count of places waiting');
 ok(errs.length===0,'no script error: '+errs.slice(0,3).join(' | '));
 await page.close();
}

console.log('\n=== a record the boundary refuses at boot is reported, and kept, never silent (round QB) ===');
{
 /* storeRefused() had no caller, so a store that parsed but held a record the
    boundary would not take opened a blank profile and said nothing. The record
    here is what onboarding writes, with one answer made impossible: the same
    place both yes and no, which OB.ans cannot hold. Checked against the build
    before the fix, where the status assertion fails because nothing is said. */
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE,{waitUntil:'load'}); await booted(page);
 const seeded=await page.evaluate(()=>{
  const p=saveProfile(blankProfile('Kept'));
  const i=NODES.filter(n=>n.cf)[0].i;
  p.story={entries:[{t:new Date().toISOString(),text:'I felt tight in my chest',imprints:1,bands:{heart:5},
   ob:{pick:0,feel:0,place:3,yes:[i],no:[i]}}]};
  const raw=JSON.stringify([p]); localStorage.setItem(PKEY,raw); return raw;});
 await page.reload({waitUntil:'load'}); await booted(page);
 const r=await page.evaluate(()=>({refused:storeRefused(), names:PROFILES.map(p=>p.name),
  log:MSG_LOG.map(m=>m.kind+': '+m.msg), disk:localStorage.getItem(PKEY)}));
 ok(r.refused.length===1&&/ob\.no\[0\] is also a yes/.test(r.refused[0].errs.join(' ')),
  'the impossible answer is refused by name, '+JSON.stringify(r.refused));
 ok(r.log.some(m=>/^fail: One saved profile could not be read by this version of the app, so this is a new blank profile\. It is kept in this browser, untouched\.$/.test(m)),
  'and the person is told, on the status line, that it was not read and is kept: '+JSON.stringify(r.log));
 const disk=JSON.parse(r.disk||'[]');
 ok(disk.some(p=>p.name==='Kept'&&JSON.stringify(p)===JSON.stringify(JSON.parse(seeded)[0])),
  'and the refused record is still on the disk, byte for byte the same, beside the blank');
 ok(r.names.indexOf('Kept')<0,'and it is never loaded or shown');
 ok(errs.length===0,'no script error: '+errs.slice(0,3).join(' | '));
 await page.close();
}

console.log('\n=== the Account header names the account signed in (ab691ec, ported) ===');
/* The Account page's header named the profile and never the account it is
   signed in under, and the email stood only on the Account section's own row,
   so Security and Billing, which describe the account, did not say which one.
   Billing is read here for that reason.

   The session is put in place with authKeep, the one writer a real sign in
   uses, and the server is pointed at a port nothing listens on, so nothing
   leaves this machine: the header reads the held session and asks nobody.
   The name is read off the page's own rule, capName of the open profile's
   name, so this checks where the email sits and not what a profile is called.

   Checked against main before the port, where the signed in check fails on no
   email, and against the port, where both pass. */
{
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 const errs=[]; page.on('pageerror',e=>errs.push(e.message));
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const hd=await page.evaluate(mail=>{AUTH_API='http://127.0.0.1:1';
  authKeep({token:'t-header',email:mail,accountId:'acc_header'});
  ACC_OPEN='billing'; setTab(TAB.SETTINGS); render(); renderAccount();
  const want=capName((CURP&&CURP.name)||'You');
  const h=document.querySelector('#settings .ac-hd'), e=h&&h.querySelector('h2+.ac-em');
  const out={want:want, name:h&&(h.querySelector('h2')||{}).textContent, em:e?e.textContent:null};
  authForget(); renderAccount();
  const h2=document.querySelector('#settings .ac-hd');
  out.outName=h2&&(h2.querySelector('h2')||{}).textContent; out.outEm=!!(h2&&h2.querySelector('.ac-em'));
  return out;},'header@example.invalid');
 ok(hd.name===hd.want&&hd.em==='header@example.invalid',
  'signed in, the Account header carries the profile name and, under it, the account: '+JSON.stringify(hd));
 ok(hd.outName===hd.want&&!hd.outEm,'signed out, it carries the name alone, with no empty line under it');
 /* THE ACCOUNT ID, 22 December. The owner needs it for OWNER_ACCOUNT_IDS and
    could not read it anywhere. Signed in only: a monospace line and a copy
    symbol whose meaning is on hover (gloss.js), no caption. The clipboard is
    stubbed, and again removed, to hold the select-all fallback. Both report
    through status(). */
 const ai=await page.evaluate(async()=>{AUTH_API='http://127.0.0.1:1';
  const out={};
  ACC_OPEN='account'; setTab(TAB.SETTINGS); render(); renderAccount();
  out.outRow=!!document.querySelector('#settings #acid')||!!document.getElementById('acidcopy');
  authKeep({token:'t-acid',email:'acid@example.invalid',accountId:'acc_Zx81QfT3kLm0'});
  renderAccount();
  const row=document.getElementById('acid'), btn=document.getElementById('acidcopy');
  out.text=row&&row.textContent; out.mono=row?/mono|courier|menlo|consolas/i.test(getComputedStyle(row).fontFamily):false;
  out.tip=btn&&btn.getAttribute('data-tip'); out.label=btn&&btn.getAttribute('aria-label'); out.tag=btn&&btn.tagName;
  const sec=document.querySelector('#settings')||document.body; out.caption=/copy the code|give this to/i.test(sec.innerText);
  let wrote=null; Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{wrote=t;return Promise.resolve();}},configurable:true});
  btn.click(); await new Promise(r=>setTimeout(r,60)); out.wrote=wrote; out.st=document.getElementById('status').textContent; out.kind=document.getElementById('status').getAttribute('data-kind');
  Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});
  document.getElementById('acidcopy').click(); await new Promise(r=>setTimeout(r,60));
  out.sel=String(getSelection()); out.st2=document.getElementById('status').textContent;
  authKeep({token:'t-acid2',email:'acid@example.invalid',accountId:null}); renderAccount();
  out.noId=!document.getElementById('acid');
  authForget(); renderAccount(); out.gone=!document.getElementById('acid');
  return out;});
 ok(ai.outRow===false&&ai.gone===true,'signed out, there is no Account id row: '+JSON.stringify([ai.outRow,ai.gone]));
 ok(ai.text==='acc_Zx81QfT3kLm0'&&ai.mono,'signed in, the Account id is its own monospace line: '+JSON.stringify([ai.text,ai.mono]));
 ok(ai.tag==='BUTTON'&&ai.label&&ai.tip&&ai.tip.length>10&&!ai.caption,'its copy symbol is a button with its meaning on hover and no caption: '+JSON.stringify([ai.tag,ai.label,ai.tip,ai.caption]));
 ok(ai.wrote==='acc_Zx81QfT3kLm0'&&/copied/i.test(ai.st)&&ai.kind==='ok','copy writes the id and says so through status: '+JSON.stringify([ai.wrote,ai.st,ai.kind]));
 ok(ai.sel==='acc_Zx81QfT3kLm0'&&ai.st2&&ai.st2!==ai.st,'with no clipboard the id is selected and status says so: '+JSON.stringify([ai.sel,ai.st2]));
 ok(ai.noId===true,'a session with no account id shows no row');
 ok(errs.length===0,'no script error: '+errs.slice(0,3).join(' | '));
 await page.close();
}

console.log('\n=== Is this a crisis, on the welcome and after it (16 October) ===');
/* His words: "Maybe [the crisis check] belongs in the pop-up, the welcome.
   Maybe it's an option. Is this a crisis? Hit that button. Tell me about it.
   Do you need immediate emergency contact, or would you like to talk it
   through? It's always a story."

   Walked through the real door at both widths, the way a stranger meets it:
   the button is on the login card and on the first run's stage, it opens one
   panel, the panel's first choice shows the three numbers as links, Escape
   shuts the panel and only the panel, Talk it through lands in the Story box,
   and the profile menu carries the same press after the first run. And the
   cards it sits on are read back word for word, so the button cannot have
   moved anything else on them. SHOTS=dir saves the pictures. Checked against
   the build before the button, where it fails at its first row, on the
   missing button, and cannot go on. */
{
 /* REMOVED, 11 November: his ruling, "if you can't fix it in 1 batch, turn
    it off in 1 batch." crisisBtn/crisisReachBtn/crisisFloor (atuned_src/
    ui/crisis.js) each return '' unconditionally now, so none of the four
    surfaces this block used to walk (the login card, the first run's
    stage, the Story page's own doors, the profile menu) prints a
    [data-crisis] button or a [data-pmcrisis] row, and #crisis is never
    created since nothing left calls crisisOpen(). This file used to walk
    the real door at both widths, read each card back word for word so the
    button could not be shown to have displaced anything on it, follow
    Reach someone now and Talk it through, and check the way back from the
    Story page; none of that is reachable any more, so this checks absence
    everywhere the button used to be instead. The login card's two ways
    in (Guest removed 12 November) and the first run's own card content and step flow are exercised
    elsewhere in this file without a crisis assertion riding along, so
    dropping the word-for-word re-read here loses no real coverage.
    Checked against the build before the removal, where this fails on
    finding the button. */
 for(const [w,h] of [[1600,1000],[390,844]]){
  const at=' at '+w;
  const page=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE,{waitUntil:'load'}); await booted(page);
  await page.waitForSelector('#loginb-go',{timeout:8000});
  await page.waitForTimeout(400);
  const none=sel=>page.evaluate(sel=>!document.querySelector(sel),sel);

  /* the login door, the first card */
  ok(await none('#login [data-crisis]'),'no crisis door on the login card'+at);
  ok(await none('#crisis'),'and no panel host has ever been created'+at);
  const acts=await page.evaluate(()=>[...document.querySelectorAll('#login .ob-acts .btn')].map(b=>b.textContent));
  ok(JSON.stringify(acts)==='["Log in","Create account"]','its two ways in are unchanged, Guest removed'+at+', '+JSON.stringify(acts));

  /* the first run's stage, every step, and the Story page it can reach.
     THE REAL DOOR NO LONGER OPENS THE SHEET, 18 November: loginEnter goes
     straight to the dashboard now. This check is not about the door, only
     about the stage once a sheet is open, so it opens one directly the same
     way the stage-mechanics block below already does for a replay. */
  await page.evaluate(()=>{loginClose(); if(typeof obOpen==='function')obOpen(false);}); await page.waitForTimeout(500);
  ok(await none('#ob [data-crisis]')&&await none('#ob .obx-crx'),'no crisis door anywhere on the first run\'s stage'+at);
  const arrive=await page.evaluate(()=>({h:(document.querySelector('#ob .ob-card .ob-h')||{}).textContent,
   acts:[...document.querySelectorAll('#ob .ob-card .ob-acts .btn')].map(b=>b.textContent)}));
  ok(arrive.h==='This is you, and it is okay.'&&JSON.stringify(arrive.acts)==='["Come in","Not now"]',
   'the card itself is unchanged'+at+', '+JSON.stringify(arrive));
  await page.click('[data-ob="next"]'); await page.waitForTimeout(400);
  ok(await none('#ob [data-crisis]'),'nor on the next step'+at);
  await page.click('[data-ob="back"]'); await page.waitForTimeout(400);
  await page.evaluate(()=>{if(typeof obClose==='function')obClose(); setTab(TAB.STORY); render();});
  await page.waitForTimeout(300);
  ok(await none('[data-crisis="reachnow"]')&&await none('#stcrisis'),
   'and the Story page carries no reach door and no crisis line'+at);
  /* COMMIT IS ON REFLECT, 4 December, his words: "we're going to get rid of
     the commit icon... All those items will be in the dashboard." Story at
     rest carries none, and Reflect, the same page in Full, carries it. */
  const commitHere=await page.evaluate(async()=>{const story=!!document.getElementById('stapply');
   setTab(TAB.REFLECT); await new Promise(r=>setTimeout(r,250));
   const reflect=!!document.getElementById('stapply');
   STV.dash=false; setTab(TAB.STORY); render(); return !story&&reflect;});
  ok(commitHere,'with Commit on Reflect and not on Story'+at);

  /* after the first run, the profile menu */
  await page.click('#profbtn'); await page.waitForTimeout(250);
  ok(await none('#profmenu [data-pmcrisis]'),'no crisis row in the profile menu'+at);
  await page.keyboard.press('Escape'); await page.waitForTimeout(150);

  ok(await none('#crisis'),'the panel was never created by any of the above'+at);
  ok(errs.length===0,'no script error'+at+': '+errs.slice(0,3).join(' | '));
  await page.close();
 }
}

console.log('\n=== the floor band prints no crisis door any more, 11 November ===');
/* REMOVED: crisisFloor (atuned_src/ui/crisis.js) returns '' unconditionally
   now, so the lowest band's own "Where it goes" sentence on Summary, and
   the band drill's side panel that used to carry the same button, both
   print nothing where it sat. This used to check the button stood
   directly under that sentence, at the release button's own size and
   ink; with no button left, this checks its absence on both surfaces
   instead. Checked against the build before the removal, where this
   fails on finding the button. */
{
 for(const [w,h] of [[1600,1000],[390,844]]){
  const at=' at '+w;
  const page=await browser.newPage({viewport:{width:w,height:h}});
  const errs=[]; page.on('pageerror',e=>errs.push(e.message));
  await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
  await page.waitForTimeout(300);
  const who=await page.evaluate(()=>{const all=PEOPLE.map((x,i)=>{loadP(i); const r=compute();
    return {i,nm:x.nm,at:r.tier&&TIER_BY[r.tier]?TIER_BY[r.tier].at:null};});
   return {floor:all.find(x=>x.at===0)};});
  ok(!!who.floor,'the roster still has a profile on the floor band'+at+', '+JSON.stringify(who));
  if(!who.floor){ await page.close(); continue; }
  await page.evaluate(i=>{loadP(i);setTab(TAB.SUMMARY);render();},who.floor.i);
  await page.waitForTimeout(500);
  const none=sel=>page.evaluate(sel=>!document.querySelector(sel),sel);
  ok(await none('[data-crisis]')&&await none('.crx-near'),'the floor band prints no crisis door'+at);
  /* positive and negative carry their plain meaning in the sentence that says
     them, round PO's rule, and the meaning is the glossary's own sentence.
     Renamed from benign/malignant, 30 October, his words: "change it to
     positive and negative". Unrelated to the button; kept because the
     block already has the floor-band profile loaded for it. */
  const lean=await page.evaluate(()=>{const p=[...document.querySelectorAll('.s-story .s-p')]
    .map(e=>e.textContent).find(t=>/Your energy leans (positive|negative)/.test(t))||'';
   const w=(p.match(/Your energy leans (positive|negative)/)||[])[1]||null;
   return {w, p, says:w?unpackOf(w,'rail'):null};});
  ok(lean.w&&lean.says&&lean.p.indexOf(lean.says)>lean.p.indexOf('Your energy leans'),
   'the reading says what '+lean.w+' means in the same sentence run'+at+', '+JSON.stringify(lean.p.slice(0,200)));
  /* the band drill (runCompassDrill, the side panel the band label opens)
     used to carry the same button; it carries nothing now either */
  await page.evaluate(()=>{S.pin=null; runCompassDrill(); render();}); await page.waitForTimeout(400);
  ok(await none('.crx-near')&&await none('[data-crisis]'),'nor does the band drill'+at);
  ok(errs.length===0,'no script error'+at+': '+errs.slice(0,3).join(' | '));
  await page.close();
 }
}

console.log('\n=== J0, the distress gap, reported rather than papered over ===');
/* THIS IS NOT A SAFETY TEST. It is a standing check that nobody has quietly
   added a decorative frame that LOOKS like a safety check while answering no
   real signal, which would be worse than the gap it is reporting.

   WHAT EXISTS SINCE 17 OCTOBER, said exactly. srcSafe (engine/safe.js) is a
   closed phrase list about ending one's life, hurting oneself and danger
   now. On a match parseStory reads nothing, so no release is offered and no
   question is asked, and the Story page shows one line and the door to the
   numbers. It is a stop on words. It is not a detector of the person: it
   scores nothing, keeps nothing about a match, and draws nothing on the
   first run beyond the crisis button its top bar already carries. The
   automatic check the owner deferred on 9 October, which would read a
   person's state, does not exist, and this asserts both halves.

   THE DETECTOR IS P3, NOT A SHIP BLOCKER, ruled 30 October: his words, "place a P0 the
   safety are broken in production right now. The safety gap. I want to
   handle that, but not for the MVP alpha... down prioritize that. As a
   P3." J0 was already closed as a question round QW (WAITING-ON-YOU.md,
   "I'm not dealing with crisis shit right now... stop asking until we move
   towards the release candidate"), never formally entered the backlog as a
   P0, and is needed for MVP beta, not alpha. This line used to call it a
   ship blocker, which was never true after round QW and is now also
   contrary to a direct ruling; kept here as the standing, honest report
   that the gap is real, no longer dressed as more urgent than it is.
   The phrase stop above is not that detector: the owner ruled on 3 November,
   after typing a harsh test phrase into the Journal and getting nothing
   back, "let's go ahead and complete 108 and get it wired in." */
{
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 await page.goto(FILE+'?dev=1',{waitUntil:'load'}); await booted(page);
 const q=await page.evaluate(()=>({
  detector:typeof detectDistress,
  stop:typeof srcSafe,
  stopTrips:typeof srcSafe==='function'&&srcSafe('I keep thinking about killing myself'),
  stopRead:typeof parseStory==='function'?parseStory('I keep thinking about killing myself').imprints.length:null,
  stopFrame:document.querySelectorAll('[class*="stop"],[id*="stop"]').length,
  src:String(window.obStoryDone||'')}));
 await page.close();
 console.log('  J0 STILL OPEN, the detector is P3 for MVP beta (30 October): no detector of a person\'s state runs on a stranger\'s first story before it is');
 console.log('  committed. typeof a detector function: '+q.detector+' (expect undefined). What does exist is');
 console.log('  srcSafe, a closed phrase stop ('+q.stop+'): on a match the reader reads nothing, so no release is');
 console.log('  offered. The crisis door itself (crisisReachBtn, atuned_src/ui/crisis.js) was removed 11 November,');
 console.log('  his ruling, so nothing prints where it used to stand; this gap is about the detector, not the door.');
 ok(q.detector==='undefined',
  'confirmed: no detector of the person exists in this build (the gap is real, not assumed)');
 ok(q.stop==='function'&&q.stopTrips===true&&q.stopRead===0,
  'and the narrow phrase stop does exist and does what it says: srcSafe '+q.stop+', trips '+q.stopTrips+', the reader reads '+q.stopRead+' imprints');
}

console.log('\n'+PASS+' passed, '+FAIL+' failed');
await browser.close();
process.exit(FAIL?1:0);
})();
