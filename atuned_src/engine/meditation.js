/* ============================================================
   MEDITATIVE JOURNEYS, the data and the planning half, 26 December.
   His words: "these audio journeys ... have journey arcs. And each journey
   arc kind of takes the user on a progressive arc", "select these for 5, 10,
   15, 20 minute journeys", and three ways in: ready made, tell SeaQ, make
   your own. A journey is a recipe and never an audio file: a type, an arc,
   a length, and the places it walks. Its notes are read off the person's own
   weights at every play, which is how a saved one re-tunes ("It should
   retune based off of the weight of that chakra"). Nothing here sounds,
   draws or stores; ui/medsound.js and ui/meditation.js do. No sound here
   treats or brings anything, and no line may say it does.
   ============================================================ */
var MED_LENS=[5,10,15,20];
/* the seven notes, in BANDS order, the same tones FLOWSEAT carries */
var MED_HZ=[396,417,528,639,741,852,963];
/* A READY JOURNEY IS ONE ENTRY. art is the achievement picture's id: one
   picture means one quality, so Achievements keeps its earned ring and level
   and this page shows the picture bare. seats are the places a journey that
   walks places may walk, ordered at play time by the person's own weights.
   Which badge and which places each life journey wears is the team's pick. */
var MED_JOURNEYS=[
 {id:'sleep',     fam:'day', nm:'Sleep',     q:'Non Resistance', art:'ch:st:HO', arc:'rest'},
 {id:'anxious',   fam:'day', nm:'Anxious',   q:'Temperance',     art:'ch:st:DE', arc:'rest'},
 {id:'grief',     fam:'day', nm:'Grief',     q:'Forgiveness',    art:'ch:st:IL', arc:'rest'},
 {id:'calm',      fam:'day', nm:'Calm',      q:'Nature',         art:'ch:st:NA', arc:'rest'},
 {id:'work',      fam:'day', nm:'Work',      q:'Clarity',        art:'ch:st:SA', arc:'rise'},
 {id:'interview', fam:'day', nm:'Interview', q:'Grounded Fire',  art:'ch:st:CH', arc:'rise'},
 {id:'money',     fam:'life',nm:'Money',     q:'Free Flow',      art:'ch:st:FL', arc:'rise', seats:[0,2,3,1]},
 {id:'love',      fam:'life',nm:'Love',      q:'Compassion',     art:'ch:st:TR', arc:'rest', seats:[3,1,4,0]},
 {id:'confidence',fam:'life',nm:'Confidence',q:'Responsibility', art:'ch:st:PO', arc:'rise', seats:[2,0,4,5]},
 {id:'purpose',   fam:'life',nm:'Purpose',   q:'Duty',           art:'ch:st:AL', arc:'rise', seats:[5,6,2,3]},
 {id:'habits',    fam:'life',nm:'Habits',    q:'Transmutation',  art:'ch:st:RE', arc:'rise', seats:[1,0,2,3]},
 {id:'speaking',  fam:'life',nm:'Speaking up',q:'Truth',         art:'ch:st:TU', arc:'rise', seats:[4,2,3,0]}
];
function medDef(id){for(var i=0;i<MED_JOURNEYS.length;i++)if(MED_JOURNEYS[i].id===id)return MED_JOURNEYS[i];return null;}
/* GUIDED MEDITATIONS, the frame only, his words: "We'll add some content for
   that later on." One entry here and one sound file in sound/ adds one:
   {id:'...', nm:'...', who:'...', art:'ch:st:..', arc:'rest'|'rise',
    file:'name without .mp3'}  or  lines:['said by SeaQ', ...].
   Its choice is not drawn while this list is empty, so nothing opens to an
   empty page. */
