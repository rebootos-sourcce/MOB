
/* ============================================================
   THE PATTERN CATALOG. Ported from the owner's own production
   artefacts, not written here. Three sources, and where they
   disagree the divergence is recorded rather than resolved:

   1. TULA 3C GENERATOR, the full system spec. A generator, not
      a list, which is why the app never needed 3,800 hardcoded
      sentences. One card is one pattern at one address and it
      runs to two hundred statements: fifty masculine limiting,
      fifty feminine limiting, fifty masculine truths, fifty
      feminine truths. The book's two hundred per card is
      correct and this is its construction.

   2. SOULCRAFT RELEASE PROTOCOL cards No.01 to No.03, the
      printed production cards. Anxiety, Grief, Anger, with
      every line paired to its embodied truth.

   3. THE LETTING GO CARDS, nine axes, the release protocol at
      the address level. Track statement, release, install.

   Every sentence in the printed tables is the owner's wording,
   never paraphrased. Since 1 December the generator at the foot
   of this file runs source 1 over those tables, so a card side
   reaches its fifty, and every line it composes is marked as
   Source AI's and never passed off as his. See THE GENERATOR.
   ============================================================ */

/* ---- THE CHANNELS. Ruled 26 September, and this is the only list. ----
   His words, in full: "believe, I'm letting go of believing, perceiving,
   thinking, behaving, acting, feeling. Those are the channels we're using."
   It is the ruling already on file in DECISIONS.md ("the six channels"),
   restated after the catalog port had moved the engine off it.

   Six, and one statement carries all six. That is the sweep: "The sweep
   exists so all six are hit in one shot." A release line is therefore one
   thought over one address down every channel at once, and the meter's
   channel slot stays the side and the phase (right or left, limit or
   truth), which is the other meaning of the word and a different axis.

   WHAT THIS REPLACED, so it is never rebuilt beside it. The 3C generator's
   nine (these six plus speaking, saying, doing) stood here, and a second
   roster from the nine axes cards (believing, perceiving, thinking,
   feeling, speaking, acting from, relating through, creating from, being)
   stood beside it with its own stem. Neither was read by anything that
   saves or scores. Both printed rosters are the owner's and both are
   superseded by the ruling above; they are kept as words in this comment
   and not as arrays, because an array is something the next build reads.
   The book's own ten (with voicing) was never in the code.

   Every line in the release, the games and the knowledge cards is built on
   this list through C3_STEM. Nothing else may spell the channels out. */
const C3_VERB=['believing','perceiving','thinking','behaving','acting','feeling'];
const C3_STEM='I am releasing '+C3_VERB.join(', ').replace(/, ([^,]*)$/,', and $1')
 +' that I am ';
const C3_TRUTH='I now embody the truth that I am ';

/* ---- the escalation curve ----
   fifty statements per channel, five bands of ten. the band is not
   decoration: it is nervous system pacing, and the purpose column is why
   a card cannot open at the bottom. */
const C3_BAND=[
 {lo:1, hi:10, nm:'Subtle activation',        why:'gain nervous system permission',
  w:['slightly','mildly','subtly','lightly']},
 {lo:11,hi:20, nm:'Tension accumulation',     why:'emotional recognition',
  w:['uneasy','pressured','frustrated','burdened']},
 {lo:21,hi:30, nm:'Emotional flooding',       why:'somatic activation',
  w:['overwhelmed','angry','exhausted','trapped']},
 {lo:31,hi:40, nm:'Identity destabilization', why:'access the core wound',
  w:['unsupported','invisible','unsafe','powerless']},
 {lo:41,hi:50, nm:'Existential exposure',     why:'deep nervous system discharge',
  w:['completely alone','beyond support','trapped forever','emotionally destroyed']}];

/* the adjective progression, in the owner's order. no repetition is a stated
   failure mode, so the ladder is the fix: each rung is a depth, not a synonym.
   note what is not on it. the book gives sadness an action threshold word of
   suicidal and this ladder does not, and the ladder is the newer artefact. */
const C3_LADDER=['uneasy','tense','nervous','bothered','irritated','frustrated',
 'stressed','overwhelmed','anxious','afraid','fearful','worried','threatened',
 'ashamed','guilty','troubled','distressed','panicked','angry','furious',
 'enraged','collapsing'];

/* ---- the polarity, and it is the balance axis under another name ----
   masculine is structure and direction, feminine is energy and receptivity,
   and the printed cards label the same split right channel sympathetic and
   left channel parasympathetic. So masculine, right and sympathetic are one
   thing and feminine, left and parasympathetic are another. The spec is
   explicit that feminine is not women and masculine is not men. */
const C3_POLE=[
 {k:'m', nm:'Masculine', ch:'Right channel', ans:'sympathetic', of:'structure and direction',
  is:['action','clarity','control','execution','external orientation'],
  th:['action','performance','outcomes','responsibility','control','execution',
      'pressure','dominance','frustration'],
  body:['jaw','shoulders','chest','hips','adrenaline'], en:'forward driving'},
 {k:'f', nm:'Feminine', ch:'Left channel', ans:'parasympathetic', of:'energy and receptivity',
  is:['feeling','receiving','safety','openness','internal experience'],
  th:['emotional safety','support','abandonment','grief','tenderness','worthiness','connection'],
  body:['chest','throat','gut','pelvis'], en:'receptive and internal'}];
/* both sides run at once, fifty left and fifty right, and both must clear */
const C3_BILATERAL='All releases run bilaterally, fifty left and fifty right at '
 +'the same time. The right side is the outward expression channel. The left '
 +'side is the inner world channel. Both must clear.';

/* ---- the chain the generator reverses ---- */
const C3_CHAIN=['Trigger','Somatic response','Emotional interpretation',
 'Behavioural adaptation','Identity formation','Existential belief'];
/* release escalates into the wound, the truth escalates out of it */
const C3_DIR={down:'surface, emotion, identity, existential collapse',
 up:'existential repair, identity repair, emotional regulation, grounded action'};

/* every sentence is built of four parts, and a line missing the body is the
   stated weakness: if there is no body connection the card weakens sharply. */
const C3_PART=['intensity modifier','nervous system state','contextual trigger',
 'identity implication'];
/* the required card header. the engine already carries region and nerves. */
const C3_HEAD=['region','primary nerves','fetters','somatic tone','energetic signature'];
/* two to four dominant themes per card, from these */
const C3_THEME=['scarcity','abandonment','control','suppression','overwhelm','shame',
 'instability','disconnection','hypervigilance','avoidance'];
/* the six kinds of pattern the generator takes */
const C3_KIND=[
 {nm:'Emotional',  ex:['grief','anxiety','shame','anger']},
 {nm:'Mental',     ex:['overthinking','fear loops','self doubt']},
 {nm:'Physical',   ex:['tight throat','swollen ankles','jaw tension']},
 {nm:'Relational', ex:['abandonment','approval seeking','rejection fear']},
 {nm:'Financial',  ex:['scarcity','wealth rejection','instability']},
 {nm:'Identity',   ex:['I am broken','I am not enough','I am evil']}];
