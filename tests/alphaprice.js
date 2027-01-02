/* THE ALPHA PRICE, both states. The app and the site say $19 until the server says the alpha price is ready
   (GET /v1/price), then 19.99 and 13.99, and no payment page opens on a price other than the one shown.
   Nothing leaves the machine: atuned.world and the server are answered here.
   node tests/alphaprice.js */
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(root, 'source.html')) + '?dev=1';
let n = 0, fails = 0;
const ok = (c, m) => { n++; if (!c) fails++; console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const J = JSON.stringify;
/* the order he ruled: the full price, the thank you, what is paid */
const ORDER = /\$19\.99 a month\.? 30% off for alpha, as a thank you\.? You pay \$13\.99 a month for your first year\./, flat = t => t.replace(/\s+/g, ' ');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };

async function app(browser, srv) {
  const cx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await cx.route(/\.workers\.dev\//, r => {
    const u = r.request().url();
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/\/v1\/price$/.test(u)) { srv.asked++; return srv.price === null ? r.abort() : r.fulfill({ status: srv.price === 404 ? 404 : 200, headers: CORS, contentType: 'application/json', body: J({ alpha: srv.price === true }) }); }
    if (/billing\/checkout$/.test(u)) { srv.checkouts++; return r.fulfill({ status: 503, headers: CORS, contentType: 'application/json', body: J({ error: 'stand in' }) }); }
    return r.abort();
  });
  const p = await cx.newPage(); p.cx = cx; p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message)));
  await p.goto(FILE, { timeout: 180000 });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 });
  await p.evaluate(() => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    /* a stand in server address, so a file copy asks (ui/auth.js authPrice), a session, and checkout switched on */
    AUTH_API = 'https://gate.workers.dev'; authSession = () => ({ token: 't', email: 'a@b.co' }); shopSwitch(true);
    planCheckoutOpen = () => true; pwInGift = () => false;
    window.__said = []; const was = status; status = function (m) { __said.push(String(m)); return was.apply(this, arguments); };
  });
  return p;
}
const store = p => p.evaluate(async () => { if (document.getElementById('shop')) shopShut(); shopOpen(); await new Promise(z => setTimeout(z, 900)); return document.getElementById('shop').innerText; });
const wall = p => p.evaluate(async () => { shopShut(); paywallOpen(null, null); await new Promise(z => setTimeout(z, 900)); const t = document.getElementById('paywall').innerText; paywallClose(); return t; });
const press = p => p.evaluate(async () => { __said.length = 0; planOpen('checkout', 'one'); await new Promise(z => setTimeout(z, 900)); return __said.join(' '); });

async function site(browser, name, price) {
  const cx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const out = [];
  await cx.route('**/*', r => {
    const u = r.request().url();
    if (u === 'https://atuned.world/' + name) return r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(root, 'funnel', name), 'utf8') });
    if (/\.workers\.dev\/v1\/price$/.test(u)) { out.push(u); return r.fulfill({ status: price === 404 ? 404 : 200, headers: CORS, contentType: 'application/json', body: J({ alpha: price === true }) }); }
    return r.abort();
  });
  const p = await cx.newPage();
  await p.goto('https://atuned.world/' + name); await p.waitForTimeout(700);
  const t = await p.evaluate(() => document.body.innerText);
  await cx.close();
  return { t, asked: out.length };
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  try {
    for (const off of [false, 404, null]) {
      const srv = { price: off, asked: 0, checkouts: 0 }, p = await app(browser, srv);
      const s = await store(p), w = await wall(p);
      ok(/\$19\b/.test(s) && /\$19\b/.test(w) && !/19\.99|13\.99/.test(s + w), 'server ' + off + ': the store and the paywall say $19 and neither new figure');
      const said = await press(p);
      if (off === null) ok(srv.checkouts === 0 && /could not be checked/.test(said), 'no answer opens no payment page: ' + said);
      else ok(srv.checkouts === 1, 'server ' + off + ': $19 shown, $19 bought: checkout asked once: ' + srv.checkouts);
      ok(!p.errs.length, 'no page error ' + J(p.errs));
      await p.cx.close();
    }
    {
      const srv = { price: true, asked: 0, checkouts: 0 }, p = await app(browser, srv);
      const s = await store(p), w = await wall(p);
      for (const [nm, t] of [['store', s], ['paywall', w]]) ok(ORDER.test(flat(t)) && !/\$19\b(?!\.)/.test(t), 'server yes: the ' + nm + ' says 19.99 a month, then the 30% line, then what is paid');
      for (const [nm, sel, open] of [['store', '#shop', () => p.evaluate(() => { shopShut(); shopOpen(); })], ['paywall', '#paywall', () => p.evaluate(() => { shopShut(); paywallOpen(null, null); })]]) {
        await open(); await p.waitForTimeout(900);
        const c = await p.evaluate(q => {
          const root = document.querySelector(q), cards = [...root.querySelectorAll('[data-pt]')];
          const big = cards.map(x => x.querySelector('.pt-pr em, .pw-pr .pw-num')), buy = root.querySelector('[data-ptier="one"], [data-pwbuy="one"]');
          return { big: big.map(x => x.textContent), tops: big.map(x => Math.round(x.getBoundingClientRect().top)), label: buy && buy.getAttribute('aria-label') };
        }, sel);
        ok(c.big[1] === '$19.99' && Math.max(...c.tops) - Math.min(...c.tops) <= 1, nm + ': 19.99 is the big figure and the three prices are level: ' + J(c));
        ok(/\$19\.99 a month\. 30% off for alpha, as a thank you\. You pay \$13\.99 a month for your first year\./.test(c.label || ''), nm + ': the button says both figures: ' + c.label);
      }
      await p.evaluate(() => { paywallClose(); shopOpen(); });
      await press(p);
      ok(srv.checkouts === 1, 'what is shown is current, so checkout is asked: ' + srv.checkouts);
      srv.price = false; const said = await press(p);
      ok(srv.checkouts === 1 && /price has changed/.test(said), 'switched off under an open page: no payment page, and it says so: ' + said);
      ok(await p.evaluate(() => planPrice('one') === 19 && planThen('one') === ''), 'and the page is back to $19');
      ok(!p.errs.length, 'no page error ' + J(p.errs));
      await p.cx.close();
    }
    for (const name of ['buy.html', 'terms.html', 'faq.html']) {
      for (const price of [false, 404]) { const r = await site(browser, name, price); ok(r.asked === 1 && /19/.test(r.t) && !/19\.99|13\.99/.test(r.t), name + ' server ' + price + ': 19 and neither new figure'); }
      const r = await site(browser, name, true), t = flat(r.t).replace(/ dollars/g, '').replace(/(19\.99|13\.99)/g, '$$$1').replace(/\$\$/g, '$$');
      ok(ORDER.test(t), name + ' server yes: 19.99 a month, then the 30% line, then what is paid');
    }
  } finally { await browser.close(); }
  console.log('\n===== ' + (n - fails) + ' passed, ' + fails + ' failed =====');
  process.exit(fails ? 1 : 0);
})();
