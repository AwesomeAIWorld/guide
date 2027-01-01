---
title: Web browsing, the Chrome extension, and shopping
---

# Web browsing, the Chrome extension, and shopping

After reading this, you'll be able to have Muse book, fill out forms, and watch prices in its built-in browser while you observe and take over at any time; install the Muse Chrome extension to work in your own Chrome; and understand the two ways it pays for you and what you're responsible for.

## 1. What the built-in browser can do

Your chat with Muse includes a web browser that both you and Muse can control. It works much like Chrome or Safari and can help you and Muse with:

- Booking appointments;
- Making purchases on your behalf;
- Filling out online forms;
- Keeping an eye on things, like price drops.

## 2. How logins are protected

- Credentials like usernames and passwords used while browsing are stored in a Secure Credentials Store. Muse can use it to complete an authorized action without the AI model seeing information like passwords.
- When browsing for you, Muse may accept essential cookies on third-party websites.

## 3. Approvals, watching, and taking over

Muse asks you to confirm before certain important browser actions, like making a purchase. When it asks, you can review the proposed action before allowing or denying it. Adjust which browser actions need approval by default under `Web access defaults` in `Settings` → `Permissions` (see [Permissions, approvals, and monitoring](./07-approvals)).

You're responsible for overseeing what Muse does in the browser. While it's using the browser, you can:

1. Tap `Open browser` in the chat to open a viewing window and watch what it's doing.
2. Select `Take control of the browser` to pause Muse and take over.
3. Select `Stop the task` to terminate what it's doing in the browser.

You can also ask in chat what it has done, for example:

- "Show all URLs you have visited in the last week"
- "Show me the cookies you've accepted"

## 4. The Muse Chrome extension

The extension puts Muse in Chrome's side panel: you can chat with it from any page, and it browses using **your personal Chrome**. Muse's tabs open in their own group, and it can only take actions in those tabs.

Install and sign in:

1. In `Chat`, ask Muse to download the Chrome Extension.
2. Sign in to your Muse account.

What it can't see: your saved passwords, browsing history, or Chrome settings. Passwords on a webpage are also removed from the text before Muse reads it.

::: warning Before using your own Chrome
- Muse can use any website you're already logged into without asking for your login details again. Log out of accounts you don't want it to use **before** connecting the extension.
- When Muse uses your Chrome, the browser and sites it visits may collect information based on its activity and attribute it to you.
- Muse's activity may show up in your Google account and browsing history, and may affect the ads, recommendations, and content you see on and off Meta Company Products.
:::

You stay in control:

- Watch what Muse does through the open browser window.
- To pause or take over: click on the page, press `Esc`, or move the tab out of the Muse tab group.
- When Muse finishes a task, it gives control of Chrome back to you.
- Uninstall the extension any time from Chrome's extension settings.

## 5. Let Muse shop and pay for you

Muse can help you make purchases online, and it **always asks for your approval before completing a purchase**. All orders are fulfilled by the merchant you buy from.

::: warning Note
Purchasing ability varies by your location, the merchant, and the checkout flow. Always verify the purchase details and the merchant's terms on the merchant's site before approving.
:::

Two ways to pay:

| Method | How it works | Key points |
| --- | --- | --- |
| Link by Stripe (recommended) | Issues a one-time card number for each purchase, so your real card number stays private | Stripe offers coverage for eligible purchases for damages, theft, loss, price drops, and returns; see Link's coverage details |
| Log into your account and pay with a saved card | Muse logs in for you with credentials from the Secure Credential Store and places the order | It still asks for approval before completing. Supervise it while it's logged in and verify all details before approving. In the browser you can see the site as Muse sees it before any transaction |

::: warning You're responsible
You're responsible for all transactions Muse makes on your behalf. Watch for email confirmations, receipts, and statements.
:::

## 6. Data from browsing

Your interactions with Muse can include information from services it uses for your tasks. You decide whether Meta can use your interactions to improve its AI models; change it any time with the toggle in `Settings` → `Data controls`. See [Privacy, security, and data management](./15-privacy-data).

More details in the official Help Center: [How your Muse agent browses the web](https://www.meta.com/help/superintelligence/2124746764949121/), [How Muse works with payments](https://www.meta.com/help/superintelligence/1436362127544482/)
