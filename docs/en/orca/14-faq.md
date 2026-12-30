---
title: FAQ
---

# FAQ

If you run into a problem, look here first; for anything not covered, see the feedback channels at the end.

### An agent won't start

1. First run the agent's command (for example `claude` or `codex`) in a regular terminal outside Orca. If it fails there too, the problem is in the CLI itself: check that it's installed and signed in.
2. If it only fails in Orca, go to **Settings → Agents** and make sure Orca can find the command on its `PATH`.
3. Click the **Restart** button on the tab to restart it.

### Creating a worktree fails

1. The starting branch may not have been fetched locally yet. Open a terminal in the repository and run:

   ```bash
   git fetch origin
   ```

2. The target directory may already have a worktree for this branch. Delete the old one, or retry with a different branch name.

### The diff view looks wrong or is stuck

1. Click the refresh icon on the diff toolbar to have Orca re-read the worktree.
2. If you did a rebase, reset, or similar with `git` outside Orca, a refresh will sync it.

### Terminal says `orca: command not found`

1. Open **Settings → General → Command line** and register the command line tool.
2. On macOS it's installed in `/usr/local/bin` (or `~/.local/bin` when that directory doesn't exist); make sure that directory is on your shell's `PATH`.
3. The Windows installer adds `orca` to `PATH` automatically; reopen your terminal and try again.
4. On Linux the command is `orca-ide`, not `orca`.

### Codex errors with `path must be shorter than SUN_LEN`

Update Orca to v1.4.212 or later. The new version handles the affected account directories automatically, so you don't need to move accounts or edit `~/.codex/config.toml`.

### Orca asks which profile to use

When the JSON and SQLite copies of your profile don't match, Orca shows when each was saved and asks you to choose:

1. Usually choose **Use SQLite (Recommended)**; if you're sure the JSON copy is newer, choose **Use JSON**.
2. Orca applies your choice and restarts.
3. To inspect both files first, choose **Quit**.

### SSH connects, but the remote terminal doesn't work

1. The first time you connect to an SSH host or WSL, Orca installs its managed service and Node.js there. If your network can't reach nodejs.org, click **Use a Node.js mirror…** in the error, or enter a `nodejs.org/dist` mirror URL in **Settings → Advanced → Network → Node.js Download Mirror**, then reconnect.
2. Check the status of the service running on the host in **Settings → SSH Hosts**; **Settings → Orca on your SSH hosts** lets you update, roll back, or repair it.
3. On a Linux host, install a build toolchain (`make`, `g++` or `clang++`, `python3`) and reconnect so Orca can compile native modules.

### The GitHub PR panel, checks, or Tasks show errors

Usually it's rate limiting, an expired `gh` sign-in, insufficient scopes, or no access to the repository. Check these in a terminal in order:

```bash
gh auth status -h github.com
gh api user
gh api rate_limit --jq '.resources.core'
```

For the full troubleshooting table, see the official [Troubleshooting GitHub errors](https://orca.dev/docs/github-errors).

### The built-in browser reports `browser_no_tab`

The current worktree has no open browser tab. Open the browser panel manually and visit a URL, or run:

```bash
orca browser tab create --url https://example.com
```

### Orca is slow or uses a lot of memory

1. Close worktrees you're not using right now; each worktree keeps its file watchers running.
2. Lots of browser tabs in splits use the most memory; close the ones you don't need.

### Windows: memory keeps shrinking, but you can't find which program is using it

This may be a graphics driver issue that keeps exited processes from being released, so the kernel eats the memory; Orca often gets mistaken for the culprit.

1. Quick check: open **Task Manager → Details** and look at the **PID** column. If the process count is normal but PIDs have reached hundreds of thousands or higher, exited processes are piling up.
2. One known cause is the AMD integrated graphics driver `amdkmdag.sys`. Install the official AMD driver (`32.0.21045.5002` has been tested to work).
3. To reclaim the memory, use **Restart**, not "Shut down": with Fast Startup on, shutting down preserves the kernel state, so the leaked memory isn't freed.

### The mobile app can't connect to my computer

See "Can't connect?" at the end of [Mobile: Keep Up with Your Agents Anywhere](./12-mobile). The most common causes: in Relay mode the desktop isn't signed in to Orca, in LAN mode the phone and computer aren't on the same network, the pairing code expired, or the mobile app and desktop versions don't match.

## Still stuck?

1. Find the log folder and attach it when you report the problem:
   - macOS: `~/Library/Application Support/Orca/logs`
   - Windows: `%APPDATA%\Orca\logs`
   - Linux: `~/.config/Orca/logs`
2. Click **Send Feedback** in the **Help** (**?**) menu at the bottom of the workspace sidebar; you can attach screenshots.
3. If the app crashed, use **Report Crash...** in the **Help** menu (in the menu bar on macOS; in the **···** menu next to the Orca icon in the title bar on Windows / Linux).
4. You can also file a bug on [GitHub Issues](https://github.com/stablyai/orca/issues), or get real-time help on [Discord](https://discord.gg/fzjDKHxv8Q).

For more details, see the official docs: [Troubleshooting & FAQ](https://orca.dev/docs/troubleshooting)
