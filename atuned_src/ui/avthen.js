/* ============================================================
   THEN AND NOW, ON THE AVATAR. 25 December (the first session, lane 3).

   What it says is firstThen (engine/firstthen.js), which holds the reason it
   is words and not a redrawn point. This draws it.

   IT IS OPENED AND NEVER OPENS ITSELF. The press is See your avatar on the
   card that closes the first turn (fsGo('closed'), ui/firstturn.js), or a yes
   to CQ. A reload does not bring it back.

   IN THE PERSON'S OWN WORDS, quoted, with the mark each thing earned. No line
   explains it, no figure moves, and nothing is claimed that is not a row.
   ============================================================ */
/* the cross. It was the first turn card's (ui/firstturn.js) and went with it, so this card threw on opening */
var AVT_X='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var AVT={h:null, from:null, seen:false};
function avThenOpen(){
 avThenClose();
 if(!CURP||(typeof stSafe==='function'&&stSafe()))return false;
 var x=firstThen(CURP,rcptOf(CURP.id,false),Date.now()); if(!x)return false;
 var q=function(t,big){return t?'<p class="atn-q'+(big?' atn-who':'')+'" data-say="value">\u201C'+esc(t)+'\u201D</p>':'';};
 var mark=function(k){return MARKS.filter(function(z){return z.k===k;})[0];};
 var row=function(m,t){
  if(!t)return '';
  return '<p class="atn-r" data-say="value"><span class="atn-m tipu" role="img" tabindex="0" style="--c:'+seatCol(m.b)+'" aria-label="'+esc(m.nm)+'" data-tip-k="'+esc(m.nm)+'" data-tip="'+esc(m.d)+'"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="'+esc(m.ic)+'"/></svg></span><span>'+esc(t)+'</span></p>';};
 var cap=function(s){return s.charAt(0).toUpperCase()+s.slice(1);};
 var a=q(x.then.who,true)+row(mark('told'),x.then.story&&'\u201C'+x.then.story+'\u201D');
 var b=q(x.now.who,true)+row(mark('released'),x.now.feels.length?cap(hubJoin(x.now.feels))+', released':'Released')+row(mark('first'),x.now.steps.length?ritName(x.now.steps)+', done':'')
  +x.now.archs.map(function(nm){var A=ARCH.filter(function(z){return z.nm===nm;})[0]; return row(A,nm);}).join('');
 avThenCss();
 var h=document.createElement('section'); h.id='avthen'; h.className='atn'; h.setAttribute('role','region'); h.setAttribute('aria-label','Then and now');
 h.innerHTML='<button type="button" class="atn-x" id="avthenx" aria-label="Close">'+AVT_X+'</button><div class="atn-g">'
  +'<div class="atn-c"><h3 class="atn-h">Then</h3>'+a+'</div><div class="atn-c"><h3 class="atn-h">Now</h3>'+b+'</div></div>';
 /* AND THEN TOMORROW. The first turn closed on this card and nothing named a
    next step. It is the practice the reading calls for now, and one press opens
    the Ritual page's own pop-up on it, set to every day, where the time goes. */
 var nc=typeof ritFor==='function'&&typeof rit9PopOpen==='function'?ritFor(compute()):null, nx=nc?nc.called:null;
 if(nx)h.insertAdjacentHTML('beforeend','<button type="button" class="btn pri atn-go" id="avthengo"'+(ritWhySay(nc.why)?' data-tip-t="'+esc(nx.nm)+'" data-tip="'+esc(ritWhySay(nc.why))+'"':'')+'>Tomorrow: '+esc(nx.nm)+'</button>');
 AVT.from=document.activeElement; document.body.appendChild(h); AVT.h=h; AVT.seen=true;
 document.getElementById('avthenx').onclick=avThenClose;
 if(nx)document.getElementById('avthengo').onclick=function(){avThenClose(); setTab(TAB.RITUAL); rit9PopOpen({nm:nx.nm, kind:rit9KindOfStep(nx.k), on:FS_DAYS.slice()});};
 document.getElementById('avthenx').focus({preventScroll:true});
 addEventListener('keydown',avThenKey);
 /* it belongs to the Avatar page, so leaving the page takes it down */
 AVT.t=setInterval(function(){if(S.tab!==TABREAL(TAB.INTAKE)||!CURP||(typeof RUN!=='undefined'&&RUN.open))avThenClose();},400);
 return true;}
function avThenClose(){
 var h=AVT.h; if(!h)return false;
 var held=h.contains(document.activeElement), f=AVT.from; AVT.h=AVT.from=null; clearInterval(AVT.t); h.remove(); removeEventListener('keydown',avThenKey);
 if(held&&f&&f!==document.body&&document.contains(f)&&f.focus)f.focus({preventScroll:true});
 return true;}
function avThenKey(e){if(e.key==='Escape'&&!e.defaultPrevented&&AVT.h){e.preventDefault(); avThenClose();}}
function avThenCss(){
 if(document.getElementById('atn-css'))return;
 var st=document.createElement('style'); st.id='atn-css';
 st.textContent=[
  '.atn{position:fixed;z-index:60;box-sizing:border-box;left:50%;bottom:16px;transform:translateX(-50%);width:min(640px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;',
  ' padding:24px;border-radius:22px;background:var(--bg);color:var(--ink);border:1px solid var(--edge-2);box-shadow:0 8px 28px rgba(0,0,0,.14)}',
  '.atn-g{display:grid;grid-template-columns:1fr 1fr;gap:24px}',
  '.atn-c{min-width:0;display:flex;flex-direction:column;gap:12px}.atn-c+.atn-c{border-left:1px solid var(--edge-2);padding-left:24px}',
  '.atn-h{margin:0;min-height:44px;display:flex;align-items:center;font-size:17px;font-weight:600;line-height:1.25}',
  '.atn p{margin:0;font-size:15px;line-height:1.4;overflow-wrap:anywhere}.atn .atn-who{font-size:17px;font-weight:600}',
  '.atn .atn-r{display:flex;align-items:center;gap:12px;min-height:44px}',
  '.atn-m{box-sizing:border-box;flex:0 0 44px;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1.5px solid var(--c);color:var(--c)}',
  '.atn-m svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  '.atn-x{position:absolute;top:24px;right:16px;width:var(--tap);height:var(--tap);padding:0;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:transparent;color:var(--mid);cursor:pointer}',
  '.atn .atn-go{display:block;width:100%;min-height:var(--tap);margin:24px 0 0}',
  '.atn-x:focus-visible,.atn-m:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  /* a phone keeps the two side by side, with each mark over its words */
  '@media (max-width:480px){.atn{padding:16px}.atn-g{gap:16px}.atn-c+.atn-c{padding-left:16px}.atn .atn-r{flex-direction:column;align-items:flex-start;gap:8px}.atn-x{top:16px;right:8px}}'
 ].join('\n');
 document.head.appendChild(st);}
