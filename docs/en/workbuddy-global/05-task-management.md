---
title: Managing Tasks
---

# Managing Tasks

After reading this, you can quickly find old tasks in the left sidebar, keep the list tidy with Pin, Archive, and batch operations, and pick up work in an existing task.

## 1. The Task List in the Left Sidebar

The lower part of the left sidebar lists the tasks you have created, in two sections:

- **Tasks**: recently accessed or updated tasks, with the task count to the right of the title. Only the most recent entries show by default; click **View more** at the bottom to expand the rest.
- **Spaces**: tasks grouped by workspace. Expand a workspace to review the history of a single project in one place.

Each task card shows the task title, its current status, and the last update time.

![Tasks and Spaces lists in the left sidebar](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/e1007632ac3611f1973852540008be5a.BwhDgwFi.png)

What the statuses mean:

| Status | Meaning |
| --- | --- |
| **Planning** | WorkBuddy AI is analyzing requirements and organizing the execution plan |
| **In progress** | The task is running |
| **Pending** | The task is waiting for further processing or input |
| **Completed** | The task has finished |
| **Failed** | Something went wrong and the task did not complete |

If you see **Pending**, the task is waiting for further processing or input. Open it and take a look.

## 2. Find a Task with Search and Filter

When the list grows, use the two buttons at the top of the sidebar:

1. Click the **Search button** to find tasks by title. The panel lists **recent tasks**, each showing its workspace or creation time on the right.
2. Click the **Filter button** and narrow the list with two sets of conditions:
   - **Filter status**: All statuses, In progress, Completed, Failed, Pending, Planning
   - **Filter time**: All time, Today, Last 7 days, Last 30 days
3. When you are done, click **Reset filters** at the bottom of the panel to see all tasks again.

![Filter panel: by status and by time](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/058dbf7cac3711f1973852540008be5a.D32UeQNq.png)

::: tip Find failed tasks fast
Set the status filter to **Failed** and the time filter to **Last 7 days** to see at a glance which tasks this week need another try.
:::

## 3. Single Task: Pin, Archive, and More

Hover over a task card and three shortcut buttons appear on the right:

- **Pin**: keep a frequently used task at the top of the list.
- **Archive**: tuck away a task you don't need to see. Archived tasks can be viewed later in **System Settings** > **Data Management** (see [Models and Settings](./06-settings)).
- **More** (`···`): opens the menu below.

| Action | When to use it |
| --- | --- |
| **Batch operations** | Enter multi-select mode to handle several tasks at once |
| **Open folder** | Open the folder containing the task to find its outputs |
| **Rename** | Give the task a name that's easier to recognize |
| **Save to workspace** | Keep it for the long run: enable multiple agents to collaborate, save the task persistently in the list, and open it in the IDE at any time |
| **Share task** | Share the task with others |
| **Delete task** | Delete the task from the list so it is no longer displayed |

![The More menu on a task card](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/189afd02acce11f1ac0d525400ecee81.QqHmJYty.png)

::: tip Archive or delete?
If you just want it out of sight, **Archive** it so you can find it again in Data Management. **Delete** only when you're sure you don't need it.
:::

## 4. Clean Up Tasks in Bulk

1. In any task's **More** (`···`) menu, click **Batch operations**. The list enters multi-select mode.
2. A checkbox appears before each task and workspace. Tick the items you want, or click **Select All** in the bottom action bar, which also shows how many items are selected.
3. Click **Delete** or **Archive** at the bottom.
4. When finished, click the close button on the right of the action bar to exit batch mode.

![Batch mode: select items, then delete or archive](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/27d30ce7acce11f196c6525400074c32.BWGkpaeZ.png)

## 5. Manage Workspaces

In the **Spaces** section, you can do the following with a workspace:

| Action | Description |
| --- | --- |
| **Create task** | Create a task in this workspace |
| **Open folder** | Open the folder containing the workspace |
| **Rename** | Change the workspace name |
| **Delete Workspace** | Remove the workspace from the list so it is no longer displayed |

For work on the same project, start new tasks from the workspace with **Create task**, so its task history stays in one place.

## 6. Continue in an Existing Task

Completed, failed, or interrupted tasks can all be reopened. Send another message and WorkBuddy AI continues from the existing context, so you don't start over. Typical uses:

1. The first result isn't complete enough: open the task and say what to add or change.
2. The task failed: provide the missing information (files, paths, instructions) and have it try again.
3. You want to build on the previous result: for example, after the report is done, ask for a slide deck next.

For more on follow-ups and revisions, see [Conversations and Results](./04-conversation-results).

More details in the official docs: [Task Management](https://www.workbuddy.ai/docs/workbuddy/Task-Management)
