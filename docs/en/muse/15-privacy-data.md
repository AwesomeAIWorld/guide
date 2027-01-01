---
title: Privacy, security, and data management
---

# Privacy, security, and data management

After reading this, you'll know where Muse stores your data and what a Confidential VM protects, how to turn off "use my data to train AI", how the Interests Connector relates to ads, and how to delete, forget, reset, export, and report problems.

## 1. Where your data lives

- Muse runs in a virtual machine (VM) in the cloud, where it keeps the information you share and the things you create together.
- Every user's VM is isolated so no one else's agent can access it, and Muse keeps backups to protect your history from data loss.
- When you connect an app or service, credentials like usernames and passwords go into a Secure Credentials Store; the AI model doesn't see your password. Before Muse uses credentials, the request goes through checks to confirm that Muse is connecting to the intended service, that you connected or authorized the service, and that you gave Muse permission for that type of action.

## 2. Secure VM vs Confidential VM

A Confidential VM runs on specialized hardware so Muse can work without anyone else seeing what it's working on, **including Meta**. With one, Meta can't see your conversations with Muse, Muse's memories, the files and artifacts you create, or what Muse does for you (except as listed below), and because it can't see it, it can't use it, including for AI training.

What Meta can still see:

- **How your VM is running**: metadata like software version, uptime, errors, timing, and usage (including tokens), tied to your account to keep it working and bill you correctly.
- **Which services Muse connects to**: which service, when, and how much data was exchanged, but not what was exchanged.
- **Data exchanged with other Meta Products**: when Muse connects to Facebook, Instagram, Messenger, Threads, etc., that data is visible to Meta under the Meta Privacy Policy.
- **What you send Meta**: thumbs up or down, bug reports.
- **Connectors that can't be kept confidential**: some must connect through Meta, so the data is visible to Meta; these are clearly labeled non-confidential.

::: warning Conflicting sources
"How Muse handles your privacy, safety and security" says Muse users will have the choice of a Confidential VM "**in the future**", while "Learn more about Confidential Virtual Machine for Muse" and "How to manage your Muse data" describe choosing and switching as available now. The articles were updated around the same time ("a week ago" and "4 weeks ago"). Go by the options your app actually offers.
:::

**Switching from a Secure VM to a Confidential VM** (any time), you choose one:

- **Move your existing data**: transfers chats, tasks, files, and memory. For confidentiality, some connectors and devices must be reconnected, and scripts and code aren't migrated. Transfer may take up to one hour.
- **Delete your data and start fresh**: all data including chats, tasks, files, and memory is permanently deleted, and you start over with a new Muse.

To keep a copy, download your data (see "Export your data" below) **before** creating the Confidential VM.

**Switching from a Confidential VM back to a Secure VM**, you also choose: move your data (no longer stored confidentially), or reset and delete everything in the Confidential VM.

