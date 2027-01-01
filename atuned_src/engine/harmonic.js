/* ============================================================
   THE AVATAR HARMONIC SIGNATURE, AVF-07, 5 December. Stage 2b of the Avatar
   build. The headless half; the Harmonics screen that prints it is Stage 3
   (AVF-16), and nothing here draws or sounds.

   The handshake of 3 December, section 3: "One deterministic package:
   seven-anchor harmonic spectrum + representative composite frequency in
   Hz + reproducible geometric fingerprint. Use canonical FLOWSEAT and
   releaseRegister via sonifyRegister and sonifyGroup rather than
   introducing new base frequencies ... No arbitrary fallback or claim of
   biological frequency."

   THE INPUT IS SEVEN CLEAR SHARES, sc, in FLOWSEAT order, Crown first: for
   each point, one less the mean canonical sq/10 over that point's somatic
   addresses, which is seatRows' own open (engine/compute.js). Clear and not
   held, so the signature is of the light that shows through, the same
   reading the Avatar is built around: a point fully released sounds at its
   whole level and a loaded one is quieter.

   THE FREQUENCIES COME ONLY THROUGH sonifyRegister'S CHAKRA KIND
   (engine/sonification.js), which reads FLOWSEAT's seat anchor and nothing
   else. That kind does not care whether a release runs Linear or Harmonic,
   so the signature cannot move when that setting does. The four field
   anchors are never inputs: they are not one of the seven seats and carry no
   charge of their own, so there is no clear share to read for them. They do
   each have a register tone now (174 to 1185 Hz, the scale continued past Root
   and Crown), which is not the reason they are left out; sc has seven places
   by construction.

   POWER, CENTROID, FINGERPRINT. Power is the clear share squared. The
   composite is the power weighted mean of the seven anchors, to a hundredth
   of a hertz. The fingerprint is the canonical string 'AHS1|q1000|' and the
   seven powers as thousandths of their total, rounded by largest remainder
   so the seven always sum to exactly 1000, and id is that string's SHA-256.
   It names a modeled sound state. Two people can share one, and it is never
   an identity.

   NULL IS NOT MEASURED, never a default. ahsOf answers null for a malformed
   sc or a zero total, and ahsNow answers null for an unread reading, which
   is what a blank profile is: every point of a blank field is fully clear,
   and printing the plain mean of the seven anchors, 648 Hz, for someone who
   has entered nothing would be a number about nobody.

   ON EVERY HISTORY ROW. snapshot() (engine/schema.js) writes sc beside the
   twenty one, the snapLaws precedent, so a past reading replays the
   signature it had and never the one it has now. A row without sc was
   written before this and reads as not recorded; nothing back fills it.

   HOST FREE. The SHA-256 below is the plain arithmetic, because the
   browser's digest is asynchronous and a host API besides. It is held to
   the standard's own vectors in tests/engine.js before anything trusts it.
   ============================================================ */
var AHS_ALG=1, AHS_Q=1000;

var AHS_K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
 0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
 0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
 0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
 0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
 0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
 0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
 0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
