/* What the three anatomy passes found, as data, so the page counts what it
   draws instead of carrying typed numbers. Nothing here is new research.

   Sources, all read, none re-run except where said:
     BI3a  Heart and Throat, addresses 49 to 75. Per address verdicts, and
           the nesting table written into onetoone.js (NEST_STRICT).
     BI3b  3rd Eye and Crown, 76 to 108. Atlas positions in MNI millimetres
           from measure_out.json, the figure mapping from measure5.py.
     BI3c  Root, Sacral and Solar, 1 to 48. Per address findings from
           findings.py, and the "Across the 48" tables.
   The three reports are the research seats' own hand backs, summarised in
   TASKS.md under BI3a, BI3b and BI3c. The measurement files sit in the
   session scratchpad named in each report. */

/* ---------- view 1: names with no real structure behind them ---------- */
/* kind 'none'   the name is not a real structure (BI3c class D, BI3a
                 "no standard structure", BI3b not a named structure or not
                 an established term)
   kind 'myth'   not anatomy in any sense (BI3b, 108 only) */
const NOSTRUCT=[
 {i:12,kind:'none',src:'BI3c',why:'Describes a region. No nerve goes by this name.',
  near:'Nerve to levator ani, which with the pudendal nerve supplies the pelvic floor'},
 {i:16,kind:'none',src:'BI3c',why:'No structure has this name, and the cord ends at L1 to L2, well above the base of the spine.',
  near:'Conus medullaris, the tapered end of the cord'},
 {i:27,kind:'none',src:'BI3c',why:'No source uses this name. Read literally, splanchnic nerve roots are in the chest.',
  near:'Sacral splanchnic nerves, or the pelvic splanchnic nerves, which are already 21'},
 {i:28,kind:'none',src:'BI3c',why:'Names a real fact, that the lumbar and sacral plexuses share the L4 nerve. Not a structure.',
  near:'Lumbosacral trunk'},
 {i:32,kind:'none',src:'BI3c',why:'No source and no reference list uses this name.',
  near:'Perineal nerve, a branch of the pudendal nerve'},
 {i:37,kind:'none',src:'BI3c',why:'No source defines it.',
  near:'Lesser or least splanchnic nerve, or the celiac ganglion'},
 {i:46,kind:'none',src:'BI3c',why:'In anatomy, epigastric names arteries and veins, not nerves.',
  near:'Front skin branches of the T7 to T9 thoracoabdominal nerves'},
 {i:47,kind:'none',src:'BI3c',why:'No source uses this name.',
  near:'Hepatic branches of the anterior vagal trunk'},
 {i:52,kind:'none',src:'BI3a',why:'The chest is the one region where spinal nerves form no plexus.',
  near:'Thoracic aortic plexus'},
 {i:56,kind:'none',src:'BI3a',why:'No nerve has this name. The lateral costal branch is an artery.',
  near:'Lateral cutaneous branches of the intercostal nerves'},
 {i:71,kind:'none',src:'BI3a',why:'No source uses it for a structure. Searches lead to the pharyngeal plexus instead.',
  near:'Arytenoid plexus, or Galen’s anastomosis, inside the larynx'},
 {i:85,kind:'none',src:'BI3b',why:'A descriptive phrase, not a named structure.',
  near:'Optic radiation'},
 {i:90,kind:'none',src:'BI3b',why:'Not an established term. The real link between the two leaves the skull, runs down to the upper chest and comes back up through the neck.',
  near:'None of its own. The pineal (80) and the hypothalamus (103) are already addresses'},
 {i:98,kind:'none',src:'BI3b',why:'Not an established term, and it looks invented. One review, from a publisher whose standing could not be confirmed, proposes something similar.',
  near:'None found'},
 {i:99,kind:'none',src:'BI3b',why:'A real brain network, spread from front to back. A pattern of activity, not one structure.',
  near:'Its hubs, such as the posterior cingulate, which is already 95',
  /* nodes.js carries n null here since 12 December, the owner's ruling */
  ruled:'2026-12-12, n null. "It\'s definitely not default. Remove default mode network."'},
 {i:108,kind:'myth',src:'BI3b',why:'Not anatomy. Found only on New Age meditation pages, as a pillar of light built in meditation.',
  near:'None',
  ruled:'2026-12-12, n null, k Restless. "Okay, it\'s not ascension. Get rid of that forever."'}];

