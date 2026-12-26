/* ============================================================
   PRACTITIONER MODE. A switch, a door and a sketch. Round LL.

   His words, and they draw the line this file stops at: "Add a practitioner
   mode to the profile. If I turn it on, it adds a new tab item called
   practitioner... I can see my customers, and then I can view their profile.
   I don't want that set up now. The technology, what I do want is the
   profile toggle on and off. The profile tab item being our main nav item
   being added when I toggle it on and a very rough framework."

   So three things and no fourth. The switch is accTog in ui/account.js,
   stored as a DEVICE setting through pracSwitch below and never on a profile,
   see pracOn.
   The door is the fifth section in the bar, written shut into the document
   and opened here. The sketch is the page behind it.

   NOTHING HERE READS ANOTHER PERSON'S RECORD WITHOUT THEIR OWN YES. Sharing
   is ui/praclive.js's, against the real server, consent first on the
   client's own device (C1), a visible list of who has sight (P3, and C2 on
   their own Privacy page), and one press to take it back (Disconnect). The
   worked examples below are the owner's own roster and carry no such grant
   because nothing about them is anybody's record.
   ============================================================ */
/* A DEVICE SETTING, THE SAME FIX AS THE SOUND SWITCH, 2 October. This was
   stored on the profile through uiSet, which saves the profile, so on a worked
   example the switch slid on, the save was refused with "Nothing saved on a
   worked example.", the door never opened and the person was left looking at a
   switch that said on over a menu that said nothing. Whether this browser
   shows the Practitioner section is a fact about the person using it, not
   about whose record is loaded, and a worked example has no record to write.

   The device key wins once written. A device never asked reads the profile's
   own ui.practitioner, which is what a person who turned it on before this
   existed wrote, so nobody loses the door to an update. PRAC_SESSION is what
   was asked for this visit, first, so a browser that would not keep the
   setting still does what the switch says until the page is closed. */
var PRAC_SESSION=null;
function pracOn(){
 if(PRAC_SESSION!==null)return PRAC_SESSION;
 var d=(typeof devGet==='function')?devGet('practitioner'):null;
 if(d!==null)return d===true;
 return !!(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.practitioner);}
/* the one writer. It reports a store that will not keep it, in words that are
   true, and opens or shuts the door either way, because what a person sees is
   the state and not the write. */
function pracSwitch(on){
 PRAC_SESSION=!!on;
 var r=(typeof devSet==='function')?devSet('practitioner',!!on):{ok:false,err:'NoStore'};
 if(r.ok)PRAC_SESSION=null;
 if(typeof applyUiPrefs==='function')applyUiPrefs(); else pracPaint();
 if(typeof status==='function'&&!r.ok)
  status('Practitioner mode is '+(on?'on':'off')+' for this visit only. This browser would not keep the setting.','fail');
 return r.ok;}

/* THE SURFACE'S OWN RULES, injected once, the way accProfCss carries the
   profiles section's, because the shell stylesheet is held by another seat.

   The first line is the one head.html asks every new section for: "a section
   key with no line here is not hidden, it shows every group at once." With
   Practitioner pressed and no line, all five groups showed in the second
   row. It is only ever needed once start up has written data-sec onto the
   bar, which is after this has run, so carrying it here loses nothing a
   stylesheet line would have had.

   REBUILT, PHASE 1 OF THE PRACTITIONER PAGE'S OWN REDRAW, on the owner's
   own ruling (CLAUDE.md quotes it verbatim): the left rail comes back,
   carrying the client list that used to sit in the centre column; the right
   rail carries three sections now instead of Selection alone, What is
   running in front of it and Notes behind it; the centre is the client's
   name and their body figure and nothing else. The three column grid this
   replaces (.pr-cols/.pr-mid/.pr-list-col and the ring card rules under
   them) is gone with it: a rail section already folds, already has a tap
   floor on its header and already keeps its own scroll, so building a
   second set of the same mechanics inside the page was three ways to do one
   job, and the two drifted the day the rail's own padding changed and this
   page's copy of it did not. */
