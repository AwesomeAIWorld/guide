---
title: 接入你的 AI 智能体
---

# 接入你的 AI 智能体

Orca 本身不带模型，它负责在每个 worktree 里启动你已经装好的 AI 编程 CLI，并帮你管好状态、账号、额度和 MCP 工具。这篇讲怎么把智能体接进来、怎么在多个账号间切换、怎么看剩余额度，以及怎么让 MCP 服务器配置一次就对所有智能体生效。

## 支持哪些智能体

任何命令行智能体都能在 Orca 的终端里运行。下面这些已经内置在智能体选择器里，可以一键启动，部分还有更深的集成：

| 智能体 | 用量显示 | 多账号切换 | Chat UI |
| --- | --- | --- | --- |
| Claude Code | ✓ | ✓ | ✓ |
| Codex | ✓ | ✓ | ✓ |
| Cursor CLI | ✓ | | ✓ |
| Gemini | ✓ | | ✓ |
| GitHub Copilot CLI | ✓ | | ✓ |
| Grok | ✓ | | ✓ |
| Kimi | ✓ | | ✓ |
| OpenCode | ✓ | 账号配置（account profiles） | ✓ |
| Qwen Code | | | ✓ |
| Aider、Amp、Cline、Continue 等 | | | |

完整列表（四十多个）见官方的 [Supported agents](https://orca.dev/docs/agents/supported)。

::: warning 注意权限
新启动的智能体默认会带上各自的「跳过确认」参数，例如 Claude 的 `--dangerously-skip-permissions`、Codex 的 `--dangerously-bypass-approvals-and-sandbox`，智能体执行 shell 命令时不会逐条问你。worktree 只是隔离的检出，不是安全沙箱。如果不完全信任这个任务，在 **Settings → Agents → Agent permissions** 里改成 **Manual**。
:::

## 1. 让 Orca 识别已安装的 CLI

Orca 直接使用 CLI 在你电脑上已有的登录，所以先在普通终端里装好并登录一次：

1. 安装 CLI，例如 Claude Code：`npm i -g @anthropic-ai/claude-code`。其他智能体按各自官方文档安装。
2. 在任意终端里登录一次：
   - Claude Code：运行 `claude`，完成登录；
   - Codex：按 OpenAI 文档在终端登录，Orca 会读取 `~/.codex`；
   - Cursor CLI：运行 `cursor-agent login`。
3. 打开 Orca 的 **Settings → Agents**。如果列表里还没有它，点击 **Refresh**。
4. 如果 CLI 装在 `PATH` 之外，展开该智能体那一行，在 **Command** 里填写可执行文件的完整路径。路径存在后，Orca 就会把它标记为已安装。

之后在任意 worktree 的启动器，或终端的 **agent combobox** 里选它即可启动。Orca 会在这个 worktree 的目录里运行它，并在侧边栏显示工作中、等待你、已完成等状态。

::: tip 终端还是聊天界面
Claude Code、Cursor 等智能体的那一行有 **Chat** 和 **CLI** 两个选项，决定新会话默认在 Chat UI 里打开还是在终端标签页里打开。
:::

## 2. 多账号切换

很多人会准备多个 Codex 或 Claude 账号，轮流使用来扩充额度。Orca 里每个账号只需添加一次，之后一键切换，不用重新登录，也不用改配置。

**添加账号：**

1. 打开 **Settings → AI Provider Accounts → Codex**（Claude 账号在 **Settings → AI Provider Accounts → Claude**）。
2. 点击 **Add Account**，在浏览器里完成登录。
3. 每个账号重复一次。每个账号的登录互相独立，添加新账号不会把其他账号登出。

不添加任何账号也可以，Orca 会使用你本机原来的登录，也就是列表里的 **System default**。

**切换账号：**

1. 点击状态栏里的 Codex 标签打开账号切换器（也可以在 Settings 里选）。
2. 选中要用的账号。之后新启动的会话都会用它；已打开的聊天会在下一条消息前切过去。
3. 已经在运行的终端会话不受影响，会继续使用启动时的账号，直到你重启它。

利用这一点，可以让两个终端同时跑在不同账号上：启动一个，切换账号，再启动下一个。注意额度仍然按各账号自己的套餐计算，Orca 不会把多个账号的额度合在一起。

::: tip 额度用完自动换号
在 **Settings → AI Provider Accounts** 打开 **Switch accounts automatically**。某个账号确认触达用量上限时，Orca 会在当前这一轮结束后，把符合条件的 Codex 终端和任务切到下一个已保存的账号上重启。
:::

## 3. 查看额度和用量

Orca 会在底部状态栏显示 Claude Code、Codex、Cursor、Gemini、GitHub Copilot CLI、Grok、Kimi 等智能体的用量，让你在智能体卡住之前就知道离上限还有多远：

- 当前账号在套餐里的用量；
- 5 小时、每日、每周等时间窗口距离重置还有多久；
- 超过某个上限的 80% 时出现警告标记；
- 服务商提供时，还会显示额度余额，例如 Claude 的 usage credits、Codex credits。

常用操作：

1. 点击状态栏的用量区域，打开 **Usage** 面板。所有服务商按「最紧张的额度」排在最前，可以整体刷新或单独刷新某一行。
2. 有可用的额度重置时，在对应行选择 **Use reset**。
3. 想把数字显示成「已用」还是「剩余」，到 **Settings → Appearance → Status bar → Usage percentages** 里选 **% used** 或 **% remaining**。
4. 在 Claude 的聊天界面里输入 `/usage`，可以看到当前聊天用的是哪个账号、还剩多少额度。

状态栏始终显示**当前激活账号**的用量，其他账号的用量可以在账号切换器里看到。Cursor 的用量来自本机已有的 Cursor 登录，如果登录过期，重新运行 `cursor-agent login`。

::: tip 费用只是估算
统计页里的「estimated cost」是 Orca 按本地价格表算出的估计值，不是服务商的真实账单。要看准确花费，以服务商控制台为准。
:::

## 4. MCP：配置一次，全体可用

MCP 服务器能给智能体加上额外工具，比如 issue 跟踪、数据库、最新的库文档。在 Orca 里只需添加一次，这台机器上新启动的智能体会话都能用上，不用在每个智能体里分别配置。

1. 打开 **Settings → MCP servers**（如果你的 Orca 有 Skills 页面，则是 **Settings → Skills & MCP**）。
2. 点击 **Add a server**，从目录里选择常用服务器（GitHub、Linear、Sentry、Vercel、Notion 等），点 **Add**。需要登录的会直接打开浏览器。
3. 目录里没有的，用 **Custom server**，粘贴下面任意一种：
   - 服务器 URL，例如 `https://mcp.example.com/mcp`；
   - 启动命令，例如 `npx -y @modelcontextprotocol/server-postgres`；
   - 其他工具配置里的 `mcpServers` 片段；
   - `claude mcp add …` 或 `codex mcp add …` 命令。
4. 需要登录的服务器只登录一次，所有智能体共用这个登录，Claude 和 Codex 的多个账号也一样。
5. 点击某个服务器打开详情页，可以按智能体逐个开关，也可以选择对哪些仓库生效。

**已经在智能体里配过 MCP？** 在 **In your agents** 列表里，可以看到你在 Claude Code（`~/.claude.json`）、Codex（`config.toml`）等智能体自己的配置里添加过的服务器。选 **Move to Orca** 会把它移到 Orca 统一管理，并备份被修改的配置文件；选 **Copy to Orca** 则保留智能体里的原配置。

::: warning 注意
改动只对**新会话**生效。已经在运行的终端智能体会继续用启动时的服务器，Orca 会提示你重启空闲的终端；聊天会在下一轮自动用上。另外，每台电脑（或远程 Orca 服务器）各自维护一份列表，换机器要重新添加和登录。
:::

如果只想让某个服务器在某个仓库里关掉，到该仓库的 **Project Settings → MCP servers** 里切换开关即可。

更多细节见官方文档：[Supported agents](https://orca.dev/docs/agents/supported)、[Hot-swap Codex accounts](https://orca.dev/docs/agents/codex-hot-swap)、[Usage & rate-limit tracking](https://orca.dev/docs/agents/usage-tracking)、[MCP servers](https://orca.dev/docs/agents/mcp-servers)。
