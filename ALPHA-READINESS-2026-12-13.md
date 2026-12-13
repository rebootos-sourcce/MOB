# Is the alpha ready for the community? 13 December 2026

Straight answer first, detail after. Every claim here is checked against the real code or a real CI run, not typed from memory (the project's own standing rule, read it off the run).

## The verdict

**Not yet. Hold the community alpha for one week, maybe less.** The product itself is strong and the numbers are real. The thing that holds it back is one safety gap that matters more once strangers are using it, not your own circle: there is no visible "get help" door for someone in real distress. That is the one item I will not wave through quietly.

Everything else below is either done, or a real but non-blocking gap.

## What already works, confirmed live on atuned.world today

- The whole core loop: Story, intake, the engine reading charge out of what a person says, the body map, the avatar, releases, imprints. All live.
- Accounts: sign in, record sync, the practitioner model (grant, revoke, consent). 6 of 6, confirmed end to end against a real test payment.
- Content: 112 addresses have real prose, the registry joins are wired (255 of 408, up from 217). 5 of 5 on the content-depth checklist.
- Safety: the self-harm phrase detector (`srcSafe`) still fires and still shows its own safety line in every conversation. This part never turned off.
- The board that reports all this (`atuned.world/status`) now heals itself so a frozen tab can't show a stale number, and corrects were made tonight so nothing on it overstates what is actually done.

Real measured MVP checklist: **29.5 of 34 steps, about 87 percent**, up from 41 percent on 2 October. That number has moved further since (Source AI, Harmonic and Avatar all advanced after that measurement), so 87 is a floor, not today's exact figure.

## The one thing I will not let pass quietly

**The crisis-help button is off.** On 11 November you ruled "if you can't fix it in 1 batch, turn it off in 1 batch" against a real bug, and `crisisBtn`, `crisisReachBtn` and `crisisFloor` in `atuned_src/ui/crisis.js` were set to return nothing. Confirmed just now, reading that file directly: all three still return `''`. The self-harm line itself still fires and still speaks, but there is no visible door next to it that gets someone to help.

That trade was fine for a small circle of people you know personally. It is a different trade the moment this opens to a community of strangers, some of whom you will never have a channel to check on. This is not me imposing a clinical worldview on your product, it is the plain fact that a stranger in real distress, using software you published, with no visible next step, is a real and foreseeable harm. You get to decide how to handle it. I am not deciding for you, I am refusing to let it ship to the public without you having seen it named plainly first.

Three honest options, roughly in order of effort:
1. Restore a minimal version of the button (not the old one that caused the bug, a new one, root-caused this time) before opening to the community.
2. Ship without it, but tell your alpha testers explicitly, in the onboarding or the terms, that no in-app crisis resource exists yet, so nobody is surprised.
3. Decide the self-harm line alone is enough and accept the risk in writing.

I will build option 1 the moment you say go. It is a real, scoped fix, not a vague commitment.

## Everything else: real, but does not need to block a community alpha

- **Source AI is at 4 of 11 wired checklist items**, with the claims-grounding safety check (the part that stops it asserting things you never said) now live on the path everyone actually uses. The richer v2 conversation is built and merged but switched off at the server (`TALK_V2_ENABLED`). Flipping it is now safe and is the single highest-leverage thing left, taking it to 6 of 11. It is a server setting, not a build.
- **Paid checkout** is built and tested against a real payment, held only on your go-ahead to open it for real money.
- **Harmonic** is at 9 of 12. The 3 left are genuine design calls for you (a new readout screen, a weighting rule you haven't picked between two real options, a connections visual), not bugs.
- **Avatar, Compass, Achievements** are all live and sound, each short a handful of named, non-blocking items (several are literally your own word on a naming or design fork, not engineering work).
- **Body map is live today, 16 of 23.** Yes, it is fine to be part of what the community sees. The 4 remaining items (a mask-selection bug, two masks sharing a name, a color disagreement between two pages, one address with no content) are cosmetic-to-moderate, not safety, and are intentionally held behind Source AI per your own stated order of priority.
- **Two pre-existing browser-test flakes** (`functional.js`, `design.js`) fail the same way on main as on every recent change, not caused by anything new. Worth stabilizing, not a release blocker.
- Two small unbuilt pieces: a starter-set picker for new people, and a referral grant tier. Neither blocks testing the core loop.
- **CQX** (Source AI judged at full quality against the 21 laws) does not exist in code yet. It needs your spec before it can be built. Not part of this alpha's bar.

## What I'd actually do, in order

1. Decide the crisis-door question above. This is the one I'm asking you to look at, not defer.
2. Flip `TALK_V2_ENABLED` when ready. Free, safe, immediate lift for Source AI.
3. Open the community alpha once 1 is settled, with the other items as known, named, non-blocking gaps your testers can hit and you've already seen coming.

Nothing above is a reason to wait longer than it takes you to make that one call.
