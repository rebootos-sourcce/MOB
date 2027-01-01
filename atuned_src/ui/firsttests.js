/* ============================================================
   THE SIGNAL TEST AND THE OBSERVER TEST, THE HOST HALF. 24 December. What
   they say and how they step is engine/data/firsttests.js and
   engine/firsttests.js; this draws one thing at a time and saves at the end.

   ASKED FOR BY VOICE, 28 December, his words: "CQ should be able to do that
   from story mode". "Run the signal test" or "observer mode", said or typed on
   the Story page, and SeaQ walks it in her own voice with nothing drawn, the
   way she walks a ritual (ui/ritsay.js): it waits for "we will begin", speaks
   each step's say lines, holds the step's own time, and at the question takes
   the answer and keeps none of it. The bottom of this file.

   WHERE A PERSON MEETS THEM. Two presses under the Avatar's own entries in the
   left menu (ftRailHTML, team pick), which start the test from its first card.
   THE SIGNAL TEST IS THE FIRST SECRET DOOR, 28 December (SIG29). It opens
   only when asked. Once the avatar is set up SeaQ's ring turns green, and
   pressing it, or saying "open my secret", starts the test (ftDoorOpen). It
   no longer opens by itself on the Avatar page. The observer
   test stands between Begin and a person's first release (ftBefore, called by
   relStart and the Quick Release's Begin in ui/release.js). Both have a mark
   on the Avatar's stage, one each side of the figure's head: an open ring
   until it is done and a closed one after, and a press runs it again.

   ONE THING ON THE SCREEN. A symbol, a header of a few words from the data,
   at most one short line under it, and the controls. What the test is for is
   the symbol's meaning, on hover, tap and focus (gloss.js), and is printed
   nowhere.

   LEAVING IS ALWAYS ONE PRESS and never costs the place: the cross and Escape
   keep the step it was left on, on this device. Skip is said once and heard:
   nobody is asked again, and the mark stays for the day they want it.

   NOTHING IS SAID TO BE KEPT BEFORE IT IS. The date is written when the last
   step is reached, and a refused save stays on the step it was on, takes the
   date back off the record in hand and leaves Next standing to try again.

   THE CARD SPEAKS NOTHING AND LISTENS TO NOTHING. A page put in the background
   pauses it, so a test is never finished by a tab nobody was looking at.
   ============================================================ */
var FTU={open:false, run:null, pid:null, el:null, from:null, then:null, busy:false, keys:false, t:0, at:0};
var FT_TICK_MS=100, FT_R=74, FT_C=2*Math.PI*FT_R;
/* the marks, ring and never fill, on the house 24 grid */
var FT_IC={
 signal:'<path d="M2.5 12h4l2.5-6 5 12 2.5-6h5"/>',
 observer:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>',
 /* the breath is the ring itself, opening on the way in, with the word in it */
 breath:'<circle cx="12" cy="12" r="11"/>',
 ground:'<path d="M12 3v11M8 10.5l4 4 4-4M4 20h16"/>',
 throat:'<path d="M8.5 3v5.5c0 3.5-2 4.5-5.5 6.5M15.5 3v5.5c0 3.5 2 4.5 5.5 6.5"/><circle cx="12" cy="12.5" r="2.5"/>',
 yes:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 no:'<path d="M6 6l12 12M18 6L6 18"/>',
 smell:'<path d="M13 3c0 5-5 8-5 12a3 3 0 0 0 3 3h4M8.5 20.5c1.6.8 3.4.8 5 0"/>',
 sound:'<path d="M7 9.500a5 5 0 0 1 10 0c0 4-3.5 4-3.5 7.500a3 3 0 0 1-5.5 1.600M10 9.500a2 2 0 0 1 4 0c0 1.7-1.7 1.9-1.7 3.7"/>',
 thought:'<path d="M7.5 15.500a4 4 0 1 1 .6-7.900A5 5 0 0 1 17.6 9a3.3 3.3 0 0 1-.4 6.500z"/><circle cx="7" cy="19.5" r="1.2"/>'};
var FT_X='<path d="M6 6l12 12M18 6L6 18"/>';
function ftSvg(d,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+d+'</svg>';}
/* the record these may be written to: the person's own, never an example */
function ftOwn(){return typeof CURP!=='undefined'&&CURP&&typeof avOwn==='function'&&avOwn()&&!showOnly()?CURP:null;}
/* never by itself under ?dev=1, the door every gate comes in by, unless the
   address asks for it, which is how tests/firsttests.js gets in */
