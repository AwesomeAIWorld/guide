---
title: Use Agents in Feishu, Slack, Telegram, and WeChat; Link GitHub
---

# Use Agents in Feishu, Slack, Telegram, and WeChat; Link GitHub

After reading this, you'll be able to connect an agent as a Bot in Feishu, Slack, Telegram, WeChat, or DingTalk, hand it work and create issues from chat, and connect GitHub so pull requests attach to issues automatically.

## Pick a platform

| Platform | How to connect | DMs | Groups |
| --- | --- | --- | --- |
| Feishu | Generate a QR code in Multica and authorize by scanning it with Feishu | Supported | Triggered by @-mentioning the Bot |
| Slack | Create an app in Slack and paste two tokens into Multica | Supported | Triggered by @-mentioning the Bot |
| Telegram | Create a Bot with @BotFather and paste its token into Multica | Supported | @-mention the Bot or reply to its messages |
| WeChat | Scan a QR code with your own WeChat account | Only the account that scanned | Not supported |
| DingTalk | Create an internal app and a Stream-mode robot, then paste its AppKey and AppSecret into Multica | Supported | Triggered by @-mentioning the Bot |

A few things to know:

- **One Bot maps to one agent.** To use several agents on the same platform, connect a separate Bot for each.
- The agent needs an online runtime to do any work.
- New Feishu connections are currently open only for mainland-China Feishu; existing international Lark connections keep working. WeCom is currently unavailable on Multica Cloud.
- Telegram, WeChat, and DingTalk (and WeCom) are community-maintained with no official support SLA; report problems in [GitHub issues](https://github.com/multica-ai/multica/issues).

Every platform starts the same way: open **Agents**, select the agent, go to **Messaging**, click **Add**, then choose the platform. The agent's owner and workspace owners and admins can connect (Telegram can only be connected by a workspace owner or admin).

## 1. Connect Feishu

1. In the agent's **Messaging**, click **Add** and choose **Feishu**.
2. Scan the QR code with Feishu and confirm the authorization. The QR code works only once; generate a new one if it expires.
3. Back in Multica, the page shows **Waiting for first message**. Send the Bot a message in Feishu; **Connected** means the message arrived.
4. In a group: add the Bot to the group first, then `@Bot` with what you need. The Bot only responds to messages that explicitly @-mention it, and each run includes the group's recent messages as context.

To rename the Bot or change its permissions later, click **Manage in Feishu** in the Bot's management menu.

## 2. Connect Slack

1. Open [Slack API Apps](https://api.slack.com/apps), click **Create New App → From a manifest**, pick the Slack workspace, and paste the following under **YAML** (you can replace both occurrences of `Multica` with the agent's name; don't remove scopes or events):

   ```yaml
   display_information:
     name: Multica
   features:
     app_home:
       home_tab_enabled: false
       messages_tab_enabled: true
       messages_tab_read_only_enabled: false
     bot_user:
       display_name: Multica
       always_online: true
     slash_commands:
       - command: /issue
         description: Create a Multica issue
         usage_hint: "[description]"
       - command: /new
         description: Start a new Multica chat
         usage_hint: "[message]"
       - command: /clear
         description: Clear the current Multica chat context
         usage_hint: "[message]"
   oauth_config:
     scopes:
       bot:
         - app_mentions:read
         - channels:history
         - files:read
         - groups:history
         - im:history
         - mpim:history
         - chat:write
         - reactions:write
         - users:read
         - commands
   settings:
     event_subscriptions:
       bot_events:
         - app_mention
         - message.im
         - message.channels
         - message.groups
         - message.mpim
     interactivity:
       is_enabled: false
     org_deploy_enabled: false
     socket_mode_enabled: true
     token_rotation_enabled: false
   ```

2. Get the Bot token: open **Install App**, click **Install to Workspace**, approve the permissions, and copy the **Bot User OAuth Token** starting with `xoxb-`.
3. Get the App-level token: open **Basic Information → App-Level Tokens**, click **Generate Token and Scopes**, add `connections:write`, then generate and copy the token starting with `xapp-`.
4. Back in Multica, in the agent's **Messaging**, click **Add**, choose **Slack**, paste both tokens, and click **Connect**.
5. In a channel: run `/invite @your-bot` to add the Bot first, then send `@your-bot your request`. Each thread is its own session; for follow-ups, keep @-mentioning it in the original thread.

::: warning Note
Tokens are credentials: don't put them in issues, comments, or code repositories. If Slack says `/new` or `/clear` is already taken by another app, use the message form such as `@Multica /new` instead.
:::

## 3. Connect Telegram

1. Open [@BotFather](https://t.me/BotFather), send `/newbot`, choose a display name and a username ending in `bot`, and copy the HTTP API token.
2. In the agent's **Messaging**, click **Add**, choose **Telegram**, paste the token, and click **Connect**.
3. In a group: add the Bot, then @-mention it or reply directly to one of its messages. Forum topics each get their own session.

::: tip Should you turn off Group Privacy?
With it on (the default), only commands, @-mentions, and replies to the Bot reach it in groups. To let the Bot read ordinary group chatter as context, turn off Group Privacy in @BotFather, then remove the Bot from the group and add it again; the trade-off is that the Bot then receives every group message.
:::

If the token leaks, revoke it with @BotFather and reconnect with the new token.

## 4. Connect WeChat

1. In the agent's **Messaging**, click **Add** and choose **WeChat**; the QR code appears right away.
2. Scan it with **your own** WeChat account and confirm on your phone. If asked for a numeric verification code, enter it in the dialog. The QR code lasts at most 5 minutes.
3. Send the Bot a new private message in WeChat.

![Connecting WeChat from the agent's Messaging: QR login](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/qr-login.2rm0ht-1crz5_.png)

The scanning WeChat account is linked to the Multica user who opened the dialog, and its messages run with your permissions. Don't let anyone else scan the QR code; other WeChat accounts and group messages are not accepted. Replies are plain text with no streaming updates.

## 5. Connect DingTalk

1. In the [DingTalk Open Platform](https://open-dev.dingtalk.com), create an **enterprise internal app**, enable the robot capability, and set **Message Receiving Mode** to **Stream Mode**.
2. To show the Bot's name in Multica, add the `qyapi_chat_manage` permission manually (the message-sending permission is there by default).
3. On the **Credentials & Basic Information** page, copy the **Client ID (AppKey)** and **Client Secret (AppSecret)**.
4. Back in Multica, in the agent's **Messaging**, click **Add**, choose **DingTalk**, enter the AppKey and AppSecret, and submit.
5. In groups, @-mention the Bot every time. Files, voice messages, and video can only be sent in a DM.

## 6. First use: link your account

Except for WeChat, the first time a member messages the Bot they get an account binding link:

1. Open the link and sign in with the Multica account for that workspace.
2. Check the chat account, workspace, agent, and Multica account shown, then click **Link account**.
3. Go back to the chat app and send the message again.

On Slack, Telegram, and DingTalk the link is valid for about 15 minutes; if it expires, message the Bot again for a new one. When binding is triggered in a group, Slack sends the link in a message only you can see, Telegram asks you to DM it first, and DingTalk sends it to you in a DM. Only members of the current workspace can use the Bot.

::: warning Note
Before confirming, make sure the chat account is your own: once linked, its messages run as you. To unlink, open **Settings → Profile → Linked chat accounts** and click **Unlink**.
:::

## 7. Common chat commands

| Command | What it does |
| --- | --- |
| `/help` | Lists the available commands without starting a run |
| `/new [message]` | Starts a new Multica chat and routes later messages to it; the old chat is kept |
| `/clear [message]` | Stays in the current chat but hides earlier context from the agent |
| `/issue <title>` | Creates an issue assigned to the Bot's agent; lines after the first become the description |

For example:

```text
/issue Fix the redirect after login
Safari stays on the login page after a successful sign-in.
```

Slack differs in a few places: send `@Multica /help` to list commands; the native `/issue` has the agent write up the title and body from your description before creating the issue; and inside a channel thread, use `@Multica /new` and `@Multica /clear`.

All connections are listed by platform under **Settings → Messaging**; select an agent to disconnect from its management menu. After disconnecting, the Bot stops receiving new messages, while existing conversations and run records are kept.

## 8. Link GitHub

Once GitHub is connected, pull requests attach to issues automatically by issue identifier, and issue detail shows PR state, change size, CI results, and merge conflicts in place.

**Connect** (workspace owner or admin):

1. Open **Settings → Code** and click **Connect GitHub** in the **GitHub** row.
2. In GitHub, pick the account or organization and authorize all repositories or a subset.
3. Back in Multica, check the account and workspace, then click **Connect**. GitHub is connected only after this step.

![Settings → Code with GitHub connected, a registered repository, and the after-merge status setting](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-repo-settings.13abypduvzakv.webp)

**Attach a PR to an issue**: the simplest way is to put the issue identifier in the branch name or PR title. For issue `MUL-123`:

```text
mul-123-fix-login-redirect
MUL-123 Fix the redirect after login
```

If it's only in the PR body, put it right after a closing keyword, such as `Closes MUL-123` or `Fixes MUL-123`. A bare `Related to MUL-123` doesn't link, and commit messages and PR comments don't trigger linking either. You can also link by hand: in the issue's **Pull requests** block, click **+** and paste the PR URL (while the issue has no PRs, choose **Add → Pull request** at the end of **Properties**).

**Change status automatically on merge**: under **Settings → Code → After PRs merge, move the issue to**, choose what status an issue moves to once all its linked PRs are merged (`Done` by default for new workspaces), or choose **Don't change**. If a PR only delivers part of an issue, turn it off for that issue under **Pull requests → ⋯ → Keep status when PRs merge**.

::: tip Get credit for agent commits
In **Managed Bot identity** mode, each member sets up their own **Git identity** under **Settings → Profile**: click **Connect GitHub** to sync your GitHub username and noreply email, and agent commits will credit you via `Co-authored-by`.
:::

Self-hosted instances need encryption keys and their own GitHub App first; see [Self-hosting](./13-self-host).

More details in the official docs: [Chat integrations](https://multica.ai/docs/channels), [GitHub integration](https://multica.ai/docs/github-integration)
