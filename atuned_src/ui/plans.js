/* ============================================================
   THE TIERS, SIDE BY SIDE. Round NZ: "We need to prioritize the
   paywall story."

   The Billing section said which tier a person is on and offered one
   button, the next rung up. Nothing in the product laid the ladder
   out, so a person deciding whether to pay was deciding about one
   line of prose. This is the ladder, read off engine/plan.js and
   nothing else, with a press on every rung above the one in force.

   WHERE IT LIVES. Under Billing, in the account area, directly below
   "Your plan", because that is where a person already goes to change
   what they pay, and a second surface for the same decision would be
   two answers to one question. It is reached three ways:

     Settings, Billing                    the standing route
     the release panel, when spent        "See the tiers", which opens
                                          Billing at this group. This is
                                          the moment of decision: a
                                          person who has just picked
                                          what to release and has
                                          nothing left to open it with.
     Account, signed out                  unchanged, it is the sign in

   Before this, the release panel's button said "Open settings" and
   landed on whichever account section was last open, the sign in form
   by default, which is the one screen in the product that says
   nothing about a plan.

   WHAT IT MAY SHOW. Two things move between rows, and the owner ruled
   the second on 1 October ("The upgrades page ... shows them which tier
   they currently have, and then shows you the benefits of going to the
   other tiers"): how much new ground opens, and how far up the chain a
   person can see. What every tier gets is said once, across the top, the
   whole width of the group. Above it sits the tier the person is on and
   what that shows them and what it does not. Each row then says what it
   unlocks, read off SIGHT in engine/plan.js through planAdds, so this file
   types no tier and no rung. The bar on each row is the ground drawn, so
   volume is a shape before it is a sentence.

   WHAT IT MAY NOT. No badge naming a tier as popular, no struck
   price, no count of anything running down, no tier pre-selected.
   A person on a tier sees it marked as the one they are on, which is
   a fact about their record. A press goes through planOpen, the same
   seam the "Move to" button uses, so a press here and a press there
   do exactly the same thing.
   ============================================================ */

/* NOTHING ELSE CHANGES CAME OFF TWO ROWS on 1 October: it was true while sight
   was not for sale and is false now that a tier changes what a person sees.
   The row says what it unlocks on its own line, ptSees below. */
/* the per-month figure a bar is drawn against. Free is a week of ten, so a
   month of it is forty, by the same four-week month plan.js reads. */
function ptMonthly(r){ return r.per==='week'?r.grant*4:r.grant; }

/* THE ONE LINE A ROW SAYS ABOUT ITSELF. Each one is checked against the
   arithmetic it describes: free banks (planAllowance, "FREE BANKS"), tier
   one's line is planWorth's own, two and three are multiples of tier one's
   grant, and four is the cohort lead suite at tier three's grant. */
function ptLine(r){
 var one=PLAN_BY.one.grant;
 if(r.k==='free')return 'What you do not spend carries over, week to week, until there is enough for a run.';
 if(r.k==='one')return planWorth(r.grant);
 /* "GRANTS A LEAD SIGHT" WAS TEAM SHORTHAND, and the owner said he did not know
    what sight meant here, so a customer would not either. The fact is the
    consent rule CLAUDE.md sets for a practitioner: nothing crosses until that
    person says yes, and they can take it back. LEAD_SEES is part of a reading
    and not all of it, so the line says part. */
 /* CLOSED UNTIL BUILT, round RB. The line said what the suite does in the
    present tense on a row with a ninety nine dollar press, and none of it
    existed. A closed rung says what it will add, that it is not built, and
    the consent rule it will open under, as a promise about then. */
 if(r.lead&&!r.buy)return 'Not open yet. It will add the cohort lead suite to tier three: tools to '
  +'manage profiles, build rituals and build accountability for the people you lead. None of it '
  +'is built, so nothing here can be bought. When it opens, you will see part of a person\'s '
  +'reading only after they say yes, and they can take that back at any time.';
 if(r.lead)return 'The same ground as tier three, and the cohort lead suite: manage profiles, '
  +'build rituals and build accountability for the people you lead. You see part of a person\'s '
  +'reading only after they say yes, and they can take that back at any time.';
 var x=r.grant/one;
 if(x===2)return 'Twice the ground of tier one.';
 if(x===3)return 'Three times the ground of tier one.';
 return planWorth(r.grant);}

