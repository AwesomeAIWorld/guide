---
title: "Bots: Get an AI Teammate"
---

# Bots: Get an AI Teammate

A bot is an always-on AI teammate: it has a name, a role, memory, and automations, lives in a folder on one of your computers, and does its work with your own Claude Code, Codex, or other agents. You can chat with it in Orca, or let coworkers @ it directly in Telegram, Slack, or GitHub; when it needs your call, it waits for you in Orca.

## Before you start

- Update Orca to the latest version.
- Install and sign in to Claude Code, Codex, or another supported agent on this computer. That's what the bot uses, and usage counts against your plan.
- To reach it from Slack, GitHub, Linear, or Discord, you first need to **Sign in to Orca**. Chatting in Orca, running scheduled tasks, and connecting Telegram don't require signing in.

::: tip No Bots in the sidebar?
Bots are on by default. If the sidebar has no **Bots** section, go to **Settings → Bots** and turn on **Enable bots**.
:::

## 1. Create a bot

1. In the sidebar's **Bots** section, click **+** (**New bot, group chat or folder**) and choose **New bot** → **Start from scratch**. To use a ready-made template, choose **Browse templates** (24 in total).
2. Give it a name and pick an avatar.
3. In the _Who it is and what it does_ box, describe its role in one sentence (optional; you can also tell it in your first chat).
4. Check which computer it runs on and which agent and model it uses, and click **Change** if needed. Once created, the bot stays on this computer.
5. Click **Create**. Nothing is created until you click it.

## 2. Give it a first task

A bot created from scratch asks you what to do first. Just give it a real task, for example:

- "Every morning, summarize what changed in acme/web and what needs my review."
- "When CI fails on a PR, tell me whether it's flaky or a real problem."

It does a small piece first to show you, then writes down its role, and saves what it learns to memory from then on. You won't need to explain things again even when you start a new chat for each new task.

A few things worth knowing:

- **Code work goes to workers**: by default, the bot opens a Claude Code or Codex session that changes code in a separate git worktree, without touching your working directory. Workers appear under the bot in the sidebar, and PRs they open come back to the bot. If you don't want workers, turn off **Use worker agents** in **Settings → Bots**.
- **Home Chat or a new chat**: use **Home Chat** for quick questions, everyday asks, and setting up automations; start a separate chat for an ongoing feature or multi-step project. Chats share memory and skills, but each has a cleaner context.
- **When it needs you**: requests like decisions, sign-ins, and approvals show up in **Needs you** on the bot's **Home**; pick its suggested reply or write your own.
- Typing `@` in another agent's chat mentions a bot, but that only tells the other agent who the bot is; it doesn't start it.