function pracCss(){
 if(document.getElementById('pr-css'))return;
 var st=document.createElement('style'); st.id='pr-css';
 st.textContent=[
  /* one literal and not two: split across two, the voice gate read the first
     half as a figure's label standing over the second */
  '@media not all and (max-width:720px){.top[data-sec="practitioner"] #tabbar .tabgrp:not([data-sec="practitioner"]){display:none}}',
  /* LEFT RAIL: ONLY THE CLIENT LIST. Every other .lsec in #lpanel is built
     for the Field or the Ritual page and has no job here; #flownew is not
     a .lsec at all (ui/ritual.js owns it) and this rule still has to catch
     it, the same way the Field's own practitioner-adjacent rules do. */
  'body.tab-prac .mid #lpanel>*:not(.lfold):not([data-sec="prlist"]){display:none!important}',
  /* RIGHT RAIL: CLIENT, WHAT IS RUNNING, SELECTION, NOTES, IN THAT ORDER, his
     words: "the right rail is our system information window." The client's
     own section (pracRail, below) is the 29 November information rail's
     ("the right practitioner rail will give information on that particular
     user") and stands first, merged 30 November. The four sections sit in
     the document in that order already (shell/body.html), so this rule only
     has to hide every stranger, never reorder anything. */
  'body.tab-prac #rpanel>*:not(.rfold):not([data-sec="client"]):not([data-sec="prrun"]):not([data-sec="sel"]):not([data-sec="prnotes"]){display:none!important}',
  /* AND HIDDEN ON EVERY OTHER TAB, the half of the rule a one-sided
     ":not([data-sec=...])" cannot carry: #prrun and #prnotes are real
     .lsec rows that sit in the document all the time (shell/body.html), so
     off this page their own fold header still has height even folded shut,
     and tests/insightrail.js caught both printing after Selection on Field,
     Energy and Compass, which is the rule against anything living after
     Selection (CLAUDE.md, 18 November) this page is the one named exception
     to, Notes included, and only on its own tab. The same shape every other
     one-tab rail section already uses (".av-rail" on avrel/avbec, head.html). */
  /* and #prlist the same, on the left: an empty Clients header stood in the
     left rail of Field, Avatar, Summary and Intake for everyone, practitioner
     mode on or off, until 29 November. tests/practitioner.js OFFTAB holds it. */
  'body:not(.tab-prac) [data-sec="prrun"],body:not(.tab-prac) [data-sec="prnotes"],body:not(.tab-prac) [data-sec="prlist"]{display:none!important}',
  /* BOTH RAILS KEEP THEIR USUAL TRACKS, open or folded: this page reuses the
     grid every other three-column surface already has rather than drawing
     a second one, which is the asymmetry a design review would catch on any
     other page and is caught here before it ships. */
  '@media (min-width:1181px){'
   +'body.tab-prac .mid{grid-template-columns:336px minmax(0,1fr) 336px}'
   +'body.lshut.tab-prac .mid{grid-template-columns:58px minmax(0,1fr) 336px}'
   +'body.rshut.tab-prac .mid{grid-template-columns:336px minmax(0,1fr) 58px}'
   +'body.lshut.rshut.tab-prac .mid{grid-template-columns:58px minmax(0,1fr) 58px}}',
  /* the Selection empty line names what to press on this page and not the
     Field's address, law, saboteur and core, none of which is here */
  'body:not(.tab-prac) #pr-selnone{display:none}',
  'body.tab-prac #rdrill-none{display:none!important}',
  '#rdrill[style*="block"]~#pr-selnone{display:none}',
  '.pr-wrap{display:flex;flex-direction:column;gap:14px;width:100%;max-width:640px;margin:0 auto;padding:4px 2px 28px}',
  /* THE SORT, A CENTRED PAIR, ruled: "Attention" first because that is the
     direction a practitioner actually works a roster in, DECISIONS.md's
     own rule for a group view. One control sorts both the real clients and
     the examples beneath them, each within its own group. */
  '.pr-sort{display:flex;align-items:center;justify-content:center;gap:8px;margin:2px 0 12px}',
  '.pr-sort button{min-width:44px;min-height:var(--tap);padding:0 16px;border-radius:999px;'
   +'border:1px solid var(--edge);background:transparent;color:var(--dim);font-family:var(--sans);'
   +'font-size:13px;cursor:pointer}',
  '.pr-sort button[aria-pressed="true"]{color:var(--ink);border-color:var(--c);background:var(--panel-2)}',
  '.pr-rail-h{display:flex;align-items:center;gap:10px;margin:18px 2px 8px;font-family:var(--sans);'
   +'font-size:13px;font-weight:600;color:var(--ink)}',
  '.pr-rail-h:first-of-type{margin-top:4px}',
  '.pr-rail-h button{margin-left:auto;min-height:var(--tap);min-width:44px;padding:0 12px;border-radius:999px;'
   +'border:1px solid var(--edge);background:transparent;color:var(--ink);font-family:var(--sans);'
   +'font-size:12.5px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}',
  '.pr-rail-h button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
  '.pr-list-col{display:flex;flex-direction:column;gap:0}',
  '.pr-client{width:100%;text-align:left;background:transparent;border:0;border-bottom:1px solid var(--edge);'
   +'display:flex;gap:10px;align-items:flex-start;padding:10px 4px;min-height:56px;cursor:pointer;'
   +'font-family:var(--sans)}',
  '.pr-client:last-child{border-bottom:0}',
  '.pr-client:hover{background:var(--panel-2)}',
  '.pr-client.on{box-shadow:inset 3px 0 0 var(--c);background:var(--panel-2)}',
  '.pr-client[aria-disabled="true"]{cursor:default;color:var(--mid)}',
  /* THE ROW CIRCLE IS A TINY COPY OF THE CENTRE RING (pracMiniRing), one arc
     a seat, so the shape of a client's field reads at a glance, closed. A
     client with nothing published yet, or a pending or ended row, wears the
     link glyph this page's own icon set already carries instead. */
  '.pr-cinfo{min-width:0;flex:1 1 auto;display:flex;flex-direction:column;gap:2px}',
  '.pr-cnm{display:block;font-size:14px;color:var(--ink);font-weight:500}',
  '.pr-cnm em{font-style:normal;font-weight:var(--w-text);color:var(--dim)}',
  /* THE ONE VALUE, ruled: a place word, never a tier or a score, in the seat's
     own colour, its meaning on a hover and never printed beside it. A clock
     glyph and "waiting" stand in for a pending connection, and "ended" for
     one that has closed; a dash is an unread field, never a blank cell. */
  '.pr-cst{font-size:13px;line-height:1.5;margin-top:1px;display:flex;align-items:center;gap:5px}',
  '.pr-cst svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;color:var(--dim)}',
  '.pr-empty{padding:13px 4px;font-size:14px;color:var(--dim);line-height:1.6}',
  /* THE CENTRE: NAME, THEN THE FIGURE, NOTHING ELSE. The ring card, the lead
     paragraph under it and the tab switcher between Summary, Body and Field
     all moved or were cut; what is running moved to the rail (pracRunPaint)
     and the figure is the one reading left here. */
  /* the body fills the centre column, on the page's own white */
  '#prbody{display:flex;flex-direction:column;width:100%;height:calc(100dvh - 138px);min-height:520px;border-radius:inherit;overflow:hidden;'
   +'background:var(--bg)}',
  /* on paper: the outline a mid grey hairline, the pills white with ink words */
  '#prbody.pr-paper .pm-vec path{stroke:var(--dim);stroke-opacity:.75;stroke-width:1px}',
  /* the pills carry the dark stage's tokens inline; on paper they take the page's own */
  '#prbody.pr-paper .bm-seatp{--ink:inherit!important;--mid:inherit!important;--dim:inherit!important;--accent:inherit!important;--edge:inherit!important;--edge-2:inherit!important;--fb-glass:#FFFFFF!important;--fb-glass-on:#FFFFFF!important;--fb-shade:transparent!important;--fb-pillbg:#FFFFFF!important}',
  '#prbody.pr-paper .bm-spn,#prbody.pr-paper .bm-spv{color:var(--ink)!important;text-shadow:none!important}',
  '#prac:has(#prbody){padding:0}#prac:has(#prbody) .pr-centre{padding:0;gap:0;border-radius:inherit}.pr-centre:has(#prbody){max-width:none}',
  '#prbody .bm-top,#prbody .bm-fit{display:none}',
  /* the Body page's own phone height for its well (#emap, shell/head.html) */
  '@media (max-width:900px){#prbody{height:min(150vw,600px);min-height:420px}#prbody .pm-well{flex:1;min-height:100%}}',
  '.pr-centre{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;margin:0 auto;padding:4px 2px 8px}',
  '.pr-centre h2{margin:0;text-align:center}',
  '.pr-tags{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}',
  '.pr-conn{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:0;border:0;'
   +'background:transparent;cursor:pointer;border-radius:999px}',
  /* THE BODY IS THE CENTRE, owner ruling 25 December: "that hero element should
     take up the entire center column." As wide as the column, or as tall as
     the window leaves under the bar and the name, whichever comes first. */
  '.pr-fig-wrap{position:relative;width:min(100%,calc((100dvh - 180px)*var(--ar,1.2)))}',
  '.pr-conn-r{margin:0 0 10px}',
  '.pr-fig-wrap svg.pr-outline{display:block;width:100%;height:auto}',
  '.pr-fig-wrap svg.pr-outline path{fill:none;stroke:var(--edge-2);stroke-width:.5;stroke-opacity:.6}',
  '.pr-face{display:none;gap:8px;margin-top:8px}',
  '@media (max-width:900px){.pr-face{display:flex}}',
  '.pr-face button{min-width:44px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--edge);'
   +'background:transparent;color:var(--dim);font-family:var(--sans);font-size:13px;cursor:pointer}',
  '.pr-face button[aria-pressed="true"]{color:var(--ink);border-color:var(--c);background:var(--panel-2)}',
  '.pr-say{font-size:15px;line-height:1.65;color:var(--ink)}',
  '.pr-say p{margin:0 0 6px}.pr-say p:last-child{margin:0}',
  '.pr-figs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
  'button.lp-f{min-height:var(--tap);text-align:left;background:transparent;cursor:pointer;font-family:var(--sans)}',
  'button.lp-f:hover,.pr-pat:hover,.pr-day:hover,.pr-link:hover{background:var(--panel-2)}',
  '.pr-sel{box-shadow:inset 0 0 0 2px var(--accent)}',
  '.pr-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;justify-content:center}',
  '.pr-day{margin:0;width:100%;aspect-ratio:1;min-width:44px;min-height:44px;border-radius:var(--r-xs);'
   +'border:1px solid var(--edge);background:var(--sunk);display:flex;align-items:flex-end;justify-content:flex-end;'
   +'padding:3px 5px;box-sizing:border-box;font-family:var(--num);font-size:11px;color:var(--dim);'
   +'font-variant-numeric:tabular-nums}',
  'button.pr-day{cursor:pointer}',
  '.pr-day.st-completed{background:var(--c);border-color:var(--c);color:var(--bg)}',
  '.pr-day.st-partial{background:linear-gradient(to top,var(--c) 50%,var(--sunk) 50%);border-color:var(--c)}',
  '.pr-day.st-skipped{border-style:dashed;border-color:var(--mid);background:transparent}',
  /* a miss is struck through and not painted red: a missed day is a fact
     about a schedule, and alarm colour on it is a penalty the product rules out */
  '.pr-day.st-missed{background:linear-gradient(135deg,transparent 46%,var(--mid) 46%,var(--mid) 54%,transparent 54%);'
   +'border-color:var(--mid);color:var(--ink)}',
  '.pr-day.st-scheduled{background:transparent;border-color:var(--c)}',
  '.pr-pats{display:flex;flex-direction:column;gap:8px}',
  '.pr-pat{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:var(--tap);width:100%;'
   +'padding:8px 12px;border:1px solid var(--edge);border-radius:var(--r-s);background:transparent;cursor:pointer;'
   +'text-align:left;font-family:var(--sans)}',
  '.pr-pat .lp-st.lp-declined{border-style:dashed}',
  '.pr-link{background:transparent;border:0;border-bottom:1px dotted var(--mid);padding:0;min-height:var(--tap);'
   +'font:inherit;color:var(--ink);cursor:pointer}',
  '.pr-more{align-self:flex-start;min-height:var(--tap)}',
  '.pr-note-ta{width:100%;min-height:72px;background:var(--sunk);border:1px solid var(--edge);color:var(--ink);'
   +'border-radius:var(--r-xs);padding:9px 11px;font-family:var(--sans);font-size:14px;resize:vertical;'
   +'box-sizing:border-box}',
  '.pr-note-ta:focus{border-color:var(--accent)}',
  '.pr-note-item{padding:9px 0;border-bottom:1px solid var(--edge);font-size:13px;color:var(--ink);line-height:1.5}',
  '.pr-note-item:last-child{border-bottom:0}',
  '.pr-note-date{display:block;font-size:11.5px;color:var(--dim);margin-bottom:2px}',
  '.pr-note-form{padding:4px 0 0}',
  /* SENTENCE CASE, NEVER ALL CAPS, CLAUDE.md's voice rule: this read
     uppercase until tests/design.js gate 5 caught it, the same .ac-gh
     treatment (small, bold, dim, a little letter spacing) without the
     text-transform that broke the rule. */
  '.pr-run-sub{font-family:var(--sans);font-size:12.5px;font-weight:600;color:var(--dim);'
   +'letter-spacing:.02em;margin:16px 0 8px}',
  '.pr-run-sub:first-child{margin-top:0}',
  '.pr-meter{height:4px;border-radius:2px;background:var(--sunk);margin-top:7px;overflow:hidden}',
  '.pr-meter i{display:block;height:100%;border-radius:2px;background:var(--c)}'
 ].join('\n');
 document.head.appendChild(st);}

/* THE DOOR, and the one writer of it. Called by applyUiPrefs, so the switch
   and a change of profile both reach it, and once at start up, because
   applyUiPrefs itself does not run at start up and a door that came back
   shut after every reload would be the switch lying about its own state.

   Shut, a person cannot be left standing on the surface whose door just went,
   so they go to the Field, where the app opens. And the bar forgets it was
   in this section: Settings keeps the last section's tabs in sight, and with
   this section's group shut that row would otherwise be empty.

   THE ROW HAS TO MOVE WITH IT, and the first cut did not. Settings presses no
   section, so secAlign found nothing to measure and kept the offset it last
   had, which was Practitioner's: shot at 1600, Field, Intake, Compass and
   Masks sat at x 596, under where Practitioner had been and nowhere near
   Play. secAlign is the one measurement and measures only a pressed section,
   so Play is pressed for the length of one synchronous call and let go. No
   frame is painted between the two writes, so nothing can be seen to flash. */
