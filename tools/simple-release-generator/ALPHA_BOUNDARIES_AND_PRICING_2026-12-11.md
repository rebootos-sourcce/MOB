# Alpha boundaries, pricing and user journey — owner decisions (2026-12-11)

Owner (Lance) decided these directly on 2026-12-11. This is the A5 "runtime mode / auth / consent /
retention / billing boundaries" record and the pricing proposal that goes with it. Pricing is a
**proposal for owner approval** (he asked for a scheme aligned with Atüned); everything else here is
a decision already made. The unit throughout is a **pattern** = one generated release practice (one
story → the 200-line release + reframe).

## 1. Runtime mode
- **Offline = text mode only.** The deterministic engine runs offline (and powers the static
  Cloudflare Pages build). That path needs no server and no AI.
- **Voice (Marin) is an online-only layer.** Marin narration needs the OpenAI backend
  (`gpt-4o-mini-tts`, `OPENAI_API_KEY`), so it does not work offline. Offline users get text;
  voice requires connectivity and the deployed keyed backend.

## 2. Accounts + paywall
- **Account required** (email + password; the Atüned server already does PBKDF2 + tokens).
- **Stripe paywall** with a real **user journey** from acquisition through value to upgrade.
- Plan is **derived server-side** from the account's entitlement (never set by the client), the same
  discipline as the Atüned server's billing.

## 3. Pricing proposal (aligned with Atüned)
Atüned's own ladder is **$12 / $29 / $59 / $99 per month** (growth / power / super / practitioner).
The release generator is one focused tool, so it sits at Atüned's **entry** price and never
undercuts the flagship.

### Subscription — two tiers
| Tier | Patterns / month | Voice (Marin) | Price | Alignment |
|---|---|---|---|---|
| **Tier 0 — Free** | 20 | text only | **$0** | acquisition / hook |
| **Tier 1 — Universal** | 400 | included | **$12 / month** | = Atüned Growth entry; annual ≈ **$120/yr** (2 months free) |

"Universal" = everyone on the paid plan gets the same 400/month; one paid tier, no ladder to reason about.

### Pattern packs — one-time top-ups ("heal quicker")
Consumable boosters that stack on top of the monthly allotment when a person burns through it. They
do not expire. Priced as premium overflow so the **subscription stays the best value** (a pack's
per-pattern price is always above the subscription's $0.030/pattern):

| Pack | Price | Per pattern |
|---|---|---|
| +100 | **$5** | $0.050 |
| +200 | **$9** | $0.045 |
| +400 | **$16** | $0.040 |
| +800 | **$28** | $0.035 |

Rationale: subscription is the cheapest way to get patterns; packs are for the person who is moving
fast and wants more now. Bigger packs give a volume discount but never dip below the sub rate, so
packs grow revenue without cannibalizing subscriptions or Atüned's higher tiers. **All prices are a
proposal — owner to confirm or tweak.**

## 4. Alpha scope
- **100 patterns per person**, free, to exercise the whole journey.
- **Paywall built and wired, but in Stripe test mode — no live charges during alpha.**
- **Voice capped at 20,000 characters per person per day** (bounds the OpenAI bill).

## 5. History
- A person keeps a **history of their input patterns, organized by emotion.** Saved per account.

## 6. Anti-forwarding (don't let people pass it to a friend)
- Account-gated: generated content lives behind login and is tied to the account; no anonymous
  share-through.
- Entitlement checked server-side per account (as Atüned does), so a copied link or file grants
  nothing without the account's plan.
- No bulk export and no one-click "send to a friend"; the existing no-auto-clipboard / no-autosave
  discipline stays.
- **Web first to finish all systems, then native iOS / Android.** Store-gated, device-bound native
  apps are the real anti-piracy step; web-first lets us complete accounts, paywall, history and
  voice before packaging.

## 7. Review posture for alpha (owner's explicit choice)
- **No independent reviewers for alpha. The owner reviews everything himself.** The goal is to stand
  the product up and get it to market, then adjust on real feedback.
- Honest consequence for the ledger: the gate items that require *independence* — A4 "independently
  scored by people", A5 "independent security/privacy review signed", A6 "handoff approved" —
  **remain open by definition** and are **deferred to post-launch**, not marked done. The alpha
  ships on owner review as an accepted, recorded decision; it does not claim independent sign-off it
  did not get. (Owner review still closes the owner-facing items: A2, A3, A7 screen/output review.)

## 8. Divine Affirmation generator (C05)
- **Parked.** Owner will give his tweaks after he sees the entire application. No canon change until
  then; the seven existing openings stay as-is and unverified.

## 9. User journey (acquisition → value → upgrade)
1. **Acquire** — funnel / landing: "name the pattern you want to release."
2. **Sign up** — free account (email + password).
3. **Free tier** — 20 patterns / month, text mode (works offline).
4. **Value moment** — type a pattern → the full 200-line release + reframe; on Tier 1, the **Marin
   audiobook** to follow and meditate to.
5. **History** — every pattern saved, organized by emotion.
6. **Hit the cap** — paywall: subscribe to **Tier 1 (400/mo, $12, voice included)**, or buy a pack.
7. **Move fast** — burn through 400 → buy a **pack** (+100/200/400/800) to heal quicker.
8. **Retain** — history, audiobook, ongoing practice bring them back.

## What needs owner sign-off to close A5 "boundaries approved"
Approve or tweak: Tier 1 at **$12/mo**, the four pack prices (**$5 / $9 / $16 / $28**), free tier at
**20/month**, and the **20,000 char/day** voice cap. Once confirmed, this doc is the approved
boundaries record.
