/* ============================================================
   THE MASK. A story may go to the AI, never who told it (DECISIONS.md, 1 January). Everything of theirs that
   leaves for SeaQ's talk is read here first, on the device: every other person's name becomes a stand in first
   name, the same one all the way through; their own first name gets one too; towns, streets, schools, work
   places, churches, teams, handles, links, numbers, exact dates and addresses become the plain kind of thing;
   years and ages go rough. The reply's stand ins are swapped back before it is shown or spoken. The table that
   links the two lives in page memory for one talk and is never sent, stored or logged.
   WHERE UNSURE, IT MASKS: a word that is not an everyday word (engine/data/maskwords.js) is treated as a name.
   It is a screen and not a proof: a nickname that is an everyday word can pass, and an unusual story can point
   to someone with every name gone. tests/mask.js counts the misses. Pure. No browser.
   ============================================================ */
var MASK_NAMES_M='aaron abdul abdullah adam adrian aidan ahmed alan albert alex alfie ali alistair andre andrew andy angus anthony antonio archie arjun arthur ashok barry ben benjamin bernard billy bobby boris brad brandon brendan brian bruce bruno bryan callum cameron carl carlos cedric charles charlie chidi chris christian christopher chuck ciaran clive cody colin connor conor craig curtis damian damien daniel danny darius darren dave david dean declan dele dennis derek dermot dev diego dmitri dom dominic donald doug douglas duncan dylan ed eddie edgar edward eli elijah elliot emeka emmanuel eric ethan eugene evan ewan farid felix femi fergus finlay finn francis francisco fred freddie gabriel gareth gary gavin geoff george gerald gerry gethin giovanni gordon graham grant greg gregory gus guy hamza hank hans harold harry harvey hassan hector henry hiro howard hugh hugo hussein ian ibrahim idris igor imran isaac ivan jack jackson jacob jake jamal james jamie jan jared jason javier jay jean jeff jeremy jerome jerry jesse jim jimmy joe joel joey john johnny jon jonah jonathan jordan jorge jose joseph josh joshua juan jude julian julio justin kai kamal karim karl kayode keith kelechi ken kenji kenneth kevin kieran kofi kris kristof kunle kurt kwame kyle lachlan lamar lance lars laurence lawrence lee leo leon leonard leroy lewis liam lloyd logan lorenzo louie louis luca lucas luigi luis luke lyle malcolm malik manny manuel marc marco marcus mario martin marty mason mateo matt matthew maurice max mehdi mel michael mick mickey miguel mike miles mitch mo mohamed mohammed morgan murray musa mustafa nasser nate nathan neil nelson niall nick nico nigel nikhil nils noah noel nolan norman oisin oliver ollie omar oscar otis otto owen pablo padraig paolo pascal patrick paul pavel pedro percy pete peter phil philip pierre piotr quentin rafael rahul raj ralph ramon randall raoul rashid raul ravi ray raymond reece reggie reginald reuben rhys ricardo rich richard rick ricky rob robbie robert roberto rocco rod rodney roger rohan roland roman romeo ron ronan ronald rory ross rowan roy ruben rudy rufus russ russell ryan said salim sam samir samuel sandeep santiago scott seamus sean sebastian sergei sergio seth shane shaun shawn simon sol solomon spencer stan stanley stefan stephen steve steven stu stuart sunil tariq ted teddy terence terrence terry theo theodore thomas tiago tim timmy timothy tobias toby todd tom tomas tommy tony travis trevor tristan troy tyler tyrone umar usman valentin vernon vic victor vijay vince vincent vinnie vlad wade walter warren wayne wendell wes wesley will william willie wilson winston wole xander xavier yaw yusuf zach zack zain';
var MASK_NAMES_F='abby abigail ada adaeze adele adriana agnes aisha alana alejandra alexa alexandra alexis alice alicia alison aliyah allison alma alyssa amanda amara amber amelia amina amira amy ana anastasia andrea angela angelica angie anita anjali ann anna annabel anne annie anya april aria ariana ariel ashley astrid aubrey audrey ava avery bailey barbara bea beatrice becca becky bella belle bernadette beth bethany betty bev beverly bianca billie blessing bonnie brenda brianna bridget brigid britney bronwen brooke bukola caitlin camila camille cara carla carly carmen carol carolina caroline carrie casey cassandra cassie catherine cathy cecilia celeste celia chanel chantal charlene charlotte chelsea cheryl chiamaka chiara chinwe chloe christina christine ciara cindy claire clara clare claudia colette colleen connie cora courtney cristina crystal cynthia daisy dakota dana daniela daniella danielle daphne darcy dawn deanna deb debbie deborah debra dee deepa deirdre delia delilah demi denise destiny diana diane dina dolores donna dora doris dorothy dot edith edna eileen elaine eleanor elena elisa elise eliza elizabeth ella ellen ellie eloise elsa elsie emilia emily emma erica erin esme esperanza essie esther eva eve evelyn faith fatima faye felicity fern fiona fleur flora florence frances francesca freya frida gabriela gabriella gabrielle gail gemma genevieve georgia georgie geraldine gillian gina ginny giulia gladys glenda gloria grace greta gwen gwyneth hadiza hailey hana hannah harper harriet hattie hayley hazel heather heidi helen helena henrietta hilary hilda holly honor hope ifeoma ilse imani imogen ines ingrid irene iris isabel isabella isla isobel ivy izzy jackie jacqueline jada jade jamila jane janet janice jasmine jaya jazz jeanette jemma jen jenna jennifer jenny jess jessica jessie jill jo joan joanna joanne jocelyn jodie joelle joni josie joy joyce juanita judith judy julia juliana julie juliet june justine kacey kaitlin kamala kara karen karina kat kate katelyn katherine kathleen kathryn kathy katie katrina kay kayla keeley keira kelly kelsey kendra kenya kerry keziah khadija kiara kim kimberly kira kirsten kirsty kit kitty krista kristen kristin kristina krystal kyla kylie lacey laila lana lara larissa latoya laura lauren layla leah leanne leila lena leona leonie lesley leslie lexi libby lila lilian liliana lily lina linda lindsay lisa liv livia liz lizzie lois lola lorna lorraine lottie lou louisa louise lucia lucille lucinda lucy luisa lulu luna lydia lynn lynne mabel maddie madeline madison mae maeve maggie mairead maisie mandy mara marcia margaret margo maria mariam mariana marianne marie marilyn marina marion marisa marjorie marlene marnie marsha martha martina mary maryam matilda maud maureen mavis maxine may maya meera meg megan mei melanie melinda melissa mercedes mercy meredith mia michaela michele michelle mila mildred millie mimi mina mindy minnie mira miranda miriam misty moira molly mona monica monique muriel myra nadia nadine nancy naomi natalia natalie natasha nell nellie nerys nia niamh nichole nicola nicole nikki nina nisha noor nora noreen norma nuala nyah odette olga olive olivia oonagh opal oprah orla paige paloma pam pamela paola pat patience patricia patsy patti paula pauline pearl peg peggy penelope penny perpetua petra philippa phoebe phyllis pip piper polly poppy portia precious primrose prisca priya prudence queenie rachael rachel rae ramona ravenna reagan reba rebecca reese regina reina remi renata rene renee rhea rhiannon rhoda rhona rita roberta robin rochelle rona ronnie rosa rosalind rosalie rosamund rose rosemary rosie rowena roxanne ruby ruth sabrina sacha sadie saffron sage sally salma samantha sandra sandy sara sarah sasha savannah scarlett selena selma serena shakira shannon shari sharon shauna shawna sheena sheila shelby shelley sheri sheryl shirley shona shreya sian sienna sierra silvia simone sinead siobhan skye sofia sofie sonia sonja sophia sophie stacey stacy stella stephanie sue summer susan susanna susie suzanne suzie svetlana sybil sylvia tabitha talia tallulah tamara tamsin tanya tara tasha tatiana taylor teagan temi teresa tess tessa thea thelma theresa tia tiana tiffany tilly tina toni tonya tori tracey tracy tricia trina trish trisha trudy twila tyra uma una ursula valentina valerie vanessa velma vera verity veronica vicki vicky victoria vienna viola violet virginia vivian vivienne wanda wendy whitney wilhelmina willa willow wilma winifred winnie wren xena yasmin yetunde yolanda yvette yvonne zadie zahra zainab zara zelda zoe zoey zola zuri';
var MASK_NAMES_N='archer barber barker barrow bishop booth bowman brewer burrows butcher carpenter carver chandler cooper crane crouch dyer faulkner finch fisher fletcher forester fowler fuller gardener glover harper hawk heron hooper hunter marsh mason mercer miller page palmer parsons peacock porter potter reeve sadler sawyer shepherd skinner slater spicer steward tanner thatcher turner tyler waller weaver wheeler wren ade adeyemi ahmadi adams allen anderson barnes bennett brooks butler campbell carter chan chen chowdhury clark cohen collins cooper cox cruz davies davis diaz dixon edwards eze evans fernandez fisher flores foster garcia gomez gonzalez gupta hamid harris harrison hayes henderson hernandez holmes hughes hussain iqbal jenkins jensen johnson jones kapoor kaur khan kowalski kumar li liu lopez lowe martinez mckenzie mehta miah miller mills mitchell moore morales moreno morris murphy nguyen nowak obi ochoa odell oduya ogunleye okafor okeke okoro oliveira olsen ortiz osei owens palmer parker patel pearce perez perry peters phillips powell qureshi ramirez reid reyes reynolds richards richardson riley rivera roberts robertson robinson rodriguez rogers sanchez sanders santos schmidt shah sharma shaw silva singh smith stevens stewart sullivan takahashi tan thompson torres turner tran walker wallace wang watson webb williams wong wright wu yang zhang zhou';
/* a name that is also an everyday word: masked when it is written as a name or stands where a name stands */
var MASK_AMBIG='will mark may june april summer hope faith grace joy rose lily ivy hazel olive violet ruby pearl opal daisy poppy holly dawn jade amber crystal sage willow patience precious mercy honor bill frank rich rob pat sue don guy ray rod jack max miles grant dean drew gene chase hunter wade penny dot kit bea dee said art brook green brown white black young long hill park wood price bell cook baker king hall webb page west north lane field stone cross bush fox love sharp short little strong small angel star sky storm rain sunny honey sweet bunny buddy sandy misty gay reed lee kim kay';
var MASK_PLACES='london harrow birmingham manchester leeds glasgow sheffield bradford liverpool edinburgh bristol cardiff belfast leicester coventry nottingham newcastle hull stoke derby plymouth southampton portsmouth brighton york oxford cambridge norwich exeter swansea dundee aberdeen sunderland wolverhampton luton swindon bolton wigan preston blackburn burnley rochdale oldham stockport salford doncaster rotherham barnsley wakefield huddersfield halifax middlesbrough chester ipswich colchester croydon peckham brixton hackney camden islington dublin galway limerick paris berlin madrid rome lisbon amsterdam brussels vienna prague warsaw boston chicago houston dallas austin denver seattle portland atlanta miami detroit brooklyn queens harlem bronx manhattan oakland fresno tucson memphis nashville baltimore toronto vancouver montreal sydney melbourne brisbane perth auckland lagos accra nairobi cairo delhi mumbai karachi lahore dhaka manila jakarta tokyo beijing shanghai england scotland wales ireland britain america canada australia france germany spain italy poland india pakistan nigeria ghana kenya china japan jamaica texas california florida ohio georgia alabama michigan virginia yorkshire lancashire cornwall devon kent essex surrey sussex norfolk suffolk cumbria';
var MASK_FIRMS='tesco asda sainsburys sainsbury aldi lidl morrisons waitrose greggs boots primark argos ikea amazon google apple microsoft facebook meta netflix uber deliveroo starbucks costa mcdonalds kfc subway nandos walmart target costco walgreens starling barclays hsbc natwest lloyds santander monzo vodafone royalmail dpd evri hermes nhs deloitte kpmg accenture tata toyota nissan ford bmw tesla arsenal chelsea everton spurs tottenham celtic rangers';
var MASK_SLANG=/^(?:oof|ugh|aww?|hah|phew|yikes|whew|eek|meh|pff+|yay|ooh|argh|gah|oops|[aeiou]?h+m+|a+h+|o+h+|u+h+|e+r+m*|m+|ha(?:ha)+|so+|no+|ye+s+|oka*y)$/;
var MASK_STAND={m:'Sam Joel Aaron Leo Ben Owen Adam Tom Eli Noah Luke Isaac Milo Ravi Omar Theo'.split(' '),
 f:'Nina Clara Ruth Maya Leah Tess Anna Cora Iris Nora Elsa Mira Dina Lena Vera Hana'.split(' '),
 n:'Alex Robin Jules Kit Ash Sasha Remy Rowan Quinn Noor Ariel Devon'.split(' '),
 s:'Hale Moran Ferris Lowell Kemp Stroud Dunmore Ashby'.split(' ')};
