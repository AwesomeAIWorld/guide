---
title: "Remote Development: SSH and Remote Servers"
---

# Remote Development: SSH and Remote Servers

Orca doesn't have to run agents on your laptop. When builds are slow, you need a GPU, or you want agents to keep working after you close your laptop, you can put worktrees on another machine while the editor, diffs, and UI stay right in front of you.

## Choosing among the four ways to run

| Option | Where files and agents live | Best for |
| --- | --- | --- |
| **Local** | Your own computer | Everyday development when your computer is fast enough and tasks are short |
| **SSH target** | A remote host connected over SSH | You already have a Linux VPS, dev box, or GPU machine |
| **Remote Orca Server** | A machine running the Orca desktop app or `orca serve` | You want an always-on machine whose sessions are shared by mobile, web, and automations |
| **Cloud VM** | A temporary VM / sandbox per worktree | Every task needs a clean, disposable environment |

A quick way to decide:

- The other machine **already runs an SSH server** (for example a Linux server) → use **SSH**; no need to install the Orca app on it.
- The other machine is **a computer you already use Orca on** (for example a Windows desktop or Mac mini at home), or you want an **always-on Orca** for mobile and automations → use **Remote Orca Server**.
- You want a fresh sandbox for every task → **Cloud VM** (experimental, requires your own cloud provider account; not covered here).

You can mix these options in the same Orca. Note that Orca doesn't sell VPSes; every remote option uses machines and cloud accounts you control.

## Run agents on a remote machine over SSH

In SSH mode, the runtime is still managed by Orca on your laptop: the `git worktree` and agents run on the remote host, while the editor, diffs, and browser stay local.

### 1. Prepare the remote host

Install `git` and the agent CLIs you want to use (Claude Code, Codex, etc.) on the remote host, **and sign in to them on the remote host**. Sign-ins on your laptop don't carry over.

### 2. Add the SSH host

1. Open **Settings → Remote hosts**.
2. Click **Add Target**.
3. Fill in the host, user, port, and optionally a private key file. An easier way is to open the **OpenSSH config** picker in the same dialog, search `~/.ssh/config`, and pick a host to fill in the form automatically.
4. If the private key has a passphrase, Orca prompts you for it on the first connection. The passphrase is kept only in memory for the current Orca session and is cleared when you close Orca.
5. Click **Test** to test the connection, and once it passes, click **Save**.

On the first connection, Orca installs its own managed server on the host over your SSH connection, so you don't have to worry about the remote Node version. Your code and files stay where they are.

::: tip Host needs a verification code?
If signing in to the host requires a one-time password or other MFA, Orca forwards the prompt to you; just fill it in.
:::

### 3. Add a remote project

Click **Add project**, choose the SSH host you just added, then pick a remote Git repository (a plain folder without Git works too).

### 4. Open a worktree remotely

1. Create a new worktree and choose this SSH host under **Run on**. Orca runs `git worktree add` on the remote host.
2. Start an agent; it runs on the remote machine, not your laptop.
3. Edit files directly in Orca; saves sync to the remote file system.
4. Review diffs, commit, and push on your laptop as usual.

![Choosing Local or an SSH host under Run on when creating a worktree](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/ways-to-run-run-on.png)

### 5. Reach remote dev servers

Did an agent start a dev server on the remote host? Open the **Ports** tab in the right sidebar (`Cmd+Shift+I`). Orca lists the ports listening on the remote host; click one to forward it locally, then open it in the built-in browser.

### What if the connection drops

Each worktree has a status indicator: green for connected, yellow for reconnecting, red for disconnected. If your laptop sleeps, Wi-Fi drops, or even Orca is closed, remote agents keep running on the host; once you reconnect, terminals reattach automatically and the scrollback is still there.

::: warning Note
Not being able to reach the host doesn't mean the tasks there have stopped. Before reconnecting, don't rush to start another agent in the same worktree; check what's happening on the host first.
:::

Also, right-click an SSH worktree and choose **Open in** to open that remote path directly in VS Code, Cursor, or Zed via Remote SSH (configure the editor first in **Settings → General → Workspaces → Open in**).

## Remote Orca Server in brief

Remote Orca Server (currently in Beta) takes a different approach: one machine **fully owns** the Orca runtime, with projects, worktrees, terminals, and agent sessions all on it; your laptop, browser, and phone are just interfaces that connect to it. Your laptop sleeps and agents keep running; connect from another device and it's still the same set of sessions.

The simplest setup is to install the Orca desktop app and [Tailscale](https://tailscale.com/) on both computers and sign in to the same tailnet:

1. **On the server**: open **Settings → Remote hosts**, click **Share** next to **Share this computer**, set **Who will open the link** to **Another device**, set **Address** to the Tailscale address (usually `100.x.y.z`), click **Create link**, and copy the **Access link**.
2. **On the laptop**: open **Settings → Remote hosts**, click **Add server**, paste the access link, and click **Add server** again. If it shows **Disconnected**, click **Connect**.

For a Linux server without a GUI, start `orca serve` from the command line. On Linux the CLI is called `orca-ide`:

```bash
orca-ide serve --pairing-address <server's Tailscale IP>
```

It prints a pairing link in the terminal; paste it into **Add server** on your laptop. To keep it running long-term, install it as a system service with `orca-ide serve service install`.

::: warning Note
- An access link is as good as a password; send it only to the device you're pairing. If you sent it to the wrong place, click **Revoke** under **Active links** in **Share this computer** on the server.
- Don't expose the Orca port directly to the internet; use Tailscale, a trusted LAN, or an SSH tunnel.
- Agent CLIs and `git` must be installed and signed in on the **server**.
:::

## Windows users: use WSL as a host

On Windows, Orca can use a WSL 2 distro as a host: Orca runs a small server inside the distro, and git, file access, and terminals run directly in Linux instead of going through Windows paths. WSL 1 distros are listed but can't be used as hosts.

### Add a WSL host

1. Open **Settings → Remote hosts** and click **Add WSL distro** in the **WSL hosts** section. You can also get there from **Add a project** by choosing **Add remote host… → Add WSL distro**.
2. Pick a distro; each shows **Running** or **Stopped**.
3. Click **Add host**. If the distro isn't running, the button reads **Start and add**, and Orca starts it first.

The first setup installs the Orca server inside the distro (downloading a Node runtime of about 55 MB) and may take a minute.

### Move existing WSL projects

Projects you previously opened from a `\\wsl.localhost\<distro>\…` path still run from the Windows side. In that project's menu in the sidebar, choose **Move to &lt;distro&gt; host…** to move it onto the WSL host. When you add a new folder from a `\\wsl.localhost` path, the **Add a project** dialog also offers to run it on the WSL host.

::: tip Agents must sign in inside WSL
When a project runs on a WSL host, terminals run inside the distro, so agent CLIs must be installed and signed in inside WSL (a sign-in on the Windows side doesn't count). Also, WSL hosts are only available in the Orca desktop app, not `orca serve`; to access from another computer, use **Share this computer** in the desktop app.
:::

For more details, see the official docs: [Ways to run Orca](https://orca.dev/docs/ways-to-run), [SSH worktrees](https://orca.dev/docs/ssh), [Remote Orca Servers](https://orca.dev/docs/remote-servers), [WSL Hosts](https://orca.dev/docs/wsl-hosts).
