'use strict';
/**
 * Screenshot harness (npm run shot). Only loaded when MOB_SHOT=1.
 *
 * Captures the control panel and the camera bubble to PNGs so the layout can
 * be reviewed without a physical screen. MOB_SHOT_STATES may list extra
 * variants to capture, comma separated:
 *   output   - control panel with the Output section expanded
 *   shapes   - one bubble capture per shape
 *   compact  - the compact recording bar
 *   tabs     - the rest of the Camera tab (scrolled, saved card, countdown,
 *              source picker), then the Edit, Production and Distribution
 *              tabs, each empty and with its detail section forced open on
 *              placeholder content
 */
const fs = require('fs');
const path = require('path');
const { app } = require('electron');

function install({ settings, getWindows, setCompact }) {
  const dir = process.env.MOB_SHOT_DIR || path.join(app.getPath('temp'), 'mob-recorder-shots');
  fs.mkdirSync(dir, { recursive: true });
  const states = (process.env.MOB_SHOT_STATES || '').split(',').map((s) => s.trim()).filter(Boolean);
  const log = (...a) => console.log('[shot]', ...a);
  const wins = getWindows();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  for (const [name, w] of Object.entries(wins)) {
    w.webContents.on('console-message', (_e, level, message, line, src) => {
      if (level >= 2) console.log(`[${name}:err] ${message} (${path.basename(src || '')}:${line})`);
    });
  }

  async function capture(win, file) {
    const img = await win.webContents.capturePage();
    const out = path.join(dir, file);
    fs.writeFileSync(out, img.toPNG());
    log('wrote', out);
  }

  let loaded = 0;
  const onLoaded = async () => {
    if (++loaded < Object.keys(wins).length) return;
    await wait(2500); // let the camera preview and meter come up
    try {
      await capture(wins.control, 'control.png');
      await capture(wins.bubble, 'bubble.png');

      if (states.includes('output')) {
        await wins.control.webContents.executeJavaScript(
          "document.getElementById('outputCard').open = true; document.querySelector('main').scrollTop = 9999;");
        await wait(500);
        await capture(wins.control, 'control-output.png');
        await wins.control.webContents.executeJavaScript(
          "document.getElementById('outputCard').open = false; document.querySelector('main').scrollTop = 0;");
        await wait(400);
      }

      if (states.includes('perm')) {
        // Force the blocked-permission banner so its layout can be reviewed on
        // a machine where the real status can't be set.
        await wins.control.webContents.executeJavaScript(`
          document.getElementById('permBanner').hidden = false;
          document.getElementById('permText').textContent =
            'Windows is blocking camera access for desktop apps. Turn it on, then hit Retry.';
          document.getElementById('permOpenCam').hidden = false;
          document.getElementById('permOpenMic').hidden = true;
        `);
        await wait(350);
        await capture(wins.control, 'control-perm.png');
        await wins.control.webContents.executeJavaScript("document.getElementById('permBanner').hidden = true;");
      }

      if (states.includes('tabs')) {
        // The test profile has no recordings, so the detail sections are
        // forced open with placeholder content, as 'perm' does for its banner.
        const js = (code) => wins.control.webContents.executeJavaScript(code);
        // The rest of the Camera tab, below the first screenful.
        for (const [i, y] of [430, 900].entries()) {
          await js(`document.querySelector('main').scrollTop = ${y}`);
          await wait(300);
          await capture(wins.control, `control-camera-${i + 2}.png`);
        }
        // A styled tooltip (tooltip.js), raised by a synthetic hover.
        await js("document.querySelector('.tab[data-tab=\"camera\"]').click(); document.querySelector('main').scrollTop = 430;");
        await js("document.getElementById('btnFlipV').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))");
        await wait(700);
        await capture(wins.control, 'control-tooltip.png');
        await js("document.getElementById('btnFlipV').dispatchEvent(new MouseEvent('mouseout', { bubbles: true }))");
        // Output and Hotkeys expanded, top to bottom.
        await js("document.querySelectorAll('#tab-camera details.card').forEach((d) => { d.open = true; });");
        for (const [i, y] of [1150, 1560].entries()) {
          await js(`document.querySelector('main').scrollTop = ${y}`);
          await wait(300);
          await capture(wins.control, `control-camera-${i + 4}.png`);
        }
        await js("document.querySelectorAll('#tab-camera details.card').forEach((d) => { d.open = false; });");
        // Forced overlays and end-of-take states: saved card, countdown, source picker.
        await js(`document.getElementById('savedCard').hidden = false;
          document.getElementById('savedPath').textContent = '/home/me/Videos/MOB Recorder/2026-12-25 10-14-02.mp4';
          document.querySelector('main').scrollTop = 9999;`);
        await wait(300);
        await capture(wins.control, 'control-saved.png');
        await js("document.getElementById('savedCard').hidden = true; document.querySelector('main').scrollTop = 0;");
        await js("(() => { const c = document.getElementById('countdown'); c.textContent = '3'; c.hidden = false; })()");
        await wait(300);
        await capture(wins.control, 'control-countdown.png');
        await js("document.getElementById('countdown').hidden = true; document.getElementById('btnChangeSource').click();");
        await wait(1800);
        await capture(wins.control, 'control-picker.png');
        await js("document.getElementById('pickerClose').click()");
        await wait(300);
        const tab = (t) => js(`document.querySelector('.tab[data-tab="${t}"]').click()`);
        // Two rows built the way control.js builds them, to review the list styling.
        const rows = (listId) => `
            document.getElementById('${listId}').innerHTML = ['Product walkthrough, take 2|4:12|transcribed|selected', 'Standup notes|12:40|recorded|']
              .map((r) => r.split('|')).map(([n, d, st, sel]) =>
                '<div class="recording-item ' + sel + '"><span class="rec-name">' + n + '</span><span class="rec-dur">' + d +
                '</span><span class="badge">' + st + '</span>' +
                ['download', 'x'].map((i) => '<button class="ghost rec-del"><svg class="ico" viewBox="0 0 24 24"><use href="#i-' + i + '"/></svg></button>').join('') +
                '</div>').join('');`;
        const detail = {
          edit: rows('editRecordingList') + `
            const show = (id) => { document.getElementById(id).hidden = false; };
            ['editCutSection', 'editPreviewVideo', 'waveformWrap', 'editTranscriptBox', 'editExportRow', 'editProgress'].forEach(show);
            document.getElementById('editRecordingTitle').textContent = 'Product walkthrough, take 2';
            document.getElementById('editDuration').textContent = '4:12';
            document.getElementById('editProgressBar').style.width = '62%';
            document.getElementById('editProgressLabel').textContent = 'Transcribing…';
            document.getElementById('editTranscriptText').textContent =
              'So this is the recorder. You pick a camera, pick a shape, and press record. Everything after that happens in Edit.';
            const wf = new WaveformRenderer(document.getElementById('waveformCanvas'));
            wf.loadPeaks(Array.from({ length: 240 }, (_, i) => 0.15 + 0.7 * Math.abs(Math.sin(i * 0.21) * Math.cos(i * 0.037))), 252000);
            wf.setRegions([
              { startMs: 30000, endMs: 52000, color: getComputedStyle(document.documentElement).getPropertyValue('--wave-trim').trim() || undefined },
              { startMs: 120000, endMs: 131000 }
            ]);
            wf.setPlayhead(88000);`,
          production: rows('prodRecordingList') + `
            document.getElementById('prodPackageSection').hidden = false;
            document.getElementById('variantsDetails').open = true;
            document.getElementById('varYoutube').textContent = 'A four-minute tour of the recorder';
            document.getElementById('varTiktok').textContent = 'Record, cut, publish. One app.';
            document.getElementById('varLinkedin').textContent = 'How we record product walkthroughs in one pass';
            document.getElementById('prodTitle').textContent = 'Product walkthrough, take 2';
            document.getElementById('prodTitleEdit').textContent = 'A four-minute tour of the recorder';
            document.getElementById('prodDescEdit').textContent = 'Pick a camera, pick a shape, press record. Then cut, package and publish without leaving the app.';
            document.getElementById('prodHashtagsEdit').textContent = '#recording #workflow #video';
            document.getElementById('prodChapters').innerHTML =
              '<div class="chapter-item"><span class="ts">0:00</span><span>Intro</span></div>' +
              '<div class="chapter-item"><span class="ts">1:24</span><span>Recording</span></div>';`,
          distribution: rows('distRecordingList') + `
            document.getElementById('distHistoryList').innerHTML =
              '<div class="recording-item" style="cursor:default"><span class="rec-name">25 Dec, 10:14</span><span class="badge ok">Uploaded</span></div>';
            document.getElementById('distSection').hidden = false;
            document.getElementById('cfWarning').hidden = false;
            document.getElementById('distProgress').hidden = false;
            document.getElementById('distProgressBar').style.width = '45%';`
        };
        for (const t of ['edit', 'production', 'distribution']) {
          await tab(t);
          await wait(500);
          await capture(wins.control, `control-${t}.png`);
          await js(`(() => {${detail[t]}})()`);
          await wait(500);
          await capture(wins.control, `control-${t}-detail.png`);
          await js("document.querySelector('.tab-panel.active main').scrollTop = 9999");
          await wait(300);
          await capture(wins.control, `control-${t}-detail-end.png`);
        }
        await tab('camera');
        await wait(400);
      }

      if (states.includes('compact')) {
        setCompact(true);
        await wait(600);
        await capture(wins.control, 'control-compact.png');
        setCompact(false);
        await wait(400);
      }

      if (states.includes('shapes')) {
        const Shapes = require('../shared/shapes');
        // Bubble chrome that only shows mid-take or without a camera, forced.
        const bjs = (code) => wins.bubble.webContents.executeJavaScript(code);
        await bjs("document.getElementById('rec').hidden = false;");
        await wait(200);
        await capture(wins.bubble, 'bubble-recording.png');
        await bjs("document.getElementById('rec').hidden = true; document.getElementById('countdown').textContent = '3'; document.getElementById('countdown').hidden = false;");
        await wait(200);
        await capture(wins.bubble, 'bubble-countdown.png');
        await bjs("document.getElementById('countdown').hidden = true; document.getElementById('noCam').hidden = false; document.getElementById('menuHint').hidden = false;");
        await wait(200);
        await capture(wins.bubble, 'bubble-nocamera.png');
        await bjs("document.getElementById('noCam').hidden = true; document.getElementById('menuHint').hidden = true;");
        for (const id of Shapes.ORDER) {
          settings.set({ bubble: { shape: id } });
          await wait(450);
          await capture(wins.bubble, `bubble-${id}.png`);
        }
        await capture(wins.control, 'control-lastshape.png');
      }
      app.exit(0);
    } catch (err) {
      console.error('[shot] FAIL', err);
      app.exit(1);
    }
  };
  for (const w of Object.values(wins)) w.webContents.once('did-finish-load', onLoaded);
  setTimeout(() => { console.error('[shot] timed out'); app.exit(1); }, 40000);
}

module.exports = { install };
