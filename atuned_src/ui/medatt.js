/* ============================================================
   ATTENTION TRAINING, the sound. Moved from the owner's Attention Studio
   (train) on 26 December, on his words: "for the attention training tools,
   like all that, just lift that whole thing", and "Keep the 8D stereo. Keep
   all of the tech." What is between PORTED and END is that file's own code,
   so it keeps its names and its density and lives inside this one function,
   where ctx, bus and session cannot meet ours: live placing around the head,
   sounds that move and pass, first reflections off the place's surfaces,
   sounds heard through a wall, the room's echo, distance, the air around,
   and the planner that keeps every target audible. The cue schedule is
   medTraining (engine/meditation.js) and the spoken guide is the app's own
   voice (medSay), with the symbols alone when the voice is off.

   Recordings come from sound/ (MED_CLIPS). To swap one, put the new file
   there under the same name, or change the name in MED_CLIPS.
   ============================================================ */
var MEDT={on:false, paused:false, o:null, session:null, cue:-1, target:'', phase:'focus', el:0, loading:false, speaking:false};
var MEDATT=(function(){
const MEDBEDS=new Set(['wind','rain','water','insect','clock','fan']);
const TARGET_DELAY=MED_CUE_WAIT;
const LIBRARY=new Map();
let ctx=null,master=null,bus=null,toneBus=null,reverbSend=null,reverbReturn=null,convolver=null,session=null,t0=0,playing=[],plan=[],planIndex=0,timer=0,ambientNodes=[],tones=[],ticket=0,prev=null,toneOut=null;
/* PORTED */
function makePlan(s, library){
 const r=medRng(s.seed^0x9e3779b9),start=s.mode==='prelude'?30:0,events=[];
 const newEvent=(source,t,previous)=>{const pool=library.get(source.name)||[];if(!pool.length)throw Error('Missing '+source.name);let i=Math.floor(r()*pool.length);if(pool.length>1&&i===previous)i=(i+1)%pool.length;const clip=pool[i],bed=MEDBEDS.has(source.name),length=clip.buffer.duration;let duration=bed?Math.min(length,18+r()*15):Math.min(length,source.name==='car'?24:16);let offset=bed?Math.max(0,r()*(length-duration)):0;return {name:source.name,t,duration,offset,clip:i,gain:.8+r()*.18,bed};};
 for(const [i,source] of s.sources.entries()){
   let t=start+i*.22+r()*.35,previous=-1;while(t<s.total){let e=newEvent(source,t,previous);events.push(e);previous=e.clip;t+=e.bed?Math.max(.2,e.duration-Math.min(.45,e.duration*.15)):e.duration+3+r()*7;}
 }
 // Ensure a target has a useful audible window. Move a nearby future event, or add a separate event only where there is no same-source overlap.
 for(let i=0;i<s.cues.length;i++){const c=s.cues[i];if(!c.target)continue;let end=s.cues[i+1]?.t??s.total,lo=c.t+TARGET_DELAY,hi=end-.12; if(hi<=lo)continue;
  const own=events.filter(e=>e.name===c.target);if(own.some(e=>Math.min(e.t+e.duration,hi)-Math.max(e.t,lo)>=.12))continue;
  let at=lo,source=s.sources.find(x=>x.name===c.target);const prev=own.filter(x=>x.t<at).sort((a,b)=>b.t-a.t)[0];if(!MEDBEDS.has(c.target)&&prev)at=Math.max(at,prev.t+prev.duration+.001);let e=newEvent(source,at,prev?.clip);let future=own.filter(x=>x.t>=lo).sort((a,b)=>a.t-b.t)[0];
  if(future&&future.t<at+e.duration+.3){future.t=at;}else events.push(e);
 }
 // Measured activity guard: a scheduled file is not necessarily an audible sound.
 // Only repair one-shot cue windows that contain too little actual signal.
 // The baseline scheduler still works with duration-only test fixtures.
 const floor=.0032,step=.05,minActive=.1;
 const signalIn=(e,lo,hi)=>{const clip=library.get(e.name)?.[e.clip];if(!clip?.frames)return null;let active=0,a=Math.max(e.t,lo),b=Math.min(e.t+e.duration,hi);for(let t=a;t+step<=b+1e-9;t+=step){if(clip.frames[Math.floor((t-e.t+e.offset)/step)]>=floor)active+=step;}return active;};
 const repairWindows=s.cues.flatMap((c,i)=>c.target?[{target:c.target,lo:c.t+TARGET_DELAY,hi:(s.cues[i+1]?.t??s.total)-.12,stagger:0}]:[]);
 const divided=s.cues.find(c=>c.phase==='Divided attention');
 if(divided)for(const [i,source] of s.sources.entries())repairWindows.push({target:source.name,lo:divided.t+TARGET_DELAY,hi:s.total-.12,stagger:i*.31});
 for(const c of repairWindows){
   if(MEDBEDS.has(c.target))continue;
   const pool=library.get(c.target);if(!pool?.length||pool.some(x=>!x.frames))continue;
   const {lo,hi}=c;
   if(hi-lo<.3)continue;
   const active=events.filter(e=>e.name===c.target).reduce((sum,e)=>sum+(signalIn(e,lo,hi)||0),0);
   if(active>=minActive-1e-9)continue;
   const t=lo+.05+Math.min(c.stagger||0,Math.max(0,hi-lo-1.3)),space=Math.min(1.15,hi-t-.02),options=[];
   for(let k=0;k<pool.length;k++){
     const clip=pool[k];let f=clip.frames;
     // Pick original contiguous audio, not repeated or fabricated samples.
     const maxDuration=Math.min(space,clip.buffer.duration);
     if(maxDuration<.15)continue;
     const count=Math.floor(maxDuration/step);
     for(let j=0;j+count<=f.length;j++){
       if(j%4!==0&&j!==0)continue;
       let n=0;for(let k2=j;k2<j+count;k2++)if(f[k2]>=floor)n++;
       if(n<4)continue;
       const offset=j*step,duration=Math.min(maxDuration,clip.buffer.duration-offset);
       const e={name:c.target,t,duration,offset,clip:k,gain:.86,bed:false};
       if(duration>.15&&signalIn(e,lo,hi)>=.15-1e-9)options.push(e);
     }
   }
   if(!options.length)continue;
   const e=options[Math.floor(r()*options.length)],end=e.t+e.duration;
   // Keep every other source and both non-overlapping portions of this source.
   // Repairs occur inside the current cue window, preserving earlier/later cues.
   for(let j=events.length-1;j>=0;j--){const a=events[j];if(a.name!==e.name||a.t>=end||a.t+a.duration<=e.t)continue;
     events.splice(j,1);const before=e.t-a.t,after=a.t+a.duration-end;
     if(before>.08)events.push({...a,duration:before});
     if(after>.08)events.push({...a,t:end,offset:a.offset+end-a.t,duration:after});
   }
   events.push(e);
 }
 return events.sort((a,b)=>a.t-b.t).map(e=>({...e,duration:Math.min(e.duration,s.total-e.t)})).filter(e=>e.duration>.08);
}
function bedFadeCurve(peak,fadeIn){return Float32Array.from({length:33},(_,i)=>peak*(fadeIn?Math.sin(i/32*Math.PI/2):Math.cos(i/32*Math.PI/2)));}
// Room and distance engine. Each scene is a place with its own surfaces and echo, and each sound has a staged
// position in it: real distance, height, movement, and sounds beyond a wall. Coordinates in metres, listener at
// the origin facing -z, x to the right, y up.
const SOUND_SPEED=343,LITE=(()=>{try{return matchMedia('(pointer: coarse)').matches||(navigator.hardwareConcurrency||8)<=4;}catch{return false;}})();
const ROOMS={
 street:{surfaces:[{axis:0,at:-7,refl:.5,lp:4500},{axis:0,at:10,refl:.5,lp:4500},{axis:1,at:-1.6,refl:.3,lp:3000}],scatter:[],late:{rt:[1,.8,.4],pre:.03,level:.16,distPower:.5,flutter:{period:17/343,decay:.55,count:6}},beds:['wind'],speakers:[[45,12],[135,12],[225,12],[315,12],[0,58],[180,58]],jitter:true},
 nature:{surfaces:[{axis:1,at:-1.6,refl:.25,lp:2500}],scatter:[[-3,.2,-6],[5,1,-2],[2,.3,6]],late:{rt:[.9,1.1,.6],pre:.06,level:.1,distPower:.6},beds:['wind','insect'],speakers:[[45,12],[135,12],[225,12],[315,12],[0,58],[180,58]],jitter:true},
 interior:{surfaces:[{axis:0,at:-2.3,refl:.7,lp:6000},{axis:0,at:3,refl:.7,lp:6000},{axis:2,at:-2.6,refl:.7,lp:6000},{axis:2,at:1.6,refl:.7,lp:6000},{axis:1,at:1.4,refl:.6,lp:5000}],scatter:[],late:{rt:[.5,.45,.3],pre:.012,level:.42,distPower:0},beds:['rain'],speakers:[[320,12],[40,12],[180,55]],jitter:false}
};
// level is loudness at one metre: far sounds are loud at the source, as in life. occluded is the cutoff of the wall or window in the way.
const STAGE={
 street:{dog:{pos:[-6,-.4,-9],level:3.35},hammer:{pos:[7.5,2.4,-3.5],level:5.2},car:{pass:{y:-1,z:-6.5},level:3.7},bird:{pos:[2.5,6.5,1.5],level:4.4},wind:{multi:[[8,3,6],[-6,4,7]],level:3},bell:{path:[[10,-.5,2.8],[-10,-.5,2.8]],level:3.1},steps:{path:[[-2.6,-1.5,-8],[-2.6,-1.5,5]],level:4},rain:{multi:[[-4,5,-3],[5,5,2],[0,6,6]],level:2.5}},
 nature:{bird:{pos:[3.5,5.5,-4],level:3.9},water:{pos:[-4.5,-1.3,-3.5],level:2.4},wind:{multi:[[-6,7,-5],[7,8,2],[0,9,8]],level:3.2},frog:{pos:[1.6,-1.4,2.2],level:1.7},insect:{multi:[[5,-1.4,4],[-5.5,-1.4,5],[.5,-1.4,-8]],level:2.4},rain:{multi:[[-3,6,-4],[4,6,3],[-1,7,7]],level:3.4},owl:{pos:[-7,8,9],level:4.4},wood:{path:[[6,-1.4,-4],[3,-1.4,1]],level:4}},
 interior:{clock:{pos:[2.8,.5,-1.2],level:1.25},fan:{pos:[-1.6,1.25,-2],level:.6},hammer:{pos:[6.5,.3,-1],level:2.6,occluded:700},bell:{path:[[-4.2,-.6,-3.5],[-4.2,-.6,2.5]],level:6.5,occluded:2600},steps:{path:[[-4,-1.3,-4.2],[4.5,-1.3,-4.2]],level:4.6,occluded:1500},water:{pos:[4.5,-1.2,3.5],level:2.2,occluded:2200},keys:{pos:[.7,-.45,-.8],level:.98},knock:{pos:[-1.2,0,1.5],level:1.07}}
};
// Background air. ring layers come from around the listener, top layers from overhead. The air mix is the fallback
// when every candidate recording is also a focus target in this session: a low wash that cannot be mistaken for one.
const BED_MIX={
 wind:{clip:'wind',level:.06,send:.12,layers:[{where:'ring',g:.55,lp:1800},{where:'ring',g:.45,hp:500,lp:5500,drift:.55},{where:'top',g:.3,hp:2800,drift:.6}]},
 insect:{clip:'insect',level:.25,send:.06,layers:[{where:'ring',g:.6,hp:1200,drift:.4}]},
 rain:{clip:'rain',prefer:'869849',level:.16,send:.2,layers:[{where:'ring',g:.6,lp:1100},{where:'top',g:.4,lp:650}]},
 air:{clip:'wind',level:.08,send:.1,layers:[{where:'ring',g:.6,lp:500}]}
};
let stage=null,roomKey='';const roomIRs=new Map();
const dist3=p=>Math.hypot(p[0],p[1],p[2]),lerp3=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u],mirror3=(p,s)=>{const q=p.slice();q[s.axis]=2*s.at-p[s.axis];return q;};
const airCutoff=d=>20000/(1+d/18);
function bedFor(s){const have=new Set(s.sources.map(x=>x.name)),free=ROOMS[s.scene].beds.find(n=>!have.has(n));return BED_MIX[free||'air'];}
// One layout per session seed: the scene may be mirrored left to right, and outdoor sounds shift a little, so no two sessions are identical.
function buildStage(s){
 const r=medRng(s.seed^0x51f15e),room=ROOMS[s.scene],flip=r()<.5,fx=p=>flip?[-p[0],p[1],p[2]]:p.slice(),src={};
 for(const x of s.sources){const base=STAGE[s.scene][x.name],sp={level:base.level,occluded:base.occluded||0};
  if(base.pos){let p=fx(base.pos);if(room.jitter&&!base.occluded){const a=(r()*2-1)*.14,k=.92+r()*.16,c=Math.cos(a),n=Math.sin(a);p=[(p[0]*c-p[2]*n)*k,p[1],(p[0]*n+p[2]*c)*k];}sp.pos=p;}
  if(base.path)sp.path=base.path.map(fx);
  if(base.multi)sp.multi=base.multi.map(fx);
  if(base.pass)sp.pass={y:base.pass.y,z:base.pass.z,dir:flip?-1:1};
  src[x.name]=sp;}
 return{scene:s.scene,late:room.late,surfaces:room.surfaces.map(f=>f.axis===0&&flip?{...f,at:-f.at}:f),scatter:room.scatter.map(fx),speakers:room.speakers.map(([az,el])=>[flip?360-az:az,el]),src,bed:bedFor(s)};
}
// Late echo of the place. Left and right come from independent noise so the tail surrounds the listener, and three
// bands decay at their own rates. Energy-normalised, so late.level is the echo level.
function makeLateIR(context,spec){
 const rate=context.sampleRate,rt=spec.rt,total=Math.ceil((Math.max(rt[0],rt[1],rt[2])*1.25+spec.pre)*rate),pre=Math.floor(spec.pre*rate),ir=context.createBuffer(2,total,rate);
 const exp=Math.exp,kLow=1-exp(-2*Math.PI*300/rate),kHigh=1-exp(-2*Math.PI*3000/rate),rise=Math.floor(.02*rate),gl=1.6,gh=.8;
 for(let ch=0;ch<2;ch++){
  const d=ir.getChannelData(ch),noise=medRng(1000+ch*7919),dl=exp(-6.91/(rt[0]*rate)),dm=exp(-6.91/(rt[1]*rate)),dh=exp(-6.91/(rt[2]*rate));
  let a=0,b=0,el=1,em=1,eh=1,ss=0;
  // Hot loops: only locals inside, no property lookups per sample.
  for(let i=pre;i<total;i++){
   const w=noise()*2-1,k=i-pre,on=k<rise?k/rise:1;a+=kLow*(w-a);b+=kHigh*(w-b);
   d[i]=on*(a*el*gl+(b-a)*em+(w-b)*eh*gh);el*=dl;em*=dm;eh*=dh;
  }
  // Discrete slap between two facing walls.
  if(spec.flutter){const f=spec.flutter;for(let k=1;k<=f.count;k++){const idx=pre+Math.floor(k*f.period*rate*(ch?1.03:1));if(idx<total)d[idx]+=(k%2===ch?1:.45)*Math.pow(f.decay,k)*6;}}
  for(let i=pre;i<total;i++){const v=d[i];ss+=v*v;}
  const norm=ss>0?1/Math.sqrt(ss):0;for(let i=pre;i<total;i++)d[i]*=norm;
 }
 return ir;
}
function useRoom(){
 if(roomKey!==stage.scene){let ir=roomIRs.get(stage.scene);if(!ir){ir=makeLateIR(ctx,stage.late);roomIRs.set(stage.scene,ir);}
  const next=ctx.createConvolver();next.buffer=ir;reverbSend.disconnect();if(convolver)convolver.disconnect();reverbSend.connect(next);next.connect(reverbReturn);convolver=next;roomKey=stage.scene;}
 reverbReturn.gain.value=stage.late.level;
}
function hrtfPanner(rolloff){const p=ctx.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1;p.rolloffFactor=rolloff;p.maxDistance=10000;return p;}
function setPath(p,from,to,t,dur,moving){p.positionX.setValueAtTime(from[0],t);p.positionY.setValueAtTime(from[1],t);p.positionZ.setValueAtTime(from[2],t);if(moving){p.positionX.linearRampToValueAtTime(to[0],t+dur);p.positionY.linearRampToValueAtTime(to[1],t+dur);p.positionZ.linearRampToValueAtTime(to[2],t+dur);}}
// A value that depends on distance along a straight path, followed in short straight segments.
function medFollow(param,valueAt,t,dur,moving){param.setValueAtTime(valueAt(0),t);if(!moving)return;for(let k=1;k<=12;k++)param.linearRampToValueAtTime(valueAt(k/12),t+dur*k/12);}
// When a pass-by recording is loudest, so the staged car is closest at that moment.
function loudest(clip,offset,duration){const f=clip.frames,step=.05;if(!f||!f.length)return duration/2;const i0=Math.floor(offset/step),i1=Math.min(f.length,Math.floor((offset+duration)/step)),w=20;let best=-1,at=duration/2,sum=0;for(let i=i0;i<i1;i++){sum+=f[i];if(i-w>=i0)sum-=f[i-w];if(i-i0>=w-1&&sum>best){best=sum;at=(i-w/2)*step-offset;}}return Math.max(duration*.15,Math.min(duration*.85,at));}
function voice(buffer,sp,from,to,t,dur,peak,o){
 const moving=from[0]!==to[0]||from[1]!==to[1]||from[2]!==to[2],at=u=>lerp3(from,to,u),n=ctx.createBufferSource(),g=ctx.createGain(),nodes=[n,g];n.buffer=buffer;
 const fade=Math.min(o.bed?.45:.05,dur/3);
 if(o.bed){g.gain.setValueCurveAtTime(bedFadeCurve(peak,true),t,fade);g.gain.setValueCurveAtTime(bedFadeCurve(peak,false),t+dur-fade,fade);}
 else{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+fade);g.gain.setValueAtTime(peak,t+dur-fade);g.gain.linearRampToValueAtTime(0,t+dur);}
 n.connect(g);let feed=g;
 if(sp.occluded){const wall=ctx.createBiquadFilter();wall.type='lowpass';wall.frequency.value=sp.occluded;wall.Q.value=.5;g.connect(wall);feed=wall;nodes.push(wall);}
 // Direct sound: level falls with distance, and air takes the top off far sounds.
 const air=ctx.createBiquadFilter(),direct=hrtfPanner(1);air.type='lowpass';air.Q.value=.5;medFollow(air.frequency,u=>airCutoff(dist3(at(u))),t,dur,moving);setPath(direct,from,to,t,dur,moving);feed.connect(air);air.connect(direct);direct.connect(bus);nodes.push(air,direct);
 if(!sp.occluded&&o.reflections>0){
  // First reflections off this place's nearest surfaces: later, quieter, duller, and from the mirrored direction.
  const mid=at(.5),picked=stage.surfaces.map(f=>({f,score:f.refl/Math.max(.5,dist3(mirror3(mid,f)))})).sort((a,b)=>b.score-a.score).slice(0,o.reflections);
  for(const{f}of picked){const i0=mirror3(from,f),i1=mirror3(to,f),delay=ctx.createDelay(.6),rg=ctx.createGain(),lp=ctx.createBiquadFilter(),pn=hrtfPanner(1);
   medFollow(delay.delayTime,u=>Math.min(.59,Math.max(0,(dist3(lerp3(i0,i1,u))-dist3(at(u)))/SOUND_SPEED)),t,dur,moving);rg.gain.value=f.refl;lp.type='lowpass';lp.frequency.value=f.lp;lp.Q.value=.5;setPath(pn,i0,i1,t,dur,moving);
   feed.connect(delay);delay.connect(rg);rg.connect(lp);lp.connect(pn);pn.connect(bus);nodes.push(delay,rg,lp,pn);}
  // A tree trunk returns a faint, bright echo from where it stands.
  if(o.scatter&&stage.scatter.length){const tree=stage.scatter.reduce((a,b)=>dist3([b[0]-mid[0],b[1]-mid[1],b[2]-mid[2]])<dist3([a[0]-mid[0],a[1]-mid[1],a[2]-mid[2]])?b:a),reach=dist3([tree[0]-from[0],tree[1]-from[1],tree[2]-from[2]]),delay=ctx.createDelay(.6),sg=ctx.createGain(),hp=ctx.createBiquadFilter(),pn=hrtfPanner(1);
   delay.delayTime.value=Math.min(.59,Math.max(0,(reach+dist3(tree)-dist3(from))/SOUND_SPEED));sg.gain.value=.3*Math.min(1,3/Math.max(1,reach));hp.type='highpass';hp.frequency.value=700;setPath(pn,tree,tree,t,0,false);
   feed.connect(delay);delay.connect(sg);sg.connect(hp);hp.connect(pn);pn.connect(bus);nodes.push(delay,sg,hp,pn);}
 }
 // Late echo: falls off more slowly than the direct sound, so far sounds are mostly room.
 const send=ctx.createGain(),power=stage.late.distPower,wallLoss=sp.occluded?.35:1;medFollow(send.gain,u=>wallLoss/Math.pow(Math.max(1,dist3(at(u))),power),t,dur,moving);feed.connect(send);send.connect(reverbSend);nodes.push(send);
 n.onended=()=>{for(const x of nodes){try{x.disconnect();}catch{}}};
 if(o.loop){n.loop=true;n.start(t,o.offset%buffer.duration,dur);}else n.start(t,o.offset,dur);
 return n;
}
function hit(e,t,skip=0){
 const clip=LIBRARY.get(e.name)[e.clip],sp=stage&&stage.src[e.name];if(!clip||!sp)return;const dur=e.duration-skip;if(dur<=.08)return;
 const peak=e.gain*sp.level,started=[];
 if(sp.multi){const count=LITE?Math.min(2,sp.multi.length):sp.multi.length,len=clip.buffer.duration;
  for(let k=0;k<count;k++)started.push(voice(clip.buffer,sp,sp.multi[k],sp.multi[k],t,dur,peak/Math.sqrt(count),{bed:e.bed,reflections:0,scatter:false,loop:true,offset:e.offset+skip+k*len/count}));}
 else{let a=sp.pos,b=sp.pos;
  if(sp.path){a=sp.path[0];b=sp.path[1];}
  if(sp.pass){const tc=loudest(clip,e.offset,e.duration),v=Math.min(8,30/Math.max(tc,e.duration-tc,1))*sp.pass.dir;a=[-v*tc,sp.pass.y,sp.pass.z];b=[v*(e.duration-tc),sp.pass.y,sp.pass.z];}
  const from=skip>0&&a!==b?lerp3(a,b,skip/e.duration):a;
  started.push(voice(clip.buffer,sp,from,b,t,dur,peak,{bed:e.bed,reflections:e.bed?(LITE?1:2):(LITE?2:3),scatter:!e.bed&&!LITE,loop:false,offset:e.offset+skip}));}
 playing.push({nodes:started,end:t+dur});
}
function startAmbientBed(){stopAmbientBed();if(!session||!bus||!stage)return;useRoom();const spec=stage.bed,pool=LIBRARY.get(spec.clip);if(!pool||!pool.length)return;
 const clip=(spec.prefer&&pool.find(c=>String(c.id).includes(spec.prefer)))||pool.reduce((a,b)=>b.buffer.duration>a.buffer.duration?b:a),len=clip.buffer.duration;if(len<2)return;
 const now=ctx.currentTime,start=Math.max(now,t0+(session.mode==='prelude'?30:0)),end=t0+session.total,span=end-start;if(span<=.5)return;
 const rise=Math.min(4,span/3),fall=Math.min(2.5,span/3),level=spec.level,out=ctx.createGain(),rumble=ctx.createBiquadFilter(),wet=ctx.createGain(),shared=[out,rumble,wet],sources=[];
 out.gain.setValueAtTime(0,now);out.gain.setValueAtTime(0,start);out.gain.linearRampToValueAtTime(level,start+rise);out.gain.setValueAtTime(level,end-fall);out.gain.linearRampToValueAtTime(0,end);
 rumble.type='highpass';rumble.frequency.value=55;rumble.Q.value=.6;wet.gain.value=spec.send;out.connect(rumble);rumble.connect(bus);rumble.connect(wet);wet.connect(reverbSend);
 const all=stage.speakers,speakers=LITE&&all.length>4?[all[0],all[2],all[4],all[5]]:all;
 speakers.forEach(([az,el],i)=>{const where=el>=40?'top':'ring',layers=spec.layers.filter(x=>x.where===where);if(!layers.length)return;
  const a=az*Math.PI/180,e=el*Math.PI/180,pos=[Math.sin(a)*Math.cos(e)*20,Math.sin(e)*20,-Math.cos(a)*Math.cos(e)*20],n=ctx.createBufferSource(),sum=ctx.createGain(),pn=hrtfPanner(0),nodes=[n,sum,pn];
  n.buffer=clip.buffer;n.loop=true;n.playbackRate.value=.985+.006*i;setPath(pn,pos,pos,now,0,false);sum.connect(pn);pn.connect(out);
  for(const layer of layers){let tail=n;
   if(layer.hp){const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=layer.hp;tail.connect(f);tail=f;nodes.push(f);}
   if(layer.lp){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=layer.lp;tail.connect(f);tail=f;nodes.push(f);}
   const g=ctx.createGain();g.gain.value=layer.g;tail.connect(g);g.connect(sum);nodes.push(g);
   // A slow swell of its own per direction: the air moves around the listener.
   if(layer.drift){const lfo=ctx.createOscillator(),depth=ctx.createGain();lfo.frequency.value=.05+.019*i;depth.gain.value=layer.g*layer.drift;lfo.connect(depth);depth.connect(g.gain);lfo.start(now);sources.push(lfo);nodes.push(lfo,depth);}}
  n.onended=()=>{for(const x of nodes){try{x.disconnect();}catch{}}if(shared.length){for(const x of shared.splice(0)){try{x.disconnect();}catch{}}}};
  n.start(now,(len*i/speakers.length)%len);sources.push(n);});
 ambientNodes=sources;playing.push({nodes:sources,end:end+2});}
