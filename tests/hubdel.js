#!/usr/bin/env node
/* ============================================================
   DELETE BY VOICE, 24 December. The owner: "Yes, delete by voice."

        NODE_PATH=<playwright> node tests/hubdel.js
        ENGINE=old-engine.js ATUNED_FILE=old.html node tests/hubdel.js

   V1 an explicit ask is read, and only for a thing the app holds
   V2 a story with delete words in it starts nothing (over thirty lines)
   V3 account, profile and everything are refused, with where they live
   V4 one match is named with what goes; nothing is deleted before the yes
   V5 a clear yes deletes that one, through the Journal's own delete
   V6 silence, mm, okay, a late yes and a half heard yes delete nothing
   V7 a no ends it, and so does any other turn
   V8 two matches are asked about; none is said
   V9 a refused save says nothing changed, never deleted
   V10 put it back returns the record exactly
   V11 rituals, days and saved practices; saved says it can't be undone
   V12 no delete yet is said plainly; a worked example is never touched
   V13 nothing the model says can start one, and the model is never asked
   ============================================================ */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const { guardBrowser } = require('./net.js');
const { FULL_SIGHT, LCOL_SEED } = require('./seed.js');
const FILE = 'file://' + path.resolve(process.env.ATUNED_FILE || path.join(__dirname, '..', 'source.html')) + '?dev=1';
const { hubIntent } = require(path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js')));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n=== ' + t + ' ===');
const kindOf = t => { const r = hubIntent(t, {}); return r && r.intent === 'del' ? r.arg.kind || 'ask' : null; };

g('V1 · an explicit ask');
[['delete my story about my boss', 'story'], ['Can you delete the boss story?', 'story'], ["delete yesterday's story", 'story'], ['please delete my last story', 'story'],
 ['I want to delete my story about my dad', 'story'], ['erase the story from Tuesday', 'story'], ['remove that entry', 'story'], ['delete my journal entry about shame', 'story'],
 ['delete my story', 'story'], ['delete my breathing ritual', 'ritual'], ['remove box breath from my ritual', 'ritual'], ['take box breath off my ritual', 'ritual'],
 ["delete today's ritual", 'ritual'], ['remove box breath from saved', 'saved'], ['delete my saved box breath practice', 'saved'], ['delete my affirmation', 'cant'],
 ['delete my affirmation about calm', 'cant'], ['delete my last release', 'cant'], ['delete all my stories', 'many'], ['delete that', 'ask']]
 .forEach(([t, k]) => ok(kindOf(t) === k, '"' + t + '" is ' + k + ', got ' + kindOf(t)));

g('V2 · a story stays a story');
const STORIES = ['I wanted to delete him from my life', 'I deleted her number', 'I want to delete him from my life', 'I want to delete her number', 'delete him from my life',
 'he told me to delete the story', 'she said delete my number', 'I need to erase the past', 'I want to erase everything', 'I just want to delete everything and start over',
 'I want to delete the story in my head that I am not enough', 'I want to get rid of this story I keep telling myself', 'I need to let go of that story', 'delete the story of my life',
 'I want to delete the part of me that is angry', 'my mother deleted my entry from the family book', 'I had to remove myself from the room', 'remove the entry fee and we can go',
 'I want to delete this pattern', 'I want to remove the conversation from my memory', 'I want to delete my instagram story about him', 'delete her story', 'he erased our story',
 'I keep trying to delete the memory of that night', 'I was told to delete my account of what happened', 'I want to delete my facebook account', 'delete the photos of us', 'I should delete it',
 'I want to delete it', 'I want to delete that', 'I wish I could delete yesterday', 'remove the ritual of checking the door and I panic', 'I want to delete the story about us and move on with my life',
 'erase me from his story', 'my ritual is to delete every message he sends', 'I want to put it back the way it was', 'delete delete delete that is all I did last night', 'I want to remove stress from my life',
 'I trashed the story he wrote', 'I want to delete the story because it hurts', 'delete that text he said and I froze'];
STORIES.forEach(t => ok(hubIntent(t, {}) === null && hubIntent(t, { gone: true }) === null, 'starts nothing: "' + t + '"'));
ok(hubIntent('delete my story', { story: true }) === null, 'and while a story is being told, delete my story is story text');

