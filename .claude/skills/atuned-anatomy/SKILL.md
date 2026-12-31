---
name: atuned-anatomy
description: How to make the 108 somatic address positions (54 per side) and their nerve/plexus names anatomically precise, sourced and cited rather than eyeballed, and how to trace real nerve paths between them. Load before touching atuned_src/engine/data/figure.js (ANAT), atuned_src/engine/data/nodes.js's address nerve names, atuned_src/ui/map.js's BMPROP table, or any task scoped to body-map anatomical accuracy.
---

# Anatomical precision for the 108 addresses

This exists because the current table is not anatomically precise and the
project's own audits already proved it, address by address. This file is the
method for fixing that without inventing a second, competing set of rules,
and the running log of what real source material has confirmed so far.

## Where the 108 actually stand today. Read this before assuming anything is settled.

`atuned_src/engine/data/figure.js` is `ANAT`, the engine's trusted placement
table. Of the 108 somatic addresses:

    some have a derived coordinate: from real brain-atlas centroids
         (figure.js `h:`, Harvard-Oxford/Juelich/Neuromorphometrics, the
         "second anatomy pass" BQ), from vertebral spine levels (`v:`,
         sourced in BI3a/BI3c), and from the two reference charts the owner
         sent 26 September (`f:`, figure.js:62-67, re-derived from the charts
         by tests/anatomy.js on every gates-fast run in CI, and by hand by
         proto/anatomy-ref/measure.js against a real page; either one fails
         if a row has drifted. BUILD.sh runs neither: this file used to say
         measure.js "fails the build", and it never did). One more, 108
         (Restless, which named the Ascension Column until 12 December), is
         explicitly filed with no anatomy at all (`at:'crown'`).
    some have NO derived coordinate. They live only in
         atuned_src/ui/map.js as BMPROP, hand-researched estimates from
         standard anatomy, never measured, which the comment there calls
         "the older and more cautious claim," kept out of ANAT on purpose.
         Moving a BMPROP row into ANAT is a ruling (it means trusting the
         estimate as measured fact), never a mechanical port.

The counts are not typed here. This block said 80, 28 and 6, and they went
stale when address 16 moved into ANAT on 12 November. `node tests/anatomy.js`
prints them on every run (its group 2), and says in the same place that the
BMPROP ones are estimated and not measured.

Ruled 26 September (figure.js:38-46): "place everything as close as it can,
precision but feel, roughly the right spot," and a plexus branches, so more
than one address may share one real place. That ruling is why today's table
is allowed to be approximate. This file's job is to replace "roughly" with
"sourced," not to overturn the ruling that a shared place is fine.

**The nerve NAMES are a separate, worse problem than the coordinates.**
`atuned_src/engine/data/nodes.js`: every one of the 108 somatic rows had a
non-null `n` (a specific nerve/plexus name) beside its seat label `b`, until
99 and 108 took `null` on 12 December (the log below). Three
regional audits (TASKS.md, BI3a addresses 49-75, BI3b addresses 76-108,
BI3c addresses 1-48) checked every one of those 108 names against real
anatomical reference identifiers (UBERON, FMA, SNOMED CT, an NIH atlas) and
found:

    14    name no real structure at all (one more, 108, isn't anatomy in
          any sense — found only on meditation pages)
    ~20   are real but ambiguous between two or more structures
    16    Root/Sacral addresses sit on only 7 real distinct structures
          (heavy duplication)
    3     exact duplicate pairs in Heart/Throat, plus 9 nested relationships
    5/33  of the HEAD addresses are actually nerves; the rest are brain
          tissue, one a vein, one nothing, though the table's own header
          claims every address sits "at a named plexus or nerve"

Three of the product's seven seat definitions are themselves anatomically
self-contradicted (Root, Throat, Crown), not just individual rows inside
them — the deeper problem sits above the row level. Full detail,
address by address: TASKS.md, search `BI3a`, `BI3b`, `BI3c`. Seven open
owner decisions are logged there too (Q1-Q7) and are not re-litigated here;
this file is the sourcing method, not the ruling on what to rename, split,
or merge.

**Known trap:** `proto/body-map-spec/gen.js:56-61` — `HEADY` (front-to-back
head depth) was computed once by the atlas pass and then dropped; the
engine kept only 2 of the 3 coordinates that pass produced. Check before
assuming a head placement is using everything that was actually measured.

## The method: landmark + proportion, not a pixel

The real precedent for "put a precise point on a flat body drawing" is not
a general anatomy atlas alone — it's how acupuncture point atlases solve
the exact same problem at a similar scale (WHO Standard Acupuncture Point
Locations, ~361 bilateral points). Their method, and the one this project
uses from here on:

1. **A fixed bony landmark** you can always find (a joint, a process, a
   named bone edge), never a screen pixel.
2. **A proportional measurement** from that landmark (a fraction of the
   distance to a second landmark), never an absolute unit — this is what
   makes a point reproducible on a figure of any proportions.
3. **A citation**: which real source, which plate or page, says so.

This is also the mechanism `proto/anatomy-ref/measure.js` and `tests/anatomy.js`
(which shares its geometry, `proto/anatomy-ref/derive.js`) enforce for the `f:`
rows: they re-derive the figure coordinate from the source chart, and the
second does it on every gates-fast run. Any new source added under this skill should be
checkable the same way: a human (or a gate) can trace a row back to the
page and landmark it came from.