/* THE CARDS SAY THE TIER IN DIGITS, 28 December, his words: "just tier 1,
   tier 2, tier 3". This page only: PLANS keeps its names. */
function ptName(r){ return r.nm.replace(/ (one|two|three)$/,function(m,w){return ' '+({one:1,two:2,three:3})[w];}); }

/* EVERY RUNG CARRIES ITS PRICE NOW. The owner stated 12, 29, 59 and 99 on 1
   October (quoted at PLAN_PRICE in engine/plan.js), and
   PLAN_PRICE holds all four, so the "shown at checkout" this printed for tiers
   one to three is gone from the screen. The branch stays for a rung added
   later without a ruled price, which must still never print a guessed one. */
function ptPrice(r){
 if(r.price===0)return '0 dollars';
 if(r.price!=null)return r.price+' dollars a month';
 return 'shown at checkout';}
/* 1,200 and not 1200, the way the funnel's own ladder prints it */
function ptN(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,','); }

/* WHAT A ROW UNLOCKS TO SEE, off SIGHT. Free is the floor and says what stays
   locked; a tier that adds rungs names them; a tier that adds none says it
   shows what the one below shows, which is tier four's whole sight claim and
   is true by construction, so it is not typed. Returned as markup because it
   carries the padlock. */
function ptSees(r){
 var say;
 /* the floor says what it leaves out, as the chain's own four names: the full
    clause, with the tier beside each, is the person's own block above, and
    said again on this row it was three lines of the same sentence */
 if(r.k==='free')say='Does not show '+planList(SIGHT.filter(function(g){return g.layer;}).map(function(g){return g.nm;}))+'.';
 else if(r.adds.length)say='Unlocks '+planList(r.adds.map(function(g){return g.nm;}))+'.';
 else say='Shows everything the tier below shows.';
 return '<span>'+esc(say)+'</span>';}

/* ============================================================
   SYMBOL FIRST, NAME SECOND, THE SENTENCE ON A TAP. Ruled 16 November, his
   words on this very page: "symbolism, icon first, header secondary ...
   body information third ... I should not have to read a bunch of text if
   it forced me." The page printed four paragraphs above the ladder and one
   under every tier name, so a person deciding whether to pay read about two
   hundred words before the first number.

   Nothing was deleted. Every sentence the page said is still here, carried by
   the mark it describes through the one tooltip (ui/tip.js): data-tip on a
   span that takes focus, so it opens on hover, on keyboard focus and on the
   first tap on a phone, which is where this audience arrives. A span and not
   a button on purpose: tip.js gives a control's first tap to the control and
   only explains on a hold of a second and a half, which nobody would find
   here. And each mark also carries the sentence for a screen reader, beside
   it and hidden from the eye (pt-vh), the way the paywall's rings do, because
   tip.js links no description to its carrier.

   The marks are the product's own, never drawn here: the Field bar's for the
   addresses, the laws, the archetypes and the domains (FB_BYK, ui/fieldbar.js),
   the Body's pain mark, the chain's rings through the paywall's own lookup
   (pwGlyph, ui/paywall.js). One concept, one mark: a person who learned the
   Field's Domains circle meets the same circle here.
   ============================================================ */
function ptSvg(ic){ return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+glyphPath(ic)+'</svg>'; }
/* the two marks this file draws itself, for two things no surface had a mark
   for: a pattern count is a bar, the shape every row already draws it as, and
   running something again is the cycle the avatar's own glyph set uses */
var PT_IC={
 pat:'<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M6 12h6"/>',
 tools:'<circle cx="12" cy="12" r="9.2"/><path d="M10.2 8.6l5.2 3.4-5.2 3.4z"/>',
 rerun:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z M13 7l4 4"/>',
 shadow:railArt('shadow')};
/* WHAT EVERY TIER CARRIES, AS MARKS. Keyed by PLAN_ALWAYS's own words, so the
   engine stays the one list: a phrase this table has not met still draws, as
   its own words beside a plain ring, rather than vanishing off the page. The
   phrase itself is the tooltip's title, which is where the 108 and 4 field
   anchors structure is said in full, his 28 October ruling. The meanings are
   the glossary's where it has one (unpackOf, engine/data/gloss.js), so this
   page and every other surface say one sentence per term. */
