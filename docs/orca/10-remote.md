---
title: 远程开发：SSH 与远程服务器
---

# 远程开发：SSH 与远程服务器

Orca 不一定要在笔记本上跑智能体。编译慢、要用 GPU、想让智能体在你合上电脑后继续干活，都可以把 worktree 放到别的机器上，而编辑器、diff 和界面仍留在你面前。

## 四种运行方式怎么选

| 方式 | 文件和智能体在哪 | 适合谁 |
| --- | --- | --- |
| **Local**（本地） | 你自己的电脑 | 日常开发，电脑够快、任务不长 |
| **SSH target** | 通过 SSH 连接的远程主机 | 已经有 Linux VPS、开发机、GPU 机器 |
| **Remote Orca Server** | 运行 Orca 桌面版或 `orca serve` 的机器 | 想要一台常开的机器，手机、网页端、自动化共用同一套会话 |
| **Cloud VM** | 每个 worktree 一台临时虚拟机 / 沙箱 | 每个任务要一个干净、用完即弃的环境 |

简单判断：

- 对方机器**已经开着 SSH 服务**（比如 Linux 服务器）→ 用 **SSH**，不用在上面装 Orca 应用。
- 对方是**你本来就在用 Orca 的电脑**（比如家里的 Windows 台式机、Mac mini），或者你想要一台**常开的 Orca** 给手机和自动化用 → 用 **Remote Orca Server**。
- 想每个任务都拿一个全新沙箱 → **Cloud VM**（实验功能，需自带云服务商账号，本文不展开）。

几种方式可以在同一个 Orca 里混用。注意 Orca 不卖 VPS，远程方式用的都是你自己掌控的机器和云账号。

## 通过 SSH 在远程机器上跑智能体

SSH 模式下，运行时仍归你笔记本上的 Orca 管：`git worktree` 和智能体跑在远程主机上，编辑器、diff 和浏览器留在本地。

### 1. 准备远程主机

在远程主机上装好 `git`，以及你要用的智能体 CLI（Claude Code、Codex 等），**并在远程主机上登录它们**。笔记本上的登录不会带过去。

### 2. 添加 SSH 主机

1. 打开 **Settings → Remote hosts**。
2. 点击 **Add Target**。
3. 填写 host、user、port，以及可选的私钥文件。更省事的办法是打开同一个对话框里的 **OpenSSH config** 选择器，从 `~/.ssh/config` 里搜索并选一个主机，自动填好表单。
4. 如果私钥有密码，第一次连接时 Orca 会提示你输入。密码只保存在本次 Orca 会话的内存里，关掉 Orca 就清除。
5. 点击 **Test** 测试连接，通过后点 **Save**。

第一次连接时，Orca 会通过你的 SSH 连接在主机上自动装好它自己的托管服务器，不用你操心远程的 Node 版本。你的代码和文件原地不动。

::: tip 主机需要验证码？
如果主机登录时要输入一次性密码或其他 MFA 验证，Orca 会把提示转给你，填完即可。
:::

### 3. 添加远程项目

点击 **Add project**，主机选你刚添加的 SSH 主机，然后选一个远程 Git 仓库（也可以选不带 Git 的普通文件夹）。

### 4. 在远程开 worktree

1. 新建 worktree，在 **Run on** 里选这台 SSH 主机。Orca 会在远程执行 `git worktree add`。
2. 启动智能体，它运行在远程机器上，而不是你的笔记本上。
3. 直接在 Orca 里编辑文件，保存会同步到远程文件系统。
4. 像平常一样在笔记本上看 diff、提交、推送。

![新建 worktree 时在 Run on 里选择本机或 SSH 主机](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/ways-to-run-run-on.png)

### 5. 访问远程的开发服务器

智能体在远程启动了开发服务器？打开右侧边栏的 **Ports** 标签页（`Cmd+Shift+I`），Orca 会列出远程主机上正在监听的端口，点一下就能转发到本地，然后用内置浏览器打开。

### 断线了怎么办

worktree 上有一个状态标记：绿色已连接、黄色重连中、红色已断开。笔记本睡眠、Wi-Fi 掉线甚至关掉 Orca，远程智能体都会在主机上继续运行；重新连上后，终端会自动接回，滚动记录也还在。

