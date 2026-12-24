/* ============================================================
   EVERYDAY TALK, 24 December. The owner: "Is it fine tuned to find all the
   patterns across the body? Is it fuzzy, where people may use different
   language, even though they mean the same thing?" Measured before this: 67
   of the 108 body addresses could not be reached by any sentence at all, and
   one heavy line in three was heard.

   DATA ONLY. engine/sniff.js reads it (everyScan) and says how. Nothing here
   is a word about a person: a row says which address a saying points at, the
   address is scored and never named to them (every imprint it makes is marked
   inferred, which is the flag a renderer already asks before it prints a
   name). No row is a health claim.

   A ROW IS [address, amount, why, [sayings]], or [feeling@seat, ...] where a saying
   names a feeling plainly and points at no one address. The address (1 to 108) fixes the
   seat and the child emotion, both read off NODES, never typed here. Amount is
   on LEX's own 12 to 28 curve: 14 a mild saying, 18 plain, 22 strong, 26 a
   blow. HOW A SAYING IS WRITTEN, one word at a time, matched on word stems, so
   one saying carries every tense:
     word      that word in any ending: cheat is cheats, cheated, cheating
     =word     that word and no other ending of it
     a|b       either word
     word?     may be missing
     I ME MY   the writer. THEY HIM HIS anybody else: he, a name, my sister
     NO        any no: not, never, dont, wont, wasnt. cant is written cant
     ..        up to four words in between, in the same sentence
     ^ $       the saying opens, or closes, its part of the sentence
   Small words nobody would miss (a, the, just, really, so, even, have, been)
   are stepped over in the text and must not be written in a saying.

   WHERE THIS STOPS. A list hears what somebody thought to write down. The
   held back lines (tests/sniffbody.js) say how far it carries, and the answer
   is some of the way and no further. Do not add rows to raise that number:
   add one when a real saying is missed and it stands for a family.
   ============================================================ */
