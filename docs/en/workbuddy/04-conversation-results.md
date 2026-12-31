---
title: Conversations and Results
---

# Conversations and Results

After this page you can follow up and revise results inside the same task, take back a round you didn't like, and preview, check and share outputs in the results area on the right.

## 1. The top of the conversation area

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/conversation-6.DFW29Ov3.png | Top of the conversation area: search, share task, open right panel -->

From left to right:

- **对话内搜索** (Search in conversation): find content by keyword.
- **分享任务** (Share task): create a public link to share anywhere.
- **打开右侧面板** (Open right panel): open the results area to see outputs, files, changes and the built-in browser.

In long conversations, a vertical tick bar appears on the right of the conversation area. Each tick is one of your questions; hover to see the list and click to jump there.

## 2. Follow up and revise

Just say the next step in the same task. It uses the existing context, so there's no need to repeat background:

| What you want | Just say |
| --- | --- |
| Add requirements | Add a pie chart; make the font bigger |
| Adjust the result | Sort the table by sales; add an executive summary to the report |
| Go further | Export it as PDF; analyze the month-on-month change too |

A few handy moves:

- **Send while it's running**: new messages go into a **队列** (queue) above the input box. You can edit, delete and drag to reorder them; they're processed in order after the current round.
- **Use suggested prompts**: after each round, a next step is suggested above the input box. Click to fill it in (not sent automatically), or click **换一条** (Another one).
- **Stop anytime**: while it's running there's a stop control in the input area. After stopping you can add instructions, change the request and resend, or continue from what's there.

## 3. Point at the part you want changed

No copy-paste needed; quote content from a reply straight into the input box:

1. **Text**: select text in a reply and click **添加到对话** (Add to conversation) on the action bar; you can add a short note (optional).
2. **Tables**: hover over a table and click "Add to conversation" at the top right. Tables can also be enlarged, or saved with **下载为 CSV** (Download as CSV) or **下载为图片** (Download as image).
3. **Charts and other components**: click the Add to conversation icon at the top of the component.

You can mix text, tables and components in one message, or send just the quotes with no text.

## 4. Rewind, edit and regenerate

If a round isn't right, hover over a message you sent to see **复制** (Copy), **回退** (Rewind) and **编辑** (Edit).

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/conversation-rewind-entry.DqdLV2UA.png | Hover over your own message to see Copy, Rewind and Edit -->

| Action | Effect |
| --- | --- |
| **Rewind** | Rolls the conversation and outputs back to before this message; this message and everything after it is removed; nothing is regenerated |
| **Edit** | Rewrite this message and click **发送** (Send) to start again from here |
| **刷新** (Regenerate) | Only under the last reply; regenerates that reply and its outputs |

