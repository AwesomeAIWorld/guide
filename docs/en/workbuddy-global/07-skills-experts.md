---
title: Skills and Experts
---

# Skills and Experts

After reading this, you can install, use, and disable skills, and summon an expert or an expert panel for tasks that need a domain perspective or several roles working together.

In one line: a **skill** covers *how* to do something (reusable instructions, workflows, or tool usage), an **expert** is a single AI role for a domain, and an **expert panel** is a team of roles coordinated by a lead. You can combine them.

## 1. Open the Skills Page

Go to the Skills section from the left sidebar. The page has two areas:

- Upper section: installed local skills, ready to invoke in conversations;
- Lower section: recommended skills you can install with one click.

Skills come from three sources: **Built-in skills** shipped with the client, **Marketplace skills** installed from the recommended skills marketplace, and skills you **Upload / Create** yourself.

::: tip Where skills are stored
Uploaded or created skills are saved in the user configuration directory by default and can be invoked by all projects. A skill meant for one project only can go in the project skills directory under that working directory, where it's visible only within that project.
:::

## 2. Install a Skill

Click **Add Skill**. There are two ways:

**Upload Skill** (import a local skill package):

1. Select **Upload Skill**.
2. Drag the skill package in, or click **Select File** and choose a local skill package.
3. A security check runs first: non-high-risk skills continue installing automatically, while high-risk ones always need your manual confirmation. Configuration then completes automatically.

![Upload Skill: drag in or select a local skill package](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/76977b34b74111f1a120525400a31896.DfUcT6ad.png)

**Find Skills** (when you don't know what to install):

1. Select **Find Skills**.
2. Enter a task description, and WorkBuddy AI finds relevant skills automatically.

You can also describe what you need in natural language and have WorkBuddy AI generate a skill. Skill packages from the **OpenClaw** community can be imported too.

::: warning Note
If the security check fails, first make sure the skill comes from a trustworthy source before deciding whether to continue.
:::

## 3. Use Skills in a Task

1. In the new task dialog box, select an installed skill, or type `/` in the input box to invoke skills and commands.
2. Describe the task as usual. The skill is invoked automatically during execution, for example **PPT creation**, **Poster generation**, or **Automated reporting** (merge multiple Excel files and output a chart report).

Enable only the skills the current task needs, to reduce distractions and incorrect invocations.

## 4. Disable or Uninstall a Skill

- **Disable**: installed skills can be disabled or re-enabled at any time. A disabled skill isn't invoked in conversations but stays on your machine.
- **Uninstall Skill**: removes the skill package from your machine; you'll need to reinstall it to use it again. Batch uninstall is supported.

Disable it if you just don't need it for now; uninstall only when you're sure you're done with it.

## 5. Summon an Expert or Expert Panel

1. Click **Expert** in the left sidebar to open the Expert Center. Browse by category or search by keyword.
2. Click a card to see details: capability introduction, areas of expertise, and task examples. Expert panel details also show team members and their roles.
3. Click **Summon** on the card, or **Summon Now** in the details, to go to the conversation page.
4. Enter your task in the input box. If a task example is pre-filled, edit it to fit your needs before sending. Summoning an expert does not submit a task.

![Expert Center: browse by category or search](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/b87f68fdb74e11f19a0f52540073fd3b.Dq9maGTY.png)

![Click Summon to start a conversation](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/b889659db74e11f19a0f52540073fd3b.BF1VkB62.png)

How to write the task:

- **Expert**: describe the work, and provide background, reference materials, and output requirements.
- **Expert panel**: describe the overall goal, available materials, and delivery requirements. The lead breaks the task down, assigns work to members, and consolidates the results; independent steps run in parallel, dependent ones in order. You can keep adding information or requesting changes during execution.

The official example, covering objective, input, output format, and constraints:

```text
Based on the provided product requirement materials, organize user scenarios, a feature list, and pending questions, and output a Markdown document. Use only the information in the materials, list any missing content separately, and do not supplement product facts on your own.
```

## 6. Which One to Use

| Situation | Choose |
| --- | --- |
| The task needs a specific workflow or tool operation | Skill |
| Clear goal, one role can handle it, e.g. organizing requirements, revising copy, analyzing data | Expert |
| Several roles must work together, e.g. requirements analysis, solution design, and review | Expert panel |

Prefer a single expert for simple tasks. Experts and expert panels are powered by AI, not human practitioners; verify important facts, data, or decisions against original sources.

More details in the official docs: [Skills](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills), [Expert Center](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Expert-Center)
