---
title: 让 3 个 AI 工具同时赛马
---

# 让 3 个 AI 工具同时赛马

## 1. 添加仓库

点击侧边栏顶部的 **Add project**，选择一个本地 git 仓库。Orca 会把你的默认分支用作 **base ref**，每个新 worktree 都从这条分支开始。

## 2. 创建 worktree

点击仓库名称旁边的 **+**，输入任务名称（例如 `fix-login-race`）。

确认 **Branch from** 的 ref，默认是你的 base ref（`origin/main`）。

## 3. 选择智能体

在新 worktree 的启动器里选一个智能体；也可以先打开一个终端，再从终端的 **agent combobox** 里选择 Claude Code、Codex、Cursor CLI 或其他[支持的智能体](https://orca.dev/docs/agents/supported)。Orca 会在这个 worktree 的目录里启动它，并直接使用你本机 CLI 已有的登录，不需要在 Orca 里再登录一次。

启动器会预选你的默认智能体（在 **Settings → Agents** 里设置）。只想要普通 shell 时，选 **Blank Terminal**。

::: tip 列表里没有你的智能体？
先在普通终端里安装并登录一次该 CLI，然后打开 **Settings → Agents**，点击 **Refresh**。如果它装在 `PATH` 之外，展开该智能体那一行，在 **Command** 里填写可执行文件的完整路径。详见 [接入你的 AI 智能体](./05-agents)。
:::

## 4. 让三个智能体竞赛同一任务

再重复第 2 步和第 3 步两次，这样你就有三个从同一 base ref 创建的隔离 worktree：

- `fix-login-race` → Claude Code
- `fix-login-race-2` → Codex
- `fix-login-race-3` → Cursor CLI

向每个智能体发送相同的提示。每个智能体都会编辑自己的分支和文件，互不干扰。

::: tip 发送相同提示的技巧
先把提示完整写好，再原样粘贴给三个智能体，不要临时改措辞，这样比较才公平。同一份提示并行跑，比失败后一次次串行重试更快。
:::

## 5. 审阅胜出方案并提交

完成后，打开每个 worktree 的 diff 视图，比较它们的做法。对最强的方案，使用 [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff) 留下内联评论，并把它们作为一条汇总后的修订提示发回去。

比较 diff 时可以这样看：三个智能体改法一致的地方，通常是直截了当的改动；它们分歧的地方，往往就是值得重点检查的边界情况。

diff 确认没问题后，直接在胜出的 worktree 里提交、推送并创建 pull request，见 [Commit & push from Orca](https://orca.dev/docs/review/commit-push)。

::: warning 注意
删除另外两个 worktree 之前，先检查里面有没有想保留的未提交改动。删除 worktree 会移除它的文件夹；分支已合并会一并删除，未合并的分支会保留下来供你审阅。详见 [用好 worktree](./04-worktrees)。
:::
