'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createWorkspace}=require('../src/main/social/workspace');
const {allowed}=require('../src/main/ipc/policy');
test('social IPC is limited to control and has no send action',()=>{
 for(const c of ['social:accounts','social:inbox','social:mark','social:saveDraft','social:drafts']){
  assert.equal(allowed('control','invoke',c),true);assert.equal(allowed('bubble','invoke',c),false);
 }
 assert.equal(allowed('control','invoke','social:send'),false);
});
test('workspace never accepts renderer owner identity',async()=>{
 const calls=[];
 const db={all:(sql,args)=>{calls.push(args);return [];},get:()=>null,flush:async()=>{}};
 const w=createWorkspace(db,'local-owner');
 w.accounts();w.list({search:'hello'});
 assert.equal(calls[0][0],'local-owner');assert.equal(calls[1][0],'local-owner');
 assert.throws(()=>w.list({ownerId:'another'}),/Invalid/);
 await assert.rejects(()=>w.saveDraft({ownerId:'another'}),/Invalid/);
 await assert.rejects(()=>w.saveDraft({platform:'youtube',accountId:'channel',postId:'post',commentId:'comment',text:'reply'}),/unavailable/);
});
