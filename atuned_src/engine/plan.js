/* ============================================================
   THE PLAN. What a person is on, what it grants, and what it
   lets them see.

   HOST FREE, and deliberately so. Stripe is a network and this
   half of the product has none. Everything here is arithmetic over
   a plan record the host hands it, so the engine can answer what
   somebody may open and what they may see without ever knowing
   there is a payment processor in the world.

   The seam is one function in the UI that opens a hosted page. The
   engine never sees a key, a card, a customer id or a URL.

   THE LADDER IS THE OWNER'S, from DECISIONS. The gift is a hundred
   patterns with everything visible. Free is ten a week. The four
   paid tiers buy unique ground and sight, and neither of them buys
   more speaking, because a rerun costs nothing by construction. Sight
   is the second axis and is ruled below, at SIGHT.
   ============================================================ */

/* ============================================================
   SIGHT BY TIER. Ruled by the owner on 1 October 2026, reversing the ruling
   of 19 September that stood on this spot, "Sight is not for sale".

   > Yeah, you see your own reading. However, the tiers, the differences are:
   > tier one can see saboteurs, tier two can see saboteurs and complexes,
   > tier three and four can see hyper complexes on. That means that they
   > can't see what's running them in the field or the body or how the point
   > cloud is expressed or the child masks.

   WHAT EVERYBODY SEES, free included, is their own reading at the level of
   the 112 addresses (the fetters), the domains, the archetypes, the laws,
   the gates and the shadow. That is PLAN_ALWAYS below. What a tier buys is
   how far up the chain from a fetter a person may look: saboteur, complex,
   hyper complex, super complex. And two surfaces that express what is running
   somebody rather than listing it, the Compass's Registers (the point cloud)
   and the Character page's masks, which sit on the same ladder.

   It is the second axis of the tier system, beside velocity. DECISIONS.md
   calls them "two axes of the same tier system": how many new patterns a
   tier opens (grant, below) and how far up the chain it lets a person see
   (SIGHT, below). Neither one buys the other.

   ONE TABLE, AND NOTHING ELSE TYPES A TIER. SIGHT is the only place that says
   which tier a thing needs. The ladder rows in PLANS no longer carry a `see`
   of their own, because that was a second place the same fact lived and the
   first one to drift. What a tier sees is read off SIGHT by planSight, and
   what a tier adds over the one below it is read by planAdds, which is what
   the tiers page prints.

   THIS IS A PRODUCT BOUNDARY AND NOT SECURITY. The record is on the person's
   own device, so nothing here can stop somebody who edits their own record
   from reading their own data. What it stops is the product drawing it for
   a tier that has not bought it. Said once here so no surface has to pretend
   otherwise.
   ============================================================ */
/* THE TABLE. k is identity and is compared, stored nowhere. nm is what a
   sentence calls it. what is the one plain sentence a lock says about it, in
   the product's own words. need is the tier that unlocks it, a key of PLANS.
   layer marks the four rungs of the chain, in the order they stack: each one
   is built from the one before, so a tier that sees a rung sees every rung
   below it, and the table is checked for that in tests/engine.js.

   built:false MARKS A ROW WITH NO SURFACE YET, and the copy readers below skip
   it. The owner ruled "Tier two unlocks the Kundalini" on 1 October.

   PORTED 27 OCTOBER: proto/avatar/rise.js, the finished, measured prototype,
   is now engine/rise.js, real, tested, and callable (its read, reach,
   levers, base and delta functions; named that way and not by identifier
   since 13 December, because rise.js is APP_OMIT in BUILD.sh and that guard
   stops the build on any of its names in a shipped module, comments
   included). built stayed false. Checked before
   flipping it: sightRows() feeds ui/paywall.js's own tier comparison
   directly, so built:true would list the Kundalini as a tier-two benefit on
   the pricing page today, with no screen anywhere drawing it -- the exact
   thing this comment already warned against, "selling something that is not
   there." The computation existing is not the surface existing; both were
   always the condition, not either.

   AND SINCE 1 JANUARY 2027 THERE IS A SCREEN: the center of the Avatar page
   draws it, with a switch of its own beside Energy and Auric (AV_LAYERS,
   ui/avatarui.js), so the row is built and sold at the tier the owner ruled.
   What the screen draws is each point's own pass, and rise.js still has no
   surface. On screen the word is vital energy.

   THE TIERS OF THE TWO THAT ARE NOT RUNGS. The owner ruled the point cloud
   on 1 October, in answer to the question this table asked: "Tier three
   unlocks the point cloud." That is the Compass's Registers view, so reg is
   tier three. The masks were PROPOSED at tier three, where the super complex
   that lights them sits, until he named them on 3 December: "The masks,
   let's have it open to everyone." (DECISIONS.md, "Masks opens to every
   tier".) So their row is gone from this table, which is the table of what
   a tier sells, and every lockSees('mask') under ui/ went with it. Not
   need:'free': that sells the masks as free's own addition on the tiers
   page and breaks the floor the gate holds, that free adds nothing.

   THE FOURTH RUNG IS super complexes, 23 October. It was character, and the
   owner ruled the word for the rung above the hyper complex is super complex
   and that Character is the whole of it, at the top (DECISIONS.md, "The
   full stack, nerve to Character"). k stays sup, because a key is identity;
   nm and what moved, so every tier row and lock sentence built off this
   table says the new word and none says Character for a rung. */
const SIGHT=[
 {k:'sab', nm:'saboteurs', need:'one', layer:true,
  what:'Which saboteurs are running on your charge.'},
 {k:'cx', nm:'complexes', need:'two', layer:true,
  what:'Where your saboteurs join into complexes.'},
 {k:'hy', nm:'hyper complexes', need:'three', layer:true,
  what:'Where your complexes join into hyper complexes.'},
 {k:'sup', nm:'super complexes', need:'three', layer:true,
  what:'Where your hyper complexes join into super complexes.'},
 {k:'kund', nm:'the vital energy', need:'two', layer:false,
  what:'The vital energy: how far it climbs through your seven points.'},
 {k:'reg', nm:'the registers', need:'three', layer:false,
  what:'The registers, your point cloud: where each pattern sits in the compass.'},
 /* THE AVATAR'S THREE LAYERS, 5 December, Stage 3a of the Avatar feature
    plan (AVF-15). The ruling is 18 November, DECISIONS.md "The Avatar
    tiers": "the body with its points and weights is the base every person
    sees, the torus is tier two, the auric field tier three, the energy body
    tier four (Practitioner)". It sat unbuilt for three weeks because no
    surface drew any of the three. ui/avatarui.js draws them now, on the
    figure inside the Whole ring, through chcloud's own scene, so each is a
    row here and the lock on its switch is lockApply's, read off this table
    like every other lock. None is a rung: layer:false, the way reg is, so
    SEE_ORDER and sightR never touch them, and a reading is never emptied for
    them. They are things a tier sells, which is why they are built rows and
    the paywall and the tiers page list them: that was the comment above's
    condition for built, a screen that draws them. */
 {k:'torus', nm:'the torus', need:'two', layer:false,
  what:'The torus round your figure: the field your seven points bend.'},
 {k:'aura', nm:'the auric field', need:'three', layer:false,
  what:'The auric field round your figure: the color your open points give off.'},
 {k:'ebody', nm:'the energy body', need:'four', layer:false, built:false,
  what:'The energy body: your figure as points of light, dense where you carry charge.'}];
/* the rows a person can be told about: the table less any with no surface */
function sightRows(){ return SIGHT.filter(function(g){return g.built!==false;}); }
const SEE_ORDER=SIGHT.filter(function(g){return g.layer;}).map(function(g){return g.k;});
/* THE RUN CAP. A release run is at most twenty five patterns. It is a ceiling
   and not a size: a run costs the minimum for what was picked, and the cap
   only truncates a wide selection. It used to be both, which made every run
   cost twenty five and the free grant unspendable. */
