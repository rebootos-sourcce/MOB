# Talk time inside today's money

22 December. All minutes and dollars are **estimates**. Limits read from server commit `fc97003b`; dashboard overrides not visible.

Assumed: 750 characters a spoken minute, 150 a reply (12 seconds), voice at 1.5 cents a spoken minute (**unverified**).

## 1. Plain answer

**Every tier gets the same.** Talk limits ignore the plan. Release narration shares the voice limit.

| Per person | Limit | Works out to |
|---|---|---|
| Voice, daily | 20,000 characters | / 750 = **27 minutes of CQ**, 133 replies |
| Replies, monthly | 1,200 per device | / 31 = **38 exchanges a day**, 7.7 minutes of CQ |

Used every day, replies run out first: about 19 minutes of two-way talk, if CQ speaks 40%.

**At the limit**
- **Voice:** CQ goes silent. The words stay, with "The voice has reached today's limit." Resets at midnight UTC.
- **Replies:** a notice appears, then CQ speaks stock lines in the same voice until the 1st.

**Most it can cost, 31 days**

| | Arithmetic | Month |
|---|---|---|
| Voice, everyone | 300,000 / 750 = 400 min x $0.015 = $6 a day | **$186** |
| Text, old limit | 20,000 x $0.0005 | $10 |
| Text, new limit | 60,000 x $0.0005 | $30 |

Text price assumes a small model; we could not see which is set.

**Did the raise matter?** About $20 of text. The voice ceiling did not move, but 20,000 replies speak about $60 of voice and 60,000 about $180. Same maximum, easier to reach.

**Two catches**
- Limits count characters; the bill likely follows minutes. At a slower 600 a minute, $186 becomes $233.
- 15 people using their full 20,000 silence everyone.

## 2. Alexa feel, same money

Each row adds to the one above.

| Change | Characters a reply | CQ's share | Talk from 3 CQ minutes | Daily talk, 38 replies |
|---|---|---|---|---|
| Today | 150 | 40% | 7.5 min | 19 min |
| Short unless asked | 90 | 25% | 12 min | 18 min |
| Saved clips for "yeah", hellos, repeats | 80 | 22% | 14 min | 18 min |
| No read-backs | 75 | 20% | 15 min | 19 min |
| Silent text mode | 0 | 0% | no voice used | 38 exchanges |

- **The person talks, CQ listens.** That is the trick.
- Pause by waiting: silence is free. Pauses inside the audio cost.
- Clips are partly built: the browser keeps "yeah" and fixed lines.
- Short replies make the monthly reply limit the wall.

**Daily minutes by tier**

| Tier | CQ speaks | Characters | Two-way talk | Replies |
|---|---|---|---|---|
| Free | 3 min | 2,250 | 15 min | 30 |
| One | 6 min | 4,500 | 30 min | 60 |
| Two | 10 min | 7,500 | 50 min | 100 |
| Three, Practitioner | 15 min | 11,250 | 75 min | 150 |

- A full day: 60 free, 15 tier one, 7 tier two, 4 tier three = 400 minutes. Beyond that, the shared ceiling still stops everyone, so the bill holds.
- Paid tiers need higher personal reply limits; the 60,000 total stays.
- Release needs its own share, or a run eats the talk.

## 3. Your own account

- **`OWNER_ACCOUNT_IDS` will not lift your limits yet.** It only marks you as owner and opens test switches. We need a small server change first. Then you add your account id in Cloudflare: `atuned-api` Worker, Settings, Variables.
- **A possible cause of the robotic feel, not confirmed.** If you passed 300 replies this month, your browser stored "zero left" until 1 January. Raising the limit does not clear it, so you still hear stock lines. **Our bug to fix.**

**How to tell**
- You see "This month's written replies are used up", but Full route in the Talk test panel works: the browser is stuck.
- In the browser's Network tab, 429 on `/v2/talk/reply` is the reply limit; 429 on a `voice` address is the voice limit. No talk request at all fits a stuck browser.
- `Server-Timing` shows speed, not limits.

## 4. Recommendation

1. **Keep as is.** Up to $186 of voice. A few heavy users can silence everyone.
2. **Lower the voice total to 200,000.** 267 minutes a day, about $124 a month.
3. **Our pick: minutes by tier, short replies, same 300,000 total.** More talk, no higher maximum.

Fix the stuck browser first.

**Only you decide:** the most voice may cost in a month. Our pick is today's ceiling, about $186.
