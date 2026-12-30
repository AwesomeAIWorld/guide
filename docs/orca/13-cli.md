---
title: Orca CLI 与自动化
---

# Orca CLI 与自动化

`orca` 命令行可以在任意终端里操控正在运行的 Orca：建 worktree、给终端发命令、打开文件和 diff、驱动内置浏览器、跑定时任务。它也是给 AI 智能体用的：装上 Orca skills 后，智能体就能自己调用这些命令。

## 1. 安装 CLI

CLI 随桌面 App 一起提供，只需要注册一下：

1. 打开 **Settings → General → Command line**，注册命令行工具。
2. 打开一个新终端，确认能找到 Orca：

```bash
command -v orca
orca status --json
```

如果 Orca 没在运行，用 `orca open --json` 启动它（不会抢走你当前窗口的焦点）。

::: warning Linux 上叫 orca-ide
GNOME 自带的屏幕阅读器已经占用了 `/usr/bin/orca`，所以 Linux 上命令是 `orca-ide`，检查时用 `command -v orca-ide`。下文的 `orca` 在 Linux 上都换成 `orca-ide`。
:::

::: tip 提示 command not found？
macOS 上 CLI 装在 `/usr/local/bin`，该目录不存在时装在 `~/.local/bin`，确认它在你的 `PATH` 里。Windows 安装程序会自动把 `orca` 加到 `PATH`。
:::

## 2. 常用命令

需要被脚本解析时加 `--json`；只是自己看，可以省略。

**worktree**

```bash
orca worktree ps --json                                       # 列出 worktree 和状态
orca worktree current --json                                  # 当前所在的 worktree
orca worktree create --repo id:<repoId> --name fix-login --json
orca worktree create --repo id:<repoId> --name review-pr-123 --pr 123 --json
orca worktree set --worktree active --comment "已复现 bug" --json   # 留进度备注
orca worktree rm --worktree id:<id> --force --json
```

`--worktree` 可以用 `active`（当前目录所在的 worktree）、`path:/abs/path`、`branch:分支名`、`issue:123` 这样的选择器，不必记长 ID。`<repoId>` 可以用 `orca repo list --json` 查。

**终端**

```bash
orca terminal list --json
orca terminal read --json                                     # 读终端输出
orca terminal send --text "npm test" --enter --json           # 发命令并回车
orca terminal create --worktree path:/projects/app --command "npm test" --json
```

**智能体**

```bash
orca agent installed --json                                   # 本机可用的智能体
orca agent launch --agent claude --prompt "写设计文档" --json   # 在当前工作区启动智能体
orca agent list --json                                        # 正在运行的智能体及会话 ID
```

**文件**

```bash
orca file open src/App.tsx                                    # 在 Orca 里打开文件
orca file diff src/App.tsx --staged                           # 打开 diff
```

文件默认在后台打开，加 `--focus` 才会跳过去。

## 3. 设置定时自动化

自动化就是「按计划运行一段提示词」，适合每天分诊 issue、定时 review、例行维护。推荐流程：先建一个**停用**的，试跑满意再启用。

**第一步：创建（先停用）**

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

- `--trigger`：可用 `hourly`、`daily`、`weekdays`、`weekly`，或 cron 表达式（如 `"0 18 * * 1-5"`），或 RRULE。要固定时区就加 `--timezone <IANA 时区>`，例如 `Asia/Shanghai`。
- 运行位置：`--repo` 每次在仓库里新建或选择工作区；`--workspace active` 在一个现有工作区里运行。两个都不写时，Orca 会尽量用当前目录所在的 worktree。
- `--provider`：用哪个智能体，如 `claude`、`codex`。

**第二步：手动试跑**

```bash
orca automations run <automationId> --json
orca automations runs --id <automationId> --json     # 查看运行记录
```

**第三步：检查并启用**

```bash
orca automations list --json
orca automations show <automationId> --json
orca automations edit <automationId> --enabled --json
```

用 `edit` 可以改名称、提示词、智能体、目标、计划；`remove` 会连同运行记录一起删除。

几个实用选项：

- `--precheck "<命令>"`：每次定时运行前先跑一条 shell 命令，退出码为 `0` 才继续，否则跳过本次（状态为 `skipped_precheck`）。适合「有待 review 的 PR 才跑」这类场景。手动 **Run now** 会忽略预检。
- `--reuse-session`：在现有工作区里运行时，后续运行接着上一次的终端会话，不每次从空白开始。
- `--extra-agent-args="--model opus"`：只给这一个自动化指定模型或推理强度。

在桌面的 **Automations** 页面也能看到所有自动化，可以按主机、启用状态、上次运行结果筛选。

::: tip 和 Bot 的定时任务有什么区别？
CLI 自动化是「定时跑一段提示词」，适合脚本化管理；Bot 的定时任务直接在聊天里说就能建，还能响应 Slack、GitHub 等事件。见 [Bots：配一个 AI 队友](./11-bots)。
:::

## 4. 给智能体装 Orca skills

Orca skills 是给智能体的「说明书」，装上后智能体就知道什么时候、怎么调用 Orca CLI。用 `npx skills add` 安装（需要 Node.js 22.20 或更高版本）：

```bash
npx skills add https://github.com/stablyai/orca --skill orca-cli --global
```

常用的几个：

| Skill | 用途 |
| --- | --- |
| `orca-cli` | 操作 worktree、终端、文件、自动化、内置浏览器 |
| `orchestration` | 多智能体协作：分派任务、监督 worker |
| `orca-computer-use` | 操作本机桌面应用 |
| `orca-linear` | 读写 Linear 工单 |

把命令里的 `--skill` 换成对应名字即可。默认的智能体设置通常会装 `orca-cli`、`orca-computer-use` 和 `orchestration`。

安装的其实是一个简短的入口文件，智能体用时会通过 CLI 加载与当前 Orca 版本匹配的完整指南，所以命令参数不会过时：

```bash
orca skills list
orca skills get orca-cli
```

**没有图形界面的机器**（SSH、容器、CI）可以不用 `npx`，直接用 CLI 安装和更新：

```bash
orca skills install --skill orca-cli --skill orchestration
orca skills update --all --dry-run     # 先看会改什么
orca skills update --all
```

在桌面上，Orca 发布新版 skill 时会提示 **update available**，打开 **Update skills** 确认计划即可更新；你自己改过的副本会被保留，不会被覆盖。

更多细节见官方文档：[CLI overview](https://orca.dev/docs/cli/overview)、[Scheduled automations](https://orca.dev/docs/cli/automations)、[Skills registry](https://orca.dev/docs/cli/skills)、[CLI reference](https://orca.dev/docs/cli/reference)
