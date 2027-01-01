---
title: "Connectors: Gmail, calendars, and custom services"
---

# Connectors: Gmail, calendars, and custom services

After reading this, you'll be able to connect apps like Gmail and your calendar to Muse, know what Muse reads once connected, disconnect at any time, and understand the caveats around Meta's own Connectors (including the ad-related Interests Connector) and custom connectors.

## 1. What Connectors are

You can connect Muse to apps and services provided by Meta or third parties. These are called Connectors. Once set up, Muse gets new abilities, like seeing your calendar or writing an email.

## 2. Connect a Connector

The fastest way is to ask Muse, for example "Connect my Gmail". Or do it manually:

1. Go to `Settings`, then tap `Connectors`.
2. Tap `Connect` next to the Connector you want and read the information.
3. Tap `Continue` to authorize the connection.
4. Follow any additional login or authorization steps.

While connected, Muse exchanges information with the Connector relevant to the tasks you give it. Connectors may have their own terms and privacy policies governing how they use what they receive.

## 3. What Muse reads once connected

- Muse is designed to exchange only the data needed for a Connector to work for you.
- Some Connectors share information **proactively**: calendar Connectors can update Muse automatically when your schedule changes, and connecting email may allow Muse to read new emails so it can help you keep up with what's important. Connectors that do this are identified before you connect them.
- Muse won't download your whole inbox unless you ask it to.
- You can manage whether Muse can read new emails at any time in `Settings`.

## 4. Control what a Connector can do

- By default, Muse won't take many important actions, like sending an email, without your approval.
- Many Connectors can be set up so Muse can only retrieve data, not take actions (like sending a calendar invite).
- Change when Muse asks for approval in `Settings` → `Permissions`, including per Connector. See [Permissions, approvals, and monitoring](./07-approvals).

## 5. Disconnect a Connector

Disconnect at any time in `Settings` → `Connectors`. Muse then stops exchanging data with it.

::: warning Note
Disconnecting isn't deleting: information Muse previously used for tasks with that Connector might still remain in its memories and your conversation history. To clear it, ask Muse to forget those interactions; see [Privacy, security, and data management](./15-privacy-data).
:::

## 6. Meta Connectors

- **Facebook, Instagram, and Threads**: Connected automatically if those accounts are in the same Accounts Center as Muse. Nothing to set up. Manage your accounts any time in Accounts Center.
- **Interests Connector**: Lets Muse create and share a summary of your interests and shopping preferences to personalize content, suggestions, and **ads** on the accounts in the same Accounts Center.

::: warning Interests Connector dates
- Signed up for Muse **before** December 22, 2026: you don't have this summary, but you can connect the Interests Connector any time.
- Signed up **on or after** December 22, 2026: the Interests Connector is **connected automatically**.
- Even if connected, the summary won't be used to personalize ads before March 31, 2027, giving you time to review or edit Interests.md or disconnect.
- Connecting or disconnecting it doesn't otherwise change how your information is used across accounts in your Accounts Center, including to personalize content and recommendations.
:::

To disconnect the Interests Connector:

1. Go to `Settings`, then tap `Connectors`.
2. Select `Interests Connector`.
3. Select `Disconnect`, and confirm it is disconnected.

If you delete the Interests summary file, the Connector is automatically disabled. Consistent with partner agreements, Connector partner data is excluded from the Interests Connector.

## 7. Custom connectors

If the service you want isn't in the Connector list, ask Muse to create a Custom Connector. Muse guides you through the process, which can involve retrieving API information from the service. These credentials are kept in Muse's Secure Credentials Store.

::: warning Note
Meta doesn't review custom connectors or how they use your information. Grant access with caution and review the provider's privacy policies.
:::

## 8. Other notes

- For Connectors like Apple Health or Android SMS, after setup you manage Muse's access in your **device settings**.
- When connecting to Google, use of information received from Workspace APIs adheres to the Google User Data Policy, including the Limited Use requirements.
- On a Mac, if a service has both a Connector and an installed app, Muse uses the Connector; see [Let Muse use your Mac](./12-mac).

More details in the official Help Center: [How Muse works with Connectors](https://www.meta.com/help/superintelligence/1687253048996149/)
