/* ============================================================
   THE LIMB MARMA POINTS, PLACES ONLY. The owner, 24 December: "if you get
   them placed, we can figure out what they are later on. Just get the accurate
   location and we'll figure out the word later on."

   The points of each limb are written here once and mirrored. A row carries
   its name (nm, an internal key), the plain place a person reads (lab, owner
   ruling: "Say Groin"), its limb, the figure it is drawn on, the rule that places it, where
   that location comes from, and the plain words for the location. It carries no
   pattern, no charge and no reading of its own, and nothing that counts a seat
   reads this table: these are not addresses.

   CHANGED 25 December, owner ruling, his words: "Because right now they're
   gray." The Body page now lights each one with the load of the addresses on
   the nerve that feeds it (map.js, bmLimbLoad). Nothing is added to this table.

   NO COORDINATE IS TYPED. limbLandmarks reads the landmarks off BODYPATH, the
   outline the Body page clips to, and each row's at() is a proportion between
   them. Two read an ANAT row of their own name: Kakshadhara where the marma
   chart draws it, and Vitapa where address 18 stands (CHANGED 25 December).

   src: 'text'      docs/research/marma-validation.md, read from search results
        'chart'     proto/anatomy-ref/refs/marma-points-chart.png, a drawing
        'classical' classical description only, not checked against a source
                    read in full
   The tag says where the LOCATION comes from. The fraction along the limb is
   the team's own rule, open to correction.

   Side is the person's: their right is x under 50. face is the figure the
   marker is drawn on. Heights of the shoulder (0.818 of stature) and the elbow
   (0.630) are Drillis and Contini's body segment figures (1966, as tabled in
   Winter, Biomechanics and Motor Control of Human Movement), because a
   silhouette shows neither, and the knee (0.285) from the same table. Three finger breadths (3 angula) is taken as 6 cm
   on a 175 cm person.
   ============================================================ */
/* CHANGED 27 December. A twelfth point in each arm, the shoulder, the team's
   pick (DECISIONS.md): the axillary nerve, C5 to C6, where it turns round the
   top of the arm bone, 5 to 7 cm under the shoulder tip. And each arm point
   names in nv the nerve really at that place; the load it shows still comes
   from the address on the plexus those nerves leave. */
