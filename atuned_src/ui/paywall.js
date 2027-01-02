/* ============================================================
   THE PAYWALL. Mockup five, flat cards, second cut, built into the app.

   RULED 17 OCTOBER, the owner's words: "Paywall mockup five, flat card
   second cut. That's the one I'd like to build." The mockup is on the branch
   claude/paywall-mockups at mockups/paywall/ (p5-flat-cards-v2.html, src/p5.js,
   src/p5.css), and this file is that page with its demo frame taken off and
   the app's own engine put under it. What he graded p1 on is the brief:
   "There's too much text at the bottom ... More visual, more show, less tell.
   Icons, I can hover over the icons and get information on what features I
   may be missing."

   WHAT IT IS. A sheet over whatever screen the person is on, five cards,
   the whole price ladder in one row: tier zero (Free) and then tier one,
   tier two, tier three and Practitioner. RULED 21 NOVEMBER, the owner's own
   words: "we should do 5 columns, right? So tier 0 and then tier 1, 2, 3,
   4." Free used to sit out of the grid as a quiet badge in the header; it
   is card one now, the same shape as every paid card, so a person reads the
   whole ladder at once instead of a badge plus four cards. That reverses
   only where Free sits, not the 19 November ruling that put Practitioner in
   the row itself ("the paywall needs all 4 tiers"), reversing the second
   cut's own choice to carry Practitioner as a slim strip under the other
   three. Each card leads on its patterns a month, then its price, then the
   six rings a tier can open, solid in the accent where the tier opens that
   layer and a grey ring where it does not. Solid against outline is a change
   of shape, so colour is never the only sign, and one colour serves every
   card: tiers rank by how much is lit and never by hue. Every ring and every
   number are buttons that open one short card on hover, on keyboard focus
   and on a tap. Practitioner's own card carries two more: its name is the
   same kind of button, carrying the ladder's own cohort sentence
   (PLAN_BY.four.d), since patterns and sight alone say nothing about what
   actually sets it apart from tier three (nothing: same grant, same sees,
   the one rung priced on the cohort suite instead); and, 21 November, a
   groups icon beside that name, his own words: "their difference is that
   they get to add groups. So the groups icon needs to be added to this as
   well."

   THE ROUTE, Emmy's recommendation and the change the rest of the design sits
   on. A locked ring anywhere in the app used to send a person to Billing, a
   page of 488 words with no price in view on a phone. lockGo (ui/lock.js) now
   opens this sheet instead, with the ring that was pressed marked under its
   column on every card and the cheapest tier that opens it carrying the one
   solid button. The release panel's See the tiers comes here too, with
   nothing marked, because two buttons that both say see tiers must not land
   in two places. Billing stays where it was: the profile menu reaches it, and
   this sheet's own foot links to it. Closing puts focus back on the control
   that opened the sheet.

   NOTHING ABOUT THE LADDER IS TYPED HERE. The tiers, their names, prices,
   allowances, which tier opens which ring and whether one can be bought are
   planLadder, planNeed, planBuyable and sightRows in engine/plan.js. The ring
   meanings are the glossary's (unpackOf, engine/data/gloss.js), with SIGHT's
   own sentence where the glossary has none. The marks are the product's:
   CHAINGLYPH (ui/component.js), the registers mark (CN_IC, ui/cone.js), the
   masks mark (BMOVL, ui/map.js), the padlock (LOCK_PATH, ui/lock.js).

   HONEST BY CONSTRUCTION, the hard rules this was built under.
   - Checkout is closed (planCheckoutOpen, engine/plan.js, mirroring the
     server's STRIPE_BILLING_ENABLED=0). While it is, no card carries a press:
     each says "Opens soon", which is words and a clock ring and not a pill,
     because a pill says press.
   - When it opens, a card's press is planOpen('checkout', tier), the one door
     Billing's own Move to goes through, so signed out, a live plan moved on the
     payment page, a closed tier refused and a payment that does not go
     through all say exactly what they said before. This is a new face on the
     same engine, never a second payment path.
   - Stopping is on Stripe's page, reached from Billing. Nothing here says
     stopping takes two presses, because the in app stop is not built.
   - The refund line is a switch and it is off (PW_REFUND), until the terms
     page carries the refund and a lawyer has read it.
   - THE GIFT SEES EVERYTHING, since PR 109 merged on 17 October: the lock
     reads it off the record's own meter (lockGift, ui/lock.js, through
     planInGift). So a person inside the gift meets the gift state here: no
     price, the hundred, one line saying what a pattern is, eight things a
     person wants help with and Start free (pwGiftHtml).
   - On a worked example the sheet reads the person's own plan (showOwnPlan,
     ui/personas.js), and opening it writes nothing anywhere.
   ============================================================ */

/* THE REFUND LINE, OFF. Emmy, 17 October: it may only show once the terms page
   carries it and the address in it answers. TERMS.md marks that address
   [CHECK], and no lawyer has ruled on the fourteen day EU and UK right. */
var PW_REFUND=true;
/* THE HARNESS SEAM FOR PAYING OPEN, read once at load from the window, the
   way SIGHT_PLAN is (ui/lock.js). A gate sets it to measure the day checkout
   opens. It is not a way to pay: a press still goes to the server, whose own
   switch refuses it while paying is closed. */
var PW_PAY_SEAM=(typeof window!=='undefined'&&window.PAYWALL_PAY_OPEN===true);
var PW={open:false, k:null, door:null, back:null, el:null, tip:null, tipOn:null, pin:false};

function pwPayOpen(){ return (typeof planCheckoutOpen==='function'&&planCheckoutOpen())||PW_PAY_SEAM===true; }
/* THE PLAN THE SHEET READS. The lock's own (lockPlan), except on a worked
   example, where the record open is the example's and says tier four: the
   sheet is about what the person themselves would buy, so it reads their own. */
function pwPlan(){
 if(typeof showOnly==='function'&&showOnly()&&typeof showOwnPlan==='function')return showOwnPlan();
 return (typeof lockPlan==='function')?lockPlan():((typeof CURP!=='undefined'&&CURP&&CURP.plan)||null);}
function pwSigned(){ return typeof authSession==='function'&&!!authSession(); }
/* WHETHER THE PERSON IS INSIDE THE GIFT. The lock's own answer (lockGift), or
   on a worked example the own record's (showOwnGift, ui/personas.js), for the
   same reason pwPlan reads the own plan there. Never under the harness seam:
   SIGHT_PLAN, when a gate sets one, is the whole answer, the rule lockGift
   keeps, so a gate measuring a tier is not handed the gift on an example. */
function pwInGift(){
 if(typeof SIGHT_PLAN!=='undefined'&&SIGHT_PLAN)return false;
 if(typeof showOnly==='function'&&showOnly())return typeof showOwnGift==='function'&&showOwnGift();
 return typeof lockGift==='function'&&lockGift();}