/* SHA-256, FIPS 180-4, over the string's UTF-8 bytes, as lowercase hex */
function ahsSha256(str){
 var b=[], s=String(str), i, c;
 for(i=0;i<s.length;i++){
  c=s.charCodeAt(i);
  if(c>=0xd800&&c<0xdc00&&i+1<s.length){c=0x10000+((c-0xd800)<<10)+(s.charCodeAt(++i)-0xdc00);}
  if(c<0x80)b.push(c);
  else if(c<0x800)b.push(0xc0|c>>6,0x80|c&63);
  else if(c<0x10000)b.push(0xe0|c>>12,0x80|c>>6&63,0x80|c&63);
  else b.push(0xf0|c>>18,0x80|c>>12&63,0x80|c>>6&63,0x80|c&63);}
 var n=b.length; b.push(0x80); while(b.length%64!==56)b.push(0);
 var hi=Math.floor(n/0x20000000), lo=(n*8)>>>0;
 b.push(hi>>>24&255,hi>>>16&255,hi>>>8&255,hi&255,lo>>>24&255,lo>>>16&255,lo>>>8&255,lo&255);
 var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19], w=new Array(64);
 var r=function(x,k){return (x>>>k)|(x<<(32-k));};
 for(var o=0;o<b.length;o+=64){
  for(i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
  for(i=16;i<64;i++){
   var s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3), s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);
   w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
  var A=H[0],B=H[1],C=H[2],D=H[3],E=H[4],F=H[5],G=H[6],K=H[7];
  for(i=0;i<64;i++){
   var t1=(K+(r(E,6)^r(E,11)^r(E,25))+((E&F)^(~E&G))+AHS_K[i]+w[i])|0;
   var t2=((r(A,2)^r(A,13)^r(A,22))+((A&B)^(A&C)^(B&C)))|0;
   K=G; G=F; F=E; E=(D+t1)|0; D=C; C=B; B=A; A=(t1+t2)|0;}
  H[0]=(H[0]+A)|0; H[1]=(H[1]+B)|0; H[2]=(H[2]+C)|0; H[3]=(H[3]+D)|0;
  H[4]=(H[4]+E)|0; H[5]=(H[5]+F)|0; H[6]=(H[6]+G)|0; H[7]=(H[7]+K)|0;}
 return H.map(function(x){return ('00000000'+(x>>>0).toString(16)).slice(-8);}).join('');}

/* thousandths of a total that sum to exactly q: floor each, then hand the
   remainder out one at a time to the largest fractions, the earlier place
   first on a tie, so the same powers give the same integers in any engine */
function ahsLargestRemainder(P,tot,q){
 var raw=P.map(function(p){return p/tot*q;}), out=raw.map(Math.floor);
 var left=q-out.reduce(function(a,v){return a+v;},0);
 raw.map(function(v,i){return {i:i, f:v-Math.floor(v)};})
  .sort(function(a,b){return b.f-a.f||a.i-b.i;})
  .slice(0,left).forEach(function(x){out[x.i]++;});
 return out;}

/* THE PACKAGE, from seven clear shares. null when sc is not seven numbers
   from 0 to 1, or when every one is 0. */
function ahsOf(sc){
 if(!Array.isArray(sc)||sc.length!==FLOWSEAT.length)return null;
 if(!sc.every(function(v){return typeof v==='number'&&isFinite(v)&&v>=0&&v<=1;}))return null;
 var comps=FLOWSEAT.map(function(f,i){
  var reg=sonifyRegister({kind:'chakra',id:f.k},'harmonic');
  return {k:f.k, hz:reg?reg.hz:null, sc:sc[i], p:sc[i]*sc[i]};});
 if(comps.some(function(c){return typeof c.hz!=='number'||!isFinite(c.hz);}))return null;
 var tot=0, fp=0;
 comps.forEach(function(c){tot+=c.p; fp+=c.hz*c.p;});
 if(!(tot>0))return null;
 var q=ahsLargestRemainder(comps.map(function(c){return c.p;}),tot,AHS_Q);
 var fpS='AHS'+AHS_ALG+'|q'+AHS_Q+'|'+q.join(',');
 var id=ahsSha256(fpS);
 return {alg:AHS_ALG, comps:comps, hz:Math.round(fp/tot*100)/100, fp:fpS, id:id, short:id.slice(0,8)};}

/* the seven clear shares of a reading, rounded to the three places a row
   keeps them at, so the signature drawn now and the one its row replays
   come off the same numbers. null for an unread reading. */
function ahsSc(r){
 if(!r||r.unread||!Array.isArray(r.seats))return null;
 var by={}; r.seats.forEach(function(s){by[s.seat]=s;});
 var out=[];
 for(var i=0;i<FLOWSEAT.length;i++){
  var pb=PMBANDS.filter(function(x){return x.k===FLOWSEAT[i].k;})[0], row=pb&&by[pb.b];
  if(!row)return null;
  out.push(Math.round(Math.max(0,Math.min(1,row.open))*1000)/1000);}
 return out;}