g('V3 · the big ones, and the yes');
['delete my account', 'delete my profile', 'erase everything', 'delete everything', 'delete my record', 'I want to delete my account', 'delete all my data'].forEach(t => ok(kindOf(t) === 'place', '"' + t + '" is refused with a place, got ' + kindOf(t)));
const D = { deleting: true }, it = t => (hubIntent(t, D) || {}).intent;
['yes', 'yeah', 'yes please', 'yes delete it', 'yep'].forEach(t => ok(it(t) === 'confirm', '"' + t + '" is the yes'));
['okay', 'ok', 'sure', 'go', 'ready', 'mm', 'mmm', 'maybe', 'i guess', 'yes but not that one', 'delete it', 'yesterday', 'start'].forEach(t => ok(it(t) !== 'confirm' && hubIntent('yes', D) !== null, '"' + t + '" is not the yes'));
['no', 'no wait', 'stop', "don't", 'keep it', 'never mind', 'cancel'].forEach(t => ok(it(t) === 'decline', '"' + t + '" is a no'));
ok(hubIntent('put it back', {}) === null && (hubIntent('put it back', { gone: true }) || {}).intent === 'putback', 'put it back is read only while something is held');

const TA = fs.readFileSync(path.join(__dirname, 'talkack.js'), 'utf8');
const MIC = eval('(' + TA.slice(TA.indexOf('const MIC = () =>') + 12, TA.indexOf('\nasync function open')).replace(/;\s*$/, '') + ')');
const wav = eval(TA.slice(TA.indexOf('const wav = ') + 12, TA.indexOf('const CORS')).replace(/;\s*$/, ''));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
const A = 'I am terrified of my boss and I feel really ashamed, a tightness in my chest.';
const B = 'I am furious at my brother and so sad about my mother.';

async function open(browser) {
  const cx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const asks = [];
  await cx.route(/\.workers\.dev\//, r => {
    const u = r.request().url();
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/voice\/synthesize/.test(u)) return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'audio/wav' }, CORS), body: wav(0.4, 0.05) });
    if (/talk/.test(u) && r.request().method() === 'POST') asks.push(u.split('/').slice(3).join('/') + ' ' + String(r.request().postData()).slice(0, 160));
    return r.fulfill({ status: 404, headers: CORS, body: '{}' }); });
  await cx.addInitScript(MIC); await cx.addInitScript(LCOL_SEED); await cx.addInitScript(FULL_SIGHT);
  await cx.addInitScript(() => { window.SRC_VOICE_STANDIN = true; window.SRC_NOD_STANDIN = true; });
  const p = await cx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.message).slice(0, 200))); p.asks = asks; p.cx = cx;
  await p.goto(FILE); await p.waitForFunction(() => document.body.classList.contains('booted'), null, { timeout: 30000 }); await p.waitForTimeout(500);
  await p.evaluate(([a, b]) => {
    if (typeof OB !== 'undefined' && OB.open && typeof obClose === 'function') obClose();
    window.__said = []; window.__held = [];
    const sp = stSrcSpeak; stSrcSpeak = function (l, o) { if (o && o.kind === 'reading' && l) window.__said.push(String(l)); return window.__loud ? sp.apply(this, arguments) : true; };
    const lk = srcLineOk; srcLineOk = function (l) { const r = lk.apply(this, arguments); if (!r) window.__held.push(String(l)); return r; };
    [a, b].forEach(t => { ST_TEXT = t; ST_PARSED = parseStory(t); ST_OWN = CURP; stCommit(); });
    setTab(TAB.STORY); render(); }, [A, B]);
  return p; }
const state = p => p.evaluate(() => JSON.stringify({ c: CHARGES.map(k => +(S.charge[k] || 0).toFixed(6)), a: Object.keys(S.addr).sort().map(k => [k, +S.addr[k].toFixed(6)]), e: CURP.story.entries.map(e => e.text) }));
const texts = p => p.evaluate(() => CURP.story.entries.map(e => e.text));
/* typed and spoken turns meet at hubTry; the recogniser's own route is proved
   below. The beat is a person's. Only the
   recogniser's group plays sound: forty lines cut short one after another
   stopped headless Chromium's renderer on its own check now and then (SIGTRAP). */
