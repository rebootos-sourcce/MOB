#!/usr/bin/env node
/* SEAQ'S PICK CUE, 28 December. One soft note and a small glow when something SeaQ picked up lands in the bank:
   once a turn, never on a loss, a hurt or safety, the sound switch rules the note and reduced motion the glow.
   env NODE_PATH=$(npm root -g) node tests/cqpick.js */
const path = require('path');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('  FAIL ' + m); } };
const J = x => JSON.stringify(x);

(async () => {
  const { chromium } = require('playwright');
  const { guardBrowser } = require('./net.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);
  try {
    const p = await (await browser.newContext({ viewport: { width: 1600, height: 1000 } })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(FILE, { waitUntil: 'load' });
    await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 60000 });
    await p.waitForTimeout(500);
    await p.evaluate(() => { if (OB.open) obClose(); stSrcSpeak = function () { return false; }; });
    await p.mouse.click(5, 995); await p.waitForTimeout(300);
    const has = await p.evaluate(() => typeof cqPickCue === 'function' && !!SFX_BY.pick);
    ok(has, 'the cue is there');
    if (!has) throw new Error('nothing to test');
    await p.evaluate(() => {
      window.heard = []; const was = sfx;
      sfx = function () { const k = was.apply(this, arguments); if (k) heard.push(k); return k; };
      window.glows = () => document.querySelectorAll('.cqp-glow').length;
      /* a story kept on a yes to SeaQ, the hub's own job */
      window.tell = async t => {
        await new Promise(r => setTimeout(r, 4300));
        document.querySelectorAll('.cqp-glow').forEach(g => g.remove());
        loadP(0); SFX_HEAVY_UNTIL = 0; STV.safeSaid = false; ST_TEXT = ''; setTab(TAB.REFLECT); stRender(); srcFresh(); srcTurnCommit(t);
        await new Promise(r => setTimeout(r, 1500)); heard.length = 0;
        const said = hubStoryKeep();
        return { said, heard: heard.slice(), glow: glows(), k: STV.lastFound ? STV.lastFound.length : 0 };
      };
    });
    const tell = t => p.evaluate(t => tell(t), t);

    const got = await tell('I keep putting off the call with my boss and I get tense and angry about it.');
    ok(got.said === 'Saved.' && got.k > 0, 'the story is in the bank ' + J(got));
    ok(J(got.heard) === J(['pick']), 'one soft note, in place of the keep ' + J(got.heard));
    ok(got.glow === 1, 'and one glow ' + got.glow);
    const again = await p.evaluate(async () => {
      await new Promise(r => setTimeout(r, 4300)); const gone = glows(); heard.length = 0;
      SRC_CHAT.push({ w: 'me', t: 'and the other thing' });
      const first = cqPickCue(), second = cqPickCue();
      await new Promise(r => setTimeout(r, 4300));
      return { gone, first, second, later: cqPickCue(), heard: heard.slice() };
    });
    ok(again.gone === 0, 'the glow is gone by itself ' + J(again));
    ok(again.first && !again.second && !again.later && J(again.heard) === J(['pick']), 'once a turn, however many things went in ' + J(again));

    for (const [name, t] of [['a loss', 'My dad died on Sunday and I am angry at my boss.'],
      ['a hurt', 'My boss laughed at me in front of everyone and I was humiliated and angry.'],
      ['safety', 'I want to kill myself, my boss makes me so angry.']]) {
      const h = await tell(t);
      ok(!h.heard.includes('pick') && !h.heard.includes('kept') && h.glow === 0, name + ': no note and no glow ' + J(h));
    }

    const opt = await p.evaluate(async () => {
      const t = async (on, off) => {
        await new Promise(r => setTimeout(r, 4300));
        document.querySelectorAll('.cqp-glow').forEach(g => g.remove());
        loadP(0); SFX_HEAVY_UNTIL = 0; STV.safeSaid = false; ST_TEXT = ''; setTab(TAB.REFLECT); stRender(); srcFresh(); CQ_PICK_TURN = null; heard.length = 0;
        on(); const r = cqPickCue(); const o = { r, heard: heard.slice(), glow: glows() }; off(); return o;
      };
      return {
        off: await t(() => sfxSwitch(false), () => sfxSwitch(true)),
        still: await t(() => document.body.classList.add('rm'), () => document.body.classList.remove('rm'))
      };
    });
    ok(!opt.off.heard.length, 'sound off: no note ' + J(opt.off));
    ok(J(opt.still.heard) === J(['pick']) && opt.still.glow === 0, 'reduced motion: the note, no glow ' + J(opt.still));

    const pair = await p.evaluate(async () => {
      await new Promise(r => setTimeout(r, 4300));
      loadP(0); SFX_HEAVY_UNTIL = 0; STV.safeSaid = false; ST_TEXT = ''; setTab(TAB.REFLECT); stRender(); srcFresh(); CQ_PICK_TURN = null; heard.length = 0;
      const own = avOwn; avOwn = () => true;
      const u = { w: 'me', t: 'yes' };
      SRC_CHAT.push({ w: 'src', q: 'Try this out loud: I\u2019m letting go of believing that asking is too much.' }, { w: 'me', t: 'okay' },
        { w: 'src', q: 'What would you do instead?' }, { w: 'me', t: 'ask while it is still small' },
        { w: 'src', q: 'Do you want to create a protocol that\u2019s added to your bank?' }, u);
      const row = { w: 'src', q: 'Done.' }; SRC_CHAT.push(row);
      const keep = pSave; pSave = () => false; srcBank(row, u); const refused = heard.filter(k => k === 'pick').length;
      u.banked = false; pSave = () => true; srcBank(row, u);
      const o = { refused, heard: heard.filter(k => k === 'pick').length, n: CURP.practice.protocols.length };
      pSave = keep; avOwn = own; return o;
    });
    ok(pair.refused === 0, 'a refused save gives no cue ' + J(pair));
    ok(pair.heard === 1 && pair.n > 0, 'a pair put in the bank gives one ' + J(pair));
    ok(!errs.length, 'no page errors ' + J(errs));
  } catch (e) { fail++; console.log('  FAIL ' + e.message); }
  await browser.close();
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exit(fail ? 1 : 0);
})();