/* the reading now. compute() first: the field is whatever it last wrote. */
function ahsNow(){ var sc=ahsSc(compute()); return sc?ahsOf(sc):null; }

/* THE MOVE BETWEEN TWO READINGS, AVF-39, 10 December, for the release's
   results card, which reads the signature before the write and after it.
   It is avatarTimeline's own two guards (engine/avatar.js), the same lines,
   so the card can never report a move the timeline would hide: nothing
   between two different algorithms or two different CQ arithmetics, and
   nothing that rounds to under one hertz. a and b are {alg, m, hz}.
   avatarTimeline keeps its own copy on purpose, because it is shipped and
   its body is hashed by tools/equiv.py; tests/engine.js holds the two equal
   over the same rows instead. Pure. */
function ahsMove(a,b){
 if(!a||!b||a.alg!==b.alg||a.m!==b.m)return null;
 if(typeof a.hz!=='number'||typeof b.hz!=='number'||!isFinite(a.hz)||!isFinite(b.hz))return null;
 var d=Math.round((b.hz-a.hz)*100)/100;
 return Math.abs(Math.round(d))>=1?d:null;}

/* ============================================================
   WHAT SOURCE AI SAYS ABOUT A MILESTONE, AVF-18, 5 December. Stage 3b.
   Rules only, on the device, the insightSay family: a line is built from
   numbers the two frames already carry and from nothing else, so it can
   always be traced back to the row it was read off.

   THREE SLOTS, the plan's own. Observed lines carry cite, the identities
   they were read off: a history row's t, or 'now' for the reading on the
   screen, and the timeline items they counted (type:id). Inferred is
   empty, on purpose: the plan fills it from sniffer candidates, and the
   sniffer reads a story, not a sound, so nothing in these two frames is a
   candidate. An inferred line made up from the numbers here would be an
   observation dressed as a guess. Unknown is the one thing the record
   cannot say, and it is said only when there is a move to say it about.

   NO CAUSE, EVER. A signature moves when a release clears a point, when a
   story loads one, and when a new answer moves the field, and the record
   keeps no thread from one act to one hertz. So no line joins two facts
   with because, caused, led to, thanks to or as a result, and
   tests/engine.js fails the build on any of those words in any line this
   writes, over every fixture it is given. Never "you have" either: a
   reading of a sound is not a property of the person.

   a and b are frames, {hz, sig (an ahsOf package), when, now, t}, a the
   earlier one or null, when the words that say when ('now', 'on 3 Dec
   09:12'), worded by the caller because a date is the host's to format.
   dHz is b's signed move from a, already filtered by avatarTimeline's two
   guards (same algorithm, same arithmetic, one hertz or more), and null
   when there is no move to report. between is the timeline items, other
   than readings, that fall after a and up to b.
   ============================================================ */
var AHS_SAY_RISE=0.05, AHS_SAY_MAX=4;
var AHS_CAUSAL=/\b(because|caused|causes|led to|leads to|thanks to|as a result|due to|so that)\b/i;
function ahsSeatNm(k){
 var b=PMBANDS.filter(function(x){return x.k===k;})[0];
 return b?b.nm:null;}
