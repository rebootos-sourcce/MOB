/* ============================================================
   SEAQ SHOWS THE FIELD, 29 December. He watched the sample and said "That's
   cool. Go with it. With the how your awareness is built pop-up." and, of who
   it is for: "somebody who's never understood this or never experienced this
   stuff. They need to be able to kind of get it." So the Field's page card is
   replaced: a square card once, Show me or Skip, then the real page with one
   part lit at a time while SeaQ says what it is, one real tap, and done.

   NOTHING PLAYS BEFORE A PRESS. The voice is the app's one voice (stSrcSpeak),
   asked for only after Show me. There is no free route for these lines: the
   server charges every synthesis to the plan's talking time, so one run costs
   about a minute of it. A line already bought this visit is replayed from
   memory. Where the voice cannot speak (a file off disk, Voice off, a
   refusal) the line is written under the circle instead, and only then.

   AN EMPTY PAGE IS SHOWN WITH A WORKED EXAMPLE, said aloud, and the person's
   own record is put back when the run ends however it ends. It is show only
   (engine/showonly.js), so nothing in the run can write to it.
   ============================================================ */
var FG={on:false, beat:'', gen:0, holes:null, example:false, mute:false, said:[], timers:[], watch:0};
function fgSeen(){ return typeof devGet==='function'&&devGet('fgseen')===true; }
/* a browser that will not keep it still holds to it for this visit, through PP.mem */
function fgSeenSet(on){ if(typeof devSet==='function')devSet('fgseen',!!on); }
function fgCss(){
 if(document.getElementById('fg-css'))return;
 var s=document.createElement('style'); s.id='fg-css';
 s.textContent=[
  '.pp .fg-card{width:min(676px,calc(100vw - 24px),calc(100vh - 24px));height:min(676px,calc(100vw - 24px),calc(100vh - 24px));max-height:none;justify-content:space-between;padding:32px}',
  '.fg-card h2{font-size:34px;margin:0}.fg-card p{margin:8px 0 0;font:400 20px/1.4 var(--sans);color:var(--mid)}',
  '.fg-card .fg-first{font-size:18px;font-weight:600;color:var(--ink)}',
  '.fg-card>.fg-art{flex:1 1 0;min-height:0;width:100%;margin:16px 0}',
  '.fg-btns{display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%;margin-top:16px}',
  '.fg-btns button{min-height:56px;border-radius:999px;border:1.5px solid var(--ink);background:none;color:var(--ink);font:600 18px var(--sans);cursor:pointer}',
  '.fg-btns button.fg-go{background:var(--ink);color:var(--bg,#fff)}',
  '#fgdim{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:199000;pointer-events:none}',
  '#fgorb{position:fixed;left:50%;bottom:24px;margin-left:-28px;width:56px;height:56px;padding:0;border-radius:50%;z-index:199500;border:3px solid #fff;box-sizing:border-box;cursor:pointer;',
  ' background:radial-gradient(circle,#fff 0 7px,#2f6d92 8px 100%);box-shadow:0 0 0 6px rgba(255,255,255,.2)}',
  '#fgorb.talk{animation:fg-talk 1.1s ease-in-out infinite}@keyframes fg-talk{50%{box-shadow:0 0 0 16px rgba(255,255,255,.08)}}',
  '#fgcap{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:199500;pointer-events:none;box-sizing:border-box;width:max-content;max-width:88vw;text-align:center;',
  ' background:#fff;color:#1b1815;border-radius:24px;padding:12px 24px;font:500 18px/1.4 var(--sans);box-shadow:0 8px 30px rgba(0,0,0,.4)}',
  '@media (max-width:600px){.pp .fg-card{padding:24px 16px}.fg-card h2{font-size:22px;padding:0 40px}.fg-card p{font-size:15px}.fg-card .fg-first{font-size:14px}.fg-card>.fg-art{margin:8px 0}',
  ' .fg-btns{margin-top:8px}.fg-btns button{min-height:44px;font-size:16px}#fgorb{bottom:88px}#fgcap{bottom:160px;font-size:15px}}',
  '@media (prefers-reduced-motion:reduce){#fgorb.talk{animation:none}}body.rm #fgorb.talk,body.quiet #fgorb.talk{animation:none}'].join('\n');
 document.head.appendChild(s);}
