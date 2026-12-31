---
title: Managing tasks and projects
---

# Managing tasks and projects

After this chapter you'll be able to find past tasks quickly, use groups to keep tasks together with local folders, collaborate with colleagues in projects, and, when coding, run several tasks side by side in Worktrees.

## 1. Find past tasks

The task list in the left sidebar has three sections from top to bottom: **置顶** (Pinned), **最近** (Recent), and **分组** (Groups). Click a task card to return to its conversation and results. If you keep sending messages in an existing task, WorkBuddy continues from the earlier context. So when a result isn't complete enough, a run failed and needs more information, or you want to build on an old result, you don't need to start over.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/task-management-1.CFj05PCS.png | Left task list: Pinned, Recent, Groups -->

Once you have many tasks:

1. Click **搜索** (Search) at the top left of the window (or press `⌘+K` / `Ctrl+K`) to open global search. It searches tasks, groups, outputs, and Library content at once. Use `↑` `↓` to pick a result, `Enter` to open it, and `Esc` to close.
2. Click **筛选** (Filter) next to it to narrow the list by status (in progress, completed, failed, etc.) or by date. Reset the filter when you're done.
3. Press `⌘+[` / `⌘+]` (Windows: `Ctrl+[` / `Ctrl+]`) to switch to the previous / next task, and `⌘+Shift+E` / `Ctrl+Shift+E` to locate the current task.

Small badges on the right of task rows tell you which ones need attention: **待确认** (Awaiting confirmation: stopped and waiting for you to confirm or add information), **已完成未读** (Completed, unread), **失败** (Failed: red exclamation mark), and **进行中** (In progress). When a section is collapsed, its title row shows the one that needs attention most; click it to expand and jump to that task.

::: tip Change shortcuts
Click your avatar at the bottom of the left sidebar and go to **设置** (Settings) > **快捷键** (Shortcuts) to adjust the default shortcuts.
:::

## 2. Organize tasks: pin, rename, archive, delete

Hover over a task row and click "⋯", or right-click the row, to open its menu. Common items:

- **置顶** (Pin): keep frequently used tasks at the top.
- **重命名** (Rename): give it a clearer title.
- **分享任务** (Share task): generate a public link to send to others.
- **打开文件夹** (Open folder): open the task's folder directly (cloud tasks don't have this item).
- **归档** (Archive): put away tasks you don't need for now; you can find them later under **系统设置** (Settings) > **数据管理** (Data management).
- **永久删除** (Delete permanently): removes the task from all devices and can't be undone. Deleting a running task stops it first.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/task-management-8.BINYYMbp.png | The "⋯" menu on a task row -->

To handle several tasks at once, right-click a task row, choose **批量操作** (Batch actions), tick the tasks, and use the buttons at the bottom such as **永久删除** (Delete permanently). In batch mode, `X` / `Space` ticks a task, `⌘+A` / `Ctrl+A` selects all, `E` archives, and `Delete` deletes (both ask for confirmation first). Running tasks can't be ticked; wait for them to finish or stop them first.

::: warning Note
Deletion can't be undone. If you might need a task later, choose Archive instead.
:::

## 3. Use groups to keep tasks and local folders together

When you're juggling several projects, groups keep tasks apart. You can also link folders on your computer to a group so WorkBuddy refers to the material in them and saves output there.

1. Create a group: when creating a task, click **新建分组** (New group) in the group picker below the input box; or hover to the right of the "分组" (Groups) title in the left sidebar and click **新建分组** (New group).
2. Enter a group name and, if needed, click **关联电脑上的文件夹** (Link a folder on this computer) to add folders (up to 16 per group). With several folders, the one marked "主要" (Primary) is referred to first and receives output by default. You can make another folder primary at any time with **设为主要** (Set as primary).
3. Put tasks into a group: drag a task onto the group, or choose it under **移动到分组** (Move to group) in the "⋯" menu. To take it out, choose **移出分组** (Remove from group). A task keeps its context when it changes group.
4. Already working in a group and want a separate task: hover over the group and click **新建任务** (New task) on the right. The new task goes into that group automatically.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/task-management-12.DJWnWCWd.png | Linking folders on your computer to a group -->

