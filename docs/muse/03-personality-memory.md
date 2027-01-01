---
title: 个性、身份与记忆
---

# 个性、身份与记忆

读完这篇，你能给 Muse 改名字、调语气和沟通方式，查看并直接编辑它的身份、性格和记忆文件，把别的 AI 助手的聊天记录导入进来，以及在改乱时一键退回默认。

## 1. 能自定义什么

这些设置会被保存，并在所有对话之间生效：

| 项目 | 说明 |
| --- | --- |
| 名字（Name） | 改掉助理的称呼 |
| 个性与语气（Personality and tone） | 更正式、更随意、更幽默或更简洁，随你 |
| 沟通方式（Communication style） | 你喜欢怎么接收信息：简短回答、详细解释、要点列表等 |
| 记忆（Memories） | 告诉它你的名字、时区、兴趣和偏好，好让回答更贴合你 |
| 表情与形象（Emoji and identity） | Muse 有头像和标语等视觉形象，可以更新 |

## 2. 最简单的改法：直接在对话里说

以上任何一项，都可以直接在对话里告诉 Muse 要怎么改。比如：

- 回答太长了，就说 "too long"；
- 想轻松点，就说 "be more casual"。

::: tip 提示
不需要一次配完。偏好想到一条说一条，Muse 会随着时间慢慢学会。
:::

## 3. Muse 是怎么「认识你」的

按官方说法，Muse 对你的了解来自四部分：

- 你在对话里直接告诉它的信息；
- 它从你们的互动中观察到的偏好和习惯；
- 你接入的连接器提供的上下文；
- 基于文件的记忆系统。

这些内容同样可以在对话里让它改，也可以手动编辑（见下一节）。

## 4. 手动查看和编辑身份、性格、记忆文件

Muse 把「它是谁」和「它记得你什么」存成几个 Markdown 文件，入口都在助理图标下：

| 文件 | 内容 | 查看与编辑路径 |
| --- | --- | --- |
| Identity.md | 关于你的 Muse 本身：名字、形象设定（creature）、气质（vibe）、标语等 | 点 `Assistant` 图标 → `Identity`；编辑点 `Edit` |
| Soul.md | 你的 Muse「是谁」：核心信条、边界和个性 | 点 `Assistant` 图标 → `Identity` → `Soul`，可修改或清空 |
| Memory.md | 你分享过、被存为记忆的信息，用于个性化回复 | 点 `Assistant` 图标 → `Identity` → `Memory`，可修改或删除 |
| Interests.md | 你的兴趣和购物偏好摘要（仅在连接兴趣连接器时存在） | 点 `Assistant` 图标 → `Interests`；修改需在对话里让 Muse 改 |

::: warning 注意
- 帮助中心里记忆文件名有两种写法：数据管理表格写作 `Memory.md`，其他段落写作 `MEMORY.md`。两者指的是同一份记忆文件，以你界面上看到的为准。
- Interests.md 会共享给同一个帐户中心里的其他 Meta 产品用于个性化内容和广告，详见 [连接器](./05-connectors) 和 [隐私、安全与数据管理](./15-privacy-data)。
:::

## 5. 查看「它记得我什么」

随时可以直接在对话里问它记了你哪些信息，也可以打开 Memory.md 查看。想让它忘掉某个话题，用「遗忘」技能——直接说让它忘掉某个人、某件事或某段对话，它会在记忆和相关文件里尽力删除。

## 6. 退回或撤销改动

1. 让 Muse 撤销某项改动，例如："Go back to your default personality."（恢复默认性格）。
2. Muse 会确认具体重置了什么。

## 7. 从其他 AI 助手导入记忆

如果你之前在用别的 AI 助手，可以把聊天记录导进来，让 Muse 从第一天就更了解你：

1. 打开 `Settings` → `Data Controls` → `Import memory`。
2. 在原来的 AI 助手里导出你的聊天记录。
3. 把导出的 .zip 文件上传到 Muse。

更多细节见官方帮助中心：[How to customize Muse's personality and memories](https://www.meta.com/help/superintelligence/995796179982326/)、[How to manage your Muse data](https://www.meta.com/help/superintelligence/2225571704857152/)