/* ---------- view 1b: a real structure, under a retired name ---------- */
/* BI3a counted "2 are real under an older name" and BI3c "6 older names",
   neither pass naming which rows those were in the summary TASKS.md keeps.
   These two are confirmed real structures under a name the atlas no longer
   uses, each read directly off a real Rohen 7e plate, 21 November: 48
   ("Hepatic Nerve") against p.279's "proper hepatic artery and hepatic
   plexus"; 60 ("Anterior Thoracic Roots") against p.207 and p.214's
   "lateral pectoral nerves" and "medial pectoral nerves". Both match what
   BMPROP's own hand research already named these two rows. Kept apart from
   NOSTRUCT, which means no real structure at all; these are the opposite
   finding, a real structure the modern atlas calls something else. */
const OLDNAME=[
 {i:48,src:'BI3c',why:'"Hepatic Nerve" is not the atlas\'s own name.',
  near:'Hepatic plexus',cite:'Rohen 7e p.279'},
 {i:60,src:'BI3a',why:'"Anterior Thoracic Roots" is the retired name, and nerves do not have roots at this point.',
  near:'Pectoral nerves',cite:'Rohen 7e p.207, p.214'},
 /* 29 November */
 {i:62,src:'BI3a',why:'"Great Cardiac Nerve" is the older name for the middle cervical cardiac nerve.',
  near:'Middle cervical cardiac nerve',cite:'Rohen 7e p.162'},
 /* 11 December */
 {i:15,src:'BI3c',why:'"Lumbar Sympathetic Chain" is the informal name; the atlas says trunk.',
  near:'Lumbar sympathetic trunk',cite:'Rohen 7e p.335, p.471'}];

/* ---------- view 1c: a real name that means two or more structures ---------- */
/* The "about twenty more" the three passes counted as real but ambiguous
   (TASKS.md Q3), which no summary listed row by row. These are the ones a
   page read on 29 November settled: the old name fits two or more real
   structures, and one Rohen 7e page labels the one the row's own place
   means. Each row's comment in nodes.js gives the reading. The ones no page
   settled are not listed here, so this is not the whole of that count, and
   nor are 29 and 40, which a page settles and canon.json holds (nodes.js
   header says why). */
const AMBIG=[
 {i:7,src:'BI3c',why:'Iliohypogastric or ilio-inguinal.',near:'Iliohypogastric nerve',cite:'Rohen 7e p.470, p.472'},
 {i:31,src:'BI3c',why:'Iliohypogastric or ilio-inguinal.',near:'Ilio-inguinal nerve',cite:'Rohen 7e p.218, p.220'},
 {i:22,src:'BI3c',why:'Superior or inferior, and the inferior is 3 and 26.',near:'Superior hypogastric plexus',cite:'Rohen 7e p.335, p.359'},
 {i:50,src:'BI3a',why:'All twelve thoracic nerves, front and back, and the front is 54.',near:'Dorsal rami of the thoracic nerves',cite:'Rohen 7e p.226'},
 {i:59,src:'BI3a',why:'Sympathetic or dorsal root ganglia.',near:'Thoracic sympathetic ganglia',cite:'Rohen 7e p.279, p.280'},
 {i:61,src:'BI3a',why:'Any branch of the vagus.',near:'Pulmonary branches of the vagus',cite:'Rohen 7e p.278, p.280'},
 {i:68,src:'BI3a',why:'The pterygopalatine ganglion\'s pharyngeal nerve or the vagus\'s pharyngeal branch.',near:'Pharyngeal plexus',cite:'Rohen 7e p.165'},
 {i:72,src:'BI3a',why:'Sympathetic or dorsal root ganglia.',near:'Cervical sympathetic ganglia',cite:'Rohen 7e p.185, p.334'},
 {i:84,src:'BI3b',why:'Greater, lesser or third.',near:'Greater occipital nerve',cite:'Rohen 7e p.77, p.81, p.85'},
 {i:9,src:'BI3c',why:'Superior or inferior.',near:'Inferior gluteal nerve',cite:'Rohen 7e p.483, p.484'},
 {i:11,src:'BI3c',why:'The pudendal\'s or the posterior femoral cutaneous nerve\'s.',near:'Perineal nerve',cite:'Rohen 7e p.471, p.484'},
 /* 11 December */
 {i:35,src:'BI3c',why:'Thoracic or abdominal, and the thoracic is 52.',near:'Abdominal aortic plexus',cite:'Rohen 7e p.335, p.328'}];

