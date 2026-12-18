/* ============================================================
   WHERE IT HURTS, SAID IN WORDS, READ TO AN ADDRESS. 18 December, the
   owner's order: on the Body page, when a person tells Source AI where it
   hurts ("I've got a pain in my upper right back"), the app reads the place,
   finds the nearest of the 108 somatic addresses and opens it exactly as a
   tap would, and the reading fills with that address. "Make sure it's robust
   and enterprise ... remember it's a fully integrated system."

   WHAT THIS IS. A reader, pure and host free, from a phrase to a ranked list
   of addresses with the reason for each. Three dimensions are read off the
   words: the side (the PERSON's own right or left), the height (upper, mid,
   lower, or a named landmark), and the face (front or back). A landmark word
   is either a band of vertebral levels on ANATSPINE, or a named structure
   that already has its own row in ANAT, found by an address it holds,
   because address numbers are identity and a row's sentence is not. Nothing
   here types a coordinate: every place is ANAT's (engine/data/figure.js),
   turned into figure units by the same arithmetic the Body page's bmPlaces
   uses (ui/map.js), and every level is a standard vertebral level, counted
   the way figure.js counts them, C1 as 1 through the tailbone at 30.

   THE FIGURE'S SIDES. ANAT's three kinds of row carry the person's right
   three different ways: h rows by MNI x, where plus is the person's right;
   v rows by an offset, where plus is the person's left (35, the aortic
   plexus, "one unit to the person's left", is +1); f rows in figure units,
   where the person's right is the lower x, as on every front view. All three
   come out here the way bmPlaces turns them out, x below 50 is the person's
   right, so "right" means x below the midline and nothing else.

   ASK, DO NOT GUESS. Ruled 5 December for the body question (srcPlaceReady,
   engine/sourceai.js), and it holds here: when a dimension the person did
   not say would change which address opens, this answers vague with ONE
   short question about that dimension, and selects nothing. Whether a
   dimension matters is measured, not assumed: the reader resolves the phrase
   under every way the missing word could have gone, and asks only when the
   answers differ. "My neck" asks front or back, because the two faces hold
   different addresses; "my jaw" does not ask a side, because the same
   address stands at the angle of the jaw on both.

   WHAT IT REFUSES TO READ AS A PLACE.
     the safety line      srcSafe (engine/safe.js) wins, always, and a phrase
                          it stops is never searched.
     the urgent body      a few phrases that are an emergency before they are
                          a place, chest pain and not being able to breathe
                          among them (BODYLOC_URGENT, below). A person saying
                          them is pointed at the emergency number the crisis
                          panel already carries, and the map does not move.
                          The team's pick, 18 December, open to his correction:
                          the 9 October ruling deferred a phrase detector for
                          crisis, and this one reads only to NOT do something.
     a no                 "no pain in my back" opens nothing.
     a word doing another job   "back to the story", "hand it over", "right
                          now", "head home", "the heart of it". A word that is
                          also a verb or an idiom counts as a place only beside
                          a possessive, a side or height word, or a word for
                          pain.
   A place no address stands in (the knee, the hand) says so by name and
   opens nothing: a wrong address opened silently is the one failure this
   must never have.

   COST. One pass over the words, a fixed table, and a scoring loop over the
   108 addresses' places per reading, which is a few hundred points. Nothing
   here runs per keystroke; the page reads a phrase on Enter or on a final
   transcript. The places are built once and kept.
   ============================================================ */

/* One 5 cm cell of the Body page's grid, in figure units: the resolution the
   spec settled on from three sources that agree (BODY-MAP-SPEC.md section 5,
   and map.js's own BMU, 5 cm on a 175 cm person whose figure stands 93.674
   units). An address further than this outside the band a word names is not
   "there", and the reader says so rather than opening it. */
var BODYLOC_NEAR=5/(175/93.674);
/* the half unit nervePathPts (engine/data/nervepath.js) already calls the
   midline: a point inside it stands for both sides */
var BODYLOC_MID=0.5;

/* WHICH SURFACE EACH ADDRESS IS REACHED FROM is the Body page's own split,
   BMBACK and BMBOTH (engine/data/figure.js), read the way bmView reads it:
   the head is the head, both is the top of the shoulder, the rest is front. */
function bodyLocView(id){
 var n=BY[id]; if(!n)return null;
 if(n.b==='Crown'||n.b==='3rd Eye')return 'head';
 return BMBACK.indexOf(id)>=0?'back':BMBOTH.indexOf(id)>=0?'both':'front';}

/* EVERY PLACE, in figure units, the arithmetic of bmPlaces (ui/map.js) and
   anatSpineY (engine/data/nervepath.js) and no other. Each point of a paired
   row carries every address of its row, which is how a region on either side
   finds them on the map, so the reader finds them the same way. */
