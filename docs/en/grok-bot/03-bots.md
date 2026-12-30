---
title: Create and manage Bots
---

# Create and manage Bots

In Grok Bot, a Bot is a long-term AI teammate on the job: it has its own name, responsibilities, conversations, and a growing body of work experience. This chapter covers how to create Bots, define their roles, what they remember, and how to keep their proactive behavior and notifications in check.

## 1. Create a Bot

1. Click **New Bot** (the **+** button) at the top of the sidebar, or press `Cmd/Ctrl+N`. On a team, clicking **+** opens a menu; choose **Create a Bot**.
2. In **Create New Bot**, enter a name, pick a shape and color for the avatar, and click **Create**.
3. The app opens a conversation with the new Bot.
4. In your first message, lay out its **responsibilities, data sources, and approval boundaries**, and ask it to remember them; also give it a real first task with a clear definition of done.

An existing Bot may also suggest, or directly create, a dedicated Bot when some piece of work needs a long-term owner. To keep your Bot count lean, you can ask it to check with you before creating multiple Bots.

::: tip You can also start from a template
In the sidebar, open **Connect apps** and choose **Bot templates** to open the template library on x.ai in your browser. Open a template link and click **Import Bot** to get your own copy.
:::

## 2. Set your primary Bot

Your primary Bot is your main point of contact: it reaches out to you proactively and coordinates the other Bots' work, and it has a star in the sidebar. New work should go to it first.

- If you don't have a primary Bot yet, the app shows **Introducing your primary Bot**: click **Create primary Bot** to make a new one, or click **Choose an existing Bot**, pick one, and click **Confirm**.
- To change it later: right-click the current primary Bot in the sidebar and choose **Replace with different Bot**; on mobile, choose **Replace Primary Bot…** in the Bot menu.
- A Team Bot can't be the primary Bot.

## 3. Define a Bot's role and change its rules

Personal Bots have no description field and no **Bot settings** page. **To change what it does, just tell it in chat.**

Distinguish two kinds of messages:

- **Standing rules**, which it should remember: "From now on, never send external messages without approval."
- **One-off tasks**, sent as normal messages: "Draft follow-ups for these twelve accounts."

::: tip When to create a separate Bot
When the same kind of request keeps coming up and has its own data sources, schedule, or approval requirements, give it a dedicated Bot. A Bot that does one thing builds memory for that thing, so you only have to explain it once.
:::

### Change the name, avatar, and tags

Only the Bot's owner can change these.

