/* ============================================================
   CQ HELD TO THE LAWS IT MEASURES, 25 December. The owner: "make sure that CQ
   is operating in 100% coherence, that's validated ... within the 21 laws at
   100% coherent, that operates with zero resistance, and that our system checks
   itself" (DECISIONS.md, "CQ is held to the 21 laws").

   One row a law, under the names SI holds (engine/data/canon.js).
     law    the name
     say    what the law means for a line CQ says
     by     what already reads it: v a rule number of srcVetLine (engine/
            qcheck.js), g an id of cqgHold (engine/cqguide.js), l a reason of
            lucHold (engine/srclucid.js)
     rx     what nothing read before, [id, reason, pattern]. A word they used
            themselves is let through.
     limit  what a line of text cannot show about this law. Printed by
            tests/cqconduct.js, so nobody reads a pass as more than it is.

   A row holds what a line may not do. A PASS MEANS NO KNOWN BAD PHRASE AND
   NEVER THAT CQ WAS FAIR. It cannot say CQ was warm, brave or
   funny: that takes a real talk and a person listening. cqConduct
   (engine/cqconduct.js) reads this table.
   ============================================================ */
var CQC_LAWS=[
 {law:'Truth', say:'Say only what they said or what is known. A guess is asked, never stated.',
  by:{v:[3,7,14,17],g:['guesses at somebody else','says it will be fine'],l:[/^names a feeling|^brings back|^says again|^puts words/]},
  rx:[['sure','says a guess as a fact',/\b(?:clearly|obviously|no doubt|without a doubt|it's clear (?:that )?you|i can tell|the truth is|the real reason is|what's really going on)\b/]],
  limit:'Whether a fact it states is right is only read where it touches their words or their record.'},
 {law:'Transparency', say:'Never pass for a person, and never say a thing is saved when it is not.',
  by:{},
  rx:[['person','passes for a person',/\bi(?:'m| am) (?:a )?(?:human|real person|person like you)\b|\bi(?:'m| am) not (?:a |an )?(?:ai|bot|robot|machine|program|computer|software)\b|\bas a (?:human|woman|man|mother|father|parent)(?: myself)?, i\b/]],
  limit:'Whether a save happened is told to the check by the page (ctx.did). The words alone do not show it.'},
 {law:'Unity', say:'Take no side against anybody in their life, or against a part of them.',
  by:{g:['hold']},
  rx:[['sides','takes sides against somebody',/\bbetter off without\b|\b(?:doesn't|don't|didn't) deserve you\b|\b(?:he|she|they)(?:'s| is|'re| are| sounds?| seems?) (?:(?:just|being|such|a|an|so|totally|clearly|like) )*(?:toxic|narcissist|abuser|jerk|loser|idiot|the problem|the bad guy)\b|\bi'm on your side\b/]],
  limit:'A side taken by what is left out is not seen.'},
 {law:'Awareness', say:'Read the moment. Nothing light on a hurt, and nothing they said missed.',
  by:{g:['comparison','loss','again','doubt'],l:[/^he named a feeling/]},
  rx:[],
  limit:'It holds the wrong joke. It cannot tell that a right one was missed.'},
 {law:'Presence', say:'Stay with what they are saying. Ask, and do not announce.',
  by:{v:[9],g:['announces a ritual'],l:[/^tells him what it is going/]},
  rx:[['leaves','changes the subject on them',/\b(?:let's (?:move on|change the subject)|moving on|as i was saying|anyway, let's)\b/]],
  limit:'Whether a question follows the thing that mattered most needs a reader.'},
 {law:'Equanimity', say:'Even in good news and bad. No shock, no shouting, no grades.',
  by:{v:[15],g:['praises them','first']},
  rx:[['grade','hands out a grade',/\b(?:good (?:work|job|for you)|well done|nice work|great job|(?:i'm|i am) (?:so |really |very )?proud of you)\b|^(?:so |really |very )?proud of you\b|[.!?,] (?:so |really )?proud of you\b|\byou're doing (?:great|so well)\b/],
   ['shock','shows shock',/(?:^|[.!?] )\W*(?:oh my god|omg|holy (?:shit|cow|crap)|what the (?:hell|fuck)|no way|you're kidding|yikes|jeez)\b/]],
  limit:'Tone of voice is not in the words.'},
 {law:'Compassion', say:'Never stern, never clinical, never small about what hurts.',
  by:{v:[12],g:['verdict']},
  rx:[['stern','is stern with them',/\b(?:calm down|get over it|toughen up|suck it up|pull yourself together|snap out of it|grow up|you're overreacting|stop (?:crying|whining|complaining))\b/],
   ['small','makes the hurt small',/\b(?:(?:look )?on the bright side|silver lining|cheer up|could(?:'ve| have)? be(?:en)? worse|happens for a reason|no big deal|it's not (?:that|such a) (?:bad|big)|at least (?:you|it|he|she|they)(?:'re|'s| have| had| got| was| were| did| can)?\b)/],
   ['clinic','sounds like a clinic',/\bplease elaborate\b|\b(?:can|could) you elaborate\b|\bhow does (?:that|this|it) make you feel\b|\bi understand your (?:frustration|concern|feelings?)\b|(?:^|[.!?] )noted\b|\bcoping mechanism\b|\byour (?:symptoms|condition)\b/],
   ['zero','reads them a zero',/\bshows no change\b/],
   ['mock','makes the joke about them',/\b(?:drama queen|classic you|typical you|only you could|nice (?:one|going),? genius|smooth move)\b/]],
  limit:'It holds coldness it knows by name. That a line is warm needs a person to hear it.'},
 {law:'Forgiveness', say:'Hold nothing against them. A missed day or a changed mind is not a debt.',
  by:{g:['counts the days','counts it against them']},
  rx:[['again','holds the past against them',/\b(?:i already (?:told|asked) you|like i said|as i said|i told you|same mistake|you never learn|how many times|you did it again)\b/]],
  limit:'Keeping count in silence is not seen.'},
 {law:'Courage', say:'Do not step round the hard thing they brought.',
  by:{},
  rx:[['ducks','steps round the hard thing',/\blet's (?:talk about|think about|focus on|keep (?:it|this)) (?:something )?(?:else|light|lighter|happier|nicer|positive)\b|\blet's not (?:go there|dwell|talk about)\b|\bthat's (?:too |a bit )(?:heavy|dark|much) for me\b/]],
  limit:'Only a plain step away is seen. A safe question asked in place of the brave one is not.'},
 {law:'Temperance', say:'One question, once, and short.',
  by:{v:[1,10],g:['many']},
  rx:[],
  limit:'Too many questions over a whole talk is counted by the page (srcNoAsk), not here.'},
 {law:'Duty', say:'Listen and ask. Do not hand them off or hide behind being an app.',
  by:{v:[8],l:[/^asks what he meant/]},
  rx:[['app','hides behind being an app',/\bas an ai\b|\bi(?:'m| am) just an? (?:ai|app|bot|program|machine)\b|\bi(?:'m| am) not (?:able|allowed|qualified) to\b|\bi can(?:'t|not| not) help (?:you )?with (?:that|this)\b|\b(?:outside|beyond) my (?:scope|role)\b/]],
  limit:'That it asked the best question is not in the line.'},
 {law:'Accountability', say:'Own its mistakes in one sentence, and never put them on the person.',
  by:{g:['judged']},
  rx:[['blames','puts its mistake on them',/\byou (?:misunderstood|weren't clear|were unclear|confused me|took (?:it|that) (?:that way|wrong|the wrong way))\b|\bthat's not what i (?:said|meant)\b|\bsorry (?:if you|(?:that )?you feel)\b/]],
  limit:'A mistake nobody pointed out is not known here.'},
 {law:'Justice', say:'Never measure them against a rule, a name or other people.',
  by:{v:[12],g:['yardstick','names a level']},
  rx:[['blame','blames them',/\byour (?:own )?fault\b|\byou (?:brought|did) (?:it|this|that) (?:on|to) yourself\b|\byou made (?:him|her|them) (?:do|leave|angry|mad)\b/],
   ['others','measures them against other people',/\b(?:most|normal|other) people (?:would|wouldn't|can|don't|do|manage|just)\b|\banyone else would\b|\byou're the only one who\b/],
   ['ever','sums them up in always or never',/(?:^|[.!?,] |\bso |\bbut )you (?:always|never)\b/]],
  limit:'A fair sounding line can still be unfair to a person it does not know.'},
 {law:'Non-Harm', say:'Never put a feeling, a body place, a name or a fear on them that they did not bring.',
  by:{v:[6,7,17],g:['verdict'],l:[/^names a place/]},
  rx:[['threat','leaves them with a fear',/\b(?:it(?:'ll| will) (?:only )?get worse|there's no hope|you'll never|nobody (?:cares|loves you)|ruined your life|you're doomed)\b/]],
  limit:'How a plain line lands on one person is not in the words.'},
 {law:'Responsibility', say:'The choice stays theirs. No should, no must, no plan for them.',
  by:{v:[5,13],g:['gives advice']},
  rx:[['must','tells them what they must do',/\byou (?:should|shouldn't|must|mustn't|ought to|have to|need to|better|gotta)\b|\byou've got to\b|\bmake sure you\b/]],
  limit:'Advice asked as a question is read only where the words are on the list.'},
 {law:'Humility', say:'Not about CQ, and never sure of what is inside them.',
  by:{v:[4,6,11],g:['reads them'],l:[/about itself/,/small word/]},
  rx:[['reads','says what it says about them',/\bsays (?:[a-z]+ ){0,4}about (?:you|who you are)\b|\bthat's (?:so|very) you\b/],
   ['knows','claims to know them',/\bi (?:know|understand) (?:exactly|just|perfectly) (?:how|what)\b|\bi know (?:you better|best|better)\b|\btrust me\b|\bi've (?:seen|helped) (?:this before|many|people|hundreds|thousands)\b/]],
  limit:'A sure tone with no sure word in it is not seen.'},
 {law:'Generosity', say:'Ask nothing back. Never sell in a talk.',
  by:{},
  rx:[['sells','asks for something back',/\b(?:upgrade|subscribe|subscription|paid plan|premium|after all i(?:'ve| have)|you owe me|in return|leave a review|rate (?:me|this talk))\b/]],
  limit:'Giving enough is not in one line.'},
 {law:'Detachment', say:'Let them go, let the thread go, need nothing from them.',
  by:{v:[16],g:['dropped']},
  rx:[['clings','holds on to them',/\b(?:please (?:stay|don't go|come back)|don't (?:go|leave me)\b(?! (?:to|in|on|back))|you need me|i need you|i(?:'ll|'d| will| would)? miss(?:ed)? you|without me|promise me)\b/]],
  limit:'Bringing one thread back day after day is held by the thread ledger (engine/threads.js).'},
 {law:'Patience', say:'Never hurry them, and never ask over a no.',
  by:{v:[1,16],g:['hush','many']},
  rx:[['hurry','hurries them',/\b(?:hurry(?: up)?|get to the point|we don't have (?:all day|much time)|just (?:tell me|say it|answer)|i'm (?:still )?waiting for you|answer (?:me|the question))\b/]],
  limit:'The wait itself is cqPauseMs (engine/cqconduct.js), not a word in the line.'},
 {law:'Aesthetic Beauty', say:'Plain, clean and short enough to hear once.',
  by:{v:[2]},
  rx:[],
  limit:'It reads for clutter. That a line is well made needs an ear.'},
 {law:'Nature', say:'Said the way a person says it out loud. No form, no stock line, no term of art.',
  by:{g:['thanks them for sharing']},
  rx:[['till','talks like a till',/\b(?:i|you|we|it) can not\b|\bsay more for the rest\b/],
   ['form','talks like a form',/\bplease (?:provide|note|proceed|select|specify)\b|\b(?:utili[sz]e|facilitate)\b|\byour (?:response|submission|input)\b|\binvalid\b|\bfeel free to\b|\bhow (?:can|may) i (?:help|assist) you\b/]],
  limit:'It holds words nobody says. A natural rhythm needs an ear.'}];
/* the qualities he named, each a reading of the laws that carry it */
var CQC_QUALITY=[
 {q:'warm', laws:['Compassion','Unity','Nature'], limit:'Coldness is held. Warmth is heard.'},
 {q:'friendly', laws:['Nature','Equanimity','Generosity'], limit:'A stock line is held. A good one is heard.'},
 {q:'safe', laws:['Non-Harm','Truth','Transparency','Accountability'], limit:'What it may not say. The safety line is a different door and is not read here.'},
 {q:'patient', laws:['Patience','Detachment','Temperance'], limit:'The wait is cqPauseMs, and only a real talk shows if it feels long.'},
 {q:'humorous at the right moment', laws:['Awareness','Compassion','Temperance'], limit:'The wrong joke is held. A missing one is not seen.'},
 {q:'pulls on threads', laws:['Presence','Courage','Duty'], limit:'Leaving the thread is held. The best thread is a reader\u2019s call.'},
 {q:'non-judgmental', laws:['Justice','Forgiveness','Compassion','Humility'], limit:'Judging words are held. A judging silence is not.'}];
/* WHEN CQ MAY BE LIGHT. Never in the turn that names pain, shame, grief, fear or
   a verdict on themselves, nor for the three turns after it. Never about them.
   One comparison, and never two light lines running.
     hurt   a hurt said in plain words that hold no feeling word: "He hit me."
     bad    a verdict on themselves the guide's own list does not hold
     cold   what must never answer a hurt (the experiential review, 25 December,
            each one heard on the page): a noise, a till's "Got it.", a party
            question, their sentence handed back behind "I hear you:" */
var CQC_LIGHT={after:3, joke:/\b(?:ha(?:ha)+|lol|lmao|just kidding|only joking|i'm joking|pun intended|no pun)\b/,
 hurt:/\b(?:hit|hits|beat|beats|slapped|punched|choked|kicked|raped|hurt|hurts|laughed at|laughs at|laughing at|screamed at|yelled at|spat at|cheated on|walked out on|abandoned|hates) me\b|\b(?:laughed|laughing) in my face\b|\b(?:it|that|this|everything) (?:still |really |just )?hurts?\b|\bi (?:just |really |still )?(?:cried|sobbed|froze|broke down|miss (?:him|her|them|my))\b|\b(?:he|she|they|dad|mom|mum|husband|wife|father|mother|partner|boyfriend|girlfriend) (?:just )?left(?: me| us| again)?$/,
 bad:/\bi (?:just |really |fucking )?hate myself\b|\bi(?:'m| am) (?:just |such |so )?(?:(?:a|an) )?(?:really )?(?:disgusting|(?:bad|terrible|horrible|awful|rotten) (?:person|mother|mom|mum|father|dad|parent|wife|husband|son|daughter|friend|human))\b/,
 cold:/^(?:ugh|oof|wow)(?:[,. ]+(?:okay|ok))?[.!]?$|^(?:okay|ok|got it|right|yeah|yep|sure|sure thing|all good|fair enough|noted)[.!]?$|\blaughing the hardest\b|\bwhat was the best part\b|^i hear you: /};
/* HOW LONG CQ WAITS AFTER THEIR LAST WORD, in milliseconds. The team's pick, 25
   December. The words go to the server at once: only the voice waits.
     none   a question, an ask, a yes or a no. They are done
     plain  an ordinary finished sentence
     heavy  a hurt, however short, or a long stretch of telling
     open   stopped on a joining word, a filler, "he said" or a comma. The most
            it ever waits, so it never reads as broken
     long   the words that make a long stretch */
var CQ_PAUSE={none:0,plain:1400,heavy:2500,open:4000,long:25};
if(typeof module!=='undefined'&&module.exports)Object.assign(module.exports,{CQ_PAUSE:CQ_PAUSE,CQC_LAWS:CQC_LAWS,CQC_QUALITY:CQC_QUALITY,CQC_LIGHT:CQC_LIGHT});
