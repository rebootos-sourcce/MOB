# MOB Recorder design direction (locked)

Sources, captured 2026-12-25:
- **Primary:** the ATÜNED program interface at `atuned.world/atuned`
  (computed styles and `:root` tokens of the "snow" theme).
- **Family check:** Attention Studio "Prism" look (pure white or black field,
  mode-coded accents, one instrument on stage).
- **Not a source:** the ATÜNED marketing funnel. Do not take anything from it.

Mode: enforcement. Every screen is graded against these rules.

## The family in one line

A white, quiet shell. One dark instrument on stage. Color only where it means
something.

## Anatomy (same in every app of the family)

1. **Snow shell.** Pure white field, warm near-black ink, hairline dividers.
   No shadows, no gradients on the shell.
2. **Pill navigation.** Modes live in one pale track with a sky pill on the
   active mode. Each mode has a small line icon in its own color.
3. **Stage.** The one dark surface on screen. It holds the live instrument:
   here the camera preview, the video player, the waveform and timeline.
4. **Rails.** Left rail is a plain list on white with hairlines and small
   square color chips. Right rail is a soft pale-blue card for status numbers.
5. **Round controls.** Icon buttons are circles with a hairline ring. Text
   buttons are full pills.

## Tokens (use these names in CSS)

```css
:root {
  /* snow shell */
  --bg: #FFFFFF;
  --ink: #1B1714;   --mid: #57504A;   --dim: #6F675F;
  --hair: rgba(27,23,20,.10);   --hair-2: rgba(27,23,20,.16);
  --fill: #E6EBED;   --fill-2: #DCE3E7;   --fill-edge: rgba(20,23,28,.11);

  /* sky: brand, primary action, selection */
  --sky: #2F6E92;   --on-sky: #F4F8FA;
  --nav-track: #EEF5F9;   --nav-pill: #7EB8D4;   --nav-on: #0B1418;
  --rail-a: #F2F7FA;   --rail-b: #DEE8EF;   --rail-edge: #BCD3E0;

  /* stage: the one dark instrument surface */
  --stage: #21272A;   --stage-2: #2B3236;   --well: #0D1014;
  --stage-ink: #EFEDE8;   --stage-mid: rgba(255,255,255,.88);   --stage-dim: rgba(255,255,255,.66);
  --stage-edge: rgba(255,255,255,.09);   --stage-edge-2: rgba(255,255,255,.24);

  /* state */
  --alarm: #D41200;   --alarm-soft: rgba(212,18,0,.12);
  --good: #1F8560;   --bad: #A8413C;   --au: #8A6B24;
  --tip-bg: #1B1714;   --tip-ink: #FFFFFF;   --tip-shadow: 0 10px 24px rgba(20,22,28,.18);

  /* spectrum: bright for chips and on-stage data, deep for text and icons on white */
  --root: #D6524C;   --sacral: #D8924E;   --solar: #DABF6A;   --heart: #5FD5A6;
  --throat: #5EBBDB;   --eye: #7D93E0;   --crown: #A77EDB;
  --root-deep: #9B4B47;   --sacral-deep: #8E6231;   --solar-deep: #7E6C29;   --heart-deep: #2A7A5C;
  --throat-deep: #2C6F88;   --eye-deep: #4C5F9E;   --crown-deep: #6E5490;

  /* MOB modes (bright on stage and chips, deep on white) */
  --m-camera: var(--root);        --m-camera-deep: var(--root-deep);
  --m-edit: var(--solar);         --m-edit-deep: var(--solar-deep);
  --m-production: var(--heart);   --m-production-deep: var(--heart-deep);
  --m-distribution: var(--throat); --m-distribution-deep: var(--throat-deep);

  /* type */
  --sans: 'Onest',system-ui,-apple-system,'Segoe UI',sans-serif;
  --w-light: 400;   --w-text: 450;   --w-nav: 550;   --w-head: 600;

  /* shape and space */
  --r-stage: 20px;   --r: 16px;   --r-tile: 14px;   --r-s: 11px;   --r-xs: 8px;   --r-pill: 999px;
  --g1: 6px;   --g2: 10px;   --g3: 16px;

  /* motion */
  --ease-out: cubic-bezier(.22,1,.36,1);   --ease-move: cubic-bezier(.4,0,.2,1);   --ease-in: cubic-bezier(.4,0,1,1);
  --t-micro: 120ms;   --t-element: 220ms;   --t-surface: 320ms;
}
```

