/* ============================================================
   ONE CARD A PAGE, 25 December. His words: "Each of these pages is supposed
   to have a pop-up that explains what you're supposed to do on each page."
   "No, as a pop up. For that page. And they can opt to turn that page off. Or
   turn it back on in their profile settings."

   IT ASKS ONE THING, 26 December, version A, his pick. The card before this
   one was a wall of words and a shrunk copy of the page: "It looks like a 1990s
   Microsoft image... It feels like no one asked me any questions." and "the
   artwork needs to be more around." So a card is the page's own art in one dark
   round instrument, the page's name, one question a person answers with a
   press, and Start, which does what the press said. The longer words the old
   card printed are reachable on the art and on each choice (hover, tap, hold,
   focus) and are printed nowhere.

   TEAM'S PICK, FLAGGED: it shows on the first visit to a page each time the
   app is opened, until turned off for that page. "Turn off for this page" is
   kept on the device (devSet 'pagepopoff') and turned back on under Settings,
   Display, Page tips. "Screen guides" off still means no card at all.

   IT WAITS, IT NEVER QUEUES. A visit that finds a release, safety text, SeaQ
   speaking or listening, or any other card gets nothing. The sign in door and
   the arrive sheet are not visits: the page behind them is counted once they
   are gone, or the first page a person saw would be the one never explained.
   STORY HAS NO CARD AT ALL: it is SeaQ's screen and no text goes on it.

   NOTHING BEHIND IT MOVES. A fixed layer on the body, a fade and no transform,
   so the page does not reflow and SeaQ's circle stays where it is.

   THE GATES' WAY ROUND IT. Under ?dev=1 nothing opens by itself unless the
   address carries pops=1, the tutorial's own posture (tour=1).
   pagePopSeenAll() turns every page off for a gate that comes in another way.
   ============================================================ */
/* WHERE START GOES. Every answer lands on a real control of the page under the
   card: pressed, or focused where pressing it would write something the person
   did not ask for. An answer with nothing to land on returns false, and the
   gate fails on that rather than letting Start close the card and do nothing */
function ppEl(q,say){
 var all=document.querySelectorAll(q);
 for(var i=0;i<all.length;i++){ var e=all[i];
  if(e.closest('#pgpop')||!e.getClientRects().length)continue;
  if(say&&e.textContent.replace(/\s+/g,' ').trim().indexOf(say)!==0)continue;
  return e; }
 return null; }
function ppSee(e){ if(e&&e.scrollIntoView)e.scrollIntoView({block:'nearest',inline:'nearest'}); }
function ppPress(e){
 if(!e)return false; ppSee(e);
 /* an SVG door has no click() of its own */
 if(e.click)e.click(); else e.dispatchEvent(new MouseEvent('click',{bubbles:true}));
 return true; }
/* shown and ringed, not pressed */
function ppPoint(e){
 if(!e)return false; ppSee(e);
 if(!e.matches('input,textarea,button,a[href],[tabindex]'))e.setAttribute('tabindex','-1');
 e.focus({preventScroll:true,focusVisible:true});
 return true; }
/* a part of the wheel, off the targets it recorded when it drew: the one
   holding the most. It opens the reading only, the way a tap on a block does:
   a click on a domain also sets the blueprint, which an answer on a card must
   never do */
function ppWheelOpen(kind){
 S.pin=null;
 if(kind==='core'){ runCoreDrill(); render(); return true; }
 var best=null;
 (typeof HIT!=='undefined'?HIT:[]).forEach(function(h){ if(h.k!==kind||(kind==='node'&&!h.n.cf))return;
  if(!best||(kind==='node'?h.n.sq>best.n.sq:h.j===S.dom))best=h; });
 if(!best)return false;
 if(kind==='node')runNodeDrill(best.n); else runDomDrill(DOMAINS[best.j]);
 render(); return true; }
/* the Summary on a new record holds only the ways in, so every answer there
   leads to the first of them */
function ppSum(q){ return ppPoint(ppEl(q))||ppPoint(ppEl('#sumbody .stbtn, .stbtn')); }
/* the Avatar's Becoming and Releasing stand in the rail of the figure, and the
   card can be asked for from Boundary, where they are not */
function ppAvMode(say){
 if(!ppEl('#avrail .avr-half',say))ppPress(ppEl('#avrail .avr-tile','Avatar'));
 return ppPress(ppEl('#avrail .avr-half',say)); }
function ppDeal(say){
 if(!ppPress(ppEl('#games .kb-t',say)))return false;
 return ppPress(ppEl('#games button','Deal')); }

/* ---------- THE CARDS ---------- */
/* nm is the page's name, q the one question, why the longer words behind the
   art. A pick is [name, the line it answers with, mark, where Start goes]. The
   mark is an icon's name, or a number: the seat's row in INTRO_COL, drawn as
   its colour and nothing else, the only colour a card carries. alt is the card
   a page shows while what is in front of the person differs */
