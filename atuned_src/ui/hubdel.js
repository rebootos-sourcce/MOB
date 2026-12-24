/* ============================================================
   DELETE BY VOICE: THE HANDS, 24 December, "Yes, delete by voice."
   engine/hubdel.js reads the ask; this finds the one item, says what goes
   with it, and on one clear yes calls the writer that item already has.
   THERE IS NO DELETE IN THIS FILE. A story goes through j3Delete, a ritual
   and a logged day through ritDelPlan and ritDelEntry, a saved practice
   through ritSavedDrop, so the charge, the save and Put back are the ones
   the page's own button gives.

   NEVER A GUESS. Every word of the hint must be in the item. Two matches are
   named and asked about, none is said, and the target is held as the item
   itself and not as its place in a list, because a list can move between the
   question and the yes. The person's own words are never spoken: a story is
   named by its day and its short name (storyThing, engine/storyname.js), never
   by a judgement on the person, and its words are on the yes card.
   ============================================================ */
/* the items a hint may point at. at is when, text is what the hint is read
   against, where is the control's own index at the moment it is asked */
function hubDelPool(kind,hint){
 var out=[], own=CURP;
 if(kind==='story')j3SavedList().forEach(function(e){
  if(e)out.push({k:'story',ref:e,at:Date.parse(e.t),text:String(e.text||'')});});
 else if(kind==='ritual'||kind==='saved'){
  if(kind==='ritual'&&hint.when){
   /* a day named is a day on the record, not the ritual that made it */
   (own.rituals||[]).forEach(function(x){if(x)out.push({k:'day',ref:x,at:Date.parse(x.t),text:ritName(x.steps)||'ritual'});});}
  else{
   if(kind==='ritual')ritPlans().forEach(function(p){
    out.push({k:'plan',ref:p.id,at:Date.parse(p.from),text:ritName(p.steps)+' '+(p.when||''),nm:ritName(p.steps),p:p});});
   ritMore().save.forEach(function(s){var p=ritPr(s.k);
    if(p)out.push({k:'saved',ref:ritSugKey(s),at:Date.parse(s.t),text:p.nm,nm:p.nm});});}}
 return out.sort(function(a,b){return b.at-a.at;});}
function hubDelOnDay(at,when){
 var d=new Date(at), n=new Date(), z=function(x){return new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime();};
 var days=Math.round((z(n)-z(d))/86400000);
 if(when==='today')return days===0;
 /* a story told after midnight is filed under today */
 if(when==='last night')return days===1||(days===0&&d.getHours()<5);
 if(when==='yesterday')return days===1;
 if(when==='last week')return days>=7&&days<14;
 var k=HUBD_DAYS.indexOf(when); return k>=0&&days>=0&&days<=7&&d.getDay()===k;}
function hubDelMatch(pool,hint){
 if(hint.none)return [];
 var out=pool.filter(function(o){
  return (!hint.when||hubDelOnDay(o.at,hint.when))&&hint.words.every(function(w){return hubDelHas(o.text,w);});});
 return hint.pick&&out.length?[hint.pick==='first'?out[out.length-1]:out[0]]:out;}
/* where it is now, or -1 when it has gone since it was named */
function hubDelAt(o){
 if(o.k==='story')return j3SavedList().indexOf(o.ref);
 if(o.k==='day')return (CURP.rituals||[]).indexOf(o.ref);
 if(o.k==='plan')return ritPlans().map(function(p){return p.id;}).indexOf(o.ref);
 return ritMore().save.map(ritSugKey).indexOf(o.ref);}
function hubDelDay(at){
 var d=hubWhen(new Date(at).toISOString(),Date.now()).replace(/^on /,'');
 return /week|while/.test(d)?j3When(at):d;}
function hubDelName(o){
 if(o.k==='story'){
  /* said aloud with a question about losing it, so the short name and not the
     sentence, which stands on the card (tests/hubdel.js holds that): "the boss
     thing", or the feeling they said when no person or deed is in it */
  var nm=storyThing(o.text);
  if(!nm){var f=parseStoryEntry(o.ref).imprints.filter(function(im){return !im.inferred;})[0]; nm=f?storyFeelNoun(f.fetter):'';}
  return 'from '+hubDelDay(o.at)+(nm?', about '+nm:'');}
 if(o.k==='day')return o.text+' from '+hubDelDay(o.at);
 if(o.k==='saved')return o.nm+' in Saved';
 return o.nm+(o.p.when?', '+String(o.p.when).toLowerCase():'');}
/* what goes, said honestly, off the same facts the Journal's confirm reads
   (j3Goes, ui/journal3.js) */
function hubDelGoes(o){
 if(o.k==='saved')return 'This can\'t be undone.';
 if(o.k==='day')return 'That day comes off your record. You can put it back.';
 if(o.k==='plan')return 'It stops, and the days you did stay on your record. You can put it back.';
 var e=o.ref, how=storyAdded(e), c=(e.moved&&e.moved.c)||{};
 var up=CHARGES.some(function(k){return c[k]>0;}), dn=CHARGES.some(function(k){return c[k]<0;}), s;
 if(how==='unknown')s='Your words go. Its charge stays, because it was saved before I kept track.';
 else if(how==='kept'&&(up||dn)){
  s=up&&dn?'Your words go, the charge it added comes off, and the charge it eased goes back on.'
   :up?'Your words go, and the charge it added comes off.':'Your words go, and the charge it eased goes back on.';
  var last=CURP.meter&&CURP.meter.last;
  if(last&&Date.parse(last)>Date.parse(e.t))s+=' Releases you ran since stay.';}
 else s='Your words go. It added no charge.';
 return s+' You can put it back.';}
