/* ============================================================
   THE SOUND OF A MEDITATIVE JOURNEY, 26 December. Three things at once:
   the notes (a steady tone a place, with one slow beat in it), music under
   them, and if a person picks one, a recording of rain, water, wind,
   crickets, birds or an owl. His words: "I want an overlay of a track so the
   frequency isn't as obvious", so the notes sit about eleven decibels under
   the music and are never heard bare. The notes are clear from the first
   second, never tuning in ("Clear note").

   ONE CLOCK. Every change is booked on the sound card's clock ahead of time;
   no timer moves a sound. A timer only books the next few seconds of music.

   8D. His words: "Keep the 8D stereo." With headphones the recordings and
   the music's top layer move slowly around the listener. THE NOTES NEVER GO
   THROUGH IT: the beat is the difference between the two ears, and anything
   that moves one ear's note into the other breaks it. tests/journeys.js
   measures both ears with 8D on and off.

   The music is made here, the recordings come from sound/ on our own site,
   asked for only when a journey or a training that wants one starts.
   ============================================================ */
var MED_TONE_G=.034, MED_MUSIC_G=.62, MED_LAYER_G=.55, MED_SWELL=.5;
/* LEVELS, measured on rendered sound (tests/medmix.js). A note above 528 is
   turned down by the ratio, since 700 to 1000 is where a small speaker is
   sharpest. Rain, wind and above all crickets sit high and are trimmed. */
var MED_LAYER_TRIM={rain:.75,wind:.85,insect:.5};
function medNoteTrim(f){return f>528?528/f:1;}
/* fades in seconds: stop and pause, and the crossing when a switch rebuilds */
var MED_STOP_S=.8, MED_CROSS_S=1.2;
/* a spoken line: the music and recordings go down six decibels and take two
   seconds to come back. The line is measured as it arrives and brought to
   MED_LINE_RMS over the parts where someone is speaking, so a quieter voice
   is raised; what it cannot be raised by, the music gives up instead. */
var MED_DIP=.5, MED_DIP_IN=.4, MED_DIP_BACK=2, MED_LINE_RMS=.1;
/* speech level (the fiftieths of a second within 20 dB of the loudest one)
   and peak of a recording */
function medSpeech(b){
 var d=b.getChannelData(0), W=Math.floor(b.sampleRate*.05), v=[], peak=0, top=0, i, j;
 for(i=0;i<d.length;i+=W){var z=0, n=Math.min(W,d.length-i); for(j=0;j<n;j++){var x=d[i+j]; z+=x*x; if(Math.abs(x)>peak)peak=Math.abs(x);} z/=n; v.push(z); if(z>top)top=z;}
 var on=v.filter(function(z){return z>top/100;}), sum=0; on.forEach(function(z){sum+=z;});
 return {rms:Math.sqrt(sum/(on.length||1)), peak:peak};}
function medLineLevel(b){
 var m=medSpeech(b);
 if(m.rms<.0001)return {gain:1,dip:MED_DIP};
 var gain=Math.min(MED_LINE_RMS/m.rms,.9/m.peak), short=Math.max(0,20*Math.log10(MED_LINE_RMS/(m.rms*gain)));
 return {gain:gain, dip:Math.max(MED_DIP*Math.pow(10,-short/20),.32)};}
/* one spoken recording over a running journey, at its measured level */
function medSpoken(g,b){
 var ac=g.out.context, n=ac.createBufferSource(), v=ac.createGain(), l=medLineLevel(b);
 n.buffer=b; v.gain.value=l.gain; n.connect(v); v.connect(g.voice); g.dip(b.duration,l.dip); n.start(); g.srcs.push(n);
 n.onended=function(){v.disconnect();};}
/* EACH READY JOURNEY HAS ITS OWN MUSIC from the same four chords: where the
   round starts, and whether the pad is voiced close, open or low. */
function medVoicing(id){
 var i=-1; MED_JOURNEYS.forEach(function(d,k){if(d.id===id)i=k;});
 return i<0?{start:0,shape:0}:{start:i%4,shape:Math.floor(i/4)};}
function medPadNotes(notes,shape){
 return notes.map(function(s,k){return shape===1&&k===0?s+12:(shape===2&&k===notes.length-1?s-12:s);});}
/* chords in C minor with C set to 528, so 396, 528 and 639 sit in key:
   [bass, four chord notes], semitones from 528; and a sparse tune */
var MED_CHORDS=[[-31,[-16,-12,-9,-5]],[-36,[-14,-9,-5,-2]],[-28,[-16,-12,-9,-2]],[-33,[-14,-9,-5,0]]];
var MED_TUNE=[[1,1.5,3],[1,2.58,2],[1,3.0,0],[3,.58,-2],[3,1.5,0],[5,1.5,7],[5,2.58,5],[5,3.0,3],[7,.58,2],[7,2.0,-2],[9,1.5,3],[9,2.58,5],[9,3.0,7],[11,1.0,3],[13,1.5,0],[13,2.58,2],[13,3.0,3],[15,1.5,-2]];
function medF(semi){return 528*Math.pow(2,semi/12);}
var MED_SAMPLES={};
function medSample(ac,key,secs,fn){
 var k=ac.sampleRate+':'+key, b=MED_SAMPLES[k];
 if(b)return b;
 var sr=ac.sampleRate, n=Math.floor(secs*sr); b=ac.createBuffer(1,n,sr);
 var d=b.getChannelData(0); fn(d,sr,n); MED_SAMPLES[k]=b; return b;}