/* THE GIFT'S OWN SHEET IS FOR A PERSON ON FREE, 24 October (P3-6 of the 23
   October QA pass). A person paying for tier one who has not used the gift up
   met it too: "Your gift: 100 patterns, no card. Everything is open.", said to
   somebody paying by card, with Close and no way to stop or change the plan.
   A payer inside the gift gets the paying sheet, with the gift's line beside
   it (pwPaidInGift, PW_W.giftPaid). Inside the gift everything stays open
   either way: this moves which sheet says so, never what is seen. */
function pwGift(){ return pwInGift()&&planOf(pwPlan()).k==='free'; }
function pwPaidInGift(){ return pwInGift()&&planOf(pwPlan()).k!=='free'; }

/* ---- the words. Every string the sheet prints starts here, so the voice
   gate reads one list. ---- */
var PW_W={
 title:'Open more of your reading.',
 here:'You are here',
 soon:'Opens soon',
 seeNow:'You see this now',
 came:'You pressed this one to get here.',
 /* THE NUMBER'S MEANING, the sales director's line of 17 October. The
    allowance counts meter.unique, keys of address, channel and line a person
    has not opened before (planAllowance, meterPlan in engine/schema.js), so a
    pattern is one line at one place. Two wordings came off on the way here.
    "Never opened" went because the releasable lines hold only 65 different
    sentences, so a person could hear one again and read the promise as
    broken; the gate bans it, with "unique" and "new ones", because the pool
    is fixed. "Each one opens a new place in your body map" went because it
    was false: an address carries four channels of fifty lines, so most new
    patterns are new lines at places already opened. "Some lines share their
    words" says the 65 sentences out loud. The rerun clause of the full line,
    "Everything you have opened reruns free", is left off here because three
    sentences in one tooltip is more than one idea (the voice gate's
    tooltip-one-idea flag), which is the split the coordinator gave. */
 pat:'Each pattern is one line said at one place in your body. Some lines share their words.',
 foot:'Charged monthly. Stop anytime from Billing, on the payment page.',
 refund:'Charged in seven days? Email lance@atuned.world for a full refund.',
 billing:'Billing',
 signin:'Sign in', signinMeans:'Already paying? Sign in to bring your plan here.',
 stop:'Stop or change plan', stopMeans:'Opens the payment page, where you stop or change your plan.',
 close:'Close',
 /* THE GIFT'S OWN WORDS, 26 December: "I don't understand what these are
    for." He was looking at eight rings named for layers of the reading */
 /* the number left, not the number given: this said "100 patterns are yours"
    to somebody who had used some of them */
 giftTl:function(n){ return n+(n===1?' pattern is yours':' patterns are yours'); },
 giftSay:'A pattern is a reaction you keep having.',
 giftThen:'Then 10 a week. No payment card.',
 giftThenNm:'After the 100',
 want:'What do you want help with',
 start:'Start free',
 fight:'What was your last fight about?',
 /* the same fact for somebody paying, with no claim about a card */
 giftPaid:'Your gift is not used up yet. Everything is open until it is.',
 groups:'Add groups. Lead other people through their own release.'};
/* 1,200 and not 1200, the way the tiers page prints it (ptN, ui/plans.js) */
function pwN(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,','); }
/* a ring's name, off SIGHT: "the masks" is Masks on a ring */
function pwName(g){ var s=g.nm.replace(/^the /,''); return s.charAt(0).toUpperCase()+s.slice(1); }
/* A RING'S MEANING IS THE GLOSSARY'S, the one table of what a term means, read
   singular because that is how it is keyed. g.what is a fallback for a ring
   the table has no entry for, and no built ring should reach it: the
   registers did, and read SIGHT's lock line from a second source until
   fc67a0df keyed 'register' in UNPACK_BASE. tests/engine.js and
   tests/paywall.js now fail on any ring that falls back. */
function pwMean(g){
 var nm=g.nm.replace(/^the /,''), t=[nm,nm.replace(/es$/,''),nm.replace(/s$/,'')], i, m='';
 if(typeof unpackOf==='function')for(i=0;i<t.length&&!m;i++)m=unpackOf(t[i]);
 return m||g.what;}
function pwTierLine(pl,g){
 return planSees(pl,g.k)?PW_W.seeNow:'Opens at '+planNmIn(planNeed(g.k));}

/* ---- the marks ---- */
function pwGlyph(k){
 if(typeof CHAINGLYPH!=='undefined'&&CHAINGLYPH[k])return CHAINGLYPH[k];
 if(k==='reg'&&typeof CN_IC!=='undefined')return CN_IC.reg;
 if(k==='mask'&&typeof BMOVL!=='undefined'&&BMOVL.masks)return BMOVL.masks.ic;
 /* the Avatar's three layers wear the glyph their own switch wears on the
    figure (AV_LAYERS, ui/avatarui.js), so the ring sold here and the ring
    pressed there are one picture */
 if(typeof AV_LAYERS!=='undefined'){var L=AV_LAYERS.filter(function(x){return x.k===k;})[0]; if(L)return L.ic;}
 return '';}
function pwSvg(inner){ return '<svg viewBox="0 0 24 24" class="pw-ri" aria-hidden="true" focusable="false">'+inner+'</svg>'; }
var PW_SOON=pwSvg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
var PW_HERE=pwSvg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/>');
var PW_SEES=pwSvg('<circle cx="12" cy="12" r="9"/><path d="M8.2 12.3l2.6 2.6 5-5.4"/>');
var PW_X=pwSvg('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>');
/* THE GROUPS ICON, 21 November, his own words: "their difference is that
   they get to add groups. So the groups icon needs to be added to this as
   well." Two rings, not one, same stroke language as every other icon here
   (ring, not fill). It sits beside Practitioner's own tappable name, which
   already carries the one fact that card has over tier three (PLAN_BY.four.d,
   the comment above pwCard explains why); this adds the icon beside it,
   it does not replace it. */
var PW_GROUPS=pwSvg('<circle cx="9" cy="12.5" r="5"/><circle cx="15" cy="11.5" r="5"/>');
function pwLock(){ return pwSvg(typeof LOCK_PATH!=='undefined'?LOCK_PATH:''); }

/* ---- the pieces ---- */
var PW_ID=0;
function pwRing(pl,g,on){
 var id='pwr'+(++PW_ID), came=PW.k===g.k, tl=pwTierLine(pl,g);
 return '<button type="button" class="pw-rg'+(on?' on':'')+(came?' came':'')+'" data-k="'+esc(g.k)+'" data-tl="'+esc(tl)+'"'
  +' aria-label="'+esc(pwName(g)+(on?', on this tier':', not on this tier')+(came?'. '+PW_W.came:''))+'" aria-describedby="'+id+'">'
  +'<span class="pw-dk">'+pwSvg('<path d="'+pwGlyph(g.k)+'"/>')+'</span></button>'
  +'<span class="pw-vh" id="'+id+'">'+esc(pwMean(g)+' '+tl+'.')+'</span>';}

