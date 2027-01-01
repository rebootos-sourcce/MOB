/* ============================================================
   THE JOURNAL, round 3 (the Full view, TAB.REFLECT). The owner approved it: "Let's ship it."
   Rules 261 to 266 and 284. What the page is now:

     left rail    the Field's marks with the word under each and a count pill on its lower
                  right (ui/stdash.js, stPillRow, which reads j3Count below)
     centre       CQ on a white room, the dial dark; the keyboard turns the column into a
                  journal page with one line to type into, press Enter on, or speak into.
                  The text field is never on its own beside CQ.
     right plate  the imprints, on the plate the Insight panel used to hold. There is no
                  Insight panel on this page. An imprint shows its capsule and its tags and
                  nothing under them; every one that is not banked stays in a list that
                  scrolls and each can be thrown out.

   WHERE EVERY WORD AND NUMBER COMES FROM (rule 6, and rule 7: real is the floor).
     capture   a sentence of the person's own entry in which the sniffer (marksOf,
               engine/sniff.js) heard something: not negated, not another person's, and
               on a seat. The sentence is read alone, so nothing in it is borrowed from
               its neighbours.
     capsule   the words the sniffer heard in that sentence, the strongest first, as the
               person wrote them. It is not a sentence of ours and it is not a diagnosis.
     colour    the seat the strongest mark landed on (PAL_FIELD, the Field's own colours).
     tags      who or what the sentence names, read off its own words by j3Tags below: a
               small fixed table of words (mother, dad, boss, rent, ...), each word and
               the tag it files under written down in J3_TAGS. A word that is not in the
               table is not a tag. Mother, father, sister and the like also file under
               Family, because they are family; that is the only implied tag.
     counts    how many captures a thing is in: seat, emotion, gate, law, pattern. Counted
               here off the captures, never typed. A thing in no capture shows no pill.
   An example profile cannot write (showOnly), so its captures are read from the entries
   its own row carries (PEOPLE[...].jr, engine/data/people.js), through the same sniffer.
   ============================================================ */
var JR3={out:{},cache:{},fold:{'st-integrity':true},line:'',mk:{},pop:null,ask:null,gone:null};
/* the words a sentence can name, and what each files under. Tag, then the words. */
var J3_TAGS=[
 ['Mother',['mother','mom','mum','mama','mommy','mummy']],
 ['Father',['father','dad','daddy','papa']],
 ['Parents',['parents','parent']],
 ['Sibling',['sister','brother','sibling','siblings']],
 ['Family',['family','families','grandmother','grandfather','grandma','grandpa','aunt','uncle','cousin']],
 ['Partner',['husband','wife','partner','boyfriend','girlfriend','spouse','fiance','fiancee','ex']],
 ['Children',['son','daughter','child','children','kids','kid','baby']],
 ['Friends',['friend','friends','best friend']],
 ['Work',['boss','work','job','office','colleague','colleagues','coworker','coworkers','client','clients','meeting','proposal','manager','career','deadline','team']],
 ['Money',['money','rent','debt','bills','mortgage','salary','savings','loan']],
 ['Body',['chest','jaw','stomach','throat','shoulders','neck','hands']],
 ['Home',['house','home','apartment','kitchen']]];