::: warning Note
- If your Confidential VM switches back to a Secure VM automatically (for example, if your subscription hasn't been paid), its information is kept for 30 days; you can download it or renew during that time. After 30 days it's deleted automatically.
- Not yet available in a Confidential VM: voice mode, image and video generation, phone calls, Meta glasses integration, sharing Spaces with individual people, and Muse Mail.
:::

## 3. Turn off "use my interactions to train AI"

This setting is **on** when you first use Muse. With a Secure VM, you can change it any time:

1. Go to `Settings`, then tap `Data controls`.
2. Toggle off `Help improve our AI models`.
3. Select `Turn off` to confirm.

- When off, your interactions won't be used for future development and improvement of AI at Meta; **the change also applies to previous interactions**.
- If you leave it on, Meta still removes categories of personally identifiable information like names, email addresses, phone numbers, and Social Security Numbers, and disassociates the interactions from your account.
- With a Confidential VM, your interactions aren't used to develop and improve AI at Meta.

## 4. Muse, Meta ads, and other Meta Products

- Other than the Interests Connector, Muse doesn't share your conversations or VM data with Meta ad systems, even if your Accounts Center includes other Meta Products.
- When the **Interests Connector** is connected, Muse compiles your interests and shopping preferences into a Markdown system file (Interests.md) that's shared with your other Meta Company Product accounts in the same Accounts Center to personalize content, suggestions, and ads. Meta's example: if you chat with Muse about hiking gear for a trip, or search for it in the Muse browser, Muse might note it, and you might see Reels about your destination or hiking gear ads on Facebook or Instagram. It's connected automatically for users who signed up on or after December 22, 2026, and the summary isn't used for ads before March 31, 2027. To disconnect, see [Connectors](./05-connectors).
- Regardless of the Interests Connector, if you've added multiple Meta accounts to your Accounts Center, Meta uses information from Muse to personalize content and recommendations across them (like suggesting Instagram reels or Facebook communities). To avoid this, move Muse to a different Accounts Center.
- If Muse is in the same Accounts Center as Facebook or Instagram, you may see your Muse name and avatar on those accounts.

## 5. Protection against malicious instructions (prompt injection)

Websites, emails, files, and connected services can contain instructions meant to manipulate an AI agent (prompt injection). Muse uses multiple protections, including model training, automated detection systems, and limits on the information and services it can access during a task. Important permission and security checks run separately from the AI model, so they don't depend only on Muse recognizing a malicious instruction.

## 6. Where each kind of data lives and how to delete it

The simplest way is to ask Muse: what it has saved about you, for a file, or to delete something. Or use the app:

| Data | Where to view | How to delete / edit |
| --- | --- | --- |
| Interactions (messages, responses, info from Connectors and Devices) | `Chats` tab | Side chat: select → three dot menu → `Delete` → confirm; single message: tap and hold → `Delete` → confirm; the whole main chat only by resetting Muse |
| Info from Connectors and Devices | Ask Muse in chat | Ask Muse to forget a topic or set of interactions, or disconnect the Connector/Device |
| Goals | `Goals` tab | Tap the goal → three dot menu → `Delete` → confirm |
| Artifacts | `Library` tab | Tap the file to delete or open it to edit |
| System Files | `Library` → `System Files` | Select the file to delete |
| Reminders and scheduled tasks | Assistant icon → `Upcoming` | Ask Muse in chat to update or delete |
| Memory / Soul / Identity / Interests | Assistant icon → `Identity`, etc. | See [Personality, identity, and memory](./03-personality-memory); deleting the Interests file disables the Interests Connector |

::: warning Deleting isn't forgetting
After you delete messages, side chats, or files, Muse may still remember what it learned. To clear it, use the forget skill: ask Muse to forget a person, topic, or matter, and it removes it from its memories and supporting files to the best of its ability. Ask it directly what it remembers, or view MEMORY.md.
:::

## 7. Reset Muse

Resetting returns Muse to its original state and permanently deletes all information, including chat history, files, and active tasks.

1. Go to `Settings` and select `Data Controls`.
2. Tap `Reset Muse` and follow the on-screen instructions.
3. Tap `Reset` to confirm.

::: warning Note
- Reset **can't be undone**, and you also lose Muse's @muse.ai address and its emails. Export your data first.
- The Help Center's data table describes the path as `Settings` → `Data Controls` → `Reset`, while the reset section says `Reset Muse`; go by what you see.
- Deleting your Meta account in Accounts Center deletes all information associated with it, including Muse.
:::

## 8. Export your data

**Download your Muse data** (chats, files, and other agent information):

1. Go to `Settings` and select `Data controls`.
2. Tap `Download your Muse data`.
3. Select `Download` to confirm.

**Export your account information:**

1. Go to `Settings` and select `Account Center`.
2. Tap `Your information and permissions`, then `Export your information`.
3. Select `Create export` to confirm, then choose what to export.

## 9. Report a problem

If Muse does something unexpected or concerning, report it so the team can investigate:

- **Web**: Click `Settings` in the lower left corner and select `Report an issue`.
- **App**: Shake your phone to open the reporting sheet, select `Submit a report`, complete the form, then `Submit`; or open the `Chat` tab, tap the menu icon in the top left → `Settings` → `Report an issue`.

## 10. Safety standards

Muse follows safety standards governing both what it says and what it does, designed for example to prevent it from producing harmful or illegal content; assisting with unlawful activity such as fraud, scams, or obtaining illegal goods; taking actions that could harm you or others; and sexualizing minors or facilitating harm to them.

More details in the official Help Center: [How Muse handles your privacy, safety and security](https://www.meta.com/help/superintelligence/1047255454427887/), [How to manage your Muse data](https://www.meta.com/help/superintelligence/2225571704857152/), [Learn more about Confidential Virtual Machine for Muse](https://www.meta.com/help/superintelligence/947796291517569/)
