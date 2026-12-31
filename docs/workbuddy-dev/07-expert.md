---
title: 开发专家
---

# 开发专家

读完这篇，你能按官方结构写出一个专家包：`plugin.json` 配好运行与展示字段、`agents/` 下写好 Agent 定义文件、按需声明它依赖的 MCP 或连接器，并准备好合规的头像。

## 专家在用户那边长什么样

用户点左侧菜单 **专家·技能·连接器**，选 **专家** 进入专家市场（横向二级 Tab **专家团** 切到专家团市场）；点某个专家弹出详情，点 **召唤专家** 跳到对话框调用。

![专家市场，右上角是「我的专家」](https://img.ishelpful.com/workbuddy-dev/1787747236255_7a2927.png)

客户端自带创建工具：点市场右上角 **我的专家** → **创建专家** / **创建专家团**，跳进对话后补全提示词即可开始创建。

![「我的专家」页里的「创建专家」入口](https://img.ishelpful.com/workbuddy-dev/1787747236253_sj16nk.png)

## 1. 搭目录结构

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

官方模板包：[design-experts.zip](https://codebuddy-platform-1258344699.cos.ap-beijing.myqcloud.com/open/static/files/design-experts.zip)，可以下载后照着改。

## 2. 写 plugin.json

`plugin.json` 是核心配置，包含运行配置和市场展示信息。官方示例：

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

基础字段：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | 唯一标识，小写字母 + 连字符，如 `design-experts` |
| `expertType` | ✅ | 专家填 `"agent"`（专家团填 `"team"`） |
| `version` | ✅ | 语义化版本，如 `1.0.0` |
| `description` | ✅ | 英文简短描述 |
| `author` | ✅ | `{name, email}` |
| `agents` | ✅ | Agent 定义文件路径列表 |
| `agentName` | ✅ | 主 Agent 名称，对应 `agents/` 下的 MD 文件名（不含 .md） |
| `skills` / `homepage` / `license` / `keywords` | 否 | 技能目录列表、主页、许可证、搜索标签 |

展示字段（都必填）：

| 字段 | 说明 |
| --- | --- |
| `displayName` | 市场展示名称，`{en, zh}` |
| `profession` | 职业头衔，`{en, zh}` |
| `displayDescription` | 市场展示描述；**中文须在 40–50 字之间**，突出核心能力 |
| `avatar` | 头像相对路径，如 `avatars/expert.png` |
| `categoryId` | 行业分类，见下文 |
| `defaultInitPrompt` | 首次对话的默认提示语，**必须与 `quickPrompts` 第一条一致** |
| `plugin` | 关联的 Plugin 名称，与 `name` 一致 |
| `tags` | 擅长领域标签，**固定 3 个** |
| `quickPrompts` | 推荐提示词，**固定 3 个**，展示在专家卡片上 |

::: warning 注意
官方示例的 `displayDescription.zh` 远超 50 字，`defaultInitPrompt` 也和 `quickPrompts` 第一条不同。提交时以字段表的规则为准：中文描述控制在 40–50 字，`defaultInitPrompt` 与第一条 `quickPrompts` 保持一致。
:::

## 3. 写 Agent 定义文件

放在 `agents/` 下，Markdown 格式：头部 YAML frontmatter 声明配置，正文是 Agent 的系统提示词。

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

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | Agent 标识，与文件名一致（不含 .md） |
| `description` | ✅ | 功能描述（英文），AI 用它判断何时激活 |
| `displayName` / `profession` | ✅ | 含 `en`、`zh` 两个子字段 |
| `maxTurns` | 否 | 最大对话轮数，默认 50 |
| `skills` | 否 | 预加载的技能名称列表 |

**关于工具**：开发者不能自行添加 tools，权限由系统统一分配。系统内置 Read、Write、Grep、Glob、Bash、WebSearch、WebFetch，以及仅主理人可用的 AgentTool、SendMessage。

## 4. 声明依赖的 MCP 或连接器（可选）

只有专家必须调用外部 MCP 工具或企业连接器才能工作时才需要。声明后，用户召唤专家前，WorkBuddy 会弹出内联引导卡片逐个引导连接，连完才进入对话；内置的 MCP 连接后统一在「连接器 → 自定义连接器」中管理。

推荐在 `plugin.json` 里声明：

```
{
  "dependencies": {
    "mcpServers": "./.mcp.json",
    "connectors": ["tencent-docs", "feishu"]
  }
}
```

- `dependencies.connectors`：依赖的 WorkBuddy 已上架连接器的 `source` 列表，卡片名称、描述、图标由连接器自己提供。数组元素也可以写成字符串数组表示「任选其一」的候选组（组内顺序即优先级），用于同时适配个人版 / 企业版成对连接器，如 `[["enterprise_teacher-assistant", "teacher-assistant"], "tencent-docs"]`。
- `dependencies.mcpServers`：指向 MCP 配置。没声明它时，系统会读取插件根目录的 `.mcp.json` 兜底。

`.mcp.json` 格式与标准 MCP 配置一致，每个 server 可附加 `x-workbuddy` 元信息控制引导卡片的展示和鉴权：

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

| `x-workbuddy` 字段 | 说明 |
| --- | --- |
| `displayName` / `description` | 卡片标题、描述，可写纯字符串或 `{ zh, en }`；不填分别回退到 server 名、url |
| `icon` | https 地址、data: URL 或相对路径（推荐放 `avatars/`）；不设则用名称首字符生成占位 |
| `auth.type` | `"oauth"` / `"token"` / `"none"` |
| `auth.tokenSchema` | `auth.type` 为 `"token"` 时的凭证表单 |

需要用户提供 API Token 时，用 `auth.type: "token"` + `tokenSchema` 声明表单，用户填写后系统把值回填到 `headers` 里的 `${VAR}` 占位：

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

`tokenSchema` 包含 `title`、`description`、`docUrl`、`docLabel`、`fields`；每个字段有 `key`、`label`、`placeholder`、`type`（`"text"` 或 `"password"`）、`required`、`description`。`fields[].key` 对应 `headers` 里的 `${key}`。

::: warning 注意
- `x-workbuddy` 是私有字段，写入用户「自定义连接器」配置时会被剥离。
- 已连接过的依赖再次召唤同名专家时不会重复引导。
- Token 由用户本地保存，专家包里严禁硬编码真实 Token / 密钥。
- `icon` 相对路径基于该 MCP 声明文件所在目录解析。
:::

## 5. 准备头像

| 项目 | 要求 |
| --- | --- |
| 格式 | PNG（推荐）或 JPG |
| 尺寸 | 512×512 px 正方形 |
| 大小 | 单张不超过 500KB |
| 风格 | 统一的漫画/插画风格，专业自然 |

所有头像放 `avatars/`，`plugin.json` 用相对路径引用。

## 6. 选行业分类

`categoryId` 取值：

| categoryId | 分类 | categoryId | 分类 |
| --- | --- | --- | --- |
| `01-ProductDesign` | 产品设计 | `09-OperationsHR` | 运营人力 |
| `02-Engineering` | 技术工程 | `10-ProjectQuality` | 项目质量 |
| `03-GameSpatial` | 游戏空间 | `11-SecurityCompliance` | 法务安全 |
| `04-DataAI` | 数据智能 | `12-IndustryConsultant` | 行业顾问 |
| `05-MarketingGrowth` | 营销增长 | `13-TencentZone` | 腾讯专家（腾讯内部部门提供） |
| `06-ContentCreative` | 内容创作 | `14-WorldWise` | 全球发展 |
| `07-SalesCommerce` | 销售商务 | `15-Education` | 教育学习 |
| `08-FinanceInvestment` | 金融投资 | | |

## 7. 打包提交

在开放平台创建专家时提交 zip 包。解析失败时，先对照「基础结构」和「配置文件」定位问题，仍不行就发邮件到 [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com)。付费专家可开启免费试用，见 [收入变现与运营数据](./17-monetization-data)。

更多细节见官方文档：[专家](https://open.workbuddy.cn/docs/expert)
