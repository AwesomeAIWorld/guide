---
title: 创建智能体，派出第一个任务
---

# 创建智能体，派出第一个任务

读完这篇，你会创建出自己的第一个智能体，把一个 Issue 交给它，并看到它在 Issue 里交回结果。开始前请确认上一篇的运行时已经在线。

## 1. 创建智能体

1. 打开侧边栏 **Team → Agents**，点 **New agent**。
2. **选择运行时**：页面会列出每台电脑上的编程工具，只有在线的才能继续。这一步决定了后面能选哪些模型、能不能用技能。
3. **填写配置**：必填的只有 **Name**（工作区内不能和其他在用的智能体重名）。描述、指令、技能、模型都可以先留默认，之后再改。
4. 点 **Create agent**。

**成功标志**：智能体列表里出现你的智能体，并显示在线。

::: tip 不想自己写配置
在配置页点 **Let AI write it**，Agent Builder 会通过对话问你几个关键问题，然后补全配置；对话过程中你可以随时改旁边的草稿。这个按钮只在所选运行时在线、且不是云端运行时时出现。
:::

![创建智能体的配置页：Name、Instructions、Let AI write it 与 Create agent](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-create-agent-form.1vb4ohj2e3zwf.webp)

## 2. 写好指令（可以之后再补）

**Instructions** 会在每次运行时交给智能体，通常写清楚这几点：负责什么、不负责什么；接到活先看什么；允许改哪些东西；怎么交付结果；什么情况要先问人。比如一个只做前端评审的智能体：

```text
你负责评审前端 Pull Request。

先读 diff 和相关测试，只检查：
- React 和 TypeScript 是否正确
- 无障碍
- 是否与现有组件模式一致

不要直接改代码。把发现按严重程度排序，发在 Issue 评论里；
没有阻塞问题时，明确说明可以合并。
```

**Description** 只是给团队看的简介，只显示在智能体列表和详情页，不会进入提示词。

**模型**留空就用运行时或本地 CLI 的默认模型；选了模型，之后认领的运行就用这个模型。有些工具自己管理模型，不会显示模型选择器。

::: warning 注意
新智能体的 **Access** 默认是 **Only me**，只有你能派活给它。想让全队成员都能分配、@ 或和它对话，改成 **Entire workspace**。只有智能体的所有者能修改 Access。
:::

![Access 设置：Only me、Entire workspace、Specific people](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/agent-access-settings.42x88xi1ajagy.webp)

## 3. 派出第一个 Issue

1. 点侧边栏顶部的 **New issue**，或按 `C`。
2. 在顶部 **Assign to** 里选择刚创建的智能体。
3. 用一两句话描述要做的事，例如“介绍一下这个工作区可以怎么用”。标题可以留空，Multica 会自动生成。
4. 提交。Multica 会创建 Issue、把智能体设为负责人，并立即开始执行。

## 4. 查看进度和结果

1. 打开这条 Issue。执行日志显示运行状态，智能体的进展和回复出现在时间线里。
2. 等执行日志状态变为 Completed，时间线里就会出现智能体的回复。
3. 想看完整过程，点 **View transcript**。

智能体会自己更新 Issue 状态：开始时设为 In Progress，交付时设为 In Review。运行结束不等于 Issue 完成，Issue 是否完成看它的状态，你审阅结果后可以自己修改状态。

![智能体在 Issue 时间线里的回复，右侧状态为 In Review、执行日志已完成](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/quickstart-run-result.14pfehv2d_pdy.webp)

## 5. 把已有的 Issue 交给智能体

1. 打开 Issue，点 **Assignee**。
2. 选择一个智能体或小队。
3. 在确认弹窗里核对将要开工的智能体，点 **Confirm assignment**。

想先定下负责人、晚点再开工，在弹窗里选 **Don't start yet**，这次就不会创建运行。

几种不会马上开工的情况：

- **Issue 处于暂停状态**：在 **Settings → Workflows → Status library** 的 **Auto-start** 列里可以看到哪些状态会自动开工。`todo` 总是会自动开工；新工作区的 `backlog` 默认也会。
- **有未完成的前置 Issue（blocker）**：等所有前置 Issue 完成、取消或被移除后，才会自动开工。
- **运行时离线**：运行在队列里等，电脑恢复在线后再执行，不会转到别的电脑。

你能分配哪些智能体取决于它的 Access，负责人选择器里不会列出你无权运行的智能体。

## 6. 换人或撤回

- 把负责人换成另一个智能体，会为新负责人启动一次新的运行。
- 换成成员或移除负责人，不会调用任何编程工具。

::: warning 注意
更换或移除负责人通常不会停止已经在跑的运行，需要时请在执行日志里手动停止。
:::

## 常见问题

| 现象 | 先检查什么 |
| --- | --- |
| 新建智能体时没有可选的运行时 | 确认工具能在终端里运行并已登录，再回到 [上一篇](./02-install) 检查守护进程。 |
| 运行时显示离线 | 桌面端保持打开；命令行方式运行 `multica daemon status`，没启动就运行 `multica daemon start`。 |
| Issue 一直在排队 | 确认智能体用的运行时在线。运行时达到并发上限时，新的运行会继续排队。 |

跑通之后，下一篇学习日常怎么在 Issue 里和智能体协作：[Issue 日常协作：评论、@智能体与快捷操作](./04-issues)。

更多细节见官方文档：[Create and configure an agent](https://multica.ai/docs/agents-create)