function fgArt(){
 var i, s='<svg class="fg-art" viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="146" fill="#22272b"/>';
 var at=function(a,r){ return (150+r*Math.cos(a)).toFixed(1)+' '+(150+r*Math.sin(a)).toFixed(1); };
 for(i=0;i<7;i++){ var a=i/7*6.2832-1.57;
  s+='<path d="M'+at(a,132)+'A132 132 0 0 1 '+at(a+.78,132)+'" fill="none" stroke="'+INTRO_COL[i]+'" stroke-width="3"/>'; }
 s+='<circle cx="150" cy="150" r="22" fill="#6b8aa0"/>';
 [[150,62,3],[222,116,4],[214,196,2],[104,224,1],[70,142,5]].forEach(function(d){
  s+='<circle cx="'+d[0]+'" cy="'+d[1]+'" r="9" fill="'+INTRO_COL[d[2]]+'"/>'; });
 return s+'<circle cx="214" cy="196" r="21" fill="none" stroke="#fff" stroke-width="3"/></svg>';}
/* the card, in the page pop-up's own shell, so it yields, shuts and is turned
   off the way every other page's card is (ui/pagepop.js) */
function fgCard(){
 ppCss(); fgCss(); fgEnd();
 var h=document.createElement('div');
 h.id='pgpop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','pp-h');
 h.innerHTML='<div class="pp-card fg-card" tabindex="-1">'
  +(gdRows('field').length?'<div class="pp-ft"><button type="button" data-ppshow="1" aria-label="Name the parts" data-tip-k="Name the parts" data-tip="Rings each part of this screen, with no sound.">'+ppIco('rings')+'</button></div>':'')
  +'<div><h2 id="pp-h">How your awareness is built</h2><p>See what bends the way you notice the world.</p></div>'
  +fgArt()
  +'<div style="width:100%"><p class="fg-first">Watch first. Then you tap one dot.</p><div class="fg-btns">'
  +'<button type="button" class="fg-go" data-ppok="1">Show me</button><button type="button" data-ppskip="1">Skip</button></div></div></div>';
 PP.open=true; PP.key=pagePopKey(); PP.back=document.activeElement; PP.pick=null;
 document.body.appendChild(h);
 h.querySelector('[data-ppok]').onclick=function(e){ e.stopPropagation(); PP.back=null; pagePopClose(true); fgStart(); };
 h.querySelector('[data-ppskip]').onclick=function(){ pagePopClose(true); };
 var show=h.querySelector('[data-ppshow]');
 if(show)show.onclick=function(){ pagePopClose(true); guideOpen(); };
 h.querySelector('[data-ppok]').focus({preventScroll:true});
 if(typeof rbStill==='function'&&rbStill())h.classList.add('in');
 else requestAnimationFrame(function(){ h.classList.add('in'); });
 PP.watch=setInterval(function(){ if(pagePopKey()!==PP.key||ppBusy())pagePopClose(false); },300);
 return true;}

/* ---------- where things are on the page ---------- */
function fgEl(q){ var e=document.querySelector(q); if(!e)return null; var r=e.getBoundingClientRect(); return (r.width>3&&r.height>3)?e:null; }
function fgBox(q,pad){
 for(var i=0;i<q.length;i++){ var e=fgEl(q[i]); if(!e)continue; var r=e.getBoundingClientRect();
  return [{x:r.left-pad,y:r.top-pad,w:r.width+2*pad,h:r.height+2*pad,r:22}]; }
 return []; }
/* the wheel's targets as it last drew them, in canvas pixels */
function fgHits(k){ return (typeof HIT!=='undefined'?HIT:[]).filter(function(h){ return h.k===k; }); }
function fgCv(){ return document.getElementById('cv').getBoundingClientRect(); }
function fgRound(x,y,r){ return {x:x-r,y:y-r,w:2*r,h:2*r,r:r}; }
function fgRing(kinds){
 var R=0, cx=0, cy=0, c=fgCv();
 kinds.forEach(function(k){ fgHits(k).forEach(function(h){ if(h.r1>R){ R=h.r1; cx=h.cx; cy=h.cy; } }); });
 return R?[fgRound(c.left+cx,c.top+cy,R+8)]:fgBox(['#cv'],0); }