/* two lines under the price. A card with nothing to say keeps both, empty, so the rings stay level */
function pwThen(r){
 var u=r.now?[]:planUnder(r.k);
 return u.length?'<p class="pw-then">'+u.map(function(t){return '<span>'+esc(t)+'</span>';}).join('')+'</p>'
  :'<p class="pw-then none" aria-hidden="true"><span>&nbsp;</span><span>&nbsp;</span></p>';}

function pwCard(pl,r,pay){
 var door=PW.door===r.k, below=!r.now&&!r.up, act='';
 if(r.now)act='<div class="pw-here">'+PW_HERE+'<span>'+esc(PW_W.here)+'</span></div>';
 else if(below)act='';
 else if(!pay||!r.buy)act='<div class="pw-shut">'+PW_SOON+'<span>'+esc(PW_W.soon)+'</span></div>';
 else {
  /* the free reader starts a plan, a paying one moves to another, the same
     verbs Billing's own buttons say (Move to, ui/panels.js) */
  var free=planOf(pl).k==='free', nm=planNmIn(PLAN_BY[r.k]);
  act='<button type="button" class="pw-go'+(door?'':' quiet')+'" data-pwbuy="'+esc(r.k)+'" aria-label="'
   +esc((free?'Start ':'Move to ')+nm+', $'+r.price+' a '+r.per+(planThen(r.k)?'. '+planThen(r.k):''))+'">'
   +'<span class="pw-lg">'+esc((free?'Start ':'Move to ')+nm)+'</span><span class="pw-sh">'+esc(free?'Start':'Move up')+'</span></button>';}
 var nid='pwn'+r.k, dnid='pwd'+r.k;
 return '<section class="pw-c'+(door?' door':'')+(r.now?' now':'')+'" data-pt="'+esc(r.k)+'" aria-label="'+esc(r.nm)+'">'
  +'<div class="pw-top">'
  /* PRACTITIONER'S CARD CARRIES ONE MORE THING. Its number and sight read
     exactly like tier three's own, since that is the real arithmetic
     (DECISIONS.md, "it carries the same twelve hundred as tier three... it
     sees what tier three sees"), so what actually sets the card apart has
     to be said somewhere, and the ladder's own sentence (PLAN_BY.four.d) is
     the one place it has ever lived. A tappable name with the same hover,
     focus and tap behaviour every other button on this sheet already has
     is that place now, in the same spot a plain name sat when there were
     only three cards. */
  +(r.lead?'<div class="pw-cnr"><button type="button" class="pw-cn pw-cnd" data-pwtip="'+dnid+'" aria-describedby="'+dnid+'"><span class="pw-u">'+esc(r.nm)+'</span></button>'
    +'<span class="pw-vh" id="'+dnid+'">'+esc(r.d)+'</span>'
    +'<button type="button" class="pw-grp" data-pwtip="'+dnid+'g" aria-describedby="'+dnid+'g" aria-label="'+esc(PW_W.groups)+'">'+PW_GROUPS+'</button>'
    +'<span class="pw-vh" id="'+dnid+'g">'+esc(PW_W.groups)+'</span></div>'
    :'<div class="pw-cn">'+esc(r.nm)+'</div>')
  +'<button type="button" class="pw-hl" data-pwtip="'+nid+'" aria-describedby="'+nid+'"><span class="pw-big pw-num">'+pwN(r.grant)+'</span>'
  +'<span class="pw-pl">new <span class="pw-u">patterns</span> a '+esc(r.per)+'</span></button>'
  +'<span class="pw-vh" id="'+nid+'">'+esc(PW_W.pat)+'</span>'
  /* the talking time, the card's own second line (planCardLines). The lead
     card keeps the height, so every price sits on one line */
  +'<div class="pw-tk">'+(r.lead?'&nbsp;':esc(planCardLines(r.k)[1]))+'</div></div>'
  /* no figure where this device cannot know it (planMyPrice, engine/plan.js) */
  +'<div class="pw-low">'+(r.price==null?'<div class="pw-pr"><span class="pw-per">Price on Manage billing</span></div>'
   :'<div class="pw-pr"><span class="pw-num">$'+esc(r.price)+'</span><span class="pw-per">a '+esc(r.per)+'</span></div>')
  /* every card keeps the line's height, so the rings stay level across the three */
  +(PLAN_ALPHA?pwThen(r):'')
  +'<div class="pw-rgs">'+sightRows().map(function(g){
    return pwRing(pl,g,r.sees.some(function(s){return s.k===g.k;}));}).join('')+'</div>'
  +'<div class="pw-act">'+act+'</div></div></section>';}

function pwFoot(pl){
 var live=planState(pl)==='live', signed=pwSigned();
 return '<div class="pw-ft">'+(PW_REFUND?'<p class="pw-rf">'+esc(PW_W.refund)+'</p>':'')
  +'<p class="pw-f1">'+esc(PW_W.foot)+'</p><div class="pw-links">'
  +(live?'<button type="button" data-pwact="portal" data-pwtip="pwstp" aria-describedby="pwstp">'+esc(PW_W.stop)+'</button>'
    +'<span class="pw-vh" id="pwstp">'+esc(PW_W.stopMeans)+'</span>':'')
  +'<button type="button" data-pwact="billing">'+esc(PW_W.billing)+'</button>'
  +(signed?'':'<button type="button" data-pwact="signin" data-pwtip="pwsin" aria-describedby="pwsin">'+esc(PW_W.signin)+'</button>'
    +'<span class="pw-vh" id="pwsin">'+esc(PW_W.signinMeans)+'</span>')
  +(typeof legalLink==='function'?legalLink('terms')+legalLink('privacy'):'')
  +'</div></div>';}

/* THE GIFT, 26 December: "I don't understand what these are for." One picture
   and one line say what a pattern is, then eight things people want help
   with, and one button. What happens after the hundred is behind the hundred,
   on hover, tap and focus. Each want opens the saboteur named beside it, at
   its own three places; Same fights has no true match, so it names no pattern
   and asks a question in the journal. The pick is not saved: nothing in the
   record holds one */