var J3_IMPLIED={Mother:'Family',Father:'Family',Parents:'Family',Sibling:'Family'};
function j3Tags(sent){
 var w=String(sent||'').toLowerCase().replace(/[’']/g,'').split(/[^a-z]+/), have={}, out=[];
 var pad=' '+w.join(' ')+' ';
 J3_TAGS.forEach(function(t){
  for(var i=0;i<t[1].length;i++){
   if(pad.indexOf(' '+t[1][i]+' ')>=0){ have[t[0]]=true; break; }}});
 Object.keys(have).forEach(function(k){ if(J3_IMPLIED[k])have[J3_IMPLIED[k]]=true; });
 J3_TAGS.forEach(function(t){ if(have[t[0]])out.push(t[0]); });
 return out;}
function j3Ic(name,size){
 var s=(typeof JR3_IC!=='undefined'&&JR3_IC[name])||'';
 return s?s.replace(/width="@" height="@"/,'width="'+size+'" height="'+size+'"'):'';}
function j3Col(band){
 return (typeof PAL_FIELD!=='undefined'&&PAL_FIELD[band])||seatCol(band);}
/* white lettering on the dark seats, ink on the light ones (the comp's rule: Root and Crown) */
function j3Light(band){return band==='Root'||band==='Crown'||band==='3rd Eye';}
function j3Cap(s){s=String(s||'').trim();return s?s.charAt(0).toUpperCase()+s.slice(1):s;}
/* THE FEELINGS A PERSON CAN MARK, 21 December, owner ruling (Journal Today merged with Imprints). A charge
   the sniffer reads, the plain word for it, and the seat it files at. The word is the one the mock-up's
   chips carry: Ashamed, Scared, Angry, Tired, Sad. The seat is PATHSEAT's own, so a feeling the person
   picks by hand lands where the engine would have put the word. */
var J3_FEEL=[['shame','Ashamed'],['fear','Scared'],['anger','Angry'],['apathy','Tired'],['sadness','Sad'],
 ['anxiety','Anxious'],['silence','Unheard'],['doubt','Doubtful'],['separation','Disconnected'],['disgust','Disgusted']];
var J3_CH2F={grief:'sadness',sad:'sadness',guilt:'shame',pride:'shame'};
var J3_FET2CH={Shame:'shame',Fear:'fear',Anger:'anger',Apathy:'apathy',Sad:'sadness',Anticipation:'anxiety',Disgust:'disgust'};
function j3FeelLabel(ch){ for(var i=0;i<J3_FEEL.length;i++)if(J3_FEEL[i][0]===ch)return J3_FEEL[i][1]; return ''; }
function j3FeelBand(ch){ var k=typeof PATHSEAT!=='undefined'?PATHSEAT[ch]:null; return k&&typeof K2BAND!=='undefined'?K2BAND[k]:null; }
/* every mark of one sentence that names a feeling: the feeling, the 0 to 10 the engine read (marksOf's score,
   null when the word carried none), the words it is about (subjectOf, verbatim) and where each sits in
   the sentence. A mark that names no feeling (a pattern phrase like "keep thinking about") is not here, and nor is
   one whose feeling the engine guessed (gf, marksOf): "I felt small" was drawn as Sad, a word nobody had said.
   The guess is still scored; the card shows the plus, so the feeling is theirs to put on. 25 December. */
function j3Marks1(sent,mk){
 var out=[];
 mk.forEach(function(m){
  var ch=m.charge||J3_FET2CH[m.fet]||null; if(J3_CH2F[ch])ch=J3_CH2F[ch];
  if(!ch||m.gf||!j3FeelLabel(ch))return;
  var sj=null; try{ sj=(typeof subjectOf==='function')?subjectOf(sent,m):null; }catch(e){ sj=null; }
  out.push({charge:ch, feeling:j3FeelLabel(ch), band:m.bn||j3FeelBand(ch), word:sent.slice(m.s,m.e), s:m.s, e:m.e,
   mod:m.modw||null, ms:(m.modS!=null?m.modS:null), me:(m.modE!=null?m.modE:null),
   score:(m.score==null?null:m.score), subject:sj?{s:sj.s,e:sj.e,text:sj.text}:null});});
 return out;}
/* one sentence read alone. Cached by its text, because every keystroke repaints the plate. */
function j3Read(sent){
 if(JR3.cache[sent])return JR3.cache[sent];
 var out={ok:false}, pr=null, mk=[];
 try{ pr=parseStory(sent); mk=marksOf(sent,pr)||[]; }catch(e){ mk=[]; }
 mk=mk.filter(function(m){return m&&m.seat&&!m.neg&&!m.other&&!m.unclear&&m.e>m.s;});
 if(mk.length){
  var top=mk.slice().sort(function(a,b){return (b.amt||0)-(a.amt||0);})[0];
  var emo=top.gf?null:top.charge&&typeof CHG2FET!=='undefined'?CHG2FET[top.charge]:(top.fet||null);
  var words=[], seen={};
  mk.slice().sort(function(a,b){return (b.amt||0)-(a.amt||0);}).forEach(function(m){
   var w=sent.slice(m.s,m.e).trim(), k=w.toLowerCase();
   if(w&&!seen[k]){seen[k]=1;words.push(w);}});
  var gates={}, laws={}, pats={};
  try{ if(typeof verpScan==='function'){var vs=verpScan(sent); Object.keys(vs.hits||{}).forEach(function(k){if(vs.hits[k]>0)gates[k]=1;});} }catch(e){}
  try{ if(typeof sniffLaws==='function')sniffLaws(sent).forEach(function(x){laws[x.law]=1;}); }catch(e){}
  mk.forEach(function(m){ if(m.originCat)pats[m.originCat]=1; });
  var seats={}; mk.forEach(function(m){seats[m.bn]=1;});
  out={ok:true, marks:j3Marks1(sent,mk), band:top.bn, emo:emo, words:words, cap:j3Cap(words[0]), tags:j3Tags(sent),
   seats:Object.keys(seats), gates:Object.keys(gates), laws:Object.keys(laws), pats:Object.keys(pats)};}
 JR3.cache[sent]=out; return out;}
/* the day a group is filed under, from how many days ago the entry was */
function j3DayName(ago){
 if(!ago)return 'Today'; if(ago===1)return 'Yesterday';
 var d=new Date(Date.now()-ago*864e5); return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()];}
function j3Sources(){
 var ex=null;
 try{ if(typeof showOnly==='function'&&showOnly()){ var pp=PEOPLE[S.who]; ex=(pp&&pp.jr)||[]; } }catch(e){ ex=[]; }
 if(ex)return ex.map(function(e,i){return {key:'x'+i,ago:e.ago||0,text:e.text,real:false};});
 return (ST_TEXT&&ST_TEXT.trim()&&stMine())?[{key:'t',ago:0,text:ST_TEXT,real:true}]:[];}
/* every capture, newest day first, in the order the person wrote them within a day */
function j3Captures(){
 var out=[];
 j3Sources().forEach(function(src){
  var re=/[^.!?\n]+[.!?]*["”’)]*/g, m, n=0;
  while((m=re.exec(src.text))){
   var raw=m[0], lead=raw.length-raw.replace(/^\s+/,'').length, sent=raw.trim();
   if(sent.length<3)continue;
   var r=j3Read(sent); if(!r.ok)continue;
   var id=src.key+':'+(n++)+':'+sent.slice(0,24);
   if(JR3.out[id])continue;
   out.push({id:id,src:src,ago:src.ago,s:m.index+lead,e:m.index+lead+sent.length,text:sent,r:r});}});
 return out;}
/* a count for a thing in the rail: how many captures it is in, or 0 */
function j3Counts(caps){
 var c={seat:{},emo:{},gate:{},law:{},pat:{}};
 caps.forEach(function(p){
  p.r.seats.forEach(function(k){c.seat[k]=(c.seat[k]||0)+1;});
  if(p.r.emo)c.emo[p.r.emo]=(c.emo[p.r.emo]||0)+1;
  p.r.gates.forEach(function(k){c.gate[k]=(c.gate[k]||0)+1;});
  p.r.laws.forEach(function(k){c.law[k]=(c.law[k]||0)+1;});
  p.r.pats.forEach(function(k){c.pat[k]=(c.pat[k]||0)+1;});});
 return c;}
var J3_CNT=null;
function j3Count(kind,key){ if(!J3_CNT)J3_CNT=j3Counts(j3Captures()); return (J3_CNT[kind]&&J3_CNT[kind][key])||0; }
var J3_CLOSE='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
/* THE TODAY COLUMN, 21 December, owner ruling: "merge the today with the imprint. So imprints will just be
   today ... it should also capture the story, kind of core theme, like highlight, bold. Voice small and
   ashamed. Tired of asking family permission to live." One column, today's sentences only, painted into the
   imprints box (#stimps) through stListPaint. In each sentence, in the seat's colour: the feeling bold on an
   underline band, the degree word bold with a dotted underline fused to it, and what it is about (the
   person's own words, verbatim) semibold on a soft wash. Tap a marked word and one pop-up opens with
   Feeling, How much (0 to 10) and About. Nothing here is typed by us: the feeling, the number and the words
   are the engine's reading (marksOf, subjectOf) until the person changes them, and then theirs win. */
function j3Today(){ return j3Captures().filter(function(p){return !p.ago;}).sort(function(a,b){return a.s-b.s;}); }
/* what the person has set on one mark of one sentence. key is 'm0','m1'... or 'h' for a feeling put on by hand */
function j3Ed(sent,key){ var e=JR3.mk[sent]; return (e&&e[key])||null; }
function j3EdSet(sent,key,field,val){
 var e=JR3.mk[sent]||(JR3.mk[sent]={}), k=e[key]||(e[key]={}); k[field]=val; }
function j3Has(o,f){ return !!o&&Object.prototype.hasOwnProperty.call(o,f); }
/* THE MARKS OF A CARD AS THEY STAND NOW: the engine's reading, each field overridden by what the person set.
   The number is the engine's score rounded to a whole step (what the row shows selected), or blank: never a
   default (rule 6). */
function j3Eff(p){
 var out=[], r=p.r;
 (r.marks||[]).forEach(function(m,i){
  var ed=j3Ed(p.text,'m'+i), ch=j3Has(ed,'charge')?ed.charge:m.charge;
  var score=j3Has(ed,'score')?ed.score:(m.score==null?null:Math.round(m.score));
  var subj=j3Has(ed,'subject')?ed.subject:(m.subject?m.subject.text:'');
  var edited=!!ed&&(j3Has(ed,'charge')||j3Has(ed,'score')||j3Has(ed,'subject'));
  out.push({key:'m'+i, idx:i, charge:ch, feeling:j3FeelLabel(ch), band:j3Has(ed,'charge')?j3FeelBand(ch):(m.band||j3FeelBand(ch)),
   score:score, subject:subj, m:m, hand:false, edited:edited, chargeSet:j3Has(ed,'charge'), subjSet:j3Has(ed,'subject')});});
 var h=j3Ed(p.text,'h');
 if(h&&h.charge)out.push({key:'h', idx:-1, charge:h.charge, feeling:j3FeelLabel(h.charge), band:j3FeelBand(h.charge), score:j3Has(h,'score')?h.score:null,
   subject:j3Has(h,'subject')?h.subject:'', m:null, hand:true, edited:true, chargeSet:true, subjSet:true});
 return out;}
/* the sentence with its marks drawn in it. Each letter is plain, about (1), the degree word (2) or the feeling (3);
   a higher one wins where two meet. The About words are marked where the person's own words (or what they typed
   that is also in the sentence) stand. */
function j3Paint(p,marks){
 var t=p.text, n=t.length, cls=new Array(n), who=new Array(n), i, k;
 for(i=0;i<n;i++){cls[i]=0;who[i]=-1;}
 function put(a,b,c,w){ for(var x=Math.max(0,a);x<Math.min(n,b);x++){ if(c>=cls[x]){cls[x]=c;who[x]=w;} } }
 marks.forEach(function(m,mi){
  var sj=m.subject, at=-1;
  if(sj){
   if(!m.subjSet&&m.m&&m.m.subject){ put(m.m.subject.s,m.m.subject.e,1,mi); }
   else { at=t.toLowerCase().indexOf(String(sj).toLowerCase()); if(at>=0)put(at,at+sj.length,1,mi); } } });
 marks.forEach(function(m,mi){
  if(!m.m)return;
  if(m.m.ms!=null){ put(m.m.ms,m.m.me,2,mi);
   /* fused: the space between the degree word and the feeling carries the dotted line across */
   if(/^\s+$/.test(t.slice(m.m.me,m.m.s)))put(m.m.me,m.m.s,2,mi); }
  put(m.m.s,m.m.e,3,mi); });
 var o='', a=0;
 while(a<n){
  var b=a; while(b<n&&cls[b]===cls[a]&&who[b]===who[a])b++;
  var seg=esc(t.slice(a,b)), c=cls[a], w=who[a];
  if(c&&w>=0){
   var mk=marks[w], col=j3Col(mk.band);
   var kind=c===3?'fl':c===2?'md':'sj';
   o+='<span class="j3-w j3-'+kind+'" role="button" tabindex="0" data-mk="'+esc(mk.key)+'" style="--c:'+esc(col)+'">'+seg+'</span>';
  } else o+=seg;
  a=b; }
 return o;}
var J3_SEEN={};
function j3CardHtml(p){
 var marks=j3Eff(p), isNew=!J3_SEEN[p.id];
 var o='<div class="j3-card'+(isNew?' new':'')+'" data-j3="'+esc(p.id)+'">';
 o+='<p class="j3-tx">'+j3Paint(p,marks)+'</p><div class="j3-meta2">';
 marks.forEach(function(m){
  var col=j3Col(m.band);
  o+='<span class="j3-fc'+(j3Light(m.band)?' lt':'')+'" role="button" tabindex="0" data-mk="'+esc(m.key)+'" style="--c:'+esc(col)+'" title="'+esc(m.feeling)+(m.score!=null?', '+m.score:'')+'">'
   +'<i></i>'+esc(m.feeling)+(m.score!=null?'<b>'+m.score+'</b>':'')+'</span>';});
 if(!marks.length)o+='<span class="j3-nofc">no feeling marked</span>';
 p.r.tags.forEach(function(t){ o+='<span class="j3-tag" title="What it is about: '+esc(t)+'.">'+esc(t)+'</span>'; });
 o+='<span class="j3-sp"></span>';
 if(!marks.length)o+='<span class="j3-plus" role="button" tabindex="0" data-mk="h" aria-label="Mark a feeling" title="Mark a feeling">+</span>';
 o+='<span class="j3-kill" role="button" tabindex="0" aria-label="Throw out this sentence" title="Throw it out. It will not be banked.">'+J3_CLOSE+'</span>';
 return o+'</div></div>';}
var J3_EMPTY='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 10v4M9 7v10M13 4v16M17 8v8M21 11v2"/></svg>';
/* THE PLATE. Paints today's cards into the imprints box (#stimps), through stListPaint. */
function j3Plate(hd,box){
 var caps=j3Captures(); J3_CNT=j3Counts(caps);
 hd.textContent='';
 var today=j3Today();
 var o='', seen={};
 /* A LINE SENT FROM THE BOX IS ALWAYS SEEN, 25 December: a sentence the reading counted nothing in drew no card,
    so pressing Enter on "she lied to me" emptied the box and showed nothing. It stands plain, with no tag. */
 var plain='';
 j3Sources().forEach(function(src){ if(src.ago)return;
  (src.text.match(/[^.!?\n]+[.!?]*["\u201d\u2019)]*/g)||[]).forEach(function(x){ x=x.trim();
   if(x.length>2&&!j3Read(x).ok)plain+='<div class="mj-plain">'+esc(x)+'</div>';});});
 if(!today.length&&!plain)o='<div class="j3-none"><span class="j3-ng" aria-hidden="true">'+J3_EMPTY+'</span><span>'+j3NoneSay()+'</span></div>';
 today.forEach(function(p){ o+=j3CardHtml(p); seen[p.id]=1; });
 J3_SEEN=seen; box.innerHTML=o+plain+j3SavedHtml(); j3DockSync(today); mjBankPaint();}

/* ============================================================
   SAVED STORIES, AND DELETING ONE. Owner, 22 December: "We don't want the
   wrong thing being recorded, so you're right. Go ahead and add that."
   Each entry on the person's own record, newest first, under today's cards,
   with a delete mark, one step that names what goes, and Put back, the
   ritual's own pattern. What comes off is what the commit measured
   (storyDiff, engine/sniff.js); releases already run, their receipts and the
   hit log stay as they are. A worked example has no record and lists none.
   ============================================================ */
var J3_BIN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
function j3SavedList(){
 if(typeof showOnly==='function'&&showOnly())return [];
 if(!stMine()||!CURP||!CURP.story||!CURP.story.entries)return [];
 return CURP.story.entries;}
function j3When(t){
 var d=new Date(t); if(isNaN(d.getTime()))return '';
 var day=function(x){return new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime();};
 var ago=Math.round((day(new Date())-day(d))/864e5);
 return ago>=0&&ago<7?j3DayName(ago):d.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'});}
/* what the confirm step says will go, one line each */
function j3Goes(e){
 var out=['Your words.'], added=storyAdded(e), c=(e.moved&&e.moved.c)||{};
 var up=CHARGES.filter(function(k){return c[k]>0;}), down=CHARGES.filter(function(k){return c[k]<0;});
 var say=function(a){return a.join(', ').toLowerCase();};
 if(added==='unknown')out.push('Its charge stays. This story was saved before your record kept what each one added.');
 else if(added==='kept'&&(up.length||down.length)){
  if(up.length)out.push('The charge it added: '+say(up)+'.');
  if(down.length)out.push('Charge it eased goes back on: '+say(down)+'.');
  var last=CURP.meter&&CURP.meter.last;
  if(last&&Date.parse(last)>Date.parse(e.t))out.push('Releases you ran since stay counted.');}
 else out.push('It added no charge.');
 return out;}
/* THE EMPTY LINE UNDER "TODAY" SAYS WHAT IS TRUE OF TODAY. It said "Nothing
   said yet." straight after a save, over "Saved 1", and the next day it said
   the same over yesterday's story, so the saved one read as today's. */
function j3NoneSay(){
 var es=j3SavedList(); if(!es.length)return 'Nothing said yet.';
 var last=es[es.length-1];
 return last&&j3When(last.t)==='Today'?'Nothing new since you saved.':'Nothing said today.';}
function j3SavedHtml(){
 var es=j3SavedList(), gone=JR3.gone&&JR3.gone.rec===CURP?JR3.gone:null, o='';
 if(!es.length&&!gone)return '';
 /* SHUT UNTIL ASKED, 25 December: the bank under this shows the same sentences, so each is on screen once.
    Open while a delete is being asked, and after a save that reached no pattern, which shows nowhere else. */
 var open=JR3.svOpen||!!JR3.ask||!!gone||(!!STV.banked&&CURP&&STV.banked===CURP.id+':'+STV.lastT&&!(STV.lastFound||[]).length);
 o+='<details class="j3-sv"'+(open?' open':'')+'><summary class="j3-day j3-saved">Saved '+es.length+'</summary>';
 if(gone)o+='<div class="rv-gone j3-gone" role="status"><span>Deleted.</span><button type="button" class="btn" data-j3back="1">Put back</button></div>';
 for(var i=es.length-1;i>=0;i--){
  var e=es[i]; if(!e)continue;
  o+='<div class="j3-old"><div class="j3-oh"><span class="j3-when">'+esc(j3When(e.t))+'</span>'
   +'<button type="button" class="j3-del" data-j3del="'+i+'" aria-label="Delete this story" aria-expanded="'+(JR3.ask===e)+'"'
   +unpAttr('delete story',null,'Delete story')+'>'+J3_BIN+'</button></div>'
   +'<p class="j3-ot">'+esc(e.text||'')+'</p>';
  if(JR3.ask===e)o+='<div class="j3-ask" role="group" aria-label="Delete this story"><b>Delete this story?</b>'
   +j3Goes(e).map(function(x){return '<span>'+esc(x)+'</span>';}).join('')
   +'<div class="j3-yn"><button type="button" class="btn j3-yes" data-j3yes="'+i+'">Delete</button>'
   +'<button type="button" class="btn" data-j3no="1">Keep</button></div></div>';
  o+='</div>';}
 return o+'</details>';}
/* the entry's own lines on the stored trace layer, taken off with it; null
   when the layer holds nothing of this entry's */
function j3TraceWithout(layer,id){
 if(!layer||!layer.edges)return null;
 var key='story:'+id;
 var edges=layer.edges.filter(function(x){return x.from!==key&&x.to!==key;});
 var nodes=(layer.nodes||[]).filter(function(x){return !(x.type==='story'&&String(x.id)===id);});
 if(edges.length===layer.edges.length&&nodes.length===(layer.nodes||[]).length)return null;
 return {v:layer.v, nodes:nodes, edges:edges};}
/* after the list changes: the reads that are keyed on it, then the page */
function j3StoriesMoved(){
 if(typeof _ATOM!=='undefined')_ATOM.key=null;
 if(typeof YOU_T!=='undefined'&&YOU_T){clearTimeout(YOU_T);YOU_T=null;}
 saveYou();
 if(typeof YOU_T!=='undefined'&&YOU_T){clearTimeout(YOU_T);YOU_T=null;}
 if(typeof syncCh==='function')syncCh();
 if(typeof stRender==='function')stRender();
 render(); stListPaint();}
function j3Delete(i){
 if(showRefuse('story'))return false;
 var p=CURP, es=j3SavedList(), e=es[i]; if(!e)return false;
 if(S.rec!==p.id)loadProfile(p);
 var id=traceStoryIds(p)[i], layer=p.trace, cut=j3TraceWithout(layer,id);
 var walk=p.journey&&p.journey.walk, said=walk&&walk.text===e.text;
 var took=e.moved?storyTakeBack(e.moved):null;
 es.splice(i,1); if(cut)p.trace=cut; if(said)delete walk.text;
 if(!pSave()){
  es.splice(i,0,e); if(cut)p.trace=layer; if(said)walk.text=e.text;
  if(took)storyTakeBack(took);
  saveProfile(p);
  status('This browser would not save. The story is still on your record.','fail');
  return false;}
 JR3.ask=null;
 JR3.gone={rec:p, e:e, i:i, took:took, layer:layer, cut:cut, said:said};
 if(STV.lastT===e.t){STV.lastT=null; STV.lastFound=[]; STV.lastOpen=false;
  if(typeof QPG!=='undefined'){QPG.text=''; QPG.marks=null; QPG.marksText=''; if(typeof qpgDraft==='function')qpgDraft('');}}
 if(STV.unsaved===e.t)STV.unsaved=null;
 j3StoriesMoved();
 status(storyAdded(e)==='unknown'?'Story deleted. Its charge stays.':'Story deleted.');
 return true;}
function j3PutBack(){
 var g=JR3.gone; if(!g||g.rec!==CURP||showRefuse('story'))return false;
 var p=CURP, es=p.story.entries;
 if(S.rec!==p.id)loadProfile(p);
 var now=p.trace, back=g.cut&&now===g.cut;
 var at=Math.min(g.i,es.length), was=p.journey&&p.journey.walk;
 es.splice(at,0,g.e); if(back)p.trace=g.layer; if(g.said&&was)was.text=g.e.text;
 var took=g.took?storyTakeBack(g.took):null;
 if(!pSave()){
  es.splice(at,1); if(back)p.trace=now; if(g.said&&was)delete was.text;
  if(took)storyTakeBack(took);
  saveProfile(p);
  status('This browser would not save. The story is still deleted.','fail');
  return false;}
 JR3.gone=null; j3StoriesMoved(); status('Story put back.');
 return true;}
/* Generate (and Bank, which stfull's own gate keeps) wait for a feeling: one card with one marked, at 40% till then */
function j3DockSync(today){
 var g=document.getElementById('j3gen'); if(!g)return;
 var has=(today||j3Today()).some(function(p){return j3Eff(p).length>0;});
 g.disabled=!has; g.setAttribute('aria-disabled',String(!has)); }
/* EVERY MARK ON TODAY'S CARDS THAT NAMES A FEELING, as the person has it now, and the words that stand for them.
   The words are the person's own, letter for letter, wherever they can be: from the degree word or the feeling
   to the end of what it is about when the two sit together in the sentence ("really tired of asking my family
   for permission to live"), or the subject's own stretch to the feeling's end ("voice small and feel ashamed").
   When the person changed the feeling or the About, or the stretch is long (over sixty letters), it is the feeling's name and the
   About words joined by a dash. Never a sentence of ours. */
function j3MarkWords(p,m){
 var t=p.text, f=m.m;
 var sj=(!m.subjSet&&f&&f.subject)?f.subject:null;
 if(f&&!m.chargeSet&&(!m.subject||sj)){
  var a=(f.ms!=null?f.ms:f.s), b=f.e;
  if(sj){ if(sj.s>=f.e)b=sj.e; else if(sj.e<=a)a=sj.s; }
  var w=t.slice(a,b).replace(/[\s.!?;:,]+$/,'');
  if(w&&w.length<=60)return w; }
 var name=(f&&!m.chargeSet?(f.ms!=null?t.slice(f.ms,f.e):f.word):m.feeling.toLowerCase());
 return name+(m.subject?' \u2014 '+m.subject:'');}
function j3Marks(){
 var items=[], texts=[];
 j3Today().forEach(function(p){
  var parts=[];
  j3Eff(p).forEach(function(m){
   if(!m.feeling)return;
   items.push({feeling:m.feeling, score:m.score, subject:m.subject||'', band:m.band||''});
   parts.push(j3MarkWords(p,m)); });
  if(parts.length)texts.push(parts.join('; ')); });
 return {marks:items, text:texts.join('; ')};}
/* GENERATE. Opens the centred Quick release pop-up (qpgRun, ui/quickrelease.js) on the bold words, the feeling,
   the person's own 0 to 10 and what it is about riding with them. Bank (stCommit) puts the same marks on the Quick
   page for later (j3BankApply). */
function j3Generate(){
 var mk=j3Marks(); if(!mk.marks.length||!mk.text)return false;
 if(typeof qpgRun!=='function')return false;
 QPG.text=mk.text; QPG.marks=mk.marks; QPG.marksText=mk.text;
 qpgRun(mk.text,mk.marks,null); return true;}
/* BANK: what stCommit carried off the Journal is held for the Quick page, where it prefills the box and the
   press that follows carries the score. Held in this session only. */
function j3BankMarks(){ return j3Marks(); }
function j3BankApply(mk){
 if(!mk||!mk.marks.length||!mk.text||typeof QPG==='undefined')return;
 QPG.text=mk.text; QPG.marks=mk.marks; QPG.marksText=mk.text;
 var box=document.getElementById('qpg-text'); if(box)box.value=mk.text; }

/* THE POP-UP. One, for the mark tapped: Feeling (chips), How much (0 to 10, the engine's own prefilled and blank
   when it has none), About (editable, the verbatim words prefilled). A change applies on the tap or the key,
   with nothing to confirm; Esc or a tap outside closes it. */
function j3PopClose(){
 var el=document.getElementById('j3pop'); if(el)el.remove();
 JR3.pop=null; document.removeEventListener('mousedown',j3PopOut,true); document.removeEventListener('keydown',j3PopKey,true); }
function j3PopOut(e){ var el=document.getElementById('j3pop'); if(el&&!el.contains(e.target)&&!(e.target.closest&&e.target.closest('.j3-w,.j3-fc,.j3-plus')))j3PopClose(); }
function j3PopKey(e){ if(e.key==='Escape'){ e.preventDefault(); j3PopClose(); } }
function j3PopFind(){
 var pp=JR3.pop; if(!pp)return null;
 var card=j3Today().filter(function(c){return c.text===pp.text;})[0]; if(!card)return null;
 var marks=j3Eff(card), m=marks.filter(function(x){return x.key===pp.key;})[0]||null;
 return {card:card,mark:m}; }
function j3PopHtml(f){
 var m=f.mark||{charge:'',score:null,subject:'',key:JR3.pop.key};
 var o='<div class="j3-pl">Feeling</div><div class="j3-chips">';
 J3_FEEL.forEach(function(x){ o+='<button type="button" class="j3-ch'+(m.charge===x[0]?' on':'')+'" data-f="'+x[0]+'" aria-pressed="'+(m.charge===x[0])+'">'+esc(x[1])+'</button>'; });
 o+='</div><div class="j3-pl">How much</div><div class="j3-nums" role="group" aria-label="How much, 0 to 10">';
 for(var i=0;i<=10;i++)o+='<button type="button" class="j3-nb'+(m.score===i?' on':'')+'" data-n="'+i+'" aria-pressed="'+(m.score===i)+'">'+i+'</button>';
 o+='</div><div class="j3-pl">About</div><input type="text" class="j3-ab" maxlength="160" autocomplete="off" aria-label="About" value="'+esc(m.subject||'')+'">';
 return o;}
function j3PopOpen(card,key,anchor){
 j3PopClose();
 JR3.pop={text:card.text,key:key};
 var f=j3PopFind(); if(!f)return;
 var el=document.createElement('div'); el.id='j3pop'; el.className='j3-pop'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','Mark');
 el.innerHTML=j3PopHtml(f);
 document.body.appendChild(el);
 var r=anchor.getBoundingClientRect(), W=window.innerWidth, H=window.innerHeight, w=el.offsetWidth, h=el.offsetHeight;
 var col=document.getElementById('rpanel'), cr=col?col.getBoundingClientRect():{left:0,right:W};
 var x=Math.max(Math.max(12,cr.left+8),Math.min(Math.min(W-w-12,cr.right-w-8),r.left)), y=r.bottom+8; if(y+h>H-12)y=Math.max(12,r.top-h-8);
 el.style.left=x+'px'; el.style.top=y+'px';
 el.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('.j3-ch'), nb=e.target.closest&&e.target.closest('.j3-nb');
  var pp=JR3.pop; if(!pp)return;
  if(c){ j3EdSet(pp.text,pp.key,'charge',c.getAttribute('data-f')); j3PopRefresh(false); }
  else if(nb){ var v=+nb.getAttribute('data-n'), cur=j3PopFind(), was=cur&&cur.mark&&cur.mark.score;
   j3EdSet(pp.text,pp.key,'score',was===v?null:v); j3PopRefresh(false); } });
 el.querySelector('.j3-ab').addEventListener('input',function(){
  var pp=JR3.pop; if(!pp)return;
  if(pp.key==='h'&&!(j3Ed(pp.text,'h')||{}).charge)return;
  j3EdSet(pp.text,pp.key,'subject',this.value); j3PopRefresh(true); });
 document.addEventListener('mousedown',j3PopOut,true); document.addEventListener('keydown',j3PopKey,true);
 var ch=el.querySelector('.j3-ch.on')||el.querySelector('.j3-ch'); if(ch)ch.focus(); }
/* a change repaints the cards, and the pop-up's own rows follow it, keeping the About box's caret where it was */
function j3PopRefresh(keepAbout){
 if(typeof stListPaint==='function')stListPaint();
 j3RailRefresh();
 var el=document.getElementById('j3pop'), f=j3PopFind(); if(!el)return;
 if(!f||(!f.mark&&JR3.pop.key!=='h')){ j3PopClose(); return; }
 var m=f.mark||{charge:'',score:null};
 el.querySelectorAll('.j3-ch').forEach(function(b){ var on=b.getAttribute('data-f')===m.charge; b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on)); });
 el.querySelectorAll('.j3-nb').forEach(function(b){ var on=+b.getAttribute('data-n')===m.score&&m.score!=null; b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on)); });
 var ab=el.querySelector('.j3-ab'); if(ab&&!keepAbout)ab.value=m.subject||''; }
