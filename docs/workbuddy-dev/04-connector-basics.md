---
title: 连接器入门：选方案与准备包
---

# 连接器入门：选方案与准备包

读完这篇，你能判断自己的服务该走 MCP + Skill 还是 CLI + Skill，并准备好两种方案共用的连接器包：`connector-meta.json`、Skill、图标。

## 连接器是什么

Connector（连接器）是 WorkBuddy 的扩展接口，让第三方应用把服务接入 WorkBuddy。用户安装后，用自然语言就能操作你的应用，比如「找出最近两周来自 hr@company.com 的所有邮件」由邮箱连接器完成，「帮我创建一个明天下午 3 点的会议」由会议连接器调用 CLI 完成。

## 1. 选接入方案

一个连接器只能选一种方案：

| 维度 | MCP + Skill | CLI + Skill |
| --- | --- | --- |
| 适用场景 | 接入 API 服务、开发私有工具 | 接入已有的 CLI 工具 |
| 连接方式 | MCP 协议（HTTP / SSE / stdio） | 命令行执行 |
| 用户安装 | 无需额外安装 | WorkBuddy 自动执行 CLI 安装；声明 `runtime` 后可托管 Node.js / Python |
| 认证 | 推荐云端 OAuth（`auth_mode: "server-side"`）；也可 `token` 模式由用户填凭证 | WorkBuddy 调度 `auth` / `status` / `unAuth`，凭证由 CLI 自己管理 |
| 配置文件 | `connector-meta.json` + `mcp.json` | `connector-meta.json` + `cli.json` |
| Skill | 可选（MCP 有标准工具描述） | 强烈推荐（CLI 无标准描述） |

官方建议：应用提供 HTTP API 的，优先用 MCP + Skill；已有成熟 CLI（如 `gh`、`tmeet`）的，用 CLI + Skill 快速接入。两种方案的细节分别见 [MCP + Skill 接入](./05-connector-mcp) 和 [CLI + Skill 接入与发布](./06-connector-cli)。

整体流程：

1. 选接入方案。
2. 开发 MCP Server 或准备 CLI 工具。
3. 按规范准备连接器包（元信息 / 连接配置 / Skill / 图标）。
4. 对照提交检查清单自查后，提交至 WorkBuddy 审核。
5. 审核通过后转为待发布状态，点击发布后上架到连接器市场。

## 2. 搭连接器包

```
your-connector/
├── connector-meta.json
├── mcp.json 或 cli.json
├── icon.svg
└── skills/
    └── {skill-name}/
        └── SKILL.md
```

| 文件 | 职责 | MCP 方案 | CLI 方案 |
| --- | --- | --- | --- |
| `connector-meta.json` | 名称、描述、示例等元信息；`server-side` 认证时另含 `server_auth` | 是 | 是 |
| `mcp.json` | MCP Server 连接参数 | 是 | — |
| `cli.json` | CLI 的安装、认证和状态检测配置 | — | 是 |
| `token-schema.json` | 用户自填凭证的表单，仅 `auth_mode: "token"` 时需要 | 按需 | — |
| `icon.svg` / `icon.png` | 市场展示图标 | 是 | 是 |
| `skills/{skill-name}/SKILL.md` | 告诉 AI 如何使用你的工具或命令 | 可选 | 推荐 |

## 3. 写 connector-meta.json

