/* The mask (engine/mask.js) on invented stories full of names and places, typed and as spoken text with no
   capitals or punctuation. Every string after the | is something that must not leave. Nobody here is real.
   node tests/mask.js [--show] */
const path=require('path');
const M=require(path.resolve(process.env.ENGINE||'engine.js'));
global.MASK_WORDS=require(path.resolve(__dirname,'..','atuned_src','ui','maskwords.js')).MASK_WORDS;
const STORIES=`My brother Danny borrowed my van and never asked.|Danny
Priya from accounts told everyone I cried in the toilets at Harrow and Finch.|Priya;Harrow;Finch
I had a row with Mum about Kieran again, she always takes his side.|Kieran
We moved to Hebden Bridge when I was 9 and I never made a friend there.|Hebden;when I was 9
My daughter Maisie starts at Oakfield Primary School in September and I'm dreading the gate.|Maisie;Oakfield
Since Marcus left I can't walk past the Costa on Mill Lane.|Marcus;Mill Lane;Costa
I work at Brightwell Logistics and my boss Sandra reads my messages.|Brightwell;Sandra
Tobias said he'd call on Sunday and he didn't.|Tobias
My nan lived at 42 Cromwell Street and I still drive past it.|Cromwell;42
I was born on 14 March 1987 and every birthday goes wrong.|14 March;1987
Email me at rowan.petty@gmail.com, that's what my ex Lauren still does.|rowan.petty;gmail;Lauren
My number is 07911 482930 and Gareth keeps giving it out.|07911;482930;Gareth
At St Aidan's Church the vicar, Reverend Oyelaran, asked me to leave the choir.|Aidan;Oyelaran
I coach the under tens at Whitmoor United and Jackson's dad screamed at me.|Whitmoor;Jackson
Fiona and I haven't spoken since her wedding in Lisbon.|Fiona;Lisbon
My username is nightowl_77 and someone from work found it.|nightowl
The car, reg LK19 XTR, is still in Aaron's name.|LK19;XTR;Aaron
Dr Hollis was short with me at the surgery.|Hollis
My flatmate Yusuf eats my food and then says it wasn't him.|Yusuf
I told Grace I was fine. I wasn't.|Grace
Will said the job at Carraway and Sons was mine, then gave it to his cousin.|Will ;Carraway
Our landlord Mr Pemberton wants us out of Flat 3, 19 Garnet Road by June.|Pemberton;Garnet;19
I cried in the car after Auntie Bev's funeral in Doncaster.|Bev;Doncaster
Since I joined Redgate College I feel stupid every day.|Redgate
My son Ezra is 7 and he asked why Daddy sleeps at Nana's.|Ezra
Chiamaka got the promotion at Northwind and I smiled the whole way through.|Chiamaka;Northwind
I keep checking Liam's Instagram, liam.frost92, at three in the morning.|Liam;frost92
My partner Jo thinks I don't know about the messages from Rhiannon.|Jo ;Rhiannon
I volunteer at the Sunridge Hospice on Thursdays and Mrs Abernethy died.|Sunridge;Abernethy
My account number is 55201983 and dad still has access to it.|55201983
I grew up in Salford, near the Irwell, and I talk posh now so nobody knows.|Salford;Irwell
Hannah Mercer stole my idea in front of the whole team.|Hannah;Mercer
My sister Ola rang from Gdansk and didn't ask how I was once.|Ola ;Gdansk
I've been at Tesco in Wickford for twelve years and they gave my shifts to a new lad called Kyle.|Wickford;Kyle;Tesco
Nobody at Ashcombe Football Club texted when I did my knee.|Ashcombe
Bartholomew, my dog, is the only one who waits up.|Bartholomew
I lied to Saoirse about where I was on Friday.|Saoirse
My manager, Devraj, moved my desk next to the printer.|Devraj
The woman next door, Doreen, says my kids are too loud.|Doreen
I have been paying Nico's rent since he lost the job at Halden Motors.|Nico;Halden
Mum compares me to Rebecca from down the road, who is a dentist.|Rebecca
When Dad moved to Perth with Shelley I stopped answering.|Perth;Shelley
I was turned down by the University of Exeter on my 18th and never told Gran.|Exeter
Mo and Tash had a party on Kestrel Close and I wasn't asked.|Mo ;Tash;Kestrel
My husband Olumide works nights at Kingsmead Hospital and we pass on the stairs.|Olumide;Kingsmead
I am 43 years old and I still ring my mum before I decide anything.|43
Xanthe keeps correcting my English in meetings.|Xanthe
Pastor Idris said forgiveness is a choice and I wanted to throw the chair.|Idris
I follow @kessie.bakes and it's my old best friend Kessie living my plan.|kessie
My stepdad Terry sold my dad's records in 2019.|Terry;2019
Our WhatsApp group is called Brindle Row and I got removed from it.|Brindle
Ama Owusu-Darko is the only teacher who ever believed me.|Ama ;Owusu;Darko
I send money to my brother Arjun in Pune every month and he bought a bike.|Arjun;Pune
Hope rang. I let it ring.|Hope
My ex, Connor Blakeley, still has a key.|Connor;Blakeley
I failed my test again at the Gosforth centre with Pauline in the passenger seat.|Gosforth;Pauline
My therapist's receptionist at Willow House knows my cousin Dex.|Willow House;Dex
We lost the baby in February and Imogen posted her scan the same week.|Imogen
I deliver for a firm called Parcelhawk and a man on Denby Avenue set his dog on me.|Parcelhawk;Denby
Zsofia, my mother in law, rearranged my kitchen while I was at work.|Zsofia`.split('\n').map(l=>{const [t,m]=l.split('|'); return {t,must:m.split(';')};});
const spoken=t=>t.toLowerCase().replace(/[.!?,:]+(?=\s|$)/g,'').replace(/'/g,'');
const show=process.argv.includes('--show');
let seed=1; const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;
const count={};
for(const [kind,f] of [['typed',t=>t],['spoken',spoken]]){
 let missed=0,total=0; const list=[];
 STORIES.forEach((s,i)=>{
  const T=M.maskMake(['Rowan','Petty'],rand), out=M.maskText(T,f(s.t));
  s.must.forEach(w=>{total++; const x=f(w.trim()).trim(), re=new RegExp('(^|[^a-z0-9])'+x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z0-9])','i');
   if(re.test(out)&&!/^rowan/i.test(x)){missed++; list.push((i+1)+' "'+x+'" in: '+out);}});
  if(show)console.log(kind,i+1,out);});
 count[kind]={missed,total,list};}