function medEp(ac,semi){
 var f=medF(semi);
 return medSample(ac,'ep'+semi,4.1,function(d,sr,n){
  var v=.8;
  for(var i=0;i<n;i++){var t=i/sr, e=Math.exp(-t/1.5)*(1-Math.exp(-t/.006))*Math.min(1,(4.1-t)/1.2);
   var m=(1.1*v+.25)*Math.exp(-t/.35)*Math.sin(2*Math.PI*f*t);
   d[i]=v*e*(Math.sin(2*Math.PI*f*t+m)+.25*Math.sin(4*Math.PI*f*t)*Math.exp(-t/.5));}});}
function medBass(ac,semi){
 var f=medF(semi);
 return medSample(ac,'bs'+semi,1.3,function(d,sr,n){
  for(var i=0;i<n;i++){var t=i/sr, e=(1-Math.exp(-t/.012))*Math.exp(-t/1.1)*Math.min(1,(1.3-t)/.08), w=2*Math.PI*f*t;
   d[i]=e*(Math.sin(w)+.28*Math.sin(2*w)+.08*Math.sin(3*w));}});}
function medDrum(ac,kind){
 if(kind==='kick')return medSample(ac,'kick',.34,function(d,sr,n){
  for(var i=0;i<n;i++){var t=i/sr, ph=2*Math.PI*(46*t+62*.035*(1-Math.exp(-t/.035)));
   d[i]=Math.sin(ph)*Math.exp(-t/.11)*(1-Math.exp(-t/.0015));}});
 var r=medRng(kind==='snare'?7:11);
 return medSample(ac,kind,kind==='snare'?.28:.07,function(d,sr,n){
  var lo=0, prev=0;
  for(var i=0;i<n;i++){var t=i/sr, w=r()*2-1;
   lo+=.35*(w-lo);
   if(kind==='snare')d[i]=(lo*Math.exp(-t/.075)*.8+.35*Math.sin(2*Math.PI*185*t)*Math.exp(-t/.05))*(1-Math.exp(-t/.002));
   else d[i]=(w-prev)*.5*Math.exp(-t/.02);
   prev=w;}});}
/* A 40 second file has to loop without a click: its last second and a half is
   folded over its first, at equal power, and the loop runs on the shorter
   length. */
function medLoopBuf(ac,buf){
 var X=Math.min(Math.floor(1.5*buf.sampleRate),Math.floor(buf.length/4)), n=buf.length-X;
 var out=ac.createBuffer(1,n,buf.sampleRate), a=buf.getChannelData(0), d=out.getChannelData(0);
 d.set(a.subarray(0,n));
 for(var i=0;i<X;i++){var u=i/X*Math.PI/2; d[i]=a[i]*Math.sin(u)+a[n+i]*Math.cos(u);}
 return out;}

/* THE RECORDINGS. A host that answers a missing file with a page and a 200
   would otherwise hand the decoder a page, so the type is checked and a miss
   is said out loud (medClipsSay). Each is levelled as the studio levelled it. */
var MED_BUF={}, MED_WANT={};
function medClip(ac,name){
 if(MED_BUF[name])return Promise.resolve(MED_BUF[name]);
 if(MED_WANT[name])return MED_WANT[name];
 var p=fetch('sound/'+name+'.mp3').then(function(r){
  if(!r.ok||String(r.headers.get('content-type')||'').indexOf('audio')<0)throw Error('not a recording');
  return r.arrayBuffer();})
 .then(function(a){return new Promise(function(ok,no){var q=ac.decodeAudioData(a,ok,no); if(q&&q.catch)q.catch(no);});})
 .then(function(b){MED_BUF[name]=medLevel(ac,b); delete MED_WANT[name]; return MED_BUF[name];},
  function(e){delete MED_WANT[name]; throw e;});
 MED_WANT[name]=p; return p;}
/* every recording starts and ends at nothing, so none can tick when it is
   played once. A loop crosses its end into its start, so this leaves no dip. */
function medLevel(ac,input){
 var out=ac.createBuffer(1,input.length,input.sampleRate), d=out.getChannelData(0), len=d.length, c, i;
 for(c=0;c<input.numberOfChannels;c++){var a=input.getChannelData(c); for(i=0;i<len;i++)d[i]+=a[i]/input.numberOfChannels;}
 var peak=0, ss=0; for(i=0;i<len;i++){var v=Math.abs(d[i]); if(v>peak)peak=v; ss+=d[i]*d[i];}
 if(peak<.0001)return out;
 var g=Math.min(.65/peak,.08/Math.sqrt(ss/len),4); for(i=0;i<len;i++)d[i]*=g;
 var e=Math.min(Math.floor(.015*input.sampleRate),len>>1); for(i=0;i<e;i++){d[i]*=i/e; d[len-1-i]*=i/e;}
 return out;}
