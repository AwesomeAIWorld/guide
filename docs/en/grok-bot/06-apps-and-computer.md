---
title: Connect apps and use the cloud computer
---

# Connect apps and use the cloud computer

Grok Bot works with two things: **connected apps** (Gmail, Calendar, Drive, Slack, and so on, operated in a structured way) and an **always-on cloud computer** (browser, command line, file system). When an app exists, it uses the app first, which is more reliable than clicking around a website; it uses the browser only for services without an app or for flows that need to see the screen.

## 1. Connect an app

1. Open **Connect apps** in the left sidebar (shortcut `Cmd/Ctrl+Shift+M` or `Cmd/Ctrl+Shift+W`), or click a **Connect** card that appears in the conversation. On mobile, tap your avatar in the top left → **Connect apps**.
2. Browse or search for the app and add it.
3. When **Authorize** or **Authenticate** appears, sign in to that service in your browser.
4. Sign-in didn't finish? Click **Reconnect** on the app, or **Reopen** on the conversation card to reopen the sign-in page. Sign-in must be completed within about 10 minutes; otherwise start again from the card.
5. Confirm the app appears under **Installed**.

After that, type `@` in a conversation to attach the app to a task.

::: warning Added doesn't mean signed in
**Added** only means it's installed. If the Bot says an app is missing, open it; if you see **Needs auth** or **Disconnected**, click **Authenticate** (on mobile, **Authorize**).
:::

**You can also have the Bot install it**: for example, say "Add the Linear app." The Bot finds and installs it from the directory, shows a **Connect** card if sign-in is needed, and can use it from your next message on.

**Connecting a second account** (supported by some apps, such as two Notion workspaces): **Connect apps** → open the app → **Add Another Account** under **Accounts** → give it a label (like work or personal) → **Authorize** and sign in. Then tell the Bot which one to use, for example "Use my work Notion." If you don't see **Add Another Account**, the app can connect only one account at a time.

Things to know:

- Apps are **account-level**: connect once and all your Bots can use it.
- App sign-in tokens are stored in Grok Build's connector backend, not on the Bot's computer.
- Apps can only do what your account could already do; they can't escalate permissions or change sharing settings.

## 2. What common apps can do

- **Gmail**: search and read email, draft and send, apply labels. Draft cards include your Gmail signature. Only one mailbox can be connected at a time; to switch, disconnect the current one and authorize the other. If you don't want the Bot touching a mailbox, disconnect it.
- **Google Calendar**: read calendars you can see, create and update events, check free time, respond to invitations. It can't change Google Meet settings or add Zoom links (if needed, put the link in the location or description yourself).
- **Google Drive / Docs / Sheets**: use Google Drive to find and open files; use Google Docs to edit content in the original document (if only Drive is connected, the Bot will add Google Docs for you first); Sheets can only edit spreadsheets that account has edit access to.
- **Slack**: posts as the Slack user you connected, and only in channels that user can post in. Switching workspaces requires a separate connection.

::: tip Can't connect a company Google account?
If the sign-in page says **Your admin needs to review Grok** or **Access blocked**, your company's Google admin hasn't trusted the app named **Grok** yet. Switching browsers or reconnecting won't help; you need your admin to approve it. Personal Gmail isn't affected.
:::

## 3. What the Bot's cloud computer can do

All of your Bots share **the same** cloud computer:

- Browser cookies and signed-in sessions are shared, so sign in once with one Bot and the others can use it too;
- Files are visible to all Bots, so one Bot can pick up work another Bot saved;
- Command-line credentials are shared as well.

Each Bot has its own screen on this computer, so multiple Bots can use the browser at the same time, but each Bot can run only one computer task at a time. Screens are just separate workspaces, not a security boundary: **if you don't want a Bot to use certain credentials or files, don't put them there.**

Closing your laptop or quitting the Grok Bot app doesn't stop any work in the cloud.

**File storage**: the shared workspace is `/workspace`; keep long-term files in clearly named project folders. Temporary directories, manually installed packages, `node_modules`, or Python virtual environments need reinstalling after a computer update, **Recover**, or **Reset**. Copy important results into `/workspace` or attach them directly to the conversation. Conversation history is stored outside the computer, so deleting files on the computer doesn't delete chats.

