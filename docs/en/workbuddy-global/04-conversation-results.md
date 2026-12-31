---
title: Conversations and Results
---

# Conversations and Results

After reading this, you'll be able to follow up and revise results in the same task, stop a run at any time, and preview, check, and share output in the results panel on the right.

## 1. Keep talking in the same task

Once a task is created, you work with WorkBuddy in the conversation area in the middle. If something isn't right, just say what to do next. It continues from the previous context, so you don't need to repeat the background:

| What you want | Just say |
| --- | --- |
| A new request | Add another pie chart; make the font larger |
| A revision | Sort the table by sales amount; add an executive summary to the report |
| A follow-up | Export it as a PDF for me; analyze the period-over-period change |

Click the send button or press Enter to send. To add material:

- **Paste a screenshot**: `Ctrl/Cmd + V` pastes an image from the clipboard.
- **Upload files**: click the upload button, or drag files into the input box area.
- Combine files, images, and text so WorkBuddy understands the issue faster.

## 2. Watch the work, stop it any time

While a task runs, the conversation area shows:

- WorkBuddy's replies
- In-progress stage descriptions, such as "Analyzing data" or "Generating report"
- A summary of what has been generated
- Intermediate steps you can expand

If it's heading the wrong way, use the stop option in the input box area to interrupt it. After stopping you can add new instructions, adjust the request and resend, or keep going from what's already there, without starting over.

## 3. Use the top bar

Along with the task title, the top of the conversation area has four actions:

1. **Search within conversation** (`Cmd + F` / `Ctrl + F`): find keywords in the current task's conversation.
2. **Share**: share the current task with others.
3. **History**: view previous requests in the task and click one to jump to it.
4. **Artifacts panel**: open the right sidebar to view artifacts, all files, file changes, and the built-in browser.

![The conversation top bar: search, Share, History, Artifacts panel](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/4a8d0efdb75111f1b0f7525400ecee81.CSjab47S.png)

## 4. Open the results panel

Inside a task, click **Expand Right Sidebar** (the artifacts panel) in the upper-right corner of the conversation area to open the results panel; click it again to collapse it. The panel has three fixed views, switched with the view button in its upper-left corner:

| View | What it's for |
| --- | --- |
| **Artifacts** (called **Overview** on some pages) | Files the task explicitly delivered: documents, spreadsheets, presentations, images, web pages |
| **Workspace Files** | A directory tree of everything in the task's workspace |
| **Changes** | File changes recorded during the task, with a diff view of before and after |

![The view switch in the results panel: Overview, Workspace Files, Changes](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/76d201c6ace111f1a79d525400370dda.Dg0tU68g.png)

Generated files appear as tabs across the top of the panel; click the `+` next to the tabs to open more files. The upper-right corner and the file title bar also offer:

- **Fullscreen**: enlarge the results panel to full screen.
- **Collapse Panel**: hide the results panel so the conversation fills the window.
- **Open Folder**: locate the file in your system file manager (Finder on macOS, File Explorer on Windows).
- **Share**: see step 6 below.

::: tip Can't find a file?
Not every new or changed file counts as an artifact; process files and intermediate results may appear only under **Workspace Files** or **Changes**. If a file has been moved, renamed, or deleted, its artifact entry may no longer open. Check the path in Workspace Files first, and if needed, ask WorkBuddy to regenerate it.
:::

## 5. Check before you hand it over

1. **Spreadsheets**: open them right in the panel to check the headers, that the data is complete, and that the formatting looks right, without downloading first.
2. **Documents**: check the layout, headings, and body text directly.
3. **Web pages**: if the task produced a web page, a page prototype, or a locally running web app, the preview shows the current URL and a refresh option so you can see the structure, styles, and interactions live.
4. **Changes**: for code, scripts, or configuration, look in **Changes** first to see which files were touched and what changed in each before you accept the result.

![The Changes view: changed files and their edits](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/b55ea066ace111f1973852540008be5a.DsV0Q1H2.png)

::: warning Note
- The Changes view is for checking this task's edits. It isn't a backup or a full version history, and edits made by other programs or by hand elsewhere may not show up. In a non-Git workspace it may be empty or limited. Keep your own backups of important files.
- Previews are for a quick look. Before final delivery, check formatting, formulas, fonts, and interactions again in the target application.
:::

## 6. Share an artifact

1. Click the share icon on the right of the file title bar to open the share dialog.
2. The dialog shows the file name. Pick a destination: **X**, **Facebook**, **Telegram**, **Discord**, **Slack**, **Link** (copy the share link), or **Browser** (open in browser).

![The share dialog: X, Facebook, Telegram, Discord, Slack, Link, Browser](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/c32148a1ace111f1973852540008be5a.C0wgCNHn.png)

::: warning Note
Choosing any sharing method **automatically generates a public link**. Anyone with the link can open the file. Make sure the file contains nothing sensitive before you share it.
:::

When your task list grows, see [Managing Tasks](./05-task-management) for finding and resuming tasks.

More details in the official docs: [Task Conversations](https://www.workbuddy.ai/docs/workbuddy/Conversation), [View Results](https://www.workbuddy.ai/docs/workbuddy/Results), [Right Sidebar](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Right-Sidebar)
