# Fonts carried by the app

The app embeds one typeface, as base64 inside `atuned_src/shell/head.html`, so nothing is fetched.

| File | Family | Copyright | Licence |
|---|---|---|---|
| `onest-latin-300-700.woff2` | Onest | 2021 The Onest Project Authors, github.com/simpals/onest | SIL Open Font License 1.1, `OFL-Onest.txt` |

Source: npm package `@fontsource-variable/onest`, version 5.3.2, file `onest-latin-wght-normal.woff2` (latin subset).
Change made: the weight axis was cut from 100 to 900 down to 300 to 700, the weights the app uses, with the fontTools instancer. Glyphs, kerning and the tabular figures (`tnum`) are unchanged.
The licence allows embedding in a product, base64 included, and subsetting. It forbids selling the font on its own. Keep the licence text with any copy of the font file.

Chosen on rule 148, 18 December 2026: Onest everywhere, replacing Inter.