var EVERY=[
 /* root */
 [1,22,'the body reacting to a threat',['I NO dare','knee|leg go when','I run and NO look back','I run .. NO think','I go cold','blood run cold','cant move for fear','eggshell','creep ME out','scare|scared to .. open|answer|go|tell','~I hide in|under|behind','shit|crap MY|myself','wet myself','hair stand|stood up','THEY lock ME|door on','~THEY follow ME','too scared to','I NO feel safe','find something on scan','scan .. find something','think .. bad news','I lock door behind','frighten life out of','fear for MY']],
 [2,20,'wanting not to be seen',['cant stand anyone see ME','floor|ground .. open|swallow','swallow ME up','~I go bright? red','want to disappear|vanish','I feel two? inch tall','I feel this small','~I keep MY head down','cover MY face','cant look THEY|anyone in eye','cant look at myself','die of embarrassment','I feel dirty','fool of myself','I cringe','NO want anyone|people to know','look at ME like I be dirt|nothing']],
 [3,20,'taking the weight of what happened',['~I should have be there','cant make it up to','make it up to HIM','~all on ME','~be MY fault','bring it on myself','~I should have =known|=stopped|=helped|=called','I should have say something','I should have do more|something','if I have only','if only I have','~I let HIM|everyone|everybody down','I ruin|spoil .. for','I owe HIM apology','I NO there for HIM|when','I feel responsible']],
 [4,18,'keeping hold so that nothing slips',['everything fall apart','if I NO .. nobody will','if I NO hold|do|stay on','have to know where','if I NO do it','I cant let go of control','I have to be in control|charge','have to do everything myself','one hold it|everything together']],
 [5,18,'not being sure of a place with someone',['check THEY still love|want|like','NO fit in','NO feel like I fit','I NO belong','NO feel like I belong','THEY go to leave ME','scare THEY will leave','THEY will get bored of ME','need HIM to tell ME','what if THEY leave|stop','NO part of family|group','clingy']],
 [6,18,'things keep being done to them',['why .. always happen to ME','why ME','why be it always ME','walk all over ME','use ME as|like doormat','doormat','nothing I can do about','NO catch break','typical ME','just MY luck','story of MY life','THEY always win','good thing NO happen to ME']],
 [7,20,'not enough to live on',['NO enough money','NO enough to cover|pay|live|go','scare to spend','skint','broke until|till|again','I owe .. grand|thousand|hundred|pound|dollar|bank','in debt','into debt','MY debt','~card .. decline','~cant afford','cant pay','cant make rent','borrow money','bailiff','overdrawn','overdraft','bill .. pile|come|stack','~rent .. go up','NO food in','choose between heat|food|eat','live paycheck|payday','one bill away','NO open bank','behind on rent|mortgage|bill','nothing to show for it','fight|argue about money','spend it all','lose MY house|home|flat','put shopping back','maths on mortgage','repossess']],
 [8,16,'being owed for time put in',['after everything|all I put in','THEY owe ME','I should get first','I be here longest|longer','what I be owe','it be mine by right']],
 [9,18,'holding on to things',['cant throw .. out|away','THEY move MY thing|stuff','cant get rid of HIS|MY','cant part with','~go through MY thing|stuff|bag|room','~take MY thing|stuff']],
 [10,18,'no fuel to start',['cant get out of bed','cant get out of','NO leave bed|house|flat','cant be bother','cant be arse','~lie|stay in bed till|until|all','~stare at ceiling|wall','NO energy','NO get off sofa|couch','NO shower|wash|dress','everything be effort','I be =shattered|=wiped|=spent','drag myself','cant face it|today|work|people','struggle to get up']],
 [11,16,'holding against a change',['NO want .. to change','I put off','keep put it off','NO ready to let|move|leave','scare of change','~cant move on','I dig MY heel','why cant thing stay|be','everything be change']],
 [12,18,'a check that has to be done',['~have to check .. time|twice|again|lock|door|over','check .. lock|door|oven|stove .. again|time','if I NO count','have to count|touch|wash','three time or','keep wash MY hand|=wash MY hand again|until|till','~cant leave until|till I','~keep check','something bad will|go happen','have to do it in order']],
 [13,20,'not being in the room',['like I be NO real|here|there','I be NO real','feel like I be watch','watch .. from outside','outside MY body','happen to somebody|someone else','I be mile away','on other side of glass','NO feel real','I feel far away','feel nothing','feel numb','ungrounded','I float|drift through','cant feel anything','I be NO all here']],
 [14,18,'something to not have to think',['so I NO have to think|feel','to take MY mind off','NO want to think about','drink .. forget','to forget about it','switch MY brain off','anything to NO think','scroll for hour|all','~lose myself in','to block it out','numb it','hide in work|toilet|bathroom','drown it out']],
 [15,24,'a sudden flood of alarm',['cant breathe','have heart attack','heart race|pound|thump','heart .. mile a?|minute','cant calm down','have to get out of there','cant catch MY breath','I be go to pass out|faint','I panic','panic and','room .. spin','chest .. tight','out of nowhere .. scare|shake','I think I be die']],
 [16,24,'the whole of it giving way',['I fall apart|pieces','fall to pieces|bits','cant hold it together','NO hold it together','MY life|world .. crash|collapse|fall|end|over','I break down','everything come crash','lose everything','I crumble','I hit rock? bottom','hit rock bottom','leg go from under','I be =mess','cant cope','in bits','NO get through this|next|week']],
 /* sacral */
 [17,20,'a thing that will not be put down',['say one drink','~finish bottle','cant stop smoke|drink|eat|gamble|scroll|buy|spend|use','~one more and','I be on wagon|bender','fall off wagon','I relapse','drink again','~I be hook on','eat whole thing|packet|pack|tub','hide bottle|drink|receipt|empties','~I need .. drink','cant get through .. without drink|smoke|wine','sneak out for','back on drink|drugs']],
 [18,14,'wanting with nothing else in it',['only see HIM for one','only want HIM for','cant stop look at .. women|men|girls|guys','undress .. eye','only one thing on MY mind','want HIM body']],
 [19,18,'wanting what somebody else has',['THEY get everything hand','get everything hand to','get hand everything','should have be ME','it be alright|all? right for some','~must be nice','~must be nice to','some people get|have all','THEY get all luck','jealous of MY|HIS|own|people|everyone','why do|be HIM get|have','why do|should THEY get','THEY get it all','land on HIS feet','silver spoon','what THEY have be what','everything THEY touch','THEY always get what','and I get nothing','I want what THEY have']],
 [20,18,'watching somebody they fear losing',['~go through HIS phone|message|bag|pocket','~check HIS phone|message|location','~who be THEY text|message|with|talk','hate when THEY talk|speak|look|laugh','THEY flirt','THEY spend more time with','~I be|get jealous','make ME jealous','NO like .. talk to HIM','why be THEY with','pick HIM over ME','choose HIM over ME']],
 [21,18,'living through somebody else',['NO know who I be without','if THEY be upset|sad|angry then? I be','cant be on MY own','cant live without','NO function without','nothing without HIM','need HIM to be okay|happy|alright','I lose myself in HIM','whole life revolve around','be whole world']],
 [22,16,'hiding a want',['~NO tell anyone what I','feel dirty for want','ashamed .. want|like','NO let anyone know I like','something wrong with ME for want','too much for HIM','NO meant to|suppose want','embarrass to say what I like']],
 [23,16,'using closeness to feel wanted',['sleep with .. feel wanted|better|something','go home with stranger|somebody|someone','sleep around','sleep with anyone','sleep with people','one night stand','so I feel want','wake up next to stranger']],
 [24,16,'keeping pleasure at a distance',['NO let HIM touch ME','cant stand HIM touch','cant relax and enjoy','~NO enjoy anything|it','NO want to be touch','~cant enjoy','flinch when THEY touch','NO let myself enjoy','NO touch each other','sleep in spare room','separate bed|room','nothing excite','~NO look forward to anything|it','NO do anything now|anymore|fun']],
 [25,18,'a feeling used as a lever',['if I cry THEY','THEY make ME feel guilty|bad','THEY guilt trip','guilt trip','THEY threaten to leave','THEY use it against','THEY play victim','THEY turn on tear|waterworks','THEY hold .. over ME','THEY sulk','THEY blackmail','THEY punish ME','so THEY feel bad']],
 [26,18,'small things landing hard',['take everything to heart','take it personal','one comment and','one word and','MY day be ruin','too sensitive','every little thing get|hurt|upset','I be raw','skin be thin','thin skin','everything get to ME','NO take joke','NO know what to do when .. nice','cant take present|help|gift','THEY nice|kind to ME','give|gave present back','rather do it myself than','NO let anyone help|pay|give|do','cant accept help','cant let anyone pay|help','cant ask for help','hate ask for help']],
 [27,14,'living in a picture of another life',['day|time daydream','daydream about','~imagine we','imagine .. different|life|other','make up scenario','live in MY head','pretend I be fine|okay|someone|happy','pretend .. life|job|we','~wish I live']],
 [28,14,'a person put on a pedestal',['barely know HIM and','hardly know HIM and','THEY cant do anything? wrong','think sun shine','fall for HIM hard|fast|already','on pedestal']],
 [29,18,'a mind that keeps going back',['cant get HIM|it out of MY head','out of MY head','~check HIS page|profile|instagram|story|facebook','cant stop think about|of','~think about HIM all|every|constantly','~keep go back to','think about nothing else','on MY mind all|constantly','look .. up online every','check MY phone every','~I keep look at HIS']],
 [30,16,'feeling bad for something good',['cant sit down without','feel bad when I buy|rest|eat|enjoy|spend|have','feel guilty for|when .. rest|enjoy|buy|day|relax|sit|nice','feel bad for enjoy|laugh|be happy','NO deserve treat|break|rest|holiday','cant treat myself','I have to earn it']],
 [31,18,'other people deciding their worth',['need people|HIM|everyone to like','want people|HIM|everyone to like','cant decide until','ask everyone what I should','what will people think','what people think of','care what people|everyone|THEY think','want HIM to be proud','THEY NO say THEY be proud','THEY NO proud of','NO once say .. proud','~try to impress','want HIS approval','NO good enough for HIM','keep everyone happy','if I say no THEY']],
 [32,18,'feeling spilling over',['cry at drop','all come pour|flood|out of ME','in flood','bawl MY eye','cry MY eye','burst into tear','cant stop cry','NO control MY emotion','emotions all over','I be all over place','lose it completely','laugh to scream|cry','I explode']],
 /* solar */
 [33,14,'a head held high at a cost',['NO go to beg','I NO beg','rather struggle|die than ask','NO give HIM satisfaction','NO let HIM see ME cry','too proud','NO admit I be','swallow MY pride','hurt MY pride']],
 [34,14,'knowing better than the room',['know better than any|all|them|everyone','lost without ME','I be cleverest|smartest|best one','nobody know .. better than ME','~I could do HIS job']],
 [35,18,'measuring against somebody',['cant bear .. do better','THEY do better than ME','cant stand lose','~start after ME','promote over|before|instead|ahead','pass over for','~THEY get MY job|promotion|desk|place','~get promoted and','~give MY job|desk|role','younger than ME and','THEY get picked|chosen over']],
 [36,22,'anger in the body',['fist through','make MY blood boil','blood .. boil','see red','want to hit|punch|strangle|throttle|slap|kill|scream','could have throw|kill|punch|strangle|hit|scream','wind ME up','under MY skin','~drive ME mad|crazy|insane|nuts','drive ME up wall','~get on MY nerve','do MY head in','piss ME off','piss off|at','livid','fume','lose it with|at','lose MY rag|shit','have it up to here','up to here with','how dare','who the hell do|be','make ME so? angry|mad','I snap at|and|$','screw ME over','fuck ME over','take piss','THEY rip into ME','~what =joke','NO have right to','hate the? way THEY','~sick of be','THEY be .. asshole|arsehole|bastard|prick|cunt|dick|twat','asshole|arsehole|bastard|prick','throw|smash|slam|kick door|phone|plate|glass|chair|wall|laptop','throw it at|across','steam come out','~I scream at','~swear at|swore','so do with']],
 [37,16,'somebody found wanting',['what kind of .. do','who do that','make ME roll MY eye','roll MY eye','people like that','how can anyone|people|you|somebody','call herself|himself|themselves mother|father|friend','THEY should be ashamed','NO shame','what sort of person']],
 [38,18,'a due that did not come',['I deserve better','I deserve more','I earn it and','give it to someone|somebody|HIM else?','be NO fair','so unfair','NO fair that','~should be mine','~I be promise','NO what I sign up','THEY NO give ME credit']],
 [39,16,'pushing back at an order',['nobody tell ME what','NO tell ME what to do','NO let HIM tell ME|boss','THEY tell ME what to do','just because THEY say','tell ME how to run|live|raise','boss ME about|around','THEY tell ME to smile|quiet|shut|calm','who be THEY to tell','NO be tell']],
 [40,18,'not being allowed a mistake',['if it NO perfect','have to be perfect','be perfect or','rewrite it|the email|every','redo it|the email|the whole|work|everything','have to get it right','cant make mistake','one mistake and','NO room for mistake','still NO right','NO finish .. start','check it over and','start again from scratch']],
 [41,16,'making it happen by pressing',['push and push','~until|till THEY say|agree|give','if it kill ME','force myself|HIM to','make myself do|go|eat|get','~I have to push','work sixty|seventy|all hour','~work myself into','NO day off','~NO take day off','NO stop work','burn candle']],
 [42,16,'no give when things move',['MY way or','cant cope when .. change','cant handle change|when','have to be do MY|same|right','NO like change|surprise|it when','stuck in MY way','if plan change','that be how it have to']],
 [43,20,'a score that is still open',['NO forgive HIM','cant forgive HIM','NO forget what THEY','~I do all work|housework|cooking','~THEY take credit','take credit for','~take MY idea|credit','THEY steal MY idea|money|work|job|credit|life|childhood','hold it against','still make ME mad|angry','still angry|mad|bitter about','under bus','throw ME under','~after all THEY do to','THEY get away with','NO even say sorry','THEY NO apologise|apologize|sorry','THEY can go to hell','can go to hell','talk over ME','talk down to ME','NO even say thank','~THEY use ME','THEY move goalpost','take ME for granted','THEY only call|ring|text|come|want when|if']],
 [44,20,'feeling not worth it',['NO deserve HIM|any|it|this|that|love|nice','NO go to be good enough','NO good enough','NO be good enough','too good for ME','why would anyone','nobody would want','waste of space','I be NO worth','people like ME NO','NO amount to','never amount','~I be too old|fat|stupid|ugly|broken|much','wait for THEY to realise|realize','THEY could do better than ME','be NO confident','NO believe in myself','I feel invisible|small','I be mistake','I be nothing']],
 [45,20,'tomorrow already going wrong',['~what if I|THEY|it .. go|leave|lose|die|find|fail|fall|wrong|NO','cant stop think about','~up all night','run through .. head','~NO sleep','lie|lay awake','bad feeling about','other shoe','could go wrong','go to go wrong','sick with worry','worry sick','NO switch off','cant switch off','cant relax','mind NO shut|stop','head NO shut|stop','dread','butterfly in','toss and turn','~something bad','I be brace','on edge','~worry about','what be I go to do','NO know what|how .. go to do','freak out','wait for test|scan|biopsy|blood result']],
 [46,20,'turning on themselves',['I be so? stupid|thick|dumb|useless|pathetic|disgusting|fat|ugly','beat myself up over|about it','beat myself up','~kick myself','NO get anything right','cant do anything right','what be wrong with ME','something wrong with ME','I hate myself','I be such .. idiot|failure|loser|mess|disappointment|joke','I be failure|fraud|loser|idiot|=joke|disappointment|imposter','like total|complete? loser|failure|idiot|fraud','~I mess .. up','~I screw .. up','I fuck .. up','~I blow it','I always mess|ruin|fail|lose|pick|get|end|choose','I NO finish anything|what','~I fail','how could I be so','I hate the? way I look','hate MY body|face','should have know better','I be bad|terrible|rubbish|hopeless with|at','kind of person who ruin|fail|break|let|lose','find ME out','I embarrass myself','~I make fool']],
 [47,16,'having to come out on top',['last word','cant let HIM win','~NO let HIM win','argue until|till','NO back down','NO let it go','~have to win','prove HIM wrong']],
 [48,14,'looking down to stay up',['beneath ME','NO mix with','above that','surround by idiot','I be better than','NO in MY league','waste MY time on']],
 /* heart */
 [49,24,'wanting harm to come',['hope THEY rot|die|suffer|burn|choke','cant stand sight','want HIM to suffer|pay|hurt','hate HIS gut','I hate HIM$','I NO want to see HIM again','dead to ME','want revenge','get HIM back for what','glad THEY be dead']],
 [50,18,'love held back as an answer',['silent treatment','give HIM cold','NO speak|talk to HIM for|since|in|anymore','~we NO speak|talk','NO speak in|for .. year|month|week|day','~NO say word to','NO speak in|for','go quiet for','~I do everything for|around|here|while','~while I clean|cook|iron|tidy','~while I do everything|it|all','~THEY just sit there','THEY NO lift finger','~THEY NO help','THEY NO even ask|notice','I be one who do|have|pay']],
 [51,20,'no mercy for themselves',['cant forgive myself','NO forgive myself','terrible|bad|awful|horrible|rubbish mother|mum|mom|father|dad|parent|friend|wife|husband|daughter|son','bad person','I be monster','never forgive myself','I fail MY','I hurt HIM and','if I have call|stay|be|go|say|know|keep|listen|stop']],
 [52,26,'trust broken by somebody close',['go behind MY back','behind MY back','~tell everyone MY|what I','cheat on ME','THEY cheat on','THEY cheat$','THEY be cheat','have affair','~see someone|somebody else','THEY sleep with someone|HIM','~find message|text|receipt|letter from|on|in','~find .. on HIS phone','THEY read MY message|diary|text|phone|email|letter|journal','stab ME in','stab in back','THEY betray','marry MY ex|best|friend|sister|brother','with MY best friend','I trust HIM and','break HIS promise','~THEY promise .. and|but','THEY tell ME THEY would|will never','~THEY show other','turn on ME','~out of blue','~come out of nowhere','NO see it coming','cant believe THEY would|do|say|leave','cant believe what THEY','~find out from','~find out THEY','THEY have be lie']],
 [53,22,'nobody there',['nobody I can call|talk','NO have anyone','NO have anybody','nobody to call|talk|tell','~eat .. alone|on MY own','spend .. alone|on MY own','on MY own again','weekend on MY own','house be so|too quiet|empty','house feel empty|quiet','go home to empty','THEY go and I','~nobody .. ask|call|come|text|ring|visit','nobody talk|speak to ME','~NO text ME? back','~NO call ME? back','~THEY NO call|text|ring|reply|answer|message ME|once|for|until|all','THEY NO call|text|ring|reply|answer$','~go to voicemail','feel so? alone','feel invisible','~NO say word','~nobody say good|word|anything|hello','~sit there .. alone','miss HIM','homesick','low|down at moment','~bit low','NO great place','NO in good place','rough|hard|shit|awful|terrible day|week|month|year']],
 [54,18,'giving until there is nothing left',['put everyone else first','~put HIM first','give up everything for','give up MY job|career|life|dream|friend','I sacrifice','sacrifice everything','after everything I','nobody ask how I','NO ask how I','I look after everyone|everybody','NO time for myself','give and give','do three|two people|person job','I give .. year of MY','I give THEY everything']],
 [55,22,'reaching for somebody gone',['give anything to|for','~one more day|hour|time with','still set HIS place','keep expect HIM','expect HIM to walk|come|ring|call','wish THEY be|could here|come|back','NO without HIM','first christmas|birthday|year|summer without|since','~without mum|mom|dad|mam','still wear HIS','~HIS side of bed','still .. smell','still have HIS voicemail|message|number','cant delete HIS','NO get to say goodbye|bye','NO say goodbye','THEY would have be','would have be HIS','~NO there to see']],
 [56,20,'shut so nothing gets in',['NO let anyone|people|anybody|HIM in','NO go through that again','push people|everyone|HIM away','arm length','keep people out','MY guard up','put up wall','wall up','build wall','bounce off','NO let myself feel','NO get close to','rather be on MY own than','learn NO to need|trust','~NO need anyone|anybody','NO let HIM get close','~NO talk about it','~NO tell anyone that|about|what|how','I NO tell anyone$','keep it to myself']],
 [57,14,'giving with a bill attached',['after all I do','so THEY owe','only help so|because','THEY will owe ME','remind HIM what I','NO after what I do for','least THEY could do']],
 [58,18,'waiting for what was hoped',['think THEY would at least|care|call|come|stay|change|help|be','THEY forget ME|who','forget MY birthday|anniversary|name','THEY could at least','at least THEY could','THEY say THEY would .. but|and THEY','~THEY promise','~THEY NO show|turn up','stand ME up','~THEY be suppose|mean to love|protect|be|help|look|care|come|call','I wait and? .. THEY|nobody','I wait for hour|HIM','~let ME down','~THEY NO come','I expect more']],
 [59,18,'the cause put on somebody',['all HIS fault','be HIS fault','if it NO for HIM','all because of HIM','happen because of HIM','THEY ruin MY life|christmas|wedding|birthday|day|childhood','THEY ruin everything','THEY make ME do|this','look what THEY do to|make ME','THEY do this to ME','THEY be reason','blame HIM','THEY cost ME']],
 [60,18,'love that is only a picture',['smile for photo|camera|picture','say THEY love ME but|and','~NO show it','NO love HIM anymore','go through motion','all for =show','it be for =show','keep up appearance','for sake of kid|children','perfect family','NO mean it when','stay for kid|children','look happy but','feel like flatmate|roommate','just pretend to|we']],
 [61,24,'being left out or left',['~NO invite','~NO ask ME to|if','~THEY leave ME','~leave ME for|at|there|behind','~THEY leave when I','THEY leave us','walk out on ME|us','~THEY walk out on|after|when|halfway|last|$','dump ME','be|get dumped','want divorce','THEY pack HIS bag and|$','HIS stuff|things be go|gone','~NO want ME','THEY NO want to know','~NO on list','~NO pick|choose|chose ME','pick .. last|over ME','go|carry|do .. without ME','THEY block ME','THEY ignore ME','talk about ME like','NO one that people','~kick ME out','~throw ME out','NO want to be|see|marry|speak .. ME','~turn ME down','THEY hate ME','NO get job','let ME go$','let ME go from|today|yesterday|after','give ME notice','fire ME','I get|be =fired|=sacked','get =fired|=sacked on|from|after|today','get|be =laid off','lose MY job','make redundant','redundant','~walk past ME','THEY hang up on|$','put phone down on','~laugh at ME','THEY NO care$','THEY NO care about ME|MY','THEY NO care if|what|how I','THEY give ME away','string ME along','cold shoulder','left out','everyone else be|get|have pick|ask|invite|choose']],
 [62,20,'a loss not looked at',['~NO be in HIS room','NO go in HIS room','throw myself into','NO cry since|at|when|yet','cant look at photo|picture|HIS','cant talk about HIM','cant say HIS name','NO visit grave','I be fine .. since','NO deal with it','NO sink in','NO sunk in','HIS ash|thing still','keep busy so']],
 [63,16,'being needed as the proof',['I be always one who','one who fix','if THEY NO need ME','everyone rely|depend on ME','NO cope without ME','what be I for','THEY all need ME','nobody else will do']],
 /* throat */
 [64,18,'a life kept hidden',['tell HIM I be at','THEY live double','double life','live lie','keep it from HIM','~THEY NO know about ME|it','THEY NO know I owe|lose|spend|drink|smoke|gamble|quit|see','MY wife|husband|mum|mom|dad|boss|partner|kid NO know$','~I delete HIS|message|text|photo|history','~hide it from','behind HIS back','cover MY track','NO want HIM to find out','if THEY find out','I hide the? bottle|bill|letter|receipt|money|phone|scale|bruise','~I hide it']],
 [65,18,'words held back',['I NO =say anything$','~NO say word','bite MY tongue','NO speak up','cant speak','I stay quiet','~I keep quiet','keep MY mouth','~NO tell HIM how|what|I','~cant tell HIM','wish I have say','~want to say .. but','too scare to say','lump in MY throat','nobody listen','~NO listen to ME','NO let ME speak','if I speak up','NO have voice','MY opinion|say NO matter','NO|nobody ask ME what I want']],
 [66,18,'a yes that was a no',['~I say yes when','~cant say no','~NO say no','NO able to say no','~go along with','keep peace','laugh at HIS joke','to make HIM happy','agree with HIM just','NO want to upset|disappoint|rock|bother','rock boat','make myself small','I say sorry even|when|for everything','always apologise|apologize','THEY call .. night .. pick up']],
 [67,18,'saying what is not so',['lie to MY face','THEY be liar','~make up some|story|excuse','I lie to|about','I be lie','NO be honest with','THEY NO tell ME truth','swear THEY NO','~say I be fine','tell HIM I be fine|ok|okay','~find bottle']],
 [68,14,'not letting the other finish',['talk over people|HIM|everyone','~NO let ME finish','NO let HIM finish','~cut ME off','butt in','~cant get word in','finish MY sentence']],
 [69,18,'a life held up against others',['everyone MY age','everybody MY age','so? far? behind everyone|others|everybody|MY','everyone else move on','everyone else have|get .. and I','~all MY friend be|have|get .. and I','by MY age','MY brother|sister|cousin be doctor|surgeon|lawyer|married','only one in|without|who .. family|without|NO','compare myself','slow one','NO clever|pretty|smart|good as','look at HIS life','HIS life on|look','what have I do with MY','~should be .. by now','THEY be .. golden child','golden child','THEY be favourite|favorite','favourite|favorite child','THEY always take .. side','why cant you be like','NO like MY brother|sister']],
 [70,14,'a reason ready',['NO MY fault','I have be go to .. but','~NO have choice','THEY make ME do it','be NO really MY','always .. excuse','~any excuse']],
 [71,16,'a face for other people',['brave face','~different person at|when|with','put on face|smile|act|show','paint on smile','fake smile|it','wear mask','nobody know .. really','on outside','smile and nod','act like nothing|everything|I','pretend .. fine|okay|happy|nothing']],
 [72,16,'having to be right',['admit I be right','prove HIM|I wrong|right','~I tell HIM so','I be right and','~told you so','want HIM to say .. wrong|right|sorry']],
 [73,16,'talking that will not slow',['cant stop talk','talk mile|hundred|nineteen','~talk too much|fast','word .. fall|pour out','~NO shut up','message|text|call HIM twenty|ten|thirty|again|over']],
 [74,16,'talk that goes round it',['make joke of it','~joke about it','laugh it off','~change subject','NO talk about|mention HIM|it|what','brush it off','say it be nothing','nobody mention','act like it NO happen','anyway I be fine','~NO want to talk','I be fine I dont']],
 [75,18,'faith used on them',['tell ME .. god plan','NO enough faith|if','if I have more faith','use bible|scripture|god','THEY say .. manifest','universe .. lesson','live in sin','tell ME .. be sin','in god name']],
 /* third eye */
 [76,16,'a story told to get by',['convince myself','tell myself it|THEY|I','kid myself','fool myself','lie to myself','in denial','NO want to see it','pretend it NO','believe what I want']],
 [77,16,'expecting the worst of people',['everyone|people be out for','out for themselves','~nothing change','nothing ever go|work|be','NO go to change','what be point in|of try|bother','why bother','THEY be all same','men|women|people always? leave|lie|cheat|let','people let you','you cant rely|trust people|anyone|anybody|men|women','cant rely on','^ typical $','^ yeah right','living dream','father|mother|husband|boss|friend of year','great another','brilliant another|now','lovely another|so','oh great','thanks for nothing','^ big surprise','real prince|charmer|gem']],
 [78,18,'trust that will not settle',['NO believe word|HIM|anything|what','wait for catch','too good to be','~what be catch','~NO trust HIM|anyone|anybody|people|it|men|women','cant trust','what do THEY want from ME','what be THEY after','something NO add','THEY hide something','THEY be up to','be THEY tell ME truth']],
 [79,20,'a watch that never stands down',['where I can see door','listen for HIS|the? car|key|step|foot|door','hear HIS key|step|foot|car|voice','look over MY shoulder','~jump every|when','jump at noise|sound|shadow','sleep with light|one|door|phone','cant sit with MY back','~scan room','every time phone|door|bell','NO let MY guard','check HIS mood','waiting for HIM to turn|show|come|kick|explode','HIM go to turn|show up']],
 [80,14,'one rule with no room',['only one right way','raise to NO question','NO question it','~that be just how it','rule be rule','with us or','NO allow to question|ask|think','because bible|book say']],
 [81,18,'thinking that locks up',['round in circle','~round and round','~cant make up MY mind','~cant decide','go over and over','go over it','over and over in','over analyse|analyze','read into','mind go blank','MY head be mess|all','head round it','every possible','cant take it in','NO remember rest|day','all blur','NO process it','~NO believe .. hear|see|say','I just stand there','~in shock','gobsmack','I be reel','knock ME for|sideways','NO speak|word when|come','feel stun','everything go quiet|slow','out of body']],
 [82,16,'a fault seen in the other place',['accuse ME','think I be problem','blame ME for','THEY say it be MY','THEY put it on ME','turn it round|around on','make out I be','THEY be one with problem','like I be one who','point finger']],
 [83,20,'sure that eyes are on them',['~all talk about ME','talk about ME behind','people|everyone watch ME','~everyone stare|look at','people stare','~all look at ME','out to get','against ME','THEY know something','go quiet when I','laugh at ME behind','read MY message']],
 [84,20,'no longer sure what is real',['twist everything|MY|what','make ME think I be','think|feel like? I be go crazy|mad|insane','~lose MY mind','cant tell what be real','NO know what be real','THEY say it NO happen','rewrite history','THEY deny it','make ME out to','NO remember it like']],
 [85,18,'not trusting their own read',['NO know|sure if I can trust','NO trust myself','second guess','NO know if I can do|cope|trust|go','NO know if I should have','doubt myself','~do I do right','what if I be wrong','should I have say|do|know','~NO know what to do|think|say','question everything']],
 [86,14,'a picture the day did not match',['think .. would fix|change|different','suppose to be different|happy|best','NO how I|it imagine|picture|suppose','NO meant to be like','NO turn out how|like I|we','if I just love','happy ever after','NO what I expect|picture|plan','in ideal']],
 [87,16,'not having seen it',['should have see it','~fall for it','fall for .. again','I ignore|miss|see|should .. red flag','how do I NO see|know','I believe HIM and|when|again|every','I be so naive','take ME for fool|ride','always pick|choose|attract wrong|bad|same','give HIM another chance','keep go back to HIM','take HIM back again|and']],
 /* crown */
 [88,20,'prayer with no answer',['pray and nothing','pray .. NO answer|work|help','where be god','NO hear MY prayer','god NO listen|there|care|answer','NO sure I believe','lose MY faith','if there be god','be there god','nobody up there']],
 [89,12,'standing above needing',['NO need god','NO need help from anyone','MY own god','NO bigger than ME','I make MY own rule']],
 [90,14,'being further on than others',['more awake|evolve|spiritual','NO on MY level','NO do the? work','low vibration','I be past that']],
 [91,22,'nothing holding it up',['~what be point','NO see point','none of it mean|matter','nothing matter','nothing mean anything','NO matter anymore','NO reason to','all pointless','what be it all for','be this it','MY life be? NO go anywhere']],
 [92,14,'practice used to step over it',['meditate so','meditate instead','love and light','good vibe only','just need to manifest','raise MY vibration','spiritual instead','retreat instead']],
 [93,14,'making themselves small out loud',['say it be nothing','put myself down','play it down','be nobody|nothing special|really','anyone could|can have? do','just get lucky','be only luck']],
 [94,16,'waiting on a nod',['how many like','check MY like','nobody like MY','NO like MY post|photo','need HIM to tell|say|notice','~want HIM to notice','tell ME I be do','want recognition','~NO notice what I','~nobody notice']],
 [95,16,'carrying other people out',['have to save HIM|everyone','cant let HIM fail','everyone come to ME','everybody come to ME','with HIS problem','try to fix HIM|everyone|people|it','if I NO help','NO save HIM','keep bail','I rescue HIM|everyone']],
 [96,18,'a sentence passed',['THEY go to hell','will go to hell','burn in hell','get what come','what THEY deserve','NO forgiveness for','THEY be evil','THEY be toxic','so toxic','THEY be creep','nasty piece|to|about']],
 [97,14,'being set apart',['NO like other|everyone|them','nobody get ME','nobody understand','NO understand ME','THEY NO get it|ME','I be different from','odd one out','black sheep','difficult one','weird one','NO one know what it']],
 [98,20,'too stained to be loved',['god NO want','god NO love|forgive','cant go back to church','too far gone','NO worthy','I be sinner','NO forgive .. god','beyond save|help']],
 [99,14,'answering to nobody',['NO answer to anyone|anybody|HIM','NO bow','NO kneel','NO apologise|apologize for','watch ME try','what THEY go to do about']],
 [100,16,'turning from what is known',['NO want to know','NO want to hear','rather NO know','put MY head in sand','head in sand','~I ignore it','~NO open letter|post|envelope|email|app','~it be NO true','~cant be true']],
 [101,18,'walking away from faith',['stop go to church|mass|temple|mosque','NO pray anymore','stop pray','NO believe in god|anything|it anymore?','leave church','turn MY back on god','~NO go to church']],
 [102,18,'afraid of being punished',['god .. punish','be punish','be this punishment','punish for','god be angry','I be go to hell','will be judge','strike ME down','pay for what I do']],
 [103,20,'anger at God',['how could god','why do god','why would god','god take','THEY take HIM too|from ME soon?','scream|shout at sky|god','angry at|with god','hate god','what have I do to deserve','why would HIM do this to']],
 [104,20,'having lost who they are',['forget who I be','~NO know who I be','NO recognise|recognize myself|ME','lose sight of','~use to be somebody|someone|fun|happy|so','use to have dream','I be shell of|now','NO feel like myself|ME','lose myself','who be I']],
 [105,16,'a good thing turned away',['find something wrong with','cant take compliment','~NO take compliment','NO believe .. compliment|nice','it will NO last','NO deserve happy|good','wait for it to end|go','too good to last','ruin good','feel nothing when .. won|win|award|good','~compliment and','cant accept']],
 [106,16,'one against all',['rather be leave alone','leave ME alone','ME against world','NO need people','people be exhaust','hate people','everyone be against','want nothing to do with']],
 [107,18,'staying at the edge',['edge of room','THEY would NO want ME','THEY NO want ME there','~I NO go because I','I NO go to party|wedding|thing','make excuse NO to','~sit by myself|on MY own','NO include ME','I cancel again|last|everything','NO leave house|flat','stay away so','better without ME','I be burden','be burden']],
 [108,16,'no arriving',['~cant sit still','NO enough for ME','I be NO enough','it be =never enough','=never enough need|want','always need next|more','NO be content','cant switch off|settle','something missing','be this all','want more and','NO satisfied','cant slow down']]
,
 /* said plainly enough to name a feeling, and pointing at no one address */
 ['Disgust@sacral',20,'the body turning from something',['THEY make ME sick','vile','disgust ME','turn MY stomach','make ME want to? throw|be sick','want to throw up','skin crawl','sicken','I feel gross','gross ME out','be gross out','give ME ick','taste in MY mouth','cant bear to look','cant be in same room','NO want to be in same','cant stand HIM','scrub myself','scrub MY','feel dirty after|about','feel contaminated|unclean']],
 ['Apathy@crown',18,'no longer minding',['NO care anymore','NO care about anything','past care','give up try|on|with','~I give up','^ whatever $','it be what it be','same as always|usual|ever','NO feel like do anything','what difference do it','cant bring myself to care','I be|feel =bored|=apathetic']],
 ['Fear@root',20,'fear, in plain words',['=threatened','=horrified','=persecuted','THEY =terrify|=terrifies|=frighten|=intimidate|=intimidates ME','make ME scared|afraid|nervous']],
 ['Shame@solar',18,'smallness, in plain words',['feel|make =inferior|=insignificant|=vulnerable|=weak|=small','I be =inferior|=insignificant|=weak']],
 ['Shock@eye',22,'the mind not catching up',['I be =stunned','leave ME speechless','lost for word','jaw drop|hit','floor ME','pull rug','bolt from','NO expect that|it at','hit ME like','bombshell']],
 ['Sad@heart',20,'low, in plain words',['I be crestfallen','heart sink','heart ache','break MY heart','feel so? low|blue|rubbish|down','cry myself to sleep','wind out of MY sail','feel like spare','=disappointed','=victimized','wish thing be different','I be shattered by']],
 ['Anger@solar',20,'anger, in plain words',['last straw','spit feather','throw it back in MY','rub MY nose','hang ME out|hung','hang out to dry','see|saw red','bite HIS head off','at end of MY rope|tether','test MY patience','how many time do I have to','=indignant|=infuriated']],
 ['Anticipation@solar',18,'braced, in plain words',['bag of nerve','bundle of nerve','hang by thread','head above water','weight of world','at MY wit end','wit end','pin and needle','on pin','bite MY nail','NO settle until|till','so much to do','too much on MY plate|mind','I be|feel =pressured|=rushed']]
];

