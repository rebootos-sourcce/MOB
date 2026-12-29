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
   team's pick, his to correct; any other from names where his words are
   recorded (SIG28 and SIG29 are headings in TASKS.md, typed and heard marked there).
   placeholder:true, on no row today, is a line not fit to show: it shows only
   while QUEST_PLACEHOLDER_ON is on, and with it off a step whose only line is
   one drops out (ftSteps).

   HIS WORDS, 28 December, replaced the earlier lines of both tests. Where he
   typed a sentence it is verbatim. Where it was only heard on the call it is
   trimmed to fit, and the typed words win where the two differ.

   TWO WAYS THROUGH. The card on the screen shows h and cue. SeaQ, asked from
   the Story page, speaks say instead (ui/firsttests.js), which carries more of
   his words than a card holds, "close your eyes" among them: a card cannot
   tell closed eyes when to open, a voice can.

   THE PACE. A beat is three seconds and never faster: a word repeated two or
   three times a second goes dead at about ten (RESEARCH-signal.md, SIG16),
   which is the end of the exercise and not the exercise. Each breath out is
   longer than the one before it, and is worked out from FT_BREATH rather than
   typed eight times.
   ============================================================ */
var FT_BEAT_MS=3000, FT_COUNT=10, FT_BREATHS=8;
/* a breath: in, then out for first, and each out after it longer by more */
var FT_BREATH={in_:3000, out:3200, more:400};
var FT_LINES={
 /* the signal test */
 signal:   {t:'Welcome to the Signal test', from:'SIG28'},
 signalwhat:{t:'A neurosomatic test to see how sensitive you are to feeling the charge of emotion run through your body.', from:'SIG28'},
 sit:      {t:'Find a comfortable place to sit', from:'SIG28'},
 tense:    {t:'If you\u2019re tense or running high, we bring that down', from:'SIG28'},
 breaths:  {t:'Relax. 8 deep breaths', from:'SIG28'},
 tire:     {t:'Exhale very slowly, like air out of a tire', from:'SIG28'},
 chest:    {t:'Move your awareness into the top of your chest', from:'SIG28'},
 yes:      {t:'Think yes', from:'SIG28'},
 no:       {t:'Think no', from:'SIG28'},
 ten:      {t:'10 times, slowly', from:'SIG28'},
 lands:    {t:'Track where it lands', from:'SIG28'},
 charge:   {t:'How it moves. Charge, color, temperature', from:'SIG28'},
 differ:   {t:'Feel the difference', from:'SIG28'},
 what:     {t:'What did you feel, and where did you feel it?', from:'SIG28'},
 felt:     {t:'That is the charge of emotions', from:'SIG28'},
 bridge:   {t:'Keep your attention in your torso while you let things go. You will feel what your body is doing as it works to release the charge, and that can help it go faster than saying the words alone. Want to try one?', from:'SIG29'},
 repeat:   {t:'Then we will repeat this', from:'SIG28'},
 until:    {t:'Until you can', from:'SIG28'},
 /* the observer test */
 observer: {t:'Welcome to the observer mode', from:'SIG28'},
 observerwhat:{t:'A walk through of our senses, slowly backing through each one as a level of awareness.', from:'SIG28'},
 quiet:    {t:'Find a quiet space', from:'SIG28'},
 settle:   {t:'Take a few deep breaths and settle into the body', from:'SIG28'},
 eight:    {t:'Take 8 deep breaths', from:'SIG28'},
 settlein: {t:'Settle in', from:'SIG28'},
 outside:  {t:'Move your awareness outside the room', from:'SIG28'},
 feet:     {t:'20 feet outside it. 100 feet outside it', from:'SIG28'},
 paying:   {t:'Something is paying attention', from:'SIG28'},
 listening:{t:'to your listening. That is simple', from:'SIG28'},
 smelling: {t:'Smell the room around you', from:'SIG28'},
 clothing: {t:'Your clothing? The fragrance in the air?', from:'SIG28'},
 inhale:   {t:'Inhale slowly through your nose', from:'SIG28'},
 scents:   {t:'Can you pick up scents one by one?', from:'SIG28'},
 combine:  {t:'Combine it with hearing', from:'SIG28'},
 both:     {t:'Now it attends to both', from:'SIG28'},
 great:    {t:'Think: \u201cI\u2019m having a great day\u201d', from:'SIG28'},
 five:     {t:'5 times, slowly. Feel what happens in your body', from:'SIG28'},
 change:   {t:'What is paying attention to the change?', from:'SIG28'},
 above:    {t:'Your awareness sits on top of thought itself', from:'SIG28'},
 camera:   {t:'Now turn the camera on the observer', from:'SIG28'},
 cant:     {t:'You can\u2019t perceive the perceiver', from:'SIG28'},
 layer:    {t:'One layer your awareness cannot touch', from:'SIG28'},
 pure:     {t:'Pure perception', from:'SIG28'},
 lens:     {t:'Through a spiritual lens', from:'SIG28'},
 allyou:   {t:'Your awareness is all that you are', from:'SIG28'},
 human:    {t:'The observer', from:'SIG28'},
 having:   {t:'having a human experience', from:'SIG28'}};
