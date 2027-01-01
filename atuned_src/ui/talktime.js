/* ============================================================
   TALK TIME, 1 January. The owner: "the CQ needs two types of warnings...
   one that she's past a certain percent threshold of her communication...
   and then one for when she's out."

   The voice server sends `talk-left: 96/600` on every spoken line (whole
   seconds left, the month's whole) and refuses a line that does not fit with
   code talk_month. No header, as on the owner's own account and on a safety
   line, and nothing here does anything. Nothing is sent from here.

   RUNNING LOW, once a month: a fifth or less left, said after the reply that
   crossed it, and held while what was just told is a loss, a hurt or danger.
   OUT: twenty seconds or less, or the refusal. The type line of the place
   opens and a small card says when the minutes come back.
   ============================================================ */
var TALK={left:null, total:0, who:'', low:false, out:false, refused:false, outDone:false, fins:0, held:null, t:0, watch:0};
var TALK_OUT_SAY='That\u2019s our talking time for this month. I\u2019m still here, so type to me.';
function talkWho(){var s=typeof authSession==='function'?authSession():null; return (s&&s.email)||'device';}
function talkMonth(){return new Date().toISOString().slice(0,7);}
/* the time left, as a person would say it */
function talkSpan(s){return s>=90?'about '+Math.round(s/60)+' minutes':s>=45?'about a minute':'less than a minute';}
function talkLowSay(s){return 'We\u2019ve got '+talkSpan(s)+' of talking left this month. What matters most right now?';}
function talkBackDay(){
 var d=new Date(), n=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1));
 return n.toLocaleDateString('en-GB',{day:'numeric',month:'long',timeZone:'UTC'});}
function talkLowSaid(){var o=devGet('talklow'); return !!(o&&o[talkWho()]===talkMonth());}
function talkLowMark(){var o=Object.assign({},devGet('talklow')||{}); o[talkWho()]=talkMonth(); devSet('talklow',o); TALK.lowDone=talkWho()+talkMonth();}
/* every voice answer passes here */
function talkSeen(res){
 var h=res&&res.headers&&res.headers.get?res.headers.get('talk-left'):null;
 var m=/^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(h||''); if(!m)return;
 var left=+m[1], total=+m[2], who=talkWho();
 if(who!==TALK.who||left>TALK.left+60){TALK.outDone=false; TALK.low=TALK.out=false; TALK.held=null;}
 TALK.who=who; TALK.left=left; TALK.total=total;
 if(left<=20){if(!TALK.outDone)TALK.out=true; TALK.low=false;}
 else if(left<=total*0.2&&!talkLowSaid()&&TALK.lowDone!==who+talkMonth())TALK.low=true;
 else TALK.low=false;
 talkWatch(); talkArm(1500);}
function talkRefused(){TALK.who=talkWho(); TALK.out=true; TALK.refused=true; TALK.low=false; talkArm(600);}
/* a spoken line has ended, played or not (stSrcSpeak) */
function talkSpoke(){TALK.fins++; if(TALK.out||TALK.low)talkArm(900);}
function talkArm(ms){clearTimeout(TALK.t); TALK.t=setTimeout(talkTick,ms);}
function talkTalking(){
 return (typeof STK_SAY!=='undefined'&&STK_SAY.phase!=='idle')||(typeof SUM_TALK!=='undefined'&&SUM_TALK.phase!=='idle')
  ||!!ST_LISTEN||!!ST_WANT_LISTEN||!!(SRC_VOICE.el&&!SRC_VOICE.el.ended);}
/* somebody is speaking, or a line or a release is still going */
function talkBusy(){
 return !!(SRC_VOICE.pendingAbort||(SRC_VOICE.el&&!SRC_VOICE.el.ended&&!SRC_VOICE.el.paused)
  ||(typeof STK_SAY!=='undefined'&&(STK_SAY.phase==='speak'||String(STK_SAY.live||'').trim()))
  ||(typeof SUM_TALK!=='undefined'&&(SUM_TALK.phase==='speak'||String(SUM_TALK.live||'').trim()))
  ||String(ST_LIVE||'').trim()||(typeof RUN!=='undefined'&&RUN.open));}