var MASK_MALE=/^(?:brother|dad|daddy|father|husband|son|boyfriend|uncle|grandad|grandpa|grandfather|nephew|stepdad|bloke|lad|mr|sir|he|him|his)$/;
var MASK_FEM=/^(?:sister|mum|mom|mam|mummy|mommy|mother|wife|daughter|girlfriend|aunt|auntie|nan|gran|granny|grandma|grandmother|niece|stepmum|stepmom|lass|mrs|miss|ms|she|her|hers)$/;
var MASK_KIN=/^(?:brother|sister|dad|daddy|mum|mom|mam|mummy|mommy|father|mother|husband|wife|son|daughter|boyfriend|girlfriend|partner|fiance|fiancee|uncle|aunt|auntie|grandad|grandpa|nan|gran|granny|grandma|nephew|niece|cousin|friend|mate|pal|boss|manager|colleague|coworker|flatmate|housemate|roommate|neighbour|neighbor|teacher|landlord|landlady|dog|cat|kid|baby|ex|stepdad|stepmum|stepmom|mr|mrs|ms|miss|dr)$/;
var MASK_SET=null, MASK_NM=null;
function maskReady(){
 if(MASK_SET)return true;
 if(typeof MASK_WORDS!=='string'||MASK_WORDS.length<60000)return false;
 var set=function(s){return new Set(s.split(' '));};
 MASK_NM={m:set(MASK_NAMES_M),f:set(MASK_NAMES_F),n:set(MASK_NAMES_N),amb:set(MASK_AMBIG),places:set(MASK_PLACES),firms:set(MASK_FIRMS)};
 MASK_SET=set(MASK_WORDS.replace(/[a-z]/g,function(c){var n=c.charCodeAt(0)+13; return String.fromCharCode(n>122?n-26:n);})); return true;}