function hubDelAsk(o){
 HUB.armed={at:Date.now(),kind:'del',pid:CURP.id,o:o,heard:o.k==='story'?o.text:hubDelName(o)};
 return 'That\'s '+(o.k==='story'?'your story ':'')+hubDelName(o)+'. '+hubDelGoes(o)+' Delete it?';}
function hubDelWhich(list){
 HUB.armed={at:Date.now(),kind:'which',pid:CURP.id,list:list,nocard:true};
 var n=HUB_NUM[list.length]||String(list.length);
 if(list.length>3)return 'I found '+n+'. Say the day, or what it\'s about. Which one?';
 return 'I found '+n+'. '+list.map(function(o,i){return ['One','Two','Three'][i]+' is '+hubDelName(o)+'.';}).join(' ')+' Which one?';}
function hubDelStart(a){
 if(a.kind==='place')return 'I don\'t do that by voice. It\'s in your profile menu, under Account.';
 if(showOnly())return hubExample();
 if(a.kind==='many')return 'I delete one thing at a time. Tell me which one.';
 if(a.kind==='cant')return 'I can\'t delete '+(/s$/.test(a.noun)?'':/^[aeiou]/.test(a.noun)?'an ':'a ')+a.noun+' yet. Nothing changed.';
 if(!a.kind)return 'Tell me what to delete, a story or a ritual. Nothing changed.';
 var pool=hubDelPool(a.kind,a.hint), hit=hubDelMatch(pool,a.hint);
 if(!hit.length){
  /* a wish that names nothing here was a person talking, so it stays a turn */
  if(a.soft)return '';
  return pool.length?'I can\'t find that '+(a.kind==='story'?'story':'ritual')+'. Nothing was deleted.'
   :'You have no '+(a.kind==='story'?'saved story':a.kind==='saved'?'saved practice':'ritual')+' to delete.';}
 return hit.length>1?hubDelWhich(hit):hubDelAsk(hit[0]);}
/* the answer to "Which one?". Empty when the words are not an answer to it */
function hubDelPick(v,a){
 var t=hubNorm(v), n=hubDelNth(t), list=a.list.filter(function(o){return hubDelAt(o)>=0;}), hit=[];
 if(HUBD_NO.test(t)&&t.split(' ').length<=6)return 'Okay. Nothing was deleted.';
 /* a number is a place in the list as it was read out, and only then */
 if(n>=0)hit=a.list.length<=3&&a.list[n]&&hubDelAt(a.list[n])>=0?[a.list[n]]:[];
 else{var h=hubDelHint(t); if((h.when||h.pick||h.words.length)&&t.split(' ').length<=8)hit=hubDelMatch(list,h);}
 if(hit.length===1)return hubDelAsk(hit[0]);
 if(hit.length>1)return hubDelWhich(hit);
 return t.split(' ').length<=4?'I can\'t tell which one. Nothing was deleted.':'';}
/* THE YES. The writer answers whether the save landed, and only that is said */
function hubDelRun(a){
 if(showOnly())return hubExample();
 var o=a.o, i=hubDelAt(o), done=false;
 HUB.did=false; /* the job's outcome, for the model's window (hubNote) */
 if(i<0)return 'That\'s already gone.';
 if(o.k==='story')done=j3Delete(i)===true;
 else if(o.k==='saved')done=ritSavedDrop(i)===true;
 else{RIT.goneAt='record'; done=(o.k==='plan'?ritDelPlan(o.ref):ritDelEntry(i))===true;}
 if(!done)return 'That didn\'t save. Nothing changed.';
 HUB.did=true;
 if(o.k==='saved')return 'Deleted.';
 HUB.gone={pid:CURP.id,k:o.k==='story'?'story':'ritual',held:o.k==='story'?JR3.gone:RIT.gone};
 /* the line must not hold the words "put it back": the echo check (srcEcho)
    drops a short run of CQ's own last line, so the first cut, "Say put it
    back", made the person's own answer to it unheard */
 return 'Deleted. To get it back, say undo.';}
/* what the app itself still holds for a put back, and only on this record */
function hubDelHeld(k){
 var g=HUB.gone;
 return !!(g&&CURP&&g.pid===CURP.id&&g.held&&(!k||k===g.k)&&g.held===(g.k==='story'?JR3.gone:RIT.gone)&&!showOnly());}
function hubDelPutBack(k){
 if(!hubDelHeld(k))return 'I have nothing like that to put back.';
 var ok=HUB.gone.k==='story'?j3PutBack()===true:ritPutBack()===true;
 HUB.did=ok;
 if(!ok)return 'That didn\'t save. It\'s still deleted.';
 HUB.gone=null; return 'It\'s back.';}
/* THE CARD'S HANDS (engine/cqplug.js) */
cqPlug({id:'delete',job:{del:{find:function(a){return hubDelMatch(hubDelPool(a.kind,a.hint),a.hint);},
 preview:hubDelStart,run:hubDelRun,back:hubDelPutBack,no:'Okay. Nothing was deleted.'}}});
