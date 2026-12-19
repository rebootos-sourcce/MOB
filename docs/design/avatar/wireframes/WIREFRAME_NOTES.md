# Avatar wireframes: notes

19 December, second pass. Nine frames at 1600 by 1000 in `avatar-wireframes.html`, one PNG per frame beside it (`01-blank.png` to `09-summary-pages.png`). Redrawn to the layout he directed on 19 December and every ruling at the end of `../AVATAR_OPEN_QUESTIONS.md`. Shots of the real Summary page, the real Avatar page and the real Insight reading pager are in `ref/`. Greys and the one accent are placeholders, not art direction.

Frames: 1 blank new avatar, 2 loaded, 3 after a release, 4 ideal self setup, 5 a trait becomes a ritual, 6 the loop, 7 what blocks the avatar, 8 a Complete avatar kept, 9 Summary page by page.

## The layout he directed, as drawn

- **Left rail, top:** Harmonics and Boundary as two icon-only buttons, styled like the Body lens buttons. One lit or none.
- **Left rail, below:** seven seat tags, Crown at the top to Root at the bottom, in body order. Each tag: the seat symbol inside its ring, the seat name, the traits on that seat in the person's own words, a small source mark per ritual, and a small loop ring.
- **The seat ring:** three arcs, one per challenge. Each arc is drawn as five steps, one per level. The ring is full when all three challenges are done. No percent, no streak, no decay.
- **Held:** a stopped ritual keeps its ring as it was. Drawn with a dashed tag edge, a pause mark beside the name, and the ring steps in grey (Throat in frame 2).
- **Centre:** the avatar alone. Points glow brighter as their seat fills. After a release the changed point flashes once (frame 3). No torus, Auric field, Energy body, Kundalini, masks, Layers ring or caption.
- **Right rail:** the Insight panel. Source AI on top, Summary under it on every frame (ruled 19 December: "I think a summary should go in the insight panel").
- **Source AI:** one question per turn, five at most in the first pass (five turn dots, no number). Offers one trait at a time quoting the person, with Keep, Change, Drop. Nothing lands on a seat unless Keep. Its lines carry the one shared mark, icon plus colour. The person's words are unmarked.

## Summary as its own breakdown (frame 9)

What today's Summary page shows (shots in `ref/`, profile 3 loaded and blank):

- Name and full name at the top.
- A Source AI button and its conversation under the name.
- One long Reading in four parts: the blueprint you were born on, what is actually running, the load held above the line, which way your energy leans (including which avatar traits are not passing).
- Left rail, Root energetics: born, sun, moon, rising, year, life path, expression, soul urge, personality, birthday, maturity, profile, personality gate, design gate, gene key, root, domain, first and second archetype.
- Right rail: the Insight panel with Chain rows and "Nothing selected".
- Blank: a Coherence chip and four doors (Write what happened, Read nine sentences, Go year by year, Say who you are becoming).
- The Avatar page's own Summary section adds Whole, Held and Lead.

How it is drawn: Summary pages in the Insight panel, one page on screen at a time, ring dots under it, back and forward at each end, the same way the Insight reading pages (`insPagerHtml`, one ring per page, pips under a ring for a page that runs over more than one screen).

- Page 1 Today: Whole, Held, CQ toward 100. Kept from the Avatar Summary section.
- Pages 2 to 5 Blueprint, Running, Load, Leaning: kept. Each part of the long Reading becomes its own page.
- Page 6 Root energetics: kept, moved. The nineteen facts that sat in the Summary page's left rail, one page over three screens (pips under its dot).
- Page 7 Loop: new.
- Page 8 Chain: new. Your ideal, rituals, release, sniffer, lit as the chain moves.
- Blank state: Where to start (Coherence and the four doors) and Root energetics. Kept.
- Source AI talk: kept, merged with Insight's own Source AI at the top of the panel.
- Name and full name: kept, in the Summary header (drawn as a grey bar).

## Team picks (ship flagged unless he answers)

