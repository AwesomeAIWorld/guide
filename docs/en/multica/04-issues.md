---
title: "Working on Issues: Comments, @-mentioning Agents, and Quick Actions"
---

# Working on Issues: Comments, @-mentioning Agents, and Quick Actions

By the end of this page you'll be able to work back and forth with agents on issues: create issues quickly, @-mention agents in comments, correct an agent that's running, answer its questions, and save frequent requests as one-click buttons.

## Pick the right approach first

| You want to | Use |
| --- | --- |
| Have an agent own the whole issue | Assign the issue (see [the previous page](./03-first-task)) |
| Ask for help once without changing the assignee | @-mention the agent in a comment, or reply to its comment |
| Send the same kind of request often | Save it as a Quick Action and use it on an issue with one click |

@-mentioning an agent doesn't change the issue's assignee or status, and one comment can @-mention several agents.

## 1. Create issues quickly

1. Press `C` or click **New issue** to open the unified create dialog.
2. Pick an assignee under **Assign to** at the top (a member, an agent, or a squad, or leave it unassigned) and start typing in the description.
3. You can leave the title blank: short single-line plain text of up to 60 characters becomes the title directly, and Multica summarizes a title for longer descriptions.
4. Submit. To create several issues in a row with the same project, status, and assignee, turn on **Create another**.

Handy extras:

- Up to three frequent picks appear next to **Assign to**; press `⌥1`–`⌥3` (`Alt+1`–`Alt+3` on Windows and Linux) to switch.
- Type `/` in the description to insert headings, lists, code blocks, tables, and more; type `#` to link another issue.
- Changed the status or assignee by mistake? Click **Undo** within 8 seconds. Outside text fields, `⌘Z` (`Ctrl+Z` on Windows and Linux) or `Z` also reverts it, without starting agent runs.

## 2. Understand statuses

| Status | Meaning |
| --- | --- |
| `backlog` | Not started. In new workspaces, assigning starts work automatically by default |
| `todo` | Scoped and waiting to start |
| `in_progress` | Being worked on |
| `in_review` | A result is waiting for review |
| `blocked` | Can't continue for now |
| `done` | Finished |
| `cancelled` | No longer pursued; the record stays |

An agent sets the status to `in_progress` when it starts and `in_review` when it delivers. If a run fails, the issue has no other runs, and no retry happens, `in_progress` rolls back to `todo` automatically.

::: tip Cancel instead of deleting
Deleting an issue can't be undone: its comments, attachments, and linked records are permanently removed. When the work is simply no longer pursued, set the status to `cancelled` and the discussion and results stay available.
:::

## 3. @-mention an agent in a comment

1. Type `@` in the issue's activity area and pick an agent from the list. Typing `@name` as plain text doesn't work; you have to pick from the list.
2. Say clearly what you want this time, such as new information or a question to answer.
3. Before sending, glance at the trigger preview under the input: which agents will start, why each is triggered, and whether any can't be run by you. To skip an agent, untick it; no need to delete its name.
4. After you send, an online runtime usually claims the run right away; if the runtime is offline, the run waits in the queue.

![@Reviewer in the comment box, with the trigger preview showing Will start when sent](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-comment-mention-reviewer.07c3vme2y7za4.webp)

To see which run produced an agent's comment, click the **Open full log** icon in the comment's header.

## 4. Keep talking without an @

A comment with no @ at all is routed to an agent by context:

1. A reply to an agent's comment goes to that agent.
2. A reply inside a discussion an agent has joined goes to that discussion's agent.
3. A top-level comment that fits neither case goes to the issue's agent assignee; if the assignee is a squad, the squad leader handles it.

A direct reply to a member's comment isn't passed to the assignee. And once a comment explicitly @-mentions anyone (members included), it no longer falls back to the assignee.

## 5. Leave a message without waking an agent

- Start the comment with `/note`: it's posted as a note between members and triggers no agent.
- Use `@all`: it notifies every workspace member and turns off this comment's automatic trigger for the assignee. `@all` doesn't include agents.
- If the trigger preview still lists an agent, untick it before sending.

## 6. Correct an agent while it's running

While an agent is running, a label under the comment box shows how your message will be delivered. Click it to switch:

| Option | What happens |
| --- | --- |
| **Add to current run** | Read after the current step; the agent keeps working on the original task |
| **Start after this run** | Doesn't interrupt the current run; handled in a new run once it ends |
| **Stop and start over** | Stops the current run now and starts over from this message |
| **Won't start this time** | Posts the comment without triggering this agent |

After you send, the comment shows "Waiting for … to read it", which changes to "Read by …" once the agent has read it. **Add to current run** needs support from the coding tool and isn't offered without it. Set the default under **When replying to a running agent** in **Settings → Preferences**.

If the same agent already has a queued run, new comments you send merge into it and are handled together, so you can keep adding information without waiting for a reply.

## 7. Answer an agent's question

When a choice is yours to make, such as scope, behavior, or wording, the agent finishes what doesn't depend on the answer and then posts a question card in the discussion.

1. Each question lists options and marks the one the agent recommends; you can also choose **Other** to write your own answer.
2. Click **Skip** for questions you don't care about, and add a note in the box at the bottom if needed.
3. Click **Submit answer**. Your answer is posted as your reply and the agent that asked continues working.

To discuss first instead of answering, click **Dismiss question** at the top right of the card; this doesn't start the agent. People the question card @-mentions get **Waiting for your answer** in their inbox.

## 8. Save frequent requests as Quick Actions

For example, save a **Code Review** action for your review agent with the prompt "Review the changes linked to this issue. Check for mistakes and missing tests, and post your findings here." The agent already sees the issue's context, so you don't need to copy the description.

**Create one:**

1. Open **Settings → Quick Actions** and click **New quick action**.
2. Give it a short name, such as **Code Review** or **Summarize progress**.
3. Choose **Just me** (for yourself) or **Team** (shared with the workspace; requires `owner` or `admin` permissions).
4. Under **Runs as**, choose an agent or squad; choose **No target** to save a message you often write.
5. Write the **Prompt** and save. It's sent exactly as written; variables aren't supported.

**Use one:**

- Click an action under **Quick Actions** in the issue sidebar: the request is posted immediately.
- Type `/` in the comment box and choose an action: it's inserted as a draft for you to edit and send. Choosing it doesn't post anything.

Using a Quick Action doesn't change the issue's assignee or status.

## 9. Other handy tricks

- **Request a skill**: type `$` and part of a skill's name in a comment, insert the skill link, then send.
- **Close a discussion**: in the **Comment actions** menu at a comment's top right, choose **Resolve thread**, or **Resolve thread with comment** on a reply. The discussion folds into one line; replying in a resolved discussion reopens it.
- **Pin key conclusions**: choose **Pin to top** in **Comment actions** (**⋯**).
- **Split a discussion into a sub-issue**: choose **Create sub-issue from here** in a comment's **Comment actions**; the new issue carries that discussion as background.
- **Mark a duplicate**: on the extra issue, choose **Mark as duplicate** from the status menu and pick the original; the extra issue becomes `cancelled`.

More details in the official docs: [@-mention agents in comments](https://multica.ai/docs/mentioning-agents)