function ahsSay(a,b,dHz,between){
 var out={observed:[], inferred:[], unknown:[]};
 if(!b||!b.sig||!Array.isArray(b.sig.comps))return out;
 var cite=function(f){return f.now&&!f.t?'now':f.t;}, bw=b.when||'', B=Math.round(b.hz);
 var moved=!!(a&&a.sig&&typeof dHz==='number'&&Math.abs(Math.round(dHz))>=1);
 if(moved)out.observed.push({line:'Your signature read '+Math.round(a.hz)+' Hz '+a.when+' and '
  +(b.now?'reads ':'read ')+B+' Hz '+bw+'.', cite:[cite(a),cite(b)]});
 /* the loudest point is the largest power, the clear share squared, which
    is what the bars under the number are as long as. A tie is no single
    loudest, so nothing is said rather than the first of two. */
 var C=b.sig.comps.slice().sort(function(x,y){return y.p-x.p;});
 if(C.length>1&&C[0].p>C[1].p&&ahsSeatNm(C[0].k))
  out.observed.push({line:ahsSeatNm(C[0].k)+' carries the largest share of the sound in this frame.', cite:[cite(b)]});
 if(a&&a.sig&&Array.isArray(a.sig.comps)){
  var best=null;
  b.sig.comps.forEach(function(c,i){var p=a.sig.comps[i]; if(!p||p.k!==c.k)return;
   var d=c.sc-p.sc; if(d>=AHS_SAY_RISE&&(!best||d>best.d))best={k:c.k, d:d};});
  if(best&&ahsSeatNm(best.k))
   out.observed.push({line:'The clear share at '+ahsSeatNm(best.k)+' rose the most between these two milestones.', cite:[cite(a),cite(b)]});
  var n=(between||[]).length;
  if(n)out.observed.push({line:n+(n===1?' entry was':' entries were')+' added to your record between these two milestones.',
   cite:(between||[]).map(function(x){return x.type+':'+x.id;})});}
 if(moved)out.unknown.push({line:'The record does not say what moved it.', cite:[]});
 out.observed=out.observed.slice(0,AHS_SAY_MAX);
 return out;}

/* THE VOICES OF A SIGNATURE, AVF-17, for the Play press (ui/avharm.js) to
   sound and for tests/engine.js to check without a browser. One sine a
   point that has any power, at its seat tone, with an amplitude of the
   square root of its power, which is its clear share, scaled so the seven
   amplitudes sum to ceil. A sum of sines can never peak above the sum of
   their amplitudes, so the mix is under ceil in every phase. Pure. */
function ahsVoices(sig,ceil){
 if(!sig||!Array.isArray(sig.comps)||!(ceil>0))return [];
 var amp=sig.comps.map(function(c){return Math.sqrt(Math.max(0,c.p));});
 var sum=amp.reduce(function(a,x){return a+x;},0);
 if(!(sum>0))return [];
 return sig.comps.map(function(c,i){return {k:c.k, hz:c.hz, amp:ceil*amp[i]/sum};})
  .filter(function(v){return v.amp>0;});}

/* ============================================================
   THE TONE OF ONE STACK LEVEL, AND OF ONE ADDRESS, 18 December. Two of the
   last three items of the Harmonic module: "a tone for every stack level"
   and "a tone for every address". chordOf already worked out a number for
   both and no screen asked it, and the board held them for the owner's call
   on where a tone is shown and whether clarity or charge sets it. He ruled
   no blockers, so the team's pick ships, open to his correction: a press on
   a Chain rung or a Body map address plays it, and its hover says the hertz.

   CHARGE SETS THE TONE, the pick on the open question, and the reason it is
   not chordOf's number. chordOf weighs each address by its clarity squared,
   which is the Avatar's reading, the light that shows through. A level
   pressed on the Chain is pressed because of what it still holds, and the
   Field hum already reads charge for its loudness (sonifyFieldScope,
   engine/sonification.js), so this weighs each note by the charge its addresses hold:
   sq/10, summed over the leaves that sound that note. Measured on James's
   Micromanager the two numbers differ, which tests/harmtone.js holds (CH).

   WHAT PLAYS IS sonifyScope's AND NOTHING ELSE: the distinct register notes
   of the level's leaves, or their seat anchors past SONIFY_SCOPE_CAP. A mean
   tone is a reading and never a carrier (chordOf's own rule), so hz is the
   number the hover prints and the carriers, each with its share w of the
   charge, are what sounds. A level whose leaves hold no charge at all, which
   a live pattern never is but a hand built one can be, splits evenly rather
   than going silent, and its hz is then the plain mean of its notes.

   An address is one note at full weight: its register's, exactly.

   null, never a guess, for an unknown mode, an address that does not exist,
   a pattern the reading does not hold, and a pattern with no reading or an
   unread one. An address needs no reading.
   READ ONLY: nothing here writes into r, a node, a setting or the profile.
   ============================================================ */
