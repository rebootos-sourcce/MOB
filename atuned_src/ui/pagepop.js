/* ============================================================
   ONE CARD A PAGE, 25 December. His words: "Each of these pages is supposed
   to have a pop-up that explains what you're supposed to do on each page."
   Then, choosing how it works: "No, as a pop up. For that page. And they can
   opt to turn that page off. Or turn it back on in their profile settings.
   But when they come to that page, it gives them the like the three steps of
   as a visual." And on the first cut, a title and two sentences: "why am I
   looking at this crazy nonsense? What is this thing actually supposed to
   do?" So each card opens on why a person would look at the page, then three
   numbered steps, each with a small picture.

   THE CARD IS A SQUARE IN THE INSIGHT PANEL'S BLUE, 26 December: "pretty
   sterile right now. I want to make them square", then "15% from the top and
   bottom edge". What the page is and why leads, then what a person is looking
   at, then how it works, and its picture is the page's own art, played once.

   TEAM'S PICK, FLAGGED: it shows on the first visit to a page each time the
   app is opened, until turned off for that page. "Turn off for this page" is
   kept on the device (devSet 'pagepopoff') and turned back on under Settings,
   Display, Page tips. "Screen guides" off still means no card at all.

   IT WAITS, IT NEVER QUEUES. A visit that finds a release, safety text, SeaQ
   speaking or listening, or any other card gets nothing. The sign in door and
   the arrive sheet are not visits: the page behind them is counted once they
   are gone, or the first page a person saw would be the one never explained.

   NOTHING BEHIND IT MOVES. A fixed layer on the body, a fade and no transform,
   so the page does not reflow and SeaQ's circle stays where it is.

   NOT THE SCREEN GUIDE (ui/guide.js, every control, asked for, reached from
   here by Show me) AND NOT THE FIRST TUTORIAL (ui/firstrun.js).

   THE GATES' WAY ROUND IT. Under ?dev=1 nothing opens by itself unless the
   address carries pops=1, the tutorial's own posture (tour=1).
   pagePopSeenAll() turns every page off for a gate that comes in another way.
   ============================================================ */
/* THE BOARD CARD.

   An entry: why is what the page is for. crop is what of #stage to show (a
   selector, or none for all of it). pts are [finder, name, sentence]; a finder
   answers with the thing's place in window pixels, or nothing, and then there
   is no mark for that sentence. A fourth answer is what the words name, as
   shapes in window pixels, and those light in turn: "let the thing named light
   up whole, not one circle". */
var PP_PAGES={
 story:{board:{units:true,clear:true},pts:[
  [function(){return ppOne('#strtalk');}],
  [function(){return ppOne('#stkey');}],
  [function(){return ppOne('#srcface')||ppOne('#stuni');}]]},
 journal:{board:{units:true,clear:true,example:'page',when:function(){return !(((CURP.story||{}).entries)||[]).length;}},pts:[
  [function(){var i=document.getElementById('j3line'); return i&&i.getBoundingClientRect().width?{els:[i.closest('.j3-in')],narrow:360}:ppOne('#sttype');}],
  [ppGentle],
  [function(){return ppOne('#strun, #strshow',{narrow:300});}]]},
 /* the figure and its list are drawn for the card. A shrunk copy of the whole
    page was a picture nobody could read */
 avatar:{board:{art:ppAvArt},pts:[
  [null],
  [null],
  [null]]},
 /* the person's own record, always: an example has no quest of its own to show */
 quest:{board:{units:true,clear:true},pts:[
  [function(){return ppRowOf('.qst-c [data-qlv]')||ppOne('.qst-c .qst-h');}],
  [function(){return ppRowOf('.qst-c [data-qact="take"]')||ppOne('.qst-c .qst-k');}],
  [function(){return ppOne('.qst-c [data-qact="did"]')||ppDay();}]]},
 quickpg:{board:{units:true,clear:true},pts:[
  [function(){return ppOne('#qpg-stops',{narrow:360});}],
  [function(){return ppOne('.qpg-in');}],
  [function(){return ppOne('#qpg-go');}]]},
 field:{board:{crop:ppRing,wheel:true,example:'wheel',soft:'radial-gradient(circle closest-side,#000 97%,transparent 100%)',round:true},pts:[
  [function(H){return ppWheel(H,'dom');},function(H){return ppBand(H,'dom');}],
  [function(H){return ppWheel(H,'core');},function(H){return ppBand(H,'core');}],
  [function(H){return ppWheel(H,'node');},function(H){return ppBand(H,'node');}]]},
 /* the middle mark is on the seven down the middle, not on the figures: "Open or
    blocked" is a reading only they carry */
 emap:{board:{art:ppBodyArt},pts:[
  [null],
  [null],
  [null]]},
 /* down, the middle, up: "we know the contraction, that's the descent. We know
    the expansion, that's the ascent. And we know that limbo is what keeps a
    character oscillating." */
 cone:{board:{crop:ppFrame,example:'compass',dial:true,climb:true},pts:[
  [function(){return ppMid('.cb-hit[data-circ="4"]');},function(){return ppRoad(0,1);}],
  [function(){var b=CBOARD.back(); return b&&b.mid;},function(){var b=CBOARD.back(); return b?ppRoad(3,4)+'<path d="'+b.d+'" stroke-width="5" stroke-dasharray="6 7" style="stroke-opacity:1"/>':''; }],
  [function(){return ppMid('.cb-hit[data-cs="9"]');},function(){return ppRoad(1,3);}]]},
 /* these three are empty on a new record, so it is shown the worked example,
   marked. when says what empty is on each */
 rit:{board:{units:true,clear:true,example:'page',when:function(){return !(CURP.rituals||[]).length;}},pts:[
  [function(){return ppOne('#ritnew');}],
  [function(){return ppSome('#rit .r9-bk',3)||ppOne('#rit .r9-date');}],
  [function(){return ppOne('.r9-kept',{narrow:300});}]]},
 know:{board:{units:true,clear:true},pts:[
  [function(){return ppSome('#kbxl .kbx-s.open .kbx-r1',3,{col:true})||ppSome('#kbxl .kbx-sh',3,{col:true});}],
  [function(){return typeof LAWS13!=='undefined'?{film:LAWS13.film}:null;}],
  [function(){return ppPractice();}]]},
 sum:{board:{units:true,clear:true,example:'page',when:function(){return !document.querySelector('#sumbody .fmla');}},pts:[
  [function(){return ppOne('#sumbody .fmla',{narrow:440,bare:true})||ppOne('#sumbody .sum-hero',{narrow:360});}],
  /* the rail's own width cut the birth town after its first letter */
  [function(){return ppSome('#sumstackl .ss-bar',3,{col:true,narrow:420});}],
  [function(){return ppOne('#sumtalkb');}]]},
 iqp:{board:{units:true,clear:true},pts:[
  [function(){return ppOne('.iqp-rail',{narrow:440});}],
  [function(){return ppOne('#iqp .iqp-q',{narrow:420})||ppOne('#iqp .iqp-card .iqp-hd',{narrow:420});}],
  [function(){return ppOne('#iqp .iqp-steps',{narrow:420});}]]},
 ana:{board:{units:true,clear:true,example:'page'},pts:[
  [function(){return ppSome('#ana .ana-tm-cell[data-ana^="axis|"]',3);}],
  [function(){return ppSome('#ana button.ana-tm-head',3,{col:true,narrow:340});}],
  [function(){return ppSome('#ana .ana-tm-cell[data-ana^="law|"]',3);}]]},
 ach:{board:{units:true,clear:true},pts:[
  [function(){return ppOne('#ach .ach-ban',{ink:true});}],
  [function(){return ppSome('#ach .ach-ic:not([data-id^="seal:"])',4,{ink:true});}],
  [function(){return ppSome('#ach .ach-ic[data-id^="seal:"]',4,{ink:true});}]]},
 prac:{board:{units:true,clear:true,sample:true},pts:[
  [function(){return ppRowOf('[data-pr="signin"], [data-pr="invite"]');}],
  [function(){return ppSome('.pr-client',2,{col:true});}],
  [function(){return ppSome('#prrail .pr-h, #prrail .pr-row',3,{col:true});}]]},
 games:{board:{units:true,clear:true},pts:[
  [function(){return ppSome('#games .kb-t',2,{col:true});}],
  [function(){return ppOne('#lggo');}],
  [ppDealt]]}};