/* what the person said last, where the talk is */
function talkWords(){
 var last=function(a,who,k){for(var i=(a||[]).length-1;i>=0;i--)if(a[i].w===who)return a[i][k]||''; return '';};
 if(S.tab===TAB.SUMMARY&&typeof SUM_TALK!=='undefined'&&SUM_TALK.turns.length)return last(SUM_TALK.turns,'me','t');
 if(typeof SQH!=='undefined'&&SQH.on)return last(SQH.log,'me','t');
 var u=S.tab===TAB.STORY?srcLatestUserTurn():null; return u?String(u.t||''):'';}
function talkHard(t){return !!stSafe()||!!(t&&(srcSafe(t)||cqgHurt(t)||cqgLoss(t)||cqgVerdict(t)));}
function talkTick(){
 talkCount();
 if(!TALK.out&&!TALK.low)return;
 if(talkBusy()){talkArm(900); return;}
 if(TALK.out){TALK.out=false; talkOut(); return;}
 var w=talkWords();
 if(talkHard(w)){
  TALK.held={words:w, fins:TALK.fins};
  if(talkTalking()){talkArm(2000); return;}
  /* the talk is over: it is written, never spoken into the quiet after it */
  TALK.low=false; TALK.held=null; talkLowMark(); talkCard(talkLowSay(TALK.left),false); return;}
 /* a lighter turn is not enough on its own: its answer is heard first */
 if(TALK.held&&talkTalking()&&TALK.fins<=TALK.held.fins){talkArm(2000); return;}
 var quiet=TALK.held&&!talkTalking();
 TALK.low=false; TALK.held=null; talkLowMark();
 if(quiet)talkCard(talkLowSay(TALK.left),false); else talkSay(talkLowSay(TALK.left));}
/* SeaQ says a line itself, on whatever talk is open */
function talkSay(line){
 if(typeof STK_SAY!=='undefined'&&STK_SAY.mode==='field'&&STK_SAY.phase!=='idle'){stkSayCut(); stkSaySpeak([line],stkSayCanHear()); return;}
 if(typeof sumTalkStop==='function')sumTalkStop();
 if(typeof SQH!=='undefined'&&SQH.on)seaqHereAdd('q',line);
 stSrcSpeak(line,{own:true, quiet:true, onEnd:function(played){if(!played&&!(typeof SQH!=='undefined'&&SQH.on))talkCard(line,false);}});}
function talkOut(){
 var first=!TALK.outDone, refused=TALK.refused; TALK.outDone=true; TALK.refused=false;
 if(!first&&!refused)return;
 if(typeof stkSayIdle==='function')stkSayIdle();
 if(typeof sumTalkStop==='function')sumTalkStop();
 if(typeof stkSayJournalOff==='function')stkSayJournalOff();
 if(first)talkType();
 talkCard(TALK_OUT_SAY,true);
 if(first&&!refused)stSrcSpeak(TALK_OUT_SAY,{own:true, quiet:true});
 talkCount();}
/* the type line of the place they are on, with the cursor in it */
function talkType(){
 var i=null;
 if(S.tab===TAB.SUMMARY)i=document.getElementById('sumin');
 /* the Journal's own Type here line, beside the imprints (ui/discovermerge.js) */
 if(S.tab===TAB.STORY){ if(!mjOn()){STV.dash=true; stRender();} if(!STV.typed)stType(); i=document.getElementById('mjin'); }
 if(!i){seaqHereOpen(); i=document.getElementById('sqhin');}
 if(i){i.focus(); setTimeout(function(){if(i.isConnected&&document.activeElement!==i)i.focus();},120);}}
