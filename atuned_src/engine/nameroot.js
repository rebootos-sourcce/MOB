/* THE ROOT ENERGY OF A NAME. The rules are written over the table in
   engine/data/nameroots.js. Pure: a name in, one row a part out. */
var NAME_IX=null;
function nameIx(){
 if(NAME_IX)return NAME_IX;
 NAME_IX={};
 NAME_ROOTS.forEach(function(s){var e=s.indexOf('=');
  if(e>0){NAME_IX[s.slice(0,e)]={to:s.slice(e+1)};return;}
  var c=s.split('|'); NAME_IX[c[0]]={r:c[1],e:c[2],alt:c[3]||''};});
 return NAME_IX;}
/* lower case, accents off, letters only. An own property only, so a person
   called Constructor is not handed the language's own word */
function nameKey(w){return String(w||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');}
function nameHit(k){
 var ix=nameIx(), has=function(x){return Object.prototype.hasOwnProperty.call(ix,x);};
 if(!has(k))return null;
 var h=ix[k]; if(h.to)h=has(h.to)?ix[h.to]:null;
 return h&&h.r?h:null;}
/* one word of a name to its root, or null. Rule 3: a family name built on
   another name is a child of it */
function nameRoot(w,part){
 var k=nameKey(w), h=nameHit(k), m;
 if(h)return {r:h.r,e:h.e,alt:h.alt,kin:false};
 var tries=[];
 /* a first name takes the front only where it is marked: Olena is not O Lena */
 if((m=(part==='first'?/^\s*(?:o['\u2019]|mc|mac|fitz)\s?([A-Za-z\u00c0-\u024f].*)$/i:/^\s*(?:o|mc|mac|fitz)['\u2019\s]?([A-Za-z\u00c0-\u024f].*)$/i).exec(String(w||''))))tries.push(nameKey(m[1]));
 if((m=/^(.{3,})s[oe]n$/.exec(k)))tries.push(m[1],m[1].replace(/s$/,''));
 for(var i=0;i<tries.length;i++){h=tries[i].length>2?nameHit(tries[i]):null;
  if(h)return {r:h.r,e:h.e,alt:h.alt,kin:true,of:tries[i].charAt(0).toUpperCase()+tries[i].slice(1)};}
 return null;}
function nameSpell(w){w=String(w||'').trim(); return w===w.toLowerCase()||w===w.toUpperCase()?w.toLowerCase().replace(/(^|['\u2019\s-])([a-z\u00e0-\u024f])/g,function(a,b,c){return b+c.toUpperCase();}):w;}
/* THE WHOLE NAME. who is {first,middle,last,means:{first,middle,last}}. Each
   part known gives {part,nm,root,energy,label,say,own}; a part not known gives
   nothing (rule 7), and a part the person has given a meaning for says theirs
   (rule 6). A part of two words reads as one name first, then word by word. */
function nameRoots(who){
 if(!who)return [];
 var out=[], mean=who.means||{};
 ['first','middle','last'].forEach(function(part){
  var raw=String(who[part]||'').trim(); if(!raw)return;
  var own=String(mean[part]||'').trim().replace(/[.\s]+$/,'');
  if(own){out.push({part:part,nm:nameSpell(raw),root:own,energy:null,label:'',own:true,
   say:'You say it means '+own+'. '+NAME_PLACE[part]});return;}
  var words=nameRoot(raw,part)?[raw]:raw.split(/[\s-]+/);
  for(var i=0;i<words.length;i++){
   /* O Neill and Mc Donald typed with a space are one name */
   if(/^(o|mc|mac|fitz)['\u2019]?$/i.test(words[i])&&words[i+1])words.splice(i,2,words[i]+' '+words[i+1]);
   var h=nameRoot(words[i],part); if(!h)continue;
   var en=NAME_ENERGY[h.e], nm=nameSpell(words[i]);
   out.push({part:part,nm:nm,root:h.r,energy:h.e,label:en[0],own:false,
    say:nm+' means '+(h.kin?'child of '+h.of+', ':'')+h.r+'.'+(h.alt?' It can also mean '+h.alt+'.':'')+' '+en[1]+' '+NAME_PLACE[part]+' When it runs hot, '+en[2]});}});
 return out;}
/* THE WHOLE PERSON, owner, 27 December: "So CQ should be able to like see all of
   that as a whole person." One read of what a record holds about who somebody
   is: what each part of the name carries, and the signs off the birth. A
   part not entered is not there, and no default stands in for it. The name
   itself never leaves this: only what it carries. Pure. */
function wholePerson(p){
 var who=(p&&p.who)||{}, out={names:nameRoots(who).map(function(x){return x.label;}).filter(Boolean),signs:{}};
 var b=bornAsBirth(p), s=b&&b.d?spiritualOf(b):null;
 if(s)[['sun','sun'],['moon','moon'],['rising','rising'],['animal','chinese'],['element','celem']].forEach(function(k){
  if(s[k[1]])out.signs[k[0]]=s[k[1]];});
 return out;}