function fgPoint(h){
 var c=fgCv();
 if(h.x!==undefined)return {x:c.left+h.x,y:c.top+h.y};
 var a=(h.a0+h.a1)/2, m=(h.r0+h.r1)/2;
 return {x:c.left+h.cx+Math.cos(a)*m,y:c.top+h.cy+Math.sin(a)*m}; }
function fgDots(){ return fgHits('fet').concat(fgHits('sab')).filter(function(h){ return h.x!==undefined&&h.o; }); }
/* the one they are asked to tap: the fetter holding the most, then a saboteur,
   and on a page with neither the body spot holding the most */
function fgTarget(){
 var w=function(h){ return h.k==='fet'?(S.charge[h.o.nm]||0):0; };
 var d=fgDots().sort(function(a,b){ return (b.k==='fet')-(a.k==='fet')||w(b)-w(a); });
 if(d.length)return d[0];
 return fgHits('node').sort(function(a,b){ return b.n.sq-a.n.sq; })[0]||null; }
function fgSpot(){
 var h=fgTarget(); if(!h)return [];
 var p=fgPoint(h); return [fgRound(p.x,p.y,Math.max(22,Math.min(30,fgCv().width/21)))]; }
function fgDoor(){
 var all=document.querySelectorAll('button,[role="tab"],a');
 for(var i=0;i<all.length;i++){ var e=all[i];
  if(e.textContent.trim()==='Discover'&&e.getBoundingClientRect().width>0)return e; }
 return null; }
function fgDoorBox(){
 var e=fgDoor(); if(!e)return [];
 var r=e.getBoundingClientRect(); return [{x:r.left-8,y:r.top-8,w:r.width+16,h:r.height+16,r:22}]; }

/* ---------- the light ---------- */
function fgPaint(){
 if(!FG.on||!FG.holes)return;
 var NS='http://www.w3.org/2000/svg', s=document.getElementById('fgdim');
 if(!s){ s=document.createElementNS(NS,'svg'); s.id='fgdim'; s.setAttribute('aria-hidden','true'); document.body.appendChild(s); }
 var m='', rings='';
 FG.holes().forEach(function(q){
  var a='x="'+Math.round(q.x)+'" y="'+Math.round(q.y)+'" width="'+Math.round(q.w)+'" height="'+Math.round(q.h)+'" rx="'+Math.round(q.r)+'"';
  m+='<rect '+a+' fill="#000"/>'; rings+='<rect class="fg-lit" '+a+' fill="none" stroke="#fff" stroke-width="3"/>'; });
 var html='<defs><mask id="fg-m"><rect width="100%" height="100%" fill="#fff"/>'+m+'</mask></defs><rect width="100%" height="100%" fill="rgba(6,8,11,.74)" mask="url(#fg-m)"/>'+rings;
 if(s._h!==html){ s._h=html; s.innerHTML=html; }}
/* a phone stacks the page, so the part is brought into view before it is lit */
function fgLight(holes,see){
 var e=see&&fgEl(see); if(e)e.scrollIntoView({block:'center'});
 FG.holes=holes; fgPaint(); }

/* ---------- the voice ---------- */
function fgLater(f,ms){ var t=setTimeout(f,ms); FG.timers.push(t); return t; }
function fgWritten(text){
 var c=document.getElementById('fgcap');
 if(!c){ c=document.createElement('p'); c.id='fgcap'; c.setAttribute('role','status'); document.body.appendChild(c); }
 c.textContent=text; }
function fgLine(text,gen,done){
 var over=false, orb=document.getElementById('fgorb'), read=1400+text.split(' ').length*360;
 var fin=function(){ if(over||gen!==FG.gen)return; over=true; if(orb)orb.classList.remove('talk'); fgLater(done,300); };
 var written=function(){ if(over||gen!==FG.gen)return; FG.mute=true; fgWritten(text); fgLater(fin,read); };
 if(orb)orb.classList.add('talk');
 FG.said.push(text);
 if(FG.mute||srcVoiceWhyNot()){ written(); return; }
 var back=false;
 stSrcSpeak(text,{kind:'reading', onEnd:function(played){ back=true; if(played)fin(); else written(); }});
 /* a voice that never answers must not leave the page dark */
 fgLater(function(){ if(!back&&!over&&gen===FG.gen){ srcVoiceCut(); written(); } },20000);}
