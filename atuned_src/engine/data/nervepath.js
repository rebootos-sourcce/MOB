/* ============================================================
   NERVE PATHS BETWEEN ADDRESSES. Pass 6 of the anatomy skill
   (.claude/skills/atuned-anatomy/SKILL.md): "A straight line between two
   addresses is wrong; real nerves curve along a known course ... Tracing a
   real path needs a small number of guide points along the actual route,
   taken from the same source as the endpoints, drawn as a curve."

   Until this file the Body map drew the approved nervous figure (BMNERVE,
   art the owner locked 27 September) and drew lines between addresses only
   as the saboteur cables and the hub arcs, which are links of the Field and
   say so by bowing off the body. Nothing said "these two addresses sit on
   one real nerve, and this is the way it runs between them". This does.

   HOW A GUIDE POINT IS MADE, so no pixel is typed. A path is a list of
   waypoints, and a waypoint is one of two things:
     a number      an address. The nerve really runs through the structure
                   that address is placed on (a branch leaves there, or the
                   trunk passes it), so its placed point IS the guide. Its
                   coordinate is ANAT's, cited at its row in figure.js.
     {lv,at}       a vertebral level the atlas prints, on ANATSPINE, at the
                   distance from the midline address `at` already carries.
                   The level is the cited fact. The offset is not new: it is
                   the one that row carries, which figure.js says is
                   BMPROP's own for every v: row. No path adds a number of
                   its own.
   Either may carry s:'l' or s:'r' to take that address's point on one side
   whatever side the path is drawn on, for a nerve that crosses the midline.
   Side is the person's: their right is x under 50 on the front figure,
   which is how tests/anatomy.js ONESIDE reads 47 and 48 (the liver) right.

   WHICH SIDE IS DRAWN. A path is drawn on a side when every waypoint has a
   point on that side or on the midline, so a paired nerve draws twice and a
   path ending at a one sided structure (the liver, the spleen, the aorta)
   draws once, on its own side. `side` on a path narrows that by hand, for a
   trunk the atlas names on one side only.

   THE SOURCE is Rohen, Yokochi and Lütjen-Drecoll, Color Atlas of Anatomy,
   7th edition, the copy the owner sent (the skill's source log lists every
   part). Page numbers are PRINTED page numbers and item numbers are the
   page's own legend. Every page below was read off the PDF's text layer on
   11 December, not taken from a summary. On 25 December the plates
   themselves were looked at, path by path; the skill's log says what each
   one showed and where a course is still not traced.

   k is the approved figure's own class (BMSTYLE): auto the autonomic
   system, som the somatic nerves, cns the brain and cord. The renderer
   colours a path by it, so a path reads as the same kind of thing as the
   figure's nerve it runs beside.

   AND WHAT IS NOT DRAWN, in NERVEGAP below: a real relationship between two
   addresses that no page read gives a guide point for. A two point path is
   a straight line, which the skill rules wrong, so it waits for its page
   rather than being guessed. tests/nervepath.js holds both tables.
   ============================================================ */