var MED_GUIDED=[];
/* what a person may lay under the music, from the recordings carried */
var MED_LAYERS=[
 {k:'',      nm:'Music only', clips:[]},
 {k:'rain',  nm:'Rain',       clips:['rain_634745']},
 {k:'water', nm:'Water',      clips:['water_726379']},
 {k:'wind',  nm:'Wind',       clips:['wind_817192']},
 {k:'insect',nm:'Night',   clips:['insect_196000']},
 {k:'bird',  nm:'Birds',      clips:['bird_2'], under:'wind_817192'},
 {k:'owl',   nm:'Owl',        clips:['owl_398734','owl_465697'], under:'insect_196000'}
];
/* HOW LOUD EACH IS ON ITS OWN, and what lies under it. Rendered 27 December:
   alone, night sat 13 dB under rain, birds were near nothing with four silent
   seconds in them, and an owl left ten silent seconds between calls. So a
   sound asked for by itself is brought up and the two that come and go get a
   low bed. Under music nothing changes */
var MED_PLAIN_G={rain:2, water:2, wind:2, insect:6, bird:4, owl:2};
function medLayerClips(lay,plain){return !lay?[]:lay.clips.concat(plain&&lay.under?[lay.under]:[]);}
/* what a beat is for, in the person's words, his five with 40 the last. One at
   a time, never mixed; the care note goes with every one of them. */
var MED_BEATS=[
 {k:'sleep', nm:'Sleep', hz:2},
 {k:'drift', nm:'Drift', hz:6},
 {k:'calm',  nm:'Calm',  hz:10},
 {k:'focus', nm:'Focus', hz:16},
 {k:'spark', nm:'Spark', hz:40}
];
/* THE CHAPTERS. beat and tempo run from the first number to the second
   across the chapter, db is below the journey's loudest, w is its share of
   the minutes, y is its height on the drawn arc. */
var MED_CH={
 arrive:{nm:'Arrive',w:2, beat:[10,10],tempo:[76,70],db:-6, music:'pad', y:.95,say:'Get comfortable.'},
 ease:  {nm:'Ease',  w:3, beat:[10,6], tempo:[70,60],db:-8, music:'lofi',y:.64,say:'Let the out breath be long.'},
 drift: {nm:'Drift', w:3, beat:[6,5],  tempo:[60,58],db:-9, music:'pad', y:.44},
 stay:  {nm:'Stay',  w:4, beat:[6,6],  tempo:[60,56],db:-10,music:'thin',y:.25},
 deepen:{nm:'Deepen',w:3, beat:[5,4],  tempo:[56,56],db:-11,music:'thin',y:.12},
 close: {nm:'Close', w:1, beat:[6,6],  tempo:[56,56],db:-12,music:'pad', y:.08,say:'Stay as long as you like.'},
 ground:{nm:'Ground',w:2, beat:[8,10], tempo:[68,70],db:-8, music:'pad', y:.08,say:'Feel your feet.'},
 build: {nm:'Build', w:3, beat:[10,14],tempo:[72,88],db:-6, music:'lofi',y:.44,say:'Sit a little taller.'},
 climb: {nm:'Climb', w:2, beat:[14,16],tempo:[88,90],db:-5, music:'lofi',y:.72},
 peak:  {nm:'Peak',  w:2, beat:[16,16],tempo:[92,92],db:-3, music:'lofi',y:1},
 hold:  {nm:'Hold',  w:2, beat:[16,14],tempo:[92,86],db:-4, music:'lofi',y:.9},
 settle:{nm:'Settle',w:3, beat:[12,10],tempo:[80,68],db:-8, music:'pad', y:.3, say:'Carry this in with you.'},
 together:{nm:'Together',w:3,beat:[12,12],tempo:[88,88],db:-3,music:'lofi',y:1,say:'All of it together.'}
};
/* FEWER CHAPTERS WHEN SHORT, never the same ones rushed */
var MED_PATH={
 rest:{5:['arrive','stay','close'],10:['arrive','ease','stay','close'],15:['arrive','ease','drift','stay','close'],20:['arrive','ease','drift','stay','deepen','close']},
 rise:{5:['ground','peak','settle'],10:['ground','build','peak','settle'],15:['ground','build','climb','peak','settle'],20:['ground','build','climb','peak','hold','settle']}
};
/* one place each, and how many a length can hold without rushing them. Three
   at twenty minutes, the owner's approved screen with its fault fixed. */
