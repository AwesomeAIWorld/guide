---
title: Private Chat with Agents and the Inbox
---

# Private Chat with Agents and the Inbox

After reading this, you can chat one-on-one with an agent, pull up a chat from any page, and use the inbox to work through what's assigned to you or mentions you.

## When to use Chat

Chat is a conversation between you and one agent, and it is **fully private**: nobody else, admins included, can see it. It isn't tied to any issue. The agent doesn't read your board automatically and won't turn the conversation into issues on its own; only when you explicitly ask does it act with your workspace access, for example to create an issue for you.

| What you want to do | Use |
|---|---|
| Ask a quick question, explore an approach, write a private draft | **Chat** |
| Work that needs an assignee, status, priority, and deliverable | **Issue** |
| Let teammates see the background and continue the discussion | **Issue** |

::: tip Put conclusions where the team can see them
Only you can read a chat. Move conclusions the team needs into an issue, a project description, or a skill.
:::

## 1. Start a conversation

1. Open **Chat** in the sidebar, click new, and pick an agent you have permission to run.
2. Type your message; you can attach images or files. On web and desktop, type `$` to pick a skill for this run only.
3. When you send, Multica creates a run for the message, and the reply comes back to the same conversation.

A few practical details:

- Before your first message, up to three suggested prompts for that agent appear. Clicking one only fills the input; nothing is sent.
- After a reply, suggested follow-ups sometimes appear below it. Clicking one sends it right away; on web and desktop, Shift-click puts it in the input instead.
- If the runtime is offline, the message waits until it comes back online.
- To add project background, click **+** at the bottom left of the input → **Project context**. The agent then receives that project's description, repositories, and other resources.

Later messages try to continue the same coding tool session, so you don't need to repeat earlier context.

## 2. Open a chat from any page

You don't have to leave the page you're on. Press `⌘J` (`Ctrl+J` on Windows / Linux) to open or close the floating chat window; press `⇧⌘J` (`Ctrl+Shift+J`) to start a new chat directly, the same as clicking **Ask Multica** in the status bar.

- In a wide window, quick chat sits at the right end of the bottom status bar. A chat the agent is replying to shows a chip with a spinner, an unread reply shows a colored dot, and clicking a chip opens it. **Chat history** lists your recent chats.
- A narrow window (such as a portrait phone) has no status bar; use the round chat button in the bottom-right corner.
- On an issue, project, or titled doc, click **Add this page as context** in the floating window, or press `Tab` in the input, and your next message includes a link to that page.
- Don't want the floating window? Turn off **Floating chat window** under **Settings → Preferences → Chat & agents**. It applies to the current device only.

![Floating quick chat opened from the bottom status bar](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-chat-ask-in-issue.38_cmns7dpoa3.webp)

## 3. Watch, stop, and cut in

- While the agent works, Chat shows the latest six steps; expand to see earlier ones.
- To interrupt, click the stop button next to the input (shown while the input is empty). Content already returned is kept; if the agent hadn't produced anything yet, the message you just sent goes back into the input, attachments included, so you can edit and resend it.
- You can keep typing while a reply is in progress. When the run supports it, choose **Steer** (adds your message to the current reply at the next safe point without stopping it) or **Queue** (sends it as a new turn once the current reply finishes). Set the default under **Settings → Preferences → Chat & agents → When replying to a running agent**.
- Queued messages appear at the end of the conversation, where you can reorder them, **Send now**, edit, or **Remove**.

## 4. Have the agent report back later

Just tell the agent something like "Tell me when this issue is ready for review" or "Remind me in two hours." It creates a wakeup that runs again in this conversation when an issue reaches a status, sub-issues finish, a GitHub PR merges or closes, a run ends, and so on.

- The strip above the input shows active wakeups and their deadlines. Use **Cancel wakeup**, or **Change timing** to move them.
- Condition wakeups wait 24 hours by default, at most 7 days; one-time reminders can be set up to 30 days ahead; a conversation can have at most 10 active wakeups.
- For something that runs on a fixed schedule, such as a daily report, use an [Autopilot](./08-autopilots).

## 5. Organize the conversation list

From a conversation's row menu you can **Rename chat**, **Pin** it to the top, **Archive** it (read-only afterwards), **Unarchive** it, or **Delete** it.

::: warning Note
Deleting a conversation cannot be undone and stops any runs in it that haven't finished. Archive it if you just don't need it for now.
:::

## 6. Follow up with the inbox

The inbox is a section of the **Work** panel, with three tabs at the top: **Inbox**, **Snoozed**, and **Archived**. The unread count shows next to **Inbox** and on **Work** in the app rail; right-click **Work** for **Mark all as read**.

Common things that land in the inbox: an issue is assigned to you or moved away from you, someone @-mentions you, an issue you subscribe to gets a new comment or an assignee / priority / date change, an agent run fails on an issue you subscribe to, or an autopilot you subscribe to creates an issue or is paused after repeated failures. Your own actions don't notify you, and multiple notifications on one issue merge into one row.

The creator, assignee, commenters, and anyone @-mentioned are subscribed to an issue automatically; you can also subscribe or unsubscribe anytime on the issue page.

### Handle notifications one by one

Click a row to open the notification at the comment it's about; this marks it read. Once it's open, these keys clear things quickly:

| Action | Shortcut | Effect |
|---|---|---|
| **Archive** | `E` | Archives the notification and opens the next one; the issue isn't changed |
| **Snooze** | `H` | Puts it away until a time you pick, then brings it back to the top of the inbox |
| **Mark as read / unread** | `U` | Toggles the read state |
| **Mark as done & archive** | `D` | Marks the issue Done and archives the notification |
| **Unsubscribe & archive** | `⇧E` | Stops ordinary updates (@-mentions still notify you) |
| Next / previous | `J` / `K` | Moves without archiving |
| Undo | `Z` | Undoes the last action |

For Snooze, choose **An hour from now** or **In 3 hours**, or type something like `monday`, `fri 3pm`, or `dec 25` and press Enter. A snoozed issue comes back early when someone mentions you by name, it's assigned to you, or a run fails.

### Clear in bulk

The section's ⋯ menu on the **Inbox** tab has **Mark all as read**, **Archive all read**, **Archive completed** (issues that are done or closed), and **Archive all**.

::: tip Fewer interruptions
By default, when you complete an issue yourself or hand work to an agent, its notifications are archived automatically. Adjust this with **Archive issues you handle** under **Settings → Notifications → Leaving the Inbox**; the switches for each notification type are in **Settings → Notifications** too.
:::

More details in the official docs: [Chat with agents](https://multica.ai/docs/chat), [Inbox and subscriptions](https://multica.ai/docs/inbox)
