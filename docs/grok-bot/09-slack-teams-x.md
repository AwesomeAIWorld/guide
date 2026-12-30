---
title: 在 Slack、Teams、会议和 X 上用 Bot
---

# 在 Slack、Teams、会议和 X 上用 Bot

不打开 Grok Bot App，也能把活儿交给 Bot：在 Slack 里 @它，在 Microsoft Teams 里和团队一起用，让它进视频会议记笔记，或者在 X 上回复一句 `@bot` 就派任务。下面按渠道讲怎么连、怎么用。

## Slack

### 连接

1. 团队管理员先把 Grok Bot 的 Slack 应用装一次：打开 [cursor.com/v2/grok-bot?focus=grok-bot-slack](https://cursor.com/v2/grok-bot?focus=grok-bot-slack)，在 **Enable Slack for main Bots** 上点 **Enable**。Slack 会显示 **Allow** 或 **Request to install**。
2. 如果需要 Slack 管理员批准，这一行会显示 **Waiting for a Slack admin**；批准后点 **Finish install**。
3. 你第一次给 **@Bot** 发消息时，它会请你把 Slack 连接到自己的 Grok Bot 账号，按提示完成即可。

### 怎么用

- **私信 @Bot**：在 Slack 里直接和你的主 Bot（Main Bot）一对一对话。
- **在线程里 @Bot**：直接从 Slack 讨论串发起任务。
- **让它找其他 Bot**：可以让主 Bot 向你的其他 Bot 了解它们的工作，或者把更合适的活儿交给它们。所以不必把每个 Bot 都加进 Slack。

可照抄的例子（在线程里）：

> @Bot 总结这个讨论串的结论和待办，整理成清单发我私信。

::: tip 关于接力
在你自己和 @Bot 的私信里，它可以把活转交给你的其他 Bot，回复落在 App 对话里；但在频道线程里，个人 Bot 不代表任何一个人，没法给其他 Bot 派活。想在频道里接力，需要用团队 Bot（见 [团队 Bot](./11-team-bots)）。
:::

## Microsoft Teams

Teams 里用的是**团队 Bot**（Team Bot），不是个人 Bot。它会代表提问的那个人干活、用那个人的用量，遇到有风险的动作会先问。

### 连接（Bot 所有者或 Manager 操作）

前提：Bot 已发布给团队；团队管理员已为团队开启 Microsoft Teams；你有该组织的 Microsoft 账号。

1. 打开 Bot 详情，找到 **Bring to your team's Microsoft Teams**（或 **Manage** → **Channels**），点 **Connect Microsoft Teams**。
2. 在弹出的浏览器窗口用 Microsoft 账号登录，确认账号，必要时选择组织。
3. 对话框显示 **Waiting on admin approval** 时，需要 Teams 管理员到 Teams 管理中心 **Teams apps** > **Manage apps** > **Pending approval** 里批准。微软不会通知他们，请把对话框里的链接发给管理员；批准后点 **Check again**。
4. 批准后 Teams 会自动完成设置，最多需要约 1 小时，之后对话框出现 **Open in Teams**。要在频道里用，需在 Teams 里把 Bot 添加到对应的团队。

### 关联你自己的账号

第一次给 Bot 发消息时，它会回一张只有你能看到的 **Link Account** 卡片，点它用 Microsoft 账号登录。也可以提前去 **Settings** > **General** > **Team Bots**，点 **Microsoft Teams account** 旁的 **Link**。

### 怎么用

- 在 Bot 加入的团队频道里 @它，把它拉进群聊，或直接私信。
- 它能读所在的讨论串，以及所加入团队的频道。
- 能读帖子里的附件，并通过你的 OneDrive 给你发文件；在频道或群聊里要文件时，它会请你改为私信。

**改名或换头像**后，在同一对话框点 **Update in Teams**；不想用了点 **Remove from Microsoft Teams**。删除 Bot 也会把它从 Teams 移除。常见状态：**Finishing setup in Microsoft Teams** 表示还在设置，等着即可；**Publish this Bot to your team first...** 表示 Bot 还是草稿，先 **Publish**。

## 视频会议（Google Meet、Zoom、Teams）

Bot 可以进会议旁听、记笔记、在会议聊天里回答问题，结束后发给你总结和待办。会议功能适用于 Team、Enterprise、Ultra 和 Super 方案。

### 让 Bot 进会

1. 把 Google Meet、Zoom 或 Microsoft Teams 会议链接贴到与 Bot 的对话里，让它加入并记笔记。例如：

   > 加入这个会议并做笔记：<会议链接>。会后给我总结和行动项。

2. Bot 请求时，批准审批卡。
3. 会议开始后由主持人放行。它的显示名是 **Bot 名 (你名字的 Bot) - transcribing**。

想让它定期参会：跟随你日历的 Bot 可以自动加入已排期的会议；也可以让它建一个 routine 来参会（routine 派去的 Bot 只记笔记，不在会议聊天里回答）。只是某一场或某一个周期会议，直接让它加入即可，不需要 routine。不知道怎么问，可以在 Bot 详情 **Suggested** 下点 **Add to meeting**。

### 会议中和会后

- 在会议聊天里叫 Bot 的名字，它就在聊天里回答；Zoom 私聊它会私下回复。它不会在会议里泄露你的凭证；会上有人索要它没有公开的内容时，它会告诉你是谁要的，并问你要不要发送。
- 在 Bot 详情的 **Upcoming** 里管理即将参加的会议：**Disable interactivity**（只记笔记不发言，显示 **Muted**）、**Cancel**（取消已排期的会议）、**Quit**（让它退出）。
- 会议结束后，总结和行动项发到 Bot 对话里；如果你有 Pages，较长的报告会放在页面上并附链接（见 [文件与页面](./05-files-and-pages)）。之后随时可以问它要某场会议的总结或逐字稿。

## 在 X 上 @bot

在 X 的帖子或回复里 @[bot](https://x.com/bot)，就能把这条帖子当任务交给你的 Grok Bot。例如在一个讨论串下回复：

> @bot summarize this thread and send the key points to my Slack

### 准备工作

1. 在 grok.com 打开 **Settings → Account**，点 **𝕏 Account** 旁的 **Connect**，把 X 账号连到 Grok 账号。
2. 同一个 Grok 账号要有 Grok Bot 权限（从 [grok.com/product/bot](https://grok.com/product/bot) 下载 App；SuperGrok 订阅需按 [开始使用](./02-get-started) 里的方法关联）。
3. 至少有一个**你自己的** Bot（别人分享给你的 Bot 不能接这类任务）。
4. X 账号所在地区支持该功能：目前**澳大利亚、英国、欧盟、冰岛、列支敦士登、挪威**的账号还不能用。判断依据是 X 记录的账号国家，当前位置和 VPN 都没用。

### 用起来是什么样

- @bot 会在 X 上简短回复，确认任务已交给你的 Grok Bot；你的主 Bot 随即在云端电脑上开工。**工作过程和结果都在 App 里那个 Bot 的对话中**，X 上只有确认回复。
- Bot 能收到：你的帖子、你回复的那条帖子，以及它们引用的帖子（包括静态图片）。
- 第一次使用时，X 会通知你：@bot 的请求会自动开工，并消耗你的 Grok Bot 用量。

**@bot 的回复含义**：回复「Sign up for Grok Bot」= 这个 X 账号没连 Grok 账号；回复「You haven't connected Grok Bot to your X yet.」= Grok 账号还没有自己的 Bot，去 App 里建一个再 @。

::: warning @bot 没回应？
说明 Bot 没收到任务。常见原因：所在地区未开放；在已有 @bot 的讨论串里回复但自己没 @bot；帖子同时 @ 了 @grok；帖子、被回复或被引用的帖子含视频或 GIF；未通过内容审核；Grok Bot 没关联到 Grok 账号，或本周用量已用完。
:::

另外，可选安装 X for Grok Bot 插件，让 Bot 能搜帖子、读时间线、查提及、看趋势和书签；不装也不影响 @bot 转发任务。

更多细节见官方文档：[Slack](https://docs.grok.com/grok-bot/slack)、[Microsoft Teams](https://docs.grok.com/grok-bot/microsoft-teams)、[Meetings](https://docs.grok.com/grok-bot/meetings)、[Tag @bot on X](https://docs.grok.com/grok-bot/tag-on-x)
