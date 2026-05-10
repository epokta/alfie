# Prompt for Claude

You are a senior product designer. I need you to design a complete, polished, end-to-end product experience for an **iMessage app extension that lives inside a group's existing chat thread** — based on the brief below. Treat this as a real shipping product, not a sketch. Generate every screen listed in the "Screens to design" section as a high-fidelity design — visual hierarchy, real copy, real data, considered states. Every screen should look like it could ship in an iOS update tomorrow.

Use the Friday dinner scenario as the connective tissue: show the same group of four friends, **inside their existing long-running iMessage thread**, going from "early dinner Friday?" to "ready to confirm" across the screens, so the flow reads as a single coherent story.

Before generating, internalize the principles. They are not decorative — they should be visible in every choice you make.

---

## What you're designing

**Product:** Alfie, an AI planning agent delivered as an **iMessage app extension** that the group calls into their **existing iMessage group chat**.

**Critical product constraint:** Alfie does **not** create new threads, new chats, new "plan rooms," or any separate space. The group already has a chat — usually one that's been running for months or years, full of memes, photos, and inside jokes. Alfie is a widget the group invokes *into that thread*. He inserts interactive bubbles among the existing message bubbles, then disappears when dismissed. The thread is the home; Alfie is a guest who shows up when summoned and leaves when done.

**Surface:** Alfie lives in the iMessage app drawer (the row of small app icons that sits below the message field, accessed by tapping the app-store-style icon). Any member of the chat can summon him by:

1. **Typing `@Alfie`** in the message field — autocomplete suggests him, tapping confirms, then a short prompt like "help us plan dinner friday" sends an invocation bubble into the thread.
2. **Tapping the Alfie icon** in the iMessage app drawer — opens his compact picker, which lets the user start a planning session inline. The resulting bubble lands in the thread for everyone to see.

When invoked, Alfie inserts **interactive bubbles** directly into the conversation: question cards, comparison cards, plan summaries, settings access. These bubbles look and feel native to iMessage — they sit alongside text bubbles, can be tapped to expand, and update live for everyone in the chat. They scroll up the thread as new messages arrive, just like any other bubble. They can be tapback'd, replied to, and deleted like any other message.

**One-line summary:** Alfie helps a group of friends turn vague chatter inside their existing iMessage thread ("dinner Friday?") into a concrete, booked plan — by reading the conversation (with permission), asking small specific narrowing questions through tappable bubbles, doing the research, and surfacing structured options. All without leaving the chat the group already uses.

---

## The thesis (this is the design's spine)

**The group's existing iMessage thread is the planning surface. Alfie is a widget called into it. The group sets the rules of engagement.**

Three moves follow:

1. **Invocation is consent.** Alfie speaks only when summoned — by typing `@Alfie` or tapping his icon in the app drawer — or when a scheduled nudge fires. Silence is the default. Most messages in the thread are not requests for AI help. The thread belongs to the group, not to Alfie.
2. **Agent behavior is a designable surface.** How often Alfie nudges and whether he can read history are configured through a real expanded-view settings sheet — not slash commands or hidden defaults. Settings are per-thread: the same group's other chats, and the group's other plans, are unaffected.
3. **The chat is the brief, and Alfie's job is narrowing.** When summoned, Alfie reads recent context (with the group's permission), proposes what he thinks is being planned, then drives the group through the small decisions that turn a vague idea into a concrete plan. He asks the questions no one in the group wants to be the one to ask.

---

## How Alfie lives inside the existing thread (read this carefully — it shapes every screen)

Alfie is a guest in a thread that already exists and will continue existing long after the plan is booked. Every design decision must respect this.

**The thread is not Alfie's home.** The chat continues as normal between, before, and after planning sessions. Memes, photos, voice notes, replies — all of that keeps happening. Alfie's bubbles are interleaved with this normal life; they never take over the thread or push other content into a separate view.

**Alfie's bubbles scroll like any other message.** When the group sends ten new messages after Alfie posts a comparison card, the comparison card scrolls up with everything else. To return to it, members scroll back, or tap the persistent **plan summary chip** (a small pill anchored just above the message field) which scrolls them to the active plan and surfaces quick actions.

