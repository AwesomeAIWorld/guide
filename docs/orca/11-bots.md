---
title: Bots：配一个 AI 队友
---

# Bots：配一个 AI 队友

Bot 是一个常驻的 AI 队友：它有名字、职责、记忆和自动化任务，住在你某台电脑上的一个文件夹里，用你自己的 Claude Code、Codex 等智能体干活。你可以在 Orca 里跟它聊，也可以让同事在 Telegram、Slack、GitHub 里直接 @ 它；需要你拍板时，它会在 Orca 里等你。

## 准备工作

- 把 Orca 更新到最新版。
- 在这台电脑上装好并登录 Claude Code、Codex 或其他支持的智能体。Bot 用的就是它，额度算在你的套餐里。
- 想从 Slack、GitHub、Linear、Discord 找它，需要先 **Sign in to Orca**。只在 Orca 里聊天、跑定时任务、接 Telegram 不需要登录。

::: tip 侧边栏没有 Bots？
Bots 默认开启。如果侧边栏没有 **Bots** 区域，到 **Settings → Bots** 打开 **Enable bots**。
:::

## 1. 创建一个 bot

1. 在侧边栏 **Bots** 区域点 **+**（**New bot, group chat or folder**），选 **New bot** → **Start from scratch**。想用现成模板，选 **Browse templates**（共 24 个）。
2. 起个名字，选个头像。
3. 在 _Who it is and what it does_ 框里用一句话写它的职责（可选，也可以在第一次聊天时再告诉它）。
4. 检查它运行在哪台电脑、用哪个智能体和模型，需要改就点 **Change**。Bot 创建后会一直留在这台电脑上。
5. 点 **Create**。在点之前什么都不会创建。

## 2. 给它第一个任务

从零创建的 bot 会主动问你先做什么。直接给一个真实任务，例如：

- 「每天早上总结 acme/web 有哪些变化、哪些需要我 review。」
- 「PR 上 CI 失败时，告诉我是偶发还是真问题。」

它会先做一小部分给你看，然后把自己的职责写下来，之后学到的东西都存进记忆。以后每个新任务开一个新聊天也不用重复交代。

几点值得知道：

- **代码活交给 worker**：默认情况下，bot 会开一个 Claude Code 或 Codex 会话，在独立的 git worktree 里改代码，不碰你的工作目录。worker 显示在侧边栏的 bot 下面，它开的 PR 会回到 bot 这里。不想要 worker，可在 **Settings → Bots** 关掉 **Use worker agents**。
- **Home Chat 还是新聊天**：随手问、日常询问、设置自动化用 **Home Chat**；一个持续的功能或多步骤项目，单开一个聊天。各个聊天共享记忆和技能，但上下文更干净。
- **它需要你时**：决策、登录、审批这类请求会出现在 bot **Home** 的 **Needs you** 里，选它建议的回复或自己写都行。
- 在其他智能体的聊天里输入 `@` 可以提到某个 bot，但这只是告诉对方这个 bot 是谁，不会启动它。

![bot 的聊天和 Home 面板：Needs you、进行中的任务和自动化](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/needs-you.webp)

## 3. 让它按计划干活

直接在聊天里说就行：

- 按时间：「每个工作日 9 点……」
- 按事件：「acme/web 有新 PR 时……」

Bot 会自己建好自动化，并告诉你在哪儿运行、结果发到哪里。自动化显示在 bot 的面板里，可以随时暂停或恢复。频率支持每小时、每天、工作日、每周、cron 或 RRULE；能响应哪些事件，取决于你接了哪些连接器。

一个好的任务描述包含四点：**什么时候**做、**做什么**（一件事）、**结果发到哪**、**哪些事要先问你**。例如：

> 「acme/web 有新 PR 时，检查每个修复是否带测试。在 #eng 告诉我哪些没有。不要在 GitHub 上评论。」

::: warning 电脑必须开着
Bot 只在它所在的电脑醒着、联网时工作。Orca 的 **Keep computer awake** 能阻止空闲休眠，但 Mac 合上盖子仍会睡眠。Slack、GitHub、Linear 发来的请求最多等一天。想让 bot 随时在线，可以把它放到一台和 Orca 配对、常开的服务器上。
:::

## 4. 从 Telegram、Slack、GitHub 找它

打开 bot 的 **Connectors** 标签页，点 **Add a connector**，选服务。Slack、Discord、GitHub、Linear 的卡片上有一行 **How to ask**，写明了怎么 @ 它。

