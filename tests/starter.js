/* FIVE STARTER DAYS, 2 January: one ritual a day for a new person, on the Ritual page, opened by asking SeaQ.
   Nothing starts without a press, the next day waits for the next day, and five kept or not it leaves.
   node tests/starter.js */
const path = require('path'), { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0, fails = 0;
const ok = (c, m) => { n++; if (!c) fails++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const J = JSON.stringify;

async function run(browser, w, h) {
  const cx = await browser.newContext({ viewport: { width: w, height: h } });
  const p = await cx.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.goto(FILE, { timeout: 180000 });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); });
  const go = () => p.evaluate(async () => { setTab(TAB.RITUAL); ritRender(); await new Promise(z => setTimeout(z, 900)); });
  const card = () => p.evaluate(() => { const c = document.querySelector('#flowleft .sd'); if (!c) return null; const r = c.getBoundingClientRect();
    return { t: c.innerText.replace(/\s+/g, ' '), go: c.querySelectorAll('[data-sdgo]').length, keep: c.querySelectorAll('[data-sdkeep]').length, on: c.querySelectorAll('.sd-dots i.on').length,
      fits: r.left >= 0 && r.right <= innerWidth + 1 && c.scrollWidth <= c.clientWidth + 1, small: [...c.querySelectorAll('button')].filter(b => b.getBoundingClientRect().height < 44).length }; });
  /* every ritual on the record moved back a day, which is a night passing */
  const night = () => p.evaluate(() => { const back = t => new Date(new Date(t).getTime() - 86400000).toISOString();
    (CURP.rituals || []).forEach(x => { x.t = back(x.t); }); const P = ritPlans(); P.forEach(x => { x.from = back(x.from); }); ritPlanPut(P); pSave(); });
  const plans = () => p.evaluate(() => ritPlans().map(x => x.steps.join('+') + ':' + x.days));

  await go();
  let c = await card();
  ok(c && /Day 1 of 5: Land/.test(c.t) && c.go === 1 && c.on === 0 && c.fits && !c.small, w + ': a new person is offered day 1: ' + J(c));
  ok((await plans()).length === 0, w + ': and nothing is started by looking: ' + J(await plans()));
  const edge = await p.evaluate(() => { const s = document.querySelector('#flowleft .sd'), r = s.getBoundingClientRect(), mid = (document.querySelector('#rit .rit-card') || document.querySelector('#rit > *')).getBoundingClientRect();
    let clip = []; for (let e = s.parentElement; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e), q = e.getBoundingClientRect();
      if (c.overflowY !== 'visible' && parseFloat(c.borderTopLeftRadius) > 0 && r.top - q.top < parseFloat(c.borderTopLeftRadius)) clip.push(e.id); }
    return { clip, top: Math.round(r.top), mid: Math.round(mid.top), wide: innerWidth > 1180 }; });
  ok(!edge.clip.length && (!edge.wide || Math.abs(edge.top - edge.mid) <= 1), w + ': all four edges of the card show, level with the centre card: ' + J(edge));
  await p.click('#flowleft [data-sdgo]'); await p.waitForTimeout(700);
  c = await card();
  ok(J(await plans()) === J(['s_land:1']) && c && /On today.s list/.test(c.t) && c.go === 0, w + ': Start puts day 1 on today: ' + J([await plans(), c && c.t]));
  const keys = ['s_land', 's_count', 's_spot', 's_putdown', 's_pick'];
  for (let i = 0; i < 5; i++) {
    if (i) { await go(); await p.click('#flowleft [data-sdgo="' + keys[i] + '"]'); await p.waitForTimeout(500); }
    await p.evaluate(k => ritLog(ritPlans().filter(x => x.steps[0] === k)[0].id), keys[i]); await p.waitForTimeout(500);
    await go(); c = await card();
    if (i < 4) ok(c && c.go === 0 && c.on === i + 1 && new RegExp('Day ' + (i + 2) + ' of 5 is tomorrow').test(c.t), w + ': day ' + (i + 1) + ' done, the next waits for tomorrow: ' + J(c && c.t));
    else ok(c && c.keep === 5 && c.on === 5 && c.fits && !c.small, w + ': all five done, each can be kept: ' + J(c));
    if (i < 4) { await night(); }
  }
  await p.click('#flowleft [data-sdkeep="s_count"]'); await p.waitForTimeout(600);
  c = await card();
  ok((await plans()).includes('s_count:0') && c && c.keep === 4 && /Kept/.test(c.t), w + ': Keep makes that one every day: ' + J([await plans(), c && c.keep]));
  await night(); await night(); await go();
  ok(await card() === null, w + ': two days on, the card has left');
  await p.evaluate(() => { CURP.rituals = []; ritPlanPut([]); pSave(); setTab(TAB.STORY); });
  const said = await p.evaluate(async () => { const m = cqMatch('starter rituals', 'starter rituals', {}); const r = m ? cqRun(m) : null; await new Promise(z => setTimeout(z, 900));
    return { m: m && m.intent, say: r && r.say, tab: S.tab === TAB.RITUAL, card: !!document.querySelector('#flowleft .sd') }; });
  ok(said.m === 'starter' && said.tab && said.card && /Day 1 is Land, 5 minutes/.test(said.say), w + ': asked from Story, SeaQ opens it: ' + J(said));
  await p.evaluate(() => setTab(TAB.STORY));
  await p.evaluate(() => hubTry('show me the starter rituals')); await p.waitForTimeout(1200);
  const typed = await p.evaluate(() => ({ tab: S.tab === TAB.RITUAL, card: !!document.querySelector('#flowleft .sd'), plans: ritPlans().length }));
  ok(typed.tab && typed.card && typed.plans === 0, w + ': typed on Story, the same, and nothing started: ' + J(typed));
  ok(await p.evaluate(() => { S.who = 1; const h = starterHtml(); S.who = 0; return h === ''; }), w + ': a worked example is offered nothing');
  ok(!errs.length, w + ': no page error ' + J(errs));
  if (process.env.SHOT) { await p.evaluate(async () => { setTab(TAB.RITUAL); ritRender(); await new Promise(z => setTimeout(z, 1200)); }); await p.screenshot({ path: process.env.SHOT + '-' + w + '.png' }); }
  await cx.close();
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  try { for (const [w, h] of [[1440, 900], [1366, 768], [390, 844]]) await run(browser, w, h); }
  catch (e) { ok(false, String(e.message).split('\n')[0]); }
  finally { await browser.close(); }
  console.log('\n===== ' + (n - fails) + ' passed, ' + fails + ' failed =====');
  process.exit(fails ? 1 : 0);
})();