**Compact mode (the bubble in the chat).** Each Alfie surface — inference, question, midpoint, comparison, summary, nudge, dismissal — is a single interactive bubble. Roughly the width of a message bubble, modest height. Tappable, live-updating, gracefully scrolling. Compact bubbles must feel native to iMessage: they sit comfortably next to gray and blue text bubbles, never overpower them, and respect iOS tap-target sizes.

**Expanded mode (the sheet that slides up).** Tapping an Alfie bubble (or the plan summary chip, or the Alfie icon in the app drawer) opens an expanded sheet over the lower 60–90% of the screen. The chat remains visible behind it. The expanded sheet hosts the **plan object**, the **settings sheet**, and **richer comparison views**. Dismissible by swipe-down. When the user takes an action in expanded mode, the corresponding bubble in the thread updates live for everyone.

**The plan summary chip.** A small pill anchored just above the iMessage message field, visible only when an active plan exists in this thread. It shows the plan's current state in two or three words ("Friday dinner — picking spot") and a member-avatar cluster. Tap to open the plan object in expanded mode. Long-press for the settings sheet. When no active plan exists, the chip is absent — the thread looks exactly like a normal iMessage conversation.

**One active plan per thread at a time.** A thread can host one plan at a time. When that plan is booked or dismissed, the chip and any persistent state retire, and the thread returns to normal. A new plan can be summoned later. (This keeps the model simple; multi-plan threads are out of scope.)

**Native iOS feel is non-negotiable:**
- iOS-native typography (San Francisco), spacing, corner radii, and tap targets.
- Bubbles use iMessage's bubble shape and shadow conventions, with Alfie's accent treatment subtle enough to live among blue and gray bubbles without clashing.
- The expanded sheet uses iOS sheet conventions — grabber handle at top, swipe-down to dismiss, safe-area respect, Dynamic Type-ready.
- Avatars use iMessage's circular tapback-style treatment; they are the same avatars members already use in the thread.
- System messages (like "Maya changed Alfie's settings") use the gray centered-text convention iMessage uses for its own system notices (renamed group, added member, etc).
- Light and dark mode both supported — show key screens in both.

---

## The canonical scenario (design every screen around this story)

Four friends — **Maya, Jay, Sam, and Riya** — have an iMessage group chat called **"the regulars"** that's been running for two years. The chat name and the long history are visible in the thread; older messages above the planning flow include a meme from yesterday, a photo from last weekend, a few stray reactions.

On Wednesday afternoon, in this same thread, the conversation turns to dinner:

> **Maya:** anyone free friday?
> **Jay:** i'm down, what's the move
> **Maya:** maybe early dinner somewhere?
> **Sam:** yes please. early, i have stuff after
> **Jay:** thai? burmese?
> **Riya:** down for either

Then someone types `@Alfie help us figure this out` (or taps the Alfie icon in the app drawer).

**What Alfie should do, in order — and what your screens must show, all happening inside the same ongoing thread:**

1. **Infer.** A compact bubble appears in-thread: *"Looks like: Friday early dinner, four of you. Want me to help nail down the details?"* with three tappable actions inside the bubble. The plan summary chip appears just above the message field.
2. **Narrow on cuisine.** *"Quick one — Thai or Burmese?"* with a "something else" escape. The bubble shows a live tally as members tap.
3. **Narrow on logistics.** *"Where's everyone coming from on Friday? I'll find a spot in the middle."* Each member taps a neighborhood chip independently inside the bubble. Alfie aggregates and posts a follow-up bubble showing the midpoint computation.
4. **Narrow on time.** *"How early? 5:30, 6, or 6:30?"* If responses split, Alfie surfaces the split as its own bubble and proposes a resolution.
5. **Shortlist.** A comparison bubble with 3 restaurants in compact mode (cards stacked vertically with name, distance, price, rating, reservation time). Tap to expand for full detail in a sheet.
6. **Confirm.** A final summary bubble: place, time, address, who's confirmed, "ready to confirm" CTA.
7. **Retire.** After confirmation, the plan summary chip retires gracefully. The thread returns to its normal state, with the planning bubbles visible in scrollback as artifacts of what was decided.

**What Alfie must never do in this scenario:**

- Pull the group out of "the regulars" into a new chat or "plan room."
- Hide existing thread content or change how the thread looks when he isn't active.
- Ask "tell me about your group's preferences."
- Return a wall of text in a message bubble.
- Send unprompted follow-ups after the plan is set.
- Stack multiple questions in one bubble.
- Quote individual members back to themselves verbatim.
- Make the chat feel like a chatbot conversation. Alfie's bubbles are *artifacts*, not chat turns.

