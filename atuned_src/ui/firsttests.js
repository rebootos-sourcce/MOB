/* ============================================================
   THE SIGNAL TEST AND THE OBSERVER TEST, THE HOST HALF. 24 December. What
   they say and how they step is engine/data/firsttests.js and
   engine/firsttests.js; this draws one thing at a time and saves at the end.

   WHERE A PERSON MEETS THEM. The signal test opens by itself the first time
   the Avatar page is on the screen, in place of the questions pop-up that
   opened there (avqFirst, ui/avatarui.js), once on a device. The observer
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

   IT SPEAKS NOTHING AND LISTENS TO NOTHING. A page put in the background
   pauses it, so a test is never finished by a tab nobody was looking at.
   ============================================================ */
var FTU={open:false, run:null, pid:null, el:null, from:null, then:null, busy:false, keys:false, t:0, at:0, tries:0, arm:0};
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
 touch:'<path d="M8 12.5v-6a1.5 1.5 0 0 1 3 0V11m0-1.5v-4a1.5 1.5 0 0 1 3 0V11m0-3.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6c-2.5 0-4-1.2-5.2-3.4l-1.6-3a1.5 1.5 0 0 1 2.6-1.5L8 13.5"/>',
 smell:'<path d="M13 3c0 5-5 8-5 12a3 3 0 0 0 3 3h4M8.5 20.5c1.6.8 3.4.8 5 0"/>',
 taste:'<path d="M3 9c4.5 3 13.5 3 18 0M5.5 10.5C5.5 17 8.5 20 12 20s6.5-3 6.5-9.500M12 14.500V17"/>',
 sound:'<path d="M7 9.500a5 5 0 0 1 10 0c0 4-3.5 4-3.5 7.500a3 3 0 0 1-5.5 1.600M10 9.500a2 2 0 0 1 4 0c0 1.7-1.7 1.9-1.7 3.7"/>',
 sight:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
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
  '.ft-t{display:flex;flex-direction:column;align-items:center;gap:20px;min-height:136px}',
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
   waits, and answers whether the ring stands: a question, or a test nobody
   has done or skipped, read off the record on every paint. */
function ftRing(asked){
 var p=ftOwn(), W=ftWaiting(p), box=document.querySelector('#avbody .avb-fig');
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
 if(!FTU.arm&&ftFirstDue()){FTU.tries=0; FTU.arm=setTimeout(ftFirstTry,300);} /* after the page change has put its own focus down */
 return !!asked||W.length>0;}

/* ---------------- the two moments ---------------- */
function ftArrived(set){
 try{ if(set)localStorage.setItem(AVS_ARRIVED,'1'); return !!localStorage.getItem(AVS_ARRIVED); }catch(e){ return true; }}
function ftFirstDue(){
 var p=ftAuto()?ftOwn():null;
 return !!p&&!FTU.open&&!ftArrived()&&ftState(p,'signal')==='pending';}
/* THE FIRST ARRIVAL ON THE AVATAR. The page is also painted while it is hidden
   and behind the sign in door, so the test waits until the Avatar is what the
   person is looking at. The device is marked only when it has opened. */
function ftFirstBusy(){
 if(!isBooted()||S.tab!==TABREAL(TAB.INTAKE))return true;
 if(AVT.seen)return true;   /* they came here to see then and now, told they can stop: it waits for the next visit (ui/avthen.js) */
 if((typeof LOGIN!=='undefined'&&LOGIN.open)||(typeof OB!=='undefined'&&OB.open))return true;
 return [].some.call(document.querySelectorAll('[aria-modal="true"],#ftut'),function(d){var r=d.getBoundingClientRect(); return !!(r.width&&r.height);});}
function ftFirstTry(){
 FTU.arm=0;
 if(!ftFirstDue())return;
 if(!ftFirstBusy()){ftArrived(true); ftOpen('signal'); return;}
 if(++FTU.tries<100)FTU.arm=setTimeout(ftFirstTry,600);}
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
 if(S.tab===TABREAL(TAB.INTAKE)&&typeof avqRing==='function')avqRing();
 /* focus goes back only for a person on the keyboard: on a phone it would open the mark's tooltip over the page */
 var f=FTU.from; FTU.from=null; if(!FTU.keys)return;
 if(!f||!f.isConnected||f===document.body)f=document.querySelector('.ftl[data-ft="'+k+'"]');
 if(f&&f.focus)try{f.focus({preventScroll:true});}catch(e){}}
function ftLeave(){
 var end=(ftStepOf(FTU.run)||{}).kind==='end';
 if(!end)ftPlace(FTU.pid,FTU.run);
 FTU.then=null; ftClose();}
function ftGo(){var go=FTU.then; FTU.then=null; ftClose(); if(go)go();}
/* the date, kept or put back */
function ftKeep(){
 var k=FTU.run.k, p=ftOwn();
 if(!p||p.id!==FTU.pid){status('Not saved. This is not your own profile.','fail');return false;}
 var had=p.practice, r=ftFinish(had||null,k);
 if(!r.ok){status('Not saved. '+(r.errs[0]||''),'fail');return false;}
 if(!r.again){
  p.practice=r.P;
  if(!pSave()){p.practice=had; status('Not saved. Storage is full or blocked, so this would not survive a reload.','fail');return false;}}
 ftPut(p.id,k,null);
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
 else if(a==='hand'){var h=ftHand(); ftClose(); if(h)fsGo(h);}
 else ftTo(ftStep(FTU.run));}
function ftKey(e){
 if(!FTU.open)return;
 FTU.keys=true;
 if(e.key==='Escape'){e.preventDefault(); e.stopPropagation(); ftLeave(); return;}
 if(e.key!=='Tab')return;
 var L=[].slice.call(FTU.el.querySelectorAll('button,[tabindex="0"]')); if(!L.length)return;
 var i=L.indexOf(document.activeElement), n=e.shiftKey?(i<=0?L.length-1:i-1):(i<0||i===L.length-1?0:i+1);
 e.preventDefault(); e.stopPropagation(); L[n].focus();}
var FT_HAND={signal:'story', observer:'release'};
function ftHand(){var k=FT_HAND[FTU.run.k]; return fsMine()&&fsStep()===k?k:'';}
function ftBtn(a,t,pri){return '<button type="button" class="ft-b'+(pri?' pri':'')+'" data-fta="'+a+'">'+esc(t)+'</button>';}
function ftActs(s){
 var r=FTU.run;
 if(s.kind==='open')return ftBtn('begin','Begin',true) /* not 'next': focus kept on Next made a second Enter skip the first step */
  +(FTU.then||['done','passed'].indexOf(ftState(CURP,r.k))<0?ftBtn('skip','Skip'):'');
 if(s.kind==='ask')return FT_ANSWERS.map(function(x){return ftBtn('answer',x[1]);}).join('');
 /* the end hands over to the step it stands before, when that is the step this
    person is on (fsStep, ui/firstturn.js), and Done is beside it */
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
