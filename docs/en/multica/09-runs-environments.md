---
title: View, Stop, and Retry Runs; Start Dev Environments
---

# View, Stop, and Retry Runs; Start Dev Environments

After reading this, you'll be able to follow each piece of work an agent does, stop, reassign, and retry runs, and have an agent start a dev server you can open straight from the issue sidebar.

Every time an agent starts working, Multica creates a **run**. One issue can have many runs: handing it to someone else or rerunning after a failure each adds a new record, and old records are never overwritten.

::: tip A completed run is not a finished issue
`completed` only means this one execution ended normally, not that the goal was met. Whether the issue is done is shown by its status.
:::

## 1. Check run progress

1. Open the issue and look at **Execution log** in the right sidebar. Active runs are pinned at the top, and **Latest** lists the 3 most recent finished runs; click **Open timeline** for older ones.
2. No right sidebar? Click the panel button in the issue header (shortcut `⌘/` / `Ctrl+/`). On narrow windows it starts collapsed.
3. Click **View transcript** on a row to see the agent's messages, tool calls, and errors. For a run in progress the content keeps streaming; **Newest first** flips the order.

![Run transcript: status timeline, agent summary, and individual tool calls](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/task-transcript.1gk_yfee67ln7.webp)

While an agent works, the issue header also shows a chip like "Engineer is working"; hover it to see the active runs. The **Runs** dialog opened by **Open timeline** totals **Spent**, **Tokens**, and **Agent time** (costs are estimates).

Common states:

| State | Meaning |
| --- | --- |
| `queued` | Waiting for a runtime to claim it |
| `waiting_local_directory` | Waiting for the local directory or an execution slot before starting |
| `running` | The AI coding tool is executing |
| `completed` / `failed` / `cancelled` | Ended normally / errored or interrupted / stopped manually |

## 2. Stop or reassign a run

- **Stop**: in **Execution log**, stop runs that are queued, starting, waiting for a local directory, or working.
- **Reassign**: while a run is still `queued`, click **Switch agent** to hand it to another agent without cancelling and @-mentioning again. Candidates are grouped into **Available now**, **Busy (will still queue)**, and **Offline**. A run that has already started can't be switched.

::: warning Note
Changing an issue's assignee or status does **not** stop a run that has already started; to interrupt it, stop it in **Execution log**. Deleting an issue cancels all its active runs.
:::

## 3. Retry a failed run

For transient faults such as a runtime going briefly offline, a daemon restart, or a network interruption, Multica retries automatically (a regular run executes at most 2 times by default, tool network interruptions up to 3). Expired credentials, exhausted quota, or misconfiguration are not retried automatically: fix the cause first, then retry manually.

Manual retry:

1. In **Execution log**, find the failed or cancelled row and click the retry button.
2. The retry uses **the agent that handled that run at the time**, even if the issue has since been reassigned.
3. Files already written to the local directory are kept whenever possible, and when it's safe the retry continues the original session.

You can also use the CLI:

```bash
multica issue runs <issue-id> --full-id
multica issue rerun-task <run-id>
```

Add `--fresh` to rerun the original request in a new session (without the earlier conversation). Before you do, write progress and next steps in the issue description or a comment so the new session can find them.

When you see a failure reason, check these first:

| Reason | What to do |
| --- | --- |
| `runtime_offline` | Bring the runtime back online, then retry |
| `local_directory_missing` | The project's local folder was deleted or moved; restore it at the same path, then retry |
| `timeout` / `iteration_limit` | Narrow the issue scope |
| `agent_blocked` | The agent says it's stuck; provide what its comment asks for |
| `agent_error.provider_auth_or_access` | Check the tool account's sign-in, API key, and access |
| `agent_error.provider_quota_limit` | Top up or switch accounts |
| `agent_error.model_not_found_or_unavailable` | Pick an available model in the agent settings |
| `agent_error.runtime_missing_executable` | Reinstall the AI coding tool |

## 4. Run stuck in the queue?

- **Runtime offline**: queued runs don't move to another computer; they wait for this machine to come back. Check on the **Runtimes** page that the computer and its tool are online, or run `multica daemon status`.
- **Concurrency full**: one daemon runs at most 20 runs at a time by default, and each agent at most 6. Change a single agent's concurrency in its settings, and a runtime's cap under **Concurrency** on its detail page. The longer a run waits, the higher its priority, so newer work can't keep jumping ahead of it.

## 5. Start a dev environment

When an agent works on a web app, the **Environments** section of the issue sidebar lists the servers the issue's runs started, grouped by machine. Click **Open** to open one, or **Copy URL** to copy its address.

![Issue sidebar showing the linked PR card and a running environment under Environments](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-issue-pr-and-env.1zaqgmqvk9q4t.webp)

### No setup: detection

On macOS and Linux, the daemon automatically finds servers listening on a port inside a run's directory and lists them. But they stop when the run ends, have no log, and can't be restarted.

### To keep it around: declare it in the repo

1. Create `.multica/environments.toml` at the repository root and commit it on the branch your runs check out. For Vite:

   ```toml
   [environments.web]
   label = "Web app"
   start = "npm ci && npx vite --port $MULTICA_PORT --strictPort"
   ttl = "24h"
   ```

   Always use `$MULTICA_PORT` for the port; never hard-code one. A run's checkout has no dependencies installed, so put the install command in `start`. Keep the server in the foreground; don't use detaching forms like `docker compose up -d`.
2. Have the agent run `multica env start web` inside its run. The command waits until the server is ready and prints its URL; the environment keeps running after the run ends, until its `ttl` runs out (`24h` by default).
3. Members can then click **+** next to **Environments** in the sidebar to start it, and use an environment's **More actions** menu to **Stop**, **Restart**, or **View logs**.

Don't want to write it yourself? Just ask the agent in an issue:

> Add a `.multica/environments.toml` so this repository's web app can be started with `multica env start`. Start it once to check it works, then open a PR.

::: warning Note
- `multica env` commands only work inside an agent run; in your own terminal they fail with `MULTICA_DAEMON_PORT not set`. To start or stop an environment yourself, use the sidebar.
- Environments don't support Windows yet.
- Links use `localhost` by default and open only on the machine running the environment. For LAN access, restart the daemon with `MULTICA_ENV_PUBLIC_HOST=devbox.lan multica daemon restart`, but then anyone who can reach that machine can open the server, so use it only on a trusted network.
:::

## 6. Free up disk space

Each run gets its own directory under the workspaces root (default `~/multica_workspaces`), and the daemon cleans them up periodically by its rules. To handle it yourself:

```bash
multica daemon disk-usage
multica daemon gc --dry-run
```

Preview with `--dry-run` first, then drop it to run the cleanup. On Desktop you can also do this under **Settings → Storage**; see [Desktop tips](./10-desktop).

::: warning Note
Time-based cleanup can still discard local changes. Push the commits you want to keep, and copy other files outside the run directory.
:::

More details in the official docs: [Runs](https://multica.ai/docs/tasks), [Environments](https://multica.ai/docs/environments)
