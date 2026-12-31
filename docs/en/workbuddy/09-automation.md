---
title: Scheduled Tasks
---

# Scheduled Tasks

After this chapter you can have WorkBuddy do work on a schedule (for example, send you a news briefing at 8:30 every morning), and you will know where to find the results and how to troubleshoot failures.

## 1. Open the scheduled tasks page

Click **定时任务** (Scheduled Tasks) in the left navigation bar. The page has two tabs:

- **定时任务** (Scheduled Tasks): manage all your tasks. On your first visit it suggests common templates.
- **运行记录** (Run History): see every run of every task.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/automation-guide-2.BpxP6Odd.png | Scheduled Tasks page with the Scheduled Tasks and Run History tabs -->

Tasks come from three sources: **本地** (Local, runs in the desktop client on this computer), **项目** (Project, created inside a project and managed there), and **云端** (Cloud, runs in a cloud sandbox, so your computer does not need to be online).

## 2. Create a task: pick one of three ways

### One sentence (the easiest)

Click the drop-down arrow next to **新建** (New) and choose **从对话新建** (New from conversation). You land on the home page with 「帮我创建一个定时任务：」 ("Create a scheduled task for me:") already filled in the input box. Add your requirement, for example:

```text
帮我创建一个定时任务：每个工作日早上 9 点，整理昨天的销售数据，发到产品群。
```

(Create a scheduled task for me: every weekday at 9 a.m., compile yesterday's sales data and send it to the product group.)

::: tip Any conversation works too
Describe a recurring need in any conversation (such as "remind me every morning at 8…") and WorkBuddy will create the scheduled task for you.
:::

### From a template

From the drop-down, choose **从模板新建** (New from template) and click a template (such as daily AI news, weekly work report, or meeting prep). The name, prompt and time are filled in automatically; adjust them and click **确定** (OK).

### Manually (when you need precise control)

Click **新建** (New) in the top right, fill in the edit window and click **确定** (OK):

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/automation-guide-5.Coc5v0uZ.png | Edit window for manually creating a scheduled task -->

1. **任务名称** (Task name) and **提示词** (Prompt): state the goal and the output you want. At the bottom of the prompt box you can pick a model, and click **+** to add experts, skills and connectors.
2. **选择分组** (Choose group): decides which directory the task runs in and where files are saved.
3. **权限** (Permissions): for unattended runs, **完全访问权限** (Full access) is recommended. With **默认权限** (Default permissions), sensitive actions need your confirmation, so if you are away from the computer the task stops and waits.
4. **重复** (Repeat) + **时间** (Time): interval, once, daily, weekly, biweekly, monthly or yearly. Weekly/biweekly lets you pick several weekdays, monthly lets you pick several dates. Put all the dates of one task in a single rule instead of splitting it into several tasks.
5. **有效期** (Valid period): the date range the task is active (not needed for one-off tasks).

## 3. Test run first, then let it go

After creating a task, click the run button on its card to **立即运行** (Run now) once, and confirm the result is what you expect before letting it run long term. Common actions on a card:

- **Run now**: runs once immediately without affecting the schedule. It also works while paused, and the task stays paused afterwards.
- **编辑** (Edit): change the name, frequency or time; the next run time is recalculated when you save.
- The switch on the right: **暂停 / 开启** (Pause / Resume). Pausing does not interrupt a run in progress.
- **更多（⋯）** (More): **查看运行记录** (View run history), **打开任务** (Open task), **删除** (Delete, cannot be undone).
- **批量管理** (Batch manage) in the top right: select several tasks and delete them together.

::: warning Note
Local scheduled tasks run in the desktop client on this computer. Do not shut down the computer or quit the client while they run. If a task must run while your computer is off, use a cloud scheduled task, but the cloud sandbox cannot reach your local files, so do not put local paths in the prompt, and it does not support pushing to WeCom.
:::

## 4. View results and troubleshoot failures

Click a task card to open its run page. **运行记录** (Run History) in the right sidebar lists every run, newest first, with the next run time at the bottom. Open any run to see the details and keep asking follow-up questions in the input box at the bottom.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/automation-guide-11.BqTkIm8s.png | Task run page with Run History in the right sidebar -->

- If the last run failed, a red failure mark appears next to the title; hover over it to see why.
- Open a failed record in the Run History tab to see the reason and suggested fix. Common ones: connector not authorized, login expired, computer offline so the run time was missed, model queue retries used up. A model-queue failure is retried automatically first, and is only marked failed after several retries.
- To get notified, turn on **设置** > **通用** > **定时任务产物通知** (Settings > General > Scheduled task output notifications). If the WorkBuddy App is linked to this computer, your phone also gets notifications whose title starts with 「定时任务：」 ("Scheduled task:").

## 5. Push results to WeCom

1. In the bottom left of the new or edit window, turn on **消息推送到企业微信** (Push messages to WeCom).

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/automation-wecom-switch.CcFKNX4c.png | The "Push messages to WeCom" switch in the edit window -->

2. If the assistant is already bound to a WeCom bot via **WebSocket 长连接** (WebSocket long connection), the switch turns on right away.
3. If it is not bound yet, click **连接** (Connect) in the prompt > **获取企业微信二维码** (Get WeCom QR code), and scan it with WeCom (if you have no account, click **去注册** (Register)).
4. When you see 「绑定成功，还差一步」 ("Bound, one more step"), open WeCom, send the bot any message, then click **已发送** (Sent). Back in the scheduled task, the switch is on.

::: warning Note
Do not skip step 4: if you have never messaged the bot, the result has no one to be pushed to. Pushing only supports the WebSocket long connection; if the assistant was connected via URL callback, follow the prompt to **重新连接** (Reconnect) (its old URL-callback message receiving is disconnected as a result). A failed push does not affect the task itself.
:::

How to bind the WeCom assistant is covered in [Use WorkBuddy remotely](./10-remote-assistant).

## Hands-on: a daily 8:30 news briefing to your QQ Mail

1. First connect QQ Mail with a connector (see [Connectors, MCP and plugins](./08-connectors-mcp)).
2. Run it once by hand to check the content and delivery (usually 2–3 minutes):

   ```text
   请生成今天的资讯简报，包含本地天气、AI 行业动态、重点新闻和我的任务摘要，并发送到我的 QQ 邮箱。
   ```

   (Generate today's news briefing with local weather, AI industry news, top headlines and a summary of my tasks, and send it to my QQ Mail.)

3. Once it works, create the scheduled task:

   ```text
   请创建一个定时任务，每天早上 8 点 30 分为我生成资讯简报并发送到 QQ 邮箱，内容包括天气、行业资讯和任务摘要。
   ```

   (Create a scheduled task that generates a news briefing for me every morning at 8:30 and sends it to my QQ Mail, covering weather, industry news and a task summary.)

4. Keep refining it with one sentence, for example:

   ```text
   请把简报改成只发送工作日版本，保留财经资讯和 AI 新闻，并将整体语气调整为简洁专业。
   ```

   (Send the briefing on weekdays only, keep finance and AI news, and make the tone concise and professional.)

::: tip Tips
The more focused the content, the better it holds up for daily reading. Get the basic version working first, then add details like holidays and sources. Tasks run unattended, so be especially careful with prompts that delete or write files or touch money.
:::

More details in the official docs (Chinese): [定时任务](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Automation-Guide)
