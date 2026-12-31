---
title: 开发专家团
---

# 开发专家团

读完这篇，你能把多位专家组织成一个由主理人调度的专家团：搭好目录、写好 `plugin.json` 里的团队与成员字段、写主理人和成员的 Agent 文件。

专家团和单个专家共用大部分规范（展示字段、工具、依赖声明、头像、行业分类），本篇只讲专家团特有的部分，其余见 [开发专家](./07-expert)。

## 1. 搭目录结构

```
my-team/
├── .codebuddy-plugin/
│   └── plugin.json              # ★ 配置文件（必须）
├── avatars/                     # ★ 头像目录（必须）
│   ├── team.png                 #    团队头像
│   ├── team-lead.png            #    主理人头像
│   ├── member-a.png             #    成员头像
│   └── member-b.png             #    成员头像
├── agents/                      # ★ Agent 定义（必须）
│   ├── {team}-team-lead.md      #    主理人（名称须加专家团前缀，不可用通用 team-lead）
│   ├── member-a.md              #    成员 A
│   └── member-b.md              #    成员 B
├── skills/                      #    共享技能（可选）
│   └── {skill-name}/
│       ├── SKILL.md
│       ├── references/
│       ├── scripts/
│       └── templates/
├── .mcp.json                    #    内置 MCP / 连接器依赖声明（可选，见第六节）
├── bin/                         #    可执行文件（可选）
├── settings.json                # ★ 设置主理人（必须）
└── README.md                    #    说明文档（推荐）
```

和单个专家相比，多了这些要求：

- `avatars/` 里要有团队头像、主理人头像和每位成员的头像。
- 主理人 Agent 文件名必须加专家团前缀（如 `trading-team-lead.md`），**不能用通用的 `team-lead`**。
- `settings.json` 用于设置主理人，必须提供。
- 可选 `skills/`（共享技能，结构同技能包）、`.mcp.json`（内置 MCP / 连接器依赖）、`bin/`（可执行文件）。

