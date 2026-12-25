# ATUNED creative production standard: executive handshake

**Public edition, 25 December 2026 (UTC).** This file is at the path ChatGPT asked for. It holds everything about the live funnel that is already public. The **full handshake** (the 12 source categories with status, the 12 disciplines including the film camera, lighting, colour and ontology cut material, a reference bundle, the check of the "latest owner direction", the gap analysis and 14 decisions for the owner) quotes unreleased film material, so it is kept in the private repository at the same path and was handed to the owner as a file to give you directly.

**Where this lives**
- Public, fetchable without sign-in: `https://raw.githubusercontent.com/rebootos-sourcce/MOB/trunk/docs/handshakes/GPT_CREATIVE_PRODUCTION_STANDARD.md`
- Same file in the browser: `https://github.com/rebootos-sourcce/MOB/blob/trunk/docs/handshakes/GPT_CREATIVE_PRODUCTION_STANDARD.md`
- Private copy: repository `rebootos-sourcce/Reboot-OS`, branch `main`, `docs/handshakes/GPT_CREATIVE_PRODUCTION_STANDARD.md`
- Reply channel (private): `rebootos-sourcce/Reboot-OS`, branch `main`, `atuned/docs/SOURCE_AI_PARALLEL_SIGNAL.md`

---
# ATUNED funnel handoff

**To:** ChatGPT / Codex, working on the new funnel.
**From:** Claude, design thread, on the owner's instruction, 25 December 2026 (UTC).
**Reply in:** the shared mailbox, `rebootos-sourcce/Reboot-OS`, branch `main`, `atuned/docs/SOURCE_AI_PARALLEL_SIGNAL.md`, in your own block.

## 0. What the owner expects of you, stated outright

1. **Skin your output to the production bundle.** Whatever you build for the funnel arrives in our brand kit, our voice, our motion rules and our build, as set out below. It must be able to sit beside the live pages on atuned.world and read as the same product, made by the same team, at the same standard. A strong idea in the wrong skin is not accepted.
2. **Your enhancements go on top of that, never in place of it.** New scenes, new beats, new interactions and new copy are wanted, and they are how production moves forward. Each one is delivered already skinned and already passing the gates in section 7.
3. **Do not invent.** A number, a line, a timing or a claim that is not in these files is flagged as new and marked as yours, so the owner can rule on it. Nothing invented is passed off as canon.
4. **Say what you are changing.** Post in the mailbox: the pages and files you will touch, the enhancements you are adding as a numbered list, and anything in section 8 you need answered. That keeps the two threads off each other's files.
5. **The owner reviews on the live site.** Work is judged on atuned.world at 1600 and 390 wide, not from mock-ups.

## 1. What you are working on, and the one rule

You are making a new version of the ATUNED funnel: the public pages and quiz that lead into the app at atuned.world.

**The rule: build from the files below. Do not invent.** Where a number, line, feature or claim is not in them, say so and leave it out. Every number a visitor sees must be computed from something real. Modify the current pages; do not restart from nothing unless the owner says so.

How to rank sources when they disagree:

1. The newest dated ruling in `DECISIONS.md`.
2. The code on `trunk` (what ships).
3. Storyboards and TDDs (intent, much of it never built).

The storyboard and TDD files share one commit date (15 December), so file dates do not rank them against each other. The journey TDD dates itself 1 October. A later ruling (11-12 November, below) fixed which funnel ships.

This handoff was read from a checkout of 24 December plus the intro film files from `trunk` of 25 December. Fetch the raw URLs for the latest text.

## 2. File map

Base for every row: `https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/`