const RUN_MAX=25;
/* THE SMALLEST RUN THERE IS: one address crossed with the four channels. It is
   the floor because a run has to cover the address on both sides and both
   tracks to be a release at all, and it is what an allowance is measured in
   now that a run costs the minimum rather than filling to the cap. Ten free
   patterns is two of these a week, which is a product. Ten against a run of
   twenty five was nought, which was not. */
const RUN_MIN=4;
const PLANS=[
 {k:'gift',  nm:'The gift',    per:'once',  grant:100,  lead:false,
  d:'A hundred patterns, free. Twenty five releases at one address, or fewer and wider. It is spent by opening new ground and never by rerunning what is already open.'},
 {k:'free',  nm:'Free',        per:'week',  grant:10,   lead:false,
  d:'Ten patterns a week, for life. Two releases at one address, and unlimited rerunning of anything already open.'},
 {k:'one',   nm:'Tier 1',      per:'month', grant:400,  lead:false,
  d:'Four hundred a month, a hundred a week. About what a month of half an hour of practice every day would release.'},
 {k:'two',   nm:'Tier 2',      per:'month', grant:800,  lead:false,
  d:'Eight hundred a month, two hundred a week. Twice the ground of Tier 1.'},
 {k:'three', nm:'Tier 3',      per:'month', grant:1200, lead:false,
  d:'Twelve hundred a month, three hundred a week. Three times the ground.'},
 /* NAMED PRACTITIONER SINCE 17 OCTOBER, the owner's words: "There are four
    tiers. Free, tier one, tier two, tier three, practitioner." Only nm moved.
    The key is still 'four' because k is identity: it is compared, it is what a
    record's plan.tier holds, and it is the atuned_tier_four lookup key Stripe
    finds the price by, so renaming it would read every record already on this
    rung as a tier this build does not know. The rung is still called tier
    four in the comments below where they quote the rulings that made it.

    TIER FOUR IS NOT MORE OF THE SAME. It carries the same twelve hundred as
    tier three, so patterns do not separate them at all, and it sees what tier
    three sees: what tier four buys is the cohort lead suite. Ruled, and it is
    the one rung with a price attached.

    AND IT IS CLOSED TO PURCHASE UNTIL THE SUITE EXISTS, built:false. Ruled at
    round PK, 2 October, DECISIONS.md: "tier four is closed until built", with
    the words the screen says in REVIEW-arch/TALLY.md ruling 9, "Opens with the
    lead suite". The ruling was recorded and never reached the code: the tiers
    page and the plan sheet both offered "Move to tier four" and a press went
    to checkout at ninety nine dollars, for the same patterns and the same
    sight as tier three and a roster ui/practitioner.js says plainly is not
    there ("no sign in, no store and no grant"). The same flag the Kundalini
    row of SIGHT carries, read the same way: the row is kept, so the ladder
    still shows what is coming and at what price, and planBuyable is the one
    answer to whether a checkout may be started for it. Opening it is one word
    here, when the lead suite and its consent list are built. A record that
    already says tier four, a worked example or a test account, still reads
    tier four through planOf: this closes the door, it moves nobody. */
 /* THE WORDS ARE THE OWNER'S OF 17 OCTOBER, and every term in them carries its
    meaning in the same sentence (round PO): "we need to add our fourth tier,
    which is practitioner. Which gets all of tier three plus they get to add
    cohorts. And that's at 99 a month. And with the cohorts, they get to see
    their cohorts analytics, create recipes, set up their protocol, and see
    their analytics." It said "Manage profiles, build rituals and build
    accountability" in the present tense, for a suite ui/practitioner.js says is
    not there, so it says opens soon now and nothing in it is claimed built.
    REVERSED, 19 November, Lance's own words ("the paywall needs all 4
    tiers"): Practitioner is a card now, not the slim strip that used to sit
    under the other three, and its card's own name prints this row's d as
    its tooltip (ui/paywall.js's pwCard), so this is still the one place the
    sentence lives. */
 {k:'four',  nm:'Practitioner', own:true, per:'month', grant:1200, lead:true, built:false,
  d:'Everything in Tier 3, plus cohorts, which open soon. A cohort is a group of people you lead. You will see their analytics, the charts of how each of them moves. You will create recipes for them, sets of habits and rituals to practice, and set up their protocol, the practices each of them works through.'}];
/* no prototype, so a plan.tier of "constructor" off a record names no tier
   rather than Object's own function, which the boundary read as a tier and
   kept (validateProfile, engine/schema.js) */
const PLAN_BY=Object.create(null); PLANS.forEach(function(p){PLAN_BY[p.k]=p;});
/* A TIER'S NAME INSIDE A SENTENCE. A numbered rung is "Tier 1" everywhere,
   28 December, his words: "just tier 1, tier 2, tier 3". own marks a row whose
   name is its own, Practitioner. Either keeps its capital; Free does not. */
function planNmIn(p){ return !p?'':(p.own||/\d/.test(p.nm)?p.nm:p.nm.toLowerCase()); }
/* WHETHER A CHECKOUT MAY BE STARTED FOR A TIER. Only a paid tier that exists
   and is built. Free and the gift are never bought, and a key this build does
   not know is not a thing to sell. Every press that could reach a payment page
   asks this, at the one door they share (planOpen, ui/panels.js), and the
   ladder carries it so a screen can say "not open yet" before anybody presses. */
function planBuyable(k){
 var p=PLAN_BY[k];
 return !!(p&&p.k!=='free'&&p.k!=='gift'&&p.built!==false);}
/* WHETHER CHECKOUT IS OPEN AT ALL, which is a second question from whether a
   tier is built. Paid checkout is closed on the server by its own switch,
   STRIPE_BILLING_ENABLED=0 (reboot-os PR 31), until the owner approves the
   release, and nothing on this side could tell: planBuyable said yes to tiers
   one to three, so a screen drawn off it offered "Start tier one" and the press
   went to the server to be refused. The paywall (ui/paywall.js) asks this
   before it draws a press, and while it answers false every card says "Opens
   soon" and carries nothing that can start a checkout.

   IT DOES NOT CLOSE THE SERVER AND IT DOES NOT OPEN IT. The server's switch is
   the gate; this is the instrument saying the same thing before anybody
   presses. Opening paying is two words, this one and the server's, in the same
   release. Billing's tiers (ui/plans.js) ask the same question since 24 October
   and say "Opens soon" where each Move to sat; until then they kept their
   presses, and each one could only be refused (P2-1 of the 23 October QA pass). */
const PLAN_CHECKOUT_OPEN=true;
function planCheckoutOpen(){ return PLAN_CHECKOUT_OPEN===true; }
/* WHETHER THE RECORD NAMES A PAID TIER, live or ended, 24 October. The plan
   sheet offered Manage billing to everybody, and a person who had never paid
   pressed it to be told by the server "there is no paid plan on this account
   yet, so there is no billing to manage" (QA pass of 23 October, P3-4). A
   record that names a paid rung, in force or stopped, belongs to somebody who
   has had a plan and has a payment page to go to; free, the gift, no plan and
   a key this build does not know do not. planFromServer makes the same test
   inline as wasPaid, and is left untouched because the pay cycle walk runs a
   pinned copy of it (tests/money.js, group 5). */
function planNamesPaid(pl){
 return !!(pl&&typeof pl==='object'&&PLAN_BY[pl.tier]&&pl.tier!=='free'&&pl.tier!=='gift');}
/* THE GIFT'S SIZE, NAMED ONCE. It is the gift row's grant above. planAllowance
   carried its own literal 100 in five places beside that row, which is the same
   number held twice and one edit away from two answers. */
const GIFT_N=PLAN_BY.gift.grant;
/* WHETHER THE GIFT IS STILL IN FORCE, off the count of patterns opened. The gift
   is not a plan a person is on: no record ever says tier gift, planOf reads it
   as free, and it is never bought. It is the first hundred patterns of anybody's
   meter, which is how planAllowance has always spent it, and this is that same
   test said once so sight and the allowance cannot disagree about whether
   somebody is inside it. Either shape of the count, the way planAllowance takes
   it, and anything that is not a number reads as nothing opened. */
function planInGift(unique){
 var n=Array.isArray(unique)?unique.length:Number(unique);
 if(!isFinite(n))n=0;
 return Math.max(0,n)<GIFT_N;}