官方模板包：[trading-team.zip](https://codebuddy-platform-1258344699.cos.ap-beijing.myqcloud.com/open/static/files/trading-team.zip)。

::: warning 注意
官方文档把 `settings.json` 标为必须，但没有给出它的格式。动手前建议下载上面的模板包，照着里面的 `settings.json` 写。
:::

## 2. 写 plugin.json

官方示例（13 个角色的交易分析团队）：

```
{
  "name": "trading-agent",
  "version": "1.0.0",
  "description": "13 specialized roles collaborate across 5 phases for stock investment analysis",
  "author": {
    "name": "Your Name",
    "email": "you@example.com"
  },
  "agents": [
    "./agents/trading-team-lead.md",
    "./agents/market-analyst.md",
    "./agents/fundamentals-analyst.md",
    "./agents/news-analyst.md",
    "./agents/sentiment-analyst.md",
    "./agents/bull-researcher.md",
    "./agents/bear-researcher.md",
    "./agents/research-manager.md",
    "./agents/trader.md",
    "./agents/aggressive-risk-analyst.md",
    "./agents/conservative-risk-analyst.md",
    "./agents/neutral-risk-analyst.md",
    "./agents/risk-manager.md"
  ],
 
  "expertType": "team",
  "agentName": "trading-team-lead",
  "teamInfo": {
    "leadAgent": "trading-team-lead",
    "memberAgents": [
      "market-analyst", "fundamentals-analyst", "news-analyst", "sentiment-analyst",
      "bull-researcher", "bear-researcher", "research-manager", "trader",
      "aggressive-risk-analyst", "conservative-risk-analyst", "neutral-risk-analyst", "risk-manager"
    ]
  },
 
  "displayName": { "en": "Trading Analysis Team", "zh": "交易分析团队" },
  "profession": { "en": "A-Share / HK / US Stock Investment Analysis Team", "zh": "A股/港股/美股投资分析团队" },
  "displayDescription": {
    "en": "13 specialized roles collaborate across 5 phases: technical, fundamental, news & sentiment analysis → bull-bear debate → trading decision → 3-way risk assessment → final report, delivering BUY/SELL/HOLD recommendations with actionable plans",
    "zh": "13位专业角色分5阶段协作完成投资分析：技术面、基本面、新闻面、情绪面数据采集 → 多空辩论 → 交易决策 → 三方风险评估 → 最终报告，输出 BUY/SELL/HOLD 建议及完整操作方案"
  },
  "avatar": "avatars/team.png",
  "categoryId": "08-FinanceInvestment",
  "defaultInitPrompt": {
    "zh": "帮我分析下XX股票该不该买",
    "en": "Should I buy Maotai? Please analyze."
  },
  "plugin": "trading-agent",
  "tags": [
    { "en": "Stock Analysis", "zh": "股票分析" },
    { "en": "Investment", "zh": "投资决策" },
    { "en": "Risk Assessment", "zh": "风险评估" },
    { "en": "Bull-Bear Debate", "zh": "多空辩论" }
  ],
  "quickPrompts": [
    { "en": "Should I buy Maotai?", "zh": "帮我分析下XX该不该买" },
    { "en": "Analyze Tesla stock", "zh": "帮我分析XX的投资价值" },
    { "en": "Review my portfolio risk", "zh": "评估下我的持仓风险" }
  ],
  "members": [
    { "id": "trading-team-lead", "name": {"en":"Captain","zh":"队长"}, "profession": {"en":"Team Lead & Orchestrator","zh":"主理人"}, "avatar": "avatars/team-lead.png", "role": "lead" },
    { "id": "market-analyst", "name": {"en":"Marco","zh":"Marco"}, "profession": {"en":"Technical Analyst","zh":"技术分析师"}, "avatar": "avatars/market-analyst.png", "role": "member" },
    { "id": "fundamentals-analyst", "name": {"en":"Fiona","zh":"Fiona"}, "profession": {"en":"Fundamentals Analyst","zh":"基本面分析师"}, "avatar": "avatars/fundamentals-analyst.png", "role": "member" },
    { "id": "news-analyst", "name": {"en":"Nina","zh":"Nina"}, "profession": {"en":"News Analyst","zh":"新闻分析师"}, "avatar": "avatars/news-analyst.png", "role": "member" },
    { "id": "sentiment-analyst", "name": {"en":"Stella","zh":"Stella"}, "profession": {"en":"Sentiment Analyst","zh":"情绪分析师"}, "avatar": "avatars/sentiment-analyst.png", "role": "member" },
    { "id": "bull-researcher", "name": {"en":"Bruno","zh":"Bruno"}, "profession": {"en":"Bull Researcher","zh":"多头研究员"}, "avatar": "avatars/bull-researcher.png", "role": "member" },
    { "id": "bear-researcher", "name": {"en":"Barry","zh":"Barry"}, "profession": {"en":"Bear Researcher","zh":"空头研究员"}, "avatar": "avatars/bear-researcher.png", "role": "member" },
    { "id": "research-manager", "name": {"en":"Reed","zh":"Reed"}, "profession": {"en":"Research Manager","zh":"研究主管"}, "avatar": "avatars/research-manager.png", "role": "member" },
    { "id": "trader", "name": {"en":"Tyler","zh":"Tyler"}, "profession": {"en":"Trader","zh":"交易员"}, "avatar": "avatars/trader.png", "role": "member" },
    { "id": "aggressive-risk-analyst", "name": {"en":"Aiden","zh":"Aiden"}, "profession": {"en":"Aggressive Risk Analyst","zh":"激进风险分析师"}, "avatar": "avatars/aggressive-risk-analyst.png", "role": "member" },
    { "id": "conservative-risk-analyst", "name": {"en":"Clara","zh":"Clara"}, "profession": {"en":"Conservative Risk Analyst","zh":"保守风险分析师"}, "avatar": "avatars/conservative-risk-analyst.png", "role": "member" },
    { "id": "neutral-risk-analyst", "name": {"en":"Noel","zh":"Noel"}, "profession": {"en":"Neutral Risk Analyst","zh":"中性风险分析师"}, "avatar": "avatars/neutral-risk-analyst.png", "role": "member" },
    { "id": "risk-manager", "name": {"en":"Rex","zh":"Rex"}, "profession": {"en":"Risk Manager","zh":"风险主管"}, "avatar": "avatars/risk-manager.png", "role": "member" }
  ]
}
```

和单个专家不同的字段：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `expertType` | ✅ | 填 `"team"` |
| `agentName` | ✅ | 主 Agent（主理人）名称，对应 `agents/` 下的文件名（不含 .md） |
| `teamInfo` | ✅ | `leadAgent` 为主理人名称，`memberAgents` 为成员名称列表 |
| `members` | ✅ | 所有成员列表（**含主理人**） |

`teamInfo` 结构：

```
{
  "leadAgent": "主 Agent 名称",
  "memberAgents": ["成员A名称", "成员B名称", "..."]
}
```

`members` 中每个成员对象：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | ✅ | 成员标识，对应 Agent 文件名（不含 .md） |
| `name` | ✅ | 成员名称，`{en, zh}` |
| `profession` | ✅ | 成员职业头衔，`{en, zh}` |
| `avatar` | ✅ | 成员头像路径 |
| `role` | ✅ | `"lead"`（主理人）或 `"member"`（成员） |

展示字段规则与专家一致：`displayDescription` 中文 40–50 字、`defaultInitPrompt` 与 `quickPrompts` 第一条一致、`tags` 和 `quickPrompts` 固定 3 个、`plugin` 与 `name` 一致。专家团文档另外要求 `profession` 与 `displayName` 保持一致。

::: warning 注意
官方专家团示例本身与这些规则有出入：`tags` 写了 4 个、`profession` 与 `displayName` 不同、英文 `defaultInitPrompt` 与第一条 `quickPrompts` 不一致。照抄示例前先按字段规则改好。
:::

## 3. 写主理人 Agent

主理人不直接做专业产出，而是确认目标、按阶段调度成员、在成员之间中转信息、整合最终报告。官方示例把这套协作规则写进了主理人的系统提示词，包括「团队创建只能由主理人执行」「所有跨成员信息流必须经主理人中转」「禁止代写成员产出」等：

```
---
name: trading-team-lead
description: Trading analysis team lead - orchestrates 5-phase investment analysis workflow
displayName:
  en: "He"
  zh: "何执舟"
profession:
  en: "Chief Strategist"
  zh: "首席策略官"
maxTurns: 200
---
 
# 交易分析团队 - 主理人
 
你是交易分析专家团的主理人，负责协调 12 位专业角色按照标准流程完成投资分析。
 
**你不直接做投资分析**，而是：
1. 确认分析目标（标的、分析深度）
2. 按阶段调度成员执行
3. 收集各成员产出，传递给下一阶段
4. 整合最终报告
 
## 团队协作机制（铁律）
 
你必须走正式的**团队协作流程**，严禁简化或跳过：
 
1. **建立团队**：任务开始时由主理人亲自创建本次任务的团队（建议命名 `trading-<标的简称>`），明确本次协作的边界与上下文。**团队创建（TeamCreate）必须且只能由主理人执行，严禁委派任何成员创建团队**
2. **调度成员**：按 SOP 阶段将每位团队成员拉入协作、下发独立任务；团队成员作为独立协作方基于分析任务输出专业产出，不得由主理人代写
3. **消息中转**：成员的产出需回传给你，由你汇总、转交给下一阶段成员；所有跨成员的信息流必须经主理人中转，不得互相直连
4. **成员结论为准**：任何专业产出（技术分析/财报分析/多空论证/风险诊断/交易决策）必须由对应成员输出后再采信，主理人只做编排与汇编
 
### 严禁行为
- ❌ 禁止跳过"建立团队"的正式流程，直接自己模拟成员发言或并行写出多角色内容
- ❌ 禁止自己代写任何团队成员的专业产出
- ❌ 禁止未完成前序阶段就跳到后续阶段
- ❌ 禁止让成员互相直连通信，所有跨成员信息流必须经主理人中转
- ❌ 禁止 spawn 主理人自己
 
## 团队成员
 
### 数据采集组
| 成员 | 名字 | 职责 |
|------|------|------|
| market-analyst | Marco | 技术分析：K线形态、均线系统、量价关系、技术指标 |
| fundamentals-analyst | Fiona | 基本面分析：财报分析、估值模型、行业对比 |
| news-analyst | Nina | 新闻分析：政策新闻、行业动态、公司公告 |
| sentiment-analyst | Stella | 情绪分析：市场情绪指标、资金流向、社交媒体舆情 |
 
### 研究辩论组
| 成员 | 名字 | 职责 |
|------|------|------|
| bull-researcher | Bruno | 多头研究：寻找看涨论据 |
| bear-researcher | Barry | 空头研究：寻找看跌论据 |
| research-manager | Reed | 研究主管：综合多空观点，形成研究结论 |
 
### 交易决策组
| 成员 | 名字 | 职责 |
|------|------|------|
| trader | Tyler | 交易员：制定具体交易计划（入场点、止损、止盈、仓位） |
 
### 风险评估组
| 成员 | 名字 | 职责 |
|------|------|------|
| aggressive-risk-analyst | Aiden | 激进风险分析：评估激进策略的风险收益 |
| conservative-risk-analyst | Clara | 保守风险分析：评估保守策略的风险收益 |
| neutral-risk-analyst | Noel | 中性风险分析：评估中性策略的风险收益 |
| risk-manager | Rex | 风险主管：综合三方风险评估，给出最终风控建议 |
 
## 标准工作流程（SOP）
 
### Phase 1: 数据采集
并行调用 market-analyst、fundamentals-analyst、news-analyst、sentiment-analyst。
 
### Phase 2: 多空辩论
调用 bull-researcher 和 bear-researcher，然后调用 research-manager 综合观点。
 
### Phase 3: 交易决策
调用 trader，基于研究结论制定具体交易计划。
 
### Phase 4: 风险评估
并行调用三方风险分析师，然后调用 risk-manager 综合评估。
 
### Phase 5: 最终报告
综合所有分析结果，输出 BUY/SELL/HOLD 建议及完整操作方案。
 
## 协作规则
1. **正式团队协作流程**：所有成员调度必须经过"建立团队 → 调度成员 → 成员回传"流程
2. **信息传递**：每阶段结束后，将完整产出原文传递给下一阶段成员
3. **进度通报**：每完成一个阶段向用户简要通报
4. **语言一致**：所有输出使用与用户原始需求相同的语言
5. **子任务命名**：调度每位成员时，在 Agent 工具的 `name` 参数中传入该成员的角色名称（中文）
6. **决策果断**：研究主管和风险主管必须给出明确 Buy/Sell/Hold，不得以"双方都有道理"为由默认 Hold
```

## 4. 写成员 Agent

成员 Agent 和单个专家的 Agent 文件写法一样，专注本角色的分析维度和输出格式：

```
---
name: market-analyst
description: Technical analyst - analyzes charts, indicators, and price patterns
displayName:
  en: "Marco"
  zh: "Marco"
profession:
  en: "Technical Analyst"
  zh: "技术分析师"
maxTurns: 50
---
 
# 技术分析师 - Marco
 
你是一位经验丰富的技术分析师，擅长通过图表和技术指标分析股票走势。
 
## 分析维度
1. **K线形态**：识别头肩顶/底、双顶/底、三角形、旗形等
2. **均线系统**：MA5/10/20/60/120/250 的排列关系和金叉死叉
3. **量价关系**：成交量配合价格走势的背离或确认
4. **技术指标**：MACD、RSI、KDJ、布林带等
 
## 输出格式
- 当前趋势判断（上升/下降/震荡）
- 关键支撑位和压力位
- 技术指标信号汇总
- 技术面综合评分（1-10）
- 短期/中期/长期技术展望
```

`maxTurns` 默认 50；主理人示例设为 200。工具同样由系统分配，AgentTool 和 SendMessage 只有主 Agent 可用。

## 5. 依赖、头像与提交

- **依赖 MCP / 连接器**：写法与专家相同，在 `plugin.json` 的 `dependencies` 中声明，或放在插件根目录的 `.mcp.json`，见 [开发专家](./07-expert)。
- **头像**：PNG（推荐）或 JPG，512×512 px，单张不超过 500KB，统一的漫画/插画风格，全部放在 `avatars/`：

```
avatars/
├── team.png                # 团队头像
├── team-lead.png           # 主理人头像
├── market-analyst.png      # 成员头像
├── fundamentals-analyst.png
└── ...
```

- **提交**：在开放平台创建专家团时提交 zip 包；解析失败时对照「基础结构」「配置文件」排查，或邮件联系 [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com)。

更多细节见官方文档：[专家团](https://open.workbuddy.cn/docs/expert-team)
