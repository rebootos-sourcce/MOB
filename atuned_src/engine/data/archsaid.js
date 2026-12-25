/* ============================================================
   WHAT A PERSON SCORED IN THE QUIZ, THE TWELVE SENTENCES, 25 December.

   The quiz asks one sentence an archetype and sends on only the score, so the
   app could say Warrior and never what the person had agreed with. These are
   the quiz's own (QARCH, funnel/quiz.html), word for word, and
   tests/avthen.js fails when the two differ. Keyed by the archetype's name.
   ============================================================ */
var ARCH_SAID={
 Warrior:"When something threatens what I'm protecting, I move on it first and sort out the cost afterward.",
 Sage:"Before I act, I stop long enough to work out what's actually true.",
 Rebel:"When a rule was never mine to begin with, I push back on it openly.",
 Caregiver:"I'll put my own plans down to help someone else carry theirs.",
 Creator:"When something's missing, I build it out of whatever's actually on hand.",
 Magician:"I'd rather change the conditions around a problem than fight the problem directly.",
 Ruler:"When there's no order yet, I'm the one who sets it so people can move together.",
 Explorer:"I keep going past the point where the path everyone else used ran out.",
 Lover:"I move toward the person and say what I actually feel, instead of circling it.",
 Jester:"In a heavy room, I'm usually the one who lets the pressure out.",
 Everyman:"I stay with the group and work to keep it in one piece, even when it's easier to peel off.",
 Innocent:"I take what someone tells me at face value, exactly as they said it."};
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{ARCH_SAID:ARCH_SAID});
