# Decisions

> Executed and done rulings (built on main, or OVERRIDDEN, superseded or closed) live in `DECISIONS-ARCHIVE.md`.
> Rule for what moves: only an entry verified against the code or marked done; when unsure it stays here.
> Standing rules, anything unbuilt and every open question stay in this file. A mixed entry keeps its open part here.
> Read off the files on 21 December: the archive holds 15 headings (14 whole, 1 partial); this file holds 157.


Rulings by the owner, recorded verbatim in substance so the team builds the
thing he asked for and not the thing we inferred. A decision here is settled.
An open item under a decision is named as open.


## Four lines on the Compass sides say where and why. Ruled 1 January 2027

His words: "Like where I happen to be on the map, would it be helpful to add
somewhere within either the challenges, like a description of what the area
is, and then on the right hand side, why the challenges and the rituals?
Right, so it kind of gives us the like what's happening, and if I click on
level 2, level 3, then it gives me like the next deeper level, of those
challenges, and on the right hand side, it gives me the next deeper
challenges."

This is a named exception to the no caption ruling, and only these four slots:
what this place is (left, in the open law's card), why this act, why this
ritual, why this release (right). All change with the level. The lines are
data (`atuned_src/engine/data/challenges.js`), written for Root and Sacral
first; a door with none shows its act and no empty space. `tests/nocaption.js`
lets the four slots through by name and still catches a line beside them. The
wording is the team's pick and is his to change.

## At demo it goes live, and the live site gives the feedback. Ruled 1 January 2027

His scale: prototype is about 60, demo is 80, MVP is 100. His words: "Everything
that's above 80% merged to main so it can be tested everything that's below 80%,
get those up to 80% so that those can be merged and then tested. Meanwhile,
everything that's above 80%, those can be, they can create feedback. So that the
team can continue forward."

Demo means it works start to finish on its main path. Work goes out in small
groups, and each group still passes its tests first. What the live site teaches
goes back to the builder while the next group is built.

## SeaQ may read the whole person, never who they are. Ruled 1 January 2027

Asked whether SeaQ may send each person's signs, numbers, scores, goals and own
words to OpenAI, with no name, birth date or email, so it can write their
reading. He typed: "Yes. Yes." And: "we respect your fucking privacy. In fact,
this needs to go into our privacy rules now ... this is how we maintain control
of your privacy. And this is where we send stuff, but we just make sure you
draft it in a way that explains what's going on. So they are clear."

This widens the ruling below and the one under it, for these items only. Names
and places are taken out of a person's own words first, and the privacy page
says plainly that own words can still give someone away. It goes live only
together with that page.

The same day, asked to settle the rest of it until beta, he typed: "Yes to all
three": the new privacy page goes live once every line on it is true; SeaQ
changes on the live server for the new readings and its personality, tested
first; and real test calls up to a set limit. The team's picks, his to
overturn: the device fills the name in so the AI never gets it, other people's
names and places are taken out first, one switch turns off everything SeaQ
sends to OpenAI, and it starts on. It comes back to him only if something
breaks or something new would be sent.

## First time with SeaQ: one question, then one first thing (1 January 2027, team's pick)

He typed that after the Summary the person goes to SeaQ, which greets them and starts their experience without dragging. OVERRIDDEN from 28 December: the welcome no longer offers "set up your avatar, or talk" in one breath. The pick, open to his correction:

- The welcome ends on one thing: what their own answers put lowest, or with nothing known, "I don't know anything about you yet. What's been on your mind this week?"
- Their answer is met with one line written by the app, not the model, and the avatar is offered. A yes starts it, a no is a no, and anything else is talk.
- Coming back with a setup half done, SeaQ says "Welcome back" and asks about that setup once a day. The avatar never begun is asked about once.
- Each of the five buttons has its own short chime and ring colour while its setup is open. One mark stops any of them.

## A story may go to the AI, never who told it. Ruled 1 January 2027

OVERRIDES the ruling under it, the same morning. He typed: "I don't care if OpenAI has it, but I don't want them to have the information of the user." Then: "It's that they get the user's data without the user's information being attached to it. ... We can still say, your story is sent without your user identification. For us to get better quality answer."

And on what comes first: "we focus on fucking quality first". And: "I don't want it slower."

- SeaQ may be given a person's stories, whole, and the notes about them. Names, places, workplaces, schools, numbers and links are swapped on the device first, and swapped back in the reply.
- The person is told in one plain line before it starts, and can say no.
- It is shown to hold on a count of misses before it is switched on.

## Nothing new about a person goes to a third party. Ruled 1 January 2027

Asked whether each person's notes could go to OpenAI with new instructions on the server, he typed "No.", then: "Just for OpenAI, we're not going to send anything to anybody, any third party."

- The note about a person (`engine/srcfriend.js`) and the AI hearing (`engine/heard.js`) stay switched off.
- The story reader is fixed on the device. It hears by feel: a word with a negative pull counts, and it does not have to match a list exactly.
- What SeaQ's live talk already sends, with the person's yes, was there before this ruling. Whether it stays is his to say, and he is asked.

## The Help page leads with Discord, and goes live before the alpha (31 December)

His words, typed: "do we need a help page? We should probably have one designed. Got an FAQ page. And how to contact us through Discord. They should log in and create an account." Asked if it goes live before Monday, past the rule of nothing new after 31 December, he typed "yes".

- Discord comes first, and says to log in there or create a free account. Then Ask a question, Report a problem, Leave a comment. Then six short answers and the full FAQ.
- The log in page carries a Help link, because a person who cannot get in cannot reach Help inside. It opens the FAQ, which now ends on how to reach us.

## SeaQ on top, one full read, and a release is never in the way (31 December)

His words: "I definitely don't like the user having to go to a release immediately... the story reader is not just the sniffer then for the top down, it's doing a full ontological read of all of your kind of framework from celestial down. And giving a read of how those things play out through you as little secrets." And on the panels: "if it's red, if it's green, if it's blue, that right panel symbolizes something very specific. The left one is, yeah, it's always something true about you."

- **A release is always offered, never required, always a tap.** No panel, quest or next step waits for one, and no colour opens one by itself. This changes the 24 December order of the first loop and the 31 December rule that a quest waits until the first loop is closed.
- **SeaQ is the top layer.** Every page and both panels read one list of what it knows. Not built.
- **The full read** goes from the sky and the name down to the place in the body. Each step is read, a guess asked as a question, or not read yet. `engine/fullread.js`.
- **Left panel:** one small true thing at a time, top down. **Right panel:** red, something in you is low right now; green, something you could build; blue, something new opened. The three meanings are the pick of the team. Both wait until the alpha is open.

## Quick release has common buttons and a library (31 December)

His words: "I like the design, but I want to make sure that this is in alignment with the rest of the site." Five directors looked and kept it, with small changes.

- Common: twelve buttons and an arrow for the next ones. Library: six groups of nine. A button fills the box. Nothing starts until Start is pressed.
- A finished release marks its button for that day. A cut one marks nothing. The next day another takes its place, from the person's own stories first. `ui/presets.js`, `tests/presets.js`.
- "A habit I can't stop" opens on "I'm addicted to" for the person's own word.
- Each line plays its own address while its words are untouched. The addresses are the pick of the team.
- Open: the check that brings a button back after a new story still reads the line by its words, so one can come back for the wrong story.

## Threads across a family (31 December)

His words: "having that history and being able to create those connections produces threads... If it's a parental pattern, the question then becomes, 'What is it that you want to have done?' Right? Not what your parent wants you to do. And so, we can set up some releases around those conditions as well."

- SeaQ puts a pattern of the person beside the same pattern in a parent, or further back, however far apart they were told, and says a new thread showed up.
- It asks once and never claims. It never says what a parent felt or did beyond what the person said, and never suggests something happened that the person did not say.
- After a yes it asks what the person wants. A release for a parent's way and one for a family way are offered, never pushed.
- Picks by the team: the wordings, asking once, and a parent kept as a role word and never a name. Not built. After the alpha opens.

## SeaQ's circle has depth, and it looks at what is yours (31 December)

His words, typed: "is there a way to get more depth and more atmosphere in there so that it feels more like a galaxy that you're looking into? Or a universe? Very subtle. Very subtle." Then: "just give it some life of its own. It's really cool as it is. I just want to make sure that ... when you look at it that there's something there, that there's an intelligence there that's, mm, it's me. But there's a lot there."

- Then: "I want to see way more depth. Like three times more depth. And if you get a little parallax in there, that'd be nice. Very subtle parallax. And with the Galaxy, I think we can push it a little bit more." Then: "It's okay. It needs to be fuller and have a little bit of style and shape to it. Whisper on the edges." He was shown three shapes and typed: "Let's go C1, then drop the opacity, 30% at the edges, kind of 30-40% at the edges. That golden core, let's hang on to a little bit of that ... So this layer should be behind all the stars."
- Built: a tilted two arm galaxy (C1) with a warm core, dark lanes and three depths of far stars. The outer arms are 35 percent lower than in the picture he picked.
- Order from the back: black, the person's own cloud, the galaxy, the far stars, then every ring, point, law mark, the gold arc and the flower. Nothing of it draws over them, and the room's colour still follows the reading.
- This OVERRIDES the 22 December 30 percent cut and the 25 December haze limit for these depth layers only. The cloud itself is unchanged.
- It leans toward a pointer or finger that rests, or the first word spoken or typed. Left alone, every 12 to 25 seconds it turns a little toward one of the reading's heaviest points or one the last story touched. No light and no label.
- The layers shift about 1, 2.5 and 5 pixels. Thinking draws it in and quiets it. Speaking opens it. Reduced motion holds one still frame.
- Only the SeaQ circle on the Story and Journal page. The quiz page, the intro film, the quick press and the little circles are as they were.

## The five buttons ask before they start (31 December)

His words, dictated: "a first time press, we want those buttons to be set up ... a standard setup for all users, like a consistent setup ... It asks me if I want to do it now".

- Not set up, a press of Avatar, Quick release, Ritual, Thread or Audio says one short line, asks, and waits. Yes and Not now can be tapped or said. `ui/fivebuttons.js`, `tests/fivebuttons.js`.
- The long welcomes are kept whole and are said when a person asks "what is this". A thing asked in words, not pressed, goes where it did before.
- A ring is dashed until that system is set up and full after. The name question is parked by a press and asked at the next stop.
- The 21 day main quest is not offered until the first loop is closed. This changes the 26 December offer after any finished release.
- **The team's pick, open to him:** where the welcome has just asked "Want to set up your avatar", a press of Avatar is that yes and is not asked twice.

## Addiction climbs in words, and a release lets go of every word on the way back down. Ruled 31 December.

His words, typed: "this is important for the release protocol ... we don't start immediately addicted. There's an escalation of words that we experience until we are addicted. And each one of these words also has to be identified and released. So you're not just letting go of believing you're addicted ... You're also letting go of believing that you're dependent on it. That you're craving it, that you want it, that you need it ... That you have to have it." And: "it's not to judge the person."

**The climb and the way back.** A person climbs from desire to addicted. The release reverses it, his correction the same day, and he called it the whole chain: addicted, dependent, crave, need, want, desire. It ends on desire, where it began. "Have to have it" is one of the ways the need lines are said (the team's pick).

- The release starts at addicted and walks back to desire. Every word is let go down all six channels, and every word has its own truth paired with it. Inside each word the lines still start gently and deepen, the five bands of `C3_BAND`.
- His words, typed: "The desire is the impulse." Then: "Desire is not the word; it's the impulse itself. And the cascade is the strength of how you relate to those, it's probably like trauma induced." So there are five words and one impulse. Addicted, dependent, crave, need and want are how tight the grip on the impulse is, strongest first. Desire is not said as a sixth word to let go of: it is the pull underneath, and it is not wrong. What made the grip tight is likely an old hurt, which he says as probably, so the app asks and never states it.
- Order: the five words, then the hurt that tightened the grip (the fetter), and the impulse is left as it is, met and not removed (team's pick).
- His words, typed: "when someone tries to release an addiction from the quick release or from the release, it uses that chain as the escalation." And: "if a person releases 100 patterns ... it should use those words as the ladder, but fill in between with the other kind of like escalation words." The five words are the rungs. The lines between two rungs climb through other words, and a short release keeps all five rungs and fills in less.
- It is the same for anything a person says they cannot stop: a drink, a bet, a screen, food, work, a person, approval.
- The thing is named in the person's own word and nothing is assumed. SeaQ never calls a person addicted. A word is used only if they said it or said yes to it.
- Under the climb is what it gets them away from. SeaQ asks that as a what and never a why: "What does it get you away from?" Their answer leads to the fetter, and the fetter is released last.
- A release lets go of the belief. It never tells a person to stop a drink or a drug, never says they are cured, and never counts days clean.
- For the alpha, his call: "We're doing alpha shit now."

## After the quiz, Summary first, then Story (31 December)

His words, typed: "Okay, let's have them log into the summary page ... encourage them over to the story page to begin their journey." This OVERRIDES the 22 December landing for one person only: somebody who answered the questions.

- They land on Summary, once per device. It ends on one button, "Tell SeaQ", which opens Story. Everyone else still lands on Story.
- On Story, SeaQ's welcome ends on their lowest law, in the Summary's own words, and asks for one time it came up. The avatar setup is offered later.
- The three step card and the welcome wait for Story. `tabLandFirst`, `cqWelcomeTell`, `tests/landing.js`, `tests/cqwelcome.js`.

## SeaQ says what it is for, and what every part is for

**Ruled 29 December, typed.** "She should be able to communicate in a very simple, like 10-year to a 10-year old, without talking down to them ... This is what I do. This is what I'm for." Then "she should be able to say the same thing about every other system", with his meaning for the Avatar, Compass, Field and Body, and "I want to make sure that those narrative points for CQ are up online as well." The answers are in `engine/data/seaqself.js` and `engine/seaqself.js` hears them. This overrides the 28 December purpose line and takes "what do you do" and "what are you for" off the menu; "what can you do" is still the menu. On the tones he typed: they "stimulate the nerve at that register", it is slow, and they do not heal an illness. SeaQ says that as our teaching. **The team's pick, open to him:** inflammation is not named, because a health claim needs a study behind it.

## The new quiz questions are live: 52 (31 December)

His words, typed: the sample questions were great. He approved building them. He typed "Use and record all 16" for the reworded ones.

- The quiz asks a second set, behind one switch, `QZ_NEW_SET` in `atuned_src/engine/data/quizcq2.js`, now on. Off brings the first set back. The new set asks for its own clips (`q_<id>_<lens>` and `2_OPEN_2`, `2_OPEN_3`, `2_OPEN_4`, `2_B_SAB`); he typed "Do it." to recording them.
- 52 questions: 21 laws, 12 archetypes, 10 saboteurs, 9 childhood. `QZ2_CHILDHOOD` leaves the nine in or out.
- All 21 laws run zero breaks, ten keeps. The old set is not turned round.
- A new answer is marked `set:2`. No mark is the old set. CQ and the summary come off one set only: the last finished run, never a mix. No answer is deleted.
- Saboteur answers are kept and never touch CQ. They do not yet go into the self report (`engine/sabseed.js`): written there they became charge, and Summary led with a saboteur scene over the person's own answers, Orientation printed a lean and the archetypes a figure. `QZ2_SAB_SEEDS` turns it on, and the next load writes them. Team's pick, open to him: it differs from his 11 November ruling that self reported saboteurs feed detection.
- The line check passes the quiz's own fixed lines only; SeaQ's talk about a person's story is held as before.
- Team's picks, open to him: the summary lines, the new hello lines on the dial's warm up, and a smaller question size on a phone for the new set.

## Panels say a word and five dots (28 December)

His approval, typed: "Yep."

- On the Field's rows, the Body's seat pills and the Insight chain, a load reads as its word and five ring dots, with no number on the face: flowing none, impaired 2, moderately impaired 3, heavily impaired 4, blocked 5. Same table as SeaQ, `NODESTATE_PROPOSED` in `engine/data/canon.js`. One dot is left unused.
- The exact percent is on hover, tap and focus, and in the drill. An arrow shows which way the figure last moved since the page opened; down is lighter.
- Balance and orientation are words only ("Leaning feminine", "Leaning positive", "Even"), one row each.
- A good thing or a share is never impaired: coherence, vitality, awareness, will, radiance, flow and the six action shares read low, some, medium, high, full, one dot each. Team's pick.
- A practitioner's view of a client keeps the figure.
- Still percents: the Field's middle reading and the accuracy circle, drills, Summary, Analytics, Imprints and the release.

## The avatar setup leads into a starting ritual (28 December)

His words, typed: "the avatar builder, when that gets set up, should already tease out the starting rituals."

- After the two answers SeaQ asks to save both on a point of the avatar, saved by the page's own writer on a yes. Team's pick for the point: the one carrying the most on their reading, their own answer with no reading, the root with neither. What holds them back goes in the journal, and the question says so.
- Then a small ritual of two practices, off their stories where there are any: the reading's practice and Box Breathing, or Box Breathing and a short one for the point. Days and time are asked, it is said back whole, and it is added on a yes. A no to one thing changes it through the usual question. "Not now", "skip" and "stop" leave it.
- Then the release in the avatar's way is offered and never started.
- Not offered when a ritual is already running, or after a change to one half. The walk through, the new questions and the cards in `send/seaq-commands/avatar-walkthrough.md` are not built.

## SeaQ and the instruments: five state words, and what she answers (28 December)

His words: flowing, impaired, moderately impaired, heavily impaired, blocked. "She could say it's impaired by around 63%." "If I ask how's my balance, she can go, you're leaning a little feminine."

- For everything SeaQ says about energy or flow the word comes first and the rounded percent after it. Blocked is only the top rung. OVERRIDDEN: the bottom rung's "open" is now "flowing". One table maps figure to word, `NODESTATE_PROPOSED` in `engine/data/canon.js`. The split is the team's pick: nothing held, under 4, from 4, from 6.5, from 9.
- A high figure of a good thing (radiance, coherence, flow) is never given these words.
- The Insight rail's four icon words are unchanged.
- A sleepscape or a named journey with no length said is asked "For how long" (team's pick: 5, 10, 15 or 20 minutes).
- A seat's tone is a sound reference the app ties to the seat, never a measure of the body. It plays only when asked and stays off when sound is off.

## SeaQ welcomes a first arrival, once (28 December)

His words, typed: "what I want to do with CQ for first time users when they land on the page is have CQ provide a greeting. Very welcoming and warm. You know, welcome to Attuned. The name of the user. You've taken a big step into seeing what's been secretly running you. I'm CQ." Then: "Your guide." Then: "I'm CQ, your guide... together we will see what stories are running your life, and name them, and show you how they work across your system."

**The line.** "Welcome to Atüned, {name}. You've taken a big step into seeing what's been secretly running you. I'm SeaQ, your guide. Together we'll find the stories running your life, name them, and see how they work across your whole system." With no name known, ", {name}" is left out and "What should I call you?" follows.

- Once, on the first landing only, in place of the opener. Never a returning person, a record that holds a story, or a worked example. It waits for the three step card and the first tap, as the opener does.
- Added the same day, typed: after the welcome SeaQ says to look around, that the buttons below help set up the avatar, and offers a first thing to do: the avatar, or a talk that starts their story. The creative director's words, with one change: "Have a look around. The buttons below start with your avatar, your release and your ritual. Want to set up your avatar, or talk and start your story? Or say not now." There are five buttons under the lens, not three.
- Said or pressed: the person button or "set up" starts the existing setup, one question at a time; "talk" or "my story" gets "Tell me one true story. Something that happened."; "not now" gets "Okay. It's here when you want it." Anything else is their story. Nothing is saved without a yes.
- The visit 2 and 3 offers are a later job.
- The voice never says the name, as before: it is taken out on the device.
- Team's pick: the softer, slower delivery. The welcome and the offer are longer than the 32 word talk limit, so they are passed as written; each passes the friend check. `tests/cqwelcome.js` holds it.

## Billing, second pass: the site's own page and four short facts (28 December)

His words: "The first billing page is okay. Um, it's still not in our site design, so I have the art director review that. There's too much text down at the very bottom that needs to be organized."

- One centred column, the Account page's dial, "Billing" and the signed-in address. One line says the tier and what is left. White, thin lines, outlined pill buttons.
- Each card leads with its price, then its patterns, then only what that tier adds, by name. No ring gauges, no unlabelled marks. The closed tier is quieter and says "Not open yet".
- "New patterns" and "The chain" are off the "every tier" row: they read as included on every tier, and they are what a tier changes.
- The bottom is four facts, each a mark, a header and a few words, with the full sentence on hover or tap: charged monthly, stop any time, your card, refunds. Privacy and Terms beside them. The invoices row and both card paragraphs are gone.
- Every account section's header is the sign-in screen's light ring, not the dark dial (Account, Profiles, Display, Security, Privacy, Billing, Help). A signed-out press to buy opens the sign-in form.
- Manage billing sits on the card the person is on. Checkout and payment page calls are unchanged.

## Billing is one screen, in the current look (28 December)

His words: "Okay, the payments, the page is very poor design. It needs to go back to our art director. It looks like it's the old design when I land on this page. Doesn't fit in our current aesthetic feel. And there's too much scrolling down when these cards could be horizontal. And it's also doubling the navigation at the top, which is unnecessary. And it's not symmetrical. Everything seems to be just centered. So there's a lot of work to do."

- On a computer the five tiers sit side by side at full width, and the page fits one screen. A phone stacks them.
- One navigation: the app's bar. The account section strip and the stray second row are not drawn on Billing; the profile menu carries every section (team's pick).
- Symbol, name, figure. Each tier's number sits in a ring that shows its share of the largest. A tier's sentence is on its name, hover or tap.
- Prices, tier names, billing sentences, buttons and the payment page calls are unchanged.

## The sign in screen: one ring on paper, 28 December

His words, on the signed out screen at atuned.world/atuned: "A voice, by the
way, when I land on this page, says hello. The design of this page doesn't
make me feel good. It makes it feel like it was a record or some shit like
that. Like I'm about to enter a disco."

- **Done.** The black disc, its printed scale, the seven concentric colored
  rings and the moving dots are gone. White paper, one frame, one hairline
  circle with seven small muted open rings, mirrored left to right, still.
  This reverses the 26 December dark disc on the same card. `tests/nodoor.js`
  holds it.
- **The voice.** Measured signed out, first and returning visit, both widths:
  nothing spoken is played or asked of the server. The one sound is the
  intro film's score (bells and pads), which starts before the card and
  rings on for about two seconds over it. Left as it was. **Open:** if the
  "hello" is that score, or he hears words on his own device, say so.

## SeaQ's reactions and the three harmonic sounds (27 December)

The owner, typed, to "Do you want the hmm and chuckle in her own speaking voice?": "Yeah. Yes, I do." And to the sound design: "Let's do it."

Later the same day: "Hey, those harmonic sounds are cool. Go with it."

- Laugh and quip are her own voice. So is a short "Hmm." on a weighty line that is not a painful one (team's pick). No tone under them, so nothing competes with her.
- While a spoken reply is slow (3.5 seconds, team's pick), a soft suspended chord. Where they are weighing a choice it is the step up that waits (considering). Either stops when she speaks or they do.
- A thread newly there: the open figure that stops short, beside its line.
- A finished release: the same pull lands on the home note ("coming home"), in place of the closing tone and of done, never with them.
- Never a reaction or the chord on a first telling, a loss, a hurt, a feeling just named, a complaint, a no or a safety turn. At most one spoken turn in four.
- Every sound keeps a sign on screen (the face thinking, the thread line, Released) and obeys sound off and Quiet.

## SeaQ adds a pain a person tells her about to their pain map. Ruled 27 December.

His words: "If someone describes their pain to CQ, I want CQ to add that to their pain map." This brings a pain map back after the painted one went on 22 December: it is a list of spots told in the talk (`painmap` on the record), not a painted layer. Nothing is kept without a yes. A missing part or side is asked once. A worked example, a safety turn, a hurt, a loss, a story being told and a turn over thirty words are never asked. Since 28 December (team's pick, open to his correction) she also asks only about a turn that says the pain and nothing else ("my left hip is tight"): a sentence with more in it ("my chest got tight and I could not breathe") is their story, stays in the talk and the Journal, and is not asked. The spot offer also waits, as every release offer does, until the picture is agreed. `engine/painmap.js`, `ui/painui.js`, `tests/painmap.js`.

His words on what follows: "we want to make sure that there's like a protocol set up for that. So start sniffing for people's stories where it may be associated with this particular region of the body. And then she can offer quests to like help that or, offer rituals to help that. Or a release protocol, who knows?" So a later turn that touches what a kept part is about may draw one offer, worded as a question: a release on what is held there, else a ritual for the opposite act, else the quests page. It spends the same one offer a day the threads do. A sharp, new or injury pain is kept and never offered on.

His words on the figure: "the pain map is also showing a heat map. So we can show the heat map and then do like a marker on the pain map showing where the pattern has been identified by the user and we're now kind of keeping track on that and maybe we can use some type of our you know animation that we have around the chakras where it's something's compressed and it's got these telemetry lines coming out." And: "If I click on it, then maybe it'll be like I can get my summary of what's going on inside of it. I can click source icon and have it talk me through it, or I can run my releases or my or set up a ritual." So each kept spot is marked on the Body figure with the compressed centre's own rings (`bmDrawWell`), tighter and faster the more often it was told, still under reduced motion, over the unchanged heat. A press opens the spot in the answer panel: what was said, the part's reading to check, the patterns held there, the SeaQ mark to talk it through, a release where something is held, a new ritual, and taking it off (two presses). `ui/painmark.js`.

## What to check at a body part. Ruled 27 December.

The owner walked the body part by part and okayed each. The meanings live in `PARTCHECK` (`atuned_src/engine/data/practice.js`) and reach a person on the Body page, on hover over a part button and in the answer a press opens, under "Something to check". Left is the inner world, right is outer action. Every line is a question to check, never a diagnosis. `tests/partcheck.js` holds it.

His words, part by part:

- Throat: "So if the throat is the home to will, directed will, it's basically saying, I don't know which way to go. So left is internal world, right is action."
- Shoulder: "when our shoulders start to close and curl forward, we're signaling a lack of confidence. Even though we may display confidence... bravery, confidence has been diminished... When we're feeling prideful and confident, the shoulders pull back... It's an expression of expansion, of confidence, courage, bravery." And: "Helplessness. That's a good one. For the shoulders." "Right. Unable to lift."
- Chest: "And the chest is too with the bravery and confidence. It's there too. It crosses the upper chest."
- Hands: both are receiving and giving, by doing or by thinking; "I'll do better next time" after praise is rejecting the gift.
- Hips and pelvis: unable to move forward, not safe to move forward, left and right; left is spinning and thinking. Pelvis is not safe expressing myself, or "I never get the things that I want".
- Mid back: "the sadness bends the body forward, and then the grief is the kind of upper back, mid upper back leaning forward."
- Jaw: "I'm not saying the thing I should say. And so the clenchedness is the vehicle, or I'm so stressed from my work that the clenchedness is the vehicle."
- Solar plexus: "home of our personal power... self value, self worth, self esteem, self respect... If any of those are violated, we feel small, insecure, shy, and we may harbor resentment and want to explode".
- Head: "you're describing hypervigilance. That's pretty appropriate."
- Legs and feet: moving in a direction. Left is the direction you want and have not admitted, right is what is stopping you. Feet hurting is a decision not made, and not acting affects you later on. On the first wording: "That does sound good, but it also sounds like time pressure." Then: "No, if it's not a typical thing, just rushing pressure, that's fine. That's good language." The question offered with it: "What step is waiting on you?"

Left open: the draft rows he did not mark (upper arm, forearm, abdomen, thigh, knee, shin and ankle on their own, the back rows other than mid back, stomach, spine, the feeling words) stay out of the app. The existing "Commonly presents as" line on the same panel names illnesses; it was not touched.

## A visual event is what appears in SeaQ's circle or through the secret doors. Ruled 27 December.

His words: "that's a good word to describe what pops up in CQ or the secret doors. Visual events." A visual event on her screen carries no words in her circle. It is a team word, used in code comments, tests and hand-backs, and is never shown to a person using the app.

OVERRIDDEN in part, 27 December, after he watched the first new quest event: the green door pulled open by a thread across the page is gone. His words: "I like the animation, but it doesn't need to break the CQ area. So just have it, the animation inside CQ, have the pop open the window, and with the Windows own animation." The whole event stays inside SeaQ's circle, and the quest card then opens as a window on the pop-up card's own move.

## SeaQ is sent what the name carries and the birth signs (27 December)

Asked "May SeaQ be sent what your name carries and your birth signs, with a
sentence saying so on the Privacy page?" His answer, typed: "Yes, turn it on".
`SRC_BRIEF_WHOLE` is on. The line holds the energy of each name part and the
sun, moon, rising and birth year, as a guess and never a reason she says. It
holds no name, date, time or place. The Privacy page and the policy say so.

## A name's root energy goes on the Summary (27 December)

His words, typed: "We need to do something about that name system. For capturing
a person's root energetics and adding that to their summary." On the page that
reads like a newspaper: "Okay, that's where that information should go." And:
"we need rules to get the root name energetics", "it doesn't need to be long;
just needs to be, you know, maybe a paragraph. On each part of their name."

It overrides "No etymology table". The rules are at the head of
`engine/data/nameroots.js`: a name is read in parts, its root is the old word it
came from, a family name built on another name is a child of it, and the root
picks one energy that is written once, never per name. A name the table does not
hold prints nothing and is never guessed. Nothing leaves the device.

Team's picks, open to his correction: which root leads where a name has two, the
energy each root is given, and the sentence for each place in the name. Not
built: a person typing what their own name means. The rule for it is in
`nameRoots` (theirs beats the table) and no field writes it yet.
`tests/nameroot.js` holds the rules.

## A spoken quiz finisher lands on Summary. Ruled 25 December.

His words: "Get your complete summary, and see what's running you." That is
the line at the end of the spoken questions, and the first sign in after it
lands on Summary, which is where the line says it goes (`loginDashOverride`,
ui/login.js). It is newer than "Every first arrival lands on Story" (22
December) and wins for a spoken quiz finisher. OVERRIDDEN, in that one case
only: everyone else still lands on Story, and the first tutorial card waits
there until they reach it. `tests/quizjoin.js` holds it.

## The quiz: an archetype a person chose locks in, in her circle (26 December)

His words, typed: "When the user um, answers one of their Jungian archetypes, could we do an animation showing what they've selected in the CQ window? Pretty similar to what we do with the badges now. ... It's almost like a Pavlovian reward. Like, hey, you selected the warrior. Great. Here's your little Pavlovian thing. We're gonna lock that in, right? And you get to the next screen. Right? And ultimately, we want to kind of like over time we want to refine that, right?"

Built behind `?quiz=3`. Team's picks: it plays at 7 or more and nothing plays under 7 (`LOCK_FROM`); 1.6 seconds in all, the next question at 1.35 in place of 1.1; the app's own archetype line drawings (ARCH), in their seat colors, the second of two sharing a seat a lighter shade; the badge chime's three steps, shorter and quieter, off with sound off. OVERRIDDEN in one part: no archetype name was ever on screen; one may now show in this moment only, after its own answer, never beside a question. Laws and feelings stay unnamed.

## The quiz: she asks out loud, a person says or presses a number (26 December)

His words, typed: "CQ should be you should be able to speak or press a number. And CQ should be able to talk through the question, ask you the question." "I like symmetry and space ... It needs to be as frictionless as possible. We're not trying to like bombard people with a lot of text." And "the quiz should be on white". OVERRIDDEN by it: "I don't want the 0 to 10" of 25 December, as far as pressing goes; speaking stays.

Built behind `?quiz=3`: zero to ten stand round her circle, both sides alike; one line to open; one question at a time; back and pause as symbols; the whole quiz page on the app's white. Team's picks: the clock layout, "Never" and "Always" (and "Not me", "Me", "Nothing", "A lot") at its two ends.

Her voice: he typed "Record SeaQ's lines". 56 lines, in the voice the app uses, kept in `funnel/voice` with the words each one says. Recorded once and never made live, because the privacy page says the quiz sends nothing. A question reworded is recorded again. The 42 closing lines about a person's own two laws are shown and not spoken. Open: whether this quiz replaces the 59 statements.

## Boundary: what a term is, and it has to be pretty (26 December)

His words, typed: "What is defining the terms of your boundary? It means there
are five terms for each facet of the boundary. Where one or more people exist.
So for myself, I would say, my non-negotiables, regardless of who I'm with, I
always go to the gym 1 hour a day. I always drink 8 glasses of water. I never
talk on the phone after 8, and I try to get in bed by 10. This is like helping
a person become that better version of themselves." Then partner ("what are the
terms in your relationship"), friends ("Do you tell your friends you only go
out one day a week?"), family ("how often do you call your mom?"), work, and
community: "That should be 6 sides." "The up triangle is the three values ...
determines your higher sense of purpose." "The triangle down is the ego's
purpose." "You get a composite of those words, and then the center point of
both of those triangles is the purpose. And it's fuzzy. The person has to
interpret what that means for them." It helps them know "where their line of no
or yes begins and ends." "Visually it's just not pretty."

The app already holds six sides, five terms each, both triangles and the fuzzy
center. What changes is the drawing, and that a person is shown what a term is,
from his own examples. The creative and art directors design it first. He also
said, typed: "I think the practitioner mode should be able to see people's
boundaries as well." That is a new thing leaving a person's device, so it is
off until the person switches it on, listed with what is shared, and can be
switched off. It needs the server and the privacy page, so it waits for his go.

## Refine CQ is a talk, and its questions feed the rituals (26 December)

His words, typed: "I don't want that a pop-up text. I want that to be a
conversation with CQ ... the same thing as the questions when a person goes
through the funnel. It's just a continuation of that. So CQ asks the question,
the user answers. The text is in the center panel. Nothing too fancy." "Those
could be moved to the rituals, like things to do to continue refining your
avatar's coherence." "I don't want it to be like cognitive load."

So Refine CQ is the quiz's own question screen, one question at a time in the
center, carrying on from the first one not answered. This overrides the panel
of situations and rows over the Avatar. A short set of the same questions can
be kept as a ritual. The score's formula does not change.

## The page pop-ups go back to the creative director (26 December)

His words, typed: "stylistically, these are terrible ... It looks like a 1990s
Microsoft image." "It feels like no one asked me any questions. It was just
kind of assembled." "It's not showing the why behind these pages. Or the what."
"Maybe go do research on what makes an effective, useful pop-up." "Everything's
slanted too heavy to the left, so I feel like the artwork needs to be more
around." This reopens the look settled earlier the same day, for all of them.
Research first, then one page shown to him, then the rest.

## The old dials are off the Field on a phone (26 December)

His words, typed: "those are the old buttons. So I'm really curious to know why
those are here now, taking up all this gigantic real estate. When it's
unnecessary on the mobile version." A phone draws the picture, the list and the
Insight panel. The computer keeps its slim rows.

## The secret panels on the Story page (26 December)

His words, typed: "it's like a secret panel that gets revealed when something
special happens ... Not pops up, but just is revealed." "ultra clean ... ultra
minimalist ... like you've just been handed this like secret mission." "the
pinstripe should go all the way around. And should be gold ... drop the opacity
by 50%." "Yes, soften the opacity by another 20%, and then go ahead and get
those things in." "maybe we add a little command if I talk to Ask CQ, like show
me my secrets. The panel will open. And you can cycle through."

Right of SeaQ and a green ring: something to do. Left and a gold ring: something
true about them. Nothing at all until then; ring, chime, a beat, then the panel
draws itself, and only when it is quiet (ui/secret.js).

## Page pop-ups are square, blue, and say why (26 December)

His words: "the pop-ups are pretty sterile right now. I want to make them
square. And about 30% bigger. And I want the content to be more representative
of what you're supposed to do on each of the pages and like the purpose of the
page itself. Right now, it's instructional, but it doesn't say the why. So the
kind of like panel, insight panel blue, color scheme, I think works better."
Then on size: "I don't want to fill the screen perfectly. I just want it to be
a square. You can have it about 15% off away, 15% from the top and bottom
edge." And: "You haven't told me anything before I actually know what I'm
looking at." "This is not a doctor's check. Get rid of that."

So: a square 70 in a hundred of the window's height (never under 600 on a
computer), in the Insight panel's paper. What the page is for comes first, then
what a person is looking at, then three lettered marks. The picture is the
page's own and plays once. A line runs from a mark to its words only where it
crosses no figure and no board. This overrides the dark board card of 25
December and the 1100 size first asked for the same day. The words are the
team's (ui/pagepop.js, PP_WORDS). Team's changes to them: "Run the protocol
here" is "Let this go" on the button; the Ritual mark reads "Mark it kept",
because "Keep it" is one of his own objections in the voice gate.

## A finished badge plays once and freezes (26 December)

His words, typed: "Plays once and freezes unless a person's mouse is over it."

A finished challenge banner, small badge or seal plays once when it comes into
view after the Achievements page opens, then holds its finished picture. Under
the mouse or the keyboard it plays again and again, and when they leave it runs
on to the finished picture. A press plays it once. A badge not finished is as it
was, and with motion off nothing moves. A small badge has no motion of its own at
its size, so its turn is the light going round it; the opened card plays the full
story. This answers the open "rest loop" question: there is no loop without a
mouse or keyboard on the badge (ui/badgeart.js).

## The opening moves on by itself, and the journal's side panels (26 December)

- The opening's point of light goes on to sign in after five seconds with no press. His words: "Moves on by itself." The seconds count only while the page is in view. A press still plays the opening with its sound. The team's pick: a visit that moved on by itself counts as seen, so the next one gets the short opening.
- The journal: "When I click on bank, story, hub, nothing in my center column changes." Every row in the left panel moves the middle now. A view brings the bank back from the vault, and Bank goes back to the sentences.
- The journal: "the left and right panels make %15 wider on both sides." 323 to 371.
- A new quest turns SeaQ's ring green (26 December, his words: "does CQ notify the user when there's a new quest? Like there's a ring turn green when a new quest has arrived"). Built: green on every page while a quest waits. The first press says it in place and asks; yes takes it, no turns it down, anything else leaves it. `tests/questring.js` holds it.
- The Insight panel's SeaQ button starts the spoken talk where the person is: "It should not go to the story panel." CQ knows what the panel says and will discuss it. Built: the question goes to the talk AI with the panel as its notes, nothing said there is kept, an example says whose it is, and with the AI off the panel answers from its own words. The Knowledge base ring still opens the Story and is next.

## Five levels, and Liberation is the first badge picture (25 December)

His words: "Let's do 5." And on the Liberation master: "Liberation animation, fucking rad as fuck. Go do the rest. Yeah, make the rest like that. ... Yes, make the rest like the liberation badge. And then fill them all in and add it to the achievements. And get that motherfucker uploaded."

- **Ruling 248 (three levels of 21 days) is OVERRIDDEN.** A challenge has five levels at 13, 25, 38, 50 and 63 kept days, not in a row (`CHAL_RULES` row 3, `engine/practice.js`).
- **The score does not move.** Coherence points and credits are still three, at 21, 42 and 63 kept days (`CHAL_PAY`). Nobody loses a level: 21 days was 1 of 3 and is 1 of 5, 42 was 2 and is 3, 63 is complete.
- Liberation is drawn on the Achievements page and in its tile (`ui/badgeart.js`, `ui/badge_liberation.js`). A level earned by a press lands once; the story follows the fifth; old levels never play; still under reduced motion and Quiet.
- The four other pictures first drawn were turned down and are not shipped. A challenge with no picture keeps what it showed.
- Open: the other 13 pictures.

Later the same night. The owner approved Liberation, Grounded Fire and
Compassion and the look for the rest ("I like the liberation, grounded fire,
compassion. Let's run with those."). The pictures turned down above were the
first drawings, not these. Grounded Fire and Compassion are in. A picture is
its file in atuned_src/badges/ and one row of badges.json; it is built the
first time it is drawn. The rest loop he asked about ("What if I want to see
these animations loop over and over again?") is built and switched off until
he answers.
All fourteen challenge pictures are in. The page keeps one big panel: the
challenge pressed last, else the one the person is on.

Replaced the same night: "3 side by side." Every challenge is a banner, three
across and one on a phone, and has no second circle in its seat row. A press
opens its card, and a finished one plays where it is. One moves at a time.


## Say bank to keep a line in rotation (25 December)

The owner: "They choose to keep it. They can say keep. I think that's or bank or something like that... There's a voice command. It's somewhere in the software... that should also be added to the pop up, the tutorial pop up for the release." And: "Like say bank if you feel strong resistance and want to keep this in rotation."

What holds: while a release plays and the microphone is open, "bank", "bank it", "keep" and "keep it" bank the line being heard, as heavy and hit already did. Whole phrase only, same clarity floor, and a line that holds the word is the narrator's echo. A banked line comes round again and the bank sound answers it. Nobody is ever asked to keep anything. The Journal and Body cards say "Say bank if you feel strong resistance and want to keep it in rotation.", or "Tap the line ..." when Voice is off or the microphone is refused. The run listens by default: Voice is on unless turned off, and the browser asks for the microphone once, at Begin.

Since the same day a Generate or Quick session keeps it too, by voice or tap, with the same mark, sound and bank, and the Quick card says the words. The mark keeps the words that were on screen; the line comes round again in a later run as that pattern's own line.

## The thread symbol asks, and keeps only on a yes (25 December)

The owner: "if I press the threads button, threads should use deep CQ questions to surface threads ... maybe I can set up my threads, or maybe it will pull one of its threads, and then we can just talk from there." The press welcomes and asks, or offers a kept thread. A thread carries no weight on the record, so the one offered is the newest (the team's pick). A follow up asks what they meant by their own words and reads nothing into them. A yes writes through the talk's own path (srcPluckKeep, then srcThrKeep). What is noticed today is the lists in engine/pluck.js and a named feeling; words on no list are not noticed, and the questions go on without them. Nothing is drawn on CQ's screen.

## Nothing is kept without a yes, threads too (25 December)

The standing rule is "nothing kept without a yes". A thread the words found was still written once the person answered. It now waits, in page memory only, with the ones the model hears, and both are written by the same yes to "Keep this?". A no, no answer, or leaving the talk writes nothing. Saving the journal by its button is not that yes. Threads already on a record are not touched. Held by `tests/pluckpage.js`, `tests/threadpin.js` and `tests/hubloop.js`.

## CQ gives the daily summary, only when asked (25 December)

His words: "CQ should also be able to do a daily summary." "So I'm saying when I say summary, I'm asking about the type of summary that is in the summary section." "It's like giving it full daily reading of how, like, different perspectives of how you can see yourself through your system." And when it is given: "Only when you ask." No evening offer and no notification.

What holds: asking ("give me my daily summary", "what did I do today", "how was today") reads the Summary page a view at a time, score, mind, body, energy, spirit, in the page's own sentences, with next, more and stop, the three parts of the score first. It is spoken and nothing is drawn on the CQ screen, on his ruling that no text ever pops up there. What the person did today is one closing sentence, with the one next step the app already asks for. A day with nothing on it says so. `ui/hubday.js`; `tests/hubday.js` holds it.

**The team's picks, his to change.** CQ points to the page and does not move the screen. "Show me my summary" still opens the page; "read my morning" is still the morning reading.

## CQ lists, reads and runs today's ritual (25 December)

**His words.** "I should be able to ask CQ what my rituals are for the day, for the morning, and to provide the audiobooks for the rituals." And, from a voice call: "when I say like CQ, run today's session or run today's ritual, it should pop up with what the information is of that session for the day. And the time and how long it's going to take. And then prepare the person to just relax... Whatever the ritual is."

- **The list** is the plans due today and the affirmation and challenge rows on today's week. "Morning" is a clock time before 12, or "when" words that say so. A ritual with no time is named as having none.
- **There is no recorded ritual audiobook.** "Play" is the studio voice reading each practice's own written instructions, and kept affirmation lines, one after another. The only recording in the repository is `audio/atuned-opening.wav`, his opening voice for the release screen, not used here.
- **Nothing is drawn on the CQ screen** (his ruling, 25 December: no text ever pops up there). The card is on the Ritual page only.
- **Run** puts up that card (steps, time of day, minutes), says the release's own settling lines and starts on a yes. Pause, resume, skip and stop by voice. A plan tied to a place opens the ordinary release, on its own yes.
- **Team picks, his to change.** A practice step waits its own minutes, or until "next". "Start my ritual" answers as before; "run" is the word that walks it. Nothing is marked done by hearing or running a ritual. No affirmation or gratitude step is added where the ritual holds none.

## Threads by meaning go live in the app (25 December)

Asked "Can I put threads by meaning live in the app once it's built and passes its tests?" the owner typed: "Put threads live". This covers the app only. The server change (a wider catch, never a guess said back) stays an unmerged pull request and needs its own yes.

- A catch the reply asks about is now a thread: the next turn answers it. It is written only when the person says yes to "Keep this?", and a no writes nothing.
- The app no longer throws away the model's catch for a question, a request, a correction, good news or a feeling that differs from the named one. Exact words, a cut quote, a half heard turn and safety still do. This replaces that part of the 24 December catch entry.
- A feeling guessed onto a person's words ("you sound resigned", "that sounds lonely" pinned on their line) is cut from a written reply. "That sounds hard." stays, the 21 December ruling.
- Held by `tests/pluck.js`, `tests/pluckpage.js`, `tests/srcline.js` and `tools/cqexam.js --gate`.

## 25 December: CQ acts at once on small things, and asks before it saves or deletes

He said yes to this split, put to him by the team. CQ acts right away on small harmless things (open a page, explain it). It asks "want me to go ahead?" before anything that saves or deletes (add to the bank, delete a story). This holds whether the person's words or the model picked the action. It is not a yes to real model runs or to any server merge or deploy.

## 25 December: what CQ is now. Engaging and following up come first

The change, as he described it: CQ started as an assistant that captured your journal and showed you your story. Now it is the intelligence layer that guides a person through all the systems. (The team's wording of what he said.)

His words: "we know that CQ needs to be at 100 coherence. We know that it needs to operate within the 21 laws. Of morality because any degradation is a signal, is a threat. These are things that we know. We know that it's meant to be warm, friendly, soft, kind of like a gentle, person who keeps holds you to account. At the same time, we want it to be able to kind of like read our information so we can see a person's whole from the inside out. And so the fact that she's not engaging, the fact that she's not following up or pulling threads means that there's rules that are just like fucking it all up, and that needs to be resolved first." Then: "With the other things in mind, by the way." And on the rules: "not take all the limits off. Why don't we go through line by line first?"

What holds. The rules that stop CQ engaging, following up and pulling a thread are reviewed first, line by line, with him. No limit or checker is switched off before that review. The review keeps his standing rulings in view: one question at a time, never states a plan, no advice to see a doctor, nothing kept without a yes, guesses never said back, a body place or feeling only if named or agreed, warm and not stern, within the 21 laws.

Open: which rules go. That is his call, from the table.

## The Journal and Imprints are one page. "Build merged page" (25 December)

His words, after the mockup: "Build merged page". One frame: CQ, the bank and vault and the views on the left, today's lines over the bank in the middle, the release on the right. Story stays its own page. `tests/discovermerge.js` holds it.

- OVERRIDDEN: the 27 November split of Discover into Journal and Imprints. `TAB.IMPRINTS` keeps its integer and folds onto the Journal.
- OVERRIDDEN on this page only: asked, not picked (5 December). What was said today is already chosen in Release, so Release now then Begin is two presses. Each can be taken out.
- Nothing is kept without a yes. "Add to bank" keeps today's story, says so only once the browser has it, and plays a small coin sound.
- Talk is in the left column's upper right corner. CQ's four symbols sit under CQ.
- The keyboard button turns the middle into the day's lines over a box that says "Type here", with the mic and Done. Enter sends, Shift and Enter is a new line, speech fills the box to be read first.
- Hidden, not removed: the Journal's left rail of counts, the Generate and Imprints buttons, Complex to Supercomplex (under Saboteur), the run's settings (behind Settings).

## Intention is who you want to become, not rituals kept (25 December)

Asked "is true intention who you want to become, rather than how many rituals you keep?", he typed: "Who I want to become".

What holds: rituals done against rituals said is kept word, on the integrity side, and no screen labels it intention. Intention is the person's own stated becoming from the avatar setup (`becomingRead`, `engine/ladder.js`), null when not said, never 0. Each history row records whether one was set. No number reads it yet. Open, his call: how to measure intention from acts that match the stated becoming.

## The safety check reads more phrasings (25 December)

Approved by the owner: the safety check's phrase list and its reading of an answering "no" are widened. What happens after it trips is unchanged.

## A thread goes off meaning, and the words only add (25 December)

His words: "it should be going off meaning", and "It should be going off meaning and intention, not explicit words." The team's pick, shipped: the shapes of a line with more than one reading (should, held back, stopped, two minds, coming back, putting off) are now heard, handed to the reply model to ask where one is live, and asked on the device where none is. Three lines the small words wrongly shut out are read again. Not built, and it needs a server change: the model returning the thread itself. Held by `tests/pluck.js`.

## The avatar is set up with CQ: who you want to become, then what holds you back (25 December)

His words: "It's both, right? Who you want to become, and then the harder part, like the honest part, what's holding you back? Because this is the purpose of the software... for the avatar, you're already that person. It's these negative conditionings that are holding you back. And so the job is to surface them all and then integrate the charge so that you can become that version of yourself."

What holds: the first press of the avatar button welcomes ("Welcome to setting up your avatar. You've chosen to become the very best version of yourself. Congratulations.") and never says nothing is set up. CQ asks who they want to become, then what is holding them back, again and again until they say there is no more. Nothing is kept without a yes. It closes by saying the avatar is under Play, then Avatar, and that they can keep asking. `ui/hubsetup.js`, `tests/hubsetup.js`.

OVERRIDDEN in part, the 20 December removal of the who-you-are-becoming and releasing header from the Avatar page, on his words "that's going to then populate the avatar page." The old header stays off. One read only block under the figure shows both answers (`avSetHTML`, `ui/avatarui.js`).

What reaches release, through existing paths only: the sentence of what holds them back orders the avatar's release queue when a known pattern is heard in it (`avatarMarks`, `engine/avatar.js`). It adds no charge and marks no body place. Nothing else exists for a sentence with no story behind it.

**The team's picks, his to change.** The list is kept in the one field the record already had, up to 280 characters for all of them together. The welcome plays once a profile in one browser. CQ's other avatar lines still say "the avatar" (22 December).


## No text on CQ's screen. Permanent (25 December)

His words, over a picture of Discover > Story as it arrived, his old talk and "Keep it?" with a yes and a no drawn under the circle: "There should be no text popping up ever on this page." No conversation, transcript, card, question or yes and no row on landing, reload, return, profile switch, a press or a talk. The circle keeps its full size. Two exceptions: the keyboard, pressed in this visit, opens the typing line and shows CQ's answer to what was typed, and closing or leaving clears it; the safety line draws as it did. A voice that cannot play, or no microphone, is a mark on Talk. Unsaved words are held in the Journal, and CQ asks about them aloud at the next talk or press. No hover or focus label opens on that page either (ui/tip.js), and controls keep their names for a screen reader. One gate hides everything on the screen that is not named (hubCss, ui/hub.js); tests/cqnotext.js holds it. This overrides the yes card, the drawn talk and the one tap line on that page.

## Pressing CQ's three symbols changes nothing on the page. Permanent (25 December)

His words, over a screenshot of Discover > Story after pressing them: "I told you when I press these buttons at the bottom, I don't want my screen morphing. I don't want CQ moving. Where's the atmosphere in the back of CQ, by the way? Why is that missing? Why are these text fields here? Why if I press these buttons, a text field shows up? They should prompt CQ. That's it. But you're not doing that here. Don't put text there. Don't move my animation. Don't do that. Fix this. Make it permanent, please."

What holds, and `tests/cqpress.js` fails on anything else: a press moves no pixel, opens no text field, echoes nothing and adds no line. CQ answers aloud. No line is on the screen twice. The atmosphere behind CQ is there in both looks.

OVERRIDDEN by this, for these three symbols only: a press with Talk off being answered on screen (24 December, a CQ you can read), and a setup question opening the typing line and standing on a card (24 December). The keyboard button still opens the text screen, and a waiting setup question is there.

And later the same day: "Avatar, release, ritual, thread. That would work." and "the buttons are there sometimes, and then sometimes they're not, and they should always be there." The symbols are four, each makes CQ talk about that thing, and they stand on the Story page in every state but the dashboard and the door to help. He did not like a "3 words hidden" label beside a button, so that mark is off the talk page (it stays on the typed box).

**The team's picks, his to change.** A press does not switch the microphone on; answering aloud is the Talk button. Where sound cannot play, CQ's one line stands in the empty space between the circle and the symbols for 12 seconds. A person with no reading now sees one resting cloud (they had none, so the circle was bare black); it claims no number. This replaces "no reading, no nebula" (22 and 25 December).

## A finished quest is a mark beside its archetype (25 December)

**The team's pick, his to change.** A finished main quest puts a ring beside each archetype it names, at the top of the Achievements page under "Quests finished". The ring fills when the person says it showed up in their life. A press shows the quest, the date and the days kept. Nothing is drawn until one is finished, and it pays no points. It is read off the quest on the record, so no new kind of saved data was added (`questArchWon`, `engine/quest.js`). Still open: what a side quest gives, art that changes, and Summary moving into Avatar.

## One picture of the person (25 December, the team's pick)

"What do you know about me?" is answered on the device from one place (`engine/picture.js`): what they told CQ, then what was counted, then one question. A guess the app made is never in the answer, because guesses are scored silently and never said back. After a loss the story is not named. The brief, the daily reading and the lens now ask that same file whose a place or a feeling is. **Open:** the daily reading and the brief still build their own rows. Joining those is a later slice.

## What CQ remembers between talks, slices 2 and 3 of the mirror (25 December)

Behind it, his words of 23 December: CQ "as a mirror, it should want to get to know me", and "The AI should know my fucking name". And of 24 December, which this must not undo: "Let's choose a new thread."

**The scope is the team's reading, not his ruling.** Slice 1 (`engine/mirror.js`) shipped without the next two written down. The team read them as below, and he can change any of it.

- **Slice 2, what is kept.** Four kinds only: a person he named and who they are, a place he lives, works or comes from, something he said he wants, and a story thread. Each only after his yes, each with a Remove in Settings, Privacy. Never a feeling, a body place, a pattern or anything the app worked out.
- **Slice 3, how it is used.** The first line of a later day may be the last thread he said yes to, as one question with the way out in it. Once a talk, a short line that touches a kept thread is met with "Is this part of that?", and never with a claim.

**The team's picks, flagged for him to change.**

- **It lives in the record** (`p.memory`), not beside the threads list in the browser, so it goes with an export and passes the record's own check. An older record is filled with an empty one. The version number did not move.
- **CQ asks to keep at most one thing a talk.** A name is asked about where he says it, on a calm turn, never in the first two. A thread is asked about only at a goodbye. A question he talks past keeps nothing.
- **A no is for good.** What stays is a number made from the words, never the words. A thread passed over is left alone for a week, not for good.
- **"CQ no longer opens on yesterday" still holds** for everything he did not say yes to. The exam row for it still passes.
- **The reply model is told only what his words bring up,** three things at most. The daily reading is not given the list.
## The longer memory, and nothing remembered opens a talk (26 December)

His order, relayed the same day: she remembers across visits what was kept with a yes, and what was released, newest and most used first; she never recites it or opens with it; the person can see and delete it.

- **Releases are remembered** by the feeling, read off the release receipts each time. Nothing new is written to the record. They go to the reply model only when the day's words name the feeling and Use my past entries is on.
- **The hello built from the memory is gone** (slice 3 below, "the first line of a later day"). The line that touches a kept thread waits until their second turn.
- **Removed, not erased:** Remove on a released feeling stops it being remembered or followed up. The receipt stays, as the record of a release that ran.
- **Left as it was, his to change:** the follow-up after a release ("Last time you released ...") and picking up an open thread are older features and still open a talk.

## New things open as cards in the right panel (25 December)

His words, on what he wants: "I kind of want like a secret panel to show up on the right-hand side that's been there all along, but becomes visible as new rituals, releases, or whatever become, or avatar options become available."

On what each one says: "It'll pop up in the right hand panel, and uh, it needs to have like, what is this about? And what does this connect to?"

On its size: "And can these be cards instead of taking up this entire whole right panel?" And why: "That way, the functionality remains consistent between some of our other areas."

The same day he corrected how it hides and how it arrives: "No, when I say secret panel on the, I mean like fucking invisible. Like super sci-fi, like it's secret. Like a panel reveals itself that was previously invisible. Like the text that, but I didn't even know there was text there. There are shapes there because everything was white. And then when it came for me to do something, these lines started materializing and a symbol and some text started popping up, and then I had something to do. It was really cool. Like it materialized almost. Something like that."

- With nothing new there is nothing to see: no line, no frame, no hint. This replaces the short stroke in the pictures and the write up.
- A card materialises where it will stand. Its lines draw in out of the surface, then the symbol, then the words, then the two buttons. It ends as the ordinary card. With reduced motion it is simply there. He chose the speed from the clip: "That looks pretty dope. The 0.9 seconds one is the way to go." It is written down in `docs/design/reveal/MATERIALISE.md`.
- Up to three cards sit at the foot of the right panel, under Insight and inside its frame. One is open at a time. A new one comes in under the ones already there, folded, so nothing moves under a person's eyes. On Story, which has no right panel, they stand right of the circle. On a phone they are part of the page.
- **The team's pick, flagged for him to correct on the live site: the fuller card, called R2 in the pictures.** It says the name, the kind and the time, what it is about, why it opened now, what it connects to, then "Not now" and the press that starts it. The short card, R1, leaves out what it is about, and he asked for that. The pictures and the write up are in `docs/design/reveal/`.
- It is the same card as "Schedule ritual" on Imprints. There is no second card style.
- It is not a pop-up. His ruling of 22 December holds: "The very bottom of the screen, you have these pop-up messages like keep log, still listening, heard you, shit like that. I don't want any pop ups there. So find a solution, get rid of it." The cards take room in the panel, float over nothing and never take the keyboard.
- What opens one today: the next step of a first session, in place of the card that floated on Story; a side quest; and a release from a story thread the person agreed to keep.
- "Not now" loses nothing. A side quest asks Yes or No, because the quest page asks the same thing and it is answered once.
- **Open, and nothing is faked for them.** Which ritual a finished release opens, because nothing picks one yet. Anything to wear on the avatar, because there is nothing to wear yet. Each has one empty place waiting in `atuned_src/engine/opened.js`.
## The close-out review, and one build order (25 December)

His words: "take the team, do an analysis of the site performance, optimization, gaps, hardening points, missed opportunities. Any polish, cleanup, and a QA pass. And I want you to really look through the lens of CQ as well, and make sure that CQ is operating in 100% coherence, that's validated. The system validates and checks that, that it's operating at itself within the 21 laws at 100% coherent, that operates with zero resistance, and that our system checks itself, that it is warm, friendly, safe, patient, humorous at the right moment. It pulls on threads to kind of pull the best out of us. It's non-judgmental because it's here to help. It operates as our better angel, which is why it's operating as our guide. Sometimes you may even need to take a pregnant pause when a person's talking so it doesn't accidentally talk over a person. But I want all of our teams, the engineers, the creative, QA, production, animation, innovation, experiential... and sound, I want everyone to look at this as deeply as they can. As the next couple of days, we have to close this out. Super strong. And we're close. And so I want to make sure that our build order is being strategized as well for efficiency, so we can build this as fast as possible, and not with this weird process we've been doing."

**What it settles.** Every discipline reviews the whole product before 4 January. CQ is held to the 21 laws by a check that runs on every line it says and on every publish: warm, friendly, safe, patient, humorous at the right moment, never judging, and it waits through a pause. The build order is planned for speed and lives in `BUILD-ORDER.md`: one owner for each file, fixed push windows, and a cut line.

## The cut list and the freeze (25 December, the team's pick)

The review of the whole product gave a cut list. The team takes it, so the date holds. What moved to the beta is listed in `BUILD-ORDER.md` and on the board's backlog, and nothing was deleted. Three changes: the cards that appear from nothing stay, because he asked for them and said "The 0.9 seconds one is the way to go"; the morning run stays as far as it is built; the dark look gets one push, today, or it goes to the beta.

**The freeze.** No new page, card or look goes live after 31 December. 1 to 3 January is fixes, words and walking the path. He has not ruled on this. It stands until he says otherwise.

## Could be better means 80 percent, and nothing stalls on him (25 December)

**CBB is a bar, in his own typed words.** "To me, CBB could be better. It means that we have everything across the board at 80%. Right now, I see 25, 33, 75, 11, 7. I see them all over the place, but what I don't see is a whole line of 80s. 80s tells me that we've done a good job." And: "But what I don't see is a wall of 80s that tells me this product isn't complete. But it's solid." The goal is every card a tester needs at 80 percent or above. A percent moves only when a line is live.

**Nothing waits for him.** "It means that we're going to ship with it. But if it's waiting on me to finish it, I'm only going to fix P zeros right now because I'm too overwhelmed." "So I need your team's help finishing as much of this shit as possible. Showing the board empty so I can clear my mental load and then you can leave me a list of things I can do on one day so I can just get that shit done. But don't have it stalling all of production." And: "I'm the last line of defense. I'm the executive producer who has to check everything, at the very end. Your job is to get everything up. MVP 100%, KPI 100%. That's your job. The areas where I stall shouldn't stop production. They should have you adjust and keep moving forward while you wait for me. Until I can get to the stuff." So a line that waits only on him ships on the team's pick and counts as done, marked. His steps live on one list, P0 first. P0 means the alpha cannot open without it.

**Live is done, and he validates.** Typed about 06:55 UTC: "Move past the proven part. If the code is done and you say that it's done, then I'll validate it in software. If I don't say anything about it, just keep moving on. Because the truth is, I don't know how I'm going to communicate to it every single time. And if I record the messages and you hear what's going on, you'll be able to pick up what's happening and we can fine tune it anyway." So a line that is built and live on trunk counts as done, and his silence means move on. A line is not done only when it is not built, not on trunk, or shown broken by a test that day, and its note says which. This OVERRIDES the rule from earlier the same day, that a line is done only when a named test proves it. A tested line keeps a small mark.

**A new idea goes to the backlog.** "I know I add stuff to the plate, but that's meant to be like put in the fucking backlog, not to derail constantly." It is sized and slotted there. It pulls nobody off a card that is close to done unless he says it is a P0.

**Off on purpose is complete for the alpha.** On the record that follows a person to a second device: "But that doesn't mean that it's not complete. It means for the alpha, it's doing what it's supposed to do, and as a backlog, we get to revisit it for beta." It counts as done for the alpha and is written into the beta backlog.

**The board is the truth, and it moves in small steps.** "This what's running board, the status board, is truth. So as I see these numbers move, then I know that we're in alignment with truth. If I don't see the numbers move, then there's no truth."

## The morning: the team's picks (25 December)

The plan is `docs/design/ritual/MORNING-AUDIO-AND-ACHIEVEMENTS-20261225.md`. The idea came from a voice call written down
by a speech recognizer, so nothing here is his typed ruling. Every line is the team's pick, his to change.

- **What it is.** A release of 3, 5, 10 or 20 minutes built from the person's own record: whole places, heaviest first, each ending on its new truth. It opens on 5, then on the length last used. Affirmations and gratitudes are left out until beta.
- **New and repeat.** Patterns left are shared over the days until more arrive, and repeats fill the rest free. The places are picked fresh each time the morning is opened.
- **Where it is.** One button, Morning, on the Ritual page. Before Begin it asks two things: how long, and Listen or Read. That choice never changes the release's own sound switches.
- **A line not heard is never counted.** If the voice stops, the run holds, says why, and offers Read on screen. No microphone is opened, and the five minute rest is one press at the end and not part of the time.
- **The screen may go dark.** It asks the phone for no wake lock, on his 22 December words about Listen. A phone can still stop a web page behind the lock; the run then waits.
- **A finished morning is a kept day** on the one streak, the way a kept challenge already is, so nobody is asked "Keep this for your mornings?". A Quick Release run to its end now marks the ritual that carries its place, as the full release did.
- **CQ opens it only when asked**, with "start my morning". It never announces one; the reveal card does (`mornToday`, `ui/morning.js`).
- **First morning** is earned once, for a run that finished and was saved. Mornings are a total. A missed day takes nothing off, and a morning adds no point and moves no CQ or DQ of its own.

## Two awards for every named pattern (25 December)

His words: "Both. I think it's both because I think the discovery of one is part of the like, holy crap, look what you found. People pleaser. All right, now you get to like earn another badge. For helping like integrate it into your being."

Every named saboteur, complex and hyper complex has Found and Integrated. Found is the reading naming it. Integrated uses no new line: a release after it was found ran through it, and the reading no longer forms it. Both are kept for good. The award sound plays for each. A Quick Release does not yet write which patterns it ran through, so it cannot integrate one. A build from before today refuses a record that holds these and keeps it on disk, unread.

## The count ladders are on the page (25 December)

His words: "They haven't got all the achievements." His Points and Achievements TDD, section 10, lists rituals at 1, 5, 10, 25, 50 and 100, journal days at 1, 10, 30, 50 and 100, and days practised at 3, 7, 14, 30, 60 and 90. An earlier team pass built only some rungs. All are built now. The names are drafts, his to change. Nothing else in the TDD was added: the rest does not say what earns it. A build from before today refuses a record that holds one of the new keys and keeps it on disk, unread.

## Nothing comes off the streak, and three achievement picks (25 December)

**The streak no longer halves.** His rulings: "Points never go down. You just don't get points for the day, or for that particular thing that you didn't do", and rituals count "with no points and no penalty for a miss". The streak did the opposite: one skipped day was free and a longer gap took half of it (Bible 1133), so ten kept days read 5 after three days away. That halving is OVERRIDDEN. The streak now counts every day kept, it only rises, and a record that had been halved reads its whole count again. "Best" is still the longest row with no gap. No award or point ever read the streak, so none moves. Held by `tests/engine.js`, `tests/record.js` and `tests/achclose.js`, STREAK.

**The team's picks, flagged for him to change.**

- **How the Body page counts:** "All seven centres", for releasing at least once at each of the seven, root to crown. **How the Field counts:** "From the Field", for picking a point there and running its release. Looking at either page earns nothing, and neither pays a point. Both names are drafts.
- **The two archetypes are offered back for a yes.** The Achievements page asks once, at the top, "Do these two fit you?" A no takes the two names off every page and leaves the answers and every figure alone. A tie names nobody and asks nothing. There is no award for either answer.
- **An award is never sounded over the first card or the tutorial.** It is heard when the card that names it is drawn. A challenge's 21st, 42nd and 63rd kept day now sounds the award once, after the save.

## CQ is held to the 21 laws (25 December)

**His words, typed.** "I want you to really look through the lens of CQ as well, and make sure that CQ is operating in 100% coherence, that's validated. The system validates and checks that, that it's operating at itself within the 21 laws at 100% coherent, that operates with zero resistance, and that our system checks itself, that it is warm, friendly, safe, patient, humorous at the right moment. It pulls on threads to kind of pull the best out of us. It's non-judgmental because it's here to help. It operates as our better angel, which is why it's operating as our guide. Sometimes you may even need to take a pregnant pause when a person's talking so it doesn't accidentally talk over a person."

- **The rubric** is `engine/data/cqconduct.js`: one row for each of the 21 laws, what the law means for a line CQ says, how a line breaks it, and what a line of text cannot show. **The check** is `cqConduct` in `engine/cqconduct.js`. The score is the product's own sum: ten for a law kept, none for a law broken, over 210. Resistance is the count of breaks, and the bar is none.
- **It runs in three places.** On every line before it is shown or spoken (rule 18 of `srcVetLine`), on every publish (`tests/cqconduct.js`), and in the Talk test panel.
- **Asking the model early waits on his yes.** `EARS.early` in `ui/ears.js` is false. On, the question leaves before the server's better hearing is back, about 0.6 s sooner on the stand-in with a 0.9 s server, and a turn it heard differently is a second paid call.
- **Its limit.** A pass means no known bad phrase. It never means CQ was fair: "So you're angry with her." still gets through, and no word list will read meaning. It holds the wrong joke and the cold word. It cannot tell that a warm line or a good joke was missed. Only a real talk shows that.

**The team's picks, his to change.**

- **When CQ may be light:** never in a turn that names pain, shame, grief, fear or a verdict on themselves, nor for the three turns after it. Never about the person. Never twice running.
- **How long CQ waits after the last word before it speaks:** none after a question, an ask, a yes or a no; 1.4 seconds after an ordinary sentence; 2.5 after a hurt, however short, or a long telling; 4 when they stop on "and then", "so", "he said", "um" or a comma. A sigh starts the wait again, 4 seconds at most. It is silent while it waits.
- **"No change" is never read out as a result** after a release.

## CQ's talk has its own dial (25 December)

Asked "May I write the 'CQ's talk has its own dial' rule into the project's voice rules?" the owner typed: "It's fine. Go with it."

**What it settles.** In a talk, CQ is precise first and always. On top of that it may be warm, a little witty and a little playful, and may use one plain physical comparison. Never a joke or a comparison on a first telling, a loss, a hard feeling just named, a complaint or a no. "Mechanical and precise" still governs every other string on a screen: labels, tooltips, errors, empty states. Nothing was removed from the house voice.

- Written in `CLAUDE.md`, the Voice section, and as rule V25 in the `atuned-voice` skill.
- The spec behind it, CQ as a guide, is `docs/design/cq/CQ-GUIDE-SPEC-20261225.md`. It rests on a voice call written down by a speech recognizer. Nothing in it marked (call) is a typed ruling.

**The team's picks, open to his correction.** He was not asked these three one by one. The spec put them, and the team reads his yes as letting them stand.

1. **Holding you to something.** Inside one talk, CQ may set two things you said side by side, once. On a later day it asks only if you said yes to being asked.
2. **CQ only.** The dial is for what CQ says in a talk, spoken or written. The words on the screens do not change.
3. **Playful second.** CQ is playful only after the person is light first.

**What this does not approve.** A run on the real model, which spends his key. It has not been made, so nobody has yet read how the real model talks with these instructions.

## It is called a story thread (25 December)

His words: "Stop calling it pluck. This is story thread. You pluck story threads. And you pull on them."

- The thing is a **story thread**, plural story threads. "Pluck" and "pull" are only verbs, for what CQ does to one. Neither is ever the name of the feature. This replaces the name used in the entry below.
- The team's note: only names a person reads move. The code's own names (`engine/pluck.js`, `tests/pluck.js`, the `pl` prefix) are identity and keep their spelling, the same way Knowledge kept its code names when the bar became Wisdom school.

## The Insight panel starts with the person, and peels (25 December)

**His words, on a video of the panel.** "Anytime something starts with born under a Pisces sun with the Aquarius rising, what is running now is Weaver through Explorer. You basically just said 2 sentences that I have no fucking clues what you're talking about. So there's a humanness and a connectedness and kind of a peeling back the onion layers starting at level 1 through 10 or whatever. That's missing. So I need my narrative team to review the insight panel to make this really relatable, super grounded, very human. The person needs to be able to see themselves, not through the celestial lens, because they may not have that lens. They need to understand how the fundamentals operate through them. And as they unpeel, we start to show them more of the bigger picture."

**What it was.** On the Avatar page, for anyone with a birth on file, the first sentence was the birth sky and the second was the root and the archetype. The Field and Body panel opened on the pattern's name and the record's own definition of it.

**The six layers, in order.** In your day: their own sentence where one is linked, then a day in plain words, then one question. How it works in you: what it gives for a moment, what it costs, the feeling under it. Its name. The other side: what is there when it lets go. The bigger picture: parts, body, laws and figures. Your birth sky: last, and only on the Avatar page.

- The first two layers may hold no sign, root, archetype, pattern name, term or figure. `tests/insightread.js`, IN18, holds it for every pattern and address of every example person.
- A day is offered ("You may know this one"), never stated. A link SeaQ made to their words is called a guess until they say it fits. Nobody with no reading is given one.
- No line says where a feeling sits in a body. The reading names the feeling and what it was read from; where it is, the person says. IN18b holds it for every pattern, feeling and address.
- **OVERRIDDEN by this:** the 20 November register order for a pattern and an address, and the four paragraphs of 21 December on the Avatar page's first screen (his "Let's try 4 paragraphs" was a trial). Laws, points, domains and masks keep the 20 November order. Nothing left the engine: it moved to the layer that explains it.
- **The team's picks, flagged for him to change:** six layers and not ten, the six names, and a day written for each of the nine feelings (`INS_FEEL`, `engine/insight.js`) for a person no named habit runs in.
- **Waiting on the held rail file:** one layer a screen, the name held back until its layer, and a button that names the next layer. The patch is `docs/design/insight/insightui-layers.patch`.

## SeaQ plucks: what a thread is, and its three states (24 December)

His words: "CQ is called SEAQ. It's a sea, an ocean of questions. So the threads is really about plucking on something that it hears in someone's register, negative register, and going, 'Hey, well, what is that? Let's follow this.' In an inquisitive way." And: "it needs to be sniffing for all the negative impressions ... Without judgment." With 19 December: "We don't hammer a person with threads."

**The team's pick, flagged for him to change.** A thread is something you said and stepped past, kept in your own words, that SeaQ asked about and you chose to answer.

- **Open.** SeaQ may bring it up.
- **Resting.** You released it, or said "not now". SeaQ stays quiet for seven days unless you raise it. (As built the same day, a finished release goes further: it closes the thread until you talk about it again.)
- **Dropped.** You said drop it. Only you can pick it up again.

Built (`engine/pluck.js`, held by `tests/pluck.js` and `tests/pluckpage.js`):

- SeaQ listens first for hard lines ("nothing I do counts"), then what was stepped past ("his usual thing"), then a shrug beside a person ("whatever"). It quotes the words exactly or says nothing.
- At most one pluck in four turns, none in the first two, none while a thread is being followed, none for the rest of the talk after a "no" or "not now".
- Asking saves nothing. An answer saves the phrase. A correction throws it away.
- One voice a turn: SeaQ asks the sure ones itself and sends nothing; a shrug goes to the reply model with the phrase beside it.
- Also the team's pick: a line you say against yourself is handed back as "You said ...", so SeaQ never sounds as if it agrees.


## The AI on our server reads a person's whole record to write about them, for the alpha (24 December)

Asked "Should the AI on our server read a person's whole record, stories included, to write about them?" the owner typed: "Yeah, do it for now. I'm unsettled with the privacy stuff, seeing as how things get sent to like OpenAI and 11 Labs and everywhere else. And so I don't want to lean too heavily into the privacy thing and get hamstrung while I'm still fleshing out the technology. So I want to flesh out the technology, get it stood up, and then see where the holes are and figure out what I want to do to patch that up."

- It widens the 22 December line below ("nothing else is widened"), for the alpha, and he will come back to it. It is not a standing yes.
- It covers the reply model on our server reading a person's record to write about that person. It does not cover a new provider, keeping the record on the server, or a line of it in a log.
- Built, slice 1 of the mirror design: the Avatar page's daily reading. `engine/mirror.js` builds the notes, each marked told, record, computed or guess, at most 40,000 characters. `POST /v1/day/read` on the server sends them to the reply model and keeps nothing. Three readings a day for each person at the most.
- What never goes: surname, email, account or profile code, payment, birth date, time or place, another profile, a story the safety check holds, a reading the person turned down. Names of other people in a story are not taken out, and the Privacy page says so.
- The page checks the reply and drops it whole on one fault: every quote is the person's own words letter for letter, every line stands on the notes it cites, no guess is stated, the action is one the app offered. Then the page's own reading shows, and nothing is said about it.
- **A body place is said only when the person named it or agreed to it.** The standing rule, now held in both places it leaked: the reading, and the talk's own notes, which were sending the heaviest places as a guess (`mirrorPlaces`).
- The reading is kept in the browser under its own key. It is never in the record and never in `p.summaries`.
- Privacy copy corrected in the same change: the Privacy page, the consumer health data page, the FAQ, the About page, the What is sent group and the profile sheet.
- The team's picks, open to his ruling: on by default, with one switch under Settings, Privacy ("Write my daily reading with AI"); it does not run when Use my past entries is off; signed in only.
- Held by `tools/cqday.js`, run inside `tools/cqexam.js --gate`, `tests/personbrief.js`, and the server's `test/day.test.mjs`. All of them use a stand in model. How well the real model writes is unmeasured until he opens the page.

## Build the avatar and quest logic now, content later (24 December)

The go-ahead that closes Gate 0, the check before building. The owner typed: "I don't know. Just get the logic and the system set up, and we'll figure out what the content is later on. I don't want to get hung up on missing content. You can generate temporary ipsum lorem content if you want for now."

The team's reading, for his correction:

- The logic is built first, in the engine, with headless tests.
- Placeholder content is marked as placeholder in the data, so no tester on 4 January meets filler text.
- The open content below no longer holds up the build.
- Order: first the build that keeps saved fields it does not know, published alone. Then quest definitions and enrolment kept with the practices, the primary two reader, placeholder definitions, and the headless acceptance tests. No code yet writes a quest into a person's saved record.

**Everything wired and connected.** He then typed: "Yeah, I want to make sure that all the schema, foundation, logic systems, information architecture, that everything's wired and connected."

- The team's reading: done means every join is proven by reading its far side. The builder owes `tests/questwire.js` and a table, `docs/design/avatar/gate0/WIRING.md`, with each join as connected and proven, connected in the engine with no surface yet, or not connected.

**Sample text may show on the live site.** Asked "Should the placeholder quest text show on the live site so you can check the wiring there?" he typed: "Yes."

- The team's reading: it shows behind one switch that is on now, and each sample reads plainly as a sample. It is hidden or replaced before the alpha opens on 4 January.

The package is `docs/design/avatar/gate0/`, and `TEAM-THOUGHTS.md` in it is the one page.

## Three real quests, in place of the samples (25 December, the team's pick, his to correct)

The Quest button opened "Sample quest". The samples are out of the build, `QUEST_PLACEHOLDER_ON` is off, and three quests stand in their place (`engine/data/quests.js`). They rest on his answers below: the person picks the size, one main and one side quest at a time, 21 kept days, the Negotiator as the Rebel's pattern and the Warrior as its discipline.

- **Main, 21 days: Keep your word to yourself.** "You mean to start, and a reasonable voice says tomorrow. Each day, do one thing you said you would, on the day you said it." Three sizes: 5, 10 and 20 minutes a day.
- **Side, after a release, 3 days: Finish three small things.** "You just finished a release. On three days, finish one thing you left half done."
- **Side, after the main quest, 1 day: Say one plain no.** "You kept your word to yourself. Now say no once, to something you would have said yes to just to keep the peace." It works on People Pleaser, on the likely reading of his "Both."
- **Signal and Observer tests:** the six lines nobody had ruled on are the team's now: "Did the two feel different?", "Seeing", "Notice what is there", "Notice the one passing now", "Who noticed that thought?", "Stay with that".
- **The twelve starter kits** are not written. An archetype opens on what it does and shows no kit.
- What a side quest gives is still open, and nothing says it gives anything.

## Avatar and quests: five answers from the owner (24 December)

His words are exact. Each reading is the team's and is his to correct.

**1. Levels.** Asked "What is a quest level: one you choose, or one you earn by days kept?" he typed: "It's a good question. I think both."

- Reading: two things, two names. A **level** is the size of a quest: time, how hard, which practices. The person picks it and can change it at any time, and CQ never changes or flags it. A **milestone** is what 21, 42 and 63 kept days earn. It stays earned under its own name and its receipts are untouched. "21-day quest, Level 2, Day 7" becomes possible, and nothing already earned is reinterpreted.

**2. When a quest appears.** Asked "When does a quest appear: when CQ offers it, when an achievement opens it, or both?" he typed: "Right? There'll be like special quests. In fact, the cool thing is like if you um, if you complete I don't know if you complete something on your compass, maybe on your path, something materializes. And it's like you have a special quest. Do you wish to take it?" He added: "I was thinking like it's like a side. It's a side quest. You know, it's like a little bump to your you know, you don't have to do it."

- Reading: both ways stand. CQ may offer a quest when it hears a pattern keep returning. A special quest is a small, optional side quest that appears when a person completes something and asks "Do you wish to take it?" Declining costs nothing and never counts against them. It sits beside a main quest and never replaces it. Nothing enrols by itself.

**3. The twelve archetypes.** Asked "Twelve archetypes open with no progress meter on each: yes or no?" he typed: "no progress meter on each. When the person does their their onboarding, their questionnaire, we will identify their primary two. And then but they won't be the only ones, right? Because we exhibit kind of like aspects of all of them. But what we want to do is sharpen the primary two."

- Reading: no meters. The onboarding questionnaire identifies a primary two. All twelve stay present, and the work sharpens the two. The two are a leaning, offered with the person's own answers and open to correction, never a label. A tie must not hand out a false primary.

**4. The pattern in his example quest.** Asked "For that quest, did you mean The Negotiator, or People Pleaser?" he typed: "Well, the rebel's about non-discipline. The warrior's about discipline. Right? So you were describing something that was like describing those two states. So the rebel would not be disciplined." He then typed only: "Both."

- Reading: the Negotiator stands as the Rebel's pattern. The Rebel and the Warrior are two states of one axis, non-discipline and discipline. The quest's intention line, "Express yourself without compromising your truth", is to be rewritten toward discipline.
- "Both." is ambiguous. Likely, not confirmed: the Rebel carries both the Negotiator and People Pleaser.

**What holds an archetype back.** He typed: "Like if I had to guess, all of the saboteurs will fit somewhere within these archetypes. Right? They're inhibiting those archetypes from fully expressing themselves." And then: "Fetters create the saboteurs. Saboteurs create the structures up, right? So in a way, the saboteurs are part of the whole mess. So I'm acknowledging that's really the whole structure of fetters to super complex."

- Reading: what holds an archetype back is the whole stack beneath it, fetter to saboteur to complex to hyper complex to super complex. It agrees with "The full stack, nerve to Character, ruled 23 October", below. The engine already works the stack out from the bottom, so nothing builds a second map beside it.

**5. Skip on the first run.** Asked "Remove the Skip button from the first-run tutorial: yes or no?" he typed "Yes." and then: "Oh, no, no, you can keep it on."

- The Skip button on the first-run tutorial stays. Overridden, 24 December: the handshake's "no user skip (developer only)".

**Open, named and not asked:** what a side quest's bump is, and no points rule changes until he says. Which completions open which side quest. Whether a person may change their primary two, and whether CQ may suggest it. Whether other archetypes pair up like the Rebel and the Warrior. How the stack below each archetype holds it back, which the team drafts for his correction.

**Team changes to the handshake he has not ruled on:** quests kept with the practices and not on the challenge list, which the logic build rests on. One hand written quest before the kits and before CQ writes any. "Then and now" before new art. One main quest at a time.

## A challenge has three levels of 21 kept days: found missing from this file (written down 24 December)

A dated note, not a new ruling. Three levels has been the live rule since 19 December, and this file still said five. What follows is only what the code and two merged pull requests show.

- The ruling is ruling 248, 18 December. Its words are quoted in `atuned_src/engine/practice.js`, above `CHAL_RULES`: "3 levels per station (not 5), each level 21 days. Small incremental changes." The quote is taken from there. His original message was not looked up for this note.
- Pull request 368 (merged 19 December, `94586691f`) built it. Rule 1, `[7,14,21,28,42]`, gave way to rule 2, `[21,42,63]`. The days are kept days and need not be in a row. Day 63 finishes a challenge.
- Older progress still counts. A challenge taken on under rule 1 is read through its days on rule 2, and its old receipt stays on the record as written.
- Pull request 372 (merged 19 December, `b201dc0fe`) made CQ pay the higher of the live level and the level an old receipt already paid, so the change took no CQ from anyone.
- It replaces the five levels of 3 December and the Stage 3c build of 5 December, both below. The one CQ point a level is unchanged in the code.
- **Answered 24 December: both.** See "Avatar and quests: five answers from the owner", above. A level is chosen, a milestone is earned by days. What stood here: the Avatar and quest handshake of 24 December says a quest's level is chosen by the person and can change at any time. Here a level is earned by days. The question, its options and what each costs are in `docs/design/avatar/AVATAR-QUEST-PLAN-20261224.md`, question 1.

## Release sizes are 20, 40, 60, 80 and 100, and each reads in minutes (24 December)

His words: "I want to change the patterns for release to ... 10, 20, 40, 60, 80, 100. 10 is for free, 20 is the minimum, 100 is the maximum." Then, on the 10: "there are 10 will be unique patterns. The number that they'll generate a hundred, but what's unique in that will only be 10. So every week they'll only be getting 10 new ones. That's tier zero." And on how a size reads: "I think 2 minutes is the way to go. And when I click on the start, it'll show me like 2 minutes and then the number of patterns."

- Supersedes 25, 50 and 100, and rule 180's fluid slider from 25 to 100 on Imprints.
- One list, `CQ_SIZES` in `engine/cqflow.js`. The Quick page, the Imprints column, the release card and CQ's question all read it.
- The 10 is not a size. It is the ten new patterns a week the free tier already has. Every plan has all five sizes.
- A size is the most lines a run says, so a run also opens no more lines than its size.
- The team's picks, open to a ruling: Imprints snaps to the same five sizes and keeps the count, CQ says lines and not minutes, and the most new patterns one run opens stays 25.
- Held by `tests/quick-release-plan.js` and `tests/phone390.js`.
## The model may read each line said to CQ for a painful story (24 December)

Asked "Can the AI model read each line you say to CQ to spot a painful story, with you agreeing before anything is kept?" the owner said: "Let the model read".

- Covers: what a person says to CQ in a talk, typed there or spoken, read by the reply model that already gets those words. No second call, and nothing more is sent than was sent that morning. It does not cover journal text written outside a talk, or any other company.
- The model may name one thing a turn: the person's exact words, one of the nine feelings or none, and whether it happened, is a belief about themselves, is about a person, or was brushed off. Never a reason, a name for the person, a place in the body or a score.
- The app checks it (`engine/catch.js`) and drops it when the words are not theirs, the turn was half heard, the safety reading fired, the feeling goes against one they named, or the turn is a question, a request, a correction or good news.
- It is held on the open page only. When the person has finished ("thanks", "that's it") CQ asks "Keep this?" once for that story. A yes saves it the way a story was always saved, in their words. A no forgets it for that talk.
- The model's own guess at a feeling is never said, kept or sent back.
- Why: the word list caught 15 of 105 fresh heavy lines, and 200 more rules made it 19.
- Not known yet: how well the real model listens. It is unmeasured until a real talk, or a live exam run the owner approves. And a calm line the model wrongly calls heavy gets as far as the question, so the yes is the guard.
- The team's picks, open to a ruling: CQ waits for a closing word and never offers on silence; the words show on the yes card and CQ does not read them aloud.

## CQ hears through ElevenLabs (24 December)

Asked "Can CQ send your voice audio to ElevenLabs to be turned into text, so it hears you properly?" the owner said: "Yep."

- While a person talks with CQ, each spoken turn is recorded from the microphone already open for the talk and sent to our own server, which passes the sound to ElevenLabs and gives back the words. Our server never stores the sound or the words and never writes either to a log. ElevenLabs may keep it under its own terms; turning that off is an enterprise setting.
- The browser's own hearing still runs. It ends the turn, and its words are used when the server is off, slow, broken or empty. Where the browser hears the person, a line the safety check reads never waits, and no clip of it is sent once it is read. In a browser with no recogniser every clip has to be sent to be heard at all.
- A browser with no speech recognition, Firefox, can now talk with CQ. Phones and Safari keep the browser's hearing for now: they give the microphone to one listener at a time.
- Talking with CQ only. Release narration and Quick Release still use the browser.
- The team's picks, open to a ruling: on by default; one switch in Settings, Privacy, "Let ElevenLabs hear you when you talk with SeaQ"; a turn waits at most 1.2 seconds for the better words; two slow turns in a row and the browser's words are used for five minutes.
- `ui/ears.js` in the app, `src/ears.js` on the server, `tests/ears.js` holds it. No real voice has been through it yet.

## CQ deletes one thing by voice, on one clear yes (24 December)

Asked "The draft says you want to delete things by voice, but the earlier plan rules that out. Do you want it?" the owner said: "Yes, delete by voice".

- Supersedes, for deletion only, "Cut: billing, deletion and sharing by voice" in `docs/cq-hub/FINAL-CQ-HUB-SPEC.md`. Billing and sharing by voice stay cut.
- Can be deleted, spoken or typed: a saved story, a ritual, a day on the ritual record, a practice in Saved. Each goes through the delete the app already had.
- Can not: an affirmation, a release and anything else with no delete of its own (CQ says so). An account, a profile, a record or everything is never done by voice; CQ says it is in the profile menu, under Account.
- CQ names the item and what goes with it, then asks "Delete it?". Only a clear yes in the next turn, inside 90 seconds, counts. Okay, sure, mm or a yes the browser scored low is asked once more, then dropped. Two matches are asked about; none is said.
- It says Deleted only after the save. "Undo" or "put it back" returns a story, a ritual or a day while the app still holds it. A practice in Saved has no put back, and the question says it can't be undone.
- The model has no part in it. `tests/hubdel.js` holds it, with forty story lines that carry delete words and start nothing.
- The team's picks, open to a ruling: "get rid of" and "let go of" never mean delete, because people here say them about what they carry; a story is named aloud by its day and feelings, and its own words show only on the yes card.

## No pop-ups at the bottom of the screen (22 December)

His words: "The very bottom of the screen, you have these pop-up messages like keep log, still listening, heard you, shit like that. I don't want any pop ups there. So find a solution, get rid of it."

- The message dock with Keep and Log is gone. This overrides the 2 October bottom message dock.
- Listening, thinking, heard and speaking are a ring on the Talk button and the orb, still under reduced motion, and said in the hidden live region.
- A routine note shows nothing. Every message is still in the log, opened from the profile menu.
- A failure or refusal puts a small mark on its control; the words open on tap.
- The storage notice and the ritual reminder moved under the top bar. tests/nobar.js holds it.

## The Body is one figure and seven glowing seats (22 December)

His words, on the glow mock: "All right, the open close. This is good. Let's
run with it. We'll make our tweaks to it later."

- Built: one figure, dead centre, 85 percent black body on the CQ atmosphere;
  seven seats on the spine whose glow reads open, mildly, moderately, heavily
  impaired and blocked from the seat's own pass (`ui/bodyseats.js`); only an
  open seat breathes; a mark only when impaired; 44 px targets; Front | Back
  heads the left rail and turns figure and list; Nodes and Charge are one key;
  the dashed limb rings are gone; Nadis and Meridians are new keys, off.
- Supersedes the 21 December two-figure Body with seat pills, the eye under
  the figure and the Charge key. Held by `tests/bodyglow.js`.
- Team's picks, flagged: the Pain key was not in the picture and is kept, last
  in the list; saboteurs and masks now open off, as the picture shows.
- Open: the new reading icons and the stack layer drawing are not in this
  build (another thread).

## A saved story can be deleted, and its charge comes off with it (22 December)

The owner: "We don't want the wrong thing being recorded, so you're right. Go ahead and add that."

- The Journal's right column lists the person's saved stories under Today, newest first, each with a delete mark (44 px), one confirm step naming what goes, then "Deleted. Put back", the ritual's pattern. There is no history stack.
- Each commit now keeps on the entry what it moved (`moved`: nine feelings, named addresses, two gate tallies), measured at the commit. Delete subtracts exactly that, stopping at 0 and 10. A record without it still loads.
- An entry saved before this keeps its charge when deleted, and the confirm step says so. Nothing is worked out again from the words.
- Releases already run, their receipts, the meter, the hit log, history snapshots and sealed daily summaries stay. Summaries count words and never quote them.
- The team's pick, open to a ruling: where a release has lowered a feeling since, the whole added amount still comes off, floored at 0, so it can take a little of what other stories added. Taking it exactly would need each release to reduce every earlier entry's `moved` in proportion.
- `tests/storydelete.js` holds it.

## CQ pulls a thread one question at a time, without judgment (22 December)

His words, ruled 22 December: "CQ needs to be curious about a person's thread. A thread is a pattern, and sometimes we want to pick on those patterns and see how far that thread goes. CQ should only ask one question at a time, if possible. Maybe a secondary question, but we do not want to tax somebody with too many questions. When you ask me four questions at a time I get overloaded because my brain cannot hold all those questions while pondering the first one. We are not trying to overload a person with friction. We are trying to have a normal conversation. And if we see threads, just like a really good friend, we pull on it without judgment."

- One question per reply, at most one light secondary clause, never a stack.
- Curious and unjudging; a thread is pulled as far as it naturally goes.
- A reply that only listens happens when the person needs it, not on a fixed count. This supersedes the CQ intelligence review's "two questions, then one reply that only listens" pick.
- Built on this ruling so far (review steps 1 to 3): honest timing stamps (tests/talklag.js), the silence trim on short clips, the nod wait cap and the warm voice route, and one pinned thread per story with the story so far in the person brief (tests/threads.js, tests/threadpin.js, tests/personbrief.js). The planner that picks the move is a later step and carries this rule.

## A model on our server writes the release from a person's story (22 December)

His words, asked "May a model on our server write the release from a person's
story? That sends the story off the device, which the Privacy page has to say":
"Oh, sure." The answer is yes.

- Extends the 21 December typed ruling ("The voice sees the person's records",
  below), which lifted the hold on what goes to the model and left the 20
  December pause on ruling 262 standing as paused, not repealed. A story sent to
  be released is now a second thing that leaves, on a press of Release, signed
  in, and nothing else is widened. (Widened for the alpha on 24 December, the entry at the top of this file.)
- What leaves: the story as saved, the names of the body places and the patterns
  picked, and the sign in key (the daily count is per account). Not the name, the
  email, the answers, the birth details or any other entry.
- What the server keeps: nothing of the story or the release, and nothing in its
  log. Only the day's count, under a scrambled account code. Six written releases
  a day for each account, the owner's account exempt.
- The model is the server's `TALK_MODEL`, never named in code. The reply is held
  to the narrative seat's ladder gate on the server (50 lines a channel, unique
  openers, no near copies, rungs in block order, the reframe mirroring the
  release, a long line 50), sent back once with the failed checks, and refused
  with a 422 if it still fails.
- The page checks every line again as a SeaQ card (`srcLineOk`) before it is drawn
  or spoken, in both shapes the line is said in. A held line is replaced by the
  engine's own card at that rung and the person is told how many, never silently.
  The eight word limit on a reframe is raised only for these written lines, which
  are composed in `ui/relwrite.js` and never go through `relRefTail`; the engine's
  own tables keep it.
- On a worked example, signed out, offline, past the day's count or after a
  refused answer, nothing about the release changes: the engine's cards run, and
  a status line says so.
- The written release is a card held for the visit, keyed by the story. It is
  not on the record, not in the browser store (a deleted profile would strand
  personal text there) and never over the person's own entry.
- Privacy copy updated in the same change, every place it is said: the Privacy
  page and its policy text, the consumer health data page, the FAQ, the About
  page, and the in-app What is sent group and profile sheet.
- Held by `tests/releasewrite.js` and `tests/release-ladder.js` here, and the
  server's `test/release-writer.test.mjs`.
- **Not run on a live model.** The prompt (`RELEASE-PROMPT.md`) has only been
  held to its gate with stubbed answers. The first real release needs his eyes
  before anyone else's.
- **Open, named:** a written run is one address, the heaviest the story found, so
  the story's other addresses stay charged and unreleased. Whether a written
  release should release all of them is his call. The seven opening sections
  (core story, belief, mechanic, distortion, map, fetters) come back from the
  server and are held on the card, and nothing draws them yet.

## Awareness and Vitality never reach zero from charge (22 December)

His words: "I don't think awareness should ever reach zero. I don't think any
of us should reach zero. That means you're dead."

- Changes his 17 December Awareness ruling (narrows under shadow, straight cut
  `1 - DQ/14`, which read 0 for every person at DQ 14 or more, 8 of the 16
  example people). SUPERSEDED formula named: the straight cut. The direction
  of the ruling stands: more shadow still narrows Awareness, on every point.
- Now `open = 1/(1 + DQ/14)` in `engine/compute.js`. It is the k = 1 member of
  the family `(1 + k DQ/14)^(-1/k)`; k = -1 is the old cut exactly.
- Vitality takes the same curve on its charge term (the team's pick, flagged:
  his words named Awareness and "any of us"). Its apathy term is unchanged.
  Will and Radiance keep their formulas and read the new X and Y.
- Awareness can still read 0 only if the laws term and the pattern term are
  both 0 (every law at 0, patterns at their ceiling), never from charge alone.
- Held by `tests/nozero.js`. Examples: Ana Awareness 0 to 5.8, Diane 0 to
  26.3, Marcus 16.9 to 43.2. Source: the systems director's FOUR-MATH note.

## Tiers and the meter

**The gift.** A new person gets 100 patterns, free, with everything visible.
They explore the whole app until the gift is spent. Then it reverts.

**Tier zero, free.** 10 patterns a week. Sharing earns 10 more per person who
joins.

**The paid ladder**, per month:

| Tier | Patterns per month | A week | Sees | Price |
|---|---|---|---|---|
| One | 400 | 100 | saboteurs | open |
| Two | 800 | 200 | saboteurs and complexes | open |
| Three | 1200 | 300 | hyper complexes and up | open |
| Four | 1200 | 300 | the same as three, and the cohort lead suite | **99** |

(The Sees column said "everything" until 1 October. It is rewritten to the
ruling at the end of this file, "Sight by tier, round OK". Prices are in
`engine/plan.js` and are not repeated here.)

**A release run is at most 25 patterns**, so the gift of a hundred is exactly
four runs. Ten a week on the free tier is less than one run, so the free grant
banks until a run is affordable rather than expiring.

(Recorded 24 October: the second sentence above is superseded, and has been
since 1 October. A run costs the minimum for what was picked, at least four
patterns, one address down its four channels (`RUN_MIN`, `engine/plan.js`),
and 25 is the most a run opens, not its size. So ten a week is two releases a
week at one address, the free grant is never too small for a run, and it still
banks. The buy page carried the old pace, one release every two and a half
weeks, until 24 October; `tests/funnel.js` now reads that sentence against
`RUN_MIN` and the free grant.)

**Tier four is not more of the same.** It carries the same twelve hundred as
tier three, so patterns do not separate them at all. What it buys is the cohort
lead suite: manage profiles, build rituals and build accountability for the
people you lead. It is the one rung with a price attached.

**What a cohort lead sees is narrower than what they own.** The outputs, not
the tools. Fetters, saboteurs, complexes, hyper complexes, and their analytics.
Not the spiritual material and **not the story cloud**. A snapshot. This
supersedes the earlier line that had a practitioner seeing the stories, and it
tightens rather than loosens: the story is the person's own words and the
standing promise is that the record and the story are never held joined.

**One pattern is valued at one dollar.** An internal unit for the value story
and never a published price: four hundred patterns at a twelve dollar rung is
three cents a pattern, and printing the dollar figure makes that division
trivial. Use it for the gift, where a hundred dollars of work before deciding
anything is a real sentence, and never for a tier.

The pain map is on all four. The tools are on all four.

What the higher tiers buy is more unique ground, not more speaking.

**One pattern is one sentence.** One release line delivered, over one address,
through one channel. Built and counted.

**Unique ground is what a tier buys.** A person may rerun anything as often as
they like and it costs nothing. Only ground opened for the first time spends
the gift or the tier. The meter keys every line by its address and its
channel: lines counts everything spoken, unique counts what was opened. Built.

**The bank is the imprints.** A person fills it. It wants a piggy bank icon.

**Density decides what is kept.** Felt density, keep it. No density, let it go.
Swipe right to keep, left to drop. Not built.

**The six channels.** Believing, perceiving, thinking, behaving, acting,
feeling. Each can be run on its own: letting go of believing I am unhappy,
letting go of thinking I am unhappy. The sweep exists so all six are hit in
one shot. A sweep over one address is six patterns, one per channel.

Then left side, then right side.

**Open, and it now looks larger than twelve.** The book prints a full card at
lines 8119 to 8332 and describes it at line 1483: one card is one address, and
a full card is two hundred statements. A hundred to release, fifty down the
left channel and fifty down the right. Then a hundred to install the coherent
opposite, fifty and fifty again. Left is parasympathetic, right is sympathetic.

Line 1484 gives the anatomy of one statement: the gate, the prompt, the
intensity and the target. "I am letting go of believing that I am scared of
money." Believing is the gate. That I am is the prompt. Scared is the
intensity. Of money is the target.

So a statement can carry one channel, which matches the ruling that one
sentence is one pattern. But the printed card does it the other way: one
header names every channel at once and then fifty intensity and target lines
run under it.

Three things need a ruling, and the meter follows all three.

1. **Is a pattern a statement or a card.** Two hundred statements per address
   against one card per address is a factor of two hundred on the price.
2. **Six channels or nine. RULED SIX, 26 September** (`TASKS.md` CB): "believe,
   I'm letting go of believing, perceiving, thinking, behaving, acting,
   feeling. Those are the channels we're using." Built at CI as `C3_VERB` in
   `engine/data/cards.js`, all six in one statement. The question as first
   put: the verb chain at line 1023 gives six: believing, perceiving,
   thinking, behaving, acting, feeling. The printed card at line 8123 gives
   nine: those six plus speaking, saying and doing. A third list in chapter 33
   gives a different six. `BOOK-ERRATA.md` item 27 is corrected to match.
3. **Which side first.** The printed card runs right channel before left, at
   lines 8122, 8174, 8227 and 8279. The ruling recorded here says left then
   right.

Nothing in the code has been changed on this. The meter counts whatever the
channel table holds, so it follows the ruling the moment it is made.

## The horizon and the markers

Roughly two thousand patterns accumulate per decade lived, so a person's own
total is their age times two hundred. The estimate carries a ten percent swing,
because how hard somebody identifies with a thing is not knowable from a birth
date. No birth date gives no estimate rather than a wrong one. Built.

Two fixed markers of ground opened, which do not move with age:

| Marker | Patterns opened |
|---|---|
| Buddha nature | 2500 |
| Christ consciousness | 3500 |

**Open:** the owner said there are more markers than these two.

**What other modalities release**, for scale, as the owner gave them:

| Modality | Patterns |
|---|---|
| A therapy session, 50 to 150 dollars | 1 to 6 |
| Thirty minutes of mindful meditation | 5 to 8 |
| Plant medicine, one day | 50 to 100 |
| Plant medicine, five days | 300 to 500 |

The owner's own pricing runs about a dollar a pattern, capped. Recorded as
context, not as a decision about this product.

## Privacy and the snippet

The thing that leaves the device is the story itself, from the journal or the
imprints. The name never leaves.

A name is replaced by a key. Records are never looked up by name. The key is
what unlocks a record in an emergency, a police matter, and the key is not
held beside the name.

**Open:** a story is free text, so a name can be inside the story. Stripping
named entities on device is the only way that holds, and it will miss some.

## The practitioner

A practitioner is also a coach. They get a panel listing their clients down
the right side.

Either side can start it: the client submits to add, or the practitioner
submits to add. The person whose data it is gives consent.

A practitioner adding someone as a friend sees partial information: first
name, last name, date of birth, what has been released, what has not, the
structure, and the stories. **SUPERSEDED, already, by the tier-ladder ruling
near the top of this file (round OK): not the story cloud, a snapshot.** This
paragraph is the earlier line that one names and overrides; it is kept here
dated rather than deleted, and a team pass on 26 November read it as live by
mistake, which is the reason it is marked now instead of only pointed at.

Access is by the person's key, scoped to their tier data.

**RULED, 26 November, round PS.** Asked directly whether a practitioner sees
the stories, his words: "let's not show the stories. We want to show the
summary. That should give enough data for the person to work with, and we'll
figure out what to do after that." Confirms the round OK snapshot ruling
above by name, in today's voice: a practitioner's view is Summary only, never
the story cloud, never the name (a key stands in for it, same boundary this
product already holds for a story's own named entities above). "What to do
after that" names Body and Field as a real, separate, later question, not
settled by this sentence: see the practitioner module's own open items.

**RULED, 26 November, round PS, the sync question.** Publishing a computed
Summary snapshot for a granted practitioner to read needs a seam off the
device, which the 9 October profile-sync ruling (`PROFILE_SYNC_ENABLED`,
`ui/auth.js`) otherwise holds closed. Asked directly, his words: "Turn sync
back on." This is a narrow, named exception, not a reversal of the 9 October
ruling: it authorizes one new seam, a computed Summary-only snapshot (no
story text, no name) published only once a client has granted a specific
practitioner sight, never the general story-pulling sync the 9 October entry
still gates behind `PROFILE_SYNC_ENABLED=false`. That flag is untouched by
this ruling.

**RULED, 26 November, round PS, the rise question.** Asked directly whether
a practitioner's view should include the rise reading, his words: "Rise
sounds like it would describe the chakra system. The body's already doing
that." No separate rise surface for practitioners. `engine/rise.js` stays
real, tested, and unrendered to anyone, exactly as the design pass found it;
the Body view (the seven seats, the real nervous-system figure) is the
screen that already carries this ground and a practitioner's Body grant
reaches it, not a second diagnostic beside it.

**Open:** whether a practitioner sees all of it instead of the tier scope.
Also open, carried from the 26 November design pass and not yet his call:
the real infrastructure gap it surfaced -- the grant, the invite token and the
published snapshot all need a server-side relationship store this product
does not have yet, so the real (not mockup) build is gated on that being
built first, not on a product decision.

**BUILT, 26 November, round PS: "this practitioner mode is good, let's go
ahead and wire it in."** The server is reboot-os `atuned/server/src/prac.js`
and migration 0014; the app side is `engine/pracshare.js` (what may leave the
device, and the boundary for what comes back) and `ui/praclive.js` (P1 to P5,
C1 to C4). Six calls the build had to make that no ruling above settles, each
a team pick, named so a later pass can overrule one by name:

- **A link is one person, one use, fourteen days.** The mockup drew one
  standing code per practitioner; the design pass's schema made a code
  one-time. One-time won, because a standing code that leaks connects
  strangers. "Make a link" makes a new one each press; "New link" and "Turn
  off" act on one still open.
- **The rituals a client is running ride with Field, not Summary.** Summary
  stays the tier word and the seven seats ring, as ruled. A ritual's own when
  and where are never sent at all: the person types them and they can say
  anything.
- **Body shows the addresses, not the body figure.** The figure (`bmRender`,
  `ui/map.js`) draws the loaded profile's own field from live state, and
  drawing a second person's from a list of numbers is its own piece of work.
  The Body tab is the same data as rows by seat. Not yet the canvas.
- **A practitioner's name for a client is kept on the practitioner's device
  only.** The server knows a client as the grant's key. The practitioner's own
  name, as a client reads it, is the practitioner's to give and is sent.
- **No plan gate on these routes yet.** Practitioner mode is a device switch
  anyone can turn on today, and tying it to the practitioner tier is a billing
  call this build does not make.
- **Not the profile sync.** This seam never reads `PROFILE_SYNC_ENABLED`, which
  stays false, exactly as the sync ruling above says.

## The quiz result page

It shows the coherence score. Then what CQ, DQ and SQ mean in relation to it.
Then how that lands mentally, physically, spiritually and on the soul. Then
that the app carries enough data to heal what troubles a person most at the
time they need it, or to sharpen athletic or professional performance.

This is a coaching and growth instrument. The result page says so.

## The instrument

**Records save themselves and come back on load.** Built.

**The wheel zooms.** Scroll to move in, F to reframe. Built. Zooming is how a
person atomises: the further in, the more separable the addresses.

**Analytics atomises the same way.** Click for information. F to move into what
drives the thing under the pointer. B to come back out. Not built.

## The ritual builder, when it is reached

The journal already counts voice per sentence. Two techniques fall out of that
count, and both train communication awareness.

**Fifty percent.** For the next twenty minutes, two hours or week, use half the
communication. Half is context only.

**Twenty five percent.** Use a quarter. A quarter is meaning only.

The question it trains: if a person fears saying no, what is the shortest way
to say no, other than no. It also surfaces local slang mixed into plain
communication, which the sentence counts already make visible.

## Tools not yet in the app

Named by the owner as still to be integrated. Corrected 21 September: two of
the four had stopped being true and are moved below with what ships.

- Boundary and purpose.
- Knowledge base search.

**Two of these were false and were listed here as missing.** Both were checked
against `atuned_src/` on 21 September by the ritual reconciliation.

- **The ritual builder does read the log back.** The line here said "the
  overlay logs a practice and nothing reads the log back." `ritToday()` and
  `ritSteps()` in `ui/ritual.js` read the saved ritual back and render today's
  with its when, its where and a control that marks it done, and the
  `rit-saved` block is in the committed `source.html`. That is `RL1f`, closed.
  What is still missing is the builder he described, which is a surface and not
  a reader, and it is `RB1v` to `RB8v`.
- **The accountability tracker has its arithmetic and not its surface.**
  `ladderHtml()` at `ui/cone.js:902` draws the run, the ledger and the marks,
  and since `RL2f` landed it renders on the Ritual surface through the
  `rit-rec` block rather than only inside the Compass. What is missing is the
  surface he asked for, which is `RB7v`, the tracker as a surface of its own.

Both corrections are the same defect: a document asserting something about the
code that the code stopped doing. The rule is to check the code, not another
document.

## Still open, and named as open

- Whether the release runs six channels by two sides, twelve lines per
  address, or the six sit inside the four passes that exist. Moves the meter.
  Built the second way at `TASKS.md` CI (one line carries all six, nothing on
  the meter moved); CI's Q1 asks him which was meant, still open.
- Save conflict between two devices. Blocks the record store.
- Whether the tools panel lock after intake is retroactive.
- Whether push may add a second file, against the one file rule.
- Laws, domains, masks and seats have no coded opposite.
- Tier one, 400 a month or 100 a week. Both were said.

## The pattern catalog, reached 18 September

The TULA folder is on Google Drive, not on this machine, and the Drive
connector reaches it. Three artefacts matter and all three are now ported into
`atuned_src/engine/data/cards.js`. Every sentence in that file is the owner's.
Nothing in it is generated and nothing is paraphrased.

**Settled by the catalog, not by me.**

- A pattern is one sentence. Confirmed.
- The release statement is nine verbs in one line: believing, perceiving,
  thinking, behaving, acting, feeling, speaking, saying, doing. The spec calls
  it non negotiable. The earlier ruling on file said six, and the six is short.
- The embodied truth is `I now embody the truth that I am ...`.
- A card is two hundred statements: fifty per pole per phase, two poles, two
  phases. Five intensity bands of ten, subtle activation through existential
  exposure.
- Left or right first is not a question. Both run at once, fifty and fifty, and
  both must clear. The printed card puts right in the first column, which is
  layout.
- The poles are masculine and feminine, and the printed cards label the same
  split right channel sympathetic and left channel parasympathetic. So the
  balance slider, the autonomic split and the card polarity are one axis under
  three names. The spec is explicit that feminine is not women.
- The intensity ladder is twenty two rungs and does not contain the threshold
  word the book gives sadness.

**His, and open.**

- **Two nine gate rosters exist, both his.** The 3C spec gives one, the nine
  axes cards give another mapped to a chakra region each. The engine speaks
  whichever roster the sentence it is saying was written for, and a gate fails
  if they are ever merged. Which is canonical is his call.
- **Two axes cards name no axis the engine carries.** The cards give Receiving
  blocked at the inferior anterior heart and Grief at the centre chest, where
  the engine carries Surprise and Anticipation. Nothing has been renamed. Both
  are kept under their own names and marked unmatched.
- **The printed cards cover three axes of nine.** Anxiety, Grief, Anger. The
  other six have no printed card, so the run speaks the axes card or the strict
  syntax at the address and says which.
- **The coherent opposites differ between the engine and the cards** on several
  axes: Fear toward Trust in the engine and toward Safety on the card, Apathy
  toward Vitality and toward Joy, Sad toward Joy and toward Happy. The engine's
  are load bearing for the install arithmetic and were left alone.

## Data, ruled 18 September. The strongest ruling in this file.

**We never sell anybody's data. Ever.** The owner has worked in the field and
knows what a person's data is worth to someone else. This is not a policy line
to be softened later, it is the promise the product is built on.

What that means mechanically, and it is already how the pieces are shaped:

- A person gets a **key** for their information.
- **We do not keep the record joined to the story.** The record identifies, the
  story does not, and the two are not held together.
- The **story without the record** is what refines the models. A story with no
  person attached is training material. A story with a person attached is
  somatic and psychological self report about a named human, and we do not
  hold that.
- The funnel record exists **only to hand back to the person**. It is not an
  asset, not a list, not a segment.

**What this creates that does not exist yet.** Refining models off stories
means someone has to be able to see them, so a developer side analytics engine
is now in scope: account management, the whole picture, a view no ordinary
person gets. The owner's instinct while thinking aloud was that it has to be
separate, and that is right. The staging idea, build it as its own tab first
and break it out later, is workable on one condition: it never ships to a
person's build. Same repo, excluded from `source.html` by MANIFEST, or it
leaks by accident the first time someone forgets.

**Open:** whether the developer view is a separate build from day one or a tab
that is stripped at build time.

## The register, ruled. This answers the copy team's questions 1 and 4.

**We are not judging anybody.** The owner's words. The product says what is
running, not what a person is.

The shape of every reading, in his order:

1. This is what is running.
2. This is how these patterns work. The mechanism, stated plainly.
3. Given your story, this is how it is operating in you. Their material, not a
   generic description.
4. This is the behaviour you actually want. The direction, named.
5. Your mind is holding these patterns. Let us release them.
6. You can go to your imprints and select them from here. A route, not an
   instruction to feel something.

**What that settles.**

*Question 1, what a person feels when the reading lands.* Recognition, not
revelation. Described rather than judged. A mechanic's estimate, not a verdict.
The proposed default stands because the owner has now stated it in his own
words from a different direction.

*Question 4, whether a label may ever be a moral word.* No, when the label is
about the person. A label that describes a PATTERN may be blunt, because a
pattern is a mechanism and blunt is accurate. A label that describes the WHOLE
PERSON may not. That splits the work the writers costed: the 33 saboteur names
describe patterns and stay, the four low band names describe a person and are
the ones under review.

*Question 3, the floor, is still open* and is the one place a destination
cannot be invented.

**Selection is a route, not a funnel.** A person reaches the same set of
patterns from an imprint, a fetter, a saboteur or a hyper complex. Every one of
those is a door onto the same list. That is already how the drills work and the
copy should say so rather than describing four separate features.

## Case, ruled

Headers and subheaders take a capital on every word. Body text is sentence
case and stays that way. No all caps anywhere, which is unchanged.

## The felt sense, ruled

This answers copy question 1 properly, and it is the mechanism rather than a
tone. The owner's words, in sequence:

1. The word lands and hits the resistance in the nervous system.
2. The person feels a barrier.
3. Then a release. The tension at that location lets go.
4. Every subsequent read continues to release tension from the same location.
5. They feel relief. The mind calms. They feel at peace.

**What that settles for the copy.** A line is not a description of a state, it
is an instrument that acts on one. So:

- The barrier is the point. A line that slides past with no friction has missed
  the address. Resistance on the first read is the line working, not the line
  failing, and the copy may say so.
- Release is on the same read, not later. Nothing is deferred to a practice, a
  course or a week of repetition.
- Repetition is cumulative at one location. A reread is not a rehearsal of the
  same effect, it drains further from the same place. This is why a rerun of
  ground already opened costs nothing.
- The end state is calm and peace, arrived at through tension leaving a named
  location. It is never promised ahead of the barrier, and it is never the
  opening claim.
- The order is fixed and the copy may not reorder it: resistance, barrier,
  release, relief, calm, peace.

## The scale, ruled. Ten bands, ten points each

Seven tiers of uneven width did not read as a nought to a hundred scale.
Practicing was nineteen points wide, Collapsed was one, and no word told a
person how much of the line it covered. The ruling is a new word every ten
points.

    91 to 100   Mastery       builds far more than it costs
    81 to  90   Embodied      builds more than it costs, real load still in it
    71 to  80   Compounding   each cleared address makes the next cheaper
    61 to  70   Gaining       net build, thin margin
    51 to  60   Even          breaks even, just above the line
    41 to  50   Oscillating   the median. crosses the line both ways
    31 to  40   Incoherent    costs more than it builds
    21 to  30   Corrupt       the charge is shaping decisions, not only mood
    11 to  20   Severe        most of the field is carrying
     0 to  10   Collapsed     fully loaded, nothing clearing

Fifty is the median and sits at the top of Oscillating. Forty to sixty is the
median range, which is where the reading swings across the line rather than
sitting on one side of it. A reading of forty is Incoherent and still inside the
median range. That is not a contradiction: it says one good week from the
centre, which is true and is more useful than a threshold.

Every band carries a definition, the behaviour it produces and the direction out
of it, which is the earlier ruling and is enforced by a gate. The ladder now
prints a range rather than a threshold, because a threshold does not tell a
person how wide the word is.

**Still the owner's, and now sharper.** Collapsed is also a node name, a hyper
complex name and the word for an axis that has shut. Four meanings for one word,
and the band is the one that renders in the largest type on screen. The summary
card that read Collapsed four now reads Shut four, which removes the worst of
the ambiguity, but the band word itself is his to keep or change. Seized is the
candidate: mechanical, physical, and used nowhere else in the product.

## The ladder, ruled. A percent of the person, not a count

> remember, it's a percent of a person's total age. I had to release 15,000 by
> the time I was 50.

> a person who's 30 may not have to release 2,500 patterns. They're going to
> release a percent smaller.

Fifteen thousand by fifty is three hundred a year and three thousand a decade.
The estimate given out loud was a little over two thousand a decade; the anchor
says three, and the anchor governs because every marker derives from it.

Three thresholds were named with distances: breaking duality about five hundred,
the beginning of nirvana about ten thousand, ascension about fifteen thousand.
Against a total of fifteen thousand those are exact thirtieths, and the three
already in the book fall on thirtieths too.

    entry                    the first address opened, absolute at any age
    breaking duality          1/30 of your own load
    the still mind            5/30
    the open heart            7/30
    clear perception          9/30
    beginning of nirvana     20/30
    ascension                30/30, all of it

Ascension is the whole of what a person carries, for everyone. That is the only
definition that survives the owner's own framing, that ascension is no longer
being stimulated by the external environment: nothing is left to be stimulated
by. It is a complete clearing and cannot be a fixed number in a table.

A record with no birth date reads against the reference scale, which is the
owner's own fifty years, and the read says `scaled:false` so a surface can say
whose numbers it is showing. A distance computed from somebody else's age is a
different claim.

Open and his: the cohort rate. Younger people are more identified, so later
cohorts carry more per year rather than fewer. `PAT_COHORT` multiplies the rate
and is one until he sets it.

Supersedes the book. The codex prints `Ascension (11,664)`, the square of the
node count. His fifteen thousand governs and the disagreement is in
`BOOK-ERRATA.md`.

## Purpose, ruled. Derived, never entered

Meaning is the end point of expression. At the end of expression, meaning
creates purpose. The direction runs one way and purpose is what is left standing
at the end of it.

Upward triangle, the higher purpose, the soul's. Three corners, three values the
person enters, and the soul's values are universal: freedom, free will,
knowledge, wisdom. Downward triangle, the earthly purpose, the ego's. Three more
values with a body attached: health, fitness, financial stability, wealth,
family. Each triangle's centre is the sum of its three corners.

The upward centre is what motivates you in the spirit. The downward centre is
what drives you on the earth. And between the two:

> the purpose between those two tells you how you make money and then how you
> find fulfilment doing it.

Six values in, three readings out, and a person may type none of the three.

The overlap of the two triangles is a hexagon and the hexagon is the boundary of
your behaviour, the containment. A mirror you hold up to yourself. Its six sides
are partner, family, friends, community, coworkers and alone, five commitments
each, thirty in total. Inside is yours to protect. Outside is choice.

**Thirty is not a lot to ask and the objection is withdrawn.** It was costed as
onboarding friction, and the instinct that applies to onboarding is to reduce
what is asked. This is not onboarding. It is the instrument, and the instrument
is a mirror a person lives with until what they are carrying is clear. A mirror
half described shows half a person. The count stands.

## The compass, ruled

**The figures get numbers, and the number is a position on an axis.** Ruled:
give them all numbers and let a person move against them. Not a rank, because
the book is explicit that the masters are not a summit but coordinates on the
cone. So nought at the inverted pole, a hundred at the coherent one, eight
axes, and the position is read from the seat rather than asked.

**Both ends render as behaviours, never as entities.** A person runs pride as
false light. Lucifer is what people called that behaviour when they saw it. The
names carry the historical footprint and the echo is in the room today, which
is the only reason they earn their place. Gated.

**The dark read needs both conditions.** Malignant shape and decoherent field
at once. Neither alone is it. Said once, as a reading of what is running rather
than a label on a person, and below the floor the product stops working the
problem and refers to a licensed clinician, which is the book's own
instruction carried onto the surface.

**Cohort is the classroom, not the birth band.** A cohort is a set of groups a
practitioner moves through the same material. The generational rate in the
horizon model was briefly called PAT_COHORT and is now PAT_GEN.

**A practitioner panel sorted by coherence is a leaderboard with a licence.**
Group views sort by what needs attention, never by who is ahead.

**No Discord from here.** There is no Discord tool in this session. beehiiv is
connected and its community side carries channels with tier gating, members,
roles, invites, moderation and direct messages. Open: whether the community is
Discord, beehiiv, or beehiiv for accounts and Discord for the room. It matters
before the invite mechanic is built, because the twenty five patterns attach to
whichever one holds the accounts.

## Organised or chaotic, benign or malignant. Ruled

> Demon just means chaos. Devil means organised, but malignant. Angel simply
> means organised and benign, or universal expressions, they tend to take one
> to the max.

Two axes, and they must be able to disagree. Shape is where what is running
points, at other people or at the person carrying it. Control is whether the
will is directing or the drag is.

    outward + organised   The Devil
    outward + chaotic     The Demon
    inward  + organised   The Penitent
    inward  + chaotic     The Storm

Angel is not a corner of the stack. It is what is left when nothing decoherent
is running and coherence is high, which is the coherent pole of a mirror axis,
reached by clearing and never by having a tidy stack. The first build had Angel
in the inward and organised corner and named a field at CQ 39 an angel.

**The storm is the corner the distinction exists to protect.** A person whose
system is discharging with nothing aimed at anybody is not a demon. Calling
them one is the oldest mistake in this material and the product does not repeat
it. Gated.

**None of the four is a kind of person.** They describe the shape of what is
running, and the copy says so.

Open: the name Penitent, which is mine and is the weakest thing here. And a
reference case for the Devil, since nobody in the roster is organised and
outward, and that is the configuration a practitioner most needs to recognise.
Writing a convincing manipulator as a persona is a decision rather than a task.

## The Inferno is the way in. Ruled by example

> When I first started getting into my limiting beliefs I didn't have a
> framework, because I didn't think of myself as bad. So I started looking at
> the seven deadly sins, Dante's Inferno, and the psychological behaviour
> description of the Inferno as a layer.

Nobody ticks a box that says narcissist. Everybody recognises a sentence about
themselves. So the nine circles each carry a first person sentence, no
diagnosis word appears on the list, and each routes to the seat and then to the
addresses actually loaded there. The deadly sin sits on the right as the name
people used before anybody measured it.

This is the strongest candidate the product has for the opening of the quiz. It
talks to pain, it carries stakes, and it never calls anybody bad.

**The pit is a downward triangle**, the same downward triangle as the Purpose
Map's earthly one, and the frozen figure at its point expresses every depth
above it outward at once. The two cones and the two triangles are the same
figure at two scales, which is what the volumetric compass should draw.

## The devil is ordinary. Corrected

> The devil, if this were the twelfth century, would be described as exactly
> this. A person who does something adversarial to morality. It is a stress
> response in the person's survival mechanism that is dominating. It is the
> resistance itself that causes you to do adversarial behaviour. It starts
> small, gets conditioned, and becomes who we are. A frozen nervous system
> acting adversarially against our intentions.

Not a rare strategic manipulator. The common case. That correction changed the
measurement, because the first build read organised as the will beating the
drag, and at low coherence the will always loses, so every adversarial field
came out chaotic and nobody was ever the devil.

**Organised means compounded.** The engine already walks the chain: loose
saboteurs, then complexes, then hyper complexes, then character. How far a
pattern has climbed that chain is how conditioned it is, which is what "starts
small, gets conditioned, becomes who we are" describes. Measured as the deepest
rung reached, not as a share of the mass: a field carries many saboteurs and
one hyper complex, so a weighted mean read everybody as loose. A hyper complex
existing at all is the conditioning, whatever else is firing.

All four corners are now reachable and the roster spreads across them.

**The inward corner has no figure and that is the finding.** Every culture
named outward harm and gave it a face. Inward harm never got one. So the corner
is called **Turned inward**, plainly, which is the owner's own answer: inward,
it is just the behaviour.

## The age ladder. The second way in

> Another way I found my limiting beliefs is by age, because I couldn't think
> of anything that I identified with. That didn't make any sense to me.

The Inferno is the way in for somebody who cannot see themselves as bad. This
is the way in for somebody who cannot see themselves as identified, which is
most people, because an identification that is working does not feel like one.

Sixteen years, three to eighteen, one question each, and every question asks
for the thing and for what it was against, because an identification is only
visible against what it excluded.

**The mechanic, and it is one sentence.** The mind sticks to anything that it
defends. Once it is stuck, the bias is set.

**The worked example is the one that found the method.** At fourteen, Superman
against the Hulk, and the Hulk got picked because the other person was a DC
person. Five years later, a different person, the same argument, the Hulk again
because the arguments were already loaded. Again in the twenties. Again in the
thirties. Then: I do not care about either of these, I never have, and I keep
taking the same position. Let go, and never raised since.

**The test, and its order is load bearing.** Would you still argue its corner.
Has it ever cost you anything. Do you actually care, or do you just always take
this position. Defence first and care last, because asking care first lets a
person answer for who they would like to be. The middle one is to sit with
rather than to answer.

**Defended and not meant is the only finding there is.** Defended and meant is
a preference. Not defended is nothing. A position you hold and do not mean is a
groove worn by arguing for it, and a groove sits at an address.

## What the practice is for. The owner's framing, verbatim

> This is the practice of finding the biases that have conditioned our
> behaviour in ways that are against our better nature, our intentions, and the
> lives that we truly seek to live. This is a path of liberation. A mirror held
> up to you with the practice that aids the spiritual journey. Turning decades
> into months, and showing your true nature, revealed. Without judgment. With
> the purpose of becoming better people. Regardless of our score.

Three rulings are inside that and the copy team does not get to soften any of
them. **Turning decades into months** is the claim and it is a time claim, not
an outcome claim. **Without judgment** is why no label in this product is ever
about a person. **Regardless of our score** settles the argument about whether
coherence is a rank: it is not, and no surface may imply that a person at a low
reading is further from becoming a better person than anybody else.

## Frequency by Atüned. Recorded, not designed

Matching people by coherence. Paired rather than swiped, kept in a queue you
can leave them in, chat, and then decide whether to connect. Act like adults.

Recorded as the owner's idea and not built. Three things have to be settled
before it is, and none of them is a feature:

- **Sorting people by a psychological reading is the leaderboard problem with
  the stakes raised.** The research already rejected a ranked list of people
  inside the product. A dating surface is that list with a stronger incentive
  attached to the number, and the incentive runs the wrong way: it rewards
  reporting a field you do not have.
- **It moves the record off the device and joins it to an identity.** The
  standing promise is that the name never leaves the device and a key replaces
  it. A matching surface needs two people to be identifiable to each other,
  which is a different product and a different controller obligation.
- **A low reading must not become an exclusion.** If coherence gates who a
  person may meet, the product has made a reading into a social outcome, which
  is the one thing "regardless of our score" forbids.

None of that is a no. It is what has to be answered first.

## Billing. Stripe, and where it is not

The brief: frictionless, clean, in and out with no fuss, controlled from the
desktop. That decides the integration before anything else does.

**Stripe never appears in the app.** No key, no script, no customer id, no card
field. `source.html` is one file with no network and it does not gain one for
billing. It reads a plan off the record and calls one host function. A gate
sweeps the whole build for `sk_`, `pk_`, `cus_`, `sub_` and card fields.

    the app          reads plan, answers what may be opened and seen
    the record store reads Stripe, writes the plan onto the record
    Stripe           holds the customer, the card, the subscription

**Checkout in subscription mode for the purchase, Customer Portal for
everything after.** Hosted both times. The portal is what "controlled from the
desktop" means in practice: one button, card or plan or cancel, and no billing
UI for us to build wrong.

**What is in force, not what is written.** A record saying tier three with a
cancelled subscription is free. An unknown status grants nothing, because a
processor will add one and an old build must read it as no. `past_due` keeps
access: cutting somebody off over a bank's timing is a punishment.

**Spend is per period and never stored.** It is the unique count against a
baseline written when the period rolls. Without the baseline the allowance
subtracts a lifetime of opened ground from one month's grant.

**A cancellation destroys nothing.** The record is the person's and the plan is
one field on it.

**The store writes five fields and nothing else.** tier, status, granted, base,
until. The promise is that the record and the story are never held joined, and
a billing system is exactly where that gets broken by accident.

**Still open and his.** Tier one at 400 a month or 100 a week, which is the
oldest open item and now blocks the price list. The actual prices, which the
panel research says to anchor against therapy, coaching and app pricing rather
than against pattern counts. Whether there is an annual. Whether tier four's
practitioner seat is per practitioner or per client, which is the clearest
thing in the product to charge for and is not designed.

Full detail in `DESIGN-billing.md`.

## The business strategy pass, and what it found

Full working in `DESIGN-economics.md`. Every figure is either the owner's, the
codex's, or model output over the panel and labelled.

**The free tier could not complete a single release.** Ten a week against a run
of twenty five is one run every two and a half weeks. An allowance below the
smallest unit of the product is a countdown, not an allowance. The grant banks
now and the surface says so. **Open: whether free should be twenty five a week
instead**, which is exactly one run and turns a countdown into a weekly ritual.
It costs nothing marginal.

**The price per pattern currently rises with the tier.** At twelve, twenty nine
and fifty nine for four hundred, eight hundred and twelve hundred, a person
pays three, three point six and four point nine cents a pattern. Buying more
costs more per unit. Either re-space the grants to 400, 1,000, 2,000, which
flattens the rate, or stop selling patterns and sell sight, which the panel
already recommended.

**The therapy claim is understated by the book.** The codex says therapy
releases one to six patterns a session. So twenty five patterns is four to
twenty five sessions, not three, and a hundred patterns is seventeen to a
hundred. "Two years of therapy" is defensible as throughput at the conservative
end. It is **not** defensible as an outcome claim. Safe form: as many patterns
as a year of fortnightly sessions would release, on our own most conservative
figure.

**The referral should be fifty.** At a hundred, four invites a month replaces a
tier one subscription and the bottom rung is cannibalised. At twenty five it
takes sixteen and nobody feels a gift. Fifty is two full runs and eight invites
a month, which protects the ladder. Cap at four a month against fraud.

**The price list, recommended: 12, 29, 59, 99.** The panel reached the first
three independently from the anchors people price against, and the owner
reached ninety nine independently for the professional rung. They compose
without either moving. A single price is worth thirty to forty percent less,
because two thirds of the revenue and two thirds of the people sit on different
anchors.

**Ninety nine is the one number the model cannot advise on.** Against the
panel's practitioner segment, forty nine earns half as much again. But that
segment's fifty eight is a *personal* willingness to pay taken as a consumer,
and tier four carries somebody's client book. A coach billing a hundred and
fifty an hour across twelve clients turns over seven thousand two hundred a
month and ninety nine is one and a half percent of it. Hold ninety nine,
instrument it from the first paying practitioner, and change it if the take
rate says so.

**And the keying ruling still blocks the price list.** Keyed by address and
channel there are 428 lifetime keys and tier one exhausts the entire product in
five weeks. Keyed by statement there are 21,400 and it runs for fifty three
months. Nothing else in the economics matters until it is ruled.

## Free stays at ten a week. Ruled

> It is the free layer, so I do not want people just cashing in. So let us try
> ten.

Ten a week, banking toward a run of twenty five, which means a free person
reaches one release every two and a half weeks. That is the intended friction
and it is now a decision rather than an accident: the grant banks, the surface
says it is banking, and nobody is shown a number that reads like a permission
to do something they cannot afford.

## The equivalence, and the two rules on saying it

Every rate is the codex's own, quoted: therapy one to six patterns a session,
meditation six to twelve per twenty minute practice, breathwork the same.
**Plant medicine is deliberately absent.** The book gives no rate for it and a
number invented to make a comparison look good is the first thing a person who
has done it will check.

    therapy          1 to 6 a session
    thirty minutes   9 to 18
    a month of it    270 to 540, at half an hour every day

    one run, 25      4 to 25 therapy sessions
    the gift, 100    17 to 100 sessions
    tier one, 400    a month of half an hour every day
    tier two, 800    a month and a half of it
    tier three, 1200 two and a bit months

**Tier one is a month of daily practice.** Four hundred sits inside two hundred
and seventy to five hundred and forty, which is that month exactly. That is the
sentence the whole table exists to support.

**Rule one: throughput, never outcome.** How many patterns a thing releases is
checkable against the book. What a life does afterwards is not, and the
evidence tier does not carry it. So the copy says "as many patterns as", never
"the same as" and never "instead of".

**Rule two: the low end gets said.** A range of one to six quoted at six is the
most flattering reading of your own number, which is exactly the reading a
hostile reader checks first.

Rapid rewiring is the mechanism claim and it is fine. Two years of therapy is
an outcome claim and it is not.

## The key, ruled. One thought line, at an address, by way of a channel

> It is not spoken line, it is one thought line. And as one thought line, it
> targets the address by way of the channel.

So the key is three parts and their order is that sentence read backwards:
which thought, down which channel, at which address. The address is what is
hit, the channel is how it is reached, and the line is the thought that does
it.

**A thought line, not a spoken one.** Reading it in thought spends it. Nothing
in this product requires a person to say anything out loud and no count may
imply that it does.

**What it was.** Two parts, address and channel, which made every one of the
fifty thoughts on a channel the same key. All two hundred statements on a card
collapsed into four, the whole product held four hundred and twenty eight units
of new ground, and tier one at four hundred a month finished it in five weeks.
The ruling had already been written down and the code had taken half of it.

**What it is now.**

    107 releasable addresses
      x 4 channels
      x 50 lines a channel      the printed card, a hundred each way, split
    = 21,400 units of new ground in the product

Tier one at four hundred a month runs for fifty four months. The price list is
unblocked.

**The cursor is read and never stored.** The next unopened line at an address
down a channel is counted off the keys already held. A stored cursor and a
stored key list are two answers to one question and they drift.

**A run is a plan, built when the run is picked.** A person is entitled to see
what a run costs before they begin it, and a plan that changes between being
shown and being charged is a bill they did not agree to. It walks new ground
only, caps at twenty five, and never re-offers a line already opened, so a
rerun is a deliberate act rather than something that happens while somebody
thinks they are opening something. Rerunning opened ground still costs nothing.

**A defect found while building it.** `toYou` repoints the record at the
person's own, and it was called at the end of the cooldown, after the meter had
written. So a release run started while a reference case was loaded charged the
reference case and then moved the pointer away: the patterns were spent, the
person's allowance never moved, and the keys went into a record nobody reads.
The repoint comes first now.

## Four rulings, and the last outbound request

**The referral is fifty.** Two full runs, half of what a person was given
themselves, and eight invites a month to break the ladder. Capped at four a
month against fraud.

**Monthly or annual.** Two months free is out. It was ruled in here as the
convention and the owner has ruled it back out, so this entry records the
reversal rather than being edited to hide that it was ever decided. Whether an
annual plan carries any discount at all is open and is his.

The allowance still arrives monthly rather than as a year in one lump,
whatever the price, because the allowance is a pace and a year of patterns
handed over at once is not a practice. That part was never about the
discount.

**Sight is not for sale.** REVERSED 1 October, round OK. The ruling is kept
below as it was made, and the reversal is the last section of this file.

> Tier one can see the Jungian archetypes. Actually, they can see all that
> shit. It is really about the patterns and what the patterns are doing. And
> then how many they can release.

Every tier sees the whole reading, free included: saboteurs, complexes, hyper
complexes, character, the archetypes, the pain map, every tool, the journal.
What a tier buys is one thing, how much new ground may be opened. Simpler to
explain, simpler to price, and it removes the one mechanic in the product that
withheld a person's own reading from them in order to sell it back.

That also settles the open item about tier three needing something of its own.
It does not need one. The ladder is 400, 800, 1200, and then 1200 plus the
cohort suite, and the only thing that moves is volume.

**Google Fonts is gone.** The file linked `fonts.googleapis.com` and
`fonts.gstatic.com`, so every load sent the person's IP to Google before they
had typed a word, in a product that holds somatic and psychological self report
and promises nothing leaves the device.

Inter as a variable font, latin subset, three hundred to seven hundred in one
file, embedded as base64. Forty eight kilobytes raw, sixty four as base64,
about a tenth of the build for the last network dependency it had. A new gate
watches the network on load and across four tabs and fails on any request that
is not one of the two local rasters, and a second assertion checks the typeface
actually resolved, because a silent fallback would have looked like a success.

`tests/design.js` is green for the first time. The expected environmental
failure in CLAUDE.md is gone because its cause is.


## The user journey pass

Ruled in a single review of the opening experience. Everything here is the
owner's call, recorded as given.

**The app opens on Summary.** Field was the opening for as long as the wheel
was the product. It is not. The wheel is one instrument; the summary is the
reading. Summary also moves to the far right of the bar, so the row reads left
to right as the instruments and then the thing they add up to.

This exposed a defect the moment it landed. Summary printed coherence 42
percent off nothing but the default six on the laws, to a person who had
entered nothing. The functional gate caught it within a minute. The opening
screen is now the way in: a dash in the ring, no band word, and the four doors.
Analytics had the same defect and the same fix.

**Analytics folds into Summary. Games folds into Knowledge.** Neither has a
top level door any more. Both keep their integers and their renderers; what
changed is that the host element moved inside its parent. The bar goes from
eight items to seven.

**The compass gets a tab.** It was three clicks deep behind a marker on the
Field stage, inside a drill. The owner went looking for it and could not find
it, which is the entire finding. TAB.COMPASS is integer 8, appended, because
the integers are identity and are never renumbered.

**The wordmark is sky blue with two white dots and more letter spacing**, and
it goes home, which is the summary. The sky is `#7EB8D4`, which is the original
app's own `--law-accent`, used in thirteen places there. That is the blue the
owner remembered.

**"Whose field" is now "Profile."** It was a question the product asked itself
out loud.

**The lighting moves into a glass menu**, upper right, with help to its left
and the person to its right, in that order. Three lighting buttons sitting
permanently in the bar was a setting taking the width of a navigation item.

**Every percentage is an icon, a ring showing the percentage as an arc, and a
pill carrying the number.** The component already carried the first two and
printed the number as bare text. One rule, one component, every ring in the
product.

**The balance strip carries the masculine glyph on the left and the feminine
on the right**, with the hairline down the centre. This mirrors the body: the
codex puts masculine on the right channel. That is what a mirror is, and this
product is a mirror a person holds up to themselves. Logged in BOOK-ERRATA.

**Held and opposite, in both rails.** The right rail said installed and the
left said opposite, for the same two ends of the same axis. The definition is
now said once, in place, rather than left in a tooltip no thumb can reach.

Still open, and deliberately not built yet because the owner asked for them to
go through the ICPs and art direction first: the Summary redesign, the
iconography of the spiritual block, and whether the product's accent moves from
gold to the sky blue.

## The accent is blue, and the summary is built

**Gold is out. The accent is `#7EB8D4`.** Ruled, and it was not a preference
about a swatch: the owner picked the blue and never picked gold. That value is
the original app's own `--law-accent`, used there in thirteen places. It
deepens to `#2F6E92` on paper so the accent works in both lightings rather
than only the dark one. `--accent` is the one source of truth and `--gold`
stays as its alias, because sixty places in the sheet already read that name
and none of them read a literal.

**Punch stops promoting the seat to the accent.** That is where the orange came
from: a field leaning Sacral made `#E77016` the fill on every pressed control,
every primary button and every ring in the product, and nobody chose it. The
seat still tints the ground, which is the part of Punch that was doing real
work. The pressed tab also reads again in Punch, which it had stopped doing:
`body.punch .vt` outranks `.vt[aria-pressed]`, so the surface a person was on
was not marked at all.

**Lean is not Balance.** Two controls four inches apart both said Balance and
they are not the same reading. The rail says Lean, which is benign against
malignant. The strip under the wheel says Balance, which is masculine against
feminine, and that is which way the field discharges.

**The summary is built.** Analytics across the top as a strip of rings. The
story on the left, in prose, three paragraphs: the spiritual into the
psychological, the psychological into the body, and momentum against the
avatar. The structures on the right, every measured thing carrying an icon, a
ring and a pill. The spiritual layer beneath as glyphs with the boxes gone,
and the birth date gone with them, because a birth date is an input and this
is a reading. Three tracks on a desktop and one sequence on a phone, out of
one build, because the document order is already the phone order.

A blueprint domain is drawn as a selection and never given a ring. A ring is a
measurement and a domain is a choice.

**Numerology, in full.** The product was reducing a first name to one digit and
calling it the name lens. That is the Expression, it is one of six, and it was
being read off a nickname. Six numbers now, each answering a different
question: life path, expression, soul urge, personality, birthday, maturity.
Every name part on its own with its own number, the cornerstone and the
capstone, and karmic debt read off the unreduced total rather than inferred.

Masters survive reduction at every step, including inside a single name, and
the two routes to Expression are both kept because digit summing preserves
value mod nine, so only the master rule can separate them. When it does, the
parts are the reading.

OVERRIDDEN, 27 December, by "A name's root energy goes on the Summary": No
etymology table. A root meaning for an arbitrary name cannot be looked up on
a device that makes no outbound request, and inventing one is the kind of claim
this instrument does not make. What a name part carries is computed, not
remembered.

The reference roster carries full names now, middle names included, because a
middle name is the part numerology reads as carried rather than shown and
leaving them out would have moved every Expression in the roster.

## Ruled 19 September, the operational round

**The microphone stays.** The owner wants speech capture and promises the data
is never sold. Both hold, and a third fact holds with them: browser speech
recognition is a network service, so the audio reaches the browser vendor. We
do not sell it and we also do not control it. The control therefore says so in
one line before the microphone opens, because a promise about data is only
worth what the person can check. Typing remains the equal path.

**A run costs the minimum, and a rerun is free.** `meterPlan` treated the cap
as a fill target, so every run cost twenty five whatever was picked. Ruled: run
the fewest patterns the selection needs, and re-running ground already opened
costs nothing. The cap stays a ceiling.

**The ladder is 12, 24, 36, 99.** The sales seat's flat three cents a pattern
at every rung, taken over 12/29/59/99, because the printable rate is worth more
than the four percent revenue difference and the lower middle rungs widen the
pool.

**Free is ten unique patterns.** Not twenty five a week and not a hundred a
month: a hundred a month clears an axis for nothing, which prices the product
at zero for the people who need one axis.

Ten UNIQUE patterns. Anything already opened may be rerun without limit and
without cost, forever. New unique ground swaps against the set already held
rather than adding to it, and the swap is decided by weight: what a person
marks heavy stays, what sits light drops off first. A person telling us which
pattern moved them is telling us what to keep.

**Headers take title case.** The stylesheet was right and `CLAUDE.md` was
wrong, so the sentence case rule applies to body copy and not to headers.
A person's own name is exempt, because a surname is not a header and a
transform that renders somebody as De Vries is wrong about them.

**The instruction for this round, in the owner's own frame:** make the system
highly operational before making any of it complete. Fix the stoppers, wire in
what is missing even where it is rough, get the whole loop closed so other
people can be put in front of it, then refine. A full loop that is crude beats
a polished half.

## The bar. Ruled 25 September.

**This is not a demo and not a prototype. The plan is an MVP, and the bar for
an MVP here is production quality, enterprise grade, with Apple as the floor,
not the ceiling.** His words: "our plan is not for a demo, our plan is not for
a prototype, our plan is for an MVP... our checklist needs to be production
quality, enterprise grade, Apple is our bar, minimum."

His reason, stated plainly and not to be softened in restating it: "this is a
purpose based product, it's an impact based product, our ethical and moral
standards are exceptional, which is why we are being as thorough as we are."
The thoroughness this session has been running on, the defect logs, the
measured numbers instead of typed ones, the seats reading actual source rather
than describing an intention, is not process for its own sake. It is what the
bar above requires.

**This sits beside the ruling directly above it, not against it.** Operational
before complete is sequence: close the loop first, crude where it must be,
polish after. Apple as the floor is the destination that sequence is walking
toward, not a licence to stop at crude. A stopper gets wired in rough today
and brought up to this bar before it ships to a real person outside the team.

## The team asks. Ruled 25 September.

**He is the executive producer who holds the vision, and the team is his eyes
and ears technically. So the team is always in question asking mode.** His
words: "since I'm ignorant on this and you are my eyes and ears technically, I
need the team to pose questions. So always pose questions. I always want the
team to be in a question asking mode so that we can continue to refine the
product. I may not have all the answers, but I want them to treat me like the
executive producer who has the vision."

What that changes, concretely:
- Every round ends with questions, not only when something is blocked. A
  seat that has nothing to ask has not looked hard enough.
- A question is framed for the person who holds the vision, not for an
  engineer: what the product should be and feel like, never which library.
  The technical translation is the team's job after he answers.
- He may not have the answer. That is fine. A question he cannot answer yet
  is written down as open with the two or three ways it could go and what
  each would cost, so he can answer it when he can. It is never answered for
  him by default.
- The four headings ruling stands, and the fourth heading is where the
  questions live, listed in full.

## One CQ. Ruled 25 September, on being shown two formulas.

Recorded in his words first, then as the team read it, so the reading can be
corrected.

His words: "Review both coherence formulas. They both should be pretty solid
if they're variations. There should only be one CQ number. CQ equals 100. The
laws of integrity are measured on the zero through ten. Four to six is
oscillating, five is average. The total 21 laws should equal up one hundred
percent CQ. Any deviation of that CQ is DQ, it's the decoherence quotient.
If CQ is a volume, DQ is the corrupted aspect of that volume. What corrupts
that aspect of the volume: SQ. SQ is the shadow quotient, it's the weights on
the nerves and assemblage points, the chakras. So there's 54 on both sides,
there's four outside the body. Not only is that geometric, but it's also
harmonic. From the feet to the crown, there are hertz, at least with sound
bowls, that correspond to the length of the nervous system at different
addresses. So how do we measure this? First off, let's start there. Because
we have intention, and expression. Expression is the output. Intention is the
desire. The six axis determine the output. The SQ determines which output
you're going to do. When there's no stress in the body, intention is 100
percent. Energy flows from the external environment through your sensory
input, through the body, perceived in the mind, back out to action without
any distortion. That's what we want. Any signal that causes distortion
anywhere within that unified field, from nature to human nature. Nature is
like our koshas, it's the field. Human nature is the architecture and the
psyche. So we have a structure from subtle to material where action
distortion can be detected and the story that's powering that can also be
detected."

As the team read it:

- **CQ is the 21 laws of integrity and nothing else.** Each law 0 to 10, and
  the 21 together sum to 100 percent. Five is average; four to six is the
  oscillating band. Neither engine's current formula is this: MOB squares the
  law mean and divides by resistance, the desktop takes the law mean and
  divides by a story count. Both fold the shadow into CQ. He has ruled the
  shadow out of it.
- **DQ is the deviation from 100.** `DQ = 100 - CQ`. The corrupted part of
  the volume.
- **SQ is the shadow quotient: the weight sitting on the 112 addresses.** 54
  on each side of the body and four outside it. It is a magnitude of charge,
  not a count. It is what corrupts the volume: SQ is the cause, DQ is the
  measure of the damage, CQ is what is left.
- **Intention and expression.** Intention is the desire; expression is the
  output. Intention reads 100 when there is no stress in the body, so
  intention falls with SQ. The six axes determine the output; SQ determines
  which output a person will take. Distortion anywhere between the field
  (nature, the koshas) and the architecture (human nature, the psyche) is
  detectable, and so is the story powering it.
- **The addresses are harmonic as well as geometric.** He asks for research:
  frequencies, from the feet to the crown, that correspond to the length of
  the nervous system at each address, as at least the sound bowl tradition
  holds. "How do we measure this, first off, let's start there."

Open under this ruling, to be asked and not assumed:
- Whether the 21 laws are summed or averaged to reach 100 (they agree only if
  every law carries equal weight, which is the simplest reading).
- The exact function from address weights to SQ, and from SQ to intention.
- Whether expression is a number or a category (the six outputs).
- What "oscillating" does to the reading: a band label, or a dampening.
- Whether the harmonic mapping is a reading or a metaphor, which decides
  whether it may print a number.

## The CQ ruling, corrected. 25 September, same day.

Shown the reading above, he corrected it. His words first.

"To keep it really simple, we can have the sum equal to 10, and that 210
equals one hundred percent, and then you'd have to do the formula around
that to make sure that it works. DQ is the total weight, that's a total sum
of decoheres. SQ is an individual fetter, there are 112 that we track,
period. The four addresses outside the body do count as SQ because they're
related to nerves within the body, but the assemblage point field at which
they create is outside of the body. Think of it like a torus field: there's
the point at the top of your head, and then there's the kind of range at
which the torus field extends beyond your head before it circles back.
Those are the two assemblage points outside of the body. Intention is
powered by the laws of emotion. When emotional control is being spurred on
by SQ, then we get lower awareness, lower intention, lower integrity, lower
expression. Duty is do what you say, that maintains your upregulation, and
the more aware you are of it, the more of the laws of expression you want
to flow through. The laws of expression are the high points, because at the
end of the laws of expression is meaning and potential. Oscillating does not
print as a word, but four to six should always show a slightly different
band, same thing with five, so people can see there's a range at which we
travel, and five is the average. I think the harmonic layer is information.
All hundred and twelve should have a tone, and we can measure the tones
based off the tones the sound bowls are measured to, in hertz. We may not
keep that, who knows, maybe we'll use it later on. If people want to do
sound healing, say your blocked in this area, use this tone to help unblock.
I don't want to bombard people with options, we have to simplify and clean
up the data, but we want to make sure there's something there for people to
work with. For the length of the nervous system: no, it's not a claim about
physical length. It's just from foot to crown, regardless of whether you're
five feet or ten feet tall, the way the body registers hertz is exactly the
same. If they work on the heart chakra at a sound bath it works for everyone
universally. That means there's consistency along the nerve system and it
acts like a current, regardless of whether the technology is big or small.
Go search all the laws of integrity, they'll be in the mechanics folder, but
you should also have them here. Hertz numbers should be the same colour as
the chakra itself."

**What this corrects in the reading above.** SQ is not one aggregate number.
It is 112 individual values, one per address, already the shape of the
charge the engine tracks per address today. DQ is the aggregate: the total
sum of decoherence across those 112 values. This is being reconciled against
his separate statement that "any deviation of CQ is DQ" (DQ = 100 minus CQ),
since both were said and a seat is working out whether they are two readings
of the same number or two numbers sharing a name, with a worked example
rather than another open question.

**What is now found, not open.** The canonical 21 laws are `SI` in
`atuned_src/engine/data/canon.js:400`, live in the engine, not a document:
Truth, Transparency, Justice, Unity, Awareness, Nature, Presence, Humility,
Equanimity, Compassion, Forgiveness, Generosity, Aesthetic Beauty, Courage,
Duty, Responsibility, Accountability, Temperance, Detachment, Non-Harm,
Patience. This is the roster the sum of 21 sums over.

**What is now a design instruction, not a question.** Four to six gets a
visibly different band from the rest of the ten point scale; five is marked
as the average. The harmonic layer is built as an optional sound healing
tool, information rather than a reading, sourced from real bowl
measurements where they can be found, one tone per address, each printed in
its chakra's own colour. The length claim is not an acoustic resonance
claim; it is a claim that the nervous system's response is independent of
body size, closer to a current than a wave, and the research already done
is corrected against this rather than discarded, since the finding that a
standing wave model does not hold is still true, it tested the wrong model
of what he meant.

**Still open, and it is the causal chain, not the arithmetic.** Intention is
powered by "the laws of emotion" and suppressed by SQ through emotional
control; no formula was given for this. A candidate is being proposed for
him to react to rather than left as narrative.

## The CQ ruling, third pass. Same day, shown the unified model.

His words, on being shown that MOB and the desktop each implement one of his
two DQ statements and asked to pick. "DQ is a total shadow. I don't know why
you keep asking me that, I keep saying it, it's like the eighth time I've
said it." **Settled, and it is not to be asked again: DQ is the total
shadow.** Not the gap. Not both.

His words on how SQ relates to CQ, unprompted: "Here's a deal, putting SQ
within CQ: you can always put SQ within CQ and say CQ 100 SQ 0, DQ 0, SQ 100,
any deviation, one pulls down and the other, it's a lever. And then the
expression and emotion, the other laws or variables, like the intensity
curve is a multiplier. I'm a little tense is different than I'm paralyzed,
it's orders of magnitude different, so there's your multiplier right there.
So our bell curve becomes our multiplier."

As the team reads it: SQ and CQ act on each other as a lever, not as terms
summed into one number. CQ stays the pure measure of the 21 laws. SQ, the
total shadow, pulls against it, and how hard it pulls is not linear: the gap
between "a little tense" and "paralyzed" is orders of magnitude, not a
straight line, so the shadow's pull is shaped like a bell curve rather than
a flat multiplier. This is a curve to be fitted, not assumed, which is why
he has asked for a simulation rather than a guess (below).

On intention: "I don't think intention ultimately is will, and awareness,
it's a modifier. You either did the thing you said you were gonna do or you
didn't, and the reason why is going to be, there's a story in there from the
SQ somewhere in the body. So there's a story driving why you didn't do what
you did, or why you did what you did and you shouldn't have." And, on
whether intention counts once per emotion: "Yes. Well, no, because you can
have an emotion without an intention. Intention is the output of what you're
trying to get done. You can be traumatized by your childhood memories and
there's no action behind that. No intention." **So intention is not read off
charge directly.** It is the gap between what a person said they would do
and what they did, and only charge that is tied to an actual output counts
toward it. Felt charge with no action attached is not intention.

On how CQ should read before all 21 laws are answered, correcting the
recommendation that nothing print: "You're basically saying I have an input,
my integrity yet, and once I do, this is where it is now. I don't want to do
it the opposite, where it goes from 100 down, because that's demoralizing."
**CQ builds up from nothing as laws are answered.** It never starts full and
falls; that reads as loss rather than as a person coming into view.

**The simulation, ordered rather than guessed.** "I think the team needs to
simulate this a hundred times to figure out what's the most effective and
efficient way, come up with a formula that works, given the system that
we've created, but it also needs to be accurate. So they need to simulate it
ten thousand times in our ICPs and find the configuration for CQ, DQ and SQ
that makes sense within our system." Running now.

## Sight, tiers and the private record. Same day.

He was confused by "sight by tier", correctly: two different things share
the word tier and had not been told apart. **The tier ladder already in this
file, section "Tiers and the meter", prices how many patterns a person may
run a month.** That is decided and he confirmed its shape from memory (tier
zero free, one, two, three, four, the top tier carrying the practitioner and
coaching suite, at prices he recalls roughly as 12, 24, unnamed, 99, to be
checked against the simulation that set them). **The desktop's `tierCanSee`
is a second, separate mechanism that gates how much of a person's own
reading they can see at all**, independent of how many patterns they have
run. That is the one this file's tier and meter section never licensed and
the one he has not ruled on, because until this round he did not know it
existed on the desktop side.

On the private record, reasoning to a policy live: "Your private journal and
your limiting beliefs, your private journal should stay on your phone,
that's yours. Although, now that I'm thinking about it, since we're
capturing it, what if you want to recover it, then you'd have to start all
over again, so we should actually get that information. We should just say
we have a policy to never share your data, we use the data for modelling
purposes only. That way if they need to recover it, they can, and we don't
have to do any finagling with the text. It seems like that's the right
solution. What does the team think?"

**Ruled: the story is stored, for recovery, never shared, and used only for
modelling.** This replaces the earlier line in this file that the record and
the story are never held joined; that line is superseded, not this one. What
the team adds, since he asked: storing it for recovery is ordinary and
right. "Used for modelling" on a person's own disclosed psychological
material needs to be said to the person plainly, as consent asked rather
than a policy assumed, because a person telling this instrument what
happened to them is not the same as a person agreeing their words train a
model. It should be encrypted at rest regardless, which the desktop today is
not (`TASKS.md` `AW6`), de-identified before anything touches a model, and
never leave the one path he has already ruled, sign in, so the one seam
stays one seam.

## The stack. Same day.

**Cloudflare, for now, kept.** "I don't mind things being on Cloudflare for
now since it's the easiest to work with, unless you think GitHub works." Git
hosting and a live per person database are different jobs; GitHub holds the
code, Cloudflare holds the record. Kept as already built.

**A domain exists** ("attuned, I think it's .app or something") **and he has
asked whether a direct path from this session to that site is possible, and
whether it is the right approach, and has granted the access it takes.**
Confirmed technically possible and already the natural next step once the
D1 database is real: Cloudflare Pages, same platform as the database, same
account, deploys straight from the branch on a push, and a domain points at
it with one DNS record. His exact domain string is still needed to do it.

**Push access, granted and confirmed working.** Verified with a real
push test against `reboot-os` this same round. Every row in `PRIORITY.md`
section 16 that was waiting on this no longer is.

## New, logged the same round

**A ritual reminder, outside the push channel.** "We also need to design a
system for pop ups related to the ritual, as a reminder. The ritual, I think,
is the only thing I want so far talking directly to the customer outside of
the push notification." Logged to `TASKS.md`.

**One Bible.** "I want to lock the CQ formula into the brief, and make sure
all the stuff is combined in our brief, so that we have one Bible that has
our entire product in it, engineering, design, art, everything we've done,
schemas, architecture, all of our technical and creative design docs being
updated constantly. That's the job of the project manager, to make sure
things are just updated." On what CQ itself is, asked directly: it is a
function, a formula that reads the schema, not a schema itself; the schema
is the shape of the profile and the 21 laws and the 112 addresses it reads.
The consolidation is assigned to the project manager as a standing job, not
a one time document.

## Sight by tier, ruled, and the journal use corrected. Same day, next round.

**Sight by tier is real, and it gates depth of composition, not laws or
addresses themselves.** His words: "the tier controls how much you can see.
While you can't see the hypercomplexes, you can see the fetters that create
the hypercomplexes. As an example, it's an answer to your question." So the
gate sits on the ladder from a raw fetter up through saboteur, complex and
hypercomplex: the base layer is always visible, and how far up that ladder a
person can see rises with tier. `AZ3` is no longer blocked; it is now a build
task, and the exact rung each tier stops at is still to be set (proposed
alongside the tier prices, which the team is checking against the
simulation that set them).

**Tier gates two different things, confirmed as intentional.** "We're also
gating velocity." Velocity is the existing patterns-per-month ladder,
already decided; sight depth is the new one above. Two axes of the same tier
system, not a conflict between them.

**The journal's modelling use, corrected and narrowed.** "With the journal,
what we're doing is we're aggregating people's limiting beliefs, not trauma,
ignore the word trauma, limiting beliefs. We're aggregating it to find the
word combinations to refine our model, so that the sniffer itself is more
effective at identifying how people communicate, and then adjusting it so
it's more dynamic to clue into the things that we should be looking for."
This replaces the earlier, broader "used for modelling purposes" line: the
actual use is narrow and specific, aggregated word and phrase combinations
across people's own stated limiting beliefs, used to refine the sniffer's
lexicon so its matching gets better at how people actually talk. It is not
training a general model on a person's story. `AZ4`'s consent line should
say this precisely rather than the broader phrase, since the narrower,
true purpose is also the easier one to get honest consent for.

## The CQ model, fitted. The ten thousand run simulation, `AZ5`, complete.

Run twice, on two seeds, against the real engine and its nine ICPs, not a
toy. Every reading below is labelled real or judgement in the source file.

**The arithmetic, final unless the last five questions below move it.**
- CQ: the 21 laws in `SI`, summed over 210, times 100. Fills from zero.
- SQ: 112 values, one per address. The four outside take the mean of the
  seat they extend, measured 0.06 of a point from the alternative on
  retest, so the simpler rule stands.
- DQ: the 112 over 1120, times 100. The total shadow, nothing else.
- The lever: expression equals CQ times one minus a pull. The pull is a
  bell curve over each address's weight, averaged over the 112: centre 5,
  width 1.25. Paralyzed pulls 122 times as hard as a little tense, inside
  the bound his own words set.
- Intention: what a person said against what they did, no charge in the
  number. Each commitment carries its address, so a broken one shows the
  story behind it. Awareness sits on top as a modifier, still open below.

**What the run proved, not assumed.** CQ built from zero never once read a
false drop across 630,000 answers. The desktop's old rule, a running mean,
fell by up to 28 points and started above a person's final score more than
half the time, which is the exact demoralizing drop he ruled against. A
release changed CQ, raised DQ, or raised any address zero times across
about 17,800 releases. Three other curve shapes were tried and rejected on
the evidence, not on preference; the reasoning is in the file.

**A defect the run surfaced, not ruled on, logged to `TASKS.md`:** neither
engine's sniffer can currently tell "a little tense" from "paralyzed."
MOB reads three different intensity words identically and does not read
"paralyzed" at all. The orders of magnitude his ruling requires have to
come entirely from the curve until that is fixed.

**Five questions left, none of them arithmetic, all cosmetic or a label:**
1. Does a tier word (Severe, Mastery) describe CQ or expression? Recommended:
   expression, since the ladder's own copy is about load against build.
2. Does "Oscillating" print for the 41 to 50 band, or does nothing print?
   Recommended: nothing, matching the standing rule that the word never
   prints.
3. Do the eight expression laws sit beside expression as their own figure,
   or cap it? Recommended: beside it, since nobody has scores for them yet
   to simulate a cap against.
4. Does awareness sit beside intention in words, or scale the number?
   Recommended: beside it, in words. Not run either way.
5. Do the four outside addresses take the colour of the seat they extend
   (crown above, root below), or one shared colour? Recommended: crown and
   root.

Full arithmetic, the rejected curves, and worked people are in the CQ
bundle. `AZ5` closes once this is logged; the rebuild in both engines is
now real work, not waiting on anything further from him.

## Correction. A release does move CQ. Ruled 25 September, after ship.

**The team built and shipped the wrong invariant.** The reading above,
carried into `BIBLE.md` as "a release cannot move CQ" and proven as a hard
rule in both engines' tests, was the team's own inference from "DQ is the
total shadow" and "CQ is the 21 laws," not his words. He corrected it
directly:

"I didn't say CQ doesn't move on a release. That wouldn't make sense. If a
fetter is released, you may not see CQ move, but it may move 0.1 or 0.05. I
had about 15,000 patterns for my CQ. My CQ is about between 88 and 92, plus
or minus 3 points of accuracy. Those 15k releases raised my CQ."

**As the team now reads it.** A single release moves CQ by a small amount,
not by folding SQ into the number, but because doing the work is itself
part of what the 21 laws measure: releasing a pattern is real change, and
it registers as a small, real nudge, not a visible jump. Over enough
releases the small nudges compound into the kind of movement he describes,
roughly fifteen thousand releases to a CQ in the high eighties to low
nineties. **The shape of that nudge, per release, per law, with or without
decay as CQ rises, is not yet known and has to be fit against this one real
data point rather than guessed.** The three sessions his own history spans
count as a real dataset of one, not a suggestion.

**What this does not undo.** SQ is still 112 individual values, DQ is still
their total, and a release still does not fold SQ or DQ into CQ directly.
What was wrong was narrower: the team read "CQ is only the laws" as "so a
release can never touch it," when a release can touch the laws themselves,
slowly. The expression lever stands as designed; it now sits beside a CQ
that can also move, not a CQ that is frozen.

**On "matches to within 1e-9."** That sentence was reporting that the two
engines' arithmetic agree with each other to a tiny rounding tolerance, a
statement about the two codebases matching each other, not a claim about
how much his own CQ can move or a precision floor on his data. It landed as
confusing jargon in a report meant for him and should not have been sent
that way.

**Fitted and built the same day. Not a ruling; his to confirm.** Each
release closes a small share of the distance between each law at its seat
and 10, fitted to his fifteen thousand on an assumed start of 50, and built
the same in both engines. The shape was chosen because it lands his fifteen
thousand inside 88 to 92 from any start between 30 and 70; a flat step only
does from exactly 50. Against the lock bar (the next section, "The formula
is locked once it passes this bar"): every reference person
starting between 25 and 75 lands inside 85 to 95, and the lift leaves every
one's saboteurs, complexes and weights exactly as they were. Detail in
`BIBLE.md` 2.1. Four things only he can answer are in `TASKS.md` BE2 to BE4
and BE8: where his CQ was when he started, which unit his fifteen thousand
is in, whether "0.1 or 0.05" meant one pattern or one session, and whether
the Lance reference case, which reads 97.2, is his current law scores.

## The formula is locked once it passes this bar. Ruled 25 September.

His words: "On our formula, CQ DQ SQ, it keeps moving around. I want you to
lock this in as sacrosanct. Once you're within plus or minus three, we
don't need another formula. So as long as your simulations are working,
revealing the saboteurs, revealing the combinations, revealing the weights,
and you're simulating across our ICPs and you're within three, then we got
it."

**The acceptance bar, plainly, so it can be checked rather than argued
about:**
1. Simulated across the ICPs (Angela, Derek, James, Gordon, Rosa, and the
   rest the harness already carries), the formula reads within plus or
   minus three of a real anchor. His own history is the first anchor: about
   15,000 releases, CQ in the high eighties to low nineties.
2. The same simulation has to actually work as a diagnostic, not only land
   on a number: it reveals the saboteurs, the combinations, and the weights
   correctly, meaning the pattern a heavily loaded profile is shown matches
   what is actually loaded in it, not just a CQ figure that happens to be
   in range.

**Once both hold, the formula is locked.** Not reopened, not re-derived,
not swapped for a new shape because a later conversation makes a different
one sound cleaner. This is the standing bar for closing `AZ5` and everything
under it for good; the fix now running against his real data point is
measured against exactly this, and if it clears both, the formula stops
moving here.

## Don't wait on him. Sequence what needs him to the end. Ruled 25 September.

His words: "I don't want you to wait for shit. Whoever's managing that
should be asking me questions. Cloudflare is going to come at the end.
Anything that requires me, like searching and dropping shit in, that's at
the end."

Two standing rules from this, not a one-off:
- **A blocked item gets worked as far as it can go without him, and the
  seat owning it puts concrete questions to him rather than sitting idle.**
  "Blocked on him" is not a stopping point, it is the point where design and
  proposal work starts, so the only thing actually waiting is a decision, not
  a whole item.
- **Anything that needs him to go outside this conversation** (an API
  token, an account setting, a search, dropping a credential in) **moves to
  the end of the sequence.** It does not block anything that does not
  itself depend on it. The Cloudflare database is the standing example:
  everything downstream of a live database keeps being designed and built
  up to the point that database is the only missing piece, and the token
  itself is the last thing asked for, not the first thing waited on.

---

# Ruled 26 September, one long night. Graduated from `TASKS.md` DG to FO.

Moved here on his order of 27 September, `TASKS.md` FO: "make sure the teams
go through all the documents in this thread and migrate everything that's been
approved." Every ruling below was made in one continuous session and each is
recorded in full, with its context, in the lettered round it cites. The
letter is the way back to the fuller record; `TASKS.md` itself is unchanged.

Only what he actually ruled is here. What he floated, hedged, graded without
choosing, or has not yet answered is in the last section of this block, named
as open, and stays open until he rules. What was measured when a ruling was
built is in `STABILITY.md`; how the approved designs look is in `DESIGN.md`,
`DESIGN-nav.md` and `DESIGN-avatar.md`.

## The birth instant. A time zone, not a city list

**A birth is placed by a named time zone, and the code works out daylight
saving.** Per `TASKS.md` DI. Shown what a bigger city list, an asked UTC
offset and a zone name each cost, his words: "Option three, that gives us the
most robust answer. That's good, do that." Never the person's own historical
offset, which almost nobody knows.

**Rising gets one representative point per zone, not a city per person.** Per
`TASKS.md` DN, refining the first open question in DL rather than reopening
DI. His words: "maybe we can optimize the city list where it's not every city,
but they're grouped by time zone, because really what's important is the time
zone. I need Los Angeles, I don't need San Diego and San Francisco. I need
Portland, I don't need Newport. I don't want to build something that weighs
more than the software we're building."

Both are built: DL, commit `45f7203`, and DS, commit `2f60b02`. The points are
the published IANA `zone.tab` table, not picked by hand. The cost of the
ruling was measured rather than assumed, and it is real: one point per zone
gives the same rising sign as the real city 99.9 percent of the time for
Chicago and 48.4 percent for Mumbai, and Portland shares its point with San
Diego and San Francisco. What that leaves open is in the last section.

## Heavy load, on his own scale

**Zero to ten, five named states.** Per `TASKS.md` DY, closing BO7, which had
waited on him since DG. His words: "if everything can be measured zero to ten,
and we go from flowing, impaired, moderately impaired, heavily impaired,
collapsed, then heavy would be seven eight nine, four five six would be
median, one two three would be impaired, zero is flowing, ten is blocked or
collapsed."

    0          flowing
    1 to 3     impaired
    4 to 6     median
    7 to 9     heavy
    10         blocked, collapsed

The shadow score now runs zero to a hundred, so heavy starts at DQ 70 and
median at DQ 40. Built in `ui/ritual.js` and `tools/loopsim.js` (EF, commit
`3824c63`) and in `proto/ritual/losssim.js` (FL, commit `3004f4d`).

## The Field's controls. The secondary nav goes, a glass overlay comes

**The depth words go. A floating glass bar of icon toggles replaces them, and
it is one pattern across every tool.** Per `TASKS.md` DK, marked on a
reference screenshot of a weather app's floating pill of icons. His words:
"it's glass, like Apple glass, it floats over the design and it has all of the
iconography for the field and it can turn everything on and off, and this
would be consistent across all the tools, saboteurs, complexes, hyper
complexes, turn them all on and off." And, on the old row: "I don't want that
secondary navigation, I already fucking told you that." The depth ladder
still decides what is computed; the toggles decide only what is drawn (DK).

**A measured value is a circle with its icon inside, a ring round the rim,
and a small pill at the lower right carrying the number.** Per `TASKS.md` DR:
"I'm not a fan of the pills as much as I used to be, they take up a lot of
real estate. I want the UI UX team to redesign it with a circle and the icon
inside of it, and the percent complete ring around it are the primary
features, and then there's a pill to the lower right hand side with the
percent or whatever the value is." It refines the earlier ruling in "The user
journey pass" above, that every percentage is an icon, a ring and a pill; it
does not replace it. Per DY the reading chips take the same shape and move to
the left: "now that we've got the circular one up here, all the buttons on the
bottom don't make sense, you should go on the left hand side."

**Wheel, Frames and Dial stay three, as icons, in a secondary nav upper right,
opposite the overlay.** Per DR: "I don't need the text, just make it the
icon." Per DY: "Move that to the secondary nav on the right hand side, and
let's just keep those three options there and let people play around with
it," which also answers the DJ question of keeping three or narrowing to one.
Per FA: "Those should have been in the right-hand side. Opposite like
secondary navigation opposite the overlay."

**Frames is flush.** Per DY: "I don't like the beveled edges, I want the
entire thing flush to the rectangle of the area." Reconfirmed at EQ.

**Zoom and reframe on all three pictures.** Per DY ("zoom in and out, and then
hit the F key and have it reframe") and ER: "With Dial and Frame, I want to be
able to use mouse wheel zoom in, and then when I frame it, it just snaps
back." On the built version, FJ: "zoom in, zoom out, reframe, that's cool."

**CQ is the biggest number on the dock, and CQ and DQ line up.** Per DY: "line
those up so they don't look like a design element that's not quite designed
right... and I do want the CQ number bigger, so it's in your face." The small
element mimicking the halo and pitchfork beside it is cut, same round: "that's
unnecessary."

**The rail, item by item.** Per `TASKS.md` EZ unless another letter is named.
- Everything starts on: "the addresses and everything should already be on.
  Yeah, everything should start on." Reconfirmed at FH: "it's going to start
  with everything loaded."
- SQ leaves the upper left reading row. His reason: "SQ is a total sum of the
  DQ anyway."
- Accuracy stays in that menu, and the block reads as two rows.
- The left column closes. Per DU both rails do: "I want to be able to
  minimize them, so they fold in left and fold in right."
- "Spirit" is renamed "Energy".
- The reading circles animate.
- A collapsible section named "Root energetics", closed by default, above the
  CQ and DQ row, carrying the numerology and the birth readings.
- The Jungian archetype icons shrink so the grid loses a row. Per EA the same
  holds for the domain and primary glyphs: "Since they're hover over anyway to
  get information, I don't know if they need to eat up that much real estate."

Built: the glass bar, the right hand Wheel, Frames and Dial, flush Frames and
zoom (EY, commit `8b2c3c0`); the rail list above, with the left column's
collapse (FE, commit `248e5d2`); the glyph shrink to the 44 pixel tap floor
(EF, commit `3824c63`). Not yet built: the right rail folding.

**Ruled in direction, not yet built.** Per `TASKS.md` FJ, each dispatched:
- "I shouldn't see text when I'm zoomed all the way out; text only fades in
  when I'm zooming in." On Wheel, Frames and Dial.
- Layer toggles animate rather than snap.
- "Lines animating to show me which is the tension," which is also FH's
  "where are my tension animations."
- Orientation and balance "need to be designed the same way, it's the same
  mechanic... give me two different designs." Two options are owed to him;
  the pick is his.
- Movement on arrival, per EQ: "When I land on this page the first thing I
  want to see is movement, Dial looks dead." This reopens the convention that
  Frames and Dial never animate. How they move is still with design.
- The Field loading the person's own charge in as it opens, per FH: "When I
  land on the field page, I want to see me load it up." Logged, and held
  until the boot and rail passes had landed; both have.

**A press on a tile gives its information.** Per `TASKS.md` DP: "I want to
click on it and have it give me information, I want to hover over it and have
it give me information." Built for the Field's domains, masks and archetypes
(EE, commit `0d5fb9c`). A Blueprint domain tile still has no route to its
knowledge base page (DU).

## Icons and colour

**The four roots get marks, the icons get punch, and archetypes wear their
seat.** Per `TASKS.md` DR ("I need icons for Architect, Engine, Weaver,
Witness, I don't know why those don't have icons"; "I think we want those
punched up a little more, more saturated, they're just a little dull") and
DY, choosing off the DX board: "Those icons for Architect, Engine, Weaver, I
like, option recommended, it's cool... let's go with your recommended, let's
go with B." That is the recommended four marks (Architect a set square, Engine
a flame with its inner tongue, Weaver two streams meeting as one, Witness a
viewfinder's corners), option B's saturation, and every archetype tile in its
own seat's colour, which the 19 September ruling had asked for and never
reached. Built (EF, commit `3824c63`) and routed through every lighting (EM,
commit `2f563ab`; EW, commit `a21e7c2`). Lumen stays as shipped until he
rules on it.

## The celestial readings, as he reads them

Per `TASKS.md` DK, his own model, recorded as the meaning the product works
from: "your sun is how you express yourself physically, your moon is your
internal monologue, your rising is the driving energy, the driving kind of
motivators, and your Eastern symbol is how you navigate the world." Icons in
place of rows, a press opening a card on the right, and the four read as one
behavioural synthesis rather than four facts: "we want to take the behavioral
energy behind that and the symbolic energy and translate that into behavioral
energy, because that plays across the entire structure." The prototype built
on it (`proto/states/`, DO) is not approved, and its nine questions are open.

## The knowledge layer

Per `TASKS.md` DU, ruled in direction and not yet designed:
- **Knowledge base pages for archetypes, domains, masks and saboteurs read as
  character sheets.** "Very detailed character sheets so people can
  understand very clearly how the patterns run through them, but I want some
  visual iconography, like you've unlocked something special and deep
  understanding about yourself."
- **Two tiers, never one long tooltip.** A tooltip carries two sentences and a
  "click for more" that goes to the knowledge base page; pressing the thing
  itself opens a summary of how it runs through this person, with its own
  link out to the full page.
- **The ritual builder and the release protocol are both named for overhaul.**
  "The ritual builder needs a complete overhaul, and then the release
  protocol, that needs an overhaul." The team forms the questions before
  anything is built.

## The avatar is the seven seats

Per `TASKS.md` EI, closing the open question in EG: "Let's do the seven seats,
I like that, we can even call it that." The avatar is the seven seats, not the
body. "Seven Seats" as its name is his to finalise.

The mechanic he gave with it, in his words: "I don't think the avatar's CQ
matters here, this is about becoming, the stories we tell ourselves about what
we're not and what we want to become, using the software to sniff that out and
elevate the patterns keeping them from doing that." And: "The rituals is
ultimately the tool that delivers that, and the accountability tracker is the
progression." A persistent top three shows whenever the avatar is on. Most of
the mechanic already exists in `engine/avatar.js`, checked in EI. It is built
as a prototype (EL) and redone as six layouts after he graded the first "D
minus" (EQ, FB). No layout is approved. The design record is
`DESIGN-avatar.md`, part three.

## The loop's words, and the opening

**The four stations are named in his words.** Per `TASKS.md` FK: "It's
discover play flow embody." On every station, directly, never translated into
feature names such as journal, imprints, release and ritual. The ruling of 20
September in `CLAUDE.md` stands; FK rules out the translation. He likes "the
ring with the tune" and the check in, "that center ball, Hello Sofia's good"
(FK). Both are kept as drawn, `DESIGN-firstrun.md` section 0.1.

**The opening is one time, switchable back on from the profile, and
storyboarded before it is built.** Per FH: a loading screen between the boot
and the app, a one time first and last name on it, and a box so it is not
shown again. "Our one time screen tutorial is a check on and off within the
profile. Tutorial screens need to all be mapped out. That means they need to
be storyboarded." Storyboarded in `DESIGN-firstrun.md`; its questions are his.

**Two factor sign in is his systems engineer's to design.** Per EZ: "we need
log in screen with two factor authentication. Oh, uh, well, my systems
engineer to design and develop that schema. Make sure it works with our
database." Called out here, not designed by this team.

## Character, the masks, Release, and the opening screen. Ruled 27 September

Round GS in `TASKS.md`, one message. Four things settled, each in his words.

**Character is the whole of it.** "The character is a total sum of the all of
it. Fetters to the mass combinations, right? It's you. It's the ego. It's the
whole enchilada. You're actually rendering a visualization of what all the
masks look like, and what's running it." Character is the sum over every mask
and everything running under them. It is not a fourth name for the Masks
layer and it is not renamed. It keeps its word and sits above Masks, which
keeps its own. `ui/fieldbar.js` already carries the shape, "The innermost
layer. What the whole chain compounds into." A description of Character is
written to his definition from here on: what all the masks add up to, and
what is running them.

**Masks are never given a name of their own.** He floated a naming system for
a person's individual masks "once the shapes of the masks start to come in,"
and reversed it in the same breath: "maybe this is better not to have a name
for it, because that's identification. Yep, take that out." A mask carries its
age name from `MASKS` and the archetype that powers it (`COPY.md`, "Every mask
names the archetype that powers it"), and never a custom or person specific
name. It is the register ruling, "We are not judging anybody," applied to
naming: a name for a pattern is a reading, a name a person wears is an
identification.

**The mechanic is called Release, and what it releases is a story.** He tested
Release against Integrate, settled on Release for the charge, then corrected
his own reason: "No, the release is any story, dude, it's got nothing to do
with the charge. The purpose of this entire program is to empty the body of
charges, empty a body of, of all stories. It's find the stories, empty the
body of stories, period." Settled: Release is the one word, and Integrate
Protocol does not name the mechanic or any string in it. The definition widens
with the name. A release empties a story from the body, and the charge at an
address is how the instrument reads that the story is still there. This closes
"The words" item under "Still open from the night" below, except for the
finished card's own word, which is still open there.

What the widened definition reaches, and is not yet changed: the release
surface explains itself at the address, "Release empties the address"
(`ui/release.js`), and its eyebrow reads "Release and reframe". Both are
written to the narrower definition. They are rewritten by the copy seat
against this ruling, not renamed by default.

**The opening screen says what this does and why a person is here.** "I think
the opening screen should say what this does, or maybe say why they're here,
or maybe a little of both." He dictated it:

> This is a mirror. We hold up every story that you share, show it where you
> live, and give you a protocol to release the bias, release the conditioning,
> release the charge that causes you pain, so that you can live your highest
> experience of life, pain and disease free.

Settled: the opening carries his words, both what it does and why. "This is a
mirror" is the product's own founding line and the three releases name the
mechanism, which is the method "The word heals" in `BRAND.md` section 5 asks
for.

**Open, and his: the last four words.** "Pain and disease free" promises a
medical outcome. `BRAND.md` section 5 recorded the last time disease entered
the copy ("heals disease in the mind and body") and priced it: a therapeutic
claim, regulated in every market this sells in, and one the instrument refuses
to make about itself. He settled that one by replacing the claim with the
mechanism. `marketing/refuse.js` rule `medical` would not catch this sentence
as worded, because it matches heals against a named condition, but the harm
guard under "The funnel and the guard" below exists for exactly this promise.
Two ways, neither decided by the team:

- **Ship it word for word.** It is his voice and it speaks to the pain, which
  is what he said he was doing. Cost: the product's first sentence promises an
  outcome it cannot measure, against its own ruling on heals, and a person who
  still has pain or disease reads the mirror as having failed them.
- **End it one clause earlier:** "...release the charge that causes you pain,
  so that you can live your highest experience of life." Cost: four of his
  words. Pain stays in the sentence, named as the thing the charge causes,
  which the instrument does read. Only the promise of being free of it goes.

The team does not edit dictated words. It ships as spoken once he answers, in
whichever form he picks. Until then it is written nowhere in `atuned_src/`.

## Founding offers, the shape

Per `TASKS.md` FH: the first hundred to sign up for a tier "get that tier for
a year, get that tier for life. These are my committed guinea pigs, my
angels." The people they send it to get their first year at half. The next
ring out gets 25 percent off their first year only. "They don't need to know
all that, we can do all that in the background. Wherever these people land in
those numbers, that offer would pop up. So we need a way to offer them offers.
That needs a system." The shape is his. The design is
`DESIGN-founding-offers.md`, and its eight questions are open, the first being
whether "get that tier" means the tier free or its price held.

## Working rules from the night

**Stop asking whether to fix it.** Per `TASKS.md` FJ: "If it's in the blocks,
fix it. If we haven't opened tasks, queue it up. Put it in the fashion in
which you need it, and get it done." A blocking defect is fixed; a real non
blocking request is queued; neither is put to him as a choice first. The
fourth heading carries genuine open rulings, never confirmation of a default
the team should simply have taken. It sharpens "Don't wait on him" above.

**A comparison is one file with an in-page switch.** Per EA, after a board
that linked out to a second file left him with no way back: "There's no
close, there's no back, I can't get back to where I was. So make the mockups
interactive HTML pages."

**Every file handed to him is packed, prototypes included.** Per EB, EJ and
EU, where the build arrived cut three times: "fix this so we don't see it
again." Everything goes through `tools/pack.js` before it is sent. The second
route is the raw address of `atuned-packed.html`, never `source.html`, and the
file is saved to disk before it is opened. This extends "Handing the build
over" in `CLAUDE.md`.

**A prototype never wears the real app's navigation.** The team's fix to his
complaint in FK, after the Seven Seats file's tab bar twice made the real
Field look broken ("It looks like you broke my program," FJ). No prototype
carries the product's tab labels unless the tab works, and every prototype
says on the page itself that it is a prototype. The rule is ours; the
complaint it answers is his.

## Source AI, how it listens and how it asks. Ruled 27 September

Round GO in `TASKS.md`. The whole behaviour, with the measurements behind it,
is `reviews/SPEC-source-ai.md`, which is the one Source AI document and now
carries both rulings, 20 September's and this one. What he settled, in short:

- **It discerns and does not define.** It listens for where a story lands in
  the body, how often it comes back, and the person's own words. It never
  says an address, fetter, saboteur or archetype name to a person.
- **It asks only at seven to ten, looking for the root, which is usually a
  ten.** The scale is Source AI's own and counts return: one mention is heard
  and never asked about, a return inside the entry is seven, an earlier entry
  at the same place is nine, both is ten. The sniffer's own zero to ten was
  measured and cannot carry this: its median single word already reads 7.33.
- **Why questions are its questions,** and it never answers one. That
  completes the 20 September line, "it may not say why", rather than
  reversing it: the instrument does not measure cause, the person can find it.
  **Superseded in part, 30 October, round SK in `TASKS.md`.** His words about
  the live Journal chat: "This is the behavior I want source AI to take on
  during chat. It's currently not doing that. It's currently acting like a
  chatbot." He pointed at his own blueprint, "Atüned Source AI, Journal Mode",
  Drive, 4 October, which lists the questions to prefer (section 24) with no
  why among them and checks every question for "observable experience"
  (section 35). So Source AI still never answers a why, and it no longer asks
  one either: the ask keeps its lead in the person's own words and its last
  sentence is the first of the blueprint's own questions that passes the ten
  checks (`engine/qcheck.js`). And since his seam package of the same day
  (`ATUNED_SOURCE_AI_SEAM_READY_HANDOFF_2026-10-30`, "the spoken language
  should not reveal an unconfirmed ontology label") the lead no longer says
  where it lands until the person has confirmed it. Kept here rather than
  deleted, in case he wants the why back.
- **A peer and a companion, not a clinician and not a friend,** who sees a
  person for their authentic nature and not for the conditions that created
  them. Core programming: a pattern is a condition that runs through a person,
  never a description of who they are, which is the register ruling above
  ("we are not judging anybody") applied to a voice.
- **It opens with "What are we writing about today?"** His sentence.
  **Superseded by his own words at round JS, 27 September:** "What are we
  writing about today? That's not quite what I want you to use... We first
  need to welcome them with their name. Hello, Lance. What would you like to
  write about today? Or would you like me to offer some suggestions?" See
  "Ruled 27 September, late" below. At `18238fe` the shipped string is still
  the old one (`SRC_OPEN` in `ui/storyui.js`).
- **The person leads.** One question at a time. Move on is final for the
  entry, and Source AI answers it with "Cool." and asks nothing more.
- **The Story page swap.** The column beside the journal is Source AI; the
  imprints and the release moved into the right rail, the pane he calls
  information, so journal, Source AI and imprints read as one system.

Built the same round, scripted and labelled so: `engine/sourceai.js` hears,
`ui/storyui.js` speaks, `tests/engine.js` group SA holds the contract.

**Open, and his:** whether Source AI may read a person's earlier entries at
all (`DESIGN-sniffer.md` question 12; built to the narrowest version, the seat
keys already stored on the device, never the text), and the pattern signal
per archetype and domain, which is a design with a prototype and not a build
(`DESIGN-pattern-signal.md`).

## Ruled 27 September, the rest of the day. Rounds GQ to IA

Carried from `TASKS.md` on his round IA order, "Update all of our documents so
we've got the latest in case we run out of tokens." Each ruling is quoted from
the round it cites, and each built item names its commit. What he asked to
see before deciding, or has not answered, is not here; it is in
`BACKLOG-AUDIT.md` section 2, which is the current open list.

**Fringe goes into the real Field.** GQ: "Fringes is fucking incredible. And
the running hot, add that to analytics... Please add that as part of the
normal field." Built at `325e923` (HH). **Running hot is named in the nerve
state words, not as a bare number.** HI: "zero through five, those are the
nerve states, so we can always say running hot is mildly impaired to heavily
impaired, or heavily impaired would be, I guess, hot." Where the list starts
on that scale, 4, 5 or 7, is open (HN draws all three on real profiles), and
the copy change waits on that pick.

**The nervous system figure, front and back, is the body's starting figure,
and the body map is wired in.** GQ: "the nervous system, uh, front, back,
that's fantastic, can you lock that in as our kind of starting." HG: "I really
dig the body map system, I think it's much more fine than what we had, let's
wire it in and we'll get feedback directly there." Built at `4c03123` (HR):
the Body tab opens on the Map layer. GV, on the three drawn questions in
`questions.png`: "C, definitely," read at GV as C3, a deep structure shown on
both surfaces, ghosted on the far one. Question A, "with the icon of the
fetter", did not resolve and is open.

**The archetype picker goes onto the Avatar page, on a scale of one to five.**
HG: "instead of ringing true, change it to a line, but we want to give a scale
from one to five. People may not see their full potential, they're a magician
as an example, they may not understand it." Built at `1850525` (HQ), "Hardly"
to "Fully". Twelve or eighteen, and Rebel or Outlaw, are open.

**The Avatar page is about building the avatar, and the centre is its hero.**
HG: "the centre panel is our hero element, and the avatar page is really about
building the avatar, so it's me telling the story of who I want to become, and
then that populating within these fields, maybe the tags, and it's using the
sniffer to sniff those fields for my stories, and then it gives me the release
protocols so I can become that person. And the percent complete, that's good."
And a ritual queue on the same page. Built at `1850525` (HQ); the bar reads
Avatar at `engine/core.js:91`. This supersedes "Which layout" under "The
avatar" in the open block below. His verdict on the built hero, HV: "You've
taken the central design element and you've turned it into a bunch of text
boxes. That's not the design that I want." The redesign is open and is his
to see.

**The column law, and the icon rule.** HS, both in his words in `BIBLE.md`:
"The center column is sacrosanct for art. Not for text. The right column is
for text. The bottom underneath the art is for text. Or design. The left is
for a tools" (section 5.2a); and "No text by itself if it describes something
without an icon. Or a symbol... you can't have a fetter without a symbol.
unless it's in body text" (section 1.4). **A section never describes itself**,
HS, after two such paragraphs were quoted back to him: "Why is that text never
being written out ever again after I keep asking for it to never be written
out?" Both quoted paragraphs were cut at `a0d90b3` (HU). **Third tier text goes
site wide.** HS: "get rid of all this small noodly nuanced shit across the
entire site." The sweep is in flight, not committed at `e0b14a2`. **Landed
since:** `8da2afb` (IF), and a second sweep to the ten year old rule at
`287dd3e` and `16ad60f` (JK, JO).

**The column law is set aside on the Story page, by his own hand.** HY: "I
think I've painted you in a corner with this layout. I think we know what the
tools are, we know what we're asking, but I want everything above the fold, so
feel free to break that right navigation." And: "I want story, imprints and
release to all be above the fold." IA: "I don't like that the release goes
below the fold, that's terrible UI UX when we've got so much real estate. I
don't like that the design elements look like they're completely separate."
The page's parts, HT: a prompt area above the journal, a Source AI summary
under it, a panel that shows what it is sniffing, then the imprints and the
release, "The release area needs to look dramatically different." The
imprints start from "the combination between Trace and Route" with a sort by
type (HY). Mockups at `proto/story-redesign/` (`09c5149`); round two in
flight (HZ). **Settled since:** Trace picked at IG ("For the story page I like
Trace"), round two approved at IJ ("This looks good for the story. Wired
in."), wired as layout H at `ecbc0a8`. The page is being split into its own
zones by his JX words, below.

**The Compass is a circle, and radiating.** HS: "the CQ is showing where
things are weighted and it's showing where you're either overexpressed or
underexpressed... You want that to be a circle, right? You want your CQ to be
100. And this whole thing should be a circle. And radiating. So let's apply it
to the wheel." And "Update the compass using the same art direction of the
field. Give me four examples of the compass." Four are at
`proto/compass-redesign/` (`5172d1e`), every colour checked against the
build's own tokens after his "Double check your colors." Which one is his
pick. In the same breath: "I want to hide the square version and we're going
to keep the dial. So we're going to start phasing out the square." Which
surface "the square" names is not written down in `TASKS.md`; read it back to
him with a picture before anything is hidden.
**Overtaken twice since.** He picked "a combination of C and B" at IB, wired
at `abcdc12` (IP). Then at JQ he rejected the result: "The compass is
currently taking up a quarter of the real estate, I don't know why, and it
doesn't look like a compass. I didn't agree to this." The circle is no longer
the direction; the current Compass ruling is under "Ruled 27 September, late"
below (two pyramids with a gap, the gap carrying data, coherence at the top).

**Sign in is wired in now, without questions.** IA: "I need the login page, I
need it wired in, without questions. It needs to be effective and clean,
because the software needs to work, front to back, before we run out of
tokens." This moves sign in ahead of "Don't wait on him" above, which
sequenced anything needing him, Cloudflare first, to the end. What it does not
settle is the server a sign in talks to: Cloudflare or Supabase, and which
product goes online first, `BACKLOG-AUDIT.md` section 2.1 items 2 and 3. The
same message puts the Compass, a clean build and the funnel first: "It's
important that we end up cleaning up the compass before we run out of tokens
for the build. We need to end up with a clean build. I need the funnel."
**The funnel half of that was reversed the next round,** IB: "Actually, you
know what? Don't touch the funnel. That's a waste of credits." The funnel
build stays parked; `marketing/FUNNEL.md` (JR) is strategy only and its own
section 9 asks whether that changes. The sign in shell was built at `3dd1fe0`
(IP). At JJ he asked for more: "Make sure there's a login page, the login page
is tied to the database," which waits on the same server question.

**The domain is spelled A-T-U-N-E-D.** HD: "I think it's called a tune dot
app, A-T-U-N-E-D." That is `atuned.app`, the spelling `reboot-os`'s server
already carries.

**Working rules, his.**
- **The backlog is where he reviews.** HY: "the backlog if there's ever stuff
  in here that needs my eyes, has a link to it with the most recent so I can
  review... when you link up the HTML files also link up the questions and we
  can use this instead of like a backlog." Every item that needs his eyes
  carries a live link to its latest version and its questions.
- **The UX seat simulates with the ICPs and the focus group as standard.** HY:
  "for my UX guy, this is going to be part of your normal simulations all the
  time, so I need to stop asking it, I need to start making it part of your
  normal set."
- **A file he cannot open is published as a page instead.** Ours, from HZ,
  after a packed file and then a raw one both failed to open for him: the
  Story mockups were published as a live page, which opened. The rule is
  ours; the failure it answers is his, three times (HT, HV, HY).

## Ruled 27 September, late. Rounds IB to KA

Carried from `TASKS.md` on his round JX order: "make sure we're adding all
this stuff to our documentation... make sure that everything that's been added
recently that is of like actions or designs or whatever is in documentation."
Each item quotes the round that holds it. State is read against git at
`18238fe`: a commit where one exists, "in the shared tree" where the file is
modified and uncommitted, "not built" otherwise. Where this block and an older
paragraph above disagree, this block is the later ruling and the older
paragraph carries a note pointing here.

**The goal is to empty the bank and fill the vault.** IW: "The goal is for a
person to empty their bank and to fill their vault." The Story page's Bank and
Vault icons shipped with the Story wire in (`ecbc0a8`).

**CQ, DQ and SQ move in real time, and the direction is fixed.** IW: "CQ
should raise, DQ should lower, SQ should lower. You should see SQ lowering in
real time since those are the patterns releasing." JA: "CQ, DQ, and SQ are
calculated in real time. So when a person adds to the story, it adjusts the
numbers. When they release, it adjusts the numbers." No arithmetic changed;
the live DQ readout during a run is `82e7bb7`. The nine day settle belongs only
to the masks mockup's own fade, never the product's numbers (JA).

**The mask outline is suggestive, and colour carries it.** JA: "we want the
outline suggestive. It's really about the color." **Masks are a mosaic.** JP:
"the masks should look like a mosaic of the hypercomplexes, complexes,
saboteurs. And the more intense, the more the pixel." Drawn at `7be7c9e`,
design only. **Masks live on the body map.** JZ: "our masks should be on the
body masks. So put all six masks here." This bears on `PRIORITY.md` section
17 ruling 4, where the masks page lives, and is not yet read back to him as
answering it.

**The imprint views all stay.** JJ: "have three icons... So I can cycle through
A, B, or C... Start off with version A." Lanes, Ring and Strip at `ff76edc`,
default Lanes. **An analytics preview sits closed at the foot of the column.**
JJ, built at `d406906`.

**The release protocol, as he specified it.** JF: "do you want to release 25
left and right, 50 left and right, or 100 left and right. And then the reframe
is the opposite... The default should be four seconds between... a countdown...
The install should tick up... Wait for two minutes, and there should be a two
minute countdown." The opening is his own recorded voice and AI reads only
after it: "That's my voice, it's human. After that, it's AI." That settles the
IM collision: the voice gate's ban on "sit back and relax" in synthetic copy
stands. Built at `1a7083c`: `REL_DOSES=[25,50,100]`, `REL_SETTLE_S=120`, the
welcome phase structurally barred from the speech function. **Pace is user
driven** (JA). **The list is a carousel, not a flash.** JQ: "You need to be
able to see the list right in front of you and read it, and you need to see
the next word coming up... cycle forward and backward and... flag the ones I
felt were the most heavy." In the shared tree (`ui/release.js`). **The
completion words, his draft.** JX: "Note the patterns that felt heaviest.
That's the work. The patterns you didn't feel removed from your pool. To
optimize your experience." Not built. **Badges for every saboteur, complex and
hyper complex** (JF). Not designed; the gamification timeline marks it open.

**The Compass is two pyramids with a gap, coherence at the top.** JQ: "this
needs to look more like two arrows, one pointing up, one pointing down, or two
pyramids... with a little gap of limbo in between, that's the oscillating."
JT: "The oscillating space, I don't want it blank... There's still data in
there," and the ascendant teachers "closer towards the source of the centre,
maybe with Jesus and Krishna being closest to the point, and then their
opposing behaviors on the opposite scale outside of the ring." JX: "at the top
of the compass is the coherence, and the bottom is decoherence. As symbolized
by the halo and pitchfork," with animation where a person's gravity sits. KA:
it must render full screen. The Boundary overlay on it is held to the backlog
by his own words (JQ). In the shared tree (`ui/cone.js`). Not in conflict with
the Field dock ruling above that cut a small halo and pitchfork element beside
CQ: that was the dock, this is the Compass.

**The Field's text becomes buttons.** JQ: "turn those to buttons, maybe on the
bottom panel of the screen. So if I press it, it just lights up that area. And
then if I press the areas in which I'm feeling pain, it could offer a summary
of suggestions... and give me a release protocol." In the shared tree
(`ui/map.js`).

**The Avatar is built root to crown, in three subtabs.** JP: "go from root to
crown. So the symbol will be on the left. The symbol will have the story
behind the symbol... a prompt that you can cycle through... submit that to
your avatar... The sniffer then snips that out... set up rules for
affirmations or releases," with "a tick per cycle... three cycles, three
revolutions per cycle." JQ: a larger hero, the box around the text in the
seat's colour, "on the left side, it's the patterns to release. And on the
right side, it's the patterns to embody," archetypes pinned in with the
sniffer's percent, and "the becoming on its own subtab... the archetypes...
on its own subtab... the intake questions... on its own subtab." In the
shared tree (`ui/avatarui.js`, `engine/schema.js`). **Law questions include
moral dilemmas.** JQ: "You see a beggar on the street, do you walk over them or
give them money?... We kind of want to mix it up." This is the format the
Ultima dilemma line in `CLAUDE.md` was waiting on. Not built.

**Energetics takes the art pass.** JP, quoted in "Energetics" under "Still
open" below. In the shared tree (`ui/intakeui.js`).

**The ritual page is visual first.** JQ: "I need to be able to see it as a
calendar, see which ones are running, edit, remove, log, delete, rearrange,
see a list, have history," with the accountability tracker attached. JX, the
prompt it should make: "you're avatar wants to be a public speaker you're
holding on to fear of judgments of others would you like to set up a release
schedule for that." In the shared tree (`ui/ritual.js`, `proto/ritual-redesign/`
untracked).

**Source AI, redesigned.** JS: welcome by name ("Hello, Lance. What would you
like to write about today? Or would you like me to offer some suggestions?"),
"get rid of the source AI word scripted," a round red record button, the
Story release renamed "rapid release," a button upper right to the full
screen release protocol, sample stories preloaded on the worked examples, a
readout look for data areas, and "give me those four different looks" under
Story in the subnav. JP: Source AI adds a why, grounded in where the story
landed. JX: a voice mode, "I can record voice, I can type in text, or I can
have source ask me questions." Not built at `18238fe`; `ui/storyui.js` is in
the shared tree. **The Story page is separate zones.** JX: "The imprint
section, the journal section, right now they read as one, but they need to
look at this one screen, but... three elements. Or even the source elements
is its own element. So like four, plus the information, I guess, five," with
the release "under the imprints... its own little zone... its own aesthetic."

**The sniffer keeps the person's words.** JX: "I think we want to keep the
record for the sniffer. To hear if a person's repeating the same patterns and
the pattern's not clear. Plus it's their vault. So their words." This bears on
JM's question (re-read old entries with today's sniffer, or keep what they
read) and on `DESIGN-sniffer.md` question 12 (may Source AI read earlier
entries). It is not yet read back to him as answering either.

**Major patterns are classed by node weight in nerve state words.** JX:
"classify the pattern or the weight of the cluster by the weight of the node.
Is it flowing? Is it blocked? And then what are the states in between?... it's
zero to five, but you can scale that up to zero to 10." Not built.

**The ten year old rule, refined.** JK set it (voice rule V21, `CO-29`, sweep
at `287dd3e` and `16ad60f`). JX sharpened it: "it has to be articulate and
contextual... practitioner needs to be able to understand it. and the layman
needs to be able to understand it... we can't say six point three weight...
We need to say something like heavily impaired, heavily blocked... the
iconography within the summaries." The refinement is being written as V22,
objection `CO-30`, in `.claude/skills/atuned-voice/SKILL.md`, uncommitted in
the shared tree at `18238fe`.

**The first run: loading, sign in, then the storyboards if switched on.** JX:
"it goes an animation to a tune, login page, login page has a developer
option of the storyboard onboarding and storyboard tutorial, I can turn those
both on and off... if I have them both off, it takes me to my field." The
tutorial becomes narrated story animations of named people using the tools,
ending "Take the quiz. Find out your coherence." This places the on and off
switch at sign in as a developer option, where "The opening" above put it in
the profile. Storyboards redrawn toward far less text at `0365177` (JW). **The
signal test is his script.** JY, in full in `TASKS.md`: ten breaths, "grounded"
without "safe", awareness at the heart then the throat, "see if they can feel
the quality difference." Not yet in the storyboard.

**Chrome and the Body page. His Mayday, round JZ.** The new lowercase logo
with umlauts; "Powered by source OS" in `#323232`, fifteen pixels apart; an
icon on every tab with collapse and expand; undo and redo hidden; "how to read
this" moved under the user profile; a profile page that saves under a name and
can be deleted or retrieved; the opposing behaviours drawn with both words,
both icons, both weights and a tension bar. **The Body page becomes one map
with one overlay switch,** "consistent across Fetter, Saboteurs, Complex,
Hypercomplex, Mass, Pain," the strongest running always floating to the top,
the six masks on it, and a Kundalini flow layer: "the snake going around the
seven chakras rising. And your charge at each Ida and Pingala." Shell pieces
routed to the shell seat, in the shared tree; the Body rebuild and the profile
page have no owner at `18238fe`.

**Two he answered about process.** IE: OAuth and APIs join after the
repository is private, the server is chosen and the first product online is
named. JX: "You, you did add the repo, yeah?" Answered no in `TASKS.md` JX:
`reboot-os` is not in this session.

## Still open from the night, and named as open

Nothing below is ruled. Each is written with the letter that holds its
options and costs.

**The birth instant.**
- Mark a zone derived Rising as approximate on the rail, given Mumbai's 48
  percent against Chicago's 99.9 (DS).
- Grow the zone table toward the cities he named, Portland apart from its
  zone, at one row each (DS).
- For an untimed birth, show the gate number without its line on the 82.5
  percent of days it is known, or keep refusing the whole reading (DS).
- The saved record carries `who.born.zone`, additive, with no schema version
  move; his contract with SOURCE (DL).

**The Field.**
- Zooming Wheel still pulls in layers beyond those chosen; the prototype's
  default was that zoom only brings the picture closer (EY, and the glass bar
  questions in DO).
- The glass carries no blur, because `DESIGN.md` law 7 forbids a backdrop
  filter over the Field, measured at 12 frames a second with it. His own
  words on the tooltip, "I can't see through it and it's not blurred, that's
  a fail" (DU), sit against the same law. Real blur means moving that floor.
- On a phone the Wheel, Frames and Dial switch sits below the picture; at desk
  width Frames fills the empty left lane (ED, EY).
- The larger CQ inside the Frames core, and the capsule beside the compass
  marker, were not ported (EY).
- Stacked saboteurs on one point fan out or open a list on a press; the line
  tracing and pinning prototype ports or not, and to which picture (EE, DD).
- Snow's Field keeps its ruled black stage, where domain and archetype names
  now read close to invisible on the default open, or moves to paper (EM,
  FE).
- The Dial's "SQ" wording, and whether its "most shut law" shows the answer or
  the lifted value (DG, DH).
- "Why do they have information over the" profiles (FH) did not land and is
  held for a picture.

**Icons and colour.** Lumen, his own palette, still fails its contrast floor
even after the fix that cleared Snow and Glass white (DX); he asked for more
versions, "Lumen B and C is really talking to
me" (DY).

**The words.** Release against Integrate Protocol is ruled: Release, on 27
September (GS), in "Character, the masks, Release, and the opening screen"
above. His words: "the release is any story... empty the body of stories,
period." EC's simulation had release winning 42 of 72 pairs against 14; EK's
"Integrate Protocol" does not name the mechanic. Still open, and only this:
"Released" against "Run complete" on a finished run's card (EC), which sits
with `BRAND.md` section 9. **His JF words bear on it and are not yet read back
to him as an answer:** "When you complete, it needs to say, you've released X
number of patterns." Built that way at `1a7083c`. What stays open is JO's
question, whether that X counts statements or named patterns.

**The avatar.**
- Which layout. **Overtaken on 27 September:** he approved wiring the page at
  HG and the real tab was built at `1850525` (HQ), in "Ruled 27 September, the
  rest of the day" above. What is open now is the hero itself, which he called
  "a bunch of text boxes" (HV). Kept for the record: FB measured Told first,
  9.4 of 10 against the D minus layout's 5.4.
- Lead with the ideal he stated or the heaviest thing in the way (FB).
- What counts as a pair cleared, with three ways measured (EL).
- CQ, expression, or both, as the number the avatar leads with (EG).
- What happens to the Field's own wheel beside a seven seat ring (EG).
- Balance and orientation inside the avatar page (EQ).
- The binaural tone and the mixed AI and human voice for a release, a later
  production and licensing question (EI).

**The boot.** Length, 5.24 seconds as built or the 7.2 once ruled (ET, FC).
Squash and stretch, ruled out of this animation on 5 September (BT1) and
asked back in with all twelve principles (EV, EX). Whether Breath's soft glow
and Ember's loose sparks were meant too (FC). What replaces the old gold halo
(ET). The Frames and Dial arrivals, not ported (FC). "It's got a globe, a time
we get into the center" did not land (EV, EX).

**Energetics.** Which layout meets a stranger, Staged or the Tiles rail he
described (DZ). **Overtaken:** IT asked for a fresh art pass instead
(`proto/energetics-art/`, `d4a2c35`), and at JP he approved it: "Energetic art
pass. I like that for the questions. That design is really cool. Run with it,
wire it in." Which of its three treatments is not named; the wire in keeps all
three as a toggle, on the imprint views precedent, and is uncommitted in the
shared tree at `18238fe`. Name roots, asked for in DM ("Lance means to pierce, O'Neill
means champion, Powell means exalted"), sit against the standing ruling in
"The accent is blue, and the summary is built" above, "No etymology table",
and DZ found the references do not support his three examples as given.
Source AI's question did not land and is held for a re-ask with an example
(DY).

**The rail's cards.** The Reading card's job and which door is primary (DT).
The Flow element, with Pinch recommended (DZ). "Signs" or "Birth" as the
heading for the birth readings, and where the section sits (DG); Root
energetics in EZ may have answered this, not confirmed with him.

**The funnel and the guard.**
- Level 1, the band the marketing guard protects, now reads on expression,
  and Ana, the crisis persona, is served a hook she was refused before (FG).
  CQ or expression for the harm model (FI, FL, and BB3 and BB5).
- OB15, 20 September, "at no point are we talking about results or purpose,"
  against FH, "highest purpose of the product results" (FI). The opening
  screen half is ruled on 27 September (GS): it says what the product does
  and why a person is here, in the copy he dictated, quoted in "Character,
  the masks, Release, and the opening screen" above. Not ruled by GS: whether
  OB15 still binds the onboarding tour it was first said about (OB14, "here is
  what the Field does, here is what Energy does").
- "Pain and disease free," the last four words of that dictated opening, word
  for word or cut one clause earlier. A medical outcome promised on the first
  screen, against the harm guard in this section and `BRAND.md` section 5.
  Both options and what each costs are written in that same section above.
- The referral cascade needs to know who sent whom, against the funnel's
  shipped promise of "not an asset, not a list, not a segment" (FI).
- The name and email capture screen his welcome copy assumes does not exist
  in `funnel/` (FI).

**Floated, and not ruled by his own words.** The mask facet grid, with the
sniffer telling childhood from later eras (DP). The journal gamified toward
filling in the masks, with "you get a bonus of five hundred points" said as
"I don't know" (DQ). The Story page without its left rail, said as "maybe"
throughout (DU). More signal test questions to prime the diagnostic, "I don't
know, maybe we don't do that" (FK). "Always Crown to Root, top to main to
fetter" (EA), held for a clearer re-ask.

**Carried from DJ, still his.** The body map's Crown height rule, waiting on
his muscle reference image. The funnel guarantee's wording, which three
shipped lines contradict. The four facts about his own history the locked
formula is anchored to (BE2 to BE4, BE8).

## Round OG, 1 October. Prices, referral, body places, the rerun, and the nav

**The ladder is 12, 29, 59, 99. This supersedes the "12, 24, 36, 99" ruling
above.** His own statement, after checking the documentation: "Free: $0 /
Tier 1: $12/month / Tier 2: $29/month / Tier 3: $59/month / Tier 4: $99/month
/ Tier 4 includes the same 1,200 pattern allowance as Tier 3, plus cohort lead
capability." Four products in Stripe, not three. The earlier ruling stands as
history and is not edited out.

**The referral grant is twenty five patterns, not fifty.** His words: "let's
do 25 free patterns. Change that in the documentation." This supersedes "The
referral is fifty" and "The referral should be fifty" above. The cap of four
referrals a month was not discussed and is left as written until he says.

**Body places.** "The belly button is the sacral. The diaphragm is a solar
plexus." Added to the body place words the engine reads. On adding detail for
neck, shoulders and gut: "if you mean like detail, then yeah." So yes, more
places, taken from the codex's own location column and never invented.

**A rerun adds the heavy lines, and keeps the release's structure.** His
words: "A rerun should always, it adds the ones that are heavy, but remember,
there's a structural flow to the release. We start with the least tense
words, the most tense words, and then the decompression words, from the least
intense to the most intense." The rerun replays the lines the person marked
heavy, in the release's own order: least tense, then most tense, then the
decompression lines. The wording about the decompression order was unclear and
is asked again, with the order drawn, before it is built.

**Rerun v2, built the day after, on his clarification.** His words: "rerunning
is a line you marked heavy. And it would go back into that kind of where it
would sit in that bell curve. The bell curve, by the way, is the harmonic
register of that address." What shipped: a line marked heavy while it was said
is kept on the record as `meter.heavy`, a sorted list of line keys that must
all be keys already in `meter.unique`, refused by name at the import boundary
and exported with the record. A rerun (`meterRerunOrder`) is the opened line
rule plus those lines, put back at their number on the fifty, least tense
first, inside the run's own order: address by address, release channels then
reframe channels, left then right. It is capped at the run ceiling, opens
nothing, and the allowance does not read the marks. What is not built, because
the code has nothing honest to build it on: the curve as a shape. The only rank
of tension a line carries is its number on the fifty (`C3_BAND`, five bands of
ten), and the sentences do not follow it, since the printed cards repeat their
five lines and every address with no card says one sentence for every number.
The hertz per seat is a tone and the lever's bell is over an address's weight;
neither is an intensity per line. Open, and asked in the round OG report: what
"the bell curve is the harmonic register of that address" means as a rule, the
direction of the reframe lines, and how a heavy mark is taken off.

**The body map is Body, in Play, between Field and Compass.** Round OD moved
it to Discover and called it Intake on a misreading. His words: "Body is
missing from this current build. So play, field, compass, character. Body
should be between field and compass... the intake that you call intake is
body... The actual intake should be all of the questions." Reversed. The
questions are the diagnostic that lives under the Avatar. Whether they get a
door of their own in Discover is open, asked in round OG.

**Mockup pick: Ink for the Field's trace style.** "Let's do ink trace for
style."

**The Intake page is restored, and its questions come last.** His words: "we'll
do the intake questions at the very end for now, just restore the intake page."
A Discover door of its own after Summary, integer 13, showing the diagnostic as
it was. Redesigning the questions is the last item in the queue, not the next.

## Round OI, 1 October. Rulings

**Language on the Summary is universal and a soft rule.** His words: "keep it
as the language as universal as possible. In the knowledge base we can do all
the correlations: awareness and soul and the operating system are one unified
field, source, Shiva, Brahman, or one. I don't want it to be a super hard rule.
Part of this is educating the person and cross pollinating the language so that
people understand we're talking about one thing." The Daily Summary document's
list of words to avoid is guidance, not a gate. The Knowledge base carries the
correlations. Those entries do not exist yet.

**A daily intention is added.** A new daily act, written by the person.

**The Summary is written once a day, on open, and frozen for that day.** "It's
like astrology": each day goes in, the previous day goes into a bank, his word
"a vault". Rules and templates for now, no model.

**A rerun puts a heavy line back where it sits on the bell curve, which is the
harmonic register of that address.** His words: "rerunning is a line you marked
heavy. And it would go back into that kind of where it would sit in that bell
curve. The bell curve, by the way, is the harmonic register of that address."

**Body places.** "Sacral is just below the belly button and the plexus at the
back of the spine. The solar is the diaphragm and the plexus at the back of the
spine." Heart goes at the Heart seat. Upper and lower abdomen are Solar and
Sacral. Spine is not a seat: it belongs to the Kundalini health reading and to
the pain map. Shoulders, head, stomach and gut are not ruled.

**Points never go down.** "You just don't get points for the day, or for that
particular thing that you didn't do."

**The referral is 25 patterns.** He asked for it to stop being asked about
fifty and to be changed in the documentation. Everything above that says fifty
is superseded.

**Stripe dashboard steps go in the markdown document.** `STRIPE-SETUP.md`.

**Practitioner mode.** Turned on in the profile, it unhides the practitioner
section after Embody. The user story, the review of it and its build order are
in `PRACTITIONER-STORY.md`. The gap to MVP is in `MVP-GAP.md`.

**The profile button opens a menu** of the account sections, with Settings
(the single page) and Sign out.

## Round OJ, 1 October. Rulings

**Sound is on by default.** "Yes, sound on by default. With the sound on off in
the profile." The stored fact is now the off (`ui.sfxoff`), so the old stored
`sfx:false`, which was the blank's own default and not a choice, cannot keep a
person silent. The switch is in the profile menu and in Settings, Display.

**Points never go down, and they exist.** "Copy that on no points. Run with
it." Points only rise. Whether they can ever buy patterns waits for accounts.

**Sight by tier is real. This reverses "Sight is not for sale" and "every tier
sees the whole reading".** His words: "you see your own reading. However the
tiers, the differences are: tier one can see saboteurs, tier two can see
saboteurs and complexes, tier three and four can see hyper complexes on. That
means they can't see what's running them in the field or the body or how the
point cloud is expressed or the child masks. Those buttons would be grayed out
to them with a little lock over it. If they hover over it, it gives them a
little description of what's locked, and where to go to unlock it, with a
button that takes them to an upgrade. The upgrades page is part of the paywall.
It shows them which tier they currently have, and then shows you the benefits
of going to the other tiers." Free sees the 112 addresses, domains,
archetypes, laws, gates and shadow. This is a product boundary on the person's
own device and is not security.

**The avatar work pivots to the new document** (`ATUNED-becoming-system-TDD.md`,
audited in `BECOMING-AUDIT.md`).

**The Summary carries the root meanings of the person's name,** in a right-hand
panel, because the information does not change. His example: Lance, to pierce;
O'Neill, champion; Powell, exalted. "People tend to behave in accordance to the
energies of their name... after you are severed from your mother's umbilical
cord, the very next thing is your name... a cascade of drivers." No table of
name meanings exists yet.

**Body place words are the head, the upper torso and the lower torso.** "We
don't need the heart or spine, because those are inside the upper and lower
torso." Shoulders are not needed. Which seats each torso covers is not yet
ruled.

**Practitioner.** A practitioner may recommend (make suggestions on) a person's
ritual and protocol. "Active" means clients who are online. A practitioner may
edit their own additions and may not touch the person's side data: "We never
want to give control to privacy violation." Notes are of two kinds, private and
shared. He asked to see both versions of the right panel (structure only, and
story-derived with the person's yes) before ruling. The role's word is
Practitioner, which includes coaches.

## Round OK, 1 October. Rulings

**Tier two unlocks the Kundalini. Tier three unlocks the point cloud.** The
Compass registers view is the point cloud. The Character masks stay at tier three
until he says otherwise. The Kundalini has no surface in the shipped app yet.

**Name meanings: a vetted table first, then a lookup.** He asked whether to
look names up live through the Claude API or to start from a database of common
names with the internet as the fallback. The recommendation, which he can
overrule: the table first, so the common names are already checked and cost
nothing to show; a lookup only for a name not in the table. The lookup runs on
our server and the app never holds the API key and never calls Anthropic. It
sends the person's name off the device, so it needs the person's yes in plain
words and it is a second network seam, which `CLAUDE.md` allows only by his
ruling. A result is kept on the device, marked as looked up and not vetted, and
can be promoted into the table after a check.

**The torso seats.** Lower torso is Root, Sacral and Solar. Upper torso is Heart
and Throat. The head is 3rd Eye and Crown. "You nailed it."

**The role is called Practitioner,** and it includes coaches.

**The reframe half of a release runs back down.** The release lines run 1 to 50,
least tense to most tense, and the reframe lines run 50 back to 1: "I never
thought about cycling it back down to one. Let's try it." A rerun puts a heavy
line in its place in that order.
## Sight by tier, round OK, 1 October. It reverses "Sight is not for sale."

**The ruling, his words.** "Yeah, you see your own reading. However, the tiers,
the differences are: tier one can see saboteurs, tier two can see saboteurs and
complexes, tier three and four can see hyper complexes on. That means that they
can't see what's running them in the field or the body or how the point cloud is
expressed or the child masks. Those buttons would be grayed out to them, with a
little lock over it. If they hover over it, it gives them a little description
of what's locked, and where to go to unlock it, with a button that takes them
to an upgrade. The upgrades page is part of the paywall. It shows them which
tier they currently have, and then shows you the benefits of going to the other
tiers."

**Read as.** Everybody sees their own reading at the level of the 112 addresses,
the domains, the archetypes, the laws, the gates (said as action in the product)
and the shadow. Free sees no saboteurs. Tier one adds saboteurs, tier two adds
complexes, tiers three and four add hyper complexes and character. This
supersedes the earlier "every tier sees the whole reading", and it sits beside
"Sight by tier is real" above, which said the exact rung was still to be set:
this is the rung.

**The table is one place.** `engine/plan.js`, `SIGHT`. Which tier a thing needs
is a word in that table and nowhere else: not in the ladder rows, not in the
renderers, not in the tests, which read the table. The buy page is static, so
`tests/funnel.js` reads it against the table instead.

**The two rulings that followed, same round.** "Tier two unlocks the Kundalini.
Tier three unlocks the point cloud." The point cloud is the Compass's Registers
view, tier three. The Kundalini is in the table at tier two with no surface:
the shipped app has a glossary entry for it and nothing that draws it (the rise
bar is in `proto/avatar/rise.js`, which is not in the build), so nothing sells
it until it is built, and `built:false` in the table is the one word that
changes when it is.

**Still open, and his.** The tier for the Character page's masks. He listed
"the child masks" with what is locked and named no tier. They are proposed at
tier three, with the character layer that lights them. Whether the gift, a
hundred patterns with "everything visible" (above), still shows the chain for
the length of the hundred, or whether free is free from the first minute: the
gift line has not been touched by this ruling and the product now follows the
plan alone, so a new person sees no saboteurs until they pay. And the
conflict with `ATUNED-experience-icp-model.md` sections 7 and 8, which argue
the reading stays visible across tiers and that payment is never mastery: his
ruling stands over it, the lock copy says the view is part of a tier and never
that a locked tier is a lower level of the person, and whether that document is
rewritten to the ruling is his.

**This is a product boundary and not security.** The record is on the person's
own device. Anybody who edits their own record sees their own data. The lock
stops the product drawing a layer for a tier that has not bought it, and the
engine still computes everything: the lock is on what is drawn and listed,
never on what is read.


## Round PD, 1 October. The seats decide; questions only when blocked

His words: "Honestly, dude, I've got super brain fatigue from all your questions.
Let's get the tech and the features stood up." This overrides the 25 September
ruling that every round ends with questions. From this round a report says what
the seat decided and why, in the four headings, and "What I need from you" is
empty unless something is genuinely blocked, in which case it carries one
question with its context. A choice that has a sensible default is taken and
recorded as taken, so he can overrule it later.

## Defaults taken for the legal documents, round PD (he can overrule any)

Taken by the seat so the documents are consistent. Each is the recommendation in
the legal agent's report; the lawyer reviews all of them.
- The account copy includes the story text, and later entries keep syncing to
  the account while it is signed in (a recovered account has its sources).
- Dormant accounts: the server copy is deleted after 24 months with no sign in,
  with a warning to the recovery email 30 days before; the device record stays.
- The key to stored records: one named holder (the owner), the key in the
  host's secret store, a sealed offline second copy with one trusted person.
- Open to the EU and UK from launch, as he ruled ("it's the internet"); launch
  waits on the section 9.1 checklist in LEGAL-IA.md being done, a lawyer being
  the first item.
- Refund: seven days, as he ruled; the EU and UK 14 day cancellation right is a
  lawyer item and may become a second box on the paid step.
- Restore proof: a Stripe receipt in the account's name plus the account's
  date; a free account with no recovery email cannot be restored. A restore
  takes up to five working days. The account event log is kept 12 months. A
  breach notice goes to a person without delay and within 30 days.
- Research sharing: off, not offered at launch.
- Age floor 18, with a ticked confirmation at sign up.
- Disputes venue: Los Angeles County, California (PROPOSED for the lawyer). The
  public address is as he gave it.
- Integrity: the eleven laws not in his ten are asked later in the product,
  after the first session, never in it. Starting points are twelve with Pain in
  and Fatigue out (Burnout already names the long tired kind).


## Round PH, 1 October. Reply style, and the three-pass design review

**Reply style.** Owner: "you don't need to say the order as if I was 10, just give me the output as if I was 10. and add that to memory." Ruled: no fixed four headings any more. Plain short words, as if he is ten, in bullets. A term of art gets its meaning in the same sentence. Questions only when blocked (round PD). Where a walkthrough outside this codebase is needed, the steps rule of 30 September still holds. Reading, stated so he can correct it: "the order" is taken to mean the four-heading template.

**Review.** He asked the whole team to review the product three times as visionaries: visual systems and friction, psychographics, interface, visual language, type, brand, copy, design systems, measured coherence, and the soul of the product. The aim is a skin: a reskin first, a redesign only where the gain in consistency and uniformity is dramatic. Everything has symbolic meaning (colour, symbol, shape, information, how it links, what is upstream and downstream, and what data drives it). Each discipline grades individually, a tally is kept, and recommendations cover art direction, UI and UX, animation, innovation, mechanics, stickiness and the user journey. Ideas are pitched to the ICPs (ideal customer profiles, the kinds of person we build for) and measured against the highest unified quality. Results live in `REVIEW-skin/`.


## Round PK, 2 October. The six-area architecture, rulings by the lead after three reviews
Recorded in full in `REVIEW-arch/TALLY.md`. In short: the proposal is built as derived views
over what exists (the reading rules, the trace, where the loop is), not as a new service or
store; no days, stages or confidence numbers on screen; care holds for the page session in
memory only and is never stored; the four doors stay while a profile is unread; the loop ring
never changes with time; the gift stays as ruled; tier four is closed until built; the
distress reader ships to the private build first and clinician and counsel review gate any
public launch. Open for him, not blocking: Stripe price ids and secrets, and booking the review.


## Round PO, 2 October: unpack every symbol; Onest; flow and intake moves

- **Unpack every symbol (general rule).** Any label, symbol, sign or term of art is shown with its plain meaning in the same place. Recorded in `CLAUDE.md`. A gate follows.
- **The font is Onest** (his word, round PO), overriding the Geist pick. Latin variable subset, embedded. The product swap is a slice after the mockup.
- **Flow:** New ritual goes to the right menu; accountability becomes its own tool set beside Ritual.
- **Intake adds** the Jungian archetypes, the nine emotional axes and the six action axes, all stacked on the current design.
- **Analytics:** the glance answer sits above the fold.
- **Built as a first draft, 2 October (branch po-intake).** Three blocks stacked under the laws, in the page's own design: the archetypes, the nine emotional axes and the six action axes. Evidence only: they feed no law, no charge and no CQ. Two readings of his words are mine and open for him, in full in `DESIGN-intake-axes.md`. First, the twelve archetypes asked are the product's own twelve (`ARCH`), which has Warrior and Everyman where his list has Hero and Orphan. Second, the "six action axes" are read as the six gates (awareness, detachment, intention, ignorance, attachment, aversion), because `DECISIONS.md` says the gates are "said as action in the product" and the engine calls them "the six axes". The other candidate is the six release channels. The page is now several screens longer; the length is read off `tools/intake-stacked.js`, and the folding proposals are in the design file, unbuilt.


## Round PQ, 2 October: no percent on the headline reading; stored in the body

- **No percent on the headline coherence number.** His words: "No, it doesn't need to be a percent. Just a number." Applies to the rings, the glass bar, the Summary tile and the Compass centre, wherever CQ or DQ is the headline reading.
- **Patterns are stored in the body, at the nerve register of the seat they land on.** His words: "They store them in body. At the register at a register of the nerve." `engine/data/kb.js` Archetype entry corrected; it had said the opposite. The archetype itself still has no address and nothing to release; that structural point is unchanged.
- **Archetype questions triangulate.** A combination of situational questions, not one either/or, read the pattern of answers to place the archetype. Round PQ.

## Round PW, 2 October: referral, tiers, Discord, the practitioner's number

- **Referral grant is 25 patterns.** Settled, replacing the open 25-or-50 question.
- **There are no tiers five through nine.** The ladder stops at four. The drafted 149/249/399/699/999 numbers are dead, not a pending decision.
- **The Practitioner page shows the person's coherence number.** Settled, answering round PR's open question (the no-percent rule still applies, it is a number, never a percent).
- **"Eastern" is the date system (Chinese), not the yoga seat names.** His word: "Eastern means Chinese." The yoga seat names still need a different word; that part is still open.
- **A Discord feedback and community connection, asked for round PW.** A feedback form posting to a Discord channel, and a Discord invite/connection surfaced to users so they can reach the community. Not yet built; see the reply to round PW in `TASKS.md` for what it needs from him to set up.
- **Google OAuth is wanted**, round PW, becomes a build item.
- **Clinician and counsel review of the safety copy: explicitly not now.** Round PW, "not getting... not yet." Stays open, just not active.

## Cleanup round, 8 to 9 October: main is the line, and the defaults taken

Ruled by the owner, 8 October: main is the one line of the product, the foundation is made stable first, cosmetics come last. His words: "we need a organization and cleanup. On the main line and to pull everything in that is the most recent and up to date." The other line (`claude/laughing-feynman-xhfyj3`, tagged `fork-archive` in the notes at `999476c`) is carried onto main by hand, one piece at a time, each piece gated. Round PD still holds: the team decides and asks one question at most, only when blocked. Each default below was taken by the team in that round, is written here so it can be overruled, and is not a ruling.

- **Main is the line.** The plan is `GAME-PLAN-main-cleanup.md`; the open work is `MVP-OPEN-ITEMS-2026-10-08.md`; the review behind both is `HANDOFF-GAPS-2026-10-08.md`.
- **The name never leaves the device.** Not a new default: it is the standing ruling above ("The name never leaves"). Applied to the sync design and to every sentence a person reads.
- **The modelling switch is removed and the policies stand.** The policies say no model is trained on stories and research sharing is off and not offered at launch. The "Improve the Models" switch read by nothing, so it is gone from the source. Overruled only by the owner.
- **Schema version 2 keeps being written.** Version 1 still loads. Taken as the default so the sync design is not blocked; the owner's schema v2 ruling stays open.
- **The crisis check is recall first, and a one way pause.** It shows 988 and 741741 where a question would be, never locks the person out, and always lets them keep writing. A false positive costs one question not asked. The phrase list awaits clinician review, which the owner has ruled "explicitly not now" (round PW).
- **Retention after delete is 24 months**, as the owner already accepted. Enforced, not re-asked.
- **"Diagnostic" leaves everything a person reads.** The word stays only in internal identifiers. The FDA wellness line is the reason; the product is a self report instrument, not a medical device.
- **The first visit sends a random code, the topic picked, and finish marks.** Never a story, never a name. The privacy words say so in plain sentences (round of 9 October, `tests/copy.js` holds them).
- **A rollback is a stopgap.** The fast route is a `workflow_dispatch` with `rollback_ref`, which publishes a commit Cloudflare already ran in production, with the gates skipped, until the next push to main publishes main's tip. A revert pull request makes it stay. Tested 8 October by re-running the last good deploy.
- **Merging is the lead's, with gates green.** Merge only when every gate is green on the merged commit. The one exception is design gate 13's frame rate check and the fade timing check, each passing when re-run alone, both lines pasted in the pull request. Never a whole gate, never a check the diff touches.
- **Open, and the owner's:** the MOB repository is public and GitHub Pages is on (`has_pages: true`); the default taken is to make the repository private and switch Pages off, which only the owner can do. Branch protection on `main` (a GitHub setting) is also the owner's.

## 9 October: the crisis check waits for the MVP beta

- **The 988 and 741741 crisis check is deferred to the MVP beta.** The owner, 9 October: "I don't give two shits about the emergency hotline stuff... We'll save it for the MVP beta." Built and parked, not deleted: branches `claude/b2a-crisis` and `claude/b2a-crisis2` hold the engine function, the Story page, nine more boxes and `tests/crisis.js`. Nothing of it is on main. The ten `xf` cases in `tests/engine.js` stay expected red, and the floors file caps expected red at 10, so they cannot be forgotten. This supersedes the default "crisis check is recall first" in the entry above until the beta; the phrase list still awaits clinician review (round PW).
- **Consequence the team recorded once, for the owner's information:** until the beta, the live app shows no crisis line to a person who writes about hurting themselves. **Overtaken in part, 3 November:** that stopped being true when PR 108 merged. What shipped is the phrase stop, not this entry's automatic detector: a closed, clinician-reviewable list of exact phrases about ending a life or danger now, matched by the sniffer's existing rules (a "no" cancels it, someone else's words don't count). On a match the Story page now shows one line and a Reach someone now door; see "Words about ending a life or danger now get no release, 17 October" below for the fix itself. The automatic, behavior-based detector this entry describes is still deferred to the beta exactly as ruled 9 October.

## Profile sync, 9 October

**Priority order, ruled 18 November.** His words: "Focus on the cosmetic bugs and visual enhancements. Prioritize all of those first. And then let's get that release engine as Source AI, in behind that." Cosmetic bugs and visual work (the dashboard bottom row and left rail redraws already in progress, card redesigns, stray-visual defects like the unmeasured text and scrollbar between the Path/Boundary/Body cards) come first. Wiring Source AI into the release engine (the sniffer's findings driving real release offers, the evidence bus and the 96-pattern library already built but not wired, the Avatar page's own Source AI corner and sniffer-to-bank line) is next, queued right behind it, not started ahead of it. Read as a sequencing ruling, not a scope cut: nothing already named in either area is dropped.

**Device sync, scheduled post alpha. Ruled 18 November.** His words: "Add the device sync post alpha." This is a timing ruling, not a design change: the code to pull a person's story onto a device that does not already hold it exists and is wired (`authProfileSync`, `profileSyncImport`, `ui/auth.js`), gated behind one constant, `PROFILE_SYNC_ENABLED=false`, with the reason already written beside it: "profile sync is not part of alpha... keep this false until privacy copy, consent and retention are approved together." That reason still holds and is now dated: not before alpha closes. The flag stays false through alpha; flipping it, and writing the consent/privacy copy it needs first, is the first real piece of post-alpha accounts work, alongside the paywall flip in the same area (`TASKS.md`, accounts-auth and accounts-paywall). Found this round because signing in on a device with no local record read as a bug ("my account's not being set up") rather than the device's own first run; the fix shipped the same night is only the honest message (`authSyncNote`, commit `4ef5c88c`), not the switch.

**OVERRIDDEN, 21 November: sync is on, on temporary consent words, pending legal review.** His words: "let's approve the privacy copy for now. We'll have a lawyer review that later. This is another one of those notes where, again, add a note that needs to be reviewed by legal, but that shouldn't stop us from moving forward. We can use temporary consent privacy wording for now. And don't ask me each time." What was built on that ruling (branch `accounts-switch-on-21nov`, both repositories):
- `PROFILE_SYNC_ENABLED=true` in `ui/auth.js` and `PROFILE_SYNC_ENABLED = "1"` in reboot-os `atuned/server/wrangler.toml`. On for the product, never a default for a person: nothing leaves a device until the person signed in turns on Keep my record on my account (Settings, Account), beside the words in `SYNC_CONSENT_SAY`. The yes is held per account on the device, against `SYNC_CONSENT_V`; when counsel changes the words the version is bumped and everyone is asked again.
- The name is never sent, applying "The name never leaves" to the sync: the profile name and the first, middle and last name are taken off before a push and this device's own put back on a pull. Birth details are sent, and the words say so.
- Off removes the account copy (a removal sent to the server), and Delete this account removes it too.
- Conflicts, decided by the team as the default (he can overrule): anything that only goes up merges by `ladderKeep`, as built and proven; a story or a snapshot one side holds and the other lacks is never erased. The pull, or the push, is held, nothing is replaced or sent, and the person is told by count on the status line and on the Account group (`syncAtRisk`, `engine/ladder.js`). There is no "choose which copy" control yet, so a held pair stays held until one side is changed; Export this record is named in the message as the way to keep a copy.
- The privacy page says the same, `PRIVACY-POLICY.md` sections 2, 3, 4, 6, 7, 8 and 12, and its counsel notes carry the review owed. The terms page still says paid plans are not open, and was not changed.


## Sniffer, 9 October: the audit checked, and the defaults the seats took

The owner supplied a sniffer design and gap audit (8 October) and asked for a review, a strategy, handshake notes and an entry in the sniffer documents. All of it is in `REVIEW-sniffer-audit-2026-10-09.md` and `HANDSHAKE-sniffer.md`. These are seat rulings, taken because the owner's order is that the seats decide and ask only when blocked. The owner may overturn any of them.

- **A denial is kept and shown, and never scored.** "I was not angry" stays in the entry as a named and denied mark and adds nothing to any reading. This ends a disagreement that was already on the Story page, where the word is drawn struck and the score still counts it.
- **Another person's action is held out of the writer's field.** A clear third person subject holds the charge word out, lists it as about someone else, and never scores it on the writer. No subject, or a first person subject, is the writer. This is guard 2 of the sniffer spec, "never score another person", which was broken.
- **An axis the person named is not an address the person named.** No screen says the person said they carry an address they did not name.
- **Tense, intensity words and the frame layer wait.** Not in alpha. Tense and intensity are specified; the frame layer needs a held set that does not exist yet.
- **The route of the aggregate result into the Mirror, the Release Engine, verification and the Trace graph is after alpha.** The Story page works today from the parser; the aggregate is used by the Day One tutorial only.
- **Still the owner's, and reported as conflict or unread until ruled:** the law divisor (E43), where Joy sits, where Surprise sits, Avoider versus Innocent, how a stance entry that names no feeling is read, and the four canon files that are missing from the repository.

## Audit Dev 1 to 6, 9 October: what the five reviews settled

- **The audit's profile sync findings (P0-03, P0-04, B11.1 to B11.3) rest on a premise main contradicts.** Sync does not run. They become real on the day sync is switched on, so they are filed under the sync design block, not under alpha.
- **"Skipped" is not stored as a verification state.** `engine/practice.js:150-160` refuses it on purpose; the audit's ask is recorded as a default taken, with its cost, until the owner says otherwise.
- **P0-06 (the golden journey) gates alpha only as G0, G1 and G5.** The rest of the chain is public-launch work. Default taken.
- **The cheaper Mirror default:** one question per run, with a shared run key on its evidence rows so three rows are not read as three confirmations. Per-address answers wait for the owner.
- **Points exist only as a ruling** (they only rise); nothing is built until accounts. "Sight is not for sale" stays reversed (1 October).
- **Open and the owner's:** D1 to D7 in `REVIEW-audit-2026-10-09/pass3.md`, each with a default and a cost; the law divisor (E43); Joy, Surprise, Avoider versus Innocent.

## The voice is ElevenLabs and there is no fallback, 9 October (P0)

His words: "fix the 11 Labs voice. The audio is still defaulting to the Claude default voice, and I want that removed so that it, there's no fallback to it. Add that to your P0. It's a blocker." This repeats round NS ("swap out the voice, the Claude voice, with the 11 labs voice"). The "Claude default voice" is the browser's own built in speech, which the release used whenever the studio voice was off (its default), nobody was signed in, or the studio voice failed.

- **The browser voice is deleted, not hidden.** No call into the browser's speech remains anywhere in the app or the funnel pages. `tests/voice.js` scans the source for it and plants a spy where it was; it fails if anything touches it.
- **One switch, on by default, and the person's.** `Voice` in the release panel. The second switch ("Studio voice", off by default) is retired; `ui.studio` stays in the record only so older records load. The note beside the switch says who speaks and what they are given, before a word is spoken, as the privacy page already promises ("the voice that reads a release ... says what it sends where you use it").
- **A line is spoken by ElevenLabs or it is not spoken, and the screen says why.** Signed out: the switch says "Sign in to hear it. Until then the run reads on the screen." Server refusing: the status line says the run reads on the screen, the server is asked once and not once per line, and the walker keeps the reading clock. Nothing else ever speaks.
- **No sign in. Ruled by him the same day: "the 11 Labs voice should be automatic. I don't want it to have to sign in or anything special."** The first cut made the voice need an account, to protect his ElevenLabs bill. It now works for everyone, and the bill is protected another way: the browser makes a random device code once and keeps it; the server holds each device to 20000 characters of new synthesis a day, each network address to 60000 (hashed with the day, so it cannot be followed), and the whole server to 300000 (his ceiling). A signed in person is held to the account's 20000 instead. A line already rendered is served from the cache and costs nothing. All five numbers are plain settings on the Worker he can change without a code change.
- **Defaults taken, each his to overturn:** (1) his own recorded welcome stays his, unchanged. (2) The three ceilings above. (3) A person with the voice on and no sign in sends each line to ElevenLabs through our server; the switch beside the voice says so before a word is spoken, as the privacy page promises.
- **What only the owner can do for it to speak:** the ElevenLabs API key and the Voice ID, as two GitHub secrets on the Reboot-OS repository. Steps are in Reboot-OS pull request 13.

## Where a first visitor lands, and where they left off, 9 October

His words: "when a first time user goes from the funnel to the questions to the app, I want them to start on the summary screen. For the first time after that, it'll just be persistent to wherever they left off. But we want to give them right away information on their summary reading."

**Changed 23 October in one place:** a device with no memory opens on Discover now, not the Field. The first arrival still lands on Summary once, as below. See "Discover is the journal, imprints and release", 23 October.

- **First arrival lands on Summary, once per device.** Two doors send it: the record arriving in a link from the funnel, and the first run closing. Summary shows the reading at once.
- **Every open after that is where the person left off.** The last surface is kept in the browser's own store, not the record. Settings and the practitioner page are never remembered. A device with no memory still opens on the Field (the 19 September ruling stands for it).
- **Held by `tests/landing.js`**, which fails on the build from before this change.
- **Also on 9 October, his ruling: the cosmetic mockup picks are dropped.** The left menu A to D, story layouts E to H, onboarding round 2, the teachers panel, masks by tier, Summary readout and Compass layout B are not being built. The next round starts by cleaning up the interface and menus: removing what is exposed and does nothing that matters. His feedback drives it.

## 16 October: crisis button, energy words, percent, the legal pages

Ruled by the owner on 16 October, in his words, and recorded the same day.

- **A crisis button in the welcome, chosen by the person.** "Maybe it belongs in the pop-up, the welcome. Maybe it's an option. Is this a crisis? Hit that button. Tell me about it. Do you need immediate emergency contact, or would you like to talk it through? It's always a story." This is a plain button the person presses, with two ways out: reach someone now (988 call or text, text HOME to 741741, 911 in danger) or talk it through (it goes to the Story box). It supersedes the 9 October deferral for the button only. The automatic detection that reads what a person writes (the branches `claude/b2a-crisis` and `claude/b2a-crisis2`) is still deferred, and the ten expected red cases stay.
- **"Collapsed" goes.** The lowest band is renamed Contracted. His reason: "the energy wants to expand, not collapse".
- **"Your energy", not "the field", in a reading about the person.** "Your energy leans malignant", because "energy is more natural. Field is just too abstract." The tab called Field keeps its name. **The words benign and malignant were ruled OVERRIDDEN 30 October**, his words: "Yeah, change it to positive and negative. We need to start changing the kind of religious tones." "Your energy leans" still stands; the word after it is positive or negative now, everywhere it shipped, including the glossary meaning printed beside it. Kept here for the record, since this line was the one place that written ruling never got updated to match, caught 31 October when he found an old build still showing the old words and asked whether the rename had actually landed anywhere.
- **Every score, weight and measure prints as a percent.** "Instead of 0.0, site wide, we need to convert those numbers into percent. I think it's a more natural language for people to understand. So we need to create a framework and a formula and to make sure that all of our elements are percent-based. If it says 6.2, then we should change that to percent. If it's 112 patterns, just leave it alone. Or, sorry, chakras, leave it alone." Counts of things stay as counts. The percent printed is the fill of the ring or bar drawn for that quantity. A change is said as before and after. This supersedes round PQ's "just a number" for CQ and DQ, the 9 October no percent ruling, the 15 October P0 item that took the percent signs off, and the 16 October whole number weights (MOB PR 83). The 14 October ruling of no raw scores stands: a percent of a defined maximum is not a raw score.
- **A privacy policy and terms are required, and served.** "It's very important to us. Transparency is important to us. We also need our terms. We're not a clinician. What we are is a practice based off of direct experience that has been tested out in the field." The pages were drafts in `funnel/legal/` that the deploy never copied to atuned.world. They are served, linked and made true. Efficacy words ("highly effective, rapid") are left out of the legal text on purpose, because a terms page that promises results contradicts "not a clinician"; they stay his for marketing pages.
- **Open, not ruled:** sign in with Google or Apple is not built (email and password only); whether to add it is open. Password reset by email needs a mail key on the server that is not set; until it is, reset answers 503.
## The percent framework, 16 October (the ruling is recorded in the entry above)

Built as phase 1 on `claude/percent-framework`, MOB PR 88. No screen changes in phase 1.

- **One formula and one table.** `pct(kind, value) = clamp(round(100 * (value - lo) / (hi - lo)), 0, 100)`, with lo and hi per kind in `PCT_KIND`, `atuned_src/engine/pct.js`, each citing the engine line that bounds it. `fmtPct` prints `62%`, and a figure that rounds to nothing, or an unread profile, prints the en dash and never `0%`. The rule, the registry and the one cap are in `HANDOFF-2026-10-15/PERCENT-FRAMEWORK-2026-10-16.md`; every place a number is printed is in `PERCENT-INVENTORY-2026-10-16.md`.
- **The percent printed is the fill of the ring or bar drawn for that quantity.** What is read and what is drawn agree.
- **A change is said as before and after:** "CQ moved from 58% to 61% since last session", never "up 3".
- **Counts stay counts:** addresses, patterns, stories, days, items, answers, laws, the nine axes, the seats and their names, tier numbers, prices, versions, dates, ids, coordinates and geometry.
- **The "points" unit goes.** The headroom (`exHeadroom`) is on expression's 0 to 100, so "3.0 points of your coherence" is 3%, and under 1% no sentence is printed.
- **CQ and DQ print as N% everywhere.**
- **What it supersedes** is listed in the entry above: round PQ for CQ and DQ, the 9 October no percent ruling, the 15 October P0 item, and MOB PR 83's whole number weights. The 14 October no raw scores ruling stands.
- **Phase 1 changes no screen.** It adds the engine file, its gate and the two documents. Phase 2 moves the renderers and flips the tests that hold the old forms.
- **Open, the lead's or his:** the one cap (several entries summed at one address, capped at 10); which of two archetype figures the person reads; whether the Summary plate returns to a percent on a quiz only record; inputs answered on 0 to 10 stay as they are (default taken).

## What an archetype's percent means, 16 October

His words: "we want to see how much of a person, the archetypes themselves should be 100%. The limiting beliefs are going to drag it down. So the archetype is just the archetype. The percent should show where they are based off their story. So you may start off at 100%. And over time, watch it diminish. And as you go through your recipes, watch it rise. It is least as things never lying to you."

- **An archetype's percent is how fully it is expressed.** 100% with nothing held. It falls as the person's story puts charge (limiting beliefs) where that archetype acts, and rises as they release (recipes, practices).
- **It is not a share of the twelve and not a measure against the strongest.** This retires the 16 October framework recommendation to print `affinity` everywhere: `affinity()` (`engine/core.js:403`) is the soul map's lean, set by the blueprint, and it does not move with story or release. It still decides which archetype is first and second; it is no longer printed as a percent.
- **Where an archetype acts is its seat**, `ARCH[i].b` (`engine/data/canon.js:418`), the owner's ruling "the warrior's root, the sage is crown, the mage is third eye". The engine has no honest archetype to domain to seat chain: the wheel draws archetypes in list order over addresses laid out by seat, so the sector each covers disagrees with its ruled seat for ten of the twelve. No table ties an archetype to a mask.
- **Archetypes that share a seat read the same percent** (Warrior and Everyman at the root, Creator and Explorer at the sacral, Caregiver and Lover at the heart, Rebel and Jester at the throat, Sage and Innocent at the crown). That follows from the seat ruling; a finer split needs a ruling on what separates them.
- Built as phase 1b, engine only: `archExpr(i)` in `atuned_src/engine/archexpr.js`, registry kind `archetype`. No screen changes until phase 2.

## Worked examples are show only, at every tier, 16 October

His words: "something we need to do with those user profiles where the customer who selects any of the tiers cannot run a profile's inference. And for show only. Otherwise, that's cheating." And, the same day: "what I like about that is it allows people to see the patterns. But not run them. If you're a tier one, it allows you to see what you're missing as a product."

- **A worked example is show only, for everybody, at every tier.** A worked example is one of the roster profiles in `PEOPLE` that is not the person's own (`p.you` false). A person may open every reading on it: the Field, Summary, Analytics, Compass, the body map, the bank and the vault, its rituals. Nothing may be run on it: no story commit, no release, no intake or avatar answer, no ritual or accountability write, no import into it. Otherwise a free person could borrow an example's tier four sight to read their own words, which is the cheating he named.
- **This keeps the 2 October ruling and narrows it.** "All of the personas profiles that we have are all tier four, they're all unlocked" still holds for what an example SHOWS. What changed is that it no longer RUNS anything.
- **The example is the product's own preview.** A person on any tier sees, on an example, everything tier four reads, and cannot run it. So a refused control says what it would do on the person's own profile, in one plain sentence, and, only where the person's own plan does not already show every layer, which plan opens the next one, read off the sight table (`SIGHT` and `planNextSight`, `engine/plan.js`). Running a story or a release is never tier gated (every plan runs them, inside its allowance), so the line never claims a plan is needed to run one. No urgency, no countdown, no guilt.
- **The person's own profile keeps its own tier exactly as before.** Visiting an example never moves it.
- **One guard, in the engine.** `showOnly` and `showRefuse` (`engine/showonly.js`) refuse every engine writer while an example is loaded, so a control added later is refused too. Held by `tests/examples-showonly.js`.
- **Default taken, recorded as his to overrule:** the practitioner page is not affected. It reads examples and writes only its own notes to the device, never to the example.

## Words about ending a life or danger now get no release, 17 October

A seat decision, taken by the team on the round 3 plan's decision 1 default (a), with Emmy's wording. Not the owner's ruling. He reacts to a preview build and may revert it. The automatic crisis check he deferred on 9 October stays deferred.

- **A closed phrase list, not a detector.** `SAFE_WORDS` (`engine/data/safe.js`): words about ending one's own life or hurting oneself, and danger now ("I never feel safe at home", "he threatened to kill me"). `srcSafe` (`engine/safe.js`) reads them with the sniffer's own rules: a no denies it, someone else's words do not count, a quoted line with someone else or a book or film as its speaker does not count, a short list of idioms ("I want to die laughing", "killing myself at work") does not count. It scores nothing about the person.
- **On a match the reader reads nothing.** `parseStory` returns an empty reading, so no release is offered off that entry anywhere, Source AI asks nothing, and the laws and leans do not move. The entry is still saved exactly as written when the person presses Commit.
- **The Story page shows one line and one door in its place.** "It is saved. If you want a person now, 988 answers by call or text, any hour." beside Reach someone now, which opens the crisis panel on the numbers. No modal, no sound, no red, no "we noticed". It shows once and nothing escalates. The release column stays reachable and is not offered.
- **Nothing about a match is stored.** Not on the record, the draft, the export, the outbox or the server. `tests/safepage.js` holds that the export and the whole browser store are the same with and without it.
- **How to turn it off:** set `on:false` on a family's row in `SAFE_WORDS`. One table, one line each.
- **Taken up by the owner, 3 November.** After typing a harsh test phrase into the Journal on main and getting no safety response, his words: "let's go ahead and complete 108 and get it wired in." So whether this stays is answered. It was brought current with main that night (the Journal is a spoken conversation since 28 and 29 October, and the line now stands in the conversation in place of Source AI's reply, with the person's own turns still on the page). The automatic detector of a person's state is still deferred and still P3 (30 October); this is the phrase stop only.
- **Still open, his:** whether the first run should draw the line too (today it only reads nothing there, and its top bar already carries the crisis button); whether the phrase list goes to a clinician (round PW ruled that "explicitly not now").

## The personas decide, the owner reacts, 17 October

His words: "I'm a reaction person. Emmy's running these designs, and she's got Jimmy Ivy [Jony Ive] and a bunch of other people. If you're asking me stupid-ass questions that these personas should already be able to answer, then we've got a problem."

- **Design, copy, layout and product-judgment questions are answered by the personas** (Emmy and her lenses, and the directors), not put to him. The seat picks the persona's answer, builds it, and shows him a picture or a playable file to react to.
- **He is asked only for four things:** money (prices, spend), legal wording, safety consent, and facts only he can know (his own history, who he knows, what he intends).
- **A reaction is the unit of input.** He reacts to pictures and files. A mockup round ships with a recommendation the personas made, so his reaction is to something chosen, not to a menu.
- **This sits on top of round PD (ask at most one question, only when blocked) and round PL (deliver, do not point).** It narrows what counts as blocked.
- **Same day, the tier names:** "There are four tiers. Free, tier one, tier two, tier three, practitioner." The top rung formerly called tier four is named Practitioner for display. See the entry that renames it.

## The top tier is named Practitioner, 17 October

His words: "There are four tiers. Free, tier one, tier two, tier three, practitioner."

- **The rung that was called Tier four is called Practitioner wherever a person can read it**: the tiers page, the plan sheet, the status line that refuses its checkout, the funnel's tier page (`funnel/buy.html`) and the name the Stripe setup tool gives the product (`tools/stripe-setup.js`). Free, Tier one, Tier two and Tier three keep their names. Practitioner means the rung for somebody who leads other people: manage profiles, build rituals and build accountability for the people you lead.
- **The display name moved and nothing else did.** The key is still `four` in `PLANS` (`engine/plan.js`), because a key is identity: a record's `plan.tier` holds it, the worked examples carry it, and Stripe finds the price by the lookup key `atuned_tier_four` and the server's setting `STRIPE_PRICE_FOUR`. Renaming it would read every record already on the rung as a tier this build does not know.
- **The price stays 99 dollars a month and the rung stays closed until built** (`built:false`, round PK, "tier four is closed until built"). `planBuyable('four')` still answers no, and a press still refuses with "Practitioner is not open yet. It opens when the lead suite is built. Nothing was charged."
- **Stripe is outside this repository and was not touched.** No live Practitioner price exists yet. Whoever creates it names the product Practitioner (the tool now does). If a test mode product was already made as "Atüned tier four", it keeps that name until someone renames it on the Stripe website, because the tool finds an existing price by its key and never edits a product it has made.
- **This supersedes the "tier four" wording in earlier entries without rewriting them.** Rounds PK, PW, the 1 October sight and price rulings and the 16 October show only entry above say tier four and still hold for the rung keyed `four`. Code comments that quote those rulings keep his words as he said them.
- **Held by gates.** `tests/engine.js` checks the rung keyed four is named Practitioner and that no plan row says tier four. `tests/copy.js` fails any surface of the app or the funnel that prints "tier four" or "tier 4".

## The allowance, five seats, 17 October

His words, the question this answers: "what patterns does a person have access to per month? ... once they run those patterns, they get a maximum of 400 unique patterns per month. So they can rerun the patterns that they've already generated, but new ones, they will not be able to. It's one of the reasons why you want to clear the ones that don't work to make space for the ones that do work. ... And if a person wants to run, then shame, but they only have 50 patterns left, then what happens? To say you're out of patterns for the month. ... What if I don't want the user to have to engage? ... Now let's tease out a few mechanics here that will help reduce friction and help me resolve this."

Five seats read what the code does (the game director, UI and UX, sales, the AI director, and Emmy) and agreed. A pattern here is one unit of the allowance: one line at one address down one channel, counted the first time it is opened. An address is one of the 112 spots in the body; a channel is one of its four tracks, left and right release, left and right reframe.

**Built, branch `claude/allowance-fixes`, held by `tests/allowance.js`:**

- **A run opens whole addresses only.** One address is four patterns, both sides and both tracks. When the allowance cannot cover everything picked, the run takes as many whole addresses as fit, heaviest first, and never one channel of an address without the rest (`meterPlanWhole`, `engine/schema.js`). It used to cut key by key: three left opened three of one address's four channels and dropped its right reframe.
- **No address is released that was not charged.** A new run kept every picked address in its queue and released the charge at all of them when it ended, so eight picked against three left released eight for the three patterns one address was charged. The queue is now what the plan reaches, for a new run as it already was for a rerun, and the end of the run cuts it again for any route that skips that (`relReached` and `relCoolDown`, `ui/release.js`).
- **A shorter run says so before Run.** One line: "This run opens 2 new addresses. This week has room for 2, and you picked 3." It names addresses and room and never a price.
- **The empty card hands over a rerun first.** "Rerun these" is the first press, filled, one tap from the empty card to a running rerun, and it spends nothing. When nothing picked has been opened it reads "Rerun your heaviest" and reruns the heaviest addresses already opened, so the first press is never dead. Then Close, then "See the tiers", last and small. The words: "This week's new patterns are all opened. Everything you have opened still runs, free, as often as you like. New ones arrive on 24 Oct 2026." The day is the plan record's own (the paid period's end, or free's next week); with no day on the record the sentence is left out. The crisis door is on the card, and Talk it through closes the card on the way to the Story box. The story was saved when it was committed, before any release.
- **A paid tier at nought is never told it is banking.** The plan sheet said "0 left this month, banking toward a run of 4", and paid tiers carry nothing over. It says "0 left this month. New ones arrive on" and the renewal day.
- **Pattern means the allowance's unit on the release card.** The card printed "200 patterns" for a run that spent four, because it counted release lines said, every pass. It says lines now: each group, the summary, Remaining, the closing and the results. The dose field says "Times said". Engine keys are untouched.

**Default taken, his to overrule: free restarts from the day a paid plan stops.** Dropping from paid to free charged everything opened while paying against the free weeks: 1,500 opened read nought left for about 140 weeks, which is a penalty for leaving. Now ground opened before the stop is the person's and reruns free, and the free ten a week count only from the stop (`planFromServer` and `planFreeFrom`, `engine/plan.js`). This is the sales and UX seats' recommendation.

**Picked, and holding:**

- **Clearing never refunds allowance.** A refund makes 400 unlimited: clear 400, open 400, again. Clearing, when it is built, only trims what a rerun replays.
- **A rerun of anything opened is always free.** Ruled 18 and 19 September, and the empty card now leads with it.
- **Stories and the crisis door are never gated by the allowance.**
- **No refill packs and no borrowing.** A refill sold at the empty moment sells to somebody mid charge; borrowing is a debt next month opens on.

**Not built, after alpha:**

- Carry over for paid tiers, capped at one month's grant.
- Make room: trimming the rerun hand by weight, per the 19 September ruling ("what a person marks heavy stays, what sits light drops off first"), optional and never in front of a run.
- A chosen rerun: picking which opened lines a rerun says.
- Grouped runs by cluster, only over links the person's words named or they said yes to.
- A cap of 25 on free banking (one full run). Today it has none: a year unused banks 530.
- A prorated upgrade mid month. Built the same day, in the entry below.

**Not built, because he ruled the other way: the cost line under Run.** The seats asked for "Opens 12 new. 388 left this month." under Run in the normal case. He took that line off this card at round IG, 27 September: "Cost runs left, that goes away. And this, just, run release button." `tests/functional.js` holds his cut, so it stays off. It is not put to him as a question (the personas ruling above). A reversal of his own cut is not the seats' to make silently either, so it waits for him to react to the two cards side by side: the card as he cut it, and the card with the line.

**The risk all five named.** Only 65 different sentences sit behind the 21,400 slots one person can open, so a "pattern you have never opened" is often words already heard. Selling never opened patterns is not honest until slots carry distinct sentences. Checkout stays closed.

**Still open in the words:** the glossary defines a pattern as "a reaction you keep having, and the instrument places it at one exact spot in your body", and "Your patterns" is a surface of its own. Making pattern mean the allowance's unit everywhere would reword those, which is his to rule; this round moved only the release card's counts.

## Patterns follow the money, 17 October

The pay cycle run in Stripe test mode (Reboot-OS workflow "e2e paycycle", run 39054584771, 26 steps; Stripe test mode is fake money and a fake calendar) fed the server's own answers into this app's plan arithmetic and found three steps red in it. The server now says, on every account, what was paid this month and when the tier last changed (Reboot-OS PR 67). Each field is optional, and an older server that sends none of them is read exactly as before. Held by `tests/money.js`, which read 24 passed and 27 failed on main before the change.

- **A refused card opens no new patterns (step e1).** Stripe moves the billing month forward on the renewal day even when the card is refused. The app opened a fresh month on it: 100 left became 400 of 400 with nothing paid. Now everything already opened still runs and what was left stays left, and new patterns wait until the bill is paid; the read after it is paid opens the month. Billing's State row says, for as long as it is so: "the card did not go through. Everything you have opened still runs. New patterns wait until the card does, and Manage billing replaces the card." (`planFromServer`, `engine/plan.js`; `planSection`, `ui/panels.js`.)
- **Default taken, his to overrule: a tier change adds only the share the money covers (step f2).** The month's grant moves by the difference between the two tiers' grants, times the share of the month still to run at the change, which is the same arithmetic Stripe bills the change by. What was opened stays opened. On the run's day 75, tier one to two with 200 left and 0.5484 of the month to go: 200 plus 219, so 419, where the app showed 800. The sales seat's example, day 20 of 30, one to two: 133 more. The next renewal is the new tier's whole grant. A downgrade takes the same share off, never takes back what was opened, and never leaves more than the lower tier's whole grant to open; so tier three spent, down to one and back up on one day, which Stripe nets to about nothing, opens nothing, where it opened 400 and then 1,200.
- **An ended plan reads free with free's own allowance (step h).** Free restarting from the stop day was built in the entry above. What remained: a plan was only as ended as the last read of the server, so a device signed out or offline kept a stopped plan paid for ever. The end date is read now. A stopped plan ends on its end day exactly. **Default taken, his to overrule: a plan that renews gets three days past its period end before an unread device treats it as ended**, the same three days the server gives an App Store or Google Play plan, because a renewal this device has not read yet is not an ending. Ended either way, free counts from the end day and is never charged for what was opened while paying (`planPast`, `PLAN_GRACE_MS`, `planAllowance`).
- **Every new field is checked where it comes in.** A wrong type or a value out of range is refused by name and nothing on the record changes, never rounded into range. The record itself gains no field, so the saved format does not move.


## Percent phase 2, 17 October: defaults taken, each his to overrule

His words, 17 October: "knock out that percent framework... the percent is how we want people to read the different aspects of the software." Phase 2 moves every screen that prints a score onto the registry (`engine/pct.js`), one pull request per group of screens. The plan is `HANDOFF-2026-10-15/PERCENT-PHASE-2-2026-10-17.md`. These are the team's defaults, taken so the work is not blocked; none is a ruling.

- **No red on a percent.** A ring that prints a percent draws its own colour at every fill, never the alarm red. A high percent in red reads as a failed mark, and the product does not grade people (round OB6's reason: denying a grade plants the idea, and so does a red score). The alarm law stays for a ring that prints anything else, and the rule that a good end reading is never red stays. Held by `tests/pct.js`, part A. If he wants a heavy weight to warn, the next step is a word beside the percent, not a colour on it.
- **Band names stay as they are.** Severe, Corrupt and the other tier names on the coherence ladder (`TIERDEF`, `engine/data/canon.js`) are unchanged. Flagged because a band name beside a percent reads more like a grade than it did beside a bare number. His to rename.
- **The Summary plate prints CQ as a percent once every law is answered, and the word (early, partial) before that.** Before every law is answered most of the figure is the default answer, so printing it would claim a reading not taken. The 14 October no raw scores ruling stands: a percent of a defined maximum is not a raw score. Built in slice 2.
- **The line at 4 reads 40%.** A charge "reaches 4 and starts to cost your body" becomes "reaches 40%".
- **The one cap stays at 10** (several entries added up at one address print as a percent of 10). Unchanged from phase 1, still open for him.
- **The release screen waits for its own rebuild.** Its results page and carousel are being rebuilt by another seat, so `ui/release.js` is not touched by phase 2; the percent items it needs are listed in the phase 2 plan for that seat.

## The full stack, nerve to Character, ruled 23 October

His words, close to verbatim, called canon and ordered locked in: "Our
stack goes psychophysical, that's nerve, to super complex, deep
psychological, it's our archetypes to domains, and then we have our
energetic... From fetter to super complex. After the super complex are
the masks. The mask layer is the hybrid. Then one up from that is the
archetype to the spiritual. And then at the very top is the character.
So the whole thing goes from nerve to character."

This settles the one point every earlier reconciliation this session left
open. Super complex and Character are not the same rung. The ordered
stack, bottom to top:

1. Nerve (node, fetter), the psychophysical floor.
2. Saboteur, complex, hyper complex.
3. **Super complex.** Two or more hyper complexes combined. This is the
   rung the running engine currently builds and calls Character; it is
   being renamed, not newly invented, since the arithmetic (two hyper
   complexes pairing) already exists and already matches his
   description.
4. Masks, "the hybrid" layer.
5. Archetype through domain, "deep psychological," running up to what he
   calls the spiritual.
6. **Character, at the very top.** Above masks and above archetype
   through the spiritual, not a direct pairing of two hyper complexes.
   His own 27 September words already on record, "the character is a
   total sum of the all of it," read correctly under this ruling as the
   whole person, everything below it taken together, not a fourth
   rung's arithmetic.

Open, not decided here, his to rule on when asked rather than guessed at:
exactly where the "energetic" band he named sits against this ordered
list, since the explicit sequence he gave does not mention it by name a
second time; and what Character computes, if it needs to compute
anything beyond naming the whole reading, now that it is no longer the
super complex arithmetic. Both logged as open rather than assumed.

### Built the same day, and what each open point landed on

- **The rename.** The rung `compute()` builds by pairing two hyper complexes (`r.sups`, kind `sup`) is called the super complex everywhere it is printed or named: the Field bar's innermost switch (Super complexes), the right rail's stack tab (Super, beside Hyper), the run cards and the pattern drill (Super-complex), Summary's chain, Analytics' ring, its card and its session rows, the record card, the Dial's callout, the depth menu's Chains line, the tiers page and every lock sentence (`SIGHT` in `engine/plan.js`), the meaning table (`engine/data/gloss.js`, a sentence of its own), and the trace graph's type (`super_complex`, in `engine/trace.js` and in the trace TDD's section 16 and 17 blocks, which `tests/trace.js` reads). The arithmetic and the wiring under it did not move: the same pairs, the same weight line, the same parts.
- **The keys did not move, on the identity rule.** The kind `sup`, the Field layer key `character`, the history row's `ch` and the codes layer's `family-pair` kind are identity: compared by the gates and the code, and `ch` is stored on every history row a record holds. A key is never renamed for a word, the rule `TAB.INTAKE` and the `seats` key already follow. Each one carries a comment saying it is the super complex. The trace graph's algorithm number stays 4: a rename is not a new derivation, and no graph the product builds or stores holds a rung.
- **What Character computes: nothing new.** Character is the whole reading, everything `read()` returns for a record, taken together. It is not a fifth rung, not a stored value and not a node type in the trace graph; a record carrying a `character` node is refused by name. His 27 September words ("the character is a total sum of the all of it... You're actually rendering a visualization of what all the masks look like, and what's running it") and the placement above agree on that. No arithmetic was added, because none was ruled, and a stored sum of everything would be a second copy of the reading. Its meaning sentence now says the whole: "Character is the whole of you, added up: your charge, the patterns running on it, your masks and what you were born with."
- **The Character page keeps its name. Decided, not asked.** Round LP named it ("all of those form the character. So that's the character page. Let's rename masks there to character"), the 27 September ruling describes what it draws, and the placement above puts Character at the top as the whole person, which is what the page draws: the 112 addresses, the saboteurs dimming the body, the masks, coherence and vitality. The collision was the rung printing the same word, so the rung gave it up. Renaming the page to Masks would have reversed round LP and left the top of his stack with no place on screen. `tests/stackname.js` holds it: on every tab, with a person whose reading reaches the rung, the word Character stands only on that page, its door, its rail section and the Play section's title.
- **Two more things called character, found and fixed.** The Compass's two name panels told a screen reader "Characters" for the teachers; they say Teachers, the word the rows themselves use. And the age ladder's seventh year, "Who did you pretend to be, and who did you refuse to be?", was labelled "the first character"; it is "the first role". The everyday word stays where it means a person's nature and not a thing on screen: an archetype is one of the kinds of character, and the ego is the mask your character wears.
- **Still open, and his.** Where the energetic band sits in the order, logged above. Whether Character should ever print a figure of its own, one number for the whole person, which would be new arithmetic and his to define. And the mark the super complex wears is the ring in a ring it wore as Character; whether the rung keeps it is a design question nobody has put to him.

## The fetter's two poles are a nerve's freeze or flight, neutral at the centre, 27 October

His words, reviewing the Field with the dual-pole rows on screen: "I realized
that the fetter state having both poles is showing two things, the freeze or
flight state of a nerve and then the center point is neutral. So the express
collapsed is really showing the state of the nerve. It's very good."

"Nerve" is his own word for the floor of the stack ruled 23 October, "our
stack goes psychophysical, that's nerve, to super complex": the fetter and its
address is the nerve. A fetter already carries two values, the charge it
holds (`n.sq`, read as the held pole) and the coherent opposite installed
against it (`n.pole`, see `ui/imprints.js` and `ui/map.js`). The reading above
says what the two together have always been showing, read correctly for the
first time: not a split scorecard of shadow against virtue, but which way
that one nerve has tipped away from a centre where neither pole is pulling.
Held high and installed low is the nerve pulled to one side. Installed high
and held low is the nerve pulled to the other. Centre, where the two draw
close, is the nerve regulated.

Expression (`EX` in `engine/compute.js`, `CQ*(1-PULL)`, where `PULL` is the
average drag every held address exerts against the person's will) is the
figure that already moves with this. A collapsed Expression is not a separate
fact about the person: it is this same tipped state, read off every nerve at
once rather than one address at a time. CQ itself stays fixed (it is read
from the law answers alone, ruled 25 September and reaffirmed since), so a
low Expression is always the nerves pulling against a steady CQ, never CQ
itself moving.

Nothing in the arithmetic changed. This is a naming of what `n.sq`, `n.pole`
and `EX` already compute, so the next reader of this code, or of a fetter
drill on screen, has the right word for it.

His words, settled in conversation: "Narcissism is a subset of psychopathy and Machiavellianism... sociopath would be a hypercomplex and psychopath would be a supercomplex. But a very particular archetype." This resolves his 20 October strike (`0e53d037`, "Remove disputed Psychopathy supercomplex classification"), which changed only `docs/ATUNED_LAYER_COUNT_DASHBOARD_2026-10-20.md` and never reached the code.

- **Sociopathy is the Predatory family's own hyper complex.** `compute()` already built it (`kind:'hy'`, `nm:'Predatory'`). It is now a DESCENT entry of its own in `engine/data/compass.js`, `kind:'hyper complex'`, `fam:'Predatory'`. The name is the structure's (Sociopathy, not sociopath), the way the descent names a pattern and never a person, and it is the name `CODE_STRUCT` already codes, X25.
- **Psychopathy is a super complex, and only one particular one:** the Grandiosity hyper complex and the Predatory one together. Its entry keeps `kind:'super complex'` and gains `pair:['Grandiosity','Predatory']`. `compute()` reads that pair into `r.psychopathy`, a separate field that is never pushed into `sups`. It is set wherever the two rank by weight, under the same weight gate as every super complex (a mean of 5.6). `inSups` says whether the generic pairing by rank also paired them.
- **The dark read now lights a tied step only when the chain holds it.** It used to light Psychopathy for anybody dark under expression 11. The referral to a licensed clinician is unchanged and still follows depth alone, because it is a safety rule and not a label.
- **What it changed on the roster:** one reading out of sixteen. Tomas is dark, carries Grandiosity and no Predatory, and was shown Psychopathy; he is now shown Machiavellianism. Every number on every profile is unchanged.
- **Open, and his:** whether a heavy hyper complex may carry a marginal one past the gate. The mean lets a Grandiosity of 8.7 carry a Predatory of 5.5. The generic super complex does the same today, so a floor for each part would move both rules, and that call is his. Sociopathy's behaviour, practice and counterpart are unwritten on purpose: they are `null` in the record rather than invented.

## Execute, do not stop and wait. Ruled 22 October.

His words: "when I give you a command, you exercise it. If there's a prior command that's blocking it, you can talk to me about it, but don't ever stop doing it." A standing instruction for how work gets carried out, not limited to one task.

A prior ruling (the locked CQ formula, a content decision only he can make, anything that needs his word before it is right rather than before it is built) is a real reason to talk to him about a command before carrying it out. It is never a reason to stop and only report. Where a command meets no such ruling, the work gets done, not written up as a plan for him to approve. Reporting instead of building, when nothing actually blocks the building, is the failure this entry exists to name.

The occasion: asked on 22 October to find out where all the latest code for the nerve to super complex structure actually is, after a report that morning had described the real detection chain (nerve, address, fetter, saboteur, complex, hyper-complex) as already wired, without having looked at `proto/knowledge/`, a separate prototype area where the same campaign had written a full second layer of behavior, trigger, lived example, impact and practice content for all six real hyper-complex families, plus four competing page designs for showing it, none of it connected to the shipped app. The miss was not looking hard enough before reporting complete, not a blocking ruling anywhere in the way.

## Away from the mythological names, toward the behavioural ones. Ruled 30 October.

His words: "We need to start changing the kind of religious tones. To something more practical. Right, so instead of referring to a person as Lucifer or Moloch, we want to describe the behavior in a single word. Or two."

Checked before scoping it: the product already states the intent this ruling now makes explicit. `ui/drills.js`, the Compass section header: "Rendered as behaviours and never as figures. Nobody meets Lucifer. A person runs pride as false light, and the name is what four thousand years of people called that behaviour when they saw it. That is the only reason the names earn their place: they carry the historical footprint, and the echo is in the room today." So the names were already meant to ride alongside a behavioural description, never stand in for the person. What his ruling adds: even riding alongside is now too much, in his own example ("instead of referring to a person as Lucifer or Moloch"). The behavioural word leads and is what a person is shown; the mythological name, if it survives anywhere, is footnote, not label.

Where the names actually live, checked by grep rather than assumed: `atuned_src/engine/data/compass.js` (797 lines, the Compass/Inferno data itself) and `atuned_src/engine/data/teachers_recipes.js` (426 lines, the teacher/inverse pairs), both real, both shipped. Not yet read in full or catalogued figure by figure; that is the next step, not done tonight. **Not executed this round.** This is a content and naming pass across a real data table, not a copy tweak, and it needs its own scoped round: read every figure name actually in `compass.js` and `teachers_recipes.js`, confirm which ones are user-facing today versus already behind the "rendered as behaviours" principle above, propose the one or two word behavioural replacement for each, and bring the list to him rather than guess forty names in one pass.

**Names ruled so far, 30 October, as he works through the list.** Druj is Deception (or Deceiver, if a person-word is needed), opposite Honesty: his words, thinking it through out loud, "truth is the opposite of deceive... deception is just a lie, but you could also say transparency, or honesty. Honesty is probably more real, probably the one." Geryon is Fraud: his words, "Geryon is fraud," which also matches the one already in the research file's own table, Dante's eighth circle. Full detail and the still open structural question (Geryon shares the engine's one real two-piece pattern with Psychopathy, naming him does not by itself tell the two apart) is `TASKS.md` round SM, SM14 to SM16.

**Built, 17 November.** He read the drafted table and accepted it, his words: "I already accepted the drafted name, so just give them those names, please, so I can move on to the next stage." It is wired in `engine/data/compass.js` and `engine/data/teachers_recipes.js`, with `tests/engine.js` holding each word by key. Both ends of the six pairs that have a ruled word are behaviour words now, and no teacher's name is printed at a pole that has one.

- **Negative and positive, as accepted.** Fraud and Discernment, Deception and Honesty, Sacrificial Extraction and Discipline, Gatekeeping and Communion, Reactivity and Grounded Fire, Vengeance and Transmutation.
- **Negatives only.** Extractive Control (was Malak), Poisoning, Coercive Abduction, Forced Alteration, Sabotage, Forced Growth, and the circle governors Judgment, Insatiability, Possessiveness and Violence.
- **Positive poles only.** Grace at the Heart, Devotion at the Sacral and Liberation at the Throat. Their negatives are not renamed.
- **Not renamed, because he rejected the draft by name and has not given his own word.** Lucifer (not simply Separation), Asmodeus (disputed), Set (chaos comes first, not sabotage) and Baal (manipulation is essential to it, and it has no axis and no derivable positive pole). Each prints as it did.
- **No entry exists, so nothing was written.** The Harpies, Nimrod and Ephialtes are in no table in the engine. The ninth circle's governor, Satan frozen, is not on the table and was left.
- **Still teacher names, because no word was given.** The positive poles of Flow (Krishna), Alignment (Rama), the horizontal (Lao Tzu), Light on no axis (Akhenaten) and Nature (Confucius), and the master list in `MASTERS`, which are people on the cone and not poles.
- **The last nine went on 17 November, his words, on the Compass still showing teachers: "the names are still present. So we need to change those names."** The four held back and the five with no word now print behaviour words, each from his own quotes and the pole's own text in the file: False Light (Lucifer), Compulsive Craving (Asmodeus), Engineered Chaos (Set), Manipulation (Baal), Free Flow (Krishna), Duty (Rama), Non Resistance (Lao Tzu), Clear Conduction (Akhenaten), Natural Growth (Confucius). The master list prints the word of the pole each master stands on, and the person stays as the row's key. The two bullets above that say "not renamed" and "still teacher names" are this entry's `OVERRIDDEN`. Each word is his to overrule by one word. Open, and his: whether Baal's mark, a flame with a mouth, should become a puppeteer, since the word is now Manipulation and the codex line under it still describes appetite.
- **Jesus is two words.** The one name at two poles that `tests/engine.js` pinned as his canon is Grace at the Heart and Transmutation at the Crown, so the canon is kept in the axis keys and the lines and no longer in a repeated name.

## The book's own levels, read in order on the Field's left rail, 28 October

**OVERRIDDEN, 18 November: the section is gone, and so is this entry's
reason for existing.** His words that day: "I never asked you to put in the
book levels. I don't even know what that is." The only words of his on record
for it are the 28 October ones quoted below, "the full cascade wiring of the
Psyche stack for the field in the left menu", and a seat read the word "book"
and the row for each level out of them. The section is out of the rail, and
what is written under this heading is kept for the record of what was
weighed. The ruling that replaces it is "The Psyche panel holds Matrix,
Superego and Action", at the foot of this file.

His round, after the superego section landed: "the full cascade wiring of the
Psyche stack for the field in the left menu." The Mechanics of Being numbers
the layers a signal passes through, 4 to 10 above the body (1 to 3 sit below
it, 9 already has its own section, Superego). This entry is the record of
which layers this engine can honestly claim and which it cannot; the rail's
own "The book's levels" section (`shell/body.html`, `data-sec="levels"`) is
the same list, read by the owner rather than only by a seat. It was first
titled "The stack", which the Knowledge page already uses for the seven seats
(`ui/knowledge.js` `KB_SECS`), and "Layers" is already the Field's own control
for its overlays (`ui/fieldbar.js` `FB_FOLD`), so the section and its copy say
level, under the one word per concept rule.

- **4, imagination, and 5, frequency intensity: not computed.** The book
  places both before a feeling or a charge exists ("the mind simulating
  possible realities from incoming data", "the energetic charge applied to
  the signal... before the signal is labeled"). Nothing in this engine
  measures a layer before that point; the charge shown everywhere on the app
  already is layer 5's own result, not the layer itself. No row was built
  rather than guess at one.
- **6, fight or flight, and 7, action response: real, already shipped,
  under different names.** 6 is the 27 October ruling above, read in full:
  the fetter's own dual pole is the nerve's tilt toward freeze or flight. 7
  is the Laws of Action section the Field's rail already carries ("the
  awareness ignorant detach attach intentional aware", round 28 October):
  the book's own words for it, "negative: attached to outcome, ignorant of
  what needs doing, avoiding. positive: aware of what needs doing, detached
  from outcome, moving with intention", are the same four words in the same
  two pairs. Nothing new was built; the levels section names what already
  exists.
- **8, ego, nine words: real, and a real discrepancy, not merged silently.**
  The book's nine: fear, anger, shame, disgust, grief, receiving blocked,
  apathy, shock, sad. The engine's nine poled axes, `CHILD` in
  `engine/data/canon.js`: Fear, Anger, Shame, Disgust, Apathy, Shock, Sad,
  Surprise, Anticipation. Seven of the nine agree by name. The book's grief
  and receiving blocked are not among the engine's nine; the engine's
  Surprise and Anticipation are not among the book's nine, and carry their
  own poling ruling (14 September, for Anticipation, Surprise and Shock).
  Which seven is not an open question; which other two the full nine should
  be is. Not resolved here, the same discipline this file already holds for
  the superego's four against canon's six.
- **10, the koshas: not computed, and not a pick between rosters.**
  `BOOK-ERRATA.md` finding 8, "Two koshas rosters", already has it: the
  book's own chapter 10 names eight, its own glossary names six, and the
  glossary's six are not six of chapter 10's eight. A ninth term appears in
  neither list. Building a koshas row would mean choosing between the two
  rosters the book gives for itself, and deciding where the orphan term
  belongs, which is a finding for that file, not a build for this one.

## Glass is shelved for look development, 1 November

His words: "I think we'll keep the designs that we currently have in Engine. I
think as far as our look development, pushing our look development further, I
think we're going to abandon the glass style. It may come back in some other
skin, but for now, I don't want to think about it. It's contaminating our
execution."

- **Shelved, not deleted.** No glass/frosted material (blur, translucency,
  the material named in `atuned/docs/bibles/OWNER_RULINGS.md`'s art-direction
  palette, "light, vector, glass") in any new look-development pass from this
  date forward, across Field, Journal, or any other surface. It may return as
  its own named skin later, by his word alone, not by a designer's default.
- **What stands:** the designs already approved and in Engine keep their
  current look; this ruling does not retroactively redesign anything already
  shipped. It governs what comes next, not what already exists.
- **Named trigger:** Journal's round-4 mock-up (the black panel, frosted
  header treatment) is the specific instance he reacted to; the ruling is
  broader than that one mock-up, covering the material itself, not one screen.

## The Journal's Full view gets a left menu and a right menu, 2 November

His words: "use a left menu and the right menu." For the Journal's Full view only. Simple is unchanged.

- **It is not a new screen.** The Journal already has a Full and a Simple view: the Dashboard button (`#stdash`, `ui/storyui.js`) sets `STV.dash`, and Simple is where a person lands, his 29 October words "when I land on this page it starts off in simple mode." This ruling fills the Full view's two sides. Pressing Dashboard now also brings back the left column, carrying the Journal's own left rail (`#stleft`, drawn by `ui/stdash.js`) and nothing of the Field's.
- **Simple keeps no left column,** exactly as ruled 28 October ("we're going to get rid of the left-hand menu"). That ruling's real fault was whose column it was: the Field's rail, under the Field's fold key. In Full the column is the Journal's, under its own fold key (`lcols`, `colKey` in `ui/ui.js`), so a fold made on the Journal never moves the Field's and the reverse.
- **The right menu is the one the Journal already has.** The bank still opens Imprints and Selection in the right rail (`.st-rail`, `#imp`). Nothing was rebuilt for it.
- **The left rail's first section is Energy:** all seven seats, Root to Crown, read off this story's own words (`parseStory` bands, the same per-seat scale the Journal's chart already springs to). It says "Nothing read yet" and draws no ring until a story is written.

Seat defaults taken with it, recorded as decided and not asked:

- **Six channels, with Say dropped.** The 26 September ruling above (item 2, "Six channels or nine. RULED SIX"): believing, perceiving, thinking, behaving, acting, feeling. Speaking, saying and doing are not channels, so no Say channel appears anywhere in the Full view.
- **The Story's commit button keeps its name, Commit.** It is not renamed Release. Release is already taken: it is the third column's name and the release card it opens (23 October entry above), and one word per concept holds.
- **Energy reads this story, not the whole record.** The record's Energy is the Field's, on the Field's own left rail. The Journal's says so under its heading ("What this story puts at each of the seven seats"), so one word never names two readings on one screen.
- **The left rail is Full only.** It is hidden in Simple and on every other tab, and emptied when it is hidden, so a hidden rail never holds a stale reading.

Not built yet, because each needs new engine work or a ruling first: Action, Compass, a laws grid, Channels, Patterns, Boundary, and Feelings as a cycling widget. The laws panel the Story page already has is left as it is. A kept and broken laws grid was proposed and is not taken: it needs his ruling.

Held by `tests/stfull.js`, called from `tests/functional.js`. Its first job is the safety precondition: in Full, with chat on, the crisis door is still reached by real presses (profile button, "Is this a crisis?", "Reach someone now") and the three numbers (988, 741741, 911) are on screen and pressable. That was already true before this change and is now held. This is the voluntary door only; there is still no automatic reading of what a person writes.

## Archetype to root: no mechanism exists anywhere, 4 November

Asked to simulate the stack from archetype to root with the domains taken out,
per his correction that the domains are a separate "conscious domains" layer
("the knowledge we accumulate") and not a rung between archetype and root. The
simulation (full report held by the team) found no table, in this app, in
Reboot-OS, or in any edition of the book read, that says which of the four roots
(Architect, Engine, Weaver, Witness) each of the twelve archetypes belongs to.

What exists instead: a partial archetype-to-seat-to-root chain (`ARCH[i].b`
through `ROOTSEAT`) that only resolves 7 of 12 archetypes and ties on none; the
born-on blueprint (Summary page) that hands a person a root and an archetype
from the same birthdate but by unrelated formulas, so knowing one tells you
nothing about the other (measured at 0.0007 against a scale where 2.0 would mean
they agree); and an old, 6-of-30-filled Reboot-OS table of blueprint "god forms"
(`V25_BLUEPRINTS`) that names archetypes under a blueprint but never a root.

Not resolved here. Two ways it could go, each needing his ruling: he writes the
twelve archetype-to-root rows himself, or the seat route (`ROOTSEAT`) is
adopted as the answer for the 7 it already resolves, with the other 5 (Warrior,
Rebel, Ruler, Jester, Everyman) ruled by hand. A third option floated earlier,
finishing the old 30-blueprint god-form list, is withdrawn: his own words, "I'm
not finishing the 30 blueprint. Stop asking me. When you say finish the 30
blueprint, it's because I made a comment," not a thing he ever asked built.
Not raised again.

**A naming collision that caused a real wrong answer, corrected 4 November.**
Asked "how many blueprints are there now," the answer given was 6, read off
`V25_BLUEPRINTS`, an old, abandoned April god-form list in a dead Reboot-OS
build (`reboot_os_v29.html`). That was the wrong dataset. The shipped app's
own left rail already carries a heading that reads "Blueprint Domains," over
the 19-entry `DOMAINS` table (`engine/data/canon.js`), built and screenshotted
by him directly. "Blueprint," in his own working vocabulary and in the app's
own copy, already names that 19-entry table, fully filled, not the dead
30-slot list. The two were never the same thing; citing the dead one answered
a question nobody asked. The real count of blueprints in the app, by the
app's own label, is 19, all filled.

## Archetype to root, the definitional method: 6 held, 4 changed, 2 open, 4 November

He gave a fourth way to close this: "look at the definitions and the mechanics
of being... the words, what defines them when you combine them, makes up the
archetypes." Pulled the book's own words for each of the four roots and each
archetype, matched them by what they actually say, then ran a second,
adversarial pass that tried to prove every match wrong by rereading the same
text from scratch.

- **6 held under the adversarial check:** Warrior to Engine, Sage to
  Architect, Caregiver to Weaver, Creator to Engine, Explorer to Engine, Lover
  to Weaver.
- **4 changed when checked harder, best current answer, not settled:** the
  book's own Outlaw (asked about as Rebel) to Architect, Magician to Weaver,
  Ruler to Engine, Innocent to Witness. Each of the first guesses for these
  four leaned on `Imperium`, a term the book names once, in a different
  taxonomy (Consciousness types, not Blueprint Domains), and never states
  belongs to Architect. Removing that unconfirmed link changed the answer.
- **2 are a real tie in the book's own words, not a reading problem:** Jester
  (Weaver's Play fits, but the book's own trickster figure sits in Witness)
  and the book's own Orphan (asked about as Everyman, whose fear points at
  Architect and whose want points at Weaver, with neither root covering both).

Cross-check: the seat route above (`ROOTSEAT`) independently flagged the
Outlaw, Ruler, Jester and the Orphan as needing a human call, with no sight of
this derivation. It did not flag Magician or Innocent, so those two carry the
least independent support of the four "changed" rows.

Two archetypes carry two names: what this project asks about as Rebel is the
book's own Outlaw, and what it asks about as Everyman is the book's own Orphan.

Not resolved here either. Good enough to build on, not good enough to ship by
itself. His ruling wanted on the 4 changed rows and the 2 open ties; the 6 held
rows can be treated as answered.

## Double bind detection and a hold button for felt versus computed, 4 November

Two new items, both his words, both scoped to the release flow and not yet
built.

- **Double bind detection.** A pattern where what a person says they feel and
  what the engine computes from their story disagree (felt versus computed) is
  its own detectable thing, distinct from the patterns already named
  (minimizing, humor-deflection, numbing). His words: "it will show up unique.
  In a person's bank and vault. It'll have an icon next to it showing that's a
  double bind." Needs a seat (where "bank" and "vault" mean here, which this
  product's own glossary should confirm before building) and an icon, not yet
  designed.
- **A hold button for felt versus computed, at release.** When that disagreement
  is found during a release, a button keeps (holds) the pattern instead of
  letting the release clear it, then runs the detection again. His words: "the
  more we can find, the dense ones, those are the real ones," meaning a pattern
  that keeps surfacing across repeated runs is the one worth trusting over a
  single hit.

Both logged to the backlog (`TASKS.md`) rather than built blind. Neither has a
seat, a visual spec, or engine support yet.

## The Discord feedback relay stays, 4 November

Lance: "We should still have the Discord feedback. That should not have gone
away." Reboot-OS PR #2 (the relay) is not to be dropped; its current broken
state in production is a defect to fix, not a feature to retire. Status of the
fix is tracked in `TASKS.md`, not here.

## The right rail's Reading panel, ruled from his own screenshot, 4 November

His annotated screenshot of the Field's right rail, the same panel SW7
already targets. Specific, direct rulings, replacing the earlier, thinner
read of "convert to bars":

- **"Reading" becomes "Insight."** The panel's own heading.
- **No person's name on the panel.** His words: "the person already knows
  who they are." Whatever currently prints the record's own name (shown as
  "Marcus" on a sample record) comes off.
- **The summary box stays, and names what it is.** His words: "this is our
  summary field... it's giving you a summary from the records, where Source
  AI is interpreting the parent child stack of anything selected, and it's
  giving our record structure." This is `traceSummary()`/its UI wiring
  (`engine/tracesummary.js`, `ui/tracesummaryui.js`, pulled from `stackbuild`
  this same round), not a separate thing: the summary box is where that
  narration belongs, not only the drill screens it is currently wired into.
- **The dead Field block comes off, confirmed again, in his own words this
  round:** "we don't do anything like gaining by weight, by assemblage
  point, field, carrying, filled in, heaviest, most shut." Matches the
  `stackbuild` deletion already being pulled this round (`d5db0e55`); this
  is his own confirmation of that exact cut, from a second, independent
  direction.
- **"Held" and "opposite" come off as column headers.** Matches SW7.
- **The five tabs (Child emotions, Saboteurs, Complexes, Hyper, Super) are
  not five flat, separate screens. They are one nested cascade, parent
  through children.** His words: "if I select a super complex... I'm
  getting the full cascade of how all those patterns are working through
  me, as a construct. Further down, I can open up hyper complex, and
  further down from that, I can open up complex. Or I can close them all."
  Selecting a tab opens that layer, and each layer nests the one below it,
  open or closed, rather than five separate tab panes a person switches
  between. This is a bigger structural change than SW7 scoped; SW7's bar
  conversion still holds for the bottom layer's own rows (the fetter/Child
  emotion pairs), but the tab structure itself now needs the nested
  cascade, not five flat panes.
- **New bars replace the Fear/Trust-style rows at the very bottom.** Same
  ruling as SW7, restated directly against the screenshot.

Note for the record: the abandoned `stackbuild` branch (mined this round for
salvage, see TASKS.md) has a rejected, entangled commit chain (`ff83e746`,
`d39c3beb`, `92058145`, `c4bf8edc`, and others) building exactly this kind of
nested-tier disclosure rail. It was rejected for pulling wholesale because
each commit only makes sense on top of the previous one's new structures,
not because the idea is wrong; it is now confirmed as the right direction,
independently, by this screenshot. Worth reading as reference for the
mechanics, not pulling as-is.

## Five hard rules for the nested cascade, from his live reaction to a mock-up, 4 November

He reacted live to a screen showing this same kind of parent/child cascade
(from a parallel effort, not confirmed to be this session's own build).
Binding on this feature wherever it is built, named plainly so it is not
repeated:

- **The selection summary reads from the real records, never from engine
  internals.** His words, rejecting a line that read "Built from 5 held
  addresses across Heart, Sacral, 3rd Eye, Crown. It fires when those carry
  at once, and the output bends on the way out.": "That's a big no. We
  don't do that." A summary names the pattern's own written content (the
  saboteur card, the hyper-complex family record, the super-complex entry),
  never a count of addresses or a mechanical description of how the engine
  assembled it.
- **No duplicate reading on one screen.** If a figure (Integrity, Intention,
  law reach, distortion) already shows somewhere else on the same screen,
  it does not get a second block showing it again.
- **One visual language.** A cascade card styled differently from the rest
  of the panel it sits in reads as "an old legacy design," his words, and
  is wrong on sight, whatever the data inside it says.
- **The parent-to-child nesting has to actually work**, confirmed end to
  end, not assumed from the data being correct.

Three more, same screen, his own further mark-up: **no separate flat
"Running Now" list.** His words: "I'm assuming this is also legacy. Because
this should show parent to children as a stack. Underneath the summary."
The nested cascade itself, directly under the summary box, is how "what's
running" is shown; it does not also get a flat list duplicating the same
patterns below it. **"Laws of Moral Integrity" comes off this panel.**
**"Run a release" comes off this panel.** Neither belongs here.

**The backlog and "Atüned, what's running" are updated every round, not on
request. Ruled 9 November.** His words: "your job is to keep the backlog
and what's running updated. Every round." TASKS.md and the dashboard
artifact both move at the end of a round that changed anything, the same
way a gate result does, not only when he asks to see them.

**A merge-readiness signal is source-agnostic. Ruled the same round.** His
words, on whether a ready branch or PR should show a signal to merge: "it
doesn't matter where it comes from. If it's from another AI thread or
whatever." The dashboard's signal is computed from the real, public state
of each PR (open, not draft, green CI, a clean mergeable_state) regardless
of which session or AI opened it, never only from this session's own work.

## No two-way chat, anywhere, including the voice. Ruled 10 November, built whole 11 November

**OVERRIDDEN, 18 November, on the Avatar page and in the Source AI corner:** he
answered the board's question "Does 'I talk to Source AI' replace your 10
November rule of no two way chat?" with "Yes. Yes, it does. That replaces it.
The sniffer is now sniffing specifically for words in my conversation." See
"Answers to the need you list. Ruled 18 November." at the end of this file.
What follows is the ruling this replaces, kept for the record.

His words, given over and over and most recently pointed straight at the
Dashboard: "we don't need 2-way talk anymore... it's just the user's input.
Or the user can put text." This was never written down in this file before,
only in a comment in `ui/storyui.js`, and the comment overstated how far it
had actually landed.

**What 10 November's own build did.** Source AI's templated reply stopped
printing on screen: `srcPaint` paints only the person's own words (`.src-mine`)
now, never a Source AI line, in the Journal's Full view and the Dashboard
alike. The engine underneath (`engine/sourceai.js`, `engine/evidence.js`,
`engine/qcheck.js`) kept running exactly as before: the same turn, the same
`srcLog` row, the same `SRC_CHAT` writes, so what an entry keeps at Commit
never changed.

**What it did not do, found 11 November, a real regression and not a design
choice.** The per-turn reply kept being spoken by voice (`stSrcSpeak(cur.q)`
in `srcPaint`) every time Talk was on, and a second press of Talk mid
conversation re-spoke the last templated question too (`srcSayNow`'s own
fallback). So a person who could no longer see a reply could still hear
one: the screen went one way and the speaker stayed two way, and what
Source AI said out loud was unchanged from before the ruling. Both calls
are removed. The only lines Source AI speaks now are the greeting (the
Talk press, unruled, unchanged) and the crisis safety line (3 November's
own ruling, unchanged, scoped to that line alone and still spoken).

**Why this was found now and not sooner.** PR #163, "Source AI voice
prototype," was shown to him on 8 November with real screenshots and
rejected outright: "Source AI is nothing like what I asked for, at all."
No reason was given beyond that, and none is invented here; `TASKS.md`'s
own Directive 8 entry already says so. A nine-person team strategize
(5 independent directors reproducing the real conversation, 3 cross
checking their work, one locking a plan) was run before any further Source
AI build, specifically to find what a rebuild should actually fix rather
than guess. What it found was this gap: the 10 November ruling had been
only half carried out, so a person still heard an interviewer even after
the screen stopped looking like one. Whether this alone explains "nothing
like what I asked for" cannot be said; the team could not get PR #163's
own build back to compare against, and no reason beyond his quoted words
exists anywhere in the repo. It is the one concrete, verified gap found,
and closing it is this round's whole scope.

**Also built the same round, the content chain, his own words at round SL,
30 October: "capture their story and show what the sniffer is finding
within the story."** A line now prints under the person's own words after
a turn, naming only product words (imprint, release) with their meaning
read once from `engine/data/gloss.js` through `unpackOf`, never a body
place, an address, a fetter, a saboteur or an archetype: the naming ruling
above is unchanged and unreversed by any of this.

**Reversible.** Putting the per-turn voice back, if he ever rules for it,
is one line in `srcPaint`. Nothing in `engine/sourceai.js`, `evidence.js`
or `qcheck.js` was touched or retired.

## Responsibility and Accountability, what each word owns. Ruled 11 November.

His words, verbatim: "Responsible for means it is yours to own. Accountable
for means it is yours to watch. And tend to. You're responsible for the
words you speak, and accountable for the actions that follow."

**What this fixes, found the same night.** `engine/data/kb.js`'s own HARM
table, 76 entries, the only one of the three content tables this product
uses for "what does this mean" (the other two are GLOSS, the general term
table, and `unpackOf`'s own per-law line built from the intake question
stem). A direct script check of all 76 found exactly one blank: E43,
Responsibility, had no `d` field at all, the literal thing a card showed as
"No meaning on file yet." `TASKS.md` already named this exact gap. E40,
Accountability, already carried the real split, sourced before tonight:
"Responsibility is ownership of your own field, the patterns and the
charge. Accountability is ownership of cause and consequence in the shared
world." His words tonight say the same thing in his own voice and settle
which law owns which half. E43 now reads: "Ownership of your own field,
the patterns and the charge, claimed before anyone else is touched by it.
Paired with Accountability (E40): responsibility is what you own,
accountability is what you watch and answer for once it reaches the shared
world. You are responsible for the words you speak, accountable for the
actions that follow them." Sourced from E40's own existing line and his
words above, nothing invented.

**The book's own defect this resolves, for product purposes only.**
`.claude/skills/mob-canon/SKILL.md` section 3.3: the manuscript's Chapter
10, Laws 34 (Responsibility) and 35 (Accountability), print the identical
upward-pole sentence word for word. The book is not being corrected in
place; this ruling settles what the product says, the same way the
Spiritual/Moral Integrity naming split was settled rather than merged.

**What is now verified, not assumed.** All 76 HARM entries carry a real
`d` field, checked by a script that parses the table and lists any entry
missing one, not by reading it. That covers all 21 Laws of Moral Integrity
(SI) and the full 48-law "universal laws" roster from the book (nature,
human nature, spiritual integrity, expression) plus the emotion, measure
and meta rows HARM also carries. Zero missing. The status board carries
this count so it stays visible rather than typed once and left to go
stale, the same discipline CLAUDE.md already holds the gate counts to.

**What is still open, and is not this.** The HARM `d` field is one
sentence, the same depth every other entry gets. His ask to "go four
layers deep to get to the meaning and the mechanic" on each of the 21 and
the universal laws, surface meaning, the distinction from its neighbors,
the real engine mechanic that reads it (the sniffer cue table, the intake
question, the formula it feeds), and its physical/embodied cost, is a real
new content tier, not built tonight past this one law as the worked
example. Scoped as a backlog item rather than claimed done; see TASKS.md.

## The 12 archetypes, self-reported then adjusted by the story. Ruled 11 November.

His words, verbatim: "The 12 archetypes do feed the existing system. It
helps identify where a person is leaning and the strength that they align
to that. It's self-reporting of their archetypes, and then as they input
their story over time, the reality of those numbers adjust."

This answers TASKS.md's own open fork, SV26/TA9: the quiz's twelve
archetype answers are not a one-time narrative label and not a second,
parallel scoring system. They set the starting per-archetype percentage
by self-report, the same shape `affinity()` (`engine/core.js:560-564`,
`compute.js:688-690`) already computes and already feeds live into the
left rail, Analytics, the drills, the rings and the wheel through `pi`/`si`.
What moves after that is the person's own story: as they write, the
percentages move away from the self-reported starting point toward what
their own words actually show. Not built tonight; the wiring (feed the
quiz into `affinity()` as its starting value rather than a second table,
then let story input re-weight it the same way the engine already re-weighs
charge from a story) is scoped as a task rather than guessed at further.

## The 20 self-reported saboteurs feed the real SAB33 detection, same shape as the archetypes. Ruled 11 November.

His words, verbatim, when asked directly whether the new quiz's 20 saboteur
self-report questions should write into the existing 33-saboteur table the
rest of the app already reads from, or something else: "Let's lay the
saboteurs in for now. What they do is they give us anchors. All of it gives
us anchors. It just depends on which way we choose to come at it from. The
saboteurs are more recognizable by people. I think that's the point of it.
People can admit when they're people-pleasing but they just need to be
shown it." Asked to confirm this holds even though it may need revisiting:
"I don't disagree with you. I may have to change that after the alpha. So
just for now, this is for the [alpha]."

Read as: self-report and the engine's own story-driven detection
(`sab33Detect()`, `atuned_src/engine/core.js:615`, matching a story's charge
against `SAB33`'s own ranges, `engine/core.js:592`/`atuned_src/engine/data/
canon.js`) are two directions into the same anchor, not two systems. This is
the same shape as the archetype ruling directly above: self-report seeds the
real value for a named saboteur, re-weighted by story input over time the
same way `sab33Detect()` already re-weighs from a story. It stands only
because the match is a real one, not assumed: every one of the new quiz's 20
self-report saboteur names (Judge, Avoider, Micromanager, Hyper-Achiever,
Hyper-Rational, Hyper-Vigilant, Pleaser, Restless, Stickler, Victim,
Negotiator, Control Freak, Imposter, Overthinker, Perfectionist, Aggressor,
Worrywart, Martyr, Cynic, Deflector) is an exact, verbatim name match to one
of the 33 rows in `SAB33` (`atuned_src/engine/data/canon.js`, lines 42-75) --
no invented label, no reconciliation needed, confirmed directly against the
real table rather than assumed. The other 13 of the 33 stay story-inferred
only, same as today, since the quiz asks about these 20 and not the rest.
Ruled alpha-scoped on his own word, not locked in: a decision to change this
after the alpha is his to make, not a reason to withhold it now. Not built
in this entry; the real wiring (where the self-reported value is stored
alongside or inside whatever `sab33Detect()`'s own per-saboteur state is, and
how the two blend as a story arrives) is scoped as a task for whoever builds
the funnel/quiz replacement, the same way the archetype wiring above was
scoped rather than guessed at further.

## The funnel/quiz replacement's exact scope, and where login lands. Ruled 11-12 November.

His words, verbatim, repeated twice the same night, final: "When the user
creates a login, it lands on the simple dashboard." And separately, direct
and final: "Get my funnel up, get my quiz up, make sure it gives a summary
page, make sure there's a login page, make sure the login page goes to the
dashboard. There's some other secondary stage tutorial type thing in there.
Rip that out. If I didn't mention it, it doesn't belong."

Read as four real rulings:
1. **The funnel and the quiz ship**, the approved content (the uploaded
   `ATUNED_Experience_V19.html` and the two rulings directly above this one)
   is what gets built, not re-opened for further scope debate.
2. **The quiz ends on a real summary/results page** -- already in V19's own
   structure (CQ score, archetype/saboteur reading, celestial+numerology
   tile, CTA) -- confirm it is actually wired to the real engine output
   (`archSeedApply`/`sabSeedApply`/the real tables), not a static mock.
3. **A login page is part of this flow**, and its real destination on
   success is the Journal/Discover tab (`TAB.STORY`) **in its dashboard
   view** (`STV.dash`/the hero "Dashboard" state this session built and
   fixed earlier tonight), not `TAB.SUMMARY`. This is a real, explicit
   override of the 9 October first-arrival ruling (`tabLandFirst()`,
   `atuned_src/ui/panels.js:172`, which lands a first-time arrival on
   `TAB.SUMMARY`): for a person who arrives through THIS flow specifically
   (funnel -> quiz -> login), the dashboard is the first thing they see
   instead. The general first-arrival rule is otherwise untouched for
   every other door into the app (a returning device, a direct link,
   onboarding closing with no funnel involved).
4. **V19's "how it works" stage is cut entirely.** He never asked for an
   explanatory/tutorial stage; its own 26-beat educational content does
   not belong in what ships. Build the funnel, the quiz, the summary page
   and the login page it was asked for -- nothing it was not.

## The funnel's score passes into the account, as starting information. Ruled 11 November.

His words, verbatim: "It gets saved to the account. It's a starting
information for the account. So the funnel gets the information that user
creates the account, their score summary gets passed into the data of
their account."

Read as: when a person who took the funnel quiz creates an account, the
quiz's score summary (their starting law/archetype/coherence numbers) is
not thrown away and is not re-asked; it is written into the new account's
own record as its starting state. This is the second network seam the fork
to accounts already named (`CLAUDE.md`, "the app gains network at exactly
one seam, fetching a record at sign in"), the funnel-to-account handoff
half of it, not yet built. Scoped as a task.

## Knowledge base becomes wisdom school, and the tab takes the name. Ruled 18 November.

His words, verbatim, at the close of the foundation audit request: "Change the
words knowledge base to wisdom school."

Read as: every place a person reads or hears "knowledge base" says wisdom
school, and the Knowledge tab takes the same name, because that tab is the
surface the copy called the knowledge base and one word per concept gives one
surface one name. Sentence case: Wisdom school opening a label, wisdom school
in the middle of a sentence.

What moved: the tab's name in `TABDEF` (`engine/core.js`) and on its button
in `shell/body.html`, the Embody section's tooltip that lists its tabs, the
search box's spoken name and the deck title fallback in `ui/knowledge.js`,
the review question in `ui/account.js`, and the two refusals in
`engine/daily.js` that name the surface. The drill's back button reads "Back
to the wisdom school": the exception that printed "Back to Knowledge" existed
because Knowledge was not a place, and Wisdom school is one, so the exception
went with the old name.

One layout moved with it. The phone menu set three tabs to a row, and at 390
pixels wide the longer name and its mark measured 111 pixels in a 115 pixel
cell, two pixels from each edge where its neighbours keep 18 and 28. That is
the pressed-together look the 16 November symmetry ruling forbids, so the
open menu at phone width now sets two to a row (`shell/head.html`). Play and
Embody each hold four tabs, so both read as two even rows of two instead of
three and an orphan, in the same number of rows as before. The desktop bar
did not change.

What did not move, on purpose:
- **Identity.** `TAB.KNOW`, integer 6, the id `know`, the class `tab-know`,
  `#know`, `#knowbody`, `ui/knowledge.js`, the `kb` prefix and `KB_Q` keep
  their spelling. TAB integers and keys are persisted and compared, and
  CLAUDE.md rules they never move. A comment that says Knowledge means this
  tab.
- **The Knowledge domain**, under the Architect root (`engine/data/canon.js`,
  `DOMDEF` in `engine/data/kb.js`), is a different concept and keeps its name.
  The rename ends a collision where one word named both.
- **His own words.** Every quotation of his that says knowledge base stays
  word for word where it is quoted.
- **The ordinary word.** Knowledge in its plain sense ("Freedom, free will,
  knowledge, wisdom") is not the surface and stays.
- **`proto/`.** The prototypes are not the product and were not swept.

## Point, charge, whole, clarity and shadow. Ruled 18 November.

His words, verbatim, answering the need-you list on the status board: "Change
seat and chakra to just point. It's an assemblage point. You can call it AP,
or assemblage point for short, or point. We're going to use charge instead of
tension. And neither becoming or complete, we're going to use the word whole.
Instead of clear conduction against sabotage, just use clarity. Grace against
false light, just change that to grace. Oh, I see. Grace against shadow. So
use the word shadow."

Read as five changes, made everywhere a person reads or hears them, by the
standing precedent of the 112 ruling ("Make that change everywhere so it's
just done") and the wisdom school rename of the same day:

- **Seat and chakra are a point.** The seven places along the body's centre
  line (Root, Sacral, Solar, Heart, Throat, 3rd Eye, Crown) are assemblage
  points. The sentence a hover or a tap opens says it in full, "An
  assemblage point, or point, is one of seven places along your body, from
  the base of the spine to the top of the head, where the instrument reads
  what is held", a heading that introduces all seven says "the seven
  assemblage points", and every other use says point.
- **Tension is charge** where it names the stuck survival energy at a place
  in the body. Where tension is a sensation a person says or picks (a tension
  headache, jaw tension, the Jester breaking the tension in a room) it stays.
- **Whole** is the word for the Avatar's percent that reads how far a person
  has come: the label under the Avatar card's percent, the Ritual page's
  Avatar ring and its tooltip row, and the sentence that reads the percent.
  The verb become and the Becoming subtab's name stay, because neither names
  the percent.
- **Clarity against Sabotage.** The coherent end of the pole that sits at no
  one point (`HOME_POLES`, key SA) is Clarity. Sabotage keeps its name.
- **Grace against Shadow.** The inverted end of the Light axis (`MIRROR`, key
  IL) is Shadow, and so is the same figure in the decoherent blueprint and in
  its recipe row, one word per concept.

How it is held: `tools/vocab-sweep.py` carries every classified replacement
as a rule in `tools/vocab-rules.py` and applies them only inside strings a
person reads, so the same sweep can be re-run on a merged tree when other
branches land new screens with the old words in them. It exits non zero on
a retired word it has no rule or exception for. `tests/vocab.js` scans the
built app, every surface at both widths, the drills, the release, the first
run, the canvases and the data tables, and fails on a retired word or an old
pair name outside its allow list.

What did not move, on purpose:
- **Identity.** Every identifier, saved key, id, css class and file name
  that says seat (`S.seat`, `data-seat`, `seatCol`, the meaning table's
  `seat:` keys, `SEATGLYPH`, the `seat` field on saved records) keeps its
  spelling, so a profile saved before this loads unchanged.
- **The codex line for the Shadow pole**, "Pride as false light", is the
  book's own line and is held phrase by phrase to its meaning; the pole's
  name is Shadow.
- **The Wisdom school glossary's Chakra entry**, ported from the codex, is
  the entry that says a chakra is an assemblage point. The book and canon
  sources are not swept.
- **His own words**, wherever they are quoted.
- **Fractions.** "We're not doing fractions" is a separate ruling with its
  own audit, and no x of y form was touched here.

Two collisions are named once, and the change was made: shadow already reads
how closed a point is (`pct.js`, "the shadow at that seat"), and points is the
word the points ladder uses. Both are his to separate if he wants them apart.

## The voice prototype's read only layer, revived, 17 November

His words, verbatim: "Revive it and put a note next to it for when we review
it. I don't quite know what it's doing anymore, the 96 pattern, but let's add
it."

**What was revived.** The engine half of the voice prototype, the branch behind
PR #163, which he rejected on 8 November ("Source AI is nothing like what I
asked for, at all") and which was closed unmerged. It is the board's #88
(`srcVoiceCanon`, the lookup that reads the 96 patterns) and #89
(`srcVoiceEvidenceBus`, the evidence bus), and the three small readers they
cannot run without. It was ported by file from `aa449a80`, the prototype's last
commit, onto `main` at `c2bf52a2`, on the branch `revive/source-voice-layer`.
Never by cherry pick: most of the prototype's commits rewrite the generated
products, which have moved on. The prototype stays retrievable at
`origin/source-voice-prototype`, and its own build, which the 10 and 11 November
entry above says the team could not get back, is `git show
origin/source-voice-prototype:source.html`.

**What it changes for a person: nothing they can see or hear.** Checked in the
code and not taken from the branch's name. The prototype changed no line under
`atuned_src/ui` or `atuned_src/shell`, and nothing in `ui/`, `shell/`, `funnel/`
or `tools/` calls `srcVoiceSniff`, `srcVoiceNarrative`, `srcVoiceChargeCycle`,
`srcVoiceGraph`, `srcVoiceIntelligence`, `srcVoiceCanon`, `srcVoicePattern` or
`srcVoiceEvidenceBus`. Only the tests call them. It is read only in the strict
sense: a loaded record and the engine's state were byte identical before and
after a call, and the graph step refuses unless the caller passes consent. So
none of his recent rulings is touched: Source AI's text prints only on the text
display, a sentence Source AI composes carries its mark, the structure stays 108
somatic addresses and 4 field anchors, and nothing here is a score (every report
says coherence is not measured). If anything in the layer's reports is ever
shown, it is text Source AI composed and takes the mark, and its catalog index,
which lists the addresses as one count, must say 108 somatic and 4 field
anchors and never a flat total.

**What the 96 are, in plain words.** A reference shelf. Each row is a named loop
a family can repeat, with the steps in order, what you could watch for, what
else could explain it, a protective move, a question, and links to the research
it leans on. They are in three layers: ancestral, generational and parental.
Every row says it is a design category informed by research and not a validated
diagnosis. Nothing matches a story to a pattern: run against realistic stories,
none of the 96 came out. A pattern comes out only when a caller types a name or
an id. The evidence bus is an empty envelope with nine labelled slots (source,
body map, avatar, compass, story bank, graph editor, laws, ritual builder,
release protocol), and every slot says action none and write authority none. It
carries status words and a count, with no text, no seat and no pattern id, so
even a consumer would have nothing to draw.

**What the 96 are not.** Not his canon from the manuscript: they came in a
package he uploaded on 1 November, which this repository does not hold, so who
wrote the rows is not recorded here. Not the list he described on 3 October for
the superego ("perfectionism, justification, entitlement, obsession"): no row is
named that, and the layer does not look for it. Not wired to Source AI's voice,
replies, mark or text display.

**What was changed in the port, and why.** Four things, each named.

- An entry the safety stop holds (`srcSafe`, `engine/safe.js`) is read as
  nothing by `srcVoiceIntelligence`, so it reaches no packet. The prototype read
  it: an entry that said the person wanted to die and was angry at their mother
  came out as a readable report and then as nine packets, ritual and release
  targets among them. Nothing consumed them, so no person was affected, but a
  seam must not turn a stopped entry into packets. `tests/source-voice-intelligence.js`
  holds it, and fails by name without the guard.
- One comment said "112 canonical nodes". It says 108 somatic nodes and 4 field
  anchors now.
- The test for the registry list typed a hand count. It names the registries.
- The voice gate's `check.py` gained the prototype's `NOT_COPY_ROUTES`, so the
  published paper titles in the research list stay data. A title reworded to pass
  a plain words gate is a false citation. The gate reads the same findings as
  before the port and none that stops a build. The set aside lapses the day any
  file under `ui/` names `PATTERN96` or `RESEARCHANCHOR`, and the stops come back
  with it.

**Cost, read off the build on 17 November.** The engine and every product that
embeds it grew by about 200 kilobytes, almost all of it the pattern rows: the
engine from 2,088,519 to 2,298,141 bytes, `source.html` from 6,801,579 to
7,011,711, and the packed file from 1,460,109 to 1,531,621. The funnel's quiz
page embeds the whole engine, so the public quiz carries the 96 rows and the
research links too (2,267,967 to 2,477,589 bytes), though no visitor can reach
them. That is the price of the revival as asked.

**Known defects in the revived code, found by running it and not fixed here,**
because this was a port and he has not seen any of it. The emotion cycle reader
marks a whole clause imagined when the clause holds the word "would", so "I was
terrified when the plane shook, and my hands would not stop shaking" reads as
hypothetical. The sniffer files "upset" under sadness at the heart while the
emotion cycle reader files it under anger. The family reader keeps only a fixed
list of descriptor words, so "my mother hid her feelings" is not kept at all.
All three are invisible today.

**Not wired into the build gates.** The five tests, `tests/source-evidence-bus.js`,
`source-voice-charge-cycle.js`, `source-voice-intelligence.js`,
`source-voice-narrative.js` and `voice-sniffer.js`, each pass with node alone
against the built engine and each fails against a deliberately broken copy.
They are not in a workflow, so `tools/orphans.js` fails them by name until the
integrator adds one step to the fast gates job that runs them. They print a PASS
line and no "N passed, M failed" summary, so they do not take a line in
`tests/floors.json`, which needs a tee'd log with a count. `.github/workflows/deploy.yml`
was left alone on purpose.

**The questions for the review, each with the ways it could go.** None is
answered for him.

1. **What are the 96 for?** (a) The superego content he asked for on 3 October.
   They do not contain his named list, so this means writing that list, and
   either replacing the 96 or adding to them. (b) A reference shelf Source AI
   reads from when it already knows a name. Costs nothing more, and nothing
   shows. (c) Retire them: delete about 200 kilobytes and the port of the
   package, and keep `aa449a80` as the record.
2. **Ancestral and generational.** On 8 November, round TD, he ruled "Let's
   combine ancestral and generational. They're the same thing." The library keeps
   them as two layers of the same size. (a) Keep three layers inside and show two
   on any screen, which costs a mapping. (b) Fold the two layers into one, which
   means editing every row of both and finding the rows that say the same thing.
   (c) Leave the layer names off every screen and decide later.
3. **If a pattern ever appears on a screen, under what word?** "Pattern" already
   means an imprint at one of the 108 somatic addresses or 4 field anchors, in
   the trace graph and across the product. One word per concept means these need
   a different name, and the name is his. It would also need every symbol in the
   rows unpacked: all of them carry shorthand with no legend (letter codes at the
   start of a definition, arrows and generation labels in the transformation
   line).
4. **Should Source AI ever ask the questions in the rows?** Most rows carry one.
   (a) Never, which matches the no two-way chat ruling of 10 and 11 November, but
   Source AI's reply ends in a question again since 17 November ("let's bring
   back replies"), so the layer's own "never auto prompt" line would contradict
   the product if a consumer passed it on. (b) As the one question a turn, which has to pass the question checks and
   the mark. (c) Held until he reads the questions.
5. **Do the evidence bus and the three readers stay?** The bus has no consumer and
   nothing to carry. The emotion cycle reader is a second emotion vocabulary
   beside the engine's own lexicon. (a) Keep all of it as a dormant seam. (b)
   Keep the pattern lookup and its two data files and drop the rest, which means
   moving `srcVoiceCanon` and `srcVoicePattern` out of `voice_intelligence.js`
   and cutting the prototype's other tests with it. (c) Decide when a first
   consumer is designed.
6. **Should the public quiz page carry this at all?** It embeds the whole engine,
   so a visitor downloads the 96 rows and the research links and cannot reach
   them. (a) Leave it, since it costs one shared file. (b) Build the quiz from an
   engine without the layer, which costs a second build target.

**What cannot be said.** Why he rejected PR #163. His words give no reason and
none is invented here. The layer was not on any screen of the build he judged,
as far as the code shows, so it cannot be named as the cause.
## The Avatar's Purpose view loses both rails, and Archetypes is hidden. Ruled 18 November.

His words, verbatim: "Okay, Amy, for the avatar purpose, let's remove the left
and right rail. And let's hide the archetype tab under avatar. Archetype. I
don't know what it's for. I don't know where it came from. I don't know what
it does. Okay, review this back. And then let's add this to the plate."

Read back to him as four things, and built as the first two:

1. **Purpose has no rails.** On the Avatar page's Purpose view the left rail
   (Root Energetics, Energy, Psyche, Matrix) and the right rail (Selection)
   are not drawn, and the centre takes the whole row. One rule in
   `atuned_src/shell/head.html`, beside the fold rules, keyed on the Purpose
   view actually being drawn in `#avbody`. Becoming keeps both rails until
   the Avatar page redesign, already in flight, takes them off everywhere;
   that was the default taken where he left it open.
2. **Archetypes is hidden, not deleted.** His word is hide. The pill is gone
   from the Avatar page, the Discover page's Avatar card now opens Becoming
   and says so, and the Character page's twelve archetypes are marks with
   their meaning on hover and tap rather than doors into a page that is not
   drawn. A view left set to Archetypes paints Becoming. The wheel, the card,
   the 1 to 5 rating and every rating already saved stay: the record still
   validates and exports `avatar.arch`. One line turns it all back on,
   `AV_ARCH_SHOWN` in `atuned_src/ui/avatarui.js`.
3. **What it was, in plain words** (below), because he asked.
4. **It is on the plate**: `TASKS.md`, round WI.

### What the hidden view was, for the next reader

- A ring of twelve character patterns (an archetype is a role a person tends
  to play: the Warrior moves toward a threat and counts the cost later, the
  Sage stops to work out what is true first). Press one and a card opens: a
  one line meaning, an Impact box naming the habit that gets in that
  archetype's way (its saboteur) and where in the body that habit sits, three
  yes or no rows on how it runs through you, and five buttons, 1 Hardly to 5
  Fully, for "How much of this is you".
- Where it came from: his own book's twelve (30 May), then his words on 27
  September, round HG, "we want to give a scale from one to five. People may
  not see their full potential, they're a magician as an example, they may
  not understand it", and 28 September, round JP, "I want the archetypes to
  be on its own subtab". Round KH took the percentages off. Round RB moved
  the ratings onto the record. MS22, 17 November, pointed the Character
  page's twelve at it.
- What it did: the 1 to 5 rating is saved on the record and nothing else in
  the app reads it. Measured on the live build c2bf52a2 by the historian seat:
  all twelve rated 5 and the same story run through gives a reading byte for
  byte identical to no rating. So hiding it changes no reading, score or
  ritual.
- What does move the app, and stays: the web quiz's twelve statements
  (`archSeedApply`, engine/archseed.js) and the Primary and Secondary picks in
  the left rail on the Field (`S.arcs`). That is the 11 November ruling, "It's
  self-reporting of their archetypes, and then as they input their story over
  time, the reality of those numbers adjust", built 16 November (TA9) on those
  two inputs and never on this view, which is why the view felt like it had
  no job.
- What a person loses while it is hidden: the only screen that sets or shows
  a 1 to 5 rating, and the only place the Impact box and the "How it runs
  through you" rows are shown. Nothing replaces them; that is his call.
## The Insight rail: one reading, one stack, nothing under Selection. Ruled 18 November.

His words, to the team, with a screenshot of the right rail: "This is for the
insight panel. It's not working as I designed it. The insight panel at the
very top should say insight. Whatever I select, it should give me source AI's
reading of the cascade of that information, how it flows through me, and what
the appropriate actions are. And then underneath that, it lists the stack from
superego down, which I can run protocols against. When I click on the icons
for saboteur, complex, hypercomplex, supercomplex, there's too much text in
there. This should just be the bars. And then that text field that says
something like back to the field, which says child emotion apathy. That's the
information that seems like it belongs in the insight panel, not there. So the
information that's within that selection panel looks like it's borrowing some
information from the insight panel. So the insight panel needs to be, the
text needs to be insightful. It needs to be much longer. The insight panel
will always show 3 paragraphs with dots for more information that you can
select and click through that panel. I don't think the nested complex or super
complex, hyper complex, etc. on that right rail is the way to go. Let's
unnest them and let's see what they look like unnested. Have your team read
back to me what I said, and let's clean up that right rail."

And a few minutes later, on the same rail: "Got another bug. So the insight
panel gives us information on our selected whatever. I can turn on source AI
and we could talk about it, or I can read about it. I can see the different
layers of it, and I can run a release from it. Everything beneath selection,
including flow, including seats, including grandiosity and predatory and
unbending and collapse and grandiosity and predatory, like it's all repeat.
Running now, grandiosity, that's all repeat, get rid of that. Laws of
integrity. Yeah, they're all on diagnostics. Get rid of that."

Read as, and sent back to him before it was built:
- the top of the rail says Insight;
- whatever is selected, Insight gives Source AI's reading of the cascade, how
  it flows through him, and the appropriate actions: much longer, always three
  paragraphs, dots under it to click through more;
- under it, the stack from Superego down, listed so he can run protocols
  against any level;
- the saboteur, complex, hyper complex and super complex icons show only bars;
- the "back to the field, child emotion Apathy" text belongs in the reading;
- the nested levels are unnested, and he is shown what they look like;
- everything beneath Selection leaves the rail: Flow, Seats, Running now and
  the Laws of Moral Integrity, because each is already on a diagnostics
  surface.

### What was built, and where

- **The reading** is composed in `engine/insight.js` (`insightRead`), host
  free, deterministic and offline, from fixed templates and named record
  fields. There is no language model. A paragraph is a list of segments
  (`text`, `src`, `kind`, `speak`, `fig`, `q`), and the screen and any voice
  render from that one list, one paragraph a request. Every segment names the
  field it came from and `insightResolve` walks that name back to the field; a
  percent is `fmtPct` of that field, never a decimal; a quotation is a
  substring of its source; an offer says is available, you can or if you want;
  a body place is the map's and never claimed as the person's; a graph edge is
  a registration and never a cause. The three headers are fixed labels: Where
  it sits, How it runs, What to do. Where the data is thin the paragraph is
  short and says what is missing, once, in one gap sentence. It is never
  padded and never borrows a neighbour's card.
- **The marks.** One Source AI mark heads the reading (`srcMark`, the 15
  November ruling), the paragraphs wear the Source AI colour, none is set in
  italic (the embedded Inter has no italic face), and a book line is quoted in
  the person's ink with where it came from on hover. `SRC_MARK_TIP` was widened
  once for every surface: "Source AI wrote this from your words and your
  reading."
- **One selection.** Every door that opens a card in Selection says what it
  opened (`insDoor`), and `rdShell` takes it. A card that never said anything
  leaves the selection empty, so Insight never says nothing is selected while
  Selection shows a card, which is what it did for 11 of 15 kinds before.
- **The dots** page through the cascade, one rung a page: the selection, then
  its parts heaviest first (up to three), then its parent. A child emotion
  pages through the saboteurs that run on it. A page with no data is not drawn.
  Tap, arrow keys and swipe; the block holds the height of its tallest page;
  every dot is an 8px ring in a 44px target and says its page, "Page 2 of 4,
  Victim + Pleaser"; a new selection starts at the first.
- **The stack** is six levels from Superego down, flat, each a header (its
  symbol, its word, its count) and bars. A level shows its six heaviest bars
  and any bar on the selection's lineage, then one "N more" chip. The child
  emotions are a fixed set of nine and show as nine. Off the lineage a fill
  turns neutral and is never darkened, because a dimmed seat colour turns Solar
  and Sacral brown.
- **A bar has two targets.** The body selects. A 44px ring at its right end
  opens that item's release already loaded (`relPick`) and starts nothing: only
  the card's own Release press does, and only that press spends the allowance.
  `insightRelease` is the one answer for the pill under the reading, the run
  glyph and the third paragraph. No release on an overshot item, on
  Entitlement (no feeling is mapped to it), on an address that holds nothing,
  or while the safety check holds. When the check holds the third paragraph is
  the one safety line. The safety door is never hidden or gated.
- **The selection card is identity only**: name, kind, percent and the
  addresses as rows. Where it sits, Both halves, Which way it leans, The
  opposite, What happens, The sentence it runs, What becomes available, Next
  move, Runs under and Made of are Source AI's reading or cut. The Wisdom
  school opens the same doors to say what a thing is, and there (`kbAnsOn`) the
  full card stays, because nothing else on that page says it.
- **Removed from the rail on every tab**: the Blueprint domain card at the top
  (`#person`), Flow and Seats (`#eshelf`, `#run`), Running now (`#fire`) and
  the Laws (`#laws`, `#allLaw`), and the old foot button. `renderShelf` and its
  two callers are deleted. The Laws are the one input that did not exist
  elsewhere, so the 21 boxes and the all slider moved whole, ids unchanged,
  into a fold on the Intake page (`#iqhand`, appended by `iqHand`).

### Where each removed block already lives on a diagnostics surface

- The Flow sentence: Summary, the Reading's second paragraph ("Flow stops at
  the root"), `ui/summary.js`.
- Seats and their held counts: Analytics, The Seven Seats. The four heaviest
  seats: Summary, In the body, Heaviest seats (a fold).
- What is running: the stack itself, and Analytics, What is running.
- The laws, as a reading: Analytics, Laws of Moral Integrity. The laws, set by
  hand: the Intake fold.

### What exists nowhere else, said to him and kept off the rail

Four small things from Flow and Seats were on the rail and on no diagnostics
surface: the Flow ring's own percent, each seat's pass percent, the plexus names
(Cardiac, Celiac and the rest), and the word "clear" for an empty seat. The seat
card (`runSeatFlowDrill`) already prints the plexus name. Default taken: they
stay off the rail, and the ring and the pass percents are for Analytics' Seven
Seats once the Psyche team's rework lands. His to overrule.

### The earlier rulings this replaces, each named once, on his 18 November words

- 4 November, the five tiers are one nested cascade with chevrons and "Or I can
  close them all": REPLACED by "Let's unnest them." STK_OPEN, the chevrons, Open
  all and Close all, and the one-tier-at-a-time body are gone.
- 14 November, "I just want icons, not full words, on one horizontal row": its
  object was the five tabs, which are gone. What survives is the order on a
  level header: symbol first, then the word, then the count.
- 16 November, the square button tabs, and 14 November, pressing an icon makes
  the selection: retired with the tabs. The selection drives the rail, never the
  other way round.
- 4 November, "Run a release comes off this panel": REPLACED by 17 and 18
  November. A release is run from the selection, and from a bar. The foot
  button that queued the heaviest eight of the whole field is gone.
- 4 November, Flow, Running now and the Laws come off the Field alone (the CSS
  said "he ruled this panel and no other"): REPLACED. The rail is one panel,
  and they are gone from every tab, not hidden.
- 14 and 15 November, the Selection card carries the reading and a Blueprint
  domain card stands at the top: REPLACED. The reading is Insight's; the card
  is identity.
- 15 November, nothing selected shows Source AI's general reading: already
  replaced by 16 November (empty, "nothing selected at most"), kept.
- 10 November, no two-way chat anywhere: replaced for one button by 17
  November. This build keeps the slot (`insightAudioSlot`, `#insaudio`) the
  unmerged Insight audio button attaches to and builds none of it.

Kept: no name in the reading (4 November), no "built from 5 held addresses"
(4 November), percents only, one mark for Source AI, the scroll with the rest
of the rail (17 November), symbol first and header second (16 November),
nothing highlighted when nothing is selected (16 November).

### Open, with the default taken

- **The Selection heading**: kept as a slim section under the stack, last in
  the rail. Folding it into Insight's first line is one move. His to call.
- **Superego**: the four addresses the left rail already reads (Justification,
  Entitlement, Perfectionism, Obsession), from the same table and weights. The
  Psyche team is reworking the left-rail icons; this row does not touch their
  code and should take their marks when both land.
- **An overshot item**: no release anywhere in the rail. No protocol is written
  for it. The Summary panel's two doors that queue a pattern's addresses (Release
  all and the one on each rung, `summaryPanelWire`) refuse an overshot pattern by
  name now, with the same sentence, because they spent release lines on addresses
  holding nothing (12 of a hundred gift lines on Sofia's Manipulator). What stays
  queued on its own, not built here: that panel's Release all still counts every
  leaf, so its N says more than one run reaches.
- **A long reading read aloud**: one paragraph a request, because the voice
  server refuses more than 600 characters in one go.
## Answers to the need you list. Ruled 18 November.

He read the status board's need you list (fourteen items) and answered it in
one dictation. His words, verbatim: "Okay, I'm looking at the what's running.
There's like 14 that says need you. The first one is a content gap. Um, I
have no clues what you're talking about. Pull, overshoot, installed, and
self-read. I have no context. Yeah, for the second one, I think I picked the
palette. If you miss a challenge 3 days in a row, I don't know. I think I
need suggestions from the team. Like, you can't force someone to do a
punishment, and then you have to assume they're going to self-report, even
if they do the punishment. If they don't, or do the punishment. I think the
punishment needs to be something that the user can learn. Why don't you go
ahead and create the frame for this ritual stuff, and we'll figure out what
content needs to go in it. So build the shell, and then we'll worry about
the content afterwards. I don't know what you mean by bottom row field %.
Show the weight on all the chakras as a %. Oh, right. This may be because we
had some like fractions. We're not doing fractions. Do we still have the
logic for the masks? Is that section still in code? I may want to revise
that. For the bottom row words, 3 words on the cards, seat or chakra, change
or tension, charge or tension. Oh, I see. Change seat and chakra to just
point. It's an assemblage point. You can call it AP, or assemblage point for
short, or point. We're going to use charge instead of tension. And neither
becoming or complete, we're going to use the word whole. Instead of clear
conduction against sabotage, just use clarity. Grace against false light,
just change that to grace. Oh, I see. Grace against shadow. So use the word
shadow. For the path links, I'm not quite certain what you mean, but you
should have all of the nerve to saboteur connections, or saboteur to super
complexes, to reverse engineer for the path links. For clear connection,
honesty, and natural growth, we need to go get their original names. I don't
know if that's like Lucifer or Asmodeus or whatever. Go out to the internet,
do our research. We have rules for our research. Find the rules on GitHub,
and then do your deep dive 4 times, create your records for your 3-path
stories. Do your research on those 3-path stories 4 times, so you get to the
mechanic and the behavior. Does I talk to source AI replace your 10 November
rule of no two-way chat? Yes. Yes, it does. That replaces it. The sniffer is
now sniffing specifically for words in my conversation. Avatar slider
meaning I don't know what you mean. The avatar tiers is for the avatars for
tier. Two, three, and four. One, two, three, and four. We're all
data-driven, so for the avatar ritual slider, when a ritual is marked done,
it should move the slider. I don't think we have math in our calculations
for positive, for reframes. All right, Emmy, review my input 3 times, sort
it against the 14 that need me and what's running. Organize it so that it
makes sense to your agents. And then get all this into plan and then
execute."

Read three times, item by item, against the board. Where a reading is the
team's and not his own words it says so, and one word flips it.

**Rulings.**
- **Words, everywhere.** "Seat" and "chakra" become **point**, an assemblage
  point (AP for short): the first use on a screen says assemblage point with
  its meaning, later uses say point. **Charge** replaces **tension** where the
  word names the stuck energy at a place in the body. **Whole** replaces
  Becoming and Complete as the name of the Avatar's percent. The pair named
  Clear Conduction against Sabotage is named **Clarity**; the pair named Grace
  against False Light is named **Grace**, and its opposite end is **Shadow**.
  Identifiers, saved keys and his own quoted words do not move (the same rule
  as the Wisdom school rename).
- **No fractions.** Any measure of a person is a whole percent, never "3 of 6"
  or "3/6". This restates the percents only ruling of 16 October and 18
  November and extends it to the "x of y" form.
- **Talking to Source AI.** Yes, a person talks to Source AI, and that
  replaces the 10 November ruling of no two way chat on the Avatar page and in
  the Source AI corner. The sniffer reads the words of that conversation.
  Source AI stays deterministic and offline: a conversation is not a language
  model, and the open decision about a model behind one server seam is still
  his, with the default of no.
- **OVERRIDDEN, 4 December: yes, a language model may write Source AI's
  words.** This is Decision 1 of the Source AI Companion plan sent to him 3
  December (`Source_AI_Companion_Plan_2026-12-03.md`): whether a person's
  words, turn by turn, leave the device and go to a model through the
  existing server seam so Source AI can answer like a friend, instead of a
  template. His words, after being told the dry, templated feeling he was
  hearing is that architecture working as built, not a bug: "Yes, of course I
  want it flipped on. That's why I had it designed. You shouldn't have to
  ask." The plan's own privacy terms stand unless he says otherwise: the name
  is removed on the device, no account id travels with it, nothing is kept on
  the server, the provider must confirm in writing it keeps and trains on
  nothing, each person sees one plain sentence and agrees once before their
  first talk and can turn it off, and a monthly cost cap per person falls back
  to the offline version. This is Stage 7 of that plan, and the plan's own
  table has it depending on Stage 5 (one safety check on every Source AI
  line, not today's three) landing first, sized by the plan itself as two
  large, roughly week-scale pieces of work in sequence, not a flag flip.
  Building it is in progress; this entry records the ruling, not that it is
  live.
- **Rituals move the Whole.** A ritual marked done moves the Avatar's slider.
  He observed that the engine has no math for the positive side (reframes,
  rituals): that math is to be built, data driven, with no points and no
  penalty for a miss.
- **The Avatar tiers.** Read as: the Avatar's layers follow the tier ladder the
  way the Field's saboteur, complex and hyper complex circles do. The team's
  reading, one word flips it: the body with its points and weights is the base
  every person sees, the torus is tier two, the auric field tier three, the
  energy body tier four (Practitioner). The tier names and prices stay as ruled
  in the tier ladder entries above.
- **If I miss.** Not decided by him. He asked the team for suggestions and
  gave the constraints: nothing can be forced, the app can only take the
  person's word whether or not they did it, and what happens must be
  something the person can learn, not a punishment. He ruled the order:
  build the frame (the shell) now, content later. The earlier default (a cost
  the person picks ahead of time) is replaced by those words.
- **The palette.** He picked the palette (B); it ships as the Glass blue
  lighting.
- **Path links.** Derived, not hand drafted: reverse engineer which patterns
  belong to each pair from the nerve to saboteur and saboteur to complex to
  hyper complex to super complex connections the product already holds.
- **Path stories.** For Clear Conduction (Clarity), Honesty and Natural Growth:
  research the original names on the internet under the project's research
  rules (found on GitHub), four deep dives each, down to the mechanic and the
  behaviour, and write the records.
- **Field percent.** Each point's weight is shown as a whole percent; his
  confusion about the question came from fractions, which are now ruled out.
  The team's default (each point's own fullness) stands.
- **Masks.** He asked whether the masks logic is still in the code: it is, all
  of it. He may revise that section, so nothing about it is removed. The
  bottom row card draws the five Character signs large unless he says
  otherwise.
- **Context owed, shipped.** The words Pull, Overshoot, Installed and
  Self-read shadow were put to him with no context. Already closed by
  80916962, before this ruling was recorded here: the four readings carry
  their meanings from GLOSS (engine/data/gloss.js), every place that
  printed them bare now carries the sentence, and r.Ig stopped borrowing
  the word integrity. He still reacts to the result in the app; nothing
  further is owed on the context itself.
## The worked examples carry a birth, the four Lances included. Ruled 18 November.

His words, verbatim, over the Field with "Lance 15, example" chosen and Root
Energetics reading "No birth data": "Got a bug, Emmy. Have one of your agents
wire in root energetics for these profiles, and make sure that these profiles
are just up to date with all the changes that we made."

OVERRIDDEN, the same day: the four Lance profiles had no birth, by the earlier
ruling that a made up birth would be read back to him as his own
(`engine/data/people.js`).

Read as: every worked example shows sun, moon, rising, the year animal, life
path and the gene key on the Field's left rail and on the Avatar. The four
Lances are one person at four depths, so they share one birth. It is invented:
1972-08-27, 13:15, Johannesburg, time zone Africa/Johannesburg, chosen by a
search for a reading whose signs each sit well inside their sign, and for the
age of 54 the rows already said. It is nobody's birth, and if it happens to be
his, he says so and it moves. They still carry no full name, because any
surname is either his real one or a made up one that the name numbers would
read back as his; the six readings he named come off the birth alone.

What moved with it, because the readings were wrong for everyone and an
example cannot be up to date on top of a wrong reading:
- **The gene key wheel started 1.75 degrees late.** Gate 41 opens at 2 degrees
  Aquarius and the wheel had gate 25 at 0 Aries, so every line was one or two
  out, the gate itself wrong on about 31 births in 100, and nearly every
  profile wrong. Steve Jobs, a published 6/3, read 5/1. Every example's gene
  key and profile moved once (`engine/astro.js`, `GATE_START`).
  **This moves every person's reading, not only the examples'.** Anyone who
  has entered a birth sees their gene key line change once, about 31 in 100
  see the gate itself change, and most see their profile change. The old
  reading was the wrong one.
  **And SOURCE (reboot-os) has not moved.** `source_os_v151.html` reads the
  same wheel from 0 Aries (`_lonToGate`, no start offset), so after this lands
  the two codebases, which this file names as cross compatible, disagree on
  the gene key for about 31 births in 100 and on most lines. Routed to the
  SOURCE seat, the same anchor (gate 41 opens at 302 degrees) checked against
  Jobs reading 6/3. Until it lands there, a gene key read in SOURCE and one
  read here can differ for the same birth.
- **The nine cities read their clock offset off their time zone** and not off
  two hand written rules that put Wren and Abraham an hour out.
- **The year animal goes through the same check as every other reading**, so
  an untimed birth on the Li Chun day, where the hour decides the animal, says
  it needs a birth time instead of guessing.
- **An example's age is read off its birth.** Wren and Abraham's typed ages
  were already a year behind, and Tomas's was four days from it.
- **An example's record carries its birth and name**, so the Avatar's birth
  fields show what the rail shows. Whichever door builds the record first,
  the picker or the Clients page, builds it the same way (`exampleRecord`,
  `engine/birth.js`): the Clients page used to build a bare one first, and
  every client's birth then read empty on the Avatar.

Still open, and his: whether the examples also carry an avatar name and title,
tags, a stated four letter type, archetype self report and journal verdicts.
Those are words in his voice for sixteen people and were not invented here.
## The Psyche panel holds Matrix, Superego and Action, and nothing else. Ruled 18 November.

His words, first, on two screenshots of the Field's left rail under the
heading Psyche (it was six sections: The book's levels, Child emotions, Matrix,
The chain, Superego, Laws of Action):

> Review this with your team. I asked you to get rid of everything in these two
> images. I asked you that a long time ago. Review it with your team. Maybe keep
> the matrix for now, but get rid of everything else. It doesn't belong there.

And then, when the first reading of that was "strip the panel down to a
matrix", his correction of it, whole:

> I didn't say strip the psyche panel down to just a matrix. I'm saying
> everything that's from the word psyche. Like, I never asked you to put in the
> book levels. I don't even know what that is. I also asked you to remove the
> child emotions because we're going to have the person do self-reporting in
> the diagnostic. I also asked you to get rid of the chain. I don't even know
> what this is doing here. That got put in there by you automatically or
> automagically. Super ego. It needs to be more iconographic. You can keep
> super ego, but get rid of the laws of action. Or just make that action and
> give me them as 6 icons, so symbolic icons. Actually make it a bar. Make them
> all bars, like the ones for like CQ, vitality, energy, flow, etc. Make it a
> bar. And then super ego, make those icons. 4 icons horizontal. And make them
> symbolic. And give it a %. We don't do points anymore.

Read as, and built as: the panel keeps its Psyche heading and holds three
sections in this order, with no paragraph, no sub heading and no empty state
sentence in any of them.

- **Matrix.** Unchanged, "for now".
- **Superego.** Four symbols in one horizontal row: Justification,
  Entitlement, Perfectionism, Obsession. Each is a ring filled to its figure,
  with a mark inside it that stands for the defence (a balance tipped to one
  side, a crown, a rule with its ticks, a spiral wound inward), and a percent
  under it. The name and one sentence of meaning are on hover and tap and in
  the spoken name, never printed beside the symbol, because "Perfectionism"
  does not fit a column that is 60 pixels wide.
- **Action.** The six gates as six bars, drawn by the same function the CQ,
  vitality, energy and flow bars are drawn by (`rbRow`, `ui/component.js`),
  right action first (Awareness, Detachment, Intention) and wrong action under
  it (Ignorance, Attachment, Aversion), in the book's order. The word is
  Action, the word he gave the Journal's rail on 10 November.
- **Gone.** The book's levels. Child emotions, with its eighteen sliders and
  its two bulk sliders. The chain, with Outside the chain, Archetype and Field
  anchors. The Superego sub heading and paragraph. The Laws of Action sub
  headings, paragraphs, empty state paragraphs and the Avoidance block.

**What the two percents are.** Said once here, and said again on hover.
- **A Superego figure** is `fmtPct('weight', BY[i].sq)`: the charge held at the
  address the book seats that defence at, out of the most one address can hold,
  whole number and percent sign, the dash for nothing held or nothing read. It
  is not a reading of the defence. A story written in the language of
  justification can read 0, and one line of anger can read 16, because what the
  engine measures there is anger or fear held at a place in the body
  (`AMPLIFIER`, `engine/data/registers.js`; `n.sq`, `engine/compute.js`). The
  hover says "its figure is the charge held at its place in the body" and
  never says it is how much of the defence a person shows. A real reading of
  the defences from a person's own words is a separate piece of work and is
  open, below. The figure used to print as `10.0` beside a ring filled in
  percent: points, in the one place the 16 October percent ruling had already
  ended them.
- **An Action figure** is `fmtPct('gate', verpRead().pct)`: this gate's share
  of every action read across the person's stories, so the six add up to one
  whole and a person shows on both sides at once. It is the figure the gate
  drill and the Journal print for the same gate, so the bar and the drill never
  say two things. A gate with none of its own prints the dash, never 0%. With
  nothing read at all the six bars draw unlit.

**The formatter is the one that was already there.** `pct` and `fmtPct`
(`engine/pct.js`), kinds `weight` and `gate`. Nothing new was added, so
another team's percent only formatter reuses the same two calls.

**What each removed block said, and where it lives now.** The meaning table
(`engine/data/gloss.js`) carries one sentence for each, so no term lost its
explanation:
- the Superego paragraph is the hover on the Superego header (the table's
  existing `superego` entry, so the word has one definition and not two);
- the four defences each get `superego:<name>`, and the one whose address no
  child emotion reaches (Entitlement) says so while that is true, read off the
  address and never typed. A press on a symbol opens the address card headed
  with the defence's own name and that same sentence, straight under the
  address (`nodeDrillHtml`, `o.amp`), because the figure is the charge left at
  the address and not a reading of the defence, and a card headed only
  "Solar, Arrogance" let a person read it as one (skeptic's finding, 18
  November). The address with no name yet is titled "Unnamed, Root 08", never
  the key it is stored under, and its card says why no story reaches it and
  stops there, without the team's own words "open ruling". The eyebrow names the
  seat as the product does everywhere else, "Justification, at the solar seat";
- the Laws of Action paragraphs are `rail:action` and six `gate:<name>`
  sentences, each saying what the move is and what its figure is;
- `child emotions` and `field anchor` are new, and each has a caller now: the
  Matrix caption's own "9 child emotions" carries the sentence on hover, tap and
  to a screen reader (`mxKey`, `ui/personas.js`), and the card a field anchor
  opens is headed "Field anchor, above the body" with the sentence on hover and
  tap, where it used to print its storage key, Field-Above. The first cut also
  wrote an entry for `chain`. Nothing on any screen asked for it, so it was cut
  and not left as a sentence no one can reach; each tier of the chain keeps its
  own entry. `tests/psychepanel.js` (F) wraps the lookup, draws the panel and
  opens the cards, and fails on any entry the round added that nothing asked
  for;
The gate drill keeps its longer text. The Avoidance reading stays where it is
never shown alone, the Journal's Laws accordion, with the two readings it is
built from.

**Why his earlier asks never stuck, and he was right that he made them.** Read
off the record on 18 November, not from memory:
- **28 October.** He asked for the superego, the six gates and "the full
  cascade wiring of the Psyche stack" on the left menu. A seat built each, and
  widened two of them: the chain colour legend was its answer to "nothing has
  been wired", and The book's levels was its reading of "Psyche stack". He did
  not ask for those two in those forms.
- **2 November.** "Move child emotions to diagnostic." It was built as a
  button that opened the diagnostic and left the sliders where they were.
- **5 November.** He marked a screenshot of this panel for removal: five rows
  out, Matrix kept (SV22, PR #188). It was built and tested, and held as a
  draft because it was read as clashing with the 3 October ruling. That ruling
  only asked to add the superego to the left menu, so the clash was a
  misreading, and the removal was bundled into a four screenshot job about
  another panel, so it had nothing of its own to stand on.
- **14 November.** "Delete those for good." It was written to the status board
  as ruled and ticked done, and nothing was queued to build it. The Insight half
  of the draft was rebuilt on main that night and the Psyche half left behind
  on purpose, on the same misreading.
- **15 November.** The question came back to him in jargon, he said he did not
  follow it, and his answer about "the Psyche stack" was read as an order for a
  different surface (the Journal's Psyche stack tile).
Plain reason: the word "Psyche stack" names three different things in this
product, the ask lived in one backlog line and not in this file, and a ticked
line on a board read as finished while the page stayed the same. This entry is
the durable place. A board line that says ruled is not done until the page has
changed.

**Superseded by this.** TASKS.md SW5 (14 and 15 November, "a visual on the left
rail showing the chain connected"): he says get rid of the chain, so it is
dropped. TASKS.md SW2 (child emotions become questions in the diagnostic) is
not superseded and is not done: the funnel quiz asks none of the nine and the
Intake's "Emotional axes" block feeds nothing, so after this round nothing a
person types moves their nine charges except the four letter seed and their
stories. Removing the sliders did not wait for it.

**Left alone on purpose, each his call.**
- The Field's glass bar still has a circle called Laws of Action
  (`ui/fieldbar.js`, held by `tests/functional.js`), and the right rail's
  Insight stack still has a Child emotions tab. The first is a layer of the
  Field and the second is a reading, not a place to type; neither is in the
  Psyche panel.
- The Journal's left rail keeps its Emotions, Psyche stack and Action
  sections.

**Open, written down with the ways it could go.**
- **Entitlement reads the dash for everybody. This is the first question to
  him.** Measured on all sixteen people the engine carries (18 November): the
  charge at Entitlement's address is 0 for sixteen of sixteen, because that
  address, the unnamed Root address (`Root_08_Unnamed`, address 8), has no child
  emotion and a story's charge lands on an address through its child emotion. So
  the crown is permanently unlit and its hover says no story reaches it yet.
  Ways it could go, and what each costs:
  - keep four, the crown always unlit (built, the default). Costs nothing and
    shows him the gap, and costs a symbol that can never light for anyone;
  - show three. Costs one line and a test, and the four he asked for become
    three until the address is ruled;
  - wire it. Either he names a child emotion for address 8 (the engine then
    reads it with no other change), or he moves the amplifier to address 38,
    where the book's node list already has a Solar address named Entitlement
    with anger under it. The second changes a table he ruled (`AMPLIFIER`, AM01,
    tag R, `engine/data/registers.js`) and the codes and errata that compare it
    to the book (`engine/data/codes.js`, `BOOK-ERRATA.md`). Either way it needs
    his ruling on that address (CLAUDE.md, "His, not mine").
- **A real reading of the four defences.** Question two to him. The figure is
  charge at a place in the body: on Derek it reads 54%, a dash, 30% and 54%
  under a balance, a crown, a rule and a spiral, and a person can read a ring
  with a percent as "how much of this defence I carry". The hover, the spoken
  name and the card a press opens all say it is the charge held at its place,
  and none says it is a reading of the defence. Whether it should stay that way
  or become a real reading of the defences from a person's words is his call.
  Reading the defences themselves from a person's words (blame and "anyone
  would have" for Justification, "they owe me" for Entitlement) has a word list
  in the engine's lean reader already, and nothing counts Perfectionism or
  Obsession. New arithmetic, not built.
- **One phrase reads as a full bar.** One line that says "I avoided him" is
  Aversion at 100%, true as a share and thin as evidence. The bar and the drill
  print the same share today. A floor of about six phrases before a figure shows
  would have to move the drill and the Journal with it, so it is not built here.
- **Two things called Awareness on one rail.** The reading (how strong what you
  mean is) and the gate (noticing the feeling) are both on the Field's left
  rail. Each bar's hover says its own meaning. Renaming either is his call.
- **The wheel's dot colours.** The chain legend was the one place that said
  yellow is a complex, orange a hyper complex, red a super complex. Hovering a
  dot still names its tier. Whether the colours need one line of their own on
  the wheel is open.

## Talk with nothing said: the circle rests, no Source AI word on the screen, no hover card on the circle, and Commit holds still. Ruled 18 November.

His words, verbatim, on a screenshot of the Dashboard with Talk open, five
things circled in red: "This is feedback for the dashboard. When I click on
talk and I haven't said anything, source is already activating and animating.
That's a bug. This text in the lower left that says listening, there should be
no text on that screen. That's a bug. At the very bottom, it says listening,
press again to stop. There should be no text there. That's a bug. And then
this tooltip isn't working. Let's turn that off for now. And one thing to look
into, the commit button keeps jumping to the upper left-hand corner every
like 10 seconds, briefly. So there's something going on with this animation.
Read this back to me, and then let's get this fixed."

Read as, which is the read back he asked for, five changes:
- **Talk with nothing said leaves the circle exactly as it is at rest.** No
  beat, no purple trace along the bottom, no newly lit rings, for as long as
  nothing is said. The cause was not the microphone. Talk speaks the greeting,
  the circle was handed that audio as if it were a reply, and the circle sets
  one latch when it hears a voice (`engaged`, `ui/srcface.js`) that nothing
  releases, so it ran its beat and its trace from the greeting on. The
  greeting is still asked for, still spoken and still holds the recording
  while it plays (the 13 November ruling, every reply spoken, stands); the
  circle just is not told about it (`stSrcSpeak`, option `rest`). And a
  recogniser result with no word in it, an empty final, spaces, a lone
  hesitation sound (uh, um, er, ah and their spellings, and the article the
  recogniser invents out of hiss), is not a turn any more: it is not written
  into the entry, not read by the circle and not answered out loud
  (`stMicNoise`, `ui/storyui.js`). It names hesitations and never words: yes,
  no, "I don't know", sad, and the spoken yes (mm-hmm, uh huh, mhm, hmm) are
  real answers and pass, anything the safety door reads passes first, a final
  with a star in it passes so the existing "Dictation hid a word behind stars"
  line still speaks, and letters and digits are read as Unicode so speech in
  another script is never mistaken for silence. The spoken yes is on the
  engine's own list of brief answers (`SRC_ACT.brief`, `engine/evidence.js`),
  and a first cut of the guard dropped it, so a person who said mm-hmm to a
  yes or no question heard nothing back; a second look put it back.
- **No word of Source AI's own under the circle.** The italic Listening at the
  lower left was the live caption's placeholder. The caption prints the
  person's own interim words while they speak, as the 29 October ruling asked
  ("I should see my input as I'm talking"), and nothing else. It keeps one
  line of height when empty, because taking it out of the flow moved the
  circle by 13 pixels on every sentence.
- **No bar for the open microphone.** `status('Listening. Press again to
  stop.', 'ok')` is gone. The state is now said to a screen reader and never to
  the page: a hidden polite region, `#micsay` in `shell/body.html`, written
  from the foot of `stRender` when the microphone opens or closes
  ("Microphone open.", "Microphone closed."), and not again on a silent
  restart. `status()` itself is untouched, so every failure still shows in the
  dock, as a failure, and is logged.
- **The circle's hover card is off, for now.** It was the seven line key
  (17 November, "This tooltip, it's insane. That text in the tooltip needs to
  be direct."), carried as the canvas's `title`, which the tooltip engine hangs
  off the whole canvas box: 900 by 420 in the Journal where the circle is 416,
  so the card opened 250 pixels from the thing it described. The text is kept
  as data, `SrcFace.key()`, and the canvas keeps its aria-label; nothing may set
  a title or a data-tip on that canvas while this stands. Turning it back on is
  one line.
- **Commit does not move.** It was not jumping, it was sliding in from the
  upper left corner of the Journal pane: `stHeroPlace` places each control by
  writing left 0 and top 0, reading it back, then writing the real place, and
  `.btn` carries `transition: all`, so every placement was a 120 millisecond
  glide from the corner. It repeated about every eight seconds because a
  recogniser that hears nothing ends itself, `ST_REC.onend` restarts it and
  renders the page, and every render builds a new button and places it again.
  Talk, the keyboard and Dashboard do not slide only because their transition
  lists do not name left or top. The transition is now off for the length of
  the placement and put back after a read has flushed the final position
  (`put` in `stHeroPlace`); a CSS rule that pinned the button would have
  hidden the cause.

What this overrides, in one clause each, per the 15 November rule: the
17 November hover on the circle (off, for now, text kept); the
"Listening" placeholder of the 29 October live caption (the person's words
stay); and the `status('Listening...')` line of `stMic`. What it does not touch:
Talk's own hover, which is the one hover left on that screen and explains
itself; the crisis safety line and its door; every error line; and the words
the circle draws on its own canvas during a reading.

Held by `tests/talksilence.js`, which was run on the build from before the fix
and on a copy of the fixed build with each fix undone, one at a time.
Measured on 18 November in headless Chromium on a real own record, Talk
pressed and nothing said, a three second greeting, against the circle's own
rest (the lit pixels of the real canvas, a channel above 110):
- the build from before, `c2bf52a2`: the circle's lit pixels averaged 4650
  against a rest of 1077, 4.3 times, in all 33 samples over nine seconds, and
  its state read engaged with the centre word Answering; "Listening" under the
  circle; the dock open with "Listening. Press again to stop." and one logged
  line; the seven line card on a hover anywhere in the 900 by 420 canvas box;
  Commit 29 samples out of 800 away from its place at 1600 and 26 at 390,
  with 54 and 50 browser glides on left or top in forty seconds, painted at
  the pane's upper left corner (11, 78) before sweeping home; and uh, Hmm.,
  the, "Um, uh" and bare punctuation filed as turns, each answered out loud
  ("Say more about that.", "I'm listening.").
- this build: the lit pixels averaged 1235 against a rest of 1091 with no
  sample above one and a half times the rest maximum, engaged never true, no
  word, no bar, nothing logged, no card, 0 samples away and 0 glides at both
  widths through seven silent restarts, filler and empty results dropped with
  no render, and a real sentence still wakes the circle to 6180 and is still
  answered out loud.

Open, and his call, written so he does not have to go and find them:
- **A room noise the recogniser mishears as a lone "hmm" or "mm" now counts as
  a short answer.** To keep the spoken yes (mm-hmm, uh huh, mhm, hmm), the
  guard no longer drops those four sounds, so a quiet room that the
  recogniser hears as a lone hmm lands as one short turn, which Source AI
  answers and which wakes the circle once. The other way round, dropping them,
  silently ignored a person who said yes. Which mistake does he want? The
  build now takes the first, because a dropped yes leaves nothing on the
  screen to say why. Not his call yet.
- **The words the circle draws on itself while it is reading** (the centre
  word, which runs Listening, Found, Weighing, Holding, Answering, and the
  seat labels such as "Root, Fear" on the rings). They are drawn on a canvas,
  so no text probe sees them. Do they count as "no text on that screen"? If
  yes they go; if no they stay. Not changed.
- **After his first real sentence the circle stays awake** (beat and trace) for
  the rest of the session, because `engaged` is never released. Should it go
  back to rest a few seconds after Source AI finishes answering, or stay awake
  once a story has begun? That is the 17 November design and was not changed.
- **Talk's own hover card** ("Talk by speaking instead of typing...") is the one
  hover left on that screen. Keep it, or shorten it, or take it off too?
- **When the circle's hover comes back, and saying what?** It is off "for now".
  The key is kept word for word, so it can return with the same text or a
  shorter one, hung off the circle and not off the box.
## Source AI is a conversation and not an algorithm. Reported 17 November, built 18 November.

His words, verbatim, on a screenshot of the Discover tab with three things struck in red: "Source AI animation appears broken when I load up the dashboard without saying anything or profile. Animations are automatically playing. There's a tooltip that looks like it's a paragraph long that needs to go. There's text still that says I'm listening that needs to go. There's text that says 0 words hidden. I don't understand why this is here. This should not be there. But the software needs to be validated. Source AI, it needs its logic reviewed. Right now, there's a lot of bugs with it. And right now, there's something with Source AI where it's not having a natural conversation with me. It keeps repeating, what are we talking about today? So it's acting more like an algorithm and not something intelligent I could have a conversation with. And I may put a limitation on it somewhere that is creating this experience. That's undesirable."

Read as, and measured on the build before (c2bf52a2) with a stand-in microphone and voice:

- It repeated because the page filed every result the speech service handed back as a turn. A lone "uh", "the", "um" or "hmm", and Source AI's own voice coming back through the speakers, were each a turn, each answered aloud, each read by the circle and each saved into the draft. And the opener was said on every press of Talk and inside the answers to "hello" and "can you hear me": four presses of Talk spoke it four times, and answering hello and can you hear me spoke it two more.
- The circle moved with nothing said because the voice playing a line, and any reading, switched the circle's motion on and nothing ever switched it off.
- "I'm listening." was the status line, the placeholder under the circle and the word the canvas drew at the centre. "0 words hidden" was the stars chip drawn with its count. The hover was seven lines and over eighty words.

What changed, each held by `tests/srcconvo.js` and, for the engine half, `tests/evidence.js` group SK13:

- A result that is no words, or is Source AI's own line said back, is not a turn. A short answer is (yes, no, I don't know, sad, what), and the door to help is read first and never refused. The recording starts half a second after a line ends, and a person who is mid sentence when a line arrives is not talked over.
- The opener is said once a conversation. Three new acts are answered as what they are: a complaint that it repeats, a thanks and a goodbye. A turn with no seat in it is answered from seven lines and, when the engine holds one, one thing the person said back in their own words ("You said "my boss"."), never the same line twice.
- The circle is at rest until a sentence with a seat in it is read, and goes back to rest after it. No "Listening" is printed on the screen or drawn on the circle; a screen reader is still told the microphone is on. The hover is one line. The chip is the star alone on every view and absent at zero.

Overridden, named once: the 11 November decision that a press of Talk always falls through to the greeting (it said the opener on every press), and the 17 November hover key (it was still a paragraph). Kept: one bubble a turn, no two way chat, every reply spoken (13 November), the safety door never gated, a reading is not a score.

Open, his call: Source AI is deterministic and offline, so "a natural conversation" here means it does not repeat, answers what was said with a word of the person's own, and knows when to be quiet. A conversation that follows any subject would need a language model behind one server connection, which is the first thing in this product that sends a person's words off the device. Not built, not defaulted.
## The Insight well talks, one button only. Ruled 17 November

His words: "the insight panel is source ai's translation of whats selected.
i want this to be an audio button too. if i press it, i can talk to source ai
about the parent and children and how it works through me and run a protocol
to release it."

**What it overrides, and how far.** "No two-way chat, anywhere, including the
voice" (10 November, above) is overridden for this one button, on the Reading
row of the Insight well (`stkWellHtml`, `ui/ui.js`), and nowhere else. The
Journal's own conversation is unchanged by this entry. A later seat that finds
two-way talk in the well is reading this ruling, not a regression; a seat that
wants two-way talk anywhere else needs a new ruling.

**What the button does** (`ui/stksay.js`):

- A press speaks the well's three facts, Built from, Feeds and the Reading,
  through `stSrcSpeak`, the one voice, then listens on its own recogniser.
- What the person says is matched against a closed set: a part's or the
  parent's name, what it is built from, what it feeds, how it works through
  them, stop, and release. Anything else gets one fixed line naming what can
  be asked. Every word is read off a record (`railStkKids`, `railStkParent`,
  `insightSpeak`) or is a fixed line. No body place, no percent, no name.
- Talk here never becomes the person's story: nothing reaches `ST_TEXT` or
  `SRC_CHAT`, so nothing is parsed, charged or kept at Commit.
- Saying release opens the release card through `relPick`, the door Summary's
  Release all already uses, so the allowance applies and the card says the
  cost. The card's own Release press starts the run. A word never starts one.
- A worked example refuses the press before anything is spoken
  (`showRefuse('talk')`).

**Amended the same day, after an independent audit of the first build.** What
changed and why, so a later seat reads it as the ruling and not a regression:

- **The safety door comes first.** While `stSafe()` stands, a press speaks the
  one line the Journal's voice speaks (`srcSayNow`, which reads `CRISIS_SAY`)
  and nothing else: no pattern reading, no release offered, no microphone
  after it, and the button is never greyed or hidden for it. The first build
  went on reading the pattern in full under the door, so Source AI's two
  voices acted differently under the same door. Built this way on the audit's
  finding; if he wants the well to read the pattern under the door, that is a
  new ruling. Nothing escalates: no modal, no new colour.
- **Escape stops the button on the first press.** The tip the button carries
  used to take the first Escape; the key is read ahead of it now, so one press
  stops the button and closes the tip.
- **A command is the whole utterance.** "Release" opens the card only in a
  short sentence that is not a question and holds no negation, so "I don't
  want to release it yet" opens nothing. "Stop" ends the conversation only as
  the opening word, so a question that contains it does not. What nothing
  matches still gets the one fixed line.
- **A copy opened from a file is told so.** The voice server refuses an origin
  of null on purpose, so from disk the button draws itself off, its tip says
  Source AI speaks only from the hosted copy at atuned.world or from
  http://localhost, and the Journal's voice says the same sentence before any
  request goes out. One function decides it (`srcVoiceWhyNot`,
  `ui/storyui.js`); tests set `SRC_VOICE_STANDIN` (tests/net.js) because their
  stand-in server answers for the hosted one.
- **One sentence, shown and heard.** The kind is spelled as the Reading row
  spells it (`INSIGHT_KW`, `ui/ui.js`), and a name with a + or a / in it is
  said with "with" in the line and in the row, which are one line.
- **A line that talked over the well's is not cut by it.**

`tests/stksay.js` holds it. Not measured: how long the longest opening line
takes on the real voice against the thirty second cut (`SRC_VOICE_MAX`); the
longest is a few hundred characters, and the real voice's pace has not been
timed.

## The Summary is who I am today and what Source AI is seeing, with her button on the page. Ruled 27 November

His words: "I also want my Source AI button here so I can press it and have
Source AI talk to me about this stuff... that shouldn't take me to a brand new
page. That should be a little button that activates source as a conversational
AI on that page."

**What it overrides, and how far.** "No two-way chat, anywhere, including the
voice" (10 November) is overridden for the Summary, as it already is for the
Insight well (17 November) and the Avatar page (18 November). Named once: the
21 November Summary button that took a person to Discover and pressed the
Journal's hello there (`sumHelloWire`) is gone, because it was exactly the
jump to another page he has now ruled out.

**What the page is.** His words: the Summary is "who I am today and what
Source AI is seeing". So it is the name at the top left, the Source AI button
at the top right, and the Reading directly under them. Struck, each by name:
"Who this is" and its icon, the right rail, the 15 percent ring, the three
Today fields, What drives it, Your Patterns and "Written from the nine axes".
The left rail is the person's whole root energetics as bars stacked on top of
each other with every name printed, so no hover is needed to read one: the
birth, Sun, Moon, Rising, the Chinese year, the numbers, the Design profile
and gates, the roots, the domain and the two archetypes. No birth suggestion,
no What is running and no masks.

**What the button does** (`ui/sumtalk.js`, a sibling of `ui/stksay.js`):

- A press speaks the first sentence of each Reading paragraph through
  `stSrcSpeak`, the one voice, then listens on its own recogniser.
- What the person says is matched against a closed set: the stack, the body,
  the energy, the blueprint, stop. Anything else gets one fixed line. Every
  word is read off the Reading the page holds.
- It never writes to the journal. Nothing reaches `ST_TEXT` or `SRC_CHAT`, and
  the conversation is not kept: leaving the tab, or changing profile, ends it.
  The Journal's conversation could not be reused for this, because every turn
  of it is committed into the journal entry (`srcTurnCommit`).
- The safety door comes first, as in the well. A worked example refuses the
  press. One microphone at a time: the Journal's and the release's mic presses
  cut this one.

**Cost of the strike, named.** Today's summary (`#sumday`) and Your Patterns
had no other home on the page. The day is no longer saved on opening the
Summary, because a day nobody sees is not a record of a day. The engine's
`loopRead` and `ui/daily.js` stay.

## Glass blue, an eighth lighting, from the palette board's variant B. Ruled 18 November.

His words, verbatim, choosing between two pictures of the same screen on the
palette board: "Let's go with B. For the palette. And let's add that as a new
light mode." B was captioned "Real app, palette variant B (more blue)": Glass
white with its neutral greys moved from warm cream toward blue. The other
picture, A (quiet), is not built.

Read as three rulings:
1. **It is a new lighting, beside Glass white, and Glass white does not move.**
   The app calls a light mode a lighting. It is named Glass blue, id
   `glassblue`, and sits straight after Glass white in `LIGHTINGS`
   (`ui/panels.js`). Glass white's tokens, its stage and every pixel it painted
   are held exactly by `tests/glassblue.js`, and with a baseline build every
   element's painted colours on every tab.
2. **The palette is B, as measured.** The settings behind the B picture were
   lost (the variant was never committed), so they were read back out of the
   picture, surface against the same surface in a real Glass white render. The
   numbers, red, green, blue from 0 to 255:

        surface                 Glass white      Glass blue       read from B
        top bar                 246,246,244      238,243,249      238,243,249
        middle panel            234,232,226      224,229,235      224,229,235
        Release panel           234,232,226      224,229,235      224,229,235
        bottom cards (three)    234,232,226      224,229,235      224,229,235
        sort row                231,229,223      221,226,232      221,226,232
        stage between cards     242,241,236      233,238,243      233,238,243
        page, top left          230,229,224      225,230,235      225,230,235
        page, left edge         219,218,213      214,219,225      214,219,224
        status dock             247,246,244      237,242,247      238,242,247

   and the tokens that produce them, Glass white then Glass blue: `--bg`
   #E8E7E2 then #E3E8ED; `--panel` rgba(255,255,255,.62) then
   rgba(245,250,255,.62); `--sunk` rgba(228,226,220,.60) then
   rgba(218,223,230,.60); the stage #F2F1EC then #E9EEF3; `--ink` #14161C then
   #13181F; `--mid` #4A4843 then #454B52; `--dim` #6E6B65 then #656B72, the last
   three read off the darkest pixel of a label in the picture. `--panel-2`,
   the edges, the shadow, the tooltip ground and the Field's denser panes
   follow in the same direction, since the picture shows none of them. The
   accent, the gold, the green Release button, the black Source AI box and
   every seat colour are Glass white's own. Two things in the picture are not
   matched and are left out on purpose: the left rail's cards and the stage's
   vignette, because the 14 November layout stacked different panes there, so
   the same pixel is a different surface.
3. **Every lighting says what it is, in one sentence, on hover and on a held
   press.** The picker's entries are marks with no words. The name is the
   tooltip's header and a short sentence is its body, through the one tooltip
   (`ui/tip.js`), for all eight and not only the new one. Glass blue's reads
   "Pale frosted panels with a cool blue tint." On a phone a tap still chooses
   and a hold of about a second and a half explains, as it does for every
   control. His 17 November ruling that no paragraph sits under the lighting
   row stands: nothing is added to the screen, the meaning is behind the mark.

How it is built, and why this way. The body carries BOTH classes, `glasswhite`
and `glassblue`, so every Glass white rule, every light ground check and every
canvas that reads the stage keeps working unchanged, and `body.glassblue` in
`shell/head.html` states colour only. Three places compared the lighting's name
to the string `glasswhite` and now read `GLASSWHITE_KIN` (`ui/component.js`):
`LIGHT()`, `seatCol()` and the class toggle in `setLighting`. The canvases
carry five light colours of their own, warm on Glass white because its stage is
cream, and each asks `COOL()` for its blue twin (the pale a quiet node washes
toward, the plate behind a label, the halo a word is stroked on, the Compass
well's fallback). The Field's redraw cache under reduced motion was keyed on
`LIGHT()` alone and so would have kept Glass white's cream through a switch to
Glass blue; it is keyed on the lighting's name now. `punch` was the precedent
for a lighting added after the first four (`git log -S punch`); the difference
is that Glass blue reuses Glass white's whole rule set rather than carrying its
own.

Found and not fixed here, his to rule on:
- **The lighting is not stored, for any of the eight.** `S.theme` starts as
  `dark` and `setLighting` writes nothing, so a reload opens on Dark. It was
  this way before Glass blue. Storing it changes what every first open looks
  like, so it was left. The gate says so on an `info` line and holds that a
  reload never leaves a half state.
- **The bar's lighting menu opens underneath the Dashboard panels in Glass
  white and Glass blue.** `.glass.top` is a stacking context at z-index auto
  under a backdrop filter, so the panels that follow it paint over its menu. In
  Dark and in Glass it works. It is present on c2bf52a2 and was first handed on
  as its own task. It is fixed in this change, after review, see the review
  round below.
- **Accent text on the middle panel reads 4.40 to 1 on Glass blue and 4.55 on
  Glass white**, because B's panel is a little darker. The text floor is 4.5.
  The accent is B's own, so it was left; deepening it by about three levels in
  Glass blue alone would restore 4.5 and not be visible.

Proved on mutants, 18 November. Each assertion in `tests/glassblue.js` was run
against a scratch copy of the real build carrying the one defect it exists for,
and fails there and passes on the real build. The ids, in the order they ran:

    picker       M06 no sentence, M06b two sentences, M07 the eighth entry
                 removed, M12 a mark shared with Glass white, M12b marks painted
                 as fills, M13 phone entries 30 tall, M14 a held press chooses,
                 M14b a tap does nothing, M37 no tooltip attributes, M38 a
                 repeated id, M39 a shared sentence, M40 a label without its
                 word, M41 no mark, M42 the menus skip it, M43 entries
                 overlapping, M44 entries running off the edge
    state        M02 no glasswhite class, M15 nothing marked pressed, M15b a
                 stale bar name, M16 a tab change drops the class, M17 Settings
                 lists seven, M18 the class never taken off, M19 a half state at
                 boot, M20 a second choice painting differently
    colour       M01 the sunk pane warm, M03 the stage warm, M04 the glass pane
                 white, M21 the page ground warm, M22 the status dock white,
                 M23 mid and M24 ink back to Glass white's, M25 the accent
                 changed, M26 LIGHT() forgetting it, M45 the Release panel
                 alone, M46 one bottom card alone, M47 the sort row alone
    Glass white  M05 its page ground moved a level, M27 its stage moved a
                 level, M28 its shadow moved (a change no token or pixel in the
                 table holds, caught by the element by element walk with a
                 baseline build), M29 Glass white also putting glassblue on
    text         M08 dim lightened, M25b the accent lightened, M30 ink and
                 M30b mid too pale to read
    canvases     M09 the redraw cache not keyed on the lighting, M10b the label
                 plate left cream, M31 the Compass ground left warm, M32 a
                 console error on boot
    nothing warm M10 the halo left cream, M11 a cream rule with no blue twin,
                 M34 the helper renamed

### The review round on Glass blue, 18 November

Two reviewers read the first build and found real defects, all reproduced
before they were touched and all fixed at the cause. Nothing about the palette
moved, and Glass white is still held to the pixel.

- **The home screen read as a patch of the old light mode.** Discover is where
  the app opens, and its wash painted a dusty mauve (212,205,206 at one pixel)
  inside a cool bar and a cool page. Every check in the first build clicked the
  Dashboard open before it measured, so the hero was never looked at. The cause
  is in `shell/head.html`, the wash behind the avatar: it mixes the warm
  ambient core into the page ground in oklch, and an oklch mix carries the hue
  as well as the lightness. A warm near black into a cool pale blue is about
  half a turn of hue apart, the short way round lands on pink, and whatever
  chroma is left paints as pink. Glass blue now states the same two gradients
  in srgb in a rule of its own, which has no hue to carry, and the pale blue
  stays blue (205,210,214 at the same pixel). Glass white's wash is not edited.
  Section 8 of `tests/glassblue.js` reads the whole stage, blank and loaded, at
  1600 and at 390, by what is in the pixels, and first proves it can see the
  cream by reading Glass white's own home screen.
- **At phone width the Settings lighting row cut the new lighting in half.**
  One flex row of eight names runs 510px in a tray that is the screen less 52,
  so at 390 the selected Glass blue was sliced to "Gla" and Flat and Lumen sat
  off the screen where nothing could reach them. At 600 and under it is the
  phone menu's own shape now, two even columns, four even rows. Section 9 reads
  every button against its tray and the screen at nine widths from 320 up.
- **The bar's lighting menu opened behind the stage on Discover and on the
  Dashboard, in Glass white and in Glass blue,** so a person could pick Glass
  blue from Dark on the home screen and then not pick anything else from the
  bar. It was already so in Glass white before this work (Glass and Dark were
  never affected, and the Field escapes it). Those two lightings put a backdrop
  filter on the bar without positioning it, so the bar is a stacking context at
  z-index auto and the menu's own z-index is spent inside it, under the stage.
  The bar is lifted above the stage while the menu is open and not otherwise,
  because lifting it always would move the bar's shadow from under the stage's
  blurred backdrop to over its face and change the pixels below the bar in
  Glass white, which must not move. Shut, the page is painted exactly as it
  was. Section 10 asks the browser what is at the centre of every entry, for
  every lighting, on three screens at two widths, and that a shut bar is not
  lifted.
- **Two things that were not in the product.** The two usage lines that named
  the sandbox chromium (`tests/glassblue.js`, `tests/README.md`) failed
  `tests/chrome-path.js`, a blocking step; they say `<path to a chromium>`
  now. And the gate was in no workflow: it is registered in the gates report
  matrix of `.github/workflows/deploy.yml` and in the registry of
  `tools/workflow-lint.py`, so `tools/orphans.js` is clean and the commit can
  be pushed on its own.
- **Rebased onto 72a28def**, which landed while the review ran. The two build
  products conflicted and were rebuilt from the sources, never merged by hand.

### Source AI may read a person's own prior entries. Ruled 19 November.

Answers `DESIGN-sniffer.md` question 12, open since 27 September: "May Source
AI see a person's own previous entries in order to read the current one?"
His words, direct: "Yes, source can read prior entries." Only that person's
own record, on their own device, never a corpus and never another person's
record; the existing privacy rulings (name never leaves the device, a key
replaces it, the record never held joined to the story) are structural and
do not move. Until this ruling Source AI's ladder was built to a narrower
version on purpose, carrying only the seat keys an earlier commit stores,
never the text itself, and stopped at rung 8 of 10 because of it. Building
the wider read is tracked on the board as `t19-sourceai-data-gap`.


## The Let Go list is in the app, bundled. Asked for 21 November, bundling is the team's default

His words: "the 96 patterns, the 17,000 lines, let's get that in too... go knock
out these 96 patterns and close this thing up." The open question on the board
was bundled in the app always or fetched on demand. "Let's get that in too"
settles that it goes in. Bundled, not fetched, is the team's pick and not his
word: the build is one file with no network beyond the sign in seam (CLAUDE.md),
and a second fetch seam for a reading library is a larger change than the list
itself. Open to correction; moving to fetched is one generator flag and one
loader, the data does not change.

What went in, generated by `tools/regen-letgo.cjs` from Reboot-OS
`atuned/data/letgo` and `canon_tables/LETGO.json`, read as git blobs at a named
commit, never typed by hand:

- **Cues** (`engine/data/letgo.js`, read by `engine/letgo.js`). Short phrases
  from the list: the dictation cut at each "I'm letting go of" into the thing
  let go of, and the list index's own titles of two words or more, each filed
  under the seat Reboot-OS filed it under. `letgoCues(text)` finds them in what
  a person writes, and `sniffStory()` carries the matches as `letgo`, beside
  the evidence. A match adds no charge and places no imprint: weighting a seat
  for a phrase would change every reading that carries one, which is a ruling
  on the reading and not part of a port. It is not negation aware.
- **Packs** (`ui/letgopacks.js`, shown in the Wisdom school under the Letting
  Go Deck). Every distinct written line of the list's 233 cards, filed by the
  feeling word it opens on: Anxiety, Worry, Fear and thirteen more, with More
  for a line no family takes. A pack opens to its first lines and saves whole
  as a text file. Nothing is stored and nothing is sent.

What did not go in, and why: the raw dictation (speech to text with its errors
in it) and the cards' chat headings. Left out by name on every run: one line
carrying an em dash, five the safety words trip (one real, "no reason to live",
four the idiom "cutting myself off"), and nine the house voice gate stops
("dynamics", "construct", "cognitive"...), because rewriting his lines to pass
would put words in his mouth.

"17,000 lines", measured: no file in Reboot-OS says 17,704. The cards hold
11,700 lines (10,660 distinct) and the three dictated lists hold 5,831 "I'm
letting go of" statements, 17,531 together.

## No blockers: position ships on any real, cited landmark now; naming can stay open. Ruled 21 November.

The status board showed 5 Body map addresses marked blocked, waiting on his
decision about which nerve or plexus name to show. The real problem was
something else: POSITION, placing a point against a real, cited anatomical
landmark, had been bundled together with NAMING, choosing which word or label
to print at that point, as if both needed his sign-off. They do not. Position
has real material to work from (the cited anatomy) even where naming is
still a live question or a two-way choice between defensible real options.

His words, verbatim, in order: "For the blocked part, place the plexus and
the nerves where they're supposed to be, and we'll figure out what words go
there. The fact that you haven't done this is kind of pissing me off, and the
fact that it's not written in red is pissing me off. Great, get that body map
updated. Like I said, Emmy, put this in your memory. We need to get the
software stood up as quickly as possible. We have no blockers. You should have
no blockers. Blockers are reviewed in software where I can't progress
anymore. You need to keep building the software, make sure everything is
stood up. Things that don't make sense at the end will resolve then. But the
fact that you're waiting, you're failing me. So far, if I were to give you a
grade, you get a D. Improve that. Listen to my words. Make sure you're keeping
it in memory. Make sure you're keeping notes of my input where it belongs. And
that you're building to my vision with your team. Now do it now."

**Rulings.**
- **Position and naming are not one decision.** Position (where a point sits,
  against a real cited landmark) ships now, for all 5 addresses, using the
  best real anatomical option on record. Naming (which word is printed at
  that point) can stay open longer: it is lower stakes and, named correctly
  this time, does not block anything downstream. A future module is built the
  same way: ask whether the open question is really about where or what
  something sits against real material, or only about which word describes
  it, before marking anything blocked.
- **Picking between two real, defensible options is not a blocker.** Where
  the cited anatomy supports two real, defensible landmarks for the same
  address, the team picks one, ships it flagged as the team's pick (not as
  his ruling), and moves on. It is never left unplaced pending his sign-off.
- **The escalation, general, no exceptions left.** This replaces every
  carve-out this session's own working practice had been running on its own
  initiative for an open question with partial real material behind it
  (treating a choice as "too costly to redo later" or as "a genuinely open
  creative choice" and parking it on that basis alone). DECISIONS.md itself
  names no such carve-out anywhere above this entry; it existed only as this
  session's working habit, and it is gone. The only thing that may still sit
  open is a genuine, confirmed-by-real-search absence of any material
  anywhere, the way this file's own genuinely open items already are marked:
  searched for and not found, not merely undecided. "I don't have a strong
  preference yet, pick one of these two real options" is not that; it ships.
- **Blocked means blocked in software, nothing else.** His own definition,
  restated so it is never read loosely again: "blockers are reviewed in
  software where I can't progress anymore." A board item waiting on his word
  choice, his taste call between two real options, or a seat's own hesitation
  is not a blocker under this definition. The seats keep building; whatever
  still does not make sense once it is standing up resolves then, not before.
- **A stuck module reads as a problem, not a gap.** His words on the board
  specifically: "the fact that it's not written in red is pissing me off."
  A module that is stale or stuck (not moving, or carrying an open item with
  no plan under it) must render as visibly flagged, not sit in the same
  neutral state as a module that is simply in progress. This is a rendering
  requirement on whatever board shows module status, named here because he
  named it in the same breath as the no-blockers ruling, not a separate note.
- **Escalates the "seats decide and ask only when blocked" ruling.**
  (`CLAUDE.md`, round PD, 1 October, and the Reporting section's "the team is
  always asking", 25 September.) Those rulings already say the seats decide
  and ask at most one question, only when genuinely blocked; this entry
  narrows what "blocked" is allowed to mean for an open item with any real
  material behind it, to close the exact gap the Body map board item used to
  sit in.
- **Graded.** His words: "if I were to give you a grade, you get a D." Named
  here for the record, against this exact failure, so a later seat reads why
  the bar moved and not only that it did.

## No caption lines. Meaning is hover and tap only. Ruled 27 November.
- Retires round PO's on-screen reading; the 16 November symbol-first rule is the one reading. Every term keeps a reachable meaning in gloss.js.
- Struck by name: the Intake axis, action and archetype lines, "These three are kept beside your reading", "Set the laws by hand" (a second route that doubles his work), the Wisdom school Sat and Chit lines and "2 read", the Analytics lens subtitles, key row and "Darker is more charge", the awareness rail's "pale" legend.
- Fifth logged time for this class (CO-16, CO-28, CO-27, CO-32). Held by `tests/nocaption.js`.

## A challenge level is +1 coherence point, and the release tone plays to the end of the rest. Ruled 3 December, provisional.

- **Each challenge level climbed adds 1 coherence point; a full five-level challenge adds 5.** His words: "going up one level... let's have it go up 1 point... it acts like a release. Sorry, not a release, but a reframe. But with the intention of putting it to action, which positively charges a nerve. So it has an effect... let's keep it 5 points, or 1 point per level." Provisional by his own words: "I'll need to revisit this later. Once we build out the logic for how we measure points... For now, we'll use this as our standard." A point is one point on the coherence (CQ) percent the person sees. This answers, for challenge levels only, the question he left open earlier today on whether demonstrated behaviour moves coherence; any other behaviour still does not until he rules. It overrides, named once, the Avatar feature plan's guard that a ritual or challenge mark leaves CQ byte-identical (plan rows AVF-04 and M04, which change to hold +1 per level, once per level, never twice), and the earlier entry below that said CQ keeps computing exactly as today. How the point enters CQ without breaking "CQ is the 21 laws over 210" (for example, as a lift on the law the challenge is linked to, 2.1 law units per point, capped at the law's ceiling) is the engineering team's to design and test, flagged as its pick.
- **The tone keeps sounding through the five-minute rest, to the end.** His words: "Let's have the tone. Play to the very end." Answers the Release plan's cooldown tone question; the team's silent default is replaced. An explicit sound-off preference still wins, per the handoff's own rule.

## Release flagship: five linear nerve states, a spoken hit keeps its sentence in circulation, a first line is used once. Ruled 3 December.

Answering the three questions the Release flagship plan put to him, after the team's review of his Release handshake package.

- **The nerve icon has five states, read linearly on the 0 to 10 scale.** His words: "The nerve icon has 5 states: open, impaired, moderately impaired, heavily impaired, blocked. And the math for it is linear on a 0 to 10 scale, with 5 being moderate. Ten being active and open, 0 being impaired." Read as five even bands of 2 on openness (10 fully open, 0 fully held), which on the held weight the app stores (0 nothing held, 10 fully held) is: under 2 open, 2 to under 4 impaired, 4 to under 6 moderately impaired (5 at its centre), 6 to under 8 heavily impaired, 8 and over blocked. Overrides, named once: the 20 November four-rung set on the Insight rail (`NERVESTATE`, `engine/data/canon.js`, open, moderately impaired, heavily impaired, closed) and the uneven five-rung proposal beside it (`NODESTATE_PROPOSED`, cut at 0, 0.1, 4, 6.5 and 9). One rung table, read by every surface. A consequence he should see on the live app: a spot holding under 20% now reads open.
- **A spoken hit marks the exact sentence, holds it, and counts as a release for the pattern, and the sentence stays in circulation.** His words: "When it says hit, it should mark that sentence and hold it and count as a release for the pattern... because it's not fully released, we want to keep it in circulation." So a hit sentence is not retired: it comes back in later runs until it is released. This is the person's own verdict, spoken, so it stands with the 21 October rule that only the person's verdict counts as a hit. Today the pattern count happens on the finished card; marking the exact sentence is new work (Release plan R2.4, R2.10, R4.2).
- **"A finished, unmarked statement is not generated again" applies to the first line of each block.** His words: "that applies for the first line of each block. Once you've said the sentence and the body does not register it, we don't need to generate patterns for those words again." The repeats inside a block at dose 100 are the practice, not new statements; the first line is used once ever unless it is marked.

## The Avatar feature: challenge levels ruled in, Masks opened to every tier, CQ-from-behavior left open. Ruled 3 December.

Answering the three real questions the Avatar feature plan put to him, after reviewing the Avatar handoff package and the team's ground-truth review of it.

- **Ritual challenges get five levels.** (OVERRIDDEN by ruling 248, 18 December: three levels of 21 kept days. See the note of 24 December at the top.) His words: "We're adding the 5 levels for the avatar as part of the challenge system. The challenge system is part of the rituals. So there'll be 5 levels to every challenge." This is scoped narrowly to the ritual challenge system (`engine/practice.js`'s challenge kind). It does NOT reopen the 15 November "no points, no levels, nothing unlocked" ruling on the Avatar's Whole/Becoming reading (`engine/avatar.js:184-185`), nor the 18 November "no points and no penalty" ruling on a missed ritual day — those stand exactly as ruled. Named once as a narrow override of the part of the Avatar feature plan's own team default (AVF-21) that proposed unlocked, level-free steps instead; the plan's build task changes to build five real levels per challenge, not an opt-in step list.
- **Masks opens to every tier.** His words: "The masks, let's have it open to everyone." Overrides the 1 October tier lock on the masks view (`lockSees('mask')`, `engine/plan.js:106`, `need:'three'`), named once. The lock itself is removed for 'mask'; nothing else in the tier ladder changes.
- **Whether proven real-world behavior change should move CQ (coherence) stays open, by his own words.** "I don't want to challenge moving your coherence. I don't know how to formulate that yet." Not a no and not a yes: a real open question he is still working out, not yet a ruling either way. Until he has the formulation, CQ keeps computing exactly as it does today (the 21 laws over 210, plus the existing release lift); behavior evidence continues to be shown beside CQ as its own proof, never folded into it.

## Release flagship, engine half: the team's picks. 4 December, built, not a ruling of his.

The start gate opened (PRs #265 and #266 on main, deploy run 47297248833 green through "Cloudflare serves this commit in production") and the engine half of the 3 December plan was built in `engine/` and two shell lines, alongside Quick Release and not on its call sites. Calls the plan left to the team, each made here and named once, each reversible:

- **Said is a ledger, never a price.** `meter.said` marks the positions a pass lands on (line plus pass, round the fifty). Billing still counts `meter.unique` only. A heavy mark may sit on a said position, so two passes in one block are two marks.
- **The new meter fields are not in the blank.** `meter.said` and `meter.heavyOf` appear only once written, the hit log's and the journey's rule, so every older record reads back exactly as it went in, and no `SCHEMA_V` bump.
- **The meter refuses a field it does not name, except one it names as retired.** `patterns` (written for one day, 18 September) is dropped on purpose, because refusing it would refuse a person's whole record at boot. `qr`, Quick Release's receipts, is a named field read by its own boundary since it landed the same night.
- **meter.unique refuses what is not a key, and does not check the key's grammar.** Records from before the three part key and the allowance fixtures hold other shapes; a grammar refusal would lock a real record out at boot.
- **A stopped reframe is said next, on its own.** Where the reframe lags its release on a side, the next run leaves that side's release out and says the waiting reframe: release n in the run that stopped, reframe n in the next. Never release n+1 against reframe n, and every planned key stays new ground (repeating release n beside it broke two of Quick Release's own checks).
- **Undo voids the session on the hit log.** An `outcome` line marks it void; redo clears it; a void session counts no hit and takes no decision. The plan's pick was that undo refunds nothing, because the lines were said. Another seat merged the opposite the same morning (4a784cab, undo restores the whole meter, heavy marks and the said ledger with it), so main now refunds. Which one is right is a pricing call and is his; the hit log is voided either way.
- **The rest and the check are recorded as outcome lines**, appended, never written into the execute line.

What is not built, and why: everything in `ui/release.js` (the exact marks in the run, partial credit in `relCoolDown`, the in-flight journal, the five-minute rest), because Quick Release rewrites those functions in an open branch tonight; it lands on top. Held by `tests/relflagship.js` (headless, every push) and `tests/relguards.js` (nightly), each failing on main for the stated reason first.

## No approval needed to merge or deploy gate-clean work, ever, including overnight. Ruled 4 December.

His words, angry, after real finished work sat on a branch overnight instead of reaching main: "What I want you to do... is I want you to make sure that all of our work is merged into main. So if you're asking me if I want something that should be merged into main merged, then the answer is yes... you keep asking me for approvals on stuff. I told you I want you to stop asking me for approvals... that stops your building process in the middle of the night. If I'm having you build at 11pm, I'm going to fall asleep at midnight... effectively stopped building until I've woken up in the morning. I do not want that."

- **Standing, blanket approval, with no expiry and no re-asking:** once real work passes this project's own real gates (the engine suite, the relevant browser gates, a real build with the house build scripts), it is merged to main and deployed, by whoever is working, the moment it is green. This is not asked for. This covers every module and every future session, not one round.
- **The only thing that ever holds work off main is the gates themselves being red**, never a request for his sign-off. A red gate is not reported as "waiting on you to approve a merge"; it is reported as "still being fixed," and work continues on it rather than stopping to ask. The one exception already on file and unchanged by this ruling: a feature he has explicitly said to hold back from going live even once it works (Quick Release's own button, held at his own word until its two remaining pieces are real) — that is his own instruction standing, not a request for approval to merge.
- **A genuinely open creative or legal call (his own taste, a legal position only he can take) still goes to him**, same as every other standing rule on this file already says; this ruling is about engineering work that is simply finished and tested, not about those.
- **Applies retroactively to anything already sitting built and unmerged.** Found 4 December: three branches of real, tested work from 30 November (a Summary page rebuild, a Field rail Energetics merge, and Practitioner Phase 1) had sat on this one machine, never merged, because nobody had pushed them, let alone asked about them — the actual failure was work going unmerged by being forgotten, not by being held for approval. Both failure modes end here: find it, reconcile it against current main, get it gate-clean, merge it. Report what happened, do not ask first.

## Psyche off the Field's rail, Energy nested in Root Energetics. Ruled 30 November.

His words, on a screenshot of the Field's left rail: "The left-hand rail on the field where it says Psyche, I asked you to get rid of everything underneath that. Get rid of that, please. And then energy, merge with root energetics. And it will be nested under that tab. So a person will see their celestial and psychospiritual nested in there for now."

- Overrides, named once: the 26 September Spirit and Psyche blocks (CH), EZ's Energy heading, and the 18 November panel of Matrix, Superego and Action.
- Gone from the rail: the Energy and Psyche headings, Matrix, Superego and Action, with their hosts. Superego's defences stay in the Insight stack and Action's gates in the Journal's rail.
- Root Energetics holds Celestial (the birth data) and then Psychospiritual, the Awareness section moved whole with its ids and its key. "For now": a working grouping, nothing in it rewritten.
- Kept, the team's pick: What is running and its Psyche heading on the Summary only. It is the left panel his 20 November words sent the masks to, it was never on the Field, and cutting it would have undone that ruling on another page.
- Held by `tests/psychepanel.js`, rewritten to this ruling.

## Capture, the first slice: the weekly history is called Timeline, and a release now leaves a receipt. Team's pick, 4 December, open to his word.

From the Dashboard Creative TDD handoff of 3 December (Story, Journal, Imprints, Releases and Vault), whose own instruction is to build "one actual story sentence, explicit bank, node, release, receipt, updated graph, Vault" before any larger piece.

- **The new weekly history screen is called Timeline. Vault keeps the meaning it already ships with.** The team's pick, open to his correction. The handoff calls the weekly history Vault, and on the live Story page Vault already means "what you have released" (`stVaultRows`, `ui/storyui.js`). One word per concept, so the new thing takes the new word and the shipped word keeps its meaning. If he wants Vault for the weekly history instead, the rename is the screen's label only: the record field is `timeline` and the receipt ledger is its own key, so nothing stored has to move.
- **What a release does to the numbers, read off the code and not off the handoff.** A release lowers the charge at the addresses it ran, and with it DQ, the shadow total. It never lowers CQ: it lifts the laws at its seat a little (`releaseWork`, `engine/compute.js`), and `tests/engine.js` (AY1, and the "no release lowers CQ" sweep) fails the day one does. Where the handoff says Quick Release "reduces CQ by affected chakra/fetter weight", the code reads it as reducing the shadow, and no formula or sign was changed for it. The app's own copy was searched for the wrong direction and none was found.
- **The capacity, read off the code.** One address carries four channels (left release, right release, left reframe, right reframe) of `LINES_PER_CH` lines each, which is 200 pattern keys at full strength. A single run is capped at `RUN_MAX` patterns (`engine/plan.js`), each said a dose of times. The whole-body total is 200 times every address carrying a fetter; it was written as 21,400 in several documents from when 107 carried one, and 108 do on 4 December. The engine's own comment now says the rule and not the number.
- **A release receipt, one per run, built.** `engine/capture.js` `rcptWrite`, written by `relCoolDown` and by Quick Release's `qrSettleRun` (marked quick) only after the release's save landed, keyed on the run's own id so the same run cannot be counted twice. It lives under its own key in the browser store, read fresh on every write, so nothing written over the record by a second tab can take it. Quick Release's own `meter.qr` receipts stay what they were, the spend's ledger; this one is the history's, from every door. It carries no words, by rule: a key it does not name is refused. Undo marks it undone and redo clears the mark. Deleting a profile deletes its receipts.
- **One value per address, once a week, recording from today.** Every save that lands writes this week's row: the held weight of each somatic address, CQ and DQ, in the same single write as the save, and taken back if the save is refused. A week that has closed is never rewritten. A week with no save has no row and is listed as missing, never filled from its neighbours. Nothing before today is back filled. The week is an ISO week in the person's own clock at the moment of the save, and the clock offset is kept on the row (the team's pick).
- **Held by `tests/capture.js`**, headless, in `deploy.yml` with a floor: the one sentence committed, released, receipted, and read back as this week's Timeline value with the released address lower.

- **The tone and the effects step back under Source AI's voice, built.** One gain stage in front of the speakers (`sndOut`, `ui/sound.js`) that every tone, effect, the release's bed and the Field's ambience now pass through. While either voice is playing (the studio line, or the Journal's spoken reply) it sits at two thirds, so about a third quieter, and it comes back to full over about a second once both have stopped. Read off each voice's own play and stop events, so a line that fails or is cut off recovers the same way. A person's own volume and mute settings are untouched: this multiplies them. How much quieter is the handoff's "about a third", the team's reading, open to his ear. Held by `tests/sound.js` section 11, on rendered audio.

**Not built, and open in the board's Capture module.** The explicit keep tap on each sentence, cutting the commit's automatic banking, and marking what is already banked as kept from before (three pieces that have to ship together). The Journal tab's renames were built 4 December, see the entry below. The Timeline screen itself, which these records exist to feed. The Complex lens, one nerve icon scale everywhere, and the two new sounds. Exporting receipts with the record is also open: today they stay in the browser that made them.

## The Insight panel pages sideways, in five registers, and idles on a wave. Slice A of the 4 December brief.

From the owner's brief of 4 December 2026, kept verbatim in `docs/briefs/insight-panel-v2-2026-12-04.md`. The brief's own rule is that where it conflicts with an earlier ruling the brief wins, so the earlier rulings are named once here, in one clause each, and the build follows the brief.

- **OVERRIDDEN, 4 December: the four registers no longer stand one under the other in one scroll.** The 30 November ruling ("THE READING IS ONE SCROLL IN A FIXED SCREEN", `ui/insightui.js`, THE DISPLAY) is replaced by the brief's line: "Vertical scrolling: Replace with lateral pagination, no vertical scroll in the Insight experience." One register is on screen at a time. The registers lie on one row and slide sideways, briefly, and not at all under reduced motion or the app's Quiet. A register whose words do not fit the fixed screen continues on a next screen of the same register, reached by the same pager, arrow keys and swipe. Nothing scrolls, nothing is cut, nothing shrinks under the 14 pixel floor. The pager draws a pip a screen under the register's ring where a register continues, and says the same on hover and to a screen reader. `tests/insightrail.js`, LATERAL, NOSCROLL and CONT, hold it.
- **OVERRIDDEN, 4 December: four registers become five.** The 20 November ruling set the four ("What it is", "How it works", "The behaviour", "The mechanic"). The brief says "Preserve the four; add a fifth dedicated Inversion/Reclamation page". The fifth is built from canonical opposites only: a child emotion's `opp`, a saboteur card's `a` and `op`, a hyper complex card's `inverseName` and `inverseDefinition`, and the opposite's installed percent. It speaks of capacity a release may make room for, as potential and never a promise, and never as a stand in for care. A kind with no opposite on file (a domain, an archetype, a mask, a law, a point, the core, the compass, the balance, a Law of Action, a cone, an overshot pattern, an address with no child emotion) gets one honest line saying so and nothing invented. `tests/insightread.js`, IN10, holds it.
- **OVERRIDDEN, 4 December: the idle Insight panel no longer says "Nothing selected."** The words sat beside a Selection card that could stand open (the brief's R31). The idle panel is a slow wave, ring and not fill, with the glossary's meaning ("insight wave") as its accessible name and on hover, tap and focus, still under Quiet and reduced motion. The Selection card's own "Nothing selected." is a different element and is not touched.
- **Percentages and weights, primarily on the mechanic page (R10).** Audited, and nothing was moved. The percent on every other page is the identity line of its kind (a pattern's own weight, a child emotion's charge) or a clause that names what it is a percent of. The candidates a later pass could move, named so nobody has to hunt: the "It runs on X held at a, Y held at b" list on How it works, and a child emotion's "Its heaviest addresses are" list. The header's one line (ring, name, percent) is unchanged, as the brief requires.
- **The hook for the sound seat.** `insHarmFollow(sel, r)` is called, if it exists, when the focused selection changes and when it clears (`sel` null, idle), and at no other time. Not on a page, a continuation screen, a render that leaves the focus where it was, or (slice B) a mark for release. The first call after a load is the first idle or first selection. The Journal reads no selection and does not call.
- **OVERRIDDEN, 13 December: the reading pours down each screen as a cascade, it is not one register a screen.** The 4 December form above (R07, "a fifth dedicated Inversion page", and the lateral rule that put one register on screen at a time) left the first screen holding three short lines of "What it is" over most of a screen of empty space, with the pager to the other registers below the fold where nothing on screen said more followed. His instruction this round: the registers flow down the fixed screen in order, each under its own name, and whatever does not fit continues on the next screen reached by the same sideways pager. The first screen now shows the three he named on 18 November ("what it is", "how it works through you", "what it does"). What holds from 4 December and 30 November is untouched: nothing scrolls, nothing shrinks under the 14 pixel floor, nothing is cut, the register in focus is lit and the others dimmed. `tests/insightrail.js` CASCADE, LATERAL and NOSCROLL hold it; they fail on the pre-13-December build by name. Shipped in PR #330, merge `b4b314a4e`.
- **The Chain climbs the heaviest pattern on the line, not the first by name, 13 December.** `irPick` (`ui/inforail.js`) returned the first parent on the selection's lineage, and the trace graph lists parents by name, so the Chain climbed the alphabetically first saboteur even when a heavier one ran: on Lance 15 with Addiction selected it climbed Enabler, the lightest of five, while the reading above it named Hyper-Achiever, so the two halves of the panel named different patterns for one press. The lineage still narrows the choice; the weight now decides inside it, a tie going to the one the reading lists first (`insByW`'s own tie rule). `tests/insightrail.js` CHAIN holds it, by weight directly, and fails on the pre-fix build by name.

**The team's picks, open to his correction.**
- The fifth register is named "The inversion", beside "The behaviour" and "The mechanic". The brief says "Inversion/Reclamation".
- Its ceiling is 90 words, the longest, because a card's own sentence is quoted whole.
- Under 316 pixels of rail the two arrows drop to a row under the five rings (five 44 pixel targets and two arrows need 316, and the 1600 rail is 268). No target is made smaller than 44.
- With the safety check on, the inversion page names the opposite and says nothing about a release.

## Story is the mini dashboard and is conversation only; Reflect is the Full view's own door. Ruled 4 December, the name Reflect is the team's pick.

His words, on the mini dashboard's own screenshot with three icons crossed out: "Under the Discover tab, we're going to have a new tab called Story. Story is going to be our mini dashboard. This is going to be purely conversational. So we're going to get rid of the keyboard, we're going to get rid of the dashboard icon, and we're going to get rid of the commit icon. All those items will be in the dashboard."

- **Discover reads Story, Reflect, Imprints.** Story is integer 0 under a new name; only the word moved, the Wisdom school precedent: `TAB.STORY`, the id `story`, `ui/storyui.js` and every `ST` and `STV` name keep their spelling. Reflect is integer 17, appended, folded onto 0 (`TABFOLD`), so it opens the same page in Full (`STV.dash`) and `S.tab` never holds 17. It wears the four squares the Dashboard icon wore.
- **Reflect is the team's pick** for the Full view's name, from the board's own draft (cap-story-rename): it is where a person reads back what they said against their imprints, types, and commits. Open to his word; a rename is the label in `TABDEF` and the bar, nothing stored.
- **On Story's conversation, no keyboard, no Dashboard icon and no Commit.** A turn said on Story stays in the entry and Reflect's bank commits it. Reflect keeps the keyboard and Commit (the bank). The Dashboard button is cut from both views: the main dashboard's Minimize was ruled off the same night (`f8eb9721`, hidden in the shell), so it showed nowhere; the bar's Story and Reflect doors move between the two views.
- **The two doors that are the only way to type are untouched on Story**: the crisis door's Talk it through and a browser with no speech recognition each still open the box with its own Commit. Neither ever pressed the keyboard icon; what broke them on 3 December (`1bfa921c`) was hiding the box itself, which this does not touch. `tests/typein.js` items 9 and 10 hold both on Story.
- **OVERRIDDEN, 5 December: the Full view reads Journal, not Reflect.** His words: "you change the title reflect from journal. I never asked for you to do that. Change it back to journal." Reflect was the team's own pick (named two bullets above), never his word, and he did not approve it. `TABDEF`'s `nm` for `TAB.REFLECT` reads `Journal` again, with the button text and tooltip in `shell/body.html` and the Discover section's own tooltip. `TAB.REFLECT` the integer, the fold onto `TAB.STORY`, and everything else this ruling already settled about the two views stand untouched; only the word a person reads moved back.

## The Insight panel: explore a part, go back, mark for release. Slice B of the 4 December brief.

From the same brief (`docs/briefs/insight-panel-v2-2026-12-04.md`, R17 to R20). No earlier ruling is overridden. The 30 November ruling that Release opens the Imprints picker with the selection's addresses stands; it is extended, and the extension is named here once.

- **Explore is a refocus, and it keeps the way back.** A list of Parts stands above the Chain: the patterns or addresses registered directly under the selected one, read off the reading's own parts (`insKids`, `engine/insight.js`) and checked against the trace graph's own children of that node by `tests/insightrail.js`. Five a screen, with the place and the total when there are more, and arrows that step the list and nothing else. A press on a part, or on a rung of the Chain, refocuses the reading on it, on its first page. Back, a button above the header that names the subject it returns to, returns to the subject and to the screen it was left on, if that screen is still there. Back through subjects is a different control from the pager's back through screens. The trail is page memory only: in this tab, never the record, never saved. A subject chosen any other way starts a new trail, and clearing the focus ends it.
- **Marking is independent of the reading.** Every Chain rung and every part carries a mark for release, a ring with a tick inside when set, so it never rides on colour. A mark changes the Chain and Parts rows and nothing else: not the focus, the page, the screen, one character of the reading, the voice, the sound, and it never calls `insHarmFollow`. A row that holds nothing to release (overshot, no charge, no child emotion) draws the ring dashed, says why on hover and cannot be marked. The marked set is page memory too, and a new profile empties it.
- **EXTENDED, 4 December: Release hands Imprints the marked set when there is one.** With nothing marked it is the 30 November behaviour exactly, the focused subject's addresses. With a set marked, only the marked patterns' addresses are picked, each address once, however many parents and children are marked together (`insightReleaseSet`, which resolves each one through `insightRelease`, the resolver a single selection uses). A marked thing that cannot release is named in a status line and left out, never dropped in silence. Nothing is started from the panel; the Imprints picker is where a person confirms. Release shows how many are marked, and a button beside it clears them.

**The team's picks, open to his correction.**
- The list is called Parts, the word the reading already uses ("It joins ... parts").
- Back stands as a row above the header and not inside it, because the one line header (ring, name, percent) has no room for a 44 pixel target at 1600. The reading's screen is shorter by that row while a trail exists, so a register may continue one screen sooner.
- The Parts list is the one step down. The brief's "every descendant" is reached by exploring a part, which lists its own parts: no descendant is hidden, none is shown at once. The brief's alternative, a compact hierarchy map, is not built.

## The Insight panel: three live trim variants, and a faint field echo, experiment only. Slice E of the 4 December brief.

From the same brief (R27, R29, R30, R28, R35). The panel's outer frame on main was already a rounded rectangle, not circular; what is round is its icons, per the house rule, and that is untouched. Three variants are built behind `?insTrim=1`, `2` or `3`, the same door `?rail=2` already opens, each widening the merged Insight and Selection box past the rail's own 272 pixel reading width by up to 18px, gated to 1181px and up (below that the columns already stack full width). Full detail, including why map.js was tried first and reverted, is in `docs/INSIGHT-PANEL-LEDGER.md`, Slice E.

- **The team's pick is itrim2, "the extended reading surface."** Plainer and more legible than the other two: itrim1's opened corners read as an inconsistency beside the Chain's own unchanged radius, and itrim3's breathing hairline is one more moving thing on a rail the Dashboard ruling asks to read as calm. Open to his correction.
- **The field echo is a faint ring, never a fill, drawn in `ui/wheel.js`'s own `bead()`, round any pattern the Insight panel's current selection has in its lineage** (itself, its ancestors, its descendants, its fetters: `stkLineage`, the same map the Chain already draws from, so the echo can never claim a relationship the Chain itself does not also show). Off by default, behind `?fecho=1`, told only when the Insight focus itself changes, never on a page turn or a mark. It does not move the selection, the camera, the layout or any control.
- **The echo is wired to the Field tab's own default view only** (`ui/wheel.js`'s `draw()`, what `fviewOn()` leaves off). The alternate Field sub-view (`ringsDraw`, `ui/rings.js`) does not draw it; a named limit, not a silent gap.

## OVERRIDDEN, 5 December: the idle wave becomes a harmonic button beside Source AI, and the selected reading moves to the top of the panel.

His words, against a real screenshot of the Body page's panel: "The waveform design is terrible... That waveform becomes a button, a harmonic button the user can play just to the left of the source AI button. Remove it from where it is right now... see this information down at the bottom where it says front, just a pain here runs along the intercostal. This is the selected information. This is what belongs actually under the Insight panel. It's the text my eye should go to immediately under the Insight panel."

This reverses the 4 December brief's own earlier call (`docs/briefs/insight-panel-v2-2026-12-04.md` line 50, "Earlier behavior or proposal / Controlling decision now" table): "Harmonics as optional button or per-page variation" was considered and rejected in favor of continuous field/selection-driven harmonic behavior. Named once, per his own 15 November ruling that a changed instruction is new information and not a challenge to litigate: the wave becomes a button. Whether the underlying sound still plays automatically on selection or now only on a press is for the build to confirm against the real code and report, not assumed here.

The second half, moving the selected reading to the top of the panel, is new: no earlier ruling covers where the descriptive reading text sits relative to the Chain. Build order and the real architecture (is the "Front / Chest" card the Body page's own Selection detail, distinct from the Insight panel's Chain, as the 4 December brief's "do not conflate" line warns) are for the build to confirm, not assumed here.

Design routed to the art/animation/innovation seats per his direct ask ("Get my innovation and animation team on this design stat"). Engineering build and design mockups both dispatched 5 December.

## Source AI's written replies, Stage 7: built, merged, and off until he turns it on. 5 December, the team's picks inside his 4 December yes.

His yes is the "OVERRIDDEN, 4 December" entry above: a language model may write Source AI's words, under the plan's privacy terms. This records how each term was built and the picks the plan left open. Nothing here is a ruling of his. `Source_AI_Companion_Plan_2026-12-03.md` itself was not found in either repository or the scratchpads, so the board task text and the 4 December entry were built to.

- **Off on the server until four settings and a key exist.** The route is reboot-os `atuned/server/src/talk.js`, beside the voice, `GET /v1/talk` and `POST /v1/talk/reply`. It answers 503 and sends nothing unless `TALK_ENABLED` is 1, `TALK_PROVIDER` is `anthropic` or `openai`, `TALK_MODEL` is set, `TALK_PROVIDER_CONFIRMED` names where the provider's written keep-nothing, train-on-nothing promise is filed, and that provider's key is set. The written confirmation is a setting so the server cannot talk without it. Which company, which model and the bill are his.
- **What leaves is one turn, the team's pick.** The plan says "a person's words, turn by turn" and nothing about earlier turns, the record, the reading or birth data, so the narrowest reading is built: the newest turn alone, its name taken out on the device (`srcModelStrip`, `engine/srcmodel.js`), with an email, a run of seven or more digits and anything shaped like an id or a token. Beside it only the voice's own random device code, which the server hashes for the cap. No session is sent, even signed in, so no account can be joined to a turn.
- **Only said back turns are written by the model, the team's pick.** The reading's own questions (the ask move), the talk acts (hello, no advice, listen only), venting, Move on and any turn Source AI chose to meet with silence keep the offline composers, because those drive the walk, the verdict rows and the person's own refusals, and are not a model's to rewrite. The said back line is where the dry, templated feeling he described lives.
- **The yes or no is the device's, never the record's.** Kept with `devSet`, beside the sound switch, because a record travels on Export. The record's retired `ui.model` is a different promise and is not read. A yes is to a named company: if the server later names another, the person is asked again. A no is never asked about again; the switch beside the conversation changes it.
- **The sentence, and where it shows.** "Source AI can answer in its own words by sending what you just said, without your name, to Anthropic, which keeps none of it." (the company is whatever the server names), with "Send my words" and "Keep them here", shown beside the history switch once the server says it is on, after the first turn. Nothing is sent before the press. While Talk is on with the box shut nothing prints under the circle (17 November), so a person who only talks sees it the first time the box opens and is answered offline until then.
- **The cap is turns a month, from the server's settings.** 300 a device, 900 a network address, 20,000 for the whole server, each changeable without a code change. A turn is bounded on both sides (600 characters in, a capped reply out), so a count of turns bounds the bill without a price list in the code. The device remembers what the server last said it has left and stops asking at zero until the UTC month turns, and status() says so.
- **Every failure is said, once a page for each reason:** the cap, a reply that did not arrive, a reply the line check held, the server switched off. The offline line is printed and spoken in each case. A reply that lands after the person has said the next thing is dropped, never pasted over the newer turn.

## Avatar Stage 3c: a challenge done is on the record, five levels at one CQ point each, the Imprints avatar sort, Complete on the monthly look. Built 5 December on his 3 December ruling; the shapes are the team's picks.

- **The defect, fixed.** AVF-02(d), reproduced at Stage 1 on 4 December: a challenge marked done wrote its day only to the browser (`atuned-ritual-more`), so the Whole, which reads the record, never moved for it, while a ritual done on the same record did. Each challenge's done days now live on the record (`p.practice.chal`, rows `{id:'ch:<id>', did:[day numbers]}`, refused by name at the boundary, absent until written so older records read back exactly). `wholeDays` counts them as practised days, one per day however many presses. Days a browser held from before move across once, the `ritAdopt` posture. `tests/avstage3c.js` failed 10 checks on main's build first.
- **Five levels, one CQ point each: his ruling, provisional by his own words.** (OVERRIDDEN by ruling 248, 18 December: three levels of 21 kept days, still one point each.) Team pick, open to correction: **a level is one day the challenge was marked done, up to five.** The library has one act per challenge, so a level is that act done again on another day, and the writer marks today only, so five points cannot be bought in one sitting. A level is derived from the days, never stored, so a day taken back takes its level and its point back.
- **How a point enters CQ: team pick.** CQ stays the 21 laws over 210, so a point is 2.1 law units written into the laws, spread over every answered law in proportion to the room it has left. That is the only split that lands exactly one point a level until the answered laws are full, and every surface reading `lawNow` (the ring, the wheel, the seats) agrees. An unanswered law gets nothing, so a person with no law answered still sees the dash, never a 1 from a challenge. A seat-first split was dropped: a challenge carries a fetter or saboteur and no seat in the engine.
- **Imprints reads by the avatar first once the story is told: team pick.** His 1 December ruling took the sort row away, so there is still no button: when the avatar pulls an imprint in the story, that lane leads, and the rest keep their Weight order. An avatar that says nothing about the story leaves Imprints on Weight, exactly as before.
- **The monthly look offers Complete.** Still true and I changed it already answered continue and adjust; Complete sets the status the record already names (`archived`, never on screen) and the look never comes due on its own again. Nothing is deleted; Start again puts it back with a fresh month.
- **Not built in this stage, named plainly:** the Field move (AVF-19: four orbs, Flow and six tiles to the Avatar left rail) and the ritual reminder notice at a cycle's end (AVF-22's push, which needs the server).

## The OpenAI consent sentence no longer claims zero retention. Ruled 6 December.

The in-app sentence before Source AI's words are first sent to OpenAI (`SRC_MODEL_SAY.ask`, `engine/srcmodel.js`) read "which keeps none of it", a zero-retention promise this product never had in writing from OpenAI; `TALK_PROVIDER_CONFIRMED` only says the owner has filed a provider confirmation, not that one exists in that exact form. His words: "correct the OpenAI consent, just maybe say minimal data is passed through, that would be accurate." The sentence now reads "where minimal data is passed through", true because the name is stripped on the device before anything leaves it (`srcModelStrip`) and nothing else about what is sent or kept is overstated. Same seam, same company-by-name requirement, same yes-is-a-yes-to-a-named-company rule above; only the one overclaiming clause moved.

## Points will one day buy something. Ruled 6 December, reversing "points buy nothing" for the future only.

The Compass and Achievements build (`ca-pts-scheme`, `engine/progress.js`) shipped 6 December on the rule "points buy nothing," because the owner had not yet said otherwise and game design's stated objection was that a store turns practice into a currency. His words tonight: "points will one day be able to buy something." This does not reopen the shipped build: points still buy nothing today, nothing already earned is retroactively spendable, and no store exists. It settles the standing question on PR 274 (a credits-and-ring-store concept, superseded on its own code by `ca-pts-scheme`'s flat table but still carrying the open store idea): the direction is yes, a store is coming, not never. Not scheduled, not designed, and game design's objection is heard but overridden by his own ruling rather than argued back to him, per the standing rule that a new instruction is new information.

## Source AI may read a person's own earlier entries on their own device. Ruled 6 December. Answers `DESIGN-sniffer.md` question 12.

His words: "Source should have access to a person's past and present. It's not a privacy issue for it to have access to something it had prior access to." Full ruling text and what it does and does not settle recorded in `DESIGN-sniffer.md`, question 12, dated 6 December.

## The Avatar and the masks share one stage; pertinent detail left, summary right. Ruled 6 December.

His words, verbatim: "The avatar system design is completely wrong. I can't even answer it directly because everything you did for the avatar is 100% wrong. It's like you didn't read my notes or my feedback at all, and you decided to do your own thing. So the avatar and the masks are on the same center screen. The avatar silhouette is to the left, the masks are to the right. Pertinent information goes in the left rail. Summary information goes in the right. You have all the information for this."

- **OVERRIDDEN, named once:** the AVF-14 pill row (Avatar | Masks | Harmonics | Boundary, 5 December) and the 21 November "Pills Avatar, Boundary, Masks" revival, in the part that made Avatar and Masks two views. The pills are Avatar | Harmonics | Boundary now. Harmonics and Boundary keep their own views, because he named only the avatar and the masks as one screen.
- **The stage.** One frame, two even halves: the figure in the Whole ring on the left, the masks on the right. The masks are his round MX shape, five signs in a column with Child on top (round MZ) and one large hero for the mask picked. The hero is the eight bit mask he asked for at KW: one square per story, one framed block per saboteur. It is read through `bmMaskRead`, the Body figure's own reading, so the two cannot disagree (`ui/avmask.js`).
- **The left rail is pertinent information:** Point (the point picked on the figure, moved from the right rail) and Mask (the mask picked: charge, stories, saboteurs, and the stories behind a saboteur in the person's own words). A hover on a sign shows that mask there without picking it. The column opens on this tab by default under its own key.
- **The right rail is summary information:** Insight, then Summary (Whole, Held, the leading mask, the tags, and the four Energy dials, moved out of the ring's corner), then Release (moved from the left rail), then Become.
- **Under the stage**, release left and becoming right as ruled 20 September: To release, Source AI's question, To embody, and the one action.
- **The art and UX review of the same day, its five blocking findings, fixed before merge:** Summary, Release and Become open the right rail and Insight's chain follows them, since the chain is single patterns and not a summary; a narrow chain wraps its percent and kind word under the name instead of breaking the name mid word; the figure's lens and the mask hero share one disc ground (`--av-disc`, the Body's stage colour, which the figure needs on every lighting), so Snow no longer puts a black disc beside a peach one; Summary's field is Lead, so Mask never names two masks at once; on a phone Point and Mask move to just under the stage.
- **Team picks, open to his correction live:** Lead in Summary is the mask with the most charge; Release counts as summary because it is the whole bank; the hero grid is sixteen squares across.

## Lucifer is the descent ladder, not a pair. Ruled 12 December. Answers `TASKS.md` SM16.

His words, verbatim, confirming the reading SM16 put to him: "Yes, with the descent super complexes. Just get it all wired in."

- **What it settles.** Lucifer, the ninth circle's governor, is the whole nine layer descent, the `DESCENT` table in `engine/data/compass.js`, and never a two-piece super complex. Psychopathy (Grandiosity and Predatory, the one super complex the engine builds) is the ladder's far end, not a rival for Lucifer's place. SM9's "two cannot hold nine" mismatch is closed, and SM9's rule, a super complex is two hyper complexes, stands as it was.
- **What was wired.** The code already carried this reading since 21 November (`TRACE_SHADOW.Lucifer` in `engine/trace.js`). The comments that called it open now state the ruling, and `tests/trace.js` fails if any DESCENT row but Psychopathy gains a pair, or the ninth circle's row, Shadow, gains a fam or pair.
- **What it does not settle.** Geryon (Fraud, layer 8) still has Psychopathy's own pair as his nearest two-piece home, and the engine cannot tell the two apart. Open, his, as `TASKS.md` SM17.

## OVERRIDDEN, 12 December: the harmonic layer becomes a real derived reading, still one-way. Supersedes `docs/briefs/cq-unified.md` Section G.

His words, 11 December, on the harmonic unification module: "the sonic harmonizer should be one system hooked up throughout, just like the body map... CQ drives it... it's all one unit driving everything." That is new information under his own 15 November rule (a changed instruction is not relitigated), and Section G's "information, not a reading" no longer describes the system he is asking for.

- **What changes.** Section G ruled the harmonic layer a static assignment: one tone per address, offered as a sound healing option, never computed from the person's own data. It becomes a real derived reading instead, via `chordOf(r)`: per-address amplitude from the person's own clear-share, a weighted tone for every live saboteur, complex, hyper-complex and super-complex, and the generalized 112-address composite. CQ, by way of `compute()`'s own fields, drives what the harmonic layer shows.
- **What does not change, and this is the part Section G got right and keeps.** Strictly one-way. The harmonic layer reads `compute()`'s output; it is never fed back into CQ, DQ, SQ, the pull or intention/expression (`compute.js:732-733`). It still prints as information about a reading already made, not a second vote in making it. The real-bowl sourcing and the "like a current, not a standing wave" correction from Section G both stand unchanged; only "never a computed reading" is retired.
- **Where this lands.** `atuned_src/engine/compute.js` and the harmonic layer's own files (`charfield.js`, `harmonic.js`, `sonification.js`) read CQ-derived fields through `chordOf(r)`; `docs/briefs/cq-unified.md` Section G is not rewritten (it is a dated research record of what was true then) but is superseded by this entry the way every other `OVERRIDDEN` entry in this file supersedes an earlier one.

## CQX at full discernment reads behavior, not definitions. His words, 18 December. Not built. Open questions attached.

His words, verbatim, given on a voice call while the team was reviewing the CQ100/CQ Enlighten archive (`CQ100_CQ_ENLIGHTEN_COMPLETE_ARCHIVE_2026-12-18.zip`): "CQ operates from operating 100% discern, 100% CQ. It means that it operates looking at the behavior of energy, not through the definitions. It looks at the definitions and the clinician descriptions but it never makes assessment off that. It's only looking at the behavior descriptions of the energy. So it can see those as a composite and see how the movement of that energy will create a more articulate, discerned picture. And with CQ operating at 100, anything that is shadow will instantly be revealed within a person's field. So it makes CQ almost like a magic mirror who sees through you, who operates as your higher angel."

- **What this is not.** Not a new formula for the person's own CQ score. That stays the 21 laws over 210, pure, per "One CQ" and the two rulings after it above. He is describing a capability of Source AI's own reading, the thing the status board already tracks as "CQX, Source AI at full quality" (`boards/status.json`), not the number a person sees.
- **What it says, as best the team can read it without asking him again.** At full discernment, Source AI's own judgment is meant to run on the pattern of how a person's energy moves (charge, read as behavior over time) rather than by matching a story against a named definition or clinical description. Definitions and clinical language stay available as reference material, never as the thing driving the read. Read this way, a shadow pattern should surface on its own, as a composite picture, rather than needing a name looked up and applied to it.
- **Where this already lives, in part.** The house rule a label is never put on a person, and a pattern is never named unless the person named it first (`srcVetLine`, points 12 and 17, `engine/qcheck.js`) is already a behavior-first, never-definition-first rule in spirit. What is new here is the stronger claim: at full discernment the read is not just withheld from naming, it is supposed to be built from behavior signals as a composite in the first place.
- **Not built.** No code change made from this entry. This is his description of the target, recorded the same round it was said, per the standing rule that nothing he tells the team gets lost for lack of being written down.

**Open questions, the team's, for him to put to the other AI (ChatGPT) rather than guess an answer:**

1. Is "CQ operating at 100%" Source AI's own discernment quality (CQX, a system property) or a state of the person's own CQ score reaching 100? Today these are two different things under one name; if this is the system property, it needs its own name so it never collides with the person's CQ the way Intention once collided with the law-band figure before PR #139 split them apart.
2. "Behavior descriptions of the energy" — concretely, what is the signal? Charge intensity, duration, recurrence and direction are already read. Is this asking for a new input the engine does not compute today, or a reweighting of what it already reads so pattern-matching happens on that signal instead of on keyword/definition matching?
3. "It looks at the definitions and clinician descriptions but never makes an assessment off that" — does this mean definitions stay reference-only material (reachable on hover, per the standing unpack-every-symbol rule), while the actual match always runs on behavior alone? Is there a known case today where the engine matches on a definition's wording rather than on the person's own behavior, that this is meant to fix?
4. **Answered, same call.** "Anything that is shadow will instantly be revealed" means the engine may name a candidate pattern to the person, framed as a question, so they can triangulate: "is that it, yes or no." His words: "you want to be able to triangulate on the pattern... you want to be able to name it and have them say, no, that's not it, or yes, that's it." This overrides point 17 of `srcVetLine` (`engine/qcheck.js`), which today blocks any line naming a hyper-complex, archetype, law violation or saboteur unless the person named it first, a hard, tested gate (`tests/srcline.js`), not a soft guideline. **Not built.** The real design question still open: the offer has to be phrased as a genuine question every time, never an assertion, and never pressed twice after a no, same discipline as point 16 already holds. `evidence.js` already carries a candidate/confirmed/rejected flow for exactly this shape; the likely path is wiring Source AI's speech to that flow rather than inventing a second one. A real spec and a version of `srcVetLine`'s rule 17 is engineering work, not done by this entry.
5. **Answered, same call.** "Magic mirror" and "higher angel" are internal team language only. His word: "Internally." Never reaches a screen. No conflict with the house voice; nothing to build.

**His follow-up, same call, before dropping off:** "To make this an enterprise system, what needs to happen with CQ? Does it need to get hooked into the intelligence layer, the graph layer? ... Research updated ways on how to make this an enhanced experience." Open, his, not yet researched when this entry was written. The team is tasked with coming back with: (a) what "hooked into the graph/intelligence layer" would concretely mean against the real evidence/graph architecture already in this repo (`engine/evidence.js`, `engine/trace.js`, the canon tables), named plainly rather than left as a buzzword, and (b) a real survey of current approaches to this kind of behavior-pattern discernment, so he has options rather than a guess. Reported back once there is something real to report, not as a chat narration of the search in progress.

**The team's answer, same day.**

- **What's real today.** Each person has their own graph (`trace.js`: node types, edge types, path/cycle/descendant search, every edge tagged with its source and a rule version), built and stored inside that one person's own record. CQ itself is plain arithmetic, the 21 laws over 210, nothing else feeds it. Saboteurs come from a fixed, hand-typed lookup table (`SAB33`), not anything learned. The AI model only writes Source AI's sentences; it never touches CQ, DQ or a saboteur result. Nobody's graph is connected to anybody else's.
- **What "enterprise" would actually need, named plainly:** a version number on the canon tables (there is none today, so a reading taken in March can't be checked against the table that produced it), real per-customer data separation with an access log (today every record just sits in one person's own browser), and, only if CQX is meant to read behavior instead of fixed definitions, a model trained across many people's patterns, which the fixed-range table cannot do.
- **Three real options, cheapest to most expensive:**
  1. **Finish the graph work already started.** Version the canon tables, turn on the evidence-writing path that's built but switched off, link CQ into the person's own graph. No new privacy ruling needed, one person at a time, same as today.
  2. **A behavior-pattern reader, no new server.** On a person's own device, count which body points come back together, how often, and what goes quiet after a release, and build the read from those counts instead of a name picked off the 33-item table. Free, instant, private, and every result can be checked exactly, the way the test gates already require. This is the honest, buildable version of "reads the behavior, not the definitions." It needs MVP finished first, nothing more.
  3. **Let an AI describe the pattern from option 2 in its own words**, once option 2 exists and someone has read its output by hand. Costs money per use, gives a different answer each time, can only be tested with fixed sample people and a human reading the results, not an exact check.
  4. **A model trained across many people's patterns, or a shared graph linking people to each other.** This needs a server database this product has deliberately never had, cannot be proven right against any answer key, and breaks standing privacy rulings (records "never held joined," a cohort lead sees "a snapshot, not the story"). **Not recommended now, and not buildable at all without new privacy rulings from him first.**
- **Team's pick, flagged:** option 1 now (cheap, no ruling needed, already half-built), option 2 once MVP is actually done. Option 3 only after 2 exists and has been read by hand. Option 4 not pursued unless he rules otherwise on the privacy question first.

## Source AI and SeekQ both become SeaQ, on screen, one name. His ruling, 18 December, confirmed in a direct question after a garbled voice transcript. Not built.

He said, on a voice call, "we're changing the name to CQ, S-E-A-Q... Source AI is now CQ... Seek, S-E-E-K-Q, is now C-S-E-A-Q," which was ambiguous and possibly mis-transcribed (letters spelled out over voice, "CQ" and "SEAQ" run together). Asked him directly, twice, to confirm each rename by its own question. His answer, both times: **SeaQ.** Both the conversational agent currently named "Source AI" and the discernment-quality concept currently named "SeekQ" (`DECISIONS.md`, CQX entry above, item 5) become one single display name: **SeaQ.**

- **The one real thing worth naming once, not arguing:** plain "CQ" (the person's own score, 21 laws over 210) is a different thing from SeaQ, and always has been, that's the whole reason SeekQ existed as its own name rather than reusing CQ. "SeaQ" spoken aloud sounds like the letters C-Q said out loud, so the two names will sound identical in speech even though they're spelled differently and mean different things on screen. Flagging this once; it's his call and he's heard it.
- **Scope.** Display strings only. "Source AI" and "SeekQ" collapse into one shown name, SeaQ. Internal identifiers keep their exact spelling, same discipline already used for Wisdom school (`TAB.KNOW`/`know`/`kb`) and for SeekQ's own rename (`engine/data/gloss.js`): no `srcVetLine`, `srcTalk`, `SeekQ` function or variable name, test name, or file name changes. `gloss.js`'s SeekQ entry becomes SeaQ's entry, reachable the same way, on hover and tap.
- **Not built.** "Source AI" is the established name across the whole product and this file, not just one gloss entry; a plain grep found it in 59 files under `atuned_src/`, almost all comments and internal naming, not screen text. Before anything is renamed, the next pass has to separate what a person actually reads on screen from internal naming and documentation, the same way SeekQ's rename did, and change only the former.

## The sniffer re-reads old stories as it improves, quietly. His ruling, 18 December. Not built.

His ask: the raw story text should be kept on the person's own device so that as the model and sniffer improve, they can go back into old stories and find things missed the first time. Checked against the real code first: the text already is kept, per entry (`story.entries[].text`, written by `exdepth.js`, `storyui.js`, `avatarui.js`), and one existing feature (`originWhole()`, `engine/sniff.js`) already re-parses every stored entry's real text fresh on every call rather than trusting an old cached result, proof the pattern already works. The real gap: everything else caches its sniffer hits once at commit time (`imprints`, `bands`), tagged with the lexicon version that produced them (`lex: LEX_VERSION`), and never redoes that work when the sniffer gets better later.

Asked him the one real open question, what should happen when a re-read of an old story under a newer sniffer finds something it missed the first time. His answer: **quietly.** No surfacing it to the person as something new, no separate "found this later" event. The old entry's cached read updates in place.

**Not built.** The real engineering task: a version-check sweep that finds entries whose `lex` tag is behind the current one, re-parses them off the text already sitting there, and updates `imprints`/`bands` in place, with nothing shown on screen. One real thing worth naming once, not arguing: this project has already been bitten once by a trend line that silently averaged readings from different formula versions as if they were the same measurement (`WHATS-RUNNING.md`, the top-down intelligence-layer audit, 17 December). A quiet update still needs to keep the version stamp current and correct after the rewrite, so a later trend read knows what it's looking at, even though nothing about the update itself is shown. That is an engineering safeguard, not a case for surfacing anything; his ruling to do it quietly stands.

Sent to the technical director, systems director and creative director to plan and build, per his direct ask on the same call.

## Source AI listens for any negative impression, and asks to tease it out. His words, 19 December. Not built. Specified, queued.

His words, verbatim, in two messages on 19 December. First: "I want CQ to utilize questions that help tease out a person's story. Not just how are you doing today, but tell me what you were like as a kid. What kind of person were you as a teenager? See if you can find their young archetypes in there. If a person was an athlete, then warrior just shows up. Ancestral patterns. Tell me about your parents. Do you do anything that they do? If it's perfectionism, and it knows that's a superego, then which of the parents are perfectionists? And since you're a perfectionist, what would you actually choose? Would you choose the same outcomes, or would you do something different?" Second: "It's the 21 laws scored, but remember, it's sniffing for any negative impression. Any negative impression will likely fall under the 21 laws or a limiter. At the core, it should be weighting the 21 laws higher because that's what downregulates the nervous system. But biases, preferences, like jouissance, anything where we overdo it, hyperactivity. Source, as my companion, is listening for any negative impression, and then it looks to classify that negative impression. And if it can spot it, then it adds that, because that's keeping me weak. The questions are designed to tease things out, because most people don't know where to start blindly. The structures I use are the when were you last, when have you been. I use the Inferno structure, like disbelief or consumption or violence or fraud. I use the seven deadly sins for the same reason: when have I been lustful or greedy or wrathful. It has to sound like a normal conversation. Nobody would say wrathful. It has to sound like you're asking a curious question, not setting them up. This isn't an inquisition."

- **What the team reads this as.** Source AI's listening has two tiers. The 21 Laws are the core and are weighted higher, since they are what downregulates the nervous system. Around them sits a second set of limiters: biases, preferences, jouissance, overdoing, hyperactivity, and any other negative impression. Anything the listening catches that holds the person back is classified and added. The person's own CQ score stays the 21 Laws over 210 (see "One CQ").
- **A question bank.** A bank of canned deep questions that CQ asks now and then, grouped by life stage (the book's mask layers Child, Preteen, Teen, Young Adult, Professional, Religious), by ancestry (the parents and the parent archetypes Victim, Perfectionist, Judge), and by "when were you last" frames built on the Inferno circles and the seven deadly sins. Each question is plain, casual, curious and never accusing. The sin and Inferno words are never said to the person ("when did you last want something you knew was too much", never "when were you last greedy").
- **What does not move.** Every question is a question and not a claim. The claims contract and `srcVetLine` stand. Answers go in as the person's own words, and a candidate archetype or pattern is then offered only as a question the person answers yes or no to (his 18 December answer to open question 4 above), never pressed twice after a no. Safety, venting and listen-only turns are never asked into.
- **Already in the code.** `atuned_src/engine/data/infernofet.js`, `compass.js` and `crosswalk.js` carry the Inferno and sin data, and "The Inferno is the way in" above is the earlier ruling.
- **Open, team's pick shipped when built:** how often a deep question may be asked (default: at most one every few turns, never twice in a row, never after a pass), and whether a question's answer may weight a Law. Both are the team's call, open to his correction.

## OVERRIDDEN, 19 December: Source AI (CQ) is casual, a friend who happens to be at CQ 100. His ruling, 19 December. Built.

His words: "instead of what are we talking about today, just something casual. And I want the nature of the character a bit more casual, not formal. Like you're having a conversation with a friend who just happens to be a CQ of 100." This overrides the formal register of the 18 December warm wording above, and the opener he chose at section 109. The opener is "Hey. What's going on?", "Hey, Sam. What's going on?" with a name: it asks what is happening, which is a story and not a mood. The lines are plain and short ("Yeah.", "Got it.", "Sure, let's move on.", "Fair enough. No rush."), and the formal ones ("Thanks for telling me.", "I'm following you.", "Thanks for setting me straight.") are gone. What a high CQ friend notices under the words shows up only as a better question or their own words said back, never as a claim about them. Unchanged: the safety line, `srcVetLine` and `srcLineOk`, the claims contract, no diagnosis, no feeling claimed, no praise. Device lines in `ui/storyui.js`, the clarify family line in `engine/qcheck.js`, the server persona `TALK_CQ` in Reboot-OS `atuned/server/src/talk.js` on branch `claude/cq-casual-18dec`, not merged.

## The questions are called threads. Pull one when the sniffer catches something, and the person keeps control. His ruling, 19 December. Not built. Specified, queued.

His words: "We call these questions threads. Find something interesting that sounds like the sniffer is detecting something. We pull on it and see where it goes. If it goes nowhere, or the user doesn't want to talk about it, then we let the user have control."

- **Name:** a question from the bank (`engine/data/qbank.js`) is a thread. A thread is one question plus its follow ups, pulled because the listening caught something, not asked on a timer.
- **When one is pulled:** the sniffer hears something in what the person just said that matches a thread's probes (a Law, an axis, an archetype, a limiter, an Inferno frame). That match is what picks the thread. Nothing is pulled when nothing was heard.
- **Following it:** CQ asks the casual form, then follows where the answer goes, in the person's own words, one question at a time.
- **Letting go:** if the thread goes nowhere (a short or empty answer, "I don't know", a change of subject) or the person does not want it (a pass, a no, a skip, "move on"), CQ drops it at once. It is not asked again that session and nothing is offered on it. The person then leads, and CQ goes back to listening.
- **Unchanged:** the safety line, `srcVetLine`, the claims contract, no diagnosis, no feeling claimed. Inferno and sin words are never said aloud. The earlier 19 December entry still holds for the bank itself.
- **Team's pick, open to his correction:** a thread is pulled at most once every few turns, never two at once, never during a vent, a safety turn or listen only.
- **31 December, narrows "Letting go" for the spoken and written talk.** His words that day: "make sure that CQ is an exceptional conversationalist and listener and is teasing out the stories". The team's pick: one "I don't know" or "not sure" gets one smaller, easier question. A second one in a row, or a real no, stop, skip or "rather not", gets no question.

**Added, 19 December, same ruling on threads. His words:** "That's right. We don't hammer a person with threads. It's a very natural conversation. If it starts to veer, then we look for another thread."

- **Not hammered:** most turns are plain conversation with no thread at all. A thread is a light touch inside a natural talk, never a run of questions.
- **Veering:** when the talk moves off a thread, CQ follows the person, and only then looks for another thread that fits where it went. The next thread comes from what the listening just caught, never from a queue.
- **Settled with the earlier pick:** at most one thread every few turns, never two at once, dropped at once on a no. This ruling is the reason for those limits.

## 19 December 2026: the lenses are the coherence formula, drawn

His words, in the voice call that day, after being told the lenses read address charge only: "you're missing the entire formula. Coherence is the entire thing. Coherence is your field. Coherence of 100 is your field without distortion. The resistance is what creates the distortion. The nervous system is neuroharmonic, the plexus system is geometric. And so, how do they all connect? When your intention goes down, it lowers your integrity. And that creates the SQ, that's the stress in the body. Where does the stress live in the body? It lives at one of the locations and the plexus. What does the DQ mean then? DQ is the total sum of the SQ."

The chain, as ruled before and now stated as one line: intention down lowers integrity (CQ falls); that creates SQ, the stress, at an address on a plexus (108 somatic plus 4 field anchors); DQ is the total of the SQ. CQ 100 is the field with no distortion.

Team's pick for the four Body lenses, open to his correction: CQ sets how coherent the whole field reads (how even, luminous and far it reaches, 100 being undistorted); SQ places the distortion at its addresses (where it pinches, thins or caves in); DQ is the total, shown as the sum of what the lenses show. Balance stays the painted left and right. The engine's physics words of 11 December stay; CQ is fed in as the overall scale, not as a replacement. Nothing built yet; the Body brief carries the spec.

**Added, 19 December, same ruling. His words:** "As resistance. So um, the formula is directly tied into the nervous system, the plexus system, the energy output. It's one formula driving the entire thing." Read as: SQ is the resistance; one formula, coherence from intention and integrity against resistance, drives the nerves (the neuroharmonic system), the plexus seats (the geometric system) and the energy output (the field the lenses draw). One technical note, named once: the engine's CQ is the 21 laws summed over 210 and SQ acts on it as a lever, not a divisor (13 May and 24 to 26 of BOOK-ERRATA), so "one formula" is built as CQ the whole field, SQ the resistance at each address, DQ their total, with the lens physics reading all three. The book's printed divide-by-resistance form is not the product's arithmetic.

## 20 December 2026: the alpha launches with the voice path as it is; the privacy fix is deferred to the beta

His words, in the voice call that day, about the MVP item "Safety and privacy": "So let's not worry about that right now. That second one, let's put that in the backlog. We're going to launch the alpha without that privacy consideration for the time being. Because we're just onboarding people. We will find another solution as we start building towards the beta."

- **What is deferred:** keeping spoken lines off OpenAI. The live voice still sends the line Source AI or SEAQ says aloud (which can repeat the person's own words) to OpenAI to be turned into sound. The earlier ruling that OpenAI never receives user data (ruling 262) is deferred for the alpha, not repealed. It stands for the beta.
- **Alpha:** launches with the voice path as it is today. Nothing about the voice is changed for it. PR 375 (device voice for say-backs, which keeps those lines off the voice server) stays held and unmerged.
- **Beta:** a replacement solution is due before the beta starts. Known options are no voice with text only, a device voice, or another provider. Chrome speech recognition for SEAQ's spoken answers sends audio to Google and is the same dependency, so it is part of the same fix. Tracked at `TASKS.md` PRV1.
- **Board:** "Safety and privacy" on the MVP and "Spoken lines kept off OpenAI" on CQ voice stay open and are labelled deferred to beta. Neither is ticked. `WHATS-RUNNING.md` carries the dated note.

**Ruled, 20 December, no disclosure line in the alpha.** Asked whether alpha testers should see one plain line saying spoken lines are processed by OpenAI, he answered: "No, wait. No, I want to keep this frictionless. Like, stop making this thing harder." Nothing is added to any surface for it. The team named the mismatch once (the app promises the opposite today); the beta fix is the answer.

## CQ is a bit friendlier. His words, 20 December. Built, server half not merged.

His words: "Can you make CQ a bit friendlier? Right now she's a bit stern." Builds on the 18 and 19 December rulings above and moves nothing they settled. What read as stern was CQ answering questions about herself in clipped refusals ("No. I don't diagnose people.", "Yes. You can be quiet."), the verdict lines ("Thank you for setting me straight."), and three manner words in the server persona ("calm, steady", "a little dry"). Those answers now lead with a plain yes or no and say what she does ("No, I don't diagnose people. I just listen to how you put things."), the weight line is contracted ("You're carrying that."), an apology is met with "I'm with you" rather than "Keep going", and the persona is kind and easygoing, a refusal is said as what she can do, and a question is an invitation the person may skip. Unchanged: the safety line and crisis door, every `srcVetLine` point, the claims contract, `TALK_RULES`, no praise, no feeling claimed, the opener and the question walk. Device lines in `ui/storyui.js` (`srcPeerDirectAsk`, `SRC_ACT_SAY`, `SRC_QUIET_ACT`, `SRC_VSTAT`) and `SRC_ACK` in `engine/qcheck.js`; the persona in Reboot-OS `atuned/server/src/talk.js` on branch `claude/cq-friendlier`, waiting for his "Merge and deploy".
## Ruling 262 paused for the MVP, 20 December

His words, typed that day: "Get rid of the private. Can you put that privacy ruling on pause for right now? I don't want that fucking with my MVP. Anymore. I can't. It's been 3 months. Of this thing blocking my fucking software from just being acting normal. So privacy thing, put it on pause." And, after it: "Have it unblock whatever that privacy thing has been blocking." Earlier the same day he had deferred it for the alpha and ruled no disclosure line in the first run ("keep this frictionless").

- **What is paused:** ruling 262, "OpenAI never receives user data" (18 and 19 December, MOB PR #365 and #370). Paused, not repealed. It stands again when the one switch is turned off.
- **The one switch, one on each side, both on:** `SRC_TALK_MODEL_ENABLED` in MOB `atuned_src/engine/srcmodel.js`, and `TALK_MODEL_ENABLED` in Reboot-OS `atuned/server/src/talk.js`. Turning the ruling back on is changing `true` to `false` on each, then rebuilding.
- **What it unblocks:** a written reply from the server's company (OpenAI today) with a standing yes and no question or switch on any screen (`srcModelConsent` no longer answers no for OpenAI, `srcModelStored` makes the yes, `srcModelDefaultGrant`); the last few lines of the conversation riding with the turn (the session scope, never the person's other entries); and the sentence read off earlier entries being spoken with the reply (`srcVoiceOwn`). The server switch is the same on the other side: `talkMissing` answers 503 off when it is false.
- **Past entries:** "Use my past entries to connect patterns" (`srcPastOn`, `ui/storyui.js`) reads no answer as a yes while the switch is on, the sign up box starts ticked (`ui/login.js`) and Settings, Privacy says it is on until turned off (`ui/account.js`). A person's own no, saved on this device, is still a no. The entries are read on the device; they are not sent to a model (the standing yes has `localHistory` and `shareHistory` false).
- **What did not move:** the name, email, long numbers and key shapes are still taken out of every turn before it leaves (`srcModelStrip`); the name is still taken out of every spoken line (`authVoiceText`), because the Settings page, the record sheet and the Privacy page say the name you enter never leaves the device and the pause did not change that; every reply passes `srcVetLine` before it is shown or spoken, with the fixed line as the fallback; the safety line and referral, `TALK_RULES`, the claims contract, the cap and the charge limits are unchanged; turns said during crisis help, a bare yes and a question about Source AI itself never leave.
- **The pages stay true:** the Privacy page, its plain text copy `PRIVACY-POLICY.md` and the Consumer health data page say what you say or type to SeaQ in Talk is sent to OpenAI to write her reply, and the Reply counts the server keeps are back in the sections that list them. `tests/privacyswitch.js` fails if a page says one thing and the switch does the other.
- **Gates:** each assertion that held 262 is kept and now runs against the held state by passing the switch off (`tests/srcmodel.js`, `tests/srcmodelpage.js`), and a PAUSED section holds the shipped state. Nothing was deleted.
- **Still true and still his:** the beta fix for the voice path and speech recognition (`TASKS.md` PRV1) is unchanged.

## 20 and 21 December: what he ruled, and what is still only a default

Written so none of it has to be asked twice. "Typed" means he wrote it in the
chat. "Spoken" means it was said on the voice call, which the team does not
treat as final until he sees it in the software.

**The Summary page and its arc (spoken, 21 December).** A person's first pass
through the 21 laws gives a rough shape of their coherence: where it sits,
how it touches them, and the different lenses on it (blueprint, numerology,
the spiritual glyphs). Coming further in refines that shape and points toward
growth. No CQ shows until all 21 laws are answered, in onboarding and in the
questionnaire alike, and nothing runs live while they answer. Two gaps are
named open: the cascade from parent to child is built (`cascadeTree`,
`cascadeUp`) but no screen calls it yet, and nothing on the page yet says
"come in further to refine". No wireframe is made: the page exists and he
reviews it live.

**One CQ formula (typed ruling, standing).** CQ is the 21 laws summed over
210, times 100. DQ is the 112 addresses (108 somatic plus 4 field anchors)
summed over 1120, times 100, never 100 minus CQ. SQ is a lever on CQ, never a
divisor. PR #403 puts it on every surface and `tests/cqunified.js` holds it.
Open: whether achievement stations should unlock on the rounded figure the
ring shows (team default: yes), and what the rail's far end should read
(today "Shadow", which Analytics also uses for DQ).

**The voice sees the person's records (typed, 21 December).** Hold on #399
lifted. CQ, laws, imprints, readings and recent entries go to the model, CQ
only once all 21 laws are answered. The 20 December privacy pause on "OpenAI
never receives user data" still stands as paused, not repealed.

**The crisis door (typed, 21 December: "Keep it").** The wording is "Reach
someone now". One button after a safety line, one row in the profile menu.
Built in the safety train.

**Undo and redo are removed (typed, 20 December).** PR #402, held in the
safety train.

**The AI must be a warm, curious friend (typed, 20 December).** It starts the
talk itself, listens for negative impressions, pulls a thread, speaks parent to
child from the records, never shows server text, and answers fast. His new
instruction overrides the older "mechanical" voice rule for the AI's spoken
voice only. The safety line, no diagnosing, no advice, no physiology claims and
no claimed feelings stay. The plan is `TALKFIX_PLAN.md` (waves 1 to 3). Three
defaults wait for him: one picked line to the model rather than full records,
two quiet nudges at most, and the first tap counting as the start of the talk.

**Practitioners (spoken, 21 December).** For the alpha anyone may be a
practitioner. The client's yes is the gate. A typed name is always shown as
"named by themselves" and never as verified.

**The alpha (spoken, default).** Opens Monday 4 January 2027, ends Sunday 4
April 2027, warning from Sunday 21 March. Records carry over from alpha to
beta to release candidate and nobody loses their information. After the end
date an alpha build stops starting releases, and each tester can still save
and export their own record.

**Waiting for the end of the day:** Stripe and the 50 cent test, and the
private repo with its spending limit.
## 21 December: what he ruled in the last hours of the session

- **Merge path.** Auto-merge is switched on for the repo (his checkbox, 21 December). A train gets auto-merge after its checks are queued, and the seats stop waiting on the live stamp between merges.
- **Save it for beta (typed, 21 December, read by the team as the Field's Frames and Dial masks band and the mask names at 1600 wide).** The Masks button on the Field rail now draws the ring and fills the Insight panel on the Wheel (branch claude/mask-button-1). The Frames and Dial views still have no masks band, and the names on the ring do not show at 1600. Both wait for beta. If he meant something else by "it", he corrects this line.
- **Start warm and friendly (typed, 21 December).** The warm friend talk fix, wave 1 of `TALKFIX_PLAN.md`, is the next build and is the last item of this thread. What comes after it is his call, not the thread's.

## 21 December: Source AI's talk is warm and soft, wave 1 built

His words: "Start warm and friendly." What changed, on this branch (`claude/talk-warm-1`): the greeting speaks on the
first tap anywhere on Discover; a reply that timed out, was refused, was held or had no server draws no red bar and
plays no refuse sound in Talk (the class is kept in `srcModelRouteSummary().quiet`, the outcome tally and the
console; a used-up month and a turn too long still speak, because he can act on them); the device's fallback for a
sad turn is a warm line that asks, not `You said "sad".`; the line check lets plain "I'm sorry" through and passes
hard, heavy, rough, tough and "a lot" in "That sounds X" or "That's X"; feel, felt, sound and seem frame a claim
back; and a claim that fails is cut out of the reply and the rest is read on. The waits are 3.5 seconds for a
written reply and 6 seconds for the voice. What did not move: the safety line and door, no diagnosing, no advice, no
claimed feeling or body, no pushing after a no, the claims contract, name stripping, and "never name a feeling the
person did not name". This is the AI's talk only. UI copy keeps its voice, and the "mechanical and precise" rule in
`CLAUDE.md` still governs every string a person reads on a screen. The server half (the one-block friend prompt, the
server's own bad-sentence drop, the 3 second cut) is written out in `talkfix-server-notes.md` for a Reboot-OS pull
request and was not applied there. Waves 2 and 3 (the Mm beat, the sigh, curiosity on the first reply, the opener
rotation, streaming by sentence, records on the device) are not built.

## 21 December: the crisis door goes to beta, and is not raised again before February

- **Typed, 21 December:** "Remove it to beta. I don't care. I don't hear about it again. If I hear about this safety check thing before February, I'm going to be fucking livid. So I won't talk about it again."
- **What it replaces:** the 20 and 21 December "Reach someone now" ruling ("Keep it") is OVERRIDDEN as to timing. The door (top bar button, sheet, inline card after a safety line, profile menu row) is not built before beta.
- **What this means for the seats:** do not build it, mock it, ask about it or list it as a gap in any report before February. The mock-up files and the plan stay as they are for beta. The existing safety line in the Talk path (`srcVetLine` and the safety wording) is unchanged and is not part of this.
- **Quiz and sign-in (spoken, 21 December, read by the team):** after the quiz a person sees their CQ as a score and a plain summary, never the laws, and is invited to sign up for the next stage. The laws come after sign in. Checked by audit, branch `claude/quiz-flow-1`.

## 21 December: the skip comes out, the owner logs in to everything, and the quiz asks through CQ

- **Typed, 21 December:** "Let's remove that skip button and continue with that account button. Let's remove those from the process. I need a developer backdoor, however... that just allows me to automatically skip." The corner Skip (`#devskip`) and `?dev=1` on atuned.world are removed. `?dev=1` stays only on file:// and localhost so the gates run. Branch `claude/no-skip-1`.
- **Owner access, typed:** "when I log in with my email address, that I have full access to everything." Built as a server flag, not a client secret: `OWNER_ACCOUNT_IDS` (a Worker variable he sets himself), `GET /v1/me` returns `owner:true` for that account id only (Reboot-OS `claude/owner-flag-1`, PR 154). Keyed on the account id, not the email, because sign up does not verify email.
- **An account without the quiz, typed:** "They can create an account without passing the quiz. They still have to go through the 21 questions and the diagnostic, etc. If they didn't answer it in the quiz, it still shows up within their needing to have done." So Create account works at the door with no quiz, and whatever the quiz did not answer (the 21 laws, the diagnostic) is asked inside the app.
- **No spoken answers in the alpha, typed:** "No spoken answers... I don't give a fuck about Google. We're trying to stand up a product." Answers are tapped, not spoken, in the quiz and the alpha.
- **CQ asks the quiz, typed:** one question at a time from CQ, answered 0 to 10, then an archetype stage that finds which of the 12 a person is closest to, to start the frame from that lens. All 21 law answers stay. Plan: `QUIZ_CQ_PLAN.md`, 11 slices. The existing law and archetype questions are inventoried first and Opus rewrites both once he has read the inventory.

- **21 December, owner: the talk AI is a normal conversation, the rules that dropped ordinary friend replies are cut; safety door, self-claims, advice, promises, asking after a no and the heavy-word list stay. No excuses: when the owner asks what the problem is, name it with evidence first.** Evidence: the app's own line check blocked 9 of 19 ordinary friend replies ("That sounds frustrating." as an unsaid feeling word, "You're angry at your sister." as a label though he said "I am angry", "Oh no, I'm sorry." as a feeling of its own) and threw each away for a canned device line. A model reply now meets the friend kind only (rules 11, 13, 14, 16, 17), one retry, then the neutral line "Tell me more." The sniffer keeps choosing what to ask about and its target rides to the model as a hint.

## The 50 cent test link keeps its request across a sign in, and says why a 403 did nothing

Team's pick, 21 December, open to correction, shipped and flagged rather than asked. The owner opened `atuned.html#paytest` and "it did not work". Two real cases were silent. Opened signed out, the hash was taken off at load and the request dropped, so a sign in afterwards did nothing; it now stays armed in page memory and in the tab's sessionStorage (`source.paytest`) and fires once, when the server confirms a session, including right after a sign in in the same tab. Opened as an account the server refuses (403), nothing happened and nothing said why; it now says one line, "The 50 cent test is not open for the signed in email." That overrides the earlier silence ruling for the 403 only, because the hash is the secret and he was blocked. Nothing is ever drawn without the hash. `tests/paytest.js` holds it.

## A first arrival with no reading lands on the journal, 21 December

His words: "if people come in, and they don't take the quiz, they're dropped
off at the journal." After his first sign in he was dropped on an empty
Summary having answered nothing. `tabLandFirst` (ui/panels.js) now asks
`compute().unread`: no reading lands on Discover (TAB.STORY, the journal) and
does not spend `source.landed`; a reading (quiz record, `#r=` link, loaded
profile with charge) keeps Summary once, flag spent. OVERRIDDEN, in one
clause: the 9 October first-arrival ruling, for a person with no reading
only. A returning device still keeps where it left off (`tabKeep`). The `#r=`
record is applied before the decision, and a later sign in that loads a
record does not call `tabLandFirst`, so nobody is moved off where they are.
`tests/landing.js` holds it.

**22 December, the owner (mayday): the intelligence must know the person and talk about them.** His words: "Why is the intelligence not hooked up to my data? Why can it not communicate to me about me? Not hooked to my avatar system?" Ruling 262 stays paused for the MVP. Every written reply now carries a person brief, built fresh each turn on the device (`srcPersonBrief`, engine/srcmodel.js; gathered in `srcPersonBriefNow`, ui/storyui.js), at most 1,200 characters, in the server's top level `brief` field and only where the server's capabilities name it. It covers CQ and its band, lowest laws, heaviest feelings and the places they sit, the avatar's becoming, the mask only when really picked, what the avatar releases first, the last release, the streak, today's ritual, root, domain and archetypes, one change this week, and the seat the last entry landed at (only while Use my past entries is on). Never journal text, never the name (srcModelStrip). One remembered thing per reply, not the same thing twice running unless he asks. A reply's number or weekday must be in the brief or his words, else the line is held (`srcBriefGround`). Privacy page, policy and Account copy say so. His first name is NOT sent: "the name you enter never leaves this device" is a separate standing promise, and this ruling did not name it.

**22 December, later, the owner, asked whether recent journal text may go to the model: "Any context."** The person brief now also carries short excerpts of the last three entries, newest first, about 200 characters each, name taken out, trimmed first when the 1,200 character total is tight, and only while Use my past entries is on (his no keeps them home). The Privacy page, policy and Account copy say so plainly. The avatar is spoken of in the third person in the brief ("their avatar is releasing ...").

## The hub: CQ runs the product, and a yes starts a release. Ruled 22 December.

His words: "If I never went to any other screen, I could run a release from here, a quick release... from my story dashboard I should be able to control everything in the entire system." And on the start: "when you're ready, let's start on your yes."

- CQ never acts by itself. A fixed list of requests is matched in the person's own words (`engine/hubintent.js`, no model), the app runs the action (`ui/hub.js`), and CQ says a short fixed line about what happened. Spoken and typed requests go through the same door.
- Reads and moves need no confirmation: show a surface, name the heaviest, say how the avatar stands, say what changed, read today's practice.
- Two confirmations only. "Start?" runs a release on a clear yes in the very next turn (yes, yeah, ready, I am ready, okay, go, begin, start). There is no separate Begin step. Silence or any other turn means no. "Keep this?" saves, and is not built yet.
- A worked example is shown the screen and never written.
- CQ speaks of the avatar in the third person: "the avatar", not "your avatar".
- The quick release stopping at its ready screen until the yes is the team's pick, flagged here.

## Every first arrival lands on Story, with a three step tutorial card. Ruled 22 December.

His words: "Everyone lands on the Story page after their login, their first
login. They are taken straight to the Story page. There should be a pop-up
with the tutorial, letting the user know what they are supposed to do." The
flow he gave: funnel, the quiz, the funnel's summary page, then the first
login into the software, which lands on Story. OVERRIDDEN, in one clause: the
9 October first-arrival ruling (Summary once) and the 21 December split above
it (Summary with a reading, the journal without one). `tabLandFirst`
(ui/panels.js) now sends every first arrival to `TAB.STORY` and spends
`source.landed`, with a reading or without. A returning device still keeps
where it left off. The reading is not lost: Summary holds it.

- The card is `ui/firstrun.js`: at most three steps, symbol first, a header of
  a few words, one short sentence, the real marks the Story page draws (ring,
  not fill), a meaning on hover and focus from `gloss.js`, a Skip and a Next
  of 44 px, Escape closes. No backdrop, placed clear of Talk, the keyboard
  circle, the three symbols and the lens, so it never blocks the microphone.
- It never sits over CQ's first hello: its own taps are on the greeting's skip
  list and the open card holds the greeting back; the first tap after it
  closes greets, once.
- `source.tutorial.seen` (the browser's store, never the record) is written on
  any close and read before anything is armed. Never again after done or
  skipped. A worked example is never shown it.
- Replay: "show me around", "tutorial" and "help", said or typed through the
  hub (intent `tour`). "What can you do" is still the one line; a bare "help"
  moved from that menu to the tour.
- Team's pick, flagged for him to catch live: the three steps are talk or
  type, tap your avatar, release and ritual; under `dev=1` the card is only
  armed with `tour=1` so older gates are not blocked by it.
- `CLAUDE.md`'s paragraph "The app opens on Discover, ruled 23 October" still
  describes the Summary landing. It needs the owner approved edit, which this
  change did not make.

**22 December, the owner: the first name goes to CQ. "The first name goes to CQ."** His words: "The AI should know my fucking name. It is the brain of the entire system. It should know everything about me. Yes, just say your name because it is a friendly device." Reverses, in one clause, the 22 December sentence above, "His first name is NOT sent", and the standing "The name never leaves" for the written reply only. What changed: the person brief (`srcPersonBrief`, engine/srcmodel.js; `srcPersonBriefNow`, ui/storyui.js) now opens, after its lead line, with "Their name is <First>. Use it rarely, about once a conversation, never in every reply." The first token of the profile's name only, letters only, never a surname, an email or an account code, inside the 1,200 character cap, left out when no name is set, and never dropped by the one-thing-per-reply rule. The sparing use is said in that line itself because the server prompt (TALK_FRIEND) is a separate repository and is not changed here. What did not change: the turn, the excerpts and every other part of the brief still have the name taken out (`srcModelStrip`); the voice still never receives it (`authVoiceText`); the record sync still takes it off. The Account Privacy page, the record sheet, the funnel Privacy page and PRIVACY-POLICY.md say so (`tests/copy.js` holds the sentence). Also this round: the signed in Account page shows a copyable Account id (the id the owner needs for OWNER_ACCOUNT_IDS).


## The voice is ElevenLabs. Ruled 22 December.

The owner picked a voice on ElevenLabs, set it on the server, heard a test line and said:
"That's the voice." The server reads VOICE_PROVIDER=elevenlabs from Cloudflare. To go back,
set it to openai and deploy.

## The nebula sits behind the rings, inside the disc. Ruled 22 December.

The owner, on the cone mock: "having it look like a nebula behind, that's super dope. Do not have it bleed out into the white." And: "our nebula should be in the background of our current 2D one. I definitely requested that too." Built on the current flat design in `ui/srcface.js` (`nebBuild`, `nebLay`): the room's own renderer in the person's CQ colour, made once and then only turned. Nothing outside the disc is touched. `tests/storycq.js` B20 holds it.
The pale light each beat threw past the disc at a high CQ is out too, on the same words: "I don't want it to bleed outside of the ring."

## 22 December: a release line never names a body place

The owner, verbatim: "The software shouldn't identify the body place unless the person identifies the body place ...
my shoulders always tense up when I'm around my boss ... I'm letting go of believing I tense up around my boss. But I
wouldn't say tense up in my shoulders and around my boss, because my body already uses intention and understands the
location ... you don't need to print out the location. Just by saying the statement of what you're releasing, it
intuitively knows the location. It's neurosomatic."

Corrected the same day. The first reading stripped the place even when the person had said it. His words: "It's not
that we don't want them mentioning it. We want the user to identify the location first. We don't want the software to
tell them. It's self-reporting. And then we just guide them." So a release or install line names a body place only if
the person named it, in the story being released or in their stored answer to where they feel it (`entry.placed`), in
their words. Otherwise no line names one. Held by `storyPlaces` (`engine/data/cards.js`, `tests/releaseplace.js`).
The fixed lines in `cards.js` that named a body part for everyone are reworded; "nervous system", "body" as a whole,
"at this address" and the protocol steps stay, since they say nothing about where this person feels it. The server
writer (Reboot-OS) reads the story only, so it follows the story's places.

**OVERRIDDEN, 24 December: CQ never tells a person where a feeling sits or what they carry.** This replaces, in one
clause, the paragraph under it. CQ said to him that night: "I think it sits in your solar plexus. You are carrying
shame there. Does that fit?" He had named neither. His words: "Yikes, did you just judge me?" and, on the talk:
"It's judging me." The team's reading, for his correction:

- The line is gone, and so is the free pass that let it skip the check every other line goes through.
- CQ may ask where he feels it. It says a place only after he has said that place, asked or told.
- "Release it?" no longer follows a yes to a place. It follows a feeling he named in his own words, once a talk.
- The notes the model is given hold only feelings he has named himself. A guessed one no longer goes.
- Also from that talk: no sentence of his is thrown away or quizzed over a small word, sentences a breath apart are one
  turn, a complaint about CQ is answered as one, "a new thread" works the first time, and CQ no longer opens on
  yesterday. It picks yesterday up when he asks. Held by `tests/talkjudge.js`, which replays his talk.

And the second source, his words: "once you've pulled enough threads, you can tell the user what the location is,
right? ... you don't have to like tell them right away. Ask them a question or two to triangulate, and then once you've
got a location, be like, oh, your upper left shoulder, you're carrying too much responsibility. Here are the patterns."
So CQ may name a place after two answered questions on a thread (team pick), never on the first turn or from one
sentence. The place comes from the engine's reading of their words (the seat of the heaviest named feeling), with no
left or right, followed by what they carry, the patterns there and "Does that fit?" (team pick). A yes lets their
release lines use it (stored as `entry.placed`, with `at` equal to `seat`); anything else drops it.

## 22 December: CQ never recommends a doctor

Asked whether CQ should say once per new pain to see a doctor, he first said "Yes, say it once", then superseded it
the same day: "No, I do not want CQ ever recommending seeing a doctor. Ever." No fixed line does, the talk prompt says
not to (Reboot-OS `talk.js`), and a model sentence that recommends a doctor, a therapist or medical help is dropped on
both sides (`srcNoDoctor`, `talkNoDoctor`). A mention of the person's own doctor stays. The safety line is unchanged.

## 22 December: six written releases a day per account stays

His words: "we'll keep the limit until somebody hits it and we need to react to it. Right now for the alpha, we don't
need to give full unlimited." No code change.

## 22 December: the dome over the seed of life goes in, without the black ring or the highlight

The owner, on the eye light mock: "That black ring just needs to be a bit more transparent. Or if not transparent, just more like the edges of the left and right sides. And then the highlight. Let's turn that off. Drop the nebula intensity down by 30%. And then build it in." Read as the dark ring round the centre piece: the Story page has no side panels, so the left and right sides are the dome's own softer edges. `domeLay` and `NEB_K` in `ui/srcface.js`; `tests/storycq.js` B21 holds it. The seed of life stays flat and unchanged.

## 22 December: the seed of life draws over the centre circle, and the circle is flat

The owner: "MOVE the flower of life over the dome, i want the animation of the circle, but not the shading or highlight." Replaces the shaded dome above. The circle is one flat tint laid under the seed of life; it keeps its breath and its swell, and has no shade, edge or highlight. The nebula and the big disc are unchanged. `domeLay` in `ui/srcface.js`; `tests/storycq.js` B21 holds it.

## 24 December: the CQ design is approved, and each piece goes live when its tests pass

He was asked: "Do you approve this design, so Opus builds it and each piece goes live when its tests pass?" He typed: "Keep it going. Yep." (question and answer as handed to the builder by the session that asked). The design is `docs/cq-hub/CQ-DESIGN-20261224.md` on `claude/laughing-feynman-xhfyj3`. This settles, for that design, the brief's line "Do not merge or deploy production changes without authorization." Anything outside the design still answers to the brief.

## 24 December: a big Quick Release always starts

Follows the 22 December ruling that a line names no body place. The place was what told a repeated feeling apart, so
six addresses at a hundred lines each ran out and Begin was refused. Two changes, both the team's pick and his to move.
When a pattern's own triggers are spent, the lines take the other themes' triggers from the same printed table (C3_TRIG),
and a reframe takes the other bands' frames. No new wording was written. If a run still cannot be filled without a
repeat, it is set to the largest size that can, and the screen says how many lines that is before Begin.

## 24 December: the Avatar and Ritual symbols on the Story page set those two things up

His words: "There's three buttons at the bottom, which are avatar, release, and ritual. By the way, great additions. It seems like this is a good page for us to actually set up the avatar. Set up the ritual. So if I never go to the actual ritual builder, if I click on these buttons, then CQ knows that I'm asking for the avatar stuff. And if the avatar hasn't been set up, then I'm prompted to walk through basic setup. With the avatar. Same thing with the ritual."

Built in `engine/hubsetup.js` and `ui/hubsetup.js`; `tests/hubsetup.js` holds it. The avatar is set up when both of his questions of 19 December are answered: "Who are you becoming and who are you releasing?" The ritual is set up when one is running. Team picks, open to his correction: the ritual setup asks the practice, the days and the time, takes a length when it is said, leaves the place empty and runs three weeks, as the New ritual pop-up does. Nothing is saved before a yes. A no asks again. The person's own words are shown on the card and never spoken back. "Not now" or "stop" keeps what was answered. Affirmations are not part of it until beta. Release is unchanged.

## CQ affirms a finished act, and never asks if that was it (25 December)

His words: "Not was that who you want to become. CQ should affirm. You're moving closer to who you want to become. All right, so when someone does something positive, CQ should kind of affirm that. Like, good job, you're moving closer."

The proposed question, whether that was who they want to become, is dead. It is never asked.

What ships, team picks marked: a ritual kept, a practice or challenge day, a side quest or challenge finished and a release run to its end get one short spoken line from `AFF_LINES` (`engine/affirm.js`), some in the person's own words. One per act, one per minute (pick), never twice running. After the save only. Nothing for an undo, a refused save, a release ended early, a story or a bank, or near a loss, a hurt or the safety line. No text on the CQ screen. With the voice off or not heard, the finish message on the other pages carries the line. No number moves.

## The laws are CQ's eyes, never her sermon (25 December)

His words: "You should embody the universal laws. Right? She should understand it. Intuitively, because those are the tools in which she utilizes to kind of see the person as a whole person." And: "I don't want it to be like a heavy-handed. This isn't a spiritual app per se."

`engine/lawsee.js` is keyed on the 13 laws of nature already in the knowledge base: what to notice, one question, a plain answer if the law is asked for by name. She never names a law unasked. Her guesses are never said back: an observation is spoken only when the person's own words said it. After harm or loss no law is brought, and when the repeat is how others treat them the questions that would put it on the person stay shut (team pick of the four rows).

## A heavier story is never Integrated (25 December)

Quest design, slice 1. A pattern stops forming when a feeling climbs past its range as well as when it is let go, so a release followed by a hard story awarded Integrated to a pattern that had grown.

- Found keeps the weight it was found at. Integrated wants the pattern lighter than that.
- A Found made before today has no weight. It is refused while any of its feelings sits above its own range. A hyper complex has no weight and keeps the older rule.
- A badge already given wrongly stays on the record. The only window is from 18:04 UTC on 25 December, when pattern badges went live, to this publish: a record needs a full release through the pattern and then a heavier story inside those hours. The records are on people's own devices, so they cannot be counted from here.
- Quick Release now writes the run line, so a pattern finished from Quick can be Integrated. Its card still draws no Hit or Hold.

## The Compass stands on the same ground as the Field and the Body. Ruled 25 December.

The owner asked why the three had different background colours at the same score, "when they are all derived from the same technology and number", and said yes to matching the Compass to the other two. The Compass stage takes the shared room (`envStagePaint`, `ui/envfx.js`) at the Body's full strength, and its board paints no ground of its own. The Field and the Body are unchanged. `tests/compassboard.js` B12 holds it.

## CQ offers to keep a told story (26 December)

From a fresh tester's walk. Nothing is kept without a yes, as before.

- Once a real story has gone quiet, or when they come back to the page, CQ asks once, aloud. A no is not asked again for that story.
- Small talk is left out of the Journal.
- The chips under a saved sentence read "Release pride around this." They replace rule 323's sentences in the person's voice ("I'm prideful around that."), which read as an accusation. The owner can put them back.

## The yes to a quest: now, later or no (26 December)

Quest design, slice 3. The owner's words lead: "I see something here." One question, and nothing is saved until it is answered.

- Now opens the release at the saboteur's places and waits for Begin. Later saves the quest, which shows in the ritual builder and on the quests page. No rests that saboteur a week, a month after a second no.
- It is a side quest. One runs at a time; another yes is saved for later.
- Only a release that reached the pattern counts as its day. It finishes only once the pattern stops forming.
- With no patterns left this week she asks to save it for later.

## "What should I work on?" is answered from real releases (26 December)

Quest design, slice 2. CQ names one saboteur and why, out loud. It saves nothing, starts nothing and moves no page, so a side quest stays the small branch off the road that it is.

- Every number is a release run on a copy, through the same writers a release uses, and the shared reading is put back.
- A percent only shows where the weight it was found at was saved, and only on a saboteur, never on an archetype.
- The bite is cut to the patterns left. With none left it is ground already opened, which is free.
- She asks no question yet. Nothing is there to take a yes until slice 3.
- Which saboteurs sit under each archetype is the team's draft, for the owner to correct.

## Every single badge has its picture, and every opened badge says how it is earned (26 December)

His words on the drawings: "These icons, I'm not certain what these are.
They're interesting. Root sacral seal. Solar seal, heart seal. All right,
let's run with it. Let's see what these do. The people experience it."

- Saboteurs, feelings, seals and marks wear their drawn picture: still at
  rest, one turn in the opened card when earned. Change after people use them.
- He was not sure what the seals are, so every opened badge carries one plain
  line, taken from what the engine checks. A seal: finish the challenges on
  that turn of the Compass, three parts each, listed under the line. The old
  line about teachers is gone.
- Team pick, flagged: an eighth seal, the seven together, earned when all
  seven seals read as earned. It is worked out on each read, stores nothing
  and gives no points.

## What the Compass, the Field and the Body are for (26 December)

His words, when the narrative team and the reader stand-ins were asked to review the three page pop-ups:

> "have the narrative team and our ICPs review these pop-ups. We're kind of communicating a new language to people, so we want to make sure this makes sense. Ultimately, the compass is about dysregulation, regulation, the CQ and DQ. It's about the journey of kind of like shedding the old and becoming the new. The field is about seeing the architecture of our awareness as wide as we can and to see what's running us. And then giving the tools to heal it. Through the architecture itself. And the body is a kind of physical rendition of that, where the nodes in the awareness live and how they're attached to the body. The body is about identifying where pain collects, right? Which nerves are open or closed, etc."

- The pop-up words on the three pages are written to this (`PP_PAGES`, `ui/pagepop.js`), lettered A, B, C so a pointer never reads as one of the Compass's numbered circles, with one foot line saying how the three belong together.
- The bank word left the Body and Journal pop-ups, where nobody understood it, and stands on the release's first card, where it is used.
- The rule for every other page: plain meaning first, the new word after it. What a person gets before how it works. Three marks, one press each, and each press does what its sentence says.

## A lower step is earned with a higher one; ticks and bigger pictures (26 December)

- A real record could show Seven days earned and Three days not: a mark's
  receipt stays after the days under it leave the record, and Three days is
  newer than Seven days. In each ladder (days, rituals, stories, addresses,
  embodied points) every step under an earned one now reads earned.
- An earned seal ticks each finished challenge and lists the three parts only
  where one is missing.
- The small pictures fill their circle, a quarter larger, with a thin ring.

## A find is met quietly (26 December)

From the release moment plan, "Telling is met quietly, letting go is met
fully": a shape found in a story no longer plays the win sound, and no award
card opens on a loss, the safety line or while the microphone is open.

## One saved release, one account of what changed (26 December)

Plan: "One saved release is one event: the same shape changes on the disc you
are looking at... nothing is shown that did not change in your record." The
run now raises that one event (engine/relevent.js), read from the two
readings already made either side of the write. It adds no detector and never
reads or writes CQ.

## Letting go is met on the disc (26 December)

The owner: "Yeah, like maybe like the field node gets a little smaller. The
saboteur, connections get a little bit weaker or less agitated... It's fully
tethered together." And: "I'm not trying to ask them to keep each pattern
every time a word comes up." So nothing is asked. Once the answer says
something moved CQ's own circle, same size and same place, shows only the
released places, three falling notes let them go and they leave
(ui/moment.js, read from relEventRead). Notes and one line from CQ only when
the person said something moved, and the card comes back after with its badge
and left and right results. "Nothing changed", "Heavier" and "Not sure" keep
the card and get no moment, and so do Skip and a card closed with no answer:
the flight means something moved, and nobody said so. An aimed saboteur the
engine says is gone, not only lighter, ends on its own badge picture. A press
skips it. Motion off is one still. No number is shown: the vault has no
picture yet.

## The harmonizer is clip 1C, and Play is the same instrument (26 December)

His words, after hearing the three: "For the audio, I like Harmonizer C. Wait,
why are those other two for later?" It ships now and not after the alpha. It
stands with "one system hooked up throughout", so Play on the Avatar is built
from the same voice and room.

Each note has its own left and right place, 396 and 417 on opposite sides, the
soft room, and a drift of 3 dB each way over 23 to 45 seconds. Still one steady
tone and no pulse. Built in `ui/instrument.js`.

The room adds to some held notes and takes from others, by up to 6 dB as
measured, and louder has to keep meaning more, so its gain at each note's pitch
is worked out and divided out. This overrides the 24 December "no echo" on the
held tone, and "the two ears are equally loud" for each note.

## The secret panel is never taller than SeaQ's circle (26 December)

His words: "the secret panels don't make their height any taller than 'CQ'."
Every state is capped at the black circle as drawn, read live, and sits inside
it. It closes up to fit and never cuts a word. This replaces the typed 444.

## Achievements finished on the team's picks (26 December)

His words: the Achievements card should be built, not parked. All names are drafts and the picks are the team's.
- A fetter released is one address of it finished in a release, so his 1 to 100 ladder is the address ladder: 5, 25 and 100 are added to 1, 10 and 50.
- A finished side quest has its own mark.
- A seal under way shows its three parts as three dots.
- Pleaser and People Pleaser are both in the engine. Both stay, and each card says how it differs.
- Complexes and hyper complexes already had Found and Integrated, on the saboteur rule.
- Not built, because the engine has no such state: masks released or quiet, and the four fetter depth awards.
- No badge here adds points or touches a streak or quest day.


## Tomorrow remembers a typed story (26 December, team picks)

The "Release it" card now also quotes the newest story from an earlier day, for two weeks. Never a loss, a safety line or words with no hard pattern. Not now rests it seven days, and the ritual reminder stays quiet while it is up.

## Body map and Compass cleanup: the team's picks, 26 December

His words: "those you should be building." Each pick is open to his correction.

- **Blueprint** keeps meaning the pattern a person started with. The four modes under the nine circles are headed "The four modes at the floor".
- **Mask** means the developmental mask only. The reading's unused second field of that name is gone. The glossary's "the ego is the mask your character wears" stays, as the 23 October entry kept that everyday use.
- **The Character page's mask** opens on the one carrying the most on the person's own reading. A mask they picked themselves still wins, and an unread field still opens on Child (the MX ruling, kept).
- **The richer address schema** is BODY-MAP-SPEC.md 7.1, cut to what has a source: view, number of marks, where the measurement came from. Size and depth have none and are not typed. No address moved.
- **The character node** holds coherence, expression, the shadow total and the three addresses carrying the most.

## A badge unlocked plays in the hidden panel (26 December)

The owner, typed: "Let's go ahead and keep the animations and sounds for those two panels." Gold on the left for something let go, green on the right for something done. Symbol first, then what it was, with See it and Dismiss. Team picks: only badges won in the last three days open one; a fetter is titled by its opposite word, a saboteur by its own name because the data holds no other; the line under it says only what the record shows ("done on 63 days"), in place of the mock's "You let shame go", which the record cannot prove.

- **The going down words** (team's pick). The descent's eight written templates are shown as four plain lines each: a pattern name, how it shows, what starts it, the way back. They are listed under every circle, shut until pressed, never lit from a person's reading, and no diagnosis name or referral is printed with them. The names: Being the center, Steering people, Moving before feeling, Going down and staying, Holding rigid, Swinging, Going absent, No felt brake.

## A red light brings a quest (26 December)

His words, typed: "One other thing for the secret panel on the right, if a light goes red, then that gives a new quest." "Right, and the user can accept it or save it, or like add it to the ritual queue." "Or delete it."

The team's picks, each open to his correction.

- **A light that can go red is a law's.** Archetypes have no meter (his ruling, 24 December) and a feeling's figure is weight, not a low. Red is under 4 on the law as CQ reads it, below his "four to six is oscillating". Never one that was not answered, never on an example, never during the safety stop.
- **The mark** is one short red tick in the law's own place on the rim of SeaQ's circle. The circle does not move.
- **The quest** is a side quest, "Practice Courage", offered once a law, after a release, one side quest at a time. A red light asks before a saboteur does.
- **Four answers** on every quest the right panel offers, main ones too: Start, Save, Add to ritual, Delete. This replaces Take it, Release it now and Not now on that panel. Closing the panel is still not now, and so is saying it to SeaQ.
- **Save** keeps it in a Saved list on the quest page, with no ring. A saved side quest still holds the one side place, so no new one is offered until it is started and done, or deleted.
- **Add to ritual** writes a week of the practice the law's seat calls for, through the ritual's own writer, and keeps the quest in Saved. The card's "Add to my ritual" now does the same.
- **Delete** is for good. Said aloud, SeaQ asks first.

## SeaQ rules 1 to 47: the team's picks, 27 December

Built on branches, not live. The owner reads the plain rules file before anything goes on the server.

- SeaQ asks one short question on most turns. She takes the question away only when the person asked to be heard or to stop, after a loss or the thing under everything, and on a light turn that needs none. A heavy turn keeps its pause and may still ask. This replaces "something heavy lands: say it back and wait" wherever the two disagree. Team's pick.
- After a loss she is told not to ask. If one gentle question still comes, the app leaves it, because the held exam checks ask for it. The app removes a question only while their body is moving or their list is unfinished. Team's pick.
- "Here's what I see" is held until the person has told at least three things. The check counts tellings, not whether they say the same thing. Team's pick.
- The fork, part jobs and two-sides cards ask, and never tell. Mid back has no card until he decides what it is about.
- One yes to "Do you want to create a protocol that's added to your bank?" saves the let-go line and its opposite as one release and reframe protocol on the practice record. A no saves nothing. The same pair is never saved twice. Team's pick of store.
- The picture note (pieces with level 1 to 5 and parent) is held for one talk, never shown or saved. Levels 1 to 3 must be their own words.
- From a talk, SeaQ is not told a saboteur, complex or hyper complex. A few sentences cannot support that reading. She gets the ones already on their map, through the notes.

## Body map places moved onto landmarks, and a shoulder point. 27 December

His bar for the places: "Those should be dead accurate." Every row the audit graded wrong or close moved to its own landmark. The approved figure is not redrawn: its trunk is long for a real body, so a place is set against the bone or level beside it.

Team's picks, open to change:
- A shoulder point in each arm (axillary nerve, C5 to C6). It is not a classical marma. It is fed by the brachial plexus, like the other arm points.
- How far out the paired marks stand where no page read gives a distance: the cranial nerves in the head, the pelvic plexuses, the pudendal branches, the accessory roots.
- Each arm point names its own nerve on hover, and its load still comes from the plexus those nerves leave.

Names, charge and seat are unchanged. Rows 99 and 108 stay as ruled. `tests/movedplaces.js` holds each moved row.

## The release speed: what reads 1 is the old 0.8 (27 December)

His words: "set the release speed to, like, 0.8 and treat that point 0.8 as our 1... slowing down the release and the reframe just a bit... So it may add a bit more time, but that's okay." Release and reframe both run at 0.8 of the old pace when the control reads 1; 1.25 is the old 1. The control still reads 1 as normal. Nothing runs under half speed, and a morning keeps its own pace. `REL_BASE` and `relReal` in `ui/release.js`. A hundred patterns now read 12.5 minutes.

## No release offer while SeaQ is pulling threads, 27 December

Seen live: a fear, then the charged word under it, and the app answered with its own "Release it?" in place of
going deeper. While SeaQ is writing the talk (the model is ready and they said yes to it), the app holds that offer
until they have said yes to her picture check. Asking for a release still works at any point. Team's pick: with no
model, the offer runs as before.

## Billing cards: one left edge, Your plan, Tier 1 2 3. 28 December

His words on the live Billing page: "I kind of like this design, but I think the left justify the saboteurs, where it says you are on this, change it to your plan or current plan. Change move to tier 1, move to tier 2, etc. to just tier 1, tier 2, tier 3."

Done in `atuned_src/ui/plans.js`: the Adds label and every list start on one left edge in every card; "You are on this" reads "Your plan"; the three buttons and the card headers read Tier 1, Tier 2, Tier 3, and each button is still named "Move to Tier N" for a screen reader. Checkout is unchanged. The plan names elsewhere in the product are unchanged.

## A hurt is asked about before it is read. Ruled 28 December.

The owner: SeaQ reads sides (left is inside, right is what you do) and, when a hurt was not a physical injury, it is likely body and nerves carrying something, so find how much responsibility the person feels they are over-doing and tease out the stories. Built: the traps and the upper back have a reading (team wording). SeaQ first asks whether something happened to it. A yes means no reading. A no brings one side question, as a thing to check. The written reply is aimed the same way by the turn's hint (`painHint`, `engine/painmap.js`).

## The energy body button is removed, 28 December

His words: "can you get rid of that energy body? Button? I don't think it's working here. I need to figure out how I want to express this. I may not want to anymore." The switch is gone from the Avatar, the row is not offered as a lock or a paid view, and a saved setting no longer draws it. The drawing code stays until he says how, or whether, to show it.

## Avatar left menu and the Becoming and Releasing marks, 28 December

His words: the signal test, observer test and Refine CQ "all summon CQ. So those look like they should be on one line"; Avatar and Boundary switch the page, so they sit on top. Becoming is a crown with a flame up, Releasing a triangle pointing down with a flame down, and after the richer draft: "too obnoxious. Simplify." Line marks, one small flame each. On the Body page "Nerve paths" reads "Nerves".

## Free and one paid plan at $19. Ruled 28 December.

OVERRIDDEN in part, 29 December, by "Three price cards": the switch is on, and the free plan is named Tier 0.

He typed yes to: free, plus one paid plan at $19 a month. OVERRIDDEN by it: the four tier ladder of 1 October (12, 29, 59, 99) and layers that open tier by tier.

- **The paid plan.** 400 new patterns a month, 240 minutes of talking, every layer of the reading. The energy body is not advertised: its button was removed the same day.
- **Practitioner.** $99, shown as "opens soon".
- **Refunds.** No change: seven days.
- **Packs, his words, typed:** extra pattern packs of 100, 200, 400, 800 or a 1200 "mega" pack, and themed packs of about 200 (creative expression, artistic expression, leadership) that tailor releases to that theme. Recorded; no pack checkout yet and no pack is shown.
- **Pack prices, PROPOSED by the team, not ruled and shown nowhere:** 100 for $9, 200 for $15, 400 for $25, 800 for $45, 1200 for $65. Raised 29 December, his words: "I think we should raise the prices." Every pack now costs more per pattern than the $19 plan.
- **Talking time packs.** He also typed that people should be able to buy packs for more talking time. **PROPOSED, not shown or sold:** 60 minutes for $9, 200 minutes for $25 (raised the same day).
- **Not live yet.** Checkout charges the Stripe price, so no screen says $19 or 240 minutes until the server and Stripe do. The order: server takes the $19 price as tier one and keeps the old $12 price named; then the Stripe price; then `PLAN_ONE_PLAN` in `engine/plan.js`. `TASKS.md` PAY19.

## Extra packs are sold by talking time. Ruled 29 December.

He typed: "So let's do it by time packs. That makes way more sense." Team reading: extra packs are sold by talking time, pattern count packs are parked, themed packs stay. OVERRIDDEN by it: the pattern packs of 28 December. No pack is built or shown, and the time pack prices are still only proposed. His marketing note is in `marketing/LINES.md` section 7.

The same day he typed "Yes." to "Should I change and publish the server for the $19 plan, and fix that line on the prices page?" The server is published and still sells 12, 29 and 59: selling 19 waits for his Stripe price, then one switch on the server turned together with `PLAN_ONE_PLAN`. Talking time is counted now: 240 minutes a month on a paid plan, 30 on free (30 is the team's pick).

## Three price cards: Tier 0, Tier 1, Practitioner. Ruled 29 December.

Asked "Want me to switch on the $19 plan for new customers, on the server and on atuned.world?", he typed: "Yeah, let's get rid of the other prices, and we probably need to create a new price card for people who want to buy. So we've got tier zero, tier one, and practitioner."

OVERRIDDEN by it: the four tier ladder (12, 29, 59, 99) on every screen, and layers that open tier by tier.

- **Cards.** Tier 0, $0: 100 patterns then 10 a week, 30 minutes of talking a month, your own reading. Tier 1, $19: 400 new patterns a month, 240 minutes of talking a month, every layer. Practitioner, $99: opens soon, no buy button.
- **Somebody already paying.** Keeps their plan and sees their own price. Both $12 and $19 are Tier 1, so the card reads the price off what the server says was taken this month; when it cannot tell, it says the price is on Manage billing.
- **One release.** `PLAN_ONE_PLAN` in the app and `STRIPE_ONE_PLAN` on the server are turned together.
- **Team's picks.** The line lists, "Opens soon", and a "Take quiz" button on the website's Tier 0 card. Refunds unchanged.

## A store, under the profile menu, off until asked for. Ruled 29 December.

His words: "so we probably need to set up a store." "under the user menu just for now. I don't know where I want to put it." "Like the practitioner mode, so you can turn it on and off."

Built on practitioner mode's pattern (`ui/store.js`): a "Store mode" switch in the profile menu, a device setting, off by default, and a "Store" row under it only while on. The row opens a square pop-up holding the same three price cards Billing draws, from the same function. Billing works with the store off. More talking time and themed packs have no ruled price, so nothing but the plans is for sale. Team's pick: the switch reads "Store mode", as its neighbor reads "Practitioner mode", so the switch and the row are not two rows with one name.

## The quiz start says nothing about the browser, and no screen scrolls. 29 December

His words: "If you speak, your browser may send the sound to the company that
makes it. We keep only your number. Let's get rid of that." and "There's a
bottom. I shouldn't be able to scroll down." The line is off the quiz. The same
fact still stands in the FAQ and on the privacy page. Refine CQ keeps its own
sentence, which he did not name. Every quiz screen is one screen high, and the
links to the other pages stand at the foot of the first screen only.
Same day: "It doesn't hear never and always." The words at the two ends of the
dial are now heard as zero and ten, in the quiz and in Refine CQ. And "it's just
repeating. That's a bad thing.": "Just the number is fine" stands as text and is
never spoken over a person who is thinking out loud. "It doesn't always take the
numbers": a sentence that ends on one clear number counts as the answer.

## The hello goes by the time of day (31 December)

His words: "have multiple greetings by time of day as well." Replaces the single opener "Hey, {name}. What's going on?" of 19 December. Three lines each for morning (5 to 11), afternoon (12 to 16), evening (17 to 21) and late (22 to 4), by the person's own clock. One line a visit, never the same one two visits running. The first arrival welcome, the name question and a thread offer still come first. The lines are in `engine/cqhello.js`.

## The quick release gets ten presets, with a library behind them. Ruled 31 December.

His words: "The quick release page has top 10 presets on that page. And we'll have a preset library. And the preset library is all of my limiting beliefs, the prior conditions that are just organized."

- **Ten presets on the quick release page.** Press one and it goes in as the thing to let go of. The person can change the words before they start.
- **A library behind them,** built only from his own lists of limiting beliefs, organized so a person can find theirs. Nothing in it is written by the team and passed off as his.
- **Backlog, first in the beta.** It pulls nobody off the alpha work unless he calls it one the alpha cannot open without.
- **The team's pick, open to his correction:** the library is organized by what the belief is about (worth, safety, control, love, work, being alone), in words a person would look for, with the place in the body behind each one. A preset uses the same release and the same count as one a person types.
- **What it fills in and what it launches, and it has to be smooth.** His words: "Yeah, and what it fills in and what it launches. And it needs to be smooth." The path, the team's pick: press a preset and its words glide into the box, with the count already set to the last one used. Start lights up. One more press and the release begins, with no second page and no loading. A preset picked in the library closes the library and lands in the same place. The person can change the words or the count before Start.
- **The right release behind each one.** A belief goes to the normal release. A thing a person can't stop goes to the release that climbs down through the five words. The person never has to know which.
- **Every preset is a button with a short plain name.** His example: "click a button like Fear of the Dark". The button carries the name, and the box gets the full belief behind it: "Fear of the dark" fills in "I'm not safe in the dark". Fears sit in the library beside the beliefs.
- **The person can add their own part.** His words: "And they can add an additional subjective information that they want." After a preset fills the field, the cursor waits at the end of it, so they can type or say what is theirs about it: "I'm not safe in the dark, since the house I grew up in". It is never required. What they add goes into the release lines, so the release is about them and not about the button. It is kept only the way a typed release is kept today.
- **Library is navigation, not a preset.** His words: "The library doesn't seem like it belongs there. It seems like it would be navigation for quick release." It moves out of the buttons to the top of the quick release, as a switch: Top picks or Library.
- **The buttons are wide, words inside, three across.** His words: "I want them horizontal with the words inside of it. And have them stacked, maybe 3 side by side."
- **What happens after a release, the team's pick, open to his correction.** He asked: "What if a person has run through a few of these? Do these disappear off their board? Does something new come on?" A released one is marked done for the rest of that day. On the next visit it steps aside and a new one takes its place, first from the person's own stories, then from the library. It stays in the library with its done mark. If the same thing shows up in a later story, it comes back to the board and says it came back.
- **Another set on one press, the team's pick.** He asked: "Is there a way for me to just recycle and have another top 10 pop up?" One small control beside the switch turns the board over to the next set. Nothing is lost, and going round the whole library brings the first set back. A habit I can't stop gets a new symbol, because its circling arrow now belongs to this.
- **Twelve on the board, the team's pick.** With Library gone, ten leaves one button alone in the last row. Twelve makes four even rows of three. The two added are from his own lists: Fear of failing, and All on me.

## 1 January 2027: the centre circle sits inside the red chakra ring, and a stopped microphone stays stopped

His words: "Do you notice how the circle is on top of the red chakras? ... now it just looks like a bug. I want it to be slightly smaller than the chakras." SeaQ's centre outline stood at 0.209 of the radius over the root ring at 0.2. It stands at 0.16 and a beat cannot carry it past the ring (`ui/srcface.js`).

Found while testing it, and already live: a microphone told to stop could be started again by the page's own question about clean sound (`stOverOpen`, `ui/talkover.js`), so the button said off while it listened. A recogniser told to stop is not asked. `tests/storycq.js` B19 holds it.

## 1 January 2027: the side cards, and who builds them

His words: "Build the card". The two panels beside SeaQ on the Story page become cards, before Monday, over the fixes only rule.

- **The front is an eye and nothing else.** A white hollow with a ball in it, gold on the left for one true thing about the person, green on the right for something to do. The ball is "almost like a glass gold". No words, no black, no gray, the line round the card 10% lighter.
- **The light follows the pointer.** Each eye blinks in its own time: "each one has its own life". They stop while SeaQ talks or listens.
- **The card turns over** and the words are on the back. Closing heals it to blank and means not now. Saving leaves the ball behind as a small bead.
- **Overrides:** 25 December's "no hint" and 26 December's one panel at a time. Both cards may stand at once; one is turned over at a time. Nothing waiting, no card. The team's pick: the coloured ring round SeaQ goes for these two, and phones keep the panel they have until after the alpha.
- **Three agents at most.** His words: "I don't think we need more than 3 agents going at a time."

## 1 January 2027: SeaQ's hello starts at once

He waited two to three seconds after Talk. A hello with the person's name in it was drawn with the name and looked up with it, so the kept sound was never found. The sound has no name in it, so it is kept and found without one, and it is asked for when the pointer reaches SeaQ. `tests/hellofast.js` holds it.

## 1 January 2027: what SeaQ is

His words: "I want CQ to operate as a companion guide and best friend, not as a robot, I don't want it to get stuck on lines", "it has its boundary within a tune, that it knows everything within a tune", and "Above all else, it needs to sound natural. It needs to sound human".

- **After a first talk a person should feel both:** "It really sees me" and "I know what to do next". Asked which one, he said: "Both."
- **Quality first, and no slower.** "What's the maximum quality?", then "I don't want it slower." A quick talker answers, and a closer listener reads beside the talk.
- **Stories go without the person attached.** "We can still say, your story is sent without your user identification." One plain line, asked once, Okay or Not now.
- **Rituals and releases follow the story and the avatar.** "It should be identifying if that's part of a person's avatar journey, and then weight those things appropriately."
- **Online for his account first.** "I don't want a second step... Just put it up online."

## 1 January 2027: names a person gets at once

His words: "The new names are much better", and of his own older names, "they need to go through the same pass, just like a grounding pass." Of the first draft he said: "those are better titles. I can go with that."

- **The sixteen have their own opposites:** Entitled and Grateful, Never Enough and Enough, Rescuer and Ally, Hijacked and At the Wheel, Fixated and Flexible, Raw Nerve and Steady, One-Upper and Team Player, Rival and Fan, Seducer and True Partner, Heartbroken and Open-Hearted, Indispensable and Loved Anyway, Spin Doctor and Straight Shooter, God Wrestler and Peacemaker, Lost Soul and Found, Untethered and Connected, Uprooted and Rooted.
- **Four of the older names change:** Doubt Of God is On My Own, Stage Performing is Always On, False Humility is Fishing For Praise, Overanalysis is Stuck In My Head.
- **The rest come to him as one list** before any of them changes. The plain ones stay: "Sad is sad, angry is angry."

## 1 January 2027: the Compass has to say what it is for

His words: "what am I actually trying to say with the compass here? That's what's missing."

- **The left side** becomes nested groups with a colour for each, and what a person can reach now opens now.
- **The right side** becomes the person's mission: "this is the challenge... Should you take this challenge?" It says plainly what is going on. The third line of small text goes, and so do "station" and "opens at CQ 72".
- **The map is tied to the rest:** quests, meditative journeys, rituals, releases and the one true thing.
- **Aesthetic Beauty** is "organizing one's life, clearing the clutter". **Compassion** is "equal compassion towards self and other".

## 1 January 2027: one clean stream

His words: "The things that are part of the software need to be reconciled into like one stream... then we can lock that stream down and then branch it for our post alpha." Every kind of file gets one home, and his library files go in a `libs` folder. The team's pick on time, since he left it to them: a safe copy and the lock before the alpha opens, and the big tidy the week after.

## Tier 1 is $19.99, and people can buy energy packs. Ruled 2 January.

He typed: "Yeah, man, tier 1 is $19.99. They can buy energy packs." It answers the price card, which led with the alpha's 13.99. Tier 1 is shown as $19.99, with 30% off for alpha said as a thank you for the first year, ruled 1 January. Energy packs are the name for the extra talking time packs he chose on 29 December. Team pick, open to his correction: an energy pack adds talking minutes, is bought once, and does not run out at the end of the month. The prices are still the proposed ones, 60 minutes for $9 and 200 minutes for $25. Nothing is shown or sold until the checkout for it works.

The same message, on complexes in the center column of the Body: "For the body, this looks cool." Kept as built.