/*PP_WORDS*/
var PP_WORDS={
 story:{nm:'Story',why:'You have won that argument in the shower at least twice. Say it out loud to me, and I will ask what happened next.',
  see:'',
  pts:[]},
 journal:{nm:'Journal',why:'You know that text you reread and think, oh, I was mad? Do that with your day: see the beliefs riding in your words, and put them down.',
  see:'The line at the top is where your day goes.',
  pts:[['Tell it','Write one thing and press Enter, or say it.'],['What it found','Press Add to bank. The beliefs in your words appear.'],['Release','Press Release now and say your lines.']]},
 avatar:{nm:'Avatar',why:'Some mornings you handle everything. Build that one on purpose: what you drop, what you grow, who you are becoming.',
  see:'Your own figure, with seven points from Crown, the top, to Root, the base.',
  pts:[['Find a point','They are listed beside your figure, like Heart.'],['Press it','See how that part of you is doing.'],['Quest','Press it for one small thing to practice.']]},
 quest:{nm:'Quests',why:'Patience is easy right up until the line stops moving. A quest is where you practice for that: one small thing in your real day, until the new way feels like yours.',
  see:'A card with your quest, its size and your days.',
  pts:[['Choose a size','Level 1, 2 or 3 sets minutes a day.'],['Take it','Press Take it to start.'],['Mark the day','Did it today? Press the circle.']],alt:[null,['Today','It is on. Do the thing in your day.'],null]},
 quickpg:{nm:'Quick',why:'Some thoughts follow you from room to room like a hungry cat. Bring that one here. Name it, give it a few minutes, and loosen its grip.',
  see:'A row of minutes, an empty box and a bolt.',
  pts:[['Pick your time','Two to ten minutes.'],['Name it','Type what is bothering you.'],['Press the bolt','Press Begin, say your lines. Say \u201cbank\u201d to repeat a stubborn one.']],alt:[null,null,['Press the bolt','Press Begin, say your lines. Tap a stubborn one to repeat it.']]},
 field:{nm:'Field',kick:'What is running you',why:'Ever had the same argument with three different people? Something under it is running the show. See what feeds it, and you can stop chasing fights.',
  see:'The wheel is you: your life outside, your body inside, one score in the middle.',
  pts:[['Life themes','The outer ring, like duty and power. Press one.'],['CQ, the middle','How clearly what you intend gets through.'],['Body ring','Each block is a body spot. Press a bright one.']]},
 emap:{nm:'Body',kick:'Where it sits',why:'Your stomach hears the news before you do. Your body is one layer of you, a link in the chain from what happened to who you become. What could not finish waits here, held to protect you.',
  see:'You, front and back. Each dot is a spot by a nerve where feeling sits.',
  pts:[['Tell it','Journal the day. Touched places light up.'],['Press a lit dot','Meet the feeling and its opposite.'],['Let it go','Press Let this go.']]},
 cone:{nm:'Compass',kick:'The way through',why:'You swore you would stay calm, and then that email landed. Now see which way you are moving, and take the next step.',
  see:'Nine circles pull down. Stations climb up. You are the marker.',
  pts:[['The way down','Contraction: stress you carry closes you in.'],['Limbo','Between the two: up, slip, up again.'],['The way up','Expansion: you open out, station by station. Press one.']]},
 rit:{nm:'Ritual',why:'You brush your teeth half asleep, and somebody had to nag you first. Give the new way a day and a time, until your body just does it.',
  see:'Your week, day by day, with your plans on it.',
  pts:[['New ritual','Press it and pick something small.'],['Give it days','Pick days and a time, then Add to my week.'],['Mark it kept','Done it? Press Kept today.']]},
 know:{nm:'Knowledge base',why:'You know that little drop after saying something not quite true? You already live by laws like that. Here they are, written down.',
  see:'Laws in groups. Each one opens.',
  pts:[['Pick a law','Open a group and press one.'],['See both sides','What it says, and its opposite, so you can spot it.'],['Try it','Do its practice today.']]},
 sum:{nm:'Summary',why:'\u201cSo, tell me about yourself.\u201d And your mind goes blank. Here is the honest answer on one page, built from what you have told the app.',
  see:'One page about you, with a bar across the top.',
  pts:[['The bar','What gets through, what is held, what is not built yet.'],['Birth details','Signs and numbers from older traditions. Press one.'],['Ask about it','Press SeaQ to talk any of it through.']],alt:[['The bar','Yours fills once your reading is complete.'],null,['Ask about it','After your first entry, press SeaQ.']]},
 iqp:{nm:'Intake',why:'There is the you in the job interview and the you in traffic. Answer as the second one. Your stories show what is loaded; these answers show how you keep your word.',
  see:'Seven points of you, each with its questions.',
  pts:[['Pick a point','Top of you to bottom. Press one.'],['Answer','Press 0, never, to 10, every time.'],['See it','Press See your reading. It feeds CQ: how clearly your intent gets through.']]},
 ana:{nm:'Analytics',why:'Like that kitchen drawer: you know it is full, you could not say of what. This tips it out, biggest first, so you know where to start.',
  see:'Boxes, one for each thing you carry.',
  pts:[['Press a box','Bigger means more of it. Read what it is.'],['Press a name','Try Masks, the faces you wear. The biggest opens.'],['Your laws','Last card: your word against your actions, law by law.']]},
 ach:{nm:'Achievements',why:'You remember the one time you lost it and forget the nine times you did not. This page keeps the other list.',
  see:'Badges. The lit ones are yours.',
  pts:[['Banners','Each gains a light as you keep at it.'],['Circles','Press one for what earns it.'],['Seals','Finish a Compass stretch to earn its seal.']]},
 prac:{nm:'Clients',why:'You have heard \u201cI\u2019m fine\u201d and known there was more. People who said yes share their patterns and practice, so your time starts where they are.',
  see:'Your clients in a list, one open.',
  pts:[['Invite','Sign in, press Invite, send the link.'],['Pick a name','You see only what they agreed to.'],['Read','Open their page. They can take it back.']],alt:[['Invite','Press Invite and send the link.'],null,null]},
 games:{nm:'Games',why:'Put a clock on anything and suddenly you care. These are card games for letting go, for nights when sitting still is not going to happen.',
  see:'Two card games and a button that deals.',
  pts:[['Pick a game','The letting go run or The match.'],['Deal','Press Deal twenty four, or Deal the marks.'],['Play','Turn a card. Say its line, or find its pair.']]}};
/*END_PP_WORDS*/
/* a page's words as they stand now: a few pages say another line when what is
   in front of the person differs */
function ppSay(k){
 var w=PP_WORDS[k], a=w.alt, on=a&&PP_ALT[k]&&PP_ALT[k]();
 return {nm:w.nm,kick:w.kick,why:w.why,see:w.see,pts:w.pts.map(function(p,i){return on&&a[i]?a[i]:p;})}; }
/* STORY IS HEARD, NEVER DRAWN: "There should be no text popping up ever on this
   page." SeaQ says its line once on this device, the first time Talk is
   pressed (stMic, ui/storyui.js). It steps aside for a kept thread, the safety
   line and a person who has already typed, and is marked only once it plays,
   so a voice that failed says it on the next press. The question is added only
   if the greeting has not asked it already. Screen guides off means none */
function ppHello(){
 var line=PP_WORDS.story.why;
 if(!ppAuto()||!guideOn()||(typeof devGet==='function'&&devGet('storyhello')))return '';
 if(srcSpokenTo()||stSafe())return '';
 if(SRC_OPENED)return line;
 return srcThrOffer()?'':'Hey. '+line+' '+SRC_OPEN; }
/* the circle on Story says the opening line and puts nothing on screen */
function ppStorySay(){
 if(guideKey()!=='discover')return false;
 if(!stSafe())stSrcSpeak('Hey. '+PP_WORDS.story.why+' '+SRC_OPEN,{rest:true,kind:'reading',onPlay:ppHelloHeard});
 return true; }
function ppHelloHeard(){ if(typeof devSet==='function')devSet('storyhello',1); }
var PP_ALT={quest:function(){return ppTaken();},quickpg:function(){return !ppMicOn();},
 sum:function(){return !document.querySelector('#sumbody .fmla');},prac:function(){return plSignedIn();}};
/* THE BANK WORD, 25 December: "that should also be added to the pop up, the
   tutorial pop up for the release." It stood on the Journal and Body page
   cards too and nobody understood it there, with no release in sight, so it
   moved onto the release's own first card (relReadyHtml in ui/release.js).
   Quick's page card is the pop up for its own release and keeps it.
   With the microphone off or refused it says tap, so no card promises a word
   nobody is listening for. */
var PP_BANK={quickpg:1};
var PP_BANK_TAIL=' if you feel strong resistance and want to keep it in rotation.';
function ppMicOn(){
 return typeof relVoiceOn==='function'&&relVoiceOn()&&relLvCan()&&!REL_LV.denied;}
function ppBankSay(on){ return (on?'Say bank':'Tap the line')+PP_BANK_TAIL; }
/* the release's card says where the word is used */
function ppBankRel(on){ return 'In a release, '+(on?'say bank':'tap the line')+PP_BANK_TAIL; }
/* a permission refused on an earlier visit is only known by asking */
function ppBankAsk(el,say){
 var q=navigator.permissions&&navigator.permissions.query;
 if(!q)return;
 q.call(navigator.permissions,{name:'microphone'}).then(function(st){
  if(st&&st.state==='denied')el.textContent=(say||ppBankSay)(false);},function(){});}
/* guideKey() to entry. Story and the Journal are two entries now; the Journal
   and Imprints are one page to the owner and take one. The Avatar's faces are
   one page */
function ppPage(k){
 if(k==='discover')return 'story';
 if(k==='dashboard'||k==='imps')return 'journal';
 /* the quests are a page of their own to a person, not a face of the Avatar */
 if(k==='avatar.quest')return 'quest';
 return String(k).split('.')[0]; }
/* mem is what has been shown since the app opened; off is only what the store
   would not keep */
var PP={open:false, key:'', at:'', t:0, watch:0, raf:0, later:0, pairs:[], back:null, mem:{}, off:{}};
function pagePopKey(){
 if(!PP_PAGES||typeof guideKey!=='function')return '';
 var k=guideKey(); return PP_PAGES[ppPage(k)]?k:''; }
/* the pages turned off on this device */
function ppOff(){
 var d=(typeof devGet==='function')?devGet('pagepopoff'):null;
 return Object.assign({},(d&&typeof d==='object')?d:{},PP.off); }
function pagePopOn(g){ return !ppOff()[g]; }
/* a browser that will not keep it still holds to it for this visit, and says so */
function ppKeep(d){
 PP.off=d;
 var r=(typeof devSet==='function')?devSet('pagepopoff',d):{ok:false};
 if(r.ok)PP.off={};
 else if(typeof status==='function')status('That is set for this visit only. This browser would not keep it.','fail');
 return r.ok; }
function pagePopSwitch(g,on){
 var d=ppOff(); if(on){ delete d[g]; delete PP.mem[g]; } else d[g]=1;
 return ppKeep(d); }
function pagePopSeenAll(){
 var d={}; Object.keys(PP_PAGES).forEach(function(g){ d[g]=1; }); return ppKeep(d); }
