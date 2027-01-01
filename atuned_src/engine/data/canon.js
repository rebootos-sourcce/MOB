
/* ============================================================
   SAB33 · the 33-saboteur library. Each row is
   [name, [[charge, lo, hi], ...]]. A range is a BAND, not a floor:
   below it the saboteur has not formed, above it the charge has
   escalated past this one into a heavier profile.

   PORTED 2026-09-20 FROM SNIFFER_SPEC.md SECTION 3, which the owner rules is
   canon and not a proposal. The shipped table and the spec's table carried the
   same 33 names in the same shape and disagreed on 17 of the 33 rows, so this
   is not a tuning change, it is two vocabularies being reduced to one.

   WHAT WAS WRONG WITH THE SHIPPED TABLE, measured before it was touched with
   proto/sniffer/sab.js rather than argued:

     17 of 33 rows carried different numbers or different fetters.
     5 rows changed arity. the spec gives Victim, Judge, Martyr and Control
       Freak a third fetter and reduces Innocent to one.
     2 rows keyed on `anxiety`, WHICH IS NOT ONE OF THE NINE AXES. core.js
       papered over it with `L.anxiety=L.anticipation`, so Avoider and Restless
       were being read off a term the instrument does not score.
     Apathy keyed NOTHING. The shipped table never mentioned apathy or
       anticipation, so one of the nine axes fired no saboteur at all while the
       spec keys twelve rows on it. That is the single largest thing this port
       fixes and no amount of retuning the other sixteen rows would have found
       it.

   KEYS ARE THE ENGINE'S OWN CHARGE VOCABULARY, lowercase, with the Sad axis
   spelled `sadness`, so CHG2SEAT and sabLevels keep working across the port
   with no change to either file. Anticipation is spelled out where the shipped
   table said anxiety. Nothing here is transliterated by hand twice: the same
   table is transcribed once more in proto/sniffer/bands.js and the gate asserts
   the two agree row for row, so a typo in one is a failure rather than a
   silent disagreement.

   WHAT THE PORT MOVES, measured on the 14 stated profiles in people.js with
   proto/sniffer/cohort.js. Every profile but Rosa reads differently. Ana's
   third saboteur goes from Judge to Manipulator, Derek loses Avoider
   altogether, and Lance goes from nothing to Innocent. Readings in this
   product have moved.
   ============================================================ */
var SAB33=[
 ["Negotiator",     [["fear",4,6],["apathy",3,5]]],
 ["Micromanager",   [["fear",7,10],["anger",5,8]]],
 ["Victim",         [["sadness",6,8],["anger",5,7],["apathy",2,5]]],
 ["Perfectionist",  [["disgust",5,7],["anger",4,6]]],
 ["Pleaser",        [["apathy",3,5],["fear",3,8]]],
 ["Hyper-Achiever", [["apathy",5,7],["fear",4,8]]],
 ["Hyper-Rational", [["shock",2,4],["disgust",3,6]]],
 ["Hyper-Vigilant", [["fear",7,9],["anger",5,7]]],
 ["Restless",       [["apathy",5,7],["fear",2,4]]],
 ["Stickler",       [["disgust",4,6],["anger",4,6]]],
 ["Judge",          [["disgust",6,8],["anger",5,7],["apathy",3,6]]],
 ["Deflector",      [["shame",4,6],["anger",4,6]]],
 ["Dramatizer",     [["shock",6,8],["sadness",4,6]]],
 ["Worrywart",      [["fear",6,8],["sadness",3,5]]],
 ["Loner",          [["sadness",6,8],["fear",5,7]]],
 ["People-Pleaser", [["apathy",4,6],["shame",3,5]]],
 ["Skeptic",        [["disgust",5,7],["shock",3,5]]],
 ["Dreamer",        [["apathy",3,5],["sadness",2,4]]],
 ["Procrastinator", [["fear",4,6],["sadness",3,5]]],
 ["Imposter",       [["shame",5,7],["fear",4,6]]],
 ["Aggressor",      [["anger",6,9],["apathy",4,7]]],
 ["Martyr",         [["sadness",6,8],["shame",5,7],["apathy",3,5]]],
 ["Cynic",          [["disgust",6,8],["sadness",4,6]]],
 ["Manipulator",    [["anger",5,8],["apathy",4,7]]],
 ["Overthinker",    [["fear",5,7],["shame",4,6]]],
 ["Escapist",       [["apathy",4,6],["fear",6,8]]],
 ["Nihilist",       [["disgust",7,9],["sadness",5,7]]],
 ["Innocent",       [["fear",2,4]]],
 ["Pessimist",      [["sadness",5,7],["fear",4,6]]],
 ["Catastrophizer", [["fear",8,10],["sadness",6,8]]],
 ["Enabler",        [["apathy",3,5],["shame",4,6]]],
 ["Control Freak",  [["fear",7,9],["anger",5,7],["anticipation",5,7]]],
 ["Avoider",        [["apathy",6,8],["fear",5,7]]]];

/* ============================================================
   THE BAND EDGE. Ruled: "a band edge is a ramp, not a cliff."

   The shipped rule, in core.js sabLevels and sab33Detect, was a three step
   staircase over a level ROUNDED TO AN INTEGER FIRST: full membership flat
   across the band, a half step at exactly one integer outside it, zero beyond.
   Two things follow from that and both are defects.

   The rounding means the spec's own example is not quite the bug. 6.9 and 7.1
   both round to 7, so they are in fact the same answer. The cliff is real and
   it sits at x.5, not at the band edge: 6.4 and 6.6 are different answers, and
   nothing about a body changes across a fifth of a point.

   And flat-inside cannot express "intensity peaks inside the band", which the
   spec states outright. A reading at the very edge of the band and a reading
   dead centre were the same number.

   EVERY WIDTH HAS A REASON. Measured with proto/sniffer/ramp.js, which checks
   itself against a known good case in both directions and refuses to run if
   either fails.

   SAB_EDGE 0.75   membership at the band edge. Not 1, because a peak needs
                   somewhere to fall to. Not lower, because the edge is inside
                   the band the canon states and must not read as half absent.
   SAB_BELOW 2     points under the low edge before membership reaches zero.
                   Two, so a reading ONE point under the band, which the spec
                   calls the normal condition of a reader, keeps half the
                   membership it would have had at the edge. One would put the
                   normal error at zero, which is the failure being fixed.
   SAB_ABOVE 3     points over the high edge before zero, wider than below on
                   the spec's own asymmetry, "tapers above it". The reason it
                   is asymmetric: the low edge is a threshold of PRESENCE and
                   under it the configuration has not formed, while the high
                   edge is a threshold of DISPLACEMENT and over it the
                   configuration HAS formed and is being overrun by a heavier
                   one. Evidence that decays is not evidence that never arrived.

   WHAT THE RAMP BUYS, AND WHAT IT DOES NOT. Stated plainly because the
   measurement did not say what this seat expected.

   It buys resolution. The largest move in confidence one tenth of a point of
   input can cause falls from 0.5000 to 0.0375, thirteen times finer. That is
   the whole of the "no practitioner reads a body to a tenth of a point"
   argument and it needs no cohort to establish.

   It buys steadiness. Mean absolute move in confidence under an off by one
   reading falls 9 to 15 percent.

   IT DOES NOT BUY SET AGREEMENT, and the first measurement said so: behind a
   hard floor the ramp scored 54.4 against the staircase's 58.8, WORSE. The
   finding is that a ramp inside the membership does nothing while the OUTPUT
   is still a cliff. The edge simply moved from the band to the floor. That is
   why sniffStory emits ranked confidence with no boolean firing set, and why
   this file carries no firing threshold at all.
   ============================================================ */
var SAB_EDGE=0.75, SAB_BELOW=2, SAB_ABOVE=3;
function sabMember(lvl,lo,hi){
 var m=(lo+hi)/2, h=(hi-lo)/2;
 if(lvl>=lo&&lvl<=hi) return h>0?1-(1-SAB_EDGE)*Math.abs(lvl-m)/h:1;
 if(lvl<lo)  return Math.max(0,SAB_EDGE*(1-(lo-lvl)/SAB_BELOW));
 return Math.max(0,SAB_EDGE*(1-(lvl-hi)/SAB_ABOVE));}

/* COMBINING THE FETTERS. The geometric mean, and the spec's own sentence is
   the argument: "a saboteur is a configuration of fetters at specific
   intensities. Break the co-mingling and the saboteur is gone." An arithmetic
   mean cannot go. On a three part row it averages 1, 1 and 0 to 0.67 and fires
   with one fetter entirely absent, and the shipped code used the arithmetic
   mean. It had no three part rows so it never showed; the port adds four, so
   this stopped being academic at the moment the table landed. */
function sabFetters(parts,L){
 var p=1;
 for(var i=0;i<parts.length;i++){
  var f=sabMember(L[parts[i][0]]||0,parts[i][1],parts[i][2]);
  if(f<=0) return 0;
  p*=f;}
 return Math.pow(p,1/parts.length);}

/* ============================================================
   SPECIFICITY. How much a row is worth once its fetters are read.

   TWO WEIGHTS, AND BOTH ARE DERIVED RATHER THAN TYPED.

   1. ARITY. A configuration naming one fetter is the least specific claim in
      the table and a configuration naming three is the most, so confidence
      scales with how much the row had to find. This is the same rule
      lexicon.js already applies to a bare axis noun taking its family floor:
      less specific evidence is worth less. It is also the fix for a defect the
      port introduced and this seat did not expect. The spec reduces Innocent
      to a single fetter, Fear 2 to 4, and a one part row beats a multi part row
      under ANY conjunctive combination because it has nothing to disagree with.
      Measured on the 14 stated profiles, Innocent reached the top three in 38.4
      percent of runs, which is the "fires on everything" shape the spec warns
      about, moved from Avoider onto Innocent by the port itself.

   2. AVOIDER, held low on the owner's ruling. The spec: "Avoider fires in 81
      percent of runs and costs 0.1 points. Weight it low or your sniffer will
      report Avoider on everything." The ruling is implemented. THE PREMISE IS
      NOT TRUE OF THIS POPULATION and it is raised rather than buried: measured
      on the ported bands over the 14 stated profiles, Avoider reaches the top
      three in 1.4 percent of runs, not 81. Whatever cohort produced 81 is not
      in this repository. The weight is applied because he ruled it; this seat
      reports that on the data here it suppresses a row that was already quiet,
      and that Innocent is the row his sentence actually describes.
   ============================================================ */
var SAB_ARITY={1:0.80,2:1.00,3:1.10};
var SABW={Avoider:0.55};
function sabWeight(nm,parts){
 return (SABW[nm]!==undefined?SABW[nm]:1)*(SAB_ARITY[parts.length]||1);}

/* THE CONFIDENCE, 0 to 1. Fetter membership times specificity, clamped,
   because a weight over 1 must not manufacture certainty. */