**Nerve paths between addresses are a separate, harder step.** A straight
line between two addresses is wrong; real nerves curve along a known
course. A dermatome/nerve-distribution chart shows a nerve's TERRITORY, not
its physical path — don't conflate the two. Tracing a real path needs a
small number of guide points along the actual route, taken from the same
source as the endpoints, drawn as a curve.

## Four resolution tiers. Pick one before starting a pass, name which tier a change is in.

    1  Eyeball        (BMPROP, whose rows are this tier; empty since 30
                       November, and tests/anatomy.js group 2 prints how
                       many it holds). Free. Not defensible if challenged.
    2  Landmark-sourced   Every point gets a named bony landmark, a
                       measured fraction, and a citation to a real atlas
                       page. Cheap (labor only). Makes every point
                       defensible. THIS IS THE BASELINE — start here.
    3  Cross-checked  Tier 2, plus each point checked against a second
                       independent source (e.g. a dermatome chart), to
                       catch cases where the simple proportional rule
                       breaks on real anatomical variation.
    4  Clinically reviewed   A licensed medical illustrator or anatomist
                       signs off on the finished set. Real cost, real time.
                       Budget this for only the handful of points most
                       likely to be shown to a clinician or challenged
                       publicly — never all 108 by default.

## The six passes

    1  Inventory        one list of all 108: current name, current
                         coordinate status (ANAT vs BMPROP vs neither),
                         flagged wrong/ambiguous/duplicate per the audits
                         above. Mostly already done; keep it current.
    2  Atlas lookup      by region (head/neck, shoulder/arm, trunk,
                         abdomen/pelvis, leg — the book's own chapter
                         split). For each address: real plate, landmark,
                         proportional position, citation.
    3  Convert to our    turn each landmark into x,y on OUR figure's own
       figure            proportions (extend gen.js's h/v/f mechanism with
                         a new sourced type; never hand-type a pixel).
    4  Render and check  draw every updated point on our real front/back
                         figure, compare side by side against the atlas
                         plate. Catches points outside the body outline,
                         wrong left/right mirroring, wrong overlaps.
    5  Second-source     recheck each point against an independent source
       cross-check       (tier 3). Skip only where you've deliberately
                         chosen to stay at tier 2 for that address.
    6  Nerve paths       once points are solid, trace the real curved path
                         between addresses sharing a nerve trunk, from the
                         same source as the endpoints.

Six passes, five of them labor-only. That lands at tier 2-3. Tier 4 is a
seventh, optional pass, budgeted narrowly if at all.

## Source material log

A running record of what's been confirmed from real sources, so the next
session doesn't re-ask the same question or re-derive what's already found.

**Color Atlas of Anatomy, Rohen/Yokochi/Lütjen-Drecoll, 7th edition**
(Lippincott Williams & Wilkins / Wolters Kluwer, 2011; ISBN 9781582558561).
Real, cadaver-photograph-based, 1,211 figures. Owned by Lance (Google
Drive), copyrighted — use it to extract FACTS for our own coordinates,
never copy its images, captions or text into this repo.

**Head, neck and trunk, book p.1-256, fully indexed (2026-11-07, parts
01-03).** Deduplicated findings, by address region this project uses:

    p.31, 33-34   all 12 cranial nerves tabulated by their real skull
                  exit foramen (optic canal, superior orbital fissure,
                  foramen rotundum/ovale, internal acoustic meatus,
                  jugular foramen, hypoglossal canal) -- the single best
                  landmark-keyed reference for correcting Crown/3rd Eye,
                  whose own audit (TASKS.md BI3b) found only 5 of 33 head
                  addresses are actually nerves and the rest are brain
                  tissue wrongly claimed as "a named plexus or nerve."
                  Ten of the twelve cranial nerves attach at the
                  brainstem, confirmed here, none at the crown -- this
                  atlas plate is the citation that finding needed.
    p.77-78       parotid plexus (facial nerve CN VII branches)
    p.126         tympanic plexus
    p.165         pharyngeal plexus
    p.170-186     cervical and brachial plexus, built up over several
                  plates to the richest single plexus plate in the whole
                  book at p.186 (roots, cords, median/ulnar/
                  musculocutaneous/thoracodorsal/long thoracic/
                  suprascapular nerves), plus the sympathetic chain's
                  stellate ganglion (p.185), ansa cervicalis (p.182),
                  and two named SURFACE landmarks worth using directly:
                  Erb's point (p.178) and the punctum nervosum (p.77,
                  242), both already named points on skin, not
                  dissection-only.
    p.205         "Head's zones" -- a true dermatome/referred-pain map,
                  torso segments C3-L2 on a skin silhouette
    p.216-217     intercostal and thoraco-abdominal nerve roots
                  (iliohypogastric L1, ilioinguinal L1, genitofemoral
                  L1-L2) given as a clean root-level table, PLUS the
                  atlas's own named surface reference lines (sternal,
                  midclavicular, axillary lines; the transpyloric plane)
                  -- exactly the landmark set the Root/Sacral/Solar
                  addresses need, and those three seats are the ones
                  TASKS.md (BI3c) found most duplicated and worst defined
    p.226-242     back and nuchal region: cluneal nerves (L1-S3,
                  landmarked to the iliac crest and coccyx), the
                  suboccipital triangle (p.237, the key C1 deep landmark)

Found as real plates, not just named in text: cervical, brachial, parotid,
pharyngeal, tympanic and dental/alveolar plexuses, plus the solar/celiac
plexus dissected at p.18 (not a dedicated plate, but real and labeled).
**Not yet confirmed anywhere read: a dedicated cardiac plexus plate** --
only individual cardiac branches/nerves are named in this range. Worth
flagging if a Heart-seat address specifically needs it.

