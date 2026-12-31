---
title: Download, Install and Sign In
---

# Download, Install and Sign In

After this page you'll have WorkBuddy installed on Windows, Mac, UOS or Kylin, signed in, and kept up to date.

## Check your system first

| System | Requirement |
| --- | --- |
| Windows | Windows 10 or later, x64; Windows 7/8/8.1 not supported; ARM64 devices depend on the current release notes |
| macOS | macOS 12 (Monterey) or later |
| UnionTech UOS | UOS desktop OS, x86_64 (amd64) or ARM64 |
| Kylin | Kylin desktop OS V10, x86_64 (amd64) or ARM64 |

::: warning Note
WorkBuddy won't start on systems that don't meet these requirements.
:::

## 1. Windows: download and install

1. Open the WorkBuddy website ([workbuddy.cn](https://www.workbuddy.cn)), click **立即下载** (Download now), and choose Windows.

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/download-page.DZ4QT3Pt.png | Download page: click Download now and choose your system -->

2. When the download finishes, double-click the installer to start it.
3. Tick **我同意此协议** (I accept the agreement) and click **下一步** (Next).
4. Choose the install location (the default is fine) and click Next.
5. Confirm the Start menu folder and click Next.
6. Ticking **创建桌面快捷方式** (Create a desktop shortcut) is recommended; click Next.
7. Check the settings and click **安装** (Install); when it's done, click **完成** (Finish) to close the wizard.

## 2. Mac: download and install

1. On the website click Download now and choose Mac. Pick the package for your chip:
   - Apple M-series chip: `Mac ARM64`;
   - Intel chip: `Mac X64`.

   Not sure which chip you have? Click the Apple icon in the top-left corner > **关于本机** (About This Mac). If the website can't detect your device it offers `Mac X64` by default, which runs on M-series chips through Rosetta; the ARM64 package doesn't run on Intel Macs.
2. Allow the download in the browser prompt and wait for it to finish.
3. Double-click the downloaded `.dmg` file to open the install window.
4. Drag the **WorkBuddy** icon into the **Applications** folder and wait for the copy to finish.

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-16.BJhX4n6I.png | Drag the WorkBuddy icon into the Applications folder -->

5. Eject the mounted WorkBuddy disk image; delete the `.dmg` if you no longer need it.
6. Open WorkBuddy from **启动台** (Launchpad), or search for it with `Command + Space`.

::: warning Note
Always drag it into Applications before launching. If you run it straight from the disk image, WorkBuddy runs on a read-only image and can't update itself later.
:::

## 3. UOS / Kylin: install from the store

Both systems install from their built-in store; no website download needed.

1. Open the store: on UOS open **应用商店** (App Store); on Kylin click the **软件商店** (Software Store) icon in the taskbar.
2. Type `WorkBuddy` in the search box at the top and open the WorkBuddy details page.
3. Click **安装** (Install).
4. When it's done the button changes to **打开** (Open); click it to launch.

## 4. Sign in

Signing in works the same on every system:

1. Launch WorkBuddy and click **登录** (Sign in). Your browser opens the sign-in page on the WorkBuddy website.
2. In the sign-in dialog, tick the 《用户服务协议》 (User Service Agreement) and 《隐私政策》 (Privacy Policy).
3. Sign in with **微信扫码** (scan with WeChat), or use **手机号、邮箱、SSO** (phone number, email, SSO). Everything happens on the same page, no redirects.

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/login-wechat-qr.Ci-o675k.png | Tick the agreements on the sign-in page, then scan with WeChat -->

4. Once the page says you're signed in, go back to the app and start working.

::: tip Changing the interface language
Click the **头像** (avatar) in the bottom-left corner > **设置** (Settings) > **通用** (General) > **语言** (Language).
:::

If the browser doesn't open after clicking Sign in, sign-in fails, or the app stops responding, see [FAQ and Error Codes](./14-faq).

## 5. Update to the latest version

Click the avatar in the bottom-left corner > **检查更新** (Check for updates):

- Already up to date: nothing to do.
- New version available: Windows and Mac download and install it automatically; UOS sends you to the App Store and Kylin to the Software Store to update.

::: tip Mac update check fails?
If the update check fails, or you see a message at startup that it can't update automatically, WorkBuddy is running straight from the disk image. Click **移动到应用程序** (Move to Applications) in the message, or drag WorkBuddy into the Applications folder yourself, then relaunch it from Applications.
:::

Once it's installed, go to [Start Your First Task](./03-first-task).

More details in the official docs (Chinese): [Windows 系统安装指南](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Installation-Win-Guide)