function ptAlwaysOf(s){
 var fb=(typeof FB_BYK!=='undefined')?FB_BYK:{}, u=function(t,c){return (typeof unpackOf==='function'&&unpackOf(t,c))||'';};
 var ic=function(k){return fb[k]&&fb[k].ic;};
 var T={
  'your 108 somatic addresses and 4 field anchors':{nm:'Addresses',ic:ic('addresses'),say:u('address')},
  'the domains':{nm:'Domains',ic:ic('domains'),say:u('domain')},
  'the archetypes':{nm:'Archetypes',ic:ic('archetypes'),say:u('archetype')},
  'the Laws of Moral Integrity':{nm:'Laws of Moral Integrity',ic:ic('laws'),say:u('laws of moral integrity')},
  'the Laws of Action':{nm:'Laws of Action',ic:ic('gates'),say:u('laws of action')},
  /* the rail's sentence for shadow says "on this line" and "100 less CQ",
     which is true on the rail and shorthand here, so the half that holds on
     any page is said */
  'shadow':{nm:'Shadow',ic:PT_IC.shadow,say:'Shadow is the part of the Laws of Moral Integrity your answers leave out.'},
  'every tool':{nm:'Every tool',ic:PT_IC.tools,say:'Every tool in Play: the Field, the Body, the Compass and the rest.'},
  'the journal':{nm:'Journal',ic:PT_IC.pen,say:u('journal')},
  'rerunning anything already open':{nm:'Rerun',ic:PT_IC.rerun,say:'Anything you have already opened stays open, and you can run it again.'}};
 var t=T[s]||{nm:s,ic:'',say:''};
 return {nm:t.nm, ic:t.ic||'<circle cx="12" cy="12" r="8.6"/>', title:s.replace(/^./,function(c){return c.toUpperCase();}), say:t.say||s};}
function ptAlwaysHtml(){
 return '<div class="pt-al" role="list">'+PLAN_ALWAYS.map(function(s){
  var a=ptAlwaysOf(s);
  return '<span class="pt-a" role="listitem" tabindex="0" data-tip-t="'+esc(a.title)+'" data-tip="'+esc(a.say)+'"'
   +' aria-label="'+esc(a.title+'. '+a.say)+'"><i>'+ptSvg(a.ic)+'</i><span aria-hidden="true">'+esc(a.nm)+'</span></span>';}).join('')
  +'</div>';}
/* WHAT A TIER ADDS, AS ITS OWN RINGS WITH THEIR NAMES. Eight unlabelled marks
   on every card were forty symbols a stranger could not read; each card now
   names only the rungs it opens, so the rows add up left to right. The rings
   are the paywall sheet's own (pwGlyph). */
function ptMarks(adds,shut){
 var gl=function(k){return (typeof pwGlyph==='function'&&pwGlyph(k))||(typeof CHAINGLYPH!=='undefined'&&CHAINGLYPH[k])||'';};
 return sightRows().filter(function(g){return adds.indexOf(g.k)>=0;}).map(function(g){
  var nm=g.nm.replace(/^the /,''); nm=nm.charAt(0).toUpperCase()+nm.slice(1);
  var tip=g.what+(shut?' Not open yet.':'');
  return '<span class="pt-mk" tabindex="0" data-tip-t="'+esc(nm)+'" data-tip="'+esc(tip)+'">'
   +ptSvg(gl(g.k))+'<span>'+esc(nm)+'</span></span>';}).join('');}
