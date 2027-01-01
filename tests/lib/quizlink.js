/* A FINISHED QUIZ AS ITS LINK CARRIES IT, 31 December. fixtures/oldquiz.json is the archived quiz and holds no
   readings, so a person arriving off it is not somebody who answered today's questions. This is: every question of
   one set, answered, courage low unless told otherwise. */
'use strict';
const zlib = require('zlib'), path = require('path');
const E = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', '..', 'engine.js')));
function reads(set, f) {
  return E.qzAsked(set).map(c => { const r = { item: c.it.id, ver: E.qzVer(c.it), lens: c.lens, round: 1, v: f(c.it), at: '2026-12-31T10:00:00.000Z', via: 'tap', sup: false }; if (set === 2) r.set = 2; return r; });
}
/* the raw number that leaves a law at v, whichever way its question runs */
const law = (it, v) => it.rev ? 10 - v : v;
function intake(set, low) {
  const o = JSON.parse(JSON.stringify(E.saveProfile(E.blankProfile('quiz'))));
  o.intake.reads = reads(set || 2, it => it.kind === 'L' ? law(it, it.nm === (low || 'Courage') ? 1 : 7) : 5);
  o.intake.rounds = ['2026-12-31T10:00:00.000Z', null, null];
  const r = E.validateProfile(o); if (!r.ok) throw new Error(JSON.stringify(r.errs));
  return JSON.parse(JSON.stringify(E.saveProfile(r.profile)));
}
const link = (set, low) => E.linkWrap(new Uint8Array(zlib.gzipSync(Buffer.from(JSON.stringify(intake(set, low)), 'utf8'))));
module.exports = { intake, link };
