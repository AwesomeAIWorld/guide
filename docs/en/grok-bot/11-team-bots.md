---
title: Team Bots
---

# Team Bots

A Team Bot is a Bot you share with coworkers, like an internal tool: you hand it a real workflow, and coworkers can use it in Grok Bot, Slack, and Microsoft Teams, and, if the team allows, it can also join meetings. Examples: a Launch Bot that keeps an eye on campaign schedules, a Copy Bot that writes copy in your brand voice, or a Research Bot that answers questions from customer interviews.

::: warning Prerequisites
Team Bots require a Team or Enterprise plan, and at least one other person on the team. Team Bots run in the cloud; a Bot running on your own computer can only be a personal Bot.
:::

## 1. Create a Team Bot

Once shared, everyone can use whatever you've added to it, so only add apps, secrets, skills, and files that everyone is allowed to use.

1. Click **+** in the sidebar, choose **Create a Bot**, and give it a name.
2. Tell it in one sentence what work it does for the team.
3. Configure it as it guides you: plugins, apps to connect, secrets, skills, and files. Before publishing, it is a **Draft** only you can see.
4. When the Bot says it's ready, click **Publish**. Coworkers can then find it in **Browse Team Bots**.

## 2. Share with coworkers

1. Click **Share** in the top-right corner of the Bot chat.
2. Under **Who has access**, choose: your team, **Everyone in your organization**, or **People you invite**.
3. To invite specific people, add them under **Add people or groups**.
4. To have someone help you manage it, open their role and choose **Manager**.
5. To send a link, click **Copy link**.

Existing Bots can be shared the same way; check their apps, secrets, skills, and files before sharing. To stop sharing, choose **Only you** (only the owner can stop sharing).

::: tip Team Bots vs. Bot templates
A Team Bot link opens **the same Bot**, shared by everyone; sharing a Bot template gives each person their own copy.
:::

## 3. How members use it

1. Click **+** in the sidebar → **Browse Team Bots** (on desktop you can also press `Cmd/Ctrl+K` and choose **Browse Team Bots**).
2. Find the Bot you need and click **Add**; it stays in your sidebar.

**Popular** is at the top of the list, and Bots marked **Team approved** have been endorsed by an admin. You can also ask your own Bot: "Is there a Team Bot for launch planning?", or just open a link a coworker sent you.

Where you can use it:

- **Grok Bot**: Each person has a private chat with the Team Bot, on desktop or mobile; on desktop you can voice-call it and also bring it into group chats with other cloud Bots.
- **Slack**: @mention it in a channel or thread, or DM it. The first time, each person links their Slack account once per workspace: click **Connect** when the Bot prompts you, or go to **Settings** > **General** > **Team Bots** and click **Link**.
- **Microsoft Teams**: @mention it in a channel, and it replies under the post.

## 4. Connect to Slack (done by the owner or a Manager)

1. Share the Bot first, then connect.
2. Open the Bot details, find **Bring to your team's Slack**, and click **Connect**.
3. If it shows **Awaiting admin approval**, ask a Slack workspace admin to approve. Once it changes to **Connected**, coworkers can use it.

Note: Slack guests, Slack Connect channels, and other workspaces can't use Team Bots. Connecting Microsoft Teams requires a team admin to enable it first, then the owner or a Manager connects it under **Bring to your team's Microsoft Teams**; for steps, see [Slack, Teams, and X](./09-slack-teams-x).

## 5. Key permissions

**Three roles:**

| Role | What they can do |
| --- | --- |
| Owner | Everything a Manager can do, plus delete the Bot. The creator is the owner |
| Manager | Change Bot settings, review what it has learned, share it |
| Collaborator | Chat with the Bot, teach it |

**Chats are private:** Everyone shares the same Bot (the same apps, secrets, skills, and files), but no one can see anyone else's private chats, and the owner and Managers can't see yours.

**Whose apps it uses:** By default it uses the apps and secrets the owner added. In your private chat it can also use your apps, but it shows an **Allow** card to ask you first. In shared chats (Slack channels, threads, group DMs, Grok Bot group chats), it uses the owner's apps, and asks first before using yours. To make all Team Bots ask again, go to **Settings** > **General** > **Team Bots** and click **Clear connector preferences**.

**Whose computer and usage it uses:**

| | Your private chat or Slack DM | Shared chat |
| --- | --- | --- |
| Computer | Your own Grok Bot computer | A shared computer of the Bot's own |
| Usage | Yours | That of the person it's replying to |
| Who taps the approval cards | You | Only the person it's replying to |

**What it learns gets reviewed:** Team memory and skills apply to everyone. Team-level content a Collaborator teaches it is saved as a "suggestion" for the owner or a Manager to review; changes made by the owner / Managers take effect immediately. To review:

1. Open the Bot details and click **Review learnings** to go to **Knowledge**.
2. Under **To review**, click **Approve** or **Reject** for each item. Approved items appear under **Recently learned**.

**Be careful with shared accounts:** Under **Service accounts** → **Shared connectors** in **Setup** in the Bot details, a Manager can let everyone use an app through one account (choose **Share your account**), or have each person connect their own (**Use individual accounts**). Once shared, anyone who talks to the Bot can act as that account, including making changes, so only share accounts without sensitive content. This feature requires a team admin to turn on **Allow Shared Logins** first.

## 6. Edit or delete

- The owner and Managers edit it in the Bot details on the right of the chat: **Plugins**, **Secrets**, **Skills**, **Files**, **About**. The wrench icon opens **Manage**, where you can see access, channels, **Knowledge**, and usage.
- Only the owner can delete it: right-click the Bot in the sidebar and choose **Delete**. Deleting removes it along with **everyone's** chats with it.

## Practical tips

- Have each Team Bot do one job, and name it after that job.
- Only add apps, secrets, and files that everyone it's shared with is allowed to use.
- Add at least one more Manager so reviews don't get stuck on one person.

For issues like **Bot Not Found** or not finding **Browse Team Bots**, see the [FAQ](./13-faq). For more details, see the official docs: [Create and share a Team Bot](https://docs.grok.com/grok-bot/create-a-team-bot)