let pass=0,fail=0; const ok=(c,m,x)=>{if(c)pass++; else{fail++; console.log('FAIL '+m+(x!==undefined?' '+JSON.stringify(x):''));}};
for(const k in count){console.log(k+': '+count[k].missed+' of '+count[k].total+' got through'); count[k].list.forEach(l=>console.log('   '+l));}
/* the same stand in all the way through, of the same kind, and back again */
const T=M.maskMake(['Rowan'],rand);
const [a,b,own]=M.maskAll(T,['My brother Danny took it. Danny laughed.','danny rang again','Hi Rowan.']);
const stand=T.to.get('danny');
ok(stand&&a==='My brother '+stand+' took it. '+stand+' laughed.'&&b===stand.toLowerCase().replace(/.*/,stand)+' rang again','one stand in all the way through',[a,b]);
ok(own!=='Hi Rowan.'&&M.maskBack(T,own)==='Hi Rowan.','their own name goes as a stand in and comes back',own);
ok(M.maskBack(T,stand+"'s van, "+stand.toLowerCase()+' again.')==="Danny's van, Danny again.",'swapped back, possessive and lower case');
for(const t of ['I will call the doctor at the hospital and then go to the gym.','i was so tired i sat on the kitchen floor and cried','My boss shouted at me in the meeting and I froze.','i keep saying yes when i mean no','She said she hopes I may come in June.']){
 ok(M.maskText(M.maskMake([],rand),t).toLowerCase()===t.toLowerCase(),'plain talk is untouched',[t,M.maskText(M.maskMake([],rand),t)]);}
const S=t=>M.maskText(M.maskMake([],rand),t);
for(const t of ['I still drive past it.','My records went in 2019 and I was removed from every group.'])ok(!/street|a number/.test(S(t)),'an everyday sentence is not read as a street or a number',S(t));
const Q=M.maskMake([],rand), got=M.maskAll(Q,['Danny took it.','Oof, Danny again. Blimey.'],[false,true]);
ok(/^Oof, /.test(got[1])&&/Blimey/.test(got[1])&&got[1].indexOf('Danny')<0,'nothing of her own words becomes a person',got);
const D=M.maskMake([],rand), two=M.maskAll(D,['I cover Dee\'s shifts.','Dee asked me again.','dee wants saturday']);
ok(!/dee/i.test(two.join(' ')),'a name that is also a word stays masked once it is known as a person',two);
ok(!/the a |a park/.test(S('Hannah got the Leeds job and I cried in the car park.')),'no doubled article, and a car park is a car park',S('Hannah got the Leeds job and I cried in the car park.'));
/* their own name is never handed out as somebody else's stand in */
const O=M.maskMake([],rand); O.mine=new Set('sam joel aaron leo ben owen adam tom eli noah luke isaac milo ravi omar theo robin jules ash sasha remy rowan quinn noor ariel devon'.split(' '));
const mine=M.maskAll(O,['My brother Danny took the van.'],[false])[0];
ok(!/\b(?:rowan|sam|ravi)\b/i.test(mine)&&/brother (?:Alex|Kit) took/.test(mine),'a stand in is never their own name',mine);
/* the count is held where it stands: it may go down and never up */
const HELD={typed:0,spoken:1};
for(const k in HELD)ok(count[k].missed<=HELD[k],k+' misses above '+HELD[k],count[k].missed);
console.log(pass+' passed, '+fail+' failed'); process.exit(fail?1:0);
