/* ============================================================
   THE ONE INSTRUMENT, 26 December. The owner heard the harmonizer three ways
   and picked the third, clip 1C: "For the audio, I like Harmonizer C." Listen
   (the Insight panel) and Play (the Avatar) are both built here, so the app
   has one voice and one room. Every number below is the one that clip was
   rendered with.

   PLACE. Each note has its own left and right. The two lowest, 396 and 417 on
   the seven, stand on opposite sides, 20 decibels apart, so neither ear hears
   them growl against each other. The rest stand 8 decibels to the side that
   is carrying less, the loudest placed first. One note alone stands between.

   DRIFT. Each note's left and right moves 3 decibels each way over 23 to 45
   seconds, its own period, and the two sides trade so the note's loudness
   stays where it was. No pulse.

   ROOM. Made here from seeded noise and a few early reflections, 1.8 seconds,
   the same room on every load. Nothing is fetched.

   AND THE ROOM MAY NOT CHANGE WHAT LOUDER MEANS. A room adds to a held note or
   takes from it by where its pitch falls, up to four decibels, and louder has
   to keep meaning more. The room is ours, so what it does at each pitch is
   worked out from its own samples (instrAir) and divided out, note by note.
   ============================================================ */
var INSTR_SEND=0.45, INSTR_HP=250, INSTR_S=1.8, INSTR_PRE=0.055, INSTR_TAIL=0.035, INSTR_SEED=0x5ea51de,
    INSTR_EARLY=[[[11.3,.5],[19.7,-.36],[29.1,.28],[41.9,-.2]],[[13.7,.48],[23.3,-.34],[33.1,.26],[47.3,-.19]]],
    INSTR_NEAR_DB=20, INSTR_FAR_DB=8, INSTR_DRIFT_DB=3, INSTR_PER=23, INSTR_PER_STEP=3.7, INSTR_IN=0.4;
var INSTR_IR={}, INSTR_AT={};
/* every constant gain arrives on a millisecond ramp from nothing, never in one
   step: what feeds it is itself born at zero */
function instrSet(p,v,t){ p.setValueAtTime(0,t); p.linearRampToValueAtTime(v,t+0.001); }
function instrGain(ac,v){ var g=ac.createGain(); instrSet(g.gain,v,ac.currentTime); return g; }
/* the room's two channels at one sample rate */
function instrImpulse(sr){
 if(INSTR_IR[sr])return INSTR_IR[sr];
 var len=Math.round(INSTR_S*sr), s=INSTR_SEED>>>0;
 return INSTR_IR[sr]=[0,1].map(function(c){
  var d=new Float32Array(len);
  for(var i=Math.round(INSTR_PRE*sr);i<len;i++){
   s=(s+0x6D2B79F5)>>>0;
   var z=Math.imul(s^(s>>>15),s|1); z^=z+Math.imul(z^(z>>>7),z|61);
   d[i]=(((z^(z>>>14))>>>0)/4294967296*2-1)*INSTR_TAIL*Math.exp(-6.9*i/sr/INSTR_S);}
  INSTR_EARLY[c].forEach(function(e){ d[Math.round(e[0]/1000*sr)]+=e[1]; });
  return d;});}
/* one room per context and destination: bus is the dry road and the send */
function instrRoom(ac,out){
 var all=ac.__instr||(ac.__instr=[]), R=all.filter(function(x){return x.out===out;})[0];
 if(R)return R;
 R={out:out, bus:ac.createGain(), hp:null, ret:null};
 R.bus.connect(out);
 /* its own try: a browser that cannot build the room plays dry, not silent */
 try{
  var send=instrGain(ac,INSTR_SEND), hp=ac.createBiquadFilter(), conv=ac.createConvolver(), ret=instrGain(ac,1),
      ir=instrImpulse(ac.sampleRate), buf=ac.createBuffer(2,ir[0].length,ac.sampleRate);
  buf.getChannelData(0).set(ir[0]); buf.getChannelData(1).set(ir[1]);
  hp.type='highpass'; hp.frequency.value=INSTR_HP;
  conv.normalize=false; conv.buffer=buf;
  R.bus.connect(send); send.connect(hp); hp.connect(conv); conv.connect(ret); ret.connect(out);
  R.hp=hp; R.ret=ret;
 }catch(e){}
 all.push(R); return R;}