/* END of the ported code */
/* the frames the planner reads to know a recording is audible in a window */
function clip(name){
 var buf=MED_BUF[name]; if(/^(wind|rain|insect)_/.test(name))buf=medLoopBuf(ctx,buf);
 var d=buf.getChannelData(0), size=Math.round(buf.sampleRate*.05), frames=[];
 for(var i=0;i<d.length;i+=size){var ss=0,n=Math.min(size,d.length-i); for(var j=0;j<n;j++)ss+=d[i+j]*d[i+j]; frames.push(Math.sqrt(ss/n));}
 return {id:name,buffer:buf,frames:frames};}
function stopAmbientBed(){ambientNodes.forEach(function(n){try{n.stop();}catch(e){}}); ambientNodes=[];}
function graph(ac){
 ctx=ac;
 master=ac.createGain(); master.gain.value=0; bus=ac.createGain(); toneBus=ac.createGain(); toneBus.gain.value=0;
 var lim=ac.createDynamicsCompressor(); lim.threshold.value=-10; lim.knee.value=3; lim.ratio.value=8; lim.attack.value=.003; lim.release.value=.12;
 var hp=ac.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=45; hp.Q.value=.707;
 bus.connect(hp); hp.connect(master); toneBus.connect(master); master.connect(lim);
 /* her open mic turns the training down like any other sound (medDuck) */
 MEDT.duck=ac.createGain(); MEDT.low=false; lim.connect(MEDT.duck); MEDT.duck.connect(sndOut(ac));
 reverbSend=ac.createGain(); reverbReturn=ac.createGain(); reverbReturn.gain.value=0; reverbReturn.connect(bus);
 convolver=null; roomKey=''; roomIRs.clear();}