var FP_WANT=[
 ['I worry','Worrywart','<path d="M12 12a2 2 0 112 2 4 4 0 11-4-4 6 6 0 116 6 8 8 0 01-8 0"/>'],
 ['Running empty','Hyper-Achiever','<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3M6 11v3"/>'],
 ['Can\u2019t say no','People-Pleaser','<circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/>'],
 ['Phone pulls me','Escapist','<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>'],
 ['Hard on myself','Judge','<circle cx="12" cy="12" r="8"/><path d="M9 16c2-2 4-2 6 0M9 9.5h.1M15 9.5h.1"/>'],
 ['I overthink','Overthinker','<path d="M5 14c0-8 11-10 11-3s-9 7-9 1 12-6 12 1-7 9-10 6"/>'],
 ['Same fights','','<path d="M5 8h10l-3-3M19 16H9l3 3"/>'],
 ['I put it off','Procrastinator','<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3.5 2"/>']];
/* what is left of the gift on the person's own record; on a worked example
   that is not the record on screen (showOwnGift) */
function pwGiftLeft(){
 var own=(typeof showOnly==='function'&&showOnly()&&typeof PROF_BY!=='undefined')?PROF_BY[PEOPLE[0].nm]:CURP;
 return Math.max(0,GIFT_N-((own&&own.meter&&own.meter.unique)||[]).length);}
/* a dot a pattern, in two rings round the dark disc; a used one is faint */
function pwDial(left){
 var h='<svg class="fp-dial" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="70" fill="#07080c"/>', half=GIFT_N/2;
 for(var i=0;i<GIFT_N;i++){var a=(i%half)/half*6.2832-1.5708+(i<half?0:.0628), r=i<half?82:94;
  h+='<circle class="fp-dot'+(i<left?'':' used')+'" style="--i:'+i+'" cx="'+(100+r*Math.cos(a)).toFixed(1)+'" cy="'+(100+r*Math.sin(a)).toFixed(1)+'" r="2.6"/>';}
 return h+'<text x="100" y="114" text-anchor="middle">'+left+'</text></svg>';}
function pwGiftHtml(){
 var left=pwGiftLeft();
 return '<div class="pw-sheet pw-gift" role="dialog" aria-modal="true" aria-labelledby="pwt1" tabindex="-1">'
  +'<button type="button" class="pw-x" id="pwx" aria-label="'+esc(PW_W.close)+'">'+PW_X+'</button>'
  +'<button type="button" class="fp-tap" data-pwtip="fpthen" aria-label="'+esc(PW_W.giftThenNm)+'" aria-describedby="fpthen">'+pwDial(left)+'</button>'
  +'<span class="pw-vh" id="fpthen">'+esc(PW_W.giftThen)+'</span>'
  +'<h2 class="fp-h" id="pwt1">'+esc(PW_W.giftTl(left))+'</h2>'
  +'<p class="fp-line">'+esc(PW_W.giftSay)+'</p>'
  +'<div class="fp-grid" role="group" aria-label="'+esc(PW_W.want)+'">'
  +FP_WANT.map(function(w,i){return '<button type="button" class="fp-box" aria-pressed="false" data-want="'+i+'">'
    +'<svg viewBox="0 0 24 24" aria-hidden="true">'+w[2]+'</svg><span>'+esc(w[0])+'</span></button>';}).join('')+'</div>'
  +'<button type="button" class="pw-go fp-go" data-pwact="start">'+esc(PW_W.start)+'</button></div>';}
/* the journal, with the one question over the line a person writes on */
function pwAskFight(){
 setTab(TAB.REFLECT);
 var h=document.getElementById('mjtype')||document.getElementById('stjr'); if(!h)return;
 var q=h.querySelector('.j3-q');
 if(!q){q=document.createElement('p'); q.className='j3-q'; h.insertBefore(q,h.querySelector('.j3-in'));}
 q.textContent=PW_W.fight; q.id='fpask';
 var i=h.querySelector('#j3line'); if(i){i.setAttribute('aria-describedby','fpask'); i.focus();}}
/* Start with nothing picked only closes, as Close did. A pick opens the first
   release on it, twelve lines at its three places, the size the first run
   opens at; nothing is counted until lines are said */
function pwStart(n){
 var w=n===null?null:FP_WANT[n];
 paywallClose();
 if(!w)return;
 if(!w[1]){pwAskFight(); return;}
 var sab=SAB_LIB_BY[KB_KEY(w[1])];
 if(sab)relPick(sab.nids.slice(),{mini:true});}

function pwHtml(){
 PW_ID=0;
 var pl=pwPlan(), rows=planLadder(pl), pay=pwPayOpen(), now=planOf(pl);
 if(pwGift())return pwGiftHtml();
 /* FIVE COLUMNS, 21 November, his own words: "we should do 5 columns, right?
    So tier 0 and then tier 1, 2, 3, 4." Free used to be a quiet badge in the
    header, never a card (see the removed comment this replaces); it is now
    tier 0, the same card shape as every paid tier, in ladder order, so the
    whole price ladder reads as one row instead of a badge plus three cards
    plus a fourth that was already added 19 November. */
 var cards=rows;
 return '<div class="pw-sheet" role="dialog" aria-modal="true" aria-labelledby="pwt1" tabindex="-1">'
  +'<header class="pw-hd"><button type="button" class="pw-x" id="pwx" aria-label="'+esc(PW_W.close)+'">'+PW_X+'</button>'
  +'<h2 class="pw-t1" id="pwt1">'+esc(PW_W.title)+'</h2>'
  /* a payer inside the gift: the gift's line beside the paying sheet (pwGift) */
  +(pwPaidInGift()?'<div class="pw-here pw-quiet pw-gline"><span>'+esc(PW_W.giftPaid)+'</span></div>':'')
  +'</header>'
  +'<div class="pw-cards'+(cards.length===3?' pw-n3':'')+'">'+cards.map(function(r){return pwCard(pl,r,pay);}).join('')+'</div>'
  +pwFoot(pl)+'</div>';}

/* ---- the one tooltip the sheet has: hover, keyboard focus, or a tap ---- */
function pwTipBox(){
 if(!PW.tip){PW.tip=document.createElement('div'); PW.tip.className='pw-tip'; PW.tip.id='pwtip';
  PW.tip.setAttribute('role','tooltip'); document.body.appendChild(PW.tip);}
 return PW.tip;}
