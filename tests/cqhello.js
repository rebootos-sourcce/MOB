#!/usr/bin/env node
/* THE HELLO BY THE CLOCK, 31 December. node tests/cqhello.js
   The owner: "have multiple greetings by time of day as well." Every hour in one group, the edges, one line a visit,
   never the same one two visits running, no name, and the welcome and the name question still first. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const E = require('../engine.js');
const FILE = path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const G = E.CQ_HELLO, of = l => Object.keys(G).filter(k => G[k].indexOf(l) >= 0);

const by = {}; for (let h = 0; h < 24; h++) (by[E.cqHelloPart(h)] = by[E.cqHelloPart(h)] || []).push(h);
ok(JSON.stringify(by) === JSON.stringify({ late: [0, 1, 2, 3, 4, 22, 23], morning: [5, 6, 7, 8, 9, 10, 11], afternoon: [12, 13, 14, 15, 16], evening: [17, 18, 19, 20, 21] }), 'every hour is in one group: ' + JSON.stringify(by));
for (let h = 0; h < 24; h++) ok([0, 1, 2].every(s => of(E.cqHelloPick(h, '', s))[0] === E.cqHelloPart(h)), h + ' o\u2019clock picks from its own group');
[[4, 5], [11, 12], [16, 17], [21, 22]].forEach(([a, b]) => ok(E.cqHelloPart(a) !== E.cqHelloPart(b), 'the edge at ' + a + ' and ' + b));
ok(Object.keys(G).every(k => G[k].every(l => [0, 1, 2, 3, 4].every(s => E.cqHelloPick(by[k][0], l, s) !== l))), 'never the line heard last visit');
ok(G.morning.indexOf(E.cqHelloPick(8, 'nonsense', NaN)) >= 0, 'a last line that means nothing still picks one');
const all = [].concat(...Object.values(G));
ok(all.length === 12 && all.every(l => !/\{/.test(E.cqHelloSay(l, '')) && !/ ,|, \./.test(E.cqHelloSay(l, '')) && E.cqHelloSay(l, 'Lance').indexOf(', Lance') > 0), 'the name goes in, and comes out cleanly');
const held = all.filter(l => !['', 'Lance'].every(f => E.srcVetLine(E.cqHelloSay(l, f), { kind: 'talk' }).ok));
ok(!held.length, 'every line passes the line check: ' + JSON.stringify(held));
ok(all.every(l => E.cqHelloIs(E.cqHelloSay(l, '')) && E.cqHelloIs(E.cqHelloSay(l, 'Mary Ann'))) && !['Go on.', 'Hey. What happened?', 'Okay. What do you want to talk about?', 'Good to meet you, Lance. What\u2019s going on?'].some(E.cqHelloIs), 'each is known as the opener, and nothing else is');

(async () => {
  const browser = guardBrowser(await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() }));
  const errs = [];
  const boot = p => p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 90000 }).then(() => p.waitForTimeout(500));
  const cx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await cx.route(/\.workers\.dev\//, r => r.abort());
  await cx.addInitScript(() => { localStorage.setItem('source.intro.seen', '1'); Date.prototype.getHours = () => (window.__H === undefined ? 8 : window.__H); });
  const p = await cx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + FILE); await boot(p);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open) obClose(); setTab(TAB.STORY); });
  ok(await p.evaluate(() => srcOpen() === CQN_ASK), 'with no name known the name question still comes first');
  const open = () => p.evaluate(() => { CURP.who.first = 'Lance'; cqNameSpend(); return srcOpen(); });
  const a = await open();
  ok(G.morning.some(l => E.cqHelloSay(l, 'Lance') === a), 'at eight it is a morning line with the name: ' + a);
  const same = await p.evaluate(() => { window.__H = 13; const x = [srcOpen(), srcOpen(), srcOpen()]; srcFresh(); return x.concat(srcOpen()); });
  ok(same.every(x => x === a), 'one line a visit, past noon and into a new talk: ' + JSON.stringify(same));
  ok(await p.evaluate(x => authVoiceText(x), a) === a.replace(', Lance', ''), 'the voice never says the name');
  ok(await p.evaluate(x => srcVoiceFixed(authVoiceText(x)), a), 'and what it says is a line the device may keep');
  ok(await p.evaluate(() => JSON.stringify(CURP).indexOf('source.hello') < 0 && !/Lance/.test(localStorage.getItem('source.hello'))), 'kept in the browser store, with no name and not on the record');
  let was = a, again = [];
  for (let i = 0; i < 6; i++) { await p.reload(); await boot(p); const x = await open(); if (x === was) again.push(x); was = x; }
  ok(!again.length, 'six visits, never the same line two running: ' + JSON.stringify(again));
  await p.evaluate(() => { Storage.prototype.getItem = () => { throw new Error('no'); }; Storage.prototype.setItem = () => { throw new Error('no'); }; SRC_HELLO = ''; });
  ok(E.cqHelloIs(await p.evaluate(() => srcOpen())), 'a store that can not be read still says one');
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