function pracPaint(){
 var on=pracOn();
 pracCss();
 document.querySelectorAll('#secbar .secb[data-sec="practitioner"],#tabbar .tabgrp[data-sec="practitioner"]')
  .forEach(function(e){e.style.display=on?'':'none';});
 if(on)return;
 var top=document.querySelector('.top');
 /* the bar and the person go home, TABHOME in engine/core.js: Play and the
    Field while the app opened there, Discover since 23 October. Discover's
    one door is its section, so its row has no tab to line up and secAlign
    below returns without measuring, which is correct: nothing is left under
    the section that went. */
 if(top&&top.getAttribute('data-sec')==='practitioner'){
  var k=SECOF(TABHOME), pb=document.querySelector('#secbar .secb[data-sec="'+k+'"]');
  top.setAttribute('data-sec',k);
  if(pb&&typeof secAlign==='function'&&!document.querySelector('#secbar .secb[aria-pressed="true"]')){
   pb.setAttribute('aria-pressed','true'); secAlign(); pb.setAttribute('aria-pressed','false');}}
 if(typeof SEC_LAST!=='undefined')delete SEC_LAST.practitioner;
 if(S.tab===TAB.PRACTITIONER)setTab(TABHOME);}

/* ============================================================
   THE EXAMPLE ROSTER, round PT, kept whole by this rebuild. Built against
   the example roster, never a real person: there is no sign in, no store
   and no grant on this half of the page, and it still says so on every row.

   EVERY NUMBER ON THIS PAGE IS A REAL COMPUTE(), not a guess at one. The
   engine is a function of shared state (S, W, LAW_REC) and not of a profile
   argument, which CLAUDE.md names as the impure core and defers rewriting.
   Rather than duplicate its arithmetic a second time here, which would drift
   from the real engine the day either one changed, pracRead() below points
   that shared state at one example, calls the real compute(), copies out
   what the card needs, and puts the state back exactly as it found it
   before anything else can run. Nothing this file does is allowed to leave
   S, W or LAW_REC pointed at a client: the header's own profile picker, the
   Field and the Avatar all read the same shared state, and a practitioner
   opening a client must not silently become that client everywhere else in
   the app. The swap and the restore happen inside one synchronous call with
   no await between them, so nothing else ever observes the state mid swap. */
var PRAC_SEL=null, PRAC_SORT='attn', PRAC_RCACHE={};
/* TEN, NAMED, ON THE OWNER'S OWN WORD. "Just do 10 of the clients from our
   profiles... let's see what data we can see." PEOPLE carries 44 worked
   examples: the six ICPs (Sofia, Diane, Marcus, Angela, Derek, James), the
   roster around them (Rosa, Ana, Tomas, Nkem, Wren, Abraham, Gordon, Lance),
   and thirty more (Pavel to Mei) added purely to fill three rungs of every
   coherence band, which read as near duplicates of whichever ICP solved the
   same band: a wider list would be longer and not more worth looking at.
   These ten are the six ICPs plus four reference cases chosen to span the
   scale the ICPs do not reach on their own: Gordon near the floor (Contracted,
   a defended field that calls itself fine), Ana in the middle (Oscillating,
   "in the middle of something"), Abraham near the ceiling (Embodied, real
   load still in it), and Wren at the top (Mastery, one thing still held).
   Rosa, Tomas and Nkem were left out as close seconds to Wren, Gordon and
   Diane respectively, and Lance was left out because his table is the
   owner's own simulated self and listing him as a "client" among examples
   reads as the one name on this page that is not an example. */
var PRAC_TEN=['Sofia','Diane','Marcus','Angela','Derek','James','Ana','Wren','Gordon','Abraham'];
function pracRoster(){
 var out=[]; PEOPLE.forEach(function(p,i){if(PRAC_TEN.indexOf(p.nm)>=0)out.push(i);}); return out;}
/* ONE COMPUTE, POINTED AT ONE EXAMPLE, THEN PUT BACK. Mirrors the handful of
   lines in personas.js loadP() that set S from a PEOPLE row (S.dom/doms/
   arcs/roots, S.charge, S.replace, S.law, S.rec, LAW_REC), but never calls
   loadP itself: loadP also repoints CURP, writes $('psel'), and repaints the
   Field and the Avatar, which is loadP's job everywhere else it is called
   and is exactly the wrong thing here. Cached per name, because the roster
   is static data and every one of these fields is a pure function of it. */
/* one door for reading a worked example under its own state: fn is handed the
   engine's reading while that state stands, and everything is put back */
function pracWith(p,fn){
 seedIntake(p);
 var oldDom=S.dom,oldA1=S.a1,oldA2=S.a2,oldDoms=S.doms,oldArcs=S.arcs,oldRoots=S.roots,oldRec=S.rec;
 var oldCharge={},oldReplace={},oldLaw={},oldUnset={},oldSeed={};
 CHARGES.forEach(function(c){oldCharge[c]=S.charge[c];oldReplace[c]=S.replace[c];});
 SINAMES.forEach(function(l){oldLaw[l]=S.law[l];oldUnset[l]=LAW_UNSET[l];oldSeed[l]=LAW_SEED[l];});
 var oldLawRec=LAW_REC;
 /* the named address layer is read by compute beside the charge, so it is
    swapped with the rest. It was not, and every client's loaded list carried
    the addresses the open record's own stories named: Derek read 20 loaded
    on a fresh page and 22 after one story on You. An example row carries no
    layer, so a client is read on its own row's, which is none. */
 var oldAddr=S.addr;
 S.addr=Object.assign({},(p.addr&&typeof p.addr==='object')?p.addr:{});
 S.dom=p.dom;S.a1=p.a1;S.a2=p.a2;
 S.doms=p.doms?p.doms.slice():[p.dom];
 S.arcs=p.arcs?p.arcs.slice():[p.a1,p.a2];
 S.roots=p.roots?p.roots.slice():[];
 buildSoul();
 CHARGES.forEach(function(c){
  S.charge[c]=(p.c&&p.c[c]!==undefined)?p.c[c]:0;
  S.replace[c]=(p.rep&&p.rep[c])||0;});
 /* built through the same door as loadP's (exampleRecord, engine/birth.js):
    this built a blank with the intake answers only, and loadP skips its own
    seeding when a record exists, so opening Clients first left every
    client's Avatar birth empty beside a rail that printed the chart */
 if(!PROF_BY[p.nm])PROF_BY[p.nm]=exampleRecord(p);
 var scratch=PROF_BY[p.nm];
 S.rec=scratch.id||null; LAW_REC=scratch;
 var LS=lawsFor(p);
 SINAMES.forEach(function(l){
  S.law[l]=(LS[l]!==undefined)?LS[l]:(LS._!==undefined?LS._:LAW_DEFAULT);
  LAW_UNSET[l]=false; LAW_SEED[l]=S.law[l];});
 var r=compute(), out=fn(r);
 S.dom=oldDom;S.a1=oldA1;S.a2=oldA2;S.doms=oldDoms;S.arcs=oldArcs;S.roots=oldRoots;S.rec=oldRec;
 CHARGES.forEach(function(c){S.charge[c]=oldCharge[c];S.replace[c]=oldReplace[c];});
 SINAMES.forEach(function(l){S.law[l]=oldLaw[l];LAW_UNSET[l]=oldUnset[l];LAW_SEED[l]=oldSeed[l];});
 LAW_REC=oldLawRec; S.addr=oldAddr;
 /* repair W and DOMAIN, which compute() just overwrote in place, before
    anything else in the app reads them again */
 buildSoul(); compute();
 return out;}
function pracRead(p){
 if(PRAC_RCACHE[p.nm])return PRAC_RCACHE[p.nm];
 return (PRAC_RCACHE[p.nm]=pracWith(p,pracSnapOf));}
function pracSnapOf(r){
/* HELD, NOT CARRYING. compute.js draws this line in its own long comment:
   "carrying" is every address above zero (r.carrying), "held"/"loaded" is
   the much smaller set at or above the display line, sq 4, which is what
   every other surface in this product actually lists and what DQ is built
   from. */
 var loaded=W.filter(function(n){return n.sq>=4;})
  .sort(function(a,b){return b.sq-a.sq;})
  .map(function(n){return {k:n.k,b:n.b,nerve:n.n,a:n.a,d:n.d,sq:n.sq};});
 /* tierDef is TIERDEF's own one sentence for this tier (canon.js), the
    plain meaning round PO's unpack rule requires beside the word: never
    typed here a second time, read off the same table tierOf() reads. */
 var tierObj=(r.complete&&r.tier)?tierOf(r.CQ):null;
 /* THE HEAVIEST CARRYING ADDRESSES, any weight above zero, heaviest first:
    what the example's practice history aims at (engine/pracex.js). Carrying
    and not only held, because Sofia holds nothing above the line and still
    has a heaviest place a practice would be suggested for. */
 var top=W.filter(function(n){return n.sq>0;})
  .sort(function(a,b){return b.sq-a.sq||a.i-b.i;}).slice(0,6).map(function(n){return n.i;});
 /* CARRY, the body figure's own list, every address above zero as {i,sq}:
    one more cut of the same W this function already reads, added for
    bmPracHeat (ui/map.js), which borrows BY by index and needs nothing more
    than that. Phase 1 of the Practitioner rebuild; the figure itself is ui/pracbody.js. */
 var carry=W.filter(function(n){return n.sq>0;}).map(function(n){return {i:n.i,sq:n.sq};});
 var snap={cq:r.CQ,tier:(r.complete&&r.tier)?r.tier:null,tierDef:tierObj?tierObj.def:'',unread:r.unread,
  darkB:r.darkB,loaded:loaded,top:top,carry:carry,
  heaviest:r.heaviest?{k:r.heaviest.k,b:r.heaviest.b,sq:r.heaviest.sq}:null};
 return snap;}
