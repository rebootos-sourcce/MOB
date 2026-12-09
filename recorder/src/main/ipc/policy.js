'use strict';
// Main-process role and exact main-frame URL checks; no renderer-supplied role.
const CONTROL=new Set(["settings:get","settings:set","hotkeys:getConflicts","state:get","sources:list","region:pick","codecs:list","shapes:list","recording:start","recording:stop","recording:togglePause","recording:dropMarker","mic:set","bubble:toggle","bubble:contextMenu","dialog:chooseSaveDir","permissions:get","permissions:openSettings","shell:openPath","shell:showItemInFolder","window:minimize","window:close","waveform:load","captions:export","recording:delete","library:reconcile","library:relink","library:exportAll","library:exportRecording","library:importBundle","db:backupNow","db:listBackups","app:getUserDataPath","app:getVersion","diagnostics:bundle","db:query","db:mutate","db:deviceId","edit:applyCuts","edit:loadEdl","edit:undo","edit:canUndo","edit:remapTimestamp","edit:createClip","edit:renderOutput","edit:studioSound","production:assemble","production:regenerateField","production:exportFiles","cf:getConfig","cf:setConfig","sync:prepare","sync:distribution","sync:cancel","distributions:delete","transcription:start","transcription:cancel","voice:init","voice:stop","voice:state","voice:frame","voice:setTab","voice:setTranscribing","social:accounts","social:channelCapabilities","social:openManualChannel","social:readPilotStatus","social:connectYouTubeRead","social:syncYouTubeVideo","social:disconnectYouTubeRead","social:inbox","social:mark","social:saveDraft","social:drafts","social:insights"]);
const BUBBLE=new Set(["settings:get","state:get","bubble:contextMenu","bubble:toggle"]);
const SEND=Object.freeze(Object.fromEntries(Object.entries({"bubble":["bubble:resize"],"recorder":["recorder:chunk","recorder:state","recorder:done","recorder:micLevel","log:recorder"],"region-picker":["region:cancelled","region:selected"]}).map(([k,v])=>[k,new Set(v)])));
function senderRole(event,registry){
  if(!event||!event.sender||!event.senderFrame)return null;
  const entry=registry.get(event.sender);
  if(!entry||event.sender.isDestroyed()||event.senderFrame!==event.sender.mainFrame||event.senderFrame.url!==entry.url)return null;
  return entry.role;
}
function allowed(role,kind,channel){
  if(typeof channel!=="string")return false;
  if(kind==="invoke")return role==="control"?CONTROL.has(channel):role==="bubble"?BUBBLE.has(channel):false;
  if(kind==="send"&&Object.hasOwn(SEND,role))return SEND[role].has(channel);
  return false;
}
module.exports={senderRole,allowed};
