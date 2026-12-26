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

   THE PICTURE IS THE SCREEN, NOT A DRAWING OF IT. ppPic reads the boxes of the
   columns and of the control the step names off the page at the moment the
   card opens, so it cannot show a layout the product has moved on from. A step
   whose control is not on screen (a phone, an unread record) gets the columns
   and no mark.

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
/* THE BOARD CARD, 25 December, on the first look at three round close ups cut
   out of the page: "I'm not quite sure what I'm looking at because the elements
   don't look like they point to anything on the board. And it's not really
   describing what the compass is about." So an entry with a board says first
   what the page is FOR, shows the page's own board whole, and puts each letter
   ON the thing it names, with a line of light to its words. Entries without a
   board keep the older card until theirs is built.

   An entry: why is what the page is for. crop is what of #stage to show (a
   selector, or none for all of it). pts are [finder, name, sentence]; a finder
   answers with the thing's place in window pixels, or nothing, and then there
   is no mark for that sentence. A fourth answer is what the words name, as
   shapes in window pixels, and those light in turn: "let the thing named light
   up whole, not one circle". */
/* one entry a page: its name, why a person is here, and three steps of a
   selector and a sentence. Selectors are read against the live screen. Where a
   step names a button that only appears after an earlier one, the picture
   marks where it will appear */