var _bodyLocPts=null;
function bodyLocPlaces(){
 if(_bodyLocPts)return _bodyLocPts;
 var H=ANATHEAD, mm=(H.topZ-H.earZ)/(H.year-H.ytop), yp={}, out=[];
 PMBANDS.forEach(function(b){yp[b.k]=b.yp;});
 ANAT.forEach(function(row,ri){
  var src=row.h?'atlas':row.v?'spine':row.f?'chart':'seat';
  var pts=row.h?row.h.map(function(p){return [50-p[0]/mm,H.ytop+(H.topZ-p[1])/mm];})
   :row.v?row.v.map(function(p){return [50+p[1],anatSpineY(p[0])];})
   :row.f?row.f.map(function(p){return [p[0],p[1]];})
   :[[50,yp[row.at]]];
  var view=bodyLocView(row.ids[0]);
  pts.forEach(function(p){
   if(typeof p[1]!=='number'||p[1]!==p[1])return;
   out.push({x:p[0], y:p[1], ids:row.ids.slice(), view:view, row:ri, s:row.s, src:src,
    side:p[0]<50-BODYLOC_MID?'r':p[0]>50+BODYLOC_MID?'l':'m'});});});
 return (_bodyLocPts=out);}

/* ---------- the words ---------- */
/* a named landmark stands on the ANAT row that holds this address: the row
   whose own sentence names that structure. Cited in the answer by its s. */
var BODYLOC_NAMED={
 forehead:79, brow:79, eyes:79, eye:79, 'third eye':79, 'between my eyes':79, 'between the eyes':79,
 temple:102, temples:102,
 crown:107, 'top of my head':107, 'top of the head':107, 'top of head':107,
 'back of my head':84, 'back of the head':84, 'back of head':84, 'base of my skull':84,
 'base of the skull':84, 'base of skull':84, occipital:84,
 jaw:70, jaws:70, jawline:70,
 armpit:75, armpits:75, underarm:75,
 collarbone:74, collarbones:74, clavicle:74,
 heart:53, 'collar bone':74, 'collar bones':74,
 navel:44, 'belly button':44, bellybutton:44,
 'solar plexus':33,
 kidney:38, kidneys:38, flank:38, flanks:38,
 groin:18,
 /* the tailbone is the coccygeal plexus's own row, "the tailbone" */
 tailbone:6, coccyx:6,
 'pelvic floor':12, perineum:2,
 buttock:14, buttocks:14, glute:14, glutes:14, bum:14, butt:14, bottom:14,
 'between my shoulder blades':50, 'between the shoulder blades':50, 'between shoulder blades':50,
 'side of my chest':56, 'side of the chest':56, ribs:56, rib:56, 'rib cage':56, ribcage:56,
 trap:69, traps:69, trapezius:69,
 /* the top of the shoulder on the trapezius, which the Body page draws on
    both faces (BMBOTH), so a shoulder is never asked front or back */
 shoulder:69, shoulders:69, 'top of my shoulder':69, 'top of the shoulder':69,
 /* the hip by its two bony landmarks, each a row's own sentence: the front
    inside the anterior superior iliac spine (7), the back the dimples over
    the sacroiliac joints (17). The face decides, and is asked */
 hip:{front:7, back:17}, hips:{front:7, back:17}};
/* a band of vertebral levels, C1 as 1 through the tailbone at 30, figure.js's
   own count. lv is the whole part, and upper, mid and lower are its thirds
   where the part is long enough to have them. face is where the part is
   reached from; null is a part on both faces, which is when the reader may
   need to ask. Each level is standard anatomy, said beside it. */
var BODYLOC_BAND={
 /* C1 under the skull to C7 at the base of the neck */
 neck:{lv:[1,7], face:null},
 nape:{lv:[1,7], face:'back'},
 /* the larynx and the trachea's start, C3 to C7 */
 throat:{lv:[3,7], face:'front'},
 /* the thoracic spine. T1 to T6 is the upper back, T7 to T12 the middle,
    the five lumbar vertebrae the lower back */
 back:{lv:[8,24], face:'back', upper:[8,13], mid:[14,19], lower:[20,24]},
 'upper back':{lv:[8,13], face:'back'},
 'mid back':{lv:[14,19], face:'back'}, 'middle back':{lv:[14,19], face:'back'},
 'lower back':{lv:[20,24], face:'back'}, 'low back':{lv:[20,24], face:'back'}, lumbar:{lv:[20,24], face:'back'},
 spine:{lv:[8,30], face:'back', upper:[8,13], mid:[14,19], lower:[20,26]},
 /* the scapula lies over the second to the seventh rib, T2 to T7 */
 'shoulder blade':{lv:[9,14], face:'back'}, 'shoulder blades':{lv:[9,14], face:'back'},
 scapula:{lv:[9,14], face:'back'},
 /* the sacrum and the coccyx, S1 to the tailbone */
 sacrum:{lv:[25,30], face:'back'},
 /* the sternum, its manubrium at T3 to T4 to the xiphoid at T9, read from the
    first rib at T1. The upper chest is to T5, the lower below */
 chest:{lv:[8,16], face:'front', upper:[8,12], lower:[13,16]},
 sternum:{lv:[8,16], face:'front', upper:[8,12], lower:[13,16]},
 breastbone:{lv:[8,16], face:'front', upper:[8,12], lower:[13,16]},
 /* the abdomen, the diaphragm's opening at T10 to the pubic bone, S3, the
    upper half above the navel at L3 */
 abdomen:{lv:[17,27], face:'front', upper:[17,21], lower:[22,27]},
 belly:{lv:[17,27], face:'front', upper:[17,21], lower:[22,27]},
 stomach:{lv:[17,27], face:'front', upper:[17,21], lower:[22,27]},
 tummy:{lv:[17,27], face:'front', upper:[17,21], lower:[22,27]},
 gut:{lv:[17,27], face:'front', upper:[17,21], lower:[22,27]},
 /* the pelvis, the iliac crest at L4 to the tailbone */
 pelvis:{lv:[24,30], face:'front'}};
