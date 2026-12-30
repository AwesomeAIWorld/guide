---
title: 团队 Bot
---

# 团队 Bot

团队 Bot（Team Bot）就是把一个 Bot 分享给同事用，像一个内部工具：你把某个真实流程交给它，同事可以在 Grok Bot、Slack、Microsoft Teams 里用它，团队允许的话它还能进会议。比如一个盯活动排期的 Launch Bot、一个按品牌语气写文案的 Copy Bot、一个从客户访谈里答问题的 Research Bot。

::: warning 前提
团队 Bot 需要 Team 或 Enterprise 方案，且团队里至少还有一个人。团队 Bot 跑在云端；跑在你自己电脑上的 Bot 只能是个人 Bot。
:::

## 1. 创建团队 Bot

分享出去后，所有人都能用你加给它的东西，所以只加大家都可以用的应用、密钥、技能和文件。

1. 点侧边栏 **+**，选 **Create a Bot**，起个名字。
2. 用一句话告诉它替团队做什么工作。
3. 按它的引导配置：插件、要连接的应用、密钥（secrets）、技能、文件。发布前它是只有你能看到的 **Draft**。
4. Bot 说准备好了，点 **Publish**。之后同事就能在 **Browse Team Bots** 里找到它。

## 2. 分享给同事

1. 在 Bot 聊天右上角点 **Share**。
2. 在 **Who has access** 里选：你的团队、**Everyone in your organization**，或 **People you invite**。
3. 要邀请具体的人，在 **Add people or groups** 里添加。
4. 要让某人帮你管理，打开他的角色选 **Manager**。
5. 想发链接，点 **Copy link**。

已有的 Bot 也能这样分享，分享前先检查它的应用、密钥、技能和文件。要停止分享就选 **Only you**（只有所有者能停止分享）。

::: tip 团队 Bot 和 Bot 模板的区别
团队 Bot 的链接打开的是**同一个 Bot**，所有人共用；分享 Bot 模板则是每人拿到一份自己的副本。
:::

## 3. 成员怎么用

1. 点侧边栏 **+** → **Browse Team Bots**（桌面端也可以按 `Cmd/Ctrl+K` 再选 **Browse Team Bots**）。
2. 找到需要的 Bot，点 **Add**，它就留在你的侧边栏了。

列表最上面是 **Popular**，标 **Team approved** 的是管理员认可过的。你也可以问自己的 Bot：“Is there a Team Bot for launch planning?”，或者直接打开同事发来的链接。

能在哪里用：

- **Grok Bot**：每个人和团队 Bot 有一个私聊，桌面和手机都行；桌面端可以语音通话，也能把它拉进有其他云端 Bot 的群聊。
- **Slack**：在频道或话题里 @ 它，或给它发私信。第一次用时每个人要在每个工作区关联一次 Slack 账号：Bot 提示时点 **Connect**，或去 **Settings** > **General** > **Team Bots** 点 **Link**。
- **Microsoft Teams**：在频道里 @ 它，它会在帖子下回复。

## 4. 接入 Slack（所有者或 Manager 操作）

1. 先分享 Bot，再接入。
2. 打开 Bot 详情，找到 **Bring to your team's Slack**，点 **Connect**。
3. 如果显示 **Awaiting admin approval**，请 Slack 工作区管理员批准。变成 **Connected** 后同事就能用了。

注意：Slack 访客、Slack Connect 频道和其他工作区都用不了团队 Bot。接入 Microsoft Teams 需要团队管理员先开启，再由所有者或 Manager 在 **Bring to your team's Microsoft Teams** 下连接，步骤见 [Slack、Teams 与 X](./09-slack-teams-x)。

## 5. 权限要点

**三种角色：**

| 角色 | 能做什么 |
| --- | --- |
| Owner（所有者） | Manager 能做的全部，外加删除 Bot。创建者就是所有者 |
| Manager | 改 Bot 设置、审核它学到的东西、分享它 |
| Collaborator | 和 Bot 聊天、教它 |

**聊天是私密的：** 大家共用同一个 Bot（同一套应用、密钥、技能、文件），但每个人的私聊互相看不到，所有者和 Manager 也看不到你的。

**用谁的应用：** 默认用所有者添加的应用和密钥。在你的私聊里它也可以用你的应用，但会先弹 **Allow** 卡片问你。在共享聊天（Slack 频道、话题、群私信，Grok Bot 群聊）里，它用所有者的应用，要用你的也会先问。想让所有团队 Bot 重新询问，去 **Settings** > **General** > **Team Bots** 点 **Clear connector preferences**。

**用谁的电脑和用量：**

| | 你的私聊或 Slack 私信 | 共享聊天 |
| --- | --- | --- |
| 电脑 | 你自己的 Grok Bot 电脑 | Bot 自己的一台共享电脑 |
| 用量 | 你的 | 它正在回复的那个人的 |
| 谁来点审批卡片 | 你 | 只有它正在回复的那个人 |

**它学到的东西要审核：** 团队记忆和技能对所有人生效。Collaborator 教它的团队级内容会存成“建议”，由所有者或 Manager 审核；所有者 / Manager 自己的改动立即生效。审核步骤：

1. 打开 Bot 详情，点 **Review learnings**，进入 **Knowledge**。
2. 在 **To review** 下逐条点 **Approve** 或 **Reject**。通过的会出现在 **Recently learned**。

**共享账号要谨慎：** Manager 可以在 Bot 详情 **Setup** 下的 **Service accounts** → **Shared connectors** 里，让大家通过一个账号用某个应用（选 **Share your account**），或让每人连自己的（**Use individual accounts**）。共享后任何和 Bot 说话的人都能以这个账号行事，包括修改操作，所以只共享不含敏感内容的账号。这一功能需要团队管理员先开启 **Allow Shared Logins**。

## 6. 修改或删除

- 所有者和 Manager 在聊天右侧的 Bot 详情里改：**Plugins**、**Secrets**、**Skills**、**Files**、**About**。扳手图标打开 **Manage**，可看访问权限、频道、**Knowledge** 和用量。
- 只有所有者能删除：在侧边栏右键 Bot，选 **Delete**。删除会把它和**所有人**跟它的聊天一起删掉。

## 实用建议

- 一个团队 Bot 只做一件事，并按这件事命名。
- 只添加所有被分享者都可以用的应用、密钥和文件。
- 至少再加一个 Manager，免得审核卡在一个人身上。

遇到 **Bot Not Found**、找不到 **Browse Team Bots** 等问题，见 [常见问题](./13-faq)。更多细节见官方文档：[Create and share a Team Bot](https://docs.grok.com/grok-bot/create-a-team-bot)