function sabConfidence(nm,parts,L){
 var f=sabFetters(parts,L);
 if(f<=0) return 0;
 return Math.max(0,Math.min(1,f*sabWeight(nm,parts)));}

/* the authored clinical composition per saboteur. the original carried this
   and never read it; it is the sub-line on every named saboteur drill now. */
var SABAUTH={
 'Hyper-Achiever':"Fear of being ordinary + Overwork + Worth tied to output",
 'Restless':"Intolerance of stillness + Novelty seeking + Avoidance",
 'Stickler':"Rigidity + Correction of others + Fear of disorder",
 'Judge':"Othering + Contempt + Certainty without evidence",
 'Worrywart':"Rehearsal of disaster + Fear + Illusion of preparedness",
 'Skeptic':"Pre-emptive doubt + Disgust + Refusal to be moved",
 'Dreamer':"Retreat into the possible + Sadness + Avoidance of the actual",
 'Aggressor':"Aggression + Cruelty + Self-importance",
 'Manipulator':"Covert control + Dishonesty + Fear of direct request",
 'Nihilist':"Refusal of meaning + Contempt + Despair worn as clarity",
 'Innocent':"Refusal to see + Shock + Deference",
 'Catastrophizer':"Terminal forecasting + Fear + Grief taken in advance",
 'Control Freak':"Anxiety + Micromanagement + Distrust of others' hands",
 'Imposter':"Shame + Anticipation of exposure + Discounting of evidence",
 'People-Pleaser':"Self-erasure + Fear of rejection + Approval as safety",
 'Avoider':"Fear of confrontation + Delusion + Laziness",
 'Bully':"Aggression + Cruelty + Self-importance",
 'Codependent':"Fear of abandonment + Lack of self-esteem + Dependency",
 /* S02, renamed by the owner on 18 October. Keyed by the name the reading
    prints, because both routes in compute() look this up by s.nm. */
 'Micromanager':"Anxiety + Manipulation + Impatience",
 'Critic':"Self-hatred + Judgment of others + Perfectionism",
 'Cynic':"Doubt + Procrastination + Lack of effort",
 'Deflector':"Insecurity + Dishonesty + Pretending",
 'Dramatizer':"Craving for attention + Emotional instability + Exaggeration",
 'Enabler':"Need to be needed + Self-neglect + Overindulgence",
 'Escapist':"Overindulgence in fantasies + Apathy + Sensual desire",
 'Hero':"Pride + Overcommitment + Self-importance",
 'Hyper-Rational':"Dismissal of emotions + Arrogance + Skepticism",
 'Hyper-Vigilant':"Paranoia + Panic + Fear",
 'Intellectualizer':"Stuck In My Head + Detachment from feelings + Arrogance",
 'Loner':"Distrust + Fear of intimacy + Independence",
 'Martyr':"Self-pity + Resentment + Sacrificial over-giving",
 'Negotiator':"Doubt + Procrastination + Lack of effort",
 'Nonconformist':"Rebellion against norms + Pride + Isolation",
 'Overthinker':"Anxiety + Doubt + Procrastination",
 'Perfectionist':"Fear of failure + Excessive desire for wealth + Overindulgence",
 'Pessimist':"Nihilism + Hopelessness + Cynicism",
 'Pleaser':"Need for approval + Fear of rejection + Lack of moral dread",
 'Procrastinator':"Avoidance + Doubt + Fear of failure",
 'Rebel':"Resentment against authority + Pride + Hostility",
 'Savior':"Need to rescue + Self-importance + Neglect of own needs",
 'Victim':"Sadness + Self-loathing + Hopelessness"};

/* archetype rolls up from its primary saboteur. wired into the archetype drill. */
var ARCH18=[['Warrior','Micromanager','Solar'],['Caregiver','Pleaser','Heart'],
 ['Creator','Stickler','Throat'],['Sage','Hyper-Rational','3rd Eye'],
 ['Jester','Avoider','Sacral'],['Lover','Hyper-Vigilant','Heart'],
 ['Magician','Victim','Crown'],['Innocent','Restless','Root'],
 ['Outlaw','Judge','Solar'],['Ruler','Hyper-Achiever','Crown'],
 ['Explorer','Avoider','Sacral'],['Orphan','Worrywart','Root'],
 ['Hero','Hyper-Achiever','Solar'],['Everyman','Pleaser','Heart'],
 ['Mentor','Stickler','3rd Eye'],['Shadow','Judge','Solar'],
 ['Shapeshifter','Restless','Sacral'],['Healer','Hyper-Vigilant','Heart']];

const BANDS=['Root','Sacral','Solar','Heart','Throat','3rd Eye','Crown'];
/* Hue is the language and does not move. Chroma comes down 30 to 40 percent on
   the warm three, which carry the arousal, and slightly on the cool four, which
   are already doing the calming work. Full chroma is reserved for ALARM.

   AND THE FAMILY NOW READS AS ONE. Ruled: "some of these colours are dull and
   some are vibrant, punch the dull ones up about ten percent, on the dark
   version." Three sat outside the group: Crown at 41 saturation, Heart at 43
   and Root at 46, against 54 to 57 for the other four. Each of those three
   takes ten points of saturation with hue and lightness held, which closes the
   spread from 17 points to 7. Contrast on the dark ground was checked after,
   and the lowest of the seven is Root at 4.8 to 1. */
const PAL={'Root':'#D6524C','Sacral':'#D8924E','Solar':'#DABF6A','Heart':'#5FD5A6',
 'Throat':'#5EBBDB','3rd Eye':'#7D93E0','Crown':'#A77EDB'};
/* THE THIRD PALETTE. Lumen puts paper under the rails and keeps the centre
   stage at 101010, and its whole brief is vibrancy, so neither of the other
   two fits: the dark palette is invisible on paper and the Snow palette is
   deepened ink, which is the opposite of what was asked for. Full chroma,
   chosen to hold on paper and on the black stage both. */
const PAL_VIVID={'Root':'#F02E3C','Sacral':'#FF7A00','Solar':'#C79200','Heart':'#00A85C',
 'Throat':'#0091C4','3rd Eye':'#3D5AFE','Crown':'#9B27E8'};
/* THE FIELD, PUNCHED. 18 December, rule 137, his words: "the colors of the
   entire center column feel washed out... we want to punch up the overall
   colors. So there's a bit more kind of saturation or contrast between them
   and the background. But I like the atmosphere the way that it is." PAL
   pushed up in OKLCH chroma by 1.08, hue and lightness held (the art team's
   field14.json, K 1.08, DL 0), so at full charge the field matches the Flow
   cells' saturation. The canvas reads it where it read PAL, through bc() in
   ui/component.js, and nowhere else: PAL itself is untouched, so every other
   surface keeps its colours. */
const PAL_FIELD={'Root':'#DF4743','Sacral':'#DC9044','Solar':'#DEBE59','Heart':'#52D7A4',
 'Throat':'#49BDE2','3rd Eye':'#7791EF','Crown':'#A97AE3'};
const PAL_LIGHT={'Root':'#9B4B47','Sacral':'#8E6231','Solar':'#7E6C29','Heart':'#2A7A5C',
 'Throat':'#2C6F88','3rd Eye':'#4C5F9E','Crown':'#6E5490'};
const GOLD='#7EB8D4', ALARM='#FF2E1F';   /* the accent. blue, ruled. */

/* the seat glyphs. the direction's vocabulary: each seat has a mark, so the
   ring can name where it sits without a word. */
const SEATGLYPH={
 'Root':'<path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z"/>',
 'Sacral':'<path d="M12 4c4 4 4 12 0 16-4-4-4-12 0-16z"/>',
 'Solar':'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 'Heart':'<path d="M12 20s-7-4.5-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.5-7 9-7 9z"/>',
 'Throat':'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 3"/>',
 '3rd Eye':'<circle cx="12" cy="12" r="3"/><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/>',
 'Crown':'<path d="M12 3v18M3 12h18"/>',
 '_':'<circle cx="12" cy="12" r="7"/>'};

/* ============================================================
   THE NINE POLED AXES. Poles ruled 14 September 2026 for
   Anticipation, Surprise and Shock; the other six follow the same
   binary: a held state and its coherent opposite.

   FOUR OPPOSITES MOVED TO THE BOOK'S OWN, 21 November. This table and the
   book's HARM rows (engine/data/kb.js, E60 to E68) named different opposites
   for four of the nine, so the Wisdom school card printed "toward Trust"
   beside a book entry titled "Fear · Safety" and had to hide the book's
   text to avoid contradicting itself (childBookSays, ui/drills.js). His
   words: "it would be anger, calm, apathy, joy, sad, happy." So Anger is
   Calm (was Equanimity, which is also E34, a law, one word on two things),
   Apathy is Joy (was Vitality, which is also the X reading on the rail),
   and Sad is Happy (was Joy, which now belongs to Apathy, the pairing the
   book's own E64 and E66 already printed). Fear is Safety (was Trust): he
   did not name Fear in that sentence, so this one is the team's own
   extension of his pattern, siding with the book as he did on the other
   three, and it is his to overturn. SPEC_POLE (engine/sniff.js) already
   carried all four of the book's words, so it agrees with this table now.

   THE THREE THAT ARE NOT A SIMPLE PAIR. His words, same message: "Shock,
   surprise, anticipation are different ones, and they actually include
   sub-behaviors like anticipation or excitement and anxious for
   anticipation." So those three carry `sub`, the one field added to this
   table: a list of the named forms the emotion runs as, each with its
   valence, `wanted` for the adaptive form and `unwanted` for the one that
   loads the nerve, and one line `d` in this file's voice. Excitement and
   Anxious are his. The other four (Alert and Frozen for Shock, Delight and
   Startle for Surprise) are the team's, written to the book's own lines
   for each: shock floods the skin before the system can process it and its
   threshold is "frozen or dissociated", surprise is the unexpected arriving
   before the system has framed it, anticipation is the system leaning
   toward what is coming, and anxiety is a monitoring loop. Their `opp`
   stays, the 14 September ruling, because release, the ritual and the
   affirmations all read an opposite off every row and a row without one
   would break nine readers to say something he has not said. Additive:
   every reader that does not know `sub` reads the row exactly as before. */
const CHILD_VAL={wanted:'The form you want: it passes and leaves the nerve clear.',
 unwanted:'The form that loads the nerve: it holds, and charge builds at the address.'};