**Your own computer is a different matter**: the cloud computer is separate from the Mac / Windows machine in front of you. The Bot runs commands on your local computer only after you turn that capability on and approve it, and by default every command is **Ask every time** (see [Approvals and Vault](./08-approvals-and-vault)).

## 4. Watch and take over

**Watch**: click the computer preview in the right-side panel of the conversation to see the Bot's clicks, typing, navigation, and current state. Leaving the preview doesn't interrupt its work.

**How the Bot signs in**: first with logins saved in Vault, then with a connected password manager (such as 1Password), and finally by asking you through a Secure Form. These values are filled into the page by reference, so the Bot never needs to read them. For one-time codes a website sends, the Bot can read them from connected Gmail / Outlook or its own mailbox.

**When you need to take over**: single sign-on or passkeys, CAPTCHAs it can't get past, confirming on another device or scanning a QR code, bank card verification, and sites that explicitly require a human. To take over:

1. Open the computer preview and take control.
2. Complete **only** the step it's stuck on.
3. Go back to the conversation and tell the Bot to continue.

::: warning Note
Never paste passwords or one-time codes into regular chat. Enter secrets like API keys in the secure secret card the Bot shows, which masks your input and keeps it out of the conversation. When a website asks to re-verify, have the Bot pause and notify you instead of trying to get around it.
:::

**When the computer has problems**: go to **Settings → Computer** (under **Bot's computer**). Work from least to most destructive: wait and click **Retry** first (don't Reset while it shows **Reconnecting**) → fully quit and reopen the app, and check for updates → if there's an update, click **Update Bot's computer** → if that fails, use **Recover computer** → only as a last resort, use **Reset Bot's computer**. Don't start another Update or Reset while one is running.

## 5. Add a custom MCP

For services not in the directory, you can add them as MCP servers.

**Add it yourself (desktop)**:

1. Open **Connect apps**, scroll to the bottom, and click **Add a custom connector**.
2. Fill in **Name**, then choose a **Type**:
   - **Remote HTTPS**: fill in **Server URL**, and optionally **HTTP headers** and an OAuth **Client ID** (once you enter a Client ID, **Client secret** appears).
   - **Command**: fill in **Command** and **Arguments**; it runs on the Bot's cloud computer.
3. Click **Add plugin** to save.

**Have the Bot add it**: the Bot can also add MCP servers that aren't in the directory from a URL or a command. Servers started by a command are available to your other Bots too. Adding a server on a private network, or one that uses a private certificate authority, asks for your approval first.

Notes:

- Supported transports: Streamable HTTP (the remote default), legacy HTTP + SSE, and stdio (local commands).
- Authentication supports OAuth (including pre-registered Client ID / Secret and dynamic registration), as well as static Bearer tokens / custom HTTP headers. Tokens stay in the connector backend and aren't exposed to the Bot's computer.
- Remote MCP servers can render interactive cards in the conversation (MCP Apps, `ui://`); local servers started by a command don't support these cards.
- To debug MCP calls, turn on Developer mode in desktop settings and check **View logs**.
- Custom connectors you add yourself have no share link.

## 6. Have the Bot build a web app (optional)

Besides connecting existing apps, the Bot can also **build and host** a web app for you (a dashboard, portal, or event microsite). It hands the build off to Grok Build's Cloud Agent, and Grok Build handles hosting, database, sign-in, and secrets. Say explicitly that you want an app, for example:

> Build an internal app where my team can submit bug reports and track their status.

> Deploy this repo as an app.

When it's ready, a panel appears where you can preview and publish. When you publish, you choose the URL and the system runs security checks; only if everything passes do you get a live link, otherwise it lists the issues to fix so the Bot can fix them before publishing. **Nothing goes live until you click publish.** This feature requires a paid plan with access to Cloud Agents. For just a report, dashboard, or tracker, a [Page](./05-files-and-pages) is enough; use an app only when you need a standalone URL, a database, or a backend.

For more details, see the official docs: [Use the computer and apps](https://docs.grok.com/grok-bot/computer-and-apps), [MCP support](https://docs.grok.com/grok-bot/mcp)