var NERVEPATH=[
 /* It runs straight down the neck and crosses the subclavian artery at the
    thoracic inlet before it turns back to the root of the lung, so it keeps
    65's distance from the midline as far as T1, the first rib's level. */
 {nm:'Vagus nerve',k:'auto',w:[65,{lv:8,at:65},61,51],
  src:'p.278 items 1, 2, 19, 20 (each vagus crosses the subclavian artery on the right and the aortic arch on the left), '
   +'p.274 item 4 and p.276 items 4, 6 (the right vagus down the neck to the subclavian artery), '
   +'item 5 and p.280 items 13, 5 (pulmonary branches at the root of the lung, which is 61), '
   +'p.278 items 9, 24 and p.335 item 20 (the oesophageal plexus, which is 51)'},
 /* The anterior trunk leaves the oesophageal plexus and goes through the
    diaphragm with the oesophagus, which lies left of the midline there, so
    the hiatus is taken on 51's left point whichever side the path ends on.
    It ends at 47 on the person's right, the liver, so it draws once. */
 {nm:'Anterior vagal trunk, to the liver',k:'auto',w:[{id:51,s:'l'},{lv:17,at:51,s:'l'},47],
  src:'p.278 C (the oesophagus narrowed at the level of the diaphragm), p.335 items 8, 52, 53 (the abdominal '
   +'oesophagus with the vagal trunk), p.327 item 2 (anterior and posterior vagal trunk). T10 for the hiatus is '
   +'the level 47 already stands at, a convention the skill log names'},
 {nm:'Posterior vagal trunk, to the celiac plexus',k:'auto',side:'r',w:[51,{lv:17,at:51,s:'l'},33],
  src:'p.335 item 43 (right vagus nerve entering the celiac ganglion), item 8 (the hiatus), item 9 (celiac ganglion)'},
 /* The trunk runs beside the whole column. The two guides hold it there at
    the stellate ganglion and where it goes through the diaphragm. */
 {nm:'Sympathetic trunk',k:'auto',w:[72,{lv:8,at:72},59,{lv:19,at:72},15,27],
  src:'p.185 item 10 (the stellate ganglion, taken at T1, the first rib), p.334 (the schematic draws the trunk '
   +'beside every vertebra, so T12 is on it), p.335 items 5, 27, 29, 30 (the trunk and its three cervical ganglia), 45, 60 (its lumbar part), 34 (sacral '
   +'splanchnic nerves); p.279 item 24, p.280 items 2, 3 (the thoracic ganglia); p.471 item 18 (the trunk past L4 '
   +'to the promontory, in front of the sacrum)'},
 {nm:'Middle cervical cardiac nerve, to the cardiac plexus',k:'auto',w:[72,{lv:8,at:72},62],
  src:'p.335 items 18, 28, 29 (cardiac branches leaving the cervical ganglia), p.278 items 4, 5 (cervical cardiac '
   +'nerves descending to the bifurcation of the trachea, where the cardiac plexus is)'},
 {nm:'Greater splanchnic nerve, to the celiac plexus',k:'auto',w:[59,34,33],
  src:'p.279 item 7, p.280 item 12 (from the thoracic ganglia down the vertebral bodies), p.334 (the schematic forms it '
   +'from about the fifth to the ninth ganglia, whose middle is 59), p.327 items 4, 5, 7 '
   +'(through the lumbar part of the diaphragm into the celiac ganglion), p.335 items 6, 9'},
 {nm:'Lesser splanchnic nerve, to the aorticorenal ganglion',k:'auto',w:[59,{lv:17.5,at:59},37,39],
  src:'p.334 (the schematic takes it off about the tenth and eleventh thoracic ganglia, counted on the drawing), '
   +'p.328 (the renal artery, where 39 stands), p.327 item 5, p.334 item 32, p.335 items 32, 37 (the lesser splanchnic nerve ending at the aorticorenal '
   +'plexus on the renal artery, where 39 stands)'},
 /* one plexus down the front of the aorta, ganglion to ganglion. 40 and 35
    are placed one unit to the person's left, on the aorta (figure.js), so
    this draws once. */
 {nm:'Aortic plexus, celiac to superior hypogastric',k:'auto',w:[33,40,35,44,22],
  src:'p.335 items 9, 10, 25, 13 (celiac, superior mesenteric and inferior mesenteric ganglia, then the superior '
   +'hypogastric plexus, in one chain down the aorta), p.334 (the same on the schematic)'},
 {nm:'Splenic plexus, along the splenic artery',k:'auto',w:[33,42,41],
  src:'p.279 items 20, 21, 22 (the splenic plexus on the splenic artery, from the celiac trunk, along the pancreas), '
   +'p.335 item 23'},
 /* the plexus on the renal artery, out to the kidney */
 {nm:'Renal plexus, along the renal artery',k:'auto',w:[33,39,38],
  src:'p.335 items 9, 24, 37 (from the celiac ganglion to the aorticorenal plexus and out on the left renal artery '
   +'and its plexus), p.328 items 9, 23 (the renal artery to the hilum of the kidney), p.334 item 37'},
 /* the atlas draws the aorta and not the plexus on it, so this is the
    vessel's course, which a plexus round a vessel follows */
 {nm:'Thoracic aortic plexus, through the diaphragm',k:'auto',w:[52,{lv:19,at:52},33],
  src:'p.278 items 25, 34 (the descending aorta, then through the diaphragm in front of the column), p.325 (the '
   +'aorta at the level of the twelfth thoracic vertebra), p.334 items 9, 19 (the thoracic aorta and the celiac ganglion)'},
 /* Down the neck on scalenus anterior, into the chest over the first rib, and
    down the side of the pericardium. */
 {nm:'Phrenic nerve, cervical plexus to the pericardium',k:'som',w:[64,{lv:8,at:64},57],
  src:'p.183 items 17, 26 and p.184 items 10, 21 (the cervical plexus and the phrenic nerve on scalenus anterior), '
   +'p.413 items 11, 14, 26, p.274 item 31 and p.276 items 16, 35 (the phrenic nerves down the sides of the chest)'},
 {nm:'Brachial plexus, first rib to the armpit',k:'som',w:[74,60,75],
  src:'p.413 items 13, 4, 5, 17, 18, 29 (roots over the first rib, behind the clavicle and pectoralis minor, the '
   +'cords round the axillary artery); p.207 items 15, 17 and p.214 item 13 (the pectoral nerves off the cords '
   +'under pectoralis minor, which is 60)'},
 /* 50 is placed beside the spine on the back, where a thoracic spinal nerve
    splits into its dorsal and ventral rami; the ventral ramus is the
    intercostal nerve, which gives its lateral cutaneous branch at the side
    (56) and runs on round to the front (54). Crosses from the back figure
    to the front, so part of it is dashed on each. */
 {nm:'Intercostal nerve',k:'som',w:[50,56,54],
  src:'p.214 items 33, 42 and 17, 20 (the segmental schematic: dorsal branch and root of a spinal nerve, the '
   +'intercostal nerve round the wall), p.207 item 22, p.214 items 18, 32 (the lateral cutaneous branches at the '
   +'side), p.279 items 3, 25'},
 /* The two nerves leave L1 together and run side by side to the iliac
    crest. 7 is placed at the anterior superior iliac spine (figure.js,
    p.472 item 5), so its point is the guide for the ilio-inguinal nerve's
    turn into the inguinal canal, and 31 is at the superficial ring. */
 {nm:'Iliohypogastric and ilio-inguinal nerves, L1',k:'som',w:[1,7,31],
  src:'p.472 items 20, 21 (both from L1), p.471 items 1, 2, 3 (through transversus abdominis at the crest), '
   +'p.470 items 2, 3, p.218 items 12, 37 (the ilio-inguinal nerve at the superficial inguinal ring)'},
 {nm:'Lumbosacral trunk, over the promontory',k:'som',w:[1,{lv:25,at:28},28],
  src:'p.471 items 17, 20, 21 (the lumbosacral trunk passing the sacral promontory into the sacral plexus), '
   +'p.472 item 13 (the promontory level with S1)'},
 /* It does not run straight down the midline to the perineum: it leaves the
    pelvis beside the sacrum, goes round the sacrospinous ligament, which is
    level with the coccyx, and comes back in. */
 {nm:'Pudendal nerve, from the sacral plexus',k:'som',w:[17,23,{lv:30,at:17},2],
  src:'p.471 item 22 (the coccyx, level with the sacrospinous ligament, item 23), p.482 (the pudendal nerve leaves '
   +'by the greater sciatic foramen and comes back by the lesser), p.483 item 6, p.470 (the pudendal plexus, S2 to S4, bracketed inside the lumbosacral plexus, which is 23), p.471 items 21, '
   +'23, 24, 26 (the pudendal nerve leaving the sacral plexus round the sacrospinous ligament to the perineum)'},
 {nm:'Spinal cord to the cauda equina',k:'cns',w:[16,8,6],
  src:'p.472 items 27, 28, 30 (the medullary cone, the root filaments below it, the terminal filament), p.471 item '
   +'15 (the cauda equina), p.322, p.346 (its span, already cited for 8)'},
 {nm:'Visual pathway',k:'cns',w:[79,83,85,82],
  src:'p.137 items 16, 20, 8, 19, 11, 25 (optic nerve, optic tract, lateral geniculate body, the optic radiation '
   +'and its genu, visual cortex), the order research.js INSIDE gives'}];

