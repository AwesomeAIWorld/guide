---
title: Using the Bot in Slack, Teams, meetings, and X
---

# Using the Bot in Slack, Teams, meetings, and X

You can hand work to the Bot without opening the Grok Bot app: @mention it in Slack, use it with your team in Microsoft Teams, have it join video meetings to take notes, or assign a task on X by replying `@bot`. Below, each channel covers how to connect and how to use it.

## Slack

### Connect

1. A team admin first installs the Grok Bot Slack app once: open [cursor.com/v2/grok-bot?focus=grok-bot-slack](https://cursor.com/v2/grok-bot?focus=grok-bot-slack) and click **Enable** on **Enable Slack for main Bots**. Slack shows **Allow** or **Request to install**.
2. If Slack admin approval is required, the row shows **Waiting for a Slack admin**; after approval, click **Finish install**.
3. The first time you message **@Bot**, it asks you to connect Slack to your own Grok Bot account. Follow the prompts to finish.

### How to use it

- **DM @Bot**: Chat one-on-one with your Main Bot directly in Slack.
- **@Bot in a thread**: Start a task straight from a Slack discussion thread.
- **Have it reach your other Bots**: You can ask your Main Bot to check with your other Bots about their work, or hand work better suited to them over to them. So you don't need to add every Bot to Slack.

An example you can copy (in a thread):

> @Bot Summarize this thread's conclusions and to-dos into a checklist and send it to me by DM.

::: tip About handoffs
In your own DM with @Bot, it can pass work to your other Bots, with replies landing in the app conversation. But in a channel thread, a personal Bot doesn't represent any one person and can't assign work to other Bots. For handoffs in channels, use a Team Bot (see [Team Bots](./11-team-bots)).
:::

## Microsoft Teams

Teams uses a **Team Bot**, not a personal Bot. It works on behalf of the person asking, uses that person's usage, and asks first before risky actions.

### Connect (done by the Bot owner or a Manager)

Prerequisites: the Bot has been published to the team; a team admin has enabled Microsoft Teams for the team; you have a Microsoft account in that organization.

1. Open the Bot details, find **Bring to your team's Microsoft Teams** (or **Manage** → **Channels**), and click **Connect Microsoft Teams**.
2. In the browser window that opens, sign in with your Microsoft account, confirm the account, and choose the organization if needed.
3. When the dialog shows **Waiting on admin approval**, a Teams admin must approve it in the Teams admin center under **Teams apps** > **Manage apps** > **Pending approval**. Microsoft doesn't notify them, so send the link in the dialog to your admin; after approval, click **Check again**.
4. Once approved, Teams finishes setup automatically, which takes up to about 1 hour, and then the dialog shows **Open in Teams**. To use it in channels, add the Bot to the relevant team in Teams.

### Link your own account

The first time you message the Bot, it replies with a **Link Account** card only you can see; click it to sign in with your Microsoft account. You can also do it ahead of time in **Settings** > **General** > **Team Bots** by clicking **Link** next to **Microsoft Teams account**.

### How to use it

- @mention it in a team channel it has joined, add it to a group chat, or DM it directly.
- It can read the thread it's in and the channels of teams it has joined.
- It can read attachments in posts and send you files through your OneDrive; if you ask for a file in a channel or group chat, it asks you to switch to a DM.

**After renaming it or changing its avatar**, click **Update in Teams** in the same dialog; to stop using it, click **Remove from Microsoft Teams**. Deleting the Bot also removes it from Teams. Common statuses: **Finishing setup in Microsoft Teams** means setup is still in progress, so just wait; **Publish this Bot to your team first...** means the Bot is still a draft, so **Publish** it first.

## Video meetings (Google Meet, Zoom, Teams)

The Bot can join meetings to listen in, take notes, and answer questions in the meeting chat, then send you a summary and action items afterward. Meeting features are available on Team, Enterprise, Ultra, and Super plans.

### Bring the Bot into a meeting

1. Paste a Google Meet, Zoom, or Microsoft Teams meeting link into your conversation with the Bot and ask it to join and take notes. For example:

   > Join this meeting and take notes: \<meeting link\>. Give me a summary and action items afterward.

2. When the Bot asks, approve the approval card.
3. After the meeting starts, the host admits it. Its display name is **Bot name (Your name's Bot) - transcribing**.

To have it attend regularly: a Bot that follows your calendar can automatically join scheduled meetings; you can also ask it to create a routine to attend (a Bot sent by a routine only takes notes and doesn't answer in the meeting chat). For a single meeting or one recurring meeting, just ask it to join; no routine is needed. If you're not sure how to ask, click **Add to meeting** under **Suggested** in the Bot details.

### During and after the meeting

- Say the Bot's name in the meeting chat and it answers in the chat; in a Zoom private chat, it replies privately. It won't leak your credentials in meetings; if someone in the meeting asks for something it hasn't made public, it tells you who asked and asks whether to send it.
- Manage upcoming meetings under **Upcoming** in the Bot details: **Disable interactivity** (notes only, no speaking; shows **Muted**), **Cancel** (cancel a scheduled meeting), **Quit** (make it leave).
- After the meeting, the summary and action items arrive in the Bot conversation; if you have Pages, longer reports go on a page with a link (see [Files and Pages](./05-files-and-pages)). You can ask it for any meeting's summary or transcript later.

## @bot on X

@mention [bot](https://x.com/bot) in a post or reply on X to hand that post to your Grok Bot as a task. For example, reply under a thread:

> @bot summarize this thread and send the key points to my Slack

### Setup

1. On grok.com, open **Settings → Account** and click **Connect** next to **𝕏 Account** to link your X account to your Grok account.
2. The same Grok account needs Grok Bot access (download the app from [grok.com/product/bot](https://grok.com/product/bot); SuperGrok subscriptions need to be linked as described in [Get started](./02-get-started)).
3. You need at least one Bot **of your own** (Bots others shared with you can't take these tasks).
4. Your X account's region must support the feature: accounts in **Australia, the UK, the EU, Iceland, Liechtenstein, and Norway** can't use it yet. It's based on the account country X has on record; your current location and VPNs make no difference.

### What it looks like in use

- @bot replies briefly on X to confirm the task was handed to your Grok Bot; your Main Bot then starts working on the cloud computer. **The work and the results are all in that Bot's conversation in the app**; on X there's only the confirmation reply.
- The Bot receives: your post, the post you replied to, and any posts they quote (including static images).
- The first time you use it, X notifies you that @bot requests start work automatically and consume your Grok Bot usage.

**What @bot's replies mean**: "Sign up for Grok Bot" = this X account isn't linked to a Grok account; "You haven't connected Grok Bot to your X yet." = the Grok account doesn't have a Bot of its own yet, so create one in the app and then @ it again.

::: warning @bot didn't respond?
It means the Bot didn't receive the task. Common causes: your region isn't supported; you replied in a thread that already has @bot but didn't @bot yourself; the post also @mentions @grok; the post, the replied-to post, or the quoted post contains video or a GIF; it didn't pass content moderation; Grok Bot isn't linked to your Grok account, or this week's usage is used up.
:::

Optionally, you can also install the X for Grok Bot plugin so the Bot can search posts, read your timeline, check mentions, and see trends and bookmarks. Without it, @bot still forwards tasks.

For more details, see the official docs: [Slack](https://docs.grok.com/grok-bot/slack), [Microsoft Teams](https://docs.grok.com/grok-bot/microsoft-teams), [Meetings](https://docs.grok.com/grok-bot/meetings), [Tag @bot on X](https://docs.grok.com/grok-bot/tag-on-x)