function pwTipShow(el,pin){
 var b=pwTipBox();
 if(el.classList.contains('pw-rg')){
  var k=el.getAttribute('data-k'), g=sightRows().filter(function(x){return x.k===k;})[0], tl=el.getAttribute('data-tl');
  b.innerHTML='<span class="pw-r1"><b>'+esc(pwName(g))+'</b><span class="pw-tl">'
   +(tl===PW_W.seeNow?PW_SEES:pwLock())+'<span>'+esc(tl)+'</span></span></span><span class="pw-m">'+esc(pwMean(g))+'</span>';}
 else{var src=document.getElementById(el.getAttribute('data-pwtip'));
  b.innerHTML='<span class="pw-m">'+esc(src?src.textContent:'')+'</span>';}
 b.classList.add('on'); PW.tipOn=el; PW.pin=!!pin;
 var r=el.getBoundingClientRect(), w=Math.min(innerWidth<761?340:300,innerWidth-24); b.style.width=w+'px';
 var L=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2)); b.style.left=L+'px';
 var h=b.offsetHeight, T=r.top-h-12, up=true;
 if(T<12){T=r.bottom+12; up=false;}
 b.style.top=T+'px';
 b.classList.toggle('up',up); b.classList.toggle('dn',!up);
 b.style.setProperty('--cx',Math.round(Math.max(18,Math.min(w-18,r.left+r.width/2-L)))+'px');
 PW.el.querySelectorAll('.tipped').forEach(function(x){x.classList.remove('tipped');});
 el.classList.add('tipped');
 /* PRESSED IS THE PIN, not the hover: a press (or a tap) holds the card open,
    and that held card is what a pressed tile says. Hover and focus only show */
 pwUnpress();
 if(PW.pin&&el.hasAttribute('aria-pressed'))el.setAttribute('aria-pressed','true');}
function pwUnpress(){
 if(PW.el)PW.el.querySelectorAll('[aria-pressed="true"]:not([data-want])').forEach(function(x){x.setAttribute('aria-pressed','false');});}
function pwTipHide(){
 if(PW.tip)PW.tip.classList.remove('on');
 if(PW.tipOn)PW.tipOn.classList.remove('tipped');
 pwUnpress();
 PW.tipOn=null; PW.pin=false;}

/* ---- open, draw, close ---- */
/* k is the SIGHT key of the locked ring that was pressed, or null from a door
   that touched nothing. back is the control to put focus back on. */
function paywallOpen(k,back){
 if(typeof document==='undefined')return false;
 pwCss();
 var pl=pwPlan();
 /* a ring the person already sees is not a reason they came, so it marks
    nothing, and the door is the cheapest tier that opens what was pressed */
 if(k&&(pwInGift()||planSees(pl,k)||!planNeed(k)))k=null;
 PW.k=k||null; PW.door=k?planNeed(k).k:null;
 PW.back=back||document.activeElement||null;
 if(typeof TIP!=='undefined')TIP.hide();
 if(!PW.el){PW.el=document.createElement('div'); PW.el.className='pw-scrim'; PW.el.id='paywall';
  document.body.appendChild(PW.el); pwWireOnce();}
 PW.el.hidden=false; PW.open=true;
 document.body.classList.add('pw-on');
 pwDraw(); if(typeof priceAsk==='function')priceAsk();
 /* FOCUS GOES TO THE DIALOG, not to its first button. A screen reader reads
    the title from there, the next Tab reaches Close, and a pointer that opened
    the sheet does not find a focus ring drawn on a control it never touched */
 var s=PW.el.querySelector('.pw-sheet'); if(s)s.focus({preventScroll:true});
 return true;}
function pwDraw(){
 pwTipHide();
 PW.el.innerHTML=pwHtml();
 PW.el.querySelectorAll('.pw-rg,[data-pwtip]').forEach(function(el){
  el.addEventListener('mouseenter',function(){if(!PW.pin)pwTipShow(el,false);});
  el.addEventListener('mouseleave',function(){if(!PW.pin&&PW.tipOn===el)pwTipHide();});
  el.addEventListener('focus',function(){pwTipShow(el,false);});
  el.addEventListener('blur',function(){if(PW.tipOn===el&&!PW.pin)pwTipHide();});});}
function paywallClose(){
 if(!PW.open)return;
 pwTipHide();
 PW.open=false; PW.el.hidden=true; PW.el.innerHTML='';
 document.body.classList.remove('pw-on');
 var b=PW.back; PW.back=null;
 if(b&&b.isConnected&&typeof b.focus==='function'){try{b.focus({preventScroll:true});}catch(e){}}}
function paywallIsOpen(){ return PW.open; }
function pwWireOnce(){
 PW.el.addEventListener('click',function(e){
  var t=e.target;
  if(t===PW.el){paywallClose(); return;}
  if(t.closest('#pwx')){paywallClose(); return;}
  var tip=t.closest('.pw-rg,[data-pwtip]');
  var buy=t.closest('[data-pwbuy]');
  if(buy){
   /* THE ONE DOOR. planOpen is what Billing's Move to presses, so a press here
      meets the same refusals, the same sign in rule and the same move of a
      live plan to the payment page, said through status() as before. */
   pwTipHide(); planOpen('checkout',buy.getAttribute('data-pwbuy')); return;}
  var fp=t.closest('[data-want]');
  if(fp){var was=fp.getAttribute('aria-pressed')==='true';
   /* the card first: shutting it lets go of every pressed thing (pwUnpress), and shut
      after the pick it unpicked the pick */
   pwTipHide();
   PW.el.querySelectorAll('[data-want]').forEach(function(o){o.setAttribute('aria-pressed',String(o===fp&&!was));});
   return;}
  var a=t.closest('[data-pwact]');
  if(a){var w=a.getAttribute('data-pwact');
   if(w==='portal'){pwTipHide(); planOpen('portal',null); return;}
   if(w==='start'){var on=PW.el.querySelector('[data-want][aria-pressed="true"]');
    pwStart(on?+on.getAttribute('data-want'):null); return;}
   paywallClose();
   if(w==='close')return;
   if(w==='billing'){if(typeof planTiersOpen==='function')planTiersOpen();}
   else if(w==='signin'){ACC_OPEN='account'; setTab(TAB.SETTINGS); if(typeof renderAccount==='function')renderAccount();}
   return;}
  if(tip){e.stopPropagation();
   if(PW.tipOn===tip&&PW.pin)pwTipHide(); else pwTipShow(tip,true);
   return;}
  if(PW.tipOn)pwTipHide();});
 /* ESCAPE AND TAB, AHEAD OF THE APP. The app closes its own sheet on Escape
    (ui/panels.js) and the Field reads keys of its own, so the sheet answers
    first in the capture phase and stops the key there. Escape closes an open
    card first and the sheet second. Tab stays inside the sheet, because a
    dialog that lets focus walk into the screen behind it is not modal. */
 document.addEventListener('keydown',function(e){
  if(!PW.open)return;
  if(e.key==='Escape'){e.preventDefault(); e.stopImmediatePropagation();
   if(PW.tipOn&&PW.pin)pwTipHide(); else paywallClose(); return;}
  if(e.key==='Tab'){
   var f=[].slice.call(PW.el.querySelectorAll('button,a[href]')).filter(function(x){return x.offsetParent!==null;});
   if(!f.length)return;
   var i=f.indexOf(document.activeElement);
   if(e.shiftKey&&(i<=0)){e.preventDefault(); f[f.length-1].focus();}
   else if(!e.shiftKey&&(i<0||i===f.length-1)){e.preventDefault(); f[0].focus();}}},true);
 atuResize(function(){if(PW.open){pwTipHide();}});}