var PP_PAGES={
 story:{nm:'Story',why:'You have won that argument in the shower at least twice. Say it out loud to me, and I will ask what happened next.'},
 journal:{nm:'Journal',why:'You know that text you reread and think, oh, I was mad? Do that with your day: see the beliefs riding in your words, and put them down.',
  q:'What do you want to do first?',picks:[
  ['Tell it','Write one thing and press Enter, or say it.','pen',function(){return ppPoint(ppEl('#j3line, #sttype'));}],
  ['What it found','Press Add to bank. The beliefs in your words appear.','find',function(){return ppPoint(ppEl('#stapply'))||ppPoint(ppEl('#j3line, #sttype'));}],
  ['Release','Press Release now and say your lines.','up',function(){return ppPoint(ppEl('#strun, #strshow'))||ppPoint(ppEl('#j3line, #sttype'));}]]},
 avatar:{nm:'Avatar',why:'Some mornings you handle everything. Build that one on purpose: what you drop, what you grow, who you are becoming.',
  q:'What do you want to work on?',picks:[
  ['Becoming','What you grow.','grow',function(){return ppAvMode('Becoming');}],
  ['Releasing','What you drop.','drop',function(){return ppAvMode('Releasing');}],
  ['Boundary','What is yours to protect.','rings',function(){return ppPress(ppEl('#avrail .avr-tile','Boundary'));}],
  ['Quest','One small thing to practice.','flag',function(){return ppPress(ppEl('#avrail .avr-tile','Quest'));}]]},
 quest:{nm:'Quests',why:'Patience is easy right up until the line stops moving. A quest is where you practice for that: one small thing in your real day, until the new way feels like yours.',
  q:'How big today?',picks:[
  ['Level 1','The smallest size.','l1',function(){return ppPress(ppEl('.qst-c [data-qlv="1"]'))||ppPoint(ppEl('.qst-c'));}],
  ['Level 2','The middle size.','l2',function(){return ppPress(ppEl('.qst-c [data-qlv="2"]'))||ppPoint(ppEl('.qst-c'));}],
  ['Level 3','The biggest size.','l3',function(){return ppPress(ppEl('.qst-c [data-qlv="3"]'))||ppPoint(ppEl('.qst-c'));}]],
  /* taken: the size is chosen, and what is left is the day */
  alt:{q:'Did it today?',picks:[
  ['Today','It is on. Do the thing in your day.','check',function(){return ppPoint(ppEl('.qst-c [data-qact="did"]')||ppEl('.qst-c .qst-k'));}]]}},
 quickpg:{nm:'Quick',why:'Some thoughts follow you from room to room like a hungry cat. Bring that one here. Name it, give it a few minutes, and loosen its grip.',
  /* the lengths are the Quick page's own (REL_DOSES read by qpgMin), asked when the card opens since the pace
     can change; a card holds four answers, so ppDoses picks four of them */
  q:'How many minutes?',get picks(){ return ppDoses().map(function(d,i){
   return [qpgMin(d)+' min','Type what is bothering you.','m'+i,function(){
    return ppPress(ppEl('#qpg-stops [data-total="'+d+'"]'))&&ppPoint(ppEl('#qpg-text'));}]; }); }},
 /* THE FIELD'S CARD IS SEAQ'S OWN, 29 December (ui/fieldguide.js): a name
    and the longer words stay here for the Settings switch */
 field:{nm:'Field',why:'Ever had the same argument with three different people? Something under it is running the show. See what feeds it, and you can stop chasing fights.'},
 emap:{nm:'Body',why:'Your stomach hears the news before you do. Your body is one layer of you, a link in the chain from what happened to who you become. What could not finish waits here, held to protect you.',
  q:'Where do you feel stress first?',body:true,picks:[
  ['Head','Start at your head.',5,function(){return ppPress(ppEl('.bm-pt[data-bmpart="head"]'));},'3rd Eye'],
  ['Throat','Start at your throat.',4,function(){return ppPress(ppEl('.bm-pt[data-bmpart="neck"]'));},'Throat'],
  ['Chest','Start at your chest.',3,function(){return ppPress(ppEl('.bm-pt[data-bmpart="chest"]'));},'Heart'],
  ['Gut','Start at your gut.',2,function(){return ppPress(ppEl('.bm-pt[data-bmpart="belly"]'));},'Solar']]},
 cone:{nm:'Compass',why:'You swore you would stay calm, and then that email landed. Now see which way you are moving, and take the next step.',
  q:'Which way are you going?',picks:[
  ['Down','Contraction: stress you carry closes you in.','down',function(){return ppPress(ppEl('.cb-hit[data-circ="4"]'));}],
  ['Limbo','Between the two: up, slip, up again.','limbo',function(){return ppPress(ppEl('.cb-hit[data-cs="0"]'))||ppPress(ppEl('.cb-hit[data-circ="1"]'));}],
  ['Up','Expansion: you open out, station by station.','up',function(){return ppPress(ppEl('.cb-hit[data-cs="9"]'));}]]},
 rit:{nm:'Ritual',why:'You brush your teeth half asleep, and somebody had to nag you first. Give the new way a day and a time, until your body just does it.',
  q:'What do you want to set?',picks:[
  ['New ritual','Pick something small, then days and a time.','plus',function(){return ppPress(ppEl('#ritnew'));}],
  ['Morning','Start your day with it.','sun',function(){return ppPress(ppEl('#ritmorn'));}],
  ['Kept today','Done it? Press Kept today.','check',function(){return ppPoint(ppEl('.r9-kept'))||ppPoint(ppEl('.r9-bk'))||ppPoint(ppEl('#ritnew'));}]]},
 /* a ready made journey each, and Start opens it playing. MED_ACT.ready is the
    press the page's own picks make, the care note first on a first play. No
    line here says a sound mends anything */
 jrny:{nm:'Meditative journeys',why:'You lie down tired and your head keeps the meeting going. Pick one, close your eyes, and give your ears something else to follow.',
  q:'Which one now?',picks:[
  ['Sleep','For lying down at night.','moon','sleep'],
  ['Anxious','For when you are wound up.','limbo','anxious'],
  ['Calm','For a quiet few minutes.','rings','calm'],
  ['Work','For the job in front of you.','up','work']].map(function(p){
   return [p[0],p[1],p[2],function(){ if(typeof MED_ACT==='undefined')return false; MED_ACT.ready(p[3]); return true; }]; })},
 know:{nm:'Knowledge base',why:'You know that little drop after saying something not quite true? You already live by laws like that. Here they are, written down.',
  q:'Which laws first?',picks:['Nature','Human Nature','Moral Integrity','Expression'].map(function(n,i){
   return [n,'What each law says, and its opposite.','b'+i,function(){
    var h=ppEl('#kbxl .kbx-sh',n); if(!h)return false;
    if(h.getAttribute('aria-expanded')!=='true')h.click();
    return ppPoint(ppEl('#kbxl .kbx-sh',n)); }]; })},
 sum:{nm:'Summary',why:'\u201cSo, tell me about yourself.\u201d And your mind goes blank. Here is the honest answer on one page, built from what you have told the app.',
  q:'What do you want to see?',picks:[
  ['The bar','What gets through, what is held, what is not built yet.','bar',function(){return ppSum('#sumbody .fmla, #sumbody .sum-hero');}],
  ['Birth details','Signs and numbers from older traditions.','star',function(){return ppSum('#sumstackl .ss-bar');}],
  ['Ask about it','Press SeaQ to talk any of it through.','talk',function(){return ppSum('#sumtalkb');}]]},
 iqp:{nm:'Refine CQ',why:'There is the you in the job interview and the you in traffic. Answer as the second one. Your stories show what is loaded; these answers show how you keep your word.',
  q:'Where do you want to start?',picks:[['Head','3rd Eye',5],['Throat','Throat',4],['Chest','Heart',3],['Gut','Solar',2]].map(function(x){
   return [x[0],'Press 0, never, to 10, every time.',x[2],function(){return ppPress(ppEl('.iqp-stn',x[1]));}]; })},
 ana:{nm:'Analytics',why:'Like that kitchen drawer: you know it is full, you could not say of what. This tips it out, biggest first, so you know where to start.',
  q:'What do you want to open?',picks:[
  ['Masks','The faces you wear. The biggest opens.','mask',function(){return ppPress(ppEl('#ana button.ana-tm-head','Masks'));}],
  ['Domains','Your life outside.','outer',function(){return ppPress(ppEl('#ana button.ana-tm-head','Domains'));}],
  ['Feelings','The nine axes, each with its opposite.','limbo',function(){return ppPress(ppEl('#ana button.ana-tm-head','The nine axes'));}],
  ['Laws','Your word against your actions, law by law.','bar',function(){return ppPress(ppEl('#ana button.ana-tm-head','Laws'));}]]},
 ach:{nm:'Achievements',why:'You remember the one time you lost it and forget the nine times you did not. This page keeps the other list.',
  q:'What are you after?',picks:[
  ['Banners','Each gains a light as you keep at it.','flag',function(){return ppPress(ppEl('#ach .ach-ban'));}],
  ['Circles','Press one for what earns it.','core',function(){return ppPress(ppEl('#ach .ach-ic:not([data-id^="seal:"])'));}],
  ['Seals','Finish a Compass stretch to earn its seal.','star',function(){return ppPress(ppEl('#ach .ach-ic[data-id^="seal:"]'));}]]},
 prac:{nm:'Clients',why:'You have heard \u201cI\u2019m fine\u201d and known there was more. People who said yes share their patterns and practice, so your time starts where they are.',
  q:'What do you want to do?',picks:[
  ['Invite','Send the link. They decide what you see.','plus',function(){return ppPoint(ppEl('[data-pr="invite"], [data-pr="signin"]'));}],
  ['Open one','You see only what they agreed to.','find',function(){return ppPress(ppEl('.pr-client'))||ppPoint(ppEl('[data-pr="invite"], [data-pr="signin"]'));}]]},
 games:{nm:'Games',why:'Put a clock on anything and suddenly you care. These are card games for letting go, for nights when sitting still is not going to happen.',
  q:'Which game?',picks:[
  ['Letting go','Turn a card. Say its line.','cards',function(){return ppDeal('The letting go run');}],
  ['The match','Turn a card. Find its pair.','pair',function(){return ppDeal('The match');}]]}};