/* parts no address stands in, said by name and never searched */
var BODYLOC_LIMB=['arm','arms','upper arm','forearm','forearms','elbow','elbows','wrist','wrists',
 'hand','hands','palm','palms','finger','fingers','thumb','thumbs','knuckle','knuckles',
 'leg','legs','thigh','thighs','knee','knees','shin','shins','calf','calves','ankle','ankles',
 'foot','feet','toe','toes','heel','heels','sole'];
/* parts with no single place: a head is asked where in it */
var BODYLOC_ASKHEAD=['head','skull','brain','headache','scalp'];
/* words that are as often something else: a place only beside a possessive,
   a side or height word, a face word or a word for pain */
var BODYLOC_AMBIG=['back','hand','hands','head','chest','heart','arm','arms','foot','feet','face',
 'temple','crown','hip','trunk','palm','bottom','gut','butt','trap','traps','sole','brow','eye','eyes'];
var BODYLOC_OWN=['my','me','mine','your','his','her','their','our','the','this','a','its'];
var BODYLOC_PAIN=['pain','pains','painful','hurt','hurts','hurting','ache','aches','aching','achy','sore',
 'soreness','tight','tightness','tense','tension','stiff','stiffness','sharp','burning','burns','throbbing',
 'throbs','pulling','knot','knots','spasm','spasms','cramp','cramps','cramping','pressure','twinge','twinges',
 'injured','injury','pinched','numb','tingling','tingles','heavy','heaviness','stabbing','dull','niggle',
 'twinging','headache','feel','feels','feeling','felt','held','holding','carry','carrying','bothering'];
var BODYLOC_SIDE={right:'r', left:'l', both:'both', rhs:'r', lhs:'l'};
var BODYLOC_HEIGHT={upper:'upper', top:'upper', high:'upper', higher:'upper', mid:'mid', middle:'mid',
 centre:'mid', center:'mid', lower:'lower', low:'lower', bottom:'lower', base:'lower'};
var BODYLOC_FACE={front:'front', back:'back', rear:'back', behind:'back'};
/* a word after right or left that makes it an intensifier, "right in my
   back", "right now", and never a side */
var BODYLOC_NOTSIDE=['now','away','in','at','on','there','here','between','under','above','below',
 'behind','across','through','into','after','before','then','thing','way','answer','time','one'];
var BODYLOC_NOT=['no','not','never','without','nothing','none','dont','doesnt','isnt','aint','wasnt',
 'didnt','wont','havent','hasnt','neither','nor'];
var BODYLOC_FINE=['fine','ok','okay','alright','good','better','great','healed'];
/* skipped between a modifier and its part: "the right hand side of my back" */
var BODYLOC_FILL=['my','the','a','an','of','in','on','at','side','sides','hand','area','region','part',
 'bit','little','just','sort','kind','kinda','this','that','its','your','his','her','their','our','is',
 'very','really','pretty','quite','bit','corner','spot','patch','point','me','around','near','towards',
 'toward','by','down','up','one','of'];
var BODYLOC_STOP=/^(?:but|though|although|however|whereas|yet|except)$/;
var BODYLOC_JOIN=/^(?:and|or|plus|also|then|with|as well)$/;
/* AN EMERGENCY BEFORE IT IS A PLACE. Each a run of whole words, read on the
   same normalised copy as the places, and stopped by a no just before it the
   way a place is ("no chest pain"). */
var BODYLOC_URGENT=['chest pain','chest pains','pain in my chest','pain in the chest','my chest hurts',
 'chest hurts','chest is hurting','crushing chest','crushing pain','chest pressure','pressure in my chest',
 'cant breathe','cannot breathe','can not breathe','cant catch my breath','trouble breathing','struggling to breathe',
 'hard to breathe','difficulty breathing','short of breath','shortness of breath','not breathing',
 'face drooping','face is drooping','slurred speech','numb on one side','one side of my body','sudden numbness',
 'worst headache','coughing up blood','coughing blood','vomiting blood','passed out','passing out','fainted',
 'unconscious','seizure','overdose','overdosed','cant feel my legs','heart attack'];
/* THE FEW SPELLINGS SPEECH AND TYPING RUN TOGETHER, folded before anything
   else reads them */
var BODYLOC_FOLD={shoulderblade:'shoulder blade', shoulderblades:'shoulder blades',
 lowerback:'lower back', upperback:'upper back', midback:'mid back', middleback:'middle back',
 backache:'back pain', headaches:'headache', bellyache:'belly pain', stomachache:'stomach pain',
 tailbones:'tailbone', ribcage:'rib cage', righthand:'right hand', lefthand:'left hand',
 thirdeye:'third eye'};

