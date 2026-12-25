// A real run of the page in Chromium (through the desktop recorder's Electron), with a fake camera and microphone.
// It walks one piece from intention to an approved review, sends it back once, and prints what it measured.
// Run: xvfb-run -a ../recorder/node_modules/.bin/electron scripts/smoke.cjs [seconds]
const { app, BrowserWindow, session } = require('electron');
const SECS = Number(process.argv.find(a => /^\d+$/.test(a)) || 5);
// A fresh profile every run, so an earlier run's saved state cannot leak in.
app.setPath('userData', require('fs').mkdtempSync(require('path').join(require('os').tmpdir(), 'mob-smoke-')));
app.commandLine.appendSwitch('use-fake-device-for-media-stream');
app.commandLine.appendSwitch('use-fake-ui-for-media-stream');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('no-sandbox');
const errors = [];
app.whenReady().then(async () => {
  const { serve } = await import('./serve.mjs');
  const PORT = Number(process.env.PORT || 4173);
  await serve(PORT);
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(true));
  session.defaultSession.setPermissionCheckHandler(() => true);
  const win = new BrowserWindow({ width: 1280, height: 900, show: false, webPreferences: { sandbox: true, contextIsolation: true } });
  win.webContents.on('console-message', (e, level, msg) => { if (level >= 3) errors.push(msg); });
  await win.loadURL('http://127.0.0.1:' + PORT + '/');
  const js = code => win.webContents.executeJavaScript(code, true);
  const out = await js(`(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 50 && !window.__mob; i++) await wait(100);
    const { S, G, T, ACT, command, DB } = window.__mob, r = {};
    const click = a => document.querySelector('[data-act="' + a + '"]').click();
    const c = S().camps[0]; c.name = 'Smoke'; c.intent = 'Prove the browser can carry a piece end to end.'; c.span = 0;
    click('primary'); await wait(50);            // build the arc
    click('primary'); await wait(50);            // open the piece at Route
    r.atRoute = S().cur.view;
    command('next'); command('next'); command('next'); await wait(50); // route, idea, setup
    r.atCapture = S().cur.view;
    S().mode = 'guide';
    const t0 = performance.now();
    await ACT.rec('camera'); await wait(${SECS} * 1000); await ACT.stop();
    const p = S().pieces[S().cur.piece];
    r.rec = p.rec && { ms: p.rec.ms, bytes: p.rec.bytes, mime: p.rec.mime };
    r.stopMs = Math.round(performance.now() - t0 - ${SECS} * 1000);
    command('next'); await wait(100);
    r.atEdit = S().cur.view;
    document.getElementById('tx').value = 'So um the first cup you brew at home tastes bitter and uh that is the grinder. The grinder is too fine. A coarser grind fixes the bitter cup. You know the water matters too but the grinder matters most. Try a coarser grind tomorrow and taste the cup again.';
    await ACT.words('paste');
    await ACT.run();
    for (let i = 0; i < 100 && T.run; i++) await wait(100);
    r.afterRun = { view: S().cur.view, words: p.words.length, fillers: p.cuts.fillers, captions: p.captions.length, clips: p.clips.length, thumbs: p.thumbs.length, titleB: p.titleB, tags: p.tags.length, plan: p.plan };
    r.queue = G.reviewQueue(S()).length;
    command('send it back to edit, the middle drags'); await wait(50);
    r.kicked = { view: S().cur.view, stale: G.staleLanes(p), queue: G.reviewQueue(S()).length, rule: S().rules.edit };
    await ACT.run(); for (let i = 0; i < 100 && T.run; i++) await wait(100);
    r.redone = { stale: G.staleLanes(p), queue: G.reviewQueue(S()).length, clipsRev: p.state.clips.rev };
    command('you have got it on publish'); r.heard = T.heard; r.releasedBeforeYes = G.released(S(), 'publish');
    command('yes'); r.releasedAfterYes = G.released(S(), 'publish');
    command('take it back'); r.releasedAfterTakeBack = G.released(S(), 'publish');
    p.watched = true; command('approve'); await wait(50);
    r.approved = { ok: p.approved, by: p.approvedBy, due: G.due(S(), '2099-01-01').length };
    await wait(400);
    const saved = await DB.get('kv', 'state'); const blob = await DB.get('blobs', p.id + ':rec');
    r.stored = { pieces: Object.keys(saved.pieces).length, blobBytes: blob && blob.size };
    r.playerHasSrc = !!(document.getElementById('player') || {}).src;
    return r;
  })()`);
  await win.loadURL('http://127.0.0.1:' + PORT + '/');
  const after = await js(`(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); for (let i = 0; i < 50 && !window.__mob; i++) await wait(100); const S = window.__mob.S(); const p = Object.values(S.pieces)[0]; const b = await window.__mob.DB.get('blobs', p.id + ':rec'); return { approvedSurvived: p.approved, recBytesSurvived: b && b.size, history: p.history.length }; })()`);
  if (process.env.SHOTS) {
    const fs = require('fs');
    for (const v of ['edit', 'clips', 'review', 'arc']) {
      await js(`window.__mob.ACT.go('${v}'); new Promise(r => setTimeout(r, 700))`);
      fs.writeFileSync(process.env.SHOTS + '/' + v + '.png', (await win.webContents.capturePage()).toPNG());
    }
  }
  console.log(JSON.stringify({ secs: SECS, out, afterReload: after, consoleErrors: errors }, null, 2));
  app.exit(errors.length ? 1 : 0);
}).catch(e => { console.error('SMOKE FAILED', e); app.exit(1); });