/* A FREE WEEK, as a length. The free tier's weeks are counted from the moment
   the gift ran out, seven days at a time, so a week needs no calendar, no zone
   and no host to start it. */
const WEEK_MS=7*24*3600*1000;
/* HOW MANY FREE WEEKS HAVE OPENED since the gift ran out, counting the one it
   ran out in. One when there is no date to count from, which is the reading a
   record that has never been stamped always had. Never below one, so a clock
   set backwards cannot take a week away. */
function planWeeks(at,now){
 var a=at?new Date(at).getTime():NaN; if(!isFinite(a))return 1;
 var n=(now!=null)?new Date(now).getTime():Date.now(); if(!isFinite(n))return 1;
 return Math.max(1,Math.floor((n-a)/WEEK_MS)+1);}
/* ============================================================
   WHAT A COHORT LEAD SEES OF SOMEBODY THEY LEAD.

   A separate axis from the personal sight ladder, and deliberately
   narrower than it. The owner's ruling: the outputs, not the tools.
   Fetters, saboteurs, complexes, hyper complexes. Their analytics.
   Not the spiritual material and not the story cloud. A snapshot.

   The story is the one thing that never crosses, because the story
   is the person's own words and the standing promise is that the
   record and the story are never held joined. A lead who can read
   twelve journals is a different product with a different
   obligation attached.
   ============================================================ */
const LEAD_SEES=['fetters','saboteurs','complexes','hyper complexes','analytics'];
const LEAD_HIDDEN=['the story cloud','the spiritual material','the tools themselves',
 /* a daily summary is a derived join of the story and the record, and the
    person's own aim is written into its bank, so it takes the story's class */
 'the daily summary'];
function leadSees(what){ return LEAD_SEES.indexOf(what)>=0; }
/* WHAT IS ON EVERY TIER, free included, and the list is long on purpose: it is
   everything except how far up the chain a person sees (SIGHT) and how much
   new ground they may open (grant). The first six are the owner's own words of
   1 October, "your own reading at the level of the 112 addresses, domains,
   archetypes, laws, gates and shadow", with the laws and the gates said by the
   names the Field's bar prints for them since 22 October, the Laws of Moral
   Integrity and the Laws of Action. */
const PLAN_ALWAYS=['your 108 somatic addresses and 4 field anchors','the domains','the archetypes','the Laws of Moral Integrity',
 'the Laws of Action','shadow','every tool','the journal', /* CHANGED 22 December, owner ruling: the pain map is gone */
 'rerunning anything already open'];
/* ANNUAL. TWO MONTHS FREE IS OUT, on the owner's ruling.

   It was ruled in as the convention and has been ruled back out, and this was
   not a document: planYear built the sentence "twelve months for the price of
   ten" and the settings surface printed it to a person. An offer the owner
   has withdrawn cannot keep being made by the product because the reversal
   only reached the design records.

   The discount is zero until a number is ruled. PLAN_YEAR_FREE stays as the
   one place that number lives, so setting it is the whole change when there
   is one, and at zero planYear says nothing about price at all.

   The allowance still arrives monthly rather than as a year in one lump,
   whatever the price, because the allowance is a pace and a year of patterns
   handed over at once is not a practice. That part was never about the
   discount.

   AND IT SPEAKS ONLY TO A RECORD THAT IS PAID BY THE YEAR. It took a tier key
   and nothing else, so the plan sheet printed "Paid for the year." to every
   monthly subscriber, which is a claim about their bill that is false.
   DECISIONS.md rules monthly only and leaves annual open, and every price
   Stripe is set up with is monthly. It reads the record now and answers null
   unless the record says per:'year'. No record says that today: the boundary
   in schema.js does not admit a per field and the server does not send one,
   so this is silent for everybody until an annual plan is ruled and both
   ends carry it. */
const PLAN_YEAR_FREE=0;
function planYear(k,pl){
 if(!pl||pl.per!=='year')return null;
 var t=PLAN_BY[k]; if(!t||t.per!=='month')return null;
 var pay=12-PLAN_YEAR_FREE;
 return {pay:pay, grant:t.grant,
  say:(PLAN_YEAR_FREE>0
    ? 'Twelve months for the price of '+pay+'. The allowance still arrives '
      +'monthly, because it is a pace.'
    : 'Paid for the year. The allowance still arrives monthly, because it is '
      +'a pace.')};}

/* THE PRICE, NAMED ONCE, in dollars a month. Only what is ruled carries a
   number, and all four rungs are ruled. The owner stated them himself on 1
   October, after checking the documentation: "Free: $0. Tier 1: $12/month.
   Tier 2: $29/month. Tier 3: $59/month. Tier 4: $99/month. Tier 4 includes
   the same 1,200 pattern allowance as Tier 3, plus cohort lead capability."

   That supersedes DECISIONS.md line 1095, "The ladder is 12, 24, 36, 99",
   which this table carried for one round. Before that, tiers one to three
   sat at null because this comment read the 12/29/59 passage as an unruled
   recommendation, so the tiers page said "shown at checkout" for prices the
   owner had in mind. Three figures moved twice in two rounds, which is the
   reason the ruling is quoted here with its date rather than summarised.

   A number printed in this file that the processor then charges differently
   is a bill nobody agreed to, so the four Stripe prices are created at
   exactly these figures (STRIPE-SETUP.md) and null stays the answer for
   anything unruled.

   And never a dollar figure against a pattern. One pattern is valued at one
   dollar internally and DECISIONS.md rules that it is never published. */
const PLAN_PRICE={free:0, one:12, two:29, three:59, four:99};
function planPrice(k){ var v=PLAN_PRICE[k]; return (typeof v==='number'&&isFinite(v))?v:null; }
/* ONE PAID PLAN AT $19, ruled 28 December and switched on 29 December, his
   words: "let's get rid of the other prices, and we probably need to create a
   new price card for people who want to buy. So we've got tier zero, tier one,
   and practitioner." (DECISIONS.md, "Three price cards".)

   Checkout charges what the Stripe price says and the server names the tier off
   that price, so PLAN_ONE_PLAN and the server's STRIPE_ONE_PLAN are turned in
   one release: this screen may not say 19 while checkout charges 12.

   The paid plan is the rung keyed 'one' (k is identity), with its 400 patterns.
   It opens every row of SIGHT that has a screen (the energy body has none).
   Tiers two and three close to new buyers and leave the ladder, except for
   somebody who is on one, who keeps what they pay for. No pack is named: the
   server sells none. */
const PLAN_ONE_PLAN=true;
var PLAN_TOP='three';
function planOnePlan(){
 PLAN_TOP='one';
 PLAN_PRICE.one=19;
 PLAN_BY.free.nm='Tier 0';
 PLAN_BY.one.d='Four hundred new patterns a month, 240 minutes of talking a month, and every layer of your reading.';
 ['two','three'].forEach(function(k){PLAN_BY[k].built=false; PLAN_BY[k].off=true;});
 SIGHT.forEach(function(g){g.need='one';});
 PLAN_BY.four.d=PLAN_BY.four.d.replace('Tier 3','Tier 1');}
if(PLAN_ONE_PLAN)planOnePlan();
/* THE ALPHA PRICE, ruled 1 January: tier one is $19.99 a month, and an alpha tester pays 13.99 for the first
   year. Checkout takes it only once the server holds the price and the coupon, so this file does not decide
   when: the host asks (GET /v1/price) and hands the answer in, and every screen says $19 until it is yes. A
   figure typed as live here would be shown by a build and charged by nobody */
const PLAN_ALPHA_PRICE={full:19.99, first:13.99};
var PLAN_ALPHA=false;
function planAlpha(on){
 if(!PLAN_ONE_PLAN)return;
 PLAN_ALPHA=on===true; PLAN_PRICE.one=PLAN_ALPHA?PLAN_ALPHA_PRICE.full:19;}
/* THE ORDER ON A CARD, 2 January, after he saw 13.99 in the big figure and asked why tier one was not 19.99. His
   words: "show the price at $20 or 19.99 or whatever it is, and then just say 30% off". So the big figure is the
   full price and these two lines go under it, in this order */
