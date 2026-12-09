'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {detectFillers,safeFillerWords}=require('../src/main/intelligence/filler');
const {detectSilences}=require('../src/main/intelligence/silence');
const w=(word,start,end)=>({word,start,end});
test('filler candidates cannot swallow adjacent meaningful speech',()=>{
 const input=[w('hello',0,.99),w('um',1,1.2),w('world',1.21,1.5),w('uh-huh',1.6,1.8)];
 assert.deepEqual(detectFillers(input),[{start_ms:990,end_ms:1210}]);
 assert.deepEqual(safeFillerWords(input).map(x=>x.word),['um']);
 assert.deepEqual(detectFillers([w('hello',0,1.1),w('um',1,1.2)]),[]);
});
test('invalid timing never creates edit candidates',()=>{
 for(const input of [[w('um',NaN,1)],[w('um',1,1)],[w('um',-1,1)],[w('uh',2,1)]]){
  assert.deepEqual(detectFillers(input),[]);assert.deepEqual(detectSilences(input,5000),[]);
 }
});
test('transcript gaps protect union of nested and overlapping speech',()=>{
 const input=[w('end',4,4.5),w('long',1,3),w('nested',1.2,1.5),w('start',0,.5)];
 const gaps=detectSilences(input,5000,500);
 assert.deepEqual(gaps,[{start_ms:600,end_ms:950},{start_ms:3100,end_ms:3950},{start_ms:4600,end_ms:5000}]);
 for(const g of gaps)assert.ok(input.every(x=>x.end*1000<=g.start_ms||x.start*1000>=g.end_ms));
});
test('missing or out-of-range word timings fail closed',()=>{
 assert.deepEqual(detectSilences([w('word',2,6)],5000),[]);
 assert.deepEqual(detectSilences([],5000),[]);
});
