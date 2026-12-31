---
title: Hands-on Cases and Tips
---

# Hands-on Cases and Tips

After reading this, you'll have a set of prompts you can copy and adapt for organizing files, writing documents, making charts, social media, meetings, and Tencent Docs, plus a few habits that make results more reliable.

## Remember one formula first

When asking for something, state **what to do + what you have + how you want it**. Don't make the AI guess. Compare:

- Vague: Tidy up the notes from last meeting.
- Clear: Turn the meeting notes in `D:/会议纪要/0320产品评审.docx` into a checklist containing: 1) the conclusion for each topic; 2) the owner and due date for each; 3) items that are disputed or unresolved. Output as a table, no preamble.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/tip-01-clear-expression.DsXEpbRf.png | The three parts of a request: what to do, what you have, how you want it -->

::: tip Not sure where to start
Ask it first: "I want to do XX. What information do you need from me?" Let it list the inputs to prepare.
:::

## Case 1: Batch-rename files

**Goal**: A folder of messily named images, contracts, and receipts that you want renamed by one rule.

**How**: Set the folder as the workspace, or drag the files into the chat box, then say:

> Please read the content or properties of the files in this folder and batch-rename them using the rule "date + topic + type". Show a rename preview first and only execute after I confirm.

**Result**: It first shows an old-name/new-name table. Only after you reply "confirm and execute" does it rename, then reports how many were done and which were skipped.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-39.CLz1HeVH.png | The comparison table shown before batch renaming -->

::: warning Note
Batch renaming changes files directly. Copy important folders first, or try a few files first; don't batch-process folders containing private data, keys, or credentials. In the default permission mode it asks you before high-risk actions; see [Permissions, Models and Memory](./06-settings).
:::

## Case 2: Meeting minutes and foreign-language videos

Paste the meeting record into the chat, or drag in a TXT, Markdown, Word, or PDF file (recordings must be transcribed to text first):

> Based on the meeting record I've provided, write formal meeting minutes including the meeting topic, key conclusions, action items, owners, and deadlines.

For foreign-language videos, give a local path or a subtitle file (such as SRT or VTT); split very long videos:

> Please extract the subtitles from this foreign-language video, translate them into Chinese, and organize them into an easy-to-read summary document, highlighting key points and technical terms.

Video translation takes a while; keep your computer online after submitting.

## Case 3: Word documents and PPT in one sentence

> Please write a formal company annual-party plan including goals, basic information, schedule, program planning, and budget, in a formal tone suitable for submitting to management for approval.

Once generated, there's no need to open and edit it yourself; just continue with "make the budget list more detailed" or "add one note for each step of the schedule", and it revises the existing content.

When you have material for a PPT, also give the page count, audience, and style:

> Based on the project summary material I've provided, make a report PPT of no more than 10 pages, clean and professional, suited to a business review, highlighting results, data, and next steps.

You can also call on a document-generation expert to improve the layout; see [Skills and Experts](./07-skills-experts).

## Case 4: Spreadsheets into charts, research into reports

Drag an Excel or CSV file into the chat or give its path, and state the metrics, chart types, breakdowns, and whether you want conclusions:

> Please read this sales data, total sales and profit for each product line by month, create a bar chart and a line chart, and add a paragraph of conclusions.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-3.0L6YKmy5.png | Drag the data file into the chat -->

With no data on hand, do it in two rounds: gather first, then report.

> Please gather market information on domestic AI office tools from the past year, focusing on user scale, use cases, and representative products, and organize it into structured data.

> Based on the gathered data, produce a visual analysis report with core conclusions, key data charts, trend judgments, and recommended actions, suitable for management.

If you need source links or a specific time range, say so up front.

## Case 5: Xiaohongshu posts and short-video scripts

> Based on the product selling points I've provided, write 3 topic ideas suitable for Xiaohongshu, and for 1 of them write the title, body, hashtags, and cover text, in a natural, genuine tone suited to product recommendations.

> Please write a 60-second short-video script with an opening hook, voiceover, shot suggestions, and a closing call to action, paced for an information-dense content account.

Decide the platform first, then refine title, cover, tags, and body over separate rounds.

## Case 6: Let it break down and check its own work

For a multi-step task with a clear goal, state the goal, constraints, and done criteria in one go and let it plan:

> Please complete this task on your own: gather the important developments in AI office tools from the past week, compile them into a brief with source links, and check for duplicate items before delivering.

When quality matters, add: "Before delivering, check once more that the structure is complete, nothing is duplicated, and conclusions are concise and clear." For delete, overwrite, or move actions, still confirm the plan first.

## Case 7: Manage Tencent Meeting in one sentence

1. Open the Tencent Meeting Skill page [meeting.tencent.com/ai-skill.html](https://meeting.tencent.com/ai-skill.html), sign in with your Tencent Meeting account, and copy your personal Token (it's a personal credential; keep it safe).
2. Following the "WorkBuddy 原生接入流程" (WorkBuddy native integration) steps on that page, copy the command from step 1, paste it into the WorkBuddy chat, and send. It downloads, parses, and configures automatically.
3. Once installed, the Tencent Meeting Skill appears in your installed skills list.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/image-18.BPXz_56d.png | Paste the Tencent Meeting Skill install command into the chat -->

Then just say:

> Create a Tencent Meeting titled "Technical design discussion", today from 3 to 4 pm.

> Set up a recurring meeting every Monday at 10 am titled "Team weekly".

> Get the smart minutes for this meeting.

Give the meeting number when rescheduling or cancelling; if installing or calling fails, first check whether the Token has expired.

## Case 8: Manage Tencent Docs in one sentence

First connect Tencent Docs in Connectors as described in [Library and Knowledge Base](./11-knowledge), then:

> Create a Tencent Doc titled "Project Retrospective" and first generate a structure with background, problems, conclusions, and action items.

> Create a Tencent Docs online sheet to track hiring progress, with fields for candidate, position, interview round, status, and notes.

> Summarize the comments in this Tencent Doc, grouped into "problems, suggestions, items to confirm".

If reading or editing fails, first check your account's permissions on that document.

## Habits that make results more reliable

1. **Move in small steps**: Split big tasks into rounds and confirm direction each time. For a report, first extract 5 conclusions, then write an outline, then expand one page.
2. **Keep revising if unhappy**: Say plainly "too long" or "too formal", add audience, length, and format; the first round is just a starting point.
3. **Show it an example**: If you have a sample you like, give it and say "do it like this".
4. **Give it a role**: Pick a suitable expert, or set a role and quality bar in the prompt.
5. **One task per conversation**: Use separate conversations for separate tasks; when a long one starts "forgetting what was said earlier", open a new task and briefly restate the key background.
6. **Back up before it edits files**: Even just add "_backup" or the date to the file name.
7. **Local first, remote later**: Use it on the desktop while watching first to learn how it works, then hand things to [remote control](./10-remote-assistant) or [scheduled tasks](./09-automation). Repetitive, rule-based work suits automation best.

More details in the official docs (Chinese): [10 WorkBuddy Getting-Started Tips](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Efficient-Tips)