function ppUp(e){
 return !!(e&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'); }
/* the door: not yet the person's page */
function ppDoor(){
 try{ return (typeof isBooted==='function'&&!isBooted())||(typeof LOGIN!=='undefined'&&!!LOGIN.open)
  ||(typeof OB!=='undefined'&&!!OB.open); }catch(e){ return true; }}
/* everything a card may not stand over */
function ppBusy(){
 try{
  if(ppDoor())return true;
  if(typeof RUN!=='undefined'&&RUN.open)return true;
  if((typeof stSafe==='function'&&stSafe())||(typeof STV!=='undefined'&&STV.crisis))return true;
  if(typeof ST_LISTEN!=='undefined'&&(ST_LISTEN||ST_WANT_LISTEN))return true;
  if(typeof SRC_VOICE!=='undefined'&&(SRC_VOICE.el||SRC_VOICE.pendingAbort))return true;
  if(typeof TUT!=='undefined'&&(TUT.open||TUT.armed))return true;
  if(typeof FTU!=='undefined'&&FTU.open)return true;
  if(typeof RIT9!=='undefined'&&RIT9.pop)return true;
  if(typeof FS!=='undefined'&&(FS.up||(FS.wait&&S.tab===TABREAL(TAB.STORY))))return true;
  if(typeof GD!=='undefined'&&GD.open)return true;
  if(ppUp(document.getElementById('sheet')))return true;
  return Array.prototype.some.call(document.querySelectorAll('[role="dialog"],[role="alertdialog"]'),
   function(e){ return e.id!=='pgpop'&&ppUp(e); });
 }catch(e){ return true; }}
/* the Compass frame with its gate, whole, off the board's own margins */
function ppFrame(){
 var c=document.querySelector('.cb-cv'), st=(typeof CBOARD!=='undefined')?CBOARD.state():null; if(!c||!st)return null;
 var r=c.getBoundingClientRect(), m=st.margin, pad=10;
 return {x:r.left+m[0]-pad,y:r.top+m[1]-pad,w:r.width-m[0]-m[2]+2*pad,h:r.height-m[1]-m[3]+2*pad}; }
function ppMid(q){
 var e=document.querySelector(q); if(!e)return null;
 var r=e.getBoundingClientRect(); return r.width?{x:r.left+r.width/2,y:r.top+r.height/2}:null; }
/* the wheel without the empty canvas round it, to its outermost ring */
function ppRing(){
 var r=cv.getBoundingClientRect(), m=0;
 (typeof HIT!=='undefined'?HIT:[]).forEach(function(h){ if(h.r1>m)m=h.r1; });
 if(!m||!r.width)return null;
 var k=r.width/CW, x=r.left+CX*k, y=r.top+CY*r.height/CH, a=m*k+18;
 var x0=Math.max(r.left,x-a), y0=Math.max(r.top,y-a);
 return {x:x0,y:y0,w:Math.min(r.right,x+a)-x0,h:Math.min(r.bottom,y+a)-y0}; }
/* a part of the wheel, off the targets the wheel itself recorded when it drew:
   an arc's middle, or a point. The one furthest to the right is taken, on the
   side the words are on, so its line does not cross the wheel */
function ppWheel(hits,kind){
 var r=cv.getBoundingClientRect(), best=null;
 (hits||[]).forEach(function(h){
  if(h.k!==kind)return;
  var x=h.x, y=h.y;
  if(h.a0!==undefined){ var a=(h.a0+h.a1)/2, m=(h.r0+h.r1)/2; x=h.cx+Math.cos(a)*m; y=h.cy+Math.sin(a)*m; }
  /* the ring's mark sits high on the right and the body's low, so their two
     lines and the middle one never cross */
  var w=(h.cx===undefined)?0:(x-h.cx)+(kind==='dom'?h.cy-y:(y-h.cy)*.8);
  if(!best||w>best.w)best={x:x,y:y,w:w,rad:h.rad}; });
 return (best&&r.width)?{x:r.left+best.x*r.width/CW,y:r.top+best.y*r.height/CH,r:kind==='core'?best.rad*r.width/CW*1.1:0,open:kind==='core'}:null; }
/* THE AVATAR, DRAWN FOR THE CARD: today's figure as large as the picture is
   tall, its own point rows beside it at the size they are read on the page,
   and the Quest button under them. A column at the right is kept for the three
   marks, so none lands on a word and no line crosses the figure */
function ppAvArt(box){
 var fig=document.querySelector('#stage .avf'), door=document.querySelector('#stage .qst-door'),
  rows=[].slice.call(document.querySelectorAll('#avrail .avr-r'),1,8);
 if(!fig||!door||rows.length<7)return null;
 var FW=126, LW=168, GUT=36, RH=36, H=7*RH+56, W=FW+6+LW+GUT, pairs=[];
 box.style.cssText='width:'+W+'px;height:'+H+'px';
 var pane=function(l,t,w,h,bg,band){ var d=document.createElement('div'); d.setAttribute('data-band',band);
  d.style.cssText='position:absolute;overflow:hidden;box-sizing:border-box;border-radius:14px;left:'+l+'px;top:'+t+'px;width:'+w+'px;height:'+h+'px;background:'+bg+(bg.charAt(1)==='F'?';box-shadow:inset 0 0 0 1px #B0C8D6':'');
  box.appendChild(d); return d; };
 var put=function(host,e,l,t,w,h,z){ var was=e.getAttribute('style');
  e.style.width=e.style.maxWidth=w+'px'; e.style.setProperty('height',h+'px','important');
  var c=ppCopy(e,z,pairs); if(was===null)e.removeAttribute('style'); else e.setAttribute('style',was);
  if(!c)return;
  c.style.position='absolute'; c.style.left=l+'px'; c.style.top=t+'px'; c.style.right=c.style.bottom='auto'; c.style.margin='0';
  c.style.maxWidth=c.style.maxHeight='none'; c.style.transformOrigin='0 0'; c.style.transform='scale('+z+')'; host.appendChild(c); return c; };
 /* the body stands in the middle of its frame, hands and feet inside it */
 var fr=fig.getBoundingClientRect(), z=Math.min((H-12)/(fr.height*.93),(FW-4)/(fr.width*.55));
 put(pane(0,0,FW,H,'#16191D',0),fig,FW/2-fr.width*z/2,(H-fr.height*z)/2,fr.width,fr.height,z);
 var list=pane(FW+6,0,LW,7*RH+4,'#FBFDFE',1);
 /* the page's row is 52 tall with a fixed 64 for the name: in a shorter,
    narrower row the names sat low and Solar plexus lost its last letter */
 rows.forEach(function(r,i){ var was=r.getAttribute('style');
  ['height','min-height'].forEach(function(p){ r.style.setProperty(p,RH+'px','important'); }); r.style.padding='0 8px';
  r.style.gridTemplateColumns='30px 1fr 16px'; r.style.columnGap='8px';
  var c=put(list,r,2,2+i*RH,LW-4,RH,1);
  if(c){ c.style.height=c.style.minHeight=RH+'px'; c.style.gridTemplateRows=RH+'px'; c.style.alignContent='center'; }
  if(was===null)r.removeAttribute('style'); else r.setAttribute('style',was); });
 var dr=door.getBoundingClientRect(), dy=7*RH+12;
 put(pane(FW+6,dy,LW,44,'#FBFDFE',2),door,(LW-dr.width)/2,0,dr.width,44,1);
 var ring=function(i,x,y,w,h){ return '<g data-l="'+i+'" style="color:'+PP_HUE[i]+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" stroke-width="3"/></g>'; };
 var X=FW+6, heart=2+3*RH;
 box.insertAdjacentHTML('beforeend','<svg class="pp-lit" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'
  +ring(0,X+1,1,LW-2,7*RH+2)+ring(1,X+2,heart,LW-4,RH)+ring(2,X+(LW-dr.width)/2,dy,dr.width,44)+'</svg>');
 var m=function(y){ return {x:W-GUT/2+2,y:y,d:36}; };
 return {pairs:pairs,pts:[m(2+RH/2),m(heart+RH/2),m(dy+22)],example:false}; }
/* MARK THE DAY SHOWS THE CIRCLE before a quest is taken: the page's own row
   for it, built by the page's own writer, copied and taken straight out */
function ppDay(){
 var card=document.querySelector('.qst-c'), say=card&&card.querySelectorAll('.qst-l li span[data-tip-t]');
 if(!say||!say.length)return null;
 var tmp=document.createElement('div');
 tmp.innerHTML=questSteps([{k:'practice',id:'pp',say:say[say.length-1].textContent,done:false}],'',true);
 var ul=tmp.firstChild; card.appendChild(ul);
 return {els:[ul.firstChild],narrow:300,done:function(){ card.removeChild(ul); }}; }
/* A REAL CARD AND ITS LINE. The page shows none until one is dealt, and the
   picture for Play was the page's heading. One is dealt and turned, copied,
   and the run a person had is put back before a paint */
function ppDealt(){
 if(!document.getElementById('lggo')&&!document.querySelector('#games .gm-grid'))return null;
 var was=GAME, keep=Object.assign({},LG);
 var back=function(){ Object.assign(LG,keep); GAME=was; gmRender(); };
 GAME='lg';
 Object.assign(LG,{cards:lgPool().map(function(n){return {n:n,face:false,m:false,f:false};}),pole:'m',turned:0,open:0,done:false});
 if(LG.cards.length)LG.cards[0].face=true;
 gmRender();
 var face=document.querySelector('#games .gm-card.face'), line=document.querySelector('#games .gm-say .gm-track')||document.querySelector('#games .gm-say .gm-line');
 if(!face||!line){ back(); return null; }
 face.style.width='84px'; face.style.height='112px';
 line.style.width='142px'; line.style.margin='0';
 /* ink, so the card keeps its own tint: a tint read as dark was turned inside out */
 return {els:[face,line],ink:true,done:back}; }
function ppTaken(){ return !!document.querySelector('.qst-c .qst-k'); }

/* ---------- what the words name, as shapes of light ---------- */
/* a run of the Compass road's own turns: the first is the nine circles, the
   next two are the stations */
function ppRoad(a,b){
 var t=(typeof CBOARD!=='undefined')?CBOARD.turns():null; if(!t)return '';
 return t.slice(a,b).map(function(x){return '<path d="'+x.d+'" stroke-width="'+x.w.toFixed(1)+'"/>';}).join(''); }
/* a whole ring of the wheel, or its middle */
function ppBand(hits,kind){
 var r=cv.getBoundingClientRect(), k=r.width/CW, ky=r.height/CH, lo=1e9, hi=0, core=null;
 (hits||[]).forEach(function(h){ if(h.k!==kind)return; if(h.r1!==undefined){ lo=Math.min(lo,h.r0); hi=Math.max(hi,h.r1); } else core=h; });
 var cx=(r.left+CX*k).toFixed(1), cy=(r.top+CY*ky).toFixed(1);
 if(kind==='core')return core?'<circle cx="'+cx+'" cy="'+cy+'" r="'+(core.rad*k*1.1).toFixed(1)+'" stroke-width="5"/>':'';
 return hi?'<circle cx="'+cx+'" cy="'+cy+'" r="'+((lo+hi)/2*k).toFixed(1)+'" stroke-width="'+((hi-lo)*k).toFixed(1)+'"/>':''; }
/* one after the other, three seconds each, then a rest. Held still, all of it
   shows at once and quietly */
function ppLight(h,n){
 var still=typeof rbStill==='function'&&rbStill(), slot=3000, T=slot*(n+1);
 var els=h.querySelectorAll('.pp-lit g, .pp-steps li strong');
 Array.prototype.forEach.call(els,function(e){
  var i=+e.getAttribute('data-l'), word=e.nodeName==='STRONG', off=word?{color:'#1B1714'}:{opacity:0}, on=word?{color:PP_HUE[i]}:{opacity:1}, end=word?{color:PP_HUE[i]}:{opacity:.6};
  if(still||!e.animate){ if(!word)e.style.opacity=.55; return; }
  e.animate([off,on,end],{duration:slot,delay:i*800,fill:'both',easing:'ease-in-out'}); }); }
/* the picture does the thing the page is for, once: each band arrives in turn.
   Held still, it is simply there */
function ppPlay(h){
 if(typeof rbStill==='function'&&rbStill())return;
 Array.prototype.forEach.call(h.querySelectorAll('.pp-board [data-band]'),function(e){
  if(e.animate)e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:+e.getAttribute('data-band')*800,fill:'backwards',easing:'cubic-bezier(.3,0,.2,1)'}); }); }
/* the Journal: a line is written, then the belief in it shows */
function ppActJournal(h){
 if(typeof rbStill==='function'&&rbStill())return;
 var row=h.querySelector('[data-band="0"]'); if(!row)return;
 var tw=document.createTreeWalker(row,NodeFilter.SHOW_TEXT), n; while((n=tw.nextNode())&&!n.nodeValue.trim()){}
 if(!n)return;
 var say='My boss shouted and I froze.', end=n.nodeValue, i=0;
 PP.act=setInterval(function(){ i++; n.nodeValue=say.slice(0,i)||' '; if(i>=say.length){ clearInterval(PP.act); PP.later=setTimeout(function(){ n.nodeValue=end; },2600); } },45); }

/* THE BODY IS DRAWN FOR THE CARD, on the paper, from the page's own old
   silhouettes, front and back, and its own places. It plays the page's chain
   once: a line of a day drops in, places light, one is pressed and empties,
   and light runs up the middle. A copy of the page put a dark figure on a near
   black card and the man was gone behind his own dots */
function ppBodyArt(box,maxW,maxH){
 if(typeof BMG==='undefined'||!BMG||!BMG.body)return null;
 var fw=20*BMU, fh=BMROWS*BMU, top=44, foot=56;
 var chip=112, k=Math.min((maxH-top-foot-8)/fh,(maxW-24-chip)/(2*fw+2)), W=Math.round(Math.min(maxW,Math.max(276,(2*fw+2)*k+24+chip))), H=Math.round(fh*k+top+foot+8);
 var dpr=Math.min(2,window.devicePixelRatio||1), c=document.createElement('canvas'); c.width=W*dpr; c.height=H*dpr; c.style.cssText='display:block;width:'+W+'px;height:'+H+'px';
 box.style.cssText='width:'+W+'px;height:'+H+'px;border-radius:16px;background:#FBFDFE;box-shadow:inset 0 0 0 1px #B0C8D6';
 box.appendChild(c);
 var x=c.getContext('2d'), cx=(W-chip)/2+4, mid=[cx+(fw/2+1)*k, cx-(fw/2+1)*k];
 var X=function(v,u){return mid[v]+(u-50)*k;}, Y=function(u){return top+(u-BMYA)*k;};
 var dots=[]; [0,1].forEach(function(v){ BMG.places.forEach(function(p){ if(!bmSolidOn(p,v))return; var q=bmAt(p,v);
  dots.push({v:v,x:X(v,q[0]),y:Y(q[1]),uy:q[1],ux:q[0]}); }); });
 var near=function(v,ux,uy){ return dots.filter(function(d){return d.v===v;}).sort(function(a,b){return Math.hypot(a.ux-ux,a.uy-uy)-Math.hypot(b.ux-ux,b.uy-uy);})[0]; };
 /* the places the line touched: the chest and the belly, where a story lands */
 var hot=[near(0,47,27),near(0,57,30),near(0,50,38)], pick=hot[1];
 var spine=PMBANDS.map(function(b){return b.yp;}).sort(function(a,b){return a-b;}).map(function(u){return {x:X(0,50),y:Y(u)};});
 var line='Work ran over and I snapped.', btn='Let this go';
 var ease=function(t,a,b){ var v=Math.max(0,Math.min(1,(t-a)/(b-a))); return v*v*(3-2*v); };
 var pill=function(cx,cy,w,h,fill,edge){ x.beginPath(); if(x.roundRect)x.roundRect(cx-w/2,cy-h/2,w,h,h/2); else x.rect(cx-w/2,cy-h/2,w,h); x.fillStyle=fill; x.fill(); if(edge){ x.lineWidth=1.5; x.strokeStyle=edge; x.stroke(); } };
 var pw=Math.min(W-12,264), bw=Math.min(W-16,220), pillY=26, btnY=H-30;
 var draw=function(t){
  x.setTransform(dpr,0,0,dpr,0,0); x.clearRect(0,0,W,H);
  [0,1].forEach(function(v){ x.save(); x.translate(mid[v]-(50+bmVX(v))*k,top-BMYA*k); x.scale(k,k); x.fillStyle='#B7CBD7'; x.fill(BMG.body[v]); x.restore(); });
  dots.forEach(function(d){ x.globalAlpha=.55; x.fillStyle='#1F6687'; x.beginPath(); x.arc(d.x,d.y,2,0,7); x.fill(); });
  var drop=ease(t,.2,.9); x.globalAlpha=drop; pill(W/2,pillY-14*(1-drop),pw,30,'#FFFFFF','#B0C8D6');
  x.fillStyle='#1B1714'; x.font='14px Inter, system-ui, sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(line,W/2,pillY-14*(1-drop),pw-16);
  var run=ease(t,4.3,5.6);
  hot.forEach(function(d,i){ var on=ease(t,1+i*.25,1.6+i*.25), out=d===pick?ease(t,3.3,4.2):0; if(!on)return;
   var r=16*(.6+.4*on), g=x.createRadialGradient(d.x,d.y,0,d.x,d.y,r); g.addColorStop(0,'rgba(176,58,52,.9)'); g.addColorStop(1,'rgba(176,58,52,0)');
   x.globalAlpha=on*(1-out); x.fillStyle=g; x.beginPath(); x.arc(d.x,d.y,r,0,7); x.fill();
   x.globalAlpha=on; x.fillStyle=out>.5?'#2F6E92':'#B03A34'; x.beginPath(); x.arc(d.x,d.y,4.5,0,7); x.fill(); });
  var press=ease(t,2.5,2.9)*(1-ease(t,3.3,3.7)); if(press){ x.globalAlpha=press; x.lineWidth=2.5; x.strokeStyle='#1B1714'; x.beginPath(); x.arc(pick.x,pick.y,9+7*(1-press),0,7); x.stroke(); }
  if(run){ var y0=spine[spine.length-1].y, y1=spine[0].y, y=y0+(y1-y0)*run;
   x.globalAlpha=.9; x.strokeStyle='#2F6E92'; x.lineWidth=2; x.beginPath(); x.moveTo(mid[0],y0); x.lineTo(mid[0],y); x.stroke();
   spine.forEach(function(q){ if(q.y<y)return; x.fillStyle='#FBFDFE'; x.beginPath(); x.arc(q.x,q.y,3.5,0,7); x.fill(); x.stroke(); }); }
  /* the pressed dot answers beside the figures: the feeling, then its opposite.
     Off the body, so the line to its words crosses no figure */
  var say=ease(t,2.8,3.4); if(say){ x.globalAlpha=say; x.font='600 13px Inter, system-ui, sans-serif';
   pill(W-chip+32,pick.y-15,64,26,'#FFFFFF','#B03A34'); x.fillStyle='#B03A34'; x.fillText('Anger',W-chip+32,pick.y-15);
   x.globalAlpha=ease(t,3.3,4); pill(W-chip+32,pick.y+15,64,26,'#FFFFFF','#2F6E92'); x.fillStyle='#2F6E92'; x.fillText('Calm',W-chip+32,pick.y+15); }
  x.globalAlpha=1; var lit=t>2.9&&t<4.3; pill(W/2,btnY,bw,36,lit?'#1F6687':'#2F6E92');
  x.fillStyle='#F4F8FA'; x.font='600 14px Inter, system-ui, sans-serif'; x.fillText(btn,W/2,btnY,bw-16);
  return t<5.6; };
 var still=typeof rbStill==='function'&&rbStill();
 draw(still?9:0); if(!still)PP.film=draw;
 var m=function(px,py){return {x:px,y:py,d:30};};
 return {pairs:[],pts:[m(W/2+pw/2,pillY),m(W-18,pick.y),m(W/2+bw/2,btnY)],example:true}; }
/* a light climbs the road once and stays at the top */
function ppClimb(box){
 var svg=box.querySelector('.pp-lit'), t=typeof CBOARD!=='undefined'?CBOARD.turns():null; if(!svg||!t||t.length<3)return;
 var d=t.slice(1,3).map(function(x){return x.d;}).join(' '), still=typeof rbStill==='function'&&rbStill(), NS='http://www.w3.org/2000/svg';
 var p=document.createElementNS(NS,'path'); p.setAttribute('d',d); svg.appendChild(p);
 var L=p.getTotalLength?p.getTotalLength():0, end=L?p.getPointAtLength(L):null; p.remove(); if(!end)return;
 var c=document.createElementNS(NS,'circle'), m=null; c.setAttribute('r','10'); c.setAttribute('class','pp-climb');
 if(still){ c.setAttribute('cx',end.x); c.setAttribute('cy',end.y); }
 else{ m=document.createElementNS(NS,'animateMotion');
  [['dur','4s'],['fill','freeze'],['path',d],['calcMode','spline'],['keyTimes','0;1'],['keyPoints','0;1'],['keySplines','.4 0 .2 1'],['begin','indefinite']].forEach(function(a){m.setAttribute(a[0],a[1]);});
  c.appendChild(m); }
 svg.appendChild(c); if(m&&m.beginElement)m.beginElement(); }

/* ---------- THE EXAMPLE, WITHOUT LOADING HER OR HIM ---------- */
/* A new record's wheel is rings and nothing on them, which explains nothing. So
   it is drawn once from a worked example and copied off, and the person's own
   field is put back before the browser paints anything. The swap is pracRead's
   (ui/practitioner.js), never loadP: CURP is not moved, the picker is not
   moved and nothing is saved. */
var PP_EX=3;
/* A page that is drawn from the record needs the example's record open while it
   paints, not only its numbers: the loadP steps that build it, and none that
   choose it. show-only, so every writer refuses it, and CURP and the picker are
   put back before the browser paints anything */
function ppPaint(){
 render();
 /* render leaves the Ritual page to setTab, so it is asked by name */
 if(S.tab===TAB.RITUAL&&typeof ritRender==='function')ritRender(); }
function ppExRec(p){
 if(!PROF_BY[p.nm])PROF_BY[p.nm]=exampleRecord(p);
 var rec=PROF_BY[p.nm];
 rec.plan={tier:'four',status:'active',granted:0,carried:0,base:null,since:null,until:null};
 showMark(rec);
 if(typeof exdepthFill==='function'&&!exdepthHas(rec))try{exdepthFill(rec,p,Date.now());}catch(e){}
 if(typeof ritexBuild==='function'&&!ritexHas(rec))try{var X=ritexBuild(p,Date.now());
  if(X){rec.rituals=X.rituals; RIT_EX[rec.id]=X.plans;}}catch(e){}
 return rec; }
function ppAsExample(fn){
 var p=PEOPLE[PP_EX];
 var was={dom:S.dom,a1:S.a1,a2:S.a2,doms:S.doms,arcs:S.arcs,roots:S.roots,rec:S.rec,addr:S.addr,pin:S.pin},
  ch={},rep={},law={},un={},seed={},lr=LAW_REC;
 CHARGES.forEach(function(c){ch[c]=S.charge[c];rep[c]=S.replace[c];});
 SINAMES.forEach(function(l){law[l]=S.law[l];un[l]=LAW_UNSET[l];seed[l]=LAW_SEED[l];});
 try{
  S.addr={}; S.pin=null; S.dom=p.dom;S.a1=p.a1;S.a2=p.a2;
  S.doms=p.doms?p.doms.slice():[p.dom]; S.arcs=p.arcs?p.arcs.slice():[p.a1,p.a2]; S.roots=p.roots?p.roots.slice():[];
  buildSoul();
  CHARGES.forEach(function(c){S.charge[c]=(p.c&&p.c[c]!==undefined)?p.c[c]:0; S.replace[c]=(p.rep&&p.rep[c])||0;});
  var LS=lawsFor(p);
  SINAMES.forEach(function(l){S.law[l]=(LS[l]!==undefined)?LS[l]:(LS._!==undefined?LS._:LAW_DEFAULT); LAW_UNSET[l]=false; LAW_SEED[l]=S.law[l];});
  return fn(computeSeen());
 }finally{
  Object.keys(was).forEach(function(k){S[k]=was[k];});
  CHARGES.forEach(function(c){S.charge[c]=ch[c];S.replace[c]=rep[c];});
  SINAMES.forEach(function(l){S.law[l]=law[l];LAW_UNSET[l]=un[l];LAW_SEED[l]=seed[l];});
  LAW_REC=lr; buildSoul(); compute(); }}
/* A board with nothing on it is drawn from the example, copied off, and put
   back, all before the browser paints. grab takes the copy while the example
   is on the board. Each kind draws through that page's own renderer */
function ppExample(kind,grab){
 if(kind==='wheel'){
  if(typeof fviewOn==='function'&&fviewOn())return grab(HIT);
  var disp=W.map(function(n){return n.disp;});
  try{ return ppAsExample(function(r){ W.forEach(function(n){n.disp=n.sq;}); DRAW_SIG=null; draw(r); return grab(HIT.slice()); }); }
  finally{ W.forEach(function(n,i){n.disp=disp[i];}); DRAW_SIG=null; draw(computeSeen()); }}
 if(kind==='page'){
  /* the Journal's paint seeds release picks, and the next paint of the person's
     own page wrote the example's picks under their id. What those painters
     hold is put back with the record */
  var mine=CURP, who=S.who, held=[];
  [typeof STV!=='undefined'&&STV, typeof RIT9!=='undefined'&&RIT9, typeof IMP_PICK!=='undefined'&&IMP_PICK].forEach(function(o){ if(o)held.push([o,Object.assign({},o)]); });
  var pick=typeof IMP_PICK!=='undefined'?[IMP_PICK,IMP_PICK_FOR,IMP_PICK_RAN]:null;
  /* the Journal draws no line to write on for an example, and the card's first
     mark is that line: the person's own page has it, so the picture does too */
  /* held still while it is up: a box copied in the first frame of its arrival
    showed up shifted out of its own band */
  var cl=document.body.classList, moved=!cl.contains('rm'); cl.add('rm');
  var line=document.getElementById('j3line'), bar=line&&line.closest('.j3-in'), was=bar&&bar.cloneNode(true), lent=null;
  /* the treemap morphs from its last layout to the next, so the example's
     boxes were copied half way from the empty ones, and the person's own page
     then morphed back with a fading outline for every box that shrank */
  var forget=function(){ if(typeof ANA_TM_PREV==='object')Object.keys(ANA_TM_PREV).forEach(function(k){delete ANA_TM_PREV[k];}); };
  forget();
  try{ return ppAsExample(function(){
    try{ CURP=ppExRec(PEOPLE[PP_EX]); S.who=PP_EX; ppPaint();
     var t=document.getElementById('mjtype'); if(was&&t&&!t.querySelector('.j3-in'))t.appendChild(lent=was);
     return grab([]); }
    finally{ if(lent)lent.remove(); CURP=mine; S.who=who; }}); }
  finally{
   held.forEach(function(h){ Object.keys(h[0]).forEach(function(k){ if(!(k in h[1]))delete h[0][k]; }); Object.assign(h[0],h[1]); });
   if(pick){ IMP_PICK=pick[0]; IMP_PICK_FOR=pick[1]; IMP_PICK_RAN=pick[2]; }
   forget(); ppPaint(); if(moved)cl.remove('rm'); }}
 var cb=document.querySelector('.cb-cv'), host=cb&&cb.parentNode; if(!host)return grab([]);
 /* the board is held still for both draws, so nothing opens, walks or clears
    because an example passed through it */
 var rm=document.body.classList, had=rm.contains('rm'), cs=CONE.cs, circ=CONE.circle;
 var sync=function(){ CBOARD.sync(host,host.clientWidth,host.clientHeight,innerWidth<900); };
 rm.add('rm');
 /* the example's marker says You: a score on an inert copy could not be asked what it means */
 CB_YOU_PLAIN=true;
 try{ return ppAsExample(function(){ sync(); return grab([]); }); }
 finally{ CB_YOU_PLAIN=false; CONE.cs=cs; CONE.circle=circ; sync(); if(!had){ rm.remove('rm'); sync(); } }}

/* ---------- THE BOARD: the page's own, copied live ---------- */
/* A copy of what is on the screen, never a drawing of it. Elements are copied
   with the look they have computed and with no id, class, role or handler, so
   nothing in the app can find or press a copy and a screen reader never meets
   it. Canvases are copied as canvases and repainted from the live ones. */
var PP_CSS=('display position top left right bottom width height min-width min-height max-width max-height margin padding box-sizing'
 +' flex-direction flex-wrap flex-grow flex-shrink flex-basis grid-template-columns grid-template-rows grid-template-areas grid-column grid-row grid-auto-flow justify-items justify-self align-content gap align-items align-self justify-content order'
 +' overflow background-color background-image background-size background-position background-repeat border-top border-right border-bottom border-left border-radius box-shadow'
 +' color font-family font-size font-weight line-height letter-spacing text-align white-space opacity visibility transform transform-origin z-index'
 +' fill fill-opacity stroke stroke-width stroke-opacity stroke-dasharray stroke-linecap stroke-linejoin filter mix-blend-mode').split(' ');
var PP_SWAP={BUTTON:'div',A:'div',INPUT:'div',SELECT:'div',TEXTAREA:'div',LABEL:'div',SUMMARY:'div',DETAILS:'div',FORM:'div'};
var PP_SVGNS='http://www.w3.org/2000/svg';
function ppCopy(n,z,pairs){
 if(n.nodeType===3)return document.createTextNode(n.nodeValue);
 if(n.nodeType!==1||/^(SCRIPT|STYLE|AUDIO|VIDEO|IFRAME)$/i.test(n.nodeName))return null;
 var cs=getComputedStyle(n); if(cs.display==='none'||cs.opacity==='0')return null;
 var svg=n.namespaceURI===PP_SVGNS, e;
 if(n.nodeName==='CANVAS'){
  e=document.createElement('canvas');
  var k=Math.min(1,n.clientWidth*z*Math.min(2,window.devicePixelRatio||1)/(n.width||1));
  e.width=Math.max(1,Math.round(n.width*k)); e.height=Math.max(1,Math.round(n.height*k)); pairs.push([n,e]); }
 else if(svg){
  e=document.createElementNS(PP_SVGNS,n.nodeName);
  Array.prototype.forEach.call(n.attributes,function(a){
   if(!/^(id|class|style|role|tabindex|title|on|data-|aria-)/i.test(a.name))e.setAttributeNS(a.namespaceURI,a.name,a.value); }); }
 else{ e=document.createElement(PP_SWAP[n.nodeName]||n.nodeName.toLowerCase());
  if(n.nodeName==='IMG')e.src=n.src;
  /* an empty box reads as nothing without its own prompt */
  if(n.nodeName==='TEXTAREA'||n.nodeName==='INPUT')e.textContent=n.value||n.getAttribute('placeholder')||''; }
 var css='';
 for(var i=0;i<PP_CSS.length;i++){ var v=cs.getPropertyValue(PP_CSS[i]); if(v)css+=PP_CSS[i]+':'+v+';'; }
 /* a button centres its words up and down by itself, and the div that stands
    in for it does not: Level 1, Take it and the minutes sat on their top edge */
 if(/^(BUTTON|INPUT)$/.test(n.nodeName)&&/block/.test(cs.display))css+='align-content:center;';
 e.setAttribute('style',css+'transition:none;animation:none;pointer-events:none');
 if(n.nodeName!=='CANVAS'&&n.nodeName!=='TEXTAREA')/* a shut How keeps its words hidden only while it is a details, and the copy
    is a div: they spilled across Kept today */
 for(var c=n.firstChild;c;c=c.nextSibling){ if(n.nodeName==='DETAILS'&&!n.open&&c.nodeName!=='SUMMARY')continue; var k2=ppCopy(c,z,pairs); if(k2)e.appendChild(k2); }
 return e; }
/* what of the stage the board shows, in window pixels */
/* the stage, or the row it stands in for a board that needs the columns too */
function ppRoot(root){
 var st=document.getElementById('stage'); return st&&root==='app'?st.parentElement:st; }
function ppCrop(q,root){
 if(typeof q==='function'){ var f=q(); if(f)return f; q=''; }
 var st=ppRoot(root); if(!st)return null;
 var s=st.getBoundingClientRect(); if(!s.width||!s.height)return null;
 if(!q)return {x:s.left,y:s.top,w:s.width,h:s.height};
 var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 document.querySelectorAll(q).forEach(function(e){ var r=e.getBoundingClientRect(); if(!r.width)return;
  x0=Math.min(x0,r.left); y0=Math.min(y0,r.top); x1=Math.max(x1,r.right); y1=Math.max(y1,r.bottom); });
 if(x1<x0)return {x:s.left,y:s.top,w:s.width,h:s.height};
 var pad=16; x0=Math.max(s.left,x0-pad); y0=Math.max(s.top,y0-pad);
 return {x:x0,y:y0,w:Math.min(s.right,x1+pad)-x0,h:Math.min(s.bottom,y1+pad)-y0}; }
/* one window onto the copy: what of the root is in R, at z, with the light
   for the sentences named in only */
function ppSlice(host,w,st,R,z,hits,only,pairs){
 var s=st.getBoundingClientRect(), world=document.createElement('div');
 world.style.cssText='position:absolute;left:0;top:0;transform-origin:0 0;transform:scale('+z+') translate('+(s.left-R.x)+'px,'+(s.top-R.y)+'px)';
 /* the Field's board is the wheel's canvas alone, the controls laid over its
    corners are not part of it */
 var node=w.board.wheel?cv:st, at=node.getBoundingClientRect(), copy=ppCopy(node,z,pairs); if(!copy)return false;
 copy.style.position='absolute'; copy.style.left=(at.left-s.left)+'px'; copy.style.top=(at.top-s.top)+'px'; copy.style.margin='0';
 copy.style.width=at.width+'px'; copy.style.height=at.height+'px';
 /* the Field's canvas carries max-width:100% on a phone, and 100% of a holder
    with no width of its own is nothing: the phone card showed three rings on
    an empty square */
 copy.style.maxWidth='none'; copy.style.maxHeight='none';
 world.appendChild(copy);
 host.style.width=Math.round(R.w*z)+'px'; host.style.height=Math.round(R.h*z)+'px';
 host.appendChild(world);
 var lit=w.pts.map(function(x,i){ var d=x[1]&&only(i)?x[1](hits):''; return d?'<g data-l="'+i+'" style="color:'+PP_HUE[i]+'">'+d+'</g>':''; }).join('');
 host.insertAdjacentHTML('beforeend','<svg class="pp-lit" viewBox="'+[R.x,R.y,R.w,R.h].join(' ')+'" preserveAspectRatio="none" aria-hidden="true">'+lit+'</svg>');
 return true; }
/* the copy is put into box at the size it has room for */
function ppBoard(box,w,maxW,maxH){
 if(w.board.art)return w.board.art(box,maxW,maxH);
 var st=ppRoot(w.board.root); if(!st)return false;
 var ex=!!(w.board.example&&(w.board.when?w.board.when():computeSeen().unread));
 var grab=function(hits){
  var pairs=[], ground='', q=w.board.units?[]:w.pts.map(function(x){return x[0](hits);}), pts;
  for(var u=st;u&&!ground;u=u.parentElement){ var bc=getComputedStyle(u).backgroundColor; if(bc&&!/, 0\)$|transparent/.test(bc))ground=bc; }
  ground=ground||'#1b2126';
  var mark=function(p,R,z,top){
   if(!p||p.x<R.x||p.x>R.x+R.w||p.y<R.y||p.y>R.y+R.h)return null;
   var t=p.box;
   return {x:(p.x-R.x)*z,y:(p.y-R.y)*z+top,d:Math.max(36,2*(p.r||0)*z),wx:p.wx===undefined?undefined:(p.wx-R.x)*z,open:p.open,
     bx:t&&{l:(t.left-R.x)*z,r:(t.right-R.x)*z,t:(t.top-R.y)*z+top,b:(t.bottom-R.y)*z+top}}; };
  if(w.board.units){
   var got=ppUnits(box,w,maxW,pairs,ex); if(!got)return false; pts=got;
  }else{
   var R=ppCrop(w.board.crop,w.board.root); if(!R)return false;
   var k=Math.min(maxW/R.w,maxH/R.h,1);
   box.style.background=ground;
   if(!ppSlice(box,w,st,R,k,hits,function(){return true;},pairs))return false;
   /* art that is dark by design lets its edge go into the paper */
   if(w.board.soft){ box.style.webkitMaskImage=box.style.maskImage=w.board.soft; if(w.board.round)box.style.borderRadius='50%'; }
   /* a dark dial framed the way the Insight panel is, not a black square */
   if(w.board.dial){ box.style.borderRadius='44px'; box.style.boxShadow='0 0 0 5px #EAF0F4,0 0 0 6.5px #B0C8D6,0 8px 28px 6px #E2EBF0'; }
   if(w.board.climb)ppClimb(box);
   pts=q.map(function(p){return mark(p,R,k,0);}); }
  /* an example's copy is a still: its live canvases go back to the person's own */
  if(ex){ PP.pairs=pairs; ppBlit(); pairs=[]; }
  if(w.board.clear)ppClear(box,pts,ex);
  return {pairs:pairs,pts:pts,example:ex}; };
 return ex?ppExample(w.board.example,grab):grab(typeof HIT!=='undefined'?HIT:[]); }