var MED_PLACES_AT={5:1,10:2,15:3,20:3};
var MED_SEAT_BEAT=[7,8,10,8,12,6,6], MED_SEAT_TEMPO=[68,70,76,72,82,66,64], MED_SEAT_DB=[-8,-8,-6,-7,-5,-9,-9];
function medLen(n){return MED_LENS.indexOf(n)>=0?n:10;}
/* the seven seats, heaviest first. A record nobody has read has no weights,
   so it gets Root, Solar, Heart and says nothing about the person. */
function medOrder(r){
 var base=[0,2,3,4,1,5,6];
 if(!r||r.unread||!r.seats||r.seats.length<7)return base;
 var w=function(i){var v=r.seats[i]&&r.seats[i].weight;return typeof v==='number'&&isFinite(v)?v:0;};
 return base.slice().sort(function(a,b){return w(b)-w(a)||base.indexOf(a)-base.indexOf(b);});}
function medMine(order,list){
 var out=[];order.forEach(function(i){if(!list||list.indexOf(i)>=0)out.push(i);});return out;}
function medUniq(a){return a.filter(function(v,i){return a.indexOf(v)===i;});}
/* minutes by share, to the half minute, the longest taking the remainder */
function medShare(keys,len,weights){
 var sum=0,i,big=0; for(i=0;i<keys.length;i++){sum+=weights[i]; if(weights[i]>weights[big])big=i;}
 var out=weights.map(function(w){return Math.max(.5,Math.round(w/sum*len*2)/2);});
 var used=out.reduce(function(a,b){return a+b;},0);
 out[big]=Math.round((out[big]+len-used)*2)/2;
 return out;}
/* THE PLAN. spec: {id} a ready one, or {arc, places:[seat], beat, layer,
   music, art, nm}. places and ready life journeys walk one place a chapter.
   Returns {len, sec, arc, ch:[{k,nm,t0,t1,notes,beat,tempo,db,music,y,seat,say}]} */
function medPlan(spec,len,order){
 spec=spec||{}; len=medLen(len); order=order||medOrder(null);
 if(spec.adv)return medAdvPlan(spec.adv,len,spec.conf);
 var def=spec.id?medDef(spec.id):null, arc=(spec.arc||(def&&def.arc))==='rise'?'rise':'rest';
 var places=null;
 if(spec.places&&spec.places.length)places=spec.places.slice(0,MED_PLACES_AT[len]);
 else if(def&&def.seats)places=medMine(order,def.seats).slice(0,MED_PLACES_AT[len]);
 var keys, chs=[], mine=order;
 if(places){
  keys=['arrive'].concat(places.map(function(){return 'place';}),len>5&&places.length>1?['together']:[],['settle']);
  chs=keys.map(function(k,i){
   if(k==='place'){var s=places[i-1], b=MED_SEAT_BEAT[s], t=MED_SEAT_TEMPO[s];
    return {k:'place',seat:s,nm:'',w:5,beat:[b,b],tempo:[t,t],db:MED_SEAT_DB[s],music:'lofi',y:.3+.45*(i-1)/Math.max(1,places.length-1),notes:[s]};}
   var c=medCopy(k);
   if(k==='arrive'){c.w=2;c.y=.1;c.db=-8;c.tempo=[66,66];c.notes=places.slice();c.say='Get comfortable.';}
   if(k==='together'){c.w=3;c.notes=places.slice();}
   if(k==='settle'){c.w=1.6;c.y=.18;c.db=-10;c.notes=[places[0]];}
   return c;});
 }else{
  keys=MED_PATH[arc][len];
  var m1=mine[0],m2=mine[1],m3=mine[2];
  var at={arrive:[m1],ease:[m1,m2],drift:[m1,m2],stay:[m1,m2,m3],deepen:[m1],close:[m1],
   ground:[0],build:[0,m1],climb:[m1,m2],peak:[m1,m2,2],hold:[m1,m2],settle:[2]};
  chs=keys.map(function(k){var c=medCopy(k);c.notes=medUniq(at[k]);return c;});
 }
 /* a person's own choice of beat: held through the middle, arrived at from
    ten and left toward ten, so the ends stay easy */
 if(spec.beat){var hz=spec.beat;
  chs.forEach(function(c,i){c.beat=i===0?[10,hz]:(i===chs.length-1?[hz,Math.min(10,Math.max(hz,6))]:[hz,hz]);});}
 if(spec.music==='pad')chs.forEach(function(c){if(c.music==='lofi')c.music='pad';});
 if(spec.music==='lofi')chs.forEach(function(c){c.music='lofi';});
 var mins=medShare(keys,len,chs.map(function(c){return c.w;})), t=0;
 chs.forEach(function(c,i){c.t0=t; t+=mins[i]*60; c.t1=t; delete c.w;});
 return {len:len,sec:len*60,arc:arc,places:places,ch:chs};}