function pracTierWord(snap){return snap.unread||!snap.tier?'not read yet':snap.tier.toLowerCase();}
/* DEVICE STORAGE, NEVER THE PROFILE, keyed generically: 'ex:'+name for a
   worked example, 'g:'+grant id for a live client, round [Phase 1]. A grant
   id outlives any name a practitioner gives it (plNameSet, ui/praclive.js),
   so a note stays on the right client even after a rename. */
function pracNotesAll(){var o=devGet('pracNotes'); return (o&&typeof o==='object'&&!Array.isArray(o))?o:{};}
function pracNotesFor(key){var l=pracNotesAll()[key]; return Array.isArray(l)?l:[];}
function pracNoteAdd(key,text){
 text=(text||'').trim(); if(!text)return false;
 var o=pracNotesAll(), list=pracNotesFor(key).slice();
 list.push({t:new Date().toISOString(),text:text}); o[key]=list;
 var r=devSet('pracNotes',o);
 if(!r.ok){if(typeof status==='function')
   status('The note was not saved. This browser would not keep it.','fail'); return false;}
 if(typeof status==='function')status('Note saved.','ok');
 return true;}
/* ATTENTION FIRST, AND NEVER BY COHERENCE, 25 December. DECISIONS.md: "Group
   views sort by what needs attention, never by who is ahead." This sorted the
   lowest coherence first, which is a ranking of people by their number. What
   needs attention is read off the practice record (pracAttn, ui/pracdesk.js):
   nothing planned, then two misses in a row, then the longest since a day was
   kept. Somebody whose days are not shared sorts after everybody whose are,
   by name. */
function pracByAttn(a,b){
 var x=pracPerson(a), y=pracPerson(b);
 if(PRAC_SORT!=='name'){
  var p=pracAttn(x), q=pracAttn(y);
  if(p[0]!==q[0])return p[0]-q[0];
  if(p[1]!==q[1])return q[1]-p[1];}
 return x.nm.localeCompare(y.nm);}
function pracSorted(){
 return pracRoster().map(function(i){return 'ex:'+i;}).sort(pracByAttn)
  .map(function(id){return +id.slice(3);});}
/* THE REAL LIVE LIST, round PS, carried through this rebuild unchanged:
   who has actually said yes, read off ui/praclive.js and never typed. Only
   an active grant counts, never one waiting. ui/account.js's own Privacy
   count and sight line both still call this by name. */
function pracSightList(){return (typeof pracLiveActive==='function')?pracLiveActive():[];}
function pracLiveSorted(){
 var L=(typeof pracLiveActive==='function')?pracLiveActive():[];
 return L.slice().sort(function(a,b){return pracByAttn('g:'+a.id,'g:'+b.id);});}

/* ============================================================
   ONE ROW, EVERY LIST. Round [Phase 1], his words: "the right rail is our
   system information window... in the centre, the person's body map." The
   client list moved to the left rail and lost its sentence of "what changed
   since you last opened this": the one value a row carries now is the place
   word for the heaviest-charge seat (OB_PLACES, the same seven words the
   quiz's own intake points a person at, engine/data/onboarding.js), in that
   seat's colour, because a tier word and a score both read as a verdict on
   a person and he named "severe" as a word to cut. The place's own meaning
   sits behind a hover, round PO's unpack rule, never printed beside it.

   o is one of:
    {kind:'example', idx, nm, snap}                       a worked example
    {kind:'live', gid, nm, snap, sight}                    a live, active client
    {kind:'wait', gid, nm}                                 a pending connection
    {kind:'ended', gid, nm, by}                             a closed connection
   ============================================================ */
/* THE ROW, to the approved practitioner wireframe (25 December): a tick box,
   the coherence number in a circle, the name, and when a day was last kept.
   The number is a number, never a percent, and the list is never ordered by
   it. The circle is lit when a day was kept in the last seven. A live client
   who has not switched Field on has no practice line, because nothing about
   their days reaches this device. */
function pracRowHtml(o){
 var num, val='', tags='', on=false;
 if(o.kind==='wait'){
  num=plGl(RIT_IC.clock,'var(--dim)');
  val='<svg viewBox="0 0 24 24" aria-hidden="true">'+RIT_IC.clock+'</svg>waiting';}
 else if(o.kind==='ended'){
  num=plGl(PL_IC.unlink,'var(--dim)');
  val=esc('ended');}
 else{
  var P=pracPerson(o.id), since=pracSince(P.days);
  on=since!==null&&since<7;
  num=P.cq!==null?String(P.cq):'\u2013';
  val=esc(pracSinceWord(P));
  if(o.kind==='live'&&o.sight)tags=plTags(o.sight);}
 var isBtn=o.kind!=='ended';
 var tag=isBtn?'button':'div';
 var attr=o.kind==='example'?' data-pri="'+o.idx+'"':(o.kind==='live'?' data-plo="'+esc(o.gid)+'"':'');
 if(o.id)attr+=' data-foc="row:'+esc(o.id)+'"';
 var row='<'+tag+(isBtn?' type="button"':'')+' class="pr-client'+(o.sel?' on':'')+'"'+attr
  +(isBtn?' aria-pressed="'+!!o.sel+'"':' aria-disabled="true"')+'>'
  +'<span class="pr-num'+(on?' on':'')+'">'+num+'</span>'
  +'<span class="pr-cinfo"><span class="pr-cnm">'+esc(o.nm)+(o.kind==='example'?' <em>example</em>':'')+'</span>'
  +(val?'<span class="pr-cst">'+val+'</span>':'')+tags+'</span></'+tag+'>';
 return '<div class="pr-who">'+(o.id?'<label class="pr-tick"><input type="checkbox" data-prtick="'+esc(o.id)+'" data-foc="tick:'+esc(o.id)+'"'
   +(PRAC_TICK[o.id]?' checked':'')+' aria-label="Select '+esc(o.nm)+'"></label>':'<span class="pr-tick"></span>')+row+'</div>';}

/* THE LEFT RAIL, built whole: the sort pair, Clients with its own + Invite
   (or, signed out, Sign in), the client rows, Examples, the example rows. */
function pracClientsHeadBtn(){
 if(!plSignedIn())return '<button type="button" data-pr="signin"><svg viewBox="0 0 24 24" aria-hidden="true">'
  +'<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0114 0"/></svg>Sign in</button>';
 return '<button type="button" data-pr="invite"><svg viewBox="0 0 24 24" aria-hidden="true">'
  +'<path d="M12 5v14 M5 12h14"/></svg>Invite</button>';}
function pracListHtml(){
 plEnsure('roster');
 var many=pracMode()==='many';
 var liveRows=pracLiveSorted().map(function(g){
  return pracRowHtml({kind:'live',id:'g:'+g.id,gid:g.id,nm:plNameOf(g),sight:g.sight,sel:!many&&PL.sel===g.id});});
 var wait=((typeof PL!=='undefined'&&PL.roster&&PL.roster.grants)||[]).filter(function(g){return g.status==='pending';});
 var waitRows=wait.map(function(g){return pracRowHtml({kind:'wait',gid:g.id,nm:plNameOf(g)});});
 var ended=((typeof PL!=='undefined'&&PL.roster&&PL.roster.grants)||[]).filter(function(g){return g.ended_by;});
 var endedRows=ended.map(function(g){
  return pracRowHtml({kind:'ended',gid:g.id,nm:plNameOf(g),
   by:g.ended_by==='expired'?'not answered in time':'ended by '+(g.ended_by==='client'?'them':'you')});});
 var exRows=pracSorted().map(function(i){
  return pracRowHtml({kind:'example',id:'ex:'+i,idx:i,nm:PEOPLE[i].nm,sel:!many&&PRAC_SEL===i});});
 var offLine=(typeof PL!=='undefined'&&PL.roster&&PL.roster.off)
  ?'<div class="pr-empty">'+esc(PL_OFF)+'</div>':'';
 var all=pracIds(), n=all.filter(function(id){return PRAC_TICK[id];}).length;
 return '<div class="pr-sort">'
  +'<button type="button" data-prs="attn" data-foc="sort:attn" aria-pressed="'+(PRAC_SORT==='attn')+'">Attention</button>'
  +'<button type="button" data-prs="name" data-foc="sort:name" aria-pressed="'+(PRAC_SORT==='name')+'">Name</button></div>'
  +'<label class="pr-all"><span class="pr-tick"><input type="checkbox" data-prall="1" data-foc="all"'+(n&&n===all.length?' checked':'')+'></span>Select all</label>'
  +'<div class="pr-rail-h"><span>People</span>'+pracClientsHeadBtn()+'</div>'
  +offLine
  +'<div class="pr-list-col">'+(liveRows.join('')||waitRows.join('')||endedRows.join('')
    ?liveRows.join('')+waitRows.join('')+endedRows.join('')
    :'<div class="pr-empty">Nobody yet.</div>')+'</div>'
  +(exRows.length?'<div class="pr-rail-h"><span>Examples</span></div>'
  +'<div class="pr-list-col">'+exRows.join('')+'</div>':'');}

/* THE SEVEN TOTALS, read by the seven point figure a client with Body off is
   drawn as (pracSevenFig). */
