---
title: 文件、成果与 Pages
---

# 文件、成果与 Pages

给 Bot 材料，再让它交回一份你能检查、修改、转交的成果。需要反复查看或分享的结果，就让它做成一个 Page。

## 1. 上传材料

点输入框的附件按钮，或直接把文件拖进输入框；图片和链接可以直接粘贴。

常见可用格式：图片、音频、视频；PDF 和纯文本；Word、Excel、PowerPoint；CSV、JSON、YAML、源代码；HTML 和邮件文件；Jupyter notebook。

桌面端的上限：

| 项目 | 上限 |
| --- | --- |
| 每条消息附件数 | 20 个 |
| 图片 | 单张 25 MB，每条消息合计 200 MB |
| 文档、音频等其他文件 | 单个 250 MB |
| 视频 | 单个 1 GB |

超限的文件会被提示过大并排除在外，剩下的分到另一条消息发。加密、损坏或格式冷门的文件可能读不出来，可以先导出成 PDF、CSV、纯文本或图片。

在手机上，也可以从其他 App 用系统分享面板选 **Grok Bot**，在 **To:** 里选一个 Bot，可选 **Add a note**，然后点 **Send**。

::: tip 说清每个附件的用途
例如：“PDF 是已签署的政策，表格是本月交易。按政策核对表格，每条例外注明条款，返回新表格和简短总结，不要修改原文件。”
:::

**分享链接**：Bot 能从它的电脑或已连接的应用访问的页面，直接贴链接即可。私有页面需要在 Bot 的电脑上登录，或连接对应应用（见 [连接应用与使用云端电脑](./06-apps-and-computer)）。

**和网盘/邮箱互传**：连接了 Google Drive、OneDrive、SharePoint、Gmail 或 Outlook 后，Bot 可以把文件存进这些账户、附到邮件草稿里，也能把网盘文件或邮件附件拿到自己电脑上处理（Google Docs/Sheets/Slides/Drawings 会变成 `.docx`、`.xlsx`、`.pptx`、`.png`）。记得告诉它存到哪里。存到 Google Drive 总是新建文件；OneDrive 和 SharePoint 遇到同名文件会拒绝，除非你明确让它覆盖。

## 2. 要一份可检查的成果

派活时说清交付物和验收标准，比如：

- 带标题和来源链接的文档
- 列和公式都定义好的表格
- 带演讲者备注的幻灯片
- 装着截图和日志的文件夹
- 一封还没发送的草稿
- 一句结论加后面的证据

重要的工作，可以让 Bot 分开列出：从来源查到的事实、假设或推断、已完成的操作、等待批准的操作、尚未解决的问题。

## 3. 查看和修改交付物

文件、图片、链接、工具结果会以卡片形式出现在对话里，点开即可预览，然后可以保存文件、打开来源链接，或继续给反馈。

让 Bot **在原文件上修改**，而不是另起一份：

> 更新你刚做的报告。给前两条论断加上来源链接，把最后那张表换成 CSV 附件。

**找以前的成果：Library**。点对话顶部的 Bot 名字（**View conversation details**），打开 **Library** 标签。里面按 **Today**、**This week**、**Older** 列出这个 Bot 做的页面、文件、应用，以及它发过的图片、视频和链接（你自己上传的不在其中）。

- 行上的 **More actions**（三个点）→ **Pin** 可置顶，**Unpin** 取消。
- 桌面端可按类型筛选：**Pages**、**Media**、**Links**、**Files**、**Apps**、**Pinned**，**All** 恢复全部。
- 手机上：点 Bot 名字打开资料页 → **Library**。

**图片和视频**：Bot 只在你要求时才生成。桌面端点图片可全屏查看，右键可 **Copy image** / **Save image…**，视频可 **Save video…**；手机上长按图片有 **Copy Image** 和 **Save to Photos**。图表、表格类内容不要用生成图片，应该要一个 Page。

## 4. Page 是什么