/* resolves true when every one arrived; a miss plays on without it */
function medClips(ac,names){
 var miss=0;
 return Promise.all(names.map(function(n){return medClip(ac,n).catch(function(){miss++;});})).then(function(){return !miss;});}

/* a curve from engine/meditation.js, booked on one parameter from journey
   second `from`, which is the sound card's second `at` */
function medRamp(param,pts,from,at,fn){
 param.setValueAtTime(fn(medCurveAt(pts,from)),at);
 pts.forEach(function(p){if(p[0]>from)param.linearRampToValueAtTime(fn(p[1]),at+p[0]-from);});}
function medHrtf(ac){var p=ac.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1;p.rolloffFactor=0;return p;}

/* TUNING IN, his choice of 27 December: every note finds its station like a
   radio, at the start and again where a chapter brings a new note. Both ears
   are bent by the same cents, so the beat between them rides along. The hunt
   closes in on each pass, a little hiss fades with it, both under the music
   and never alone. */
function medHunt(secs,cents){
 var n=48, c=new Float32Array(n);
 for(var i=0;i<n;i++){var p=i/(n-1); c[i]=cents*Math.pow(1-p,1.7)*Math.sin(p*secs*.86+.6);}
 c[n-1]=0; return c;}

/* BUILD the journey from second o.from into dest, at sound card second o.at.
   o: {spk, surround, layer (MED_LAYERS key), only ('tone' or 'music', for
   the gate), rise (seconds to come up)} */
