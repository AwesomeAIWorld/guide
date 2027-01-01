---
title: 网页浏览、Chrome 扩展与代你购物
---

# 网页浏览、Chrome 扩展与代你购物

读完这篇，你能让 Muse 在内置浏览器里替你预约、填表、盯价格，随时旁观和接管；会装 Muse Chrome 扩展，用你自己的 Chrome 干活；并知道它代你付款的两种方式和要负的责任。

## 1. 内置浏览器能做什么

你和 Muse 的聊天里自带一个浏览器，你和 Muse 都能操作，用起来和 Chrome、Safari 差不多。它能帮你们完成：

- 预约；
- 代你购买；
- 填写网上表单；
- 盯着某些变化，比如等降价。

## 2. 登录信息怎么保护

- 浏览时用到的用户名、密码等凭据，存放在安全凭据库（Secure Credentials Store）里。Muse 可以用它完成已授权的操作，而 AI 模型本身看不到密码这类信息。
- Muse 代你浏览时，可能会在第三方网站上接受必要的 Cookie。

## 3. 审批、旁观与接管

Muse 在浏览器里做某些重要操作（比如购买）前会先请你确认。它申请权限时，你可以先看清它打算做什么，再允许或拒绝。浏览器操作默认哪些要审批，可以在 `Settings` → `Permissions` 里的 `Web access defaults` 调整（详见 [权限、审批与监控](./07-approvals)）。

你要负责监督 Muse 在浏览器里的行为。它用浏览器时，你可以：

1. 在聊天里点 `Open browser`，打开一个观看窗口，实时看它在做什么。
2. 选 `Take control of the browser`，暂停它的操作、自己接手。
3. 选 `Stop the task`，终止它在浏览器里的这项任务。

还可以在聊天里问它做过什么，例如：

- "Show all URLs you have visited in the last week"（列出你上周访问过的所有网址）
- "Show me the cookies you've accepted"（给我看你接受过的 Cookie）

## 4. Muse Chrome 扩展

扩展会把 Muse 放进 Chrome 的侧边栏：你打开任何网页都能和它聊，它会用**你自己的 Chrome** 浏览。Muse 的标签页会开在单独的标签组里，它只能在这些标签页里操作。

安装与登录：

1. 在 `Chat` 里让 Muse 下载 Chrome 扩展。
2. 安装后登录你的 Muse 账号。

它看不到什么：你在 Chrome 里保存的密码、浏览历史和 Chrome 设置；网页上的密码也会在 Muse 读取前从文本中去掉。

::: warning 用自己的 Chrome 之前要知道
- 你已经登录的网站，Muse 都能直接用，不会再问你要登录信息。不想让它碰的账号，连接扩展**之前**先退出登录。
- Muse 用你的 Chrome 时，浏览器和它访问的网站可能会收集它的活动信息并算在你头上。
- Muse 的活动可能出现在你的 Google 账号和浏览历史里，并可能影响你在 Meta 产品内外看到的广告、推荐和内容。
:::

你始终可以控制它：

- 通过打开的浏览器窗口旁观它在 Chrome 里的操作。
- 想暂停或接管：点击页面、按 `Esc`，或把标签页拖出 Muse 的标签组。
- 任务完成后，Muse 会把 Chrome 的控制权交还给你。
- 随时可以在 Chrome 的扩展设置里卸载 Muse Chrome 扩展。

## 5. 让 Muse 代你购物和付款

Muse 可以帮你在网上买东西，**完成购买前一定会请你批准**。所有订单都由你购买的商家履约。

::: warning 注意
能否代购因你所在的地区、商家和结账流程而不同。批准前，一定要在商家网站上核对购买详情和商家条款。
:::

它有两种付款方式：

| 方式 | 怎么运作 | 要点 |
| --- | --- | --- |
| Link by Stripe（官方推荐） | 每次购买生成一个一次性卡号，你的真实卡号不外露 | Stripe 对符合条件的购买提供损坏、被盗、丢失、降价和退货保障，具体以 Link 的保障说明为准 |
| 登录你的账号，用已保存的信用卡付款 | Muse 用安全凭据库里保存的凭据代你登录后下单 | 仍会在完成购买前请你批准；代你登录时要全程盯着，批准前核对所有交易细节。用浏览器时你可以在交易前看到 Muse 看到的网页 |

::: warning 责任在你
Muse 代你完成的所有交易都由你负责。留意订单确认邮件、收据和账单。
:::

## 6. 浏览产生的数据

你和 Muse 的互动里可能包含它为完成任务而使用的服务的信息。是否允许 Meta 用这些互动改进 AI 模型由你决定，可随时在 `Settings` → `Data controls` 里的开关修改，见 [隐私、安全与数据管理](./15-privacy-data)。

更多细节见官方帮助中心：[How your Muse agent browses the web](https://www.meta.com/help/superintelligence/2124746764949121/)、[How Muse works with payments](https://www.meta.com/help/superintelligence/1436362127544482/)