/* ONE BAND PER THING NAMED, MADE OF WHOLE THINGS. A window cut out of the page
   sliced rows, dates and names at its edges and the picture read as broken. So
   only the thing itself is copied: nothing round it can be half in. Every band
   is one width, and the mark stands in a gutter of its own at the right, so it
   is never on a word and its line crosses nothing.
   A unit is {els:[...], col:true to stack them, narrow:px to lay a wide one
   out narrower for the copy, cap:px for an empty box that would be too long} */
function ppGround(e){
 for(;e;e=e.parentElement){ var c=getComputedStyle(e).backgroundColor, a=/rgba\([^)]*,\s*([\d.]+)\)$/.exec(c);
  if(c&&c!=='transparent'&&(!a||+a[1]>=.9))return c; }
 return '#1b2126'; }
function ppUnits(box,w,maxW,pairs,ex){
 var D=Math.round(Math.max(300,Math.min(maxW,440))), PAD=14, GUT=52, pts=[], n=0;
 box.style.width=D+'px';
 /* over the picture, where it covers nothing */
 w.pts.forEach(function(x,i){
  var u=x[0](); if(!u||!(u.film||u.els&&u.els.length)){ pts[i]=null; return; }
  if(u.film){ var f=ppFilm(box,u,i,D,PAD,GUT,n); if(f){ pts[i]=f; n++; }else pts[i]=null; return; }
  var was=u.els.map(function(e){return e.getAttribute('style');});
  if(u.narrow)u.els.forEach(function(e){ e.style.width=u.narrow+'px'; e.style.maxWidth=u.narrow+'px'; });
  /* the page's own rule under it reads as a stray line inside a band, and its
     keys keep a finger's height there, which left the band empty underneath */
  var low=[];
  if(u.bare)u.els.forEach(function(e){ e.style.border='0';
   [].forEach.call(e.querySelectorAll('*'),function(c){ low.push([c,c.getAttribute('style')]); c.style.minHeight='0'; }); });
  var rs=u.els.map(function(e){var r=e.getBoundingClientRect(); return {w:u.cap?Math.min(r.width,u.cap):r.width,h:r.height};});
  var gap=u.col?2:8, W=0, H=0;
  rs.forEach(function(r,j){ if(u.col){ W=Math.max(W,r.w); H+=r.h+(j?gap:0); }else{ H=Math.max(H,r.h); W+=r.w+(j?gap:0); } });
  var z=Math.min(1,(D-PAD-GUT)/W), bh=Math.round(Math.max(64,H*z+2*PAD)), top=(bh-H*z)/2;
  var host=document.createElement('div'), row=document.createElement('div');
  host.setAttribute('data-band',i);
  /* the page's own dark controls are turned to ink on the paper, hue kept.
     Art (badges, drawings) is never recoloured: only its words turn dark */
  var dark=!u.ink&&ppDark(ppGround(u.els[0]));
  host.style.cssText='position:relative;overflow:hidden;box-sizing:border-box;width:'+D+'px;height:'+bh+'px;border-radius:16px;margin-top:'+(n?8:0)+'px;background:'+(dark||u.ink?'#FBFDFE':ppGround(u.els[0]));
  host.style.boxShadow='inset 0 0 0 1px #B0C8D6';
  row.style.cssText='position:absolute;display:flex;flex-direction:'+(u.col?'column':'row')+';align-items:'+(u.col?'flex-start':'center')+';gap:'+gap+'px;left:'+PAD+'px;top:'+top+'px;width:'+W+'px;height:'+H+'px;transform-origin:0 0;transform:scale('+z+')';
  if(dark)row.style.filter='invert(.92) hue-rotate(180deg)';
  u.els.forEach(function(e,j){
   var c=ppCopy(e,z,pairs); if(!c)return;
   c.style.position='relative'; c.style.left=c.style.top=c.style.right=c.style.bottom='auto'; c.style.margin='0'; c.style.flex='none';
   c.style.width=rs[j].w+'px'; c.style.height=rs[j].h+'px'; c.style.minWidth='0'; c.style.maxWidth=c.style.maxHeight='none';
   row.appendChild(c); });
  u.els.forEach(function(e,j){ if(was[j]===null)e.removeAttribute('style'); else e.setAttribute('style',was[j]); });
  low.forEach(function(q){ if(q[1]===null)q[0].removeAttribute('style'); else q[0].setAttribute('style',q[1]); });
  if(u.ink)[].forEach.call(row.querySelectorAll('*'),function(c){ if(c.style&&c.nodeName!=='CANVAS')c.style.color='#1B1714'; });
  if(u.done)u.done();
  host.appendChild(row);
  host.insertAdjacentHTML('beforeend','<svg class="pp-lit" viewBox="0 0 '+D+' '+bh+'" preserveAspectRatio="none" aria-hidden="true"><g data-l="'+i+'" style="color:'+PP_HUE[i]+'"><rect x="'+(PAD-4)+'" y="'+(top-4).toFixed(1)+'" width="'+(W*z+8).toFixed(1)+'" height="'+(H*z+8).toFixed(1)+'" rx="14" stroke-width="3"/></g></svg>');
  box.appendChild(host); n++;
  pts[i]={x:D-GUT/2+4,y:host.offsetTop+bh/2,d:36}; });
 return n?pts:null; }