/* what a truth is and is not. the bad example is the owner's own. */
const C3_TRUTHRULE={is:'a nervous system corrective experience encoded in language',
 not:'positive thinking',
 must:['feel believable','reduce activation','restore agency','restore safety',
       'restore connection','restore groundedness'],
 bad:'I am infinite cosmic abundance.', good:'I am safe to slow down.',
 /* the last ten go short, because simplicity processes best after activation */
 last:['I am safe','I am supported','I am grounded','I am held','I am here']};
/* the ways a card fails. checked against, not decoration. */
const C3_FAIL=['repeating the same emotional word','mixing the polarities',
 'giving only one polarity','not scaling the intensity','turning into advice',
 'losing the exact syntax','weak endings'];

/* ============================================================
   THE PRINTED CARDS. No.01 to No.03, verbatim. Each line in rel
   is paired by position with the line in tru beside it: that
   pairing is the card's own, and it is what the engine has never
   had. Release empties the address, the paired truth fills it.
   ============================================================ */
const CARDSET=[
 {no:'01', nm:'Anxiety', ax:'Anticipation',
  dom:'World, life, future projection',
  seat:'Brainstem, chest, gut', nrv:'Vagus, reticular activating system, enteric',
  lad:['alert','tense','tight','compressed','activated'],
  m:{rel:['pure anxiety and cannot shut it off',
          'going to lose control completely',
          'not going to make it through what is ahead',
          'doomed by the direction of life',
          'completely overwhelmed and cannot handle the future'],
     tru:['not controlled by the future','not losing control','not spiraling',
          'not powerless','not threatened by the future']},
  f:{rel:['completely unsafe in the world',
          'completely unsupported in life',
          'completely alone facing the future',
          'abandoned in uncertainty',
          'alone and not safe in this world'],
     tru:['safe','held','supported','grounded','here']}},
 {no:'02', nm:'Grief', ax:'Sad',
  dom:'Loneliness, aloneness, life heaviness',
  seat:'Heart, chest, diaphragm', nrv:'Vagus, cardiac plexus, phrenic',
  lad:['soft heaviness','sinking weight','pressure','collapse'],
  m:{rel:['nothing beyond this loneliness',
          'disappearing into loneliness',
          'erased by being alone',
          'lost in the heaviness of life',
          'completely alone and life is too heavy'],
     tru:['not defined by loneliness','not reduced by the heaviness of life',
          'not erased by being alone','not lost in this heaviness',
          'not consumed by grief']},
  f:{rel:['completely alone and nothing is holding me',
          'isolated in existence',
          'disconnected from everyone',
          'not held in my grief',
          'abandoned in my experience'],
     tru:['not alone','held','safe','connected','here and held']}},
 {no:'03', nm:'Anger', ax:'Anger',
  dom:'Life, world, loss of control',
  seat:'Jaw, throat, chest, solar plexus',
  nrv:'Trigeminal, vagus, sympathetic chain, solar plexus',
  lad:['tight','hot','pressurized','explosive','volatile'],
  m:{rel:['pure anger and cannot shut it off',
          'going to lose control completely',
          'defined by my anger',
          'powerless over my reactions',
          'trapped in frustration'],
     tru:['not consumed by anger','not losing control','not driven by rage',
          'not explosive','not out of control']},
  f:{rel:['completely overwhelmed and cannot turn it off',
          'consumed internally by rage',
          'alone with my anger',
          'not safe to express power',
          'not safe to release pressure'],
     tru:['safe','held','supported','grounded','here']}}];
/* how to read a card, the owner's framing and closing copy */
const CARD_OPEN='Turn your senses inward before you read. Move slowly through '
 +'each line. Notice where reading feels contracted, where it pulls, tightens, '
 +'or resists. Notice where it feels expansive. What your body does as you read '
 +'is the data.';
const CARD_SHUT='If you felt resistance on any line, stay with it. Read it again. '
 +'The resistance is the charge. Keep reading until the line no longer produces '
 +'a contraction in your body.';

/* ============================================================
   THE AXES CARDS, nine printed and a tenth composed. Track statement, release, install, one
   per axis. The track is what the pattern says in the person's
   own voice, and the engine has never had it.

   Seven of the nine land on an address the engine already
   carries, and a tenth, Surprise, is Source AI's (see its row). Two do not: the cards give Receiving blocked at the
   inferior anterior heart and Grief at the centre chest, where
   the engine carries Surprise and Anticipation. That is the
   owner's call and nothing here renames an axis. The two
   unmatched cards are kept under their own names, marked, so
   they are not lost and not silently merged.
   ============================================================ */
