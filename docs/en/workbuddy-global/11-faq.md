---
title: FAQ and Error Codes
---

# FAQ and Error Codes

After reading this, you can read WorkBuddy AI's error messages, act on each error code, fix common sign-in, file, and stuck-task problems, and send feedback that gets your issue solved faster.

## 1. Three Things to Do When an Error Appears

1. **Read the message itself**: An error message may include a title, a short explanation, an error code, and action buttons (such as **Retry**, **Switch model**, **Check network**, **New task**, **Sign in again**, **Configure model**, **Send feedback**). Available actions and wording vary by version and interface language; use what your app shows.
2. **Try the smallest fix first**: Retry, switch models, or split the task before digging deeper.
3. **Keep evidence**: Note the error code, a screenshot, the time, and your network environment for feedback.

## 2. Error Code Quick Reference

| Code | What it may mean | What to do |
| --- | --- | --- |
| `1001` | Often related to the model service's state | Use **Retry**; if it still fails, try again later |
| `3002` | The network connection failed | Follow "Network troubleshooting" below; if the message says the task will resume automatically, check whether it continues once the connection recovers |
| `3003` | The network connection timed out | Follow "Network troubleshooting"; pause large uploads or downloads and use a stable connection, or try another model |
| `3007` | Often related to the network environment | Follow "Network troubleshooting", then retry if available |
| `3008` | The model returned no usable response or action instructions | Try again later, or switch models |
| `4100` | Required settings for the selected custom model are incomplete (such as the API address or API key) | Go to **Avatar > System Settings > Models**, complete the required fields, save, and use **Test Connection** |
| `6003`, `6004` | Requests are being rate limited | Switch to another available model, or try again later |
| `11115` | The input is too long | Shorten it, split it, or choose a model with a larger context |
| `11133` | Often related to the model service's state | Start a new task, or switch models and try again |
| `11134`, `14003` | Often related to the model service's state | Switch models and try again, or retry / try later |

Send feedback if a problem continues. A code alone may not identify the exact cause. For `4100`, requirements depend on the service; for example, the local Ollama preset does not require an API key. See [Models and Settings](./06-settings).

::: warning Note
Keep your API key private. Enter it only in model settings, and never include it in feedback or screenshots.
:::

### Network Troubleshooting

1. Check whether other websites or online services work on the same computer.
2. On a work or school network, ask your IT team to check the connection and any required proxy settings.
3. On a personal network, check the connection and, if possible, try another stable network. For a timeout, pause large downloads or uploads first.
4. If you use a proxy, check that its settings match your network requirements.
5. Use **Check network** if your app offers it. Once the connection works, follow the task's message or use **Retry**. If the banner says the task will resume automatically, wait and check before retrying manually.

## 3. Installation and Sign-In

**Nothing happens when you click WorkBuddy, or you can't sign in**: check these common causes one by one.

1. **No default browser is set.** Sign-in opens in your browser. If the browser doesn't open automatically, the sign-in screen lets you copy the login link into your browser or retry signing in.

