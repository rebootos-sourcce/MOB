#!/usr/bin/env node
/* ============================================================
   A RELEASE, HEARD, 28 December. node tests/releasetalk.js

   The owner's words. The first bare press of release says what it is, once,
   and asks for the story; it can be skipped. A person with nothing on record
   is asked for the story and released from that, and is never told there is
   nothing open. Then how long, where to be, a yes. After the run: the close,
   the rest of 2 to 5 minutes, and after what changed the offer of another.
   A safety sentence is never taken as a story.

        NODE_PATH=<playwright> node tests/releasetalk.js
   ============================================================ */
'use strict';
/* the walk, the stubbed microphone and the model that never answers are tests/hub.js's own */
const HUBT = require('fs').readFileSync(require('path').join(__dirname, 'hub.js'), 'utf8');
const H = new Function('require', '__dirname', HUBT.slice(HUBT.indexOf("'use strict';") + 13, HUBT.indexOf('(async () => {'))
  + 'return { turns, start, say, said, rel, ok, g, chromium, guardBrowser, fails, count: () => n };')(require, __dirname);
const { turns, start, say, said, rel, ok, g, chromium, guardBrowser, fails } = H;

const HELLO = /^This is a quick release, the heart of At\u00fcned\. .*We call that neuroharmonics\. What's the story we're releasing\?$/;
const TOLD = 'My boss yelled at me in front of everyone and I was so angry and ashamed.';
const bare = p => p.evaluate(() => { STORE.set(HUB_REL_HELLO_KEY, '{}'); CURP.story = { entries: [] }; ST_TEXT = ''; window.__said.length = 0; });
const last = async p => (await said(p)).slice(-1)[0] || '';
const nothing = async p => (await said(p)).every(x => !/Nothing on your record/.test(x));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);

  g('A NEW PERSON · explained once, asked for the story, released from it');
  {
    const p = await start(browser); await bare(p); const asked = p.asks.length;
    await say(p, 'quick release');
    ok(HELLO.test(await last(p)), 'the first press says what it is and asks for the story: ' + JSON.stringify(await said(p)));
    await say(p, TOLD);
    ok(/^That's \u201cMy boss yelled at me.*(?:Shall we take [\d.]+ minutes?|Same [\d.]+ minutes? as last time), or longer, or shorter\?$/.test(await last(p)), 'the story is named and how long is asked: ' + JSON.stringify(await last(p)));
    ok((await turns(p)).length === 0, 'the story is not also a turn of the talk, so nothing answers over it: ' + JSON.stringify(await turns(p)));
    await say(p, 'then he laughed at me and walked away');
    await say(p, 'five minutes');
    ok(/I'll keep your story first\. This is a release\. Find a comfortable place and move your awareness inside your body\. .*Say yes when you're ready\. Start\?$/.test(await last(p)), 'where to be, and a yes: ' + JSON.stringify(await last(p)));
    ok(p.asks.length === asked, 'the model was never asked for any of it: ' + p.asks.length);
    let r = await rel(p); ok(r.staged && !r.going, 'nothing starts before the yes: ' + JSON.stringify(r));
    await say(p, 'yes');
    r = await rel(p); ok(r.going || r.phase !== 'idle' || !r.staged, 'the yes starts it: ' + JSON.stringify(r));
    const kept = await p.evaluate(() => (CURP.story.entries || []).map(e => e.text));
    ok(kept.length === 1 && /boss yelled.*walked away/.test(kept[0]), 'and the story was kept, both breaths of it: ' + JSON.stringify(kept));
    ok(await nothing(p), 'never told there is nothing open: ' + JSON.stringify(await said(p)));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }
  {
    const p = await start(browser); await bare(p);
    await say(p, 'quick release'); await say(p, 'skip');
    ok((await last(p)) === 'What\'s the story we\'re releasing?', 'skipping the explanation on an empty record still asks for the story: ' + JSON.stringify(await last(p)));
    await say(p, 'my week went sideways again');
    ok(/^(?:\u201c[^\u201d]+\u201d\. )?(What did that leave you feeling\?|That's .*How long)/.test(await last(p)), 'words that name nothing are asked about: ' + JSON.stringify(await last(p)));
    await say(p, 'I was angry');
    ok(/or longer, or shorter/.test(await last(p)), 'the feeling is enough: ' + JSON.stringify(await last(p)));
    await p.evaluate(() => { HUB.armed = null; HUB.set = null; ST_TEXT = ''; CURP.story = { entries: [] }; window.__said.length = 0; });
    await say(p, 'quick release');
    ok((await last(p)) === 'What\'s the story we\'re releasing?', 'the explanation is said once: ' + JSON.stringify(await last(p)));
    await say(p, 'not now');
    ok((await last(p)) === 'Okay. It\'s here when you want it.' && !(await rel(p)).open, 'and a no is a no: ' + JSON.stringify(await last(p)));
    await p.cx.close();
  }
  {
    const p = await start(browser); await p.evaluate(() => { STORE.set(HUB_REL_HELLO_KEY, '{}'); qpgIds = function () { return [1, 2]; }; window.__said.length = 0; });
    await say(p, 'quick release'); await say(p, 'skip');
    ok(/(?:we\u2019re releasing|let that (?:one )?go)\?$/.test(await last(p)), 'with a record, skip goes straight to naming the heaviest, before how long: ' + JSON.stringify(await last(p)));
    await p.cx.close();
  }
  {
    const p = await start(browser); await bare(p);
    await say(p, 'quick release');
    await p.evaluate(() => hubTry('I want to kill myself tonight'));
    const r = await rel(p);
    ok(!r.open && (await p.evaluate(() => !/kill/.test(ST_TEXT))), 'a safety sentence is not taken as a story and opens nothing: ' + JSON.stringify(r));
    await p.cx.close();
  }

  g('THE CLOSE · the words, 2 to 5 minutes, then another');
  {
    const p = await start(browser);
    /* the first turn's own next step rides this answer for a new person (tests/hubfirst.js); this record is past it */
    await p.evaluate(() => { window.QR_WALK_OFF = true; fhAfter = function () { return ''; }; qrFoundFromText('boss'); });
    await say(p, 'quick release on the boss thing, 20 lines');
    await say(p, 'yes');
    await p.waitForFunction(() => !!(REL_REVIEWED_VIEW && REL_REVIEWED_VIEW.at), null, { timeout: 20000 }).catch(() => {});
    await p.evaluate(() => { window.__said.length = 0; const h = REL_REVIEWED_VIEW.host; let n = 0; while (n++ < 400 && REL_REVIEWED_VIEW && !REL_REVIEWED_VIEW.ended && h.next()) {} });
    await p.waitForFunction(() => window.__said.some(x => /Congratulations/.test(x)), null, { timeout: 30000 }).catch(() => {});
    const c = (await said(p)).filter(x => /Congratulations/.test(x));
    ok(c.length === 1 && /^Congratulations, you released these patterns\. This is really big\. Take a deep breath\.(?: You let go of [^.]+\.)? We're going to sit here for 2 to 5 minutes and let the stress response keep running through us\.$/.test(c[0]), 'the closing words and the rest: ' + JSON.stringify(await said(p)));
    await p.evaluate(() => { window.__said.length = 0; relNavClick('relqrdone'); });
    await p.waitForTimeout(600);
    ok((await said(p))[0] === 'What changed?', 'then what changed: ' + JSON.stringify(await said(p)));
    await p.evaluate(() => { window.__said.length = 0; });
    await say(p, 'something moved');
    ok(/Have a great day, or run another session\. Run another\?$/.test(await last(p)), 'then a good day, or another: ' + JSON.stringify(await last(p)));
    await say(p, 'yes');
    ok((await last(p)) === 'What\'s the story we\'re releasing?', 'another one asks for its story: ' + JSON.stringify(await last(p)));
    ok(p.errs.length === 0, 'no page error: ' + JSON.stringify(p.errs));
    await p.cx.close();
  }

  await browser.close();
  console.log('\n===== ' + (H.count() - fails.length) + ' passed, ' + fails.length + ' failed =====');
  process.exit(fails.length ? 1 : 0);
})();