function medGraph(ac,dest,plan,o){
 var from=o.from||0, at=o.at===undefined?ac.currentTime+.05:o.at, sec=plan.sec, surround=!!o.surround&&!o.spk, voicing=medVoicing(o.id);
 var srcs=[], nodes=[];
 function gain(v,to){var g=ac.createGain();g.gain.value=v;if(to)g.connect(to);nodes.push(g);return g;}
 function when(t){return at+t-from;}
 var out=gain(0,dest), up=o.rise===undefined?1.5:o.rise, fall=Math.min(8,sec/10);
 var fallAt=Math.max(from,sec-fall), v0=from>sec-fall?Math.max(0,(sec-from)/fall):1;
 out.gain.setValueAtTime(0,at);
 out.gain.linearRampToValueAtTime(v0,at+up);
 if(when(fallAt)>at+up)out.gain.setValueAtTime(1,when(fallAt));
 out.gain.linearRampToValueAtTime(0,Math.max(at+up+.01,when(sec)));
 var level=gain(1,out);
 medRamp(level.gain,medCurve(plan,function(c){return c.db;}),from,at,function(db){return Math.pow(10,(db+(plan.adv?1.5:3))/20);});
 /* what steps back under a spoken line: the music and the recordings dip,
    the two notes do not */
 var bedAll=gain(1,level);
 /* a plain sound is the recording alone: no notes and no music unless asked */
 var tone=gain(o.only==='music'||o.plain?0:MED_TONE_G,level);
 var music=gain(o.only==='tone'||o.plain?0:MED_MUSIC_G,null);
 var soft=ac.createBiquadFilter();soft.type='lowpass';soft.frequency.value=3600;nodes.push(soft);
 music.connect(soft);soft.connect(bedAll);
 var orbits=[];
 function orbit(to,period,phase,radius){
  var p=medHrtf(ac);p.connect(to);nodes.push(p);
  var o1={p:p,per:period,ph:phase,r:radius,done:from};
  p.positionX.setValueAtTime(radius*Math.sin(2*Math.PI*from/period+phase),at);
  p.positionZ.setValueAtTime(-radius*Math.cos(2*Math.PI*from/period+phase),at);
  orbits.push(o1);return p;}
 var top=gain(1,null); top.connect(surround?orbit(music,48,0,1):music);

 /* THE NOTES. Left ear the place's tone, right ear the same plus the beat.
    For speakers both sides carry the tone and it swells at the beat instead,
    since two tones in one room add before they reach an ear. */
 var bands=[]; plan.ch.forEach(function(c){c.notes.forEach(function(s){if(bands.indexOf(s)<0)bands.push(s);});});
 var beat=medCurve(plan,function(c,e){return c.beat[e];});
 var lfo=null, depth=null;
 if(o.spk){lfo=ac.createOscillator(); medRamp(lfo.frequency,beat,from,at,function(v){return v;});
  depth=gain(MED_SWELL/2,null); lfo.connect(depth); lfo.start(at); srcs.push(lfo);
  /* tuning in is one steady tone: the swell arrives once it has settled */
  if(from<18){depth.gain.setValueAtTime(0,at); depth.gain.setValueAtTime(0,when(18)); depth.gain.linearRampToValueAtTime(MED_SWELL/2,when(26));}}
 bands.forEach(function(s){
  var f=MED_HZ[s], two=ac.createChannelMerger(2); nodes.push(two);
  var l=ac.createOscillator(), r=ac.createOscillator(); l.frequency.setValueAtTime(f,at);
  if(o.spk)r.frequency.setValueAtTime(f,at); else medRamp(r.frequency,beat,from,at,function(v){return f+v;});
  l.connect(two,0,0); r.connect(two,0,1);
  var swell=gain(o.spk?1-MED_SWELL/2:1,null); two.connect(swell);
  if(depth)depth.connect(swell.gain);
  var ng=gain(0,tone); swell.connect(ng);
  /* under an adventure's chord the floor tone steps back to leave it room */
  medRamp(ng.gain,medCurve(plan,function(c){return c.notes.indexOf(s)<0?0:1/Math.sqrt(c.notes.length);}),from,at,function(v){return (plan.adv?v*.6:v)*medNoteTrim(f);});
  plan.ch.forEach(function(c,i){
   if(c.notes.indexOf(s)<0||(i&&plan.ch[i-1].notes.indexOf(s)>=0)||c.t0<from-.5)return;
   var secs=i?8:22, t0=Math.max(at,when(c.t0)), curve=medHunt(secs,i?40:96);
   [l,r].forEach(function(n){n.detune.setValueCurveAtTime(curve,t0,secs);});});
  l.start(at); r.start(at); srcs.push(l,r);});
 var adv=plan.adv&&medAdvVoices(ac,plan,{from:from,at:at,when:when,surround:surround,tone:tone,bed:bedAll,srcs:srcs,nodes:nodes,only:o.only});
 /* the hiss of the hunt, only where there is music over it */
 if(!o.only&&!o.plain&&from<.5){
  var rnd=medRng(23), hiss=medSample(ac,'hiss',2,function(d,sr,n){for(var i=0;i<n;i++)d[i]=rnd()*2-1;});
  var z=ac.createBufferSource(), q=ac.createBiquadFilter(), v=ac.createGain();
  z.buffer=hiss; z.loop=true; q.type='bandpass'; q.frequency.value=1100; q.Q.value=.6;
  v.gain.setValueAtTime(.012,at); v.gain.linearRampToValueAtTime(0,at+20);
  z.connect(q); q.connect(v); v.connect(level); z.start(at); z.stop(at+20.1); srcs.push(z); nodes.push(q,v);}

 /* THE RECORDING a person laid under it */
 var lay=null, owl=null;
 MED_LAYERS.forEach(function(x){if(x.k&&x.k===o.layer)lay=x;});
 if(lay&&o.only!=='tone'){
  var air=ac.createBiquadFilter(); air.type='lowpass'; air.frequency.value=7000; air.connect(bedAll); nodes.push(air);
  var bed=gain(MED_LAYER_G*(MED_LAYER_TRIM[lay.k]||1)*(o.plain?MED_PLAIN_G[lay.k]:1),air), bufs=lay.clips.map(function(n){return MED_BUF[n];}).filter(Boolean);
  if(o.plain&&lay.under&&MED_BUF[lay.under]){
   var low=ac.createBufferSource(); low.buffer=medLoopBuf(ac,MED_BUF[lay.under]); low.loop=true; srcs.push(low);
   var lv=gain(lay.k==='owl'?1.5:.5,bedAll); low.connect(lv); low.start(at,from%low.buffer.duration);}
  if(bufs.length&&lay.k==='owl')owl={bufs:bufs,bus:bed,next:Math.ceil(from/14)*14+3,i:0};
  else if(bufs.length){
   var loop=medLoopBuf(ac,bufs[0]);
   [0,1].forEach(function(i){
    var n=ac.createBufferSource(); n.buffer=loop; n.loop=true; srcs.push(n);
    var g=gain(.75,null); n.connect(g);
    if(surround)g.connect(orbit(bed,62,i*Math.PI,2));
    else if(ac.createStereoPanner){var pan=ac.createStereoPanner();pan.pan.value=i?.6:-.6;g.connect(pan);pan.connect(bed);nodes.push(pan);}
    else g.connect(bed);
    n.start(at,(from+i*loop.duration/2)%loop.duration);});}}

 /* THE MUSIC, booked a bar at a time as the tempo glides */
 var tempo=medCurve(plan,function(c,e){return c.tempo[e];}), bars=[], t=0, nx=0;
 while(t<sec){var len=240/medCurveAt(tempo,t); bars.push([t,len]); t+=len;}
 while(nx<bars.length-1&&bars[nx+1][0]<=from)nx++;
 function play(buf,time,g,to,stop){
  if(time<from-.001||time>=sec)return;
  var n=ac.createBufferSource(), v=ac.createGain(), w=when(time); n.buffer=buf; v.gain.setValueAtTime(g,w);
  if(stop){v.gain.setValueAtTime(g,w+stop); v.gain.linearRampToValueAtTime(0,w+stop+1);}
  n.connect(v); v.connect(to); n.start(w); if(stop)n.stop(w+stop+1.05); srcs.push(n);
  n.onended=function(){v.disconnect(); var i=srcs.indexOf(n); if(i>=0)srcs.splice(i,1);};}
 function pad(semi,time,len,g){
  if(time+len<=from||time>=sec)return;
  var a=Math.max(at,when(time)), end=when(time+len)+1.2, rise=Math.min(1.4,len*.35), e=ac.createGain();
  e.gain.setValueAtTime(0,a); e.gain.linearRampToValueAtTime(g,a+rise);
  e.gain.setValueAtTime(g,Math.max(a+rise,end-1.6)); e.gain.linearRampToValueAtTime(0,end); e.connect(top);
  [['sine',1],['triangle',1.004]].forEach(function(w){
   var n=ac.createOscillator(); n.type=w[0]; n.frequency.value=medF(semi)*w[1]; n.connect(e); n.start(a); n.stop(end+.05); srcs.push(n);
   n.onended=function(){var i=srcs.indexOf(n); if(i>=0)srcs.splice(i,1); if(w[0]==='triangle')e.disconnect();};});}
 function bar(i){
  var t0=bars[i][0], len=bars[i][1], B=len/4, c=MED_CHORDS[(i+voicing.start)%4], kind=plan.ch[medAtChapter(plan,t0+.01)].music;
  if(kind!=='lofi'){
   var notes=medPadNotes(kind==='thin'?[c[1][0],c[1][2]]:c[1],voicing.shape);
   notes.forEach(function(s){pad(s,t0,len,kind==='thin'?.11:.072);});
   if(kind==='pad')play(medBass(ac,c[0]),t0,.16,music);
   return;}
  var hits=i%2?[[0,2.2,.8],[2.5*B+.05,.9,.5]]:[[0,2.9,.8]];
  hits.forEach(function(h){c[1].forEach(function(s,k){play(medEp(ac,s),t0+h[0]+.014*k,.14*h[2],top,h[1]);});});
  [[0,c[0]],[1.95*B,c[0]],[2.5*B+.06,c[0]+(i%4!==3?7:12)]].forEach(function(n){play(medBass(ac,n[1]),t0+n[0],.22,music);});
  MED_TUNE.forEach(function(n){if(n[0]===i%16)play(medEp(ac,n[2]),t0+n[1]*B+.012,.11,top,1.3);});
  play(medDrum(ac,'kick'),t0,.36,music); play(medDrum(ac,'kick'),t0+2.58*B,.29,music);
  play(medDrum(ac,'snare'),t0+B+.014,.17,music); play(medDrum(ac,'snare'),t0+3*B+.014,.17,music);
  for(var q=0;q<8;q++)play(medDrum(ac,'hat'),t0+Math.floor(q/2)*B+(q%2)*.58*B,q%2?.07:.047,music);}

 var voice=gain(1,out);
 return {plan:plan, out:out, at:at, from:from, surround:surround, voice:voice, srcs:srcs,
  dip:function(secs,to){var t=ac.currentTime, p=bedAll.gain, down=t+MED_DIP_IN, low=to||MED_DIP; p.cancelScheduledValues(t); p.setValueAtTime(p.value,t); p.linearRampToValueAtTime(low,down); p.setValueAtTime(low,down+secs); p.linearRampToValueAtTime(1,down+secs+MED_DIP_BACK);},
  /* book everything that starts before journey second T */
  pump:function(T){
   T=Math.min(T,sec);
   while(nx<bars.length&&bars[nx][0]<T){if(o.only!=='tone')bar(nx); nx++;}
   if(adv)adv(T);
   orbits.forEach(function(x){
    while(x.done<T){x.done=Math.min(sec,x.done+2); var a=2*Math.PI*x.done/x.per+x.ph;
     x.p.positionX.linearRampToValueAtTime(x.r*Math.sin(a),when(x.done));
     x.p.positionZ.linearRampToValueAtTime(-x.r*Math.cos(a),when(x.done));}});
   while(owl&&owl.next<T){play(owl.bufs[owl.i%owl.bufs.length],owl.next,.9,owl.bus); owl.i++; owl.next+=14;}},
  /* down over `fade` seconds and every source ended */
  stop:function(fade){
   var now=ac.currentTime, d=fade===undefined?MED_STOP_S:fade, v=out.gain.value;
   try{out.gain.cancelScheduledValues(now); out.gain.setValueAtTime(v,now); out.gain.linearRampToValueAtTime(0,now+d);}catch(e){}
   srcs.slice().forEach(function(n){try{n.stop(now+d+.02);}catch(e){}});
   setTimeout(function(){try{out.disconnect();}catch(e){}},(d+.2)*1000);}};}