const CHILD=[
 {nm:'Fear',        opp:'Safety',      addr:'Lumbar plexus',              loc:'lower back, gut',    seat:'Root',   ic:'M12 3l8 14H4z'},
 {nm:'Anger',       opp:'Calm',        addr:'Celiac plexus',              loc:'upper abdomen',      seat:'Solar',  ic:'M13 2L4 14h6l-1 8 9-12h-6z'},
 {nm:'Shame',       opp:'Worth',       addr:'Pudendal plexus',            loc:'pelvic floor',       seat:'Sacral', ic:'M5 20V9a7 7 0 0114 0v11M9 20v-6h6v6'},
 {nm:'Disgust',     opp:'Acceptance',  addr:'Sacral and dermis',          loc:'lower abdomen, skin',seat:'Sacral', ic:'M4 8c4 4 12 4 16 0M6 16c3-3 9-3 12 0'},
 {nm:'Apathy',      opp:'Joy',         addr:'Shoulder girdle and throat', loc:'base of neck',       seat:'Throat', ic:'M4 12h16M4 7h16M4 17h16'},
 {nm:'Shock',       opp:'Groundedness',addr:'Prefrontal and dermis',      loc:'forehead, skin',     seat:'3rd Eye',ic:'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0M12 12m-4.5 0a4.5 4.5 0 109 0 4.5 4.5 0 10-9 0',
  sub:[{nm:'Alert',  val:'wanted',  d:'The jolt that stops the body and puts every sense on what just happened. It lands, it is felt, and it passes through the skin.'},
       {nm:'Frozen', val:'unwanted',d:'The flood that outruns the nerve. It scatters into the skin, the body goes still or goes absent, and the charge sits on the surface.'}]},
 {nm:'Sad',         opp:'Happy',       addr:'Cardiac plexus',             loc:'center chest',       seat:'Heart',  ic:'M12 20s-8-5-8-11a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z'},
 {nm:'Surprise',    opp:'Readiness',   addr:'Upper chest and back',       loc:'upper torso',        seat:'Heart',  ic:'M12 3v18M7 7c-3 2-3 9 0 11M17 7c3 2 3 9 0 11',
  sub:[{nm:'Delight',val:'wanted',  d:'The unexpected lands and the chest opens to it. A quick breath in, the eyes widen, then the body settles toward what arrived.'},
       {nm:'Startle',val:'unwanted',d:'The unexpected lands before it is framed and the body braces first. Shoulders lift, the breath catches, and the brace does not let go.'}]},
 {nm:'Anticipation',opp:'Presence',    addr:'Below the heart',            loc:'lower sternum',      seat:'Solar',  ic:'M12 4v11M8 11l4 4 4-4M6 20h12',
  sub:[{nm:'Excitement',val:'wanted',  d:'The lean toward what is coming, with the chest open. Charge rises, the breath stays long, and the body gets ready without bracing.'},
       {nm:'Anxious',   val:'unwanted',d:'The same lean, braced. The system checks the future again and again, each check adds charge, and the breath goes short and high.'}]}];
const CHARGES=CHILD.map(c=>c.nm);
/* Ten of the 33 are Shirzad Chamine's Positive Intelligence saboteurs, the
   Judge and its nine accomplices. They are marked so the product gives the
   source its due. The other 23 are SOURCE's own extension of the library. */
/* the six gate glyphs, 24 unit box, stroked. what each one draws is in the
   note below, which replaced the first set. */
/* THE SIX AS THREE PAIRS, 5 December, the owner's note on the Field's left
   rail: "I want those icons redesigned so they are symbolically, visually
   representative." The team's pick (art direction, Petra Nikau on symbol),
   open to his correction on the live app. Each move is drawn as the same
   object as the move it stands across from (VERP_VS, engine/verp.js), with
   one thing changed, so a pair reads as a pair before a word is read:
     awareness / ignorance    the eye open, and the same eye shut
     attachment / detachment  two links joined, and the same links opened
     intention / aversion     a line straight into the centre of a target,
                              and a line bending around one
   The intention arrow was an up arrow, which Will on the same rail already
   is; the detachment dot outside a ring read as a stray mark. 24 unit box,
   stroked, ring and never fill, and each one checked at 15 pixels for the
   wheel's own fan. */
const GATEGLYPH={
 aware:'M2.5 12C5 7.6 8.3 5.5 12 5.5s7 2.1 9.5 6.5c-2.5 4.4-5.8 6.5-9.5 6.5S5 16.4 2.5 12zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
 detach:'M9 8.5H5.5a3.5 3.5 0 0 0 0 7H9M15 8.5h3.5a3.5 3.5 0 0 1 0 7H15M12 4v3M12 17v3',
 intent:'M10.5 7a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M10.5 11a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M21 3l-8.7 8.7M15.3 11.7h-3v-3',
 ignore:'M2.5 10.5c2.5 4 5.8 6 9.5 6s7-2 9.5-6M6.2 14.4l-1.7 2.6M12 16.5v3.2M17.8 14.4l1.7 2.6',
 attach:'M5.5 8.5h5a3.5 3.5 0 0 1 0 7h-5a3.5 3.5 0 0 1 0-7zM13.5 8.5h5a3.5 3.5 0 0 1 0 7h-5a3.5 3.5 0 0 1 0-7z',
 averse:'M12 11a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M12 13.7a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6M3.5 20C3.5 3 20.5 3 20.5 20M18.2 17.7l2.3 2.3 2.3-2.3'};
/* THE FOUR SUPEREGO SYMBOLS, 18 November, his words: "super ego, make those
   icons. 4 icons horizontal. And make them symbolic." Keyed by the name the
   AMPLIFIER table carries (engine/data/registers.js), so the Field's row and
   any later surface draw one mark for one defence. 24 unit box, stroked, ring
   and never fill, the same grammar as GATEGLYPH above. A balance with the
   beam tipped to one pan for justification, a crown for entitlement, a rule
   with its ticks for perfectionism (the thing it measures everything against),
   and a spiral wound inward for obsession (the thought that circles back). The
   scale's two pans are open bowls and not closed triangles, which at the
   badge's 20 pixels read as two solid dots. */
const SUPEREGO_IC={
 Justification:'M12 4.2v15.6M8.6 19.8h6.8M3.6 9.6l16.8-3.6M3.6 9.6l-2.2 4.4M3.6 9.6l2.2 4.4M1.4 14a2.2 2.2 0 0 0 4.4 0M20.4 6l-2.2 4.4M20.4 6l2.2 4.4M18.2 10.4a2.2 2.2 0 0 0 4.4 0',
 Entitlement:'M4.2 17.4L3 7.6l4.8 3.9L12 5l4.2 6.5L21 7.6l-1.2 9.8zM5.4 20.4h13.2',
 Perfectionism:'M2.8 8.4h18.4v7.2H2.8zM6.2 8.4v3.6M9.4 8.4v2.2M12.6 8.4v3.6M15.8 8.4v2.2M19 8.4v3.6',
 Obsession:'M10.5 12a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-12 0a7.5 7.5 0 0 1 15 0'};
/* SAB_PI IS A LOOKUP, NOT A CITATION, and that decided the 18 October rename
   here. Nothing prints these strings. ui/drills.js and ui/ui.js ask
   SAB_PI.indexOf(o.nm) with the name the reading prints, and print a fixed
   attribution when it answers. So an entry has to be this product's name for
   the saboteur, or the attribution goes quiet. Since 18 October the range
   route has named S02 Micromanager and printed no credit for it. With
   Controller left here once the library carries the new name as well,
   nothing the engine names is called Controller, and the credit would be
   gone from S02 everywhere. Renaming his concept and dropping his credit
   would be the inaccurate outcome, not the consistent one.

   His own name for it is kept as data, in SAB_PI_AS, so the attribution can
   say it. Chamine calls S02 the Controller; this product calls it the
   Micromanager. The nine others use his names unchanged. */
const SAB_PI=['Judge','Avoider','Micromanager','Hyper-Achiever','Hyper-Rational',
 'Hyper-Vigilant','Pleaser','Restless','Stickler','Victim'];
const SAB_PI_AS={Micromanager:'Controller'};
/* Inferred saboteurs are clusters the library does not name: two or more
   addresses in one seat carrying the same child fetter. They take an agent
   noun for the fetter so they read alongside the named ones, and they carry
   the inferred flag everywhere they show. */
const INFER_NOUN={Fear:'Flincher',Anger:'Striker',Shame:'Hider',Disgust:'Recoiler',
 Apathy:'Drifter',Shock:'Freezer',Sad:'Mourner',Surprise:'Startler',Anticipation:'Bracer'};
/* THE SIXTEEN NAMES, 25 December, approved by the owner: "The names are kind of
   lame... we do a little bit more abstraction, and I think we want to get a bit
   more specific", then of this list, "those are good names. Let's go with those."
   The rule above still finds a cluster and its code. This table says what a
   person reads, and each name is taken from the patterns inside it. A cluster
   with no row keeps the rule's name, and tests/engine.js fails on one. */
const INFER_NM={'Sacral Drifter':'Seducer',
 'Sacral Striker':'Rival',
 'Solar Striker':'One-Upper',
 'Heart Mourner':'Heartbroken',
 'Heart Recoiler':'Indispensable',
 'Throat Recoiler':'Spin Doctor',
 'Crown Striker':'God Wrestler',
 'Crown Mourner':'Lost Soul',
 'Diffuse Striker':'Entitled',
 'Diffuse Freezer':'Hijacked',
 'Diffuse Bracer':'Fixated',
 'Diffuse Startler':'Raw Nerve',
 'Diffuse Recoiler':'Rescuer',
 'Diffuse Hider':'Never Enough',
 'Field Anchor Above':'Untethered',
 'Field Anchor Below':'Uprooted'};
function inferNm(rule){return INFER_NM[rule]||rule;}
/* EACH OF THE SIXTEEN HAS ITS OWN OPPOSITE, 1 January 2027, approved by the
   owner with the four names in nodes.js (ADDR_NM). A person you would want to
   be, in place of the opposite of the feeling underneath. The one table and
   the one reader; a saboteur with no row answers '' and its surface says what
   it said before. */
const SAB_OPP={'Entitled':'Grateful','Never Enough':'Enough','Rescuer':'Ally',
 'Hijacked':'At the Wheel','Fixated':'Flexible','Raw Nerve':'Steady',
 'One-Upper':'Team Player','Rival':'Fan','Seducer':'True Partner',
 'Heartbroken':'Open-Hearted','Indispensable':'Loved Anyway',
 'Spin Doctor':'Straight Shooter','God Wrestler':'Peacemaker',
 'Lost Soul':'Found','Untethered':'Connected','Uprooted':'Rooted'};
function sabOpp(nm){var b=String(nm||'').replace(/\s+overshot$/i,'');
 return Object.prototype.hasOwnProperty.call(SAB_OPP,b)?SAB_OPP[b]:'';}
/* WHOSE NAME IT IS, shown beside the name: Positive Intelligence for
   Chamine's ten, Atuned for the sixteen above, nothing for the rest */
function sabFrom(nm){
 var b=String(nm||'').replace(/\s+overshot$/i,'');
 if(SAB_PI.indexOf(b)>=0)return 'Positive Intelligence';
 for(var k in INFER_NM)if(INFER_NM[k]===b)return 'At\u00fcned';
 return '';}
