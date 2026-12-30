---
title: Approvals, privacy, and Vault
---

# Approvals, privacy, and Vault

Grok Bot can do work on its own, but "actions with consequences" and "sensitive information" should always stay in your hands. This chapter covers three things: which actions need your OK, how to hand passwords and cards to the Bot safely, and how to tighten privacy and permissions.

## 1. Set boundaries in the request first

The simplest effective method is to state, when you assign a task, "what it may do and where to stop":

> Check the ad data and draft a budget adjustment proposal. Don't change the ads, and don't contact the agency. First show me the current values, the proposed values, and the expected impact, then ask for my approval.

For the following actions, we recommend **spelling out the boundary every time**: sending messages or invites, publishing content, purchases and transfers, deleting or overwriting data, changing permissions, changing production, and accepting legal terms.

::: warning Note
An approval only covers "the action about to happen." It does not undo anything already done.
:::

## 2. Which actions will ask you: Auto Review

**Auto Review** is on by default and checks every action before the Bot performs it (running commands, using connected apps, operating the computer). Most actions go straight through; when your confirmation is needed, an **approval card** appears in the conversation showing what will be done and with which parameters, and the Bot stops and waits for you.

Key points:

- Auto Review treats only **messages you sent yourself** as your requests. Instructions written in emails or web pages don't count.
- Some cards carry warnings, such as **This can't be undone**, **This changes sign-in or security settings**, and **This shares your data outside this chat**. Be extra careful when you see these.
- When the Bot sends mail from **its own email address**: emails you asked for in the conversation are sent once Auto Review clears them; emails triggered by a routine or an incoming message are saved as drafts first and wait for you to click **Send**; forwarded emails, or emails with attachments Auto Review can't fully read, always need your approval.

## 3. How to approve: the buttons on the approval card

First check the **target, scope, and exact values**, then choose:

- **Allow once**: Run it this time without saving a rule.
- **Always allow**: Run it this time and save an "allow" rule to Custom Rules (the card shows **Saved to Custom Rules**), so similar actions are allowed automatically from now on.
- **Deny**: Don't do it. It won't try or ask again until you send your next message.

Some cards have different buttons: terminal command cards show **Allow** / **Skip** (plus **Manage settings**); cards stopped by one of your **Ask first** rules show **Allow** / **Not now** (plus **Edit rule**). On your phone, tap a card to see the full request and all buttons.

::: tip If you don't understand it, don't approve it
Don't approve an action whose target or consequences you don't recognize. Ask the Bot to explain it in plain language, or have it produce a draft first.
:::

**Didn't respond in time?** Cards from work started by your chat messages wait indefinitely; cards from background work, such as routines or incoming messages, expire after 30 minutes. Sending a new message or changing Auto Review settings also closes unanswered cards. An expired card shows **Expired**, meaning the action did not run; to continue, ask the Bot to try again. If the card included a rule, you can still click **Always allow next time**.

## 4. Customize your own approval rules

The switch is under **Bot** in **Settings → General**, named **Auto-review** (on mobile, the **Bot** group in **Settings**). While it is on, **Custom rules** appears below it. To add a rule:

1. In **When Grok Bot wants to:**, describe an action in plain language, such as "reply to emails for me."
2. In **It should:**, choose **Allow automatically** or **Ask first**.
3. Click **Add Rule**.

Rule logic: **Ask first** always stops and asks you; **Allow automatically** only allows the action if the automatic review finds no other problem; when both kinds of rule match, **Ask first** wins. Each kind allows up to 20 rules, each up to 1000 characters. Rules are saved to your account and apply on both desktop and mobile.

Keep each rule narrow, targeting one specific action and scope, for example:

- Ask first before sending any external email.
- Ask first before changing a production dashboard.
- Allow automatically when running `git status` in `/workspace/reports`.

Don't write wide-open rules like "allow everything in the browser." With Auto Review off, the Bot acts directly without checks (your rules are hidden but kept). This is not recommended.

## 5. Handing passwords and logins to the Bot safely: Vault

The Bot **doesn't need to see your password** to sign in to a website. Its order is: first the logins saved in **Vault** → then a connected password manager (such as 1Password) → if neither has it, it pops up a **Secure Form** to ask you. Values from Vault and Secure Form are filled into web pages "by reference."

### Saving items to Vault

1. Open **Settings → Vault** (available on desktop and mobile) and click **New item**.
2. Choose **Login**, **Card**, or **Contact info**.
3. Fill it in and save:
   - Login: enter **Website**, **Username or email**, and **Password**, then click **Save login**.
   - Card: use **Scan with camera** or **Upload a photo** to recognize it automatically, or enter it by hand, then click **Save card**.
   - Contact info: name, address, phone, email, then click **Save contact info**.