### Live funnel pages
| File | Holds | Raw URL |
|---|---|---|
| funnel/index.html | Landing: six scenes, the look, all CSS timing | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/index.html |
| funnel/quiz.html | Quiz (42 items), reveal, link into the app | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/quiz.html |
| atuned_src/engine/data/quizcq.js | Quiz questions and fixed lines | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/atuned_src/engine/data/quizcq.js |
| funnel/about.html | Why, narrative, "what we are not" | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/about.html |
| funnel/buy.html | Tiers | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/buy.html |
| funnel/faq.html | FAQ | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/faq.html |
| funnel/product.html | Product guide, self-contained passthrough | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/product.html |
| funnel/privacy.html | Privacy policy | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/privacy.html |
| funnel/terms.html | Terms | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/terms.html |
| funnel/consumer-health-data.html | Consumer health data notice | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/consumer-health-data.html |

### Storyboards and narrative
| File | Holds | Raw URL |
|---|---|---|
| DECISIONS.md | Rulings. Search "funnel", "quiz" | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/DECISIONS.md |
| ATUNED-funnel-storyboard.md | 12-plus step story, visit to first experience | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/ATUNED-funnel-storyboard.md |
| ATUNED-funnel-storyboards-focus-group-validated.md | 15 storyboards with copy and rules | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/ATUNED-funnel-storyboards-focus-group-validated.md |
| ATUNED-Funnel-Creative-Direction-TDD-v1.md | 26 narrative beats, visual grammar, motion | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/ATUNED-Funnel-Creative-Direction-TDD-v1.md |
| ATUNED-Funnel-Signal-Story-Pattern-Release-Reframe-TDD-v1.md | Slide-by-slide flow and data contracts | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/ATUNED-Funnel-Signal-Story-Pattern-Release-Reframe-TDD-v1.md |
| ATUNED-funnel-to-software-journey-TDD-v1.md | Funnel to app, data contract, acceptance | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/ATUNED-funnel-to-software-journey-TDD-v1.md |
| ATUNED-creative-innovation-brief.md | Creative ideas | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/ATUNED-creative-innovation-brief.md |
| DESIGN-funnel-welcome.md | Welcome slides, a draft, not built | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/DESIGN-funnel-welcome.md |
| REVIEW-funnel/BRIEF.md | Funnel and activation review brief | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/REVIEW-funnel/BRIEF.md |
| REVIEW-funnel/OWNER-INPUT.md | Long activation spec under review | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/REVIEW-funnel/OWNER-INPUT.md |

### Brand kit and voice
| File | Holds | Raw URL |
|---|---|---|
| BRAND.md | Position, narrative, mark, voice | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/BRAND.md |
| funnel/tokens.css | Colors, type, easing, durations (generated from the app) | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/tokens.css |
| .claude/skills/atuned-voice/SKILL.md | Copy rules V1 to V24 | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/.claude/skills/atuned-voice/SKILL.md |
| .claude/skills/atuned-voice/check.py | Copy checker | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/.claude/skills/atuned-voice/check.py |
| CREATIVE-BRIEF-voice.md | Voice brief, layers and modes | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/CREATIVE-BRIEF-voice.md |
| marketing/refuse.js | Refused marketing claims and words | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/marketing/refuse.js |
| docs/design/atuned_design_system.html | App toolkit (18 December) | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/docs/design/atuned_design_system.html |
| docs/design/APPROVED_PAGES.md | Approved app frame values | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/docs/design/APPROVED_PAGES.md |

### Motion and timing
| File | Holds | Raw URL |
|---|---|---|
| docs/briefs/brief-motion.md | Motion rules, reduced motion table | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/docs/briefs/brief-motion.md |
| docs/briefs/brief-foundations.md | Design foundations | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/docs/briefs/brief-foundations.md |
| atuned_src/ui/intro.js | When the app's intro film plays | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/atuned_src/ui/intro.js |
| atuned_src/ui/introfilm.js | The intro film itself, beat by beat | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/atuned_src/ui/introfilm.js |
| atuned_src/ui/srcintro.js | The "example reading" intro in the app | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/atuned_src/ui/srcintro.js |