/* routing from the node map's eight charge labels onto the nine child fetters */
const REROUTE={Fear:'Fear',Anger:'Anger',Shame:'Shame',Disgust:'Disgust',Sadness:'Sad',
 Shock:'Shock',Resentment:'Anger',Joy:'Apathy'};
const HEARTKEY=/LONGING|CLOSED HEART|REJECTION|RECEIV|UNWORTH|GRIEF|SORROW/i;
const SURPKEY=/SHOCK|BETRAYAL|OVERSENSITIV|STARTLE|PANIC/i;
const ANTKEY=/EXPECTATION|ANXIETY|WORRY|HYPERVIGIL|DREAD|ANTICIPAT|OBSESS|COMPULS/i;

const ROOTD=['Architect','Engine','Weaver','Witness'];
const ROOTCOL={Architect:'#7D93E0',Engine:'#D8924E',Weaver:'#5FD5A6',Witness:'#A77EDB'};
/* WHICH SEAT EACH ROOT WEARS. ROOTCOL above is these four seats' Dark values
   written out once, and that is the whole of why the root family failed on
   paper: Snow's domain icons measured 1.34 to 1 and Glass white's 1.59 against
   a 3 to 1 floor, because the four colours never learned which lighting they
   were drawn on. Naming the seat lets the rail ask seatCol, which does know.
   On Dark the answer is the same four hex values. ROOTCOL stays for the
   surfaces that still read it and for the export contract. */
const ROOTSEAT={Architect:'3rd Eye',Engine:'Sacral',Weaver:'Heart',Witness:'Crown'};
/* THE FOUR ROOTS HAD NO MARK. The owner: "I need icons for Architect, Engine,
   Weaver, Witness, I don't know why those don't have icons." They were built
   as bare text, and every other named family in the product wears a glyph.
   Ruled 26 September from the proto/rooticons board, the recommended set.
   Same grammar as the other families: 24 box, open stroke, no fill, drawn
   from what each root says rather than what the word sounds like, and checked
   against every glyph already in the build so none doubles an existing mark.
     Architect  a set square with its cut out. The Creator is an equal sided
                triangle on its base; the right angle and the inner cut keep
                the two apart at badge size.
     Engine     a flame with its inner tongue, the one thing that both starts
                and consumes. The open crown keeps it off the Sacral lens.
     Weaver     a confluence, two streams meeting and running on as one, which
                is "joins and dissolves" drawn. Taller than the box's usual
                6 to 18 on purpose: two lines carry less ink than a flame and
                read a size smaller beside it at the same height.
     Witness    a viewfinder's corners around a point: the frame holds the
                thing and never touches it. The eye was the obvious answer and
                it is taken twice, by the 3rd Eye seat and the awareness gate. */
const ROOTGLYPH={
 Architect:'M4 20V4l16 16z M8 16v-5.4l5.4 5.4z',
 Engine:'M12 21c-3.8 0-6.4-2.6-6.4-6.1 0-3.9 3-5.9 4-9.9 1.9 1.3 3.3 3.3 3.5 5.7 1-.8 1.7-2 1.8-3.4 2.3 1.9 3.5 4.6 3.5 7.6 0 3.5-2.6 6.1-6.4 6.1z M12 21c-1.5 0-2.5-1-2.5-2.5 0-1.6 1.2-2.6 2.5-4.1 1.3 1.5 2.5 2.5 2.5 4.1 0 1.5-1 2.5-2.5 2.5',
 Weaver:'M3 4.5c5.5 0 6 7.5 11 7.5h7 M3 19.5c5.5 0 6-7.5 11-7.5',
 Witness:'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5 M12 12m-1.7 0a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0'};
/* nineteen named blueprint domains under the four roots. the original header
   comment claimed eighteen with four unnamed; the data has always been
   nineteen named, and DARC divides by nineteen. */
