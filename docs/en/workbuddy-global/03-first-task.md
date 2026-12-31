---
title: Your First Task
---

# Your First Task

After reading this, you'll know your way around WorkBuddy's main window, be able to choose a mode, workspace, and permission level, send your first task in one sentence, and keep several tasks running at once.

## 1. Get to know the main window

After signing in you land on the new task page, with a greeting, a mode switch, skill shortcuts, and the input box. The window has three areas:

| Area | What it's for |
| --- | --- |
| **Sidebar** | The upper section holds the main entry points: **New Task**, **Assistant**, **Experts · Skills · Connectors**, **Automation**, and **More**. The lower section lists your **Tasks** and **Spaces**, with search and management options. Your avatar is at the bottom |
| **Conversation Area** | The main workspace in the middle: the task title bar, the message list, and the input box |
| **Results Panel** | The panel on the right, showing artifacts, workspace files, changes, and previews. Use the toggle in the task title bar to expand or collapse it |

![The new task page: sidebar, mode switch, and input box](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/9691e1b0b01b11f18d3852540008be5a.Bvno1l35.png)

## 2. Five steps to a task

The new task bar is the single entry point for local tasks. The flow is:

**Select mode > Select model > Set directory > Choose skills > Describe task**

Only "Describe task" is required; everything else can stay on its default.

![The new task bar](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/2765f6a6b73e11f19d60525400370dda.BKZW0qdw.png)

### Select a mode

At the top of the page you can switch between **Daily Office** and **Code Development** (the task bar docs also call them Office Mode and Coding Mode). Daily Office is the default. Use Daily Office for documents, spreadsheets, and PPTs; use Code Development for writing code and working in a codebase.

### Select a model

Choose the AI model in the lower-right corner of the input box. **We recommend "Auto"**: WorkBuddy picks a suitable model for the task type.

::: tip Pasting screenshots? Check the model first
Only models that support image input can understand screenshots you paste or images you upload. The models available to you are whatever the list in the app shows; you can check them in **Settings > Models**.
:::

### Set the workspace

**Set the working directory before you start.** WorkBuddy reads and saves files there, and the permission system uses it to judge whether an operation is out of bounds.

1. Click **Select Workspace** below the input box.
2. In the panel that opens, pick an existing workspace; use the search box to find one by name.
3. If none fits, click **New Workspace**, or click **Open Local Folder** to choose a directory on your computer (pick it in the file picker; no need to type a path).
4. You can also skip this and start the task directly. WorkBuddy creates a separate directory and generates the results there.

![The Select Workspace panel: search, New Workspace, Open Local Folder](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/55a31389ac3411f1ac0d525400ecee81.Cg5uaHvv.png)

::: warning Note
When working with important material, make a separate folder for the task and put only **copies** of the files to process in it. Keeping separate directories per task type, such as `Invoice Organization`, `Weekly Reports`, and `Photos to Process`, also helps. Default permissions reduce mistakes but don't replace backups.
:::

### Choose skills (optional)

Select an installed skill in the dialog box and WorkBuddy calls it while it works, for example PPT creation, poster generation, or automated reporting. You can also type `/` in the input box to call skills and commands. Enable only the skills the current task needs. For installing skills and using experts, see [Skills and Experts](./07-skills-experts).

## 3. Write a good one-sentence request

Describe what you need in one sentence in the input box, for example:

- Generate an analysis report with charts based on this sales data.
- Organize the images in the Downloads folder and categorize them by date.
- Generate a PPT based on these meeting minutes.
- Analyze this resume and extract key information to generate a table.

To get it right the first time, include these four things:

- **Goal**: what content to generate, or which files to process
- **Input**: the data to analyze and documents to reference
- **Output format**: Word, Excel, PPT, or something else
- **Constraints**: style requirements, word limits, deadlines, and so on

To add material:

| Method | How |
| --- | --- |
| Reference context | Type `@` to reference files and other information from the conversation |
| Call skills and commands | Type `/` |
| Paste a screenshot | `Ctrl/Cmd + V` pastes an image from the clipboard |
| Upload a file | Click `+` in the lower-left corner of the input box, or drag files into it |

## 4. Check permissions, then send

At the bottom of the input box is a persistent permission button, shown as **Default Permission** by default. Glance at it before you send:

- **Default Permission**: low-risk steps run automatically. WorkBuddy pauses for your confirmation before writing to sensitive paths, deleting important files or deleting in bulk, running scripts or commands, or accessing the network. If you cancel, that step doesn't run, and you can ask for a safer approach, such as listing the files to delete first.
- **Allow Full Access**: turn on this toggle from the permission button and a **Confirm allowing full access?** dialog appears. Once confirmed, file operations, terminal commands, and internet access are no longer confirmed step by step.

![The permission button and the Allow Full Access toggle at the bottom of the input box](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/42173ad1b73f11f198a2525400df33b8.IXPMNu2R.png)

::: warning Note
Full Access is a **global switch**: once on, it applies to every existing and new task in the current app (it does not carry across devices). Use it only briefly in isolated, recoverable environments such as Docker, a virtual machine, or a disposable working directory, and turn it off when you're done.
:::

Finally, click **Send** or press Enter, and WorkBuddy starts working on its own.

## 5. After the task starts

1. The new task appears in the **Tasks** list on the left.
2. The conversation area shows the work and its output as it happens.
3. The results panel on the right shows artifacts, all files, changes, and previews, depending on the task type.
4. The conversation area offers entries for **viewing all artifacts** and **viewing all changes** so you can jump straight to them.

Each task is independent, with its own workspace and context. You can open one task for a proposal, another for organizing data, and another for replying to email (click **New Task** in the sidebar), let them run in parallel, and switch between them in the sidebar to check progress.

Next, learn how to follow up and check results: [Conversations and Results](./04-conversation-results).

More details in the official docs: [Create tasks](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Task-Bar), [Creating a Task](https://www.workbuddy.ai/docs/workbuddy/Create-Task)