::: warning 注意
连不上主机不代表那边的任务停了。重连前别急着在同一个 worktree 上再开一个智能体，先确认主机上的情况。
:::

另外，右键 SSH worktree，选择 **Open in**，可以用 VS Code、Cursor 或 Zed 通过 Remote SSH 直接打开这个远程路径（需先在 **Settings → General → Workspaces → Open in** 里配置好编辑器）。

## Remote Orca Server 简述

Remote Orca Server（目前是 Beta）是另一种思路：让一台机器**完整拥有** Orca 运行时，项目、worktree、终端、智能体会话都在它上面；你的笔记本、浏览器、手机只是连上去的界面。笔记本睡了，智能体照跑；换台设备连上，还是同一套会话。

最简单的方式是两台电脑都装 Orca 桌面版和 [Tailscale](https://tailscale.com/)，并登录同一个 tailnet：

1. **在服务器上**：打开 **Settings → Remote hosts**，在 **Share this computer** 旁点 **Share**，**Who will open the link** 选 **Another device**，**Address** 选 Tailscale 地址（通常是 `100.x.y.z`），点 **Create link**，复制 **Access link**。
2. **在笔记本上**：打开 **Settings → Remote hosts**，点 **Add server**，粘贴访问链接，再点 **Add server**。如果显示 **Disconnected**，点 **Connect**。

没有图形界面的 Linux 服务器，用命令行启动 `orca serve`。Linux 上 CLI 名叫 `orca-ide`：

```bash
orca-ide serve --pairing-address <服务器的 Tailscale IP>
```

它会在终端打印一个配对链接，粘贴到笔记本的 **Add server** 里即可。想长期运行，可以用 `orca-ide serve service install` 装成系统服务。

::: warning 注意
- 访问链接等同于密码，只发给要配对的设备。发错了可在服务器的 **Share this computer** 下 **Active links** 里点 **Revoke**。
- 不要把 Orca 端口直接暴露到公网，用 Tailscale、可信局域网或 SSH 隧道。
- 智能体 CLI 和 `git` 要装在**服务器**上并在那里登录。
:::

## Windows 用户：用 WSL 当主机

在 Windows 上，Orca 可以把一个 WSL 2 发行版当作主机：Orca 在发行版里跑一个小服务器，git、文件访问和终端都直接在 Linux 里执行，不再绕 Windows 路径。WSL 1 发行版会被列出，但不能当主机。

### 添加 WSL 主机

1. 打开 **Settings → Remote hosts**，在 **WSL hosts** 区域点 **Add WSL distro**。也可以从 **Add a project** 进入，选 **Add remote host… → Add WSL distro**。
2. 选一个发行版，每个都会显示 **Running** 或 **Stopped**。
3. 点 **Add host**。发行版没启动时按钮显示 **Start and add**，Orca 会先启动它。

首次设置要在发行版里安装 Orca 服务器（会下载约 55 MB 的 Node 运行时），可能需要一分钟。

### 迁移已有的 WSL 项目

以前从 `\\wsl.localhost\<发行版>\…` 路径打开的项目，仍然是从 Windows 侧运行的。在侧边栏该项目的菜单里选 **Move to &lt;distro&gt; host…**，把它搬到 WSL 主机上。新添加 `\\wsl.localhost` 路径的文件夹时，**Add a project** 对话框也会主动提议用 WSL 主机运行。

::: tip 智能体要在 WSL 里登录
项目跑在 WSL 主机上时，终端在发行版里运行，所以智能体 CLI 要装在 WSL 里并在那里登录（在 Windows 侧的登录不算）。另外 WSL 主机只在 Orca 桌面版里可用，`orca serve` 不支持；想从别的电脑访问，就用桌面版的 **Share this computer**。
:::

更多细节见官方文档：[Ways to run Orca](https://orca.dev/docs/ways-to-run)、[SSH worktrees](https://orca.dev/docs/ssh)、[Remote Orca Servers](https://orca.dev/docs/remote-servers)、[WSL Hosts](https://orca.dev/docs/wsl-hosts)。