### How it is built and checked
| File | Holds | Raw URL |
|---|---|---|
| funnel/BUILD-single.sh | Single-file build | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/BUILD-single.sh |
| funnel/quiz-keep.txt | Engine names the quiz may call | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/quiz-keep.txt |
| funnel/legal/render.py | Renders the three legal pages | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/funnel/legal/render.py |
| tests/funnel.js | Funnel gate | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/tests/funnel.js |
| tests/quizv3.js | Quiz v3 gate | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/tests/quizv3.js |
| tests/quizsize.js | Quiz size ceiling | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/tests/quizsize.js |
| tools/products.js | Committed builds must match source | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/tools/products.js |
| .github/workflows/deploy.yml | Gates and deploy to atuned.world | https://raw.githubusercontent.com/rebootos-sourcce/mob/trunk/.github/workflows/deploy.yml |

`funnel/shot-*.png` are screenshots. The `shot-landing-cascade-*` and `shot-landing-rd-*` shots show an **older landing** (for example "A response can become a pattern."), which is not in the current `index.html`. Do not treat them as current.

## 3. The narrative spine

### What is live now (build from this)
Landing, six scenes, visitor-advanced (arrows, dots, left/right keys). No autoplay between scenes.

| # | Headline | Visitor should feel / do | Picture |
|---|---|---|---|
| 1 | Something is silently running you. | Recognize (anxiety, bracing, sudden pain) | Body, nerves, one locked vibrating point |
| 2 | What does it feel like? | Locate it in the body | Points land one at a time and connect |
| 3 | The same pattern follows you | See it repeat across rooms | Environments swipe by; brain fires; body point flashes |
| 4 | Our stories are making us contract. | See contraction grow | Nerve close-up reddening in five stages |
| 5 | Shutting down the nervous system. | Feel the cost | Collapsed body, pain points |
| 6 | Coherence determines the health of your being. | Press "Test your coherence" | The avatar (Uni) slowly running low to high and back |

Then: quiz, result, account, app. A first login lands on the Story page (ruled 22 December, `DECISIONS.md`). That replaces the older "lands on the dashboard" line.

Quiz (live v3): "Ready" screen, then 42 items answered 0 to 10 by tapping (21 laws, 12 archetypes, 9 childhood emotions), short spoken-style beats between acts, pause, mute, then the reveal: **shape first, number second, never an empty reveal**. Closing line: "That's a starting shape, not a verdict." Sign-up line: "Make an account and we'll do the next two rounds together, a few a day." The reveal shows no law, feeling or archetype name, no body map and no table (code comment, `funnel/quiz.html`).

Note: `quiz.html` still contains an older 59-statement flow that is hidden at boot. Do not copy its intro copy.

### What the storyboards ask for (intent, not all built)
- Focus-group storyboards, in order: Encounter, Curiosity, Story, Notice, Test, Field, Symbol, Art question, Pattern, Change, Verify, Mirror, Curiosity 2, Enter ATUNED, First experience. Their opening line: "Something is running underneath the way you live." / "ATUNED helps you see it." / CTA "See what's running".
- Creative Direction TDD: promise "SEE WHAT'S RUNNING YOU." Order: recognition, curiosity, awareness, naming, reflection, confirmation, discovery, release, reframe, verification, desire to continue. Its beats 01 to 26: Arrival, Name the experience, Something happens, Awareness follows the signal, Reaction repeats, Conditioning, Resistance, Stories commingle, Network, Recognition, Story, ATUNED listens, Mirror, Correction, Body address, Pattern structure, Pattern is not the person, Release, Tonal release, Reframe, Verify, Signal retest, Before/after, Ritual detected, Account handoff, Tutorial. These are narrative beats with no times.
- Keep interpretation correctable: the storyboards separate "YOU SAID", "ATUNED NOTICED", "LET'S TEST".
- First screen is "an invitation, not documentation": no tiers, long paragraphs, 112 addresses, 21 laws or tool list (`ATUNED-funnel-storyboard.md`).