function medCopy(k){var s=MED_CH[k],c={k:k},p;for(p in s)c[p]=s[p].slice?s[p].slice():s[p];return c;}
/* which chapter t seconds falls in */
function medAtChapter(plan,t){
 for(var i=0;i<plan.ch.length;i++)if(t<plan.ch[i].t1)return i;
 return plan.ch.length-1;}
/* A CURVE IS A LIST OF [seconds, value], straight between points. Chapters
   cross over ten seconds (less in a short one) and never step. val(c, end)
   gives a chapter's value at its start (end 0) and its finish (end 1). */
function medCurve(plan,val){
 var pts=[];
 plan.ch.forEach(function(c,i){
  var x=Math.min(10,(c.t1-c.t0)*.4)/2;
  pts.push([i?c.t0+x:0,val(c,0)]);
  pts.push([i<plan.ch.length-1?c.t1-x:c.t1,val(c,1)]);});
 return pts;}
function medCurveAt(pts,t){
 if(t<=pts[0][0])return pts[0][1];
 for(var i=1;i<pts.length;i++)if(t<=pts[i][0]){var a=pts[i-1],b=pts[i];
  return b[0]===a[0]?b[1]:a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);}
 return pts[pts.length-1][1];}
/* WHAT A PERSON SAID, read for the three questions, so none already answered
   is asked again. No model: plain words only. */
var MED_HEARD={
 id:[['sleep',/sleep|insomnia|awake|bed\b|tired/],['anxious',/anxi|panic|nervous|worr|stress|bus\b/],['grief',/grie|loss|lost (my|our|a)|died|miss (him|her|them)/],['interview',/interview|hard talk|meeting with|presentation|speech/],['habits',/habit|smok|drink|scroll|addict|procrastinat/],['speaking',/speak up|speaking up|say no|voice|boundar|stand up for/],['money',/money|rent|debt|pay\b|salary|afford|income|broke\b/],['love',/love|relationship|partner|marriage|dating|breakup/],['confidence',/confiden|doubt|not good enough|shy/],['purpose',/purpose|meaning|direction|what am i doing/],['work',/work|job|focus|concentrat|deadline|study/],['calm',/calm|relax|quiet|peace/]],
 at:[['heavy',/heavy|drained|exhaust|low\b|sad\b/],['restless',/restless|racing|on edge|wired|can.?t stop|anxious/],['stuck',/stuck|frozen|same|nothing (moves|changes)/],['ready',/ready|excited|want|looking forward/]]
};
function medHear(text){
 var s=String(text||'').toLowerCase(), out={};
 MED_HEARD.id.some(function(p){if(p[1].test(s)){out.id=p[0];return true;}return false;});
 MED_HEARD.at.some(function(p){if(p[1].test(s)){out.at=p[0];return true;}return false;});
 var m=/\b(5|10|15|20|five|ten|fifteen|twenty)\s*(min|minutes)\b/.exec(s);
 if(m)out.len=+m[1]||{five:5,ten:10,fifteen:15,twenty:20}[m[1]];
 return out;}