/* A real relationship with nothing drawn, and why. Two kinds: a course no
   page read gives a guide for (a straight line would be a guess), and two
   addresses already standing on one point, where there is no path to draw. */
var NERVEGAP=[
 {nm:'Phrenic nerve to its pericardial branch',ids:[57,53],
  why:'53 is on the midline of the pericardium and no page read labels the branch, so there is no third point'},
 {nm:'Hepatic plexus, along the common hepatic artery',ids:[33,48],
  why:'p.279 item 10 labels it, but no address or printed level lies between the celiac trunk and 48'},
 {nm:'Genitofemoral nerve, down the front of psoas',ids:[1,18],
  why:'p.335 item 11 puts it on psoas major, which nothing on the figure marks'},
 {nm:'Obturator nerve, along the pelvic wall',ids:[1,10],
  why:'p.471 items 6, 7 show its course on obturator internus, which nothing on the figure marks; 28 is the sacral '
   +'plexus chart point, not the pelvic brim'},
 {nm:'Sciatic nerve, out of the pelvis',ids:[17,14],
  why:'the greater sciatic foramen is not a point on the figure, and p.482\'s triangle places 14, not the course to it'},
 {nm:'Recurrent laryngeal nerve, round the arch and back up',ids:[65,67],
  why:'both stand on one point in the neck, so the path is a loop whose turn (under the subclavian artery on the '
   +'right, the aortic arch on the left, p.278 items 2, 16, 21) needs a distance from the midline no page gives'},
 {nm:'Sacral splanchnic nerves, to the inferior hypogastric plexus',ids:[27,3],
  why:'p.335 items 34, 35 give the two, and nothing between them'},
 /* 27 December: 19 and 71 moved to places of their own, and no page read gives
    a guide from there. */
 {nm:'No guide read for these two',ids:[19,71],why:'the inferior rectal nerve and the internal laryngeal branch: a straight line would be a guess'},
 {nm:'One structure, one point',ids:[10,20,3,26,49,55,33,36,65,66],
  why:'research.js SAME and INSIDE: these share their place, so there is no course between them to draw'}];