/* the one line under each of the three boards: how they belong together */
var PP_THREAD='Field shows what is running you. Body shows where it sits. Compass shows the way to steady.';
var PP_PAGES={
 story:{nm:'Story',why:'Say what happened. That is where the old junk starts, so this is where you get it out.',steps:[
  ['#strtalk','Press the sound wave button and talk, like you would to a friend.'],
  ['#stkey','Rather type? Press the keyboard button.'],
  ['#srcface,#stuni','Answer what SeaQ asks you.']]},
 journal:{nm:'Journal',why:'See the beliefs inside your words, so you can let them go.',
  board:{units:true,clear:true,example:'page',when:function(){return !(((CURP.story||{}).entries)||[]).length;}},pts:[
  [function(){var i=document.getElementById('j3line'); return i&&i.getBoundingClientRect().width?{els:[i.closest('.j3-in')],narrow:360}:ppOne('#sttype');},'Tell it','Write one thing that happened and press Enter. Or press the sound wave and say it.'],
  [ppGentle,'What it found','Press Add to bank. The beliefs in your words show up here; press one to pick it.'],
  [function(){return ppOne('#strun, #strshow',{narrow:300});},'Release','Press Release now, then say the short lines to let them go.']]},
 /* the Avatar's words and its points stand in the left column, so the board is
    the whole app row and not the stage alone */
 avatar:{nm:'Avatar',why:'This is you: body, mind and spirit. See what you are growing and what you are dropping.',board:{crop:ppAvCrop,root:'app'},pts:[
  [function(){return ppPast(ppMid('#avrail [data-avlay="aura"]'),'#avrail .avr-lays');},'Layers of you','Press Energy or Auric to show or hide that layer of your figure.',function(){return ppRects('#avrail [data-avlay="torus"],#avrail [data-avlay="aura"]');}],
  [function(){return ppPast(ppAt('#avrail .avr-r',4,.75),'#avrail .avr-lays');},'Seven points','In the list of points, press one, like Heart, to see how it is doing.',function(){return ppRects('#avrail .avr-r',1);}],
  [function(){return ppAt('#stage .qst-door',0,.5);},'Quest','Press Quest, under your figure, to pick one thing to practice.',function(){return ppRects('#stage .qst-door');}]]},
 /* the person's own record, always: an example has no quest of its own to show */
 quest:{nm:'Quests',why:'Practice being the new you, one small job at a time.',board:{units:true,clear:true},pts:[
  [function(){return ppRowOf('.qst-c [data-qlv]')||ppOne('.qst-c .qst-h');},'Your quest','One thing to practice for 21 days. Press Level 1, 2 or 3 to choose how much.'],
  [function(){return ppRowOf('.qst-c [data-qact="take"]')||ppOne('.qst-c .qst-k');},function(){return ppTaken()?'Today':'Take it';},
   function(){return ppTaken()?'Do the thing, then press the circle to mark today done.':'Press Take it to start. Then mark each day you do it.';}],
  [function(){var h=document.querySelectorAll('.qst-c .qst-h')[1]; return h?{els:[h]}:null;},'Side quest','An extra one. It shows up after a release, while a quest is on.']]},
 quickpg:{nm:'Quick',why:'Something is bothering you right now. Loosen its grip in a few minutes.',board:{crop:'.qpg-col',clear:true},pts:[
  [function(){return ppByAll('#qpg-stops');},'Pick your time','Press 2, 4, 6, 8 or 10 to set how many minutes you have.',function(){return ppRects('#qpg-stops');}],
  [function(){return ppBy('#qpg-text',0,false,240);},'Name it','Type what is bothering you in the box.',function(){return ppRects('.qpg-in');}],
  [function(){return ppBy('#qpg-go',0);},'Press the bolt','It opens your release. Press Begin, then say or think each line.',function(){return ppRects('#qpg-go');}]]},
 field:{nm:'Field',why:'See everything that is running you, in one place. Then pick one thing and work on it.',foot:PP_THREAD,board:{crop:ppRing,wheel:true,example:'wheel'},pts:[
  /* a press on a theme also makes it the person's own (hitPress), so it says pick */
  [function(H){return ppWheel(H,'dom');},'Life themes','The outer ring: nineteen big ones, like duty and power. Press one to pick it and read it.',function(H){return ppBand(H,'dom');}],
  [function(H){return ppWheel(H,'core');},'CQ, in the middle','One score: how well what you mean and what you do match.',function(H){return ppBand(H,'core');}],
  [function(H){return ppWheel(H,'node');},'Your body','The ring of small blocks: each one is a spot in your body. Press one that holds stress to work on it.',function(H){return ppBand(H,'node');}]]},
 /* the middle mark is on the seven down the middle, not on the figures: "Open or
    blocked" is a reading only they carry */
 emap:{nm:'Body',why:'Find where pain and stress collect in your body. This is not a doctor\u2019s check.',foot:PP_THREAD,board:{example:'body'},pts:[
  [function(){return ppBody(1,22);},'Where it collects','Press a dot to read what often sits in that spot.',function(){return ppSpots(false);}],
  [ppHeart,'Open or blocked','The seven down the middle: press one to see if the app reads it open or blocked.',ppSeven,
   /* a record with no reading has no seven to press yet, so it is told when */
   'The seven down the middle: after your first entry, press one to see if the app reads it open or blocked.'],
  [function(){return ppBody(1,50);},'What lights up','Write what happened, and the places it touches light up.',function(){return ppSpots(true);}]]},
 /* down, the middle, up: "we know the contraction, that's the descent. We know
    the expansion, that's the ascent. And we know that limbo is what keeps a
    character oscillating." */
 cone:{nm:'Compass',why:'Shed the old you and become the new one. Go from thrown off to steady: from dysregulated to regulated.',foot:PP_THREAD,board:{crop:ppFrame,example:'compass'},pts:[
  [function(){return ppMid('.cb-hit[data-circ="4"]');},'The pull down','Stress you still carry drags you down nine circles. DQ scores that pull.',function(){return ppRoad(0,1);}],
  [function(){var b=CBOARD.back(); return b&&b.mid;},'Limbo','Halfway. You climb, slip back and climb again.',function(){
    var b=CBOARD.back(); return b?ppRoad(3,4)+'<path d="'+b.d+'" stroke-width="5" stroke-dasharray="6 7" style="stroke-opacity:1"/>':''; }],
  [function(){return ppMid('.cb-hit[data-cs="9"]');},'The pull up','CQ scores how well what you mean and what you do match. The higher it is, the higher you climb. Press an icon on the path to read it.',function(){return ppRoad(1,3);}]]},
 /* these three are empty on a new record, so it is shown the worked example,
   marked. when says what empty is on each */
 rit:{nm:'Ritual',why:'Change sticks when you repeat it. Plan the small things that keep you clear.',
  board:{units:true,clear:true,example:'page',when:function(){return !(CURP.rituals||[]).length;}},pts:[
  [function(){return ppOne('#ritnew');},'New ritual','Press New ritual, pick something small and its days, then Add to my week.'],
  [function(){return ppSome('#rit .r9-bk',3)||ppOne('#rit .r9-date');},'Your week','What you planned sits on its days. Press one to see it.'],
  [function(){return ppOne('.r9-kept',{narrow:300});},'Kept today','Done it today? Press Kept today.']]},
 know:{nm:'Knowledge base',why:'The rules that keep your words and your actions matched. They are called laws.',
  board:{units:true,clear:true},pts:[
  [function(){return ppSome('#kbxl .kbx-s.open .kbx-r1',3,{col:true})||ppSome('#kbxl .kbx-sh',3,{col:true});},'Pick a law','Press one to read what it says and its opposite.'],
  [function(){return typeof LAWS13!=='undefined'?{film:LAWS13.film}:null;},'Thirteen moving laws','Each law under Nature is drawn as it moves. Open one to watch it.'],
  [function(){return ppPractice();},'Try it','Under each law is its practice. Do one today.']]},
sum:{nm:'Summary',why:'Who you are, on one page, in plain words.',
  board:{units:true,clear:true,example:'page',when:function(){return !document.querySelector('#sumbody .fmla');}},pts:[
  [function(){return ppOne('#sumbody .fmla',{narrow:360})||ppOne('#sumbody .sum-hero',{narrow:360});},'Start at the top','Once your reading is complete, this bar shows how much of you gets through, how much is held and how much is not built yet.'],
  [function(){return ppSome('#sumstackl .ss-bar',3,{col:true});},'Birth details','Down the left: signs and numbers from old systems. Press one to see what it means.'],
  [function(){return ppOne('#sumtalkb');},'Ask about it','Press SeaQ to talk about anything on this page.',null,
   'After your first entry, press SeaQ to talk about anything on this page.']]},
 iqp:{nm:'Intake',why:'Tell it how you really act, and your picture gets truer.',
  board:{units:true,clear:true},pts:[
  [function(){return ppOne('.iqp-rail',{narrow:440});},'Pick a point','Seven points, from the top of you to the bottom. Press one to answer its questions.'],
  [function(){return ppOne('#iqp .iqp-q',{narrow:420})||ppOne('#iqp .iqp-card .iqp-hd',{narrow:420});},
   function(){return document.querySelector('#iqp .iqp-q')?'Answer truly':'Your answers';},
   function(){return document.querySelector('#iqp .iqp-q')?'Press a number for what you do, not what you wish. 0 is never, 10 is every time.':'This one is answered. The ring shows how much of it you have filled in.';}],
  [function(){return ppOne('#iqp .iqp-steps',{narrow:420});},'Three ways','Each law is asked three ways: when it costs you, when nobody sees, and on an ordinary day.']]},
ana:{nm:'Analytics',why:'See what takes up the most room in you. That is the best place to start.',
  board:{units:true,clear:true,example:'page'},pts:[
  [function(){return ppSome('#ana .ana-tm-cell[data-ana^="axis|"]',3);},'Press a box','A bigger box means more of it. Press one to read what it is.'],
  [function(){return ppSome('#ana button.ana-tm-head',3,{col:true,narrow:340});},'Go to the biggest','Press a name, like Masks, the faces you put on to get through. It opens the biggest one under it.'],
  [function(){return ppSome('#ana .ana-tm-cell[data-ana^="law|"]',3);},'Your laws','The last card scores how well your words and actions match, law by law.']]},
ach:{nm:'Achievements',why:'See the work you have done and how far you have come.',
  board:{units:true,clear:true},pts:[
  [function(){return ppOne('#ach .ach-ban');},'Banners','Each gains a light as you keep at its challenge. Press one to see what it takes.'],
  [function(){return ppSome('#ach .ach-ic:not([data-id^="seal:"])',4);},'Circles','Each one is something to earn. Press it to see how.'],
  [function(){return ppSome('#ach .ach-ic[data-id^="seal:"]',4);},'Seals','Finish the challenges at one point on the Compass to earn its seal.']]},
prac:{nm:'Clients',why:'See how people who said yes are doing, so you can help them.',steps:[
  ['#prlist','Send a person your invite link.'],
  ['.pr-client','Pick a name.'],
  ['#prac','Read what is running and what they practiced.']]},
 games:{nm:'Games',why:'A lighter way to practice letting go.',steps:[
  ['.kb-t,#games','Pick The letting go run or The match.'],
  ['#lggo,#games','Press the deal button.'],
  ['#games','Play, and say each line out loud.']]}};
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
/* the page's own mark: the one on its tab */
function ppIcon(k){
 var t=k==='dashboard'?TAB.REFLECT:(typeof TABREAL==='function'?TABREAL(S.tab):S.tab);
 var s=document.querySelector('.tabtop[data-tabk="'+t+'"] svg');
 if(s)return s.outerHTML;
 return k==='quickpg'&&typeof QPG_BOLT!=='undefined'?QPG_BOLT:gdSvg(k==='games'?'cards':'guide'); }
