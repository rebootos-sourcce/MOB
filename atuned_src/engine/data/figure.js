/* ============================================================
   THE ARTWORK.
   The original inlined two ~35KB base64 PNGs. They were made
   external here so they would be cacheable, swappable and
   diffable, and then they were never added. So every load asked
   for two files that have never existed in this repository, got
   two ERR_FILE_NOT_FOUND back, and fell through to the vector
   body, which is what has been on screen the whole time.

   Two failed requests is not nothing. The standing ruling is one
   file with no dependencies and no network, and a build that
   reaches for a neighbour it does not have is not that. It also
   put two 404s in the log of any server this is ever served from,
   which is the kind of noise that hides a real one.

   So the names are empty and the probe below skips an empty name.
   The raster path is kept, because swappable art is still wanted
   and the code for it is written and correct. A host that has the
   files sets these two and everything downstream works unchanged.
   Nothing is requested until one of them is named.

   AND THE DETAILED FIGURE IS NOT WAITING ON THESE, checked 22 November.
   A board line read the empty names as "the Body falls back to a plain
   outline until the detailed front and back art is supplied". It does not.
   The detailed figure was ruled on 27 September, his words, "lock that in
   as our kind of starting point": the front and back nervous system man,
   FW option A, carried as vector data in BMNERVE (ui/map.js) and drawn by
   the canvas map, which is the only figure the Body page shows. The outline
   below stands in for a raster only inside the seven layers' renderer,
   which nothing on the page reaches since round KV. BODY-MAP-SPEC.md
   section 8 also rules raster display art out of the one file on size, so
   no supplied picture is pending for display: anything he supplies now is a
   placement reference (section 6), kept outside the build.
   ============================================================ */
var FIG_FETTER='', FIG_PAIN='';
var FIG_FETTER_AR=0.50395, FIG_PAIN_AR=0.47925;
var ART_OK={};

/* the body outline. clips the address marks, and stands in for the
   raster when it is missing. */
