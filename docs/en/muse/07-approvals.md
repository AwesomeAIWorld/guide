---
title: Permissions, approvals, and monitoring
---

# Permissions, approvals, and monitoring

After reading this, you'll be able to tell Muse's read actions from write actions, set default approval levels in `Settings` → `Permissions`, understand each approval option, and keep track of what it's doing through its status, the `Activity log`, and `Upcoming`.

## 1. First: you're responsible

Muse has multiple layers of privacy and security protection and checks with you before sensitive actions like payments or purchases. But Meta says plainly that "no automated system is perfect": because Muse acts for you, you're responsible for guiding it carefully and approving its actions, reviewing its activity, and only granting access you're comfortable with.

Meta's five recommendations:

1. **Control what it accesses**: You choose which information and Connectors it can reach and what actions it can take. Start with low-risk tasks.
2. **Oversee its actions regularly** to make sure they match your intentions; you can ask it for the sources behind its answers.
3. **Correct mistakes promptly**: You're responsible for fixing errors, including with third-party services or recipients.
4. **Review your permissions periodically**: Check which Connectors it can access and their default permissions, and adjust.
5. **Comply with the Muse Terms**: They set out your responsibilities and what you must not use Muse for.

## 2. Read vs write actions

- **Read actions** let Muse view your information, like checking your calendar or reading an email.
- **Write actions** let Muse make changes and manage information for you, like sending a message or making a purchase.

Muse learns over time which decisions need your sign-off.

## 3. Set default permissions

Go to `Settings`, then tap `Permissions`. You can manage three areas:

| Area | Option | Effect |
| --- | --- | --- |
| `Connectors` | `Ask for some actions` | Asks before every write action and important read actions |
| | `Always ask` | Asks before any action |
| `Web access defaults` | `Ask for some actions` | Asks when your information may be shared or it visits an unfamiliar website |
| | `Always ask` | Asks before accessing any website |
| `Manage permissions` | `Connectors` | Manage permissions per Connector |
| | `Artifacts and scheduled tasks` | Manage approvals for each scheduled task and artifact |
| | `Allowed websites` | See which websites you've allowed and revoke permission |

::: tip Tip
If unsure, start with `Always ask` and loosen things one by one as you get familiar. Anything you've loosened can be revoked under `Manage permissions`.
:::

## 4. Approval options

When Muse asks for approval under your settings, you may see:

| Option | Meaning |
| --- | --- |
| `Allow once` | Proceed this one time |
| `Allow for this task` | Allow this type of action for the entire task |
| `Allow for this site` | Allow this type of action on this website in the future without asking |
| `Always allow` | Allow this type of action for this Connector in the future without asking |
| `Deny` | Don't proceed this time |

If unsure, tap `See task details` first, then decide.

## 5. Keep track of what it's doing

1. **Status**: The assistant avatar at the top of the screen shows live status, like "Is working", "Making something", "Is updating memory".
2. **`Activity log`**: Tap the assistant icon to see a chronological record of actions it has taken and permissions you've given; skills used and call transcripts are here too.
3. **`Upcoming`**: Tap the assistant icon to see scheduled tasks and reminders.
4. **`See task details`**: Tap it on any permission request for more task details.
5. **`System Files`**: Browse them for a deeper look into its activities.

## 6. When something goes wrong

- **Undo or stop**: Ask it in chat to undo or stop some actions, like reading a website or comparing prices. Others, like sending an email, can't be reversed, just as if you'd done them yourself, so keep your defaults under review.
- **Disconnect Connectors**: Any time, to prevent future actions; see [Connectors](./05-connectors).
- **Reset**: Resetting Muse permanently deletes all information, chat history, files, and active tasks.

::: warning Note
Reset can't be undone. For the steps and how to export a backup first, see [Privacy, security, and data management](./15-privacy-data).
:::

## 7. What you can't use Muse for

See the Meta AI Terms of Service and the Muse Terms of Service. Feature articles also repeat that you can't use Muse to harass, stalk, scam, or pursue criminal activity.

::: tip Approval highlights by feature
- Purchases: always approved by you before completion; see [Shopping](./06-browser-payments).
- Phone calls: approved before every call; see [Phone calls](./11-phone-calls).
- Email: approved before sending; sensitive-topic emails need approval even when sent to yourself; see [Muse email](./10-email).
- Mac: confirms before sending a message, purchasing, or deleting; see [Mac](./12-mac).
:::

More details in the official Help Center: [How Muse works with your guidance and approval](https://www.meta.com/help/superintelligence/1385290430137537/)