/* the rail's pills follow the captures, so any repaint of the plate repaints them */
function j3RailRefresh(){ if(typeof stDashLeft==='function'&&document.getElementById('stleft')&&STV.dash)stDashLeft(); }
/* THROWING ONE OUT. On a person's own page the sentence leaves the entry, so what is not banked is
   exactly what is left on the page; on an example, which cannot be banked, it leaves the list. */
function j3Throw(id){
 var p=j3Captures().filter(function(x){return x.id===id;})[0]; if(!p)return;
 if(p.src.real){
  var t=ST_TEXT, a=p.s, b=p.e;
  while(b<t.length&&/[ \t]/.test(t.charAt(b)))b++;
  ST_TEXT=(t.slice(0,a)+t.slice(b)).replace(/[ \t]+\n/g,'\n').replace(/^\s+/,'');
  var ta=document.getElementById('sttext'); if(ta)ta.value=ST_TEXT;
  ST_PARSED=ST_TEXT.trim()?parseStory(ST_TEXT):null;
  if(window.UniCloud&&UniCloud.onStoryText)UniCloud.onStoryText(ST_TEXT);
  stRefresh();
 } else { JR3.out[id]=true; J3_CNT=null; stListPaint(); j3RailRefresh(); }}
/* ONE LINE, ADDED TO THE PAGE. Enter (or the button) puts the line at the end of the entry and reads
   it the way typing it into the page would. */