function levelSq(r,i){
 var j=-1; for(var x=0;x<NODES.length;x++)if(NODES[x].i===i){j=x;break;}
 if(j<0)return 0;
 var v=Array.isArray(r&&r.SQ)&&r.SQ.length===NODES.length?r.SQ[j]:NODES[j].sq;
 return clamp(+v||0,0,10);}
function levelTone(r,sel,mode){
 if(!sel||typeof sel!=='object')return null;
 if(mode!=='linear'&&mode!=='harmonic')return null;
 /* an address's note is a constant of the figure and needs no reading: the
    Body map draws its addresses on a blank profile too, and their hover
    says the same hertz there as on a loaded one */
 if(sel.kind==='addr'){
  var one=Number.isInteger(sel.i)?sonifyRegister({kind:'address',id:sel.i},mode):null;
  if(!one||typeof one.hz!=='number'||!isFinite(one.hz))return null;
  return {key:'address:'+sel.i, kind:'address', hz:one.hz, carriers:[{hz:one.hz, source:one.source, w:1}]};}
 if(!r||r.unread)return null;
 if(!{sab:1,cx:1,hy:1,sup:1}[sel.kind]||typeof sel.nm!=='string')return null;
 var o=insFind(r,sel.kind,sel.nm); if(!o)return null;
 var sc=sonifyScope({kind:sel.kind,nm:sel.nm},r,mode);
 if(!sc||sc.kind!=='group'||!sc.carriers.length)return null;
 var ids=sonifyPatternIds(o), anchors=sc.carriers[0].source==='seat-anchor';
 /* the note a leaf sounds in this scope: its register's, or its seat's
    anchor when the scope fell back to anchors */
 var noteOf=function(i){
  if(anchors){var c=BY[i]?sonifySeatCarrier(BY[i].b):null; return c?c.hz:null;}
  var g=sonifyRegister({kind:'address',id:i},mode); return g?g.hz:null;};
 var w=sc.carriers.map(function(c){
  return ids.reduce(function(a,i){return a+(noteOf(i)===c.hz?levelSq(r,i)/10:0);},0);});
 var tot=w.reduce(function(a,x){return a+x;},0), n=sc.carriers.length, hz=0;
 var carriers=sc.carriers.map(function(c,j){var s=tot>0?w[j]/tot:1/n; hz+=c.hz*s;
  return {hz:c.hz, source:c.source, w:s};});
 return {key:sc.key, kind:'group', hz:Math.round(hz*100)/100, carriers:carriers};}

/* ============================================================
   THE NERVE PATHS AS CONNECTIONS, 18 December, the third item: "energy body
   connections". No screen drew one and the board held it for the owner's
   call on what a connection looks like. The team's pick, open to his
   correction: a connection is a real nerve that runs between two or more
   addresses, which is exactly what NERVEPATH (engine/data/nervepath.js)
   already holds, each with a cited atlas page and guide points, and the Body
   map shows every one of them behind a switch that starts off.

   NOT A STRAIGHT LINE BETWEEN TWO ADDRESSES THAT SHARE A NERVE NAME. The
   anatomy skill rules that wrong ("real nerves curve along a known course"),
   and NERVEGAP lists the real relationships no page read gives a guide point
   for. So nothing is inferred here: the addresses are the cited waypoints'
   own, in the path's order, once each, and a NERVEGAP pair is never one.

   held is how many of them hold charge in r, and sq the most any one holds,
   both 0 with no reading, so the switch can say how much of the network is
   carrying something. Derived, read only, written nowhere.
   ============================================================ */
function nerveLinks(r){
 var live=r&&!r.unread;
 return NERVEPATH.map(function(p){
  var ids=[];
  p.w.forEach(function(q){var id=typeof q==='number'?q:(q.id!=null?q.id:q.at);
   if(Number.isInteger(id)&&ids.indexOf(id)<0)ids.push(id);});
  var sq=0, held=0;
  if(live)ids.forEach(function(i){var v=levelSq(r,i); if(v>0)held++; if(v>sq)sq=v;});
  return {nm:p.nm, k:p.k, ids:ids, held:held, sq:sq};});}
