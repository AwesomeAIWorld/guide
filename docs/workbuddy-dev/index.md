---
title: WorkBuddy 开发者（开放平台）
description: 基于 WorkBuddy 开放平台官方文档的开发者实操教程：开发并上架技能、连接器、专家、专家团、Buddy 应用，接入第三方应用、分享能力与 Open API。
category: Agent
vendor: 腾讯云
tags: [Agent, 开放平台, 开发者, 中国区]
---

# WorkBuddy 开发者（开放平台）教程

WorkBuddy 开放平台（open.workbuddy.cn）让开发者把技能、连接器、专家、专家团和 Buddy 应用上架到 WorkBuddy，并通过 OAuth 2.1 授权、Open API 和分享 SDK 把自己的硬件、App 和服务接进来。本教程只依据官方文档整理，按「能做什么 → 怎么做」编排。还没用过 WorkBuddy 客户端的，先看 [WorkBuddy（中国区）用户教程](/workbuddy/)。

## 你将学到

| 章节 | 内容 |
| --- | --- |
| [开放平台能做什么](./01-overview) | 可上架的类型与上线路线 |
| [入驻认证与开发者信息](./02-onboarding) | 企业 / 组织 / 个人认证，开发者主页 |
| [开发并上架技能](./03-skill) | SKILL.md 结构与字段 |
| [连接器入门](./04-connector-basics) | 选方案、connector-meta.json |
| [MCP + Skill 接入](./05-connector-mcp) | mcp.json、token 与 OAuth 认证 |
| [CLI + Skill 接入与发布](./06-connector-cli) | cli.json、调度规则、提交与版本兼容 |
| [开发专家](./07-expert) | plugin.json、Agent 文件、依赖声明 |
| [开发专家团](./08-expert-team) | 主理人与成员 |
| [Buddy 应用：配置与发布](./09-buddy-app) | 5 个配置模块与发布流程 |
| [Buddy 应用：授权给企业](./10-buddy-app-enterprise) | 企业单 |
| [第三方应用](./11-third-party-apps) | 硬件接入、积分兑换、用户授权 |
| [Open API：授权、个人资料与本地助理](./12-openapi) | OAuth 换令牌、本地助理消息 |
| [Open API：云端任务、产物与兑换码](./13-openapi-cloud) | 云端任务、ACP 通道、产物、返回码 |
| [分享：注册应用与 PC 端接入](./14-share-pc) | 签名链接 |
| [分享：移动端 SDK 与签名](./15-share-mobile) | iOS / Android / 鸿蒙 |
| [开发者公约与批量评测](./16-rules-evaluation) | 规范红线、评测集 |
| [收入变现与运营数据](./17-monetization-data) | 付费、试用、提现、指标 |

官方文档：[open.workbuddy.cn/docs](https://open.workbuddy.cn/docs/what-is-open-platform)