function j3AddLine(v){
 v=String(v||'').trim(); if(!v)return false;
 if(typeof showRefuse==='function'&&showRefuse('story'))return false;
 ST_TEXT=(ST_TEXT&&ST_TEXT.trim()?ST_TEXT.replace(/\s+$/,'')+' ':'')+v;
 var ta=document.getElementById('sttext'); if(ta)ta.value=ST_TEXT;
 ST_PARSED=parseStory(ST_TEXT);
 if(window.UniCloud&&UniCloud.onStoryText)UniCloud.onStoryText(ST_TEXT);
 stRefresh();
 if(ta){ta.scrollTop=ta.scrollHeight; var hl=document.getElementById('sthl'); if(hl)hl.scrollTop=ta.scrollTop;}
 return true;}
/* A LINE THAT IS A REQUEST IS CQ'S, the same door the page's own box asks (hubTypedAsk, ui/hub.js) */
function j3Send(v){
 if(!(typeof hubTypedAsk==='function'&&hubTypedAsk(v)))return j3AddLine(v);
 /* the answer stands above the line and pushes it, and on a phone it pushed the line, the yes and the no
    off the foot of the screen */
 requestAnimationFrame(function(){ var i=document.getElementById('j3line'); if(!i)return;
  var r=i.getBoundingClientRect(); if(r.bottom>innerHeight-96||r.top<0)i.scrollIntoView({block:'center'}); });
 return true; }