/* A BAND THAT MOVES. The Knowledge base names the thirteen drawn laws, and a
   still of one is not them: the same artist the law's own page uses plays all
   thirteen into this canvas, each handing over to the next, and rests on the
   first law's still under reduced motion */
function ppDark(c){ var m=/(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(c||'');
 if(!m)return false; if(c.charAt(0)==='#')return parseInt(c.slice(1,3),16)<110;
 return .2126*m[1]+.7152*m[2]+.0722*m[3]<110; }
function ppFilm(box,u,i,D,PAD,GUT,n){
 var W=D-PAD-GUT, H=Math.round(W*9/16), bh=H+2*PAD, host=document.createElement('div'), c=document.createElement('canvas');
 var k=Math.min(2,window.devicePixelRatio||1); c.width=Math.round(W*k); c.height=Math.round(H*k);
 var draw=u.film(c); if(!draw)return null;
 host.setAttribute('data-band',i);
 host.style.cssText='position:relative;overflow:hidden;width:'+D+'px;height:'+bh+'px;border-radius:16px;margin-top:'+(n?8:0)+'px';
 /* dark by design: its edge is let go into the paper, so it is not a black box */
 var soft='radial-gradient(ellipse closest-side,#000 74%,transparent 100%)';
 c.style.cssText='position:absolute;left:'+PAD+'px;top:'+PAD+'px;width:'+W+'px;height:'+H+'px;background:#0B0F12;-webkit-mask-image:'+soft+';mask-image:'+soft;
 host.appendChild(c);
 host.insertAdjacentHTML('beforeend','<svg class="pp-lit" viewBox="0 0 '+D+' '+bh+'" preserveAspectRatio="none" aria-hidden="true"><g data-l="'+i+'" style="color:'+PP_HUE[i]+'"><rect x="'+(PAD-4)+'" y="'+(PAD-4)+'" width="'+(W+8)+'" height="'+(H+8)+'" rx="14" stroke-width="3"/></g></svg>');
 box.appendChild(host);
 PP.film=draw; draw(-1);
 return {x:D-GUT/2+4,y:host.offsetTop+bh/2,d:36}; }
/* a law's practice stands only on a law's own page, and the card usually opens
   over the formula: one law is opened, copied and put back before a paint */
function ppPractice(){
 var at=function(){var a=document.querySelectorAll('#kbxc .kbx-pr'); return a.length?a[a.length-1]:null;};
 var more={narrow:360}, e=at();
 if(!e){ var was=[KBX.sel,KBX.open]; if(!kbxPick('E03'))return null; e=at();
  more.done=function(){ KBX.sel=was[0]; KBX.open=was[1]; kbxPaint(); }; }
 if(!e){ if(more.done)more.done(); return null; }
 return Object.assign({els:[e]},more); }
/* the picture takes the room it is given: a small one grows, a tall one
   shrinks, and the marks go with it. Nothing on a computer scrolls for it */
function ppFit(box,pts,aw,ah){
 var bw=box.offsetWidth, bh=box.offsetHeight; if(!bw||!bh)return;
 var k=Math.min(aw/bw,ah/bh,1.5), hold=document.createElement('div');
 hold.className='pp-hold'; hold.style.cssText='position:relative;flex:none;width:'+(bw*k)+'px;height:'+(bh*k)+'px';
 box.parentNode.insertBefore(hold,box); hold.appendChild(box);
 box.style.transformOrigin='0 0'; box.style.transform='scale('+k+')';
 pts.forEach(function(p){ if(!p)return; p.x*=k; p.y*=k; if(p.wx!==undefined)p.wx*=k; p.d=Math.max(36,p.d*k); }); }
/* the things a band can be made of */
function ppOne(q,more){
 var e=document.querySelector(q); if(!e||!e.getBoundingClientRect().width)return null;
 return Object.assign({els:[e]},more||{}); }
function ppSome(q,n,more){
 var es=[].filter.call(document.querySelectorAll(q),function(e){return e.getBoundingClientRect().width;}).slice(0,n);
 return es.length?Object.assign({els:es},more||{}):null; }
function ppRowOf(q,more){
 var e=document.querySelector(q); if(!e||!e.getBoundingClientRect().width)return null;
 return Object.assign({els:[e.parentElement]},more||{}); }
/* the Journal's example beliefs: the gentlest of what the words held, never one
   that reads as a charge against the person looking */
function ppGentle(){
 var all=[].filter.call(document.querySelectorAll('#imp .ip'),function(e){return e.getBoundingClientRect().width;});
 var soft=all.filter(function(e){return /afraid|scared|hurt|alone|reject|enough|unsure|sad|tired|separate/i.test(e.textContent);});
 var pick=(soft.length?soft:all).slice(0,1);
 return pick.length?{els:pick}:ppOne('#imp'); }
/* a mark stands beside its control and never on a word. The words are read off
   the copy itself, and each mark takes the nearest free place to where it was
   put, off its control where there is room */
function ppWords(box){
 var bb=box.getBoundingClientRect(), k=box.offsetWidth?bb.width/box.offsetWidth:1, out=[], g=document.createRange();
 var tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT), n;
 while((n=tw.nextNode())){ if(!n.nodeValue.trim())continue; g.selectNodeContents(n);
  /* only what shows: a line of the page cut off outside its band blocked every
     free place in it, and the mark stayed on SeaQ */
  var host=n.parentElement; while(host.parentElement&&host.parentElement!==box)host=host.parentElement;
  var h=host.style.overflow==='hidden'?host.getBoundingClientRect():bb;
  [].forEach.call(g.getClientRects(),function(r){
   var l=Math.max(r.left,h.left,bb.left), rt=Math.min(r.right,h.right,bb.right), t=Math.max(r.top,h.top,bb.top), b=Math.min(r.bottom,h.bottom,bb.bottom);
   if(rt-l>1&&b-t>1)out.push({l:(l-bb.left)/k,r:(rt-bb.left)/k,t:(t-bb.top)/k,b:(b-bb.top)/k}); }); }
 return out; }
