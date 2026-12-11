// R45 / C06 — Static accessibility contract for the real app source (index.html).
//
// The browser gate (browser-gates.mjs) proves focus moves to the result H2 and
// that the four practice chapters expose accessible names. support-ui.test.mjs
// proves the crisis/support message is DISPLAYED AS TEXT. None of them lock in
// the structural accessibility invariants that make the app usable with a screen
// reader, and in particular none assert that the support-guidance container is an
// accessible LIVE REGION — the guarantee that a screen-reader user in crisis
// actually hears the de-escalation message announced, not just has it rendered.
//
// This test encodes, as regressions-that-would-have-caught-it, the invariants
// verified by hand in the R45 accessibility audit:
//   * document language, character set and viewport are declared;
//   * exactly one top-level heading (<h1>);
//   * the support/crisis message container (#support-guidance) carries an
//     accessible live region (role="status" + aria-live) — C06 keystone;
//   * the result region (#result) exists;
//   * every interactive form control (input/textarea/select) has a programmatic
//     accessible name via <label for>, implicit <label> nesting, or aria-label*;
//   * the icon-only controls (the × close buttons and the theme toggle) carry a
//     non-empty aria-label.
//
// Static, synthetic read of committed markup only. No provider, no network, no
// personal stories. It adds assertions; it changes no behaviour.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

// Scan markup only: drop <script> and <style> bodies so control/label tags that
// live as string literals inside JS cannot pollute the accessible-name scan.
const markup=html
  .replace(/<script[\s\S]*?<\/script>/gi,'')
  .replace(/<style[\s\S]*?<\/style>/gi,'');

// ---- document-level invariants ----------------------------------------------
const langMatch=html.match(/<html[^>]*\slang="([^"]+)"/i);
check('document declares a non-empty lang', !!langMatch && langMatch[1].trim().length>0);
check('document declares a character set', /<meta[^>]*\scharset=/i.test(html));
check('document declares a viewport', /<meta[^>]*name="viewport"[^>]*>/i.test(html));

const h1Count=(markup.match(/<h1\b/gi)||[]).length;
check('exactly one top-level <h1>', h1Count===1);

// ---- C06 keystone: support/crisis message is an accessible live region -------
const supportTag=(markup.match(/<[a-z0-9]+\b[^>]*\bid="support-guidance"[^>]*>/i)||[])[0]||'';
check('support message container (#support-guidance) exists', supportTag.length>0);
check('support message is an aria live region (role=status)', /\brole="status"/i.test(supportTag));
check('support message announces changes (aria-live)', /\baria-live="(polite|assertive)"/i.test(supportTag));

check('result region (#result) exists', /\bid="result"/i.test(markup));

// ---- every interactive form control has an accessible name -------------------
// Accessible name resolves via: explicit <label for="ID">, implicit nesting of
// the control inside a <label>, or an aria-label / aria-labelledby on the tag.
function hasExplicitLabel(id){
  if(!id) return false;
  return new RegExp('<label[^>]*\\sfor="'+id.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"','i').test(markup);
}
function hasAria(tag){
  const al=tag.match(/\baria-label="([^"]*)"/i);
  if(al && al[1].trim().length>0) return true;
  return /\baria-labelledby="[^"]+"/i.test(tag);
}
function nestedInLabel(start){
  const before=markup.slice(0,start);
  const open=before.lastIndexOf('<label');
  const close=before.lastIndexOf('</label>');
  return open>close; // an open <label> with no intervening close precedes the control
}

const controlRe=/<(input|textarea|select)\b[^>]*>/gi;
const unnamed=[];
let seen=0, m;
while((m=controlRe.exec(markup))){
  const tag=m[0];
  if(/\btype="hidden"/i.test(tag)) continue;          // hidden inputs need no name
  seen++;
  const idm=tag.match(/\bid="([^"]+)"/i);
  const id=idm?idm[1]:null;
  const named=hasExplicitLabel(id)||hasAria(tag)||nestedInLabel(m.index);
  if(!named) unnamed.push(id||tag.slice(0,60));
}
check('at least one interactive control was scanned', seen>0);
check('every interactive form control has an accessible name'+(unnamed.length?' (unnamed: '+JSON.stringify(unnamed)+')':''),
  unnamed.length===0);

// ---- icon-only controls carry a non-empty aria-label ------------------------
for(const id of ['library-close','pair-close','theme']){
  const tag=(markup.match(new RegExp('<button\\b[^>]*\\bid="'+id+'"[^>]*>','i'))||[])[0]||'';
  const al=tag.match(/\baria-label="([^"]*)"/i);
  check('icon control #'+id+' has a non-empty aria-label', !!al && al[1].trim().length>0);
}

console.log(JSON.stringify({passed:passed.length,tests:passed,controlsScanned:seen,providerCalls:0,mode:'native-static-source'},null,2));