var LIMBPTS=[
 {nm:'Axillary', lab:'Shoulder', nv:'axillary nerve', limb:'arm', face:'back', src:'text', say:'the outer side of the shoulder',
  rule:'5 cm below the top of the shoulder, on the outer side of the arm bone',
  at:function(L){var y=L.shoulder+5*L.angula3/6; return [L.row(y,'arm')[0]+1.6, y];}},
 {nm:'Kakshadhara', lab:'Front of the armpit', nv:'brachial plexus', limb:'arm', face:'front', src:'text', say:'the front of the armpit',
  rule:'the front of the armpit, where the marma chart draws it (ANAT, m.kaksha)',
  at:function(L){return L.kaksha;}},
 {nm:'Lohitaksha', lab:'Top of the arm', nv:'medial cutaneous nerve of the arm', limb:'arm', face:'front', src:'text', say:'the root of the arm, at the armpit',
  rule:'just below the armpit: half way from the armpit point to the middle of the upper arm, on the inner side',
  at:function(L){var y=(L.kaksha[1]+(L.shoulder+L.elbow)/2)/2; return [(L.arm(y)+L.kaksha[0])/2, y];}},
 {nm:'Urvi', lab:'Middle of the upper arm', nv:'musculocutaneous', limb:'arm', face:'front', src:'classical', say:'the middle of the upper arm',
  rule:'half way from the shoulder to the elbow, on the middle of the arm',
  at:function(L){var y=(L.shoulder+L.elbow)/2; return [L.arm(y), y];}},
 {nm:'Ani', lab:'Above the elbow', nv:'musculocutaneous, with the median beside it', limb:'arm', face:'front', src:'text', say:'three finger breadths above the elbow',
  rule:'3 angula above the elbow, toward the shoulder',
  at:function(L){var y=L.elbow-L.angula3; return [L.arm(y), y];}},
 {nm:'Kurpara', lab:'Inner elbow', nv:'median', limb:'arm', face:'front', src:'text', say:'the inner elbow',
  rule:'elbow height, half way from the middle of the arm to its inner (little finger) edge',
  at:function(L){return [(L.arm(L.elbow)+L.row(L.elbow,'arm')[1])/2, L.elbow];}},
 {nm:'Indrabasti', lab:'Middle of the forearm', nv:'median', limb:'arm', face:'front', src:'chart', say:'the middle of the forearm',
  rule:'half way from the elbow to the wrist',
  at:function(L){var y=(L.elbow+L.wrist)/2; return [L.arm(y), y];}},
 {nm:'Manibandha', lab:'Wrist', nv:'median and ulnar', limb:'arm', face:'front', src:'chart', say:'the wrist joint',
  rule:'the narrowest point of the outline between forearm and hand',
  at:function(L){return [L.arm(L.wrist), L.wrist];}},
 {nm:'Kurchashira', lab:'Below the wrist', nv:'radial', limb:'arm', face:'front', src:'chart', say:'below the wrist, at the root of the thumb',
  rule:'just past the wrist, half way from the middle of the wrist to the thumb edge',
  at:function(L){var y=L.wrist+0.7; return [(L.arm(y)+L.row(y,'arm')[0])/2, y];}},
 {nm:'Kurcha', lab:'Base of the thumb', nv:'median', limb:'arm', face:'front', src:'chart', say:'the base of the thumb',
  rule:'six tenths of the way from the wrist to the thumb web, on the thumb pad',
  at:function(L){return limbBetween([L.arm(L.wrist),L.wrist], L.webs[0], 0.6);}},
 {nm:'Kshipra', lab:'Between thumb and index finger', nv:'median and radial', limb:'arm', face:'front', src:'text', say:'between the thumb and the index finger',
  rule:'the notch of the outline between thumb and index finger, a tenth back toward the wrist',
  at:function(L){return limbBetween([L.arm(L.wrist),L.wrist], L.webs[0], 0.9);}},
 {nm:'Talahridaya', lab:'Center of the palm', nv:'median and ulnar', limb:'arm', face:'front', src:'text', say:'the center of the palm',
  rule:'half way from the wrist to the root of the middle finger',
  at:function(L){return limbBetween([L.arm(L.wrist),L.wrist], limbBetween(L.webs[1],L.webs[2],0.5), 0.5);}},
 {nm:'Vitapa', lab:'Groin', limb:'leg', face:'front', src:'text', say:'the groin, between the thigh and the genitals',
  rule:'the pubic crest, where the superficial inguinal ring is',  /* ANAT, the row of address 18 */
  at:function(L){return L.vitapa;}},
 {nm:'Lohitaksha', lab:'Top of the thigh', limb:'leg', face:'front', src:'text', say:'the root of the thigh',
  rule:'below the groin crease: half way from the pubic crest to the crotch, on the middle of the thigh',
  at:function(L){return [L.leg(L.crotch+1), (L.vitapa[1]+L.crotch)/2];}},
 {nm:'Urvi', lab:'Middle of the thigh', limb:'leg', face:'front', src:'chart', say:'the middle of the thigh',
  rule:'0.24 of crotch to knee below the crotch, the marma chart\'s own share',
  at:function(L){var y=L.crotch+0.24*(L.knee-L.crotch); return [L.leg(y), y];}},
 {nm:'Ani', lab:'Above the knee', limb:'leg', face:'front', src:'text', say:'three finger breadths above the knee',
  rule:'3 angula above the knee',
  at:function(L){var y=L.knee-L.angula3; return [L.leg(y), y];}},
 {nm:'Janu', lab:'Knee', limb:'leg', face:'front', src:'chart', say:'the knee joint',
  rule:'the knee joint, 0.285 of stature above the sole',
  at:function(L){return [L.leg(L.knee), L.knee];}},
 {nm:'Indrabasti', lab:'Calf', limb:'leg', face:'back', src:'text', say:'the calf',
  rule:'0.26 of knee to ankle below the knee, as the marma chart draws it',
  at:function(L){var y=L.knee+0.26*(L.ankle-L.knee); return [L.leg(y), y];}},
 {nm:'Gulpha', lab:'Ankle', limb:'leg', face:'back', src:'chart', say:'the ankle joint',
  rule:'0.042 of stature above the sole, the height of the ankle bone',
  at:function(L){return [L.leg(L.ankle), L.ankle];}},
 {nm:'Kurchashira', lab:'Below the ankle', limb:'leg', face:'front', src:'chart', say:'below the ankle',
  rule:'just below the ankle, half way from the middle to the outer edge',
  at:function(L){var y=L.ankle+1.2; return [(L.leg(y)+L.row(y,'leg')[0])/2, y];}},
 {nm:'Kurcha', lab:'Top of the foot', limb:'leg', face:'front', src:'chart', say:'the top of the foot',
  rule:'half way from the ankle to the first web of the toes',
  at:function(L){return limbBetween([L.leg(L.ankle),L.ankle], L.toeWeb, 0.5);}},
 {nm:'Talahridaya', lab:'Sole of the foot', limb:'leg', face:'front', src:'text', say:'the center of the sole',
  rule:'0.65 of the way from the ankle to the sole, on the middle of the foot (the sole itself is not seen)',
  at:function(L){var y=L.ankle+0.65*(L.sole-L.ankle); return [L.leg(y), y];}},
 {nm:'Kshipra', lab:'Between the first two toes', limb:'leg', face:'front', src:'chart', say:'between the first two toes',
  rule:'the notch of the outline between the big toe and the second toe, 0.15 back toward the ankle',
  at:function(L){return limbBetween(L.toeWeb, [L.leg(L.ankle),L.ankle], 0.15);}}];

function limbBetween(a,b,t){return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];}