/* STORY IS HEARD, NEVER DRAWN: "There should be no text popping up ever on this
   page." Talk opens with one short line (stMic, ui/storyui.js). The page's own
   words are behind the guide button: the circle says them and puts nothing on
   screen */
function ppStorySay(){
 if(guideKey()!=='discover')return false;
 if(!stSafe())stSrcSpeak('Hey. '+PP_PAGES.story.why+' '+SRC_OPEN,{rest:true,kind:'reading'});
 return true; }
var PP_ALT={quest:function(){return !!document.querySelector('.qst-c .qst-k');}};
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
/* the three shortest release lengths and the longest */
function ppDoses(){return REL_DOSES.slice(0,3).concat(REL_DOSES[REL_DOSES.length-1]);}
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
var PP={open:false, key:'', at:'', t:0, watch:0, raf:0, pick:null, back:null, mem:{}, off:{}};
function pagePopKey(){
 if(!PP_PAGES||typeof guideKey!=='function')return '';
 var k=guideKey();
 /* the guide is the whole Avatar's, and the quests keep the card of their own (ppPage) */
 if(k==='avatar'&&typeof AV!=='undefined'&&AV.sub==='quest')k='avatar.quest';
 return PP_PAGES[ppPage(k)]?k:''; }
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
 var d=ppOff(); if(on){ delete d[g]; delete PP.mem[g]; if(g==='field')fgSeenSet(false); } else d[g]=1;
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
/* ---------- the marks and the art ---------- */
var PP_ICO={
 off:'<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',
 show:'<circle cx="12" cy="12" r="8"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
 pen:'<path d="M5 19l1-4L16 5l3 3L9 18z"/>', find:'<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>',
 up:'<path d="M12 19V6M7 11l5-5 5 5"/>', down:'<path d="M12 5v13M7 13l5 5 5-5"/>', limbo:'<path d="M4 9c3-4 5 4 8 0s5 4 8 0M4 16c3-4 5 4 8 0s5 4 8 0"/>',
 grow:'<path d="M12 20v-8M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 10c0-3 3-6 7-6 0 4-3 6-7 6z"/>', drop:'<path d="M12 4c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
 rings:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>', flag:'<path d="M7 20V5M7 5h11l-3 4 3 4H7"/>',
 moon:'<path d="M15 4a8 8 0 1 0 5 11 7 7 0 0 1-5-11z"/>',
 check:'<path d="M5 13l4 4 10-10"/>', plus:'<path d="M12 6v12M6 12h12"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M5.6 18.4l1.5-1.5M16.9 7.1l1.5-1.5"/>',
 l1:'<path d="M7 18v-4"/><path d="M12 18v-1M17 18v-1"/>', l2:'<path d="M7 18v-4M12 18v-8"/><path d="M17 18v-1"/>', l3:'<path d="M7 18v-4M12 18v-8M17 18V6"/>',
 m0:'<circle cx="12" cy="12" r="8"/><path d="M12 12V4M12 12l7-2.5"/>', m1:'<circle cx="12" cy="12" r="8"/><path d="M12 12V4M12 12l6.5 4.5"/>',
 m2:'<circle cx="12" cy="12" r="8"/><path d="M12 12V4M12 12v8"/>', m3:'<circle cx="12" cy="12" r="8"/><path d="M12 12V4M12 12l-7.5-2.5"/>',
 outer:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="4 2.7"/><circle cx="12" cy="12" r="4"/>', core:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
 blocks:'<path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/>',
 b0:'<path d="M12 4l8 14H4z"/>', b1:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-8 13-8 14 0"/>', b2:'<path d="M12 4v16M6 20h12M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z"/>', b3:'<path d="M4 14c2-10 4 8 8-2s4 6 8-2"/>',
 bar:'<path d="M4 10h16v4H4zM10 10v4M15 10v4"/>', star:'<path d="M12 4l2.3 5 5.2.6-3.9 3.6 1.1 5.3-4.7-2.7-4.7 2.7 1.1-5.3L4.5 9.6 9.700 9z"/>',
 talk:'<path d="M5 6h14v10H11l-4 4v-4H5z"/>', mask:'<path d="M4 7c5-3 11-3 16 0 0 7-4 11-8 11S4 14 4 7zM8 10h2M14 10h2"/>',
 cards:'<path d="M5 7h9v13H5zM9 7V4h10v13h-5"/>', pair:'<path d="M4 6h7v12H4zM13 6h7v12h-7z"/>'};