When editing or regenerating, if that stretch changed any outputs, it asks 「是否回退产物历史版本？」 (Roll outputs back to the earlier version?): choose **回退** (Roll back) to work from the version before this message, or **不回退** (Don't roll back) to work from the latest version.

::: warning Note
These three actions are available only after the current round ends, and only in local tasks. Rewind always shows a confirmation listing what happens to each output (rolled back to a version, deleted, and so on); read it before confirming. Some file types can't be rolled back, and the dialog marks them.
:::

## 5. Try a different direction

- **从此处开始新对话** (Start new conversation from here): click the button under a reply, or type `/` and choose **`/fork`**. You get a new conversation that keeps the Q&A and outputs up to the fork; the original stays unchanged. The new one is named 「(1) original task name」.
- **临时对话** (Temporary chat): select text and click Temporary chat, or type `/` and choose **/临时对话**, to open a tab on the right for a quick question without interrupting the main conversation. It isn't added to the task list and is deleted when you close the tab.

::: warning Note
Both the new conversation and the temporary chat **share the same workspace** as the original: change or delete a file in one and the other sees the change. Both are only available in local tasks.
:::

## 6. Check outputs in the results area

To open it, click the Open right panel icon at the top right of the window, or press `⌘ + Shift + B` (macOS) / `Ctrl + Shift + B` (Windows).

To see everything this task produced at a glance, click **任务概览** (Task overview) at the top right of the conversation area. It lists all outputs and the task's steps; click any output to open it in a new tab on the right. **查看所有产物** (View all outputs) in the conversation opens it too.

The right sidebar is organized in tabs. Click "+" in the tab bar for a new tab, then choose what to open:

| Tab | What it's for |
| --- | --- |
| **产物** (Output) | Preview deliverables such as documents, spreadsheets, PPT and PDF; several can be open |
| **打开浏览器** (Open browser) | Built-in browser for generated web pages or locally started web apps; several can be open |
| **查看文件夹** (View folder) | Browse the working folder as a tree to check files landed in the right place |
| **查看变更** (View changes) | Lists the files it changed and the exact diffs; review here first for code, script or config tasks |
| **打开终端** (Open terminal) | Run commands on the right |

Handy shortcuts: `Cmd+T` / `Ctrl+T` opens a new tab, `Cmd+W` / `Ctrl+W` closes the current one; the full-screen button at the right of the tab bar fills the window, and `Esc` exits.

::: tip Circle what to change on a web page
In the built-in browser, click **元素选择与标注** (Select & annotate elements) to the right of the address bar. Click an element or drag to select an area, add a note, then click **发送 (N)** (Send) in the floating menu to show it exactly what to change.
:::

## 7. Work with outputs: open, rename, share, upload

Hover over an output card in the conversation, or right-click it, to get the action menu:

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/conversation-link-context-menu.Bi45owNT.png | Action menu on an output card -->

| Menu item | What it does |
| --- | --- |
| **打开文件夹** (Open folder) / **在默认应用打开** (Open in default app) | Show it in your file manager, or open it with the system's default app |
| **添加到对话框** (Add to input) | Add the file as a quote in the input box so you can ask for changes |
| **复制路径** (Copy path) / **另存为** (Save as) | Copy the local path, or save a copy elsewhere |
| **上传到云端** (Upload to cloud) | Upload to the library, Tencent Docs, ima, Lexiang knowledge base and so on (Tencent Docs, ima and Lexiang need authorization first) |

Also:

- **Rename**: double-click the file name in the output's title bar, type a new name and press `Enter`; the extension stays the same. Only works for files inside the current workspace in local tasks.
- **Share**: while previewing an output, click the share icon at the top right to **发送链接** (Send link), **发送文件到微信** (Send file to WeChat) or **发送文件到企业微信** (Send file to WeCom). The last two need the matching app installed and signed in on this computer.
- **How links open**: links in the results area open in the built-in browser by default. To change it, go to **设置** (Settings) > **通用** (General) > **链接打开方式** (Link opening), and choose **内置打开** (Built-in), **智能打开** (Smart) or **外部打开** (External).

## 8. Open a file in its own window

**在独立窗口打开** (Open in separate window) on an output card puts the file in WorkBuddy's standalone file browser. You can also make WorkBuddy the default app for a file type, or right-click a file and choose **打开方式** (Open with) > **WorkBuddy**.

In that window you can read and edit at the same time: Word, Excel and PPT save manually with `Ctrl + S` / `Command + S`, and Markdown saves automatically. Click **和 WorkBuddy 对话** (Chat with WorkBuddy) at the top right to open the AI panel, then quote text from the document and ask it to summarize, rewrite or polish this file.

::: tip
Editing Word, Excel and PPT requires signing in. If you see "file is in use" or "the file was changed elsewhere", choose **另存为** (Save as) first so you don't overwrite anyone's changes.
:::

Next: [Tasks and Projects](./05-tasks-projects).

More details in the official docs (Chinese): [任务对话](https://www.workbuddy.cn/docs/workbuddy/Conversation), [结果查看](https://www.workbuddy.cn/docs/workbuddy/Results)
