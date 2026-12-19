# Avatar wireframes: notes

19 December. Eight frames at 1600 by 1000, in `avatar-wireframes.html`, with one PNG per frame beside it (`01-blank.png` to `08-complete-versions.png`). Built on the real page as it is in `../shots/` and on the 19 December rulings at the end of `../AVATAR_OPEN_QUESTIONS.md`. Greys and the one accent are placeholders, not art direction.

## Team picks (ship flagged unless he answers)

- **Where the masks were, the avatar now sits.** The right half of the stage, which held the mask hero, holds "Who you are becoming": one tile per trait the person named. Read off his 6 December ruling (silhouette left, masks right) with the masks gone.
- **A trait tile is symbol, name, and the symbol of the point it sits on.** No caption. The point's name and meaning come on hover and tap.
- **Which point a trait sits on is proposed by Source AI.** Example mapping drawn: Healthy and Saves money on Root, Eats healthy on Sacral, Fit on Solar plexus, Reads a book a month on Third eye. It follows his point meanings (Root is security, Solar plexus is personal power, Third eye is perception). The person can change it.
- **Points glow brighter as they clear.** A soft halo and a filled centre that grow with the point's clear share. No ring or arc back on the stage (off since 11 December).
- **After a release the changed point flashes once,** three rings out from the point, then it rests brighter. The tiles that moved (Cleared, Whole) are lit at the same moment, and so is the trait on that point. The status line uses the existing toast. Frame 3 shows it on the Solar plexus, with before, flash and after drawn as insets in the margin.
- **The intake takes the stage, the way Boundary does,** with a Back control. The person types or speaks one sentence. Source AI proposes traits in its own mark (icon plus a tinted, dashed tile). Each one is kept or dropped; kept ones turn solid. The existing "Add to your avatar" commits them. Source AI may ask one clarifying question in the right rail.
- **A trait opens into its ritual behaviours** in the same place on the stage. Each behaviour is a row with a ring by kind (release, reframe, practice). Proposed ones carry the Source AI mark until kept. "Open in Ritual" hands them to the Ritual page.
- **Ritual rings are drawn in three places:** beside each point on the figure, on the Point picker icons, and as a row under the point's tiles in the left rail. Pressing a ring opens that ritual. The 19 December question named only the picker; the frames show all three so he can strike what he does not want.
- **The loop ring sits in Summary in the left rail,** under Whole, Held and CQ, as the open question picked. Discover at the top, then play, flow, embody clockwise. Lit and thick for done today, dashed for not yet.
- **Summary's third tile becomes CQ.** The tile read "Lead" with a mask name. Masks have left the page, and the avatar's goal is CQ 100, so the tile now shows CQ beside Whole.
- **What blocks the avatar:** the existing Release first queue stays, ordered by what blocks the avatar, and each row carries the symbol of the trait it blocks. On the stage, each blocked trait has its patterns hung under it as chips, joined by a 1px pin line. A small mark beside the blocked point on the figure.
- **A Complete avatar is kept read only.** A Versions section in the left rail lists Now and each kept version with its dates. Opening one shows a read only band (lock, name, dates, Back to now), every point at rest, the traits as they were, nothing to add. Example names are invented.
- **The six moves lent from the Field stay** beside the figure, without the Layers ring above them. They are not energetic and nothing ruled them off.
- **Harmonics and Boundary stay** as the two switches at the top of the stage.

## Conflicts with the real page

- **Summary is in the left rail on the live build** (`19-loaded-rail-avsum.png`), while the 6 December ruling says summary information goes in the right rail and the audit says the right rail. The frames follow the live build. If Summary moves right, the loop ring moves with it.
- **The live point picker shows the one word names** (Ground, Love and the rest) with a sub line under the name ("the root"). The frames use Root to Crown and drop the sub line, per his 19 December answer.
- **Lead (the heaviest mask) is gone from Summary.** Anything that reads `avMaskLoad` on this page has nothing to show.
- **The Release and Become switch** (`19-loaded-rail-avrb.png`) still has a "To embody" box and "Add to your avatar". The intake in frame 4 does the Become job in a new way. The two need to become one route, not two.
- **"Your story" and "Intake questions"** stay in the left rail as on the live page. The ideal-self intake is a second kind of intake; the word "Intake" is now used for two things.
- **Energetics is still on the tab bar** in the frames because it is still there on the live page.
- **Whole today counts every release, reframe and practice day** (`wholeOf`). The frames show it moving with the release on a point that carries a trait; the wiring to the avatar's traits is not built.
- **No live screen shows a release moment, a ritual ring, the loop, a trait or a version list.** Everything tagged NEW in the sheet is new.

## Conflicts with the Body package

- **None of the energetic layers, the masks or the Kundalini appear,** per the 19 December rulings; they are the Body page's. The Avatar loses its Layers ring and its mask hero, so handshake items C1 to C7 and C10 no longer apply to this page.
- **The figure is shared.** The Body package keeps one renderer for both pages. The glow, flash and ritual rings drawn here are new marks on that shared figure, so the Body renderer has to carry them or the Avatar has to draw them over it.
- **Point colours are not drawn.** The frames use one placeholder accent for every point. The Body package gives each point its own colour; that is the brief's call.
- **The Body wireframes are a 1440 frame**; these are 1600 by 1000 as asked, matched to the live shots.

## Not drawn

- Phone width, as asked.
- The hover state of every symbol; one is drawn per frame to show the pattern.
