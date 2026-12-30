---
title: Orca 是什么
---

# Orca 是什么

Orca 是**开源的桌面 IDE**，可在相互隔离的 git worktree 中并排运行 Claude Code、Codex、Gemini CLI。

::: tip 什么是 git worktree？
同一个仓库，同时开多个独立的工作文件夹，不用反复 clone，也不用来回切换分支。
:::

在 Orca 里，每个任务都有自己的 git worktree，以及可选的、按 worktree 划分的浏览器标签页。这样你可以把工作分发给 Claude Code、Codex、Cursor CLI、Antigravity 等智能体，而不必 stash 暂存、来回切分支。

## 你可以用 Orca 做什么

### 在隔离分支上并行运行智能体

把同一个任务分别交给两三个智能体，各自在独立的 worktree 中工作，比较它们的 diff，再合入最好的方案。

### 逐行审查 AI 生成的代码

对照基准版本查看改动，在代码块内添加批注，最后把所有修改意见合并成一条修订指令，发送给 AI。

### 使用你自己的订阅

Orca 本身免费，智能体用的是你已有的 Claude Code、Codex 等账号和订阅。

### 把重复性工作交给 bot

配置一个有自己的记忆和日程的 AI 队友，让它接手重复性的工作。
