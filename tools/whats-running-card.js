#!/usr/bin/env node
/* ============================================================
   THE "WHAT IS RUNNING" CARD. 3 December.

   The owner asked for the #whats-running post to read like his own status
   board, a picture and not a wall of text. This draws the approved digest,
   docs/WHATS-RUNNING.md, as one image: the wordmark and the title across the
   top, Live now, Being built and Next as three full width lanes one under
   the other, and the build and the address underneath.

   Lanes and not columns, 3 December, on the first review. Discord shows an
   embed image about 400 to 520 pixels wide, so a card drawn 1000 wide in
   three columns arrived at a scale of about 0.45: body text at 7.7 pixels,
   about 25 characters to a column line, and a short column a tall empty slab
   beside a long one. Drawn 640 wide in lanes it shows at about 0.7, the body
   at about 12.6 pixels and 55 characters a line, and each lane is only as
   tall as what is in it.

   It draws the approved text and nothing else, and a number or a percent
   sign in it is text like any other word, in the same face and the same
   ink. The first cut refused every percent sign on the belief that the owner
   had ruled the board's numbers out of the public channel; on 3 December he
   said he never had: "So just go add the numbers, and I'll look at it later
   to see if I want it adjusted." The workflow still runs every other refusal
   it ran before (draft, deny list, dashes, length) ahead of this script, and
   this script and the post
   step agree on what a digest is: the three sections, each once, with
   nothing above the first and no fourth. The first cut let the post step
   take a line above the first heading and any extra section while this
   script refused both, so a digest the post accepted posted as text only on
   every run under a warning that blamed the card. A preview made by hand is
   held to the same text the post is.

     node tools/whats-running-card.js --in <digest.md> --out <card.png>
          [--footer "<text>"] [--allow-draft]

   --allow-draft draws a file whose status is not approved, for a preview, and
   marks the card as a draft preview on its face so it cannot pass for a post.
   Any problem prints one line, exits non zero, and writes nothing.

   The text is untrusted. It reaches the page as a JSON argument to
   page.evaluate and goes into the document by textContent only, so
   "<script>" in the digest is drawn as the eight characters it is. The page
   fetches nothing: every request is aborted, a content security policy
   refuses everything but inline style and data fonts, and the only typeface
   is the product's own Inter, read out of atuned_src/shell/head.html. The
   wordmark is the product's own drawing, read out of
   atuned_src/shell/body.html; both are this repository's files, never the
   digest's.
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WIDTH = 640;           // CSS pixels; drawn at twice that
const MAX_HEIGHT = 2000;     // CSS pixels; taller is refused, never cropped
const SECTIONS = ['Live now', 'Being built', 'Next'];

function refuse(why) {
  process.stderr.write('whats-running-card: ' + why + ' Nothing was written.\n');
  process.exit(1);
}

function args(argv) {
  const o = {allowDraft: false};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--allow-draft') { o.allowDraft = true; continue; }
    if (a === '--in' || a === '--out' || a === '--footer') {
      if (i + 1 >= argv.length) refuse(a + ' needs a value.');
      o[a.slice(2)] = argv[++i];
      continue;
    }
    refuse('unknown argument ' + JSON.stringify(a) + '. Usage: --in <digest.md> --out <card.png> [--footer "<text>"] [--allow-draft].');
  }
  if (!o.in || !o.out) refuse('--in and --out are both required.');
  if (!/\.png$/i.test(o.out)) refuse('--out must name a .png file.');
  return o;
}

/* Read the digest the way the workflow reads it, so the two can never
   disagree about what the text is: carriage returns dropped, the first line
   must be ---, status is read only inside the front matter, the body is
   everything after the closing --- with its leading blank lines taken off. */
