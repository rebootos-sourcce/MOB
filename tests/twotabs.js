#!/usr/bin/env node
/* ============================================================
   ONE RECORD, TWO TABS. 24 December, headless and fast.
   node tests/twotabs.js                 against engine.js
   ENGINE=path node tests/twotabs.js     against another build, which is how
                                         this gate is checked against a known
                                         bad copy (trunk at 63fa29203: the
                                         story, the ritual, the days, the
                                         challenge and the points all fail)

   The defect: a save in one tab wrote its whole list over the other tab's, so
   what the other had kept was gone and both had said saved. Each tab here is
   its own copy of the engine over one shared store, booted as ui/ui.js does.
   The join is engine/join.js. No count is typed here: read it off the run.
   ============================================================ */
const fs = require('fs'), vm = require('vm'), path = require('path');
const FILE = path.resolve(process.env.ENGINE || path.join(__dirname, '..', 'engine.js'));
const SRC = new vm.Script(fs.readFileSync(FILE, 'utf8'), { filename: FILE });
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); console.log((c ? '  ok    ' : '  FAIL  ') + m); };
const g = t => console.log('\n' + t);
const KEY = 'source.profiles', CH = 'ch:st:TU';
let mem = {}, stuck = null;
const tab = () => {
  const c = vm.createContext({ console, module: { exports: {} }, require }); SRC.runInContext(c);
  c.st = { g: k => k in mem ? mem[k] : null, s: (k, v) => { if (stuck) { stuck(k, v); return; } mem[k] = v; }, r: k => { delete mem[k]; } };
  c.run = s => vm.runInContext(s, c); c.run('bindStore(st.g,st.s,st.r)'); return c; };
const boot = c => c.run('PROFILES=pStore();CURP=PROFILES[0];loadProfile(CURP);');
const disk = i => JSON.parse(mem[KEY])[i || 0];
const T = m => new Date(Date.parse('2026-12-20T08:00:00Z') + m * 60000).toISOString();
/* two tabs on one saved record, with whatever was there before both opened */
const pair = before => { mem = {}; const A = tab(); A.run('pNew("t");' + (before || '') + 'pSave();'); boot(A); const B = tab(); boot(B); return [A, B]; };
const loads = c => { const r = tab(); r.run('PROFILES=pStore()'); return r.run('PROFILES.length') === JSON.parse(mem[KEY]).length && r.run('storeRefused().length') === 0; };

const WORK = `CURP.achieve=achEnrol(CURP,'${CH}','enrol').achieve;var d=pracDay(Date.now()),L=[];for(var i=0;i<21;i++)L=chalToggle(L,'${CH}',d-i);
 CURP.practice.chal=L;CURP.story.entries.push({t:'${T(1)}',text:'My boss yelled at me'});
 CURP.rituals.push({t:'${T(2)}',min:10,steps:[PRACTICE[0].k],done:true});CURP.meter.unique.push(W[0].i+':Llimit:0');OK=pSave();`;
const whole = (who, stories) => { const p = disk();
  ok(p.story.entries.length === stories, who + ': the story is on the disk');
  ok(p.rituals.length === 1 && p.rituals[0].done === true, who + ': the ritual day is on the disk');
  ok((((p.practice.chal || []).find(r => r.id === CH) || {}).did || []).length === 21, who + ': all twenty one challenge days are on the disk');
  ok(!!p.achieve && (p.achieve.enrol || []).some(e => e.id === CH && e.st === 'on'), who + ': the challenge taken on is on the disk');
  ok(!!p.progress && p.progress.credits.length >= 3, who + ': the points are on the disk');
  ok(p.achieve && p.achieve.marks.some(m => m.k === 'mark:told'), who + ': the receipts are on the disk');
  ok(p.meter.unique.length === 1, who + ': and the released line, which was always kept'); };

