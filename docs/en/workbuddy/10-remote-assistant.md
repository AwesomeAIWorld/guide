---
title: Use WorkBuddy Remotely
---

# Use WorkBuddy Remotely

After this chapter you can bind WeChat, WeCom or Feishu to the WorkBuddy on your computer, so you can hand out work, approve actions and get results from your phone while away from your desk.

## First, how it works

**助理** (Assistant) is WorkBuddy's remote-task feature. The chat app on your phone only sends instructions and approvals; the actual work is done by WorkBuddy on your computer, using its files, terminal environment, signed-in credentials, plugins and MCP, with the sandbox and approval rules still in force. So:

- The computer must stay on and WorkBuddy must keep running. If it sleeps, goes offline or WorkBuddy is closed, remote access stops.
- Remote tasks all go into one conversation that uses the Assistant's own working directory, and its history cannot be cleared. When you need a separate directory or several tasks in parallel, use a normal task back at your computer.
- Back at your computer, the **助理** (Assistant) page shows the full process and result of tasks started from your phone, and you can keep asking follow-ups.

::: tip Rather not set up a bot?
The official docs recommend the WorkBuddy mobile App instead: sign in with the same account and connect to your computer, no bot or credentials needed. See the official docs: [WorkBuddy mobile](https://www.workbuddy.cn/docs/workbuddyapp/Overview).
:::

The entry point is the same for every platform: click your avatar in the bottom left > **设置** > **助理** (Settings > Assistant) (or click the gear icon in the **助理** (Assistant) column on the left), find the platform in the list and click **连接** (Connect) on the right of its card.

## 1. WeChat: just scan

You need: WorkBuddy 4.6.4 or later (macOS / Windows), WeChat 8.0.70 or later on your phone, and WorkBuddy and WeChat signed in with the same account (or linked).

1. In the Assistant settings list, find **微信助理** (WeChat Assistant) and click **连接** (Connect).

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/assistant-guide-2.DcD5Iv-6.png | WeChat Assistant card and Connect button in Assistant settings -->

2. A binding QR code appears; scan it with WeChat on your phone.

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/assistant-guide-3.0uh6r8cH.png | WeChat Assistant binding QR code -->

3. When the top right of the card changes to **取消连接** (Disconnect), binding succeeded. If the QR code expires or the scan fails, just generate a new one.

In WeChat you can send text, screenshots/photos and forwarded files, and voice messages too (this needs WeChat's voice-to-text). One computer binds one WeChat account at a time; to switch accounts, **Disconnect** first and scan again.

::: tip Keep long tasks from being cut off
Keep a MacBook open and plugged in (if you use it with the lid closed, an external display is recommended), and you can turn on **锁屏远程** (Remote while locked) in WorkBuddy settings. For tasks that must stay online for long periods, you can run WorkBuddy on a dedicated always-on computer.
:::

## 2. WeCom: create a smart bot

You need: WorkBuddy 4.6.4 or later, and a WeCom account that can create smart bots (if you have none, you can register an organization for free on the WeCom website).

1. **Create the bot**:
   - Regular member: in the WeCom client, **工作台** > **智能机器人应用** > **创建机器人** (Workbench > Smart bot apps > Create bot);
   - Admin: in the WeCom admin console, click 「安全与管理」→「管理工具」→「智能机器人」→「创建机器人」 (Security & Management → Management tools → Smart bots → Create bot).

   If you land on the AI auto-generate page first, click **手动创建** (Create manually) in the bottom left, then choose 「API 模式创建」 (Create in API mode).
2. Fill in **机器人名称** (Bot name, e.g. "WorkBuddy 助手") and choose which members/departments can use it (in the admin console, click 「保存」 (Save) first).
3. In the 「API 配置」 (API configuration) area, choose 「使用长连接」 (Use long connection), copy the `Bot ID`, click `点击获取` (Click to get) to obtain the `Secret`, and keep it safe.

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/longlink-bot-credentials.CEJjnqsO.png | Getting the Bot ID and Secret under "Use long connection" in WeCom -->

4. Back in WorkBuddy: **设置** > **助理设置** > **企业微信机器人** > **连接** (Settings > Assistant settings > WeCom bot > Connect). Click **更多连接方式** (More connection methods) > **WebSocket 长连接** (WebSocket long connection), enter the Bot ID and Secret, and click Connect.
5. In WeCom contacts, find the bot under the 「企业创建的」 (Created by organization) group, click 「发消息」 (Send message), and send "你好" (hello). A reply means you are connected.

From then on you can message it privately, or add it to a group and **@ the bot** to assign team tasks. Once bound via long connection, results of [scheduled tasks](./09-automation) can also be pushed here.

::: warning Note
The long connection needs no URL, Token or `Encoding-AESKey`, which makes it simpler than URL callback. For privately deployed WeCom, also enter an address starting with `ws://` or `wss://` in 「自定义 WebSocket 地址」 (Custom WebSocket address).
:::

## 3. Feishu: create a custom enterprise app

You need: a Feishu enterprise account with permission to create apps. There are more steps than the other two, so follow along:

1. Open the [Feishu Open Platform](https://open.feishu.cn/app), click 「创建企业自建应用」 (Create custom app), fill in the app name, description and icon, then click 「创建」 (Create).
2. Under 「添加应用能力」 (Add app capabilities), find 「机器人」 (Bot) and click 「添加」 (Add).
3. In the left menu, 「权限管理」>「批量导入 / 导出权限」 (Permissions > Batch import / export), clear the input box, paste the permission list given in the official docs (see the [official Feishu guide](https://www.workbuddy.cn/docs/workbuddy/Assistant-Guide#飞书接入指南)), and click 「确定新增权限」 (Confirm).
4. In 「凭证与基础信息」 (Credentials & basic info) note the **App ID** and **App Secret**; in 「事件与回调」 (Events & callbacks) generate the Encrypt Key and Verification Token.
5. In WorkBuddy's Assistant settings, find **飞书集成** (Feishu integration), enter the App ID, App Secret and Encrypt Key, choose **WebSocket 长连接** (WebSocket long connection; pick this if you are a personal/office user without a public IP), click 「注册」 (Register), and it shows **已连接** (Connected).
6. Back on the Feishu Open Platform under 「事件与回调」 (Events & callbacks): set the subscription method to 「使用长连接接收事件」 (Receive events via long connection) and click 「验证」 (Verify); it shows 「连接成功」 (Connected).

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/feishu-guide-14.B_poTA-h.png | Feishu Events & callbacks: receive events via long connection -->

7. Under 「事件配置」 (Event configuration), 「添加事件」 (Add event) → add 「接收消息」 (Receive message); switch to 「回调配置」 (Callback configuration), search for 「卡片回传交互」 (Card action callback) and click 「确认添加」 (Confirm).
8. Click 「创建版本」 (Create version), enter a version number (e.g. 1.0.0) and a description, then click 「发布」 (Publish). If approval is needed, ask your organization's admin.
9. Search for the bot's name in Feishu, open the chat, and send your request.

If it does not respond, check in order: the app is published; WorkBuddy and the **助理** (Assistant) service are running; both the "Receive message" event and the "Card action callback" are added; all permissions were imported.

## 4. How to talk to it from your phone

You cannot see the screen remotely, so be more specific: give the file name, its folder and what to do with it; before deleting, overwriting or moving files in bulk, ask it to show a preview first. For example:

```text
请帮我查找电脑里名为 项目汇报 的 PPT 文件，确认版本后整理到一个便于发送的目录，并告诉我下一步如何完成跨端传输。
```

(Find the PPT named 项目汇报 (Project report) on my computer, confirm the version, put it in a folder that is easy to send from, and tell me how to finish transferring it to another device.)

```text
我现在不在电脑前，请继续排查这个项目的报错问题，优先查看最近一次运行日志，并先告诉我原因和处理建议，再决定是否修改代码。
```

(I'm away from my computer. Keep investigating this project's error, check the latest run log first, and tell me the cause and suggested fix before deciding whether to change any code.)

For high-risk actions such as deleting files, changing system settings or running commands, WorkBuddy first sends a confirmation in the chat and only proceeds after you agree.

## 5. Unbind

Go to **设置** > **助理** (Settings > Assistant), click **取消连接** (Disconnect) on the right of the platform's card and confirm. After unbinding, that platform's messages are no longer received and its local configuration is removed; existing task history is kept, and other platforms are unaffected.

::: tip Other platforms
QQ bots, DingTalk bots and Yuanbao Pai can be connected too, from the same entry point; see the official docs for the steps.
:::

More details in the official docs (Chinese): [助理接入指南](https://www.workbuddy.cn/docs/workbuddy/Assistant-Guide)
