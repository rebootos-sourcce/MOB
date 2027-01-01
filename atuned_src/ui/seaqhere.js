/* ============================================================
   SeaQ, RIGHT HERE. The owner, 1 January: "I just click the CQ button in the
   upper right-hand column, and it takes me to the story page. It should not.
   This should bring up CQ and allow me to talk to CQ intelligently from here."

   A small box over the foot of the right side, on whatever page is open: what
   SeaQ said, what the person said, a line to type in and a microphone. It
   holds no talk of its own. The words are stksay.js's talk about what is on
   the screen (the Insight panel, or the law being read), so what can be sent
   is what that talk already sends and nothing more, and nothing said about a
   page is kept.

   ONE EXCEPTION, a waiting story thread. Its answer is the person's story, so
   it goes through the Story's own door (srcChatSend), which keeps it the way
   the Story page would, and the reply is shown here.
   ============================================================ */
var SQH={on:false, log:[], mode:'', tab:null, pid:null, wait:false, t:0};
var SQH_MIC='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></svg>';
var SQH_SEND='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
function seaqHereEl(){return document.getElementById('seaqhere');}
function seaqHereOpen(mode){
 var pid=typeof CURP!=='undefined'&&CURP?CURP.id:null;
 if(SQH.tab!==S.tab||SQH.pid!==pid||SQH.mode!==(mode||''))SQH.log=[];
 SQH.on=true; SQH.mode=mode||''; SQH.tab=S.tab; SQH.pid=pid; SQH.wait=false;
 if(!seaqHereEl()){
  var d=document.createElement('section'); d.id='seaqhere'; d.setAttribute('aria-label','Talk with SeaQ');
  d.innerHTML='<div class="sqh-hd"><b>SeaQ</b><button type="button" class="sqh-b" id="sqhx" aria-label="Close" data-tip="Close. The talk stops.">'
    +'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
   +'<div class="sqh-log" id="sqhlog" role="log" aria-live="polite" tabindex="0"></div>'
   +'<div class="sqh-line"><input type="text" id="sqhin" autocomplete="off" enterkeyhint="send" maxlength="600" aria-label="Type to SeaQ" placeholder="Type to SeaQ">'
   +(stkSayCanHear()?'<button type="button" class="sqh-b" id="sqhmic" aria-label="Speak to SeaQ" data-tip="Speak to SeaQ.">'+SQH_MIC+'</button>':'')
   +'<button type="button" class="sqh-b" id="sqhgo" aria-label="Send to SeaQ" data-tip="Send.">'+SQH_SEND+'</button></div>';
  document.body.appendChild(d);
  var i=d.querySelector('#sqhin');
  var go=function(){var v=i.value.trim(); if(!v)return; i.value=''; seaqHereSend(v); i.focus();};
  i.onkeydown=function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault(); go();}};
  d.onkeydown=function(e){if(e.key==='Escape'){e.stopPropagation(); seaqHereClose();}};
  d.querySelector('#sqhgo').onclick=go;
  d.querySelector('#sqhx').onclick=function(){seaqHereClose();};
  var m=d.querySelector('#sqhmic'); if(m)m.onclick=seaqHereMic;}
 seaqHerePaint();}
function seaqHereClose(){
 if(!SQH.on)return;
 SQH.on=false; SQH.log=[]; SQH.wait=false; clearTimeout(SQH.t);
 if(STK_SAY.mode==='field')stkSayIdle();
 var d=seaqHereEl(); if(d)d.parentNode.removeChild(d);}
/* another page or another person: the box was about the one before */
function seaqHereHold(){
 if(SQH.on&&(SQH.tab!==S.tab||SQH.pid!==(CURP&&CURP.id)))seaqHereClose();}
function seaqHerePaint(){
 var l=document.getElementById('sqhlog'); if(!l)return;
 var mark=typeof srcMark==='function'?srcMark('SeaQ wrote this line.'):'';
 l.innerHTML=SQH.log.map(function(x){
   return x.w==='me'?'<p class="sqh-me">'+esc(x.t)+'</p>':'<p class="sqh-q src-ai">'+mark+'<span>'+esc(x.t)+'</span></p>';}).join('')
  +(SQH.wait?'<p class="sqh-wait">'+VOICE_SAY.thinking+'</p>':'');
 l.scrollTop=l.scrollHeight;}
function seaqHereAdd(who,text){
 if(!SQH.on)return;
 text=String(text||'').replace(/\s+/g,' ').trim(); if(!text)return;
 var last=SQH.log[SQH.log.length-1]; if(who!=='me'&&last&&last.w===who&&last.t===text)return;
 SQH.log=SQH.log.concat({w:who,t:text}).slice(-12); SQH.wait=false; seaqHerePaint();}
/* SeaQ's line, drawn only as far as it passes the same check it is said
   under. The safety line is never read by that check. */
function seaqHereSaid(lines,force,ctx){
 var t=[].concat(lines).map(String).join(' ');
 if(!force)t=t.split(/(?<=[.!?])\s+/).filter(function(x){return x&&srcLineOk(x,ctx||{kind:'reading'});}).join(' ');
 seaqHereAdd('q',t);}