![A bot's chat and Home panel: Needs you, in-progress items, and automations](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/needs-you.webp)

## 3. Have it work on a schedule

Just say it in chat:

- By time: "Every weekday at 9…"
- By event: "When there's a new PR on acme/web…"

The bot sets up the automation itself and tells you where it runs and where results go. Automations appear in the bot's panel and can be paused or resumed anytime. Schedules can be hourly, daily, weekdays, weekly, cron, or RRULE; which events it can respond to depends on the connectors you've added.

A good task description covers four things: **when** to do it, **what** to do (one thing), **where** results go, and **what to ask you about first**. For example:

> "When there's a new PR on acme/web, check whether each fix includes tests. Tell me in #eng which ones don't. Don't comment on GitHub."

::: warning The computer must stay on
A bot only works while the computer it's on is awake and online. Orca's **Keep computer awake** prevents idle sleep, but a Mac still sleeps when you close the lid. Requests from Slack, GitHub, and Linear wait at most a day. To keep a bot available at all times, put it on an always-on server paired with Orca.
:::

## 4. Reach it from Telegram, Slack, and GitHub

Open the bot's **Connectors** tab, click **Add a connector**, and choose a service. The Slack, Discord, GitHub, and Linear cards have a **How to ask** line that explains how to @ it.

| Channel | How to reach it | Setup notes |
| --- | --- | --- |
| Telegram | DM the bot, or @ it in a group | **Connectors → Add → Telegram**, then scan the QR code or click **Open in Telegram** to create it; for an existing bot, choose **Use a BotFather token instead**. No Orca sign-in needed |
| Slack | `@botname` in a channel, or DM it | Each bot is a separate Slack app. The first time, paste Slack's **App Configuration Token** (the **Refresh Token** starting with `xoxe-`); admin approval may also be required |
| GitHub | Mention it on an issue or PR as described in **How to ask** | Click **Connect GitHub** to sign in → **Install the Orca app** and pick repositories → click **Turn on** for the bot |
| Linear | Write `@Orca <handle>` on an issue, or add the label `bot:<handle>` | **Connect Linear** and pick a workspace; an admin needs to install Orca once |
| Discord | `@Orca` or `@Orca <handle>` in a channel, or DM it | **Link Discord** → **Add to Discord** |

There are also Feishu / Lark, iMessage (Mac), Google (Gmail, Calendar, Drive, etc.; requires your own Google Cloud app, and the bot walks you through it step by step in chat), and Webhook.

::: tip Silent in a Telegram group?
In groups, the bot only responds when @-mentioned. If it still doesn't get messages, go to `@BotFather` and use `/setprivacy` to turn off group privacy, or make the bot a group admin; then remove the bot and add it back to the group, and finally click **Check** on the connector card.
:::

You can also start from a task: in **Tasks**, open the menu on **Start** next to a GitHub issue / PR or a Linear or Jira task, choose **Send to bot…**, pick a bot, and add instructions.

## 5. A few practical scenarios

All of these have ready-made templates; pick them from **+** → **New bot** → **Browse templates**. The schedules bundled with templates are off by default; tell the bot which repository or channel to use, then turn them on in the panel.

- **Bug investigation**: a coworker writes in Slack `@scout checkout is broken in Safari`; the bot opens a worker to reproduce it and find the cause, asks you "Start a fix?", and once you agree, fixes it, runs tests, opens a PR, and reports back in the Slack thread.
- **CI failures**: when a check fails, it decides whether it's flaky or a real problem; for real problems it asks in **Needs you** whether to open a worker to fix it.
- **Daily standup notes**: every weekday at 9, it sums up what you and your agents did yesterday and what's planned for today, and can post it to `#standup`.
- **Pull request review**: when someone asks you for a review, it first lists risky changes and missing tests (with files and line numbers), and only posts comments on GitHub once you say OK.
- **Release notes**: "Draft the release notes for 4.12" — it organizes them into Added, Fixed, and Changed, and once you're happy, you have it open a PR to add them to the changelog.

Most templates "report first, act second": when they find a problem they ask you first and don't change anything directly.

## 6. Permissions and safety

A bot uses **your** permissions: the files, commands, and accounts on your computer, and most actions on GitHub / Linear happen as you. So:

1. **Who can reach it**: by default, only you. Requests from anyone you add under **Who can ask** run with your permissions on your computer, and those people can also remotely start, steer, approve, and stop its work. Only add people you'd trust to sit at your keyboard; if a team needs one, creating a separate team bot is safer.
2. **Permission mode**: Orca's default chat permission is **Full access**, and new bots are the same, so they don't stop to ask before running commands or changing files. For any bot that others can reach, or that reads email / issues / external messages, change it to **Ask for approval** in settings (requires an agent that supports approvals, such as Claude Code or Codex).
3. **Event automations aren't limited by Who can ask**: rules like "when someone posts in #eng…" can be triggered by anyone there. Have the bot narrow what it listens to, or only respond to certain people; pause rules you don't use.
4. **A webhook URL is as good as a password**: anyone with the URL can trigger it, so adding a signing secret is recommended; if it leaks, use **Rotate key…** or **Delete hook…**.
5. **Some rules are only "told" to it**: for example, "only approve / merge PRs when I ask" or "draft emails but never send them". The model follows them, but Orca doesn't enforce them. To reduce risk: use **Ask for approval**, don't turn on Google unless needed, and only add the connectors you need.

Revoke access anytime: remove people from **Who can ask** in the bot's settings, turn off Google, remove connectors in **Connectors**, pause automations, or turn off bots entirely in **Settings → Bots** (folders, memory, and chats are kept).

For more details, see the official docs: [Bots quickstart](https://orca.dev/docs/bots), [Connectors](https://orca.dev/docs/bots/connectors), [Security](https://orca.dev/docs/bots/security)