const DOMAINS=[
 {nm:'Knowledge',  r:'Architect',d:'living by working things out',        ic:'M4 6h7v13H4zM20 6h-7v13h7'},
 {nm:'Justice',    r:'Architect',d:'living in step with the laws of nature',ic:'M12 3v18M4 8h16M7 8l-3 6h6zM17 8l-3 6h6z'},
 {nm:'Imperium',   r:'Architect',d:'ruling by building order',            ic:'M3 19l3-12 6 6 6-6 3 12z'},
 {nm:'Duty',       r:'Architect',d:'doing what you owe, without a grudge', ic:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'},
 {nm:'Fate',       r:'Architect',d:'the order you did not choose',         ic:'M12 12m-9 0a9 9 0 1018 0 9 9 0 10-18 0M12 3v9l6 4'},
 {nm:'Power',      r:'Engine',   d:'directed force. the warrior, not the king',ic:'M13 2L4 14h6l-1 8 9-12h-6z'},
 {nm:'Creation',   r:'Engine',   d:'making something real out of what could be',ic:'M12 12m-1 0a1 1 0 108 0 8 8 0 10-14 5'},
 {nm:'Dissolution',r:'Engine',   d:'taking a thing apart so it can become something else',ic:'M4 4h7v7H4zM15 15h5v5h-5M14 6h2M18 6h2M6 14v2M6 18v2'},
 {nm:'Descent',    r:'Engine',   d:'choosing to go down into what you hide',ic:'M12 3v14M6 12l6 6 6-6M4 21h16'},
 {nm:'Death',      r:'Engine',   d:'the ending that makes room',           ic:'M12 21V8M6 8h12M9 8V5a3 3 0 016 0v3M4 21h16'},
 {nm:'Connection', r:'Weaver',   d:'being close without needing to cling', ic:'M9 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0M15 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0'},
 {nm:'Exchange',   r:'Weaver',   d:'giving and getting back, in fair turns',ic:'M3 9h15l-4-4M21 15H6l4 4'},
 {nm:'Restoration',r:'Weaver',   d:'getting back to steady ground',       ic:'M20 12a8 8 0 11-3-6M20 3v6h-6'},
 {nm:'Provision',  r:'Weaver',   d:'giving the other person what they need',ic:'M4 9h16l-1.6 11H5.6zM8 9V6a4 4 0 018 0v3'},
 {nm:'Play',       r:'Weaver',   d:'making things up with no rules',      ic:'M2 15c3-7 5 7 8 0s5 7 8 0'},
 {nm:'Nature',     r:'Witness',  d:'watching without stepping in',        ic:'M12 21V9M12 9C9 9 5 7 5 3c4 0 7 2 7 6M12 11c3 0 7-2 7-6-4 0-7 2-7 6'},
 {nm:'Trickster',  r:'Witness',  d:'breaking a habit by turning it upside down',ic:'M4 18c4-10 12 10 16 0M4 8h.01M20 8h.01'},
 {nm:'Mystery',    r:'Witness',  d:'staying with a question and not forcing an answer',ic:'M9 9a3 3 0 115 2.2c-1 .8-2 1.4-2 2.8M12 18h.01'},
 {nm:'Guardian',   r:'Witness',  d:'watching over what cannot watch itself',ic:'M12 3l7 3v6c0 4-3 7-7 8-4-1-7-4-7-8V6zM9 12l2 2 4-4'}];
/* THE DOMAIN MATRIX. root domain crossed against child fetter. 1.3x on the
   high-affinity pairs. this is what produces Distortion. */
const AFFIN={Architect:['Apathy','Shock'],Engine:['Anger','Shame','Disgust'],
 Weaver:['Sad','Surprise'],Witness:['Fear','Anticipation']};

/* EVERY ARCHETYPE IS SEATED. Ruled by the owner: "the primary and secondary
   archetypes are also associated with chakra colours. The warrior's root, the
   sage is crown, the mage is third eye, that kind of stuff."

   Three of the twelve are his and are written as he gave them. The other nine
   are placed by what the archetype does, which is the line already recorded
   beside each one, against what each seat governs: root is what you stand on,
   sacral what you want, solar what you carry, heart what you give, throat what
   you say, third eye what you see, crown what you belong to.

   This closes a standing rule rather than adding decoration. If it has a name
   it has an icon, the icon has a family, and the family has a colour. Twelve
   named things wore a mark and no family, so twelve distinct archetypes
   rendered in one accent. */
/* AND EACH ONE CARRIES A SECOND SENTENCE, d, round PV. His words: "for the
   archetype intake, I want to see the symbol of the archetype and a
   description, and then the question." v is the behaviour in four words and
   stays the first sentence; d is what that behaviour looks like when it runs,
   one mechanical sentence with the archetype as its subject. Kept here and not
   in the intake's own table because a description of an archetype is a fact
   about the archetype: the next surface that needs one reads it from ARCH
   instead of writing a third. No soft words, no verdict, nothing the person
   is told they should be. And no word the product already spends on charge:
   weight and load both mean the charge value elsewhere (tools/terms.py lists
   them), so the Caregiver carries "theirs" and not a weight. */
/* THE MARKS ARE LINES, 26 December: the twelve drawings Insight wears, moved here so every page draws the same one. Warrior
   the shield already moving forward, Sage the open book, Rebel the whole broken along a line of their own, Caregiver the
   heart held in a hand, Creator the thing being built, Magician move one and the rest go, Ruler the crown with its weight
   in the band, Explorer the needle past the ring, Lover two leaning into one, Jester the cap and its bells, Everyman one
   of the room, Innocent the first light of a clean day. */
const ARCH=[
 {nm:'Warrior',  v:'moves on the threat',   d:'Acts first and reads the damage after.',
  b:'Root', ic:'M12 2.8l7.6 2.7v5.8c0 4.8-3.2 8-7.6 9.9-4.4-1.9-7.6-5.1-7.6-9.9V5.5zM8.3 13.4L12 9.7l3.7 3.7'},
 {nm:'Sage',     v:'reads the situation',   d:'Stops to work out what is true before it moves.',
  b:'Crown', ic:'M12 6.4C9.8 4.9 6.8 4.3 3 4.6v13.6c3.8-.3 6.8.3 9 1.8 2.2-1.5 5.2-2.1 9-1.8V4.6c-3.8-.3-6.8.3-9 1.8zM12 6.4V20'},
 {nm:'Rebel',    v:'refuses the frame',     d:'Pushes back on a rule it never agreed to.',
  b:'Throat', ic:'M10.6 2.6a8.2 8.2 0 0 0 0 16.4zM13.4 5a8.2 8.2 0 0 1 0 16.4z'},
 {nm:'Caregiver',v:'attends to the other',  d:'Puts its own plans down to help somebody else carry theirs.',
  b:'Heart', ic:'M12 14.6C8 12 5.9 9.9 5.9 7.3A3.3 3.3 0 0 1 12 5.7a3.3 3.3 0 0 1 6.1 1.6c0 2.6-2.1 4.7-6.1 7.3zM3 12.6c.6 5 4.3 8.2 9 8.2s8.4-3.2 9-8.2'},
 {nm:'Creator',  v:'makes the thing',       d:'Builds what is missing out of what is lying around.',
  b:'Sacral', ic:'M12 1.8l7.6 4.1L12 10 4.4 5.9zM4.4 10.2l7.6 4.1v7.9l-7.6-4.1zM19.6 10.2L12 14.3v7.9l7.6-4.1z'},
 {nm:'Magician', v:'changes the conditions',d:'Moves the setup so the problem stops on its own.',
  b:'3rd Eye', ic:'M5.2 19.6L15 10.2L12.9 8L3.1 17.4zM12.4 19.6L17.9 7.2L15.2 6L9.7 18.4zM21 19.6L21 6L18 6L18 19.6zM2 22h20'},
 {nm:'Ruler',    v:'orders the field',      d:'Sets the order so everyone moves together.',
  b:'Solar', ic:'M3 7l4.6 4L12 4l4.4 7L21 7l-1.7 9.4H4.7zM4.7 16.4h14.6v3.8H4.7z'},
 {nm:'Explorer', v:'goes to the edge',      d:'Keeps going past where the path ran out.',
  b:'Sacral', ic:'M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2M16.6 7.4l-2.7 6.5-6.5 2.7 2.7-6.5z'},
 {nm:'Lover',    v:'closes the distance',   d:'Moves toward the person and says what it feels.',
  b:'Heart', ic:'M12 20.6C6.3 16.9 3 13.6 3 9.4a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 4.2-3.3 7.5-9 11.2zM12 7.4v13.2'},
 {nm:'Jester',   v:'breaks the tension',    d:'Lets the pressure out of a heavy room.',
  b:'Throat', ic:'M5 16.4c.3-4.4-.2-6.6-1.9-8.4 3.3-1.2 5.7.4 6.7 3.3.1-2.6.8-4.6 2.2-6.2 1.4 1.6 2.1 3.6 2.2 6.2 1-2.9 3.4-4.5 6.7-3.3-1.7 1.8-2.2 4-1.9 8.4M5 16.4c4.4 2 9.6 2 14 0v3.4c-4.4 2-9.6 2-14 0zM2.6 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M12 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M21.4 8.1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3'},
 {nm:'Everyman', v:'stays with the room',   d:'Fits in with the group and keeps it in one piece.',
  b:'Root', ic:'M12 4a3.3 3.3 0 1 0 0 6.6A3.3 3.3 0 1 0 12 4M6.6 19.4c0-4 2.2-6.4 5.4-6.4s5.4 2.4 5.4 6.4z'},
 {nm:'Innocent', v:'takes it at face value',d:'Hears what was said exactly as it was said.',
  b:'Crown', ic:'M5.6 17a6.4 6.4 0 0 1 12.8 0M2 17h20M6 20.4h12M12 3.4v3.4M4.6 7l2.3 2.3M19.4 7l-2.3 2.3'}];
/* Give source a credit, his own words. All twelve, Warrior through Innocent,
   are Carol Pearson and Margaret Mark's brand archetype set, built on Jung's
   own archetype theory but never a canonical list Jung himself wrote down,
   the exact caution SOURCE-TDD.md states: "the modern standardized twelve
   archetypes list must be treated as Jung-derived and later popularized
   rather than attributed directly to Jung." Unlike SAB_PI, which marks ten
   of 33 saboteurs as Chamine's, every one of these twelve carries the same
   credit, so ARCH_CREDIT is one sentence rather than a lookup by name. */
const ARCH_CREDIT="Jung-derived, after Carol Pearson and Margaret Mark";

/* the 21 Laws of Moral Integrity, each seated at the band it governs. The
   book calls this set the Laws of Spiritual Integrity; the owner ruled moral,
   so moral is what the product says and BOOK-ERRATA.md carries the difference.
   integrity is not one aggregate: a closed law dims its own band. */
/* EVERY LAW WEARS ITS OWN MARK. Ruled: if it has a name, it has an icon, and
   the icon has a family and the family has a colour. The colour is the seat,
   which these already carried. The mark was missing, so all twenty one printed
   the glyph of their band and a person looking at the Laws deck saw seven
   glyphs for twenty one laws. Each is a physical metaphor drawn as an open
   stroke in a 24 box, never a fill, so it reads at badge size and inherits
   currentColor from the seat. */
const SI=[
 /* a plumb line. it hangs where it hangs and no opinion moves it. */
 {nm:'Truth',b:'Throat',ic:'M12 3v11 M9 17a3 3 0 006 0 3 3 0 00-6 0',meta:"a plumb line. it hangs where it hangs and no opinion moves it."},
 /* a pane. the light crossing it is the proof there is nothing behind it. */
 {nm:'Transparency',b:'Throat',ic:'M4 4h16v16H4z M8 20L20 8',meta:"a pane. the light crossing it is the proof there is nothing behind it."},
 /* a beam balance, loaded on both arms, read at the fulcrum. */
 {nm:'Justice',b:'Throat',ic:'M12 4v4 M4 8h16 M4 8l-2 5h4z M20 8l-2 5h4z',meta:"a beam balance, loaded on both arms, read at the fulcrum."},
 /* two rings that share their middle. neither is dissolved. */
 {nm:'Unity',b:'Crown',ic:'M10 7a5 5 0 100 10 5 5 0 100-10 M14 7a5 5 0 110 10 5 5 0 110-10',meta:"two rings that share their middle. neither is dissolved."},
 /* a horizon, and the arc of what is above it. */
 {nm:'Awareness',b:'Crown',ic:'M3 16h18 M7 16a5 5 0 0110 0',meta:"a horizon, and the arc of what is above it."},
 /* a branch. it divides by a rule it did not choose. */
 {nm:'Nature',b:'Crown',ic:'M12 21V6 M12 13L7 9 M12 16l5-4 M12 10l4-3',meta:"a branch. it divides by a rule it did not choose."},
 /* one point, dead centre of the ring. nothing either side of now. */
 {nm:'Presence',b:'3rd Eye',ic:'M12 11.4v1.2 M4 12a8 8 0 1116 0 8 8 0 01-16 0',meta:"one point, dead center of the ring. nothing either side of now."},
 /* a bowl. it holds because it sits below what it holds. */
 {nm:'Humility',b:'3rd Eye',ic:'M4 11h16 M4 11a8 8 0 0016 0',meta:"a bowl. it holds because it sits below what it holds."},
 /* a level, and the bubble reading centre. */
 {nm:'Equanimity',b:'3rd Eye',ic:'M3 10h18v4H3z M12 10v4',meta:"a level, and the bubble reading center."},
 /* two arcs leaning into each other, meeting under load. */
 {nm:'Compassion',b:'Heart',ic:'M12 19c-4-3-7-5-7-8a4 4 0 017-2 4 4 0 017 2c0 3-3 5-7 8',meta:"two arcs leaning into each other, meeting under load."},
 /* a chain link opened. the load it carried is set down, not cut. */
 {nm:'Forgiveness',b:'Heart',ic:'M9 9H7a4 4 0 000 6h2 M15 15h2a4 4 0 000-6h-2',meta:"a chain link opened. the load it carried is set down, not cut."},
 /* a vessel, and what leaves it going up rather than out. */
 {nm:'Generosity',b:'Heart',ic:'M5 13a7 7 0 0014 0 M12 11V3 M9 6l3-3 3 3',meta:"a vessel, and what leaves it going up rather than out."},
 /* a frame and the arc that divides it where the eye already stopped. */
 {nm:'Aesthetic Beauty',b:'Heart',ic:'M3 6h18v12H3z M3 18a12 12 0 0112-12',meta:"a frame and the arc that divides it where the eye already stopped."},
 /* a spine under load, still upright. */
 {nm:'Courage',b:'Solar',ic:'M12 21V4 M8 8l4-4 4 4 M6 14h12',meta:"a spine under load, still upright."},
 /* a yoke on two posts. it is carried because it was taken up. */
 {nm:'Duty',b:'Solar',ic:'M4 8h16 M7 8v12 M17 8v12',meta:"a yoke on two posts. it is carried because it was taken up."},
 /* a weight, and the hands under it. */
 {nm:'Responsibility',b:'Solar',ic:'M4 9h16v5H4z M9 14v5 M15 14v5 M9 19h6',meta:"a weight, and the hands under it."},
 /* a tally, closed with the mark that says it was read. */
 {nm:'Accountability',b:'Solar',ic:'M6 4v16 M18 4v16 M6 13h12 M9 8l2 2 4-4',meta:"a tally, closed with the mark that says it was read."},
 /* a measured pour. two vessels and exactly one measure between them. */
 {nm:'Temperance',b:'Sacral',ic:'M5 5h6l-3 6z M13 19h6l-3-6z M11 10l2 4',meta:"a measured pour. two vessels and exactly one measure between them."},
 /* a gap held open. both ends intact, neither pulling. */
 {nm:'Detachment',b:'Sacral',ic:'M3 12h5 M16 12h5 M10 7v10 M14 7v10',meta:"a gap held open. both ends intact, neither pulling."},
 /* a closed ring with the bar down. the hand is stopped, not raised. */
 {nm:'Non-Harm',b:'Root',ic:'M4 12a8 8 0 1116 0 8 8 0 01-16 0 M8 12h8',meta:"a closed ring with the bar down. the hand is stopped, not raised."},
 /* an hourglass. the only thing it needs is the thing it cannot hurry. */
 {nm:'Patience',b:'Root',ic:'M7 4h10 M7 20h10 M7 4l5 8 5-8 M7 20l5-8 5 8',meta:"an hourglass. the only thing it needs is the thing it cannot hurry."}];
const SINAMES=SI.map(l=>l.nm);
/* six masks. roster closed 14 September 2026. Young Adult out, Adult stands. */
/* THE SIX WEAR ONE FACE WITH SIX DIFFERENT SEAMS, which is the point: a mask
   is the same object every time and what changes is how much has been built
   onto it. The outline is identical across all six so the family reads at a
   glance, and the mark inside is what that stage added. */
/* E2, THE EGG BROAD AT THE BROW, NOW ON THE GOLDEN RATIO, ROUND NN. "I
   would prefer if it used the golden ratio as a measurement for its
   aesthetic accuracy and symmetry." Read as overall proportion, the
   classic reading of the phrase and the one a person can actually see at
   a glance: width to height is 1 to 1.618 exactly. Height held at 14.8,
   brow 5 to chin 19.8, since that is what the grid box and CH_RES below
   are built against and moving it would reopen that measurement too;
   width narrows from 11.46 to 14.8/1.618, 9.146. The curve family is
   unchanged, x=12+4.49 sin t (1+0.2 cos t), y=12.4-7.4 cos t, only the
   4.49 in place of the old 5.624, 0.798 of it, the same ratio the width
   itself moves by: a Bezier curve scales exactly under an affine
   transform, so the old fitted path's own control points were scaled by
   that one number about x12 rather than re-measured from nothing. Widest
   point still 40.7% down, unmoved, since scaling x alone never moves
   where in t the curve is widest. Round NK, art direction (Mika
   Ueda-Salas, Sol Amadi on colour, Bjorn Haraldsson on type and grid,
   Petra Nikau on composition), gave the egg itself, replacing an arc
   based face that read as a rounded rectangle and was rejected twice
   before it. DESIGN-character-effects.md 1 carries the drawing the
   original fit was checked against; the Knowledge icons change with this
   one too, since they only ever read MASKS[].ic, never their own copy of
   the face. */
const MASK_FACE='M12 5C14.31 5 16.57 7.02 16.57 11.02C16.57 14.72 14.39 19.8 12 19.8C9.61 19.8 7.43 14.72 7.43 11.02C7.43 7.02 9.69 5 12 5Z';
/* AND EVERY ONE OF THEM SAYS WHAT IT DOES. Ruled: "every named thing is
   described as a behaviour, not a label."

   The archetypes already carried a v, which is a behaviour: the Warrior moves
   on the threat. The masks carried a name and the two seats they sit at, and
   the Summary printed "Child, Root and Sacral", which is a label wearing a
   second label. A person reading their own mask needs to know what it does
   when it comes on, because that is the thing they can catch themselves at.

   Written in the present tense and in the second person's situation rather
   than about them, which is the difference between a description and a
   diagnosis. */
const MASKS=[
 /* one eye open. nothing has been added yet. MARKS ARE CELLS, NOT STROKE
    TESTS, round NK: a centred mark takes an even column count because the
    face mirrors at G/2, so this is drawn as a short horizontal bar rather
    than the old vertical tick, centred on the grid's own x12 and sat at
    y 11.6, the row the design's own cell drawing names for it on the 20
    across Child. LENGTH 1, NOT 2: chGeo tests a cell's own centre against
    this path stroked at CH_MARKW, and a round cap adds half that width
    again past each end of the line, so a path already 2 long reads as
    2.25 and lands on 3 of the grid's own columns either side of centre,
    not the 2 by 1 the design calls for. A 1 long path, centred the same
    way, reaches only the one column next to the mirror line on this half,
    which chGeo's own mirror then doubles into exactly two. */
 {nm:'Child',b:['Root','Sacral'],ic:MASK_FACE+' M11.5 11.6h1',
  v:'gets small so somebody else decides'},
 /* two. it has learned there is someone watching. the same 1 long bar as
    Child's own, since both sit off the mirror line here and never need
    its doubling, placed as a mirrored pair at x 9.3 and 14.7 rather than
    one centred bar, since the design calls two marks here and a centred
    bar would read as Child's own. */
 {nm:'Preteen',b:['Solar','Throat'],ic:MASK_FACE+' M8.8 11.6h1 M14.2 11.6h1',
  v:'checks the room before it says the thing'},
 /* a split down the middle, held together from outside. Centred on x12 the
    same way Child's bar is, so it already lands on the two columns either
    side of the grid's own centre line without being drawn any wider than a
    single stroke. Run from the brow to three quarters down the face's own
    height rather than brow to chin, round NK: a crack that reached the chin
    read as cut clean through, where "held together from outside" needs the
    bottom of the face still whole. Brow 5, face height 14.8, three quarters
    11.1, so the bar ends at 16.1 and never reaches 19.8. */
 {nm:'Teen',b:['Throat'],ic:MASK_FACE+' M12 5v11.1',
  v:'pushes back on the person, not the problem'},
 /* a seam across. the two halves are joined and the join shows, at the
    height the two seats actually meet. y12 moved to y11.65, round NK: a
    horizontal bar's own height comes from CH_MARKW alone, 1.25, and row
    centres on the 20 across grid sit .9 apart, so a bar centred between
    two of them, as y12 was, falls within reach of both and the seam ran
    two rows deep instead of the one the design calls for. 11.65 sits on
    row 10's own centre, where the next row either side is a full .9 away
    and clears the .625 reach past the bar's own middle, so the seam is one
    row again. */
 {nm:'Adult',b:['Sacral','Solar'],ic:MASK_FACE+' M5 11.65h14',
  v:'handles it, and files what it cost'},
 /* a squared jaw fitted over the lower half. it was issued, not grown. */
 /* SOLAR AND HEART, NOT SOLAR AND THROAT, MS25, 17 November. Professional and
    Preteen both sat at ['Solar','Throat'], so they were read off the same 28
    addresses and their figures could never differ on any profile: measured
    and reported at rounds GI, MS and the masks pass, and the reason he hid
    Professional at round NE ("Preteen is very similar ... Just hide it for
    now. Don't calculate it."). Preteen keeps its seats, so no live reading
    moves: Professional is out of MASKS_READ and computes nothing.
    Throat goes to Heart because of the mask's own line, "performs competence
    until the feeling passes": the competence is the solar plexus, what you
    carry, and the feeling it waits out is the heart, what you give. It also
    puts the heart under a mask, which his round MT ruling asks of all seven
    ("all the chakras should be in the masks"). The crown is still under none,
    and whether Professional comes back into the reading now its data is its
    own is his call; neither is decided here. */
 {nm:'Professional',b:['Solar','Heart'],ic:MASK_FACE+' M8 13h8v5H8z',
  v:'performs competence until the feeling passes'},
 /* A FLAT BAR ABOVE THE FACE, WORN WHERE A THOUGHT IS KEPT, ROUND MZ. This
    drew as a ring, "M9 4a3 3 0 006 0", the arc the comment used to name it
    by. His own correction, round MZ: "the halo shape, I said line", and
    round NB restated it rather than changed it when it was asked again:
    "the halo: a flat line." MOVED AGAIN, ROUND NK, toward
    DESIGN-character-effects.md 2's own figure for the egg's grid, which
    reads this bar at row 1 of the 20 across Child, two empty rows clear
    of the brow above it.

    MEASURED AGAINST chGeo RATHER THAN TAKEN ON THAT COUNT, AND IT
    DISAGREED: the drawing's own y2.6 sits above the egg's brow at y5, and
    chGeo only ever cuts a mark where it is also inside the face,
    inF[r][c], never above it, so that value measured mk 0 at every one
    of CH_RES's three sizes. Placed instead where the egg's own curve
    actually clears the bar's full width, 3 either side of centre.

    MOVED A SECOND TIME, ROUND NN, WHEN THE EGG ITSELF NARROWED to the
    golden ratio: the curve's half width at any given y scales with the
    same 0.798 the whole face did, so y6.2's own margin past the critical
    point narrowed with it too, from comfortable to under half a unit.
    Re-measured against the new curve, x=12+4.49 sin t(1+0.2 cos t):
    half width reaches 3 at y about 6.35 now rather than 5.8, so the bar
    moved to y7, a margin of about half a unit past that rather than on
    top of it, same proportion of safety the first placement kept. One
    row further from the brow than before, the width the egg lost and
    not a choice; a bar built to run 3 either side of centre on a
    narrower face has less room above it to sit in and still clear. The
    small stroked icon glyph elsewhere, everywhere else MASKS[].ic is
    drawn as a plain ring and not a fill, draws this path regardless of
    inF and was never short a row either time. */
 {nm:'Ideological',b:['3rd Eye'],ic:MASK_FACE+' M9 7h6',
  v:'answers from the position instead of the moment'}];
/* PROFESSIONAL HIDDEN, ROUND NE, HIS OWN CORRECTION MID SENTENCE: "let's get
   rid of the uh, professional. Just hide it for now. Don't calculate it."
   Preteen and Professional both sit at Solar and Throat, so their fill has
   always been identical, and this is the stopgap while the real seven seat
   mapping, R1, stays open. MASKS itself keeps all six, since the body map's
   own seat patches and the glossary still name Professional; MASKS_READ is
   the five a reading is ever taken on or shown for.
   The shared pair above stopped being true on 17 November, MS25: Professional
   sits at Solar and Heart now, so the reason for hiding it is gone and the
   hide itself is not. Bringing it back is his to rule. */
const MASKS_READ=MASKS.filter(m=>m.nm!=='Professional');
/* ONE MASK, TWO NAMES, 29 November. CANON-MERGE-PLAN.md D7, the systems
   seat's recommendation applied on the owner's word: canon.json's Religious
   or Moral mask, "Values held as position rather than practice", and the
   Ideological mask here, which "answers from the position instead of the
   moment", are the same idea. Kept the way SAB_PI_AS keeps Chamine's name for
   S02: MOB's name, then the other name it is also known by. A display name
   only. MASKS keeps one row, Ideological, at its own seat, so nothing a
   reading stores or shows moves, and maskNamed in engine/codes.js answers with
   that one row for either name. Adult against Relational are two different
   ideas and stay two, and the seats are still his. */
const MASK_AS={Ideological:'Religious or Moral'};
/* THE NAME A PERSON READS, AVF-40, 11 December: the V14 review's own
   proposed word, applied as the team's pick and open to his correction.
   Ideological is read as Believer. A display name only, the way Wisdom
   school is read for TAB.KNOW: the row's nm stays Ideological, so CURP.ui's
   chmask, the poses and paths keyed by name (ui/chcloud.js), DEPTH_KEYS and
   every stored reading are untouched. maskSay (engine/codes.js) is the one
   read, and maskNamed answers to this name too. */
const MASK_SAY={Ideological:'Believer'};

/* ============================================================
   WHAT A LABEL OWES THE PERSON IT IS PUT ON.

   Ruled by the owner: when this product hands somebody a label,
   the label carries three things or it does not go on screen.
   A definition, so the word means something specific. The energy
   and behaviour, so a person can recognise it in their own week
   rather than take it on trust. And the direction, so a label is
   a position and never a verdict.

   The tiers go first because the engine hands five of the six
   reference ICPs a moral adjective and two of them the word
   Severe. A word like that with nothing attached is a judgement.
   The same word with a definition, a behaviour and a way out is
   a reading.

   THE COPY BELOW IS A DRAFT FOR THE OWNER TO RULE ON. The
   structure is settled. The wording is not, and the tier names
   themselves are his call: the panel found these four words are
   the single largest commercial item in the product.
   ============================================================ */
/* ============================================================
   THE SCALE. Ten bands, one word every ten points, and a range
   rather than a threshold.

   The owner's ruling. Seven tiers with uneven widths did not read
   as a nought to a hundred scale: Practicing was nineteen points
   wide, Collapsed was one, and no word told a person how much of
   the line it covered. Ten bands of ten each, so the word moves
   at every tenth point and a person can see the whole line in it.

   Forty to sixty is the median range. Fifty is the median exactly,
   and it sits at the top of Oscillating, which is the band named
   for crossing the line in both directions. A reading of forty is
   Incoherent and still inside the median range: one good week from
   the centre, which is a true statement and not a contradiction.

   Every band carries three things, on the ruling that a label this
   product puts on a person is a reading and not a judgement: what
   it is, what it does, and where it goes.
   ============================================================ */
/* THE STATE AND THE SOMATIC CONDITION, on the owner's grid.

   Ten states, one per band, mapped bottom to top. They say what the body is
   doing at that reading, which is the one thing the three existing fields
   did not: def says what the field is doing, energy says what the day feels
   like, toward says where it goes. None of them says what condition the
   hardware is in.

   Two of the ten were renamed against the grid as given, and both because of
   a collision with a word this table already owns. The grid's level 4 is
   Oscillating, and Oscillating is the band at 41 to 50 here, named for
   crossing the median in both directions, which is a different reading at a
   different place on the line. Its level 4 sits at 31 to 40, so it carries
   Frustrated, which is the grid's own description of it. Level 5 keeps
   Searching.

   The grid's commercial column, the buying probability and its rationale, is
   deliberately NOT here. It is real and it is useful and it belongs in the
   business record: a person opening this product to read themselves must
   never find a percentage saying how likely they are to buy, next to their
   own reading. It is in BUYERS.md. */
/* ============================================================
   THE TEN TIERS CARRY THEIR OWN COLOUR.

   Ruled: "I do not like that it says I am 88 per cent embodied on the right
   hand side and yet my button is not symbolic. The colour is not symbolic."
   He was right and the reason was worse than an oversight: the tier ring was
   drawn in r.darkB, the colour of the seat carrying the most. So a person at
   Embodied whose heaviest seat happened to be the Root got a red ring on the
   best reading but one, and the colour was saying something true about a
   different question.

   THE RAMP IS ARGUED, NOT PICKED. It runs cool and clear at the top, warms
   through the middle where the work is, and DESATURATES at the floor rather
   than reddening further. That last part is the whole of it. Numb is not more
   alarming than frustrated, it is less present, and a palette that shouts
   loudest at the bottom is a palette that tells somebody at the floor that
   they are an emergency. Chroma falls away as coherence does, so collapse
   reads as the colour going out of the picture, which is what it is.

   Every value sits in the same muted family as the seat palette above, and
   none of them is the alarm red, which this product reserves for a thing that
   is actually wrong rather than for a person who is low.
   ============================================================ */
const TIERCOL={
 'Mastery':     '#E8DBA4',   /* clear light. nothing held, nothing shouting */
 'Embodied':    '#8BD4A7',
 'Compounding': '#5FD5A6',   /* the heart green, because this is where it builds */
 'Gaining':     '#6FC5C9',
 'Even':        '#5EBBDB',   /* the throat blue. receptive, level */
 'Oscillating': '#7D93E0',   /* swinging, and the third eye blue is the seat of it */
 'Incoherent':  '#CFAB64',   /* warm, a caution and not an alarm */
 'Corrupt':     '#CF8958',
 'Severe':      '#B58379',   /* chroma coming out. numb is less present, not louder */
 'Contracted':  '#A48986'};  /* the colour nearly gone. the floor is quiet */
const TIERDEF=[
 {at:91, nm:'Mastery',
  state:'Sovereign',
  soma:'What you say and what you do line up, and you stand straight in it.',
  def:'Your energy builds far more than it costs. Nearly all your laws are kept.',
  energy:'Intention and action arrive together. There is no gap left to manage.',
  toward:'Hold it. The work here is maintenance, and what you can now carry for other people.'},
 {at:81, nm:'Embodied',
  state:'Coherent',
  soma:'What happens around you and what happens in you move together, with nothing rubbing. Always moving.',
  def:'Your energy builds more than it costs. Most laws are kept, with room in a few.',
  energy:'You recover fast. A charge lands and clears instead of staying.',
  toward:'Mastery. Close the laws still shut, and clear what is still holding a week later.'},
 {at:71, nm:'Compounding',
  state:'Aligned',
  soma:'A lot moves through you and very little catches.',
  def:'Each cleared address makes the next one cheaper. The gains are stacking.',
  energy:'Less effort buys more movement than it did a month ago.',
  toward:'Embodied. Stop opening addresses. Finish the ones already open.'},
 {at:61, nm:'Gaining',
  state:'Tuned',
  soma:'Finding the places you get stuck and fixing them. Practical, and set on getting it done.',
  def:'Your energy builds more than it spends, and the margin is thin.',
  energy:'Forward on most days, and one hard week takes it back.',
  toward:'Compounding. Same point, same address, repeated, until the load there stops returning.'},
 {at:51, nm:'Even',
  state:'Receptive',
  soma:'Exhausted by the old way and aware that it is broken.',
  def:'Your energy breaks even and sits just above the line.',
  energy:'What you build holds about as often as it slips.',
  toward:'Gaining. One address cleared entirely beats four reduced.'},
 {at:41, nm:'Oscillating',
  state:'Searching',
  soma:'Taking it all in and understanding it, and still stuck in your head.',
  /* ROUND RG. This opened on "Fifty is the median, the middle of the line",
     and the meaning table keeps a tier's first sentence, so the one place
     Oscillating was defined said what fifty is and never what Oscillating
     is. Same two facts, the meaning first. */
  def:'Your energy crosses fifty, the median or middle of the line, both ways: above it some days '
     +'and below it on others.',
  energy:'The day decides. What is running that morning sets the range.',
  toward:'Even. Consistency rather than intensity. The swing narrows before the number rises.'},
 {at:31, nm:'Incoherent',
  state:'Frustrated',
  soma:'Caught between the weight in your body and the odd moment of seeing clearly.',
  def:'Your energy costs more than it builds. Most laws are only partly kept.',
  energy:'Effort goes in and less comes out. You are working, and the work is going into holding.',
  toward:'Oscillating, which starts at 41%. Take the heaviest point first. One address cleared where the load actually sits moves this further than ten cleared anywhere else.'},
 {at:21, nm:'Corrupt',
  state:'Defensive',
  soma:'Tied to fixed beliefs. Patching over the signs of trouble to protect where you stand.',
  def:'The laws you are not keeping are shaping decisions now, not only mood.',
  energy:'The pattern chooses before you do. You can see it afterwards and not while it runs.',
  toward:'Incoherent, then the middle of the line. The move is interruption: name the address while it is running, ahead of the behaviour.'},
 {at:11, nm:'Severe',
  state:'Numb',
  soma:'Numbing or distracting yourself to get through. The body is starting to shut down.',
  def:'Most of your energy goes to getting by. Few laws are being kept.',
  energy:'Ordinary demands read as threats. Capacity is spent before the day starts.',
  /* "OFF THE FLOOR" COMES OUT. Ruled. Every other tier's direction names the
     next band and what to do to reach it. This one named where the person was
     lying and told them not to be ambitious, which is a judgement about them
     rather than an instruction about the field, and it is the one band where
     a person is least able to hear it that way. The instruction underneath was
     already right and is kept word for word. */
  toward:'Corrupt, and it is reached one address at a time. One point, one address, one line. Not a programme.'},
 /* CONTRACTED, NOT COLLAPSED, 16 October. His words: "I don't [like] the band
    name, like collapsed ... the energy wants to expand, not collapse." The
    product already says expanding and contracting for the direction a reading
    moves (r.benign, ui/summary.js), so the floor takes the word for that
    direction, and the word says it can open again where collapsed said it
    had fallen. The state, Fragmented, and what the band says are unchanged.
    A history row an older build wrote under the old word is renamed at the
    boundary (validateProfile, engine/schema.js), so no record prints it
    again. The Reboot-OS application carries its own copy of this table and is
    not this repository's to change. */
 {at:0, nm:'Contracted',
  state:'Fragmented',
  soma:'Taken over by what happened before and was never worked through. The body drags with its full weight.',
  def:'Your energy is fully loaded. Nothing is clearing.',
  energy:'Flat. Not calm, out of charge.',
  /* WEIGHT COMES OFF WITH ANOTHER PERSON, 16 October, from the review of the
     crisis screens. The line before it, "Weight off, and not alone. A reading
     this low is not a thing to manage by yourself, and the instrument will
     not pretend otherwise.", said a person should not be alone with this and
     then offered nobody: no number, no button, only the sentence. It was a
     seat's draft (b6f58ba1, 18 September, whose message marks the copy as a
     draft and the wording as the owner's call), not his words, and neither
     DECISIONS.md nor BIBLE.md carries it, so Emmy's line replaces it. The
     way to reach that person is the crisis button the renderers put directly
     under this sentence for this band (crisisFloor, ui/crisis.js). */
  toward:'Weight comes off with another person.'}];
/* one lookup, so the band table stops being copied into renderers */
const TIER_BY={}; TIERDEF.forEach(function(t){TIER_BY[t.nm]=t;});
/* the median, and the width of the swing around it. named once, because three
   renderers asked the same question of the same number. */
const MEDIAN=50, MEDIAN_LO=40, MEDIAN_HI=60;
/* THE WORD READS THE NUMBER THE SCREEN PRINTS. Every surface prints CQ as
   Math.round, and the bands are written in whole numbers, 61 to 70 then 71 to
   80, which leaves the half point under each floor in neither: 70.6 printed
   "CQ 71, gaining" beside the row "Gaining 61 to 70". Measured on the IK
   audit, 27 September, along Marcus's own release walk: 35 of 625 runs put a
   number on screen outside the range of the word beside it. The median line
   had the same gap, so 60.4 printed 60 and was told it sat outside "40 to 60".
   The printed numbers do not move. Only the word, inside half a point of a
   floor, now agrees with them. */
function cqShown(cq){return Math.round(cq);}
function medianRange(cq){var c=cqShown(cq); return c>=MEDIAN_LO&&c<=MEDIAN_HI;}
/* a band is a range and says so. the ladder printed one number per row, which
   is a threshold, and a threshold does not tell a person how wide the word is.
   the top of a band is one below the floor of the band above it. */
function tierTop(nm){
 for(var i=0;i<TIERDEF.length;i++) if(TIERDEF[i].nm===nm) return i===0?100:TIERDEF[i-1].at-1;
 return 100;}
/* AND THE RANGE IS IN PERCENT, 17 October, percent phase 2: a band is a range
   of CQ, and CQ prints as a percent everywhere (engine/pct.js), so the ladder
   printing "61 to 70" beside a reading of 64% was two units on one scale. The
   bottom band starts at nought, and nought is never printed as 0%, the
   registry's one rule, so it reads up to its top. */
function tierRange(t){return t.at>0?t.at+'% to '+tierTop(t.nm)+'%':'up to '+tierTop(t.nm)+'%';}
function tierOf(cq){
 var c=cqShown(cq);
 for(var i=0;i<TIERDEF.length;i++) if(c>=TIERDEF[i].at)return TIERDEF[i];
 return TIERDEF[TIERDEF.length-1];}

/* ============================================================
   NODE STATE. THE WORDS ARE RULED. THE LINES BETWEEN THEM ARE NOT.

   V22 in the voice skill: a weight a person reads about themselves ships
   with a word the layman reads on sight, beside the figure the practitioner
   reads. The word is read off the figure through one table, never chosen per
   surface. Round KD in TASKS.md, his words: "Yeah, we use that let's call it
   node state instead of band ladder. Node state would be open impaired
   moderately impaired heavily impaired blocked." Five rungs, lightest first.
   Kept lower case, as he said them, because they sit mid sentence: "heavily
   impaired at a weight of 7.4".

   HE NAMED NO FIGURES. The floors below were a PROPOSAL, put to him after
   round KD. 28 December he approved the panels that read them, and the floors
   stay the team's pick. The table keeps its name so no caller moves. Three of the four lines are the engine's own
   on the same 0 to 10 scale, and the fourth is the weakest:

     0.1  above nothing. Charge under 4 is real and compute.js rules it
          reportable (BELOW THE LINE), so it may not read open.
     4    where an address starts to carry. Every surface counts held here.
     6.5  the hyper gate in compute.js, one complex "already running hard",
          which is also the midpoint of 4 and 9. Weakest of the four.
     9    where rings.js, component.js and imprints.js already draw it hot.

   The alternative on the table is five even steps of 2. It reads charge a
   person entered as open, which is the failure BELOW THE LINE records, and
   it puts blocked at 8, off the line the renderers already draw hot.

   The word is never printed bare: the panel's hover and tap carry what it
   reads and the exact percent.
   ============================================================ */
const NODESTATE_PROPOSED=[
 {at:9,   nm:'blocked'},
 {at:6.5, nm:'heavily impaired'},
 {at:4,   nm:'moderately impaired'},
 {at:0.1, nm:'impaired'},
 {at:0,   nm:'flowing'}];
/* THE WORD READS THE FIGURE THE SCREEN PRINTS, the tierOf lesson. Weights
   print with toFixed(1), so 3.96 prints 4.0 and must read at 4, and 0.04
   prints 0.0 and must read open. */
function weightShown(w){return +(+w||0).toFixed(1);}
function nodeStateOf(w){
 var x=weightShown(w);
 for(var i=0;i<NODESTATE_PROPOSED.length;i++) if(x>=NODESTATE_PROPOSED[i].at)return NODESTATE_PROPOSED[i];
 return NODESTATE_PROPOSED[NODESTATE_PROPOSED.length-1];}
/* A GOOD THING, OR A SHARE, IS NEVER IMPAIRED. Coherence, vitality, radiance,
   flow and the six action shares run the other way, more is more, so they get
   words of their own and one dot for each fifth. The team's pick. Read off the
   whole percent the drill prints.
   OVERRIDDEN 31 December: the panels read every row off NERVE5 with the nerve
   mark, a good thing from its other end (stFace, ui/component.js). Nothing
   calls amountOf now; it is held by the tests only. */
const AMOUNTSTATE=[
 {at:81, nm:'full',   dots:5},
 {at:61, nm:'high',   dots:4},
 {at:41, nm:'medium', dots:3},
 {at:21, nm:'some',   dots:2},
 {at:1,  nm:'low',    dots:1},
 {at:0,  nm:'none',   dots:0}];
function amountOf(p){
 var x=Math.round(+p||0);
 for(var i=0;i<AMOUNTSTATE.length;i++) if(x>=AMOUNTSTATE[i].at)return AMOUNTSTATE[i];
 return AMOUNTSTATE[AMOUNTSTATE.length-1];}

/* ============================================================
   NERVE STATE, FOUR RUNGS, ON THE INSIGHT RAIL'S BARS. 20 November, his words
   on the Field's right rail: "I need to see the nerve state, whether the nerve
   on these bars open and closed, the icons open, moderately impaired, heavily
   impaired, closed. I want to see those tiny little icons on these bars so
   people can see very clearly what the state of their nerve is."

   FOUR WORDS, HIS, AND NO FIGURES, AGAIN. Round KD named five rungs and this
   names four: the light "impaired" rung is gone and "blocked" is now
   "closed". The lines are not invented here. Each one is read by name off
   NODESTATE_PROPOSED above, so moving a line there moves it here and the two
   tables cannot drift:

     open                 nothing held. The figure beside it prints the dash.
     moderately impaired  from the floor of the dropped "impaired" rung, 0.1
                          (1%). Charge a person entered under 4 may not read
                          open: that is BELOW THE LINE in compute.js, measured,
                          where a field set to 3.9 everywhere read as nothing.
                          With no lighter word left it takes the lightest
                          impaired word he named, never open.
     heavily impaired     6.5 (65%), the hyper gate in compute.js.
     closed               9 (90%), where the renderers already draw it hot.

   The 4 line the five-rung table drew between impaired and moderately impaired
   has no rung to separate any more, so it is not used. Where the lines sit is
   still his to move, and still a proposal until he does.

   THE STATE READS THE FIGURE THE RAIL PRINTS, the tierOf lesson again. The rail
   prints whole percents on a 0 to 10 scale (pct in engine/pct.js, kinds chain,
   weight and charge, all 0 to 10), so the line is compared as a whole percent
   with the same rounding, and a bar that prints 65% can never wear the
   moderately impaired mark. The percent is worked out here rather than by
   calling pct, because this file loads before engine/pct.js.

   def is the one plain sentence the mark unpacks to on hover and tap, the
   house rule for every symbol. It names what the rung means and the range it
   covers, and is written from the lines, never typed beside them. */
function nsAt(nm){
 for(var i=0;i<NODESTATE_PROPOSED.length;i++) if(NODESTATE_PROPOSED[i].nm===nm)return Math.round(NODESTATE_PROPOSED[i].at*10);
 throw new Error('nsAt: there is no node state '+JSON.stringify(nm));}
const NERVESTATE=[
 {k:'closed',   nm:'closed',              at:nsAt('blocked'),          say:'fully blocked, nothing moves through it'},
 {k:'heavy',    nm:'heavily impaired',    at:nsAt('heavily impaired'), say:'running hard, very little moves through it'},
 {k:'moderate', nm:'moderately impaired', at:nsAt('impaired'),         say:'carrying charge, part of the flow is held back'},
 {k:'open',     nm:'open',                at:0,                        say:'nothing held, the flow moves through'}];
NERVESTATE.forEach(function(s,i){
 var up=i?NERVESTATE[i-1].at-1:100;
 s.range=s.at===0?'no charge':s.at===up?'charge at '+s.at+'%':'charge from '+s.at+'% to '+up+'%';
 s.def=s.nm.charAt(0).toUpperCase()+s.nm.slice(1)+': '+s.say+'. Reads '+s.range+'.';});
/* THE WHOLE PERCENT A NERVE STATE AND ITS BRIGHTNESS BOTH READ. Pulled out of
   nerveStateOf so stkNsHtml (ui/insightui.js) can read the same number for
   the closed mark's brightness (--ns-i below) without a second rounding
   that could disagree with the shape it colours. */
function nervePct(v){
 var x=+v; if(!isFinite(x))x=0;
 /* pct's own expression for a 0 to 10 kind, so the two round alike */
 var p=Math.round(100*x/10); return p<0?0:p>100?100:p;}
function nerveStateOf(v){
 var p=nervePct(v);
 for(var i=0;i<NERVESTATE.length;i++) if(p>=NERVESTATE[i].at)return NERVESTATE[i];
 return NERVESTATE[NERVESTATE.length-1];}
/* HOW FAR THROUGH THE CLOSED BAND, 0 at its 90 percent floor and 1 at 100,
   for the one rung this product lets read as a continuous brightness and
   not a flat flag (his words, 20 November: "the closed icon intent color
   intensity brightens with the rise of the DQ"). Undefined below the floor,
   so a mark that is not closed never carries the variable. */
function nerveClosedI(v){
 var p=nervePct(v), floor=NERVESTATE[0].at;
 if(p<floor)return undefined;
 var i=(p-floor)/(100-floor);
 return i<0?0:i>1?1:i;}

/* ============================================================
   THE NERVE STATE, FIVE LINEAR RUNGS. Ruled 3 December, his words, answering
   the Release flagship plan: "The nerve icon has 5 states: open, impaired,
   moderately impaired, heavily impaired, blocked. And the math for it is
   linear on a 0 to 10 scale, with 5 being moderate." DECISIONS.md reads it
   as five even bands of 2 on the held weight the app stores: under 2 open,
   2 to under 4 impaired, 4 to under 6 moderately impaired, 6 to under 8
   heavily impaired, 8 and over blocked. That ruling overrides the four rungs
   above (NERVESTATE, 20 November) and the uneven five beside them
   (NODESTATE_PROPOSED), and says one table is read by every surface.

   WHY THE FOUR ARE NOT REWRITTEN IN PLACE. NERVESTATE has no caller left on a
   screen (its only drawer, stkNsHtml on the Insight rail, went with the 18
   November one reading ruling) and tests/engine.js holds its four words by
   name, so rewriting it would be a second change riding on this one. This is
   the table the Imprints bank, the release column and the release's results
   read, 5 December, the first surfaces to draw the five. Bringing the Body
   page's flow steps (BMFLOW, ui/map.js, which reads pass and not weight) in
   line is the Capture board's cap-nerve-icon-unify and not this.

   THE STATE READS THE FIGURE THE SCREEN PRINTS, the tierOf lesson: compared
   as the whole percent nervePct gives, so a pill that prints 40% wears the
   moderately impaired mark and never the impaired one. A spot holding under
   20% reads open, which DECISIONS.md names as the consequence he should see.
   def is the one sentence the mark unpacks to on hover and tap. */
const NERVE5=[
 {k:'blocked',  nm:'blocked',             at:80, say:'fully held, nothing moves through it'},
 {k:'heavy',    nm:'heavily impaired',    at:60, say:'running hard, very little moves through it'},
 {k:'moderate', nm:'moderately impaired', at:40, say:'carrying charge, part of the flow is held back'},
 {k:'impaired', nm:'impaired',            at:20, say:'carrying a little charge, most of the flow moves through'},
 {k:'open',     nm:'open',                at:0,  say:'little or nothing held, the flow moves through'}];
NERVE5.forEach(function(s,i){
 var up=i?NERVE5[i-1].at-1:100;
 s.range=s.at===0?'charge under '+NERVE5[i-1].at+'%':'charge from '+s.at+'% to '+up+'%';
 s.def=s.nm.charAt(0).toUpperCase()+s.nm.slice(1)+': '+s.say+'. Reads '+s.range+'.';});
function nerve5Of(v){
 var p=nervePct(v);
 for(var i=0;i<NERVE5.length;i++) if(p>=NERVE5[i].at)return NERVE5[i];
 return NERVE5[NERVE5.length-1];}