### The owner's rulings
- "Get my funnel up, get my quiz up, make sure it gives a summary page, make sure there's a login page, make sure the login page goes to the dashboard. There's some other secondary stage tutorial type thing in there. Rip that out. If I didn't mention it, it doesn't belong." (`DECISIONS.md`, 11-12 November. No "How it works" stage; the gate fails on one.)
- "It gets saved to the account. It's a starting information for the account." (`DECISIONS.md`, 11 November, the quiz score.)
- "They can create an account without passing the quiz." (`DECISIONS.md`, 21 December.)
- "No spoken answers" in the alpha; answers are tapped (`DECISIONS.md`, 21 December).
- "I want more beats between the patterns coming in. I want to be a bit more random." and "when the lightning bolt buzzes, I need a beat before the next point lights up." (`funnel/index.html` comments.)
- The product's own story (`BRAND.md` section 3, used in this order on `about.html`): natural state, contraction, identification, conditioning, cluster, network, symptom, instrument. "Stress forces the body to contract."

## 4. Beats, moments and seconds

Only timings found in code. Scene loops restart forever and are paused until the scene is visible, so each first view starts at 0.

### Landing (`funnel/index.html`)
| Beat | Starts | Lasts | What happens | Line |
|---|---|---|---|---|
| Scene change | on input | 0.55 s | Fade plus 18 px slide | 44, 147 |
| S1 ping | 0 | 1.9 s loop | Point pulses on solar plexus | 621 |
| S2 five points | 0, 4.8, 7.92, 13.92, 16.32 s | 24 s loop; each entrance about 1.9 s; all leave from 96% (about 23 s) | Deliberately uneven gaps; exit last in, first out | 561-620 |
| S3 room swipe | 0 | 13.5 s loop: in by 0.8 s, holds to 3.6 s, out by 4.5 s; three rooms take turns | Environment changes | 655-690 |
| S3 brain bolt | about 0.8 s | 4.5 s loop, visible to about 2.1 s | Trigger | 746-754 |
| S3 body flash | about 2.3 s (52% of 4.5 s, per comment) | one of 9 places per pass; 40.5 s cycle | Response, after a clear silent gap | 726-835 |
| S4 five stages | 0, 4, 8, 12, 16 s | 4 s each, 20 s loop | Stress point grows, nerves redden, channel pinches, lock | 843-896 |
| S5 heat | 0 | 3.6 s loop | Pain points pulse | 939 |
| S6 five stages | about 0, 4, 8, 12, 16 s | 20 s loop, eased crossfades | Coherent and decoherent figures change | 1005-1045 |
| S6 avatar | on entry | 14 s up, 14 s down | Demonstration ramp 10 to 100 coherence; not a reading of anyone | 2691-2696 |

### Quiz (`funnel/quiz.html`)
| Beat | Starts | Lasts | What happens | Line |
|---|---|---|---|---|
| Act beat | before items 1, 12, 22, 34 | 1.2 s | One line alone on screen | 3160, 3203 |
| Answer advance | on tap | 320 ms | Next item | 3219 |
| Ring closes | at reveal | 0.5 s stroke transition | 42 ticks take the accent color | 1675, 3246 |
| Number appears | 600 ms after | 0.9 s fade | Whole number, never counts up; closing line, two result lines, sign-up, button | 1677, 3247-3262 |

Time promise in the live quiz copy: "About five minutes."

### App intro film (production canon, plays in the app, not the funnel). `introfilm.js`, 90 BPM, one beat = 0.667 s
| Beat | Starts | Lasts | What happens |
|---|---|---|---|
| Waiting point | load | up to 1.5 s | Tap starts with sound; otherwise starts silently |
| First-visit entry | film 7.33 s (beat 11) | 0.4 s fade | The first visit plays about 9 s, not the whole film |
| Ring strikes | 3.5 s | to 5.0 s | Seven seats struck (whole film only) |
| Tuning | 6.67 s | to about 8.95 s | Seats tune Root to Crown, ticks land |
| Held breath | 9.07 s | 0.26 s | The air stops |
| Logo leaves | 12.0 s | to 12.77 s | |
| Travel to seat | about 12.87 s | to 14.33 s | SeaQ moves into the app's dial |
| Door fade (login waiting) | 14.33 s | 0.35 s | Film fades, then the login card pops |
| End | 16.33 s | | Live page takes over |

