'use strict';
const assert=require('node:assert/strict');
const E=require('../engine.js');
const fs=require('node:fs');
const id=E.SRC_IDENTITY;
assert.equal(id.version,'source-identity-1');
for(const phrase of ['lucid','peer','behavior','correction','medical fact','enough evidence'])
 assert(id.statement.includes(phrase),phrase);
assert.deepEqual(E.srcIdentityPlan({move:'vent'}),{version:id.version,quiet:true,direct:false,scoresOnRequest:false});
assert.equal(E.srcIdentityPlan({move:'pass'}).quiet,true);
assert.equal(E.srcIdentityPlan({move:'listen',act:'ask'}).direct,true);
const mirror=fs.readFileSync('atuned_src/engine/source_identity.js','utf8');
assert(!/\b(fetch|document|localStorage)\b/.test(mirror));
console.log('CQAI-008 10/10 identity checks passed');
