---
title: Scheduled Tasks
---

# Scheduled Tasks

After reading this, you can have WorkBuddy AI do work on a schedule (for example, an AI briefing every day at 09:00 or a weekly report every Friday), and you will know how to test-run, pause, and check the results of each run.

## 1. Open the Automation Page

Click **Automation** in the left sidebar. This page shows your configured tasks, their status, and historical execution records. There are three ways to create a task: start from a template, fill it in manually, or just ask in a conversation.

![Automation page with task templates](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/7583354cb74411f1a83052540008be5a.ByzQhNa-.png)

## 2. Option 1: Start from a Template (Fastest)

1. Pick one of the **task templates** on the Automation page, such as Daily AI News or Weekly Work Report.
2. Modify the prompt, execution time, and workspace, then save.

::: warning Note
A template is only a starting point. It does not automatically include the data or permissions the task needs. For example, if a weekly report template needs to read repository information, confirm repository access first; if it organizes local files, add the exact paths.
:::

## 3. Option 2: Create Manually (When You Need Precise Control)

Click **Add** on the page and fill in the dialog:

![Add automation dialog: name, prompt, workspace, permissions, schedule, and validity](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/5caae213b74411f18492525400380f7d.d9gT8Wl7.png)

1. **Name**: Include what the task does so you can tell tasks apart, such as "Daily AI Briefing".
2. **Prompt**: Describe the goal, data sources, processing scope, and output requirements.
3. **Workspace**: The directory the task runs in, which files it reads, and where results are saved.
4. **Model and Skills**, **Experts and Connectors**: Choose as needed. Complete the connection and authorization for any external service first.
5. **Execution Frequency**:
   - **Run once**: Pick a date and time; the task runs only once.
   - **Recurring**: Daily, weekly, biweekly, monthly, or yearly, plus the time.
   - **Interval**: Every N hours, optionally limited to certain days of the week.
6. **Validity Period**: Start and end dates for a recurring task. Without one, the task keeps triggering on schedule until you pause or delete it.
7. **Permission Settings**: Check carefully when the task modifies files, runs commands, or operates external services.

An example you can copy as is:

- **Name**: Daily AI briefing
- **Execution time**: Every day at 09:00
- **Prompt**:

```text
Search public AI industry news from the past 24 hours and select up to 5 important updates. Each item must include a title, brief description, publication date, and source link. Prioritize citing original sources. If fewer than 5 items are available, output the actual number. Save the results as a Markdown file named with the date in the workspace. If no information can be obtained, explain the reason and do not fabricate content.
```

::: tip Make the prompt self-contained
The automation runs later and cannot see your current context. Spell out file paths, data sources, and output requirements, and avoid vague lines like "Handle it the same way as before" or "Organize that file." If you need a file, state its format and save location.
:::

## 4. Option 3: Just Ask in a Conversation

Describe the task and the time directly to WorkBuddy AI, for example:

```text
At 17:00 every Friday, summarize the work records of the current week in the specified workspace, organize completed items, to-do items, and issues that require attention, and generate a Markdown weekly report. Keep the original files and do not overwrite existing weekly reports.
```

Afterwards, go back to the **Automation** page and verify the execution time, workspace, and prompt.

## 5. Test First, Then Let It Run

Once created, manage the task on the Automation page:

| Operation | What it's for |
| --- | --- |
| **Test Run** | Run it once manually to check the prompt, data sources, and output |
| **View Run History** | See the status of each run and open a record to check its output |
| **Modify Configuration** | Adjust the prompt, execution time, and so on, then save |
| **Pause/Resume** | Stop future scheduled runs but keep the configuration; resume when needed |
| **Deletion** | Remove the task and stop future runs |

::: warning Note
A **Test Run** actually executes the task: file writes, commands, and external service operations really happen. For the first test, use copies of your data and limit the scope.
:::

## 6. Keep It Running Reliably

- **Keep the computer and client running**: At execution time the computer must be on, not asleep, and running WorkBuddy AI. Tasks that need the internet also need a working connection.
- **Don't widen permissions just to save clicks**: With default permissions, some operations may wait for your confirmation; with full access, some may no longer ask step by step. Check the prompt, file paths, and connector authorizations before creating.
- **Save results to new files**: For batch modifications, moves, or overwrites, verify on a copy first.
- **Triggered on time doesn't mean succeeded**: Missing files, expired authorizations, or unavailable services can all break a run. Check the run history.
- **Generating a file is not sending it**: To send messages or emails or upload files, confirm the capability is available and define the recipients and scope.

More details in the official docs: [Automation](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Automation)
