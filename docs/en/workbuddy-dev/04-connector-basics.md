---
title: "Connector Basics: Choose an Approach and Prepare the Package"
---

# Connector Basics: Choose an Approach and Prepare the Package

After reading this, you'll be able to decide whether your service should use MCP + Skill or CLI + Skill, and prepare the parts of the connector package both approaches share: `connector-meta.json`, the Skill, and the icon.

## What a connector is

A connector is WorkBuddy's extension interface that lets third-party apps plug their services into WorkBuddy. Once users install it, they operate your app in natural language. For example, "find all emails from hr@company.com in the last two weeks" is handled by a mail connector, and "create a meeting at 3 PM tomorrow" by a meeting connector calling a CLI.

## 1. Choose an approach

A connector can use only one approach:

| Aspect | MCP + Skill | CLI + Skill |
| --- | --- | --- |
| Use case | Plug in API services, build private tools | Plug in an existing CLI |
| Connection | MCP protocol (HTTP / SSE / stdio) | Command-line execution |
| User install | Nothing extra | WorkBuddy runs the CLI install; with `runtime` declared it can host Node.js / Python |
| Auth | Cloud OAuth recommended (`auth_mode: "server-side"`); or `token` mode where users enter credentials | WorkBuddy schedules `auth` / `status` / `unAuth`; the CLI manages its own credentials |
| Config files | `connector-meta.json` + `mcp.json` | `connector-meta.json` + `cli.json` |
| Skill | Optional (MCP has standard tool descriptions) | Strongly recommended (CLIs have no standard description) |

Official advice: if your app offers an HTTP API, prefer MCP + Skill; if it already has a mature CLI (such as `gh` or `tmeet`), CLI + Skill is the quick path. Details are in [MCP + Skill integration](./05-connector-mcp) and [CLI + Skill integration and release](./06-connector-cli).

The overall flow:

1. Choose an approach.
2. Build the MCP server or prepare the CLI.
3. Prepare the connector package to spec (metadata / connection config / Skill / icon).
4. Self-check against the submission checklist and submit for WorkBuddy review.
5. Once approved it becomes "pending release"; click publish to list it in the connector market.

## 2. Lay out the package

```
your-connector/
├── connector-meta.json
├── mcp.json 或 cli.json
├── icon.svg
└── skills/
    └── {skill-name}/
        └── SKILL.md
```

| File | Role | MCP | CLI |
| --- | --- | --- | --- |
| `connector-meta.json` | Name, description, examples, etc.; also `server_auth` for `server-side` auth | Yes | Yes |
| `mcp.json` | MCP server connection parameters | Yes | — |
| `cli.json` | CLI install, auth, and status-check config | — | Yes |
| `token-schema.json` | Form for user-entered credentials, only with `auth_mode: "token"` | As needed | — |
| `icon.svg` / `icon.png` | Market icon | Yes | Yes |
| `skills/{skill-name}/SKILL.md` | Tells the AI how to use your tools or commands | Optional | Recommended |

## 3. Write connector-meta.json

The platform recommends filling it in online with the [Connector Meta tool](https://open.workbuddy.cn/tools/connector-meta) and exporting, to avoid hand-written mistakes. MCP example:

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

Common fields ("Min version" is the WorkBuddy version from which the field takes effect):

| Field | Required | Min version | Description |
| --- | --- | --- | --- |
| `name` | Yes | Base | Display name (default / Chinese fallback), 2–20 characters recommended |
| `name_zh` / `name_en` | Optional / Yes | Base | Chinese / English display name |
| `description` | Yes | Base | Default description (fallback when zh/en is missing) |
| `description_zh` / `description_en` | Yes | Base | Chinese / English description, 20–100 characters recommended |
| `source` | Yes | Base | **Unique ID**, globally unique, English kebab-case, lowercase letters, digits, and `-` only |
| `type` | Optional | Base | `"mcp"` (default) or `"cli"`; CLI connectors must set `"cli"` |
| `auth_mode` | Optional | Base | MCP only: omitted (no auth), `"server-side"`, or `"token"` |
| `version` | Recommended | Base | Semantic version, bump on every update |
| `examples_zh` / `examples_en` | Yes | Base | Usage examples, 2–5 recommended, shown on the detail page |
| `server_auth` | Optional | v4.24.0 | Only for `auth_mode: "server-side"` |
| `name_map` / `description_map` | Optional | v5.2.0 | Override name / description per environment or account type, value `{ "zh": "...", "en": "..." }` |
| `minWorkbuddyVersion` / `maxWorkbuddyVersion` | Optional | v4.22.12 | Minimum required / maximum supported WorkBuddy version |

Name display priority: `name_map` (matching environment) > `name_zh` > `name_en` > `name`; descriptions work the same way. If you use any versioned field, also declare `minWorkbuddyVersion` (see [Version compatibility](./06-connector-cli#version-compatibility)).

## 4. Write the Skill

The path is fixed at `skills/{skill-name}/SKILL.md`; with several skills, each gets its own subfolder and WorkBuddy loads them all. Frontmatter requires `name` (kebab-case) and `description`; `version` and `author` are optional.

For MCP tools: describe each tool's purpose, parameters (as a table), and return value, give usage scenarios, and cover common errors and auth requirements.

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

For CLI commands: describe command usage rather than tool calls; list the commands, give command lines the AI can reuse directly, and explain parameters and output format. A full example is in [CLI + Skill integration and release](./06-connector-cli).

## 5. Icon and naming

| Item | Rule |
| --- | --- |
| Icon | File name is fixed as `icon` + extension; `.svg`, `.png`, `.jpg` supported; 64×64 recommended for PNG/JPG, no size limit for SVG; transparent background recommended, legible at small sizes |
| `source` | English kebab-case, globally unique, e.g. `qq-mail`, `tmeet`, `github-issues` |
| MCP server key | kebab-case, ideally the same as `source` |
| CLI config file | Always `cli.json` |

::: warning Security requirements
- Don't hard-code real tokens or keys in `connector-meta.json`, `mcp.json`, `cli.json`, Skills, or examples.
- Request only the minimum permissions; use HTTPS for remote MCP.
- Use the `password` type for sensitive credential fields; never print full credentials in logs or errors.
- Return a recognizable error when authorization expires and guide the user to reconnect.
:::

More details in the official docs (Chinese): [Connectors](https://open.workbuddy.cn/docs/connector)