function fgSay(list,done){
 var gen=FG.gen, i=0;
 (function next(){ if(gen!==FG.gen)return; if(i>=list.length){ if(done)done(); return; } fgLine(list[i++],gen,next); })(); }

/* ---------- the run ---------- */
var FG_EMPTY='Yours is still empty, so this one is made up.';
/* beat, what is lit, what is brought into view, what is said */
/* a phone has no bars on the left, so it is not told about them */
function fgBeats(){
 return [
  ['where', function(){ return fgRing(['dom']); }, '#cv', ['This is a picture of how your awareness is built.'].concat(FG.example?[FG_EMPTY]:[])],
  ['why', function(){ var d=fgDots(); return d.length?d.map(function(h){ var p=fgPoint(h); return fgRound(p.x,p.y,18); }):fgRing(['dom']); }, '#cv',
    ['Things that happen to you can bend how you notice the world.','This shows where that sits.']],
  ['shapes', function(){ return fgRing(['node']); }, '#cv', ['Spots in your body link up and make shapes.','Each spot has its own tone.']],
  ['panel', function(){ return fgBox(['#insight','#rpanel'],2); }, '#insight',
    ['Pick a spot or a dot to see how it works in you.','Then let it go now with the Release button.','You can add a daily habit for it in Flow.'],
    function(){ ppWheelOpen('node'); }],
  ['tone', function(){ return fgBox(['#insharm'],8); }, '#insharm', ['You can play the tone for one spot.']],
  ['left', function(){ return fgBox(['#lcol'],4); }, '#lcol', ['This side shows what the hard stuff is costing you.'],null,'#frows'],
  ['heal', function(){ return fgBox(['#bRel','#insight','#rpanel'],8); }, '#bRel',
    ['Something happened, and your mind held on to it, like a wave that keeps rolling.','You say the words out loud, you feel it, and the wave can settle.','You do the healing.','We show you where.']]]; }
function fgStart(){
 if(FG.on||!document.getElementById('cv'))return;
 fgCss();
 /* their own Voice switch and chosen voice, read before an example can stand
    in: asked afterwards they were the example's, and Voice off still spoke */
 var ui=(CURP&&CURP.ui)||{}, off=ui.voice===false, name=ui.voiceName;
 FG.on=true; FG.gen++; FG.said=[]; FG.mute=off; FG.beat=''; FG.example=false;
 if(compute().unread){
  var i=PEOPLE.findIndex(function(p){ return p.nm==='Marcus'; });
  if(typeof YOU_T!=='undefined'&&YOU_T)persistNow();
  if(S.who===0)mirrorYou();
  if(i>0){ FG.example=true; loadP(i); if(name&&CURP.ui)CURP.ui.voiceName=name; render(); }}
 var orb=document.createElement('button');
 orb.type='button'; orb.id='fgorb'; orb.setAttribute('aria-label','Stop SeaQ showing this page');
 document.body.appendChild(orb); orb.focus({preventScroll:true});
 /* the page moved on by itself, a release or the safety door: the run gives way */
 FG.watch=setInterval(function(){
  var away=guideKey()!=='field'||(typeof RUN!=='undefined'&&RUN.open)||(typeof stSafe==='function'&&stSafe())||(typeof ST_LISTEN!=='undefined'&&ST_LISTEN);
  if(away)fgEnd(); else fgPaint(); },100);
 var beats=fgBeats(), at=0, gen=FG.gen;
 FG.beat='where'; fgLight(beats[0][1],beats[0][2]);
 /* the wheel draws itself in before it is lit for keeps */
 fgLater(function step(){
  if(gen!==FG.gen)return;
  var b=beats[at++];
  if(!b){ fgAsk(); return; }
  if(b[5]&&!fgEl(b[5])){ step(); return; }
  if(b[4])b[4]();
  fgLater(function(){ FG.beat=b[0]; fgLight(b[1],b[2]); fgSay(b[3],step); }, b[4]?350:0); },500);}
function fgAsk(){
 S.pin=null; render();
 if(!fgTarget()){ fgNext(); return; }
 FG.beat='do'; fgLight(fgSpot,'#cv');
 var gen=FG.gen;
 fgSay(['Your turn.','Tap the dot in the light.'],function(){
  fgLater(function(){ if(FG.beat==='do'&&gen===FG.gen)fgSay(['Tap the dot in the light.']); },9000); }); }
