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

/* EVERY RUNG CARRIES ITS PRICE NOW. The owner stated 12, 29, 59 and 99 on 1
   October (quoted at PLAN_PRICE in engine/plan.js), and
   PLAN_PRICE holds all four, so the "shown at checkout" this printed for tiers
   one to three is gone from the screen. The branch stays for a rung added
   later without a ruled price, which must still never print a guessed one. */
function ptPrice(r){
 if(r.price===0)return 'nothing';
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
/* THE CHAIN, AS ITS OWN RINGS. Where a row said "Unlocks complexes." in a
   sentence, it now draws the six rungs a tier can open, lit where that tier
   shows them and ringed in the tier colour where this tier is the one that
   opens them. The rings are the paywall sheet's own (pwGlyph), so Billing and
   the paywall draw one ladder one way. sees(g) is whether the rung is shown,
   fresh(g) whether this row is where it opens, state(g) the tooltip's last
   clause. The sentence the row used to print is kept for a screen reader. */
function ptMarks(sees,fresh,state,said){
 var gl=function(k){return (typeof pwGlyph==='function'&&pwGlyph(k))||(typeof CHAINGLYPH!=='undefined'&&CHAINGLYPH[k])||'';};
 return '<span class="pt-mks">'+sightRows().map(function(g){
  var on=sees(g), nw=on&&fresh(g), nm=g.nm.replace(/^the /,''); nm=nm.charAt(0).toUpperCase()+nm.slice(1);
  var tip=g.what+' '+state(g,on);
  return '<span class="pt-mk'+(on?' on':' off')+(nw?' new':'')+'" tabindex="0" data-tip-t="'+esc(nm)+'" data-tip="'+esc(tip)+'"'
   +' aria-label="'+esc(nm+'. '+tip)+'">'+ptSvg(gl(g.k))+'</span>';}).join('')
  +'</span><span class="pt-vh">'+said+'</span>';}
function planTiersHtml(o){
 o=o||{};
 var pl=(typeof CURP!=='undefined'&&CURP&&CURP.plan)||null;
 var rows=planLadder(pl);
 var top=Math.max.apply(null,rows.map(ptMonthly));
 var bud=(typeof CURP!=='undefined'&&CURP&&typeof meterBudget==='function')?meterBudget(CURP):null;
 var al=bud&&bud.allow;
 var signed=(typeof authSession==='function')&&!!authSession();
 /* the gift is the lock's own answer (lockGift, ui/lock.js), so this block and
    every padlock agree: it said "Locked: saboteurs" here to a person whose
    saboteurs were drawn on the Field the same minute */
 var gift=(typeof lockGift==='function')&&lockGift();
 var seeNow=planSight(pl,gift), nowT=planOf(pl);
 /* CHECKOUT CLOSED, SAID WHERE THE PRESS WOULD SIT, 24 October (P2-1 of the 23
    October QA pass). The paywall sheet asks whether paying is open before it
    draws a press, and says "Opens soon" while it is not; this group asked only
    planBuyable, so it offered "Move to tier one" on every rung the sheet called
    closed, and the sheet's own Billing link went from the one to the other. A
    press then met "Sign in first", or, signed in, the server's refusal: "Paid
    checkout is not open in this release yet." It reads the paywall's own
    answer now, pwPayOpen (ui/paywall.js), which is planCheckoutOpen with the
    gates' PAYWALL_PAY_OPEN seam beside it, and says the paywall's own word. */
 var pay=(typeof pwPayOpen==='function')?pwPayOpen():planCheckoutOpen();
 var soon=(typeof PW_W!=='undefined'&&PW_W.soon)||'Opens soon';
 /* ONE SCREEN, FIVE ACROSS, 28 December. His words: "the page is very poor
    design ... too much scrolling down when these cards could be horizontal ...
    it's not symmetrical. Everything seems to be just centered." Three equal
    cells across the top (the tier, what it shows, the new ground), the five
    tiers side by side, what every tier carries, then the fine print in two
    equal halves. o.tier and o.ground are planSection's two cells, o.fine the
    sentences that belong under the fold of the page (ui/account.js). */
 var h='<div class="ac-grp pt-grp" id="plantiers">'
  +'<div class="ac-gh pt-vh">The tiers</div>'
  +'<div class="pt-top">'+(o.tier||'')
  +'<div class="pt-you" id="ptyou"><div class="pt-sh pt-vh">Your tier</div>'
  +'<p class="pt-yn pt-vh"><b>'+esc(nowT.nm)+'</b></p>'
  /* what this person sees now, as the chain's rings: lit is shown, dim is
     locked and its tooltip names the tier that opens it. The two sentences
     this block printed are the rings' own sentence for a screen reader, and
     the locked clause is still the lock's, word for word. */
  +'<p class="pt-ysee">'+ptMarks(function(g){return seeNow.sees[g.k]===true;},function(){return false;},
    function(g,on){return on?(gift?'You see this now, while your gift lasts.':'You see this now.')
     :'Opens at '+planNmIn(planNeed(g.k))+'.';},
    esc('You see '+planSightSay(pl,gift)+'.')
    +(seeNow.locked.length?' '+esc('Locked: '+planLockedSay(seeNow.locked.map(function(g){return g.k;}))+'.'):''))+'</p>'
  +'</div>'+(o.ground||'')+'</div>'
  +'<div class="pt-list" role="list">';
 rows.forEach(function(r){
  var w=Math.max(2,Math.round(ptMonthly(r)/top*100));
  /* data-pt is the row's tier key, so a reader finds a row by identity. A
     closed rung has no button to find it by. */
  var line=ptLine(r), did='ptd'+r.k, price=esc(ptPrice(r));
  var adds=r.adds.map(function(g){return g.k;});
  h+='<div class="pt-row'+(r.now?' on':'')+'" role="listitem" data-pt="'+esc(r.k)+'"'+(r.now?' aria-current="true"':'')+' style="--w:'+w+'">'
   /* SYMBOL, HEADER, FIGURE. The ring is the bar the row used to draw, its
      arc the same share of the largest grant, the number inside it. The
      name's sentence is on its tooltip, never printed beside it. */
   +'<div class="pt-n"><b class="num">'+ptN(r.grant)+'</b><span> patterns a '+esc(r.per)+'</span></div>'
   /* the hidden line sits after the name and not inside it: inside, the name's
      own text read "Tier oneAbout what a month..." to anything that reads a
      row by its name, and the functional gate's ladder order did exactly that */
   +'<div class="pt-who"><div class="pt-nm"><span class="tipu" tabindex="0" data-tip-t="'+esc(r.nm)+'" data-tip="'+esc(line)+'" aria-describedby="'+did+'">'+esc(r.nm)+'</span></div>'
   +'<span class="pt-d pt-vh" id="'+did+'">'+esc(line)+'</span></div>'
   +'<div class="pt-w">'+(r.per==='week'?'':ptN(r.week)+' a week')+'</div>'
   +'<div class="pt-bar pt-vh" aria-hidden="true"><i style="width:'+w+'%"></i></div>'
   +'<div class="pt-pr"><span class="pt-vh">Price</span><b>'+price.replace(/^(nothing|[0-9]+)/,'<em>$1</em>')+'</b></div>'
   +'<p class="pt-sees">'+ptMarks(function(g){return r.sees.some(function(s){return s.k===g.k;});},
     function(g){return adds.indexOf(g.k)>=0;},
     function(g,on){return !on?'Opens at '+planNmIn(planNeed(g.k))+'.'
      :(adds.indexOf(g.k)>=0?'This tier is where it opens.':'Shown on this tier.');},ptSees(r))+'</p>'
   +'<div class="pt-go">'
   /* a rung above that cannot be bought says so where the press would sit,
      in the ruled words, REVIEW-arch/TALLY.md ruling 9. Plain text and not a
      disabled button: a control that takes a press and refuses is furniture. */
   +(r.now?'<span class="pt-now">You are on this</span>'
     :(r.up&&!r.buy?'<span class="pt-now pt-shut">'+(r.lead?'Opens with the lead suite':'Not open yet')+'</span>'
     :(r.up&&!pay?'<span class="pt-now pt-shut">'+esc(soon)+'</span>'
     :(r.up?'<button class="btn" type="button" data-ptier="'+esc(r.k)+'">Move to '
       +esc(planNmIn(PLAN_BY[r.k]))+'</button>':''))))
   +'</div></div>';});
 h+='</div>';
 /* the same on every tier, said once and the full width: a header and a row of
    marks, with the two things a tier changes held one at each end */
 var two=function(t,say,ic,nm){return '<div class="pt-al pt-two" role="list"><span class="pt-a" role="listitem" tabindex="0" data-tip-t="'+t+'" data-tip="'+say+'"'
   +' aria-label="'+t+'. '+say.split('. ')[0].replace(/\.$/,'')+'."><i>'+ptSvg(ic)+'</i><span aria-hidden="true">'+nm+'</span></span></div>';};
 h+='<div class="pt-same">'
  +two('New patterns','How many new patterns you can open. Each tier says its number and draws it as a ring.',PT_IC.pat,'New patterns')
  +'<div class="pt-mid"><div class="pt-sh">On every tier, free included</div>'+ptAlwaysHtml()+'</div>'
  +two('The chain','How far up the chain you can see, from saboteurs to super complexes. Each tier lights the rings it shows.',
     (typeof CHAINGLYPH!=='undefined'&&CHAINGLYPH.cx)||'','The chain')
  +'</div>';
 /* THE FOOT SAYS WHAT A PRESS WILL MEET, before it is pressed. */
 var foot=[];
 if(al&&al.inGift)foot.push('You have '+al.left+' patterns left of the '+GIFT_N+' you were given. '
  +'While any of the gift is left, a run spends the gift first, on every tier.');
 /* while checkout is closed there is no press, so nothing is said about what a
    press needs or what it charges (P2-1, above) */
 if(!signed&&pay)foot.push('Moving to a tier needs a sign in, because the plan is held on your record. '
  +'Sign in from Account, then come back here.');
 /* the price is on every row now, so the foot says when it is charged rather
    than promising to show it. Monthly and nothing more: no annual price is
    ruled (PLAN_YEAR_FREE), so nothing here implies a year.
    "MOVING DOWN OR STOPPING" was stopping alone for one round, while the
    server heard a finished checkout and nothing else. It hears a tier changed
    on Stripe's page now, so moving down is true again; panels.js planSection
    carries the reason beside its own line. */
 /* "MANAGE BILLING ABOVE" ONLY WHERE IT IS ABOVE, 24 October: Your plan draws
    Manage billing only for a record that names a paid tier (planNamesPaid,
    engine/plan.js), so the sentence that points at it goes with it. */
 if(pay)foot.push('Each price is charged once a month until you stop. You pay on a separate payment page, '
  +'and nothing is charged until you confirm there.');
 if(planNamesPaid(pl))foot.push('Moving down or stopping goes through Manage billing above, and stopping deletes nothing.');
 /* THE FINE PRINT IN TWO EQUAL HALVES: what a press will meet, and where
    the card and the invoices are held */
 h+='<div class="pt-foot"><div class="ac-gf">'+foot.map(function(s){return '<p>'+esc(s)+'</p>';}).join('')
  +((signed||!pay)?'':'<div class="pt-acts"><button class="btn" type="button" id="ptacc">Go to account</button></div>')
  +'</div><div class="pt-fine">'+(o.fine||'')+'</div></div></div>';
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
  '#settings .ac-wrap.bil{max-width:1440px;gap:12px;padding:0 8px;text-align:left}',
  B+'.ac-hd{flex-direction:row;align-items:center;gap:12px;min-height:44px}',
  B+'.bil-ic{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:2px solid var(--c);color:var(--c);flex:none}',
  B+'.bil-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  B+'.bil-tl{font-size:24px;font-weight:600;color:var(--ink);flex:1}',
  B+'.ac-hd h2{margin:0;font-size:15px;font-weight:600}',
  B+'.ac-em{font-size:13.5px;color:var(--mid)}',
  B+'.ac-body{gap:0}',
  B+'.ac-pane{max-width:none;gap:0}',
  B+'.pt-grp{display:flex;flex-direction:column;gap:10px;margin:0;overflow:visible}',
  '.pt-vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
  /* three equal cells: the tier, what it shows, the new ground */
  B+'.pt-top{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch}',
  B+'.pt-top>*{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;margin:0;padding:4px 16px;',
  ' min-height:68px;text-align:center;background:var(--panel-2);border-radius:24px}',
  /* the tier, its name and its one button on one line, so the strip stays
     one height whether or not there is a plan to manage */
  B+'.pt-top>.bil-tier{flex-direction:row;flex-wrap:wrap;gap:2px 16px}',
  B+'.pt-top>.bil-tier .sh-p{flex:1 1 100%;order:2;font-size:12px;line-height:1.4;max-width:none}',
  B+'.pt-top .pm-eye{display:block;margin:0;font-size:13px;color:var(--dim);text-transform:none}',
  B+'.pt-top .sh-row{display:flex;justify-content:center;align-items:baseline;gap:8px;padding:0;border:0;margin:0;text-align:center}',
  B+'.pt-top .sh-row>span{flex:none;font-size:13px;color:var(--dim)}',
  B+'.pt-top .sh-row>b{flex:none;font-size:14px;color:var(--ink);text-align:center}',
  B+'.pt-top .bil-on>span{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}',
  B+'.pt-top .bil-on>b{font-size:20px;font-weight:600}',
  B+'.pt-top .bil-new .sh-row{flex-direction:column;align-items:center;gap:4px}',
  B+'.pt-top .bil-new .sh-row>b{font-size:16px}',
  B+'.pt-top .sh-p{margin:0;font-size:13px;line-height:1.5;color:var(--ink);max-width:48ch}',
  B+'.pt-top .sh-act{margin:0}',
  '#settings .bil .pt-mks{display:grid;grid-template-columns:repeat(4,44px);justify-content:center;margin:0}',
  B+'.pt-you .pt-mks{grid-template-columns:repeat(8,44px)}',
  B+'.pt-you p{margin:0}',
  '.pt-mk{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;cursor:help;color:var(--ink)}',
  '.pt-mk svg{width:22px;height:22px}',
  '.pt-a svg,.pt-mk svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
  /* dim and not gone: a locked rung is still on the ladder, and its tooltip
     says which tier opens it */
  '.pt-mk.off{color:var(--dim);opacity:.4}',
  '.pt-mk.new{color:color-mix(in srgb,var(--c) 80%,var(--ink))}',
  '.pt-mk.new svg{stroke-width:2}',
  '.pt-mk:hover,.pt-mk.tip-open{background:var(--sunk);opacity:1}',
  '.pt-a:focus-visible,.pt-mk:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
  /* five across, equal width and equal height */
  B+'.pt-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}',
  B+'.pt-row{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;padding:10px 8px;text-align:center;',
  ' border:1px solid var(--edge);border-radius:24px}',
  B+'.pt-row.on{border:2px solid var(--c);padding:9px 7px}',
  B+'.pt-n{display:contents}',
  B+'.pt-n b{order:-3;position:relative;display:grid;place-items:center;width:80px;height:80px;margin:0;',
  ' font-family:var(--num);font-size:21px;font-weight:600;letter-spacing:0;color:var(--ink)}',
  /* the ring: a track, and the arc this tier draws of the largest grant */
  B+'.pt-n b::before{content:"";position:absolute;inset:0;border-radius:50%;',
  ' background:conic-gradient(color-mix(in srgb,var(--c) 70%,var(--mid)) calc(var(--w)*1%),var(--sunk) 0);',
  ' -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));',
  ' mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px))}',
  B+'.pt-n span{order:-1;font-size:13px;color:var(--mid)}',
  B+'.pt-who{order:-2}',
  B+'.pt-nm{font-size:18px;font-weight:600;color:var(--ink)}',
  B+'.pt-nm .tipu{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;margin-bottom:-10px}',
  B+'.pt-w{font-size:12.5px;color:var(--dim);min-height:16px;line-height:16px}',
  B+'.pt-pr{margin:2px 0;display:flex;justify-content:center}',
  B+'.pt-pr b{font-size:13px;font-weight:var(--w-text);color:var(--mid)}',
  B+'.pt-pr em{font-style:normal;display:inline;margin-right:4px;font-family:var(--num);font-size:26px;line-height:1.15;font-weight:600;color:var(--ink)}',
  B+'.pt-sees{margin:0}',
  B+'.pt-go{margin-top:auto;padding-top:4px;min-height:48px;display:flex;align-items:center;justify-content:center;align-self:stretch}',
  B+'.pt-go .btn{min-height:44px;width:100%;max-width:200px;padding:0 8px;white-space:nowrap}',
  B+'.pt-now{font-size:13px;color:var(--ink)}',
  /* what every tier carries, the two things a tier changes at the two ends */
  B+'.pt-same{display:grid;grid-template-columns:104px minmax(0,1fr) 104px;gap:16px;align-items:start;',
  ' border-top:1px solid var(--edge);border-bottom:1px solid var(--edge);padding:8px 0 4px}',
  B+'.pt-two{padding-top:20px}',
  '.pt-sh{font-size:12px;font-weight:600;color:var(--dim);letter-spacing:.06em;margin-bottom:4px;text-align:center}',
  B+'.pt-al{display:flex;justify-content:center;flex-wrap:wrap;margin:0}',
  B+'.pt-mid .pt-al{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:4px}',
  '.pt-a{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:44px;min-width:44px;padding:4px 2px;',
  ' border-radius:var(--r-s);cursor:help;text-align:center;outline:none}',
  '.pt-a i{display:flex;width:24px;height:24px;color:var(--ink)}',
  '.pt-a svg{width:100%;height:100%}',
  '.pt-a>span{font-size:12px;line-height:1.3;color:var(--mid)}',
  '.pt-a:hover,.pt-a.tip-open,.pt-a:focus-visible{background:var(--sunk)}',
  '.pt-a:hover>span,.pt-a.tip-open>span{color:var(--ink)}',
  /* the fine print, two equal halves */
  B+'.pt-foot{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;align-items:start}',
  B+'.pt-foot .ac-gf,'+B+'.pt-fine .ac-gh,'+B+'.pt-fine .ac-row{text-align:center;padding:0;border:0;background:none}',
  B+'.pt-foot .ac-gf{margin:0}',
  B+'.pt-foot p{margin:0 0 2px;font-size:12px;line-height:1.45;color:var(--dim);text-align:center}',
  B+'.pt-fine .ac-grp{border:0;background:none;margin:0;padding:0}',
  B+'.pt-fine .ac-gh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}',
  B+'.pt-fine .ac-row{display:flex;justify-content:center;gap:8px;min-height:0;font-size:12px}',
  B+'.pt-fine .ac-row span{flex:none;min-width:0;max-width:none;font-size:12px}',
  /* signed out, the button stands beside its sentences, so the page is no
     taller for it */
  B+'.pt-acts{grid-column:2;grid-row:1/span 9}',
  B+'.pt-foot .ac-gf:has(.pt-acts){display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center}',
  B+'.pt-acts .btn{min-height:44px;padding:0 16px}',
  /* the space above and below is equal, and a taller window opens the rows up */
  B.trim()+'{min-height:100%;box-sizing:border-box;justify-content:center}',
  '@media (min-width:1101px) and (min-height:961px){',
  ' '+B.trim()+'{gap:16px}',
  ' '+B+'.pt-grp{gap:20px}',
  ' '+B+'.pt-row{gap:8px;padding:20px 8px}',
  ' '+B+'.pt-row.on{padding:19px 7px}',
  ' '+B+'.pt-n b{width:104px;height:104px;font-size:26px}}',
  '@media (max-width:1100px){',
  ' '+B+'.pt-list{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}',
  ' '+B+'.pt-you .pt-mks{grid-template-columns:repeat(4,44px)}',
  ' '+B+'.pt-two{padding-top:0}',
  ' '+B+'.pt-same{grid-template-columns:repeat(2,minmax(0,1fr))}',
  ' '+B+'.pt-mid{grid-column:1/-1;order:-1}',
  ' '+B+'.pt-mid .pt-al{grid-template-columns:repeat(3,minmax(0,1fr))}}',
  /* one column on a phone, the bar at the foot is the navigation */
  '@media (max-width:760px){',
  ' #settings .ac-wrap.bil{padding:16px 16px 64px}',
  ' '+B+'.ac-hd{flex-wrap:wrap;row-gap:4px}',
  ' '+B+'.ac-hd h2,'+B+'.ac-em{flex-basis:100%;text-align:center}',
  ' '+B+'.ac-hd{justify-content:center}',
  ' '+B+'.bil-tl{flex:none}',
  ' '+B+'.pt-top,'+B+'.pt-list,'+B+'.pt-foot{grid-template-columns:minmax(0,1fr)}',
  ' '+B+'.pt-go .btn{max-width:none}',
  ' '+B+'.pt-foot .ac-gf:has(.pt-acts){grid-template-columns:minmax(0,1fr);justify-items:center}',
  ' '+B+'.pt-acts{grid-column:1;grid-row:auto;margin-top:8px}}'].join('\n');
 document.head.appendChild(st);}