const PLAN_ALPHA_SAYS=['30% off for alpha, as a thank you','You pay $'+PLAN_ALPHA_PRICE.first+' a month for your first year.'];
function planUnder(k){ return PLAN_ALPHA&&k==='one'?PLAN_ALPHA_SAYS.slice():[]; }
/* the same two as one sentence pair, for a button's spoken label */
function planThen(k){ return planUnder(k).join('. '); }
/* TALKING TIME, in minutes a month. The server counts it and refuses past it
   (reboot-os, src/talk.js); these are the two figures a card may promise, and
   they are typed once, here. 30 on free is the team's pick. */
const PLAN_TALK_MIN={free:30, freeNext:10, paid:240};
/* WHAT A PRICE CARD LISTS, three short lines a card, so every card's list ends
   on the same line. One list for the app's cards (ui/plans.js) and the gate
   that holds the website's (tests/funnel.js): a card typed twice is a card that
   promises two different things. A plan that was sold before 29 December lists
   its own grant. Practitioner's lines are what it will be, and its card says
   it is not open. */
function planCardLines(k){
 var p=PLAN_BY[k]; if(!p)return [];
 var n=String(p.grant).replace(/\B(?=(\d{3})+(?!\d))/g,',');
 if(k==='free')return [GIFT_N+' patterns, then '+n+' a week',
  PLAN_TALK_MIN.free+' minutes of talking, then '+PLAN_TALK_MIN.freeNext+' a month','Your own reading'];
 if(p.lead)return ['Everything in '+PLAN_BY[PLAN_TOP].nm,'Lead a group of people','See how each of them moves'];
 return [n+' new patterns a month',PLAN_TALK_MIN.paid+' minutes of talking a month','Every layer of your reading'];}
/* WHAT SOMEBODY ON TIER 1 PAYS. Two prices are tier one, the $19 one on sale
   and the $12 one sold before it, and the record holds no price. The server's
   billing block does say what was taken this month, paid in cents, so the host
   hands each read in here and it is never stored. A figure that is neither
   price (a part month, a test charge, a store plan that sends none) answers
   null, and the card sends the person to Manage billing rather than guessing:
   printing 19 to somebody charged 12 is the one thing this may not do. */
var PLAN_SEEN=null;
function planSeen(b){ PLAN_SEEN=(b&&typeof b==='object')?{paid:b.paid, currency:b.currency}:null; }
function planMyPrice(k,pl,now){
 if(k!=='one'||!PLAN_ONE_PLAN||planState(pl,now)!=='live'||pl.tier!=='one')return planPrice(k);
 var m=PLAN_SEEN;
 return (m&&m.currency==='usd'&&[1200,1900,1399,1999].indexOf(m.paid)>=0)?m.paid/100:null;}

/* THE LADDER, READ FOR A COMPARISON. One row per tier a person can be on, the
   gift left out because it is given once and never chosen. Each row says what
   it opens, in the tier's own period and in a week, whether it is the tier in
   force, and whether moving to it is a step up. Read off planOf, so a record
   that says tier three and is cancelled reads free here as everywhere.

   Sight is on the row now, as the two reads a comparison needs: sees is every
   thing the tier can see beyond what is on every plan, adds is what it sees
   that the rung below did not. Both are SIGHT rows read by planSeesAt and
   planAdds, so the ladder types no tier of its own. */
function planLadder(pl){
 var now=planOf(pl), keys=PLANS.map(function(p){return p.k;});
 var at=keys.indexOf(now.k);
 return PLANS.filter(function(p){return p.k!=='gift'&&(!p.off||p.k===now.k);}).map(function(p){
  var i=keys.indexOf(p.k);
  return {k:p.k, nm:p.nm, per:p.per, grant:p.grant, d:p.d,
   /* a month here is four weeks, which is the owner's own arithmetic: four
      hundred a month is a hundred a week in DECISIONS.md */
   week:(p.per==='week')?p.grant:Math.round(p.grant/4),
   runs:Math.floor(p.grant/RUN_MIN), lead:!!p.lead,
   price:(p.k===now.k)?planMyPrice(p.k,pl):planPrice(p.k),
   sees:planSeesAt(p.k), adds:planAdds(p.k),
   /* up is where the rung sits against the one in force; buy is whether it
      can be bought today. A closed rung is still a step up, and says so, and
      carries no press. */
   now:(p.k===now.k), up:(i>at&&p.k!=='free'), buy:planBuyable(p.k)};});}

/* THE STATES A SUBSCRIPTION CAN BE IN, and what each one means for access.
   past_due keeps access, because cutting somebody off mid month over a card
   that expired is a punishment for a bank's timing. unpaid and canceled do
   not. The names are the processor's so that a record round trips without
   translation, and translation is where access bugs live. */
/* NO PROTOTYPE, 18 November. The boundary keeps a status it does not know as
   written, on purpose, and planState reads one as pending so it grants
   nothing. On a plain object a status of "constructor" or "toString" found
   Object's own function in PLAN_LIVE instead, and planState answered live:
   an unknown state opened a door, which validateProfile's plan block says
   it must never do.
   Built without a prototype, the tables hold only the processor's words. They
   serialise the same, so the pay cycle walk's pins on them do not move. */
const PLAN_LIVE=Object.assign(Object.create(null),{trialing:1, active:1, past_due:1});
const PLAN_DEAD=Object.assign(Object.create(null),{canceled:1, unpaid:1, incomplete_expired:1, paused:1});
/* THE END DATE IS READ, NOT ONLY THE STATUS, 17 October, the pay cycle run
   (step h) and the systems seat: "planState ignores until, so a signed-out
   record stays paid for ever." The status is only as new as the last read of
   /v1/me, and sign out, a device offline and a person who never opens the app
   again all leave the last read standing, so a plan stopped on the payment
   page read live long after the day it stopped. Two dates now end it on their
   own. ends is the day a stopped plan stops, and nothing renews it, so it ends
   on that day exactly. until is the paid period's end on a plan that renews,
   and a renewal this device has not read yet is not an ending, so it carries a
   grace of three days, the same grace the server gives a store plan before its
   hourly expiry (Reboot-OS atuned/server/README.md). A default taken, his to
   overrule, in this one number. now is optional, for the gate. */
const PLAN_GRACE_MS=3*24*3600*1000;
function planPast(pl,now){
 var n=(now!=null)?new Date(now).getTime():Date.now(); if(!isFinite(n))return false;
 var e=(typeof pl.ends==='string')?Date.parse(pl.ends):NaN;
 if(isFinite(e)&&n>=e)return true;
 var u=(typeof pl.until==='string')?Date.parse(pl.until):NaN;
 return isFinite(u)&&n>u+PLAN_GRACE_MS;}
function planState(pl,now){
 if(!pl||!pl.tier||pl.tier==='free'||pl.tier==='gift')return 'none';
 if(PLAN_LIVE[pl.status])return planPast(pl,now)?'ended':'live';
 if(PLAN_DEAD[pl.status])return 'ended';
 return 'pending';}
/* WHICH TIER IS ACTUALLY IN FORCE. A record can say tier three and be
   cancelled, and the answer is free, not tier three. Never read pl.tier
   directly anywhere else. */
function planOf(pl,now){
 var st=planState(pl,now);
 if(st==='live'&&PLAN_BY[pl.tier])return PLAN_BY[pl.tier];
 return PLAN_BY.free;}
