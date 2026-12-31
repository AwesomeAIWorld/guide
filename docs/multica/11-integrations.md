---
title: 在飞书、Slack、Telegram、微信里用智能体，关联 GitHub
---

# 在飞书、Slack、Telegram、微信里用智能体，关联 GitHub

读完这篇，你能把智能体接成飞书、Slack、Telegram、微信或钉钉里的 Bot，在聊天工具里给它派活、建 Issue；还能连上 GitHub，让 PR 自动挂到 Issue 上。

## 先选平台

| 平台 | 怎么接入 | 私聊 | 群聊 |
| --- | --- | --- | --- |
| 飞书 | 在 Multica 生成二维码，用飞书扫码授权 | 支持 | @Bot 触发 |
| Slack | 在 Slack 建一个 App，把两个 Token 粘进 Multica | 支持 | @Bot 触发 |
| Telegram | 用 @BotFather 建 Bot，把 Token 粘进 Multica | 支持 | @Bot 或回复 Bot 的消息 |
| 微信 | 用你自己的微信扫码 | 仅限扫码的那个账号 | 不支持 |
| 钉钉 | 建企业内部应用和 Stream 模式机器人，把 AppKey、AppSecret 粘进 Multica | 支持 | @Bot 触发 |

几个要点：

- **一个 Bot 只对应一个智能体**。想在同一平台用多个智能体，就为每个智能体各接一个 Bot。
- 智能体要有在线的运行时才会干活。
- 飞书目前只开放中国大陆飞书的新连接，已有的国际版 Lark 连接继续可用。企业微信目前在 Multica Cloud 上不可用。
- Telegram、微信、钉钉（以及企业微信）由社区维护，没有官方支持 SLA，问题请提到 [GitHub issues](https://github.com/multica-ai/multica/issues)。

所有平台的入口都一样：打开 **Agents**，选中智能体，进入 **Messaging**，点 **Add**，再选平台。智能体的所有者、工作区所有者和管理员可以连接（Telegram 只能由工作区所有者或管理员连接）。

## 1. 接入飞书

1. 在智能体的 **Messaging** 里点 **Add**，选 **Feishu**。
2. 用飞书扫二维码并确认授权。二维码只能用一次，过期就重新生成。
3. 回到 Multica，页面显示 **Waiting for first message**。在飞书里给 Bot 发一条消息，看到 **Connected** 就说明消息已经到达。
4. 群聊里使用：先把 Bot 拉进群，然后 `@Bot` 说需求。Bot 只响应明确 @ 它的消息，每次会带上群里最近的消息作为上下文。

以后想改 Bot 名称或权限，在 Bot 的管理菜单里点 **Manage in Feishu**。

## 2. 接入 Slack

1. 打开 [Slack API Apps](https://api.slack.com/apps)，点 **Create New App → From a manifest**，选 Slack 工作区，在 **YAML** 里粘贴下面的内容（两处 `Multica` 可以换成智能体的名字，权限和事件不要删）：

   ```yaml
   display_information:
     name: Multica
   features:
     app_home:
       home_tab_enabled: false
       messages_tab_enabled: true
       messages_tab_read_only_enabled: false
     bot_user:
       display_name: Multica
       always_online: true
     slash_commands:
       - command: /issue
         description: Create a Multica issue
         usage_hint: "[description]"
       - command: /new
         description: Start a new Multica chat
         usage_hint: "[message]"
       - command: /clear
         description: Clear the current Multica chat context
         usage_hint: "[message]"
   oauth_config:
     scopes:
       bot:
         - app_mentions:read
         - channels:history
         - files:read
         - groups:history
         - im:history
         - mpim:history
         - chat:write
         - reactions:write
         - users:read
         - commands
   settings:
     event_subscriptions:
       bot_events:
         - app_mention
         - message.im
         - message.channels
         - message.groups
         - message.mpim
     interactivity:
       is_enabled: false
     org_deploy_enabled: false
     socket_mode_enabled: true
     token_rotation_enabled: false
   ```

2. 拿 Bot Token：进入 **Install App**，点 **Install to Workspace** 并同意权限，复制以 `xoxb-` 开头的 **Bot User OAuth Token**。
3. 拿 App-level Token：进入 **Basic Information → App-Level Tokens**，点 **Generate Token and Scopes**，添加 `connections:write`，生成并复制以 `xapp-` 开头的 Token。
4. 回到 Multica，在智能体的 **Messaging** 里点 **Add**，选 **Slack**，粘贴两个 Token，点 **Connect**。
5. 频道里使用：先 `/invite @your-bot` 把 Bot 拉进频道，再 `@your-bot 你的需求`。每个线程是独立会话，追问时在原线程里继续 @ 它。

::: warning 注意
Token 就是凭证，不要贴到 Issue、评论或代码仓库里。如果 Slack 提示 `/new` 或 `/clear` 已被别的 App 占用，可以改用 `@Multica /new` 这种消息写法。
:::

## 3. 接入 Telegram

1. 打开 [@BotFather](https://t.me/BotFather)，发送 `/newbot`，起一个显示名和以 `bot` 结尾的用户名，复制 HTTP API Token。
2. 在智能体的 **Messaging** 里点 **Add**，选 **Telegram**，粘贴 Token，点 **Connect**。
3. 群里使用：把 Bot 拉进群，@ 它或直接回复它的消息。论坛话题各自独立成一个会话。

::: tip Group Privacy 要不要关
默认开启时，群里只有命令、@Bot 和回复 Bot 的消息会送到 Bot。想让 Bot 读到群里的普通聊天作为上下文，在 @BotFather 里关掉 Group Privacy，然后把 Bot 移出群再重新拉进来；代价是 Bot 会收到群里所有消息。
:::

Token 一旦泄露，用 @BotFather 吊销，再用新 Token 重新连接。

## 4. 接入微信

1. 在智能体的 **Messaging** 里点 **Add**，选 **WeChat**，二维码会立刻出现。
2. 用**你自己的**微信扫码并在手机上确认。如果要求输入数字验证码，填进对话框。二维码最多有效 5 分钟。
3. 在微信里给 Bot 发一条新的私聊消息。

![在智能体的 Messaging 里连接微信：扫码登录](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/qr-login.2rm0ht-1crz5_.png)

扫码的微信账号会绑定到打开这个对话框的 Multica 用户，消息按你的权限执行。不要把二维码给别人扫；其他微信账号和群消息都不会被接收。回复是纯文本，不会流式更新。

## 5. 接入钉钉

1. 在[钉钉开放平台](https://open-dev.dingtalk.com)创建**企业内部应用**，开启机器人能力，把**消息接收模式**设为 **Stream 模式**。
2. 想在 Multica 里显示 Bot 名称，手动添加 `qyapi_chat_manage` 权限（发消息权限默认已有）。
3. 在**凭证与基础信息**页复制 **Client ID (AppKey)** 和 **Client Secret (AppSecret)**。
4. 回到 Multica，在智能体的 **Messaging** 里点 **Add**，选 **DingTalk**，填入 AppKey 和 AppSecret 后提交。
5. 群里每次都要重新 @ Bot。文件、语音和视频只能私聊发送。

## 6. 第一次使用：绑定账号

除微信外，成员第一次给 Bot 发消息时会收到一个账号绑定链接：

1. 打开链接，登录这个工作区对应的 Multica 账号。
2. 核对页面上的聊天账号、工作区、智能体和 Multica 账号，点 **Link account**。
3. 回到聊天工具，把消息再发一遍。

Slack、Telegram、钉钉的链接约 15 分钟内有效，过期了再给 Bot 发消息拿新的。在群里触发绑定时，Slack 会用只有你可见的消息发链接，Telegram 会让你先私聊它，钉钉会私聊发给你。只有当前工作区的成员能用 Bot。

::: warning 注意
确认前先看清楚聊天账号是不是你自己的：绑定后，它发的消息都以你的身份运行。想解除，打开 **Settings → Profile → Linked chat accounts**，点 **Unlink**。
:::

## 7. 聊天里的常用命令

| 命令 | 作用 |
| --- | --- |
| `/help` | 列出可用命令，不会启动运行 |
| `/new [message]` | 新开一个 Multica 对话，之后的消息都进新对话；旧对话仍保留 |
| `/clear [message]` | 留在当前对话，但让智能体看不到之前的上下文 |
| `/issue <title>` | 创建 Issue 并指派给这个 Bot 对应的智能体；第二行起作为描述 |

例如：

```text
/issue Fix the redirect after login
Safari stays on the login page after a successful sign-in.
```

Slack 有几处不同：列命令要发 `@Multica /help`；原生 `/issue` 会让智能体根据你的描述自己写好标题和正文再创建；在频道线程里要用 `@Multica /new`、`@Multica /clear`。

所有连接都可以在 **Settings → Messaging** 按平台查看，选中智能体后可在它的管理菜单里断开。断开后 Bot 不再收新消息，已有对话和运行记录会保留。

## 8. 关联 GitHub

连上 GitHub 后，PR 会按 Issue 编号自动挂到 Issue 上，在 Issue 详情里直接看到 PR 状态、改动行数、CI 结果和是否有冲突。

**连接**（需要工作区所有者或管理员）：

1. 打开 **Settings → Code**，在 **GitHub** 一行点 **Connect GitHub**。
2. 在 GitHub 里选账号或组织，授权全部或部分仓库。
3. 回到 Multica，核对账号和工作区，点 **Connect**。这一步完成才算连上。

![Settings → Code：GitHub 已连接、已登记仓库、合并后改状态设置](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-repo-settings.13abypduvzakv.webp)

**让 PR 挂到 Issue**：最简单的是把 Issue 编号写进分支名或 PR 标题，例如 Issue `MUL-123`：

```text
mul-123-fix-login-redirect
MUL-123 Fix the redirect after login
```

只写在 PR 正文里时，要紧跟在关闭关键字后面，比如 `Closes MUL-123`、`Fixes MUL-123`。只写 `Related to MUL-123` 不会关联；提交信息和 PR 评论也不会触发。也可以手动关联：在 Issue 的 **Pull requests** 区块点 **+** 粘贴 PR 链接（还没有 PR 时，在 **Properties** 末尾选 **Add → Pull request**）。

**合并后自动改状态**：在 **Settings → Code → After PRs merge, move the issue to** 里选择所有关联 PR 都合并后 Issue 改成什么状态（新工作区默认 `Done`），或选 **Don't change**。某个 PR 只完成了一部分时，可以在该 Issue 的 **Pull requests → ⋯ → Keep status when PRs merge** 里单独关掉。

::: tip 让智能体的提交算到你名下
在 **Managed Bot identity** 模式下，每个成员到 **Settings → Profile** 设置自己的 **Git identity**：点 **Connect GitHub** 自动同步 GitHub 用户名和 noreply 邮箱，智能体的提交就会以 `Co-authored-by` 算进你的贡献。
:::

自托管实例需要先配置加密密钥和自建 GitHub App，见[自托管](./13-self-host)。

更多细节见官方文档：[Chat integrations](https://multica.ai/docs/channels)、[GitHub integration](https://multica.ai/docs/github-integration)
