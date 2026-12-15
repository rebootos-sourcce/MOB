#!/usr/bin/env node
'use strict';
// R001 isolated candidate. Run before applying, then regenerate canonical products.
// No generated file is edited by this script. Synthetic stories only.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const src=path.join(root,'atuned_src/engine/srcthread.js');
const engine=fs.readFileSync(path.join(root,'engine.js'),'utf8');
const old=fs.readFileSync(src,'utf8');
const before=" /* which entries would have fired, oldest first, so each one's own quiet\n    period reads the ones before it */\n var fired=rows.map(function(){return {};});\n rows.forEach(function(r,i){\n  Object.keys(r.seen).forEach(function(k){\n   var quiet=rows.some(function(q,j){return j<i&&fired[j][k]&&r.ms-q.ms<SRC_THREAD_QUIET;});\n   if(!quiet&&srcThreadEnough(rows.slice(0,i),k,r.ms))fired[i][k]=1;});});\n var best=null;\n keys.forEach(function(k){\n  if(rows.some(function(q,j){return fired[j][k]&&now-q.ms<SRC_THREAD_QUIET;}))return;\n  var got=srcThreadEnough(rows,k,now+1); if(!got)return;";
const after=" /* Each subject's quiet period is independent. Read only the subjects\n    named in the current turn. Maintain a sliding count of earlier rows\n    and their local days; equal timestamps enter together AFTER the check\n    so they never count as earlier than themselves. No record is written. */\n var best=null;\n keys.forEach(function(k){\n  var relevant=rows.filter(function(r){return !!r.seen[k];});\n  var days=Object.create(null), dayCount=0, left=0, lastFire=-Infinity;\n  for(var i=0;i<relevant.length;){\n   var ms=relevant[i].ms;\n   while(left<i&&ms-relevant[left].ms>SRC_THREAD_WINDOW){\n    var expired=srcThreadDayOf(relevant[left++].ms);\n    if(--days[expired]===0){delete days[expired];dayCount--;}\n   }\n   if(ms-lastFire>=SRC_THREAD_QUIET&&i-left>=SRC_THREAD_MIN&&dayCount>=SRC_THREAD_MIN)\n    lastFire=ms;\n   var j=i;\n   while(j<relevant.length&&relevant[j].ms===ms){\n    var day=srcThreadDayOf(relevant[j++].ms);\n    if(!days[day]){days[day]=0;dayCount++;}\n    days[day]++;\n   }\n   i=j;\n  }\n  if(now-lastFire<SRC_THREAD_QUIET)return;\n  var got=srcThreadEnough(relevant,k,now+1); if(!got)return;";
assert.ok(old.includes(before),'expected source block drifted; stop and review');
assert.ok(engine.includes(old),'canonical engine must match current source before test');
const candidate=old.replace(before,after);
function load(code){const m={exports:{}};new Function('module','exports',code)(m,m.exports);return m.exports;}
const A=load(engine),B=load(engine.replace(old,candidate));
const original=fs.readFileSync(path.join(root,'tests/srcthread.js'),'utf8').replace(/^#![^\n]*\n/,'');
function suite(E){let n=0;new Function('require','process','console',original)(x=>x==='node:path'?path:E,{env:{}},{log:x=>{if(String(x).startsWith('  ok'))n++;}});return n;}
console.log('existing suite baseline/candidate',suite(A),suite(B));
const now=new Date(2026,11,15,12).getTime(),D=864e5;
const corpus=["My brother made me angry.","My mother made me feel ashamed.","I was scared of my brother.","I miss my dad and feel sad.","My brother was furious.","I was not angry at my brother.","My ex made me anxious.","I felt hurt when my sister called.","My boss made me tense. My brother hurt me.","I had lunch with my brother.","I want to kill myself, my brother made me hurt.","My mum made me feel small."];
let seed=37119;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
for(let k=0;k<120;k++){const entries=Array.from({length:rnd(36)},()=>({t:new Date(now-rnd(100)*D+(rnd(3)-1)*3600000).toISOString(),text:corpus[rnd(corpus.length)]}));const cur=corpus[rnd(corpus.length)];assert.deepEqual(B.srcThreadSeen(entries,cur,now),A.srcThreadSeen(entries,cur,now),'case '+k);}
for(const days of [[30,29,14],[30,30,15],[31,30,14],[90,60,30],[25,22,15],[25,22,14],[28,25,16,13],[25,22,22,15]]){const rows=days.map((d,i)=>({t:new Date(now-d*D).toISOString(),text:corpus[i%2===0?0:2]}));const cur='My brother left me hurt today.';assert.deepEqual(B.srcThreadSeen(rows,cur,now),A.srcThreadSeen(rows,cur,now));}
console.log('differential 128/128');
const hist=Array.from({length:120},(_,i)=>({t:new Date(now-(1+i%89)*D-(i%3)*3600000).toISOString(),text:corpus[i%corpus.length]}));
const cur='My brother left me hurt today. My mum made me anxious.';
A.srcThreadSeen(hist,cur,now);B.srcThreadSeen(hist,cur,now);
let aTimes=[],bTimes=[];for(let i=0;i<3;i++){let start=performance.now();A.srcThreadSeen(hist,cur,now);aTimes.push(performance.now()-start);start=performance.now();B.srcThreadSeen(hist,cur,now);bTimes.push(performance.now()-start);}
console.log('synthetic local ms; not device acceptance',JSON.stringify({baseline:aTimes,candidate:bTimes}));
if(process.argv.includes('--apply')){fs.writeFileSync(src,candidate);console.log('candidate applied to source only; run canonical build and all gates before commit');}
