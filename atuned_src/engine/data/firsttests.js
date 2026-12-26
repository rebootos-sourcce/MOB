/* ============================================================
   THE SIGNAL TEST AND THE OBSERVER TEST, AS DATA. 24 December.

   The owner: "I think I want to bring in the signal test and the observer
   test again as parts of the avatar. Onboarding". engine/firsttests.js runs
   these rows and ui/firsttests.js draws them. Nothing here decides anything.

   WHY THE LAST ONE WAS TAKEN OUT, so this one does not become it again: "This
   is not the signal test. The signal test is very personal" (TASKS.md, SIG).
   That build used charged words the app chose, showed each once, had no
   timing, asked for a place off a list and marked the pick against a table.
   So there is no word here but yes and no, every beat is paced, no place is
   asked for, and no answer is compared with anything or kept.

   A LINE IS HIS OR THE TEAM'S, and the row says which. from:'team' is the
   team's pick of 25 December, his to correct; any other from names where
   his words are recorded (JY and KD and AN7 and OBS1 are headings in TASKS.md,
   and "script" is the 27 October flow there that opens "the flow for the
   signal test is simply this"). placeholder:true, on no row today, is a line
   not fit to show: it shows only while QUEST_PLACEHOLDER_ON is on, and with
   it off a step whose only line is one drops out (ftSteps).

   THE PACE. A beat is three seconds and never faster: a word repeated two or
   three times a second goes dead at about ten (RESEARCH-signal.md, SIG16),
   which is the end of the exercise and not the exercise. Each breath out is
   longer than the one before it, because his script says so, and is worked
   out from FT_BREATH rather than typed ten times.
   ============================================================ */
var FT_BEAT_MS=3000, FT_COUNT=10;
/* a breath: in, then out for first, and each out after it longer by more */
var FT_BREATH={in_:3000, out:3200, more:400};
var FT_LINES={
 signal:   {t:'The signal test', from:'JY'},
 signalwhat:{t:'Think yes, then no, and feel each one.', from:'team'},
 observerwhat:{t:'Find what in you is doing the noticing.', from:'team'},
 breaths:  {t:'Take ten deep breaths', from:'script'},
 longer:   {t:'Each exhale longer than the last', from:'JY'},
 grounded: {t:'Remind yourself that you\u2019re grounded', from:'JY'},
 throat:   {t:'Move your awareness to your throat', from:'KD'},
 yes:      {t:'Think yes', from:'script'},
 no:       {t:'Think no', from:'script'},
 quality:  {t:'Feel its quality', from:'script'},
 nature:   {t:'Note its nature', from:'script'},
 differ:   {t:'Did the two feel different?', from:'team'},
 mindbody: {t:'That\u2019s the mind-body connection', from:'JY'},
 observer: {t:'The observer test', from:'OBS'},
 feeling:  {t:'Feeling', from:'OBS1'},
 smelling: {t:'Smelling', from:'OBS1'},
 tasting:  {t:'Tasting', from:'OBS1'},
 hearing:  {t:'Hearing', from:'OBS1'},
 /* he named hearing twice and sight not at all. Sight is the team's pick for
    the second one */
 seeing:   {t:'Seeing', from:'team'},
 thought:  {t:'Thought', from:'OBS1'},
 notice:   {t:'Notice what is there', from:'team'},
 think:    {t:'Notice the one passing now', from:'team'},
 who:      {t:'Who noticed that thought?', from:'team'},
 stay:     {t:'Stay with that', from:'team'},
 witness:  {t:'Drop back into witness', from:'AN7'}};
/* A STEP. h is its header and cue the short line under it, both names in
   FT_LINES. kind: open waits for Begin, breath and beat are counted, hold is
   one timed stretch, ask waits for an answer, end is after the date is kept.
   ms is one beat's length. mark is the symbol ui/firsttests.js draws. */
var FT_TESTS={
 signal:{k:'signal', nm:'Signal test', metric:'signal_test', gloss:'signal test', steps:[
  {k:'open',    kind:'open',   h:'signal',   cue:'signalwhat', mark:'signal'},
  {k:'breaths', kind:'breath', h:'breaths',  cue:'longer', n:FT_COUNT, mark:'breath'},
  {k:'ground',  kind:'hold',   h:'grounded', ms:6000,  mark:'ground'},
  {k:'throat',  kind:'hold',   h:'throat',   ms:8000,  mark:'throat'},
  {k:'yes',     kind:'beat',   h:'yes',      n:FT_COUNT, ms:FT_BEAT_MS, mark:'yes'},
  {k:'yesfeel', kind:'hold',   h:'quality',  cue:'nature', ms:8000, mark:'signal'},
  {k:'no',      kind:'beat',   h:'no',       n:FT_COUNT, ms:FT_BEAT_MS, mark:'no'},
  {k:'nofeel',  kind:'hold',   h:'quality',  cue:'nature', ms:8000, mark:'signal'},
  {k:'ask',     kind:'ask',    h:'differ',   mark:'signal'},
  {k:'end',     kind:'end',    h:'mindbody', mark:'signal'}]},
 observer:{k:'observer', nm:'Observer test', metric:'observer_test', gloss:'observer test', steps:[
  {k:'open',    kind:'open', h:'observer', cue:'observerwhat', mark:'observer'},
  {k:'touch',   kind:'hold', h:'feeling',  cue:'notice', ms:10000, mark:'touch'},
  {k:'smell',   kind:'hold', h:'smelling', cue:'notice', ms:10000, mark:'smell'},
  {k:'taste',   kind:'hold', h:'tasting',  cue:'notice', ms:10000, mark:'taste'},
  {k:'sound',   kind:'hold', h:'hearing',  cue:'notice', ms:10000, mark:'sound'},
  {k:'sight',   kind:'hold', h:'seeing',   cue:'notice', ms:10000, mark:'sight'},
  {k:'thought', kind:'hold', h:'thought',  cue:'think',  ms:14000, mark:'thought'},
  {k:'who',     kind:'hold', h:'who',      cue:'stay',   ms:16000, mark:'observer'},
  {k:'end',     kind:'end',  h:'witness',  mark:'observer'}]}};
/* the order a person meets them in, which is the order the ring counts them */
var FT_ORDER=['signal','observer'];
/* three answers and all of them are fine. None is kept: the test shows a
   difference, and "not sure" is a full answer with no second try pushed. */
var FT_ANSWERS=[['yes','Yes'],['no','No'],['unsure','Not sure']];
