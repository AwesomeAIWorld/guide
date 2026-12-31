---
title: 下载安装与连接电脑
---

# 下载安装与连接电脑

读完这篇，你的电脑会接入 Multica，本机的编程工具会出现在 **Runtimes** 页面上并显示在线，可以开始创建智能体。

## 1. 先装好并登录一款编程工具

智能体靠你电脑上的编程工具干活，Multica 不自带这些工具。只装你打算用的那一款就行。

1. 按工具官方文档安装，例如 Claude Code、Codex 或 Cursor Agent。
2. 在终端里单独启动一次，完成登录或模型服务商设置。如果它在终端里都完成不了请求，守护进程调用它时也会以同样方式失败。
3. 确认命令能被找到（把 `<command>` 换成 `claude`、`codex`、`cursor-agent` 等）：

**macOS / Linux**

```bash
command -v <command>
<command> --version
```

**Windows（PowerShell）**

```powershell
Get-Command <command>
<command> --version
```

::: warning 注意
版本太旧的工具不会被注册为运行时。例如 Claude Code 需要 2.0.0 及以上，Codex 需要 0.100.0 及以上，Copilot 需要 1.0.0 及以上。登录凭据由工具自己保存在本地，Multica 不会拿到。
:::

接下来二选一：用桌面端（最省事），或者用 Web 加命令行。

## 2. 方式 A：安装桌面端

1. 打开 [下载页](https://multica.ai/download)，按系统和芯片架构选择安装包：macOS 用 `.dmg`，Windows 用 `.exe`，Linux 用 `.AppImage`、`.deb` 或 `.rpm`。
2. 安装后登录，支持邮箱验证码和 Google，和 Web 端用同一个邮箱。
3. 登录后桌面端会自动启动内置的守护进程，接入这台电脑，并为检测到的每款编程工具分别注册一个运行时。

桌面端和 Web 端可以同时登录，数据是共享的。

::: tip 还想在终端里用 multica 命令？
桌面端内置的 CLI 只服务于它自己管理的运行时。如果你也想在终端里运行 `multica issue` 之类的命令，需要按方式 B 单独安装 CLI。
:::

## 3. 方式 B：Web + 命令行（也用于添加其他电脑）

1. 在 [multica.ai](https://multica.ai) 登录。
2. 打开侧边栏 **Team → Runtimes**，点右上角 **Add runtime**，选择 **Other machine or server**。
3. 在目标电脑的终端里运行弹窗给出的两条命令：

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

4. `multica setup` 会打开浏览器完成登录，然后让守护进程在后台运行。守护进程上线后，弹窗通常在一分钟内检测到这台电脑。

![Add a computer 弹窗：两条命令和等待检测提示](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/quickstart-add-computer.2eekdhyr3drs4.webp)

两种常见情况：

- **安装后终端找不到 `multica`**：先运行脚本输出的 `export PATH` 命令，再运行 `multica setup`。
- **目标电脑没有浏览器**（比如服务器）：第二条命令改用 `multica setup --remote`，在另一台设备上打开终端显示的网址确认登录，再把一次性代码粘贴回原终端。

::: tip 开机自动启动
用命令行启动的守护进程重启电脑后不会自己回来。运行 `multica daemon autostart enable` 即可登录系统时自动启动，用 `multica daemon autostart status` 查看状态。桌面端启动的守护进程由桌面端管理，不需要这一步。
:::

## 4. 确认运行时在线

打开 **Team → Runtimes** 页面，你的编程工具应该出现在这台电脑下面，并显示在线。看到这一步，就可以去创建智能体了。

![Team → Runtimes：这台电脑显示 Online](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-runtimes-list.1fjra4ujal8bj.webp)

刚装了新工具却没出现？正在运行的守护进程每两分钟检查一次新工具。想立刻检测：

- **桌面端**：退出并重新打开 Multica Desktop。
- **命令行**：运行 `multica daemon restart`。

命令行方式下常用的守护进程命令：

| 命令 | 作用 |
| --- | --- |
| `multica daemon status` | 查看守护进程和连接状态，包括某个检测到的工具为什么被跳过 |
| `multica daemon start` | 已登录但守护进程停了时启动它 |
| `multica daemon restart` | 重启并重新检测本机工具 |
| `multica daemon logs -f` | 实时查看日志 |
| `multica daemon stop` | 停止守护进程 |

守护进程意外退出后，运行时最晚约 3 分钟会被标记为离线：失联后 5 分钟内 **Runtimes** 页面显示 “Recently lost”，之后显示 “Offline”。离线期间派出的任务会在队列里等，电脑恢复在线后再被认领。

## 5. 没检测到工具时按顺序排查

1. 在终端里直接运行这个工具，确认已安装并登录。
2. 用 `command -v` 或 `Get-Command` 核对真实的命令名和路径。
3. 运行 `multica daemon logs -f`，找版本、路径或认证相关的报错。
4. 重启守护进程，让它重新读取当前环境。
5. 回到 **Runtimes** 页面，确认电脑和工具都在线。

::: warning 注意
如果终端能找到工具，桌面端或后台守护进程却找不到，通常是两边的 `PATH` 不一样。先重启应用；还不行就用对应的 `MULTICA_<PROVIDER>_PATH` 环境变量指定工具的绝对路径。另外，守护进程至少要检测到一款内置支持的编程工具才会启动。
:::

电脑接好后，进入下一篇：[创建智能体，派出第一个任务](./03-first-task)。

更多细节见官方文档：[Install AI coding tools](https://multica.ai/docs/install-agent-runtime)
