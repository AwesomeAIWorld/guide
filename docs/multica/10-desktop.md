---
title: 桌面端技巧：标签页、语音输入、托盘与更新
---

# 桌面端技巧：标签页、语音输入、托盘与更新

读完这篇，你能用好 Multica Desktop 的标签页和快捷键，打开语音输入，从菜单栏/托盘管理守护进程，清理磁盘空间，并掌握更新方式。

## 1. 用好标签页

Desktop 按工作区分别保存标签页：在工作区 A 开了三个 Issue，切到 B 看到的是 B 自己的标签页，切回 A 那三个还在。

- **新开标签页**：`⌘T`（`Ctrl+T`）。新标签页默认是一个新 Issue 草稿，每个标签页各自保存草稿（含附件），点 **Add title** 可以自己起标题。想连续建同项目、同状态、同负责人的 Issue，在 **…** 里打开 **Create another**。
- **想让新标签页打开 All issues**：到 **Settings → Preferences → Issues → New tabs open** 修改。
- **找回刚关的标签页**：`⇧⌘T`（`Ctrl+Shift+T`）。
- **新工作区窗口**：`⇧⌘N`（`Ctrl+Shift+N`）。
- **固定标签页**：固定后排在最左边、没有关闭按钮；要关闭先取消固定。从固定标签页打开别的页面会新开一个标签页。
- **切换标签页**：`⌘1`–`⌘8` 选第 1–8 个，`⌘9` 选最后一个（Windows/Linux 用 `Ctrl`）。

在应用里点击或粘贴本部署的 Multica 链接，会直接在标签页里打开，不会跳到浏览器。

::: tip 退出登录会清空标签页
退出登录会清掉本机保存的所有标签页，下一个登录的人看不到上一个账号留下的页面。
:::

## 2. 让外部链接自动在 Desktop 打开

从聊天软件等地方点开 Multica 的 Issue、对话、项目或文档链接时，如果你最近 30 天在同一系统上用过兼容版本的 Desktop，网页会自动把链接交给 Desktop 打开。

- **开关自动跳转**：在网页端 **Settings → Preferences** 切换 **Automatically open links in Desktop**。
- **手动打开**：任意 Issue、对话、项目、文档页的 **⋯** 菜单里都有 **Open in Desktop**。
- Safari、Firefox 和飞书等内置浏览器第一次会弹出 **Open in Desktop?** 卡片，点 **Open in Desktop** 确认后，之后就会自动跳转。

## 3. 打开语音输入

语音输入可以把说的话转成文字，用在对话、评论、回复和新建 Issue 的描述里。它**默认关闭**，只有 Desktop 有。

1. 打开 **Settings → Voice input**，开启 **Voice input**。
2. 下载你要用的语言的语音模型。下载需要联网，装好后转写在本机完成。
3. 系统询问时允许麦克风权限。同一页面可以选择和测试麦克风。
4. 用法（默认 **Tap or hold** 模式）：点麦克风开始、点对勾插入文字；或按住麦克风说话、松开插入。插入的文字留在编辑器里供你检查。在对话和评论里，录音条上的发送按钮或录音时按 `Enter` 会直接转写并发送，`Esc` 取消。
5. 想用快捷键：语音快捷键**默认未设置**，到 **Settings → Shortcuts** 里自己绑定。

录音不会上传去转写，录音和文字默认在本机保留 30 天。在 **Settings → Voice input → History** 里可以回放、复制、重新转写或删除，**Keep history** 可以改保留时长。

## 4. 从菜单栏/托盘管理守护进程

登录后 Desktop 会自动启动守护进程，不用另外敲命令。它用的是单独的配置（`~/.multica/profiles/desktop-<host>/`），不会动你在终端里用的默认配置。

- **macOS**：菜单栏里有守护进程图标。点开能看到正在执行的任务（点击可打开）、**Recent Runs**、新建 Issue 等快捷入口、守护进程日志和设置，以及启动/重启/停止。图标旁显示运行数默认关闭，可在 **Settings → Daemon** 打开。
- **Windows / Linux**：点托盘图标把 Multica 切到前台，右键打开菜单，能看到本机正在执行的运行和守护进程控制。

关闭 Desktop 时会先询问。默认守护进程会继续在后台干活；如果开启 **Auto-stop on quit**，退出会中断正在执行的运行。

::: tip 工具没被识别？
先确认这个工具在普通终端里能运行并且已登录，再在 Desktop 里重启守护进程。
:::

## 5. 清理磁盘空间

1. 打开 **Settings → Storage**，查看本机本地工作区占用和自动清理配额。
2. 点 **Free up space**，预览按清理规则会删掉什么。正在执行的运行会被跳过。
3. 想逐个处理，在 **Local workspaces** 里切换 **All** / **Cleanable**，可以在文件管理器中打开或单独删除。

::: warning 注意
过期目录里仍可能有未提交的改动或未推送的提交，确认清理前先保存好。
:::

## 6. 更新 Desktop

自动更新默认开启，新版本在后台下载。下载完后右下角弹出更新卡片：

- **Restart now**：立即重启更新；
- **Later**：先收起，更新入口会留在应用左侧栏底部，下次退出时自动安装；
- **See changelog**：查看更新内容。

在 **Settings → Updates** 里可以关闭自动检查、手动检查更新。Linux 只有 `.AppImage` 支持自动更新，`.deb` 和 `.rpm` 需要从[下载页](https://multica.ai/download)下载新包覆盖安装；自动更新失败时也可以这样做。Windows 退出时安装会弹出安装窗口，等它关掉再重新打开 Desktop。

## 7. 常用快捷键

| 操作 | macOS | Windows / Linux |
| --- | --- | --- |
| 查看全部快捷键 | `?` | `?` |
| 搜索 / 命令 | `⌘K` | `Ctrl+K` |
| 新建 Issue | `C` | `C` |
| 切换左侧栏 / 右侧栏 | `⌘B` / `⌘/` | `Ctrl+B` / `Ctrl+/` |
| 打开/关闭对话窗口 | `⌘J` | `Ctrl+J` |
| 在 Issue 内查找 | `⌘F` | `Ctrl+F` |
| 发送评论或消息 | `⌘↵` | `Ctrl+Enter` |
| 撤销上一次 Issue 修改（8 秒内） | `⌘Z` 或 `Z` | `Ctrl+Z` 或 `Z` |
| 后退 / 前进 | `⌘[` / `⌘]` | `Ctrl+[` / `Ctrl+]` |
| 打开设置 | `⌘,` | `Ctrl+,` |
| 关闭当前标签页 | `⌘W` | `Ctrl+W` |

在 Issue 上还可以直接按单键：`S` 改状态、`A` 指派、`P` 设优先级、`L` 改标签、`R` 回复。跳转页面先按 `G` 再按第二个键：`G` `I` 收件箱、`G` `T` Issues、`G` `P` 项目、`G` `C` 对话、`G` `A` 智能体。

想改快捷键：打开 **Settings → Shortcuts**，点击某个操作右侧的按键，出现 “Press keys” 后按下新组合。快捷键只保存在当前设备上。

更多细节见官方文档：[Desktop app](https://multica.ai/docs/desktop-app)、[Search, shortcuts, and preferences](https://multica.ai/docs/shortcuts)
