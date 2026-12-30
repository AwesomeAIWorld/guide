---
title: Skills and routines
---

# Skills and routines

Grok Bot turns "something you did once" into a repeatable, even automatic, process using two things:

- **Skill**: a reusable set of instructions: steps, decision rules, output format, and which actions must be checked with you first.
- **Routine**: tells one particular Bot **when** to do it: on a schedule, or immediately when something happens in an app.

The officially recommended order: do it manually once → save it as a skill once it's stable → finally hand it to a routine to automate.

## 1. Save a finished task as a skill

Right after you and the Bot get something done, ask it in the conversation to save it, for example:

> Save the process we just used as a skill called "Weekly customer health check." Spell out the data sources, the criteria for flagging risk, and the output format, and require that I approve before anyone contacts a customer.

A good skill should spell out these 6 points (you can list them for the Bot directly):

1. When to use it
2. Which inputs and permissions it needs (apps, logins)
3. The order of steps
4. How to check the result is correct
5. What it delivers at the end
6. Which actions need your approval

When you want to use it later, **call it by name**, such as "Run the 'Weekly customer health check' skill." Type `@` to pick Bots, groups, routines, and apps.

::: tip A Bot can't find a skill?
Your private skills are one library shared by all Bots, but each skill has to be turned on per Bot. Open **Connect apps** in the sidebar, click the connected count next to the title, and enable it for the current Bot under **Private skills**.
:::

**Connect apps** in the sidebar also lets you discover and install officially supported apps and packaged skills. Note: skills can be used on any Bot, but for a particular Bot to actually run one, it may also need the corresponding app or login.

### Teach it by demonstration (Teach a task)

If you see **Teach a task**, you can demonstrate a browser workflow instead of describing it step by step:

1. Open a one-on-one conversation with a Bot, along with its computer view.
2. Click **Teach a task**.
3. First explain what result you're about to demonstrate.
4. Do it yourself once.
5. Stop recording and review the skill the Bot generates.
6. Test it with a harmless example before considering a schedule.

Recordings are up to 10 minutes and capture only visible on-screen actions, not the microphone. The generated skill is just a draft, so remember to add decision rules, what to do on failure, and where to stop and wait for your approval. Don't reveal passwords while demonstrating; sign in through the secure handoff flow (see [Approvals, privacy, and Vault](./08-approvals-and-vault)). This feature is rolling out gradually; if you don't see the button, have the Bot generate the skill from a written description and tasks it has already completed.

## 2. Create a scheduled routine

Go to **the Bot that should own this job** and describe it in one sentence. An example you can copy and adapt:

> Every weekday at 8:00 AM, use the "Daily customer risk" skill to check the current customer list and post a watch list with links in this conversation. Don't contact any customers. If a data source won't open, report the failure instead of using old data.

Before sending, check that the sentence includes:

- Which Bot owns it
- The schedule and time zone
- Where the data comes from
- The expected result
- Approval boundaries (what it must not do)
- What to do when a data source is missing

The Bot creates the routine, which appears under that Bot's routines and **runs in the cloud, even with your laptop closed**. On mobile you can also open the Bot's profile and tap **Add routine** under **Routines**; the app starts the message with "Set up a routine to" for you, and you finish it and send.

### Watch the time and time zone

- The time zone comes from **Timezone** under **Bot** in **Settings**; **Auto-detect** follows your current computer. To run on another region's time (such as where your company is), pick a time zone manually.
- Describe times in plain language: "every weekday at 8 AM," "every 2 hours." After it's created, open the routine and check **When to run**, which shows the saved schedule in words; if it's wrong, click **Edit** and tell the Bot how to fix it.
- A new routine **doesn't run right away**; it waits for the next scheduled time. For example, if you create "every day at 8:00" at 8:05, it first runs tomorrow at 8:00. To try it immediately, use **Test**.

## 3. Create an event-triggered routine

A routine can also start "when something happens." Again, just tell the Bot the event and what to do:

> When a message in the `#customer-escalations` channel contains both a ticket link and "needs repro," open the ticket, reproduce the issue in staging, and post the repro materials in this conversation. Never reply in Slack without my approval.

The Bot picks a suitable trigger itself. Officially supported triggers include: schedules, Slack, GitHub, Teams, Linear, Sentry, PagerDuty, email sent to the Bot's dedicated mailbox, new Gmail messages, webhooks, and "watch an app or web page for changes."

Practical tips:

- **Keep the scope narrow**: name one channel, repo, project, or sender, and say which events count. For example, "only Linear issues from the Payments team," "only emails with invoice in the subject." Triggering on every message in a busy channel wastes usage.
- **Slack triggers** require inviting the Grok Build app (or the Bot's own Slack app) into the channel, or they'll never fire; they also don't receive DMs. If an account connection is missing, the Bot shows a card asking you to connect it.
- **Watching web pages**: for example, "Tell me when the price on this page changes." By default it checks every 10 minutes, web pages at most every 15 minutes, and all routines combined can watch at most 5 web pages; the Bot checks once before saving, and whatever is there at that point counts as "already seen."
- **Webhooks**: open the routine's **Webhook** section to copy the URL, the secret, and the `Authorization: Bearer <key>` header. A `200` response only means it was received, not that it finished running; check the Bot's conversation for the result.
- Triggers only apply to **new activity from then on**; they don't backfill past events.

## 4. Have multiple Bots hand off

When a job has several stages, each needing different expertise, you can have Bots hand off to one another. A Bot can send another Bot an asynchronous message; the other Bot wakes up, does its part, and replies, and you can see the handoff in the conversation.

**Option 1: Create a group and assign one owner per stage.** Use **New chat** (or `Cmd/Ctrl+Shift+N`) to create a group chat, add 2–6 Bots in **To:**, then send an opening message with clear roles:

> @Researcher gather the material and attach a link to every conclusion. @Writer turn the results into a launch draft. @Reviewer check the draft against the material and list only the issues that must be fixed. Don't publish anything.

**Option 2: Have a Bot pass it on directly in a one-on-one conversation.** For example: "Once the data is ready, hand it to @Reviewer for a review, and tell me when the review is done."

When handing off, remember:

- **Give each stage only one owner**; parallel handoffs cause duplicate work and floods of messages.
- Every Bot reply (including messages in groups and between Bots) counts toward usage, so fewer Bots in a group saves more.
- If you don't want them messaging each other, just say "Don't contact other Bots, ask me first," and have each Bot remember the rule; there's no toggle for this.
- Approval cards and password/login requests don't appear in groups; they appear in the relevant Bot's own conversation.

## 5. Test first, then let go

After creating or changing a routine, open it on desktop and click **Test**. The button shows **Running…** until it finishes, and the result appears in the Bot's conversation. For a routine without a **Test** button, first have the Bot do it manually in the conversation with safe inputs, then keep an eye on its first real run.

::: warning Note
Testing is the real thing: it opens websites, changes files, calls connected tools, and uses up usage. Use safe inputs and put every "write" action behind approval.
:::

When checking, look at: whether it pulled the latest data, whether the format is right, whether every action has a traceable source, whether it stopped for your approval where it should, and whether failures are clearly reported.

## 6. Manage routines

- **View**: on desktop, click the Bot's name at the top of the conversation to see all routines in the **Details** tab; each row's toggle pauses/resumes it. On mobile, on the Bot's profile, **Run history** shows whether each recent run is **Running**, **Succeeded**, or **Failed** (with the failure reason).
- **Edit**: open the routine and click **Edit**. This creates a message starting with "Edit your routine:"; add what you want changed and send it. You can also right-click a routine and choose **Pause** / **Resume**, **Test**, **Edit**, or **Delete**.
- **Delete**: once deleted it no longer runs, and this can't be undone; deleting a Bot also deletes its routines.

**Routine didn't run?** Check in order: whether it's **Paused** (on mobile, whether **Active** is on); whether the time and time zone in **When to run** are right; whether a new routine simply hasn't reached its first scheduled time; whether the event is new and matches the filter.

**Saving usage**: every run uses up usage, and hourly runs, short intervals, or Slack triggers on busy channels can burn a week's allowance in a day. When usage is tight, first pause routines you don't need, then have the Bot widen the intervals and narrow the trigger conditions. If you're away for a long time, Grok Bot may ask whether to keep running routines and pause them if you don't respond, so check them when you're back.

::: tip Best practices
Automate the "prep work" before automating the "execution"; let the Bot draft, check, and recommend first; always require approval for sending, buying, deleting, publishing, or changing production systems; spell out what to do when data is missing or stale; and retest when a website or data format changes.
:::

For more details, see the official docs: [Skills and routines](https://docs.grok.com/grok-bot/skills-routines-and-automations), [Routine triggers](https://docs.grok.com/grok-bot/routine-triggers)
