---
title: Use cases
---

# Use cases

The official approach comes in three steps: first connect the apps you use often and let the Bot research and draft for you; when you notice something repeating every week, hand it to a dedicated Bot; once you have several dedicated Bots, have them form a team to work together toward a bigger goal.

Below are 8 scenarios, with prompts taken from the official examples (kept in their original English, ready to copy; you can also say the same thing in your own words). What they have in common: **every example stops at the end and waits for your confirmation**. We recommend always keeping actions like sending, publishing, paying, and changing production behind approval (see [Approvals and Vault](./08-approvals-and-vault)).

::: tip Connect your apps first
Once email, calendar, Slack, and document apps are connected, every Bot can read and write them; for services without a ready-made app, the Bot uses the browser on the cloud computer. For how to connect, see [Apps and the Computer](./06-apps-and-computer).
:::

## 1. Morning briefing

**What to say:**

> Sum up what changed since yesterday in my inbox, calendar, Slack, and docs, and flag what needs me. Draft it as a post for #team; don't send it.

**What it does:** Summarizes what changed since yesterday across your inbox, calendar, Slack, and docs, flags what needs your attention, and drafts a post for #team.

**Where you confirm:** The post is only a draft; you review it before deciding whether to send.

## 2. Inbox triage

**What to say:**

> Sort my unread email into urgent, needs a reply, and FYI. Draft replies to the urgent ones and don't send anything.

**What it does:** Sorts unread email into "urgent / needs a reply / FYI" and drafts replies to the urgent ones.

**Where you confirm:** All replies stay as drafts; you check and send each one yourself.

## 3. Meeting prep

**What to say:**

> Prep me for my 2 PM: who is attending, what we last discussed, and any open threads. Keep it to one page.

**What it does:** Produces a one-page brief: who's attending, what you discussed last time, and what's still unresolved.

**Where you confirm:** It's reading material only and nothing is sent out, so you just read the result.

## 4. Business travel

**What to say:**

> Find flights to Austin for Thursday, back Sunday, with no red-eyes, and a hotel near downtown. Send me the two best options; don't book anything.

**What it does:** Finds flights and hotels matching your criteria (out Thursday, back Sunday, no red-eyes, hotel near downtown) and picks the two best options.

**Where you confirm:** It doesn't book anything; you choose an option and decide the next step.

## 5. Competitor updates

**What to say:**

> Check these three competitors for anything they launched or repriced this week. Send me a short list with links and what it means for our messaging.

**What it does:** Checks three competitors for launches and price changes this week, and gives you a short list with links plus what it means for your messaging.

**Where you confirm:** The result is analysis for you to read; whether to adjust anything based on it is up to you.

## 6. Content marketing

**What to say:**

> Pull what we shipped this week from the changelog and Slack, and draft the newsletter and three posts in our voice. Bring me the drafts; don't publish anything.

**What it does:** Gathers what shipped this week from the changelog and Slack, and drafts a newsletter issue and three posts in your voice.

**Where you confirm:** It only delivers drafts; you review them before publishing.

## 7. Sales lead qualification

**What to say:**

> Qualify this morning's inbound leads against our ideal customer profile. Draft intro replies with times I'm free for good fits and a polite no for the rest; don't send anything.

**What it does:** Screens this morning's new leads against your ideal customer profile; for good fits it drafts intro replies with your free times, and for the rest it drafts a polite no.

**Where you confirm:** No replies are sent; you send them after confirming.

## 8. Invoice matching

**What to say:**

> Match this week's invoices in the finance inbox to their purchase orders. List the ones that don't match and draft a note to each owner; don't approve or pay anything.

**What it does:** Matches this week's invoices in the finance inbox to purchase orders one by one, lists the ones that don't match, and drafts a note to each owner.

**Where you confirm:** It doesn't approve or pay anything; you confirm the notes and any follow-up.

## Hand repetitive work to a dedicated Bot

Weekly tasks like scenarios 7 and 8 are a good fit for a Bot that does only that one thing, so it builds up context. Once it runs smoothly, let it run automatically:

1. Tell the Bot its job and boundaries in chat, and ask it to remember them (see [Managing Bots](./03-bots)).
2. Save the steps as a skill, then create a routine to run on a schedule (see [Skills and Routines](./07-skills-and-routines)).
3. Store test account credentials in Vault or enter them via a Secure Form; don't paste them into the chat.

## Build a team of Bots

For bigger goals (such as a launch campaign or month-end close), have your Main Bot create several Bots, each owning one stage, passing work along in sequence and finally handing it to you for review. If you're not sure how to split it up, start with [dr eggbot](https://grok.com/marketplace/bots/dr-eggbot-v2): it asks you a few questions and then sets up Bots with one role each. Official examples:

- **Campaign team** (every Monday 9 AM): Sign-ups pulls last week's sign-ups by channel → Launch drafts writes launch notes and three posts from the numbers → Fact check verifies against the data and brand docs.
- **Month-end close** (the 1st of every month): Invoices matches invoices → Expenses reconciles expenses against receipts → Exceptions lists every mismatch for your sign-off.
- **Support queue** (weekdays 9 AM): Ticket triage sorts tickets and drafts replies → Bug repro reproduces bugs in a test environment → Help pages flags help pages that need changes.

## Prebuilt Bots: ready to use

The marketplace has ready-configured Bots; open one to see what it does:

- [Overheard](https://grok.com/marketplace/bots/overheard): Watches Reddit, Hacker News, and X for discussion of your brand and sends a digest on weekdays.
- [Tradbot](https://grok.com/marketplace/bots/tradbot-2): Watches your personal email and calendar so forms, bills, and event RSVPs don't slip through.
- [Clip Bot](https://grok.com/marketplace/bots/clip-bot): Finds highlights in long audio / video recordings and cuts them into captioned short clips.

More: [Pitch Deck Coach](https://grok.com/marketplace/bots/pitch-deck-coach), [Copy Humanizer](https://grok.com/marketplace/bots/human-copywriter), [Event Producer](https://grok.com/marketplace/bots/event-producer), [Sales Call Coach](https://grok.com/marketplace/bots/sales-call-coach), or [browse the whole marketplace](https://grok.com/marketplace).

For more details, see the official docs: [Use cases](https://docs.grok.com/grok-bot/use-cases)