function ppIco(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+PP_ICO[k]+'</svg>';}
/* EACH PAGE'S OWN ART, drawn in the disc, in parts: the part an answer names
   lights and the rest step back. Lines on the dark, white, no colour but the
   seats'. a(i,...) is a part that belongs to answer i */
function ppArtSvg(page){
 var i, n, o='';
 var C=function(x,y,r,more){return '<circle pathLength="1" cx="'+x+'" cy="'+y+'" r="'+r+'"'+(more||'')+'/>';};
 var P=function(d){return '<path pathLength="1" d="'+d+'"/>';};
 var R=function(x,y,w,h){return '<rect pathLength="1" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4"/>';};
 var a=function(k,body){o+='<g data-g="'+k+'">'+body+'</g>';};
 var at=function(r,d){var t=(d-90)*Math.PI/180; return [+(100+r*Math.cos(t)).toFixed(1), +(100+r*Math.sin(t)).toFixed(1)];};
 var arc=function(r,d0,d1){var p=at(r,d0), q=at(r,d1); return P('M'+p+'A'+r+' '+r+' 0 '+(d1-d0>180?1:0)+' 1 '+q);};
 var seats=function(x,y0,step,r){ return [6,5,4,3,2,1,0].map(function(row,j){ return '<circle class="ppa-seat" cx="'+x+'" cy="'+(y0+j*step)+'" r="'+r+'" style="fill:'+INTRO_COL[row]+'"/>'; }).join(''); };
 if(page==='journal'){
  a(0,P('M50 66h100')+P('M50 82h82')+P('M50 98h94')+P('M118 138l30-36 10 8-30 36-13 4z'));
  a(1,R(48,108,34,14)+R(88,108,24,14)+R(48,128,48,14));
  a(2,C(72,156,5)+C(100,46,6)+C(120,30,4)+P('M100 160V150')); }
 else if(page==='avatar'){
  o+=C(100,48,15)+P('M66 168c0-60 10-90 34-90s34 30 34 90')+seats(100,46,18,3.5);
  a(0,P('M150 132V76M140 88l10-12 10 12'));
  a(1,C(46,88,4)+C(52,108,3)+C(42,126,2.5)+C(50,142,2));
  a(2,C(100,104,78,' stroke-dasharray="1"'));
  a(3,P('M140 160v-30h24l-7 8 7 8h-24')); }
 else if(page==='quest'){
  for(i=0;i<7;i++){ var q=at(72,i*360/7); o+=C(q[0],q[1],8); }
  a(0,C(100,100,16)); a(1,C(100,100,30)); a(2,C(100,100,44));
  o+=P('M91 100l7 7 13-14'); }
 else if(page==='quickpg'){
  o+=P('M106 66L82 106h18l-6 30 26-42h-19z')+C(100,100,76,' class="ppa-soft"');
  ppDoses().forEach(function(d,k){ a(k,arc(56+k*7,0,Math.round(d/REL_DOSES[REL_DOSES.length-1]*340))); }); }
 else if(page==='field'){
  var k; var s='';
  for(k=0;k<10;k++)s+=arc(78,k*36+3,k*36+33); a(0,s);
  a(1,C(100,100,18)+C(100,100,6));
  s=''; for(k=0;k<18;k++){ var u=at(46,k*20), v=at(62,k*20+(k%3)*3); s+=P('M'+u+'L'+v); } a(2,s); }
 else if(page==='cone'){
  var d=''; for(i=0;i<5;i++)d+='<ellipse pathLength="1" cx="100" cy="'+(112+i*13)+'" rx="'+(58-i*10)+'" ry="'+(11-i)+'"/>'; a(0,d);
  a(1,P('M36 98c11-10 21 10 32 0s21 10 32 0 21 10 32 0 21 10 32 0'));
  a(2,P('M62 84l18-14 18 6 20-20 20-12')+C(80,70,4)+C(98,76,4)+C(118,56,4)+C(138,44,6)); }
 else if(page==='rit'){
  for(i=0;i<7;i++){ o+=R(36+i*19,52,14,96); }
  a(0,R(36,66,14,18)+R(74,90,14,18)+R(112,66,14,18)+R(150,112,14,18));
  a(1,C(100,34,9)+P('M100 16v5M82 34h5M113 34h5M87 21l4 4M113 21l-4 4'));
  a(2,P('M80 166l12 12 26-24')); }
 else if(page==='know'){
  [[46,52],[104,52],[46,106],[104,106]].forEach(function(q,k){ var x=q[0], y=q[1]; a(k,R(x,y,50,42)+P('M'+(x+10)+' '+(y+15)+'h30')+P('M'+(x+10)+' '+(y+27)+'h20')); }); }
 else if(page==='sum'){
  o+=R(54,38,92,124);
  a(0,R(64,54,72,14)+P('M92 54v14M116 54v14'));
  a(1,P('M100 84l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'));
  a(2,P('M70 130h60v22h-36l-10 8v-8H70z')); }
 else if(page==='iqp'){
  o+=P('M100 34v132')+seats(100,40,20,6);
  [[5,60],[4,80],[3,100],[2,120]].forEach(function(x,k){ a(k,P('M'+(116)+' '+x[1]+'h40')+C(162,x[1],4)+P('M84 '+x[1]+'H44')); }); }
 else if(page==='ana'){
  a(0,R(40,46,66,62)); a(1,R(110,46,50,38)); a(2,R(40,112,44,42)+R(88,112,18,42)); a(3,R(110,88,50,66)); }
 else if(page==='ach'){
  a(0,P('M58 40h26v44l-13-10-13 10z')+P('M116 40h26v44l-13-10-13 10z'));
  a(1,C(62,120,13)+C(100,120,13)+C(138,120,13));
  a(2,C(81,152,13)+C(119,152,13)+P('M75 152l4 4 8-9M113 152l4 4 8-9')); }
 else if(page==='jrny'){
  o+=C(100,100,78,' class="ppa-soft"');
  a(0,P('M112 44a26 26 0 1 0 14 36 22 22 0 0 1-14-36z'));
  a(1,P('M36 108c6-18 10-18 16 0s10 18 16 0 10-18 16 0'));
  a(2,C(136,108,10)+C(136,108,20));
  a(3,P('M70 160h60M84 148h32M96 136h8')); }
 else if(page==='prac'){
  o+=C(100,100,14);
  a(0,C(100,42,10)+P('M100 82V56M93 64l7-8 7 8'));
  a(1,C(52,132,12)+C(148,132,12)+C(100,160,12)+P('M87 107l-25 17M113 107l25 17M100 114v34')); }
 else{
  a(0,R(48,58,48,70)+P('M60 82h24M60 96h18'));
  a(1,R(106,74,48,70)+C(130,109,12)); }
 return '<svg class="ppa" viewBox="0 0 200 200" aria-hidden="true">'+o+'</svg>';}
