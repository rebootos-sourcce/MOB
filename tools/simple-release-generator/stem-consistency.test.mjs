// R47 / C06·C08 — Canonical-stem single-source-of-truth guard (legacy-fallback audit).
//
// The release document carries one of two canonical invocation stems: the
// current STEM and the LEGACY_STEM. The import validator accepts exactly those
// two (contract.js and index.html both guard `[STEM, LEGACY_STEM].includes(
// a.releasePrompt)`), and the reader falls back to the legacy stem whenever a
// practice is not in current-stem form (index.html `displayStem`).
//
// STEM has a single exported source of truth (C.STEM). LEGACY_STEM does NOT —
// it is copied into contract.js, into index.html, and AGAIN as a bare string
// literal inside displayStem(), and C.LEGACY_STEM is not exported, so the
// reader cannot reference a single source. All copies are byte-identical today,
// but C05 (authenticating the Divine Affirmation source) may correct canonical
// wording, and a correction that misses one copy would silently desync the
// validator from what is rendered — a half-checked change of exactly the kind
// CLAUDE.md rule 1 forbids, in canon that must never drift unnoticed.
//
// This test locks the copies together so any future desync turns the gate red.
// It does NOT change canon or dedupe the copies (that root-cause fix — export
// LEGACY_STEM and reference it — spans contract.js/index.html, held for
// integration). Static read of committed source; synthetic; no provider, no I/O.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const ENGINE  =process.env.STEM_ENGINE  ||fileURLToPath(new URL('../../engine.js',import.meta.url));
const CONTRACT =process.env.STEM_CONTRACT||fileURLToPath(new URL('./contract.js',import.meta.url));
const INDEX   =process.env.STEM_INDEX   ||fileURLToPath(new URL('./index.html',import.meta.url));

const con=readFileSync(CONTRACT,'utf8');
const idx=readFileSync(INDEX,'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// --- extract each stem copy from the real source ---------------------------
const grab=(s,re,what)=>{const m=s.match(re);assert.ok(m,'could not locate '+what);return m[1];};
const conLegacy=grab(con,/const LEGACY_STEM='([^']*)'/,'contract LEGACY_STEM');
const conStem  =grab(con,/const STEM='([^']*)'/,'contract STEM');
const idxLegacy=grab(idx,/const LEGACY_STEM='([^']*)'/,'index LEGACY_STEM');
const idxStem  =grab(idx,/const STEM='([^']*)'/,'index STEM');
// the bare literal inside displayStem()'s fallback branch
const dsStart=idx.indexOf('function displayStem(');
assert.ok(dsStart>=0,'could not locate displayStem');
const dsBody=idx.slice(dsStart,idx.indexOf('}',dsStart)+1);
const dsLiteral=grab(dsBody,/:"([^"]*)"/,'displayStem fallback literal');

// --- load the contract so we compare against the EXPORTED constant ----------
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(readFileSync(ENGINE,'utf8'),box);
vm.runInContext(con,box);
const C=box.ATUNED;

// --- the invariants ---------------------------------------------------------
check('STEM is exported, non-empty', typeof C.STEM==='string' && C.STEM.length>0);
check('exported C.STEM matches contract STEM const', C.STEM===conStem);
check('index STEM const matches contract STEM const', idxStem===conStem);

check('legacy stem is non-empty', conLegacy.length>0);
check('index LEGACY_STEM const matches contract LEGACY_STEM const', idxLegacy===conLegacy);
check('displayStem fallback literal matches the LEGACY_STEM const', dsLiteral===conLegacy);

// forward-compatible: if the root-cause fix exports C.LEGACY_STEM, it must agree
if(typeof C.LEGACY_STEM==='string')
  check('exported C.LEGACY_STEM (if present) matches the const', C.LEGACY_STEM===conLegacy);

// both import validators accept exactly the two canonical constants (by name,
// not by hardcoded string) so the accepted set stays tied to the constants.
const guard=/\[\s*STEM\s*,\s*LEGACY_STEM\s*\]\.includes\(\s*a\.releasePrompt\s*\)/;
check('contract validator accepts exactly {STEM, LEGACY_STEM}', guard.test(con));
check('index validator accepts exactly {STEM, LEGACY_STEM}', guard.test(idx));

// the two stems must be distinct (a fallback that equalled the current stem
// would make the legacy path meaningless)
check('current and legacy stems are distinct', conStem!==conLegacy);

console.log(JSON.stringify({passed:passed.length,tests:passed,
  stemLen:conStem.length,legacyLen:conLegacy.length,legacyExported:typeof C.LEGACY_STEM==='string',
  providerCalls:0,mode:'native-static-source'},null,2));