/* ---------- view 1d: one real nerve named on two addresses, split ---------- */
/* 11 December. The 26 September ruling lets a plexus branch across more than
   one address, so a plexus named twice (3 and 26, 33 and 36) stands and is
   in SAME below. A single nerve named twice is a naming error: each address
   moved onto a real part of that nerve a page labels, and no point moved.
   nodes.js says which page beside each row. */
const DUP=[
 {i:10,src:'BI3c',dupOf:20,why:'"Obturator Nerve", the same name as 20.',near:'Posterior branch of the obturator nerve',cite:'Rohen 7e p.481'},
 {i:20,src:'BI3c',dupOf:10,why:'"Obturator Nerve", the same name as 10.',near:'Anterior branch of the obturator nerve',cite:'Rohen 7e p.481'},
 {i:19,src:'BI3c',dupOf:2,why:'"Internal Pudendal Nerve" is an older name for the pudendal nerve, which is 2.',near:'Inferior rectal nerve, the one pudendal branch no address held',cite:'Rohen 7e p.471'}];

/* ---------- view 1e: a real structure only one body has ---------- */
/* 11 December, TASKS.md Q7. Every profile is scored on every address, so a
   name only one body carries is false on the other. Named for both, as 32
   already is. */
const ONEBODY=[
 {i:25,src:'BI3c',why:'The uterovaginal plexus exists in a female body only.',near:'Uterovaginal or prostatic plexus, the inferior hypogastric plexus\'s part for either',cite:'standard anatomy; no Rohen 7e page labels either'}];

/* ---------- view 2: one real structure, more than one address ---------- */
/* sure 'named'   identical name, or a synonym a source states
   sure 'reading' the research seat's own reading: the names cannot be
                  told apart, but no source says they are one */
const SAME=[
 /* {s:'Obturator nerve',ids:[10,20]} and {s:'Pudendal nerve',ids:[2,19]} stood
    here. Taken out 11 December: nodes.js names 10 and 20 the two branches of
    the obturator nerve and 19 the inferior rectal nerve (DUP above). 10 and
    20 still share one ANAT row at the canal where the nerve divides, and 19
    is a branch of 2 (INSIDE below). */
 {s:'Pelvic splanchnic nerves',ids:[5,24,21,30],sure:'named',how:'5 and 24 share a name. 30 runs in these nerves',src:'BI3c'},
 {s:'Inferior hypogastric plexus',ids:[3,26],sure:'named',how:'Identical name',src:'BI3c'},
 /* {s:'Iliac branch',ids:[7,31]} stood here, the research's reading that it
    could not tell the two apart. Taken out 29 November: nodes.js names them
    the iliohypogastric and the ilio-inguinal, two nerves, so this list may
    no longer let them share a point as one structure. */
 {s:'Celiac plexus',ids:[33,36],sure:'named',how:'Identical name',src:'BI3c'},
 {s:'Hepatic plexus',ids:[47,48],sure:'reading',how:'Read by the research as the liver’s nerve supply',src:'BI3c'},
 /* Three pairs stood here from BI3a, each one structure under one name or
    two: the cardiac plexus (49, 55), the vagus nerve (51, 65) and the
    accessory nerve (69, 73). Taken out 11 December: the second address of
    each now names a distinct structure (DUP below), so this list may no
    longer let either name be shared. Where they still touch, INSIDE says how. */];