function level(){
 var t=ctx.currentTime, n=session?session.sources.length:4;
 master.gain.setTargetAtTime(.65*1.2,t,.05);
 bus.gain.setTargetAtTime(.7*(MEDT.speaking?.47:1)*Math.sqrt(4/Math.max(4,n)),t,MEDT.speaking?.025:.12);
 var mode=MEDT.o.beatMode, el=MEDT.el, tone=mode!=='off'&&(mode!=='before'||el<30);
 toneBus.gain.setTargetAtTime(tone?.035*(MEDT.speaking?.4:1):0,t,.12);}
/* the optional beat: two ears for headphones, a swell for speakers; "plain"
   is the same tone in both ears, to compare against */
function startTones(){
 stopTones(); if(MEDT.o.beatMode==='off')return;
 var f=MEDT.o.beatMode==='plain'?0:MEDT.o.hz, spk=medSpkNow(ctx), two=ctx.createChannelMerger(2), sw=ctx.createGain();
 toneOut=ctx.createGain(); toneOut.gain.setValueAtTime(0,ctx.currentTime); toneOut.gain.linearRampToValueAtTime(1,ctx.currentTime+.25);
 two.connect(sw); sw.connect(toneOut); toneOut.connect(toneBus);
 for(var i=0;i<2;i++){var n=ctx.createOscillator(); n.frequency.value=320+(i&&!spk?f:0); n.connect(two,0,i); n.start(); tones.push(n);}
 if(spk&&f){sw.gain.value=.75; var lfo=ctx.createOscillator(), d=ctx.createGain(); lfo.frequency.value=f; d.gain.value=.25; lfo.connect(d); d.connect(sw.gain); lfo.start(); tones.push(lfo);}}
