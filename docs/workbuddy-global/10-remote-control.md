---
title: 用 Telegram、Slack、Discord 远程使唤
---

# 用 Telegram、Slack、Discord 远程使唤

读完这篇，你能把电脑上的 WorkBuddy AI 接到 Telegram、Slack 或 Discord，人在外面用手机发一条消息，电脑就开始干活，结果再回到聊天里。

## 1. 先弄清它怎么工作

这个功能叫 **助理**，相当于电脑上 WorkBuddy AI 的遥控器：手机上发消息 → 电脑上自动执行 → 结果回复到手机。

- 可以同时接多个平台，所有平台的消息进入同一个会话，上下文连续：在一个平台说了一半，可以换到另一个平台接着说。
- 三个平台都要先在对应平台创建应用或机器人，拿到 Token 再填进 WorkBuddy AI。
- 能接哪些平台，以 **助理设置** 里实际显示的为准（取决于账号类型、版本和管理员策略），不同用户看到的列表可能不同。

::: warning 注意
远程期间电脑要保持开机、联网并运行 WorkBuddy AI。电脑会自动锁屏或休眠的，建议到 **设置 > 系统设置 > 锁屏远程** 开启「允许锁屏运行」，否则锁屏后远程任务可能中断。
:::

## 2. 在 WorkBuddy AI 里找到连接入口

三个平台的最后一步都在同一个地方：

1. 左侧边栏点击 **助理（Assistant）**，进入 **助理设置（Assistant Settings）**（也可从左下角头像 > 设置 > 助理设置进入）。
2. 在 **远程渠道（Remote Channels）** 区块找到对应集成卡片，点击 **连接（Connect）**。
3. 填入凭证后再点 **连接（Connect）**。成功后卡片按钮变为 **断开连接（Disconnect）**。

![助理设置中的远程渠道：Slack、Telegram、Discord 集成卡片](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/b5f9999facfc11f1b876525400380f7d.IcVXHcW4.png)

下面分平台说明怎么拿到凭证。

## 3. Telegram：最简单，只要一个 Bot Token