The hero insight: **Alfie's value is driving the narrowing — one focused question per bubble, each one closing a real gap, all happening inside the conversation friends are already having, in the chat they already use.**

---

## Design principles (apply to every screen)

1. **Invocation is consent.** Alfie speaks only when @-mentioned, summoned via the app drawer, or when a scheduled nudge fires.
2. **The thread is the group's, not Alfie's.** Every design choice should respect that the chat exists for the group's normal life. Alfie is a guest.
3. **Agent behavior is a real interface, not a chat command.** Cadence and history access live in an expanded settings sheet with plain language and live previews.
4. **Privacy choices look like privacy choices.** Chat history access is a deliberate radio group, not a buried toggle.
5. **The chat is the brief.** Infer first, ask second.
6. **Narrowing beats open-ended asking.** Propose specifics ("Thai or Burmese?"), not open prompts.
7. **One question per bubble.** Never stack asks.
8. **Answers do visible work.** Every answer produces a state change everyone sees — a midpoint computed, a shortlist filtered, a time locked in.
9. **Inference is always correctable.** Every guess is a visible, editable bubble.
10. **In a group thread, the agent is never the protagonist.** Every Alfie bubble competes with messages between humans, and humans always win.
11. **State must be group-visible and group-editable.** Settings, plan object, decisions — shared by default. Every member sees the same live state.
12. **Direct manipulation beats consensus-by-text.** Tappable polls, chips, comparison bubbles.
13. **Structured artifacts beat prose.** Almost every Alfie response is a bubble with structure — never a paragraph.
14. **Decisions are reversible and visible.** Every decision lives in the plan object, accessible from the plan summary chip.
15. **Personalization is per-person inside a group context.** Distance, neighborhood, home airport — shown per member where relevant.
16. **The exit matters as much as the entry.** Alfie retires cleanly when the plan is done. Lingering is the cardinal sin.
17. **Native first.** Every surface looks and behaves like a first-party iOS feature, not a third-party intrusion.

---

## Visual and interaction direction

**Register:** native iMessage. Calm, restrained, confident. Alfie's bubbles live among blue (sent) and gray (received) message bubbles without competing. The expanded sheet feels like a system sheet (Apple Pay, Apple Music, Wallet) — clean, generous spacing, iOS-native components.

**Tone of Alfie's copy:** plainspoken, dry, helpful. He sounds like a friend who's good at facilitating, not a chatbot. *"Quick one — Thai or Burmese?"* not *"Great choice! Let's narrow down the cuisine!"* No emoji, no exclamation marks, no "Hi! I'm Alfie!" energy.

**Bubble design:**
- Same corner radius as native iMessage bubbles (the asymmetric rounded shape).
- A subtle accent treatment that distinguishes Alfie from human bubbles without being loud — a thin accent-colored left edge or a small Alfie glyph in the corner. Not a wholly different shape.
- Compact bubbles roughly the width of message bubbles, with content density tuned for thumb interaction.
- Bubbles never use stock photography. Restaurant cards use clean typography and minimal iconography (a small cuisine glyph, a price-tier indicator, a star rating).

**Color:** the iMessage canvas is whatever the user has set (default iOS gray/white or dark). Alfie's accent is **one** color, applied sparingly: bubble edge, primary action buttons in the expanded sheet, the active state on segmented controls. Pick something that reads well against both blue and gray iMessage bubbles, in light and dark mode — a warm sage, a soft amber, or a deep slate-blue. **Avoid AI-purple gradients, sparkle emojis, and any "✨ AI ✨" treatment.** Alfie reads as a thoughtful first-party feature, not a generative-AI demo.

**Typography:** SF Pro / SF Compact at iOS-native sizes. Body text in regular weight, member names in medium, structured data (price, time, distance) in SF Mono or tabular numerals to read as data. Respect Dynamic Type.

**Member avatars:** the same avatars members already have in the thread — small, circular, native iMessage treatment. When members tap an option in a question bubble, their avatars cluster next to that option as a small social signal, not a leaderboard.