function j3Wire(){
 var host=document.getElementById('j3host');
 if(host&&!host.dataset.on){ host.dataset.on='1';
  host.addEventListener('click',function(e){
   var t=e.target&&e.target.closest?e.target:null; if(!t)return;
   var sm=t.closest('.j3-sv>summary'); if(sm){ JR3.svOpen=!sm.parentNode.open; return; }
   var del=t.closest('[data-j3del]'); if(del){
    var x=j3SavedList()[+del.getAttribute('data-j3del')]; JR3.ask=JR3.ask===x?null:x; stListPaint(); return; }
   var yes=t.closest('[data-j3yes]'); if(yes){ j3Delete(+yes.getAttribute('data-j3yes')); return; }
   if(t.closest('[data-j3no]')){ JR3.ask=null; stListPaint(); return; }
   if(t.closest('[data-j3back]')){ j3PutBack(); return; }
   var k=t.closest('.j3-kill');
   if(k){
    var cap=k.closest('.j3-card'); if(!cap)return;
    var id=cap.getAttribute('data-j3'); cap.classList.add('gone'); j3PopClose();
    setTimeout(function(){j3Throw(id);},230); return; }
   var w=t.closest('.j3-w,.j3-fc,.j3-plus'); if(w){
    var cd=w.closest('.j3-card'); if(!cd)return;
    var pid=cd.getAttribute('data-j3'), card=j3Today().filter(function(c){return c.id===pid;})[0]; if(!card)return;
    j3PopOpen(card,w.getAttribute('data-mk'),w); return; }
   if(t.closest('#j3gen')){ j3Generate(); } });
  host.addEventListener('keydown',function(e){
   if(e.key!=='Enter'&&e.key!==' ')return;
   var k=e.target&&e.target.closest?e.target.closest('.j3-kill,.j3-w,.j3-fc,.j3-plus'):null; if(!k)return;
   e.preventDefault(); k.click();}); }
 var inp=document.getElementById('j3line');
 if(inp){
  inp.value=JR3.line||'';
  inp.oninput=function(){mjLineKeep(inp.value);};
  inp.onkeydown=function(e){
   if(e.key==='Enter'&&!e.isComposing){ e.preventDefault(); if(j3Send(inp.value)){inp.value='';mjLineKeep('');} } };}
 var go=document.getElementById('j3go');
 if(go)go.onclick=function(){var i=document.getElementById('j3line'); if(i&&j3Send(i.value)){i.value='';mjLineKeep('');i.focus();}};
 var mic=document.getElementById('j3mic');
 if(mic)mic.onclick=function(){ if(typeof stMic==='function')stMic(); };
 var tk=document.getElementById('j3talk');
 if(tk)tk.onclick=function(){ if(STV.typed&&typeof stType==='function')stType(); else if(typeof stMic==='function')stMic(); };}
