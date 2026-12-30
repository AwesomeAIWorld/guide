---
title: What is Orca
---

# What is Orca

Orca is an **open-source desktop IDE** that runs Claude Code, Codex, and Gemini CLI side by side in isolated git worktrees.

::: tip What is a git worktree?
Multiple independent working folders for the same repository at once, with no repeated cloning and no switching branches back and forth.
:::

In Orca, every task gets its own git worktree, plus optional per-worktree browser tabs. This lets you hand work to agents such as Claude Code, Codex, Cursor CLI, and Antigravity without stashing or switching branches.

## What you can do with Orca

### Run agents in parallel on isolated branches

Give the same task to two or three agents, each working in its own worktree, compare their diffs, and merge the best solution.

### Review AI-generated code line by line

View changes against the base version, add notes inside code blocks, and finally combine all your feedback into a single revision prompt to send to the AI.

### Use your own subscriptions

Orca itself is free; the agents use the Claude Code, Codex, and other accounts and subscriptions you already have.

### Hand repetitive work to a bot

Set up an AI teammate with its own memory and schedule, and let it take over repetitive work.
