---
title: 私聊智能体与收件箱
---

# 私聊智能体与收件箱

读完这篇，你能和智能体一对一聊天、在任意页面随手唤出对话，并用收件箱高效处理分给你、提到你的动态。

## 什么时候用私聊

私聊（Chat）是你和一个智能体之间的对话，**完全私密**，包括管理员在内的其他人都看不到。它不绑定任何 Issue：智能体不会自动读取看板，也不会自己把对话变成 Issue；只有你明确要求时，它才会以你的工作区权限去做事，比如帮你建一个 Issue。

| 你要做的事 | 用什么 |
|---|---|
| 快速提问、讨论方案、写私人草稿 | **Chat** |
| 需要负责人、状态、优先级和交付物 | **Issue** |
| 想让同事看到背景并接着讨论 | **Issue** |

::: tip 结论记得落地
私聊只有你自己能看。团队需要知道的结论，放进 Issue、项目描述或技能里。
:::

## 1. 开始一段对话

1. 在侧边栏打开 **Chat**，点新建，选一个你有权限运行的智能体。
2. 输入消息，可以附带图片或文件。在网页端和桌面端输入 `$`，可以选一个技能只在这次运行里使用。
3. 发送后 Multica 会为这条消息创建一次运行，回复回到当前对话。

几个实用细节：

- 发第一条消息前，界面会显示最多三条该智能体的建议提示，点一下只会填进输入框，不会直接发送。
- 智能体回复后，下方有时会出现后续建议，点一下立即发送；在网页端和桌面端按住 Shift 点击，则只填进输入框。
- 运行时离线时，消息会等它重新上线再处理。
- 想带上项目背景：点输入框左下角 **+** → **Project context**，智能体运行时会拿到该项目的描述、仓库等资源。

后续消息会尽量接着同一个编程工具会话继续，不用重复前文。

## 2. 在任意页面唤出聊天

不必离开当前页面。按 `⌘J`（Windows / Linux 为 `Ctrl+J`）打开或关闭悬浮聊天窗；按 `⇧⌘J`（`Ctrl+Shift+J`）直接开一段新对话，等同点击状态栏的 **Ask Multica**。

- 宽屏时，快捷聊天在底部状态栏右端：智能体正在回复的对话会显示带转圈的小标签，有未读回复时显示彩色圆点，点标签即可打开。**Chat history** 列出最近的对话。
- 窄屏（如竖屏手机）没有状态栏，用右下角的圆形聊天按钮。
- 在 Issue、项目或有标题的文档页面，点悬浮窗里的 **Add this page as context**，或在输入框按 `Tab`，下一条消息会附上这个页面的链接。
- 不想要悬浮窗：**Settings → Preferences → Chat & agents** 里关闭 **Floating chat window**，只对当前设备生效。

![从底部状态栏打开的悬浮快捷聊天窗](https://img.ishelpful.com/multica/tutorial-chat-ask-in-issue.38_cmns7dpoa3.webp)

## 3. 查看、停止和插话

- 智能体工作时，Chat 会显示最近的六个步骤，可以展开查看更早的。
- 要打断，点输入框旁的停止按钮（输入框为空时显示）。已经返回的内容会保留；如果它还什么都没输出，你刚发的消息会连同附件退回输入框，方便改了再发。
- 回复进行中也可以继续打字。运行支持时可以选 **Steer**（在下一个安全节点把消息加进当前回复，不打断）或 **Queue**（等这轮回复结束后再作为新一轮发送）。默认行为在 **Settings → Preferences → Chat & agents → When replying to a running agent** 设置。
- 排队的消息显示在对话末尾，可以调整顺序、**Send now**、编辑或 **Remove**。

## 4. 让智能体稍后回来汇报

直接对智能体说"这个 Issue 可以审阅时告诉我"或"两小时后提醒我"。它会创建一个唤醒，等 Issue 进入某个状态、子 Issue 完成、GitHub PR 合并或关闭、运行结束等情况发生时，在这段对话里再跑一次。

- 输入框上方的条会显示正在等待的唤醒及截止时间；可以 **Cancel wakeup**，或用 **Change timing** 改时间。
- 条件类唤醒默认等 24 小时，最长 7 天；一次性提醒最远可排到 30 天后；一段对话最多 10 个有效唤醒。
- 每天固定跑的任务（如日报）请用 [Autopilot](./08-autopilots)。

## 5. 整理对话列表

在对话行菜单里可以 **Rename chat**、**Pin**（置顶）、**Archive**（归档后只读）、**Unarchive**、**Delete**。

::: warning 注意
删除对话无法撤销，并会停止其中尚未结束的运行。暂时用不到就归档。
:::

## 6. 用收件箱跟进动态

收件箱是 **Work** 面板里的一个区块，顶部有 **Inbox**、**Snoozed**、**Archived** 三个标签。未读数显示在 **Inbox** 旁和应用栏的 **Work** 上；右键 **Work** 可 **Mark all as read**。

会进收件箱的常见情况：Issue 分配给你或从你这里移走、有人 @ 你、你订阅的 Issue 有新评论或负责人 / 优先级 / 日期变化、你订阅的 Issue 上智能体运行失败、你订阅的 Autopilot 新建了 Issue 或因连续失败被暂停。你自己的操作不会通知你；同一个 Issue 的多条通知合并为一行。

创建 Issue、被分配、评论、被 @ 的人会自动订阅该 Issue；也可以在 Issue 页面随时订阅或取消订阅。

### 逐条处理

点一行打开通知，会跳到相关评论并标为已读。打开后用这些按键快速清理：

| 操作 | 快捷键 | 效果 |
|---|---|---|
| **Archive** | `E` | 归档通知并打开下一条，不改动 Issue |
| **Snooze** | `H` | 先收起，到你选的时间再回到收件箱顶部 |
| **Mark as read / unread** | `U` | 切换已读状态 |
| **Mark as done & archive** | `D` | 把 Issue 标为 Done 并归档通知 |
| **Unsubscribe & archive** | `⇧E` | 不再接收普通更新（@ 你仍会通知） |
| 下一条 / 上一条 | `J` / `K` | 不归档，只切换 |
| 撤销 | `Z` | 撤销刚才的操作 |

Snooze 可以选 **An hour from now**、**In 3 hours**，或直接输入 `monday`、`fri 3pm`、`dec 25` 这类说法后回车。有人点名 @ 你、Issue 分配给你或运行失败时，被收起的 Issue 会提前回来。

### 批量清理

**Inbox** 标签的区块 ⋯ 菜单里有 **Mark all as read**、**Archive all read**、**Archive completed**（已完成或关闭的 Issue）和 **Archive all**。

::: tip 少一些打扰
默认情况下，你自己完成 Issue 或把活交给智能体时，相关通知会自动归档。可在 **Settings → Notifications → Leaving the Inbox** 的 **Archive issues you handle** 里调整；各类通知的开关也在 **Settings → Notifications**。
:::

更多细节见官方文档：[Chat with agents](https://multica.ai/docs/chat)、[Inbox and subscriptions](https://multica.ai/docs/inbox)