Page 是 Bot 把成果做成的可阅读、可使用、可分享的页面，比如报告、看板、追踪表。聊天回答会被刷走，Page 会一直留在 Bot 的 Library 里，Bot 始终编辑同一个页面，所以发出去的链接一直有效。

Page 里可以有：文字、表格、图表（可要求用你的品牌色）；Bot 生成或存成文件的图片（外链图片不显示）；不改变内容、只切换视图的筛选、标签页和开关；运行 routine 或在已连接应用里执行一个操作的按钮；打开时从已连接应用读取的实时数字。

适合用 Page 的情况：你会回来看、或要分享给别人。快速问答留在聊天里就行。写需求时说清**页面给谁看、要支持什么决策**，Bot 会把答案放在最前面。

## 5. 做一个页面并分享

### 第一步：在对话里提需求

说清用途和内容，例如：

> Build a dashboard of signups, trials, and conversions for the last 30 days.

> Make a page that compares the three quotes in this thread, with a table and a short recommendation.

Bot 会把页面以卡片形式发到对话里，点开即可查看。桌面端打开页面时聊天框浮在上面，可以边看边聊；页面更新后，旧卡片会显示 **Updated below**。

### 第二步：修改页面

- 直接让做这个页面的 Bot 改：桌面端在页面上的聊天框里输入，手机上在对话里说。
- 改名（桌面端）：点页面标题，输入新名字，按 Enter。
- **局部批注**（桌面端）：
  1. 点页面顶部的 **Comment** 按钮，或按 `Cmd/Ctrl+Shift+C`。
  2. 点要改的图表、表格或标题，或选中几个字再点 **Comment**。
  3. 写下要改什么，按 Enter。可以连续加多条批注。
  4. 发出下一条消息，批注随之发送，Bot 只改你选中的部分。
  5. 结束时点 **Done commenting** 或再按一次快捷键。

### 第三步：让它保持最新（可选）

让 Bot 配一个 routine，例如“Refresh this dashboard every weekday at 8:00 AM.”。也可以让它加按钮：“Add a button that runs the weekly pipeline routine.”。只有页面所有者能用按钮，且每次点击都会弹出确认，选 **Run** 或 **Cancel**；群聊里按钮不可用。

### 第四步：分享

新页面默认只有你能看，也只有所有者能改分享范围。

1. 打开页面，点顶部的 **Share**（手机上点分享按钮）。
2. 选择谁能打开：

| 选项 | 谁能打开 |
| --- | --- |
| **People you invite** | 你和你添加的队友/群组（只读）。个人账户下显示为 **Private to you** |
| **Everyone at** 你的团队 / **Your team** | 团队所有成员，需登录 |
| **Everyone in your organization** | 组织内所有人，需登录（部分团队才有） |
| **Anyone with the link** | 任何人，无需登录 |

3. 点 **Copy link**（手机上点 **Share** 调出系统分享面板）。

分享后页面会有一个 `pages.grok.bot` 上的地址。

::: warning 注意
只有 **Anyone with the link** 不需要登录就能打开，页面里有任何隐私内容都不要选它。分享时选能满足需要的最小范围。
:::

### 另存为 PDF

1. 桌面端打开页面，点 **Share**。
2. 点 **Copy link** 旁边的箭头按钮 **Open in browser**。
3. 在浏览器页面顶部点 **Download PDF**，在打印对话框里选 **Save as PDF**。

### 查找或删除页面

- 查找：桌面端按 `Cmd/Ctrl+K` 输入标题，或去 Bot 的 Library。所有已分享页面可在 [dashboard](https://grok.com/dashboard/shared-resources) 的 **Grok Bot Pages** 里统一管理分享范围。
- 删除：桌面端 Library 里页面行的 **More actions** → **Delete…** → **Delete page**。删除后所有人都无法访问，链接失效。

更多细节见官方文档：[Make and share a page](https://docs.grok.com/grok-bot/make-and-share-a-page)