**The two plates this file originally existed to find are now both
confirmed, read, and cited** (2026-11-07, "Atlas_Retry_Part_5/6/7"):

**Brachial Plexus — book p.413** (`Atlas_Retry_Part_5.pdf`, PDF-internal
page 67; that file's printed range is 386-436, upper limb). Real cadaver
dissection, clavicle and pectoral muscles partly removed: roots C5-T1,
posterior/lateral/medial cords, and every terminal nerve (axillary,
musculocutaneous, median, radial, ulnar) traced out, paired with a
schematic that color-codes each cord against the scalenes/first
rib/clavicle. Surrounding plates worth citing by address: p.399
(radial/median/musculocutaneous/ulnar branch schematics), p.400
(cutaneous-nerve-territory map of the whole arm, roots C4-T1 labeled
directly on it), p.408-409 (the quadrangular and triangular spaces — the
atlas's own named surgical landmarks for the axillary and radial nerves
against teres major/minor and the triceps heads), p.416-418 (four
successive depth layers at the elbow, landmarked off the medial
epicondyle), p.431 (true axial cross-sections of the elbow and
mid-forearm, each paired with its own MRI slice — the single best depth
reference in the file).

**Lumbosacral Plexus — book p.470-475** (`Atlas_Retry_Part_6.pdf`,
PDF-internal pages 34-39; that file's printed range is 437-486, lower
limb only, no upper-limb content). p.470 is the schematic overview
(lumbar plexus L1-L4, sacral plexus L4-S4, pudendal plexus S2-S4,
bracketed together as the lumbosacral plexus). p.471 is the real
dissection, landmarked off the sacral promontory and pubic bone. p.475
("Spinal Cord and Lumbar Plexus") landmarks the plexus origin against the
posterior abdominal wall and gives a companion segmental-level schematic.
p.476-477 ("Surface Anatomy of the Lower Limb") pair a real intact-leg
surface photo with a dermatome map, landmarked off the iliac crest,
popliteal fossa, malleoli and patella — exactly the surface/landmark
pairing this skill's method calls for.

**The clearest worked example of this skill's own method, already in the
book — book p.482 (Gluteal Region).** The atlas draws the method itself:
a triangle between the posterior superior iliac spine, the greater
trochanter, and the ischial tuberosity, then states in its own words
where the sciatic nerve crosses it — "between the middle and posterior
third" of the tuberosity-to-trochanter line. That is a bony landmark plus
a proportional fraction, cited to a real plate, with nothing invented.
Use this plate as the template for how every other address's citation
should read.

Delivered in 7 files total, 2026-11-07 ("Part one" = `Anatomy_Atlas_90pg_01/02/03.pdf`,
fully indexed through book p.256; "retry" batch = `Atlas_Retry_Part_5/6/7.pdf`,
covering book p.347-532, including the index). All real PDFs, read
directly with the Read tool's `pages` parameter (max 20 pages/request).
Still not delivered: book p.~257-346 (the gap between the two batches --
likely thorax/abdomen viscera, not nerve-plexus territory based on the
chapter order either side of it, but unconfirmed; this is also the most
likely place a dedicated cardiac plexus plate would sit, which nothing
read so far has confirmed). A Drive-hosted copy of
the whole book exists but can't be pulled whole through this project's
Drive access: download caps at 10MB against this book's 43MB, and the
text-extraction tool truncates partway through (stopped at its own page
199 of ~520, not a fixed book boundary) — the direct file uploads above
are the real working channel, not the Drive copy.

**Used, 2026-11-12: four names corrected, one address placed.** Read
directly off the PDFs (text layer, plus the plate images for p.233 and
p.471): p.137 labels the optic radiation between the lateral geniculate
body and the visual cortex (85, was "Cortical Visual Pathway"); p.233's
adult median section puts the conus medullaris at L1, with p.230 and p.475
showing it (16, was "Spinal Cord Base", and moved from BMPROP into ANAT as
`v:[[20,0]]`); p.471 labels the lumbosacral trunk running past the sacral
promontory into the sacral plexus (28, was "Lumbar-Sacral Overlap");
p.214 and p.216 label the thoraco-abdominal nerves and their anterior
cutaneous branches, p.217 the epigastric region (46, was "Epigastric
Branches"). p.470 confirms ANAT's lumbar plexus level, L1 to L4. Not found
in any page read: the nerve to levator ani (12), the nerve to subclavius
(74), a stated vertebral span for the cauda equina (8). `measure.js`
re-derives only `f:` rows; nothing yet holds a `v:` row to its page.

**Used, 2026-11-13: one more name corrected, no address placed.** 56 was
"Costal Branches" (BI3a: no nerve has that name; the lateral costal branch
is an artery). p.207 (thoracic wall, anterior aspect, item 22) and p.214
(items 18 and 32) label the lateral cutaneous branches of the intercostal
nerves on the side of the chest, and p.400 draws their skin territory. That
is the single candidate BI3a gave and the structure 56's own ANAT row
(Apalapa) already drew, so only `n` moved. Every remaining BMPROP row was
checked for a sourced placement and none closed on the delivered pages:
the solar rows (35, 40, 41, 42, 47, 48) and 52 sit on book p.257-346,
the gap still not delivered (the index puts the mesenteric vessels at
p.302-308); every bilateral torso row (15, 23, 27, 57, 72, and others)
needs a distance from the midline, which `v:` takes in typed figure units,
the very thing this method forbids; 10 and 20 sit on the thigh, where no
sourced type reaches yet; 8 still has no stated vertebral span (p.230,
p.232 and p.233 label it but give no level for its lower end).

**Used, 2026-11-18: the table is held by a gate, nothing placed or renamed.**
`node tests/anatomy.js` (headless, in gates-fast) checks that every somatic
address is placed once, lies inside the body outline, mirrors where it is a
pair, is named, and that every `f:` row re-derives from its charts. On the
tree at `c2bf52a2` it found no mis-typed number and no address missing from
every table, so it changed no data. It holds one finding open, as an expected
red with a ceiling in `tests/floors.json`: the two spine rulers (ANATSPINE,
which places addresses, and BMSPINE in map.js, which the pain lines enter the
spine by) give different heights for the same vertebra at every level
BMSPINE names. Which is right is the owner's and the anatomy's call, and
either move shifts rows on screen. It also prints, read off the run, how many
addresses have no derived coordinate and that the BMPROP ones are estimated
from standard anatomy, never measured. Still true after it: nothing holds a
`v:` row to its page.

**Used, 2026-11-21: the gap pages confirmed, 1 position placed, 4 names
corrected, 1 real block found and named for the owner.** Most of the gap
this file named, book p.257-346, is delivered and read:
`Anatomy_Atlas_Lite_Part_2.pdf`, in Lance's Drive alongside the parts
already logged above, 183 pages, PDF pages 184-366, printed 170-352 (text
layer confirmed against its own page headers). Downloaded, run through
`pdftotext -layout`, and searched page by page; every citation below is
checked against that extracted text, not a snippet. `Anatomy_Atlas_Lite_
Part_1.pdf` and `Anatomy_Atlas_Lite_Part_3.pdf` also exist in the same
Drive folder (confirmed by a `search_files` listing only, neither opened
this session) and are worth reading next: Part 1 likely duplicates the
already-indexed p.1-183, and Part 3 (6.3MB) likely continues past printed
p.352, which would close whatever of the p.257-346 gap is not covered by
Part 2's 170-352. Confirmed real on Part 2: p.279 ("Posterior Mediastinum")
labels the hepatic plexus and the splenic plexus directly on the same
schematic as the celiac plexus and the greater splanchnic nerve; p.207 and
p.214 label the lateral and medial pectoral nerves; p.322 and p.346 show
the cauda equina's own span, from just below the conus medullaris (already
address 16, at L1) to the sacral promontory; p.328 ("Kidney: Arteries," a
schematic) labels the superior mesenteric artery beside the body of the
first lumbar vertebra.

Address 8 (Cauda Equina) moved from BMPROP into ANAT, `v:[[23,0]]`, the
midpoint of that real span, cited to p.322 and p.346.

Four names corrected in nodes.js, each matching BMPROP's own prior
research and the atlas's current term: 47 (was "Vagus-Liver Plexus", no
such structure) to Hepatic Branches of the Anterior Vagal Trunk, p.327 and
p.335; 48 (was "Hepatic Nerve") to Hepatic Plexus, p.279; 52 (was "Thoracic
Plexus", NOSTRUCT's own near candidate) to Thoracic Aortic Plexus; 60 (was
"Anterior Thoracic Roots", the retired name) to Pectoral Nerves, p.207 and
p.214. 48 and 60 were not in NOSTRUCT (research.js), since neither names
"no real structure at all", so a new small list, OLDNAME, was added beside
it for a real structure under a retired name, the bucket BI3a and BI3c's
own summary counts already named without listing which rows.