/* a stop takes the room's tail with it, and the next chord opens it again */
function instrShut(ac,out,tau){
 (ac.__instr||[]).forEach(function(R){
  if(R.out===out&&R.ret)try{R.ret.gain.setTargetAtTime(0,ac.currentTime,tau);}catch(e){}});}
/* how much louder or softer the room leaves a steady tone at f, left and
   right, as power: the dry 1, plus the send through the highpass and the
   room's own response at that pitch */
function instrAir(R,ac,f){
 if(!R.hp)return [1,1];
 var key=ac.sampleRate+'|'+f, got=INSTR_AT[key];
 if(got)return got;
 var fr=new Float32Array([f]), mag=new Float32Array(1), ph=new Float32Array(1);
 R.hp.getFrequencyResponse(fr,mag,ph);
 var hr=INSTR_SEND*mag[0]*Math.cos(ph[0]), hi=INSTR_SEND*mag[0]*Math.sin(ph[0]), w=2*Math.PI*f/ac.sampleRate, c=2*Math.cos(w);
 return INSTR_AT[key]=instrImpulse(ac.sampleRate).map(function(d){
  /* Goertzel's run through the impulse, then turned back to its start */
  var s1=0, s2=0, n=d.length, i, s;
  for(i=0;i<n;i++){ s=d[i]+c*s1-s2; s2=s1; s1=s; }
  var yr=s1-s2*Math.cos(w), yi=s2*Math.sin(w), a=-w*(n-1),
      re=yr*Math.cos(a)-yi*Math.sin(a), im=yr*Math.sin(a)+yi*Math.cos(a),
      tr=1+hr*re-hi*im, ti=hr*im+hi*re;
  return tr*tr+ti*ti;});}
/* left and right gains for a difference of db in favour of the left, the two
   powers summing to two, which is what one note in each ear at full is */
function instrPan(db){
 var l=Math.sqrt(2/(1+Math.pow(10,-db/10)));
 return [l,Math.sqrt(Math.max(0,2-l*l))];}
/* where each note stands: side -1 left, +1 right, 0 between */
function instrPlaces(notes){
 var order=notes.map(function(n,i){return i;}).sort(function(a,b){return notes[a].f-notes[b].f;}),
     at=[], load={l:0,r:0};
 function put(j,side){ var i=order[j]; at[i]={j:j, side:side, db:j<2?INSTR_NEAR_DB:INSTR_FAR_DB};
  load[side<0?'l':'r']+=notes[i].pk*notes[i].pk; }
 if(notes.length===1){ at[0]={j:0,side:0,db:0}; return at; }
 put(0,-1); put(1,1);
 order.map(function(i,j){return j;}).slice(2).sort(function(a,b){return notes[order[b]].pk-notes[order[a]].pk;})
  .forEach(function(j){ put(j,load.l<=load.r?-1:1); });
 return at;}
/* BUILD ONE CHORD into out. notes are {f, pk, w}: hertz, level, and the
   share of the note and its harmonics. ear is the hertz added on the right,
   0 for the same in both. at is each note's start. Returns what a stop needs:
   g the chord's one gain, osc every oscillator, x the speaker crossings in
   fours, trim what follows the speaker setting, env each note's own rise. */
