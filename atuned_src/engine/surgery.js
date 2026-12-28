/* ============================================================
   THE SURGERY, 25 December. His words: the formula is "triangulating where
   in your body the SQ is weighted down, which chakra, what the address is,
   the harmonic tone using the hertz ... super detailed surgery, and I don't
   feel the software is representing that right now."

   surgeryRead is one read for one address, the heaviest carrying one unless
   another is named. surgeryLayers is what CQ says of it, one layer at a time.
   Both take the record and a reading of it (the host hands the plan's view,
   computeSeen), store nothing and change nothing.

   NO LINK IS MADE HERE. Every row is one the engine already holds: the
   address table (nerve, seat), seatHz, nerveStateOf, the chain compute()
   built, maskRing's seats, ARCH's seat for an archetype already theirs,
   ARCHDOM, rootOverlap for the birth date, and their own two avatar answers.
   A thing the record has no row for is null, and nothing is said of it.
   psychopathy is its own list in compute() and is never read here: it is a
   clinical word.

   TRUE INTENTION IS WHO THEY WANT TO BECOME, ruled by the owner 25 December.
   Where they said it, the read opens from their words and what is held is
   what stands between them and it. Where they did not, nothing is said.

   src says where a row comes from: 'story' the charge there was put by
   their own words, 'answers' by what they answered, 'app' worked out from
   the tables. No browser. hostfree.py holds it.
   ============================================================ */
var SURG_PLACE={'Root':'in your pelvis','Sacral':'in your lower belly','Solar':'in your upper belly','Heart':'in your chest',
 'Throat':'in your throat','3rd Eye':'in your forehead','Crown':'at the top of your head',
 'Field-Above':'just above your head','Field-Below':'just under your feet'};