建议用开放平台的 [Connector Meta 工具](https://open.workbuddy.cn/tools/connector-meta) 在线填写并导出，减少手写错误。MCP 方案示例：

```
{
  "name": "QQ邮箱",
  "name_zh": "QQ邮箱",
  "name_en": "QQ Mail",
  "description": "Send, search, and organize your QQ Mail inbox.",
  "description_zh": "收发、搜索和整理 QQ 邮件。",
  "description_en": "Send, search, and organize your QQ Mail inbox.",
  "source": "qq-mail",
  "examples_zh": ["找出最近两周来自 hr@company.com 的所有邮件"],
  "examples_en": ["Find all emails from hr@company.com in the last two weeks"]
}
```

常用字段（「最低版本」指该字段从哪个 WorkBuddy 版本起生效）：

| 字段 | 必填 | 最低版本 | 说明 |
| --- | --- | --- | --- |
| `name` | 是 | 基础 | 显示名称（默认/中文兜底），建议 2–20 个字符 |
| `name_zh` / `name_en` | 可选 / 是 | 基础 | 中文 / 英文显示名称 |
| `description` | 是 | 基础 | 默认描述（中英文缺失时兜底） |
| `description_zh` / `description_en` | 是 | 基础 | 中 / 英文描述，建议 20–100 个字符 |
| `source` | 是 | 基础 | **唯一标识**，全局唯一，英文 kebab-case，只允许小写字母、数字和 `-` |
| `type` | 可选 | 基础 | `"mcp"`（默认）或 `"cli"`；CLI 方案必须设为 `"cli"` |
| `auth_mode` | 可选 | 基础 | 仅 MCP 方案：省略（无需认证）、`"server-side"` 或 `"token"` |
| `version` | 建议 | 基础 | 语义化版本号，每次更新递增 |
| `examples_zh` / `examples_en` | 是 | 基础 | 使用示例，建议 2–5 个，展示在详情页 |
| `server_auth` | 可选 | v4.24.0 | 仅 `auth_mode: "server-side"` 时需要 |
| `name_map` / `description_map` | 可选 | v5.2.0 | 按环境/账号形态覆盖显示名、描述，值为 `{ "zh": "...", "en": "..." }` |
| `minWorkbuddyVersion` / `maxWorkbuddyVersion` | 可选 | v4.22.12 | 要求的最低 / 支持的最高 WorkBuddy 版本 |

名称展示优先级：`name_map`（命中环境）> `name_zh` > `name_en` > `name`；描述同理。用到带版本号的字段，要同时声明 `minWorkbuddyVersion`（见 [版本兼容性](./06-connector-cli#版本兼容性)）。

## 4. 写 Skill

路径固定为 `skills/{skill-name}/SKILL.md`，有多个 Skill 时每个独立一个子目录，WorkBuddy 会全部加载。frontmatter 必填 `name`（kebab-case）和 `description`，可选 `version`、`author`。

MCP 工具类写法：逐一说明每个工具的用途、参数（用表格）、返回值，给使用场景，说明常见错误和认证要求。

```
---
name: qq-mail-skill
description: QQ 邮箱操作技能 - 收发、搜索、整理邮件
---

# QQ Mail Skill

## 可用工具

### search_emails - 搜索邮件

搜索指定条件的邮件。

| 参数  | 类型   | 必填 | 说明                  |
| ----- | ------ | :--: | --------------------- |
| query | string |  是  | 搜索关键词            |
| limit | number |  -   | 返回数量上限，默认 20 |

## 注意事项

- 需用户先完成授权后使用
```

CLI 命令类写法：描述命令用法而不是工具调用，列出可用命令、给出能直接复用的命令行示例、说明参数与输出格式。完整示例见 [CLI + Skill 接入与发布](./06-connector-cli)。

## 5. 准备图标与命名

| 项目 | 规范 |
| --- | --- |
| 图标 | 文件名固定为 `icon` + 扩展名，支持 `.svg`、`.png`、`.jpg`；PNG/JPG 建议 64×64，SVG 无尺寸限制；建议透明背景，小尺寸下可辨识 |
| `source` | 英文 kebab-case，全局唯一，如 `qq-mail`、`tmeet`、`github-issues` |
| MCP Server key | kebab-case，建议与 `source` 一致 |
| CLI 配置文件名 | 固定为 `cli.json` |

::: warning 安全要求
- 不要在 `connector-meta.json`、`mcp.json`、`cli.json`、Skill 或示例中硬编码真实 Token、密钥。
- 只申请业务所需的最小权限；远程 MCP 用 HTTPS。
- 敏感凭证字段用 `password` 类型，日志和错误信息里不输出完整凭证。
- 授权失效时返回可识别的错误，引导用户重新连接。
:::

更多细节见官方文档：[连接器](https://open.workbuddy.cn/docs/connector)