const AXCARD=[
 {ax:'Fear', num:'01', cop:'Safety', addr:'Lumbar Plexus (L1 to L4)',
  track:'I am stuck. I am trapped.',
  rel:'afraid. I am letting go of the belief that I am trapped. I am letting go of the survival program running at this address.',
  inst:'I am safe in this body. I am grounded in this moment. The ground holds me. The threat has passed. My nervous system is free to conduct without the alarm.'},
 {ax:'Anger', num:'02', cop:'Calm', addr:'Solar plexus, celiac plexus',
  track:'This is wrong. Move.',
  rel:'angry. I am letting go of the compressed will at this address. I am letting go of the belief that I must force the result.',
  inst:'I have power available without force. I can see the options in this situation clearly. I can move with discernment, not with pressure. My will is calm and direct.'},
 {ax:'Shame', num:'03', cop:'Worth', addr:'Pudendal nerve',
  track:'I am not worthy.',
  rel:'ashamed. I am letting go of the collapse at this address. I am letting go of the story that my presence requires justification.',
  inst:'I am worthy of taking up space. I am worthy of being seen. My worth is not earned through performance. It is present at this address right now.'},
 {ax:'Disgust', num:'04', cop:'Acceptance', addr:'Sacral and dermis, front to back',
  track:'Things are not as they should be.',
  rel:'in rejection. I am letting go of the recoil at this address. I am letting go of the standard that makes reality wrong.',
  inst:'What is here is what is here. I can be present with what is present without contracting. I can engage without rejection. I am warm and open.'},
 {ax:'Apathy', num:'07', cop:'Joy', addr:'Shoulder girdle and throat',
  track:'What is the point.',
  rel:'in apathy. I am letting go of the collapsed will at this address. I am letting go of the question that assumes the answer is nothing.',
  inst:'My will is active and available. I am open and upright. My voice is clear. The point is here. It has always been here. I can feel it moving through me right now.'},
 {ax:'Shock', num:'08', cop:'Anticipation', addr:'Dermis, the full skin surface',
  track:'This should not be happening.',
  rel:'in shock. I am letting go of the bracing at the surface. I am letting go of the record that says reality must always be a threat.',
  inst:'I am warm. I am open. What is happening can be met without recoil. I am ready for what comes. My nervous system can be curious rather than alarmed.'},
 {ax:'Sad', num:'09', cop:'Happy', addr:'Inferior anterior cardiac nerves',
  track:'I cannot have what I want.',
  rel:'in sadness. I am letting go of the weight at this address. I am letting go of the old flags that were never updated. I am letting go of the version of the future that was set in stone at an earlier age.',
  inst:'What I have is real. What is here now is enough to work with. Joy is available. I can feel what is good in what is present right now.'},
 /* SURPRISE, THE TENTH, 29 November. Surprise is a real axis (CODE_EMOTION,
    the intake, affirm.js, CHILD with its opposite Readiness at the upper
    chest and back) and no card covered it, so Panic, Oversensitivity and
    Betrayal, the three addresses SURPKEY files there, fell back to the strict
    syntax at the address. The book has not settled Surprise's pole, so this
    card is not his: Source AI composed it, in the nine cards' own shape and
    to CHILD's own lines for Surprise (Startle, the unexpected landing before
    it is framed, the brace that does not let go), and ai marks it so every
    surface that prints it wears srcMark and the src-ai treatment. When the
    book settles the pole the words are swapped for the book's and ai comes
    off; the shape does not change. Its number is the next one, 10, since
    the printed deck runs 01 to 09. */
 {ax:'Surprise', num:'10', cop:'Readiness', addr:'Upper chest and back', ai:true,
  track:'I did not see this coming.',
  rel:'startled. I am letting go of the brace at this address. I am letting go of the rule that I must see everything before it arrives.',
  inst:'I am at ease. My breath is full. What arrives can land without a brace. I am steady. I am ready for what I did not plan.'},
 /* unmatched: no axis in the engine sits at these two addresses under these
    names. kept, marked, and never merged into a neighbour. */
 {ax:null, un:'Receiving blocked', num:'05', cop:'Gratitude', addr:'Inferior anterior heart',
  track:'I am too small to be seen.',
  rel:'closed to receiving. I am letting go of the smallness at this address. I am letting go of the belief that what is present cannot be for me.',
  inst:'I am large enough to receive what is present. What is here is here for me. I can take in what is offered without diminishing it or deflecting it. I am open to receive.'},
 {ax:null, un:'Grief', num:'06', cop:'Renewal', addr:'Center chest, bilateral, lung influence',
  track:'I cannot move forward.',
  rel:'in grief. I am letting go of the weight at this address. I am letting go of the hold on what was or what never came to be.',
  inst:'I can move forward from here. What was, was. What is, is. The loss is real and the life continues. I have room to expand fully. I can breathe the present moment.'}];

/* how the protocol is run, the owner's five steps plus the bilateral note */
const CARD_STEP=[
 'Find the axis that is active. Feel the address. Make contact with the charge before speaking.',
 'Run the full statement. Speak it or sub vocalise it. The body does not require volume, it requires direction.',
 'After the release, state the installation. Not as an affirmation, as a somatic claim. Hold it at the address until the body confirms it.',
 'Run the snowball: bring to mind every memory, every person, every situation that carries this charge. Release each in sequence. The chain builds momentum.',
 'The release is complete when the body settles. Breath deepens. Vision may clear. The wrapped sensation dissolves. That is the signal.'];

/* ---- lookups. by axis name, because the axis names are identity. ---- */
const CARD_BY={}; CARDSET.forEach(function(c){if(c.ax)CARD_BY[c.ax]=c;});
const AXC_BY={}; AXCARD.forEach(function(c){if(c.ax)AXC_BY[c.ax]=c;});
/* what the mark on a composed card says on hover and tap, one sentence */
const AXC_AI_TIP='SeaQ wrote this card. The book has not set this axis yet, and its words replace these when it does.';
/* the two the engine has no axis for, kept reachable by their own name */
const AXC_UN=AXCARD.filter(function(c){return !c.ax;});

/* one release line at full strength, in the strict syntax, for any axis that
   has a card. returns null rather than inventing one. */
function cardLine(ax,pole,i){
 var c=CARD_BY[ax]; if(!c)return null;
 var side=c[pole==='f'?'f':'m']; if(!side||!side.rel[i])return null;
 return {rel:C3_STEM+side.rel[i]+'.', tru:C3_TRUTH+side.tru[i]+'.'};}
/* how many paired lines a card carries on a side */
function cardDepth(ax,pole){var c=CARD_BY[ax];
 return c?c[pole==='f'?'f':'m'].rel.length:0;}
/* the axis release, at the address. It had its own stem, built on the axes
   card's roster and ending "and being ", so the one release read two channel
   lists depending on which card an address happened to have. It is on the
   one stem now. Every axes card release opens on a complement ("afraid.",
   "in grief.", "closed to receiving.") and each reads after "that I am ",
   so the card bodies are untouched and still verbatim. */
function axLine(ax){var c=AXC_BY[ax]||AXC_UN.filter(function(x){return x.un===ax;})[0];
 return c?C3_STEM+c.rel:null;}

/* ============================================================
   THE GENERATOR, RUN. 1 December, the owner, over a release that
   came round to its first line again inside a dose of a hundred:
   "Source AI should be auto-generating these based off of the
   rules that I've given it. So you already know the rules on how
   to generate the release. Do it."

   The rules were all above and none of them was ever run. The
   header of this file names the 3C generator "a generator, not a
   list" and the port kept only the list: a printed card had five
   lines a side and an axes card one, so addrLine cycled five
   sentences, or said one, across the fifty positions a side the
   same spec calls for (C3_BAND). A dose of a hundred at an axes
   card address was one sentence a hundred times.

   WHAT RUNS, rule by rule, and each table below is named by it.
   - The owner's lines sit at the TOP of the side, 13 December. A
     printed card's five are positions 45 to 49 and an axes card's
     one line is position 49 (c3Top). They were 0 to 4 and 0, the
     bottom of "Subtle activation", so a fresh run opened on "pure
     anxiety and cannot shut it off" and "completely unsafe in the
     world", fell to "mildly uneasy" at position 5 and climbed
     again. His words on the live run: "it's starting in the most
     tense words, and that's not what I want." They are his full
     strength lines (cardLine), and the printed feminine truths are
     his C3_TRUTHRULE.last, the short last ten, so the top is where
     his own curve already put them. C3_GEN_V moved to 2 with it.
     On an axis with an arc (THE ARC, above) they sit at the peak,
     the end of the rise, instead, and C3_GEN_V is 3.
   - Every other position is built in the four parts of C3_PART:
     an intensity modifier (C3_MOD, band one is his C3_BAND words),
     a nervous system state at a place in the body (C3_STATE, at
     C3_SEATBODY for the address's own seat, because a line missing
     the body is the stated weakness), a contextual trigger off the
     card's themes (C3_CARDTH, C3_TRIG), and an identity implication
     (C3_IDENT). The band is the position's, c3Band, so line 23 is
     emotional flooding and never a reshuffle of line 3.
   - C3_FAIL as a checklist. One state word per position, never
     reused on that side and never one the side's printed lines
     already say (c3Plan skips them). Each pole draws only on its
     own pool, so a side never mixes them, and both sides run. The
     bands climb in depth. No line tells a person what to do. The
     syntax is C3_STEM and one sentence, so relSplit and relRelTail
     in ui/release.js read it as they read his. No line ends weak:
     every one ends on its trigger, one clause, no comma (C3_GEN_V 5).
   - The truth, C3_TRUTHRULE. Paired by position with the release,
     on the same state word ("in the same order, in the same
     intensity descriptor", round QM). The masculine side keeps his
     own printed shape, "not consumed by anger", and the feminine
     his "safe", "held", as permission and company. The first
     sentence is eight words at most, because relRefTail drops a
     longer one from the passes, and a second sentence puts the
     body back at rest. The last ten go short (C3_SHORT), his "the
     last ten go short", and skip any word the printed side says.
   - Pure and deterministic. No clock and no random: the address
     index picks the modifier, the body, the trigger and the
     identity clause, so the same key is always the same sentence.

   AND IT IS MARKED. Every line it builds carries ai:true and the
   tip C3_GEN_TIP, so the release prints it with srcMark and the
   src-ai treatment, the 15 November ruling, exactly as it prints
   the Surprise card. His words stay unmarked.

   THE QUICK RELEASE, his other rule set, was looked for. It is the
   Quick Release game in his Source OS v29 prototype (Reboot-OS,
   Source_OS_v29.html, QR_PATTERN_LIB and QR_EMBODY_LIB): twelve
   "...that I am" lines a pattern, each followed by an install at
   the same address keyed to the pattern's coherent opposite. That
   is this pairing, so nothing of it is a second rule here, and its
   sentences are not ported, because they are not on any card. A
   second thing carries the name, the draft Quick Release planning
   (PR 260): how many addresses a run takes and which keys it
   reached. That is the plan and the meter, not what a line says,
   so nothing of it is read here either.
   ============================================================ */
