// Local playback controller. Caller supplies a local media element and blob URL.
export function createAudiobookPlayer(media,{revoke=()=>{}}={}){
 let chapters=[],url=null,disposed=false,resumeAt=0;
 const active=()=>{if(disposed)throw Error('Player disposed')};
 const stop=()=>{const previous=url;url=null;chapters=[];resumeAt=0;try{media.pause();media.removeAttribute('src');media.load()}finally{if(previous)revoke(previous)}};
 const ready=()=>{if(!url||!Number.isFinite(media.duration)||media.duration<=0||chapters.length!==4||chapters[3]>=media.duration)throw Error('Audio not ready or chapter markers exceed duration')};
 return {
 load(source,markers){active();if(typeof source!=='string'||!source.startsWith('blob:'))throw Error('Local audio required');
 if(!Array.isArray(markers)||markers.length!==4||markers.some((v,i)=>!Number.isFinite(v)||v<0||(i===0?v!==0:v<=markers[i-1])))throw Error('Four ordered chapter markers required');
 if(source===url){media.pause();chapters=[...markers];media.currentTime=0;return;}
 stop();url=source;chapters=[...markers];media.src=source;media.load();},
 play(){active();ready();return media.play()},
 pause(){active();if(Number.isFinite(media.currentTime))resumeAt=media.currentTime;media.pause()},
 resume(){active();ready();media.currentTime=Math.max(0,Math.min(Number.isFinite(resumeAt)?resumeAt:0,media.duration));return media.play()},
 seek(seconds){active();if(!Number.isFinite(seconds))throw Error('Invalid seek');ready();media.currentTime=Math.max(0,Math.min(seconds,media.duration))},
 chapter(index){active();if(!Number.isInteger(index)||index<0||index>=chapters.length)throw Error('Invalid chapter');ready();media.currentTime=chapters[index]},
 speed(value){active();if(!Number.isFinite(value)||value<0.5||value>2)throw Error('Invalid speed');media.playbackRate=value},
 volume(value){active();if(!Number.isFinite(value)||value<0||value>1)throw Error('Invalid volume');media.volume=value},
 clear(){active();stop()},
 dispose(){if(!disposed){disposed=true;stop()}}
 };
}
