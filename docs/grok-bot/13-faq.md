---
title: 常见问题
---

# 常见问题

排查原则：先做最不伤数据的一步。大多数问题**完全退出再重开**就能解决（Mac 上要从菜单栏选 **Quit**，不是只关窗口）。Bot 的云端工作不会因为 App 断开而停止。

### Grok Bot 和 Grok App 是一回事吗？

不是。Grok（聊天 App）和 Grok Bot 是两个不同的 App。Grok App 里的付费墙或 **Weekly SuperGrok Limit** 跟 Grok Bot 无关；Grok Bot 用的是你的 Grok Build 账号登录，用量在 Grok Bot 的 **Settings → Usage & billing** 里看。

### 登录一直完成不了 / 反复跳回登录页

1. 浏览器认证期间保持 Grok Bot 开着，确认浏览器显示 Grok Build 登录成功。
2. App 没自动回到前台就手动切回去，在欢迎页再点 **Sign in**（已在 App 内则在 Settings 里用 **Sign in with Grok Build**）。
3. 还是循环：把桌面端更新到最新，退出登录再登录。
4. 清除浏览器里 `cursor.com` 和 `x.ai` 的缓存和 Cookie，用无痕窗口再登录。
5. 手机循环的话，先在桌面端登录。刚出现的错误可以等 30–60 分钟再试。

重装 App 通常没用。公司用 SSO 的，要走公司登录，不要换个人账号。

### Bot 没反应，是不是服务挂了？

1. 打开 [状态页](https://status.cursor.com) 看 **Grok Bot** 一行。
2. 有故障就等修复后重发消息，**不要** **Reset** 电脑或重装。
3. 没故障但提示 **Bot failed to respond** 或 **Model provider is overloaded**：稍等再发；还不行就完全退出重开。

### 云端电脑连不上

聊天记录和电脑分开存放，Bot、文件、登录信息在重连期间都是安全的。按顺序处理：

1. 显示 **Reconnecting** 或 **Couldn't reach Grok Bot's computer** 时，等一下再点 **Retry**，期间别 **Reset**。
2. 完全退出 Grok Bot 再打开。
3. 有更新就去 **Settings → Computer** 点 **Update Bot's computer**。
4. 还连不上，点 **Recover computer**。
5. 以上都试过才用 **Reset**。

如果聊天正常、电脑卡片显示 **Unreachable**，可能是 VPN 或公司防火墙拦了，换个网络试试。注意 **Recover** / **Reset** 会删掉已安装的软件包，`node_modules`、Python 虚拟环境之后要重装。

### 聊天记录或 Bot 不见了

通常没被删。先：

1. 完全退出重开。
2. 在另一台设备（包括手机）登录同一账号看看。
3. 打开侧边栏的 **Hidden Bots**（手机上是 **Show Hidden Bots**），用 **Show in sidebar** / **Unhide** 恢复。
4. 确认没登错账号。

不要用 **Recover** 或 **Reset** 来找。

### Bot 好像卡住了

1. 看侧边栏和对话里的状态。
2. 打开电脑画面，看它是不是停在某个页面上。
3. 找找有没有待回答的问题、审批、登录、验证码或密钥请求。
4. 方向不对就发一句纠正；要停就直接发 “Stop now”。

### 网站一直要求登录

1. 接管电脑，自己登录。
2. 完成两步验证或验证码。
3. 确认登录后的页面已加载，再交还控制权。
4. 告诉 Bot 从当前页面继续。

不要把密码或验证码贴到普通聊天里。指纹、Face ID、Windows Hello 和你设备上的 passkey 在 Bot 的电脑上都用不了。

### 插件装了却用不了

**Added** 只代表已安装，不代表已登录。

1. 从侧边栏打开 **Connect apps**，点标题旁的已连接数量，确认插件在列表里。
2. 打开该应用，点 **Authenticate**（手机上是 **Authorize**），在浏览器里用正确账号授权。
3. 回到 Grok Bot 重试任务。

状态是 **Needs auth** 或 **Disconnected** 就重新 **Authenticate**；**Disabled by team admin** 要找管理员；还不行就 **Remove** 后重新添加并登录。

### 审批过期了或一直要审批

你在场的聊天里的审批会一直等你；由 routine、触发器或其他 Bot 发起的审批约 30 分钟后显示 **Expired**，动作不会执行。处理办法：

1. 给跑 routine 的 Bot 打开 **Notifications**，及时收到提醒。
2. 对信得过的动作选 **Always allow**。
3. 过期后让 Bot 重新执行一次。

如果某个动作总要审批，去 **Settings → General → Bot** 的 **Custom rules** 看有没有匹配的 **Ask first** 规则（它优先于 **Allow automatically**）。

### routine 没有运行

打开这个 routine 检查：

1. 是否启用，而不是 **Paused**。
2. **When to run** 的时间和时区是否正确。
3. 所属 Bot 还在、所需插件仍已认证。
4. 查看最近的运行记录有没有报错。

测试 routine 要小心：测试运行可能真的执行对外动作，只用安全的输入。

### 提示用量用完了

Bot 不是坏了，是本周用量用完，每周会重置。想马上继续：加预付额度（The X Subscription）、开启按需用量（旧版 Grok Build 方案），或升级方案。想避免超额扣费，在 **Settings → Usage & billing → On-demand monthly limit** 设上限（运行中的任务可能略微超出）。

### 团队 Bot 找不到或打不开

- 没有 **Browse Team Bots**：团队 Bot 需要 Team 或 Enterprise 方案，请管理员把你加进团队，或更新 App。
- **Bot Not Found** / **No Access to This Bot**：请所有者或 Manager 分享给你。
- **This Bot's owner has reached their usage limit**：费用记在所有者账上，请对方检查方案。
- Slack 里一直要你关联账号：在 **Settings** > **General** > **Team Bots** 取消关联，再用 Bot 所在团队的账号重新 **Connect**。

### 怎么联系客服

桌面端：账号菜单 → **Support → Send Feedback**，问题在当前对话时勾选 **Include current conversation ID**。手机端：**Settings** → **Send Feedback**。也可以用 [Contact support 表单](https://grok.com/help?contact=1)。附上账号邮箱、版本和平台、错误原文或截图、request ID、已经试过的步骤；**不要**附密码、验证码或密钥。

更多细节见官方文档：[Troubleshooting](https://docs.grok.com/grok-bot/troubleshooting)、[FAQ](https://docs.grok.com/grok-bot/faq)