function pracSeatTotals(loaded){
 var t={}; BANDS.forEach(function(b){t[b]=0;});
 loaded.forEach(function(n){t[n.b]=(t[n.b]||0)+n.sq;});
 return t;}
/* ============================================================
   THE CENTRE: NAME, THEN THE BODY FIGURE. Round [Phase 1], his words: "in
   the centre, the person's body map... so as the practitioner I can select
   the person and get insight on them and see the body." The ring, the lead
   paragraph and the Summary/Body/Field tab switcher this replaces are gone.

   THE FIGURE ITSELF IS BUILT FROM ONE LIST, {i,sq} pairs, address index and
   charge, so the same function draws a worked example (carry, off pracRead)
   and a live client (the same shape, mapped back from the shared body's
   {k,b,sq} rows, which carry no index: pracLiveCarry below). Grouped by
   place rather than by raw address, because a ring on the figure is a press
   and 112 individual targets at that density would overlap on a phone; the
   heaviest address at each lit place carries the press (data-prd), and the
   place's own three facts and meter are what the drill under it already
   prints for one address (pracDrillAddr), so nothing here invents a second
   wording for the same fact.
   ============================================================ */
var PRAC_FACE='front';
/* THE PERSON WITH ONLY THE SEVEN POINTS, for a client whose Body is off: the
   same figure, front, and one light per point sized and lit by its share of
   the weight, off the same totals the list's ring reads. No place named. */
function pracSevenFig(snap){
 if(!BMG)bmInit();
 var tot=pracSeatTotals(snap.loaded||[]), max=0, W0=BMCOLS*BMU, H0=BMROWS*BMU;
 BANDS.forEach(function(b){if(tot[b]>max)max=tot[b];});
 return '<div class="pr-fig-wrap pr-seven" style="--ar:'+(W0/H0).toFixed(4)+'"><svg class="pr-outline" viewBox="'+BMXA+' '+BMYA+' '+W0+' '+H0
  +'" role="img" aria-label="The seven assemblage points, by weight"><path d="'+bmOutline1()+'"/>'
  +BANDS.map(function(b){var y=PMYP[B2K[b]]; if(y==null)return '';
   var f=max?tot[b]/max:0, c=seatCol(b);
   return '<g><title>'+esc(b)+'</title><circle cx="50" cy="'+y+'" r="'+(1.5+2*f).toFixed(2)+'" fill="'+c+'" fill-opacity="'+(0.10+0.6*f).toFixed(2)
    +'" stroke="'+c+'" stroke-width=".4"/></g>';}).join('')+'</svg></div>';}
/* THE EXAMPLE'S CENTRE DATA. A live client's own version, plLiveCentreData,
   lives in ui/praclive.js beside the rest of its server reading. */
function pracCentreData(p){
 var snap=pracRead(p);
 return {nm:p.nm, sub:pracCap(p.role)+(exampleAge(p)!==null?', '+String(exampleAge(p)):'')+'. Example person, not a client.',
  unread:snap.unread, carry:snap.carry, ex:p, id:'ex:'+p.nm, tags:''};}
/* THE CENTRE IS THE BODY AND NOTHING ELSE, the approved wireframe of 25
   December and his words the same day: "that center column is for visuals.
   It's the hero element." The name, its hover (role and age) and what a client
   shares are at the head of the right rail. */
function pracCentreHtml(d,reduced){
 if(!d)return '<div class="pr-centre"><p class="ac-lead" style="text-align:center;max-width:52ch">Press a client or an example on the left.</p></div>';
 var h='<div class="pr-centre" data-prnm="'+esc(d.nm)+'">';
 if(d.seven)h+=pracSevenFig(d.seven);
 else if(d.unread)h+='<p class="pr-empty">'+(d.sub2||('Nothing read yet, so there is nothing to show for '+esc(d.nm)+'.'))+'</p>';
 else h+='<div id="prbody" data-who="'+esc(d.id)+'" role="img" aria-label="'+esc(d.nm)+', body, front and back"></div>'
  +(reduced?'<div class="pr-face"><button type="button" data-prface="front" aria-pressed="'+(PRAC_FACE==='front')+'">Front</button>'
    +'<button type="button" data-prface="back" aria-pressed="'+(PRAC_FACE==='back')+'">Back</button></div>':'');
 return h+'</div>';}

/* ============================================================
   NOTES, THE RIGHT RAIL'S LAST SECTION. Keyed per client, round [Phase 1]:
   'ex:'+name for a worked example, 'g:'+grant id for a live one, so a note
   survives the practitioner renaming a client (pracLiveNames, ui/praclive.js
   is a separate, display-only name and never touches this key).
   ============================================================ */
function pracNoteKey(){
 if(PRAC_SEL!=null&&PEOPLE[PRAC_SEL])return 'ex:'+PEOPLE[PRAC_SEL].nm;
 if(typeof PL!=='undefined'&&PL.sel)return 'g:'+PL.sel;
 return null;}
function pracNotesHtml(key,nm){
 if(!key)return '<p class="pr-empty">Open a client to write a note.</p>';
 var notes=pracNotesFor(key).slice().reverse();
 var items=notes.map(function(n){
  var d=new Date(n.t); var when=isNaN(d)?n.t:d.toLocaleDateString();
  return '<div class="pr-note-item"><span class="pr-note-date">'+esc(when)+'</span>'+esc(n.text)+'</div>';
  }).join('');
 return '<form class="pr-note-form" id="prnoteform"><textarea class="pr-note-ta" id="prnotetxt" '
  +'placeholder="Write a note" aria-label="Write a note on '+esc(nm||'')+'"></textarea>'
  +'<div style="margin-top:8px"><button class="btn pri" type="submit">Save note</button></div></form>'
  +(items||'<p class="pr-empty">No notes yet.</p>')
  +'<p class="ac-gf">Saved to this device only, never to '+esc(nm||'the record')+'’s own record and never sent anywhere.</p>';}

/* ============================================================
   THE CLIENT'S ANALYTICS, round QB, kept for the worked examples. His words:
   "when I select somebody within my cohort, it gives me their analytics...
   And if I select any of the analytic information, telemetry information,
   or graph information, it shows up on the right-hand side of the screen."

   WHAT IS READ. pracRead above is the structure, a real compute(). pracEx
   below is what moved: engine/pracex.js builds the example's practice
   history through practiceDo and reads it back with loopRead, the trace
   graph's one read (engine/loop.js), which is the same read the Field's
   Your patterns block makes.

   EVERY PRESS GOES TO SELECTION. One attribute, data-prd, "kind:key", on
   every element that carries a figure, a day, a pattern, a seat or an
   address, on the page and inside a drill, and one handler for all of
   them. The drill is written through rdShell (ui/drills.js), so it has the
   same back control, the same close and the same escape as every other
   drill in the product.
   ============================================================ */
var PRAC_EX={}, PRAC_PICK=null;
/* ONLY WHAT WAS SAID YES TO. The approved wireframe's Never list: stories,
   journal text, patterns not answered, or turned down. The one filter every
   read on this page goes through, examples and live clients alike. */
function pracClean(L){
 if(!L)return L;
 var o={}; Object.keys(L).forEach(function(k){o[k]=L[k];});
 o.patterns=(L.patterns||[]).filter(function(x){return x.state==='confirmed';});
 o.confirmed=o.patterns.length; o.unanswered=0; o.declined=[];
 return o;}
var PRAC_WINDOW_WORD='three weeks';
/* THE THREE WEEKS END TODAY, the practitioner's own local today, 25 December.
   pracex.js counts its window back from the day before the moment it is
   handed, by that moment's UTC date, so it is handed noon UTC of tomorrow's
   local date: the last day is then today wherever the clock and UTC differ. */
function pracWindowEnd(today){return new Date((today+1)*DAY_MS+12*3600000).toISOString();}
function pracEx(p){
 var today=pracDay(Date.now()), k=p.nm+'|'+today;
 if(PRAC_EX[k]!==undefined)return PRAC_EX[k];
 var R=null;
 try{R=(typeof pracexRead==='function')?pracexRead(p,pracRead(p).top,pracWindowEnd(today)):null;
  if(R)R.loop=pracClean(R.loop);}
 catch(e){R=null; if(typeof status==='function')status('The practice history for '+p.nm+' did not build: '+((e&&e.message)||'error'),'fail');}
 return (PRAC_EX[k]=R);}
function pracPl(n,one,many){return n+' '+(n===1?one:many);}
function pracAnd(list){
 if(list.length<2)return list.join('');
 return list.slice(0,-1).join(', ')+' and '+list[list.length-1];}
var PRAC_NUMW=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
function pracNumW(n){return PRAC_NUMW[n]||String(n);}
/* the day word, "2 October", off the day's own date and never the clock */
function pracDayWord(k){return (typeof dlyDayWord==='function')?dlyDayWord(k):k;}
/* the status words, one word per state, each with its meaning in the
   table under client: so a tooltip and a drill read the same sentence */
var PRAC_ST={completed:'done', partial:'part done', skipped:'skipped', missed:'missed',
 scheduled:'not marked yet', none:'nothing scheduled'};
function pracStWord(st){return PRAC_ST[st]||st;}
function pracStMean(st){return unpackOf(pracStWord(st),'client');}
function pracCap(t){t=String(t); return t.charAt(0).toUpperCase()+t.slice(1);}

/* the pattern a practice aims at, by protocol id, off the record */
function pracProtoOf(R,pid){
 var P=R&&R.rec&&R.rec.practice; if(!P)return null;
 var x=null; P.protocols.forEach(function(v){if(v.id===pid&&(!x||v.version>x.version))x=v;});
 return x;}
