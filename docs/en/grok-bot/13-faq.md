---
title: FAQ
---

# FAQ

Troubleshooting principle: start with the step least likely to harm your data. Most problems are solved by **fully quitting and reopening** (on a Mac, choose **Quit** from the menu bar; don't just close the window). The Bot's cloud work doesn't stop when the app disconnects.

### Are Grok Bot and the Grok app the same thing?

No. Grok (the chat app) and Grok Bot are two different apps. A paywall or **Weekly SuperGrok Limit** in the Grok app has nothing to do with Grok Bot; Grok Bot signs in with your Grok Build account, and you check usage in Grok Bot under **Settings → Usage & billing**.

### Sign-in never finishes / keeps bouncing back to the sign-in page

1. Keep Grok Bot open during browser authentication, and confirm the browser shows a successful Grok Build sign-in.
2. If the app doesn't come to the foreground automatically, switch back manually and click **Sign in** again on the welcome page (if you're already inside the app, use **Sign in with Grok Build** in Settings).
3. Still looping: update the desktop app to the latest version, then sign out and sign in again.
4. Clear the cache and cookies for `cursor.com` and `x.ai` in your browser, and sign in again in a private window.
5. If it loops on mobile, sign in on desktop first. For a newly appearing error, wait 30–60 minutes and try again.

Reinstalling the app usually doesn't help. If your company uses SSO, go through the company sign-in; don't switch to a personal account.

### The Bot isn't responding. Is the service down?

1. Open the [status page](https://status.cursor.com) and check the **Grok Bot** row.
2. If there's an outage, wait for the fix and resend your message. **Don't** **Reset** the computer or reinstall.
3. No outage but it says **Bot failed to respond** or **Model provider is overloaded**: wait a moment and resend; if that still fails, fully quit and reopen.

### Can't connect to the cloud computer

Chat history and the computer are stored separately, so your Bots, files, and sign-in info are safe while it reconnects. Work through these in order:

1. When it shows **Reconnecting** or **Couldn't reach Grok Bot's computer**, wait a bit and then click **Retry**; don't **Reset** in the meantime.
2. Fully quit Grok Bot and reopen it.
3. If there's an update, go to **Settings → Computer** and click **Update Bot's computer**.
4. If it still won't connect, click **Recover computer**.
5. Use **Reset** only after trying all of the above.

If chat works but the computer card shows **Unreachable**, a VPN or corporate firewall may be blocking it; try a different network. Note that **Recover** / **Reset** deletes installed packages, so you'll need to reinstall `node_modules` and Python virtual environments afterward.

### Chat history or a Bot disappeared

It usually hasn't been deleted. First:

1. Fully quit and reopen.
2. Sign in to the same account on another device (including your phone) and check.
3. Open **Hidden Bots** in the sidebar (on mobile, **Show Hidden Bots**) and restore with **Show in sidebar** / **Unhide**.
4. Make sure you aren't signed in to the wrong account.

Don't use **Recover** or **Reset** to look for it.

### The Bot seems stuck

1. Check the status in the sidebar and the conversation.
2. Open the computer view and see whether it's stopped on some page.
3. Look for any pending question, approval, sign-in, captcha, or key request.
4. If it's going the wrong way, send a correction; to stop it, just send "Stop now".

### A website keeps asking me to sign in

1. Take over the computer and sign in yourself.
2. Complete two-factor authentication or the captcha.
3. Confirm the signed-in page has loaded, then hand control back.
4. Tell the Bot to continue from the current page.

Don't paste passwords or codes into regular chat. Fingerprint, Face ID, Windows Hello, and passkeys on your device don't work on the Bot's computer.

### A plugin is installed but doesn't work

**Added** only means installed, not signed in.

1. Open **Connect apps** from the sidebar, click the connected count next to the title, and confirm the plugin is in the list.
2. Open that app and click **Authenticate** (on mobile, **Authorize**), then authorize in the browser with the correct account.
3. Go back to Grok Bot and retry the task.

If the status is **Needs auth** or **Disconnected**, **Authenticate** again; **Disabled by team admin** means you need to contact your admin; if it still doesn't work, **Remove** it, then add it again and sign in.

### Approvals expired or keep being required

Approvals in chats where you're present wait for you indefinitely; approvals started by routines, triggers, or other Bots show **Expired** after about 30 minutes, and the action doesn't run. What to do:

1. Turn on **Notifications** for the Bot that runs the routine so you get timely alerts.
2. Choose **Always allow** for actions you trust.
3. After it expires, ask the Bot to run it again.

If an action always requires approval, check **Custom rules** under **Settings → General → Bot** for a matching **Ask first** rule (it takes priority over **Allow automatically**).

### A routine didn't run

Open the routine and check:

1. Whether it's enabled rather than **Paused**.
2. Whether the time and time zone in **When to run** are correct.
3. That its Bot still exists and the plugins it needs are still authenticated.
4. Whether recent run history shows errors.

Be careful when testing routines: a test run may actually perform outward-facing actions, so use only safe inputs.

### It says I've run out of usage

The Bot isn't broken; you've used up this week's usage, which resets weekly. To continue right away: add prepaid credit (The X Subscription), turn on on-demand usage (legacy Grok Build plans), or upgrade your plan. To avoid overage charges, set a cap in **Settings → Usage & billing → On-demand monthly limit** (running tasks may go slightly over).

### Can't find or open a Team Bot

- No **Browse Team Bots**: Team Bots require a Team or Enterprise plan; ask your admin to add you to the team, or update the app.
- **Bot Not Found** / **No Access to This Bot**: ask the owner or a Manager to share it with you.
- **This Bot's owner has reached their usage limit**: costs are billed to the owner, so ask them to check their plan.
- Slack keeps asking you to link your account: unlink in **Settings** > **General** > **Team Bots**, then **Connect** again with the account of the team the Bot belongs to.

### How to contact support

Desktop: account menu → **Support → Send Feedback**; if the issue is in the current conversation, check **Include current conversation ID**. Mobile: **Settings** → **Send Feedback**. You can also use the [Contact support form](https://grok.com/help?contact=1). Include your account email, version and platform, the exact error text or a screenshot, the request ID, and the steps you've already tried; **don't** include passwords, codes, or keys.

For more details, see the official docs: [Troubleshooting](https://docs.grok.com/grok-bot/troubleshooting), [FAQ](https://docs.grok.com/grok-bot/faq)
