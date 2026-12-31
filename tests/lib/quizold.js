/* THE FIRST QUESTION SET, ON A COPY OF THE BUILT PAGE. QZ_NEW_SET is on since 29
   December (engine/data/quizcq2.js), and the gates that hold the first set's own
   lines, clips and dial still have a page to hold them on: the built one with
   the switch off, written beside it where ring.js and the clips are, and taken
   away when the gate ends. tests/quizset2.js walks the live set. */
const fs = require('fs'), path = require('path');
const DIST = path.resolve(__dirname, '..', '..', 'funnel', 'dist');
function oldSetPage(name) {
  const html = fs.readFileSync(path.join(DIST, 'atuned-quiz.html'), 'utf8'), at = /const QZ_NEW_SET ?= ?(true|false);/;
  if (!at.test(html)) throw new Error('the built quiz page carries no QZ_NEW_SET switch');
  const file = path.join(DIST, name);
  fs.writeFileSync(file, html.replace(at, 'const QZ_NEW_SET = false;'));
  process.on('exit', () => { try { fs.unlinkSync(file); } catch (e) {} });
  return file;
}
module.exports = { oldSetPage };