function pracProtoAddr(x){
 var id=x&&x.target_patterns&&x.target_patterns.pattern_ids[0];
 var m=/^addr:(\d+)$/.exec(id||''); return m?+m[1]:null;}
function pracPatOfAddr(R,a){
 var L=R&&R.loop; if(!L)return null;
 for(var i=0;i<L.patterns.length;i++)if(L.patterns[i].address===a)return L.patterns[i];
 return null;}
function pracPatSeat(x){return x&&x.seat?String(x.seat):'';}

/* THE PLAIN WORDS, two sentences, the wireframe's own: what was said yes to
   and how often a day was kept. */
function pracSay(P){
 var nm=P.nm, out=[];
 if(P.yes.length)out.push(nm+' has said yes to '+pracNumW(P.yes.length)+' '+(P.yes.length===1?'pattern':'patterns')+': '
  +pracAnd(P.yes.map(function(x){return x.name+(x.seat&&x.name.indexOf(x.seat)<0?' ('+x.seat+')':'');}))+'.');
 else out.push(nm+' has not said yes to any pattern yet.');
 var k=pracAcct(P.days).kept;
 out.push(k?'Practised on '+pracPl(k,'day','days')+' in the last '+PRAC_WINDOW_WORD+'.'
  :'No day kept in the last '+PRAC_WINDOW_WORD+'.');
 return out;}

/* THE DAYS, the telemetry. A day something was scheduled on is a press for a
   worked example; a day nothing was is a mark and not a control. A live
   client's days are read only. */
function pracDaysBody(days,press){
 var cells=days.map(function(d){
  var lab=pracDayWord(d.day)+', '+pracStWord(d.status), n=String(+d.day.slice(8));
  var tip=' data-tip-k="'+esc(pracCap(pracStWord(d.status)))+'" data-tip="'+esc(pracStMean(d.status))+'" aria-label="'+esc(lab)+'"';
  if(d.status==='none'||!press)return '<span class="pr-day st-'+esc(d.status)+'" title="'+esc(lab)+'">'+n+'</span>';
  return '<button type="button" class="pr-day st-'+d.status+'" data-prd="day:'+d.day+'" data-foc="day:'+d.day+'"'+tip+'>'+n+'</button>';}).join('');
 return '<div class="pr-days">'+cells+'</div>';}

function pracAddrIdx(n){
 if(typeof n.i==='number')return n.i;
 for(var i=0;i<W.length;i++)if(W[i].k===n.k&&W[i].b===n.b)return W[i].i;
 return -1;}

/* ============================================================
   THE DRILLS. One per kind, each into Selection through rdShell. Every one
   names its client in the eyebrow, because the rail is not on the page and
   a reading with no name on it, beside a list of several people, is a
   reading of whoever the eye lands on.
   ============================================================ */
function pracShell(nm,h){
 /* a press made on this page is always answered in view: on a phone the
    rail is under the page, and there is no stage here to keep in sight */
 var was=RD_INRAIL; RD_INRAIL=true;
 try{rdShell('<div data-prdrill="'+esc(nm)+'">'+h+'</div>');}finally{RD_INRAIL=was;}
 var b=document.getElementById('rdrill');
 /* AND AGAIN ONCE IT IS FULL, stacked. rdOpen brings the section up before
    rdShell writes the drill into it, and at the foot of a phone's page the
    empty section cannot rise */
 if(b&&b.closest&&window.matchMedia&&window.matchMedia('(max-width:1180px)').matches){
  var sec=b.closest('.lsec'); if(sec&&sec.scrollIntoView)try{sec.scrollIntoView({block:'start'});}catch(e){}}
 if(b){pracWireIn(b);
  ['rdback','rdx'].forEach(function(id){var e=document.getElementById(id);
   if(e)e.addEventListener('click',function(){PRAC_PICK=null; pracMark();});});}}
function pracEye(nm,what){return '<div class="pm-eye plain">'+esc(nm)+', '+esc(what)+'</div>';}
function pracRowBtn(k,label,sub){
 return '<button type="button" class="ad-r pr-pat" data-prd="'+esc(k)+'"><span class="lp-pn"><b>'+esc(label)+'</b>'
  +(sub?'<em>'+esc(sub)+'</em>':'')+'</span></button>';}
/* an address's own three facts, off NODES, the same words the seat list
   carried before it moved into Selection */
function pracAddrFacts(a){
 var n=BY[a]; if(!n)return '';
 return '<p class="ad-p">Concerns '+esc(String(n.a||'').toLowerCase())+'. Shows up as '
  +esc(String(n.d||'').toLowerCase())+'.'
  +(n.n?' The nerve that serves this place is the '+esc(String(n.n).toLowerCase())+'.':'')+'</p>';}
function pracSqOf(p,a){
 var snap=pracRead(p); for(var i=0;i<snap.loaded.length;i++)if(snap.loaded[i].k===(BY[a]||{}).k&&snap.loaded[i].b===(BY[a]||{}).b)return snap.loaded[i].sq;
 return null;}
function pracMeter(sq){
 return '<div class="pr-meter"><i style="width:'+Math.max(2,Math.min(100,sq/10*100)).toFixed(0)+'%"></i></div>';}

function pracDrillDay(p,R,day){
 var d=null; R.days.forEach(function(x){if(x.day===day)d=x;}); if(!d)return;
 var x=pracProtoOf(R,d.protocol), a=pracProtoAddr(x), pat=a!==null?pracPatOfAddr(R,a):null;
 var h=pracEye(p.nm,'one day of practice')+'<div class="ad-nm">'+esc(pracDayWord(d.day))+'</div>'
  +'<div class="ad-sub">'+esc(pracCap(pracStWord(d.status)))+'</div>'
  +'<p class="ad-p">'+esc(pracStMean(d.status))+'</p>';
 if(d.seconds)h+='<p class="ad-p">It ran for '+pracPl(Math.round(d.seconds/60),'minute','minutes')+'.</p>';
 if(a!==null&&BY[a])h+='<div class="pm-eye">Aimed at</div>'
  +'<div class="ad-rows">'+pracRowBtn(pat?'pat:'+pat.key:'addr:'+a,BY[a].k,BY[a].b)+'</div>';
 var miss=R.loop.misses.filter(function(m){return m.ritual===d.ritual;})[0];
 if(miss&&d.status==='missed')h+='<p class="ad-p">The last '+pracNumW(miss.run)+' times this ritual came due, it was not marked done.'
  +(miss.stage==='investigate'?' At three in a row, ask what got in the way: the time, the length, or the practice itself.':'')+'</p>';
 pracShell(p.nm,h);}

/* THE WHY CHAIN, in the order lpChain draws it and with its classes, and in
   the third person: what was written, what was opened, what practice aims
   at it, and where the answer stands */
function pracChain(p,x,R){
 var st=[], nm=esc(p.nm);
 if(x.stories)st.push(['Written',pracPl(x.stories,'entry','entries')+', '
  +(x.named?'from '+nm+'’s own words':'placed by the point the words pointed at')]);
 var op=[];
 if(x.lines)op.push(pracPl(x.lines,'release line','release lines'));
 if(x.truths)op.push(pracPl(x.truths,'truth line','truth lines'));
 st.push(['Opened',op.length?esc(op.join(', ')):'nothing opened here yet']);
 if(x.protocols.length){
  var acc=x.protocols.some(function(id){var v=pracProtoOf(R,id); return v&&v.status==='accepted';});
  st.push(['Practice',(acc?'chosen':'suggested, no answer yet')
   +(x.practised?', '+unp('practised','practised','client')+' '+pracPl(x.practised,'time','times'):'')]);}
 if(x.evFor||x.evAgainst)st.push(['Evidence',x.evFor+' for, '+x.evAgainst+' against']);
 st.push(['Answer',x.state==='confirmed'
  ?(x.by==='protocol'?nm+' chose a practice for it':nm+' said yes to it')
  :'Not answered yet']);
 return '<ol class="lp-chain" aria-label="Why chain">'+st.map(function(s){
  return '<li><span class="lp-cl">'+s[0]+'</span><span class="lp-cv">'+s[1]+'</span></li>';}).join('')+'</ol>';}

function pracDrillPat(p,R,key){
 var x=null; R.loop.patterns.forEach(function(y){if(y.key===key)x=y;}); if(!x)return;
 var seat=pracPatSeat(x);
 var h=pracEye(p.nm,'one pattern')+'<div class="ad-nm">'+esc(x.name)+'</div>'
  +(seat?'<div class="ad-sub">'+unp(seat.toLowerCase(),seat+' point','seat')+'</div>':'')
  +'<p class="ad-p">'+esc(unpackOf(x.state,'client'))+'</p>';
 if(x.address!==null){
  h+=pracAddrFacts(x.address);
  var sq=pracSqOf(p,x.address); if(sq!==null)h+=pracMeter(sq);}
 h+='<div class="pm-eye">The chain</div>'+pracChain(p,x,R);
 pracShell(p.nm,h);}

