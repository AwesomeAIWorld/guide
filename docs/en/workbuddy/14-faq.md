---
title: FAQ and Error Codes
---

# FAQ and Error Codes

After reading this, you can troubleshoot WorkBuddy's most common sign-in, display, remote connection, file reading, and error problems yourself, and know how to send feedback with logs.

## Do these two things first

**1. Run the diagnostic tool** (Windows and macOS desktop)

1. Click **帮助 → 诊断工具** (Help → Diagnostic Tool) at the top.
2. Click **开始检测** (Start Check). It checks network, system resources, security software, environment info, and crash logs one by one. Closing the dialog doesn't stop the check.
3. When done, click **导出报告** (Export Report) or **定位文件** (Locate File) at the bottom of the dialog to get the `.txt` report (already anonymized), and include it when giving feedback.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/self-check.zbT-hAIU.png | The Diagnostic Tool window from the Help menu -->

**2. Use the buttons on the error message**

When a task fails, the error message in the conversation comes with action buttons. The most used are **重试** (Retry), **切换模型** (Switch Model), **检查网络** (Check Network), **新建任务** (New Task), and **重新登录** (Sign In Again). Most problems ease after clicking Switch Model or retrying with a smaller task.

## Installation and sign-in

**Clicking WorkBuddy does nothing, or sign-in fails** — check these three causes in order:

1. **No default browser**: On Windows, set Chrome as the default browser under Default Apps in system settings, then choose **在浏览器中打开** (Open in Browser); or choose **复制链接** (Copy Link) and paste it into a browser yourself to finish signing in. On Mac, set the default browser to Chrome or Safari in "System Preferences" → "General", restart the app, and sign in again.
2. **No permission on the account folder**: In version 5.13.0 and later, sign-in credentials live in `.workbuddy/auth` under your home folder. Grant that folder to the current user, then quit and reopen WorkBuddy and sign in.

   On Mac, run in Terminal:

   ```
   sudo chown -R $(whoami) ~/.workbuddy
   ```

   On Windows, open PowerShell as administrator and run:

   ```
   $user = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
   $path = "$env:USERPROFILE\.workbuddy"
   takeown /F $path /R /D Y
   icacls $path /grant "${user}:(OI)(CI)F" /T
   ```

3. **Blocked by security software**: Temporarily quit Huorong, 360 Total Security, Tencent PC Manager, or Windows Security, then try again.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/%E7%99%BB%E5%BD%95%E5%A2%9E%E5%BC%BAwork.DWixAFfl.png | At sign-in you can choose Open in Browser or Copy Link -->

