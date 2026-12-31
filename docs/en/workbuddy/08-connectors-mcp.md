---
title: Connectors, MCP, and plugins
---

# Connectors, MCP, and plugins

After this chapter you'll be able to connect external services such as QQ Mail and Tencent Lexiang to WorkBuddy, turn them on or off per task, use MCP to plug in custom tools such as a WeCom group bot, and install and manage plugins.

The difference in one line: a **连接器** (Connector) is a ready-made integration with an external service (QQ Mail, Tencent Docs, Tencent Lexiang, Tencent Meeting, TAPD, Tencent Drive and more are supported today, plus custom ones); **MCP** is a standard protocol for plugging in any external tool, for services not in the list; a **插件** (Plugin) bundles skills, MCP connections, slash commands, automation rules, and more, so installing one gives you all of them.

## 1. Add a connector

1. In the left sidebar, click **专家·技能·连接器** (Experts · Skills · Connectors) and select the **连接器** (Connectors) tab.
2. Find the connector you want and click the **+** at the top right of its card.
3. Follow the on-page prompts to sign in, authorize, or configure it.
4. When a green dot appears next to the card name and **去对话** (Start chat) shows on the right, it's connected.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/connector-management-page.1yj5GbzF.png | The connector management page -->

If you'd rather not browse, just say "帮我安装 QQ 邮箱连接器" (install the QQ Mail connector for me) in a conversation, and WorkBuddy guides you through installing and authorizing it.

### Example: connect QQ Mail

1. Click **+** on the **QQ 邮箱** (QQ Mail) card; your browser opens an authorization page with a QR code.
2. Scan it with the **QQ 邮箱 App** (QQ Mail app, version 7.1.5 / HarmonyOS 0.2.9 or later).
3. Confirm the permissions on your phone: account info, reading mail (inbox, last month), sending mail, and optionally deleting mail (moved to the "已删除" Deleted folder). Tap **同意授权** (Agree to authorize).
4. After authorization succeeds, click **打开** (Open) in the browser pop-up to return to WorkBuddy. When you see "连接器 QQ 邮箱 已连接" (Connector QQ Mail connected), you're done.

::: warning Note
When authorization succeeds, be sure to click **打开** (Open) in the browser pop-up. Cancelling or just closing the page may interrupt the process and you'll need to configure it again. To revoke authorization, go to "设置 - 账号 - 安全管理 - 应用授权" (Settings - Account - Security - App authorization) in the QQ Mail app.
:::

### Example: connect Tencent Lexiang

1. Click **+** on the **腾讯乐享** (Tencent Lexiang) card, then **立即前往授权** (Authorize now) on the confirmation page.
2. On the Lexiang sign-in page, choose **微信登录** (WeChat sign-in) or **手机号登录** (Phone sign-in).
3. Check the account info and the permissions to be granted, click **继续** (Continue), and once you're back in WorkBuddy with a green dot, the connection is done.

Other connectors authorize in their own ways; follow the on-page prompts.

## 2. Use connectors in tasks

There are four ways; use whichever suits you:

- **Start from the connector page**: click **去对话** (Start chat) at the top right of an authorized card.
- **Enable when creating a task**: click **+** > **连接器** (Connectors) at the bottom left of the input box and turn on the ones you need in the pop-up.
- **Connect on demand mid-task**: when a task needs a service that isn't connected yet, a connection card appears above the input box. Click it and complete authorization, and the task continues automatically without starting over.
- **Reference in a scheduled task**: when creating or editing a scheduled task, click **+** at the bottom left of the prompt box and choose a plugin under **插件** (Plugins). The connector capabilities in that plugin take effect with the task.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/connector-plus-enable.aVAh6S_5.png | Input box + > Connectors: turn on the connectors you need -->

Once connected, just describe what you want in plain language. Connectors act as you and within your authorization, so for anything that sends email externally or changes content, check the recipients and content before letting it go ahead.

## 3. Expired authorization, disabling, and unbinding