/* the step's small picture: the page's columns as they stand, the named
   control marked and numbered, all in window pixels scaled by the viewBox */
var PP_FRAME=['.top','#lcol','#stage','#rcol','#imprl','#impsl','#impsr','#flownew','#rit','#flowside','#kbxl','#kbxc','#quickpg','#story'];
var PP_ROUND=['#srcface','#cv','#strtalk','#stkey'];
function ppBox(e){
 if(!ppUp(e))return null;
 var r=e.getBoundingClientRect(), W=innerWidth, H=innerHeight;
 var x=Math.max(0,r.left), y=Math.max(0,r.top), w=Math.min(W,r.right)-x, h=Math.min(H,r.bottom)-y;
 return (w>4&&h>4)?{x:x,y:y,w:w,h:h}:null; }
function ppFind(q){
 var list=q.split(',');
 for(var i=0;i<list.length;i++){
  var es=document.querySelectorAll(list[i]);
  for(var j=0;j<es.length;j++){ var b=ppBox(es[j]); if(b)return b; }}
 return null; }
function ppRect(b,cls){
 return '<rect class="'+cls+'" x="'+Math.round(b.x)+'" y="'+Math.round(b.y)+'" width="'+Math.round(b.w)+'" height="'+Math.round(b.h)+'" rx="'+Math.round(innerWidth/130)+'"/>'; }