**One real block found, not a guess: address 40 cannot move into ANAT
without either a false merge or a guessed level.** The superior mesenteric
plexus (40) is sourced to the same level as 16, L1 on the midline (p.328),
and `v:` has no front-to-back axis, so the two land on one point and
`tests/anatomy.js` (group 5) correctly refuses it: 16 and 40 are not one
structure, so research.js cannot say they share a place, and typing 40 a
half level off either direction would be exactly the guessed pixel this
method forbids. Left in BMPROP with the real citation. **This is the
owner's call named in figure.js and map.js**: give the figure a depth
axis (the same fix `HEADY`, the known trap above, already needs for the
head), or rule that two different structures sharing a vertebral level may
share a point the way a shared plexus already does.

Still not placed, and why, read off `tests/anatomy.js` group 2 and the
BMPROP comments in `atuned_src/ui/map.js`: 35, 41, 42 (real plexuses, real
region confirmed on p.279/p.328/p.329, no surface landmark found yet to
give a lateral fraction); 10, 20 (the thigh, no sourced type reaches
there); 7, 15, 23, 25, 27, 31, 34, 37, 46, 51, 57, 61, 68, 70, 72, 74
(bilateral rows needing a real distance from the midline, which `v:`
cannot take without a typed guess); the 4-address cervical group named
below needs a calibrated cervical ruler first.

**The spine ruler has no cervical calibration, and extending it by
extrapolation is not sourcing it.** `ANATSPINE` (figure.js) starts at
level 11.5 (Heart, T4 to T5); `spine()` will still return a number for any
lower level by continuing that same slope backward, which is not a
measurement, it is arithmetic past the end of the ruler. Checked this
session: `spine(4)` (phrenic nerve, C3 to C5, address 57) returns 21.42,
below this figure's own neck-base line (19.07, `proto/body-map-spec/gen.js`
`regionOf`), which would draw a cervical nerve in the upper chest. `map.js`
already carries a second ruler, `BMSPINE`, with real cervical points (C1,
C7), used today only for where a pain line enters the spine; `tests/
anatomy.js` group 9 already holds the two rulers to each other as an
expected, named-open disagreement, not a bug either ruler report can fix
alone. This is why 57, 68, 70, 72 and 74 (phrenic, pharyngeal,
glossopharyngeal, cervical ganglia, nerve to subclavius) stay in BMPROP:
giving `ANATSPINE` a real cervical point is the same owner's call group 9
already names, and extending it here without that call would draw a
guess, not a sourced position.

