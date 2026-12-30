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

## 4. 让三个智能体竞赛同一任务

再重复第 2 步和第 3 步两次，这样你就有三个从同一 base ref 创建的隔离 worktree：

- `fix-login-race` → Claude Code
- `fix-login-race-2` → Codex
- `fix-login-race-3` → Cursor CLI

向每个智能体发送相同的提示。每个智能体都会编辑自己的分支和文件，互不干扰。

## 5. 审阅胜出方案并提交

完成后，打开每个 worktree 的 diff 视图，比较它们的做法。对最强的方案，使用 [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff) 留下内联评论，并把它们作为一条汇总后的修订提示发回去。