/* ---------- view 1d: a real name another address already holds ---------- */
/* BI3a's three exact duplicate pairs, the owner's Q2, resolved 11 December
   on the "no blockers" ruling, the team's pick and open to correction: two
   addresses may share a place (the 26 September ruling) but not a name. The
   second address of each pair takes the distinct real structure at its own
   place or on the same nerve, cited to a Rohen 7e page; the first keeps the
   parent name (69 must: canon.json writes it as an amplifier's nerve). Each
   row in nodes.js carries the page and the reason. */
DUP.push(
 {i:51,src:'BI3a',dupOf:65,why:'"Vagus Nerve", the same name as 65.',near:'Esophageal plexus',cite:'Rohen 7e p.275, p.276, p.278, p.279, p.280'},
 {i:55,src:'BI3a',dupOf:49,why:'"Cardiac Nerve Plexus", 49\'s plexus under a second spelling.',near:'Cervical cardiac branches of the vagus nerve',cite:'Rohen 7e p.274, p.276'},
 {i:73,src:'BI3a',dupOf:69,why:'"Spinal Accessory Nerve", the other common name of 69\'s accessory nerve.',near:'Spinal root of the accessory nerve',cite:'Rohen 7e p.31, p.67, p.71'});

/* one structure inside another. BI3a's nine are its strict reading
   (onetoone.js NEST_STRICT). BI3b's are its nesting table. BI3c names
   nesting in passing and does not count it, so only its two explicit
   "inside" lines are carried. */
const INSIDE=[
 {region:'Heart and Throat',src:'BI3a',rows:[
  /* [54,'is part of',50] taken out 29 November: 50 is the dorsal rami now,
     and the intercostal nerves (54) are the ventral rami */
  [53,'is a branch of',57],[57,'is a branch of',64],
  /* 11 December: 51 is the oesophageal plexus now, so 61's parent is the
     vagus trunk 65, and the three DUP rows say what they stand in */
  [61,'is a branch of',65],[63,'is part of',49],[62,'arises from',72],
  [51,'is formed by',65],[55,'is a branch of',65],[55,'ends in',49],[73,'is part of',69],
  [66,'is a branch of',65],[67,'is a branch of',65],[74,'is a branch of',75],
  /* 30 November: 71 is the internal branch of the superior laryngeal nerve now */
  [71,'is a branch of',66]]},
 {region:'3rd Eye and Crown',src:'BI3b',rows:[
  [89,'sits inside',93],[93,'sits inside',94],[106,'is nearly all of',94],
  [104,'sits inside',102],[86,'sits inside',103],[80,'is part of',105],
  [101,'is part of',105],[92,'sits inside',96],[83,'sits inside',87],
  [95,'is a hub of',99]],
  also:'82, 91, 95, 97 and 102 are all cortex, so each sits inside 94 and 106 as well. 76, 79, 83, 85 and 82 lie along one visual pathway. 90 and 100 are tracts that run through other addresses, 90 from in front of the hypothalamus to the habenula beside the pineal; 98, an axis when this was written, has been the amygdala since 30 November.'},
 {region:'Root, Sacral and Solar',src:'BI3c',rows:[
  [29,'sits inside',3],[39,'sits inside',38],
  /* 30 November. 25 is the uterovaginal part of the inferior hypogastric
     plexus (3), and 32, the dorsal nerve of the penis or clitoris, is a
     branch of the pudendal nerve (2) */
  [25,'is part of',3],[32,'is a branch of',2],
  /* 11 December: 19 is the inferior rectal nerve */
  [19,'is a branch of',2]],
  also:'29 sits inside 26 as well, since 3 and 26 are one plexus. This pass named nesting where it met it and did not count it.'}];

/* the headline chain, drawn over the head on the plate */
const CORTEX={outer:94,twin:106,mid:93,inner:89};

/* ---------- view 3: where the structure is, measured ---------- */
/* Head. MNI millimetres from the second pass's atlases (measure_out.json,
   and the left and right hippocampus split from the same Harvard-Oxford
   labels 102 and 110). z is height, x is the person's right (+) to left.
   Placed on the figure with that pass's own mapping (measure5.py): the top
   of the skull under the topknot, figure height 4.2, is the Colin27
   vertex, and the middle of the drawn ear, figure height 12.0, is the
   Colin27 ear points. */