## Rules

1. **Shell is white.** `--bg` with `--ink` text. Dividers are 1px `--hair`.
   Secondary text `--mid`; `--dim` only for small metadata. Nothing lighter
   than `--dim` on white.
2. **One stage.** Exactly one dark surface per screen, `--stage`, radius
   `--r-stage`. Text on it uses the `--stage-*` inks, never below
   `--stage-dim`. Nested wells (video letterbox, waveform bed) use `--well`.
3. **Type.** Onest only. Body 14.5px weight 450. Labels and navigation 13px
   weight 550. Headings 24 to 28px weight 600 with -0.01em tracking. Small
   section labels are 11.5 to 13px in `--mid`, sentence case, not uppercase.
   Numbers use `font-variant-numeric: tabular-nums`.
4. **Sky.** `--sky` is the primary button fill (with `--on-sky` text), links
   and focus rings. Selected navigation is the `--nav-pill` on `--nav-track`
   with `--nav-on` text. No other blue.
5. **Buttons.** Text buttons are pills (`--r-pill`), 9px 17px padding. Primary
   is `--sky`. Secondary pills and icon circles share one look: white with a
   1px `--hair-2` ring and `--ink` text; on stage they are transparent with a
   `--stage-edge-2` ring. `--fill` is for inputs, tags and segmented tracks,
   not buttons.
6. **Inputs.** `--fill-2` field, radius `--r-xs`, 1px `--fill-edge` border,
   2px `--sky` focus ring.
7. **Mode color.** Each mode's line icon uses the mode's color: deep variant
   on white, bright variant on stage. Small square chips are always the bright
   variant, on white and on stage, as in ATÜNED's Flow rails. Mode color is
   never a background for a whole panel on the shell.
8. **Category tiles on stage** may be filled with a bright spectrum color with
   `--well`-dark text (as ATÜNED's challenge tiles). Use only for real
   categories: chapters, clips, platforms.
9. **Alarm.** `--alarm` belongs to live recording only: record button, live
   dot, running timer. Destructive actions use `--bad`.
10. **Rails.** Right rail card is a `--rail-a` to `--rail-b` vertical gradient
    with a 1px `--rail-edge` border and radius `--r`. Stat tiles inside it are
    white, radius `--r-tile`. This is the only gradient in the product.
11. **Tooltips and menus** are `--tip-bg` with `--tip-ink`, radius `--r-s`,
    `--tip-shadow`. This is the only shadow in the product.
12. **Icons** are line icons, 1.5px stroke, no fill, no emoji.
13. **Motion.** Hover and press `--t-micro`; state changes `--t-element` with
    `--ease-out`; panels `--t-surface`. Respect `prefers-reduced-motion`.
14. **Form follows function.** Any border, glow or gradient that does not carry
    state, data or affordance is removed.

## Phase color

The work runs left to right, and its color runs with it: red (hardest), then
yellow, green and blue.

| Phase | Lanes | Color |
| --- | --- | --- |
| Pre-production | Vision, Arc, Route, Idea, Setup | `--root` |
| Production | Capture, Edit, Clips, Package, Images | `--solar` |
| Deploy | Schedule, Review, Publish | `--heart` |
| Feedback | Reply, Learn | `--throat` |

A lane takes its phase's color. Deep variant for text and icons on white,
bright for chips, underlines and bars. In the browser build this replaces the
per-mode icon color of rule 7. `--alarm` is a stronger red than `--root` and
stays reserved for the record button, the live dot and Stop.

## Applying it to the recorder

- **Control panel:** white shell. The four modes become the pill navigation.
  The camera preview, the Edit player and waveform, and the upload progress
  view sit on the stage.
- **Camera bubble and recording bar:** floating surfaces. Use `--stage` with
  `--stage-ink`, and `--alarm` only while recording.
- **Recorded video is never tinted.** The look applies to the app chrome, not
  to the composited output.

## Fonts in the app

The app is offline. Do not load fonts from the network. Use the `--sans` stack;
it falls back to the system face when Onest is not installed. Bundling the Onest
font files is a separate, later decision.
