'use strict';
const assert=require('node:assert/strict');
const E=require('../engine.js');
const words='What does it mean?';
const quiet=E.srcConversationRoute('journal','No more questions.',{facts:{said:true,move:'pass',consent:'no'}});
assert.equal(quiet.identityVersion,E.SRC_IDENTITY.version);
assert.equal(quiet.modelEligible,false);
assert.equal(quiet.act,'decline_question');
assert.deepEqual(quiet.claims,[]);
const scoped={cascade:null,pages:[{reg:'what',segments:[{kind:'mine',text:'The reading links a selected pattern.',src:['r.sabs:Selected']},{kind:'model',text:'A link is not proof of a cause.',src:[]}]}]};
const seen=E.srcConversationRoute('insight',words,{context:scoped,safe:false});
assert.equal(seen.identityVersion,quiet.identityVersion);
assert.equal(seen.act,'explain');
assert.equal(seen.modelEligible,false);
assert.deepEqual(seen.answer.segments,scoped.pages[0].segments);
// CQAI-006: claims is the same segments, renamed, never a second evidence
// system. Each claim cites exactly what its own segment already cited.
assert.deepEqual(seen.claims,[{text:'The reading links a selected pattern.',evidenceIds:['r.sabs:Selected']},{text:'A link is not proof of a cause.',evidenceIds:[]}]);
const missing=E.srcConversationRoute('insight','Tell me what happened in my journal.',{context:scoped,safe:false});
assert.equal(missing.answer,null);
assert.equal(missing.reason,'unsupported_claim');
assert.deepEqual(missing.claims,[]);
assert.equal(E.srcConversationRoute('insight',words,{context:scoped,safe:true}).answer,null);
assert.deepEqual(E.srcConversationRoute('insight',words,{context:scoped,safe:true}).claims,[]);
assert.equal(E.srcConversationRoute('unexpected',words,{}).reason,'route_ineligible');
assert.deepEqual(E.srcConversationRoute('unexpected',words,{}).claims,[]);
// srcClaimsOf directly: never fabricates an id, never drops a real one,
// and is the identity map on a well-formed answer.
assert.deepEqual(E.srcClaimsOf(null),[]);
assert.deepEqual(E.srcClaimsOf({segments:null}),[]);
assert.deepEqual(E.srcClaimsOf({segments:[{text:'x',src:['a','b']},{text:'y'}]}),[{text:'x',evidenceIds:['a','b']},{text:'y',evidenceIds:[]}]);
console.log('CQAI-010 16/16 shared route checks passed');
