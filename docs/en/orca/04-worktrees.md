---
title: Working with worktrees
---

# Working with worktrees

In Orca, every task gets its own worktree: a separate copy of the repository on disk, with its own branch, files, and agent terminals. Multiple agents can work at the same time without stepping on each other's files. This page covers the everyday essentials: creating, organizing, and deleting worktrees, having new worktrees install dependencies and bring along `.env` automatically, and how Orca restores your work after you quit.

## 1. Create a worktree

1. Click the **+** next to the repository name in the sidebar.
2. Enter a task name, such as `fix-login-race`. If you leave it blank, Orca picks a name automatically. You can also paste a GitHub PR, Linear, Jira, or GitLab link into the name field to link that task to the worktree.
3. Choose a starting point in **Branch from**:
   - the repository's base ref (the default, usually `origin/main`);
   - another local branch, useful for stacking work on a PR that's still under review;
   - a commit SHA;
   - an existing remote branch, which Orca fetches and checks out automatically.
4. Choose what opens on launch: an agent, or **Blank Terminal** (a plain shell).
5. Submit.

The dialog closes as soon as you submit, and `git fetch` and `git worktree add` run in the background. The new worktree appears in the sidebar with a progress bar. Meanwhile you can switch to another worktree and keep working, or cancel from its tab. If creation fails, you'll see the error and a **Retry** button.

::: tip Want to choose the branch name yourself
By default the branch name is generated from the task name. To customize it, expand **Advanced** in the dialog and fill in **Branch name**, for example `feature/my-branch`.
:::

## 2. Organize the sidebar

Once you have lots of worktrees, these are the most useful actions:

- **Rename**: double-click a worktree's title in the sidebar to rename it in place.
- **Pin**: keep long-running worktrees at the top of their project.
- **Filter**: use the filter menu at the top of the sidebar to hide sleeping (**Sleeping**) worktrees, default-branch worktrees, worktrees created from the command line, and so on.
- **Jump quickly**: click **Search** at the top of the sidebar, or press `Cmd-K` (macOS) / `Ctrl-K` (Windows / Linux) to open the Jump Palette, then type a name to jump to it.
- **Bulk actions**: `Cmd`-click (`Ctrl` on Windows / Linux) to select multiple, or hold `Shift` to select a range; right-click any selected item and the action applies to all of them.
- **Context menu**: offers archive, sleep, delete, and other actions.

Every Orca worktree is a real git worktree, so you can use `git status`, `git rebase`, and other commands in its terminal as usual.

## 3. Delete a worktree

1. First make sure it has no uncommitted changes you want to keep.
2. Right-click the worktree and choose delete, or hover over the worktree and press `Cmd-Shift-Backspace` (macOS) / `Ctrl-Shift-Backspace` (Windows / Linux).
3. Confirm in the dialog.

Deleting removes the worktree's folder and its branch. If the branch may still have unmerged commits, git refuses to delete it; Orca keeps those branches and shows a **Review N Branches** prompt, where you can decide one by one whether to force-delete them. If git can't remove the folder, the worktree stays in the list so you can retry, and Orca offers **Force Delete** when possible.

To clean up a lot at once:

- **Resource Manager → Clean up workspaces**: lists every worktree's status, recent activity, disk usage, and Git status; filter and sort, then check the ones to delete.
- **Settings → Workspace Cleanup**: set automatic cleanup rules. Rules are off by default.

::: warning Note
Always check the deletion preview before turning on an automatic cleanup rule: matching worktrees may be deleted within seconds.
:::

## 4. Auto-install dependencies with orca.yaml

A new worktree is a clean checkout, so gitignored dependencies like `node_modules` don't exist. Put an `orca.yaml` in the repository root, and Orca runs the install automatically every time a worktree is created:

```yaml
scripts:
  setup: |
    pnpm install
  archive: |
    echo Workspace archived
setupAgentStartupPolicy: wait-for-setup
defaultTabs:
  - title: Agent
  - title: Git status
    command: git status --short
```

What each key does:

