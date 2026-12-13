/* THE "WHAT IS RUNNING" CARD, RUN. 3 December.

   tools/whats-running-card.js draws the approved digest, docs/WHATS-RUNNING.md,
   as the picture posted to #whats-running, a public channel. Until this file
   nothing CI runs ran it: tools/discord-workflows.py checks the workflow's
   wiring with a stand in PNG, so the renderer's own walls were held by hand
   only, and a launch with no executablePath reached review green on that
   tool because it never starts a browser. This runs the real renderer, as
   the card job runs it, and holds each wall:

     DRAFT     the committed digest, a draft, is refused and writes nothing,
               no PNG and no .part; --allow-draft draws it and says so
     DRAW      approved, it draws a PNG 1280 pixels wide, the 640 the lanes
               are drawn at, twice
     SAME      every digest the post step refuses on its shape or its signs
               is refused here too, with nothing written: text above the
               first section, a fourth section, a section twice, a heading
               with a trailing space, a missing or empty section, both
               dashes. The first cut refused a lead the post step took, and
               the two disagreed. A percent sign is text since 3 December,
               when the owner asked for the numbers, and neither refuses it
     FOOTER    a footer with a dash or a line break
     TALL      a digest taller than the limit is refused, never cropped
     TEXT      hostile text goes in as text: read back from the page, every
               tag in it is characters, no element it names exists, and no
               dialog opened; run through the command line, a command in it
               runs nothing
     NET       a request planted in the wordmark, the one piece of markup the
               page takes, never leaves: the content security policy stops it
               quietly, and with that policy cut out of a copy of the
               renderer the route probe catches it and refuses to draw

   Each wall was shown failing against a broken copy of the renderer before
   this landed: innerHTML in place of textContent, the lead refusal taken out, the probe and the policy both
   cut out.

   Needs playwright where NODE_PATH points. CHROME, when set, names the
   browser, as every gate here does.

     node tests/whats-running-card.js */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const {spawnSync} = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const RENDERER = path.join(ROOT, 'tools', 'whats-running-card.js');
const DIGEST = path.join(ROOT, 'docs', 'WHATS-RUNNING.md');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'wrcard-'));
const FOOT = 'build 0123456, deployed 2026-12-03 09:03 UTC';
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log('FAIL ' + msg); } return cond; };

const BODY = '## Live now\nAn instrument, live at https://example.test\n\n' +
  '## Being built\n- A new week view.\n- The menu: drawn again.\n\n## Next\n- A menu on top.\n';
const digest = (body, status = 'approved') => (status == null ? '' : '---\nstatus: ' + status + '\n---\n') + body;

let n = 0;
function draw(text, extra = [], renderer = RENDERER) {
  const i = n++;
  const inp = path.join(TMP, 'in' + i + '.md'), out = path.join(TMP, 'out' + i + '.png');
  fs.writeFileSync(inp, text);
  const r = spawnSync(process.execPath, [renderer, '--in', inp, '--out', out].concat(extra),
    {encoding: 'utf8', env: process.env, timeout: 90000});
  const made = fs.existsSync(out) ? fs.readFileSync(out) : null;
  return {code: r.status, out: (r.stdout || '') + (r.stderr || ''), png: made, part: fs.existsSync(out + '.part')};
}
const isPng = b => b && b.length > 24 && b.slice(0, 8).toString('hex') === '89504e470d0a1a0a';
const widthOf = b => b.readUInt32BE(16);

function refused(label, r, why) {
  ok(r.code === 1 && !r.png && !r.part && r.out.includes(why),
    label + ': exit ' + r.code + (r.png ? ', wrote a PNG' : '') + (r.part ? ', left a .part' : '') +
    '; it must refuse, write nothing and say "' + why + '". It said: ' + r.out.trim().slice(-160));
}