/* the journey made from three answers. The places are the person's own
   heaviest among those the subject may walk. */
function medMade(ans,order){
 var d=medDef(ans.id)||medDef('calm'), arc=ans.at==='ready'||ans.at==='stuck'?'rise':(ans.at?'rest':d.arc);
 var seats=d.seats||[0,1,2,3,4,5,6], len=medLen(ans.len);
 return {from:d.id, art:d.art, q:d.q, nm:d.id==='money'?'More money':d.nm, arc:arc, len:len,
  places:medMine(order,seats).slice(0,3), seats:seats.slice()};}

/* ============================================================
   COMPASS ADVENTURES, 27 December. One audio adventure hidden at a level of
   the Compass, its sound made only for that level. Level 4, Heavy Pockets, and
   level 5, Storm Harbor, are built; the other seven levels hold nothing and
   say nothing. Its chord is the level's three feelings (INFERNO_FET) at the
   level's body place, each address on its own register, so it is read off the
   data and never typed. floor is the seat whose tone runs under it, the one
   that carries the two ear beat (639 for level 4).
   ============================================================ */
var MED_ADV={4:{level:4,nm:'Heavy Pockets',q:'Free Flow',art:'ch:st:FL',seat:0,floor:3,
 clips:['steps_401345','steps_273354','keys_485110','clock_784052']},
 /* three rains, wind, a bell slowed into a buoy, level water, and gravel under
    the last steps. The drawing (GAME.md) also wants low waves and the library
    has none, so none are faked */
 5:{level:5,nm:'Storm Harbor',q:'Grounded Fire',art:'ch:st:CH',seat:2,floor:2,
 clips:['rain_634745','rain_166426','rain_766183','wind_817192','wind_336652','bell_758067','water_726379','steps_401345']}};
/* found once reached and found for good: the nine are climbed 9 down to 1, so
   a level is reached when the deepest level a person is in now, or has ever
   climbed past, is at or above it. cq is the best coherence on record, from
   now and from the history rows that already carry it. It was expression
   until 1 January: the place on the way down is read off coherence. */
function medFound(level,cq){
 if(typeof cq!=='number'||!isFinite(cq))return false;
 var at=circleAt(cq); return !at||level>=at.c;}
/* the addresses of the chord, the person's heaviest first, at most eight. A
   turn is shared by tones closer than 15 a second, which would buzz. */
function medChord(level){
 var a=MED_ADV[level], cfs=INFERNO_FET[level-1].parts.map(function(x){return x[0];});
 var out=NODES.filter(function(n){return BANDS.indexOf(n.b)===a.seat&&cfs.indexOf(String(n.cf).toLowerCase())>=0;})
  .map(function(n){var w=(S.charge[n.cf]||0)+(S.addr[n.i]||0); return {i:n.i,hz:releaseRegister(n,'harmonic').hz,w:isFinite(w)&&w>0?w:0};})
  .sort(function(x,y){return y.w-x.w||x.i-y.i;}).slice(0,8);
 var by=out.slice().sort(function(x,y){return x.hz-y.hz;}), g=-1;
 by.forEach(function(v,i){if(!i||v.hz-by[i-1].hz>=15)g++; v.group=g;});
 out.forEach(function(v){var mates=by.filter(function(x){return x.group===v.group;}); v.turns=mates.length; v.turn=mates.indexOf(v);});
 return out;}
/* THE PLAN, in the journey's own shape so the player, the arc and the stop all
   work on it unchanged, plus the chord and the placed recordings. You carry,
   you set things down, your steps lighten. conf is how strongly the level
   holds this person, and sets how long the heavy part lasts. */
