/* ============================================================
   WHAT THE REAL SERVER REFUSES, for every stand in that answers a written
   reply. 26 December: the panel talk sent an act the server does not have
   without the conversation's revision, every question came back 400 on the
   real model, and a stand in that took anything passed it.

   Mirrored from reboot-os atuned/server/src/talk.js at 4cbecff4: the checks
   reply(), reply2() and the app's model tests make on the body before any
   setting or charge. It refuses nothing the server takes: a brief over 1200
   characters is cut there and not refused, so it is not refused here, and
   neither is a field the server ignores. When the server's lists change,
   change them here.

   One function with nothing outside it, so a test can hand its own source to
   a page.
   ============================================================ */
function talkRefusal(path, body) {
  var no = function (status, error, code) { return { status: status, error: error, code: code || 'bad' }; };
  var has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var DEV = /^[A-Za-z0-9_-]{16,64}$/, b = body;
  if (/\/v2\/talk\/probe$/.test(path)) {
    var keys = b && typeof b === 'object' && !Array.isArray(b) ? Object.keys(b).sort().join(',') : '';
    if (keys !== 'device,test' || ['plain', 'rules', 'claims'].indexOf(b.test) < 0) return no(400, 'a test is plain, rules or claims, with the device code, and nothing else');
    return DEV.test(String(b.device)) ? null : no(400, 'this request needs a device code');
  }
  var v2 = /\/v2\/talk\/reply$/.test(path);
  if (!v2 && !/\/v1\/talk\/reply$/.test(path)) return null;
  var text = typeof (b && b.text) === 'string' ? b.text.trim() : '';
  if (!text) return no(400, 'there is no turn to answer');
  if (text.length > 1500) return no(413, 'a turn can be at most 1500 characters');
  var dev = typeof (b && b.device) === 'string' ? b.device : '';
  if (!v2) {
    var kind = b.kind !== undefined ? b.kind : 'say';
    if (['say', 'social', 'lead'].indexOf(kind) < 0) return no(400, 'there is no such kind of turn');
    return DEV.test(dev) ? null : no(400, 'this request needs a device code');
  }
  var act = b.act !== undefined ? b.act : 'say', rev = b.conversationRevision;
  if (rev !== undefined && rev !== 'conversation-recovery-1') return no(409, 'the conversation contract changed', 'incompatible');
  var recovery = rev !== undefined, claims = b.claimsRevision !== undefined;
  if (claims && b.claimsRevision !== 'conversation-claims-1') return no(409, 'the conversation contract changed', 'incompatible');
  if (claims && !recovery) return no(400, 'claims need the recovery conversation contract');
  var ACTS = ['say', 'lead', 'greet', 'thanks', 'bye', 'sorry', 'check', 'shift', 'listen_pause', 'listen_resume', 'decline_advice', 'decline_question', 'brief', 'vent', 'clarify'];
  var RECOVERY = ['question', 'explain', 'correct', 'complain', 'uncertain'];
  if (typeof act !== 'string' || (ACTS.indexOf(act) < 0 && !(recovery && RECOVERY.indexOf(act) >= 0))) return no(400, 'there is no such act');
  if (b.identityVersion !== undefined && b.identityVersion !== 'source-identity-1') return no(409, 'the Source identity version changed', 'incompatible');
  if (!DEV.test(dev)) return no(400, 'this request needs a device code');
  if (b.provider !== undefined && (b.consentVersion !== 2 || !b.provider)) return no(409, 'the reply provider changed; ask for consent again', 'provider-changed');
  var recent = [];
  if (b.recent !== undefined) {
    if (!Array.isArray(b.recent) || b.recent.length > 60) return no(400, 'recent carries too many turns');
    for (var i = 0; i < b.recent.length; i++) {
      var r = b.recent[i];
      if (!r || typeof r !== 'object' || (r.speaker !== 'me' && r.speaker !== 'them') || typeof r.text !== 'string' || !r.text.trim() || r.text.trim().length > 1500) return no(400, 'a recent turn is malformed');
      recent.push(r);
    }
  }
  if (b.context !== undefined && b.context !== null && b.contextRevision !== 'person-context-1') return no(409, 'the context contract changed', 'incompatible');
  if (claims) {
    var ev = b.evidence, seen = {};
    if (typeof b.turnId !== 'string' || !/^[A-Za-z0-9_-]{8,64}$/.test(b.turnId)) return no(400, 'a claims turn needs a turn id');
    /* a context line's label (c0, c1) is taken where a context went with it */
    if (!Array.isArray(ev) || !ev.length || (!b.context && ev.length > recent.length + 1)) return no(400, 'the evidence scope is malformed');
    for (var k = 0; k < ev.length; k++) {
      var m = typeof ev[k] === 'string' ? /^(?:u|r(\d{1,2})|c(\d{1,2}))$/.exec(ev[k]) : null;
      var ok = m && (ev[k] === 'u' || (m[2] !== undefined ? !!b.context : Number(m[1]) < recent.length && recent[Number(m[1])].speaker === 'them'));
      if (!ok || has(seen, ev[k])) return no(400, 'the evidence scope is malformed');
      seen[ev[k]] = 1;
    }
    if (!seen.u) return no(400, 'the evidence scope is malformed');
  }
  return null;
}
module.exports = { talkRefusal };