/* FEELING ONLY. A saying already read, whose seat was known and whose child
   emotion was guessed from the seat, so "I feel nothing" was filed as anger.
   The key is LEX's or PHRASES' own, the child emotion is what the words say.
   Same seat, same amount: only the guess is replaced. */
var EVERY_FET={
 Apathy:['felt nothing','feel nothing','feeling nothing','numb to','whats the point','what is the point','running on empty',
  'on autopilot','going through the motions','get through the day','just want to get through','one foot in front','no energy left','fed up',
  'pointless','no point','see no point','dont see the point','cant see the point','no purpose','purposeless','aimless','meaningless','nothing matters','resigned'],
 Anticipation:['cant stop','cannot stop','keep checking','kept checking','cant switch off','overthinking',
  'racing thoughts','going over it','knot in my stomach','knots in my stomach','stomach in knots','stomach dropped','pit of my stomach',
  'overwhelmed','overwhelming','swamped','overloaded','snowed under','going under','cant keep up','cannot keep up','too much to handle',
  'cant cope','cannot cope','couldnt cope','could not cope','cant think straight','couldnt think straight'],
 Shame:['not good enough','never good enough','dont feel good enough','never felt good enough','never feel good enough','too much for','mortified','disgraced','exposed','unlovable','inadequacy',
  'criticised','criticized','told me off','made me feel small','feel judged','felt judged','feeling judged','being judged','judged by','judging me',
  'put me down','puts me down','belittled','belittling','shamed','insulted','laughed at','mocked','mocking me','ridiculed','teased','bullied','bully','bullying',
  'made fun of','make fun of','makes fun of','picked on','humiliating'],
 Disgust:['disgusting','nauseous','nausea','nauseated','queasy','feel sick','felt sick','feeling sick','sick to my stomach'],
 Sad:['rough day','bad day','hard day','tough day','awful day','horrible day','terrible day','shitty day','worst day','falling apart','fell apart',
  'had a breakdown','nervous breakdown','mental breakdown','ignored','feel invisible','felt invisible','feeling invisible','im invisible','i am invisible',
  'dont feel seen','never felt seen','drowning'],
 Anger:['talks over','talking over','talked over','interrupted','cut me off','cuts me off'],
 Fear:['dont trust','do not trust','cannot trust','cant trust']};