/* positions a side, read off the curve rather than typed */
const C3_SIDE=C3_BAND[C3_BAND.length-1].hi;

/* THE ARC, 13 December. The owner ruled "Option A": the word by word climb
   is the mechanic. Every address climbed the same five shared band words
   (C3_STATE), so a Fear address and an Anger address said "furious" and
   "overwhelmed" at the same rank and neither ever said its own feeling.
   His hand drawn note (docs/field-notes/02-release-steps-curve.jpg, TASKS.md
   BP3) is one curve that rises and then falls, and his dictated practice is
   the same shape: "tense with anxiety, bothered with anxiety ... terrified
   with anxiety, paralyzed with anxiety. And then on the downside ... that
   I'm embarrassed ... humiliated ... ashamed ... guilty ... defeated,
   deflated, depressed, sorrowful." The book says it for Anger in its own
   words (engine/data/recdepth.js): "the rise builds the primary node, and
   the fall afterward lays down a second cluster".

   So on an axis named here, bands one to three are the rise, the axis's own
   nine CHARGE_LADDER words (engine/data/registers.js), ranks one to three,
   four to six and seven to nine, and bands four and five are the fall, one
   family a band, each mildest first. The ladder word IS the modifier, his
   answer to BN2 Q4 at BP3, so an arc line carries no C3_MOD degree word on
   top of it. Both sides say the same family words, as his practice does;
   the side still chooses the body, the trigger and the identity clause.

   His printed lines sit at the PEAK, the last positions of the rise, because
   his note puts the full strength line there and not at the end. Counted
   from one, a printed card's five are positions 26 to 30 and an axes card's
   one is 30 (indexes 25 to 29 and 29, c3Top). That moves them off 46 to 50,
   where 13 December's first fix put them on his own complaint; it is the
   team's pick and flagged to him, and only on the arc: every other axis
   keeps them at the top of the side.

   Only Fear and Anger are here. Both have his own evidence for the rise and
   the fall (BP3 for the fear family, the book for Anger). Sad and Shame are
   not: the picked fall is the shame family then the sadness family, so on
   either of them the fall would say the rise's own words again, which is
   C3_FAIL's first failure. Disgust, Shock, Apathy, Surprise, Anticipation
   and Resentment are his open questions (TASKS.md BN2 Q6 and Q7), and the
   left and right channel question is Q2. Every axis not named keeps the
   shared bands unchanged. A row added here is the whole change for an axis
   once he rules it. */
/* each axis names its rise charge; every arc falls through C3_FALL. Written
   as a name and a shared fall, and not a row of both, since 13 December's
   first cut put the packed file 241 bytes over his 2,000,000 byte ceiling
   (tools/slim.py strips comments, so only code counts against it) */
const C3_ARC={Fear:'fear',Anger:'anger'}, C3_FALL=['shame','sadness'];
/* the words of an arc, one list per band, or null off the arc: the rise's
   nine in threes on bands one to three, then one fall family a band. Read at
   call time and never at load: registers.js loads after this file
   (MANIFEST), so CHARGE_LADDER is not declared yet when this file runs. Null
   too when a ladder is missing or not nine words, so a short ladder falls
   back to the shared bands rather than printing undefined. */
var C3_ARCW={};
function c3Arc(ax){
 if(!C3_ARC[ax]||ax in C3_ARCW)return C3_ARCW[ax]||null;
 var w=[C3_ARC[ax]].concat(C3_FALL).map(function(ch){
  var l=(typeof CHARGE_LADDER!=='undefined'?CHARGE_LADDER:[]).filter(function(x){return x.ch===ch;})[0];
  return l&&l.w.length===9?l.w.join('|').toLowerCase().split('|'):null;});
 return C3_ARCW[ax]=w.every(Boolean)?[w[0].slice(0,3),w[0].slice(3,6),w[0].slice(6)].concat(w.slice(1)):null;}
/* the first of the top positions a side's v written lines hold. On an arc
   that is the peak, the end of the rise; elsewhere the end of the side. */
function c3Top(v,ax){return (c3Arc(ax)?C3_BAND[2].hi:C3_SIDE)-v;}
/* part one, the intensity modifier, per band. Band one is his C3_BAND
   words. "completely" is his own top word, from the printed cards. */
const C3_MOD=[C3_BAND[0].w,
 ['increasingly','steadily','noticeably','persistently'],
 ['deeply','heavily','intensely','fully'],
 ['profoundly','fundamentally','painfully','acutely'],
 ['completely','utterly','entirely','totally']];
/* part two, the state, per pole and per band, thirteen a band so a side can
   skip up to three words its printed lines already say and still fill ten.
   Each pool runs lightest first. The ladder's rungs (C3_LADDER) sit in the
   masculine pool in his order, and his band words land in their bands. A
   multi word state names the one word that may not repeat, w; bare means
   the modifier is already in it, his "completely alone". */