function ppPic(q,n){
 var W=innerWidth, H=innerHeight, out='';
 PP_FRAME.forEach(function(f){ var b=ppBox(document.querySelector(f)); if(b)out+=ppRect(b,'pp-fr'); });
 var t=ppFind(q);
 /* the round things a person knows the page by */
 PP_ROUND.forEach(function(f){ var b=ppBox(document.querySelector(f)); if(b)out+='<circle class="pp-fr" cx="'+Math.round(b.x+b.w/2)+'" cy="'+Math.round(b.y+b.h/2)+'" r="'+Math.round(Math.min(b.w,b.h)/2)+'"/>'; });
 if(t){
  /* a 44 px button is a speck at this scale, so the mark has a floor */
  var min=W*.11, cx=t.x+t.w/2, cy=t.y+t.h/2;
  var m={w:Math.max(t.w,min),h:Math.max(t.h,min)};
  m.x=Math.max(0,Math.min(W-m.w,cx-m.w/2)); m.y=Math.max(0,Math.min(H-m.h,cy-m.h/2));
  var rad=W*.036;
  cx=Math.max(rad,Math.min(W-rad,m.x+m.w/2)); cy=Math.max(rad,Math.min(H-rad,m.y+m.h/2));
  out+=ppRect(m,'pp-hl')+'<circle class="pp-dot" cx="'+Math.round(cx)+'" cy="'+Math.round(cy)+'" r="'+Math.round(rad)+'"/>'
   +'<text class="pp-n" x="'+Math.round(cx)+'" y="'+Math.round(cy)+'" dy=".36em" font-size="'+Math.round(rad*1.3)+'">'+n+'</text>'; }
 return '<svg class="pp-pic" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+out+'</svg>'; }
/* ---------- where a thing is, in window pixels ---------- */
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
/* the address on the Body's figure nearest a height, front (0) or back (1),
   through the figure's own camera */
function ppBody(v,y){
 var c=document.getElementById('bmcv'); if(!c||typeof BMG==='undefined'||!BMG||!BM.pan)return null;
 var r=c.getBoundingClientRect(), best=null, d=1e9;
 /* a phone shows one figure, so both marks go on the one that is up */
 if(!bmTwin())v=bmPanViews(0)[0];
 BMG.places.forEach(function(p){
  if(bmTwin()&&!bmSolidOn(p,v))return;
  var at=bmAt(p,v), k=Math.abs(at[1]-y)+Math.abs(at[0]-50)*.4;
  if(k<d){ d=k; best=bmW2S(at[0]+bmVX(v),at[1]); }});
 if(!best||!r.width)return null;
 var x=r.left+best[0], yy=r.top+best[1];
 return (x>=r.left&&x<=r.right&&yy>=r.top&&yy<=r.bottom)?{x:x,y:yy}:null; }

/* the nth of what a selector finds, a share of the way along it */
function ppAt(q,n,fx){
 var e=document.querySelectorAll(q)[n]; if(!e)return null;
 var r=e.getBoundingClientRect(); return r.width?{x:r.left+r.width*fx,y:r.top+r.height/2}:null; }
/* beside a control: the mark starts just past its right end, or its left */
/* wmax takes only the start of a long control, where its words are */
function ppBy(q,n,left,wmax){
 var e=document.querySelectorAll(q)[n]; if(!e)return null;
 var r=e.getBoundingClientRect(), rt=Math.min(r.right,r.left+(wmax||1e9)); if(!r.width)return null;
 return {x:left?r.left-2:rt+2,y:r.top+r.height/2,box:{left:r.left,right:rt,top:r.top,bottom:r.bottom}}; }
/* one box round a set of controls */
function ppByAll(q){
 var rs=[].map.call(document.querySelectorAll(q),function(e){return e.getBoundingClientRect();}).filter(function(r){return r.width;});
 if(!rs.length)return null;
 var t={left:Math.min.apply(0,rs.map(function(r){return r.left;})),right:Math.max.apply(0,rs.map(function(r){return r.right;})),
   top:Math.min.apply(0,rs.map(function(r){return r.top;})),bottom:Math.max.apply(0,rs.map(function(r){return r.bottom;}))};
 return {x:t.right+2,y:(t.top+t.bottom)/2,box:t}; }
/* a mark's line leaves from the far edge of the column it sits in, or it runs
   through the words beside it */
function ppPast(q,sel){
 var e=document.querySelector(sel); if(q&&e)q.wx=e.getBoundingClientRect().right;
 return q; }
/* a ring of light round each thing found. one joins them into a single ring */
function ppRects(q,one){
 var rs=[].map.call(document.querySelectorAll(q),function(e){return e.getBoundingClientRect();}).filter(function(r){return r.width;});
 if(!rs.length)return '';
 if(one){ var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  rs.forEach(function(r){x0=Math.min(x0,r.left);y0=Math.min(y0,r.top);x1=Math.max(x1,r.right);y1=Math.max(y1,r.bottom);});
  rs=[{left:x0,top:y0,width:x1-x0,height:y1-y0}]; }
 return rs.map(function(r){return '<rect x="'+(r.left-3).toFixed(1)+'" y="'+(r.top-3).toFixed(1)+'" width="'+(r.width+6).toFixed(1)+'" height="'+(r.height+6).toFixed(1)+'" rx="14" stroke-width="4"/>';}).join(''); }
/* the Avatar: the left column beside the figure. A phone stacks them far apart,
   so it takes the Quest button down to the Heart row */
function ppAvCrop(){
 var lay=document.querySelector('#avrail .avr-lays'), rows=document.querySelectorAll('#avrail .avr-r'), st=document.getElementById('stage'), door=document.querySelector('#stage .qst-door');
 if(!lay||rows.length<5||!st)return null;
 var a=lay.getBoundingClientRect(), s=st.getBoundingClientRect(), h=rows[4].getBoundingClientRect(), l=rows[rows.length-1].getBoundingClientRect();
 if(innerWidth<720){ var d=door?door.getBoundingClientRect():a;
  return {x:s.left,y:d.top-12,w:s.width,h:h.bottom+12-(d.top-12)}; }
 var top=s.top, x=a.left-16;
 return {x:x,y:top,w:s.right-x,h:Math.min(Math.max(l.bottom,s.bottom),s.bottom)-top}; }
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
/* the Body's addresses as they stand on the figure; held is only those the
   record is carrying something at, however little */
function ppSpots(held){
 var c=document.getElementById('bmcv'); if(!c||typeof BMG==='undefined'||!BMG)return '';
 var r=c.getBoundingClientRect(), out='';
 bmPanViews(0).concat(bmTwin()?bmPanViews(1):[]).forEach(function(v){
  BMG.places.forEach(function(p){
   if(bmTwin()&&!bmSolidOn(p,v))return;
   if(held&&!p.ids.some(function(id){return BY[id]&&BY[id].sq>0;}))return;
   var at=bmAt(p,v), q=bmW2S(at[0]+bmVX(v),at[1]);
   out+='<circle class="pp-fill" cx="'+(r.left+q[0]).toFixed(1)+'" cy="'+(r.top+q[1]).toFixed(1)+'" r="'+(held?8:4.5)+'"/>'; }); });
 return out; }
/* the middle one of the seven. Its line leaves from the pill's far end: from
   the disc it ran through "Heart 11%" */
function ppHeart(){
 var q=ppMid('#bmseatp [data-bmseatp]:nth-child(4) .bm-spg'); if(!q)return null;
 var p=document.querySelector('#bmseatp [data-bmseatp]:nth-child(4)'), r=p.getBoundingClientRect();
 if(r.width>44)q.wx=r.right;
 return q; }
/* a ring round each of the seven down the middle */
function ppSeven(){
 var out='';
 document.querySelectorAll('#bmseatp .bm-spg').forEach(function(e){
  var r=e.getBoundingClientRect(); if(!r.width)return;
  out+='<circle cx="'+(r.left+r.width/2).toFixed(1)+'" cy="'+(r.top+r.height/2).toFixed(1)+'" r="'+(r.width*.75).toFixed(1)+'" stroke-width="4"/>'; });
 return out; }
/* one after the other, three seconds each, then a rest. Held still, all of it
   shows at once and quietly */
function ppLight(h,n){
 var still=typeof rbStill==='function'&&rbStill(), slot=3000, T=slot*(n+1);
 var els=h.querySelectorAll('.pp-lit g, .pp-steps li strong');
 Array.prototype.forEach.call(els,function(e){
  var i=+e.getAttribute('data-l'), word=e.nodeName==='STRONG', off=word?{color:'#eef3f5'}:{opacity:0}, on=word?{color:PP_HUE[i]}:{opacity:1};
  if(still||!e.animate){ if(!word)e.style.opacity=.55; return; }
  e.animate([Object.assign({offset:0},off),Object.assign({offset:700/T},on),Object.assign({offset:(slot-500)/T},on),Object.assign({offset:(slot+300)/T},off),Object.assign({offset:1},off)],
   {duration:T,iterations:Infinity,delay:i*slot,fill:'backwards'}); }); }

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
 if(kind==='body'){
  var paint=function(r){ renderMap(r); if(!BM.cv)return; BM.stillKey=''; BM.dirty=true; bmDraw(0); bmOverlay(); bmSeatPos(); };
  try{ return ppAsExample(function(r){ paint(r); return grab([]); }); }
  finally{ paint(computeSeen()); }}
 var cb=document.querySelector('.cb-cv'), host=cb&&cb.parentNode; if(!host)return grab([]);
 /* the board is held still for both draws, so nothing opens, walks or clears
    because an example passed through it */
 var rm=document.body.classList, had=rm.contains('rm'), cs=CONE.cs, circ=CONE.circle;
 var sync=function(){ CBOARD.sync(host,host.clientWidth,host.clientHeight,innerWidth<900); };
 rm.add('rm');
 try{ return ppAsExample(function(){ sync(); return grab([]); }); }
 finally{ CONE.cs=cs; CONE.circle=circ; sync(); if(!had){ rm.remove('rm'); sync(); } }}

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
 var lit=w.pts.map(function(x,i){ var d=x[3]&&only(i)?x[3](hits):''; return d?'<g data-l="'+i+'" style="color:'+PP_HUE[i]+'">'+d+'</g>':''; }).join('');
 host.insertAdjacentHTML('beforeend','<svg class="pp-lit" viewBox="'+[R.x,R.y,R.w,R.h].join(' ')+'" preserveAspectRatio="none" aria-hidden="true">'+lit+'</svg>');
 return true; }
