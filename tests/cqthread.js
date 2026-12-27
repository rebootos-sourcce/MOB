// THE PICTURE NOTE INTO THE THREAD STORE, in the built page. Pieces join only a thread waiting on their yes, only in
// their own words, and nothing is sent to a server that does not ask for it (today's live one). An invented person.
const { chromium } = require('playwright');
const FILE = 'file://' + require('path').resolve(__dirname, '..', 'source.html');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(FILE, { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 });
  const r = await p.evaluate(async () => {
    if (typeof OB !== 'undefined' && OB.open) obClose();
    loadP(2); const out = {}; window.avOwn = () => true;
    SRC_CHAT.length = 0; SRC_CHAT.push({ w: 'me', t: 'My brother talks over me at dinner and I go quiet.' });
    const note = [{ l: 2, u: 0, s: 'open', p: 'go quiet' }, { l: 1, u: 0, s: 'open', p: 'brother talks over me' }, { l: 4, u: 0, s: 'open', p: 'stay small to stay safe' }];
    SRC_NOTE = { pid: CURP.id, pieces: [], handed: {} }; SRC_THR.held = null; SRC_THR.wait = [];
    srcPictureLand({ note }); out.nothingWaiting = Object.keys(SRC_NOTE.handed).length;
    SRC_THR.held = { pid: CURP.id, item: { id: 'cqthread1', p: 'my brother at dinner', pc: [] } };
    srcPictureLand({ note }); out.held = SRC_THR.held.item.pc.map(x => x.p + ' ' + x.l);
    srcPictureLand({ note }); out.twice = SRC_THR.held.item.pc.length;
    out.beforeYes = JSON.stringify(thrState(thrReadAll(), CURP.id)).includes('go quiet');
    srcThrWait(SRC_THR.held.pid, SRC_THR.held.item); SRC_THR.held = null; srcThrKeep(SRC_THR.wait.slice(), '2026-12-27T12:00:00Z');
    const row = thrState(thrReadAll(), CURP.id).rows.find(x => x.p === 'my brother at dinner');
    out.kept = row && row.pc ? row.pc.map(x => x.p + ' ' + x.l + ' under ' + x.u) : null;
    const sent = []; const was = authCall; authCall = (m, u, body) => { sent.push(body); return Promise.resolve({ ok: false, status: 0 }); };
    SRC_MODEL.pictureReady = false; out.offSend = srcPictureSend([{}]) === undefined;
    await authTalk2('hello', 'say', [], null, 'openai', SRC_TALK_RECOVERY_REVISION, null, '', false, '', [], { picture: srcPictureSend([{}]) });
    SRC_MODEL.pictureReady = true;
    await authTalk2('hello', 'say', [], null, 'openai', SRC_TALK_RECOVERY_REVISION, null, '', false, '', [], { picture: srcPictureSend([{}]) });
    authCall = was; out.bodies = sent.map(x => [x.pictureRevision || '', x.picture || '']);
    return out;
  });
  ok(r.nothingWaiting === 0, 'with no thread waiting on their yes nothing is handed over');
  ok(JSON.stringify(r.held) === JSON.stringify(['brother talks over me 1', 'go quiet 2']), 'their words, top down, never hers: ' + JSON.stringify(r.held));
  ok(r.twice === 2, 'and never twice');
  ok(r.beforeYes === false, 'nothing is stored before the yes');
  ok(r.kept && r.kept.length === 2 && /brother talks over me 1 under 0/.test(r.kept[0]) && /go quiet 2 under 1/.test(r.kept[1]), 'the yes keeps them as a chain: ' + JSON.stringify(r.kept));
  ok(r.offSend && r.bodies.length === 2 && r.bodies[0][0] === '', 'today\u2019s server is sent no picture field: ' + JSON.stringify(r.bodies));
  ok(r.bodies[1] && r.bodies[1][0] === 'talk-picture-1' && /go quiet/.test(r.bodies[1][1]), 'a server that asks is sent it: ' + JSON.stringify(r.bodies[1]));
  ok(!errs.length, 'no page error: ' + errs.join(' | '));
  await b.close(); console.log((n - bad) + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
})();
