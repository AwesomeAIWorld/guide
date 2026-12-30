---
title: 连接应用与使用云端电脑
---

# 连接应用与使用云端电脑

Grok Bot 干活靠两样东西：**已连接的应用**（Gmail、日历、Drive、Slack 等，用结构化的方式操作），和一台**常驻的云端电脑**（浏览器、命令行、文件系统）。有应用时优先用应用，比在网页上点来点去更可靠；没有应用的服务或需要看画面的流程，才用浏览器。

## 1. 连接一个应用

1. 在左侧栏打开 **Connect apps**（快捷键 `Cmd/Ctrl+Shift+M` 或 `Cmd/Ctrl+Shift+W`），或点对话里出现的 **Connect** 卡片。手机上点左上角头像 → **Connect apps**。
2. 浏览或搜索应用，添加它。
3. 出现 **Authorize** 或 **Authenticate** 时，在浏览器里完成该服务的登录。
4. 登录没完成？点应用上的 **Reconnect**，或对话卡片上的 **Reopen** 重新打开登录页。登录需在约 10 分钟内完成，否则从卡片重新开始。
5. 确认应用出现在 **Installed** 下。

之后在对话里输入 `@` 就能把应用挂到任务上。

::: warning Added 不等于已登录
**Added** 只表示装上了。如果 Bot 说缺少某个应用，打开它，看到 **Needs auth** 或 **Disconnected** 就点 **Authenticate**（手机上是 **Authorize**）。
:::

**也可以让 Bot 帮你装**：比如说“Add the Linear app.”，Bot 会在目录里找到并安装，需要登录时弹出 **Connect** 卡片，下一条消息起就能用。

**连接第二个账户**（部分应用支持，如两个 Notion 工作区）：**Connect apps** → 打开应用 → **Accounts** 下的 **Add Another Account** → 起个标签（如 work、personal）→ **Authorize** 并登录。之后告诉 Bot 用哪个，例如“Use my work Notion.”。看不到 **Add Another Account** 说明该应用一次只能连一个账户。

要知道的几点：

- 应用是**账户级**的：连一次，你所有的 Bot 都能用。
- 应用的登录令牌保存在 Grok Build 的连接器后端，不会放到 Bot 的电脑上。
- 应用只能做你这个账户本来能做的事，不能提升权限，也不能改分享设置。

## 2. 常用应用能做什么

- **Gmail**：搜索和阅读邮件、起草和发送、打标签。草稿卡片会带上你的 Gmail 签名。一次只能连一个邮箱，换邮箱要先断开当前的再授权另一个。不想让 Bot 碰这个邮箱就断开它。
- **Google Calendar**：读取你能看到的日历、创建和更新事件、查空闲时间、回复邀请。不能改 Google Meet 设置，也不能加 Zoom 链接（需要的话自己把链接写进地点或描述）。
- **Google Drive / Docs / Sheets**：找文件、打开文件用 Google Drive；在原文档里改内容用 Google Docs（只连了 Drive 时，Bot 会先帮你加 Google Docs）；Sheets 只能改该账户有编辑权限的表格。
- **Slack**：以你连接的 Slack 用户身份发帖，只能在这个用户能发言的频道发。换工作区需要另外连接。

::: tip 公司 Google 账户连不上？
如果登录页提示 **Your admin needs to review Grok** 或 **Access blocked**，是公司 Google 管理员还没信任名为 **Grok** 的应用。换浏览器或重连都没用，需要请管理员批准。个人 Gmail 不涉及这个问题。
:::

## 3. Bot 的云端电脑能做什么

你名下所有 Bot 共用**同一台**云端电脑：

- 浏览器 cookie 和登录状态共享，在一个 Bot 那里登录一次，其他 Bot 也能用；
- 文件对所有 Bot 可见，一个 Bot 能接着另一个 Bot 保存的工作继续做；
- 命令行凭据也是共享的。

每个 Bot 在这台电脑上有自己的屏幕，所以多个 Bot 可以同时操作浏览器；但一个 Bot 同一时间只能跑一个电脑操作任务。屏幕之间只是分开的工作区，不是安全边界：**不想让某个 Bot 用到的凭据或文件，就别放上去。**

合上笔记本、关掉 Grok Bot App，云端的工作都不会停。

**文件存放**：共享工作区在 `/workspace`，把长期文件按项目放在清楚命名的文件夹里。临时目录、手动装的软件包、`node_modules` 或 Python 虚拟环境在电脑更新、**Recover** 或 **Reset** 后需要重装。重要结果要复制进 `/workspace` 或直接附在对话里。对话记录存在电脑之外，删电脑上的文件不会删掉聊天。

