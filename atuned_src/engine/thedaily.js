/* ============================================================
   THE DAILY, THE ENGINE HALF. tdyRead turns one record and its birth reading
   into the six panels. Pure: the renderer (ui/thedaily.js) hands it the
   record, what spiritualOf read and the day number, and gets back words.
   Nothing is sent anywhere and nothing is saved.

   NOTHING IS GUESSED. A sign the record cannot settle (no date, no time on a
   day the sign changed, no place for a rising sign) comes back as a panel
   with need set to the words for what to add, and never as a sign.
   ============================================================ */
const TDY_PANELS=[['sun','Sun sign','Who you are'],['moon','Moon sign','How you feel'],
 ['rising','Rising sign','How people see you'],['animal','Chinese sign','Your birth year'],
 ['path','Life path number','From your birth date'],['all','All together','You, in one line']];
/* the day as a count, off the person's own calendar, so a line changes at
   their midnight and holds all day */
function tdyDay(now){var d=now||new Date();
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);}
function tdyPick(list,day,off){return list[(((day+(off||0))%list.length)+list.length)%list.length];}
/* one line a person wrote, made fit to print, or '' to leave it out. The
   crisis reader first, then the heavy list (data/thedaily.js). */
function tdyClean(t){
 var s=String(t==null?'':t).replace(/\s+/g,' ').trim().replace(/[.!?,;:]+$/,'').replace(/["\u201c\u201d]/g,'').replace(/\s*\u2014\s*/g,', ');
 if(s.length<3||s.length>70||TDY_HEAVY.test(s)||srcSafe(s))return '';
 return s;}
function tdyList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];}
/* WHAT THE PERSON REALLY SAID, as sentences, the plainest first: what they
   chose to do with people, what they want to keep, the words they picked, and
   who they said they are becoming. Their words sit inside quote marks and are
   never reworded. Only what they put in the record: no story, no imprint, no
   reading of theirs is opened here, because that is where the heavy things
   are. */
const TDY_SIDE_LEAD={partner:'With your partner',family:'With your family',friends:'With friends',
 community:'In your community',coworkers:'At work',alone:'On your own'};
function tdyFacts(p){
 var out=[], pu=(p&&p.purpose)||{}, sides=pu.sides||{};
 Object.keys(TDY_SIDE_LEAD).forEach(function(k){
  (sides[k]||[]).some(function(t){var s=tdyClean(t);
   if(s)out.push(TDY_SIDE_LEAD[k]+', you chose \u201c'+s+'\u201d.'); return !!s;});});
 var words=(pu.soul||[]).map(tdyClean).filter(Boolean);
 if(words.length)out.push('You want '+tdyList(words)+'.');
 (pu.ego||[]).map(tdyClean).filter(Boolean).forEach(function(s){
  out.push('You listed \u201c'+s+'\u201d as a goal.');});
 var pairs=(p&&p.avatar&&p.avatar.pairs)||[];
 pairs.some(function(x){var s=tdyClean(x&&x.be);
  if(s)out.push('You want to be \u201c'+s.charAt(0).toLowerCase()+s.slice(1)+'\u201d.'); return !!s;});
 return out;}
/* what to add, in the order the reading needs it */
function tdyNeed(bt,sp){
 if(!sp)return 'birth date';
 if(!bt.t)return 'birth time';
 if(sp.needsPlace)return 'birth place';
 if(sp.needsZone)return 'time zone';
 return 'birth time';}
/* THE ALL TOGETHER LINE: what the sun does, what the animal does and what the
   moon does, in one breath. An animal that opens leads. "you" is said again
   before each part when one of them starts with don't, which reads as an
   order without it. Without a moon, the number stands in. */
function tdyLine(sp){
 var s=sp.sun&&TDY_SIGN[sp.sun].sun[1], m=sp.moon&&TDY_SIGN[sp.moon].moon[1],
  a=sp.chinese&&TDY_ANIMAL[sp.chinese], n=TDY_PATH[sp.lp];
 var bits=a?(a.open?[a.bit,s]:[s,a.bit]):[s];
 bits.push(m||(n&&n.bit));
 bits=bits.filter(Boolean);
 /* "carry it" after "feel it all", because "carry the load" would name a
    second thing */
 bits=bits.map(function(b,i){return b==='carry the load'&&/ it all$/.test(bits[i-1]||'')?'carry it':b;});
 var again=bits.some(function(b){return b.indexOf('don\u2019t')===0;});
 bits=bits.map(function(b,i){return (i===0||again)?'you '+b:b;});
 if(!bits.length)return '';
 var line=bits.length<3?bits.join(' and '):bits[0]+', '+bits[1]+', and '+bits[2];
 return line.charAt(0).toUpperCase()+line.slice(1)+'.';}
function tdyRead(p,sp,day){
 var bt=(sp&&sp.birth)||{}, facts=tdyFacts(p), used=0;
 var fact=function(may){return used<facts.length?facts[used++]:may;};
 return TDY_PANELS.map(function(P){
  var k=P[0], c={k:k,label:P[1],what:P[2]}, pos=TDY_POS.indexOf(k);
  if(pos>=0){
   var sg=sp&&sp[k]; if(!sg){c.need=tdyNeed(bt,sp); return c;}
   var S1=TDY_SIGN[sg];
   c.sym=sg; c.name=sg; c.front=S1[k][0];
   c.life=fact(S1.may[pos]); c.today=tdyPick(S1.go,day,pos);
  }else if(k==='animal'){
   if(!sp||!sp.chinese){c.need=tdyNeed(bt,sp); return c;}
   var A=TDY_ANIMAL[sp.chinese];
   c.sym=sp.chinese; c.name=sp.celem+' '+sp.chinese; c.front=A.front;
   c.life=fact(A.may); c.today=tdyPick(A.go,day,0);
  }else if(k==='path'){
   var N=sp&&TDY_PATH[sp.lp]; if(!N){c.need='birth date'; return c;}
   c.sym=String(sp.lp); c.name=N.nm; c.front=N.front;
   c.life=fact(N.may); c.today=tdyPick(N.go,day,0);
  }else{
   var line=sp?tdyLine(sp):''; if(!line){c.need='birth date'; return c;}
   c.name=line;
   c.life=fact('Which of these five sounds most like you?');
   /* the fourth of the sun's four, which no sign panel shows today; with no
      sun, the number's next */
   c.today=sp.sun?tdyPick(TDY_SIGN[sp.sun].go,day,3):tdyPick((TDY_PATH[sp.lp]||TDY_PATH[9]).go,day,1);
  }
  return c;});}