function medSpkNow(ac){return !!sndSpk(ac);}
function stopTones(){
 var at=ctx?ctx.currentTime:0;
 if(toneOut){toneOut.gain.setValueAtTime(toneOut.gain.value,at); toneOut.gain.linearRampToValueAtTime(0,at+.25); toneOut=null;}
 tones.forEach(function(n){try{n.stop(at+.3);}catch(e){}}); tones=[];}
function silence(){
 var at=ctx&&ctx.state==='running'?ctx.currentTime+.3:0;
 playing.forEach(function(v){v.nodes.forEach(function(n){try{n.stop(at);}catch(e){}});}); playing=[];
 ambientNodes=[]; stopTones();}
function elapsed(){return Math.max(0,ctx.currentTime-t0);}
function schedule(){
 var el=MEDT.el, ahead=document.hidden?30:.6;
 while(planIndex<plan.length&&plan[planIndex].t<=el+ahead){
  var e=plan[planIndex++], skip=Math.max(0,el-e.t); if(skip<e.duration-.08)hit(e,t0+Math.max(e.t,el+.015),skip);}
 if(playing.length>60)playing=playing.filter(function(v){return v.end>ctx.currentTime;});}
function tick(){
 medDuck();
 if(!MEDT.on||MEDT.paused||MEDT.loading)return;
 MEDT.el=elapsed();
 if(MEDT.el>=session.total){stop(); MEDT.done=true; if(typeof medPaintAtt==='function')medPaintAtt(); return;}
 schedule();
 var i=-1; session.cues.forEach(function(c,k){if(c.t<=MEDT.el)i=k;});
 if(i!==MEDT.cue&&i>=0){
  MEDT.cue=i; var c=session.cues[i]; MEDT.phase=c.phase==='prelude'?'focus':c.phase; MEDT.target=c.target||'';
  MEDT.speaking=medSaySoft(c.text); if(typeof medPaintAttState==='function')medPaintAttState();}
 level();
 if(typeof medPaintAttArc==='function')medPaintAttArc();}