/* THE PLAN THE SERVER HOLDS, LAID ONTO A RECORD. Nothing wrote CURP.plan from
   the server, so a person who paid came back to a Billing section reading
   Free. ui/auth.js reads the account's billing off /v1/me and hands it here;
   this decides the record, and the host validates and saves it. Pure, so the
   arithmetic is gated headless and the host only does the writing.

   b is the server's {tier, status, since, until}: the tier as this file's own
   key, the status as Stripe's own word, which PLAN_LIVE and PLAN_DEAD already
   read, and the paid period as two dates. null is an account that has never
   paid, and it reads as free. The host never calls this with undefined: a
   server too old to send billing at all has said nothing, and nothing is
   written on nothing.

   A NEW PERIOD OPENS A NEW ALLOWANCE. When the tier or the period start moves,
   base is set to the unique count now, so planAllowance charges this period
   only for what is opened from here, granted goes back to the tier's own grant
   and nothing is carried. Floored at the end of the gift, the same floor
   planAllowance holds, so a period cannot open on ground the gift paid for. It
   is the count when the server was read and not when the period began, which
   charges anything opened in between to the period before: the record knows
   no unique count at an earlier time, and erring that way never takes
   patterns from somebody. An upgrade or a downgrade mid month opened a full
   allowance of the new tier, until 17 October: see PATTERNS FOLLOW THE MONEY
   below, which holds when the server says what was paid and when the tier
   changed, and leaves this rule standing when it does not.

   same says whether anything a person can see moved, which is what the host
   speaks on. A renewal moves since and until and is not same, but it keeps
   the tier and stays live, so the host says nothing about it. */
/* A TIER THIS BUILD DOES NOT KNOW IS REFUSED, NOT ROUNDED TO FREE, the rule
   validateProfile already holds: a server one tier ahead of this file would
   otherwise downgrade everybody on it. refused names it and nothing moves. */
/* FREE RESTARTS FROM THE DAY A PAID PLAN STOPS, 17 October, the allowance
   review of five seats, recorded in DECISIONS.md as a default taken and his to
   overrule. Leaving a paid tier wrote base null, so planAllowance fell back to
   the end of the gift and charged everything opened while paying against the
   free weeks: measured, 1,500 opened and the gift out twenty weeks read 0 left
   of 210, and the free tier opened nothing new for about 140 weeks, which is a
   penalty for leaving. So the move off a paid tier writes base as the unique
   count now and since as the day it was read, and planAllowance counts free's
   weeks from that day. Ground opened before it is the person's and reruns
   free, as it always did; only what is opened from here counts. A free record
   read again keeps the base and since it holds, or the next boot would undo
   the restart. A plan that stops in place, the same tier read back cancelled
   or unpaid, moves base the same way, and its free weeks count from the day it
   stopped (planFreeFrom). today is optional and an ISO string, for the gate. */
/* PATTERNS FOLLOW THE MONEY, 17 October. The pay cycle run in Stripe test
   mode (Reboot-OS run 39054584771) fed the server's own answers through this
   function and found two ways it printed patterns nobody paid for. The server
   now sends five more fields on billing (Reboot-OS PR 67, README there): paid,
   currency, renewal, changed and prorated. Each is optional, and null or
   missing is a server that does not know, which is read exactly as before.

   A REFUSED CARD OPENS NO NEW GROUND (step e1). Stripe moves the period on
   the day of a renewal whether or not the card pays, so since moved and a
   fresh month opened on a refused charge: measured, 100 left became 400 of
   400 with nothing paid. When the period moves and renewal names the bill as
   anything but paid, the record keeps the period it last had money for:
   since, base and the grant stay, so what is left stays left and what is open
   still runs, and only until moves, so the plan stays on while Stripe
   retries. since on the record is the start of the last period paid for, so
   the read after the card goes through sees it move and opens the month then.

   A TIER CHANGE ADDS ONLY THE SHARE THE MONEY COVERS (step f2). Stripe bills a
   change as the difference between the two prices for the part of the month
   still to run, and this opened a whole month of the new tier on it:
   measured, 200 left on tier one became 800 on tier two for about nine
   dollars. The rule, a default taken and his to overrule (DECISIONS.md): the
   period's grant moves by the difference between the two tiers' grants times
   prorated, the share of the month left at the change, the same arithmetic
   Stripe bills by. Spent stays spent, because base does not move. Day 75 of
   the run, 200 left and 0.5484 of the month to go, reads 200 plus 219, which
   is 419; the sales seat's day 20 of 30, one to two, reads 133 more; and the
   next renewal is the new tier's whole grant. A downgrade takes the same
   share off, never takes back what was opened, and never leaves more than the
   lower tier's whole grant to open. Down and up on one day, which Stripe nets
   to about nothing, therefore opens about nothing: measured on main, tier
   three spent, down to one and back read 400 and then 1,200. When the server
   names no share the change opens a full allowance, as it always did.

   EACH FIELD IS READ AT THE BOUNDARY, the rule validateProfile holds: a wrong
   type or a value out of range is refused by name and nothing moves, never
   clamped, because a share of 1.2 clamped to 1 is a number the server did not
   send. paid and currency are checked and not used: the grant follows
   prorated, which says when, and paid says only how much, in a currency. */
const PLAN_RENEWAL={paid:1, open:1, uncollectible:1, draft:1, 'void':1};
function planMoneyBad(b){
 var has=function(k){return b[k]!==undefined&&b[k]!==null;};
 if(has('paid')&&!(typeof b.paid==='number'&&isFinite(b.paid)&&b.paid>=0&&Math.floor(b.paid)===b.paid))
  return {k:'paid', why:'its paid, the money taken this month in cents, is not a whole number at or above nought'};
 if(has('currency')&&!(typeof b.currency==='string'&&/^[a-z]{3}$/.test(b.currency)))
  return {k:'currency', why:'its currency is not a three letter code'};
 if(has('renewal')&&!(typeof b.renewal==='string'&&PLAN_RENEWAL[b.renewal]))
  return {k:'renewal', why:'its renewal, what happened to the last monthly bill, is not a word Stripe uses'};
 if(has('changed')&&!(typeof b.changed==='string'&&!isNaN(Date.parse(b.changed))))
  return {k:'changed', why:'its changed, the day the tier last changed, is not a date'};
 if(has('prorated')&&!(typeof b.prorated==='number'&&isFinite(b.prorated)&&b.prorated>=0&&b.prorated<=1))
  return {k:'prorated', why:'its prorated, the share of the month left at a tier change, is not between nought and one'};
 return null;}
