'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),Module=require('node:module'),fs=require('node:fs');
const original=Module._resolveFilename,voicePath=require.resolve('../src/main/voice');
let result={text:''},final=true;
function fixture(t,{model=true,state='idle'}={}){
 let current=state,commands=[],events=[],freed=0;
 const fakes={electron:{app:{getPath:()=>'/tmp/atune-voice-fixture'}},vosk:{setLogLevel(){},Model:class{free(){freed++;}},Recognizer:class{acceptWaveform(){return final;}result(){return result;}free(){freed++;}}}};
 Module._resolveFilename=function(request,...args){if(Object.hasOwn(fakes,request)){const p='\0fake:'+request;Module._cache[p]={id:p,filename:p,loaded:true,exports:fakes[request]};return p;}return original.call(this,request,...args);};
 const exists=fs.existsSync;fs.existsSync=p=>String(p).includes('vosk-model')?model:exists(p);
 delete require.cache[voicePath];const voice=require('../src/main/voice');
 const arm=()=>voice.init((channel,payload)=>events.push({channel,payload}),{getRecordingState:()=>current,startRecording:()=>commands.push('start'),stopRecording:()=>commands.push('stop'),togglePause:()=>commands.push('toggle'),dropMarker:k=>commands.push(k)});
 t.after(()=>{voice.stop();Module._resolveFilename=original;fs.existsSync=exists;});
 return {voice,arm,commands,events,setState:s=>{current=s;},freed:()=>freed,hear:(text,isFinal=true)=>{result={text};final=isFinal;return voice.processAudio(new Int16Array(512));}};
}
test('explicit single command, exact phrase only, no continuous fallback',async t=>{
 const f=fixture(t);
 assert.equal(f.hear('start recording'),null);await f.arm();
 assert.equal(f.hear('please start recording now'),null);assert.deepEqual(f.commands,[]);
 await f.arm();assert.equal(f.hear('start recording',false),null);assert.equal(f.voice.isEnabled(),true);
 assert.equal(f.hear('start recording'),'start recording');assert.deepEqual(f.commands,['start']);assert.equal(f.voice.isEnabled(),false);
 assert.equal(f.hear('start recording'),null);assert.ok(f.freed()>=4);
});
test('recording state takes precedence and stale commands are canceled',async t=>{
 const f=fixture(t,{state:'recording'});f.voice.setTab('edit');await f.arm();
 assert.equal(f.hear('chapter here'),'chapter here');assert.deepEqual(f.commands,['chapter']);
 await f.arm();assert.equal(f.hear('resume'),null);
 await f.arm();f.setState('paused');assert.equal(f.hear('stop recording'),null);assert.equal(f.voice.isEnabled(),false);
});
test('transcribing cancels listening and never replays; no distribution action',async t=>{
 const f=fixture(t);await f.arm();f.voice.setTranscribing(true);
 assert.equal(f.hear('start recording'),null);await f.arm();assert.equal(f.voice.isEnabled(),false);
 f.voice.setTranscribing(false);assert.deepEqual(f.commands,[]);f.voice.setTab('distribution');await f.arm();assert.equal(f.voice.isEnabled(),false);
});
test('missing model visible, cancellation on tab switch, exact editor command',async t=>{
 const f=fixture(t);f.voice.setTab('edit');await f.arm();
 assert.equal(f.hear('remove filler words'),'remove filler words');assert.ok(f.events.some(e=>e.channel==='voice:editorCommand'&&e.payload.channel==='edit:removeFillers'));
 await f.arm();f.voice.setTab('camera');assert.equal(f.voice.isEnabled(),false);
});
test('missing Vosk model fails closed',async t=>{const f=fixture(t,{model:false});await f.arm();assert.equal(f.voice.isEnabled(),false);assert.match(f.voice.getReason(),/missing/);});
