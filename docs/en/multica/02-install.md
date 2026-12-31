---
title: Install and Connect Your Computer
---

# Install and Connect Your Computer

By the end of this page your computer will be connected to Multica, and your coding tool will show up as online on the **Runtimes** page, ready for you to create agents.

## 1. Install and sign in to a coding tool first

Agents do their work with the coding tool on your computer, and Multica doesn't ship these tools. Install only the one you plan to use.

1. Install it following the tool's own docs, for example Claude Code, Codex, or Cursor Agent.
2. Launch it once on its own in a terminal and finish its sign-in or model provider setup. If it can't complete requests in the terminal, the daemon's calls will fail the same way.
3. Check that the command can be found (replace `<command>` with `claude`, `codex`, `cursor-agent`, and so on):

**macOS / Linux**

```bash
command -v <command>
<command> --version
```

**Windows (PowerShell)**

```powershell
Get-Command <command>
<command> --version
```

::: warning Note
Tools below the minimum version aren't registered as runtimes. For example, Claude Code needs 2.0.0 or later, Codex 0.100.0 or later, and Copilot 1.0.0 or later. Login credentials are stored locally by the tool itself; Multica never receives them.
:::

Next, pick one path: the desktop app (easiest), or the web plus the command line.

## 2. Option A: install the desktop app

1. Open the [downloads page](https://multica.ai/download) and pick the installer for your OS and CPU architecture: `.dmg` for macOS, `.exe` for Windows, and `.AppImage`, `.deb`, or `.rpm` for Linux.
2. After installing, sign in with an email verification code or Google, using the same email as on the web.
3. Once you're signed in, the desktop app starts its built-in daemon, connects this computer, and registers each coding tool it detects as a separate runtime.

You can be signed in to the desktop app and the web at the same time; the data is shared.

::: tip Want multica commands in your terminal too?
The CLI bundled with the desktop app only serves the runtime the app manages. To run commands like `multica issue` in a terminal, install the CLI separately as in Option B.
:::

## 3. Option B: web + command line (also for adding other computers)

1. Sign in at [multica.ai](https://multica.ai).
2. In the sidebar open **Team → Runtimes**, click **Add runtime** in the top right, and choose **Other machine or server**.
3. In a terminal on the target computer, run the two commands from the dialog:

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.sh | bash
multica setup
```

**Windows**

```powershell
irm https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.ps1 | iex
multica setup
```

4. `multica setup` opens a browser to finish sign-in, then leaves the daemon running in the background. Once the daemon is online, the dialog usually detects the computer within a minute.

![Add a computer dialog: the two commands and the waiting-for-detection notice](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/quickstart-add-computer.2eekdhyr3drs4.webp)

Two common cases:

- **The terminal can't find `multica` after installing**: run the `export PATH` command the script printed, then run `multica setup` again.
- **The target computer has no browser** (a server, for example): use `multica setup --remote` as the second command, open the printed URL on another device to approve sign-in, and paste the one-time code back into the original terminal.

::: tip Start at login
A daemon started from the command line doesn't come back on its own after a reboot. Run `multica daemon autostart enable` to have it start when you log in, and `multica daemon autostart status` to check. A daemon started by the desktop app is managed by the app and doesn't need this.
:::

## 4. Confirm the runtime is online

Open **Team → Runtimes**. Your coding tool should appear under this computer and show as online. Once you see that, you're ready to create an agent.

![Team → Runtimes with this computer shown as Online](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-runtimes-list.1fjra4ujal8bj.webp)

Just installed a new tool and it isn't there? The running daemon checks for new tools every two minutes. To detect it right away:

- **Desktop app**: quit and reopen Multica Desktop.
- **Command line**: run `multica daemon restart`.

Common daemon commands on the command-line path:

| Command | What it does |
| --- | --- |
| `multica daemon status` | Show daemon and connection status, including why a detected tool was skipped |
| `multica daemon start` | Start the daemon when you're signed in but it has stopped |
| `multica daemon restart` | Restart and re-detect local tools |
| `multica daemon logs -f` | Follow the logs |
| `multica daemon stop` | Stop the daemon |

If the daemon exits unexpectedly, the runtime is marked offline within about 3 minutes at the latest: for the first 5 minutes after losing contact the **Runtimes** page shows "Recently lost", then "Offline". Work sent while it's offline waits in the queue and is claimed once the computer is back online.

## 5. No tool detected? Check in this order

1. Run the tool directly in a terminal to confirm it's installed and signed in.
2. Check the actual command name and path with `command -v` or `Get-Command`.
3. Run `multica daemon logs -f` and look for version, path, or authentication errors.
4. Restart the daemon so it re-reads the current environment.
5. Go back to the **Runtimes** page and confirm both the computer and the tool are online.

::: warning Note
If the terminal finds the tool but the desktop app or background daemon doesn't, the two usually have different `PATH` values. Restart the app first; if that doesn't help, point the matching `MULTICA_<PROVIDER>_PATH` environment variable at the tool's absolute path. Also, the daemon won't start until it detects at least one built-in supported coding tool.
:::

With your computer connected, continue to [Create an agent and send its first task](./03-first-task).

More details in the official docs: [Install AI coding tools](https://multica.ai/docs/install-agent-runtime)