function planFromServer(prev,b,unique,today){
 var pv=(prev&&typeof prev==='object')?prev:{};
 var at=(typeof today==='string'&&!isNaN(Date.parse(today)))?today:new Date().toISOString();
 var bad=(b&&typeof b==='object')?(PLAN_BY[b.tier]?planMoneyBad(b):{k:String(b.tier)}):null;
 if(bad){
  var k=planOf(prev,at).k, lv=planState(prev,at)==='live';
  return {plan:pv, same:true, refused:bad.k, why:bad.why||null, was:k, now:k, wasLive:lv, nowLive:lv,
   status:(typeof pv.status==='string')?pv.status:'', wasStatus:(typeof pv.status==='string')?pv.status:''};}
 var paid=!!(b&&typeof b==='object'&&PLAN_BY[b.tier]&&b.tier!=='free'&&b.tier!=='gift');
 var next;
 var n=Array.isArray(unique)?unique.length:Number(unique); if(!isFinite(n)||n<0)n=0;
 var wasPaid=!!(PLAN_BY[pv.tier]&&pv.tier!=='free'&&pv.tier!=='gift');
 if(!paid)next={tier:'free',status:'',granted:0,carried:0,
  base:wasPaid?Math.max(GIFT_N,Math.floor(n)):((pv.tier==='free'&&pv.base!=null)?pv.base:null),
  since:wasPaid?at:((pv.tier==='free'&&typeof pv.since==='string')?pv.since:null),
  until:null,ends:null};
 else {
  var since=(typeof b.since==='string')?b.since:null, until=(typeof b.until==='string')?b.until:null;
  /* THE DAY A STOPPED PLAN STOPS. Stopping on the payment page leaves tier,
     status and period exactly where they were until the month runs out, so
     same read true and the host said nothing to a person who had just
     pressed stop. ends is the one field that moves, so it is compared below
     with the rest. A server from before it sends no such key, and that is
     read as what the record already held rather than as a plan that renews,
     so an older server cannot clear a day a newer one wrote. It is not a new
     period, so base and the grant are untouched by it. */
  var ends=('ends' in b)?((typeof b.ends==='string')?b.ends:null):(pv.ends==null?null:pv.ends);
  var moved=(pv.since==null?null:pv.since)!==since;
  var fresh=(pv.tier!==b.tier)||moved;
  /* on the word the record was last read with, not on planState: a record
     read as ended by its own end date (planPast) is still the plan that
     stopped, and reading it back cancelled must restart free from here, or
     the paid month is charged against the free weeks again */
  var onWord=wasPaid&&!!PLAN_LIVE[pv.status];
  var stopped=!fresh&&onWord&&!!PLAN_DEAD[b.status];
  /* PATTERNS FOLLOW THE MONEY, above. hold is a moved period whose bill is
     not paid; share is a tier change inside this period with its share
     named. A period that moved and changed tier in one read starts from the
     old tier's whole grant, since the change was made inside the new one. */
  var hold=moved&&onWord&&typeof b.renewal==='string'&&b.renewal!=='paid'&&!PLAN_DEAD[b.status];
  var chAt=(typeof b.changed==='string')?Date.parse(b.changed):NaN, sAt=since?Date.parse(since):NaN;
  var share=(!hold&&onWord&&pv.tier!==b.tier&&typeof b.prorated==='number'&&isFinite(chAt)
   &&(!isFinite(sAt)||chAt>=sAt))?b.prorated:null;
  var base=(stopped||(fresh&&!hold&&!(share!==null&&!moved)))?Math.max(GIFT_N,Math.floor(n))
   :(pv.base==null?null:pv.base);
  var carried=(fresh&&!hold&&!(share!==null&&!moved))?0:(pv.carried||0);
  /* a held period keeps the grant it had, and a hold that also changed tier
     names the old tier's grant, or planAllowance would read nought as none
     written and open the new tier's whole one on the unpaid month */
  var granted=(fresh&&!hold)?0:(pv.granted>0?pv.granted:(hold&&pv.tier!==b.tier?PLAN_BY[pv.tier].grant:(pv.granted||0)));
  if(share!==null){
   var oldG=PLAN_BY[pv.tier].grant, newG=PLAN_BY[b.tier].grant;
   var from=(!moved&&pv.granted>0)?Math.floor(pv.granted):oldG;
   granted=from+Math.round((newG-oldG)*share);
   /* down: what was opened stays opened, and no more than the lower tier's
      whole grant is left to open */
   if(newG<oldG){
    var spent=Math.max(0,n-Math.max(GIFT_N,base==null?GIFT_N:Number(base))-carried);
    granted=Math.min(granted,spent+newG);}
   /* nought would read as no grant written, and planAllowance would hand
      out the tier's whole one, so the least it can be is one */
   granted=Math.max(1,granted);}
  /* in the blank's own key order (schema.js), so a record written here and
     the same record after the boundary serialise the same */
  next={tier:b.tier, status:(typeof b.status==='string')?b.status:'',
   granted:granted, carried:carried, base:base,
   since:hold?(pv.since==null?null:pv.since):since, until:until, ends:ends};}
 var eq=function(k){return (pv[k]==null?null:pv[k])===(next[k]==null?null:next[k]);};
 var was=planOf(prev,at), now=planOf(next,at);
 return {plan:next, same:['tier','status','since','until','ends'].every(eq),
  was:was.k, now:now.k, wasLive:planState(prev,at)==='live', nowLive:planState(next,at)==='live',
  status:next.status, wasStatus:(typeof pv.status==='string')?pv.status:'',
  ends:next.ends, wasEnds:(pv.ends==null?null:pv.ends)};}
/* ============================================================
   SIGHT, READ OFF SIGHT. Everything below is arithmetic over the one table at
   the top of this file and a plan record, and none of it knows what a surface
   is.

   THE TIERS IN ORDER, as keys: every row of PLANS but the gift, which is given
   once and is never a tier a person is on, so it has no rank. Free is the
   floor, rank 0. planOf is what puts a person on a rung, so a record that says
   tier three and is cancelled, one that names a tier this build has never
   heard of and one with no plan at all all read free here, the same way they
   read free for the allowance. Nothing in this section reads pl.tier.
   ============================================================ */
const TIER_KEYS=PLANS.filter(function(p){return p.k!=='gift';}).map(function(p){return p.k;});
function planRank(k){ return TIER_KEYS.indexOf(k); }
/* WHAT THIS PLAN CAN SEE. sees maps every key in SIGHT to a boolean, so a
   caller never has to treat a missing key as an answer, and locked is the rows
   it cannot, in table order, which is what a lock has to name. tier is the key
   of the rung in force.

   gift, when true, is a person inside the gift, and they see every row. The
   ruling is DECISIONS.md: "A new person gets 100 patterns, free, with
   everything visible. They explore the whole app until the gift is spent.
   Then it reverts." It was kept at round PK ("the gift stays as ruled") and
   REVIEW-arch/TALLY.md ruling 8 says it plainly: "whole reading visible while
   it lasts". This read the plan alone, and the gift has no rank because it is
   not a tier, so a new person on their first screen was handed a padlock over
   the saboteurs the engine had already found in their own answers, before
   they had seen anything worth paying for.

   THE GIFT IS NOT A TIER, AND THIS DOES NOT MAKE IT ONE. tier still says the
   rung in force, planOf is untouched, and nothing here writes a plan: a gift
   person reads free everywhere the plan is asked, the allowance, the ladder,
   the tiers page's "You are on this" and checkout. It opens sight and nothing
   else, so it reaches nothing that costs money to serve, and the cohort lead
   suite, which is tier four's and is not sight at all, stays where it was.
   The caller decides whether somebody is inside the gift (planInGift, off
   their own meter), because a worked example has a meter too and its history
   is not the viewer's gift. With no second argument this reads exactly as it
   always did. now is optional, for the gate, and reaches planOf, which reads
   the end date (planPast). */
/* THE OWNER'S FULL ACCESS, 21 December (quiz v3 slice 0c). Page memory and
   nothing else: it is never on the record, the draft, the export or the
   outbox, so a pasted record or an edited file can not carry it, and a reload
   forgets it. The host sets it only after the server has said, in a /v1/me
   answer it just read, that this session is the owner's (ui/auth.js,
   authMvpaGo). It lifts SIGHT, what a plan lets a person see, and moves no
   money: the tier, the allowance and the billing read are exactly what they
   were. */
var PLAN_OWNER=false;
function planOwnerSet(v){ PLAN_OWNER=(v===true); }
function planOwnerOn(){ return PLAN_OWNER; }
function planSight(pl,gift,now){
 var t=planOf(pl,now), at=planRank(t.k), sees={}, locked=[];
 SIGHT.forEach(function(g){
  var ok=!!gift||PLAN_OWNER||at>=planRank(g.need); sees[g.k]=ok; if(!ok&&g.built!==false)locked.push(g);});
 return {tier:t.k, gift:!!gift, sees:sees, locked:locked, all:locked.length===0};}
/* Whether one thing is visible on this plan. A key that is not in SIGHT is not
   a thing the product gates and answers false, the same straight no the old
   version gave a rung that did not exist. gift is planSight's. */
function planSees(pl,kind,gift){ return planSight(pl,gift).sees[kind]===true; }
/* THE TIER THAT UNLOCKS A THING, as its PLANS row, or null for a key SIGHT does
   not hold. This is what a lock names. */
function planNeed(kind){
 var g=SIGHT.filter(function(x){return x.k===kind;})[0];
 return g?PLAN_BY[g.need]:null;}
/* WHAT A TIER SEES, and WHAT IT ADDS OVER THE ONE BELOW IT, by tier key. The
   tiers page prints the second, which is the only thing about a tier's sight
   that is news: everything a rung sees, the rung below saw too. Both are SIGHT
   rows, so a caller reads nm and what off them and types neither. */
function planSeesAt(k){
 var at=planRank(k); return at<0?[]:sightRows().filter(function(g){return planRank(g.need)<=at;});}
function planAdds(k){
 return sightRows().filter(function(g){return g.need===k;});}