function parse(file, allowDraft) {
  let raw;
  try { raw = fs.readFileSync(file, 'utf8'); } catch (e) { refuse(file + ' cannot be read (' + e.code + ').'); }
  if (!raw.trim()) refuse(file + ' is empty.');
  const lines = raw.replace(/\r/g, '').split('\n');
  if (lines[0] !== '---') refuse(file + ' does not open with its front matter, so it carries no status: approved.');
  const close = lines.indexOf('---', 1);
  if (close < 0) refuse(file + ' never closes its front matter.');
  const statuses = lines.slice(1, close).filter(l => /^status:/.test(l))
    .map(l => l.replace(/^status:\s*/, '').replace(/\s+$/, ''));
  const status = statuses.join('\n');
  const approved = status === 'approved';
  if (!approved && !allowDraft) refuse(file + ' says status: ' + (statuses.length > 1 ? statuses.length + ' times (' + statuses.join(', ') + ')' : status || 'nothing') + '. Only status: approved draws, unless --allow-draft is passed for a preview.');

  const body = lines.slice(close + 1);
  while (body.length && !body[0].trim()) body.shift();
  if (!body.length) refuse(file + ' has front matter and no text.');
  const text = body.join('\n');
  if (/[\u2014\u2013]/.test(text)) refuse(file + ' carries an em dash or an en dash, which the house voice never uses.');

  const found = {};
  let cur = null;
  for (const line of body) {
    if (line.startsWith('## ')) {
      // untrimmed, as the post step reads it, so "## Next " is refused by
      // both and drawn by neither
      const name = line.slice(3);
      if (!SECTIONS.includes(name)) refuse(file + ' has a section headed ## ' + name + ', and the card draws only ' + SECTIONS.join(', ') + '.');
      if (found[name]) refuse(file + ' has two sections headed ## ' + name + '.');
      cur = found[name] = [];
      continue;
    }
    if (!line.trim()) continue;
    if (!cur) refuse(file + ' has text above its first section heading, and the card draws only the sections.');
    if (line.startsWith('- ')) {
      const t = line.slice(2).trim();
      if (t) cur.push({kind: 'item', text: t});
    } else {
      cur.push({kind: 'para', text: line.trim()});
    }
  }
  for (const s of SECTIONS) {
    if (!found[s]) refuse(file + ' has no section headed ## ' + s + '.');
    if (!found[s].length) refuse(file + ' has a section ## ' + s + ' with nothing in it.');
  }
  return {approved, sections: SECTIONS.map(name => ({name, rows: found[name]}))};
}

/* The product's own Inter, as the data URL it is carried in. A missing font
   is said out loud and drawn in the system sans, never fetched. */
function interFont() {
  try {
    const head = fs.readFileSync(path.join(ROOT, 'atuned_src', 'shell', 'head.html'), 'utf8');
    const m = head.match(/@font-face\{font-family:'Inter';[^}]*?src:url\((data:font\/woff2;base64,[A-Za-z0-9+/=]+)\)/);
    if (m) return m[1];
  } catch (e) { /* fall through to the warning */ }
  process.stderr.write('whats-running-card: Inter was not found in atuned_src/shell/head.html, drawing in the system sans.\n');
  return null;
}

/* The wordmark, the drawing the top bar carries, with its letters in the sky
   blue and its two dots in white the way the bar draws them. */
function wordmark() {
  try {
    const body = fs.readFileSync(path.join(ROOT, 'atuned_src', 'shell', 'body.html'), 'utf8');
    const m = body.match(/<svg class="bn"[\s\S]*?<\/svg>/);
    if (m && !/<script|on[a-z]+=/i.test(m[0])) return m[0];
  } catch (e) { /* fall through */ }
  return null;
}

