/* ============================================================
   JOURNAL AND IMPRINTS ARE ONE PAGE, 25 December. His words: "Build merged
   page." One frame, three columns: CQ and the filters, today's lines over the
   bank, the release.

   THE PAGE IS THE JOURNAL'S OWN STATE, S.tab STORY with STV.dash, and not
   Imprints' integer: every ear, question, safety line and first turn CQ has
   is already held to S.tab STORY, so the bank and the release came to CQ and
   CQ did not move. TAB.IMPRINTS is folded onto it (TABFOLD, engine/core.js)
   and keeps its integer, its host #imps and every renderer.
   ============================================================ */
function mjOn(){
 return typeof S!=='undefined'&&S.tab===TAB.STORY&&typeof STV!=='undefined'&&!!STV&&!!STV.dash;}
/* #story MOVES INTO THE LEFT COLUMN AND BACK, the move intakeui.js makes with
   #iqbody: one host for CQ, so the circle on this page is the live one and
   not a picture of it. tab-imprints comes with it because the bank's and the
   release's whole look is written under that class. */
function mjPlace(){
 var on=mjOn(), st=document.getElementById('story'), cq=document.getElementById('mjcq'), imps=document.getElementById('imps');
 if(!st||!cq||!imps)return;
 var was=document.body.classList.contains('mj');
 document.body.classList.toggle('mj',on);
 document.body.classList.toggle('mjwrite',on&&!!STV.typed);
 if(on){ document.body.classList.add('tab-imprints'); mjCss(); mjViewport();
  if(st.parentNode!==cq)cq.appendChild(st);
  if(!was){STV.mjView=false; STV.schedOpen=true;}
  mjViewPaint(); stImpsRender(); }
 else { document.body.classList.remove('tab-imprints','mjview','mjwrite');
  if(st.parentNode===cq)imps.parentNode.insertBefore(st,imps);
  stImpsClear(); }}
/* TODAY'S LINES REACH THE RELEASE ON THEIR OWN. Generate was the one press
   that took the words on the page to a release, and it is gone. So what the
   words name today is put in the release as it is read: Release now, then
   Begin. Each address is put in once, so one a person takes out stays out,
   and one whose words are thrown away before banking leaves with them.
   It overrides, on this page, ASKED NOT PICKED (stRelModel): a tap takes an
   address out, where it used to take a tap to put it in. */
function mjFeed(){
 if(!mjOn()||!CURP)return;
 /* never one person's words in another's release: what was put in from them leaves with them */
 if(STV.fedPid!==CURP.id){Object.keys(STV.fed||{}).forEach(function(i){if(STV.fed[i]===1)delete IMP_PICK[i];});
  STV.fedPid=CURP.id; STV.fed={};}
 if(showOnly())return;
 var f=stFound(), live=!!f.length&&(f!==STV.lastFound||STV.lastOpen===true);
 var ids=live?(f.named?f.slice(0,f.named):f).slice(0,ST_ASK_N).map(function(n){return n.i;}):[];
 /* the three the page seeds when nothing is picked are the engine's guess,
    and what the person just said takes their place */
 if(ids.length&&STV.seedKey&&STV.seedKey===mjPickKey()){
  Object.keys(IMP_PICK).forEach(function(k){delete IMP_PICK[k];}); STV.seedKey=null;}
 Object.keys(STV.fed).forEach(function(i){
  if(ids.indexOf(+i)<0&&STV.fed[i]===1){delete IMP_PICK[i]; delete STV.fed[i];}});
 ids.forEach(function(i){
  if(STV.fed[i])return;
  STV.fed[i]=IMP_PICK[i]?2:1; IMP_PICK[i]=true;});}
/* the writing panel on a phone ends where the on screen keyboard starts */
function mjViewport(){
 var v=window.visualViewport; if(!v||mjViewport.on)return; mjViewport.on=true;
 var put=function(){var s=document.documentElement.style;
  s.setProperty('--mjvh',v.height+'px'); s.setProperty('--mjtop',v.offsetTop+'px');};
 atuViewport(put); put();}
addEventListener('keydown',function(e){
 if(e.key==='Escape'&&mjOn()&&STV.typed&&!e.defaultPrevented){e.preventDefault(); mjDictCut(); stType();}});
