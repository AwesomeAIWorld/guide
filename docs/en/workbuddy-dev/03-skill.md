---
title: Build and Publish a Skill
---

# Build and Publish a Skill

After reading this, you'll be able to write a skill package in the official structure (`SKILL.md` plus optional subfolders), know where each frontmatter field shows up in the market, and troubleshoot parsing failures after submitting the zip.

## What users see

Skills appear in the skill market in the WorkBuddy client: users click **专家·技能·连接器** (Experts · Skills · Connectors) in the left menu, choose **技能** (Skills), and land in **技能市场** (Skill market). They click the plus at the top right of a skill card to install it, then call installed skills in conversations.

The client also has a built-in creation tool: click **添加技能** (Add skill) → **创建技能** (Create skill) at the top right of the market; it jumps into a conversation where you complete the prompt and start creating. You can draft with it first, then tidy up to the spec below.

![The "Add skill" menu at the top right of the skill market](https://img.ishelpful.com/workbuddy-dev/1787747236414_h4r6vf.png)

## 1. Set up the folder structure

```
{skill-name}/
    ├── SKILL.md              # ★ 技能定义（必须）
    ├── references/           # 参考资料（可选）
    │   ├── api-spec.md       #   API 规范、字段类型等
    │   └── examples.md       #   示例数据
    ├── scripts/              # 可执行脚本（可选）
    │   ├── fetch-data.js     #   数据获取脚本
    │   └── transform.py      #   数据处理脚本
    └── templates/            # 模板文件（可选）
        ├── report.sh         #   报告生成模板
        └── workflow.sh       #   工作流模板格式
```

Only `SKILL.md` is required; add the three subfolders as needed.

## 2. Write SKILL.md

`SKILL.md` is YAML frontmatter plus a Markdown body. The official template:

```
---
name: your-skill-name
display_name: 展示名称
display_name_en:切英文版展示名称
description: 一句话描述技能能力
description_zh: 简短中文介绍
description_en: A Brief English Introduction
examples_zh:
- "案例 1"
- "案例 2"
- "案例 3"
examples_en:
- "example 1"
- "exmaple 2"
- "example 3"
version: 1.0.0
author: "合作方名称"
---
 
# 技能指令正文
 
当用户需要做 XX 时，按以下步骤执行：
1. ...
2. ...
3. ...
```

::: warning Note
Line 4 of the official template, `display_name_en:`, has no space after the colon, so copying it verbatim gives malformed YAML. Add a space after the colon in your own file, e.g. `display_name_en: My Skill`.
:::

Frontmatter fields:

| Field | Required | Description |
| --- | --- | --- |
| `name` | Yes | Skill identifier |
| `display_name` | Yes | Chinese display name in the market |
| `display_name_en` | Yes | English display name in the market |
| `description` | Yes | Purpose and trigger words |
| `description_zh` | Yes | Short Chinese intro, shown on the skill detail page |
| `description_en` | Yes | Short English intro, shown on the skill detail page |
| `allowed-tools` | No | Tool allowlist (comma-separated) |
| `version` | Yes | Version number |
| `examples_zh` | No | Chinese usage examples, shown under "试试这样用" (Try it like this) on the detail page |
| `examples_en` | No | English usage examples, shown in the same place |
| `author` | Yes | Partner name |

The body holds instructions such as "when the user needs to do XX, follow these steps". `description` should spell out purpose and trigger words.

## 3. Add subresources as needed

| Folder | What goes in it | How to use it |
| --- | --- | --- |
| `references/` | Supporting docs referenced by `SKILL.md`: API field types, protocol specs, domain knowledge, sample data. The AI reads them as context when running the skill | Reference with `@references/xxx.md` in `SKILL.md` |
| `scripts/` | Scripts the skill calls: external APIs, data processing, batch operations, logic needing a specific runtime. The AI runs them via the Bash tool | Declare the command and parameters in `SKILL.md` |
| `templates/` | Reusable template scripts or config files: standard process templates, report templates | Reference from the body as needed |

Official examples:

```
references/
├── field-types.md           # 字段类型枚举和用法
├── api-endpoints.md         # API 接口文档
└── best-practices.md        # 最佳实践指南

scripts/
├── data-index.js            # 数据查询入口
└── tool-index.js            # 工具集入口

templates/
├── authenticated-session.sh  # 认证会话模板
└── capture-workflow.sh       # 数据采集工作流模板
```

## 4. Package and submit

You submit a zip when creating a skill on the Open Platform. If **parsing fails** after submission:

1. Check against the folder structure and subresource sections above: is `SKILL.md` in the package, and are the required frontmatter fields present?
2. If you still can't find the problem, email [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com), or scan the QR code at the bottom of the Open Platform home page to join the community.

::: tip Before you publish
- Run the platform's batch evaluation on it first; see [Developer code of conduct and batch evaluation](./16-rules-evaluation).
- Skills can be paid assets, but the "paid or not" choice can't be changed later; see [Monetization and operations data](./17-monetization-data).
:::

More details in the official docs (Chinese): [Skills](https://open.workbuddy.cn/docs/skill)
