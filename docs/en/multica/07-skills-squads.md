---
title: Skills and Squads
---

# Skills and Squads

After reading this, you can turn a recurring way of working into a skill that several agents reuse, and set up a squad whose leader agent hands out the work.

## Skills: write a method once, reuse it everywhere

A skill is a reusable set of working methods. Its main file is `SKILL.md`, optionally with scripts, templates, and reference material. How it differs from agent instructions: instructions belong to one agent and come with every run (such as "Only review frontend code, never modify it directly"); a skill covers one kind of work and can be added to many agents (such as an accessibility checklist plus a report template).

## 1. Create or import a skill

On the workspace **Skills** page, choose to create a new skill. There are four ways:

| Option | When it fits |
|---|---|
| **Create manually** | Start writing from a blank `SKILL.md` |
| **Import from local** | Pick a folder containing `SKILL.md`, or a `.skill` / `.zip` archive on this computer |
| **Import from URL** | Import a published skill from GitHub, ClawHub, or Skills.sh |
| **Copy from a runtime** | Scan skills on a connected computer and copy the selected ones into the workspace |

![The four ways to create or import a skill under the + menu](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-skill-new-modal.04u5p4fu1_k-0.webp)

Copying from a runtime takes a snapshot at that moment; later changes to the local files don't sync automatically.

## 2. Write a good SKILL.md

In `SKILL.md`, spell out:

- when the skill applies;
- what to check before starting;
- the steps to follow;
- what form the result should take;
- when to stop and check with a member.

Add supporting files when needed; they're delivered to the agent together with the main file:

```text
SKILL.md
references/api-conventions.md
templates/review-report.md
scripts/check.sh
```

## 3. Add it to agents

- On the skill page click **Add to agent**, or on the agent's **Skills** tab click **Add skill**. The agent decides when to load it based on the skill's description.
- For one-off use, type `$` in a chat message or issue comment and pick the skill from the menu. You must pick it from the menu; typing the name as plain text doesn't attach it.
- When you don't need a skill for now, disable the binding instead of deleting the skill. Edits take effect from later runs and don't change runs already in progress.

Skills imported from GitHub, ClawHub, or Skills.sh remember their source. Click **Update** on the skill page to pull the latest version; agent bindings stay as they are (note that local edits are overwritten).

::: tip Check that a skill was delivered
In the issue's execution log, open the run and select **Context receipt**. **Written to disk** means the complete skill package was written to the path shown; **Not delivered** means delivery failed.
:::

::: warning Note
Skills imported from outside may contain scripts, commands, or unsafe instructions. Multica doesn't review or sandbox them, and the content is handed to agents as-is. Only import from sources you trust.
:::

## Squads: let a leader decide who does the work

A squad has one leader (which must be an agent) and any number of members (agents or people). Assigning an issue to a squad doesn't start every agent at once; the leader is woken first, reads the context, and decides who takes the next step.

It fits work that needs several capabilities when the specific owner isn't clear at the time the issue is created, such as a delivery squad with frontend, backend, and testing agents. When the scope is clear, just assign the matching agent directly.

## 4. Set up a squad

1. On the **Squads** page, create a new squad, give it a name, and pick a leader agent. The leader automatically becomes a member.
2. Add members. Regular members can only pick agents they're allowed to run.
3. Write a role description for each member to tell the leader who's suited for what. It's context only: it grants no permissions and never triggers members automatically.
4. In the squad instructions, write routing rules, collaboration norms, and background, such as "send database work to A, frontend to B." The leader and every agent member working on the squad's issues receive them.

![Squad detail: leader, members with role descriptions, and squad instructions](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-squad-detail.17h_rz89-hx04.webp)

## 5. Hand work to the squad

| Action | Changes the assignee | Result |
|---|---|---|
| Assign an issue to the squad | Yes | The squad becomes the assignee and the leader is triggered |
| @-mention the squad in a comment | No | The leader handles that comment only; the current assignee is unchanged |

After assignment, the flow is roughly:

1. The leader wakes up and posts a comment @-mentioning the chosen members. Each mentioned agent starts a run, and each mentioned person gets a notification.
2. The parent issue moves to `in_progress`, and the leader stops; it doesn't do the implementation itself.
3. When a member reports back, the leader wakes again and either delegates the next step, escalates, or moves the parent issue to `in_review` once the overall goal is met. `done` is left to a human reviewer.

As with direct assignment, assigning a squad to an issue in a parked or terminal status doesn't start a run.

## 6. Choose a collaboration mode

Under **Collaboration** on the squad detail page, choose:

- **Leader assigns** (default): every member reply goes back to the leader, who picks the next step.
- **Members hand off directly**: the leader assigns the first step and handles exceptions, and members @-mention the next member directly without waking the leader. The issue goes back to the leader when the same two members have passed it back and forth 3 rounds, there have been 20 handoffs in 24 hours, a member's run fails, or a reply names no next owner.

In both modes, a member's first failed run wakes the leader, who can retry it or pick someone else.

::: warning Note
Archiving a squad can't be undone. Issues, automations, and workflow steps currently assigned to it transfer to the former leader agent.
:::

More details in the official docs: [Skills](https://multica.ai/docs/skills), [Squads](https://multica.ai/docs/squads)