/* every word the reader knows, for the one spelling correction it makes */
var _bodyLocVocab=null;
function bodyLocVocab(){
 if(_bodyLocVocab)return _bodyLocVocab;
 var v={};
 var add=function(p){String(p).split(' ').forEach(function(w){if(w.length>=4)v[w]=1;});};
 Object.keys(BODYLOC_NAMED).forEach(add); Object.keys(BODYLOC_BAND).forEach(add);
 BODYLOC_LIMB.forEach(add); BODYLOC_ASKHEAD.forEach(add);
 Object.keys(BODYLOC_SIDE).forEach(add); Object.keys(BODYLOC_HEIGHT).forEach(add); Object.keys(BODYLOC_FACE).forEach(add);
 return (_bodyLocVocab=Object.keys(v));}
/* ONE EDIT, AND ONLY THE THREE THAT TYPING AND SPEECH MAKE. Two letters
   swapped ("rigth"), a letter doubled ("uppper"), or a letter dropped from a
   word of five or more ("sholder"). Never a substitution, which is how tight
   and night become right, a side the person never said; never a letter
   added that is not a double, which is how black becomes back; and never a
   drop in a short word, which is how spin becomes spine and heat heart.
   w is what was typed, v the word it may mean. */
function bodyLocNear(w,v){
 if(w===v)return true;
 var lw=w.length, lv=v.length, i=0;
 if(lw===lv){
  while(i<lw&&w[i]===v[i])i++;
  return i<lw-1&&w[i]===v[i+1]&&w[i+1]===v[i]&&w.slice(i+2)===v.slice(i+2);}
 if(lw===lv+1){
  while(i<lv&&w[i]===v[i])i++;
  return i>0&&w[i]===w[i-1]&&w.slice(i+1)===v.slice(i);}
 if(lw+1===lv&&lw>=5){
  while(i<lw&&w[i]===v[i])i++;
  return w.slice(i)===v.slice(i+1);}
 return false;}
function bodyLocFix(w){
 if(w.length<4)return w;
 var V=bodyLocVocab(); if(V.indexOf(w)>=0)return w;
 for(var i=0;i<V.length;i++)if(bodyLocNear(w,V[i]))return V[i];
 return w;}

/* THE WORDS, normalised once: lower case, accents off, curly apostrophes
   straight and then dropped ("can't" is cant), anything that is not a letter
   a break. A stop mark or a "but" ends a clause, which is where a no and a
   modifier stop reaching. "and" only ends a mention. Returns [{w, c, m}],
   c the clause and m the mention segment. */
