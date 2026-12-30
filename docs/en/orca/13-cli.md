---
title: Orca CLI and Automation
---

# Orca CLI and Automation

The `orca` command line lets you control a running Orca from any terminal: create worktrees, send commands to terminals, open files and diffs, drive the built-in browser, and run scheduled tasks. It's also made for AI agents: once Orca skills are installed, agents can call these commands themselves.

## 1. Install the CLI

The CLI ships with the desktop app; you just need to register it:

1. Open **Settings → General → Command line** and register the command line tool.
2. Open a new terminal and confirm it can find Orca:

```bash
command -v orca
orca status --json
```

If Orca isn't running, start it with `orca open --json` (it won't steal focus from your current window).

::: warning It's orca-ide on Linux
GNOME's built-in screen reader already uses `/usr/bin/orca`, so on Linux the command is `orca-ide`; check with `command -v orca-ide`. Replace `orca` with `orca-ide` throughout the rest of this page on Linux.
:::

::: tip Getting command not found?
On macOS the CLI is installed in `/usr/local/bin`, or in `~/.local/bin` when that directory doesn't exist; make sure it's on your `PATH`. The Windows installer adds `orca` to `PATH` automatically.
:::

## 2. Common commands

Add `--json` when a script needs to parse the output; you can leave it out when you're just reading it yourself.

**worktree**

```bash
orca worktree ps --json                                       # list worktrees and status
orca worktree current --json                                  # the worktree you're in
orca worktree create --repo id:<repoId> --name fix-login --json
orca worktree create --repo id:<repoId> --name review-pr-123 --pr 123 --json
orca worktree set --worktree active --comment "Reproduced the bug" --json   # leave a progress note
orca worktree rm --worktree id:<id> --force --json
```

`--worktree` accepts selectors such as `active` (the worktree containing the current directory), `path:/abs/path`, `branch:<branch-name>`, and `issue:123`, so you don't need to remember long IDs. Look up `<repoId>` with `orca repo list --json`.

**Terminals**

```bash
orca terminal list --json
orca terminal read --json                                     # read terminal output
orca terminal send --text "npm test" --enter --json           # send a command and press Enter
orca terminal create --worktree path:/projects/app --command "npm test" --json
```

**Agents**

```bash
orca agent installed --json                                   # agents available on this machine
orca agent launch --agent claude --prompt "Write a design doc" --json   # start an agent in the current workspace
orca agent list --json                                        # running agents and session IDs
```

**Files**

```bash
orca file open src/App.tsx                                    # open a file in Orca
orca file diff src/App.tsx --staged                           # open a diff
```

Files open in the background by default; add `--focus` to jump to them.

## 3. Set up scheduled automations

An automation is "run a prompt on a schedule", good for daily issue triage, scheduled reviews, and routine maintenance. Recommended flow: create one **disabled** first, and enable it once a test run looks good.

**Step 1: Create it (disabled)**

```bash
orca automations create \
  --name "Weekday triage" \
  --trigger weekdays \
  --time 09:00 \
  --prompt "Triage new issues and summarize blockers" \
  --provider codex \
  --repo my-repo \
  --disabled \
  --json
```

- `--trigger`: can be `hourly`, `daily`, `weekdays`, `weekly`, a cron expression (such as `"0 18 * * 1-5"`), or an RRULE. To pin a time zone, add `--timezone <IANA time zone>`, for example `Asia/Shanghai`.
- Where it runs: `--repo` creates or picks a workspace in the repository each time; `--workspace active` runs in an existing workspace. If you specify neither, Orca tries to use the worktree containing the current directory.
- `--provider`: which agent to use, such as `claude` or `codex`.

**Step 2: Do a manual test run**

```bash
orca automations run <automationId> --json
orca automations runs --id <automationId> --json     # view run history
```

**Step 3: Review and enable**

```bash
orca automations list --json
orca automations show <automationId> --json
orca automations edit <automationId> --enabled --json
```

Use `edit` to change the name, prompt, agent, target, or schedule; `remove` deletes it along with its run history.

A few useful options:

- `--precheck "<command>"`: runs a shell command before each scheduled run, and only continues if the exit code is `0`; otherwise this run is skipped (status `skipped_precheck`). Good for cases like "only run when there are PRs awaiting review". A manual **Run now** ignores the precheck.
- `--reuse-session`: when running in an existing workspace, later runs continue the previous terminal session instead of starting from scratch each time.
- `--extra-agent-args="--model opus"`: set the model or reasoning effort for just this one automation.

You can also see all automations on the **Automations** page in the desktop app, and filter by host, enabled status, and last run result.

::: tip How is this different from a bot's scheduled tasks?
A CLI automation "runs a prompt on a schedule" and suits scripted management; a bot's scheduled tasks are created just by saying so in chat, and can also respond to events from Slack, GitHub, and more. See [Bots: Get an AI Teammate](./11-bots).
:::

## 4. Install Orca skills for agents

Orca skills are "manuals" for agents; once installed, an agent knows when and how to call the Orca CLI. Install them with `npx skills add` (requires Node.js 22.20 or later):

```bash
npx skills add https://github.com/stablyai/orca --skill orca-cli --global
```

The most common ones:

| Skill | Purpose |
| --- | --- |
| `orca-cli` | Operate worktrees, terminals, files, automations, and the built-in browser |
| `orchestration` | Multi-agent collaboration: dispatch tasks, supervise workers |
| `orca-computer-use` | Operate desktop apps on this machine |
| `orca-linear` | Read and write Linear issues |

Just replace the `--skill` value in the command with the name you want. The default agent setup usually installs `orca-cli`, `orca-computer-use`, and `orchestration`.

What gets installed is actually a short entry file; when the agent uses it, it loads the full guide matching your current Orca version through the CLI, so command options never go stale:

```bash
orca skills list
orca skills get orca-cli
```

**Machines without a GUI** (SSH, containers, CI) can skip `npx` and install and update directly with the CLI:

```bash
orca skills install --skill orca-cli --skill orchestration
orca skills update --all --dry-run     # preview what will change first
orca skills update --all
```

On the desktop, when Orca releases a new skill version it shows **update available**; open **Update skills** and confirm the plan to update. Copies you've modified yourself are kept and not overwritten.

For more details, see the official docs: [CLI overview](https://orca.dev/docs/cli/overview), [Scheduled automations](https://orca.dev/docs/cli/automations), [Skills registry](https://orca.dev/docs/cli/skills), [CLI reference](https://orca.dev/docs/cli/reference)
