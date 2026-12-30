---
title: 手机端
---

# 手机端

Grok Bot 有 iPhone 和 Android 版。手机上连的是和桌面端同一套 Bot、对话、例行任务（routine）、已连接的应用和同一台云端电脑。关掉 App，云端的活照样在跑，所以手机最适合用来：路上派活、回答 Bot 的问题、点审批、看结果。

## 1. 下载与系统要求

- iPhone：iOS 18 或更高，从 [App Store](https://apps.apple.com/app/id6794501026) 下载。iPad（iPadOS 18+）也能装 iOS 版。
- Android：Android 9 或更高，从 [Google Play](https://play.google.com/store/apps/details?id=ai.x.grok.bot) 下载。
- 需要联网，并且账号有 Grok Bot 权限（The X Subscription 的 Premium、Super、Ultra，或旧版 Grok Build 付费方案等，详见 [常见问题](./13-faq)）。

## 2. 登录

1. 打开 Grok Bot。
2. iPhone 上选 **Continue with Google**、**Sign in with Apple** 或 **Continue with email**。如果同一台 iPhone 已登录 X 或 Grok App，会出现 **Continue as** 某账号；想换别的方式点 **Other options**。Android 上点 **Log In or Sign Up**，在浏览器里完成登录。
3. 一定要用**和桌面端 / 网页同一个账号**。如果开了验证器 App，在 **Enter your verification code** 页面输入验证码，或选 **Use the browser instead**。
4. 回到 App。如果你的权限来自 SuperGrok 或 X Premium+，在权限页点 **Link Grok Account**，到浏览器登录 Grok，再回来点 **Finished Linking? Refresh My Status**。在桌面或网页上已经关联过的，手机上同账号直接可用。

新用户会走一遍新手引导、选第一个 Bot，并等云端电脑初始化；老用户直接看到已同步的 Bot 列表。

::: warning 别重复订阅
账号已经有 Grok Bot 权限时，不要再通过 Apple 或 Google Play 买第二份订阅。手机和桌面共用同一份用量。
:::

如果账号还没有权限，可以在手机的付费页选方案，通过 App Store / Google Play 内购（只有按月的个人方案）。内购订阅要在商店里管理：iOS 在 **Apple ID → Subscriptions**，Android 在 Google Play 的 **Payments & subscriptions → Subscriptions**。Grok Build 无法替你取消或退款。

## 3. 打开通知

想在 Bot 出结果、有问题或要审批时收到提醒，就允许通知。注意：你在 macOS / Windows 上用桌面端时，自己 Bot 的通知会优先发到桌面。

- 关掉某一个 Bot 的提醒：在它的聊天顶部点 Bot 名字，关闭 **Notifications**（会同时关掉手机上的提醒）。
- 关掉所有 Bot 的手机提醒：手机 App 的 **Settings** 里关闭 **Notifications**。

## 4. 在手机上派活

在对话里你可以：发文字、用 **Start dictation** 听写、用 **Start voice chat** 实时语音、播放 Bot 发来的 **voice memo**、拍照或附加图片 / 文件、在群聊里 @ 其他 Bot 或 `@everyone`、在话题里回复、加表情回应。离开对话时草稿会自动保存。

**从别的 App 直接转给 Bot：**

1. 在任意 App 里打开系统分享面板，选 **Grok Bot**。
2. **To:** 默认是你的主 Bot，可以换成别的 Bot 或搜索。
3. 需要的话点 **Add a note** 写一句说明，再点 **Send**。发不出去时点 **Open in Grok Bot** 到 App 里完成。

iPhone 可分享照片、文件、链接、文字；Android 可分享文字、照片、视频、音频、PDF。

**引用某段话：** 长按消息选 **Select Text**，调整选区后点 **Add to Chat** 引用到回复里。

**新建 Bot 或群聊：** 首页点 **+**，选 **New Bot** 或 **New Group Chat**。

## 5. 语音：听写、语音通话、Siri

- 输入框为空时点 **Start voice chat**，即可和 Bot 实时对话；通话中顶部下方会一直有 **Voice chat** 控件。
- iPhone 的 Siri、聚焦搜索、快捷指令里有四个动作：**List Bots**、**Send Message**、**Start Dictation**、**Start Voice Chat**。例如对 Siri 说 “Send a message in Grok Bot.”
- **Start Dictation** 可以不打开 App 直接听写给 Bot（iPhone 需已解锁），锁屏和灵动岛会显示实时活动，可取消或发送。

**用操作按钮一键呼叫 Bot（有 Action Button 的 iPhone）：**

1. 打开 iPhone **设置** → **Action Button**。
2. 滑到 **Shortcut**，选 **Grok Bot** > **Start Voice Chat**。
3. 之后按一下就能和 Bot 通话（没指定 Bot 时会问你选哪个），通话中再按一下挂断。

## 6. 审批与草稿

- Bot 准备好邮件或 Slack 消息时，对话里会出现可编辑的草稿，点 **Send** 或 **Discard**。
- 需要你输入密码、两步验证码或过验证码时，从对话打开电脑画面接管，完成后点 **I'm done** 把控制权交还。也可以在这里看 Bot 正在浏览器 / 桌面上做什么。审批机制详见 [审批与保险库](./08-approvals-and-vault)。

::: tip 手机做不了的事
更新、恢复云端电脑，以及测试 routine 需要桌面端。手机上可以在 **Settings → Bot → Bot Computer** 用 **Reset Computer**（从上次保存的快照重建），但应先按 [常见问题](./13-faq) 里的顺序排查。
:::

## 7. 让 Bot 用你手机上的应用

在你和**自己拥有的 Bot** 的私聊里，可以让它查日历、设闹钟等（群聊、Slack、别人的团队 Bot 不行）：

- 两个平台：**Calendar**（读、增、改、删日程，不能改重复日程，也不会邀请别人）、**Contacts**（只读）、**Location**（只拿到坐标）、**Alarms**（闹钟只响一次，24 小时内；计时器最长 24 小时）。
- 仅 iPhone：**Reminders**（提醒事项）、**Home**（控制 Apple 家庭配件）。

使用步骤：

1. 保持 Grok Bot 在手机上**打开**（后台或关闭时 Bot 够不到手机）。
2. 提前授权：**Settings → Connect apps**，点 **All** 旁边的 **iPhone** / **iPad** / **Android**，对需要的应用点 **Allow**。显示 **Denied** 时点 **Open Settings** 去系统设置里打开。
3. 也可以等 Bot 第一次要用时，在聊天里出现 **Grok Bot needs permission** 卡片再点 **Allow**（卡片会等 5 分钟）。

## 8. 管理 routine、搜索和资料库

- **routine**：打开 Bot 资料页查看计划、下次运行时间、指令和 **Run history**；用 **Active** 暂停 / 恢复，左滑删除；点 **Edit routine** 会在聊天里生成修改草稿，描述改动后发送；**Add routine** 新建。
- **搜索**：首页搜索可按 **Messages**、**Bots**、**Group Chats**、**Files**、**Routines** 或 **All** 查找。
- **资料库**：点聊天顶部 Bot 名字 → **Library**，能看到对话里的页面、图片、视频、文件和链接。点页面顶部的分享按钮可改访问权限，改页面内容直接在对话里跟 Bot 说。

更多细节见官方文档：[Grok Bot for mobile](https://docs.grok.com/grok-bot/mobile)