/* HOW MUCH, in words the lexicon's own degree table does not hold. Same use. */
var EVERY_MOD={'a bit':0.6,'a tad':0.6,'a little bit':0.6,incredibly:1.8,insanely:1.8,seriously:1.6,super:1.6,terribly:1.7,
 fucking:1.7,bloody:1.6,unbelievably:1.8,ridiculously:1.7,horribly:1.7,'so fucking':1.8,'so bloody':1.7};

/* ORDINARY THINGS. A weight word or a saying whose first plain word after it is
   one of these is about a biscuit, a printer or the stairs, and reads nothing:
   "sick of this song", "gave up on the crossword", "shaking from the coffee".
   No person, no money, no home, no illness and no word a person could be hurt
   through is on this list, and a word that could go either way is left off. */
var EVERY_ORDINARY=('advert balloon balloons barbecue bean beans biscuit biscuits bread breakfast broccoli bulb bulbs bus cake cakes cheese chess chips chocolate '
 +'coffee cold cooking crisps crossword curry curtains cushion cushions dessert dishwasher draught eggs film fish football game gardening glue goose gym '
 +'hat heat hill hoover hoovering housework ironing jeans jigsaw jumper kettle key keys ladder leftovers lego marmite maths maps match meetings microwave milk mushrooms '
 +'olives onions oven packaging paint paperwork parking parsnips party pasta photo peas pizza plate plates playlist popcorn pothole potholes printer pub pudding puzzle '
 +'queue queueing queues quiz quote rain rollercoaster run salad sandwich sausages scarf shed shoes shoelace shopping show sofa song songs soup spade sprouts stairs starter '
 +'stereo sugar sunburn supermarket sweets swim tango tap tea telly tile tiles toast toaster toilet traffic tune tv tyre umbrella update updates vacuuming veg '
 +'vegetables walk wallpaper washing weather weeds wifi wind winter').split(' ');
