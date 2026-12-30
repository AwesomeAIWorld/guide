---
title: 手机端：随时跟进智能体
---

# 手机端：随时跟进智能体

Orca 手机端（iOS / Android）是桌面 Orca 的遥控器：配对之后，你可以在手机上看每个智能体的进度、读对话、回一句 `continue`，还能处理 bot 的审批请求。智能体本身仍然跑在你的电脑上，手机只是一个窗口。

::: tip 测试版
手机端目前是 Beta。部分功能需要手机 App 和桌面 Orca 都更新到较新版本。
:::

## 1. 下载安装

- **iPhone / iPad**：[App Store 下载](https://apps.apple.com/us/app/orca-ide/id6766130217)
- **Android**：[Google Play 下载](https://play.google.com/store/apps/details?id=dev.orca.app)，最省事，也方便自动更新。

如果你的手机用不了 Google Play，可以直接装 APK：

1. 用 Chrome 等完整浏览器打开 [Android APK 下载链接](https://orca.dev/download/android)。如果是在 Discord、GitHub 等 App 里点开的，先选 **Open in browser**。
2. 下载完成后，在浏览器的 **Downloads** 或手机 **Files → Downloads** 里点 `app-release.apk`。
3. 按系统提示安装。如果要求允许「安装未知应用」，只给浏览器或文件 App 授权，装完再关掉。

::: tip 三星手机装不上？
如果提示 **Auto Blocker** 阻止了安装：打开 **Settings → Security and privacy → Auto Blocker**，临时关闭，装好 Orca 后再打开。不要关闭 Play Protect。
:::

::: warning 旧版 Android App
如果装过旧版 Android App，新版 `dev.orca.app` 需要单独安装，不能原地升级。
:::

## 2. 与桌面配对

1. 在桌面 Orca 的账号 / 状态菜单里打开配对流程，Orca 会显示一个配对码。
2. 在手机 App 里点 **Pair**，粘贴配对码（也可以从桌面直接点深链接跳到手机的配对页）。
3. 选择连接方式：
   - **Orca Relay**（推荐）：走手机流量或任意 Wi-Fi 都能连，需要桌面登录 Orca 账号。
   - **局域网 / Tailscale**：手机和电脑要在同一网络里，并填写地址（默认端口 `6768`）。
4. 配对成功后，手机会以电脑的机器名显示这台主机。

::: warning 配对码当密码对待
配对码只发给你要授权的那部手机。桌面界面生成的配对码 10 分钟后失效；怀疑泄露了就重新生成。配对后的手机能读工作区文件、往终端输入、控制智能体，记得给手机设好锁屏。
:::

几点补充：

- 关掉桌面 Orca 后，局域网直连会断开，重新打开桌面后手机会自动重连。
- 电脑从家里局域网换到 Tailscale 时，不用重新配对：在手机主机卡片上点 **⋯** → **Edit host**，改 **Address** 即可。
- 手机丢了：到每台已配对电脑的 Mobile 设置里，把这部手机从已配对设备列表中移除。只在手机上删主机不算撤销。
- 想配对一台远程 Orca 服务器：在桌面 **Settings** 的主机选择器里选中该服务器，打开 **Settings → Mobile**，选 **Relay** 或 **Local only**，生成二维码后在手机上点 **Pair**。

## 3. 在手机上看进度

- **Agents** 标签页：列出所有已连接电脑上的智能体，可以标为已读或从列表清除。
- **工作区列表**：每个 worktree 的智能体和状态一目了然：working（进行中）/ done（完成）/ waiting on input（等你输入）。多台电脑、远程服务器都汇总在一个视图里。
- **推送通知**：智能体完成时手机会收到通知，和桌面通知一致。
- **Activity**：查看事件，可只看未读。
- **Files** 和 **Source Control**：从会话侧边栏进入，可以浏览文件、预览、编辑文本文件，或者查看改动、暂存、提交，适合做些小收尾。

## 4. 在手机上回复智能体

1. 打开某个工作区的会话。支持的智能体可以用 **Chat UI**（聊天式记录）查看，也可以看原始终端。
2. 智能体在等你时，直接回一句 `continue`、`yes` 或任意文字；也可以附照片、文件，或点麦克风语音输入。
3. 在 Chat UI 的输入框里，可以用 `@` 引用工作区文件，用 `/` 调出该智能体的斜杠命令，点上方的模型标签切换模型。

设置默认视图：首次打开时 App 会问你用哪种视图，之后可以在 **Settings → Default agent view** 修改；只想改某个标签页，就长按它，选 **Switch to chat view** 或 **Switch to terminal view**。

终端里不好打的键（`Tab`、`Shift+Tab`、Ctrl、Alt 等）在键盘上方的辅助按键行里。

::: tip 断网也能先写
桌面暂时连不上时，聊天消息会先在手机上排队，重连后按顺序发出。草稿和附件在 App 重启后也会保留。
:::

## 5. 其他常用操作

- **Bots**：在 Home 打开 **Bots** 标签页，点某个 bot 进入聊天；**Needs you** 里集中了审批和访问请求。点 **New bot** 并选择电脑即可新建，bot 仍然跑在那台电脑上。详见 [Bots：配一个 AI 队友](./11-bots)。
- **新建工作区**：点 **New Workspace**，可从 GitHub、Linear、GitLab、分支或名称创建；连了多台电脑时会先让你选主机。
- **Quick Commands**：运行和桌面同步的常用终端命令或智能体提示词。
- **切换账号**：查看智能体账号的用量和限额，在手机上切换，桌面同步生效。

## 连不上怎么办

- **配对失败**：Relay 需要桌面已登录；局域网配对需要地址可达。配对码过期就重新生成。
- **提示 Authentication failed**：先点横幅上的 **Retry**；仍失败就从桌面 **Re-pair**，或在手机上 **Remove** 主机后重新配对。
- **提示 Update Orca Mobile / Update Orca on 某电脑**：哪边旧就更新哪边，然后刷新连接；还不行就删掉主机重新配对。
- **公司网络**：Relay 需要放行到 `login.onorca.dev`、`auth.onorca.dev`、`relay.onorca.dev`、`*.relay.onorca.dev` 的出站 443 端口（含 WebSocket）。

更多细节见官方文档：[Mobile companion](https://orca.dev/docs/mobile)