/* WHAT A PLAN SEES, SAID AS ONE CLAUSE for a sheet that has a line for it. The
   reading everybody has is the stem, and what the plan adds is a list off
   SIGHT, so this types no rung. Inside the gift it says the gift is why, since
   it sits under "Your tier: Free" on the tiers page, and a free person told
   they see the whole chain with no reason given would read it as what free
   is. */
function planSightSay(pl,gift){
 var s=planSight(pl,gift), seen=sightRows().filter(function(g){return s.sees[g.k];}).map(function(g){return g.nm;});
 return 'your own reading'+(seen.length?', with '+planList(seen):', without what is running it')
  +(gift?', while your gift lasts':'');}
/* THE LOCKED ROWS, GROUPED BY THE TIER THAT UNLOCKS THEM, as clauses: saboteurs,
   unlocked on tier one and above. Both the tiers page and a partly locked
   preset say this, so it is said here once. keys are SIGHT keys. */
function planLockedSay(keys){
 var by={}, order=[];
 keys.forEach(function(k){var g=SIGHT.filter(function(x){return x.k===k;})[0]; if(!g||g.built===false)return;
  if(!by[g.need]){by[g.need]=[]; order.push(g.need);}
  by[g.need].push(g.nm);});
 return order.map(function(n){
  return planList(by[n])+', unlocked on '+planNmIn(PLAN_BY[n])+' and above';}).join('; ');}
/* WHAT AN UPGRADE WOULD UNLOCK, as the next rung up that adds anything to see,
   with the rows it adds. null when everything is visible already. It never
   skips a rung that adds something, so a person on free is told tier one, not
   tier three. Inside the gift everything is visible already, so it is null:
   a worked example told a gift person that saboteurs "open on tier one" on
   their own profile, where they were open that minute.

   A TIER THAT CANNOT BE BOUGHT IS NOT AN UPGRADE, 5 December. Until then tier
   four added no sight, so this never reached it. The energy body made it add
   one (SIGHT, above), and a person on tier three was then told the next rung
   was Practitioner, which planBuyable says is closed until it is built: a
   door offered onto a wall. Skipping it returns exactly what every tier got
   before the row landed. */
function planNextSight(pl,gift){
 if(gift)return null;
 var at=planRank(planOf(pl).k);
 for(var i=at+1;i<TIER_KEYS.length;i++){
  if(!planBuyable(TIER_KEYS[i]))continue;
  var add=planAdds(TIER_KEYS[i]);
  if(add.length)return {to:PLAN_BY[TIER_KEYS[i]], adds:add};}
 return null;}
/* ALLOWANCE. What is left to open this period. The gift is spent first and
   spent once, because it is a gift and not a monthly grant. Spend is never
   stored: it is always the unique count minus what has been granted, so the
   two cannot drift. */
function planAllowance(pl,uniqueCount,giftAt,now){
 /* IT TAKES A COUNT, AND IT NOW SAYS SO RATHER THAN TRUSTING IT.

    Two shapes of the same word live in this codebase and they are easy to
    confuse. `CURP.meter.unique` is the array of pattern keys, and
    `meterRead().unique` is already its length. The plan panel reads the
    second, which is correct, and I misread it as the first and changed a
    caller that was never broken. Checked afterwards, properly: that field is
    a number, and no build has ever shown a person a NaN here.

    What is worth keeping from the wrong turn is the guard. An array coerces
    to NaN the moment it holds more than one item, so a future caller handing
    this a list would put an unreadable number on the one surface that tells
    somebody what they have paid for and what is left. This takes either
    shape and can no longer emit NaN from any input. Array.isArray rather
    than a length check, because a string has a length too and the first cut
    read "x" as one pattern spent.

    The rule this broke is the one already written down here: reproduce the
    failure before fixing it. A direct call with a hand made array is not the
    caller, and I did not go and look at what the caller actually passes. */
 var n=Array.isArray(uniqueCount)?uniqueCount.length:uniqueCount;
 n=Number(n); if(!isFinite(n))n=0;
 var used=Math.max(0,n);
 var giftLeft=Math.max(0,GIFT_N-used);
 if(planInGift(used))return {source:'gift', left:giftLeft, of:GIFT_N, inGift:true,
  base:0, spent:used, runs:Math.floor(giftLeft/RUN_MIN), weeks:0, renews:null,
  /* what it is of, in words. "92 of the gift left" says ninety two of what. */
  say:giftLeft+' patterns left of the '+GIFT_N+' you were given'};
 var t=planOf(pl,now), st=planState(pl,now);
 /* The grant comes from the tier that is IN FORCE, not from the number
    written on the record, unless the plan is live and the host has written
    one for this period, which is how proration and a carried remainder
    arrive. A cancelled record carrying granted 400 must not spend 400: it
    drops to free and gets free's ten, which is the honest behaviour and not
    the punitive one. */
 var granted=(st==='live'&&pl&&pl.granted>0)?Math.floor(pl.granted):t.grant;
 /* SPEND IS PER PERIOD, which needs a baseline and cannot be derived from a
    lifetime count. The first build subtracted every address ever opened from
    one month's grant, so somebody in their ninth month read nothing left on
    the day the month opened. base is the unique count when the current period
    began, written by the host when it writes the grant, and it defaults to the
    end of the gift so a record that has never had a period still reads
    correctly on its first one. */
 /* AND IT IS NEVER BELOW THE END OF THE GIFT. That default never fired: the
    schema wrote a literal 0 into every new record, 0 is not null, so every
    record read base 0, the gift's hundred were charged against the first free
    week, and the allowance read nought from the moment the gift ran out, for
    good. The schema no longer writes it, and the floor is here as well because
    every record saved before that fix still carries the 0 on disk. It is the
    rule and not a clamp: a period cannot open on ground the gift already paid
    for, so a baseline under the gift's end, written by anybody, charges the
    gift twice. The stored value is left as written. */
 var stored=(pl&&pl.base!=null&&isFinite(pl.base))?Number(pl.base):null;
 var base=Math.max(GIFT_N,stored===null?GIFT_N:stored);
 var spent=Math.max(0,used-base-Math.max(0,(pl&&pl.carried)||0));
 /* A PLAN THAT ENDED BY ITS OWN DATE, never read back stopped (planPast), still
    carries the paid period's base, because no read was there to restart free
    the way planFromServer does. Charged from that base, the paid month's
    opening lands on the free weeks and free reads nought for months, the trap
    the run measured at step h. What the paid period granted was paid for, so
    free is charged only for what is opened past it. */
 if(st==='ended'&&pl&&PLAN_LIVE[pl.status]&&PLAN_BY[pl.tier])
  spent=Math.max(0,spent-(pl.granted>0?Math.floor(pl.granted):PLAN_BY[pl.tier].grant));
 /* FREE BANKS, RULED IN DECISIONS: "the grant banks, the surface says it is
    banking". Nothing in a one file build starts a new week, so free was ten
    once and then never again. It is derived instead of written: every week
    since the gift ran out adds the tier's grant, and spend is everything opened
    past the gift. Nothing is stored but the date the gift ran out, which
    meterRun stamps as a fact about the meter, so a week cannot fail to start
    because no host was there to start it.

    Only while no host has written a period of its own. A record whose baseline
    sits past the gift's end had a period written by the record store, and the
    store that wrote it writes the next one. */
 var weeks=1, total=granted;
 /* AND AFTER A PAID PLAN STOPS, FROM THE DAY IT STOPPED (planFromServer and
    planFreeFrom). That record's base sits past the gift because a period was
    written, and on the rule above it read one grant of ten and never another,
    so free opened ten patterns once and then nothing for good. */
 /* the end day first, then the gift's end. It was the gift's end whenever base
    sat on it, which a paid month that opened the moment the gift ran out also
    does, so the paid months were banked as free weeks: measured, a tier two
    month ended on day 30 read 60 free on day 40, where free from the end is
    20 (tests/money.js) */
 var from=(t.k!=='free')?null:(planFreeFrom(pl,now)||(base===GIFT_N?giftAt:null));
 if(t.k==='free'&&(base===GIFT_N||from)){ weeks=planWeeks(from,now); total=granted*weeks; }
 var left=Math.max(0,total-spent);
 /* WHEN NEW ONES ARRIVE, as an ISO day or null, so a sentence that names the
    day can be left out rather than invent one. A paid tier renews on the paid
    period's end, which the server sends as until. Free renews at the start of
    its next week, counted from the same day the weeks are. */
 var fromMs=from?new Date(from).getTime():NaN;
 var renews=(t.k==='free')
  ?(isFinite(fromMs)?new Date(fromMs+weeks*WEEK_MS).toISOString():null)
  /* and a card that did not go through names no day: new ones arrive when it
     does, which is not a date anybody knows (PATTERNS FOLLOW THE MONEY) */
  :((st==='live'&&pl.status!=='past_due'&&typeof pl.until==='string'&&!isNaN(Date.parse(pl.until)))?pl.until:null);
 /* HOW MANY RUNS THAT IS, which is the unit a person actually acts in. Counted
    against the smallest run and not the largest: a run costs the minimum for
    what was picked, so what an allowance buys is answered by the floor. Saying
    nought runs on ten patterns was true only while every run cost twenty five. */
 var runs=Math.floor(left/RUN_MIN);
 return {source:t.k, left:left, of:total, inGift:false, base:base, spent:spent,
  runs:runs, weeks:weeks, renews:renews,
  say:!granted?'nothing left to open'
   /* more than one week's grant is only reachable by banking, and "18 of 10"
      says nothing, so a bank says what it is and what arrives next */
   :(left>granted?(left+' banked, and '+granted+' more arrive each '+t.per)
   :(runs>0?(left+' of '+granted+' left this '+t.per)
    /* ONLY FREE BANKS. A paid tier at nought read "0 left this month, banking
       toward a run of 4", which is false: a paid period carries nothing over
       (planFromServer writes carried 0 on every new one). So a paid tier says
       what is left and nothing about a bank, and the plan sheet adds the day
       new ones arrive off renews. */
    :(t.k==='free'?(left+' left this '+t.per+', banking toward a run of '+RUN_MIN)
     :(left+' left this '+t.per))))};}