- **Rename**: right-click the Bot in the sidebar and choose **Rename Bot**, or double-click its name in the sidebar, type, and press Enter. You can also click the name at the top of the conversation to open details and edit it there; tags work the same way.
- **Change the avatar**: in details, click the avatar and choose **Bot** (adjust the character's look), **Generate** (generate one from a description: click **Generate**, then **Set avatar**), or **Upload** (upload an image under 25 MB, adjust it, then click **Set avatar**).

## 4. Organize your Bot list

- **Pin**: keep frequently used Bots at the top of the sidebar.
- **Sections**: right-click a Bot and choose **Move to new section**; once you have sections, use **Move to** to sort Bots into them. Sections sync between desktop and iOS.
- **Hide from sidebar**: hides it from the main list without deleting its work or pausing its routines; hidden Bots keep running. To bring one back, go to **Hidden Bots** at the bottom of the sidebar and choose **Show in sidebar** in the Bot menu.

## 5. Delete a Bot

Right-click the Bot in the sidebar and choose **Delete**.

::: warning Note
Deletion can't be undone. It wipes the Bot's materials, conversations, memory, routines, and attachments, including shared information it saved for other Bots; any template links it shared also stop working. Files and signed-in sessions on the shared computer are not removed with it, so you need to clean those up separately. If you might need it later or want to keep its memory, use **Hide from sidebar** instead.
:::

## What it remembers

A Bot saves things that are useful long term:

- How you work and your preferences
- Rules you ask it to follow, such as "always ask me before sending email"
- Facts about you, such as your name and time zone
- A dated log of its work

It decides on its own what's worth remembering, without asking you first, and won't necessarily mention it in its replies. To make sure it remembers something, say so explicitly: "Remember that I'm out every Friday."

Key points:

- **Across conversations**: what it remembers in one conversation, it remembers in all of its conversations.
- **Each Bot is separate**: every Bot has its own memory, but a few facts about you, like your name and time zone, are shared by all Bots.
- **Group chats**: your Bot uses what you told it in private chats, and everyone in the group can see what it says. Tell it ahead of time about anything you don't want raised in a group.

### View, correct, and delete memory

Personal Bots have no memory management screen; just ask in chat:

| What you want | Say this |
| --- | --- |
| View | "What do you remember about me?" |
| Correct | "That's out of date. I moved to Denver." |
| Delete | "Forget that I'm on the launch team." |

If a fact shared by all Bots is wrong, tell any one Bot the correct version; to delete it completely, ask the Bot that originally saved it.

Resetting a conversation (**Reset**) clears the conversation history but keeps memory, files, routines, and settings; deleting a Bot deletes its memory; deleting your account deletes the memory of all Bots.

::: warning Memory is not a reliable data source
Put logins, bank cards, and contact details like addresses and phone numbers in [Vault](./08-approvals-and-vault), not in memory. For numbers that change, like prices and budgets, have the Bot look them up again rather than rely on memory. Important safety boundaries should be backed by approval rules, not by memory alone.
:::

To bring over what another AI assistant knows about you: open **Settings → General**, click **Start import** under **Import**, copy the prompt into the other assistant, paste its answer back into the second box, and click **Add to memory**. The content goes to your primary Bot.

## Keep its proactive behavior in check

Bots don't just wait for instructions. Your **primary Bot** will:

- **Offer to take on work**: when it spots something it can take off your plate, it suggests it. It won't create routines on its own, only suggest them; on desktop a **Suggested routine** card appears, and you can click **Add** or **Dismiss**.
- **Flag disconnected apps**: for example, if Gmail signs you out, it tells you in the conversation and offers to reconnect.
- **Switch scheduled routines to event triggers**: if a scheduled routine is really waiting for something a trigger can catch (such as a new Gmail message), it may change it to run when that event happens. It only changes its own routines that are on and only report (no posting, no emailing, no changes in other apps), and it tells you in the conversation afterward; if you change it back, it shouldn't change it again.

Its principle is **propose first, act second**: once you agree, it handles it like any normal task and still asks you before risky actions. The only thing it does without waiting for your OK is the "switch to event trigger" change above, which it reports after the fact.

Your primary Bot occasionally does its own "check-in" to see if anything is worth raising: it reads your connected apps (such as Google Calendar), its conversations, memory, and routines, and stays quiet if there's nothing to report.

::: tip Don't want it checking a certain app?
Just disconnect that app. Apps are account-level, so once disconnected, none of your Bots can use it. To turn off check-ins entirely, you need to contact support.
:::

## Notification settings

**Turn notifications on or off per Bot**: turn on a Bot's **Notifications** and it sends a system or phone notification when it finishes a task or is waiting on you.

- On mobile: the toggle is on the Bot's profile page.
- On desktop: just ask the Bot to turn its notifications on or off.
- Group chats have no separate notification toggle.

If a Bot is too noisy, turn off its **Notifications**. Note that this only turns off alerts; it doesn't stop its check-ins.

**How desktop and mobile split the work** (macOS, Windows): while you're using the desktop app, notifications go to the desktop instead of your phone, and completed replies are no longer pushed to your phone. When a Bot needs your response, your phone gets the notification only after about 3 minutes, unless before then you open that Bot, turn off its notifications, or hide it from the sidebar. On Linux, and when you're not at your computer, your phone gets notifications as usual.

The mobile app asks for notification permission on first run; you only get push notifications when **both the system permission and the Bot's notification toggle are on**.

In the sidebar, **Needs attention** means an issue, approval, or handoff is waiting on you, and **Unread activity** means there are new results.

For more details, see the official docs: [Create and manage Bots](https://docs.grok.com/grok-bot/bots)
