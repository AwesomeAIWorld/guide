---
title: Permissions, models, and memory settings
---

# Permissions, models, and memory settings

After this chapter you'll know which permission mode to use, how to read permission prompts, how to pick a model for a task or bring your own, and how to manage WorkBuddy's memory and archived data.

## 1. Open Settings

- Signed in: click your **头像** (avatar) at the bottom of the left sidebar, then **设置** (Settings) in the menu.
- Universal entry: **帮助** (Help) > **设置** (Settings) in the top toolbar, available before and after sign-in.
- Can't sign in: on the sign-in screen, click **网络代理** (Network proxy) at the bottom. It opens **通用** (General) > **网络代理** (Network proxy) directly so you can troubleshoot your network.

Settings opens in its own window and doesn't affect tasks running in the main window. Changes take effect immediately, no restart needed. If you can't remember where something is, use **搜索设置项** (Search settings) at the top left, for example typing "代理" or `proxy`.

## 2. Choose a permission mode

The permission button sits permanently at the bottom of the input box and shows **默认权限** (Default permissions) by default. Click it to see the explanation, and use the **允许完全访问** (Allow full access) switch to move between the two modes. You can switch even while a task is running, and the change applies to the next operations right away.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/permission-menu.D2eTfMb0.png | Permission entry and status panel at the bottom of the input box -->

- **Default permissions** (recommended for daily use): the boundary is this task's **工作空间** (workspace: the folder you chose when creating the task, or the task folder created automatically). Ordinary file operations inside it run directly; writing to sensitive paths, deleting important files or deleting in bulk, running scripts and commands, and network access pause and ask you first.
- **Allow full access**: turns off those confirmations, so file operations, terminal commands, and internet access all run directly. It applies to **all tasks in the current client** (including ones created later) and doesn't carry over to other devices. To turn it on you must tick the risk acknowledgement and then click **允许完全访问** (Allow full access).

::: warning Note
Only turn on full access briefly, in trusted, recoverable, isolated environments (such as Docker, a virtual machine, or a throwaway folder), and turn it off when done. Don't use it with client data, financial data, or the only copy of a file, or for bulk deleting, renaming, or overwriting files.
:::

::: tip Getting the most from Default permissions
Before working with important material, create a separate folder for the task and put only copies of the files to process in it, for example `周报整理` (weekly report) or `发票归档` (invoice archive). Default permissions reduce mistakes, but they don't replace backups.
:::

## 3. Read the permission prompt

When a confirmation prompt appears under Default permissions, its title states the reason (for example "删除文件命中询问规则，需要确认。", meaning a file deletion hit an ask rule and needs confirmation). The specific **文件** (file) or **网址** (URL) is shown below; click it to see the full path. Check three things before deciding:

1. **What it does**: writing a file, deleting a file, or running a script.
2. **Scope**: whether the path is inside this task's workspace, and whether it could touch your desktop, Downloads folder, or project source code.
3. **Reason**: whether this step is really necessary.

If in doubt, cancel. WorkBuddy won't run that step, and you can ask it to first list the files it would change or delete, make a preview or backup, or explain the script before running it. Grants like "本次会话内始终允许" (Always allow in this session) apply only to the current session. **查看拦截规则** (View block rule) at the top right takes you to the matching rule in **设置** (Settings) > **安全中心** (Security center).

### Workspace trust

The first time you open a workspace that contains a development config folder (such as `.codebuddy`), a trust dialog appears:

- **正常打开** (Open normally): adds it to the trusted list; you won't be asked again.
- **以「受限模式」打开** (Open in Restricted mode): you can still browse, search, and edit files, but its settings, rules, commands, and scripts aren't loaded automatically. You can trust it later from the entry shown in the interface.

### A few Security center items worth knowing

You can fine-tune further in **设置** (Settings) > **安全中心** (Security center):

- **自动备份** (Auto backup; on by default, keep it on): takes a snapshot before the Agent modifies an existing file. Click **打开备份目录** (Open backup folder) to view them; useful for rolling back quickly when the Agent gets something wrong.
- **敏感保护** (Sensitive data protection; on by default): detects keys, credentials, and other sensitive information, and when it finds some, asks you to allow, allow with encryption, or block.
- **工具管控** (Tool control): enable or disable, one by one, the tools and MCP services the Agent can call.

