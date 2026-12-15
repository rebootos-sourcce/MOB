#!/usr/bin/env node
'use strict';
// Preapply exact canonical source overlays. Syntax/provenance only, not a build.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const d='docs/source-architecture/';
const eng=read('engine.js'),html=read('source.html'),thread=read('atuned_src/engine/srcthread.js'),src=read('atuned_src/engine/sourceai.js'),ev=read('atuned_src/engine/evidence.js'),exp=read('atuned_src/engine/export.js'),mf=read('atuned_src/MANIFEST');
const r1=read(d+'r001-thread-window.cjs'),r3=read(d+'r003-turn-read.cjs'),r5=read(d+'r005/engine-fusion.cjs');
const parts=['evidence-session','decision-composer','graph-bridge'].map(n=>read(d+'r005/'+n+'.cjs'));
let count=0;function ok(v,m){assert.ok(v,m);count++;}
const a=new Function(r3.slice(r3.indexOf('function makeCandidate'),r3.indexOf('function verify('))+'return makeCandidate;')()(src,exp);
const b=new Function(r5.slice(r5.indexOf('function makeFusion'),r5.indexOf('function verifyFusion'))+'return makeFusion;')()(ev,a.outExport);
const c=require('../r006/package.cjs').prepare(mf,b.outExport,parts);
const th=new Function('old',r1.split('\n').filter(x=>/^const (before|after|beforeParse|afterParse|candidate)=/.test(x)).join('\n')+'\nreturn candidate;')(thread);
function swap(s,a,b){ok(s.split(a).length===2,'unique original module');return s.replace(a,()=>b);}
const pairs=[[thread,th],[src,a.candidate],[ev,b.candidate],[exp,c.source+'\n'+c.exportSource]];
let full=eng;for(const [old,n] of pairs)full=swap(full,old,n);
const m={exports:{}};new Function('module','exports',full)(m,m.exports);const E=m.exports;
ok(typeof E.srcTurnAnalysis==='function'&&typeof E.srcCreateFramework==='function','all canonical engine exports');
let app=html;for(const [old,n] of pairs)app=swap(app,old,n);
const scripts=[...app.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];for(const s of scripts)new Function(s[1]);
ok(scripts.length===3,'complete app scripts compile');
// Combined full app with actual UI overlay, including engine candidates.
// This is an in-memory syntax check, never a manually edited generated product.
const ui=read('atuned_src/ui/storyui.js'),av=read('atuned_src/ui/avatarui.js');
app=swap(app,ui,require('./cache-integrity.cjs').install(ui));
app=swap(app,av,require('../r008/graph-parity.cjs').install(av));
for(const s of app.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new Function(s[1]);
console.log({passed:count,scope:'preapply source overlay and full app syntax only',engineChars:full.length,appChars:app.length});