/* THE BOX AT THE FOOT, 25 December, his words over the first writing mode: "where's my keyboard area? Where I
   can input text or use my voice and then hit enter to submit. I don't see that." One box, the mic and Done,
   pinned under today's lines. Enter sends a line, Shift and Enter is a new line. Speaking fills the same box and
   is read before it is sent: its own recogniser, never ST_TEXT, the shape ui/stksay.js uses.
   What is typed and not yet sent is kept in the browser under this profile, so a close or a reload loses nothing. */
var MJ_REC=null;
/* THAT FITS, NOT ME AND NOT QUITE, ON THE JOURNAL'S TEXT SCREEN, 26 December. #stsrc stands down under the circle on
   this page, and the three went with it, so nothing here could turn a reading down. The ruling that hides them
   (No text on CQ's screen, 25 December) names the Story page. They stand over the box while the keyboard is open,
   and only one copy is drawn: srcPaint leaves them out of #stsrc here. */
function mjVerPaint(){
 var h=document.getElementById('mjver'); if(!h)return;
 var o=mjOn()&&STV.typed?srcVerdictHtml():'';
 if(h._o===o)return; h._o=o; h.innerHTML=o; srcVerdictWire(h);}
function mjLineGet(){
 try{var k=JSON.parse(localStorage.getItem('source.mjline')||'null'); return k&&CURP&&k.id===CURP.id?String(k.t):'';}catch(e){return '';}}
function mjLineKeep(t){
 JR3.line=t;
 try{ if(t&&CURP&&!showOnly())localStorage.setItem('source.mjline',JSON.stringify({id:CURP.id,t:t}));
  else localStorage.removeItem('source.mjline'); }
 catch(e){status('What you typed could not be kept in this browser.','fail');}}
function mjDictCut(){
 var x=MJ_REC; if(!x)return; MJ_REC=null; x.onresult=x.onend=x.onerror=null;
 try{ if(typeof x.abort==='function')x.abort(); else x.stop(); }catch(e){}
 var b=document.getElementById('mjmic'); if(b)b.setAttribute('aria-pressed','false');
 if(typeof mtMic==='function')mtMic(false);}
function mjDict(){
 if(MJ_REC){mjDictCut(); return;}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR&&typeof earsCan==='function'&&earsCan()&&ST_EARS.cap)SR=earsShim;
 if(!SR){status('This browser has no speech recognition. Typing works.','fail'); return;}
 if(ST_LISTEN)stMic(); stkSayCut(); srcVoiceStop();
 var rec; try{rec=new SR();}catch(e){status('The microphone did not start.','fail'); return;}
 var box=document.getElementById('mjin'), base=box.value.replace(/\s+$/,'');
 rec.continuous=true; rec.interimResults=true; rec.lang='en-US';
 rec.onresult=function(e){
  var t=''; for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;
  var el=document.getElementById('mjin'); if(!el)return;
  el.value=(base?base+' ':'')+t.trim(); mjLineKeep(el.value); if(typeof mtHeard==='function')mtHeard();};
 rec.onerror=function(e){ if(e&&e.error!=='aborted'&&e.error!=='no-speech')status('The microphone stopped.','fail'); };
 rec.onend=function(){ if(MJ_REC===rec)mjDictCut(); };
 MJ_REC=rec;
 try{rec.start();}catch(e){MJ_REC=null; status('The microphone did not start.','fail'); return;}
 var b=document.getElementById('mjmic'); if(b)b.setAttribute('aria-pressed','true');
 if(typeof mtMic==='function')mtMic(true);}
/* true once nothing is left unsent */
function mjSendLine(){
 var el=document.getElementById('mjin'); if(!el)return true;
 mjDictCut();
 if(!el.value.trim())return true;
 if(!j3Send(el.value))return false;
 mjLineKeep(''); el=document.getElementById('mjin'); if(el)el.value='';
 return true;}