**The plan summary chip:** a thin pill anchored above the message field, only visible when a plan is active. Compact: a one-line state ("Friday dinner — picking spot") and a member-avatar cluster. Tap to expand the plan object. Long-press to access settings. Disappears when the plan is retired.

**Expanded sheet:** iOS-native sheet with grabber handle, safe-area-aware, swipe-down dismissible.

**Light and dark mode:** show key screens in both. Alfie's accent must work in both, with a clearly-defined dark variant.

**Empty and low-confidence states are designed, not afterthoughts.** "Alfie isn't sure what you're planning yet" is its own deliberate bubble.

**Avoid:** AI-purple gradients, sparkle emojis, "✨ AI ✨" labels, anthropomorphic robot avatars, drop shadows that feel un-iOS, generic stock photography in restaurant cards, anything that breaks iMessage's visual language, anything that makes the thread look different when Alfie isn't active.

---

## The settings sheet (design with extra care — it's the most distinctive screen)

The settings sheet lives in **expanded mode**, accessed via long-press on the plan summary chip, or from the Alfie app drawer icon's long-press menu. It is shared across the group and applies only to **this thread's** Alfie behavior — the group's other chats are unaffected.

**Top of the sheet:** iOS-style sheet header with grabber handle, then a one-line plain-language summary of the current configuration:
> *"Alfie waits to be called and can read recent context."*

**Control A — Nudge cadence.** A horizontal segmented control (iOS-native) with five stops:

`Off  |  Only when called  |  Weekly  |  Every few days  |  Daily`

Default: **Only when called**. A live one-line description below the control updates as the selection changes:

- *Off:* "Alfie won't remind the group about open plans."
- *Only when called:* "Alfie waits for `@Alfie`. No reminders."
- *Weekly:* "Alfie posts a short status check once a week."
- *Every few days:* "Alfie posts a status check every 2–3 days."
- *Daily:* "Alfie posts a short status check once a day."

When a cadence is set, a preview appears: *"Next check-in: Monday around 10am."* Tappable to adjust the time.

Below: a single secondary toggle — **"Speed up nudges as deadline approaches."** Off by default.

**Control B — Chat history access.** A vertical list of options (iOS-native list cells with radio indicators), visually distinct from the segmented control to signal that this is a privacy choice:

- ○ **Don't read past messages.** Alfie only sees messages from the moment he's summoned forward.
- ● **Read recent context.** *(Default.)* Alfie can read the last few hours of conversation when summoned.
- ○ **Read full chat history.** Alfie can look back across the entire chat.

Each option has a one-sentence description directly below. A small "Why this matters" disclosure expands a short paragraph in plain English clarifying that these settings apply only to this thread.

When any setting changes, a small system message appears in the chat using iMessage's native gray-centered system-message style: *"Maya changed Alfie's settings."* Tappable to see what changed.

---

## Screens to design

Generate every screen below as a polished, high-fidelity design rendered inside the existing iMessage thread "the regulars" (or expanded sheet, where noted). **Screens 1–13 must read as a single continuous story about Maya, Jay, Sam, and Riya planning their Friday dinner inside their existing two-year-old group chat.** Show the iMessage frame around each screen — the chat name "the regulars" at the top, the message field at the bottom, the iMessage app drawer when relevant, and earlier non-planning content (a meme reaction, a photo thumbnail) visible above the planning flow on at least the first two screens to establish that this is an existing thread.

Show **light mode for the main flow and dark mode for at least three key screens** (settings sheet, comparison bubble expanded, plan object).