1. 打开 [Telegram 网页版](https://web.telegram.org/a/)，搜索 **@BotFather**（或直接打开 [t.me/BotFather](https://t.me/BotFather)）。
2. 发送 `/newbot`，依次输入显示名称（如 `My WorkBuddy`）和用户名。用户名须全局唯一、以 `bot` 结尾，如 `my_workbuddy_ai_bot`。
3. 复制 BotFather 返回的 **Bot Token**（形如 `123456789:ABCdef...`）。
4. 在 **Telegram 集成（Telegram Integration）** 点 **连接**，在 **注册 Telegram 渠道（Register Telegram Channel）** 窗口填入 **Bot Token**，**API Base URL (optional)** 留空，点 **连接**。
5. 在 Telegram 里搜索你的 bot，点 **Start**（或发 `/start`），然后就能发任务了。

![注册 Telegram 渠道窗口：填入 Bot Token](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/461511b4acff11f1b05552540073fd3b.hhwtf8jZ.png)

::: tip 用法与限制
- 必须先点 **Start**，否则 bot 不会给你发任何消息。
- 可发文字、图片、文档作为任务上下文；`/clear` 清空当前会话历史。
- 要在群组里用，先在 @BotFather 发 `/setprivacy`，选中 bot 后选 **Disable** 关闭隐私模式，否则群里只能收到 `/` 开头的命令。
- 官方 API 上传限 50 MB、下载限 20 MB；更大的文件才需要自建 Bot API 服务器并填 API Base URL。
:::

## 4. Slack：需要两个 Token

推荐用应用清单一次配好 Socket Mode、权限和事件订阅。

1. 打开 [api.slack.com/apps](https://api.slack.com/apps)，点击 **Create New App** > **From an app manifest**，选工作区后点 **Next**。
2. 切到 **JSON** 标签，粘贴下面的清单，点 **Next**，确认权限后点 **Create**（名称可改）：

```json
{
  "display_information": { "name": "WorkBuddy AI" },
  "features": {
    "bot_user": { "display_name": "WorkBuddy AI", "always_online": true },
    "app_home": { "messages_tab_enabled": true, "messages_tab_read_only_enabled": false }
  },
  "oauth_config": {
    "scopes": {
      "bot": ["app_mentions:read", "chat:write", "im:history", "im:read", "im:write", "files:read", "files:write"]
    }
  },
  "settings": {
    "socket_mode_enabled": true,
    "event_subscriptions": { "bot_events": ["message.im", "app_mention"] }
  }
}
```

3. **拿 App-Level Token**：在 **Basic Information** 页找到 **App-Level Tokens**，点 **Generate Token and Scopes**，起个名字，点 **Add Scope** 选 `connections:write`，点 **Generate**，复制 `xapp-` 开头的令牌。
4. **拿 Bot Token**：左侧进 **OAuth & Permissions**，点 **Install to Workspace** > **Allow**，复制顶部 `xoxb-` 开头的 **Bot User OAuth Token**。
5. 在 **Slack 集成（Slack Integration）** 点 **连接**，在 **注册 Slack 渠道（Register Slack Channel）** 填入 **Bot Token (xoxb-...)** 和 **App-Level Token (xapp-...)**，点 **连接**。

![注册 Slack 渠道窗口：填入 Bot Token 和 App-Level Token](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/954464a8acfc11f18477525400df33b8.CNV24KXm.png)

::: warning 注意
- 漏加 `connections:write`，Socket Mode 连不上，而且报错不好认。
- 别拿错令牌：要 `xoxb-` 开头的，不要 `xoxp-` 开头的 User OAuth Token。Bot Token 要装到工作区后才会出现；工作区开了应用审批时需等管理员批准。
:::

使用：私聊应用直接发任务，或在频道里 `@WorkBuddy AI`。频道里 @ 没反应，先在该频道执行 `/invite @WorkBuddy AI`。

## 5. Discord：别漏 Message Content Intent

需要一个你有 **Manage Server** 权限的服务器（或自己新建一个）。

1. 打开 [Discord Developer Portal](https://discord.com/developers/applications)，点 **New Application**，输入名称、同意条款后点 **Create**。
2. 左侧进 **Bot**，点 **Reset Token**，立即复制 **Bot Token**。它只完整显示这一次，丢了只能再 Reset（旧 Token 随之失效）。
3. 同一页的 **Privileged Gateway Intents** 里开启 **MESSAGE CONTENT INTENT**，点 **Save Changes**。不开的话 bot 读不到消息文字，表现为完全不回复。
4. 左侧进 **OAuth2** > **URL Generator**：**Scopes** 勾 `bot`；**Bot Permissions** 勾 `View Channels`、`Send Message`、`Read Message History`、`Attach Files`。复制底部邀请链接，在浏览器打开，选服务器后点 **Authorize**。
5. 在 **Discord 集成（Discord Integration）** 点 **连接**，在 **注册 Discord 渠道（Register Discord Channel）** 填 **Bot Token**，**Proxy (optional)** 留空（仅当网络无法直连 Discord 时才填代理），点 **连接**。

![OAuth2 URL Generator：勾选 bot 范围和所需权限](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/7ddef529ad0211f18477525400df33b8.DL5-exZw.png)

使用：bot 显示在线后，私聊它或在频道里 `@WorkBuddy AI`。bot 只能在它能访问的频道收消息。

## 6. 常见问题速查

| 现象 | 处理 |
| --- | --- |
| bot 不回复 / 显示离线 | 确认电脑上 WorkBuddy AI 在运行，渠道状态为已连接 |
| Telegram 发了消息没回复 | 确认已点 **Start** 或发过 `/start` |
| Slack Socket Mode 连接失败 | App-Level Token 要包含 `connections:write` |
| Discord 在线但不回 | 开启 **MESSAGE CONTENT INTENT** 并保存 |
| Discord 出现 Missing Permissions | 用 **URL Generator** 勾对权限，重新邀请 |
| 连接中断 | 检查网络，WorkBuddy AI 会自动尝试重连 |

::: warning 注意
Bot Token 等于你电脑上 WorkBuddy AI 的远程操作权，谁拿到都能给你的电脑派任务。别公开、别提交到代码仓库；泄露了就去重置（Telegram：`/mybots` > **API Token** > **Revoke current token**；Discord：**Reset Token**），再到 WorkBuddy AI 里更新。同一个机器人不要重复绑定。
:::

更多细节见官方文档：[助理远程控制](https://www.workbuddy.ai/docs/zh/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Assistant-Remote-Control)、[Telegram](https://www.workbuddy.ai/docs/zh/workbuddy/Platform-Integration/Telegram-Guide)、[Slack](https://www.workbuddy.ai/docs/zh/workbuddy/Platform-Integration/Slack-Guide)、[Discord](https://www.workbuddy.ai/docs/zh/workbuddy/Platform-Integration/Discord-Guide)