/* the imprints card lives in the right plate on this page, so it is moved there after each draw of
   the flow and put back out of the plate before the next one */
function j3Unmount(){ var h=document.getElementById('j3host'); if(h&&h.firstChild)h.innerHTML=''; }
function j3Mount(){
 var h=document.getElementById('j3host'), c=document.querySelector('#story .st-colb');
 if(!h||!c)return;
 h.innerHTML=''; 
 var hd=document.createElement('div'); hd.className='j3-hd';
 hd.innerHTML='<span>Today</span>';
 /* the keyboard stands here, beside Add to bank, and not by CQ, 25 December: pressed, the whole panel is one
    writing page (body.mjwrite, ui/discovermerge.js): the lines, and a box at the foot */
 var acts=document.createElement('span'); acts.className='mj-acts';
 var key=document.querySelector('#stjr #sttype'), bank=c.querySelector('#stapply');
 if(key)acts.appendChild(key);
 if(bank)acts.appendChild(bank);
 hd.appendChild(acts);
 JR3.line=mjLineGet()||'';
 h.appendChild(hd); h.appendChild(j3TypeBox()); h.appendChild(c);
 if(STV.typed){var v=document.createElement('div'); v.id='mjver'; h.appendChild(v); h.appendChild(mjBar()); mjVerPaint();} else mjDictCut();
 j3Wire(); }