const say = async (p, t) => { const r = await p.evaluate(x => { const n = __said.length, hit = hubTry(x); return { hit, line: __said.slice(n).join(' ') }; }, t); await p.waitForTimeout(350); return r; };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || chromium.executablePath(), args: ['--autoplay-policy=no-user-gesture-required'] });
  guardBrowser(browser);
  const p = await open(browser);
  const full = await state(p);
  ok((await texts(p)).length === 2, 'two stories are saved');

  g('V4 V5 V10 · named, asked, deleted, put back');
  let r = await say(p, 'delete my story about my boss');
  ok(r.hit && /^That's your story from today, about .+\. Your words go, and the charge it added comes off\. You can put it back\. Delete it\?$/.test(r.line), 'names it and what goes: ' + r.line);
  ok(!/terrified|tightness/i.test(r.line), 'the person\'s own words are never spoken');
  /* "No text on CQ's screen" (25 December, DECISIONS.md): the question holds the words for the card, and on
     CQ's own screen no card is drawn */
  ok(await p.evaluate(() => { const c = document.getElementById('hubcard'); return !!HUB.armed && /terrified of my boss/.test(HUB.armed.heard) && cqBare() && (!c || (c.hidden && !c.textContent)); }), 'they are held for the yes card, and none are written on CQ\'s screen');
  ok(await state(p) === full, 'nothing is deleted before the yes');
  r = await say(p, 'yes');
  ok(r.line === 'Deleted. To get it back, say undo.' && JSON.stringify(await texts(p)) === JSON.stringify([B]), 'the yes deletes that one: ' + r.line);
  ok(await p.evaluate(() => (STORE.get(PKEY) || '').indexOf('terrified of my boss') < 0), 'and it is off the stored copy');
  r = await say(p, 'put it back');
  ok(r.line === "It's back." && await state(p) === full, 'put it back returns the record exactly: ' + r.line);
  ok((await say(p, 'put it back')).hit === false, 'with nothing held, put it back is ordinary speech');

  g('V6 V7 · what is not a yes');
  for (const w of ['okay', 'mm', 'sure', 'delete it']) {
    await say(p, 'delete my story about my boss'); r = await say(p, w); const r2 = await say(p, w);
    ok(await state(p) === full && r.line === 'Nothing is deleted yet. Is that a yes or a no?' && r2.line === "I didn't hear a clear yes. Nothing was deleted.", '"' + w + '" deletes nothing: ' + r.line + ' / ' + r2.line);
    await say(p, 'yes'); ok(await state(p) === full, 'and a yes after the question closed deletes nothing'); }
  await say(p, 'delete my story about my boss'); r = await say(p, 'no');
  ok(r.line === 'Okay. Nothing was deleted.' && await state(p) === full, 'a no ends it: ' + r.line);
  await p.waitForTimeout(3100);
  await say(p, 'delete my story about my boss'); await say(p, 'how is my avatar'); await say(p, 'yes');
  ok(await state(p) === full, 'any other turn closes the question');
  await say(p, 'delete my story about my boss'); await p.evaluate(() => { HUB.armed.at -= HUB_ARM_MS + 1000; }); r = await say(p, 'yes');
  ok(await state(p) === full && r.line === 'That question has closed. Nothing was deleted.', 'a stale yes deletes nothing: ' + r.line);
  await say(p, 'delete my story about my boss'); r = await p.evaluate(() => { SRC_MIC_CONF = 0.4; const n = __said.length; hubTry('yes'); SRC_MIC_CONF = null; return __said.slice(n).join(' '); });
  ok(await state(p) === full && /yes or a no/.test(r), 'a half heard yes is asked again: ' + r);
  await say(p, 'no');

  g('V6 · the recogniser itself');
  await p.evaluate(() => { window.__loud = true; stMic(); });
  const live = () => p.waitForFunction(() => __mic.live() && !SRC_VOICE.el && !ST_HUSH && !SRC_VOICE.tail, null, { timeout: 20000 }).catch(() => {});
  await p.waitForFunction(() => ST_HUSH, null, { timeout: 15000 }).catch(() => {}); await live();
  await p.evaluate(() => __mic.say('delete my story about my boss')); await p.waitForTimeout(500);
  ok(await p.evaluate(() => !!HUB.armed && HUB.armed.kind === 'del'), 'a spoken ask reaches the question'); await live();
  await p.evaluate(() => __mic.interim('yes')); await p.waitForTimeout(await p.evaluate(() => ST_EARLY_MS + 400));
  ok(await state(p) === full, 'a yes the browser has not settled on deletes nothing');
  await p.evaluate(() => __mic.final('yes')); await p.waitForTimeout(500);
  ok((await texts(p)).length === 1, 'the settled yes does'); await live();
  await p.evaluate(() => __mic.say('put it back')); await p.waitForTimeout(500);
  ok(await state(p) === full, 'and put it back works by voice');
  await p.evaluate(() => { stMic(); HUB.done = null; window.__loud = false; });

  g('V8 · two, or none');
  r = await say(p, 'delete my story');
  ok(/^I found two\. One is from today, about .+ Two is from today, about .+ Which one\?$/.test(r.line) && await state(p) === full, 'two are named and asked about: ' + r.line);
  ok(await p.evaluate(() => { const c = document.getElementById('hubcard'); return !c || c.hidden; }), 'no yes card for a which');
  r = await say(p, 'yes'); ok(/can't tell which one/.test(r.line) && await state(p) === full, 'a yes picks nothing: ' + r.line);
  await say(p, 'delete my story'); r = await say(p, 'the boss one');
  ok(/Delete it\?$/.test(r.line) && await p.evaluate(() => /boss/.test(HUB.armed.o.text)), 'its words pick it, and it still asks: ' + r.line); await say(p, 'no');
  await say(p, 'delete my story'); await say(p, 'the second one');
  ok(await p.evaluate(() => HUB.armed && HUB.armed.kind === 'del' && /boss/.test(HUB.armed.o.text)), 'the second one is the second one named, the older'); await say(p, 'no');
  r = await say(p, 'delete my story about Peru'); ok(r.line === "I can't find that story. Nothing was deleted.", 'none is said: ' + r.line);
  r = await say(p, 'delete my last story'); ok(await p.evaluate(() => /brother/.test(HUB.armed.o.text)), 'my last story is the newest'); await say(p, 'no');

  g('V9 · a refused save');
  await p.evaluate(() => { window.__set = STORE.set; }); await say(p, 'delete my story about my boss');
  await p.evaluate(() => { STORE.set = () => { throw new Error('QuotaExceededError'); }; }); r = await say(p, 'yes');
  ok(r.line === "That didn't save. Nothing changed." && await state(p) === full, 'says nothing changed: ' + r.line);
  await p.evaluate(() => { STORE.set = window.__set; HUB.done = null; });
  await p.evaluate(() => { CURP.story.entries[0].moved = undefined; delete CURP.story.entries[0].moved; });
  r = await say(p, 'delete my story about my boss'); ok(/Its charge stays/.test(r.line), 'an old story says its charge stays: ' + r.line); await say(p, 'no');

  g('V11 · rituals, days, saved');
  const nm = await p.evaluate(() => { const k = PRACTICE[0].k, k2 = PRACTICE[1].k; ritStartPlan({ steps: [k], days: 7, band: '', track: PRACTICE[0].track, tags: [] }, 'x');
    ritMoreWrite(m => { m.save.push({ k: k2, rel: null, b: '', why: '', t: new Date().toISOString() }); }, null); setTab(TAB.STORY); render(); return [PRACTICE[0].nm, PRACTICE[1].nm]; });
  const plans = () => p.evaluate(() => JSON.stringify(ritPlans())), pl0 = await plans();
  r = await say(p, 'delete my ' + nm[0] + ' ritual'); ok(r.line.indexOf(nm[0]) > 0 && /days you did stay.+Delete it\?$/.test(r.line) && await plans() === pl0, 'a ritual is named: ' + r.line);
  await p.evaluate(() => { STORE.set = () => { throw new Error('QuotaExceededError'); }; }); r = await say(p, 'yes'); await p.evaluate(() => { STORE.set = window.__set; HUB.done = null; });
  ok(r.line === "That didn't save. Nothing changed." && await plans() === pl0 && await p.evaluate(() => !RIT.gone), 'a refused save keeps it and holds no put back: ' + r.line);
  await say(p, 'remove ' + nm[0] + ' from my ritual'); r = await say(p, 'yes'); ok(/^Deleted\./.test(r.line) && await p.evaluate(() => ritPlans().length) === 0, 'and the yes takes it off: ' + r.line);
  r = await say(p, 'put my ritual back'); ok(r.line === "It's back." && await plans() === pl0, 'and back');
  ok(await p.evaluate(() => !srcEcho('put it back', 'Deleted. To get it back, say undo.')), 'the offer does not make its own answer an echo');
  await p.evaluate(() => { ritWrite(() => { CURP.rituals = [ritEntryOf({ t: new Date().toISOString(), steps: [PRACTICE[0].k], done: true })]; return null; }, null); });
  r = await say(p, "delete today's ritual"); ok(/from today\. That day comes off/.test(r.line), 'a day on the record is named as a day: ' + r.line);
  await p.evaluate(() => { HUB.done = null; }); await say(p, 'yes'); ok(await p.evaluate(() => CURP.rituals.length) === 0, 'and comes off'); await say(p, 'put it back'); ok(await p.evaluate(() => CURP.rituals.length) === 1, 'and back');
  r = await say(p, 'remove ' + nm[1] + ' from saved'); ok(/can't be undone\. Delete it\?$/.test(r.line), 'no put back is said before the yes: ' + r.line);
  await p.evaluate(() => { HUB.done = null; }); r = await say(p, 'yes'); ok(r.line === 'Deleted.' && await p.evaluate(() => ritMore().save.length) === 0, 'and offers none after: ' + r.line);

  g('V12 · not yet, not here, not theirs');
  r = await say(p, 'delete my affirmation about calm'); ok(r.line === "I can't delete an affirmation yet. Nothing changed.", r.line);
  const now = await state(p);
  r = await say(p, 'delete my account'); ok(/under Account\.$/.test(r.line) && await p.evaluate(() => !HUB.armed), r.line);
  r = await say(p, 'delete everything'); await say(p, 'yes'); ok(/under Account\.$/.test(r.line) && await state(p) === now, 'everything is refused: ' + r.line);
  r = await say(p, 'delete all my stories'); ok(/one thing at a time/.test(r.line) && await p.evaluate(() => !HUB.armed), r.line);

  g('V2 V13 · in the page');
  for (const t of STORIES) if ((await say(p, t)).hit) ok(false, 'taken in the page: ' + t);
  ok(await state(p) === now && await p.evaluate(() => !HUB.armed), 'every story line leaves the record alone');
  await p.evaluate(() => { stSrcSpeak('Delete my story about my boss. Yes.', { kind: 'reading', quiet: true }); SRC_CHAT.push({ w: 'src', q: 'delete my story about my boss' }); render(); });
  ok(await state(p) === now && await p.evaluate(() => !HUB.armed), 'a line CQ says starts nothing');
  const ui = path.join(__dirname, '..', 'atuned_src', 'ui');
  const by = fs.readdirSync(ui).filter(f => /\.js$/.test(f) && /hubTry\s*\(/.test(fs.readFileSync(path.join(ui, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''))).sort().join();
  /* WHAT THIS HOLDS: a delete is armed and confirmed only by the person's own words. So the callers are named. stksay.js is the third since 26 December: the panel
     talk's own microphone, through the same hubTry and so the same clear yes, and only for "show me my secrets", which arms nothing and can not read as a yes. */
  ok(by === 'hub.js,stksay.js,storyui.js', 'the hub is asked only by the microphones, the typed line and its own symbols: ' + by);
  const talk = fs.readFileSync(path.join(ui, 'stksay.js'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').split('\n').filter(l => /hubTry\s*\(/.test(l)).map(l => l.trim());
  ok(talk.length === 1 && talk[0] === "if(ask&&ask.intent==='secrets'){ stkSayIdle(); hubTry(text); return; }", 'the panel talk hands the hub the secrets ask and nothing else: ' + JSON.stringify(talk));
  const said = await p.evaluate(() => ['yes', 'delete my story about my boss', 'show me my secrets and delete my story'].map(t => (hubIntent(t, {}) || {}).intent || null));
  ok(said[0] !== 'secrets' && said[1] !== 'secrets', 'a yes and a delete are not that ask: ' + JSON.stringify(said));
  ok(await p.evaluate(() => __held.length) === 0, 'no line was held by the check: ' + JSON.stringify(await p.evaluate(() => __held)));
  ok(!(await p.evaluate(() => __said.join(' '))).match(/doctor|crisis/i), 'no line names a doctor or the door');
  await p.evaluate(() => { const i = PEOPLE.findIndex(q => q.nm === 'Sofia'); loadP(i); render(); setTab(TAB.STORY); render(); });
  r = await say(p, 'delete my story'); ok(/worked example, not your record/.test(r.line) && await p.evaluate(() => !HUB.armed || HUB.armed.kind === 'toyou'), 'a worked example is refused, and only the switch is offered: ' + r.line);
  ok(p.asks.length === 0 && p.errs.length === 0, 'no model asked, no page error: ' + JSON.stringify([p.asks, p.errs]));

  await browser.close();
  console.log('\n' + (n - fails.length) + ' passed, ' + fails.length + ' failed');
  if (fails.length) { fails.forEach(f => console.log('  FAIL  ' + f)); process.exit(1); }
})().catch(e => { console.error(e); console.log('\n' + (n - fails.length) + ' passed, ' + (fails.length + 1) + ' failed'); process.exit(1); });