const C3_STATE={
 m:[['uneasy','tense','restless','edgy','impatient','braced','guarded','bothered',
     'irritated','watchful','tight','agitated','nervous'],
    ['pressured','frustrated','burdened','stressed','strained','clenched','resentful',
     'overextended','hurried','obligated','defensive','bristling','anxious'],
    ['overwhelmed','angry','exhausted','seething','furious','enraged','overloaded',
     'volatile','frantic','hostile','threatened','distressed','panicked'],
    ['powerless','inadequate','defeated','humiliated','useless','dismissed',
     'disrespected','failing','guilty','diminished','weak','cornered','undermined'],
    ['crushed','worthless','collapsing','erased','condemned','ruined','broken',
     'hopeless','shattered',{s:'wiped out',w:'wiped'},{s:'trapped forever',w:'trapped'},
     'doomed',{s:'emotionally destroyed',w:'destroyed',bare:true},'spent']],
 f:[['worried','wary','fragile','hesitant','sensitive','exposed','raw','unsure',
     'tearful','unsteady','apprehensive','shy','lonely'],
    ['hurt','sad','heavy','neglected','disappointed','rejected','insecure','afraid',
     'troubled','withdrawn','deflated','misunderstood','fearful'],
    ['grieving','heartbroken','flooded','sinking','devastated','helpless','desperate',
     'distraught','aching','shaken','numb','smothered','drowning'],
    ['unsupported','invisible','unsafe','unwanted','unloved','ashamed','abandoned',
     'unworthy','forgotten','excluded','small','unheld','disowned'],
    [{s:'completely alone',w:'alone',bare:true},{s:'beyond support',w:'support',bare:true},
     'empty','hollow','forsaken','despairing','bereft','unreachable','disappearing',
     {s:'lost to everyone',w:'lost'},'severed',{s:'cast out',w:'cast'},'unmade']]};
/* part three, where in the body, by the address's own seat and the pole's own
   body list (C3_POLE): a line at a throat address does not say hips. */
const C3_SEATBODY={
 'Root':   {m:['hips','lower back'],    f:['pelvis','lower belly']},
 'Sacral': {m:['hips','lower back'],    f:['pelvis','gut']},
 'Solar':  {m:['solar plexus','jaw'],   f:['gut','solar plexus']},
 'Heart':  {m:['chest','shoulders'],    f:['chest','heart']},
 'Throat': {m:['jaw','shoulders'],      f:['throat','chest']},
 '3rd Eye':{m:['forehead','jaw'],       f:['forehead','throat']},
 'Crown':  {m:['scalp','shoulders'],    f:['scalp','chest']}};
/* the body at rest again, the truth's second sentence, in his install's own
   register ("My shoulders are open and lifted. My throat is clear.") */
const C3_EASE={'jaw':'unclenches','shoulders':'drop','chest':'opens','hips':'settle',
 'lower back':'lengthens','solar plexus':'softens','forehead':'smooths','scalp':'loosens',
 'pelvis':'settles','lower belly':'softens','gut':'unknots','heart':'opens','throat':'clears'};
/* part four's context, the trigger, by theme (C3_THEME) and pole: masculine
   meets it as a task and a standard, feminine as safety and company */
const C3_TRIG={
 scarcity:      {m:['when there is not enough to go round','when the money will not stretch','when I have to earn it twice'],
                 f:['when what I need is not there','when I am given less than I need','when I must go without']},
 abandonment:   {m:['when no one backs me up','when I am left to finish it by myself','when the help is pulled away'],
                 f:['when someone I love pulls away','when the door closes behind them','when no one stays']},
 control:       {m:['when the outcome is not in my hands','when others will not do it my way','when the plan slips'],
                 f:['when others decide for me','when nothing stays where I put it','when I cannot steady what is around me']},
 suppression:   {m:['when I hold back what I want to say','when I swallow the reaction','when I have to keep a straight face'],
                 f:['when I keep my tears in','when I go quiet to keep the peace','when my voice is not welcome']},
 overwhelm:     {m:['when there is too much to do','when every demand lands at once','when I cannot keep up'],
                 f:['when everything asks something of me','when there is no room to breathe','when the noise does not stop']},
 shame:         {m:['when I fall short of the standard','when my mistake is seen','when I am measured against someone else'],
                 f:['when I am seen as I am','when I take up space','when I ask for something']},
 instability:   {m:['when the ground keeps shifting','when nothing I build holds','when the rules change overnight'],
                 f:['when nothing stays the same','when I do not know what comes next','when the people around me change']},
 disconnection: {m:['when I cannot reach anyone','when the work cuts me off from people','when I am outside the group'],
                 f:['when I cannot feel anyone near','when no one understands me','when the room goes cold']},
 hypervigilance:{m:['when I have to watch for every threat','when I cannot let my guard down','when something could go wrong'],
                 f:['when I cannot tell if I am safe','when I scan every face','when the quiet feels wrong']},
 avoidance:     {m:['when I have to face it','when the hard thing is next','when I cannot look away'],
                 f:['when I have to feel it','when it comes too close','when I cannot turn away']}};
/* two to four dominant themes a card, the spec's rule, and the cards carry
   none, so these are Source AI's pick off each card's own words (Anxiety's
   "future projection", Grief's "aloneness", the axes card's track), flagged
   as the team's pick under the 21 November ruling and his to move. Keyed
   apart from the printed tables so those stay byte for byte his. */
const C3_CARDTH={
 'card:Anxiety':['hypervigilance','instability','overwhelm','control'],
 'card:Grief':['abandonment','disconnection','suppression'],
 'card:Anger':['control','suppression','overwhelm'],
 'ax:Fear':['instability','hypervigilance','scarcity'],
 'ax:Anger':['control','suppression'],
 'ax:Shame':['shame','avoidance'],
 'ax:Disgust':['control','avoidance'],
 'ax:Apathy':['suppression','disconnection'],
 'ax:Shock':['hypervigilance','overwhelm'],
 'ax:Sad':['scarcity','abandonment'],
 'ax:Surprise':['hypervigilance','instability'],
 'ax:Receiving blocked':['scarcity','shame'],
 'ax:Grief':['abandonment','disconnection']};
/* part four, the identity implication, deepening band by band (C3_DIR.down:
   surface, emotion, identity, existential collapse). No state word of the
   same pole appears in one, so a side's emotional words stay one each. */
/* No longer read by c3Gen or qrgen, 21 December, owner: never a comma and anything after it. Kept as a table. */
const C3_IDENT={
 m:[['convinced it is mine to fix','convinced I must stay ready'],
    ['convinced I must carry it by myself','convinced I cannot put it down'],
    ['convinced I cannot stop it','convinced something will break'],
    ['convinced I am only my results','convinced I have no say left'],
    ['convinced I will never be enough','convinced there is nothing left of me']],
 f:[['certain I am too much','certain I must keep quiet'],
    ['certain no one would notice','certain I must hold it in'],
    ['certain no one is coming','certain it will never pass'],
    ['certain I do not matter','certain I am not worth holding'],
    ['certain no one was ever there','certain I was never meant to be held']]};