/* the Body page's art is its own two figures, front and back: the part named
   lights on both, and one ring runs out from it once */
function ppNightArt(c,st){
 var x=c.getContext('2d'), dpr=Math.min(2,window.devicePixelRatio||1), W=c.clientWidth, H=c.clientHeight;
 c.width=W*dpr; c.height=H*dpr;
 var fh=96, k=H*.66/fh;
 var mid=[W*.33,W*.67], top=(H-fh*k)/2;
 var still=typeof rbStill==='function'&&rbStill(), t0=performance.now();
 var draw=function(now){
  var t=still?9:(now-t0)/1000, age=still?9:Math.max(0,(now-st.at)/1000);
  x.setTransform(dpr,0,0,dpr,0,0); x.clearRect(0,0,W,H);
  var rise=Math.min(1,t/1.3); rise=1-Math.pow(1-rise,3);
  [0,1].forEach(function(v){
   var cx=mid[v];
   x.save(); x.translate(cx-(50+bmVX(v))*k,top-BMYA*k); x.scale(k,k);
   var g=x.createLinearGradient(0,BMYA,0,BMYA+fh); g.addColorStop(0,'rgba(120,170,215,.20)'); g.addColorStop(1,'rgba(120,170,215,.05)');
   x.fillStyle=g; x.fill(BMG.body[v]);
   x.lineWidth=1.3/k; x.strokeStyle='rgba(170,215,250,.72)'; x.shadowColor='rgba(120,190,255,.8)'; x.shadowBlur=10*dpr; x.stroke(BMG.body[v]);
   x.restore();
   BMG.places.forEach(function(p){
    if(!bmSolidOn(p,v))return;
    var q=bmAt(p,v), px=cx+(q[0]-50)*k, py=top+(q[1]-BMYA)*k;
    var up=(BMYA+fh-q[1])/fh; if(up>rise)return;
    var hot=st.seat&&Math.abs(q[1]-st.y)<3.6;
    if(hot){
     var on=Math.min(1,age/.5), beat=still?0:Math.sin(age*3.4)*.5+.5, r=(9+4*beat)*on;
     var gl=x.createRadialGradient(px,py,0,px,py,r*1.6); gl.addColorStop(0,st.col); gl.addColorStop(1,'rgba(0,0,0,0)');
     x.globalAlpha=.55*on; x.fillStyle=gl; x.beginPath(); x.arc(px,py,r*1.6,0,7); x.fill();
     x.globalAlpha=1; x.fillStyle=st.col; x.beginPath(); x.arc(px,py,4*on,0,7); x.fill();
     x.fillStyle='#fff'; x.beginPath(); x.arc(px,py,1.6*on,0,7); x.fill();
    } else { x.globalAlpha=st.seat?.4:.75; x.fillStyle='#CFE8FF'; x.beginPath(); x.arc(px,py,1.7,0,7); x.fill(); x.globalAlpha=1; }
   });
  });
  /* one ring runs out from the picked seat on both figures, once */
  if(st.seat&&!still&&age<1.2){ [0,1].forEach(function(v){
   x.globalAlpha=1-age/1.2; x.strokeStyle=st.col; x.lineWidth=2; x.beginPath();
   x.ellipse(mid[v],top+(st.y-BMYA)*k,14+age*60,(14+age*60)*.45,0,0,7); x.stroke(); }); x.globalAlpha=1; }
  x.font='13px Inter, system-ui, sans-serif'; x.textAlign='center'; x.fillStyle='#9DAFC2';
  x.fillText('Front',mid[0],top+fh*k+12); x.fillText('Back',mid[1],top+fh*k+12);
  if(!still&&PP.open)PP.raf=requestAnimationFrame(draw); };
 st.paint=function(){ if(still)draw(0); };
 draw(t0);}
