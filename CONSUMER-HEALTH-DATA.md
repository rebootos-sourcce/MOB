# Consumer health data

Last changed 25 December 2026.

## 1. Who this is from, and what it covers

Tula Unified LLC makes Atüned, at 1634 West 39th Place, Los Angeles, California 90062, United States. Contact: hello@atuned.world.

People who live in Washington or Nevada have extra rights over their consumer health data, under Washington's My Health My Data Act and Nevada's consumer health data law. Consumer health data means information that can say something about a person's body or mind, now, before or later.

The [Privacy](privacy.html) page covers everything else.

## 2. What we collect, and why

Most of what you enter never reaches us. Your profile fields, stories, answers and readings stay on your device, except for the text you send through features described below, or your whole record if you turn on Keep my record on my account. Text can contain identifying details.

This is what can reach us, or pass through our server:

| What | Why |
|---|---|
| The topic you pick on a first visit, such as anxiety, grief or pain | To join your first visit, and the free patterns that come with it, to your account if you make one |
| A mark when you finish the opening, finish your first release, or answer What changed. Never what you answered. | The same |
| If you turn on Keep my record on my account, under Settings, Account: a copy of your stories, answers, readings, snapshots, imprints, releases, practices, avatar, purpose and birth details. Never the name you enter. | So your record opens on any device you log in on. Off until you turn it on; turning it off removes the copy. |
| The story you press Release on, while signed in, with the names of the body places and patterns you picked | So a model can write the release from it. Our server passes it to OpenAI and keeps neither the story nor the release. Nothing is sent from a worked example or when you are signed out. |
| The lines requested for AI narration in a release, which may name your patterns. Audiobook mode may request the next line in advance. | To say the line out loud. Our server passes the text, voice and speaking instructions to OpenAI; the speech route does not store the text or a shared audio cache. |
| Once a day while you are signed in, and again after a new story or a release: your record, stories included, without your surname, your email or your birth date, time or place. | To write your daily reading. Our server passes it to OpenAI and keeps none of it. Turn off Write my daily reading with AI, under Settings, Privacy, and nothing is sent. |
| If you connect with a practitioner and say yes: a summary of your reading, worked out on your device, naming your coherence figure, your tier, and which addresses in the body are loaded and heaviest. Body, which lists those addresses, and Field, which lists the patterns you work on, your practice days and your rituals, only if you switch them on. Never your stories or your name. | So the practitioner you chose can see where you are. Nothing is sent until you say yes, and you can switch Body and Field off or end the connection at any time. |
| What you write when you send a comment, a question or a report from Help, if it says something about your health | So our team can read it. It goes to a channel on our Discord server, and anyone who can read that channel can read it. |

We use it for those reasons and nothing else. We do not use it to train any AI model, which is a program that learns from text.

## 3. Where it comes from

From you, and only from you. We buy none, and collect none from anyone else.

## 4. Who gets it

We do not sell consumer health data. We do not give it to any other company for its own use, and we have no affiliates.

These companies handle it for us, and only to run Atüned:

- **Cloudflare** runs our server, so everything above passes through it, holds the sealed copy of your record if you turn on Keep my record on my account, and holds the sealed practitioner summary while a connection is live.
- **Supabase** holds the topic and the marks from your first visit.
- **OpenAI** receives the requested narration text, voice and speaking instructions, and what you say or type to SeaQ in Talk, with names, places, email addresses, long numbers and key shapes taken out first, so it can write her reply, the story you press Release on, so it can write your release, and your record, stories included, so it can write your daily reading. When it writes her reply it may also point out one thing you said that sounded heavy, in your own words, so SeaQ can ask if you want to keep that story. Nothing is kept from that unless you say yes. Up to three things you asked SeaQ to remember may go with a turn, only when what you say brings them up. It does not receive your account ID, email, browser code or IP address as separate fields. Text may itself contain identifying details. Its published API data controls describe no training by default and up to 30 days of abuse-monitoring retention, subject to exceptions. See [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data).
- **Discord** holds what you send from Help, in a channel on our Discord server, and anyone who can read that channel can read it.

The practitioner you connect with is not a company of ours and not an affiliate. They are a person you chose, who types their own name for you to read, and we do not check it. They read only what you switched on, for as long as the connection lasts.

If you speak in the app, your browser's maker turns the sound into text. Chrome sends it to Google and Edge sends it to Microsoft. While you talk with SeaQ out loud, the sound also goes through our server to ElevenLabs, which turns it into text. We do not keep the sound. You can turn that off under Settings, Privacy.

## 5. Your choice

A practitioner sees nothing until you press yes on their connection. Body and Field start off, and you can switch each off again at any time, which deletes that part. Ending the connection deletes the summary.

The opening says what it sends before you pick a topic. Picking a topic is your choice. Press Not now and no topic is sent. Turn Voice off in the release panel to stop new Release narration requests. Choosing Audiobook enables Voice. Turning it off cannot recall text that was already sent. Keep my record on my account, under Settings, Account, is off until you turn it on; turning it off removes the copy on our server.

## 6. Your rights

You may:

- ask whether we hold your consumer health data, and get a copy of it
- get the list of companies that got it. The list is in section 4.
- take back a yes you gave
- have it deleted

**Deleting.** Settings, Account, Delete this account ends every practitioner connection and deletes the summaries stored for them, deletes your first visit at Supabase, your synced record copy if Keep my record on my account was on, along with the account. If you never made an account, your first visit sits under a random code and nothing that names you, so we cannot tell which one is yours.

## 7. How to use a right, and how to appeal

Write to hello@atuned.world. We may ask you to show the account is yours, so we never hand your data to someone else. We answer within 45 days. If we need longer, we tell you why, and take at most 45 days more.

If we say no, you may appeal. Write to hello@atuned.world and say you are appealing. We answer within 45 days and say why. If we still say no, you may take it to your state's Attorney General: in Washington at atg.wa.gov, and in Nevada at ag.nv.gov.

## 8. Location

We do not collect your location. We do not draw a line around any place where people get health care.

## 9. Changes and contact

When this page changes, the date at the top changes. Before we collect anything new, we change this page first.

Email: hello@atuned.world
Post: Tula Unified LLC, 1634 West 39th Place, Los Angeles, California 90062, United States

<!--
FOR THE OWNER AND FOR COUNSEL, NOT RENDERED. funnel/legal/render.py drops this
block. Rewritten 16 October against the code: the draft said stories, answers
and readings are collected at account creation, and profile sync is off (MOB
ui/auth.js PROFILE_SYNC_ENABLED false, Worker PROFILE_SYNC_ENABLED "0"), so
none of that reaches the server. What does reach it is the first visit topic,
which can name a mental health state. Open for counsel: whether the notice on
the first onboarding card is the consent Washington asks for, and whether
Connecticut or another state now needs naming. The 28 November provider change also requires review of the actual OpenAI account's retention controls, processor agreement, consent and deletion obligations before publishing.
-->
