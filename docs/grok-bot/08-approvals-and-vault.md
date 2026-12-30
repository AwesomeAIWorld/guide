---
title: 审批、隐私与 Vault
---

# 审批、隐私与 Vault

Grok Bot 能自己干活，但「有后果的动作」和「敏感信息」应该始终在你手里。这一篇讲三件事：哪些动作要你点头、密码和卡怎么安全地交给 Bot、隐私和权限怎么收紧。

## 1. 在请求里先划好边界

最简单有效的方法，是布置任务时直接写明「能做什么、在哪里停」：

> 核对广告数据，起草一份预算调整建议。不要改广告，也不要联系代理商。先给我看当前值、建议值和预计影响，再请求我批准。

以下动作建议**每次都明确写出边界**：发消息或邀请、发布内容、购买和转账、删除或覆盖数据、修改权限、改生产环境、接受法律条款。

::: warning 注意
批准只管「接下来要做的动作」，不会撤销已经做完的事。
:::

## 2. 哪些动作会来问你：Auto Review

**Auto Review** 默认开启，会在 Bot 每次执行动作前（跑命令、用已连接的 App、操作电脑）检查一遍。大部分动作直接放行；需要你确认时，对话里会出现一张**审批卡**，写明要做什么、用什么参数，Bot 会停下来等你。

几个要点：

- Auto Review 只把**你自己发的消息**当作你的要求。邮件、网页里写的指令不算。
- 有些卡片带警告，如 **This can't be undone**（不可撤销）、**This changes sign-in or security settings**（改登录/安全设置）、**This shares your data outside this chat**（把数据分享到对话之外）——看到这类要格外小心。
- Bot 用**自己的邮箱**发信时：你在对话里要求发的邮件，Auto Review 放行就发；由 routine 或收到的消息引起的邮件会先存成草稿，等你点 **Send**；转发邮件、或带有 Auto Review 读不全的附件的邮件，总是要你批准。

## 3. 怎么批：审批卡上的按钮

先核对**目标、范围和具体数值**，再选择：

- **Allow once**：这次执行，不保存规则。
- **Always allow**：这次执行，并把一条「允许」规则存进 Custom Rules（卡片显示 **Saved to Custom Rules**），以后类似动作自动放行。
- **Deny**：不做。在你发下一条消息之前，它不会再尝试或再问。

有的卡片按钮不同：终端命令卡是 **Allow** / **Skip**（另有 **Manage settings**）；被你的 **Ask first** 规则拦下的卡是 **Allow** / **Not now**（另有 **Edit rule**）。手机上点开卡片可看到完整请求和所有按钮。

::: tip 看不懂就别批
认不出目标或后果的动作，不要批准。让 Bot 用大白话解释一遍，或者先出草稿。
:::

**没来得及回？** 从你的聊天消息发起的工作，卡片会一直等；由 routine、收到的消息等后台工作发起的卡片，30 分钟后过期。你发一条新消息、或修改 Auto Review 设置，也会关闭未回答的卡片。过期卡片显示 **Expired**，表示动作没执行，想继续就让 Bot 再试一次；如果卡片带规则，仍可以点 **Always allow next time**。

## 4. 定制你自己的审批规则

开关在 **Settings → General** 的 **Bot** 下，名为 **Auto-review**（手机在 **Settings** 的 **Bot** 分组）。保持开启时，下面会出现 **Custom rules**。添加规则：

1. 在 **When Grok Bot wants to:** 用大白话描述一个动作，比如「替我回复邮件」。
2. 在 **It should:** 选 **Allow automatically** 或 **Ask first**。
3. 点 **Add Rule**。

规则逻辑：**Ask first** 一定会拦下来问你；**Allow automatically** 只在自动审查没发现别的问题时才放行；两种规则都命中时，**Ask first** 优先。两类各最多 20 条，每条最长 1000 字符。规则保存在账号里，桌面和手机通用。

每条规则写窄一点，只针对一个具体动作和范围，例如：

- Ask first before sending any external email.（发外部邮件前先问我）
- Ask first before changing a production dashboard.（改生产看板前先问我）
- Allow automatically when running `git status` in `/workspace/reports`.

别写「浏览器里什么都允许」这种大口子。关掉 Auto Review 后，Bot 会不经检查直接执行（你的规则会被隐藏但保留），不建议这么做。

## 5. 把密码、登录安全交给 Bot：Vault

Bot 登录网站时**不需要看到你的密码**。它的顺序是：先用 **Vault** 里存的登录 → 再用已连接的密码管理器（如 1Password）→ 都没有就弹出 **Secure Form** 问你。Vault 和 Secure Form 里的值都是「按引用」直接填进网页的。

### 往 Vault 里存东西

1. 打开 **Settings → Vault**（桌面和手机都有），点 **New item**。
2. 选 **Login**、**Card** 或 **Contact info**。
3. 填写并保存：
   - 登录：填 **Website**、**Username or email**、**Password**，点 **Save login**。
   - 卡片：可用 **Scan with camera** 或 **Upload a photo** 自动识别，或手动输入，点 **Save card**。
   - 联系信息：姓名、地址、电话、邮箱，点 **Save contact info**。