function ppCss(){
 if(document.getElementById('pp-css'))return;
 var s=document.createElement('style'); s.id='pp-css';
 s.textContent=[
  '.pp{position:fixed;inset:0;z-index:88;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;',
  ' background:rgba(6,8,11,.42);opacity:0;transition:opacity var(--t-element,.2s) var(--ease-out,ease)}',
  '.pp.in{opacity:1}',
  /* the card rises in and settles out on the release card's own move */
  '.pp .pp-card{translate:0 12px;transition:translate var(--m-open) var(--m-ease-open)}',
  '.pp.in .pp-card{translate:none}',
  '.pp.out{opacity:0;pointer-events:none;transition:opacity var(--m-close) var(--m-ease-close)}',
  '.pp.out .pp-card{translate:0 8px;transition:translate var(--m-close) var(--m-ease-close)}',
  /* white paper, a thin rounded frame, one dark round instrument with a printed
     scale, and everything on one middle line */
  '.pp-card{position:relative;box-sizing:border-box;width:min(520px,100%);max-height:100%;overflow:auto;padding:32px;display:flex;flex-direction:column;align-items:center;',
  ' text-align:center;border:1px solid var(--edge);border-radius:28px;background:var(--bg,#fff);color:var(--ink);box-shadow:0 30px 80px rgba(20,30,45,.28);font-family:var(--sans)}',
  '.pp-card>*{flex:0 0 auto}',
  '.pp-card:focus,.pp-card:focus-visible{outline:none}',
  '.pp-stage{position:relative;width:min(360px,100%,42vh);aspect-ratio:1;margin:16px 0 32px;border-radius:50%;outline-offset:2px}',
  '.pp-dial{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(90,105,125,.55) 0 .25deg,transparent .25deg 3deg);',
  ' -webkit-mask-image:radial-gradient(closest-side,transparent 95%,#000 96%);mask-image:radial-gradient(closest-side,transparent 95%,#000 96%)}',
  '.pp-disc{position:absolute;inset:10px;border-radius:50%;background:radial-gradient(circle at 50% 46%,#152033 0,#0B0F19 46%,#07080C 100%)}',
  '.pp-art{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}',
  '.ppa{position:absolute;left:10px;top:10px;width:calc(100% - 20px);height:calc(100% - 20px);fill:none;stroke:#CFE8FF;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
  '.ppa>*,.ppa g{opacity:.62;transition:opacity .3s}.ppa .ppa-seat{stroke:none;opacity:1}.ppa .ppa-soft{opacity:.25}',
  '.ppa.on>*,.ppa.on g{opacity:.22}.ppa.on g.lit{opacity:1;stroke:#fff;stroke-width:2.8;filter:drop-shadow(0 0 4px var(--c,#9CC8F0))}.ppa.on .ppa-seat{opacity:.6}',
  '.ppa [pathLength]{stroke-dasharray:1;animation:pp-draw 1s ease-out backwards}@keyframes pp-draw{from{stroke-dashoffset:1}}',
  '.pp-card h2{margin:0 0 16px;font:600 24px/1.2 var(--sans);color:var(--ink);outline:none}',
  '.pp-ask{display:flex;align-items:center;justify-content:center;min-height:48px;margin:0 0 24px;font-size:16px;line-height:1.5;color:var(--mid);text-wrap:balance}',
  '.pp-ask.on{color:var(--ink)}',
  '.pp-picks{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:16px;width:100%;margin-bottom:32px}',
  '.pp-picks button{display:flex;flex-direction:column;align-items:center;gap:8px;min-height:88px;border:0;background:none;padding:0;color:var(--ink);font:500 14px/1.25 var(--sans);cursor:pointer}',
  '.pp-picks i{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;border:1px solid var(--edge-2);color:var(--ink)}',
  '.pp-picks i svg,.pp-ft svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  '.pp-picks i.pp-seat{background:radial-gradient(circle,var(--c) 0 7px,transparent 8px)}',
  '.pp-picks button:hover i{border-color:var(--ink)}',
  '.pp-picks button[aria-pressed="true"]{font-weight:600}',
  '.pp-picks button[aria-pressed="true"] i{background:var(--ink);border-color:var(--ink);color:var(--bg,#fff)}',
  '.pp-picks button[aria-pressed="true"] i.pp-seat{border:2px solid var(--c);background:radial-gradient(circle,var(--c) 0 14px,transparent 15px)}',
  '.pp-ok{width:100%;height:52px;border:0;border-radius:999px;background:var(--ink);color:var(--bg,#fff);font:600 16px var(--sans);cursor:pointer}',
  '.pp-bank{margin:16px 0 0;font-size:13px;line-height:1.35;color:var(--mid);text-wrap:balance}',
  '.pp-x,.pp-ft button{width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--mid);display:flex;align-items:center;justify-content:center;cursor:pointer}',
  '.pp-x{position:absolute;top:16px;right:16px}.pp-ft{position:absolute;left:16px;top:16px;display:flex;z-index:1}',
  '.pp-x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}',
  '.pp-x:hover,.pp-ft button:hover{color:var(--ink)}',
  '.pp button:focus-visible,.pp-stage:focus-visible{outline:2px solid var(--ink);outline-offset:2px}',
  '@media (max-width:600px){.pp-card{padding:32px 24px}.pp-picks{gap:8px}.pp-picks button{font-size:13px}}',
  '@media (prefers-reduced-motion:reduce){.pp{transition:none}.pp .pp-card{transition:none;translate:none}.ppa [pathLength]{animation:none}.ppa>*,.ppa g{transition:none}}',
  'body.rm .pp,body.quiet .pp{transition:none}body.rm .pp .pp-card,body.quiet .pp .pp-card{transition:none;translate:none}body.rm .ppa [pathLength],body.quiet .ppa [pathLength]{animation:none}body.rm .ppa g,body.quiet .ppa g{transition:none}'].join('\n');
 document.head.appendChild(s);}