**Used, later 21 November: the owner ruled, and eight addresses moved into
ANAT.** His words: "place the plexus and the nerves where they're supposed
to be, and we'll figure out what words go there... We have no blockers."
Placement and naming are split from here on: an address with any real
landmark is placed, and its name stays his call. What moved, each cited in
figure.js beside its row:

    ANATSPINE   two neck knots read off BMSPINE, C1 at 13 and C7 at 19,
                prepended. Every level at T4 or below reads the same
                segment it always did, so nothing already placed moved.
                tests/anatomy.js group 7 now accepts a knot at a seat
                height OR on BMSPINE's own label for that level, and
                research.js RULER carries the two. Group 9's held gap
                closes at C1 and C7 and stays open below.
    70          C2, the angle of the jaw (p.31, p.33-34)
    68          C2 to C3, the pharyngeal plexus (p.165)
    72          C4.5, the chain from the superior ganglion to the stellate (p.185)
    74          T1, the first rib where the subclavius rises (p.413; the
                nerve itself is still unlabelled on every page read)
    57          T4 to T5, down the sides of the pericardium
    23          S3, the middle of S2 to S4 (p.470)
    46          T9, the xiphisternal joint (p.214, p.216, p.217)
    40          L1, one unit to the person's left, on the aorta (p.328).
                A team pick open to his correction: the other real option
                was a false merge onto 16's point.

Every offset from the midline on these rows is BMPROP's own, carried over
unchanged from the prototype he approved (FW, 27 September), because `v:`
takes a typed offset and no page read gives one. That is said at each row.
Still in BMPROP after this, read off group 2: the rows with no level or
landmark on any page read (the thigh, the visceral plexuses with no
vertical landmark, the thoracic vagus).

**Used, 29 November: BMPROP down to the rows no page reaches, and the
ambiguous names a page settles.** Read off parts pulled from the same Drive
folder (`16MeAJTOyeorPc7ACw6QXv_XyFBaOFJSI`) with the Drive connector's
`download_file_content`, which saves the PDF to disk rather than into the
conversation, then `pdftotext -layout` and `pdftoppm` for the plates. Each
part has its own offset, so "about 14 pages ahead" below is not a rule. These
are checked against each page's own printed number and title:

    Anatomy_Atlas_90pg_02.pdf    printed = file page + 76    (p.77 to 166)
    Anatomy_Atlas_90pg_03.pdf    printed = file page + 166   (p.167 to 256)
    Anatomy_Atlas_Lite_Part_2    printed = file page + 169   (p.170 to 352)
    Anatomy_Atlas_Lite_Part_3    printed = file page + 352   (p.353 on)
    Atlas_Retry_Part_6.pdf       printed = file page + 436   (p.437 to 486)
    Atlas_Retry_Part_7.pdf       the index, S to Z only, 8 pages

Lite Part 3 is read now and is not a duplicate: it opens at p.353, the male
and female pelvis (p.353 to 365), and runs on into the limbs. The index puts
the sympathetic trunk at p.279 ff, 327, 333 to 335 and 471 f.

The torso pages that carry the most, worth reaching for first:

    p.278   posterior mediastinum, and a schematic that prints levels in
            words: the oesophagus narrows "at the level of the cricoid",
            "of the aortic arch" and "of the diaphragm". Item 5, the
            pulmonary branches at the tracheal bifurcation (6).
    p.280   greater splanchnic nerve (12) on the thoracic vertebrae, the
            sympathetic ganglia (2, 3). The ribs are not numbered.
    p.325   a horizontal CT printed "at the level of 12th thoracic vertebra",
            carrying the pancreas, the superior mesenteric artery and the
            aorta. Item 16, the splenic artery, is on the photograph above
            it and not on the CT: check which picture a label sits on.
    p.327   the splanchnic nerves through the lumbar part of the diaphragm
            (4, 5) into the celiac ganglion (7). Its L2 label (22) is on the
            X-ray, not the dissection.
    p.334   the autonomic schematic: lesser (32), lumbar (33) and sacral (34)
            splanchnic nerves, inferior hypogastric plexus (35), ganglion
            impar (38), the three cervical ganglia (27, 29, 30). p.335's
            legend is shared with this page.
    p.335   the retroperitoneal dissection: lumbar sympathetic trunks (45,
            60) below the position of the twelfth rib (56), the iliac crest
            (48), the superior hypogastric plexus (13).
    p.471   the sympathetic trunk (18) past the body of L4 (14) to the
            promontory (17).
    p.472   a sagittal bone photograph labelling T12, L1, L3, L5, the
            promontory, the coccyx and the anterior superior iliac spine, the
            spine level with the promontory; and a schematic with each
            nerve's roots printed (iliohypogastric Th12 and L1, and so on).