/* THE DAY FREE COUNTS FROM WHEN IT IS NOT THE GIFT'S END: the day a paid plan
   stopped. A free record written by planFromServer off a paid one carries it as
   since; a paid tier read back stopped carries the day it stops as ends, or the
   end of its period as until. null when the record names none, and then free
   reads one grant, the way it always did. */
function planFreeFrom(pl,now){
 if(!pl)return null;
 var ok=function(d){return (typeof d==='string'&&!isNaN(Date.parse(d)))?d:null;};
 if(pl.tier==='free')return ok(pl.since);
 if(planState(pl,now)==='ended')return ok(pl.ends)||ok(pl.until)||ok(pl.since);
 return null;}
/* A LIST SAID THE WAY A PERSON SAYS IT: a, b and c. */
function planList(a){
 return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* WHAT AN UPGRADE WOULD BUY, said in the two things a tier actually changes.
   Never phrased as what a person is missing out on, because the product does
   not sell by making somebody feel short. */
function planUpgrade(pl){
 var now=planOf(pl);
 var i=PLANS.map(function(p){return p.k;}).indexOf(now.k);
 var nxt=null;
 /* the next rung that can be bought. A closed rung is not offered as the next
    step, because the step this names becomes a "Move to" button, and a button
    that opens a refusal is the dead press the house rules out. */
 for(var j=i+1;j<PLANS.length;j++){if(PLANS[j].k!=='gift'&&planBuyable(PLANS[j].k)){nxt=PLANS[j];break;}}
 if(!nxt)return null;
 /* what the next rung lets a person see that this one does not, off SIGHT */
 var moreSight=planAdds(nxt.k);
 /* A DIFFERENCE ONLY MEANS SOMETHING WHEN THE PERIODS MATCH. Free is ten a
    week and tier one is four hundred a month, and subtracting one from the
    other gave "390 more a month", which is arithmetic over two different
    units. Across a period boundary the tier states its own figure instead. */
 var same=(nxt.per===now.per);
 var moreGround=same?(nxt.grant-now.grant):nxt.grant;
 return {to:nxt, ground:moreGround>0?moreGround:0, sight:moreSight, same:same,
  say:(moreGround<=0?'the same ground'
     :same?(moreGround+' more of new ground a '+nxt.per)
     :(nxt.grant+' of new ground a '+nxt.per))
   +(moreSight.length?', and it shows you your '+planList(moreSight.map(function(g){return g.nm;})):'')};}

/* ============================================================
   WHAT AN ALLOWANCE IS WORTH, in the units people already price
   against. Every figure here is the codex's own, quoted:

     "Therapy tends to release one to six patterns per session, if
      you are lucky. Meditation, six to twelve patterns per twenty
      minute practice. Breathwork, similar. Plant medicine depends
      on exposure."

   Plant medicine is deliberately absent from the table. The book
   gives no figure for it and inventing one to make a comparison
   look good is the fastest way to lose an argument with somebody
   who has done it.

   TWO RULES ON HOW THIS MAY BE SAID.

   It is a claim about THROUGHPUT, never about outcome. How many
   patterns a thing releases is measurable against the book. What a
   person's life does afterwards is not, and the evidence tier does
   not carry it. So the copy says "as many patterns as", never "the
   same as" and never "instead of".

   And the low end is the one that gets said. A range of one to six
   quoted at six is the most flattering reading of your own number,
   which is exactly the reading a hostile reader will check first.
   ============================================================ */
const EQUIV=[
 {k:'therapy', nm:'therapy sessions',        lo:1,  hi:6,   unit:'a session',
  d:'One to six patterns a session, if you are lucky.'},
 {k:'medit',   nm:'thirty minute sittings',  lo:9,  hi:18,  unit:'per thirty minutes',
  d:'Six to twelve per twenty minutes, so nine to eighteen per half hour.'},
 {k:'breath',  nm:'breathwork sessions',     lo:9,  hi:18,  unit:'per thirty minutes',
  d:'The same rate as meditation.'},
 {k:'month',   nm:'months of daily practice',lo:270,hi:540, unit:'thirty minutes a day',
  d:'A month of half an hour every day, at the meditation rate.'}];
/* the second clause was the team's reasoning printed to the person. The
   reason a person needs is the first one, and tests/engine.js holds it. */
const EQUIV_NONE='Plant medicine is not on this list, because the book gives no rate for it.';
/* how many of a thing an allowance is worth. the low end first, because the
   low end is the claim that survives being checked. */
function equivOf(patterns,k){
 var e=EQUIV.filter(function(x){return x.k===k;})[0];
 if(!e||!(patterns>0))return null;
 return {k:k, nm:e.nm, lo:patterns/e.hi, hi:patterns/e.lo,
  /* the sentence, at the conservative end and phrased as throughput */
  say:'as many patterns as '+fmtN(patterns/e.hi)+' '+e.nm+' would release'};}
function fmtN(n){
 if(n>=10)return String(Math.round(n));
 if(n>=1)return String(Math.round(n*10)/10);
 return String(Math.round(n*100)/100);}
/* the one line a rung gets to say about itself, and it is the meditation month
   because four hundred a month lands inside two hundred and seventy to five
   hundred and forty, which IS a month of half an hour a day. */
function planWorth(patterns){
 var m=equivOf(patterns,'month'), t=equivOf(patterns,'therapy');
 if(!m||!t)return '';
 /* THE TEST IS WHETHER THE RANGE CONTAINS ONE, not whether a ratio is near
    it. Four hundred over the high rate is 0.74 months and over the low rate
    is 1.48, so a month sits inside the band and the honest sentence is "about
    a month". Comparing the conservative end to one instead said sixty seven
    therapy sessions, which is true and is the wrong unit. */
 if(m.lo<=1&&m.hi>=1)
  return 'About what a month of half an hour of practice every day would release.';
 if(m.lo>1)return 'About what '+fmtN(m.lo)+' months of half an hour a day would release.';
 return 'As many patterns as '+fmtN(t.lo)+' therapy sessions would release.';}

