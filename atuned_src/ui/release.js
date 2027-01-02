/* ============================================================
   RELEASE. The protocol as the book writes it, heard.

   "The dose pattern: 50 release statements on the left channel,
   50 on the right, transition through release, 50 embodied truth
   on the left, 50 on the right." (index.html 2401, and again at
   2703.) "Reading it, aloud or silently, produces somatic release
   at the anatomical address the sequence specifies." (2701.)

   So a run is a script and not a ticker. An opening, then per
   address four blocks, left release, right release, left reframe,
   right reframe, each block its head statement once and then its
   passes, then a cooldown. DESIGN-release.md sections 6 and 7 are
   the specification and this is their port.

   WHAT IS PRICED AND WHAT IS FREE. Open question 2 of that
   document, answered with its own recommendation under the time
   pressure of round ID and named as a default he can reverse: a
   pattern is a unique line of new ground and is what the meter
   charges, a pass is one spoken repetition and costs nothing. The
   blocks are meterPlan's keys exactly, and relCoolDown commits
   exactly those keys through meterRun, so what a person pays is
   what the engine priced and not a count typed here. The dose is
   the engine's own LINES_PER_CH, which is fifty.

   coolDown takes 21 percent of weight plus 2, clears at 6 or below,
   and installs the coherent opposite at 62 percent of what it removed.
   ============================================================ */
/* LEFT FIRST. Open question 4, answered for the book: "50 release statements
   on the left channel, 50 on the right." This read right first, with the
   comment "Right then left, limit before truth", and the prototype followed
   the code. He is measuring against the book and the original app this round,
   so the book wins and the change is named in the commit. Only the order
   moves: the keys are side and phase ("Llimit"), so no key already on a
   record changes meaning. */
var CHAN=[['L','Left','limit'],['R','Right','limit'],['L','Left','truth'],['R','Right','truth']];
/* THE TWO SIDES ARE CHANNELS, round QQ. His words: "Swap left inward with left
   channel. And then right on that right side, right channel." The book's own
   words at 1042, "Left, inward" and "Right, outward", gave way to the word the
   run already uses for a side everywhere else (CHAN, relBucket's "left
   channel"), so one side has one name on the screen. */
var REL_SIDE={L:'Left channel',R:'Right channel'};
/* ============================================================
   THE SCRIPT. DESIGN-release.md section 6, line for line.

   TWO VOICES, AND THE SEAM BETWEEN THEM IS HIS. Ruled 27 September:
   "The setup for the user should be to introduce, welcome the
   person to the journey ... That's my voice, it's human. After that,
   it's AI. And AI is reading the list."

   This file had one opening, spoken by the synthetic voice in place
   of his recording. So the one part of the run he said is a person
   was the part a synthesiser said, and the stand in said it every
   time. It is two phases now.

   THE WELCOME is his recorded voice and nothing else. The recording
   is not in this build (DESIGN-release.md section 2, the audio
   ruling, is still his), so the welcome is read on the screen in
   silence, and with the voice on the screen says the voice starts
   with the list. It names no recording to come, because a person
   was told about one this build does not carry (M28). The synthetic voice never says a
   word of it, voice switch on or off, because a stand in for a
   person is the thing he just ruled out. When the recording lands it
   plays in this phase, and the lines below stay as what the screen
   shows under it.

   His spoken script, "sit back and relax ... take a deep breath and
   feel, keep your senses in there, and when you're ready, repeat
   this prompt in your mind", is his to say in his own recording and
   is not typed here. The house voice rules "sit back" and "relax"
   out of written copy by name (atuned-voice V2, an outcome given as
   an instruction), which is correct for text and does not reach a
   recording of him. What the screen shows is the same four moves in
   written form: a position a body can take, attention moved inside,
   one breath, attention held there. The first line names what is
   being released, which is his "you're releasing this pattern", and
   it is built from the queue in relWelcome.

   THE OPENING is the synthetic voice's first line, the hand over. It
   is one line and it is the product's, so the first thing the voice
   ever says is the instruction to repeat what follows, and the next
   thing it says is the first statement on the six channels, "I am
   letting go of believing, perceiving, thinking, behaving, acting,
   and feeling", which is the prompt he described. With the welcome
   silent, a person with their eyes shut hears this line as the list
   starting, which is what a seam should sound like.
   ============================================================ */
var REL_WELCOME=['Sit down. Put both feet on the floor.',
 'Move your awareness inside your body.',
 'Take one deep breath. Feel what your body is doing mechanically.',
 'Keep your awareness inside your body.'];
var OPENING=['Each line names one pattern. Repeat it in thought as it lands.'];
/* THE GUIDED OPENING, 22 December, his words: "before that text shows up and
   before the prompt shows up, the voice comes in, or the text comes in as
   well, and says, okay, username, when you're ready, take a deep breath,
   exhale, move your awareness towards the top of, inside the top of your
   chest. To follow along and feel what comes up as you release. When you're
   ready, let's begin." Three lines said before the prompt row and before
   OPENING's own line. They are the first lines of the opening phase
   (RUN.line 0 to 2), so the walker, Pause, End, Back and Next, the journal
   and the voice all treat them as the opening already is. The name is the
   person's first name off the profile and is dropped, with its comma, when
   there is none. The prompt row is not drawn while one shows, the clock does
   not run (relElapsed), and the list's time left is the whole run until the
   first address (relNomSec). */
function relFirstName(){
 var n=relHelloName(); return n?String(n).split(/\s+/)[0]:'';}
function relGuided(){
 var nm=relFirstName();
 return ['Okay, '+(nm?nm+'. ':'')+'When you\'re ready, take a deep breath, and exhale.',
  'Move your awareness inside the top of your chest, to follow along and feel what comes up as you release.',
  'When you\'re ready, let\'s begin.'].map(function(t,i){return i===0&&!nm?t.replace('Okay, When','Okay. When'):t;});}
function relOpenAll(){return relGuided().concat(OPENING);}
function relGuidedN(){return 3;}
function relOpenStep(i){var a=relOpenAll();return {kind:'open',text:a[Math.min(i,a.length-1)],guided:i<relGuidedN()};}
function relGuidedNow(){return RUN.phase==='opening'&&RUN.line<relGuidedN();}
/* THE THREE ON ONE SCREEN, 2 January, his words: "There are three screens that
   were in the middle of that release that can be consolidated into one." All
   three stand from the start; the one being said is bright and carries
   .rel-speak, the others are quiet. Still three steps underneath, so the
   voice, the pauses, Pause, End and the clock are as they were. */
function relThreeHtml(){
 return '<div class="rel-stage rel-three">'+relGuided().map(function(t,i){
  return '<div class="'+(i===RUN.line?'rel-speak" aria-current="step':'rel-quiet')+'">'+esc(t)+'</div>';}).join('')+'</div>';}
/* one Skip passes all three, to the line before the list, and the clock starts */
function relOpenSkip(){
 if(!relGuidedNow())return;
 if(typeof speakStop==='function')speakStop();
 clearTimeout(RUN.timer); RUN.line=relGuidedN(); RUN.t0=Date.now(); RUN.pauseAt=RUN.paused?RUN.t0:0; RUN.pausedMs=0;
 relStep();}
var REL_GX_MS=220;
/* the book's end state, 2705, and its one sensation line that names a place,
   2355 to 2358. The fourth is his, 27 September: "keep your awareness inside
   your body ... wait for two minutes", and it hands over to the clock that
   counts those two minutes, REL_SETTLE_S below. The two say the same length
   and move together. */
/* THE CLOSING IS HIS SCRIPT NOW, round QH, 2 October. His words: "The AI
   voice says, congratulations, you finished your, number, your patterns.
   Tells you the number of patterns. That's your release. And which ones you
   reframe. And now relax for the next two minutes. Stay focused on what the
   body is doing. And then it takes you to your congratulations screen."

   So the closing is built off the run that just ended and is not a fixed
   list: the count is the release count where the list stopped, the same
   number that ticked down to nought on the run, and the reframes are the
   addresses whose reframe half was actually said, each named with the
   coherent opposite it was moved toward (CHILD's opp, the "toward" the
   finished card already prints). Nothing reframed is nothing said about it.

   "Relax" is the one word of his not typed: the house voice gate refuses it
   as category language, an outcome given as an instruction. "Rest" is the
   physical fact it stands for, and the second sentence is his nearly word for
   word. The book's three lines that stood here, "Stop the work. Stay where
   you are.", "The charge moves up the channel and out through the mouth." and
   "Notice which place answers.", gave way to his script; they are kept in
   this comment so they can come back as words if he asks.

   COOLING stays the one name every reader uses (the walker, the clock, the
   gates), and holds the closing of the run that is open: relPick sets it to
   the planned run's closing so the clock can price it before Begin, and
   relCoolDown sets it again to what the run actually did. */
/* FIVE MINUTES, 5 December (the board's cooldown-five, after DECISIONS.md
   3 December, "the tone keeps sounding through the five-minute rest"). The
   rest was two minutes from round QH; the plan and his ruling name five, so
   the clock and the sentence move together, as the paragraph above says they
   must. onboard.js reads the length off REL_SETTLE_S and follows on its own.
   It can be turned off (relRestOn, below), and its end is heard once. */
var REL_REST='Now rest for 2 to 5 minutes. Stay with what your body is doing.';
var COOLING=[REL_REST];
var REL_SETTLE_S=300;
/* THE REST HAS A FLOOR, 13 December, his "2 to 5 minute cooldown". The
   team's pick: five minutes as before, Skip opens at two and counts to it on
   its own label, Done leaves at any time. */
var REL_REST_FLOOR_S=120;
/* THE READY SCREEN, 13 December. His words: "immediately launch me to my
   setup ... you're going to release these patterns. Make sure that you're
   sitting comfortable ... when you're ready, press begin ... You can say them
   lightly to yourself or think it through. But feel the words." One held
   screen for the ordinary run and Quick Release: nothing moves or speaks
   until Begin. The welcome phase is this screen. The first two rows are the
   book's welcome lines, the third his, the fourth the rest off REL_SETTLE_S. */
var REL_READY_IC={
 seat:'<path d="M7 4v9h10M7 13v7M17 13v7M7 9h8"/>',
 body:'<circle cx="12" cy="5.5" r="2.5"/><path d="M12 8.5v7M7.5 11h9M9 21l3-5.5 3 5.5"/>',
 say:'<path d="M5 6.5h14v9H11l-4 3.5v-3.5H5z"/>',
 rest:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'};
/* THE WELCOME, 19 December, the approved Release pop-up (APPROVED_PAGES.md,
   Release pop-up). His four lines, word for word, each with its mark. The
   fourth is left off when the rest is switched off, because it would promise
   a rest that does not come. */
var REL_READY=[['seat','Find a place calm and quiet.'],
 ['body','Keep your awareness inside your body to feel what your body\u2019s telling you.'],
 ['say','Say each line lightly or think it through, but follow along.']];
var REL_READY_REST='Then rest for 5 minutes as the tension continues to release on its own.';
/* what stands where Begin would on a worked example, on both ready screens: why, and the way to their own profile.
   On the Quick pop-up the note sits above the button (.qpop-go is pinned to the foot of the card). */
function relExampleHtml(cls){
 var pin=cls==='qpop-go'?'<style>.qpop-card .relex{position:absolute;left:40px;right:40px;bottom:80px;margin:0 auto;max-width:none;text-align:center}'
  +'@media(max-width:999px){.qpop-card .relex{position:static;margin:0 0 12px}}</style>':'';
 return pin+'<p class="show-note rel-show relex" role="note">'
  +'This is an example profile, so nothing runs here. Pick your own profile to release.</p>'
  +'<button type="button" class="'+(cls||'btn pri rel-act1')+'" id="relmine">Use my profile</button>';}
/* the profile picker's own change, so it is the one route to their record; the words on a Quick card go with them */
function relMine(){
 var q=RUN.qrReady, s=document.getElementById('psel'); if(!s)return;
 relClose(); s.value='0'; s.dispatchEvent(new Event('change'));
 if(q&&!showOnly())qpgRun(q.text,q.marks&&q.marks.length?q.marks:null,null,q.total);}
function relReadyRows(){
 var rows=REL_READY.slice();
 if(relRestOn())rows.push(['rest',REL_READY_REST]);
 return rows;}
/* WHAT WAS CHOSEN, on one line. By chakra, when the pick is every address held
   at one seat or two, each with at least two: the seat mark at 22 pixels in
   the seat's colour and the seat's name, a grey dot between two. Otherwise
   the pattern names, one to three, a grey dot between, and a count of the
   rest. Nothing records that a pick was made by seat, so the pick is read. */
function relChosenBands(){
 var q=RUN.queue||[], by={}, order=[];
 q.forEach(function(n){if(!by[n.b]){by[n.b]=0;order.push(n.b);} by[n.b]++;});
 if(!order.length||order.length>2)return null;
 var held={};
 (typeof W!=='undefined'?W:[]).forEach(function(n){if(n&&n.cf&&n.sq>0)held[n.b]=(held[n.b]||0)+1;});
 for(var i=0;i<order.length;i++){var b=order[i]; if(by[b]<2||by[b]!==held[b])return null;}
 return order;}
function relSeatMark(b,px){
 return '<svg class="rel-sm" viewBox="0 0 24 24" width="'+px+'" height="'+px+'" aria-hidden="true" fill="none" stroke="'+esc(seatCol(b))
  +'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+((typeof SEATGLYPH!=='undefined'&&(SEATGLYPH[b]||SEATGLYPH._))||'')+'</svg>';}
function relChosenHtml(){
 var bands=relChosenBands(), dot='<i class="rel-dt" aria-hidden="true"></i>';
 if(bands)return bands.map(function(b){
  return '<span class="rel-ch rel-chs">'+relSeatMark(b,22)+'<b>'+esc(b)+'</b></span>';}).join(dot);
 var nm=(RUN.queue||[]).map(relName).filter(function(x,i,a){return x&&a.indexOf(x)===i;});
 var shown=nm.slice(0,3).map(function(x){return '<span class="rel-ch"><b>\u201C'+esc(x.replace(/^[\u201C"]+|[\u201D"]+$/g,''))+'\u201D</b></span>';});
 if(nm.length>3)shown.push('<span class="rel-ch"><b class="rel-more">and '+(nm.length-3)+' more</b></span>');
 return shown.join(dot);}
function relHelloName(){
 var n=(typeof CURP!=='undefined'&&CURP&&CURP.name)?String(CURP.name).trim():'';
 /* a name this product gave the record is no one's name (ownName,
    engine/schema.js): a person from the quiz was greeted "Hello, Web." The
    first name they typed there is on the record and is used instead */
 /* what they asked to be called wins over the profile's name (ui/cqname.js) */
 n=String((CURP&&CURP.who&&CURP.who.first)||'').trim()||ownName(n);
 if(!n)return '';
 return typeof capName==='function'?capName(n):n;}
/* the dial the time sits alone inside: sixty ticks, a ring, an arc of what is
   done. size is the drawn width in pixels */
function relTicks(r0,r1,cx){
 var o='';
 for(var i=0;i<60;i++){var a=i*Math.PI/30, l=i%5===0?r1:(r1-1.6);
  o+='<line x1="'+(cx+r0*Math.sin(a)).toFixed(2)+'" y1="'+(cx-r0*Math.cos(a)).toFixed(2)+'" x2="'+(cx+l*Math.sin(a)).toFixed(2)+'" y2="'+(cx-l*Math.cos(a)).toFixed(2)+'"/>';}
 return o;}
function relReadyHtml(head,t){
 var nm=relHelloName();
 return '<div class="rel-stage rel-ready">'
  +'<h2 class="rel-hello" id="relreadyh">Hello'+(nm?', '+esc(nm):'')+'.</h2>'
  +'<div class="rel-line"><span class="rel-youre">Releasing</span><div class="rel-chosen">'+relChosenHtml()+'</div></div>'
  +'<ul class="rel-rd">'+relReadyRows().map(function(r){
    return '<li><svg viewBox="0 0 24 24" class="rel-ic" aria-hidden="true">'+REL_READY_IC[r[0]]+'</svg><span>'+esc(r[1])+'</span></li>';}).join('')
  +'</ul>'
  /* THE BANK WORD, where it is used. It was on the Body and Journal page cards
     and read as nothing there. In a box of no height, so the four lines and
     the dial stay where the approved card puts them */
  +(typeof ppBankRel==='function'?'<div class="rel-bankbox"><p class="rel-bankline">'+esc(ppBankRel(ppMicOn()))+'</p></div>':'')
  +(t?'<div class="rel-wd" role="timer" aria-label="Time">'
   +'<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><g stroke="currentColor" stroke-opacity=".22" stroke-width="1">'+relTicks(55,59.5,60)+'</g>'
   +'<circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="3"/></svg>'
   +'<b>'+relMMSS(t)+'</b></div>':'')
  +'</div>';}
/* Begin: the opening line, and the clock starts here */
function relStart(){
 if(!RUN.open||RUN.phase!=='welcome'||RUN.quickLimit!=null)return;
 /* a worked example runs nothing: the refusal says so, the card stays on the Welcome */
 if(showRefuse('release'))return;
 /* the observer test stands before a person's first release and starts it when it is over (ui/firsttests.js) */
 if(RUN.morn&&!mornGo())return;
 if(ftBefore(relStart))return;
 /* a read aloud that will not fit the month's talking time offers the screen (ui/talktime.js) */
 if(typeof talkRunFits==='function'&&!talkRunFits())return;
 if(typeof sfx==='function')sfx('begin',true);
 /* a grip run is never shorter than its five words (engine/grip.js) */
 if(gripRun()&&RUN.dose<GRIP_FLOOR)RUN.dose=GRIP_FLOOR;
 RUN.phase='opening';RUN.line=0;RUN.paused=false;
 RUN.t0=Date.now();RUN.pauseAt=0;RUN.pausedMs=0;
 relStep();}
function relRestFloorLeft(){
 return RUN.settleAt?Math.max(0,REL_REST_FLOOR_S-(Date.now()-RUN.settleAt)/1000):REL_REST_FLOOR_S;}
function relRestSkipW(f){return f>0?'Skip in '+relMMSS(f):'Skip the rest';}
function relRestSkipHtml(id){
 var f=relRestFloorLeft();
 return '<button class="btn" id="'+id+'"'+(f>0?' disabled':'')+'>'+relRestSkipW(f)+'</button>';}
/* the ring, its time and Skip, moved by the second in place */
/* Skip on the ordinary run's rest: the results now, and the session says the
   rest was skipped, the same line restoff writes in relCoolDown */
function relRestSkip(){
 if(!relResting())return;
 RUN.settled=true; relTicker(false); relHush(); RUN.cool=COOLING.length;
 relOutcome({cooldown:'skipped'},true); relRender();}
function relRestSync(id){
 var left=relSettleLeft(), s=document.getElementById('relset'), d=document.getElementById('relsetd'),
  b=document.getElementById(id), f=relRestFloorLeft();
 if(s)s.textContent=relMMSS(left);
 if(d)d.setAttribute('stroke-dashoffset',(parseFloat(d.getAttribute('stroke-dasharray'))*(1-left/REL_SETTLE_S)).toFixed(1));
 if(b){if(b.textContent!==relRestSkipW(f))b.textContent=relRestSkipW(f); b.disabled=f>0;}
 return left;}
/* THE REST IS ON UNLESS THE PERSON TURNED IT OFF. The stored fact is the off
   (ui.restoff, engine/schema.js), sfxoff's shape, so a record written before
   the switch keeps the rest. Off, the run lands on its results after the
   write, the closing does not tell them to rest, and the session's outcome
   says the rest was skipped, because it was, by their own setting. */
function relRestOn(){if(RUN.morn)return RUN.morn.rest; return !(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.restoff);}
/* a list said the way a person says one: a, b and c */
function relAnd(a){
 return a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* WHICH ONES WERE REFRAMED, grouped by what they were moved toward, so eight
   addresses toward two opposites is two clauses and not eight. Past six names
   the sentence would be a list read out, so it says the count and the
   opposites instead. */
function relReframeSay(ref){
 if(!ref||!ref.length)return '';
 var by={}, order=[];
 ref.forEach(function(x){var o=String(x.opp||'').toLowerCase(); if(!o)return;
  if(!by[o]){by[o]=[]; order.push(o);}
  var nm=String(x.nm||'').toLowerCase(); if(nm&&by[o].indexOf(nm)<0)by[o].push(nm);});
 if(!order.length)return '';
 var names=order.reduce(function(s,o){return s+by[o].length;},0);
 if(names>6)return 'You reframed '+names+' addresses toward '+relAnd(order)+'.';
 /* the clauses take a comma before their and, or "fear and control toward
    trust and separation toward joy" reads as one list of four */
 var cl=order.map(function(o){return relAnd(by[o])+' toward '+o;});
 return 'You reframed '+(cl.length<2?cl[0]:cl.slice(0,-1).join(', ')+', and '+cl[cl.length-1])+'.';}
/* the closing of one run, read off its counts. t is relCounts' answer, halted
   is whether End was pressed. A run ended early is not congratulated on a
   finish it did not reach; it is told what it did. */
function relClosing(t,halted){
 /* LINES AND NOT PATTERNS, 17 October. A pattern is one unit of the allowance,
    a line opened for the first time; this counts release lines said, every
    pass, so one address at a dose of a hundred read "200 patterns" on a run
    that spent four. One word per concept. */
 /* BOTH HALVES, 25 December: the results card one screen later counts every
    line said, release and reframe, and so does the ready screen before it.
    This counted the release half alone, so one run was 50 lines here and 100
    there. The reframes are still named after it. */
 var n=((t&&t.said)||0)+((t&&t.put)||0), u=n===1?' line':' lines';
 var out=[halted?'You ended early. You released '+n+u+'.'
  :'Congratulations. You finished your release: '+n+u+'.'];
 /* a grip run ends on the impulse, said once the five words are let go; a run ended early has not let them go */
 var grip=gripRun();
 var rf=grip?'':relReframeSay(t&&t.ref); if(rf)out.push(rf);
 if(grip&&!halted)out.push.apply(out,grip.close);
 if(relRestOn())out.push(REL_REST);
 return out;}
/* THE DOSE, AS HE NAMES IT. "Do you want to release 25 left and right, 50 left
   and right, or 100 left and right." Those three were his until 24 December,
   when he ruled 20, 40, 60, 80, 100 (CQ_SIZES, engine/cqflow.js). Quick picks beside the number
   field, which stays: the field is what round IG ruled ("how many patterns"),
   the picks are what he reaches for, and both set the same RUN.dose. 50 is the
   book's and LINES_PER_CH's own number, but round LY moved the default to
   100, his own words, "defaults at one hundred": RUN.dose below opens there
   now, LINES_PER_CH is untouched since it is the printed card's own count and
   not a default. 100 runs past the fifty lines a printed card carries a side,
   which is safe because a pass past the head is a spoken repetition and the
   meter never sees it: a line is charged once, however often it is said. */
var REL_DOSES=CQ_SIZES;
/* A QUICK RUN'S SIZE IS A TOTAL, 20 December. The Quick page's Patterns slider
   (REL_DOSES) is the most lines the session says, and each lane (plan key)
   says an even share of it, rounded down to a whole number of passes, so the
   run never says more than the slider reads (a plan is capped at the size too,
   relPlan: 24 lanes at a size of 20 said 24 lines, one a lane) and its dial is the real time of
   the lines it will say (relSecFrom). relDoseOk is the one list of doses a
   reviewed Quick run may carry: the native picks, and what the slider
   makes of this plan's own lanes, and nothing else. */
function relDoseFor(keys,total){
 var k=Math.max(1,keys|0), m=REL_DOSES[REL_DOSES.length-1];
 return Math.max(1,Math.min(m,Math.floor(total/k)));}
function relDoseOk(dose,keys){
 if(REL_DOSES.indexOf(dose)>=0)return true;
 if(!Number.isSafeInteger(dose))return false;
 return REL_DOSES.some(function(t){return relDoseFor(keys,t)===dose;});}
/* the welcome's first line, which is his "you're releasing this pattern", read
   off the queue. Three names and then a count, because eight names read out
   as one sentence is a list and not a welcome. */
function relWelcome(){
 var grip=gripRun(); if(grip)return ['You are letting go of the grip '+grip.thing+' has.'].concat(REL_WELCOME);
 var nm=(RUN.queue||[]).map(function(n){return String(n.k||'').toLowerCase();})
  .filter(function(x,i,a){return x&&a.indexOf(x)===i;});
 if(!nm.length)return REL_WELCOME;
 var said=nm.length<=3
  ?(nm.length>1?nm.slice(0,-1).join(', ')+' and ':'')+nm[nm.length-1]
  :nm.slice(0,3).join(', ')+' and '+(nm.length-3)+' more';
 return ['You are releasing '+said+'.'].concat(REL_WELCOME);}
/* THE PASSES, round QR, 3 October. His words, over a picture of the run:
   "remember the progression starts with dot dot dot that I am and it's the
   color of the chakra being."

   The passes rotated the book's entries, "Let go. Give up. Forgive myself"
   (2315), as I let go of, I give up and I forgive myself for, over the
   pattern's bare name. That was never his script and he objected to what it
   produced twice: round PA, "I don't know why it says, I forgive myself for
   separation from my boss. I gave up separation. I don't know what that is
   for", and round OZ, '"I give up separation" does not say what'. The voice
   brief names "let go of" as the one release phrase it forbids. His script,
   round QH: "The script is dot, dot, dot, that I am. And then the release
   script." And said aloud, round JP: "letting go of believing thinking
   feeling behavior right? that I am afraid of heights one two three four".
   The six channels once, then "that I am" and the card's own words, again.

   So a release pass is the head's own words after the stem, the same
   construction the reframe's passes already use (relRefTail), and it reads
   as the line under the pinned prompt it continues. The rung table is kept,
   one rung beside the reframe's one, so a second entry is still a string
   added here and no code. */
var REL_ENTRY=['that I am '];
/* ============================================================
   THE REFRAME, IN HIS WORDS, round QM, 2 October. "The next set is the
   reframe, it's the I know that I am ... I know that I am and then the
   story, reframe of the release pattern. In the same order. In the same
   intensity descriptor. This is the portion that ... is the recharge."

   It settles PRIORITY.md U3, which was open: no reframe line on the run
   began "I know". The engine's stem, C3_TRUTH, "I now embody the truth that
   I am", stays the engine's, because the games and the knowledge cards read
   it and tests/engine.js holds it verbatim; the run says his register over
   it. So this is the reframe's half of the same construction the release
   half already has: REL_ENTRY rotates the release passes over the pattern,
   REF_ENTRY rotates the reframe passes over the reframe, both indexed by the
   same pass number, so pass 7 of the reframe sits on the same rung as pass 7
   of the release. He has given the reframe one entry and the table holds
   one; a second or third rung is a string added here, no code.

   THE SAME ORDER AND THE SAME INTENSITY ARE THE PLAN'S, not new arithmetic.
   An address runs left release, right release, left reframe, right reframe
   (CHAN), and a reframe block's head is the printed card's truth at the same
   line number as the release block it answers, so "completely unsafe in the
   world" is answered by "safe", line for line, which is the card's own
   pairing. meterNext alone did not keep the two in step: End records only the
   keys reached, so a stop between the release and the reframe left the reframe
   a line behind and the next run paired release n+1 with reframe n. Since 4
   December meterPlanWhole (engine/schema.js) plans the release at the lagging
   reframe's line, already open and so free, and the pair holds.

   WHAT THE HEAD SAYS. A line on the engine's truth stem has the stem swapped
   for his, so the card's own words after "that I am" are untouched. An axes
   card's install is his written paragraph and opens on no stem; it is said
   after "I know that", with only its first letter lowered when it does not
   open on "I", so "I am safe in this body. ..." reads "I know that I am safe
   in this body. ..." and nothing of his paragraph is rewritten. */
var REL_KNOW='I know that I am ';
var REL_KNOW_PRE='I know ';
var REF_ENTRY=[REL_KNOW];
function relKnow(text){
 var t=String(text||'');
 if(!t||t.indexOf(REL_KNOW_PRE+'that ')===0)return t;
 if(typeof C3_TRUTH==='string'&&t.indexOf(C3_TRUTH)===0)return REL_KNOW+t.slice(C3_TRUTH.length);
 return REL_KNOW_PRE+'that '+(/^I\b/.test(t)?t:t.charAt(0).toLowerCase()+t.slice(1));}
/* what a reframe pass says after "I know that I am": the head's own words
   after the stem, cut at its first sentence and without the strict syntax's
   "at this address", so a pass is a breath long like the release's passes.
   An install that does not open on "I am" has no such words, and the pass
   names the coherent opposite the finished card already prints as "toward". */
function relRefTail(at,head){
 var t=String(head||'');
 if(t.indexOf(REL_KNOW)===0){
  var m=t.slice(REL_KNOW.length).split(/\.\s/)[0].replace(/\s+at this address\.?$/,'').replace(/\.$/,'').trim();
  /* twelve, qrTailOk's own cap: at eight a truth like "okay with how I look
     when I face the mirror" was swapped for "moving toward" a law's opposite */
  if(m&&m.split(/\s+/).length<=12)return m;}
 var o=relOpp(at&&at.n); return o?'moving toward '+String(o).toLowerCase():'';}

/* what the allowance says is left, read the same way Settings reads it.
   The arithmetic moved into the engine as meterBudget, because this function
   quoted the number and nothing enforced it: the panel said "16 patterns of
   the 0 you have left" and ran all sixteen. One read, one cap, one place. */
function relLeft(){
 if(typeof meterBudget!=='function')return 0;
 return meterBudget((typeof CURP!=='undefined'&&CURP)||null).left;}
/* what a run may cost from here: the smaller of the run ceiling and what the
   person actually has. relPlan builds to this, so the number the panel prints
   is the number the run spends. */
function relBudget(){
 if(typeof meterBudget!=='function')return 0;
 return meterBudget((typeof CURP!=='undefined'&&CURP)||null).cap;}
/* speed is the seconds a line took on the old ticker. It is kept because the
   story panel still offers Slow, Steady and Quick through it, and it now sets
   the pace a run opens at, so that choice still means something. */
function relRunId(){
 try{if(typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function')return 'release_'+crypto.randomUUID();}
 catch(e){}
 return 'release_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2);
}
var RUN={open:false,id:null,first:false,queue:[],plan:[],sec:0,idx:0,phase:'idle',speed:2.2,timer:null,
         paused:false,done:false,line:0,log:[],freed:0,
         pass:0,cool:0,tok:0,halted:false,
         dose:100,pace:1,spokeMs:0,spokeW:0,
         t0:0,tEnd:0,pauseAt:0,pausedMs:0,tick:null,
         tally:null,hits:null,settleAt:0,settled:false,
         heavy:{},look:false,rerun:false,pick:[],studioLost:false,
         ask:false,said:null,skip:false,storyT:null,grp:'story',gfocus:0,books:{},
         mini:false,doseHeld:null,qrDoseHeld:null,quickLimit:null,size:null,qrAuth:null};
/* THE RUN IS A PLAN OF THOUGHT LINES, ruled. One pattern is one thought line
   and the line targets the address by way of the channel, so a run is a list
   of address, channel and line, capped at RUN_MAX. It is built when the run is
   picked rather than when it ends, because a person is entitled to see what a
   run costs before they begin it. */
function relPlan(){
 var ids=RUN.queue.map(function(n){return n.i;});
 var chans=CHAN.map(function(c){return c[0]+c[2];});
 /* capped at what is left and not only at RUN_MAX, so the plan a person is
    shown is a plan they can pay for. Nought is returned here rather than
    passed down, because meterPlan reads a cap of nought as "no cap given" and
    falls back to twenty five, which is the ceiling it was asked to remove. */
 var cap=relBudget();
 /* A Quick Release selection is a ceiling, never a target or an override
    of the native run ceiling. Invalid explicit requests plan nothing. */
 if(RUN.quickLimit!=null)cap=Math.min(cap,RUN.quickLimit);
 /* nor does any run open more lanes than the lines its size says */
 if(RUN.size!=null)cap=Math.min(cap,RUN.size);
 /* WHOLE ADDRESSES, HEAVIEST FIRST, 17 October (meterPlanWhole, engine/
    schema.js). meterPlan cut the run key by key, so three left planned three
    of the four channels at one address and dropped its right reframe. The
    weights are the queue's own sq, the charge every door already sorts by. */
 return (CURP&&cap>0)?meterPlanWhole(CURP,ids,chans,cap,RUN.queue.map(function(n){return n.sq;})):[];}
/* THE QUEUE IS WHAT THE PLAN REACHES, for a new run as for a rerun. relCoolDown
   releases the charge at every address in the queue, and a new run kept every
   picked address in it, so measured on main eight picked against three left
   released all eight for the three patterns one address was charged. relMode
   already narrowed the rerun this way; this is the same line for the new
   route. An empty plan keeps what was picked, so the card can still show it
   and offer the rerun, and nothing is released off it because no run begins. */
function relReached(pick,plan){
 if(!(plan&&plan.length))return (pick||[]).slice();
 var on={}; plan.forEach(function(k){on[String(k).split(':')[0]]=1;});
 return (pick||[]).filter(function(n){return on[n.i];});}
/* THE RERUN'S PLAN, 22.K17. The same addresses and channels, read through
   meterRerunPlan, which plans only lines already open. relBudget is not called
   here and that is the point of this function: a rerun is charged nothing, so
   the allowance cannot shorten it, and a person whose allowance is spent can
   still rerun everything they have opened, which DECISIONS.md rules "forever".
   RUN_MAX still caps it, because a run's length is a ceiling for the sake of
   the person sitting through it and has nothing to do with price. */
function relRerunPlan(q){
 var ids=(q||[]).map(function(n){return n.i;});
 var chans=CHAN.map(function(c){return c[0]+c[2];});
 /* ROUND OG: THE HEAVY LINES GO BACK IN. meterRerunOrder is meterRerunPlan, the
    opened line rule, with every line this record holds as heavy at those
    addresses put back at its place on the fifty, least tense first, inside the
    run's own order. It is still only lines already open, so the price above
    holds: the allowance is not read and nothing here is new ground. */
 return (typeof CURP!=='undefined'&&CURP&&typeof meterRerunOrder==='function')
  ?meterRerunOrder(CURP,ids,chans,RUN_MAX):[];}
/* NEW OR RERUN, picked on the panel and never by the panel. relPick always
   opens on new, because DECISIONS.md rules a rerun "a deliberate act rather
   than something that happens while somebody thinks they are opening
   something", so the only way into a rerun is the press below.
   The queue narrows to the addresses the rerun plan reaches. relCoolDown
   releases the charge at every address in the queue, and an address with
   nothing open, or one the cap cut off, would otherwise be released for free
   with no line said at it, which is new ground bought by the free route.
   RUN.pick holds what was picked so pressing New puts it all back. */
function relMode(rr){
 var pick=RUN.pick||[];
 RUN.rerun=!!rr;
 if(RUN.rerun){
  RUN.plan=relRerunPlan(pick);
  var on={}; RUN.plan.forEach(function(k){on[String(k).split(':')[0]]=1;});
  RUN.queue=pick.filter(function(n){return on[n.i];});}
 else {RUN.queue=pick.slice(); RUN.plan=relPlan(); RUN.queue=relReached(pick,RUN.plan);}
 RUN.proj=null; relRender();}
/* what the panel says before a rerun begins, which is the whole of its price
   and anything it leaves out of what was picked. Read off the plan it will
   run, so the sentence cannot describe a different rerun. */
function relRerunSay(){
 var pick=RUN.pick||[], none=pick.filter(function(n){return !relRerunPlan([n]).length;}).length;
 var cut=pick.length-none-RUN.queue.length;
 /* THE HEAVY LINES, said only when there are some, and counted off the same
    plan the rerun will run. hv is every line this record holds as heavy at the
    addresses picked, on the four channels; back is how many of those the plan
    carries, and the rest were cut by the run's ceiling. Without this the
    sentence above says a rerun is the last line on each channel, which stops
    being the whole of it the first time a line has been marked. */
 var ids={}, held=(typeof CURP!=='undefined'&&CURP&&CURP.meter&&CURP.meter.heavy)||[], inPlan={};
 pick.forEach(function(n){ids[n.i]=1;});
 (RUN.plan||[]).forEach(function(k){inPlan[k]=1;});
 var hv=held.filter(function(k){return ids[String(k).split(':')[0]];});
 var back=hv.filter(function(k){return inPlan[k];}).length, left=hv.length-back;
 return 'A rerun says the last line you opened on each channel again. It costs nothing and opens nothing new.'
  +(back?' '+back+(back===1?' line you marked heavy goes back in its place, least tense first.'
    :' lines you marked heavy go back in their places, least tense first.'):'')
  +(back&&left>0?' A run is full, so '+left+(left===1?' heavy line waits':' heavy lines wait')+' for the next one.':'')
  +(none?' '+none+(none===1?' address you picked has nothing open yet, so it is'
    :' addresses you picked have nothing open yet, so they are')+' left out.':'')
  +(cut>0?' A run is full, so '+cut+(cut===1?' more address waits':' more addresses wait')+' for the next one.':'');}
/* BEGIN, as one function, because two presses start a run now: Run release,
   and Rerun these on the empty card, which plans the rerun and begins it on
   the one tap. Sounded first, while the room is still the interface's, and
   with the room argument as well so it does not depend on that: it is the one
   fitting a run is allowed, and it is one per run. The engine's one rule goes
   before the first line is said: on a worked example the protocol does not
   play and the voice is not spoken for a run the end of it would refuse. */
/* Quick Release planning is present before the authorized Text host.
   Never turn an explicit quick plan into an ordinary run, including via
   rerun, Skip, timer callbacks or the native record writer. Normal release
   has quickLimit == null.
   A QUICK PLAN WITH A REAL TOKEN IS STILL NOT AN ORDINARY RUN, 4 December.
   The design said to return false once RUN.qrAuth is bound to this run. The
   four callers are the ordinary walker (relBegin, relStep, relAdvance) and
   the ordinary writer (relCoolDown), and a tokened quick plan let through
   the writer would relWrite its addresses a second time after qrSettleRun
   (ui/quickrelease.js) already wrote them, which is the double write the
   receipts exist to stop. So the token changes what the refusal does, not
   whether it refuses: the reviewed session on screen is the real one, so
   nothing is closed and nothing is said. A quick plan with no token is closed
   and told, whatever QUICK_RELEASE_ENABLED says. */
function relQuickBlocked(close){
 if(RUN.quickLimit==null)return false;
 if(RUN.open&&RUN.qrAuth&&RUN.qrAuth.runId===RUN.id)return true;
 if(close&&RUN.open)relClose();
 if(typeof status==='function')status('Quick Release is not available yet. Start a regular Release instead.','fail');
 return true;
}
function relBegin(){
 if(relQuickBlocked(false)||showRefuse('release'))return;
 /* the Insight well's funnel (ui/stksay.js): a card its voice opened, begun */
 if(typeof STK_SAY!=='undefined'&&STK_SAY.relId&&STK_SAY.relId===RUN.id){ STK_SAY.relId=''; stkSayNote('begin'); }
 if(typeof sfx==='function')sfx('begin',true);
 /* the closing is priced again here: the ready screen priced it before the run's dose was set, so a
    96 line run showed "You finished your release: 1600 lines." while it played */
 relClosePlan();
 /* the ready screen first, in Audiobook too: Begin is pressed before the
    eyes close, and the opening line is still the voice's first */
 RUN.phase='welcome';RUN.line=0;RUN.idx=0;RUN.pass=0;RUN.halted=false;RUN.paused=false;
 RUN.t0=Date.now();RUN.tEnd=0;RUN.pauseAt=0;RUN.pausedMs=0;relTicker(true);
 /* the microphone: opened with the welcome when Voice is on (relListenOpen), or the one the person switched on for this run */
 relListenOpen(); relLvStart();
 relStep();}
/* WHAT RERUN THESE RUNS. What was picked, when any of it has a line open. When
   none of it does, a story's addresses that were never released, the heaviest
   addresses that have, by the charge every door sorts by, so the first press
   on the empty card is never a dead one. Empty only when nothing anywhere is
   open, and then the card offers no rerun at all. */
function relRerunPick(){
 var pick=RUN.pick||[];
 if(relRerunPlan(pick).length)return pick;
 var have={}, out=[];
 ((typeof CURP!=='undefined'&&CURP&&CURP.meter&&CURP.meter.unique)||[]).forEach(function(k){
  var i=String(k).split(':')[0]; if(!have[i]){have[i]=1; var n=BY[+i]; if(n&&n.cf)out.push(n);}});
 return out.sort(function(a,b){return b.sq-a.sq;}).filter(function(n){return relRerunPlan([n]).length>0;});}
/* THE PERIOD AN ALLOWANCE IS COUNTED IN, as words: month for a paid tier, week
   for free, and the gift for the gift, read off the allowance the card spends. */
function relPer(a){
 if(!a)return '';
 if(a.inGift)return 'gift';
 var t=(typeof PLAN_BY!=='undefined'&&PLAN_BY[a.source])||null;
 return t?t.per:'';}
/* THE EMPTY CARD'S WORDS. Why nothing new can open, which of three it is: the
   period's new patterns are all opened, a few are left and no whole address
   fits in them, or every line at what was picked is open already. Then what
   still runs, and the day new ones arrive, which is the plan record's own and
   is left out when the record names none rather than invented. */
function relEmptySay(rr){
 var B=(typeof meterBudget==='function'&&typeof CURP!=='undefined'&&CURP)?meterBudget(CURP):null;
 var a=(B&&B.allow)||null, per=relPer(a), left=B?B.left:0, chans=CHAN.map(function(c){return c[0]+c[2];});
 /* whether anything picked still has a line unopened: if so, the room is short */
 var fresh=!!(B&&(RUN.pick||[]).some(function(x){return meterPlanWhole(CURP,[x.i],chans,RUN_MAX).length>0;}));
 var head=left<=0
  ?(per==='gift'?'The gift\'s new patterns are all opened.'
   :'This '+(per||'period')+'\'s new patterns are all opened.')
  :(fresh
   ?(per==='gift'?'The gift':'This '+(per||'period'))+' has '+left+' new '+(left===1?'pattern':'patterns')
    +' left, which is less than one whole address.'
   :'Every line at these addresses is already opened.');
 var limited=left<=0||fresh;
 var day=(limited&&a&&a.renews&&typeof planDay==='function')?planDay(a.renews):'';
 return head+(rr?' Everything you have opened still runs, free, as often as you like.':'')
  +(day?' New ones arrive on '+day+'.':'');}
/* THE ONE LINE BEFORE RUN, WHEN THE RUN IS SHORTER THAN WHAT WAS PICKED. The
   plan stops at whole addresses that fit, and the card said nothing about it:
   the cut addresses were simply not on it. This says how many the run opens
   and why, the room being this period's or one run's, and carries no price.

   AND ONLY THEN. The allowance review asked for a cost line under Run in the
   normal case too, "Opens 12 new. 388 left this month." He ruled that line off
   this card at round IG, 27 September, in his words: "Cost runs left, that
   goes away. And this, just, run release button." tests/functional.js holds
   it, so it stays off until he rules it back, and DECISIONS.md asks him.
   Read off the plan the card will run, so it cannot describe another one. */
function relShortSay(){
 var plan=RUN.plan||[]; if(!plan.length||RUN.rerun)return '';
 var B=(typeof meterBudget==='function'&&typeof CURP!=='undefined'&&CURP)?meterBudget(CURP):null;
 if(!B)return '';
 var a=B.allow||{}, per=relPer(a), chans=CHAN.map(function(c){return c[0]+c[2];});
 var n=(RUN.queue||[]).length;
 var want=(RUN.pick||[]).filter(function(x){return meterPlanWhole(CURP,[x.i],chans,RUN_MAX).length>0;}).length;
 if(n<want){
  var room=B.left<RUN_MAX?(per==='gift'?'The gift has':'This '+(per||'period')+' has'):'One run has';
  return 'This run opens '+n+' new '+(n===1?'address':'addresses')+'. '+room+' room for '+n
   +', and you picked '+want+'.';}
 return '';}
/* one entry of the plan, read back into the address and channel it names */
function relAt(i){
 var k=(RUN.plan||[])[i]; if(!k)return null;
 var bits=String(k).split(':');
 var n=BY[+bits[0]];
 var ch=CHAN.filter(function(c){return (c[0]+c[2])===bits[1];})[0]||CHAN[0];
 return {n:n, ch:ch, line:+bits[2]||0, key:k};}
/* WHERE THE RUN IS, for the card and for anything that has to agree with it.
   One answer, because the seat tone reads it too, and two copies of the
   fallback would be two places for the sound and the card to disagree. The
   opening is spoken ahead of the first address, so it answers with that one. */
function relNow(){
 return relAt(RUN.phase==='run'?RUN.idx:0)||{n:RUN.queue[0],ch:CHAN[0],line:0};}
function relOpp(n){
 return (n&&(CHILD.filter(function(c){return c.nm===n.cf;})[0]||{}).opp)||'';}
/* from, optional: { story_t, mini }. story_t is the t of the story entry this
   run was planned from, so the answer to What changed can name it. Only a door
   that planned the run off an entry it just committed passes one; any other
   run has no story behind it and its answer carries none.

   mini says the run is the mini release a card has just promised, the one
   onbMiniPlan planned for the onboarding bridge, and until 23 October for
   the Day One tutorial too. Neither door said so before, so this opened their twelve lines at the dose
   a person last picked, a hundred by default, and the screen after "Your
   first release is 4 lines" said four hundred over 28 minutes (M28). A mini
   run is said ONB_MINI_DOSE times a line, which is the ruled twelve lines
   (engine/data/onboarding.js). The dose the person had is held and given back
   to the next run that is not a mini one, because RUN.dose outlives a run and
   a first release must not leave every later release at one line a block. */
/* ONE RELEASE, IN ONE ORDER, 21 December. The queue a run walks is the pick with
   each address once (a pattern is never released twice in a run, whatever the
   door passed in) and in the order the person's own reading sets: what the avatar
   pulls first, then the live weight each address carries now (n.sq, the engine's
   read of this record), heaviest first. The order the caller happened to pass is
   never the run's order, so two people who pick the same addresses hear them in
   their own order, and a person whose weights moved hears the new order. */
function relOrdered(list){
 var seen={}, L=(list||[]).filter(function(n){if(!n||seen[n.i])return false; seen[n.i]=1; return true;});
 var by=function(a,b){return b.sq-a.sq||a.i-b.i;};
 /* the same weights in any door order give the same order: ties fall to the address, never to the order passed in */
 L.sort(by);
 if(typeof avRank==='function'){try{var r=avRank(L.slice()); if(Array.isArray(r)&&r.length===L.length)return relSeatFirst(r);}catch(e){}}
 return relSeatFirst(L.sort(by));}
/* A RELEASE ORDER THE PERSON SAID YES TO, from their practitioner, 25
   December: those seats go first, in that order, and inside a seat and after
   them the order above stands. Empty or cleared, nothing moves. */
function relSeatFirst(L){
 var o=(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.relSeats)||null;
 if(!o||!o.length)return L;
 var at=function(n){var i=o.indexOf(n.b); return i<0?o.length:i;};
 return L.map(function(n,j){return {n:n,j:j};}).sort(function(a,b){return at(a.n)-at(b.n)||a.j-b.j;}).map(function(x){return x.n;});}
/* WHAT HAS ALREADY BEEN RELEASED TODAY is read off the receipts every finished
   or ended run writes (rcptWrite, engine/capture.js: the id, the time and the
   addresses reached, an undone one set aside), by the local date of the
   receipt. Nothing new is stored. An address released today is not offered
   again by a door that chose it for the person (Quick, with words that name
   nothing), and is offered whenever the person asks for it by name or by pick. */
function relDayStamp(t){var d=t?new Date(t):new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function relDayRead(){
 var out={};
 try{
  if(typeof rcptOf!=='function'||!CURP||!CURP.id)return out;
  var today=relDayStamp();
  rcptOf(CURP.id,false).forEach(function(r){
   if(!r||!Array.isArray(r.addr)||relDayStamp(r.t)!==today)return;
   r.addr.forEach(function(i){if(Number.isSafeInteger(i))out[i]=1;});});
 }catch(e){}
 return out;}
/* the addresses of a list not yet released today, in the order given */
function relDayFresh(nodes){var done=relDayRead(); return (nodes||[]).filter(function(n){return n&&!done[n.i];});}
/* WHERE A RELEASE STARTED, WHEN IT STARTED ON THE FIELD, 25 December. The
   Field's own Release opens Imprints with its places picked and runs nothing
   itself (insRelOpen, ui/insightui.js), so by the time the run is picked the
   page is Imprints and the Field is forgotten. The press is noted here as it is
   made, with the places it hands over, and relPick reads it once: a run that
   carries at least one of those places was started on the Field. Page memory
   only, and one person's: another profile, or a pick with none of them in it,
   leaves it out. */
var REL_FIELD=null;
function relFieldNote(e){
 var b=e.target&&e.target.closest?e.target.closest('#bRel'):null; if(!b)return;
 REL_FIELD=null;
 if(S.tab!==TAB.FIELD||!CURP)return;
 try{var x=insReleasePlan(insSelNow(),computeSeen()); if(x&&x.ok)REL_FIELD={pid:CURP.id, ids:x.ids.slice()};}catch(err){}}
if(typeof addEventListener==='function')addEventListener('click',relFieldNote,true);
function relOnField(ids){
 if(RUN.from===TAB.FIELD)return true;
 var d=REL_FIELD;
 if(!d||RUN.from!==TAB.STORY||!CURP||d.pid!==CURP.id||!ids.some(function(i){return d.ids.indexOf(+i)>=0;}))return false;
 REL_FIELD=null; return true;}
function relPick(nodeIds,from){
 /* another run picked over a rest still running leaves that rest, said on
    the session it belonged to before RUN.id moves (relOutcome) */
 if(relResting())relOutcome({cooldown:'left'},true);
 /* a new pick is a deliberate act, so a run left journalled is not settled */
 relJournalClear(RUN.jpid); RUN.jpid=null;
 relReviewedDispose(); mornDrop();
 if(typeof mtTalkEnd==='function')mtTalkEnd(3);
 /* a new run is a new session: a microphone still listening for the last
    card's row would mark a pattern this run never presented */
 relHvStop();
 /* and marking by voice is asked for again on every run, never carried */
 relLvStop(); RUN.lv=false;
 var mini=!!(from&&from.mini)&&typeof ONB_MINI_DOSE==='number';
 if(mini&&!RUN.mini)RUN.doseHeld=RUN.dose;
 if(!mini&&RUN.mini&&RUN.doseHeld!=null){RUN.dose=RUN.doseHeld; RUN.doseHeld=null;}
 RUN.mini=mini; if(mini)RUN.dose=ONB_MINI_DOSE;
 /* the size a Quick run set is that run's: any other pick gets the dose back */
 if(!(from&&Object.prototype.hasOwnProperty.call(from,'quickLimit'))&&RUN.qrDoseHeld!=null&&!mini){RUN.dose=RUN.qrDoseHeld; RUN.qrDoseHeld=null;}
 RUN.id=relRunId();
 RUN.from=(typeof S!=='undefined'&&S&&S.tab!=null)?S.tab:null;
 RUN.field=relOnField(nodeIds);
 RUN.first=!!(CURP&&CURP.meter&&!(Number(CURP.meter.relLines)>0));
 /* another release picked from a screen under a quiet one is shown as ever */
 if(typeof REL_QUIET!=='undefined'&&REL_QUIET&&REL_QUIET.key!==nodeIds.join(','))relQuietOff();
 relHush();
 RUN.queue=relOrdered(nodeIds.map(function(i){return BY[i];}).filter(function(n){return n&&n.cf;}));
 RUN.sec=0;RUN.idx=0;RUN.line=0;RUN.pass=0;RUN.cool=0;RUN.halted=false;
 RUN.phase='idle';RUN.done=false;RUN.log=[];RUN.freed=0;RUN.paused=false;
 RUN.proj=null;RUN.dq0=null;RUN.ahs0=null;RUN.ahs1=null;RUN.studioLost=false;
 relTicker(false);
 RUN.t0=0;RUN.tEnd=0;RUN.pauseAt=0;RUN.pausedMs=0;
 RUN.tally=null;RUN.hits=null;RUN.settleAt=0;RUN.settled=false;
 RUN.heavy={};RUN.qrSaid={};RUN.look=false;RUN.books={};
 RUN.pick=RUN.queue.slice(); RUN.rerun=false; RUN.reach=null; RUN.planN=0;
 RUN.quickLimit=from&&Object.prototype.hasOwnProperty.call(from,'quickLimit')
  ?(REL_DOSES.indexOf(from.quickLimit)>=0?from.quickLimit:0):null;
 RUN.size=from&&REL_DOSES.indexOf(from.size)>=0?from.size:null;
 /* a token is this run's or nobody's: a new pick never inherits one */
 RUN.qrAuth=null;
 /* and a written release is this pick's or nobody's (ui/relwrite.js): the press that wants one sets it after relOpen */
 RUN.relw=null;
 /* and a ready screen is this pick's or nobody's (qrReady, ui/quickrelease.js) */
 RUN.qrReady=null; RUN.qrMarks=null;
 RUN.resShown=false; RUN.ask=false; RUN.said=null; RUN.skip=false; RUN.storyT=(from&&typeof from.story_t==='string')?from.story_t:null;
 /* the body places the person named in the story this run releases, and no others */
 var said=(from&&from.entry)||(((typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries)||[]).filter(function(x){return x.t===RUN.storyT;})[0])||null;
 RUN.places=said&&typeof storyPlaces==='function'?storyPlaces(said.text,said.placed):[];
 /* BUG #164: a release run against the entry the Story page's own panel is
    still offering closes that offer, so coming back to a blank page never
    shows an already-released entry's addresses again. Keyed to the entry
    (RUN.storyT===STV.lastT), not to this call happening at all, because a
    release that reruns an older entry (the rerun path below) or one that
    runs through onboarding's own bridge (ui/onboard.js's relPick(ids,
    {mini:true,story_t:OB.commit.t}), which never touches ui/storyui.js's
    #strun handler) must still close the SAME flag if it happens to match
    the entry still open there. */
 if(RUN.storyT&&typeof STV!=='undefined'&&RUN.storyT===STV.lastT)STV.lastOpen=false;
 RUN.pace=Math.max(0.5,Math.min(2,Math.round(220/(RUN.speed||2.2))/100));
 RUN.plan=relPlan(); RUN.queue=relReached(RUN.pick,RUN.plan);
 /* the setup carousel opens on its first group, and on stories when any of
    what was picked came from one; the toggle is the person's after that */
 RUN.gfocus=0; RUN.grp=relGroups('story').some(function(g){return g.ei!=null;})?'story':'seat';
 RUN.open=true; relRender();}

/* THE DOOR EVERY SCREEN USES, 19 December. There is no Set up screen: a pick
   that has a plan opens straight on the welcome. A run is a hundred patterns
   (APPROVED_PAGES.md, Release pop-up), spread over the blocks the plan has,
   each block saying round(100 / blocks) lines, so one address says 25 a block
   and a hundred in all, and never the six hundred a flat dose of a hundred
   made of three. A Quick Release and the onboarding's mini run keep their own
   sizes. What is left for the idle card is a pick with nothing to run (the
   allowance is spent), a rerun, and a worked example, which runs nothing.
   relPick stays the lower door, and the idle card behind it, for those. */
function relOpen(nodeIds,from){
 relPick(nodeIds,from);
 if(RUN.quickLimit!=null||RUN.mini||RUN.rerun||!(RUN.plan||[]).length)return;
 RUN.dose=Math.max(1,Math.min(100,Math.round(100/RUN.plan.length)));
 /* A WORKED EXAMPLE OPENS THE SAME WELCOME, 20 December. It used to stop at the
    idle card, which is the retired Set up screen (Story and Point, 200 lines,
    New and Rerun). Nothing starts on the way: no clock, no voice, no journal.
    Begin on it is refused in words (relStart), exactly as it always was. */
 if(typeof showOnly==='function'&&showOnly()){
  RUN.phase='welcome';RUN.line=0;RUN.idx=0;RUN.pass=0;RUN.halted=false;RUN.paused=false;
  relRender();return;}
 relBegin();}
/* ============================================================
   ONE STEP OF THE SCRIPT, read off where the run is. Nothing is
   built ahead: a full run at three addresses is six hundred lines,
   and every one of them is a function of the plan key and the pass.
   ============================================================ */
/* the head statement, which is relLine's sentence for this key, the printed
   card first, and on the release side it opens on his six channels. */
function relHead(at){
 var L=(typeof relLine==='function')?relLine(at.n,at.ch[0]+at.ch[2],at.line,RUN.places):null;
 var truth=at.ch[2]==='truth';
 if(!L)return {text:truth?REL_KNOW+String(relOpp(at.n)||at.n.k).toLowerCase()+'.':C3_STEM+String(at.n.k).toLowerCase()+'.',truth:truth};
 /* the reframe half in his register, see THE REFRAME, IN HIS WORDS */
 /* aitip, 1 December: a generated line (engine/data/cards.js, THE GENERATOR)
    says on its mark that the card's rules wrote it, not that the axis is
    unset, which is what the Surprise card's own tip says */
 return {text:truth?relKnow(L.text):L.text,truth:truth,src:L.src,ai:!!L.ai,aitip:L.aitip||null};}
/* ============================================================
   THE PROMPT AND THE SCRIPT ARE TWO THINGS ON THE SCREEN, round QH.
   His words: "I'm letting go of believing, perceiving, thinking,
   behaving, acting, feeling. That's the prompt that needs to be
   separate. The script is dot, dot, dot, that I am. And then the
   release script."

   Read as a screen and not as a change to what is said, and that is a
   call made here rather than asked, because both readings were open. The
   voice still says every head statement whole, six channels and all, so
   a person with their eyes shut hears exactly what the book prints and
   tests/design.js still holds the screen to the voice word for word. What
   moves is where the eye finds the two halves: the six channels stand once
   above the carousel as the prompt, top and centre, and each line in the
   carousel starts at "... that I am", which is the script. The words of
   the prompt are still inside each line for a screen reader and for the
   gates, hidden from the eye only, because the prompt above already shows
   them. Repeating them a hundred rows deep was the blur he named.

   The reframe half gets the same seam on its own stem, C3_TRUTH, "I now
   embody the truth". A line that does not open on either stem (an axes
   card's written install, a pass) is shown whole, because there is no
   prompt inside it to lift out.
   ============================================================ */
var REL_THAT='that I am ';
function relStemPre(stem){return stem.slice(0,stem.length-REL_THAT.length);}
/* {pre, tail} when the line opens on a stem, else null. pre keeps its
   trailing space so pre+tail is the line exactly. */
function relSplit(text){
 var t=String(text||'');
 /* his reframe register first: "I know" is the prompt and "that ..." is the
    script, whatever follows "that", so an axes card's install said after
    "I know that" splits on the same seam as a card truth does */
 if(t.indexOf(REL_KNOW_PRE+'that ')===0)return {pre:REL_KNOW_PRE,tail:t.slice(REL_KNOW_PRE.length)};
 /* a release pass is the script alone, round QR: the prompt it continues is
    the one pinned above and said once at the head, so there is nothing in
    the line to lift out and the drawn ellipsis joins it to the prompt */
 if(t.indexOf(REL_THAT)===0)return {pre:'',tail:t};
 var stems=[typeof C3_STEM==='string'?C3_STEM:'',typeof C3_TRUTH==='string'?C3_TRUTH:''];
 for(var i=0;i<stems.length;i++){var s=stems[i];
  if(s&&s.slice(-REL_THAT.length)===REL_THAT&&t.indexOf(s)===0){
   var pre=relStemPre(s); return {pre:pre,tail:t.slice(pre.length)};}}
 return null;}
/* the line's text as the carousel draws it: the stem in a span the eye does
   not see, the script after it with its ellipsis drawn by the sheet */
function relLineHtml(text){
 var sp=relSplit(text);
 return sp?(sp.pre?'<span class="rel-sr">'+esc(sp.pre)+'</span>':'')+'<span class="rel-tail">'+esc(sp.tail)+'</span>':esc(text);}
/* a said line printed off the list, on the results: a release pass is the
   script after the prompt, so it keeps its ellipsis there too */
function relSaidTxt(t){t=String(t||''); return t.indexOf(REL_THAT)===0?'… '+t:t;}
/* the prompt for the half a plan key is in */
/* The reframe's prompt is his "I know", the half of "I know that I am" that
   comes before the script, the same seam the release's six channels sit on. */
function relPrompt(at){
 var truth=at&&at.ch&&at.ch[2]==='truth';
 return {half:truth?'Reframe':'Release',truth:!!truth,
  text:truth?REL_KNOW_PRE.replace(/\s+$/,''):relStemPre(C3_STEM).replace(/\s+$/,'')};}
/* A PASS. On the release side the entries rotate over the pattern's name. On
   the reframe side it is the coherent state on its own, which is open
   question 3 answered with the document's own fallback: the engine carries
   his written install for the head of each block, and no table of embodied
   truths to rotate the passes through. The panel says so in one line. */
/* ROUND QM: the reframe's passes are his "I know that I am" over the reframe,
   on the same rung index as the release's, and no longer the opposite's bare
   name. relRefTail says why the words are the head's own. */
/* what a release pass says after "that I am": the head's own words after the
   six channel stem, cut at its first sentence. Measured 3 October over every
   release head the engine can build, 21,400 of them across both sides: every
   one opens on C3_STEM, and the longest first sentence is nine words, "not
   going to make it through what is ahead". A head that ever did not open on
   the stem is said whole, the reframe's own fallback. */
function relRelTail(head){
 var t=String(head||'');
 if(typeof C3_STEM!=='string'||t.indexOf(C3_STEM)!==0)return '';
 return t.slice(C3_STEM.length).split(/\.\s/)[0].replace(/\.$/,'').trim();}
function relShort(at,i,head){
 if(at.ch[2]==='limit'){var r=relRelTail(head);
  return r?REL_ENTRY[(i-1)%REL_ENTRY.length]+r+'.':head;}
 var t=relRefTail(at,head);
 return t?REF_ENTRY[(i-1)%REF_ENTRY.length]+t+'.':head;}
/* A PASS WALKS THE CARD, 1 December, P0. His words, over a screenshot of five
   rows at Pride all reading "that I am completely overwhelmed and cannot turn
   it off.": "the text is being repeated. This is not using my rules." Every
   pass said the head's own words, so a block was one sentence a hundred times,
   and his rules say otherwise: a card is fifty statements a side in five
   escalating bands (C3_BAND), and "repeating the same emotional word" is the
   first of the ways a card fails (C3_FAIL). So pass p is the card's line p
   positions on from the head, both halves on the same p, which keeps every
   release line paired with the truth the card prints beside it (round QM, "in
   the same order, in the same intensity descriptor"). Nothing is invented:
   addrLine cycles the printed card, so a card with five lines a side says five
   distinct lines and then comes round again, and an address with one written
   sentence (an axes card, the strict syntax) still has one. That is a gap in
   the written cards, reported, and not hidden here. The plan key and the meter
   are untouched: a pass is still a spoken pass at the same address and opens
   nothing, and the same key and pass are always the same sentence. */
function relPassAt(at,pass){
 return pass>0?{n:at.n,ch:at.ch,line:(at.line|0)+pass,key:at.key}:at;}
function relStepAt(at,pass,reviewedStep){
 if(!at||!at.n)return null;
 // Explicit candidate-only resolver seam. Live callers omit it.
 if(arguments.length>2)return typeof reviewedStep==='function'?reviewedStep(at,pass):null;
 /* A WRITTEN RELEASE SAYS ITS OWN LINES, 22 December (ui/relwrite.js). The ladder is the story's, so it
    is read before the address's card, and a rung the check held answers null from there and falls
    through to the engine's own card in this same function. */
 var w=(typeof relwStep==='function')?relwStep(at,pass):null; if(w)return w;
 if(pass>0){var h=relHead(relPassAt(at,pass));
  return {kind:'pass',text:relShort(at,pass,h.text),truth:h.truth,at:at,ai:!!h.ai,aitip:h.aitip};}
 var h0=relHead(at);
 return {kind:'head',text:h0.text,truth:h0.truth,at:at,src:h0.src,ai:!!h0.ai,aitip:h0.aitip};}
function relCur(reviewedStep){
 if(RUN.phase==='welcome'){var w=relWelcome();
  return {kind:'welcome',text:w[Math.min(RUN.line,w.length-1)]};}
 if(RUN.phase==='opening')
  return relOpenStep(RUN.line);
 if(RUN.phase==='run')return arguments.length?relStepAt(relAt(RUN.idx),RUN.pass,reviewedStep):relStepAt(relAt(RUN.idx),RUN.pass);
 if(RUN.phase==='done'&&RUN.open)
  return {kind:'cool',text:COOLING[Math.min(RUN.cool,COOLING.length-1)]};
 return null;}

/* ============================================================
   THE CLOCK DOES NOT LIE. Speech synthesis will not say in advance
   how long it needs, so a line is first estimated at 0.40 seconds a
   word, about 150 a minute, an unhurried instructional rate. Once
   the voice has actually spoken twenty words the estimate is the
   measured rate of this voice on this machine. Within a minute of
   starting, the number a person reads is a measurement.
   ============================================================ */
var REL_WORD_S=0.40, REL_GAP_S=0.60, REL_HEAD_S=0.6, REL_FRAME_S=1.2;
/* ONE BEAT BETWEEN LINES, 13 December. His words on a voiced run: "there needs
   to be about one beat between her reading the next one. It may be a little
   too quick." REL_GAP_S was 0.30 and only an estimate: nothing waited it out.
   With the voice on, the next line was asked for the moment the last one
   ended, so Audiobook and any Guided line longer than the spacing ran line
   into line, opening into first line included. It is the silence the walker
   now holds after every spoken line (relBeat), and the same number still
   prices a line on the clock, so the time on the setup stays true. */
function relBeat(ms,gap){return Math.max(gap-ms,REL_GAP_S*1000);}
/* FOUR SECONDS BETWEEN STATEMENTS. His words, 27 September: "The list timing
   is based off of the timing spacing. The default should be four seconds
   between." The walker had no spacing at all. A line lasted as long as it
   took to say, so with the voice off a pass, "I let go of fear.", held the
   screen for 2.3 seconds, and with the voice on the next line started the
   moment the last one ended. Measured off relSec at pace 1: every pass of the
   release half ran between 2.3 and 2.7 seconds.

   So a statement of the list now holds for at least the spacing, start to
   start, voice on or off, and one that takes longer to say than the spacing
   runs its own length. The head statement, twenty words on the six channels,
   is always the second case and is never cut. The frame, the welcome, the
   opening and the cooldown, is not the list and keeps its own reading time.
   Pace divides it, so pace 1 is four seconds and 2 is two, and the pace field
   keeps meaning what round IG ruled it means.

   It is stated in words at the reading rate, ten words at REL_WORD_S, which
   is four seconds, so the clock has one unit and everything that retimes the
   reading rate retimes the spacing with it. That includes tests/design.js,
   which runs the whole walker at the full dose by shrinking these constants,
   and would otherwise sit through two hundred four second lines. */
var REL_SPACE_W=15;
/* a pace may be handed in: the Quick page asks what a line will hold at the pace the next run opens at */
/* THE SPEED A PERSON READS AS 1 IS 0.8 OF THE VOICE'S OWN, 27 December, the owner: "treat that point 0.8 as our 1 ...
   slowing down the release and the reframe just a bit will allow a person to connect to the words and feel them a bit
   more. So it may add a bit more time, but that's okay." RUN.pace stays the number shown; this is what is spoken and
   counted, so the voice, the spacing and the time shown move together. 1.25 shown is the old 1. A morning was planned
   to a number of minutes and keeps its own. Never under half, where a voice stops sounding like one. */
var REL_BASE=0.8;
function relReal(pace){return Math.max(0.5,(pace||RUN.pace||1)*(RUN.morn?1:REL_BASE));}
function relSpace(pace){return REL_SPACE_W*REL_WORD_S/relReal(pace);}
function relWords(t){return String(t||'').trim().split(/\s+/).length;}
function relSec(st){
 if(!st)return 0;
 if(st.guided)return Math.max(3.5,relWords(st.text)*0.3);
 var per=RUN.spokeW>=20?RUN.spokeMs/RUN.spokeW/1000:REL_WORD_S/relReal();
 var s=relWords(st.text)*per+REL_GAP_S;
 if(st.kind==='head')s+=REL_HEAD_S;
 if(st.kind==='welcome'||st.kind==='open'||st.kind==='cool')s+=REL_FRAME_S;
 return s;}
/* how long a step holds the card: its reading time, and on the list never
   less than the spacing */
function relList(st){return !!st&&(st.kind==='head'||st.kind==='pass');}
function relSpaced(){return !relListenMode()&&!RUN.morn;}
function relStepSec(st){
 var s=relSec(st);
 // Listen follows the actual end of each spoken line; Guided preserves its four-second spacing.
 /* a morning read on screen keeps its own beat: its minutes are a promise (engine/morning.js) */
 return relList(st)&&relSpaced()?Math.max(s,relSpace()):s;
}
/* seconds of script from a point to the end, cooldown included. from is
   {phase,line,idx,pass}; with no from it is the whole run. */
function relSecFrom(from,reviewedStep){
 var reviewed=arguments.length>1;
 /* the ready screen holds for as long as the person reads it and is not on
    the clock, so a run's length starts at the opening line */
 var f=from||{phase:'opening',line:0,idx:0,pass:0}, s=0, i;
 if(f.phase==='welcome'||f.phase==='opening')
  for(i=(f.phase==='opening'?f.line:0);i<relOpenAll().length;i++)s+=relSec(relOpenStep(i));
 if(f.phase==='welcome'||f.phase==='opening'||f.phase==='run'){
  var i0=f.phase==='run'?f.idx:0, p0=f.phase==='run'?f.pass:0;
  for(i=i0;i<(RUN.plan||[]).length;i++){
   var at=relAt(i); if(!at||!at.n){if(reviewed)return null;continue;}
   for(var p=(i===i0?p0:0);p<RUN.dose;p++){
    var step=reviewed?relStepAt(at,p,reviewedStep):relStepAt(at,p);
    if(reviewed&&!step)return null;
    s+=relStepSec(step);}}}
 var c0=f.phase==='done'?f.cool:0;
 for(i=c0;i<COOLING.length;i++)s+=relSec({kind:'cool',text:COOLING[i]});
 return s;}
/* THE DIAL'S TIME, 21 December, ruled from the approved comps (release4, quick2):
   a hundred patterns read 10:00, and 12:30 since 27 December (REL_BASE). Every pattern holds the card for the spacing,
   relSpace(), seven and a half seconds at pace 1 (the list spacing of 27 September), so the
   time on the Welcome and on the run's dial is the patterns still to say times
   the spacing and nothing else: no head's extra seconds, no opening line, no
   rest, which has its own five minutes. relSecFrom stays the exact script
   walker (a reviewed Quick run is priced off it); this is what a person is
   shown. from is {phase,idx,pass}, nothing for the whole run. */
function relNomSec(from){
 /* a morning is priced line by line, because it was planned to a number of minutes */
 if(RUN.morn)return from&&from.phase==='done'?0:relSecFrom(from);
 var n=(RUN.plan||[]).length, dose=Math.max(1,RUN.dose|0), all=n*dose, f=from||{phase:'welcome'}, left=all;
 if(f.phase==='run')left=Math.max(0,(n-f.idx)*dose-f.pass);
 else if(f.phase==='idle'&&REL_REVIEWED_VIEW&&REL_REVIEWED_VIEW.at&&!REL_REVIEWED_VIEW.ended)left=Math.max(0,(n-REL_REVIEWED_VIEW.at.i)*dose-REL_REVIEWED_VIEW.at.p);
 else if(f.phase!=='welcome'&&f.phase!=='opening')left=0;
 return left*relSpace();}
function relMMSS(sec){
 var s=Math.max(0,Math.round(sec));
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}

/* ============================================================
   THE WALKER. One step is one line, and it lasts as long as the
   voice takes to say it. With the voice off it lasts as long as the
   clock above says the line takes to read. It replaced a fixed
   2.2 second interval, which read a protocol built to be heard.

   A step is a token, so a late callback from a line already left
   behind (an utterance cancelled by Pause, a timer from before End)
   can never move the run. A voice that reports the end of a line in
   less than a quarter of its estimate did not say it: the rest of
   the estimate is waited out, so a browser with no real voice runs
   at reading pace instead of racing to the cooldown.
   ============================================================ */
/* THE VOICE IS OPENAI, WITH NO BROWSER OR ELEVENLABS FALLBACK. The owner, 9 October: "the
   audio is still defaulting to the Claude default voice, and I want that
   removed so that there's no fallback to it." A line is spoken by the studio
   voice (ui/sound.js, ui/auth.js authVoice, the Worker's /v1/voice/synthesize)
   or it is not spoken and the screen says why. Nothing stands behind it.

   relVoiceWanted is the person's switch, on unless they turned it off.
   relVoiceCan is whether a line could be spoken right now: the browser has to
   be able to play audio. There is no sign in test, the owner's ruling of 9
   October ("I don't want it to have to sign in or anything special"): the
   server holds a signed out person to a device code and a daily ceiling.
   relVoiceOn is both, and it is what the walker and the onboarding promise
   ask, so neither says "out loud" when nothing will be. studioLost is this
   run giving up on the voice after a failure, so one dead server costs one
   line and not one per line. A new run asks again. */
function relAudioPrefs(){return (typeof CURP!=='undefined'&&CURP&&CURP.ui)||{};}
function relVoiceWanted(){if(RUN.morn)return !mornRead(); var p=relAudioPrefs();return p.voice!==false&&(relListenMode()||!p.tone||p.audioV2===true);}
function relAudioVolume(key){var v=relAudioPrefs()[key];return typeof v==='number'&&Number.isFinite(v)?Math.max(0,Math.min(1,v)):1;}
/* HARMONIC ONLY, 13 December. His words: "Get rid of linear, keep harmonic."
   The Frequency model select is gone and this no longer reads ui.harmonic,
   which defaulted false, so every record that never opened the select was
   hearing Linear. The stored field still loads and is not read. Linear stays
   a mode of releaseRegister (engine/data/practice.js) for the engine's own
   tests; nothing a person can press reaches it. */
function relRegisterMode(){return 'harmonic';}
/* One save. An explicit new choice migrates legacy runtime records too. */
function relAudioSet(k,v,enable){
 if(typeof CURP==='undefined'||!CURP)return false;
 if(!CURP.ui)CURP.ui={};
 if(CURP.ui.audioV2!==true){
  if(!relListenMode()&&CURP.ui.tone)CURP.ui.voice=false;
  CURP.ui.audioV2=true;
 }
 return uiSet(k,v,null,enable);
}
function relListenMode(){
 if(RUN.id&&RUN.screen===RUN.id)return false;
 if(RUN.morn)return !mornRead();
 return !!(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.releaseMode==='listen');}
function relVoiceName(){
 var name=(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.voiceName)||'marin';
 return ['marin','cedar','coral','sage'].indexOf(name)>=0?name:'marin';}
function relVoiceCan(){
 return typeof studioCan==='function'&&studioCan();}
function relVoiceOn(){ return !(RUN.id&&RUN.screen===RUN.id)&&relVoiceWanted()&&relVoiceCan(); }
/* what each failure means for the run, in words. The server's own sentence
   for a 503 names a setting on the server, so it is not shown; a 401 is a
   sign in the server has ended, which ui/auth.js authCheck says on its own.
   Every one of them ends the same way, on the screen and never in another
   voice. */
function relStudioLostSay(st,code){
 if(voiceMonth(st,code))return 'That\u2019s our talking time for this month, so the rest of the run reads on the screen.';
 if(st===503)return 'The voice is not switched on at the server yet, so the run reads on the screen.';
 if(st===429)return 'Today\'s voice lines are used up, so the rest of the run reads on the screen.';
 if(st===401)return 'You were signed out, so the rest of the run reads on the screen.';
 return 'The voice did not answer, so the rest of the run reads on the screen.';}
/* SAY ONE STEP. The list is the server's 'list' style and everything around
   it is 'frame', the same split both apps already make by saying the frame
   slower. False means nothing is said and the walker waits out the reading
   clock; a failure after the line started is told to onfail once, which the
   walker also answers with the reading clock. */
function relSay(st,onend,onfail){
 if(!relVoiceOn()||RUN.studioLost)return false;
 var style=(st.kind==='head'||st.kind==='pass')?'list':'frame', tok=RUN.tok;
 return (RUN.morn?mornVoice:speakStudio)(st.text,relReal(),style,onend,function(why,code){
  if(tok!==RUN.tok)return;
  RUN.studioLost=true; if(typeof relQuietOff==='function')relQuietOff(); if(RUN.morn){RUN.morn.why=why; RUN.morn.code=code;}
  /* said and not redrawn: the switch still says what the person chose, and a
     redraw mid line would move the list under their eyes */
  status(relStudioLostSay(why,code),'fail');
  if(onfail)onfail(why,code);});}
function relBuzzOn(){
 return !!(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.buzz)&&typeof buzzCan==='function'&&buzzCan();}
function relHush(){
 clearTimeout(RUN.timer); RUN.tok++;
 if(typeof speakStop==='function'&&!(typeof REL_QUIET_KEEP!=='undefined'&&REL_QUIET_KEEP))speakStop();}
/* Audiobook must never silently count lines that were not narrated. Pausing
   holds the current Release step; Play retries it from its beginning. */
function relListenPause(reason){
 /* a morning says its own reason and offers the screen (mornFoot). Once the run is saved a closing line not heard costs nothing, so nothing pauses */
 if(RUN.morn){if(RUN.phase==='done'){relHush();return;} RUN.morn.lost=true; reason=mornLost();}
 RUN.paused=true; RUN.pauseAt=Date.now();
 relHush();
 if(typeof status==='function')status(reason,'fail');
 relRender();
}
/* THE MARKS, at a boundary and never on a beat. They ride the seat tone's
   switch: it is the one switch for sound that is not words, and a run with it
   off opens no audio channel at all. The vibration doubles the same mark at
   the same length. */
function relMark(kind,side,truth){
 var snd=relToneOn()&&typeof tone==='function';
 if(kind==='turn'){ if(snd)earTurn(side,truth); if(relBuzzOn())buzz([12]); }
 else if(kind==='cross'){ if(snd)earCross(); if(relBuzzOn())buzz([30,60,30]); }
 /* the finished run's sound is sfxRunEnd's (ui/sound.js); this is its body half */
 else if(kind==='close'){ if(relBuzzOn())buzz([90]); }
 else if(kind==='halt'){ if(snd)earHalt(); if(relBuzzOn())buzz([20,40,20]); }}
function relBoundary(){
 if(RUN.phase!=='run'||RUN.pass!==0)return;
 var at=relAt(RUN.idx), pr=RUN.idx>0?relAt(RUN.idx-1):null; if(!at)return;
 var truth=at.ch[2]==='truth';
 if(pr&&pr.n===at.n&&pr.ch[2]==='limit'&&truth)relMark('cross');
 else relMark('turn',at.ch[0],truth);}
function relStep(){
 if(relQuickBlocked(true))return;
 clearTimeout(RUN.timer);
 var tok=++RUN.tok;
 if(!RUN.open||RUN.paused)return;
 var st=relCur();
 if(!st){ if(RUN.phase==='run')relCoolDown(); return; }
 /* THE READY SCREEN HOLDS. No timer and no voice: it waits for Begin
    (relStart). Kept against a reload like any other place the run stands. */
 if(RUN.phase==='welcome'){ relJournal(); relRender(); return; }
 if(relListenMode()&&(!relVoiceOn()||RUN.studioLost)){
  relListenPause('Audiobook paused. Turn Voice on and press Play to hear this line.');
  return;
 }
 relLvLine(st);
 relBoundary();
 /* where the walker stands, kept against a reload (relJournal) */
 relJournal();
 relRender();
 /* raw is how long the line takes to say, and is what the quarter test below
    judges a voice by. est is how long the card holds it, which on the list is
    never less than the spacing. gap is the spacing alone, waited out after a
    voice that finished early, so a spoken run keeps the same four seconds a
    read one does. Judging the voice against est would have called every short
    pass unspoken and thrown its measurement away. */
 var raw=relSec(st)*1000, est=relStepSec(st)*1000,
      gap=relList(st)&&relSpaced()?relSpace()*1000:0, moved=false;
 function next(){
  if(moved||tok!==RUN.tok)return; moved=true; clearTimeout(RUN.timer);
  if(!RUN.paused)relAdvance();}
 /* THE WELCOME IS NEVER SYNTHESISED. It is his recorded voice or it is
    silence, whatever the voice switch says; see THE SCRIPT above. */
 if(st.kind!=='welcome'&&relVoiceOn()&&relSay(st,function(ms,played){
    if(tok!==RUN.tok)return;
    // Network latency cannot count as heard narration in Audiobook.
    var measured=relListenMode()?played:ms;
    if(!Number.isFinite(measured)||measured<raw*0.25){
     // A near-instant audio completion is not enough to credit an Audiobook line.
     // Guided retains its readable timing; Listen holds the exact current step.
     if(relListenMode()){
      relListenPause('Audiobook paused because the line ended too soon. Press Play to retry it.');
      return;
     }
     clearTimeout(RUN.timer); RUN.timer=setTimeout(next,Math.max(0,est-ms)); return; }
    RUN.spokeMs+=measured; RUN.spokeW+=relWords(st.text);
    clearTimeout(RUN.timer); RUN.timer=setTimeout(next,relBeat(ms,gap));},
   function(){
    if(tok!==RUN.tok)return;
    clearTimeout(RUN.timer);
    /* Guided keeps its readable timing. Audiobook pauses so missed audio
       cannot silently progress or complete a Release. */
    if(relListenMode()){
     relListenPause('Audiobook paused because the voice stopped. Press Play to retry this line, or choose Guided to read it.');
     return;
    }
    RUN.timer=setTimeout(next,est);})){
  /* A missing audio-completion callback must never advance an Audiobook.
     Guided may fall back to a readable timer; Audiobook holds the same line. */
  RUN.timer=setTimeout(relListenMode()?function(){
   if(tok!==RUN.tok||moved||RUN.paused)return;
   relListenPause('Audiobook paused because narration did not finish. Press Play to retry this line.');
  }:function(){
   if(tok!==RUN.tok||moved||RUN.paused)return;
   speakStop();RUN.studioLost=true;status(relStudioLostSay(0),'fail');next();
  },est+9000);
  // Pre-render one line ahead to minimize network gaps between spoken statements.
  if(relListenMode()&&typeof studioWarm==='function'){
   var soon=relSoon();
   if(soon)studioWarm(soon.text,(soon.kind==='head'||soon.kind==='pass')?'list':'frame');
  }}
 else if(relListenMode()&&st.kind!=='welcome')
  relListenPause('Audiobook could not start this line. Press Play to retry it.');
 else RUN.timer=setTimeout(next,est);}
/* Prefetch only the next line without advancing the record or its meter. */
function relSoon(reviewedStep){
 var reviewed=arguments.length>0;
 if(RUN.phase==='opening'){
  if(RUN.line+1<relOpenAll().length)return relOpenStep(RUN.line+1);
  return reviewed?relStepAt(relAt(0),0,reviewedStep):relStepAt(relAt(0),0);
 }
 if(RUN.phase==='run'){
  if(RUN.pass+1<RUN.dose)return reviewed?relStepAt(relAt(RUN.idx),RUN.pass+1,reviewedStep):relStepAt(relAt(RUN.idx),RUN.pass+1);
  return reviewed?relStepAt(relAt(RUN.idx+1),0,reviewedStep):relStepAt(relAt(RUN.idx+1),0);
 }
 return null;}
/* Shared native list cursor: advancing a spoken pass does not add a meter key. */
function relListNext(idx,pass,dose){
 pass++;if(pass>=dose){pass=0;idx++;}
 return {idx:idx,pass:pass};}
function relAdvance(leaving){
 if(relQuickBlocked(true))return;
 if(RUN.phase==='opening'){
  /* a guided line eases out before the next one eases in (animation: an exit is a beat, not a cut) */
  if(leaving!==true&&relGuidedNow()){
   var gx=document.querySelector('.rel-card[data-ph="opening"] .rel-speak');
   if(gx&&!gx.classList.contains('rel-gx')){
    var gt=RUN.tok; gx.classList.add('rel-gx'); clearTimeout(RUN.timer);
    RUN.timer=setTimeout(function(){if(gt!==RUN.tok||RUN.paused||!RUN.open)return; relAdvance(true);},REL_GX_MS);
    return;}}
  RUN.line++;
  /* the guided lines are over: the clock starts here, not before */
  if(RUN.line===relGuidedN()){RUN.t0=Date.now();RUN.pauseAt=0;RUN.pausedMs=0;}
  if(RUN.line>=relOpenAll().length){RUN.phase='run';RUN.line=0;RUN.idx=0;RUN.pass=0;RUN.fromOpen=true;}
  return relStep();}
 if(RUN.phase==='run'){
  var next=relListNext(RUN.idx,RUN.pass,RUN.dose);
  RUN.idx=next.idx;RUN.pass=next.pass;
  if(RUN.idx>=(RUN.plan||[]).length){relCoolDown();return;}
  return relStep();}
 if(RUN.phase==='done'){
  RUN.cool++;
  if(RUN.cool>=COOLING.length){RUN.cool=COOLING.length;relRender();return;}
  return relStep();}}
/* relWrite, one address's share of the write, lives in engine/compute.js
   beside releaseWork, so a worked example's history (engine/exdepth.js) runs
   the same arithmetic the card does and there is still one copy of it. */
/* put a saved map back in place. The object is kept and its keys are
   restored, because S.charge is read by reference elsewhere and a new object
   would leave those readers holding the projection's numbers. */
function relPut(o,from){
 Object.keys(o).forEach(function(k){if(!(k in from))delete o[k];});
 Object.assign(o,from);}
/* ============================================================
   THE SHADOW, COUNTED DOWN WHILE THE RUN IS SPOKEN. His words, 27
   September: "CQ should raise, DQ should lower, SQ should lower.
   You should see SQ lowering in real time since those are the
   patterns releasing."

   The engine already did all three. What it did not do was show it:
   the write lands once, in relCoolDown, so for the whole of a forty
   minute run DQ sat still and the only number on the card that moved
   was the clock. Measured on the shipped build with the Release
   button's own pick of eight: Diane 19.64 to 14.25, James 26.68 to
   20.16, Gordon 53.85 to 40.56, Sofia 3.15 to 2.49. Whole points, so
   DQ is the figure. CQ moved 0.09 to 0.22 on the same runs, which
   rounds away at the one decimal every surface prints it at, so it is
   not on this row and relCoolDown still reports it through expression.

   So the row is a projection of the commit and says nothing the
   commit will not do. The write is run once, address by address in
   queue order, on the live field, with compute() read after each
   address, and the field is put back before anything draws. The row
   then walks from one address's result to the next as that address's
   lines are spoken. The step inside an address is drawn, never
   computed: the engine has one write per address and no half way
   state, and the line count is how far through it the person is.

   A worked example gets no row. relCoolDown refuses it, so a count
   down there would be a number that never lands.
   ============================================================ */
function relProject(){
 var q=RUN.queue||[], P={queue:RUN.queue,plan:RUN.plan,dq:null};
 RUN.proj=P;
 if(typeof S==='undefined'||S.who!==0||!q.length)return P;
 var c0=Object.assign({},S.charge), r0=Object.assign({},S.replace), a0=Object.assign({},S.addr);
 try{
  var r=compute(), w0=q.map(function(n){return n.sq*10;});
  /* CQ counts answered laws only, so with none answered it is not read yet and
     no release can lift it; the row says so rather than printing a nought */
  P.cqUnread=!r.answered;
  var dq=[r.DQ], sq=[q.map(function(n){return n.sq;})];
  q.forEach(function(n,k){
   relWrite(q,n,w0[k]); r=compute();
   dq.push(r.DQ); sq.push(q.map(function(x){return x.sq;}));});
  P.dq=dq; P.sq=sq;}
 catch(e){P.dq=null;}
 finally{relPut(S.charge,c0); relPut(S.replace,r0); relPut(S.addr,a0); P.cq=relProjectCq(); compute();}
 if(!P.dq)return P;
 /* which queue address each plan line speaks for, and how many lines each has.
    The first place an address sits in the queue is the one the write uses. */
 P.at={}; q.forEach(function(n,k){if(P.at[n.i]==null)P.at[n.i]=k;});
 P.of=(RUN.plan||[]).map(function(key){return P.at[+String(key).split(':')[0]];});
 P.lines=q.map(function(){return 0;});
 P.of.forEach(function(k){if(k!=null)P.lines[k]++;});
 return P;}
/* ============================================================
   CQ, COUNTED UP WHILE THE RUN IS SPOKEN, round QQ. His words: "I want to
   see my CQ improvement." The run showed DQ coming down and nothing of CQ,
   because the comment above measured CQ's move at 0.09 to 0.22 a run and the
   surfaces print it at one decimal. At two decimals, the row's own precision,
   it is seen.

   It is the commit's own arithmetic run ahead, the same way the DQ row is:
   releaseWork, engine/compute.js, is what relCoolDown calls with the keys of
   new ground meterRun reports, and new ground is a plan key the record has
   not opened (meterRun's own rule, read the same way here). So each plan
   entry's key is handed to releaseWork in plan order on the live record, CQ
   read after each, and the record's work is put back before anything draws.
   An entry reached is written whole at the end (relReach), so cq[i+1] is
   exactly what the record reads once entry i has a line said, and the step
   inside an entry is drawn between the two. A rerun opens nothing new and
   so lifts nothing, and the row says so by not moving. */
function relProjectCq(){
 if(typeof releaseWork!=='function'||typeof cqSum!=='function'||typeof CURP==='undefined'||!CURP)return null;
 if(typeof LAW_REC!=='undefined'&&LAW_REC!==CURP)return null;
 var saved=JSON.stringify(CURP.work||{}), had=('work' in CURP), out=null;
 try{
  var open={}; ((CURP.meter&&CURP.meter.unique)||[]).forEach(function(k){open[k]=1;});
  out=[cqSum()];
  (RUN.plan||[]).forEach(function(k){
   var fresh=(!RUN.rerun&&!open[k])?[k]:[]; open[k]=1;
   if(fresh.length)releaseWork(CURP,fresh);
   out.push(cqSum());});}
 catch(e){out=null;}
 finally{if(had)CURP.work=JSON.parse(saved); else delete CURP.work;}
 return out;}
/* where the count stands on the line being said. A line counts once it has
   been said, so the first pass of a run reads the field as it stood. An
   address the plan was cut before reaching has no lines, so its share lands
   with the cooldown and not before. */
function relLive(){
 var P=RUN.proj;
 /* keyed to the run it was built for, so a run built by hand, or picked again,
    is projected again rather than read off the last one */
 if(!P||P.queue!==RUN.queue||P.plan!==RUN.plan)P=relProject();
 if(!P.dq)return null;
 var said=P.lines.map(function(){return 0;});
 if(RUN.phase==='run')P.of.forEach(function(k,i){
  if(k==null)return;
  said[k]+=i<RUN.idx?RUN.dose:(i===RUN.idx?RUN.pass:0);});
 var f=said.map(function(x,k){return P.lines[k]?Math.min(1,x/(P.lines[k]*RUN.dose)):0;});
 var dq=P.dq[0];
 f.forEach(function(x,k){dq+=x*(P.dq[k+1]-P.dq[k]);});
 /* CQ at the entry the walker is on, between the two it moves from and to */
 var cq=null, cq0=null;
 if(P.cq&&P.cq.length){cq0=P.cq[0];
  if(RUN.phase!=='run')cq=cq0;
  else {var j=Math.min(RUN.idx,P.cq.length-2);
   cq=j<0?cq0:P.cq[j]+Math.min(1,RUN.pass/Math.max(1,RUN.dose))*(P.cq[j+1]-P.cq[j]);}}
 return {dq:dq,dq0:P.dq[0],cq:P.cqUnread?null:cq,cq0:cq0,cqUnread:!!P.cqUnread,
  sqAt:function(n){var k=n?P.at[n.i]:null; if(k==null)return null;
   return P.sq[k][k]+f[k]*(P.sq[k+1][k]-P.sq[k][k]);}};}
/* THE ROW. A label is one word (V17), and DQ is the word the Field prints beside
   the same figure. It carries NO TITLE, and the first cut did: tip.js turns
   every title into the product's tooltip, this row sits directly over Pause
   and End, and the tooltip it raised on the way down covered Pause so the
   press did not land. The functional gate timed out on exactly that click.
   On a run the person is reaching for Pause, so nothing opens on this row. Two
   decimals, because at one the lightest profile measured, Sofia, moves a tenth
   every few minutes, and a count down that holds still reads as a count down
   that stopped. Not aria-live: it changes on every line, and a reader that
   announced it would talk over the voice. */
/* NO PERCENT ON A HEADLINE READING, round PQ, his words: "No, it doesn't
   need to be a percent. Just a number." DQ is exactly the headline reading
   the ruling names (the Field's rings, the glass bar, the Summary tile and
   the Compass centre all read it bare), and this row is where a person
   watches it move live while a run is open, so it is the one place the
   figure is seen counting in real time. It carried the sign anyway, which
   this file never swept because round PQ landed in a different session and
   release.js was not touched this round either (see the owner's own words,
   round PS in TASKS.md: "the release protocol has not been updated at all").
   Two decimals stay, for the reason above them; only the sign goes. */
function relShade(dq,dq0){
 if(dq==null||dq0==null)return '';
 return '<div class="rel-clock">'
  +'<div class="rel-fig"><span class="tipu"'+unpAttr('dq',null,'DQ')+'>DQ</span><b>'+dq.toFixed(2)+'</b></div>'
  /* Down carries its meaning here as it did on the run's row, now that this
     is the only place it prints (THE FIGURES ARE HELD FOR THE END) */
  +'<div class="rel-fig"><span class="tipu"'+unpAttr('down','rel','Down')+'>Down</span><b>'+Math.max(0,dq0-dq).toFixed(2)+'</b></div></div>';}
/* ============================================================
   THE TWO COUNTS. His words, 27 September: "You should have a
   countdown of how much is counting. Every time you release one, it
   should tick down. It should start with the starting number. The
   install should tick up, show you which positive charges you're
   adding."

   The card had "Pass 3 of 50 · pattern 1 of 4" in twelve point dim
   type, and it was not either of these: it counted up, it counted
   one block and started again at every block, and it said nothing
   of the install. So these are new and they are the run's own
   figures, read off where the walker is, never kept by hand beside
   it. A line counts once it has been said, so the first line of a
   run shows the whole dose still to release, which is his "start
   with the starting number", and the release count reaches nought
   on the cooldown.

   The unit is "patterns" for the release half because it is the word
   the setup already gives the dose ("Patterns", ruled at round IG)
   and the word he uses for what was released. The install half is
   "truths", the book's own noun for it at 2401: "50 embodied truth on
   the left". Toward is what CHILD calls the coherent opposite and
   what the finished card already prints beside every address.
   ============================================================ */
/* all: count the whole plan as said, which is what a run that reaches its end
   will have said. The setup reads it to price the closing before Begin.
   ref is the addresses whose reframe half has had a line said, each with the
   opposite it moves toward, for the closing's "which ones you reframed". */
/* ROUND QM: and each side apart, his "visual representations for left and
   right, how many have been released and how many have been recharged".
   side.L.rel is left release lines said, side.L.ref left reframe lines said,
   relOf and refOf what the plan holds, read off the same walk as the rest. */
function relCounts(all){
 var c={left:0,of:0,put:0,putOf:0,said:0,toward:[],ref:[],
  side:{L:{rel:0,ref:0,relOf:0,refOf:0},R:{rel:0,ref:0,relOf:0,refOf:0}}}, seen={};
 (RUN.plan||[]).forEach(function(k,i){
  var chk=String(k).split(':')[1]||'', truth=/truth$/.test(chk), sd=c.side[chk.charAt(0)==='R'?'R':'L'];
  var said=all?RUN.dose:RUN.phase==='run'?(i<RUN.idx?RUN.dose:(i===RUN.idx?RUN.pass:0)):0;
  if(truth){sd.ref+=said; sd.refOf+=RUN.dose;} else {sd.rel+=said; sd.relOf+=RUN.dose;}
  if(truth){c.putOf+=RUN.dose; c.put+=said;
   var n=BY[+String(k).split(':')[0]], o=relOpp(n);
   if(!all&&RUN.phase==='run'&&i<=RUN.idx&&o&&c.toward.indexOf(o)<0)c.toward.push(o);
   if(said>0&&n&&o&&!seen[n.i]){seen[n.i]=1; c.ref.push({nm:n.k,opp:o});}}
  else {c.of+=RUN.dose; c.said+=said;}});
 c.left=c.of-c.said;
 return c;}
/* the planned run's closing, so the clock prices the closing it will say */
function relClosePlan(){COOLING=relClosing(relCounts(true),false);}
/* THE DIAL UNDER THE LIST, the approved pop-up's: the time run on the left,
   Pause in a ring of ticks at the centre, the time left on the right. The
   ring's arc is the share of the script that is behind. relSecond moves the
   two times and the arc by id once a second. */
var REL_PD_C=2*Math.PI*41;
function relRunDialP(){
 var total=relNomSec(null), left=relNomSec({phase:RUN.phase,idx:RUN.idx,pass:RUN.pass});
 return {p:total?Math.max(0,Math.min(1,1-left/total)):0,left:left};}
function relRunDial(){
 var d=relRunDialP();
 return '<div class="rel-dr">'
  +'<div class="rel-dq"><b id="relel">'+relMMSS(relElapsed())+'</b><span>elapsed</span></div>'
  +'<div class="rel-pd"><svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="currentColor" stroke-opacity=".28" stroke-width="1">'+relTicks(46,49.5,50)+'</g>'
  +'<circle cx="50" cy="50" r="41" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="3"/>'
  +'<circle id="relpdarc" cx="50" cy="50" r="41" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" transform="rotate(-90 50 50)" stroke-dasharray="'
  +REL_PD_C.toFixed(1)+'" stroke-dashoffset="'+(REL_PD_C*(1-d.p)).toFixed(1)+'"/></svg>'
  +'<button type="button" class="rel-pb" id="relpause" aria-label="'+(RUN.paused?'Play':'Pause')+'" title="'+(RUN.paused?'Play':'Pause')+'">'
  +relIc(RUN.paused?'play':'pause')+'</button></div>'
  +'<div class="rel-dq"><b id="relleft">'+relMMSS(d.left)+'</b><span>left</span></div></div>';}
function relRunDialSync(){
 var a=document.getElementById('relpdarc'); if(!a)return;
 var d=relRunDialP(), l=document.getElementById('relleft');
 a.setAttribute('stroke-dashoffset',(REL_PD_C*(1-d.p)).toFixed(1));
 if(l)l.textContent=relMMSS(d.left);}
/* ============================================================
   THE RUNNING CLOCK AND THE TWO MINUTES. "You should see a running
   log of how long it's running", and after the list, "wait for two
   minutes, and there should be a two minute countdown."

   Elapsed is wall time from Run release, less any time spent
   paused, frozen when the list ends. Left, beside it, is the script
   still to come, which the card already had. They are two clocks and
   say two things.

   One ticker, once a second, and it writes two text nodes and the
   settle dial by id and nothing else. The card is rewritten on every
   line, and a ticker that rewrote it every second would take focus
   off Pause under a keyboard and off a Heavy mark mid press. It
   redraws the card once, when the two minutes run out, because that
   is where the summary appears.
   ============================================================ */
function relElapsed(){
 if(!RUN.t0||relGuidedNow())return 0;
 var end=RUN.tEnd||(RUN.paused&&RUN.pauseAt?RUN.pauseAt:Date.now());
 return Math.max(0,(end-RUN.t0-(RUN.pausedMs||0))/1000);}
function relSettleLeft(){
 return RUN.settleAt?Math.max(0,REL_SETTLE_S-(Date.now()-RUN.settleAt)/1000):REL_SETTLE_S;}
function relTicker(on){
 clearInterval(RUN.tick); RUN.tick=on?setInterval(relSecond,1000):null;}
function relSecond(){
 if(!RUN.open){relTicker(false);return;}
 var e=document.getElementById('relel'); if(e)e.textContent=relMMSS(relElapsed());
 relRunDialSync();
 if(RUN.phase!=='done'||!RUN.settleAt||RUN.settled)return;
 var left=relRestSync('');
 relTopSync();
 if(left<=0){RUN.settled=true; relTicker(false); relOutcome({cooldown:'full'},true);
  /* THE END OF THE REST IS HEARD, ONCE. Five minutes with the eyes closed
     needs a way to know they are over that is not looking at the screen. The
     room argument lets it through the release's own hold, as the write's own
     sound does; sfx's gap keeps it to one. The soft swell the ritual timer
     ends on and not the done knock, 25 December: a strike on somebody lying
     still with their eyes shut is a startle. */
  if(typeof sfx==='function')sfx('time',true);
  relRender();
  /* and the question is asked aloud, when the person said yes to the
     microphone for this run (relAskSpeak) */
  relAskSpeak();}}
/* ============================================================
   WHAT THIS RUN REACHED, AND ONLY THAT. His words: "the person
   should get a badge or reward ... tied to the number of releases
   and the number of patterns or structures they're releasing. We
   should have badges for all the saboteurs, complexes, and
   hypercomplexes."

   This is the literal, bounded half of it and deliberately no more.
   What it means to have cleared a saboteur is an open question of
   his (every address of it below the release line, or its
   replacement installed there), and a badge that says cleared
   before he answers is a claim the engine cannot back. So nothing
   here is permanent, nothing is saved, nothing is a currency, and
   the word cleared is not used. It says which saboteurs, complexes
   and hyper complexes were running through the addresses this run
   worked, and how many of each one's addresses it worked.

   Read off compute() taken before the write, because that is the
   field the run was aimed at; after the write some of them stop
   running, and a list read then would leave out the ones the run did
   the most to. An overshot entry is left out: it is the installed
   opposite driven past where it helps, and a release does not work
   on it. The super complex is left out because he named three
   tiers and not four. Kept as names and numbers, never as the live
   objects, which the next compute() rewrites.

   REACH, NOT HIT, 13 November. Each row's count was a field called hit, and
   it was the number of the pattern's addresses the run's queue passed
   through: a pattern became a "hit" because the run happened to reach it.
   The owner's 21 October clarification rules that "Executing a release does
   not prove that the candidate was a hit", so the field is called what it
   measures, reach, and a hit is only ever the person's own press, written
   and counted by engine/relhit.js (relHitPress below). fam is kept on each
   row so the press can name the pattern by the same id the log uses.
   ============================================================ */
function relHits(r,queue){
 var ids={}, H={sab:[],cx:[],hy:[]};
 (queue||RUN.queue||[]).forEach(function(n){ids[n.i]=1;});
 [['sab','sabs'],['cx','cxs'],['hy','hys']].forEach(function(t){
  var seen={};
  ((r&&r[t[1]])||[]).forEach(function(o){
   if(!o||o.over||seen[o.nm])return;
   var lv=leaves(o), reach=lv.filter(function(n){return ids[n.i];}).length;
   if(!reach)return; seen[o.nm]=1;
   H[t[0]].push({fam:t[0],nm:o.nm,reach:reach,of:lv.length,b:patSeat(o)});});
  /* the ones this run reached furthest into first, and on a tie the larger
     share of its own addresses */
  H[t[0]].sort(function(a,b){return b.reach-a.reach||b.reach/b.of-a.reach/a.of;});});
 return H;}
/* THE THREE PRESSES, and only on a run whose execution is on the record.
   relHitSession answers null for a release the store refused, because the
   execute line went with the restored record, and then no control is drawn:
   a press there would be refused, and a control that cannot land is a claim.
   The state is read off the log every draw, so a reload, a rerender or a
   card reopened shows what the record holds and never what the card last
   thought. */
var RELHIT_SAY={hold:'Hold', hit:'Hit', reject:'Not a hit'};
function relHitLive(){
 /* RUN.hitOff: a Quick Release writes its run line and draws no Hit or Hold */
 if(RUN.hitOff||!RUN.saved||!RUN.id||!CURP||typeof relHitSession!=='function')return null;
 return relHitSession(CURP,RUN.id);}
function relHitSeg(id,nm,state){
 return '<span class="seg" role="group" aria-label="'+esc(nm)+', did it land">'
  +['hit','hold','reject'].map(function(c){
   return '<button type="button" data-relhit="'+esc(id)+'" data-relcmd="'+c+'" aria-pressed="'
    +(RELHIT_CMDS[c]===state)+'">'+RELHIT_SAY[c]+'</button>';}).join('')+'</span>';}
/* the record's count, the one relHitCount reads off the log, never this card's */
function relHitSay(){
 var c=(CURP&&typeof relHitCount==='function')?relHitCount(CURP):{hits:0,patterns:0};
 if(!c.hits)return 'No hits marked on your record yet.';
 return c.hits+(c.hits===1?' hit':' hits')+' marked on your record, on '
  +c.patterns+(c.patterns===1?' pattern.':' patterns.');}
function relHitRows(H){
 if(!H)return '';
 var NM={sab:'Saboteurs',cx:'Complexes',hy:'Hyper complexes'};
 var ks=['sab','cx','hy'].filter(function(k){return H[k].length;});
 if(!ks.length)return '<div class="pm-eye">In this run</div>'
  +'<div class="rel-sub">No saboteur, complex or hyper complex was running through these addresses.</div>';
 var ses=relHitLive(), st={};
 if(ses)ses.items.forEach(function(x){st[x.id]=x.state;});
 /* the four sentences on how to mark a hit were a caption under In this
    run; they are that label's tip now (rel:hit), and the count stays */
 return '<div class="pm-eye">'+(ses?unp('hit','In this run','rel'):'In this run')+'</div>'
  +(ses?'<div class="rel-sub" id="relhitn" aria-live="polite">'+relHitSay()+'</div>'+relHvHtml():'')
  +ks.map(function(k){
  return '<div class="rel-ct" style="text-align:left;margin-top:12px">'+NM[k]+'</div>'
   /* no scroll of its own: three lists each scrolling inside a card that
      scrolls is three places for a thumb to catch */
   /* REVERTED, 19 November: the no-fractions pass (aea8a294, 18 November,
      NO-FRACTIONS-AUDIT.md finding S01) converted this count to a percent
      through the portion kind. Round PQ already ruled this exact screen
      percent-free, named by name in ui/release.js's own header comment and
      held by tests/release-percent.js's whole-card scan: "no reading on the
      whole finished card is printed as a percent." That gate caught this
      row the first time it ran against the merged tree. A screen-specific
      ruling beats the general one on the screen it already named, so the
      count form returns here; the ring beside it still fills to the same
      share (x.reach/Math.max(1,x.of)*100, unchanged) and is not a reading in
      text, so round PQ's own exceptions for the address ring do not apply
      to it either way. */
   +'<div class="rel-log" style="margin:6px 0;max-height:none;overflow:visible">'+H[k].map(function(x){
    var id=(typeof relHitPat==='function')?relHitPat(k,x.nm):null, on=!!(ses&&id&&st[id]);
    var reached=x.reach+' of '+x.of+(x.of===1?' address':' addresses');
    return '<div class="rel-row'+(on?' rel-rh':'')+(on&&st[id]==='rejected'?' rel-rh-off':'')
     +(on&&REL_HV.on&&REL_HV.pat===id?' rel-hv-on':'')+'"'
     +(on?' data-relrow="'+esc(id)+'"':'')+'>'
     +crBadge(x.b,x.reach/Math.max(1,x.of)*100,{size:'sm',raw:String(x.reach),
       color:x.b?seatCol(x.b):'var(--accent)',glyph:'<path d="'+CHAINGLYPH[k]+'"/>',
       title:x.nm+', '+reached+' in this run'})
     +'<span>'+esc(x.nm)+'</span><em>'+reached+'</em>'
     +(on?relHitSeg(id,x.nm,st[id]):'')+'</div>';}).join('')
   +'</div>';}).join('');}
/* HOW MUCH OF THE PLAN WAS TRULY SAID, as a count of plan entries from the
   front. An entry counts once one of its passes has been said, which is the
   same rule relCounts reads, and never while a pass is still being spoken. A
   run that reached its end has said all of them, and a card still on the
   opening has said none. This was not asked at all: End jumped to the
   cooldown, which committed RUN.plan whole and wrote the field at every
   address in the queue, so a person who pressed End on the first address of
   forty was charged for forty and shown forty addresses released. 2 October,
   the owner: "make sure there's an end or stop", and the rule that comes with
   it is that End charges what was released and nothing else. */
function relReachedCount(n,idx,pass){return Math.min(n,idx+(pass>0?1:0));}
function relReach(){
 var n=(RUN.plan||[]).length;
 if(RUN.phase==='done')return RUN.reach==null?n:RUN.reach;
 if(RUN.phase!=='run')return 0;
 return relReachedCount(n,RUN.idx,RUN.pass);}
/* Capture the native reached prefix before cooldown changes the phase or
   truncates the plan. This is the exact local settlement input, not a
   reservation, billing receipt or record write. No script or profile data
   is copied. A future shared usage authority must authorize this run
   separately and reconcile the result of the existing durable save. */
function relSettlementPrefix(runId,plan,reach){
 return Object.freeze({runId:runId,planN:plan.length,reach:reach,
  keys:Object.freeze(plan.slice(0,reach))});
}
function relSettlementSlice(){
 var plan=RUN.plan||[], reach=RUN.halted?relReach():plan.length;
 return relSettlementPrefix(RUN.id,plan,reach);
}
/* Reviewed observations are synthetic timing evidence, never authority to
   charge or mutate records. Use the same reached-key prefix as ordinary
   Release, but reject inconsistent, revoked and nonterminal observations. */
function relReviewedSettlement(runId,plan,dose,observation){
 if(typeof runId!=='string'||!runId||!Array.isArray(plan)||!plan.length||
    plan.some(function(k){return typeof k!=='string'||!k;})||
    new Set(plan).size!==plan.length||!relDoseOk(dose,plan.length)||
    !observation||['complete','stopped'].indexOf(observation.phase)<0||
    observation.planN!==plan.length||!Number.isSafeInteger(observation.acknowledged)||
    observation.acknowledged<0||observation.acknowledged>plan.length*dose)return null;
 var ack=observation.acknowledged,
  reach=relReachedCount(plan.length,Math.floor(ack/dose),ack%dose);
 if(observation.reach!==reach||
    (observation.phase==='complete'&&ack!==plan.length*dose))return null;
 return relSettlementPrefix(runId,plan,reach);
}
/* WHAT END DID, IN PLAIN WORDS, on the card the run lands on. Said only when the
   run was cut short, and read off the figures the write used, never typed:
   reach and planN from relCoolDown, and added from the meter's own answer. A
   rerun is never charged, so it says so and does not print a charge that did
   not happen. */
/* REVERTED, 19 November: the no-fractions pass (aea8a294, 18 November,
   NO-FRACTIONS-AUDIT.md finding P06) changed "6 of 12 lines were said" to a
   percent through the portion kind. Round PQ already ruled this exact
   screen percent-free (its own header comment names the finished card by
   name), and tests/release-percent.js's whole-card scan caught this note
   the first time it ran against the merged tree: "8%" on a card the gate
   asserts carries none. A screen-specific ruling beats the general one on
   the screen it already named, so the count form returns. */
function relEndNote(){
 if(!RUN.halted||RUN.reach==null||RUN.reach>=RUN.planN)return '';
 /* counted in lines said, as the heading over it is, 25 December. This counted
    plan entries, each said as many times as the size asks, so a card read "You
    released 7 lines" over "2 of 24 lines were said". */
 var t=RUN.tally||{said:0,put:0,of:0,putOf:0}, said=t.said+t.put, all=t.of+t.putOf, rest=all-said, paid=(RUN.meter&&RUN.meter.added)||0;
 return '<div class="rel-note" id="relendnote">You ended this '+(RUN.rerun?'rerun':'release')+' early. '
  +said+' of '+all+(all===1?' line was':' lines were')+' said. '
  +(RUN.rerun?'A rerun costs nothing. '
    :'You were charged for '+paid+' new '+(paid===1?'line':'lines')+', not for the whole plan. ')
  +'The other '+rest+(rest===1?' line was':' lines were')+' never said'
  +(RUN.rerun?'.':', so '+(rest===1?'it was':'they were')+' not charged.')+'</div>';}
/* THE GIFT RAN OUT ON THIS RUN, said once, on the results of the run that spent
   its last pattern, and nowhere else. REVIEW-arch/TALLY.md ruling 8: "the gift
   end copy says plainly what is kept and what rests, with no countdown". The
   gift sees everything (lockGift, ui/lock.js), so this is the run after which
   the padlocks come back, and a person who never saw one would otherwise meet
   them on the next screen with no word said.

   Read off the meter's own answer for this run, as relEndNote reads it: the
   unique count now, less what this run added, is the count before it, and the
   gift ran out here only if it was in force before and is not now. A rerun
   adds nothing and never crosses. What closes is read off the same table the
   padlocks read, for the plan in force (lockPlan), so a paid tier names only
   what is above it and tier three names nothing. "Locked on your plan" is the
   lock panel's own heading and "deletes nothing" the tiers page's own words
   for stopping: nothing opened is taken back, the record keeps every release,
   and a list above the plan says it is locked and never that nothing is
   running (sightR). Never on a worked example, which runs nothing. */
function relGiftEnd(){
 if(RUN.rerun||!RUN.meter||!RUN.meter.added||typeof CURP==='undefined'||!CURP)return '';
 if(typeof showOnly==='function'&&showOnly(CURP))return '';
 var now=((CURP.meter&&CURP.meter.unique)||[]).length, was=now-RUN.meter.added;
 if(!planInGift(was)||planInGift(now))return '';
 var shut=planSight(lockPlan()).locked.map(function(g){return g.nm;});
 return '<div class="rel-note" id="relgiftend">This release spent the last of your gift. '
  +(shut.length?'From here, '+planList(shut)+' are locked on your plan. ':'')
  +'Nothing you released is deleted.</div>';}
/* ============================================================
   WHAT CHANGED. The System Congruency TDD, section 15, and the step
   CONGRUENCY-AUDIT.md found missing from every release path: "There is no
   'what changed?' step anywhere." The finished card asked nothing, so a
   release ended on Heavy, Done and Build a ritual and the record never heard
   whether anything moved.

   Six answers, none chosen, and Skip. The answer is written as evidence,
   one record about this session, through releaseVerify in engine/journey.js
   and so through practiceDo and the boundary, and saved.

   ONE ANSWER ABOUT THE SESSION, HEAVIER AMONG THEM, ASKED FIRST, 5 December,
   the Release flagship handoff of 3 December (its R06 and R09, the plan's
   R2.9 and R3.6). Three defects in one card. The answer was copied onto
   every address the run worked, so one tap after a six address run put six
   verdicts on the record, and the card printed "Your answer is kept with
   each address this release worked." to own up to it; it is one record
   about the session now, carrying the addresses, and the line is gone with
   the thing it apologised for. There was no answer for a release that left
   a person heavier, so the honest tap did not exist; Heavier is the sixth
   (RV_ANSWERS, engine/practice.js). And the question sat fifth on the card,
   under CQ, the shadow weight, the bank and the vault, so a person read
   the model's verdict on the run before giving their own, and answered the
   figures instead of the body. It is asked straight under the line that
   says what was said, before any figure (relResults). Only the person can
   name one address as the one that moved: nothing on this card names one
   for them, so every answer here is the session's.
   A positive answer is never asked for and is not the default: Nothing
   changed and Not sure are kept exactly as cleanly as Something moved.

   SKIP RECORDS NOTHING, AND SO DOES LEAVING. The card has Done and Build a
   ritual on it the whole time, and leaving is never blocked. Skip, Done,
   Build a ritual, another release opened over it, or a page closed: none of
   them writes, because none of them is an answer, and the audit's scope
   asks for "a way past it that records nothing". Why the record does not
   hold a "skipped" is written at RV_METRIC in engine/practice.js. Skip says
   on the card that no answer was kept, so the press is never silent. Since 5
   December Skip, and leaving during the rest, do write one line, on the hit
   log and never in practice: how the session ended (relOutcome, below). That
   is a fact about the session, not an answer, and practice still holds none.

   One answer per run. Evidence is history, so a pressed answer is not
   rewritten; the next release is asked again.
   ============================================================ */
function relAskHtml(){
 if(!RUN.ask)return '';
 if(RUN.said||RUN.skip)return '<div class="rel-ask" id="relask"><div class="pm-eye">What changed?</div>'
  /* "Kept on your record" was printed whatever pSave answered, so a refused
     answer was reported refused in the line above the card and kept on the
     card itself. relAnswer says which. */
  +'<div class="rel-sub" id="relsaid">'+(RUN.said?'You said: '+esc(RV_SAY[RUN.said]||RUN.said)+'. '
    +(RUN.saidSaved===false?'This browser would not save it, so it is not on your record.':'Kept on your record.')
   :'Skipped. No answer was recorded.')+'</div></div>';
 return '<div class="rel-ask" id="relask"><div class="pm-eye" id="relaskh">What changed?</div>'
  +'<div class="seg" role="group" aria-labelledby="relaskh">'+RV_ANSWERS.map(function(k){
    return '<button type="button" data-relsaid="'+k+'" aria-pressed="false">'+esc(RV_SAY[k])+'</button>';}).join('')
  +'</div><div class="rel-act"><button type="button" class="btn" data-relskip="1">Skip</button></div></div>';}
/* the one writer. Refuses by name, writes the session's one answer or
   nothing, saves, and says so if the save fails. Returns whether it was
   kept. The session is RUN.id, the id the hit log keys the run by, so the
   answer and the session's outcome line name the same run. */
function relAnswer(k){
 if(!RUN.ask||RUN.said||RUN.skip||!CURP)return false;
 var ids=(RUN.queue||[]).map(function(n){return n.i;});
 var r=releaseVerify(CURP.practice||null,k,ids,{story_t:RUN.storyT, session_id:RUN.id||null});
 if(!r.ok){
  if(typeof status==='function')status('Your answer was not kept. '+(r.errs[0]||''),'fail');
  return false;}
 CURP.practice=r.P; RUN.said=k;
 /* the session's outcome rides this press's one save (relOutcome) */
 relOutcome({verify:'answered'},false);
 var saved=pSave(); RUN.saidSaved=saved;
 if(!saved&&typeof status==='function')
  status('This browser would not save. Your answer is on this card and not on your record.','fail');
 if(saved&&typeof authFunnelCheckpoint==='function'&&r.ids&&r.ids.length)
  authFunnelCheckpoint({verificationId:String(r.ids[0])});
 if(RUN.open&&RUN.phase==='done')relRender();
 if(typeof loopRepaint==='function')loopRepaint();
 if(typeof momentSaid==='function')momentSaid(k);
 return true;}
/* Skip: writes no answer, and says so on the card. Since 5 December it puts
   the fact that the check was skipped on the session (relOutcome, below),
   which is the hit log and not practice: RV_METRIC's reason for practice
   holding no "skipped" is untouched, and the card's line moved from "Nothing
   was recorded", which that write made untrue, to "No answer was recorded",
   which is still exactly true. */
function relAskSkip(){
 if(!RUN.ask||RUN.said||RUN.skip)return;
 RUN.skip=true;
 relOutcome({verify:'skipped'},true);
 if(RUN.open&&RUN.phase==='done')relRender();}
/* ============================================================
   HOW THE SESSION ENDED, ON THE SESSION, 5 December (plan R3.5). The
   engine's outcome line (relHitOutcome, engine/relhit.js) was built with
   the undo void and nothing here called it, so a release whose rest was
   skipped and whose check was skipped read on the record exactly like one
   sat through and answered. Each real end now writes its line:

     the rest      full     the two minutes ran out (relSecond)
                   skipped  the rest was skipped from its own button
                   left     the card was closed, or another run picked,
                            while the rest was still running
     the check     answered an answer was kept (relAnswer)
                   skipped  Skip was pressed (relAskSkip)

   The rest's line also says where the session came from, release or rerun.
   Only for a run the record kept (RUN.saved): a refused save restored the
   record without the session, and the engine refuses an outcome for a
   session it does not hold. A line that changes nothing is a no op in the
   engine and saves nothing here. save false leaves the write to the caller's
   own save, relAnswer's, so one press is one write. A refused save puts the
   hit log back, the class relHitLand closes for a mark, and says so.
   ============================================================ */
function relOutcome(f,save){
 if(typeof relHitOutcome!=='function'||!CURP||!RUN.id||!RUN.saved)return null;
 var before=null;
 try{before=CURP.relhit?JSON.stringify(CURP.relhit):null;}catch(e){before=null;}
 if(f.cooldown)f.origin=RUN.rerun?'rerun':'release';
 /* a run that reached its end, on the record: CQ says so once. A run ended
    early or settled at boot says nothing (ui/affirm.js) */
 if(f.cooldown&&!RUN.halted&&!RUN.resumed&&typeof affYes==='function')affYes('release',RUN.id);
 var r=relHitOutcome(CURP,RUN.id,f);
 if(!r.ok||r.noop||!save)return r;
 if(!pSave()){
  if(before===null)delete CURP.relhit; else CURP.relhit=JSON.parse(before);
  if(typeof status==='function')status('This browser would not save how this release ended.','fail');
  return {ok:false, unsaved:true};}
 return r;}
/* ============================================================
   HIT, HOLD, NOT A HIT. The one host writer for engine/relhit.js.

   ONE EVENT ID PER PRESS, made here at the press and never at a draw, so a
   redraw, a reload or a reopened card cannot mint a decision, and the engine
   answers a press it has already taken as a duplicate that writes nothing.
   A press that would leave the item where it is writes nothing either.

   SAVED OR PUT BACK. A decision the store refused is taken back off the log
   in memory, so the next unrelated save cannot persist a hit the person was
   told was not kept, which is the class relCoolDown's restore closes for
   the release itself. The card then shows the state the record holds.

   Painted in place and not by relRender: the cooldown may still be being
   said, and a redraw moves the list under the thumb, which is why Heavy
   does the same.
   ============================================================ */
function relHitEv(){
 try{if(typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function')return 'rh_'+crypto.randomUUID();}
 catch(e){}
 return 'rh_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2);}
function relHitPress(pat,cmd,ev){
 if(typeof relHitDecide!=='function')return false;
 var r=relHitLand(function(){
  return relHitDecide(CURP,{ev:ev||relHitEv(),sid:RUN.id,pat:pat,cmd:cmd,mode:'control',raw:cmd,conf:null});});
 if(!r.ok&&!r.unsaved&&r.why&&typeof status==='function')status('That mark was not kept. '+r.why,'fail');
 return !!r.ok;}
/* SAVED OR PUT BACK, ONE PATH FOR A PRESS AND A SPOKEN MARK. This body was
   relHitPress's own until the voice half landed, 21 November. A second copy
   of the restore for speech would be the second door the engine's header
   rules out from its side: the day one copy learns a new failure and the
   other does not, a spoken hit the store refused stays on the log in memory
   and the next unrelated save persists it. decide is the engine call, run
   against CURP; the answer is the engine's own, plus unsaved when the store
   refused it and the record was put back. */
function relHitLand(decide){
 if(!CURP||!RUN.saved||!RUN.id)return {ok:false};
 var before=null;
 try{before=CURP.relhit?JSON.stringify(CURP.relhit):null;}catch(e){before=null;}
 var r=decide();
 if(!r.ok||r.dup||r.noop){relHitPaint(); return r;}
 if(!pSave()){
  if(before===null)delete CURP.relhit; else CURP.relhit=JSON.parse(before);
  if(typeof status==='function')
   status('This browser would not save. Your mark is not on your record.','fail');
  relHitPaint(); return {ok:false, unsaved:true};}
 relHitPaint();
 return r;}
/* every row's three buttons and the count, off the record */
function relHitPaint(){
 var h=document.getElementById('rel'); if(!h)return;
 var ses=relHitLive(), st={};
 if(ses)ses.items.forEach(function(x){st[x.id]=x.state;});
 h.querySelectorAll('[data-relhit]').forEach(function(b){
  b.setAttribute('aria-pressed',String(RELHIT_CMDS[b.getAttribute('data-relcmd')]===st[b.getAttribute('data-relhit')]));});
 h.querySelectorAll('[data-relrow]').forEach(function(r){
  r.classList.toggle('rel-rh-off',st[r.getAttribute('data-relrow')]==='rejected');});
 var n=document.getElementById('relhitn'); if(n)n.textContent=relHitSay();
 relHvPaint();}

/* ============================================================
   HIT, KEEP, NOT A HIT, SAID ALOUD, 21 November. The browser half that
   engine/relhit.js's header names as a separate item: "This file never
   listens: the browser half, which opens the microphone and calls
   relHitVoice, is a separate item and lives in ui/release.js."

   NO SECOND STATE MACHINE. What is heard goes to relHitVoice, which parses
   it (relHitHear) and hands a clear command to relHitDecide, the door the
   three buttons use, through relHitLand, the save-or-put-back path they use.
   So a spoken hit is the same event id guard, the same no op on an item
   already there and the same one count as a pressed one.

   ONE PATTERN AT A TIME, IN CARD ORDER. A spoken word names a command and
   not a pattern, so the microphone is always about one row, the first the
   person has not judged yet, and that row is outlined while it listens. A
   mark lands and the next unjudged row is the one listened for; when none is
   left the microphone closes and says so. Held and rejected rows are judged
   and are skipped: a person changes those with the buttons, which stay.

   RELEASE IS HEARD AND REFUSED, ON THE ENGINE'S RULING AND NOT THIS FILE'S.
   The addendum lists "RELEASE / HIT" as one action and also warns that
   "release this pattern" as a session action and "this was a hit" as
   feedback must not be confusable. RELHIT_VOICE_COLLIDES holds that: the run
   itself is the release, so release spoken here says why and changes
   nothing. keep is hold's own alias in RELHIT_VOICE_PHRASES and works.

   THE SAME MICROPHONE AS THE INSIGHT WELL, NOT A SECOND ONE. The recogniser
   is the browser's, opened the way stkSayListen (ui/stksay.js) opens it:
   continuous, finals taken by index so a final reported twice is answered
   once, a browser end restarted while listening, and a sequence number that
   drops any answer to a listen already stopped. Before it opens, the well's
   own listen and the Journal's Talk are stopped through their own stop
   paths (stkSayCut, stkSayJournalOff), so only one recogniser ever holds the
   microphone. The confidence each final carries goes to the engine
   unchanged, and below RELHIT_VOICE_FLOOR it moves nothing and says so.
   ============================================================ */
var REL_HV={on:false, seq:0, rec:null, pat:'', t:0, say:''};
/* nothing heard for this long and the microphone closes, quietly: a release
   card left open must not keep listening to a room */
var REL_HV_WAIT=20000;
var REL_HV_MIC='<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>';
function relHvCan(){
 return typeof stkSayCanHear==='function'&&stkSayCanHear()&&typeof relHitVoice==='function'
  &&!(typeof showOnly==='function'&&showOnly());}
/* the first row on the card the person has not judged, or null */
function relHvNext(){
 var s=relHitLive(); if(!s)return null;
 for(var i=0;i<s.items.length;i++)if(s.items[i].state==='shown')return s.items[i];
 return null;}
function relHvHtml(){
 if(!relHvCan())return '';
 var on=REL_HV.on;
 return '<div class="rel-hv"><button type="button" class="rel-hv-b" id="relhitv" aria-pressed="'+on+'"'
  +' aria-label="'+(on?'Stop marking by voice':'Mark by voice')+'"'
  +' data-tip-t="Mark by voice" data-tip="Say hit, keep or not a hit for the outlined pattern. Each mark lands the way its button does.">'
  +'<svg viewBox="0 0 24 24" aria-hidden="true">'+REL_HV_MIC+'</svg></button>'
  +'<span class="rel-hv-s" id="relhitvs" aria-live="polite">'+esc(relHvLine())+'</span></div>';}
function relHvLine(){
 if(REL_HV.say)return REL_HV.say;
 if(!REL_HV.on)return 'Mark by voice';
 var s=relHitLive(), x=s&&s.items.filter(function(y){return y.id===REL_HV.pat;})[0];
 return x?'Listening for '+x.nm+'. Say hit, keep or not a hit.':'Listening.';}
/* the button, the line and the outlined row, in place: the cooldown may
   still be being said and a redraw moves the list under the thumb */
function relHvPaint(){
 var b=document.getElementById('relhitv');
 if(b){b.setAttribute('aria-pressed',String(REL_HV.on));
  b.setAttribute('aria-label',REL_HV.on?'Stop marking by voice':'Mark by voice');}
 var s=document.getElementById('relhitvs'); if(s)s.textContent=relHvLine();
 var h=document.getElementById('rel'); if(!h)return;
 h.querySelectorAll('[data-relrow]').forEach(function(r){
  r.classList.toggle('rel-hv-on',REL_HV.on&&r.getAttribute('data-relrow')===REL_HV.pat);});}
/* STOP EVERYTHING THIS STARTED. The number moves first, so a final still on
   its way answers a listen that is already over and is dropped */
function relHvStop(say){
 REL_HV.seq++; clearTimeout(REL_HV.t);
 var x=REL_HV.rec; REL_HV.rec=null;
 if(x){x.onresult=x.onend=x.onerror=null; try{if(typeof x.abort==='function')x.abort(); else x.stop();}catch(e){}}
 REL_HV.on=false; REL_HV.pat=''; REL_HV.say=say||'';
 relHvPaint();}
function relHvToggle(){
 if(REL_HV.on){relHvStop(); return;}
 if(!relHvCan()){if(typeof status==='function')status('This browser cannot hear speech here. Use the buttons.','fail'); return;}
 var x=relHvNext();
 if(!x){relHvStop('Every pattern here is marked.'); return;}
 /* one recogniser on the page: the well's listen and the Journal's Talk
    stop through their own paths before this one opens */
 if(typeof stkSayCut==='function'&&stkSayCut()&&typeof stkSayPaint==='function')stkSayPaint();
 if(typeof stkSayJournalOff==='function')stkSayJournalOff();
 if(typeof sumTalkCut==='function')sumTalkCut();
 relLvStop();
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition, rec, seq=++REL_HV.seq;
 try{rec=new SR();}catch(e){relHvStop('The microphone could not start. Use the buttons.'); return;}
 rec.continuous=true; rec.interimResults=false; rec.lang='en-US';
 var done={};
 var wait=function(){clearTimeout(REL_HV.t);
  REL_HV.t=setTimeout(function(){if(seq===REL_HV.seq)relHvStop();},REL_HV_WAIT);};
 rec.onresult=function(e){if(seq!==REL_HV.seq)return;
  for(var i=e.resultIndex;i<e.results.length;i++){
   if(!e.results[i].isFinal||done[i])continue; done[i]=1;
   var a=e.results[i][0]; wait(); relHvHeard(a.transcript,a.confidence);
   if(seq!==REL_HV.seq)return;}};
 rec.onerror=function(e){if(seq!==REL_HV.seq)return; var code=(e&&e.error)||'unknown';
  if(code==='no-speech'||code==='aborted')return;
  relHvStop(code==='not-allowed'?'Marking by voice needs microphone permission. Allow it in the browser, then press the microphone.'
   :(typeof stMicLine==='function'?stMicLine(code):'The microphone stopped.'));};
 rec.onend=function(){if(seq!==REL_HV.seq||REL_HV.rec!==rec)return;
  try{rec.start();}catch(e){relHvStop();}};
 REL_HV.rec=rec; REL_HV.pat=x.id; REL_HV.say='';
 try{rec.start();}catch(e){REL_HV.rec=null; relHvStop('The microphone could not start. Use the buttons.'); return;}
 /* pressed only once the recogniser has really started */
 REL_HV.on=true; wait(); relHvPaint();}
/* ONE FINAL, through the one door. A refusal keeps listening for the same
   row and shows the engine's own sentence for why nothing changed; a mark
   moves to the next unjudged row, or closes when none is left. */
function relHvHeard(text,conf){
 var pat=REL_HV.pat; if(!pat)return;
 var r=relHitLand(function(){
  return relHitVoice(CURP,{ev:relHitEv(),sid:RUN.id,pat:pat,heard:text,conf:conf});});
 if(r.unsaved){relHvStop('This browser would not save. Your mark is not on your record.'); return;}
 if(!r.ok){REL_HV.say=r.say||('That mark was not kept. '+(r.why||'')); relHvPaint(); return;}
 var x=relHvNext();
 if(!x){relHvStop('Marked. Every pattern here is marked.'); return;}
 REL_HV.pat=x.id; REL_HV.say=''; relHvPaint();}
/* ============================================================
   HEAVY OR HIT, SAID WHILE THE LINES PLAY, 5 December. The Release flagship
   handoff of 3 December, plan R4.2 and the spoken stop of R4.3, on the pure
   parser and binder of R2.10 (relLineHear, relLineBind, engine/relhit.js).
   A heavy mark was a tap or a swipe on the line, so in the audiobook, run
   with the eyes shut, the line the body answered could not be marked.

   OPT IN, EVERY RUN, NEVER OPENED FOR THE PERSON. RUN.lv starts false on
   every new pick (relPick), the switch on the card is the press, and the
   microphone opens at Begin, or at the press itself once the run is going.
   The switch carries the disclosure the browser's recogniser needs: what the
   microphone hears goes to the browser's own speech service.

   ONE RECOGNISER ON THE PAGE. The Insight well's listen, the Journal's Talk,
   the Summary's talk and the finished card's Mark by voice are stopped
   through their own stop paths before this opens, the way relHvToggle does.
   It keeps listening for the whole run with no idle stop (REL_HV_WAIT is
   the finished card's, and a quiet stretch of an audiobook is not a card
   left open), and closes at End, at the run's own end, at close, and at a
   new pick. A sequence number drops any final that arrives after.

   WHAT A WORD DOES. heavy or hit marks the line it binds to as Heavy, the
   bank pile a tap gives, and is set only: a second word never takes a mark
   off, where a tap toggles. It writes RUN.heavy and nothing else, so the
   record takes it at the run's end through the one meterHeavyMark path every
   tap goes through. pause or stop is the Pause button, never End. Nothing is
   spoken back: the acknowledgement is the soft keep tone, under the tone
   switch, and the vibration under its own, so the narrator is never talked
   over and the microphone never hears the app answer itself. A word the
   line being read could have said is the narrator's echo and marks nothing
   (relLineHear). A denied microphone leaves the run playing and says so.
   ============================================================ */
var REL_LV={seq:0, rec:null, cur:null, prev:null};
function relLvCan(){
 return typeof stkSayCanHear==='function'&&stkSayCanHear()&&typeof relLineHear==='function'
  &&!(typeof showOnly==='function'&&showOnly());}
function relLvRow(){
 if(!relLvCan()||typeof accTog!=='function')return '';
 /* THE LINE UNDER THE SWITCH IS GONE, 6 December, crossed out in red on his
    screenshot of this card: "third-tier text underneath what looks like
    primary navigation options. Take all that out." Who hears the microphone
    is a disclosure and stays reachable, first in the name's tip, on hover and
    tap, beside how to use it. */
 return accTog('Mark by voice','rellv',!!RUN.lv,'',null,
  'Your browser\'s speech service hears the microphone while the run plays. Say bank to keep the line you are hearing in rotation. Keep, heavy or hit do the same. Say pause or stop to pause. A word the narrator is reading is not taken for yours.',true);}
/* THE LINE IN THE ROOM. relStep calls this for every step it starts, so the
   echo test knows what the narrator could have said, and the binder knows
   which line was playing and which had just ended. Only a list line belongs
   to the run's id; the welcome and the opening are said and never marked. */
function relLvLine(st){
 var now=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
 if(REL_LV.cur)REL_LV.prev={rid:REL_LV.cur.rid, idx:REL_LV.cur.idx, pass:REL_LV.cur.pass, at:REL_LV.cur.at, end:now, text:REL_LV.cur.text};
 REL_LV.cur={rid:RUN.phase==='run'?RUN.id:null, idx:RUN.idx, pass:RUN.pass, at:now, text:(st&&st.text)||''};}
function relLvStop(){
 REL_LV.seq++;
 var x=REL_LV.rec; REL_LV.rec=null; REL_LV.cur=null; REL_LV.prev=null;
 if(x){x.onresult=x.onend=x.onerror=null; try{if(typeof x.abort==='function')x.abort(); else x.stop();}catch(e){}}}
function relLvOff(say){
 relLvStop(); RUN.lv=false;
 var b=document.getElementById('rellv');
 if(b){b.classList.remove('on'); b.setAttribute('aria-checked','false');}
 if(say&&typeof status==='function')status(say,'fail');}
function relLvStart(){
 if(!RUN.lv||REL_LV.rec||!relLvCan())return;
 relHvStop();
 if(typeof stkSayCut==='function'&&stkSayCut()&&typeof stkSayPaint==='function')stkSayPaint();
 if(typeof stkSayJournalOff==='function')stkSayJournalOff();
 if(typeof sumTalkCut==='function')sumTalkCut();
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition, rec, seq=++REL_LV.seq;
 try{rec=new SR();}catch(e){relLvOff('The microphone could not start. Tap a line to mark it.'); return;}
 rec.continuous=true; rec.interimResults=false; rec.lang='en-US';
 var done={};
 rec.onresult=function(e){if(seq!==REL_LV.seq)return;
  for(var i=e.resultIndex;i<e.results.length;i++){
   if(!e.results[i].isFinal||done[i])continue; done[i]=1;
   var a=e.results[i][0]; relLvHeard(a.transcript,a.confidence);
   if(seq!==REL_LV.seq)return;}};
 rec.onerror=function(e){if(seq!==REL_LV.seq)return; var code=(e&&e.error)||'unknown';
  if(code==='no-speech'||code==='aborted')return;
  /* the page tip stops offering a word nobody is listening for (ui/pagepop.js) */
  if(code==='not-allowed')REL_LV.denied=true;
  relLvOff(code==='not-allowed'?'Marking by voice needs microphone permission. The run goes on; tap a line to mark it.'
   :(typeof stMicLine==='function'?stMicLine(code):'The microphone stopped. The run goes on; tap a line to mark it.'));};
 rec.onend=function(){if(seq!==REL_LV.seq||REL_LV.rec!==rec)return;
  try{rec.start();}catch(e){relLvOff('The microphone stopped. The run goes on; tap a line to mark it.');}};
 REL_LV.rec=rec;
 try{rec.start();}catch(e){REL_LV.rec=null; relLvOff('The microphone could not start. Tap a line to mark it.');}}
/* ONE FINAL. Room noise and the narrator's echo are answered with nothing;
   a faint word says so; pause pauses; heavy or hit marks one line, once. */
function relLvHeard(text,conf){
 /* the hub's question, "Start?", is answered here when Voice is on (ui/hub.js) */
 if(typeof hubRelHeard==='function'&&hubRelHeard(text,conf))return;
 var c=REL_LV.cur, p=REL_LV.prev;
 /* "stop" between lines ends a quiet release, which has no Play to come back by. A line holding the word
    is the narrator's echo */
 if(typeof REL_QUIET!=='undefined'&&REL_QUIET&&REL_QUIET_STOP.test(relNavNorm(text))&&!(typeof conf==='number'&&conf<RELHIT_VOICE_FLOOR)
    &&!/\bstop\b/i.test((c&&c.text)||'')){relQuietStop(); return;}
 var h=relLineHear(text,conf,[c&&c.text,p&&p.text]);
 /* NOT A MARK, MAYBE A DIRECTION. heavy, hit, pause and stop are the engine's
    (relLineHear). Begin, next, back, repeat, resume, skip, done and end session
    are the screen's: relNavHear reads them off the same final, under the same
    clarity floor and the same echo rule, and answers nothing it does not know. */
 if(!h.ok&&(h.kind==='unknown'||h.kind==='silent')){
  var nv=relNavHear(text,conf,[c&&c.text,p&&p.text]);
  if(nv.ok){relNavDo(nv.cmd); return;}
  if(nv.say&&typeof status==='function'){status(nv.say); return;}}
 if(!h.ok){if(h.say&&typeof status==='function')status(h.say); return;}
 if(!RUN.open)return;
 if(h.cmd==='pause'){
  /* a Quick session pauses through its own host, the button's own press */
  if(REL_REVIEWED_VIEW&&!REL_REVIEWED_VIEW.ended){var qb=document.getElementById('relqrpause'); if(qb&&qb.getAttribute('aria-label')==='Pause')qb.click(); return;}
  if(!RUN.paused&&(RUN.phase==='run'||RUN.phase==='welcome'||RUN.phase==='opening'))relPauseNow();
  return;}
 /* a mark belongs to a line being read: none is marked in the rest or the close */
 if(RUN.phase!=='run'&&!(REL_REVIEWED_VIEW&&!REL_REVIEWED_VIEW.ended))return;
 var now=(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
 var b=relLineBind(now,c,p,RUN.phase==='run'||(REL_REVIEWED_VIEW&&!REL_REVIEWED_VIEW.ended)?RUN.id:null);
 if(!b.ok){
  if(b.kind==='ambiguous'&&typeof status==='function')status('Heard '+h.word+', but not which line, so nothing was marked. Tap the line.');
  return;}
 var k=b.idx+':'+b.pass;
 if(RUN.heavy[k])return;
 RUN.heavy[k]='bank';
 relRowSync(document.querySelector('#rel [data-relh="'+k+'"]'),k); relHeavyHint();
 /* heard, quietly: the bank sound, under the sound switch. It was earKeep
    under the tone switch, off by default, so a spoken mark made no sound */
 if(!(typeof earBank==='function'&&earBank())&&relToneOn()&&typeof earKeep==='function')earKeep();
 if(relBuzzOn())buzz([20]);}
/* ============================================================
   SAYING WHERE TO GO, 21 December. His words: "the voice can navigate the user
   all the way through it." With Voice on the microphone is open from the
   Welcome (relListenOpen), and a person who cannot touch the screen moves the
   run with their voice: begin, next, back, repeat, pause or stop, resume, skip
   the rest, done, end session. Each is one whole phrase heard clearly (the
   engine's floor, RELHIT_VOICE_FLOOR) and each does exactly what pressing its
   button does, through the button's own handler where there is one, so a
   spoken command and a press can never differ. A word the line being read
   holds is the narrator's echo and does nothing (the same rule as heavy).
   Nothing is spoken back: the screen moves, which is the answer.
   ============================================================ */
var REL_NAV={
 begin:['begin','start','ready','i am ready','im ready','lets begin','start session','begin session'],
 next:['next','next line','skip','skip line','continue','go on'],
 back:['back','go back','previous','previous line'],
 repeat:['repeat','repeat that','again','say that again','say again'],
 resume:['resume','play','carry on','go'],
 skiprest:['skip rest','skip the rest','skip rest now'],
 done:['done','close','finish','im done','i am done'],
 end:['end session','end the session','end']};
var REL_NAV_BY=null;
function relNavMap(){
 if(REL_NAV_BY)return REL_NAV_BY;
 REL_NAV_BY={};
 Object.keys(REL_NAV).forEach(function(k){REL_NAV[k].forEach(function(ph){REL_NAV_BY[ph]=k;});});
 return REL_NAV_BY;}
function relNavNorm(t){return String(t||'').toLowerCase().replace(/[\u2019']/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
function relNavHear(heard,conf,lines){
 if(typeof heard!=='string'||heard.length>60)return {ok:false};
 var raw=relNavNorm(heard), by=relNavMap();
 if(!raw||!Object.prototype.hasOwnProperty.call(by,raw))return {ok:false};
 var cmd=by[raw], first=raw.split(' ')[0].slice(0,4);
 var echo=(lines||[]).some(function(t){
  return typeof t==='string'&&relNavNorm(t).split(' ').some(function(w){return w.indexOf(first)===0;});});
 if(echo)return {ok:false};
 var floor=typeof RELHIT_VOICE_FLOOR==='number'?RELHIT_VOICE_FLOOR:0.8;
 if(typeof conf!=='number'||!(conf>=floor))
  return {ok:false,say:'That sounded like '+raw+', but not clearly enough, so nothing changed. Say it again.'};
 return {ok:true,cmd:cmd,word:raw};}
function relNavClick(id){var b=document.getElementById(id); if(b&&!b.disabled){b.click(); return true;} return false;}
/* one line back or forward on the ordinary list, where the walker stands */
function relNavMove(d){
 if(RUN.phase==='opening'){ if(d>0){speakStop(); clearTimeout(RUN.timer); relAdvance();} else {speakStop(); relStep();} return; }
 if(RUN.phase!=='run')return;
 speakStop(); clearTimeout(RUN.timer);
 if(d>0){relAdvance(); return;}
 if(RUN.pass>0)RUN.pass--; else if(RUN.idx>0){RUN.idx--; RUN.pass=RUN.dose-1;}
 relStep();}
function relNavDo(cmd){
 if(!RUN.open)return;
 var q=REL_REVIEWED_VIEW&&!REL_REVIEWED_VIEW.ended?REL_REVIEWED_VIEW:null, ph=RUN.phase;
 if(REL_REVIEWED_VIEW&&REL_REVIEWED_VIEW.ended){
  if(cmd==='skiprest')relNavClick('relqrskip');
  else if(cmd==='done'||cmd==='end'||cmd==='next')relNavClick('relqrdone');
  return;}
 if(cmd==='begin'){
  if(ph==='welcome')relStart();
  else if(ph==='idle'&&RUN.quickLimit!=null&&RUN.qrReady)relNavClick('relqrgo');
  return;}
 if(q){
  /* a Quick session walks reviewed lines forward only: next acknowledges the line on screen, repeat says it again, back cannot un-say one */
  var host=q.host;
  if(cmd==='next'){host.next();}
  else if(cmd==='repeat'){if(host.pause())host.resume();}
  else if(cmd==='back'){if(typeof status==='function')status('A Quick session only moves forward. Say repeat to hear this line again.');}
  else if(cmd==='resume'){var pb=document.getElementById('relqrpause'); if(pb&&pb.getAttribute('aria-label')==='Play')pb.click();}
  else if(cmd==='end'){host.stop();}
  return;}
 if(ph==='run'||ph==='opening'){
  if(cmd==='next'){if(relGuidedNow())relOpenSkip(); else relNavMove(1);}
  else if(cmd==='back')relNavMove(-1);
  else if(cmd==='repeat'){speakStop(); clearTimeout(RUN.timer); if(RUN.paused){relNavClick('relpause');} else relStep();}
  else if(cmd==='resume'){if(RUN.paused)relNavClick('relpause');}
  else if(cmd==='end')relNavClick('relstop');
  return;}
 if(relResting()||(ph==='done'&&RUN.settleAt&&!RUN.settled)){
  /* the rest has one way on, Skip, and it lands on the results */
  if(cmd==='skiprest'||cmd==='next'||cmd==='done'||cmd==='end')relNavClick('relrest');
  return;}
 if(ph==='done'){if(cmd==='done'||cmd==='end'||cmd==='next')relNavClick('relclose');return;}}
/* THE MICROPHONE OPENS WITH THE WELCOME WHEN VOICE IS ON. The person switched
   Voice on, which is the answer to being talked to and answering; the browser
   asks for the microphone itself, and a refusal is said once and the run goes
   on by touch. Never for a worked example, which runs nothing. Closed again by
   relClose, End and a new pick, as marking by voice always was. */
function relListenOpen(){
 if(!RUN.open||RUN.lv||REL_LV.rec||RUN.morn)return;
 if(!(typeof relVoiceOn==='function'&&relVoiceOn())||!relLvCan())return;
 RUN.lv=true; relLvStart();}
/* PAUSE, the one door the button and a spoken pause share, so a word can do
   exactly what the press does and nothing more */
function relPauseNow(){
 RUN.paused=true; RUN.pauseAt=Date.now(); relHush(); relRender();}
/* ============================================================
   WHAT CHANGED, ASKED ALOUD WHEN THE REST ENDS, 5 December. Plan R4.4 of the
   3 December handoff. The question waited on the card as six buttons, and a
   person resting five minutes with the eyes shut, which is what the rest
   asks of them, met it only by opening their eyes onto the card's figures.

   ONLY WHEN THE PERSON ALREADY SAID YES TO THE MICROPHONE FOR THIS RUN.
   RUN.lv is Mark by voice, switched on for this run and never carried over,
   and it carries the disclosure; nothing here opens a microphone a person
   did not ask for. And only with the studio voice on: the question is
   spoken in the one voice the run was read in, never a second one.

   HALF DUPLEX. The microphone opens when the question has finished, never
   while it plays, so the question cannot answer itself (its own words hold
   two of the answers). One reply is heard, mapped by rvHear
   (engine/practice.js) and written through relAnswer, the one writer the
   buttons use, so it is the session's one answer and never a per address
   copy. No reply, or one that is not an answer, writes nothing, and the
   buttons stay. A faint or unknown reply is said on the status line once
   and the microphone is not opened again: one question, never a loop.

   The fixed question names how it felt before the run began and never
   quotes the story aloud. Worded by the team, open to correction. */
var REL_ASK_Q='The rest is over. Compared with before you began, what changed? Say something moved, nothing changed, heavier, or not sure.';
/* how long the microphone waits for the reply. A first default, not
   measured on a device, named so a real one can move it */
var REL_ASK_WAIT_MS=9000;
function relAskVoiceCan(){
 return !!RUN.lv&&!!RUN.ask&&!RUN.said&&!RUN.skip&&relVoiceOn()&&!RUN.studioLost&&relLvCan()
  &&typeof rvHear==='function';}
function relAskSpeak(){
 if(!relAskVoiceCan())return false;
 var seq=++REL_LV.seq;
 return speakStudio(REL_ASK_Q,relReal(),'frame',function(){
  if(seq===REL_LV.seq)relAskListen();},function(){
  if(seq===REL_LV.seq&&typeof status==='function')status('The voice could not ask, so the question is on the card.');});}
function relAskListen(){
 if(!relAskVoiceCan())return;
 /* the directions microphone gives way to the one reply it is listening for */
 if(REL_LV.rec)relLvStop();
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition, rec, seq=++REL_LV.seq, heard=false;
 try{rec=new SR();}catch(e){return;}
 rec.continuous=false; rec.interimResults=false; rec.lang='en-US';
 var end=function(){if(REL_LV.rec===rec){relLvStop(); if(RUN.lv&&RUN.open)setTimeout(relLvStart,0);}};
 var wait=setTimeout(end,REL_ASK_WAIT_MS);
 rec.onresult=function(e){if(seq!==REL_LV.seq||heard)return;
  for(var i=e.resultIndex;i<e.results.length;i++){
   if(!e.results[i].isFinal)continue;
   heard=true; clearTimeout(wait); var a=e.results[i][0]; end();
   var h=rvHear(a.transcript,a.confidence);
   if(!h.ok){if(h.say&&typeof status==='function')status(h.say); return;}
   if(h.skip)relAskSkip(); else relAnswer(h.answer);
   return;}};
 rec.onerror=function(e){if(seq!==REL_LV.seq)return; clearTimeout(wait); end();
  var code=(e&&e.error)||'unknown';
  if(code==='not-allowed'&&typeof status==='function')status('Answering aloud needs microphone permission. The question is on the card.');};
 rec.onend=function(){if(seq!==REL_LV.seq)return; clearTimeout(wait); end();};
 REL_LV.rec=rec;
 try{rec.start();}catch(e){clearTimeout(wait); REL_LV.rec=null;}}
/* THE ONE SAVED EVENT, 26 December (relEventRead, engine/relevent.js). The
   moment a release is shown listens here; raised once a run, only for a run
   the record kept, and never for one settled at boot, which nobody is
   watching. A listener that throws is said and never stops the card */
var REL_SAVED_HEARD=[], REL_SAVED_DONE={};
function relOnSaved(fn){REL_SAVED_HEARD.push(fn);}
function relRaise(ev){
 if(!ev||!ev.id||REL_SAVED_DONE[ev.id])return false;
 REL_SAVED_DONE[ev.id]=1;
 REL_SAVED_HEARD.forEach(function(fn){try{fn(ev);}catch(e){try{console.warn('a saved release listener failed',e);}catch(x){}}});
 return true;}
function relCoolDown(){
 if(relQuickBlocked(true)||RUN.done)return;
 /* the lines have stopped, so a word heard from here marks none of them */
 relLvStop();
 /* ...but the voice still moves the card: done, skip the rest and end session are heard through the rest and the close (relNavDo), so the microphone stays open for directions only */
 if(RUN.lv)relLvStart();
 /* the question the rest ends on is fetched now, while the voice is known
    to be answering, so five minutes later it does not wait on the network
    (plan R4.4's warm at Begin, moved to the last moment the run is sure of
    the voice) */
 if(RUN.lv&&relVoiceOn()&&!RUN.studioLost&&typeof studioWarm==='function')studioWarm(REL_ASK_Q,'frame');
 /* the run is being settled here, so a reload must not settle it again */
 relJournalClear(RUN.jpid||(CURP&&CURP.id));
 /* Until the one durable write succeeds, treat every release mutation as
    tentative. If it fails, restore the in-memory profile too, otherwise a
    later unrelated save could persist the failed release without its history. */
 var recordBefore=null, recordObject=CURP;
 try{ if(recordObject)recordBefore=JSON.stringify(recordObject); }catch(e){recordBefore=null;}
 /* where the walker stood, read before the phase moves off the list */
 var tally=relCounts(), heard=relHeardPos();
 var settlement=relSettlementSlice(), planN=settlement.planN, reach=settlement.reach;
 RUN.done=true; RUN.phase='done';
 relHush();
 /* THE RUN IS OVER HOWEVER THIS ENDS, AND SO IS THE TONE. relRender is what
    moves the tone, and the refusal below returns without one, so a run walked
    to its end on a worked example left the card on its last line and the tone
    sounding that line's seat until something redrew the card. Measured with
    this line taken out: refused, and still sounding. */
 relTone();
 /* READ THE NUMBER BEFORE THE WRITE, so the panel can report what this run
    actually did rather than asserting that it did something. A control must
    never claim success before it has it, and "released" is not the same claim
    as "your coherence moved". */
 /* YOU CANNOT RELEASE SOMEBODY ELSE'S PATTERNS, AND THE ANSWER IS TO REFUSE.

    This is my defect and the second attempt at it. The first version wrote the
    release into whichever field was loaded and then moved the pointer, so a
    run started on a reference case emptied that case and left the person's own
    record carrying its charge. The fix was to repoint first, which stopped the
    leak and broke the surface: repointing before the read meant the whole run
    executed against the person's own empty field while the queue had been
    built from the case's addresses.

    Measured on the second version: Sofia 57.18, Diane 28.65, Marcus 39.17 and
    James 12.79 all landed on CQ 42.3, every carrying address zeroed, the
    profile silently switched to Custom and twenty five patterns spent. Four
    presses spent the whole gift. That is worse than the bug it replaced.

    Both versions were answering the wrong question. A reference case is a
    demonstration, not a record, and releasing its addresses is not a thing a
    person can coherently do: the patterns are theirs and the charge is not.
    So the run refuses and says which profile it is on. Refusing costs nothing
    and the alternative destroys a field and bills for it.

    The meter ruling is untouched. When a person runs their own release they
    are the person charged, which is what it always meant. */
 /* AND THE ENGINE'S ONE RULE ANSWERS IT, ruled 16 October (engine/
    showonly.js), and its reporter says the preview line where the wall
    "Nothing released on a worked example." was said, in the fail kind, at the
    foot of this branch. The refusal still reports, through showRefuse. A run cannot reach here from an example any more, because Begin is
    refused before the first line (relgo, below) and is not drawn on one; this
    stays for any route that does. */
 if(showRefuse('release')){
  RUN.done=false; RUN.phase='pick';
  /* ONE LINE, AND THE STATE MOVED TO THE PICKER. Ruled 25 September (BA9): he
     struck the sentence that stood here, "You are looking at Abraham, which is
     a worked example rather than your record. Switch to your own profile to
     run a release.", as unnecessary text. A failure holds on screen, so it sat
     above the Field long after the run that raised it.

     It was doing two jobs and they go to two places. Which profile is up is a
     state, and a state belongs on the control that sets it: the picker reads
     "Abraham, example" for as long as one is loaded (loadP, ui/personas.js).
     That nothing was released is a refusal, and a refusal still reports and
     names its own reason, because a write that fails without a word is the
     silent failure this codebase forbids by name. */
  return false; }
 /* the dashboard's count (ui/meter.js): finished, or the word lit where it stopped */
 if(typeof mtAdd==='function'){ if(!RUN.halted)mtAdd('rel.done',1);
  else{var at=relAt(RUN.idx); if(at)mtRelStop(at.ch[2]==='truth',RUN.pass);}}
 /* expression before and after, because it is what a release moves visibly.
    CQ is the 21 laws, and since the correction of 25 September a release lifts
    the laws at its seat a little (releaseWork below), 0.14 of CQ for a full
    run at 50 and 0.055 at 80. That is his "you may not see CQ move", so
    the panel reads the move a person can see, and expression carries the lift
    inside it, since expression is CQ times what the pull leaves. */
 var _pre=compute(); RUN.ex0=_pre.EX; RUN.ceil0=exCeiling();
 /* and the three parts before, for the bar at the end */
 RUN.f0=formulaRead(_pre); RUN.barMoved=false;
 /* THE RESULTS SCREEN'S BEFORE, round QM, read here for the same reason the
    expression is: a figure that says what moved needs the figure before the
    write. The bank is what Imprints counts as Held, the vault what the Story's
    Vault counts, the marks what the ladder says is earned. */
 RUN.bank0=relBankN(); RUN.vault0=relVaultN(); RUN.marks0=relMarksNow();
 /* END CHARGES WHAT WAS REACHED. A run ended early keeps only the plan
    entries that had a pass said and the addresses those entries belong to,
    before anything reads the queue or the plan: the meter below, the write
    at every address, the log and the hits all read these two, so cutting
    them here is what keeps the money, the field and the card agreeing. An
    address with at least one line said is written by the share of its keys
    reached since 5 December (relWritePart, below), and the book's own
    reason for End still running the cooldown holds for an opened address:
    the space has to be filled whichever way the run ended. An address the run
    never reached is not written and not charged. A run that reached its end
    has reach equal to the plan and nothing is cut. */
 RUN.reach=reach; RUN.planN=planN;
 /* AND A RUN THAT REACHED ITS END IS CUT THE SAME WAY, 17 October. This was
    inside reach<planN, so a finished run wrote every queued address whether
    or not the plan had a line there, and the new route queued every address
    picked: eight picked against three left released eight and charged one.
    relReached narrows the queue when the run is planned; this is the guard
    for any route that reaches here with a queue wider than its plan. */
 var reached={}; settlement.keys.forEach(function(k){reached[String(k).split(':')[0]]=1;});
 /* WHAT EACH ADDRESS WAS PLANNED AND WHAT IT REACHED, by half, read off the
    plan before it is cut (relShare, below), so the write can credit the
    keys reached and not the address whole */
 var share=relShare(RUN.plan||[],settlement.keys);
 RUN.queue=RUN.queue.filter(function(n){return reached[n.i];});
 RUN.plan=settlement.keys.slice();
 /* what the finished card reports, fixed here: the two counts where the list
    stopped, the elapsed clock stopped with it, and what was running through
    these addresses before the write moved any of it */
 RUN.tally=tally;
 if(RUN.paused&&RUN.pauseAt){RUN.pausedMs+=Date.now()-RUN.pauseAt;RUN.pauseAt=0;}
 RUN.tEnd=RUN.t0?Date.now():0;
 RUN.hits=relHits(_pre);
 /* and the shadow, so the row the run counted down on lands on a number the
    engine computed, read before the write and after it */
 RUN.dq0=_pre.DQ;
 /* and CQ, round QQ, so the results can say how far the laws were lifted */
 RUN.cq0=_pre.CQ;
 /* and the harmonic signature, AVF-39, for the same reason: the card says
    how far it moved across this write, so its before is read here */
 RUN.ahs0=relAhsOf(_pre); RUN.ahs1=null;
 var freed=0;
 RUN.queue.forEach(function(n){
  var w0=n.sq*10;                                   /* weights are 0 to 100 here */
  /* BY THE KEYS REACHED, 5 December (plan R3.2). This was relWrite, whole,
     for every address with one line said, which the comment at END CHARGES
     WHAT WAS REACHED above justified by the engine having "one write per
     address and no half way state". relWritePart is that half way state:
     the charge half scaled by the release keys reached at this address, the
     install half by the reframe keys, so an End after the first release line
     no longer writes the whole release and the whole reframe, and an End
     before any reframe installs nothing. A run said to its end reaches every
     key, both factors are one, and relWritePart leaves exactly what relWrite
     wrote, which tests/relflagship.js holds byte for byte. */
  var sh=share[n.i]||{lim:{r:1,of:1},tru:{r:1,of:1}};
  var m=(typeof relWritePart==='function')?relWritePart(RUN.queue,n,w0,sh.lim,sh.tru):relWrite(RUN.queue,n,w0);
  freed+=Math.abs(m.d);
  /* a line marked heavy during the run marks its address Heavy before the
     finished card is drawn. The person already said the body answered there,
     and asking again on the card would be asking twice. It stays a toggle. */
  var hv=relHeavyAt(n);
  RUN.log.push({node:n.i,name:n.k,band:n.b,fetter:n.cf,sq0:n.sq,
   opp:(CHILD.filter(function(c){return c.nm===n.cf;})[0]||{}).opp||'',
   w0:Math.round(w0),d:m.d,w1:m.w1,cleared:(m.w1<=6),
   heavy:hv,felt:hv.length>0});});
 RUN.freed=freed;
 /* One pattern is one line: one channel over one address. Every line of the
    run is keyed, and only new ground spends the tier. */
 /* THE PERSON WHO RAN IT IS THE PERSON WHO IS CHARGED. toYou repoints CURP at
    the person's own record, and it was called at the end of this function, so
    a release run while a reference case was loaded wrote its meter onto the
    reference case and then moved the pointer away. The patterns were spent, the
    person's allowance never moved, and the keys went into a record nobody
    reads. The repoint comes first now, so everything below lands on the person
    who did the work. */
 if(CURP){
  /* the plan built when the run was picked, committed as it stands. a plan
     that changes between being shown and being charged is a bill a person did
     not agree to. */
  /* A RERUN IS RECORDED BY meterRerun AND NEVER BY meterRun, 22.K17. meterRun
     is the one writer of meter.unique, which is what the allowance counts, so
     the rerun goes round it rather than through it and relying on it to skip
     a repeated key. meterRerun refuses any key that is not already open, so
     a rerun plan gone stale opens nothing. fresh comes back empty, so
     releaseWork below lifts nothing, as it never has for ground already open. */
  RUN.meter=RUN.rerun?meterRerun(CURP,RUN.plan||[]):meterRun(CURP,RUN.plan||[]);
  /* THE LINES MARKED HEAVY ARE KEPT ON THE RECORD, round OG. RUN.heavy is keyed
     by plan index and pass and is gone when the card closes, so a mark made
     while a line was said reached the finished card and nothing after it. This
     is the one place that knows the run's keys have just been written, so the
     marks are folded to the line they were made on and handed to meterHeavy,
     which refuses any key the record has not opened and writes nothing else:
     a mark never costs, and never opens a line. A refusal is said, because a
     mark the person made that was not kept is a write that failed. */
  /* EXACTLY, 5 December (plan R3.1). The positions heard go on the said
     ledger first, because a pass says sentences that were never a head line
     and are not in unique, and the engine marks only what was opened or said.
     The ledger costs nothing: planAllowance reads unique and never said. Then
     each mark goes in with its own words (relHeavyMarks), so two passes of one
     block are two marks and neither is shown later as the head's words. */
  RUN.heard=(typeof meterSaidMark==='function')?meterSaidMark(CURP,heard):null;
  /* A RERUN TAKES OFF WHAT IT SAID TO THE END AND LEFT UNMARKED, 5 December
     (plan R3.9). meterHeavyWithdraw was built with its ruling and nothing
     called it, so a mark stayed heavy for ever however many reruns went past
     it without it landing. Here, at the one place a rerun is committed, and
     before the marks are written: a position this rerun heard to the end
     and the person marked again stays (kept), one heard and unmarked comes
     off with this session and the reason stamped on its history, and one the
     rerun stopped before is not in heard and keeps its mark, because "said it
     and it did not land" and "stopped before it" are different answers. A
     new run never withdraws: only a rerun is the person going back over
     what they marked. A withdrawn mark comes back only as a new mark citing
     its run (meterHeavyMark), never by being quietly put back. */
  RUN.withdrawn=(RUN.rerun&&typeof meterHeavyWithdraw==='function')
   ?meterHeavyWithdraw(CURP,heard,relHeavyKeys(),RUN.id):null;
  RUN.kept=(typeof meterHeavyMark==='function')?meterHeavyMark(CURP,relHeavyMarks()):null;
  if(RUN.kept&&RUN.kept.refused.length&&typeof status==='function')
   status(RUN.kept.refused.length+(RUN.kept.refused.length===1?' heavy mark was':' heavy marks were')
    +' not kept, because the line was not said to the end.','fail');
  /* THE LIFETIME SPLIT, round LY: "total number of patterns released, total
     number of patterns installed, over the history." tally is read at the
     top of this function, before the write, off where the list actually
     stopped, so a run ended early adds only the lines actually said and not
     the whole plan it was shown; a rerun of ground already open still adds
     here, unlike meter.lines' own unique count, because a line spoken twice
     was spoken twice, the same reasoning lines itself already carries. */
  if(!CURP.meter)CURP.meter={lines:0,unique:[],first:null,last:null,giftAt:null,relLines:0,truthLines:0};
  CURP.meter.relLines=(CURP.meter.relLines||0)+tally.said;
  CURP.meter.truthLines=(CURP.meter.truthLines||0)+tally.put;
  /* AND THE WORK REACHES THE LAWS. Ruled 25 September, after ship: "Those 15k
     releases raised my CQ." Every pattern of new ground this run opened lifts
     the answered laws at its address's seat by LIFT_R of what is left. Only
     new ground: the meter has just said which keys those are, so a rerun of
     ground already open is free and moves nothing, exactly as it spends
     nothing. */
  RUN.lift=releaseWork(CURP,(RUN.meter&&RUN.meter.fresh)||[]);
  /* A first is a dated fact about the work. Recorded here because this is
     the one place that knows an address was opened for the first time, and
     it is recorded as the address and the seat, never as a claim about the
     person who opened it. */
  RUN.firsts=[];
  RUN.queue.forEach(function(n){
   var f=meterFirst(CURP,'addr:'+n.i,n.k+', '+n.b);
   if(f)RUN.firsts.push(f);});
  var seats={}; RUN.queue.forEach(function(n){seats[n.b]=1;});
  Object.keys(seats).forEach(function(b){
   var f=meterFirst(CURP,'seat:'+b,'first release at the '+String(b).toLowerCase());
   if(f)RUN.firsts.push(f);});
  /* AND WHERE IT STARTED, once, for the Field's own achievement (MARKS field,
     engine/ladder.js; relOnField, above). A run put back at boot was picked by
     the boot, on whatever page that opened, so it says nothing about where the
     person was. Not one of RUN.firsts: that list is the ground this run opened. */
  if(RUN.field&&!RUN.resumed&&tally.said>0)meterFirst(CURP,FIELD_FIRST,'first release from the Field');
  /* a morning run to its end is dated in this same save, one a day; one ended early keeps its lines and is not a morning */
  if(RUN.morn&&!RUN.halted&&!RUN.resumed)mornMark(CURP);}
 /* this pushed a snapshot by hand and then saved, which is pSnap plus pSave
    with one of the two writes done twice. */
 /* AND ITS ANSWER WAS DROPPED, pass 4, probe 6: with a store that refused
    every write a finished release said nothing at all, and a reload took the
    meter, the lines and the field back. Said here, in the words relAnswer
    gives the answer on the same card, because the run did happen and is on
    the card, and it is not on the record. */
 /* THE RUN'S EXECUTION GOES ON THE HIT LOG IN THIS SAVE AND NO OTHER, with
    the patterns its card will present (relHitExecute, engine/relhit.js). It
    is a fact about the session and never a judgment of any pattern: nothing
    is counted until the person presses Hit. In the same write as the release
    so a refused save restores the record without it, and no press can then
    be judged against a release the record does not hold. */
 RUN.hitx=null; RUN.hitOff=false;
 if(CURP&&RUN.id&&RUN.queue.length&&typeof relHitExecute==='function'){
  var _pats=[]; ['sab','cx','hy'].forEach(function(k){
   ((RUN.hits&&RUN.hits[k])||[]).forEach(function(x){_pats.push({fam:k,nm:x.nm});});});
  RUN.hitx=relHitExecute(CURP,RUN.id,_pats);
  if(!RUN.hitx.ok&&typeof status==='function')
   status('The patterns this release reached could not be offered for marking. '+RUN.hitx.why,'fail');}
 /* THE RELEASE AND ITS HISTORY ARE ONE SAVE. pSave followed by pSnap used
    two writes and ignored the second result, so the record could say the run
    saved when its snapshot had not. pSaveSnap stages both and writes once. */
 RUN.saved=!!(CURP&&typeof pSaveSnap==='function'&&pSaveSnap());
 if(!RUN.saved&&recordObject&&recordBefore!==null&&CURP===recordObject){
  try{
   var previous=JSON.parse(recordBefore);
   Object.keys(CURP).forEach(function(k){delete CURP[k];});
   Object.keys(previous).forEach(function(k){CURP[k]=previous[k];});
   /* AND THE WORKING STATE WITH IT, 16 October. compute() and saveProfile
      read S, not CURP, so restoring CURP alone left S.charge at the released
      values: the page read the release as landed, and the next unrelated
      save wrote that charge onto the record with no release in its history.
      Measured before this line: 3 charged addresses on the record, a refused
      release, one ordinary save, a reload, and 0 charged with 0 releases.
      loadProfile rebuilds S from the restored record, so the card keeps the
      run and the record and the reading both stay where they were. */
   loadProfile(CURP);
   RUN.recordRestored=true;
  }catch(e){ RUN.recordRestored=false; }
 }
 if(!RUN.saved&&typeof status==='function')
  status('This browser would not save. The release is on this card and not on your record, so a reload loses it.'
   +(RUN.recordRestored===false?' Reload before continuing because this reading could not be restored in memory.':''),'fail');
 /* WHAT WAS RUN LEAVES THE PLATE, 22 December. The owner: "When I complete a
    release and come back to my Imprints page, the items that I just ran do not
    flush from my right panel, which makes me think they are not being shown as
    completed." The plate's cards are the bank's own picks (IMP_PICK, the one
    list stRelModel reads), and nothing ever took an address out of it once it
    had run, so a finished full release or Quick Release (both settle here)
    came back to the same cards, Release still lit, offering to run them again.
    Measured before this: three picks, a run to its end, a close, and three
    picks still on the plate. Only an address whose every key was reached
    leaves it, read off the same share the write used: an End that stopped
    partway through an address keeps it, because it was released only partway.
    Only after the record kept the run: a refused save leaves the plate as it
    was, since the run is not on the record and the picks are still open. */
 if(RUN.saved&&typeof relFlushPicks==='function')relFlushPicks(RUN.queue,share);
 /* The server must not count a release the local record failed to keep. */
 if(RUN.saved&&RUN.first&&!RUN.rerun&&RUN.queue.length&&typeof authFunnelCheckpoint==='function')
  authFunnelCheckpoint({firstReleaseId:RUN.id});
 /* A RUN THAT REACHED ITS END COUNTS AS THE DAY'S RITUAL, round KG, when a
    ritual is tracking one of these addresses. Here and nowhere else: this is
    after the worked example refusal, so a refused run marks nothing, and after
    the write, so no day is marked for a release that did not land. Stop comes
    through this same function with halted set, and "a stopped run does not
    count" is the rule avWatch already keeps for a rule's day, so halted marks
    nothing. A card closed mid run goes to relClose and never arrives here. */
 RUN.ritDone=(!RUN.halted&&RUN.saved&&typeof ritRelDone==='function')
  ?(ritRelDone(RUN.queue.map(function(n){return n.i;}))||0):0;
 /* and the after, once the write and the save have landed. A mark the run
    earned is one the ladder reads now and did not read before, so it is
    derived from the record and never awarded here. */
 var _post=compute(); RUN.bank1=relBankN(); RUN.vault1=relVaultN();
 /* the signature after, off the same reading. A refused save restored the
    record above, so this is the record's own signature either way and a
    refused run reads as no move, which is the truth. */
 RUN.ahs1=relAhsOf(_post);
 /* THE RECEIPT, 4 December (rcptWrite, engine/capture.js). Only for a run
    the record kept: a refused save restored the record above, so a receipt
    for it would claim a release the record does not hold. Keyed on the run's
    own id, so this line reached twice for one run writes one receipt and
    the second answers dup. Written after the save on purpose and said when
    it fails, because the release itself did land: the person is told the
    receipt is missing rather than told the release is. No words go on it,
    only the entry's timestamp (RUN.storyT), never its text. */
 RUN.rcpt=null;
 if(RUN.saved&&CURP&&RUN.id&&RUN.queue.length&&typeof rcptWrite==='function'){
  var _rq=function(v){return (typeof v==='number'&&isFinite(v))?v:null;};
  RUN.rcpt=rcptWrite(CURP,{id:RUN.id, pid:CURP.id, t:new Date().toISOString(),
   origin:RUN.rerun?'rerun':'release', addr:RUN.queue.map(function(n){return n.i;}),
   lines:(RUN.plan||[]).length, said:tally.said|0, put:tally.put|0,
   fresh:((RUN.meter&&RUN.meter.fresh)||[]).length, halted:!!RUN.halted,
   cq0:_rq(RUN.cq0), cq1:_rq(_post&&_post.CQ), dq0:_rq(RUN.dq0), dq1:_rq(_post&&_post.DQ),
   entry:RUN.storyT||null});
  if(!RUN.rcpt.ok&&typeof status==='function')
   status('The release is on your record. This browser would not keep its receipt, so the Timeline will not list it.','fail');
  else if(RUN.rcpt.ok&&!RUN.halted)questNamed('release',RUN.id);}
 RUN.marksNew=(function(a){var was={}; (RUN.marks0||[]).forEach(function(k){was[k]=1;});
  return a.filter(function(m){return !was[m.k];});})(relMarksNow(true));
 /* the results show these badges, so no panel shows them again */
 if(typeof ulSeen==='function')ulSeen(RUN.marksNew.map(function(m){return m.k;}));
 RUN.log.forEach(function(x){var n=BY[x.node]; x.sq1=n?n.sq:null;});
 if(RUN.saved&&!RUN.resumed&&RUN.id&&RUN.queue.length)relRaise(relEventRead({id:RUN.id, pre:_pre, post:_post, log:RUN.log,
  aimed:((RUN.hits&&RUN.hits.sab)||[]).map(function(x){return x.nm;})}));
 /* THE COOLDOWN IS SPOKEN AFTER THE WRITE, never instead of it. End jumps
    here and does not skip it: an address opened and then abandoned is open
    territory, "whatever frequency the system encounters first will fill the
    space" (3656), so the cooldown runs out whichever way the run ended. The
    mark says which: a stop when End was pressed, the close when it ran out. */
 /* HIS CLOSING, read off what this run did: tally is where the list stopped,
    and halted says whether End stopped it. See THE CLOSING IS HIS SCRIPT NOW. */
 COOLING=relClosing(tally,RUN.halted);
 RUN.cool=0; RUN.paused=false;
 /* THE TWO MINUTES START WITH THE COOLDOWN, not after it: "meanwhile, keep
    your awareness inside your body". The cooldown's lines are said inside
    them. Leaving is never blocked; Done is on the card the whole time. */
 RUN.settleAt=Date.now(); RUN.settled=false; relTicker(true);
 /* the rest turned off in the release's own switches (relRestOn): the
    results now, and the session says the rest was skipped */
 if(!relRestOn()&&!RUN.resumed){RUN.settled=true; relOutcome({cooldown:'skipped'},true);}
 /* WHAT CHANGED IS ASKED FROM HERE, after the write and only after it: a run
    refused on a worked example returned above and is never asked, and a run
    that wrote is asked once, on the finished card, with nothing chosen. */
 RUN.ask=!!(CURP&&RUN.queue.length&&RUN.saved&&!RUN.resumed); RUN.said=null; RUN.saidSaved=null; RUN.skip=false;
 if(!RUN.resumed)relMark(RUN.halted?'halt':'close');
 /* THE RUN HAS ENDED, SOUNDED ONCE, AFTER THE WRITE LANDED. Here and not at the
    top: a run refused on a worked example returns above and never reaches
    this line, so a refusal is heard as the refusal and not as a finish. The
    room argument lets it through the release's own hold. */
 /* a run settled at boot (relResume) is not heard ending: nobody pressed
    anything, and relResume says what was kept in its own words */
 if(!RUN.resumed&&typeof sfxRunEnd==='function')sfxRunEnd(RUN.halted);
 if(!RUN.resumed&&RUN.saved&&RUN.halted&&reach<planN&&typeof status==='function')
  status(RUN.rerun?'Rerun ended early. A rerun costs nothing.'
   :'Release ended early. You were charged only for the lines you reached.');
 syncCh();relRender();render();
 relStep();}
/* CANCEL BEFORE A RUN. Nothing has started, so there is nothing to undo and
   nothing charged: the meter is written in relCoolDown and nowhere else. */
function relCancel(){
 relClose();
 status('Release closed. Nothing was started and nothing was charged.');}
/* a Quick Release journey still holding its reservation is released on the
   way out (qrJourneyClose, ui/quickrelease.js), and one already settling is
   left to finish: close() hands back the settlement in flight */
/* ============================================================
   A RUN CUT OFF BY A RELOAD IS SETTLED AS END, 5 December (plan R3.3).

   Nothing reaches the record until relCoolDown, so a reload, a crash or a
   tab closed in the middle of a list lost every line said: nothing charged,
   which is right, and nothing kept, which is not, because the lines were
   said. Quick Release has no journal to reuse (its settlement runs inside
   the journey and is handed back on close), so this is the smallest one
   that survives a reload: while the list runs, each line writes where the
   walker stands into the browser store, under the record it belongs to, and
   the next boot on that record runs the ordinary End over it. End is
   already the rule for a run that stopped part way (END CHARGES WHAT WAS
   REACHED, in relCoolDown), so a cut off run is charged, written and
   counted exactly as if End had been pressed on that line, and nothing new
   decides what it costs.

   WHAT IT IS NOT. Not the record: it holds keys, indices and marks, never a
   word of a story, and is removed before it is settled, so a settle that
   throws can never settle twice. Not a resume: the card is not reopened and
   the cooldown is not said at boot, because a full screen card arriving
   over an app somebody just opened is a surprise, and a browser will not
   play a sound before a press anyway. The person is told once, through
   status(), what was kept. Not for Quick Release, which settles its own
   journey, nor for a worked example, which runs nothing. Closing the card
   on purpose, or picking another run, removes it, so only a run nobody
   ended is settled.

   ACROSS AN ACCOUNT SWITCH it waits. It is keyed by the id of the record the
   run began on (RUN.jpid, set at the first line), and is settled only when
   a boot opens that record, so a switch to another person never writes one
   person's release onto the other.
   ============================================================ */
var REL_JOURNAL='source.relrun.';
function relJournalOn(){return typeof STORE_BOUND!=='undefined'&&STORE_BOUND&&typeof STORE!=='undefined'&&!!STORE;}
function relJournal(){
 if(!relJournalOn()||RUN.phase!=='run'||!RUN.open||RUN.quickLimit!=null||!CURP||!CURP.id||showOnly(CURP))return;
 if(!RUN.jpid)RUN.jpid=CURP.id;
 if(RUN.jpid!==CURP.id)return;
 try{STORE.set(REL_JOURNAL+RUN.jpid,JSON.stringify({v:1, id:RUN.id, pid:RUN.jpid, t:new Date().toISOString(),
  rerun:!!RUN.rerun, first:!!RUN.first, dose:RUN.dose, plan:(RUN.plan||[]).slice(),
  queue:(RUN.queue||[]).map(function(n){return n.i;}), idx:RUN.idx, pass:RUN.pass,
  heavy:RUN.heavy||{}, storyT:RUN.storyT||null}));}catch(e){}}
/* A QUICK RELEASE IS KEPT THE SAME WAY, 25 December. The note above said it
   settles its own journey, and it does, except when the page goes away: a
   reload or Back in the middle of one lost every line said, with nothing on
   the record and nothing told. Each line the session paints writes where it
   stands (relReviewedSync), and the next boot settles it through the quick
   run's own writer. Quick is marked so the two are never settled as each
   other. */
function relQuickJournal(i,p){
 if(!relJournalOn()||!RUN.open||RUN.quickLimit==null||!CURP||!CURP.id||showOnly(CURP))return;
 if(!RUN.jpid)RUN.jpid=CURP.id;
 if(RUN.jpid!==CURP.id)return;
 try{STORE.set(REL_JOURNAL+RUN.jpid,JSON.stringify({v:1, quick:true, id:RUN.id, pid:RUN.jpid, t:new Date().toISOString(),
  rerun:false, first:false, dose:RUN.dose, plan:(RUN.plan||[]).slice(),
  queue:(RUN.queue||[]).map(function(n){return n.i;}), idx:i, pass:p, heavy:RUN.heavy||{},
  /* the words of the banked lines only, so a reload keeps the marks */
  said:Object.keys(RUN.heavy||{}).reduce(function(o,k){o[k]=(RUN.qrSaid||{})[k];return o;},{}),
  storyT:RUN.storyT||null}));}catch(e){}}
function relResumeQuick(j){
 RUN.quickLimit=j.plan.length; RUN.phase='idle';
 var ack=j.idx*j.dose+j.pass, reach=relReachedCount(j.plan.length,j.idx,j.pass), r=null;
 if(!reach)return false;
 RUN.qrAuth={runId:j.id};
 try{r=qrSettleRun(j.id,j.plan.slice(),j.dose,{phase:'stopped',acknowledged:ack,reach:reach,planN:j.plan.length},CURP);}
 finally{RUN.qrAuth=null; RUN.quickLimit=null;}
 if(!r||!r.ok){status('Your last Quick Release stopped before its end. '+(r&&r.code==='save-refused'
  ?'This browser would not save it. Nothing was charged and your record is as it was.':'It could not be saved. Nothing was charged.'),'fail'); return false;}
 if(r.dup)return true;
 status('Your last Quick Release stopped before its end. The '+reach+' of '+j.plan.length+(j.plan.length===1?' line':' lines')
  +' you reached '+(reach===1?'is':'are')+' on your record, and you were charged only for those.');
 return true;}
function relJournalClear(pid){
 if(!relJournalOn()||!pid)return;
 try{if(typeof STORE.remove==='function')STORE.remove(REL_JOURNAL+pid); else STORE.set(REL_JOURNAL+pid,'');}catch(e){}}
/* the journal read back, or null for anything this file did not write: a
   stale or hand edited entry is dropped, never settled */
function relJournalRead(raw,pid){
 var j; try{j=JSON.parse(raw);}catch(e){return null;}
 if(!j||j.v!==1||j.pid!==pid||typeof j.id!=='string'||!/^[A-Za-z0-9_\-]{8,80}$/.test(j.id))return null;
 if(!Array.isArray(j.plan)||!j.plan.length||j.plan.length>RUN_MAX)return null;
 if(!j.plan.every(function(k){var m=/^(\d+):([LR](?:limit|truth)):(\d+)$/.exec(String(k)); return !!m&&!!BY[+m[1]]&&+m[3]<LINES_PER_CH;}))return null;
 if(!Array.isArray(j.queue)||!j.queue.every(function(i){return BY[i]&&BY[i].cf;}))return null;
 var dmax=REL_DOSES[REL_DOSES.length-1];
 if(!Number.isSafeInteger(j.dose)||j.dose<1||j.dose>dmax)return null;
 if(!Number.isSafeInteger(j.idx)||j.idx<0||j.idx>j.plan.length||!Number.isSafeInteger(j.pass)||j.pass<0||j.pass>=j.dose)return null;
 if(!j.heavy||typeof j.heavy!=='object'||Array.isArray(j.heavy))j.heavy={};
 return j;}
/* THE BOOT'S ONE CALL (ui/ui.js, the step "an interrupted release"). Puts
   the run back as it stood at its last line and presses End on it. */
function relResume(){
 if(!relJournalOn()||typeof CURP==='undefined'||!CURP||!CURP.id||showOnly(CURP))return false;
 var raw=null; try{raw=STORE.get(REL_JOURNAL+CURP.id);}catch(e){return false;}
 if(!raw)return false;
 relJournalClear(CURP.id);
 var j=relJournalRead(raw,CURP.id); if(!j)return false;
 /* relPick resets every field a run carries, then the run is put back as it
    was journalled, closed, so nothing is drawn and nothing is said */
 relPick(j.queue,j.storyT?{story_t:j.storyT}:null);
 RUN.open=false; RUN.id=j.id; RUN.jpid=j.pid; RUN.rerun=j.rerun; RUN.first=j.first;
 RUN.dose=j.dose; RUN.plan=j.plan.slice(); RUN.queue=relReached(RUN.pick,RUN.plan); RUN.heavy=j.heavy; RUN.qrSaid=j.said||{};
 if(j.quick)return relResumeQuick(j);
 RUN.phase='run'; RUN.idx=j.idx; RUN.pass=j.pass; RUN.halted=true; RUN.paused=false;
 if(!RUN.queue.length||relReach()===0){RUN.phase='idle'; relRender(); return false;}
 RUN.resumed=true;
 try{relCoolDown();}finally{RUN.resumed=false; relTicker(false);}
 if(RUN.saved){
  relOutcome({cooldown:'left'},true);
  if(typeof status==='function')status('Your last '+(RUN.rerun?'rerun':'release')+' stopped before its end. The '
   +RUN.reach+' of '+RUN.planN+(RUN.planN===1?' line':' lines')+' you reached '+(RUN.reach===1?'is':'are')+' on your record'
   +(RUN.rerun?'.':', and you were charged only for those.'));}
 return !!RUN.saved;}
/* a card closed while its rest is still running is a rest left (relOutcome) */
/* The picks a settled run has finished, taken off the Imprints plate (see WHAT
   WAS RUN LEAVES THE PLATE in relCoolDown). share is relShare's: per address,
   the release keys and the reframe keys reached over those in the plan. An
   address with no entry in it was not in the plan and is left. Repainted here,
   because the plate is drawn from IMP_PICK and the close that follows redraws
   the page the run was opened from, which is not always this one. */
function relFlushPicks(queue,share){
 if(typeof IMP_PICK==='undefined'||!IMP_PICK)return;
 var gone=0;
 (queue||[]).forEach(function(n){
  var s=share&&share[n.i];
  if(!s||s.lim.r!==s.lim.of||s.tru.r!==s.tru.of)return;
  if(IMP_PICK[n.i]){delete IMP_PICK[n.i]; gone++;}});
 /* a list the run emptied is not a person choosing nothing (impPickSync) */
 if(gone&&!Object.keys(IMP_PICK).some(function(k){return IMP_PICK[k];}))IMP_PICK_RAN=true;
 if(!gone)return;
 if(typeof impRender==='function')impRender();
 if(typeof stRelPanel==='function')stRelPanel();}
function relClose(){if(typeof relQuietOff==='function')relQuietOff();relJournalClear(RUN.jpid);if(relResting())relOutcome({cooldown:'left'},true);if(typeof qrJourneyClose==='function')qrJourneyClose();relReviewedDispose();relHvStop();relLvStop();relHush();relTicker(false);mornDrop();RUN.open=false;RUN.phase='idle';RUN.paused=false;relRender();render();if(typeof presetBody==='function')presetBody();
 /* the yes and no under a question about this release go with it: closed, they answered nothing */
 if(typeof hubCardPaint==='function')hubCardPaint();
 if(typeof hubRestDone==='function')hubRestDone();
 if(typeof momentClosed==='function')momentClosed();}
/* ESCAPE IS THE CROSS, 20 December. The pop-up closes on its cross and on Escape, and the two are one door: Escape presses the cross, so it closes before a list, ends the session where it stands on the list (relx), and leaves the rest and the results. */
document.addEventListener('keydown',function(e){
 if(e.key!=='Escape'||!RUN.open||e.defaultPrevented)return;
 var x=document.getElementById('relx'); if(!x||x.disabled)return;
 e.preventDefault(); e.stopPropagation();
 if(document.getElementById('relendq')){relEndAskOff(true);return;}
 if(relEndAskCan()){relEndAsk();return;}
 x.click();},true);
/* ESCAPE ASKS WHILE THE LINES RUN, 25 December. It pressed the cross, so one
   brushed key in the middle of a list ended the session, wrote it and charged
   it, with no way back into it. The line pauses, and the one action gives its
   place to the two answers; Escape again is Keep going, so a second brush
   ends nothing either. The cross and End session are pressed on purpose and
   still end it at once. THE OPENING BREATH ASKS TOO, 26 December: Begin was
   pressed, and one key closed it without a word. On the welcome, before
   Begin, and on the rest and the results Escape leaves. Asked on the card
   itself, never in a box over it. */
function relEndAskCan(){
 var v=REL_REVIEWED_VIEW;
 if(v&&!v.ended&&v.id===RUN.id)return true;
 return RUN.phase==='opening'||(RUN.phase==='run'&&relReach()>0);}
function relEndAsk(){
 var f=document.getElementById('relfoot'); if(!f)return;
 var quick=!!document.getElementById('relqrpause'), p=document.getElementById(quick?'relqrpause':'relpause'), was=!!RUN.paused;
 /* the pause first: on the ordinary list it draws the foot again */
 if(!was&&p)p.click();
 f=document.getElementById('relfoot'); if(!f)return;
 f.classList.add('rel-asking');
 f.insertAdjacentHTML('beforeend','<div class="rel-endq" id="relendq" role="group" aria-labelledby="relendqh"'+(was?' data-was="1"':'')+'>'
  +'<b id="relendqh">End this release?</b><button type="button" class="btn" id="relendno">Keep going</button>'
  +'<button type="button" class="btn" id="relendyes">End session</button></div>');
 document.getElementById('relendno').onclick=function(){relEndAskOff(true);};
 document.getElementById('relendyes').onclick=function(){
  relEndAskOff(false);
  var b=document.getElementById(quick?'relqrstop':'relstop'); if(b)b.click();};
 try{document.getElementById('relendno').focus({preventScroll:true});}catch(e){}}
/* go: carry on, unless the person had paused it themselves before the key */
function relEndAskOff(go){
 var q=document.getElementById('relendq'); if(!q)return;
 var was=q.hasAttribute('data-was'), f=document.getElementById('relfoot'); q.remove(); if(f)f.classList.remove('rel-asking');
 if(!go||was||!RUN.paused)return;
 var p=document.getElementById('relqrpause')||document.getElementById('relpause'); if(p)p.click();}
/* ============================================================
   THE SEAT TONE FOLLOWS THE CARD.

   The pitch follows the address through the selected Linear or Harmonic
   register, bounded by the reference anchors. An unmeasured address falls
   back to its own seat.
   The slow pulse under it is the half: theta while the address is
   released, alpha while its opposite installs, which are the two
   bands the book gives those two moments. ui/sound.js makes the
   sound. This decides what it should be.

   It is moved from relRender, because the card and the tone are
   two readings of one state and every change to that state already
   comes through there. A tone kept in step by hand at each place
   the run moves is one more place to forget.
   ============================================================ */
function relToneOn(){
 return !!(typeof CURP!=='undefined'&&CURP&&CURP.ui&&CURP.ui.tone);}
/* EVERY MOVE LANDS INSIDE THE LINE THAT CAUSED IT.

   The tone only moves at a block's first line, its head, because that is the
   only place the address or the half changes. A glide takes nine tenths of
   RUN.speed, about two seconds, and the shortest head the script can speak,
   one gate at the fastest pace, is longer than that, so the pitch has arrived
   before the next line appears and a target never lands on a glide still in
   flight. If a control retargets mid-glide, the bed starts at the actual
   scheduled frequency, not the last target. The fade in takes what is left of the opening, all of it
   from Begin, and arrives with the first address; started once the run is
   under way, by Resume or by the switch, it takes one line. The fade out
   keeps the research's four seconds, because nothing after it can disagree. */
var REL_GLIDE=0.9;
function relTone(){
 if(typeof bedFollow!=='function')return;
 /* A QUICK RELEASE SESSION OWNS THE BED WHILE IT IS UP, 4 December. Its run
    sits at phase idle between lines (relReviewedHost's native() puts it at run
    only for the call), so relRender's own relTone, which a status line or a
    resize sets off, read idle and stopped a tone the session had just started.
    The session moves and stops the bed itself (relReviewedSound). */
 if(RUN.phase==='idle'&&RUN.quickLimit!=null&&REL_REVIEWED_HOST)return;
 var live=RUN.open&&!RUN.paused&&(RUN.phase==='welcome'||RUN.phase==='opening'||RUN.phase==='run');
 var at=(live&&relToneOn())?relNow():null;
 var reading=(at&&at.n)?releaseRegister(at.n,relRegisterMode()):null;
 var hz=reading?reading.hz:null;
 /* no tone at this seat is silence, never the last seat's tone held over */
 if(!hz){bedStop();return;}
 var fade=RUN.speed, i;
 /* the fade in takes the whole frame ahead of the list, welcome and opening,
    so it still arrives with the first address now that the frame is two */
 if(RUN.phase==='welcome'||RUN.phase==='opening'){fade=0;
  if(RUN.phase==='welcome'){var w=relWelcome();
   for(i=RUN.line;i<w.length;i++)fade+=relSec({kind:'welcome',text:w[i]});}
  for(i=(RUN.phase==='opening'?RUN.line:0);i<relOpenAll().length;i++)fade+=relSec(relOpenStep(i));}
 /* the beat moves with the run (ui/relquiet.js). A morning keeps its two */
 bedFollow(hz, RUN.morn?(at.ch[2]==='truth'?BED_ALPHA:BED_THETA):relToneBeat(), fade, RUN.speed*REL_GLIDE);
 bedVolume(relAudioVolume('toneVolume'));}
/* THE SWITCH, and it is the account page's own switch, so one control has one
   look wherever it appears. It was on the welcome, the opening and the run as
   well as the setup, so a person found out mid run that they had left it on.
   SETUP ONLY, 13 December: the whole settings block (relSws) sat under the
   live run, Voice, Narrator, Release mode, Mark by voice, this switch, Rest
   and the sliders, and his words on that screen were "once I've already had
   my settings set, when I go to run it, I don't want to see more settings."
   They are set before Begin. Mid run, Pause stops the voice and the tone at
   once, and End leaves, so a quiet room still has its answer without a
   panel; the rest and results screens keep only the Voice row, unchanged.

   The hertz under it is read off the bed and not off the address, so it
   cannot claim a sound that is not playing. It is in the seat's own colour,
   as ruled, and it is printed still. The beat is never drawn: a pulse at six
   to ten a second is past the three flashes a second WCAG 2.3.1 allows, and
   the heading already says which half it is in words. */
function relToneRow(n){
 if(typeof bedCan!=='function'||!bedCan()||typeof accTog!=='function')return '';
 var st=bedState(), hz=(st.on&&n)?st.carrier:0;
 /* ROUND QM: named Binaural tone, his word, because that is what it is, two
    tones one per ear (see THE BINAURAL TONE, SAID). The note stays the bare
    hertz in the seat's colour, which tests/functional.js holds it to. What the
    two ears are hearing was a line printed under the switches, and since 6
    December it is this name's tip (relBinSay), the same move as Voice's. */
 var row=accTog('Binaural tone','reltone',relToneOn(),hz?hz+' Hz':'',hz?seatCol(n.b):'',relBinSay(),true);
 /* headphones or speakers, Listen's own ring, while the tone is on */
 return relToneOn()&&typeof insSpkRing==='function'?row.replace('<button class="ac-sw',insSpkRing()+'<button class="ac-sw'):row;}
/* the voice's own switch. Its note is the standing privacy line cut to its
   facts, said before the voice says a word: who says it and what they are
   given. The Atüned server uses OpenAI for narration.

   IT SAID "AND NOTHING ABOUT YOU", and that was false. A line is a pattern
   the person's own story put in this run, "that I am completely alone and
   nothing is holding me", sent for synthesis whole, so the note says what a
   line carries instead of denying it. In a browser that cannot play audio the
   same row says why nothing will be heard, since a switch that is on and
   silent with no word is the failure this row exists to prevent. */
/* THE DISCLOSURE MOVED TO THE NAME, 6 December. He circled it in red on the
   live Release screen: a two line paragraph under a switch read as third tier
   text under a primary control, and his words were "Take all that out." It is
   still the whole disclosure, word for word, on the name Voice, on hover, tap
   and focus, before a line is asked for. The refusal stays on the screen: a
   browser that cannot play is a state, and a switch that is on and silent with
   no word is the failure the paragraph above names. */
function relVoiceRow(){
 if(typeof accTog!=='function')return '';
 var note='', tip='';
 if(typeof studioCan!=='function'||!studioCan())note='This browser cannot play the voice. The run reads on the screen.';
 else tip='AI narration by OpenAI over the network. The requested lines include your pattern words. Audiobook may send the next line before you hear it. Turn Voice off to stop new requests.';
 var pick=relVoiceName();
 var choices=['marin','cedar','coral','sage'].map(function(v){
  return '<option value="'+v+'"'+(v===pick?' selected':'')+'>'+v.charAt(0).toUpperCase()+v.slice(1)+'</option>';
 }).join('');
 return '<div class="rel-voice-box">'+accTog('Voice','relvoice',relVoiceWanted(),note,null,tip,true)
  +'<div class="rel-voice-tools">'
  +'<label class="rel-voice-field"><span>'+unp('Narrator')+'</span><select id="relvoicepick" aria-label="Narrator voice">'+choices+'</select></label>'
  +'<label class="rel-voice-field"><span>'+unp('Release mode')+'</span><select id="relplaymode" aria-label="Release playback mode">'
  +'<option value="guided"'+(!relListenMode()?' selected':'')+'>Guided</option>'
  +'<option value="listen"'+(relListenMode()?' selected':'')+'>Audiobook</option>'
  +'</select></label></div></div>';}
/* the rest's own switch, beside the others that shape a run */
function relRestRow(){
 if(typeof accTog!=='function')return '';
 return accTog('Rest after release','relrestsw',relRestOn(),'');}
function relBuzzRow(){
 if(typeof buzzCan!=='function'||!buzzCan()||typeof accTog!=='function')return '';
 return accTog('Vibration','relbuzz',relBuzzOn(),'');}
function relAudioControls(){
 var fields='';
 if(typeof bedCan==='function'&&bedCan())fields+='<label class="rel-voice-field"><span>'+unp('Acoustic volume')+'</span><input type="range" id="reltonevolume" min="0" max="100" value="'+Math.round(relAudioVolume('toneVolume')*100)+'"></label>';
 if(relVoiceCan())fields+='<label class="rel-voice-field"><span>'+unp('Narration volume')+'</span><input type="range" id="relvoicevolume" min="0" max="100" value="'+Math.round(relAudioVolume('voiceVolume')*100)+'"></label>';
 return fields?'<div class="rel-voice-box"><div class="rel-voice-tools rel-aud">'+fields+'</div></div>':'';}
/* THE SWITCHES SIT IN ONE GRID, 6 December. His words on the live screen:
   "Everything's spaced out, nothing's symmetrical. My eye has to go all over
   the place." Measured at 1600 before this: Voice ran the full 720, Mark by
   voice started 27 to the right of it, Binaural tone floated in a 145 wide
   cell beside it, and Rest after release shared a row with a select and two
   sliders whose labels sat 24 apart, so the block had four left edges. The
   switches go in a two column grid of their own (.rel-tg) under the Voice
   box, every row label left and switch right like Voice's, and a lone last
   switch takes the whole row rather than leaving half of one empty. */
function relSwitches(n){
 var tg=relLvRow()+relToneRow(n)+(typeof relMusicRow==='function'?relMusicRow():'')+relBuzzRow()+relRestRow();
 return relVoiceRow()+(tg?'<div class="rel-tg">'+tg+'</div>':'')+relAudioControls();}
/* ============================================================
   THE LIST, IN FRONT OF THE PERSON. His words, 27 September: "For
   the letting go of believing list and the reframes, it needs to be
   a list. You need to be able to see the list right in front of you
   and read it, and you need to see the next word coming up. And I
   want to be able to cycle forward and backward and be able to flag
   the ones I felt were the most heavy. This isn't a flash image,
   this is a carousel from north to south."

   The card printed one line and replaced it whole on the next, so the
   only line a person could read was the one being said, and the next
   arrived unannounced four seconds later. It is a list now: every line
   of the address the run is on, top to bottom in the order the walker
   says them, the live line marked Now and the one after it marked Next
   directly under it.

   THE FOUR BUCKETS ARE THE PLAN'S OWN. "Bucketed from left and right
   channels for both masculine and feminine, from release and reframe"
   is CHAN above: left release, right release, left reframe, right
   reframe, and the pole of each side is relPole off C3_POLE. Nothing
   is grouped here that the plan did not already group. A bucket is one
   plan key and its RUN.dose lines, and the map over the list is the
   same four laid out the way the strips lay them out, left on the left.

   ONE ADDRESS AT A TIME. A whole run can be eight addresses at a
   hundred lines a block, three thousand two hundred rows, and the list
   would carry every one of them to show the few a person reads. It
   holds the address the run is on, and its foot is the first line of
   what comes after it, the next address or the cooldown, so at the
   seam the next line is still on screen.

   LOOKING NEVER MOVES THE RUN. The walker's place is RUN.idx and
   RUN.pass, and nothing in this section writes either. Scrolling moves what
   is shown. RUN.look says the person has moved it, and while it is set the
   list stops following the live line, so somebody reading ahead is not
   pulled back every four seconds. Six seconds with the hand off it puts it
   back (relCarLook), since Now went on 1 December.
   ============================================================ */
/* the plan entries of the address the walker is on, which are contiguous
   because meterPlan walks the queue address by address */
function relSpan(i){
 var P=RUN.plan||[];
 function a(j){return String(P[j]||'').split(':')[0];}
 var id=a(i), a0=i, a1=i+1;
 while(a0>0&&a(a0-1)===id)a0--;
 while(a1<P.length&&a(a1)===id)a1++;
 return {a0:a0,a1:a1,key:P[a0]+'/'+a1+'/'+RUN.dose};}
/* the eyebrow's words for a bucket, so a bucket is named one way everywhere */
function relBucket(ch){return (ch[2]==='truth'?'Reframe':'Release')+', '+ch[1].toLowerCase()+' channel';}
/* the key of the line after the live one, which may sit past this address */
function relNextKey(){
 if(RUN.pass+1<RUN.dose)return RUN.idx+':'+(RUN.pass+1);
 return RUN.idx+1<(RUN.plan||[]).length?(RUN.idx+1)+':0':'end';}
/* HEAVY, MARKED WHILE IT IS SAID. Round JO put a Felt mark on the finished
   card, one to an address, which comes after the fact and cannot say which
   line it was. This mark is on the line, keyed by plan index and pass, so a
   tap lights the row tapped and no other. "that I am afraid." at pass 4 and at
   pass 7 are the same words at two moments, and which moment landed is what
   the person is telling us. Carried out as the distinct sentences, because
   that is what a ritual can use. */
function relHeavyAt(n,reviewedStep){
 var out=[],reviewed=arguments.length>1,missing=false;
 Object.keys(RUN.heavy||{}).map(function(k){return k.split(':').map(Number);})
  .sort(function(a,b){return a[0]-b[0]||a[1]-b[1];})
  .forEach(function(ip){
   var at=relAt(ip[0]); if(!at||at.n!==n)return;
   var st=reviewed?relStepAt(at,ip[1],reviewedStep):relStepAt(at,ip[1]);
   if(reviewed&&!st)missing=true;
   if(st&&out.indexOf(st.text)<0)out.push(st.text);});
 return missing?null:out;}
/* THE MARKS AS THE RECORD KEEPS THEM, ONE PER POSITION, 5 December (plan
   R3.1). This was relHeavyKeys and it folded every mark to the plan key at its
   index, on the reasoning that a pass is one more saying of the same line.
   That stopped being true on 1 December, when a pass started walking the card
   (relPassAt): pass 4 and pass 7 of one block are two different sentences,
   and the fold kept one mark on the head line, whose words neither of them
   were. Each mark is now the position it was said at (meterPosKey), with the
   words that were on the screen at that moment, the pile it was swiped to and
   this run's id, handed to meterHeavyMark. Two passes that land on the same
   position (a dose over fifty comes round the card) are one mark, and the
   first one stands, which is the engine's own rule for a mark made twice. A
   mark on an index past the run's reach has no entry in the cut plan and is
   dropped here, as it always was. */
function relHeavyMarks(){
 var out=[], seen={};
 Object.keys(RUN.heavy||{}).map(function(k){return String(k).split(':').map(Number);})
  .sort(function(a,b){return a[0]-b[0]||a[1]-b[1];})
  .forEach(function(ip){
   var at=relAt(ip[0]); if(!at||!at.n)return;
   var key=(typeof meterPosKey==='function')?meterPosKey(at.key,ip[1]):null;
   var st=relStepAt(at,ip[1]);
   if(!key||!st||seen[key])return; seen[key]=1;
   out.push({key:key, x:st.text, sid:RUN.id||null, pile:relPileOf(RUN.heavy[ip.join(':')])});});
 return out;}
/* THE SAME MARKS FOR A QUICK RUN, whose plan is the list of keys and whose
   lines were written for this run, so the words come off what was painted.
   Only a key the settlement reached: an End before an address opens nothing */
function relQuickMarks(plan,reached){
 var out=[], seen={};
 Object.keys(RUN.heavy||{}).forEach(function(k){
  var ip=k.split(':').map(Number), base=plan[ip[0]], x=(RUN.qrSaid||{})[k];
  if(!base||reached.indexOf(base)<0||typeof x!=='string')return;
  var key=meterPosKey(base,ip[1]); if(!key||seen[key])return; seen[key]=1;
  out.push({key:key, x:x, sid:RUN.id||null, pile:relPileOf(RUN.heavy[k])});});
 return out;}
/* the position keys behind the marks, in the same order, for a reader that
   wants the keys and not the words */
function relHeavyKeys(){return relHeavyMarks().map(function(m){return m.key;});}
/* EVERY POSITION HEARD TO THE END, read off where the walker stood, the same
   arithmetic relCounts uses for lines said: every pass of an index behind the
   walker, and the passes before the live one at its own index. The live pass
   was on the screen and not finished, so it is not heard. Read in relCoolDown
   before the phase moves off the list, and handed to meterSaidMark so a mark
   on a pass has a said position under it (meterHeavyWhy refuses a mark on a
   sentence the record never opened or said). One exception, the live pass
   when the person marked it: they read it and said it was heavy before End,
   and refusing that mark as unsaid would tell them their own mark was not
   kept, which before this change it always was (the fold kept it as the
   block's head). */
/* EACH ADDRESS'S SHARE OF ITS OWN PLAN THAT WAS REACHED, by half: lim is the
   release keys, tru the reframe keys, each {r, of}, the shape relWritePart
   takes. A run that reached every key is one at every address, both halves,
   whatever the plan held: a plan the cap cut to release keys only still
   wrote relWrite's whole install before this, and a finished run must keep
   writing exactly that. Only a run cut short is scaled. */
function relShare(plan,keys){
 var out={}, whole=keys.length>=plan.length, got={};
 keys.forEach(function(k){got[k]=1;});
 plan.forEach(function(k){
  var b=String(k).split(':'), a=b[0];
  var s=out[a]||(out[a]={lim:{r:0,of:0},tru:{r:0,of:0}});
  var h=/truth$/.test(b[1]||'')?s.tru:s.lim;
  h.of++; if(got[k])h.r++;});
 if(whole)Object.keys(out).forEach(function(a){out[a]={lim:{r:1,of:1},tru:{r:1,of:1}};});
 return out;}
function relHeardPos(){
 var out=[], P=RUN.plan||[];
 if(RUN.phase!=='run'||typeof meterPosKey!=='function')return out;
 P.forEach(function(k,i){
  var said=i<RUN.idx?RUN.dose:(i===RUN.idx?RUN.pass+((RUN.pass>0&&(RUN.heavy||{})[i+':'+RUN.pass])?1:0):0);
  for(var p=0;p<said;p++){var q=meterPosKey(k,p); if(q&&out.indexOf(q)<0)out.push(q);}});
 return out;}
/* ============================================================
   SWIPE EITHER WAY, round QM. His words: "I can flag which patterns felt
   heaviest. Those heaviest I can swipe either way. I can swipe to keep.
   Either way those patterns get weighted heavier in my bank or in my
   shadow. Maybe it tells me the total, the weight on that chakra."

   THE CALL, made here and named in the report because his words leave it
   open: a swipe either way is the Heavy mark, the one concept, and the
   direction says which pile it is kept in. RIGHT IS BANK: the line is kept
   to be released again, which is what the bank is, what is still held. LEFT
   IS SHADOW: the line is weight still carried, which is what the shadow
   reading counts. Right reads as keep and forward on every list a thumb has
   swiped; left reads as set aside, which is where weight that did not move
   goes.

   WHAT EACH PILE DOES ON THE RECORD IS THE SAME, and that is said rather
   than dressed up. Both are kept through meterHeavy as a heavy line, so both
   come back in the next rerun at their place on the fifty, which is "weighted
   heavier". The engine has no per line shadow weight to write a left swipe
   into, and inventing one is the schema change that is his (Schema v2). So
   the pile is carried on the run and tallied per seat on the results screen,
   "the weight on that chakra", and nothing claims more than that.

   A tap is still Heavy, kept in the bank, and a tap on a marked line takes
   the mark off: round LY's "If I press it, it fills in red" holds. With a
   keyboard, Left and Right on a line are the two swipes.
   ============================================================ */
var REL_PILE={bank:'Bank',shadow:'Shadow'};
/* a mark's pile: 1 is a tap, which is the bank, and kept is a bank pick that
   was submitted (THE BANK PICK, below), still the bank */
function relPileOf(v){return v==='shadow'?'shadow':'bank';}
/* the word on a marked row: a pick reads Bank, a submitted pick Banked */
function relPileWord(v){return v==='kept'?'Banked':REL_PILE[relPileOf(v)];}
/* one row's look, read off its mark, so every writer draws a row one way */
function relRowSync(row,k){
 if(!row)return;
 var v=RUN.heavy[k];
 row.setAttribute('aria-pressed',String(!!v));
 if(v)row.setAttribute('data-pile',relPileOf(v)); else row.removeAttribute('data-pile');
 if(v==='kept')row.setAttribute('data-kept','1'); else row.removeAttribute('data-kept');
 var hv=row.querySelector('.rel-cr-hv'); if(hv)hv.textContent=v?relPileWord(v):'Heavy';}
function relMarkSet(k,pile,row){
 /* a submitted line stays in the bank: Submit is the person saying keep these,
    so a tap or a swipe after it does not quietly undo that. Said, never silent. */
 if(RUN.heavy[k]==='kept'){
  if(typeof status==='function')status('That line is already submitted to your bank.');
  return;}
 if(pile)RUN.heavy[k]=pile; else delete RUN.heavy[k];
 relRowSync(row,k);
 relHeavyHint();}
/* how many lines are in each pile, and at which seat, read off the marks */
function relPiles(){
 var o={bank:0,shadow:0,seat:{}};
 Object.keys(RUN.heavy||{}).forEach(function(k){
  var p=relPileOf(RUN.heavy[k]), at=relAt(+String(k).split(':')[0]); o[p]++;
  if(at&&at.n){var s=o.seat[at.n.b]||(o.seat[at.n.b]={bank:0,shadow:0}); s[p]++;}});
 return o;}
/* ============================================================
   THE BANK PICK, round QQ. His words: "Get rid of the text three lines
   marked heavy to kept in your bank. One way in shadow. There should be a
   button for how many you selected for your bank. That can be submitted. Or
   recycled."

   So the sentence that counted both piles is gone, and the bank pile has a
   control of its own under the list: the count of lines picked for the bank,
   Submit and Recycle. It reads and writes RUN.heavy and nothing else, the one
   state the tap, the swipe and the arrow keys already write, so there is no
   second list of picks to fall out of step with the rows.

   A PICK IS 'bank', A SUBMITTED PICK IS 'kept'. Submit moves every pick to
   kept, and a kept line stays in the bank: Recycle does not reach it and a
   tap on it does not take it off. Recycle takes every pick that is not yet
   submitted back off the list, unmarked, as if it had never been picked.

   WHAT SUBMIT CAN AND CANNOT DO MID RUN, said plainly. The record only takes
   a heavy mark on a line it has opened (meterHeavyWhy), and a new run's lines
   are opened by meterRun when the run ends, in relCoolDown. So Submit seals
   the pick now and the record takes it when the release ends, through the
   same meterHeavy call every mark has gone through since round OG. A pick
   still standing when the release ends is kept as well, so a line a person
   marked with their eyes shut is never lost for want of a second press.
   ============================================================ */
function relPickN(v){
 return Object.keys(RUN.heavy||{}).filter(function(k){return RUN.heavy[k]===v;}).length;}
/* "BANK, LINES PICKED" IS GONE, 1 December, struck on his screenshot. Submit
   and Recycle stay; each carries the count in its own label for a screen
   reader and is off while nothing is picked, which is what the count said. */
function relBankHtml(){
 return '<div class="rel-bk'+(relPickN('bank')?'':' rel-bk0')+'" id="relbk" role="group" aria-label="Lines picked for your bank">'
  +'<button type="button" class="btn rel-b" id="relbksub">Submit</button>'
  +'<button type="button" class="btn rel-b" id="relbkrec">Recycle</button></div>';}
function relBankSubmit(){
 var n=0;
 Object.keys(RUN.heavy||{}).forEach(function(k){if(RUN.heavy[k]==='bank'){RUN.heavy[k]='kept'; n++;}});
 relMarksRedraw();
 if(typeof status==='function')status(n
  ?n+(n===1?' line is':' lines are')+' submitted to your bank. Your record takes '+(n===1?'it':'them')+' when the release ends.'
  :'Nothing is picked for your bank yet.');
 return n;}
function relBankRecycle(){
 var n=0;
 Object.keys(RUN.heavy||{}).forEach(function(k){if(RUN.heavy[k]==='bank'){delete RUN.heavy[k]; n++;}});
 relMarksRedraw();
 if(typeof status==='function')status(n
  ?n+(n===1?' pick is':' picks are')+' recycled, back in the list unmarked.'
  :'Nothing is picked for your bank yet.');
 return n;}
/* every row on the list redrawn off its mark, and the count with them */
function relMarksRedraw(){
 var car=document.getElementById('relcar');
 if(car)car.querySelectorAll('[data-relh]').forEach(function(r){relRowSync(r,r.getAttribute('data-relh'));});
 relHeavyHint();}
function relHeavyHint(){
 var pick=relPickN('bank');
 var sb=document.getElementById('relbksub'), rc=document.getElementById('relbkrec');
 var bk=document.getElementById('relbk'); if(bk)bk.classList.toggle('rel-bk0',!pick);
 if(sb){sb.disabled=!pick; sb.setAttribute('aria-label','Submit '+pick+(pick===1?' line':' lines')+' to your bank');}
 if(rc){rc.disabled=!pick; rc.setAttribute('aria-label','Recycle '+pick+(pick===1?' pick':' picks'));}}
/* THE HEAVIEST, ON THE FINISHED CARD. "Note the patterns that felt heaviest.
   That's the work." The lines marked while they were said, each under the
   address it was said at, with the same double ring the list marks them with,
   so a line flagged on the run is recognised on the card. Nothing marked is
   nothing listed: an empty heading would read as a list that failed to load. */
function relHeaviest(){
 /* red, the same mark the carousel made it with, round LY */
 var rows='';
 (RUN.log||[]).forEach(function(x){(x.heavy||[]).forEach(function(tx){
  rows+='<div class="rel-row" style="grid-template-columns:auto 1fr">'
   +'<i aria-hidden="true" style="width:12px;height:12px;border-radius:50%;border:2px solid var(--alarm);'
   +'background:var(--alarm);box-shadow:0 0 0 2px var(--panel),0 0 0 3.5px var(--alarm);margin:0 4px"></i>'
   +'<span>'+esc(relSaidTxt(tx))+'<em style="display:block">'+esc(x.name)+'</em></span></div>';});});
 return rows?'<div class="pm-eye" style="margin-top:6px">Heaviest</div>'
  +'<div class="rel-log" style="max-height:none;overflow:visible">'+rows+'</div>':'';}
/* GRAPHIC SYMBOLS, round LY. His words: "turn the back now forward pause
   buttons into graphic symbols." Back and Forward are the arrows every other
   surface in this product already draws with (ritual.js's own ritIc carries
   the same two paths); Now is a ring around a filled centre, the shape a
   map already uses for where you are; Pause is two bars and End a filled
   square inside a ring, ritual.js's own stop mark, because a run that is
   over is a stop and not a pause held longer. Every button still carries an
   aria-label, so what changed is what is drawn and never what is announced. */
var REL_IC={
 back:'<path d="M15 5l-7 7 7 7"/>', fwd:'<path d="M9 5l7 7-7 7"/>',
 /* the carousel runs north to south, so its arrows do too, round QH */
 up:'<path d="M5 15l7-7 7 7"/>', down:'<path d="M5 9l7 7 7-7"/>',
 now:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>',
 pause:'<path d="M9 5v14 M15 5v14"/>',
 /* Resume is not Pause struck through: a run held still asks to be moved,
    which is a play mark, the same triangle every other surface uses for it */
 play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
 stop:'<circle cx="12" cy="12" r="8.5"/><path d="M9 9h6v6H9z" fill="currentColor" stroke="none"/>',
 /* the bookmark, an outline that fills once the line is marked, round QQ */
 book:'<path class="rel-ic-bk" d="M7 3.5h10v17l-5-4-5 4z"/>',
 /* the cancel mark, a ring and a cross, ring and not fill like every icon here */
 x:'<circle cx="12" cy="12" r="9"/><path d="M8.7 8.7l6.6 6.6M15.3 8.7l-6.6 6.6"/>'};
function relIc(k){
 return '<svg viewBox="0 0 24 24" class="rel-ic" aria-hidden="true">'+REL_IC[k]+'</svg>';}
/* its styles travel with it. The stylesheet in shell/head.html is not this
   file's, and every rule names two classes so the design gate's collision
   check, which reads a single class as a claim on that word, reads none of
   these as a second claim on .rel-line. */

/* ============================================================
   THE APPROVED RELEASE POP-UP, 19 December (docs/design/APPROVED_PAGES.md,
   Release pop-up; mockups release.html, release_flow.html). One card over the
   page, not the whole screen: the page stays under a grey scrim, the card is
   the Insight plate with its blue edge, 300 / 760 / 300 scaled from 1440.
   This block comes last on purpose: it re-skins what the sheet above built
   for the full screen, and every rule above it that it does not name still
   holds. The card carries its own palette, so the pop-up reads the same on
   every lighting.
   ============================================================ */
function relPopCss(){return [
 /* THE POP-UP, 20 December, one sheet: the card is the comp's 798 by 764 and every part sits at its pixel (mockups/release.html, release_flow.html and release_welcome_*.html), read through #rel, the one scrim, so the pop-up reads the same on every lighting. It comes last on purpose: it re-skins what the sheet above built for the full screen. */
 '#rel.rel{background:rgba(17,20,22,.46);-webkit-backdrop-filter:none;backdrop-filter:none;align-items:center;justify-content:center;padding:calc(24px + var(--keep-h,0px)) 16px}',
 /* ON A PHONE the Set up card (the idle one, kept for a rerun and a spent week) is not under a 120 pixel header band and it ends above the keep line, so its foot is never above the
    content it closes (the cost line sat under the action bar at 390, QA 20 December) */
 '@media (max-width:760px){#rel.rel:has(.rel-card[data-ph="setup"]){padding:12px 16px calc(12px + var(--keep-h,0px))}#rel.rel .rel-card.rel-fs[data-ph="setup"]{height:calc(100vh - 24px - var(--keep-h,0px))}}',
 'body.rel-on .app,body.rel-on #bgaura{visibility:visible}',
 '.rel-card.rel-fs,.rel-card.rel-fs.rel-running{--ink:#1B1714;--mid:#57504A;--dim:#6F675F;--bg:#EEF1F2;--sunk:#DDE6EA;--edge:rgba(27,23,20,.14);--accent:#2F6E92;--alarm:#D14743;--au:#00885C;--tap:44px;color:var(--ink);position:relative;inset:auto;width:min(798px,calc(100vw - 32px));height:min(764px,calc(100vh - 48px - 2*var(--keep-h,0px)));max-height:none;padding:0;border:0;border-radius:20px;background:linear-gradient(180deg,#EEF1F2 0%,#EEF1F2 52%,#DDE6EA 100%);box-shadow:inset 0 0 0 1.5px #B0C8D6,0 0 0 4px #EAF0F4,0 18px 48px rgba(27,23,20,.18);overflow:hidden;font-family:var(--sans)}',
 '.rel-fs>.rel-far,.rel-fs::after{display:none}',
 '.rel-card .rel-top{grid-template-columns:1fr auto 1fr}',
 '.rel-card .rel-word,.rel-running .rel-word{visibility:visible;font-size:20px;font-weight:500;letter-spacing:0;color:var(--ink)}',
 '.rel-card .rel-fill{display:none}',
 '.rel-card .rel-dot.on{transform:none;box-shadow:none}',
 '.rel-card .rel-topr .rel-x{width:44px;height:44px;border-radius:50%;background:#fff;color:var(--ink)}',
 '.rel-card .rel-topr .rel-x:hover,.rel-card .rel-topr .rel-x:focus-visible{background:#fff;box-shadow:0 0 0 2px var(--accent)}',
 '.rel-card .rel-topr .rel-x[disabled]{opacity:.45;cursor:default}',
 '.rel-card .rel-topr .rel-x .rel-ic{width:20px;height:20px}',
 '.rel-card .rel-bm[aria-pressed="true"] .rel-ic-bk{fill:currentColor}',
 '.rel-rl{position:absolute;display:flex;flex-direction:column;align-items:center;z-index:1}',
 '.rel-rh{display:flex;flex-direction:column;align-items:center;font-size:13px;font-weight:600;color:var(--mid);cursor:default}',
 '.rel-rl-rel .rel-rh .rel-ic{color:var(--alarm)}',
 '.rel-rl-ref .rel-rh .rel-ic{color:#3BB68C}',
 '.rel-rh .rel-ic{width:22px;height:22px}',
 '.rel-lns{display:flex}',
 '.rel-ln{position:relative;display:block;width:10px;height:100%;border-radius:999px;background:rgba(27,23,20,.07);box-shadow:inset 0 0 0 1px rgba(27,23,20,.08);overflow:hidden}',
 '.rel-ln i{position:absolute;left:0;right:0;bottom:0;height:calc(var(--p,0) * 100%);background:var(--alarm);transition:height var(--t-context) var(--ease-out)}',
 '.rel-rl-ref .rel-ln i{background:#55CFA3}',
 '.rel-lrl{display:flex;font-size:12px;font-weight:600;color:var(--mid)}',
 '.rel-lrl span{text-align:center;overflow:visible;display:flex;justify-content:center}',
 '.rel-card #relhd,.rel-card>.rel-pr,.rel-card .rel-scroll{width:100%}',
 '.rel-card[data-ph="run"] #relhd,.rel-card[data-ph="opening"] #relhd,.rel-card[data-ph="run"]>.rel-pr,.rel-card[data-ph="opening"]>.rel-pr,.rel-card[data-ph="run"] .rel-scroll,.rel-card[data-ph="opening"] .rel-scroll,.rel-card[data-ph="rest"] .rel-scroll,.rel-card[data-ph="done"] .rel-scroll{padding-left:116px;padding-right:116px;box-sizing:border-box}',
 '.rel-card .rel-scroll{padding-top:0;padding-bottom:8px}',
 '.rel-card .rel-scroll>*{max-width:none}',
 '.rel-card .rel-scroll>.rel-mid{max-width:none}',
 '.rel-mid{display:block}',
 '.rel-addr{display:flex;align-items:center;justify-content:center;gap:12px;min-height:48px;margin:0 auto}',
 '.rel-seatd{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1.5px var(--c,var(--ink))}',
 '.rel-seatd-s{width:28px;height:28px}',
 '.rel-an{font-size:20px;font-weight:500;color:var(--ink);margin:0;letter-spacing:0}',
 '.rel-q{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--mid);font-size:13px;font-weight:600;color:var(--mid);cursor:help;flex:none}',
 '.rel-sepv{width:1px;height:22px;background:rgba(27,23,20,.14);margin:0 4px}',
 '.rel-nvw{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--mid)}',
 '.rel-nvw .nv5{width:22px;height:22px;color:#A45F1B}',
 '.rel-nvw .nv5 svg{width:22px;height:22px}',
 '.rel-nvp{font-size:14px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}',
 '.rel-q:focus-visible,.rel-nvw:focus-visible,.rel-ln:focus-visible,.rel-rh:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:12px}',
 '.rel-card>.rel-pr{max-width:none;min-height:0;text-align:center}',
 '.rel-card>.rel-pr::after{content:"";display:block;height:1px;background:rgba(27,23,20,.12)}',
 '.rel-card>.rel-pr .rel-prh{display:block;color:var(--ink)}',
 '.rel-card>.rel-pr .rel-chips{display:flex;justify-content:center;align-items:center}',
 '.rel-card>.rel-pr .rel-chip{display:inline-block;letter-spacing:0;border-radius:999px}',
 '.rel-card>.rel-pr .rel-chip.on{background:var(--alarm)}',
 '.rel-card>.rel-pr .rel-chip.ref.on{background:var(--au);color:#fff}',
 '.rel-dt{display:inline-block;width:6px;height:6px;border-radius:50%;background:#B9B3AD;margin:0 9px;flex:none}',
 '.rel-card>.rel-pr .rel-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;display:block;min-height:0}',
 '.rel-cr .rel-cr-i{grid-template-columns:1fr;min-height:44px;font-size:16px;font-weight:var(--w-text);color:#9A948E;line-height:1.5}',
 '.rel-cr .rel-cr-i[data-d="2"]{opacity:.28}',
 '.rel-cr .rel-cr-n,.rel-cr .rel-cr-hv{display:none!important}',
 '.rel-cr .rel-cr-i[aria-pressed="true"] .rel-cr-t{color:var(--ink)}',
 '.rel-cr .rel-cr-m{display:none}',
 '.rel-cr .rel-cr-i[data-d="0"] .rel-cr-m{display:flex;position:absolute;top:50%;translate:0 -50%}',
 '.rel-cr .rel-cr-f{border:0;background:var(--alarm) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%271.8%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M18.5 11A6.5 6.5 0 0 0 7 7.4M5.5 13a6.5 6.5 0 0 0 11.5 3.6%27/%3E%3Cpath d=%27M7.5 3.5v4h4M16.5 20.5v-4h-4%27/%3E%3C/svg%3E") center/26px no-repeat;box-shadow:none}',
 '.rel-cr .rel-cr-i[aria-pressed="true"] .rel-cr-f{box-shadow:0 0 0 3px #EEF1F2,0 0 0 5px var(--alarm)}',
 '.rel-cr{position:relative}',
 '.rel-cr .rel-bk{position:absolute;left:50%;bottom:4px;translate:-50% 0;z-index:3;margin:0}',
 '.rel-cr .rel-bk.rel-bk0{display:none}',
 '.rel-cr .rel-cr-l{--hh:0px}',
 '.rel-mid{margin-top:2px}',
 '#relft{width:100%;padding:0}',
 '.rel-dr{display:flex;justify-content:center;padding-top:14px}',
 '.rel-dr .rel-dq{display:flex;flex-direction:column;align-items:center;line-height:1.2}',
 '.rel-dr .rel-dq b{font-weight:500;font-variant-numeric:tabular-nums;color:var(--ink)}',
 '.rel-dr .rel-dq span{font-weight:600;color:var(--mid)}',
 '.rel-pd{position:relative;color:var(--ink)}',
 '.rel-pd>svg{position:absolute;inset:0}',
 '.rel-pb{position:absolute;left:50%;top:50%;border-radius:50%;border:0;background:var(--ink);color:#fff;display:grid;place-items:center;cursor:pointer}',
 '.rel-pb .rel-ic{width:22px;height:22px}',
 '.rel-pb:focus-visible{outline:2px solid var(--accent);outline-offset:3px}',
 '.rel-card .rel-foot.rel-act{background:none;justify-content:center}',
 'html.keep-on .rel-card .rel-foot.rel-act{padding-bottom:calc(26px + var(--keep-h,0px))}',
 '.rel-card .rel-act1,.rel-card .rel-foot .btn.pri{width:200px;height:48px;min-height:48px;border-radius:999px;background:var(--ink);color:#fff;border:0;font-size:16px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0}',
/* with a next step beside it, Back stands quiet, and the two share a phone */
'.rel-card .rel-foot .rel-act2{width:200px;height:48px;min-height:48px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--ink);font-size:16px;font-weight:500;padding:0}',
'@media(max-width:520px){.rel-card .rel-foot #relnext,.rel-card .rel-foot .rel-act2{width:calc(50% - 16px)}}',
 '.rel-card .rel-act1:hover{background:#000}',
 '.rel-card .rel-asking>.rel-act1{display:none}',
 '.rel-card .rel-endq{display:flex;align-items:center;justify-content:center;gap:12px}',
 '.rel-card .rel-endq b{font-size:16px;font-weight:500;color:var(--ink);white-space:nowrap}',
 '.rel-card .rel-endq .btn{min-height:48px;height:48px;border-radius:999px;padding:0 20px;font-size:16px;white-space:nowrap}',
 '@media(max-width:720px){.rel-card .rel-endq{flex-wrap:wrap;gap:4px 12px}.rel-card .rel-endq b{flex:1 0 100%;text-align:center;line-height:18px}.rel-card .rel-endq .btn{min-height:44px;height:44px}.rel-card .rel-foot.rel-act.rel-asking{height:auto;padding-bottom:12px}}',
 '.rel-card .rel-act1 .rel-ic{width:18px;height:18px}',
 '.rel-card .rel-res>.rel-note#relendnote{margin:6px 0 0;padding:0;background:none;border:0;box-shadow:none;font-size:13px;font-weight:var(--w-text);opacity:.7;text-align:center}',
 '.rel-ready.rel-stage{justify-content:flex-start}',
 '.rel-hello{font-weight:500;color:var(--ink)}',
 /* the morning's screen (ui/morning.js): one column on the centre line, one gap between its parts */
 '.morn.rel-stage{gap:24px}.morn .rel-hello,.morn .rel-line{margin:0}',
 '.morn-sun{width:44px;height:44px;fill:none;stroke:var(--gold);stroke-width:1.4;stroke-linecap:round}',
 '.morn-n{font-size:15px;line-height:22px;color:var(--mid)}.morn .seg button{min-width:64px;min-height:44px}',
 '.rel-youre{color:var(--mid);font-weight:var(--w-text)}',
 '.rel-line{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;column-gap:8px}',
 '.rel-chosen{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;font-weight:600;color:var(--ink)}',
 '.rel-ch{display:inline-flex;align-items:center;gap:8px}',
 '.rel-ch b{font-weight:600}',
 '.rel-more{color:var(--mid)}',
 '.rel-ready .rel-rd{width:max-content;max-width:100%;align-items:stretch}',
 '.rel-ready .rel-rd .rel-ic{color:var(--mid)}',
 '.rel-wd{position:relative;width:120px;height:120px;color:var(--ink)}',
 '.rel-wd svg{position:absolute;inset:0}',
 '.rel-wd b{position:absolute;inset:0;display:grid;place-items:center;font-weight:500;font-variant-numeric:tabular-nums}',
 '.rel-card .rel-cl .rel-cl-i{max-width:440px;font-size:22px;line-height:1.35;font-weight:500;color:var(--ink);text-wrap:balance}',
 '.rel-card .rel-cl .rel-cl-i{display:none}',
 '.rel-card .rel-cl .rel-cl-i:last-child{display:block;opacity:1;transform:none;font-size:22px}',
 '.rel-card .rel-cl.rel-grip .rel-cl-i:last-child{display:none}',
 '.rel-card .rel-cl.rel-grip .rel-cl-i.rel-speak{display:block;opacity:1;transform:none;font-size:22px}',
 '.rel-sd .rel-sd-c b{font-weight:500}',
 '.rel-card .rel-res{max-width:none;align-items:center;gap:0}',
 '.rel-card .rel-res .rel-hero,.rel-hero{font-weight:500;color:var(--ink);text-wrap:balance}',
 '.rel-hope{color:var(--mid)}',
 '.rel-relh{font-weight:600;color:var(--dim);text-align:center}',
 '.rel-relr{display:flex;align-items:center;border-bottom:1px solid rgba(27,23,20,.10);text-align:left}',
 '.rel-relr:last-child{border-bottom:0}',
 /* their own words on the results: the colour is one layer behind each word, so only its opacity moves */
 '.rel-own{margin:34px auto 0;max-width:560px;text-align:center}',
 '.rel-ownp{margin:0 0 12px;font-size:17px;line-height:28px;color:var(--ink);overflow-wrap:anywhere}',
 '.rel-ownp em{display:block;font-style:normal;font-size:13px;line-height:20px;color:var(--dim)}',
 '.rel-goodi{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:var(--ink)}',
 '.rel-qm{position:relative;isolation:isolate;display:inline-block;max-width:100%;padding:0 4px;background:none;color:inherit;font-weight:600}',
 '.rel-qm::before{content:"";position:absolute;inset:2px 0;z-index:-1;border-radius:6px;opacity:var(--k,1);background:color-mix(in srgb,var(--c) 34%,transparent);box-shadow:inset 0 -3px 0 var(--c)}',
 '.rel-qm.mv::before{animation:relQuiet .9s var(--ease-move) var(--d,700ms) both}',
 '@keyframes relQuiet{from{opacity:1}to{opacity:var(--k,1)}}',
 '.rel-relnm{flex:1;color:var(--ink)}',
 '.rel-relmv{color:var(--dim);font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}','.rel-relmv i{font-style:normal}','.rel-relmv b{color:var(--ink);font-weight:500}',
 '.rel-ok{width:18px;height:18px;fill:none;stroke:var(--accent);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
 '.rel-base{text-align:center}',
 '.rel-baseh{font-weight:600;color:var(--dim)}',
 '.rel-basev{display:flex;align-items:center;justify-content:center}',
 '.rel-basev div{display:flex;flex-direction:column;align-items:center}',
 '.rel-basev b{font-weight:500;font-variant-numeric:tabular-nums}',
 '.rel-basev span{font-weight:600;color:var(--mid)}',
 '.rel-arr{width:20px;height:20px;fill:none;stroke:var(--dim);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
 '.rel-rs-act{display:flex;justify-content:center;margin-top:12px}',
 '.rel-card .rel-rs{max-width:520px}',
 '.rel-card .rel-rs-h{color:var(--dim)}',
 '.rel-card .rel-top{position:absolute;left:0;top:0;width:100%;height:84px;padding:0;display:block}',
 '.rel-card .rel-word{position:absolute;left:28px;top:33px;line-height:26px;font-size:20px}',
 '.rel-card .rel-rail{position:absolute;left:324px;top:32px;width:150px;height:28px;display:block}',
 '.rel-card .rel-trk{position:absolute;left:0;top:0;width:150px;height:28px;display:block}',
 '.rel-card .rel-trk::before{left:15px;right:15px;top:14px;background:rgba(111,103,95,.18)}',
 '.rel-card .rel-dot{position:absolute;top:14px;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;background:#fff;border:1px solid rgba(111,103,95,.5);box-sizing:border-box}',
 '.rel-card .rel-dot:nth-of-type(1){left:15px}',
 '.rel-card .rel-dot:nth-of-type(2){left:45px}',
 '.rel-card .rel-dot:nth-of-type(3){left:75px}',
 '.rel-card .rel-dot:nth-of-type(4){left:105px}',
 '.rel-card .rel-dot:nth-of-type(5){left:135px}',
 '.rel-card .rel-dot.past{background:#fff;border-color:rgba(111,103,95,.5)}',
 '.rel-card .rel-dot.on{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:#2F6E92;border-color:#2F6E92}',
 '.rel-card .rel-topr{position:absolute;right:24px;top:24px;gap:12px}',
 '.rel-card .rel-topr .rel-x{border:1px solid rgba(27,23,20,.10);box-shadow:none;box-sizing:border-box}',
 '.rel-rl{top:84px!important;bottom:auto!important;height:570px;width:56px!important}',
 '.rel-rail-l{left:20px!important}',
 '.rel-rail-r{right:20px!important}',
 '.rel-rh{gap:6px;min-height:0}',
 '.rel-rh b{font-size:13px;line-height:16px;font-weight:600;letter-spacing:.04em;color:#57504A}',
 '.rel-lns{flex:none!important;height:494px;margin:8px 0 0!important;gap:10px!important}',
 '.rel-lrl{gap:0!important;margin-top:8px}',
 '.rel-lrl span{width:20px!important;font-size:12px;line-height:14px}',
 '#relhd{position:absolute;left:0;top:84px;height:30px;width:100%}',
 '#relhd .rel-addr{min-height:30px;height:30px;gap:10px}',
 '.rel-addr .rel-seatd{width:30px;height:30px}',
 '.rel-addr .rel-an{font-size:17px;line-height:22px}',
 /* Letting go of the grip is five words where an address is one: at 390 it broke into five rows over the line */
 '.rel-addr .rel-an{white-space:nowrap}',
 '.rel-addr .rel-q{width:20px;height:20px;font-size:12px}',
 '.rel-addr .rel-sepv{height:18px;margin:0 6px}',
 '.rel-addr .rel-nvw,.rel-addr .rel-nvp{font-size:15px}',
 '.rel-card>.rel-pr{position:absolute;left:0;top:166px;width:100%;padding:0;margin:0}',
 '.rel-card>.rel-pr::after{position:absolute;left:119px;top:82px;width:560px;margin:0}',
 '.rel-card>.rel-pr .rel-prh{font-size:16px;line-height:20px;font-weight:700;margin:0;letter-spacing:.01em}',
 '.rel-card>.rel-pr .rel-chips{flex-wrap:nowrap;gap:0;margin-top:14px;min-height:24px;padding:0}',
 '.rel-card>.rel-pr .rel-chip{font-size:17px;line-height:24px;font-weight:500;padding:0;margin:0;color:#1B1714}',
 '.rel-card>.rel-pr .rel-chip.next{color:rgba(27,23,20,.28)}',
 '.rel-card>.rel-pr .rel-chip.on{padding:4px 12px;margin:-4px -12px;color:#fff;line-height:24px}',
 '.rel-card>.rel-pr .rel-chip.ref{font-size:17px;font-weight:500}',
 '.rel-card>.rel-pr .rel-dt{width:5px;height:5px;margin:0 10px;background:rgba(27,23,20,.18)}',
 '.rel-dr{height:120px;gap:20px;margin:0;padding:0;border-top:0;align-items:center}',
 '.rel-dr .rel-dq{min-width:100px;width:100px}',
 '.rel-dr .rel-dq b{font-size:22px;line-height:28px}',
 '.rel-dr .rel-dq span{font-size:13px;line-height:16px;letter-spacing:.04em}',
 '.rel-pd{width:120px;height:120px}',
 '.rel-pd>svg{width:120px;height:120px}',
 '.rel-pb{width:64px;height:64px;margin:-32px 0 0 -32px}',
 '.rel-card .rel-foot.rel-act{position:absolute;left:0;bottom:0;width:100%;height:76px;padding:0 0 28px}',
 /* THE CARD ALREADY CLEARS THE KEEP BAR (it is sized above it), so the foot does not pad for it a second time: at 390 the doubled padding made the foot 163 tall and it covered the row below the live line (tests/release-screen.js, red on trunk, 21 December) */
 'html.keep-on .rel-card .rel-foot.rel-act{padding-bottom:28px}',
 '.rel-card[data-ph="run"] #relsc,.rel-card[data-ph="opening"] #relsc{position:absolute!important;left:0;top:0;width:100%;height:764px;padding:0!important;overflow:visible;pointer-events:none}',
 '.rel-card[data-ph="run"] #relsc>*,.rel-card[data-ph="opening"] #relsc>*{pointer-events:auto}',
 '.rel-card[data-ph="run"] .rel-mid,.rel-card[data-ph="opening"] .rel-mid{position:absolute;left:0;top:237px;width:798px;height:258px;margin:0;z-index:0}',
 /* THE INTRO TAKES THE FIRST LIVE LINE'S SLOT, 21 December, his words: "that I'm letting go of, as you can see, is overlapping. That's a bug." The stage had no slot, so the centred intro sat on the pinned prompt. Same box, size and weight as a live line, so the list begins with no jump. */
 '.rel-card[data-ph="opening"] .rel-stage{position:absolute;left:0;top:237px;width:798px;height:258px;min-height:0;margin:0;padding:0 139px;box-sizing:border-box;z-index:0}',
 '.rel-card[data-ph="opening"] .rel-stage>.rel-speak.rel-gx{opacity:0;transition:opacity var(--t-element) var(--ease-in)}',
 '.rel-card[data-ph="opening"] .rel-stage>.rel-speak{margin:0;font-size:24px;line-height:1.3334;font-weight:500;color:#1B1714;max-width:none;animation:relIn var(--t-element) var(--ease-out)}',
 /* the three guided lines: one size, evenly spaced, nothing arrives or leaves */
 '.rel-card[data-ph="opening"] .rel-stage.rel-three{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;text-align:center}',
 '.rel-card[data-ph="opening"] .rel-stage.rel-three>div{margin:0;padding:0;min-height:0;font-size:20px;line-height:28px;font-weight:500;color:#1B1714;max-width:none;animation:none;opacity:1;text-wrap:balance}',
 '.rel-card[data-ph="opening"] .rel-stage.rel-three>.rel-quiet{color:#756C64}',
 '@media(max-width:520px){.rel-card[data-ph="opening"] .rel-stage.rel-three{padding:0 64px;gap:16px}.rel-card[data-ph="opening"] .rel-stage.rel-three>div{font-size:16px;line-height:23px}}',
 /* Skip and End session, an equal pair, centred, on one row at every width */
 '.rel-card[data-ph="opening"] .rel-foot.rel-act{flex-direction:row;flex-wrap:nowrap;justify-content:center;align-items:center;gap:16px}',
 '.rel-card[data-ph="opening"] .rel-foot #relopskip,.rel-card[data-ph="opening"] .rel-foot #relopskip+#relstop{flex:0 1 200px;width:auto;min-width:0;height:48px;min-height:48px;margin:0;border-radius:999px;box-sizing:border-box}',
 '.rel-card[data-ph="opening"] .rel-foot #relopskip{border:1px solid rgba(27,23,20,.28);background:none;color:#1B1714;font-size:16px;font-weight:500}',
 '.rel-card[data-ph="opening"] .rel-foot:has(#relopskip){padding-left:16px;padding-right:16px;box-sizing:border-box}',
 '.rel-fs .rel-cr{--ch:258px;height:258px}',
 '.rel-card #relft{position:absolute;left:0;top:524px;width:100%;height:120px}',
 '.rel-card #relft::before{content:"";position:absolute;left:119px;top:-18px;width:560px;height:1px;background:rgba(27,23,20,.12)}',
 '.rel-cr .rel-cr-i{padding:8px 139px;width:100%;box-sizing:border-box}',
 '.rel-cr .rel-cr-t.src-ai,.rel-cr .rel-cr-t{font-style:normal}',
 /* THE COMP HAS NO MARK BEFORE A LINE: its lines are centred text only (release4). The Source AI ring stays in the markup for the line's record and is not drawn in the pop-up. */
 '.rel-cr .rel-cr-t .src-mk{display:none!important}',
 '.rel-cr .rel-cr-i[data-d="0"]{font-size:var(--curfs,24px);line-height:1.3334;font-weight:500;color:#1B1714}',
 '.rel-cr .rel-cr-i[data-d="1"]{font-size:17px;line-height:24px;opacity:1;color:rgba(27,23,20,.36)}',
 '.rel-cr .rel-cr-i[data-d="2"],.rel-cr .rel-cr-i[data-d="3"]{opacity:0}',
 '.rel-cr .rel-cr-i[data-d="0"] .rel-cr-m{right:83px;width:48px;height:48px}',
 '.rel-cr .rel-cr-f{width:48px;height:48px}',
 '.rel-card.rel-fs{padding-top:84px!important;box-sizing:border-box}',
 '.rel-card>.rel-pr .rel-prh,.rel-card>.rel-pr .rel-prh.ref{color:#1B1714}',
 '.rel-ready.rel-stage{padding-top:0;min-height:0}',
 '.rel-hello{font-size:30px;line-height:38px;margin:20px 0 0}',
 '.rel-line{margin:26px 0 0;min-height:28px}',
 '.rel-youre{font-size:20px;line-height:28px;margin:0}',
 '.rel-chosen{font-size:20px;line-height:28px;min-height:28px;margin:0;gap:14px}',
 '.rel-chosen .rel-dt{margin:0}',
 '.rel-ready .rel-rd{margin:74px auto 0;gap:28px}',
 '.rel-ready .rel-rd li{font-size:17px;line-height:24px;column-gap:14px;grid-template-columns:36px minmax(0,1fr)}',
 '.rel-ready .rel-rd .rel-ic{width:36px;height:36px;margin:-6px 0;padding:8px;box-sizing:border-box;border-radius:50%;background:#fff;border:1px solid rgba(27,23,20,.10);stroke-width:1.5}',
 '.rel-wd{margin:74px auto 0}',
 '.rel-wd b{font-size:28px}',
 '.rel-card[data-ph="rest"] .rel-stage{padding-top:20px;min-height:0}',
 '.rel-card .rel-cl{margin:0;min-height:64px}',
 '.rel-card .rel-cl .rel-cl-i,.rel-card .rel-cl .rel-cl-i:last-child{max-width:none;font-size:24px;line-height:32px;font-weight:500}',
 '.rel-sd{width:248px;height:248px;margin:118px auto 0}',
 '.rel-sd svg{width:248px;height:248px}',
 '.rel-sd .rel-sd-c b{font-size:44px;line-height:48px}',
 '.rel-card .rel-res{padding-top:0}',
 '.rel-card .rel-res .rel-hero,.rel-hero{font-size:26px;line-height:38px;margin:60px 0 0}',
 '.rel-hope{font-size:17px;line-height:24px;margin:10px 0 0}',
 '.rel-rel{width:400px;margin:34px auto 0}',
 '.rel-relh{font-size:11px;line-height:14px;margin-bottom:10px;letter-spacing:.04em}',
 '.rel-relr{height:52px;min-height:52px;margin-bottom:4px;box-sizing:border-box;gap:12px}',
 '.rel-relr .rel-seatd-s{width:30px;height:30px}',
 '.rel-relnm{font-size:17px;font-weight:500;line-height:22px}',
 '.rel-base{margin:28px auto 0}',
 '.rel-baseh{font-size:11px;line-height:14px;letter-spacing:.04em}',
 '.rel-basev{margin-top:12px;gap:28px}',
 '.rel-basev div{width:120px}',
 '.rel-basev b{font-size:28px;line-height:34px}',
 '.rel-basev span{font-size:13px;line-height:16px;letter-spacing:.04em}',
 '.rel-card .rel-ask{margin-top:320px}',
 '.rel-rl.rel-wait{opacity:.5}',
 '.rel-rh .rel-ic{display:block}',
 '.rel-card[data-ph="rest"] #relsc,.rel-card[data-ph="done"] #relsc,.rel-card[data-ph="welcome"] #relsc{height:604px;flex:none;max-height:calc(100vh - 208px - 2*var(--keep-h,0px));overflow-y:auto;scrollbar-width:none}',
 '.rel-card #relsc::-webkit-scrollbar{display:none}',
 '@media(max-height:899px){.rel-card[data-ph="welcome"] #relsc{padding-bottom:84px;box-sizing:border-box}}',
 '.rel-sd svg circle{stroke-width:1.4}',
 '.rel-sd svg circle:first-child{stroke:rgba(27,23,20,.14)}',
 '.rel-sd{color:var(--ink)}',
 /* no rule across the rest: it ran through its own sentence */
 '.rel-card.rel-resting #relft::before,.rel-card #relft:empty::before{display:none}',
 /* THE REST BREATHES, 25 December: five seconds out and five back. The light
    written for it (.rel-far) was hidden with the old card's ground, and what
    was left was a clock to watch. One ring over the dial, moved and never
    redrawn, and the digits a step quieter than it. */
 '.rel-sd::before{content:"";position:absolute;inset:17px;border:1.5px solid var(--accent);border-radius:50%;opacity:.45;pointer-events:none;animation:relRest 5s var(--ease-breath) infinite alternate}',
 '@keyframes relRest{from{transform:scale(1)}to{transform:scale(1.05)}}',
 '.rel-sd .rel-sd-c b{opacity:.6}',
 '@media (prefers-reduced-motion:reduce){.rel-sd::before{animation:none}}','body.rm .rel-sd::before,body.quiet .rel-sd::before{animation:none}',
 '@media(max-width:830px){.rel-card[data-ph="run"] .rel-mid,.rel-card[data-ph="opening"] .rel-mid{width:100%}.rel-cr .rel-cr-i{padding:8px 40px}}',
 '@media(max-width:830px){.rel-card[data-ph="opening"] .rel-stage{width:100%;padding:0 40px}}',
 '@media(max-width:830px),(max-height:899px){.rel-card[data-ph="opening"] .rel-stage{height:min(258px,calc(100% - 451px))}.rel-card #relft{top:auto;bottom:76px}.rel-card[data-ph="run"] .rel-mid,.rel-card[data-ph="opening"] .rel-mid{height:min(258px,calc(100% - 451px))}}',
 /* THE RUN ON A PHONE, 24 December. The run was placed for the comp's 798 wide
    card and the phone kept the numbers: the step dots began at 324 in a card
    358 wide, "believing" and "feeling" ran off both edges, the rails' heads sat
    on the address and the bars ran down through both clocks. Same pieces, same
    order: the title and dots share the top row, the address has its own row,
    the six words wrap to two, and the rails stand beside the list only, from
    under the words to above the clocks. */
 '@media(max-width:620px){'
 +'.rel-card:is([data-ph="run"],[data-ph="opening"],[data-ph="rest"],[data-ph="done"]) .rel-top .rel-word{display:block;visibility:visible;left:18px}'
 +'.rel-card:is([data-ph="run"],[data-ph="opening"],[data-ph="rest"],[data-ph="done"]) .rel-top .rel-rail{left:88px}'
 +'.rel-card:is([data-ph="run"],[data-ph="opening"],[data-ph="rest"],[data-ph="done"]) .rel-topr{right:14px;gap:8px}'
 /* the speaker ring is a third button at the top: the dots close up so it covers none */
 +'.rel-card .rel-top:has(.rel-spk) .rel-topr{gap:4px}'
 +'.rel-card .rel-top:has(.rel-spk) .rel-rail,.rel-card .rel-top:has(.rel-spk) .rel-trk{width:clamp(48px,calc(100% - 270px),150px)}'
 +'.rel-card .rel-top:has(.rel-spk) .rel-rail{left:100px}'
 +'.rel-card .rel-top:has(.rel-spk) .rel-trk{left:0;width:100%}'
 +'.rel-card .rel-top:has(.rel-spk) .rel-trk::before{left:6px;right:6px}'
 +[6,29,50,71,94].map(function(p,i){return '.rel-card .rel-top:has(.rel-spk) .rel-dot:nth-of-type('+(i+1)+'){left:'+p+'%}';}).join('')
 +'.rel-card>.rel-pr{top:126px;padding:0 14px!important}'
 +'.rel-card>.rel-pr::after{display:none}'
 +'.rel-card>.rel-pr .rel-chips{flex-wrap:wrap;justify-content:center;row-gap:8px;margin:10px auto 0;width:320px;max-width:100%;box-sizing:border-box}'
 +'.rel-card #relft::before{left:62px;right:62px;width:auto}'
 +'.rel-rl{top:222px!important;bottom:214px!important;height:auto}'
 +'.rel-rail-l{left:8px!important}.rel-rail-r{right:8px!important}'
 +'.rel-lns{flex:1 1 0!important;height:auto;min-height:0}'
 +'.rel-cr .rel-cr-i{padding:8px 64px}'
 +'.rel-card[data-ph="opening"] .rel-stage{padding:0 64px}'
 +'.rel-cr .rel-cr-i[data-d="0"]{font-size:min(20px,var(--curfs,20px));row-gap:6px}'
 /* the repeat mark has its own row under the line, 25 December: it was placed
    83px from the edge of the 798px card and sat on the words being said */
 +'.rel-cr .rel-cr-i[data-d="0"] .rel-cr-m{position:static;translate:none;justify-self:center;width:44px;height:44px}'
 +'.rel-cr .rel-cr-f{width:44px;height:44px}'
 +'.rel-cr .rel-cr-i[data-d="1"]{font-size:15px;line-height:21px}'
 +'.rel-card[data-ph="opening"] .rel-stage>.rel-speak{font-size:20px}'
 /* SUBMIT AND RECYCLE STAND BESIDE THE DIAL ON A PHONE, 25 December. They sat
    over the foot of the list, which on a phone is the next line: once one line
    was marked, seven to ten pixels of the next were left to press, and at 360
    wide the two stacked over the repeat mark itself. While a pick stands they
    take the two clocks' places, so they cost the list no height. The middle
    runs down to the rule, which is what holds them level with the dial. */
 +'.rel-card[data-ph="run"] .rel-mid{height:auto!important;bottom:214px}'
 +'.rel-card[data-ph="run"] .rel-cr{position:static}'
 +'.rel-card[data-ph="run"] .rel-cr .rel-bk{left:0;right:0;bottom:-100px;translate:none;flex-wrap:nowrap;justify-content:space-between;padding:0 16px;pointer-events:none}'
 +'.rel-card[data-ph="run"] .rel-cr .rel-bk .rel-b{pointer-events:auto;min-width:96px}'
 +'.rel-card[data-ph="run"] #relsc:has(.rel-bk:not(.rel-bk0)) .rel-dq{visibility:hidden}'
 +'.rel-card[data-ph="run"] #relsc:has(.rel-bk:not(.rel-bk0)) :is(#relft,.rel-dr){pointer-events:none}'
 +'.rel-card[data-ph="run"] #relsc:has(.rel-bk:not(.rel-bk0)) .rel-pd{pointer-events:auto}'
 /* the rest and the results take the card's width, 25 December: with the rails
    beside them the list ran under the green bars and the weights off the edge,
    and nothing on a rail moves once the lines are said */
 +'.rel-card:is([data-ph="rest"],[data-ph="done"]) .rel-rl{display:none!important}'
 +'.rel-card:is([data-ph="rest"],[data-ph="done"]) .rel-scroll{padding-left:20px!important;padding-right:20px!important;box-sizing:border-box}'
 +'.rel-rel{width:100%}.rel-card .rel-res{width:100%}.rel-card .rel-res .rel-hero,.rel-hero{margin-top:28px}.rel-sd{margin-top:72px}}',
 /* A SHORT PHONE, 25 December. The run's stage was 764 tall whatever the card
    was, so under about 780 the dial slid beneath End session, and at 640 no
    Pause could be seen at all. The stage is the card's height, and the list
    gives up what is missing. */
 '@media(max-width:620px) and (max-height:819px){'
 +'.rel-card:is([data-ph="run"],[data-ph="opening"]) #relsc{height:100%!important}'
 +'.rel-fs .rel-cr{--ch:clamp(136px,calc(100dvh - 499px - 2*var(--keep-h,0px)),258px);height:var(--ch)}}',
 /* the dial was squeezed off its own ring where the two clocks do not fit beside it */
 '@media(max-width:380px){.rel-dr{gap:4px}.rel-pd{flex:none}}'
].join('\n');}
function relCss(){
 if(document.getElementById('rel-cr-css'))return;
 var st=document.createElement('style'); st.id='rel-cr-css';
 st.textContent=[
  /* ============================================================
     THE CAROUSEL, round QH. His words, 2 October: "I do like Horizon.
     However, this needs to be more like a carousel. I want to be able to
     read what I'm letting go of in the moment. And then see the one above
     and below grayed out and then the ones above and below those ... almost
     blacked out. So there's a gradient."

     Horizon, the mockup he picked, is a near empty ground with one line
     set large and light. This keeps its ground and its type and turns the
     one line into a column that rolls north to south: the line being said
     sits on the centre of the list at full ink, the one either side of it
     at under half, the next ring out at a sixth, and everything past that
     at a twentieth, which on this ground reads as black. Four steps and
     not a mask, because a mask fades by where a row sits in pixels and the
     rows are not one height: the six channel statement is four lines and a
     pass is one, so a mask lit half a head statement and the next pass at
     once. The steps are counted in rows.

     WHAT MOVES AND WHAT DOES NOT. A row never changes size: the first cut
     of the list set the live row larger and the browser moved the list
     twenty one pixels on every line to hold a reader's place (the reason is
     kept below at NO ROW CHANGES SIZE). So the step is carried by opacity
     and a scale, both compositor only, over the element duration on the
     arriving curve, and the list itself glides one row on the same curve
     (relGlide). Nothing overshoots: a line read forty times a block must
     land and hold, not bounce. Reduced motion gets the end state, the steps
     and the jump, never a slower glide.
     ============================================================ */
  '.rel-card.rel-hz{width:min(640px,94vw);background:var(--bg)}',
  '.rel-cr{--ch:min(360px,44vh)}',
  /* A FEATHER AT THE TWO EDGES, and only there. The gradient is the steps,
     counted in rows; the feather is the window's own edge, so a row passing
     out of the list thins away over 24 pixels instead of being cut through
     its letters, measured at 390 where the head statement above the centre
     showed its lower half under the heading as a sliced line. The band
     under the sticky heading stays opaque, so the heading is never faded:
     --hh is the heading's own height, measured at 31 here and 29 on a phone. Paint
     only, so a row under the feather still takes the press. */
  '.rel-cr .rel-cr-l{position:relative;height:var(--ch);overflow-y:auto;overscroll-behavior:contain;',
  ' scrollbar-width:none;text-align:center;outline:none;--hh:31px;',
  ' -webkit-mask-image:linear-gradient(to bottom,#000 var(--hh),transparent var(--hh),#000 calc(var(--hh) + 24px),#000 calc(100% - 24px),transparent);',
  ' mask-image:linear-gradient(to bottom,#000 var(--hh),transparent var(--hh),#000 calc(var(--hh) + 24px),#000 calc(100% - 24px),transparent)}',
  '.rel-cr .rel-cr-l::-webkit-scrollbar{display:none}',
  '.rel-cr .rel-cr-l:focus-visible{box-shadow:0 0 0 2px var(--accent);border-radius:var(--r-s)}',
  /* the spacers, so the first line and the last can both sit on the centre */
  '.rel-cr .rel-cr-pad{height:calc(var(--ch) / 2 - 26px)}',
  '.rel-cr .rel-cr-h{position:sticky;top:0;z-index:1;padding:6px 12px;background:var(--bg);',
  ' font-size:11.5px;font-weight:600;color:var(--dim);text-align:center}',
  '.rel-cr .rel-cr-h em{font-style:normal;font-weight:var(--w-text)}',
  /* NO ROW CHANGES SIZE WHEN THE MARK MOVES. The first cut set the live row
     at 17 pixels against 15. At 390 the row it left wrapped one line fewer,
     above where a person reading ahead was looking, and the browser moved the
     list 21 pixels to hold their place, so the list twitched on every line
     while they read. Every row is set at the one size; the live one is told
     by the step, which takes up no room. */
  '.rel-cr .rel-cr-i{display:grid;grid-template-columns:60px 1fr 60px;gap:8px;align-items:center;width:100%;',
  ' min-height:52px;padding:8px 4px;border:0;border-radius:var(--r-s);background:transparent;',
  ' color:color-mix(in oklab,var(--c,var(--ink)) 80%,var(--ink));',
  ' font:inherit;font-size:20px;line-height:1.45;font-weight:var(--w-light);letter-spacing:-.005em;text-align:center;cursor:pointer;',
  ' opacity:.05;transform:scale(.88);',
  /* THE STEP LANDS WITH THE GLIDE. The rows changed ink on the element
     duration, 220, while the list glided on the surface duration, 320, so
     the line arriving reached full ink a hundred milliseconds before it
     reached the centre and read as two events, a light and then a move.
     Both are the surface duration on the arriving curve now, REL_GLIDE_MS
     and --t-surface being the same 320, so brightness and place land on
     the same frame. */
  ' transition:opacity var(--t-surface) var(--ease-out),transform var(--t-surface) var(--ease-out),',
  /* the swipe goes home on the landing curve, round QM, see relSwipeBind */
  ' translate var(--t-element) var(--ease-land);position:relative;touch-action:pan-y}',
  /* while a finger holds it the row follows one to one, so nothing eases */
  '.rel-cr .rel-cr-i.sw-held{transition:opacity var(--t-surface) var(--ease-out),transform var(--t-surface) var(--ease-out)}',
  /* the pile's word, behind the row on the side it is leaving, half ink until
     the swipe is past the line and full ink once letting go would keep it */
  '.rel-cr .rel-cr-i[data-sw]::after{position:absolute;top:50%;translate:0 -50%;font-size:12.5px;font-weight:600;',
  ' color:var(--alarm);opacity:.45;pointer-events:none;white-space:nowrap}',
  '.rel-cr .rel-cr-i[data-sw^="bank"]::after{content:"Bank";right:calc(100% + 10px)}',
  '.rel-cr .rel-cr-i[data-sw^="shadow"]::after{content:"Shadow";left:calc(100% + 10px)}',
  '.rel-cr .rel-cr-i[data-sw="bank"]::after,.rel-cr .rel-cr-i[data-sw="shadow"]::after{opacity:1}',
  '.rel-cr .rel-cr-i[data-d="0"]{opacity:1;transform:none}',
  '.rel-cr .rel-cr-i[data-d="1"]{transform:scale(.95)}',
  '.rel-cr .rel-cr-i[data-d="2"]{transform:scale(.91)}',
  /* NO HOVER LIFT. The first cut raised a row under the pointer to .72 so a
     line could be read before it was marked, and a pointer left resting over
     the list then lit a far row brighter than the line being said, measured
     at 390 under the spot Skip the opening had been pressed. A far line is
     read by scrolling to it, which puts it on the centre. */
  '.rel-cr .rel-cr-i:focus-visible{outline:2px solid var(--accent);outline-offset:-2px;opacity:1}',
  '.rel-cr .rel-cr-n{font-family:var(--num);font-size:11.5px;color:var(--dim);font-variant-numeric:tabular-nums}',
  '.rel-cr .rel-cr-i.now .rel-cr-n{color:var(--accent);font-weight:600}',
  '.rel-cr .rel-cr-end{cursor:default;color:var(--mid)}',
  /* THE SCRIPT AFTER THE PROMPT. The stem is in the line for the voice, the
     gates and a screen reader, and out of sight because the prompt above
     already shows it; the ellipsis is drawn, so it is never read as a word. */
  '.rel-cr .rel-sr,.rel-pr .rel-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
  '.rel-cr .rel-tail::before{content:"\\2026\\00a0";color:var(--dim)}',
  /* RED, AND IT FILLS, round LY. His words: "I want a red box on each one of
     those, or a red outline, that show heavy or not. If I press it, it fills
     in red." The mark is red at rest, an outline and not yet a claim, and
     pressing it fills the circle solid, the one fill in the product's ring
     only icon language, because this is a mark a person makes.

     AND THE LINE ON THE CENTRE SAYS SO IN A WORD, round QH: "I should be able
     to flag if one is heavy or not here too." The whole row was already the
     press, and nothing on it said so but a twelve pixel ring. The row on the
     centre carries the word Heavy beside its ring, so the line a person is
     reading is the line that tells them it can be marked. */
  '.rel-cr .rel-cr-m{align-items:center;justify-content:center;gap:6px}',
  '.rel-cr .rel-cr-f{border-radius:50%;flex:none}',
  '.rel-cr .rel-cr-hv{display:none;font-size:12px;font-weight:600;color:var(--alarm)}',
  '.rel-cr .rel-cr-i[data-d="0"] .rel-cr-hv{display:inline}',
  '.rel-cr .rel-cr-i[aria-pressed="true"] .rel-cr-f{border-color:var(--alarm);background:var(--alarm);',
  ' box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--alarm)}',
  /* a line off a composed card keeps the seat's colour and takes the italic
     of the src-ai treatment, with the mark before it (relRow) */
  '.rel-cr .rel-cr-t.src-ai{color:inherit}',
  '.rel-cr .rel-cr-i[aria-pressed="true"] .rel-cr-t.src-ai{color:var(--alarm)}',
  /* THE LINE IN ITS SEAT'S COLOUR, round QR, "it's the color of the chakra
     being". --c is the seat's colour off seatCol, set on the row (relRow), and
     it is exposed a fifth of the way toward the lighting's own ink, because the
     live line is 20 pixels at weight 300 and so is held to 4.5 to 1 like body
     text. Measured against its own ground, the room's light of that seat
     included, with the raw seat colour: Root 4.34 on Dark and 3.91 on Punch,
     five of seven seats under 4.5 on Snow and six on Glass white, lowest 3.62.
     At four fifths seat and one fifth ink every seat on those six lightings
     clears it, lowest 4.79 (Solar, Glass white), and the hue is still the
     seat's. Lumen is left raw: its release ground is white under a white ink,
     so mixing toward ink would only take the seat's colour further out. */
  /* the live row's sentence carries .rel-line for the gates, and not its look */
  '.rel-cr .rel-line{margin:0;min-height:0;font-size:inherit;line-height:inherit;font-weight:inherit;color:inherit}',
  /* THE PROMPT, top and centre. It changes twice an address, at the turn from
     release to reframe and back, and arrives on the element duration. */
  '.rel-pr{margin:2px auto 10px;max-width:540px;min-height:4.4em;text-align:center}',
  '.rel-pr span{display:block;font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--dim);margin-bottom:4px}',
  '.rel-pr b{display:block;font-size:18px;line-height:1.5;font-weight:var(--w-text);color:var(--ink);text-wrap:balance}',
  '.rel-pr.in{animation:relIn var(--t-element) var(--ease-out)}',
  '@keyframes relIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
  /* ============================================================
     THE SETUP CAROUSEL, round QH: "get rid of the text that says release
     your selections. I want this to show me the stories or the patterns
     that I'm about to release. I can ... toggle between story or chakra.
     It should have the number of patterns that are within those." The
     same column and the same four steps as the run, so the screen a
     person picks on is the screen they run on. It snaps, because a group
     is a thing to stop on and a line is not.
     ============================================================ */
  '.rel-gc{--gh:min(330px,42vh);position:relative;height:var(--gh);overflow-y:auto;overscroll-behavior:contain;',
  ' scroll-snap-type:y mandatory;scrollbar-width:none;margin:6px 0 0;outline:none;',
  ' -webkit-mask-image:linear-gradient(to bottom,transparent,#000 24px,#000 calc(100% - 24px),transparent);',
  ' mask-image:linear-gradient(to bottom,transparent,#000 24px,#000 calc(100% - 24px),transparent)}',
  '.rel-gc::-webkit-scrollbar{display:none}',
  '.rel-gc:focus-visible{box-shadow:0 0 0 2px var(--accent);border-radius:var(--r-s)}',
  '.rel-gc .rel-gpad{height:calc(var(--gh) / 2 - 40px)}',
  '.rel-gc .rel-gi{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;padding:12px 10px;',
  ' border:0;border-radius:var(--r-s);background:transparent;color:var(--ink);font:inherit;text-align:center;cursor:pointer;',
  ' scroll-snap-align:center;opacity:.05;transform:scale(.88);',
  ' transition:opacity var(--t-element) var(--ease-out),transform var(--t-element) var(--ease-out)}',
  '.rel-gc .rel-gi[data-d="0"]{opacity:1;transform:none;cursor:default}',
  '.rel-gc .rel-gi[data-d="1"]{opacity:.46;transform:scale(.95)}',
  '.rel-gc .rel-gi[data-d="2"]{opacity:.16;transform:scale(.91)}',

  '.rel-gc .rel-gi:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
  '.rel-gi .rel-gi-t{font-size:20px;line-height:1.4;font-weight:var(--w-light);max-width:520px;text-wrap:balance;',
  ' display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
  '.rel-gi .rel-gi-s{font-size:12.5px;color:var(--dim);max-width:460px;line-height:1.45}',
  /* the names wrap as words, never as a clipped run: at 390 five addresses
     on one line ran out of both sides of the card */
  '.rel-gc .rel-gi{white-space:normal}',
  '.rel-gi .rel-gi-a{display:flex;flex-wrap:wrap;justify-content:center;column-gap:0;row-gap:2px;max-width:520px;',
  ' font-size:14px;font-weight:500;line-height:1.5}',
  '.rel-gi .rel-gi-a i{font-style:normal;color:var(--dim);margin:0 6px}',
  '.rel-gi .rel-gi-c{font-size:13px;color:var(--mid)}',
  '.rel-gi .rel-gi-c b{font-family:var(--num);font-variant-numeric:tabular-nums;font-size:22px;font-weight:500;color:var(--ink);margin-right:5px}',
  '.rel-gnav{display:flex;align-items:center;justify-content:center;gap:12px;margin:6px 0 2px}',
  '.rel-gnav .rel-gat{font-family:var(--num);font-size:12.5px;color:var(--dim);min-width:60px;text-align:center}',
  '.rel-gsum{font-size:13px;color:var(--dim);text-align:center;margin:4px 0 4px}',
  '.rel-gsum b{color:var(--ink);font-weight:500}',
  '.rel-ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;',
  ' stroke-linejoin:round;flex:0 0 auto}',
  /* PAUSE, END AND THE CANCEL CROSS ARE 44 TALL AND AT LEAST 44 WIDE, ON EVERY
     PHASE. They rendered blank on the welcome and the opening, measured 0 by
     0: this sheet was only appended by the run phase, so the icon had no size
     until the first line of the list, and a person who opened a release and
     wanted out had nothing to press. relRender appends it first now, whichever
     phase it draws. The label is words beside the mark, because a ring with a
     square in it is not a word a person has been told means End. */
  '.rel-voice-box{min-width:175px;max-width:100%;flex:1 1 240px}',
  '.rel-voice-tools{display:flex;align-items:end;flex-wrap:wrap;gap:10px;margin:10px 0 2px}',
  '.rel-voice-field{display:flex;flex:1 1 115px;flex-direction:column;gap:5px;min-width:0;font-size:11px;font-weight:600;letter-spacing:.03em;color:var(--dim)}',
  '.rel-voice-field select{width:100%;min-height:44px;padding:9px 32px 9px 12px;border:1px solid var(--edge);border-radius:var(--r-xs);background:var(--panel-2);color:var(--ink);font:500 14px var(--sans);cursor:pointer;box-shadow:inset 0 1px rgba(255,255,255,.06)}',
  '.rel-voice-field select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
  '.rel-act .rel-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;',
  ' min-width:44px;min-height:44px;padding:0 16px}',
  /* ============================================================
     THE TWO MINUTES, ON THE SAME GROUND, round QH: "I think the two
     minute cooldown goes here as well ... And then it takes you to your
     congratulations screen." The closing lines roll on the same column
     the list rolled on, and the clock is one large ring that empties.
     It moves once a second and eases into each new place on the context
     duration, so at rest it ticks like a slow pulse, sixty a minute, which
     is the one motion on a screen whose whole instruction is to stay
     still. Reduced motion takes the place and not the ease.
     ============================================================ */
  '.rel-cl{display:flex;flex-direction:column;align-items:center;gap:6px;margin:10px 0 6px;min-height:150px;justify-content:center}',
  '.rel-cl .rel-cl-i{max-width:520px;font-size:15px;line-height:1.5;font-weight:var(--w-light);color:var(--ink);opacity:.05;transform:scale(.9);',
  ' transition:opacity var(--t-element) var(--ease-out),transform var(--t-element) var(--ease-out)}',
  '.rel-cl .rel-cl-i[data-d="0"]{opacity:1;transform:none;font-size:22px}',
  '.rel-cl .rel-cl-i[data-d="1"]{opacity:.46;transform:scale(.95)}',
  '.rel-cl .rel-cl-i[data-d="2"]{opacity:.16;transform:scale(.91)}',
  '.rel-cl .rel-speak{margin:0;min-height:0}',
  '.rel-sd{position:relative}',
  '.rel-sd svg{display:block}',
  '.rel-sd #relsetd{transition:stroke-dashoffset var(--t-context) var(--ease-out)}',
  '.rel-sd .rel-sd-c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}',
  '.rel-sd .rel-sd-c span{font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--dim)}',
  '.rel-sd .rel-sd-c b{font-family:var(--num);font-variant-numeric:tabular-nums;color:var(--ink)}',
  /* A PHONE GETS ITS WIDTH BACK, not height. The running card pads 44 a side
     for strips 30 wide, so the list takes the 12 pixels of gutter between
     them, the rows set a size down, and the number column and the word Heavy
     give their room to the line: the ring stays, and the hint under the list
     says what it does. */
  /* and the groups take less height on a phone than on a desk, because Run
     release sits under them and has to stay on the first screen */
  '@media (max-width:520px){.rel-cr{--ch:min(330px,42vh)}.rel-cr .rel-cr-l{margin:0 -12px;--hh:29px}',
  ' .rel-gc{--gh:min(250px,31vh)}',
  ' .rel-cr .rel-cr-h{padding:5px 10px}',
  ' .rel-cr .rel-cr-i{font-size:17px;grid-template-columns:20px 1fr 20px;gap:6px;padding:8px 2px}',
  ' .rel-cr .rel-cr-n{visibility:hidden}',
  ' .rel-cr .rel-cr-i[data-d="0"] .rel-cr-hv{display:none}',
  ' .rel-pr b{font-size:16px}',
  ' .rel-gi .rel-gi-t{font-size:18px}',
  ' .rel-cl .rel-cl-i[data-d="0"]{font-size:19px}}',
  '@media (prefers-reduced-motion:reduce){.rel-cr .rel-cr-i,.rel-gc .rel-gi,.rel-cl .rel-cl-i,.rel-sd #relsetd{transition:none}',
  ' .rel-pr.in,.rel-card[data-ph="opening"] .rel-stage>.rel-speak{animation:none}}',
  /* WHAT CHANGED. Five answers in one pressed group that wraps, so at 390 they
     fold onto two rows inside the card rather than running out of it. */
  '.rel-ask{margin:14px 0 8px;text-align:left}',
  '.rel-ask .seg{flex-wrap:wrap;flex:1 1 auto;margin:6px 0}',
  '.rel-ask .seg button{flex:1 1 auto}',
  '.rel-ask .rel-act{justify-content:flex-start;margin-top:4px}',
  /* ============================================================
     THE WHOLE SCREEN, round QM. See NO FRAME, THE WHOLE SCREEN above
     relStepNow for the account; these are its numbers.
     ============================================================ */
  '@property --rc{syntax:"<color>";inherits:false;initial-value:transparent}',
  /* #rel lives inside .app, so it takes its visibility back; everything else
     in the app stops painting while the release is up */
  'body.rel-on #rel{visibility:visible}',
  '.rel-card.rel-fs,.rel-card.rel-fs.rel-running{position:absolute;inset:0;width:auto;max-height:none;padding:0;border:0;',
  ' border-radius:0;box-shadow:none;background:transparent;overflow:hidden;display:flex;flex-direction:column;text-align:center}',
  '.rel-fs>*{position:relative;z-index:1}',
  /* the far layer, the seat's light on the ground and the edges falling away */
  '.rel-fs>.rel-far{position:absolute;inset:-12%;z-index:0;pointer-events:none;',
  ' background:radial-gradient(52% 42% at 50% 40%,color-mix(in srgb,var(--rc) 14%,transparent) 0,transparent 72%),',
  '  radial-gradient(34% 44% at 10% 58%,color-mix(in srgb,var(--rc) 6%,transparent) 0,transparent 72%),',
  '  radial-gradient(34% 44% at 90% 58%,color-mix(in srgb,var(--rc) 6%,transparent) 0,transparent 72%),',
  '  radial-gradient(70% 46% at 50% 112%,color-mix(in srgb,var(--accent) 7%,transparent) 0,transparent 72%);',
  ' transition:--rc var(--t-context) var(--ease-out);animation:relBreath 2.1s var(--ease-breath) infinite alternate}',
  '.rel-fs::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;',
  ' background:radial-gradient(120% 96% at 50% 46%,transparent 55%,color-mix(in srgb,var(--sunk) 72%,transparent) 100%)}',
  '@keyframes relBreath{from{opacity:.82}to{opacity:1}}',
  /* six breaths a minute through the two minutes: five seconds each way */
  '.rel-fs.rel-resting>.rel-far{animation-duration:5s}',
  /* ---- the top: the word, the rail, the way out ---- */
  '.rel-top{flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:64px;padding:0 24px}',
  '.rel-word{justify-self:start;font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--mid)}',
  /* ON THE LIST THE WORD IS SAID THREE TIMES IN SEVENTY PIXELS, round QR: here,
     as the rail's own step word beside it, and over the prompt. The rail's
     word and the prompt's stay, because they change and this does not. Hidden
     and not removed, so the rail stays on the centre of its grid. A phone
     already drops it on every phase, see the 520 rule. */
  '.rel-running .rel-word{visibility:hidden}',
  '.rel-topr{justify-self:end;display:flex;align-items:center;min-width:44px;min-height:44px}',
  '.rel-rail{display:flex;align-items:center;gap:14px}',
  '.rel-trk{position:relative;width:min(232px,34vw);height:12px;display:flex;align-items:center;justify-content:space-between}',
  '.rel-trk::before{content:"";position:absolute;left:3px;right:3px;top:50%;height:1px;background:color-mix(in srgb,var(--ink) 16%,transparent)}',
  '.rel-fill{position:absolute;left:3px;right:3px;top:50%;height:1px;margin-top:-.5px;background:var(--accent);',
  ' transform-origin:0 50%;transform:scaleX(var(--p,0));transition:transform var(--t-context) var(--ease-out)}',
  '.rel-dot{position:relative;z-index:1;display:block;width:7px;height:7px;border-radius:50%;',
  ' background:color-mix(in srgb,var(--ink) 24%,var(--bg));',
  ' transition:background var(--t-surface) var(--ease-out),transform var(--t-surface) var(--ease-land),box-shadow var(--t-surface) var(--ease-out)}',
  '.rel-dot.past{background:var(--accent)}',
  '.rel-dot.on{background:var(--accent);transform:scale(1.5);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent)}',
  '.rel-topr .rel-x{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:0;',
  ' border-radius:50%;background:transparent;color:var(--mid);cursor:pointer;',
  ' transition:background var(--t-micro) var(--ease-out),color var(--t-micro) var(--ease-out)}',
  '.rel-topr .rel-x:hover,.rel-topr .rel-x:focus-visible{background:var(--sunk);color:var(--ink);outline:none}',
  '.rel-topr .rel-x .rel-ic{width:24px;height:24px}',
  /* THE BANK PICK, round QQ: the count and its two presses on one centred row
     under the list, the label over the figure the way every figure here reads */
  '.rel-cr .rel-bk{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 12px}',
  '.rel-cr .rel-bk .rel-b{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 16px}',
  '.rel-cr .rel-bk .rel-b:disabled{opacity:.45;cursor:default}',
  /* a submitted line keeps the filled mark and reads Banked */
  '.rel-cr .rel-cr-i[data-kept] .rel-cr-hv{font-weight:700}',
  /* A BOOKMARKED LINE, round QQ: a small outline bookmark in the row's left
     gutter, which stays visible at 390 where the number column hides */
  '.rel-cr .rel-cr-i[data-book]::before{content:"";position:absolute;left:6px;top:50%;width:8px;height:12px;margin-top:-6px;',
  ' background:var(--accent);clip-path:polygon(0 0,100% 0,100% 100%,50% 72%,0 100%);pointer-events:none}',
  '.rel-b[aria-pressed="true"] .rel-ic-bk{fill:currentColor}',
  '.rel-res .rel-gi-a{display:flex;flex-wrap:wrap;justify-content:center;row-gap:2px;font-size:14px;font-weight:500;line-height:1.5}',
  '.rel-res .rel-gi-a i{font-style:normal;color:var(--dim);margin:0 6px}',
  /* ---- the prompt, pinned between the rail and what scrolls ---- */
  '.rel-fs>.rel-pr{flex:none;width:100%;max-width:820px;margin:0 auto;padding:0 24px 8px;min-height:0}',
  /* THE PROMPT HOLDS ITS HEIGHT. At the turn into the reframe the six
     channels, two lines, become "I know", one, and everything under the
     prompt jumped up fifty pixels in one frame, measured at 35ms into the
     turn at 390. Two lines are reserved and the words sit on their middle,
     so the turn changes the words and nothing else moves. */
  '.rel-fs>.rel-pr b{font-size:clamp(17px,1.5vw,22px);min-height:3em;display:flex;align-items:center;justify-content:center}',
  '.rel-fs>.rel-pr.ref span{color:var(--au)}',
  /* ---- what scrolls, and the controls pinned under it ---- */
  '.rel-scroll{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;',
  ' padding:4px 24px 28px;display:flex;flex-direction:column;align-items:center}',
  '.rel-scroll>*{width:100%;max-width:720px;flex:none}',
  '.rel-scroll>.rel-mid{max-width:1160px}',
  /* SEE THE TIERS, LAST AND SMALL, 17 October: a text press after Close on the
     empty card, at the tap floor however small its words */
  '.rel-lk{background:none;border:0;color:var(--dim);font:inherit;font-size:13px;text-decoration:underline;',
  ' text-underline-offset:3px;min-height:var(--tap);min-width:var(--tap);padding:0 10px;cursor:pointer}',
  '.rel-lk:hover{color:var(--ink)}',
  /* THE STORAGE LINE SITS OVER THE FOOT, 17 October. #keepline (ui/keep.js)
     stands at z-index 94 above this card's 90 and reserves its room as
     --keep-h for the app, not for this card, so a guest who had just saved a
     story met the card with Run release, and on the empty card Rerun these,
     under "Your record is kept only in this browser". The setup's foot takes
     the room too. Only the setup's: on the running screen the room comes out
     of the readings, which tests/release-screen.js holds above the controls
     at 1600 by 1000, so the run's foot is left as it was and named in the
     review of this change rather than moved here. */
  'html.keep-on .rel .rel-card[data-ph="setup"] .rel-foot.rel-act{padding-bottom:calc(var(--keep-h) + 4px)}',
  '.rel-foot.rel-act{flex:none;display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;margin:0;',
  ' padding:12px 24px calc(20px + env(safe-area-inset-bottom,0px));background:linear-gradient(to top,var(--bg) 62%,transparent)}',
  '.rel-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:min(52vh,500px)}',
  '.rel-fs .rel-human,.rel-fs .rel-stage>.rel-speak{font-size:clamp(22px,2.1vw,30px);line-height:1.5;margin:22px auto;',
  ' min-height:0;max-width:680px;color:var(--ink);font-weight:var(--w-light);text-wrap:balance}',
  '.rel-ready .rel-rd{list-style:none;padding:0;display:flex;flex-direction:column}',
  '.rel-ready .rel-rd li{display:grid;grid-template-columns:28px minmax(0,1fr);align-items:center;column-gap:16px;',
  ' font-size:18px;line-height:1.45;color:var(--ink);text-align:left}',
  '.rel-bankbox{position:relative;height:0;align-self:stretch}',
  '.rel-bankline{position:absolute;top:16px;left:0;right:0;margin:0 auto;max-width:460px;font-size:14px;line-height:1.4;color:var(--mid);text-align:center}',
  /* a phone's card scrolls and Begin lies over its foot: there the line takes
     its own room, or Begin covered its second half */
  '@media (max-width:719px){.rel-bankbox{height:auto}.rel-bankline{position:static;margin:16px auto 0}}',
  '.rel-qrrest.rel-stage{min-height:0;margin-top:8px}',
  /* ---- the list with a side of the nerve either side of it ---- */
  '.rel-mid{display:grid;grid-template-columns:minmax(140px,210px) minmax(0,660px) minmax(140px,210px);',
  ' justify-content:center;align-items:center;column-gap:clamp(16px,3vw,52px)}',
  '.rel-mid>.rel-cr{min-width:0}',
  /* the Quick Release session (relReviewedOpen) has one list and no sides,
     so it takes the list's own column and not the three of .rel-mid */
  /* the list takes the ordinary run's own width (the approved shell); the screen reader's line is out of sight */
  '.rel-qr #relqrsay{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
  '.rel-qr .rel-qrend{max-width:540px;margin:24px auto 12px;text-align:center;font-size:18px;line-height:1.5;color:var(--ink)}',
  /* the host paints the ordinary list whole, the heavy marks and the bank's
     Submit and Recycle with it. Nothing binds them in this session (heavy
     marks go to the record with the settlement), so the bank's Submit is not
     drawn, and the mark column shows only on a line that was banked; it keeps
     its width either way so the line stays on the centre */
  '.rel-qr .rel-bk{display:none}',
  '.rel-qr .rel-cr-i[aria-pressed="false"] .rel-cr-m{visibility:hidden}',
  /* THE READINGS CLEAR THE CONTROLS, round QR. At 1600 by 1000 the list took
     400 pixels and the row of readings under it sat at 886 to 939 with the
     pinned controls from 924, so the numbers he reads for change, DQ and
     Down, were cut through their middle on the first screen. Forty pixels
     off the list, which still shows the line, two either side and the far
     fade, and the row ends above the controls. */
  /* THE HEADINGS SCROLL WITH THEIR BLOCK on the full screen. Pinned, each
     needed an opaque band to hide the rows passing under it, and on the
     breathing ground that band read as a dark box laid over the light, the
     frame he asked to lose. The block is named by the lit side and the scrub
     now, so the heading can travel with its rows and the top edge is a plain
     feather like the bottom. */
  '.rel-fs .rel-cr .rel-cr-h{position:static;background:transparent}',
  '.rel-fs .rel-cr .rel-cr-l{--hh:0px}',
  /* the channel block's heading, heard and not drawn, round QR, see relCar */
  '.rel-fs .rel-cr .rel-cr-h.rel-cr-hx{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
  '.rel-lr{display:flex;flex-direction:column;gap:16px;opacity:.5;transition:opacity var(--t-surface) var(--ease-out)}',
  '.rel-lr.on{opacity:1}',
  '.rel-lr-L{align-items:flex-end;text-align:right}.rel-lr-R{align-items:flex-start;text-align:left}',
  '.rel-lr-h{font-size:12px;font-weight:600;letter-spacing:.06em;color:var(--dim);transition:color var(--t-surface) var(--ease-out)}',
  '.rel-lr.on .rel-lr-h{color:var(--accent)}.rel-lr.on.ref .rel-lr-h{color:var(--au)}',
  '.rel-lr-m{display:flex;flex-direction:column;gap:3px;width:100%}',
  '.rel-lr-L .rel-lr-m{align-items:flex-end}.rel-lr-R .rel-lr-m{align-items:flex-start}',
  '.rel-lr-l{font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--dim)}',
  '.rel-lr-n{font-family:var(--num);font-variant-numeric:tabular-nums;font-size:26px;font-weight:var(--w-text);line-height:1.1;color:var(--ink)}',
  /* the bars grow outward from the list, so the two sides open like a pair */
  '.rel-lr-b{display:block;width:100%;height:3px;border-radius:2px;overflow:hidden;background:color-mix(in srgb,var(--ink) 10%,transparent)}',
  '.rel-lr-b i{display:block;height:100%;background:var(--accent);transform:scaleX(var(--p,0));',
  ' transition:transform var(--t-element) var(--ease-out)}',
  '.rel-lr-m.m-ref .rel-lr-b i{background:var(--au)}',
  '.rel-lr-L .rel-lr-b i{transform-origin:100% 50%}.rel-lr-R .rel-lr-b i{transform-origin:0 50%}',
  /* ---- the switches, one grid on one 16 rhythm, 6 December ----
     It was a centred flex row that wrapped wherever the words ran out, so
     every row had its own left edge and its own gap (2 down, 30 across, 10
     in the tools, 18 above). One column the width of the story above it
     (720, .rel-gi), 16 between every row, 24 between the two columns, every
     switch row 44 tall with its name left and its switch right. The sliders
     are 44 tall like the select beside them so the three controls share a
     bottom edge and their labels share a baseline. */
  '.rel-sws{display:grid;grid-template-columns:minmax(0,1fr);row-gap:16px;width:100%;max-width:720px;margin:24px auto 0}',
  '.rel-sws>.rel-voice-box{min-width:0;max-width:none}',
  '.rel-fs .rel-sws .ac-tog,.rel-fs .rel-sws .ac-tog+.ac-tog{margin:0;padding:0;border:0;min-height:44px;gap:12px;text-align:left}',
  '.rel-sws .rel-voice-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 24px;margin:16px 0 0}',
  /* one column a slider, equal, since the Frequency model select left the
     row: three tracks under two sliders was a third of the row empty */
  '.rel-sws .rel-aud{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin:0}',
  '.rel-sws .rel-voice-field{align-items:stretch;text-align:left}',
  '.rel-sws .rel-voice-field input[type=range]{width:100%;height:44px;margin:0}',
  '.rel-tg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 24px}',
  '.rel-tg>.ac-tog:last-child:nth-child(odd){grid-column:1/-1}',
  /* the tone's hertz sits beside its name, so a row with a note is the same
     44 as the row without one beside it */
  '.rel-tg .ac-rl em{display:inline;margin:0 0 0 10px}',
  /* ---- the setup's toggle on the centre line ---- */
  '.rel-fs .rel-hdt{display:flex;justify-content:center;margin:4px 0 2px}',
  '.rel-fs .rel-gc{--gh:clamp(220px,calc(100dvh - 540px),400px)}',
  /* ---- the setup's four fields, on the switches' own grid, 6 December ----
     They sat as a centred 494 wide strip over a 720 wide block of switches,
     so the screen had two left edges a hand apart, and Left and right stood
     50 tall beside two 44 tall boxes. Equal columns across the same 720, the
     same 24 between them, every control 44 tall and the full width of its
     column. A phone takes them two by two, since three quick picks in a
     quarter of 362 fall under the tap floor. */
  '.rel-fs .rel-fields{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:16px 24px;width:100%;max-width:720px;margin:24px auto 0}',
  '.rel-fs .rel-fields .rel-field{align-items:stretch;min-width:0}',
  '.rel-fs .rel-fields .rel-field input,.rel-fs .rel-fields .rel-time{width:100%;min-width:0;height:44px;box-sizing:border-box}',
  '.rel-fs .rel-fields .seg{display:flex;width:100%;height:44px;padding:0;box-sizing:border-box}',
  '.rel-fs .rel-fields .seg button{flex:1 1 0;min-width:44px;min-height:0;height:100%}',
  '@media (max-width:520px){.rel-fs .rel-fields{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr))}}',
  /* ---- the results ---- */
  '.rel-res{display:flex;flex-direction:column;align-items:center;gap:4px;max-width:720px;margin:0 auto}',
  '.rel-rs{width:100%;margin:20px 0 2px;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--ink) 9%,transparent)}',
  '.rel-rs-h{margin:0 0 12px;font-size:11.5px;font-weight:600;letter-spacing:.06em;color:var(--dim);text-align:center}',
  '.rel-rs-s{max-width:540px;margin:12px auto 0;font-size:13px;line-height:1.6;color:var(--dim)}',
  '.rel-rs-c{color:var(--mid)}',
  '.rel-rs-row,.rel-lrw{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(20px,6vw,72px)}',
  '.rel-lrw .rel-lr{opacity:1}',
  '.rel-rs-f{display:flex;flex-direction:column;align-items:center;gap:2px}',
  '.rel-rs-l{font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--dim)}',
  '.rel-rs-n{font-family:var(--num);font-variant-numeric:tabular-nums;font-size:34px;font-weight:var(--w-text);line-height:1.1;color:var(--ink)}',
  '.rel-rs-u{font-size:13px;color:var(--mid)}.rel-rs-w{font-size:12px;color:var(--dim)}',
  '.rel-seats{display:flex;flex-direction:column;gap:6px;max-width:440px;margin:14px auto 0}',
  '.rel-seat{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:baseline;padding:9px 14px;text-align:left;',
  ' border-radius:var(--r-s);background:color-mix(in srgb,var(--c) 8%,transparent)}',
  '.rel-seat b{font-weight:600;color:var(--c)}',
  '.rel-seat-w{font-family:var(--num);font-variant-numeric:tabular-nums;color:var(--ink)}.rel-seat-w i{font-style:normal;color:var(--dim)}',
  '.rel-seat-p{grid-column:1/-1;font-size:12px;color:var(--dim)}',
  '.rel-why{max-width:560px;margin:12px auto}.rel-why .rel-gi-a{justify-content:center;margin-top:6px}',
  '.rel-why-t{font-size:16px;line-height:1.5;font-weight:var(--w-light);color:var(--ink);text-wrap:balance}',
  '.rel-why-t em{display:block;margin-top:2px;font-style:normal;font-size:12px;color:var(--dim)}',
  '.rel-res .rel-ask{width:100%;text-align:center}.rel-res .rel-ask .seg{justify-content:center}',
  '.rel-res .rel-ask .rel-act{justify-content:center}',
  '.rel-rs-d .rel-log{text-align:left}',
  /* the hit controls sit on their own line under the pattern, so the row's
     three columns keep their widths at 390 */
  '.rel-row.rel-rh .seg{grid-column:1/-1;justify-self:start}',
  '.rel-row.rel-rh-off>span,.rel-row.rel-rh-off>em{opacity:.55}',
  /* the row the microphone is listening for, outlined in the accent and
     never filled, the house rule for a mark that is a state and not a value */
  '.rel-row.rel-hv-on{outline:1.5px solid var(--accent);outline-offset:3px;border-radius:var(--r-s)}',
  '.rel-hv{display:flex;align-items:center;gap:12px;margin:0 0 17px}',
  '.rel-hv-b{flex:none;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;cursor:pointer;',
  ' background:transparent;border:1.5px solid var(--edge);color:var(--ink)}',
  '.rel-hv-b svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
  '.rel-hv-b[aria-pressed="true"]{border-color:var(--accent);color:var(--accent)}',
  '.rel-hv-s{font-size:13.5px;color:var(--dim)}',
  /* A MARK EARNED LANDS LAST AND LANDS ONCE: after the headline has settled,
     out of rest with one overshoot, the landing curve. It is shown only when
     the ladder reads a mark it did not read before the run, so it is rare,
     and a rare thing may arrive with weight. */
  '.rel-mark{display:flex;align-items:center;gap:14px;max-width:480px;margin:12px auto 2px;padding:12px 18px;text-align:left;',
  ' border-radius:var(--r);border:1px solid color-mix(in srgb,var(--c) 55%,transparent);',
  ' background:color-mix(in srgb,var(--c) 7%,transparent);animation:relMarkIn var(--t-context) var(--ease-land) .36s both}',
  '@keyframes relMarkIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}',
  '.rel-mark-i{width:34px;height:34px;flex:none;fill:none;stroke:var(--c);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
  '.rel-mark-pic{width:56px;height:56px;flex:none;border-radius:50%}',
  '.rel-mark-k{display:block;font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--c)}',
  '.rel-mark b{display:block;font-size:18px;font-weight:600;color:var(--ink)}',
  '.rel-mark em{display:block;font-style:normal;font-size:13px;line-height:1.5;color:var(--mid)}',
  /* the results arrive as one story, top down, a sibling every 62ms */
  '.rel-res-in>*{animation:relUp var(--t-enter) var(--ease-enter) both}',
  '.rel-res-in>:nth-child(2){animation-delay:62ms}.rel-res-in>:nth-child(3){animation-delay:124ms}',
  '.rel-res-in>:nth-child(4){animation-delay:186ms}.rel-res-in>:nth-child(5){animation-delay:248ms}',
  '.rel-res-in>:nth-child(n+6){animation-delay:310ms}',
  '.rel-res-in>.rel-mark{animation:relMarkIn var(--t-context) var(--ease-land) .36s both}',
  '.rel-res:not(.rel-res-in) .rel-mark{animation:none}',
  '@keyframes relUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
  /* ---- a phone: the two sides sit side by side under the list ---- */
  '@media (max-width:760px){.rel-mid{grid-template-columns:1fr 1fr;column-gap:20px;row-gap:14px}',
  ' .rel-mid>.rel-cr{grid-column:1/-1;order:-1}',
  ' .rel-lr{gap:10px;opacity:.6}.rel-lr-n{font-size:22px}}',
  /* a phone drops the word, which the rail's own step word says again, and
     gives the rail the left and the clock or the cross the right */
  '@media (max-width:520px){.rel-top{height:52px;padding:0 12px 0 16px;grid-template-columns:1fr auto;column-gap:10px}',
  ' .rel-rail{justify-self:start;gap:10px}.rel-trk{width:min(150px,38vw)}',
  ' .rel-fs>.rel-pr{padding:0 14px 6px}.rel-scroll{padding:2px 14px 24px}',
  ' .rel-word{display:none}',
  ' .rel-fs .rel-cr{--ch:clamp(200px,calc(100dvh - 480px),380px)}',
  ' .rel-fs .rel-gc{--gh:clamp(200px,calc(100dvh - 600px),300px)}',
  ' .rel-foot.rel-act{padding:10px 12px calc(14px + env(safe-area-inset-bottom,0px));gap:8px}',
  /* a phone stacks the switches one to a row, since two names and two
     switches do not fit 362 without the longer name wrapping */
  ' .rel-tg{grid-template-columns:minmax(0,1fr)}',
  ' .rel-rs-n{font-size:28px}}',
  '@media (prefers-reduced-motion:reduce){.rel-fs>.rel-far{animation:none;transition:none}',
  ' .rel-fill,.rel-dot,.rel-lr,.rel-lr-b i,.rel-cr .rel-cr-i{transition:none}',
  ' .rel-res-in>*,.rel-res-in>.rel-mark,.rel-mark{animation:none}}'].join('\n')+relPopCss();
 document.head.appendChild(st);}
function relCar(sp,reviewedStep){
 var reviewed=arguments.length>1;
 var rows='<div class="rel-cr-pad" aria-hidden="true"></div>', i, p;
 for(i=sp.a0;i<sp.a1;i++){
  var at=relAt(i); if(!at||!at.n){if(reviewed)return null;continue;}
  var nm=relBucket(at.ch), col=seatCol(at.n.b);
  /* ONE WRAPPER A BLOCK, round QM, so a heading travels with its own block.
     THE HEADING IS FOR A SCREEN READER ONLY NOW, round QR. Drawn, it read
     "Release, left channel · feminine", the words round LY struck by name
     ("get rid of the text saying release left channel, feminine,
     parasympathetic"), and at 1600 it sat sliced under the top feather of
     the list, a ghost line between the prompt and the script it introduces.
     The eye has the half from the prompt's own word and the side from the
     lit side panel and the scrub; a screen reader, which has neither, still
     hears the half and the side at the top of every block. The pole is not
     said: it was the word he struck. */
  rows+='<div class="rel-cr-blk"><div class="rel-cr-h rel-cr-hx">'+esc(nm)+'</div>';
  for(p=0;p<RUN.dose;p++){
   var st=reviewed?relStepAt(at,p,reviewedStep):relStepAt(at,p);
   if(reviewed&&!st)return null;
   rows+=relRow(i+':'+p,p+1,st.text,col,st.ai,st.aitip);}
  rows+='</div>';}
 /* THE FOOT. The next address's first line is a row like any other and can
    be marked; the closing is shown and is not the list, so it is not. The
    next address is in its own seat's colour, which is how the eye sees the
    address change before it reads the heading. */
 var hasNext=sp.a1<(RUN.plan||[]).length;
 var nx=hasNext?(reviewed?relStepAt(relAt(sp.a1),0,reviewedStep):relStepAt(relAt(sp.a1),0)):null;
 if(reviewed&&hasNext&&!nx)return null;
 rows+=nx
  ?'<div class="rel-cr-blk"><div class="rel-cr-h">Next address, '+esc(relName(nx.at.n))+'</div>'+relRow(sp.a1+':0',1,nx.text,seatCol(nx.at.n.b),nx.ai,nx.aitip)+'</div>'
  :'<div class="rel-cr-blk"><div class="rel-cr-h">After the list</div>'
   +'<div class="rel-cr-i rel-cr-end" data-relh="end"><span class="rel-cr-n"></span>'
   +'<span class="rel-cr-t">'+esc(COOLING[0])+'</span><span></span></div></div>';
 rows+='<div class="rel-cr-pad" aria-hidden="true"></div>';
 /* the region is focusable so the arrow keys scroll it, and it is not
    aria-live: it changes on every line and would talk over the voice */
 /* THE MAP, THE TWO COLUMNS, IS GONE. Round LY, his words: "get rid of left
    feminine, right masculine, those two columns, release and reframe, those
    are unnecessary." The strips already carry the side, in colour and in the
    words on them. */
 return '<div class="rel-cr" id="relcar" data-span="'+esc(sp.key)+'">'
  +'<div class="rel-cr-l" id="relcarl" tabindex="0" role="region" aria-label="The list">'+rows+'</div>'
  /* THE SCRUB, BACK, NOW AND FORWARD, AND THE HINT ARE GONE, 1 December. His
     words, over a screenshot of this screen struck in red: the Release and
     Reframe bar repeats the stepper already at the top of the screen, and of
     the three buttons under it, "I don't know what those buttons beneath them
     do, so let's remove that." The swipe instruction under the bank is the
     how-to the 27 November ruling takes off every surface. The list still
     scrolls by finger, wheel and keyboard, and it goes back to the line being
     said on its own once the hand is off it (relCarLook), which is what Now
     did. */
  +relBankHtml()+'</div>';}
/* one line of the list. data-pile carries which pile a heavy mark is in, so
   the sheet can tint it and the word beside the ring can say it. col is the
   seat's colour, round QR, "it's the color of the chakra being": the line is
   set in the colour of the seat it is said at, the same seatCol the plate,
   the room's light and the results already use, so a theme moves it with
   them. */
/* ai: the line is off a card Source AI composed (the Surprise card, engine/
   data/cards.js), or one the generator built past the printed lines, so it
   wears the one mark and the src-ai treatment, the 15 November ruling. tip
   is what that mark says, the generator's own where it wrote the line. The treatment keeps the seat's colour (head.html). The
   row is a button, so the mark inside it takes no focus of its own: hover
   reads its tip, and its label opens the row's name for a screen reader. */
function relRow(k,num,text,col,ai,tip){
 var v=RUN.heavy[k], pile=v?relPileOf(v):'';
 ai=!!ai&&typeof srcMark==='function';
 /* a line Source AI composed goes through the one door as a card, Stage 5:
    the person says it as their own. A held line is not drawn at all,
    because drawn without the mark it would be Source AI's words unmarked */
 if(ai&&!srcLineOk(text,{kind:'card'}))return '';
 return '<button type="button" class="rel-cr-i" data-relh="'+k+'" aria-pressed="'+!!v+'" title="Recycle: mark this line heavy"'+(pile?' data-pile="'+pile+'"':'')
  +(col?' style="--c:'+esc(col)+'"':'')
  +(v==='kept'?' data-kept="1"':'')+(RUN.books&&RUN.books[k]?' data-book="1"':'')+'>'
  +'<span class="rel-cr-n">'+num+'</span><span class="rel-cr-t'+(ai?' src-ai':'')+'">'+(ai?srcMark(tip||AXC_AI_TIP).replace(' tabindex="0"',''):'')+relLineHtml(text)+'</span>'
  +'<span class="rel-cr-m" aria-hidden="true"><i class="rel-cr-f"></i><span class="rel-cr-hv">'+(v?relPileWord(v):'Heavy')+'</span></span></button>';}
/* THE SCRUB IS GONE, 1 December (see relCar). It was round QM's rail of an
   address's four blocks under the list, and a range input over it. He struck
   it on the live screen as a second copy of the stepper at the top. */
/* ONE GLIDE, the list's own scroll on the arriving curve. The browser's
   smooth scroll has its own length and its own curve and neither is ours to
   set, so the list could not be timed against the steps it carries. This is
   the element duration's big brother, the surface duration, on a quintic
   out, which is the arriving curve's shape near enough to read as one. A
   wheel or a drag stops it, because the person has taken the list. */
var REL_GLIDE_MS=320;
function relGlide(L,top){
 top=Math.max(0,Math.min(Math.round(top),L.scrollHeight-L.clientHeight));
 if(L._gl){cancelAnimationFrame(L._gl); L._gl=0;}
 var from=L.scrollTop, d=top-from;
 if((typeof REDUCED!=='undefined'&&REDUCED)||Math.abs(d)<1||typeof requestAnimationFrame!=='function'){L.scrollTop=top;return;}
 var t0=0;
 function f(now){
  if(!t0)t0=now;
  var k=Math.min(1,(now-t0)/REL_GLIDE_MS), e=1-Math.pow(1-k,5);
  L.scrollTop=from+d*e;
  L._gl=k<1?requestAnimationFrame(f):0;}
 L._gl=requestAnimationFrame(f);}
function relScroll(L,top,smooth){
 if(smooth)relGlide(L,top);
 else {if(L._gl){cancelAnimationFrame(L._gl); L._gl=0;} L.scrollTop=Math.max(0,top);}}
/* the rows of a list, kept on the list, because the list is only rebuilt at
   a new address and a querySelectorAll per scroll frame is what this saves */
function relCarRows(L){return L._rows||(L._rows=[].slice.call(L.querySelectorAll('.rel-cr-i')));}
/* the row whose middle is nearest the middle of the list */
function relCarMid(L){
 var R=relCarRows(L), c=L.scrollTop+L.clientHeight/2, best=0, bd=1e9;
 for(var j=0;j<R.length;j++){var r=R[j], dd=Math.abs(r.offsetTop+r.offsetHeight/2-c);
  if(dd<bd){bd=dd;best=j;}}
 return best;}
/* THE GRADIENT. Two rows either side of the focus carry their step, every
   other row carries none and sits at the far step by the sheet's default,
   so a line change writes at most ten attributes and never two hundred. */
function relCarFocus(L,k){
 var R=relCarRows(L), o=L._f;
 if(o===k)return; L._f=k;
 var j;
 if(o!=null)for(j=o-2;j<=o+2;j++)if(R[j])R[j].removeAttribute('data-d');
 for(j=k-2;j<=k+2;j++)if(R[j])R[j].setAttribute('data-d',String(Math.abs(j-k)));
}
/* ONLY THE LIVE ROW CARRIES .rel-line. tests/design.js holds every line it
   finds there to what the voice said and reads the first as the line being
   said, and tests/functional.js reads it the same way. Two hundred rows all
   carrying it would make the top row of the list "the line being said" for a
   whole block. So the class moves with the live mark, and the card still has
   exactly one line being said, which is the one the voice is saying. */
function relCarSync(smooth){
 var car=document.getElementById('relcar'), L=document.getElementById('relcarl'); if(!car||!L)return;
 var now=RUN.idx+':'+RUN.pass, nx=relNextKey(), live=null;
 car.querySelectorAll('[data-relh]').forEach(function(r){
  var k=r.getAttribute('data-relh'), ip=k.split(':'), i=+ip[0], p=+ip[1];
  var on=(k===now), nxt=(k===nx), t=r.querySelector('.rel-cr-t'), n=r.querySelector('.rel-cr-n');
  r.classList.toggle('said',k!=='end'&&(i<RUN.idx||(i===RUN.idx&&p<RUN.pass)));
  r.classList.toggle('now',on); r.classList.toggle('next',nxt);
  if(on){r.setAttribute('aria-current','step'); live=r;} else r.removeAttribute('aria-current');
  if(t)t.classList.toggle('rel-line',on);
  /* NUMBERS THROUGHOUT, round QQ. His words: "Get rid of the now next." The
     column printed the pass number on every row but two, where it printed the
     words Now and Next, so one column carried two kinds of thing and the two
     rows a person most needs to place were the two without a number. Every
     row carries its number now. The live row is still told three ways that
     take no words: full ink on the centre, its number in the accent colour,
     and aria-current for a screen reader. */
  if(n)n.textContent=k==='end'?'':String(p+1);});
 relHeavyHint();
 /* TWO LINES, NEVER THREE, his 18 December ruling: the line being said steps down 24, 22, 20 until it sits on two. Measured on a hidden copy at the card's own text width, so a row is sized once and not as it scrolls to the centre. */
 car.querySelectorAll('.rel-cr-i').forEach(function(r){
  var t=r.querySelector('.rel-cr-t'); if(!t)return;
  var key=t.textContent; if(r._fk===key)return; r._fk=key;
  var m=document.createElement('div'), fs=24, cd=document.querySelector('#rel .rel-card');
  m.style.cssText='position:absolute;visibility:hidden;left:-9999px;top:0;width:'+Math.min(494,((cd&&cd.clientWidth)||798)-(cd&&cd.clientWidth<830?80:278))+'px;font:500 24px/1.3334 '+getComputedStyle(t).fontFamily+';text-align:center;text-wrap:balance';
  m.textContent=key; document.body.appendChild(m);
  while(fs>20&&m.offsetHeight>fs*1.3334*2.05){fs-=2; m.style.fontSize=fs+'px';}
  document.body.removeChild(m);
  if(fs<24)r.style.setProperty('--curfs',fs+'px'); else r.style.removeProperty('--curfs');});
 /* THE LIVE ROW ON THE CENTRE. It sat three tenths down so the line just
    said stayed above it and Next stayed whole under it; on a carousel the
    line said and the line coming are the two rows either side of the centre,
    and the spacers at both ends let the first line and the last sit there
    too. Looking never moves it: while the person holds the list the
    gradient follows their scroll and not the walker. */
 if(RUN.look||!live)return;
 relCarFocus(L,relCarRows(L).indexOf(live));
 relScroll(L,live.offsetTop+live.offsetHeight/2-L.clientHeight/2,smooth);}
/* BACK TO THE LINE BEING SAID, ON ITS OWN, 1 December. Now was the only way
   back once a hand had moved the list, and he struck Now with Back and
   Forward. So every touch of the list re-arms one timer, and when the hand
   has been off it for REL_LOOK_MS the list glides back to the live line,
   which is what pressing Now did. Long enough to read a line scrolled to and
   to Bookmark it, which marks the line on the centre while looking. */
var REL_LOOK_MS=6000;
function relCarLook(){
 var L=document.getElementById('relcarl');
 /* a hand on the list stops the glide where it is, so it never fights one */
 if(L&&L._gl){cancelAnimationFrame(L._gl); L._gl=0;}
 RUN.look=true;
 if(RUN._lookT)clearTimeout(RUN._lookT);
 RUN._lookT=setTimeout(function(){RUN._lookT=0;
  if(RUN.look&&RUN.phase==='run'){RUN.look=false; relCarSync(true);}},REL_LOOK_MS);}
/* bound once per list, on the list, because the list outlives the card
   around it for as long as the run stays on one address */
function relCarBind(){
 var car=document.getElementById('relcar'), L=document.getElementById('relcarl'); if(!car||!L)return;
 car.onclick=function(e){
  var t=e.target&&e.target.closest?e.target.closest('button'):null; if(!t||!car.contains(t))return;
  var k=t.getAttribute('data-relh');
  /* a swipe that just landed is not also a tap */
  if(k&&car._swiped){car._swiped=false; return;}
  if(k){ relMarkSet(k,RUN.heavy[k]?null:'bank',t); return; }
  if(t.id==='relbksub'){relBankSubmit(); return;}
  if(t.id==='relbkrec'){relBankRecycle(); return;}};
 /* what counts as the person moving the list: a wheel, a drag, a key, or a
    press on the scrollbar. Not the scroll event, which the list's own
    following fires too, and not a touch start, which is also how a row is
    marked. */
 L.addEventListener('wheel',relCarLook,{passive:true});
 L.addEventListener('touchmove',relCarLook,{passive:true});
 /* while the person holds the list the gradient follows their scroll, one
    measure a frame and only while they are looking */
 var raf=0;
 L.addEventListener('scroll',function(){
  if(!RUN.look||raf)return;
  raf=requestAnimationFrame(function(){raf=0; if(RUN.look)relCarFocus(L,relCarMid(L));});},{passive:true});
 /* space on a row presses the row; it only scrolls from the list itself.
    Left and Right on a row are the two swipes, so the piles are reachable
    without a finger. */
 L.onkeydown=function(e){
  var row=e.target&&e.target.closest?e.target.closest('[data-relh]'):null;
  if(row&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&row.getAttribute('data-relh')!=='end'){
   e.preventDefault(); relMarkSet(row.getAttribute('data-relh'),e.key==='ArrowRight'?'bank':'shadow',row); return;}
  if(/^(Arrow|Page|Home|End)/.test(e.key)||(e.key===' '&&e.target===L))relCarLook();};
 L.onpointerdown=function(e){if(e.target===L)relCarLook();};
 relSwipeBind(car,L);}
/* ============================================================
   THE SWIPE, as physics. A row follows the finger one to one while it is
   held, because a line under a thumb that lags reads as a line that is
   heavy in the wrong sense. Past 64 pixels, a fifth of a phone's width and
   past where a tap's drift ever reaches, letting go keeps the mark; short of
   it the row goes home. Either way it goes home on the landing curve over
   the element duration, a small overshoot so the row reads as released by
   the hand and not snapped back by the machine. The translate property and
   not transform, because transform carries the brightness step's scale and
   the two must not fight.

   Horizontal only: the row is touch-action pan-y, so a vertical drag is
   still the list scrolling and a horizontal one is ours. A drag that starts
   vertical is the list's for its whole length. Compositor only while held;
   the one paint is the pile's word appearing behind the row.
   ============================================================ */
var REL_SWIPE_PX=64;
function relSwipeBind(car,L){
 var S0=null;
 function home(r){
  r.classList.remove('sw-held'); r.style.translate=''; r.removeAttribute('data-sw');}
 L.addEventListener('pointerdown',function(e){
  var r=e.target&&e.target.closest?e.target.closest('.rel-cr-i[data-relh]'):null;
  if(!r||r.getAttribute('data-relh')==='end'||e.button>0)return;
  S0={r:r,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,dx:0};});
 L.addEventListener('pointermove',function(e){
  if(!S0||e.pointerId!==S0.id)return;
  var dx=e.clientX-S0.x, dy=e.clientY-S0.y;
  if(!S0.on){
   if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){S0=null;return;}
   if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.5)return;
   S0.on=true; relCarLook(); S0.r.classList.add('sw-held');
   try{S0.r.setPointerCapture(e.pointerId);}catch(x){}}
  S0.dx=dx;
  /* past the line the row slows, so the threshold is felt as a give */
  var a=Math.abs(dx), m=a>REL_SWIPE_PX?REL_SWIPE_PX+(a-REL_SWIPE_PX)*0.35:a;
  S0.r.style.translate=(dx<0?-m:m).toFixed(1)+'px 0';
  S0.r.setAttribute('data-sw',a>=REL_SWIPE_PX?(dx>0?'bank':'shadow'):(dx>0?'bank-near':'shadow-near'));});
 function up(e){
  if(!S0||e.pointerId!==S0.id)return;
  var s=S0; S0=null;
  if(!s.on)return;
  car._swiped=true; setTimeout(function(){car._swiped=false;},400);
  if(Math.abs(s.dx)>=REL_SWIPE_PX)relMarkSet(s.r.getAttribute('data-relh'),s.dx>0?'bank':'shadow',s.r);
  home(s.r);}
 L.addEventListener('pointerup',up);
 L.addEventListener('pointercancel',function(e){if(S0&&e.pointerId===S0.id){home(S0.r); S0=null;}});}
/* the scrub, bound once per list. input is the finger moving; the list jumps
   rather than glides under it, because a glide behind a moving finger is a
   list that is always late. */
/* ============================================================
   WHAT IS ABOUT TO BE RELEASED, GROUPED TWO WAYS, round QH.

   By story: each address picked is filed under the journal entry that
   put the most charge on it, read through the Field's own index of
   which entry reached which address (atomIndex in ui/wheel.js, the one
   parse of the journal the wheel already keeps), and under the entry the
   run was planned from when one was handed to relPick. An address no
   entry reached is filed under "Not from a story", never guessed into
   one.

   By seat: each address under its own seat, the word Imprints groups by,
   with the seat's own meaning sentence beside it from the gloss table,
   because a seat name with nothing beside it is the bare label the
   unpack ruling forbids. He said "chakra"; the product's one word for it
   is seat, and this keeps the one word.

   The count on each is patterns, the setup's own word for the dose: the
   release lines the plan will say at those addresses, read off the plan
   and never kept beside it, so an address the allowance cut off reads as
   not in this run rather than as a number it will not get. Both groupings
   are in the order the run will reach them.
   ============================================================ */
function relStoryOf(n){
 if(typeof S==='undefined'||S.who!==0||typeof atomIndex!=='function')return null;
 var L=(atomIndex()||{})[n.i]||[]; if(!L.length)return null;
 if(RUN.storyT){var m=L.filter(function(x){return x.t===RUN.storyT;})[0]; if(m)return m;}
 return L[0];}
function relClip(s,max){
 s=String(s||'').replace(/\s+/g,' ').trim(); if(s.length<=max)return s;
 var c=s.slice(0,max), sp=c.lastIndexOf(' ');
 return (sp>max*0.6?c.slice(0,sp):c).replace(/[\s,;:.]+$/,'')+'…';}
/* WHETHER THIS SCREEN IS THE MINI RELEASE A CARD PROMISED. A rerun pressed on
   it is a different run with its own plan, so it is not. */
function relMiniNow(){return !!RUN.mini&&!RUN.rerun;}
/* THE MINI RELEASE IS COUNTED IN THE CARD'S UNIT. A pattern here is one
   release line said, his "25 left and right", so the reframe half is left
   out and a hundred passes at one address read "200 patterns". The card one
   screen before counts lines, both halves, said once, and printed "4 lines"
   above a screen that printed 200 (M28). On the mini release every line of
   the plan is counted and called a line, so the two screens say one number in
   one word. Every other release counted the release half and called it
   patterns until 17 October, when the word went to the allowance alone (the
   allowance review): it counts the same thing and calls it lines now. */
function relGroups(mode){
 var per={}, dose=RUN.dose||0, G=[], by={}, all=relMiniNow();
 (RUN.plan||[]).forEach(function(k){var b=String(k).split(':');
  if(all||!/truth$/.test(b[1]||''))per[b[0]]=(per[b[0]]||0)+dose;});
 (RUN.queue||[]).forEach(function(n){
  var key, g;
  if(mode==='seat')key='s:'+n.b;
  else {var e=relStoryOf(n); key=e?'e:'+e.ei:'none';
   if(!by[key])by[key]={key:key,ei:e?e.ei:null,t:e?e.t:null,text:e?e.text:'',ns:[],pats:0};}
  g=by[key]||(by[key]={key:key,b:n.b,ns:[],pats:0});
  if(G.indexOf(g)<0)G.push(g);
  if(g.ns.indexOf(n)<0){g.ns.push(n); g.pats+=per[n.i]||0;}});
 return G;}
/* the words typed or said into Quick Release, when this run came from them */
function relTyped(){var t=String((RUN.qrReady&&RUN.qrReady.text)||'').trim(); return QR_UNSAID&&t===QR_UNSAID?'':t;}
function relDay(t){
 var d=new Date(t); if(isNaN(d.getTime()))return '';
 try{return d.toLocaleDateString('en-GB',{day:'numeric',month:'long'});}catch(e){return '';}}
function relGroupHtml(g,k){
 var t, s;
 if(g.b!=null&&g.ei===undefined){
  t='<span class="rel-gi-t" style="color:'+seatCol(g.b)+'">'+esc(g.b)+'</span>';
  s=(typeof unpSay==='function')?unpSay(g.b,'seat'):'';}
 else if(g.ei!=null){
  t='<span class="rel-gi-t">'+esc(relClip(g.text,140))+'</span>';
  s=relDay(g.t)?'Written '+esc(relDay(g.t)):'';}
 else {t='<span class="rel-gi-t">Not from a story</span>';
  s='Picked without a journal entry behind it.';}
 return '<button type="button" class="rel-gi" data-relgi="'+k+'">'+t
  +(s?'<span class="rel-gi-s">'+s+'</span>':'')
  +'<span class="rel-gi-a">'+g.ns.map(function(n){
    return '<span style="color:'+seatCol(n.b)+'">'+esc(relName(n))+'</span>';}).join('<i aria-hidden="true">·</i>')+'</span>'
  +'<span class="rel-gi-c">'+(g.pats?'<b>'+g.pats+'</b>'+(g.pats===1?'line':'lines'):'Not in this run')+'</span>'
  +'</button>';}
/* none says the card is empty, nothing new can open: the count line under the
   groups read "3 addresses, 0 lines" over a card that runs nothing, so it is
   left off there and the empty card's own sentence says why. */
function relSetupCar(none){
 var mode=RUN.grp==='seat'?'seat':'story', G=relGroups(mode);
 var pats=G.reduce(function(s,g){return s+g.pats;},0), q=RUN.queue||[];
 return '<div class="rel-gc" id="relgc" tabindex="0" role="region" aria-label="What this run will release, by '+(mode==='seat'?'point':'story')+'">'
  +'<div class="rel-gpad" aria-hidden="true"></div>'
  +G.map(relGroupHtml).join('')
  +'<div class="rel-gpad" aria-hidden="true"></div></div>'
  +(G.length>1?'<div class="rel-gnav"><span class="seg" role="group" aria-label="Move the groups">'
   +'<button type="button" id="relgup" aria-label="Back">'+relIc('up')+'</button>'
   +'<button type="button" id="relgdn" aria-label="Forward">'+relIc('down')+'</button></span>'
   +'<span class="rel-gat" id="relgat" aria-live="polite"></span></div>':'')
  +(none?'':'<div class="rel-gsum"><b>'+q.length+'</b>'+(q.length===1?' address, ':' addresses, ')
  +'<b>'+pats+'</b>'+(relMiniNow()
   ?(pats===1?' line':' lines')+'. Each line is said '+(RUN.dose===1?'once':RUN.dose+' times')+'.'
   /* "Each is one release line, said once." was printed here, a sentence
      about how the count is counted, the caption the 27 November ruling
      strikes; it is the tip on the word now, 5 December (rel:line) */
   :' '+unp('line',pats===1?'line':'lines','rel')+'.')+'</div>');}
/* which group sits on the centre, the gradient on it, and the count under it */
function relGcSync(G){
 var R=[].slice.call(G.querySelectorAll('.rel-gi')); if(!R.length)return;
 var c=G.scrollTop+G.clientHeight/2, k=0, bd=1e9;
 R.forEach(function(r,j){var dd=Math.abs(r.offsetTop+r.offsetHeight/2-c); if(dd<bd){bd=dd;k=j;}});
 RUN.gfocus=k;
 R.forEach(function(r,j){var d=Math.abs(j-k);
  if(d<=2)r.setAttribute('data-d',String(d)); else r.removeAttribute('data-d');
  if(d===0)r.setAttribute('aria-current','true'); else r.removeAttribute('aria-current');});
 var a=document.getElementById('relgat');
 if(a)a.textContent=(RUN.grp==='seat'?'Point ':'Story ')+(k+1)+' of '+R.length;}
function relGcTo(G,k,smooth){
 var R=G.querySelectorAll('.rel-gi'), r=R[Math.max(0,Math.min(R.length-1,k))]; if(!r)return;
 var top=r.offsetTop+r.offsetHeight/2-G.clientHeight/2;
 if(smooth&&G.scrollTo&&!(typeof REDUCED!=='undefined'&&REDUCED))G.scrollTo({top:top,behavior:'smooth'});
 else {G.scrollTop=top; relGcSync(G);}}
function relGcBind(){
 var G=document.getElementById('relgc'); if(!G)return;
 /* opened where the person last left it, at once and without a glide: a
    redraw for a new dose is not a move they made */
 relGcTo(G,RUN.gfocus||0,false);
 var raf=0;
 G.addEventListener('scroll',function(){ if(raf)return;
  raf=requestAnimationFrame(function(){raf=0; relGcSync(G);});},{passive:true});
 G.onclick=function(e){
  var t=e.target&&e.target.closest?e.target.closest('[data-relgi]'):null; if(!t)return;
  relGcTo(G,+t.getAttribute('data-relgi'),true);};
 G.onkeydown=function(e){
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
  e.preventDefault(); relGcTo(G,(RUN.gfocus||0)+(e.key==='ArrowDown'?1:-1),true);};
 var u=document.getElementById('relgup'), d=document.getElementById('relgdn');
 if(u)u.onclick=function(){relGcTo(G,(RUN.gfocus||0)-1,true);};
 if(d)d.onclick=function(){relGcTo(G,(RUN.gfocus||0)+1,true);};}
/* the two minutes, as one large ring that empties with the time left in its
   middle, and the run's own elapsed time under it, stopped where the list
   stopped. relSecond moves the ring by its id once a second and reads the
   ring's length off it, so the size is said once, here. */
function relSettle(){
 var left=relSettleLeft(), r=72, C=2*Math.PI*r, off=C*(1-left/REL_SETTLE_S);
 return '<div class="rel-sd"><svg viewBox="0 0 168 168" aria-hidden="true">'
  +'<g stroke="currentColor" stroke-opacity=".28" stroke-width="1">'+relTicks(77,81.5,84)+'</g>'
  +'<circle cx="84" cy="84" r="'+r+'" fill="none" stroke="var(--sunk)" stroke-width="3"/>'
  +'<circle id="relsetd" cx="84" cy="84" r="'+r+'" fill="none" stroke="var(--accent)" stroke-width="3" '
  +'stroke-linecap="round" transform="rotate(-90 84 84)" stroke-dasharray="'+C.toFixed(1)
  +'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg>'
  +'<div class="rel-sd-c"><b id="relset" role="timer" aria-label="Rest, time left">'+relMMSS(left)+'</b></div></div>';}
/* THE CLOSING ON THE COLUMN. Each closing line in the same four steps the
   list rolled on, the one being said on the centre, so the run does not
   change screens when the list ends: it keeps rolling, into his closing and
   the two minutes. Only the line being said carries .rel-speak, which is the
   class the gates hold to the voice. */
function relClosingCol(){
 var cur=Math.min(RUN.cool,COOLING.length-1);
 /* the rest draws only the last line of the closing, so the four lines that close a grip release were said and
    never seen. In a grip run the line being said is the one drawn */
 return '<div class="rel-cl'+(gripRun()?' rel-grip':'')+'">'+COOLING.map(function(t,i){var d=Math.abs(i-cur);
   return '<div class="rel-cl-i'+(i===cur?' rel-speak':'')+'"'+(d<=2?' data-d="'+d+'"':'')+'>'+esc(t)+'</div>';}).join('')
  +'</div>';}
/* WHETHER THE TWO MINUTES ARE STILL THE SCREEN. From the end of the list
   until the clock runs out or the person skips it; the congratulations
   screen, the finished card, comes after. */
function relResting(){return RUN.phase==='done'&&!!RUN.settleAt&&!RUN.settled;}

/* ---- the counts the results screen reads, before the write and after ---- */
/* the bank: what Imprints prints as Held, an address at or over the line */
function relBankN(){
 return (typeof W!=='undefined'?W:[]).filter(function(n){return n.cf&&n.sq>=4;}).length;}
/* the vault: addresses with a line released on the record, the Story's own
   Vault count, read through its function so the two never disagree */
function relVaultN(){
 if(typeof stVaultRows==='function')return stVaultRows().length;
 var by={}; ((CURP&&CURP.meter&&CURP.meter.unique)||[]).forEach(function(k){by[String(k).split(':')[0]]=1;});
 return Object.keys(by).length;}
function relMarksNow(full){
 if(typeof ladderRead!=='function'||typeof CURP==='undefined'||!CURP)return [];
 try{var e=ladderRead(CURP,Date.now()).earned; return full?e:e.map(function(m){return m.k;});}catch(x){return [];}}

/* ============================================================
   NO FRAME, THE WHOLE SCREEN, round QM. His words: "I don't want a frame
   around anything. I want it to be the entire screen. You can keep the
   buttons organized center screen. Lay out the text so that it's
   symmetrical and evenly spaced."

   The same correction the onboarding took the same night (branch
   onboarding-real-skin, round QH), and the same three ideas so the two
   full screen surfaces read as one product and not two: the app is out of
   the picture rather than dimmed behind a card; the ground is one far layer
   of light that breathes on the Field's own wave; and a thin rail at the top
   says where the person is, with the way out beside it. The release does
   not borrow the onboarding's figure, because the release's centre is the
   list and not a body.

   THE FAR LAYER CARRIES DATA. Its light is the seat the run is on, so the
   room changes colour when the address does, over the context duration on
   the arriving curve (a registered colour property, so it is a crossfade
   and not a cut). It breathes on the Field's 4.2 second wave while the list
   runs, and on a ten second wave through the two minutes, six breaths a
   minute, which is the pace a resting body settles toward and the one motion
   on a screen whose instruction is to stay still. Opacity only, one layer,
   compositor work. Reduced motion takes the colour and not the breath.

   SYMMETRY. Everything sits on the centre line: the prompt, the list, the
   controls. The two sides of the nerve are the two sides of the screen, the
   left panel on the left and the right on the right, mirrored, each with its
   own released and recharged counts. On a phone the two panels sit side by
   side under the list, still left and right.
   ============================================================ */
var REL_STEPS=['Welcome','Release','Reframe','Rest','Results'];
function relStepNow(){
 /* a Quick session standing in the reviewed host (relReviewedOpen) reports its own step */
 if(RUN.phase==='idle'&&REL_REVIEWED_VIEW&&REL_REVIEWED_VIEW.k!=null)return REL_REVIEWED_VIEW.k;
 if(RUN.phase==='welcome'||RUN.phase==='idle')return 0;
 /* the opening is said ahead of the first address, on the Release half */
 if(RUN.phase==='opening')return 1;
 if(RUN.phase==='run'){var at=relNow(); return at&&at.ch&&at.ch[2]==='truth'?2:1;}
 if(RUN.phase==='done')return relResting()?3:4;
 return 0;}
/* how far along the rail the fill reaches: whole steps behind, and inside the
   list the share of the plan said, so the line moves while the list runs */
function relRailP(){
 var k=relStepNow(), w=0;
 if(k===3)w=1-relSettleLeft()/REL_SETTLE_S;
 return Math.max(0,Math.min(1,(k+w)/(REL_STEPS.length-1)));}
/* THE TOP, the approved pop-up's: the page's word at the left, the five dots
   on their line in the middle, and at the right a bookmark and the cross, each
   a white disc at the 44 pixel tap floor. The word is the step's own on the
   run (Release, Reframe, Rest, Results) and Release on the welcome. */
function relTopWord(){
 var k=relStepNow(); return k===0?'Release':REL_STEPS[k];}
function relTop(right,word,norail){
 var k=relStepNow();
 return '<div class="rel-top" id="reltop">'
  +'<span class="rel-word">'+esc(word||relTopWord())+'</span>'
  +(norail?'<span></span>':'<div class="rel-rail" role="img" aria-label="Step '+(k+1)+' of '+REL_STEPS.length+', '+REL_STEPS[k]+'">'
  +'<span class="rel-trk"><i class="rel-fill" style="--p:'+relRailP().toFixed(3)+'"></i>'
  +REL_STEPS.map(function(_,i){return '<b class="rel-dot'+(i<k?' past':'')+(i===k?' on':'')+'"></b>';}).join('')+'</span></div>')
  +'<span class="rel-topr">'+(right||'')+'</span></div>';}
function relTopSync(){
 var t=document.getElementById('reltop'); if(!t)return;
 var k=relStepNow(), f=t.querySelector('.rel-fill'), r=t.querySelector('.rel-rail'), w=t.querySelector('.rel-word');
 if(f)f.style.setProperty('--p',relRailP().toFixed(3));
 [].slice.call(t.querySelectorAll('.rel-dot')).forEach(function(d,i){
  d.classList.toggle('past',i<k); d.classList.toggle('on',i===k);});
 if(w&&w.textContent!==relTopWord())w.textContent=relTopWord();
 if(r)r.setAttribute('aria-label','Step '+(k+1)+' of '+REL_STEPS.length+', '+REL_STEPS[k]);}
/* the bookmark and the cross, the two discs at the top right. The cross is
   the one close: it ends the session where it stands (relstop) once a list is
   running, and cancels before one. */
function relTopSpk(){
 if(RUN.phase==='done'&&!relResting())return '';      /* the results play no tone */
 return relToneOn()&&typeof insSpkRing==='function'?insSpkRing('rel-x'):'';}
function relTopBtns(){
 return relTopSpk()+relBookBtn()+'<button type="button" class="rel-x" id="relx" aria-label="Close" title="Close">'+relIc('x')+'</button>';}
/* the whole screen around a phase. pre sits between the top and the part
   that scrolls, which is where the address and the prompt live on the list,
   so they never scroll away; foot is the one action, pinned on the centre
   line. rails is the pair of lanes that stand at the card's two edges. */
function relShell(o){
 return '<div class="rel-card rel-hz rel-fs'+(o.cls?' '+o.cls:'')+'" data-ph="'+esc(o.ph)+'">'
  +'<div class="rel-far" id="relfar" aria-hidden="true" style="--rc:'+(o.col||'var(--accent)')+'"></div>'
  +relTop(o.right==null?relTopBtns():o.right,o.word,o.norail)+(o.rails||'')+(o.pre||'')
  +'<div class="rel-scroll" id="relsc">'+(o.body||'')+'</div>'
  +(o.foot?'<div class="rel-foot rel-act" id="relfoot">'+o.foot+'</div>':'')+'</div>';}
/* ============================================================
   BOOKMARK, round QQ, the third control he named. Nothing like it existed:
   searched the engine and the screens for a bookmark, a save for later or a
   flag on a run, and the only mark a line could carry was Heavy, which says
   the body answered and goes to the bank or the shadow. A bookmark says
   something else, come back to this line, so it is its own mark and never a
   heavy one.

   THE SMALLEST HONEST VERSION, and what it does not do is said on the screen.
   It marks one line of this run: the line being said, or, while the person
   has moved the list by hand, the line on the centre that they are looking
   at. A second press on the same line takes it off. The row carries a small
   bookmark, and the results list every bookmarked line under the address it
   was said at. It lives on the run, RUN.books, keyed by plan index and pass
   the way RUN.heavy is, and it is gone when the results close: the record
   has no place for it, and making one is a field on the profile, which is
   the owner's schema to rule on. It costs nothing and changes no reading.
   ============================================================ */
function relBookKey(){
 if(RUN.phase!=='run')return null;
 if(RUN.look){var L=document.getElementById('relcarl');
  if(L){var r=relCarRows(L)[relCarMid(L)], k=r&&r.getAttribute('data-relh'); if(k&&k!=='end')return k;}}
 return RUN.idx+':'+RUN.pass;}
function relBookBtn(){
 var k=relBookKey(), on=!!(k&&RUN.books&&RUN.books[k]), live=RUN.phase==='run';
 return '<button type="button" class="rel-x rel-bm" id="relbook" aria-pressed="'+on+'" aria-label="Bookmark this line"'
  +(live?'':' disabled')+' title="'+(live?'Bookmark this line':'Bookmark a line while the list runs')+'">'
  +relIc('book')+'</button>';}
/* Explicit reviewed resolver for a candidate-only host; the public button
   never opens Quick Release. A revoked statement cannot become a bookmark. */
function relBookEntry(k,reviewedStep){
 var reviewed=arguments.length>1;
 if(!k)return null;
 if(reviewed&&!/^\d+:\d+$/.test(k))return null;
 var ip=k.split(':').map(Number), at=relAt(ip[0]), st=null;
 if(reviewed){
  if(RUN.quickLimit==null||RUN.phase!=='run'||!at||!Number.isSafeInteger(ip[1])||ip[1]<0||ip[1]>=RUN.dose)return null;
  var runId=RUN.id,plan=RUN.plan,profile=CURP;
  try{st=relStepAt(at,ip[1],reviewedStep);}catch(e){return null;}
  if(!st||RUN.id!==runId||RUN.plan!==plan||CURP!==profile||RUN.phase!=='run'||!RUN.open||RUN.quickLimit==null)return null;
 }else st=at?relStepAt(at,ip[1]):null;
 return {text:st?st.text:'',nm:at&&at.n?relName(at.n):'',half:at&&at.ch[2]==='truth'?'Reframe':'Release',
  side:at?at.ch[1].toLowerCase():'',line:ip[1]+1};
}
function relBookToggle(){
 if(RUN.quickLimit!=null)return false;
 return relBookApply(relBookKey());
}
function relBookApply(k,reviewedStep){
 var reviewed=arguments.length>1;
 if(!k||(RUN.quickLimit!=null&&!reviewed))return false;
 var entry=reviewed?relBookEntry(k,reviewedStep):relBookEntry(k);
 if(!entry)return false;
 if(!RUN.books)RUN.books={};
 if(RUN.books[k])delete RUN.books[k];
 else RUN.books[k]=entry;
 var on=!!RUN.books[k];
 var row=document.querySelector('#relcarl [data-relh="'+k+'"]');
 if(row){if(on)row.setAttribute('data-book','1'); else row.removeAttribute('data-book');}
 var b=document.getElementById('relbook'); if(b)b.setAttribute('aria-pressed',String(on));
 /* A reviewed session has no results screen and its host clears RUN.books
    when it ends, so the ordinary promise would be a sentence that is false
    the moment a person can see it. It says only what is true. */
 if(typeof status==='function')status(on?(reviewed?'Bookmarked.':'Bookmarked. The line is on your results when the release ends.'):'Bookmark taken off.');
 return on;}
/* Candidate-only guided session driver. Uses native projections and timing,
   never the public Release launch or writer. Private processing, real speech
   and settlement still require separate approval, and nothing here does any
   of the three: the host speaks nothing, writes nothing and its settlement()
   is a candidate prefix only.
   TWO SURFACES, AND ONLY TWO, 3 December. It took a detached node and
   nothing else, so the walker the tests drove could never be watched by a
   person. It now also takes the one mount relReviewedOpen draws in the
   Release screen, #relqr, stamped with this run's id. A detached fixture
   still works exactly as before; a connected node that is not that mount is
   refused, and either kind revokes the session the moment it stops being
   what it was when the host was made (a detached node inserted, the mount
   removed, or a mount from an older run). */
var REL_REVIEWED_HOST=null;
function relReviewedDispose(){
 var old=REL_REVIEWED_HOST;REL_REVIEWED_HOST=null;if(old)old.stop();
}
/* the one connected surface a reviewed host may paint: inside #rel, and
   stamped for the run that is open now, so a stale mount is not one */
function relReviewedSurface(){
 var h=document.getElementById('rel'),s=document.getElementById('relqr');
 return s&&h&&s!==h&&h.contains(s)&&RUN.id&&s.getAttribute('data-relqr')===String(RUN.id)?s:null;
}
/* sound, optional, is relReviewedSound's port. Absent, the host is silent and
   its clock is the reading clock alone, exactly as before 4 December. Present,
   each painted line is handed to it with the host's own hold and halt, so the
   voice can move the advance to the end of what it said, and every way the
   walk stops or pauses quiets it. It only ever receives a step whose text is
   the walker's ticket, which is the row the reviewer passed. */
function relReviewedHost(handle,surface,clock,sound){
 var detached=!!surface&&surface.isConnected===false;
 if(!RUN.open||RUN.phase!=='idle'||RUN.quickLimit==null||!handle||!handle.ok||
    typeof handle.walk!=='function'||typeof handle.step!=='function'||!surface||
    (!detached&&(surface.isConnected!==true||surface!==relReviewedSurface()))||
    !clock||typeof clock.set!=='function'||typeof clock.clear!=='function'||REL_REVIEWED_HOST||
    (sound!=null&&(typeof sound.say!=='function'||typeof sound.quiet!=='function')))return null;
 var walk=handle.walk();if(!walk)return null;
 var id=RUN.id,profile=CURP,plan=RUN.plan,keys=Object.freeze(plan.slice()),dose=RUN.dose,phase='idle',timer=null,
  generation=0,busy=false,finishing=false,receipt=null,projection=null,host=null;
 function where(){return detached?surface.isConnected===false:surface.isConnected===true&&surface===relReviewedSurface();}
 function same(){return RUN.open&&RUN.id===id&&CURP===profile&&RUN.plan===plan&&RUN.dose===dose&&
  plan.length===keys.length&&keys.every(function(k,i){return k===plan[i];})&&RUN.phase==='idle'&&where();}
 function clear(){
  generation++;var old=timer;timer=null;
  if(old!==null)try{clock.clear(old);}catch(e){}
 }
 function hush(state){if(sound)try{sound.quiet(state);}catch(e){}}
 /* the one timer, set or moved for the line painted at stamp. Moving it does
    not bump the generation, so the voice ending a line early or late re-aims
    the same line's advance and can never advance another. alt, optional, runs
    in place of the advance and answers false to hold the line. */
 function hold(stamp,ticket,ms,alt){
  if(receipt||phase!=='run'||stamp!==generation||!Number.isFinite(ms)||ms<0)return false;
  var old=timer;timer=null;
  if(old!==null)try{clock.clear(old);}catch(e){}
  var token=clock.set(function(){
   if(receipt||phase!=='run'||stamp!==generation)return;
   if(alt&&alt()===false)return;
   advance(ticket);
  },ms);
  if(receipt||stamp!==generation){try{clock.clear(token);}catch(e){}return false;}
  timer=token;return true;
 }
 /* the voice asking for a pause, Audiobook's rule that a line not heard is
    never counted. Only for the line it was given, and only while it runs.
    Asked from inside paint, a pause would be reentry, which guard() treats
    as revocation, so it is put on the clock and taken from there. */
 function halt(stamp,ticket,why){
  if(busy)return hold(stamp,ticket,0,function(){halt(stamp,ticket,why);return false;});
  if(receipt||phase!=='run'||stamp!==generation||!host.pause())return false;
  if(sound&&typeof sound.halted==='function')try{sound.halted(why);}catch(e){}
  return true;
 }
 function finish(state){
  if(receipt)return receipt;
  if(finishing){phase='revoked';return null;}
  finishing=true;phase=state;clear();hush(state);
  var count=walk.stop();
  if(!same()||count.phase==='revoked'||phase==='revoked'||count.phase!==state)phase='revoked';
  receipt=Object.freeze({phase:phase,acknowledged:count.acknowledged,reach:count.reach,planN:count.planN});
  projection=relReviewedSettlement(id,keys,dose,receipt);
  if(RUN.id===id&&RUN.plan===plan&&CURP===profile)RUN.books={};
  surface.innerHTML='';
  if(REL_REVIEWED_HOST===host)REL_REVIEWED_HOST=null;
  finishing=false;
  return receipt;
 }
 function guard(fn,fallback){return function(){
  if(receipt)return fallback();
  if(busy){finish('revoked');return fallback();}
  busy=true;try{return fn.apply(null,arguments);}catch(e){finish('revoked');return fallback();}finally{busy=false;}
 };}
 function native(ticket,fn){
  if(!same()||!ticket)return null;
  var idx=RUN.idx,pass=RUN.pass;
  RUN.phase='run';RUN.idx=ticket.idx;RUN.pass=ticket.pass;
  try{return fn();}finally{if(RUN.id===id&&RUN.plan===plan&&RUN.phase==='run'){RUN.phase='idle';RUN.idx=idx;RUN.pass=pass;}}
 }
 function paint(){
  if(!same())return finish('revoked'),false;
  var ticket=walk.current();if(!ticket)return finish('revoked'),false;
  var view=native(ticket,function(){
   var st=relCur(handle.step),html=relCar(relSpan(ticket.idx),handle.step);
   if(!st||st.text!==ticket.text||html===null)return null;
   return {html:html,ms:relStepSec(st)*1000,st:st};
  });
  if(!view||!same()||receipt||walk.current()!==ticket||!Number.isFinite(view.ms)||view.ms<=0)return finish('revoked'),false;
  surface.innerHTML=view.html;
  var row=surface.querySelector('[data-relh="'+ticket.idx+':'+ticket.pass+'"]');
  if(!row)return finish('revoked'),false;
  row.setAttribute('aria-current','true');
  /* BANK IN A QUICK RUN, 25 December: a session said or tapped "bank" and
     marked nothing. The rows were never bound, and the ear never heard which
     line was up, so every word bound as late. Both are told on each paint,
     because the list is built new each time, and the words are kept for the
     mark the settlement writes (relQuickMarks) */
  native(ticket,function(){relCarBind(); relLvLine(view.st);});
  (RUN.qrSaid||(RUN.qrSaid={}))[ticket.idx+':'+ticket.pass]=view.st.text;
  var stamp=++generation;
  if(!hold(stamp,ticket,view.ms))return false;
  /* THE SOUND, after the line is on screen and its reading clock is set, so a
     port that does nothing leaves the walk exactly as it was. It runs inside
     native() because relTone, relBoundary and relSoon read the walker's place
     off RUN, and it is host code, so the session is checked again after it. */
  if(sound){
   native(ticket,function(){
    return sound.say(view.st,function(ms,alt){return hold(stamp,ticket,ms,alt);},
     function(why){return halt(stamp,ticket,why);},handle.step);});
   if(!receipt&&(!same()||walk.current()!==ticket))return finish('revoked'),false;
  }
  return !receipt&&stamp===generation;
 }
 function advanceOne(ticket){
  if(!same()||phase!=='run'||!walk.acknowledge(ticket))return finish('revoked'),false;
  clear();var state=walk.state();
  if(state.phase==='complete')return finish('complete'),true;
  return paint();
 }
 var advance=guard(advanceOne,function(){return false;});
 function no(){return false;}
 host=Object.freeze({
  start:guard(function(){if(phase!=='idle')return false;phase='run';return paint();},no),
  pause:guard(function(){if(!same())return finish('revoked'),false;if(phase!=='run')return false;if(!walk.pause())return finish('revoked'),false;phase='paused';clear();hush();return !receipt;},no),
  resume:guard(function(){if(!same())return finish('revoked'),false;if(phase!=='paused')return false;if(!walk.resume())return finish('revoked'),false;phase='run';return paint();},no),
  /* NEXT, said aloud: the line on screen is acknowledged now, as if its reading clock had run out, and the voice and the clock move to the line after it */
  next:guard(function(){
   if(!same()||phase!=='run')return false;
   var ticket=walk.current();if(!ticket)return finish('revoked'),false;
   hush();return advanceOne(ticket);
  },no),
  bookmark:guard(function(){
   if(!same()||phase!=='run')return false;
   var ticket=walk.current();if(!ticket)return finish('revoked'),false;
   var key=ticket.idx+':'+ticket.pass;
   var result=native(ticket,function(){return relBookApply(key,handle.step);});
   if(!same()||walk.current()!==ticket)return finish('revoked'),false;
   var row=surface.querySelector('[data-relh="'+key+'"]');
   if(row){if(result)row.setAttribute('data-book','1');else row.removeAttribute('data-book');}
   return result===true;
  },no),
  stop:guard(function(){return finish('stopped');},function(){return receipt;}),
  // A candidate-only exact prefix, not a settlement receipt. Do not use
  // after a different run/profile or mutated plan has replaced this host.
  settlement:function(){return receipt&&same()?projection:null;},
  state:guard(function(){
   if(!same())return finish('revoked');
   var v=walk.state();if(v.phase==='revoked')return finish('revoked');
   return Object.freeze({phase:phase,acknowledged:v.acknowledged,reach:v.reach,planN:v.planN});
  },function(){return receipt;})
 });
 REL_REVIEWED_HOST=host;return host;
}
/* ============================================================
   THE QUICK RELEASE SESSION ON SCREEN, 3 December. relReviewedHost walked a
   reviewed script against a node nobody could see. This draws the one place
   it may walk where a person can: the Release screen itself, #rel, which is
   already up whenever a Quick Release plan is open (relPick sets RUN.open),
   drawn in place of the setup card. The host keeps every rule it had; this
   gives it a mount, a real clock and the three controls he named for the
   ordinary list, Pause or Play, Bookmark and End session, each calling the
   host's own method and nothing else.

   It returns the host unstarted, which is the mount contract qrTextJourney
   (ui/quickrelease.js) already calls start() on, so a journey's mount is
   relReviewedOpen itself. The view reads what the host painted rather than
   reaching into it: a MutationObserver on the mount marks the live row, the
   prompt and the screen reader line after each paint, and finds the end
   when the host empties the mount, so the host's code path is the one the
   detached tests drive, line for line.

   WHAT IT IS NOT. Nothing on the public panel calls it: the panel stays
   disabled until a generator, a semantic reviewer and a usage authority
   exist. It speaks nothing, saves nothing and charges nothing, and the card
   it ends on says so in those words, because that is what happened.
   settlement() stays a candidate prefix and is never read here.
   That paragraph is 3 December's. Since 4 December qrGo mounts it from the
   public panel with a settlement behind it (onEnd), and with opts it sounds
   (relReviewedSound); without either it is still exactly the above.
   ============================================================ */
var REL_REVIEWED_VIEW=null;
var REL_REVIEWED_CLOCK={set:function(fn,ms){return setTimeout(fn,ms);},clear:function(t){clearTimeout(t);}};
/* a relRender while the session is up would draw the setup card over the
   mount, and the host would revoke the session as its surface left the page.
   The view holds the screen only while it is this run's and the run is idle. */
function relReviewedKept(h){
 var v=REL_REVIEWED_VIEW; if(!v)return false;
 if(v.id===RUN.id&&RUN.open&&RUN.quickLimit!=null&&RUN.phase==='idle'&&h.contains(v.surface))return true;
 relReviewedUnview(); return false;}
function relReviewedUnview(){
 var v=REL_REVIEWED_VIEW; REL_REVIEWED_VIEW=null;
 if(v&&v.obs)try{v.obs.disconnect();}catch(e){}}
/* ============================================================
   THE SESSION'S SOUND, 4 December. His words: "the quick release should also
   have the same audio functionality as a normal release: speed, patterns,
   audio, voice." The ordinary walker's sound is relStep's: the boundary mark,
   the binaural bed through relTone, and the line through relSay, with the
   advance moved to where the voice ends, Guided keeping its spacing and
   Audiobook pausing rather than count a line nobody heard. This is that same
   code, called per line by relReviewedHost instead of by relStep, because the
   reviewed walker and not RUN decides which line is live.

   voiced is fixed when the session mounts and never read again: qrGo sets it
   only for a script generated and reviewed in Audio mode, so the only words
   this can send to the voice are rows the reviewer passed with no clause of
   the person's in them. A Text script mounts silent and stays silent, whatever
   the Voice switch says afterwards. The tone and the marks carry nothing off
   the device and follow the switch at every line, as the ordinary run does.
   ============================================================ */
function relReviewedSound(voiced,onHalt){
 return Object.freeze({
  /* st is the painted step; hold(ms,alt) moves this line's advance; halt(why)
     pauses on this line; step is the reviewed walker's, for the line after */
  say:function(st,hold,halt,step){
   relBoundary(); relTone(); if(typeof relMusicWatch==='function')relMusicWatch();
   if(!voiced||!st||!relList(st))return false;
   var listen=relListenMode(), raw=relSec(st)*1000, est=relStepSec(st)*1000,
       gap=listen?0:relSpace()*1000;
   if(!relSay(st,function(ms,played){
     var measured=listen?played:ms;
     if(!Number.isFinite(measured)||measured<raw*0.25){
      if(listen){halt('Audiobook paused because the line ended too soon. Press Play to retry it.');return;}
      hold(Math.max(0,est-ms));return;}
     RUN.spokeMs+=measured; RUN.spokeW+=relWords(st.text);
     hold(relBeat(ms,gap));},
    function(why,code){
     if(listen)halt(voiceMonth(why,code)?'Audiobook paused. '+VOICE_MONTH_SAY+' Choose Guided to read it.'
      :'Audiobook paused because the voice stopped. Press Play to retry this line, or choose Guided to read it.');
     else hold(est);})){
    if(listen)halt(!relVoiceOn()?'Audiobook paused. Turn Voice on and press Play to hear this line.'
     :'Audiobook could not start this line. Press Play to retry it.');
    return false;}
   /* the walker's own guard, the estimate plus nine seconds, for a voice
      that never reports an end */
   hold(est+9000,listen?function(){
    halt('Audiobook paused because narration did not finish. Press Play to retry this line.');return false;
   }:function(){
    speakStop();RUN.studioLost=true;relQuietOff();status(relStudioLostSay(0),'fail');return true;});
   if(listen&&typeof studioWarm==='function'){
    var soon=relSoon(step);
    if(soon)studioWarm(soon.text,'list');}
   return true;},
  quiet:function(state){
   RUN.tok++;
   if(typeof speakStop==='function')speakStop();
   if(typeof bedStop==='function')bedStop();
   if(state==='complete')relMark('close'); else if(state==='stopped')relMark('halt');},
  halted:function(why){if(typeof relQuietOff==='function')relQuietOff(); if(typeof onHalt==='function')onHalt(why);}});}
/* onEnd, optional, is the settlement the session ends into (qrGo, ui/
   quickrelease.js). It is called once with how the walk ended and answers a
   promise of the sentence the card then says in place of "Saving.". With
   none the card says nothing was saved or charged, which is then true.
   opts, optional, {voice}: with it the session sounds (relReviewedSound), and
   speaks only when voice is true. Without it, silent, as every caller before
   4 December was. */
/* THE POP-UP'S OPEN AND CLOSE (css in shell/head.html, rel-enter and rel-leave). In sets rel-enter only on the
   frame the pop-up goes from hidden to shown, so a redraw inside it never replays the rise. Out lets the
   200 ms close play, then hides and empties exactly as relRender always did. */
function relPopIn(h){
 var again=h.classList.contains('rel-leave'); clearTimeout(h._lv); h.classList.remove('rel-leave');
 if(h.style.display!=='flex'||again){h.classList.add('rel-enter'); clearTimeout(h._en); h._en=setTimeout(function(){h.classList.remove('rel-enter');},420);}}
function relPopHide(h){h.style.display='none';h.innerHTML='';h.classList.remove('rel-qpop','rel-leave','rel-enter');document.body.classList.remove('rel-on');}
function relPopOut(h){
 if(h.style.display!=='flex'||h.classList.contains('rel-leave')){if(h.style.display!=='flex')relPopHide(h);return;}
 relReviewedUnview(); /* the surface is as good as gone the moment the close begins */
 h.classList.remove('rel-enter'); h.classList.add('rel-leave');
 h._lv=setTimeout(function(){if(RUN.open){h.classList.remove('rel-leave');return;}relPopHide(h);},210);}
function relReviewedOpen(handle,onEnd,opts){
 var h=document.getElementById('rel');
 if(!h||!RUN.open||RUN.phase!=='idle'||RUN.quickLimit==null||REL_REVIEWED_HOST||!handle||!handle.ok)return null;
 var voiced=!!(opts&&opts.voice===true);
 relReviewedUnview(); relCss();
 relPopIn(h); h.style.display='flex'; h.classList.remove('rel-qpop'); document.body.classList.add('rel-on');
 h.innerHTML=relQrShell(voiced);
 var surface=document.getElementById('relqr');
 /* an Audiobook pause the voice asked for is the same pause the button makes,
    so the button turns to Play and the status line says why */
 var sound=opts?relReviewedSound(voiced,function(why){paused(true);if(why)status(why,'fail');}):null;
 var host=relReviewedHost(handle,surface,REL_REVIEWED_CLOCK,sound);
 /* refused: the setup card comes back, and nothing was started */
 if(!host){relRender();return null;}
 var v=REL_REVIEWED_VIEW={id:RUN.id,host:host,surface:surface,obs:null,ended:false,
  onEnd:typeof onEnd==='function'?onEnd:null,voiced:voiced};
 var pause=document.getElementById('relqrpause'),stop=document.getElementById('relqrstop'),book=document.getElementById('relqrbook'),xb=document.getElementById('relx');
 /* THE CLOCK THE DIAL READS: the session starts now, and a pause is taken out of it
    (relElapsed), the same three fields the ordinary run keeps */
 RUN.t0=Date.now();RUN.tEnd=0;RUN.pauseAt=0;RUN.pausedMs=0;RUN.paused=false;relTicker(true);
 /* qrGo's own pick reset marking by voice (relPick), so the microphone the Welcome opened is opened again for the session */
 relListenOpen();
 function paused(on){
  pause.setAttribute('aria-label',on?'Play':'Pause'); pause.title=on?'Play':'Pause';
  pause.innerHTML=relIc(on?'play':'pause');
  if(on&&!RUN.paused){RUN.paused=true;RUN.pauseAt=Date.now();}
  else if(!on&&RUN.paused){RUN.paused=false;RUN.pausedMs=(RUN.pausedMs||0)+(RUN.pauseAt?Date.now()-RUN.pauseAt:0);RUN.pauseAt=0;}
  /* the host refuses a bookmark while paused, so the button says so */
  book.disabled=on; if(!on)relEndAskOff(false);}
 pause.onclick=function(){
  var on=pause.getAttribute('aria-label')==='Play';
  /* a deliberate Play retries a voice this run had given up on, the
     ordinary Play's rule in Audiobook */
  if(on&&voiced&&relListenMode())RUN.studioLost=false;
  if(on?host.resume():host.pause())paused(!on);};
 stop.onclick=function(){host.stop();};
 /* THE CROSS ENDS WHAT IS RUNNING, as it does on the ordinary list, and leaves once it has ended */
 if(xb)xb.onclick=function(){if(v.ended)relClose();else host.stop();};
 book.onclick=function(){
  host.bookmark();
  var row=surface.querySelector('[aria-current="true"]');
  book.setAttribute('aria-pressed',String(!!(row&&row.hasAttribute('data-book'))));};
 v.obs=new MutationObserver(function(){relReviewedSync(v);});
 v.obs.observe(surface,{childList:true});
 try{pause.focus({preventScroll:true});}catch(e){}
 return host;}
/* after a paint: the live row is marked the way relCarSync marks it, except
   .rel-line, which tests/design.js holds to what the voice said and no voice
   says these. The rows are not markable here, so they leave the tab order
   and the list itself keeps its focus for the arrow keys. */
function relReviewedSync(v){
 if(REL_REVIEWED_VIEW!==v||v.ended)return;
 /* closed under it (relClose emptied #rel): nothing left to mark */
 if(!v.surface.isConnected){relReviewedUnview();return;}
 var s=v.surface,row=s.querySelector('[aria-current="true"]');
 if(!row){if(!s.firstChild)relReviewedEnded(v);return;}
 var ip=row.getAttribute('data-relh').split(':'),i=+ip[0],p=+ip[1];
 s.querySelectorAll('[data-relh]').forEach(function(r){
  var q=r.getAttribute('data-relh').split(':');
  r.classList.toggle('said',q[0]!=='end'&&(+q[0]<i||(+q[0]===i&&+q[1]<p)));
  r.classList.toggle('now',r===row); r.tabIndex=-1;});
 var L=s.querySelector('.rel-cr-l');
 if(L){relCarFocus(L,relCarRows(L).indexOf(row));
  relScroll(L,row.offsetTop+row.offsetHeight/2-L.clientHeight/2,false);}
 /* where the session stands, kept against a reload (relQuickJournal) */
 if(v.onEnd)relQuickJournal(i,p);
 var at=relAt(i),pr=relPrompt(at);
 relQrChrome(v,at,i,p,pr);
 var t=row.querySelector('.rel-cr-t'),say=document.getElementById('relqrsay');
 if(say&&t)say.textContent=t.textContent;
 var b=document.getElementById('relqrbook');
 if(b)b.setAttribute('aria-pressed',String(row.hasAttribute('data-book')));
 }
/* THE APPROVED RELEASE SHELL FOR A QUICK RUN, 21 December. The reviewed session
   used to mount in a card of its own (the word Quick Release, the prompt printed
   over the list, three text buttons). A run from Quick is the same Release the
   other doors run: five step dots, the two rails of lanes, the address row, the
   prompt pinned above the list and never over it, the dial with its elapsed and
   left times, and End session. Every piece is the ordinary run's own builder,
   called with the walker standing where the reviewed host stands, so nothing is
   drawn twice or differently. The host still owns the list (#relqr). */
function relQrAt(fn,i,p){
 var sv={phase:RUN.phase,idx:RUN.idx,pass:RUN.pass};
 RUN.phase='run';RUN.idx=i;RUN.pass=p;
 try{return fn();}finally{RUN.phase=sv.phase;RUN.idx=sv.idx;RUN.pass=sv.pass;}}
function relQrShell(voiced){
 return relQrAt(function(){
  var at=relNow(), n=at.n, c=seatCol(n.b), truth=at.ch[2]==='truth', pr=relPrompt(at), live=relLive(),
   sq=live?live.sqAt(n):null;
  if(sq==null)sq=n.sq;
  return relShell({ph:'run',cls:'rel-running rel-qr',col:c,
   right:relTopSpk()+'<button type="button" class="rel-x rel-bm" id="relqrbook" aria-pressed="false" aria-label="Bookmark this line" title="Bookmark this line">'+relIc('book')+'</button>'
    +'<button type="button" class="rel-x" id="relx" aria-label="Close" title="Close">'+relIc('x')+'</button>',
   foot:'<button class="btn rel-b rel-act1" id="relqrstop" type="button" aria-label="End session">'+relIc('stop')+'<span>End session</span></button>',
   rails:relRails(relCounts(),at.ch[0],truth),
   pre:'<div id="relhd">'+relAddrRow(at,sq)+'</div>'
    +'<div class="rel-pr in'+(truth?' ref':'')+'" id="relpr" data-k="'+esc(pr.half)+'">'+relPrHtml(at,pr)+'</div>'
    +'<span class="rel-sr" id="relqrsay" aria-live="'+(voiced?'off':'polite')+'"></span>',
   body:'<div class="rel-mid" id="relqr" data-relqr="'+esc(RUN.id)+'"></div>'
    +'<div id="relft">'+relRunDial().replace('id="relpause"','id="relqrpause"')+'</div>'});},0,0);}
/* after every paint: what the ordinary run's kept branch rewrites around the list */
function relQrChrome(v,at,i,p,pr){
 v.at={i:i,p:p}; v.k=at.ch[2]==='truth'?2:1;
 relQrAt(function(){
  var n=at.n, truth=at.ch[2]==='truth', live=relLive(), sq=live?live.sqAt(n):null;
  if(sq==null)sq=n.sq;
  var hd=document.getElementById('relhd'), prE=document.getElementById('relpr');
  if(hd)hd.innerHTML=relAddrRow(at,sq);
  if(prE){
   if(prE.getAttribute('data-k')!==pr.half){prE.setAttribute('data-k',pr.half); prE.innerHTML=relPrHtml(at,pr);
    prE.classList.toggle('ref',pr.truth); prE.classList.remove('in'); void prE.offsetWidth; prE.classList.add('in');}
   else relChipSync(at,pr);}
  relRailSync(relCounts(),at.ch[0],truth);
  relTopSync(); relRunDialSync();
  var far=document.getElementById('relfar');
  if(far&&typeof seatCol==='function')far.style.setProperty('--rc',seatCol(n.b));},i,p);}
/* the host emptied the mount, so the walk is over however it ended. The card
   says how, and says the two things that did not happen, because a person who
   just watched a list of release lines will otherwise assume they did. */
function relReviewedEnded(v){
 v.ended=true;
 /* over in this page, so a reload has nothing left to settle */
 relJournalClear(RUN.jpid);
 var st=v.host.state(), ph=st&&st.phase;
 var lead=ph==='complete'?'Quick Release finished.':ph==='revoked'?'Quick Release stopped because its plan changed.':'Quick Release ended.';
 /* SAID ONLY ONCE IT IS TRUE, 4 December. With a settlement behind the
    session the card says Saving. while it runs and then the settlement's
    own sentence, read off what qrSettle and pSaveSnap answered; it never
    says saved or charged before either has happened. */
 var say=lead+(v.onEnd?' Saving.':' Nothing was saved and nothing was charged.');
 var sc=document.getElementById('relsc'),f=document.getElementById('relfoot');
 /* the list is over: the address, the prompt and the dial leave, the dots move to Rest or Results, and the clock stops */
 ['relhd','relpr','relft'].forEach(function(id){var e=document.getElementById(id); if(e)e.innerHTML='';});
 RUN.tEnd=Date.now(); relTicker(false);
 if(sc&&!sc.querySelector('.rel-qrend'))sc.insertAdjacentHTML('afterbegin','<div class="rel-qrend" role="status">'+esc(say)+'</div>');
 if(v.onEnd){
  var end=v.onEnd; v.onEnd=null;
  var rid=RUN.id;
  Promise.resolve().then(function(){return end(ph);}).then(function(t){
   var box=sc&&sc.querySelector('.rel-qrend'); if(box&&t)box.textContent=lead+' '+t;
   /* a run CQ started is told to CQ, after the save (ui/hub.js) */
   if(typeof hubRunEnd==='function')hubRunEnd({id:rid,ph:ph,reach:(st&&st.acknowledged)||0,rest:!!rest});
   /* the rest is switched off: straight to what it did */
   if(!rest&&ph!=='revoked')relQuickResults(v);
   /* nothing saved and no rest: a quiet card has no Done anybody can see */
   if(!rest&&typeof REL_QUIET!=='undefined'&&REL_QUIET&&RUN.open)relQuietClose();},
   function(){var box=sc&&sc.querySelector('.rel-qrend'); if(box)box.textContent=lead+' The save could not be confirmed.';});}
 /* THE REST, 13 December: a walk that reached a line rests as the ordinary
    run does. Said only on a finish, and only the product's own sentence. */
 var rest=relRestOn()&&sc&&(ph==='complete'||(ph==='stopped'&&st&&st.reach>0));
 v.k=rest?3:4; relTopSync();
 var card=document.querySelector('#rel .rel-card'); if(card)card.setAttribute('data-ph',rest?'rest':'done');
 if(rest&&!sc.querySelector('#relqrrest')){
  RUN.settleAt=Date.now();
  sc.insertAdjacentHTML('beforeend','<div class="rel-stage rel-qrrest" id="relqrrest">'
   +'<div class="rel-cl"><div class="rel-cl-i" data-d="0">'+esc(REL_REST)+'</div></div>'+relSettle()+'</div>');
  if(ph==='complete'&&v.voiced&&!(typeof hubRunMine==='function'&&hubRunMine()))relSay({kind:'cool',text:REL_REST},function(){},function(){});
  v.rest=setInterval(function(){relReviewedRestTick(v);},1000);}
 if(f){f.innerHTML=(rest?relRestSkipHtml('relqrskip'):'')+'<button class="btn" id="relqrdone" type="button">Done</button>';
  var d=document.getElementById('relqrdone'); d.onclick=function(){relReviewedRestStop(v);if(relQuickResults(v)){relHush();if(typeof hubRestDone==='function')hubRestDone();return;}relClose();};
  var k=document.getElementById('relqrskip'); if(k)k.onclick=function(){if(relRestFloorLeft()>0)return;relReviewedRestEnd(v,false);};
  try{d.focus({preventScroll:true});}catch(e){}}}
/* A QUICK RELEASE ENDS ON THE SAME RESULTS, 25 December. It ended on "Saved to
   your record. 12 new lines charged to your allowance." and a Done, so the
   fastest way in was the one way that never said what it did. The settlement
   (qrSettleRun, ui/quickrelease.js) leaves the figures relResults reads on
   RUN, taken around its own write. False, and the card stays as it was, when
   nothing was saved. */
function relQuickResults(v){
 if(REL_REVIEWED_VIEW!==v||!RUN.open||RUN.id!==v.id||RUN.resFor!==v.id)return false;
 relReviewedRestStop(v);
 /* a quiet release draws no results: it is saved, and the card goes */
 if(typeof REL_QUIET!=='undefined'&&REL_QUIET){relQuietClose(); return true;}
 relReviewedUnview(); relTicker(false);
 RUN.phase='done'; RUN.done=true; RUN.settleAt=0; RUN.settled=true; RUN.cool=COOLING.length;
 relRender(); return true;}
function relReviewedRestTick(v){
 var box=document.getElementById('relqrrest');
 if(REL_REVIEWED_VIEW!==v||!RUN.open||!box){relReviewedRestStop(v);return;}
 if(relRestSync('relqrskip')<=0)relReviewedRestEnd(v,true);}
function relReviewedRestStop(v){if(v&&v.rest){clearInterval(v.rest);v.rest=null;}}
function relReviewedRestEnd(v,full){
 relReviewedRestStop(v); RUN.settleAt=0;
 if(!full)relHush();
 var box=document.getElementById('relqrrest'); if(box)box.remove();
 var k=document.getElementById('relqrskip'); if(k)k.remove();
 /* the swell, as relSecond has it for the ordinary rest */
 if(full&&typeof sfx==='function')sfx('time',true);
 relQuickResults(v);
 if(typeof hubRestDone==='function')hubRestDone();}

/* the bookmarked lines on the results, in the order the run said them */
function relBooksHtml(){
 var ks=Object.keys(RUN.books||{}).sort(function(a,b){var x=a.split(':').map(Number), y=b.split(':').map(Number);
  return x[0]-y[0]||x[1]-y[1];});
 if(!ks.length)return '';
 return relSect('Bookmarked','<div class="rel-log" style="max-height:none;overflow:visible;text-align:left">'
  +ks.map(function(k){var b=RUN.books[k];
   return '<div class="rel-row" style="grid-template-columns:1fr"><span>'+esc(relSaidTxt(b.text))
    +'<em style="display:block">'+esc(b.nm)+', '+esc(b.half.toLowerCase())+', '+esc(b.side)+' channel, line '+b.line+'</em></span></div>';}).join('')
  /* what a bookmark is moved onto the heading's tip, 5 December; that it is
     not saved is a disclosure about their data, which a surface may say */
  +'</div><div class="rel-rs-s" data-say="disclosure">Kept here until you press Done, and not saved to your record.</div>','relbooks','bookmarked');}
/* the switches as one centred row, his "toggles for my options" */
function relSws(n){var s=relSwitches(n); return s?'<div class="rel-sws">'+s+'</div>':'';}
/* ============================================================
   THE BINAURAL TONE, SAID. His words: "my binaural audio, that switches
   dynamically with the hertz of the pattern associated with the patterns
   I'm releasing."

   It was already that, and the screen did not say so. The bed in
   ui/sound.js has always been two sine tones, one per ear through a channel
   merger and never a pan, centred on the seat's own number, so the two ears
   differ by the beat and the beat is heard between them: theta, 6, under
   the release and alpha, 10, under the reframe. relTone moves it to each
   address's seat as the list reaches it. Nothing in the audio is rebuilt.
   What changes is the switch's name, Binaural tone, his word for it, and
   what the two ears hear, read off the oscillators themselves (bedState), so
   it can never claim a sound that is not playing. It was a line printed under
   the switches on the round PO ruling, which 27 November retired; on 6
   December it became the tip on the name Binaural tone, plain text, since
   accTog escapes it into an attribute. */
function relBinSay(){
 if(typeof bedState!=='function')return '';
 var b=bedState(); if(!b.on||!b.carrier)return '';
 return 'Left ear '+Math.round(b.carrier-b.beat/2)+' Hz, right ear '
  +Math.round(b.carrier+b.beat/2)+' Hz. Hz is how many times a second the tone shakes. The gap of '+b.beat
  +' is the slow pulse you hear between your ears, so use headphones.';}
/* ============================================================
   THE TWO SIDES OF THE NERVE, ONE PANEL EACH. "We want visual
   representations for left and right, how many have been released and how
   many have been recharged." The strips that stood at the card's two edges
   said the side and nothing else. Each side is now a column: the strips' own
   words, "Left channel" and "Right channel" (REL_SIDE, round QQ), and two
   meters, released and recharged, each a bar that fills as that side's
   lines are said, with the count beside it. The pole is not printed: round
   LY struck "feminine, parasympathetic" from the run by name. The live side
   is lit. A bar is scaleX on the compositor over the element duration on the
   arriving curve, so each line said is a small step on the side it was said
   on, and at the full dose a line is a hundredth of a bar, which is a creep
   and never a jump.
   ============================================================ */
function relSidePanel(s,c,live,truth){
 var d=(c&&c.side&&c.side[s])||{rel:0,ref:0,relOf:0,refOf:0};
 function bar(lbl,n,of,cls){
  return '<div class="rel-lr-m '+cls+'"><span class="rel-lr-l">'+unp(lbl.toLowerCase(),lbl,'rel')+'</span>'
   +'<b class="rel-lr-n">'+(n||'–')+'</b>'
   +'<span class="rel-lr-b"><i style="--p:'+(of?Math.min(1,n/of):0).toFixed(3)+'"></i></span></div>';}
 return '<div class="rel-lr rel-lr-'+s+(live===s?' on':'')+(live===s&&truth?' ref':'')+'" id="rellr'+s+'">'
  +'<div class="rel-lr-h">'+esc(REL_SIDE[s])+'</div>'
  +bar('Released',d.rel,d.relOf,'m-rel')+bar('Recharged',d.ref,d.refOf,'m-ref')+'</div>';}

/* ============================================================
   THE RESULTS, round QM. His list, in his order, each read off something
   the run or the record already holds, and nothing new computed to fill a
   slot: "visual representations for left and right, how many have been
   released and how many have been recharged ... How many patterns in your
   bank? How many patterns in your vault? How many patterns did you just
   release, or you just reframe, what shadow weight has adjusted ... do you
   want to run another session, we would recommend these, with a
   congratulations. If they get an achievement give them their achievement.
   We also let them know that certain rituals have been added to their
   queue. And we should have a why they're running the release in the
   patterns that they're releasing."

   WHAT IS AND IS NOT THERE, said plainly on the screen where it matters.
   The achievement is a mark from the ladder (engine/ladder.js MARKS), shown
   only when the ladder reads it now and did not before this run, so it is
   derived and never awarded. A ritual is never added to a queue by a
   release: what a release does is mark today done on any ritual already
   tracking one of its addresses (ritRelDone, round KG), and the screen says
   which of those it did, then names the practice the field calls for next
   (ritFor, the ritual page's own call) beside the one press that builds it.
   ============================================================ */
/* NO CAPTION UNDER A FIGURE, 5 December. The fifth argument was a sentence
   printed under the figure (rel-rs-m), the muted line the 27 November ruling
   strikes on every surface. It is a gloss term now, and its sentence rides on
   the label, reached on hover, tap and focus (engine/data/gloss.js, rel:). */
function relFig(lbl,n,u,was,term){
 return '<div class="rel-rs-f"><span class="rel-rs-l">'+(term?unp(term,lbl,'rel'):esc(lbl))+'</span>'
  +'<b class="rel-rs-n">'+(n==null?'–':n)+'</b>'
  +(u?'<span class="rel-rs-u">'+esc(u)+'</span>':'')
  +(was!=null&&was!==n?'<span class="rel-rs-w">was '+was+'</span>':'')+'</div>';}
/* term, when given, carries the meaning a caption under the section used to
   print, on the heading itself */
function relSect(t,body,id,term){
 return '<section class="rel-rs"'+(id?' id="'+id+'"':'')+'><h3 class="rel-rs-h">'+(term?unp(term,t,'rel'):esc(t))+'</h3>'+body+'</section>';}
/* THE SIGNATURE ACROSS THIS RELEASE, AVF-39, 10 December. A release is the
   flow in discover, play, flow, embody, and the one place the harmonic
   signature had no say was the minute it was earned: the Harmonics view
   showed the move only after a person went looking. The before and after
   are the reading either side of this run's write (relCoolDown), the same
   two points CQ and the shadow weight are read at, so nothing else lands
   between them, and the move is ahsMove (engine/harmonic.js), which is
   avatarTimeline's own rule: whole hertz, signed, and hidden under one, so
   the card and the timeline can never disagree about whether it moved.
   Numbers only, under labels whose meanings are tips: nothing here is a
   sentence Source AI composed, so nothing goes through srcLineOk, and
   nothing says why it moved. */
function relAhsOf(r){
 var sc=(typeof ahsSc==='function')?ahsSc(r):null, s=sc?ahsOf(sc):null;
 return s?{alg:s.alg, m:CQ_MODEL, hz:s.hz}:null;}
function relAhsHtml(){
 var a=RUN.ahs0, b=RUN.ahs1; if(!a||!b||typeof ahsMove!=='function')return '';
 var d=ahsMove(a,b), fig=function(term,lbl,v){
  return '<div class="rel-fig"><span class="tipu"'+unpAttr(term,'rel',lbl)+'>'+esc(lbl)+'</span><b>'+v+'</b></div>';};
 /* a move under one hertz is no move, and the results say what moved, so the
    section is left out, 25 December: it printed the figure the person came in
    with, under its own heading, as though the release had made it */
 if(d===null)return '';
 return relSect('Your signature','<div class="rel-clock" id="relrsahs">'
  +fig('before','Before',Math.round(a.hz)+' Hz')
  +fig('after','After',Math.round(b.hz)+' Hz')
  +fig('moved','Moved',(d>0?'+':'−')+Math.abs(Math.round(d))+' Hz')+'</div>');}
/* WHAT MOVED, FIRST, 25 December. The list under the heading named what was
   said and ticked it, and the one figure the release changed there, the weight
   at that address, sat eight sections down in a table. It stands on the row
   now, before and after, off the record after the save and never off the plan.
   An address the run did not move shows its tick and no figures. */
function relMoved(x){
 if(typeof x.sq0!=='number'||typeof x.sq1!=='number')return '';
 var a=fmtPct('weight',x.sq0), b=fmtPct('weight',x.sq1); if(a===b)return '';
 return '<span class="rel-relmv tipu"'+unpAttr('weight','rel','Weight')+' aria-label="Weight, '+a+' before, '+(b===PCT_DASH?'nothing':b)+' now">'
  +a+' <i aria-hidden="true">\u2192</i> <b>'+b+'</b></span>';}
/* ============================================================
   THEIR OWN WORDS, ON THE RESULTS, 25 December. The results named the
   patterns released, to a person who had written about their boss. Three
   things the record already held are shown now, all of them the person's own
   letters and none of them composed:

     THE LINE THAT STOPPED BEING HEAVY (relLighterHtml). A line they marked
     heavy, said again to its end in this rerun and not marked. The record took
     the mark off and nothing told them. Said only with the exact words kept
     with the mark. Never "cleared": not marking a line is not proof it went.

     THE STORY GOES QUIET (relQuietHtml). Up to three sentences of the entry
     this release came from. A word belongs to a released address when the point
     and the feeling are the same, and it keeps as much colour as that address
     kept weight. It drains once, 0.9 seconds, the time he picked for the
     reveal cards. A word nothing released keeps its colour; a run that moved
     nothing here draws nothing. The point is never named, only coloured.

     SOMETHING GOOD THEY SAID (relGoodHtml), from the same entry, uncoloured.
     relGoodSaid is the guard and it comes first: the light reader finds a good
     word and does not ask whose it is, so "my boss was so proud of himself"
     counts as one. Handing that back would undo the whole card. A sentence is
     shown only when I or we opens it and governs the good word, nothing in it
     turns, refuses, wishes or names someone else as the one who did it, and
     nothing in it was read as weight. Silence is the right failure.

   An entry the safety check holds shows none of it, and neither does a run
   whose save was refused. ============================================================ */
function relEntry(){
 var es=(typeof CURP!=='undefined'&&CURP&&CURP.story&&CURP.story.entries)||[], t=RUN.storyT, e=null;
 if(!RUN.saved)return null;
 if(!t){var G=relGroups('story'); if(G.length===1&&G[0].t)t=G[0].t;}
 if(t)e=es.filter(function(x){return x&&x.t===t;})[0]||null;
 return e&&e.text&&!srcSafe(e.text)?e:null;}
/* how much of its weight a word's point and feeling kept, or null when this
   release never went there */
function relKept(m){
 var f=m.fet||(typeof CHG2FET!=='undefined'?CHG2FET[m.charge]:null), a=0, b=0;
 if(!f||!m.band)return null;
 (RUN.log||[]).forEach(function(x){
  if(x.band!==m.band||x.fetter!==f||typeof x.sq0!=='number'||typeof x.sq1!=='number')return;
  a+=x.sq0; b+=x.sq1;});
 return a>0?Math.max(0,Math.min(1,b/a)):null;}
function relQuietHtml(e){
 if(!e||typeof impEntrySay!=='function')return '';
 var rows=impEntrySay(e).filter(function(r){return r.marks.some(function(m){var k=relKept(m); return k!==null&&k<.995;});}).slice(0,3);
 if(!rows.length)return '';
 /* once: a press that redraws the results finds the colour where it had got to */
 if(RUN.quietId!==RUN.id){RUN.quietId=RUN.id; RUN.quietAt=Date.now();}
 var gone=Date.now()-RUN.quietAt, mv=gone<1600&&!(typeof rbStill==='function'&&rbStill());
 return '<div class="rel-own" id="relquiet"><div class="rel-relh">'+unp('quiet','Your words','rel')+'</div>'+rows.map(function(r){
  var t=r.text, out='', pos=0;
  r.marks.forEach(function(m){
   var a=m.s-r.s, z=m.e-r.s, k=relKept(m); if(a<pos||z>t.length)return;
   var k1=k===null?1:k>0?Math.max(.08,k):0;
   out+=esc(t.slice(pos,a))+'<mark class="rel-qm'+(mv&&k1<1?' mv':'')+'" style="--c:'+esc(m.band?seatCol(m.band):'var(--dim)')+';--k:'+k1.toFixed(3)+(mv?';--d:'+(700-gone)+'ms':'')+'">'+esc(t.slice(a,z))+'</mark>';
   pos=z;});
  return '<p class="rel-ownp" data-say="reading">'+out+esc(t.slice(pos))+'</p>';}).join('')+'</div>';}
var REL_GOOD_NOT=(' but until that while though although if unless except however yet still instead because since when whenever never not no none nobody nothing without hardly barely almost nearly '
 +'wish wished hope hoped want wanted need needed try tried trying pretend pretended pretending supposed should would could might may used before once anymore only than '
 +'he she they him her them his hers their you your everyone everybody someone anyone who how being getting lie lied lying hide hid hiding hurt hurting hit drunk drinking drugs revenge off outside together then back ago ').split(' ');
function relGoodSaid(text){
 text=String(text||''); if(!text||srcSafe(text))return null;
 var L=storyLight(text); if(!L.length)return null;
 var heavy=marksOf(text,parseStory(text)), i;
 for(i=0;i<L.length;i++){
  var l=L[i], q=storyLightSentence(text,l.s), a=q[0], z=q[1], raw;
  while(a<z&&/\s/.test(text.charAt(a)))a++;
  while(z>a&&/\s/.test(text.charAt(z-1)))z--;
  if(l.over||text.charAt(z)==='?'||/["\u201c\u201d]/.test(text.slice(a,z)))continue;
  raw=text.slice(a,z).toLowerCase().replace(/\u2019/g,"'");
  if(/n't\b|\bcannot\b/.test(raw))continue;
  var ws=raw.replace(/'(m|ve|re|d|ll)\b/g,' $1').replace(/[^a-z' ]+/g,' ').split(/\s+/).filter(Boolean);
  if(ws.length<3||ws.length>24||ws.some(function(w){return REL_GOOD_NOT.indexOf(w)>=0;}))continue;
  /* I or we, first, and nothing between them and the good word but what carries it */
  if(!/^(?:(?:and|so|today|yesterday|tonight|honestly|(?:this|last|that) (?:morning|night|evening|afternoon|week|weekend)),? )?(?:i|we)(?:'(?:m|ve|re))?(?: (?:am|was|are|were|been|have|had|do|did|felt|feel|got|get|so|really|very|quite|pretty|actually|finally|both|all|a|an|bit|little|lot|much|more|just|truly|genuinely|properly))*[ ]*$/
    .test(raw.slice(0,l.s-a)))continue;
  /* a new clause straight after the good word is about somebody or something else: "so happy my boss got fired" */
  if(/\b(am|was|are|were|been|felt|feel|'m|'re)\b/.test(raw.slice(0,l.s-a))&&/^ (?:my|our|the|this|these|those|to|i|we|it|its)\b/.test(raw.slice(l.e-a)))continue;
  if(heavy.some(function(m){return m.amt>0&&m.s<z&&m.e>a;}))continue;
  return text.slice(a,z)+(/[.!]/.test(text.charAt(z))?text.charAt(z):'');}
 return null;}
function relGoodHtml(e){
 var g=e?relGoodSaid(e.text):null; if(!g)return '';
 return '<div class="rel-own rel-good" id="relgood"><span class="rel-goodi"'+unpAttr('light:bead')+'><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/></svg></span>'
  +'<div class="rel-relh">You also said</div><p class="rel-ownp" data-say="reading">'+esc(g)+'</p></div>';}
function relLighterHtml(){
 var w=RUN.saved&&RUN.rerun&&RUN.withdrawn&&RUN.withdrawn.withdrawn||[], seen={}, L=[];
 if(!CURP||typeof meterHeavyText!=='function')return '';
 w.forEach(function(k){
  var h=meterHeavyText(CURP,k); if(!h||!h.exact||h.active||L.length>2)return;
  var sp=relSplit(h.x), x=relClip((sp?sp.tail:h.x).replace(/^that /,''),180); if(!x||seen[x])return; seen[x]=1;
  var m=CURP.meter.heavyOf&&CURP.meter.heavyOf[k], d=m&&m.t?relDay(m.t):'';
  L.push('<p class="rel-ownp" data-say="reading">'+esc(x)+(d?'<em>Marked '+esc(d)+'</em>':'')+'</p>');});
 return L.length?'<div class="rel-own" id="rellighter"><div class="rel-relh">'+unp('lighter','No longer heavy','rel')+'</div>'+L.join('')+'</div>':'';}
/* ONE NEXT STEP AFTER A RELEASE, 26 December. The results ended on Back to
   journal and nothing said what came next, while the quest step or today's
   ritual sat two pages away. Today's quest step, else today's ritual, else
   nothing. A button, and only on their own record */
function relNextStep(){
 if(!CURP||!avOwn())return null;
 var t=questToday(CURP), s=t&&t.status==='active'?t.practices.filter(function(x){return !x.done&&x.type!=='release';})[0]:null;
 if(s)return {k:'quest', t:'Today\u2019s quest step', tip:s.say};
 var day=pracDay(Date.now()), r=ritPlans().filter(function(q){
  return ritActive(q,day)&&ritCovers(q,day)&&!ritEntries(day).some(function(e){return ritIsDone(e.x)&&ritKey(e.x.steps)===ritKey(q.steps);});})[0];
 return r?{k:'ritual', t:'Today\u2019s ritual', tip:ritName(r.steps)}:null;}
function relNextBtn(){
 var n=relNextStep();
 return n?'<button class="btn pri rel-act1" id="relnext" data-next="'+n.k+'" data-tip="'+esc(n.tip)+'">'+esc(n.t)+'</button>':'';}
function relNextGo(k){
 relClose();
 if(k==='quest'){setTab(TAB.INTAKE); avSub('quest');} else setTab(TAB.RITUAL);}
/* the act for one address of a finished run, on the words it was moved toward */
function relActTip(name){
 var a=actOfAddr(NODES.filter(function(n){return n.k===addrNow(name);})[0]);
 return a?' tabindex="0" data-tip-k="Do this instead" data-tip="'+esc(a.t)+'"':'';}
function relResults(){
 var t=RUN.tally||{said:0,put:0,side:null}, out='';
 /* 1. the congratulations, and a mark if this run earned one */
 /* THE APPROVED RESULTS: the congratulation and one line of hope, what was
    released as a short ticked list, and the baseline CQ before and after.
    Every figure is read off the run and the record, never typed. The count is
    every line the run said, both halves, and it is called what it counts: lines.
    The allowance's pattern is a line opened for the first time (see
    relClosing), a different number, so the word is not borrowed for this one
    (QA 20 December, rule 6: the word and the number must agree). */
 out+='<div class="rel-hero rel-node">'+(RUN.halted?'':'Congratulations! ')
  +'You released '+(t.said+t.put)+(t.said+t.put===1?' line.':' lines.')+'</div>'
  /* ENDED EARLY, said under the hero in one quiet line, real counts only; a finished run prints nothing here */
  +relEndNote()+(typeof qrMarkClosing==='function'?qrMarkClosing():'');
 var said=relEntry();
 /* and they stay on the results, for a rest turned off or skipped */
 var grip=!RUN.halted&&gripRun(); if(grip)out+='<p class="rel-own rel-gripc">'+grip.close.map(esc).join(' ')+'</p>';
 out+=relLighterHtml()+relQuietHtml(said)+relGoodHtml(said);
 if((RUN.log||[]).length)out+='<div class="rel-rel"><div class="rel-relh">Released</div>'
  +RUN.log.map(function(x){
   return '<div class="rel-relr" style="--c:'+esc(seatCol(x.band))+'"><span class="rel-seatd rel-seatd-s" aria-hidden="true">'+relSeatMark(x.band,16)+'</span>'
    +'<span class="rel-relnm">'+esc(relLogName(x))+'</span>'+relMoved(x)
    +'<svg viewBox="0 0 24 24" class="rel-ok" role="img" aria-label="Released"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>';}).join('')+'</div>';
 var _cq=compute();
 if(RUN.cq0!=null&&_cq.answered)out+='<div class="rel-base" id="relrscq"><div class="rel-baseh">'+unp('cq','Your baseline, CQ','rel')+'</div>'
  +'<div class="rel-basev"><div><b>'+RUN.cq0.toFixed(2)+'</b><span>before</span></div>'
  +'<svg viewBox="0 0 24 24" class="rel-arr" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>'
  +'<div><b>'+_cq.CQ.toFixed(2)+'</b><span>after</span></div></div></div>';
 out+=relGiftEnd();
 /* 1b. WHAT CHANGED, BEFORE ANY FIGURE, 5 December (plan R3.6). It sat at
    5, under left and right, the bank and vault, the shadow weight and CQ,
    so the person was shown the model's account of the run and then asked
    for their own. Asked here, under the line that says only what was said,
    the answer is the body's and not a reading of the numbers below it */
 out+=relAskHtml();
 /* "NEW MARK" WAS A CLAIM THE RECORD CANNOT MAKE. marksNew is what the ladder
    reads after this run and did not read before it, and nothing stores a mark
    once earned (TDD v3 1.2, unbuilt), so a mark held last week, lost when an
    undo took an axis back or a done press was taken off, and true again now
    was announced as new. What the record can say is that this release is
    where the mark became true, so that is what the card says. Stored marks,
    Block 3 of the achievements plan, are what would make "new" knowable. */
 (RUN.marksNew||[]).forEach(function(m){
  /* the badge's own picture where it has one, drawn by relRender */
  var pic=typeof BADGEART!=='undefined'&&BADGEART.has('mark:'+m.k);
  out+='<div class="rel-mark" style="--c:'+(typeof seatCol==='function'?seatCol(m.b):'var(--accent)')+'">'
   +(pic?'<canvas class="rel-mark-pic" data-badge="mark:'+esc(m.k)+'" data-d="56" aria-hidden="true"></canvas>'
    :'<svg viewBox="0 0 24 24" class="rel-mark-i" aria-hidden="true"><path d="'+esc(m.ic||'')+'"/></svg>')
   +'<span><span class="rel-mark-k">Earned on this release</span><b>'+esc(m.nm)+'</b><em>'+esc(m.d)+'</em></span></div>';});
 /* 2. left and right, mirrored, the same panels the run counted on */
 if(t.side)out+=relSect('Left and right',
  '<div class="rel-lrw">'+relSidePanel('L',t,null)+relSidePanel('R',t,null)+'</div>');
 /* 3. the bank and the vault, now and before the run */
 out+=relSect('Your patterns','<div class="rel-rs-row">'
  +relFig('Bank',RUN.bank1,RUN.bank1===1?'address held':'addresses held',RUN.bank0,'bank')
  +relFig('Vault',RUN.vault1,RUN.vault1===1?'address released':'addresses released',RUN.vault0,'vault')
  +'</div>');
 /* 4. the shadow: DQ before and after, and the weight at each seat this run
    worked, before and after, with the heavy marks made there by pile */
 var seats={}, order=[], P=relPiles();
 (RUN.log||[]).forEach(function(x){
  if(!seats[x.band]){seats[x.band]={w0:0,w1:0}; order.push(x.band);}
  seats[x.band].w0+=+x.sq0||0; seats[x.band].w1+=(x.sq1==null?+x.sq0||0:+x.sq1);});
 var dqNow=RUN.dq0!=null?compute().DQ:null;
 out+=relSect('Shadow weight',
  relShade(dqNow,RUN.dq0)
  +(order.length?'<div class="rel-seats">'+order.map(function(b){var s=seats[b], pb=P.seat[b]||{bank:0,shadow:0};
    return '<div class="rel-seat" style="--c:'+seatCol(b)+'"><b>'+esc(b)+'</b>'
     +'<span class="rel-seat-w">'+s.w0.toFixed(1)+' <i aria-hidden="true">→</i> '+s.w1.toFixed(1)+'</span>'
     +((pb.bank||pb.shadow)?'<span class="rel-seat-p">'+pb.bank+' to bank, '+pb.shadow+' to shadow</span>':'')+'</div>';}).join('')
   +'</div>':''),null,order.length?'weight':null);
 /* 4b. CQ before and after moved to the top of the screen, 19 December */
 /* 4c. the harmonic signature before and after, AVF-39, beside CQ */
 out+=relAhsHtml();
 /* 5. what changed moved to 1b, above every figure, 5 December */
 /* 5b. the lines bookmarked on the run, round QQ */
 out+=relBooksHtml();
 /* 6. why this ran, and what it carried */
 var G=relGroups('story');
 if(G.length)out+=relSect('Why this release ran',G.map(function(g){
  var why=g.ei!=null?'“'+esc(relClip(g.text,160))+'”'+(relDay(g.t)?' <em>Written '+esc(relDay(g.t))+'</em>':'')
   :relTyped()?'“'+esc(relClip(relTyped(),160))+'” <em>Your words for this release</em>'
   :RUN.qrReady?'Picked with SeaQ, with no journal entry behind it.':'Picked by hand, with no journal entry behind it.';
  return '<div class="rel-why"><div class="rel-why-t">'+why+'</div><div class="rel-gi-a">'+g.ns.map(function(n){
   return '<span style="color:'+seatCol(n.b)+'">'+esc(relName(n))+'</span>';}).join('<i aria-hidden="true">·</i>')+'</div></div>';}).join(''));
 /* 7. rituals: what this run marked, and what to build next */
 var rd=RUN.ritDone||0, call=null;
 try{call=(typeof ritFor==='function')?ritFor(compute()).called:null;}catch(e){call=null;}
 out+=relSect('Your ritual',
  '<div class="rel-rs-s rel-rs-c">'+(rd?rd+(rd===1?' ritual tracking these addresses is':' rituals tracking these addresses are')+' done for today.'
   :(RUN.halted?'A release ended early does not count as a ritual done.':'No ritual was tracking these addresses, so none was marked done.'))
  +(call?' The practice your field calls for next is '+esc(call.nm)+', '+call.min+' minutes.':'')+'</div>'
  +'<div class="rel-rs-act"><button type="button" class="btn" id="relrit">Build a ritual</button></div>');
 /* "Build a ritual puts it on your list." followed that reading, a line on
    what the button under it does, the caption the 27 November ruling
    strikes; the button says it, 5 December */
 /* 8. NO NEXT RUN IS PUSHED, 5 December. This section listed the heaviest
    addresses still held under "Run another" and said a release starts on
    them, and the foot carried a Run another button that opened the setup
    already picked. That was round QM's "do you want to run another session,
    we would recommend these". The Release flagship handoff of 3 December
    overrides it, named once here: "No unsolicited reminders or release
    recommendations. User initiates." (its D11: no automatic reminders,
    unsolicited release suggestions or forced progression). A list of what
    to release next, set in front of a person in the minute after a release,
    is exactly that. The person picks the next run themselves, on the
    Imprints page, where the bank already shows what they still hold.
    tests/relwire.js R3.11 holds it. */
 /* 9. the detail the card always carried: the heaviest lines, what the run
    reached, each address with its Heavy mark, and the expression */
 var cl=RUN.log.filter(function(x){return x.cleared;}).length;
 out+='<section class="rel-rs rel-rs-d"><h3 class="rel-rs-h">'+unp('every','Every address','rel')+'</h3>'
  +relHeaviest()+relHitRows(RUN.hits)
  +'<div class="rel-sub">'+RUN.log.length+(RUN.log.length===1?' address, ':' addresses, ')
   +t.put+(t.put===1?' reframe line, ':' reframe lines, ')+cl+' read low, '+RUN.freed+' weight freed</div>'
   +(RUN.charged&&RUN.charged.id===RUN.id?'<div class="rel-sub rel-chg">'+RUN.charged.n+' new '+(RUN.charged.n===1?'line':'lines')+' charged to your allowance.</div>':'')+'<div class="rel-log">';
 RUN.log.forEach(function(x,i){
  /* THE RETURN, ON THE SAME MARK, 5 December, the last of the three places
     the team's pick carries one imprint across the release (stRelPanel says
     the pick): the nerve mark the address wore in the bank when it was
     picked, sq0, and the one it wears now the release has been written,
     sq1, read off the record after the save (relCoolDown sets it) and never
     off the plan. A refused save restored the record, so sq1 is the weight
     the record holds, and an address the run did not move shows one mark
     twice, which is the truth. Its meaning is the tip, one sentence each. */
  var nb=(x.sq0!=null)?nerve5Of(x.sq0):null, na=(x.sq1!=null)?nerve5Of(x.sq1):null;
  var nvs=(nb&&na)?'<span class="rel-nv" tabindex="0" role="img" aria-label="'
    +esc('Nerve state, before '+nb.nm+', now '+na.nm)+'" data-tip-k="Nerve state" data-tip="'
    +esc('Before: '+nb.def+' Now: '+na.def)+'">'+nerve5Html(x.sq0)
    +'<svg class="rel-nv-to" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l5 5-5 5"/></svg>'
    +nerve5Html(x.sq1)+'</span>':'<span class="rel-nv"></span>';
  out+='<div class="rel-row'+(x.cleared?' cleared':'')+'">'
   +cr(x.band,(x.w0||0)*10,{size:'xs',raw:x.w0+' '+x.d,title:relLogName(x)+' · '+x.band+' · '+x.w0})
   +'<span>'+esc(relLogName(x))+'<em style="display:block"'+relActTip(x.name)+'>toward '+esc(x.opp||'no pole')+'</em></span>'
   +nvs
   +'<span class="seg"><button type="button" data-relfelt="'+i+'" aria-pressed="'+(!!x.felt)
    +'" aria-label="Heavy at '+esc(relLogName(x))+'">Heavy</button></span></div>';});
 /* THE BAR IS THE WHOLE OF IT, 25 December. One line of text stood here,
    Expression up or down and two sentences on what release had left, and no
    figure in it said how much was held or how much the laws had not built. */
 out+='</div>'+formulaBarHtml(formulaRead(compute()),RUN.f0,RUN.barMoved)+'</section>';
 return out;}
/* THE ADDRESS ROW, the approved pop-up's: the seat as a disc in its own
   colour, the pattern's name, a ? that names the nerve on hover, then the
   nerve's state as its mark and its words and the weight left. */
function relAddrRow(at,sqNow){
 var n=at.n, c=seatCol(n.b), st=nerve5Of(sqNow), f=fmtPct('weight',sqNow);
 var tip=(n.n?n.n+', at the '+n.b:'At the '+n.b);
 return '<div class="rel-addr" style="--c:'+esc(c)+'">'
  +'<span class="rel-seatd" aria-hidden="true">'+relSeatMark(n.b,22)+'</span>'
  +'<b class="rel-an rel-node">'+esc(relName(n))+'</b>'
  +'<span class="rel-q" tabindex="0" role="img" aria-label="'+esc(tip)+'" data-tip-k="'+esc(n.k)+'" data-tip="'+esc(tip)+'">?</span>'
  +'<span class="rel-sepv" aria-hidden="true"></span>'
  +'<span class="rel-nvw" tabindex="0" role="img" aria-label="'+esc('Nerve state '+st.nm)+'" data-tip-k="Nerve state" data-tip="'+esc(st.def)+'">'
  +nerve5Html(sqNow)+'<span>'+esc(st.nm)+'</span>'+(f!==PCT_DASH?'<b class="rel-nvp">'+esc(f)+'</b>':'')+'</span></div>';}
/* THE PROMPT AS THE APPROVED POP-UP DRAWS IT. Release: "I am letting go of"
   bold, then the six words, the one being read lit by a red drop. Reframe:
   "And now, reframe." and the chip "I know that I am" lit green. The words of
   the prompt are still whole in one hidden line, because the voice says them
   whole and the gates hold the screen to it. Which word is lit is the pass:
   pass one is the first word, then each pass the next, round again after six;
   the head statement, which says all six at once, lights none. */
var REL_SIX=['believing','perceiving','thinking','behaving','acting','feeling'];
function relLit(at){
 if(!at||at.ch[2]==='truth')return -1;
 var p=RUN.phase==='run'?RUN.pass:0;
 return p>0?(p-1)%REL_SIX.length:-1;}
function relChipsHtml(at,pr){
 if(pr.truth)return '<span class="rel-chip ref on">I know that I am</span>';
 var lit=relLit(at);
 return REL_SIX.map(function(w,i){
  return (i?'<i class="rel-dt" aria-hidden="true"></i>':'')+'<span class="rel-chip'+(i===lit?' on':(lit>=0&&i>lit?' next':''))+'">'+esc(w)+'</span>';}).join('');}
function relPrHtml(at,pr){
 return '<span class="rel-prh" aria-hidden="true">'+(pr.truth?'And now, reframe.':'I am releasing')+'</span>'
  +'<div class="rel-chips" aria-hidden="true">'+relChipsHtml(at,pr)+'</div>'
  +'<b class="rel-sr">'+esc(pr.text)+'</b><span class="rel-sr">'+esc(pr.half)+'</span>';}
function relChipSync(at,pr){
 var w=document.getElementById('relpr'); if(!w)return;
 var c=w.querySelector('.rel-chips'); if(c)c.innerHTML=relChipsHtml(at,pr);}
/* THE TWO RAILS at the card's edges, four lanes of a block each: the left
   pair is Release, red, the lane for the left channel and the lane for the
   right; the right pair is Reframe, green. A lane fills with the lines said
   in its block, and the live block's lane is the one that moves. */
REL_IC.wave='<path d="M4 8c2.2-2 3.8 2 6 0s3.8 2 6 0 3.8 2 4 0M4 13c2.2-2 3.8 2 6 0s3.8 2 6 0 3.8 2 4 0"/>';
REL_IC.rise='<path d="M12 20V5M6.5 10.5L12 5l5.5 5.5"/>';
function relRailHtml(kind,c,live,truth){
 var rel=kind==='rel', key=rel?'rel':'ref', of=rel?'relOf':'refOf', hot=(live!=null)&&(rel?!truth:!!truth);
 var nm=rel?'Release':'Reframe', ic=rel?'wave':'rise';
 function lane(s){var d=(c&&c.side&&c.side[s])||{rel:0,ref:0,relOf:0,refOf:0}, p=d[of]?Math.min(1,d[key]/d[of]):0;
  return '<span class="rel-ln'+(hot&&live===s?' on':'')+'" data-s="'+s+'" role="img" aria-label="'+esc(nm+', '+REL_SIDE[s].toLowerCase()+', '+d[key]+' of '+d[of])
   +'" data-tip-k="'+esc(nm+', '+REL_SIDE[s].toLowerCase())+'" data-tip="'+esc(d[key]+' of '+d[of]+' lines said')+'" tabindex="0"><i style="--p:'+p.toFixed(3)+'"></i></span>';}
 var said=c&&c.side?(c.side.L[key]+c.side.R[key]):0;
 return '<div class="rel-rail-'+(rel?'l':'r')+' rel-rl rel-rl-'+key+(said?'':' rel-wait')+'" id="relrl'+key+'">'
  +'<span class="rel-rh" data-tip-k="'+nm+'" data-tip="'+(rel?'Letting go: the lines that release the charge.':'Reframe: the lines that recharge.')+'" tabindex="0">'
  +'<svg viewBox="0 0 24 24" class="rel-ic" aria-hidden="true">'+REL_IC[ic]+'</svg><b>'+nm+'</b></span>'
  +'<div class="rel-lns">'+lane('L')+lane('R')+'</div>'
  +'<div class="rel-lrl" aria-hidden="true"><span>L</span><span>R</span></div></div>';}
function relRails(c,live,truth){return relRailHtml('rel',c,live,truth)+relRailHtml('ref',c,live,truth);}
function relRailSync(c,live,truth){
 ['rel','ref'].forEach(function(key){
  var e=document.getElementById('relrl'+key); if(!e)return;
  var of=key==='rel'?'relOf':'refOf', hot=key==='rel'?!truth:!!truth;
  /* a rail that has said nothing yet waits, at half strength, as in the comp */
  e.classList.toggle('rel-wait',!(c.side.L[key]+c.side.R[key]));
  [].slice.call(e.querySelectorAll('.rel-ln')).forEach(function(l){
   var s=l.getAttribute('data-s'), d=c.side[s], p=d[of]?Math.min(1,d[key]/d[of]):0;
   l.classList.toggle('on',hot&&live===s);
   l.firstChild.style.setProperty('--p',p.toFixed(3));
   l.setAttribute('data-tip',d[key]+' of '+d[of]+' lines said');});});}
/* WHERE THE PERSON WAS, said on the one action of the results. The tab the
   release was opened over, remembered at the pick. */
function relBackWord(){
 return RUN.from===TAB.STORY?(typeof STV!=='undefined'&&STV.dash?'Back to journal':'Back to story'):'Done';}
function relRender(){
 /* the tone first, so the switch below prints what is sounding now */
 relTone();
 if(typeof relMusicWatch==='function')relMusicWatch();
 var h=document.getElementById('rel'); if(!h)return;
 if(!RUN.open){relPopOut(h);return;}
 relPopIn(h); h.style.display='flex'; h.classList.remove('rel-qpop');
 /* NO FRAME, round QM: the app is out of the picture while the release is up,
    not dimmed behind it, and the compositor stops drawing a Field nobody can
    see. The onboarding stage does the same with body.ob-on. */
 document.body.classList.add('rel-on');
 /* THE STYLES GO IN BEFORE ANY PHASE DRAWS. This was called only inside the run
    phase, so the welcome, the opening and the setup drew Pause and End with an
    unsized icon and nothing to press. See the 44 rule in relCss. */
 relCss();
 /* a Quick Release session on screen is never redrawn under it, see
    relReviewedKept */
 if(relReviewedKept(h))return;
 var st=relCur(), out='', kept=false;
 /* the room's light is the seat the run is on, or will start on */
 var at0=relNow(), col0=(at0&&at0.n&&typeof seatCol==='function')?seatCol(at0.n.b):'';
 /* END IS ON THE OPENING TOO, round OZ, his words: "I can't even end the
    screen now. Priority." The opening and the welcome carried Skip and Pause
    and nothing that left, so a person who did not want a release could only
    skip it into the list. Nothing has been released at this point, so End
    here closes without committing anything. */
 /* ONE ACTION, CENTRED, IN THE SAME PLACE ON EVERY SCREEN: Begin, End
    session, End session, Done, Back. The cross at the top is the way out. */
 var endBtn='<button class="btn rel-b rel-act1" id="relstop" aria-label="End session">'+relIc('stop')+'<span>End session</span></button>';
 /* a morning whose voice stopped has one next press, reading on; the cross still ends it where it stands */
 endBtn=mornFoot()||endBtn;
 var cts0=relCounts();
 if(RUN.phase==='welcome'){
  /* the heading never carries .rel-speak: nothing here is said */
  /* THE WELCOME (REL_READY). No switches: they were set on the way in. */
  out=relShell({ph:'welcome',col:col0,
   foot:showOnly()?relExampleHtml():'<button class="btn pri rel-act1" id="relbegin">Begin</button>',
   body:RUN.morn?mornReadyHtml():relReadyHtml(relWelcome()[0],relNomSec(null))});
 } else if(RUN.phase==='opening'){
  /* The line is the synthetic voice's first, the hand over from the welcome
     to the list. The address and the prompt stand above it already, so the
     card does not change shape when the list begins. */
  var at1=relNow(), pr0=relPrompt(at1), sq1=(typeof relLive==='function'&&relLive())?relLive().sqAt(at1.n):null;
  if(sq1==null)sq1=at1.n.sq;
  out=relShell({ph:'opening',col:col0,foot:(relGuidedNow()?'<button class="btn rel-act2" id="relopskip" type="button">Skip</button>':'')+endBtn,
   rails:relRails(cts0,null,false),
   pre:'<div id="relhd">'+relAddrRow(at1,sq1)+'</div>'
    +(relGuidedNow()?'':'<div class="rel-pr in" id="relpr" data-k="'+esc(pr0.half)+'">'+relPrHtml(at1,pr0)+'</div>'),
   body:(relGuidedNow()?relThreeHtml():'<div class="rel-stage"><div class="rel-speak">'+esc(st.text)+'</div></div>')
    +'<div id="relft">'+relRunDial()+'</div>'});
 } else if(RUN.phase==='run'){
  var at=relNow();
  var ch=at.ch, n=at.n, c=seatCol(n.b), truth=ch[2]==='truth';
  /* THE WEIGHT ON THE ADDRESS ROW IS WHAT IS LEFT AT THIS ADDRESS, so it is
     where SQ is seen going down. It reads the count down, and n.sq still when
     there is none. */
  var live=relLive(), sqNow=live?live.sqAt(n):null;
  if(sqNow==null)sqNow=n.sq;
  var cts=relCounts();
  var plate=relAddrRow(at,sqNow);
  var info=relRunDial();
  var foot=endBtn;
  /* AND THE LIST IS NEVER REDRAWN UNDER A FINGER. While the run stays on one
     address the screen is rewritten around the list, and the list is only
     marked again; a new address is a new list, following the live line from
     its top. */
  var sp=relSpan(RUN.idx), car=document.getElementById('relcar'),
   hdE=document.getElementById('relhd'), ftE=document.getElementById('relft'),
   fE=document.getElementById('relfoot'), tE=document.getElementById('reltop');
  /* THE PROMPT, PINNED. It changes twice an address, at the turn into the
     reframe and back, and only then does it arrive. The lit word moves every
     line, in place. */
  var pr=relPrompt(at), prE=document.getElementById('relpr'), prH=relPrHtml(at,pr);
  if(car&&hdE&&ftE&&prE&&fE&&tE&&car.getAttribute('data-span')===sp.key){
   if(prE.getAttribute('data-k')!==pr.half){prE.setAttribute('data-k',pr.half); prE.innerHTML=prH;
    prE.classList.toggle('ref',pr.truth); prE.classList.remove('in'); void prE.offsetWidth; prE.classList.add('in');}
   else relChipSync(at,pr);
   hdE.innerHTML=plate; ftE.innerHTML=info; fE.innerHTML=foot;
   relTopSync();
   relRailSync(cts,ch[0],truth);
   var far=document.getElementById('relfar'); if(far)far.style.setProperty('--rc',c);
   kept=true;}
  else {RUN.look=false;
   out=relShell({ph:'run',cls:'rel-running',col:c,foot:foot,
    rails:relRails(cts,ch[0],truth),
    pre:'<div id="relhd">'+plate+'</div>'
     +'<div class="rel-pr'+(RUN.fromOpen?'':' in')+(pr.truth?' ref':'')+'" id="relpr" data-k="'+esc(pr.half)+'">'+prH+'</div>',
    body:'<div class="rel-mid">'+relCar(sp)+'</div><div id="relft">'+info+'</div>'});}
 } else if(relResting()){
  /* THE REST, on the screen the list ran on: his closing said on the column,
     and the time alone inside one ring. When the ring runs out relSecond draws
     the results, and there is no second screen. THE ONE ACTION IS SKIP, 25
     December. It was Done, and Done closed the card, so everybody who did not
     sit through five minutes never saw what their release did. Skip ends the
     rest and draws the results, at any time; the cross still leaves. */
  out=relShell({ph:'rest',cls:'rel-resting',col:col0,rails:relRails(RUN.tally||relCounts(true),null,false),
   body:'<div class="rel-stage">'+relClosingCol()+relSettle()+'</div>',
   foot:'<button class="btn pri rel-act1" id="relrest">Skip the rest</button>'});
 } else if(RUN.phase==='done'){
  /* THE RESULTS, the screen he called congratulations, see relResults. "A
     release empties the story, that's gone." Struck by him at round IG, with
     the rebound and completion days that rode in the same note. */
  /* THE RESULTS ARRIVE ONCE. An answer to What changed redraws this screen,
     and the stagger replaying and the screen jumping to its top under the
     press that caused it would be the screen performing at the person. So
     the entrance plays on the first draw of a run only, and the scroll
     position is carried across every redraw below. */
  var resIn=!RUN.resShown; RUN.resShown=true;
  out=relShell({ph:'done',col:col0,body:'<div class="rel-res'+(resIn?' rel-res-in':'')+'">'+relResults()+'</div>'
    +(RUN.cool<COOLING.length?'<div class="rel-sws">'+relVoiceRow()+'</div>':''),
   rails:relRails(RUN.tally||relCounts(true),null,false),
   /* no Run another here: see 8 in relResults, no next run is pushed. The one
      action goes back to where the person was */
   foot:mornRestBtn()+relNextBtn()+'<button class="btn '+(relNextStep()?'rel-act2':'pri rel-act1')+'" id="relclose">'+relBackWord()+'</button>'});
 } else if(RUN.quickLimit!=null&&RUN.qrReady){
  /* QUICK RELEASE'S READY SCREEN: Begin runs qrGo, so nothing is spent before it */
  var rq=RUN.qrReady;
  /* A POP-UP OVER THE DIMMED PAGE, 20 December, the approved comp (qrPopHtml,
     ui/quickrelease.js): the page stays behind it, so the app is not taken
     out of the picture here the way the run's full screen takes it. */
  out=qrPopHtml(rq); h.classList.add('rel-qpop'); document.body.classList.remove('rel-on');
 } else {
  var q=RUN.queue;
  /* CUT HARD, RULED 27 SEPTEMBER (round IG). His words: "a release empties
     the story, that's gone... Cost runs left, that goes away. And just a run
     release button. So it's release your selections, pace, and how many
     patterns." The price is still enforced at the door, below, and still
     nowhere else: nought left means there is no run to offer, and that
     refusal says why. The plan it runs is still meterPlan's, capped at what
     is left, and relCoolDown still charges exactly that plan. */
  /* A RERUN IS NEVER SPENT, so a spent allowance closes the new route only.
     can is whether any picked address has a line open to rerun; with none,
     the panel is exactly what it was before 22.K17 and offers no choice. */
  /* SPENT IS A NEW RUN WITH NOTHING IN ITS PLAN, 17 October. It was a
     left of nought, so three left planned nothing whole and still offered Run
     release, which would have begun a run of no lines and released every
     picked address for free at its end. The same holds where every line at
     the picked addresses is already open. */
  var left=relLeft(), spent=!RUN.rerun&&!(RUN.plan||[]).length,
   can=RUN.rerun||relRerunPlan(RUN.pick||[]).length>0, again=spent?relRerunPick():[];
  /* THE CROSS, ruled 2 October: "when I click on a protocol, if I don't want
     to run it, give me the X so I can have the option of canceling." Same
     close as Cancel, so nothing is started and nothing is charged. It sits at
     the top right of the screen now, beside the rail, where a hand goes to
     leave. 44 by 44, a ring and not a fill. */
  /* "RELEASE YOUR SELECTIONS" IS GONE, round QH: the heading's place holds the
     Story and Seat toggle, centred, and under it the carousel of what is
     about to go, by story or by seat, each with its count. */
  relClosePlan();
  var body='<div class="rel-hdt"><span class="seg" role="group" aria-label="Show what is picked by">'
   +'<button type="button" data-relgrp="story" aria-pressed="'+(RUN.grp!=='seat')+'">Story</button>'
   +'<button type="button" data-relgrp="seat" aria-pressed="'+(RUN.grp==='seat')+'">Point</button></span></div>'
   +relSetupCar(spent);
  /* A SHORTER RUN SAYS SO, IN ONE LINE, BEFORE RUN AND NEVER AFTER, 17
     October. A short allowance cut the run without a sentence. It sits under
     the count it qualifies, because at the foot of the fields it fell below
     the first screen at both widths and Run release was pressed over it. */
  var cost=(!spent&&!showOnly())?relShortSay():'';
  if(cost)body+='<div class="rel-note rel-cost" id="relcost">'+esc(cost)+'</div>';
  /* NEW OR RERUN, 22.K17, as a pressed pair the way the dose picks are. The
     rerun's price is said before Run release is offered, because a person is
     entitled to see what a run costs before they begin it. */
  if(can&&!spent)body+='<div class="rel-fields"><div class="rel-field"><span>Lines</span>'
    +'<div class="seg" role="group" aria-label="New lines or a rerun">'
    +'<button type="button" data-relmode="new" aria-pressed="'+(!RUN.rerun)+'">New</button>'
    +'<button type="button" data-relmode="rerun" aria-pressed="'+(!!RUN.rerun)+'">Rerun</button>'
    +'</div></div></div>'
   +(RUN.rerun?'<div class="rel-note">'+esc(relRerunSay())+'</div>':'');
  /* "on the plan in settings" sent a person to a section they then had to
     find. The button below opens the tiers themselves, round NZ. */
  /* THE EMPTY CARD, 17 October, the allowance review of five seats. It said
     "Nothing left to open", took Run release away and offered Close and See
     the tiers, so a person who pressed Run on a hard story met a paywall shut
     mid charge. A rerun was there and costs nothing, behind a toggle. Now the
     rerun is the first press, one tap from here to a run, money is last and
     small, and the crisis door is on the card. The story is already saved:
     stCommit wrote it before any release could be planned. */
  if(spent)body+='<div class="rel-note" id="relempty">'+esc(relEmptySay(again.length>0))+'</div>'
   +(typeof crisisBtn==='function'?'<p class="crx-line">'+crisisBtn()+'</p>':'');
  /* HOW MANY PATTERNS, RUN SPEED AND TIME, round LY: "dials that say time, run
     speed... number of patterns". Time is the length this exact plan will
     run, read off relSecFrom, the same clock the run shows once it starts. */
  /* NO DOSE ON THE MINI RELEASE. The ruled size is twelve lines said once, and
     the card before it says each line is said once, so a field offering a
     hundred is a control that turns the promised run into another one; the
     Patterns field here was how "4 lines" became four hundred (M28). The pace
     and the time stay, because the card says the person sets the pace. A
     release after this one opens with the dose back. */
  /* the pace, the patterns and the switches set a run, so on a worked example,
     where no run begins (showOnly, ruled 16 October), they are not offered:
     the voice switch there was a preference save the example refused */
  else if(!showOnly())body+='<div class="rel-fields">'
    +'<label class="rel-field"><span>Run speed</span><input type="number" id="relpace" min="0.5" max="2" step="0.05" value="'
     +RUN.pace+'"></label>'
    /* PATTERNS, round of 29 October, overriding 17 October's own ruling
       (kept for the record: that round called it Times said rather than
       Patterns, since this is how many times each line is said and the
       allowance's unit, a line opened, is never what a dose spends). His
       words today put it back to Patterns on the Story page's own
       matching field (ui/storyui.js, stRelPanel), so this one reads the
       same word rather than disagree with it again. */
    +(relMiniNow()?'':'<label class="rel-field"><span>Patterns</span><input type="number" id="reldose" min="1" max="'
     +REL_DOSES[REL_DOSES.length-1]+'" step="1" value="'+RUN.dose+'"></label>')
    +'<div class="rel-field"><span>Time</span><b class="rel-time">'+relMMSS(relNomSec(null))+'</b></div>'
    /* his three, as quick picks on the same number */
    +(relMiniNow()?'':'<div class="rel-field"><span>Left and right</span><div class="seg" role="group" aria-label="Times each line is said, left and right">'
     +REL_DOSES.map(function(d){return '<button type="button" data-reldose="'+d+'" aria-pressed="'
      +(RUN.dose===d)+'">'+d+'</button>';}).join('')+'</div></div>')
    +'</div>';
  /* and no switch for a run that cannot begin */
  if(!spent&&!showOnly())body+=relSws(null);

  out=relShell({ph:'setup',col:col0,body:body,
   right:'<button type="button" class="rel-x" id="relx" aria-label="Cancel" title="Cancel">'+relIc('x')+'</button>',
   /* THE BUTTON IS NOT THERE WHEN THERE IS NOTHING TO SPEND. A disabled Begin
      would be a control the panel is still offering, and the honest reading of
      a spent allowance is that this run does not exist yet. */
   /* AND NOT ON A WORKED EXAMPLE, ruled 16 October. The card is a reading,
      what a release would take and how long it would run, and that stays.
      Begin is the run, so on an example it is the preview line in its place
      (showNote, ui/personas.js), and a Begin that could not begin is not
      drawn, for the reason the spent case above gives. Close and not Cancel,
      because nothing was started that could be cancelled. */
   foot:(showOnly()
    ?showNote('release','rel-show')+'<button class="btn" id="relcancel">Close</button>'
    :(spent
     ?(again.length?'<button class="btn pri" id="relrerun">'+(again===RUN.pick?'Rerun these':'Rerun your heaviest')+'</button>':'')
      +'<button class="btn" id="relcancel">Close</button>'
      +'<button type="button" class="rel-lk" id="relplan">See the tiers</button>'
     :'<button class="btn" id="relcancel">Cancel</button>'
      /* RELEASE, not Run release, round of 29 October: see the ruling at
         the matching button in ui/storyui.js, stRelPanel. */
      +'<button class="btn pri" id="relgo">Release</button>'))});}
 var sc0=document.getElementById('relsc'), keepY=(sc0&&sc0.closest('[data-ph]')
  &&sc0.closest('[data-ph]').getAttribute('data-ph')==='done'&&RUN.phase==='done')?sc0.scrollTop:0;
 if(!kept)h.innerHTML=out;
 h.querySelectorAll('.rel-mark-pic').forEach(function(c){BADGEART.tile(c,c.getAttribute('data-badge'),5,'lit');});
 if(keepY){var sc1=document.getElementById('relsc'); if(sc1)sc1.scrollTop=keepY;}
 if(RUN.phase==='done')formulaBarGo(h,function(){RUN.barMoved=true;});
 if(RUN.phase==='run'){if(!kept)relCarBind(); relCarSync(kept);}
 var b;
 relGcBind(); mornBind(h);
 h.querySelectorAll('[data-relgrp]').forEach(function(el){el.onclick=function(){
  var g=this.getAttribute('data-relgrp'); if(RUN.grp===g)return;
  RUN.grp=g; RUN.gfocus=0; relRender();};});
 /* BEGIN IS THE HAND OVER, and the press a browser needs before it will make
    a sound. The technical requirement and the ritual are the same press. */
 if((b=document.getElementById('relgo')))b.onclick=relBegin;
 if((b=document.getElementById('relbegin')))b.onclick=relStart;
 /* a microphone refused on an earlier visit turns the bank line to tap */
 if((b=h.querySelector('.rel-bankline'))&&ppMicOn())ppBankAsk(b,ppBankRel);
 if((b=document.getElementById('relmine')))b.onclick=relMine;
 if((b=document.getElementById('relqrwalk')))b.onclick=function(){if(RUN.qrWalk)RUN.qrWalk.go();};
 if((b=document.getElementById('relqrgo')))b.onclick=function(){
  var r=RUN.qrReady; if(!r||r.going||typeof qrGo!=='function')return;
  var go=function(){
   if(RUN.qrReady!==r||r.going)return;
   /* a release CQ set up on the open talk is begun as its spoken yes begins
      it, so the story is kept either way (hubBeginPress, ui/hub.js) */
   if(typeof hubBeginPress==='function'&&hubBeginPress())return;
   if(typeof sfx==='function')sfx('begin',true);
   qrWalk(r,function(){qrGo(r.text,r.ids,r.limit,r.total,r.marks);});};
  if(!ftBefore(go))go();};
 /* RERUN THESE, the empty card's first press: the rerun plan for what is
    picked, or for the heaviest addresses already opened when nothing picked
    is (relRerunPick), and the run begins on the same press. relMode narrows
    the queue to what the rerun plan reaches, so nothing unsaid is released. */
 if((b=document.getElementById('relrerun')))b.onclick=function(){
  var q=relRerunPick(); if(!q.length)return;
  RUN.pick=q.slice(); relMode(true); relBegin();};
 if((b=document.getElementById('relskip')))b.onclick=function(){
  RUN.phase='run';RUN.line=0;RUN.idx=0;RUN.pass=0;relStep();};
 /* the cross and the Cancel button are one close, and it says what did not
    happen, because closing a dialog with nothing said leaves a person unsure
    whether anything was spent */
 if((b=document.getElementById('relcancel')))b.onclick=relCancel;
 /* THE CROSS ENDS WHAT IS RUNNING, where it stands: before a list it closes
    and charges nothing, on the list it is End session (charges only what was
    reached), on the rest and the results it leaves. */
 if((b=document.getElementById('relx')))b.onclick=function(){
  if(RUN.phase==='run'&&relReach()>0){RUN.halted=true;relCoolDown();return;}
  if(RUN.phase==='done'){relClose();return;}
  if(RUN.phase==='welcome'||RUN.phase==='opening'||RUN.phase==='run'){
   relClose(); status('Release ended. Nothing was released and nothing was charged.'); return;}
  relCancel();};
 if((b=document.getElementById('relqbook')))b.onclick=function(){
  status('A bookmark marks a line while the session runs. Press Begin first.','warn');};
 /* the same call the profile button makes, which is the one route to that
    surface and goes through setTab so the folded surface ruling holds. */
 /* ROUND NZ. This went to Settings and landed on whichever section was last
    open, the sign in form by default, which says nothing about a plan. It
    opens Billing at the tiers now, ui/plans.js, still through setTab. */
 /* AND SINCE 17 OCTOBER IT OPENS THE PAYWALL, over the screen, with nothing
    marked, because nothing locked was pressed. A lock's See tiers opens the
    paywall (ui/lock.js), and two buttons that say see the tiers must land in
    one place. Billing is one press from the paywall's foot. */
 if((b=document.getElementById('relplan')))b.onclick=function(){relClose();
  if(typeof paywallOpen==='function')paywallOpen(null,null);
  else if(typeof planTiersOpen==='function')planTiersOpen(); else setTab(TAB.SETTINGS);};
 if((b=document.getElementById('relrest')))b.onclick=relRestSkip;
 if((b=document.getElementById('relclose')))b.onclick=relClose;
 if((b=document.getElementById('relnext')))b.onclick=function(){relNextGo(this.getAttribute('data-next'));};
 if((b=document.getElementById('relrit')))b.onclick=function(){var lg=RUN.log.slice();relClose();ritOpen(lg);};
 /* END, ON EVERY PHASE. Before the list there is nothing to commit, so End
    closes and says nothing was released and nothing was charged. On the list
    it runs the cooldown over what was reached and charges only that. At the
    very first line, before a single pass has been said, there is nothing
    reached, so it is the same close and not a cooldown over an empty run. */
 if((b=document.getElementById('relstop')))b.onclick=function(){
  if(RUN.phase==='welcome'||RUN.phase==='opening'||(RUN.phase==='run'&&relReach()===0)){
   relClose(); status('Release ended. Nothing was released and nothing was charged.'); return; }
  RUN.halted=true;relCoolDown();};
 /* Pause stops the voice mid word. Resume says the line again from its start,
    because half a statement is not one. */
 if((b=document.getElementById('relopskip')))b.onclick=relOpenSkip;
 if((b=document.getElementById('relpause')))b.onclick=function(){
  RUN.paused=!RUN.paused;
  if(RUN.morn&&!RUN.paused)RUN.morn.lost=false;
  /* the elapsed clock stops with the run and does not count the pause */
  if(RUN.paused)relPauseNow();
  else {if(RUN.pauseAt)RUN.pausedMs+=Date.now()-RUN.pauseAt; RUN.pauseAt=0;
   /* A deliberate Play press retries a failed voice at the current step. */
   if(relListenMode())RUN.studioLost=false;
   relStep();}};
 if((b=document.getElementById('relbook')))b.onclick=relBookToggle;
 if((b=document.getElementById('reldose')))b.onchange=function(){
  RUN.dose=Math.max(1,Math.min(REL_DOSES[REL_DOSES.length-1],Math.round(+this.value)||1));relRender();};
 h.querySelectorAll('[data-reldose]').forEach(function(el){el.onclick=function(){
  RUN.dose=+this.getAttribute('data-reldose');relRender();};});
 h.querySelectorAll('[data-relmode]').forEach(function(el){el.onclick=function(){
  relMode(this.getAttribute('data-relmode')==='rerun');};});
 /* WHAT CHANGED, one press. relAnswer writes and then redraws the card, so
    the answer is shown as kept only once it is. Skip writes nothing. */
 h.querySelectorAll('[data-relsaid]').forEach(function(el){el.onclick=function(){
  relAnswer(this.getAttribute('data-relsaid'));};});
 h.querySelectorAll('[data-relskip]').forEach(function(el){el.onclick=relAskSkip;});
 /* HIT, HOLD, NOT A HIT, one press each, through relHitPress */
 h.querySelectorAll('[data-relhit]').forEach(function(el){el.onclick=function(){
  relHitPress(this.getAttribute('data-relhit'),this.getAttribute('data-relcmd'));};});
 /* the same three marks, said, through relHitVoice (relHvToggle above) */
 if((b=document.getElementById('relhitv')))b.onclick=relHvToggle;
 /* a mark changes one attribute and the log entry under it, never the card:
    the cooldown is still being said and a redraw would move the list */
 h.querySelectorAll('[data-relfelt]').forEach(function(el){el.onclick=function(){
  var x=RUN.log[+this.getAttribute('data-relfelt')]; if(!x)return;
  x.felt=!x.felt; this.setAttribute('aria-pressed',String(x.felt));};});
 if((b=document.getElementById('relpace')))b.onchange=function(){
  RUN.pace=Math.max(0.5,Math.min(2,Math.round((+this.value||1)*20)/20));relRender();};
 /* Guided and Audiobook both permit narration with acoustic sound.
    An acoustic change never restarts the spoken line. */
 if((b=document.getElementById('reltone')))b.onclick=function(){relAudioSet('tone',!relToneOn());relRender();};
 if((b=document.getElementById('relmusic')))b.onclick=function(){relAudioSet('music',!relMusicOn());relRender();};
 if((b=document.getElementById('relvoice')))b.onclick=function(){
  var on=!relVoiceWanted();relAudioSet('voice',on);
  RUN.studioLost=false;
  var live=RUN.open&&!RUN.paused&&(RUN.phase==='welcome'||RUN.phase==='opening'||RUN.phase==='run'
    ||(RUN.phase==='done'&&RUN.cool<COOLING.length));
  relHush(); if(live)relStep(); else relRender();};
 if((b=document.getElementById('relvoicepick')))b.onchange=function(){
  var choice=this.value; if(['marin','cedar','coral','sage'].indexOf(choice)<0)return;
  uiSet('voiceName',choice); RUN.studioLost=false;
  var live=RUN.open&&!RUN.paused&&RUN.phase!=='idle'&&!(RUN.phase==='done'&&RUN.cool>=COOLING.length);
  if(live){relHush();relStep();}else relRender();
 };
 if((b=document.getElementById('relplaymode')))b.onchange=function(){
  var mode=this.value==='listen'?'listen':'guided';
  relAudioSet('releaseMode',mode,mode==='listen'?'voice':null);
  RUN.studioLost=false;
  var live=RUN.open&&!RUN.paused&&RUN.phase!=='idle'&&!(RUN.phase==='done'&&RUN.cool>=COOLING.length);
  if(live){relHush();relStep();}else relRender();
 };
 if((b=document.getElementById('reltonevolume')))b.onchange=function(){relAudioSet('toneVolume',Math.max(0,Math.min(1,+this.value/100)));bedVolume(relAudioVolume('toneVolume'));};
 if((b=document.getElementById('relvoicevolume')))b.onchange=function(){relAudioSet('voiceVolume',Math.max(0,Math.min(1,+this.value/100)));studioVolume(relAudioVolume('voiceVolume'));};
 if((b=document.getElementById('relbuzz')))b.onclick=function(){uiSet('buzz',!relBuzzOn());relRender();};
 if((b=document.getElementById('relrestsw')))b.onclick=function(){uiSet('restoff',relRestOn());relRender();};
 /* MARK BY VOICE, this run only. Off stops listening at once. On opens the
    microphone at Begin, or now if the lines are already playing */
 if((b=document.getElementById('rellv')))b.onclick=function(){
  RUN.lv=!RUN.lv;
  if(!RUN.lv)relLvStop();
  else if(RUN.open&&(RUN.phase==='welcome'||RUN.phase==='opening'||RUN.phase==='run'))relLvStart();
  relRender();};}