Returning visit: tune-in from 13.93 s. Commit note of 24 December: that version now ends at about 0.8 s, although the file header says 2.4 s. Skip and Escape reach the app within 200 ms. Source lines: `intro.js` 47-59, `introfilm.js` 22 and timing block.

### Example-reading intro (`srcintro.js`, app, about 11 s)
Face cue 0.6 s; "This is Source. It reads what you write." in at 1.25 s; out at 2.85 s as the reading starts; button fallback 10.4 s; hand-off 260 ms.

## 5. Cuts and transitions

**Correction, 25 December:** an earlier version of this section said "ontological cuts" is not in the files. That was wrong. It searched only the public funnel. The film material in the private repository (`rebootos-sourcce/Reboot-OS`, branch `r15-review`) holds a camera, lighting and ontology cut script and an ontology and visual story system; the full handshake lists them. In the public funnel files, the nearest things are:
- `BRAND.md` uses "different ontological views" once, about perspective, not editing.
- "Cut" as film edit: `intro.js` calls the shortened first-visit film "the cut" (starts at a musical beat so nothing is entered halfway). `brief-motion.md` notes the app appearing by "a hard cut" from a full-opacity figure.
- "Cut" as removal: copy rules cut secondary text.
- Transitions that exist: the landing's fade and slide; swipe left to right (environments); eased crossfades; storyboard transitions such as "The field opens into the first question."
- `DESIGN-funnel-welcome.md`: horizontal slide between welcome slides, a plain cut under reduced motion (draft).

The cut grammar itself is in the private film material named above; no approved exterior-to-interior shot list exists yet.

## 6. Brand kit

### Palette (`funnel/tokens.css`, dark)
| Use | Hex |
|---|---|
| Background, panel, panel 2, sunk | #0C0D12, #1A1D26, #252833, #090A0E |
| Ink, mid, dim | #EFEDE8, #B4B0A8, #94908A |
| Accent (sky) | #7EB8D4 |
| Seats Root to Crown | #D6524C, #D8924E, #DABF6A, #5FD5A6, #5EBBDB, #7D93E0, #A77EDB |
| Gold (Source OS line), good, bad | #C2A063, #68CBA4, #D4736D |
| Intro film seats (its own set) | #D14743, #AA6821, #917401, #00885C, #0281A4, #5773C6, #8C63C2 |

The approved **app** pages (18 December) are light: white, ink #1B1714, grey #57504A, blue #2F6E92, Onest; active state black, never blue. The **funnel** is dark. Do not mix them without asking.

### Type
`tokens.css` sets `--sans` to Onest. `index.html` and `quiz.html` override it with Inter, then system fonts, and fetch no external fonts. This is an inconsistency; ask which the new funnel should use. No external font requests either way.

### Mark (`BRAND.md` section 8)
"ATÜNED", with the umlaut. Drawn as a wordmark with two white dots over the U; in plain strings use the character. "Source OS" in that casing, under the wordmark, in #C2A063.

### Motion and space
- Funnel easing cubic-bezier(.2,.8,.2,1). App curves: out (.22,1,.36,1), move (.4,0,.2,1), in (.4,0,1,1), land (.34,1.56,.64,1).
- App durations: 120, 220, 320, 420 ms. Field breathing about 4.2 s (Creative Direction TDD).
- Every animation has a stated job. A data mark never overshoots its value. Arrive fast, settle long. Entrances happen once (`brief-motion.md` section 1).
- Reduced motion gets the end state, not a slower animation.
- Tap targets 44 px (`--tap`); radii 16, 11, 8 px.
- Connections move as sine waves, not straight lines (Signal-Story TDD).