Placed in ANAT, each cited at its row in figure.js: 15 (L3, the middle of the
lumbar trunk), 34 (the middle of its course, 15.5), 37 (T12), 41 and 48 (the
celiac level, the artery each leaves from), 42 (T12, p.325), 47 (T10), 35
(L2), 52 (the middle of the descending aorta), 51 (between the aortic arch
and the diaphragm), 61 (T4 to T5), 60 (the second rib at T2, the way 74 reads
the first at T1), 7 (the anterior superior iliac spine, L5 to S1), 27 (in
front of the sacrum), and 31 onto Vitapa's chart point beside 18, through the
superficial ring (p.218, p.220). Offsets are BMPROP's own, as on 21 November.
Where a level is a convention and not printed (T10 for the oesophageal
opening, L3 for the inferior mesenteric artery, the n-th rib at Tn), the row
says so.

Still in BMPROP, and why: 10 and 20, the obturator nerve into the thigh,
whose landmark (the canal under the pubic bone, p.365, p.471) is below the
spine ruler's last knot, and nothing sourced reaches the thigh; and 25, the
uterovaginal plexus, which no page read labels (p.359 draws the uterus with
the superior hypogastric plexus only). The thigh needs a sourced type of its
own, the way the head has h:, before 10 and 20 can move.

Renamed, each cited after its row in nodes.js and listed in research.js
(AMBIG for a real name that meant two or more, OLDNAME, NOSTRUCT): 7
Iliohypogastric Nerve, 31 Ilio-inguinal Nerve, 22 Superior Hypogastric
Plexus, 50 Dorsal Rami of Thoracic Nerves (p.226), 59 Thoracic Sympathetic
Ganglia, 61 Pulmonary Branches of the Vagus Nerve, 68 Pharyngeal Plexus
(p.165), 72 Cervical Sympathetic Ganglia, 84 Greater Occipital Nerve (p.77,
p.81, p.85), 9 Inferior Gluteal Nerve (p.483), 11 Perineal Nerve (p.471;
p.484 item 2 is the other perineal branch), 62 Middle Cervical Cardiac Nerve
(p.162, "great cardiac" was its older name), 27 Sacral Splanchnic Nerves
(p.334).

**A trap found: canon.json carries some nerve names.** 29, 37 and 40 have a
page (the inferior hypogastric ganglia, p.335; the lesser splanchnic nerve,
p.327 and p.334; the superior mesenteric plexus, p.328 and p.335), were
renamed, and `tests/engine.js` group RG failed: they are amplifiers, and
`vendor/reboot-os/canon.json` writes each amplifier's nerve beside it, which
`regDiff` holds NODES to. Held back, names unchanged, the reason in the
nodes.js header. Before renaming any address, run
`grep -n '"<old name>"' vendor/reboot-os/canon.json`; a hit means the rename
goes into Reboot-OS's canon first and arrives here with the next vendored copy.

**Used, 30 November: BMPROP empty, five more names, three left and why.**
The owner's word that day: finish the nerves, plexuses and positions now, and
treat any mismatch with the fetter layer as QA afterward. Parts read, each
offset checked against a printed page head, not assumed:

    Anatomy_Atlas_Lite_Part_3    printed = file page + 352   (p.353 to 532,
                                 and it carries the whole index from p.517)
    Anatomy_Atlas_90pg_02.pdf    printed = file page + 76    (as logged)
    Atlas_Retry_Part_6.pdf       printed = file page + 436   (as logged)

Lite Part 3 is the lower limb as well as the pelvis, so the thigh is
delivered: p.479 to 481 (the thigh, anterior), with the obturator nerve's two
branches at p.481 items 27 and 28.

    10, 20  the obturator nerve, placed at the obturator canal by landmark
            and proportion. p.444 is the pelvis from in front with both
            anterior superior iliac spines (5), the promontory (4) and the
            canal (16) on one photograph; read at 300 dpi, the canal is
            0.537 of the spine to spine half width out (0.571 off the pubic
            arch) and 0.732 of it below the spines. Carried onto the figure
            through 7's spines (L5 to S1, p.472) and 7's 5.8 offset, BMPROP's
            own: level 28.4, 3.1 out. The skill's method, and the one typed
            number is the one every v: row carries. Reads a little high,
            since the photograph is a tilted pelvis.
    25      the uterovaginal plexus. Not on any plate, and the index (Plexus,
            p.517 on) has none: inferior hypogastric 347, 359, 472, and the
            uterine plexus only as venous, 367. It is the inferior
            hypogastric plexus's part for the uterus, so it stands on 3 and
            26's chart place, as 29 does. research.js INSIDE carries it.

So the old reason, "nothing sourced reaches the thigh", was wrong twice: the
canal is above the tailbone knot on this figure, and a frontal pelvis plate
gives it by proportion. No chart point is the obturator nerve: Lohitaksha is
the femoral triangle (marma-validation item 12) and 112.thigh names no
checked structure, so neither was used.

Renamed, each the team's pick, open to correction, with the page beside the
row in nodes.js: 12 Nerve to Levator Ani (the nerve unlabelled, its muscle on
p.471 item 9 and p.364 item 17, as 74 stands on its muscle); 32 Dorsal Nerve
of the Penis or Clitoris (p.471 item 10, p.364 item 5; the perineal is 11);
71 Internal Branch of the Superior Laryngeal Nerve (p.162 item 8); 90 Stria
Medullaris of Thalamus (p.108 item 14, with the hypothalamic nuclei and the
pineal on one section; p.99 item 17, p.106 item 9); 98 Amygdala (p.107 item
12, p.110, p.111, p.116), moved onto the amygdala end of its old axis row,
(-23.0, -18.1), which is that row's own measured end recovered exactly.

Not renamed, and why. 37: page found, canon.json holds it (above). 99: a real
network, not a non structure; its best single hub, the precuneus, is in no
page and not in the index, and moving 99 there needs a measured centroid; the
two papers that print one were outside this session's network. 108: not
anatomy in any sense (BI3b), nothing to build from. Read off tests/anatomy.js
group 6 on the day: 3 still name no real structure, 37, 99 and 108.