/* THE WEIGHT under an adventure: two low notes, C and the G above it, whole
   at the start, half as heavy once the first part is over, nearly gone when
   the things are set down and gone in the last part. Triangles, so a phone
   still hears their upper notes. */
function medWeight(ac,plan,o){
 if(o.only==='tone')return;
 var c=plan.ch, pts=[[0,1],[c[0].t1,.55],[c[1].t1,.12],[Math.min(plan.sec,c[1].t1+20),0]];
 var g=ac.createGain(), lp=ac.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=700; g.connect(lp); lp.connect(o.bed); o.nodes.push(g,lp);
 medRamp(g.gain,pts,o.from,o.at,function(v){return v*.14;});
 [[132,1],[198,.6]].forEach(function(q){
  var n=ac.createOscillator(), v=ac.createGain(); n.type='triangle'; n.frequency.value=q[0]; v.gain.value=q[1];
  n.connect(v); v.connect(g); n.start(o.at); o.srcs.push(n); o.nodes.push(v);});}

/* AN ADVENTURE'S OWN SOUND. The chord: one steady tone an address, the
   heaviest loudest and in the middle, the rest softer to either side, all
   equally soft by the end. They carry no beat, so they may sit round the head.
   The recordings are slowed, given a room and placed one at a time, never one
   loop laid under. Returns the function that books them up to second T. */