## 4. Pick a model for the task

The model picker offers three modes:

| Mode | Best for |
| --- | --- |
| **快速模式** (Fast) | Simple, clear tasks such as everyday questions, format conversion, and polishing copy; fastest and cheapest |
| **均衡模式** (Balanced) | Most tasks, such as writing documents, analyzing data, and multi-file code changes; pick this when unsure |
| **极致模式** (Max) | Complex tasks such as cross-module refactoring and multi-step reasoning; a bit slower but more reliable |

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/model-mode.9NY4y8fJ.png | The three modes in the model picker -->

A few handy details:

- **思考强度** (Thinking intensity) is preset sensibly; you usually don't need to change it.
- Click the context-usage ring in the input box to switch tiers at the bottom of the "上下文用量" (Context usage) panel (such as **默认 / 适中 / 超长**, Default / Medium / Extra long). A bigger window costs more per turn, so keep the default and only go bigger for very long documents. The tier applies to the current task only.
- Hover over a model to see its "繁忙程度" (busy level). If it shows **极度拥堵** (Severely congested, red), switch to another model.
- **设置** (Settings) > **智能体** (Agent) > **经济模式** (Economy mode) compresses context automatically in long conversations. Keep it on, and only turn it off when the model must keep the full context.

### Bring your own model

In **设置** (Settings) > **模型** (Models) you can add, edit, and delete custom models through the interface, without editing config files:

1. Click to add a model and choose from the provider list (or choose **自定义API**, Custom API). The URL, model list, and capability flags fill in automatically; add your **API Key** and save.
2. To run open-source models on your own machine, use **Ollama** (listens on port 11434 by default). Code and conversations stay on your computer, it works offline, and no API Key is needed.
3. For a service not in the list, choose **自定义/Custom** and enter the URL, API Key, and model name by hand. If a gateway or proxy changes the path, turn on **自定义协议** (Custom protocol) in the advanced settings.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/model-1.BuUbNA6x.png | Settings > Models: managing custom models -->

Once saved, custom models appear in a custom group in the conversation's model picker. If one is greyed out with a message that the endpoint or API key isn't configured, click **前往配置** (Go to settings) and fill it in.

::: warning Note
API Keys are stored only locally; don't share them. Any cost of a custom model is paid by you to the third party, so keep an eye on usage in that account.
:::

## 5. Manage memory

Memory extracts facts, preferences, relationships, and follow-ups from your conversations, organized once a night, and later tasks refer to the relevant parts. Only you can see it. Entry: **头像** (avatar) > **设置** (Settings) > **记忆与进化** (Memory & evolution).

- **生成对话记忆** (Generate memory from conversations) is on by default; turning it off stops new memories from being extracted.
- **View**: open the generated memory summary.
- **Edit**: click the edit icon at the top right and tell WorkBuddy in conversation what to remember or forget.
- **Delete**: click the delete icon at the top right to clear the current memory.
- **Import**: click **开始导入** (Start import), copy the sample prompt into another AI product, paste the result back, and click **添加到记忆** (Add to memory).

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/memory-2.CmT1pEqr.png | Edit and delete icons at the top right of the memory page -->

::: tip Tip
Memory is summarized automatically by the model and may be off or out of date, so verify it before relying on it for important decisions. Deleting or turning off memory doesn't retroactively withdraw outputs already produced.
:::

## 6. Manage shared files and archived tasks

Go to **头像** (avatar) > **设置** (Settings) > **数据管理** (Data management):

- **我分享的文件** (Files I shared): copy a share link, download the file, or stop sharing. Once you stop, others can no longer open it via the link.
- **已归档任务** (Archived tasks): choose **取消归档** (Unarchive) to return a task to the task list, or delete it (asks for confirmation; once deleted it can't be viewed or continued).

**设置** (Settings) > **通用** (General) also has two handy switches: **运行时防止系统休眠** (Prevent sleep while running; on by default, keeps your computer awake while local tasks run), and **通知** (Notifications: system notifications when a task completes, needs confirmation, or is interrupted; click **前往系统设置**, Open system settings, to enable desktop notifications).

More details in the official docs (Chinese): [默认权限与安全沙箱](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Permission-Modes), [模型配置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Model), [系统设置](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Setting), [记忆](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Memory)
