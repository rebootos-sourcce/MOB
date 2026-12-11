// R49 / C06·C08 (A2) — Reduced-motion contract for the app source.
//
// The interface animates: the result and hero panels have entrance keyframes,
// the harmonic mark draws, and generated results scroll into view smoothly. A
// person who sets prefers-reduced-motion must get none of that motion. index.html
// honours it two ways — CSS (@media (prefers-reduced-motion: reduce) overrides
// that set animation:none and force scroll-behavior:auto) and JS (every
// scrollIntoView picks 'auto' vs 'smooth' through a matchMedia reduced-motion
// check). The browser gate covers focus, accessible chapter names and keyboard
// focus; nothing asserted the motion suppression, so removing a guard or adding
// an un-gated smooth scroll would ship silently and only hurt the viewers who
// asked for less motion.
//
// This locks the behavioural invariants on the real source: no un-gated smooth
// scroll, and the entrance animations + smooth scroll-behavior are neutralised
// under reduced motion. Static read; synthetic; no provider, no I/O. It adds
// assertions and changes nothing. (A fully-rendered reduced-motion check via CDP
// emulated media is a possible future browser-gate addition — recommended to the
// browser-gates integration owner, not added here to avoid editing that shared
// file.)
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// --- JS: every scrollIntoView is gated by a reduced-motion matchMedia check ---
const allScroll=[...html.matchAll(/scrollIntoView\(/g)].length;
const gatedScroll=[...html.matchAll(/scrollIntoView\(\{behavior:matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches\?'auto':'smooth'/g)].length;
check('at least one scrollIntoView exists', allScroll>=1);
check('every scrollIntoView is reduced-motion gated (no un-gated smooth scroll)', allScroll===gatedScroll);
// no raw smooth-behaviour literal that bypasses the matchMedia gate
check('no un-gated behavior:"smooth" literal in JS',
  !/behavior:\s*['"]smooth['"]/.test(html));

// --- CSS: the motion defaults that reduced-motion must override exist ---------
check('a smooth scroll-behavior default is declared (the thing being overridden)',
  /scroll-behavior:\s*smooth/.test(html));
check('the result panel has an entrance animation by default',
  /\.result\b[^{}]*\{[^{}]*animation:\s*result-/.test(html));

// --- CSS: collect every @media (prefers-reduced-motion: reduce) block ---------
// Minified CSS keeps each block self-contained; match one level of nested rules.
const rmBlocks=[...html.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g)].map(m=>m[1]);
check('at least one reduced-motion media block exists', rmBlocks.length>=1);
const rm=rmBlocks.join('\n');

// scroll is forced non-smooth under reduced motion
check('reduced motion forces scroll-behavior:auto', /scroll-behavior:\s*auto/.test(rm));
// entrance animations are neutralised under reduced motion
check('reduced motion disables the result entrance animation',
  /\.result\b[\s\S]*?animation:\s*none/.test(rm));
check('reduced motion disables the hero entrance animation',
  /\.hero\b[\s\S]*?animation:\s*none/.test(rm));
check('reduced motion disables the harmonic mark animation',
  /\.harmonic[\s\S]*?animation:\s*none/.test(rm));

console.log(JSON.stringify({passed:passed.length,tests:passed,
  scrollIntoViewCalls:allScroll,reducedMotionBlocks:rmBlocks.length,
  providerCalls:0,mode:'native-static-source'},null,2));
