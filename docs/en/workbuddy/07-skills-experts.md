---
title: Skills and experts
---

# Skills and experts

After this chapter you'll be able to install and manage skills in WorkBuddy, summon experts or expert teams to do the work, turn your own routine into a skill, and turn your own methods into an expert.

The difference in one line: a **技能** (Skill) gives the AI a tool capability; an **专家** (Expert) is an AI role that knows a field, good for a clear single problem; an **专家团** (Expert team) is several experts dividing the work, good for complex tasks that need several roles. All three live under **专家·技能·连接器** (Experts · Skills · Connectors) in the left sidebar.

## 1. Install skills

1. In the left sidebar, click **专家·技能·连接器** (Experts · Skills · Connectors) and select the **技能** (Skills) tab. At the top is the **技能市场** (Skill market), sorted into Recommended, SkillHub, and Suites; **已安装** (Installed) holds skills you can call directly in conversations.
2. Find the skill card you want and click the **+** at its top right. A message at the top of the window confirms the install. Usage and install counts on the cards help you judge popularity, and you can sort by overall, usage, installs, or update at the top right.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/skill-1.BVo7oQ4w.png | The Skills section: Skill market and Installed list -->

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/skill-install-plus.Cwc-dxdr.png | Click the + at the top right of a skill card to install it -->

You can also skip browsing and just describe the need in a conversation, for example "find me a skill that can turn web pages into PDFs". WorkBuddy searches the Skill market, lists candidates, and installs the one you confirm (only market skills are supported this way).

**添加技能** (Add skill) has three more entries:

- **上传技能** (Upload skill): drag in a local skill package, or click **选择文件** (Choose file).
- **创建技能** (Create skill): enter a task description and WorkBuddy creates the skill.
- **查找技能** (Find skill): enter a task description and WorkBuddy finds and installs a matching skill.

::: warning Note
Skills may read and write local files and send your input to third parties. Prefer officially recommended skills; before installing a third-party one, check its source, the permissions it asks for, and its scripts. For anything that deletes files, writes in bulk, or involves money, try it on a small scale first.
:::

## 2. Manage skills

- **Enable / disable**: a disabled skill stays in the Installed list but no longer takes part in new tasks. Skills already loaded into the current session stay usable there; the change fully applies in new sessions. Keep only the skills the current task needs turned on.
- **Search**: when you have many skills, use the search box to find one by keyword.
- **Uninstall**: in **已安装** (Installed), select the skill and click "..." > **卸载** (Uninstall). To remove several at once, click **批量管理** (Batch manage), tick them, and click **卸载** (Uninstall) at the top right.

::: tip WorkBuddy says it doesn't have that skill?
Disabled skills don't show up when you ask about skills in a conversation. Check the Installed list to see whether it's turned off.
:::

## 3. A few skills worth installing first

These all come from SkillHub. Search the install name in the Skill market, or ask WorkBuddy to install them in a conversation.

| Skill (install name) | What it does | What to say |
| --- | --- | --- |
| `find-skills` | Shortlists candidate skills for your need and explains the differences, so you don't have to guess names | I want WorkBuddy to handle web scraping, screenshots, and page interaction. First find suitable Skills and explain how they differ. |
| `skill-scanner` | Security review before installing third-party skills: checks for suspicious dependencies and hard-coded config | (No special prompt: use it before installing other skills, packages, or plugins. Audit first, then install.) |
| `web-search` | Searches first, then answers; good for the latest news | Search for important developments in AI office tools over the past month, summarize them as key points, and include source links. |
| `agent-browser` | Opens web pages and scrolls, clicks, expands, and takes screenshots to read content that only appears after interaction | Open this web page, read all the content that only appears after expanding and scrolling, organize it into a structured summary, and screenshot the key pages for the record. |
| `local-whisper` | Local speech-to-text; runs offline once the model is downloaded | Transcribe this meeting recording and turn it into meeting minutes with the main conclusions, action items, and owners. |
| `obsidian` | Reads, writes, searches, and organizes your local Obsidian notes | Turn today's work conversation into an Obsidian note with completed items, to-dos, and key conclusions, and save it to the daily-report folder. |

