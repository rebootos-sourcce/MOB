/* THE SABOTEUR SIGNS, 25 December. One per saboteur, in the Engine, so every page draws the same one. His words on the
   filled set they replace: "They're not symbolically meaningful ... a triangle is a symbol of fire ... it's got to be
   something like really clean and simple, but not corporate computer graphic looking."
   THE LANGUAGE, taken from the app's own marks (SEATGLYPH, SI, GATEGLYPH): one line, no fill, a 24 box, plain geometry
   that means something. The dot is the person. A triangle up is fire, a triangle down is earth, a ring is the whole
   self, a square is control, a level line is the ground or a boundary, a bowl is the vessel, a crescent is the moon.
   What the saboteur does is what happens between them. The words over each row are its reading and are not shown. */
const SAB_SIGN={
/* Aggressor: fire driven through a line */
'aggressor':'M12 2.5L19.5 20L4.5 20zM1.8 10.5h4.6M17.6 10.5h4.6',
/* Avoider: a path that turns back before it touches */
'avoider':'M20.5 3.5v17M3 7.5h8a4.5 4.5 0 0 1 0 9H3',
/* Catastrophizer: one spark, seen as a bigger and bigger fire */
'catastrophizer':'M12 2.5L21.5 20L2.5 20zM12 10L17 20L7 20zM11.25 17a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Control Freak: you, boxed in, and boxed in again */
'control freak':'M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M5.3 5.3L18.7 5.3L18.7 18.7L5.3 18.7zM11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Cynic: the sun, already under the horizon */
'cynic':'M2.5 9h19M5.5 9a6.5 6.5 0 0 0 13 0M12 18.5V21.5M5.6 16.4l-1.9 2M18.4 16.4l1.9 2',
/* Deflector: it strikes the shield and goes elsewhere */
'deflector':'M7 2.5a15 15 0 0 1 0 19M21 4.5L12 12l9 7.5M3.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Dramatizer: a ripple told as a storm */
'dramatizer':'M1.8 12c.8-1.6 1.6-1.6 2.4 0s1.7 3 2.7 0 2-5.5 3.4 0 2.6 9 4.3 0 2.5-13.5 4 0c.5 4.5 1.3 7.5 3 8',
/* Dreamer: carried by the moon, never reaching the ground */
'dreamer':'M4 5.5a8 8 0 0 0 16 0a9.7 9.7 0 0 1-16 0zM4 21h16M11.25 5.5a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Enabler: holding up what needs to fall */
'enabler':'M4.5 3.5L19.5 3.5L12 15zM4.5 14.5a7.8 7.8 0 0 0 15 0',
/* Entitled: everything is pointed at you */
'entitled':'M8 2L12 6.5L16 2M8 22L12 17.5L16 22M2 8L6.5 12L2 16M22 8L17.5 12L22 16M11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Escapist: the ring is open and you are already gone */
'escapist':'M18.73 10.93A8 8 0 1 1 13.07 5.27M19.25 4a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Fixated: the world narrowed to one point */
'fixated':'M12 2L22 12L12 22L2 12zM12 7L17 12L12 17L7 12zM11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* God Wrestler: fire pushing against the sky */
'god wrestler':'M1.86 10.78A10.5 10.5 0 0 1 22.14 10.78M12 7L18 21L6 21z',
/* Heartbroken: a heart, split down the middle */
'heartbroken':'M12 20.5S4 15.5 4 9.8A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 8 2.3c0 5.7-8 10.7-8 10.7zM12 7.5l-2.2 3.5 4 2.5L12 20.5',
/* Hijacked: fire took your seat; you are outside */
'hijacked':'M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M12 6.5L16.5 15L7.5 15zM19.75 20.5a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Hyper-Achiever: peak over peak, and no summit */
'hyper achiever':'M4 9.5L12 2.5L20 9.5M5.5 15L12 9.3L18.5 15M11.25 19a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Hyper-Rational: the mind, cut off from the vessel */
'hyper rational':'M7.5 2L16.5 2L16.5 11L7.5 11zM2.5 14.5h19M6.5 18a5.5 4 0 0 0 11 0',
/* Hyper-Vigilant: on guard in every direction at once */
'hyper vigilant':'M8 6.5L12 2L16 6.5M8 17.5L12 22L16 17.5M6.5 8L2 12L6.5 16M17.5 8L22 12L17.5 16M11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Imposter: a small self in a very large one */
'imposter':'M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M8.5 18a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0',
/* Indispensable: the keystone: take it out and it all falls */
'indispensable':'M3.5 21.5V13a8.5 8.5 0 0 1 5.3-7.9M20.5 21.5V13a8.5 8.5 0 0 0-5.3-7.9M8.7 2.2L15.3 2.2L13.7 8.8L10.3 8.8z',
/* Innocent: a seed that has not opened */
'innocent':'M12 2.5c5.5 5 5.5 11 0 16-5.5-5-5.5-11 0-16zM5 21.5h14M12 18.5v3',
/* Judge: the sword, hung over you */
'judge':'M12 1.8v14.7M7.5 6h9M12 16.5l-1.6-2.5M12 16.5l1.6-2.5M11.25 20.7a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Loner: safe under the dome, and alone in it */
'loner':'M3.5 19.5a8.5 10.5 0 0 1 17 0zM1.5 19.5h21M11.25 16a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Lost Soul: no ring to come home to */
'lost soul':'M16.75 3.77A9.5 9.5 0 0 1 20.93 15.25M15.25 20.93A9.5 9.5 0 0 1 5.89 19.28M2.5 12A9.5 9.5 0 0 1 7.25 3.77M14.25 9.5a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Manipulator: one hand above, every thread below */
'manipulator':'M10 4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M10.9 5.7L5 16.5M12 6v10.5M13.1 5.7L19 16.5M4.25 19a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0M11.25 19a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0M18.25 19a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Martyr: the cross, picked up and carried */
'martyr':'M3.5 4h17M12 4v17.5M3.5 4a8.5 8.5 0 0 0 17 0',
/* Micromanager: a hand on every corner */
'micromanager':'M3.5 3.5L20.5 3.5L20.5 20.5L3.5 20.5zM3.5 3.5L10.3 10.3M20.5 3.5L13.7 10.3M3.5 20.5L10.3 13.7M20.5 20.5L13.7 13.7M9.6 12a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0',
/* Negotiator: two sides of you, always in talks */
'negotiator':'M2.5 12a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0 -19 0M12 2.5a4.75 4.75 0 0 1 0 9.5a4.75 4.75 0 0 0 0 9.5',
/* Never Enough: a cup with no floor */
'never enough':'M4 4h16M4.8 4l4 13M19.2 4l-4 13M11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0M11.25 20.5a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Nihilist: a fire with the ground taken away */
'nihilist':'M4.5 15.5L12 3L19.5 15.5M2.5 20.5h5M16.5 20.5h5',
/* One-Upper: your peak, and one that has to be higher */
'one upper':'M7.5 11L13 20.5L2 20.5zM14.5 2.5L22 20.5L7 20.5z',
/* Overthinker: round and round, and never out */
'overthinker':'M12 12c-2-3.3-4-5-6-5a5 5 0 0 0 0 10c2 0 4-1.7 6-5s4-5 6-5a5 5 0 0 1 0 10c-2 0-4-1.7-6-5zM5.75 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* People-Pleaser: taking the shape other people leave */
'people pleaser':'M4 3a13 13 0 0 1 0 18M20 3a13 13 0 0 0 0 18M11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Perfectionist: a full circle, and all you see is the gap */
'perfectionist':'M15.37 4.66A9 9 0 1 1 8.63 4.66M11.25 4a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Pessimist: every road already goes down */
'pessimist':'M4 14.5L12 21.5L20 14.5M5.5 9L12 14.7L18.5 9M11.25 5a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Pleaser: the cup, held out to someone else */
'pleaser':'M4.5 8.5a7.5 7.5 0 0 0 15 0zM12 16v5M8 21.5h8M11.25 4.5a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Procrastinator: standing at the first step */
'procrastinator':'M2 20h9.5V7H22M5.75 16.3a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Raw Nerve: the skin is open and it all gets in */
'raw nerve':'M14.39 5.42A7 7 0 0 1 18.89 13.22M16.5 17.36A7 7 0 0 1 7.5 17.36M5.11 13.22A7 7 0 0 1 9.61 5.42M12 1.8v7M20.8 17l-6-3.4M3.2 17l6-3.4M11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Rescuer: the shepherd's crook, reaching for the one */
'rescuer':'M7 21.8V8.5a5.25 5.25 0 0 1 10.5 0V11M16.75 16a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Restless: it lands, and it is already leaving */
'restless':'M1.8 18c1.2-9 4.8-9 6 0 1.2-9 4.8-9 6 0 1.2-9 4.6-9.5 6.2-5M20.25 8a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Rival: two blades, one prize */
'rival':'M4 21L18 3.5M20 21L6 3.5M4.5 15l4.5 4M19.5 15L15 19M11.25 4a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Seducer: the moon, with fire in its arms */
'seducer':'M14 2.5a9.6 9.6 0 1 0 0 19a11.5 11.5 0 0 1 0-19zM18 8L21.5 15.5L14.5 15.5z',
/* Skeptic: nothing crosses the line until it is proven */
'skeptic':'M2 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M17.5 3v18M20.45 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Spin Doctor: a straight line, given a twist */
'spin doctor':'M1.8 18.5H9c5.5 0 8-4 8-8a5 5 0 0 0-10 0c0 4 2.5 8 8 8h7.2',
/* Stickler: one straight track, and no leaving it */
'stickler':'M2 7.5h20M2 16.5h20M11.25 12a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Untethered: the line is cut */
'untethered':'M6.5 7.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0M12 13c-1.8 1.3 1.8 2.2 0 3.7M5 21.5h14',
/* Uprooted: roots that no longer reach the ground */
'uprooted':'M12 1.8c4 3.5 4 8 0 11-4-3-4-7.5 0-11zM12 12.8v4.7M12 12.8c-.3 2.4-2 3.5-4.5 4M12 12.8c.3 2.4 2 3.5 4.5 4M2.5 21.8h19',
/* Victim: the whole earth, resting on you */
'victim':'M3 2.5L21 2.5L12 17zM6.7 8.5h10.6M11.25 20.7a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
/* Worrywart: one thought, winding outward */
'worrywart':'M12.6 12L12.67 12.11L12.71 12.23L12.74 12.37L12.73 12.53L12.69 12.69L12.62 12.85L12.51 13L12.37 13.14L12.2 13.26L12 13.35L11.78 13.41L11.54 13.43L11.28 13.4L11.03 13.33L10.78 13.22L10.54 13.06L10.33 12.85L10.15 12.6L10 12.32L9.9 12L9.85 11.66L9.86 11.3L9.93 10.94L10.06 10.59L10.25 10.25L10.5 9.94L10.81 9.66L11.17 9.43L11.57 9.26L12 9.15L12.46 9.11L12.93 9.15L13.4 9.26L13.85 9.45L14.28 9.72L14.67 10.06L15.01 10.47L15.28 10.93L15.48 11.45L15.6 12L15.63 12.57L15.57 13.16L15.41 13.74L15.16 14.29L14.81 14.81L14.38 15.28L13.87 15.68L13.3 15.99L12.67 16.22L12 16.35L11.31 16.37L10.61 16.28L9.92 16.08L9.27 15.76L8.66 15.34L8.12 14.82L7.66 14.21L7.29 13.53L7.04 12.79L6.9 12L6.89 11.19L7.01 10.38L7.26 9.58L7.63 8.83L8.13 8.13L8.74 7.51L9.45 6.99L10.24 6.58L11.1 6.3L12 6.15L12.93 6.15L13.85 6.29L14.76 6.59L15.61 7.02L16.4 7.6L17.1 8.3L17.68 9.11L18.13 10.01L18.44 10.98L18.6 12L18.59 13.04L18.42 14.09L18.08 15.1L17.58 16.06L16.93 16.93L16.14 17.7L15.23 18.35L14.22 18.85L13.14 19.19L12 19.35L10.84 19.33L9.68 19.13L8.56 18.75L7.5 18.19L6.54 17.46L5.69 16.58L4.98 15.58L4.44 14.46L4.07 13.26L3.9 12L3.93 10.72L4.15 9.45L4.58 8.22L5.2 7.06L6.01 6.01L6.97 5.08L8.08 4.32L9.31 3.73L10.63 3.33L12 3.15L13.4 3.18L14.78 3.44L16.12 3.91L17.38 4.6L18.52 5.48L19.52 6.53L20.35 7.74L20.99 9.08L21.41 10.51L21.6 12'};
/* the sign for a saboteur's name, however it is written, or '' */
function sabSign(nm){return SAB_SIGN[String(nm||'').toLowerCase().replace(/ overshot$/,'').replace(/-/g,' ')]||'';}