**Used, 6 December: 37 renamed by the canon route, no page newly read.**
37 is now Lesser Splanchnic Nerve, on the pages already logged (p.327 item
5, p.334 item 32). The route the 29 November trap names, run once end to
end: reboot-os `atuned/data/canon.json` first, both places it writes the
nerve (`registers.nodes` and `registers.amplifiers`) and a line in
`meta.amended`, pushed on its own branch; then the same edit in
`vendor/reboot-os/canon.json`, which keeps the copy main's file plus
`complexDeep`; then `node tools/canon-records.js emit` pasted over
`engine/data/canonrec.js`, the new md5 in `CODE_SOURCES`, nodes.js, and
37 in `tests/anatomy.js` PINNED. Two traps met on the way: `CODE_SOURCES`
is single quoted, so an apostrophe breaks the engine at parse; and the
voice gate's serial-to-a-person rule reads "address 37" in that string as
copy. Read off group 6 on the day: 99 and 108 still name no real
structure. 29 and 40 are still held and go the same way.

**Used, 11 December: pass 6 started, the first nerve paths drawn.** The owner
lifted the pause on the Body map ("I want the body map 100% complete").
`atuned_src/engine/data/nervepath.js` holds `NERVEPATH`, real nerves drawn
between the addresses they join, and `NERVEGAP`, the real relationships left
undrawn and why; `tests/nervepath.js` holds both, and prints each path and gap
off the run. A guide point is never a typed coordinate: it is another
address's placed point where the nerve really runs through that structure, or
a vertebral level the atlas prints taken at an offset some address already
carries. Pages read for it, off the text layer of `Anatomy_Atlas_Lite_Part_2`
(printed = file page + 169), `Lite_Part_3` (+352), `90pg_02` (+76) and
`90pg_03` (+166): p.278, 279, 280 (vagus, its pulmonary branches, the
oesophageal plexus, the greater splanchnic nerve, the splenic and hepatic
plexuses), p.327, 334, 335 (the autonomic chain, the splanchnic nerves into the
celiac and aorticorenal ganglia, the vagal trunks), p.413 (brachial plexus,
phrenic on scalenus anterior), p.207, 214, 218 (intercostal, pectoral,
ilio-inguinal at the superficial ring), p.470 to 472 (lumbosacral plexus,
lumbosacral trunk, pudendal nerve, the cone and cauda equina), p.137 (the
visual pathway). The gaps say what each needs: the phrenic waits on 64, whose
chart point sits low and near the midline where the cervical plexus is not.

**Used, 11 December: BI3a's three duplicate pairs resolved, two seat texts
corrected, 99 and 108 still open.** Parts re-read off the Drive folder with
`download_file_content`, then `pdftotext -layout`, each printed page checked
against its own page head: `Anatomy_Atlas_90pg_01.pdf` is printed = file page
- 14 (p.31 is file page 45), and the offsets logged above held for 90pg_02,
90pg_03 and Lite Part 2.

    51  Vagus Nerve -> Esophageal Plexus. p.275 (16), p.276 (15), p.278 (9,
        24), p.279 (16), p.280 (7). Its ANAT row already stood on that
        stretch; nothing moved.
    55  Cardiac Nerve Plexus -> Cervical Cardiac Branches of the Vagus Nerve.
        p.274 (9, 10), p.276 (8, 9). Stays on 49's point, where they end.
        Still no cardiac plexus plate of its own in any page read.
    73  Spinal Accessory Nerve -> Spinal Root of the Accessory Nerve. p.31
        (the foramen magnum), p.67 (16), p.71 (19). Moved off 69's shoulder
        point to `v:[[1,0]]`, C1 on the midline, the ruler's first knot. 69
        could not move: canon.json writes it as an amplifier's nerve.

The rule, the team's pick: addresses may share a place, not a name. research.js
DUP lists the three, tests/anatomy.js group 6b holds them. And the Q4 pick: a
branch and its parent both keep an address when each is a named structure
with its own page; INSIDE records the nesting.

Seat text, held by tests/anatomy.js group 8b: the Crown no longer claims a
cranial plexus, a meeting of the head's nerves or the pineal (FLOWSEAT,
gloss, APC); its nerve line is the cerebral cortex, unpacked by its own
'cortex' gloss term (FLOWSEAT `nk`). The pineal is the 3rd Eye's, the seat
address 80 is filed at. The Throat's level is C2 to C3, where ANAT places its
own pharyngeal plexus (68, p.165), and its spot is the front of the neck, not
the suprasternal notch. Not moved, and why: the Crown's nine misplaced
addresses keep their seat, because a seat is written in canon.json with the
address (canonrec.js carries it), so reseating goes through Reboot-OS's canon
first, the route 37 took. Two traps met: sonification.js SONIFY_NERVE_ROWS
finds ANAT rows by their exact `s`, so an ANAT sentence is identity; and
tests/unpack.js held every seat's nerve line to the word plexus.

Still open, for lack of any real candidate in reach: 99 (the precuneus is
not in Rohen 7e p.1 to 166, only the cuneus at p.137, and no measured
centroid is in this repository) and 108 (not anatomy).

