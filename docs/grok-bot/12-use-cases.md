---
title: 实用场景
---

# 实用场景

官方给的用法分三步走：先连上你常用的应用，让 Bot 帮你查资料、起草；发现某件事每周都在重复，就把它交给一个专职 Bot；专职 Bot 多了，再让它们组成小队合作完成更大的目标。

下面挑了 8 个场景，指令都来自官方示例（英文原样保留，可直接复制，也可以用中文说同样的意思）。共同点是：**每个例子最后都停下来等你确认**——发送、发布、付款、改生产环境这类动作，建议一律放在审批之后（见 [审批与保险库](./08-approvals-and-vault)）。

::: tip 先连应用
邮箱、日历、Slack、文档类应用连上后，所有 Bot 都能读写它们；没有现成应用的服务，Bot 会用云端电脑上的浏览器去操作。连接方法见 [应用与电脑](./06-apps-and-computer)。
:::

## 1. 早间简报

**怎么说：**

> Sum up what changed since yesterday in my inbox, calendar, Slack, and docs, and flag what needs me. Draft it as a post for #team; don't send it.

**它会做什么：** 汇总从昨天到现在邮箱、日历、Slack、文档里的变化，标出需要你处理的事，并起草一条发到 #team 的帖子。

**你在哪一步确认：** 帖子只是草稿，你看过后再决定是否发出。

## 2. 收件箱整理

**怎么说：**

> Sort my unread email into urgent, needs a reply, and FYI. Draft replies to the urgent ones and don't send anything.

**它会做什么：** 把未读邮件分成“紧急 / 需回复 / 仅供参考”，并给紧急邮件起草回复。

**你在哪一步确认：** 所有回复都留作草稿，由你逐封检查后发送。

## 3. 会前准备

**怎么说：**

> Prep me for my 2 PM: who is attending, what we last discussed, and any open threads. Keep it to one page.

**它会做什么：** 生成一页纸简报：谁参会、上次聊了什么、还有哪些没收尾的事。

**你在哪一步确认：** 这是纯阅读材料，不对外发送，你直接看结果即可。

## 4. 出差行程

**怎么说：**

> Find flights to Austin for Thursday, back Sunday, with no red-eyes, and a hotel near downtown. Send me the two best options; don't book anything.

**它会做什么：** 按你的条件（周四去、周日回、不要红眼航班、酒店靠近市中心）找航班和酒店，挑出最好的两个方案。

**你在哪一步确认：** 它不预订，由你选定方案后再决定下一步。

## 5. 竞品动态

**怎么说：**

> Check these three competitors for anything they launched or repriced this week. Send me a short list with links and what it means for our messaging.

**它会做什么：** 查三个竞品本周的新品发布和调价，给你一份附链接的短清单，并说明对你们宣传口径的影响。

**你在哪一步确认：** 结果是给你看的分析，是否据此调整由你决定。

## 6. 内容营销

**怎么说：**

> Pull what we shipped this week from the changelog and Slack, and draft the newsletter and three posts in our voice. Bring me the drafts; don't publish anything.

**它会做什么：** 从更新日志和 Slack 里整理本周上线内容，按你们的语气起草一期 newsletter 和三条帖子。

**你在哪一步确认：** 只交草稿，发布前由你审阅。

## 7. 销售线索筛选

**怎么说：**

> Qualify this morning's inbound leads against our ideal customer profile. Draft intro replies with times I'm free for good fits and a polite no for the rest; don't send anything.

**它会做什么：** 对照理想客户画像筛选今早的新线索；合适的起草附带你空闲时间的介绍回复，不合适的起草礼貌拒绝。

**你在哪一步确认：** 所有回复都不发送，你确认后再发。

## 8. 发票核对

**怎么说：**

> Match this week's invoices in the finance inbox to their purchase orders. List the ones that don't match and draft a note to each owner; don't approve or pay anything.

**它会做什么：** 把财务邮箱里本周的发票和采购单逐一匹配，列出对不上的，并给每个负责人起草一封说明。

**你在哪一步确认：** 它不批准、不付款；说明邮件和后续处理都由你确认。

## 把重复的事交给专职 Bot

像第 7、8 个场景这种每周都要做的事，适合交给一个只做这件事的 Bot，让它积累上下文。做顺了以后，让它自动跑：

1. 在聊天里告诉 Bot 它的工作和边界，并让它记住（见 [Bot 管理](./03-bots)）。
2. 把步骤存成技能，再建一个 routine 按计划运行（见 [技能与例行任务](./07-skills-and-routines)）。
3. 测试用的账号密码存进保险库（Vault）或用 Secure Form 填，不要贴在聊天里。

## 组一支 Bot 小队

目标更大时（比如一次发布活动、月末结账），让你的主 Bot 建几个 Bot，各管一段，依次传递，最后交给你检查。拿不准怎么拆分，可以从 [dr eggbot](https://grok.com/marketplace/bots/dr-eggbot-v2) 开始，它会问你几个问题，然后帮你建好一人一岗的 Bot。官方示例：

- **Campaign team**（每周一 9 AM）：Sign-ups 拉上周各渠道注册数 → Launch drafts 根据数字起草发布说明和三条帖子 → Fact check 对照数据和品牌文档核查。
- **Month-end close**（每月 1 日）：Invoices 匹配发票 → Expenses 核对报销与票据 → Exceptions 列出所有不一致项等你签字。
- **Support queue**（工作日 9 AM）：Ticket triage 分拣工单并起草回复 → Bug repro 在测试环境复现 bug → Help pages 标出需要修改的帮助页面。

## 预置 Bot：拿来就用

市场里有现成配置好的 Bot，打开就能看它做什么：

- [Overheard](https://grok.com/marketplace/bots/overheard)：盯 Reddit、Hacker News 和 X 上关于你品牌的讨论，工作日发一份摘要。
- [Tradbot](https://grok.com/marketplace/bots/tradbot-2)：盯你的个人邮箱和日历，别让表格、账单和活动回复漏掉。
- [Clip Bot](https://grok.com/marketplace/bots/clip-bot)：从长录音 / 录像里找出精彩片段，剪成带字幕的短片。

更多：[Pitch Deck Coach](https://grok.com/marketplace/bots/pitch-deck-coach)、[Copy Humanizer](https://grok.com/marketplace/bots/human-copywriter)、[Event Producer](https://grok.com/marketplace/bots/event-producer)、[Sales Call Coach](https://grok.com/marketplace/bots/sales-call-coach)，或 [浏览整个市场](https://grok.com/marketplace)。

更多细节见官方文档：[Use cases](https://docs.grok.com/grok-bot/use-cases)
