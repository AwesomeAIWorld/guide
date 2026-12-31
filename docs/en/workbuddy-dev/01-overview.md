---
title: What the Open Platform Can Do
---

# What the Open Platform Can Do

After reading this, you'll know which kinds of things you can build and publish on the WorkBuddy Open Platform, what each is good for, and the overall path from sign-up to launch.

## The Open Platform in one sentence

The WorkBuddy Open Platform ([open.workbuddy.cn](https://open.workbuddy.cn/)) is a one-stop workbench for the WorkBuddy ecosystem. Once you've joined and passed verification, you can develop, submit for review, publish, and maintain your assets here, turning industry know-how, business systems, and services into products WorkBuddy users can install and use right away.

## What you can build

| Type | In one sentence | Who it's for | Chapter |
| --- | --- | --- | --- |
| Skill | A `SKILL.md` plus optional references, scripts, and templates that teach the AI to handle a kind of task in fixed steps | Individuals or teams who want to capture a fixed workflow | [Build and publish a skill](./03-skill) |
| Connector | Plugs your app or service into WorkBuddy so users can operate it in natural language; two approaches: MCP + Skill and CLI + Skill | Service providers with an HTTP API, an MCP server, or a mature CLI | [Connector basics](./04-connector-basics) |
| Expert | An AI persona with its own system prompt that users "summon" from the expert market | Developers with a domain methodology to package as a single AI role | [Build an expert](./07-expert) |
| Expert team | A lead plus several members working together, for multi-role workflows | Complex tasks that need several roles | [Build an expert team](./08-expert-team) |
| Buddy app | A vertical-industry AI workbench: you configure work modes, scene capsules, models, and the capability market; users open it straight into an industry-specific interface | Industry partners and companies that want an "industry edition of WorkBuddy" | [Buddy apps](./09-buddy-app) |
| Third-party app | Hardware and points-redemption apps that call the Open API after OAuth 2.1 authorization, plus the "share to WorkBuddy" capability | Hardware makers, partners issuing credits, apps that want one-tap sharing into WorkBuddy | [Third-party apps](./11-third-party-apps), [Sharing](./14-share-pc) |
| Open API | Endpoints for auth, user profile, local assistant, cloud tasks, the ACP channel, session artifacts, and code redemption | Developers who have a third-party app or Buddy app and need server-side integration | [Open API](./12-openapi) |

Your developer page lists your published skills, experts, connectors, and Buddy apps by type.

## From sign-up to launch

The official general steps:

1. Register and join the Open Platform.
2. Complete individual, company, or other-organization verification.
3. Create the type of asset you want to build.
4. Fill in the basic information and capability configuration.
5. Submit for platform review.
6. Publish once approved.
7. Keep watching runtime data and maintain new versions.

For joining and verification, see [Verification and developer profile](./02-onboarding). For evaluation, rules, pricing, and data after launch, see [Developer code of conduct and batch evaluation](./16-rules-evaluation) and [Monetization and operations data](./17-monetization-data).

::: tip See the user side first
In the WorkBuddy client, skills, experts, and connectors all live under **专家·技能·连接器** (Experts · Skills · Connectors) in the left menu. Before you build, install a skill and summon an expert in the client to see what users see; it makes writing descriptions and examples much easier. For using the client, see the [WorkBuddy (China) guide](/en/workbuddy/).
:::

## Contacting the platform

For parsing failures, verification, appeals, and similar issues, the official contact email is [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com).

More details in the official docs (Chinese): [Open Platform overview](https://open.workbuddy.cn/docs/what-is-open-platform)