- **Authorization expired**: when a "连接器需要重新连接" (Connector needs reconnecting) card appears mid-task, click **重新连接** (Reconnect) and sign in or scan again the same way as before. Once it succeeds, WorkBuddy automatically retries the step that just failed (once only). You can also say "重新连接企业微信" (reconnect WeCom) in a conversation. Network timeouts or service errors don't trigger this card.
- **Not using it for now**: click **+** > **连接器** (Connectors) at the bottom left of the input box and switch that connector off. The authorization is kept.
- **Disconnect completely**: in the **连接器** (Connectors) tab, select the connected connector and click **解绑** (Unbind) in the pop-up.
- **Take stock**: ask WorkBuddy "我安装了哪些连接器" (which connectors have I installed). It lists whether each is authorized and enabled, including ones that are authorized but usually off and easy to forget. To uninstall, say so explicitly, for example "帮我把 QQ 邮箱连接器卸载" (uninstall the QQ Mail connector), and confirm (built-in connectors can't be uninstalled).

::: tip Advice
Revoke authorization for connectors you no longer use, and don't enter API keys or tokens on public devices or in shared environments.
:::

## 4. Plug in custom tools with MCP

For services not in the list, click **自定义连接器** (Custom connector) at the top right of the connector management page to install a custom MCP service, or edit the MCP configuration directly. The example below uses a WeCom group bot; once set up, WorkBuddy can post notifications to the group.

1. **Get the WebHook URL**: in the WeCom group, use **添加群机器人** (Add group bot) and copy its WebHook URL.
2. **Open the MCP configuration**: following the official MCP docs, go to **插件** (Plugins) in the sidebar → **MCP 服务器** (MCP servers) at the top right → **配置 MCP** (Configure MCP).
3. **Fill in mcp.json**: paste the configuration below, replace `your-webhook-url` with your address, and save.

```json
{
  "mcpServers": {
    "wecom": {
      "command": "uvx",
      "args": ["wecom-bot-mcp-server"],
      "env": {
        "WECOM_WEBHOOK_URL": "your-webhook-url"
      }
    }
  }
}
```

4. **Check the status light**: after saving, green means the MCP Server connected successfully; red means something's wrong, so check the configuration, the command environment, or the address.
5. **Use it**: describe the need in plain language, for example "请通过企业微信机器人通知：正式产品已发布，请 @xxxx 进行验收。" (Notify via the WeCom bot: the production release is out, @xxxx please do acceptance testing.) Spelling out who to notify, what to say, and whether to @ someone makes it more reliable.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-28.Bh--Bb68.png | Entry for configuring MCP servers -->

MCP configuration has two levels; choose by purpose:

| Level | Config file | Best for |
| --- | --- | --- |
| User | `~/.workbuddy/mcp.json` | Capabilities you use across projects, such as WeCom bot notifications; configure once, use everywhere |
| Project | `project-folder/.workbuddy/mcp.json` | Services only one project needs |

You can find more ready-made MCP services on the [Tencent Cloud MCP marketplace](https://cloud.tencent.com/developer/mcp).

::: warning Note
The WebHook URL is the bot's calling credential, so don't leak it. If configuration fails, first check that the JSON brackets and quotes are complete.
:::

::: tip Custom MCP not working?
In **设置** (Settings) > **安全中心** (Security center), the MCP page under tool control has a single **自定义 MCP** (Custom MCP) switch; when it's off, none of the MCP services you added yourself can be called. You can also turn individual MCP services on or off there.
:::

## 5. Install and manage plugins

A plugin can contain skills, MCP connections, slash commands (for example typing `/周报` to generate a weekly report in one go), automation rules (for example checking the format automatically after a file is generated), and agents, all used together once installed.

1. Click the **插件** (Plugins) button on the left to open the plugin management page and browse the list (showing name, author, and category), or search by keyword.
2. Select the plugin you want and click **安装** (Install).
3. In the installed list, click a plugin card to **更新** (Update) it to the latest version or **启用 / 禁用** (Enable / Disable) it; choose **管理** (Manage) to see its details, which is also where you uninstall it.
4. If the built-in plugins aren't enough, click **+** on the plugin page, enter the address of a third-party plugin marketplace, and confirm to browse and install plugins from it.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-22.Gn2jdprE.png | The plugin market: browse and install plugins in one click -->

::: tip Tip
The **插件** (Plugins) entry above follows the official plugin and MCP docs. Its location may differ between client versions; go by what you see in your client.
:::

More details in the official docs (Chinese): [连接器](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector), [MCP](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/MCP-Guide), [插件](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Plug-In), [插件系统](https://www.workbuddy.cn/docs/workbuddy/Plugins)