**Used, 11 December: Root, Sacral and Solar (BI3c), no page newly read.**
The Root seat's own line (FLOWSEAT, `engine/data/practice.js`) read the
lumbar plexus, L1 to L4, which stands nearest the Solar marker on this
figure; it names the coccygeal plexus, S4 to Co1, now, where address 6 and
the figure's own Root marker already stood, and where the catalogue's Root
line (catalog.js APC) already said. Sacral's "Hypogastric plexus" is the
superior one (p.335, p.359). `tests/anatomy.js` group 6b holds Root, Sacral
and Solar's lines to one of their own addresses standing nearest their own
marker; the other four seats join when their text is fixed. The rule used
for the duplicate groups, the team's pick: a plexus named twice stands (the
26 September ruling, 3 and 26, 33 and 36), a nerve named twice is split onto
its real parts. Renamed: 10 and 20 the posterior and anterior branches of
the obturator nerve (p.481), 19 the inferior rectal nerve (p.471 item 25),
15 the lumbar sympathetic trunk (p.335, p.471), 35 the abdominal aortic
plexus, 25 the uterovaginal or prostatic plexus (no page; standard
anatomy). research.js gained DUP and ONEBODY. Held: 5, 24 and 30 stand on
21's pelvic splanchnic nerves and no page read labels a real alternative in
their place (vesical plexus, hypogastric nerves, rectal plexus); the
ontology hosts (EBI OLS) were refused by this session's network. No
coordinate moved.

**Used, 12 December: 99 and 108 carry no structure name, the owner's ruling.
No page newly read.** His words, on 99: "It's definitely not default. Remove
default mode network. And knowing better than God is hubris. Change it to
hubris." On 108: "Okay, it's not ascension. Get rid of that forever. Change
endless seeking to restless." Both `n` are `null`, the value the field anchors
already carry, because NOSTRUCT already said neither names one structure.
tests/anatomy.js group 6 allows a null somatic `n` only where NOSTRUCT lists
the address, PINNED holds both at null, and two known bad cases hold the rule
(a null on 16, a real structure, and the old name typed back onto 108). 99's
ANAT row keeps its atlas centroids; only its sentence moved, so it no longer
calls the network one structure. 108 is named Restless. **One trap met:** 99's
new name, Hubris, is already address 89's, and codes.js refuses two addresses
one name (the codes door resolves a name to one address), so 99's `k` was held
for his call. Before renaming any address's `k`, grep NODES for the new name,
not only for the old one. Read off group 6 on the day: 0 still name no real
structure by a false name; 99 and 108 name none.

**Used, 25 December: pass 6 re-read on the plates, three courses corrected,
no gap closed.** The plates, not only the text layer, this time: `pdftoppm`
on the parts downloaded from the Drive folder, offsets as logged (and
`Atlas_Retry_Part_5` is printed = file page + 346, p.413 on file page 67;
p.185 and p.214 sit in `90pg_03`). Corrected: the vagus keeps its neck offset
to the inlet (p.274, p.276, p.278), the sympathetic trunk keeps 72's offset at
T1 (the stellate ganglion, p.185) and T12 (p.334), the pudendal nerve bows out
round the sacrospinous ligament level with the coccyx (p.471, p.482, p.483).
The levels are read off the plates and the first rib convention, and the
offsets are the ones rows already carry, so the courses are placed, not
surveyed. Not traced on any plate seen: the last leg of the anterior vagal
trunk to the liver, and the middle cervical cardiac nerve as a branch of its
own. A guide lights the address it takes its offset from, so it may only name
an address already on its path. Waiting on positions, not pages: 59 stands near
the midline at about T3 (the thoracic ganglia run the length of the chest, and
the splanchnic nerves leave from T5 to T11), 39 stands out at the kidney
(p.335 puts the aorticorenal ganglion at the renal artery by the aorta), 64
stands low (the cervical plexus is C1 to C4, p.413).

**Used, 25 December, second pass: 59, 39 and 64 moved off their chart marks.**
59 to T7 beside the column (p.334 forms the greater splanchnic from about the
fifth to ninth thoracic ganglia, counted on the schematic), 39 to L1 to L2 by
the aorta (p.328, p.335), 64 to C3 (p.183, p.184). No seat or canon change.
Drawn since: the phrenic nerve, the renal plexus (p.335, p.328) and the
thoracic aortic plexus (the aorta's course, p.278, p.325: the plexus itself is
drawn on no page). Still not drawn: the genitofemoral (deep inguinal ring,
p.218, has no relation the figure can use), obturator (pelvic brim), sciatic
and inferior gluteal (greater sciatic foramen: p.482 gives it between the
posterior superior iliac spine and the ischial tuberosity, neither on the
figure), recurrent laryngeal (no distance from the midline), hepatic,
pericardial branch and sacral splanchnics (no third point), the accessory
nerve 73 to 69, pharyngeal branches to 68 and lumbar splanchnics 15 to 44.
Offsets for 34 and 37 are BMPROP's old ones and put both splanchnic nerves
level with or outside the trunk they should run inside.

**Used, 31 December: the Solar points on a grid, the Solar ring moved, no
page newly read.** Heights unmoved. The step out from the midline is 0.7,
about 1.4 cm on this figure, by standard anatomy: no page read gives those
distances, so they are estimates. The Solar ring stood at L2 under words that
said celiac plexus; it stands on the celiac plexus now, and `hy` on its
PMBANDS row keeps the height its pitch is read from. Circles below the collar
draw smaller before they are pushed off their true points (`BMTIGHT`).

*(Extend this log, don't replace it, as more parts arrive or more pages
get confirmed. Cite page numbers as PRINTED in the book, not a PDF file's
own internal page index, which runs about 14 pages ahead of the printed
number once front matter is counted.)*
