---
title: "Mobile: Keep Up with Your Agents Anywhere"
---

# Mobile: Keep Up with Your Agents Anywhere

The Orca mobile app (iOS / Android) is a remote control for desktop Orca: once paired, you can check each agent's progress on your phone, read conversations, reply `continue`, and handle bot approval requests. The agents themselves still run on your computer; the phone is just a window.

::: tip Beta
The mobile app is currently in Beta. Some features require both the mobile app and desktop Orca to be updated to recent versions.
:::

## 1. Download and install

- **iPhone / iPad**: [Download on the App Store](https://apps.apple.com/us/app/orca-ide/id6766130217)
- **Android**: [Download on Google Play](https://play.google.com/store/apps/details?id=dev.orca.app), the easiest option, with automatic updates.

If your phone can't use Google Play, you can install the APK directly:

1. Open the [Android APK download link](https://orca.dev/download/android) in a full browser such as Chrome. If you tapped it inside an app like Discord or GitHub, choose **Open in browser** first.
2. When the download finishes, tap `app-release.apk` in the browser's **Downloads** or in the phone's **Files → Downloads**.
3. Follow the system prompts to install. If asked to allow "install unknown apps", grant it only to the browser or Files app, and turn it off after installing.

::: tip Can't install on a Samsung phone?
If you're told **Auto Blocker** blocked the install: open **Settings → Security and privacy → Auto Blocker**, turn it off temporarily, install Orca, then turn it back on. Don't turn off Play Protect.
:::

::: warning Old Android app
If you installed the old Android app, the new `dev.orca.app` must be installed separately; it can't upgrade in place.
:::

## 2. Pair with the desktop

1. Open the pairing flow from the account / status menu in desktop Orca, and Orca shows a pairing code.
2. In the mobile app, tap **Pair** and paste the pairing code (you can also tap a deep link on the desktop to jump straight to the phone's pairing page).
3. Choose a connection method:
   - **Orca Relay** (recommended): connects over mobile data or any Wi-Fi; requires the desktop to be signed in to an Orca account.
   - **LAN / Tailscale**: the phone and computer must be on the same network, and you enter the address (default port `6768`).
4. After pairing succeeds, the phone shows this host under the computer's machine name.

::: warning Treat the pairing code like a password
Send the pairing code only to the phone you want to authorize. Pairing codes generated in the desktop UI expire after 10 minutes; if you suspect a leak, generate a new one. A paired phone can read workspace files, type into terminals, and control agents, so make sure your phone has a screen lock.
:::

A few more notes:

- Closing desktop Orca drops a direct LAN connection; the phone reconnects automatically when you reopen the desktop app.
- When your computer switches from your home LAN to Tailscale, you don't need to re-pair: on the phone's host card, tap **⋯** → **Edit host** and change the **Address**.
- Lost your phone: on each paired computer, remove the phone from the paired devices list in the Mobile settings. Deleting the host on the phone alone doesn't revoke access.
- To pair with a remote Orca server: select that server in the host picker in desktop **Settings**, open **Settings → Mobile**, choose **Relay** or **Local only**, generate a QR code, and tap **Pair** on the phone.

## 3. Check progress on your phone

- **Agents** tab: lists agents on all connected computers; you can mark them read or clear them from the list.
- **Workspace list**: each worktree's agents and status at a glance: working / done / waiting on input. Multiple computers and remote servers are combined in one view.
- **Push notifications**: your phone gets a notification when an agent finishes, matching desktop notifications.
- **Activity**: view events, or only unread ones.
- **Files** and **Source Control**: open them from the session sidebar to browse files, preview, edit text files, or view changes, stage, and commit — handy for small wrap-ups.

## 4. Reply to agents on your phone

1. Open a workspace's session. Supported agents can be viewed in the **Chat UI** (a chat-style transcript) or as the raw terminal.
2. When an agent is waiting for you, just reply `continue`, `yes`, or any text; you can also attach photos or files, or tap the microphone for voice input.
3. In the Chat UI input box, use `@` to reference workspace files, `/` to bring up that agent's slash commands, and tap the model label above to switch models.

Set the default view: the first time you open it, the app asks which view to use; you can change it later in **Settings → Default agent view**. To change just one tab, long-press it and choose **Switch to chat view** or **Switch to terminal view**.

Keys that are hard to type in a terminal (`Tab`, `Shift+Tab`, Ctrl, Alt, etc.) are in the accessory key row above the keyboard.

::: tip Write even when offline
When the desktop is temporarily unreachable, chat messages are queued on the phone and sent in order once it reconnects. Drafts and attachments are kept even after the app restarts.
:::

## 5. Other common actions

- **Bots**: on Home, open the **Bots** tab and tap a bot to chat with it; **Needs you** collects approval and access requests. Tap **New bot** and pick a computer to create one; the bot still runs on that computer. See [Bots: Get an AI Teammate](./11-bots).
- **New workspace**: tap **New Workspace** to create one from GitHub, Linear, GitLab, a branch, or a name; with multiple computers connected, you pick the host first.
- **Quick Commands**: run common terminal commands or agent prompts synced with the desktop.
- **Switch accounts**: check usage and limits for your agent accounts and switch them on the phone; the change syncs to the desktop.

## Can't connect?

- **Pairing fails**: Relay requires the desktop to be signed in; LAN pairing requires the address to be reachable. If the pairing code has expired, generate a new one.
- **Authentication failed**: first tap **Retry** on the banner; if it still fails, **Re-pair** from the desktop, or **Remove** the host on the phone and pair again.
- **Update Orca Mobile / Update Orca on \<computer\>**: update whichever side is older, then refresh the connection; if that doesn't work, delete the host and pair again.
- **Corporate networks**: Relay needs outbound port 443 (including WebSocket) allowed to `login.onorca.dev`, `auth.onorca.dev`, `relay.onorca.dev`, and `*.relay.onorca.dev`.

For more details, see the official docs: [Mobile companion](https://orca.dev/docs/mobile)