function page(font) {
  const face = font
    ? "@font-face{font-family:'Inter';font-style:normal;font-weight:300 700;src:url(" + font + ") format('woff2')}"
    : '';
  /* Spacing is one unit, 8 pixels, and every gap but one is a multiple of
     it: 32 around the card, 24 between the bands, 16 between the lanes, 24
     inside each lane, 12 between a row and its hairline either side. The one
     that is not is the paragraph's indent, 26, which is the row ring's 14
     and its 12 gap, so a lane of paragraphs starts its text on the same left
     edge as a lane of rows. It started 22 pixels to the left of them on the
     first draw. The row ring sits 7 down, which centres 14 on the 27 pixel
     first line of 18 pixel text at 1.5. */
  return `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src 'none'">
<style>${face}
:root{--bg:#0C0D12;--panel:#1A1D26;--panel-2:#252833;--edge:rgba(255,255,255,.09);--edge-2:rgba(255,255,255,.14);
--ink:#EFEDE8;--mid:#B4B0A8;--dim:#94908A;--good:#68CBA4;--accent:#7EB8D4;--au:#C2A063;--sky:#7EB8D4;--um:#FFFFFF}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bg)}
body{font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:var(--ink);
-webkit-font-smoothing:antialiased;font-feature-settings:'cv11','ss01'}
#card{width:${WIDTH}px;padding:32px;background:var(--bg);display:flex;flex-direction:column;gap:24px}
.top{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-bottom:24px;border-bottom:1px solid var(--edge)}
.id{display:flex;align-items:center;gap:16px;min-width:0}
.mark{display:flex;align-items:center;color:var(--sky);height:24px}
.mark svg{display:block;height:24px;width:auto;overflow:visible}
.mark .wm-d{fill:var(--um)}
.mark .word{font-size:24px;font-weight:600;letter-spacing:-.01em;color:var(--sky);line-height:1}
.sep{width:1px;height:24px;background:var(--edge-2)}
.title{font-size:24px;font-weight:600;letter-spacing:-.005em;color:var(--ink);line-height:1}
.right{display:flex;align-items:center;gap:16px}
.draft{font-size:13px;font-weight:500;color:var(--au);border:1px solid rgba(194,160,99,.5);border-radius:999px;padding:6px 12px;line-height:1}
.cols{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.col{background:var(--panel);border:1px solid var(--edge);border-radius:12px;padding:24px;display:flex;flex-direction:column;min-width:0}
.head{display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--edge)}
.head svg{flex:0 0 auto;display:block}
.name{font-size:19px;font-weight:600;letter-spacing:-.005em;line-height:1.2}
.rows{display:flex;flex-direction:column}
.row{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--edge);min-width:0}
.row:last-child{border-bottom:0;padding-bottom:0}
.row svg{flex:0 0 auto;display:block;margin-top:7px}
.txt{font-size:18px;line-height:1.5;color:var(--mid);font-weight:400;min-width:0;overflow-wrap:anywhere;word-break:normal;hyphens:none}
.lead{color:var(--ink);font-weight:500}
.para{padding:12px 0 12px 26px;border-bottom:1px solid var(--edge);font-size:18px;line-height:1.5;color:var(--mid);overflow-wrap:anywhere}
.para:last-child{border-bottom:0;padding-bottom:0}
.foot{display:flex;justify-content:space-between;gap:24px;padding-top:24px;border-top:1px solid var(--edge);font-size:15px;line-height:1;color:var(--dim);font-weight:400}
.foot span{min-width:0;overflow-wrap:anywhere}
</style></head><body><div id="card"></div></body></html>`;
}

/* Runs in the page. Everything the digest says goes in through textContent;
   the only markup made here is the rings, built as elements, and the
   repository's own wordmark. */
function draw(d) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  /* A ring, never a fill, and the colour is the whole sentence: green is
     lit, gold is under the work light, grey is not lit yet. Next was a
     broken ring on the first draw and read as a loading spinner, which says
     "working" about the one lane that is not, so it is a whole ring in the
     dim ink instead. The ring encodes no amount; an amount is whatever the
     digest's own words say. */
  const ring = (size, stroke, colour) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('width', size); s.setAttribute('height', size);
    s.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
    s.setAttribute('aria-hidden', 'true');
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', size / 2); c.setAttribute('cy', size / 2); c.setAttribute('r', (size - stroke) / 2);
    c.setAttribute('fill', 'none'); c.setAttribute('stroke', colour); c.setAttribute('stroke-width', stroke);
    s.appendChild(c);
    return s;
  };
  const look = {'Live now': '#68CBA4', 'Being built': '#C2A063', 'Next': '#94908A'};
  /* "Name: what it is" reads as a name and a line, so a short lead before
     the first colon and space is set in ink and the rest in mid, in a row or
     a paragraph alike. Hierarchy by weight and value, not by size. */
  const say = (box, text) => {
    const m = text.match(/^([^:]{1,48}):\s+(.+)$/);
    if (!m) { box.textContent = text; return box; }
    box.appendChild(el('span', 'lead', m[1] + ':'));
    box.appendChild(document.createTextNode(' ' + m[2]));
    return box;
  };

  const card = document.getElementById('card');
  const top = el('div', 'top');
  const id = el('div', 'id');
  const mark = el('div', 'mark');
  if (d.wordmark) {
    const t = document.createElement('template');
    t.innerHTML = d.wordmark;      // the repository's own drawing, not the digest
    mark.appendChild(t.content);
  } else {
    mark.appendChild(el('span', 'word', 'Atüned'));
  }
  id.appendChild(mark);
  id.appendChild(el('span', 'sep'));
  id.appendChild(el('span', 'title', 'What is running'));
  top.appendChild(id);
  if (!d.approved) {
    const right = el('div', 'right');
    right.appendChild(el('span', 'draft', 'Draft preview, not for posting'));
    top.appendChild(right);
  }
  card.appendChild(top);

  const cols = el('div', 'cols');
  for (const s of d.sections) {
    const colour = look[s.name];
    const col = el('section', 'col');
    const head = el('div', 'head');
    head.appendChild(ring(20, 2.5, colour));
    head.appendChild(el('span', 'name', s.name));
    col.appendChild(head);
    const rows = el('div', 'rows');
    for (const r of s.rows) {
      if (r.kind === 'para') { rows.appendChild(say(el('p', 'para'), r.text)); continue; }
      const row = el('div', 'row');
      /* 14 with a 2 stroke. The first draw's 10 with 1.5 showed at about
         4.5 pixels with a 0.68 stroke in the embed, which antialiases shut
         into a dot: a fill, where the house draws rings. */
      row.appendChild(ring(14, 2, colour));
      row.appendChild(say(el('div', 'txt'), r.text));
      rows.appendChild(row);
    }
    col.appendChild(rows);
    cols.appendChild(col);
  }
  card.appendChild(cols);

  /* Which build on the left and where on the right, so the footer carries
     something at both ends the way the header does. The address sat at the
     header's right end on the first draw with the footer's right end empty,
     and the card's weight ran corner to corner. */
  const foot = el('div', 'foot');
  foot.appendChild(el('span', '', d.footer));
  foot.appendChild(el('span', '', 'atuned.world'));
  card.appendChild(foot);
}