/* can this word be rebuilt from the stems in S by an ordinary ending or beginning */
function maskDerived(w,S){
 var t=function(x){return x.length>1&&S.has(x);};
 var s=[[/ies$/,'y'],[/ied$/,'y'],[/iest$/,'y'],[/ier$/,'y'],[/ily$/,'y'],[/es$/,''],[/s$/,''],[/ed$/,''],[/ed$/,'e'],[/d$/,''],[/ing$/,''],[/ing$/,'e'],[/in$/,''],[/ly$/,''],[/er$/,''],[/er$/,'e'],[/est$/,''],[/ness$/,''],[/ful$/,''],[/less$/,''],[/y$/,''],[/ish$/,''],[/ment$/,'']];
 for(var i=0;i<s.length;i++)if(s[i][0].test(w)){var x=w.replace(s[i][0],s[i][1]); if(x.length>2&&t(x))return true;
  if(x.length>3&&/([b-df-hj-np-tv-z])\1$/.test(x)&&t(x.slice(0,-1)))return true;}
 var p=/^(?:un|re|over|out|dis|mis)(.{3,})$/.exec(w); return !!p&&(t(p[1])||maskDerived(p[1],S));}
function maskEveryday(w){
 if(MASK_SET.has(w)||MASK_SLANG.test(w))return true;
 var c=/^(.+?)(?:n't|'s|'re|'ve|'ll|'d|'m|')$/.exec(w); if(c&&(c[1].length<3||maskEveryday(c[1])))return true;
 return maskDerived(w,MASK_SET);}
