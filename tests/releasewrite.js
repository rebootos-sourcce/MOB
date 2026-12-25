#!/usr/bin/env node
/* ============================================================
   THE WRITTEN RELEASE, the page's half. 22 December. node tests/releasewrite.js

   The owner, asked "May a model on our server write the release from a person's
   story? That sends the story off the device, which the Privacy page has to say":
   "Oh, sure." The server writes it (Reboot-OS atuned/server/src/release-writer.js,
   held by its own test with a stubbed provider); this gate holds what the page
   does with the answer, against a stubbed server in a real Chromium and the
   headless engine, so nothing here calls a model.

   ENGINE   the request body is four keys and a too long story is refused and
            never cut; the rung a pass says; the stem a model should not write is
            taken off; an answer of forty nine lines is refused whole and a line
            with a dash is held, not drawn
   SUCCESS  one request, signed in, carrying the story as typed and nothing else;
            "Writing your release" is said while it is out; the player then says
            the written lines, marked as SeaQ's, left then right then the
            reframe, 50 a channel at the default size; the entry is unchanged
   HELD     a written line the card check holds is not drawn: the engine's own
            card says that rung, the count is reported, never silently
   AGAIN    the same story again sends nothing: the card is held for the visit
   FALLBACK signed out, offline, the day's cap, a refusal from the server's own
            ladder check and a worked example each run the engine's cards with a
            status line that says so, and the signed out and example ones send
            nothing at all
   PRIVACY  the story is in the one request and in no log, no status line and
            nowhere else a page can be read

        NODE_PATH=<playwright> node tests/releasewrite.js
   ============================================================ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { made } = require('./release-ladder.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const JSONH = Object.assign({ 'content-type': 'application/json' }, CORS);
const STORY = 'I was terrified when my father shut the shop the winter I turned nine, and we ate rice for a month. I felt ashamed and afraid and my stomach was in a knot. I still count the tins in the cupboard twice.';
const SESSION = JSON.stringify({ token: 'test-token-not-real', email: 'someone@example.test', accountId: 'acct_test' });
const SHRINK = 'REL_WORD_S=0.0004;REL_GAP_S=0.001;REL_HEAD_S=0;REL_FRAME_S=0;';

const D = made();
const answer = (over) => Object.assign({ version: 1, left: 5,
  sections: { title: 'Survival and lack', coreStory: 'The shop closed and the cupboard became a count.', belief: 'There will not be enough.', mechanic: 'a \u2192 b \u2192 c \u2192 d \u2192 a', distortion: 'Lack is permanent.',
    map: { Root: 'fear of loss' }, fetters: 'Scarcity' },
  release: { left: D.rL.slice(), right: D.rR.slice() }, reframe: { left: D.tL.slice(), right: D.tR.slice() } }, over || {});

async function open(browser, o) {
  const seen = { writes: [], logs: [], other: [] };
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  await cx.route(/\.workers\.dev\//, async r => {
    const rq = r.request(), u = rq.url();
    if (rq.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/\/v1\/release\/write$/.test(u)) {
      let body = null; try { body = JSON.parse(rq.postData()); } catch (e) {}
      seen.writes.push({ body, auth: rq.headers()['authorization'] || '' });
      if (o.hold) await new Promise(res => setTimeout(res, o.hold));
      if (o.abort) return r.abort('failed');
      return r.fulfill({ status: o.status || 200, headers: JSONH, body: JSON.stringify(o.reply || answer()) });
    }
    seen.other.push(u);
    if (/\/v1\/me$/.test(u)) return r.fulfill({ status: 502, headers: JSONH, body: '{}' });
    return r.fulfill({ status: 404, headers: JSONH, body: '{}' });
  });
  if (o.signedIn !== false) await cx.addInitScript(s => { try { localStorage.setItem('source.session', s); } catch (e) {} }, SESSION);
  await cx.addInitScript(() => { window.PERSON = nm => { for (let i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].nm === nm) return i; throw new Error(nm + ' is not in the roster'); }; });
  if (o.seed) { await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT); }
  const p = await cx.newPage(); p.errs = []; p.cx = cx; p.seen = seen;
  p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200)));
  p.on('console', m => seen.logs.push(m.text()));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(500);
  await p.evaluate(() => { if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose(); });
  await p.evaluate(SHRINK);
  return p;
}
// the story the way a person lands it, then the Imprints page with every offered place ticked, then Release
async function commit(p) {
  await p.evaluate(() => setTab(TAB.REFLECT)); await p.waitForTimeout(300);
  await p.evaluate(v => srcTurnCommit(v), STORY); await p.waitForTimeout(900);
  await p.evaluate(() => { const b = document.querySelector('#stapply'); if (b && !b.disabled) b.click(); }); await p.waitForTimeout(600);
}
async function pressRelease(p) {
  await p.evaluate(() => { setTab(TAB.IMPRINTS); [].slice.call(document.querySelectorAll('#strel [data-rq]')).forEach(b => b.click()); });
  await p.waitForTimeout(300);
  return p.evaluate(() => { const b = document.getElementById('strun'); if (b && !b.disabled) { b.click(); return true; } return false; });
}
const logOf = p => p.evaluate(() => MSG_LOG.map(m => m.msg));
const closeRun = p => p.evaluate(() => { try { relClose(); } catch (e) {} });

(async () => {
  g('ENGINE · the body, the rung, the stem and the refusal');
  const E = require(path.join(__dirname, '..', 'engine.js'));
  const nodes = [{ b: 'Root', cf: 'Fear' }, { b: 'Root', cf: 'Control' }, { b: 'Sacral', cf: 'Fear' }, null];
  const b = E.relwBody('', STORY, nodes);
  ok(b.ok && JSON.stringify(Object.keys(b.body)) === JSON.stringify(['title', 'story', 'seats', 'fetters']), 'the body is a title, the story, seats and fetters, and nothing else: ' + (b.ok && Object.keys(b.body)));
  ok(b.ok && b.body.story === STORY && b.body.seats.join() === 'Root,Sacral' && b.body.fetters.join() === 'Fear,Control', 'the story goes whole and the seats and fetters are each said once');
  ok(E.relwBody('', 'x'.repeat(E.RELW_MAX_STORY + 1), nodes).why === 'long' && E.relwBody('', '   ', nodes).why === 'empty', 'a story past the server\u2019s ceiling is refused by name and never cut');
  ok([0, 1, 49, 80].map(p => E.relwRung(p, 50)).join() === '0,1,49,49', 'at the full size each pass says its own rung, in order');
  const r25 = Array.from({ length: 25 }, (_, p) => E.relwRung(p, 25)), r7 = Array.from({ length: 7 }, (_, p) => E.relwRung(p, 7));
  ok(r25[24] === 49 && r7[6] === 49 && r25.every((v, i) => !i || v > r25[i - 1]) && r7.every((v, i) => !i || v > r7[i - 1]), 'a smaller size takes evenly spaced rungs that climb and end on line 50');
  ok(E.relwDose(100) === 50 && E.relwDose(50) === 25 && E.relwDose(25) === 13 && E.relwDose(400) === 50, 'the Patterns total is the release\u2019s lines and the reframe mirrors it: ' + [100, 50, 25].map(E.relwDose));
  ok(E.relwTail('that I am afraid of the phone.') === 'afraid of the phone' && E.relwTail('I know that I am steady.') === 'steady' && E.relwTail('  able   to rest ') === 'able to rest', 'a stem the model wrote anyway is taken off, never doubled');
  const ans = answer();
  const rd = E.relwRead(ans);
  ok(rd.ok && rd.card.held === 0 && E.relwCount(rd.card) === 200, 'a whole answer reads as 200 standing lines');
  const short = answer(); short.release.left = short.release.left.slice(0, 49);
  ok(E.relwRead(short).ok === false && E.relwRead({}).ok === false && E.relwRead(null).ok === false, 'an answer of forty nine lines in a channel is refused whole: the climb would be out of step with its mirror');
  const dash = answer(); dash.release.left[4] = 'worried \u2014 about the rent';
  const rdd = E.relwRead(dash);
  ok(rdd.ok && rdd.card.lines.Llimit[4] === null && rdd.card.held === 1 && E.relwCount(rdd.card) === 199, 'a line with a dash is held, not drawn, and counted');

  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath() });
  guardBrowser(browser);

  g('SUCCESS · one request, the written lines in the player, the entry untouched');
  {
    const p = await open(browser, { hold: 700 });
    await commit(p);
    const before = await p.evaluate(() => JSON.stringify(CURP.story.entries.map(e => e.text)));
    const pressed = await pressRelease(p);
    ok(pressed, 'Release is there to press on a committed story');
    await p.waitForTimeout(250);
    const said = await logOf(p);
    ok(said.some(m => m === 'Writing your release'), 'a calm state says it is writing while the request is out: ' + JSON.stringify(said.slice(-3)));
    ok(await p.evaluate(() => { const b = document.getElementById('strun'); return !b || b.disabled; }), 'and the button cannot be pressed twice while it is');
    await p.waitForFunction(() => typeof RUN !== 'undefined' && RUN.relw, null, { timeout: 15000 }).catch(() => {});
    const w = p.seen.writes;
    ok(w.length === 1, 'exactly one request went out: ' + w.length);
    ok(w[0] && w[0].auth === 'Bearer test-token-not-real', 'it went with the sign in key, because the cap is per account');
    ok(w[0] && JSON.stringify(Object.keys(w[0].body)) === JSON.stringify(['title', 'story', 'seats', 'fetters']) && w[0].body.story === STORY, 'its body is the four keys and the story word for word');
    ok(w[0] && w[0].body.seats.length > 0 && w[0].body.fetters.length > 0 && w[0].body.seats.every(x => typeof x === 'string'), 'with the seats and the fetters of the picked places: ' + JSON.stringify(w[0] && [w[0].body.seats, w[0].body.fetters]));
    const run = await p.evaluate(() => ({ relw: !!RUN.relw, q: RUN.queue.length, dose: RUN.dose, plan: RUN.plan.length, t: RUN.storyT === RUN.relw.t }));
    ok(run.relw && run.t && run.q === 1 && run.dose === 50, 'the run is one climb about one story: one address, 50 on each channel: ' + JSON.stringify(run));
    const st = await p.evaluate(() => {
      const at = c => ({ n: relAt(0).n, ch: CHAN.filter(x => x[0] + x[2] === c)[0], line: 0, key: '0:' + c + ':0' });
      const say = (c, k) => relStepAt(at(c), k);
      const L0 = say('Llimit', 0), L1 = say('Llimit', 1), L49 = say('Llimit', 49), R0 = say('Rlimit', 0), T0 = say('Ltruth', 0), T1 = say('Ltruth', 1), RT49 = say('Rtruth', 49);
      return { L0: L0.text, L0k: L0.kind, L0ai: L0.ai, L1: L1.text, L1k: L1.kind, L49: L49.text, R0: R0.text, T0: T0.text, T1: T1.text, RT49: RT49.text, stem: C3_STEM };
    });
    ok(st.L0 === st.stem + D.rL[0] + '.' && st.L0k === 'head' && st.L0ai === true, 'release left starts on the six channels and its first written line, marked as SeaQ\u2019s: ' + st.L0);
    ok(st.L1 === 'that I am ' + D.rL[1] + '.' && st.L1k === 'pass', 'then each pass says the next rung after "that I am"');
    ok(st.L49 === 'that I am ' + D.rL[49] + '.' && st.RT49 === 'I know that I am ' + D.tR[49] + '.', 'the fiftieth rung of each channel is the long synthesis, said whole');
    ok(st.R0 === st.stem + D.rR[0] + '.', 'the right channel says what the person does, from its own written lines');
    ok(st.T0 === 'I know that I am ' + D.tL[0] + '.' && st.T1 === 'I know that I am ' + D.tL[1] + '.', 'the reframe is the install after the release, "I know that I am", rung for rung');
    const order = await p.evaluate(() => RUN.plan.map(k => String(k).split(':')[1]).join());
    ok(order === 'Llimit,Rlimit,Ltruth,Rtruth', 'left then right, then the mirrored reframe: ' + order);
    ok((await p.evaluate(() => JSON.stringify(CURP.story.entries.map(e => e.text)))) === before, 'the person\u2019s own entry is never written over');
    ok(await p.evaluate(t => { const rec = JSON.stringify(CURP) + JSON.stringify(Object.keys(localStorage).map(k => localStorage.getItem(k))); return rec.indexOf('Survival and lack') < 0 && rec.indexOf(t) < 0; }, D.rL[0]), 'and the written release is on neither the record nor the browser store');
    ok(!(await logOf(p)).some(m => /held by the check/.test(m)), 'nothing was held, so nothing is reported as held');
    ok(await p.evaluate(() => { const b = document.getElementById('strun'); return !RELW_BUSY && (!b || !b.disabled); }), 'and it is pressable again once the answer is in');

    g('AGAIN · the same story sends nothing');
    await closeRun(p); await p.waitForTimeout(300);
    /* the Imprints offer for an entry closes once it is released (BUG #164, ui/release.js), so there is no
       second press to make on the same story; the card is asked for by the same door the press uses */
    const again = await p.evaluate(() => new Promise(res => {
      const e = CURP.story.entries[CURP.story.entries.length - 1];
      relwAsk(e, [], card => res({ same: card === RELW_BY[e.t], held: !!card }));
    }));
    ok(again.same && again.held && p.seen.writes.length === 1, 'asking again for the same story is the same card and sends nothing: ' + JSON.stringify(again) + ' ' + p.seen.writes.length);
    g('PRIVACY · the story is nowhere but the one request');
    const everything = [].concat(p.seen.logs, await logOf(p), p.seen.other).join('\n');
    ok(!everything.includes('rice') && !everything.includes('tins') && !everything.includes('shop'), 'the story is in no console line, no status line and no other request');
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  g('HELD · a line the card check holds is replaced by the card, and said');
  {
    const probe = await open(browser, { signedIn: false });
    const heldTail = await probe.evaluate(() => ['sure I will always be safe', 'certain everything will be fine', 'sure it will all work out', 'someone who should forgive him'].find(t => !srcLineOk('that I am ' + t + '.', { kind: 'card' })) || '');
    await probe.cx.close();
    ok(!!heldTail, 'there is a line the card check holds, to plant: ' + heldTail);
    const rep = answer(); rep.release.left[2] = heldTail; rep.reframe.right[7] = heldTail;
    const p = await open(browser, { reply: rep });
    await commit(p); await pressRelease(p);
    await p.waitForFunction(() => typeof RUN !== 'undefined' && RUN.relw, null, { timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const mk = c => ({ n: relAt(0).n, ch: CHAN.filter(x => x[0] + x[2] === c)[0], line: 0, key: '0:' + c + ':0' });
      const a = relStepAt(mk('Llimit'), 2), b = relStepAt(mk('Rtruth'), 7), c = relStepAt(mk('Llimit'), 3);
      return { a: a.text, b: b.text, c: c.text, held: RUN.relw.held, kind: a.kind };
    });
    ok(r.held === 2, 'the card counts the two held lines: ' + r.held);
    ok(r.a.indexOf(heldTail) < 0 && r.b.indexOf(heldTail) < 0, 'a held line is not drawn and not spoken: ' + r.a);
    ok(r.kind === 'pass' && /^that I am /.test(r.a), 'the engine\u2019s own card says that rung in its place, in the same shape');
    ok(r.c === 'that I am ' + D.rL[3] + '.', 'the rung after it is the writer\u2019s again, so the climb has no hole');
    ok((await logOf(p)).some(m => /^2 written lines were held by the check\./.test(m)), 'and the person is told how many, never silently: ' + JSON.stringify((await logOf(p)).slice(-2)));
    await p.cx.close();
  }

  g('ONE PAGE · the story\u2019s own fed picks are written from, a pick from elsewhere is not');
  {
    const p = await open(browser, {});
    await commit(p);
    const other = await p.evaluate(() => { const n = W.find(x => x.cf && !STV.lastFound.some(f => f.i === x.i)) || W.find(x => !STV.lastFound.some(f => f.i === x.i));
      n.cf = n.cf || STV.lastFound[0].cf; n.sq = n.sq || 6; IMP_PICK[n.i] = true; stImpsRender(); stRelPanel(); return n.i; });
    const pressed = await pressRelease(p); await p.waitForTimeout(900);
    ok(pressed && p.seen.writes.length === 0 && await p.evaluate(() => RUN.open && !RUN.relw), 'with a pick the story never reached (' + other + ') the release runs on the card and nothing is sent: ' + p.seen.writes.length);
    await closeRun(p); await p.cx.close();
  }

  g('FALLBACK · the card words, said, and never a release that does not start');
  const fall = async (name, o, want, sends) => {
    const p = await open(browser, o);
    await commit(p);
    const asked = await pressRelease(p);
    await p.waitForTimeout(900);
    const run = await p.evaluate(() => ({ relw: !!(RUN && RUN.relw), open: !!(RUN && RUN.open), q: RUN ? RUN.queue.length : 0 }));
    const said = await logOf(p);
    ok(asked && run.open && !run.relw && run.q >= 1, name + ': the release still opens, on the engine\u2019s cards: ' + JSON.stringify(run));
    ok(said.some(m => want.test(m)), name + ': a status line says why: ' + JSON.stringify(said.slice(-2)));
    ok(p.seen.writes.length === sends, name + ': requests sent ' + p.seen.writes.length + ', want ' + sends);
    ok(p.errs.length === 0, name + ': no page error ' + JSON.stringify(p.errs));
    await p.cx.close();
  };
  await fall('signed out', { signedIn: false }, /^Sign in to have your release written\. This one uses the card words\.$/, 0);
  await fall('offline', { abort: true }, /^The writer did not answer\. This one uses the card words\.$/, 1);
  await fall('the day\u2019s cap', { status: 429, reply: { error: 'x', code: 'cap' } }, /^Today\u2019s written releases are used\. This one uses the card words\.$/, 1);
  await fall('the server\u2019s ladder check', { status: 422, reply: { error: 'x', code: 'invalid', checks: ['near: rL 1 and 2: a line'] } }, /^The written release did not pass its checks\. This one uses the card words\.$/, 1);
  await fall('a server that is off', { status: 503, reply: { error: 'x', code: 'off' } }, /^The release could not be written\. This one uses the card words\.$/, 1);
  await fall('a malformed answer', { reply: { version: 1, release: { left: [], right: [] }, reframe: { left: [], right: [] } } }, /^The written release did not pass its checks\./, 1);
  {
    const p = await open(browser, { seed: true });
    const r = await p.evaluate(() => new Promise(res => {
      loadP(PERSON('Lance 15'));
      let calls = 0; const say = [];
      const w = authReleaseWrite; authReleaseWrite = function () { calls++; return w.apply(this, arguments); };
      relwAsk({ t: 'example-t', text: 'A story that must never leave.' }, [], card => res({ card: card, calls: calls, ex: showOnly(), say: MSG_LOG.map(m => m.msg).slice(-1)[0] }));
    }).catch(e => ({ err: String(e) })));
    await p.waitForTimeout(100);
    ok(r.card === null && r.calls === 0 && p.seen.writes.length === 0 && r.ex === true, 'a worked example never calls and runs the card: ' + JSON.stringify(r));
    ok(/^A worked example uses the card words\.$/.test(await p.evaluate(() => MSG_LOG[MSG_LOG.length - 1].msg)), 'and says so');
    await p.cx.close();
  }
  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAIL ' + f)); process.exit(1); }
})();
