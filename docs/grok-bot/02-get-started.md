---
title: 快速上手
---

# 快速上手

这一篇带你走完：安装 App → 登录 → 认识第一个 Bot → 派出第一个任务 → 让它定时自动跑。

## 1. 安装桌面 App

1. 打开 [grok.com/product/bot](https://grok.com/product/bot)，下载 Grok Bot 并打开。
2. 支持 macOS（Apple 芯片和 Intel）、Windows（x64 和 Arm64）、Linux（x64 和 Arm64）。

App 会自动检查更新；Linux 用 `.deb` / `.rpm` 安装的，改由系统包管理器更新。

::: tip 团队成员
如果你在团队里，安装链接可以向管理员要。
:::

## 2. 登录

Grok Bot 没有单独的账号，用的是你的 Grok Build 账号（走统一的 SpaceXSI 登录，页面上可能显示 Grok 或 SpaceXSI 的标志）。

1. 在欢迎页点 **Sign in**。
2. 在弹出的浏览器里，选择你账号可用的登录方式。
3. 按提示完成全部步骤，再回到 Grok Bot。

几种常见情况：

- **公司用单点登录（SSO）**：照常登录即可，沿用你 Grok Build 的 SSO 设置。
- **用的是自助版 Grok Business 席位**：在浏览器里选 **Sign in with Grok**，登录持有该席位的 Grok 账号。
- **通过 SuperGrok 或 X Premium+ 订阅获得权限**：需要关联 Grok 账号。桌面端在 [Get Started with Grok Bot](https://cursor.com/bot/onboarding) 页面点 **Link Grok Account**；手机端在权限页点 **Link Grok Account**，登录 Grok 后再点 **Finished Linking? Refresh My Status**。
- **账号开着 Privacy Mode (Legacy)**：Grok Bot 需要云端数据存储，App 会提示你先切换到 Privacy Mode。

::: warning 注意
登录只是验证身份，不会合并你的 X、Grok、Grok Build 账号，也不会改变套餐。你得已经有包含 Grok Bot 的套餐（如 The X Subscription 的 Premium、Super 或 Ultra），见 [Grok Bot 是什么](./01-what-is-grok-bot#需要什么订阅)。
:::

登录不成功时：确认 App 是最新版；从 App 里重新发起登录并走完每一步浏览器提示；有多个账号的，确认选对了账号。仍然报错就联系客服，附上目标账号邮箱、完整报错信息、截图、平台和 App 版本，以及出错前做了哪些步骤。

## 3. 认识你的第一个 Bot

看完简短介绍后，App 会自动创建第一个 Bot，名字叫 **Grok Bot**，并打开和它的对话。

你也可以从市场里现成的 Bot 起步，例如：

- [Overheard](https://grok.com/marketplace/bots/overheard)：盯 Reddit、Hacker News、新闻站和 X 上提到你名字、品牌、网址的内容，工作日发简报，从不替你发帖。
- [Tradbot](https://grok.com/marketplace/bots/tradbot-2)：盯你的私人邮箱和日历，学校表格、账单、活动回复不漏掉，起草回复但从不擅自发送。
- [Pitch Deck Coach](https://grok.com/marketplace/bots/pitch-deck-coach)：审阅融资 deck，指出投资人会怎么理解和质疑，帮你改。

想再建一个 Bot：点侧栏顶部的 **New Bot**（**+** 按钮），或按 `Cmd/Ctrl+N`，起个名字后点 **Create**。详见 [创建和管理 Bot](./03-bots)。

::: tip 第一条消息就给它定岗
在第一条消息里告诉 Bot 它负责什么，并让它记住你希望怎么做。只管一件事的 Bot，比什么都管的助手积累的上下文更有用。
:::

## 4. 派出第一个任务

像交代同事一样说清楚四件事：**要什么结果**、**用哪些资料**、**有什么限制**、**什么时候要先问你**。需要你批准的操作，Bot 会弹出审批卡并等待。

可以直接复制这些官方示例（英文原文，也可以用中文说同样的意思）：

**早报**：汇总变化并标出要你处理的事，只起草不发送。

> Sum up what changed since yesterday in my inbox, calendar, Slack, and docs, and flag what needs me. Draft it as a post for #team; don't send it.

**收件箱整理**：紧急邮件优先，给紧急的起草回复。

> Sort my unread email into urgent, needs a reply, and FYI. Draft replies to the urgent ones and don't send anything.

**竞品追踪**：本周竞争对手上新或调价的清单。

> Check these three competitors for anything they launched or repriced this week. Send me a short list with links and what it means for our messaging.

**差旅安排**：挑两个最好的航班和酒店方案，不下单。

> Find flights to Austin for Thursday, back Sunday, with no red-eyes, and a hotel near downtown. Send me the two best options; don't book anything.

不想打字的话：桌面端点 **Start voice input**（`Cmd/Ctrl+D`）口述，手机端点 **Start dictation**；想实时对话就点 **Start voice chat**。

### 任务需要登录网站时

Bot 按这个顺序找登录信息：

1. [Vault](./08-approvals-and-vault) 里你为 Bot 保存的登录
2. 已连接的密码管理器，如 1Password
3. 都没有，就发一个 **Secure Form** 让你填写

它全程看不到密码，登录状态通常会保留在 Bot 的电脑上，下次不用再登。遇到单点登录、通行密钥（passkey）这类表单搞不定的步骤，它会把电脑交给你：在请求上点 **Open computer**，再点 **Take control**，完成那一步后告诉 Bot 继续。

## 5. 让它变成定时任务（routine）

1. 看结果，告诉 Bot 哪里要改、哪些偏好要保留（比如报告格式）。
2. 结果满意后，直接让它按计划（schedule）做这件事。
3. 它就变成了一个 routine，到点自动执行。详见 [技能与定时任务](./07-skills-and-routines)。

## 下一步

- 连接更多常用应用，见 [应用与电脑](./06-apps-and-computer)。
- 把反复做的事交给专门的 Bot，见 [创建和管理 Bot](./03-bots)。
- 手机上在 App Store 或 Google Play 安装 Grok Bot，用同一账号登录，就能收消息、批准操作、暂停或恢复 routine，见 [手机端](./10-mobile)。

遇到问题先退出并重新打开 App；还不行再看 [常见问题](./13-faq)。

更多细节见官方文档：[Get started](https://docs.grok.com/grok-bot/get-started)
