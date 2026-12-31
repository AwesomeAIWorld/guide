---
title: Autopilot 与 Issue 唤醒：让工作自动跑
---

# Autopilot 与 Issue 唤醒：让工作自动跑

读完这篇，你能用 Autopilot 按时间或 Webhook 自动派活，并在某个 Issue 上设置唤醒，让智能体到点或等某件事发生后回来继续处理。

## 先选对工具

| 你想要 | 用什么 |
|---|---|
| 每天出进度总结、定期检查依赖、外部系统事件触发智能体 | **Autopilot**：每次触发都开始一份新工作，可以每次新建一个 Issue |
| 让智能体过一段时间、或等某件事发生后，回到**同一个** Issue | **Issue 唤醒**：规则挂在这个 Issue 上，Issue 结束它也结束 |

## 1. 创建 Autopilot

1. 在应用栏打开 **Auto**，选一个模板或从头开始。
2. 填写：
   - **Name**：这个 Autopilot 负责什么；
   - **Runbook**：智能体每次运行都会读的目标、背景、约束和步骤；
   - **Assignee**：一个智能体或小队；
   - **Project**（可选）：自动创建的 Issue 放进哪个项目；
   - **Execution mode**：创建 Issue，或只运行；
   - **Subscribers**：自动创建 Issue 后要通知的成员；
   - **Triggers**：定时或 Webhook。
3. 保存后默认就是启用状态。点 **Run now** 可以随时完整跑一遍，不用等定时。

![Autopilot 详情页：Runbook、定时触发器和 Run now 按钮](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-autopilot-detail.0hrgv5wu-zg3b.webp)

## 2. 选择执行模式

| 模式 | 行为 | 适合 |
|---|---|---|
| **Create issue** | 每次触发先建一个 Issue 再分配，讨论、状态和运行记录都在 Issue 上 | 团队需要审阅、确认或跟进的工作 |
| **Run only** | 直接创建运行，不建 Issue，结果只在 Autopilot 的运行历史里 | 不需要协作记录的后台任务 |

区别在运行时离线时最明显：**Create issue** 仍会建好 Issue，等运行时上线再开始；**Run only** 要求触发时运行时可用，否则这次运行记为跳过。

## 3. 设置定时

定时编辑器里可以选运行时间、重复的日子、时间窗口和时区，并预览接下来的运行时间。一个 Autopilot 可以有多个定时。

![定时编辑器：时间、重复日子、时区和接下来几次运行的预览](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/autopilot-schedule.2fy-qmef-fvdb.webp)

复杂规则可以直接写标准的 5 段 cron（分 时 日 月 周）：

| Cron | 时区 | 含义 |
|---|---|---|
| `0 9 * * 1-5` | `Asia/Shanghai` | 工作日 9:00 |
| `*/30 * * * *` | `UTC` | 每 30 分钟 |
| `0 3 * * *` | `UTC` | 每天 3:00 |

cron 没有秒字段，时区用 `Asia/Shanghai` 这样的 IANA 名称。保存前对照页面上显示的下次运行时间确认一遍。

## 4. 用 Webhook 触发

添加 Webhook 触发器后，Multica 会生成一个专属 URL。向它发送 JSON 对象或数组即可触发：

```bash
curl -X POST "$MULTICA_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: demo-001" \
  -d '{"event":"build.completed","eventPayload":{"status":"success"}}'
```

- 请求体必须是合法的 JSON 对象或数组，最大 256 KiB。负载会交给智能体；在 Create issue 模式下还会附加到 Issue 描述里。
- 带上 `Idempotency-Key`，发送方重试时就不会重复运行。
- 同一来源会发多种事件时，在触发器上点 **Add rule** 添加过滤规则：填事件名和可选的动作列表，比如事件名 `workflow_run`、动作 `completed, failed`，只接收这两类结果。已有触发器在 **Triggers** 行上点 **Edit webhook** 修改。

::: warning 注意
Webhook URL 里的 token 就是调用凭证，不要放进公开仓库、Issue 或截图。泄露后点 URL 旁的 **Rotate URL**，并立刻更新发送方，旧 URL 会马上失效。
:::

## 5. 查看记录与处理失败

- 运行历史显示触发来源、时间、状态、关联的 Issue 或运行，以及失败或跳过的原因。Webhook 还有单独的投递记录，处理完成的投递可以在详情里重放。
- **Run only** 模式失败不会自动重试，下一次定时照常触发。
- 如果过去 7 天至少有 50 次运行且失败率达到 90%，系统会暂停这个 Autopilot 并通知创建者，修好原因后需要手动恢复。
- 手动暂停会停止定时、Webhook 和 **Run now**；删除实际上是归档，历史记录会保留。

## 6. 给 Issue 加唤醒

工作做到一半要等人回复、等报价、等子 Issue 完成时，用唤醒代替反复手动催。规则存在 Issue 上，等待期间不会运行任何东西。

1. 打开 Issue，点侧边栏 **Wakeups** 旁的 **+**。Issue 还没有唤醒时这个区块是隐藏的，改用 **Properties** 末尾的 **Add → Wakeup**。
2. 在 **When** 后选条件并填好所需内容。选 **At a time → Pick a time** 时可以直接输入 `fri 3pm`，保存前核对显示的本地时间。
3. 在 **Wake** 后选智能体。如果 Issue 的负责人是你能运行的智能体，会默认选中。
4. 在 **What to do when woken** 里写指令，例如"检查是否每家供应商都发来了报价，齐了就整理成对比表"。
5. 点 **Create**。

常用条件：

| 条件 | 何时唤醒 |
|---|---|
| At a time | 10 分钟后、1 小时后、明天 09:00 或你选的时间，只唤醒一次 |
| Check regularly | 每小时、每天 09:00 或工作日 09:00，需要设结束日期 |
| Someone replies | Issue 上出现新评论，可限定某个成员或智能体 |
| A field changes to a value | 状态、负责人、标签或自定义属性变成你选的值 |
| Sub-issues finish | 所有子 Issue 关闭（`done` 或 `cancelled`） |
| A linked PR's CI finishes | 直接关联的 PR 的 CI 结束，或 PR 合并、出现冲突（CI 和冲突仅限 GitHub PR） |

除定时外的条件还能设 **Wait up to**（1、3、7 或 30 天，默认 7 天）和 **Then**（到期时默认仍唤醒智能体并告诉它没等到，或选 **End without a run** 安静结束）。

唤醒触发后，智能体会在这个 Issue 上开始一次普通运行，读取 Issue、评论和指令，通常发一条带"Wakeup"标签的评论。

::: tip 不用重复设置
负责人是智能体时，成员的评论本来就会触发它；有子 Issue 时，系统也会自带一条子 Issue 结束后唤醒父 Issue 负责人的规则。这两种情况一般不必再加同类唤醒。
:::

## 7. 管理唤醒

在侧边栏的 Wakeups 区块点一条规则查看详情和触发历史，可以关闭开关、**Wake now**（立即唤醒一次）、修改指令（只影响之后的唤醒）或 **Delete**。想看整个工作区的唤醒，打开 **Auto**，切到 **Issue wakeups** 标签。

Issue 完成或取消后，它的唤醒会全部关闭，重新打开也不会恢复。

更多细节见官方文档：[Autopilots](https://multica.ai/docs/autopilots)、[Issue wakeups](https://multica.ai/docs/issue-wakeups)
