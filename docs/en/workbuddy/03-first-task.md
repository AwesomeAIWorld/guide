---
title: Start Your First Task
---

# Start Your First Task

After this page you can start a new task, pick a working folder, write a clear request, attach files, choose the right mode and model, send it off, and get your first result.

## 1. Create a new task

After signing in, go back to WorkBuddy and click **新建任务** (New task).

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/firsttask-4.CBNd0JdJ.png | Click New task on the main screen -->

Each conversation is a separate task with its own workspace and context; tasks don't affect each other.

## 2. Choose a group (working folder)

The group decides which folder WorkBuddy reads from and saves to.

1. Click **选择分组** (Choose group) in the bottom-left corner of the input box.
2. In the dropdown, search existing groups, create a new one, or pick a local folder directly.
3. Once chosen, WorkBuddy reads and writes files in that folder.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/createtask-select-group.C3x2JSfP.png | Click Choose group to search, create a group, or pick a local folder -->

You can also skip this and just start; WorkBuddy creates a separate working folder automatically and puts the results there.

::: tip Group tips
Make a separate group per kind of task, such as `发票整理` (invoices), `周报` (weekly reports), `待处理照片` (photos to sort). It keeps things tidy and lowers the risk of touching unrelated files. Pick the folder in the file picker; no need to type a path.
:::

## 3. Write a clear request

Say what you want in one sentence in the input box, for example:

- Turn this sales data into an analysis report with charts
- Sort the images in my Downloads folder by date
- Make a slide deck from these meeting notes
- Analyze this résumé and pull the key information into a table

The more specific you are, the less rework. Try to make these four things clear:

- **Goal**: what to produce, or which files to process
- **Input**: the data to analyze, the documents to reference
- **Output format**: Word, Excel, PPT or something else
- **Constraints**: style, word count, deadline and so on

Not sure how to start? Use the suggested prompts on the home page: hover over a template and the input box shows a grey preview (it won't be sent); click the template to actually fill it in, then edit as needed. To undo after typing, press `Ctrl+Z` (Windows) / `Command+Z` (macOS).

Prefer talking? Click the voice button in the input box, or use the shortcut (Mac: click or hold left `⌥`; Windows: click or hold `ALT`). Click the button again or release the key when you're done; the recognized text lands in the input box for you to edit.

## 4. Add files and context

| What you want to add | How |
| --- | --- |
| Local files | Click the upload button, or drop files anywhere on the page; up to 50 files |
| An image on the clipboard | Paste with `Ctrl/Cmd + V` |
| Part of your screen | Input box **+** > **截图提问** (Ask with screenshot); drag to select, then annotate or blur |
| Existing files, library files, the browser | Type `@` and pick from the panel |
| Meeting recordings, interview audio | Upload the audio file or paste an audio link, and say whether you want a transcript, a summary or action items |
| WeChat chat history | In WeChat's forward window tap **转发到其他应用** (Forward to other apps) and choose **腾讯WorkBuddy**; up to 3 chats at a time |

None of these are sent automatically; you can keep typing before sending. Pasting more than 3,000 characters collapses the text into an expandable item that you can click to edit.

::: tip Want it to work in web pages?
First go to **设置** (Settings) > **智能体** (Agent) > **浏览器操控** (Browser control), click **安装** (Install) and turn on the switch. After that, type `@` in the input box and choose **浏览器** (Browser) to let it operate web pages in the task.
:::

## 5. Pick mode, model, skills and permissions

### Working mode

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/task-bar-1.DUaf-Nxd.png | Choosing the working mode -->

| Mode | When to use it | How to turn it on |
| --- | --- | --- |
| **默认（Agent）** (Default, Agent) | Clear goal, you want the result directly; can modify files | It's the default |
| **仅问答（Ask）** (Ask only) | Just questions or ideas; don't let it change files | Turn on 「仅问答」 in the **+** menu on the left of the input box; a mode badge appears below the input box, click its × to leave |
| **目标模式（`/goal`）** (Goal mode) | Multi-step work such as project development, troubleshooting, batch cleanup | In Default mode type `/` and pick **目标模式** under 「指令」 (Commands), or type `/goal` |

In Goal mode, make the goal specific and measurable; avoid "optimize it" or "polish the feature". The official example:

```text
从空目录创建一个可运行的 Node.js CLI：完成初始化、实现 add/list 命令、补充测试和 README，并确保 npm test 通过
```

(Create a runnable Node.js CLI from an empty folder: initialize it, implement add/list commands, add tests and a README, and make sure `npm test` passes.)

Once sent, it starts right away; no extra instruction needed. Click the goal status bar to see progress and pause, resume, edit or clear the goal; when it's done you'll see 「目标已达成。」 (Goal achieved.). Each conversation can have only one goal at a time, and it currently works in local tasks only.

### Switching models

Several models are built in. Pick by task:

| Model | Good for |
| --- | --- |
| **MiniMax** | Excel work, data analysis, PPT generation; fast |
| **智谱 GLM** (Zhipu GLM) | Complex, multi-step, long-running tasks |
| **Kimi** | Visual tasks like screenshot analysis and image-to-document |
| **DeepSeek** | Everyday Q&A and copywriting; quick responses |
| **腾讯混元** (Tencent Hunyuan) | Chinese writing, meeting minutes, Chinese documents |

Switching models mid-conversation takes effect from the next round; changing models midway may lower quality.

### Skills and connectors

- **Skills**: choose an installed skill in the input box (e.g. PPT making, poster generation, automated reports) and it's called automatically during the task. See [Skills and Experts](./07-skills-experts) for installing more.
- **Connectors**: when a task needs data from a third-party service, connect it from the task bar and then call it in plain language. See [Connectors, MCP and Plugins](./08-connectors-mcp).

### Permissions

- **默认权限** (Default permissions): sensitive actions such as modifying files or running outside the workspace need your confirmation.
- **完全访问权限** (Full access): fewer confirmations; it can do more on its own. Once on, it applies to **every task** in the app; turning it off restores the default confirmations.

::: warning Note
When you're new, keep Default permissions and turn on Full access only for tasks you trust. Back up important files before working on them.
:::

## 6. Send it and watch it work

1. Click **发送** (Send). WorkBuddy goes straight to the conversation page and shows its progress live; each reply shows how long that round took.
2. Running tasks appear in the left sidebar, so you can switch between them anytime; running other tasks in parallel is fine.
3. If it detects it might be looping, it pauses and asks: choose **继续执行** (Continue) to keep going, or **终止请求** (Stop request) to end this request. The task itself stays, and you can keep sending messages.

## 7. Find the results

When the task finishes:

1. Open the right-hand panel to see the results.
2. The files it produced are under **查看所有产物** (View all outputs).
3. Other files created along the way are under View all outputs > **查看文件夹** (View folder).

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/firsttask-10.C8tnUQlC.png | Finding generated files under View all outputs -->

::: tip Tasks sent from your phone
Tasks sent from mobile (such as the WeChat or WeCom assistant) show up under **助理** (Assistant). See [Use WorkBuddy Remotely](./10-remote-assistant).
:::

Next, learn how to follow up, revise and check results: [Conversations and Results](./04-conversation-results).

More details in the official docs (Chinese): [新建任务栏](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Task-Bar)
