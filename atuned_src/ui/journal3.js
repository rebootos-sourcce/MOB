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
var JR3={out:{},cache:{},fold:{'st-integrity':true},line:''};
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
/* one sentence read alone. Cached by its text, because every keystroke repaints the plate. */
function j3Read(sent){
 if(JR3.cache[sent])return JR3.cache[sent];
 var out={ok:false}, pr=null, mk=[];
 try{ pr=parseStory(sent); mk=marksOf(sent,pr)||[]; }catch(e){ mk=[]; }
 mk=mk.filter(function(m){return m&&m.seat&&!m.neg&&!m.other&&!m.unclear&&m.e>m.s;});
 if(mk.length){
  var top=mk.slice().sort(function(a,b){return (b.amt||0)-(a.amt||0);})[0];
  var emo=top.charge&&typeof CHG2FET!=='undefined'?CHG2FET[top.charge]:(top.fet||null);
  var words=[], seen={};
  mk.slice().sort(function(a,b){return (b.amt||0)-(a.amt||0);}).forEach(function(m){
   var w=sent.slice(m.s,m.e).trim(), k=w.toLowerCase();
   if(w&&!seen[k]){seen[k]=1;words.push(w);}});
  var gates={}, laws={}, pats={};
  try{ if(typeof verpScan==='function'){var vs=verpScan(sent); Object.keys(vs.hits||{}).forEach(function(k){if(vs.hits[k]>0)gates[k]=1;});} }catch(e){}
  try{ if(typeof sniffLaws==='function')sniffLaws(sent).forEach(function(x){laws[x.law]=1;}); }catch(e){}
  mk.forEach(function(m){ if(m.originCat)pats[m.originCat]=1; });
  var seats={}; mk.forEach(function(m){seats[m.bn]=1;});
  out={ok:true, band:top.bn, emo:emo, words:words, cap:j3Cap(words[0]), tags:j3Tags(sent),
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
/* THE PLATE. Paints the list into the imprints box (#stimps), through stListPaint. */
function j3Plate(hd,box){
 var caps=j3Captures(); J3_CNT=j3Counts(caps);
 hd.textContent='';
 if(!caps.length){
  box.innerHTML='<p class="j3-none">'+(showOnly()?'Nothing written on this example.':'What you write or say is gathered here before it is banked.')+'</p>';
  ST_SEEN={}; return; }
 var o='', day=null, seen={};
 caps.sort(function(a,b){return a.ago-b.ago;});
 caps.forEach(function(p){
  var dn=j3DayName(p.ago);
  if(dn!==day){ o+='<div class="j3-day">'+esc(dn)+'</div>'; day=dn; }
  var col=j3Col(p.r.band), emo=p.r.emo, ic=j3Ic(emo&&JR3_IC[emo]?emo:p.r.band,19), isNew=!ST_SEEN[p.id]; seen[p.id]=1;
  var tip=(emo?emo+', held in the '+p.r.band:'Held in the '+p.r.band)+'. CQ heard it in: \u201C'+p.text+'\u201D';
  o+='<div class="j3-cap'+(isNew?' new':'')+'" data-j3="'+esc(p.id)+'" title="'+esc(tip)+'">'
   +'<div class="j3-chip'+(j3Light(p.r.band)?' lt':'')+'" style="background:'+col+'">'
   +'<span class="j3-dk">'+ic+'</span><span class="j3-ph">'+esc(p.r.cap)+'</span>'
   +'<span class="j3-kill" role="button" tabindex="0" aria-label="Throw out: '+esc(p.r.cap)+'" title="Throw it out. It will not be banked.">'+J3_CLOSE+'</span></div>'
   +(p.r.tags.length?'<div class="j3-meta">'+p.r.tags.map(function(t){
     return '<span class="j3-tag" title="What it is about: '+esc(t)+'.">'+esc(t)+'</span>';}).join('')+'</div>':'')
   +'</div>';});
 ST_SEEN=seen; box.innerHTML=o;}
/* THE STORY-CAPTURE COLUMN (restored 21 December). Each sentence the sniffer caught, as the person wrote or said it,
   and under it where it files: the same capsule the Imprints plate shows, in the plate's colour and label, and its
   tags. Read off j3Captures, the one list the plate and the rail's counts are read from, so nothing here is typed. */
function j3Story(){
 var b=document.getElementById('j3cbody'); if(!b)return;
 var caps=j3Captures().sort(function(a,b2){return a.ago-b2.ago;});
 if(!caps.length){ b.innerHTML='<p class="j3-none">Nothing said yet.</p>'; return; }
 var o='', day=null;
 caps.forEach(function(p){
  var dn=j3DayName(p.ago);
  if(dn!==day){ o+='<div class="j3-day">'+esc(dn)+'</div>'; day=dn; }
  var col=j3Col(p.r.band), emo=p.r.emo, ic=j3Ic(emo&&JR3_IC[emo]?emo:p.r.band,19);
  o+='<div class="j3-sent" data-j3s="'+esc(p.id)+'"><p class="j3-st">'+esc(p.text)+'</p>'
   +'<div class="j3-chip'+(j3Light(p.r.band)?' lt':'')+'" style="background:'+col+'"><span class="j3-dk">'+ic+'</span><span class="j3-ph">'+esc(p.r.cap)+'</span></div>'
   +(p.r.tags.length?'<div class="j3-meta">'+p.r.tags.map(function(t){return '<span class="j3-tag">'+esc(t)+'</span>';}).join('')+'</div>':'')
   +'</div>';});
 b.innerHTML=o;}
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
function j3Wire(){
 var host=document.getElementById('j3host');
 if(host&&!host.dataset.on){ host.dataset.on='1';
  host.addEventListener('click',function(e){
   var k=e.target&&e.target.closest?e.target.closest('.j3-kill'):null; if(!k)return;
   var cap=k.closest('.j3-cap'); if(!cap)return;
   var id=cap.getAttribute('data-j3'); cap.classList.add('gone');
   setTimeout(function(){j3Throw(id);},230);});
  host.addEventListener('keydown',function(e){
   if(e.key!=='Enter'&&e.key!==' ')return;
   var k=e.target&&e.target.closest?e.target.closest('.j3-kill'):null; if(!k)return;
   e.preventDefault(); k.click();}); }
 var inp=document.getElementById('j3line');
 if(inp){
  inp.value=JR3.line||'';
  inp.oninput=function(){JR3.line=inp.value;};
  inp.onkeydown=function(e){
   if(e.key==='Enter'&&!e.isComposing){ e.preventDefault(); if(j3AddLine(inp.value)){inp.value='';JR3.line='';} } };}
 var go=document.getElementById('j3go');
 if(go)go.onclick=function(){var i=document.getElementById('j3line'); if(i&&j3AddLine(i.value)){i.value='';JR3.line='';i.focus();}};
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
 hd.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#9A5BA8" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="7.5" cy="7" r="2.6"/><circle cx="16.5" cy="7" r="2.6"/><circle cx="12" cy="16" r="2.6"/></svg><span>Imprints</span>';
 h.appendChild(hd); h.appendChild(c); j3Wire(); }
/* the rail's fold: a section's heading shuts and opens it */
addEventListener('click',function(e){
 var h=e.target&&e.target.closest?e.target.closest('#stleft h2.rblk'):null; if(!h)return;
 var sec=h.closest('section'); if(!sec)return;
 var shut=!sec.classList.contains('j3shut'); sec.classList.toggle('j3shut',shut);
 JR3.fold[sec.id]=shut; h.setAttribute('aria-expanded',String(!shut)); });

/* the rail's headings carry their fold: a chevron, and the section shut or open as the person left it. */
var J3_CHEV='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8A827A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function j3RailDress(h){
 h.querySelectorAll('section.st-en').forEach(function(sec){
  var hd=sec.querySelector('h2.rblk'); if(!hd)return;
  var shut=!!JR3.fold[sec.id]; sec.classList.toggle('j3shut',shut);
  hd.setAttribute('role','button'); hd.setAttribute('tabindex','0'); hd.setAttribute('aria-expanded',String(!shut));
  hd.innerHTML=hd.textContent+'<span class="j3-cv">'+J3_CHEV+'</span>';});}