/* A GLAD SENTENCE. With one of these in it, a saying that names no feeling is
   not read; a feeling she names still is, so a mixed line keeps both sides. */
var EVERY_GLAD=['lovely','loved it','love it','loved every','bliss','heaven','happy tears','in a good way','in stitches','best day','best night','well done','brilliant fun','so much fun','worth it','good news','all clear','cant wait','routine'];

/* PLAIN USES. A feeling word beside one of these is about a thing and is not a
   feeling, so it reads nothing: a phone that died, tight jeans, dying for a
   coffee. [the word as typed, words before it, words after it]. */
var EVERY_THING=[
 ['dying',[],['for','to']],
 ['died',['phone','battery','laptop','car','engine','tablet','plant','plants','wifi','torch','signal','boiler','kettle','telly','tv','computer'],[]],
 ['dead',['phone','battery','laptop','car','engine'],['battery','batteries','end','line','heat','easy','good','simple']],
 ['smashed',[],['it','avocado','potatoes','burger','patty']],
 ['tight',['jeans','shoes'],['jeans','fit','shoes','trousers','dress','schedule','budget','deadline','space','squeeze','corner','top','shirt','lid','turn']],
 ['shock',[],['absorber','absorbers','horror']],
 ['shocks',[],['need','are']],
 ['sad',[],['clown','song','songs','film','movie','ending','book','story']],
 ['hungry',['im','am','was','so','are','were','get','got','getting','bit','really','always','you','we','he','she','they','pretty','not'],[]],
 ['cried',['laughed until we','laughed until i','laughed till we','laughed till i','laughed so hard i','laughed so much i'],[]],
 ['starving',['im','am','was','absolutely','were'],[]],
 ['guilty',[],['of buying','of eating','of watching','pleasure','pleasures']],
 ['empty',['the','an','half','nearly','almost'],['fridge','bottle','bottles','tank','box','boxes','cup','glass','seat','seats','plate','bin','slot','page','packet','street','streets','train','bus','bins','dishwasher']],
 ['flat',['the','a','my','our','his','her','new','rented','their','this','tiny','two','bed'],['tyre','tire','screen','battery','white','pack','whites']],
 ['blank',['a','the'],['page','sheet','cheque','check','canvas','cd']],
 ['cold',['the','a'],['water','beer','drink','weather','snap','front','call','brew']],
 ['lost',['i','we','he','she','they','ive'],['my keys','my wallet','the remote','my glasses','the game','a sock','my phone','my umbrella']],
 ['hurt',[],['the feelings of nobody']],
 ['crushed',[],['garlic','ice','velvet','chilli','tomatoes','biscuits']],
 ['frozen',['the','a','some','of'],['peas','pizza','food','chips','yoghurt','yogurt','berries','fish','veg','aisle','section','shoulder']],
 ['shaking',[],['the bottle','the tin','the box']],
 ['hate',[],['mushrooms','olives','marmite','coriander']],
 ['craving',[],['pizza','chocolate','a coffee','chips','crisps','sushi','a curry','ice cream','something sweet']],
 ['restless',[],['leg','legs']],
 ['screaming',[],['deal','deals']],
 ['hit',['a','big','biggest','the','smash'],['song','single','show','the gym','the shops','the road','the sales','the button','the target','snooze']],
 ['left',['turn','turned','go','on','my','the'],['turn','lane','hand','side','luggage','over','foot','early','work at','for work','the house at']]];

