---
title: "Autopilots and Issue Wakeups: Let Work Run on Its Own"
---

# Autopilots and Issue Wakeups: Let Work Run on Its Own

After reading this, you can use an Autopilot to hand out work automatically on a schedule or from a webhook, and set a wakeup on an issue so an agent comes back to it at a set time or once something happens.

## Pick the right tool first

| You want | Use |
|---|---|
| A daily progress summary, a periodic dependency check, an agent kicked off by an outside event | **Autopilot**: each trigger starts new work and can create a new issue each time |
| An agent to come back to the **same** issue after a while or once something happens | **Issue wakeup**: the rule lives on that issue and ends when the issue does |

## 1. Create an Autopilot

1. Open **Auto** in the app rail and pick a template or start from scratch.
2. Fill in:
   - **Name**: what this Autopilot is responsible for;
   - **Runbook**: the goal, background, constraints, and steps the agent reads on every run;
   - **Assignee**: an agent or a squad;
   - **Project** (optional): which project auto-created issues go into;
   - **Execution mode**: create an issue, or run only;
   - **Subscribers**: members to notify after an issue is auto-created;
   - **Triggers**: a schedule or a webhook.
3. It's enabled by default once saved. Click **Run now** to run the full flow once anytime, without waiting for the schedule.

![Autopilot detail: Runbook, schedule trigger, and the Run now button](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-autopilot-detail.0hrgv5wu-zg3b.webp)

## 2. Choose an execution mode

| Mode | Behavior | Best for |
|---|---|---|
| **Create issue** | Each trigger first creates an issue, then assigns it; discussion, status, and run records all live on the issue | Work the team needs to review, confirm, or follow up on |
| **Run only** | Creates a run directly with no issue; results appear only in the Autopilot's run history | Background work that needs no collaboration record |

The difference shows most when the runtime is offline: **Create issue** still creates the issue and the run starts once the runtime comes online; **Run only** needs the runtime available at trigger time, otherwise that run is recorded as skipped.

## 3. Set a schedule

In the schedule editor, pick the run time, repeat days, time window, and timezone, and preview the upcoming run times. One Autopilot can have several schedules.

![Schedule editor: time, days, timezone, and a preview of the next runs](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/autopilot-schedule.2fy-qmef-fvdb.webp)

For more complex rules, write a standard 5-field cron (minute hour day month weekday):

| Cron | Timezone | Meaning |
|---|---|---|
| `0 9 * * 1-5` | `Asia/Shanghai` | 9:00 on weekdays |
| `*/30 * * * *` | `UTC` | Every 30 minutes |
| `0 3 * * *` | `UTC` | Every day at 3:00 |

Cron has no seconds field, and timezones use IANA names like `Asia/Shanghai`. Before saving, check against the next run times shown on the page.

## 4. Trigger from a webhook

After you add a webhook trigger, Multica generates a unique URL. Send it a JSON object or array to trigger the Autopilot:

```bash
curl -X POST "$MULTICA_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: demo-001" \
  -d '{"event":"build.completed","eventPayload":{"status":"success"}}'
```

- The body must be a valid JSON object or array, up to 256 KiB. The payload is handed to the agent; in Create issue mode it's also appended to the issue description.
- Include an `Idempotency-Key` so retries from the sender don't cause duplicate runs.
- When one source sends several event types, click **Add rule** on the trigger to add filters: enter an event name and an optional list of actions. For example, event `workflow_run` with actions `completed, failed` accepts only those two kinds of results. For an existing trigger, click **Edit webhook** on its row under **Triggers**.

::: warning Note
The token in the webhook URL is the calling credential. Don't put it in public repositories, issues, or screenshots. If it leaks, click **Rotate URL** next to it and update the sender immediately; the old URL stops working right away.
:::

## 5. Check records and handle failures

- Run history shows the trigger source, time, status, the linked issue or run, and the reason for any failure or skip. Webhooks also keep separate delivery records, and a fully processed delivery can be replayed from its detail view.
- A failed run in **Run only** mode isn't retried automatically; the next scheduled run still fires as planned.
- If the past 7 days have at least 50 runs with a 90% failure rate, the system pauses the Autopilot and notifies its creator. Fix the cause, then resume it manually.
- Pausing manually stops schedules, webhooks, and **Run now**. Deleting actually archives it, and history is kept.

## 6. Add a wakeup to an issue

When work stops halfway to wait for a reply, a quote, or sub-issues to finish, use a wakeup instead of chasing it by hand. The rule is stored on the issue, and nothing runs while it waits.

1. Open the issue and click **+** next to **Wakeups** in the sidebar. While the issue has no wakeups that section is hidden; use **Add → Wakeup** at the end of **Properties** instead.
2. After **When**, choose a condition and fill in what it needs. With **At a time → Pick a time** you can type `fri 3pm`; check the local time shown before saving.
3. After **Wake**, choose the agent. If the issue's assignee is an agent you can run, it's preselected.
4. Under **What to do when woken**, write the instruction, for example "Check whether every supplier has sent a quote, and if so, put them in a comparison table."
5. Click **Create**.

Common conditions:

| Condition | Wakes the agent when |
|---|---|
| At a time | In 10 minutes, in 1 hour, tomorrow at 09:00, or a time you pick; wakes once |
| Check regularly | Every hour, every day at 09:00, or weekdays at 09:00; needs an end date |
| Someone replies | A new comment appears on the issue; can be limited to one member or agent |
| A field changes to a value | The status, assignee, label, or a custom property takes the value you chose |
| Sub-issues finish | Every sub-issue is closed (`done` or `cancelled`) |
| A linked PR's CI finishes | CI finishes on a directly linked PR, or the PR merges or has conflicts (CI and conflicts work only for GitHub PRs) |

Conditions other than time also have **Wait up to** (1, 3, 7, or 30 days; 7 by default) and **Then** (at the deadline, by default the agent is still woken and told what it waited for didn't happen; or choose **End without a run** to end quietly).

When a wakeup fires, the agent starts an ordinary run on the issue, reads the issue, comments, and instruction, and normally posts one comment tagged "Wakeup."

::: tip No need to double up
When the assignee is an agent, members' comments already trigger it; and when an issue has sub-issues, there's a built-in system rule that wakes the parent's assignee when they finish. In these cases you usually don't need to add the same kind of wakeup.
:::

## 7. Manage wakeups

In the sidebar's Wakeups section, click a rule to see its details and trigger history. You can turn its switch off, **Wake now** (wake once immediately), edit the instruction (affects later wakeups only), or **Delete** it. To see every wakeup in the workspace, open **Auto** and switch to the **Issue wakeups** tab.

When an issue is done or cancelled, all its wakeups are turned off, and reopening the issue doesn't bring them back.

More details in the official docs: [Autopilots](https://multica.ai/docs/autopilots), [Issue wakeups](https://multica.ai/docs/issue-wakeups)
