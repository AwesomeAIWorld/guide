---
title: What is Grok Bot
---

# What is Grok Bot

Grok Bot is xAI's "proactive AI teammate." It doesn't just chat with you: it has a **cloud computer** (with a browser, file system, and terminal), so it can sign in to websites, read and write files, and operate your apps like a person would, and actually get things done. It keeps working after you close your laptop and notifies you when it's finished.

## What it can do for you

The typical uses in the official docs are all "hand it off, get a result back" jobs:

- Build a presentation (deck) or run a marketing campaign
- Book a restaurant, find flights and hotels, and pick the two best options for you to choose from
- Every morning, sum up what changed in your inbox, calendar, Slack, and docs, and flag what needs your attention
- Sort unread email into "urgent / needs a reply / FYI" and draft replies to the urgent ones (without sending them for you)
- Watch competitors each week for launches or price changes and compile a list with links

Once you connect the apps you use, it can work directly inside them. For example: read old proposals in a Google Drive folder and draft the next one in your format; every Sunday evening, read next week's calendar and flag conflicts and fully booked days; every Friday, draft a progress update for a Notion project page and write it in only after you approve.

## How it differs from a regular chat AI

An official example makes it clearest. You say one sentence to the Bot that handles travel expenses:

> Sign me up for that conference from last year, then expense it.

It completes this whole chain on its own:

1. **Checks memory**: it recalls that last year you bought a 2-day pass, and the rule you set: "use the work card for conferences."
2. **Searches Gmail**: it finds last year's receipt in your connected Gmail.
3. **Signs in and buys the ticket**: it opens the conference site in the cloud computer's browser and checks out with the login and work card stored in **Vault**. If no password is saved, it sends you a **Secure Form** to fill in, and it never sees the password itself.
4. **Asks before sending email**: you set "ask me before sending email," so it stops, shows an approval card, and waits for your OK before sending the receipt to finance.
5. **Logs it and reports back**: it records the expense in the finance spreadsheet in Google Drive, then tells you what it did.

A regular chat AI usually can only tell you "how to do it"; Grok Bot does it itself, and also:

- **Remembers you**: preferences, rules, and past work stay in memory, so you don't start from scratch each time. Tell any one Bot your time zone and all Bots know it.
- **Learns once**: walk it through a task once and it can save the steps as a skill, then rerun them on a schedule or when something happens (a routine).
- **Multiple Bots hand off**: one Bot pulls this week's data, another drafts a campaign plan from it, a third reviews it, and finally it comes to you to approve, edit, or send back.
- **Finds work proactively**: your primary Bot proactively offers to take things off your plate, but asks you before doing them.

::: tip One Bot per job
The official advice is to give new work to your primary Bot first. When the same kind of work keeps coming up and has its own data sources or schedule, create a dedicated Bot for it so it builds memory just for that job. See [Create and manage Bots](./03-bots).
:::

## Subscription requirements

Under The X Subscription:

| Plan | Includes Grok Bot? |
| --- | --- |
| Plus | No |
| Premium | Yes |
| Super | Yes, with a larger weekly shared allowance |
| Ultra | Yes, with a larger weekly shared allowance |

- Grok Bot usage is deducted from a **weekly shared allowance** together with Grok and Grok Build.
- It's available right after you subscribe or unify to one of the plans above.
- Existing users already on Grok Build through SuperGrok, SuperGrok Plus, or SuperGrok Heavy: if you don't switch, you stay on your current plan; after switching to The X Subscription, usage comes out of the new weekly shared allowance.

::: warning Note
Once an account unification is complete it is permanent and cannot be undone, and support can't reverse it either. Switching is optional, so think it through first.
:::

Check usage: before switching, in the [Grok Build dashboard](https://cursor.com/dashboard); after switching, open **Usage** at [grok.com/dashboard](https://grok.com/dashboard).

## Where you can use it

- **Desktop app**: macOS (Apple silicon and Intel), Windows (x64 and Arm64), Linux (x64 and Arm64).
- **Mobile app**: iPhone (iOS 18 and later), Android (Android 9 and later). Same Bots, conversations, and cloud computer as desktop. See [Mobile](./10-mobile).
- **Slack, Microsoft Teams, and X**: reach it right where you already work. See [Slack, Teams, and X](./09-slack-teams-x).
- **Voice**: you can call a Bot or send voice messages, and it works the same as typing.

Next: [Get started](./02-get-started), from installation to your first task.

For more details, see the official docs: [How Grok Bot works](https://docs.grok.com/grok-bot/how-grok-bot-works)
