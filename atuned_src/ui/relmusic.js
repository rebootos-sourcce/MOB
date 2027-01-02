/* ============================================================
   MUSIC UNDER A RELEASE, 2 January. His words: "that gentle music is a good
   option for the audiobook. Can you add that to the quick release and to the
   release as an option? ... The binaural and the music is very subtle."
   The bed he heard is ui/medsound.js's own, the Love journey's music alone:
   no tones from it (Binaural stays its own switch), no recording, no hiss. It
   plays into the release's one sound context (bedCtx), so there is one
   context and no second player. Off until he turns it on; remembered on the
   profile like the other two (CURP.ui.music).
   IT FOLLOWS THE SCREEN AND NOTHING ELSE. It plays only while a release is on
   screen with its Pause button reading Pause, which is the one thing every
   walker, ordinary and Quick, keeps true. So Pause, End, the rest, the
   results, closing and hiding the page all stop it without a hook in each.
   LEVEL: the music bus is set 18 dB under the voice's .1 speech level and
   gives up six more while a line is spoken (medLevels, measured on rendered
   sound by tests/release-screen.js).
   ============================================================ */
var REL_MUSIC={g:null, knob:null, timer:0, at:0, said:false};
var REL_MUSIC_RMS=.0126, REL_MUSIC_RAW=.047, REL_MUSIC_DIP=.5;
function relMusicOn(){
 return !!(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.music);}
function relMusicLive(){
 if(!relMusicOn()||document.hidden)return false;
 var h=document.getElementById('rel'), p=document.getElementById('relqrpause')||document.getElementById('relpause');
 if(!h||h.style.display==='none')return false;
 /* the Quick opening has no Pause; its one control is Skip */
 if(document.getElementById('relqrwalk'))return true;
 if(!p||p.getAttribute('aria-label')!=='Pause')return false;
 return !document.getElementById('relrest')&&!document.getElementById('relqrskip');}
function relMusicStart(ac){
 var plan=medPlan({id:'love'},20,medOrder(null));
 var knob=ac.createGain(); knob.gain.value=REL_MUSIC_RMS/REL_MUSIC_RAW; knob.connect(sndOut(ac));
 var at=ac.currentTime+.08;
 REL_MUSIC.g=medGraph(ac,knob,plan,{from:0,at:at,spk:true,surround:false,only:'music',id:'love',rise:4});
 REL_MUSIC.knob=knob; REL_MUSIC.at=at; REL_MUSIC.g.pump(8);}
function relMusicStop(){
 var g=REL_MUSIC.g; if(!g)return;
 REL_MUSIC.g=null; REL_MUSIC.knob=null; g.stop(1.2);}
function relMusicTick(){
 var h=document.getElementById('rel'), up=!!h&&h.style.display!=='none';
 if(!relMusicLive()){relMusicStop(); if(!up){clearInterval(REL_MUSIC.timer); REL_MUSIC.timer=0;} return;}
 var ac=bedCtx(); if(!ac)return;
 clearTimeout(BED_NAP);
 try{
  if(REL_MUSIC.g&&ac.currentTime-REL_MUSIC.at>REL_MUSIC.g.plan.sec-10)relMusicStop();
  if(!REL_MUSIC.g)relMusicStart(ac);
  REL_MUSIC.g.pump(ac.currentTime-REL_MUSIC.at+8);
  var talk=typeof STUDIO!=='undefined'&&STUDIO.el&&!STUDIO.el.paused&&!STUDIO.el.ended;
  REL_MUSIC.knob.gain.setTargetAtTime(REL_MUSIC_RMS/REL_MUSIC_RAW*(talk?REL_MUSIC_DIP:1),ac.currentTime,talk?.12:.6);
 }catch(e){
  clearInterval(REL_MUSIC.timer); REL_MUSIC.timer=0; relMusicStop();
  if(!REL_MUSIC.said){REL_MUSIC.said=true; status('The music would not start in this browser. The release carries on without it.','fail');}}}
/* asked by every draw of a release and by the switches; the tick ends itself */
function relMusicWatch(){
 if(!relMusicOn()){relMusicStop(); return;}
 if(!REL_MUSIC.timer)REL_MUSIC.timer=setInterval(relMusicTick,250);}
document.addEventListener('visibilitychange',function(){if(document.hidden)relMusicStop();});
window.addEventListener('pagehide',relMusicStop);
/* the row in the release's own switches, beside Binaural tone */
function relMusicRow(){
 if(typeof accTog!=='function'||typeof bedCan!=='function'||!bedCan())return '';
 return accTog('Music','relmusic',relMusicOn(),'','','A quiet music bed under the release. Off until you turn it on.',true);}