/* the copy is put into box at the size it has room for */
function ppBoard(box,w,maxW,maxH){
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
 var D=Math.round(Math.min(maxW,440)), PAD=14, GUT=52, pts=[], n=0;
 box.style.width=D+'px';
 /* over the picture, where it covers nothing */
 if(ex)box.insertAdjacentHTML('beforeend','<span class="pp-ex pp-exup">Example</span>');
 w.pts.forEach(function(x,i){
  var u=x[0](); if(!u||!(u.film||u.els&&u.els.length)){ pts[i]=null; return; }
  if(u.film){ var f=ppFilm(box,u,i,D,PAD,GUT,n); if(f){ pts[i]=f; n++; }else pts[i]=null; return; }
  var was=u.els.map(function(e){return e.getAttribute('style');});
  if(u.narrow)u.els.forEach(function(e){ e.style.width=u.narrow+'px'; e.style.maxWidth=u.narrow+'px'; });
  var rs=u.els.map(function(e){var r=e.getBoundingClientRect(); return {w:u.cap?Math.min(r.width,u.cap):r.width,h:r.height};});
  var gap=u.col?2:8, W=0, H=0;
  rs.forEach(function(r,j){ if(u.col){ W=Math.max(W,r.w); H+=r.h+(j?gap:0); }else{ H=Math.max(H,r.h); W+=r.w+(j?gap:0); } });
  var z=Math.min(1,(D-PAD-GUT)/W), bh=Math.round(Math.max(64,H*z+2*PAD)), top=(bh-H*z)/2;
  var host=document.createElement('div'), row=document.createElement('div');
  host.setAttribute('data-band',i);
  host.style.cssText='position:relative;overflow:hidden;width:'+D+'px;height:'+bh+'px;border-radius:12px;margin-top:'+(n?6:0)+'px;background:'+ppGround(u.els[0].parentElement);
  row.style.cssText='position:absolute;display:flex;flex-direction:'+(u.col?'column':'row')+';align-items:'+(u.col?'flex-start':'center')+';gap:'+gap+'px;left:'+PAD+'px;top:'+top+'px;width:'+W+'px;height:'+H+'px;transform-origin:0 0;transform:scale('+z+')';
  u.els.forEach(function(e,j){
   var c=ppCopy(e,z,pairs); if(!c)return;
   c.style.position='relative'; c.style.left=c.style.top=c.style.right=c.style.bottom='auto'; c.style.margin='0'; c.style.flex='none';
   c.style.width=rs[j].w+'px'; c.style.height=rs[j].h+'px'; c.style.minWidth='0'; c.style.maxWidth=c.style.maxHeight='none';
   row.appendChild(c); });
  u.els.forEach(function(e,j){ if(was[j]===null)e.removeAttribute('style'); else e.setAttribute('style',was[j]); });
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
function ppFilm(box,u,i,D,PAD,GUT,n){
 var W=D-PAD-GUT, H=Math.round(W*9/16), bh=H+2*PAD, host=document.createElement('div'), c=document.createElement('canvas');
 var k=Math.min(2,window.devicePixelRatio||1); c.width=Math.round(W*k); c.height=Math.round(H*k);
 var draw=u.film(c); if(!draw)return null;
 host.setAttribute('data-band',i);
 host.style.cssText='position:relative;overflow:hidden;width:'+D+'px;height:'+bh+'px;border-radius:12px;margin-top:'+(n?6:0)+'px;background:#0B0F12';
 c.style.cssText='position:absolute;left:'+PAD+'px;top:'+PAD+'px;width:'+W+'px;height:'+H+'px';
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
 (function tick(){ PP.raf=requestAnimationFrame(tick); if((odd^=1)){ ppBlit(); if(PP.film)PP.film((performance.now()-t0)/1000); } })(); }
/* a letter on the thing, and a line of light from it to its words */
/* a name or a sentence that depends on what the page holds */
function ppStr(v){ return typeof v==='function'?v():v; }
var PP_HUE=['#ef6a66','#49bde2','#b48cf0'];
/* letters and not numbers: the Compass's own circles are numbered 1 to 9 */
var PP_LETTER=['A','B','C'];
function ppWire(h,pts){
 var main=h.querySelector('.pp-main'), box=h.querySelector('.pp-board'), m=main.getBoundingClientRect(), b=box.getBoundingClientRect();
 var lis=h.querySelectorAll('.pp-steps li b'), beside=getComputedStyle(main).flexDirection==='row', lines='';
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
  /* the board card is dark in both themes: the boards are dark pictures */
  '.pp-card.pp-wide{max-width:1040px;width:auto;background:#0b0f13;color:#eef3f5;border-color:#2b3942;gap:16px}',
  '.pp-wide h2{font-size:28px;color:#eef3f5;margin:0 0 4px}',
  '.pp-wide .pp-why{color:#eef3f5;font-size:18px}',
  '.pp-wide .pp-hd{padding-right:48px}',
  '.pp-wide .pp-x{color:#c9d6dc}.pp-wide .pp-x:hover{color:#fff}',
  '.pp-wide button:focus-visible{outline-color:#eef3f5}',
  '.pp-wide .pp-ok{border-color:#7eb8d4;background:#7eb8d4;color:#0b0f13}',
  '.pp-wide .pp-show{color:#7eb8d4}.pp-wide .pp-off{border-color:#3a4a54;color:#b6c5cc}',
  '.pp-foot{margin:0;font-size:15px;line-height:1.45;color:#c9d6dc;text-align:center}',
  '.pp-main{position:relative;display:flex;flex-direction:row;align-items:center;gap:56px}',
  '.pp-board{position:relative;flex:0 0 auto;overflow:hidden;border-radius:16px}',
  '.pp-ex.pp-exup{position:static;display:inline-block;margin-bottom:6px}',
  '.pp-ex{position:absolute;left:8px;top:8px;padding:2px 10px;border-radius:999px;border:1px solid #3a4a54;background:#0b0f13;color:#c9d6dc;font-size:13px}',
  '.pp-wide .pp-steps{display:flex;flex-direction:column;gap:32px;width:272px;flex:0 0 272px}',
  '.pp-wide .pp-steps li{display:grid;grid-template-columns:28px 1fr;gap:2px 12px;align-items:start}',
  '.pp-steps li b{grid-row:span 2;width:28px;height:28px;border-radius:50%;background:var(--c);color:#0b0f13;font:700 14px/28px var(--sans);text-align:center}',
  '.pp-steps li strong{font:600 17px/1.4 var(--sans);color:#eef3f5}',
  '.pp-steps li span{font-size:15px;line-height:1.45;color:#b6c5cc}',
  '.pp-mark{position:absolute;border-radius:50%;box-sizing:border-box;border:2px solid var(--c);',
  ' box-shadow:0 0 14px var(--c),inset 0 0 10px var(--c);pointer-events:none;animation:pp-beat 2.7s ease-in-out infinite}',
  '.pp-mark.pp-open{box-shadow:0 0 14px var(--c);animation:none}',
  '.pp-mark i{position:absolute;right:-12px;top:-12px;width:22px;height:22px;border-radius:50%;background:var(--c);color:#0b0f13;font:700 13px/22px var(--sans);font-style:normal;text-align:center}',
  '.pp-lit{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none}',
  '.pp-lit g{opacity:0;fill:none;stroke:currentColor;stroke-opacity:.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px currentColor)}',
  '.pp-lit .pp-fill{fill:currentColor;fill-opacity:.55;stroke:none}',
  '.pp-wires{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}',
  '.pp-wires path{fill:none;stroke-width:1.5;stroke-linecap:round;filter:drop-shadow(0 0 4px currentColor)}',
  '.pp-wires .pp-spark{stroke:#fff;stroke-width:3;stroke-dasharray:6 194;stroke-dashoffset:6;animation:pp-run 2.7s linear infinite;filter:drop-shadow(0 0 5px #9fdcf5)}',
  '@keyframes pp-run{to{stroke-dashoffset:-94}}',
  '@keyframes pp-beat{50%{box-shadow:0 0 26px var(--c),inset 0 0 14px var(--c)}}',
  '@media (max-width:719px){.pp-card.pp-wide{width:100%;gap:12px;padding:24px 16px}.pp-wide h2{font-size:22px}.pp-wide .pp-why{font-size:16px}',
  ' .pp-main{flex-direction:column;gap:16px}.pp-wide .pp-steps{width:auto;flex:0 0 auto;gap:12px}}',
  '@media (prefers-reduced-motion:reduce){.pp-mark,.pp-spark{animation:none!important}.pp-spark{display:none}}',
  'body.rm .pp-mark,body.quiet .pp-mark{animation:none}body.rm .pp-spark,body.quiet .pp-spark{display:none}'].join('\n');
 document.head.appendChild(st);}
/* open the card for the page on show. asked is the top bar circle's press,
   which is not held to the once or to the list above */
function pagePopOpen(asked){
 var k=pagePopKey(); if(!k||PP.open)return PP.open;
 ppCss();
 var w=PP_PAGES[ppPage(k)], h=document.createElement('div');
 var more=typeof GUIDE!=='undefined'&&!!GUIDE[k]&&gdRows(k).length>0;
 h.id='pgpop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','pp-h');
 var wide=!!w.board, phone=innerWidth<720;
 h.innerHTML='<div class="pp-card'+(wide?' pp-wide':'')+'">'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<div class="pp-hd">'+(wide?'':'<span class="pp-ring" aria-hidden="true">'+ppIcon(k)+'</span>')
  +'<div><h2 id="pp-h" tabindex="-1">'+esc(w.nm)+'</h2><p class="pp-why">'+esc(w.why)+'</p></div></div>'
  +(wide?'<div class="pp-main"><div class="pp-board" aria-hidden="true" inert></div><ol class="pp-steps">'+w.pts.map(function(x,i){
    return '<li style="--c:'+PP_HUE[i]+'"><b>'+PP_LETTER[i]+'</b><strong data-l="'+i+'">'+esc(ppStr(x[1]))+'</strong><span>'+esc(x[4]&&computeSeen().unread?x[4]:ppStr(x[2]))+'</span></li>'; }).join('')+'</ol></div>'
   :'<ol class="pp-steps">'+w.steps.map(function(x,i){
    return '<li>'+ppPic(x[0],i+1)+'<span class="pp-say"><b>'+(i+1)+'.</b><span>'+esc(x[1])+'</span></span></li>'; }).join('')+'</ol>')
  +(w.foot?'<p class="pp-foot">'+esc(w.foot)+'</p>':'')
  +(PP_BANK[ppPage(k)]?'<p class="pp-why pp-bank">'+esc(ppBankSay(ppMicOn()))+'</p>':'')
  +'<div class="pp-ft"><button type="button" class="pp-b pp-off" data-ppoff="1">Turn off for this page</button>'
  +(more?'<button type="button" class="pp-b pp-show" data-ppshow="1">Show me</button>':'')
  +'<button type="button" class="pp-b pp-ok" data-ppok="1">Got it</button></div>'
  +'</div>';
 PP.open=true; PP.key=k; PP.back=document.activeElement;
 document.body.appendChild(h);
 PP.pairs=[]; PP.film=null;
 if(wide){
  var box=h.querySelector('.pp-board'), iw=Math.min(1040,innerWidth-32);
  var got=ppBoard(box,w,phone?iw-34:iw-48-56-272-2, phone?innerHeight*.36:innerHeight-32-48-72-60-32-(w.foot?40:0));
  if(got){ PP.pairs=got.pairs; ppWire(h,got.pts); ppLight(h,w.pts.length); ppRun();
   if(got.example&&!box.querySelector('.pp-ex'))box.insertAdjacentHTML('beforeend','<span class="pp-ex">Example</span>'); }
  else box.style.display='none';
  h.querySelector('.pp-card').scrollTop=0; }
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
 cancelAnimationFrame(PP.raf); clearTimeout(PP.later); PP.raf=0; PP.pairs=[]; PP.film=null;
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