var SURG_CHAKRA={'Root':'root','Sacral':'sacral','Solar':'solar plexus','Heart':'heart','Throat':'throat','3rd Eye':'third eye','Crown':'crown'};
var SURG_FEEL={Sad:'sadness'};
var SURG_QUOTE_MAX=140;
function surgRow(v,src){return v===null||v===undefined||v===''?null:{v:v,src:src};}
function surgName(nm){return String(nm==null?'':nm).replace(/\s*\([^)]*\)/g,'').replace(/^the\s+/i,'').trim();}
function surgList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* their own sentence, on one line, with no quote marks of its own */
function surgQuote(t){
 var s=String(t==null?'':t).replace(/["\u201c\u201d]/g,'').replace(/\s+/g,' ').trim().replace(/[.!?;,: ]+$/,'');
 if(s.length<=SURG_QUOTE_MAX)return s;
 s=s.slice(0,SURG_QUOTE_MAX+1); return s.slice(0,Math.max(s.lastIndexOf(' '),0));}
/* did their own words put charge at this address? An entry that kept what it
   moved is read off that, an older one is parsed again (parseStory is pure) */
function surgSaid(p,n){
 var es=(p&&p.story&&p.story.entries)||[];
 return es.some(function(e){
  var m=e&&e.moved;
  if(m)return !!((m.c&&m.c[n.cf]>0)||(m.a&&m.a[n.i]>0));
  return !!(e&&e.text)&&parseStory(e.text).imprints.some(function(x){return x.fetter===n.cf;});});}
function surgeryRead(p,r,at){
 if(!r||r.unread)return null;
 var L=(r.carrying||[]).filter(function(n){return n.cf;});
 var n=at===undefined||at===null?L[0]:L.filter(function(x){return x.i===at;})[0];
 if(!n)return null;
 var src=surgSaid(p,n)?'story':'answers', seat=FIELD_SEAT[n.b]||n.b;
 var has=function(x,part){return (x.parts||[]).indexOf(part)>=0;};
 var sab=(r.sabs||[]).filter(function(s){return !s.over&&!s.unnamed&&has(s,n);})[0]||null;
 var cx=sab?(r.cxs||[]).filter(function(c){return !c.over&&has(c,sab);})[0]||null:null;
 var hy=cx?(r.hys||[]).filter(function(h){return !h.over&&has(h,cx);})[0]||null:null;
 var sup=hy?(r.sups||[]).filter(function(s){return has(s,hy);})[0]||null:null;
 var mask=(r.maskRing||[]).filter(function(m){return m.w>0&&m.bands.indexOf(seat)>=0;})
  .sort(function(a,b){return b.w-a.w;})[0]||null;
 /* an archetype is theirs when they answered for it or picked it: the pair
    every record is born with is not (sumStackRead, ui/sumtalk.js) */
 var theirs=archSelfOn()||!!(p&&p.archSeed)||String(S.arcs||[])!=='0,1';
 var arc=theirs?archMine().map(function(i){return ARCH[i];}).filter(function(a){return a&&a.b===seat;})[0]||null:null;
 var dom=arc?archDomainOf(arc.nm):null;
 var birth=null, bn=bornAsBirth(p), sp=bn?spiritualOf(bn):null;
 if(sp){var o=rootOverlap(sp,numerologyOf(p.name,p)), a=o&&o.agree&&o.agree[0];
  if(a)birth=String(a.t).toLowerCase();}
 var av=(p&&p.avatar)||{}, hz=seatHz(seat);
 /* the law their last few stories show, if one does (engine/lawsee.js) */
 var told=((p&&p.story&&p.story.entries)||[]).slice(-3).map(function(e){return (e&&e.text)||'';}), lc=lawSee(told);
 return {i:n.i, src:src,
  law:lc?{v:lc,src:'story',say:lawSay(lc,told)}:null,
  becoming:surgRow(surgQuote(av.description||av.name||av.title),'answers'),
  holding:surgRow(surgQuote(av.shedDescription||av.shedName),'answers'),
  pattern:surgRow(surgName(n.k).toLowerCase(),src),
  feeling:surgRow((SURG_FEEL[n.cf]||String(n.cf)).toLowerCase(),src),
  place:surgRow(SURG_PLACE[n.b],src),
  chakra:surgRow(SURG_CHAKRA[seat],'app'),
  nerve:surgRow(n.n,'app'),
  state:surgRow(nodeStateOf(n.sq).nm,src),
  load:surgRow(Math.round(weightShown(n.sq)*10),src),
  toneHz:surgRow(typeof hz==='number'&&isFinite(hz)?hz:null,'app'),
  saboteur:surgRow(sab&&surgName(sab.nm),src),
  complex:surgRow(cx&&surgList(cx.parts.map(function(s){return surgName(s.nm);})),'app'),
  hyper:surgRow(hy&&hy.nm,'app'),
  supercomplex:surgRow(sup&&surgList(sup.parts.map(function(h){return h.nm;})),'app'),
  mask:surgRow(mask&&mask.nm,'app'),
  archetype:surgRow(arc&&arc.nm,'answers'),
  domain:surgRow(dom&&dom.nm,'app'),
  birth:surgRow(birth,'app')};}
/* where their own part of it came from, said with it */
function surgFrom(src){return src==='story'?'This comes from your own words.':'This comes from your answers, not from a story yet.';}
/* a line carrying their words is used only if the line check passes it;
   otherwise the same line goes without them, never a held one */
function surgKeep(lead,line){
 return lead&&srcVetLine(lead+line,{kind:'reading'}).ok?lead+line:line;}
function surgFirst(x){
 return surgKeep(x.becoming?'You want to become: \u201c'+x.becoming.v+'\u201d. Here is what stands in the way, as the map has it. ':'',
  'The map puts your heaviest weight '+x.place.v+(x.chakra?', at the '+x.chakra.v+' chakra':'')+
  '. The pattern there is '+x.pattern.v+(x.pattern.v===x.feeling.v?'':', about '+x.feeling.v)+'. It is '+x.state.v+(x.load&&x.load.v?', around '+x.load.v+' percent':'')+'. '+surgFrom(x.src)+' Does that fit?');}
function surgTone(x){return x&&x.toneHz?'The tone the app ties to the '+x.chakra.v+' chakra is '+x.toneHz.v+' hertz.':'';}
/* one layer to a "go deeper", nothing for a row the record does not have */
function surgeryLayers(x){
 if(!x)return [];
 var out=[];
 out.push({k:'nerve',say:(x.nerve?'On the map that spot sits on the '+x.nerve.v+'. It shows as '+x.state.v+'.':'On the map that spot shows as '+x.state.v+'.')+' Does that match what you notice?'});
 if(x.toneHz)out.push({k:'tone',say:surgTone(x)});
 if(x.saboteur)out.push({k:'saboteur',say:'The map shows a saboteur there, the '+x.saboteur.v+'. A saboteur is a habit that steps in and reacts for you. Does that sound like you?'});
 if(x.complex)out.push({k:'complex',say:'It shows two saboteurs working together there: '+x.complex.v+'. Do you notice that?'});
 /* a wider pattern the book files under an illness name is said as what it does (engine/illsay.js) */
 if(x.hyper)out.push({k:'hyper',say:illFind(x.hyper.v).length?'The map files that under a wider habit, '+illNames([x.hyper.v])[0]+'. Does that fit?':'The map files that under a wider pattern it names '+x.hyper.v+'. Does that word fit?'});
 if(x.supercomplex)out.push({k:'super',say:'Above that it shows two wider patterns joined, '+illPlain(x.supercomplex.v).replace(/^./,function(c){return illFind(x.supercomplex.v).length?c.toLowerCase():c;})+'. Does that ring true?'});
 if(x.mask)out.push({k:'mask',say:'The map puts the '+x.mask.v+' mask over that part of you. A mask is a way of acting you put on. Does it ring true?'});
 if(x.archetype)out.push({k:'archetype',say:'Your '+x.archetype.v+' archetype, a character you act from, sits at that same chakra.'+(x.domain?' The app ties it to '+x.domain.v+'.':'')+' Does that connect for you?'});
 /* the fourth layer: a plain observation where their words hold one, and one
    question out of a law that is not named (25 December) */
 if(x.law)out.push({k:'law',law:x.law.v,say:x.law.say});
 if(x.birth)out.push({k:'birth',say:'Your birth date adds one thing. Old systems that read it meet on '+x.birth.v+'. That is their claim, and nothing in your body was measured for it.'});
 if(x.holding){var q='Is this spot part of it?', s=surgKeep('You said this holds you back: \u201c'+x.holding.v+'\u201d. ',q);
  if(s!==q)out.push({k:'holding',say:s});}
 out.push({k:'end',say:'That is all the map holds on that spot. Which parts of it fit you?'});
 return out;}
/* WHAT ARE MY SABOTEURS. The loudest few, and the address under the loudest,
   so that "go deeper" goes down there. */
function surgerySabs(p,r){
 if(!r||r.unread)return {say:'Nothing has been entered yet, so the map shows no saboteur.',at:null,names:[]};
 if((r.locked||[]).indexOf('sab')>=0)return {say:'Saboteurs are not open on your plan, so none is read out.',at:null,names:[]};
 var L=(r.sabs||[]).filter(function(s){return !s.over&&!s.unnamed;}), top=L.slice(0,3), names=top.map(function(s){return surgName(s.nm);});
 if(!top.length)return {say:'The map shows no named saboteur running on your record right now.',at:null,names:[]};
 var n=(top[0].parts||[]).filter(function(x){return x.cf;}).slice().sort(function(a,b){return b.sq-a.sq;})[0]||null;
 var x=n?surgeryRead(p,r,n.i):null;
 return {say:'The map shows '+(names.length>1?'these saboteurs: '+surgList(names):'one saboteur, the '+names[0])+'.'+
   (x?' The loudest one sits '+x.place.v+(x.chakra?', at the '+x.chakra.v+' chakra':'')+'. '+surgFrom(x.src):'')+
   ' A saboteur is a habit that steps in and reacts for you. '+(names.length>1?'Do any of those sound':'Does that sound')+' like you?',
  at:n?n.i:null, names:names};}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{surgeryRead:surgeryRead,surgeryLayers:surgeryLayers,surgerySabs:surgerySabs,surgFirst:surgFirst,surgTone:surgTone});