function planTiersHtml(o){
 o=o||{};
 var pl=(typeof CURP!=='undefined'&&CURP&&CURP.plan)||null;
 var rows=planLadder(pl);
 var top=Math.max.apply(null,rows.map(ptMonthly));
 var signed=(typeof authSession==='function')&&!!authSession();
 /* the gift is the lock's own answer (lockGift, ui/lock.js), so this page and
    every padlock agree */
 var gift=(typeof lockGift==='function')&&lockGift();
 var seeNow=planSight(pl,gift), nowT=planOf(pl);
 /* CHECKOUT CLOSED, SAID WHERE THE PRESS WOULD SIT, 24 October (P2-1). It
    reads the paywall's own answer, pwPayOpen (ui/paywall.js), and says the
    paywall's own word. */
 var pay=(typeof pwPayOpen==='function')?pwPayOpen():planCheckoutOpen();
 var soon=(typeof PW_W!=='undefined'&&PW_W.soon)||'Opens soon';
 var paid=planNamesPaid(pl);
 /* THE SITE'S OWN PAGE, 28 December, second pass. His words: "It's still not
    in our site design ... There's too much text down at the very bottom that
    needs to be organized." One centred column as Account is: the tier and what
    is left in one line, five cards, what every tier carries, then four short
    facts about money, each a mark, a header and a few words, with the whole
    sentence on a hover or a tap. */
 var h='<div class="ac-grp pt-grp" id="plantiers">'
  +'<div class="ac-gh pt-vh">The tiers</div>'
  +'<div class="pt-top">'+(o.tier||'')+(o.ground||'')
  /* signed out, one button on the same line and no paragraph */
  +((!signed&&pay)?'<div class="pt-acts"><button class="btn" type="button" id="ptacc">Sign in to move</button></div>':'')
  +'</div>'
  /* what this person sees now, for a screen reader: the eight rings drawn
     here were all lit on a gift over a Free card drawn all dim */
  +'<div class="pt-you pt-vh" id="ptyou"><div class="pt-sh">Your tier</div>'
  +'<p class="pt-yn"><b>'+esc(nowT.nm)+'</b></p>'
  +'<p class="pt-ysee">'+esc('You see '+planSightSay(pl,gift)+'.')
    +(seeNow.locked.length?' '+esc('Locked: '+planLockedSay(seeNow.locked.map(function(g){return g.k;}))+'.'):'')+'</p>'
  +'</div>'
  +'<div class="pt-list" role="list">';
 rows.forEach(function(r){
  var w=Math.max(2,Math.round(ptMonthly(r)/top*100));
  /* data-pt is the row's tier key, so a reader finds a row by identity */
  var line=ptLine(r), did='ptd'+r.k, price=esc(ptPrice(r));
  var adds=r.adds.map(function(g){return g.k;});
  var shut=r.up&&!r.buy;
  var week=r.per==='week'?'':ptN(r.week)+' a week';
  /* the press, or the words that stand where it would. A paid record carries
     its one Manage billing on the card it is on; a free one that once paid
     carries it there too. */
  var go='';
  if(r.now)go=o.man?'<span class="pt-vh">Your plan</span>'+o.man:'<span class="pt-now">Your plan</span>';
  else if(shut)go='<span class="pt-now pt-shut">Not open yet</span>';
  else if(r.up&&!pay)go='<span class="pt-now pt-shut">'+esc(soon)+'</span>';
  else if(r.up)go='<button class="btn" type="button" data-ptier="'+esc(r.k)+'" aria-label="Move to '+esc(ptName(r))+'">'+esc(ptName(r))+'</button>';
  h+='<div class="pt-row'+(r.now?' on':'')+(shut?' shut':'')+'" role="listitem" data-pt="'+esc(r.k)+'"'+(r.now?' aria-current="true"':'')+' style="--w:'+w+'">'
   +'<div class="pt-who"><div class="pt-nm"><span class="tipu" tabindex="0" data-tip-t="'+esc(ptName(r))+'" data-tip="'+esc(line)+'" aria-describedby="'+did+'">'+esc(ptName(r))+'</span></div>'
   +'<span class="pt-d pt-vh" id="'+did+'">'+esc(line)+'</span></div>'
   /* the price is what is bought, so it is the biggest thing on the card */
   +'<div class="pt-pr"><span class="pt-vh">Price</span><b>'+price.replace(/^([0-9]+)/,'<em>$1</em>')+'</b></div>'
   +'<div class="pt-n"'+(week?' tabindex="0" data-tip-t="'+esc(ptName(r))+'" data-tip="'+esc(week)+'"':'')+'>'
     +'<b class="num">'+ptN(r.grant)+'</b><span> patterns a '+esc(r.per)+'</span></div>'
   +'<div class="pt-w pt-vh">'+week+'</div>'
   +'<div class="pt-bar pt-vh" aria-hidden="true"><i style="width:'+w+'%"></i></div>'
   /* what this tier ADDS to the one before it, by name */
   +'<div class="pt-sees">'+(r.k==='free'
      ?'<span class="pt-mk" tabindex="0" data-tip-t="Your reading" data-tip="'+esc('You see your own reading, without what is running it.')+'">'
        +ptSvg('<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.6"/>')+'<span aria-hidden="true">Your reading</span></span>'
      :'<span class="pt-add" aria-hidden="true">Adds</span>'+ptMarks(adds,shut))
     +'<span class="pt-vh">'+ptSees(r)+'</span></div>'
   +'<div class="pt-go">'+go+'</div></div>';});
 h+='</div>';
 h+='<div class="pt-same"><div class="pt-sh">On every tier, free included</div>'+ptAlwaysHtml()+'</div>';
 /* THE MONEY, AS FOUR SHORT FACTS. Price, stopping and refund stay on the
    screen because a person is owed them before they pay; the full sentence of
    each is on its hover and tap. While checkout is closed nothing is charged,
    so only the card is said. */
 var facts=[];
 if(pay)facts.push(['<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
   'Charged monthly','Until you stop',
   'Each price is in US dollars and is charged once a month until you stop. You pay on a separate payment page, and nothing is charged until you confirm there.']);
 if(pay)facts.push(['<circle cx="12" cy="12" r="8.6"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
   'Stop any time','Paid month still runs',
   (paid?'Press Manage billing to stop, change tier or replace a card. ':'Stop on the payment page. ')
   +'Nothing more is charged, your plan stays on to the end of the month you paid for, and stopping deletes nothing.']);
 facts.push([(accSec('billing')||{}).ic||'','Your card','We never see the number',
   'You type your card on Stripe\'s own page. Nothing about a card is ever held on this device, and the record carries no customer number.']);
 if(pay&&typeof PW_REFUND!=='undefined'&&PW_REFUND)facts.push(['<path d="M9 7L4.5 11.5 9 16"/><path d="M4.5 11.5H15a4.5 4.5 0 0 1 0 9h-3"/>',
   'Refunds','Within 7 days',PW_W.refund]);
 h+='<div class="pt-foot"><div class="ac-gf" style="--n:'+facts.length+'">'+facts.map(function(f){
    return '<span class="pt-k" tabindex="0" data-tip-t="'+esc(f[1])+'" data-tip="'+esc(f[3])+'" aria-label="'+esc(f[1]+'. '+f[3])+'">'
     +ptSvg(f[0])+'<b>'+esc(f[1])+'</b><span>'+esc(f[2])+'</span></span>';}).join('')+'</div>'
  +((typeof legalLink==='function')?'<p class="pt-legal">'+legalLink('privacy')+' <span aria-hidden="true">&middot;</span> '+legalLink('terms')+'</p>':'')
  +'</div></div>';
 return h;}

