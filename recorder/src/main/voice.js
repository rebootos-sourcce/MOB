'use strict';
// Explicit, single-utterance voice beta. No automatic startup, wake word,
// background recognizer, or delayed replay. Only committed exact phrases.
const IDLE_COMMANDS=[['start recording','recorder:go']];
const RECORDING_COMMANDS=[
 ['stop recording','recorder:stop'],['chapter here','recorder:markChapter'],
 ['scratch that','recorder:markRetake'],['new take','recorder:markRetake'],['cut that','recorder:markRetake'],
 ['pause','recorder:pause'],['resume','recorder:resume'],['unmute','recorder:setMic'],['mute','recorder:setMic']
];
const EDITING_COMMANDS=[
 ['remove filler words','edit:removeFillers'],['trim silences','edit:trimSilences'],['clean up audio','edit:cleanAudio'],
 ['clean audio','edit:cleanAudio'],['add captions','edit:addCaptions'],['make a clip','edit:makeClip'],['ready to grade','mode:toProduction']
];
const GRADING_COMMANDS=[['normalize audio','edit:cleanAudio'],['export for youtube','production:exportFiles'],['ready to publish','mode:toDistribution']];
const DISTRIBUTING_COMMANDS=[]; // no voice-triggered external sends
let _state='IDLE',_sendControl=null,_callbacks={},_vosk=null,_model=null,_timer=null,_tab='camera',_transcribing=false,_bound=null;
let _reason='Voice off';
const WINDOW_MS=5000;
function getState(){return _state;}
function isEnabled(){return _state==='LISTENING';}
function getReason(){return _reason;}
function state(){return _callbacks.getRecordingState?.()??null;}
function notify(){try{_sendControl?.('voice:listening',isEnabled());}catch(_){}}
function stop(reason='Voice off'){
 if(_timer){clearTimeout(_timer);_timer=null;}
 _state='IDLE';_reason=reason;_bound=null;
 try{_vosk?.free();}catch(_){} _vosk=null;
 try{_model?.free();}catch(_){} _model=null;
 notify();
}
function setTab(tab){
 if(!['camera','edit','production','distribution'].includes(tab))return;
 if(tab!==_tab&&isEnabled())stop('Voice canceled: workspace changed');
 _tab=tab;
}
function setTranscribing(flag){
 _transcribing=flag===true;
 if(_transcribing&&isEnabled())stop('Voice canceled during transcription');
}
function activeCommands(){
 const current=state();
 if(current==='recording'||current==='paused')return RECORDING_COMMANDS;
 if(current!=='idle')return [];
 if(_tab==='edit')return EDITING_COMMANDS;
 if(_tab==='production')return GRADING_COMMANDS;
 if(_tab==='distribution')return DISTRIBUTING_COMMANDS;
 return IDLE_COMMANDS;
}
async function init(sendControl,callbacks){
 if(isEnabled())stop();
 _sendControl=sendControl;_callbacks=callbacks||{};
 if(_transcribing||!activeCommands().length){stop('Voice unavailable in this state');return;}
 try{
  const vosk=require('vosk');const {app}=require('electron');const path=require('node:path');
  const modelPath=path.join(app.getPath('userData'),'vosk-model');
  if(!require('node:fs').existsSync(modelPath)){stop('Local Vosk model missing');return;}
  vosk.setLogLevel(-1);
  _model=new vosk.Model(modelPath);
  _vosk=new vosk.Recognizer({model:_model,sampleRate:16000});
  _bound={tab:_tab,state:state()};_state='LISTENING';_reason='Listening for one command';
  _timer=setTimeout(()=>stop('Voice timed out'),WINDOW_MS);_timer.unref?.();notify();
 }catch(_){stop('Local voice recognizer unavailable');}
}
function match(text){
 if(typeof text!=='string'||text.length>120)return null;
 const phrase=text.toLowerCase().trim().replace(/\s+/g,' ');
 const entry=activeCommands().find(([p])=>p===phrase);
 if(!entry)return null;
 const channel=entry[1],current=state();
 if(channel==='recorder:pause'&&current!=='recording'||channel==='recorder:resume'&&current!=='paused')return null;
 return {phrase,channel};
}
function processAudio(frame){
 if(!isEnabled()||!_vosk||_transcribing)return null;
 if(!_bound||_bound.tab!==_tab||_bound.state!==state()){stop('Voice canceled: recording state changed');return null;}
 if(!(frame instanceof Int16Array)||frame.length!==512){stop('Invalid voice frame');return null;}
 let command;
 try{
  if(!_vosk.acceptWaveform(Buffer.from(frame.buffer,frame.byteOffset,frame.byteLength)))return null;
  const raw=_vosk.result(),final=typeof raw==='string'?JSON.parse(raw):raw;
  command=match(final?.text);
 }catch(_){stop('Voice recognition failed');return null;}
 stop(command?'Voice command recognized':'No exact command recognized');
 if(!command)return null;
 const {phrase,channel}=command;
 const payload=channel==='recorder:setMic'?{enabled:phrase==='unmute'}:{};
 if(channel==='recorder:go')_callbacks.startRecording?.();
 else if(channel==='recorder:stop')_callbacks.stopRecording?.();
 else if(channel==='recorder:pause'||channel==='recorder:resume')_callbacks.togglePause?.();
 else if(channel==='recorder:setMic')_callbacks.setMic?.(payload.enabled);
 else if(channel==='recorder:markChapter')_callbacks.dropMarker?.('chapter');
 else if(channel==='recorder:markRetake')_callbacks.dropMarker?.('retake');
 else _sendControl?.('voice:editorCommand',{channel});
 return phrase;
}
module.exports={init,processAudio,stop,getState,isEnabled,getReason,setTab,setTranscribing,IDLE_COMMANDS,RECORDING_COMMANDS,EDITING_COMMANDS,GRADING_COMMANDS,DISTRIBUTING_COMMANDS};