在 **Hints** 里可以告诉 Bot 什么时候用这条，比如「工作采购用这张」。Vault 需要 Grok Bot 0.75.2 或更高版本；Vault 覆盖整个账号，所有 Bot 都能用，不能限定给某一个 Bot。

**从别的密码管理器导入（桌面端）**：先从 1Password、Chrome/Edge、Safari/Apple 密码、Firefox、Bitwarden 或 LastPass 导出 CSV，然后 **Settings → Vault → New item → Import from CSV…**，点 **Choose CSV file** 选择文件（小于 5 MB，只在本机读取不上传），检查列表后点导入按钮。导出的 CSV 是明文密码，**导入完立刻删掉**。

### 在对话里临时提供：Secure Form

Bot 需要只有你能提供的信息时，会在对话里弹出 **Secure Form**，并写明会填到哪个网站（如 “Never shown to your Bot. Filled directly to example.com.”）。你填的内容直接进网页，Bot 看不到。

- 勾选 **Securely save to Bot's vault**：存进 Vault，下次自动用。
- 不勾：只在这个对话里用，过后自动失效。
- 没有这个勾选框的表单，会直接存入 Vault。

填好后显示 **Filled into the page. Secret values were never shown to your Bot.**

### API 密钥等其他秘密

Bot 要 API key 时，会出现**安全密钥卡**：输入框是遮挡的，点 **Save securely** 后显示 **Saved**。值不会写进对话，也不会给模型看。保存后的值是「只写」的——之后看不到原值，Vault 里的密码一直隐藏、卡片只显示后四位；输入框空着不代表已被删除。

::: warning 三条红线
不要在普通聊天、Shell 命令或电脑上的文件里粘贴密码、一次性验证码或 API key；用 **Teach a task** 演示时也不要输入密码。
:::

### 表单搞不定时：你来接手

遇到单点登录、通行密钥（passkey）、验证码、另一台设备上的确认、二维码或银行卡验证时，Bot 会把电脑交给你：

1. 点请求上的 **Take over**，或打开电脑点 **Take control**。
2. 只完成这一步敏感操作。
3. 点 **I'm done**，再告诉 Bot 继续。

登录后的会话会留在云端电脑上，你的所有 Bot 后续都能用。如果用 YubiKey 等硬件密钥，可在 **Settings → General → Security key** 打开 **Use hardware security keys**（macOS 和 Windows 默认开启，Linux 暂不支持），每次使用都会先问你。

## 6. 付款：想每次都亲自批，就别存卡

存在 Vault 里的卡**结账时会自动填，不会每次问你**，也没有设置能改成每次审批。想每笔都自己确认：

- Bot 结账时用 Secure Form 要卡，**不要勾** **Securely save to Bot's vault**；
- 已经存过的卡，去 **Settings → Vault** 选中后点 **Remove**。

Bot 通过订单卡买东西时，要你点 **Pay** 才会付款；没存卡时，它会请你在对话里批准确切的总金额。**Settings → Vault** 还可以连接 Link、X Money、Shop Pay 等钱包，并设置 **Default payment method**。

## 7. 隐私与访问控制

**本地电脑权限**：云端电脑和你面前的 Mac/Windows 是两回事。在 **Settings → Computer → Your computer** 的 **Execution on this computer** 里选 **Ask every time**（默认）、**Always allow** 或 **Never allow**。除非 Bot 确实要处理你本地的文件，建议选 **Never allow**。

**所有 Bot 共用一台云端电脑**：文件、浏览器登录状态、命令行凭证在你所有 Bot 之间互通，所以不要把「分成不同 Bot」当作安全隔离。用完的服务记得退出登录，敏感临时文件做完就删。

**分享 Bot 不会分享你的电脑和登录**，但也不要在要分享的 Bot 里放秘密、客户数据或内部网址。

**账号数据设置**：Grok Bot 使用 Grok Build 账号的认证和数据设置，需要开启数据存储，不支持 Legacy Privacy Mode；是否用于训练跟随你的账号隐私设置。具体条款以官方 [privacy policy](https://cursor.com/privacy) 和 [security information](https://cursor.com/security) 为准。

**不再需要某个项目或登录时，按顺序清理：**

1. 暂停或删除相关 routine。
2. 在共享电脑上退出相关网站。
3. 卸载连接器，并在源服务里撤销授权。
4. 删除 `/workspace` 里的敏感项目文件。
5. 隐藏或删除不再需要的 Bot（删除 Bot 不会删除共享电脑上的文件和浏览器会话）。
6. 需要删除账号时，走账号设置里的流程。

::: tip 最小权限原则
只连工作流需要的工具；从只读任务和草稿开始；发送、发布、购买、删除、改生产始终放在审批之后；定期检查已安装的连接器和正在运行的 routine。
:::

更多细节见官方文档：[Approvals, security, and privacy](https://docs.grok.com/grok-bot/approvals-security-and-privacy)、[Vault](https://docs.grok.com/grok-bot/vault)