| 渠道 | 怎么找它 | 设置要点 |
| --- | --- | --- |
| Telegram | 私聊 bot，或在群里 @ 它 | **Connectors → Add → Telegram**，扫码或点 **Open in Telegram** 创建；已有 bot 可选 **Use a BotFather token instead**。不需要登录 Orca |
| Slack | 在频道里 `@bot名`，或私聊 | 每个 bot 是一个独立 Slack app。首次需要粘贴 Slack 的 **App Configuration Token**（以 `xoxe-` 开头的 **Refresh Token**），可能还要管理员批准 |
| GitHub | 在 issue 或 PR 上按 **How to ask** 提到它 | 点 **Connect GitHub** 登录 → **Install the Orca app** 选仓库 → 对 bot 点 **Turn on** |
| Linear | 在 issue 上写 `@Orca <handle>`，或加标签 `bot:<handle>` | **Connect Linear** 并选工作区，管理员需安装一次 Orca |
| Discord | 频道里 `@Orca` 或 `@Orca <handle>`，或私聊 | **Link Discord** → **Add to Discord** |

此外还有飞书 / Lark、iMessage（Mac）、Google（Gmail、日历、Drive 等，需要你自建 Google Cloud app，bot 会在聊天里一步步带你做）和 Webhook。

::: tip Telegram 群里不说话？
Bot 在群里只在被 @ 时回应。如果还是收不到消息，去 `@BotFather` 用 `/setprivacy` 关掉群隐私，或把 bot 设为群管理员，然后把 bot 移出再重新拉进群，最后在连接器卡片上点 **Check**。
:::

你也可以从任务出发：在 **Tasks** 里，点 GitHub issue / PR 或 Linear、Jira 任务旁 **Start** 的菜单，选 **Send to bot…**，挑一个 bot 并附上说明。

## 5. 几个实用场景

以下都有现成模板，从 **+** → **New bot** → **Browse templates** 选用。模板自带的定时计划默认是关闭的，告诉它用哪个仓库或频道后，再到面板里打开。

- **Bug investigation**：同事在 Slack 里 `@scout 结账页在 Safari 上坏了`，bot 开 worker 复现、定位原因，问你「Start a fix?」，你同意后修复、跑测试、开 PR，再回到 Slack 线程汇报。
- **CI failures**：检查失败时判断是偶发还是真问题；真问题会在 **Needs you** 里问你要不要开 worker 修。
- **Daily standup notes**：工作日 9 点汇总你和智能体昨天做了什么、今天做什么，可以顺便发到 `#standup`。
- **Pull request review**：有人请你 review 时，先列出风险改动和缺失测试（带文件和行号），你说可以才在 GitHub 上发评论。
- **Release notes**：「帮我起草 4.12 的发布说明」，按新增、修复、变更三组整理，满意后让它开 PR 写进 changelog。

大多数模板都是「先汇报，再动手」：发现问题后先问你，不会直接改东西。

## 6. 权限与安全要点

Bot 用的是**你的**权限：你电脑上的文件、命令和账号，GitHub / Linear 上的大部分操作也以你的身份进行。所以：

1. **谁能找它**：默认只有你。在 **Who can ask** 里加的人，请求都跑在你的权限、你的电脑上，还能远程启动、引导、审批、停止它的工作。只加你放心让他坐在你键盘前的人；团队需要的话，单独建一个团队 bot 更稳妥。
2. **权限模式**：Orca 默认聊天权限是 **Full access**，新 bot 也一样，执行命令和改文件前不会停下来问。凡是别人能找、或会读邮件 / issue / 外部消息的 bot，在设置里改成 **Ask for approval**（需要 Claude Code 或 Codex 这类支持审批的智能体）。
3. **事件自动化不受 Who can ask 限制**：像「有人在 #eng 发消息时……」这种规则，任何在场的人都能触发。让 bot 收窄监听范围，或限定只响应某些人；不用的规则就暂停。
4. **Webhook URL 等同密码**：拿到 URL 的人都能触发它，建议加签名密钥；泄露了就用 **Rotate key…** 或 **Delete hook…**。
5. **有些规矩只是「告诉」它的**：比如「只在你要求时才批准 / 合并 PR」「邮件只起草不发送」，模型会遵守，但 Orca 不强制。要降低风险：用 **Ask for approval**、不需要就别开 Google、只接必要的连接器。

随时收回权限：在 bot 设置里删掉 **Who can ask** 里的人、关掉 Google、在 **Connectors** 移除连接器、暂停自动化，或在 **Settings → Bots** 整体关闭 bots（文件夹、记忆和聊天都会保留）。

更多细节见官方文档：[Bots quickstart](https://orca.dev/docs/bots)、[Connectors](https://orca.dev/docs/bots/connectors)、[Security](https://orca.dev/docs/bots/security)
