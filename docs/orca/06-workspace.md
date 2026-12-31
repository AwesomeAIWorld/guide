---
title: Chat、终端与多窗格
---

# Chat、终端与多窗格

同时跑好几个智能体时，真正花时间的是「看」：哪个在干活、哪个在等你、哪个已经做完。这篇讲怎么选界面、怎么分屏、怎么在一堆 worktree 之间快速跳转，以及怎么靠状态图标和通知少盯屏幕。

## 1. 选 Chat 还是终端

Orca 里每个智能体都可以用两种界面运行：

- **Chat**：对话视图，有消息记录、输入框、工具调用记录、文件链接，还能在回复里画图表。会话状态保存在 Orca 里，重启应用后能恢复。
- **CLI（终端）**：原汁原味的命令行，智能体打印的每一行状态都能看到。

设置方法：

1. 打开 **Settings → Agents**（或 **Settings → Chat & voice**）。
2. 在 **Installed** 列表里，每个智能体一行都有 **Chat | CLI** 选项，按需选择。
3. 没有单独设置的智能体，使用页面上的全局默认值。

::: tip 怎么选
想看清对话、方便回溯和引用，选 Chat；想看到全部原始输出、或者智能体还不支持结构化 Chat，就用 CLI。Claude、Codex、Cursor、Gemini CLI、GitHub Copilot 等主流智能体都支持 Chat，完整列表见官方文档。
:::

::: warning 注意
改这个选项只影响**新会话**，已经开着的会话保持原样，不会被自动转换。
:::

## 2. 把已有会话换到另一种界面

想让一段对话「换个界面继续」，有两种办法：

1. **从会话历史**：打开右侧栏的 **Agent Session History**，打开某条对话的菜单，选 **Resume in New Chat**（终端会话转 Chat）或 **Resume in New Terminal**（Chat 转终端）。会新开一个标签页，带着对话副本，原对话不变。
2. **从标签页右键**：
   - Chat 标签页 → **Open a copy in terminal**，在终端里开一个带对话副本的新智能体，原 Chat 继续运行。
   - 终端智能体标签页 → **Resume in New Chat**，把对话搬到新的 Chat 里；如果智能体还在跑，原终端会关闭。

不是所有智能体和会话都支持这两个动作，菜单里没有就说明当前会话不支持。

## 3. Chat 里最常用的操作

- `Enter` 发送，`Shift-Enter` 换行。想写长提示不怕误发，可在 **Settings → Chat & voice → Behavior** 把 **Send messages with** 改成 `Cmd-Enter` / `Ctrl-Enter`。
- 输入 `@` 选择工作区里的文件或文件夹，把路径交给智能体；也可以直接把文件拖进聊天区。
- 输入 `/` 打开命令和技能（skills）列表。Claude、Codex 里选 `/plan` 进入 **Plan** 模式，先出方案再动手。
- 智能体干活时再发消息，默认会排队成卡片，本轮结束后自动发送；按 `Cmd-Enter` / `Ctrl-Enter` 则直接插进正在进行的这一轮（**Steer**）。
- 点 **Stop** 结束当前这一轮；在已发消息上用 **Rewind to here** 可以把对话退回到那里，修改后重发。
- `/clear` 在同一窗格开新对话（旧对话留在历史里）；`/compact` 让智能体压缩上下文，方便继续长任务。

## 4. 分屏：同时看多个智能体

每个标签页装一样东西：终端、Chat、编辑器、浏览器、diff 或 PR。把标签页拖到窗格边缘就能分屏：

1. 拖到窗格**右边缘**：左右分屏。
2. 拖到窗格**下边缘**：上下分屏。
3. 分屏可以嵌套，比如左边智能体终端、右上 diff、右下浏览器。
4. 在空的分屏窗格里按 `/`，搜索智能体或文件，方向键选择、`Enter` 打开。

![左右分屏：左边智能体终端，右边编辑器标签页](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/orca-split-screen.jpg)

终端标签页还能在内部分屏：打开终端标签菜单选 **Split Pane Right** 或 **Split Pane Down**。

![一个终端标签页内部分成多个窗格](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/ghostty-style-terminal.jpg)

几个实用细节：

