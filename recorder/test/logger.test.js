'use strict';
// logger.js has no Electron dependency (init() is handed the userData path),
// but it keeps the log path in module state — so each test re-requires it to
// start from the "init() not called yet" state a fresh launch has.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const loggerPath = require.resolve('../src/main/logger');
const MAX_BYTES = 2 * 1024 * 1024;

let dir;

function freshLogger() {
  delete require.cache[loggerPath];
  return require('../src/main/logger');
}

function logFile() { return path.join(dir, 'logs', 'mob.log'); }

test.beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mob-logger-')); });
test.afterEach(() => {
  delete require.cache[loggerPath];
  fs.rmSync(dir, { recursive: true, force: true });
});

test('before init() every call is a safe no-op', () => {
  const logger = freshLogger();
  assert.doesNotThrow(() => { logger.info('a'); logger.warn('b'); logger.error('c'); });
  assert.equal(logger.tail(), '');
  assert.equal(logger.getLogPath(), null);
});

test('init() creates <userData>/logs/mob.log and writes a start marker', () => {
  const logger = freshLogger();
  logger.init(dir);
  assert.equal(logger.getLogPath(), logFile());
  assert.match(fs.readFileSync(logFile(), 'utf8'), /^\[\d{4}-\d\d-\d\dT[\d:.]+Z\] \[INFO\] --- log started ---\n$/);
});

test('info/warn/error append one timestamped, levelled line each, in order', () => {
  const logger = freshLogger();
  logger.init(dir);
  logger.info('one');
  logger.warn('two');
  logger.error('three');
  const lines = fs.readFileSync(logFile(), 'utf8').split('\n');
  assert.equal(lines.pop(), ''); // file ends with a newline
  assert.equal(lines.length, 4);
  assert.match(lines[1], /\] \[INFO\] one$/);
  assert.match(lines[2], /\] \[WARN\] two$/);
  assert.match(lines[3], /\] \[ERROR\] three$/);
  for (const l of lines) assert.match(l, /^\[\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z\] /);
});

test('a second launch appends to the same file rather than truncating it', () => {
  let logger = freshLogger();
  logger.init(dir);
  logger.info('from run 1');
  logger = freshLogger();
  logger.init(dir);
  logger.info('from run 2');
  const text = fs.readFileSync(logFile(), 'utf8');
  assert.equal(text.match(/--- log started ---/g).length, 2);
  assert.ok(text.indexOf('from run 1') < text.indexOf('from run 2'));
  assert.equal(fs.existsSync(logFile() + '.old'), false);
});

test('a log over 2MB is rotated to mob.log.old on init()', () => {
  fs.mkdirSync(path.dirname(logFile()), { recursive: true });
  fs.writeFileSync(logFile(), 'OLD RUN\n' + 'x'.repeat(MAX_BYTES));
  const logger = freshLogger();
  logger.init(dir);
  logger.info('new run');
  assert.ok(fs.readFileSync(logFile() + '.old', 'utf8').startsWith('OLD RUN\n'));
  const current = fs.readFileSync(logFile(), 'utf8');
  assert.ok(current.length < 1000);
  assert.doesNotMatch(current, /OLD RUN/);
  assert.match(current, /new run/);
});

test('a log of exactly 2MB is not rotated (threshold is strictly greater-than)', () => {
  fs.mkdirSync(path.dirname(logFile()), { recursive: true });
  fs.writeFileSync(logFile(), 'x'.repeat(MAX_BYTES));
  freshLogger().init(dir);
  assert.equal(fs.existsSync(logFile() + '.old'), false);
  assert.ok(fs.statSync(logFile()).size > MAX_BYTES);
});

test('rotation keeps exactly one generation: a previous .old is replaced', () => {
  fs.mkdirSync(path.dirname(logFile()), { recursive: true });
  fs.writeFileSync(logFile() + '.old', 'GENERATION 1');
  fs.writeFileSync(logFile(), 'GENERATION 2\n' + 'x'.repeat(MAX_BYTES));
  freshLogger().init(dir);
  assert.ok(fs.readFileSync(logFile() + '.old', 'utf8').startsWith('GENERATION 2\n'));
  assert.deepEqual(fs.readdirSync(path.dirname(logFile())).sort(), ['mob.log', 'mob.log.old']);
});

test('tail(n) returns the last n lines actually logged', () => {
  const logger = freshLogger();
  logger.init(dir);
  for (let i = 1; i <= 10; i++) logger.info('line ' + i);
  const last3 = logger.tail(3).split('\n');
  assert.equal(last3.length, 3);
  assert.match(last3[0], /line 8$/);
  assert.match(last3[1], /line 9$/);
  assert.match(last3[2], /line 10$/);
  assert.match(logger.tail(1), /line 10$/);
});

test('tail() returns the whole log when it is shorter than n, and "" if the file vanished', () => {
  const logger = freshLogger();
  logger.init(dir);
  logger.info('only');
  const all = logger.tail(200).split('\n');
  assert.equal(all.length, 2);
  assert.match(all[0], /--- log started ---$/);
  assert.match(all[1], /only$/);
  fs.rmSync(logFile());
  assert.equal(logger.tail(), '');
});

test('a write failure never throws into the caller', () => {
  const logger = freshLogger();
  logger.init(dir);
  fs.rmSync(path.join(dir, 'logs'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'logs'), 'now a file, so appends fail');
  assert.doesNotThrow(() => logger.error('dropped'));
});

test('init() on an unwritable location does not throw', () => {
  const blocker = path.join(dir, 'blocker');
  fs.writeFileSync(blocker, 'file where a directory is expected');
  const logger = freshLogger();
  assert.doesNotThrow(() => logger.init(blocker));
  assert.doesNotThrow(() => logger.info('dropped'));
  assert.equal(logger.tail(), '');
});
