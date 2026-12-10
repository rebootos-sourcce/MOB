// CL04 — drive the REAL createAudiobookPlayer through its offline controls
// (load, play, pause, resume, seek, chapter, speed, volume, clear, dispose)
// with a mock transport and synthetic local-blob source. No provider, no
// network, no generated audio, no autoplay. Optional feature, separate from the
// text MVP. Verifies resume returns to the last paused position.
import {createAudiobookPlayer} from './audiobook-player.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const passed=[];const check=(label,ok)=>{assert.ok(ok,label);passed.push(label)};

const source=readFileSync(new URL('./audiobook-player.mjs',import.meta.url),'utf8');
check('player has no provider/network/speech/autoplay path',
  !/\b(fetch|XMLHttpRequest|speechSynthesis|WebSocket|sendBeacon|autoplay)\b/.test(source));

// Mock transport: a minimal media element with real numeric state. load() makes
// metadata (duration) available, as a real <audio> would after loadedmetadata.
function mockMedia(){
  return {src:'',currentTime:0,duration:NaN,playbackRate:1,volume:1,paused:true,plays:0,loads:0,
    play(){this.paused=false;this.plays++;return Promise.resolve()},
    pause(){this.paused=true},
    load(){this.loads++;this.duration=40},
    removeAttribute(n){if(n==='src')this.src=''}};
}
let revoked=[];
const media=mockMedia();
const player=createAudiobookPlayer(media,{revoke:u=>revoked.push(u)});

// A chapter marker per the four channels; synthetic local blob only.
assert.throws(()=>player.load('https://x/audio.mp3',[0,10,20,30]));check('non-local source rejected',true);
assert.throws(()=>player.load('blob:synthetic',[0,10,20]));check('needs four ordered markers',true);
assert.throws(()=>player.load('blob:synthetic',[0,10,10,30]));check('markers must be strictly ordered',true);

player.load('blob:synthetic',[0,10,20,30]);
check('loads a synthetic local blob with four chapter markers',media.src==='blob:synthetic'&&media.loads>=1&&media.duration===40);

check('play starts playback from the current position',(player.play(),!media.paused&&media.plays===1));
media.currentTime=7;                                   // simulate playback progress
check('pause stops and records the resume position',(player.pause(),media.paused));
media.currentTime=25;                                  // user scrubs elsewhere while paused
check('resume returns to the last paused position and plays',(player.resume(),media.currentTime===7&&!media.paused&&media.plays===2));

player.seek(18);check('seek moves to an in-bounds time',media.currentTime===18);
player.seek(999);check('seek clamps to duration',media.currentTime===40);
player.seek(-5);check('seek clamps to zero',media.currentTime===0);

player.chapter(2);check('chapter jumps to its marker',media.currentTime===20);
assert.throws(()=>player.chapter(4));check('invalid chapter rejected',true);

player.speed(1.5);check('speed sets a valid playback rate',media.playbackRate===1.5);
assert.throws(()=>player.speed(3));check('speed above 2x rejected',true);
assert.throws(()=>player.speed(0.4));check('speed below 0.5x rejected',true);

player.volume(0.5);check('volume sets a valid level',media.volume===0.5);
assert.throws(()=>player.volume(2));check('volume above 1 rejected',true);

// resume position resets when a new source is loaded.
media.currentTime=12;player.pause();
player.load('blob:synthetic-2',[0,8,16,24]);
check('loading a new source revokes the previous blob and resets state',revoked.includes('blob:synthetic')&&media.src==='blob:synthetic-2');
player.play();media.currentTime=3;player.pause();media.currentTime=30;player.resume();
check('resume after a new load uses the new source position, not the old one',media.currentTime===3);

player.clear();check('clear stops and releases the current blob',media.src===''&&revoked.includes('blob:synthetic-2'));
player.dispose();
assert.throws(()=>player.play());check('disposed player rejects further control',true);

console.log(JSON.stringify({passed:passed.length,checks:passed,provider:'none',audio:'mock transport, not generated'},null,2));
