---
title: Review AI code changes line by line
---

# Review AI code changes line by line

When an agent finishes changing code, don't rush to commit. Orca's diff view is designed for reviewing AI code carefully: you can leave a note on any line, send a whole batch back to the agent at once for revision, and then check the result against your notes one by one.

## 1. Open the diff

Every worktree comes with its own diff, which by default compares against the worktree's starting point (the **Branch from** ref chosen at creation).

1. Switch to the worktree you want to review and open its diff view. Changed files also appear in the **Source Control** panel.
2. The combined diff shows changes to **staged, unstaged, and untracked** files together, with a collapsible file tree alongside.
3. To compare against something else, choose any commit, branch, or base ref in the diff toolbar.

A few toggles that make reviewing smoother:

- `F7` / `Shift-F7`: jump to the next / previous change.
- Turn on **Word Wrap** in the **⋯** menu of the diff editor's title bar so long lines wrap instead of scrolling horizontally.
- Turn on **Collapse unchanged regions** in the diff editor's actions menu to fold large stretches of unchanged context and focus on changed lines.
- **Show Whitespace** displays spaces and tabs, useful when tracking down indentation problems.
- Image changes can be viewed side by side, with a slider, or as an overlay (onion-skin).

## 2. Check each hunk with three questions

Go through file by file, and for each change (hunk) ask yourself:

1. Is this change **necessary**?
2. Is it **minimal**, or did it also change unrelated things along the way?
3. Is it **consistent in style** with the surrounding code?

Where you have doubts, don't edit yet; just leave a note.

## 3. Add notes on lines

1. Hover over a line in the diff, and a **+** appears in the line-number gutter.
2. Click **+** (or put the cursor on the line and press `c`).
3. To note multiple lines, drag across adjacent lines or hold `Shift` to extend the selection. The selection is limited to a single hunk, and the line range is marked.
4. Type your feedback; Markdown is supported.
5. Press `Enter` or `Cmd-Enter` / `Ctrl-Enter` to save; `Shift-Enter` adds a new line; `Esc` cancels.

Notes are pinned to specific lines. Even if the diff changes later, Orca tracks the line so the note follows it.

::: tip Writing effective notes
Say clearly "what's wrong" and "how you want it changed," for example "Don't swallow the exception here; log it and rethrow." Keep each note to one point so the agent can address them one by one.
:::

## 4. Send them all back to the agent at once

Send after you've gone through the whole diff:

1. Click **Send to agent** at the top of the diff.
2. Orca combines all your notes into one prompt with line references and shows the **Send notes to** menu.
3. Choose the agent in the current worktree that's responsible for the changes, or start a new agent from the same menu.

To use the keyboard, bind a shortcut to **Send Review Notes to Agent** in **Settings → Keyboard shortcuts**; it has no shortcut by default.

::: tip Why batch them before sending
Sending notes one at a time pulls the agent back and forth, fixing one place and breaking another. Send them all at once and it needs only one round of thinking and one revision, with a much higher hit rate.
:::

## 5. Re-review and mark as resolved

1. After sending, watch the agent's status icon: a spinner means it's working on changes, an amber question mark means it needs your response, and a green dot means it's done (see [Chat, terminals, and panes](./06-workspace) for icon meanings).
2. When it's done, reopen the diff. Your notes are still pinned to their original lines, perfect for checking one by one.
3. For ones that are fixed, click **Resolve** to collapse the note.
4. For ones that aren't fixed right, add more notes. The next time you click **Send to agent**, all unresolved notes go into the next batch.
5. Repeat until the diff is clean.

## 6. See which lines AI wrote

When an agent writes files through its own tools, Orca records which lines it changed. In the diff view, lines written by AI have a subtle marker in the line-number gutter; lines you edit by hand on top of AI code count as human-written again.

This way you know:

- which parts of a PR deserve the closest review;
- that code you just wrote by hand doesn't need rereading, so review goes faster;
- how to tell AI code from human code when you need a security or compliance audit.

::: warning Note
This attribution is stored only locally in Orca and is **not** committed to git. On another computer or in another tool, you won't see these markers.
:::

Once the diff is clean, the next step is [Commit code and open PRs](./08-commit-pr).

For more details, see the official docs: [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff)
