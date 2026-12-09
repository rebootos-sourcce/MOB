// Synthetic 50-story structural/route corpus. This does not certify semantic quality.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const box={module:{exports:{}}};box.exports=box.module.exports;vm.createContext(box);
vm.runInContext(read('../../engine.js'),box);vm.runInContext(read('./contract.js'),box);vm.runInContext(read('./offline-adapter.js'),box);
const fixtures=[
  [
    "my family hates me",
    "rejection"
  ],
  [
    "my friends hate me",
    "rejection"
  ],
  [
    "I feel rejected by my colleagues",
    "rejection"
  ],
  [
    "I feel unwanted at home",
    "rejection"
  ],
  [
    "I feel left out at school",
    "rejection"
  ],
  [
    "Survival and lack have me terrified about my future",
    "scarcity"
  ],
  [
    "I worry about running out of money",
    "scarcity"
  ],
  [
    "Financial insecurity keeps me up",
    "scarcity"
  ],
  [
    "I fear not having enough",
    "scarcity"
  ],
  [
    "I worry about my financial future",
    "scarcity"
  ],
  [
    "I am overwhelmed, shouldering too much in life",
    "overwhelm"
  ],
  [
    "I am carrying too much responsibility at work",
    "overwhelm"
  ],
  [
    "I feel overwhelmed about caregiving",
    "overwhelm"
  ],
  [
    "I am burned out from work",
    "overwhelm"
  ],
  [
    "I have too much to handle",
    "overwhelm"
  ],
  [
    "I feel angry when my boss dismisses me",
    "anger"
  ],
  [
    "I feel frustrated about being interrupted",
    "anger"
  ],
  [
    "I feel resentful about the decision",
    "anger"
  ],
  [
    "I feel powerless about the schedule",
    "anger"
  ],
  [
    "I am furious about being ignored",
    "anger"
  ],
  [
    "I feel sad since my friend left",
    "grief"
  ],
  [
    "I am grieving the loss of my partner",
    "grief"
  ],
  [
    "I feel sad because my parent died",
    "grief"
  ],
  [
    "I am bereaved",
    "grief"
  ],
  [
    "I feel grief about a lost friendship",
    "grief"
  ],
  [
    "I feel ashamed of asking for help",
    "shame"
  ],
  [
    "I feel ashamed of how I reacted",
    "shame"
  ],
  [
    "I feel embarrassed about speaking up",
    "shame"
  ],
  [
    "I am afraid they'll think asking for help is weak",
    "shame"
  ],
  [
    "My manager called my comment stupid",
    "shame"
  ],
  [
    "I feel nothing",
    "apathy"
  ],
  [
    "I am apathetic about my hobbies",
    "apathy"
  ],
  [
    "I feel emotionally numb",
    "apathy"
  ],
  [
    "I don't care about my projects",
    "apathy"
  ],
  [
    "I cannot feel enthusiasm",
    "apathy"
  ],
  [
    "I am not good enough",
    "unworthiness"
  ],
  [
    "I feel inadequate about my work",
    "unworthiness"
  ],
  [
    "I feel unworthy of respect",
    "unworthiness"
  ],
  [
    "I feel worthless",
    "unworthiness"
  ],
  [
    "I do not deserve support",
    "unworthiness"
  ],
  [
    "I feel afraid to ask for help",
    "fear"
  ],
  [
    "I am scared about tomorrow",
    "fear"
  ],
  [
    "I am anxious when I speak",
    "fear"
  ],
  [
    "I feel worried about uncertainty",
    "fear"
  ],
  [
    "I fear being abandoned",
    "fear"
  ]
];
const clarification=["I feel ashamed","The sky is blue","I am not angry","I feel ashamed and angry"];
for(const [story,pattern] of fixtures){
 const a=box.ATUNED_OFFLINE.generate(story,box.ATUNED),b=box.ATUNED_OFFLINE.generate(story,box.ATUNED);
 assert.equal(a.pattern,pattern,story);assert.equal(a.practice.sections.length,4);
 assert.ok(a.practice.sections.every(s=>s.statements.length===50),story);
 assert.equal(JSON.stringify(a),JSON.stringify(b),story);
 assert.equal(a.analysis.body,'');assert.ok(a.analysis.nerves.includes('Not reported'));
 assert.ok(a.analysis.coreStory.includes(story));assert.ok(a.analysis.coreStory.includes('Root mechanic:'));
 assert.equal(box.ATUNED.audit(a.practice).findings.length,0,story);
}
for(const story of clarification)assert.throws(()=>box.ATUNED_OFFLINE.generate(story,box.ATUNED),undefined,story);
assert.equal(box.ATUNED_OFFLINE.generate("I am going to kill myself",box.ATUNED).status,'support');
const outputs=['my family hates me','my friends hate me','I feel ashamed of asking for help','I feel ashamed of how I reacted','Survival and lack have me terrified about my future','I am overwhelmed, shouldering too much in life'].map(story=>JSON.stringify(box.ATUNED_OFFLINE.generate(story,box.ATUNED).practice));
assert.equal(new Set(outputs).size,6);
console.log(JSON.stringify({fixtures:50,providerCalls:0,structuralOnly:true}));