- 每个 worktree 有自己独立的布局，切换 worktree 时整套窗格一起切换，回来时原样还在。
- 调整好的分隔线位置会按 worktree 保存，缩放窗口不会打乱。
- 切换标签：`Cmd-Shift-]` / `Cmd-Shift-[`（Windows / Linux 为 `Ctrl-Shift-]` / `Ctrl-Shift-[`）。
- 误关了标签：`Cmd-Shift-T` / `Ctrl-Shift-T` 重新打开，Chat 会带着对话回来。

## 5. 用 Jump Palette 在 worktree 之间跳转

worktree 一多，侧边栏一个个点就太慢了。用 Jump Palette：

1. 按 `Cmd-K`（macOS）/ `Ctrl-K`（Windows / Linux），或点侧边栏顶部的 **Search**。
2. 什么都不输入时，最上面是 **Recent Chats & Terminals**：最多 6 个最近的会话，「需要你处理」的排最前。按 `Cmd-1`–`Cmd-6`（Windows / Linux 为 `Ctrl-1`–`Ctrl-6`）直接跳到对应行。
3. 输入任务名、仓库名（格式提示是 `repo/worktree`）或 PR 号（如 `#123`），按 `Enter` 跳过去。打开的标签页也能搜到。
4. 列表太长时按 **Tab**，按主机或项目筛选；关闭面板后筛选自动清除。
5. 输入的名字找不到现成的 worktree 时，会出现 **Create worktree** 一行，可以直接新建。

::: tip 快捷键不是 Cmd-K？
较早创建的配置可能还是 `Cmd-J`（macOS）/ `Ctrl-Shift-J`（Windows / Linux）。到 **Settings → Keyboard shortcuts** 里找 **Search everything** 查看或修改。
:::

只想在当前 worktree 里找文件，用 Quick Open（macOS 上是 `Cmd-P`）：输入文件名片段，回车在新编辑器标签页打开。

## 6. 看懂侧边栏的状态图标

智能体标签页和侧边栏的 worktree 行使用同一套图标：

| 图标 | 含义 |
| --- | --- |
| 转圈（Spinner） | 正在工作 |
| 琥珀色问号 | 在等你：要权限或需要输入 |
| 绿色圆点 / 绿色对勾 | 已完成 |
| 红点 | 被阻塞、被中断或失败 |
| 灰点 | 空闲 |
| 没有图标 | 普通 shell，不是 Orca 识别的智能体 |

如果明明在跑智能体却看不到图标，多半是你在终端里手动敲了命令启动。改用终端的 agent combobox 启动，Orca 才能识别状态。

智能体退出（正常结束或崩溃）后，标签页会出现 **Restart** 按钮，点一下就在同一目录重新启动同一个智能体。

## 7. 完成通知：放手让它跑

终端里的智能体从「工作中」变成「空闲」时，Orca 会发一条系统通知、播放提示音，并在 worktree 上显示标记。你可以同时开三个智能体，走开，等第一个完成再回来。

- 顶部的**铃铛**汇总所有 worktree 的未读通知，点一条直接跳到对应的 worktree 和窗格。macOS 的 Dock 图标也会显示未读数。
- 右键一条通知可以标记为未读，留着稍后处理。
- 在 **Settings → Notifications** 里可以分别关闭系统通知、声音或只保留标记，也能换成自己的提示音。
- 某个 worktree 太吵，右键它把通知静音，未读圆点仍会显示。

::: warning 注意
**Chat** 模式下，一轮对话在后台成功完成时，只会把标签页和 worktree 标成未读，**不会**弹系统通知，也**不会**响铃。需要中途确认权限时才会提醒你。依赖通知的话，记得这一点。
:::

## 8. 同时管 10 个 worktree 的处理顺序

1. 先处理带**琥珀色问号**的：它们卡在等你，不处理就一直停着。
2. 再审阅**绿点**（已完成）的 worktree，转圈的让它继续跑。
3. 电脑休眠或崩溃后退出的智能体，点 **Restart** 恢复。
4. 用铃铛把已完成的通知逐条清掉。
5. 已合并的 worktree 及时删除，侧边栏和 Jump Palette 都会更清爽，见 [用好 worktree](./04-worktrees)。

审阅完成的改动，接着看 [逐行审阅 AI 改的代码](./07-review-diff)。

更多细节见官方文档：[Chat UI](https://orca.dev/docs/agents/native-chat)、[Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits)、[Quick Open & Jump Palette](https://orca.dev/docs/model/quick-open)