function ppClear(box,pts,ex){
 var words=ppWords(box), W=box.offsetWidth||parseFloat(box.style.width)||0, H=box.offsetHeight, done=[];
 if(ex)words.push({l:0,r:92,t:0,b:36});
 var hits=function(x,y,rad,t){ var dx=Math.max(t.l-x,0,x-t.r), dy=Math.max(t.t-y,0,y-t.b); return dx*dx+dy*dy<rad*rad; };
 pts.forEach(function(p){
  if(!p)return;
  var h=p.d/2, best=null, cost=1e9;
  for(var r=0;r<=150&&cost>r;r+=4)for(var a=0;a<(r?24:1);a++){
   var x=p.x+r*Math.cos(a*Math.PI/12), y=p.y+r*Math.sin(a*Math.PI/12);
   if(x<h||x>W-h||y<h||y>H-h)continue;
   /* the circle, and the letter on its shoulder */
   if(words.some(function(t){return hits(x,y,h-3,t)||hits(x+h*.7,y-h*.7,9,t);}))continue;
   if(done.some(function(o){return Math.hypot(o.x-x,o.y-y)<(o.d+p.d)/2+2;}))continue;
   var c=r+(p.bx&&hits(x,y,h-6,p.bx)?60:0);
   if(c<cost){ cost=c; best={x:x,y:y}; } }
  if(best){ p.x=best.x; p.y=best.y; }
  done.push(p); }); }