/* point the talk at what is on the screen now, without saying anything */
function seaqBind(){
 if(stSafe()){STK_SAY.mode='field'; STK_SAY.key='field'; fieldSayBind(null); return true;}
 if(S.tab===TAB.KNOW&&typeof KBX!=='undefined'){
  STK_SAY.mode='field'; STK_SAY.key='law|'+KBX.sel; fieldSayBind(null); STK_SAY.law=KBX.sel; STK_SAY.quest=''; return true;}
 var r=fieldSayRead(), ab=r?fieldSayAbout(r):null; if(!ab)return false;
 if(!ab.on){insDoor(ab.sel.kind,ab.sel.nm,ab.sel.i); insTake(); insRefresh();}
 STK_SAY.mode='field'; STK_SAY.key='field|'+insSelKey(ab.sel); fieldSayBind(ab.sel); STK_SAY.law=''; STK_SAY.quest=''; return true;}
function seaqHereReady(){
 if(STK_SAY.mode==='field'&&fieldSayCurrent())return true;
 STK_SAY.turns=[]; STK_SAY.asked=false; STK_SAY.retry='';
 return seaqBind();}
function seaqHereSend(v){
 if(!SQH.on)return;
 if(SQH.mode==='thread'){seaqHereStory(v); return;}
 stkSayCut();
 if(!seaqHereReady()){seaqHereAdd('me',v); seaqHereSaid(fieldSayRead()?FSAY_NONE:FSAY_EMPTY); return;}
 fieldSayHeard(v);
 if(STK_SAY.stop){SQH.wait=true; seaqHerePaint();}}
function seaqHereMic(){
 var why=SQH.mode==='thread'?'':srcVoiceWhyNot(); if(why){status(why,'fail'); return;}
 if(STK_SAY.phase==='listen'){stkSayIdle(); status('Stopped.'); return;}
 stkSayCut(); stkSayJournalOff();
 if(SQH.mode==='thread'){STK_SAY.mode='field'; fieldSayBind(null); STK_SAY.key='thread';}
 else if(!seaqHereReady()){seaqHereSaid(fieldSayRead()?FSAY_NONE:FSAY_EMPTY); return;}
 stkSayListen(++STK_SAY.seq);}
/* the thread's answer, kept by the Story's own door and answered here */
function seaqHereStory(v){
 seaqHereAdd('me',v);
 if(srcSafe(v))seaqHereSaid(CRISIS_SAY.entryNow,true);
 var n=SRC_CHAT.length, h=HUB.log.length, was='', still=0, tries=0, cin=document.getElementById('stcin');
 SRC_CDRAFT=v; if(cin)cin.value=v;
 SQH.wait=true; seaqHerePaint(); clearTimeout(SQH.t);
 srcChatSend();
 (function look(){
  if(!SQH.on||SQH.mode!=='thread')return;
  var row=SRC_CHAT.slice(n).filter(function(r){return r.w==='src'&&r.q;}).pop(), hub=HUB.log.slice(h).pop();
  var line=row?row.q:hub?hub.line:'';
  still=line&&line===was?still+1:0; was=line; tries++;
  if(line&&(still>=2&&!SRC_MODEL.pending||tries>60)){
   seaqHereSaid(line,false,row&&row.mCtx); SQH.wait=false; seaqHerePaint();
   if(row&&!srcVoiceWhyNot())stSrcSpeak(line,{kind:'reading',modelContext:row.mCtx});
   return;}
  if(tries>60){SQH.wait=false; seaqHerePaint(); status('SeaQ did not answer. Your words are kept on the Story page.','fail'); return;}
  SQH.t=setTimeout(look,400);})();}
if(typeof document!=='undefined'){
 var sqhCss=document.createElement('style'); sqhCss.id='seaqhere-css';
 sqhCss.textContent=[
  '#seaqhere{position:fixed;z-index:70;right:16px;bottom:16px;width:min(340px,calc(100vw - 32px));box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;border:1px solid #4A4540;background:#1B1714;color:#F2EFE8;box-shadow:0 10px 30px rgba(0,0,0,.28);font-size:15px;line-height:1.45}',
  '.sqh-hd{display:flex;align-items:center;justify-content:space-between}',
  '.sqh-log{max-height:min(34vh,300px);overflow:auto;display:flex;flex-direction:column;gap:8px}',
  '.sqh-log p{margin:0}.sqh-q{display:flex;gap:8px;align-items:flex-start}.sqh-q svg{flex:0 0 auto;width:16px;height:16px;margin-top:3px}',
  '#seaqhere .sqh-q{color:#F2EFE8}.sqh-me{align-self:flex-end;max-width:85%;background:#37312C;border-radius:12px;padding:8px 12px}.sqh-wait{color:#BDB6AA}',
  '.sqh-line{display:flex;gap:8px;align-items:center}',
  '#sqhin{flex:1;min-width:0;height:44px;box-sizing:border-box;border-radius:22px;border:1px solid #6A635C;background:#0F0D0B;color:#F2EFE8;padding:0 14px;font:inherit;font-size:16px}',
  '#sqhin::placeholder{color:#A9A298}',
  '.sqh-b{flex:0 0 44px;width:44px;height:44px;border-radius:50%;border:1px solid #6A635C;background:transparent;color:#F2EFE8;display:grid;place-items:center;cursor:pointer;padding:0}',
  '#seaqhere :focus-visible{outline:2px solid #7FB4D2;outline-offset:2px}',
  '@media (max-width:700px){#seaqhere{bottom:96px}}'
 ].join('\n');
 document.head.appendChild(sqhCss);}