/* the card a page shows now */
function ppCard(g){
 var c=PP_PAGES[g], on=c&&c.alt&&PP_ALT[g]&&PP_ALT[g]();
 return on?Object.assign({},c,c.alt):c; }
/* open the card for the page on show. asked is the top bar circle's press,
   which is not held to the once or to the list above */
function pagePopOpen(asked){
 var k=pagePopKey(); if(!k||PP.open)return PP.open;
 var g=ppPage(k), W=ppCard(g);
 /* SeaQ's screen: nothing is ever written on it, asked for or not */
 if(g==='story')return false;
 /* once ever by itself (ppTry); the top bar circle brings it back */
 if(g==='field')return fgCard();
 ppCss();
 if(W.body)bmInit();
 var h=document.createElement('div');
 var more=typeof GUIDE!=='undefined'&&!!GUIDE[k]&&gdRows(k).length>0;
 h.id='pgpop'; h.className='pp';
 h.setAttribute('role','dialog'); h.setAttribute('aria-modal','true'); h.setAttribute('aria-labelledby','pp-h');
 var tool=function(a,nm,say,ic){ return '<button type="button" '+a+'="1" aria-label="'+nm+'" data-tip-k="'+nm+'" data-tip="'+say+'">'+ppIco(ic)+'</button>'; };
 h.innerHTML='<div class="pp-card" tabindex="-1">'
  +'<button type="button" class="pp-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
  +'<div class="pp-ft">'+tool('data-ppoff','Turn off for this page','Turn it back on in Settings, Display.','off')
  +(more?tool('data-ppshow','Show me','Walks you round this screen.','show'):'')+'</div>'
  +'<div class="pp-stage" role="img" tabindex="0" aria-label="'+esc(W.nm)+'" data-tip-k="'+esc(W.nm)+'" data-tip="'+esc(W.why)+'">'
  +'<span class="pp-dial" aria-hidden="true"></span><span class="pp-disc" aria-hidden="true"></span>'
  +(W.body?'<canvas class="pp-art" aria-hidden="true"></canvas>':ppArtSvg(g))+'</div>'
  +'<h2 id="pp-h">'+esc(W.nm)+'</h2>'
  +'<p class="pp-ask" id="pp-ask" role="status" aria-live="polite">'+esc(W.q)+'</p>'
  +'<div class="pp-picks" role="group" aria-labelledby="pp-ask">'+W.picks.map(function(p){
    var seat=typeof p[2]==='number';
    return '<button type="button" data-ppq="'+esc(p[0])+'" aria-pressed="false" data-tip-side="top" data-tip-k="'+esc(p[0])+'" data-tip="'+esc(p[1])+'"'+(seat?' style="--c:'+INTRO_COL[p[2]]+'"':'')+'>'
     +(seat?'<i class="pp-seat"></i>':'<i>'+ppIco(p[2])+'</i>')+'<span>'+esc(p[0])+'</span></button>'; }).join('')+'</div>'
  +'<button type="button" class="pp-ok" data-ppok="1">Start</button>'
  +(PP_BANK[g]?'<p class="pp-bank">'+esc(ppBankSay(ppMicOn()))+'</p>':'')
  +'</div>';
 PP.open=true; PP.key=k; PP.back=document.activeElement; PP.pick=null;
 document.body.appendChild(h);
 var st={seat:'',y:0,col:'',at:0,paint:function(){}};
 if(W.body)ppNightArt(h.querySelector('.pp-art'),st);
 var ask=h.querySelector('.pp-ask'), art=h.querySelector('.ppa');
 h.querySelectorAll('[data-ppq]').forEach(function(b,i){ b.onclick=function(){
  var p=W.picks[i]; PP.pick=p;
  h.querySelectorAll('[data-ppq]').forEach(function(o){o.setAttribute('aria-pressed',String(o===b));});
  if(W.body){ st.seat=p[4]; st.y=PMBANDS.filter(function(q){return q.b===p[4];})[0].yp; st.col=INTRO_COL[p[2]]; st.at=performance.now(); st.paint(); }
  else{ art.classList.add('on'); art.style.setProperty('--c',typeof p[2]==='number'?INTRO_COL[p[2]]:'#9CC8F0');
   art.querySelectorAll('g').forEach(function(x){ x.classList.toggle('lit',+x.getAttribute('data-g')===i); }); }
  ask.textContent=p[1]; ask.classList.add('on'); }; });
 var bk=h.querySelector('.pp-bank'); if(bk&&ppMicOn())ppBankAsk(bk);
 h.querySelector('.pp-x').onclick=function(){ pagePopClose(true); };
 /* Start does what the answer said. With none picked it only puts the card
    away, as the button before it did */
 h.querySelector('[data-ppok]').onclick=function(){
  var p=PP.pick; pagePopClose(true);
  if(p)p[3](); };
 h.querySelector('[data-ppoff]').onclick=function(){
  var g=ppPage(PP.key); pagePopClose(true);
  if(pagePopSwitch(g,false)&&typeof status==='function')status('Tips for this page are off. Turn them back on in Settings, Display.'); };
 var show=h.querySelector('[data-ppshow]');
 if(show)show.onclick=function(){ pagePopClose(true); guideOpen(); };
 /* A FINGER LIFTED KEPT THE NAME UP ONLY IF FOCUS DID NOT MOVE: the hold opened a corner symbol's name, the release moved
    focus off the card onto the symbol, and the leaving focus shut the name at once. A press takes no focus; keys still do */
 h.querySelector('.pp-card').addEventListener('mousedown',function(e){e.preventDefault();});
 /* the card takes the focus, not a button, so no held definition opens over it */
 h.querySelector('.pp-card').focus({preventScroll:true});
 if(typeof rbStill==='function'&&rbStill())h.classList.add('in');
 else requestAnimationFrame(function(){ h.classList.add('in'); });
 /* SeaQ can start to speak, or a safety line land, under a card already up: it
    comes down unmarked and the next visit asks again */
 PP.watch=setInterval(function(){ if(pagePopKey()!==PP.key||ppBusy())pagePopClose(false); },300);
 return true;}
