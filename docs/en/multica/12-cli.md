---
title: Manage Workspaces and Issues with the CLI
---

# Manage Workspaces and Issues with the CLI

By the end of this page you can install the Multica CLI, sign in, switch workspaces, and handle everyday work from the terminal: viewing, creating and assigning issues, commenting, and stopping or retrying runs.

::: tip Before you start
The CLI both connects your machine as a runtime and manages workspaces, issues and agents. This page covers the common commands only; the flags your installed version supports are defined by each command's `--help`.
:::

## 1. Install the CLI

macOS / Linux:

```bash
curl -fsSL https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.sh | bash
```

With Homebrew you can also run:

```bash
brew install multica-ai/tap/multica
```

On Windows, run in PowerShell:

```powershell
irm https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.ps1 | iex
```

Confirm the install:

```bash
multica version
```

If the terminal can't find `multica`, run the `export PATH` command the script printed, or open a new terminal. Running the install script again later upgrades the CLI in place.

::: tip Desktop's bundled CLI is not for the terminal
The CLI bundled with Desktop only serves the runtime the app manages. To run commands like `multica issue` in a terminal, install the CLI separately as above.
:::

## 2. First connection and sign-in

For Multica Cloud:

```bash
multica setup
```

For a self-hosted instance (use your own addresses):

```bash
multica setup self-host \
  --server-url https://api.example.com \
  --app-url https://app.example.com
```

`setup` saves the server address, opens a browser for you to sign in, then starts the daemon. When it finishes, check:

```bash
multica auth status
multica daemon status
```

A few common cases:

- **You only want to sign in again** without overwriting other settings: run `multica login`.
- **The machine has no browser** (SSH, container, cloud VM): add `--remote`, e.g. `multica login --remote`. The CLI prints a URL; open it in a browser on any device, sign in and approve, and the page shows a one-time code to paste back into the terminal. The code works once and expires after 5 minutes.
- **Sign in with a personal access token**: create one in the web settings first, then run `multica login --token` and paste the token when prompted, which keeps the full value out of shell history.

## 3. Choose a workspace

```bash
multica workspace list
multica workspace switch <slug>
```

Later commands use this workspace. To use a different one for a single command, add `--workspace-id`, or set the `MULTICA_WORKSPACE_ID` environment variable.

Invite a member:

```bash
multica workspace member invite teammate@example.com
```

## 4. Everyday issue work

View and search:

```bash
multica issue list
multica issue get MUL-123
multica issue search "login failure"
```

Create, change status, and assign to an agent:

```bash
multica issue create --title "Fix login failure"
multica issue status MUL-123 in_progress
multica issue assign MUL-123 --to "Backend Agent"
```

`--to` fuzzy-matches names across members, agents and squads.

Comments:

```bash
multica issue comment list MUL-123
multica issue comment add MUL-123 --content "Check the regression tests first"
```

For long descriptions or comments, read them from a file to avoid fighting with newlines and quotes:

```bash
multica issue create --title "Upgrade notes" --description-stdin < notes.md
multica issue comment add MUL-123 --content-stdin < review.md
```

::: warning Note
Writing a bare `@Name` in a comment is just plain text and mentions nobody; the CLI only prints a warning on stderr. To mention an agent, member or squad, use the link form with type and ID, such as `[@Name](mention://agent/<id>)`.
:::

If an open issue with the same title already exists under the same project and parent, `issue create` refuses and points to it; add `--allow-duplicate` if you really want another one.

## 5. View, stop and retry runs

```bash
multica issue runs MUL-123
multica issue run-messages <task-id> --issue MUL-123
multica issue cancel-task <task-id> --issue MUL-123
multica issue rerun-task <run-id> --issue MUL-123
```

`rerun-task` repeats that run with its original agent and trigger context. When you use a short task ID, you must also pass `--issue` to name the issue it belongs to.

## 6. Batch updates

To apply one change to several issues, preview it with `--dry-run` first:

```bash
multica issue batch update MUL-123 MUL-124 --priority high --add-label QA --dry-run
multica issue batch update MUL-123 MUL-124 --priority high --add-label QA
```

Each issue gets its own result: `updated`, `unchanged`, or `skipped` (with a reason). If any are skipped, the command exits nonzero, but the successful changes stay; just fix and retry the skipped ones. Add `--no-start` to change fields without starting agent runs.

::: warning Note
`multica issue delete` is permanent: it also removes comments and attachments and cancels in-flight runs. When in doubt, use `--dry-run` first to see what would be deleted.
:::

## 7. Agents and skills

```bash
multica agent list
multica agent get <agent-id>
multica skill list
multica skill import --url <skill-url>
multica agent skills add <agent-id> --skill-ids <skill-id>
```

`agent list` leaves out each agent's instructions and skill descriptions; use `agent get` to read them. Note that `agent skills set` replaces the whole skill list with the IDs you pass and removes any not listed; use `add` to append.

## 8. Daemon and runtimes

```bash
multica daemon status
multica daemon restart
multica daemon logs --follow
multica daemon autostart enable

multica runtime list
multica runtime rename <runtime-id> "Office Mac"
multica runtime concurrency <runtime-id> 2
```

`daemon autostart enable` starts the daemon for the current profile when you log in; `runtime concurrency` sets a runtime-wide concurrency cap (1–50, or `none` to clear it).

## 9. Two habits for scripting

- **Use JSON output** instead of parsing the human-readable tables: `multica issue list --output json`.
- **Refer to issues by key like `MUL-123` or by full UUID**; short UUID prefixes are not accepted. Other resources' `list` commands usually print copyable short IDs, and `--full-id` shows the full UUID.

## 10. Connecting to several services: profiles

The default configuration lives in `~/.multica/config.json`. Use `--profile` to keep a separate set of server address, token, default workspace and daemon state:

```bash
multica setup self-host --profile staging \
  --server-url https://api.staging.example.com \
  --app-url https://app.staging.example.com

multica issue list --profile staging
multica config show --profile staging
```

::: warning Note
CLI configuration files hold tokens that can access Multica as you. Don't commit them to a repository, paste them into logs, or share them.
:::

More details in the official docs: [Using the CLI](https://multica.ai/docs/cli)