function pracDrillSeat(p,b){
 var snap=pracRead(p), list=snap.loaded.filter(function(n){return n.b===b;});
 var h=pracEye(p.nm,'one point')+'<div class="ad-nm">'+esc(b)+'</div>'
  +'<p class="ad-p">'+esc(unpackOf(b,'seat'))+'</p>';
 if(!list.length)h+='<p class="ad-p">Nothing at this point is above the line.</p>';
 else h+='<p class="ad-p">'+pracPl(list.length,'address is','addresses are')+' carrying here, heaviest first.</p>'
  +list.map(function(n){
   var a=pracAddrIdx(n);
   return '<div class="pr-addr" style="--c:'+seatCol(b)+'"><button type="button" class="pr-link pr-addr-k" data-prd="addr:'+a+'">'+esc(n.k)+'</button>'
    +'<div class="pr-addr-x">Concerns '+esc(String(n.a||'').toLowerCase())+'. Shows up as '+esc(String(n.d||'').toLowerCase())+'.'
    +(n.nerve?' The nerve that serves this place is the '+esc(String(n.nerve).toLowerCase())+'.':'')+'</div>'
    +pracMeter(n.sq)+'</div>';}).join('');
 pracShell(p.nm,h);}

function pracDrillAddr(p,R,a){
 var n=BY[a]; if(!n)return;
 var pat=R?pracPatOfAddr(R,a):null, sq=pracSqOf(p,a);
 var h=pracEye(p.nm,'one address')+'<div class="ad-nm">'+esc(n.k)+'</div>'
  +'<div class="ad-sub">'+unp(String(n.b).toLowerCase(),n.b+' point','seat')+'</div>'
  +pracAddrFacts(a)+(sq!==null?pracMeter(sq):'')
  +(pat?'<div class="ad-rows">'+pracRowBtn('pat:'+pat.key,'Read it as a pattern',pat.state==='confirmed'?'Confirmed':'Unanswered')+'</div>'
   :'<p class="ad-p">No practice is aimed here yet.</p>');
 pracShell(p.nm,h);}

/* A LIVE CLIENT'S OWN ADDRESS DRILL, round [Phase 1]. A live client is not a
   PEOPLE row and pracEx has no history for one unless Field is shared, so
   this reads only what pracLiveCarry already resolved: the name, the seat,
   the address's own three facts off BY, and the meter. No "aimed at a
   pattern" line unless the client's own Field data names one at this
   address, because inventing that link on no evidence is the fabricated
   reading CLAUDE.md rules out by name. */
function pracDrillAddrLive(nm,a,sq,R){
 var n=BY[a]; if(!n)return;
 var pat=(R&&a!==null)?pracPatOfAddr(R,a):null;
 var h=pracEye(nm,'one address')+'<div class="ad-nm">'+esc(n.k)+'</div>'
  +'<div class="ad-sub">'+unp(String(n.b).toLowerCase(),n.b+' point','seat')+'</div>'
  +pracAddrFacts(a)+(sq!=null?pracMeter(sq):'')
  +(pat?'<div class="ad-rows">'+pracRowBtn('pat:'+pat.key,'Read it as a pattern',pat.state==='confirmed'?'Confirmed':'Unanswered')+'</div>':'');
 pracShell(nm,h);}

/* THE ONE ROUTER. kind:key, from the page or from inside a drill. A live
   client (PL.sel set, no PEOPLE row) answers addr: out of its own published
   carry list rather than out of W, round [Phase 1] point 9; every other
   kind needs the example's own practice history and has no live equivalent
   yet (Phase 2's job, the full body port and the ritual proposals). */
function pracOpen(k){
 if(!k)return;
 var i=k.indexOf(':'), kind=k.slice(0,i), key=k.slice(i+1);
 if(PRAC_SEL==null&&typeof PL!=='undefined'&&PL.sel){
  if(kind!=='addr')return;
  var g=(typeof pracLiveActive==='function'?pracLiveActive():[]).filter(function(x){return x.id===PL.sel;})[0];
  if(!g)return;
  var row=(typeof plLiveAddrRow==='function')?plLiveAddrRow(g.id,+key):null;
  PRAC_PICK=k; pracMark();
  return pracDrillAddrLive(plNameOf(g),+key,row?row.sq:null,(typeof plLiveLoop==='function')?pracClean(plLiveLoop(g.id)):null);}
 var p=PEOPLE[PRAC_SEL]; if(!p)return;
 var R=pracEx(p);
 PRAC_PICK=k; pracMark();
 if(kind==='seat')return pracDrillSeat(p,key);
 if(kind==='addr')return pracDrillAddr(p,R,+key);
 if(!R)return;
 if(kind==='day')return pracDrillDay(p,R,key);
 if(kind==='pat')return pracDrillPat(p,R,key);}
/* which element is open in Selection, marked on the page so the eye can go
   from the answer back to the question. #prrail is in the list because the
   Client rail's pattern rows are presses too (pracRail wires them through
   pracWireIn) and this walk left it out: a pattern pressed there opened its
   drill in Selection with nothing on the page marked, which
   tests/practitioner.js caught as the one red on the branch's own build. */
