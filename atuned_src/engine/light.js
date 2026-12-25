/* ============================================================
   THE LIGHT, 22 December. A catch has a polarity: weight, what the sniffer
   always read, or light, a good thing said. Owner ruling: "CQ is curious...
   looking for jouissance... building up a full picture of BOTH charges."
   The tables are in engine/lexicon.js (LEXLIGHT and the lists after it) and
   the reasons for each are written there. This file is the reading.

   TWO THINGS COME OUT OF ONE PASS, because the same sentence decides both.
   storyLightRead returns the light items, and the spans of weight hits that were
   never weight: a double meaning word ("crying") beside a good word in its own
   sentence, a bare "laughed", and "my daughter passed her test", which the
   family frames read as a death. scanStoryRaw drops those hits through
   storyLightDrop, so no reader of the scan sees them as weight, and parseStory
   returns the items as `light`, beside `imprints` and never inside them:
   applyStory adds every imprint to the load, so light filed there would be
   counted as pain.

   WHAT IT NEVER DOES. It never lowers a charge and never raises one: light is
   read-only, shown and asked about, and Release never offers it. A loss word
   in the sentence always wins, so a double meaning word beside one stays
   weight. The saved record is unchanged: light is derived from the text at
   read time, the way the marks are.

   Pure and host free. Reads only the text and the tables.
   ============================================================ */
var LIGHT_MEMO={t:null,r:null};
function storyLightWords(src,at,n,dir){
 /* n words either side of the character offset at, as they stand in the
    normalised copy, nearest first */
 var seg=dir<0?src.slice(0,at).trim():src.slice(at).trim();
 var ws=seg?seg.split(' '):[];
 return dir<0?ws.slice(-n).reverse():ws.slice(0,n);}
function storyLightSentence(text,raw){
 /* the sentence a raw offset sits in, as [from,to). The normalised copy keeps
    no punctuation, so the boundary is read from the person's own text. */
 var re=/[.!?;\n]+/g, from=0, m;
 while((m=re.exec(text))){
  if(raw<m.index)return [from,m.index];
  from=m.index+m[0].length;}
 return [from,text.length];}
/* is there a turning word in the sentence before this offset, so a double meaning
   word after it is what happened next and not the good thing again */
function storyLightTurned(text,sent,rawAt){
 var seg=' '+normMap(text.slice(sent[0],rawAt)).s.trim()+' ';
 return LIGHT_TURN.some(function(w){return seg.indexOf(' '+w+' ')>=0;});}