/* TYPING IS IN THE CENTRE, 25 December, so the circle beside it never moves: the box the keyboard opens and the
   one line to write on are moved here out of CQ's column, and the line stands whether the keyboard is open or not. */
function j3TypeBox(){
 var t=document.createElement('div'); t.id='mjtype';
 var jr=document.getElementById('stjr');
 if(jr)jr.querySelectorAll('.j3-q,.st-ed,.j3-in').forEach(function(x){t.appendChild(x);});
 if(!t.querySelector('.j3-in')&&!showOnly())t.insertAdjacentHTML('beforeend','<div class="j3-in"><input id="j3line" type="text" autocomplete="off" enterkeyhint="send" placeholder="Write a line and press Enter" aria-label="Write a line and press Enter">'
  +'<button type="button" class="j3-b go" id="j3go" aria-label="Add it to your journal" title="Add it to your journal (Enter)."><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 5v7a3 3 0 01-3 3H5"/><path d="M9 11l-4 4 4 4"/></svg></button></div>');
 return t; }
/* the rail's fold: a section's heading shuts and opens it */
addEventListener('click',function(e){
 var h=e.target&&e.target.closest?e.target.closest('#stleft h2.rblk'):null; if(!h)return;
 var sec=h.closest('section'); if(!sec)return;
 var shut=!sec.classList.contains('j3shut'); sec.classList.toggle('j3shut',shut);
 JR3.fold[sec.id]=shut; h.setAttribute('aria-expanded',String(!shut)); });

/* the rail's headings carry their fold: a chevron, and the section shut or open as the person left it. */
var J3_CHEV='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8A827A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
/* a heading a finger presses is a finger tall, 25 December: they were 22 */
function j3PhoneCss(){
 if(document.getElementById('j3-phone-css'))return;
 var s=document.createElement('style'); s.id='j3-phone-css';
 s.textContent='@media(max-width:900px){body.tab-story.st-full #stleft h2.rblk{min-height:44px;margin:0}}';
 document.head.appendChild(s);}
function j3RailDress(h){
 j3PhoneCss();
 h.querySelectorAll('section.st-en').forEach(function(sec){
  var hd=sec.querySelector('h2.rblk'); if(!hd)return;
  var shut=!!JR3.fold[sec.id]; sec.classList.toggle('j3shut',shut);
  hd.setAttribute('role','button'); hd.setAttribute('tabindex','0'); hd.setAttribute('aria-expanded',String(!shut));
  hd.innerHTML=hd.textContent+'<span class="j3-cv">'+J3_CHEV+'</span>';});}
