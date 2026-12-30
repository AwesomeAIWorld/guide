---
title: Get started
---

# Get started

This guide walks you through: install the app → sign in → meet your first Bot → send your first task → have it run automatically on a schedule.

## 1. Install the desktop app

1. Go to [grok.com/product/bot](https://grok.com/product/bot), download Grok Bot, and open it.
2. Supported on macOS (Apple silicon and Intel), Windows (x64 and Arm64), and Linux (x64 and Arm64).

The app checks for updates automatically; if you installed on Linux with `.deb` / `.rpm`, it updates through your system package manager instead.

::: tip Team members
If you're on a team, you can ask your admin for the install link.
:::

## 2. Sign in

Grok Bot has no separate account; it uses your Grok Build account (via the unified SpaceXSI sign-in, so the page may show a Grok or SpaceXSI logo).

1. On the welcome screen, click **Sign in**.
2. In the browser window that opens, choose a sign-in method available to your account.
3. Complete all the steps as prompted, then return to Grok Bot.

Some common situations:

- **Your company uses single sign-on (SSO)**: sign in as usual; your Grok Build SSO settings carry over.
- **You have a self-serve Grok Business seat**: in the browser, choose **Sign in with Grok** and sign in to the Grok account that holds the seat.
- **You have access through a SuperGrok or X Premium+ subscription**: you need to link your Grok account. On desktop, click **Link Grok Account** on the [Get Started with Grok Bot](https://cursor.com/bot/onboarding) page; on mobile, tap **Link Grok Account** on the access screen, sign in to Grok, then tap **Finished Linking? Refresh My Status**.
- **Your account has Privacy Mode (Legacy) on**: Grok Bot needs cloud data storage, so the app will prompt you to switch to Privacy Mode first.

::: warning Note
Signing in only verifies your identity. It does not merge your X, Grok, and Grok Build accounts, and it doesn't change your plan. You must already have a plan that includes Grok Bot (such as Premium, Super, or Ultra on The X Subscription). See [What is Grok Bot](./01-what-is-grok-bot#subscription-requirements).
:::

If sign-in fails: make sure the app is up to date; start sign-in again from the app and follow every browser prompt; if you have several accounts, make sure you picked the right one. If it still errors, contact support with the target account's email, the full error message, screenshots, your platform and app version, and the steps you took before the error.

## 3. Meet your first Bot

After a short intro, the app automatically creates your first Bot, named **Grok Bot**, and opens a conversation with it.

You can also start from a ready-made Bot in the marketplace, for example:

- [Overheard](https://grok.com/marketplace/bots/overheard): watches Reddit, Hacker News, news sites, and X for mentions of your name, brand, or URL, sends a weekday briefing, and never posts for you.
- [Tradbot](https://grok.com/marketplace/bots/tradbot-2): watches your personal email and calendar so school forms, bills, and event RSVPs don't slip through; it drafts replies but never sends them on its own.
- [Pitch Deck Coach](https://grok.com/marketplace/bots/pitch-deck-coach): reviews your fundraising deck, points out how investors will read and challenge it, and helps you revise.

To create another Bot: click **New Bot** (the **+** button) at the top of the sidebar, or press `Cmd/Ctrl+N`, give it a name, and click **Create**. See [Create and manage Bots](./03-bots).

::: tip Give it a role in the first message
In your first message, tell the Bot what it's responsible for and have it remember how you want things done. A Bot that handles one job builds up more useful context than an assistant that handles everything.
:::

## 4. Send your first task

Brief it like a coworker, covering four things: **the result you want**, **which materials to use**, **any constraints**, and **when to check with you first**. For actions that need your approval, the Bot shows an approval card and waits.

You can copy these official examples directly:

**Morning briefing**: sum up changes and flag what needs you; draft only, don't send.

> Sum up what changed since yesterday in my inbox, calendar, Slack, and docs, and flag what needs me. Draft it as a post for #team; don't send it.

**Inbox triage**: urgent email first, with drafted replies for the urgent ones.

> Sort my unread email into urgent, needs a reply, and FYI. Draft replies to the urgent ones and don't send anything.

**Competitor tracking**: a list of what competitors launched or repriced this week.

> Check these three competitors for anything they launched or repriced this week. Send me a short list with links and what it means for our messaging.

**Travel planning**: pick the two best flight and hotel options, without booking.

> Find flights to Austin for Thursday, back Sunday, with no red-eyes, and a hotel near downtown. Send me the two best options; don't book anything.

If you'd rather not type: on desktop click **Start voice input** (`Cmd/Ctrl+D`) to dictate, on mobile tap **Start dictation**; for a live conversation, click **Start voice chat**.

### When a task needs to sign in to a website

The Bot looks for login details in this order:

1. Logins you saved for the Bot in [Vault](./08-approvals-and-vault)
2. A connected password manager, such as 1Password
3. If neither has it, it sends you a **Secure Form** to fill in

It never sees the password, and the signed-in session usually stays on the Bot's computer so it doesn't have to sign in again next time. For steps the form can't handle, like single sign-on or passkeys, it hands the computer to you: on the request, click **Open computer**, then **Take control**, finish that step, and tell the Bot to continue.

## 5. Turn it into a routine

1. Review the result, and tell the Bot what to change and which preferences to keep (such as the report format).
2. Once you're happy with the result, just ask it to do this on a schedule.
3. It becomes a routine that runs automatically at the set time. See [Skills and routines](./07-skills-and-routines).

## Next steps

- Connect more of the apps you use. See [Apps and computer](./06-apps-and-computer).
- Hand recurring work to a dedicated Bot. See [Create and manage Bots](./03-bots).
- On your phone, install Grok Bot from the App Store or Google Play and sign in with the same account to get messages, approve actions, and pause or resume routines. See [Mobile](./10-mobile).

If something goes wrong, quit and reopen the app first; if that doesn't help, check the [FAQ](./13-faq).

For more details, see the official docs: [Get started](https://docs.grok.com/grok-bot/get-started)