function mjBar(){
 var d=document.createElement('div'); d.className='mj-bar';
 d.innerHTML='<textarea id="mjin" rows="3" placeholder="Type here" aria-label="Type here"></textarea><div class="mj-barb">'
  +'<button type="button" id="mjmic" aria-pressed="false" aria-label="Speak into the box" title="Speak into the box. Read it, then press Enter."><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button>'
  +'<button type="button" id="mjdone" title="Send what is in the box and go back to today (Enter sends and stays).">Done</button></div>';
 var el=d.querySelector('#mjin'); el.value=JR3.line||'';
 el.oninput=function(){mjDictCut(); mjLineKeep(el.value);};
 el.onkeydown=function(e){
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault(); mjSendLine(); var n=document.getElementById('mjin'); if(n)n.focus();}};
 requestAnimationFrame(function(){ var a=document.activeElement;
  if(el.isConnected&&(!a||a===document.body||a.id==='sttext'||a.id==='sttype')){el.focus(); el.setSelectionRange(el.value.length,el.value.length);} });
 return d;}
/* THE SCHEDULE HAS ITS OWN CARD, 25 December: "even though it's a completely separate function, feels like it
   needs to have its own identity ... Like its own space." It is drawn by the release panel (impSchedHtml) and
   moved, handlers and all, into a card of its own under Release. */
