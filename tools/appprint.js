#!/usr/bin/env node
/* The fingerprint of a built app, with the build stamp set aside: the version,
   commit and minute, and the length that counts them. Two builds of one commit
   on two machines print the same line, so trunk-ship.yml can prove that the app
   CQ's exam passed is the app it publishes.

     node tools/appprint.js source.html
     node tools/appprint.js --self-test */
'use strict';
const fs = require('fs'), crypto = require('crypto');
const STAMP = /v\d+ [0-9a-f]{7,40} (\d{4}-\d\d-\d\d \d\d:\d\d)/;
function print(text) {
  const m = STAMP.exec(text);
  if (!m) throw new Error('no build stamp, so this is not a finished build');
  const len = String(Buffer.byteLength(text, 'utf8')).padStart(9, '0');
  if (!text.includes(len)) throw new Error('the file does not carry its own length, so it is cut or edited');
  return crypto.createHash('sha256').update(text.split(m[0]).join('STAMP').split(len).join('LEN')).digest('hex');
}
module.exports = { print };
if (require.main === module) {
  if (process.argv[2] === '--self-test') {
    const mk = (st, body) => { const t = '<b>' + st + '</b>' + body + '<!--LENGTHHERE-->'; return t.replace('LENGTHHERE', String(Buffer.byteLength(t) - 1).padStart(9, '0')); };
    const a = mk('v1 abcdef0 2026-12-25 08:00', 'app'), b = mk('v4632 abcdef012 2026-12-25 08:09', 'app'), c = mk('v1 abcdef0 2026-12-25 08:00', 'apq');
    const no = t => { try { print(t); return false; } catch (e) { return true; } };
    const rows = [['two stamps, one app', print(a) === print(b)], ['one letter changed', print(a) !== print(c)], ['a cut file is refused', no(a.slice(0, -5) + '')], ['no stamp is refused', no('x')]];
    rows.forEach(r => console.log((r[1] ? '  ok   ' : '  FAIL ') + r[0]));
    process.exit(rows.every(r => r[1]) ? 0 : 1);
  }
  console.log(print(fs.readFileSync(process.argv[2], 'utf8')));
}