function medAdvPlan(level,len,conf){
 var a=MED_ADV[level], sec=len*60, c=typeof conf==='number'&&isFinite(conf)?clamp(conf,0,1):0;
 var heavy=Math.round(sec*(.4+.2*c)), down=Math.round((sec-heavy)*.55);
 if(level===5)return medHarborPlan(level,len,sec,heavy,down);
 var mk=function(k,nm,t0,t1,beat,db,y){return {k:k,nm:nm,t0:t0,t1:t1,notes:[a.floor],beat:beat,tempo:[56,56],db:db,music:'thin',y:y};};
 var ch=[mk('heavy','Heavy',0,heavy,[10,8],-7,.92),mk('down','Set down',heavy,heavy+down,[8,7],-8,.5),mk('light','Lighter',heavy+down,sec,[9,10],-9,.14)];
 var r=medRng(400+level), ev=[], t, i=0;
 function put(at,clip,rate,dur,gain,x){ev.push({t:Math.round(at*100)/100,clip:clip,rate:rate,dur:dur,gain:gain,x:x,off:Math.round(r()*30*10)/10});}
 /* steps: low, slow and near at the start, at their own speed and further off
    by the end */
 for(t=2;t<sec-6;i++){var u=t/sec, v=Math.max(0,(t-heavy)/(sec-heavy));
  put(t,a.clips[i%2],Math.round((.64+.36*v)*100)/100,2.2,Math.round((.95-.6*v)*100)/100,(i%2?1:-1)*(.25+.45*v));
  t+=2.5+1.4*u;}
 /* keys and a clock: the things carried. Each sounds once more as it is set
    down, quieter every time, and by the last part they are gone */
 for(t=9;t<heavy;t+=23)put(t,a.clips[2],.76,3,.5,r()<.5?-.85:.85);
 for(t=heavy+5,i=0;t<heavy+down-4;t+=17,i++)put(t,a.clips[2],.6,2,Math.max(.08,.42-.09*i),(i%2?-.6:.6));
 for(t=17;t<heavy;t+=31)put(t,a.clips[3],.62,5,.3,.9);
 ev.sort(function(x,y){return x.t-y.t;});
 return {len:len,sec:sec,arc:'rest',places:null,ch:ch,adv:{level:level,chord:medChord(level),events:ev,clips:a.clips}};}

/* STORM HARBOR: rain, thinner rain, level water. The rain is long pieces laid
   over one another with slow edges, so it is weather and never a run of starts.
   The buoy keeps its own slow time, and the last half minute is steps on
   gravel, walking away from the water */
function medHarborPlan(level,len,sec,heavy,down){
 var a=MED_ADV[level], mk=function(k,nm,t0,t1,beat,db,y){return {k:k,nm:nm,t0:t0,t1:t1,notes:[a.floor],beat:beat,tempo:[56,56],db:db,music:'thin',y:y};};
 var ch=[mk('storm','Storm',0,heavy,[10,9],-7,.92),mk('thin','Thinner rain',heavy,heavy+down,[9,8],-8,.5),mk('level','Level water',heavy+down,sec,[8,8],-9,.14)];
 var r=medRng(400+level), ev=[], t, i;
 function put(at,clip,rate,dur,gain,x,fade){ev.push({t:Math.round(at*100)/100,clip:clip,rate:rate,dur:dur,gain:Math.round(gain*100)/100,x:x,off:Math.round(r()*200)/10,fade:fade});}
 var side=[-.6,.6,0], end=heavy+down;
 /* three rains in the storm, two as it thins, one as the water levels */
 for(t=0,i=0;t<end+(sec-end)*.5;t+=6,i++){
  var u=t<heavy?0:Math.min(1,(t-heavy)/down);
  if(t>=heavy&&i%3===2)continue;
  if(t>=end&&i%3!==0)continue;
  put(t,a.clips[i%3],1,16,(.6-.35*u)*(t>=end?.6:1),side[i%3],4);}
 /* wind in the storm only */
 for(t=4;t<heavy-12;t+=21)put(t,a.clips[t%2?3:4],.85,9,.55,r()<.5?-.9:.9,3);
 /* the buoy */
 for(t=12,i=0;t<sec-35;t+=t<heavy?19:t<end?29:41,i++)put(t,a.clips[5],.6,8,t<heavy?.4:t<end?.28:.18,i%2?.7:-.7,.3);
 /* the water comes up under the last of the rain and stays */
 for(t=end-8;t<sec-6;t+=22)put(t,a.clips[6],1,28,.5,0,6);
 for(t=sec-28,i=0;t<sec-6;t+=2.6,i++)put(t,a.clips[7],.82,2.2,.5-.035*i,(i%2?.3:-.3)+.04*i,0);
 ev.sort(function(x,y){return x.t-y.t;});
 return {len:len,sec:sec,arc:'rest',places:null,ch:ch,adv:{level:level,chord:medChord(level),events:ev,clips:a.clips}};}