/* the truth for bands one to four, # being the paired release's state. The
   masculine is his printed shape, "not controlled by", "not consumed by",
   "not defined by"; the feminine is permission, then staying, then company,
   then worth beyond the state, which is C3_DIR.up read from the top. */
const C3_TFRAME={
 m:['not ruled by feeling #','not driven by feeling #','not consumed by feeling #','not defined by feeling #'],
 f:['allowed to feel #','able to feel # and stay','accompanied while I feel #','more than feeling #']};
/* the last ten, short. His C3_TRUTHRULE.last first, which the printed
   feminine sides already say, so on those cards they are skipped. */
const C3_SHORT={
 m:['steady','clear','calm','capable',{s:'at ease',w:'ease'},'unhurried',
    {s:'strong without force',w:'strong'},{s:'free to rest',w:'free'},'patient','direct',
    'upright','present',{s:'sure of my footing',w:'footing'},'able','enough','composed'],
 f:['safe','supported','grounded','held','here','whole','enough',{s:'at rest',w:'rest'},
    'welcome',{s:'breathing freely',w:'breathing'},{s:'home in myself',w:'home'},
    'connected',{s:'cared for',w:'cared'},'loved','received','steady']};
/* what the mark on a generated line says on hover and tap */
const C3_GEN_TIP='SeaQ wrote this line from the card\'s own rules. Lines without the mark are printed on the card.';
/* THE GENERATOR'S VERSION, 4 December, the Release flagship (R2.1). The
   words at a key moved twice under keys that did not move (c393e8f1, the
   Surprise card; b4ce1623), so a mark kept as a key alone came back with
   words the person never marked. A heavy mark now keeps its words and this
   number beside them (meterHeavyMark, engine/relstate.js), and
   tests/relflagship.js hashes every sentence relLine can say and fails when
   the hash moves and this does not. Bump it with any change to a C3_ table,
   a printed card or the generator that changes a sentence, and re-pin the
   hash in that test in the same commit. */
const C3_GEN_V=6;

/* THE PERSON NAMES THE PLACE, NEVER THE SOFTWARE, 22 December, owner: "We want the user to identify the location
   first. We don't want the software to tell them. It's self-reporting. And then we just guide them." The places
   are read off their own story and their own answers to "Where do you feel it?" (entry.placed), in their words.
   Matched as a phrase, never a bare word, so "back to work", "the head of the team" and "has my back" name none. */
function storyPlaces(text,placed){
 var t=String(text||'').toLowerCase().replace(/pain in the neck/g,''), found=[], out=[];
 var SIDE='(?:(?:lower|upper|left|right) )?';
 var FELT='(?:lower back|upper back|solar plexus|shoulders?|chest|stomach|belly|abdomen|jaw|neck|throat|gut|spine|hips|pelvis|lungs|ribs|diaphragm|forehead|scalp)';
 var IDIOM='(?:head|back|heart|hands|face|arms|legs|feet|knees|eyes|skin)';
 var NOT='(?! (?:of|says?|tells?|told|feeling|instinct)\\b)';
 [ '\\bmy (?:(?:own|whole|poor|tight|tense) )?('+SIDE+FELT+')\\b'+NOT,
   '\\b(?:in|into|across|down|through|around) (?:the|a) (?:(?:tight|tense) )?('+SIDE+FELT+')\\b'+NOT,
   '\\b(?:tight|tense|clenched|knotted|aching|hunched) ('+SIDE+FELT+')\\b',
   '\\b(?:in|across|through) my (?:whole )?('+SIDE+'(?!hands\\b|eyes\\b|face\\b)'+IDIOM+')\\b(?! of\\b)',
   '\\bmy ('+IDIOM+') (?:(?:is|goes|go|gets|get|feels|feel) )?(?:tight|heavy|numb|tense|hurt|ach|clench|pound|rac|shak|trembl|sink|churn|burn|freez|lock)'
 ].forEach(function(p){var re=new RegExp(p,'g'), m; while((m=re.exec(t)))found.push({at:m.index,w:m[1]});});
 found.sort(function(a,b){return a.at-b.at;});
 (placed||[]).forEach(function(r){if(r&&typeof r.w==='string'&&r.w)found.push({w:r.w.toLowerCase()});});
 found.forEach(function(f){if(out.indexOf(f.w)<0)out.push(f.w);});
 return out;}

function c3Ent(e){return typeof e==='string'?{s:e,w:e}:e;}
function c3Words(t){return String(t||'').toLowerCase().match(/[a-z]+/g)||[];}
/* which pool entry each position of one card side gets, built once a side.
   null at the printed positions, and null where a pool ran dry, which the
   caller answers with the printed line, never with a repeat. */
var C3_PLAN={};
function c3Plan(cd,pole){
 var key=cd.key+':'+pole; if(C3_PLAN[key])return C3_PLAN[key];
 var said={}, out=[], i;
 c3Words(cd.txt).forEach(function(w){said[w]=1;});
 for(i=0;i<C3_SIDE;i++)out.push(null);
 var arc=c3Arc(cd.ax), top=c3Top(cd.v,cd.ax);
 /* ON THE ARC a band's three words, or its fall family's nine, are spread
     over the positions the band generates, mildest first, each word on a run
     of neighbouring positions. Ten positions and three words is a run of four
     then three then three, so "one state word a position, never reused" is
     gone here by design: fifty positions and twenty seven words cannot hold
     it, and his practice says each word once a pass, which a dose walks. r is
     the place in the run, and the truth steps its frame by it, so the truths
     on one word never read the same sentence twice. The printed words are
     not skipped: both sides say the one family, and a side that dropped a
     word its own printed line says would part the two sides.
    One loop serves both since the packed file went over its ceiling: off
     the arc the word index is k and r stays 0, which is the plan this loop
     made before the arc, sentence for sentence (tests/relflagship.js holds
     the hash across the fold). */
 var sh=C3_SHORT[pole].map(c3Ent).filter(function(e){return !said[e.w];});
 C3_BAND.forEach(function(bd,bi){
  var st=arc?arc[bi]:C3_STATE[pole][bi].map(c3Ent).filter(function(e){return !said[e.w];});
  var at=[], last=bi===C3_BAND.length-1, prev=-1, r=0;
  for(i=bd.lo-1;i<bd.hi;i++)if(i<top||i>=top+cd.v)at.push(i);
  at.forEach(function(p,k){
   var wi=arc?Math.floor(k*st.length/at.length):k, e=arc?{s:st[wi],w:st[wi]}:st[wi], t=last?sh[k]:null;
   r=wi===prev?r+1:0; prev=wi;
   out[p]=(e&&(!last||t))?{e:e,t:t,b:bi,arc:!!arc,r:r}:null;});});
 return C3_PLAN[key]=out;}
/* the address picks the parts; its index is identity, its name the fallback */
function c3Seed(n){
 if(typeof n.i==='number'&&isFinite(n.i))return Math.abs(n.i|0);
 var s=String(n.k||''), h=0;
 for(var k=0;k<s.length;k++)h=(h*31+s.charCodeAt(k))>>>0;
 return h;}
