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
   anchors are never inputs: they have no seat of their own and no register
   tone, and sc has seven places by construction.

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