g('THE REPRODUCTION, both ways round');
{
  let [A, B] = pair(); A.run(WORK); const pts = disk().progress.credits.length;
  B.run('CURP.name="renamed in B";OK=pSave();');
  ok(A.OK === true && B.OK === true, 'both tabs said saved');
  whole('a rename in the second tab', 1); ok(disk().name === 'renamed in B', 'and the rename landed too');
  ok(((disk().progress || {}).credits || []).length === pts, 'no point was paid twice');
  A.run('OK=pSave();'); whole('and the first tab saves again', 1); ok(disk().name === 'renamed in B', 'the first tab saving again keeps the rename');
  [A, B] = pair(); A.run(`CURP.story.entries.push({t:'${T(0)}',text:'from A'});OK=pSave();`); B.run(WORK);
  whole('the second tab does the work', 2); ok(disk().story.entries.map(e => e.text).join('|') === 'from A|My boss yelled at me', 'stories from both, oldest first');
  ok(loads(), 'and the boundary reads the joined record back');
}
g('ONE CHALLENGE AND ONE RITUAL LIST, moved in both');
{
  const day = 'var d=pracDay(Date.now());';
  let [A, B] = pair(day + `CURP.practice.chal=chalToggle(chalToggle([],'${CH}',d-1),'${CH}',d-2);`);
  A.run(day + `CURP.practice.chal=chalToggle(CURP.practice.chal,'${CH}',d);pSave();`);
  B.run(day + `CURP.practice.chal=chalToggle(CURP.practice.chal,'${CH}',d-1);pSave();`);
  const d = A.run('d'); let did = ((disk().practice.chal || [])[0] || { did: [] }).did;
  ok(did.join() === [d - 2, d].join(), 'a day marked in one and a day taken off in the other both hold: ' + did.map(x => x - d).join());
  A.run(day + `CURP.practice.chal=chalToggle(chalToggle(CURP.practice.chal,'${CH}',d-5),'${CH}',d-2);pSave();`);
  did = ((disk().practice.chal || [])[0] || { did: [] }).did;
  ok(did.indexOf(d - 1) < 0 && did.indexOf(d - 2) < 0 && did.indexOf(d - 5) >= 0, 'a day taken off stays off through the next save from either tab');
  [A, B] = pair(day + `CURP.practice.chal=chalToggle([],'${CH}',d);`);
  A.run(day + `CURP.practice.chal=chalToggle(CURP.practice.chal,'${CH}',d-3);pSave();`);
  B.run(day + `CURP.practice.chal=chalToggle(CURP.practice.chal,'${CH}',d);pSave();`);
  ok((disk().practice.chal || []).length === 1 && disk().practice.chal[0].did.join() === String(A.run('d') - 3), 'taking off the only day a tab held does not take the other tab\'s day');
  [A, B] = pair(`CURP.rituals.push({t:'${T(0)}',min:5,steps:[PRACTICE[0].k],done:false},{t:'${T(1)}',min:5,steps:[PRACTICE[1].k],done:false});`);
  A.run('CURP.rituals[0].done=true;pSave();'); B.run('CURP.rituals[1].done=true;pSave();');
  ok(disk().rituals.length === 2 && disk().rituals.every(r => r.done === true), 'two ritual days marked in two tabs are both done, and still two');
  A.run('CURP.rituals.splice(CURP.rituals.findIndex(function(r){return r.steps[0]===PRACTICE[0].k}),1);pSave();'); B.run('CURP.name="x";pSave();');
  ok(disk().rituals.length === 1 && disk().rituals[0].steps[0] === B.run('PRACTICE[1].k'), 'a ritual deleted in one tab is not brought back by the other');
}
g('ONE STORY, changed in both, and the weight it put on the body');
{
  const nm = 'var ax=CHILD[0].nm,ay=CHILD[1].nm;';
  let [A, B] = pair(nm + `S.charge[ax]=2;S.charge[ay]=2;CURP.story.entries.push({t:'${T(0)}',text:'old'});`);
  A.run(nm + `CURP.story.entries.push({t:'${T(1)}',text:'a',moved:{c:{[ax]:1}}});S.charge[ax]+=1;pSave();`);
  B.run(nm + `CURP.story.entries.push({t:'${T(2)}',text:'b',moved:{c:{[ax]:3}}});S.charge[ax]+=3;S.charge[ay]-=1;pSave();`);
  const ax = A.run('ax'), ay = A.run('ay');
  ok(disk().axes[ax].held === 6 && disk().axes[ay].held === 1, 'two stories on one axis both weigh on it: ' + disk().axes[ax].held + ' and ' + disk().axes[ay].held);
  ok(B.run('S.charge[ax]') === 6, 'and the tab that saved is showing the joined number');
  [A, B] = pair(`CURP.story.entries.push({t:'${T(0)}',text:'old',asked:[],placed:[]});`);
  A.run("CURP.story.entries[0].asked.push({k:'where',seat:'3b',a:'chest'});pSave();");
  B.run("CURP.story.entries[0].reread={v:1};B0=CURP.story.entries[0];pSave();");
  ok(disk().story.entries.length === 1 && (disk().story.entries[0].asked || []).length === 1, 'an answer added to a story in one tab and a note in the other are one story');
  ok(B.run('CURP.story.entries[0]===B0'), 'the story the page is holding is still the same object after the join');
  [A, B] = pair(`CURP.story.entries.push({t:'${T(0)}',text:'gone'},{t:'${T(1)}',text:'kept'});`);
  A.run('CURP.story.entries.shift();pSave();'); B.run('CURP.name="y";pSave();');
  ok(disk().story.entries.map(e => e.text).join() === 'kept', 'a story deleted in one tab stays deleted');
  [A, B] = pair();
  A.run(`CURP.story.entries.push({t:'${T(3)}',text:'one'});pSave();`); B.run(`CURP.story.entries.push({t:'${T(3)}',text:'two'});pSave();`);
  ok(disk().story.entries.length === 2, 'two stories kept at one moment are two stories');
}
g('THE LATER CHANGE WINS A ROW BOTH CHANGED');
{
  let [A, B] = pair(`CURP.achieve=achEnrol(CURP,'${CH}','enrol').achieve;`);
  A.run(`CURP.achieve=achEnrol(CURP,'${CH}','pause').achieve;pSave();`);
  B.run('CURP.name="z";pSave();');
  ok(((disk().achieve || {}).enrol || [{}])[0].st === 'paused', 'a challenge paused in one tab stays paused when the other saves: ' + ((disk().achieve || {}).enrol || [{}])[0].st);
  B.run(`CURP.achieve=achEnrol(CURP,'${CH}','resume').achieve;pSave();`); A.run('CURP.name="zz";pSave();');
  ok(((disk().achieve || {}).enrol || [{}])[0].st === 'on', 'and taken up again in the second, it is on');
  const law = A.run('SINAMES[0]'), law2 = A.run('SINAMES[1]');
  [A, B] = pair();
  A.run(`S.law[${JSON.stringify(law)}]=3;pSave();`); B.run(`S.law[${JSON.stringify(law2)}]=8;pSave();`);
  ok(disk().laws[law] === 3 && disk().laws[law2] === 8, 'two laws moved in two tabs both hold');
}
g('PROFILES, made and deleted in the other tab');
{
  let [A, B] = pair('pNew("second");CURP=PROFILES[0];loadProfile(CURP);');
  A.run('var q=blankProfile("third");PROFILES.push(q);pPersist();'); B.run('CURP.name="first";OK=pSave();');
  ok(JSON.parse(mem[KEY]).map(p => p.name).join() === 'first,second,third', 'a profile made in one tab is kept by the other: ' + JSON.parse(mem[KEY]).map(p => p.name).join());
  A.run('PROFILES=PROFILES.filter(function(p){return p.name!=="second"});pPersist();'); B.run('CURP.name="first again";pSave();');
  ok(JSON.parse(mem[KEY]).map(p => p.name).join() === 'first again,third', 'a profile deleted in one tab is not written back by the other: ' + JSON.parse(mem[KEY]).map(p => p.name).join());
}
g('A SAVE THAT CANNOT LAND OR CANNOT BE JOINED SAYS SO, and loses nothing');
{
  let [A, B] = pair(); A.run(WORK); const was = mem[KEY];
  stuck = () => { const e = new Error('full'); e.name = 'QuotaExceededError'; throw e; };
  B.run(`CURP.story.entries.push({t:'${T(9)}',text:'from B'});OK=pSave();`); stuck = null;
  ok(B.OK === false && B.run('saveState().ok') === false, 'a full disk under a join is not called saved');
  ok(mem[KEY] === was, 'the other tab\'s work is still what the disk holds');
  ok(B.run('CURP.story.entries.map(function(e){return e.text}).join()') === 'from B', 'and memory is what it was before the try');
  B.run('OK=pSave();'); ok(B.OK === true, 'the next save lands'); whole('after a failed try', 2);
  [A, B] = pair(); const l = JSON.parse(mem[KEY]); l[0].rituals = 'what is this'; mem[KEY] = JSON.stringify(l); const odd = mem[KEY];
  B.run('CURP.name="over it";OK=pSave();');
  ok(B.OK === false && B.run('saveState().err') === 'OtherTab', 'a copy this build cannot read is refused by name: ' + B.run('JSON.stringify(saveState())'));
  ok(mem[KEY] === odd, 'and is not written over');
}
g('ANOTHER TAB\'S WRITE, TAKEN IN WITHOUT WRITING');
{
  const [A, B] = pair(); A.run(WORK); const was = mem[KEY];
  const has = B.run('typeof storePull==="function"');
  ok(has && B.run('storePull().moved') === true && B.run('CURP.story.entries.length') === 1, 'the story from the other tab is in memory');
  ok(mem[KEY] === was, 'and nothing was written to put it there');
  ok(has && B.run('storePull().moved') === false, 'asked again, nothing has moved');
  B.run('CURP.story.entries=[];pSave();'); ok(disk().story.entries.length === 0, 'a story seen here and then deleted here is deleted');
}
g('A SAVE THAT READ THE STORE A MOMENT TOO EARLY, made whole when word arrives');
{
  const ax = 'var ax=CHILD[0].nm;';
  const [A, B] = pair(ax + 'S.charge[ax]=2;'), old = mem[KEY];
  B.run(ax + `CURP.updated=null;S.charge[ax]+=3;CURP.story.entries.push({t:'${T(1)}',text:'from B'});pSave();`);
  const wrote = mem[KEY];
  /* A is another process: what it reads has not caught up */
  mem[KEY] = old; A.run(ax + `S.charge[ax]+=1;CURP.story.entries.push({t:'${T(2)}',text:'from A'});OK=pSave();`);
  ok(disk().story.entries.length === 1, 'the fixture is the defect: B is not on the disk');
  A.w = wrote; A.o = old; const h = A.run('storePull.length===2&&storePull(w,o)');
  ok(!!h && h.moved && disk().story.entries.map(e => e.text).join() === 'from B,from A', 'word of the other write puts both on the disk: ' + disk().story.entries.map(e => e.text).join());
  ok(disk().axes[A.run('ax')].held === 6, 'with the weight of both: ' + disk().axes[A.run('ax')].held);
  A.run('storePull(w,o)'); ok(disk().axes[A.run('ax')].held === 6, 'and hearing it twice adds nothing');
  B.run('storePull()'); B.run('CURP.name="B";pSave();');
  ok(disk().story.entries.length === 2 && disk().axes[A.run('ax')].held === 6, 'and the other tab saving again keeps it');
}
g('THE LEDGERS UNDER THEIR OWN KEYS');
{
  const [A, B] = pair();
  const id = A.run('CURP.id'), now = Date.parse(T(0));
  ok(A.thrRecord(id, [{ p: 'my boss', a: 'work', id: 'one' }], { now }).ok && B.thrRecord(id, [{ p: 'my sister', a: 'home', id: 'two' }], { now: now + 1 }).ok, 'each tab opens a thread');
  ok(['my boss', 'my sister'].every(p => JSON.stringify(mem).indexOf(p) >= 0), 'both threads are in the ledger');
  const rc = (c, k) => c.rcptWrite(c.run('CURP'), { id: c.RCPT_MAKE(k), pid: id, t: T(k), origin: 'release', addr: [c.run('W[0].i')], lines: 1, said: 1, put: 1, fresh: 1, halted: false, cq0: null, cq1: null, dq0: null, dq1: null, entry: null });
  [A, B].forEach(c => { c.RCPT_MAKE = k => 'release_twotabs' + k; });
  const w1 = rc(A, 1), w2 = rc(B, 2);
  ok(w1.ok && w2.ok && B.rcptOf(id).length === 2, 'and both release receipts: ' + (w1.err || w2.err || B.rcptOf(id).length));
}
g('THE SAME JOIN WHEN A RECORD ARRIVES FROM ANOTHER DEVICE');
{
  const [A] = pair(); const here = A.run('JSON.parse(JSON.stringify(CURP))'), away = JSON.parse(JSON.stringify(here));
  A.run(WORK); const mine = disk();
  away.updated = new Date(Date.now() + 60000).toISOString(); away.practice = Object.assign(A.practiceBlank ? A.practiceBlank() : {}, away.practice, { chal: [{ id: 'ch:ti:x', did: [20000] }] });
  away.achieve = { v: 1, marks: [], enrol: [{ id: CH, st: 'paused', r: 1, at: T(-9), t: T(-9) }] };
  const k = A.ladderKeep(mine, away, Date.now()).kept, ch = ((k.practice || {}).chal || []);
  ok(ch.some(r => r.id === CH && r.did.length === 21) && ch.some(r => r.id === 'ch:ti:x'), 'the challenge days of both devices are kept: ' + ch.map(r => r.id + ' x' + r.did.length).join(', '));
  ok(k.rituals.length === 1 && k.meter.unique.length === 1, 'and the ritual day and the released line');
  ok(((k.progress || {}).credits || []).length === mine.progress.credits.length, 'and the points');
  ok(((k.achieve || {}).enrol || [{}])[0].st === 'on', 'an older paused on the way in does not turn off a challenge taken on since: ' + ((k.achieve || {}).enrol || [{}])[0].st);
  ok(A.validateProfile(k, { stored: true }).ok, 'and the boundary reads it');
}
g('THREE WAY, against three hundred random pairs of edits');
{
  const c = tab(); if (c.run('typeof recJoin==="function"')) {
    let bad = 0, unread = 0, ids = 0; let seed = 7; const R = k => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % k;
    const D = 20000;
    const edit = (p, who) => { for (let i = 0, k = 1 + R(5); i < k; i++) { const w = R(6);
      if (w === 0) p.story.entries.push({ t: T(++ids), text: who + ids });
      else if (w === 1 && p.story.entries.length) p.story.entries.splice(R(p.story.entries.length), 1);
      else if (w === 2) p.practice.chal = c.chalToggle(p.practice.chal || [], ['ch:st:TU', 'ch:ti:x'][R(2)], D - R(6));
      else if (w === 3) p.rituals.push({ t: T(++ids), min: 5, steps: ['escan'], done: R(2) === 0 });
      else if (w === 4 && p.rituals.length) p.rituals[R(p.rituals.length)].done = true;
      else p.name = who + (++ids); } return p; };
    const J = o => JSON.parse(JSON.stringify(o));
    for (let k = 0; k < 300; k++) {
      const z = edit(edit(c.blankProfile('z'), 'z'), 'z'), x = edit(J(z), 'x'), y = edit(J(z), 'y'), j = c.recJoin(x, y, z, 'mine');
      const has = (p, t) => p.story.entries.some(e => e.t === t);
      const want = new Set([...x.story.entries, ...y.story.entries].map(e => e.t).filter(t => has(z, t) ? has(x, t) && has(y, t) : true));
      if (j.story.entries.length !== want.size || !j.story.entries.every(e => want.has(e.t))) bad++;
      const days = p => new Set((p.practice.chal || []).flatMap(r => r.did.map(d => r.id + d))), X = days(x), Y = days(y), Z = days(z), Q = days(j);
      for (const d of new Set([...X, ...Y])) if (Q.has(d) !== (Z.has(d) ? X.has(d) && Y.has(d) : true)) bad++;
      if (x.rituals.concat(y.rituals).some(r => !j.rituals.some(q => q.t === r.t && (q.done || !r.done)))) bad++;
      const v = c.validateProfile(j, { stored: true }); if (!v.ok) { unread++; console.log('  refused: ' + JSON.stringify(v.errors || v.errs)); }
      if (JSON.stringify(c.recJoin(j, j, z, 'mine')) !== JSON.stringify(j)) bad++; }
    ok(bad === 0, 'every story, day and ritual either side added is there and what either took off is not: ' + bad + ' wrong');
    ok(unread === 0, 'and the boundary reads every joined record: ' + unread + ' refused');
  } else ok(false, 'this build has no join');
}
console.log('\n===== ' + (n - fails.length) + ' passed, ' + fails.length + ' failed =====');
fails.forEach(f => console.log('  FAIL ' + f)); process.exit(fails.length ? 1 : 0);
