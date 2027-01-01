---
title: 隐私、安全与数据管理
---

# 隐私、安全与数据管理

读完这篇，你能弄清 Muse 把你的数据存在哪、Confidential VM 能保护什么，关掉「用我的数据训练 AI」，处理兴趣连接器与广告的关系，并学会删除、遗忘、重置、导出数据和报告问题。

## 1. 你的数据存在哪

- Muse 运行在云端的虚拟机（VM）里，这里保存你分享的信息和你们一起创作的东西。
- 每个用户的 VM 相互隔离，别人的智能体无法访问；Muse 还会做备份，防止历史数据丢失。
- 你连接应用或服务时，用户名、密码等凭据存放在安全凭据库（Secure Credentials Store），AI 模型看不到你的密码。使用凭据前，请求要经过检查，确认：Muse 连接的是预期的服务；这个服务是你连接或授权的；你允许 Muse 做这类操作。

## 2. Secure VM 与 Confidential VM

Confidential VM 运行在专用硬件上，Muse 工作时其他人看不到它在做什么，**包括 Meta**。选用后，Meta 看不到你与 Muse 的对话、Muse 的记忆、你们创建的文件和产物，以及它代你做的事（下面列出的除外）；看不到，也就不能用，包括不用于 AI 训练。

Meta 仍能看到的有限信息：

- **VM 运行状况**：软件版本、运行时长、错误、时间、用量（包括 token）等元数据，与账号关联，用于维持运行和正确计费。
- **Muse 连接了哪些服务**：能看到连了哪个服务、什么时候、交换了多少数据，但看不到交换的内容。
- **与其他 Meta 产品交换的数据**：连接 Facebook、Instagram、Messenger、Threads 等时，交换的信息 Meta 可见，适用 Meta 隐私政策。
- **你主动发给 Meta 的**：比如点赞 / 点踩、错误报告。
- **无法保密的连接器**：有些连接器必须经过 Meta 才能工作，交换的信息 Meta 可见，这类连接器会明确标注为非保密（non-confidential）。

::: warning 原文矛盾
《How Muse handles your privacy, safety and security》写的是「**将来**用户可以选择 Muse Confidential VM」；而《Learn more about Confidential Virtual Machine for Muse》和《How to manage your Muse data》写的是现在就可以选择、切换。两篇更新时间相近（分别为「一周前」和「四周前」）。能否使用以你 App 里实际提供的选项为准。
:::

**从 Secure VM 切换到 Confidential VM**（随时可切），会让你二选一：

- **迁移现有数据**：转移聊天、任务、文件和记忆。为保证保密性，部分连接器和设备需要重新连接，脚本和代码不会迁移；转移最长可能需要一小时。
- **删除数据重新开始**：包括聊天、任务、文件和记忆在内的所有数据会被永久删除，你会得到一个全新的 Muse。

想在删除前备份，要在创建 Confidential VM **之前**按下文「导出数据」的步骤下载。

**从 Confidential VM 切回 Secure VM**，同样二选一：迁移数据（之后不再保密存储），或重置并删除 Confidential VM 里的全部信息。

::: warning 注意
- 如果 Confidential VM 被自动切回 Secure VM（例如订阅未付款），Confidential VM 里的信息会保留 30 天；期间可以下载数据或续订，30 天后自动删除。
- Confidential VM 暂不支持：语音模式、图片和视频生成、打电话、Meta 眼镜集成、把 Space 分享给个人、Muse Mail。
:::

## 3. 关掉「用我的互动训练 AI」

首次使用 Muse 时这个设置默认**开启**。使用 Secure VM 时可以随时修改：

1. 打开 `Settings`，点 `Data controls`。
2. 关闭 `Help improve our AI models`。
3. 选 `Turn off` 确认。

- 关闭后，你的互动不会用于今后 Meta AI 的开发和改进；**修改对以前的互动同样生效**。
- 如果保持开启，Meta 仍会去除姓名、邮箱、电话号码、社会安全号码等特定类别的个人身份信息，并把互动与你的账号解除关联。
- 使用 Confidential VM 时，你的互动不会被用于开发和改进 Meta 的 AI。

## 4. Muse 与 Meta 广告、其他 Meta 产品