async function main() {
  // DRAFT -----------------------------------------------------------------
  const real = fs.readFileSync(DIGEST, 'utf8');
  const status = (real.match(/^status:\s*(.*)$/m) || [])[1];
  if (status !== 'approved') refused('DRAFT the committed digest, status ' + status, draw(real), 'status: ' + status);
  let r = draw(real, ['--allow-draft', '--footer', FOOT]);
  ok(r.code === 0 && isPng(r.png) && r.out.includes('draft preview'),
    'DRAFT --allow-draft on the committed digest exits ' + r.code + ' and says ' + JSON.stringify(r.out.trim().slice(-120)) + '; it must draw and say draft preview.');

  // DRAW ------------------------------------------------------------------
  r = draw(real.replace(/^status:.*$/m, 'status: approved'), ['--footer', FOOT]);
  ok(r.code === 0 && isPng(r.png) && widthOf(r.png) === 1280 && !r.part,
    'DRAW the committed digest, approved, exits ' + r.code + (r.png ? ' with a PNG ' + (isPng(r.png) ? widthOf(r.png) + ' wide' : 'that is not a PNG') : ' with no file') +
    '; it must draw a PNG 1280 wide. ' + r.out.trim().slice(-160));
  r = draw(digest(BODY));
  ok(r.code === 0 && isPng(r.png), 'DRAW a small approved digest with no footer exits ' + r.code + ': ' + r.out.trim().slice(-160));
  // a percent draws as text since 3 December, when the owner asked for the
  // numbers; the renderer refused every percent sign before
  r = draw(digest(BODY.replace('A new week view.', 'MVP is 80% real.')));
  ok(r.code === 0 && isPng(r.png), 'DRAW a digest that says 80% exits ' + r.code + '; it must draw. ' + r.out.trim().slice(-160));

  // SAME ------------------------------------------------------------------
  const swap = s => digest(BODY.replace('A new week view.', s));
  const same = [
    ['a line above the first section', digest('A short line first.\n\n' + BODY), 'text above its first section'],
    ['a fourth section', digest(BODY + '\n## Later\n- One more.\n'), '## Later'],
    ['a section twice', digest(BODY + '\n## Next\n- Again.\n'), 'two sections headed ## Next'],
    ['a heading with a trailing space', digest(BODY.replace('## Next', '## Next ')), '## Next '],
    ['a missing section', digest(BODY.replace('## Next', 'Next')), '## Next'],
    ['an empty section', digest(BODY.replace('- A menu on top.\n', '')), '## Next'],
    ['an em dash', swap('A new week \u2014 view.'), 'em dash'],
    ['an en dash', swap('Week 1\u20132.'), 'em dash'],
    ['no front matter', BODY, 'front matter'],
    ['front matter and no text', digest('\n\n'), 'no text'],
  ];
  for (const [label, text, why] of same) refused('SAME ' + label, draw(text), why);

  // FOOTER ----------------------------------------------------------------
  for (const [label, f] of [['an em dash', 'build a \u2014 b'], ['a line break', 'build\nx']]) {
    refused('FOOTER with ' + label, draw(digest(BODY), ['--footer', f]), '--footer');
  }

  // TALL ------------------------------------------------------------------
  const tall = digest(BODY.replace('- A new week view.', Array.from({length: 60}, (_, i) => '- Row ' + i + ' of a long list.').join('\n')));
  refused('TALL sixty rows', draw(tall), 'pixels tall');

  // TEXT ------------------------------------------------------------------
  const pwned = path.join(TMP, 'PWNED');
  const hostile = ['<script>window.__pwned=1</script> is text', '<img src=x onerror="window.__pwned=2"> is text',
    '<b>bold</b> <a href="https://example.test">a link</a> <iframe src="https://example.test"></iframe>',
    '<style>#card{display:none}</style> <svg onload="window.__pwned=3"></svg>',
    '$(touch ' + pwned + ') and `touch ' + pwned + '` and @everyone', '&amp; &lt; &#x3C; stay as typed'];
  const hostileBody = '## Live now\n' + hostile[0] + '\n\n## Being built\n' + hostile.slice(1).map(h => '- ' + h).join('\n') + '\n\n## Next\n- Name: ' + hostile[1] + '\n';
  r = draw(digest(hostileBody), ['--footer', FOOT]);
  ok(r.code === 0 && isPng(r.png) && !fs.existsSync(pwned),
    'TEXT hostile text through the command line exits ' + r.code + (fs.existsSync(pwned) ? ' and ran the command in it' : '') + ': ' + r.out.trim().slice(-160));

  let chromium;
  try { ({chromium} = require('playwright')); } catch (e) { ok(false, 'playwright is not installed where NODE_PATH points.'); return; }
  const {page, draw: drawIn, WIDTH} = require(RENDERER);
  const browser = await chromium.launch({executablePath: process.env.CHROME || require('playwright').chromium.executablePath()});
  try {
    const ctx = await browser.newContext({viewport: {width: WIDTH, height: 800}});
    const pg = await ctx.newPage();
    const asked = [], dialogs = [];
    await pg.route('**/*', q => { asked.push(q.request().url()); return q.abort(); });
    pg.on('dialog', d => { dialogs.push(d.message()); d.dismiss().catch(() => {}); });
    await pg.setContent(page(null), {waitUntil: 'load'});
    const rows = hostile.slice(1).map(t => ({kind: 'item', text: t}));
    await pg.evaluate(drawIn, {approved: true, footer: FOOT, wordmark: null, sections: [
      {name: 'Live now', rows: [{kind: 'para', text: hostile[0]}]},
      {name: 'Being built', rows},
      {name: 'Next', rows: [{kind: 'item', text: 'Name: ' + hostile[1]}]}]});
    await pg.waitForTimeout(300);
    const seen = await pg.evaluate(() => ({
      text: document.getElementById('card').textContent,
      tags: [...document.querySelectorAll('#card img, #card script, #card iframe, #card b, #card a, #card style, #card link, #card object, #card embed')].map(e => e.tagName),
      svgs: [...document.querySelectorAll('#card svg')].filter(s => s.getAttribute('aria-hidden') !== 'true').length,
      pwned: window.__pwned || 0,
      shown: getComputedStyle(document.getElementById('card')).display}));
    for (const h of hostile) ok(seen.text.includes(h), 'TEXT the page does not hold ' + JSON.stringify(h) + ' as the characters it is.');
    ok(seen.text.includes('Name:' + ' ' + hostile[1]), 'TEXT a lead before a colon does not keep the hostile rest as text.');
    ok(!seen.tags.length && !seen.svgs, 'TEXT the hostile text made elements: ' + seen.tags.join(', ') + (seen.svgs ? ', ' + seen.svgs + ' svg' : '') + '.');
    ok(!seen.pwned && !dialogs.length && seen.shown !== 'none',
      'TEXT the hostile text ran: __pwned ' + seen.pwned + ', dialogs ' + JSON.stringify(dialogs) + ', card display ' + seen.shown + '.');
    ok(!asked.length, 'TEXT the page asked for ' + asked.length + ' address(es), first ' + asked[0] + '.');
  } finally {
    await browser.close();
  }

  // NET -------------------------------------------------------------------
  // a tree beside this one: the renderer, the real head.html for the font,
  // and a body.html whose wordmark asks for a picture from an address
  const tree = path.join(TMP, 'tree');
  for (const d of ['tools', 'atuned_src/shell']) fs.mkdirSync(path.join(tree, d), {recursive: true});
  fs.copyFileSync(path.join(ROOT, 'atuned_src', 'shell', 'head.html'), path.join(tree, 'atuned_src', 'shell', 'head.html'));
  fs.writeFileSync(path.join(tree, 'atuned_src', 'shell', 'body.html'),
    '<svg class="bn" viewBox="0 0 10 10" width="40" height="24"><image href="http://127.0.0.1:9/planted.png" width="10" height="10"/></svg>\n');
  const src = fs.readFileSync(RENDERER, 'utf8');
  const planted = path.join(tree, 'tools', 'whats-running-card.js');
  fs.writeFileSync(planted, src);
  r = draw(digest(BODY), [], planted);
  ok(r.code === 0 && isPng(r.png),
    'NET with a request planted in the wordmark the renderer exits ' + r.code + '; the policy must stop it before the probe sees it, and the card draw. ' + r.out.trim().slice(-160));
  const csp = /<meta http-equiv="Content-Security-Policy"[^>]*>/;
  if (ok(csp.test(src), 'NET the renderer\'s page carries no content security policy.')) {
    const open = path.join(tree, 'tools', 'open.js');
    fs.writeFileSync(open, src.replace(csp, ''));
    refused('NET with the policy cut out and a request planted', draw(digest(BODY), [], open), 'asked for 1 address');
  }
}

main().catch(e => ok(false, 'crashed: ' + (e && e.stack || e))).finally(() => {
  fs.rmSync(TMP, {recursive: true, force: true});
  console.log('\n===== ' + pass + ' passed, ' + fail + ' failed =====');
  process.exitCode = fail ? 1 : 0;
});