/* every press goes through planOpen, the seam "Move to" already uses, so a
   tier pressed here and the same tier pressed there cannot do different
   things */
function planTiersWire(){
 var host=document.getElementById('plantiers'); if(!host)return;
 host.querySelectorAll('[data-ptier]').forEach(function(b){
  b.onclick=function(){planOpen('checkout',b.getAttribute('data-ptier'));};});
 var a=document.getElementById('ptacc');
 if(a)a.onclick=function(){ACC_OPEN='account'; renderAccount();};}

/* THE ROUTE IN FROM THE MOMENT OF DECISION. Opens Billing and brings the
   tiers into view, rather than leaving a person on the sign in form. */
/* The scroll waits a frame. setTab's own render repaints the account area
   after this returns, and a scroll made before that repaint scrolled a node
   that was then replaced: measured at 390, the press landed on Billing with
   the tiers below the fold. */
function planTiersOpen(){
 if(typeof ACC_OPEN!=='undefined')ACC_OPEN='billing';
 setTab(TAB.SETTINGS);
 if(typeof renderAccount==='function')renderAccount();
 var go=function(){var t=document.getElementById('plantiers');
  if(t&&t.scrollIntoView){try{t.scrollIntoView({block:'start'});}catch(e){}}};
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){setTimeout(go,0);});
 else setTimeout(go,0);}

/* the surface's own rules, injected once, the way accProfCss carries the
   profiles section's, because the shell stylesheet is held by another seat */