var PMS=0.096960,PMTX=22.3567,PMTY=0.5262;
var BODYPATH='M282 16C283.5 15.8 287.5 15.2 290 16C292.5 16.8 295.5 18.5 297 21C298.5 23.5 299.3 28.2 299 31C298.7 33.8 295.3 36.5 295 38C294.7 39.5 294.5 39.0 297 40C299.5 41.0 306.7 42.5 310 44C313.3 45.5 314.2 46.2 317 49C319.8 51.8 324.5 57.0 327 61C329.5 65.0 331.0 68.0 332 73C333.0 78.0 333.2 86.0 333 91C332.8 96.0 330.5 100.5 331 103C331.5 105.5 335.0 104.0 336 106C337.0 108.0 337.7 110.5 337 115C336.3 119.5 334.0 128.8 332 133C330.0 137.2 327.0 136.2 325 140C323.0 143.8 320.8 149.8 320 156C319.2 162.2 319.5 172.0 320 177C320.5 182.0 320.5 182.5 323 186C325.5 189.5 330.0 194.3 335 198C340.0 201.7 347.3 205.0 353 208C358.7 211.0 363.2 213.8 369 216C374.8 218.2 382.7 219.0 388 221C393.3 223.0 397.3 225.2 401 228C404.7 230.8 407.5 234.5 410 238C412.5 241.5 414.0 243.7 416 249C418.0 254.3 421.2 259.3 422 270C422.8 280.7 420.2 302.5 421 313C421.8 323.5 425.7 323.0 427 333C428.3 343.0 427.8 363.2 429 373C430.2 382.8 431.3 384.8 434 392C436.7 399.2 441.7 401.7 445 416C448.3 430.3 451.5 463.5 454 478C456.5 492.5 457.7 495.7 460 503C462.3 510.3 463.7 516.3 468 522C472.3 527.7 481.0 531.2 486 537C491.0 542.8 494.7 552.0 498 557C501.3 562.0 505.5 564.7 506 567C506.5 569.3 502.7 570.7 501 571C499.3 571.3 498.7 571.3 496 569C493.3 566.7 487.3 559.3 485 557C482.7 554.7 482.8 555.0 482 555C481.2 555.0 478.3 549.2 480 557C481.7 564.8 490.0 593.3 492 602C494.0 610.7 492.3 607.5 492 609C491.7 610.5 490.8 610.7 490 611C489.2 611.3 487.8 611.3 487 611C486.2 610.7 486.3 612.2 485 609C483.7 605.8 480.7 595.8 479 592C477.3 588.2 476.0 586.3 475 586C474.0 585.7 472.7 586.0 473 590C473.3 594.0 476.3 605.0 477 610C477.7 615.0 478.2 618.3 477 620C475.8 621.7 472.2 624.3 470 620C467.8 615.7 465.3 598.7 464 594C462.7 589.3 462.7 592.0 462 592C461.3 592.0 460.2 589.8 460 594C459.8 598.2 461.2 612.8 461 617C460.8 621.2 459.8 618.7 459 619C458.2 619.3 457.0 619.7 456 619C455.0 618.3 454.0 620.0 453 615C452.0 610.0 450.8 593.7 450 589C449.2 584.3 448.8 586.8 448 587C447.2 587.2 445.7 586.8 445 590C444.3 593.2 444.8 603.2 444 606C443.2 608.8 441.0 607.2 440 607C439.0 606.8 438.5 610.3 438 605C437.5 599.7 438.0 584.0 437 575C436.0 566.0 432.5 558.5 432 551C431.5 543.5 435.2 537.5 434 530C432.8 522.5 430.7 518.5 425 506C419.3 493.5 405.2 466.3 400 455C394.8 443.7 396.0 444.7 394 438C392.0 431.3 389.3 423.3 388 415C386.7 406.7 387.8 397.7 386 388C384.2 378.3 378.8 362.5 377 357C375.2 351.5 375.7 355.0 375 355C374.3 355.0 374.3 353.5 373 357C371.7 360.5 368.7 369.2 367 376C365.3 382.8 363.7 391.5 363 398C362.3 404.5 362.3 408.0 363 415C363.7 422.0 366.7 433.2 367 440C367.3 446.8 364.0 447.5 365 456C366.0 464.5 370.3 477.2 373 491C375.7 504.8 379.3 520.7 381 539C382.7 557.3 383.5 581.3 383 601C382.5 620.7 379.5 644.2 378 657C376.5 669.8 376.0 670.0 374 678C372.0 686.0 367.3 692.2 366 705C364.7 717.8 365.0 742.0 366 755C367.0 768.0 370.8 772.7 372 783C373.2 793.3 373.5 807.7 373 817C372.5 826.3 370.5 832.8 369 839C367.5 845.2 366.3 844.8 364 854C361.7 863.2 357.2 883.5 355 894C352.8 904.5 351.7 911.5 351 917C350.3 922.5 350.7 924.3 351 927C351.3 929.7 352.8 929.7 353 933C353.2 936.3 350.7 942.0 352 947C353.3 952.0 356.2 957.2 361 963C365.8 968.8 377.3 977.3 381 982C384.7 986.7 384.5 988.2 383 991C381.5 993.8 374.7 997.7 372 999C369.3 1000.3 368.5 998.5 367 999C365.5 999.5 364.8 1001.8 363 1002C361.2 1002.2 358.5 999.7 356 1000C353.5 1000.3 350.2 1003.5 348 1004C345.8 1004.5 344.3 1003.3 343 1003C341.7 1002.7 342.7 1004.3 340 1002C337.3 999.7 329.3 992.7 327 989C324.7 985.3 327.7 983.2 326 980C324.3 976.8 318.5 973.0 317 970C315.5 967.0 316.5 964.8 317 962C317.5 959.2 319.8 958.2 320 953C320.2 947.8 317.7 936.8 318 931C318.3 925.2 321.3 923.3 322 918C322.7 912.7 322.7 907.0 322 899C321.3 891.0 320.0 880.5 318 870C316.0 859.5 311.7 845.2 310 836C308.3 826.8 307.5 826.7 308 815C308.5 803.3 313.7 780.2 313 766C312.3 751.8 306.2 746.7 304 730C301.8 713.3 302.5 686.3 300 666C297.5 645.7 291.0 622.2 289 608C287.0 593.8 288.5 585.8 288 581C287.5 576.2 286.7 579.0 286 579C285.3 579.0 284.7 575.7 284 581C283.3 586.3 283.3 601.7 282 611C280.7 620.3 277.8 626.8 276 637C274.2 647.2 272.5 656.0 271 672C269.5 688.0 269.0 717.7 267 733C265.0 748.3 260.3 756.3 259 764C257.7 771.7 258.3 772.5 259 779C259.7 785.5 262.3 795.5 263 803C263.7 810.5 263.3 818.0 263 824C262.7 830.0 262.3 832.7 261 839C259.7 845.3 257.0 851.2 255 862C253.0 872.8 249.8 894.3 249 904C248.2 913.7 249.2 915.2 250 920C250.8 924.8 253.8 928.2 254 933C254.2 937.8 250.8 943.2 251 949C251.2 954.8 254.7 964.0 255 968C255.3 972.0 254.5 971.2 253 973C251.5 974.8 247.5 976.2 246 979C244.5 981.8 246.7 986.0 244 990C241.3 994.0 233.3 1000.7 230 1003C226.7 1005.3 225.8 1004.0 224 1004C222.2 1004.0 220.5 1003.7 219 1003C217.5 1002.3 216.0 1000.2 215 1000C214.0 999.8 214.2 1001.7 213 1002C211.8 1002.3 209.3 1002.5 208 1002C206.7 1001.5 206.3 999.5 205 999C203.7 998.5 201.3 999.5 200 999C198.7 998.5 198.0 996.5 197 996C196.0 995.5 195.3 996.8 194 996C192.7 995.2 189.7 993.2 189 991C188.3 988.8 186.3 987.7 190 983C193.7 978.3 206.8 967.5 211 963C215.2 958.5 213.5 958.8 215 956C216.5 953.2 219.5 949.2 220 946C220.5 942.8 217.8 940.2 218 937C218.2 933.8 221.3 934.7 221 927C220.7 919.3 219.7 909.0 216 891C212.3 873.0 201.8 835.8 199 819C196.2 802.2 198.0 800.0 199 790C200.0 780.0 204.0 773.5 205 759C206.0 744.5 206.5 717.7 205 703C203.5 688.3 198.7 687.0 196 671C193.3 655.0 190.0 628.2 189 607C188.0 585.8 188.3 563.8 190 544C191.7 524.2 196.3 501.7 199 488C201.7 474.3 205.0 471.0 206 462C207.0 453.0 204.5 443.0 205 434C205.5 425.0 208.7 415.7 209 408C209.3 400.3 208.7 396.5 207 388C205.3 379.5 200.7 362.5 199 357C197.3 351.5 197.7 355.0 197 355C196.3 355.0 196.7 352.5 195 357C193.3 361.5 189.0 372.0 187 382C185.0 392.0 184.8 406.8 183 417C181.2 427.2 178.7 435.0 176 443C173.3 451.0 171.5 455.5 167 465C162.5 474.5 153.8 489.5 149 500C144.2 510.5 139.7 518.5 138 528C136.3 537.5 139.5 549.5 139 557C138.5 564.5 135.7 566.7 135 573C134.3 579.3 135.3 589.5 135 595C134.7 600.5 134.0 604.0 133 606C132.0 608.0 130.2 607.5 129 607C127.8 606.5 126.5 606.3 126 603C125.5 599.7 126.3 590.0 126 587C125.7 584.0 124.8 584.2 124 585C123.2 585.8 121.8 587.2 121 592C120.2 596.8 119.7 609.7 119 614C118.3 618.3 118.3 617.3 117 618C115.7 618.7 112.2 619.5 111 618C109.8 616.5 109.8 613.3 110 609C110.2 604.7 112.0 595.2 112 592C112.0 588.8 110.7 590.0 110 590C109.3 590.0 109.2 587.7 108 592C106.8 596.3 104.3 611.2 103 616C101.7 620.8 101.2 620.2 100 621C98.8 621.8 97.0 621.5 96 621C95.0 620.5 93.7 622.7 94 618C94.3 613.3 97.3 597.8 98 593C98.7 588.2 98.3 590.0 98 589C97.7 588.0 97.8 583.7 96 587C94.2 590.3 88.8 605.0 87 609C85.2 613.0 85.8 610.7 85 611C84.2 611.3 83.0 611.7 82 611C81.0 610.3 78.0 613.0 79 607C80.0 601.0 86.0 583.3 88 575C90.0 566.7 90.8 560.3 91 557C91.2 553.7 91.2 553.3 89 555C86.8 556.7 80.7 564.5 78 567C75.3 569.5 74.3 569.3 73 570C71.7 570.7 71.2 571.3 70 571C68.8 570.7 63.7 573.3 66 568C68.3 562.7 77.5 547.0 84 539C90.5 531.0 100.5 525.8 105 520C109.5 514.2 108.5 513.5 111 504C113.5 494.5 118.2 473.7 120 463C121.8 452.3 121.0 447.3 122 440C123.0 432.7 124.7 424.7 126 419C127.3 413.3 128.0 410.8 130 406C132.0 401.2 135.8 395.7 138 390C140.2 384.3 142.0 380.7 143 372C144.0 363.3 143.3 346.3 144 338C144.7 329.7 145.8 326.5 147 322C148.2 317.5 150.7 315.5 151 311C151.3 306.5 149.3 301.0 149 295C148.7 289.0 148.0 282.5 149 275C150.0 267.5 153.2 255.8 155 250C156.8 244.2 157.2 243.8 160 240C162.8 236.2 168.5 230.0 172 227C175.5 224.0 174.8 224.3 181 222C187.2 219.7 200.3 216.7 209 213C217.7 209.3 226.5 204.3 233 200C239.5 195.7 244.8 191.3 248 187C251.2 182.7 251.3 179.0 252 174C252.7 169.0 252.7 161.3 252 157C251.3 152.7 248.8 150.8 248 148C247.2 145.2 248.3 142.3 247 140C245.7 137.7 242.0 138.0 240 134C238.0 130.0 235.8 120.5 235 116C234.2 111.5 234.0 109.3 235 107C236.0 104.7 240.3 104.0 241 102C241.7 100.0 239.2 100.0 239 95C238.8 90.0 239.2 77.5 240 72C240.8 66.5 242.2 65.3 244 62C245.8 58.7 248.3 54.8 251 52C253.7 49.2 255.8 47.3 260 45C264.2 42.7 273.8 40.3 276 38C278.2 35.7 273.5 33.0 273 31C272.5 29.0 272.7 27.7 273 26C273.3 24.3 273.7 22.5 275 21C276.3 19.5 279.8 17.8 281 17C282.2 16.2 280.5 16.2 282 16Z';

