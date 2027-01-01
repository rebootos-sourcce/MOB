/* ============================================================
   THE AI HEARS, THE APP COUNTS, 1 January. For a person who talks to SeaQ:
   the same reply may say what was heard in their words (server revision
   talk-hear-1: feeling, habit, place, whose, how sure). This reads it
   strictly and turns it into the shape parseStory returns, so everything
   downstream counts it the way it counts the word rules.

   OFF. Nothing here runs, is asked for or is stored until SEAQ_HEARS is true.

   The model is never taken at its word. Danger words are found by the app
   first and nothing heard is read over them. An unknown name is dropped. A
   place counts only when its words are in the turn. Somebody else's feeling,
   or one that is over, writes nothing. Low sureness is a guess: off the nine
   totals, asked about, never stated. Kept on the entry, on the device.
   Pure. No browser. tests/heard.js holds it.
   ============================================================ */
var SEAQ_HEARS=false, HEAR_REVISION='talk-hear-1', HEAR_AMT=6, HEARD_MAX=40;
var HEARD_FEELINGS={fear:'Fear',anger:'Anger',shame:'Shame',disgust:'Disgust',surprise:'Surprise',sad:'Sad',apathy:'Apathy',shock:'Shock',anticipation:'Anticipation'};
var HEARD_WHOSE=['speaker','other','past'];
function heardSwitch(on){SEAQ_HEARS=on===true; return SEAQ_HEARS;}
function heardHabit(nm){
 var k=String(nm||'').toLowerCase(), hit=SAB33.filter(function(r){return r[0].toLowerCase()===k;})[0];
 return hit?hit[0]:'';}
/* the seat their own place words name, or '' */
function heardSeat(words){
 var w=' '+String(words||'').toLowerCase()+' ', seats=Object.assign({},SOMA_PLACE.seat,PLACE_ADDED), best='';
 Object.keys(seats).forEach(function(k){if(!PLACE_NOT.test(k)&&k.length>best.length&&w.indexOf(' '+k+' ')>=0)best=k;});
 return best?seats[best]:'';}
function heardFold(t){return ' '+String(t||'').toLowerCase().replace(/['\u2018\u2019]/g,'').replace(/[^a-z0-9\u00c0-\u024f]+/g,' ').trim()+' ';}
/* ONE TURN'S FIELD, READ. raw is the server's heard, which is null when it heard
   nothing, and that is a reading too. null back only for a danger turn. */
function heardRead(raw,turn){
 if(srcSafe(turn))return null;
 var r=raw&&typeof raw==='object'?raw:{}, low=function(v){return String(typeof v==='string'?v:'').toLowerCase().trim();};
 var place=heardFold(low(r.place)), said=heardFold(turn);
 var seat=place.trim()&&said.indexOf(place)>=0?heardSeat(place.trim()):'';
 var whose=HEARD_WHOSE.indexOf(low(r.whose))>=0?low(r.whose):'';
 return {feeling:HEARD_FEELINGS.hasOwnProperty(low(r.feeling))?HEARD_FEELINGS[low(r.feeling)]:'',
  habit:heardHabit(r.habit), seat:seat, whose:whose||'speaker', sure:r.sure===true&&!!whose};}
/* ROWS TO A READING. text is the whole story, rows what was heard in its turns. */
function heardParse(text,rows,verdicts){
 var base=parseStory(text,verdicts);
 if(srcSafe(text))return base;
 var declined=storyDeclinedSeats(base.verdicts||[]), own=placesNamed(text).filter(function(k){return !declined[k];});
 var imprints=[], put=[], named=[], bands={}, habits=[], seen={};
 var node=function(f,k){
  var at=function(bn){return W.filter(function(n){return n.cf&&(!bn||n.b===bn)&&(!f||n.cf===f);})
    .sort(function(a,b){return (b.susc||1)-(a.susc||1);})[0];};
  return (k?at(K2BAND[k])||W.filter(function(n){return n.cf&&n.b===K2BAND[k];})[0]:at(''))||null;};
 var add=function(list,f,k,o){
  var n=node(f,k); if(!n||seen[n.i]&&seen[n.i]>=o.rank)return; seen[n.i]=o.rank;
  var seat=k||B2K[n.b], im={node:n.i,name:n.k,band:n.b,fetter:n.cf,inferred:!o.placed,amt:o.amt,from:seat,polarity:'weight'};
  if(o.felt)im.felt=true; if(o.guess)im.guess=true; if(o.place)im.place=true;
  list.push(im); if(!o.guess)bands[seat]=(bands[seat]||0)+o.amt;};
 var placed={};
 (rows||[]).forEach(function(r){
  if(!r||r.whose!=='speaker')return;
  var k=r.seat&&!declined[r.seat]?r.seat:(own.length===1?own[0]:'');
  var f=r.feeling;
  if(r.habit)habits.push({nm:r.habit,sure:!!r.sure});
  if(f){
   /* where the word rules put this feeling, when no place was named */
   /* a place with no address for this feeling never renames the feeling: the
      feeling goes where it lives and the place is written on its own, below */
   if(k&&!W.some(function(n){return n.cf===f&&n.b===K2BAND[k];}))k='';
   var seat=k||(base.imprints.filter(function(im){return im.fetter===f;})[0]||{}).from||'';
   if(seat&&!W.some(function(n){return n.cf===f&&n.b===K2BAND[seat];}))seat='';
   if(r.sure){add(imprints,f,seat,{amt:HEAR_AMT,felt:true,placed:!!k,rank:2});
    if(named.indexOf(f)<0)named.push(f);}
   else add(put,f,seat,{amt:Math.round(HEAR_AMT/3*10)/10,guess:true,place:!!k,rank:1});
   if(k)placed[k]=1;}});
 /* a place with no feeling of its own is written as that place, the feeling ours */
 own.concat((rows||[]).map(function(r){return r&&r.whose==='speaker'?r.seat:'';})).forEach(function(k){
  if(!k||placed[k]||declined[k])return; placed[k]=1;
  add(put,'',k,{amt:Math.round(PLACE_AMT/3*10)/10,guess:true,place:true,rank:1});});
 return Object.assign({},base,{imprints:imprints,put:put,named:named,bands:bands,wept:{},habits:habits,heard:true});}
/* THE ENTRY'S ROWS. turns is [{t, row}] heard this session. They stand for the
   story only when they cover most of its words; typed words nobody heard are
   left to the word rules. */
function heardFor(text,turns){
 if(!SEAQ_HEARS||srcSafe(text))return null;
 var all=heardFold(text), rows=[], covered=0;
 (turns||[]).forEach(function(x){
  var w=x&&heardFold(x.t); if(!w||!w.trim()||!x.row||all.indexOf(w)<0)return;
  covered+=w.trim().length; rows.push(x.row);});
 return rows.length&&covered>=all.trim().length*0.8?rows.slice(0,HEARD_MAX):null;}