function talkCardShut(){var c=document.getElementById('talkcard'); if(c)c.parentNode.removeChild(c);}
function talkCard(line,out){
 talkCardShut();
 var free=planOf(CURP&&CURP.plan).k==='free';
 var c=document.createElement('section'); c.id='talkcard'; c.setAttribute('role','status'); c.setAttribute('aria-label','Talking time');
 c.innerHTML='<button type="button" class="tk-x" aria-label="Close" data-tip="Close this card.">'
   +'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
  +'<p class="src-ai">'+(srcLineOk(line,{kind:'reading'})?srcMark():'')+'<span class="src-ai-t">'+esc(line)+'</span></p>'
  +(out?'<p class="tk-day">Your minutes come back on '+esc(talkBackDay())+'.</p>':'')
  +(out&&free?'<button type="button" class="btn pri tk-more">More time</button>':'');
 document.body.appendChild(c);
 c.querySelector('.tk-x').onclick=talkCardShut;
 var m=c.querySelector('.tk-more'); if(m)m.onclick=function(){talkCardShut(); profMenuGo('billing');};}
/* the last thirty seconds: a small count beside the talk button, while the talk is on */
function talkCount(){
 var el=document.getElementById('talkn');
 var on=TALK.left!==null&&TALK.left>0&&TALK.left<=30&&talkTalking();
 var at=on&&[].slice.call(document.querySelectorAll('#sqhmic,#sqhgo,.sum-hello,#sumtalkb,.st-glow')).filter(function(b){return b.getClientRects().length;})[0];
 if(!at){if(el)el.parentNode.removeChild(el); return;}
 if(!el){el=document.createElement('span'); el.id='talkn'; el.setAttribute('role','timer'); document.body.appendChild(el);}
 el.textContent=TALK.left+(TALK.left===1?' second':' seconds')+' left';
 var r=at.getBoundingClientRect(), w=el.offsetWidth;
 el.style.left=Math.max(4,r.left-w-8>=4?r.left-w-8:Math.min(innerWidth-w-4,r.right+8))+'px';
 el.style.top=Math.round(r.top+r.height/2-el.offsetHeight/2)+'px';}
function talkWatch(){
 if(TALK.watch||TALK.left===null||TALK.left>30)return;
 TALK.watch=setInterval(function(){talkCount(); if(TALK.left===null||TALK.left>30){clearInterval(TALK.watch); TALK.watch=0;}},500);}
/* BEFORE A READ ALOUD RELEASE: one that will not fit is not started in the
   voice. It says so and offers the screen. Never stopped half way for this */
function talkRunSec(){
 var s=0, i, p, at;
 for(i=0;i<relOpenAll().length;i++)s+=relSec(relOpenStep(i));
 for(i=0;i<(RUN.plan||[]).length;i++){at=relAt(i); if(!at||!at.n)continue; for(p=0;p<RUN.dose;p++)s+=relSec(relStepAt(at,p));}
 for(i=0;i<COOLING.length;i++)s+=relSec({kind:'cool',text:COOLING[i]});
 return s;}
function talkRunFits(){
 if(RUN.screen===RUN.id)return true;
 RUN.screen=null;
 if(RUN.morn||TALK.left===null||TALK.who!==talkWho()||!relVoiceOn())return true;
 var need=talkRunSec(); if(need<=TALK.left)return true;
 talkCardShut();
 var c=document.createElement('section'); c.id='talkcard'; c.setAttribute('role','alertdialog'); c.setAttribute('aria-label','Talking time');
 c.innerHTML='<p class="tk-day">Reading this aloud takes '+esc(talkSpan(need))+'. You have '+esc(talkSpan(TALK.left))+' of talking left.</p>'
  +'<button type="button" class="btn pri tk-screen">Read it on screen</button><button type="button" class="btn tk-no">Not now</button>';
 document.body.appendChild(c);
 c.querySelector('.tk-screen').onclick=function(){talkCardShut(); RUN.screen=RUN.id; relStart();};
 c.querySelector('.tk-no').onclick=talkCardShut;
 c.querySelector('.tk-screen').focus();
 return false;}