/* ============================================================
   WHERE AN ADDRESS REALLY SITS, WHERE THAT IS KNOWN.

   Every address on the Body page was placed by a hash of its number: a
   scattered spot on an oval round its seat's centre, with anatomy playing no
   part. In the head that oval is wider than the skull, so the clip to the
   silhouette hid 11 of the 12 3rd Eye addresses and 15 of the 21 Crown ones
   on every profile, however heavy they were (proto/anatomy-check, BZ).

   Ruled 26 September: place everything as close as it can, precision but
   feel, roughly the right spot. And a plexus branches, so more than two
   addresses may share one real place. So each row below is one real place
   and every address standing on it. The renderer spreads the ones sharing
   a place round it rather than stacking them, and an address in no row
   keeps the old placement, which is the honest answer for a place nobody
   has measured yet.

   The numbers are sources, not figure units, so they can be checked against
   where they came from.

   h   the head. Brain atlas centroids in MNI millimetres, [x, z]: x is the
       person's right, z is height. From the second anatomy pass (BQ, its
       measure_out.json, Harvard-Oxford, Juelich and Neuromorphometrics). A
       structure with two halves carries each half as its own point, measured
       from the same atlas labels split at the midline, because its whole
       centroid falls on the midline between them where no tissue is. The
       addresses of a row are dealt across its points in order.
   v   the torso. [vertebral level, offset from the midline in figure units],
       C1 counted 1 through the tailbone at 30, as the first and third passes
       sourced them (BI3a, BI3c), or as the atlas the owner sent gives the
       level, with its printed page beside the row.
   at  a seat's own centre, for an address with no anatomy to place.
   f   a place on one of the two reference charts the owner sent on 26
       September, carried onto this figure. [x, y] in figure units, the
       person's right side first, and c names the chart points it stands on.
       These are the one kind that is figure units, because a chart pixel means
       nothing without the chart, so proto/anatomy-ref/measure.js re-derives
       every f from its c on each run and fails if a row has drifted from it.

   A row with no measurement of its own says what it stands on, from the
   research's own nesting table: a nerve at the structure it leaves from, a
   nucleus inside the structure that holds it, an axis at the middle of its
   two ends.
   ============================================================ */
/* The head ruler, from the same pass: the top of the skull under the topknot,
   figure height 4.2, is the Colin27 vertex, and the middle of the drawn ear,
   figure height 12.0, is the Colin27 ear points. One scale serves both axes,
   so a millimetre across is a millimetre down. */
var ANATHEAD={ytop:4.2, year:12.0, topZ:100.2, earZ:-48.0};
/* The spine ruler: vertebral level to figure height, level counted C1 as 1.

   CHANGED 25 December, owner ruling: "I just need all the node locations put
   in the right place". Every knot is now one of the back figure's own
   vertebral labels (map.js BMSPINE): C1, C7, T4, T12, L1, L4, S1 and the
   tailbone. The old knots below the neck were the heights of four seats whose
   text names a level. A seat is drawn where its chakra is drawn, not where
   that vertebra is (the Heart seat is at the nipple line, T4 to T5 is at the
   sternal angle), so every address placed by level below the neck stood 1.5
   to 6 units, 3 to 11 cm, too low: the cardiac plexus on the nipple line, the
   celiac plexus below the ribs, the adrenals at the hips. The approved nerve
   art already draws those plexuses at these heights (cardiac 25.1, celiac
   37.8, superior hypogastric 45.6), so the figure and its addresses now
   agree. tests/nodeplaces.js holds each address to its own landmark.

   A front wall structure named by a surface landmark takes the level that
   landmark is level with on this ruler, because the ribs slope: each such row
   says which. */