/* A card the person shut leaves the way it came. It gives up its id and its
   presses at once, so nothing waits on the fade. A card that has to yield, to
   SeaQ or to whatever landed under it, still goes in the same frame. */
function ppLeave(h,shut){
 var drop=function(){ if(h.parentNode)h.parentNode.removeChild(h); };
 if(!shut||(typeof rbStill==='function'&&rbStill())){ drop(); return; }
 h.removeAttribute('id'); h.setAttribute('aria-hidden','true'); h.removeAttribute('role'); h.inert=true;
 h.classList.remove('in'); h.classList.add('out'); setTimeout(drop,220);}
function pagePopClose(seen){
 if(!PP.open)return;
 PP.open=false; clearInterval(PP.watch);
 cancelAnimationFrame(PP.raf); PP.raf=0;
 var h=document.getElementById('pgpop'); if(h)ppLeave(h,seen);
 if(seen){ PP.mem[ppPage(PP.key)]=1; if(ppPage(PP.key)==='field')fgSeenSet(true); }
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
 if(g&&Date.now()>(PP.quiet||0))PP.t=setTimeout(ppTry,600);}
/* SENT THERE BY A BUTTON, a person came for the thing that sent them, and the
   page's own first card opened on top of it. That arrival asks nothing and
   spends nothing: the card waits for their next plain visit */
function pagePopQuiet(){PP.quiet=Date.now()+2500; if(PP.open)pagePopClose(false); clearTimeout(PP.t);}
function ppTry(){
 var k=pagePopKey();
 if(!k||ppPage(k)!==PP.at)return;
 if(ppDoor()){ PP.t=setTimeout(ppTry,600); return; }
 /* STORY NEVER OPENS ONE BY ITSELF. His ruling: no text ever pops up there.
    The top bar circle, which a person presses, still answers */
 if(PP.at==='story')return;
 if(!guideOn()||PP.mem[PP.at]||!pagePopOn(PP.at)||ppBusy()||(PP.at==='field'&&(fgSeen()||FG.on)))return;
 /* a visit is spent once the card is up, however it comes down */
 pagePopOpen(false);}
if(typeof addEventListener==='function'&&typeof document!=='undefined')addEventListener('keydown',function(e){
 if(!PP.open)return;
 if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); pagePopClose(true); return; }
 if(e.key!=='Tab')return;
 var bs=Array.prototype.slice.call(document.querySelectorAll('#pgpop button, #pgpop .pp-stage'));
 var i=bs.indexOf(document.activeElement), n=bs.length;
 e.preventDefault(); bs[i<0?0:(i+(e.shiftKey?n-1:1))%n].focus();},true);