function ppBlit(){
 PP.pairs.forEach(function(q){
  if(!q[0].width||!q[0].height)return;
  var g=q[1].getContext('2d'); g.clearRect(0,0,q[1].width,q[1].height); g.drawImage(q[0],0,0,q[1].width,q[1].height); }); }
/* thirty a second while the card is up, and nothing once it is down. Held
   still, it is painted when it opens and once more after the page has settled */
function ppRun(){
 ppBlit();
 if(!PP.pairs.length&&!PP.film)return;
 if(typeof rbStill==='function'&&rbStill()){ PP.later=setTimeout(function(){ if(PP.open)ppBlit(); },1800); return; }
 var odd=0, t0=performance.now();
 (function tick(){ PP.raf=requestAnimationFrame(tick); if((odd^=1)){ ppBlit(); if(PP.film&&PP.film((performance.now()-t0)/1000)===false){ PP.film=null; if(!PP.pairs.length){ cancelAnimationFrame(PP.raf); PP.raf=0; } } } })(); }
/* a letter on the thing, and a line of light from it to its words */
/* a name or a sentence that depends on what the page holds */
function ppStr(v){ return typeof v==='function'?v():v; }
var PP_HUE=['#B03A34','#1F6687','#6A45A8'], PP_TAG=36;
/* letters and not numbers: the Compass's own circles are numbered 1 to 9 */
var PP_LETTER=['A','B','C'];
function ppWire(h,pts){
 var main=h.querySelector('.pp-main'), box=h.querySelector('.pp-board'), m=main.getBoundingClientRect(), b=box.getBoundingClientRect();
 var lis=h.querySelectorAll('.pp-steps li b'), beside=getComputedStyle(main).flexDirection==='row', lines='';
 /* NO LINE CROSSES A FIGURE OR A BOARD: lines are drawn only when every mark of
    the page stands at the side nearest the words. Else the letters tie them */
 var z=box.offsetWidth?b.width/box.offsetWidth:1;
 /* q is already at the size on screen: scaled a second time, a picture that
  had to shrink (Analytics) lost all three of its lines */
 if(!pts.every(function(q){return !q||q.x+q.d/2>=b.width-64*z;}))beside=false;
 pts.forEach(function(q,i){
  if(!q)return;
  var mark=document.createElement('span'); mark.className='pp-mark'+(q.open?' pp-open':''); mark.setAttribute('aria-hidden','true');
  mark.style.cssText='left:'+(b.left-m.left+q.x)+'px;top:'+(b.top-m.top+q.y)+'px;width:'+q.d+'px;height:'+q.d+'px;margin:'+(-q.d/2)+'px 0 0 '+(-q.d/2)+'px;--c:'+PP_HUE[i];
  mark.innerHTML='<i>'+PP_LETTER[i]+'</i>'; main.appendChild(mark);
  if(!beside)return;
  var t=lis[i].getBoundingClientRect(), x0=b.left-m.left+(q.wx===undefined?q.x+q.d/2:q.wx), y0=b.top-m.top+q.y, x1=t.left-m.left-4, y1=t.top-m.top+t.height/2, mx=(x0+x1)/2;
  var d='M'+x0+' '+y0+'C'+mx+' '+y0+' '+mx+' '+y1+' '+x1+' '+y1;
  lines+='<path d="'+d+'" stroke="'+PP_HUE[i]+'"/><path class="pp-spark" pathLength="100" d="'+d+'" style="animation-delay:'+(i*.9)+'s"/>'; });
 if(lines)main.insertAdjacentHTML('beforeend','<svg class="pp-wires" aria-hidden="true" width="'+m.width+'" height="'+m.height+'">'+lines+'</svg>'); }
function ppCss(){
 if(document.getElementById('pp-css'))return;
 var st=document.createElement('style'); st.id='pp-css';
 st.textContent=[
  '.pp{position:fixed;inset:0;z-index:88;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;',
  ' background:rgba(6,8,11,.42);opacity:0;transition:opacity var(--t-element,.2s) var(--ease-out,ease)}',
  '.pp.in{opacity:1}',
  '.pp-card{position:relative;box-sizing:border-box;width:100%;max-width:760px;max-height:100%;overflow:auto;padding:24px;border-radius:22px;',
  ' display:flex;flex-direction:column;gap:16px;background:var(--panel);color:var(--ink);',
  ' border:1px solid var(--edge-2);box-shadow:0 18px 48px rgba(0,0,0,.45);font-family:var(--sans)}',
  '.pp-hd{display:flex;align-items:center;gap:16px;padding-right:40px}',
  '.pp-ring{box-sizing:border-box;flex:0 0 64px;width:64px;height:64px;border-radius:50%;border:1.5px solid var(--accent);color:var(--accent);',
  ' display:flex;align-items:center;justify-content:center}',
  '.pp-ring svg{width:32px;height:32px}',
  '.pp-card h2{margin:0 0 4px;outline:none;font:600 18px/1.3 var(--sans);color:var(--ink)}',
  '.pp-why{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}',
  '.pp-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}',
  '.pp-steps li{display:flex;flex-direction:column;gap:8px}',
  '.pp-pic{display:block;width:100%;height:auto;max-height:200px;background:var(--bg);border:1px solid var(--edge-2);border-radius:10px}',
  '.pp-fr{fill:var(--panel);stroke:var(--mid);stroke-opacity:.45;stroke-width:1;vector-effect:non-scaling-stroke}',
  '.pp-hl{fill:var(--accent);fill-opacity:.22;stroke:var(--accent);stroke-width:2;vector-effect:non-scaling-stroke}',
  '.pp-dot{fill:var(--accent)}',
  '.pp-n{fill:var(--on-accent);font-family:var(--sans);font-weight:700;text-anchor:middle}',
  '.pp-say{display:flex;gap:8px;font-size:15px;line-height:1.45;color:var(--mid)}',
  '.pp-say b{flex:0 0 auto;color:var(--accent)}',
  '.pp-ft{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px}',
  '.pp-b{min-height:44px;margin:0;padding:0 20px;border-radius:999px;font:600 15px/1 var(--sans);cursor:pointer}',
  '.pp-ok{min-width:160px;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent)}',
  '.pp-show,.pp-off{border:0;background:transparent;color:var(--accent)}',
  '.pp-off{margin-right:auto;border:1px solid var(--edge-2);color:var(--mid)}',
  '@media (max-width:719px){.pp-steps{grid-template-columns:1fr}.pp-steps li{flex-direction:row;align-items:center}',
  ' .pp-pic{width:auto;height:96px;flex:0 0 auto}.pp-ft>.pp-b{flex:1 1 100%}.pp-ok{order:-1}}',
  '.pp-x{position:absolute;top:8px;right:8px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;',
  ' color:var(--mid);display:flex;align-items:center;justify-content:center;cursor:pointer}',
  '.pp-x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}',
  '.pp-x:hover{color:var(--ink)}',
  '.pp button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}',
  '@media (prefers-reduced-motion:reduce){.pp{transition:none}}',
  'body.rm .pp,body.quiet .pp{transition:none}',
  /* the Insight panel's own paper, edge and ink */
  '.pp-card.pp-wide{--ink:#1B1714;--mid:#57504A;max-width:none;max-height:100%;color:#1B1714;border:1.5px solid #B0C8D6;border-radius:24px;padding:24px;gap:10px;',
  ' background:linear-gradient(180deg,#EEF1F2 0%,#EEF1F2 52%,#DDE6EA 100%);box-shadow:0 0 0 4px #EAF0F4,0 18px 48px rgba(27,23,20,.28)}',
  '.pp-wide h2{font-size:28px;line-height:34px;color:#2F6E92;margin:0 0 4px}',
  '.pp-wide .pp-why{color:#1B1714;font-size:18px;line-height:1.35;font-weight:600;text-wrap:pretty}',
  '.pp-kick{margin:0 0 2px;font-size:16px;font-weight:600;color:#2F6E92}',
  '.pp-look{margin:6px 0 0;font-size:16px;line-height:1.4;color:#1B1714}',
  '.pp-wide .pp-hd{padding-right:44px}',
  '.pp-wide .pp-x{color:#57504A}.pp-wide .pp-x:hover{color:#1B1714}',
  '.pp-wide button:focus-visible{outline-color:#1B1714}',
  '.pp-wide .pp-b{min-height:44px;font-size:16px;padding:0 18px}',
  '.pp-wide .pp-ok{min-width:140px;border:1px solid #2F6E92;background:#2F6E92;color:#F4F8FA}',
  '.pp-wide .pp-show{color:#2F6E92}.pp-wide .pp-off{border-color:#B0C8D6;color:#57504A}',
  '.pp-foot,.pp-bank{margin:0;font-size:14px;line-height:1.35;color:#57504A;text-align:center}',
  '.pp-main{position:relative;display:flex;flex-direction:row;align-items:stretch;gap:28px;flex:1 1 auto;min-height:0;margin:14px 0}',
  '.pp-stage{position:relative;flex:1 1 0;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center}',
  '.pp-board{position:relative;flex:0 0 auto;overflow:hidden;border-radius:16px}',
  '.pp-ex{position:absolute;left:0;top:-36px;padding:2px 10px;border-radius:999px;border:1px solid #B0C8D6;background:#FBFDFE;color:#57504A;font-size:13px}',
  '.pp-wide .pp-steps{display:flex;flex-direction:column;justify-content:center;gap:18px;width:46%;flex:0 0 46%;min-height:0}',
  '.pp-wide .pp-steps li{display:grid;grid-template-columns:26px 1fr;gap:2px 10px;align-items:start}',
  '.pp-steps li b{grid-row:span 2;width:26px;height:26px;border-radius:50%;background:var(--c);color:#fff;font:700 14px/26px var(--sans);text-align:center}',
  '.pp-steps li strong{font:600 16px/1.4 var(--sans);color:#1B1714}',
  '.pp-steps li span{font-size:16px;line-height:1.35;color:#57504A}',
  '.pp-mark{position:absolute;border-radius:50%;box-sizing:border-box;border:2px solid var(--c);',
  ' box-shadow:0 0 10px var(--c),inset 0 0 6px var(--c);pointer-events:none;animation:pp-beat 1.6s ease-in-out 3}',
  '.pp-mark.pp-open{box-shadow:0 0 14px var(--c);animation:none}',
  '.pp-mark i{position:absolute;right:-12px;top:-12px;width:22px;height:22px;border-radius:50%;background:var(--c);color:#fff;font:700 13px/22px var(--sans);font-style:normal;text-align:center}',
  '.pp-lit{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none}',
  '.pp-lit g{opacity:0;fill:none;stroke:currentColor;stroke-opacity:.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px currentColor)}',
  '.pp-lit .pp-fill{fill:currentColor;fill-opacity:.55;stroke:none}',
  '.pp-wires{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}',
  '.pp-wires path{fill:none;stroke-width:2;stroke-linecap:round}',
  '.pp-wires .pp-spark{stroke-width:5;stroke-dasharray:6 194;stroke-dashoffset:6;animation:pp-run 1.8s ease-in-out 2 forwards}',
  '@keyframes pp-run{to{stroke-dashoffset:-94}}',
  '@keyframes pp-beat{50%{box-shadow:0 0 22px var(--c),inset 0 0 12px var(--c)}}',
  '.pp-climb{fill:#FBFDFE;stroke:#2F6E92;stroke-width:5}',
  '@media (max-width:719px){.pp-card.pp-wide{width:100%;gap:12px;padding:24px 16px}.pp-wide h2{font-size:24px}',
  ' .pp-main{flex-direction:column;gap:16px;flex:0 0 auto;margin:6px 0}.pp-stage{flex:0 0 auto}.pp-wide .pp-steps{width:auto;flex:0 0 auto;gap:14px}}',
  '@media (prefers-reduced-motion:reduce){.pp-mark,.pp-spark{animation:none!important}.pp-spark{display:none}}',
  'body.rm .pp-mark,body.quiet .pp-mark{animation:none}body.rm .pp-spark,body.quiet .pp-spark{display:none}'].join('\n');
 document.head.appendChild(st);}