/* SPELLING. What a phone, a tired thumb or a microphone turns a word into,
   when the slip is a real word or too short for the one letter rule in
   engine/sniff.js. typed: meant. */
var EVERY_SPELL={greif:'grief',greive:'grieve',angrey:'angry',angery:'angry',lonley:'lonely',lonly:'lonely',
 scarred:'scared',scard:'scared',afriad:'afraid',affraid:'afraid',asshamed:'ashamed',ashmed:'ashamed',guity:'guilty',
 gulity:'guilty',giulty:'guilty',anxous:'anxious',anxios:'anxious',anxiuos:'anxious',nervus:'nervous',stupit:'stupid',
 stuipd:'stupid',usless:'useless',uselss:'useless',hopless:'hopeless',jelous:'jealous',jelious:'jealous',
 worred:'worried',worryed:'worried',tierd:'tired',exausted:'exhausted',exhuasted:'exhausted',
 embarased:'embarrassed',embarassed:'embarrassed',embarrased:'embarrassed',humilated:'humiliated',
 betryed:'betrayed',beleive:'believe',beleived:'believed',cheeted:'cheated',lieing:'lying',
 cryed:'cried',balling:'bawling',freind:'friend',freinds:'friends',noone:'nobody',alot:'lots',definately:'definitely',
 wierd:'weird',fustrated:'frustrated',frustated:'frustrated',releived:'relieved',disapointed:'disappointed',
 dissapointed:'disappointed',overwelmed:'overwhelmed',overwhelemed:'overwhelmed',depresed:'depressed',
 heartborken:'heartbroken',abandonded:'abandoned',lonelyness:'loneliness',resentfull:'resentful',
 terrifed:'terrified',terified:'terrified',furius:'furious',shoked:'shocked',panicing:'panicking'};

