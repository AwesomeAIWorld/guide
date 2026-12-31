---
title: 开发并上架技能
---

# 开发并上架技能

读完这篇，你能按官方结构写出一个技能包（`SKILL.md` 加可选子目录），知道 frontmatter 每个字段在市场上展示在哪，并能排查提交 zip 包后解析失败的问题。

## 技能在用户那边长什么样

技能展示在 WorkBuddy 客户端的技能市场：用户点左侧菜单 **专家·技能·连接器**，选 **技能**，进入 **技能市场**；点技能卡片右上角的加号安装，之后就能在对话中调用已安装的技能。

客户端里也自带创建工具：点市场右上角 **添加技能** → **创建技能**，会跳进对话，补全创建技能的提示词即可开始创建。可以先用它起个草稿，再按下面的规范整理。

![技能市场右上角的「添加技能」菜单](https://img.ishelpful.com/workbuddy-dev/1787747236414_h4r6vf.png)

## 1. 搭目录结构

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

只有 `SKILL.md` 是必须的，三个子目录按需添加。

## 2. 写 SKILL.md

`SKILL.md` 由 YAML frontmatter 加 Markdown 正文组成。官方模板：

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

::: warning 注意
官方模板第 4 行 `display_name_en:` 后面没有空格，照抄会得到不规范的 YAML。自己写时在冒号后加一个空格，例如 `display_name_en: My Skill`。
:::

frontmatter 字段：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | 是 | 技能标识 |
| `display_name` | 是 | 技能在市场上的中文展示名称 |
| `display_name_en` | 是 | 技能在市场上的英文展示名称 |
| `description` | 是 | 写清用途和触发词 |
| `description_zh` | 是 | 简短中文介绍，展示在技能详情页 |
| `description_en` | 是 | 简短英文介绍，展示在技能详情页 |
| `allowed-tools` | 否 | 工具白名单（逗号分隔） |
| `version` | 是 | 版本号 |
| `examples_zh` | 否 | 中文使用案例，展示在详情页「试试这样用」 |
| `examples_en` | 否 | 英文使用案例，展示在详情页「试试这样用」 |
| `author` | 是 | 合作方名称 |

正文写「当用户需要做 XX 时，按以下步骤执行」这样的指令。`description` 要写清用途和触发词。

## 3. 按需添加子资源

| 目录 | 放什么 | 怎么用 |
| --- | --- | --- |
| `references/` | `SKILL.md` 引用的补充知识文档：API 字段类型定义、协议规范、领域知识、示例数据。AI 执行技能时会读取它们作为上下文 | 在 `SKILL.md` 中通过 `@references/xxx.md` 引用 |
| `scripts/` | 技能执行中要调用的脚本：调用外部 API、数据处理、批量操作、需要特定运行时的逻辑。AI 通过 Bash 工具执行 | 在 `SKILL.md` 中声明调用命令和参数 |
| `templates/` | 可复用的模板脚本或配置文件：标准化流程模板、报告生成模板 | 按需在正文中引用 |

官方示例：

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

## 4. 打包提交

在开放平台创建技能时提交 zip 包。如果提交后**解析失败**：

1. 先对照上面的「目录结构」和「子资源目录说明」逐项检查：`SKILL.md` 是否在包里、frontmatter 必填字段是否齐全。
2. 仍定位不了，发邮件到 [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com)，或扫描开放平台首页下方的二维码加入社群沟通。

::: tip 上架前顺手做的事
- 可以用开放平台的「批量评测」先跑一遍效果，见 [开发者公约与批量评测](./16-rules-evaluation)。
- 技能可以设为付费资产，但「是否付费」选定后不能再改，见 [收入变现与运营数据](./17-monetization-data)。
:::

更多细节见官方文档：[技能](https://open.workbuddy.cn/docs/skill)