For office files you can also use the **办公文档四件套** (Office document suite: four skills for PDF, DOCX, PPTX, and XLSX), describing the job in plain language:

- PDF: "Read the PDF I uploaded and extract its core content, focusing on project background, main conclusions, key data, and to-dos. Group the output by topic and note the matching PDF page numbers." (Mainly for reading and analysis; it can't create, edit, split, or merge PDFs. OCR on scans requires an OCR engine configured on your computer.)
- DOCX: "Based on the project material I uploaded, produce a project phase summary report."
- XLSX: "Analyze the Excel file I uploaded, give me a pie chart of brand categories, and insert it into sheet1."

When modifying in bulk or cleaning data, remember to ask for a new file so the original isn't overwritten.

## 4. Turn a routine into your own skill

For things you do repeatedly, just ask WorkBuddy in a conversation to make a skill, spelling out the capability, how it's triggered, and what it outputs. For example:

```text
Please create a custom Skill for recording ideas. When I enter an idea, a thought, or a concept to validate, automatically identify the content type, organize it into a structured record, and save it to a specified folder.
```

When it's done, open the skills panel and you'll see the new skill under **已安装** (Installed). From then on, in any conversation, just say "Note an idea: a tool that automatically tidies meeting minutes and syncs them to the knowledge base." WorkBuddy recognizes the intent, organizes it into a structured record, saves it to the set location, and reports back.

You can also use the interface: **添加技能** (Add skill) > **创建技能** (Create skill), then enter a task description.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/skill-4.Ce9uwHkT.png | Add skill > Create skill: enter a task description -->

::: tip Writing your first skill
Solve one clear problem first; say exactly when it triggers, where it writes, and what it outputs; start with your most frequent repetitive action.
:::

## 5. Summon experts and expert teams

1. In the left sidebar, click **专家·技能·连接器** (Experts · Skills · Connectors); the **专家** (Experts) tab opens by default. The home page has recommendations, and you can browse all experts and expert teams by industry.
2. Browse the cards to see each one's capabilities, fields of expertise, and sample tasks (expert team cards also list the team members).
3. Click **召唤专家** / **召唤专家团** (Summon expert / Summon expert team) to open a conversation; WorkBuddy shows an opening prompt to help you get started.
4. Describe what you need. An expert works from its own professional angle and method; an expert team's lead breaks the task down, assigns it, runs it, and returns the full result.

In a conversation, clicking the expert entry opens a **最近使用** (Recently used) list where you can **搜索** (Search) for experts or **置顶** (Pin) your favourites. Note that summoning a different expert from an expert-team session requires starting a new conversation.

If an expert needs a service you haven't connected yet partway through (such as Tencent Docs or TAPD), a connection card appears above the input box. Click **连接** (Connect) and complete the authorization, and the task continues automatically.

::: tip Tip
Expert teams call several experts in parallel, so they usually cost several times as much as a single expert. For a single problem, one expert is enough.
:::

## 6. Create your own expert

Create an expert when you have a clear task and working method you want to reuse; for one-off tasks, a normal conversation is enough.

1. On the **专家** (Experts) page, click **我的专家** (My experts) at the top right.
2. Click **创建专家** (Create expert) to enter a setup conversation, and configure it step by step as guided. Some pointers:
   - Avatar and display name: a short role name such as "文档评审官" (Document reviewer), not "Expert 1" or "Assistant".
   - Persona: "who + what background", such as "a backend engineer with 10 years of experience, familiar with Go and Java".
   - Fields of expertise: state both what it does and what it doesn't.
   - Prompt: describe the workflow, output format, and constraints, ideally with examples.
3. Once created, the expert appears in the **我的专家** (My experts) list; select it to summon it. Test it on a real task first, then keep refining.

From the three dots next to Summon at the top right of a card in **我的专家** (My experts), you can **修改专家** (Edit expert), **分享** (Share: generates a link; others summon a copy), or **删除** (Delete).

::: warning Note
An expert's name can't be changed after creation; to rename it you have to create it again. Deletion can't be undone, and anyone you shared it with loses access too.
:::

More details in the official docs (Chinese): [技能](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market), [专家](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Expert-Center), [实践八：创建自己的 Skills](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Practice-Cases/Practice-Eight)