/* the guide line in the app's own voice (measured 1.5 dB quieter than the one
   before it, so the step back is that much deeper); the other sounds step back while it
   is said and come up when it ends or fails */
function medSaySoft(text){
 if(!medVoiceOn())return false;
 var done=function(){MEDT.speaking=false; if(MEDT.on&&!MEDT.paused&&ctx)level();};
 return !!speakStudio(text,1,undefined,done,done);}
function run(){
 master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(0,ctx.currentTime);
 t0=ctx.currentTime+.05-MEDT.el;
 planIndex=0; while(planIndex<plan.length&&plan[planIndex].t+plan[planIndex].duration<=MEDT.el)planIndex++;
 startTones(); startAmbientBed(); level(); clearInterval(timer); timer=setInterval(tick,90); tick();}
/* o: {scene, level, duration, beatMode, hz} */
function start(o){
 var ac=sfxCtx();
 if(!ac){status('This browser would not open sound, so nothing is playing.','fail');return false;}
 stop(); medClaim(); medStop(true);
 var seed=(o.seed||Math.floor(Math.random()*4294967295))>>>0||1, my=++ticket;
 MEDT.o=o; MEDT.on=true; MEDT.paused=false; MEDT.done=false; MEDT.loading=true; MEDT.el=0; MEDT.cue=-1; MEDT.target=''; MEDT.phase='focus'; MEDT.speaking=false;
 MEDT.session=session=medTraining({seed:seed,scene:o.scene,level:o.level,duration:o.duration,prelude:o.beatMode==='before'});
 session.mode=o.beatMode==='before'?'prelude':'live';
 graph(ac);
 session.stage=stage=buildStage(session);
 var names=[]; session.sources.map(function(x){return x.name;}).concat(stage.bed.clip).forEach(function(n){
  MED_CLIPS[n].forEach(function(c){if(names.indexOf(c)<0)names.push(c);});});
 medClips(ac,names).then(function(all){
  if(my!==ticket||!MEDT.on)return;
  LIBRARY.clear(); Object.keys(MED_CLIPS).forEach(function(n){LIBRARY.set(n,MED_CLIPS[n].filter(function(c){return MED_BUF[c];}).map(clip));});
  /* a sound whose recordings did not arrive is left out, said once */
  var have=session.sources.filter(function(x){return LIBRARY.get(x.name).length;});
  if(!have.length){status('The recordings did not load. Training needs a connection the first time.','fail'); stop(); if(typeof medPaintAtt==='function')medPaintAtt(); return;}
  if(!all)status('Some recordings did not load, so this plays without them.','fail');
  session.sources=have; session.cues=session.cues.filter(function(c){return !c.target||LIBRARY.get(c.target).length;});
  plan=makePlan(session,LIBRARY); planIndex=0; MEDT.loading=false;
  if(MEDT.paused)return;
  run(); if(typeof medPaintAtt==='function')medPaintAtt();});
 if(typeof kaTouch==='function')kaTouch();
 return true;}
