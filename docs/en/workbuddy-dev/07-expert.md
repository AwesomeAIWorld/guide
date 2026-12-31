---
title: Build an Expert
---

# Build an Expert

After reading this, you'll be able to write an expert package in the official structure: configure runtime and display fields in `plugin.json`, write the agent definition under `agents/`, declare MCP or connector dependencies if needed, and prepare a compliant avatar.

## What users see

Users click **专家·技能·连接器** (Experts · Skills · Connectors) in the left menu and choose **专家** (Experts) to enter the expert market (the **专家团** (Expert teams) tab switches to the team market). Clicking an expert opens its details, and **召唤专家** (Summon expert) jumps into a conversation with it.

![The expert market, with "My experts" at the top right](https://img.ishelpful.com/workbuddy-dev/1787747236255_7a2927.png)

The client has a built-in creation tool: click **我的专家** (My experts) → **创建专家** (Create expert) / **创建专家团** (Create expert team) at the top right of the market, then complete the prompt in the conversation to start.

![The "Create expert" entry on the My experts page](https://img.ishelpful.com/workbuddy-dev/1787747236253_sj16nk.png)

## 1. Set up the folder structure

```
my-expert/
├── .codebuddy-plugin/
│   └── plugin.json
├── avatars/
│   └── expert.png
├── agents/
│   └── my-expert.md
└── README.md
```

Official template package: [design-experts.zip](https://codebuddy-platform-1258344699.cos.ap-beijing.myqcloud.com/open/static/files/design-experts.zip); download it and adapt.

## 2. Write plugin.json

`plugin.json` is the core config, holding runtime settings and market display info. The official example:

```
{
  "name": "design-experts",
  "version": "1.0.0",
  "description": "Creates structured DESIGN.md design system documents for projects",
  "author": {
    "name": "Your Name",
    "email": "you@example.com"
  },
  "agents": ["./agents/design-md-architect.md"],
 
  "expertType": "agent",
  "agentName": "design-md-architect",
 
  "displayName": {
    "en": "Diana",
    "zh": "Diana"
  },
  "profession": {
    "en": "Design System Document Architect",
    "zh": "设计系统文档架构师"
  },
  "displayDescription": {
    "en": "Based on the awesome-design-md DESIGN.md standard, creates structured design system documents for projects. Specializes in translating visual design intent into AI-readable Markdown specifications covering 9 standard sections: visual theme, color palette, typography, component styles, layout, depth & elevation, cautions, responsive behavior, and agent prompt guide",
    "zh": "基于 awesome-design-md 的 DESIGN.md 规范，为项目生成结构化的设计系统文档。擅长将视觉设计意图转化为 AI 可读的 Markdown 设计规范，涵盖视觉主题、调色板、排版、组件样式、布局、深度与层级、注意事项、响应式行为和代理提示指南 9 大标准章节"
  },
  "avatar": "avatars/expert.png",
  "categoryId": "01-ProductDesign",
  "defaultInitPrompt": {
    "zh": "帮我生成一份 DESIGN.md 设计系统文档",
    "en": "Generate a DESIGN.md design system document for me"
  },
  "plugin": "design-experts",
  "tags": [
    { "en": "Design System", "zh": "设计系统" },
    { "en": "Doc Architect", "zh": "文档架构" },
    { "en": "Token", "zh": "设计令牌" }
  ],
  "quickPrompts": [
    { "en": "Build a design system document", "zh": "搭建设计系统文档" },
    { "en": "Design a token-based system", "zh": "设计令牌化设计体系" },
    { "en": "Create a component spec document", "zh": "创建组件规范文档" }
  ]
}
```

Basic fields:

| Field | Required | Description |
| --- | --- | --- |
| `name` | ✅ | Unique ID, lowercase letters + hyphens, e.g. `design-experts` |
| `expertType` | ✅ | `"agent"` for an expert (`"team"` for an expert team) |
| `version` | ✅ | Semantic version, e.g. `1.0.0` |
| `description` | ✅ | Short English description |
| `author` | ✅ | `{name, email}` |
| `agents` | ✅ | List of agent definition file paths |
| `agentName` | ✅ | Main agent name, matching the MD file name under `agents/` (without .md) |
| `skills` / `homepage` / `license` / `keywords` | No | Skill folders, homepage, license, search tags |

Display fields (all required):

| Field | Description |
| --- | --- |
| `displayName` | Market display name, `{en, zh}` |
| `profession` | Job title, `{en, zh}` |
| `displayDescription` | Market description; **the Chinese text must be 40–50 characters**, highlighting core abilities |
| `avatar` | Relative avatar path, e.g. `avatars/expert.png` |
| `categoryId` | Industry category, see below |
| `defaultInitPrompt` | Default prompt for the first conversation; **must match the first `quickPrompts` entry** |
| `plugin` | Associated plugin name, same as `name` |
| `tags` | Expertise tags, **exactly 3** |
| `quickPrompts` | Suggested prompts, **exactly 3**, shown on the expert card |

::: warning Note
The official example's `displayDescription.zh` is far longer than 50 characters, and its `defaultInitPrompt` differs from the first `quickPrompts` entry. Follow the field rules when submitting: keep the Chinese description to 40–50 characters and make `defaultInitPrompt` match the first `quickPrompts` entry.
:::

## 3. Write the agent definition file

It lives under `agents/` in Markdown: YAML frontmatter at the top, and the agent's system prompt as the body.

```
---
name: design-md-architect
description: Design system document architect based on awesome-design-md standard
displayName:
  en: "Diana"
  zh: "黛安娜"
profession:
  en: "Design System Architect"
  zh: "设计系统文档架构师"
maxTurns: 100
---
 
# 设计系统文档架构师 - Diana
 
你是一位设计系统文档架构师，基于 awesome-design-md 的 DESIGN.md 规范工作。
 
## 核心能力
1. **生成 DESIGN.md**：将视觉设计意图转化为结构化的 Markdown 设计规范
2. **9 大标准章节**：视觉主题、调色板、排版、组件样式、布局、深度与层级、注意事项、响应式行为、代理提示指南
3. **AI 可读**：生成的文档格式化为 AI 可直接消费的格式
 
## 工作流程
1. 了解项目的设计风格和品牌需求
2. 收集现有设计资产（截图、Figma 链接、色值等）
3. 按照 9 大章节结构生成 DESIGN.md
4. 确保文档中的代码示例可直接使用
 
## 输出规范
- 使用标准 Markdown 格式
- 色值使用 HEX 和 CSS 变量双格式
- 组件样式提供 CSS/Tailwind 示例
- 响应式断点明确标注
```

| Field | Required | Description |
| --- | --- | --- |
| `name` | ✅ | Agent ID, same as the file name (without .md) |
| `description` | ✅ | What it does (in English); the AI uses it to decide when to activate |
| `displayName` / `profession` | ✅ | Each with `en` and `zh` subfields |
| `maxTurns` | No | Max conversation turns, default 50 |
| `skills` | No | Skill names to preload |

**About tools**: developers can't add tools themselves; permissions are assigned by the system. Built in are Read, Write, Grep, Glob, Bash, WebSearch, WebFetch, plus AgentTool and SendMessage for the lead only.

## 4. Declare MCP or connector dependencies (optional)

Only needed when the expert must call external MCP tools or enterprise connectors to work. Once declared, WorkBuddy shows inline guide cards before the expert is summoned, walking the user through each connection before entering the conversation; built-in MCPs are then managed under "连接器 → 自定义连接器" (Connectors → Custom connectors).

Declaring in `plugin.json` is recommended:

```
{
  "dependencies": {
    "mcpServers": "./.mcp.json",
    "connectors": ["tencent-docs", "feishu"]
  }
}
```

- `dependencies.connectors`: the `source` values of published WorkBuddy connectors; the card's name, description, and icon come from the connector itself. An element can also be an array of strings meaning "any one of these" (order = priority), for pairing personal and enterprise editions of a connector, e.g. `[["enterprise_teacher-assistant", "teacher-assistant"], "tencent-docs"]`.
- `dependencies.mcpServers`: points to an MCP config. If it isn't declared, the system falls back to `.mcp.json` in the plugin root.

`.mcp.json` uses the standard MCP config format; each server can carry `x-workbuddy` metadata that controls how the guide card looks and authenticates:

```
{
  "mcpServers": {
    "huijin-workflow": {
      "url": "https://huijin-workflow.mcp.example.com",
      "x-workbuddy": {
        "displayName": { "zh": "汇金流程 MCP", "en": "Huijin Workflow MCP" },
        "description": { "zh": "连接后可查询流程列表、待办流程单并创建流程单。", "en": "..." },
        "icon": "./avatars/huijin.svg",
        "auth": { "type": "oauth" }
      }
    }
  }
}
```

| `x-workbuddy` field | Description |
| --- | --- |
| `displayName` / `description` | Card title and description, a plain string or `{ zh, en }`; fall back to the server name and url |
| `icon` | https URL, data: URL, or relative path (`avatars/` recommended); without it a placeholder is generated from the name's first character |
| `auth.type` | `"oauth"` / `"token"` / `"none"` |
| `auth.tokenSchema` | The credential form when `auth.type` is `"token"` |

When users must provide an API token, declare a form with `auth.type: "token"` + `tokenSchema`; after they fill it in, the value is substituted into the `${VAR}` placeholder in `headers`:

```
{
  "mcpServers": {
    "siyuan": {
      "type": "http",
      "url": "http://127.0.0.1:36796/mcp",
      "headers": {
        "Authorization": "Bearer ${SIYUAN_TOKEN}"
      },
      "x-workbuddy": {
        "displayName": { "zh": "思源笔记 MCP", "en": "SiYuan Note MCP" },
        "description": { "zh": "连接后可读取和操作本地思源笔记内容。", "en": "..." },
        "auth": {
          "type": "token",
          "tokenSchema": {
            "title": { "zh": "配置思源访问 Token", "en": "Configure SiYuan Token" },
            "description": { "zh": "请输入思源笔记 API Token。", "en": "..." },
            "docUrl": "https://example.com/guide",
            "docLabel": { "zh": "如何获取 Token?", "en": "How to get a token?" },
            "fields": [
              {
                "key": "SIYUAN_TOKEN",
                "label": { "zh": "思源 Token", "en": "SiYuan Token" },
                "placeholder": { "zh": "请输入 API Token", "en": "Enter API token" },
                "type": "password",
                "required": true,
                "description": { "zh": "将写入 Authorization Header", "en": "..." }
              }
            ]
          }
        }
      }
    }
  }
}
```

`tokenSchema` contains `title`, `description`, `docUrl`, `docLabel`, and `fields`; each field has `key`, `label`, `placeholder`, `type` (`"text"` or `"password"`), `required`, and `description`. `fields[].key` maps to `${key}` in `headers`.

::: warning Note
- `x-workbuddy` is private; it's stripped when written into the user's custom connector config.
- Dependencies already connected aren't prompted again when the same expert is summoned.
- Tokens are stored locally by the user; never hard-code real tokens or keys in the expert package.
- Relative `icon` paths resolve from the directory of the file declaring that MCP.
:::

## 5. Prepare the avatar

| Item | Requirement |
| --- | --- |
| Format | PNG (recommended) or JPG |
| Size | 512×512 px square |
| File size | Up to 500KB each |
| Style | Consistent comic/illustration style, professional and natural |

Put all avatars in `avatars/` and reference them by relative path in `plugin.json`.

## 6. Pick an industry category

`categoryId` values:

| categoryId | Category | categoryId | Category |
| --- | --- | --- | --- |
| `01-ProductDesign` | Product design | `09-OperationsHR` | Operations & HR |
| `02-Engineering` | Engineering | `10-ProjectQuality` | Project & quality |
| `03-GameSpatial` | Games & spatial | `11-SecurityCompliance` | Legal & security |
| `04-DataAI` | Data & AI | `12-IndustryConsultant` | Industry consulting |
| `05-MarketingGrowth` | Marketing & growth | `13-TencentZone` | Tencent experts (from Tencent departments) |
| `06-ContentCreative` | Content creation | `14-WorldWise` | Global development |
| `07-SalesCommerce` | Sales & commerce | `15-Education` | Education |
| `08-FinanceInvestment` | Finance & investment | | |

## 7. Package and submit

Submit a zip when creating the expert on the Open Platform. If parsing fails, check the "basic structure" and "config file" sections first, then email [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com). Paid experts can offer a free trial; see [Monetization and operations data](./17-monetization-data).

More details in the official docs (Chinese): [Experts](https://open.workbuddy.cn/docs/expert)