![Sign-in screen: copy the login link or retry sign-in when the browser doesn't open](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/3f9c0d57b7e011f1a120525400a31896.CQOJc9OT.png)

2. **No permission on the account folder.** Check whether the directory owner is the current user (confirm with `whoami`). If not, authorize it, then quit WorkBuddy, reopen it, and sign in again.

```bash
# Mac: check (Terminal)
ls -la ~/Library/Application\ Support/CodeBuddyExtension/
# Mac: authorize
sudo chown -R $(whoami) ~/Library/Application\ Support/CodeBuddyExtension
```

```powershell
# Windows: check (PowerShell); Owner and Access should include the current user
Get-Acl "$env:APPDATA\CodeBuddyExtension" | Format-List
# Windows: authorize (run PowerShell as administrator)
$user = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$path = "$env:APPDATA\CodeBuddyExtension"
takeown /F $path /R /D Y
icacls $path /grant "${user}:(OI)(CI)F" /T
```

3. **Blocked by security software.** Software such as Huorong, 360 Total Security, Tencent PC Manager, or Windows Security may block WorkBuddy by mistake. Add WorkBuddy to its allowlist (or ask your IT admin), then try again.

**Can't install on Windows 11 Arm64**: The current version does not support this architecture. Use a supported device or wait for a later version.

**Can't find your workspace after an upgrade or a next-day restart**: Open `C:/Users/Username/WorkBuddy` (Windows) or `/Users/Username/WorkBuddy` (Mac), then open the folder named with a date or your custom name in WorkBuddy to restore your history. Keep important files in a separate directory as well.

**"User Project Directory Detected in the Application Installation Directory" during an update**: Updating or reinstalling clears the installation directory.

1. Right-click the WorkBuddy icon and select **Open file location** (usually `C:\Users\{Username}\AppData\Local\Programs\WorkBuddy` on Windows, `/Applications/WorkBuddy.app` on macOS).
2. Keep only the system folders `bin`, `locales`, `resources`, and `tools`; move out folders created by conversations and any personal files.
3. Restart the client and choose **WorkBuddy > Check for Updates**.

## 4. Stuck, Slow, or Garbled Tasks

- **Stuck without response**: Click **Stop Task** in the task sending area → switch to another model → re-run the task.
- **Garbled text, random output, or long silence**: Usually model exceptions, excessive load, or network instability. Switch models first, then split complex tasks into smaller steps.
- **Very slow**: Check that the network is stable, avoid oversized compound tasks, and switch models or split the work into independent tasks if needed.

## 5. Files

- **Can't read images, PDF, Excel, or Word**: Usually the current model doesn't support the file type, or the relevant skill isn't installed. Switch to a model with image or document input, or install document-processing skills from the marketplace, and describe your request step by step.
- **Generated files won't open**: State the file format when you assign the task, such as Word, Excel, PDF, or Markdown.
- **Files missing after a desktop cleanup**: Check the target folder and the Recycle Bin first. Back up important desktop files before running such tasks.

## 6. Remote Bots and Feature Limits

- **Connected, but the bot doesn't reply or disconnects**: Check that the connection is still online, then switch models and test again. If it worked at first and failed later, note the time and platform before sending feedback. For platform-specific fixes, see [Remote Control](./10-remote-control).
- **Custom models**: Supported; see [Models and Settings](./06-settings).
- **The Assistant's default folder can't be changed**: The Assistant is designed specifically for remote tasks and doesn't support changing it.
- **Cloud deployment or server installation**: Server-side capabilities are still being improved; official support is subject to future releases.

## 7. Send Feedback

1. Click your avatar in the lower-left corner and select **Help and Feedback** to open the **Feedback** window (or go to **Avatar > System Settings > About > Submit Feedback**).
2. Describe the issue, add screenshots as needed (up to 6, each no larger than 10 MB), choose whether to upload logs, and click **Submit**.

![Feedback window: description, image upload, and the upload logs option](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/4003226bb74911f19a0f52540073fd3b.BkiJHtFO.png)

Include: the error code and full message, the time and your time zone, your WorkBuddy AI version (**Avatar > System Settings > About > Current Version**), operating system, network type, steps to reproduce, and what you've already tried. For remote use from your phone, also name the messaging channel and the computer environment.

If in-app feedback is unavailable, email `workbuddy_ai@tencent.com`. The response time is currently within 7 business days; if the issue severely affects your work, mark "Urgent" in the subject and describe the impact.

::: warning Note
Logs may contain conversation records and device information. Mask passwords, keys, and personal information in screenshots, and never send passwords, API keys, or access tokens. Clear the log option if you don't want to upload logs.
:::

More details in the official docs: [FAQ](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ), [Error messages and troubleshooting](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Error-Code), [Help and Feedback](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Help-and-Feedback)