**Update says "检测到应用安装目录下存在用户项目目录" (user project folder detected in the install directory)**: Download the latest installer from the [WorkBuddy website](https://www.workbuddy.cn/#download-section) and install over the existing one.

**The original workspace disappeared after an upgrade or restart**: Find the big WorkBuddy folder at `C:\Users\用户名\workbuddy` (Windows; 用户名 = your username) or `/Users/用户名/WorkBuddy` (Mac), then open the folder named by date or your custom name from within WorkBuddy to recover it. Keep important files in a separate folder as well.

**Can't install on Windows 11 ARM 64**: The current version doesn't support that architecture yet.

**White screen, blank text, or garbled text on UOS or Kylin**: First quit WorkBuddy completely (close the window, then quit from the system tray), then try these in Terminal one at a time, in order:

```
/opt/apps/workbuddy/workbuddy --disable-gpu-rasterization
/opt/apps/workbuddy/workbuddy --disable-gpu
/opt/apps/workbuddy/workbuddy --disable-features=FontationsLinuxSystemFonts
```

Note which one works and always launch with it. Opening from the desktop icon won't include these flags. If your install path differs, replace the path in the command with the actual one.

## Remote connections via WeChat, QQ, Feishu, etc.

- **Connected, but no reply to messages**: First confirm the connection is still online; then switch models and test; if WeChat stays unresponsive for long, disconnect and reconnect.
- **WeChat QR scan fails on HarmonyOS 6**: Currently incompatible (HarmonyOS 4 works). Do the first scan with an Android phone, then switch back to WeChat on HarmonyOS.
- **Feishu says it can't check the link when configuring a Webhook**: Don't enter the same address repeatedly; recreate or re-enter the configuration once.
- **Asking it from your phone to upload a desktop file fails**: Instead, specify the file path explicitly on the computer side and run it.

For remote setup, see [Use WorkBuddy Remotely](./10-remote-assistant).

## Files and tasks

- **Can't read images, PDF, Excel, or Word**: Switch to a model that supports image or document input, or install a document-processing plugin or skill from the plugin or skills marketplace (see [Skills and Experts](./07-skills-experts)).
- **Generated file won't open**: State the output format explicitly in the task, such as Word, Excel, PDF, or Markdown.
- **Files missing after tidying the desktop**: Check the target folder and the Recycle Bin first. Back up important desktop files before running it next time.
- **Task is stuck**: Click the **停止任务** (Stop Task) button where you send tasks at the bottom right, switch models, and run it again.
- **Slow, garbled replies, or no response for a long time**: Make sure the network is stable, split compound tasks into smaller steps, and switch models if needed.
- **Can't find past conversations in the Assistant**: **助理** (Assistant) only shows tasks with recent conversations; other tasks are in the group list. When creating tasks on the computer, don't use the Assistant as a workspace.

## Moving to a new computer

Same account, new computer: sign in to the same account on both; keep the old computer on with WorkBuddy open and turn on "允许移动设备远程连接" (Allow remote connection from mobile devices) under 【设备连接】 (Device Connection). On the new computer go to "设置 → 数据与安全 → 电脑数据迁移" (Settings → Data & Security → Computer Data Migration), select the old computer, and click "全部导入" (Import All). Tasks, task groups, and scheduled tasks come over together.

::: warning Note
Custom skills aren't included. Zip each skill folder under `~/.workbuddy/skills/` on the old computer and upload it on the new computer's skills page via "添加技能 → 上传技能" (Add Skill → Upload Skill). Marketplace skills, experts, and plugins must be reinstalled. Imported scheduled tasks are paused by default; check paths and models, test with "立即运行" (Run Now), then enable them.
:::

## Common error codes

| Code | Meaning | What to do |
| --- | --- | --- |
| 1001, 14003 | Usually model-side status | Switch models and retry |
| 3002, 3003, 3007 | Network connection failed or timed out | On a company network, ask IT; on a home network, follow the website's troubleshooting steps; turn off the network proxy; for 3003, pause uploads/downloads or use a more stable network |
| 3008 | The model returned no usable answer | Retry later or switch models; report it if it keeps happening |
| 4100 | Custom model has no endpoint or API Key configured | Click **前往配置** (Go to Configure) on the message card to complete it; see [Permissions, Models and Memory](./06-settings) |
| 6003, 6004 | Rate limited | Switch models and retry |
| 11115 | Input too long | Shorten the input, or use a model with a larger context |
| 11133, 11134 | Usually model-side status | Start a new conversation or switch models and retry |

On 3002 or 3003, WorkBuddy first reconnects automatically and keeps what it has already generated; once the network is back it continues the original reply. If you don't want to wait, click the close button on the right of the notice.

Since 5.3.0, WorkBuddy has a built-in network proxy switch. If you're unsure about the options, choose **跟随系统** (Follow System).

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/setting-proxy.BeePFMya.png | Network proxy setting, with the Follow System option -->

## Sending feedback

1. Find the feedback entry in the **帮助** (Help) dropdown, or open **设置-帮助与反馈-意见反馈** (Settings - Help & Feedback - Feedback) from your avatar at the bottom right.
2. Describe the problem, upload screenshots, tick **上传日志** (Upload Logs), and click **提交** (Submit). You can also find the logs via the Help menu (**打开日志文件夹** on Mac, **打开日志目录** on Windows, both meaning Open Log Folder).
3. Include the error code or message title, OS version, network environment, and when it happened. If still unresolved, email workbuddy@tencent.com.

More details in the official docs (Chinese): [FAQ](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ), [Error Code Handling](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Error-Code)
