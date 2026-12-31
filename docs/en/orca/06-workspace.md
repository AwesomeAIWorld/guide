---
title: Chat, terminals, and panes
---

# Chat, terminals, and panes

When several agents are running at once, the real time sink is "watching": which one is working, which one is waiting for you, which one is done. This page covers choosing an interface, splitting panes, jumping quickly between lots of worktrees, and using status icons and notifications so you can spend less time staring at the screen.

## 1. Choose Chat or terminal

Every agent in Orca can run in one of two interfaces:

- **Chat**: a conversation view with message history, an input box, tool-call records, file links, and even charts drawn in replies. Session state is saved in Orca and restored after the app restarts.
- **CLI (terminal)**: the raw command line, where you see every status line the agent prints.

To set it:

1. Open **Settings → Agents** (or **Settings → Chat & voice**).
2. In the **Installed** list, each agent's row has a **Chat | CLI** option; choose as needed.
3. Agents without their own setting use the global default on that page.

::: tip How to choose
Choose Chat if you want a clear conversation that's easy to look back through and quote; use CLI if you want all the raw output, or the agent doesn't support structured Chat yet. Major agents such as Claude, Codex, Cursor, Gemini CLI, and GitHub Copilot all support Chat; see the official docs for the full list.
:::

::: warning Note
Changing this option only affects **new sessions**. Sessions already open stay as they are and aren't converted automatically.
:::

## 2. Move an existing session to the other interface

To "continue a conversation in the other interface," there are two ways:

1. **From session history**: open **Agent Session History** in the right sidebar, open a conversation's menu, and choose **Resume in New Chat** (terminal session to Chat) or **Resume in New Terminal** (Chat to terminal). A new tab opens with a copy of the conversation, and the original stays unchanged.
2. **From the tab's context menu**:
   - Chat tab → **Open a copy in terminal** opens a new agent in a terminal with a copy of the conversation; the original Chat keeps running.
   - Terminal agent tab → **Resume in New Chat** moves the conversation into a new Chat; if the agent is still running, the original terminal closes.

Not every agent and session supports these two actions. If they're not in the menu, the current session doesn't support them.

## 3. Most-used actions in Chat

- `Enter` sends, `Shift-Enter` adds a new line. To write long prompts without sending by accident, change **Send messages with** to `Cmd-Enter` / `Ctrl-Enter` in **Settings → Chat & voice → Behavior**.
- Type `@` to pick a file or folder in the workspace and hand its path to the agent; you can also drag files straight into the chat area.
- Type `/` to open the list of commands and skills. In Claude and Codex, choose `/plan` to enter **Plan** mode, which produces a plan before making changes.
- If you send a message while the agent is working, by default it's queued as a card and sent automatically when the turn ends; press `Cmd-Enter` / `Ctrl-Enter` to insert it into the turn in progress instead (**Steer**).
- Click **Stop** to end the current turn; use **Rewind to here** on a sent message to roll the conversation back to that point, then edit and resend.
- `/clear` starts a new conversation in the same pane (the old one stays in history); `/compact` has the agent compress its context so it can keep going on a long task.

## 4. Split panes: watch multiple agents at once

Each tab holds one thing: a terminal, Chat, editor, browser, diff, or PR. Drag a tab to the edge of a pane to split it:

1. Drag to the pane's **right edge**: split left and right.
2. Drag to the pane's **bottom edge**: split top and bottom.
3. Splits can be nested, for example an agent terminal on the left, a diff at top right, and a browser at bottom right.
4. In an empty split pane, press `/` to search for an agent or file; use the arrow keys to choose and `Enter` to open.

![Side-by-side split: agent terminal on the left, editor tab on the right](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/orca-split-screen.jpg)

Terminal tabs can also split internally: open the terminal tab's menu and choose **Split Pane Right** or **Split Pane Down**.

![One terminal tab split into several panes](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/ghostty-style-terminal.jpg)

A few practical details:

- Each worktree has its own layout. When you switch worktrees, the whole set of panes switches with it, and it's all still there when you come back.
- Divider positions you adjust are saved per worktree and aren't disturbed by resizing the window.
- Switch tabs: `Cmd-Shift-]` / `Cmd-Shift-[` (`Ctrl-Shift-]` / `Ctrl-Shift-[` on Windows / Linux).
- Closed a tab by mistake: `Cmd-Shift-T` / `Ctrl-Shift-T` reopens it, and a Chat comes back with its conversation.

## 5. Jump between worktrees with the Jump Palette

With lots of worktrees, clicking through the sidebar one by one is too slow. Use the Jump Palette:

1. Press `Cmd-K` (macOS) / `Ctrl-K` (Windows / Linux), or click **Search** at the top of the sidebar.
2. With nothing typed, the top shows **Recent Chats & Terminals**: up to 6 recent sessions, with those that "need your attention" first. Press `Cmd-1`–`Cmd-6` (`Ctrl-1`–`Ctrl-6` on Windows / Linux) to jump straight to that row.
3. Type a task name, repository name (the format hint is `repo/worktree`), or PR number (such as `#123`) and press `Enter` to jump there. Open tabs are searchable too.
4. When the list is too long, press **Tab** to filter by host or project; the filter clears automatically when you close the palette.
5. If the name you type doesn't match an existing worktree, a **Create worktree** row appears so you can create one directly.

::: tip Shortcut isn't Cmd-K?
Older configs may still use `Cmd-J` (macOS) / `Ctrl-Shift-J` (Windows / Linux). Find **Search everything** in **Settings → Keyboard shortcuts** to view or change it.
:::

To find files only within the current worktree, use Quick Open (`Cmd-P` on macOS): type part of a file name and press Enter to open it in a new editor tab.

## 6. Understand the sidebar status icons

Agent tabs and worktree rows in the sidebar use the same set of icons:

| Icon | Meaning |
| --- | --- |
| Spinner | Working |
| Amber question mark | Waiting for you: needs permission or input |
| Green dot / green check | Done |
| Red dot | Blocked, interrupted, or failed |
| Gray dot | Idle |
| No icon | A plain shell, not an agent Orca recognizes |

If an agent is clearly running but you don't see an icon, you most likely started it by typing the command manually in the terminal. Start it from the terminal's agent combobox instead so Orca can detect its status.

When an agent exits (finishing normally or crashing), its tab shows a **Restart** button; click it to restart the same agent in the same directory.

## 7. Completion notifications: let it run

When an agent in a terminal goes from "working" to "idle," Orca sends a system notification, plays a sound, and shows a badge on the worktree. You can start three agents, walk away, and come back when the first one finishes.

- The **bell** at the top collects unread notifications from all worktrees; click one to jump straight to its worktree and pane. On macOS, the Dock icon also shows the unread count.
- Right-click a notification to mark it unread and keep it for later.
- In **Settings → Notifications**, you can turn off system notifications or sounds separately, or keep only badges, and you can use your own notification sound.
- If a worktree is too noisy, right-click it to mute its notifications; the unread dot still shows.

::: warning Note
In **Chat** mode, when a turn finishes successfully in the background, Orca only marks the tab and worktree as unread. It **doesn't** send a system notification and **doesn't** play a sound. It only alerts you when it needs a permission confirmation partway through. Keep this in mind if you rely on notifications.
:::

## 8. Order of work when managing 10 worktrees at once

1. Handle those with an **amber question mark** first: they're stuck waiting for you and will stay stopped until you respond.
2. Then review worktrees with a **green dot** (done), and let the spinning ones keep running.
3. For agents that exited after your computer slept or crashed, click **Restart** to recover them.
4. Use the bell to clear completed notifications one by one.
5. Delete merged worktrees promptly so the sidebar and Jump Palette stay tidy; see [Working with worktrees](./04-worktrees).

To review completed changes, continue with [Review AI code changes line by line](./07-review-diff).

For more details, see the official docs: [Chat UI](https://orca.dev/docs/agents/native-chat), [Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits), [Quick Open & Jump Palette](https://orca.dev/docs/model/quick-open)