/* The landmarks of the person's right arm and leg, read off the outline. */
var _limbLm=null;
function limbLandmarks(){
 if(_limbLm)return _limbLm;
 var v=BODYPATH.match(/-?\d+(\.\d+)?/g).map(Number), pt=[[v[0],v[1]]], i;
 for(i=2;i+5<v.length;i+=6)pt.push([v[i+4],v[i+5]]);
 var P=pt.map(function(p){return [PMTX+p[0]*PMS, PMTY+p[1]*PMS];});
 /* where the outline crosses one height, on the person's right, left to right */
 var cross=function(y){var xs=[];for(var a=0,b=P.length-1;a<P.length;b=a++){var A=P[a],B=P[b];
  if((A[1]>y)!==(B[1]>y))xs.push(A[0]+(y-A[1])*(B[0]-A[0])/(B[1]-A[1]));}
  return xs.filter(function(x){return x<50;}).sort(function(a,b){return a-b;});};
 /* the two edges of the limb on a row: an arm is the outermost pair, a leg the pair nearest the midline */
 var row=function(y,limb){var xs=cross(y);return limb==='arm'?[xs[0],xs[1]]:[xs[xs.length-2],xs[xs.length-1]];};
 var mid=function(y,limb){var r=row(y,limb);return (r[0]+r[1])/2;};
 var narrowest=function(y0,y1,limb){var min=1e9,run=[],y,w,r;
  /* an arm is read only down to where the thumb parts from it */
  for(y=y0;y<=y1&&!(limb==='arm'&&cross(y).length>=4);y+=0.05){r=row(y,limb);w=r[1]-r[0];if(w<min)min=w;}
  for(y=y0;y<=y1&&!(limb==='arm'&&cross(y).length>=4);y+=0.05){r=row(y,limb);if(r[1]-r[0]<min+0.05)run.push(y);}
  return (run[0]+run[run.length-1])/2;};
 var sole=0;P.forEach(function(p){sole=Math.max(sole,p[1]);});
 var head=ANATHEAD.ytop, H=sole-head;
 var shoulder=sole-0.818*H, elbow=sole-0.630*H;
 var armpit=null,y;for(y=shoulder;y<60&&armpit===null;y+=0.05)if(cross(y).length>=3)armpit=y;
 var crotch=null;for(y=50;y<62&&crotch===null;y+=0.01)if(cross(y).some(function(x){return x>49;}))crotch=y;
 var wrist=narrowest(elbow,elbow+16,'arm');
 /* CHANGED 25 December: the knee was the outline's narrowest row under the
    thigh, which on this figure is below the knee cap, 6 cm too low. It is a
    share of stature, as the shoulder and elbow are. */
 /* CHANGED 27 December: the ankle was the narrowest row of the shin, 17 cm above
    the sole. The outer ankle bone stands 7.3 cm up on a 175.6 cm man (ANSUR II
    lateral malleolus height), 0.042 of stature. */
 var knee=sole-0.285*H, ankle=sole-0.042*H;
 /* a web is a vertex higher than both its neighbours: between two fingers, or two toes */
 var high=function(j){return P[j][1]<P[j-1][1]&&P[j][1]<P[j+1][1];};
 var wx=row(wrist,'arm')[1], webs=[], toes=[];
 for(i=1;i<P.length-1;i++){if(!high(i))continue;
  if(P[i][0]<wx&&P[i][1]>wrist+2)webs.push(P[i]);
  if(P[i][0]<50&&P[i][1]>sole-1)toes.push(P[i]);}
 webs.sort(function(a,b){return a[0]-b[0];}); toes.sort(function(a,b){return b[0]-a[0];});
 /* above the armpit the arm is not apart from the trunk, so its middle line is carried on up */
 var a0=armpit+0.5, x0=mid(a0,'arm'), slope=(mid(elbow,'arm')-x0)/(elbow-a0);
 var chart=function(key){var r=ANAT.filter(function(q){return q.c&&q.c.indexOf(key)>=0;})[0];return r.f[0];};
 /* CHANGED 25 December: the groin left its chart mark, so it is read off its address row */
 var groin=function(){var v=ANAT.filter(function(q){return q.ids.indexOf(18)>=0;})[0].v[0];return [50+v[1],anatSpineY(v[0])];};
 return (_limbLm={shoulder:shoulder,elbow:elbow,wrist:wrist,armpit:armpit,crotch:crotch,knee:knee,ankle:ankle,sole:sole,
  webs:webs,toeWeb:toes[0],angula3:6*H/175,kaksha:chart('m.kaksha'),vitapa:groin(),row:row,
  arm:function(y){return y<a0?x0+slope*(y-a0):mid(y,'arm');},
  leg:function(y){return mid(y,'leg');}});}

/* all of them in figure units: each row on the person's right, then its mirror on their left */
var _limbPts=null;
function limbPoints(){
 if(_limbPts)return _limbPts;
 var L=limbLandmarks(), out=[];
 ['r','l'].forEach(function(side){LIMBPTS.forEach(function(q){var p=q.at(L), x=Math.round(p[0]*100)/100;
  out.push({nm:q.nm,lab:q.lab,nv:q.nv||'',limb:q.limb,side:side,face:q.face,rule:q.rule,src:q.src,say:q.say,
   x:side==='r'?x:Math.round((100-x)*100)/100, y:Math.round(p[1]*100)/100});});});
 return (_limbPts=out);}
