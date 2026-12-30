---
title: 常见问题
---

# 常见问题

遇到问题先在这里找；没有覆盖到的，见文末的反馈渠道。

### 智能体启动不了

1. 先在 Orca 之外的普通终端里运行这个智能体的命令（例如 `claude`、`codex`）。如果也失败，问题在 CLI 本身：检查是否装好、是否已登录。
2. 如果只在 Orca 里失败，到 **Settings → Agents** 确认 Orca 能在它的 `PATH` 里找到这个命令。
3. 点标签页上的 **Restart** 按钮重启。

### 创建 worktree 失败

1. 起点分支可能还没拉取到本地。在仓库里打开终端运行：

   ```bash
   git fetch origin
   ```

2. 目标目录可能已经有这个分支的 worktree。删掉旧的，或换一个分支名重试。

### diff 视图显示不对或卡住

1. 点 diff 工具栏上的刷新图标，让 Orca 重新读取 worktree。
2. 如果你在外部用 `git` 做了 rebase、reset 等操作，刷新一下就会同步。

### 终端提示 `orca: command not found`

1. 打开 **Settings → General → Command line**，注册命令行工具。
2. macOS 上它装在 `/usr/local/bin`（该目录不存在时装在 `~/.local/bin`），确认这个目录在你 shell 的 `PATH` 里。
3. Windows 安装程序会自动把 `orca` 加进 `PATH`，重新打开终端试试。
4. Linux 上命令叫 `orca-ide`，不是 `orca`。

### Codex 报错 `path must be shorter than SUN_LEN`

把 Orca 更新到 v1.4.212 或更高版本。新版会自动处理受影响的账号目录，不需要你挪动账号或改 `~/.codex/config.toml`。

### Orca 问我用哪份配置（profile）

当配置的 JSON 和 SQLite 两份副本内容不一致时，Orca 会显示各自的保存时间，让你选：

1. 一般选 **Use SQLite (Recommended)**；如果你确定 JSON 那份更新，选 **Use JSON**。
2. Orca 会应用你的选择并重启。
3. 想先检查两份文件，选 **Quit**。

### SSH 连上了，但远程终端用不了

1. 第一次连接 SSH 主机或 WSL 时，Orca 要在那边安装托管服务和 Node.js。如果网络访问不了 nodejs.org，点报错里的 **Use a Node.js mirror…**，或在 **Settings → Advanced → Network → Node.js Download Mirror** 填一个 `nodejs.org/dist` 镜像地址，然后重新连接。
2. 到 **Settings → SSH Hosts** 查看主机运行的服务状态；**Settings → Orca on your SSH hosts** 可以更新、回滚或修复它。
3. 如果是 Linux 主机，安装编译工具链（`make`、`g++` 或 `clang++`、`python3`）后重连，让 Orca 能编译原生模块。

### GitHub PR 面板、检查或 Tasks 报错

通常是限流、`gh` 登录失效、权限范围不够或没有仓库访问权限。在终端里依次检查：

```bash
gh auth status -h github.com
gh api user
gh api rate_limit --jq '.resources.core'
```

完整排查表见官方的 [Troubleshooting GitHub errors](https://orca.dev/docs/github-errors)。

### 内置浏览器报 `browser_no_tab`

当前 worktree 没有打开的浏览器标签页。手动打开浏览器面板并访问一个网址，或运行：

```bash
orca browser tab create --url https://example.com
```

### Orca 很卡、占内存

1. 关掉暂时不用的 worktree，每个 worktree 都会保持文件监听。
2. 分屏里开很多浏览器标签页最吃内存，不需要的就关掉。

### Windows：内存越来越少，却找不到是哪个程序占的

可能是显卡驱动问题，导致已退出的进程得不到释放，内存被内核吃掉，Orca 常被误认为是元凶。

1. 快速判断：打开 **任务管理器 → 详细信息**，看 **PID** 列。如果进程数正常，但 PID 已经到几十万甚至更高，说明已退出的进程在堆积。
2. 已知原因之一是 AMD 集成显卡驱动 `amdkmdag.sys`。安装 AMD 官方驱动（已测试 `32.0.21045.5002` 正常）。
3. 回收内存要用 **重启**，不要用「关机」：开启快速启动时，关机会保留内核状态，泄漏的内存不会释放。

### 手机端连不上电脑

见 [手机端：随时跟进智能体](./12-mobile) 末尾的「连不上怎么办」。最常见的原因：Relay 模式下桌面没登录 Orca、局域网模式下手机和电脑不在同一网络、配对码过期，或手机 App 与桌面版本不匹配。

## 还没解决？

1. 找到日志文件夹，提交问题时附上：
   - macOS：`~/Library/Application Support/Orca/logs`
   - Windows：`%APPDATA%\Orca\logs`
   - Linux：`~/.config/Orca/logs`
2. 在工作区侧边栏底部的 **Help**（**?**）菜单里点 **Send Feedback**，可以附截图。
3. 应用崩溃了，用 **Help** 菜单里的 **Report Crash...**（macOS 在菜单栏；Windows / Linux 在标题栏 Orca 图标旁的 **···** 菜单）。
4. 也可以去 [GitHub Issues](https://github.com/stablyai/orca/issues) 提 bug，或到 [Discord](https://discord.gg/fzjDKHxv8Q) 实时求助。

更多细节见官方文档：[Troubleshooting & FAQ](https://orca.dev/docs/troubleshooting)