function medAdvVoices(ac,plan,o){
 medWeight(ac,plan,o);
 var chord=plan.adv.chord, sec=plan.sec, top=chord.length?chord[0].w:0, TURN=14, side=[0,-.4,.4,-.7,.7,-.25,.25,-.9];
 var share=1/Math.sqrt(chord.length||1);
 chord.forEach(function(v,i){
  var n=ac.createOscillator(), g=ac.createGain(), t=ac.createGain(), last=.5*share;
  var first=(top>0?.45+.75*v.w/top:1)*share;
  n.frequency.setValueAtTime(v.hz,o.at);
  g.gain.setValueAtTime(medCurveAt([[0,first],[sec*.5,first],[sec,last]],o.from),o.at);
  [[sec*.5,first],[sec,last]].forEach(function(q){if(q[0]>o.from)g.gain.linearRampToValueAtTime(q[1],o.when(q[0]));});
  /* tones too close to sound together take turns, four seconds crossing */
  if(v.turns>1){
   var slot=Math.floor(o.from/TURN), mine=function(k){return k%v.turns===v.turn?1:0;};
   t.gain.setValueAtTime(mine(slot),o.at);
   for(var k=slot+1;k*TURN<sec;k++)if(mine(k)!==mine(k-1)){
    var a=Math.max(o.at,o.when(k*TURN-2)); t.gain.setValueAtTime(mine(k-1),a); t.gain.linearRampToValueAtTime(mine(k),Math.max(a+.05,o.when(k*TURN+2)));}}
  n.connect(g); g.connect(t);
  if(ac.createStereoPanner){var p=ac.createStereoPanner(); p.pan.value=side[i]; t.connect(p); p.connect(o.tone); o.nodes.push(p);}
  else t.connect(o.tone);
  if(o.from<.5)n.detune.setValueCurveAtTime(medHunt(22,96),o.at,22);
  n.start(o.at); o.srcs.push(n); o.nodes.push(g,t);});
 var bus=ac.createGain(), room=ac.createConvolver(), wet=ac.createGain(), r=medRng(31);
 room.buffer=medSample(ac,'room',1.6,function(d,sr,n){for(var i=0;i<n;i++)d[i]=(r()*2-1)*Math.pow(1-i/n,3);});
 wet.gain.value=.35; bus.connect(o.bed); bus.connect(room); room.connect(wet); wet.connect(o.bed); o.nodes.push(bus,room,wet);
 var ev=plan.adv.events, i=0; while(i<ev.length&&ev[i].t<o.from)i++;
 return function(T){
  while(i<ev.length&&ev[i].t<T){var e=ev[i++], b=MED_BUF[e.clip];
   if(!b||o.only==='tone')continue;
   var s=ac.createBufferSource(), v=ac.createGain(), w=o.when(e.t), len=Math.min(e.dur,b.duration/e.rate), x=null;
   /* a long piece of weather names its own slow edges */
   var fi=Math.min(e.fade||.08,len/2), fo=Math.min(e.fade||.35,len/2);
   s.buffer=b; s.playbackRate.value=e.rate;
   v.gain.setValueAtTime(0,w); v.gain.linearRampToValueAtTime(e.gain*MED_LAYER_G,w+fi);
   v.gain.setValueAtTime(e.gain*MED_LAYER_G,w+len-fo); v.gain.linearRampToValueAtTime(0,w+len);
   s.connect(v);
   if(o.surround){x=medHrtf(ac); x.positionX.value=2*e.x; x.positionZ.value=-2*Math.sqrt(Math.max(0,1-e.x*e.x));}
   else if(ac.createStereoPanner){x=ac.createStereoPanner(); x.pan.value=e.x;}
   if(x){v.connect(x); x.connect(bus);} else v.connect(bus);
   s.start(w,e.off%Math.max(.1,b.duration-len*e.rate),len*e.rate); s.stop(w+len+.05); o.srcs.push(s);
   (function(s,v,x){s.onended=function(){v.disconnect(); if(x)x.disconnect(); var k=o.srcs.indexOf(s); if(k>=0)o.srcs.splice(k,1);};})(s,v,x);}};}

