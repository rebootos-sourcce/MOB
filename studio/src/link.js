// "Use phone": the phone's camera sent straight to the computer over the same Wi-Fi (WebRTC, no relay, no third party).
// The server only passes the two handshake notes across (server/pair.js).
const RTC = { iceServers: [] };
export const FAILED = 'Could not connect. Same Wi-Fi? Some networks block device to device.';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(op, body) {
  try {
    const r = await fetch('./pair/' + op, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}), cache: 'no-store' });
    return { status: r.status, ...(await r.json()) };
  } catch (e) { return { status: 0 }; }
}
export async function available() { return !!(window.RTCPeerConnection && (await api('ping')).ok); }
// Four digits from the phone's own key print. Both screens show them, so he can see it is his phone.
export async function checkNumber(sdp) {
  const print = (sdp.match(/a=fingerprint:[^\r\n]+/) || [''])[0];
  const d = new DataView(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(print)));
  return String(d.getUint32(0) % 10000).padStart(4, '0');
}
function gathered(pc) {
  return new Promise(res => {
    if (pc.iceGatheringState === 'complete') return res();
    const t = setTimeout(res, 3000);
    pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); res(); } });
  });
}
// Reports connected once, then gone once, however it ends.
function watch(pc, up, gone) {
  let was = false, over = false, timer = setTimeout(() => end(), 15000), drop = null;
  const end = () => { if (over) return; over = true; clearTimeout(timer); clearTimeout(drop); pc.close(); gone(was); };
  pc.addEventListener('connectionstatechange', () => {
    const s = pc.connectionState;
    if (s === 'connected') { clearTimeout(timer); clearTimeout(drop); if (!was) { was = true; up(); } }
    else if (s === 'disconnected') { clearTimeout(drop); drop = setTimeout(end, 6000); }
    else if (s === 'failed' || s === 'closed') end();
  });
  // A polite goodbye from the other end closes the secure channel, which is noticed at once.
  pc.addEventListener('track', e => { const t = e.receiver.transport; if (t) t.addEventListener('statechange', () => { if (t.state === 'closed' || t.state === 'failed') end(); }); });
  const bye = pc.getSenders()[0] && pc.getSenders()[0].transport;
  if (bye) bye.addEventListener('statechange', () => { if (bye.state === 'closed') end(); });
  return () => { over = true; clearTimeout(timer); clearTimeout(drop); pc.close(); };
}

// The computer. state: waiting, confirm, connecting, live, failed, lost, expired, error.
export function host(on) {
  let room = null, pc = null, stop = null, dead = false, offer = null;
  const link = { state: 'starting', code: '', check: '', stream: null };
  const set = (state, more) => { if (dead) return; Object.assign(link, { state }, more); on(link); };
  (async () => {
    room = await api('new');
    if (room.status !== 200) return set('error');
    set('waiting', { code: room.code });
    while (!dead && link.state === 'waiting') {
      await sleep(1000);
      const r = await api('status', { code: room.code, hostKey: room.hostKey });
      if (dead) return;
      if (r.status === 404 || Date.now() > room.expires) return set('expired');
      if (r.offer) { offer = r.offer; set('confirm', { check: await checkNumber(offer.sdp) }); }
    }
  })();
  link.allow = async () => {
    if (link.state !== 'confirm') return;
    set('connecting');
    try {
      pc = new RTCPeerConnection(RTC);
      pc.addEventListener('track', e => { link.stream = e.streams[0] || new MediaStream([e.track]); });
      stop = watch(pc, () => set('live'), was => set(was ? 'lost' : 'failed', { stream: null }));
      await pc.setRemoteDescription(offer);
      await pc.setLocalDescription(await pc.createAnswer());
      await gathered(pc);
      const r = await api('answer', { code: room.code, hostKey: room.hostKey, answer: pc.localDescription });
      if (r.status !== 200) { stop(); set('expired'); }
    } catch (e) { if (stop) stop(); set('failed'); }
  };
  link.deny = () => { if (room) api('deny', { code: room.code, hostKey: room.hostKey }); link.close(); };
  link.close = () => {
    if (dead) return;
    if (room && link.state === 'waiting') api('close', { code: room.code, hostKey: room.hostKey });
    dead = true; if (stop) stop(); link.state = 'closed'; link.stream = null; on(link);
  };
  return link;
}

// The phone. state: joining, waiting, connecting, live, refused, expired, used, slow, failed, lost.
export function guest(code, stream, on) {
  let pc = null, stop = null, dead = false;
  const link = { state: 'joining', check: '' };
  const set = (state, more) => { if (dead) return; Object.assign(link, { state }, more); on(link); };
  (async () => {
    try {
      pc = new RTCPeerConnection(RTC);
      const sender = pc.addTrack(stream.getVideoTracks()[0], stream);
      await pc.setLocalDescription(await pc.createOffer());
      await gathered(pc);
      const j = await api('join', { code, offer: pc.localDescription });
      if (j.status !== 200) { pc.close(); return set(j.status === 409 ? 'used' : j.status === 429 ? 'slow' : j.status === 404 ? 'expired' : 'failed'); }
      set('waiting', { check: await checkNumber(pc.localDescription.sdp) });
      for (let i = 0; i < 180 && !dead; i++) {
        await sleep(1000);
        const r = await api('poll', { code, guestKey: j.guestKey });
        if (r.status === 404) { pc.close(); return set('expired'); }
        if (r.denied) { pc.close(); return set('refused'); }
        if (r.answer) {
          set('connecting');
          stop = watch(pc, async () => {
            set('live');
            // keep the picture sharp over a home network
            try { const p = sender.getParameters(); p.degradationPreference = 'maintain-resolution'; if (p.encodings && p.encodings[0]) p.encodings[0].maxBitrate = 8e6; await sender.setParameters(p); } catch (e) { /* the browser's own choice */ }
          }, was => set(was ? 'lost' : 'failed'));
          await pc.setRemoteDescription(r.answer);
          return;
        }
      }
      pc.close(); set('expired');
    } catch (e) { set('failed'); }
  })();
  link.swap = track => { const s = pc && pc.getSenders()[0]; if (s) s.replaceTrack(track).catch(() => {}); };
  link.close = () => { dead = true; if (stop) stop(); else if (pc) pc.close(); };
  return link;
}