/* ============================================================
   ATTENTION TRAINING, the planner, moved from the owner's Attention Studio
   (train) on 26 December: listen to one sound, switch between sounds, then
   hear all of them at once, five parts of twelve to the first, five to the
   second, two to the last.
   ============================================================ */
var MED_PLACE_SOUNDS={street:['dog','hammer','car','bird','wind','bell','steps','rain'],
 nature:['bird','water','wind','frog','insect','rain','owl','wood'],
 interior:['clock','fan','hammer','bell','steps','water','keys','knock']};
var MED_SOUND_NM={dog:'Dog barking',hammer:'Hammering',car:'Passing car',bird:'Bird calls',wind:'Wind in the leaves',bell:'Bicycle bell',steps:'Footsteps',rain:'Rain',water:'Flowing water',frog:'Frog croaking',insect:'Crickets',owl:'Owl',wood:'Snapping twigs',clock:'Clock ticking',fan:'Fan',keys:'Jingling keys',knock:'Door knocking'};
var MED_CLIPS={dog:['dog_2','dog_3'],hammer:['hammer_2','hammer_3'],car:['car_1','car_2','car_3'],bird:['bird_2','bird_3'],wind:['wind_336652','wind_817192'],bell:['bell_758067','bell_789743'],steps:['steps_401345','steps_273354'],rain:['rain_166426','rain_634745','rain_766183','rain_869849'],water:['water_726379','water_584269'],frog:['frog_536759','frog_802737'],insect:['insect_196000','insect_719067'],owl:['owl_465697','owl_398734'],wood:['wood_437360','wood_437354'],clock:['clock_784052','clock_639497'],fan:['fan_170869','fan_170870'],keys:['keys_485110','keys_485112'],knock:['knock_174640','knock_181923']};
var MED_LEVELS={1:{n:4,counts:{90:[3,4],360:[9,13],720:[15,24]}},2:{n:6,counts:{90:[4,5],360:[11,17],720:[19,32]}},3:{n:8,counts:{90:[5,6],360:[14,21],720:[25,40]}}};
var MED_CUE_GAP=5.5, MED_CUE_WAIT=4;
function medRng(seed){var x=seed>>>0||1;return function(){x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};}
function medShuffle(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
/* o: {seed, scene, level 1..3, duration 90|360|720, prelude} */
function medTraining(o){
 var r=medRng(o.seed), l=MED_LEVELS[o.level], base=MED_PLACE_SOUNDS[o.scene];
 var names=base.slice(0,4).concat(medShuffle(base.slice(4),r).slice(0,l.n-4));
 var angles=medShuffle(names.map(function(n,i){return 2*Math.PI*i/l.n;}),r), offset=r()*Math.PI*2;
 var sources=names.map(function(name,i){return {name:name,angle:angles[i]+offset};});
 var p0=o.prelude?30:0, ends=[p0+o.duration*5/12,p0+o.duration*10/12,p0+o.duration], cues=[], prev='';
 if(p0)cues.push({t:0,phase:'prelude',text:'Listen comfortably. The exercise begins shortly.'});
 for(var p=0;p<2;p++){
  var start=p?ends[0]:p0, length=ends[p]-start, counts=l.counts[o.duration]||l.counts[720];
  var count=Math.max(1,Math.min(counts[p],Math.floor(length/MED_CUE_GAP))), slot=length/count;
  var jitter=Math.min(slot*.10,(slot-MED_CUE_GAP)*.45), order=medShuffle(names,r), i=0;
  for(var k=0;k<count;k++){
   if(i===order.length){order=medShuffle(names,r);i=0;}
   if(order[i]===prev&&order.length>1){var j=(i+1)%order.length, sw=order[i];order[i]=order[j];order[j]=sw;}
   var name=order[i++]; prev=name;
   cues.push({t:start+k*slot+(k?(r()*2-1)*jitter:0), phase:p?'switch':'focus', target:name,
    text:(p?'Switch to the ':'Focus on the ')+MED_SOUND_NM[name].toLowerCase()+'.'});}
 }
 cues.push({t:ends[1],phase:'expand',text:'Widen your attention to all the sounds together.'});
 if(ends[2]-ends[1]>25)cues.push({t:ends[1]+(ends[2]-ends[1])/2,phase:'expand',text:'Keep the whole field of sound open.'});
 return {seed:o.seed,scene:o.scene,level:o.level,duration:o.duration,total:ends[2],sources:sources,cues:cues};}

/* ---- the record ---- */
/* A SAVED JOURNEY IS A RECIPE, additive to the record: never audio, never a
   note, never a point. Missing is a record that never kept one and reads back
   as it went in. Anything of the wrong shape is refused by name, the same way
   the rest of the boundary refuses (validateProfile, engine/schema.js). */
function medValidate(errs,a){
 if(!Array.isArray(a)){errs.push('journeys is not a list');return [];}
 if(a.length>24){errs.push('journeys holds more than 24');return [];}
 var out=[];
 a.forEach(function(j,i){
  var at='journeys['+i+']';
  if(!j||typeof j!=='object'||Array.isArray(j)){errs.push(at+' is not an object');return;}
  var str=function(k,max){if(j[k]===undefined)return ''; if(typeof j[k]!=='string'||j[k].length>max){errs.push(at+'.'+k+' is not a short line');return '';} return j[k];};
  Object.keys(j).forEach(function(k){if('id nm from art q arc seats beat music layer len made'.split(' ').indexOf(k)<0)errs.push(at+' may not carry '+k);});
  var one={id:str('id',24),nm:str('nm',60),from:str('from',24),art:str('art',24),q:str('q',60),arc:str('arc',8),music:str('music',8),layer:str('layer',8),made:str('made',40),seats:[],beat:0,len:10};
  if(!/^[a-z0-9]+$/.test(one.id))errs.push(at+'.id is not an id');
  if(one.art&&!/^ch:st:[A-Z]{2}$/.test(one.art))errs.push(at+'.art is not a picture');
  if(one.arc!=='rest'&&one.arc!=='rise')errs.push(at+'.arc is neither rest nor rise');
  if(j.seats!==undefined){
   if(!Array.isArray(j.seats)||j.seats.length>7||!j.seats.every(function(s){return MED_HZ[s]!==undefined&&Math.floor(s)===s;}))errs.push(at+'.seats is not a list of places');
   else one.seats=j.seats.slice();}
  if(j.beat!==undefined){ if(j.beat===0||MED_BEATS.some(function(b){return b.hz===j.beat;}))one.beat=j.beat; else errs.push(at+'.beat is not one of the beats');}
  if(j.len!==undefined){ if(MED_LENS.indexOf(j.len)>=0)one.len=j.len; else errs.push(at+'.len is not 5, 10, 15 or 20');}
  out.push(one);});
 return out;}
