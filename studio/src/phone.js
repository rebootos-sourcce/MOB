// The page a phone shows after joining: its camera, a flip, and the four digits to compare. It saves nothing.
import { guest, FAILED } from './link.js';

const SAY = { joining: 'Connecting', connecting: 'Connecting', live: 'Sending to the computer', refused: 'The computer said no', expired: 'Code expired. Get a new one on the computer.', used: 'Code already used', slow: 'Too many tries. Wait a few minutes.', failed: FAILED, lost: 'Connection lost' };

export function phonePage(app, code) {
  let stream = null, link = null, facing = 'user', note = '';
  const video = document.createElement('video'); video.muted = true; video.playsInline = true; video.autoplay = true; video.className = 'player phonecam';
  app.innerHTML = '<header class="top"><span class="brand">MOB Recorder</span></header><main class="phonepage"><section class="stage studio" aria-label="Phone camera">' +
    '<div id="ph-view"></div><p class="clock" id="ph-check" hidden></p><p id="ph-say" role="status"></p>' +
    '<label class="f" id="ph-codef"><span>Code from the computer</span><input type="text" id="ph-code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12"></label>' +
    '<div class="row mid"><button type="button" class="btn pri" id="ph-go">Connect</button><button type="button" class="btn round" id="ph-flip" aria-label="Front or back camera" title="Front or back camera"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-swap"/></svg></button></div></section></main>';
  const $ = id => app.querySelector('#' + id);
  $('ph-view').appendChild(video); $('ph-code').value = code || '';
  const show = () => {
    const st = link && link.state, busy = st === 'joining' || st === 'waiting' || st === 'connecting' || st === 'live';
    $('ph-say').textContent = note || (st === 'waiting' ? 'Check the computer shows this number, then press Allow there.' : SAY[st] || '');
    $('ph-check').hidden = !(st === 'waiting' && link.check); $('ph-check').textContent = link ? link.check : '';
    $('ph-go').hidden = busy; $('ph-codef').hidden = busy;
    $('ph-go').textContent = link ? 'Try again' : 'Connect';
  };
  async function camera() {
    const next = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = next; video.srcObject = stream; video.style.transform = facing === 'user' ? 'scaleX(-1)' : '';
    if (link && link.swap) link.swap(stream.getVideoTracks()[0]);
  }
  const fail = () => { note = 'Allow the camera to use this phone.'; show(); };
  $('ph-flip').addEventListener('click', () => { facing = facing === 'user' ? 'environment' : 'user'; camera().catch(fail); });
  $('ph-go').addEventListener('click', async () => {
    const c = $('ph-code').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length !== 8) { note = 'Type the 8 letters and numbers.'; return show(); }
    note = '';
    try { if (!stream) await camera(); } catch (e) { return fail(); }
    if (link) link.close();
    link = guest(c, stream, show); show();
    // a sleeping screen stops the camera
    try { if (navigator.wakeLock) await navigator.wakeLock.request('screen'); } catch (e) { /* not offered */ }
  });
  window.addEventListener('pagehide', () => { if (link) link.close(); });
  camera().then(show).catch(fail);
}