A group's right-click menu also has **编辑分组** (Edit group: rename, add or remove folders) and **移除分组** (Remove group). Removing only dissolves the group; it doesn't delete its tasks or local files.

::: tip Tips
- Tasks already in a group don't show again under Recent by default. Click "···" to the right of Recent to change **隐藏其他分区的任务** (Hide tasks from other sections).
- Click "···" to the right of the Groups title to switch from **更新时间排序** (Sort by update time) to **手动排序** (Manual sort), then drag to reorder. The Recent and Groups sections can also be dragged to swap places.
- After linking a new folder to a group, only newly opened sessions use it; sessions already open keep their original folder scope.
:::

## 4. Collaborate with your team in projects

**项目** (Projects) are for team collaboration: they gather instructions, connectors, experts, skills, and materials in one place, and members' tasks in the project pick up these settings automatically. The entry sits under **发现** (Discover) in the left sidebar by default.

1. Open the Projects page and click **+ 新建项目** (+ New project) at the top left.
2. Enter a project name (required) and, as needed, instructions (global rules for the AI), connectors, skills, and experts. You can also pick a preset from the **选择模版** (Choose template) dropdown above the instructions and edit from there.
3. On the project details page, click **邀请** (Invite) at the top right and send the copied link to colleagues. After they apply, a project admin approves them in the message center.
4. Type in the input box at the bottom of the project details page to start a task. The project instructions, project Library, and your personal memory are brought in automatically.
5. Click **资产** (Assets) at the top of the project details page to upload local files, or upload task outputs to the cloud and store them as project assets for later tasks to refer to.

The top bar of a task conversation has two more collaboration buttons: **邀请成员** (Invite members) sends others a link into the current task; **流转** (Hand off) packages the task outputs, progress summary, and more for the person taking over, so they don't need the background repeated.

::: tip Connectors in projects
Connectors come in **公共授权** (Shared authorization: configured once by an admin and shared by everyone) and **个人授权** (Personal authorization: each member authorizes their own account). In collaborative tasks only shared-authorization connectors are available, so check that the project has them set up before you start collaborating.
:::

## 5. Coding: switching branches and Worktree parallel tasks

When the workspace is a Git repository, the new-task page shows the current branch:

1. Click the branch picker to switch to another local or remote branch; search is supported. After switching, you'll be asked to confirm when you send the task.
2. If you have uncommitted changes, the confirmation dialog offers three options: **Commit 到当前分支** (Commit to current branch: the default and safest), **Stash 变更** (Stash changes), and **丢弃变更** (Discard changes: asks you to confirm again).

To push several independent changes forward without them interfering (a new feature, a bug fix, an experiment), use Worktrees:

1. Enter the task prompt on the new-task page.
2. In the branch menu, turn on **本次使用 Worktree** (Use Worktree this time); it's off by default.
3. Pick a base branch under **Base Branch（基础分支）** (Base Branch); the default is the local main branch (such as main).
4. Send the prompt and wait for creation to finish (large projects may take tens of seconds to a minute). The Agent then starts automatically.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/worktree-task-2.DnmKDCpl.png | Turning on "Use Worktree this time" in the branch menu and choosing a base branch -->

WorkBuddy creates a separate directory under `~/WorkBuddy/Worktrees` and a new branch named like `workbuddy/{base-branch}-{8-char random hash}` (for example `workbuddy/main-a3f8c2b1`). These tasks show a fork icon in the list, and clicking the branch badge copies the branch name. The base branch can't be changed after creation, and uncommitted changes aren't carried into the new task.

Worktrees take up disk space: click "..." and choose **清理 Worktree** (Clean up Worktrees). You can clean by 3 / 7 / 14 / 30 / 60 days or choose **清理所有 Worktree** (Clean up all Worktrees), then click **查看清理详情** (View cleanup details) to review before running it. Worktrees with uncommitted or unpushed changes are skipped by default, and when a repository reaches 25 Worktree tasks, creating a new one also prompts you to clean up.

::: warning Note
Cleanup can't be undone. Plain tasks are enough for small changes and one-off questions, and the Worktree switch doesn't appear for non-Git projects.
:::

More details in the official docs (Chinese): [任务管理](https://www.workbuddy.cn/docs/workbuddy/Task-Management), [项目](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Project), [Git 集成和并行开发](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Worktree-Task)