- **Boundary joins Harmonics in the top row.** He said "we're going to move the boundary". Read as moving it off the stage with Harmonics.
- **Harmonics is one button for now.** If it means several (signature, play, timeline), they join the same row.
- **Two rituals on one seat are two rings,** one inside the other, each with its own three arcs. Third eye in frame 2 has one from their own setup and one from the Compass.
- **The source mark is a compass for the Compass and a person for their own setup,** small, under the words, named on hover and tap (frame 5).
- **A point's glow follows its seat's first ring.** An empty seat stays unlit.
- **An opened seat tag lists its rituals under it:** ritual name, then its three challenges, five level dots each. The other tags fold to one line meanwhile (frame 5).
- **Example challenges are placeholders:** "Ten pages a night, Twenty pages a night, Finish one book" for the own ritual, "Notice one thing, Say it out loud, Write it down" for an invented Compass ritual "Name what you notice". Each ritual writes its own three.
- **Source AI's proposed seat shows on the figure** as a dashed ring in its colour until Keep (frame 4).
- **The loop sits small on every seat tag and large as Summary page 7.**
- **What blocks the avatar:** Source AI names the top pattern; three raised patterns are listed with the seat and the words each one blocks; Release first. Blocked tags and points get a red notch (frame 7).
- **Whole is drawn as a ring with no number,** since no percent is allowed. CQ stays a number with a bar toward 100.
- **Complete keeps a past version** (frame 8): read only band, Versions list in the Insight panel, the monthly look asked by Source AI. Old pick, still not ruled.
- **Lead is dropped from Summary.** Masks have left the page.

## Open (asked in the sheet, not answered)

- What does a Harmonics button change on the avatar? The UX seat's rule: a lens button means one thing, one lit or none, and changes what the figure shows. Today Harmonics opens a sound card, which does not change the figure.
- Is a Complete avatar kept as a past version?

## Conflicts with the real page

- **The live Avatar page still has the Point picker, the Charge, Cleared and Held tiles, To release, Your story, Intake questions and the Mask section** in the left rail (`ref/avatar-loaded-insight.png`). The seat tags replace all of it. Where "To release", "Your story" and "Intake questions" go is not drawn; the sniffer list in the Insight panel covers the release queue.
- **The live point picker uses the one word names** (Ground, "the root"). The frames use Root to Crown.
- **Harmonics and Boundary are switches on the stage today,** and Harmonics opens a card under the stage. That card has nowhere to go with the stage holding only the avatar.
- **The six moves lent from the Field are gone from the stage.** Nothing ruled them off; "the avatar by itself" did.
- **The Summary page today holds no Whole, no loop and no chain.** "Your patterns" and the old drivers were struck on 27 November and 12 December; they are not brought back.
- **The Summary page's left rail (Root energetics) becomes a Summary page.** On the Avatar page the left rail belongs to the seat tags.
- **The Summary tab still exists on the bar under Embody.** If Summary folds into the Avatar page, the tab and its integer (TAB.SUMMARY) need a decision: keep the integer, fold the surface (the Analytics precedent).
- **The Summary Reading is one block today.** Splitting it into four pages needs the four parts to be separable in `sumStory`.
- **Energetics is still on the tab bar** in the frames because it is there on the live page.
- **Whole today counts every release, reframe and practice day** (`wholeOf`). The seat rings count challenge levels. The two are not wired together.
- **The Avatar Summary section showed Whole as a percent.** The frames draw it as a ring.

## Conflicts with the Body package

- **The figure is shared.** The Body package keeps one renderer for both pages. The glow, flash and blocked notch drawn here are new marks on that shared figure.
- **The lens buttons are Body's pattern on the Avatar page.** If Harmonics does not change the figure, the same look means two things across pages (one word per concept).
- **Point colours are not drawn.** One placeholder accent for every seat; the Body package gives each point its own colour, the brief's call.
- **The Body wireframes are a 1440 frame;** these are 1600 by 1000, matched to the live shots.

## Conflicts with a ruling

- **"Never a count against a total"** (voice): Held and CQ are numbers; CQ is drawn against 100 because the 19 December ruling makes CQ 100 the avatar's goal.
- **Unpack every symbol:** seat meanings, source marks, loop steps and turn dots are named on hover and tap only. One hover is drawn per frame to show the pattern.

## Not drawn

- Phone width.
- The hover of every symbol.
