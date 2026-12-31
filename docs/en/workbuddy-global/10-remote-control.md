---
title: Remote Control from Telegram, Slack, and Discord
---

# Remote Control from Telegram, Slack, and Discord

After reading this, you can connect WorkBuddy AI on your computer to Telegram, Slack, or Discord: send a message from your phone while you're out, your computer starts working, and the result comes back to the chat.

## 1. How It Works

The feature is called **Assistant**, a remote control for WorkBuddy AI on your computer: send a message from your phone → WorkBuddy AI on your computer runs the task → the result is sent back to your phone.

- You can connect several platforms at once. Messages from all of them go into the same conversation, so context carries over: start in one platform and continue in another.
- All three platforms require you to create an app or bot on that platform first, then paste its token into WorkBuddy AI.
- The platforms you can connect are the ones shown in **Assistant Settings** (they depend on your account type, edition, and administrator policies), so different users may see different lists.

::: warning Note
During remote use, the computer must stay powered on, online, and running WorkBuddy AI. If it locks or sleeps automatically, enable "Allow Running When Locked" in **Settings > System Settings > Lock Screen Remote**; otherwise remote tasks may be interrupted when the screen locks.
:::

## 2. Find the Connect Entry in WorkBuddy AI

The final step is the same for all three platforms:

1. Click **Assistant** in the left sidebar and go to **Assistant Settings** (or click your profile picture in the lower-left corner > Settings > Assistant Settings).
2. In the **Remote Channels** section, find the integration card and click **Connect**.
3. Enter the credentials and click **Connect** again. On success, the card's button changes to **Disconnect**.

![Remote Channels in Assistant Settings: Slack, Telegram, and Discord integration cards](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/b5f9999facfc11f1b876525400380f7d.IcVXHcW4.png)

Below is how to get the credentials for each platform.

## 3. Telegram: Simplest, One Bot Token

