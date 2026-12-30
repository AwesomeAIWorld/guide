---
title: "Give Bots work: chat and collaboration"
---

# Give Bots work: chat and collaboration

Working with Grok Bot is like messaging a coworker. Your tone can be casual, but two things must be clear: **the result you want**, and **what the Bot may touch and at what point it must stop and wait for you**.

## 1. Send your first task

Open a Bot in the left sidebar and type in the message box. In one message you can:

- Paste text, links, or images, or attach local files
- Use `@` to mention a Bot, group, routine, or connected app
- Call a saved skill by name (see [Skills and routines](./07-skills-and-routines))
- Reply to a specific message or react to it with an emoji

Besides normal messages, the conversation also shows tool calls, computer actions, generated files, the Bot's questions, approval requests, and voice memos.

Press `Enter` to send and `Shift+Enter` for a new line; `Cmd/Ctrl+Enter` sends from anywhere.

## 2. How to write a good task

The official guidance boils down to these points:

1. **State the result you want first**, rather than mimicking clicks step by step.
2. **Attach links to the sources of truth** (docs, spreadsheets, tickets).
3. **Set boundaries**: what it can change directly and what needs your approval first.
4. **Ask for evidence**: links, screenshots, or a short log of actions.
5. **State long-term preferences explicitly**, such as "Remember: from now on…".
6. When a topic turns into a separate long-term effort, start a new thread or a new Bot.

When attaching files, tell the Bot what each attachment is and how to use it. An official example (translated):

> This PDF is the signed policy, and the spreadsheet is this month's transactions. Check the spreadsheet against the policy, note the matching policy clause for every exception, and return a new spreadsheet and a short summary. Don't modify the original files.

This one example covers what the materials are, what to do, what the deliverable looks like, and what not to touch.

::: tip Have the Bot draft first
When a Bot writes an email or Slack message for you, by default it creates an editable draft card in the conversation (marked **Needs approval**). Check the recipients and body, then click **Send** (for Slack drafts on desktop, **Send message**), or click **Discard** if you don't want it.
:::

## 3. Use voice: dictation, voice memos, and voice chat

**Dictation**: turns what you say into text in the message box; you check it before sending, and the Bot replies in text.

- Desktop: click **Start voice input** in the message box, or press `Cmd/Ctrl+D` while the box is focused (you can also hold the shortcut down to record while you talk).
- iPhone / Android: tap **Start dictation**. Stop dictation before starting a voice chat.

**Voice memos**: a Bot sometimes replies with a voice message. Click **Play voice memo** to play and **Pause voice memo** to pause, and expand it to see the transcript.

**Voice chat**: a live conversation with one Bot, which answers out loud until you hang up. Supported on both the desktop and mobile apps.

1. Open the conversation with that Bot and **leave the message box empty**.
2. Click the waveform button **Start voice chat** in the message box.
3. Allow microphone access when your system asks.

During a call you can **Mute** / **Unmute**, **Hang up**, or click **Show transcript** to see a live transcript. When talking to your own Bot, **Show settings** lets you change **Voice**, **Speed**, and **Language** (**Auto-detect** identifies the language from what you say).

Key points:

- **Start voice chat** only appears when the message box is empty; if it's empty and you still don't see it, update Grok Bot.
- Only one call at a time; voice chat doesn't work in group chats, so start it from a single Bot's conversation.
- If the connection drops, it tries to reconnect automatically first; if that fails you'll see **Voice chat failed**. Click **Dismiss**, check your network, and start again.
- To choose which microphone the desktop app uses: **Settings** → **Microphone**.
- When the call ends, a **Voice chat** card appears in the conversation that you can open to read the full transcript; if the call left any to-dos, the Bot may follow up on them in the conversation.

## 4. Correct or stop it mid-task

- **Change direction**: if priorities change, just send another message. Your direct messages take priority over background work and can change how the current turn is handled.
- **Stop immediately**: send a clear "Stop now." Note that this doesn't undo actions the Bot has already completed.

## 5. Collaborate in chat: group chats and handoffs

When you need several Bots working toward the same goal and want the handoffs to be visible, create a group chat:

1. Click **New chat**, or press `Cmd/Ctrl+Shift+N`, or press `Cmd/Ctrl+K` to open the command palette and choose **New group chat**. On mobile it's **+ → New Group Chat**.
2. Add 2 to 6 Bots in **To:**.
3. Open the group chat and edit the auto-generated name if you like.
4. State the shared goal and who owns the next step.

Ways to address Bots in a group:

- Post normally: the Bots decide among themselves who responds.
- Type `@` and pick a Bot: the task clearly belongs to it.
- Click **Reply** on a Bot's message: your answer goes only to it.
- `@everyone`: notifies everyone; use sparingly.

An official example of a role-splitting opening message:

> @Researcher gather the source material and link every claim. @Writer turn the findings into a launch draft. @Reviewer check the draft against the sources and list only blocking issues. Do not publish anything.

That is: Researcher gathers material and links every claim, Writer turns it into a launch draft, Reviewer checks it against the sources and lists only blocking issues, and nobody publishes anything. **Give each stage a single owner**; parallel handoffs tend to cause duplicate work and a flood of notifications.

::: warning Limits in group chats
Approval requests, secret/login requests, and email and Slack drafts never appear in group chats. Handoff messages between Bots are text only; if another Bot needs to see an image, have the Bot send the image directly to that Bot.
:::

To have a Bot reply only in the group, tell it in the group: "Reply in the group, don't DM me." To make it stick, have each Bot "Remember: in group chats, reply in the group." There's no toggle to stop Bots from messaging each other; you can only tell them explicitly "Don't message other Bots, ask me first" and have each Bot remember it. Every Bot reply (including in groups and between Bots) counts toward usage, so fewer Bots in a group means fewer replies.

## 6. Find earlier content

- `Cmd/Ctrl+K`: the search panel, which finds messages, files, links, and routines across conversations; when results show **Searched recent messages**, click **Search older** to go further back.
- `Cmd/Ctrl+Shift+F`: search Bots.
- `Cmd/Ctrl+F`: find within the current conversation.
- `Cmd/Ctrl+/`: see all keyboard shortcuts.

## 7. Start a chat with one tap via a shortcut (optional)

If you want to open a specific Bot from your notes or a Shortcut with a message prefilled, use a deep link:

```text
grokbot://app/v1/prompt?id=<bot-id>&text=<message>
```

- `text` can be up to 1,000 characters and must be URL-encoded (for example, a space becomes `%20`); it's only filled in when the message box is empty, and it isn't sent automatically.
- Without `id`, your primary Bot is used; if you have no primary Bot, nothing happens.
- A Bot's ID is at the end of its link: click the Bot's name → **Share** → **Copy link**.

For more details, see the official docs: [Message and collaborate](https://docs.grok.com/grok-bot/chat-and-collaboration)