async function main() {
  const o = args(process.argv.slice(2));
  const digest = parse(o.in, o.allowDraft);
  if (o.footer != null && (/[\u2014\u2013]/.test(o.footer) || /[\r\n]/.test(o.footer))) {
    refuse('--footer carries a dash or a line break.');
  }
  const font = interFont();
  let chromium;
  try { ({chromium} = require('playwright')); } catch (e) { refuse('playwright is not installed where NODE_PATH points.'); }

  /* The one launch tests/chrome-path.js approves. The first cut called
     launch() bare, which that gate fails on every push to main. CHROME is
     unset in the card job, so this is the chromium playwright installed. */
  const browser = await chromium.launch({executablePath: process.env.CHROME || require('playwright').chromium.executablePath()});
  let png;
  try {
    const ctx = await browser.newContext({viewport: {width: WIDTH, height: 800}, deviceScaleFactor: 2});
    const pg = await ctx.newPage();
    const asked = [];
    await pg.route('**/*', r => { asked.push(r.request().url()); return r.abort(); });
    await pg.setContent(page(font), {waitUntil: 'load'});
    await pg.evaluate(draw, {
      sections: digest.sections,
      approved: digest.approved,
      footer: o.footer || '',
      wordmark: wordmark(),
    });
    await pg.evaluate(() => document.fonts.ready);
    if (font) {
      const ok = await pg.evaluate(() => document.fonts.check("500 15px 'Inter'"));
      if (!ok) process.stderr.write('whats-running-card: Inter did not load, drawn in the system sans.\n');
    }
    const box = await pg.locator('#card').boundingBox();
    if (!box) throw new Error('the card did not lay out.');
    if (box.height > MAX_HEIGHT) throw new Error('the card is ' + Math.round(box.height) + ' pixels tall and the limit is ' + MAX_HEIGHT + '. Shorten the digest.');
    /* Nothing may run wider than its lane: a scroll width past the client
       width anywhere means a word escaped its box. */
    const over = await pg.evaluate(() => [...document.querySelectorAll('#card *')]
      .filter(e => !(e instanceof SVGElement) && e.scrollWidth > e.clientWidth + 1).length);
    if (over) throw new Error(over + ' element(s) overflow their box.');
    if (asked.length) throw new Error('the page asked for ' + asked.length + ' address(es), first ' + asked[0] + '.');
    png = await pg.locator('#card').screenshot({type: 'png', animations: 'disabled'});
  } catch (e) {
    await browser.close();
    refuse(String(e && e.message || e).split('\n')[0]);
  }
  await browser.close();
  const tmp = o.out + '.part';
  try {
    fs.writeFileSync(tmp, png);
    fs.renameSync(tmp, o.out);
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (_) { /* nothing to clean */ }
    refuse('cannot write ' + o.out + ' (' + e.code + ').');
  }
  process.stdout.write('drew ' + o.out + ': ' + digest.sections.map(s => s.name + ' ' + s.rows.length).join(', ') + (digest.approved ? '' : ', draft preview') + '\n');
}

/* Run, it draws. Required, it hands tests/whats-running-card.js the page and
   the drawing, so the gate can read back what the page holds after hostile
   text went in, which a PNG cannot tell it. */
if (require.main === module) main().catch(e => refuse(String(e && e.message || e).split('\n')[0]));
else module.exports = {page, draw, WIDTH};