/* ============================================================
   THE PLAYER. One journey at a time, and ONE OWNER OF THE SPEAKER: starting
   one stops the release tone, Listen, the signature chord, a spoken line and
   SeaQ's ears; pressing SeaQ or Listen pauses it (the press listener below).
   Pause tears the sound down and Play builds it again from the same second,
   so a tap elsewhere that wakes the shared audio cannot bring it back.
   ui/keepalive.js holds it through a dark screen.
   ============================================================ */
var MEDP={on:false, paused:false, spec:null, plan:null, g:null, at:0, from:0, pos:0, timer:0, ch:-1, ac:null, said:false};
function medLive(){return (MEDP.on&&!MEDP.paused)||(typeof MEDT!=='undefined'&&MEDT.on&&!MEDT.paused);}
function medClaim(){
 try{if(typeof bedStop==='function')bedStop(.2);}catch(e){}
 try{if(typeof INSH!=='undefined'&&INSH.on&&typeof insHarmTurn==='function')insHarmTurn(false);}catch(e){}
 try{if(typeof avhStop==='function')avhStop('journey');}catch(e){}
 try{if(typeof stkSayCut==='function')stkSayCut();}catch(e){}
 try{speakStop();}catch(e){}
 try{if(ST_LISTEN||ST_WANT_LISTEN){ST_WANT_LISTEN=false;ST_LISTEN=false;ST_LISTEN_T0=null;if(ST_REC)ST_REC.stop();stMicSilentDisarm();}}catch(e){}}
/* speakers or headphones, the app's one device setting; 8D is on until a
   person turns it off, and only ever with headphones */
function medSpk(){return !!sndSpk(MEDP.ac||BED_AC);}
function medRound(){return !(typeof devGet==='function'&&devGet('medflat')===true);}
function medSpkSet(on){var ok=sndSpkSet(on); medRebuild(); if(typeof MEDT!=='undefined')medAttRemix(); return ok;}
function medRoundSet(on){var r=devSet('medflat',!on); medRebuild(); return r.ok;}
function medVoiceOn(){
 try{return relVoiceCan()&&relAudioPrefs().voice!==false&&devGet('medquiet')!==true;}catch(e){return false;}}
/* A CHAPTER'S ONE LINE, the slot for it. His ruling, 27 December: SeaQ says
   one line at the start of each chapter and then stays quiet, with the music
   dipped under it, and no line is recorded or bought until he says so. So a
   journey asks the server's voice for nothing: it plays a recording named
   here by chapter (a file in sound/, without .mp3), and a chapter with none
   is silent. */
var MED_LINES={};
function medLine(c){
 var f=MED_LINES[c.k==='place'?'place'+c.seat:c.k];
 if(!f||!medVoiceOn()||!MEDP.g)return;
 var g=MEDP.g, ac=MEDP.ac;
 medClip(ac,f).then(function(b){
  if(MEDP.g!==g||MEDP.paused)return;
  medSpoken(g,b);},
  function(){});}
/* the guide in the app's own voice, for what is asked of a person outside a
   journey; with the voice off the symbols on screen carry it alone */
function medSay(text){
 if(!text||!medVoiceOn())return false;
 return speakStudio(text,1,undefined,null,function(){});}
function medPos(){
 if(!MEDP.on)return 0;
 if(MEDP.paused||!MEDP.g)return MEDP.pos;
 return Math.min(MEDP.plan.sec,MEDP.from+Math.max(0,MEDP.ac.currentTime-MEDP.at));}
function medBuild(from){
 var ac=MEDP.ac;
 var crossing=!!MEDP.g;
 if(crossing)MEDP.g.stop(MED_CROSS_S);
 MEDP.from=from; MEDP.at=ac.currentTime+.08;
 /* louder and softer are one knob after everything, so nothing in the mix moves */
 if(!MEDP.knob||MEDP.knob.context!==ac){MEDP.knob=ac.createGain(); MEDP.duck=ac.createGain(); MEDP.knob.connect(MEDP.duck); MEDP.duck.connect(sndOut(ac)); MEDP.low=false;}
 MEDP.knob.gain.value=MEDP.vol||1;
 MEDP.g=medGraph(ac,MEDP.knob,MEDP.plan,{plain:!!MEDP.spec.plain,from:from,at:MEDP.at,spk:medSpk(),surround:medRound(),layer:MEDP.spec.layer,id:MEDP.spec.id,rise:crossing?MED_CROSS_S:undefined});
 MEDP.g.pump(from+8);}
function medRebuild(){if(MEDP.on&&!MEDP.paused&&MEDP.g)medBuild(medPos());}
/* the picked recording is fetched when it is first wanted and joins when it
   arrives */
function medLayerLoad(){
 var lay=null; MED_LAYERS.forEach(function(x){if(x.k&&MEDP.spec&&x.k===MEDP.spec.layer)lay=x;});
 var names=(MEDP.plan&&MEDP.plan.adv?MEDP.plan.adv.clips:[]).concat(medLayerClips(lay,MEDP.spec&&MEDP.spec.plain));
 if(names.every(function(n){return MED_BUF[n];}))return;
 var spec=MEDP.spec;
 medClips(MEDP.ac,names).then(function(ok){
  if(!ok)status('That recording did not load, so this plays without it.','fail');
  if(MEDP.spec===spec)medRebuild();});}