/* WORDS THE ONE LETTER RULE MUST LEAVE ALONE. A long word one letter away from
   a word the sniffer knows, and a real word in its own right. Made by checking
   every known word of seven letters or more against an English word list, kept
   here because the engine may not read a file. */
var EVERY_REAL=('accuser accuses assholes bastards belittle betrayer braising braking braving breakups bullies calling carving cheater '
 +'confidant confidants consent contend contents contest context convent crashed crating cravings created criticises '
 +'criticize criticizes crusher crushes crushing crusted deceive deceiver deflated deleted deplete depletes depresses '
 +'deserter deserved disgrace disgraces disgusts dismisses divorcee downing drainer dreamed dreamer dreaming droning '
 +'drooning drowsing embarrasses engaged evaporate exclude excludes exposes fatigued fattened flatten flattered flatters '
 +'flinches frazzles frustrate frustrations griever gruelling homeless hopefuls horribly horrifies humiliate humiliates '
 +'hunting hurling hurtling ignores infuriate infuriates inspire inspires insulated insulting interior interrupt '
 +'intimated invalidate invalidates irrigated irritates isolate isolates laugher manipulate manipulates meltdowns '
 +'miscarriages miserably molester morning neglects negotiators nightmares outrage outsider ponding pouncing pressure '
 +'pressures provoke regress reigned reigning rejecter relented relenting relieving relining renting repenting replacing '
 +'replying repulse reseated resending resetting reviving revolved revolver revolving ridicule ruination rusting scammed '
 +'sceptical scouted scouting screamer setting settler settles shading shallowed shaming shaping sharing sharpening '
 +'shaving shedding shooting shorted shotting slammer slapped slapping slashed slimmed smashes snaking snipping soaking '
 +'soaping sobbings spammed spitting spoofed spooned spouted spouting sprouting staking stamped stashed straggling '
 +'streamed streaming stresses subbing surprised surprises suspicions swallower swapped swapping tensions terribly '
 +'thickened thrusting tracked trebled tremble trucked trussing undervalue undervalues victimise victimised weeding '
 +'wheezing widower windowed withdraw withdraws worrier worries wounder wrenched yelping').split(' ');

