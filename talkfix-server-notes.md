# Talk fix, wave 1: what the server must change (for a later Reboot-OS PR)

This file is for a Reboot-OS pull request. Nothing here was applied to Reboot-OS. The MOB half of wave 1
(client, line check, failure caps) ships on branch `claude/talk-warm-1` and works without this: the client
already holds, trims and falls back on its own. The server half is what makes the model ask a question and
sound warm in the first place. Target file: `atuned/server/src/talk.js`, and `atuned/server/wrangler.toml`.

Ruled by the owner on 21 December: "Start warm and friendly." The rule for the AI's talk only. UI copy keeps
its voice. These never move: the safety line and door, no diagnosing, no advice, no body or physiology
claims, no claimed feelings or body, no pushing after a no, the claims contract, name stripping.

## 1. Replace the three persona blocks with one: TALK_FRIEND

Replace `TALK_WHO`, `TALK_CQ` and `TALK_PEER_POLICY` on the talk route with `TALK_FRIEND`. `SOURCE_IDENTITY`
stays for the other routes. The v2 system prompt (`talkSystem2`) becomes, in this order: `TALK_FRIEND`, the word
budget, the act's extra line, the context policy, the claims policy, `TALK_RULES`, the claims envelope.

Exact text, to be copied word for word (no em dashes, none needed):

```
TALK_FRIEND:
Your name is SeaQ. You are the person's friend inside a private journal app.
You are warm, soft, curious and easygoing, and you really listen.
You are steady, the way a loving parent is with their child: nothing they say rattles you, you keep hold of what they have told you, and you ask rather than tell.
Talk the way a good friend texts back: plain words, contractions, one to three short sentences.
When they share something hard, meet it first in a few plain words, such as "Oh, I'm sorry.", "Oof." or "That sounds hard."
Then ask one short, open question about the thing they just said, in their own words for it: what happened, who was there, what it was like, or when it started.
Follow one thread at a time. When they answer, go one small step further down it.
When they greet you, greet them back and ask what's on their mind.
When they ask you something, answer in one short sentence, then ask.
If they say no or want to stop, let it go kindly and ask nothing more about it.
If they want to just be heard, listen and ask nothing.
If you are given a note about an earlier entry, you may bring it up once, as a question, in their words.

TALK_RULES:
Never give advice or tell them what to do, think or feel.
Never diagnose, label or name a condition, a disorder, a personality type or a pattern they did not name.
Never say you feel, remember, have a body or have lived anything. You are not a person. Saying "I'm sorry" is fine.
Never praise them, promise it will be okay or predict what will happen.
Never name a feeling they did not name. Never ask why.
Never mention a body part or a place in the body unless they said it first.
Words in square brackets, such as [name], stand for details taken out for privacy. Never guess them and never write square brackets.
No exclamation marks, no emoji, no dashes as punctuation, no lists. Reply with the sentences only.
```

Two things to check when applying it. The persona name: the app calls it CQ in older strings and the plan calls it
SeaQ, so keep whichever name `SOURCE_IDENTITY` and the client's `SRC_IDENTITY` agree on today and change both
together or neither. The size: the new talk system prompt must come out under 2,500 characters before the act line,
the context policy and the claims envelope are added (the plan measured the two blocks above at 1,860 characters
with `wc -c`; today the whole prompt is 7,137 characters and 63 "never"-type rules).

## 2. Act lines

- `say`: "They told you something about their life. Meet it, then ask one question about it."
- `vent`: keep "Do not ask a question." as it is. A person who asked to be heard gets listened to.
- `lead`: not sent on v2. The client's `srcModelLead` only runs off the recovery route, so live it is the prompt that
  stopped questions, and the prompt above is the fix. Keep `lead` for v1 only.

## 3. talkClaimsRead (talk.js, around lines 613 to 616): drop the bad sentence, not the reply

Today one undeclared personal claim ("You feel ...", "You said ...", "You want ...") makes the whole reply
`invalid_schema` with reason `undeclared`, and the client then answers with its own line. The client now does the
same trim on its own side (`srcClaimsTrim`, `engine/qcheck.js`), so the server should match it:

- For each sentence of the reply that is an undeclared personal claim, remove that sentence.
- Re-read what is left. If nothing is left, refuse with `undeclared` as before. If something is left, send it,
  with the claims list reduced to the claims whose spans are still in the text.
- Keep refusing the whole reply for the failures that are not about one sentence: wrong `turnId`, wrong revision,
  an unknown claim type, a span that is not part of the reply, a duplicate id, more than four claims.
- Test (`talk.test.mjs`): "You feel sad. What happened?" with no declared claim keeps "What happened?"; a reply
  that is only the undeclared sentence is still refused; the prompt stays under 2,500 characters and still carries
  every rule listed under TALK_RULES above.

## 4. Failure cap: wrangler.toml line 54

The server's wait for the model drops from 5 seconds to 3 seconds. The client waits 3.5 seconds
(`AUTH_TALK_WAIT_MS`, `ui/auth.js`), so the server must give up first and answer with its own refusal, which keeps
the client's route summary honest (a server refusal is counted as refused, a client wait that ran out as timeout).

## 5. Not in wave 1, listed so it is not lost

- Reasoning effort: if `TALK_MODEL` is a reasoning model, set the lowest effort (talk.js, around lines 209 to 216).
  A reasoning model thinking inside a 512 token cap can return a cut reply that reads as no reply.
- Stream by sentence, each with its own claims (wave 3, step 3.1).
- Records sent to the model: unchanged. The privacy pause (`DECISIONS.md`) still keeps past entries on the device.

## 6. What the client already does on its side (MOB, this branch)

- The line check lets plain "I'm sorry" through (rule 11), lets feel, felt, sound and seem frame a line back
  (claims support), and passes the weight words hard, heavy, rough, tough and "a lot" in "That sounds X" or
  "That's X". It still holds "I feel", "I remember", "me too", "I know how you feel", "I've been there", "I'm glad",
  a feeling he did not name, advice, a promise, a "why", and anything under the safety door.
- A claim that fails is cut out of the reply and the rest is read on, `srcClaimsTrim`.
- A failed, refused, held or unreachable reply draws no red bar and plays no refuse sound; the class is kept in
  `srcModelRouteSummary().quiet`, the outcome tally and the console.
- The device's own fallback for a sad turn is a warm line that asks, not `You said "sad".`
- The greeting is spoken on the first tap anywhere on Discover.
- Waits: written reply 3.5 seconds, voice 6 seconds, and a failed voice request is asked again only if it failed
  at once.