function medStart(spec,len){
 var ac=sfxCtx();
 if(!ac){status('This browser would not open sound, so nothing is playing.','fail');return false;}
 if(typeof MEDT!=='undefined')medAttStop();
 medClaim(); medStop(true); if(typeof medAudioShut==='function')medAudioShut();
 MEDP.ac=ac; MEDP.spec=spec; MEDP.plan=medPlan(spec,len,medOrderNow());
 MEDP.on=true; MEDP.paused=false; MEDP.pos=0; MEDP.ch=-1;
 /* played once is the Audio button set up (ui/fivebuttons.js) */
 if(typeof fvHeard==='function')fvHeard();
 MEDP.pid=typeof CURP!=='undefined'&&CURP&&CURP.id;
 sndLook().then(function(on){if(on)medRebuild();});
 medBuild(0); medLayerLoad();
 MEDP.timer=setInterval(medTick,400); medTick();
 clearInterval(MEDP.ear); MEDP.ear=setInterval(function(){medDuck(); if(typeof medFloat==='function')medFloat();},100); medDuck();
 medRemember(spec);
 if(typeof medAudioMark==='function')medAudioMark();
 if(typeof kaTouch==='function')kaTouch();
 return true;}
/* the person's own seats, heaviest first, read again at every play */
function medOrderNow(){var r=null; try{r=computeSeen();}catch(e){} return medOrder(r);}
/* THE ROOM MUST NOT TALK TO HER. While her mic is open the whole sound steps
   well down, and comes back when it shuts. It is asked ten times a second
   because the tick below is too slow to be "the moment she starts listening",
   and it reads the want as well as the fact, so it is down before the
   recognizer has even started */
var MED_HEAR=.12;
function medDuck(){
 var low=false; try{low=!!(ST_LISTEN||ST_WANT_LISTEN);}catch(e){}
 /* a journey's and the training's, whichever is up */
 [MEDP,typeof MEDT!=='undefined'?MEDT:null].forEach(function(o){
  if(!o||!o.duck||low===o.low)return;
  o.low=low; var p=o.duck.gain, t=o.duck.context.currentTime;
  p.cancelScheduledValues(t); p.setValueAtTime(p.value,t); p.linearRampToValueAtTime(low?MED_HEAR:1,t+(low?.15:1.2));});}
function medTick(){
 if(!MEDP.on||MEDP.paused)return;
 /* it is theirs: another person on this device does not inherit it. A release
    has its own sound, so this waits while one runs */
 if(MEDP.pid!==(typeof CURP!=='undefined'&&CURP&&CURP.id)){medStop(); return;}
 if(typeof sfxRoomHeld==='function'&&sfxRoomHeld()){medPause(); return;}
 var p=medPos();
 /* it steps back while either of them is speaking */
 if((typeof SRC_VOICE!=='undefined'&&SRC_VOICE.el)||(typeof ST_LIVE!=='undefined'&&ST_LIVE))MEDP.g.dip(1,.35);
 MEDP.g.pump(p+(document.hidden?40:8));
 var i=medAtChapter(MEDP.plan,p);
 if(i!==MEDP.ch){MEDP.ch=i; var c=MEDP.plan.ch[i]; medLine(c);}
 if(p>=MEDP.plan.sec-.05){var done=MEDP.spec; medStop(); if(typeof medEnded==='function')medEnded(done); return;}
 if(typeof medProgress==='function')medProgress();}
function medPause(){
 if(typeof MEDT!=='undefined'&&MEDT.on)medAttPause();
 if(!MEDP.on||MEDP.paused)return;
 MEDP.pos=medPos(); MEDP.paused=true; MEDP.g.stop(MED_STOP_S); MEDP.g=null;
 try{speakStop();}catch(e){}
 if(typeof medPaintControls==='function')medPaintControls();}
function medResume(){
 if(!MEDP.on||!MEDP.paused)return;
 medClaim(); MEDP.ac=sfxCtx(); MEDP.paused=false; medBuild(MEDP.pos);
 if(typeof kaTouch==='function')kaTouch();
 if(typeof medPaintControls==='function')medPaintControls();}
function medStop(quiet){
 clearInterval(MEDP.timer); clearInterval(MEDP.ear); MEDP.timer=0;
 if(MEDP.g)MEDP.g.stop();
 if(MEDP.on&&!quiet){try{speakStop();}catch(e){}}
 MEDP.g=null; MEDP.on=false; MEDP.paused=false; MEDP.pos=0;
 if(typeof medFloat==='function')medFloat();
 if(typeof medAudioMark==='function')medAudioMark();}
document.addEventListener('visibilitychange',function(){medTick();});
/* A press that asks SeaQ or Listen to sound takes the speaker from us */
document.addEventListener('click',function(e){
 var t=e.target&&e.target.closest&&e.target.closest('#sumhello,#insharm,.kbx-seaq,#stmic,#quickgo');
 if(t&&medLive())medPause();},true);