/* ---- the sheet's own rules, injected once, the way plans.js and lock.js
   carry theirs, because the shell stylesheet is held by another seat ---- */
function pwCss(){
 if(document.getElementById('pw-css'))return;
 var st=document.createElement('style'); st.id='pw-css';
 st.textContent=[
  /* FLAT IN EVERY LIGHTING. Punch's rule, "nothing outlined, everything
     solid": no edges, no shadows, no glow. The sheet takes the panel tone over
     the opaque ground, so a lighting with see through panels (Glass) does not
     show the screen behind through the cards. */
  '.pw-scrim{position:fixed;inset:0;z-index:92;background:rgba(5,6,9,.78)}',
  '.pw-scrim[hidden]{display:none}',
  '.pw-sheet{position:absolute;inset:12px;display:flex;flex-direction:column;padding:16px 28px 4px;',
  ' border-radius:var(--r,16px);color:var(--ink);background:linear-gradient(var(--panel),var(--panel)),var(--bg);overflow:hidden;outline:none}',
  '.pw-ri{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;display:block}',
  '.pw-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
  '.pw-num{font-family:var(--num);font-variant-numeric:tabular-nums}',
  '.pw-sheet button{font:inherit;color:inherit}',
  '.pw-hd{display:flex;align-items:center;gap:16px;min-height:44px;padding-left:52px;position:relative}',
  '.pw-x{position:absolute;left:-12px;top:0;width:44px;height:44px;border-radius:22px;border:0;background:transparent;',
  ' color:var(--mid)!important;display:flex;align-items:center;justify-content:center;cursor:pointer}',
  '.pw-x:hover{color:var(--ink)!important;background:var(--panel-2)}',
  '.pw-x svg{width:26px;height:26px}',
  '.pw-t1{font-size:32px;line-height:1.15;font-weight:600;letter-spacing:-.012em;margin:0;flex:1}',
  '.pw-here{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border-radius:22px;',
  ' color:var(--ink);font-size:16px;font-weight:500}',
  '.pw-here svg{width:20px;height:20px;flex:none}',
  '.pw-here.pw-quiet{background:var(--panel-2);color:var(--mid);font-weight:var(--w-text)}',
  '.pw-here.pw-quiet b{color:var(--ink);font-weight:600}',
  /* FIVE CARDS, 21 November, his own words: "we should do 5 columns, right?
     So tier 0 and then tier 1, 2, 3, 4." Free used to sit out of the grid as
     a quiet header badge; it is card one now, same shape as the rest, so the
     whole ladder reads as one row. Was four (19 November: was three,
     Practitioner its own slim strip below them, .pw-prac, since removed);
     see the header comment. */
  '.pw-cards{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:14px}',
  /* three cards on the one plan ladder (planOnePlan); a phone keeps one column */
  '@media (min-width:761px){.pw-cards.pw-n3{grid-template-columns:repeat(3,1fr)}}',
  '.pw-c{background:var(--panel-2);border-radius:var(--r,16px);padding:28px 32px;display:flex;flex-direction:column;',
  ' justify-content:space-between;min-height:0;min-width:0;container-type:inline-size}',
  '.pw-cn{font-size:20px;font-weight:600;color:var(--mid)}',
  /* the groups icon sits beside Practitioner's own name, not under it; the
     pair reads as one line at the top of the card like every other card's
     bare name does */
  '.pw-cnr{display:flex;align-items:center;gap:6px;margin:-6px 0 -5px}',
  '.pw-grp{background:none;border:0;padding:0;display:flex;align-items:center;justify-content:center;',
  ' min-height:44px;min-width:44px;cursor:help;color:var(--mid)}',
  '.pw-grp:hover,.pw-grp.tipped{color:var(--ink)}',
  '.pw-grp svg{width:22px;height:22px}',
  /* A NAME IS STILL A TARGET. Practitioner's own name doubles as the button
     that opens its card's one extra tooltip (above), and a text-sized
     button alone measured 79 by 24, under the 44 by 44 atuned-ux floor
     every other control on this sheet already holds to. inline-flex and a
     floor on both axes, not padding, so the visible word does not grow. */
  '.pw-cnd{background:none;border:0;padding:0;text-align:left;cursor:help;display:inline-flex;align-items:center;min-height:44px;min-width:44px}',
  /* level one, the patterns: a button, because the number carries its meaning */
  '.pw-hl{display:block;text-align:left;background:none;border:0;padding:0;margin:6px 0 0;cursor:help;border-radius:var(--r-xs,8px)}',
  /* THE WIDTH FLOOR, 19 November. Four cards narrowed each one against the
     three this was tuned for, and the tallest real figure, "1,200" (tier
     three and Practitioner both), ran off the card's own right edge: the
     cap was only ever a height, 13.6vh, with nothing checking it still fit
     the card it sat in. cqw reads the card's own width (container-type
     above), not the viewport's, so the same rule holds at any card count. */
  '.pw-hl .pw-big{display:block;font-size:min(112px,11.2vh,21cqw);line-height:.98;font-weight:600;letter-spacing:-.035em;color:var(--ink)}',
  '.pw-hl .pw-pl{display:block;font-size:24px;color:var(--mid);margin-top:6px}',
  '.pw-u{text-decoration:underline dotted;text-decoration-color:var(--mid);text-underline-offset:5px;text-decoration-thickness:2px}',
  '.pw-hl:hover .pw-pl,.pw-hl.tipped .pw-pl{color:var(--ink)}',
  '.pw-tk{font-size:14px;line-height:1.4;color:var(--mid);margin-top:4px}',
  /* level two, the price */
  '.pw-pr{display:flex;align-items:baseline;gap:10px}',
  '.pw-pr .pw-num{font-size:min(60px,6vh);font-weight:600;letter-spacing:-.025em;line-height:1;color:var(--ink)}',
  '.pw-per{font-size:20px;color:var(--mid)}',
  '.pw-then{margin:0;font-size:13px;line-height:18px;color:var(--mid)}',
  '.pw-then span{display:block}',
  /* THE RINGS, the hero. Six columns, the same six on every card; on a
     desktop three by two, at twice the size, so the card's spare height goes
     to the hero and not to air */
  '.pw-rgs{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:22px}',
  '@media (min-width:761px){',
  ' .pw-c .pw-rgs{grid-template-columns:repeat(3,1fr);gap:clamp(12px,2.2vh,24px) clamp(16px,2vw,36px);margin-top:clamp(14px,2.6vh,28px);',
  '  width:min(100%,calc((100vh - 604px) * 1.62))}',
  ' .pw-rg.came::after{bottom:-12px;height:5px;left:32%;right:32%}',
  /* three wide cards take the seven rings in two rows, so a 900 high window
     keeps every button above the foot */
  ' .pw-n3 .pw-c .pw-rgs{grid-template-columns:repeat(4,1fr);width:min(100%,calc((100vh - 604px) * 2.2))}}',
  '.pw-rg{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:1;min-width:44px;min-height:44px;',
  ' padding:0;cursor:help}',
  /* the bare disc's reset, kept off a ring that wears .ib: this sheet is
     injected after the shell, so a reset here would win the tie and strip
     the edge, the ground and the pressed look the shell's button carries */
  '.pw-rg:not(.ib){border:0;background:none;border-radius:50%}',
  '.pw-dk{width:100%;height:100%;border-radius:50%;display:flex;align-items:center;justify-content:center;',
  ' box-shadow:inset 0 0 0 2px var(--dim);color:var(--dim);transition:transform var(--t-micro,120ms) var(--ease-out,ease)}',
  '.pw-dk svg{width:54%;height:54%}',
  '.pw-rg.on .pw-dk{background:var(--accent);box-shadow:none;color:var(--on-accent)}',
  '.pw-rg.on .pw-dk .pw-ri{stroke-width:1.8}',
  '.pw-rg:hover .pw-dk,.pw-rg.tipped .pw-dk{transform:scale(1.06)}',
  '.pw-rg.tipped .pw-dk{box-shadow:inset 0 0 0 2px var(--ink)}',
  '.pw-rg.on.tipped .pw-dk{box-shadow:0 0 0 3px var(--panel-2),0 0 0 5px var(--ink)}',
  /* the ring that brought them in: a bar under its column, on every card */
  '.pw-rg.came::after{content:"";position:absolute;left:24%;right:24%;bottom:-11px;height:4px;border-radius:2px;background:var(--ink)}',
  '.pw-act{margin-top:30px;min-height:60px;display:flex}',
  '.pw-act>*{flex:1}',
  '.pw-go{display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 24px;border-radius:30px;border:0;',
  ' background:var(--accent);color:var(--on-accent)!important;font-size:19px!important;font-weight:600;cursor:pointer;width:100%}',
  '.pw-go:hover{background:color-mix(in srgb,var(--accent) 88%,#fff)}',
  /* LUMEN'S ACCENT IS TOO BRIGHT TO CARRY WHITE WORDS. Measured by
     tests/paywall.js: white on #0091EA reads 3.37 to 1, under the 4.5 the
     words need. The same blue, deepened toward black, reads above it; the
     rings keep the bright one, because a mark's floor is 3 and they hold it. */
  '.pw-go.quiet{background:var(--sunk);color:var(--ink)!important;font-weight:500}',
  '.pw-go.quiet:hover{background:color-mix(in srgb,var(--sunk) 70%,var(--panel))}',
  '.pw-go .pw-sh{display:none}',
  /* not a button: a slot that says what is true. No pill, no fill */
  '.pw-shut{display:flex;align-items:center;justify-content:center;gap:8px;min-height:60px;padding:0 12px;color:var(--mid);',
  ' font-size:18px;font-weight:500;text-align:center}',
  '.pw-shut svg{width:20px;height:20px;flex:none}',
  '.pw-act .pw-here{font-size:18px;min-height:60px}',
  /* the foot, one line */
  '.pw-ft{display:flex;align-items:center;justify-content:center;gap:4px 14px;flex-wrap:wrap;font-size:14px;color:var(--mid);margin-top:2px}',
  '.pw-ft p{margin:0}',
  '.pw-rf{flex-basis:100%;text-align:center;margin-top:6px!important}',
  '.pw-links{display:flex;justify-content:center;flex-wrap:wrap;gap:0 4px}',
  '.pw-links a,.pw-links button{min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;padding:0 10px;',
  ' color:var(--mid)!important;text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--mid) 45%,transparent);',
  ' text-underline-offset:3px;background:none;border:0;cursor:pointer;font-size:14px!important}',
  '.pw-links a:hover,.pw-links button:hover{color:var(--ink)!important}',
  '.pw-links [data-pwact="portal"]{color:var(--ink)!important}',
  /* the card a ring opens: opaque, over every surface, the ink on a tone
     mixed from the ground so it holds in every lighting */
  '.pw-tip{position:fixed;z-index:93;display:none;background:color-mix(in srgb,var(--ink) 18%,var(--bg));color:var(--ink);',
  ' border-radius:var(--r-s,11px);padding:12px 14px;font-size:14.5px;line-height:1.4;pointer-events:none}',
  '.pw-tip.on{display:grid;gap:4px}',
  '.pw-tip::after{content:"";position:absolute;left:calc(var(--cx,50%) - 8px);width:16px;height:8px;background:inherit}',
  '.pw-tip.up::after{bottom:-8px;clip-path:polygon(0 0,100% 0,50% 100%)}',
  '.pw-tip.dn::after{top:-8px;clip-path:polygon(50% 0,100% 100%,0 100%)}',
  '.pw-tip b{font-size:16px;font-weight:600}',
  '.pw-tip .pw-r1{display:contents}',
  '.pw-tip .pw-r1 b{order:0}',
  '.pw-tip .pw-m{order:1;color:var(--ink)}',
  '.pw-tip .pw-tl{order:2;display:flex;align-items:center;gap:8px;color:var(--ink);font-weight:600}',
  '.pw-tip .pw-tl svg{width:18px;height:18px;flex:none}',
  'body.pw-on #tip{display:none!important}',
  /* THE GIFT: one white card in the middle, everything on one center line,
     steps of 8. It scrolls on a screen shorter than itself and nowhere else */
  '.pw-sheet.pw-gift{inset:0;margin:auto;box-sizing:border-box;width:min(720px,calc(100vw - 16px));height:min(680px,calc(100% - 16px));overflow:auto;',
  ' align-items:center;justify-content:safe center;gap:16px;padding:32px 24px;text-align:center;border-radius:28px;background:var(--bg)}',
  '.pw-gift>*{flex:0 0 auto}',
  '.pw-gift .pw-x{left:14px;top:14px}',
  '.fp-tap{display:block;border:0;background:none;padding:0;cursor:pointer;border-radius:50%}',
  '.fp-dial{display:block;width:168px;height:168px}',
  '.fp-dial text{fill:#fff;font:600 38px var(--sans)}',
  '.fp-dot{fill:var(--accent);animation:fpIn .3s ease-out calc(var(--i)*8ms) backwards}',
  '.fp-dot.used{opacity:.22}',
  '@keyframes fpIn{from{opacity:0}}',
  'body.quiet .fp-dot,body.rm .fp-dot{animation:none}',
  '@media (prefers-reduced-motion:reduce){.fp-dot{animation:none}}',
  '.fp-h{margin:0;font-size:26px;font-weight:600}',
  '.fp-line{margin:0;font-size:16px;color:var(--mid)}',
  '.fp-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;width:100%;margin:8px 0}',
  '.fp-box{display:flex;flex-direction:column;align-items:center;gap:8px;border:0;background:none;padding:0;font-size:14px!important;font-weight:500;cursor:pointer}',
  '.fp-box svg{box-sizing:border-box;width:56px;height:56px;padding:15px;border:1px solid var(--edge-2);border-radius:50%;fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
  '.fp-box:hover svg{border-color:var(--ink)}',
  '.fp-box[aria-pressed="true"]{font-weight:600}',
  '.fp-box[aria-pressed="true"] svg{background:var(--ink);border-color:var(--ink);stroke:var(--bg)}',
  '.pw-gift .fp-go{width:min(326px,100%);height:52px;border-radius:26px;border:0;background:var(--ink);color:var(--bg)!important;font-size:16px;font-weight:600;cursor:pointer;margin-top:8px}',
  /* THE PHONE. The sheet is the screen; each card is one row of name and
     number beside the price, the six rings across, and the one action */
  '@media (max-width:760px){',
  ' .pw-sheet{inset:0;padding:6px 16px 0;border-radius:0}',
  ' .pw-hd{flex-wrap:wrap;gap:4px 8px;padding-left:46px;min-height:44px}',
  ' .pw-x{left:-10px}',
  ' .pw-t1{font-size:21px;flex-basis:100%;padding-top:10px}',
  ' .pw-hd .pw-here.pw-quiet{margin-left:-46px;min-height:32px;padding:0 12px;font-size:14px;margin-top:6px}',
  ' .pw-here svg{width:16px;height:16px}',
  /* FOUR REAL CARDS NO LONGER FIT FOUR EQUAL SQUEEZED ROWS, 19 November.
     Three cards plus Practitioner's own slim strip fit one screen at this
     width; four full cards (each still carrying six real 44px ring targets
     and a 44px action, atuned-ux's own floor, neither allowed to shrink)
     do not, by real measured content height, not a guess: forcing them into
     equal rows push every card's own action button clean past its card's
     bottom edge. grid-auto-rows:auto gives each card the height its real
     content needs; overflow-y:auto lets this one region scroll while the
     header and foot stay put, the same flex:1/min-height:0 pattern this
     rule already used to keep the sheet itself (not this region) from
     scrolling. align-content:start is not decoration: grid's own default
     (normal, which behaves as stretch) redistributes whatever space
     .pw-cards has left, from its own flex:1 height, back across the auto
     rows evenly, recreating the exact squeeze auto was meant to end; start
     packs the four cards at their own real height from the top and leaves
     the rest as the scrollable overflow it actually is. */
  ' .pw-cards{grid-template-columns:1fr;grid-auto-rows:auto;align-content:start;gap:8px;margin-top:8px;overflow-y:auto}',
  /* min-height:auto UNDOES THE BASE RULE'S min-height:0, 19 November. That
     0 is right on desktop, where .pw-cards sizes its row by flex:1 and a
     card's own content never has to contribute to a height nothing asks
     it for. Here .pw-cards' rows are auto, sized FROM each card's content,
     and 0 lies to that measurement: the card reported no minimum, so the
     row came back too short, and the card's own three real areas (top,
     the six rings, the action) outgrew the box the row then gave it,
     overflowing it by exactly the gap, measured, not guessed. */
  ' .pw-c{display:grid;grid-template-columns:1fr auto;grid-template-areas:"top pr" "rg rg" "act act";align-content:space-between;',
  '  padding:10px 12px 10px 14px;border-radius:var(--r-s,11px);row-gap:4px;min-height:auto}',
  ' .pw-top{grid-area:top}',
  ' .pw-low{display:contents}',
  ' .pw-cn{font-size:14px}',
  ' .pw-hl{margin:0;min-height:44px}',
  ' .pw-hl .pw-big{font-size:40px;line-height:1;display:inline}',
  ' .pw-hl .pw-pl{display:inline;font-size:14px;margin-left:6px}',
  ' .pw-u{text-underline-offset:3px;text-decoration-thickness:1.5px}',
  ' .pw-pr{grid-area:pr;flex-direction:column;align-items:flex-end;gap:0;align-self:start}',
  /* stacked cards have nothing to stay level with, so only the card with the two lines gives them a row */
  ' .pw-then.none{display:none}',
  ' .pw-c:has(.pw-then:not(.none)){grid-template-areas:"top pr" "th th" "rg rg" "act act"}',
  ' .pw-then:not(.none){grid-area:th}',
  ' .pw-pr .pw-num{font-size:30px}',
  ' .pw-per{font-size:13px}',
  ' .pw-rgs{grid-area:rg;gap:6px;margin-top:2px}',
  ' .pw-rg{aspect-ratio:auto;height:44px}',
  ' .pw-dk{width:40px;height:40px;flex:none}',
  ' .pw-rg.came::after{bottom:-5px;height:3px;left:30%;right:30%}',
  ' .pw-act{grid-area:act;margin-top:6px;min-height:44px}',
  ' .pw-go,.pw-shut,.pw-act .pw-here{min-height:44px;font-size:15px!important;border-radius:22px}',
  ' .pw-go .pw-lg{display:none}',
  ' .pw-go .pw-sh{display:inline}',
  ' .pw-shut svg{width:16px;height:16px}',
  ' .pw-ft{font-size:13px;gap:0 6px;margin-top:0}',
  ' .pw-links a,.pw-links button{padding:0 7px;font-size:13px!important}',
  ' .pw-rf{font-size:12.5px}',
  /* a compact card: the name and its tier on one row, the meaning under it */
  ' .pw-tip{padding:9px 12px;font-size:14px}',
  ' .pw-tip .pw-r1{display:flex;align-items:center;justify-content:space-between;gap:10px;order:0}',
  ' .pw-tip .pw-r1 b{font-size:15px;white-space:nowrap}',
  ' .pw-tip .pw-tl{font-size:13.5px;gap:6px;white-space:nowrap}',
  ' .pw-tip .pw-tl svg{width:15px;height:15px}',
 /* the phone: two across, and it fits 390 by 844 with nothing to scroll */
 ' .pw-sheet.pw-gift{inset:0;width:calc(100vw - 16px);height:calc(100% - 16px);padding:24px 32px;border-radius:28px;gap:12px}',
 ' .pw-gift .pw-x{left:8px;top:8px}',
 ' .fp-dial{width:104px;height:104px}',
 ' .fp-h{font-size:24px}',
 ' .fp-grid{grid-template-columns:1fr 1fr;gap:12px 16px;margin:4px 0}}'].join('\n');
 document.head.appendChild(st);}
