---
title: "Desktop Tips: Tabs, Voice Input, Tray, and Updates"
---

# Desktop Tips: Tabs, Voice Input, Tray, and Updates

After reading this, you'll be able to make good use of Multica Desktop's tabs and shortcuts, turn on voice input, manage the daemon from the menu bar or tray, free up disk space, and know how updates work.

## 1. Use tabs well

Desktop saves tabs per workspace: open three issues in workspace A, switch to B and you see B's own tabs, switch back to A and the three are still there.

- **New tab**: `⌘T` (`Ctrl+T`). A new tab starts a new issue draft by default; each tab keeps its own draft (attachments included), and **Add title** lets you name it yourself. To keep creating issues with the same project, status, and assignee, enable **Create another** under **…**.
- **Want new tabs to open All issues**: change it under **Settings → Preferences → Issues → New tabs open**.
- **Reopen the tab you just closed**: `⇧⌘T` (`Ctrl+Shift+T`).
- **New workspace window**: `⇧⌘N` (`Ctrl+Shift+N`).
- **Pin a tab**: pinned tabs sit at the left end with no close button; unpin a tab to close it. Opening another page from a pinned tab opens a new tab.
- **Switch tabs**: `⌘1`–`⌘8` select tabs 1–8, `⌘9` the last one (`Ctrl` on Windows/Linux).

Clicking or pasting a Multica link for this deployment inside the app opens it directly in a tab instead of jumping to the browser.

::: tip Logging out clears tabs
Logging out clears every tab saved on the machine, so the next person to sign in never sees pages left by the previous account.
:::

## 2. Open outside links in Desktop automatically

When you open a Multica link to an issue, chat, project, or doc from somewhere like a chat app, the web page hands it off to Desktop automatically if you have used a compatible Desktop version on the same OS within the last 30 days.

- **Turn automatic handoff on or off**: toggle **Automatically open links in Desktop** under **Settings → Preferences** in the web app.
- **Open manually**: every issue, chat, project, and doc page has **Open in Desktop** in its **⋯** menu.
- Safari, Firefox, and in-app browsers such as Feishu show an **Open in Desktop?** card the first time; click **Open in Desktop** to confirm, and later links hand off automatically.

## 3. Turn on voice input

Voice input transcribes speech into chat, comments, replies, and descriptions when creating issues. It is **off by default** and only available in Desktop.

1. Open **Settings → Voice input** and turn on **Voice input**.
2. Download a speech model for the languages you use. Downloading needs internet; once installed, transcription runs on your computer.
3. Allow microphone access when prompted. You can pick and test the microphone on the same page.
4. How to use it (default **Tap or hold** mode): click the mic to start and click the checkmark to insert the text; or hold the mic while speaking and release to insert. Inserted text stays in the editor for you to review. In chat and comments, the send button on the recording bar, or `Enter` while recording, transcribes and sends; `Esc` cancels.
5. Want a shortcut: the voice shortcut is **unassigned by default**; bind one under **Settings → Shortcuts**.

Audio isn't uploaded for transcription, and recordings and transcripts are kept locally for 30 days by default. Under **Settings → Voice input → History** you can play, copy, retry, or delete them, and **Keep history** changes how long they're kept.

## 4. Manage the daemon from the menu bar or tray

After sign-in, Desktop starts the daemon automatically; no command needed. It uses its own profile (`~/.multica/profiles/desktop-<host>/`) and never touches the default profile you use in the terminal.

- **macOS**: there's a daemon icon in the menu bar. Click it to see active tasks (click to open), **Recent Runs**, quick entries such as New Issue, daemon logs and settings, and start/restart/stop. The run count beside the icon is off by default; turn it on in **Settings → Daemon**.
- **Windows / Linux**: click the tray icon to bring Multica forward; right-click for a menu with local active runs and daemon controls.

Desktop asks before quitting. By default the daemon keeps working in the background; with **Auto-stop on quit** enabled, quitting interrupts active runs.

::: tip Tool not detected?
First confirm the tool runs in a regular terminal and is logged in, then restart the daemon from Desktop.
:::

## 5. Free up disk space

1. Open **Settings → Storage** to see disk space used by local workspaces on this device and the automatic cleanup quota.
2. Click **Free up space** to preview what the cleanup rules would remove. Active runs are skipped.
3. To handle directories one by one, switch between **All** and **Cleanable** under **Local workspaces**, where you can reveal them in your file manager or delete them individually.

::: warning Note
Expired directories may still contain uncommitted changes or unpushed commits; save that work before confirming.
:::

## 6. Update Desktop

Auto-update is on by default and new versions download in the background. When a download is ready, an update card appears in the bottom-right corner:

- **Restart now**: restart and update right away;
- **Later**: fold it away; the update stays available at the bottom of the app rail and installs on the next quit;
- **See changelog**: see what changed.

Under **Settings → Updates** you can turn off automatic checks or check manually. On Linux only `.AppImage` auto-updates; for `.deb` and `.rpm`, install a new package from the [downloads page](https://multica.ai/download) over the old one, which also works when auto-update fails. On Windows, installing on quit opens an installer window; wait for it to close before reopening Desktop.

## 7. Common shortcuts

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Show all shortcuts | `?` | `?` |
| Search / commands | `⌘K` | `Ctrl+K` |
| Create issue | `C` | `C` |
| Toggle left / right sidebar | `⌘B` / `⌘/` | `Ctrl+B` / `Ctrl+/` |
| Toggle chat window | `⌘J` | `Ctrl+J` |
| Find in issue | `⌘F` | `Ctrl+F` |
| Send comment or message | `⌘↵` | `Ctrl+Enter` |
| Undo last issue change (within 8 seconds) | `⌘Z` or `Z` | `Ctrl+Z` or `Z` |
| Go back / forward | `⌘[` / `⌘]` | `Ctrl+[` / `Ctrl+]` |
| Open Settings | `⌘,` | `Ctrl+,` |
| Close active tab | `⌘W` | `Ctrl+W` |

On an issue you can also press single keys: `S` change status, `A` assign, `P` set priority, `L` edit labels, `R` reply. To jump to a page, press `G` then a second key: `G` `I` Inbox, `G` `T` Issues, `G` `P` Projects, `G` `C` Chat, `G` `A` Agents.

To change a shortcut, open **Settings → Shortcuts**, click the keys to the right of an action, and press the new combination when it says "Press keys". Shortcuts are saved on the current device only.

More details in the official docs: [Desktop app](https://multica.ai/docs/desktop-app), [Search, shortcuts, and preferences](https://multica.ai/docs/shortcuts)