/* open the card for the page on show. asked is the top bar circle's press,
   which is not held to the once or to the list above */
function pagePopOpen(asked){
 var k=pagePopKey(); if(!k||PP.open)return PP.open;
 ppCss();
 var w=PP_PAGES[ppPage(k)], W=ppSay(ppPage(k)), h=document.createElement('div');
 var more=typeof GUIDE!=='undefined'&&!!GUIDE[k]&&gdRows(k).length>0;
 h.id='pgpop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','pp-h');
 /* SQUARE ON A COMPUTER, 15 in a hundred clear above and below, centred */
 /* a short screen keeps a floor the words still fit */
 var phone=innerWidth<720, side=Math.round(Math.min(Math.max(innerHeight*.7,600),innerHeight-32,innerWidth-32));
 h.innerHTML='<div class="pp-card pp-wide"'+(phone?'':' style="width:'+side+'px;height:'+side+'px"')+'>'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<div class="pp-hd"><div><h2 id="pp-h" tabindex="-1">'+esc(W.nm)+'</h2>'+(W.kick?'<p class="pp-kick">'+esc(W.kick)+'</p>':'')+'<p class="pp-why">'+esc(W.why)+'</p>'
  +'<p class="pp-look">'+esc(W.see)+'</p>'+'</div></div>'
  +'<div class="pp-main"><div class="pp-stage"><div class="pp-board" aria-hidden="true" inert></div></div><ol class="pp-steps">'+w.pts.map(function(x,i){
    var nm=W.pts[i][0];
    return '<li style="--c:'+PP_HUE[i]+'"><b>'+PP_LETTER[i]+'</b>'+(nm?'<strong data-l="'+i+'">'+esc(nm)+'</strong>':'')+'<span>'+esc(W.pts[i][1])+'</span></li>'; }).join('')+'</ol></div>'
  +(PP_BANK[ppPage(k)]?'<p class="pp-bank">'+esc(ppBankSay(ppMicOn()))+'</p>':'')
  +'<div class="pp-ft"><button type="button" class="pp-b pp-off" data-ppoff="1">Turn off for this page</button>'
  +(more?'<button type="button" class="pp-b pp-show" data-ppshow="1">Show me</button>':'')
  +'<button type="button" class="pp-b pp-ok" data-ppok="1">Got it</button></div>'
  +'</div>';
 PP.open=true; PP.key=k; PP.back=document.activeElement;
 document.body.appendChild(h);
 PP.pairs=[]; PP.film=null;
 var box=h.querySelector('.pp-board'), stage=h.querySelector('.pp-stage');
 var aw=phone?innerWidth-70:stage.clientWidth, ah=phone?Math.max(300,innerHeight*.42):stage.clientHeight;
 var got=ppBoard(box,w,aw,ah);
 if(got){ PP.pairs=got.pairs;
  /* one tag, one place, above the picture, on every page showing a sample */
  /* the Clients page lists made up people until real ones say yes */
  if(w.board.sample&&document.querySelector('.pr-client em'))got.example=true;
  /* the tag rides on the picture and its room comes out of the picture's: it
     stood at the top of the column with the picture pushed up under it, and the
     card had a wide gap under the picture and a narrow one over it */
  var tag=got.example?PP_TAG:0;
  ppFit(box,got.pts,aw,ah-tag);
  if(tag){ box.parentNode.style.marginTop=tag+'px'; box.parentNode.insertAdjacentHTML('afterbegin','<span class="pp-ex">Example</span>'); }
  ppWire(h,got.pts); ppLight(h,w.pts.length); ppPlay(h); ppRun();
  if(ppPage(k)==='journal')ppActJournal(h); }
 else stage.style.display='none';
 h.querySelector('.pp-card').scrollTop=0;
 var bk=h.querySelector('.pp-bank'); if(bk&&ppMicOn())ppBankAsk(bk);
 h.querySelector('.pp-x').onclick=h.querySelector('[data-ppok]').onclick=function(){ pagePopClose(true); };
 h.querySelector('[data-ppoff]').onclick=function(){
  var g=ppPage(PP.key); pagePopClose(true);
  if(pagePopSwitch(g,false)&&typeof status==='function')status('Tips for this page are off. Turn them back on in Settings, Display.'); };
 var show=h.querySelector('[data-ppshow]');
 if(show)show.onclick=function(){ pagePopClose(true); guideOpen(); };
 /* the name takes the focus, not a button, so no held definition opens over it */
 h.querySelector('h2').focus({preventScroll:true});
 if(typeof rbStill==='function'&&rbStill())h.classList.add('in');
 else requestAnimationFrame(function(){ h.classList.add('in'); });
 /* SeaQ can start to speak, or a safety line land, under a card already up: it
    comes down unmarked and the next visit asks again */
 PP.watch=setInterval(function(){ if(pagePopKey()!==PP.key||ppBusy())pagePopClose(false); },300);
 return true;}
function pagePopClose(seen){
 if(!PP.open)return;
 PP.open=false; clearInterval(PP.watch);
 cancelAnimationFrame(PP.raf); clearTimeout(PP.later); clearInterval(PP.act); PP.raf=0; PP.pairs=[]; PP.film=null;
 var h=document.getElementById('pgpop'); if(h)h.parentNode.removeChild(h);
 if(seen)PP.mem[ppPage(PP.key)]=1;
 var back=PP.back; PP.back=null;
 if(back&&back.focus&&document.contains(back))back.focus({preventScroll:true});}
function ppAuto(){
 return !(typeof DEV_SKIP!=='undefined'&&DEV_SKIP)||/(?:^|[?&])pops=1(?:&|$)/.test(location.search||'');}
/* called from guidePaint, which every render and every press already reaches.
   A visit is the page changing; the card is asked for once a visit, a moment
   after, so the page has drawn and anything else arriving with it is up */
function pagePopVisit(){
 if(!PP_PAGES||!ppAuto())return;
 var k=pagePopKey(), g=k?ppPage(k):'';
 if(PP.open&&k!==PP.key)pagePopClose(false);
 if(g===PP.at)return;
 PP.at=g; clearTimeout(PP.t);
 if(g)PP.t=setTimeout(ppTry,600);}
function ppTry(){
 var k=pagePopKey();
 if(!k||ppPage(k)!==PP.at)return;
 if(ppDoor()){ PP.t=setTimeout(ppTry,600); return; }
 /* STORY NEVER OPENS ONE BY ITSELF. His ruling: no text ever pops up there.
    The top bar circle, which a person presses, still answers */
 if(PP.at==='story')return;
 if(!guideOn()||PP.mem[PP.at]||!pagePopOn(PP.at)||ppBusy())return;
 /* a visit is spent once the card is up, however it comes down */
 pagePopOpen(false);}
if(typeof addEventListener==='function'&&typeof document!=='undefined')addEventListener('keydown',function(e){
 if(!PP.open)return;
 if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); pagePopClose(true); return; }
 if(e.key!=='Tab')return;
 var bs=Array.prototype.slice.call(document.querySelectorAll('#pgpop button'));
 var i=bs.indexOf(document.activeElement), n=bs.length;
 e.preventDefault(); bs[i<0?0:(i+(e.shiftKey?n-1:1))%n].focus();},true);