/* 11 December: 73 was in this list, sharing 69's shoulder point. PR #305
   (BI3a, Heart/Throat/Crown) moved 73's own ANAT place off that point to
   C1, just below the foramen magnum (nodes.js's own "was" comment on 73),
   so the two no longer stand together and this gap no longer applies to
   them. 69 keeps its own place; nothing here draws a course for either. */

/* The figure height of a vertebral level, ANATSPINE's own interpolation, the
   same arithmetic bmPlaces (ui/map.js) and pmAnat use. Copied rather than
   shared because those two are local to their renderers and this file must
   resolve a path with no renderer loaded, which is how the gate runs it. */
function anatSpineY(lv){var R=ANATSPINE,i=0;while(i<R.length-2&&lv>R[i+1][0])i++;
 var a=R[i],b=R[i+1];return a[1]+(lv-a[0])*(b[1]-a[1])/(b[0]-a[0]);}
/* One path's points on one side, or null when a waypoint has no point there.
   at(id) is the address's placed points as [x,y] pairs, front figure units,
   which the renderer and the gate each build from ANAT their own way. Each
   point carries the address whose place it stands on, so the renderer can
   ask which surface it belongs to. */
function nervePathPts(path,side,at){
 /* a point on the side itself wins over one on the midline: 82, the visual
    cortex, has one point inside the half unit and one outside it, and
    taking the first that would do drew both sides through the same one */
 var MID=0.5, pick=function(id,s){var ps=at(id)||[],own=null,mid=null;
  ps.forEach(function(p){var o=p[0]<50-MID?'r':p[0]>50+MID?'l':'m';
   if(o===s)own=own||p;else if(o==='m')mid=mid||p;});
  return own||mid;};
 var out=[];
 for(var i=0;i<path.w.length;i++){var q=path.w[i],id,s,p;
  if(typeof q==='number'){id=q;s=side;}else{id=q.id!=null?q.id:q.at;s=q.s||side;}
  p=pick(id,s);if(!p)return null;
  out.push(typeof q==='object'&&q.lv!=null?{x:p[0],y:anatSpineY(q.lv),id:id}:{x:p[0],y:p[1],id:id});}
 return out;}
/* the sides a path draws on: each of the two that resolves, and once only
   when both resolve to the same points (a path wholly on the midline) */
function nervePathSides(path,at){
 var sides=path.side?[path.side]:['r','l'], seen={}, out=[];
 sides.forEach(function(s){var P=nervePathPts(path,s,at);if(!P)return;
  var key=P.map(function(p){return p.x.toFixed(3)+','+p.y.toFixed(3);}).join(' ');
  if(seen[key])return;seen[key]=1;out.push({s:s,pts:P});});
 return out;}
/* Catmull-Rom through the points, as cubic Bezier segments: the curve passes
   through every waypoint, which is the point of a guide, and leaves each
   along the line between its neighbours, so no corner is drawn at a guide.
   Returns [[c1x,c1y,c2x,c2y,x,y],...], one per span. */
function nervePathBez(P){
 var out=[];
 for(var i=0;i<P.length-1;i++){var p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||P[i+1];
  out.push([p1.x+(p2.x-p0.x)/6,p1.y+(p2.y-p0.y)/6,p2.x-(p3.x-p1.x)/6,p2.y-(p3.y-p1.y)/6,p2.x,p2.y]);}
 return out;}
