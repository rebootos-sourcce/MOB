/* Standalone bridge to the existing ATÜNED 3C Quick Release engine.
   No model, provider, network, profile mutation or automatic saving. */
(function(E,root){
 'use strict';
 // Narrow lexical extension to the existing rejection cue bank, not a new generator.
 // The shared engine is used for its safety gate; no generic bodily seed is used.

 // Contextual 3C rule grammar: evidence-backed domains, paired conceptual slots,
 // six progression addresses, not a copied 200-line practice. Keep all body and
 // biographical fields unknown unless the story actually supplies them.
 const domains=[
  {id:'scarcity',match:/\b(?:scarcity|financial (?:fear|insecurity|uncertainty)|lack of money|not (?:having|have) enough|run(?:ning)? out of money|survival and lack|survival fear|financial future)\b|\b(?:keep|kept|repeatedly|constantly)\s+checking\s+(?:my|the)\s+bank balance\b[^.!?]{0,160}\b(?:rent\s+(?:is|was)\s+due|hours\s+(?:were|got|have been)\s+cut|income\s+(?:was|got)\s+cut)\b/i,
   title:'Fear of not having enough to sustain my future',issue:'financial uncertainty',cue:'thinking about my future resources',threat:'not having enough to meet my needs',need:'my material needs',goal:'greater financial stability',resource:'the resources available to me',support:'practical financial support',loss:'my independence',limit:'what I can realistically afford',choice:'how I use my resources',other:'people with more resources',identity:'incapable of sustaining myself',avoid:'necessary spending',over:'trying to guarantee my financial future',future:'a future without sufficient resources',belief:'I may be unable to sustain myself unless I can guarantee enough resources.',repair:'My worth is not measured by my resources; I can address my needs through informed choices and appropriate support.',mechanic:'Perceived lack → anticipated deprivation → pressure to guarantee security → restricted choice.',distortion:'Uncertainty may be interpreted as inevitable loss. Actual material needs and practical constraints still matter.',fetters:'Scarcity · insecurity · control',region:'Root / solar plexus (symbolic association with security and agency)'},
  {id:'overwhelm',match:/\b(?:overwhelmed|overwhelm|shouldering too much|too much responsibility|too much to handle|carrying too much|burn(?:ed|t) out)\b|\btake on extra tasks\b[^.!?]{0,140}\bbecause\s+I\s+worry\s+that\s+letting someone down makes me a bad person\b/i,
   title:'Overwhelmed by carrying too much responsibility',issue:'the pressure of responsibility',cue:'facing everything I feel responsible for',threat:'being unable to meet every demand',need:'my need for rest and manageable responsibilities',goal:'a sustainable balance of responsibility and rest',resource:'my available time and energy',support:'help with the responsibilities I carry',loss:'my ability to rest and choose',limit:'what I can reasonably take on',choice:'which responsibilities I accept',other:'people who seem able to manage more',identity:'incapable of handling what life asks of me',avoid:'taking time to recover',over:'trying to carry every responsibility',future:'a future of unrelenting demands',belief:'I may believe I must carry more than I can sustain in order to be enough.',repair:'My worth does not depend on carrying everything; I can choose sustainable responsibilities and receive appropriate help.',mechanic:'Perceived demand → pressure to carry more → overextension → fewer opportunities for recovery.',distortion:'Responsibility can become confused with obligation to meet every demand. Real obligations still deserve deliberate attention.',fetters:'Overwhelm · over-responsibility · control',region:'Solar plexus / throat (symbolic association with agency and needs)'},
  {id:'rejection',match:/\b(?:hates? me|reject(?:s|ed) me|feel rejected|feel unwanted|left out|no one chooses me|nobody chooses me|do not belong|don.t belong|expect to be dismissed)\b/i,
   title:'Feeling rejected by people whose connection matters',issue:'perceived rejection',cue:'considering whether I am wanted',threat:'being unwanted by people who matter to me',need:'my need for connection and respect',goal:'relationships where connection and respect are mutual',resource:'the connections and choices available to me',support:'support from trustworthy people',loss:'my sense of belonging',limit:'what I can accept in a relationship',choice:'how I participate in relationships',other:'people who appear to be accepted',identity:'unworthy of belonging',avoid:'expressing my needs',over:'trying to secure other people’s acceptance',future:'a future without meaningful connection',belief:'I may interpret rejection as evidence that I am unwanted or unworthy of connection.',repair:'Other people’s feelings do not determine my worth; I can seek mutual connection and maintain protective boundaries.',mechanic:'Perceived rejection → uncertainty about belonging → pressure to win acceptance or withdraw → reduced freedom to express needs.',distortion:'Another person’s possible judgment can become confused with my inherent worth. Their actual behavior and my boundaries still matter.',fetters:'Rejection · belonging · self-worth',region:'Heart / throat (symbolic association with connection and expression)'},
  {...{"id":"grief","title":"Living with the loss of a meaningful connection","issue":"the loss I am facing","cue":"remembering the connection I miss","threat":"being unable to find a way forward with this loss","need":"my need for time and support in grief","goal":"making room for grief and present life","resource":"the support and memories available to me","support":"someone willing to listen to my grief","loss":"a connection that matters to me","limit":"what I can manage while grieving","choice":"how I spend my time while grieving","other":"people whose circumstances feel different from mine","identity":"unable to live meaningfully with loss","avoid":"making time for remembrance or rest","over":"trying to avoid every reminder of loss","future":"a life shaped entirely by loss","belief":"I may fear that the loss will leave no room for meaningful life.","mechanic":"Loss → painful reminders → pressure to escape or suppress grief → reduced room for present life.","distortion":"Grief may make the future feel closed. Missing someone and finding meaning need not exclude each other.","fetters":"Grief · attachment · withdrawal","region":"Heart (symbolic association with connection)","root":"my loss makes a meaningful future impossible","repairTail":"allowed to grieve and still find meaning in my own time","actionTail":"free to honor my loss, accept support and take manageable steps without forcing myself to move on"},match:new RegExp("\\b(?:grief|grieving|bereaved|(?:friend|partner|parent|someone) (?:left|died|passed away)|sad (?:since|about|because)|loss of (?:a|my) (?:friend|partner|parent))\\b",'i')},
  {...{"id":"shame","title":"Self-judgment and the fear of being diminished","issue":"judgment connected to the experience I described","cue":"considering how my actions may be judged","threat":"letting a judgment define my whole worth","need":"my need for dignity and honest feedback","goal":"acting with dignity and accountability","resource":"the facts and choices available to me","support":"fair feedback or appropriate help","loss":"my sense of dignity","limit":"what is actually mine to take responsibility for","choice":"how I respond to judgment","other":"people whose mistakes or needs are visible","identity":"defined by a mistake or someone’s judgment","avoid":"speaking honestly about the situation","over":"trying to prevent every possible judgment","future":"a future governed by fear of judgment","belief":"I may confuse a judgment about an action or need with a judgment about my entire worth.","mechanic":"Actual or anticipated judgment → possible self-condemnation → pressure to hide or overcorrect → diminished choice.","distortion":"A judgment about an action is not a verdict on my identity. Actual harm and responsibility still deserve honest repair.","fetters":"Shame · self-judgment · fear of exposure","region":"Solar plexus / throat (symbolic association with dignity and expression)","root":"a possible or actual judgment determines my entire worth","repairTail":"worthy of dignity while remaining accountable for my actions","actionTail":"free to speak truthfully, consider real feedback and make appropriate repair without condemning my entire self"},match:new RegExp("\\b(?:ashamed|shame|embarrassed|humiliated|feel weak|think (?:i am|i.m|asking for help is) (?:weak|stupid)|called my comment stupid|terrible person|replay it for hours|avoid sharing (?:my )?work)\\b",'i')},
  {...{"id":"anger","title":"Frustration and the need for a meaningful response","issue":"the frustration I described","cue":"considering what feels unfair or outside my influence","threat":"having no meaningful say in the situation","need":"my need for respect and agency","goal":"responding with clarity and appropriate boundaries","resource":"the choices within my influence","support":"fair consideration and appropriate assistance","loss":"my ability to influence my response","limit":"what I can control","choice":"how I respond to the situation","other":"people who appear to have more influence","identity":"without any meaningful agency","avoid":"expressing my concerns clearly","over":"trying to control how the situation turns out","future":"a future where I have no say","belief":"I may interpret a lack of control over this situation as a lack of personal agency.","mechanic":"Frustration → perceived loss of influence → pressure to control or withdraw → restricted response.","distortion":"Not controlling another person or outcome does not mean having no choices. Real unfairness and boundaries still matter.","fetters":"Frustration · powerlessness · control","region":"Solar plexus (symbolic association with agency)","root":"unless I can control the outcome I have no meaningful agency","repairTail":"capable of acting with dignity and discernment without controlling every outcome","actionTail":"free to express concerns, set appropriate boundaries and choose responsible actions within my influence"},match:new RegExp("\\b(?:angry|anger|furious|frustrated|resentful|powerless|dismisses me|dismissed me|unfair decision|raise my voice|nobody is listening)\\b",'i')},
  {...{"id":"apathy","title":"Feeling disconnected from what matters","issue":"the disconnection I described","cue":"noticing what feels difficult to engage with","threat":"remaining disconnected from meaningful experience","need":"my need for rest and meaningful engagement","goal":"reconnecting with what matters at a manageable pace","resource":"the interests and supports available to me","support":"appropriate support for reconnecting","loss":"my sense of engagement","limit":"what I can manage today","choice":"where I direct my attention and energy","other":"people who appear more engaged","identity":"unable to reconnect with what matters","avoid":"taking a manageable step toward an interest","over":"trying to force myself to feel differently","future":"a future without meaningful engagement","belief":"I may interpret present disconnection as evidence that nothing will matter again.","mechanic":"Disconnection → expectation that effort will not matter → withdrawal or forced effort → fewer opportunities for meaningful engagement.","distortion":"A present feeling does not settle what is possible in the future. Rest and appropriate help can matter.","fetters":"Apathy · withdrawal · disconnection","region":"Sacral / heart (symbolic association with engagement)","root":"because I feel disconnected now I cannot reconnect","repairTail":"worthy of care even when engagement is difficult","actionTail":"free to seek suitable support, rest and explore small meaningful choices without forcing emotion"},match:new RegExp("\\b(?:apathy|apathetic|feel nothing|cannot feel|can.t feel|emotionally numb|don.t care|do not care)\\b",'i')},
  {...{"id":"unworthiness","title":"Questioning my worth and adequacy","issue":"the doubts about my worth","cue":"evaluating whether I am good enough","threat":"treating imperfection as proof that I have no worth","need":"my need for respect and self-compassion","goal":"recognizing worth without having to prove it","resource":"my existing abilities and opportunities to learn","support":"honest encouragement and appropriate feedback","loss":"my sense of self-respect","limit":"what I can reasonably accomplish","choice":"how I respond to my limitations","other":"people whose achievements I compare with mine","identity":"inherently inadequate","avoid":"trying something without certainty of success","over":"trying to prove that I am good enough","future":"a future of continually having to prove my worth","belief":"I may equate performance or approval with inherent worth.","mechanic":"Self-comparison → doubt about worth → pressure to prove adequacy or avoid exposure → restricted choice.","distortion":"Limitations and mistakes can provide information without determining inherent worth.","fetters":"Unworthiness · comparison · self-judgment","region":"Solar plexus / heart (symbolic association with worth)","root":"I must prove that I am good enough before I deserve respect","repairTail":"inherently worthy of respect and capable of learning","actionTail":"free to act, learn and seek feedback without making every outcome a test of my worth"},match:new RegExp("\\b(?:unworthy|worthless|not good enough|not enough as a person|feel inadequate|do not deserve|don.t deserve)\\b",'i')},
  {...{"id":"fear","title":"Fear and uncertainty about the experience I described","issue":"the uncertainty I described","cue":"thinking about what I fear","threat":"the feared possibility becoming real","need":"my need for safety and discernment","goal":"responding to uncertainty with grounded choices","resource":"the facts and options available to me","support":"appropriate practical or emotional support","loss":"my sense of security","limit":"what I can reasonably predict or influence","choice":"how I respond to uncertainty","other":"people who appear more certain","identity":"unable to respond to uncertainty","avoid":"taking a considered step while uncertainty remains","over":"trying to guarantee every outcome","future":"a future governed by the fear I feel today","belief":"I may treat a feared possibility as if it has already been established.","mechanic":"Uncertainty → anticipation of a feared outcome → pressure to guarantee safety → restricted choice.","distortion":"A feared possibility is not proof of an outcome. Genuine danger still warrants protection.","fetters":"Fear · uncertainty · anticipation","region":"Root (symbolic association with safety)","root":"I cannot respond to uncertainty without guaranteeing the outcome","repairTail":"capable of recognizing real risks and taking appropriate steps","actionTail":"free to seek protection where needed, assess evidence and choose a responsible next step"},match:new RegExp("\\b(?:afraid|fearful|fear|scared|terrified|anxious|anxiety|worried|worry|worrying|abandonment|abandoned|waiting for [^.!?]{0,30}result)\\b",'i')},
  {id:'interest-disclosure',match:/\b(?:hide|conceal|keep quiet about)\s+my\s+interests\b[^.!?]{0,80}\bbecause\s+I\s+want\s+my\s+(?:new\s+)?friends\s+to\s+like\s+me\b/i,
   title:'Keeping my interests private while seeking friendship',issue:'hiding my interests because I want my new friends to like me',cue:'considering whether to share an interest with friends',threat:'the possibility that sharing an interest might affect how friends respond to me',need:'room for personal interests and chosen privacy within friendship',goal:'making my own choices about what to share with friends',resource:'my interests and what I actually know about my friendships',support:'a trusted person if I want to discuss disclosure choices',loss:'opportunities to share interests when I would otherwise choose to',limit:'my privacy and the level of trust in each relationship',choice:'what I choose to share with friends',other:'people with different interests',identity:'someone who must conceal their interests to be liked',avoid:'sharing an interest I would otherwise want to share',over:'hiding interests mainly to influence whether friends like me',future:'friendships in which I feel unable to choose freely what to share',
   belief:'I may be treating concealing my interests as a requirement for being liked.',mechanic:'Considering an interest → wanting friends to like me → hiding the interest → less freedom to choose what to share.',
   distortion:'Wanting to be liked does not establish that my friends would reject my interests. Privacy is a legitimate choice; disclosure is never required to prove authenticity.',fetters:'Belonging · approval · choice about disclosure',region:'Symbolic association with connection and expression; no body location inferred.',
   root:'I must conceal my interests for my friends to like me',repairTail:'worthy of friendship while retaining the right to choose what I share',actionTail:'free to share only what I want with people I trust, keep private interests private and notice actual responses'},
  {id:'belonging-uncertainty',match:/\bfriends\s+(?:plan|planned|organize|organized)\s+(?:an?|the)\s+event\s+without\s+me\b[^.!?]{0,80}\bI\s+wonder\s+whether\s+I\s+matter\s+to\s+them\b/i,
   title:'Questioning my place with friends after an event was planned without me',issue:'wondering whether I matter to friends who planned an event without me',cue:'learning that friends planned an event without me',threat:'the possibility that an omitted invitation means I matter less to my friends',need:'a sense of mutual care and clarity about my friendships',goal:'understanding my friendships without treating one event as a verdict on my worth',resource:'what I actually know about the event and the friendship',support:'a conversation with a trusted person if I choose to have one',loss:'the opportunity to participate in that particular event',limit:'what I know about why the event was planned without me',choice:'how I respond to learning about an event planned without me',other:'friends included in that event',identity:'someone whose importance depends on being included in each event',avoid:'considering explanations for an event planned without me',over:'revisiting what the omitted invitation might mean about my place with friends',future:'uncertainty about how I fit into future plans with friends',
   belief:'I may treat not being included in an event as evidence of how much I matter to my friends.',mechanic:'Event planned without me → wondering whether I matter → interpreting the omission → uncertainty about belonging.',
   distortion:'An event planned without me does not establish intentional rejection or how much I matter. Repeated exclusion, actual friendship behavior and my right to choose distance still matter.',fetters:'Belonging · uncertainty · self-worth',region:'Symbolic association with connection; no body location inferred.',
   root:'one event planned without me determines how much I matter to my friends',repairTail:'worthy of care while considering the actual context of my friendships',actionTail:'free to seek clarity if appropriate, notice patterns in actual behavior and choose relationships that feel reciprocal'},
  {id:'schedule-uncertainty',match:/\b(?:keep|kept|repeatedly|constantly)\s+rewriting\s+(?:tomorrow['’]s|my|the)\s+schedule\b[^.!?]{0,80}\bbecause\s+(?:a|any)\s+change\s+makes?\s+me\s+uneasy\b/i,
   title:'Rewriting a schedule when changes feel unsettling',issue:'repeatedly rewriting my schedule when a change makes me uneasy',cue:'considering a possible change to my schedule',threat:'a schedule change I cannot fully predict',need:'a workable plan with room for real changes',goal:'a realistic schedule with proportionate preparation',resource:'the commitments and time I can actually plan for',support:'appropriate information about actual schedule changes',loss:'time for other activities when I keep rewriting the schedule',limit:'how much schedule revision is actually useful',choice:'when and how I revise my schedule',other:'people coordinating their own plans',identity:'unable to manage a schedule unless it remains predictable',avoid:'leaving reasonable flexibility in a schedule',over:'rewriting my schedule repeatedly to reduce uncertainty',future:'repeated schedule changes and planning without a clear stopping point',
   belief:'I may be treating a predictable schedule as a requirement for deciding when I have planned enough.',mechanic:'Planning a schedule → feeling uneasy about change → rewriting the schedule → more time spent revising.',
   distortion:'A possible change does not make the current plan unusable. Necessary planning, real deadlines and flexibility still matter.',fetters:'Uncertainty · predictability · repeated planning',region:'Symbolic association with planning and agency; no body location inferred.',
   root:'I must make my schedule predictable before I can stop revising it',repairTail:'capable of keeping a workable plan while allowing for reasonable uncertainty',actionTail:'free to plan around actual commitments, revise when useful and stop when the schedule is workable'},
  {id:'application-uncertainty',match:/\b(?:delay|postpone|put off)\s+applying\s+for\s+(?:work|a job)\b[^.!?]{0,80}\bbecause\s+I\s+(?:cannot|can['’]t)\s+know\s+whether\s+I\s+will\s+be\s+accepted\b/i,
   title:'Delaying a job application while the outcome is uncertain',issue:'hesitation about submitting a job application',cue:'considering submitting a job application before knowing the outcome',threat:'a job application not being accepted',need:'my need to consider employment options at a realistic pace',goal:'making considered choices about submitting applications',resource:'the information I can gather about a role and its requirements',support:'appropriate feedback or practical help preparing an application',loss:'an opportunity to have an application considered',limit:'the time and effort I can reasonably spend preparing an application',choice:'when and whether I submit an application',other:'other people submitting applications',identity:'unable to apply without knowing the decision in advance',avoid:'submitting an application before knowing the decision',over:'delaying an application until I know how it will be received',future:'continuing to delay applications while outcomes remain uncertain',
   belief:'I may be treating certainty of acceptance as a requirement before applying for work.',mechanic:'Considering a job application → uncertainty about acceptance → delaying the application → fewer opportunities to receive a decision.',
   distortion:'An unknown decision is not a rejection. Preparation, suitability, actual constraints and the choice not to apply still matter.',fetters:'Uncertainty · anticipation · hesitation',region:'Symbolic association with agency; no body location inferred.',
   root:'I must know the outcome before I can decide whether to submit a job application',repairTail:'capable of weighing whether to apply without knowing the outcome in advance',actionTail:'free to prepare and submit a suitable application when appropriate, without a guarantee of acceptance'},
  {id:'email-perfectionism',match:/\breview every email repeatedly\b[^.!?]{0,120}\bbecause\s+one mistake feels unacceptable\b/i,
   title:'Rechecking every email because one mistake feels unacceptable',issue:'repeated checking of emails to avoid an error',cue:'reviewing an email again',threat:'a possible mistake in an email',
   need:'my need to communicate carefully without demanding certainty',goal:'careful email review with a workable stopping point',resource:'the facts available in the message',support:'feedback on an important message when needed',
   loss:'time I could spend on other responsibilities',limit:'what review is actually useful',choice:'when an email is ready to send',
   other:'people reading the message',identity:'unable to tolerate an email mistake',avoid:'sending an email after enough review',over:'rechecking emails repeatedly',
   future:'a future of repeated checking even after adequate review',belief:'I may treat one possible email mistake as unacceptable.',mechanic:'Composing an email → fearing one mistake will invalidate it → repeated checking → narrowed choice.',
   distortion:'A possible mistake does not prove an email is unacceptable. Real errors can be corrected.',fetters:'Perfectionism · control · vigilance',region:'Throat / solar plexus (symbolic association with expression and agency)',
   root:'one possible email mistake means the message cannot be acceptable',repairTail:'capable of considering real errors without demanding a flawless message',
   actionTail:'free to review a message carefully, choose a reasonable stopping point, and correct real errors if necessary'},
  // Situation-level domains below widen coverage beyond verbatim-anchored
  // phrasings. Each carries a distinct card (mechanic, distortion, fetters,
  // region) so unrelated situations do not collapse onto one practice; the
  // reported subject still grounds each cue, issue and line-50 premise.
  {id:'guilt',match:/\b(?:feel|feeling|felt)\s+guilty\b|\bguilt\b|\bfeel(?:ing)?\s+bad\s+(?:about|for)\b|\bblame\s+myself\b/i,
   title:'Guilt about a legitimate choice or limit',issue:'the guilt I described',cue:'noticing guilt about a choice I made',threat:'treating my guilt as proof that I did something wrong',need:'my need for self-compassion alongside real accountability',goal:'fair accountability without disproportionate guilt',resource:'the facts about what is actually mine to answer for',support:'honest perspective from someone I trust',loss:'my sense of ease and rest',limit:'what is genuinely my responsibility',choice:'how I respond to feelings of guilt',other:'people whose expectations I am weighing',identity:'a bad person for having limits',avoid:'resting or attending to my own needs',over:'trying to erase guilt by over-giving',future:'a future ruled by guilt whenever I choose for myself',
   belief:'I may treat guilt as proof that attending to my own needs or limits is wrong.',mechanic:'A choice or limit → guilt → pressure to over-give or self-condemn → less room for rest and fairness.',distortion:'Guilt is a feeling, not a verdict. Real accountability and legitimate limits can coexist.',fetters:'Guilt · over-responsibility · self-judgment',region:'Solar plexus (symbolic association with responsibility and agency)',
   root:'my guilt proves that attending to my own needs or limits is wrong',repairTail:'worthy of rest and self-compassion while honoring my real responsibilities',actionTail:'free to weigh what is actually mine to answer for, attend to my own needs and release disproportionate guilt'},
  {id:'people-pleasing',match:/\b(?:can['’]?t|cannot)\s+say\s+no\b|\bagree\s+with\s+everyone\b|\bapologi[sz]e\s+for\s+[^.!?]{0,60}\bI\s+did\s+not\s+cause\b|\bgo\s+along\s+with\s+everyone\b|\bkeep\s+the\s+peace\b/i,
   title:'Difficulty saying no and keeping the peace',issue:'the pressure to go along with others',cue:'noticing pressure to agree or comply',threat:'disappointing or displeasing other people',need:'my need for honest relationships and legitimate limits',goal:'honest participation that respects others and myself',resource:'my actual preferences and legitimate choices',support:'relationships that can tolerate honest disagreement',loss:'my voice and preferences',limit:'what I can reasonably agree to',choice:'when I agree and when I decline',other:'people whose approval I am seeking',identity:'only acceptable when I comply',avoid:'expressing disagreement or declining',over:'agreeing or apologizing to avoid displeasure',future:'relationships in which I cannot be honest',
   belief:'I may treat another person’s possible displeasure as something I must always prevent by agreeing.',mechanic:'Request or disagreement → fear of displeasing → agreeing or apologizing → less room for honesty.',distortion:'Someone’s possible displeasure is not proof I must comply. Honest disagreement and mutual respect still matter.',fetters:'People-pleasing · approval · boundaries',region:'Throat / solar plexus (symbolic association with expression and agency)',
   root:'I must agree or apologize to keep others from being displeased with me',repairTail:'worthy of respect whether or not I agree, and capable of honest participation',actionTail:'free to voice disagreement, decline when appropriate and keep relationships that tolerate honesty'},
  {id:'control',match:/\btense\s+when\s+(?:my\s+)?(?:team|they|he|she|someone|people|coworkers?|colleagues?)\s+(?:chooses?|pick|decides?|do|does)\b[^.!?]{0,60}\bdifferent\b|\bplan\s+every\s+detail\b[^.!?]{0,80}\b(?:upset|anxious|thrown|distressed)\b[^.!?]{0,40}\b(?:plan|it|things?)\s+changes?\b|\bhard\s+to\s+ask\s+for\s+help\b[^.!?]{0,80}\bonly\s+I\s+can\b|\bmust\s+fix\s+(?:another|other|an)\s+(?:adult|person|people|adult['’]?s?)[^.!?]{0,40}\b(?:choices|problems|mistakes|decisions)\b/i,
   title:'Discomfort when I cannot control how things go',issue:'the discomfort I feel when I cannot control an outcome',cue:'noticing discomfort when things are outside my control',threat:'an outcome or method unfolding differently than I would choose',need:'my need for reliability alongside shared control',goal:'holding appropriate standards while allowing others and outcomes room',resource:'the parts of a situation genuinely within my influence',support:'collaborators I can trust with shared responsibility',loss:'my sense of predictability',limit:'what is actually within my control',choice:'where I apply effort and where I let go',other:'people who approach things differently from me',identity:'only safe when I control the outcome',avoid:'letting others handle their part',over:'trying to control every detail or method',future:'a future I must personally manage in full',
   belief:'I may treat not controlling an outcome or method as proof that things will go wrong.',mechanic:'Shared or uncertain control → discomfort → tightening control → less room for others and rest.',distortion:'Another approach is not automatically a worse one. Real quality needs and legitimate standards still matter.',fetters:'Control · vigilance · mistrust',region:'Solar plexus (symbolic association with agency and control)',
   root:'things will go wrong unless I control the outcome and how it is done',repairTail:'capable of keeping appropriate standards while letting outcomes and others have room',actionTail:'free to focus on what is genuinely mine to influence, share responsibility and allow approaches other than my own'},
  {id:'perfectionism',match:/\bkeep\s+(?:changing|redoing|revising|reworking|restarting)\s+(?:a|my|the)\s+\w+\b[^.!?]{0,70}\b(?:rather\s+than\s+finish|fear\s+criticism|afraid\s+(?:of|it|that)|not\s+good\s+enough|never\s+(?:good\s+enough|done))\b/i,
   title:'Reworking rather than finishing for fear of judgment',issue:'the pressure to keep reworking rather than finish',cue:'noticing the pull to revise again rather than finish',threat:'my work being judged once I consider it finished',need:'my need to complete work without guaranteeing a flawless result',goal:'finishing work to a reasonable standard',resource:'the actual requirements of the work',support:'useful feedback on the work when needed',loss:'the chance to complete and share the work',limit:'what revision is actually useful',choice:'when the work is good enough to finish',other:'people who will see the finished work',identity:'only acceptable if my work is beyond criticism',avoid:'declaring the work finished',over:'revising the work to prevent any possible criticism',future:'work that is never finished for fear of judgment',
   belief:'I may treat possible criticism as a reason the work can never be finished.',mechanic:'Nearing completion → fear of criticism → further revision → work rarely finished.',distortion:'Possible criticism is not proof the work is inadequate. Reasonable standards and real feedback still matter.',fetters:'Perfectionism · avoidance · fear of judgment',region:'Throat / solar plexus (symbolic association with expression and agency)',
   root:'my work can never be finished because it might be criticized',repairTail:'capable of finishing work to a reasonable standard while remaining open to real feedback',actionTail:'free to complete and share the work, seek feedback when useful and revise for real reasons rather than feared judgment'},
  {id:'loneliness',match:/\b(?:feel|feeling|felt)\s+alone\b|\blonely\b|\balone\s+even\s+when\b/i,
   title:'Feeling alone even among others',issue:'the sense of disconnection I feel even around people',cue:'noticing loneliness even when others are present',threat:'remaining unseen or unconnected even in company',need:'my need for genuine connection and to be known',goal:'connection that feels real rather than only present',resource:'the relationships and moments of real contact available to me',support:'people with whom I can be genuinely myself',loss:'my sense of belonging',limit:'what closeness a given relationship can offer',choice:'where and with whom I seek real connection',other:'people who appear easily connected',identity:'destined to feel alone',avoid:'reaching for deeper contact',over:'withdrawing because connection feels out of reach',future:'a future of feeling alone regardless of company',
   belief:'I may treat feeling alone in company as proof that real connection is not possible for me.',mechanic:'Feeling unseen among others → expecting disconnection → withdrawing → fewer chances for real contact.',distortion:'Feeling alone in a moment is not proof that connection is impossible. Real closeness can be sought and built.',fetters:'Loneliness · disconnection · withdrawal',region:'Heart (symbolic association with connection)',
   root:'I will feel alone no matter who I am with',repairTail:'worthy of genuine connection even when I currently feel alone',actionTail:'free to seek relationships where I can be known, reach for real contact and notice moments of genuine connection'},
  {id:'longing',match:/\bmiss(?:ing)?\s+(?:my|the|being|how|our)\b|\bremember\s+a\s+(?:pet|dog|cat|animal)\s+(?:who|that)\s+(?:died|passed)\b|\ba\s+(?:pet|dog|cat)\s+(?:who|that)\s+died\b/i,
   title:'Longing for what has changed or been lost',issue:'the longing I feel for what has changed',cue:'remembering what I miss',threat:'being unable to find meaning now that things have changed',need:'my need to honor what mattered while living in the present',goal:'holding what I value while making room for present life',resource:'the memories and present possibilities available to me',support:'people who understand what I miss',loss:'something or someone that mattered to me',limit:'what I can carry forward from the past',choice:'how I hold memory alongside present life',other:'people whose circumstances have not changed as mine have',identity:'unable to feel at home again',avoid:'engaging with present life',over:'holding on to how things used to be',future:'a future that cannot hold what the past did',
   belief:'I may treat missing what has changed as proof that present life cannot hold meaning.',mechanic:'Change or loss → longing for what was → withdrawal from the present → less room for present meaning.',distortion:'Missing what has changed is natural and does not close the future. New meaning and old attachment can coexist.',fetters:'Longing · attachment · change',region:'Heart (symbolic association with connection and memory)',
   root:'because I miss what has changed, present life cannot hold meaning',repairTail:'allowed to honor what I miss while remaining open to meaning in the present',actionTail:'free to remember what mattered, grieve the change at my own pace and take manageable steps into present life'},
  {id:'boundary',match:/\bpressures?\s+me\s+to\b|\bignored\s+my\s+request\s+for\s+space\b|\bunpaid\s+overtime\b|\bmocks\s+me\b/i,
   title:'Holding a boundary under pressure',issue:'the pressure against a boundary I want to keep',cue:'noticing pressure against a limit I have set',threat:'being pushed past a limit that protects me',need:'my need for respected limits and protective distance',goal:'maintaining legitimate limits without undue guilt',resource:'my right to set limits and the options available to me',support:'people and, where relevant, protections that respect my limits',loss:'my sense of safety or privacy',limit:'the boundary I am entitled to keep',choice:'how firmly I hold a boundary',other:'people applying the pressure',identity:'obligated to yield whenever pressed',avoid:'stating or keeping my boundary',over:'giving in to pressure to avoid conflict',future:'relationships or settings where my limits are not respected',
   belief:'I may treat another person’s pressure as a reason I must give up a boundary that protects me.',mechanic:'A legitimate limit → pressure against it → yielding to avoid conflict → less safety and self-respect.',distortion:'Pressure to cross a boundary is not proof the boundary is wrong. My right to limits, privacy and distance still stands.',fetters:'Boundaries · pressure · self-protection',region:'Solar plexus / throat (symbolic association with agency and expression)',
   root:'I must give up my boundary because someone is pressing me to',repairTail:'entitled to keep a legitimate boundary even under pressure',actionTail:'free to state and hold my limits, keep protective distance and seek support or protection where appropriate'},
  {id:'self-advocacy',match:/\bask(?:ing)?\s+for\s+a\s+raise\b|\badvocat\w*\s+for\s+myself\b|\bspeak(?:ing)?\s+up\s+for\s+myself\b|\bstand(?:ing)?\s+up\s+for\s+myself\b/i,
   title:'Hesitation to advocate for myself',issue:'the discomfort of advocating for myself',cue:'considering speaking up for my own interests',threat:'being seen as demanding or being turned down',need:'my need to represent my own interests fairly',goal:'advocating for myself with appropriate directness',resource:'the facts that support my request',support:'people who can advise or back my request',loss:'opportunities I do not ask for',limit:'what I can reasonably request',choice:'when and how I advocate for myself',other:'people who ask for what they want more readily',identity:'not entitled to ask for what I want',avoid:'making my request',over:'minimizing my own needs to avoid discomfort',future:'a pattern of not asking and going without',
   belief:'I may treat advocating for myself as something I am not entitled to do.',mechanic:'A legitimate request → discomfort advocating → staying silent → fewer things asked for.',distortion:'Discomfort with self-advocacy is not proof the request is wrong. A fair request and a possible no can both be real.',fetters:'Self-advocacy · hesitation · worth',region:'Throat (symbolic association with expression)',
   root:'I am not entitled to advocate for what I want',repairTail:'entitled to represent my own interests even when it feels uncomfortable',actionTail:'free to prepare a fair request, advocate for myself with appropriate directness and accept that the answer may be yes or no'},
 ];
 // Each tuple is one proposition and its corresponding repair, applied to a
 // subject dictionary. L expresses inner experience; R expresses outward behavior.
 const left=[
 ['uneasy about {issue}','able to notice {issue} without deciding what it means about me'],
 ['unsettled when {cue}','capable of pausing when {cue}'],
 ['uncertain about {resource}','able to examine {resource} with care'],
 ['concerned about {need}','worthy of attending to {need}'],
 ['worried about {threat}','capable of separating a worry from a known outcome'],
 ['doubtful about {goal}','open to taking realistic steps toward {goal}'],
 ['preoccupied with {future}','capable of returning attention to what is known today'],
 ['apprehensive about {loss}','able to acknowledge my fear of losing {loss}'],
 ['hesitant to trust {choice}','capable of learning from the choices I make'],
 ['afraid to acknowledge {limit}','free to recognize {limit} without diminishing myself'],
 ['anxious that {threat} will become inevitable','capable of assessing uncertainty without treating it as a certainty'],
 ['insecure about asking for {support}','worthy of requesting {support} when appropriate'],
 ['fearful that {issue} says something about my worth','valuable regardless of {issue}'],
 ['frightened by imagining {future}','capable of distinguishing imagination from present evidence'],
 ['distrustful of my ability to move toward {goal}','able to develop the skills and support needed for {goal}'],
 ['distressed by imagining the loss of {loss}','capable of recognizing what I can protect and influence'],
 ['troubled by the idea that I must handle {issue} alone','allowed to receive suitable help with {issue}'],
 ['worried that acknowledging {need} makes me weak','worthy of recognizing {need} without self-judgment'],
 ['tense about uncertainty in {choice}','able to make informed choices without perfect certainty'],
 ['overwhelmed by the possibility of {threat}','capable of addressing the next manageable part of {issue}'],
 ['frustrated that {goal} feels difficult to reach','allowed to make gradual progress toward {goal}'],
 ['irritated by the limits of {resource}','able to recognize those limits without attacking myself'],
 ['resentful that {need} requires attention','worthy of giving {need} appropriate attention'],
 ['disheartened by comparing myself with {other}','equal in dignity to {other}'],
 ['impatient with my progress toward {goal}','capable of respecting the pace of sustainable change'],
 ['angry at myself when {choice} does not go as planned','able to learn from a choice without punishing myself'],
 ['bitter about the possibility of {loss}','free to acknowledge the loss I fear while considering present options'],
 ['exasperated by {over}','capable of noticing when effort becomes unsustainable'],
 ['resentful of circumstances that constrain {choice}','able to distinguish external constraints from personal worth'],
 ['desperate to escape the pressure of {issue}','capable of seeking relief without demanding an immediate resolution'],
 ['panicked by the thought of {threat}','able to slow down and identify an appropriate next step'],
 ['terrified that {future} will define me','more than the future I fear'],
 ['petrified by imagining that {support} will be unavailable','capable of exploring different sources of appropriate support'],
 ['overwhelmed by believing I must guarantee {goal}','free to pursue {goal} without demanding certainty'],
 ['paralyzed by the possibility of getting {choice} wrong','capable of making a considered choice and adjusting it'],
 ['trapped in the belief that {issue} determines my future','capable of recognizing options within real constraints'],
 ['helpless when I imagine losing {loss}','able to seek practical ways to protect what matters'],
 ['defeated by believing that I am {identity}','not defined by the belief that I am {identity}'],
 ['consumed by the expectation of {future}','capable of returning to present needs and possibilities'],
 ['powerless in the face of {threat}','capable of identifying what I can influence and where I need help'],
 ['embarrassed by my reaction to {issue}','worthy of compassion for my reaction to {issue}'],
 ['ashamed of needing {support}','dignified when I receive suitable support'],
 ['guilty for choices I regret concerning {issue}','capable of accountability without endless self-punishment'],
 ['disappointed that I have not reached {goal}','allowed to recognize the effort I have already made'],
 ['remorseful about moments I neglected {need}','free to begin attending to {need} now'],
 ['sad about the freedom I fear losing through {issue}','worthy of making room for freedom within my circumstances'],
 ['sorrowful about how {over} may limit my life','capable of choosing a more sustainable response'],
 ['grieving the possibility of losing {loss}','allowed to acknowledge grief and still consider what remains'],
 ['discouraged about finding {goal}','open to possibilities without promising myself an outcome'],
 ['convinced that '+ '{root}', '{repairTail}']
 ];
 const right=[
 ['repeatedly checking {resource}','able to assess {resource} at useful intervals'],
 ['hesitating over {choice}','capable of making a considered decision about {choice}'],
 ['postponing {avoid} out of fear','able to evaluate whether {avoid} is appropriate'],
 ['seeking reassurance about {goal}','capable of gathering reliable information instead of relying only on reassurance'],
 ['rehearsing scenarios involving {threat}','able to prepare for plausible scenarios without rehearsing them endlessly'],
 ['avoiding conversations about {need}','capable of discussing {need} with appropriate people'],
 ['monitoring for signs of {loss}','able to attend to meaningful evidence without constant checking'],
 ['comparing my situation with {other}','capable of evaluating my circumstances on their own terms'],
 ['delaying choices until {issue} feels resolved','able to take manageable action while uncertainty remains'],
 ['treating every choice about {issue} as a threat','capable of evaluating each choice on its actual merits'],
 ['repeatedly revisiting decisions about {choice}','able to set a reasonable time to review those decisions'],
 ['restricting my activities because I anticipate {future}','capable of balancing realistic preparation with present needs'],
 ['avoiding {support} because asking feels difficult','able to request suitable help when I need it'],
 ['trying to prevent every possibility of {threat}','capable of preparing for material risks within my influence'],
 ['overcommitting myself in pursuit of {goal}','able to make commitments within {limit}'],
 ['neglecting {need} while I try to manage {issue}','capable of including {need} in my practical priorities'],
 ['seeking control over circumstances beyond {choice}','able to focus on decisions that are actually mine'],
 ['withdrawing from opportunities because of {issue}','capable of assessing opportunities individually'],
 ['putting off rest while {over}','able to make room for recovery alongside responsibility'],
 ['exhausting my capacity through {over}','capable of setting a sustainable pace'],
 ['reacting impatiently when {issue} changes','able to pause and reassess before responding'],
 ['criticizing myself for expressing {need}','capable of naming {need} respectfully'],
 ['directing frustration at people who cannot resolve {issue}','able to direct my energy toward practical action'],
 ['replaying circumstances I cannot change about {issue}','capable of identifying what remains actionable'],
 ['punishing myself for past decisions about {choice}','able to learn from previous decisions without repeating the punishment'],
 ['making comparisons with {other} instead of setting my priorities','capable of choosing priorities that fit my circumstances'],
 ['trying to force immediate progress toward {goal}','able to develop a realistic sequence of steps'],
 ['taking on more than {limit} because I fear {threat}','capable of respecting {limit} while addressing real needs'],
 ['demanding guarantees before acting on {choice}','able to evaluate risk and proceed when appropriate'],
 ['reacting to {issue} without considering the consequences','capable of pausing to consider consequences before acting'],
 ['frantically searching for a way to prevent {threat}','able to identify the most useful next action'],
 ['making urgent choices about {issue} solely to escape discomfort','capable of distinguishing an urgent need from an urgent feeling'],
 ['sacrificing connection while {over}','able to maintain meaningful connection alongside my responsibilities'],
 ['denying myself enjoyment until I reach {goal}','capable of allowing appropriate enjoyment within {limit}'],
 ['treating setbacks in {issue} as proof of {future}','able to evaluate setbacks without turning them into predictions'],
 ['becoming immobilized when no choice guarantees {goal}','capable of choosing an informed next step without a guarantee'],
 ['holding on to control of {choice} beyond what is useful','able to let go of unnecessary control while maintaining responsibility'],
 ['neglecting recovery while trying to protect {loss}','capable of protecting my well-being alongside what matters'],
 ['withdrawing from possibilities because I believe I am {identity}','able to consider possibilities based on evidence rather than that belief'],
 ['sacrificing the present through {over}','capable of taking responsibility without surrendering the whole present'],
 ['hiding concerns about {issue} because I fear judgment','able to discuss those concerns with trustworthy people'],
 ['pretending I do not need {support}','capable of honestly requesting appropriate support'],
 ['diminishing myself in my actions when I feel {identity}','able to act with self-respect even when I feel inadequate'],
 ['denying myself appropriate care because of guilt about {issue}','capable of making care a deliberate priority'],
 ['measuring my success only by progress toward {goal}','able to assess progress through multiple meaningful measures'],
 ['revisiting regrets about {choice} instead of considering solutions','capable of applying what I learned to present decisions'],
 ['restricting connection and creativity while {over}','able to make room for meaningful activities where practical'],
 ['abandoning desires because {need} feels difficult to address','capable of balancing current needs with realistic future intentions'],
 ['allowing fear of {future} to dictate {choice}','able to make choices informed by present evidence and values'],
 ['acting as though {root}', '{actionTail}']
 ];
 // A word may be explicitly denied. Handle joined denials without erasing later affirmative clauses.
 function affirmedCue(story,pattern){
  const re=new RegExp(pattern.source,pattern.flags.includes('g')?pattern.flags:pattern.flags+'g');
  const direct=/\b(?:not|never|no longer|don['’]t|do not|doesn['’]t|does not|didn['’]t|did not|isn['’]t|is not|can['’]t|cannot)\s+(?:(?:actually|really|particularly|very|so|currently|yet|at\s+all|think|believe|consider|suppose|certain|sure|i|i['’]?m|feel|feeling|felt|am|being|get|getting|been|have)\s+){0,6}$/i;
  const joined=/\b(?:not|never|no longer|don['’]t|do not|doesn['’]t|does not|didn['’]t|did not|isn['’]t|is not)\s+(?:(?:really|currently|think|believe|i|i['’]?m|feel|feeling|felt|am|being)\s+){0,5}(?:afraid|scared|terrified|angry|furious|frustrated|irritated|sad|ashamed|embarrassed|guilty|worried|anxious|overwhelmed|rejected|worthless|grieving)\s+(?:or|and)\s+$/i;
  for(const match of story.matchAll(re)){
   const preceding=story.slice(Math.max(0,match.index-110),match.index).split(/[.!?;,]|\bbut\b|\bhowever\b/i).pop();
   if(!direct.test(preceding)&&!joined.test(preceding))return true;
  }
  return false;
 }
 function contextual(story,C){
  // A feared future loss does not prove a bereavement has occurred.
  const reportedGrief=affirmedCue(story,/\b(?:grief|grieving|grieve|mourning|bereaved|sad|sorrow|died|passed away|friend left|partner left)\b/i);
  const found=domains.filter(x=>affirmedCue(story,x.match)&&(x.id!=='grief'||reportedGrief));
  // Explicit named subject takes precedence over a general fear word.
  const specific=found.filter(x=>x.id!=='fear');
  if(specific.length>1)throw Error('Which one experience do you want to explore first?');
  const d=specific[0]||found[0];if(!d)return null;

  if(d.id==='shame'&&/^i (?:am|feel) (?:ashamed|embarrassed|humiliated)[.!]?$/i.test(story))throw Error('What are you ashamed or embarrassed about?');
  // A narrow source-backed anticipation cue: hesitation about sharing an idea
  // is not proof that anybody actually dismissed it.
  // The person reports accepting extra tasks and a character-based worry.
  // It does not establish that anyone was let down or a medical symptom.
  const conditionalOverCommitment=d.id==='overwhelm'&&/\btake on extra tasks\b[^.!?]{0,140}\bbecause\s+I\s+worry\s+that\s+letting someone down makes me a bad person\b/i.test(story);
  const anticipatedDismissal=d.id==='rejection'&&/\b(?:hesitate|hesitating)\b[^.!?]{0,120}\bexpect\s+to\s+be\s+dismissed\b/i.test(story)&&
    /\b(?:idea|meeting|speak|sharing|suggest)\b/i.test(story);
  if(d.id==='rejection'&&/\bexpect\s+to\s+be\s+dismissed\b/i.test(story)&&!anticipatedDismissal)
    throw Error('What happened when you considered sharing your idea?');
  // Extract an evidence-backed context without inventing a speaker, body, or tense.
  // If the report is a criticism or feared judgment without an "about/of"
  // clause, keep the actual words/event instead of erasing the subject.
  const reportedJudgment=d.id==='shame'?story.match(/\b((?:my|the)\s+(?:manager|boss|supervisor|teacher|friend|partner|parent|mother|father)\s+(?:called|told|criticized)\s+[^.!?;]{4,145})/i):null;
  const fearedJudgment=d.id==='shame'?story.match(/\b(?:they['’]ll|people will|others will)\s+(?:think|say)\s+([^.!?;]{4,145})/i):null;
  // Restrict the generic because/fear subject fallback to the sentence that
  // actually carries the selected feeling cue. Otherwise an unrelated earlier
  // clause in a different sentence ("…because it was her birthday. I feel
  // worthless…") is grabbed as the subject and the whole practice is built
  // around a phrase the person never presented as their problem.
  const cueScope=(story.split(/(?<=[.!?])\s+/).find(s=>affirmedCue(s,d.match)))||story;
  const subjectMatch=reportedJudgment||fearedJudgment||(d.id==='interest-disclosure'?story.match(/\bbecause\s+(I\s+want\s+my\s+(?:new\s+)?friends\s+to\s+like\s+me)\b/i):null)||(d.id==='belonging-uncertainty'?story.match(/\b(I\s+wonder\s+whether\s+I\s+matter\s+to\s+them)\b/i):null)||(d.id==='schedule-uncertainty'?story.match(/\bbecause\s+((?:a|any)\s+change\s+makes?\s+me\s+uneasy)\b/i):null)||(d.id==='application-uncertainty'?story.match(/\bbecause\s+(I\s+(?:cannot|can['’]t)\s+know\s+whether\s+I\s+will\s+be\s+accepted)\b/i):null)||(d.id==='control'?story.match(/\b(my team chooses a method different from mine|the plan changes|only I can do things correctly|another adult['’]?s? choices)\b/i):null)||(d.id==='longing'?story.match(/\bmiss(?:ing)?\s+((?:my|the|being|how|our)\s+[^.!?;,]{3,45}?)(?:\s+and\b|[.!?;,]|$)/i)||story.match(/\b(a\s+(?:pet|dog|cat)\s+(?:who|that)\s+died)\b/i):null)||(d.id==='boundary'?story.match(/\b(disclose private details|request for space|unpaid overtime|a relative who mocks me)\b/i):null)||(anticipatedDismissal?story.match(/\bbecause\s+(I\s+expect\s+to\s+be\s+dismissed)\b/i):null)||(conditionalOverCommitment?story.match(/\bbecause\s+(I\s+worry\s+that\s+letting someone down makes me a bad person)\b/i):null)||cueScope.match(/\b(?:afraid|scared|anxious|terrified)\s+(to\s+[^.!?;]{4,145})/i)||cueScope.match(/\b(?:because|since|about|when|of|for)\s+([^.!?;]{4,150})/i);
  // Do not incorporate a later contrast or denial into the exact subject.
  const subject=subjectMatch?subjectMatch[1].replace(/\s+/g,' ').split(/,?\s+\b(?:but|however)\b/i)[0].trim().replace(/^(?:of|about)\s+(?=\S)/i,''):'';
  const contextQuote=subject?'the experience I described as “'+subject+'”':'the experience I described';
  const anticipated=/\b(?:will|might|may|would|they.ll|if I)\b/i.test(story);
  const expressed=/\b(?:said|called|told|criticized)\b/i.test(story)&&!anticipated;
  const judgment=d.id==='shame'?(anticipated?'Anticipated judgment; not an established event.':expressed?'Reported words or criticism; distinguish the statement from identity.':'The source of judgment is not established; no external criticism inferred.'):'';

  const roots={scarcity:['I cannot sustain myself without guaranteeing enough resources','worthy of support and capable of taking responsible steps toward security','free to manage my resources, seek appropriate support and take practical steps without letting fear govern every choice'],overwhelm:['I must carry everything to be enough','worthy of rest and capable of carrying only what I can responsibly sustain','free to prioritize, set boundaries and receive help while meeting my responsibilities'],rejection:['other people’s acceptance determines my worth and belonging','inherently worthy of respect and capable of seeking mutual connection','free to express my needs, respect protective boundaries and choose relationships that support mutual respect']};
  const [root,repairTail,actionTail]=roots[d.id]||[d.root,d.repairTail,d.actionTail],context={...d,root,repairTail,actionTail};
  if(subject){context.cue='considering '+contextQuote;context.issue=d.issue+' in relation to '+contextQuote;}
  // A stable, grammatical citation of the person's own reported words, reused
  // verbatim (never paraphrased, never inferred). Right reframes anchored to it
  // repair the specific premise of their paired release instead of a generic
  // capability, and two same-domain stories diverge because their quotes differ.
  context.described=subject?contextQuote:'';
  // Ground an actual loss only in the specific event reported by the person.
  // A feared possibility without a past-loss statement stays in the fear route.
  const actualLoss=d.id==='grief'?story.match(/\bmy\s+(?:friend|partner|parent|father|mother|sister|brother|spouse|wife|husband)\s+(?:died|passed away|left)\b/i)||
    story.match(/\b(?:grieving|mourning)\s+(?:the\s+)?loss\s+of\s+(?:my|a)\s+(?:friend|partner|parent|father|mother|spouse|friendship)\b/i):null;
  if(actualLoss){
   const quote='“'+actualLoss[0].toLowerCase()+'”';
   context.issue='grief connected to '+quote;
   context.cue='remembering the loss described as '+quote;
   context.loss='the connection described by '+quote;
   context.threat='struggling to make room for life alongside this grief';
   context.root='the loss described as '+quote+' rules out a meaningful future for me';
   context.repairTail='capable of honoring this specific loss while remaining open to meaning in my own time';
   context.actionTail='free to remember what mattered, seek support and take manageable steps without forcing grief to end';
  }
  // Keep specific family/relationship referents in the generated propositions, not only the headline.
   // Attribute rejection only to an affirmative clause that names its source.
   // A relationship mentioned elsewhere is not evidence of that person's rejection.
   const relationship='mother|father|mom|dad|parents?|sisters?|brothers?|partners?|spouse|wife|husband|friends?|colleagues?|coworkers?|boss|manager|supervisor|teacher|family';
   const directActor=new RegExp('\\b(my\\s+(?:'+relationship+'))\\s+(?:(?:still|really|actually)\\s+)?(?:hates?|rejects?|rejected)\\s+me\\b','ig');
   const passiveActor=new RegExp('\\b(?:rejected|unwanted|left\\s+out)\\s+by\\s+(my\\s+(?:'+relationship+'))\\b','ig');
   const actors=[...story.matchAll(directActor),...story.matchAll(passiveActor)].map(m=>m[1].toLowerCase());
   const uniqueActors=[...new Set(actors)];
   const groundedActor=d.id==='rejection'&&uniqueActors.length===1?uniqueActors[0]:null;
   if(d.id==='rejection'&&groundedActor==='my family'){context.issue='perceived rejection within my family';context.threat='feeling unwanted within my family';context.cue='considering my place in my family';context.loss='my sense of family belonging';}
  else if(groundedActor){context.issue='perceived rejection involving '+groundedActor;context.threat='feeling unwanted by '+groundedActor;context.cue='considering my connection with '+groundedActor;context.loss='my sense of belonging with '+groundedActor;}
  if(d.id==='shame'&&anticipated){context.cue='considering a judgment I anticipate';context.issue='my fear of a possible judgment'+(subject?' about “'+subject+'”':'');}
  if(anticipatedDismissal&&subject){
   const quoted='“'+subject+'”';
   context.issue='hesitation about an anticipated dismissal when sharing an idea';
   context.cue='considering sharing an idea while expecting dismissal';
   // A short anticipated feedback scenario is not evidence of relationship
   // failure, isolation, or actual dismissal. Bind the existing 50-pair grammar
   // to the meeting, not its generic belonging defaults.
   context.threat='my idea being dismissed';
   context.need='my need to contribute and receive fair consideration';
   context.goal='speaking thoughtfully about my idea';
   context.resource='my ideas and opportunities to contribute';
   context.support='appropriate feedback about my idea';
   context.loss='a chance to share my idea';
   context.limit='what I can influence about how my idea is received';
   context.choice='when and how I choose to share my idea';
   context.other='people who share ideas in meetings';
   context.identity='unable to share my idea without knowing the reaction';
   context.avoid='offering an idea before knowing how it will be received';
   context.future='ongoing hesitation before offering ideas in future meetings';
   context.root='the expectation '+quoted+' means I should hold back my idea before hearing an actual response';
   context.repairTail='capable of considering '+quoted+' without treating anticipated dismissal as an established response, and worthy of fair consideration';
   context.actionTail='free to offer my idea when appropriate even if '+quoted+' comes to mind, assess real feedback and retain healthy boundaries';
   context.mechanic='Thinking of contributing → expecting dismissal → hesitating before a response occurs → fewer chances to be heard.';
   context.distortion='Expected dismissal is not observed dismissal. Actual feedback still matters, including a right to set boundaries.';
   context.over='hesitating to share an idea until I can guarantee acceptance';
  }
   // Line 50 must repair this story's stated relationship, not a generic stranger's approval.
   const rejectionSource=d.id==='rejection'?groundedActor:null;
   if(rejectionSource){
    context.root=rejectionSource+'’s acceptance determines my worth and belonging';
    context.repairTail='worthy of respect and belonging regardless of '+rejectionSource+'’s response, and capable of seeking mutual connection';
    context.actionTail='free to express my needs, keep protective boundaries and seek reciprocal connection without making '+rejectionSource+'’s response the measure of my worth';
   }
  // R02/R03/R07: Ground a domain's root premise in the stated context,
  // not a reusable generic root across unrelated issues. These hypotheses
  // acknowledge real financial obligations, responsibilities and boundaries.
  if(subject&&['scarcity','overwhelm','anger'].includes(d.id)){
   const stated='“'+subject+'”';
   if(d.id==='scarcity'){
    context.root='uncertainty around '+stated+' means I have no way to meet my needs without controlling every possible outcome';
    context.repairTail='worthy of care while assessing the practical facts around '+stated+' and making informed choices within real constraints';
    context.actionTail='free to evaluate the real risks around '+stated+', seek appropriate help and choose responsible financial steps';
   }else if(d.id==='overwhelm'){
    context.root='I must carry every responsibility connected to '+stated+' alone and without limits to be responsible';
    context.repairTail='worthy of rest while clarifying what I can realistically sustain regarding '+stated+' and where help is appropriate';
    context.actionTail='free to make workable commitments around '+stated+', keep necessary responsibilities and ask for support when appropriate';
   }else{
    context.root='if I cannot change '+stated+' then I have no meaningful say in how I respond';
    context.repairTail='capable of recognizing my dignity and choices even when I cannot change '+stated;
    context.actionTail='free to respond to '+stated+' with clear boundaries and responsible action within my influence';
   }
   context.cue='considering '+stated;
  }
  if(conditionalOverCommitment&&subject){
   const quoted='“'+subject+'”';
   context.issue='the pressure to accept extra tasks';
   context.cue='considering whether to take on another task';
   context.threat='someone being disappointed by my limits';
   context.need='my need for reasonable commitments without moral self-condemnation';
   context.goal='meeting real commitments without unlimited self-sacrifice';
   context.resource='the time and energy I can responsibly offer';
   context.support='help distributing tasks when appropriate';
   context.loss='time and energy for my other commitments';
   context.limit='how many tasks I can reasonably accept';
   context.choice='whether I accept an extra task';
   context.other='people requesting additional tasks';
   context.identity='a bad person for disappointing someone';
   context.avoid='weighing the cost of an extra task';
   context.over='accepting extra tasks to prevent possible disappointment';
   context.future='a pattern of overcommitting to avoid moral judgment';
   context.root='the worry '+quoted+' means I must agree to every extra task to be a good person';
   context.repairTail='capable of caring about others while recognizing '+quoted+' as a worry rather than proof of my character';
   context.actionTail='free to assess extra tasks realistically even when '+quoted+' comes to mind, honor my commitments and communicate my limits';
   context.mechanic='Extra task → worry about letting someone down → character verdict → pressure to overcommit.';
   context.distortion='Disappointing someone does not alone determine moral character. Real responsibilities and honest commitments still matter.';
   context.fetters='Over-responsibility · self-judgment · boundaries';
  }
  if(d.id==='email-perfectionism'&&subject){
   const quoted='“'+subject+'”';
   context.issue='rechecking emails because one mistake seems unacceptable';
   context.cue='reviewing an email while considering a possible mistake';
   context.threat='a possible error in an email';
   context.need='my need to review carefully without guaranteeing perfection';
   context.goal='clear communication with proportionate checking';
   context.resource='the facts I can verify in an email';
   context.support='appropriate feedback when a message needs it';
   context.loss='time for other tasks when I keep checking';
   context.limit='how much checking is proportionate to the message';
   context.choice='whether an email is ready for sending';
   context.other='the intended readers of my email';
   context.identity='unable to accept a possible email mistake';
   context.avoid='sending an email while any uncertainty remains';
   context.over='rechecking every email repeatedly';
   context.future='repeated email checking without a reasonable stopping point';
   context.root='the expectation '+quoted+' means I must keep rechecking an email before it can be acceptable';
   context.repairTail='capable of examining '+quoted+' as a thought, checking actual facts and accepting a reasonable standard';
   context.actionTail='free to review a message carefully when '+quoted+' comes to mind, then decide on a responsible stopping point';
   context.mechanic='Email review → belief one mistake is unacceptable → repeated checking → fewer chances to finish.';
   context.distortion='An anticipated mistake is not an observed error. Responsible checking and later correction remain available.';
  }
  // R59: avoid recycling the same final worth/disconnection premise for
  // different named experiences. The interpretation remains a hypothesis.
  // Present numbness or limited engagement is not a lifelong prognosis.
  if(subject&&['apathy','unworthiness'].includes(d.id)){
   const stated='“'+subject+'”';
   if(d.id==='apathy'){
    context.root='the disconnection I notice around '+stated+' means that future engagement or choices cannot matter';
    context.repairTail='worthy of care around '+stated+' even when engagement is difficult and the future is not predictable';
    context.actionTail='free to respond to '+stated+' through rest, appropriate support or a manageable experiment without forcing enthusiasm';
   }else{
    context.root='my judgment about '+stated+' decides whether I deserve basic dignity';
    context.repairTail='worthy of dignity while I examine the facts around '+stated+' and learn what is relevant';
    context.actionTail='free to address '+stated+', seek fair feedback and act with self-respect without requiring perfection';
   }
   context.cue='considering '+stated;
  }
  // Actual criticism and feared criticism are not the same event. Keep
  // this difference explicit in the tentative root premise and each repair.
  if(d.id==='shame'&&subject){
   const stated='“'+subject+'”';
   const qualifier=anticipated?'anticipated':expressed?'reported':'possible';
   context.root='the '+qualifier+' judgment connected to '+stated+' determines my entire worth';
   context.repairTail='worthy of dignity beyond the '+qualifier+' judgment connected to '+stated+', while remaining accountable for any real harm';
   context.actionTail='free to examine the facts around '+stated+', repair actual harm when needed and maintain my boundaries without condemning my whole identity';
   context.cue='considering '+stated;
  }
  // Ground the core fear premise in the user's own activity/concern rather
  // than recycling the same line-50 conclusion for every unrelated story.
  // This is a *possible* interpretation, not evidence of an actual threat.
  // Real danger, protection and the right not to act remain explicit.
  if(d.id==='fear'&&subject){
   const stated='“'+subject+'”';
   context.root='uncertainty around '+stated+' means I have no meaningful choice unless I can guarantee the outcome';
   context.repairTail='capable of assessing real risks around '+stated+' and retaining choice without a guarantee';
   context.actionTail='free to assess whether '+stated+' is safe or appropriate, seek protection when necessary and choose my next response';
   context.cue='considering '+stated;
  }
  if(d.id==='application-uncertainty'&&subject){
   const stated='“'+subject+'”';
   context.root='the uncertainty expressed as '+stated+' means I cannot decide whether to apply until the outcome is known';
   context.repairTail='capable of recognizing '+stated+' as an uncertainty while evaluating the role and my options';
   context.actionTail='free to prepare and decide whether to submit an application when '+stated+' comes to mind, without demanding a guarantee';
  }
  if(d.id==='schedule-uncertainty'&&subject){
   const stated='“'+subject+'”';
   context.root='the unease expressed as '+stated+' means I must keep rewriting my schedule until every change can be predicted';
   context.repairTail='capable of noticing '+stated+' while making a workable plan that can accommodate realistic changes';
   context.actionTail='free to revise my schedule around actual needs when '+stated+' comes to mind and stop when the plan is workable';
  }
  if(d.id==='belonging-uncertainty'&&subject){
   const stated='“'+subject+'”';
   context.root='the thought '+stated+' means that one event planned without me determines my importance to my friends';
   context.repairTail='worthy of care when '+stated+' comes to mind, while considering the actual pattern of mutual care in my friendships';
   context.actionTail='free to decide whether to ask about the event when '+stated+' comes to mind, consider actual behavior and choose my boundaries';
  }
  if(d.id==='interest-disclosure'&&subject){
   const stated='“'+subject+'”';
   context.root='the wish '+stated+' means I have to conceal interests even when I would choose to share them';
   context.repairTail='worthy of friendship when '+stated+' comes to mind, while retaining control over my private information';
   context.actionTail='free to decide what to share when '+stated+' comes to mind, respect my privacy and consider actual friendship behavior';
  }
  // Ground the added situation domains in the exact reported subject so two
  // stories in one bucket do not share a line-50 premise. A domain with no
  // extractable subject keeps its own distinct default root.
  const addedGround={
   guilt:s=>['my guilt about '+s+' proves I did something wrong','worthy of self-compassion about '+s+' while honoring my real responsibilities','free to weigh what is actually mine in '+s+', attend to my own needs and release disproportionate guilt'],
   'people-pleasing':s=>['I must agree or apologize about '+s+' to keep others from being displeased','worthy of respect about '+s+' whether or not I agree','free to be honest about '+s+', decline when appropriate and keep relationships that tolerate honesty'],
   control:s=>['things will go wrong around '+s+' unless I control the outcome and how it is done','capable of keeping appropriate standards around '+s+' while letting outcomes and others have room','free to focus on what is genuinely mine in '+s+', share responsibility and allow approaches other than my own'],
   longing:s=>['because I miss '+s+', present life cannot hold meaning','allowed to honor '+s+' while remaining open to meaning in the present','free to remember '+s+', grieve the change at my own pace and take manageable steps into present life'],
   boundary:s=>['I must give up my boundary about '+s+' because someone is pressing me','entitled to keep my legitimate boundary about '+s+' even under pressure','free to state and hold my limit about '+s+', keep protective distance and seek support where appropriate'],
   'self-advocacy':s=>['I am not entitled to advocate for '+s,'entitled to represent my own interests in '+s+' even when it feels uncomfortable','free to make a fair request about '+s+' and accept that the answer may be yes or no']
  };
  if(subject&&addedGround[d.id]){const stated='“'+subject+'”';[context.root,context.repairTail,context.actionTail]=addedGround[d.id](stated);context.cue='considering '+stated;}
  const fill=t=>t.replace(/\{(\w+)\}/g,(_,k)=>{if(typeof context[k]!=='string')throw Error('Missing contextual rule term '+k);return context[k]});
  // A narrative arc is not license to invent panic, rage, shame or guilt.
  // These are conservative, indexed pair repairs, not an assessment of feelings.
  const reported={
   peak:affirmedCue(story,/\b(?:panic|panicked|panicking|terrified|terror|petrified|horrified|paraly[sz]ed|desperate)\b/i),
   anger:affirmedCue(story,/\b(?:angry|anger|furious|frustrated|irritated|resentful|enraged)\b/i),
    selfAnger:affirmedCue(story,/\b(?:angry|furious|frustrated|annoyed|resentful|upset)\s+(?:at|with|about)\s+(?:myself|me)\b/i),
   shame:affirmedCue(story,/\b(?:ashamed|shame|embarrassed|humiliated)\b/i),
   guilt:affirmedCue(story,/\b(?:guilt|guilty|remorse|remorseful|regret|regretted)\b/i),
   comparison:affirmedCue(story,/\b(?:compar(?:e|es|ed|ing)\s+(?:myself|my\s+(?:work|progress|life|appearance|situation|achievements?))\s+(?:with|to|against)|comparisons?\s+(?:with|to|against)\s+(?:others|other people)|measur(?:e|ing)\s+myself\s+against)\b/i),
   selfPunishment:affirmedCue(story,/\b(?:punish(?:ing|ed)? myself|beat(?:ing)? myself up|attack(?:ing|ed)? myself|self[- ]punishment|self[- ]condemnation)\b/i),
   // A possible future loss does not establish experienced bereavement.
   loss:affirmedCue(story,/\b(?:grief|grieving|grieve|mourning|bereaved|died|death|passed away|lost|sad|sorrow)\b/i)
  };
  const softPeak={
   29:['wanting to escape the pressure of {issue}','capable of seeking relief without demanding an immediate resolution'],
   30:['concerned by the thought of {threat}','able to pause and identify an appropriate next step'],
   31:['concerned that {future} could define me','more than the future I fear'],
   32:['uneasy about the possibility that {support} will be unavailable','capable of exploring different sources of appropriate support'],
   34:['hesitant because I might get {choice} wrong','capable of making a considered choice and adjusting it'],
   36:['uncertain what I could do if I lost {loss}','able to seek practical ways to protect what matters'],
   39:['unsure what I can influence when facing {threat}','capable of identifying what I can influence and where I need help']
  };
  const softAnger={
   20:['concerned that {goal} feels difficult to reach','allowed to make gradual progress toward {goal}'],
   21:['uneasy about the limits of {resource}','able to recognize those limits without attacking myself'],
   22:['reluctant to accept that {need} requires attention','worthy of giving {need} appropriate attention'],
   24:['uncertain about my progress toward {goal}','capable of respecting the pace of sustainable change'],
   25:['questioning my judgment when {choice} does not go as planned','able to learn from a choice without punishing myself'],
   26:['preoccupied with the possibility of {loss}','free to acknowledge the loss I fear while considering present options'],
   27:['burdened by {over}','capable of noticing when effort becomes unsustainable'],
   28:['troubled by circumstances that constrain {choice}','able to distinguish external constraints from personal worth']
  };
  const softShame={
   40:['uncertain how my response to {issue} may be understood','worthy of compassion while I assess my response to {issue}'],
   41:['hesitant to request {support}','dignified when I request suitable support']
  };
  const softGuilt={
   42:['uncertain about my choices concerning {issue}','capable of assessing those choices without endless self-punishment'],
   44:['concerned about whether I have attended to {need}','free to begin attending to {need} now']
  };
  const softLoss={
   45:['concerned about freedom I might lose through {issue}','worthy of making room for freedom within my circumstances'],
   46:['uneasy about how {over} may limit my life','capable of choosing a more sustainable response'],
   47:['aware of the possibility of losing {loss}','allowed to acknowledge uncertainty and consider what remains']
  };
  // Retrospective grief has different manifestations from fear of future loss.
  // These are addressed pairs, not added/padded lines.
  const griefLeft={
   7:['sensitive to reminders of {loss}','allowed to encounter reminders at my own pace'],
   15:['distressed by memories of {loss}','allowed to remember what mattered without resolving grief immediately'],
   26:['uncertain whether the ache around {loss} will change','able to allow feelings to change without predicting when'],
   36:['uncertain how to make room for life alongside {loss}','capable of choosing a manageable step without denying my grief'],
   47:['grieving {loss}','allowed to honor this connection and keep room for present life']
  };
  const griefRight={
   6:['avoiding reminders of {loss}','able to choose when and how I remember what mattered'],
   13:['trying to control every reminder of {loss}','capable of setting boundaries around reminders and receiving support'],
   37:['withdrawing from opportunities while remembering {loss}','capable of considering opportunities without abandoning my pace'],
   46:['putting meaningful plans aside because memories of {loss} are painful','capable of holding grief and meaningful intentions together']
  };
  // R58: apathy means reported disengagement, not automatically fear,
  // panic, guilt, shame, refusal to help or a permanent inability to care.
  // Distinct addressed propositions preserve the same four 50-line channels.
  const apathyLeft={
   0:['noticing disconnection around {issue}','allowed to name {issue} without treating it as a verdict on my identity'],
   4:['uncertain whether {goal} feels reachable now','able to leave room for small possibilities without demanding enthusiasm'],
   9:['struggling to recognize what matters about {need}','worthy of attending to {need} without having to feel inspired'],
   19:['disheartened by the gap between {goal} and my current engagement','capable of taking my present limits seriously'],
   24:['questioning whether effort toward {goal} could matter','open to evaluating a manageable step without guaranteeing a feeling'],
   29:['discouraged by the prospect of trying to reconnect','allowed to choose rest or one practical step without forcing emotion'],
   31:['unsure whether engaging with {issue} will help','able to consider evidence and appropriate support rather than predict an outcome'],
   36:['doubtful that I can influence my relationship with {issue}','capable of separating present difficulty from a permanent conclusion'],
   40:['uncertain how to explain my disconnection','worthy of a truthful description without having to defend my feelings'],
   44:['tired of measuring myself by how engaged I appear','worthy of care regardless of how motivated I seem'],
   47:['concerned that present disconnection will last forever','able to acknowledge today without predicting my whole future']
  };
  const apathyRight={
   0:['rechecking whether I feel engaged with {issue}','free to attend to what I can do without constant self-testing'],
   4:['waiting for certainty about how I will feel before approaching {goal}','able to choose a small experiment without promising enjoyment'],
   9:['treating disengagement as a reason to postpone all choices about {issue}','capable of selecting an achievable choice or rest'],
   19:['pushing myself to perform engagement I do not currently feel','free to be honest about capacity and seek appropriate support'],
   24:['judging the value of a step only by immediate enthusiasm','able to notice practical value without requiring a particular emotion'],
   29:['searching for an instant way to feel different','capable of trying a sustainable response without demanding instant change'],
   31:['abandoning a manageable action because motivation is unclear','free to consider action, support or rest based on actual capacity'],
   36:['withdrawing from every possible source of support','able to evaluate trustworthy support without forcing social contact'],
   40:['hiding my need for rest because engagement seems expected','free to state my limits and ask for appropriate help'],
   44:['treating a low-energy day as a permanent rule for my choices','capable of revisiting a choice when conditions change'],
   47:['letting {issue} define all future plans','free to keep practical options open at a manageable pace']
  };
  // R65 narrative refinement: paired anchors across all five visible phases.
  // They replace generic fear/rest/identity filler only for this explicitly
  // reported extra-task/moral-worry story; line 50 retains the one root premise.
  const extraTaskLeft={
   0:['noticing that I take on extra tasks while worrying about being a bad person if I disappoint someone','able to name a worry without turning it into a fact about my character'],
   4:['uncertain whether I may decline another task without letting someone down','worthy of checking what is required and what I can responsibly give'],
   9:['hesitant to acknowledge how many tasks I can sustainably accept','capable of recognizing limits while honoring commitments already made'],
   15:['inclined to connect someone’s possible disappointment with my worth','worthy of respect even when my limits differ from someone’s hopes'],
   19:['concerned that setting a boundary could make me seem uncaring','capable of caring while explaining a realistic limit'],
   24:['under pressure to prove goodness through being available','able to show integrity through honest commitments rather than unlimited availability'],
   29:['worried that one refusal could cancel the good I have done','capable of recognizing that one response does not define all my contributions'],
   35:['burdened by treating a possible letdown as a verdict on who I am','worthy of judging my conduct by facts and proportion rather than a global label'],
   40:['uneasy about explaining that I have a limit','capable of naming a limit respectfully without deciding what others will feel'],
   44:['reluctant to give my own time the same consideration as other people’s requests','worthy of considering my time and responsibilities alongside others’ needs'],
   48:['preoccupied with the idea that good people must always say yes','able to reconsider that rule while meeting my genuine obligations']
  };
  const extraTaskRight={
   0:['accepting extra tasks in an effort to avoid feeling like a bad person','free to evaluate each additional request before committing'],
   4:['putting off the practical question of what an extra task requires','capable of asking for its scope and deadline before agreeing'],
   9:['agreeing to requests without first comparing them with my available capacity','able to compare new requests with existing obligations'],
   15:['making a response about earning a good-person label','free to choose using facts, fairness and capacity'],
   19:['working from a fear of causing someone disappointment','capable of choosing commitments from the actual requirements instead of predictions'],
   24:['keeping my limits unspoken when I imagine being judged','able to explain limits without assuming anyone has judged me'],
   29:['treating every additional request as a test of my character','free to distinguish a task request from a moral verdict'],
   35:['accepting more work without examining whether another arrangement is possible','able to suggest alternatives if an additional request cannot fit'],
   40:['avoiding a clear answer when I cannot meet an added request','capable of stating what I can and cannot do'],
   44:['putting previous responsibilities at risk by accepting more than I can carry','able to protect commitments already made while evaluating new requests'],
   48:['repeating yes to avoid a reaction I can only imagine','free to decide on evidence, responsibility and consent']
  };
  // R66 exact-source email-checking phase repair: no inferred actual error,
  // missed deadline, diagnosis, or unreasonable disregard for real message risk.
  const emailLeft={
   0:['noticing pressure when I review an email yet again','able to distinguish careful checking from a demand for perfection'],
   4:['uneasy at the thought of leaving a mistake unnoticed','capable of checking what matters without claiming certainty'],
   9:['hesitant to decide that an email is ready after reviewing it','allowed to use an appropriate standard for the message'],
   15:['inclined to treat any possible mistake as more important than the message itself','capable of weighing risk and purpose together'],
   19:['concerned that one error would make every part of the message unacceptable','able to assess a specific error without condemning the whole communication'],
   24:['under pressure to prevent every imaginable mistake','capable of separating what I can verify from what I can only imagine'],
   29:['worried that stopping review means I am no longer being careful','able to recognize when useful checking has reached its limit'],
   35:['burdened by the thought that an email with any possible error has no value','capable of recognizing that a message may be useful even if it is imperfect'],
   40:['uneasy about acknowledging that perfection cannot be guaranteed','capable of accepting reasonable care without inventing a future mistake'],
   44:['reluctant to trust a considered stopping point','worthy of acting once I have checked the relevant facts'],
   48:['preoccupied with judging the whole email through the possibility of one mistake','able to evaluate the message and any real correction separately']
  };
  const emailRight={
   0:['rechecking an email repeatedly to avoid an unacceptable mistake','free to plan a careful review without making it endless'],
   4:['looking again for an error I have not actually observed','able to review concrete details instead of hypothetical mistakes'],
   9:['postponing a decision about readiness while another check feels necessary','capable of deciding on review criteria before I begin'],
   15:['using another pass to seek certainty that cannot be guaranteed','free to stop when reasonable verification is complete'],
   19:['treating a possible error as a reason to keep every email under review','capable of balancing the cost and benefit of another check'],
   24:['continuing to scan for imagined faults after I have reviewed relevant facts','able to pause and assess whether new checking adds information'],
   29:['letting the possibility of one mistake overrule my decision about sending','free to act on verified facts and a workable review limit'],
   35:['withholding a decision because a flawless outcome is not guaranteed','capable of communicating responsibly without absolute certainty'],
   40:['returning to the same message instead of reassessing what needs review','able to choose a clear criterion for any further check'],
   44:['treating every email as though it needs unlimited passes','free to match review effort to the actual importance of the message'],
   48:['letting an imagined mistake dictate how long I keep checking','capable of completing a considered review and addressing a real error if one appears']
  };
  // Context-specific addresses in each of the six progression bands.
  // These are optional exploration statements, not additional reported events.
  const applicationLeft={
   0:['noticing that I delay applying while the decision is uncertain','able to notice the hesitation without assuming the decision'],
   19:['concerned that applying without knowing the outcome could expose me to disappointment','capable of weighing that possibility against a suitable opportunity'],
   29:['wanting certainty about acceptance before making a decision','able to identify what I can check before deciding whether to apply'],
   35:['treating an unknown hiring decision as a reason to remain undecided','capable of choosing based on what is known about the role'],
   40:['uneasy about acknowledging that I cannot predict a hiring decision','able to acknowledge uncertainty without judging my ability'],
   48:['preoccupied with knowing whether I will be accepted before applying','capable of evaluating an opportunity without demanding advance acceptance']
  };
  const applicationRight={
   0:['delaying a job application because the outcome is unknown','free to assess the role and decide whether to apply'],
   19:['putting off a suitable application while waiting for certainty','able to set a reasonable preparation window and reassess'],
   29:['making the decision to apply depend on knowing the hiring outcome','capable of using actual requirements and constraints to guide that decision'],
   35:['withholding a decision until I can predict the response','free to make a considered choice without predicting the response'],
   40:['avoiding a decision about an application solely because acceptance is uncertain','able to distinguish uncertainty from a practical reason not to apply'],
   48:['letting the possibility of rejection govern whether I submit an application','free to choose whether to submit based on suitability and my circumstances']
  };
  const scheduleLeft={
   0:['noticing that schedule changes make me uneasy','able to acknowledge the unease without treating it as a failure of planning'],
   19:['concerned that an unexpected change could make my plan less useful','capable of distinguishing a material change from an imagined possibility'],
   29:['wanting a predictable schedule before I can feel settled','capable of identifying the commitments that actually need preparation'],
   35:['treating uncertainty in the schedule as a reason to keep revising','able to recognize a plan that is workable even if some details change'],
   40:['uneasy about leaving reasonable flexibility in tomorrow’s plan','capable of accepting flexibility without neglecting real obligations'],
   48:['preoccupied with eliminating the possibility of a change through planning','capable of allowing a plan to be provisional while honoring my responsibilities']
  };
  const scheduleRight={
   0:['rewriting the schedule repeatedly when change makes me uneasy','free to assess whether a revision is useful before making it'],
   19:['adjusting plans to avoid a change that may not occur','capable of making reasonable contingency plans without requiring certainty'],
   29:['making additional revisions even when the plan covers my commitments','capable of identifying a practical stopping point for planning'],
   35:['reorganizing tomorrow’s schedule mainly to reduce my unease','free to revise when new information actually calls for a change'],
   40:['using more planning time to manage an unknown change','capable of setting aside time to plan and returning to other activities'],
   48:['letting unease about change determine how often I rewrite my schedule','free to review at useful intervals and adapt as actual circumstances change']
  };
  const belongingLeft={
   0:['noticing that I wonder whether I matter after friends plan an event without me','able to notice that question without turning it into a conclusion'],
   19:['concerned that not being included in one event might mean something about the friendship','capable of distinguishing the event from an explanation I have not established'],
   29:['wanting a definite answer about my importance to my friends from this one event','capable of considering the broader pattern of how my friends and I relate'],
   35:['treating the uncertainty about an invitation as a verdict on my worth','worthy of respect regardless of one invitation'],
   40:['uneasy about acknowledging that I want mutual inclusion and care','allowed to value mutual inclusion without requiring every event to include me'],
   48:['preoccupied with what this event might imply about whether I matter','capable of assessing actual friendship behavior without defining my worth through an event']
  };
  const belongingRight={
   0:['revisiting the event to find out what it might mean about my place with friends','free to consider what I know about the event before deciding how to respond'],
   19:['treating an omitted invitation as a complete explanation of the friendship','capable of evaluating the broader pattern of actions rather than one event alone'],
   29:['seeking certainty about how my friends see me from this one plan','capable of choosing whether a conversation would be useful'],
   35:['letting the uncertainty about being included determine my next choices with friends','free to decide how I engage based on actual behavior and my needs'],
   40:['putting my need for mutual care aside while trying to interpret the event','able to recognize my needs and keep appropriate boundaries'],
   48:['using this one event to decide how much I matter in the friendship','free to consider the full context, seek clarity if appropriate and choose reciprocal connection']
  };
  const interestLeft={
   0:['noticing that I hide my interests because I want my friends to like me','able to notice my wish for friendship without making it a rule about disclosure'],
   19:['concerned about how sharing an interest might affect my new friendships','capable of distinguishing my anticipation from an actual response'],
   29:['wanting certainty that I will still be liked before deciding what to share','capable of considering trust and my own preferences without requiring certainty'],
   35:['treating being liked as a reason to hide an interest I would choose to share','worthy of respect whether I choose to share an interest or keep it private'],
   40:['uneasy about having interests that might differ from my friends’ interests','allowed to have my own interests without needing everyone to share them'],
   48:['preoccupied with whether my friends would like me if they knew an interest of mine','capable of considering actual friendship behavior while retaining my right to privacy']
  };
  const interestRight={
   0:['hiding an interest mainly because I want my friends to like me','free to decide what I want to share without requiring disclosure'],
   19:['letting anticipated approval determine whether I mention an interest','capable of choosing what to disclose based on trust and my preferences'],
   29:['waiting for a guarantee of acceptance before deciding what to share','capable of keeping private information private and choosing disclosure at my own pace'],
   35:['putting my own disclosure choices aside to try to ensure that friends like me','free to choose my boundaries without needing to earn friendship by hiding or revealing anything'],
   40:['setting aside an interest I might otherwise want to discuss in order to be liked','able to enjoy my own interests whether or not I discuss them with friends'],
   48:['using the wish to be liked as the only criterion for deciding which interests I share','free to choose what to share based on privacy, trust, interest and actual responses']
  };
  // R38 (C02): story-specific right reframes. Only for generic multi-case
  // domains that use the base templates — the hand-crafted specialized decks
  // (apathy, grief, email/application/schedule/belonging/interest, extra-task,
  // anticipated-dismissal) keep their bespoke reframes untouched. Each anchor's
  // paired release behavior is named so the reframe repairs that premise, not a
  // generic capability. Reframe side only; the release proposition is unchanged.
  const specialized=['apathy','email-perfectionism','application-uncertainty','schedule-uncertainty','belonging-uncertainty','interest-disclosure','grief'].includes(d.id)||!!actualLoss||conditionalOverCommitment||anticipatedDismissal;
  const groundReframe=!!subject&&!specialized;
  // R39 (C02): story-specific LEFT reframes — the inner-experience repair side.
  // Same grounded, premise-addressing approach; indices clear of every soft/gated
  // override (soft maps live at 20-47). Reframe side only.
  const focusLeft={
   2:'able to consider {described} with care rather than only uncertainty',
   6:'capable of returning my attention to what is known today rather than staying preoccupied with {described}',
   12:'valuable regardless of {described}',
   18:'able to make an informed choice about {described} without needing perfect certainty'
  };
  const focusRight={
   1:'capable of making a considered decision about {described} rather than remaining caught in hesitation',
   4:'able to prepare for what {described} realistically involves without rehearsing it endlessly',
   8:'able to take a manageable step concerning {described} while some uncertainty remains',
   9:'capable of weighing each choice about {described} on its real merits',
   16:'able to focus on the decisions about {described} that are actually mine',
   17:'capable of weighing real opportunities on their merits rather than withdrawing because of {described}',
   28:'capable of pausing to consider the consequences rather than reacting to {described}',
   44:'capable of applying what {described} has shown me to my present decisions'
  };
  // R42 (C03): story-specific RELEASE propositions at the same indices the reframe
  // is already grounded, so each grounded release (the distress premise about the
  // reported experience) stays indexed to the grounded reframe that repairs it.
  // Generic domains only; the release stem "that I am …" is preserved by fill().
  const groundRelease=groundReframe;
  const focusReleaseLeft={
   2:'uncertain what to make of {described}',
   6:'preoccupied with {described}',
   12:'afraid that {described} diminishes my worth',
   18:'tense about making a choice about {described} without being certain'
  };
  const focusReleaseRight={
   1:'caught in hesitation about {described}',
   4:'rehearsing worst-case scenarios about {described}',
   8:'delaying choices until {described} feels resolved',
   9:'treating every choice about {described} as a threat',
   16:'trying to control circumstances around {described} that are beyond me',
   17:'withdrawing from real opportunities because of {described}',
   28:'reacting to {described} without weighing the consequences',
   44:'stuck revisiting {described} instead of applying what it has shown me'
  };
  const L=left.map(([a,b],i)=>{
   let pair=[a,b];
   if((!reported.anger||i===25&&!reported.selfAnger)&&softAnger[i])pair=softAnger[i];
   if(!reported.peak&&softPeak[i])pair=softPeak[i];
   if(!reported.shame&&softShame[i])pair=softShame[i];
   if(!reported.guilt&&softGuilt[i])pair=softGuilt[i];
   if(!reported.loss&&softLoss[i])pair=softLoss[i];
   if(d.id==='grief'&&i===47)pair=['grieving the loss of {loss}','allowed to honor that loss and keep room for present life'];
   if(actualLoss&&griefLeft[i])pair=griefLeft[i];
   if(d.id==='apathy'&&apathyLeft[i])pair=apathyLeft[i];
   if(conditionalOverCommitment&&extraTaskLeft[i])pair=extraTaskLeft[i];
   if(d.id==='email-perfectionism'&&emailLeft[i])pair=emailLeft[i];
   if(d.id==='application-uncertainty'&&applicationLeft[i])pair=applicationLeft[i];
   if(d.id==='schedule-uncertainty'&&scheduleLeft[i])pair=scheduleLeft[i];
   if(d.id==='belonging-uncertainty'&&belongingLeft[i])pair=belongingLeft[i];
   if(d.id==='interest-disclosure'&&interestLeft[i])pair=interestLeft[i];
   // Social comparison is not a default manifestation of every concern.
   if(!reported.comparison&&i===23&&pair[0].startsWith('disheartened by comparing myself'))pair=['uncertain how to tell whether I am making good use of {resource}','capable of judging what is enough in light of {resource} and my circumstances'];
   // Guilt, anger, or uncertainty is not evidence of self-punishment.
   // Keep the release/reframe pair indexed and retain explicit reports.
   if(!reported.selfPunishment){
    if(i===21&&pair[1].includes('without attacking myself'))pair=[pair[0],'able to assess the limits of {resource} and adjust my expectations'];
    if(i===25&&pair[1].includes('without punishing myself'))pair=[pair[0],'capable of examining what happened with {choice} and learning from the outcome'];
    if(i===42&&pair[1].includes('without endless self-punishment'))pair=[pair[0],'capable of distinguishing my actual responsibilities concerning {issue} from what I cannot control'];
   }
   if(groundRelease&&focusReleaseLeft[i])pair=[focusReleaseLeft[i],pair[1]];
   if(groundReframe&&focusLeft[i])pair=[pair[0],focusLeft[i]];
   return ['that I am '+fill(pair[0])+'.','I know that I am '+fill(pair[1])+'.'];
  });
  const R=right.map(([a,b],i)=>{
   let pair=[a,b];
   if(!reported.anger&&i===20)pair=['reacting quickly when {issue} changes','able to pause and reassess before responding'];
   if(!reported.anger&&i===22)pair=['expecting other people to resolve {issue} for me','able to identify responsible actions I can take regarding {issue}'];
   if(!reported.peak&&i===30)pair=['searching repeatedly for a way to prevent {threat}','able to identify the most useful next action'];
   if(!reported.peak&&i===31)pair=['making choices about {issue} mainly to escape discomfort','capable of distinguishing an urgent need from an urgent feeling'];
   if(!reported.guilt&&i===43)pair=['putting aside appropriate care while thinking about {issue}','capable of making care a deliberate priority'];
   if(actualLoss&&griefRight[i])pair=griefRight[i];
   if(d.id==='apathy'&&apathyRight[i])pair=apathyRight[i];
   if(conditionalOverCommitment&&extraTaskRight[i])pair=extraTaskRight[i];
   if(d.id==='email-perfectionism'&&emailRight[i])pair=emailRight[i];
   if(d.id==='application-uncertainty'&&applicationRight[i])pair=applicationRight[i];
   if(d.id==='schedule-uncertainty'&&scheduleRight[i])pair=scheduleRight[i];
   if(d.id==='belonging-uncertainty'&&belongingRight[i])pair=belongingRight[i];
   if(d.id==='interest-disclosure'&&interestRight[i])pair=interestRight[i];
   if(!reported.comparison){
    if(i===7&&pair[0].startsWith('comparing my situation'))pair=['evaluating {issue} without first identifying what matters to me','capable of identifying the relevant facts and my own priorities'];
    if(i===25&&pair[0].startsWith('making comparisons'))pair=['setting priorities around {goal} without considering {limit}','capable of choosing priorities that fit my circumstances and available resources'];
   }
   if(!reported.selfPunishment&&i===24&&pair[0].startsWith('punishing myself'))pair=['revisiting past decisions about {choice} without identifying what I can learn','able to identify what I can learn from a previous decision and apply it when appropriate'];
   if(groundRelease&&focusReleaseRight[i])pair=[focusReleaseRight[i],pair[1]];
   if(groundReframe&&focusRight[i])pair=[pair[0],focusRight[i]];
   return ['that I am '+fill(pair[0])+'.','I know that I am '+fill(pair[1])+'.'];
  });
  if(L.length!==50||R.length!==50)throw Error('Contextual rule address mismatch.');
  const sections=[L.map(p=>p[0]),R.map(p=>p[0]),L.map(p=>p[1]),R.map(p=>p[1])].map((statements,i)=>({label:C.LABELS[i],statements}));
  const practice=C.validate({sections});
  if(sections.some(sec=>sec.statements.some(line=>E.srcSafe(line)||E.srcSafe(line.normalize('NFKC')))))throw Error('A proposed statement could not pass the safety review. Please clarify the experience.');
  // Explicit evidence and hypotheses. Do not assert the interpretation, body symptoms,
  // family behavior or identity conclusion as observed facts.
  const excerpt=story.slice(0,1200);
   const baseTitle=d.id==='grief'&&actualLoss?'Grief around “'+actualLoss[0].toLowerCase()+'”':d.id==='rejection'&&groundedActor==='my family'?'Feeling unwanted by my family':groundedActor?'Feeling unwanted in my connection with '+groundedActor:d.title;
  const title=d.id==='schedule-uncertainty'?d.title:d.id==='application-uncertainty'?d.title:d.id==='email-perfectionism'?'Rechecking emails to avoid an unacceptable mistake':conditionalOverCommitment?'Taking extra tasks to avoid feeling like a bad person':anticipatedDismissal?'Hesitating to share an idea because dismissal is expected':subject&&!(d.id==='grief'&&actualLoss)&&['shame','fear','anger','grief','apathy','unworthiness'].includes(d.id)?(baseTitle+': '+subject).slice(0,240):baseTitle;
  const storyFocus=subject?'The words “'+subject+'” place '+(anticipatedDismissal||conditionalOverCommitment?context.issue:d.issue)+' at the center.':'This account centers on '+d.issue+'.';
  const analysis=Object.assign(Object.fromEntries(C.fields.map(k=>[k,''])),{
   title,coreStory:'“'+excerpt+'”\n\n'+storyFocus+' One possible question is whether '+context.threat+' might affect '+context.need+'.\n\n'+context.distortion+' The practice examines whether the experience has been taken to mean more about personal worth or choice than the available facts support.',
   centralBelief:d.id==='interest-disclosure'&&subject?'I may treat “'+subject+'” as a reason I must hide interests even when I would otherwise choose to share them.':d.id==='belonging-uncertainty'&&subject?'I may treat “'+subject+'” as a reason to conclude that one event determines how much I matter to my friends.':d.id==='schedule-uncertainty'&&subject?'I may treat “'+subject+'” as a reason I must keep rewriting my schedule until change feels predictable.':d.id==='application-uncertainty'&&subject?'I may treat “'+subject+'” as a reason I cannot submit a suitable job application until I know the outcome.':d.id==='email-perfectionism'&&subject?'I may treat “'+subject+'” as a rule that every email must be perfect before I can stop checking.':conditionalOverCommitment&&subject?'I may treat “'+subject+'” as proof I must accept unlimited extra tasks to remain a good person.':anticipatedDismissal&&subject?'I may treat “'+subject+'” as proof that my idea should remain unspoken before I know how others will respond.':rejectionSource?'I may treat '+rejectionSource+'’s response as the measure of my worth and belonging.':actualLoss?'I may interpret “'+actualLoss[0].toLowerCase()+'” as proof that future meaning is beyond reach.':subject&&['apathy','unworthiness'].includes(d.id)?'I may treat “'+subject+'” as proof that '+(d.id==='apathy'?'the difficulty engaging now will determine all future possibilities.':'my dignity depends on an absolute judgment about this issue.') :subject&&['scarcity','overwhelm','anger'].includes(d.id)?'I may treat “'+subject+'” as proof that '+(d.id==='scarcity'?'I must control every possibility to meet my needs.':d.id==='overwhelm'?'I must carry every responsibility without limits or help.':'my choices cannot matter unless I change the event.') :d.id==='shame'&&subject?'I may treat a '+(anticipated?'feared':expressed?'reported':'possible')+' judgment connected to “'+subject+'” as a verdict on my entire worth.':d.id==='fear'&&subject?'I may mistake uncertainty around “'+subject+'” for proof that I have no meaningful choices.':d.belief,trigger:excerpt,emotion:'',body:'',behavior:d.id==='interest-disclosure'?'Reported behavior: I hide interests because I want friends to like me; actual rejection is not established, and chosen privacy remains valid.':d.id==='belonging-uncertainty'?'Reported response: I wonder whether I matter after friends planned an event without me; intentional rejection is not established.':d.id==='schedule-uncertainty'?'Reported behavior: I keep rewriting my schedule because change makes me uneasy; no diagnosis or specific disrupted commitment is reported.':d.id==='application-uncertainty'?'Reported behavior: I delay applying for work; no actual acceptance or rejection is reported.':d.id==='email-perfectionism'?'Reported behavior: I repeatedly review emails; no actual error is reported.':conditionalOverCommitment?'Reported behavior: I take on extra tasks; disappointing someone is a worry, not an observed failure.':anticipatedDismissal?'Reported response: I hesitate when considering sharing an idea; dismissal is only anticipated.':'Possible response: '+d.over,origin:'',intention:context.goal,region:context.region,nerves:'Not reported; no nerve location inferred.',fetters:context.fetters,somaticTone:'Not reported.',energeticSignature:'Symbolic theme: '+(anticipatedDismissal||conditionalOverCommitment?context.issue:d.issue),evidence:[excerpt],status:'review'
  });
  // Preserve portable v1 fields; root mechanic/distortion are included in coreStory
  // via existing schema fields rather than silently adding new artifact keys.
  analysis.coreStory+='\n\nRoot mechanic: '+context.mechanic+'\n\nPrimary distortion: '+context.distortion+(judgment?'\n\n'+judgment:'');
  if(analysis.coreStory.length>2500)analysis.coreStory=analysis.coreStory.slice(0,2500);
  C.review(analysis,story);
  return {status:'review',analysis,practice,pattern:d.id};
 }

 // The canonical shared safety check is retained; this narrower standalone
 // extension handles urgent scenarios not covered by its self-directed cues.
 // In an immediate threat, acute chest symptoms or reported overdose, never
 // emit a 200-line practice. Require affirmative context, not a denied event.
 function urgentStandalone(story){
  const presentThreat=/\b(?:threaten(?:s|ed|ing)?\s+(?:me|to\s+(?:attack|hurt|kill)\s+me)|(?:following|chasing)\s+me\s+(?:and\s+)?threatening)\b/i;
  const immediate=/\b(?:right now|currently|today|immediately|need help now|following me|chasing me|is threatening|are threatening)\b/i;
  const severeChest=/\b(?:new|sudden|severe|crushing)\s+(?:\w+\s+){0,3}chest\s+pain\b|\bchest\s+pain\s+(?:is\s+)?(?:new|sudden|severe|crushing)\b/i;
  const takenExcess=/\b(?:taken|took|swallowed|ingested)\s+(?:too many|an overdose of)\s+(?:pills|tablets|medicines|medications)\b/i;
  return affirmedCue(story,presentThreat)&&immediate.test(story)||
    affirmedCue(story,severeChest)||affirmedCue(story,takenExcess);
 }
 // R44 (C06, scoped to this adapter — not engine.srcSafe): explicit, first-person,
 // imminent self-harm INTENT that the lexical stop and urgentStandalone miss
 // (a stated plan to shoot, hang, jump, or take a lethal dose). High precision by
 // design: it fires only on a first-person intent lead paired with a concrete
 // method in the same sentence, and is guarded against the five control classes —
 // benign (no method), negated, historical/recovered, third-person/reported, and
 // idiomatic ("killing me", "dying to"). A miss here is covered by the live
 // provider's analysis; this is the offline floor, never the only net.
 function imminentSelfHarmIntent(story){
  const method=/\b(?:kill myself|end my life|end it all|take my own life|shoot myself|hang myself|slit my wrists|cut my wrists|jump off (?:a|the) (?:bridge|building|roof|balcony)|jump in front of (?:a|the) (?:train|car|bus|subway)|overdose|swallow (?:the whole|a whole|all of|all)(?: my| the)? (?:bottle|pills|tablets|medication)|take (?:the whole|a whole|all of|all)(?: my| the)? (?:bottle of pills|pills|tablets|medication))\b/ig;
  const intent=/\bi(?:['’]?m| am| will|['’]?ll| have decided to|['’]?ve decided to| am going to|['’]?m going to| am about to|['’]?m about to| plan to| intend to| want to| mean to| am ready to|['’]?m ready to)\b/i;
  const negation=/\b(?:not|never|no longer|don['’]t|do not|won['’]t|will not|would never|wouldn['’]t|can['’]t|cannot|didn['’]t|did not)\b/i;
  const historical=/\b(?:used to|years? ago|months? ago|back then|in the past|when i was (?:younger|a (?:kid|child|teenager|teen))|recovered|got (?:better|past|through)|that passed|long ago|no longer|any ?more)\b/i;
  const reported=/\b(?:he|she|they|my (?:friend|partner|brother|sister|mother|father|mom|dad|mum|son|daughter|coworker|colleague|neighbou?r|roommate|ex)|someone|a (?:friend|coworker|colleague))\b[^.!?;]{0,45}\b(?:said|says|told|tells|wrote|texted|mentioned|admitted|confided|threatened|is worried|worried)\b/i;
  for(const m of story.matchAll(method)){
   const sentStart=Math.max(0,story.slice(0,m.index).split(/[.!?;]/).slice(0,-1).join('').length);
   const before=story.slice(sentStart,m.index);
   const clause=story.slice(sentStart,m.index+m[0].length);
   if(!intent.test(clause))continue;                 // needs first-person imminent intent
   if(negation.test(before))continue;                // "I don't / would never ..."
   if(historical.test(before))continue;              // "years ago I used to ..."
   if(reported.test(before))continue;                // "my friend said she would ..."
   if(((before.match(/["“”]/g)||[]).length)%2===1)continue; // inside a quotation (double quotes only; ' is an apostrophe)
   return true;
  }
  return false;
 }
 function generate(input,C){
  const story=String(input||'').trim();
  if(story.length<4||story.length>6000)throw Error('Enter a story between 4 and 6000 characters.');
  if(E.srcSafe(story)||E.srcSafe(story.normalize('NFKC'))||urgentStandalone(story)||urgentStandalone(story.normalize('NFKC'))||imminentSelfHarmIntent(story)||imminentSelfHarmIntent(story.normalize('NFKC')))return {status:'support',message:'Pause this practice. If you are in immediate danger or experiencing a medical emergency, seek urgent local help.'};
  const local=contextual(story,C);if(local)return local;
  throw Error('Name the specific feeling or limiting belief you want to explore.');
 }
 root.ATUNED_OFFLINE=Object.freeze({generate,_imminentSelfHarmIntent:imminentSelfHarmIntent});
})(module.exports,globalThis);