- 除兴趣连接器外，Muse 不会把你的对话或 VM 里的数据分享给 Meta 广告系统，即使你的帐户中心里还有其他 Meta 产品。
- **兴趣连接器**连接时，Muse 会把你的兴趣和购物偏好汇总到一个 Markdown 系统文件（Interests.md）里，共享给同一帐户中心里其他 Meta 产品的账号，用于个性化内容、建议和广告。官方举例：你和 Muse 聊为旅行买徒步装备，或在 Muse 浏览器里搜徒步装备，Muse 可能记下来，你之后可能在 Facebook 或 Instagram 上看到目的地相关的 Reels 或徒步装备广告。2026 年 12 月 22 日及之后注册的用户默认自动连接；摘要在 2027 年 3 月 31 日前不用于广告个性化。断开步骤见 [连接器](./05-connectors)。
- 无论是否连接兴趣连接器，如果你在帐户中心里加了多个 Meta 产品账号，Meta 都会用 Muse 的信息在这些账号间个性化内容和推荐（比如推荐 Instagram Reels、Facebook 社群）。不想被合并使用，可以把 Muse 移到另一个帐户中心。
- Muse 与 Facebook、Instagram 等在同一帐户中心时，你可能会在这些账号里看到你 Muse 的名字和头像。

## 5. 防范恶意指令（提示注入）

网站、邮件、文件和已连接的服务里可能藏着操纵 AI 智能体的指令（提示注入攻击）。Muse 用多重手段检测和抵御，包括模型训练、自动检测系统，以及限制任务中可访问的信息和服务。重要的权限和安全检查独立于 AI 模型运行，不只依赖 Muse 自己识别恶意指令。

## 6. 各类数据在哪看、怎么删

最简单的方法是直接问 Muse：它存了你什么、要某个文件、或删掉某些信息。也可以用界面：

| 数据 | 在哪看 | 怎么删 / 改 |
| --- | --- | --- |
| 对话（消息、回复、来自连接器和设备的信息） | `Chats` 标签 | 侧聊：选中 → 三个点菜单 → `Delete` → 确认；单条消息：长按 → `Delete` → 确认；整个主聊天只能通过重置 Muse 删除 |
| 连接器和设备的信息 | 在对话里问 Muse | 让 Muse「遗忘」某个话题或某段互动；或断开连接器 / 设备 |
| 目标（Goals） | `Goals` 标签 | 点目标 → 三个点菜单 → `Delete` → 确认 |
| 产物（Artifacts） | `Library` 标签 | 点开文件删除或编辑 |
| 系统文件 | `Library` → `System Files` | 选中文件删除 |
| 提醒和定时任务 | 助理图标 → `Upcoming` | 在对话里让 Muse 更新或删除 |
| 记忆 / Soul / Identity / Interests | 助理图标 → `Identity` 等 | 见 [个性、身份与记忆](./03-personality-memory)；删除 Interests 文件会自动停用兴趣连接器 |

::: warning 删除不等于忘记
删除消息、侧聊或文件后，Muse 仍可能记得从中学到的信息。要清除，用「遗忘」技能：直接让 Muse 忘掉某个人、话题或事情，它会在记忆和相关文件里尽力删除。可以随时直接问它记得什么，或查看 MEMORY.md。
:::

## 7. 重置 Muse

重置会把 Muse 恢复到初始状态，永久删除所有信息，包括聊天记录、文件和进行中的任务。

1. 打开 `Settings`，选 `Data Controls`。
2. 点 `Reset Muse`，按屏幕提示操作。
3. 点 `Reset` 确认。

::: warning 注意
- 重置**无法撤销**，也会让你失去 Muse 的 @muse.ai 邮箱地址及其中的邮件。建议先导出数据。
- 帮助中心的数据表格里把入口写成 `Settings` → `Data Controls` → `Reset`，重置小节写的是 `Reset Muse`，以界面为准。
- 在帐户中心删除 Meta 账号，会删除与账号关联的所有信息，包括 Muse。
:::

## 8. 导出数据

**下载 Muse 数据**（聊天、文件和其他智能体信息）：

1. 打开 `Settings`，选 `Data controls`。
2. 点 `Download your Muse data`。
3. 选 `Download` 确认。

**导出账号信息**：

1. 打开 `Settings`，选 `Account Center`。
2. 点 `Your information and permissions`，再点 `Export your information`。
3. 选 `Create export` 确认，然后选择要导出的信息。

## 9. 报告问题

Muse 做了意外或令人担忧的事，可以报告给团队调查：

- **网页**：点左下角的 `Settings`，选 `Report an issue`。
- **App**：摇一摇手机打开报告面板，选 `Submit a report`，填写表单后点 `Submit`；或者在 `Chat` 标签点左上角菜单图标 → `Settings` → `Report an issue`。

## 10. 安全标准

Muse 遵循一套同时约束「说什么」和「做什么」的安全标准，例如防止它：生成有害或违法内容；协助欺诈、诈骗、获取违禁品等违法活动；采取可能伤害你或他人的行动；涉及未成年人的性化内容或对其造成伤害。

更多细节见官方帮助中心：[How Muse handles your privacy, safety and security](https://www.meta.com/help/superintelligence/1047255454427887/)、[How to manage your Muse data](https://www.meta.com/help/superintelligence/2225571704857152/)、[Learn more about Confidential Virtual Machine for Muse](https://www.meta.com/help/superintelligence/947796291517569/)
