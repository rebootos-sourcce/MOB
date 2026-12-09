// Canonical deterministic engine + standalone contract integration. No network.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);
vm.runInContext(read('./contract.js'),box);
vm.runInContext(read('./offline-adapter.js'),box);
const fixtures=[['my family hates me','rejection'],['I feel angry when my boss dismisses me','anger'],['I feel sad since my friend left','grief'],['I feel ashamed','shame'],['I feel nothing','apathy'],['I am not good enough','unworthiness'],['I feel afraid to ask for help','fear']];
for(const [story,pattern] of fixtures){
 const a=box.ATUNED_OFFLINE.generate(story,box.ATUNED),b=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(a.pattern,pattern);assert.equal(a.practice.sections.length,4);assert.ok(a.practice.sections.every(s=>s.statements.length===50));
 assert.equal(JSON.stringify(a),JSON.stringify(b));
}
assert.equal(box.ATUNED_OFFLINE.generate('I am going to kill myself',box.ATUNED).status,'support');
assert.throws(()=>box.ATUNED_OFFLINE.generate('The sky is blue',box.ATUNED));
console.log(JSON.stringify({fixtures:9,providerCalls:0,statementsPerPractice:200}));