function pracMark(){
 ['prlist','prac','prrun','prrail'].forEach(function(id){
  var host=$(id); if(!host)return;
  host.querySelectorAll('[data-prd]').forEach(function(e){
   var on=e.getAttribute('data-prd')===PRAC_PICK;
   e.classList.toggle('pr-sel',on);
   if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',on?'true':'false');});});}
function pracWireIn(root){
 root.querySelectorAll('[data-prd]').forEach(function(e){
  var go=function(){pracOpen(e.getAttribute('data-prd'));};
  e.onclick=go;
  if(e.tagName!=='BUTTON')e.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}};});}
/* A PRACTITIONER'S DRILL NEVER OUTLIVES ITS PAGE OR ITS CLIENT. Selection is
   one panel shared by every surface, so a drill about Diane left in it would
   sit beside the Field reading as the person's own. Cleared on a change of
   client and on leaving the page (setTab, ui/panels.js), and every host this
   page owns is emptied on the way out for the reason Summary's is: a hidden
   surface holding an example's history is still in the document asserting
   it. */
function pracDrillClear(){
 PRAC_PICK=null;
 var b=document.getElementById('rdrill');
 if(b&&b.querySelector('[data-prdrill]')){b.innerHTML='';b.style.display='none';
  var n=document.getElementById('rdrill-none'); if(n)n.style.display='';}}
function pracLeave(){
 pracDrillClear(); PRAC_BOOTED=false; pracDeskReset(); pracBodyDrop();
 ['prlist','prac','prrun','prnotes','prrail'].forEach(function(id){var h=$(id); if(h)h.innerHTML='';});}
function pracSelNone(open){
 var none=document.getElementById('rdrill-none'), d=document.getElementById('pr-selnone');
 if(!d&&none&&none.parentNode){d=document.createElement('div'); d.id='pr-selnone'; d.className='rel-note'; d.setAttribute('data-say','empty');
  none.parentNode.insertBefore(d,none.nextSibling);}
 if(d)d.textContent=open
  ?'Nothing selected. Press a day, a pattern or a place on the body to read it here.'
  :'Nothing selected. Open a client or a worked example on the left.';}

/* ============================================================
   THE ONE RENDER, across every host this page owns: #prlist (left rail),
   #prac (centre), #prrun (right rail, before Selection) and #prnotes (right
   rail, after it). Selection itself is rdShell's, answered by pracOpen.

   DEFAULT SELECTION, round [Phase 1], the owner's own ruling that the
   centre must never be empty: with nothing open yet this render picks the
   first row by Attention, a live client first if one is live and loaded at
   this moment, an example otherwise, because the roster is read over the
   network and often is not back yet on the very first paint. Once, per
   visit to the page: pressing Back to the list is a real "nothing open"
   and must not be fought by the same rule that filled it in the first place.
   ============================================================ */
var PRAC_BOOTED=false;
function pracAutoOpen(){
 if(PRAC_BOOTED)return;
 PRAC_BOOTED=true;
 if(PRAC_SEL!=null||(typeof pracLiveOpen==='function'&&pracLiveOpen()))return;
 var live=pracLiveSorted();
 if(live.length){PRAC_SEL=null; PL.sel=live[0].id; return;}
 var ids=pracSorted();
 if(ids.length)PRAC_SEL=ids[0];}
function renderPrac(){
 var lhost=$('prlist'), chost=$('prac'), rhost=$('prrun'), nhost=$('prnotes');
 if(!lhost&&!chost)return;
 pracCss(); pracDeskCss();
 /* the live rows' own rules too: before 25 December they came in only with the
    Invite sheet, so a practitioner coming back to a real client met the
    share marks at full size, hundreds of pixels each, in the rail */
 if(typeof plCss==='function')plCss();
 /* a press that redraws the page leaves the keyboard where it was */
 var act=document.activeElement, foc=act&&act.getAttribute?act.getAttribute('data-foc'):null;
 pracAutoOpen();
 if(typeof plEnsureSnaps==='function')plEnsureSnaps();
 var exOpen=(PRAC_SEL!=null&&PEOPLE[PRAC_SEL])?PEOPLE[PRAC_SEL]:null;
 var liveOpen=(!exOpen&&typeof pracLiveOpenGrant==='function')?pracLiveOpenGrant():null;
 pracSelNone(exOpen||liveOpen?{nm:exOpen?exOpen.nm:plNameOf(liveOpen)}:null);
 var mode=pracMode();
 document.body.classList.toggle('pr-m-edit',mode==='edit');
 document.body.classList.toggle('pr-m-many',mode==='many');
 if(lhost)lhost.innerHTML=pracListHtml();
 var reduced=!!(window.matchMedia&&window.matchMedia('(max-width:900px)').matches);
 if(chost){
  if(mode==='many')chost.innerHTML=pracManyHtml();
  else if(mode==='edit')chost.innerHTML=pracWheelHtml();
  else{
   var d=exOpen?pracCentreData(exOpen):(liveOpen&&typeof plCentreData==='function'?plCentreData(liveOpen):null);
   chost.innerHTML=pracCentreHtml(d,reduced);
   pracBodyMount(chost,d,reduced);}
  if(mode!=='one')pracBodyDrop();}
 if(rhost)rhost.innerHTML=mode==='one'?pracAcctHtml():'';
 if(nhost)nhost.innerHTML=mode==='one'?pracNotesHtml(pracNoteKey(),exOpen?exOpen.nm:(liveOpen?plNameOf(liveOpen):'')):'';
 /* the right rail's own section, before the wiring, because a live client's
    own button sits in it */
 pracRail();
 pracWire();
 if(typeof pracLiveWire==='function')pracLiveWire();
 pracDeskWire();
 pracMark();
 if(foc){var f=document.querySelector('[data-foc="'+foc+'"]'); if(f&&f!==document.activeElement)f.focus({preventScroll:true});}}
/* THE FIGURE IS CHOSEN FOR A WIDTH, so it is chosen again when the width
   crosses the line. renderPrac reads (max-width:900px) once and draws two
   views or one with its Front/Back pills off that answer, and nothing drew
   it again: a window narrowed to 390 kept both 560px figures and no pills,
   which tests/praclive.js P4 at 390 caught. The media query's own change
   event, not resize, because it fires on the crossing and on nothing else;
   and only while this page is the one showing, since a hidden page is drawn
   fresh by setTab on the way in anyway. */
(function(){
 if(!window.matchMedia)return;
 var mq=window.matchMedia('(max-width:900px)');
 var redraw=function(){if(typeof S!=='undefined'&&S&&S.tab===TAB.PRACTITIONER)renderPrac();};
 if(mq.addEventListener)mq.addEventListener('change',redraw); else if(mq.addListener)mq.addListener(redraw);})();

function pracWire(){
 var lhost=$('prlist'); if(!lhost)return;
 lhost.querySelectorAll('[data-pri]').forEach(function(b){
  b.onclick=function(){var i=+b.getAttribute('data-pri');
   if(i!==PRAC_SEL)pracDrillClear();
   if(typeof pracLiveClear==='function')pracLiveClear();
   PRAC_SEL=i; pracDeskReset(); renderPrac();};});
 lhost.querySelectorAll('[data-prs]').forEach(function(b){
  b.onclick=function(){PRAC_SORT=b.getAttribute('data-prs'); renderPrac();};});
 var signin=lhost.querySelector('[data-pr="signin"]');
 if(signin)signin.onclick=function(){ACC_OPEN='account'; setTab(TAB.SETTINGS);};
 var inv=lhost.querySelector('[data-pr="invite"]');
 if(inv&&typeof plInviteOpen==='function')inv.onclick=plInviteOpen;
 ['prac','prrun'].forEach(function(id){var h=$(id); if(h)pracWireIn(h);});
 var chost=$('prac');
 if(chost){
  chost.querySelectorAll('[data-prface]').forEach(function(b){
   b.onclick=function(){PRAC_FACE=b.getAttribute('data-prface'); renderPrac();};});}
 var nhost=$('prnotes');
 if(nhost){
  var f=nhost.querySelector('#prnoteform');
  if(f)f.onsubmit=function(e){
   e.preventDefault();
   var t=$('prnotetxt'), key=pracNoteKey();
   if(!key||!t)return;
   if(pracNoteAdd(key,t.value)){t.value=''; renderPrac();}};}}

/* ============================================================
   THE CLIENT, ON THE RIGHT RAIL, 29 November. His words: "the right
   practitioner rail will give information on that particular user". The
   universal info rail (ui/inforail.js) reads the person signed in; on this
   page the person being read is the client, so the rail carries the client
   and the practitioner's own Insight steps aside (pracCss above).

   THE BOUNDARY IS THE PAGE'S, AND NOTHING WIDER. Ruled 26 November
   (DECISIONS.md): a practitioner sees a client's summary, patterns and
   figures, and never a story or a journal line. This reads exactly what the
   centre already reads: for a worked example, pracRead's snapshot (tier,
   CQ, the heaviest address) and pracEx's practice history (the patterns and
   their state); for a live client, the published summary and, only where
   the client turned Field on, the field's patterns (pracLiveRail,
   ui/praclive.js, the same test plDetail makes). No other field of either
   is touched, and tests/practitioner.js holds that no story text reaches
   this rail.

   Drawn in the info rail's own parts, the Insight identity row and the
   chain's rows, so it reads as the same rail on a different person. A
   worked example's rows press into Selection the way the page's own do
   (data-prd, pracOpen); a live client's are read only, as the page's are.
   ============================================================ */
/* THE HEAD AND THE ONE PERSON RAIL, to the approved wireframe of 25 December:
   name, tier word, the coherence number, two sentences, Edit rituals, the
   heaviest places and what was said yes to. Accountability is the next section
   down (pracAcctHtml, ui/pracdesk.js). The number is a number and never a
   percent, and it prints only beside a tier the snapshot names. The word
   Severe does not print on this page: the number stands alone there, because
   no other word for that band has been ruled. */
var PRAC_NOTIER={Severe:1};
function pracRailHtml(nm,s,L,press){
 if(!s)return nm?'<div class="rel-note" data-say="empty"><b>'+esc(nm)+'</b><span>No reading is published yet.</span></div>'
  :'<div class="rel-note" data-say="empty"><b>Nothing open.</b><span>Open a client to read them here.</span></div>';
 var word=(!s.unread&&s.tier&&!PRAC_NOTIER[s.tier])?s.tier:'';
 var cq=(!s.unread&&typeof s.cq==='number'&&s.tier)?pct('cq',s.cq):null;
 var kd=s.unread?'Not read yet':(word?(s.tierDef?unp(word.toLowerCase(),word,'tier'):esc(word)):'');
 var P=s.person||null, h='<div class="ins-id pr-head"><span class="ins-idt"><span class="ins-nm"'
  +(s.sub?' tabindex="0" data-tip-k="'+esc(nm)+'" data-tip="'+esc(s.sub)+'"':'')+'>'+esc(nm)+'</span>'
  +(kd?'<span class="ins-kd">'+kd+'</span>':'')+'</span>'
  +(cq!=null?'<span class="ins-fg"'+unpAttr('cq',null,'Coherence')+'>'+cq+'</span>':'')+'</div>';
 var field=!!(P&&P.days);
 if(field)h+='<div class="pr-say">'+pracSay(P).map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</div>';
 if(P)h+='<button type="button" class="btn pri pr-wide" data-predit="1" data-foc="edit">Edit rituals</button>';
 var places=(P&&P.places)||[], seats=(P&&P.seats)||[];
 if(places.length)h+='<h3 class="pr-h">Heaviest places</h3><div class="pr-rows">'+places.slice(0,4).map(function(a){
   var i=pracAddrIdx(a), nmx=a.nerve||a.n||a.k;
   var inner='<span class="pr-dot" style="--c:'+seatCol(a.b)+'"></span><span class="pr-pl">'+esc(nmx)+'</span>'
    +'<span class="pr-meter" style="--c:'+seatCol(a.b)+'"><i style="width:'+Math.max(2,Math.min(100,a.sq*10)).toFixed(0)+'%"></i></span>';
   return (press||s.live)&&i>=0?'<button type="button" class="pr-row" data-prd="addr:'+i+'" data-foc="addr:'+i+'">'+inner+'</button>'
    :'<div class="pr-row">'+inner+'</div>';}).join('')+'</div>';
 else if(seats.length)h+='<h3 class="pr-h">Heaviest points</h3><div class="pr-rows">'+seats.slice(0,3).map(function(b){
   return '<div class="pr-row"><span class="pr-dot" style="--c:'+seatCol(b)+'"></span><span class="pr-pl">'+esc(b)+'</span></div>';}).join('')+'</div>';
 if(P&&L&&field)h+='<h3 class="pr-h">Said yes to</h3><div class="pr-rows">'+(P.yes.length?P.yes.map(function(x){
   var inner='<span class="pr-pl">'+esc(x.name)+'</span><span class="pr-side">'+esc(x.seat||'')+'</span>';
   return press&&x.key?'<button type="button" class="pr-row" data-prd="pat:'+esc(x.key)+'" data-foc="pat:'+esc(x.key)+'">'+inner+'</button>'
    :'<div class="pr-row">'+inner+'</div>';}).join(''):'<div class="pr-row"><span class="pr-side">None yet</span></div>')+'</div>';
 return h;}
function pracRail(){
 var host=$('prrail'); if(!host)return;
 var mode=pracMode();
 if(mode==='many'){host.innerHTML=pracManyRailHtml(); return;}
 if(mode==='edit'){host.innerHTML=pracEditHtml(); return;}
 var id=pracOpenId();
 if(!id){host.innerHTML=pracRailHtml('',null,null,false); return;}
 var P=pracPerson(id), s=null;
 if(P.sum){s={}; Object.keys(P.sum).forEach(function(k){s[k]=P.sum[k];});
  s.person=P; s.sub=P.sub; s.live=P.live;}
 var live=P.live&&typeof pracLiveRail==='function'?pracLiveRail():null;
 host.innerHTML=(live&&live.conn?'<div class="pr-conn-r">'+live.conn+'</div>':'')+pracRailHtml(P.nm,s,P.days?{}:null,!P.live);
 pracWireIn(host);}