/* the card wears the rules Release gave it, taken off the sheet with this card's scope (the shape of rvSkin) */
function mjSchedSkin(){
 if(document.getElementById('mj-sched-css'))return;
 var out=[];
 [].forEach.call(document.styleSheets,function(sh){
  var L; try{L=sh.cssRules;}catch(e){return;}
  [].forEach.call(L||[],function(r){if(/#strel \.r11-(sch|chev|day|time)/.test(r.selectorText||''))out.push(r.cssText.replace(/#strel /g,'#mjsched '));});});
 var st=document.createElement('style'); st.id='mj-sched-css'; st.textContent=out.join('\n'); document.head.appendChild(st);}
function mjSchedPlace(){
 var rel=document.getElementById('strel'); if(!rel)return;
 var h=document.getElementById('mjsched');
 if(!h){h=document.createElement('div'); h.id='mjsched'; rel.parentNode.appendChild(h);}
 mjSchedSkin();
 var sc=rel.querySelector('#strsch'); h.innerHTML=''; h.hidden=!sc||!mjOn();
 if(!sc)return;
 var hr=sc.nextElementSibling; if(hr&&hr.classList.contains('r11-hr'))hr.remove();
 h.appendChild(sc);}
function mjPickKey(){
 return Object.keys(IMP_PICK).filter(function(k){return IMP_PICK[k];}).sort().join(',');}
/* THE ONE SAVE, 25 December. He asked for it: "there's no like commit bank
   button". It is stCommit's own door, and it says the story is in the bank
   only after the browser said it kept it. A typed or spoken line is held as a
   draft on the record until then; it is not in the bank. */
function mjBankPaint(){
 /* CQ's written reading stands down under the circle, so nothing there moves; the safety line never does */
 if(mjOn())document.body.classList.toggle('mjsafe',stSafe());
 var b=document.getElementById('stapply'); if(!b||!mjOn())return;
 var s=b.querySelector('span'); if(!s)return;
 var words=!!String(ST_TEXT||'').trim();
 var say=words?(STV.unsaved?'Not saved. Add again':'Add to bank')
  :(CURP&&STV.banked===CURP.id+':'+STV.lastT?'In your bank':'Add to bank');
 if(s.textContent!==say)s.textContent=say;
 b.disabled=!(words&&ST_PARSED)||showOnly();}
var MJ_VIEW_IC='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>';
/* THE SIX VIEWS AND BANK OR VAULT ARE ONE BUTTON, from the friction review:
   the left rail was eight controls standing open for a choice made rarely. */
function mjViewPaint(){
 var b=document.getElementById('mjview'); if(!b)return;
 var v=IMP_VIEWS.filter(function(x){return x[0]===IMP_GROUP;})[0];
 var nm=STV.imps==='vault'?'Vault':(v?v[1]:'Story');
 b.innerHTML=MJ_VIEW_IC+'<span>View: '+nm+'</span>';
 b.setAttribute('aria-expanded',String(!!STV.mjView));
 document.body.classList.toggle('mjview',!!STV.mjView);}
addEventListener('click',function(e){
 var t=e.target&&e.target.closest?e.target:null; if(!t||!mjOn())return;
 if(t.closest('#mjmic')){mjDict(); return;}
 if(t.closest('#mjdone')){if(mjSendLine()&&STV.typed)stType(); return;}
 if(t.closest('#mjview')){STV.mjView=!STV.mjView; mjViewPaint(); return;}
 var row=t.closest('#imprail [data-ig],#impsw [data-impsw]');
 if(row){
  /* Hub and Saboteur open more below them, so the list stays for those */
  var g=row.getAttribute('data-ig');
  if(g!=='band'&&g!=='sab'&&!/^(cx|hy|sup)$/.test(g||''))STV.mjView=false;
  setTimeout(mjViewPaint,0);}
});
function mjCss(){
 if(document.getElementById('mj-css'))return;
 var s=document.createElement('style'); s.id='mj-css';
 s.textContent=[
  'body.mj #lcol{display:none!important}',
  'body.mj:not(.imp-sel) .mid{grid-template-columns:minmax(0,1fr)!important}',
  'body.mj:not(.imp-sel) #rcol{display:none!important}',
  /* 26 December, the owner: "the left and right panels make %15 wider on both sides". 323 to 371 */
  'body.mj #imps{grid-template-columns:clamp(323px,29vw,371px) minmax(0,1fr) clamp(323px,29vw,371px)!important;column-gap:16px}',
  /* THE LEFT COLUMN IS ONE LIST, 25 December, his words: "make that
     symmetrical and clean it all up and just add some like pin lines".
     CQ with room round it and its two controls centred under it, a hairline,
     Bank over Vault, a hairline, the views. Every row is the view's row. */
  '#mjcq{flex:0 0 auto;padding-top:8px;position:relative}',
  '.mj-sep{display:none}',
  'body.mj .imps-rl{padding:8px 0}',
  'body.mj .mj-sep{display:flex;flex:1 1 0;min-height:24px;align-items:center}',
  'body.mj .mj-sep::after{content:"";flex:1;border-top:1px solid rgba(128,128,128,.32)}',
  /* CQ IN THE COLUMN. The circle is one size whatever is pressed: the box
     the keyboard opens is in the centre column and not under the face. */
  'body.mj #mjcq #story{display:flex!important;flex:none;width:100%;height:auto;min-height:0;padding:0;margin:0;overflow:visible;position:static}',
  'body.mj #mjcq .st-flow{display:block;width:100%;height:auto}',
  'body.mj #mjcq .st-colw{display:block;width:100%;height:auto;min-height:0;padding:0}',
  'body.mj #mjcq #stjr{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:0;width:100%;height:auto;min-height:0;padding:0;margin:0;background:transparent;box-shadow:none;border:0;border-radius:0;overflow:visible;position:static}',
  'body.mj #mjcq .st-colb{display:none}',
  'body.mj:not(.mjsafe) #mjcq #stsrc{display:none!important}',
  'body.mj #mjcq #stjr .st-glow{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;flex:none;width:100%;order:1}',
  'body.mj #mjcq #stjr .st-uni{width:200px;height:200px;max-width:200px;flex:0 0 200px;margin:0}',
  /* Talk stands in the column's upper right corner, clear of the circle, his words: "so we reclaim a little
     bit of space back" */
  'body.mj #mjcq #stjr .st-hd{position:absolute;top:8px;right:0;left:auto;display:flex;width:44px;height:44px;margin:0;padding:0}',
  'body.mj #mjcq #stjr .st-hdbtns{display:flex}',
  /* CQ'S FOUR SYMBOLS, his words: "the avatar thread and other buttons, what do you think about putting
     those here too?" One row under the mic, spread across the column. */
  'body.mj #mjcq #stjr>*:not(.st-hd):not(.st-glow){order:4;width:100%}',
  'body.mj #mjcq #stjr>.st-qrl{order:3;position:static;display:flex;justify-content:space-evenly;align-items:center;width:100%;margin:16px 0 0;padding:0;transform:none}',
  '#mjview,.mj-set{display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid rgba(128,128,128,.45);background:transparent;color:inherit;font:600 15px/1 var(--sans);cursor:pointer;flex:none}',
  '#mjview svg,.mj-set svg{width:20px;height:20px;flex:none}',
  '#mjview{display:none}',
  'body.mj #impsw.imps-sw{display:flex;flex-direction:column;align-items:stretch;gap:4px;height:auto;margin:0;padding:0;background:transparent;border-radius:0}',
  'body.mj #impsw .imps-swb{flex:none;display:flex;align-items:center;justify-content:flex-start;gap:12px;box-sizing:border-box;width:100%;height:44px;min-height:44px;padding:0 10px;border:0;border-radius:10px;font-size:16px;line-height:20px;font-weight:var(--w-text);background:transparent;color:inherit}',
  'body.mj #impsw .imps-swb svg{width:22px;height:22px}',
  'body.mj #impsw .imps-swb b{margin-left:auto;font-size:15px;font-weight:500;opacity:.75}',
  'html body.snow.mj #impsw .imps-swb[aria-pressed="true"]{background:#E3ECF0;color:#1B1714;font-weight:600}',
  'html body.snowdark.mj #impsw .imps-swb[aria-pressed="true"],body.mj:not(.snow) #impsw .imps-swb[aria-pressed="true"]{background:var(--sunk);color:var(--ink);font-weight:600}',
  'body.mj #imprail{border-top:0;padding-top:0}',
  'body.mj #imprail .ir-lbl:not(.ir-lbl2){display:none}',
  'body.mj #imprail .ir-row:not(.ir-hub){height:44px;flex:none}',
  /* the rows had fallen back to 450 with the merge: thin was what he asked to have thickened */
  'body.mj #impsw .imps-swb,body.mj #imprail .ir-row,body.mj #imprail .ir-nm{font-weight:550}',
  /* THE CENTRE: today, then the bank, one scroll */
  'body.mj .imps-l{overflow-y:auto;scrollbar-width:none;gap:0;padding:8px 24px 24px}',
  'body.mj .imps-l>*{flex:none!important}',
  'body.mj #imp,body.mj #impvault{overflow:visible;height:auto;padding:20px 0 0;-webkit-mask-image:none;mask-image:none}',
  'body.mj #j3host{display:flex!important;flex-direction:column;flex:none;color:#FFFFFF;border-bottom:1px solid rgba(255,255,255,.16);padding-bottom:16px}',
  /* not #FFFFFF: the dark twin reads that as ink-on-a-fill and turns it dark on this dark panel */
  'body.mj #j3host .j3-hd{padding:8px 0 12px;color:#F6F6F3;font-size:16px;min-height:44px}',
  'body.mj #j3host .mj-acts{display:flex;align-items:center;gap:12px;margin-left:auto}',
  'body.mj #j3host #sttype{box-sizing:border-box;height:44px;min-width:44px;margin:0;padding:0;display:flex;align-items:center;justify-content:center;border-radius:12px;border:1px solid rgba(255,255,255,.5);background:transparent;color:#FFFFFF;cursor:pointer;font:600 15px/1 var(--sans)}',
  'body.mj #j3host #sttype[aria-expanded="true"]{background:#FFFFFF;color:#1B1714}',
  'body.mj #j3host #sttype svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}',
  'body.mj #j3host .j3-hd #stapply{margin:0;min-height:44px;min-width:150px;padding:0 16px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;background:#FFFFFF;color:#1B1714;border:0}',
  'body.mj #j3host .j3-hd #stapply:disabled{opacity:.55;background:#FFFFFF;color:#1B1714}',
  'body.mj #j3host .st-colb{display:block;padding:0;min-height:0}',
  'body.mj #j3host .st-colb .st-pan.st-ls,body.mj #j3host .st-colb .st-ls-scroll{display:block;flex:none;overflow:visible;-webkit-mask-image:none;mask-image:none;padding:0;height:auto;min-height:0}',
  'body.mj #j3host .j3-card{color:#1B1714;margin-bottom:12px}',
  'body.mj #j3host .j3-none{color:#C9D2D6}',
  'body.mj #j3host .j3-sv>summary{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer;color:#C9D2D6}',
  'body.mj #j3host .j3-old{color:#E8EDEF}',
  'body.mj #mjtype .j3-q{margin:0 0 8px;color:#C9D2D6}',
  'body.mj #mjtype .st-ed{display:block;position:relative;margin:0 0 4px;background:#FFFFFF;border-radius:14px;height:140px;overflow:hidden;padding:0}',
  'body.mj #mjtype .st-ta,body.mj #mjtype .st-hl{position:absolute;inset:0;box-sizing:border-box;width:100%;height:100%;margin:0;padding:14px 16px;font:var(--w-text) 16px/24px var(--sans);white-space:pre-wrap;overflow:auto}',
  'body.mj #mjtype .st-ta{background:transparent;color:transparent;caret-color:#1B1714;border:0;resize:none}',
  'body.mj #mjtype .st-ta::placeholder{color:#5C5752}',
  'body.mj #mjtype .st-hl{color:#1B1714}',
  'body.mj #mjtype .j3-in{margin:8px 0 12px}',
  /* WRITING: the panel is one page to write on, the same size, and nothing outside it moves */
  'body.mj.mjwrite .imps-l{overflow:hidden;padding-bottom:24px}',
  'body.mj.mjwrite #imp,body.mj.mjwrite #impvault,body.mj.mjwrite #mjtype{display:none!important}',
  'body.mj.mjwrite #j3host{flex:1 1 auto!important;min-height:0;border:0;padding-bottom:0}',
  'body.mj.mjwrite #j3host{display:flex;flex-direction:column}',
  'body.mj.mjwrite #j3host .st-colb{flex:1 1 0!important;min-height:0;overflow-y:auto;order:1}',
  'body.mj.mjwrite #j3host .j3-hd{order:0;flex:none}',
  'body.mj .mj-plain{margin:0 0 12px;padding:14px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.3);color:#F6F6F3;font:400 17px/1.5 var(--sans)}',
  'body.mj #mjver{order:1;flex:0 1 auto;min-height:0;max-height:38%;overflow-y:auto}',
  'body.mj #mjver:empty{display:none}',
  'body.mj .mj-bar{order:2;flex:none;margin-top:12px;border:1px solid rgba(255,255,255,.45);border-radius:14px;background:#F4F4F2;padding:12px}',
  'body.mj .mj-bar textarea{display:block;box-sizing:border-box;width:100%;min-height:72px;max-height:30vh;resize:none;border:0;background:transparent;color:#1B1714;font:400 18px/1.45 var(--sans);padding:4px;outline:0}',
  'body.mj .mj-bar:focus-within{box-shadow:0 0 0 2px #7FB4D0}',
  'body.mj .mj-barb{display:flex;justify-content:flex-end;gap:12px;margin-top:8px}',
  'body.mj #mjmic,body.mj #mjdone{box-sizing:border-box;height:44px;min-width:44px;margin:0;display:flex;align-items:center;justify-content:center;border-radius:12px;border:1px solid #1B1714;cursor:pointer;font:600 15px/1 var(--sans)}',
  'body.mj #mjmic{background:transparent;color:#1B1714}',
  'body.mj #mjmic[aria-pressed="true"]{background:#1B1714;color:#FFFFFF}',
  'body.mj #mjmic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}',
  'body.mj #mjdone{padding:0 24px;background:#1B1714;color:#FFFFFF}',
  '@media(max-width:1180px){',
  ' body.mj.mjwrite .mid #j3host,body.mj.mjwrite #j3host{position:fixed;left:0;right:0;top:var(--mjtop,0px);height:var(--mjvh,100dvh);z-index:80;box-sizing:border-box;border-radius:0;padding:12px 16px 16px;background:#252D31}',
  ' body.mj.mjwrite #strun{display:none}',
  /* The writing page is a full screen, and #imps holds it at layer 5, under the bottom bar's 50. A tap anywhere
     on the page let the bar paint over Done and Enter's keyboard class hid it again, so it came and went. */
  ' body.mj.mjwrite #imps{z-index:60}',
  '}',
  'body.mj .r11-tgs[hidden]{display:none!important}',
  'body.mj #strel .r11-set .r11-sl+.r11-fr{border-top:1px solid rgba(27,23,20,.14);margin-top:12px;padding-top:12px}',
  'body.mj #strel .r11-tgs{border-top:1px solid rgba(27,23,20,.14);margin-top:12px;padding-top:12px}',
  'body.mj #strel .r11-tgs>.r11-tg{flex:1 1 0}',
  /* its own space: a card of its own with a clear gap above it, never inside Release */
  'body.mj #mjsched{flex:none;margin-top:24px}',
  'body.mj #mjsched[hidden]{display:none}',
  'body.mj #mjsched .r11-sch{background:#EEF1F2;border:1px solid rgba(27,23,20,.14);border-radius:20px;padding:8px}',
  /* WRITING IS ON WHITE, 25 December: "change the background to all white so it doesn\'t get confused with the
     other background." The light look only; the dark look keeps its own ground. */
  'body.snow:not(.snowdark).mj.mjwrite .imps-l,body.snow:not(.snowdark).mj.mjwrite #j3host{background:#FFFFFF!important;backdrop-filter:none}',
  'body.snow:not(.snowdark).mj.mjwrite .imps-l{box-shadow:inset 0 0 0 1px rgba(27,23,20,.22)}',
  'body.snow:not(.snowdark).mj.mjwrite #j3host .j3-hd{color:#1B1714}',
  'body.snow:not(.snowdark).mj.mjwrite #j3host #sttype:not([aria-expanded="true"]){border-color:#1B1714;color:#1B1714}',
  'body.snow:not(.snowdark).mj.mjwrite #j3host #sttype[aria-expanded="true"]{background:#1B1714;border-color:#1B1714;color:#FFFFFF}',
  'body.snow:not(.snowdark).mj.mjwrite #j3host #stapply{border:1px solid #1B1714}',
  'body.snow:not(.snowdark).mj.mjwrite .j3-card{border:1px solid rgba(27,23,20,.24)}',
  'body.snow:not(.snowdark).mj.mjwrite .mj-plain{color:#1B1714;border-color:rgba(27,23,20,.24)}',
  'body.snow:not(.snowdark).mj.mjwrite .mj-bar{background:#FFFFFF;border:1.5px solid #1B1714}',
  /* PHONE AND TABLET: CQ, today, release, then the filters and the bank */
  '@media(max-width:1180px){',
  ' body.mj #imps{display:flex!important;flex-direction:column;height:auto;padding-bottom:88px}',
  ' body.mj #imprl,body.mj #impsl,body.mj #impsr{display:contents!important}',
  ' body.mj .mj-sep{display:none}',
  ' body.mj #mjcq{order:1;width:100%;max-width:520px;align-self:center}',
  ' body.mj #j3host{order:2}',
  ' body.mj #impsr>*{order:3}',
  ' body.mj #mjview{display:flex;order:4}',
  ' body.mj:not(.mjview) #impsw,body.mj:not(.mjview) #imprail{display:none!important}',
  ' body.mj #impsw{order:5}',
  ' body.mj #imprail{order:6;width:100%}',
  ' body.mj #imp{order:7}',
  ' body.mj #impvault{order:8}',
  ' body.mj #impbar{display:none}',
  ' body.mj #j3host,body.mj #imp,body.mj #impvault{box-sizing:border-box;width:100%;background:#252D31;border-radius:20px;padding:12px 16px}',
  ' body.mj #strun{position:fixed;left:16px;right:16px;bottom:max(12px,env(safe-area-inset-bottom));width:auto;z-index:30;margin:0;min-height:52px}',
  ' body.mj #strel.st-rl{-webkit-backdrop-filter:none;backdrop-filter:none;transform:none;overflow:visible}',
  '}',
  /* on a short phone the five buttons under SeaQ sat behind the fixed Release
     button: the circle gives up the height, so the row ends above it */
  '@media(max-width:1180px) and (max-height:700px){',
  ' body.mj #mjcq #stjr .st-uni{width:144px;height:144px;flex:0 0 144px}',
  ' body.mj #mjcq #stjr>.st-qrl{margin-top:8px}',
  '}',
  /* on a short desktop window the Release panel was squeezed until its own
     button was cut in half: it keeps its height and the column scrolls */
  '@media(min-width:1181px){',
  /* a long Today scrolled Add to bank off the top: its heading stays while the list is up */
  ' body.mj:not(.mjwrite) #j3host .j3-hd{position:sticky;top:-8px;z-index:4;background:#252D31;border-radius:0 0 12px 12px}',
  ' body.mj #impsr{overflow-y:auto}',
  ' html body.mj #impsr>#strel{min-height:376px}',
  '}'].join('\n');
 document.head.appendChild(s);}
