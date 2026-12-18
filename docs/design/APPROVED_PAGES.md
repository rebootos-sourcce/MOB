# Approved pages, ready to build

The owner approved these designs on 18 December 2026. This folder is the source the app is built
from. Open any file in `mockups/` by double-click: each is a single self-contained page drawn at
1440 x 900, desktop only. The pictures in `pages/` are the same pages rendered at 2x. The full
toolkit (type, colour, icons, controls, motion, layout, rules) is `atuned_design_system.html`.

None of these pages is built into the app yet. The Field redesign is the only part on main
(PRs 359 to 362).

## Shared frame, every page

| Part | Value |
|---|---|
| Room | 1440 x 900, white page |
| Left rail | x 24, width 281 |
| Centre column | x 321, width 798 |
| Right rail (Insight panel) | x 1135, width 281 |
| Vertical band | top 120, bottom 884 |
| Top menu | the Field's menu, unchanged, its wrapper starting at centre column x minus 300 |
| Type | Onest everywhere, ink #1B1714, grey #57504A |
| Accent | product blue #2F6E92 |
| On state | black #1B1714 with white text and icons; never blue |
| Insight plate | `linear-gradient(180deg,#EEF1F2 0%,#EEF1F2 52%,#DDE6EA 100%)`, edge `inset 0 0 0 1.5px #B0C8D6` |

## Build order

1. Release pop-up (`atuned_src/ui/release.js`). It is shared: Imprints and Quick both open it.
2. Quick (top menu item plus `atuned_src/ui/quickrelease.js`).
3. Imprints (`atuned_src/ui/imprints.js`), round 11 in the toolkit.
4. CQ bezel, in the toolkit.
5. Body (`mockups/body.html`).

One branch and one PR per page, against main, with before and after screenshots. `gates-pass`
green before merge. Owner approval before merge.

## 1. Release pop-up

Mockups: `release_flow.html` (all five screens), `release.html` (the Release screen), and
`release_welcome_one|three|chakra|chakras.html`.

| Item | Spec |
|---|---|
| Screens | Welcome, Release, Reframe, Rest, Results, then back where the person came from. No Set up screen. |
| Between screens | the Field's liquid pager. |
| A run | 100 patterns, 6 seconds each, 10:00. Never show 600. |
| Welcome | "Hello, [name]." 30 px. "You're releasing" in grey, then what was chosen, 20 px, weight 600. |
| What was chosen | One to three pattern names on one line, grey dots (#B9B3AD, 6 px) between. Chosen by chakra: the seat mark in the seat's colour, 22 px, then the chakra name; two chakras the same way with a dot between. |
| Welcome lines | his four lines, word for word: "Find a place calm and quiet." / "Keep your awareness inside your body to feel what your body's telling you." / "Say each line lightly or think it through, but follow along." / "Then rest for 5 minutes as the tension continues to release on its own." The block, not the box, is centred. |
| Dial | the time alone inside it, no words. |
| Bottom action | one black pill, centred, 200 wide, the same place on every screen: Begin, End session, End session, Done, Back to story (or Back to imprints). |
| Release prompt | "I am letting go of" 16 px bold with room under it, then the verbs. The word being read is lit by a red drop, #D14743 (letting go). |
| Pin lines | 1 px rgba(27,23,20,.12), 560 wide: one under the prompt words, one above the dial. The line being read is near-black; the lines before and after are grey. |
| Address | seat disc, name, a ? that names the nerve on hover, the nerve state glyph and its words, and the weight. |
| Rails | Release red (Root), Reframe green (Heart), no outline. Four lanes of 25. |
| Recycle | the red disc beside the line being read. |
| Reframe | the voice says "And now, reframe."; shown small and bold, room under it, then the "I know that I am" chip lit green, #00885C (recharge). |
| Rest | the time alone, no "left". |
| Results | "Congratulations! You released 100 patterns." then "We hope you feel lighter and brighter today!", the patterns released, the baseline before and after. No example-profile note. |
| Binaural | plays the harmonic resonance of the selected words. |

## 2. Quick

Mockups: `quick.html`, `quick_release.html`. Icons: `pages/quick_icons.png`.

| Item | Spec |
|---|---|
| Menu | "Quick" is the first item in the top menu, with the bolt icon (Solar brush), lined up with every other page's menu and using the same menu animations. |
| Column | one column, 560 wide, centred in the room. |
| Title | the bolt, 28 px, then "Quick Release" 28 px weight 500. No "What do you want to release?". |
| Text box | 168 tall, placeholder "Describe what is troubling you.", the Insight plate fill and edge, radius 20, NO glow (no outer ring, no drop shadow). |
| Audiobook, Binaural | two black pills, 48 tall, both ON when the page opens. Audiobook icon: an open book with its voice rising from the spine. Binaural icon: two tones a little apart. Path data is in `mockups/quick.html`. |
| Binaural | plays the frequency of the words the person types. |
| Patterns | the Imprints slider: blue fill #2F6E92 on a rgba(27,23,20,.12) rail, white knob with a blue ring, hash ticks 2 x 8, the active tick blue, the value in a white box. Three stops only, 25, 50, 100, evenly spaced. Starts on 100. |
| Generate session | full-width black pill, 52 tall, "Generate session" and an arrow. It opens the Release pop-up over the page. |
| Removed | "Review session", "100 patterns available". |

## 5. Body

Mockup: `body.html`.

| Item | Spec |
|---|---|
| Frame | the Field's frame and menu, the Insight panel on the right. |
| Left rail | field views at the top (Energy body, Auric field, Toroidal field), overlays in the Field's order with Masks last, then Front and Back body parts. |
| On state | black when on, like the Field. |
| Charge pill | at the lower right of the part, in the part's flow colour. |
| Figure | outline 2 px heavier in blue-grey #4B5A69; the fill inside the outline 12% darker; nerves and seats unchanged. Two panels with a divider and the seats on it; one panel centres the front, the seats far right. |

## Rules that apply to every page

- Every number shown is real. If the page cannot compute it, it says so or the element is removed.
- A real number earns its place only if the owner asked to see it.
- Every icon or label has its meaning on hover.
- Spacing even everywhere; nothing flush against its neighbour.
- No em dashes in this repo.