1. Open [Telegram Web](https://web.telegram.org/a/) and search for **@BotFather** (or open [t.me/BotFather](https://t.me/BotFather)).
2. Send `/newbot`, then enter a display name (such as `My WorkBuddy`) and a username. The username must be globally unique and end with `bot`, such as `my_workbuddy_ai_bot`.
3. Copy the **Bot Token** BotFather returns (similar to `123456789:ABCdef...`).
4. On **Telegram Integration**, click **Connect**. In the **Register Telegram Channel** window, enter the **Bot Token**, leave **API Base URL (optional)** blank, and click **Connect**.
5. In Telegram, search for your bot, click **Start** (or send `/start`), and start sending tasks.

![Register Telegram Channel window: enter the Bot Token](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/461511b4acff11f1b05552540073fd3b.hhwtf8jZ.png)

::: tip Usage and limits
- You must click **Start** first, or the bot cannot send you any messages.
- Send text, images, and documents as task context; `/clear` clears the current session history.
- To use it in a group, send `/setprivacy` to @BotFather, select the bot, and choose **Disable** to turn off privacy mode. Otherwise the bot only receives commands starting with `/` in groups.
- The official API limits uploads to 50 MB and downloads to 20 MB. Only larger files require a self-hosted Bot API server and the API Base URL field.
:::

## 4. Slack: Two Tokens

Using an App Manifest configures Socket Mode, permissions, and event subscriptions in one go.

1. Open [api.slack.com/apps](https://api.slack.com/apps), click **Create New App** > **From an app manifest**, select the workspace, and click **Next**.
2. Switch to the **JSON** tab, paste the manifest below, click **Next**, review the permissions, and click **Create** (the names can be changed):

```json
{
  "display_information": { "name": "WorkBuddy AI" },
  "features": {
    "bot_user": { "display_name": "WorkBuddy AI", "always_online": true },
    "app_home": { "messages_tab_enabled": true, "messages_tab_read_only_enabled": false }
  },
  "oauth_config": {
    "scopes": {
      "bot": ["app_mentions:read", "chat:write", "im:history", "im:read", "im:write", "files:read", "files:write"]
    }
  },
  "settings": {
    "socket_mode_enabled": true,
    "event_subscriptions": { "bot_events": ["message.im", "app_mention"] }
  }
}
```

3. **Get the App-Level Token**: On the **Basic Information** page, find **App-Level Tokens**, click **Generate Token and Scopes**, enter a name, click **Add Scope** and select `connections:write`, click **Generate**, and copy the token starting with `xapp-`.
4. **Get the Bot Token**: Go to **OAuth & Permissions** in the left menu, click **Install to Workspace** > **Allow**, and copy the **Bot User OAuth Token** starting with `xoxb-` at the top.
5. On **Slack Integration**, click **Connect**. In **Register Slack Channel**, enter **Bot Token (xoxb-...)** and **App-Level Token (xapp-...)**, then click **Connect**.

![Register Slack Channel dialog: enter the Bot Token and App-Level Token](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/954464a8acfc11f18477525400df33b8.CNV24KXm.png)

::: warning Note
- Without `connections:write`, Socket Mode cannot connect, and the error is hard to identify.
- Use the right token: the one starting with `xoxb-`, not the User OAuth Token starting with `xoxp-`. The Bot Token appears only after the app is installed to the workspace; if the workspace requires app approval, wait for an administrator to approve it.
:::

Usage: send tasks to the app in a direct message, or mention `@WorkBuddy AI` in a channel. If a channel mention gets no response, run `/invite @WorkBuddy AI` in that channel.

## 5. Discord: Don't Skip Message Content Intent

You need a server where you have the **Manage Server** permission (or create a new one).

1. Open the [Discord Developer Portal](https://discord.com/developers/applications), click **New Application**, enter a name, agree to the terms, and click **Create**.
2. Go to **Bot** in the left menu, click **Reset Token**, and copy the **Bot Token** right away. It is fully shown only once; if you lose it, you must reset again (which invalidates the old token).
3. On the same page, under **Privileged Gateway Intents**, enable **MESSAGE CONTENT INTENT** and click **Save Changes**. Without it, the bot cannot read message text and never replies.
4. Go to **OAuth2** > **URL Generator**: under **Scopes**, select `bot`; under **Bot Permissions**, select `View Channels`, `Send Message`, `Read Message History`, and `Attach Files`. Copy the invite link at the bottom, open it in a browser, select the server, and click **Authorize**.
5. On **Discord Integration**, click **Connect**. In **Register Discord Channel**, enter the **Bot Token**, leave **Proxy (optional)** blank (fill in a proxy only if your network cannot reach Discord directly), and click **Connect**.

![OAuth2 URL Generator: select the bot scope and required permissions](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/7ddef529ad0211f18477525400df33b8.DL5-exZw.png)

Usage: once the bot shows as online, send it a direct message or mention `@WorkBuddy AI` in a channel. The bot only receives messages in channels it can access.

## 6. Quick Troubleshooting

| Symptom | Fix |
| --- | --- |
| Bot not responding / shows offline | Confirm WorkBuddy AI is running on the computer and the channel status is connected |
| No reply in Telegram | Confirm you clicked **Start** or sent `/start` |
| Slack Socket Mode connection failed | The App-Level Token must include `connections:write` |
| Discord bot online but not replying | Enable **MESSAGE CONTENT INTENT** and save |
| Discord shows Missing Permissions | Regenerate the invite link in **URL Generator** with the right permissions and re-invite |
| Connection interrupted | Check the network; WorkBuddy AI automatically tries to reconnect |

::: warning Note
A Bot Token grants remote control of WorkBuddy AI on your computer: anyone who has it can send tasks to your computer. Don't share it or commit it to a code repository. If it leaks, regenerate it (Telegram: `/mybots` > **API Token** > **Revoke current token**; Discord: **Reset Token**) and update it in WorkBuddy AI. Do not bind the same bot more than once.
:::

More details in the official docs: [Assistant Remote Control](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Assistant-Remote-Control), [Telegram](https://www.workbuddy.ai/docs/workbuddy/Platform-Integration/Telegram-Guide), [Slack](https://www.workbuddy.ai/docs/workbuddy/Platform-Integration/Slack-Guide), [Discord](https://www.workbuddy.ai/docs/workbuddy/Platform-Integration/Discord-Guide)