- `scripts.setup`: a script that runs in the new worktree's directory after it's created, shown in a **Setup** terminal. If any line fails, the script stops.
- `scripts.archive`: a script that runs before a worktree is archived or deleted.
- `setupAgentStartupPolicy: wait-for-setup`: wait for setup to succeed before starting the agent, so the agent doesn't start before dependencies are installed. The default is `start-immediately`.
- `defaultTabs`: the terminal tabs a new worktree opens by default. When you choose an agent in the desktop create dialog, the agent takes the first tab, and the command configured for the first tab doesn't run. So, as in the example, leave the first tab for the agent and put other commands after it. Also, tab commands don't wait for setup to finish, so don't put commands there that depend on the install.

Whether setup runs automatically is set in **Project Settings → Hooks & cleanup**: run automatically, ask every time, or skip by default. New repositories run it automatically.

::: tip Remember to commit orca.yaml
Commit `orca.yaml` to the repository so teammates who use Orca get the same rules. The setup script and default tabs read the `orca.yaml` from the version the new worktree is on.
:::

## 5. Copy .env and other files with .worktreeinclude

Files like `.env` and local editor settings are usually gitignored, so new worktrees don't have them. Create a `.worktreeinclude` in the repository root listing the files to copy over:

```text
# .worktreeinclude
.env
.env.local
.vscode/settings.json
**/.envrc
```

The rules are simple:

1. One entry per line; blank lines and lines starting with `#` are ignored, and inline comments are not stripped.
2. A line without `*` or `?` is a path from the repository root; `.env` means only the `.env` in the root.
3. Other lines are matched using `.gitignore` rules; for example, `**/.envrc` matches at any depth.
4. Only files that **actually exist and are gitignored** are copied. Paths tracked by git or that don't exist are skipped.
5. Each worktree gets its own copy, so changes don't affect other worktrees.

`.worktreeinclude` reads its rules and files from the **main checkout** (the repository folder you added in Orca). Changing `.worktreeinclude` only on a feature branch has no effect; make sure the main checkout has the correct rules and source files first.

If a large directory (such as `.cache`) doesn't need a separate copy in every worktree, you can share it across all worktrees in `orca.yaml`; new worktrees get a link pointing to the main checkout:

```yaml
worktree:
  sharedDirectories:
    - .cache
```

This directory must also exist in the main checkout and be gitignored. Note that it's shared: changes made in any worktree change the copy in the main checkout.

::: warning Config doesn't seem to take effect?
Run `git check-ignore -- path` in the main checkout to confirm the file is actually gitignored. Also, if `orca.yaml` has any syntax error or duplicate key, the whole file is rejected, and setup, tabs, and shared directories all stop working. Large things like dependency folders (such as `node_modules`) are better installed by setup than listed in `.worktreeinclude`.
:::

## 6. Restore after quitting

Close Orca and reopen it, and it restores your workspace exactly as it was:

- every worktree you had open in the sidebar;
- each worktree's tabs and split layout, and the tab that was focused;
- each terminal's scrollback, including output produced while Orca was closed;
- **running agents**: agent processes are hosted by a background daemon, so closing the window doesn't interrupt Claude Code, Codex, or other agents, and Orca reconnects to them the next time it opens.

Different ways of quitting give different results:

| Situation | Agents | Layout and scrollback |
| --- | --- | --- |
| Normal quit with `Cmd-Q`, auto-update restart, Orca crash | Keep running in the background | Restored |
| Computer restart, OS update, power loss | Stopped; rerun them in their tabs | Restored |
| **Quit Completely** | All terminal tabs are closed and sessions stop | Projects and worktrees are kept; terminal tabs are not restored |

**Quit Completely** is in the Orca menu on macOS; on Windows / Linux, it's under the **File** menu in the title bar's **···** button.

::: tip Want a fresh start
Orca always restores your last state; there's no "start a brand-new session" mode. For a clean start, manually close the worktrees you don't need before quitting. Closed worktrees won't be reopened.
:::

::: tip One task that touches multiple repositories?
Use a "Multi-Repo Project": add a parent folder containing several repositories, and from then on every new task makes Orca create a worktree on the same branch for each selected repository, placed in the same task folder, so agents can read and write across repositories. See [Multi-repo projects](https://orca.dev/docs/model/multi-repo-projects) for details.
:::

For more details, see the official docs: [Worktrees](https://orca.dev/docs/model/worktrees), [orca.yaml & .worktreeinclude](https://orca.dev/docs/model/orca-yaml), [Session restore](https://orca.dev/docs/model/session-restore).