/* ENDINGS of a word the lexicon already holds, when the reading is the same:
   its seat, amount and feeling are the listed word's own. A list and not a
   rule, for the reason the fold in engine/lexicon.js gives: "crushing" is as
   often good news as bad and "interesting" is not an ending of anything felt. */
var EVERY_FORMS={exhausted:'exhausting',petrified:'petrifying',cheated:'cheats',deceived:'deceiving',betrayed:'betraying',
 mortified:'mortifying',dread:'dreads dreading',paralyzed:'paralyzing',paralysed:'paralysing',numb:'numbing',
 hate:'hates hated hating',abandoned:'abandons',ignored:'ignoring',insecurity:'insecurities',anger:'angers angered',
 fear:'fears feared fearing',shock:'shocked',worry:'worries',stressed:'stressing',abuse:'abuses abusing',
 molested:'molesting',rape:'raping',annoyed:'annoying annoys',irritated:'irritating irritates',frustrated:'frustrates',
 enraged:'enraging',infuriated:'infuriating infuriates',ridiculed:'ridiculing ridicules',insulted:'insulting insults',
 mocked:'mocks',bully:'bullies',disgusted:'disgusts',revolted:'revolting',sickened:'sickening',vomited:'vomiting',
 upset:'upsets upsetting',grieve:'grieves',depressed:'depressing',devastated:'devastating',excluded:'excluding excludes',
 neglected:'neglecting neglects',manipulated:'manipulating manipulates',horrified:'horrifying',threatened:'threatening',
 disappointed:'disappointing',nightmare:'nightmares',blamed:'blames blaming',accused:'accuses accusing',
 panicked:'panicking panics',frightened:'frightens',scared:'scares scaring',embarrassed:'embarrasses',
 misery:'miseries',humiliated:'humiliating humiliates',overwhelmed:'overwhelms',despair:'despairs despaired',
 screaming:'screamed screams'};