function storyLightRead(text){
 text=String(text||'');
 if(LIGHT_MEMO.t===text)return LIGHT_MEMO.r;
 var out={items:[],drop:[],dropParse:[]}, nm=normMap(text), src=nm.s;
 function raw(at,len){return {s:nm.map[at+1], e:nm.map[at+len]+1};}
 function each(key,fn){
  var at=src.indexOf(' '+key+' ');
  while(at>=0){fn(at); at=src.indexOf(' '+key+' ',at+1);}}
 var used=[];
 function taken(at,len){return used.some(function(u){return at<u[0]+u[1]&&u[0]<at+len;});}
 /* LONGEST KEY FIRST, so "cant stop smiling" is one thing and not "smiling" twice */
 var keys=Object.keys(LEXLIGHT).sort(function(a,b){return b.length-a.length;});
 var goodSent=[];
 keys.forEach(function(k){
  each(k,function(at){
   if(taken(at,k.length))return;
   var nx=storyLightWords(src,at+k.length+1,1,1)[0]||'';
   /* "made fun of" is being mocked, not fun; "laughed at" is the weight side,
      and the lexicon already holds it */
   if(k==='fun'&&nx==='of')return;
   if(k==='laughed'&&nx==='at')return;
   var back=storyLightWords(src,at,4,-1), near=back.slice(0,2);
   if(near.some(function(w){return LIGHT_NEG.indexOf(w)>=0;}))return;
   if(back.some(function(w){return w==='miss'||w==='missed'||w==='missing'||w==='wish'||w==='used';}))return;
   /* 24 December: "laughing at me", "never said he was proud" and "supposed to
      be happy" name a good thing that did not happen */
   if(/^laughing$/.test(k)&&nx==='at')return;
   if(/ (never|didnt|didnt ever) (said|told|say|tell) /.test(' '+storyLightWords(src,at,5,-1).reverse().join(' ')+' '))return;
   if(/ (supposed to|should|ought to) (be|feel|have been) $/.test(' '+storyLightWords(src,at,4,-1).reverse().join(' ')+' '))return;
   /* whose laugh: a third person's, beside a betrayal in the same sentence, is not a
      good thing said. "laughed with" is the writer's own and never struck. */
   if(LIGHT_LAUGH.indexOf(k)>=0&&nx!=='with'){
    var subj=storyLightWords(src,at,3,-1);
    if(subj.some(function(w){return LIGHT_THIRD.indexOf(w)>=0;})){
     var rr=raw(at,k.length), ss=storyLightSentence(text,rr.s);
     var seg2=' '+normMap(text.slice(ss[0],ss[1])).s.trim()+' ';
     if(LIGHT_BETRAY.some(function(w){return seg2.indexOf(' '+w+' ')>=0;}))return;}}
   used.push([at,k.length]);
   var r=raw(at,k.length);
   out.items.push({polarity:'light', t:text.slice(r.s,r.e), s:r.s, e:r.e, axis:LEXLIGHT[k]||null,
    seat:null, over:false, at:at});
   goodSent.push(storyLightSentence(text,r.s));});});
 /* a test word straight after passed: a good thing, with no good word of its own */
 each('passed',function(at){
  var ws=storyLightWords(src,at+7,3,1), hit=-1;
  for(var i=0;i<ws.length;i++){
   if(LIGHT_TEST.indexOf(ws[i])>=0){hit=i;break;}
   if(LIGHT_SMALL.indexOf(ws[i])<0)break;}
  if(hit<0||taken(at,6))return;
  used.push([at,6]);
  var r=raw(at,6);
  out.items.push({polarity:'light', t:text.slice(r.s,r.e), s:r.s, e:r.e, axis:null, seat:null, over:false, at:at});
  goodSent.push(storyLightSentence(text,r.s));});
 function inGood(sent){return goodSent.some(function(g){return g[0]===sent[0]&&g[1]===sent[1];});}
 function hasLoss(sent){
  var seg=' '+normMap(text.slice(sent[0],sent[1])).s.trim()+' ';
  return LIGHT_LOSS.some(function(w){return seg.indexOf(' '+w+' ')>=0;});}
 /* the double meaning words, turned only inside a sentence that holds a good
    word and no loss */
 LIGHT_DOUBLE.forEach(function(k){
  each(k,function(at){
   var r=raw(at,k.length), sent=storyLightSentence(text,r.s);
   if(!inGood(sent)||hasLoss(sent)||storyLightTurned(text,sent,r.s))return;
   out.drop.push({at:at,t:k});
   if(!taken(at,k.length)){
    used.push([at,k.length]);
    out.items.push({polarity:'light', t:text.slice(r.s,r.e), s:r.s, e:r.e, axis:null, seat:null, over:false, at:at, via:'double'});}});});
 /* a bare "laughed" is a laugh, and only "laughed at me" is being laughed at */
 each('laughed',function(at){
  var nx=storyLightWords(src,at+8,2,1);
  if(nx[0]==='at'&&(nx[1]==='me'||nx[1]==='us'))return;
  /* dropParse and not drop: LEX keeps the row (tests/engine.js pins it as the
     headword of the bullying synonyms and as findable by the scanner), so the
     scan still reports the word and parseStory is where it stops being weight */
  out.dropParse.push({at:at,t:'laughed'});});
 /* "my mum passed" read as a death by the family frames. It stays one only with
    away, or when no object takes it: a test word is light (above), and any
    other object is not about a death at all. */
 LEXKIN.forEach(function(kw){
  each('my '+kw+' passed',function(at){
   var ws=storyLightWords(src,at+('my '+kw+' passed').length+1,3,1);
   var test=false;
   for(var i=0;i<ws.length;i++){
    if(LIGHT_TEST.indexOf(ws[i])>=0){test=true;break;}
    if(LIGHT_SMALL.indexOf(ws[i])<0)break;}
   if(test||(ws[0]&&LIGHT_OBJ.indexOf(ws[0])>=0))out.drop.push({at:at,t:'my '+kw+' passed'});});});
 /* "best night ever", "best rollercoaster ever": best, then ever within three words */
 each('best',function(at){
  var ws=storyLightWords(src,at+5,4,1);
  if(ws.indexOf('ever')<0||taken(at,4))return;
  used.push([at,4]); var r=raw(at,4);
  out.items.push({polarity:'light', t:text.slice(r.s,r.e), s:r.s, e:r.e, axis:null, seat:null, over:false, at:at});
  var sent=storyLightSentence(text,r.s);
  /* it is a good word in its sentence, so a double meaning word beside it turns too */
  goodSent.push(sent);
  LIGHT_DOUBLE.forEach(function(k){each(k,function(a2){
   var r2=raw(a2,k.length), s2=storyLightSentence(text,r2.s);
   if(s2[0]!==sent[0]||hasLoss(s2)||storyLightTurned(text,s2,r2.s))return;
   if(out.drop.some(function(d){return d.at===a2&&d.t===k;}))return;
   out.drop.push({at:a2,t:k});});});});
 /* where they said it: the nearest place word in the same few words */
 out.items.forEach(function(it){
  var near=storyLightWords(src,it.at,3,-1).concat(storyLightWords(src,it.at+1+it.e-it.s,3,1));
  for(var i=0;i<near.length;i++){
   var sk=SOMA_PLACE.seat[near[i]];
   if(sk&&SOMA_PLACE_WORDS.indexOf(near[i])>=0){it.seat=sk;break;}}});
 /* "could not stop smiling" is the good thing itself, and the lexicon reads
    "could not stop" as a compulsion. Only an overdone thing keeps that read. */
 LIGHT_OVER.forEach(function(k){
  each(k,function(at){
   var nx=storyLightWords(src,at+k.length+1,1,1)[0]||'';
   if(LIGHT_OVER_NOT.indexOf(nx)>=0)out.drop.push({at:at,t:k});});});
 /* jouissance: a good thing overdone, a cue within a sentence of the item */
 LIGHT_OVER.forEach(function(k){
  each(k,function(at){
   var nx=storyLightWords(src,at+k.length+1,1,1)[0]||'';
   if(LIGHT_OVER_NOT.indexOf(nx)>=0)return;
   if(k==='burst'&&LIGHT_BURST_NOT.indexOf(nx)>=0)return;
   var r=raw(at,k.length);
   out.items.forEach(function(it){if(Math.abs(it.s-r.s)<=80)it.over=true;});});});
 out.items.sort(function(a,b){return a.s-b.s;});
 out.items.forEach(function(it){delete it.at; delete it.via;});
 LIGHT_MEMO.t=text; LIGHT_MEMO.r=out;
 return out;}
/* the light items of a text, a fresh copy so a caller may keep them */
function storyLight(text){
 return storyLightRead(text).items.map(function(it){return Object.assign({},it);});}
/* in place: take out of a scan the hits that were never weight */
function storyLightDrop(text,hits){
 var d=storyLightRead(text).drop; if(!d.length)return hits;
 for(var i=hits.length-1;i>=0;i--){
  var h=hits[i];
  if(d.some(function(x){return x.at===h.at&&x.t===h.t;}))hits.splice(i,1);}
 return hits;}
