---
title: 给 Bot 派活：对话与协作
---

# 给 Bot 派活：对话与协作

和 Grok Bot 打交道，就像给一位同事发消息。语气可以随意，但有两件事一定要说清楚：**你要什么结果**，以及 **Bot 能动什么、到哪一步必须停下来等你**。

## 1. 发出第一条任务

在左侧栏点开一个 Bot，直接在输入框里打字。一条消息里可以：

- 粘贴文字、链接、图片，或附上本地文件
- 用 `@` 提到某个 Bot、群组、routine 或已连接的应用
- 直接点名一个已保存的技能（见 [技能与例行任务](./07-skills-and-routines)）
- 回复某条具体消息、给消息加表情

对话记录里除了普通消息，还会显示工具调用、电脑操作、生成的文件、Bot 的提问、审批请求和语音留言。

按 `Enter` 发送，`Shift+Enter` 换行；在任何位置都可以用 `Cmd/Ctrl+Enter` 发送。

## 2. 怎么把任务写好

官方给的要点可以归纳为下面几条：

1. **先说你要的结果**，不要一步步模仿点击操作。
2. **附上事实来源**的链接（文档、表格、工单）。
3. **写明边界**：哪些可以直接改，哪些必须先经你批准。
4. **要证据**：链接、截图或简短的操作记录。
5. **长期偏好要明说**，比如“记住：以后……”。
6. 话题变成另一项长期工作时，开一个新线程或新 Bot。

附带文件时，告诉 Bot 每个附件是什么、该怎么用。原文示例（译）：

> 这个 PDF 是已签署的政策文件，表格是本月的交易记录。请按政策核对表格，每一条例外都注明对应的政策条款，返回一个新表格和一段简短总结。不要修改原文件。

这条示例同时交代了：材料是什么、要做什么、交付物长什么样、什么不能动。

::: tip 让 Bot 先给草稿
Bot 替你写邮件或 Slack 消息时，默认会在对话里生成可编辑的草稿卡片（标着 **Needs approval**）。检查收件人和正文后点 **Send**（Slack 草稿在桌面端是 **Send message**），不要就点 **Discard**。
:::

## 3. 用语音：听写、语音留言、语音通话

**听写**：把你说的话转成输入框里的文字，你检查后再发送，Bot 用文字回复。

- 桌面端：点输入框里的 **Start voice input**，或在输入框聚焦时按 `Cmd/Ctrl+D`（也可以按住快捷键边说边录）。
- iPhone / Android：点 **Start dictation**。开语音通话前要先停止听写。

**语音留言**：Bot 有时会回一条语音。点 **Play voice memo** 播放、**Pause voice memo** 暂停，展开可看文字稿。

**语音通话**：和一个 Bot 实时对话，它会出声回答，直到你挂断。桌面端和手机 App 都支持。

1. 打开与该 Bot 的对话，**保持输入框为空**。
2. 点输入框里的波形按钮 **Start voice chat**。
3. 系统询问时允许麦克风权限。

通话中可以 **Mute** / **Unmute**、**Hang up**，或点 **Show transcript** 看实时文字稿。和自己的 Bot 通话时，**Show settings** 里能改 **Voice**、**Speed**、**Language**（**Auto-detect** 会按你说的话自动识别语言）。

几个要点：

- 只有输入框为空时才会显示 **Start voice chat**；空了还看不到，就更新 Grok Bot。
- 同一时间只能进行一个通话；语音通话不支持群聊，要到单个 Bot 的对话里发起。
- 断线时会先自动重连；重连失败会提示 **Voice chat failed**，点 **Dismiss**，检查网络后重新发起。
- 想指定桌面端用哪个麦克风：**Settings** → **Microphone**。
- 通话结束后，对话里会出现一张 **Voice chat** 卡片，可打开查看完整文字稿；如果通话中留下了待办，Bot 可能会在对话里接着跟进。

## 4. 中途纠正和叫停

- **改方向**：优先级变了就直接再发一条消息。你的直接消息优先于后台工作，可以改变当前这一轮的做法。
- **立即停止**：发一句明确的“Stop now”。注意，这不会撤销 Bot 已经完成的操作。

## 5. 在对话里协作：群聊与交接

需要几个 Bot 一起完成同一个目标、并且希望交接过程看得见时，建一个群聊：

1. 点 **New chat**，或按 `Cmd/Ctrl+Shift+N`，或按 `Cmd/Ctrl+K` 打开命令面板选 **New group chat**。手机上是 **+ → New Group Chat**。
2. 在 **To:** 里加入 2 到 6 个 Bot。
3. 打开群聊，按需修改自动生成的名字。
4. 写清共同目标，以及下一步由谁负责。

在群里点名的方式：

- 正常发言：让 Bot 们自己决定谁来回应。
- 输入 `@` 选一个 Bot：这件事明确归它。
- 对某个 Bot 的消息点 **Reply**：回答只给它。
- `@everyone`：全员通知，少用。

原文的分工式开场示例（保留英文 Bot 名）：

> @Researcher gather the source material and link every claim. @Writer turn the findings into a launch draft. @Reviewer check the draft against the sources and list only blocking issues. Do not publish anything.

意思是：Researcher 收集资料并为每个论断附链接，Writer 写成发布稿，Reviewer 对照来源只列出阻塞问题，并且谁都不要发布。**每个阶段只设一个负责人**，并行交接容易重复劳动、通知刷屏。

::: warning 群聊里的限制
审批请求、密钥/登录请求、邮件和 Slack 草稿都不会出现在群聊里。Bot 之间的交接消息只有文字，需要对方看图时，应让 Bot 把图片直接发给那个 Bot。
:::

想让 Bot 只在群里回复，就在群里告诉它：“在群里回复，不要私信我。”想长期生效，再让每个 Bot “记住：群聊里在群里回复”。想阻止 Bot 互相发消息，没有开关，只能明确告诉它们“不要给其他 Bot 发消息，先问我”，并让每个 Bot 记住。每条 Bot 回复（包括群里和 Bot 之间的）都会计入用量，群里 Bot 越少，回复越少。

## 6. 找回以前的内容

- `Cmd/Ctrl+K`：搜索面板，可跨对话找消息、文件、链接和 routine；结果显示 **Searched recent messages** 时点 **Search older** 往前找。
- `Cmd/Ctrl+Shift+F`：搜索 Bot。
- `Cmd/Ctrl+F`：在当前对话内查找。
- `Cmd/Ctrl+/`：查看全部快捷键。

## 7. 用快捷方式一键开聊（可选）

如果你想从笔记或快捷指令里直接打开某个 Bot 并预填一句话，可以用深链接：

```text
grokbot://app/v1/prompt?id=<bot-id>&text=<message>
```

- `text` 最多 1,000 个字符，需要 URL 编码（比如空格写成 `%20`）；只在输入框为空时填入，不会自动发送。
- 不写 `id` 时使用你的主 Bot；没设主 Bot 就什么也不做。
- Bot 的 ID 在它链接的末尾：点 Bot 名字 → **Share** → **Copy link**。

更多细节见官方文档：[Message and collaborate](https://docs.grok.com/grok-bot/chat-and-collaboration)
