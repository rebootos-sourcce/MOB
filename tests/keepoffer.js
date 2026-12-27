#!/usr/bin/env node
/* A TOLD STORY IS OFFERED, 26 December, from a fresh tester's walk. node tests/keepoffer.js
   Nine typed lines were never kept: the only way was "I'm done" and then yes, and nothing said so. Real
   Chromium, the typed line on CQ's screen, no engine call standing in for the person. With it: Morning
   says why it cannot run, small talk stays out of the Journal, a ritual's timer is on the page, and a
   short release's closing line says its own count. Checked red first on 9a7f0c682. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const APP = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const J = JSON.stringify;
const STORY = 'Yesterday my boss yelled at me in front of the whole team and I froze.';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  const open = async (w, h) => { const cx = await browser.newContext({ viewport: { width: w, height: h } });
    await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
    const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
    await p.goto(APP, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); HUB_KEEP_MS = 900;
      window.SAID = []; stSrcSpeak = (l, o) => { if (l) SAID.push(String(l)); if (o && o.onEnd) o.onEnd(true, 'played'); return true; }; });
    await p.mouse.click(5, 300);
    return p; };
  /* a blank record of their own, on CQ's screen */
  const fresh = (p, id) => p.evaluate(id => { if (RUN.open) relClose(); HUB.armed = null; HUB.done = null; HUB.log = []; const o = blankProfile('Zofia'); o.id = id; PROFILES.push(o); CURP = o; loadProfile(o); S.who = 0; ST_TEXT = ''; ST_PARSED = null; srcFresh(); pSave(); setTab(TAB.STORY); render(); SAID.length = 0; }, id);
  const type = (p, t) => p.evaluate(t => { SRC_CDRAFT = t; srcChatSend(); srcModelInvalidate(); }, t);
  const look = p => p.evaluate(() => ({ said: SAID.slice(), armed: HUB.armed && HUB.armed.kind, kept: (CURP.story.entries || []).map(e => e.text), box: ST_TEXT, draft: CURP.story.draft || '' }));
  const quiet = p => p.waitForTimeout(3200);
  /* 27 December, the owner: no thank you, and the question names what it is about */
  const ASK = 'Shall I keep it?';
  const asked = x => x.said.filter(l => l.endsWith(ASK) && !/thank/i.test(l) && l.length > ASK.length + 10).length;

  for (const [vw, vh] of [[1600, 1000], [390, 844]]) {
    const p = await open(vw, vh), at = vw + ': ';
    g(at + 'the offer');
    await fresh(p, 'small'); await type(p, 'yes'); await type(p, 'Can you help me let it go?'); await quiet(p);
    let x = await look(p); ok(asked(x) === 0 && !x.draft && !x.kept.length, at + 'small talk is no story: nothing asked, nothing drafted: ' + J(x.draft));
    await type(p, STORY); x = await look(p); ok(asked(x) === 0, at + 'not while they are still telling it');
    await quiet(p); x = await look(p);
    ok(asked(x) === 1 && x.armed === 'story' && !x.kept.length, at + 'gone quiet, she asks once, and nothing is kept yet: ' + J(x.said));
    const scr = await p.evaluate(a => { const c = document.getElementById('hubcard'); return { text: document.querySelector('#story').innerText.includes(a), card: !!c && !c.hidden && c.getBoundingClientRect().height > 0 }; }, ASK);
    ok(!scr.text && !scr.card, at + 'no text on CQ\'s screen: ' + J(scr));
    await quiet(p); ok(asked(await look(p)) === 1, at + 'one question, one time');
    await type(p, 'yes'); x = await look(p);
    ok(x.kept.length === 1 && x.kept[0] === STORY, at + 'the yes keeps their story and no small talk: ' + J(x.kept));

    await fresh(p, 'no'); await type(p, STORY); await quiet(p); await type(p, 'no'); x = await look(p);
    ok(!x.kept.length && x.box.indexOf('boss') >= 0 && x.said.indexOf('Okay. I won\'t ask again. Your words are still here.') >= 0, at + 'a no keeps nothing and leaves the words');
    await type(p, 'It happens every week and my chest goes tight when he does it to me.'); await quiet(p);
    await p.evaluate(() => setTab(TAB.RITUAL)); await p.waitForTimeout(1200); await p.evaluate(() => setTab(TAB.STORY)); await quiet(p); await quiet(p);
    ok(asked(await look(p)) === 1, at + 'and that story is not asked about again');

    /* a wait long enough that only the coming back can be what asks: its own quiet is pushed on first */
    await fresh(p, 'away'); await p.evaluate(() => { HUB_KEEP_MS = 120000; }); await type(p, STORY); await p.waitForTimeout(2500);
    await p.evaluate(() => setTab(TAB.RITUAL)); await p.waitForTimeout(3000); ok(asked(await look(p)) === 0, at + 'nothing is asked on another page');
    await p.evaluate(() => setTab(TAB.STORY));
    await p.waitForFunction(() => SAID.length > 0, null, { timeout: 30000 }).catch(() => {}); x = await look(p);
    ok(asked(x) === 1, at + 'back again, it is offered: ' + J(x.said));
    await p.evaluate(() => { HUB_KEEP_MS = 900; }); await p.waitForTimeout(3000); ok(asked(await look(p)) === 1, at + 'once');

    g(at + 'Morning with nothing kept');
    await fresh(p, 'morn'); await p.evaluate(() => { HUB_KEEP_MS = 600000; }); await type(p, STORY);
    await p.evaluate(() => { setTab(TAB.RITUAL); }); await p.click('#ritmorn'); await p.waitForTimeout(200);
    const why = 'Morning reads from a story you keep, and this one isn\'t kept yet. Shall I keep it?';
    x = await look(p); const st = await p.evaluate(() => document.getElementById('status').textContent);
    ok(x.said.indexOf(why) >= 0 && st === why && x.armed === 'story', at + 'she says why, aloud and in the status line, and offers it: ' + J([x.said, st]));
    await type(p, 'yes'); ok((await look(p)).kept.length === 1, at + 'and the yes keeps it');
    await fresh(p, 'morn2'); await p.evaluate(() => { setTab(TAB.RITUAL); }); await p.click('#ritmorn'); await p.waitForTimeout(200); x = await look(p);
    ok(x.said.indexOf('Morning reads from a story you keep. Tell me one, and say yes when I ask to keep it.') >= 0 && !x.armed, at + 'with nothing told she says how to get one: ' + J(x.said));

    g(at + 'a ritual\'s timer, and a short release\'s closing line');
    await fresh(p, 'rit'); await p.evaluate(() => { ritStartPlan({ steps: ['box'], band: '', track: 'x', days: 7, when: '', where: '', tags: [], on: null, tm: null, at: null }); setTab(TAB.RITUAL); ritRender(); });
    const b = await p.$('.r9-right .rv-tmr'); ok(!!b && (await b.boundingBox()).height >= 43.5, at + 'Box Breathing has its timer beside Kept today');
    if (b) { await b.click(); await p.waitForTimeout(1300); ok(/^4:5\d$/.test(await p.evaluate(() => document.querySelector('.r9-right .rv-tmr').textContent.trim())), at + 'and it counts down'); await p.click('.r9-right .rv-tmr'); }
    const r = await p.evaluate(() => { relOpen(W.slice(0, 40).filter(x => x.cf).slice(0, 16).map(x => x.i)); const t = relCounts(true); return { n: t.said + t.put, line: COOLING.join(' ') }; });
    ok(r.n > 0 && r.line.indexOf(': ' + r.n + ' lines.') >= 0, at + 'the closing line holds the run\'s own count, ' + r.n + ': ' + r.line.slice(0, 80));
    ok(p.errs.length === 0, at + 'no error on the page: ' + J(p.errs)); await p.cx.close(); }

  await browser.close();
  console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
  if (fails.length) { fails.forEach(f => console.log('  FAILED: ' + f)); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
