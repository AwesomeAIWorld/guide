---
title: 下载安装与登录
---

# 下载安装与登录

读完这篇，你能在 Windows、Mac、统信 UOS 或银河麒麟上装好 WorkBuddy，登录账号并保持最新版本。

## 先看系统是否满足

| 系统 | 要求 |
| --- | --- |
| Windows | Windows 10 及以上，支持 x64；不支持 Windows 7/8/8.1；ARM64 设备以当前版本说明为准 |
| macOS | macOS 12（Monterey）及以上 |
| 统信 UOS | 统信 UOS 桌面操作系统，x86_64（amd64）或 ARM64 |
| 银河麒麟 | 银河麒麟桌面操作系统 V10，x86_64（amd64）或 ARM64 |

::: warning 注意
不满足要求的系统无法启动 WorkBuddy。
:::

## 1. Windows：下载并安装

1. 打开 WorkBuddy 官网（[workbuddy.cn](https://www.workbuddy.cn)），点击 **立即下载**，选择 Windows。

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/download-page.DZ4QT3Pt.png | 官网下载页，点击立即下载并选择系统 -->

2. 下载完成后双击安装包，启动安装程序。
3. 勾选 **我同意此协议**，点击 **下一步**。
4. 选择安装路径（默认即可），点击 **下一步**。
5. 确认开始菜单文件夹，点击 **下一步**。
6. 建议勾选 **创建桌面快捷方式**，点击 **下一步**。
7. 确认配置，点击 **安装**；完成后点击 **完成** 退出向导。

## 2. Mac：下载并安装

1. 在官网点击 **立即下载**，选择 Mac。按芯片选包：
   - M 系列芯片选 `Mac ARM64`；
   - Intel 芯片选 `Mac X64`。

   不确定芯片？点屏幕左上角苹果图标 > **关于本机** 查看。官网识别不出设备时默认给 `Mac X64`，它能通过 Rosetta 在 M 系列芯片上运行，反过来 ARM64 包不能在 Intel Mac 上运行。
2. 在浏览器弹窗里允许下载，等待下载完成。
3. 双击下载好的 `.dmg` 文件，打开安装窗口。
4. 把 **WorkBuddy** 图标拖进 **Applications** 文件夹，等待拷贝完成。

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-16.BJhX4n6I.png | 把 WorkBuddy 图标拖入 Applications 文件夹 -->

5. 推出已挂载的 WorkBuddy 磁盘映像；`.dmg` 不再需要可以删掉。
6. 从 **启动台**，或按 `Command + 空格` 搜索，打开 WorkBuddy。

::: warning 注意
一定要先拖进 **应用程序** 文件夹再启动。如果直接在磁盘映像里双击运行，WorkBuddy 跑在只读的磁盘映像上，之后无法自动更新。
:::

## 3. 统信 UOS / 银河麒麟：从商店安装

这两个系统都从系统自带的商店安装，不用去官网下载。

1. 打开商店：统信 UOS 打开 **应用商店**；银河麒麟点击任务栏中的 **软件商店** 图标。
2. 在顶部搜索框输入 `WorkBuddy`，进入 WorkBuddy 详情页。
3. 点击 **安装**。
4. 安装完成后按钮变为 **打开**，点击 **打开** 即可启动。

## 4. 登录

各系统的登录步骤相同：

1. 启动 WorkBuddy，点击 **登录**。浏览器会自动打开 WorkBuddy 官网的登录页。
2. 在登录弹窗里勾选《用户服务协议》与《隐私政策》。
3. 用 **微信扫码** 登录；也可以用 **手机号、邮箱、SSO** 等方式。登录在当前页面完成，不用跳转。

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/login-wechat-qr.Ci-o675k.png | 登录页勾选协议后微信扫码登录 -->

4. 页面显示登录成功后，回到客户端就能开始用了。

::: tip 切换界面语言
点击左下角 **头像** > **设置** > **通用** > **语言**。
:::

如果点击登录后浏览器打不开、登录失败或客户端没反应，见 [常见问题与错误码](./14-faq)。

## 5. 更新到最新版

点击左下角 **头像** > **检查更新**：

- 已是最新版本：无需操作。
- 有新版本：Windows 和 Mac 会自动下载并完成升级；统信 UOS 会引导你去 **应用商店** 更新，银河麒麟会引导你去 **软件商店** 更新。

::: tip Mac 检查更新失败？
如果检查更新失败，或启动时提示无法自动更新，说明 WorkBuddy 是直接从磁盘映像运行的。点提示里的 **移动到应用程序** 一键移动，或手动把 WorkBuddy 拖进「应用程序」文件夹，然后从「应用程序」重新启动即可。
:::

装好之后，去 [开启第一个任务](./03-first-task)。

更多细节见官方文档：[Windows 系统安装指南](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Installation-Win-Guide)
