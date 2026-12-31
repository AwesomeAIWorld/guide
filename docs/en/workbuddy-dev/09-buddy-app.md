---
title: "Buddy Apps: Configure and Publish"
---

# Buddy Apps: Configure and Publish

After reading this, you'll understand what a Buddy app lets you customize, configure an industry AI workbench through the Open Platform's 5 config modules, preview and debug it, and submit it for review and launch.

## What a Buddy app is

The official positioning is "an AI harness for vertical industries": instead of building an AI product from scratch, partners configure their way in, putting industry know-how on top of WorkBuddy's AI foundation so users open straight into an industry-specific AI workbench. WorkBuddy supplies the underlying capabilities: multi-agent collaboration, context compression, memory, tool-call orchestration, and security and permission controls.

What you can customize:

| Dimension | What you customize | Official example |
| --- | --- | --- |
| Work modes | A scenario's System Prompt (role, terminology, output structure) plus pre-bound tools or flows | An "investment research mode" with financial terminology and research-report structure |
| Scene capsules | Suggested prompt templates above the input box, linkable to experts / skills / connectors / cases | Finance users see "generate a morning brief", "analyze a stock" |
| Models | Pick models from the platform pool, order them, set the default | Prefer strong-reasoning models for finance |
| Vertical market | Which skills, experts, connectors, and inspiration cases the in-app market shows | Build your own or reuse existing ecosystem modules |
| Embedded existing features | Bring existing systems into the AI conversation via MCP Apps | Let AI grow on top of existing systems |

## Release flow at a glance

```
创建应用 → 填写基础信息 → 创建审核通过 → 分模块配置 → 预览调试 → 提交审核 → 发布上线
```

1. **Creation review**: the first basic-info submission needs platform review; once approved the app enters "draft".
2. **Draft editing**: edit any config module, in any order.
3. **Preview and debug**: always test before submitting.
4. **Config review**: submit when done; approval publishes it.
5. **Later updates**: changes to a published app must be resubmitted for review.

The config page is a single page with module navigation on the left and a form on the right; you can jump between modules freely, and export the config as JSON to test locally.

::: tip Export before you leave
The platform advises: with this many settings, export the config file every time you leave, and import it next time to restore where you were.
:::

## Module 1: Create the app

| Setting | Description |
| --- | --- |
| App ID | Generated automatically, can't be changed |
| App avatar | Brand icon (256×256 recommended) |
| App name | Name shown to users |
| App intro | Positioning and core capabilities |
| Authorization list | OAuth scopes the app needs |
| Authorization callback URL | OAuth callback address |
| Trusted origins | Domain allowlist |

Creating the app generates a **Client ID** and **Client Secret**. The Client Secret is shown in full only this once and can't be viewed again after you close the dialog, so save it right away. These are used for Open API OAuth; see [Open API: auth, profile, local assistant](./12-openapi).

![App created dialog: the Client Secret is shown only once](https://img.ishelpful.com/workbuddy-dev/02_60161432_Clipboard_Screenshot_1788159944.png)

## Module 2: Home page

Sets the first impression when users open the app:

| Setting | Description |
| --- | --- |
| Home title (slogan) | Welcome headline when the app opens |
| Scene capsules | Quick prompt templates above the input box for high-frequency scenarios |
| Work modes | Preset conversation scenarios, each with its own System Prompt (the docs suggest 3–5) |
| Built-in connector | Connector enabled automatically on entry (optional) |

![Home page config: title, scene capsules, work modes, built-in connector](https://img.ishelpful.com/workbuddy-dev/03_60164675_Clipboard_Screenshot_1788160449.png)

::: warning Note
The official guidance on the number of work modes varies: the module table says "3–5 recommended", best practices say "2–4", and the form in the screenshot says "需配置2-4个" (2–4 required). Go by the form validation you actually see.
:::

## Module 3: Market

| Section | Description |
| --- | --- |
| Experts | Available experts / expert teams, with category tags; expert teams are optional |
| Skills | Available skills |
| Connectors | Available connectors |
| Featured scenarios | Optional promo slots on the market page (linked to experts or teams) |

## Module 4: Other settings

1. **Input placeholder**: hint text when the input box is empty, in both Chinese and English.
2. **Models**: pick models from the platform pool, drag to set the order users see, and set one default.

## Module 5: Preview and debug

After configuring the other modules and before submitting, use the preview link to download the matching WorkBuddy client version, open the preview state via the link, and check that it matches your config.

![Preview dialog: start the preview from a link, verify on desktop, submit for review](https://img.ishelpful.com/workbuddy-dev/06_60204791_Clipboard_Screenshot_1788167704.png)

## Design specs

- **App icon**: 16×16 px, 1.2 px stroke, with gaps, 100% smooth corners, matching the example icons' style.
- **Featured-scenario background on the expert page**: 792×240 px, solid color plus an illustration on the right, one set each for day and night modes; the example colors are recommended.

Sample assets: [设计规范配图-buddy应用.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/%E4%B8%93%E5%AE%B6%E9%A1%B5%E8%A7%84%E8%8C%83%E9%85%8D%E5%9B%BE10.15%E6%9B%B4%E6%96%B0.zip).

## Best practices

1. **Start from scenarios**: map your users' top 3–5 high-frequency scenarios first, then organize capabilities around them.
2. **Keep work modes lean**: too many raise users' decision cost.
3. **Reuse existing systems**: integrate them via iframe or MCP Apps.
4. **Iterate**: ship a minimum viable version, then iterate on feedback.
5. **Import / export config**: export every time you leave.

To license a published app to specific companies, see [Buddy apps: license to enterprises](./10-buddy-app-enterprise).

More details in the official docs (Chinese): [Buddy apps](https://open.workbuddy.cn/docs/buddy-app)