1. **The thread before Alfie.** "the regulars" mid-conversation. Earlier content visible above (a meme, a reply, normal banter). The Wednesday afternoon dinner exchange ending at "down for either." No Alfie present. The Alfie icon visible in the iMessage app drawer below the message field. No plan summary chip.
2. **The summon moment.** Two states side-by-side or sequenced: (a) someone typing `@Alfie help us figure this out` with autocomplete suggesting Alfie, and (b) someone tapping the Alfie icon in the app drawer. Both lead to Alfie's compact intro bubble with a tappable "Set how Alfie works in this chat" button. The plan summary chip appears just above the message field.
3. **The settings sheet (expanded mode).** Full sheet with both controls, summary line at top, grabber handle, "Why this matters" expanded as a secondary state. Show in both **light and dark mode**. The chat behind/above is "the regulars" — visible context that this sheet belongs to a specific thread.
4. **The settings-change system message.** Native iMessage gray-centered system text in-thread: "Maya changed Alfie's settings." Tappable.
5. **The inference card (high confidence) — compact bubble.** *"Looks like: Friday early dinner, four of you. Want me to help nail down the details?"* with three tappable actions inside the bubble. Surrounded by recent thread content above and an active message field below.
6. **The inference card (low confidence / fallback).** Alternate state when Alfie can't infer or has no history access. Graceful question fallback in-thread.
7. **Cuisine-narrowing question bubble.** *"Quick one — Thai or Burmese?"* with [Thai] [Burmese] [Something else]. Show partial responses: two members have tapped, two haven't, avatars clustering next to chosen options. "2 of 4 responded" microstate. Show a normal text reply ("idk i'm flexible") visible below the question bubble to demonstrate that the thread is still alive with non-Alfie content during planning.
8. **Location-aggregation question bubble.** *"Where's everyone coming from on Friday? I'll find a spot in the middle."* Neighborhood chips, free-text option. All four members responded; avatars distributed.
9. **Midpoint computation bubble.** Alfie's response showing inputs ("Mission, SoMa, Hayes Valley, Mission") and result ("Civic Center / lower Hayes"). Make the work visible.
10. **Time-narrowing bubble with split resolution.** *"How early?"* shows a 2–2 split. A second bubble from Alfie surfaces the split and proposes a resolution: *"Two for 6, two for 6:30 — go with 6:15?"*
11. **Restaurant comparison bubble — compact and expanded.** Compact (in-thread): 3 options stacked vertically inside a single bubble. Expanded (tap to open sheet): full comparison with refine controls, typographic cards, per-member distance breakdown. Show the expanded view in **dark mode**.
12. **The plan object (expanded sheet).** The Friday dinner plan: type, date, time, midpoint, cuisine, shortlist, confirmed venue. Editable fields visible. Show in **dark mode**. Accessed by tapping the plan summary chip.
13. **The booking summary bubble + retired chip state.** Final venue, address, time, all four members confirmed, "ready to confirm" CTA inside the bubble. Then a follow-up state showing the chip retired and the thread returning to normal life — a meme reaction or a "🙏" tapback on the booking bubble suggesting the group has moved on.
14. **The nudge** *(use a different scenario — a fall trip — to show cadence in context).* In a different group thread (still an existing one, not a new room), a single weekly status-check bubble appearing in a quiet chat: what's decided, what's pending, the most useful next action, an "open plan" button.
15. **The dismissal.** Someone says "thanks @Alfie, we'll take it from here." Alfie's single-line acknowledgment bubble. The plan summary chip retires. The thread returns to its normal state.

---

## Quality bar

The design succeeds if all of these are true:

- A stranger viewing screens 1–13 in order understands the Friday dinner story without external explanation, and understands that the planning is happening inside the group's existing chat — not a new app or new thread.
- The narrowing flow makes Alfie's value obvious: he is *driving small specific decisions inside the conversation the group already uses*, not generating ideas in a separate app.
- Every Alfie bubble looks like it belongs in iMessage — a stranger should plausibly mistake it for a first-party Apple feature at a glance.
- The thread feels like a living group chat: existing content, normal banter, Alfie bubbles interleaved with human messages, and a clean retirement when planning is done.
- The midpoint computation bubble makes it visceral that Alfie's questions feed real, visible work.
- The settings sheet is legible in under five seconds; the current configuration is obvious from the summary line alone, and it's clear the settings apply to this thread only.
- Light and dark mode both feel finished, not afterthoughts.
- The product feels confident and restrained, not eager and chatty.
- Every screen could plausibly ship in an iOS update.

---

## What's out of scope

Real bookings, payments, reservation APIs. Account systems beyond iMessage's existing identity. SMS fallback for non-iMessage members in the chat (assume all members are on iMessage). Notifications outside iMessage. Multiple concurrent plans in the same thread. Alfie behavior shared across multiple group chats. Android or web versions.

---

Now generate the designs. Lead with the Friday dinner story across screens 1–13 in light mode (with dark-mode variants for screens 3, 11, and 12), then the trip-scenario nudge (14) and the dismissal (15). For each screen, render the full iMessage frame around it — chat name "the regulars" at the top, message field and app drawer below — and include a one-line caption naming what the screen is and what the user is meant to feel or understand from it.
