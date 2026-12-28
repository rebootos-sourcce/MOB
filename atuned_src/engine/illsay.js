/* SEAQ NEVER NAMES AN ILLNESS, 28 December, the owner's standing rule. The
   book files some patterns under illness and disorder names (Psychopathy,
   Sociopathy, Narcissism, Megalomania and the like). The book data and what a
   reading page lists keep them. A line SeaQ speaks or shows as her own says
   the behaviour in plain words (illPlain, for the composers) or is held
   (srcVetLine rule 19, engine/qcheck.js, for everything else). The charge
   words the map is built of (anxiety, panic, addiction, dissociation,
   paranoia, delusion, compulsion, and the address
   Manic Expression) are what a person feels or does, not an
   illness given to them, and are not on this list. The safety words are
   another reader (engine/safe.js) and are not touched. Order matters: the
   longer name is read before the shorter one inside it. */
var ILL_SAY=[
 ['malignant narcissism','needing to matter most and hurting whoever is in the way'],
 ['malignant grandiosity','needing to be above everyone and doing harm for it'],
 ['dark triad','charm, scheming and coldness working together'],
 ['borderline[ -]sociopath(?:y|ic)?','swinging between holding people close and using them'],
 ['borderline(?: personality(?: disorder)?)?|bpd','swinging hard between close and gone'],
 ['antisocial(?: personality(?: disorder)?)?','breaking the rules that protect other people'],
 ['histrionic(?: personality(?: disorder)?)?','needing every eye in the room'],
 ['schizoid(?: personality(?: disorder)?)?','keeping far from everyone'],
 ['narcissistic(?: personality(?: disorder)?)?|narcissism|narcissists?','needing to be the one who matters most'],
 ['psychopathy|psychopathic|psychopaths?','using people without feeling for them'],
 ['sociopathy|sociopathic|sociopaths?','going through people without care'],
 ['megalomania(?:cal|c)?','needing to be in charge of everything'],
 ['machiavellianism|machiavellian(?: tactics)?','working people to get a result'],
 ['obsessive[ -]compulsive(?: (?:personality )?disorder)?|ocpd|ocd','needing every detail to be exactly right'],
 ['bipolar(?: disorder)?','swinging between very high and very low'],
 ['manic(?![ -]expression)|mania','running too fast to stop'],
 ['depressive disorder|depression|depressive','feeling low and flat for a long time'],
 ['schizophrenia|schizophrenic|psychosis|psychotic','losing touch with what is real'],
 ['adhd','attention that keeps jumping'],
 ['c-?ptsd|ptsd','a shock that keeps replaying'],
 ['anxiety disorders?','worry that does not stop'],
 ['panic disorder','waves of panic'],
 ['eating disorders?|anorexi[ac]|bulimi[ac]','a hard fight with food'],
 ['mental illness|personality disorders?','a hard way of being']];
var ILL_RE=new RegExp('\\b(?:'+ILL_SAY.map(function(x){return '('+x[0]+')';}).join('|')+')\\b','gi');
/* the illness names a line holds, lower case */
function illFind(t){return (String(t==null?'':t).match(ILL_RE)||[]).map(function(w){return w.toLowerCase();});}
/* the line with each name said as what it does. A quotation is somebody's own
   words and is never rewritten. "the hyper complex Psychopathy" reads "the
   hyper complex for using people without feeling for them". */
function illPlain(t){
 return String(t==null?'':t).split(/(\u201c[^\u201d]*\u201d|"[^"]*")/).map(function(part,i){
  if(i%2)return part;
  return part.replace(new RegExp('(\\b(?:complex|pattern|mask) )?'+ILL_RE.source,'gi'),function(m){
   var a=Array.prototype.slice.call(arguments), kind=a[1]||'', at=a[a.length-2], str=a[a.length-1], j=2;
   while(j<a.length-2&&a[j]===undefined)j++;
   var say=ILL_SAY[j-2][1];
   if(kind)return kind+'for '+say;
   return at===0||/[.!?]\s+$/.test(str.slice(0,at))?say.charAt(0).toUpperCase()+say.slice(1):say;});}).join('');}
/* several names of one kind, said so the list still reads */
function illNames(names){
 return names.map(function(n){return illFind(n).length?(names.length>1?'the one for ':'for ')+illPlain(n).replace(/^./,function(c){return c.toLowerCase();}):n;});}
