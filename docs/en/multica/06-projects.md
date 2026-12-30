---
title: Projects, Lead Agents, and Workflows
---

# Projects, Lead Agents, and Workflows

After reading this, you can create a project, hand the goal to your own Lead Agent to split up and dispatch, attach a code repository, and use a workflow so issues hand off step by step automatically.

## When you need a project

A project fits a goal that takes several issues to finish, such as a feature delivered in stages or a migration. Work a single issue can describe doesn't need a project.

In a project you only state the goal and the limits. Your **Lead Agent** (the agent you talk to in this project) proposes a plan, hands issues to agents and squads, follows progress, and comes back when it needs you to decide or accept something. Your conversation with it is visible only to you; the **Overview**, **Issues**, **Activity**, and **Resources** are shared with everyone who can access the project.

## 1. Create a project

1. Open **All projects** and click **New project**.
2. Enter a title, and in the description write what every run should know: the goal, technical boundaries, and delivery conventions. The project description enters the context of every agent run in the project; requirements for a single issue belong in that issue. For example:

   ```text
   Sample feedback app.
   Add CSV export to the feedback list and deliver a version I can run locally.
   Do not deploy or publish anything.
   ```

3. Attach the code (see step 3 below): paste a repository URL under **Repos**, or on desktop pick a folder with **Local folder**.
4. Under **Your Lead Agent**, choose the agent you'll talk to. Multica doesn't preselect one, and the choice affects only you.
5. Click **Create project**. Your private **Chat** is on the left, with the shared **Issues** and **Overview** on the right. If your Lead Agent is online, it writes first; if not, you can leave a message and it replies once its runtime is back.

::: tip Lead and Lead Agent are different things
**Project lead** is the person responsible for the project as the whole team sees it; it can be a member or an agent, and setting it doesn't assign issues or start any work. **Your Lead Agent** is your personal conversation partner. Each member picks their own and can switch it anytime from the chat header, keeping the conversation.
:::

## 2. State the goal and confirm the plan first

You don't need a task list. Say what you want and where to stop:

```text
Add CSV export to the feedback list.
Give me a version I can try, and don't ship it yet.
Suggest how to split the work first, and wait for my OK before creating issues.
```

Before agreeing, check that the plan stops at a version you can try with no deployment step, and that each issue has one assignee and a clear result. Once you confirm, have it create the issues and start; the new issues appear on the right.

You can then go do something else, but keep the computer running the work online. In the sidebar, a blue dot on the project means a new reply, and a red dot means a failed run. Questions an agent asks on an issue arrive in your [inbox](./05-chat-inbox).

In the end, don't rely on the summary: pull the code and run it yourself. If something is off, describe what you expected in the chat and your Lead Agent sends it back; if it's right, merge the pull request or branch and mark the issues done.

## 3. Attach a code repository or local directory

On the project page, click **Add** under **Resources**:

- **GitHub repository**: search for a repository already linked to the workspace, or paste any Git URL the runtime can reach. Pasting a branch link (such as `https://github.com/owner/repo/tree/branch`) fills in the repository and starting branch separately. A project can link several repositories.
- **Local folder...** (desktop only; the local daemon must be online): pick the folder, then choose **Edit directly** or **Run in parallel**, and click **Add folder**.

| Mode | What happens |
|---|---|
| **Edit directly** | The agent edits your directory directly, one run at a time |
| **Run in parallel** | Each run works in its own git worktree, runs can happen concurrently, and your working copy isn't touched; the result is an `agent/…` branch in your repo that you review and merge yourself |

::: warning Note
Local directories are for special cases, such as a repository of tens of gigabytes that can't be re-cloned for every run. Use a GitHub repository for an ordinary repo you can clone. In **Edit directly** mode, the agent sees and modifies your current branch and uncommitted files, and Multica doesn't switch branches, stash, commit, or push for you.
:::

A project can link at most one local directory per computer (daemon), and only agents on that computer can use it.

## 4. Turn on check-ins (optional)

For longer-running work, click **Check-in** (the clock) in the chat header, turn on **Automatic check-ins**, and choose how often: `30 min`, `1 hr`, `4 hr`, or `Daily` (default `4 hr`). Your Lead Agent then reviews the project on that schedule and writes in your private chat only when there's something to say.

- Check-ins are off by default for every member, and your settings don't affect anyone else. **Run now** starts one immediately.
- A check-in asks you before it creates issues or edits the Overview.
- Check-ins pause after 5 days without activity; send a message to resume them. They stop when the project is completed, cancelled, or archived.

## 5. Hand off issues automatically with a workflow

A workflow sets the steps a project's issues go through and who takes over at each one. For example: development goes to an engineering agent, review to a review agent, and acceptance to a team member. Projects that don't choose a workflow use **Default**: every status is available and nothing is handed off automatically.

**Create a workflow** (requires a workspace `owner` or `admin`):

1. Open **Settings → Workflows**, click **New workflow**, and start blank or from the **Delivery**, **Content**, or **Community** template.
2. Name it and choose its status columns; drag the middle columns into order.
3. Select a column and, under **On entering, hand to**, choose who takes the issue when it enters: keep the current assignee, an agent or squad, a member, or the **Project lead**.
4. For an agent step, describe what it should do in **What this step does**. Type `#` to reference another step, such as "send UI changes to #QA".
5. Set the **Next step**: **By instructions** (the agent decides where the issue goes from the instructions) or **Set routes** (set **When done, move to** and **If rejected, send back to**).
6. Preview the brief the agent will receive, then save.

**Use it in a project**: open the project and choose its **Workflow**. The confirmation shows which issues keep their status; for statuses the new workflow doesn't have, pick where those issues should go. Switching workflows doesn't hand off issues or start agents by itself.

From then on, changing an issue's status or dragging its card to another column triggers that step's handoff. Note that a run finishing doesn't move the issue on its own: the member or agent handling the step updates the status.

::: tip Workflow changes affect every project using it
A workflow can be shared by several projects, and changes saved in **Settings → Workflows** apply to all of them. To change just one project, duplicate the workflow and select the copy in that project.
:::

## 6. Bring in a teammate

Send a teammate the project link (for a private project, add them under **Access** first). They see the same Overview, issues, and resources, but not your chat, drafts, or check-ins. To steer the work themselves, they choose their own Lead Agent.

::: warning Note
Whatever your Lead Agent writes into an issue, a comment, or the Overview is visible to everyone who can access the project, even if it started in your private chat. Don't have it copy personal notes or credentials there.
:::

More details in the official docs: [Projects](https://multica.ai/docs/projects), [First project tutorial](https://multica.ai/docs/first-project-tutorial), [Workflows](https://multica.ai/docs/workflows)