**你自己的电脑是另一回事**：云端电脑和你面前的 Mac / Windows 是分开的。Bot 只有在你开启该能力并批准后才会在本地电脑上执行命令，默认每条命令都 **Ask every time**（详见 [审批与保险库](./08-approvals-and-vault)）。

## 4. 查看和接管

**旁观**：点对话右侧面板里的电脑预览，就能看到 Bot 的点击、输入、跳转和当前状态。离开预览也不影响工作继续。

**Bot 怎么登录**：先用 Vault 里保存的登录，再用已连接的密码管理器（如 1Password），最后通过 Secure Form 向你要。这些值都是按引用填进页面，Bot 不需要读取。网站发来的一次性验证码，Bot 可以从已连接的 Gmail / Outlook 或它自己的邮箱里读。

**需要你接手的情况**：单点登录或 passkey、过不去的 CAPTCHA、需要在另一台设备上确认或扫二维码、银行卡验证、网站明确要求真人操作。接管步骤：

1. 打开电脑预览，接管控制。
2. **只**完成被卡住的那一步。
3. 回到对话告诉 Bot 继续。

::: warning 注意
绝不要把密码或一次性验证码贴进普通聊天。API key 等密钥要在 Bot 弹出的安全密钥卡片里填，那里会遮蔽输入，也不会写进对话。网站要求重新验证时，让 Bot 暂停并通知你，而不是想办法绕过。
:::

**电脑出问题时**：去 **Settings → Computer**（**Bot's computer** 下）。按破坏性从小到大处理：先等并点 **Retry**（显示 **Reconnecting** 时不要 Reset）→ 彻底退出并重开 App、检查更新 → 有更新就点 **Update Bot's computer** → 还不行用 **Recover computer** → 最后才用 **Reset Bot's computer**。不要在一个 Update 或 Reset 运行时再启动另一个。

## 5. 添加自定义 MCP

目录里没有的服务，可以以 MCP 服务器的形式加进来。

**自己加（桌面端）**：

1. 打开 **Connect apps**，拉到底部点 **Add a custom connector**。
2. 填 **Name**，再选 **Type**：
   - **Remote HTTPS**：填 **Server URL**，可选填 **HTTP headers** 和 OAuth **Client ID**（填了 Client ID 后会出现 **Client secret**）。
   - **Command**：填 **Command** 和 **Arguments**，在 Bot 的云端电脑上运行。
3. 点 **Add plugin** 保存。

**让 Bot 加**：Bot 也能按 URL 或一条命令帮你添加不在目录里的 MCP 服务器。用命令启动的服务器对你的其他 Bot 同样可用。添加私有网络上的服务器，或使用私有证书颁发机构的服务器，会先请你批准。

几点说明：

- 支持的传输方式：Streamable HTTP（远程默认）、旧版 HTTP + SSE、stdio（本地命令）。
- 认证支持 OAuth（含预注册的 Client ID / Secret 和动态注册），以及静态 Bearer token / 自定义 HTTP 头。令牌留在连接器后端，不会暴露给 Bot 的电脑。
- 远程 MCP 服务器可以在对话里渲染交互式卡片（MCP Apps，`ui://`）；用命令启动的本地服务器不支持这种卡片。
- 想调试 MCP 调用，可在桌面端设置里打开 Developer mode，在 **View logs** 里查看。
- 自己添加的自定义连接器没有分享链接。

## 6. 让 Bot 搭一个网页应用（可选）

除了连接现成的应用，Bot 还能帮你**搭建并托管**一个网页应用（看板、门户、活动小站）。它会把搭建工作交给 Grok Build 的 Cloud Agent，托管、数据库、登录和密钥都由 Grok Build 处理。明确说你要一个 app，例如：

> Build an internal app where my team can submit bug reports and track their status.

> Deploy this repo as an app.

准备好后会出现一个面板，可以预览和发布。发布时你选定网址，系统跑安全检查；全部通过才会给你上线链接，否则列出要修的问题，让 Bot 修完再发布。**你不点发布就不会上线。** 该功能需要可使用 Cloud Agents 的付费套餐。只是报告、看板、追踪表的话，用 [Page](./05-files-and-pages) 就够了；需要独立网址、数据库或后端时才用 app。

更多细节见官方文档：[Use the computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)、[MCP support](https://docs.grok.com/grok-bot/mcp)
