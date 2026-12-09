'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {channels,handoffUrl}=require('../src/main/social/channel-capabilities');
const {allowed}=require('../src/main/ipc/policy');
test('all six channels expose explicit unqualified states and no owner approval',()=>{
 const rows=channels();assert.equal(rows.length,6);
 assert.equal(new Set(rows.map(x=>x.platform)).size,6);
 assert.ok(rows.every(x=>!x.ownerApproved&&x.publish!=='supported'&&x.reply!=='supported'));
 assert.ok(rows.filter(x=>x.platform!=='youtube').every(x=>x.integration==='manual_only'));
 assert.ok(rows.every(x=>!Object.hasOwn(x,'manualUrl')));
});
test('manual handoff uses fixed provider origins, no arbitrary URL or transfer',()=>{
 assert.equal(handoffUrl('tiktok'),'https://www.tiktok.com/');
 for(const input of ['https://evil.test','constructor','__proto__','youtube?token=x',null])assert.throws(()=>handoffUrl(input),/Unknown/);
 for(const channel of channels())assert.equal(new URL(handoffUrl(channel.platform)).protocol,'https:');
 assert.equal(allowed('control','invoke','social:openManualChannel'),true);
 assert.equal(allowed('bubble','invoke','social:openManualChannel'),false);
 assert.equal(allowed('control','invoke','social:send'),false);
});