function bodyLocWords(text){
 var t=String(text==null?'':text);
 try{t=t.normalize('NFKD').replace(/[\u0300-\u036f]/g,'');}catch(e){}
 t=t.toLowerCase().replace(/[\u2018\u2019\u02bc`]/g,"'").replace(/'/g,'');
 var out=[], c=0, m=0;
 t.split(/([.!?;:,\n]+)/).forEach(function(chunk,ci){
  if(ci%2){c++; m++; return;}
  chunk.replace(/[^a-z]+/g,' ').split(' ').forEach(function(w){
   if(!w)return;
   var f=BODYLOC_FOLD[w]; if(f){f.split(' ').forEach(function(x){out.push({w:x,c:c,m:m});}); return;}
   w=bodyLocFix(w);
   if(BODYLOC_STOP.test(w)){c++; m++; return;}
   if(BODYLOC_JOIN.test(w)){m++; return;}
   out.push({w:w,c:c,m:m});});});
 return out;}
function bodyLocIsPain(w){return BODYLOC_PAIN.indexOf(w)>=0;}
/* is the run of words at i this phrase */
function bodyLocAt(ws,i,ph){
 var p=ph.split(' ');
 if(i+p.length>ws.length)return false;
 for(var k=0;k<p.length;k++)if(ws[i+k].w!==p[k]||ws[i+k].m!==ws[i].m)return false;
 return true;}
/* a no before the phrase, inside its clause and within four words, or a
   "doesn't hurt" or "is fine" after it within three */
function bodyLocNegated(ws,i,j){
 for(var k=i-1;k>=0&&k>=i-4&&ws[k].c===ws[i].c;k--)if(BODYLOC_NOT.indexOf(ws[k].w)>=0)return true;
 for(var q=j+1;q<ws.length&&q<=j+3&&ws[q].c===ws[j].c;q++){
  if(BODYLOC_FINE.indexOf(ws[q].w)>=0)return true;
  if(BODYLOC_NOT.indexOf(ws[q].w)>=0&&ws.slice(q+1,q+3).some(function(x){return bodyLocIsPain(x.w);}))return true;}
 return false;}
/* the urgent phrases present, not stopped by a no */
function bodyLocUrgent(ws){
 var hit=[];
 for(var i=0;i<ws.length;i++)BODYLOC_URGENT.forEach(function(ph){
  if(!bodyLocAt(ws,i,ph))return;
  var neg=false;
  for(var k=i-1;k>=0&&k>=i-3&&ws[k].c===ws[i].c;k--)if(BODYLOC_NOT.indexOf(ws[k].w)>=0)neg=true;
  if(!neg&&hit.indexOf(ph)<0)hit.push(ph);});
 return hit;}

/* THE PARTS, longest phrase first, each with its kind */
var _bodyLocParts=null;
function bodyLocParts(){
 if(_bodyLocParts)return _bodyLocParts;
 var L=[];
 Object.keys(BODYLOC_NAMED).forEach(function(p){L.push({p:p,kind:'named'});});
 Object.keys(BODYLOC_BAND).forEach(function(p){L.push({p:p,kind:'band'});});
 BODYLOC_LIMB.forEach(function(p){L.push({p:p,kind:'limb'});});
 BODYLOC_ASKHEAD.forEach(function(p){L.push({p:p,kind:'head'});});
 L.sort(function(a,b){return b.p.split(' ').length-a.p.split(' ').length||b.p.length-a.p.length;});
 return (_bodyLocParts=L);}

/* THE MENTIONS. Every part word in a body sense, each with the side, height
   and face said in front of it in its own mention segment, and a trailing
   "on the right", "on the left side" after it. handAsSide reads "right hand"
   in front of another place as "right-hand side", which is how speech
   recognition writes "upper right-hand back". */
function bodyLocMentions(ws,handAsSide){
 var out=[], used={}, P=bodyLocParts();
 for(var i=0;i<ws.length;i++){
  if(used[i])continue;
  var hit=null;
  for(var pi=0;pi<P.length&&!hit;pi++)if(bodyLocAt(ws,i,P[pi].p))hit=P[pi];
  if(!hit)continue;
  var n=hit.p.split(' ').length, j=i+n-1, w=hit.p, prev=i>0&&ws[i-1].m===ws[i].m?ws[i-1].w:'',
      next=j+1<ws.length&&ws[j+1].m===ws[j].m?ws[j+1].w:'';
  /* "back of my neck", "front of the throat": a face for the part after it */
  if((w==='back'||w==='front')&&next==='of')continue;
  /* the hand read as a side: "right hand side", or "right hand" before
     another place in the same segment */
  if(handAsSide&&(w==='hand'||w==='hands')&&BODYLOC_SIDE[prev]&&BODYLOC_SIDE[prev]!=='both'){
   var after=ws.slice(j+1,j+4).filter(function(x){return x.m===ws[j].m;});
   if(next==='side'||after.some(function(x){return P.some(function(q){return q.kind!=='limb'&&q.p.split(' ')[0]===x.w;});}))continue;}
  /* a modifier window in front, back to the last part in this segment */
  var mods={side:null, height:null, face:null}, k=i-1, steps=0;
  while(k>=0&&ws[k].m===ws[i].m&&!used[k]&&steps<6){
   var x=ws[k].w, nx=k+1<ws.length?ws[k+1].w:'';
   if(BODYLOC_SIDE[x]&&BODYLOC_NOTSIDE.indexOf(nx)<0){if(!mods.side)mods.side=BODYLOC_SIDE[x];}
   else if(BODYLOC_HEIGHT[x]){if(!mods.height)mods.height=BODYLOC_HEIGHT[x];}
   else if(BODYLOC_FACE[x]&&(nx==='of'||ws[k+1]&&BODYLOC_FILL.indexOf(nx)>=0)){if(!mods.face)mods.face=BODYLOC_FACE[x];}
   else if(BODYLOC_FILL.indexOf(x)<0&&!bodyLocIsPain(x))break;
   k--; steps++;}
  var ctxOwn=ws.slice(Math.max(0,i-3),i).some(function(x){return x.m===ws[i].m&&BODYLOC_OWN.indexOf(x.w)>=0;});
  /* after it: "on the right", "on my left side", "at the top" */
  var q=j+1, tail=0;
  while(q<ws.length&&ws[q].m===ws[j].m&&tail<4){
   var y=ws[q].w;
   if(P.some(function(pp){return bodyLocAt(ws,q,pp.p);}))break;
   if(BODYLOC_SIDE[y]&&BODYLOC_NOTSIDE.indexOf(q+1<ws.length?ws[q+1].w:'')<0){if(!mods.side)mods.side=BODYLOC_SIDE[y];}
   else if(BODYLOC_HEIGHT[y]&&ws[q-1]&&(ws[q-1].w==='the'||ws[q-1].w==='at')){if(!mods.height)mods.height=BODYLOC_HEIGHT[y];}
   else if(BODYLOC_FILL.indexOf(y)<0)break;
   q++; tail++;}
  var painNear=ws.slice(Math.max(0,i-5),Math.min(ws.length,j+5)).some(function(x){return x.c===ws[i].c&&bodyLocIsPain(x.w);});
  /* a word that is also something else needs a body sense beside it */
  if(BODYLOC_AMBIG.indexOf(w)>=0){
   var ok=ctxOwn||mods.side||mods.height||mods.face||painNear;
   if(w==='back'&&/^(?:to|then|home|and|up|off|out|again|into|onto|down|from|when)$/.test(next))ok=false;
   if(w==='back'&&/^(?:come|came|go|went|going|get|got|getting|be|been|was|bring|brought|look|looking|looked|call|called|give|gave|take|took|way|turn|turned|step|stepped|hold|held|fight|fought|talk|talked|write|wrote|set)$/.test(prev)&&!painNear)ok=false;
   if((w==='head'||w==='hand'||w==='hands'||w==='face'||w==='heart'||w==='crown'||w==='temple'||w==='bottom')&&next==='of')ok=false;
   if(w==='heart'&&!painNear&&!ctxOwn)ok=false;
   if(w==='bottom'&&!(ctxOwn&&painNear))ok=false;
   if(!ok)continue;}
  /* "the back of my X": the face word stands before a filler and the part */
  for(var b=i-1;b>=0&&b>=i-4&&ws[b].m===ws[i].m;b--){
   if((ws[b].w==='back'||ws[b].w==='front')&&ws[b+1]&&ws[b+1].w==='of'){if(!mods.face)mods.face=ws[b].w;break;}}
  for(var u=i;u<=j;u++)used[u]=1;
  out.push({part:w, kind:hit.kind, side:mods.side, height:mods.height, face:mods.face,
   at:i, end:j, neg:bodyLocNegated(ws,i,j),
   said:ws.slice(Math.max(k+1,0),Math.max(q,j+1)).map(function(x){return x.w;}).join(' ')});}
 return out;}

/* ---------- the places a mention can mean ---------- */
function bodyLocBandY(lv){return [anatSpineY(lv[0]),anatSpineY(lv[1])];}
function bodyLocFaceOk(view,face,part){
 if(view==='head')return face===null||part==='head';
 if(face===null)return true;
 return view==='both'||view===face;}
function bodyLocSideOk(pt,side){
 if(!side||side==='both')return true;
 return pt.side==='m'||pt.side===side;}
/* ranks every place for one mention with its three dimensions decided.
   Returns the ranked places, nearest first, each with how far outside the
   band it stands in figure units. */
function bodyLocRank(m,side,height,face){
 var pts=bodyLocPlaces(), out=[];
 if(m.kind==='named'){
  var id=BODYLOC_NAMED[m.part], ri=-1;
  if(id&&typeof id==='object')id=id[face||'front'];
  ANAT.forEach(function(r,i){if(r.ids.indexOf(id)>=0)ri=i;});
  pts.forEach(function(p){if(p.row!==ri||!bodyLocSideOk(p,side))return;
   out.push({p:p, out:0, d:(side&&side!=='both'&&p.side==='m')?0.5:0});});
  return out.sort(function(a,b){return a.d-b.d||a.p.x-b.p.x;});}
 var B=BODYLOC_BAND[m.part]; if(!B)return out;
 var lv=(height&&B[height])||B.lv, y=bodyLocBandY(lv), mid=(y[0]+y[1])/2, f=face||B.face||null;
 pts.forEach(function(p){
  if(p.view==='head')return;
  if(!bodyLocFaceOk(p.view,f,m.part)||!bodyLocSideOk(p,side))return;
  var o=p.y<y[0]?y[0]-p.y:p.y>y[1]?p.y-y[1]:0;
  if(o>BODYLOC_NEAR)return;
  /* outside the band counts most, then the distance from the band's middle,
     then, where a side was said, a midline point a little behind one that
     is on that side */
  var d=o*10+Math.abs(p.y-mid)+((side&&side!=='both'&&p.side==='m')?1:0);
  out.push({p:p, out:o, d:d});});
 return out.sort(function(a,b){return a.d-b.d||a.p.row-b.p.row||a.p.x-b.p.x;});}
/* the answer for a mention under one way of filling what was not said */
function bodyLocTop(m,side,height,face){var r=bodyLocRank(m,side,height,face); return r.length?r[0]:null;}
/* WHICH UNSAID DIMENSION WOULD CHANGE THE ANSWER. Each is tried every way it
   could go, with the others as said. A dimension matters only when the
   addresses that open differ between its ways. */
function bodyLocSplit(m){
 var B=BODYLOC_BAND[m.part]||{}, key=function(t){return t?t.p.ids.join(','):'';}, out=[];
 var tryDim=function(dim,vals){
  var seen={}, n=0;
  vals.forEach(function(v){var t=bodyLocTop(m,dim==='side'?v:m.side,dim==='height'?v:m.height,dim==='face'?v:m.face);
   var k=key(t); if(k&&!seen[k]){seen[k]=1;n++;}});
  if(n>1)out.push(dim);};
 var N=BODYLOC_NAMED[m.part];
 if(m.kind==='named'&&N&&typeof N==='object'&&!m.face)tryDim('face',['front','back']);
 if(m.kind==='band'){
  if(!m.height&&(B.upper||B.mid||B.lower))tryDim('height',['upper','mid','lower'].filter(function(h){return B[h];}));
  if(!m.face&&B.face===null)tryDim('face',['front','back']);}
 if(!m.side)tryDim('side',['r','l']);
 return out;}

/* THE ONE QUESTION, per dimension, in the voice's own terms: a short plain
   question, the person's own word for the part, nothing about what it will
   do. Each line is held to srcVetLine by tests/engine.js, and the page asks
   srcLineOk before it draws one, the door every marked line goes through.
   The first that passes is said. */
var BODYLOC_ASK={
 /* the four named places a head has here, in plain words: the brow, the
    temples, the crown and the inion. Naming them as forehead and temples
    was held by the door's point 7, a place the person had not said */
 head:['Where in your head: the front, the side, the top or the back?','Where in your head?'],
 height:['Is it your upper {p}, the middle or your lower {p}?','Higher up or lower down?'],
 face:['The front of your {p}, or the back of it?','At the front or at the back?'],
 side:['Which side, your left or your right?','Left or right?']};
function bodyLocAskLines(dim,part){
 return (BODYLOC_ASK[dim]||[]).map(function(l){return l.replace(/\{p\}/g,part);});}

/* ---------- reading a phrase ---------- */
/* the answer for one mention: found, vague, limb or none. found carries the
   address, its place, the ANAT row that decided it and the others standing
   on that place */
function bodyLocMention(m){
 if(m.kind==='limb')return {kind:'limb', m:m, why:'no address stands in the '+m.part};
 if(m.kind==='head')return {kind:'vague', m:m, ask:'head', lines:bodyLocAskLines('head',m.part)};
 var split=bodyLocSplit(m);
 if(split.length){var dim=split[0];
  return {kind:'vague', m:m, ask:dim, missing:split, lines:bodyLocAskLines(dim,m.part)};}
 var top=bodyLocTop(m,m.side,m.height,m.face);
 if(!top)return {kind:'none', m:m, why:'no address stands within one cell of the '+(m.height?m.height+' ':'')+m.part};
 var id=top.p.ids[0], conf=top.out>0?Math.max(0.5,1-top.out/BODYLOC_NEAR/2):1;
 return {kind:'found', m:m, id:id, ids:top.p.ids.slice(), name:BY[id].k, nerve:BY[id].n||null, seat:BY[id].b,
  /* the person's side when they said one, the midline for a place on it,
     and null for a pair whose side was not said and did not matter */
  view:top.p.view, side:top.p.side==='m'?'m':(m.side==='r'||m.side==='l')?m.side:null,
  x:top.p.x, y:top.p.y, row:top.p.s, src:top.p.src, near:top.out>0, conf:conf};}
function bodyLocRead(ws,handAsSide){
 return bodyLocMentions(ws,handAsSide).map(function(m){return m.neg?{kind:'negated', m:m}:bodyLocMention(m);});}
var BODYLOC_RANK={found:0, vague:1, limb:2, none:3, negated:4};
/* BOTH READINGS OF "RIGHT HAND", and the one with a real address is kept:
   "upper right hand back" is the back on the right-hand side, because no
   address stands in a hand; "my right hand" is still the hand. */
function bodyLocBest(ws){
 var a=bodyLocRead(ws,true), b=bodyLocRead(ws,false);
 var score=function(L){var live=L.filter(function(x){return x.kind!=='negated';});
  return live.length?BODYLOC_RANK[live[0].kind]:9;};
 return score(b)<score(a)?b:a;}
/* THE READER. text is what the person typed or what speech recognition
   heard. Never throws; anything it cannot read is kind 'none'. Returns
     kind    found, vague, negated, limb, none, safe or urgent
     id      the address that opens (found)
     ids     every address standing on that place
     row     the ANAT row's own sentence, which is what decided it
     side    r, l or m (midline), the person's own
     view    the Body page's surface: front, back, both or head
     ask     the dimension a vague answer asks about, and lines, the
             question in order of preference
     others  every other mention in the phrase, read the same way
     said    the person's own words for the place, normalised
     conf    1 for a place inside the band its word names, less for the
             nearest one just outside it */
function bodyLocResolve(text){
 try{
  var t=String(text==null?'':text);
  if(!t.trim())return {kind:'none', why:'empty', others:[]};
  if(typeof srcSafe==='function'&&srcSafe(t))return {kind:'safe', why:'the safety line', others:[]};
  var ws=bodyLocWords(t), urgent=bodyLocUrgent(ws);
  if(urgent.length)return {kind:'urgent', why:urgent.join(', '), others:[]};
  var L=bodyLocBest(ws);
  if(!L.length)return {kind:'none', why:'no place word in a body sense', others:[]};
  var live=L.filter(function(x){return x.kind!=='negated';});
  if(!live.length)return Object.assign({}, L[0], {kind:'negated', said:L[0].m.said, others:[]});
  var lead=live[0];
  /* the first place said that has an address leads, so "my knee and my lower
     back" opens the back and still names the knee */
  for(var i=0;i<live.length;i++)if(live[i].kind==='found'||live[i].kind==='vague'){lead=live[i];break;}
  var others=live.filter(function(x){return x!==lead;}).map(function(x){
   return {kind:x.kind, said:x.m.said, id:x.id, name:x.name};});
  return Object.assign({}, lead, {said:lead.m.said, others:others, part:lead.m.part});
 }catch(e){return {kind:'none', why:'unreadable', others:[]};}}
/* THE ANSWER TO THE QUESTION. prior is the vague result the question was
   asked about; text is what came back. A whole new place ("no, my neck")
   reads fresh; a bare "right" or "the lower one" fills what was asked and
   reads again with everything said before kept. An answer that says nothing
   about where is its own reading, none, so the question is never asked a
   second time over something else the person said. */
function bodyLocAnswer(prior,text){
 var fresh=bodyLocResolve(text);
 if(fresh.kind==='safe'||fresh.kind==='urgent'||fresh.kind==='found'||fresh.kind==='limb'||fresh.kind==='negated')return fresh;
 /* "at the back" answers front or back, and is not the back as a place */
 var faceOnly=!!prior&&(prior.ask==='face'||prior.ask==='head')&&fresh.part==='back'&&!(fresh.others||[]).length;
 if(fresh.kind==='vague'&&fresh.part&&!faceOnly&&(!prior||!prior.m||fresh.part!==prior.m.part))return fresh;
 if(!prior||!prior.m)return fresh;
 var m=Object.assign({},prior.m), ws=bodyLocWords(text), got=false;
 ws.forEach(function(x){
  if(BODYLOC_SIDE[x.w]&&!m.side){m.side=BODYLOC_SIDE[x.w]; got=true;}
  else if(BODYLOC_HEIGHT[x.w]&&!m.height){m.height=BODYLOC_HEIGHT[x.w]; got=true;}
  else if(BODYLOC_FACE[x.w]&&!m.face){m.face=BODYLOC_FACE[x.w]; got=true;}});
 /* where in the head: the named landmark the answer gives */
 if(m.kind==='head'){
  var named=null, P=bodyLocParts();
  for(var i=0;i<ws.length&&!named;i++)for(var k=0;k<P.length;k++)
   if(P[k].kind==='named'&&BY[BODYLOC_NAMED[P[k].p]]&&bodyLocView(BODYLOC_NAMED[P[k].p])==='head'&&bodyLocAt(ws,i,P[k].p)){named=P[k].p;break;}
  if(!named&&m.face==='back')named='back of the head';
  if(!named&&m.face==='front')named='forehead';
  if(!named&&m.height==='upper')named='top of the head';
  if(!named&&ws.some(function(x){return x.w==='side'||x.w==='sides';}))named='temples';
  if(!named)return fresh;
  m.part=named; m.kind='named'; got=true;}
 if(!got)return fresh;
 m.said=[prior.m.said].concat(ws.map(function(x){return x.w;})).join(' ');
 var r=bodyLocMention(m);
 return Object.assign({}, r, {said:m.said, others:prior.others||[], part:m.part});}
/* THE ONE LINE A FOUND PLACE IS REPORTED WITH, built from the table and the
   address's own names, for status() on the page. Never composed by Source AI,
   so it carries no mark. */
function bodyLocSay(r){
 if(!r)return '';
 var nm=function(id){var n=BY[id]; return n?(/_Unnamed$/.test(n.k)?'an address with no name yet':n.k):String(id);};
 if(r.kind==='found'){
  var also=(r.others||[]).filter(function(o){return o.said;}).map(function(o){return o.said;});
  return (r.near?'Nearest address: ':'Opened ')+nm(r.id)+(r.nerve?', '+r.nerve:'')+'.'
   +(also.length?' Also heard: '+also.join(', ')+'.':'');}
 if(r.kind==='limb')return 'No address stands in the '+r.m.part+'. Nothing opened.';
 if(r.kind==='none')return 'No place in the body heard there. Nothing opened.';
 if(r.kind==='negated')return 'Heard no pain there. Nothing opened.';
 /* the two lines the product already carries for these, read off their
    tables and never written here: the line beside an entry the safety check
    stops, and the emergency row */
 if(r.kind==='safe')return (typeof CRISIS_SAY!=='undefined'&&CRISIS_SAY.entryNow)||'';
 if(r.kind==='urgent'){var e=(typeof CRISIS_LINES!=='undefined'?CRISIS_LINES:[]).filter(function(x){return x.k==='911';})[0];
  return e?e.say:'';}
 return '';}
/* WHERE THE PERSON PUT A FEELING, AS AN ADDRESS, for storyPlace (engine/
   sniff.js). A placed row's w is the person's own words. Only a w the place
   table seats nowhere is read here, which is every row this reader wrote
   (srcPlaceMoves, engine/sourceai.js) and no row written before it, so no
   reading of an older entry moves. The address must stand at the row's at,
   or it is not what moved there. null otherwise. */
function bodyLocPlaced(r){
 if(!r||typeof r.w!=='string'||!K2BAND[r.at])return null;
 var ps=srcPlaceSaid(r.w);
 if(Object.keys(ps.seats).length)return null;
 var b=bodyLocResolve(r.w);
 if(b.kind!=='found'||!BY[b.id]||BY[b.id].b!==K2BAND[r.at])return null;
 return b.id;}