/* a talk's table. own: their own names */
function maskMake(own,rand){
 rand=rand||Math.random;
 var pool={}; Object.keys(MASK_STAND).forEach(function(k){var a=MASK_STAND[k].slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(rand()*(i+1)), x=a[i]; a[i]=a[j]; a[j]=x;} pool[k]=a;});
 var T={to:new Map(),back:new Map(),pool:pool,own:[],spare:0};
 (own||[]).forEach(function(n){String(n||'').split(/\s+/).forEach(function(w){if(w.length>1)T.own.push(w.toLowerCase());});});
 return T;}
function maskStandFor(T,low,kind,taken){
 var have=T.to.get(low); if(have)return have;
 var list=T.pool[kind]||T.pool.n, pick='';
 while(list.length){var c=list.shift(); if(!T.back.has(c.toLowerCase())&&!(taken&&taken.has(c.toLowerCase()))&&!(T.mine&&T.mine.has(c.toLowerCase()))){pick=c; break;}}
 while(!pick&&T.pool.n.length){var d=T.pool.n.shift(); if(!T.back.has(d.toLowerCase())&&!(taken&&taken.has(d.toLowerCase()))&&!(T.mine&&T.mine.has(d.toLowerCase())))pick=d;}
 if(!pick)pick='Person'+String.fromCharCode(65+(T.spare++%26));
 T.to.set(low,pick); T.back.set(pick.toLowerCase(),low); return pick;}
