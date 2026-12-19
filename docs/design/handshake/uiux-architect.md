# Handshake: Dani Sorensen, UI UX architect

## 1. Who I am and what I own

I own the Body page's structure: what sits on the rail, the stage and the Insight rail, in what order, and how many choices a person holds at once. I also own every state, every hover meaning through `unp()`, `unpAttr()` and `unpackOf()` over `UNPACK_BASE` in `engine/data/gloss.js`, the 44 px floor, left and right in the person's frame, and the Front and Back control.

## 2. What needs to be done, in build order

1. **Rail order, `#bmlrail` in `ui/map.js`.** Lenses `#bmlens` (four across), hairline, `#bmstack` rows Super complex, Hyper-complex, Complex, Saboteur, Plexus, Nerve, gap, Masks, hairline, `#bmtools`, hairline, Front and Back, then the part grids (`bmRegBar`). Test: `tests/bodylens.js` reads the order by id, not position.
2. **Starting state, `BM.ov.on`.** Becomes `sab:1` (now a real row), `masks:0`, `heat:0`, `flow:1`. Test: on first open, every row's `aria-pressed` matches what the figure draws.
3. **States table, below, built as `bmLensRead(r,k)`.** It returns `clear`, `bent`, `unread`, `locked` or `empty`. Test: `bodylens.js` walks every row, blank and loaded profile.
4. **Two word reading.** A rung from `NERVE5` / `nerve5Of` (`engine/data/canon.js`), shortened to Open, Impaired, Moderate, Heavy or Blocked, plus Left, Right or "both". The side comes from the one lean function over the 54 left and 54 right addresses. The DQ number shows on hover and tap only. Test: no digit in `.bm-lensread`; voice gate.
5. **Left and right in the person's frame.** Front view: their left is on screen right. Back view: their left is on screen left. Test: `bodylens.js` paints a left only profile and checks that Front shades screen right, Back shades screen left, and the reading says "left" in both.
6. **Front and Back control.** A two part toggle, each part at least 44 by 44. It only shows when one panel is drawn (a lens lit, except Balance). With two panels it is absent, and its slot keeps its height. Test: gate 8 in `tests/design.js`.
7. **Hover and tap meanings.** New `UNPACK_BASE` keys: the four lenses, the eight tools, Saboteur and Masks as rows, `lr` as "Balance", the five rungs, and Left, Right and both. Rewords to `'torus'`, `'auric field'` and `'energy body'` as brief section 5 gives them. Every tile and row gets `unpAttr`. Test: `tests/unpack.js` and `tests/nocaption.js`, with no caption in the centre column.
8. **Locks.** Lens tiles use `torus`, `aura` and `ebody`. The rows `cx`, `hy` and `sup` keep today's `lockFor`. Locked items stay greyed at full size, with `lockSay` on hover. Test: `tests/locks.js`.
9. **Lens plus stack plus Masks together.** Stack marks draw at 40 percent under a lit lens. Masks draw over any lens, rings only under Balance. Test: `bodylens.js` checks that toggle states survive four lens presses.
10. **Count gate.** Count interactive elements in `#bmlrail` above the part grids, per state. Test: the counts are equal before and after a lens press (two tools swap for two).

### States, one table

| State | Rail | Stage | Insight line |
|---|---|---|---|
| Empty profile | Lenses usable, rows on | Plain body, room at CQ 50 | "Nothing read yet. A story puts it in." |
| First visit, Energy body open | Energy body lit, Plexus on | One panel, shells | Two words |
| First visit, Energy body locked | No lens lit, Plexus on | Two panels | Plexus answer |
| Lens lit | Two tools, Front and Back | One panel | Rung plus side |
| Balance lit | Paint, Erase, no Front and Back | Two panels, shaded | Rung plus side |
| Balance, nothing painted | Same | Even shade | "Paint where it hurts and the side that carries it shows." |
| Locked lens pressed | Unchanged | Unchanged | `lockSay` on hover only |
| Lens, stack and Masks on | Unchanged | Marks at 40 percent, Masks over the lens | Lens line first, Masks key below |
| Even sides | Unchanged | Unchanged | "Open both" style |
| Reduced motion (`rbStill()`) | Unchanged | End state drawn once | Unchanged |

## 3. What I need from each other seat

- **Engine seat:** the lean function, returning rung and side from per side address charge,. Before item 4, day 3.
- **Narrative director:** the final two word set and the hover lines that pass `check.py --objections`. By item 7, day 4.
- **Art direction owner:** distinct marks for the Saboteur row and the Front and Back toggle. Day 2, or a placeholder ring ships.
- **Design thread:** `.bm-lensread` and the Masks key wired into `ui/insightui.js`, which is on their hold list. Day 4.

## 4. What I hand to each other seat

- The states table, to QA as test rows and to the narrative director as the list of lines to write.
- The frame sign (item 5), to engine and render.
- The list of hover keys, to the narrative director.

## 5. Risks and what I would measure

- **The rail is over budget.** Four lenses, six rows, Masks and two tools make 13. Front and Back adds 2 more, so 15 with a lens lit. With no lens lit it is 11. Over my 12, though it chunks into five groups. Measured by item 10.
- **Part tiles under 44.** In `body-live-2026-12-19.png` the part tiles render at about 44 by 44 or slightly under,. Read gate 8 off the run.
- **Side flip errors.** One wrong sign makes every reading lie.
- **Masks position.** G11 would put Masks above Super complex. The binding brief keeps it apart, below Nerve. Flagged, not changed.

## 6. Cut first, never cut

- **Cut first:** the Front and Back control.
- **Never cut:** the states table, the person's frame flip, hover meanings on every mark, and the 44 px floor.

## 7. Sign-off

I have read the brief and the five answers. I will deliver items 1 to 10.