function pause(){if(!MEDT.on||MEDT.paused)return; if(!MEDT.loading)MEDT.el=elapsed(); MEDT.paused=true; clearInterval(timer); silence(); master.gain.setTargetAtTime(0,ctx.currentTime,.03); try{speakStop();}catch(e){} MEDT.speaking=false;}
function resume(){if(!MEDT.on||!MEDT.paused)return; medClaim(); sfxCtx(); MEDT.paused=false; if(!MEDT.loading)run();}
function stop(){
 ticket++; clearInterval(timer); if(ctx&&MEDT.on){silence(); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0,ctx.currentTime,.03); try{speakStop();}catch(e){}}
 MEDT.on=false; MEDT.paused=false; MEDT.loading=false; MEDT.el=0; MEDT.cue=-1; MEDT.target=''; MEDT.speaking=false;}
function remix(){if(MEDT.on&&!MEDT.paused&&!MEDT.loading)startTones();}
/* the stereo check: left, then right */
function check(){
 var ac=sfxCtx(); if(!ac||!ac.createStereoPanner)return false;
 [0,1].forEach(function(i){var o=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner(),at=ac.currentTime+.02+i*.85;
  p.pan.value=i?1:-1; g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(.05,at+.03); g.gain.setValueAtTime(.05,at+.38); g.gain.linearRampToValueAtTime(0,at+.45); o.frequency.value=440; o.connect(g); g.connect(p); p.connect(sndOut(ac)); o.start(at); o.stop(at+.45);});
 return true;}