var ANATSPINE=[[1,13],[7,19],[11,24.2],[19,37],[20,38.6],[23,43.4],[25,46.6],[30,52]];
var ANAT=[
 /* 3rd Eye. The chiasm is the brow line, which is where the seat's own text
    puts it: between the eyebrows. */
 {s:'Optic chiasm, and the optic nerves that meet in it', ids:[79,76], h:[[0.5,-19.4]]},
 {s:'Lateral geniculate', ids:[83], h:[[24.8,-8.5],[-22.4,-9.4]]},
 {s:'Visual cortex', ids:[82], h:[[-8.3,3.5],[14.0,3.6]]},
 /* 85 was filed as "cortical visual pathway" and is named the optic radiation
    in nodes.js since 12 November, which is what this row always measured:
    Rohen 7e p.137 labels it running from the lateral geniculate to the
    visual cortex, the two rows either side of this one. */
 {s:'Optic radiation', ids:[85], h:[[-29.1,-0.3],[30.3,1.1]]},
 {s:'Thalamus', ids:[87], h:[[11.1,7.0],[-10.2,6.7]]},
 /* the pineal is measured as a region estimate. The epithalamus is the pineal
    with the habenula and the posterior commissure, so all three stand here:
    three addresses on one real place, the case the ruling names. */
 {s:'Pineal region: pineal, epithalamus, posterior commissure', ids:[80,105,101], h:[[0.6,1.0]]},
 /* the occipital nerve is a scalp nerve and no brain atlas holds it. It
    rises at the back of the skull beside the inion, and Colin27 measures the
    inion (Iz) at z -23.1. */
 {s:'Occipital nerve, at the inion', ids:[84], h:[[0.0,-23.1]]},
 /* Crown */
 {s:'Top of the brain on the midline, under the superior sagittal sinus', ids:[107], h:[[2.0,77.0]]},
 {s:'Parietal lobe', ids:[91], h:[[34.4,42.6],[-34.4,42.3]]},
 {s:'Posterior cingulate', ids:[95], h:[[0.6,32.3]]},
 {s:'Anterior cingulate', ids:[97], h:[[0.8,23.9]]},
 {s:'Corpus callosum', ids:[88], h:[[1.3,17.0]]},
 /* nested, per the research: prefrontal inside frontal inside the whole
    cortex, and the neocortex is nearly all of it. Four names on one
    structure share its two halves rather than landing on each other. */
 {s:'Cerebral cortex, and the lobe and regions inside it', ids:[94,106,93,89],
  h:[[30.6,15.1],[-30.3,14.8]]},
 /* 99 said "Default mode network, its core regions" until 12 December, as
    though the network were one structure. It is a set of connected regions,
    and the owner ruled the name off the address (nodes.js, n null). The two
    points are unchanged: the second pass's atlas centroids for those core
    regions, which is all this row ever measured, so only the sentence moved */
 {s:'No one structure. Atlas centroids of connected regions', ids:[99], h:[[-18.5,12.5],[21.2,14.8]]},
 {s:'Temporal lobe', ids:[102], h:[[42.5,-20.0],[-41.8,-20.2]]},
 {s:'Hippocampus', ids:[104], h:[[-25.4,-15.0],[27.0,-14.9]]},
 /* measured as the ventral diencephalon, which holds the hypothalamus. The
    supraoptic nucleus sits inside it, and the medial forebrain bundle runs
    through its lateral part. */
 {s:'Hypothalamus, with the supraoptic nucleus and the medial forebrain bundle',
  ids:[103,86,100], h:[[0.2,-11.1]]},
 /* axes are not places. Each sits at the middle of the two it names. */
 /* 90 is named the stria medullaris of the thalamus since 30 November, the
    tract that runs between this row's two ends (Rohen 7e p.108), so the
    middle of them is still where it stands. */
 {s:'Stria medullaris of the thalamus, between the pineal and the hypothalamus', ids:[90], h:[[0.4,-5.05]]},
 /* 98 was the pineal to amygdala axis, stood at the middle of its two ends,
    and is named the amygdala since 30 November (Rohen 7e p.107, p.110,
    p.111, p.116). So it moves onto the amygdala end. That end is not typed
    here: the old row's middle was the pineal (0.6, 1.0) and the amygdala
    averaged, so the amygdala is twice the middle less the pineal, (-23.0,
    -18.1), the second pass's own measured centroid recovered exactly. It is
    the left amygdala only, because the axis was only ever computed to the
    left one, and an atlas centroid stands where it was measured, so one
    point is not a half lost. The right one needs that pass's measurement,
    which is not in this repository. */
 {s:'Amygdala, the left one, as the second pass measured it', ids:[98], h:[[-23.0,-18.1]]},
 /* the brainstem, upper part the midbrain. The oculomotor nerve leaves the
    midbrain and the dorsal raphe sits in it. The abducens and trigeminal
    nerves leave the pons, inside the reticular formation's own span. */
 {s:'Midbrain: dorsal raphe, oculomotor nerve', ids:[92,77], h:[[0.5,-16.5]]},
 {s:'Brainstem: reticular formation, trigeminal and abducens nerves', ids:[96,81,78], h:[[0.6,-34.0]]},
 /* 108 named the Ascension Column until 12 December, which is not anatomy
    (BQ), and the owner ruled the name off for good (nodes.js, n null). It
    stands where it is filed. */
 {s:'No structure. Filed at the Crown', ids:[108], at:'crown'},
 /* Torso. The addresses sourced to a vertebral level, by the passes and,
    since 12 November, by the atlas. */
 /* 55 has been the vagus's cervical cardiac branches since 11 December, not
    a second spelling of 49's plexus (nodes.js). The branches end in the
    plexus at the aortic arch (Rohen 7e p.274, p.276), so 55 stays on this
    point, a branch on the place it reaches, and research.js INSIDE says so.
    The sentence is not widened to say so: sonification.js SONIFY_NERVE_ROWS
    finds this row by its exact s, so s is identity here and stays. */
 {s:'Cardiac plexus', ids:[49,55], v:[[11.5,0]]},
 {s:'Celiac plexus', ids:[33,36], v:[[19.5,0]]},
 /* the level is the atlas's: Rohen 7e p.470 gives the lumbar plexus as L1 to
    L4, and 21.5 is the middle of 20 and 23. The 2.2 either side of the
    midline is not from the atlas. */
 {s:'Lumbar plexus, L1 to L4, beside the spine', ids:[1], v:[[21.5,2.2],[21.5,-2.2]]},
 {s:'Coccygeal plexus, the tailbone', ids:[6], v:[[30,0]]},
 /* 16 stood in map.js BMPROP, gathered round the Root seat on this page, as
    "spinal cord base" at L1 to L2. Rohen 7e p.233, the adult median section,
    places the conus medullaris, the end of the cord, at the level of L1, and
    p.230 and p.475 show it at the top of the cauda equina. L1 is 20 on this
    count, on the midline, so nothing here is a typed figure unit. It is a
    Root address the atlas puts above the Sacral marker, as the lumbar plexus
    above it already is: that is the Root seat's own contradiction (TASKS.md
    Q1) drawn where it is, not a placement error. */
 {s:'Conus medullaris, the end of the spinal cord, at L1', ids:[16], v:[[20,0]]},
 /* Moved from BMPROP on 21 November, the gap batch delivered that day
    (Anatomy_Atlas_Lite_Part_2.pdf, Rohen 7e book p.322 and p.346, covering
    the printed range 170-352 that this file's own log had marked
    undelivered). p.322 (a median section) shows the cauda equina directly
    below the conus medullaris, the end of the cord this file already places
    at L1 (16, above). p.346 (a parasagittal section) shows the cauda
    equina's own lower end beside the disc between L5 and the sacrum, at the
    sacral promontory. Level 23 is L4, the midpoint of that real span, and
    the cauda equina sits in the vertebral canal on the midline, so 0 is not
    a typed offset, it is where the structure is. */
 {s:'Cauda equina, the lumbar and sacral roots below the conus medullaris', ids:[8], v:[[23,0]]},
 /* 40, the superior mesenteric plexus, moved from BMPROP on 21 November, a
    team pick open to the owner's correction. Rohen 7e p.328 ("Kidney:
    Arteries") labels the superior mesenteric artery leaving the front of the
    aorta beside the body of L1, the level 16 stands at. The first cut held it
    back because at L1 on the midline it landed on 16's own point, one
    thousandth of a unit apart, and 16 (the end of the cord, in the canal) and
    40 (on the front of the aorta) are not one structure. The two real
    options were a false merge onto 16's point or the aorta's own side, and
    the aorta is the one that is anatomy: the abdominal aorta runs on the left
    of the vertebral bodies, which this map already drew for 35, the aortic
    plexus, one unit to the person's left (BMPROP then, ANAT since 29
    November, below). So 40 stands on the same
    side at the same one unit, at L1, and tests/anatomy.js lists it one
    sided. The unit is the table's own aorta offset, not an atlas
    measurement. */
 {s:'Superior mesenteric plexus, round the artery\'s origin from the aorta at L1',
  ids:[40], v:[[20,1]]},
 /* THE NECK, moved from BMPROP on 21 November on the owner's ruling ("place
    the plexus and the nerves where they're supposed to be, and we'll figure
    out what words go there"), on the two neck knots ANATSPINE gained the same
    day. The names are untouched: they are his, and placement and naming are
    two calls. Each level is a landmark the atlas draws; each offset from the
    midline is BMPROP's own, carried over unchanged from the prototype he
    approved on 27 September (FW), because v: takes a typed offset and no page
    read gives one. Levels count C1 as 1.
    70 at C2, the angle of the jaw, where the glossopharyngeal nerve curves
    forward below it after the jugular foramen (Rohen 7e p.31 and p.33 to 34,
    the cranial nerves by their exit foramen). 68 at C2 to C3, the middle
    constrictor, where the vagus's pharyngeal branch joins the pharyngeal
    plexus (p.165). 72 at C4.5, the middle of the cervical sympathetic chain
    from the superior ganglion at C2 to the stellate at C7 and T1 (p.185). */
 {s:'Glossopharyngeal nerve, below the angle of the jaw at C2', ids:[70], v:[[2,-2.4],[2,2.4]]},
 {s:'Pharyngeal branch of the vagus, at the pharyngeal plexus, C2 to C3', ids:[68], v:[[2.5,-1.2],[2.5,1.2]]},
 {s:'Cervical sympathetic ganglia, the chain beside C2 to C7', ids:[72], v:[[4.5,-1.9],[4.5,1.9]]},
 /* 64 moved off its chart point, 25 December, his ruling that the places be
    chart grade: the chart mark stood low in the neck by the midline. Rohen 7e
    p.183 (items 17 and 26) draws the cervical plexus beside the third and
    fourth cervical spinal nerves, and p.184 (item 21) under the
    sternocleidomastoid at that height. C3; the offset is the one 70 carries,
    just outside the sympathetic chain. */
 {s:'Cervical plexus, beside the third cervical vertebra', ids:[64], v:[[3,-2.4],[3,2.4]]},
 /* 73, the accessory nerve's spinal root, 11 December, tier 2. Rohen 7e p.31
    gives the root's way into the skull as the foramen magnum, on the midline,
    and p.67 (item 16) and p.71 (item 19) draw it rising beside the upper
    cord to the brainstem. The landmark is the foramen magnum and the first
    vertebra just under it, C1, the ruler's own first knot (BMSPINE's C1
    label), so the level is read and not extrapolated, and the point is on
    the midline, so no offset is typed. It sat on 69's shoulder point while
    it carried 69's own nerve under its other name. */
 {s:'Spinal root of the accessory nerve, at C1 just below the foramen magnum it rises through', ids:[73], v:[[1,0]]},
 /* 74 at the first rib, which is where the subclavius rises to the clavicle
    and the nerve to it, off the upper trunk of the brachial plexus, meets it
    (p.413, the plexus dissected behind the clavicle). The nerve itself is not
    labelled on any page read, so the landmark is the muscle's and the
    plexus's, not the nerve's. CHANGED 25 December: the rib's front end, under
    the clavicle, is level with T3 (level 10) and not with T1, where its back
    end is, so the mark no longer sits on the collarbone's own line. */
 {s:'Nerve to subclavius, at the first rib under the clavicle', ids:[74], v:[[10,-5.6],[10,5.6]]},
 /* 57, the phrenic nerves, C3 to C5 by root but drawn where they run, down
    each side of the pericardium, so at the cardiac level, T4 to T5, the
    Heart seat's own knot. */
 {s:'Phrenic nerves, down each side of the pericardium at T4 to T5', ids:[57], v:[[11.5,-4.4],[11.5,4.4]]},
 /* 23, the pudendal plexus, S2 to S4 (Rohen 7e p.470, the lumbosacral
    schematic, which brackets it by those roots). S3 is 27 on this count.
    Offset BMPROP's. */
 {s:'Pudendal plexus, S2 to S4, low in the pelvis', ids:[23], v:[[27,-1.8],[27,1.8]]},
 /* 46, the anterior cutaneous branches of the thoraco-abdominal nerves, T7 to
    T9 (p.214 and p.216 label them, p.217 the epigastric region they supply).
    They come through under the xiphoid. CHANGED 25 December: the
    xiphisternal joint is level with T9 and the drawn breastbone ends there,
    so under it is the xiphoid's tip, T10, 17 on this count. Offset BMPROP's. */
 {s:'Anterior cutaneous branches of the thoraco-abdominal nerves, under the tip of the xiphoid at T10', ids:[46], v:[[17,-2],[17,2]]},
 /* THE REST OF BMPROP THAT A PAGE REACHES, 29 November, the same ruling and the same
    method as the eight above: a level read off a structure or a landmark a
    page of Rohen 7e labels, and the offset from the midline carried over
    from BMPROP unchanged, because v: takes a typed offset and no page read
    gives one. Where the page prints the level in words it says so; where
    the landmark is labelled and its vertebra is standard anatomy (the n-th
    rib at Tn, as 74 already reads the first rib, the oesophageal opening at
    T10, the inferior mesenteric artery at L3) that is said too, so nothing
    here passes off a convention as a measurement. A nerve with a course
    stands at the middle of it, the rule 72 already follows, and a branch
    with no level of its own stands at the structure it leaves from, the
    rule this file's header gives. Every page below was read off the parts
    delivered to Lance's Drive (Lite Part 2, book p.170 to 352; Retry Part 6,
    p.437 to 486), not from memory. Left in BMPROP after this: 10 and 20,
    the obturator nerve into the thigh, whose landmark (the obturator canal
    under the pubic bone, p.365, p.471) is below the ruler's last knot at
    the tailbone, so a level there is extrapolation; and 25, the
    uterovaginal plexus, which no page read labels (p.359 draws the uterus
    with the superior hypogastric plexus only).

    15, the lumbar part of each sympathetic trunk. p.335 labels it on both
    sides (items 45 and 60) below the position of the twelfth rib (56), and
    p.471 runs the trunk (18) past the body of L4 (14) to the sacral
    promontory (17). From T12 to L1 down to the promontory, L5 to S1, so
    19.5 to 24.5, and 22, L3, is the middle. */
 {s:'Lumbar sympathetic trunks, down the lumbar vertebral bodies, at L3', ids:[15], v:[[22,-1.5],[22,1.5]]},
 /* 59 and 39 moved off their chart points, 25 December, the same ruling.
    59 shared 50's mark beside the midline. The thoracic chain runs beside the
    whole chest (p.279 item 24, p.280 items 2 and 3) and p.334's schematic
    forms the greater splanchnic nerve from about its fifth to ninth ganglia,
    counted on the drawing, so the one place for it is their middle, T7, at
    the distance 72's chain already carries.
    39 shared the kidney's mark. The aorticorenal ganglion is where the renal
    artery leaves the aorta (p.335 items 24 and 37), and p.328 shows that
    below the body of the first lumbar vertebra: L1 to L2, one unit either
    side, the aorta offset 40 carries. */
 {s:'Thoracic sympathetic ganglia, the chain beside the seventh thoracic vertebra', ids:[59], v:[[14,-1.9],[14,1.9]]},
 {s:'Aorticorenal ganglia, where the renal arteries leave the aorta at L1 to L2', ids:[39], v:[[20.5,-1],[20.5,1]]},
 /* 34, the greater splanchnic nerve. p.280 (item 12) draws it on the
    thoracic vertebrae below the right primary bronchus (5) down to the
    diaphragm (20); p.327 (items 4, 5 and 7) takes it through the lumbar part
    of the diaphragm into the celiac ganglion. From the bronchi at the
    tracheal bifurcation, T4 to T5, the Heart knot 11.5, to the celiac at
    19.5, both knots this ruler already has, so 15.5 is the middle. */
 {s:'Greater splanchnic nerves, from the thoracic chain to the celiac ganglion, the middle of the course', ids:[34], v:[[15.5,-2],[15.5,2]]},
 /* 37, the lesser splanchnic nerve, which BMPROP's own research and
    NOSTRUCT's near candidate both read "Splanchnic Plexus" as. nodes.js
    has carried the name since 6 December, once canon.json moved first.
    p.327 (item 5) draws it with the greater through the lumbar part of the
    diaphragm, and p.334's schematic (item 32) brings it into the celiac and
    aorticorenal ganglia (9 and 37) just below the twelfth rib. A short
    course whose middle is the crus, T12, 19. */
 {s:'Lesser splanchnic nerves, through the crus of the diaphragm at T12', ids:[37], v:[[19,-2.6],[19,2.6]]},
 /* 41, the splenic plexus. p.279 labels the splenic artery and splenic
    plexus (20) leaving the celiac trunk and celiac plexus (21) for the
    spleen (18), so it stands at the celiac level, 19.5, on the left. */
 {s:'Splenic plexus, along the splenic artery from the celiac trunk', ids:[41], v:[[19.5,6.8]]},
 /* 42, the pancreatic plexus. No page read labels the plexus itself, so the
    landmark is the organ, as 74's is the muscle: p.325's horizontal section
    is printed as "at the level of 12th thoracic vertebra" and carries the
    pancreas (25) beside the superior mesenteric artery (23). T12 is 19. */
 {s:'Pancreatic plexus, over the body of the pancreas at T12', ids:[42], v:[[19,2.4]]},
 /* 48, the hepatic plexus. p.279 labels the proper hepatic artery and
    hepatic plexus (10) off the same celiac trunk (21), so the celiac level,
    on the right, the liver's side. */
 {s:'Hepatic plexus, along the hepatic artery from the celiac trunk', ids:[48], v:[[19.5,-3.4]]},
 /* 47, the hepatic branches of the anterior vagal trunk. p.327 (item 2)
    labels the anterior and posterior vagal trunks where the oesophagus
    passes the diaphragm, and p.278's schematic marks that narrowing "at the
    level of the diaphragm" (C). The oesophageal opening is at T10, 17,
    standard and not printed. The branches leave the trunk there for the
    liver, on the right. */
 {s:'Hepatic branches of the anterior vagal trunk, at the oesophageal opening, T10', ids:[47], v:[[17,-4.8]]},
 /* 35, the aortic plexus on the front of the abdominal aorta, between the
    superior and inferior mesenteric arteries: p.335 labels both ganglia on
    the aorta (10 and 25) and p.328 both arteries (2 and 25). The superior
    is at L1 (p.328 and 40 above); the inferior has no vertebra on any page
    read and is taken at L3, standard. L2, 21, is the middle, on the
    aorta's left like 40. A team pick, open to correction. */
 {s:'Abdominal aortic plexus, on the abdominal aorta between the two mesenteric arteries, L2', ids:[35], v:[[21,1]]},
 /* 52, the thoracic aortic plexus. The plexus is unlabelled on every page
    read; the descending aorta is p.278's item 25, from the aortic arch (19)
    to the diaphragm, where p.334's schematic carries it into the abdomen.
    The arch is the Heart knot, 11.5, and the celiac trunk leaves the aorta
    just below the diaphragm at 19.5, so the middle is 15.5, on the left. */
 {s:'Thoracic aortic plexus, on the descending aorta, the middle of its course', ids:[52], v:[[15.5,1.3]]},
 /* 51, the two vagus nerves in the thorax. p.278 draws both down the
    oesophagus and names two of its narrowings by level: "at the level of
    the aortic arch" (B), the Heart knot 11.5, and "at the level of the
    diaphragm" (C), T10, 17, as for 47. The middle is 14.25. Named the
    oesophageal plexus since 11 December, which is what the two nerves form
    on exactly this stretch (p.275, p.276, p.278 to 280); the place is the
    one it always was. */
 {s:'The oesophageal plexus, the two vagus nerves round the oesophagus between the aortic arch and the diaphragm', ids:[51], v:[[14.25,-1.2],[14.25,1.2]]},
 /* 61, the pulmonary branches of the vagus. p.278 labels them (5) at the
    bifurcation of the trachea (6), the lung roots, which is T4 to T5, the
    Heart knot. */
 /* 58, the pulmonary plexus, joined this place on 24 December. It stood on the
    marma chart's Apastambha point, at collarbone height, about 17 cm above the
    lungs' roots. The plexus is what those vagal branches and the sympathetic
    ones form at the root of each lung (p.278 items 5 and 6, p.280 items 13
    and 5), so it stands where they do. */
 {s:'Pulmonary branches of the vagus and the pulmonary plexus they form, at the roots of the lungs beside the tracheal bifurcation, T4 to T5', ids:[61,58], v:[[11.5,-2.6],[11.5,2.6]]},
 /* 60, the pectoral nerves. p.207 labels the lateral pectoral nerves with
    pectoralis major (15) over the second rib (8) below the clavicle (6),
    and p.214 the medial ones at pectoralis minor (13). The second rib read
    CHANGED 25 December: the second rib's front end meets the breastbone at
    the sternal angle, level with T4 behind, and below the clavicle it is a
    little above that, 10.5 on this count. T2, where the rib starts at the
    back, would draw this above the collarbone. */
 {s:'Pectoral nerves, under the clavicle at the second rib', ids:[60], v:[[10.5,-6.5],[10.5,6.5]]},
 /* 7, the iliohypogastric nerve (named so in nodes.js since 29 November). p.470
    labels its anterior cutaneous branch (23) on the lower abdominal wall,
    and p.472's photograph labels the anterior superior iliac spine (5) at
    the height of the sacral promontory (13), L5 to S1, 24.5. The nerve
    pierces the muscle wall just inside that spine. */
 {s:'Iliohypogastric nerve, inside the anterior superior iliac spine', ids:[7], v:[[24.5,-5.8],[24.5,5.8]]},
 /* 27, the sacral splanchnic nerves (named so in nodes.js since 29 November).
    p.334's schematic (item 34) runs them from the sacral ganglia of the
    trunk, in front of the sacrum, to the inferior hypogastric plexus (35),
    and the trunks end at the ganglion impar (38) on the coccyx. From the
    promontory, 24.5, to the tailbone, 30, the middle is 27.25. */
 {s:'Sacral splanchnic nerves, in front of the sacrum', ids:[27], v:[[27.25,-1.6],[27.25,1.6]]},
 /* 10 and 20, the obturator nerve, out of BMPROP on 30 November: the last
    rows there. The 29 November cut left them because the canal is below the
    tailbone knot and nothing sourced reached the thigh. Both halves of that
    were checked and neither holds. The canal is above the last knot on this
    figure, and the landmark is bony, read off a real plate as a proportion,
    the method the anatomy skill sets out.
    Rohen 7e p.444 is the pelvis from in front: both anterior superior iliac
    spines (5), the promontory (4) and the obturator canal (16) on one
    photograph. Read off it at 300 dpi, the canal stands 0.537 of the spine
    to spine half width out from the midline and 0.732 of it below the line
    of the two spines (0.571 out if the midline is taken at the pubic arch,
    not between the spines). p.445 labels the canal again under the pubic
    bone, p.471 (item 6) runs the nerve through it, and p.481 (items 17, 27,
    28) takes its two branches down the inner thigh.
    The spines stand at L5 to S1, 24.5 (p.472, as 7 reads them), and 5.8 out,
    which is 7's offset: BMPROP's, carried unchanged, the one typed number
    here, as on every v: row. So the canal is 0.537 of 5.8 out, 3.1, and
    0.732 of 5.8 below the spines, which is the height of level 28.4, inside
    the ruler. One scale for both directions, as the head ruler uses one.
    What that leaves open: the plate is a photograph of a tilted pelvis, so
    its depth is foreshortened and the canal reads high, and the place lands
    above the groin's chart point, at the height of the pubic bone's upper
    edge, where the canal is. The drawn obturator nerve (BMNERVE,
    map.js) passes within a unit of it. A team pick, open to correction, and
    the canal and not the thigh because the canal is the one landmark the
    figure can be held to. 10 and 20 were one name on one nerve until 11
    December and are its two branches since, which divide at this canal
    (Rohen 7e p.481), so both stand on it, one row. */
 {s:'Obturator nerve, at the obturator canal under the pubic bone, where it divides into its anterior and posterior branches for the inner thigh', ids:[10,20], v:[[28.4,-3.1],[28.4,3.1]]},
 /* FROM THE TWO CHARTS. Graded a fail again on 26 September against a
    classical marma chart and a 112 node chart, with "as close as 1:1 as
    possible". Measured before this (proto/anatomy-ref, 26 September): of 48
    addresses the charts can speak for, 12 sat further than 6 percent of the
    person's height from the chart's place for them, the worst 11.5 percent,
    20 cm on a 175 cm person, because each was gathered round its seat with no
    place of its own.
    Every row here is an address a chart point stands for through anatomy, the
    reason for each in proto/anatomy-ref/match.js, and nothing already placed
    by the atlas or the spine moved: those measured on or near the charts. */
 {s:'Hridaya: the heart\'s own nerves, pericardial, great cardiac, coronary',
  ids:[53,62,63], c:['m.hridaya','112.sternal'], f:[[50,27.9]]},
 {s:'Kakshadhara, the front of the armpit: the brachial plexus',
  ids:[75], c:['m.kaksha','112.axilla'], f:[[41.39,26.54],[58.61,26.54]]},
 /* CHANGED 25 December: off the 112 chart's neck mark, which stood at the
    root of the neck, below the whole larynx. The larynx runs from C3 to C6 and
    the vocal folds sit in its lower half, C5 to C6 (5.75 on this count, under
    the Adam's apple); the offset from the midline is the chart's own, 1.4. */
 {s:'Manya, the vocal cords: the vagus in the neck and the larynx\'s own nerves',
  ids:[65,66,67,71], v:[[5.75,-1.4],[5.75,1.4]]},
 {s:'Stanamula, the space between the ribs under the breast: the intercostal nerves',
  ids:[54], c:['m.stanamula','112.breast'], f:[[44.98,31.03],[55.02,31.03]]},
 /* 31, the ilio-inguinal nerve (named so in nodes.js since 29 November),
    joined this place out of BMPROP that day. It comes out through the
    superficial inguinal ring beside the genital branch of the
    genitofemoral, Rohen 7e p.220 (items 5, 17, 20 and 22) and p.218 (items
    12 and 37), which is the cord match.js already reads Vitapa as. Two
    nerves through one ring is the shared place the 26 September ruling
    allows. CHANGED 25 December: off the chart mark, which stood below the
    pubic bone's upper edge. The ring is at the pubic crest, y 50 on this
    figure (28.15 on this count), about 3 cm out from the midline, standard
    anatomy and not printed. The leg's Vitapa point reads this row. */
 {s:'Vitapa, the groin: the genitofemoral nerve, and the ilio-inguinal beside it through the superficial ring',
  ids:[18,31], v:[[28.15,-1.5],[28.15,1.5]]},
 {s:'Apalapa, the side of the chest: the side branches of the intercostal nerves',
  ids:[56], c:['m.apalapa'], f:[[42.06,29.69],[57.94,29.69]]},
 /* the charts put the top of the shoulder about a unit outside this
    figure's own, which slopes more; walked in to where a mark is on the body.
    73 left this row 11 December, for the accessory nerve's spinal root at
    C1 (the neck rows above). */
 {s:'Amsa, the top of the shoulder on the trapezius: the accessory nerve',
  ids:[69], c:['m.amsa','112.trapezius'], f:[[42.85,21.98],[57.15,21.98]]},
 {s:'Brihati, beside the spine between the shoulder blades: thoracic nerves',
  ids:[50], c:['m.brihati','112.T4'], f:[[49.37,28.26],[50.63,28.26]]},
 /* CHANGED 25 December: off the two charts' flank mark, which stood at the
    top of the hip bone, below both kidneys. The renal plexus lies along the
    renal artery into the kidney, L1 to L2 (p.328, as 39 reads it). The
    suprarenal plexus and the adrenal medulla sit on the kidney's upper pole,
    at T12, standard and not printed. Out from the midline 3.4, the distance
    the approved nerve art draws its renal plexuses at. */
 {s:'Parshvasandhi, over the kidneys: the renal plexus at the kidney, L1 to L2', ids:[38], v:[[20.5,-3.4],[20.5,3.4]]},
 {s:'The adrenal and its suprarenal plexus, on the upper pole of the kidney at T12', ids:[43,45], v:[[19,-3.4],[19,3.4]]},
 /* CHANGED 25 December: off the charts' mark, which stood under the drawn
    navel. The navel on this figure is at 42.3, 22.31 on this count. */
 {s:'Nabhi, the navel: the inferior mesenteric plexus', ids:[44], v:[[22.31,0]]},
 /* 25, the uterovaginal plexus, joined this place out of BMPROP on 30
    November. Rohen 7e labels no uterovaginal plexus on any plate, and its own
    index lists none (plexus, p.517 on: inferior hypogastric 347, 359 and 472,
    and the uterine plexus only as venous, 367). It is the part of the inferior
    hypogastric plexus that goes to the uterus and the vagina, so by this
    file's own rule, a part inside the structure that holds it, it stands
    where 3 and 26 stand, as 29, the ganglia inside the plexus, already does.
    research.js INSIDE carries the relation. */
 {s:'Basti, above the pubic bone: the hypogastric plexuses, the pelvic splanchnic nerves that drive the bladder, the ganglia inside the plexus, and its uterovaginal part',
  ids:[3,26,5,24,21,30,29,25], c:['m.basti','112.belly'], f:[[50,47.7]]},
 /* CHANGED 25 December: 22 stood with Basti above the pubic bone. The superior
    hypogastric plexus lies in front of the fifth lumbar vertebra and the
    sacral promontory, below where the aorta splits (p.335 item 13, p.472 item
    13), 24.5 on this count, where the nerve art draws it. */
 {s:'Superior hypogastric plexus, in front of L5 and the sacral promontory', ids:[22], v:[[24.5,0]]},
 {s:'Guda: the pudendal nerve, its perineal branch, its dorsal nerve and its inferior rectal nerve',
  ids:[2,19,11,32], c:['m.guda'], f:[[50,53.93]]},
 {s:'The pelvic floor: the nerve to levator ani', ids:[12], c:['112.floor','m.guda'], f:[[50,52.28]]},
 /* CHANGED 25 December: off the charts' mark, about 3 cm under the dimples.
    The dimples are level with S2, 26 on this count; 2.5 out is the chart's. */
 {s:'Kukundara, the dimples over the sacroiliac joints: the sacral plexus and its roots',
  ids:[17,28,4,13], v:[[26,-2.5],[26,2.5]]},
 /* CHANGED 25 December: the chart's mark stood on the fold under the buttock.
    The sciatic nerve and the inferior gluteal nerve come out below piriformis
    at the middle of the buttock (p.482, the triangle between the posterior
    iliac spine, the greater trochanter and the ischial tuberosity), about
    half way from the sacroiliac dimple to the fold. */
 {s:'Katikataruna, the middle of the buttock: the sciatic and gluteal nerves',
  ids:[14,9], v:[[29.4,-5.5],[29.4,5.5]]}];
