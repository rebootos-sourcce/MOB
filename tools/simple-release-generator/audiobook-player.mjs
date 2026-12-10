// Local playback controller. Caller supplies a local media element and blob URL.
export function createAudiobookPlayer(media,{revoke=()=>{}}={}){
 let chapters=[],url=null,disposed=false;
 const active=()=>{if(disposed)throw Error('Player disposed')};
 const stop=()=>{media.pause();media.removeAttribute('src');media.load();if(url)revoke(url);url=null;chapters=[]};
 return {
 load(source,markers){active();if(typeof source!=='string'||!source.startsWith('blob:'))throw Error('Local audio required');
 if(!Array.isArray(markers)||markers.length!==4||markers.some((v,i)=>!Number.isFinite(v)||v<0||(i===0?v!==0:v<=markers[i-1])))throw Error('Four ordered chapter markers required');
 if(source===url){media.pause();chapters=[...markers];media.currentTime=0;return;}
 stop();url=source;chapters=[...markers];media.src=source;media.load();},
 play(){active();if(!url)throw Error('No audio loaded');return media.play()},
 pause(){active();media.pause()},
 seek(seconds){active();if(!url||!Number.isFinite(seconds)||!Number.isFinite(media.duration))throw Error('Audio not ready');media.currentTime=Math.max(0,Math.min(seconds,media.duration))},
 chapter(index){active();if(!Number.isInteger(index)||index<0||index>=chapters.length)throw Error('Invalid chapter');if(!url||!Number.isFinite(media.duration)||chapters[index]>=media.duration)throw Error('Chapter unavailable');media.currentTime=chapters[index]},
 speed(value){active();if(!Number.isFinite(value)||value<0.5||value>2)throw Error('Invalid speed');media.playbackRate=value},
 volume(value){active();if(!Number.isFinite(value)||value<0||value>1)throw Error('Invalid volume');media.volume=value},
 dispose(){if(!disposed){stop();disposed=true}}
 };
}