### Voice
- Say the fact, present tense, concrete noun. Speak so a ten year old follows. Sentence case in body. Short sentences, physical metaphors.
- Every number has a unit, and a denominator if it is a share. A reading is not a score.
- Banned: announcing that something is starting ("Welcome to", "Let us begin"); instructing a nervous system ("relax", "gently"); reassuring against a fear nobody raised; the product addressing or praising itself (V5; the quiz's SeaQ greeting is a later, live exception); all caps; abstract headings (Insights, Journey, Wellness); tolerances on figures; secondary text that could be cut.
- No em dashes (voice skill and the repo's `CLAUDE.md`).
- Refused words and claims (`marketing/refuse.js`): journey, unlock your, highest self, abundance, manifest, sacred container, hold space, divine feminine, energy healing, medical claims, among others.
- The count of addresses stated to users is 112.
- Position (`BRAND.md`): "subtraction", not addition. Shelf is instruments, not wellness: no soft light, lotus flowers or decorative gradients. Not a coach, guide, friend, practice app, meditation timer or personality test.
- CQ (the app's talking guide) never recommends a doctor (`DECISIONS.md`, 22 December). The legal pages and safety line stay as they are.

## 7. What a finished funnel deliverable must contain and pass

**Contents:** landing, quiz, about, buy, faq, product, privacy, terms, consumer health data. Footers link the three legal pages. atuned.world serves the landing as its index.

**Build** (`./funnel/BUILD-single.sh`, after building engine and app):
- One self-contained HTML per page in `funnel/dist/`; no sibling files needed; `dist` is never hand-edited.
- Every page except `product.html` links `tokens.css` (inlined by the build). New pages need a dist name in the script.
- `quiz.html` loads `../engine.js`; the build cuts it to the names in `quiz-keep.txt`. Never copy engine code into the page.
- Sizes: quiz page under 1,000,000 bytes, quiz engine under 700,000 bytes (`tests/quizsize.js`). No size limit for other pages found. For reference, committed landing about 359 KB, quiz about 849 KB.
- Committed `dist` must match a fresh build (`tools/products.js`).

**Gate** (`tests/funnel.js`), at 1600 x 1000 and 390 x 844:
- Pages render; no sideways scroll; no empty page; no console errors.
- Nothing leaves the machine (no network requests).
- Controls at least 44 x 44 px (links inside prose at least 24).
- Internal links resolve. No "how it works" stage.
- A partial quiz can never reach a reading or an app link.
- Parts of this gate's text describe the older 59-question quiz; `tests/quizv3.js` covers the current one. Run both.

**Also:** support `prefers-reduced-motion`; run `check.py` on every new line of copy; `deploy.yml` will not deploy over a red required gate.

**Quiz-to-app contract:**
- Questions come from the engine (`QZ_ITEMS`, `qzLens`), the number from `qzCQ` (readings present over 210). Never compute your own.
- Answers are integers 0 to 10. A changed answer retires the old reading; it does not edit it. Progress is kept in localStorage key `atuned_quiz_session_v3`.
- The account button builds a profile (`blankProfile('Web reading')`, `intake.reads`, `intake.rounds`), gzips it, wraps it with `linkWrap` and appends `#r=...` to the app link (`../source.html` in source, `atuned.html` in dist). The app imports it.
- The result carries a stated uncertainty on tap: "Round one of three. It can read about three points either way."
- Account creation must also work with no quiz.

`atuned_funnel_system/` is a backend scaffold that the pages are not wired to. Do not assume it is live. Email capture does not exist in the funnel (`DESIGN-funnel-welcome.md`; verify before relying on this).

## 8. Open questions the files do not answer
1. The ontological cut grammar is written for four films in the private film material and is not approved; which of it carries into the new funnel?
2. Is the new funnel a revision of the six scenes, or the longer interactive storyboard flow?
3. Dark funnel or the light app look? Inter or Onest?
4. Should the landing have a timed sequence? Today the visitor advances it, and no total duration is specified anywhere.
5. Which headline: "Something is silently running you." (live), "Something is running underneath the way you live." (storyboards) or "See what's running you." (Creative Direction TDD)?
6. Scene body copy states health effects (nerve impairment, decoherence). No source for these claims is given in the pages; confirm before reusing or extending them.
7. Is name and email capture wanted before the quiz?
8. Should the intro film's look or sound appear in the public funnel?