function ftAuto(){return !(typeof DEV_SKIP!=='undefined'&&DEV_SKIP)||/(?:^|[?&])firsttests=1(?:&|$)/.test(location.search||'');}
function ftCss(){
 if(document.getElementById('ft-css'))return;
 var st=document.createElement('style'); st.id='ft-css';
 st.textContent=[
  /* the ground is the Avatar stage's own, whatever the lighting: the screen goes still */
  '#ft{position:fixed;inset:0;z-index:93;box-sizing:border-box;padding:24px;background:#101214;color:#EFEDE8;display:grid;',
  ' grid-template-rows:44px 1fr auto;justify-items:center;overflow:auto;overscroll-behavior:contain}',
  /* the tip stands at 60 and this sheet at 93, so every meaning asked for here
     opened behind the sheet and nobody saw it */
  'body:has(#ft) #tip{z-index:94}',
  '#ft *{box-sizing:border-box}',
  /* the two presses in the left menu: a row of two under the tiles, even, the same gap and corners */
  '.avr-tests{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:calc(8px*var(--tk,1));padding:0 0 calc(12px*var(--tk,1));flex:none}',
  '.avr-test{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:max(44px,calc(56px*var(--tk,1)));margin:0;padding:0 4px;white-space:nowrap;border:0;border-radius:14px;background:transparent;box-shadow:inset 0 0 0 1px rgba(27,23,20,.10);color:inherit;font:inherit;font-size:calc(13px*var(--tk,1));cursor:pointer}',
  '.avr-test svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
  '.avr-test:hover{background:rgba(27,23,20,.04)}',
  '.avr-test:focus-visible{outline:2px solid #2F6E92;outline-offset:1px}',
  'body.snowdark .avr-test{box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}',
  '#ft:focus{outline:none}',
  '.ft-x{justify-self:end;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:#B9B6AF;display:grid;place-items:center;cursor:pointer}',
  '.ft-x svg{width:22px;height:22px}',
  '#ft svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  '.ft-m{align-self:center;display:flex;flex-direction:column;align-items:center;gap:24px;width:100%;max-width:420px;text-align:center;padding:24px 0}',
  '.ft-ring{position:relative;width:168px;height:168px;flex:0 0 auto;display:grid;place-items:center;border-radius:50%}',
  '.ft-ring .ft-arc{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}',
  '#ft .ft-arc circle{stroke-width:2}',
  '.ft-arc .ft-tr{stroke:#33383D}.ft-arc .ft-go{stroke:#7FB4D2}',
  '.ft-ic{width:56px;height:56px;color:#EFEDE8;transition:transform .1s linear}',
  '.ft-io{position:absolute;font-size:17px;font-weight:600}',
  /* the words keep one height, so the symbol stands still from step to step */
  '.ft-t{display:flex;flex-direction:column;align-items:center;gap:20px;min-height:184px}',
  '.ft-h{margin:0;font-size:26px;font-weight:600;line-height:1.25;color:#EFEDE8;text-wrap:balance}',
  '.ft-nb{white-space:nowrap}',
  '.ft-cue{margin:-10px 0 0;font-size:16px;line-height:1.4;color:#B9B6AF}',
  '.ft-dots{display:flex;gap:8px;height:10px;align-items:center}',
  '.ft-dots i{width:10px;height:10px;border-radius:50%;border:1.500px solid #6A7076}',
  '.ft-dots i.on{border-color:#7FB4D2;background:#7FB4D2}',
  '.ft-act{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;min-height:44px;padding-bottom:max(16px,env(safe-area-inset-bottom))}',
  '.ft-b{min-width:96px;min-height:44px;padding:0 16px;border-radius:22px;border:1px solid #6A7076;background:transparent;color:#EFEDE8;font:inherit;font-size:16px;cursor:pointer}',
  '.ft-b.pri{background:#EFEDE8;border-color:#EFEDE8;color:#101214;font-weight:600}',
  '#ft :focus-visible{outline:2px solid #7FB4D2;outline-offset:3px}',
  '#ft .ft-ring:focus-visible{outline-offset:6px}',
  '@media (max-height:560px){.ft-ring{width:112px;height:112px}.ft-ic{width:40px;height:40px}.ft-m{gap:16px;padding:8px 0}}',
  '@media (prefers-reduced-motion:reduce){.ft-ic{transition:none}}',
  /* the two marks on the stage, one each side, level */
  '.ftl{position:absolute;z-index:3;top:0;display:flex;flex-direction:column;align-items:center;gap:4px;width:72px;min-height:68px;padding:0;border:0;background:transparent;',
  ' color:#C9C6BF;font:inherit;font-size:13px;line-height:1.3;cursor:pointer}',
  '.ftl[data-ft="signal"]{left:0}.ftl[data-ft="observer"]{right:0}',
  '.ftl span{width:44px;height:44px;border-radius:50%;border:1.500px dashed #8B9198;display:grid;place-items:center}',
  '.ftl[data-state="done"] span{border-style:solid;border-color:#7FB4D2;color:#7FB4D2}',
  '.ftl svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  '.ftl:focus-visible{outline:2px solid #7FB4D2;outline-offset:4px;border-radius:8px}'
 ].join('\n');
 document.head.appendChild(st);}

/* ---------------- the marks on the Avatar, and the ring ---------------- */
var FT_SAID={done:'done', part:'not finished', passed:'not done', pending:'not done'};
/* CALLED BY THE SETUP RING (avqRing, ui/avatarui.js) with whether a question
   waits, and answers whether that red ring stands: a question only. A test
   waiting is never red: red is a warning, and the first test is a reward with
   SeaQ's green ring (ftDoorDue below), so there is one ring at a time. */
function ftRing(asked){
 var p=ftOwn(), W=ftWaiting(p), box=document.querySelector('#avbody .avb-fig');
 ftRailSync(p);
 if(box){
  box.querySelectorAll('.ftl').forEach(function(b){b.remove();});
  if(p&&AV.sub==='becoming'&&AV.face!=='iq'){
   ftCss();
   box.insertAdjacentHTML('beforeend',FT_ORDER.map(function(k){
    var T=FT_TESTS[k], s=ftState(p,k);
    return '<button type="button" class="ftl" data-ft="'+k+'" data-state="'+s+'" aria-label="'+esc(T.nm+', '+FT_SAID[s])+'"'
     +' data-tip-k="'+esc(T.nm)+'" data-tip="'+esc(unpackOf(T.gloss))+'"><span>'+ftSvg(FT_IC[k])+'</span>'+esc(T.nm.split(' ')[0])+'</button>';}).join(''));
   box.querySelectorAll('.ftl').forEach(function(b){b.onclick=function(){ftOpen(b.getAttribute('data-ft'));};});}}
 document.body.setAttribute('data-ftwait',String(W.length));
 return !!asked;}

/* THE LEFT MENU'S TWO PRESSES, drawn by avRailHTML (ui/avatarui.js). Own
   record only. A press here starts the test from its first card. */
function ftSaid(p,k){return FT_TESTS[k].nm+', '+FT_SAID[ftState(p,k)];}
function ftRailHTML(){
 var p=ftOwn(); if(!p)return '';
 ftCss();
 return '<div class="avr-tests" role="group" aria-label="Signal and observer tests">'+FT_ORDER.map(function(k){
  var T=FT_TESTS[k];
  return '<button type="button" class="avr-test" data-avtest="'+k+'" aria-label="'+esc(ftSaid(p,k))+'" data-tip-t="'+esc(T.nm)+'" data-tip="'+esc(unpackOf(T.gloss))+'">'
   +ftSvg(FT_IC[k])+'<span>'+esc(T.nm)+'</span></button>';}).join('')+'</div>';}
function ftRailSync(p){
 if(p)document.querySelectorAll('#avrail [data-avtest]').forEach(function(b){b.setAttribute('aria-label',ftSaid(p,b.getAttribute('data-avtest')));});}
function ftFresh(k){var p=ftOwn(); if(!p)return false; ftPut(p.id,k,null); return ftOpen(k);}

/* ---------------- the first secret door, and the first release ----------------
   "After they've set up something, they done an avatar setup, they get the
   ring, and when they ask, open my secret, hey, take a signal test." The
   owner, 28 December; the ring is green, his ruling the same day. Set up is
   the two people of the avatar (hubSetLeft, ui/hubsetup.js), read off the
   record on every paint. A test that was skipped is not offered again. */
function ftDoorDue(){
 var p=ftOwn(); if(!p||FTU.open||ftvOn()||hubSetLeft().length)return false;
 var s=ftState(p,'signal'); return s==='pending'||s==='part';}
/* pressed: by the ring. Asked by voice or typed, the line goes back to be
   said. With no voice the test is the card, which needs none. */
function ftDoorOpen(pressed){
 if(!ftDoorDue())return false;
 HUB.armed=null; HUB.set=null;
 /* a press on another page opens the card there: the button never turns the
    page, 1 January. Asked aloud or typed, SeaQ walks it on the Story page */
 if(ftvCant()||pressed&&S.tab!==TABREAL(TAB.STORY)){ftOpen('signal'); return 'Here is your first secret.';}
 if(S.tab!==TABREAL(TAB.STORY)){if(typeof STV!=='undefined'&&STV)STV.dash=false; setTab(TAB.STORY);}
 else if(typeof STV!=='undefined'&&STV&&STV.dash){STV.dash=false; render();}
 ftvStart('signal');
 /* a press is a call for SeaQ, so she listens for the word once she has asked
    for it. Asked aloud, the microphone is already theirs */
 if(FTV)FTV.mic=!!pressed;
 ftRingSync();
 return 'Here is your first secret.';}
function ftRingSync(){
 if(typeof avqRing==='function'&&S.tab===TABREAL(TAB.INTAKE))avqRing();
 if(typeof questRingPaint==='function')questRingPaint();
 if(typeof sxSoon==='function')sxSoon();}
/* THE RELEASE OFFERED AT THE END, a separate thing from the test, and only on
   a yes. It asks for the story, the release's own first question. */
function ftRelease(){return (typeof hrOpening==='function'&&hrOpening(false))||hrAsk({});}
function ftReleaseGo(){
 setTab(TAB.STORY); if(typeof STV!=='undefined'&&STV&&STV.dash){STV.dash=false; render();}
 HUB.pressing=true; try{hubSay(ftRelease());}finally{HUB.pressing=false;}}
/* STRAIGHT BEFORE A FIRST RELEASE. go is the release's own start. True means
   the test stands and the release waits for it: finished or skipped, go runs
   on that same press, so the sound the release makes still has a press behind
   it. Left with the cross, the release has not started and Begin is there. */
function ftBefore(go){
 if(FTU.open)return true;
 var p=ftAuto()?ftOwn():null;
 return !!p&&ftObserverDue(p)&&ftOpen('observer',go);}

/* ---------------- the player ---------------- */
function ftOpen(k,then){
 var p=ftOwn(); if(!p||FTU.open||!ftTest(k))return false;
 ftvEnd();
 ftCss();
 FTU.open=true; FTU.pid=p.id; FTU.then=then||null; FTU.from=document.activeElement; FTU.busy=FTU.keys=false;
 /* a finished test pressed again starts over, it has no place to go back to */
 FTU.run=ftPick(p.id,k);
 var d=document.createElement('div'); d.id='ft'; d.tabIndex=-1;
 d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-label',FT_TESTS[k].nm);
 document.body.appendChild(d); FTU.el=d;
 d.addEventListener('click',ftPress);
 addEventListener('keydown',ftKey,true);
 document.addEventListener('visibilitychange',ftHide);
 ftPaint(); FTU.at=Date.now(); FTU.t=setInterval(ftBeat,FT_TICK_MS);
 return true;}
function ftClose(){
 if(!FTU.open)return;
 clearInterval(FTU.t); FTU.open=false;
 removeEventListener('keydown',ftKey,true);
 document.removeEventListener('visibilitychange',ftHide);
 var k=FTU.run.k; if(FTU.el&&FTU.el.parentNode)FTU.el.parentNode.removeChild(FTU.el);
 FTU.el=null;
 ftRingSync();
 /* focus goes back only for a person on the keyboard: on a phone it would open the mark's tooltip over the page */
 var f=FTU.from; FTU.from=null; if(!FTU.keys)return;
 /* back to the same kind of press it came from: the menu's (which starts over) or the stage's mark (which picks up) */
 if(!f||!f.isConnected||f===document.body)f=document.querySelector(f&&f.getAttribute&&f.getAttribute('data-avtest')?'#avrail [data-avtest="'+k+'"]':'.ftl[data-ft="'+k+'"]');
 if(f&&f.focus)try{f.focus({preventScroll:true});}catch(e){}}
function ftLeave(){
 var end=(ftStepOf(FTU.run)||{}).kind==='end';
 if(!end)ftPlace(FTU.pid,FTU.run);
 FTU.then=null; ftClose();}
function ftGo(){var go=FTU.then; FTU.then=null; ftClose(); if(go)go();}
/* the date, kept or put back */
function ftSaveDate(k,pid){
 var p=ftOwn();
 if(!p||p.id!==pid){status('Not saved. This is not your own profile.','fail');return false;}
 var had=p.practice, r=ftFinish(had||null,k);
 if(!r.ok){status('Not saved. '+(r.errs[0]||''),'fail');return false;}
 if(!r.again){
  p.practice=r.P;
  if(!pSave()){p.practice=had; status('Not saved. Storage is full or blocked, so this would not survive a reload.','fail');return false;}}
 ftPut(p.id,k,null);
 return true;}
function ftKeep(){
 var k=FTU.run.k;
 if(!ftSaveDate(k,FTU.pid))return false;
 status(FT_TESTS[k].nm+' kept on your record.','ok');
 return true;}
/* TO THE NEXT RUN. The last step is only ever reached through a save, whoever
   asks: a press, an answer or the clock. */
function ftTo(n){
 var s=ftStepOf(n);
 if(s&&s.kind==='end'&&ftStepOf(FTU.run).kind!=='end'){
  if(!ftKeep()){FTU.run=ftPause(FTU.run); FTU.busy=true; ftPaint(); return;}}
 var moved=n.s!==FTU.run.s; FTU.run=n; FTU.busy=false;
 if(moved){if(s.kind!=='end')ftPlace(FTU.pid,n); ftPaint();} else ftDraw();}
function ftBeat(){
 var now=Date.now(), ms=now-FTU.at; FTU.at=now;
 /* a machine that slept is not a person who breathed */
 if(ms>2000)ms=0;
 var n=ftTick(FTU.run,ms); if(n!==FTU.run)ftTo(n);}
function ftHide(){if(document.hidden&&FTU.open&&!FTU.run.p){FTU.run=ftPause(FTU.run); ftPaint();}}
function ftPress(e){
 var b=e.target.closest&&e.target.closest('[data-fta]'); if(!b)return;
 var a=b.getAttribute('data-fta');
 if(a==='leave')ftLeave();
 else if(a==='skip'){ftAbandon(FTU.pid,FTU.run.k); ftGo();}
 else if(a==='pause'){FTU.run=FTU.run.p?ftResume(FTU.run):ftPause(FTU.run); FTU.at=Date.now(); ftPaint('pause');}
 else if(a==='done')ftGo();
 else if(a==='release'){ftClose(); ftReleaseGo();}
 else if(a==='hand'){var h=ftHand(); ftClose(); if(h)fsGo(h);}
 else if(a==='nothing')ftTo(ftNothing(FTU.run));
 else if(a==='repeat')ftTo(ftStep(ftStart(FTU.run.k)));
 else ftTo(ftStep(FTU.run));}
function ftKey(e){
 if(!FTU.open)return;
 FTU.keys=true;
 if(e.key==='Escape'){e.preventDefault(); e.stopPropagation(); ftLeave(); return;}
 if(e.key!=='Tab')return;
 var L=[].slice.call(FTU.el.querySelectorAll('button,[tabindex="0"]')); if(!L.length)return;
 var i=L.indexOf(document.activeElement), n=e.shiftKey?(i<=0?L.length-1:i-1):(i<0||i===L.length-1?0:i+1);
 e.preventDefault(); e.stopPropagation(); L[n].focus();}
var FT_HAND={observer:'release'};
function ftHand(){var k=FT_HAND[FTU.run.k]; return fsMine()&&fsStep()===k?k:'';}
function ftBtn(a,t,pri){return '<button type="button" class="ft-b'+(pri?' pri':'')+'" data-fta="'+a+'">'+esc(t)+'</button>';}
function ftActs(s){
 var r=FTU.run;
 if(s.kind==='open')return ftBtn('begin','Begin',true) /* not 'next': focus kept on Next made a second Enter skip the first step */
  +(FTU.then||['done','passed'].indexOf(ftState(CURP,r.k))<0?ftBtn('skip','Skip'):'');
 if(s.kind==='ask')return FT_ANSWERS.map(function(x){return ftBtn(x[0],x[1]);}).join('');
 if(s.kind==='again')return ftBtn('repeat','Repeat',true)+ftBtn('done','Not now');
 /* the end hands over to the step it stands before, when that is the step this
    person is on (fsStep, ui/firstturn.js), and Done is beside it */
 if(s.kind==='end'&&r.k==='signal'&&!FTU.then)return ftBtn('release','Try a release',true)+ftBtn('done','Done');
 if(s.kind==='end')return FTU.then?ftBtn('done','Start the release',true)
  :ftHand()?ftBtn('hand',FS_SAY[ftHand()],true)+ftBtn('done','Done'):ftBtn('done','Done',true);
 return ftBtn('pause',r.p?'Resume':'Pause')+ftBtn('next',FTU.busy?'Try again':'Next');}
/* the whole card, on a new step or a pause. Focus stays on the control it was
   on, and lands on the first one when that control is gone. */
function ftPaint(keep){
 var s=ftStepOf(FTU.run), T=FT_TESTS[FTU.run.k], n=ftBeats(s), i, dots='', cue=ftLine(s.cue), timed=!!ftBeatMs(s,0);
 var was=keep||(document.activeElement&&document.activeElement.getAttribute&&document.activeElement.getAttribute('data-fta'));
 if(n>1){for(i=0;i<n;i++)dots+='<i></i>'; dots='<div class="ft-dots" aria-hidden="true">'+dots+'</div>';}
 var ring='<circle class="ft-tr" cx="80" cy="80" r="'+FT_R+'"/>'
  +(timed||s.kind==='end'?'<circle class="ft-go" cx="80" cy="80" r="'+FT_R+'" stroke-dasharray="'+FT_C.toFixed(1)+'"/>':'');
 FTU.el.setAttribute('data-step',s.k);
 FTU.el.innerHTML='<button type="button" class="ft-x" data-fta="leave" aria-label="Close">'+ftSvg(FT_X)+'</button>'
  +'<div class="ft-m"><div class="ft-ring" role="img" aria-label="'+esc(T.nm)+'"'+unpAttr(T.gloss,null,T.nm)+'>'
  +'<svg class="ft-arc" viewBox="0 0 160 160" aria-hidden="true">'+ring+'</svg>'+ftSvg(FT_IC[s.mark],'ft-ic')+(s.kind==='breath'?'<b class="ft-io" aria-hidden="true">In</b>':'')+'</div>'
  /* THE NAME ON THE OPENING SCREEN CARRIES ITS MEANING TOO. The ring above it
     already did, and a person reads the words, presses the words and got
     nothing: the walk listed "observer" and "signal" as words with no meaning
     on tap. */
  +'<div class="ft-t"><h2 class="ft-h" role="status"'+(s.kind==='open'?unpAttr(T.gloss,null,ftLine(s.h)):'')+'>'+esc(ftLine(s.h)).replace(/\w+-\w+/g,'<span class="ft-nb">$&</span>')+'</h2>'
  +(cue?'<p class="ft-cue">'+esc(cue)+'</p>':'')+dots+'</div></div>'
  +'<div class="ft-act">'+ftActs(s)+'</div>';
 ftDraw();
 var f=(was&&FTU.el.querySelector('[data-fta="'+was+'"]'))||FTU.el.querySelector('.ft-act button');
 if(f)f.focus({preventScroll:true});}
/* only what moves: the arc, the dots, the breath. With motion off the symbol
   stands still and the arc moves once a second, so the pace can still be seen. */
function ftDraw(){
 var r=FTU.run, s=ftStepOf(r), len=ftBeatMs(s,r.b), still=rbStill(), el=FTU.el;
 var go=el.querySelector('.ft-go'), ic=el.querySelector('.ft-ic'), e=still?Math.floor(r.e/1000)*1000:r.e;
 if(go)go.setAttribute('stroke-dashoffset',(len?FT_C*(1-Math.min(1,e/len)):0).toFixed(1));
 el.querySelectorAll('.ft-dots i').forEach(function(d,i){d.classList.toggle('on',i<=r.b);});
 var k=1;
 if(s.kind==='breath'){
  var out=ftBreathOut(r), a=out?1-(r.e-FT_BREATH.in_)/(len-FT_BREATH.in_):r.e/FT_BREATH.in_;
  k=1+0.9*a;
  var c=el.querySelector('.ft-io'), t=out?'Out':'In'; if(c&&c.textContent!==t)c.textContent=t;}
 else if(s.kind==='beat')k=1+0.18*Math.max(0,1-r.e/900);
 if(ic)ic.style.transform=still?'':'scale('+k.toFixed(3)+')';}

/* ---------------- SeaQ walks it, on the Story page ----------------
   One walk at a time, drawn nowhere. phase: begin waits for the word, say is
   speaking a step's lines and then holding its time, ask and again wait for an
   answer. Lines go out as the app's own (own, his words), so the line check
   holds none of them. What is heard during a walk is the walk's: nothing said
   in it is filed as a story or sent to the reply, and the answer to the
   question is kept nowhere. */
var FTV=null, FTV_GAP=900;
/* words that ask for something else. A feeling said aloud does not start this way,
   and one that the fixed list would read as a request is still the walk's */
var FTV_ASKING=/^(?:what|how|who|why|show|open|run|start|begin|play|give|take|go to|can you|could you|tell me|walk me|lead me)\b/;
function ftvElse(v,t){return FTV_ASKING.test(t)&&!!hubIntent(v,{});}
function ftvOn(){return !!(FTV&&CURP&&FTV.pid===CURP.id);}
function ftvCant(){
 var why=typeof srcVoiceWhyNot==='function'?srcVoiceWhyNot():'';
 return why||(typeof stSrcSpeak!=='function'?'This device cannot play the voice.':'');}
function ftvStart(k){
 if(showOnly())return hubExample();
 if(!ftOwn())return 'That test is for your own record.';
 var why=ftvCant(); if(why)return why;
 ftvEnd(); if(typeof ritsayEnd==='function'){ritsayHush(); ritsayEnd();}
 FTV={pid:CURP.id, run:ftStart(k), j:0, seq:0, air:false, paused:false, left:null, at:0, t:0,
  talk:typeof ST_LISTEN!=='undefined'&&!!ST_LISTEN};
 ftvNext(600);
 return 'Here is the '+ftTest(k).nm.toLowerCase()+'.';}
function ftvNext(ms){var F=FTV; if(!F)return; clearTimeout(F.t); F.t=setTimeout(ftvTick,ms);}
function ftvEnd(){var F=FTV; if(F){clearTimeout(F.t); F.seq++;} FTV=null; if(F)ftRingSync();}
function ftvHush(){var F=FTV; if(!F)return; F.seq++; F.air=false; clearTimeout(F.t); if(typeof srcVoiceCut==='function')srcVoiceCut();}
/* the end is only ever reached through a save, as on the card */
function ftvTo(run){
 ftvHush();
 if(ftStepOf(run).kind==='end'&&!ftSaveDate(run.k,FTV.pid)){ftvEnd(); ftvSay('That did not save.'); return;}
 FTV.run=run; FTV.j=0; FTV.left=null; ftvNext(FTV_GAP);}
function ftvTick(){
 var F=FTV; if(!F)return;
 if(!ftvOn()||FTU.open||(typeof stSafe==='function'&&stSafe())){ftvEnd(); return;}
 if(F.paused||F.air)return;
 /* Talk turned off is a person who wants quiet */
 if(F.talk&&!ST_LISTEN){F.paused=true; return;}
 if(typeof SRC_VOICE!=='undefined'&&(SRC_VOICE.el||SRC_VOICE.pendingAbort)||typeof ST_LIVE!=='undefined'&&String(ST_LIVE||'').trim()){ftvNext(400); return;}
 var s=ftStepOf(F.run), len;
 if(F.j<s.say.length){ftvSpeak(s.say[F.j]); return;}
 if(s.kind==='end'){
  ftvEnd();
  /* the signal test ends on "Want to try one?": the yes is the release's */
  if(F.run.k==='signal')HUB.armed={at:Date.now(),kind:'ftrel',pid:CURP.id};
  return;}
 len=ftStepMs(s);
 if(!len&&F.mic){F.mic=false; if(!ST_LISTEN&&!ST_WANT_LISTEN&&S.tab===TABREAL(TAB.STORY))stMic(true);}
 if(!len)return;   /* begin, the question, the offer to repeat: a person's turn */
 var now=Date.now(); if(F.left===null){F.left=len; F.at=now;}
 F.left-=now-F.at; F.at=now;
 if(F.left>0){ftvNext(Math.min(1000,F.left)); return;}
 ftvTo(ftStep(F.run));}
function ftvSpeak(line){
 var F=FTV, seq=++F.seq; F.air=true;
 stSrcSpeak(line,{own:true,quiet:true,onEnd:function(played,why){
  if(FTV!==F||seq!==F.seq)return;
  F.air=false;
  if(played){F.j++; ftvNext(FTV_GAP); return;}
  F.paused=true;
  if(!/^(?:cut|stale|talkedOver)$/.test(why||''))status('The voice stopped. Say resume to carry on.','fail');}});}
/* what SeaQ says back, through the hub's own door, with the person's words
   taken out first so they are on no talk log and in no turn to the model */
function ftvSay(line){HUB.ask=''; HUB.did=undefined; hubSay(line,'talk'); return true;}
/* ONE FINAL LINE HEARD OR TYPED while a walk is on. True when it was the
   walk's and must go nowhere else. The safety door and another request are
   never swallowed: the walk ends and the words go on. */
function ftvTake(v){
 if(!FTV)return false;
 if(!ftvOn()||HUB.pressing||(typeof stSafe==='function'&&stSafe())||srcSafe(v)){ftvHush(); ftvEnd(); return false;}
 var t=hubNorm(v).replace(/^(?:cq|seaq) /,''), F=FTV, s=ftStepOf(F.run), k=F.run.k, i;
 if(!t)return true;
 /* a yes or a no on the last question is the release's answer, not the walk's */
 if(k==='signal'&&s.kind==='end'&&F.j>=s.say.length-1&&(HUB_YES.test(t)||HUB_NO.test(t))){
  ftvHush(); ftvEnd(); HUB.armed={at:Date.now(),kind:'ftrel',pid:CURP.id}; return false;}
 for(i=0;i<HUB_RITCTL.length;i++)if(HUB_RITCTL[i][1].test(t)&&!(HUB_RITCTL[i][0]==='resume'&&!F.paused)){
  var c=HUB_RITCTL[i][0];
  if(c==='stop'){ftvHush(); ftvEnd(); return ftvSay('Stopped.');}
  if(c==='pause'){ftvHush(); F.paused=true; F.left=null; F.j=0; return ftvSay('Paused.');}
  if(c==='resume'){F.paused=false; F.talk=typeof ST_LISTEN!=='undefined'&&!!ST_LISTEN; F.at=Date.now(); ftvNext(FTV_GAP); return true;}
  if(s.kind!=='ask'&&s.kind!=='again'&&s.kind!=='end'){ftvTo(ftStep(F.run)); return true;}}
 if(s.kind==='open'){
  if(ftSayBegin(t)){ftvTo(ftStep(F.run)); return true;}
  if(HUB_NO.test(t)){ftvHush(); ftvEnd(); return ftvSay('Okay. Nothing has started.');}}
 /* an answer only once the question has been asked */
 if(s.kind==='ask'&&F.j>=s.say.length-1){
  if(ftSayNone(t)){ftvTo(ftNothing(F.run)); return true;}
  if(ftvElse(v,t)){ftvHush(); ftvEnd(); return false;}
  if(/^(?:um|uh|hmm+|mm+)$/.test(t))return true;
  ftvTo(ftStep(F.run)); return true;}
 if(s.kind==='again'){
  if(HUB_YES.test(t)||/\brepeat\b/.test(t)&&!/^(?:no|don't|do not)\b/.test(t)){ftvTo(ftStep(ftStart(k))); return true;}
  if(HUB_NO.test(t)){ftvHush(); ftvEnd(); return ftvSay('Okay.');}}
 if(ftvElse(v,t)){ftvHush(); ftvEnd(); return false;}
 return true;}
cqPlug({id:'firsttests',job:{ftrel:{run:ftRelease,staged:function(){return true;},no:'Okay. It\'s here when you want it.'}},
 asks:[{name:'firsttest',kind:'read',words:function(t){var k=ftSayAsk(t); return k?{arg:k}:null;}}],
 read:{firsttest:ftvStart}});