/* one sound on its own, to hear what it is before a session */
function preview(name){
 var ac=sfxCtx(); if(!ac)return;
 if(prev){var was=prev, t=ac.currentTime; prev=null; try{was.g.gain.cancelScheduledValues(t); was.g.gain.setValueAtTime(was.g.gain.value,t); was.g.gain.linearRampToValueAtTime(0,t+.2); was.n.stop(t+.22);}catch(e){}}
 medClip(ac,MED_CLIPS[name][0]).then(function(b){var n=ac.createBufferSource(),g=ac.createGain(); var t=ac.currentTime, len=Math.min(5,b.duration); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.7,t+.05); g.gain.setValueAtTime(.7,t+len-.4); g.gain.linearRampToValueAtTime(0,t+len); n.buffer=b; n.connect(g); g.connect(sndOut(ac)); n.start(t,0,len); prev={n:n,g:g};},
  function(){status('That recording did not load.','fail');});}
return {start:start,pause:pause,resume:resume,stop:stop,remix:remix,check:check,preview:preview,
 /* for the gate */
 peek:function(){return {events:plan.length,playing:playing.length,stage:session&&session.stage,session:session,air:ambientNodes.length};}};
})();
function medAttStart(o){return MEDATT.start(o);}
function medAttPause(){MEDATT.pause(); if(typeof medPaintAtt==='function')medPaintAtt();}
function medAttResume(){MEDATT.resume(); if(typeof medPaintAtt==='function')medPaintAtt();}
function medAttStop(){MEDATT.stop();}
function medAttRemix(){MEDATT.remix();}