function instrChord(ac,out,notes,ear,at){
 var R=instrRoom(ac,out), now=ac.currentTime, chord=instrGain(ac,1), two=ac.createChannelMerger(2),
     places=instrPlaces(notes), e={g:chord, osc:[], x:[], trim:[], env:[]}, lfos=[], tones=[], rise=[], n=64;
 two.connect(chord); chord.connect(R.bus);
 if(R.ret)try{R.ret.gain.cancelScheduledValues(now); R.ret.gain.setTargetAtTime(1,now,0.005);}catch(x){}
 notes.forEach(function(note,i){
  var pl=places[i], D=pl.side<0?pl.db:pl.side>0?-pl.db:0, mid=instrPan(D),
      hiD=instrPan(pl.side<0?D+INSTR_DRIFT_DB:D-INSTR_DRIFT_DB), loD=instrPan(pl.side<0?D-INSTR_DRIFT_DB:D+INSTR_DRIFT_DB),
      t=at[i], phase=pl.j*1.3, hz=1/(INSTR_PER+pl.j*INSTR_PER_STEP);
  /* the two sides, each moved by one slow sine of its own period and start */
  var lfo=ac.createOscillator();
  lfo.setPeriodicWave(ac.createPeriodicWave(new Float32Array([0,Math.sin(phase)]),new Float32Array([0,Math.cos(phase)]),{disableNormalization:true}));
  lfo.frequency.setValueAtTime(hz,now); lfo.start(t); lfos.push(lfo);
  /* a gain that swings with it between its two ends */
  var swing=function(g,a,b){ var amt=instrGain(ac,(a-b)/2); instrSet(g.gain,(a+b)/2,now); lfo.connect(amt); amt.connect(g.gain); return amt; };
  var pan=[0,1].map(function(c){ var g=ac.createGain(); swing(g,hiD[c],loD[c]); g.connect(two,0,c); return g;});
  /* SET FOR SPEAKERS the right ear's tone is in both sides at six per cent, and
     a room that lifts its pitch over the note's would let that beat come up. It
     is held back by what the room would add, so the six stays six. */
  var back=function(spk){
   if(!ear||!spk)return 1;
   var a=instrAir(R,ac,note.f), b=instrAir(R,ac,note.f+ear);
   return Math.min(1,Math.sqrt(a[0]/b[0]),Math.sqrt(a[1]/b[1]));};
  /* the room, divided out: with the note at p, left and right, for the speaker setting given */
  var room=function(k,spk,p){
   var m=ear?sndEarMix(spk):[1,1,1,1], h=back(spk), num=0, den=0;
   for(var s=0;s<(ear?2:1);s++){
    var air=instrAir(R,ac,(note.f+s*ear)*k);
    for(var c=0;c<2;c++){ var q=Math.pow(p[c]*m[s*2+c]*(s?h:1),2); num+=q*air[c]; den+=q; }}
   return den>0&&num>0?Math.sqrt(num/den):1;};
  var spk=sndSpk(ac), r1=room(1,spk,mid), im=new Float32Array(note.w.length+1), re=new Float32Array(note.w.length+1);
  note.w.forEach(function(v,k){ im[k+1]=k===0?v:v*(k===1?r1/room(2,spk,mid):1); });
  var wave=ac.createPeriodicWave(re,im,{disableNormalization:true});
  var up=new Float32Array(n);
  for(var q=0;q<n;q++)up[q]=note.pk*(0.5-0.5*Math.cos(Math.PI*q/(n-1)));
  /* each ear's correction at the two ends of the drift, for one setting */
  var ends=function(v){ var h=back(v); return (ear?[1,h]:[1]).map(function(x){return [x/room(1,v,hiD),x/room(1,v,loD)];});};
  var now2=ends(spk), trims=[], ears=(ear?[note.f,note.f+ear]:[note.f]).map(function(f,s){
   var o=ac.createOscillator(), env=ac.createGain(), tr=ac.createGain(), amt=swing(tr,now2[s][0],now2[s][1]);
   o.setPeriodicWave(wave); o.frequency.setValueAtTime(f,now);
   env.gain.setValueAtTime(0,now); env.gain.setValueCurveAtTime(up,t,INSTR_IN);
   o.connect(env); env.connect(tr); o.start(t); tones.push(o); trims.push([tr.gain,amt.gain]); rise.push(env);
   return tr;});
  if(ear){
   e.x=e.x.concat(sndEars(ac,ears[0],ears[1],pan));
   e.trim.push(function(v){ ends(v).forEach(function(ab,s){
    trims[s][0].setTargetAtTime((ab[0]+ab[1])/2,ac.currentTime,SPK_TAU);
    trims[s][1].setTargetAtTime((ab[0]-ab[1])/2,ac.currentTime,SPK_TAU);});});
  }else{ ears[0].connect(pan[0]); ears[0].connect(pan[1]); }
  e.env.push(rise[rise.length-ears.length]);});
 /* the tones last, so the last to end is a tone and not a slow sine */
 e.osc=lfos.concat(tones);
 return e;}
