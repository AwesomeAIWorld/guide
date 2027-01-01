---
title: Let Muse use your Mac
---

# Let Muse use your Mac

After reading this, you'll be able to grant Muse the macOS permissions it needs to organize files, read info from local apps, and click and type for you; block apps you don't want it to touch; set per-app "read only / interact" levels; and take permissions back.

## 1. What it can do on a Mac

When you use the Muse app on your Mac, your agent can work across your computer to complete what you ask:

| Capability | Meta's example |
| --- | --- |
| Find, organize, and manage the files you ask it to work with | "Pull the three invoices from last month into one folder." |
| Read info from apps like Apple Message, Notes, Reminders, Mail, Calendar | "Summarize my messages from the week." |
| Open and use apps already installed on your Mac | — |
| Click and type for you, completing the task instead of describing it | "Fill in this rental application based on the info from these files" |
| Look at what's on your screen when you ask for help with it | "What's wrong with the spreadsheet I have open?" |

## 2. macOS permissions to grant

To let the agent use your computer, you'll be asked whether to grant these permissions, which are **set and controlled by macOS, not Meta**:

| Permission | Purpose |
| --- | --- |
| Accessibility | Lets the agent click and type for you |
| Screen & System Audio Recording | Lets it see your screen when you ask; it screenshots only the app or window it's working in, not everything open behind it |
| Full Disk Access | Lets it find, read, or update files; covers all files on your Mac, but it only uses the files and app info you ask it to work with |
| Automation | Lets it act in apps that store information locally, like sending messages or deleting notes |
| Notifications | Lets it tell you when a task is done |

## 3. What you see while it works

- You see each action as the agent takes it, and you can stop it and take over at any point.
- Before sending a message, making a purchase, or deleting something, it asks you to confirm.
- When it deletes a file, the file goes to your Trash, where you can restore it.
- For tasks that need your screen, it screenshots the app or window it's working in as it moves through steps, to understand whether its last step worked and what to do next. E.g. asked to start a FaceTime call, it screenshots as it opens FaceTime.
- It doesn't take screenshots when it isn't working on a task you asked for, or for work it does through a Connector.

## 4. Block apps you don't want it to touch

1. Open Muse's `Settings`, then `Computer use`.
2. Add the app to your blocked apps.

When an app is blocked, the agent can't see it in screenshots and can't click or type into it.

## 5. Set access levels for apps that store data locally

Some apps keep your information on your Mac rather than only online, such as messages, notes, and mail, and the agent reads these directly from your Mac. You'll see some of these apps during setup and choose for each:

| Option | Effect |
| --- | --- |
| `Off` | The agent can't use the info that app keeps on your Mac |
| `Read only` | It can read that info when you ask something, but can't do anything in the app |
| `Read and interact` | It can read the info and take actions in the app, like sending a message |

You can also turn off Muse's access to these apps later in `Settings`. Third-party apps use information shared with them under their own terms and privacy policies; review which apps Muse can use and each privacy policy carefully.

## 6. How it works with Connectors

If a service is connected to Muse as a Connector, the agent uses that connection for tasks with that service, even if the service's app is also installed on your Mac. Only when there's no Connector but the app is installed does it use your device to access the app.

::: tip Tip
Meta notes that working through your screen is slower and less reliable than using a Connector. Connect services you use often; see [Connectors](./05-connectors).
:::

## 7. Take permissions back

- **Block an app**: Muse `Settings` → `Computer use`.
- **Turn off some local-data apps**: Muse `Settings` → `Full disk access`.
- **Turn off a single capability** (clicking and typing, file access, seeing your screen, directing apps, or notifications): open your Mac's System Settings → Privacy & Security, and remove Muse's permission for Accessibility, Screen & System Audio Recording, Full Disk Access, Automation, or Notifications.
- **Turn off computer use entirely**: remove all of these permissions in System Settings.

## 8. Data

Your interactions with Muse can include information from the apps and services it uses for your tasks, **including screenshots of your screen**. You decide whether they can be used to improve AI models; change it any time with the toggle in `Settings` → `Data controls`. You can also ask the agent at any time to delete information it has stored from your files, apps, or screen.

::: warning Note
- The agent may be inaccurate or take unexpected actions. Monitor it and intervene as needed.
- Computer use gives it broad reach across your Mac and its apps; only grant access you're comfortable with.
- It sees what's on your screen and in the apps you allow, which may include sensitive information. Close anything you don't want it to see first.
- Your Mac must be on and the Muse app open for the agent to use your computer.
:::

More details in the official Help Center: [How Muse works with your Mac](https://www.meta.com/help/superintelligence/1126304576638594/)