const HEADMAP={ytop:4.2,year:12.0,vertexZ:100.2,earZ:-48.0,head:'Colin27',
 browZ:-20.85, /* halfway between the nasion (-40.0) and the forehead point Fpz (-1.7) */
 nasionZ:-40.0};
const HEAD=[
 {i:107,pts:[[2.0,77.0]],what:'Along the midline under the top of the skull',
  today:'Above and right of the skull. Never shown',
  bar:'At the Crown, where it is filed',
  note:'Measured at the top of the brain on the midline, which the sinus runs along'},
 {i:104,pts:[[27.0,-14.9],[-25.4,-15.0]],what:'Deep at ear level, one on each side',
  today:'Above the head. Never shown',
  bar:'Nearer the 3rd Eye marker than the Crown it is filed at'},
 {i:96,pts:[[0.6,-34.0]],what:'The base of the skull, the lowest structure in the head',
  today:'On the top edge of the figure, beside the topknot. Cut off',
  bar:'Nearer the 3rd Eye marker than the Crown it is filed at'},
 {i:79,pts:[[0.5,-19.4]],what:'On the midline, level with the brow',
  today:'Just off the right edge of the head. Cut off',
  bar:'On the brow line, where the 3rd Eye text puts the seat'},
 {i:80,pts:[[0.6,1.0]],what:'The centre of the head, at brow height',
  today:'Just off the left edge of the head. Cut off',
  bar:'At brow height. Which seat owns it waits on the rule for seats'}];

/* Torso. Vertebral levels sourced by the first and third passes, placed
   with the product's own seat anchors as the ruler (practice.js FLOWSEAT
   and PMBANDS): Heart T4 to T5 at 30.51, Solar T12 to L1 at 40.21, Sacral
   L5 at 47.02, and Root, "the base of the spine", at 53.55. Vertebrae are
   counted C1 = 1 through the tailbone = 30. */
/* The two neck knots, 21 November, off the back figure's own vertebral
   labels (map.js BMSPINE), so the neck addresses have a level to stand on.
   figure.js ANATSPINE says why the Throat seat could not be the knot. */
const RULER=[[1,13,'C1','the back figure\'s C1 label'],[7,19,'C7','the back figure\'s C7 label'],
 [11,24.2,'T4','the back figure\'s T4 label'],[19,37,'T12','the back figure\'s T12 label'],
 [20,38.6,'L1','the back figure\'s L1 label'],[23,43.4,'L4','the back figure\'s L4 label'],
 [25,46.6,'S1','the back figure\'s S1 label'],[30,52,'the tailbone','the back figure\'s Co label']];
const TORSO=[
 {ids:[49,55],s:'Cardiac plexus',lv:[11.5,11.5],side:0,
  what:'One spot on the midline, at the Heart marker: the 4th and 5th chest vertebrae, at the aortic arch',
  today:'Two spots: right of the heart, and high on the left chest',
  bar:'One plexus, one spot, on the Heart marker'},
 {ids:[33,36],s:'Celiac plexus',lv:[19.5,19.5],side:0,
  what:'One spot on the midline, at the Solar marker: the last chest and first lower back vertebrae, behind the stomach',
  today:'Two spots: right of the Solar marker, and below it toward Sacral',
  bar:'One plexus, one spot, on the Solar marker'},
 {ids:[1],s:'Lumbar plexus',lv:[20,23],side:2.2,
  what:'Both sides of the lower spine, L1 to L4, inside the psoas muscle. Above the Sacral marker',
  today:'At the crotch, below the Root marker',
  bar:'Between the Solar and Sacral markers. Root, where it is filed, is below both'},
 {ids:[6],s:'Coccygeal plexus',lv:[30,30],side:0,
  what:'The tailbone, which is the base of the spine, at the Root marker',
  today:'On the hip, right of the midline',
  bar:'At Root, where it is filed'}];

module.exports={NOSTRUCT,OLDNAME,AMBIG,DUP,ONEBODY,SAME,INSIDE,CORTEX,HEADMAP,HEAD,RULER,TORSO};