In **Hints** you can tell the Bot when to use an item, such as "use this card for work purchases." Vault requires Grok Bot 0.75.2 or later. Vault covers the whole account: every Bot can use it, and it can't be limited to a single Bot.

**Import from another password manager (desktop)**: First export a CSV from 1Password, Chrome/Edge, Safari/Apple Passwords, Firefox, Bitwarden, or LastPass. Then go to **Settings → Vault → New item → Import from CSV…**, click **Choose CSV file** to pick the file (under 5 MB, read only on your machine and not uploaded), review the list, and click the import button. The exported CSV holds plaintext passwords, so **delete it immediately after importing**.

### Providing something on the spot in a conversation: Secure Form

When the Bot needs information only you can provide, it shows a **Secure Form** in the conversation, stating which website it will be filled into (e.g. "Never shown to your Bot. Filled directly to example.com."). What you enter goes straight into the page, and the Bot can't see it.

- Check **Securely save to Bot's vault**: it is saved to Vault and used automatically next time.
- Leave it unchecked: it is used only in this conversation and expires afterward.
- Forms without this checkbox save directly to Vault.

When done, it shows **Filled into the page. Secret values were never shown to your Bot.**

### API keys and other secrets

When the Bot needs an API key, a **secure key card** appears: the input is masked, and after you click **Save securely** it shows **Saved**. The value is never written into the conversation or shown to the model. Saved values are "write-only": you can't view the original afterward. Passwords in Vault stay hidden, and cards show only the last four digits. An empty input box doesn't mean the value was deleted.

::: warning Three red lines
Don't paste passwords, one-time codes, or API keys into regular chat, shell commands, or files on the computer. And don't type passwords while demonstrating with **Teach a task**.
:::

### When a form can't handle it: you take over

For single sign-on, passkeys, captchas, confirmation on another device, QR codes, or card verification, the Bot hands the computer to you:

1. Click **Take over** on the request, or open the computer and click **Take control**.
2. Complete only this one sensitive step.
3. Click **I'm done**, then tell the Bot to continue.

The signed-in session stays on the cloud computer, and all your Bots can use it afterward. If you use a hardware key like a YubiKey, turn on **Use hardware security keys** in **Settings → General → Security key** (on by default on macOS and Windows; not yet supported on Linux). It asks you every time it is used.

## 6. Payments: if you want to approve every one yourself, don't save cards

A card saved in Vault **is filled automatically at checkout without asking you each time**, and no setting changes that to per-payment approval. To confirm every payment yourself:

- When the Bot asks for a card through a Secure Form at checkout, **don't check** **Securely save to Bot's vault**;
- For cards already saved, go to **Settings → Vault**, select the card, and click **Remove**.

When the Bot buys something through an order card, it only pays after you click **Pay**; when no card is saved, it asks you to approve the exact total in the conversation. In **Settings → Vault** you can also connect wallets such as Link, X Money, and Shop Pay, and set a **Default payment method**.

## 7. Privacy and access control

**Local computer permissions**: The cloud computer and the Mac/Windows machine in front of you are two different things. In **Execution on this computer** under **Settings → Computer → Your computer**, choose **Ask every time** (default), **Always allow**, or **Never allow**. Unless the Bot truly needs to work with your local files, we recommend **Never allow**.

**All Bots share one cloud computer**: Files, browser sign-in state, and command-line credentials are shared across all your Bots, so don't treat "splitting into different Bots" as a security boundary. Sign out of services when you're done, and delete sensitive temporary files once the work is finished.

**Sharing a Bot doesn't share your computer or logins**, but still don't put secrets, customer data, or internal URLs in a Bot you plan to share.

**Account data settings**: Grok Bot uses your Grok Build account's authentication and data settings. It requires data storage to be on and doesn't support Legacy Privacy Mode; whether data is used for training follows your account privacy settings. For exact terms, refer to the official [privacy policy](https://cursor.com/privacy) and [security information](https://cursor.com/security).

**When you no longer need a project or login, clean up in this order:**

1. Pause or delete the related routines.
2. Sign out of the related websites on the shared computer.
3. Uninstall the connectors and revoke authorization in the source service.
4. Delete sensitive project files in `/workspace`.
5. Hide or delete Bots you no longer need (deleting a Bot doesn't delete files or browser sessions on the shared computer).
6. To delete your account, follow the process in account settings.

::: tip Principle of least privilege
Connect only the tools your workflow needs; start with read-only tasks and drafts; always keep sending, publishing, purchasing, deleting, and changing production behind approval; regularly review installed connectors and running routines.
:::

For more details, see the official docs: [Approvals, security, and privacy](https://docs.grok.com/grok-bot/approvals-security-and-privacy), [Vault](https://docs.grok.com/grok-bot/vault)
