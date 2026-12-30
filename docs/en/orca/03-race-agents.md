---
title: Race 3 AI tools at once
---

# Race 3 AI tools at once

## 1. Add a repository

Click **Add project** at the top of the sidebar and choose a local git repository. Orca uses your default branch as the **base ref**, and every new worktree starts from that branch.

## 2. Create a worktree

Click the **+** next to the repository name and enter a task name (for example, `fix-login-race`).

Confirm the **Branch from** ref. It defaults to your base ref (`origin/main`).

## 3. Choose an agent

Pick an agent in the new worktree's launcher, or open a terminal first and choose Claude Code, Codex, Cursor CLI, or another [supported agent](https://orca.dev/docs/agents/supported) from the terminal's **agent combobox**. Orca starts it in the worktree's directory and uses the login your local CLI already has, so you don't need to sign in again inside Orca.

The launcher preselects your default agent (set in **Settings → Agents**). If you just want a plain shell, choose **Blank Terminal**.

::: tip Your agent isn't in the list?
Install the CLI and sign in once in a regular terminal, then open **Settings → Agents** and click **Refresh**. If it's installed outside your `PATH`, expand that agent's row and enter the full path to the executable in **Command**. See [Connect your AI agents](./05-agents) for details.
:::

## 4. Race three agents on the same task

Repeat steps 2 and 3 twice more, so you have three isolated worktrees created from the same base ref:

- `fix-login-race` → Claude Code
- `fix-login-race-2` → Codex
- `fix-login-race-3` → Cursor CLI

Send each agent the same prompt. Each agent edits its own branch and files without interfering with the others.

::: tip Tips for sending the same prompt
Write the full prompt first, then paste it unchanged into all three agents. Don't reword it on the fly, so the comparison stays fair. Running one prompt in parallel is faster than retrying one agent after another when each fails.
:::

## 5. Review the winner and commit

When they're done, open each worktree's diff view and compare their approaches. On the strongest solution, use [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff) to leave inline comments and send them back as a single combined revision prompt.

A useful way to compare diffs: where all three agents made the same change, it's usually a straightforward fix; where they disagree is often an edge case worth checking closely.

Once the diff looks good, commit, push, and create a pull request right in the winning worktree. See [Commit & push from Orca](https://orca.dev/docs/review/commit-push).

::: warning Note
Before deleting the other two worktrees, check whether they contain uncommitted changes you want to keep. Deleting a worktree removes its folder; a merged branch is deleted along with it, while an unmerged branch is kept for you to review. See [Working with worktrees](./04-worktrees) for details.
:::