/* A STEP. h is its header and cue the short line under it, both names in
   FT_LINES. kind: open waits for Begin, breath and beat are counted, hold is
   one timed stretch, ask waits for an answer, end is after the date is kept.
   ms is one beat's length. mark is the symbol ui/firsttests.js draws. say is
   what SeaQ speaks for the step, one request a sentence. A test's again is off
   the path: it is where "I felt nothing" goes, and it keeps no date. */
var FT_TESTS={
 signal:{k:'signal', nm:'Signal test', metric:'signal_test', gloss:'signal test', steps:[
  {k:'open',    kind:'open',   h:'signal',  cue:'signalwhat', mark:'signal', say:[
    'Welcome to the Signal test.',
    'This is the first layer that allows you to understand and have a connection to the mind body, and understand what neuroharmonics, neurosomatics and neurolinguistics have to do with one another.',
    'It\u2019s a very simple test. You feel it, you acknowledge it, you release it.',
    'This is a neurosomatic test to see how sensitive you are to feeling the charge of emotion run through your body.',
    'It\u2019s one of many tools that we use to help orient our awareness to the nature of stress within our nervous system.',
    'When you\u2019re ready, say: we will begin.', 'I\u2019ll wait.']},
  {k:'sit',     kind:'hold',   h:'sit',     cue:'tense', ms:8000, mark:'ground', say:[
    'Find a comfortable place to sit.', 'If you\u2019re tense or running high, we bring that down.']},
  {k:'breaths', kind:'breath', h:'breaths', cue:'tire', n:FT_BREATHS, mark:'breath', say:[
    'Relax. 8 deep breaths.', 'Exhale very slowly. Feel your body decompressing like air out of a tire.']},
  {k:'chest',   kind:'hold',   h:'chest',   ms:8000,  mark:'ground', say:['Move your awareness into the top of your chest.']},
  {k:'yes',     kind:'beat',   h:'yes',     cue:'ten', n:FT_COUNT, ms:FT_BEAT_MS, mark:'yes', say:['Close your eyes.', 'Think yes, ten times, slowly.']},
  {k:'yesfeel', kind:'hold',   h:'lands',   cue:'charge', ms:8000, mark:'signal', say:[
    'Track where it lands, what it does, where it moves, how it feels.', 'Charge, color, temperature.']},
  {k:'no',      kind:'beat',   h:'no',      cue:'ten', n:FT_COUNT, ms:FT_BEAT_MS, mark:'no', say:['Now think no, ten times, slowly.']},
  {k:'nofeel',  kind:'hold',   h:'differ',  ms:8000, mark:'signal', say:['Feel the difference.']},
  {k:'ask',     kind:'ask',    h:'what',    mark:'signal', say:[
    'If you felt nothing, you can say so.', 'What did you feel, and where did you feel it?']},
  {k:'end',     kind:'end',    h:'felt',    cue:'bridge', mark:'signal', say:[
    'That is the charge of emotions stored in the body that you\u2019re feeling.',
    'It\u2019s learning how to use the neurosomatics to feel the nervous system.',
    'And to feel the mind body connection. And to feel what words are doing under the hood.',
    'Keep your attention in your torso while you let things go.',
    'You will feel what your body is doing as it works to release the charge, and that can help it go faster than saying the words alone.',
    'Want to try one?']}],
  again:{k:'again', kind:'again', h:'repeat', cue:'until', mark:'signal', say:[
    'If you cannot, then we will repeat this, until you can.', 'Shall we repeat it?']}},
 observer:{k:'observer', nm:'Observer test', metric:'observer_test', gloss:'observer test', steps:[
  {k:'open',    kind:'open', h:'observer', cue:'observerwhat', mark:'observer', say:[
    'Okay, welcome to the observer mode.',
    'Observer mode is a walk through of our senses, slowly backing through each one as a level of awareness. Until we have reached our core.',
    'When you\u2019re ready, say: we will begin.', 'I\u2019ll wait.']},
  {k:'quiet',   kind:'hold', h:'quiet',   cue:'settle', ms:8000, mark:'ground', say:[
    'Find a quiet space where we can lower our energy, take a few deep breaths and settle into the body.']},
  {k:'breaths', kind:'breath', h:'eight', cue:'settlein', n:FT_BREATHS, mark:'breath', say:[
    'First, close your eyes.', 'Take 8 deep breaths. Settle in.']},
  {k:'sound',   kind:'hold', h:'outside', cue:'feet', ms:20000, mark:'sound', say:[
    'Move your awareness outside the room.', 'Hear sounds in the room, 20 feet outside it, 100 feet outside it.',
    'Can you hear rain or a passing car?']},
  {k:'listen',  kind:'hold', h:'paying',  cue:'listening', ms:10000, mark:'observer', say:[
    'Sound as a field of awareness brings sensory input in through the ear. Your awareness is waiting for these signals.',
    'We usually do not notice because they run all the time.',
    'That you can move your awareness a block or a mile away and interpret what is happening means something is paying attention to your listening.',
    'That is simple.']},
  {k:'smell',   kind:'hold', h:'smelling', cue:'clothing', ms:12000, mark:'smell', say:[
    'Next, smell. Smell the room around you.', 'Your clothing? The fragrance in the air?']},
  {k:'scent',   kind:'hold', h:'inhale',  cue:'scents', ms:12000, mark:'smell', say:[
    'Inhale slowly through your nose. Can you pick up scents one by one?',
    'What is paying attention to that? What is waiting to detect each particle and its smell?',
    'This is your field of awareness detecting smell.']},
  {k:'both',    kind:'hold', h:'combine', cue:'both', ms:12000, mark:'sound', say:[
    'Combine it with hearing. Now it attends to both.']},
  {k:'think',   kind:'beat', h:'great',   cue:'five', n:5, ms:4000, mark:'thought', say:[
    'Next, think these words, slowly: I\u2019m having a great day.', 'Think it 5 times and feel what happens in your body.']},
  {k:'change',  kind:'hold', h:'change',  cue:'above', ms:14000, mark:'thought', say:[
    'What is paying attention to the change? What notes that you may start feeling lighter or buoyant?',
    'That is your field of awareness sensing the frequency of thought.',
    'You can change its color. It shows your awareness sits on top of thought itself.']},
  {k:'camera',  kind:'hold', h:'camera',  cue:'cant', ms:14000, mark:'observer', say:[
    'Now turn the camera on the observer.', 'You can\u2019t. You can\u2019t perceive the perceiver.']},
  {k:'pure',    kind:'hold', h:'layer',   cue:'pure', ms:14000, mark:'observer', say:[
    'There is one layer your awareness cannot touch: pure perception.']},
  {k:'lens',    kind:'hold', h:'lens',    cue:'allyou', ms:16000, mark:'observer', say:[
    'Through a spiritual lens, your awareness is all that you are. It comes before sensory input, emotion, feeling.',
    'The purpose is to remind the awareness that this is what we are.']},
  {k:'end',     kind:'end',  h:'human',   cue:'having', mark:'observer', say:[
    'By removing the patterns that no longer serve us, we return to pure awareness.',
    'The observer, having a human experience.']}]}};
/* the order a person meets them in, which is the order the ring counts them */
var FT_ORDER=['signal','observer'];
/* what answers the question on the card. What they felt is never typed or
   kept; nothing offers the test again and keeps no date */
var FT_ANSWERS=[['answer','I felt something'],['nothing','I felt nothing']];