var MASK_KEEP=/^(?:i|i'm|i'd|i've|i'll|seaq|atuned|at\u00fcned|god|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december|christmas|easter|english|british|american|mum|mom|dad|nan|gran|grandma|grandad|grandpa|mr|mrs|ms|miss|dr|tv|ok|okay|quest|compass|journal|field|body|avatar|ritual|release)$/;
/* THE SHAPES FIRST: what is not one word long. Each becomes the plain kind of thing. */
var MASK_STREET='(?:street|road|lane|avenue|crescent|terrace|grove|gardens|boulevard|rd|ave)';
var MASK_NOT_BEFORE='(?:the|a|an|my|our|your|his|her|their|this|that|one|same|other|whole|main|high|primary|secondary|old|new|local|down|up|of|in|on|at|to|from|and|or|but|for|with|left|after|before|so|then|we|i|he|she|they|is|was|are|were|it|started|start|starting|go|goes|going|went|back|into|out|by|near|about|no|not|every|each|some|any|nursery|boarding|grammar|private|sunday|night|driving|during|drop|walked|walk|drove|got|get|at|did|do|picked|pick|car|still|joined|join|attend|attended|finished|quit|hate|love|loved|hated)';
function maskShapes(s,spoken){
 var L='[A-Za-z\u00c0-\u024f\u2019\']';
 s=s.replace(/[^\s@<>()"]+@[^\s@<>()"]+\.[a-z]{2,}/gi,'an email address')
  .replace(/\b[\w.]+ at [\w-]+ dot (?:com|co|net|org)(?: dot uk)?\b/gi,'an email address')
  .replace(/\b(?:https?:\/\/|www\.)[^\s<>"]*[^\s<>".,;:!?)]/gi,'a link')
  .replace(/\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|io|co\.uk|app|me|uk)\b(?:\/[^\s]*[^\s.,;:!?)])?/gi,'a link')
  .replace(/\b[\w-]+ dot (?:com|co dot uk|net|org)\b/gi,'a link')
  .replace(/(^|[\s(])@[A-Za-z0-9_.]{2,}\b/g,'$1a username')
  .replace(/\b((?:user ?name|handle|insta(?:gram)?|snap(?:chat)?|tik ?tok|gamertag)(?: is|:| it's)? +)(?!is\b|and\b|was\b|it\b|i\b|the\b)[\w.]{3,}/gi,'$1a username')
  .replace(/\b[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}\b/gi,'a postcode')
  .replace(/\b[A-Z]{2}\d{2} ?[A-Z]{3}\b/gi,'a number plate')
  .replace(/\b(number ?plate|reg(?:istration)?)( is|:)? +(?=(?:[a-z]{0,3} ?)?\d)(?:[a-z0-9]{1,4} ){0,2}[a-z0-9]{2,7}\b/gi,'$1$2 a number');
 /* a spoken line keeps its dates and ages: they are not a name or a place, and nothing puts them back */
 if(!spoken){
 var MONTH='(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec)';
 var ORD='(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|twenty[ -]\\w+|thirtieth|thirty[ -]first)';
 var YEARW='(?:nineteen|twenty)[ -](?:oh[ -]\\w+|(?:ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine))?)';
 s=s.replace(new RegExp('\\b(?:\\d{1,2}(?:st|nd|rd|th)?|(?:the )?'+ORD+')(?: of)? '+MONTH+'\\b(?:,? (?:\\d{4}|'+YEARW+'))?','gi'),'a date')
  .replace(new RegExp('\\b'+MONTH+' (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)?\\b|'+ORD+'\\b)(?:,? (?:\\d{4}|'+YEARW+'))?','gi'),'a date')
  .replace(/\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b/g,'a date').replace(/\b\d{4}-\d\d-\d\d\b/g,'a date')
  .replace(new RegExp('\\b(born (?:in|on)) '+YEARW+'\\b','gi'),'$1 a certain year')
  .replace(/\b(19|20)(\d)\d\b(?!\s*(?:pounds|quid|dollars))/g,'the $1$20s').replace(/\b(in|since) the the /gi,'$1 the ')
  .replace(new RegExp('\\b(in|since) '+YEARW+'\\b','gi'),'$1 a certain year');
 /* ages go rough */
 var rough=function(n){n=+n; return n<4?'very little':n<13?'a young child':n<20?'in the teens':'in the '+['twenties','thirties','forties','fifties','sixties','seventies','eighties','nineties'][Math.min(9,Math.floor(n/10))-2];};
 var WN={'twenty':20,'thirty':30,'forty':40,'fifty':50,'sixty':60,'seventy':70,'eighty':80,'ninety':90};
 s=s.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine))?\b(?=[ -]years?[ -]old\b)/gi,function(m,t){return String(WN[t.toLowerCase()]);})
  .replace(/\b(aged?|turn(?:ed|ing|s)?|i'?m|i am|i was|(?:he|she|who) (?:is|was)|he's|she's) (twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[ -](?:one|two|three|four|five|six|seven|eight|nine)\b/gi,function(m,a,t){return a+' '+rough(WN[t.toLowerCase()]);})
  .replace(/\b(\d{1,2})[ -]years?[ -]old\b/gi,function(m,n){return 'aged '+rough(n);})
  .replace(/\b(aged?|turn(?:ed|ing|s)?|i'?m|i am|i was|(?:he|she|who) (?:is|was)|he's|she's) (\d{1,2})\b(?!\s*(?:minutes?|mins?|hours?|days?|weeks?|months?|percent|%|miles?|pounds?|quid|times|[:.]\d|of|in the morning|am|pm))/gi,function(m,a,n){return a+' '+rough(n);});
 }
 /* addresses, streets, schools, churches, teams, work */
 s=s.replace(new RegExp('\\b(?:(?:flat|apartment|apt|unit) \\w+,? )?\\d+[a-z]? (?:'+L+'+ ){1,3}'+MASK_STREET+'\\b','gi'),'my address')
  .replace(new RegExp('\\b(?:number \\w+ )?(?:(?!'+MASK_NOT_BEFORE+'\\b)'+L+'+ )?(?!'+MASK_NOT_BEFORE+'\\b)'+L+'{3,} '+MASK_STREET+'\\b(?! (?:out|the|of|up|to)\\b)','gi'),'a street');
 /* drive, close and court are everyday words too: a street only when written as one */
 s=s.replace(/\b(?:[A-Z][a-z]+ ){1,2}(?:Close|Drive|Court)\b/g,function(m){return /^(?:I|We|You|They|He|She|The|A|My) /.test(m)?m:'a street';});
 s=s.replace(new RegExp('\\b(on) (?!'+MASK_NOT_BEFORE+'\\b)'+L+'{3,} (?:close|drive|court)\\b','gi'),'$1 a street');
 var NAMEW='(?!'+MASK_NOT_BEFORE+'\\b)'+L+'{2,}';
 var block=function(kinds,put){s=s.replace(new RegExp('\\b(?:(?:st\\.?|saint) '+L+'+(?:\'s)? |(?:'+NAMEW+' ){1,3})(?:'+kinds+')\\b','gi'),put);};
 block('primary school|high school|secondary school|school|academy|college|university|grammar','a school');
 block('church|chapel|cathedral|parish','a church');
 block('fc|football club|united|rovers|wanderers|athletic','a team');
 block('hospital|infirmary|clinic','the hospital');
 block('estate|park','a park');
 s=s.replace(new RegExp('\\b(at|from) (?:(?!'+MASK_NOT_BEFORE+'\\b)'+L+'+ ){1,2}(?:house|lodge|row|centre|hospice)\\b','gi'),'$1 a place');
 block('ltd|limited|inc|plc|llp','a company');
 s=s.replace(/\buniversity of [A-Za-z\u00c0-\u024f]+/gi,'a university').replace(/\b(?:st\.?|saint) (?:[A-Za-z]+'?s?)\b/gi,'a place');
 s=s.replace(/\b((?:work(?:s|ed|ing)?|job|shift|interview|placement)(?: (?:now|there|nights|days))? (?:at|for) )(?!(?:the|a|an|my|our|his|her|their|this|that|home|night|all|him|them|me|us|you|it|some|myself|least|first|last|about|half|lunch|\d)\b)([A-Za-z\u00c0-\u024f&'\u2019]+(?: (?!(?:and|but|so|as|for|in|on|since|because|when|now|then|is|was|i|he|she|they|we|the|a|my|with|at|to|from|of|or|until|till|last|this|every|all|where|who)\b)[A-Za-z\u00c0-\u024f&'\u2019]+){0,2})/gi,'$1the place I work');
 /* any long number left: an account, a phone, a card */
 s=s.replace(/\+?\d[\d ().-]{2,}\d(?!0s\b|s\b)/g,function(m){return m.replace(/\D/g,'').length>=4?'a number':m;})
  .replace(/\b(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{5,}\b/g,function(m){return /^\d+(?:st|nd|rd|th|s|am|pm|k)$/i.test(m)?m:'a number';})
  .replace(/\b(?:(?:zero|oh|one|two|three|four|five|six|seven|eight|nine|double|triple)[ ,-]+){5,}(?:zero|oh|one|two|three|four|five|six|seven|eight|nine)\b/gi,'a number');
 return s.replace(/\b(?:the|a|my) (a|an) (?=company|university|school|street|place|number|date)/gi,'$1 ').replace(/\b(the|my) the /gi,'$1 ');}
var MASK_WORD=/[A-Za-z\u00c0-\u024f]+(?:['\u2019][A-Za-z\u00c0-\u024f]+)*/g;
function maskTokens(s){var out=[], m; MASK_WORD.lastIndex=0; while((m=MASK_WORD.exec(s)))out.push({w:m[0],at:m.index}); return out;}
var maskLow=function(w){return w.toLowerCase().replace(/\u2019/g,'\'').replace(/'s$|'$/,'');};
/* IS THIS WORD A NAME HERE. Answers '' or the kind of stand in: m, f, n, s (a surname), p (a town), w (a firm) */
function maskJudge(T,s,tk,i){
 var raw=tk[i].w.replace(/\u2019/g,'\'').replace(/'s$|'$/i,''), low=raw.toLowerCase();
 if(low.length<2||MASK_KEEP.test(low)||/\d/.test(s.charAt(tk[i].at-1)))return '';
 var prev=i?maskLow(tk[i-1].w):'', next=i+1<tk.length?maskLow(tk[i+1].w):'';
 var before=s.slice(0,tk[i].at), starts=/(?:^|[.!?\n:;"\u201c(]\s*|\s-\s*)$/.test(before)&&!/\b(?:mr|mrs|ms|dr)\.\s*$/i.test(before);
 var cap=raw.charAt(0)!==low.charAt(0), name=MASK_NM.m.has(low)?(MASK_NM.f.has(low)?'n':'m'):MASK_NM.f.has(low)?'f':'', sur=MASK_NM.n.has(low);
 var joined=i&&/^[ \t,]*$/.test(s.slice(tk[i-1].at+tk[i-1].w.length,tk[i].at));
 var kin=joined&&MASK_KIN.test(prev);
 var sex=function(){
  if(name&&name!=='n')return name;
  if(MASK_MALE.test(prev))return 'm'; if(MASK_FEM.test(prev))return 'f';
  if(name)return name;
  var after=s.slice(tk[i].at+raw.length,tk[i].at+raw.length+80);
  var he=after.search(/\b(?:he|him|his)\b/i), she=after.search(/\b(?:she|her)\b/i);
  return he>=0&&(she<0||he<she)?'m':she>=0?'f':'n';};
 var surname=joined&&(/^(?:mr|mrs|ms|miss|dr)$/.test(prev)||MASK_NM.m.has(prev)||MASK_NM.f.has(prev)||T.to.has(prev))&&(T.to.has(prev)||!MASK_NM.amb.has(prev));
 if(T.own.indexOf(low)>=0)return sex();
 /* the app's own names (ui/aiout.js) are not people, unless a relation stands before one */
 if(T.keep&&T.keep.has(low)&&!kin&&!(low!=='leo'&&(MASK_NM.m.has(low)||MASK_NM.f.has(low))))return '';
 if(MASK_NM.places.has(low))return 'p';
 if(MASK_NM.firms.has(low))return 'w';
 if(MASK_NM.amb.has(low)){
  /* both a word and a name */
  if(surname&&cap)return 's';
  if(/^(?:said|says|told|asked|texted|rang|phoned|messaged)$/.test(next)&&!/^(?:i|we|you|they|to|the|a|he|she|and|would|not|never)$/.test(prev))return sex();
  if(kin&&prev!=='dog'&&!/^(?:i|to|the|a|and)$/.test(next))return sex();
  if(cap&&!starts)return sex();
  if(cap&&name&&/^(?:said|says|told|is|was|has|had|and|texted|rang|called|came|went)$/.test(next))return sex();
  if(name&&/^(?:told|asked|called|texted|rang|phoned|messaged|with|and|me|tell|ask|saw|met|love|loves)$/.test(prev)&&/^(?:to|said|says|and|about|that|if|yesterday|today|again|came|at|on|is|was|has|had|he|she|because|but|so|i|for|last|this|the)?$/.test(next))return sex();
  return maskEveryday(low)||!name&&!sur?'':sex();}
 if(name)return sex();
 if(surname&&(cap||sur||!maskEveryday(low)))return 's';
 if(cap&&!starts)return sex();
 if(!maskEveryday(low))return sex();
 /* an everyday word straight after "called" or "named" is what someone is called */
 if(/^(?:called|named|nicknamed)$/.test(prev)&&!/^(?:me|him|her|them|us|you|it|the|a|an|my|in|out|to|for|back|off|up|on|and|about|again|round|at|this|that|last|yesterday|today|tonight|sick|so)$/.test(low)&&/^(?:is|was|said|and|from|he|she|who)?$/.test(next))return 'n';
 return '';}
/* MASK THE TEXTS OF A TALK TOGETHER: a name found anywhere in them is masked everywhere. */
/* quiet[i]: a text the AI wrote. Names the table already holds are swapped in it, and no new one is read out of it,
   or its own "Oof" comes back to it as a person */
function maskAll(T,texts,quiet,spoken){
 if(!maskReady())throw Error('mask not ready');
 var shaped=(texts||[]).map(function(t){return maskShapes(String(t==null?'':t),spoken);}), taken=new Set();
 shaped.forEach(function(s){maskTokens(s).forEach(function(x){taken.add(maskLow(x.w));});});
 var seen=new Map();
 shaped.forEach(function(s,at){if(quiet&&quiet[at])return; var tk=maskTokens(s); tk.forEach(function(x,i){
  var k=maskJudge(T,s,tk,i); if(!k||k==='p'||k==='w')return;
  var low=maskLow(x.w), had=seen.get(low);
  if(!had||had==='n')seen.set(low,k);});});
 seen.forEach(function(k,low){maskStandFor(T,low,k,taken);});
 return shaped.map(function(s){
  var tk=maskTokens(s), out='', at=0;
  tk.forEach(function(x,i){
   var w=x.w.replace(/\u2019/g,'\''), poss=/'s$/i.test(w)?x.w.slice(-2):'', low=maskLow(x.w), put='';
   var k=maskJudge(T,s,tk,i);
   if(k==='p')put=/\b(?:in|from|to|near|around|outside)\s+$/i.test(s.slice(0,x.at))?'my town':'a town';
   else if(k==='w')put='a company';
   /* a word that is also a name, already known in this talk as a person: written as a name, or doing what a person does */
   else if(T.to.has(low)&&(k||!MASK_NM.amb.has(low)||maskAsName(s,tk,i)))put=T.to.get(low);
   if(!put)return;
   out+=s.slice(at,x.at)+put+poss; at=x.at+x.w.length;});
  return (out+s.slice(at)).replace(/\b(the|my|a) (?=(?:a|an) (?:company|university|school|place|town|park|street|church|team)\b)/gi,'');});}
function maskAsName(s,tk,i){
 var w=tk[i].w, next=i+1<tk.length?maskLow(tk[i+1].w):'', prev=i?maskLow(tk[i-1].w):'';
 if(/^(?:i|you|we|he|she|they|it|the|a|an|be|not)$/.test(next))return false;
 if(w.charAt(0)!==w.charAt(0).toLowerCase())return true;
 return /^(?:said|says|asked|told|texted|rang|called|wants|wanted|is|was|has|had|did|never|keeps|kept|came|went)$/.test(next)&&!/^(?:i|we|you|they|to|the|a|he|she|and|would|not)$/.test(prev);}
function maskText(T,t){return maskAll(T,[t])[0];}
/* BACK AGAIN, in what the AI wrote, before it is shown or spoken */
function maskBack(T,line){
 return String(line==null?'':line).replace(MASK_WORD,function(w){
  var m=/^(.*?)(['\u2019](?:s|d|ll|ve|re|m)|['\u2019])?$/.exec(w), base=m[1].toLowerCase(), real=T.back.get(base);
  if(!real){var n=/^(.{3,}?)(?:ie|y|my|ey)$/.exec(base); if(n)real=T.back.get(n[1]);}
  if(!real)return w;
  return real.charAt(0).toUpperCase()+real.slice(1)+(m[2]||'');});}
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{maskMake:maskMake,maskAll:maskAll,maskText:maskText,maskBack:maskBack,maskReady:maskReady,maskShapes:maskShapes,maskDerived:maskDerived});
