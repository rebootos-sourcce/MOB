'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {senderRole,allowed}=require('../src/main/ipc/policy');
test('only registered top frame at its exact local URL is trusted',()=>{
 const registry=new WeakMap();
 const frame={url:'file:///app/control/index.html'};
 const wc={mainFrame:frame,isDestroyed:()=>false};
 registry.set(wc,{role:'control',url:frame.url});
 assert.equal(senderRole({sender:wc,senderFrame:frame},registry),'control');
 assert.equal(senderRole({sender:wc,senderFrame:{url:frame.url}},registry),null);
 assert.equal(senderRole({sender:{...wc},senderFrame:frame},registry),null);
 assert.equal(senderRole(null,registry),null);
 frame.url='https://example.invalid';
 assert.equal(senderRole({sender:wc,senderFrame:frame},registry),null);
 frame.url='file:///app/control/index.html'; wc.isDestroyed=()=>true;
 assert.equal(senderRole({sender:wc,senderFrame:frame},registry),null);
});
test('invoke privileges are role scoped and fail closed',()=>{
 assert.equal(allowed('control','invoke','edit:renderOutput'),true);
 assert.equal(allowed('bubble','invoke','settings:get'),true);
 for(const role of ['bubble','recorder','region-picker',null])assert.equal(allowed(role,'invoke','recording:delete'),false);
 assert.equal(allowed('control','invoke','unknown'),false);
});
test('event channels are role scoped',()=>{
 assert.equal(allowed('recorder','send','recorder:chunk'),true);
 assert.equal(allowed('control','send','recorder:chunk'),false);
 assert.equal(allowed('bubble','send','bubble:resize'),true);
 assert.equal(allowed('region-picker','send','region:selected'),true);
 assert.equal(allowed('bubble','send','region:selected'),false);
 assert.equal(allowed('toString','send','recorder:chunk'),false);
});
