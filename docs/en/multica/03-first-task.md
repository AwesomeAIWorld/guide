---
title: Create an Agent and Send Its First Task
---

# Create an Agent and Send Its First Task

By the end of this page you'll have created your first agent, handed it an issue, and seen it deliver a result back in that issue. Before you start, make sure the runtime from the previous page is online.

## 1. Create the agent

1. In the sidebar open **Team → Agents** and click **New agent**.
2. **Choose a runtime**: the page lists the coding tools on each computer, and only online ones let you continue. This choice decides which models you can pick later and whether skills are available.
3. **Fill in the configuration**: the only required field is **Name** (it must not match another active agent in the workspace). Description, instructions, skills, and model can all keep their defaults and be changed later.
4. Click **Create agent**.

**Success check**: your agent appears in the agent list and shows as online.

::: tip Don't want to write the configuration yourself?
Click **Let AI write it** on the configuration page. The Agent Builder asks you a few key questions in a conversation and fills in the configuration; you can edit the draft beside the conversation at any time. The button only appears when the selected runtime is online and isn't a cloud runtime.
:::

![Agent configuration step: Name, Instructions, Let AI write it, and Create agent](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-create-agent-form.1vb4ohj2e3zwf.webp)

## 2. Write the instructions (you can add them later)

**Instructions** are given to the agent on every run. They usually cover what it is and isn't responsible for, what to check first when work arrives, what it may change, how to deliver results, and when to ask a person first. For example, an agent that only reviews frontend work:

```text
You review frontend pull requests.

Read the diff and related tests first, and check only:
- React and TypeScript correctness
- Accessibility
- Consistency with existing component patterns

Do not modify code directly. Post findings in an issue comment,
ordered by severity; when nothing blocks, state clearly that the change can merge.
```

The **Description** is just a short intro for the team. It appears only in the agent list and detail page and never goes into the prompt.

Leave the **model** blank to use the runtime's or local CLI's default; once you pick a model, runs the agent picks up afterwards use it. Some tools manage models themselves and don't show a model picker.

::: warning Note
A new agent's **Access** defaults to **Only me**, so only you can give it work. To let everyone in the workspace assign it, @-mention it, or chat with it, change it to **Entire workspace**. Only the agent's owner can change Access.
:::

![Access settings: Only me, Entire workspace, Specific people](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/agent-access-settings.42x88xi1ajagy.webp)

## 3. Send your first issue

1. Click **New issue** at the top of the sidebar, or press `C`.
2. Under **Assign to** at the top, choose the agent you just created.
3. Describe the work in a sentence or two, for example "Explain how this workspace can be used." You can leave the title blank and Multica will generate one.
4. Submit. Multica creates the issue, sets the agent as the assignee, and starts executing right away.

## 4. Watch progress and results

1. Open the issue. The execution log shows the run status, and the agent's progress and replies appear in the timeline.
2. When the execution log status changes to Completed, the agent's reply appears in the timeline.
3. To see the full process, click **View transcript**.

The agent updates the issue status itself: In Progress when it starts and In Review when it delivers. A finished run doesn't mean the issue is done. Whether the issue is finished depends on its status, which you can change yourself after reviewing the result.

![The agent's reply in the issue timeline, with status In Review and completed runs in the execution log](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/quickstart-run-result.14pfehv2d_pdy.webp)

## 5. Hand an existing issue to an agent

1. Open the issue and click **Assignee**.
2. Pick an agent or a squad.
3. In the confirmation dialog, check which agent is about to start, then click **Confirm assignment**.

To settle the owner now and start later, choose **Don't start yet** in the dialog; no run is created this time.

Cases where work won't start right away:

- **The issue is in a parked status**: the **Auto-start** column under **Settings → Workflows → Status library** shows which statuses start work automatically. `todo` always does; new workspaces also auto-start for `backlog` by default.
- **It has unfinished blockers**: it starts automatically once every blocking issue is done, cancelled, or removed.
- **The runtime is offline**: the run waits in the queue and runs once the computer is back online. It never moves to another computer.

Which agents you can assign depends on their Access; the assignee picker doesn't list agents you aren't allowed to run.

## 6. Reassign or take it back

- Switching the assignee to another agent starts a new run for the new assignee.
- Switching to a member or removing the assignee doesn't call any coding tool.

::: warning Note
Changing or removing the assignee normally doesn't stop a run that's already underway. Stop it manually in the execution log when needed.
:::

## Common problems

| Symptom | Check first |
| --- | --- |
| No runtime to choose when creating an agent | Confirm the tool runs in a terminal and you're signed in, then go back to [the previous page](./02-install) to check the daemon. |
| Runtime shows offline | Keep the desktop app open; on the command-line path run `multica daemon status`, and `multica daemon start` if it isn't running. |
| Issue stays queued | Confirm the runtime the agent uses is online. When a runtime hits its concurrency limit, new runs keep queueing. |

Once that works, the next page covers day-to-day collaboration with agents on issues: [Working on Issues: Comments, @-mentioning Agents, and Quick Actions](./04-issues).

More details in the official docs: [Create and configure an agent](https://multica.ai/docs/agents-create)