/* the side of a printed card, and of an axes card, as the generator reads
   them: what is already said there and how many positions it holds */
function c3CardOf(c,pole){
 return {key:'card:'+c.nm, nm:'release protocol card, '+c.nm, v:c[pole].rel.length,
  ax:c.ax, txt:c[pole].rel.join(' ')+' '+c[pole].tru.join(' ')};}
function c3AxOf(a){
 return {key:'ax:'+(a.ax||a.un), nm:'letting go card, axis '+a.num, v:1, ax:a.ax,
  txt:a.rel+' '+a.inst};}
/* one generated pair at one position, or null. Pure. */
function c3Gen(n,cd,pole,i,places){
 var P=c3Plan(cd,pole)[i]; if(!P||!n)return null;
 var h=c3Seed(n)+i, e=P.e, bi=P.b;
 var bodies=(C3_SEATBODY[n.b]||{})[pole]||C3_POLE[pole==='f'?1:0].body.slice(0,2);
 /* only a place the person named (storyPlaces); the seat's own list is never said */
 var body=places&&places.length?places[h%places.length]:null;
 var tg=[]; (C3_CARDTH[cd.key]||['overwhelm']).forEach(function(t){tg=tg.concat(C3_TRIG[t][pole]);});
 /* a stride of seven, so the lines either side of one never share its trigger */
 var trig=tg[(h*7)%tg.length];
 /* NO MANUFACTURED DEGREE WORD, 14 December, his words: "do not manufacture
    levels with mildly, subtly, lightly... the adjective itself carries the
    charge." The arc already ran this way (BP3, "the ladder word IS the
    modifier"); this makes it the rule for every band and every axis, not
    only Fear and Anger. C3_MOD is no longer read here; kept in the file as
    a table because C3_PART and the header comment above still name it. */
 var mod='';
 /* the truth's frame steps by r, the place in an arc word's run; off the
    arc r is 0 and the frame is the band's, as it always was */
 var tru=P.t?P.t.s+'.'
  :C3_TFRAME[pole][(bi+P.r)%4].replace('#',e.s)+'.'+(body&&C3_EASE[body]?' My '+body+' '+C3_EASE[body]+'.':'');
 /* ONE CLAUSE PER LINE, 21 December, his words: "There should never be a comma and anything after it." The identity tail (C3_IDENT) is no longer read. */
 /* A BODY PLACE ONLY WHEN THE PERSON NAMED IT, 22 December, owner: storyPlaces. */
 return {rel:C3_STEM+mod+e.s+(body?' in my '+body:'')+' '+trig+'.',
  tru:C3_TRUTH+tru, track:null, src:'SeaQ, from the '+cd.nm, split:true,
  ai:true, gen:true, aitip:C3_GEN_TIP};}

/* THE LINE AT AN ADDRESS, for one pole, at one position. A printed card
   first, then the axes card, then the strict syntax at the address itself,
   and the source is always named so a catalogued sentence can be told from
   a constructed one. It was written inside the games, which made the
   release, the one surface that spends allowance, the only surface that
   could not say what it was running. Pure: an address in, sentences out. */
function addrLine(n,pole,i,places){
 if(!n)return null;
 var ax=n.cf, p=(pole==='f')?'f':'m';
 var d=cardDepth(ax,p), j=Math.abs(i|0)%C3_SIDE, g, top;
 if(d){
  /* outside his five, the generator (THE GENERATOR, above); the printed
     card, cycled, only where it comes back with nothing. Counted from top,
     so his first line is at top wherever top is: 45 off the arc, 25 on it
     (THE ARC, above), where the fall is generated above him. top is a whole
     number of printed cards from zero, so the fallback is still j%d. */
  top=c3Top(d,ax);
  if((j<top||j>=top+d)&&(g=c3Gen(n,c3CardOf(CARD_BY[ax],p),p,j,places)))return g;
  var l=cardLine(ax,p,j%d);
  /* split: the printed cards say different things on the two sides, so both
     sides have to be run. */
  if(l)return {rel:l.rel, tru:l.tru, src:'Release protocol card, '+ax,
    track:null, split:true};}
 var a=AXC_BY[ax];
 /* the axes card's one statement is the top position, both sides, which on
    an arc is the peak at 29 with the fall generated above it; every other
    position is generated, so a dose no longer says it alone */
 if(a&&j!==c3Top(1,ax)&&(g=c3Gen(n,c3AxOf(a),p,j,places)))return g;
 /* the axes card is one statement run bilaterally, and its install is written
    out on the card. Synthesising a truth from the coherent pole produced
    "that I am worth", which is not a sentence the owner wrote or would. */
 if(a)return {rel:axLine(ax), tru:a.inst, track:a.track,
   src:'Letting go card, axis '+a.num, split:false, ai:!!a.ai};
 /* no card at this address. the strict syntax, and the coherent pole of the
    axis if the engine knows one, never a guess. */
 var opp=(CHILD.filter(function(x){return x.nm===ax;})[0]||{}).opp;
 var nm=String(n.k).toLowerCase();
 /* "IN" BEFORE THE NAME, 17 October. An address name is a noun, Panic,
    Betrayal, Oversensitivity, and this read it straight after the stem's "that
    I am", so the three Surprise addresses, the only ones no card covers, ran
    "that I am betrayal." a hundred times a block on the carousel and in the
    voice. The axes cards already settle how he puts a noun after that stem:
    "in shock.", "in grief.", "in rejection." So the strict syntax takes his
    "in", and the truth's fallback with it. */
 return {rel:C3_STEM+'in '+nm+'.',
   tru:opp?C3_TRUTH+'moving toward '+String(opp).toLowerCase()+' at this address.'
     :C3_TRUTH+'not in '+nm+'.',
   track:null, src:'Strict syntax at the address', split:false};}
/* ONE THOUGHT LINE OF A RELEASE, read off its meter key. The key is address,
   pass and line; the pass is the side then the phase (Rlimit, Ltruth). The
   right side is the masculine pole and the left the feminine, which is how
   the printed cards label the same split. The line index is the position on
   the card, so a rerun of the same key is the same sentence. */
function relLine(n,chan,line,places){
 var c=String(chan||''), L=addrLine(n,c.charAt(0)==='L'?'f':'m',line,places);
 if(!L)return null;
 var truth=/truth$/.test(c);
 return {text:truth?L.tru:L.rel, truth:truth, src:L.src, ai:!!L.ai,
  aitip:L.aitip||null, gen:!!L.gen};}
/* which band a position on the fifty falls in */
function c3Band(n){for(var i=0;i<C3_BAND.length;i++)
 if(n>=C3_BAND[i].lo&&n<=C3_BAND[i].hi)return C3_BAND[i];
 return C3_BAND[0];}