function planTiersCss(){
 if(document.getElementById('pt-css'))return;
 var st=document.createElement('style'); st.id='pt-css';
 var B='#settings .ac-wrap.bil ';
 st.textContent=[
  /* ONE NAVIGATION. The app's bar stays; the section strip under it belongs
     to the tab a person came from, and the account index is the profile menu,
     which carries every section (profMenu, ui/account.js). */
  'html>body.tab-settings:has(#settings .ac-wrap.bil) .app>.top #tabbar{display:none!important}',
  B+'.ac-ix{display:none}',
  '#settings .ac-wrap.bil{max-width:1200px;gap:8px;padding:0 16px;min-height:100%;box-sizing:border-box;justify-content:safe center}',
  /* the Account page's header: its dial, its name, the address under it */
  B+'.ac-hd{gap:0}',
  B+'.ac-dial{width:64px;height:64px}',
  B+'.ac-hd h2{margin:0;font-size:28px}',
  B+'.ac-em{font-size:13px;color:var(--mid)}',
  B+'.ac-body{gap:0}',
  B+'.ac-pane{max-width:none;gap:0}',
  B+'.pt-grp{display:flex;flex-direction:column;gap:8px;margin:0;overflow:visible;border:0;background:none}',
  '.pt-vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
  /* one quiet line: the tier, what is left, and a plan's state if it has one */
  B+'.pt-top{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 12px;text-align:center}',
  B+'.pt-top .sh-sec{display:contents}',
  B+'.pt-top .pm-eye,'+B+'.pt-top .bil-on>span{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}',
  B+'.pt-top .sh-row{display:flex;align-items:baseline;gap:6px;padding:0;border:0;margin:0}',
  B+'.pt-top .sh-row>span{flex:none;font-size:13px;color:var(--dim)}',
  B+'.pt-top .sh-row>b{flex:none;font-size:14px;color:var(--ink);text-align:center}',
  B+'.pt-top .bil-on>b{font-size:18px;font-weight:600}',
  B+'.pt-top .sh-p{margin:0;font-size:14px;line-height:1.5;color:var(--mid);max-width:none}',
  B+'.bil-tier>.sh-p{flex:1 1 100%;order:2}',
  /* five across on white, a thin line each, equal width and height */
  B+'.pt-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}',
  B+'.pt-row{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;padding:8px 8px 12px;text-align:center;',
  ' border:1px solid var(--edge);border-radius:24px}',
  B+'.pt-row.on{border:2px solid var(--c);padding:7px 7px 11px}',
  B+'.pt-nm{font-size:14px;font-weight:600;color:var(--mid)}',
  B+'.pt-nm .tipu{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px}',
  B+'.pt-pr{display:flex;justify-content:center;margin:-8px 0 -4px}',
  B+'.pt-pr b{font-size:12px;font-weight:var(--w-text);color:var(--dim);display:flex;align-items:baseline;gap:6px}',
  B+'.pt-pr em{font-style:normal;font-family:var(--num);font-size:36px;line-height:1.1;font-weight:500;color:var(--ink)}',
  B+'.pt-n{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:0 4px;min-height:44px;',
  ' align-self:stretch;border-bottom:1px solid var(--edge);border-radius:0;font-size:14px;color:var(--ink);cursor:default}',
  B+'.pt-n[data-tip]{cursor:help}',
  B+'.pt-n b{font-family:var(--num);font-weight:600}',
  B+'.pt-n span{white-space:nowrap}',
  /* what the tier adds, each ring by name */
  B+'.pt-sees{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch;min-height:194px;margin:0;padding:0 8px}',
  B+'.pt-add{font-size:12px;font-weight:600;color:var(--dim);padding:0 8px;line-height:20px}',
  B+'.pt-row[data-pt="free"] .pt-sees{padding-top:20px}',
  '.pt-mk{display:flex;align-items:center;gap:8px;min-height:44px;font-size:13px;color:var(--ink);cursor:help;',
  ' border-radius:999px;padding:0 8px;text-align:left}',
  '.pt-mk svg{width:20px;height:20px;flex:none;color:color-mix(in srgb,var(--c) 80%,var(--ink))}',
  '.pt-a svg,.pt-mk svg,.pt-k svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  '.pt-mk:hover,.pt-mk.tip-open{background:var(--sunk)}',
  '.pt-a:focus-visible,.pt-mk:focus-visible,.pt-k:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
  /* the closed rung is quieter than the three that can be bought */
  B+'.pt-row.shut{border-style:dashed}',
  B+'.pt-row.shut .pt-pr em{color:var(--dim)}',
  /* outlined pills, the nav's shape, every one the same */
  B+'.pt-go{margin-top:auto;min-height:44px;display:flex;align-items:center;justify-content:center;align-self:stretch}',
  B+'.pt-go .btn,'+B+'.pt-acts .btn{min-height:44px;border-radius:999px;background:transparent;border:1px solid var(--dim);color:var(--ink);white-space:nowrap}',
  B+'.pt-go .btn{width:100%;max-width:200px;padding:0 8px}',
  B+'.pt-go .btn:hover,'+B+'.pt-acts .btn:hover{background:var(--sunk)}',
  B+'.pt-now{font-size:13px;color:var(--mid)}',
  B+'.pt-acts{display:flex;align-self:center}',
  B+'.pt-acts .btn{padding:0 24px}',
  /* what every tier carries, one row under a hairline */
  B+'.pt-same{border-top:1px solid var(--edge);padding-top:8px}',
  '.pt-sh{font-size:13px;font-weight:600;color:var(--dim);margin-bottom:4px;text-align:center}',
  B+'.pt-al{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:4px;margin:0}',
  '.pt-a{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:44px;min-width:44px;padding:4px 2px;',
  ' border-radius:var(--r-s);cursor:help;text-align:center;outline:none}',
  '.pt-a i{display:flex;width:22px;height:22px;color:var(--ink)}',
  '.pt-a svg{width:100%;height:100%}',
  '.pt-a>span{font-size:12px;line-height:1.3;color:var(--mid)}',
  '.pt-a:hover,.pt-a.tip-open,.pt-a:focus-visible{background:var(--sunk)}',
  /* the money: mark, header, few words, four equal cells */
  B+'.pt-foot{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 40px;border-top:1px solid var(--edge);padding-top:6px}',
  B+'.pt-foot .ac-gf{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:16px;margin:0;flex:0 1 800px;padding:0;border:0;background:none}',
  B+'.pt-k{display:grid;grid-template-columns:22px auto;grid-template-rows:auto auto;column-gap:10px;justify-content:center;align-content:center;min-height:44px;padding:2px 4px;border-radius:var(--r-s);cursor:help;text-align:left}',
  B+'.pt-k svg{grid-row:1/3;align-self:center;width:22px;height:22px;color:var(--ink)}',
  B+'.pt-k b{line-height:1.35;font-size:13px;font-weight:600;color:var(--ink)}',
  B+'.pt-k>span{line-height:1.35;font-size:12px;color:var(--mid)}',
  B+'.pt-k:hover,'+B+'.pt-k.tip-open{background:var(--sunk)}',
  B+'.pt-legal{display:flex;justify-content:center;align-items:center;gap:8px;margin:0;font-size:13px;color:var(--dim)}',
  B+'.pt-legal a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px}',
  /* a short screen keeps the words and drops the dial */
  '@media (min-width:761px) and (max-height:800px){',
  ' '+B+'.ac-dial{display:none}}',
  '@media (max-width:1100px){',
  ' '+B+'.pt-list{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}',
  ' '+B+'.pt-al{grid-template-columns:repeat(3,minmax(0,1fr))}}',
  /* a phone: name and price on one line, the tier in force first */
  '@media (max-width:760px){',
  ' #settings .ac-wrap.bil{padding:8px 16px 64px;gap:12px;justify-content:flex-start}',
  ' '+B+'.ac-dial{width:56px;height:56px}',
  ' '+B+'.pt-grp{gap:12px}',
  ' '+B+'.pt-list{grid-template-columns:minmax(0,1fr);gap:12px}',
  ' '+B+'.pt-row{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center;padding:8px 16px 12px;text-align:left}',
  ' '+B+'.pt-row.on{order:-1;padding:7px 15px 11px}',
  ' '+B+'.pt-who{grid-column:1;grid-row:1}',
  ' '+B+'.pt-nm{font-size:16px;color:var(--ink)}',
  ' '+B+'.pt-pr{grid-column:2;grid-row:1/span 2;margin:0}',
  ' '+B+'.pt-pr em{font-size:32px}',
  ' '+B+'.pt-pr b{flex-direction:column;align-items:flex-end;gap:0}',
  ' '+B+'.pt-n{grid-column:1;grid-row:2;justify-content:flex-start;border:0}',
  ' '+B+'.pt-sees{grid-column:1/-1;flex-direction:row;flex-wrap:wrap;align-items:center;align-self:start;justify-self:start;min-height:0;gap:0 4px;padding:0}',
  ' '+B+'.pt-row[data-pt="free"] .pt-sees{padding-top:0}',
  ' '+B+'.pt-add{margin-right:4px;padding:0}',
  ' '+B+'.pt-go{grid-column:1/-1}',
  ' '+B+'.pt-go .btn{max-width:none}',
  ' '+B+'.pt-foot .ac-gf{flex-basis:100%;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px}',
  ' '+B+'.pt-k{justify-content:start;align-content:start;grid-template-columns:22px minmax(0,1fr)}}'].join('\n');
 document.head.appendChild(st);}