/* their tap, handed to the wheel's own press (hitPress, ui/ui.js) with the
   dot that is lit. Sent to the canvas as a point, it was hit tested again, and
   on a phone's small wheel SeaQ said Disgust over an Insight panel reading
   Cynicism */
function fgPress(){
 var h=fgTarget(); if(!h)return null;
 S.pin=null; hitPress(h,{shiftKey:false});
 return h; }
function fgAnswer(){
 var h=fgPress(); if(!h){ fgNext(); return; }
 FG.gen++; FG.timers.forEach(clearTimeout); FG.timers=[]; srcVoiceCut();
 var cap=document.getElementById('fgcap'); if(cap)cap.remove();
 FG.beat='answer';
 var list, at=fgPoint(h), c=fgCv(), rel={x:at.x-c.left,y:at.y-c.top};
 if(h.k==='node')list=['This is one spot in your body.','Beside it you can read how it works in you.'];
 else{
  var nm=String(h.o.nm);
  list=['This one is '+(h.k==='fet'?nm.toLowerCase():'called '+nm)+'.'];
  if(h.k==='fet'&&h.o.opp)list.push('The other side of it is '+String(h.o.opp).toLowerCase()+'.'); }
 var gen=FG.gen;
 fgLater(function(){
  if(gen!==FG.gen)return;
  fgLight(function(){ var k=fgCv(); return [fgRound(k.left+rel.x,k.top+rel.y,26)].concat(fgBox(['#insight','#rpanel'],2)); },'#insight');
  fgSay(list,fgNext); },250);}
function fgRestore(){
 if(!FG.example)return;
 FG.example=false; loadP(0); S.pin=null; render(); }
function fgNext(){
 var made=FG.example, list;
 FG.beat='next';
 if(made){
  fgRestore();
  list=['Your own wheel is still empty.','To fill it, tap Discover.','Then say what happened to you.'];
  fgLight(function(){ return fgDoorBox().concat(fgRing(['dom'])); },'#cv');
 }else{
  list=['When you are ready to let it go, press Release.','To add what happened next, tap Discover.'];
  fgLight(function(){ return fgDoorBox().concat(fgBox(['#bRel'],8)); },'#bRel');
 }
 fgSay(list,function(){ fgLater(fgEnd,5000); }); }
/* every way out comes through here */
function fgEnd(){
 if(!FG.on)return;
 FG.on=false; FG.gen++; FG.timers.forEach(clearTimeout); FG.timers=[]; clearInterval(FG.watch);
 srcVoiceCut();
 ['fgdim','fgorb','fgcap'].forEach(function(id){ var e=document.getElementById(id); if(e)e.remove(); });
 FG.beat=''; FG.holes=null;
 fgRestore(); }

/* ---------- any other tap, or Escape, stops it ---------- */
function fgIn(e,holes){
 return holes.some(function(q){ return e.clientX>=q.x&&e.clientX<=q.x+q.w&&e.clientY>=q.y&&e.clientY<=q.y+q.h; }); }
/* A TAP AND NOT A TOUCH: it ends on the click, so a thumb scrolling a phone
   does not stop it, and nothing under the tap ever hears it */
function fgTap(e){
 if(!FG.on)return;
 if(FG.beat==='next'&&fgIn(e,fgDoorBox())){ if(e.type==='click')setTimeout(fgEnd,0); return; }
 e.stopImmediatePropagation();
 if(e.type!=='click')return;
 e.preventDefault();
 var t=e.target, onOrb=!!(t&&t.id==='fgorb');
 if(FG.beat==='do'&&(onOrb?e.detail===0:fgIn(e,fgSpot()))){ setTimeout(fgAnswer,0); return; }
 fgEnd(); }
if(typeof addEventListener==='function'&&typeof document!=='undefined'){
 ['pointerdown','pointerup','mousedown','mouseup','click','dblclick'].forEach(function(t){ addEventListener(t,fgTap,true); });
 addEventListener('keydown',function(e){
  if(!FG.on||e.key!=='Escape')return;
  e.preventDefault(); e.stopImmediatePropagation(); fgEnd(); },true);
 addEventListener('pagehide',fgEnd); }