/* THE QUICK RELEASE LINE FOR EACH PATTERN, rule 323 (the owner's own forms: "I'm addicted to this. I'm releasing
   lust around that. I'm envious around this. I have jealousy around that."). Words only: the map from a pattern's
   name to the sentence a person says about it, {t} standing for "this" or "that", which the page alternates down
   the list. Where a pattern's noun has an everyday adjective or verb form it is used (envious, ashamed, jealous,
   resentful, addicted, controlling); a long canon name is said in plain speech from the canon's own words and
   never cut. A pattern with no entry is said "I'm releasing <the name> around {t}." by the page. God keeps its
   capital. Nothing here is a number or a reading. */
var RELEASE_SAY={
 "Fear":"I\u2019m afraid around {t}.",
 "Shame":"I\u2019m ashamed around {t}.",
 "Guilt":"I feel guilty around {t}.",
 "Control":"I\u2019m controlling around {t}.",
 "Insecurity":"I\u2019m insecure around {t}.",
 "Victimhood":"I\u2019m playing the victim around {t}.",
 "Entitlement (Root)":"I feel entitled around {t}.",
 "Possession":"I\u2019m possessive around {t}.",
 "Lethargy":"I\u2019m lethargic around {t}.",
 "Resistance":"I\u2019m resisting {t}.",
 "Compulsion":"I\u2019m compelled around {t}.",
 "Disconnection":"I\u2019m disconnected around {t}.",
 "Escapism":"I\u2019m escaping around {t}.",
 "Panic":"I\u2019m panicking around {t}.",
 "Addiction":"I\u2019m addicted to {t}.",
 "Envy":"I\u2019m envious around {t}.",
 "Jealousy":"I have jealousy around {t}.",
 "Co-Dependency":"I\u2019m codependent around {t}.",
 "Shame Of Desire":"I\u2019m ashamed of my desire around {t}.",
 "Hypersexuality":"I\u2019m hypersexual around {t}.",
 "Avoidance Of Pleasure":"I\u2019m avoiding pleasure around {t}.",
 "Manipulation Through Emotion":"I\u2019m manipulating through emotion around {t}.",
 "Oversensitivity":"I\u2019m oversensitive around {t}.",
 "Infatuation":"I\u2019m infatuated with {t}.",
 "Obsession":"I\u2019m obsessed with {t}.",
 "Guilt Of Pleasure":"I feel guilty for my pleasure around {t}.",
 "Need For Approval":"I need approval around {t}.",
 "Pride":"I\u2019m prideful around {t}.",
 "Arrogance":"I\u2019m arrogant around {t}.",
 "Competition":"I\u2019m competing around {t}.",
 "Anger":"I\u2019m angry about {t}.",
 "Judgment":"I\u2019m judging {t}.",
 "Entitlement":"I feel entitled around {t}.",
 "Rebellion":"I\u2019m rebelling against {t}.",
 "Perfectionism":"I\u2019m a perfectionist around {t}.",
 "Force":"I\u2019m forcing {t}.",
 "Rigidity":"I\u2019m rigid around {t}.",
 "Resentment (Solar)":"I\u2019m resentful about {t}.",
 "Unworthiness":"I feel unworthy around {t}.",
 "Anxiety":"I\u2019m anxious around {t}.",
 "Self-Judgment (Solar)":"I\u2019m judging myself around {t}.",
 "Need To Win":"I need to win around {t}.",
 "Superiority":"I feel superior around {t}.",
 "Hatred":"I hate {t}.",
 "Resentment (Heart)":"I\u2019m resentful about {t}.",
 "Self-Judgment (Heart)":"I\u2019m judging myself around {t}.",
 "Betrayal":"I feel betrayed around {t}.",
 "Separation":"I feel separate around {t}.",
 "Martyrdom":"I\u2019m playing the martyr around {t}.",
 "Longing":"I\u2019m longing for {t}.",
 "Closed Heart":"I\u2019m closed around {t}.",
 "Manipulative Kindness":"I\u2019m being kind to manipulate around {t}.",
 "Blame":"I\u2019m blaming {t}.",
 "False Love":"I\u2019m giving false love around {t}.",
 "Rejection":"I feel rejected around {t}.",
 "Avoidance Of Grief":"I\u2019m avoiding grief around {t}.",
 "Need To Be Needed":"I need to be needed around {t}.",
 "Deceit":"I\u2019m deceiving around {t}.",
 "Self-Silencing":"I\u2019m silencing myself around {t}.",
 "People Pleasing":"I\u2019m pleasing people around {t}.",
 "Lying":"I\u2019m lying around {t}.",
 "Interrupting":"I\u2019m interrupting around {t}.",
 "Comparison":"I\u2019m comparing myself around {t}.",
 "Excuse":"I\u2019m making excuses around {t}.",
 "Always On":"I\u2019m always on around {t}.",
 "Speaking To Be Right":"I\u2019m speaking to be right around {t}.",
 "Manic Expression":"I\u2019m expressing manically around {t}.",
 "Talking To Avoid Feeling":"I\u2019m talking to avoid feeling around {t}.",
 "Spiritual Language To Manipulate":"I\u2019m using spiritual language to manipulate around {t}.",
 "Delusion":"I\u2019m deluded around {t}.",
 "Cynicism":"I\u2019m cynical around {t}.",
 "Distrust":"I\u2019m distrustful around {t}.",
 "Hypervigilance":"I\u2019m hypervigilant around {t}.",
 "Stuck In My Head":"I\u2019m stuck in my head around {t}.",
 "Projection":"I\u2019m projecting around {t}.",
 "Paranoia":"I\u2019m paranoid around {t}.",
 "Doubt":"I\u2019m doubting {t}.",
 "Idealism":"I\u2019m idealizing {t}.",
 "Lack Of Discernment":"I\u2019m lacking discernment around {t}.",
 "On My Own":"I\u2019m on my own around {t}.",
 "Hubris":"I\u2019m hubristic around {t}.",
 "Spiritual Pride":"I\u2019m spiritually proud around {t}.",
 "Nihilism":"I\u2019m nihilistic around {t}.",
 "Spiritual Escapism":"I\u2019m escaping into spirit around {t}.",
 "Fishing For Praise":"I\u2019m fishing for praise around {t}.",
 "Seeking Validation":"I\u2019m seeking validation around {t}.",
 "Savior Complex":"I\u2019m playing the savior around {t}.",
 "Condemnation":"I\u2019m condemning {t}.",
 "Need To Be Special":"I need to be special around {t}.",
 "Unworthy Of God":"I feel unworthy of God around {t}.",
 "Denial Of Truth":"I\u2019m denying the truth around {t}.",
 "Rejection Of Spirit":"I\u2019m rejecting spirit around {t}.",
 "Fear Of God":"I fear God around {t}.",
 "Anger At God":"I\u2019m angry at God around {t}.",
 "Denial Of Light":"I\u2019m denying the light around {t}.",
 "Rejection Of Unity":"I\u2019m rejecting unity around {t}.",
 "Self-Exclusion":"I\u2019m excluding myself around {t}.",
 "Restless":"I\u2019m restless around {t}."
};
