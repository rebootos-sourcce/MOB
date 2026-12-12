// R50 / C06·C08 (A3) — Print contract for the app source.
//
// A practice is meant to be printed: the result view carries a wired Print
// button (window.print()) and the page is dark by default. Printing is a
// portability path alongside reopen (covered in the native suite) and legacy
// import (locked in R48) — the three halves of the A3 ledger item "Reopened
// HTML/JSON, print and legacy imports verified". Nothing asserted the print
// behaviour, so a regression could ship a practice that prints as white text
// on a dark ground (unreadable, ink-wasting) or that prints the interactive
// chrome — the composer, the Library/pair dialogs, and the action buttons —
// onto paper, or that splits a numbered statement across a page break.
//
// index.html honours print across several @media print blocks: it forces a
// light ground (body white + the dark :root tokens reset to white), hides every
// interactive affordance, keeps the reading content, and sets break-inside:avoid
// on statements. The portable HTML that exportHTML() writes carries its own
// print block too, so a reopened/saved artifact prints clean.
//
// This locks those invariants on the real source. Static read; synthetic; no
// provider, no I/O. It adds assertions and changes nothing. (A fully-rendered
// print check via CDP print-media emulation is a possible future browser-gate
// addition — recommended to the browser-gates integration owner, not added here
// to avoid editing that shared file.)
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// --- collect every @media print block in the app's own CSS -------------------
// Minified CSS keeps each block self-contained; match one level of nested rules.
const printBlocks=[...html.matchAll(/@media\s*print\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g)].map(m=>m[1]);
check('the app declares print-media styling (multiple @media print blocks)', printBlocks.length>=5);
const p=printBlocks.join('\n');

// --- ink safety: print forces a light ground on a dark-default page ----------
// The page is dark by default (:root --canvas is dark). Printing must not carry
// that through, or the practice prints as light text on a dark fill.
check('print forces the body background to a light ground',
  /body\s*\{[^{}]*background:\s*#fff\b/.test(p) || /body\s*\{[^{}]*background:\s*white\b/.test(p));
check('print resets the dark theme canvas token to white',
  /--canvas:\s*white\b/.test(p));
check('print resets the dark theme paper token to white',
  /--paper:\s*white\b/.test(p));

// --- interactive chrome is suppressed in print -------------------------------
// hidden(sel): the selector appears inside a print rule whose body sets
// display:none (handles grouped selectors like `.a,.b,.sel{display:none}`).
const esc=s=>s.replace(/[.#*]/g,m=>'\\'+m);
const hidden=sel=>new RegExp(esc(sel)+'\\b[^{]*\\{[^}]*display:\\s*none').test(p);
check('print hides the story composer/input', hidden('.composer'));
check('print hides the result action buttons (print/download/save)', hidden('.result-actions'));
check('print hides the reading tools', hidden('.reading-tools'));
check('print hides the pair editor dialog', hidden('#pair-editor'));
check('print hides the practice library dialog', hidden('#practice-library'));
check('print hides the reading compass', hidden('.reading-compass'));

// --- the reading content is kept and paginated sanely ------------------------
check('print keeps the result story card visible (display:block)',
  /#story-card\{display:block\}/.test(p));
check('print keeps numbered statements from splitting across pages',
  /\.channel li\{break-inside:avoid\}/.test(p));

// --- the print affordance is actually wired ----------------------------------
check('a Print button exists in the markup', /id="print"/.test(html));
check('the Print button is wired to window.print()',
  /\$\('print'\)\.addEventListener\('click',\(\)=>window\.print\(\)\)/.test(html));

// --- the exported/reopened portable artifact prints clean too ----------------
const exStart=html.indexOf('function exportHTML(');
assert.ok(exStart>=0,'exportHTML() exists in source');
const exBody=html.slice(exStart,exStart+4000);
check('exported HTML carries a print block that forces a white ground',
  /@media print\{[^}]*body\{background:white\}/.test(exBody));
check('exported HTML keeps its list items from splitting across pages',
  /@media print\{[\s\S]*?li\{break-inside:avoid\}/.test(exBody));

console.log(JSON.stringify({passed:passed.length,tests:passed,
  printBlocks:printBlocks.length,
  providerCalls:0,mode:'native-static-source'},null,2));
